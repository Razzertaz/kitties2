"use strict";

// Headless, seeded playthroughs. Use the same classic scripts as the game, with
// no DOM, player saves, preview grants or changes to the game clock.
const fs=require("node:fs");
const path=require("node:path");
const {compileFunction}=require("node:vm");
const assert=require("node:assert/strict");
const source=["genetics","game","garden","bay"].map(name=>
  fs.readFileSync(path.join(__dirname,name+".js"),"utf8")).join("\n");
const {newGame,act,items,roomOffer,fields,adults,free,total,offers,guestTip,regularCount,
  odds,ways,targetCount,missingCare,decode,Garden,Bay,specialVariants,restMs,fulfilledWishes}=compileFunction(source+`
  return {newGame,act,items,roomOffer,fields,adults,free,total,offers,guestTip,regularCount,
    odds,ways,targetCount,missingCare,decode,Garden,Bay,specialVariants,restMs,fulfilledWishes};
`)();

// Seconds per full manual cycle, including time spent outside menus (garden
// clock running). These are explicit assumptions, not player telemetry.
const profiles={
  focused:{cycle:20,open:6,guest:1,finder:1},
  steady:{cycle:35,open:14,guest:.75,finder:.8},
  relaxed:{cycle:60,open:25,guest:.5,finder:.6}
};
const priorities=["brush","tray","regulars","basket","finder","bench","room2","kit",
  "regulars2","coffee1","regulars3","coffee2","room3","garden","extension","fountain",
  "pavilion","starRoses","wishingWell1","wishingWell2"];
const rooms=[];
for(let roomCount=1;roomOffer({roomCount});roomCount++)rooms.push(roomOffer({roomCount}));
const plan=[...priorities,...Object.keys(items).filter(k=>!priorities.includes(k)),
  ...rooms.slice(2).map(r=>"room"+r.room)];
const itemCost=Object.values(items).reduce((sum,item)=>sum+item[1],0);
const roomCost=rooms.reduce((sum,r)=>sum+r.cost,0);

function rng(seed){
  return ()=>{
    seed=(seed+0x6D2B79F5)>>>0;
    let t=Math.imul(seed^(seed>>>15),1|seed);
    t^=t+Math.imul(t^(t>>>7),61|t);
    return ((t^(t>>>14))>>>0)/4294967296;
  };
}

function simulate(seed,profile,limitHours=80){
  const random=rng(seed),choose=rng(seed^0x216fab31);
  const start=1700000000000,s=newGame(start,seed);
  let now=start,openSeconds=0,turn=0,goal=null,goalOdds=0;
  const at={},income={homes:0,guests:0,missions:0,coffee:0},purchases={};
  const elapsed=()=>(now-start)/1000;
  const mark=key=>{at[key]??=elapsed();};
  const owned=k=>s.owned.includes(k);
  const missing=new Set(fields.filter(id=>!s.album[id]));
  const forecasts=new Map();
  const stats={seed,at,income,purchases,litters:0,gardenRounds:0};
  function play(type,args={}){
    const result=act(s,{type,...args},now,random,random,random);
    assert.ok(result,`Rejected ${type} ${JSON.stringify(args)} at ${elapsed()}s, seed ${seed}`);
    return result;
  }
  function credit(source,fn){
    const before=s.coins;
    fn();
    income[source]+=s.coins-before;
  }
  function milestones(){
    for(const id of missing)if(s.album[id])missing.delete(id);
    if(!missing.size)mark("regular");
    if(Object.keys(s.specialCats).length===specialVariants.length)mark("special");
    if(s.wonAt!==null&&!at.album){
      at.album=(s.wonAt-start)/1000;
      stats.bornAtWin=s.born;
      stats.gapAtWin=Math.max(0,itemCost+roomCost+openingCost-30-Object.values(income).reduce((a,b)=>a+b,0));
    }
    if(total(s)>=120)mark("photos120");
  }
  function shop(){
    // Buy the first unlocked priority, saving up if coins are the only barrier.
    while(!at.upgrades){
      const count=total(s),next=roomOffer(s);
      const entry=plan.find(k=>k.startsWith("room")?next&&k==="room"+next.room&&owned("bench")&&next.photos<=count:
        !owned(k)&&count>=(items[k][3]||0)&&(!items[k][4]||owned(items[k][4])));
      if(!entry)break;
      const room=entry.startsWith("room")?next:null;
      const key=room?"room":entry;
      if(s.coins<(room?.cost??items[key][1]))break;
      play("buy",{key,room:room?.room});
      purchases[entry]=elapsed();
      now+=6000;
      if(key==="garden")mark("garden");
      if(key==="wishingWell1")mark("wellLevel1");
      if(key==="wishingWell2")mark("bothBoosts");
      if(key==="coffee1"){
        const coffeeDraw=rng(seed^0x54c761);
        Bay.start(s,coffeeDraw);
        for(let i=0;i<Bay.drinks.length;i++){
          const id=Bay.board(s.bay)[0].id;
          credit("coffee",()=>assert.ok(Bay.serve(s,id,Bay.drinks[id][1],coffeeDraw)));
          now+=10000;
        }
      }
      if(s.owned.length===Object.keys(items).length&&!roomOffer(s)){
        mark("upgrades");
        stats.photosAtUpgrades=total(s);
      }
    }
    for(let slot=0;slot<regularCount(s);slot++){
      let tip;
      while((tip=guestTip(s,slot))?.ready){
        credit("missions",()=>play("claimTip",{slot,step:tip.step}));
        now+=4000;
      }
    }
  }
  function home(cat){
    const offer=cat.seat!==null && choose()<profile.guest?offers(s,cat)[0]:null;
    credit(offer?"guests":"homes",()=>play("adopt",{id:cat.id,guest:offer?.guest??null,step:offer?.step}));
  }
  function garden(){
    if(!s.garden)return;
    const limit=Garden.capacity(s)/2;
    for(const sex of ["male","female"]){
      const roster=adults(s,now).filter(c=>c.sex===sex);
      const places=limit-roster.filter(c=>s.garden.members.includes(c.id)).length;
      for(const c of roster.filter(c=>!s.garden.members.includes(c.id)).slice(0,places)){
        play("garden",{key:"join",id:c.id});
        now+=3000;
      }
    }
    openSeconds+=profile.open;
    if(openSeconds<30)return;
    openSeconds-=30;
    stats.gardenRounds++;
    const result=Garden.attempt(s,now,undefined,turn++,random,random,random);
    if(result){
      milestones();
      home(result.babies[0].cat);
      now+=5000;
    }
  }
  // Like Coat Finder, rank available pairs by the missing part of the forecast.
  // Retain forecasts only for this run, never look at future random draws.
  function forecast(a,b){
    const key=a.id+"/"+b.id;
    let row=forecasts.get(key);
    if(!row){
      row={counts:odds(a.g,b.g)};
      forecasts.set(key,row);
    }
    if(row.left!==missing.size){
      let n=0;
      for(const id of missing)n+=row.counts[id];
      row.left=missing.size;row.score=n;
    }
    return row;
  }
  const pick=list=>list[Math.floor(choose()*list.length)];
  function select(){
    const cats=adults(s,now);
    const males=cats.filter(c=>c.sex==="male"),females=cats.filter(c=>c.sex==="female"&&c.restUntil<=now);
    if(!females.length)return null;
    if(goal!==null&&!missing.has(goal))goal=null;
    if(!missing.size||choose()>=profile.finder)return [pick(males),pick(females)];
    if(!owned("finder"))return [males[1],females.find(c=>c.id===3)||pick(females)];
    let best=-1,pair;
    if(goal===null){
      for(const a of males)for(const b of females){
        const n=forecast(a,b).score;
        if(n>best){best=n;pair=[a,b];}
      }
      if(best>=ways*.05)return pair;
      goal=pick([...missing]);
      now+=8000;
    }
    best=-1;
    for(const a of males)for(const b of females){
      const value=forecast(a,b).counts[goal];
      if(value>best){best=value;pair=[a,b];}
    }
    goalOdds=best;
    // A blocked goal needs new carriers. The two complementary shop lines
    // can supply every missing allele, even after an unlucky start.
    if(!best)return [males[1],females.find(c=>c.id===3)||pick(females)];
    return pair;
  }
  // Build a mixed roster, then keep kittens that improve the odds of a hard
  // target. Never sell the founders or garden guests to make room.
  function keep(cat){
    if(!missing.size)return false;
    const others=s.cats.filter(c=>c.id!==cat.id&&c.seat!==null);
    const same=others.filter(c=>c.sex===cat.sex);
    if(same.some(c=>c.g.join()===cat.g.join()))return false;
    if(goal===null||!missing.has(goal))return free(s)>=3 && same.length<14 && choose()<.45;
    const mates=others.filter(c=>c.sex!==cat.sex);
    const value=c=>Math.max(...mates.map(p=>targetCount(c.g,p.g,goal).count));
    const improvement=value(cat);
    if(improvement<=goalOdds && (goalOdds>0||choose()>.3))return false;
    if(free(s)<3||same.length>=18){
      const replace=same.find(c=>c.id>4&&!s.garden?.members.includes(c.id));
      if(!replace)return false;
      home(replace);
      for(const key of forecasts.keys())if(key.startsWith(replace.id+"/")||key.endsWith("/"+replace.id))forecasts.delete(key);
    }
    now+=5000;
    return true;
  }
  for(const [key,sex] of [["Saffron","female"],["Mist","male"]])play("buy",{key,sex});
  const openingCost=30-s.coins;
  now+=30000;
  milestones();
  while(elapsed()<limitHours*3600 && (!at.upgrades||!at.album)){
    shop();
    if(at.upgrades&&at.album)break;
    if(owned("kit")&&s.cats.some(missingCare))play("kit");
    now+=profile.open*1000;
    garden();
    if(at.upgrades&&at.album)break;
    const pair=select();
    if(!pair){now+=restMs;continue;}
    const [a,b]=pair,ids={a:a.id,b:b.id};
    if(missingCare(a)||missingCare(b)){
      if(owned("tray"))play("pairCare",ids);
      else for(const c of pair)for(const key of ["food","love"])if(!c[key])play("care",{id:c.id,key});
    }
    now+=owned("tray")?4000:10000;
    const result=play("breed",{...ids,n:owned("basket")?3:1});
    stats.litters++;
    milestones();
    for(const {cat} of result.babies)if(!keep(cat))home(cat);
    now+=(profile.cycle-profile.open-4)*1000;
  }
  assert.ok(decode(JSON.stringify(s),now),"Invalid final save for seed "+seed);
  const spent=openingCost+s.owned.reduce((n,k)=>n+items[k][1],0)+rooms.slice(0,s.roomCount-1).reduce((n,r)=>n+r.cost,0);
  assert.equal(30+Object.values(income).reduce((x,y)=>x+y,0)-spent,s.coins);
  if(at.album&&at.upgrades)at.both=Math.max(at.album,at.upgrades);
  return {...stats,born:s.born,gardenBorn:s.garden?.born||0,photos:total(s),coins:s.coins,
    missing:missing.size,requests:fulfilledWishes(s),adoptions:s.adopted};
}

function distribution(values){
  const sorted=values.filter(Number.isFinite).sort((a,b)=>a-b);
  const quantile=q=>{
    const i=(sorted.length-1)*q,lo=Math.floor(i),hi=Math.ceil(i);
    return sorted.length?+(sorted[lo]+(sorted[hi]-sorted[lo])*(i-lo)).toFixed(2):null;
  };
  return {n:sorted.length,p10:quantile(.1),median:quantile(.5),p90:quantile(.9)};
}
function summarize(runs){
  const hours={};
  for(const key of ["photos120","garden","wellLevel1","bothBoosts","regular","special","album","upgrades","both"])
    hours[key]=distribution(runs.map(r=>r.at[key]/3600));
  const stats={};
  for(const key of ["bornAtWin","gapAtWin","photosAtUpgrades","born","gardenBorn","adoptions","requests"])
    stats[key]=distribution(runs.map(r=>r[key]));
  const minutesBetween=(a,b)=>distribution(runs.map(r=>(r.purchases[b]-r.purchases[a])/60));
  return {runs:runs.length,hours,stats,
    wellMinutes:[minutesBetween("starRoses","wishingWell1"),minutesBetween("wishingWell1","wishingWell2")],
    specialGapHours:distribution(runs.map(r=>(r.at.special-r.at.regular)/3600)),
    extraSpecialHours:distribution(runs.map(r=>Math.max(0,r.at.special-r.at.regular)/3600)),
    withinTwoHours:runs.filter(r=>Math.abs(r.at.special-r.at.regular)<=7200).length,
    boughtByWin:runs.filter(r=>r.at.upgrades<=r.at.album).length,
    specialsLast:runs.filter(r=>r.at.special>r.at.regular).length,
    extraHours:distribution(runs.map(r=>(r.at.both-r.at.album)/3600)),
    unfinished:runs.filter(r=>!r.at.both).map(r=>({seed:r.seed,photos:r.photos,upgrades:!!r.at.upgrades}))};
}
if(require.main===module){
  const n=Number(process.argv[2]||5),selected=process.argv[3]||"all";
  assert.ok(Number.isInteger(n)&&n>0&&(selected==="all"||Object.hasOwn(profiles,selected)),
    "Usage: node balance.cjs [runs] [all|steady|focused|relaxed] [--json]");
  const results={};
  for(const [name,profile] of Object.entries(profiles)){
    if(selected!=="all"&&selected!==name)continue;
    const runs=Array.from({length:n},(_,i)=>simulate(77+i,profile));
    results[name]={profile,summary:summarize(runs),runs};
  }
  const costs={items:Object.keys(items).length,itemCost,rooms:rooms.length,roomCost,total:itemCost+roomCost};
  if(process.argv.includes("--json"))console.log(JSON.stringify({costs,results}));
  else{
    console.log(costs);
    for(const [name,{profile,summary}] of Object.entries(results)){
      console.log(name,profile,"Active hours, seeds 77 to",76+n);
      console.table(summary.hours);
      console.table(summary.stats);
      console.log("Minutes from Star Roses to Well I, then from Well I to Well II:",summary.wellMinutes);
      console.log("Specials minus regular coats (hours):",summary.specialGapHours,
        "Within 2 hours:",summary.withinTwoHours,"Extra wait for specials:",summary.extraSpecialHours);
      console.log("Bought all by victory:",summary.boughtByWin,"Specials last:",summary.specialsLast,
        "Extra hours for purchases after winning:",summary.extraHours,"Unfinished at 80h:",summary.unfinished);
    }
  }
}
module.exports={simulate,summarize,profiles,itemCost,roomCost};
