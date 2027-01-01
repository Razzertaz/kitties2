"use strict";

// Garden guests keep their café seats. Only explicitly invited adults take part.
const Garden=(()=>{
  const upgrades=["garden","extension","fountain","pavilion","matchmaker"];
  const capacity=s=>s.owned.includes("pavilion")?12:s.owned.includes("extension")?8:4;
  const chance=s=>s.owned.includes("fountain")?.25:.15;
  function valid(s,now){
    const g=s.garden;
    if(!s.owned.includes("garden"))return g===undefined;
    if(!g||typeof g.paused!=="boolean"||!natural(g.born)||g.born>s.born||
       !Array.isArray(g.members)||!Array.isArray(g.nursery)||g.members.length>capacity(s)||
       g.nursery.length>g.born||g.nursery.length>s.cats.length)return false;
    const ids=[...g.members,...g.nursery];
    return new Set(ids).size===ids.length&&ids.every(id=>natural(id)&&byId(s,id))&&
      g.members.every(id=>adult(byId(s,id),now))&&g.nursery.every(id=>byId(s,id).origin==="born");
  }
  function change(s,key,c,now){
    const g=s.garden;
    if(!g)return false;
    if(key==="pause")g.paused=!g.paused;
    else if(!c)return false;
    else if(key==="join"&&adult(c,now)&&g.members.length<capacity(s)&&!g.members.includes(c.id)&&!g.nursery.includes(c.id))g.members.push(c.id);
    else if(key==="leave"&&g.members.includes(c.id))g.members=g.members.filter(id=>id!==c.id);
    else if(key==="release"&&g.nursery.includes(c.id))g.nursery=g.nursery.filter(id=>id!==c.id);
    else return false;
    return true;
  }
  function missingOdds(s,a,b){
    return odds(a.g,b.g).reduce((sum,n,id)=>sum+(s.album[id]?0:n),0);
  }
  // Each adult gets at most one partner per round. Rotate ties without changing the saved roster.
  function pairs(s,now,busy=()=>false,turn=0){
    const g=s.garden;
    if(!g||!free(s))return [];
    const cats=g.members.map(id=>byId(s,id)).filter(c=>c&&!busy(c.id)&&!missingCare(c)&&!restSeconds(c,now));
    const males=cats.filter(c=>c.sex==="male"),females=cats.filter(c=>c.sex==="female");
    const smart=s.owned.includes("matchmaker"),options=[],used=new Set();
    for(let i=0;i<males.length;i++)for(let j=0;j<females.length;j++){
      const a=males[(i+turn)%males.length],b=females[(j+Math.floor(turn/males.length))%females.length];
      if(!pairError(s,a,b,now))options.push({a,b,score:smart?missingOdds(s,a,b):0});
    }
    return options.sort((a,b)=>b.score-a.score).filter(({a,b})=>{
      if(used.has(a.id)||used.has(b.id))return false;
      used.add(a.id);used.add(b.id);return true;
    });
  }
  function attempt(s,now,busy,turn,random=Math.random,sexRandom=drawSex,specialRandom=Math.random){
    if(!s.garden||s.garden.paused)return null;
    for(const {a,b} of pairs(s,now,busy,turn)){
      if(random()>=chance(s))continue;
      const result=breed(s,a,b,1,now,random,sexRandom,specialRandom);
      if(!result)return null;
      s.garden.nursery.unshift(result.babies[0].cat.id);
      s.garden.born++;
      result.awards.push(...backfillAchievements(s,now));
      return result;
    }
    return null;
  }
  // Only short, visible intervals count. Never catch up after suspension or a save import.
  function timer(){
    let elapsed=0,previous=null,turn=0;
    return {
      get seconds(){return Math.ceil((30000-elapsed)/1000);},
      get turn(){return turn;},
      update(now,running){
        const dt=previous===null?0:now-previous;
        previous=running?now:null;
        if(!running||dt<0||dt>2000)return false;
        elapsed+=dt;
        if(elapsed<30000)return false;
        elapsed-=30000;turn++;return true;
      }
    };
  }
  return {upgrades,capacity,chance,valid,change,missingOdds,pairs,attempt,timer};
})();
