"use strict";

// Garden guests keep their café seats. Only explicitly invited adults take part.
const Garden=(()=>{
  const upgrades=["garden","extension","fountain","pavilion","matchmaker","starRoses","wishingWell1","wishingWell2","nursery8","nursery12"];
  const capacity=s=>s.owned.includes("pavilion")?12:s.owned.includes("extension")?8:4;
  const nurseryCapacity=s=>s.owned.includes("nursery12")?12:s.owned.includes("nursery8")?8:4;
  const hasSpace=s=>!!s.garden && s.garden.nursery.length<nurseryCapacity(s);
  const chance=s=>s.owned.includes("fountain")?.25:.15;
  const wellChance=s=>s.owned.includes("wishingWell2") ? .5 : s.owned.includes("wishingWell1") ? .25 : 0;
  // Old saves assigned every nursery cat a real seat. Preserve even oversized
  // litters, but block new arrivals until the player has room for them.
  function migrate(s){
    // The original 10,000-coin well already gave the full 50% effect.
    const well=s.owned.indexOf("wishingWell");
    if(well>=0)s.owned.splice(well,1,"wishingWell1","wishingWell2");
    const g=s.garden;
    if(!g?.nursery?.length)return true;
    const babies=g.nursery.map(id=>byId(s,id));
    if(babies.some(c=>!c))return false;
    if(babies.every(c=>!inCafe(c)))return true;
    if(!s.cats.every(c=>natural(c.seat)&&c.seat<roomSize*s.roomCount) ||
       new Set(s.cats.map(c=>c.seat)).size!==s.cats.length)return false;
    for(const c of babies)c.seat=null;
    if(babies.length>nurseryCapacity(s))g.legacyNurserySize=babies.length;
    return true;
  }
  function valid(s,now){
    const g=s.garden;
    if(!s.owned.includes("garden"))return g===undefined;
    if(!g||typeof g.paused!=="boolean"||!natural(g.born)||g.born>s.born||
       !Array.isArray(g.members)||!Array.isArray(g.nursery)||g.members.length>capacity(s)||
       g.nursery.length>g.born||g.nursery.length>s.cats.length)return false;
    const legacy=g.legacyNurserySize??0;
    if(!natural(legacy)||legacy>roomSize*s.roomCount||g.nursery.length>Math.max(legacy,nurseryCapacity(s)))return false;
    const ids=[...g.members,...g.nursery];
    return new Set(ids).size===ids.length&&ids.every(id=>natural(id)&&byId(s,id))&&
      g.members.every(id=>adult(byId(s,id),now))&&g.nursery.every(id=>{
        const c=byId(s,id);
        return c.origin==="born"&&!inCafe(c);
      });
  }
  function change(s,key,c,now){
    const g=s.garden;
    if(!g)return false;
    if(key==="pause")g.paused=!g.paused;
    else if(!c)return false;
    else if(key==="join"&&adult(c,now)&&g.members.length<capacity(s)&&!g.members.includes(c.id)&&!g.nursery.includes(c.id))g.members.push(c.id);
    else if(key==="leave"&&g.members.includes(c.id))g.members=g.members.filter(id=>id!==c.id);
    else if(key==="release"&&g.nursery.includes(c.id)){
      const [seat]=seatsFor(s,1);
      if(seat===undefined)return false;
      c.seat=seat;
      g.nursery=g.nursery.filter(id=>id!==c.id);
    }
    else return false;
    return true;
  }
  function missingOdds(s,a,b){
    return odds(a.g,b.g).reduce((sum,n,id)=>sum+(s.album[id]?0:n),0);
  }
  // Each adult gets at most one partner per round. Rotate ties without changing the saved roster.
  function pairs(s,now,busy=()=>false,turn=0){
    const g=s.garden;
    if(!hasSpace(s))return [];
    const cats=g.members.map(id=>byId(s,id)).filter(c=>c&&!busy(c.id)&&!missingCare(c)&&!restSeconds(c,now));
    const males=cats.filter(c=>c.sex==="male"),females=cats.filter(c=>c.sex==="female");
    const smart=s.owned.includes("matchmaker"),options=[],used=new Set();
    for(let i=0;i<males.length;i++)for(let j=0;j<females.length;j++){
      const a=males[(i+turn)%males.length],b=females[(j+Math.floor(turn/males.length))%females.length];
      if(!pairError(s,a,b,now,false))options.push({a,b,score:smart?missingOdds(s,a,b):0});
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
      return breed(s,a,b,1,now,random,sexRandom,specialRandom,true);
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
  return {upgrades,capacity,nurseryCapacity,hasSpace,chance,wellChance,migrate,valid,change,missingOdds,pairs,attempt,timer};
})();
