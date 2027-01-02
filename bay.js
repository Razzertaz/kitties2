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
    ["Midnight truffle","252","Ada","Two layers of dark cocoa with a surprise in the middle."],
    ["Snowcap","011","Finn","One shot at the bottom, then two snowy layers of milk."]
  ];
  // The positions in each list are saved recipe IDs. Only sort copies for display.
  const menus=[drinks,[
    ["Orchard mist","351"],["Tidepool mocha","420"],["Velvet berry","512"],
    ["Harbor gold","031"],["Bramble leaf","543"],["Cloudbreak","140"],
    ["Honeycomb","321"],["Mint sail","413"],["Rosewater","154"],["Dusk roast","205"]
  ],[
    ["Lantern glow","0321"],["Blackberry tide","5041"],["Mint eclipse","2405"],
    ["Amber sail","3410"],["Harbor lights","5032"],["Wildflower","4315"],
    ["Pearl diver","1520"],["Cocoa garden","2431"],["Winter orchard","4253"],["Juniper moon","0412"]
  ]];
  const served=b=>b.orders.reduce((a,n)=>a+n,0);
  const variety=(b,tier=0)=>tier?(b.known?.[tier-1].length||0):b.orders.filter(Boolean).length;
  const empty=()=>({specials:0,orders:drinks.map(()=>0)});
  const read=s=>s.bay||empty();
  const safe=n=>Number.isSafeInteger(n)&&n>=0&&n<=100000000;
  function validCounts(b,count){
    return !!b && safe(b.specials) &&
      (b.three===undefined || safe(b.three)&&b.three<=b.specials) && Array.isArray(b.orders) &&
      b.orders.length===count && b.orders.every(safe) && (!b.specials||served(b)>=2);
  }
  const validId=(id,tier)=>Number.isInteger(id)&&id>=0&&id<menus[tier].length;
  function valid(s){
    const b=s.bay;
    return b===undefined || validCounts(b,drinks.length) &&
      (b.picks===undefined || b.known!==undefined&&Array.isArray(b.picks)&&b.picks.length===menus.length&&b.picks.every(validId)) &&
      (b.known===undefined || Array.isArray(b.known)&&b.known.length===2&&b.known.every((ids,i)=>
        Array.isArray(ids)&&ids.length<=solved(b,i+3)&&ids.length<=menus[i+1].length&&
        ids.every(id=>validId(id,i+1))&&new Set(ids).size===ids.length));
  }

  // Convert the former campaign once, before normal save validation.
  function migrateCampaign(s){
    const b=s.bay;
    if(!b || !Object.hasOwn(b,"chapter"))return true;
    const sizes=[7,12,19,14,41,24,32,9,36,48,8,25,17,39,68];
    if(!validCounts(b,9)||s.tipSteps!==undefined||!safe(b.chapter)||b.chapter>7||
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
  // The old generator was deterministic. Recover exact matching solutions
  // without granting recipes for unrelated puzzles or changing lifetime totals.
  function previousSolutions(s,size){
    const menu=menus[size-2],found=new Set();
    const count=solved(s.bay,size);
    for(let i=0;i<count&&found.size<menu.length;i++){
      const seed=s.seed+Math.imul(i+1,2654435761)+(size===3?1013904223:0);
      const answer=shuffle([0,1,2,3,4,5],seed>>>0).slice(0,size).join("");
      const id=menu.findIndex(([,recipe])=>recipe===answer);
      if(id>=0)found.add(id);
    }
    return [...found];
  }
  function migrate(s){
    if(!migrateCampaign(s))return false;
    const b=s.bay;
    if(b?.orders?.length===9){
      if(!validCounts(b,9)||b.picks!==undefined||b.known!==undefined||!Number.isSafeInteger(s.seed))return false;
      b.orders.push(0);
      b.known=[previousSolutions(s,3),previousSolutions(s,4)];
    }
    return true;
  }
  function credit(s,b,coins){
    if(s.coins>Number.MAX_SAFE_INTEGER-1000-coins)return false;
    s.bay=b;s.coins+=coins;return true;
  }
  // Draw with replacement. Keep each order through retries, tab changes and reloads.
  const draw=(tier,random)=>Math.floor(random()*menus[tier].length);
  function start(s,random=Math.random){
    if(!coffeeLevel(s)||s.bay?.picks)return false;
    const b=s.bay??=empty();
    b.picks=menus.map((_,tier)=>draw(tier,random));
    b.known??=[[],[]];
    return true;
  }
  function book(b,tier){
    return menus[tier].map(([name,recipe],id)=>{
      const done=tier?b.known?.[tier-1].includes(id):b.orders[id];
      return {id,name,recipe:done?recipe:null};
    }).sort((a,b)=>Number(!!b.recipe)-Number(!!a.recipe)||a.name.localeCompare(b.name));
  }
  const payouts=[8,21,36];
  const unlocked=b=>served(b)>=2;
  const solved=(b,size)=>size===3?(b.three||0):b.specials-(b.three||0);
  function board(b){
    return b.picks.map((id,tier)=>{
      const [title,recipe]=menus[tier][id],size=recipe.length;
      return {id,title,size,level:["Basic","Medium","Hard"][tier],locked:tier>0&&!unlocked(b),
        pay:payouts[tier],solved:tier?solved(b,size):served(b)};
    });
  }
  function serve(s,id,layers,random=Math.random){
    if(!coffeeLevel(s))return 0;
    const b=read(s);
    if(!b.picks||b.picks[0]!==id||layers!==drinks[id][1]||!safe(b.orders[id]+1))return 0;
    const coins=payouts[0];
    if(!credit(s,b,coins))return 0;
    b.orders[id]++;
    b.picks[0]=draw(0,random);
    return coins;
  }
  function shuffle(values,seed){
    for(let i=values.length-1;i>0;i--){
      seed=(Math.imul(1664525,seed)+1013904223)>>>0;
      const j=Math.floor(seed/4294967296*(i+1));
      [values[i],values[j]]=[values[j],values[i]];
    }
    return values;
  }
  // Keep the clues for each recipe consistent and uniquely solvable.
  function special(s,size=4){
    const tier=size-2,id=s.bay.picks[tier],ids=menus[tier][id][1];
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
    for(const clue of shuffle(pool,Math.imul(1+id+10*tier,2654435761))){
      const remaining=possible.filter(clue.test);
      if(remaining.length<possible.length){possible=remaining;clues.push(clue);}
      if(possible.length===1)break;
    }
    return {answer:ids,clues,choices:[...ids].sort(),guest:drinks[id][2]};
  }
  function solve(s,layers,size=4,random=Math.random){
    const b=read(s);
    if(![3,4].includes(size)||!coffeeLevel(s)||!unlocked(b)||!b.picks||!safe(b.specials+1))return false;
    const tier=size-2,id=b.picks[tier];
    if(menus[tier][id][1]!==layers||!credit(s,b,payouts[tier]))return false;
    if(size===3)b.three=solved(b,size)+1;
    b.specials++;
    const known=b.known[tier-1];
    if(!known.includes(id))known.push(id);
    b.picks[tier]=draw(tier,random);
    return true;
  }

  return {special,solve,ingredients,drinks,read,served,variety,valid,migrate,start,board,book,serve};
})();
