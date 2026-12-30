// A slow, generative waltz. Schedule against the audio clock instead of the render loop.
const jukebox=(()=>{
  let ctx,bus,timer,next,beat=0,on=false;
  const chords=[[48,55,64,71,74],[45,52,60,67,71],[41,48,57,64,67],[43,50,59,62,69]];
  const melody=[4,3,null,2,null,3,4,null,3,2,1,null,3,null,4,3,2,null,2,3,4,null,3,null];
  function pluck(note,t,level,length){
    for(const [multiple,gain] of [[1,1],[2,.19],[3.01,.036]]){
      const o=ctx.createOscillator(),v=ctx.createGain();
      o.frequency.value=multiple*440*2**((note-69)/12);
      v.gain.setValueAtTime(.00001,t);
      v.gain.exponentialRampToValueAtTime(level*gain,t+.017);
      v.gain.exponentialRampToValueAtTime(.00001,t+length/multiple);
      o.connect(v);v.connect(bus);o.start(t);o.stop(t+length);
    }
  }
  function queueNotes(){
    if(!on||document.hidden)return;
    next=Math.max(next,ctx.currentTime+.02);
    while(next<ctx.currentTime+.6){
      const chord=chords[Math.floor(beat/6)%4],i=beat%6;
      if(i===0)pluck(chord[0],next,.048,3.8);
      else if(i%2===0)for(const j of [1,2])pluck(chord[j],next+.04*j,.024,2.1);
      const n=melody[beat%24];
      if(n!==null)pluck(chord[n]+(beat%48>=24?12:0),next,.032,2.5);
      next+=.435;beat++;
    }
  }
  document.addEventListener("visibilitychange",()=>{
    if(!on)return;
    if(document.hidden)ctx.suspend();
    else ctx.resume();
  });
  return {
    active:()=>on,
    toggle(){
      if(!ctx){
        ctx=new AudioContext();bus=ctx.createGain();bus.connect(ctx.destination);
      }
      on=!on;
      clearInterval(timer);
      if(on){
        ctx.resume();next=ctx.currentTime+.04;
        queueNotes();timer=setInterval(queueNotes,220);
      }else ctx.suspend();
    },
    cue(type){
      if(!on)return;
      const notes={food:[72,76],love:[67,71,74],breed:[60,64,67,72,76]}[type];
      notes?.forEach((note,i)=>pluck(note,ctx.currentTime+i*.085,.054,1.35));
    }
  };
})();
