// A slow, generative waltz. Schedule against the audio clock instead of the render loop.
const jukebox=(()=>{
  let ctx,bus,timer,next,beat=0,on=false;
  let waves=null,voices=false,customVoices=false,lastCall=-Infinity,lastPurr=-Infinity;
  function enableAudio(){
    if(!ctx){
      ctx=new AudioContext();bus=ctx.createGain();bus.connect(ctx.destination);
    }
    if((on||voices)&&!document.hidden)ctx.resume();
    else ctx.suspend();
  }
  // Voiced harmonics, a changing vowel and a soft, breath-modulated trill.
  function voice(c,purr=false){
    if(!voices||!c||document.hidden)return;
    const t=ctx.currentTime;
    if(t-(purr?lastPurr:lastCall)<(purr?1.6:1.15))return;
    if(purr)lastPurr=t;else lastCall=t;
    const color=(c.id*37%17)/17;
    const length=purr?2.45:.36+.19*color;
    const buffer=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*length),ctx.sampleRate);
    const data=buffer.getChannelData(0),tau=Math.PI*2;
    const pitch=(adult(c,Date.now())?384:566)+color*94;
    let phase=0;
    for(let i=0;i<data.length;i++){
      const sec=i/ctx.sampleRate,x=sec/length;
      const envelope=Math.min(1,x*12)*Math.sin(Math.PI*x)**.72;
      if(purr){
        const air=.68+.32*Math.sin(sec*5.2);
        phase+=tau*(24+2*color+.84*air)/ctx.sampleRate;
        const buzz=.56*Math.sin(phase*4)+.3*Math.sin(phase*6)+.14*(Math.random()*2-1);
        data[i]=.115*air*envelope*buzz*(.21+.79*Math.max(0,Math.sin(phase)));
      }else{
        const arch=Math.sin(Math.PI*x**.63);
        phase+=tau*pitch*(.85+.43*arch-.17*x+.013*Math.sin(sec*42))/ctx.sampleRate;
        const vowel=.49*Math.sin(phase)+(.13+.22*arch)*Math.sin(phase*2)+
          .18*(1-x)*Math.sin(phase*3)+.09*arch*Math.sin(phase*5);
        data[i]=.102*envelope*vowel;
      }
    }
    const source=ctx.createBufferSource();
    source.buffer=buffer;source.connect(bus);source.start();
  }
  const seaChords=[[50,57,65,69,76],[46,53,62,69,72],[48,55,64,67,74],[45,52,60,67,71]];
  const roseChords=[[53,60,64,69,72],[52,60,67,71,76],[50,57,65,69,74],[43,55,62,69,71]];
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
    if(!on||document.hidden||$("playTable").open&&$("playBoard").dataset.kind==="spoon")return;
    next=Math.max(next,ctx.currentTime+.02);
    while(next<ctx.currentTime+.6){
      const chord=(waves?seaChords:$("greenhouse").open&&s.garden?roseChords:chords)[Math.floor(beat/6)%4],i=beat%6;
      if(i===0)pluck(chord[0],next,.048,3.8);
      else if(i%2===0)for(const j of [1,2])pluck(chord[j],next+.04*j,.024,2.1);
      const n=melody[beat%24];
      if(n!==null)pluck(chord[n]+(beat%48>=24?12:0),next,.032,2.5);
      next+=waves?.54:.435;beat++;
    }
  }
  document.addEventListener("visibilitychange",()=>{
    if(!on&&!voices)return;
    if(document.hidden)ctx.suspend();
    else ctx.resume();
  });
  return {
    active:()=>on,voice,voices:()=>voices,
    toggleCats(){customVoices=true;voices=!voices;enableAudio();},
    shore(enter){
      if(!on)return;
      if(waves){
        const {source,gain,mod}=waves;
        gain.gain.setTargetAtTime(0,ctx.currentTime,.12);
        source.stop(ctx.currentTime+.65);mod.stop(ctx.currentTime+.65);waves=null;
      }
      if(!enter)return;
      const buffer=ctx.createBuffer(1,ctx.sampleRate*5,ctx.sampleRate);
      const samples=buffer.getChannelData(0);
      for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
      const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();
      const mod=ctx.createOscillator(),depth=ctx.createGain();
      source.buffer=buffer;source.loop=true;
      filter.frequency.value=560;mod.frequency.value=.17;depth.gain.value=330;
      mod.connect(depth).connect(filter.frequency);
      gain.gain.value=0;gain.gain.setTargetAtTime(.069,ctx.currentTime,.6);
      source.connect(filter).connect(gain).connect(bus);
      source.start();mod.start();waves={source,gain,mod};
    },
    toggle(){
      on=!on;if(!customVoices)voices=on;enableAudio();
      clearInterval(timer);
      if(on){
        ctx.resume();next=ctx.currentTime+.04;
        queueNotes();timer=setInterval(queueNotes,220);
      }
    },
    cue(type){
      if(!on)return;
      const notes={swat:[60],catchBall:[72,76],missPlay:[52,48],cup0:[60],cup1:[64],cup2:[67],garden:[53,60,64,69,72,76,81],pour:[62,69],serve:[64,69,76],cast:[76,69,62],bite:[81,81],catch:[69,73,76,81],miss:[55,50],reel:[72,76],food:[72,76],love:[67,71,74],breed:[60,64,67,72,76]}[type];
      notes?.forEach((note,i)=>pluck(note,ctx.currentTime+i*.085,.054,1.35));
    }
  };
})();
