"use strict";

// Optional extension of a version 5 café. No random draws are made during loading.
const Bay=(()=>{
  const ports=[
    ["Gull Pier","Morning","A row of sun-bleached posts. Someone has left a jar of bait."],
    ["Apricot Sound","Sunset","Follow the red buoys past the old windmill."],
    ["Moonpool","Midnight","The tide here scatters stars at the touch of a paw."]
  ];
  // Species, body, markings, minimum size, journal note.
  const fish=[
    ["Button sprat","#80cabb","#126978",7,"Shoals shelter under the pier. Their eyes shine like brass buttons."],
    ["Jamfin","#ff966a","#ae4043",12,"The fishers swear this one comes running at the smell of toast."],
    ["Porcelain perch","#e8ede1","#4272a4",19,"No two wear the same blue brushstrokes."],
    ["Mint skipper","#90db9e","#207972",14,"It can skip over three waves before it has to get its fins wet."],
    ["Captain’s bass","#4d8793","#ffd268",41,"A gold stripe for every storm survived. Or so the captain says."],
    ["Cider carp","#e8ae43","#934444",24,"Orchard petals caught in the tide are its favourite supper."],
    ["Silk ribbon","#fcafb1","#923e64",32,"Look for the long pink pennant trailing behind it."],
    ["Teacup bream","#a3d8e1","#286993",9,"Small enough to turn around in a teacup. Please take our word for it."],
    ["Ember koi","#ff693e","#fff1c8",36,"An ember koi circling your boat means a letter is on its way."],
    ["Orchard ray","#9a6887","#ffdb83",48,"The shadow of a kite, gliding over the beds of sea lavender."],
    ["Star minnow","#95c5fb","#514991",8,"Look down on a cloudless night and the stars look back."],
    ["Ink comet","#545489","#71eee6",25,"It leaves a streak of blue that fades before you can count to ten."],
    ["Ghost lantern","#dbfbf0","#4f91b2",17,"Older than the lighthouse. Brighter on foggy nights."],
    ["Velvet moon","#a591ee","#493075",39,"A round silver visitor that sings below the waterline."],
    ["Dawn sovereign","#ffc85e","#a94d64",68,"One flash of its tail and the first gull of morning cries out."]
  ];
  const ingredients=[["Espresso","#5b3328"],["Milk","#ffefcd"],["Cocoa","#ae5936"],["Honey","#eea52e"],["Mint","#66b895"],["Berry","#cb5162"]];
  const drinks=[
    ["Dockside latte","001","Nell","I start before the gulls. Make it a double with a cloud of milk."],
    ["Honey fog","113","Ivo","Lots of milk. Just enough honey to get me singing."],
    ["Cocoa wake","021","June","Coffee first. Chocolate for courage. And a little milk."],
    ["Garden frost","414","Ollie","Mint on the bottom and the top, like a garden under snow."],
    ["Bramble cream","515","Bea","I want a slice of summer in a cup. Extra berries, please."],
    ["Bee sting","030","Sol","A little honey between two shots. My boat leaves in five."],
    ["After eight","214","Mae","The last chocolate of the day, with milk and a mint leaf."],
    ["Sunrise float","531","Kit","A berry sunrise, a line of gold and a white cloud above it."],
    ["Midnight truffle","252","Ada","Two layers of dark cocoa with a surprise in the middle."]
  ];
  const count=b=>b.log.filter(f=>f.n).length;
  const caught=b=>b.log.reduce((n,f)=>n+f.n,0);
  const served=b=>b.orders.reduce((a,n)=>a+n,0);
  const variety=b=>b.orders.filter(Boolean).length;
  const chapters=[
    ["A bottle at the pier","Nell · Harbour keeper","A cat brought me the old festival bell. No rope, no clapper, just a note tucked inside. Come down to the pier and help me find the rest.",
      "A strand of bunting for the café",12,(s,b)=>[["Land your first fish",caught(b),1]]],
    ["The light in the window","Ivo · Lamplighter","We used to leave a cup in the window for every boat still at sea. I can mend the string lights if you put the kettle on.",
      "Apricot Sound opens",22,(s,b)=>[["Serve café orders",served(b),2],["Feed your cats",s.food,2]]],
    ["Little paw prints","June · Postmaster","The note is a guest list. There are paw prints where the signatures should be. I think the kittens were meant to lead the parade.",
      "A brass bell for your counter",32,(s,b)=>[["Welcome a kitten",s.born,1],["Record different fish",count(b),4]]],
    ["The long crossing","Sol · Ferry captain","The old route winds past the orchard and out into open water. Take a friend who knows your hands. The last stretch is dark.",
      "Moonpool opens",44,(s,b)=>[["Catch fish at Apricot Sound",b.log.slice(5,10).reduce((n,f)=>n+f.n,0),3],["Catches with one companion",Math.max(0,...Object.values(b.bonds)),4]]],
    ["Paint the lanterns","Bea · Sign painter","Every family used to paint a lantern in the colours of their cat. Let me borrow your album. I want to get the little white socks right.",
      "Paper lanterns over the harbour",55,(s,b)=>[["Collect coat photos",total(s),6],["Serve different drinks",variety(b),5],["Discover Moonpool fish",b.log.slice(10).filter(f=>f.n).length,2]]],
    ["Home by lantern light","Nell · Harbour keeper","Listen. The bell has its voice back. When you ring it, every little boat will carry a lantern home. Will you stand beside me for the first one?",
      "Lantern Night in the café",80,(s,b)=>[["Record different fish",count(b),10],["Welcome kittens",s.born,4],["Serve café orders",served(b),9]]],
    ["The keeper’s key","Nell · Harbour keeper","At sunrise there was one boat left. On the seat, a little brass key and a tag with your café’s name. The harbour is yours to keep.",
      "The golden guardian statue",125,(s,b)=>[["Complete the field guide",count(b),15],["Master every recipe",variety(b),9],["Collect coat photos",total(s),12]]]
  ];
  const empty=()=>({chapter:0,specials:0,night:false,log:fish.map(()=>({n:0,best:0})),orders:drinks.map(()=>0),bonds:{},calm:false,lights:true});
  const read=s=>s.bay||empty();
  const level=n=>n>=10?3:n>=4?2:n>=1?1:0;
  const maxPort=b=>b.chapter>=4?2:b.chapter>=2?1:0;
  const tasks=(s,b=read(s))=>chapters[b.chapter]?.[5](s,b)||[];
  const ready=(s,b=read(s))=>b.chapter<chapters.length && tasks(s,b).every(([,n,total])=>n>=total);
  const safe=n=>Number.isSafeInteger(n)&&n>=0&&n<=100000000;
  function valid(s){
    const b=s.bay;
    if(b===undefined)return true;
    if(!b||!safe(b.specials)||typeof b.night!=='boolean'||(b.night&&b.chapter<6)||!safe(b.chapter)||b.chapter>chapters.length||typeof b.calm!=="boolean"||typeof b.lights!=="boolean"||
      !Array.isArray(b.log)||b.log.length!==fish.length||!Array.isArray(b.orders)||b.orders.length!==drinks.length||
      !b.orders.every(safe)||!b.bonds||typeof b.bonds!=="object"||Array.isArray(b.bonds))return false;
    if(!b.log.every((f,i)=>f&&safe(f.n)&&safe(f.best)&&(f.n?f.best>=fish[i][3]&&f.best<=2*fish[i][3]&&Math.floor(i/5)<=maxPort(b):f.best===0)))return false;
    let n=0;
    for(const [id,value] of Object.entries(b.bonds)){
      if(!/^[1-9][0-9]*$/.test(id)||Number(id)>=s.nextId||!safe(value)||!value)return false;
      n+=value;
    }
    return (!b.specials||served(b)>=2)&&n===caught(b)&&chapters.slice(0,b.chapter).every(ch=>ch[5](s,b).every(([,v,goal])=>v>=goal));
  }
  function credit(s,b,coins){
    if(s.coins>Number.MAX_SAFE_INTEGER-1000-coins)return false;
    s.bay=b;s.coins+=coins;return true;
  }
  function claim(s){
    const b=read(s);
    if(!ready(s,b))return false;
    const ch=chapters[b.chapter];
    if(!credit(s,b,ch[4]))return false;
    b.chapter++;
    if(b.chapter===6)b.night=true;
    return ch;
  }
  function land(s,catId,id,perfect,random=Math.random){
    const b=read(s),f=b.log[id];
    if(!byId(s,catId)||!Number.isInteger(id)||!f||Math.floor(id/5)>maxPort(b)||!safe(f.n+1))return null;
    const old=b.bonds[catId]||0;
    const cm=Math.round(fish[id][3]*(1+(perfect?.35:0)+random()*(perfect?.65:1)));
    const coins=(f.n?2:6)+(perfect?2:0)+Math.floor(id/5);
    if(!safe(old+1)||!credit(s,b,coins))return null;
    const result={coins,cm,fresh:!f.n,record:cm>f.best,level:level(old+1)>level(old)};
    f.n++;f.best=Math.max(f.best,cm);b.bonds[catId]=old+1;
    return result;
  }
  // Three open tickets. Every unserved recipe is offered before repeats.
  function tickets(b){
    const start=served(b)%drinks.length;
    return drinks.map((_,i)=>(i+start)%drinks.length).sort((a,c)=>b.orders[a]-b.orders[c]).slice(0,3);
  }
  function serve(s,id,layers){
    const b=read(s);
    if(!tickets(b).includes(id)||layers!==drinks[id][1]||!safe(b.orders[id]+1))return 0;
    const coins=b.orders[id]?2:6;
    if(!credit(s,b,coins))return 0;
    b.orders[id]++;return coins;
  }
  // Secret menu. Keep clues that narrow the set of possible glasses until
  // exactly one ordering remains. The guest keeps their order across reloads.
  function special(s){
    const b=read(s);
    let seed=(s.seed+Math.imul(b.specials+1,2654435761))>>>0;
    function shuffle(values){
      for(let i=values.length-1;i>0;i--){
        seed=(Math.imul(1664525,seed)+1013904223)>>>0;
        const j=Math.floor(seed/4294967296*(i+1));
        [values[i],values[j]]=[values[j],values[i]];
      }
      return values;
    }
    const ids=shuffle([0,1,2,3,4,5]).slice(0,4).join("");
    const permutations=str=>!str?[""]:[...str].flatMap(i=>permutations(str.replace(i,"")).map(rest=>i+rest));
    const pool=[];
    for(const a of ids)for(const d of ids){
      const gap=ids.indexOf(a)-ids.indexOf(d);
      if(gap<=0)continue;
      const A=ingredients[a][0],D=ingredients[d][0].toLowerCase();
      const add=(text,check)=>pool.push({text,test:x=>check(x.indexOf(a)-x.indexOf(d))});
      add(A+" is above "+D+".",n=>n>0);
      if(gap===1)add(A+" touches "+D+".",n=>Math.abs(n)===1);
      if(gap===2)add("One layer separates "+A.toLowerCase()+" and "+D+".",n=>Math.abs(n)===2);
      if(gap>1)add(A+" never touches "+D+".",n=>Math.abs(n)>1);
    }
    let possible=permutations(ids);
    const clues=[];
    for(const clue of shuffle(pool)){
      const remaining=possible.filter(clue.test);
      if(remaining.length<possible.length){possible=remaining;clues.push(clue);}
      if(possible.length===1)break;
    }
    return {answer:ids,clues,choices:[...ids].sort(),guest:drinks[b.specials%drinks.length][2]};
  }
  function solve(s,layers){
    const b=read(s);
    if(served(b)<2||!safe(b.specials+1)||special(s).answer!==layers||!credit(s,b,12))return false;
    b.specials++;
    return true;
  }

  // Each ripple has a distinct habitat. Alternate species after a successful catch.
  function shoals(b,zone){
    const i=zone*5;
    return [[0,1],[2,3],[4]].map(pool=>i+pool.reduce((a,c)=>b.log[i+a].n<=b.log[i+c].n?a:c));
  }
  function cast(s,catId,zone,spot){
    const b=read(s);
    if(!byId(s,catId)||!Number.isInteger(zone)||zone<0||zone>maxPort(b)||![0,1,2].includes(spot))return null;
    const id=shoals(b,zone)[spot],calm=b.calm||s.reduced;
    return {zone,spot,id,catId,calm,hits:0,misses:0,need:2+spot,phase:"cast",elapsed:0,marker:0,
      radius:.215-.032*spot+.017*level(b.bonds[catId]||0),center:.5,wait:1.55+spot*.35};
  }
  function advance(r,dt){
    r.elapsed+=dt;
    if(r.phase==="cast"&&r.elapsed>=r.wait){r.phase="reel";r.elapsed=0;}
    if(r.phase==="reel")r.marker=r.calm?r.center:.5-.5*Math.cos(r.elapsed*(2.3+r.spot*.37+r.hits*.15));
  }
  function pull(r){
    if(r.phase!=="reel"||(!r.calm&&r.elapsed<.15))return;
    if(Math.abs(r.marker-r.center)<=r.radius){
      r.hits++;
      r.center=[.5,.69,.32,.61][r.hits%4];
      if(r.hits>=r.need)r.phase="landed";
    }else if(++r.misses===3)r.phase="lost";
    r.elapsed=0;r.marker=r.calm?r.center:0;
  }
  return {special,solve,ports,fish,ingredients,drinks,chapters,read,count,caught,served,variety,level,maxPort,tasks,ready,valid,claim,land,tickets,serve,shoals,cast,advance,pull};
})();
