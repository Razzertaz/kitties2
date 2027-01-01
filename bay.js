"use strict";

// Coffee orders and secret recipes.
const Bay=(()=>{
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
  const served=b=>b.orders.reduce((a,n)=>a+n,0);
  const variety=b=>b.orders.filter(Boolean).length;
  const empty=()=>({specials:0,orders:drinks.map(()=>0)});
  const read=s=>s.bay||empty();
  const safe=n=>Number.isSafeInteger(n)&&n>=0&&n<=100000000;
  function valid(s){
    const b=s.bay;
    return b===undefined || !!b && safe(b.specials) && Array.isArray(b.orders) &&
      b.orders.length===drinks.length && b.orders.every(safe) && (!b.specials||served(b)>=2);
  }

  // Convert the former campaign once, before normal save validation.
  function migrate(s){
    const b=s.bay;
    if(!b || !Object.hasOwn(b,"chapter"))return true;
    const sizes=[7,12,19,14,41,24,32,9,36,48,8,25,17,39,68];
    if(!valid(s)||s.tipSteps!==undefined||!safe(b.chapter)||b.chapter>7||
      typeof b.lights!=="boolean"||typeof b.night!=="boolean"||b.night&&b.chapter<6||
      !Array.isArray(b.log)||b.log.length!==sizes.length||!b.bonds||typeof b.bonds!=="object"||
      !b.log.every(({n,best},i)=>safe(n)&&safe(best)&&(n?best>=sizes[i]&&best<=2*sizes[i]&&b.chapter>=2*Math.floor(i/5):best===0)))return false;
    const caught=b.log.reduce((n,f)=>n+f.n,0),known=b.log.filter(f=>f.n).length;
    if(!Object.entries(b.bonds).every(([id,n])=>/^[1-9]\d*$/.test(id)&&Number(id)<s.nextId&&safe(n)&&n)||
      Object.values(b.bonds).reduce((a,n)=>a+n,0)!==caught)return false;
    const checks=[caught>=1,served(b)>=2&&s.food>=2,s.born>=1&&known>=4,
      b.log.slice(5,10).reduce((a,f)=>a+f.n,0)>=3&&Object.values(b.bonds).some(n=>n>=4),
      total(s)>=6&&variety(b)>=5&&b.log.slice(10).filter(f=>f.n).length>=2,
      known>=10&&s.born>=4&&served(b)>=9,known===15&&variety(b)===9&&total(s)>=12];
    if(!checks.slice(0,b.chapter).every(Boolean))return false;
    for(const [chapter,key] of [[1,"bunting"],[3,"bell"],[5,"lantern"],[7,"guardian"]]){
      if(b.chapter<chapter)continue;
      if(!s.owned.includes(key))s.owned.push(key);
      if(key==="lantern"){
        if(b.night&&b.lights)s.sky=key;
      }else if(b.lights&&!s.active.includes(key))s.active.push(key);
    }
    s.tipSteps=[0,1,2].map(slot=>Math.ceil((b.chapter-slot)/3));
    s.bay={specials:b.specials,orders:b.orders};
    return true;
  }
  function credit(s,b,coins){
    if(s.coins>Number.MAX_SAFE_INTEGER-1000-coins)return false;
    s.bay=b;s.coins+=coins;return true;
  }
  // Three open tickets. Every unserved recipe is offered before repeats.
  function tickets(b){
    const start=served(b)%drinks.length;
    return drinks.map((_,i)=>(i+start)%drinks.length).sort((a,c)=>b.orders[a]-b.orders[c]).slice(0,3);
  }
  function serve(s,id,layers){
    if(!coffeeLevel(s))return 0;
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
    if(!coffeeLevel(s)||served(b)<2||!safe(b.specials+1)||special(s).answer!==layers||!credit(s,b,12))return false;
    b.specials++;
    return true;
  }

  return {special,solve,ingredients,drinks,read,served,variety,valid,migrate,tickets,serve};
})();
