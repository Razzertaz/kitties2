"use strict";

const previewPath=typeof location!=="undefined" && location.pathname.match(/\/previews\/(pr-\d+)(?:\/|$)/);
const saveSuffix=".harbor3d"+(previewPath?":"+previewPath[1]:"");
// Keep the schema version isolated in previews; V3–V5 saves migrate to V6.
const cafeSaveKey="kitties.v6"+saveSuffix;
const legacyKey="kitties.v3"+saveSuffix;
const legacyKeys=["kitties.v5"+saveSuffix,"kitties.v4"+saveSuffix,legacyKey];
const versionMessage="This save is from a different version of Kitties. Your current café is unchanged.";
const fullMessage="Café full · Find a home";
const roomSize=15, restMs=20000, growthMs=60000, feedBoostMs=30000;
const standardPay=10;
const cafeVisitMs=s=>s.owned.includes("coffee2")?10000:s.owned.includes("coffee1")?30000:60000;
const items={
  garden:["Rose Garden",5000,"Invite four adults to a glasshouse with a separate nursery.",120],
  extension:["Garden Expansion",3000,"Room for eight garden guests.",120,"garden"],
  fountain:["Fountain of Love",4500,"Raise each pair’s chance from 15% to 25% every 30 seconds.",120,"garden"],
  pavilion:["Butterfly Pavilion",6000,"Room for twelve garden guests and a colony of butterflies.",120,"extension"],
  matchmaker:["Matchmaker",10000,"Give first choice to pairs with the best odds of a missing coat.",120,"garden"],
  brush:["Grooming Brush",44,"Fill all of a cat's hearts with one tap."],
  ball:["Yarn Ball",48,"Play Yarn Rally with a cat. Catch ten returns to win!"],
  regulars:["Café Regulars",150,"Seat one guest. Every 60s or faster with coffee, they pet and feed one cat, starting in this room.",8],
  regulars2:["Second Guest",250,"Seat two guests. Each cares for a different cat every 60s, or faster with coffee.",8,"regulars"],
  regulars3:["Third Guest",400,"Seat three guests. Each cares for a different cat every 60s, or faster with coffee.",8,"regulars2"],
  coffee1:["Coffee Upgrade I",150,"Serve better coffee. Café guests care for cats every 30 seconds.",0,"regulars"],
  coffee2:["Coffee Upgrade II",300,"Perfect the blend. Café guests care for cats every 10 seconds.",0,"coffee1"],
  tray:["Pair Care Tray",200,"Feed and pet both parents.",8,"brush"],
  bench:["Window Bench",270,"Add a window perch and unlock rooms with 15 spaces each.",16],
  basket:["Large Basket",750,"Welcome up to three kittens at a time.",24],
  bow:["Red Bow",6,"Choose a cat to wear it."],
  scarf:["Mint Scarf",6,"Choose a cat to wear it."],
  rug:["Sun Rug",10,"Warm up the floor."],
  plant:["Hanging Plant",10,"Bring greenery to the window."],
  journal:["Pair Journal",180,"Save up to three pairs in Breeding.",12],
  rail:["Postcard Rail",345,"Display three cards from your archive.",24],
  kit:["Café Care Kit",1000,"Click the food bowls in any room to feed and pet every cat in the café.",40,"tray"],
  golden:["Golden Hour",900,"Watch the sun set over the harbor.",60],
  cozy:["Cozy Corner",1350,"A padded bed with an optional blanket.",80],
  night:["Starlit Harbor",1800,"See the stars reflected in the water.",100]
};
const upgrades=["brush","tray","bench","basket"], projects=["journal","rail","kit","golden","cozy","night"];
const accessories=["bow","scarf"], decorations=["rug","plant","cozy","blanket"];
const specialVariants=[
  {id:"rainbow",name:"Rainbow",weight:40}, {id:"golden",name:"Golden",weight:32},
  {id:"cosmic",name:"Cosmic",weight:24}, {id:"aurora",name:"Aurora",weight:20},
  {id:"frost",name:"Frost",weight:16}, {id:"sakura",name:"Sakura",weight:12},
  {id:"ember",name:"Ember",weight:8}, {id:"moonlight",name:"Moonlight",weight:8},
  {id:"prism",name:"Prism",weight:4}, {id:"stardust",name:"Stardust",weight:4}
];
const specialChanceTotal=specialVariants.reduce((sum,v)=>sum+v.weight,0);
function rollSpecial(random=Math.random) {
  const roll=random()*10000;
  let edge=0;
  for(const variant of specialVariants) { edge+=variant.weight; if(roll<edge) return variant.id; }
  return null;
}
const ballColors=["Coral","Harbor Blue","Peach","Moonlight"];
function cosmeticOptions(s) {
  return {
    decorations:decorations.filter(key=>s.owned.includes(key==="blanket"?"cozy":key)),
    skies:["day",...["golden","night"].filter(key=>s.owned.includes(key))],
    ball:s.owned.includes("ball"),
    rail:s.owned.includes("rail")
  };
}
// Temperament is independent of the genetics and shop random streams.
// Old cats have a stable fallback, even when their parents have been adopted.
const temperaments=[
  ["Curious","Follows your pointer and investigates the room.","look","stretch","look"],
  ["Affectionate","Greets friends with a cheek rub and makes biscuits.","knead","wash","knead"],
  ["Playful","Pounces on imaginary prey and chases yarn.","pounce","look","pounce"],
  ["Lazy","Loves long naps and longer stretches.","yawn","stretch","yawn"],
  ["Mischievous","Wiggles before springing a surprise on a friend.","pounce","wash","look"],
  ["Shy","Warms up slowly and prefers quiet company.","peek","knead","peek"],
  ["Royal","Grooms every whisker and likes a good vantage point.","wash","look","wash"]
];
function natureRoll(s,c) {
  let n=Math.imul(c.id,0x9e3779b1)^s.seed;
  n=Math.imul(n^(n>>>16),0x7feb352d);
  n=Math.imul(n^(n>>>15),0x846ca68b);
  return (n^(n>>>16))>>>0;
}
// A separate seeded draw per cat keeps the result stable on reload and rename.
// It never reads parents, genes or rarity, or consumes a breeding roll.
function natureOf(s,c) {
  return natureRoll(s,c)%temperaments.length;
}
const signatures={
  rainbow:["Dancer","twirl"],golden:["Regal","pride"],cosmic:["Stargazer","stars"],
  aurora:["Dreamer","sway"],frost:["Snow tracker","drift"],sakura:["Petal catcher","petal"],
  ember:["Firecracker","spark"],moonlight:["Night singer","sing"],prism:["Light chaser","glint"],
  stardust:["Wish maker","wish"]
};
function friendLevel(s,a,b){
  return s.friendships?.find(([x,y])=>x===Math.min(a,b)&&y===Math.max(a,b))?.[2]||0;
}
function makeFriends(s,a,b){
  const edges=s.friendships??=[];
  const low=Math.min(a,b),high=Math.max(a,b);
  const pair=edges.find(([x,y])=>x===low&&y===high);
  if(pair?.[2]===3)return false;
  if(pair)pair[2]++;
  else edges.push([low,high,1]);
  return true;
}
function validFriends(s){
  if(s.friendships===undefined)return true;
  const ids=new Set(s.cats.map(c=>c.id)),seen=new Set();
  return Array.isArray(s.friendships)&&s.friendships.length<=ids.size*(ids.size-1)/2&&
    s.friendships.every(pair=>{
      if(!Array.isArray(pair)||pair.length!==3)return false;
      const [a,b,n]=pair,key=a+"/"+b;
      if(a>=b||!ids.has(a)||!ids.has(b)||![1,2,3].includes(n)||seen.has(key))return false;
      seen.add(key);return true;
    });
}
const habits=[
  ["Hides in a box with just the ears showing.","I bought Clover a bed. The box won."],
  ["Watches seagulls from the windowsill.","Clover counted seven seagulls today. I think it was the same one."],
  ["Kneads a pillow with alternating paws.","Clover stretched my sweater a whole size."]
];
// Append new goals after the original 17 so existing save IDs remain stable.
const extraAchievements=[
  ["Busy Nursery","Welcome 25 kittens.",s=>[s.born,25]],
  ["A Hundred Whiskers","Welcome 100 kittens.",s=>[s.born,100]],
  ["Generations of Love","Welcome 500 kittens.",s=>[s.born,500]],
  ["Happy Tummies, Happy Hearts","Fill 100 bowls and 100 hearts.",s=>[Math.min(s.food,s.love),100]],
  ["Endless Affection","Fill 500 bowls and 500 hearts.",s=>[Math.min(s.food,s.love),500]],
  ["New Beginnings","Find homes for 25 cats.",s=>[s.adopted,25]],
  ["A Hundred Happy Homes","Find homes for 100 cats.",s=>[s.adopted,100]],
  ["Harbor Favorite","Complete 10 guest stories.",s=>[completed(s),10]],
  ["Beloved by the Town","Complete 30 guest stories.",s=>[completed(s),30]],
  ["Half the Harbor","Open five café rooms.",s=>[s.roomCount,5]],
  ["Harbor Empire","Open all 10 café rooms.",s=>[s.roomCount,10]],
  ["A Café Full of Paws","Have 15 cats at once.",s=>[s.cats.length,15]],
  ["One Hundred and Fifty Purrs","Have 150 cats at once.",s=>[s.cats.length,150]],
  ["The Usual, Please","Unlock Café Regulars.",s=>[Number(s.owned.includes("regulars")),1]],
  ["A Harbor to Call Home","Complete all six Harbor Projects.",s=>[projects.filter(k=>s.owned.includes(k)).length,projects.length]],
  ["Purrfectly Dressed","Have two cats wearing accessories at once.",s=>[s.cats.filter(c=>c.wear).length,2]],
  ["Matchmaker","Save three pairs in the Pair Journal.",s=>[s.journal.length,3]],
  ["Memories on the Wall","Display three postcards on the rail.",s=>[s.rail.length,3]],
  ["A Familiar Face","Adopt a cat from your album.",s=>[s.albumPurchases||0,1]],
  ["A Little Extra Care","Hand-feed a kitten to help it grow faster.",s=>[Number(s.cats.some(c=>c.handFed)),1]],
  ["Forever Home","Protect a cat from adoption.",s=>[Number(s.cats.some(c=>c.locked)),1]],
  ["Blue Belle","Breed a Blue kitten.",s=>[Number(s.bred.some(id=>parts(id)[0]===2)),1]],
  ["Cream Dream","Breed a Cream kitten.",s=>[Number(s.bred.some(id=>parts(id)[0]===5)),1]],
  ["Pattern Collector","Breed all three tabby patterns: Marbled, Striped and Spotted.",s=>[new Set(s.bred.filter(id=>parts(id)[1]===1).map(id=>parts(id)[2])).size,3]],
  ["Point Taken","Breed a Colorpoint kitten.",s=>[Number(s.bred.some(id=>parts(id)[5]===1)),1]],
  ["Spotted Surprise","Breed a Spotted kitten from two Striped parents.",s=>[Number(s.bredGoals.includes("spotted-from-striped")),1]],
  ["Marbled Miracle","Breed a Marbled kitten from two Striped parents.",s=>[Number(s.bredGoals.includes("marbled-from-striped")),1]],
  ["Point of Inheritance","Breed a Colorpoint kitten from two Cc parents.",s=>[Number(s.bredGoals.includes("colorpoint-from-carriers")),1]],
  ["Tortoiseshell Treasure","Breed a Tortoiseshell kitten.",s=>[Number(s.bred.some(id=>parts(id)[0]>=6 && parts(id)[0]<=9)),1]],
  ["Tortie Points","Breed a Tortoiseshell Colorpoint kitten.",s=>[Number(s.bred.some(id=>parts(id)[0]>=6 && parts(id)[0]<=9 && parts(id)[5]===1)),1]],
  ["All Recessive","Breed a kitten with lowercase alleles in every gene pair.",s=>[Number(s.bredGenes.includes("bb dd aa ll ss oo pp cc")),1]],
  ["All Dominant","Breed a kitten with uppercase alleles in every gene pair.",s=>[Number(s.bredGenes.includes("BB DD AA LL SS OO PP CC")),1]],
  ["A Full House","Breed a litter of three kittens at once.",s=>[Number(s.bredGoals.includes("triple-litter")),1]],
  ...specialVariants.map(v=>[v.name,"Breed a "+v.name+" special cat.",s=>[Number(!!s.specialCats[v.id]),1]])
];
const milestones=[12,30,60,90,fields.length];
const achievements=[
  ["Four Little Paws","Welcome a kitten."],["Gentle Hands","Fill 10 bowls and 10 hearts."],
  ["The Six Base Colors","Collect Black, Blue, Chocolate, Lilac, Red and Cream coats."],["It Runs in the Family","Breed a long-haired kitten from two short-haired cats."],
  ["Hidden Color","Breed a dd kitten from two Dd parents."],["Eight of a Kind","Breed a Bb Dd Aa Ll Ss Oo Pp Cc kitten."],
  ["Lilac Love","Welcome a Lilac kitten."],["Paw Prints","Find all three types of white markings."],
  ["A Good Home","Fulfill a guest request."],["Greetings from Home","Complete three guest stories."],
  ["Room to Grow","Buy the brush, tray, bench, and basket."],["Picture Perfect","Dress a cat with a decoration on display."],
  ...["First Page","Harbor Views","Harbor Explorer","Coat Collector","Every Color in the Harbor"].map((name,i)=>[name,"Collect "+milestones[i]+" photos."]),
  ...extraAchievements.map(([name,desc])=>[name,desc])
];
const awardId=i=>String(i+1).padStart(2,"0");
const earnedAward=(s,i)=>Object.hasOwn(s.awards,awardId(i));
const awardCount=s=>achievements.filter((_,i)=>earnedAward(s,i)).length;
const allAchievementsEarned=s=>awardCount(s)===achievements.length;
const natural=n=>Number.isSafeInteger(n) && n>=0;
const time=n=>natural(n) && n<=8640000000000000;
const sameGenes=(a,b)=>a.join("")===b.join("");
const sexNames={male:"Male",female:"Female"};
const byId=(s,id)=>s.cats.find(c=>c.id===id);
const total=s=>Object.keys(s.album).length;
const adults=(s,now)=>s.cats.filter(c=>adult(c,now));
const breedingCandidates=(s,now)=>adults(s,now).sort((a,b)=>a.name.localeCompare(b.name,"en",{sensitivity:"base",numeric:true}) || a.id-b.id);
const capacity=s=>s.roomCount*roomSize;
const free=s=>capacity(s)-s.cats.length;
const roomOf=c=>1+Math.floor(c.seat/roomSize);
const roomCats=(s,room=s.currentRoom)=>s.cats.filter(c=>roomOf(c)===room);
const litterSize=(s,n)=>Math.min(free(s),s.owned.includes("basket") && [2,3].includes(n)?n:1);
const suggestedSex=s=>s.cats.filter(c=>c.sex==="male").length>s.cats.length/2?"female":"male";
const mother=(a,b)=>a.sex==="female"?a:b;
const restSeconds=(c,now)=>Math.max(0,Math.ceil((c.restUntil-now)/1000));
function vacant(s,room) {
  const occupied=new Set(s.cats.map(c=>c.seat));
  const start=(room-1)*roomSize;
  return Array.from({length:roomSize},(_,i)=>start+i).filter(i=>!occupied.has(i));
}
// Validate the entire move before changing any seat; cats already there stay put.
function roomMovePlan(s,ids,room) {
  if(!natural(room) || room<1 || room>s.roomCount) return {reason:"Choose a destination room."};
  if(!Array.isArray(ids) || !ids.length) return {reason:"Select cats to move."};
  const cats=ids.map(id=>byId(s,id));
  if(new Set(ids).size!==ids.length || cats.some(c=>!c)) return {reason:"Invalid cat selection."};
  const moving=cats.filter(c=>roomOf(c)!==room),seats=vacant(s,room);
  if(!moving.length) return {reason:"All selected cats are already in this room."};
  if(moving.length>seats.length) return {reason:`Needs ${moving.length} spaces; only ${seats.length} available.`};
  return {moving,seats,reason:""};
}
function seatsFor(s,n) {
  const order=[s.currentRoom,...Array.from({length:s.roomCount},(_,i)=>i+1).filter(r=>r!==s.currentRoom)];
  const spaces=order.map(r=>vacant(s,r));
  return (spaces.find(list=>list.length>=n)||spaces.flat()).slice(0,n);
}
const legacyShopLines=Object.fromEntries(Object.entries(shopLines).map(([name,line])=>[
  name,line.flatMap(g=>["Ss","ss"].flatMap(s=>["PP","Pp"].map(p=>[...g.slice(0,4),s,g[5],p,g[7]])))
]));
const shopReferenceGenotypes=[...shopGenotypes,...Object.values(legacyShopLines).flat(),...Object.values(bases)];
const shopGeneKeys=new Set(shopReferenceGenotypes.map(g=>g.join(" ")));
function breedingDepth(c) {
  return c.depth ?? (shopGeneKeys.has(genesForSex(c.g,"female").join(" "))?0:1);
}
function albumOffer(s,id) {
  const photo=fields.includes(id)?s.album[id]:null;
  if(!photo) return {reason:"Photo not collected"};
  const depth=breedingDepth(photo);
  const comparable=genesForSex(photo.g,"female");
  const distance=Math.min(...shopReferenceGenotypes.map(g=>g.filter((pair,i)=>pair!==comparable[i]).length));
  const cost=80+60*Math.min(depth,16)+25*distance;
  return {cost,depth,reason:!free(s)?fullMessage:s.coins<cost?"Not enough coins":""};
}
function register(s,c,now) {
  const id=field(c.g,c.sex);
  if(s.album[id]) return false;
  s.album[id]={name:c.name,g:[...c.g],at:now,depth:breedingDepth(c)};
  return true;
}
function addCat(s,name,g,sex,seat,origin,now,parents=[]) {
  const genes=genesForSex(g,sex);
  const c={id:s.nextId++,name,g:genes,sex,seat,origin,parents,adultAt:now+(parents.length?growthMs:0),
    restUntil:0,food:false,love:false,wear:""};
  s.cats.push(c);
  return c;
}
function shopGenes(s,base) {
  const index=Object.values(s.purchases).reduce((sum,count)=>sum+count,0);
  const line=shopLines[base];
  return line[(s.seed+index)%line.length];
}
function addBase(s,base,sex,now,shop=true,genotype=null,starterName=null) {
  const g=genotype || (shop?shopGenes(s,base):bases[base]);
  const purchaseCount=++s.purchases[base];
  const name=starterName || (purchaseCount===1 && !s.cats.some(c=>c.name===base)?base:nextName(s)+" · "+base);
  const c=addCat(s,name,g,sex,seatsFor(s,1)[0],base,now);
  register(s,c,now);
  return c;
}
function newGame(now=Date.now(),seed=Math.floor(Math.random()*4294967296)) {
  const s={version:6,roomSize,seed,start:now,nextId:1,coins:30,target:null,targetSticky:false,wonAt:null,cats:[],album:{},
    roomCount:1,currentRoom:1,owned:[],active:[],cards:[],guests:{},awards:{},food:0,love:0,born:0,adopted:0,
    reduced:false,hints:true,ballOut:false,ballColor:0,sky:"day",rail:[],journal:[],specialCats:{},usedNames:[],nameIndex:0,
    purchases:Object.fromEntries(Object.keys(bases).map(k=>[k,0])),bred:[],bredGenes:[],bredGoals:[]};
  let firstIndex=(seed+57)%shopLines.Miso.length;
  let first=shopLines.Miso[firstIndex];
  while(baseFields.slice(2).includes(field(first,"male"))) {
    firstIndex=(firstIndex+1)%shopLines.Miso.length;
    first=shopLines.Miso[firstIndex];
  }
  let next=(seed+41)%shopLines.Miso.length;
  let second=shopLines.Miso[next];
  while(field(second,"female")===field(first,"male") || baseFields.slice(2).includes(field(second,"female"))) {
    next=(next+1)%shopLines.Miso.length;
    second=shopLines.Miso[next];
  }
  const miso=addBase(s,"Miso","male",now,false,first,"Pip");
  const cinnamon=addBase(s,"Cinnamon","female",now,false,second,"Poppy");
  s.starterFields=[field(miso.g,miso.sex),field(cinnamon.g,cinnamon.sex)];
  for(let i=0;i<3;i++) s.guests[i]=makeGuest(s,i);
  return s;
}
function pairError(s,a,b,now,care=true) {
  if(!a || !b || byId(s,a.id)!==a || byId(s,b.id)!==b) return "Choose two cats in the café.";
  const reason=pairReason(a,b,now);
  if(reason || !care) return reason;
  if(!free(s)) return fullMessage;
  const mom=mother(a,b);
  if(mom.restUntil>now) return mom.name+" is resting · "+restSeconds(mom,now)+"s";
  const needs=[a,b].filter(missingCare).map(c=>c.name+" needs "+[c.food?"":"food",c.love?"":"petting"].filter(Boolean).join(" and "));
  return needs.length?needs.join(". ")+".":"";
}
function adviceTip(s,now,pairIds=[]) {
  if(!free(s)) return {type:"full",text:fullMessage};
  if(s.target!==null) return {type:"goal",text:`Breeding Goal #${s.target+1} · ${description(s.target)}`};
  if(s.wonAt) return {type:"won",text:"All "+fields.length+" photos collected!"};
  if(s.hints && !s.born) {
    const [a,b]=pairIds.map(id=>byId(s,id));
    if(!a || !b) return {type:"first-litter",text:"Choose an adult male and an adult female in Breeding."};
    const error=pairError(s,a,b,now);
    return {type:"first-litter",text:error || a.name+" and "+b.name+" are ready. Open Breeding."};
  }
  if(s.hints && !s.owned.includes("brush") && s.coins>=items.brush[1])
    return {type:"brush",text:items.brush[0]+" · "+items.brush[1]+" coins"};
  return {type:"progress",text:total(s)+"/"+fields.length+" photos · "+completed(s)+" completed guest stories"};
}

const canBoost=(c,now)=>!adult(c,now) && c.origin==="born" && !c.handFed;
function careFor(s,c,key) {
  if(c[key]) return false;
  c[key]=true;
  s[key]++;
  return true;
}
// A separate stream keeps sex draws out of the inheritance sequence.
let sexSeed=Math.floor(Math.random()*4294967296);
function drawSex() {
  sexSeed=(Math.imul(sexSeed,1664525)+1013904223)>>>0;
  return sexSeed/4294967296;
}
function breed(s,a,b,n,now,random=Math.random,sexRandom=drawSex,specialRandom=Math.random) {
  if(pairError(s,a,b,now)) return null;
  const seats=seatsFor(s,litterSize(s,n));
  const grown=adults(s,now);
  const before=s.hints && s.target!==null?bestPair(grown,s.target,null,now):null;
  const babies=[];
  for(const c of [a,b]) c.food=c.love=false;
  mother(a,b).restUntil=now+restMs;
  for(const seat of seats) {
    const parents=[a,b].map(p=>({id:p.id,g:[...p.g],sex:p.sex}));
    const sex=sexRandom()<.5?"male":"female";
    const genes=inherit(a.g,b.g,sex,random);
    const cat=addCat(s,nextName(s),genes,sex,seat,"born",now,parents);
    cat.special=rollSpecial(specialRandom);
    if(!cat.special) delete cat.special;
    cat.depth=1+Math.max(breedingDepth(a),breedingDepth(b));
    s.born++;
    babies.push({cat,fresh:register(s,cat,now)});
  }
  if(before && (s.targetSticky || !s.album[s.target])) {
    for(const baby of babies) {
      const pair=bestPair(grown,s.target,baby.cat,now);
      if(pair && pair.count>before.count) baby.tip={partner:pair.a.name,from:before.count,to:pair.count};
    }
  }
  return finish(s,now,babies);
}
function adoptionError(s,c,now,guest=null,step=null) {
  if(!c || byId(s,c.id)!==c) return "This cat has moved out.";
  if(c.locked) return "Protected cat · Unlock before adoption.";
  if(adult(c,now) && !adults(s,now).some(p=>p!==c && p.sex===c.sex)) return "Keep one adult "+c.sex+" until another grows up.";
  if(guest!==null && (!activeGuests(s).includes(guest) || step!==steps(s,guest) || !matches(c,s.guests[guest].requests[step]))) {
    return "This request is no longer available.";
  }
  return "";
}
const validList=(list,allowed)=>Array.isArray(list) && list.length===new Set(list).size && list.every(k=>allowed.includes(k));
const validName=n=>typeof n==="string" && n.trim().length>0 && n.length<=100;
// Retain the old autosomal O values only for historical records. New
// offspring always use the current parents' X-linked genes.
function originalGenes(c) {
  if(c.oldOrange===undefined) return c.g;
  const g=[...c.g];
  g[5]=c.oldOrange;
  return g;
}
function historicOrangeRolls(a,b) {
  return [...a.oldOrange].flatMap(x=>[...b.oldOrange].map(y=>combine(x,y)));
}
function validOriginal(c) {
  return c.oldOrange===undefined || (["OO","Oo","oo"].includes(c.oldOrange) &&
    sameGenes(genesForSex(originalGenes(c),c.sex),c.g));
}
function validCat(c,s,now) {
  if(!c || !natural(c.id) || !c.id || c.id>=s.nextId || !validName(c.name) || !validGenes(c.g,c.sex) || !validOriginal(c) ||
    !Object.hasOwn(sexNames,c.sex) || !natural(c.seat) || c.seat>=capacity(s) ||
    !time(c.adultAt) || !natural(c.restUntil) || c.restUntil>now+restMs || c.restUntil>0 && (c.sex!=="female" || !adult(c,now)) ||
    typeof c.food!=="boolean" || typeof c.love!=="boolean" ||
    c.wear!=="" && !(accessories.includes(c.wear) && s.owned.includes(c.wear)) ||
    c.special!==undefined && (c.origin!=="born" || !Object.hasOwn(s.specialCats,c.special)) ||
    !Array.isArray(c.parents) || !s.album[field(c.g,c.sex)]) return false;
  if(c.handFed!==undefined && (c.handFed!==true || c.origin!=="born" || !c.food && !adult(c,now))) return false;
  if(c.locked!==undefined && typeof c.locked!=="boolean") return false;
  if(c.depth!==undefined && !natural(c.depth)) return false;
  if(c.origin==="album") {
    const photo=s.album[field(originalGenes(c))]?.g;
    return !c.parents.length && !!photo && sameGenes(c.g,genesForSex(photo,c.sex));
  }
  if(c.origin!=="born") {
    if(!Object.hasOwn(bases,c.origin) || c.parents.length) return false;
    const reference=genesForSex(c.g,"female");
    // A previous preview sold cc. Accept those saves without offering cc again.
    if(reference[7]==="cc") reference[7]="Cc";
    if(shopLines[c.origin].some(g=>sameGenes(reference,g)) ||
      legacyShopLines[c.origin].some(g=>sameGenes(reference,g)) || sameGenes(reference,bases[c.origin])) return true;
    // Earlier v3 previews sold blue Mist and allowed pp on every line.
    return c.g[7]==="Cc" && reference.slice(0,6).every((pair,i)=>
      pair===(i===1?(c.origin==="Mist"?"dd":"DD"):bases[c.origin][i]));
  }
  if(c.parents.length!==2 || !c.parents.every(p=>p && natural(p.id) && p.id>0 && p.id<c.id && validGenes(p.g,p.sex) && Object.hasOwn(sexNames,p.sex)) ||
    c.parents[0].id===c.parents[1].id || c.parents[0].sex===c.parents[1].sex) return false;
  const [a,b]=c.parents;
  const historical=c.oldOrange!==undefined;
  if(!c.parents.every(p=>validOriginal(p) && (p.oldOrange!==undefined)===historical)) return false;
  const possible=historical?historicOrangeRolls(a,b):orangeRolls(a.g,b.g);
  return c.g.every((pair,i)=>i===5?possible.includes(c.oldOrange??pair):
    [...a.g[i]].some(x=>[...b.g[i]].some(y=>combine(x,y)===pair))) &&
    c.parents.every(p=>!byId(s,p.id) || sameGenes(byId(s,p.id).g,p.g) && byId(s,p.id).sex===p.sex);
}
// V5 indexed Ss as socks and PP as stripes. Both swaps are involutions.
// Keep the original genes (including parents) and reindex photos and goals.
function swapCoatIndex(id) {
  const [,,pattern,,white]=parts(id);
  return id+[1,-1,0][white]+(pattern===0?coatSize:pattern===1?-coatSize:0);
}
function decode(raw,now=Date.now()) {
  try {
    const data=JSON.parse(raw);
    // V3 has seven loci. Preserve all existing alleles and make every saved cat
    // a non-colorpoint carrier when adding the eighth, recessive C locus.
    if(data.version===3) {
      if(data.target!==null && (!natural(data.target) || data.target>=baseFieldCount)) return null;
      const photos=Object.values(data.album);
      if(photos.length>baseFieldCount) return null;
      const parents=data.cats.flatMap(c=>c.parents);
      for(const entry of [...photos,...data.cats,...parents,...data.cards]) {
        if(!Array.isArray(entry.g) || entry.g.length!==7) return null;
        entry.g.push("Cc");
      }
      // Preserve the original medal and date, but let the expanded album win once.
      if(photos.length===baseFieldCount) {
        if(!time(data.wonAt) || !time(data.awards["17"])) return null;
        data.v3WonAt=data.wonAt;
        data.wonAt=null;
      } else if(data.wonAt!==null || earnedAward(data,16)) return null;
      data.version=4;
    }
    if((data.version===4 || data.version===5) && data.starterFields===undefined) {
      const photos={};
      for(const [key,photo] of Object.entries(data.album)) {
        const id=field(photo.g);
        if(String(swapCoatIndex(id))!==key) return null;
        photos[id]=photo;
      }
      data.album=photos;
      if(data.target!==null) {
        if(!fields.includes(data.target)) return null;
        data.target=swapCoatIndex(data.target);
      }
      for(const card of data.cards) card.legacyCoat=true;
    }
    // Preserve each room and local seat in saves made with ten seats per room.
    if((data.version===4 || data.version===5) && data.roomSize===undefined) {
      for(const c of data.cats) {
        if(!natural(c.seat) || c.seat>=(data.owned.includes("bench")?data.roomCount*10:6)) return null;
        c.seat=Math.floor(c.seat/10)*roomSize+c.seat%10;
      }
      data.roomSize=roomSize;
    }
    // Older saves only supported goals for missing album entries.
    if(data.targetSticky===undefined) data.targetSticky=false;
    if(data.version===4) {
      for(const cat of data.cats) {
        if(!validGenes(cat.g) || !data.album[field(cat.g)]) return null;
        for(const entry of [cat,...cat.parents]) {
          if(!validGenes(entry.g)) return null;
          if(cat.origin==="born" || cat.origin==="album")
            entry.oldOrange=genesForSex(entry.g,"female")[5];
          entry.g=genesForSex(entry.g,entry.sex);
        }
        // A former Oo male now displays red or cream. Keep his original photo too.
        const id=field(cat.g);
        if(!data.album[id]) {
          register(data,cat,now);
          if(id===data.target) data.target=null;
        }
      }
      if(total(data)===fields.length && data.wonAt===null) finish(data,now);
      data.version=5;
    }
    if(data.version===5) { data.specialCats={}; data.version=6; }
    if(data.bred===undefined || data.bredGenes===undefined) {
      const born=data.cats.filter(c=>c.origin==="born");
      data.bred??=[...new Set(born.map(c=>field(c.g,c.sex)))];
      data.bredGenes??=[...new Set(born.map(c=>c.g.join(" ")))];
    }
    if(data.bredGoals===undefined) data.bredGoals=[];
    return validGame(data,now)?data:null;
  } catch { return null; }
}
function loadGame(storage,now=Date.now()) {
  const fresh=newGame(now);
  try {
    let raw=storage.getItem(cafeSaveKey);
    const fromLegacy=raw===null;
    const legacyKey=fromLegacy && legacyKeys.find(key=>storage.getItem(key)!==null);
    if(legacyKey) raw=storage.getItem(legacyKey);
    if(raw===null) return {state:fresh,blocked:!saveGame(storage,fresh)};
    const state=decode(raw,now);
    if(!state) return {state:fresh,damaged:raw};
    // Award new goals that are already evidenced by the save, without replaying old notifications.
    const changed=backfillAchievements(state,now).length>0 || fromLegacy;
    if(changed) {
      const blocked=!saveGame(storage,state);
      if(!blocked && fromLegacy && legacyKey) { try { storage.removeItem(legacyKey); } catch {} }
      return {state,blocked};
    }
    return {state};
  } catch { return {state:fresh,blocked:true}; }
}
function saveGame(storage,s) {
  try {
    storage.setItem(cafeSaveKey,JSON.stringify(s));
    return true;
  } catch { return false; }
}

function shuffled(list,seed) {
  const values=[...list];
  for(let i=values.length-1;i>0;i--) {
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    const j=Math.floor(seed/4294967296*(i+1));
    [values[i],values[j]]=[values[j],values[i]];
  }
  return values;
}
const shortNames="Pippin Poppy Willow Clover Bonnie Pip Wren Bean Pebble Honey Finch Moss Daisy Hazel Ivy Basil Juniper Olive Sunny Maple Rosie Archie Percy Teddy Bella Milo Lottie Theo Winnie Polly Fizz Taffy Coco Biscuit Muffin Kiwi Plum Berry Fudge Nugget Cricket Scout Dusty Dottie Penny Molly Juno Ziggy Ollie Jasper Lulu Pepper Ginger Misty Fern Noodle Tilly Bambi Millie Socks Bubbles".split(" ");
const beginnings="Snow Moon Blue Honey Puddle Pine Peach Sun Cloud Star Rain Mist Sea Lake River Ocean Shell Sand Drift Wave Foam Coral Pebble Beach Harbor Sail Boat Anchor Bay Cove Gull Skipper Wind Storm Frost Winter Spring Summer Autumn Dusk Dawn Rose Lily Daisy Violet Poppy Clover Fern Maple Willow Oak Birch Hazel Plum Apple Pear Berry Cherry Lemon Sugar Cocoa Toffee Butter Ginger Spice Mint Vanilla Cherry".split(" ");
const endings="drop beam bell bee bud leaf blossom breeze glow light mist puff flower seed wing song tail fin petal stone cloud breeze pie cake bun kiss pop curl swirl button chip flake sprout whisker bloom berry".split(" ");
const pool=[...new Set(beginnings.flatMap(a=>endings.filter(b=>a.toLowerCase()!==b).map(b=>a+b)).filter(name=>
  name.length<=12 && !/(.)\1\1|piepie|sugarcake|peachpiepie|puffpuff|mistmist|cloudcloud|berryberry|blueblue|dropdrop|puddlepie|boatcake|anchorpie|fish|poop/i.test(name)))];
const namePools=new Map();
function namePool(seed) {
  if(!namePools.has(seed)) {
    const first=shortNames;
    if(namePools.size>=8) namePools.delete(namePools.keys().next().value);
    namePools.set(seed,[...shuffled(first,seed),...shuffled(pool.filter(n=>!first.includes(n)),seed^4433)]);
  }
  return namePools.get(seed);
}
function nextName(s) {
  const names=namePool(s.seed);
  const busy=new Set(s.cats.map(c=>c.name.split(" · ")[0]));
  while(s.nameIndex<names.length) {
    const name=names[s.nameIndex++];
    if(!busy.has(name) && !s.usedNames.includes(name)) {
      s.usedNames.push(name);
      return name;
    }
  }
  const i=s.usedNames.findIndex(name=>!busy.has(name));
  const [name]=s.usedNames.splice(i,1);
  s.usedNames.push(name);
  return name;
}
const rewards=[18,26,36];
// Use the actual chance of this visible coat for this pair, including hidden alleles.
function rarityBonus(c) {
  const [a,b]=c.parents;
  const id=field(originalGenes(c));
  let {count}=targetCount(a.g,b.g,id);
  if(c.oldOrange!==undefined) {
    // Pre-v5 offspring were born under different odds, including crosses
    // impossible today. Use the original four O draws for their guest bonus.
    count=targets[id].reduce((n,allowed,i)=>{
      if(!allowed) return n*4;
      const outcomes=i===5?historicOrangeRolls(a,b):rolls(a.g,b.g,i);
      return n*outcomes.filter(pair=>allowed.includes(pair)).length;
    },1);
  }
  return Math.round(4*Math.log2(ways/count));
}
const guestPay=(c,step)=>rewards[step]+rarityBonus(c);
const guestStories=[
  ["Alma","Bookseller",["Tabby","Tabby with socks","Long-haired tabby"],["My empty reading chair has a new occupant.","We read together every afternoon.","The book club has a new member."]],
  ["Ben","Potter",["Short hair","Chocolate","Chocolate with a blaze"],["My new studio has a little helper.","Tiny paw prints cover the clay.","Our paw print exhibit opened today."]],
  ["Liv","Lighthouse keeper",["No white markings","Blue","Lilac"],["The night shift feels shorter with company.","We count ships from the window.","The lighthouse is full of cats from door to lantern."]],
  ["Rosa","Baker",["Long hair","Red","Red with socks"],["A fluffy visitor guards the bread basket.","The bakery smells like warm cinnamon.","Three little helpers greet the morning crowd."]],
  ["Finn","Boatbuilder",["White socks","Any tortoiseshell mix","Torbie"],["A new apprentice patrols the dock.","We painted a colorful little sailboat.","Our crew is ready for the first voyage."]],
  ["Hazel","Gardener",["White blaze","Cream","Blue & Cream with a blaze"],["My greenhouse has a new resident.","We planted a bed of daisies.","The garden is finally in bloom."]]
];
const jobs=[
  ["Florist",["The flower shop has a new helper.","We tied a dozen bouquets today.","Our flowers almost fill the square."]],
  ["Fisher",["My boat has a new lookout.","We spotted a school of herring.","Our crew came home with a full net."]],
  ["Clockmaker",["A little friend listens to the clocks.","We fixed the town clock today.","All our clocks chimed at noon."]],
  ["Photographer",["I have a new studio assistant.","We photographed the boats at sunset.","Our portraits fill the gallery."]],
  ["Pastry chef",["The kitchen has a new visitor.","We baked a tray of little pies.","Our pastry shop is open at last."]],
  ["Librarian",["A new reader claimed the window seat.","We sorted the shelves together.","Our reading room is full of friends."]]
];
const firstWishes=["Tabby","Solid",...traits[2],"Colorpoint","Non-colorpoint","Short hair","Long hair","No white markings","White socks","White blaze"];
const colorWishes=[...traits[0],"Any tortoiseshell mix"];
const extraWishes=["with socks","with a blaze","with long hair","with short hair","without white"];
const firstNames="Alice June Rose Alex Molly Sam Willa Jack Fern Robin Emma Max Lee Ivy Grace Drew Harper Nora Finn Oakley Poppy".split(" ");
const lastNames="Parker Green Blake Clarke Woods Banks Smith West Hill Moore King Stone".split(" ");
function makeGuest(s,id) {
  if(id<6) {
    const [name,job,requests,story]=guestStories[id];
    return {id,name,job,requests,story};
  }
  const i=id-6,seed=s.seed;
  const name=firstNames[(i+seed)%firstNames.length]+" "+lastNames[(Math.floor(i/firstNames.length)+seed)%lastNames.length];
  const [job,story]=jobs[(i+seed)%jobs.length];
  const first=firstWishes[(i+seed)%firstWishes.length];
  const color=colorWishes[(i+seed)%colorWishes.length];
  const extra=extraWishes[(i+seed)%extraWishes.length];
  const prev=s.guests[id-3];
  const requests=[first===prev.requests[0]?firstWishes[(i+seed+1)%firstWishes.length]:first,
    color===prev.requests[1]?colorWishes[(i+seed+1)%colorWishes.length]:color];
  requests.push(requests[1]+" "+extra);
  return {id,name,job,requests,story};
}
function wishMatches(id,wish) {
  const [col,agouti,pPattern,length,white,colorpoint]=parts(id);
  const tests={"Tabby":agouti===1,"Solid":!agouti,"Striped":agouti===1 && !colorpoint && pPattern===0,"Marbled":agouti===1 && !colorpoint && pPattern===1,"Spotted":agouti===1 && !colorpoint && pPattern===2,"Short hair":!length,"Long hair":!!length,
    "No white markings":!white,"White socks":white===1,"White blaze":white===2,"Colorpoint":!!colorpoint,"Non-colorpoint":!colorpoint,
    "Tabby with socks":!!agouti && white===1,"Long-haired tabby":!!agouti && !!length,
    "Torbie":col>=6 && !!agouti && white!==2,"with socks":white===1,"with a blaze":white===2,
    "with long hair":!!length,"with short hair":!length,"without white":!white};
  if(Object.hasOwn(tests,wish)) return tests[wish];
  const color=col>=6 && wish.startsWith("Any tortoiseshell mix")?"Any tortoiseshell mix":traits[0][col];
  return wish===color || wish.startsWith(color+" ") && tests[wish.slice(color.length+1)]===true;
}
const matches=(c,wish)=>c.origin==="born" && wishMatches(field(c.g,c.sex),wish);
const steps=(s,id)=>s.cards.filter(card=>card.guest===id).length;
const completed=s=>s.cards.filter(c=>c.step===2).length;
const availableColors=s=>1+[5,15,30].filter(n=>completed(s)>=n).length;
// Each finished story advances one of the three guest slots. Scan the
// postcards once instead of counting every previous guest's cards separately.
function activeGuests(s) {
  const active=[0,1,2];
  for(const card of s.cards) if(card.step===2) active[card.guest%3]+=3;
  return active;
}
const regularUpgrades=["regulars","regulars2","regulars3"];
const regularCount=s=>regularUpgrades.filter(key=>s.owned.includes(key)).length;
function regulars(s) {
  const count=regularCount(s);
  return count?activeGuests(s).slice(0,count):[];
}
function offers(s,c) {
  return activeGuests(s).map(guest=>({guest,step:steps(s,guest)}))
    .filter(({guest,step})=>matches(c,s.guests[guest].requests[step]))
    .sort((a,b)=>b.step-a.step || a.guest%3-b.guest%3);
}
function adopt(s,c,now,guest,step) {
  if(adoptionError(s,c,now,guest,step)) return false;
  if(guest===null) s.coins+=standardPay;
  else {
    const story=s.guests[guest].story[step];
    s.cards.push({guest,step,name:c.name,g:[...c.g],id:c.id,text:story+" "+habits[c.id%3][1].replace("Clover",()=>c.name)});
    s.coins+=guestPay(c,step);
    if(step===2) s.guests[guest+3]=makeGuest(s,guest+3);
  }
  if(s.garden){
    Garden.change(s,"leave",c,now);
    Garden.change(s,"release",c,now);
  }
  s.cats=s.cats.filter(p=>p!==c);
  if(s.friendships)s.friendships=s.friendships.filter(([a,b])=>a!==c.id&&b!==c.id);
  s.adopted++;
  return true;
}
function roomOffer(s) {
  const room=s.roomCount+1;
  return room>10?null:{room,cost:300+(room-2)*35,photos:20+(room-2)*5};
}
function purchase(s,key,room=null) {
  let cost,photos=0,reason="";
  if(Object.hasOwn(bases,key)) {
    cost=12;
    if(!free(s)) reason=fullMessage;
  } else if(key==="room") {
    const offer=roomOffer(s);
    if(!offer || room!==offer.room) return {reason:"Room unavailable"};
    ({cost,photos}=offer);
    if(!s.owned.includes("bench")) reason="Requires Window Bench";
  } else if(Object.hasOwn(items,key)) {
    const item=items[key];
    cost=item[1];photos=item[3]||0;
    if(s.owned.includes(key)) reason="Owned";
    else if(item[4] && !s.owned.includes(item[4])) reason="Requires "+items[item[4]][0];
  } else return {reason:"Unavailable"};
  if(!reason && total(s)<photos) reason="Requires "+photos+" photos";
  if(!reason && s.coins<cost) reason="Not enough coins";
  return {cost,photos,reason};
}
function buy(s,key,now,sex,room) {
  const offer=purchase(s,key,room);
  if(offer.reason || Object.hasOwn(bases,key) && !Object.hasOwn(sexNames,sex)) return false;
  s.coins-=offer.cost;
  if(Object.hasOwn(bases,key)) addBase(s,key,sex,now);
  else if(key==="room") s.roomCount++;
  else {
    s.owned.push(key);
    if(key==="garden")s.garden={members:[],nursery:[],born:0,paused:false};
    if(key==="ball") s.ballOut=true;
    if(decorations.includes(key)) s.active.push(key);
    if(key==="golden" || key==="night"){s.sky=key;if(s.bay)s.bay.night=false;}
  }
  return true;
}
function progress(s) {
  const photos=total(s);
  return [[s.born,1],[Math.min(s.food,s.love),10],[new Set(Object.keys(s.album).map(id=>parts(Number(id))[0]).filter(color=>color<6)).size,6],
    null,null,null,null,[new Set(Object.keys(s.album).map(id=>id%3)).size,3],[s.cards.length,1],[completed(s),3],
    [upgrades.filter(k=>s.owned.includes(k)).length,4],[Number(s.active.length>0 && s.cats.some(c=>c.wear)),1],
    ...milestones.map(n=>[photos,n]),...extraAchievements.map(([, ,measure])=>measure(s))];
}
function grantAwards(s,now,values,start=0) {
  const awarded=[];
  values.forEach((value,i)=>{
    if(i>=start && value && value[0]>=value[1] && !earnedAward(s,i)) {
      s.awards[awardId(i)]=now;
      awarded.push(i);
    }
  });
  return awarded;
}
function backfillAchievements(s,now) {
  return grantAwards(s,now,progress(s),achievements.length-extraAchievements.length);
}
function finish(s,now,babies=[]) {
  const result={babies,awards:[],won:false,matched:false};
  const eventAwards={};
  if(babies.length===3 && !s.bredGoals.includes("triple-litter")) s.bredGoals.push("triple-litter");
  for(const baby of babies) {
    const c=baby.cat;
    if(c.special && !s.specialCats[c.special]) s.specialCats[c.special]={name:c.name,g:[...c.g],sex:c.sex,at:now,special:c.special};
    const id=field(c.g,c.sex);
    if(!s.bred.includes(id)) s.bred.push(id);
    const genotype=c.g.join(" ");
    if(!s.bredGenes.includes(genotype)) s.bredGenes.push(genotype);
    const parents=c.parents.map(p=>p.g);
    if(c.g[2]!=="aa" && c.g[6]==="pp" && parents.every(g=>g[6]==="Pp") && !s.bredGoals.includes("spotted-from-striped")) s.bredGoals.push("spotted-from-striped");
    if(c.g[2]!=="aa" && c.g[6]==="PP" && parents.every(g=>g[6]==="Pp") && !s.bredGoals.includes("marbled-from-striped")) s.bredGoals.push("marbled-from-striped");
    if(c.g[7]==="cc" && parents.every(g=>g[7]==="Cc") && !s.bredGoals.includes("colorpoint-from-carriers")) s.bredGoals.push("colorpoint-from-carriers");
    // Keep the result with each kitten, independent of later goal changes.
    baby.repeatGoalMatch=s.targetSticky && s.target===field(c.g,c.sex);
    if(c.g[3]==="ll" && parents.every(g=>g[3]!=="ll")) eventAwards[3]=[1,1];
    if(c.g[1]==="dd" && parents.every(g=>g[1]==="Dd")) eventAwards[4]=[1,1];
    if(c.g.every((pair,i)=>pair===variants[i][1])) eventAwards[5]=[1,1];
    if(parts(field(c.g,c.sex))[0]===3) eventAwards[6]=[1,1];
  }
  const values=Object.assign(progress(s),eventAwards);
  result.awards=grantAwards(s,now,values);
  if(s.target!==null) {
    if(s.targetSticky) {
      // Only a matching litter counts as a repeat, not an already collected photo.
      result.matched=babies.some(baby=>baby.repeatGoalMatch);
    } else if(s.album[s.target]) {
      result.matched=true;
      s.target=null;
    }
  }
  if(total(s)===fields.length && s.wonAt===null) {
    s.wonAt=now;
    result.won=true;
  }
  return result;
}
function act(s,action,now=Date.now(),random=Math.random,sexRandom=drawSex,specialRandom=Math.random) {
  const {type,id,key,guest=null,step,room}=action;
  const c=byId(s,id),a=byId(s,action.a),b=byId(s,action.b);
  switch(type) {
    case "visit": {
      const guests=regulars(s);
      if(!guests.length) return null;
      const eligible=c=>missingCare(c) && !action.skip?.includes(c.id);
      const targets=[...roomCats(s),...s.cats.filter(cat=>roomOf(cat)!==s.currentRoom)].filter(eligible);
      const visits=targets.slice(0,guests.length).map((cat,slot)=>{
        const petted=careFor(s,cat,"love"),fed=careFor(s,cat,"food");
        return {cat,guest:guests[slot],slot,petted,fed};
      });
      if(!visits.length) return null;
      return {...finish(s,now),visits,visit:visits[0]};
    }
    case "care":
      if(!c || !["food","love"].includes(key)) return null;
      // A kit or a guest can fill the bowl without consuming the hand-feeding bonus.
      if(key==="food" && canBoost(c,now)) {
        c.adultAt=Math.max(now,c.adultAt-feedBoostMs);
        c.handFed=true;
      } else if(c[key]) return null;
      careFor(s,c,key);
      break;
    case "pairCare":
      if(!s.owned.includes("tray") || pairError(s,a,b,now,false) || !missingCare(a) && !missingCare(b)) return null;
      for(const parent of [a,b]) for(const k of ["food","love"]) careFor(s,parent,k);
      break;
    case "kit":
      if(!s.owned.includes("kit") || !s.cats.some(missingCare)) return null;
      for(const cat of s.cats) for(const k of ["food","love"]) careFor(s,cat,k);
      break;
    case "garden":
      if(!Garden.change(s,key,c,now))return null;
      break;
    case "breed": return breed(s,a,b,action.n,now,random,sexRandom,specialRandom);
    case "buyAlbum": {
      const offer=albumOffer(s,id);
      if(offer.reason || !Object.hasOwn(sexNames,action.sex) || (action.sex==="male" && s.album[id].g[5]==="Oo")) return null;
      s.coins-=offer.cost;
      const cat=addCat(s,nextName(s),s.album[id].g,action.sex,seatsFor(s,1)[0],"album",now);
      cat.depth=offer.depth;
      s.albumPurchases=(s.albumPurchases||0)+1;
      break;
    }
    case "buy":
      if(!buy(s,key,now,action.sex,room)) return null;
      break;
    case "wear":
      if(!c || key===c.wear || key && (!accessories.includes(key) || !s.owned.includes(key))) return null;
      for(const other of s.cats) if(other.wear===key) other.wear="";
      c.wear=key;
      break;
    case "decorate":
      if(!decorations.includes(key) || !s.owned.includes(key==="blanket"?"cozy":key)) return null;
      if(s.active.includes(key)) s.active=s.active.filter(k=>k!==key);
      else s.active.push(key);
      break;
    case "renameCat": {
      if(!c || typeof action.name!=="string") return null;
      const name=action.name.trim();
      if(!validName(name) || name.length>40 || name.includes(" · ") ||
        s.cats.some(other=>other.id!==c.id && other.name.split(" · ")[0].toLowerCase()===name.toLowerCase())) return null;
      c.name=name;
      break;
    }
    case "lockCat":
      if(!c) return null;
      c.locked=!c.locked;
      break;
    case "adopt":
      if(!adopt(s,c,now,guest,step)) return null;
      break;
    case "target":
      if(!fields.includes(id)) return null;
      if(s.target!==id) {
        s.target=id;
        s.targetSticky=!!s.album[id];
        break;
      }
      // Selecting the active goal again clears it.
    case "clearTarget":
      if(s.target===null) return null;
      s.target=null;
      s.targetSticky=false;
      break;
    case "moveCats": {
      const plan=roomMovePlan(s,action.ids,room);
      if(plan.reason) return null;
      plan.moving.forEach((cat,i)=>cat.seat=plan.seats[i]);
      s.currentRoom=room;
      break;
    }
    case "room": case "move":
      if(!natural(room) || room<1 || room>s.roomCount) return null;
      if(type==="move") {
        if(!c || roomOf(c)===room || !vacant(s,room).length) return null;
        c.seat=vacant(s,room)[0];
      } else if(room===s.currentRoom) return null;
      s.currentRoom=room;
      break;
    case "journal":
      if(!s.owned.includes("journal") || pairError(s,a,b,now,false) || s.journal.length>=3 ||
        s.journal.some(p=>p.includes(a.id) && p.includes(b.id))) return null;
      s.journal.push([a.id,b.id]);
      break;
    case "forget":
      if(!natural(id) || !s.journal[id]) return null;
      s.journal.splice(id,1);
      break;
    case "rail":
      if(!s.owned.includes("rail") || !s.cards.some(card=>card.id===id)) return null;
      if(s.rail.includes(id)) s.rail=s.rail.filter(v=>v!==id);
      else if(s.rail.length<3) s.rail.push(id);
      else return null;
      break;
    case "sky":
      if(key!=="day" && (!["golden","night"].includes(key) || !s.owned.includes(key))) return null;
      s.sky=key;
      if(s.bay)s.bay.night=false;
      break;
    case "ball":
      if(!s.owned.includes("ball")) return null;
      s.ballOut=!s.ballOut;
      break;
    case "ballColor":
      if(!s.owned.includes("ball") || !natural(id) || id>=availableColors(s)) return null;
      s.ballColor=id;
      break;
    case "motion": s.reduced=!s.reduced; break;
    case "hints": s.hints=!s.hints; break;
    default: return null;
  }
  return finish(s,now);
}

function validStories(s) {
  const ids=new Set(s.cats.map(c=>c.id)),visits=[0,1,2],counts=[];
  for(const card of s.cards) {
    if(!card || !natural(card.guest) || !visits.includes(card.guest) || !s.guests[card.guest] ||
      !natural(card.step) || card.step!==(counts[card.guest]||0) || !validGenes(card.g) ||
      !validName(card.name) || typeof card.text!=="string" || card.text.length>1000 ||
      !natural(card.id) || !card.id || card.id>=s.nextId || ids.has(card.id) ||
      !s.album[field(card.g)] || !wishMatches(card.legacyCoat===true?swapCoatIndex(field(card.g)):field(card.g),s.guests[card.guest].requests[card.step])) return false;
    ids.add(card.id);
    counts[card.guest]=card.step+1;
    if(card.step===2) visits[card.guest%3]+=3;
  }
  return Object.keys(s.guests).length===3+counts.filter(n=>n===3).length && visits.every(id=>s.guests[id]) &&
    Object.entries(s.guests).every(([key,g])=>{
      const i=Number(key);
      if(!natural(i) || i>visits[i%3] || String(i)!==key) return false;
      const expected=makeGuest(s,i);
      return g && g.id===i && g.name===expected.name && g.job===expected.job &&
        JSON.stringify(g.requests)===JSON.stringify(expected.requests) && JSON.stringify(g.story)===JSON.stringify(expected.story);
    });
}
function validGame(s,now=Date.now()) {
  if(!s || s.version!==6 || s.roomSize!==roomSize || !time(s.start) || typeof s.reduced!=="boolean" || typeof s.hints!=="boolean" ||
    ![s.nextId,s.seed,s.coins,s.food,s.love,s.born,s.adopted,s.nameIndex,s.roomCount,s.currentRoom,s.ballColor].every(natural) ||
    s.seed>4294967295 || s.coins>Number.MAX_SAFE_INTEGER-(Math.max(...rewards)+4*loci.length*2) || s.roomCount<1 || s.roomCount>10 ||
    !s.currentRoom || s.currentRoom>s.roomCount || !s.purchases || !Object.keys(bases).every(k=>natural(s.purchases[k])) ||
    !validList(s.owned,Object.keys(items)) || !validList(s.active,decorations) || !s.active.every(k=>s.owned.includes(k==="blanket"?"cozy":k)) ||
    !s.album || Array.isArray(s.album) || !s.awards || Array.isArray(s.awards) ||
    !s.specialCats || typeof s.specialCats!=="object" || Array.isArray(s.specialCats) ||
    !Object.entries(s.specialCats).every(([id,c])=>specialVariants.some(v=>v.id===id) && c && validName(c.name) && validGenes(c.g,c.sex) && Object.hasOwn(sexNames,c.sex) && time(c.at) && c.special===id) ||
    !Array.isArray(s.bred) || s.bred.length!==new Set(s.bred).size || !s.bred.every(id=>fields.includes(id)) ||
    !Array.isArray(s.bredGenes) || s.bredGenes.length!==new Set(s.bredGenes).size || !s.bredGenes.every(value=>typeof value==="string" && (validGenes(value.split(" "),"female") || validGenes(value.split(" "),"male"))) ||
    !validList(s.bredGoals,["spotted-from-striped","marbled-from-striped","colorpoint-from-carriers","triple-litter"]) ||
    typeof s.album!=="object" || typeof s.awards!=="object" ||
    !Array.isArray(s.cats) || s.cats.length>capacity(s) || !Array.isArray(s.cards) ||
    !s.guests || typeof s.guests!=="object" || Array.isArray(s.guests)) return false;
  if(s.playBest!==undefined&&(!s.playBest||!natural(s.playBest.ball)||s.playBest.ball>10||
    !natural(s.playBest.spoon)||s.playBest.spoon>4))return false;
  if(!validFriends(s)||!Bay.valid(s))return false;
  const purchased=Object.keys(bases).reduce((sum,k)=>sum+s.purchases[k],0);
  if(s.albumPurchases!==undefined && !natural(s.albumPurchases)) return false;
  if(s.nextId!==purchased+s.born+(s.albumPurchases||0)+1 || s.nextId!==s.cats.length+s.adopted+1 ||
    !s.purchases.Miso || !s.purchases.Cinnamon || s.cards.length>s.adopted ||
    !validList(s.usedNames,namePool(s.seed)) || s.nameIndex>namePool(s.seed).length || s.usedNames.length>s.nameIndex) return false;
  const starterFields=s.starterFields??baseFields.slice(0,2);
  if(!Array.isArray(starterFields) || starterFields.length!==2 || starterFields.some(id=>!fields.includes(id)) ||
    starterFields[0]===starterFields[1] ||
    !Object.entries(s.album).every(([key,p])=>p && validGenes(p.g) && String(field(p.g))===key && validName(p.name) && time(p.at) && (p.depth===undefined || natural(p.depth))) ||
    !starterFields.every(id=>s.album[id]) ||
    typeof s.targetSticky!=="boolean" ||
    (s.target===null?s.targetSticky:!fields.includes(s.target) || !!s.album[s.target]!==s.targetSticky) ||
    !Object.entries(s.awards).every(([k,v])=>achievements.some((_,i)=>awardId(i)===k) && time(v)) ||
    (s.v3WonAt!==undefined && (!time(s.v3WonAt) || !fields.slice(0,baseFieldCount).every(id=>s.album[id]))) ||
    (total(s)===fields.length?!time(s.wonAt):s.wonAt!==null) ||
    earnedAward(s,16)!==(total(s)===fields.length || s.v3WonAt!==undefined)) return false;
  if(!s.cats.every(c=>validCat(c,s,now)) || !Object.keys(sexNames).every(sex=>adults(s,now).some(c=>c.sex===sex)) ||
    new Set(s.cats.map(c=>c.name.split(" · ")[0])).size!==s.cats.length ||
    new Set(s.cats.map(c=>c.id)).size!==s.cats.length || new Set(s.cats.map(c=>c.seat)).size!==s.cats.length ||
    !validList(s.cats.filter(c=>c.wear).map(c=>c.wear),accessories) || !validStories(s)) return false;
  if(s.roomCount>1 && (!s.owned.includes("bench") || total(s)<10+5*s.roomCount) ||
    !s.owned.every(k=>total(s)>=(items[k][3]||0) && (!items[k][4] || s.owned.includes(items[k][4]))) ||
    typeof s.ballOut!=="boolean" || (s.ballOut || s.ballColor) && !s.owned.includes("ball") || s.ballColor>=availableColors(s) ||
    !["day","golden","night"].includes(s.sky) || s.sky!=="day" && !s.owned.includes(s.sky)) return false;
  if(!Garden.valid(s,now))return false;
  return validList(s.rail,s.cards.map(c=>c.id)) && s.rail.length<=3 && (!s.rail.length || s.owned.includes("rail")) &&
    Array.isArray(s.journal) && s.journal.length<=3 && (!s.journal.length || s.owned.includes("journal")) &&
    s.journal.every(pair=>Array.isArray(pair) && pair.length===2 && pair[0]!==pair[1] && pair.every(id=>natural(id) && id>0 && id<s.nextId) &&
      (!byId(s,pair[0]) || !byId(s,pair[1]) || !pairError(s,byId(s,pair[0]),byId(s,pair[1]),now,false)));
}
function filterCats(s,filters,now) {
  const query=filters.query.trim().toLowerCase();
  return s.cats.filter(c=>(!query || c.name.toLowerCase().includes(query)) &&
    (!filters.room || roomOf(c)===filters.room) && (!filters.sex || c.sex===filters.sex) &&
    (!filters.age || adult(c,now)===(filters.age==="adult")) &&
    c.g.every((pair,i)=>!filters.genes[i].length || filters.genes[i].includes(pair)));
}
