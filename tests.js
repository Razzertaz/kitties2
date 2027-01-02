"use strict";

const clock=1700000000000;
const fullMale=genes("Bb Dd Aa Ll Ss o- Pp Cc");
const full=genes("Bb Dd Aa Ll Ss Oo Pp Cc");
const testCases=[];
function test(name,run) { testCases.push({name,run}); }
function expect(condition,message="Check failed") {
  if(!condition) throw Error(message);
}
function equal(actual,expected) {
  expect(JSON.stringify(actual)===JSON.stringify(expected),JSON.stringify(actual)+" ≠ "+JSON.stringify(expected));
}
function fresh() { return newGame(clock,77); }
test("Loading a save retires the motion toggle without changing progress",()=>{
  const s=fresh();
  equal(decode(JSON.stringify({...s,reduced:true}),clock),s);
  equal(decode(JSON.stringify({...s,reduced:"invalid"}),clock),null);
});
function action(s,type,options={},now=clock,random=()=>.75,sex=()=>.75,special=()=>.75) {
  return act(s,{type,...options},now,random,sex,special);
}
function purchaseCat(s,key,sex="male") { return action(s,"buy",{key,sex}); }
function feedPair(s,a=1,b=2,now=clock) {
  for(const id of [a,b]) for(const key of ["food","love"]) action(s,"care",{id,key},now);
}
function birthOf(s,a=1,b=2,random=()=>.75,n=1,now=clock,sex=()=>.75) {
  feedPair(s,a,b,now);
  return action(s,"breed",{a,b,n},now,random,sex);
}
function moveHome(s,id,guest=null,now=clock) {
  return action(s,"adopt",{id,guest,step:guest===null?null:steps(s,guest)},now);
}
function picks(bits) {
  let index=0;
  return ()=>bits[index++]==="1"?.75:.25;
}
function allGenes(id) {
  const [col,agouti,pPattern,length,white,colorpoint]=parts(id);
  const base=col>=6?col-6:col;
  return [base%2?"bb":"BB",(col===5 || base===2 || base===3)?"dd":"DD",agouti?"AA":"aa",length?"ll":"LL",
    ["Ss","ss","SS"][white],col>=6?"Oo":col>=4?"OO":"oo",(["Pp","PP","pp"][pPattern]??"Pp"),colorpoint?"cc":"CC"];
}
function drawFor(id) {
  const bits=allGenes(id).map((pair,i)=>[...pair].map(letter=>full[i].indexOf(letter)).join("")).join("");
  // O is X-linked: only the maternal allele is selected at this locus.
  return picks(bits.slice(0,11)+bits.slice(12));
}
function photos(s,n,skip=-1) {
  for(const id of fields) if(total(s)<n && id!==skip && !s.album[id]) s.album[id]={name:"Clover",g:allGenes(id),at:clock};
  for(const v of specialVariants) if(total(s)<n && n>fields.length) register(s,{...s.cats[0],special:v.id},clock);
  finish(s,clock);
}
function bigCafe(n=150) {
  const s=fresh();
  s.coins=25000;
  photos(s,60);
  action(s,"buy",{key:"bench"});
  for(let room=2;room<=10;room++) action(s,"buy",{key:"room",room});
  for(let i=2;i<n;i++) purchaseCat(s,Object.keys(bases)[i%5],i%2?"female":"male");
  return s;
}
function carriers() {
  const s=fresh();
  purchaseCat(s,"Saffron");
  purchaseCat(s,"Mist","female");
  for(let i=0;i<2;i++) {
    const baby=birthOf(s,3,4,picks("001001011000111"),1,clock+20000*i,()=>i).babies[0].cat;
    const expected=[...full];
    if(baby.sex==="male") expected[5]="o-";
    equal(baby.g,expected);
  }
  return s;
}
function unchanged(s,fn) {
  const before=JSON.stringify(s);
  expect(!fn(),"Expected rejection");
  equal(JSON.stringify(s),before);
}
function fulfill(s,slot,now) {
  const guest=activeGuests(s)[slot],wish=s.guests[guest].requests[steps(s,guest)];
  const id=fields.find(id=>wishMatches(id,wish));
  const sex=()=>parts(id)[0]===4 || parts(id)[0]===5?0:.75;
  const c=birthOf(s,5,6,drawFor(id),1,now,sex).babies[0].cat;
  expect(moveHome(s,c.id,guest,now));
}
function storyCafe(n) {
  const s=carriers();
  s.coins=1000;
  photos(s,16);
  action(s,"buy",{key:"bench"});
  for(let i=0;completed(s)<n;i++) fulfill(s,i%5===0?2:i%3===0?1:0,clock+80000+20000*i);
  return s;
}
function storageFor(raw) {
  const store=new Map([[legacyKey,raw]]);
  return {store,getItem:key=>store.get(key)??null,setItem:(key,v)=>store.set(key,v),removeItem:key=>store.delete(key)};
}
test("Breeding coat achievements track offspring rather than shop or album cats",()=>{
  const s=fresh();
  purchaseCat(s,"Truffle");
  finish(s,clock);
  for(const id of [38,39,40,41,45,46]) expect(!earnedAward(s,id));
  s.bred=[fields.find(id=>traits[0][parts(id)[0]]==="Chocolate")];
  finish(s,clock);
  expect(!earnedAward(s,38));
  const blue=fields.find(id=>traits[0][parts(id)[0]]==="Blue");
  const cream=fields.find(id=>parts(id)[0]===5);
  const patterns=[0,1,2].map(pattern=>fields.find(id=>parts(id)[1]===1 && parts(id)[2]===pattern));
  const point=fields.find(id=>parts(id)[5]===1);
  s.bred=[blue,cream,...patterns,point];
  finish(s,clock+1);
  for(const id of [38,39,40,41]) expect(earnedAward(s,id));
});
test("Recessive pattern and colorpoint achievements require the specified parents",()=>{
  const s=fresh();
  const striped=genes("Bb Dd Aa Ll Ss o- Pp Cc");
  const stripedMom=genes("Bb Dd Aa Ll Ss Oo Pp Cc");
  const spotted=genes("Bb Dd Aa Ll Ss o- pp Cc");
  const marbled=genes("Bb Dd Aa Ll Ss o- PP Cc");
  const pointCarrier=genes("Bb Dd Aa Ll Ss o- Pp Cc");
  const pointCarrierMom=genes("Bb Dd Aa Ll Ss Oo Pp Cc");
  const point=genes("Bb Dd Aa Ll Ss o- Pp cc");
  const baby=(g,parents)=>({cat:{g,sex:"male",parents:[{g:parents[0],sex:"male"},{g:parents[1],sex:"female"}]}});
  finish(s,clock,[
    baby(spotted,[striped,stripedMom]),
    baby(marbled,[striped,stripedMom]),
    baby(point,[pointCarrier,pointCarrierMom])
  ]);
  expect(earnedAward(s,42) && earnedAward(s,43) && earnedAward(s,44));
});
test("The menu recommends current shop genes missing across all rooms and kittens",()=>{
  const s=fresh();
  equal(missingGeneOffer(s),null);
  s.born=1;
  for(let seed=0;seed<72;seed++){
    s.seed=seed;
    const offer=missingGeneOffer(s);
    expect(offer && !s.cats.some(c=>c.g[offer.i].includes(offer.allele)));
    expect(genesForSex(shopGenes(s,offer.key),offer.sex)[offer.i].includes(offer.allele));
    equal(offer.cost,purchase(s,offer.key).cost);
  }
  s.born=0;
  s.cats[0].g=genes("Bb Dd Aa Ll Ss o- Pp Cc");
  s.target=4*pageSize;
  const pick=missingGeneOffer(s);
  equal([pick.key,pick.sex,pick.allele],["Saffron","female","O"]);
  s.hints=false;
  equal(missingGeneOffer(s),null);
  s.hints=true;
  s.roomCount=2;
  s.cats.push({...s.cats[1],id:3,room:2,adultAt:clock+5000,g:full});
  equal(missingGeneOffer(s),null);
  s.cats.pop();
  s.target=0;
  equal(missingGeneOffer(s),null);
  s.target=4*pageSize;
  s.roomCount=1;
  while(free(s))s.cats.push({...s.cats[0],id:s.cats.length+1});
  equal(missingGeneOffer(s),null);
});
test("Saved coffee, mission and garden milestones unlock once without revealing special cats",()=>{
  const s=roseCafe();
  s.owned.push(...regularUpgrades,"coffee1");
  s.bay={orders:Bay.drinks.map(()=>1),specials:1};
  s.tipSteps=[8,8,8];
  s.garden.born=49;
  const first=backfillAchievements(s,clock);
  for(let i=60;i<=64;i++)expect(first.includes(i)&&!specialAward(i));
  expect(!earnedAward(s,65));
  s.garden.born++;
  equal(backfillAchievements(s,clock+1),[65]);
  equal(backfillAchievements(s,clock+2),[]);
});
test("Corner advice uses current cat names, care state and live progression",()=>{
  const s=fresh();
  const ids=s.cats.map(cat=>cat.id);
  let tip=adviceTip(s,clock,ids);
  expect(tip.type==="first-litter" && tip.text.includes("Pip needs food and petting") && tip.text.includes("Poppy needs food and petting"));
  expect(!tip.text.includes("Miso") && !tip.text.includes("Cinnamon"));
  s.cats[0].food=true;
  s.cats[0].love=true;
  tip=adviceTip(s,clock,ids);
  expect(tip.type==="first-litter" && tip.text.includes("Poppy needs food and petting") && !tip.text.includes("Pip needs"));
  s.cats[1].food=true;
  s.cats[1].love=true;
  tip=adviceTip(s,clock,ids);
  expect(tip.type==="first-litter" && tip.text.includes("ready. Open Breeding."));
  s.born=1;
  s.hints=false;
  tip=adviceTip(s,clock,ids);
  expect(tip.type==="progress" && tip.text.includes(total(s)+"/500"));
  s.target=fields[0];
  tip=adviceTip(s,clock,ids);
  expect(tip.type==="goal" && tip.text.includes("Breeding Goal #1"));
  s.target=null;
  s.wonAt=clock;
  tip=adviceTip(s,clock,ids);
  expect(tip.type==="won" && tip.text.includes("500"));
});
test("Corner advice offers the brush only when affordable and not owned",()=>{
  const s=fresh();
  s.born=1;
  s.coins=43;
  expect(adviceTip(s,clock).type==="progress");
  s.coins=44;
  expect(adviceTip(s,clock).type==="brush");
  s.owned.push("brush");
  expect(adviceTip(s,clock).type==="progress");
  s.cats=Array.from({length:capacity(s)},(_,i)=>({...s.cats[i%s.cats.length],id:i+1}));
  expect(adviceTip(s,clock).type==="full");
});
test("All-uppercase and all-lowercase achievements require matching offspring genotypes",()=>{
  const s=fresh();
  const parents=[{g:genes("Bb Dd Aa Ll Ss o- Pp Cc"),sex:"male"},{g:genes("Bb Dd Aa Ll Ss Oo Pp Cc"),sex:"female"}];
  const baby=(genotype)=>({cat:{g:genes(genotype),sex:"female",parents}});
  finish(s,clock,[baby("bb dd aa ll ss oo pp cc")]);
  expect(earnedAward(s,47) && !earnedAward(s,48));
  finish(s,clock+1,[baby("BB DD AA LL SS OO PP CC")]);
  expect(earnedAward(s,48));
  const loaded=decode(JSON.stringify(s),clock+2);
  expect(loaded && loaded.bredGenes.includes("bb dd aa ll ss oo pp cc") && loaded.bredGenes.includes("BB DD AA LL SS OO PP CC"));
});
test("A Full House requires a three-kitten litter",()=>{
  const s=fresh();
  const parents=[{g:genes("Bb Dd Aa Ll Ss o- Pp Cc"),sex:"male"},{g:genes("Bb Dd Aa Ll Ss Oo Pp Cc"),sex:"female"}];
  const kittens=Array.from({length:3},(_,i)=>({cat:{g:genes(i%2?"Bb Dd Aa Ll Ss Oo Pp Cc":"Bb Dd Aa Ll Ss oo Pp Cc"),sex:"female",parents}}));
  finish(s,clock,kittens);
  expect(earnedAward(s,49));
  const single=fresh();
  finish(single,clock,[kittens[0]]);
  expect(!earnedAward(single,49));
});
test("Tortoiseshell achievements require bred tortoiseshell and colorpoint tortoiseshell coats",()=>{
  const s=fresh();
  purchaseCat(s,"Truffle");
  finish(s,clock);
  expect(!earnedAward(s,45) && !earnedAward(s,46));
  const tortie=field(genes("Bb Dd Aa Ll Ss Oo Pp Cc"),"female");
  const tortiePoint=field(genes("Bb Dd Aa Ll Ss Oo Pp cc"),"female");
  s.bred=[tortie];
  finish(s,clock+1);
  expect(earnedAward(s,45) && !earnedAward(s,46));
  s.bred.push(tortiePoint);
  finish(s,clock+2);
  expect(earnedAward(s,46));
});
test("Older V5 saves gain empty breeding history without invalidating the save",()=>{
  const s=fresh();
  delete s.bred;
  delete s.bredGenes;
  delete s.bredGoals;
  const loaded=decode(JSON.stringify(s),clock);
  expect(loaded && Array.isArray(loaded.bred) && loaded.bred.length===0 && Array.isArray(loaded.bredGenes) && loaded.bredGenes.length===0 && Array.isArray(loaded.bredGoals));
});
test("The Six Base Colors achievement requires all six base coat colors",()=>{
  const s=fresh();
  s.album={};
  const ids=Array.from({length:6},(_,color)=>fields.find(id=>parts(id)[0]===color));
  for(const id of ids.slice(0,5)) s.album[id]={name:"Clover",g:allGenes(id),at:clock};
  finish(s,clock);
  expect(!earnedAward(s,2));
  s.album[ids[5]]={name:"Clover",g:allGenes(ids[5]),at:clock};
  const result=finish(s,clock+1);
  expect(result.awards.includes(2) && earnedAward(s,2));
});
test("Every possible kitten gene pair has a forecast explanation",()=>{
  equal(Object.keys(geneOutcomes).sort(),variants.flat().sort());
  expect(variants.flat().every(pair=>geneOutcomes[pair].trim()));
  for(const pair of variants[5])expect(geneOutcomes[pair].startsWith(pair.endsWith("-")?"Son":"Daughter"));
});
test("Every gene shows the parent’s transmission odds, including X-linked orange",()=>{
  for(const pair of variants.flat()){
    const [a,b]=pair,odds=geneTransmission(pair);
    if(b==="-")expect(odds.startsWith(a+" · 100% of daughters") && odds.includes("Sons"));
    else if(a===b)equal(odds,a+" · 100%");
    else equal(odds,a+" · 50% or "+b+" · 50%");
  }
  const tortie=geneDetails(genes("Bb dd aa Ll Ss Oo Pp Cc"));
  expect(tortie[0].includes("blue") && !tortie[0].includes("hidden"));
  expect(tortie[5].includes("Cream patches") && tortie[6].includes("hidden"));
});
test("Shop text distinguishes visible traits, hidden patterns and carrier genes",()=>{
  for(const g of shopGenotypes) for(const sex of ["male","female"]) {
    const actual=genesForSex(g,sex),info=geneDetails(actual);
    equal(info.length,loci.length);
    expect(info.every(Boolean));
    equal(info[1].includes("carries dilution"),actual[1]==="Dd");
    equal(info[7].includes("carries colorpoint"),actual[7]==="Cc");
    equal(geneTransmission(actual[5]).includes("100% of daughters"),sex==="male");
    equal(info[6].includes("hidden by solid"),actual[2]==="aa");
    equal(info[0].includes("hidden by orange"),actual[5][0]==="O");
    const text=coatDescription(field(actual),true);
    expect(text.endsWith("No colorpoint") && !/carries|hidden/i.test(text));
    if(actual[2]==="aa") expect(!text.includes("Marbled") && !text.includes("Striped"));
  }
  for(const id of fields) {
    expect(geneDetails(allGenes(id)).every(Boolean));
    equal(coatDescription(id,true).endsWith("No colorpoint"),id<baseFieldCount);
  }
});
test("Each shop line rotates all 72 legal combinations with fixed orange, Ss and Pp",()=>{
  for(const [key,line] of Object.entries(shopLines)) {
    equal(line.length,72);
    equal(new Set(line.map(g=>g.join(" "))).size,72);
    for(const g of line) {
      expect(validGenes(g,"female"));
      equal(g[5],bases[key][5]);
      expect(["LL","Ll"].includes(g[3]));
      equal(geneDetails(g)[3].includes("carries long hair"),g[3]==="Ll");
      equal(g[4],"Ss");
      equal(g[6],"Pp");
      expect(g[1]!=="dd" && g[7]!=="cc");
    }
  }
});
test("Starter cats are seeded non-orange shop genotypes",()=>{
  const seen=new Set();
  for(let seed=0;seed<24;seed++) {
    const s=newGame(clock,seed),[male,female]=s.cats;
    equal([male.name,female.name],["Pip","Poppy"]);
    expect(!["Miso","Cinnamon","Truffle","Mist","Saffron"].includes(male.name));
    expect(!["Miso","Cinnamon","Truffle","Mist","Saffron"].includes(female.name));
    equal(s.album[field(male.g,male.sex)].name,"Pip");
    equal(s.album[field(female.g,female.sex)].name,"Poppy");
    expect(validGenes(male.g,"male") && validGenes(female.g,"female"));
    for(const cat of [male,female]) {
      expect(["BB","Bb","bb"].includes(cat.g[0]));
      expect(["DD","Dd"].includes(cat.g[1]));
      expect(["AA","Aa","aa"].includes(cat.g[2]));
      expect(["LL","Ll"].includes(cat.g[3]));
      equal(cat.g[4],"Ss");
      equal(cat.g[5],cat.sex==="male"?"o-":"oo");
      equal(cat.g[6],"Pp");
      expect(["CC","Cc"].includes(cat.g[7]));
      seen.add(cat.g.slice(0,5).concat(cat.g.slice(6)).join(" "));
    }
    equal(decode(JSON.stringify(s),clock),s);
    equal(newGame(clock,seed).cats.map(cat=>cat.g),s.cats.map(cat=>cat.g));
  }
  expect(seen.size>2,"Different seeds should produce varied starter combinations");
});
test("Shop previews and purchases only allow Ss, Pp, DD/Dd and CC/Cc",()=>{
  const keys=Object.keys(bases);
  const offers=state=>keys.map(key=>shopGenes(state,key));
  for(const key of keys) for(const sex of ["male","female"]) {
    const s=newGame(clock,4294967295);
    s.coins=96;
    const seen=new Set();
    for(let i=0;i<8;i++) {
      const current=offers(s);
      equal([...new Set(current.map(g=>g[1]+" "+g[6]))].sort(),["DD Pp","Dd Pp"]);
      expect(current.every(g=>g[4]==="Ss" && g[6]==="Pp"));
      equal([...new Set(current.map(g=>g[7]))].sort(),["CC","Cc"]);
      equal(shopGenes(s,"Cinnamon")[6],"Pp");
      equal(shopGenes(s,"Mist")[6],"Pp");
      const shown=shopGenes(s,key);
      expect(purchaseCat(s,key,sex));
      const actual=s.cats.at(-1).g;
      equal(actual,genesForSex(shown,sex));
      expect(["DD","Dd"].includes(actual[1]) && actual[4]==="Ss" && actual[6]==="Pp" && ["CC","Cc"].includes(actual[7]));
      seen.add([actual[1],actual[6],actual[7]].join(" "));
      equal(offers(decode(JSON.stringify(s),clock)),offers(s));
    }
    equal(seen.size,4);
  }
});
test("Earlier colorpoint shop cats still load without returning to the shop",()=>{
  const s=fresh();
  purchaseCat(s,"Mist","female");
  const mist=s.cats.at(-1);
  mist.g[7]="cc";
  register(s,mist,clock);
  const loaded=decode(JSON.stringify(s),clock);
  equal(loaded,s);
  expect(shopGenes(loaded,"Mist")[7]!=="cc");
});
test("Earlier shop cats with the old S and P offers remain compatible",()=>{
  const s=fresh();
  purchaseCat(s,"Miso");
  const cat=s.cats.at(-1);
  cat.g[4]="ss";
  cat.g[6]="PP";
  register(s,cat,clock);
  const loaded=decode(JSON.stringify(s),clock);
  expect(loaded);
  equal(loaded.cats.at(-1).g[4],"ss");
  equal(loaded.cats.at(-1).g[6],"PP");
  equal(loaded.album[field(cat.g)].depth,0);
});
test("An earlier blue spotted Mist survives a preview reload and album repurchase",()=>{
  const s=fresh();
  purchaseCat(s,"Mist");
  const mist=s.cats.at(-1);
  if(!baseFields.includes(field(mist.g)) && !s.starterFields.includes(field(mist.g))) delete s.album[field(mist.g)];
  mist.g=genes("BB dd AA Ll Ss o- pp Cc");
  register(s,mist,clock);
  const loaded=decode(JSON.stringify(s),clock);
  equal(loaded,s);
  loaded.coins=1000;
  expect(action(loaded,"buyAlbum",{id:field(mist.g),sex:"female"}));
  equal(loaded.cats.at(-1).g,[...mist.g.slice(0,5),"oo",...mist.g.slice(6)]);
});
test("Every shop rotation can lead to all 480 coats",()=>{
  for(let seed=0;seed<72;seed++) {
    const s=newGame(clock,seed);
    equal([...new Set(Object.keys(bases).map(key=>shopGenes(s,key)[3]))].sort(),["LL","Ll"]);
    purchaseCat(s,"Saffron","male");
    purchaseCat(s,"Mist","female");
    const [dad,mom]=s.cats.slice(2);
    for(const child of [fullMale,full])
      expect(child.every((pair,i)=>rolls(dad.g,mom.g,i).includes(pair)));
  }
  equal(odds(fullMale,full).filter(Boolean).length,480);
});
test("Five base lines and unique names",()=>{
  const s=bigCafe(2);
  s.album={[s.starterFields[0]]:s.album[s.starterFields[0]],[s.starterFields[1]]:s.album[s.starterFields[1]]};
  s.awards={};
  for(const sex of ["male","female"]) for(const key of Object.keys(bases)) {
    const preview=shopGenes(s,key);
    purchaseCat(s,key,sex);
    const cat=s.cats.at(-1);
    equal(cat.g,sex==="male"?[...preview.slice(0,5),(preview[5].includes("O")?"O":"o")+"-",...preview.slice(6)]:preview);
    equal(cat.g[4],"Ss");
    equal(cat.g[6],"Pp");
    equal(cat.g[5],sex==="male"?(bases[key][5].includes("O")?"O":"o")+"-":bases[key][5]);
    expect(variants[0].includes(cat.g[0]));
    expect(variants[6].includes(cat.g[6]));
    equal(cat.sex,sex);
    equal(cat.g[5],sex==="male"?(key==="Saffron"?"O-":"o-"):(key==="Saffron"?"OO":"oo"));
  }
  equal(total(s),new Set(s.cats.map(c=>field(c.g))).size);
  equal(new Set(s.cats.map(c=>c.name)).size,12);
  equal([...new Set(s.cats.slice(2).map(c=>c.g[6]))],["Pp"]);
});
test("First litter odds",()=>{
  equal(odds(genesForSex(bases.Miso,"male"),bases.Cinnamon).filter(Boolean).length,24);
  equal(percent(1536),"2.34%");
  equal(percent(1),"0.0015%");
  equal(percent(0),"0%");
  equal(percent(1024,3),"4.61%");
});
test("Orange masks B without preventing its inheritance",()=>{
  for(const d of ["DD","dd"]) {
    const a=genes("BB DD aa LL ss OO Pp Cc"),b=genes("bb DD aa LL ss OO Pp Cc");
    a[1]=b[1]=d;
    equal(field(a),field(b));
    const child=inherit(b,genesForSex(bases.Truffle,"male"),"female",()=>.5);
    equal([child[0],child[5],parts(field(child))[0]],["bb","Oo",7]);
  }
});
test("All six O crosses agree with 65,536 actual inheritance draws in both orders",()=>{
  const seen=new Set();
  for(const motherO of ["OO","Oo","oo"]) for(const fatherO of ["O-","o-"]) {
    const mom=[...full],dad=[...fullMale];
    mom[5]=motherO;
    dad[5]=fatherO;
    const exact=fields.map(()=>0);
    for(let bits=0;bits<ways;bits++) {
      let draw=bits>>1;
      const child=inherit(dad,mom,bits&1?"male":"female",()=>{const v=draw&1;draw>>=1;return v;});
      exact[field(child)]++;
      seen.add(child.join(""));
    }
    equal(odds(mom,dad),exact);
    equal(odds(dad,mom),exact);
    for(const id of fields) {
      const result=targetCount(dad,mom,id);
      equal(result.count,exact[id]);
      equal(result.checks.every(v=>v!==false),exact[id]>0);
    }
  }
  equal(seen.size,3**7*5);
});
test("Sex, age, identity and pair selection",()=>{
  const s=fresh();
  purchaseCat(s,"Mist");
  feedPair(s,1,3);
  for(const b of [1,3,99]) unchanged(s,()=>action(s,"breed",{a:1,b}));
  const baby=birthOf(s).babies[0].cat;
  unchanged(s,()=>action(s,"breed",{a:2,b:baby.id}));
  const count=odds(s.cats[0].g,s.cats[1].g);
  equal(odds(s.cats[1].g,s.cats[0].g),count);
  const pair=bestPair(s.cats,7,null,clock);
  expect(!pairReason(pair.a,pair.b,clock));
  const swapped=bestPair(s.cats,7,baby,clock);
  expect(swapped && swapped.b===baby);
});
test("Last adult of each sex and empty wallet",()=>{
  const s=fresh();
  s.coins=0;
  const c=birthOf(s,1,2,()=>.75,1,clock,()=>.25).babies[0].cat;
  for(const id of [1,2]) for(const guest of [null,0,1,2]) unchanged(s,()=>moveHome(s,id,guest));
  expect(moveHome(s,1,null,clock+60000));
  equal(s.coins,10);
  const fullCafe=bigCafe();
  fullCafe.coins=0;
  expect(moveHome(fullCafe,3));
  equal(free(fullCafe),1);
});
test("Alma's last request, Rosa and stale confirmations",()=>{
  const s=fresh();
  for(let i=0;i<3;i++) {
    const c=birthOf(s,1,2,picks("000000111100"),1,clock+i*20000).babies[0].cat;
    expect(moveHome(s,c.id,0));
  }
  equal(activeGuests(s),[3,1,2]);
  equal(s.guests[3].name,"Rosa");
  equal(s.cards.length,3);
  const baby=birthOf(s,1,2,()=>.75,1,clock+80000).babies[0].cat;
  unchanged(s,()=>action(s,"adopt",{id:baby.id,guest:0,step:2}));
  expect(s.cards.every(c=>c.text.includes(c.name)));
});
test("Thirty guest rotations and archive round trip",()=>{
  const s=storyCafe(32);
  expect(completed(s)>=30);
  equal(new Set(s.cards.map(c=>c.text)).size,s.cards.length);
  for(const g of Object.values(s.guests)) {
    expect(g.requests.every(w=>fields.some(id=>wishMatches(id,w))));
    equal(new Set(g.requests).size,3);
  }
  equal(decode(JSON.stringify(s),clock+3000000),s);
  equal(new Set(activeGuests(s).map(id=>s.guests[id].name)).size,3);
  const torbies=fields.filter(id=>wishMatches(id,"Torbie"));
  expect(torbies.length>0 && torbies.every(id=>parts(id)[0]>=6 && parts(id)[1]===1 && parts(id)[4]!==2));
});
test("Special homes pay a premium and send a postcard without fulfilling a guest wish",()=>{
  const s=fresh();
  feedPair(s);
  const kitten=action(s,"breed",{a:1,b:2,n:1},clock,()=>.75,()=>.75,()=>0).babies[0].cat;
  const before=s.coins;
  equal([kitten.special,homePay(kitten)],["rainbow",100]);
  expect(moveHome(s,kitten.id));
  equal([s.coins,fulfilledWishes(s),activeGuests(s),completed(s)],[before+100,0,[0,1,2],0]);
  expect(!earnedAward(s,8));
  unchanged(s,()=>moveHome(s,kitten.id));
  const [card]=s.cards;
  equal([card.guest,card.step,card.special],[null,null,"rainbow"]);
  expect(card.text.includes(kitten.name) && card.text.includes("rainbow"));
  photos(s,24);
  s.coins=items.rail[1];
  expect(action(s,"buy",{key:"rail"}) && action(s,"rail",{id:kitten.id}));
  equal(decode(JSON.stringify(s),clock),s);
  for(const change of [{step:2},{special:undefined},{guest:0}]) {
    equal(decode(JSON.stringify({...s,cards:[{...card,...change}]}),clock),null);
  }
  const now=clock+restMs;
  feedPair(s,1,2,now);
  const second=action(s,"breed",{a:1,b:2,n:1},now,()=>.75,()=>.75,()=>0).babies[0].cat;
  const pay=guestPay(second,0);
  equal(pay,rewards[0]+rarityBonus(second)+150);
  expect(moveHome(s,second.id,0,now));
  equal([s.coins,fulfilledWishes(s),steps(s,0),s.cards.length],[pay,1,1,2]);
  expect(earnedAward(s,8));
  equal(decode(JSON.stringify(s),now),s);
  s.cards[1].text=card.text;
  const loaded=decode(JSON.stringify(s),now);
  expect(loaded.cards[0].text===card.text && loaded.cards[1].text!==card.text);
  equal(decode(JSON.stringify(loaded),now),loaded);
});
test("Postcard notes vary by special coat and stay distinct for recurring names",()=>{
  const s=fresh(),kitten={name:"Socks $&",id:12};
  for(const {id:special} of specialVariants) {
    const text=postcardText(s,{...kitten,special},null,null);
    expect(text.includes(kitten.name) && !text.includes("undefined"));
    s.cards.push({text});
  }
  for(let id=1;id<=64;id++){
    const text=postcardText(s,{...kitten,id,special:"rainbow"},null,null);
    s.cards.push({text});
  }
  equal(new Set(s.cards.map(c=>c.text)).size,s.cards.length);
});
test("Best offer, ordinary adoption and duplicate payment",()=>{
  const s=fresh();
  const baby=birthOf(s).babies[0].cat;
  equal(offers(s,baby)[0].guest,0);
  expect(moveHome(s,baby.id,0));
  unchanged(s,()=>moveHome(s,baby.id,0));
  const c=birthOf(s,1,2,picks("000000001100"),1,clock+20000).babies[0].cat;
  equal(offers(s,c)[0],{guest:0,step:1});
  const other=carriers();
  moveHome(other,1,null,clock+80000);
  const rare=birthOf(other,5,6,drawFor(29),1,clock+80000).babies[0].cat;
  equal(offers(other,rare),[]);
  const before=other.coins;
  moveHome(other,rare.id);
  equal(other.coins,before+10);
});
test("Care counters and no free brush after ten litters",()=>{
  const s=fresh();
  for(let i=0;i<10;i++) {
    const c=birthOf(s,1,2,()=>.5,1,clock+20000*i).babies[0].cat;
    moveHome(s,c.id);
  }
  equal([s.food,s.love,s.born],[20,20,10]);
  expect(!s.owned.includes("brush"));
  action(s,"care",{id:1,key:"love"});
  unchanged(s,()=>action(s,"care",{id:1,key:"love"}));
  const t=fresh();
  for(const key of ["food","love"]) action(t,"care",{id:1,key});
  equal([t.food,t.love],[1,1]);
});
test("Brush price, first sale and two early purchases",()=>{
  const s=fresh();
  s.coins=43;
  unchanged(s,()=>action(s,"buy",{key:"brush"}));
  s.coins=30;
  moveHome(s,birthOf(s).babies[0].cat.id,0);
  action(s,"buy",{key:"brush"});
  equal(s.coins,36);
  unchanged(s,()=>action(s,"buy",{key:"brush"}));
  equal(decode(JSON.stringify(s),clock).owned,["brush"]);
  for(const purchases of [0,2]) {
    const t=fresh();
    if(purchases) {purchaseCat(t,"Mist");purchaseCat(t,"Saffron");}
    for(let i=0;i<(purchases?5:2);i++) moveHome(t,birthOf(t,1,2,()=>.5,1,clock+20000*i).babies[0].cat.id);
    expect(action(t,"buy",{key:"brush"}));
  }
});
test("1,000 unique names and exhausted pool",()=>{
  const s=fresh();
  const names=Array.from({length:1000},()=>nextName(s));
  equal(new Set(names).size,1000);
  expect(names.every(n=>/^[A-Z][a-z]{1,11}$/.test(n)));
  s.usedNames=[...namePool(s.seed)];
  s.nameIndex=s.usedNames.length;
  s.cats[0].name=s.usedNames[0];
  const next=s.usedNames[1];
  equal(nextName(s),next);
});
test("Hints do not change genes, outcomes or goals",()=>{
  const s=fresh();
  action(s,"target",{id:15});
  const t=structuredClone(s);
  action(t,"hints");
  const a=birthOf(s),b=birthOf(t);
  equal(a.babies[0].cat,b.babies[0].cat);
  equal(s.target,t.target);
  expect(!b.babies[0].tip && !decode(JSON.stringify(t),clock).hints);
  const original=fresh();
  purchaseCat(original,"Truffle","female");
  const duplicateGenes=genes("Bb DD Aa Ll ss oo PP Cc");
  original.album[field(duplicateGenes)]={name:"Clover",at:clock,g:duplicateGenes};
  action(original,"target",{id:15});
  const duplicate=birthOf(original,1,2,picks("000000011100")).babies[0];
  expect(!duplicate.fresh);

});
test("Collected breeding goals persist through matching births and reloads",()=>{
  const s=carriers();
  const id=s.starterFields[0],now=clock+80000;
  const set=action(s,"target",{id},now);
  expect(set && !set.matched);
  equal([s.target,s.targetSticky],[id,true]);
  const badCats=s.cats.filter(cat=>!validCat(cat,s,now)).map(cat=>({id:cat.id,sex:cat.sex,origin:cat.origin,g:cat.g,parents:cat.parents}));
  expect(!badCats.length,"Invalid cats: "+JSON.stringify(badCats));
  expect(validStories(s),"Invalid stories");
  const saved=decode(JSON.stringify(s),now);
  equal(saved,s);
  const nonMatch=birthOf(s,5,6,drawFor(1),1,now);
  expect(nonMatch && !nonMatch.matched && !nonMatch.babies[0].repeatGoalMatch);
  equal(s.target,id);
  const match=birthOf(s,5,6,drawFor(id),1,now+restMs);
  expect(match.matched && !match.babies[0].fresh && match.babies[0].repeatGoalMatch);
  equal([s.target,s.targetSticky],[id,true]);
  const again=birthOf(s,5,6,drawFor(id),1,now+2*restMs);
  expect(again.matched);
  expect(!finish(s,now+2*restMs).matched);
  equal(decode(JSON.stringify(s),now+2*restMs),s);
  const next=s.starterFields[1];
  expect(!action(s,"target",{id:next},now+2*restMs).matched);
  equal([s.target,s.targetSticky],[next,true]);
  const missing=fields.find(id=>!s.album[id]);
  expect(action(s,"target",{id:missing},now+2*restMs));
  equal([s.target,s.targetSticky],[missing,false]);
  const discover=birthOf(s,5,6,drawFor(missing),1,now+3*restMs);
  expect(discover.matched && discover.babies[0].fresh && !discover.babies[0].repeatGoalMatch);
  equal([s.target,s.targetSticky],[null,false]);
});
test("Repeat goal matches are recorded separately for each kitten in a litter",()=>{
  const s=carriers(),now=clock+80000,id=s.starterFields[0],other=1;
  photos(s,24);
  s.coins=25000;
  expect(action(s,"buy",{key:"basket"},now));
  expect(action(s,"target",{id},now));
  const draws=[drawFor(id),drawFor(other),drawFor(id)];
  let draw=0;
  const litter=birthOf(s,5,6,()=>draws[Math.floor(draw++/15)](),3,now);
  expect(litter.matched);
  equal(litter.babies.map(b=>field(b.cat.g)),[id,other,id]);
  equal(litter.babies.map(b=>b.repeatGoalMatch),[true,false,true]);
  expect(litter.babies.every(b=>!b.fresh));
  expect(action(s,"clearTarget",{},now));
  equal(litter.babies.map(b=>b.repeatGoalMatch),[true,false,true]);
  equal([s.target,s.targetSticky],[null,false]);
});
test("Either type of breeding goal can be cleared or toggled off and stays cleared",()=>{
  const s=fresh();
  unchanged(s,()=>action(s,"clearTarget"));
  for(const id of [s.starterFields[0],9]) {
    expect(action(s,"target",{id}));
    expect(!action(s,"target",{id}).matched);
    equal([s.target,s.targetSticky],[null,false]);
    equal(decode(JSON.stringify(s),clock),s);
    expect(action(s,"target",{id}));
    expect(!action(s,"clearTarget").matched);
    equal([s.target,s.targetSticky],[null,false]);
    unchanged(s,()=>action(s,"clearTarget"));
  }
  expect(action(s,"target",{id:s.starterFields[0]}));
  expect(action(s,"clearTarget"));
  const litter=birthOf(s);
  expect(!litter.matched && litter.babies[0].fresh && !litter.babies[0].repeatGoalMatch);
  equal(decode(JSON.stringify(s),clock),s);
});
test("Legacy saves and discovery goals remain compatible",()=>{
  const s=fresh();
  expect(action(s,"target",{id:baseFieldCount+22}));
  const legacy=structuredClone(s);
  delete legacy.targetSticky;
  equal(decode(JSON.stringify(legacy),clock),{...legacy,targetSticky:false});
  const discovered=birthOf(s);
  expect(discovered.matched);
  equal([s.target,s.targetSticky],[null,false]);
  const known=s.starterFields[0];
  expect(action(s,"target",{id:known}));
  expect(!purchaseCat(s,"Miso").matched);
  equal([s.target,s.targetSticky],[known,true]);
  for(const mutate of [s=>s.targetSticky="true",s=>s.targetSticky=false,s=>s.target=null,s=>s.target=480]){
    const invalid=structuredClone(s);
    mutate(invalid);
    equal(decode(JSON.stringify(invalid),clock),null);
  }
  unchanged(s,()=>action(s,"target",{id:480}));
});
test("Uniform adult and kitten sizes",()=>{
  const s=bigCafe();
  for(const c of s.cats) {
    equal(widthFor(c,clock),17);
    c.adultAt=clock+30000;
    equal(widthFor(c,clock),11.9);
    equal(widthFor(c,clock+30000),17);
  }
});
test("Solid masks P in every color, goal, portrait and guest request",()=>{
  for(const id of fields) {
    const [,agouti,pattern,, ,colorpoint]=parts(id);
    equal(traits[2].filter(w=>wishMatches(id,w)),agouti && !colorpoint?[traits[2][pattern]]:[]);
    if(agouti) continue;
    const g=allGenes(id);
    expect(!traits[2].some(w=>description(id).includes(w)));
    equal(targets[id][6],null);
    for(const pair of variants[6]) {
      g[6]=pair;
      equal(field(g),id);
      equal(targetCount(g,genesForSex(g,"male"),id).count,ways/(g[4]==="Ss"?2:1)*(g[5]==="Oo"?1/4:1));
      equal(targetCount(g,genesForSex(g,"male"),id).checks[6],null);
    }
  }
  equal(new Set(fields.map(id=>sleepingCat(id))).size,480);
  equal(new Set(fields.map(description)).size,480);
});
test("A mixed coat is female only and cannot be purchased as another coat",()=>{
  const s=fresh();
  s.coins=1000;
  const id=field(full);
  s.album[id]={name:"Poppy",g:full,at:clock};
  unchanged(s,()=>action(s,"buyAlbum",{id,sex:"male"}));
  expect(action(s,"buyAlbum",{id,sex:"female"}));
  equal(s.cats.at(-1).g,full);
  equal(decode(JSON.stringify(s),clock),s);
});
test("C is recessive: CC and Cc are normal, cc is colorpoint",()=>{
  const base="BB DD aa Ll ss oo Pp ";
  const normal=field(genes(base+"CC"));
  equal(field(genes(base+"Cc")),normal);
  equal(parts(normal)[5],0);
  equal(parts(field(genes(base+"cc")))[5],1);
  equal(field(genes(base+"cc")),normal+baseFieldCount);
  equal(targets[normal][7],[ "CC","Cc" ]);
  equal(targets[normal+baseFieldCount][7],["cc"]);
});
test("P and S genotypes map to the requested visible traits",()=>{
  const base="BB DD AA LL ";
  const patterns={PP:"Marbled",Pp:"Striped",pp:"Spotted"};
  for(const [pair,wish] of Object.entries(patterns)) {
    const g=genes(base+"Ss oo "+pair+" CC");
    expect(wishMatches(field(g),wish));
    equal(geneDetails(g)[6].startsWith(wish),true);
  }
  const whites={SS:"Blaze",Ss:"No white markings",ss:"White socks"};
  for(const [pair,trait] of Object.entries(whites)) {
    const g=genes(base+pair+" oo Pp CC");
    equal(geneDetails(g)[4],trait==="Blaze"?"White blaze, chest and paws":trait);
    equal(parts(field(g))[4],{SS:2,Ss:0,ss:1}[pair]);
    equal(targets[field(g)][4],[pair]);
  }
});
test("A hidden P pair resurfaces in tabby offspring",()=>{
  const solid=genes("BB DD aa LL ss oo pp CC");
  const tabby=genes("BB DD AA LL ss oo PP CC");
  const child=inherit(solid,genesForSex(tabby,"male"),"female");
  equal(child,genes("BB DD Aa LL ss oo Pp CC"));
  expect(wishMatches(field(child),"Striped"));
  const mix=odds(child,genesForSex(child,"male"));
  equal([1,7,13,19].map(id=>mix[id]/ways),[1/4,6/16,3/16,3/16]);
});
test("Shop-line purchases do not count toward the six base colors achievement",()=>{
  for(let seed=0;seed<3;seed++) {
    const s=newGame(clock,seed);
    s.coins=36;
    equal(progress(s)[2][1],6);
    for(const key of ["Truffle","Mist","Saffron"]) expect(purchaseCat(s,key));
    expect(!earnedAward(s,2));
    equal(decode(JSON.stringify(s),clock),s);
  }
});
test("All 480 coats and curled poses",()=>{
  equal(new Set(fields.map(id=>cat(id))).size,480);
  for(const id of fields) {
    equal(field(allGenes(id)),id);
    expect(sleepingCat(id,"bow").includes("curled"));
  }
  equal(field(genes("bb dd Aa ll SS Oo pp CC")),239);
});
test("Fresh V5 storage, invalid legacy data, corruption and blocked storage",()=>{
  for(const raw of ['{"version":1,"wonAt":1}',"{bad"]) {
    const storage=storageFor(raw);
    const s=loadGame(storage,clock).state;
    equal([s.version,s.coins,total(s)],[6,30,2]);
    s.coins=17;
    saveGame(storage,s);
    equal(loadGame(storage,clock).state,s);
    equal(storage.store.get(legacyKey),raw);
    storage.store.set(cafeSaveKey,"broken");
    equal(loadGame(storage,clock).damaged,"broken");
  }
  const blocked={getItem(){throw Error()},setItem(){throw Error()}};
  expect(loadGame(blocked,clock).blocked && !saveGame(blocked,fresh()));
  equal(decode('{"version":1}',clock),null);
  for(const mutate of [s=>s.coins=-1,s=>s.cats[1].sex="male",s=>s.cats[0].g[0]="bB",s=>s.album[s.starterFields[0]+1]=s.album[s.starterFields[0]],s=>s.guests[0].requests=[]]) {
    const s=fresh();
    mutate(s);
    equal(decode(JSON.stringify(s),clock),null);
  }
});
test("A v4 mixed male and his album copy survive migration, adoption and reload",()=>{
  const s=carriers(),now=clock+80000;
  s.version=4;
  const son=s.cats[4];
  son.g[5]="Oo";
  for(const entry of [...s.cats,...s.cats.flatMap(c=>c.parents),...Object.values(s.album)])
    if(maleGenes(entry.g)) entry.g[5]=entry.g[5][0].repeat(2);
  const oldId=field(son.g),redId=field(genesForSex(son.g,"male"));
  s.target=redId;
  s.targetSticky=!!s.album[redId];
  s.cats.push({...son,id:s.nextId++,name:"Clover",seat:6,parents:[],origin:"album"});
  s.albumPurchases=1;
  const storage=storageFor(null);
  storage.setItem(legacyKeys[0],JSON.stringify(s));
  const result=loadGame(storage,now),m=result.state;
  expect(!result.damaged && !result.blocked,"V4 migration was rejected");
  equal([m.version,m.target,m.cats[4].g[5],m.cats[6].g[5]],[6,redId,"O-","O-"]);
  expect(m.album[oldId] && m.album[redId] && !storage.store.has(legacyKeys[0]),"V4 migration did not preserve both phenotype photos");
  expect(Number.isFinite(guestPay(m.cats[4],0)),"Migrated male cannot be rewarded");
  equal(loadGame(storage,now).state,m);
  const next=birthOf(m,5,2,()=>0,1,now,()=>0).babies[0].cat;
  equal(next.g[5],"o-");
  expect(moveHome(m,5,null,now),"Migrated male could not be adopted");
  equal(decode(JSON.stringify(m),now),m);
});
test("Male and female base photos cost the same and use the same breeding depth",()=>{
  const s=fresh();
  const id=s.starterFields[0],photo=s.album[id];
  equal([photo.depth,albumOffer(s,id).cost],[0,80]);
  photo.g=genesForSex(photo.g,"female");
  equal(albumOffer(s,id).cost,80);
  s.coins=200;
  expect(action(s,"buyAlbum",{id,sex:"male"}));
  equal(s.cats.at(-1).g[5],"o-");
  equal(decode(JSON.stringify(s),clock),s);
});
test("V5 rejects an impossible paternal orange allele in a son",()=>{
  const s=carriers();
  s.cats[4].g[5]="O-";
  register(s,s.cats[4],clock);
  equal(decode(JSON.stringify(s),clock+80000),null);
});
test("V3 saves migrate all cat and album genes to Cc without losing progress",()=>{
  const old=fresh();
  old.version=3;
  delete old.roomSize;
  delete old.targetSticky;
  old.coins=987;
  old.food=12;
  old.cats[0].g=old.cats[0].g.slice(0,7);
  old.cats[1].g=old.cats[1].g.slice(0,7);
  for(const entry of Object.values(old.album)) entry.g=entry.g.slice(0,7);
  const storage=storageFor(JSON.stringify(old));
  const result=loadGame(storage,clock);
  const migrated=result.state;
  equal([migrated.version,migrated.coins,migrated.food,total(migrated)],[6,987,12,2]);
  expect(migrated.cats.every(cat=>cat.g.length===8 && cat.g[7]==="Cc"));
  expect(Object.values(migrated.album).every(entry=>entry.g.length===8 && entry.g[7]==="Cc"));
  equal(migrated.cats.map(cat=>field(cat.g)),old.cats.map(cat=>field([...cat.g,"Cc"])));
  expect(storage.store.has(cafeSaveKey));
  equal(storage.store.has(legacyKey),false);
  equal(decode(storage.store.get(cafeSaveKey),clock),migrated);
});
test("V3 postcards, ancestry, collected goals and completed albums survive migration",()=>{
  const s=fresh();
  const baby=birthOf(s,1,2,()=>0).babies[0].cat;
  expect(moveHome(s,baby.id,0));
  birthOf(s,1,2,()=>0,1,clock+20000);
  photos(s,baseFieldCount);
  expect(action(s,"target",{id:s.starterFields[0]}));
  s.version=3;
  s.wonAt=s.awards["17"]=clock;
  for(const entry of [...s.cats,...s.cats.flatMap(c=>c.parents),...s.cards,...Object.values(s.album)]) entry.g=entry.g.slice(0,7);
  const old=JSON.stringify(s),now=clock+40000;
  const migrated=decode(old,now);
  expect(migrated && migrated.targetSticky && earnedAward(migrated,16));
  equal([migrated.v3WonAt,migrated.wonAt,migrated.cards[0].g[7]],[clock,null,"Cc"]);
  equal(decode(JSON.stringify(migrated),now),migrated);
  for(const id of fields.slice(baseFieldCount)) migrated.album[id]={name:"Pearl",at:now,g:allGenes(id)};
  expect(!finish(migrated,now).won);
  for(const v of specialVariants)register(migrated,{...migrated.cats[0],special:v.id},now);
  expect(finish(migrated,now).won && !finish(migrated,now).won);
  equal(decode(JSON.stringify(migrated),now),migrated);
  const storage=storageFor(old);
  storage.setItem=()=>{throw Error("Full");};
  expect(loadGame(storage,now).blocked);
  equal(storage.getItem(legacyKey),old);
});
function nearComplete(s,last) {
  photos(s,499,last);
}
function assertWon(s,result) {
  equal(total(s),500);
  equal(result.won,true);
  expect(result.awards.includes(16));
  const loaded=decode(JSON.stringify(s),clock);
  expect(!!loaded);
  equal(finish(loaded,clock+1).won,false);
  equal(loaded.wonAt,clock);
}
test("One victory at 500 by birth",()=>{
  const s=fresh(),last=baseFieldCount+22;
  nearComplete(s,last);
  equal(total(s),499);
  const result=birthOf(s);
  equal(field(result.babies[0].cat.g),last);
  assertWon(s,result);
});
test("One victory at 500 by shop purchase",()=>{
  const s=fresh(),last=field(shopGenes(s,"Saffron"));
  nearComplete(s,last);
  equal(total(s),499);
  const result=purchaseCat(s,"Saffron");
  equal(field(s.cats.at(-1).g),last);
  assertWon(s,result);
});
test("Only the last missing special completes the album and its mission",()=>{
  const s=fresh();
  photos(s,480);
  equal([total(s),s.wonAt,earnedAward(s,16)],[480,null,false]);
  equal(decode(JSON.stringify(s),clock),s);
  photos(s,499);
  equal(progress(s)[16],[499,500]);
  feedPair(s);
  const result=action(s,"breed",{a:1,b:2,n:1},clock,()=>0,()=>.75,()=>.01679);
  equal(result.babies[0].cat.special,"phoenix");
  assertWon(s,result);
  s.owned.push(...regularUpgrades);
  s.tipSteps=[0,0,7];
  const tip=guestTip(s,2);
  equal([tip.value,tip.goal,tip.ready],[500,500,true]);
});
test("Earlier 480-photo winners retain their medal and can complete the expanded album once",()=>{
  const old=fresh();
  photos(old,488);
  old.wonAt=old.awards["17"]=clock;
  const s=decode(JSON.stringify(old),clock+1);
  equal([s.regularWonAt,s.wonAt,total(s),s.awards["17"]],[clock,null,488,clock]);
  equal(decode(JSON.stringify(s),clock+1),s);
  for(const v of specialVariants.slice(8))register(s,{...s.cats[0],special:v.id},clock+2);
  const result=finish(s,clock+2);
  expect(result.won && !result.awards.includes(16));
  equal([s.wonAt,s.awards["17"]],[clock+2,clock]);
  equal(decode(JSON.stringify(s),clock+3),s);
  expect(!finish(s,clock+3).won);
});
test("A 490-photo winner keeps old trophies and can win at 500",()=>{
  const old=fresh();
  photos(old,490);
  old.regularWonAt=clock;
  old.wonAt=clock+1;
  old.awards["17"]=clock;
  old.awards["61"]=clock+1;
  const incomplete=JSON.parse(JSON.stringify(old));
  register(incomplete,{...incomplete.cats[0],special:"phoenix"},clock+2);
  equal(decode(JSON.stringify(incomplete),clock+2),null);
  const s=decode(JSON.stringify(old),clock+2);
  equal([s.previousAlbumWonAt,s.wonAt,total(s)],[clock+1,null,490]);
  equal(s.awards,old.awards);
  equal(achievements[60][0],"Open for Coffee");
  equal(achievements[65][0],"Garden in Full Bloom");
  equal(specialAwardIndices,[50,51,52,53,54,55,56,57,58,59,66,67,68,69,70,71,72,73,74,75]);
  equal(decode(JSON.stringify(s),clock+2),s);
  for(const v of specialVariants.slice(10))register(s,{...s.cats[0],special:v.id},clock+3);
  const result=finish(s,clock+3);
  expect(result.won && !result.awards.includes(16));
  equal(result.awards,[66,67,68,69,70,71,72,73,74,75,goldenNeko]);
  equal(decode(JSON.stringify(s),clock+3),s);
});
test("One victory at 500 through repeated breeding",()=>{
  const s=carriers();
  for(const v of specialVariants)register(s,{...s.cats[0],special:v.id},clock);
  let now=clock+80000,wins=0;
  moveHome(s,1,null,now);
  moveHome(s,2,null,now);
  purchaseCat(s,"Truffle");
  for(const id of fields) if(!s.album[id]) {
    const sex=()=>parts(id)[0]===4 || parts(id)[0]===5?0:.75;
    const result=birthOf(s,5,6,drawFor(id),1,now,sex);
    expect(result.babies[0].fresh,`loop id=${id}, baby=${field(result.babies[0].cat.g)}, total=${total(s)}`);
    wins+=Number(result.won);
    moveHome(s,result.babies[0].cat.id,null,now);
    now+=20000;
  }
  equal([total(s),wins],[500,1]);
  equal(decode(JSON.stringify(s),now),s);
  const all=carriers();
  photos(all,500);
  all.coins=2500;
  for(const key of ["brush","tray","bench","basket","bow","rug"]) action(all,"buy",{key},clock+1000000);
  action(all,"wear",{id:1,key:"bow"},clock+1000000);
  const result=birthOf(all,5,6,picks("000000000000000"+"111111111111111"+"000000000000000"),3,clock+1000000);
  expect(result.awards.includes(3) && result.awards.includes(4) && result.awards.includes(6),`litter awards: ${result.awards}`);
  for(const baby of result.babies) moveHome(all,baby.cat.id,null,clock+1000000);
  for(let i=0;i<9;i++) fulfill(all,i%3,clock+1020000+i*20000);
  expect(achievements.slice(0,17).every((_,i)=>earnedAward(all,i)),"not all original achievements earned after full collection");
  equal(finish(decode(JSON.stringify(all),clock+1200000),clock+1200000).awards,[]);
});

test("Six project gates and permanent effects",()=>{
  for(const key of projects) {
    const s=fresh();
    s.coins=25000;
    const [,price,,required,prereq]=items[key];
    photos(s,required-1);
    if(prereq) for(const key of ["brush","tray"]) action(s,"buy",{key});
    unchanged(s,()=>action(s,"buy",{key}));
    photos(s,required);
    s.coins=price-1;
    unchanged(s,()=>action(s,"buy",{key}));
    s.coins=price;
    expect(action(s,"buy",{key}));
    equal(s.coins,0);
    unchanged(s,()=>action(s,"buy",{key}));
    equal(decode(JSON.stringify(s),clock),s);
  }
  const s=storyCafe(1),now=clock+200000;
  photos(s,100);
  s.coins=10000;
  for(const key of ["brush","tray",...projects]) expect(action(s,"buy",{key},now));
  action(s,"journal",{a:1,b:2},now);
  moveHome(s,1,null,now);
  expect(!byId(s,s.journal[0][0]));
  for(const card of s.cards) action(s,"rail",{id:card.id},now);
  equal(s.rail.length,3);
  action(s,"kit",{},now);
  expect(s.cats.every(c=>!missingCare(c)));
  unchanged(s,()=>action(s,"kit",{},now));
  action(s,"sky",{key:"golden"},now);
  equal(s.sky,"golden");
  expect(cafe(s).includes("url(#sky)"));
  equal(decode(JSON.stringify(s),now),s);
});
test("Cosmetics shortcut exposes only owned controls and preserves saved choices",()=>{
  const s=fresh();
  equal(cosmeticOptions(s),{decorations:[],skies:["day"],accessories:[],ball:false,rail:false});
  unchanged(s,()=>action(s,"decorate",{key:"rug"}));
  unchanged(s,()=>action(s,"decorate",{key:"blanket"}));
  unchanged(s,()=>action(s,"sky",{key:"night"}));
  unchanged(s,()=>action(s,"ball"));
  photos(s,100);
  s.coins=25000;
  for(const key of ["rug","plant","cozy","golden","night","ball","rail"]) expect(action(s,"buy",{key}));
  equal(cosmeticOptions(s),{decorations:["rug","plant","cozy","blanket"],skies:["day","golden","night"],accessories:[],ball:true,rail:true});
  const coins=s.coins,owned=[...s.owned];
  for(const key of ["rug","plant","cozy","blanket"]) {
    const before=s.active.includes(key);
    expect(action(s,"decorate",{key}));
    equal(s.active.includes(key),!before);
    expect(action(s,"decorate",{key}));
    equal(s.active.includes(key),before);
  }
  expect(action(s,"decorate",{key:"rug"}));
  expect(action(s,"decorate",{key:"blanket"}));
  expect(action(s,"sky",{key:"day"}));
  expect(action(s,"sky",{key:"golden"}));
  expect(action(s,"ball"));
  unchanged(s,()=>action(s,"ballColor",{id:1}));
  equal([s.coins,s.owned],[coins,owned]);
  const reloaded=decode(JSON.stringify(s),clock);
  equal(reloaded,s);
  equal([reloaded.active.includes("rug"),reloaded.active.includes("blanket"),reloaded.sky,reloaded.ballOut],[false,true,"golden",false]);
  equal(cosmeticOptions(reloaded),cosmeticOptions(s));
});
test("Tapping a café toy starts local play, ignores double taps and leaves the save alone",()=>{
  const s=fresh(),room=new RoomActivity(()=>.33);
  for(const toy of ["yarn","spoon"])room.tapToy(s,clock,toy);
  expect(!room.run);
  s.owned.push("ball","regulars");s.ballOut=true;
  const before=JSON.stringify(s);
  for(const toy of ["yarn","spoon","yarn"]){
    room.tapToy(s,clock,toy);
    const run=room.run;
    expect(run&&run.passes.length);
    equal(!!run.spoon,toy==="spoon");
    room.tapToy(s,clock,"spoon");expect(room.run===run);
    room.frame(s,clock,run.duration);
    expect(!room.run);
  }
  equal(JSON.stringify(s),before);
});
test("A lone awake adult can knock down a spoon without waking another cat",()=>{
  const s=fresh(),room=new RoomActivity(()=>.33);
  s.owned.push("regulars");
  room.actions.set(1,{type:"sleep",until:30000});
  room.tapToy(s,clock,"spoon");
  equal(room.run.id,2);equal(room.run.passes,[]);
  room.frame(s,clock,spoonLand);
  expect(room.run.spoon.y>300);
  room.frame(s,clock,2000);
  expect(!room.run);equal(room.actions.get(1).type,"sleep");
  room.beginCare(2,["food"],clock);
  expect(room.tapToy(s,clock,"spoon"));expect(!room.run);
});
test("Reduced motion uses a stationary paw gesture for both café toys",()=>{
  const s=fresh(),room=new RoomActivity(()=>.33);
  s.owned.push("regulars","ball");s.ballOut=s.reduced=true;
  for(const toy of ["spoon","yarn"]){
    room.tapToy(s,clock,toy);expect(room.run.reduced);
    room.frame(s,clock,700);expect(!room.run);
    equal(room.ball,ballHome);
  }
});
test("Yarn ball, braking, repeat taps and color rewards",()=>{
  const s=fresh(),room=new RoomActivity(()=>.5);
  expect(!s.ballOut);
  s.coins=60;
  action(s,"buy",{key:"ball"});
  expect(s.ballOut);
  room.play(s.cats,clock,true);
  expect(!room.play(s.cats,clock,true));
  room.frame(s,clock,649);
  equal(room.ball,ballHome);
  room.frame(s,clock,251);
  const x=room.ball[0];
  expect(x!==ballHome[0]);
  room.frame(s,clock,250);
  const y=room.ball[0];
  room.frame(s,clock,250);
  expect(Math.abs(y-x)>Math.abs(room.ball[0]-y));
  action(s,"ball");
  room.frame(s,clock,1);
  expect(!room.run);
  for(const [n,colors] of [[5,2],[15,3],[30,4]]) {
    const t=storyCafe(n);
    equal(availableColors(t),colors);
    action(t,"buy",{key:"ball"});
    expect(action(t,"ballColor",{id:colors-1}));
    equal(decode(JSON.stringify(t),clock+3000000).ballColor,colors-1);
  }
});
test("Zoomies, skipped play, startle and cooldown",()=>{
  const s=bigCafe();
  for(const id of [3,4,5]) byId(s,id).adultAt=clock+30000;
  const room=new RoomActivity(()=>0);
  room.schedule(s.cats.slice(2,5));
  room.frame(s,clock+3000,3000);
  expect([3,4,5].includes(room.run.id));
  equal([...room.actions.values()].filter(a=>a.type==="startled").length,1);
  room.frame(s,clock+6000,3000);
  room.schedule(s.cats.slice(2,5));
  room.frame(s,clock+9000,3000);
  expect(!room.run);
  const skipped=new RoomActivity(()=>.99);
  skipped.schedule(s.cats.slice(2,5));
  skipped.frame(s,clock+7000,7000);
  expect(!skipped.run);
  const late=new RoomActivity(()=>0);
  late.schedule(s.cats.slice(2,5));
  late.frame(s,clock+29000,3000);
  expect(!late.run);
});
test("Spoon players hold their ground through all four taps and return home once",()=>{
  const s=bigCafe(3),room=new RoomActivity(()=>.33);
  s.owned.push("regulars");room.arrange(roomCats(s),true);
  room.tapToy(s,clock,"spoon");
  const {passes,spoon,duration}=room.run;
  equal(passes.length,4);
  const at=t=>room.frame(s,clock+t,t-room.time);
  for(let t=passes[0].at-200;t<=passes.at(-1).at+400;t+=25){
    at(t);
    for(const p of spoon.positions)equal(room.position(byId(s,p.id),clock+t),p.spot);
    const tap=passes.find(p=>p.at===t);
    if(tap)equal([spoon.x,spoon.y],[tap.from[0]*9.6,tap.from[1]*5.7]);
  }
  at(duration);
  for(const p of spoon.positions)equal(room.position(byId(s,p.id),clock+duration),home(byId(s,p.id),clock+duration,true));
});
test("A yarn pass goes to the receiver’s side of the room",()=>{
  const s=fresh();
  for(const x of [36,64]){
    const room=new RoomActivity(()=>.5);
    room.ball=[x,115];
    room.play(s.cats,clock,true);
    const [first,second]=room.run.passes;
    equal(first.id,x<50?1:2);
    expect(Math.abs(second.start[0]-second.from[0])<9);
    expect(Math.abs(second.start[1]-second.from[1])<=10);
  }
});
test("A kitten knocks down a teaspoon and watches two cats pass it under the table",()=>{
  const s=bigCafe(4),room=new RoomActivity(()=>0);
  action(s,"buy",{key:"regulars"});
  action(s,"buy",{key:"ball"});
  const kitten=birthOf(s).babies[0].cat;
  expect(cafe(s).includes('id="teaspoon"'));
  room.arrange(roomCats(s),true);
  room.schedule([kitten]);
  room.frame(s,clock+3000,3000);
  const run=room.run;
  equal(run.id,kitten.id);
  equal(run.passes.map(p=>p.id),[1,2,1,2]);
  const advance=ms=>room.frame(s,clock+3000+ms,ms-(room.time-run.at));
  advance(spoonTap);
  const seated=room.position(kitten,clock+3000+spoonTap);
  equal([run.spoon.x,run.spoon.y],spoonHome(1));
  advance(spoonLand);
  expect(run.spoon.y>300);
  for(const pass of run.passes) {
    advance(pass.at);
    equal(room.swat(pass.id),pass);
    equal(room.position(kitten,clock+3000+pass.at),seated);
    equal(room.busy(pass.id,clock+3000+pass.at),"play");
    equal(room.busy(kitten.id,clock+3000+pass.at),"play");
    expect(!room.play(s.cats,clock,true));
  }
  equal(room.ball,ballHome);
  advance(run.duration);
  expect(!room.run);
  for(const c of s.cats) equal(room.busy(c.id,clock+10000),"");
});
test("Concurrent manual feeding uses distinct destinations and preserves per-cat locks",()=>{
  const s=newGame(clock),room=new RoomActivity();
  expect(room.perform(s,{type:"care",id:1,key:"food"},clock));
  expect(room.perform(s,{type:"care",id:2,key:"food"},clock+100));
  const first=room.carePhase(1,clock+100),second=room.carePhase(2,clock+100);
  expect(first.target && second.target);
  expect(first.target.join()!==second.target.join());
  expect(s.cats.every(c=>c.food));
  expect(!room.beginCare(2,["love"],clock+100,true));
  equal(room.busy(1,clock+2000),"");
  equal(room.busy(2,clock+2000),"food");
  expect(room.beginCare(3,["food"],clock+2000,false,false,null,1));
  equal(room.carePhase(3,clock+2000).mealSlot,0);
});
test("Teaspoon play requires guests, two available cats and full motion",()=>{
  const s=bigCafe(2),room=new RoomActivity(()=>0);
  const kitten=birthOf(s).babies[0].cat;
  expect(!cafe(s).includes('id="teaspoon"'));
  expect(!room.playWithSpoon(s.cats,kitten,clock,0));
  action(s,"buy",{key:"regulars"});
  room.beginCare(1,["food"],clock);
  expect(!room.playWithSpoon(s.cats,kitten,clock,1));
  s.reduced=true;
  room.schedule([kitten]);
  room.frame(s,clock+3000,3000);
  expect(!room.run);
  s.reduced=false;
  expect(room.playWithSpoon(s.cats,kitten,clock+3000,1));
  room.release(2);
  expect(!room.run);
  equal(room.busy(kitten.id,clock+3000),"");
});
test("Cozy Corner keeps its own front-row spot and releases the sleeper when hidden",()=>{
  for(const n of [2,15]){
    const s=bigCafe(n),room=new RoomActivity(()=>.6);
    photos(s,80);
    if(n===15)for(const key of regularUpgrades)expect(action(s,"buy",{key}));
    expect(action(s,"buy",{key:"cozy"}));
    room.arrange(s.cats,!!regularCount(s));
    room.nextQuiet=room.nextSocial=room.nextMoment=Infinity;
    room.nextSleep=0;
    room.frame(s,clock,0);
    const [id,a]=[...room.actions].find(([,a])=>a.seat===2);
    const c=byId(s,id),other=s.cats.find(cat=>cat!==c);
    equal(a.type,"sleep");
    expect(!room.sit(other,1,2,true));
    equal(room.position(c,clock),home(c,clock,room.compact));
    room.frame(s,clock+900,900);
    equal(room.position(c,clock+900),cozyCorner);
    expect(cozyCorner[0]<10 && cozyCorner[1]>=95);
    for(const cat of s.cats)expect(walkDistance(home(cat,clock,room.compact),cozyCorner)>18);
    expect(room.perform(s,{type:"decorate",key:"blanket"},clock+900));
    equal(room.position(c,clock+900),cozyCorner);
    expect(room.perform(s,{type:"decorate",key:"cozy"},clock+900));
    expect(!room.actions.has(id));
  }
});
test("Sleep schedule, resting poses and wake-up",()=>{
  const s=bigCafe(),room=new RoomActivity(()=>.6);
  room.frame(s,clock,40000);
  const asleep=[...room.actions].find(([,a])=>a.type==="sleep");
  expect(asleep);
  room.wake(byId(s,asleep[0]));
  expect(!room.actions.has(asleep[0]));
  for(let i=0;i<120;i++) room.frame(s,clock+i*1000,1000);
  expect([...room.actions.values()].filter(a=>a.type==="sleep").length<=5);
  expect(sleepingCat(119,"scarf").includes("#71d8b8"));
});
test("Interruptions leave game data intact",()=>{
  const s=bigCafe(),room=new RoomActivity(()=>0);
  const original=JSON.stringify(s);
  room.sit(s.cats[0],1,0);
  room.play(s.cats,clock,true);
  room.clear();
  expect(!room.run && !room.litter && !room.actions.size);
  equal(room.ball,ballHome);
  equal(JSON.stringify(s),original);
  s.reduced=true;
  room.schedule([s.cats[0]]);
  room.frame(s,clock,4000);
  expect(!room.run);
});
test("English labels, wishes and descriptions",()=>{
  const s=storyCafe(4);
  const text=[...fields.map(description),...Object.values(items).flat(),...achievements.flat(),...s.cards.map(c=>c.text)].join(" ");
  expect(!/[æøå]/i.test(text));
  expect(text.includes("Patched Tabby & White") && text.includes("Tortoiseshell"));
  expect(cafe(s).includes("BAKERY"));
});
test("Economy and ten-minute simulations",()=>{
  equal(Object.values(items).reduce((n,item)=>n+item[1],0),62859);
  equal(Array.from({length:9},(_,i)=>roomOffer({roomCount:i+1}).cost).reduce((a,b)=>a+b),3960);
  equal(9*standardPay+rewards.reduce((a,b)=>a+b),170);
  const runs=paceTrials();
  equal(runs[0].adoptions,30);
  expect(runs[1].adoptions>runs[0].adoptions && runs[2].adoptions>runs[0].adoptions);
});
test("All nine expansions, prices and repeated clicks",()=>{
  const s=fresh();
  s.coins=25000;
  equal(capacity(s),15);
  photos(s,16);
  unchanged(s,()=>action(s,"buy",{key:"room",room:2}));
  action(s,"buy",{key:"bench"});
  equal(capacity(s),15);
  for(let room=2;room<=10;room++) {
    const offer=roomOffer(s);
    equal([offer.room,offer.cost,offer.photos],[room,300+(room-2)*35,20+(room-2)*5]);
    photos(s,offer.photos-1);
    unchanged(s,()=>action(s,"buy",{key:"room",room}));
    photos(s,offer.photos);
    s.coins=offer.cost-1;
    unchanged(s,()=>action(s,"buy",{key:"room",room}));
    s.coins=offer.cost;
    expect(action(s,"buy",{key:"room",room}));
    equal([s.coins,capacity(s),s.cats.length],[0,room*15,2]);
    unchanged(s,()=>action(s,"buy",{key:"room",room}));
    s.coins=25000;
  }
  unchanged(s,()=>action(s,"buy",{key:"room",room:11}));
});
test("Whole and split litters at capacity",()=>{
  for(const n of [15,147,148,149,150]) {
    const s=bigCafe(n);
    action(s,"buy",{key:"basket"});
    feedPair(s);
    const result=action(s,"breed",{a:1,b:2,n:3});
    equal(result?.babies.length||0,Math.min(3,150-n));
    if(n===15) equal(result.babies.map(b=>roomOf(b.cat)),[2,2,2]);
    if(n===150) {
      unchanged(s,()=>purchaseCat(s,"Mist"));
      expect(!s.cats[1].restUntil && s.cats[1].love);
      moveHome(s,4);
      expect(action(s,"breed",{a:1,b:2,n:3}));
    }
  }
  const s=bigCafe();
  action(s,"buy",{key:"basket"});
  for(const id of [3,18,33]) moveHome(s,id);
  action(s,"room",{room:3});
  equal(birthOf(s,1,2,()=>.5,3).babies.map(b=>b.cat.seat),[32,2,17]);
});
test("Moving cats, stable seats and invalid saves",()=>{
  const s=bigCafe(135);
  action(s,"move",{id:1,room:10});
  equal(byId(s,1).seat,135);
  equal(byId(s,2).seat,1);
  equal(decode(JSON.stringify(s),clock),s);
  for(const mutate of [s=>s.currentRoom=11,s=>s.roomCount=0,s=>s.cats[0].seat=1,s=>s.owned=[],s=>s.cats[1].seat=150]) {
    const copy=structuredClone(s);
    mutate(copy);
    equal(decode(JSON.stringify(copy),clock),null);
  }
  const cafe=bigCafe();
  cafe.cats.push({...cafe.cats[0],id:151,seat:150});
  equal(decode(JSON.stringify(cafe),clock),null);
  moveHome(s,1);
  equal(byId(s,2).seat,1);
});
test("Bulk room moves use distinct seats and preserve cat data",()=>{
  const s=bigCafe(137);
  const ids=[1,17,136,35];
  const before=structuredClone(s.cats);
  expect(action(s,"lockCat",{id:17}));
  before.find(c=>c.id===17).locked=true;
  const plan=roomMovePlan(s,ids,10);
  equal(plan.moving.map(c=>c.id),[1,17,35]);
  equal(plan.seats.slice(0,3),[137,138,139]);
  expect(action(s,"moveCats",{ids,room:10}));
  equal(s.currentRoom,10);
  equal(ids.map(id=>byId(s,id).seat),[137,138,135,139]);
  equal(s.cats.map(c=>({...c,seat:undefined})),before.map(c=>({...c,seat:undefined})));
  equal(s.cats.filter(c=>!ids.includes(c.id)),before.filter(c=>!ids.includes(c.id)));
  equal(decode(JSON.stringify(s),clock),s);
});
test("Bulk moves are atomic and validate capacity and selection",()=>{
  const s=bigCafe(148);
  for(const [ids,room] of [[[1,2,3],10],[[1],1],[[1],0],[[1],11],[[1],2.5],
      [[1,1],10],[[1,999],10],[[],10],[null,10],[[1,136],1]]) {
    unchanged(s,()=>action(s,"moveCats",{ids,room}));
  }
  expect(action(s,"moveCats",{ids:[1,2,136],room:10}));
  equal(roomCats(s,10).length,15);
  unchanged(s,()=>action(s,"moveCats",{ids:[3],room:10}));
  unchanged(s,()=>action(s,"moveCats",{ids:[1,2,136],room:10}));
  equal(decode(JSON.stringify(s),clock),s);
});
test("Cross-room breeding, guest match and café care",()=>{
  const s=bigCafe(135);
  action(s,"move",{id:2,room:10});
  action(s,"room",{room:1});
  purchaseCat(s,"Miso");
  for(const key of ["brush","tray","kit"]) action(s,"buy",{key});
  action(s,"kit");
  const baby=action(s,"breed",{a:1,b:2}).babies[0].cat;
  equal(roomOf(baby),10);
  expect(offers(s,baby).length);
  expect(adult(baby,clock+60000));
  expect(moveHome(s,baby.id,0));
  equal(s.currentRoom,1);
});
test("150 cats, exact target counts and care tie-break",()=>{
  const s=bigCafe();
  equal(s.cats.filter(c=>c.sex==="male").length,75);
  for(const a of s.cats.slice(0,5)) for(const b of s.cats.slice(6,11)) {
    if(a.sex===b.sex) continue;
    for(const id of fields) equal(targetCount(a.g,b.g,id).count,odds(a.g,b.g)[id]);
  }
  for(const id of [15,48,66,79,119]) {
    const pair=bestPair(s.cats,id,null,clock);
    expect(pair.a.sex!==pair.b.sex);
    equal(pair.count,odds(pair.a.g,pair.b.g)[id]);
  }
  const t=newGame(clock,1); // Both males carry Pp, so all four pairs tie on marbling odds.
  purchaseCat(t,"Miso");purchaseCat(t,"Cinnamon","female");
  t.cats[2].g=[...t.cats[0].g];
  t.cats[3].g=[...t.cats[1].g];
  equal(bestPair(t.cats,13,null,clock).a.id,1);
  feedPair(t,3,4);
  equal(bestPair(t.cats,13,null,clock).a.id,3);
});
test("Fifteen visible cats across repeated room switches",()=>{
  const s=bigCafe();
  for(let i=0;i<50;i++) {
    action(s,"room",{room:1+i%10});
    equal(roomCats(s).length,15);
    expect(roomCats(s).every(c=>roomOf(c)===s.currentRoom));
  }
});
test("Ten different furniture combinations",()=>{
  equal(new Set(rooms.map(r=>[r.left[0],r.right[0]].sort().join("/"))).size,10);
  equal(new Set(rooms.map((r,i)=>roomArt(i+1))).size,10);
  const s=bigCafe();
  equal(new Set(rooms.map((r,i)=>cafe({...s,currentRoom:i+1}))).size,10);
});
test("Furniture reservations and growth on a seat",()=>{
  const s=bigCafe(),room=new RoomActivity(()=>.5);
  const [a,b]=s.cats;
  a.adultAt=clock+30000;
  for(let i=1;i<=10;i++) {
    room.clear();room.room=i;
    expect(room.sit(a,i,0,false,true));
    expect(!room.sit(b,i,0));
    const first=room.position(a,clock);
    expect(room.position(a,clock+30000)[1]<first[1]);
    room.release(a.id);
    expect(room.sit(b,i,0,true,true));
    expect(room.sit(a,i,1));
  }
});
test("All furnished rooms at capacity",()=>{
  const s=bigCafe();
  photos(s,120);
  for(const key of Object.keys(items)) action(s,"buy",{key});
  for(const reduced of [false,true]) for(let i=1;i<=10;i++) {
    s.currentRoom=i;s.reduced=reduced;
    expect(cafe(s).includes(furniture(i)));
    equal(capacity(s),150);
    equal(roomCats(s).length,15);
  }
});
function searchOptions() {return {room:0,age:"",sex:"",query:"",genes:variants.map(()=>[])};}
test("AND across loci and OR within a locus",()=>{
  const s=bigCafe(),f=searchOptions();
  f.sex="female";f.age="adult";f.genes[0]=["Bb","bb"];f.genes[1]=["dd"];
  s.cats[3].g=genes("Bb dd aa Ll Ss Oo Pp Cc");
  s.cats[5].g=genes("bb dd aa Ll Ss Oo Pp Cc");
  equal(filterCats(s,f,clock).map(c=>c.id),[4,6]);
  f.genes=variants.map(()=>[]);
  equal(filterCats(s,f,clock).length,75);
  for(let i=0;i<8;i++) for(const pair of variants[i]) {
    f.genes[i]=[pair];
    expect(filterCats(s,f,clock).every(c=>c.g[i]===pair));
    f.genes[i]=[];
  }
});
test("Hidden B alleles with hints off",()=>{
  const s=fresh(),f=searchOptions();
  s.hints=false;
  purchaseCat(s,"Saffron","female");purchaseCat(s,"Saffron","female");
  s.cats[3].g[0]="bb";
  s.cats[2].g=["BB",...s.cats[3].g.slice(1)];
  equal(field(s.cats[2].g),field(s.cats[3].g));
  f.genes[0]=["bb"];f.genes[5]=["OO"];
  equal(filterCats(s,f,clock).map(c=>c.id),[4]);
});
test("Thirteen matches across ten rooms",()=>{
  const s=bigCafe(),f=searchOptions();
  for(const c of s.cats) c.g[5]=c.id%12===0 || c.id===150?"Oo":"oo";
  f.genes[5]=["Oo"];
  const list=filterCats(s,f,clock);
  equal([list.slice(0,12).length,list.slice(12).length,list.at(-1).id],[12,1,150]);
  f.query="missing";
  equal(filterCats(s,f,clock).length,0);
  equal(filterCats(s,searchOptions(),clock).length,150);
});
test("Rest at 19,999 and 20,000 ms in both orders",()=>{
  for(const n of [1,2,3]) for(const [a,b] of [[1,2],[2,1]]) {
    const s=fresh();s.coins=1000;photos(s,24);action(s,"buy",{key:"basket"});
    equal(birthOf(s,a,b,()=>.5,n).babies.length,n);
    for(const c of s.cats.slice(2)) moveHome(s,c.id);
    feedPair(s);
    const draw=()=>{throw Error("Unexpected draw")};
    unchanged(s,()=>action(s,"breed",{a,b},clock+19999,draw));
    equal(byId(s,2).restUntil,clock+20000);
    equal(action(s,"breed",{a,b,n},clock+20000).babies.length,n);
  }
});
test("Rest follows the mother across rooms and partners",()=>{
  const s=bigCafe(4);
  action(s,"buy",{key:"journal"});
  action(s,"journal",{a:1,b:2});
  const c=birthOf(s).babies[0].cat;
  action(s,"move",{id:2,room:10});
  moveHome(s,c.id);
  feedPair(s,3,2);
  unchanged(s,()=>action(s,"breed",{a:3,b:2}));
  expect(birthOf(s,1,4));
  equal(byId(s,2).restUntil,clock+20000);
  equal(s.journal[0],[1,2]);
});
test("Rest countdown and saved care without hints",()=>{
  const s=fresh();
  action(s,"hints");
  birthOf(s);
  feedPair(s);
  const raw=JSON.stringify(s),loaded=decode(raw,clock+6000);
  equal(restSeconds(byId(loaded,2),clock+6000),14);
  equal(restSeconds(byId(loaded,2),clock+20000),0);
  equal(loaded.born,1);
  expect(loaded.cats[1].food && loaded.cats[1].love);
  for(const value of [-1,1.2,clock+20001]) {
    s.cats[1].restUntil=value;
    equal(decode(JSON.stringify(s),clock),null);
  }
});

test("Album purchases preserve genes, cost coins and survive save reload",()=>{
  const s=fresh(),id=s.starterFields[0],photo=s.album[id];
  unchanged(s,()=>action(s,"buyAlbum",{id,sex:"female"}));
  s.coins=10000;
  const cost=albumOffer(s,id).cost;
  expect(action(s,"buyAlbum",{id,sex:"female"}));
  equal(s.coins,10000-cost);
  equal(s.cats.at(-1).g,s.cats.at(-1).sex==="female" && ["O-","o-"].includes(photo.g[5])?
    [...photo.g.slice(0,5),photo.g[5][0].repeat(2),...photo.g.slice(6)]:photo.g);
  equal(s.cats.at(-1).sex,"female");
  expect(adult(s.cats.at(-1),clock));
  equal(s.born,0);
  expect(decode(JSON.stringify(s),clock));
  photo.depth=3;
  expect(albumOffer(s,id).cost>cost);
  unchanged(s,()=>action(s,"buyAlbum",{id:-1,sex:"male"}));
  unchanged(s,()=>action(s,"buyAlbum",{id,sex:"invalid"}));
  while(free(s)) expect(action(s,"buyAlbum",{id,sex:"male"}));
  unchanged(s,()=>action(s,"buyAlbum",{id,sex:"male"}));
});
test("Protected cats cannot be adopted until unlocked",()=>{
  const s=fresh();
  purchaseCat(s,"Miso","male");
  expect(action(s,"lockCat",{id:3}));
  expect(byId(s,3).locked);
  unchanged(s,()=>moveHome(s,3));
  unchanged(s,()=>moveHome(s,3,0));
  const loaded=decode(JSON.stringify(s),clock);
  expect(loaded && byId(loaded,3).locked);
  expect(action(s,"lockCat",{id:3}));
  expect(moveHome(s,3));
});
test("Legacy seat migration preserves all rooms and runs only once",()=>{
  const s=bigCafe(100);
  s.version=5;delete s.specialCats;
  delete s.roomSize;
  const loaded=decode(JSON.stringify(s),clock);
  equal(loaded.cats.map(roomOf),s.cats.map(c=>Math.floor(c.seat/10)+1));
  equal(loaded.cats.at(-1).seat,144);
  equal(decode(JSON.stringify(loaded),clock),loaded);
  s.cats.at(-1).seat=100;
  equal(decode(JSON.stringify(s),clock),null);
});
test("Guests care for local cats first and leave hand-feeding available",()=>{
  const s=bigCafe(3);
  unchanged(s,()=>action(s,"visit"));
  action(s,"buy",{key:"regulars"});
  action(s,"move",{id:3,room:2});
  const result=action(s,"visit");
  equal([result.visit.cat.id,s.food,s.love],[3,1,1]);
  const c=birthOf(s).babies[0].cat;
  equal(c.adultAt,clock+60000);
  equal(action(s,"visit").visit.cat.id,c.id);
  equal(c.adultAt,clock+60000);
  const count=s.food;
  expect(action(s,"care",{id:c.id,key:"food"},clock+5000));
  equal([c.adultAt,s.food],[clock+30000,count]);
  unchanged(s,()=>action(s,"care",{id:c.id,key:"food"},clock+10000));
  equal(decode(JSON.stringify(s),clock+10000),s);
  expect(action(s,"visit").visit.cat.id===1);
  expect(action(s,"visit").visit.cat.id===2);
  unchanged(s,()=>action(s,"visit"));
});
test("Feeding a kitten once shortens growth but bulk care does not",()=>{
  for(const ms of [1000,45000]) {
    const s=bigCafe(2);
    const c=birthOf(s).babies[0].cat;
    for(const key of ["brush","tray","kit"]) action(s,"buy",{key});
    action(s,"kit");
    expect(!adult(c,clock+59999) && adult(c,clock+60000));
    expect(action(s,"care",{id:c.id,key:"food"},clock+ms));
    equal(c.adultAt,clock+Math.max(30000,ms));
    expect(decode(JSON.stringify(s),clock+ms));
  }
});
test("Guest payments reward rare coats even after parents leave",()=>{
  const s=carriers(),now=clock+80000;
  const distribution=odds(s.cats[5].g,s.cats[4].g);
  const possible=fields.filter(id=>distribution[id]>0 && wishMatches(id,s.guests[0].requests[0]));
  const commonId=possible.reduce((best,id)=>distribution[id]>distribution[best]?id:best,possible[0]);
  const rareId=possible.reduce((best,id)=>distribution[id]<distribution[best]?id:best,possible[0]);
  const commonSex=()=>parts(commonId)[0]===4 || parts(commonId)[0]===5?0:.75;
  const rareSex=()=>parts(rareId)[0]===4 || parts(rareId)[0]===5?0:.75;
  const common=birthOf(s,5,6,drawFor(commonId),1,now,commonSex).babies[0].cat;
  const rare=birthOf(s,5,6,drawFor(rareId),1,now+20000,rareSex).babies[0].cat;
  expect(guestPay(rare,0)>guestPay(common,0),JSON.stringify({commonId,rareId,common:guestPay(common,0),rare:guestPay(rare,0),commonG:common.g,rareG:rare.g,commonParents:common.parents,rareParents:rare.parents}));
  const pay=guestPay(rare,0);
  expect(moveHome(s,5,null,now+20000));
  const before=s.coins;
  expect(moveHome(s,rare.id,0,now+20000));
  equal(s.coins,before+pay);
  expect(decode(JSON.stringify(s),now+20000));
});
test("Yarn passes reach distinct awake cats and land without changing care",()=>{
  const s=bigCafe(15),room=new RoomActivity(()=>.6);
  action(s,"buy",{key:"ball"});
  room.arrange(s.cats);
  room.actions.set(1,{type:"sleep",start:0,until:30000});
  const original=JSON.stringify(s);
  room.play(s.cats,clock,true);
  const passes=room.run.passes;
  expect(passes.length>=3 && !passes.some(p=>p.id===1));
  equal(new Set(passes.map(p=>p.id)).size,passes.length);
  for(const p of passes) {
    room.frame(s,clock,p.at-room.time);
    equal(room.ball,p.from);
    equal(room.swat(p.id),p);
    room.frame(s,clock,200);
    expect(room.ballLift>0);
    expect(room.ball[1]>=Math.min(p.from[1],p.to[1])&&room.ball[1]<=Math.max(p.from[1],p.to[1]));
  }
  room.frame(s,clock,2000);
  equal(room.ball,passes.at(-1).to);
  equal(room.ballLift,0);
  expect(!room.run);
  equal(JSON.stringify(s),original);
  room.play(s.cats,clock,true,false,null,true);
  room.frame(s,clock,700);
  equal(room.ball,passes.at(-1).to);
});
test("All seats are distinct and the window shifts independently of furniture",()=>{
  const s=bigCafe(),room=new RoomActivity();
  for(let i=1;i<=10;i++) {
    const cats=roomCats(s,i);
    room.arrange(cats);
    equal(new Set(cats.map(c=>room.position(c,clock).join())).size,15);
    expect(!room.sit(cats[0],i,0));
  }
  equal(new Set(rooms.map((_,i)=>harbor(60,"day",i+1))).size,10);
});
test("Care locks are per cat and survive scene changes",()=>{
  const s=fresh(),room=new RoomActivity();
  expect(room.perform(s,{type:"care",id:1,key:"food"},clock));
  equal(room.busy(1,clock),"food");
  expect(!room.beginCare(1,["love"],clock,true));
  unchanged(s,()=>room.perform(s,{type:"care",id:1,key:"love"},clock+1999));
  expect(room.beginCare(2,["love"],clock,true));
  expect(room.perform(s,{type:"care",key:"love",id:2},clock,true));
  room.clear();
  room.syncCare(s,clock+1000);
  equal(room.actions.get(1).type,"food");
  equal(room.actions.get(2).type,"love");
  room.finishPet(2,clock+1000);
  equal(room.busy(1,clock+1999),"food");
  equal(room.busy(1,clock+2000),"");
  equal(room.busy(2,clock+2249),"love");
  equal(room.busy(2,clock+2250),"");
  expect(room.beginCare(1,["love"],clock+2000,true));
  expect(!room.beginCare(1,["food"],clock+2001));
  room.finishPet(1,clock+2300);
  expect(!room.beginCare(1,["love"],clock+3549,true));
  expect(room.beginCare(1,["love"],clock+3550,true));
});
test("Guests skip busy cats and pet before feeding",()=>{
  const s=bigCafe(3),room=new RoomActivity();
  action(s,"buy",{key:"regulars"});
  expect(room.beginCare(1,["love"],clock,true));
  expect(room.perform(s,{type:"visit"},clock).visit.cat.id===2);
  equal(room.busy(2,clock),"love");
  equal(room.busy(2,clock+1249),"love");
  room.clear();
  room.syncCare(s,clock+1250);
  equal(room.actions.get(2).type,"food");
  equal(room.busy(2,clock+3249),"food");
  equal(room.busy(2,clock+3250),"");
  expect(room.perform(s,{type:"visit"},clock+100).visit.cat.id===3);
  unchanged(s,()=>room.perform(s,{type:"visit"},clock+101));
  room.finishPet(1,clock+200);
  expect(room.perform(s,{type:"visit"},clock+1450).visit.cat.id===1);
});
test("Guest upgrades unlock in order and survive a save round trip",()=>{
  const s=bigCafe(5);
  unchanged(s,()=>action(s,"buy",{key:"regulars2"}));
  for(const [slot,key] of regularUpgrades.entries()) {
    expect(action(s,"buy",{key}));
    equal(regulars(s),activeGuests(s).slice(0,slot+1));
    equal(decode(JSON.stringify(s),clock),s);
    unchanged(s,()=>action(s,"buy",{key}));
  }
  const room=new RoomActivity();
  room.nextSocial=room.nextMoment=Infinity; // Isolate care from random greetings.
  unchanged(s,()=>room.perform(s,{type:"visit",slot:3},clock));
  for(let slot=0;slot<3;slot++) {
    const start=clock+(slot+1)*20000;
    const {visit}=room.perform(s,{type:"visit",slot},start);
    equal([visit.guest,visit.cat.id,s.food,s.love],[slot,slot+1,slot+1,slot+1]);
    const seat=guestSeats[3][slot],target=[seat/9.6,52];
    room.frame(s,start,0);
    equal(room.position(visit.cat,start),home(visit.cat,start,false));
    let previous=0;
    for(const ms of [540,1250,1520,2100]) {
      room.frame(s,start+ms,ms-previous);
      previous=ms;
      equal(room.position(visit.cat,start+ms),target);
      equal(room.actions.get(visit.cat.id).phase.guestX,seat);
    }
    room.frame(s,start+3250,1150);
    equal(room.position(visit.cat,start+3250),home(visit.cat,start+3250,false));
  }
});
test("Regulars take evenly staggered turns across coffee levels without catch-up bursts",()=>{
  for(const count of [1,2,3]) for(const level of [0,1,2]) {
    const s=fresh();
    s.owned.push(...regularUpgrades.slice(0,count),...["coffee1","coffee2"].slice(0,level));
    const tick=guestTimers(s,clock),period=[60000,30000,10000][level],seen=[];
    const serve=slot=>seen.push(slot);
    for(let i=1;i<=count*2;i++){
      const due=clock+Math.round(period*i/count);
      tick(due-1,serve);
      equal(seen.length,i-1);
      tick(due,serve);
      equal(seen.at(-1),(i-1)%count);
    }
    const resume=clock+period*10;
    tick(resume,()=>false);
    tick(resume+500,serve);
    tick(resume+1000,serve);
    equal(seen.length,count*2+1);
    equal(seen.at(-1),0);
  }
});
test("Food-only visits go to the right seat even after adding a regular",()=>{
  const s=bigCafe(12),room=new RoomActivity();
  for(const key of regularUpgrades.slice(0,2)) action(s,"buy",{key});
  action(s,"care",{id:1,key:"love"});
  const {visit}=room.perform(s,{type:"visit",slot:1},clock);
  expect(visit.fed&&!visit.petted);
  room.frame(s,clock+540,540);
  equal(room.position(visit.cat,clock+540),[550/9.6,52]);
  action(s,"buy",{key:"regulars3"});
  room.frame(s,clock+800,260);
  equal(room.position(visit.cat,clock+800),[480/9.6,52]);
});
test("Guests only perform missing care and respect reduced motion",()=>{
  const s=bigCafe(3),room=new RoomActivity();
  for(const key of regularUpgrades) action(s,"buy",{key});
  action(s,"care",{id:1,key:"food"});
  action(s,"care",{id:2,key:"love"});
  s.reduced=true;
  for(let slot=0;slot<3;slot++)room.perform(s,{type:"visit",slot},clock);
  room.frame(s,clock+600,600);
  equal(s.cats.map(c=>room.busy(c.id,clock+600)),["love","food","love"]);
  for(const cat of s.cats) equal(room.position(cat,clock+600),home(cat,clock,false));
  equal([s.food,s.love],[3,3]);
});
test("Rallies reserve every participant without blocking other cats",()=>{
  const s=bigCafe(10),room=new RoomActivity(()=>.6);
  action(s,"buy",{key:"ball"});
  action(s,"buy",{key:"regulars"});
  expect(room.perform(s,{type:"care",id:1,key:"food"},clock));
  expect(room.beginCare(2,["love"],clock,true));
  expect(!room.play(s.cats,clock,true,false,s.cats[0]));
  expect(room.play(s.cats,clock,true));
  const players=room.run.passes.map(p=>p.id);
  expect(!players.some(id=>id===1||id===2));
  for(const id of players) {
    equal(room.busy(id,clock),"play");
    unchanged(s,()=>room.perform(s,{type:"care",id,key:"food"},clock));
    expect(!room.beginCare(id,["love"],clock,true));
  }
  const guest=room.perform(s,{type:"visit"},clock).visit.cat;
  expect(!players.includes(guest.id) && guest.id!==1 && guest.id!==2);
  room.frame(s,clock+room.run.duration,room.run.duration);
  for(const id of players) equal(room.busy(id,clock+6000),"");
});
test("Bulk care and breeding cannot interrupt locked cats",()=>{
  const s=bigCafe(3),room=new RoomActivity();
  for(const key of ["brush","tray","kit"]) action(s,"buy",{key});
  const pair={a:1,b:2,n:1};
  expect(room.beginCare(1,["love"],clock,true));
  unchanged(s,()=>room.perform(s,{type:"pairCare",...pair},clock));
  unchanged(s,()=>room.perform(s,{type:"kit"},clock));
  room.finishPet(1,clock);
  expect(room.perform(s,{type:"pairCare",...pair},clock+1250));
  equal([room.busy(1,clock+1250),room.busy(2,clock+1250)],["food","food"]);
  unchanged(s,()=>room.perform(s,{type:"breed",...pair},clock+2000));
  expect(room.perform(s,{type:"kit"},clock+2000));
  equal(room.busy(3,clock+4000),"love");
  expect(room.perform(s,{type:"breed",...pair},clock+4500));
});
test("Café Care Kit availability matches bulk care across rooms",()=>{
  const s=bigCafe(17),room=new RoomActivity();
  expect(!room.kitReady(s,clock));
  unchanged(s,()=>room.perform(s,{type:"kit"},clock));
  for(const key of ["brush","tray","kit"]) expect(action(s,"buy",{key}));
  expect(items.kit[2].includes("Care for All"));
  expect(!cafe(s).includes('id="careTray"'));
  expect(!cafe(s).includes(bowl(true)));
  const other=s.cats.find(c=>roomOf(c)!==s.currentRoom);
  expect(other && missingCare(other));
  expect(room.kitReady(s,clock));
  expect(room.beginCare(other.id,["love"],clock,true));
  expect(!room.kitReady(s,clock));
  unchanged(s,()=>room.perform(s,{type:"kit"},clock));
  room.finishPet(other.id,clock);
  expect(!room.kitReady(s,clock+pettingMs-1));
  expect(room.kitReady(s,clock+pettingMs));
  expect(room.perform(s,{type:"kit"},clock+pettingMs));
  expect(s.cats.every(c=>!missingCare(c)));
  expect(!room.kitReady(s,clock+pettingMs));
  unchanged(s,()=>room.perform(s,{type:"kit"},clock+pettingMs));
});
test("All-lowercase and all-uppercase breeding achievements require every locus",()=>{
  const s=fresh();
  const kitten=(genotype)=>({cat:{g:genes(genotype),sex:"female",parents:[]}});
  finish(s,clock,[kitten("bb dd aa ll ss oo pp cc")]);
  expect(earnedAward(s,47) && !earnedAward(s,48));
  finish(s,clock+1,[kitten("BB DD AA LL SS OO PP CC")]);
  expect(earnedAward(s,47) && earnedAward(s,48));
  expect(s.bredGenes.includes("bb dd aa ll ss oo pp cc"));
  expect(s.bredGenes.includes("BB DD AA LL SS OO PP CC"));
});
test("A Full House requires a litter of exactly three kittens",()=>{
  const s=fresh();
  const kitten={cat:{g:genes("Bb Dd Aa Ll Ss Oo Pp Cc"),sex:"female",parents:[]}};
  finish(s,clock,[kitten,kitten]);
  expect(!earnedAward(s,49) && !s.bredGoals.includes("triple-litter"));
  finish(s,clock+1,[kitten,kitten,kitten]);
  expect(earnedAward(s,49) && s.bredGoals.includes("triple-litter"));
});
test("Expanded achievement IDs and progress match the original save format",()=>{
  const s=bigCafe(150);
  equal(achievements.length,82);
  equal(progress(s).length,achievements.length);
  equal(achievements[16][0],"Every Color in the Harbor");
  for(const id of ["27","28","29","30"]) expect(Object.hasOwn(s.awards,id));
  const stats=fresh();
  stats.born=500;
  stats.adopted=100;
  stats.food=500;
  stats.love=499;
  equal(progress(stats).slice(17,24),[[500,25],[500,100],[500,500],[499,100],[499,500],[100,25],[100,100]]);
  const first=finish(stats,clock);
  expect(first.awards.includes(17) && first.awards.includes(20) && !first.awards.includes(21));
  stats.love++;
  expect(finish(stats,clock+1).awards.includes(21));
  equal(finish(stats,clock+2).awards,[]);
});
test("Saved games backfill new goals once without changing original awards",()=>{
  const s=bigCafe(15);
  action(s,"lockCat",{id:1});
  s.awards=Object.fromEntries(Object.entries(s.awards).filter(([id])=>Number(id)<=17));
  const original=structuredClone(s.awards);
  const storage=storageFor(null);
  storage.setItem(cafeSaveKey,JSON.stringify(s));
  const loaded=loadGame(storage,clock+1000);
  expect(!loaded.damaged && !loaded.blocked);
  for(const [id,at] of Object.entries(original)) equal(loaded.state.awards[id],at);
  for(const id of ["27","28","29","38"]) equal(loaded.state.awards[id],clock+1000);
  expect(!Object.hasOwn(loaded.state.awards,"39"),"Shop cats must not unlock Blue Belle");
  equal(decode(storage.getItem(cafeSaveKey),clock+2000),loaded.state);
  equal(loadGame(storage,clock+2000).state,loaded.state);
  equal(backfillAchievements(loaded.state,clock+3000),[]);
});
test("New activity, project and collection achievements unlock permanently",()=>{
  const s=bigCafe(4);
  photos(s,120);
  s.coins=25000;
  for(const key of ["brush","tray","regulars","bow","scarf",...projects]) action(s,"buy",{key});
  const now=clock+80000;
  action(s,"wear",{id:1,key:"bow"},now);
  expect(action(s,"wear",{id:2,key:"scarf"},now).awards.includes(32));
  for(const [a,b] of [[1,2],[3,2],[3,4]]) action(s,"journal",{a,b},now);
  expect(earnedAward(s,33));
  const kitten=birthOf(s,1,2,()=>.5,1,now).babies[0].cat;
  expect(action(s,"care",{id:kitten.id,key:"food"},now+1000).awards.includes(36));
  expect(action(s,"buyAlbum",{id:s.starterFields[0],sex:"male"},now+1000).awards.includes(35));
  expect(action(s,"lockCat",{id:1},now+1000).awards.includes(37));
  action(s,"lockCat",{id:1},now+2000);
  action(s,"wear",{id:2,key:""},now+2000);
  action(s,"forget",{id:0},now+2000);
  for(const i of [30,31,32,33,35,36,37]) expect(earnedAward(s,i));
  equal(decode(JSON.stringify(s),now+2000),s);
});
test("Guest milestones and a full postcard rail earn their new achievements",()=>{
  const s=storyCafe(30);
  expect(earnedAward(s,24) && earnedAward(s,25));
  action(s,"buy",{key:"rail"},clock+3000000);
  for(const card of s.cards.slice(0,3)) action(s,"rail",{id:card.id},clock+3000000);
  expect(earnedAward(s,34));
  action(s,"rail",{id:s.rail[0]},clock+3000000);
  expect(earnedAward(s,34));
  equal(decode(JSON.stringify(s),clock+3000000),s);
});
test("The last achievement completes the medal and survives reload",()=>{
  const s=fresh();
  photos(s,499);
  // Previously earned goals remain earned even if their live criteria no longer hold.
  for(let i=0;i<achievements.length;i++) if(i!==75 && i!==16)s.awards[awardId(i)]=clock;
  equal(awardCount(s),achievements.length-2);
  expect(!allAchievementsEarned(s));
  const dad=genes("Bb Dd Aa Ll Ss O- Pp Cc");
  const mom=genes("Bb Dd Aa Ll Ss Oo Pp Cc");
  const tortiePoint=genes("Bb Dd Aa Ll Ss Oo Pp cc");
  const litter=Array.from({length:3},()=>({cat:{g:tortiePoint,sex:"female",parents:[{g:dad,sex:"male"},{g:mom,sex:"female"}]}}));
  s.specialCats.phoenix={name:"Nova",g:[...tortiePoint],sex:"female",at:clock,special:"phoenix"};
  const result=finish(s,clock+1,litter);
  equal(result.awards,[16,75]);
  expect(allAchievementsEarned(s));
  const loaded=decode(JSON.stringify(s),clock+2);
  expect(loaded && allAchievementsEarned(loaded));
  equal(awardCount(loaded),achievements.length);
  action(loaded,"lockCat",{id:1},clock+3);
  expect(allAchievementsEarned(loaded));
  loaded.awards["99"]=clock;
  equal(decode(JSON.stringify(loaded),clock+3),null);
});
test("Breeding candidates are alphabetical within each sex and omit kittens",()=>{
  const s=bigCafe(5);
  s.cats.forEach((c,i)=>c.name=["Zebra","zinnia","Alfie","Bella","Young"][i]);
  s.cats[4].adultAt=clock+1000;
  const before=s.cats.map(c=>c.id);
  const sorted=breedingCandidates(s,clock);
  equal(sorted.filter(c=>c.sex==="male").map(c=>c.name),["Alfie","Zebra"]);
  equal(sorted.filter(c=>c.sex==="female").map(c=>c.name),["Bella","zinnia"]);
  equal(s.cats.map(c=>c.id),before);
  expect(breedingCandidates(s,clock+1000).some(c=>c.name==="Young"));
});
function paceTrials() {
  const cases=[
    ["One mother · standard adoptions",1,1,false,false],
    ["Three mothers · guest requests",3,1,true,false],
    ["One mother · large basket",1,3,true,false],
    ["Three mothers · keep kittens",3,1,true,true]
  ];
  return cases.map(([name,mothers,n,orders,keep])=>{
    const s=carriers();
    const start=clock+80000;
    s.coins=2500;
    photos(s,24);
    for(const key of ["brush","tray","bench",...(n===3?["basket"]:[])]) action(s,"buy",{key},start);
    s.coins=0;
    const initialPhotos=total(s);
    let seed=12345;
    const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
    let waiting=0,earnings=0;
    const purchaseTimes={};
    for(let ms=0;ms<600000;ms+=5000) {
      const now=start+ms, mom=[6,2,4][ms/5000%mothers];
      if(!free(s) && keep) {
        const c=s.cats.find(c=>c.id>6);
        moveHome(s,c.id,null,now);
      }
      action(s,"pairCare",{a:5,b:mom},now);
      const result=action(s,"breed",{a:5,b:mom,n},now,random,random,random);
      if(!result) {waiting+=5;continue;}
      for(const {cat:c} of result.babies) {
        if(keep && free(s)>0) continue;
        const offer=orders?offers(s,c)[0]:null;
        moveHome(s,c.id,offer?.guest??null,now);
      }
      for(const k of projects) {
        if(!purchase(s,k).reason && action(s,"buy",{key:k},now)) {
          purchaseTimes[k]=ms/1000;
          earnings+=items[k][1];
        }
      }
    }
    return {name,coins:s.coins+earnings,photos:total(s)-initialPhotos,requests:s.cards.length,adoptions:s.adopted,waiting,purchaseTimes};
  });
}
test("Special coat rolls are weighted, cosmetic and never inherited",()=>{
  equal(specialVariants.length,20);
  equal(specialChanceTotal,168);
  equal(specialVariants.map(v=>v.weight),Array(2).fill([30,22,16,10,3,1,.5,.5,.5,.5]).flat());
  equal(rollSpecial(()=>0),"rainbow");
  equal(rollSpecial(()=>.01679),"phoenix");
  equal(rollSpecial(()=>.0168),null);
  expect(cat(0,"",true,"rainbow").includes("specialRainbow"));
  expect(sleepingCat(0,"","rainbow").includes("specialRainbow"));
  expect(sleepingCat(0,"","rainbow").includes("special-cat-art"));
  expect(!sleepingCat(0,"","rainbow").includes("sleeping-special-glow"));
  expect(!sleepingCat(0,"","rainbow").includes("M31 53Q23 19"));
  expect(cat(0,"",true,"rainbow").includes("special-cat-art"));
  expect(!cat(0).includes("special-cat-art"));
  expect(!sleepingCat(0).includes("special-cat-art"));
  for(const variant of specialVariants) {
    expect(specialOverlay(variant.id,true)!==specialOverlay(variant.id,false));
    expect(sleepingCat(0,"",variant.id).includes("special-cat-art"));
    expect(specialOverlay(variant.id).includes("special-ornament-"+variant.id));
    expect(specialOverlay(variant.id,true).includes("special-ornament-"+variant.id));
  }
  const s=fresh();
  feedPair(s);
  const dad=[...s.cats[0].g],mom=[...s.cats[1].g];
  let draws=0;
  const random=()=>++draws===16?0:.5;
  const result=action(s,"breed",{a:1,b:2,n:1},clock,random,()=>.75,()=>0);
  const kitten=result.babies[0].cat;
  equal(kitten.special,"rainbow");
  equal(kitten.g,inherit(dad,mom,"female",()=>.5));
  expect(s.specialCats.rainbow && earnedAward(s,50));
  const loaded=decode(JSON.stringify(s),clock+1);
  expect(loaded && loaded.specialCats.rainbow && loaded.cats.some(c=>c.special==="rainbow"));
  const plain=addCat(fresh(),"Plain",[...kitten.g],"female",3,"born",clock);
  expect(!plain.special);
  const old=fresh();
  old.version=5;
  const migrated=decode(JSON.stringify(old),clock+1);
  expect(migrated && migrated.version===6 && Object.keys(migrated.specialCats).length===0);
});
test("A special photo leaves the ordinary goal locked until a regular kitten is born",()=>{
  const s=carriers(),now=clock+80000,id=baseFieldCount+6;
  const count=total(s);
  expect(!s.album[id] && action(s,"target",{id},now));
  const shinyBirth=(coat,time)=>{
    feedPair(s,5,6,time);
    return action(s,"breed",{a:5,b:6,n:1},time,drawFor(coat),()=>.75,()=>0);
  };
  const first=shinyBirth(id,now);
  const kitten=first.babies[0].cat;
  equal(field(kitten.g),id);
  expect(first.babies[0].fresh && !first.matched && !s.album[id]);
  equal([total(s),s.target,s.specialCats.rainbow.name],[count+1,id,kitten.name]);
  equal(decode(JSON.stringify(s),now),s);
  expect(moveHome(s,kitten.id,0,now));
  equal(s.cards[0].special,"rainbow");
  equal(decode(JSON.stringify(s),now),s);
  const duplicate=shinyBirth(id+1,now+restMs);
  expect(!duplicate.babies[0].fresh && !s.album[id+1]);
  equal(total(s),count+1);
  equal(s.specialCats.rainbow.name,kitten.name);
  const plain=birthOf(s,5,6,drawFor(id),1,now+2*restMs);
  expect(plain.matched && plain.babies[0].fresh);
  equal([s.target,total(s),s.album[id].name],[null,count+2,plain.babies[0].cat.name]);
  expect(action(s,"target",{id},now+2*restMs));
  const repeat=shinyBirth(id,now+3*restMs);
  expect(!repeat.matched && !repeat.babies[0].repeatGoalMatch);
  equal(decode(JSON.stringify(s),now+3*restMs),s);
  delete s.specialCats.rainbow;
  equal(decode(JSON.stringify(s),now+3*restMs),null);
});
test("A special parent passes on ordinary genes even when its ordinary photo is missing",()=>{
  const s=fresh();
  feedPair(s);
  const mother=action(s,"breed",{a:1,b:2,n:1},clock,()=>0,()=>.75,()=>0).babies[0].cat;
  expect(mother.special && !s.album[field(mother.g)]);
  const expected=inherit(s.cats[0].g,mother.g,"female",()=>.75);
  const baby=birthOf(s,1,mother.id,()=>.75,1,clock+growthMs).babies[0].cat;
  equal(baby.g,expected);
  expect(!baby.special && s.album[field(expected)]);
  equal(decode(JSON.stringify(s),clock+growthMs),s);
});
test("Special coat overlays preserve the original cat face and paws",()=>{
  for(const key of specialVariants.map(v=>v.id)) {
    const standing=cat(0,"",true,key);
    const sleeping=sleepingCat(0,"",key);
    // Special coat shapes use solid fills (no translucent fill-opacity or group opacity).
    expect(standing.includes('fill="url(#special'));
    expect(standing.includes("clipPath"));
    expect(sleeping.includes("clipPath"));
    const gradientId=standing.match(/<linearGradient id="([^"]+)"/)[1];
    expect(!sleeping.includes('id="'+gradientId+'"'));
    expect(standing.includes('fill="url(#'+gradientId+')"' ));
    expect(sleeping.includes('fill="url(#special'));
    expect(!standing.includes('fill-opacity='));
    expect(!sleeping.includes('fill-opacity='));
    // Opaque special fills must redraw the original dark silhouette strokes.
    expect(standing.includes('stroke-width="3.4"'));
    expect(sleeping.includes('stroke-width="3.4"'));
    expect(standing.indexOf("special-ornament-"+key) < standing.indexOf('class="eye"'));
    expect(!standing.includes("mix-blend-mode:color"));
    expect(!sleeping.includes("mix-blend-mode:color"));
    expect(sleeping.indexOf("special-ornament-"+key) < sleeping.indexOf("M55 139Q60 134 65 139"));
    expect(!standing.includes("special-face-details"));
    expect(!sleeping.includes("special-face-details"));
    expect(standing.includes('class="eye"'));
    expect(sleeping.includes("M55 139Q60 134 65 139"));
  }
});
test("Secret special album entries and achievements reveal only discovered variants",()=>{
  equal(specialVariants.map(v=>v.number),Array.from({length:20},(_,i)=>481+i));
  equal(ordinaryPercent(ways),"98.32%");
  equal(ordinaryPercent(ways,2),"99.97%");
  const s=fresh();
  expect(Object.keys(s.specialCats).length===0);
  for(const i of specialAwardIndices) expect(!earnedAward(s,i));
  s.specialCats.cosmic={name:"Nova",g:[...full],sex:"female",at:clock,special:"cosmic"};
  finish(s,clock+1);
  expect(earnedAward(s,52));
  expect(!earnedAward(s,50));
  expect(validGame(s,clock+1));
});
test("Regulars watch their visitor first, then play, and relax with reduced motion",()=>{
  const cats=fresh().cats;
  const activity={time:0,actions:new Map()};
  equal(guestFocus(cats,activity,410,0,false).id,1);
  activity.run={id:2};
  equal(guestFocus(cats,activity,410,0,false).id,2);
  activity.actions.set(1,{phase:{guestX:410}});
  equal(guestFocus(cats,activity,410,0,false).id,1);
  equal(guestFocus(cats,activity,550,1,false).id,2);
  equal(guestFocus(cats,activity,410,0,true),null);
  equal(guestFocus([],activity,410,0,false),null);
});
test("Coffee upgrades reduce each café guest timer in order",()=>{
  const s=fresh();
  s.coins=1000;
  photos(s,8);
  expect(cafeVisitMs(s)===60000);
  expect(purchase(s,"coffee1").reason==="Requires Café Regulars");
  unchanged(s,()=>action(s,"buy",{key:"coffee1"}));
  action(s,"buy",{key:"regulars"});
  expect(!cafe(s).includes('class="coffee"') && cafe(s).includes('id="teaspoon"'));
  equal(coffeeLevel(s),0);
  expect(purchase(s,"coffee1").cost===150 && !purchase(s,"coffee1").reason);
  expect(purchase(s,"coffee2").reason==="Requires Freshly Brewed Coffee");
  unchanged(s,()=>action(s,"buy",{key:"coffee2"}));
  action(s,"buy",{key:"coffee1"});
  expect(earnedAward(s,60));
  expect(cafe(s).includes('class="coffee"'));
  equal(coffeeLevel(s),1);
  expect(cafeVisitMs(s)===30000);
  expect(purchase(s,"coffee2").cost===300 && !purchase(s,"coffee2").reason);
  action(s,"buy",{key:"coffee2"});
  equal(coffeeLevel(s),2);
  expect(coffeeTable([0,1,2],2).includes("#277a76"));
  expect(cafeVisitMs(s)===10000);
  equal(decode(JSON.stringify(s),clock),s);
  expect(items.coffee1[1]===150 && items.coffee2[1]===300);
});
test("Guest pattern wishes only match visible tabby coats",()=>{
  for(const wish of ["Striped","Marbled","Spotted"]) {
    const pattern=["Striped","Marbled","Spotted"].indexOf(wish);
    const visible=fields.filter(id=>parts(id)[1]===1 && !parts(id)[5] && parts(id)[2]===pattern);
    expect(visible.length>0);
    expect(visible.every(id=>wishMatches(id,wish)));
    expect(fields.filter(id=>parts(id)[1]===0 || parts(id)[5]).every(id=>!wishMatches(id,wish)));
  }
});
test("Guests can request colorpoint and non-colorpoint coats",()=>{
  expect(firstWishes.includes("Colorpoint") && firstWishes.includes("Non-colorpoint"));
  expect(fields.some(id=>wishMatches(id,"Colorpoint") && parts(id)[5]===1));
  expect(fields.some(id=>wishMatches(id,"Non-colorpoint") && parts(id)[5]===0));
  expect(fields.filter(id=>parts(id)[5]===1).every(id=>wishMatches(id,"Colorpoint")));
  expect(fields.filter(id=>parts(id)[5]===0).every(id=>wishMatches(id,"Non-colorpoint")));
});

test("O is X-linked: males have one allele and daughters receive paternal O",()=>{
  const mom=genes("Bb Dd Aa Ll Ss Oo Pp Cc");
  const dad=genes("Bb Dd Aa Ll Ss O- Pp Cc");
  const chooseO=()=>.25;
  const chooseo=picks("00000000001");
  const sonO=inherit(mom,dad,"male",chooseO);
  const sono=inherit(mom,dad,"male",chooseo);
  equal(sonO[5],"O-");
  equal(sono[5],"o-");
  const daughterO=inherit(mom,dad,"female",()=>0);
  equal(daughterO[5],"OO");
  const daughterT=inherit(mom,dad,"female",()=>.75);
  equal(daughterT[5],"Oo");
  const dadNonorange=genes("Bb Dd Aa Ll Ss o- Pp Cc");
  equal(inherit(mom,dadNonorange,"female",()=>0)[5],"Oo");
  equal(inherit(mom,dadNonorange,"male",()=>0)[5],"O-");
  expect(validGenes(sonO,"male") && !validGenes(sonO,"female"));
  expect(validGenes(daughterO,"female") && !validGenes(daughterO,"male"));
  equal(parts(field(sonO,"male"))[0],4);
  equal(parts(field(sono,"male"))[0],0);
  expect(parts(field(daughterT,"female"))[0]>=6);
});
test("Male orange and non-orange phenotypes never become tortoiseshell",()=>{
  const orange=genes("bb DD aa Ll ss OO Pp Cc");
  const nonorange=genes("bb DD aa Ll ss oo Pp Cc");
  equal(parts(field(orange,"male"))[0],4);
  equal(parts(field(nonorange,"male"))[0],1);
  equal(odds(orange,genes("bb DD aa Ll ss O- Pp Cc")).reduce((a,b)=>a+b),ways);
  expect(odds(orange,genes("bb DD aa Ll ss O- Pp Cc")).every((n,id)=>!n || parts(id)[0]!==6 && parts(id)[0]!==7 && parts(id)[0]!==8 && parts(id)[0]!==9));
});

test("Coat Finder requires photos and coins, persists and can only be purchased once",()=>{
  const s=fresh();
  photos(s,19);
  s.coins=300;
  unchanged(s,()=>action(s,"buy",{key:"finder"}));
  photos(s,20);
  s.coins=299;
  unchanged(s,()=>action(s,"buy",{key:"finder"}));
  s.coins=600;
  expect(action(s,"buy",{key:"finder"}));
  equal(s.coins,300);
  const loaded=decode(JSON.stringify(s),clock);
  expect(loaded.owned.includes("finder"));
  unchanged(loaded,()=>action(loaded,"buy",{key:"finder"}));
});
test("Discovery match counts only missing photos and skips resting mothers and kittens",()=>{
  const s=fresh();
  purchaseCat(s,"Mist","female");
  purchaseCat(s,"Saffron","male");
  const [a,b,c,d]=s.cats;
  c.restUntil=clock+1;
  d.adultAt=clock+1;
  const match=discoveryPair(s,clock);
  equal([match.a.id,match.b.id],[a.id,b.id]);
  const counts=odds(a.g,b.g);
  equal(match.count,ways-counts[field(a.g)]-counts[field(b.g)]);
  b.restUntil=clock+1;
  equal(discoveryPair(s,clock),null);
  const best=discoveryPair(s,clock+2);
  equal(best.count,Math.max(...[a,d].flatMap(x=>[b,c].map(y=>
    odds(x.g,y.g).reduce((n,k,i)=>n+(s.album[i]?0:k),0)))));
});
test("Discovery match breaks ties by care without mutating the café",()=>{
  const s=fresh();
  const clone={...s.cats[0],id:99,food:true,love:true};
  s.cats.push(clone);
  const before=JSON.stringify(s);
  equal(discoveryPair(s,clock).a.id,99);
  equal(JSON.stringify(s),before);
});

test("Floor walks pause at the destination, return home and yield to care",()=>{
  const s=fresh(),room=new RoomActivity(()=>.6),c=s.cats[0];
  const start=room.position(c,clock);
  expect(room.stroll(s,c,clock,42,96));
  const move=room.actions.get(c.id);
  room.frame(s,clock+move.out,move.out);
  equal(room.position(c,clock),[42,96]);
  room.frame(s,clock+move.until,move.until-move.out);
  equal(room.position(c,clock),start);
  expect(room.stroll(s,c,clock,40,90));
  expect(room.perform(s,{type:"care",id:c.id,key:"food"},clock));
  room.syncCare(s,clock);
  expect(!room.stroll(s,c,clock,55,80));
  equal(room.actions.get(c.id).type,"food");
});
test("Petting freezes the current walk position until a smooth return",()=>{
  for(const stage of ["outbound","arrived","returning"]){
    const s=fresh(),room=new RoomActivity(()=>.6),c=s.cats[0];
    const start=room.position(c,clock);
    expect(room.stroll(s,c,clock,49,94));
    const move=room.actions.get(c.id);
    let now=clock;
    const advance=ms=>{now+=ms;room.frame(s,now,ms);};
    advance(stage==="outbound"?move.out/2:stage==="arrived"?move.out+500:move.until-move.returnMs/2);
    const spot=room.position(c,now);
    expect(spot[0]>start[0]);
    expect(room.beginCare(c.id,["love"],now,true));
    room.syncCare(s,now);
    equal(room.position(c,now),spot);
    advance(3200);
    equal(room.position(c,now),spot);
    expect(room.perform(s,{type:"care",id:c.id,key:"love"},now,true));
    room.finishPet(c.id,now);
    advance(pettingMs);
    equal(room.position(c,now),spot);
    equal(room.busy(c.id,now),"");
    const back=room.actions.get(c.id);
    advance(back.until-room.time-back.returnMs/2);
    const halfway=room.position(c,now);
    expect(halfway[0]>start[0] && halfway[0]<spot[0]);
    advance(back.until-room.time);
    equal(room.position(c,now),start);
  }
});
test("Floor walks respect reduced motion and occupied seats",()=>{
  const s=fresh(),room=new RoomActivity(),c=s.cats[0];
  expect(!room.stroll(s,c,clock,...room.position(s.cats[1],clock)));
  s.reduced=true;
  expect(!room.stroll(s,c,clock,42,96));
});

test("Guest missions require a seated guest and pay only once per seat and step",()=>{
  const s=bigCafe(3);
  equal(guestTip(s,0),null);
  unchanged(s,()=>action(s,"claimTip",{slot:0,step:0}));
  for(const [slot,key] of regularUpgrades.entries()){
    expect(action(s,"buy",{key}));
    expect(guestTip(s,slot));
    equal(guestTip(s,slot+1),null);
  }
  unchanged(s,()=>action(s,"claimTip",{slot:0,step:0}));
  const coins=s.coins;
  expect(action(s,"claimTip",{slot:2,step:0}));
  equal(s.coins,coins+32);
  unchanged(s,()=>action(s,"claimTip",{slot:2,step:0}));
  equal(decode(JSON.stringify(s),clock),s);
  equal([0,1,2].map(slot=>guestTip(s,slot).step),[0,0,1]);
  s.tipSteps=[0,0,99];
  equal(decode(JSON.stringify(s),clock),null);
});
test("All guest trails reach the endgame, including garden-only births",()=>{
  const s=roseCafe();
  s.owned.push(...regularUpgrades,...projects);
  s.born=100;s.adopted=30;s.roomCount=2;
  s.cards=Array.from({length:10},()=>({step:2}));
  s.bay={orders:Bay.drinks.map(()=>1),specials:0};
  photos(s,500);
  for(let slot=0;slot<3;slot++){
    s.garden.born=0;
    for(let step=0;step<tipTrails[slot].length;step++){
      const tip=guestTip(s,slot);
      if(!tip.ready){
        expect(tip.title.includes("garden kitten"));
        expect(!claimTip(s,slot,step));
        s.garden.born=tip.goal;
      }
      const coins=s.coins;
      const result=action(s,"claimTip",{slot,step});
      expect(result);
      equal(result.awards.includes(63),slot===2 && step===7);
      equal(s.coins,coins+tip.pay);
    }
    equal(guestTip(s,slot),null);
  }
});
test("Former campaign rewards migrate once with the coffee orders and combined lantern view",()=>{
  const s=fresh();
  photos(s,12);
  for(let i=0;i<4;i++)birthOf(s,1,2,()=>.75,1,clock+i*restMs);
  const sizes=[7,12,19,14,41,24,32,9,36,48,8,25,17,39,68];
  s.bay={chapter:7,orders:Array(9).fill(1),specials:1,night:true,lights:true,calm:false,
    log:sizes.map(best=>({n:1,best})),bonds:{1:15}};
  const loaded=decode(JSON.stringify(s),clock+4*restMs);
  equal(loaded.coins,s.coins);
  equal(loaded.tipSteps,[3,2,2]);
  equal(loaded.bay.orders,[...s.bay.orders,0]);
  equal(loaded.bay.specials,1);
  equal(loaded.active,["bunting","bell","guardian"]);
  equal(loaded.sky,"lantern");
  equal(decode(JSON.stringify(loaded),clock+4*restMs),loaded);
  s.bay.chapter=5;s.bay.night=false;
  expect(decode(JSON.stringify(s),clock+4*restMs).owned.includes("lantern"));
  s.bay.bonds={};
  equal(decode(JSON.stringify(s),clock+4*restMs),null);
});
test("Lantern Night is one purchase and one sky independent of decorations",()=>{
  const s=fresh();
  s.coins=5000;
  unchanged(s,()=>action(s,"sky",{key:"lantern"}));
  for(const key of ["lantern","bell","guardian","bunting"])expect(action(s,"buy",{key}));
  equal(s.sky,"lantern");
  equal(cosmeticOptions(s).skies,["day","lantern"]);
  expect(action(s,"sky",{key:"day"}));
  expect(action(s,"decorate",{key:"bell"}));
  expect(action(s,"sky",{key:"lantern"}));
  equal(decode(JSON.stringify(s),clock),s);
});
test("Basic tickets draw with replacement and every serving pays eight coins",()=>{
  const s=fresh();
  photos(s,8);
  equal(Bay.serve(s,0,"001"),0);
  s.owned.push("regulars","regulars2");
  equal(guestTip(s,1).link,"helpers");
  s.owned.push("coffee1");
  equal(guestTip(s,1).link,"bayCoffee");
  expect(Bay.start(s,()=>0));
  equal(Bay.serve(s,0,"010"),0);
  equal(Bay.serve(s,1,"113"),0);
  equal(Bay.serve(s,5,"030"),0);
  equal(Bay.serve(s,0,"001",()=>0),8);
  equal(Bay.variety(s.bay),1);
  const before=s.coins;
  for(let i=0;i<10;i++)equal(Bay.serve(s,i,Bay.drinks[i][1],()=>((i+1)%10+.5)/10),8);
  equal(s.coins,before+80);
  equal(Bay.variety(s.bay),10);
  equal(Bay.serve(s,0,"001"),8);
  equal(decode(JSON.stringify(s),clock),s);
});
test("Secret orders have exactly one solution, persist and reward only a correct glass",()=>{
  const s=fresh();
  photos(s,8);
  s.owned.push("regulars","coffee1");
  Bay.start(s,()=>0);
  expect(!Bay.solve(s,Bay.special(s).answer));
  expect(!Bay.solve(s,Bay.special(s,3).answer,3));
  Bay.serve(s,0,"001",()=>.15);Bay.serve(s,1,"113");
  function permutations(xs){
    if(!xs.length)return [""];
    return xs.flatMap(x=>permutations(xs.filter(i=>i!==x)).map(rest=>x+rest));
  }
  equal(Bay.board(s.bay).map(t=>t.pay),[8,21,36]);
  for(let i=0;i<120;i++)for(const size of [4,3]){
    const order=Bay.special(s,size);
    const other=Bay.special(s,7-size);
    equal(new Set(order.choices).size,size);
    const matches=permutations(order.choices).filter(x=>order.clues.every(c=>c.test(x)));
    equal(matches,[order.answer]);
    const before=s.coins;
    expect(!Bay.solve(s,[...order.answer].reverse().join(""),size));
    expect(!Bay.solve(s,other.answer,size));
    equal(s.coins,before);
    if(i%20===0)equal(Bay.special(decode(JSON.stringify(s),clock),size).answer,order.answer);
    expect(Bay.solve(s,order.answer,size,()=>((i+1)%10+.5)/10));
    equal(s.coins,before+(size===3?21:36));
    equal(Bay.special(s,7-size).answer,other.answer);
    if(i===0&&size===4)equal(Bay.board(decode(JSON.stringify(s),clock).bay).slice(1).map(t=>t.solved),[0,1]);
  }
  equal(s.bay.specials,240);
  equal(Bay.board(s.bay).slice(1).map(t=>t.solved),[120,120]);
  s.bay.three=241;
  expect(!Bay.valid(s));
});
test("Three named recipe books keep repeats, progress and the hundredth drink separate",()=>{
  const s=fresh();
  photos(s,8);
  s.owned.push("regulars","coffee1");
  Bay.start(s,()=>0);
  const serve=(tier,next)=>{
    const ticket=Bay.board(s.bay)[tier],draw=()=>(next+.5)/10;
    if(tier)expect(Bay.solve(s,Bay.special(s,ticket.size).answer,ticket.size,draw));
    else equal(Bay.serve(s,ticket.id,Bay.drinks[ticket.id][1],draw),8);
  };
  backfillAchievements(s,clock);
  for(let tier=0;tier<3;tier++){
    const book=()=>Bay.book(s.bay,tier);
    equal(book().length,10);
    equal(new Set(book().map(r=>r.name)).size,10);
    expect(book().every(r=>!r.recipe));
    serve(tier,0);serve(tier,1);
    equal(Bay.variety(s.bay,tier),1);
    expect(book()[0].recipe&&book().slice(1).every(r=>!r.recipe));
    for(let i=1;i<9;i++)serve(tier,i+1);
    expect(!backfillAchievements(s,clock).includes(78+tier));
    serve(tier,0);
    equal(backfillAchievements(s,clock),[78+tier]);
    equal(new Set(book().map(r=>r.recipe)).size,10);
    equal(book().map(r=>r.name),book().map(r=>r.name).sort((a,b)=>a.localeCompare(b)));
  }
  for(let i=33;i<99;i++)serve(1,0);
  equal(progress(s)[81],[99,100]);
  equal(backfillAchievements(s,clock),[]);
  serve(2,0);
  equal(backfillAchievements(s,clock),[81]);
  equal(backfillAchievements(s,clock),[]);
  equal(decode(JSON.stringify(s),clock),s);
  s.bay.known[0][0]=s.bay.known[0][1];
  expect(!Bay.valid(s));
});
test("Legacy coffee saves recover matching secret recipes and retain serving totals",()=>{
  const s=fresh();
  s.bay={orders:Array(9).fill(1),specials:20000,three:10000};
  const loaded=decode(JSON.stringify(s),clock);
  equal([0,1,2].map(t=>Bay.variety(loaded.bay,t)),[9,10,10]);
  equal(progress(loaded)[81],[20009,100]);
  equal(decode(JSON.stringify(loaded),clock),loaded);
});
function roseCafe(n=2){
  const s=fresh();
  s.coins=50000;
  photos(s,120);
  action(s,"buy",{key:"garden"});
  for(let i=2;i<n;i++)purchaseCat(s,i%2?"Saffron":"Mist",i%2?"female":"male");
  for(const c of s.cats)action(s,"garden",{key:"join",id:c.id});
  return s;
}
test("The garden costs 5000 at 120 photos and upgrades require ownership",()=>{
  const s=fresh();
  s.coins=5000;
  photos(s,119);
  unchanged(s,()=>action(s,"buy",{key:"garden"}));
  photos(s,120);
  unchanged(s,()=>action(s,"buy",{key:"extension"}));
  for(const key of ["starRoses","wishingWell1","wishingWell2"])unchanged(s,()=>action(s,"buy",{key}));
  s.coins--;
  unchanged(s,()=>action(s,"buy",{key:"garden"}));
  s.coins++;
  expect(action(s,"buy",{key:"garden"}));
  equal(s.coins,0);
  equal(Garden.capacity(s),4);
  s.coins=47000;
  unchanged(s,()=>action(s,"buy",{key:"pavilion"}));
  for(const key of Garden.upgrades.slice(1)){
    expect(action(s,"buy",{key}));
    if(key==="extension")equal(Garden.capacity(s),8);
    unchanged(s,()=>action(s,"buy",{key}));
  }
  equal([Garden.capacity(s),s.coins,Garden.chance(s)],[12,0,.25]);
  equal(decode(JSON.stringify(s),clock),s);
});
test("Only invited, cared-for and available adults breed, with one baby per round",()=>{
  const s=roseCafe(6);
  equal(s.garden.members,[1,2,3,4]);
  const attempt=(roll,busy)=>Garden.attempt(s,clock,busy,0,()=>roll,()=>.75);
  unchanged(s,()=>attempt(0));
  feedPair(s);
  unchanged(s,()=>attempt(0,id=>id===2));
  unchanged(s,()=>attempt(.15));
  action(s,"garden",{key:"pause"});
  unchanged(s,()=>attempt(0));
  action(s,"garden",{key:"pause"});
  feedPair(s,3,4);
  const delivery=attempt(.149);
  expect(delivery.awards.includes(64));
  const born=delivery.babies;
  equal(born.length,1);
  equal(born[0].cat.parents.map(p=>p.id),[1,2]);
  equal(s.garden.nursery,[7]);
  expect(s.cats[0].food===false&&s.cats[1].love===false&&s.cats[1].restUntil===clock+restMs);
  expect(s.cats[2].food&&s.cats[3].love);
  equal(decode(JSON.stringify(s),clock),s);
  action(s,"buy",{key:"fountain"});
  unchanged(s,()=>attempt(.25));
  expect(attempt(.249));equal(s.garden.born,2);
  feedPair(s);
  unchanged(s,()=>attempt(0,id=>id!==1&&id!==2));
});
test("Nursery residents stay out of automatic breeding until explicitly released and invited",()=>{
  const s=roseCafe();
  feedPair(s);Garden.attempt(s,clock,undefined,0,()=>0,()=>.75);
  const now=clock+growthMs;
  unchanged(s,()=>action(s,"garden",{key:"join",id:3},now));
  expect(action(s,"garden",{key:"release",id:3},clock));
  unchanged(s,()=>action(s,"garden",{key:"join",id:3},clock));
  expect(action(s,"garden",{key:"join",id:3},now));
  expect(moveHome(s,3,null,now));equal(s.garden.members,[1,2]);
  feedPair(s,1,2,now);
  Garden.attempt(s,now,undefined,0,()=>0,()=>.75);
  expect(moveHome(s,4,null,now));equal(s.garden.nursery,[]);
  equal(decode(JSON.stringify(s),now),s);
});
test("A full café allows nursery births and direct adoption but blocks Take home",()=>{
  const s=roseCafe(15);
  feedPair(s);
  unchanged(s,()=>action(s,"breed",{a:1,b:2,n:1}));
  const c=Garden.attempt(s,clock,undefined,0,()=>0).babies[0].cat;
  equal([free(s),c.seat,roomOf(c),roomCats(s).length],[0,null,null,15]);
  unchanged(s,()=>action(s,"garden",{key:"release",id:c.id}));
  unchanged(s,()=>action(s,"move",{id:c.id,room:1}));
  unchanged(s,()=>action(s,"moveCats",{ids:[c.id],room:1}));
  equal([free(s),s.adopted],[0,0]);
  equal(decode(JSON.stringify(s),clock),s);
  expect(moveHome(s,c.id));
  equal([free(s),s.adopted,s.garden.nursery],[0,1,[]]);
  expect(validGame(s,clock));
});
test("Only Take home admits a nursery resident to café care, lists, seats and breeding",()=>{
  const s=roseCafe(2),now=clock+growthMs;
  for(const key of ["brush","tray","kit","regulars","bench"])expect(action(s,"buy",{key}));
  feedPair(s);
  const baby=Garden.attempt(s,clock,undefined,0,()=>0,()=>.75).babies[0].cat;
  equal([free(s),cafeCount(s),filterCats(s,searchOptions(),now).length],[13,2,2]);
  equal(breedingCandidates(s,now).map(c=>c.id),[1,2]);
  unchanged(s,()=>action(s,"breed",{a:1,b:baby.id,n:1},now));
  unchanged(s,()=>action(s,"care",{id:baby.id,key:"food"}));
  expect(action(s,"kit"));
  expect(!baby.food&&!baby.love);
  unchanged(s,()=>action(s,"visit",{slot:0}));
  expect(!new RoomActivity().kitReady(s,now));
  unchanged(s,()=>moveHome(s,2,null,now));
  expect(action(s,"buy",{key:"room",room:2},now));
  expect(action(s,"room",{room:2},now));
  expect(action(s,"garden",{key:"release",id:baby.id},now));
  equal([roomOf(baby),baby.seat,cafeCount(s),s.garden.nursery.length],[2,15,3,0]);
  expect(breedingCandidates(s,now).includes(baby));
  unchanged(s,()=>action(s,"garden",{key:"release",id:baby.id},now));
  equal(decode(JSON.stringify(s),now),s);
});
test("Nursery upgrades add beds independently of the guest roster and never evict existing cats",()=>{
  const s=roseCafe(2);
  let now=clock;
  const deliver=()=>Garden.attempt(s,now,undefined,0,()=>0,()=>.75);
  unchanged(s,()=>action(s,"buy",{key:"nursery12"}));
  for(const limit of [4,8,12]){
    if(limit>4)expect(action(s,"buy",{key:"nursery"+limit},now));
    equal([Garden.capacity(s),Garden.nurseryCapacity(s)],[4,limit]);
    while(s.garden.nursery.length<limit){
      feedPair(s,1,2,now);
      expect(deliver());
      now+=restMs;
    }
    feedPair(s,1,2,now);
    unchanged(s,deliver);
    equal([free(s),Garden.pairs(s,now).length,s.adopted],[13,0,0]);
    equal(decode(JSON.stringify(s),now),s);
  }
  const old=structuredClone(s);
  old.owned=["garden"];
  expect(!validGame(old,now));
  old.cats.forEach((c,i)=>c.seat=i);
  const migrated=decode(JSON.stringify(old),now);
  equal(migrated.garden.nursery,s.garden.nursery);
  equal([free(migrated),Garden.hasSpace(migrated)],[13,false]);
  equal(decode(JSON.stringify(migrated),now),migrated);
  expect(moveHome(s,s.garden.nursery[0],null,now));
  expect(deliver());
  equal(s.garden.nursery.length,12);
});
test("Matchmaker uses missing coat probabilities, rotates ties and never shares a parent",()=>{
  const s=roseCafe(4);
  feedPair(s);feedPair(s,3,4);
  action(s,"buy",{key:"matchmaker"});
  const scores=[];
  for(const a of [1,3])for(const b of [2,4])scores.push(Garden.missingOdds(s,byId(s,a),byId(s,b)));
  expect(new Set(scores).size>1);
  const pairs=Garden.pairs(s,clock);
  equal(pairs[0].score,Math.max(...scores));
  equal(new Set(pairs.flatMap(p=>[p.a.id,p.b.id])).size,4);
  photos(s,fields.length);
  equal(Garden.pairs(s,clock,undefined,1)[0].a.id,3);
});
test("A single garden guest rotates between two equally eligible partners",()=>{
  const s=roseCafe(4);
  feedPair(s);feedPair(s,3,4);
  action(s,"garden",{key:"leave",id:3});
  equal([0,1,2].map(n=>Garden.pairs(s,clock,undefined,n)[0].b.id),[2,4,2]);
});
test("Garden clock ignores hidden time and never catches up after sleep",()=>{
  const t=Garden.timer();
  for(let i=0;i<30;i++)expect(!t.update(i*1000,true));
  equal(t.seconds,1);
  expect(!t.update(30000,false));
  expect(!t.update(999000,true));
  expect(!t.update(9990000,true));
  expect(t.update(9991000,true));
  equal([t.seconds,t.turn],[30,1]);
});
test("Invalid rosters, missing upgrades and forged nursery records fail import",()=>{
  const s=roseCafe(5);
  for(const mutate of [s=>delete s.garden,s=>s.garden.paused=1,s=>s.garden.members.push(5),
    s=>s.garden.members=[1,1],s=>s.garden.members=[100],s=>s.garden.nursery=[1],
    s=>s.owned=[],s=>s.garden.born=-1]){
    const c=structuredClone(s);mutate(c);
    equal(decode(JSON.stringify(c),clock),null);
  }
});


test("V5 photo slots and sticky goals follow their original genes, including duplicate offspring",()=>{
  const s=fresh();
  s.version=5;
  s.playBest={ball:7,spoon:3};
  s.album={};
  for(const c of s.cats){
    c.g=genesForSex(bases[c.origin],c.sex);
    register(s,c,clock);
  }
  for(const now of [clock,clock+restMs]){
    feedPair(s,1,2,now);
    action(s,"breed",{a:1,b:2,n:1},now,()=>0);
  }
  for(const key of ["starterFields","specialCats","bred","bredGenes","bredGoals"])delete s[key];
  const photos=s.album;
  // V5 stored Miso at 0 and Cinnamon at 37 (marbled with socks).
  equal([field(s.cats[0].g),field(s.cats[1].g)],[1,30]);
  s.album=Object.fromEntries(Object.entries(photos).map(([id,c])=>[swapCoatIndex(+id),c]));
  expect(s.album[0] && s.album[37]);
  s.target=37;s.targetSticky=true;
  const loaded=decode(JSON.stringify(s),clock+restMs);
  expect(loaded && loaded.targetSticky);
  equal(loaded.target,30);
  expect(!("playBest" in loaded));
  equal(loaded.album,photos);
  equal(loaded.bredGenes.length,1);
  equal(decode(JSON.stringify(loaded),clock+restMs),loaded);
});
test("All twenty rates match the complete 20,000-slot distribution",()=>{
  const counts={};
  for(let i=0;i<20000;i++){
    const key=rollSpecial(()=>(i+.5)/20000);
    counts[key]=(counts[key]||0)+1;
  }
  for(const v of specialVariants)equal(counts[v.id],2*v.weight);
  equal(counts.null,19664);
});
test("The last regular photos redirect café repeats without changing special or garden rates",()=>{
  const s=fresh();
  photos(s,474);
  register(s,{...s.cats[0],special:"rainbow"},clock);
  const draw=(...values)=>rollCoat(s,()=>values.shift());
  equal(draw(0,0,0),"rainbow");
  photos(s,476);
  equal(specialOdds(s).redirect,.5);
  equal(draw(0,.499,0),"golden");
  equal(draw(0,.5,0),"rainbow");
  for(const id of fields)if(!s.album[id])s.album[id]={name:"Clover",at:clock,g:allGenes(id)};
  equal(draw(0,.999,0),"golden");
  equal(draw(.0168,0,0),null);
  equal(specialOdds(s,true).redirect,0);
  equal(specialOdds(s).newRate,168);
  photos(s,500);
  equal(specialOdds(s).newRate,0);
  equal(draw(0),"rainbow");
});
test("Star Roses doubles every garden special rate without changing manual breeding",()=>{
  const s=roseCafe();
  equal(specialOdds(s,true).rate,168);
  expect(action(s,"buy",{key:"starRoses"}));
  equal([s.coins,specialOdds(s,true).rate,Garden.chance(s)],[37500,336,.15]);
  const counts={};
  for(let i=0;i<10000;i++){
    const key=rollCoat(s,()=>(i+.5)/10000,true);
    counts[key]=(counts[key]||0)+1;
  }
  for(const v of specialVariants)equal(counts[v.id],2*v.weight);
  equal(counts.null,9664);
  equal(rollCoat(s,()=>.0336,true),null);
  feedPair(s);
  const manual=action(s,"breed",{a:1,b:2,n:1},clock,()=>0,()=>.75,()=>.02).babies[0].cat;
  expect(!manual.special);
  feedPair(s,1,2,clock+restMs);
  const garden=Garden.attempt(s,clock+restMs,undefined,0,()=>0,()=>.75,()=>.02).babies[0].cat;
  equal(garden.special,"lagoon");
  equal(garden.g,manual.g);
  equal(decode(JSON.stringify(s),clock+restMs),s);
});
test("Wishing Well I redirects one in four repeats only in the garden and requires 4000 coins",()=>{
  const s=roseCafe();
  unchanged(s,()=>action(s,"buy",{key:"wishingWell2"}));
  s.coins=3999;
  unchanged(s,()=>action(s,"buy",{key:"wishingWell1"}));
  s.coins++;
  expect(action(s,"buy",{key:"wishingWell1"}));
  equal(s.coins,0);
  register(s,{...s.cats[0],special:"rainbow"},clock);
  const roll=(...values)=>rollCoat(s,()=>values.shift(),true);
  equal(roll(0,.2499,0),"golden");
  equal(roll(0,.25,0),"rainbow");
  equal(roll(.0168),null);
  equal(specialOdds(s).redirect,0);
  equal(specialOdds(s,true).newRate,145.5);
  equal(decode(JSON.stringify(s),clock),s);
  s.coins=5999;
  unchanged(s,()=>action(s,"buy",{key:"wishingWell2"}));
  s.coins++;
  expect(action(s,"buy",{key:"wishingWell2"}));
  equal([s.coins,specialOdds(s,true).redirect],[0,.5]);
});
test("A legacy Wishing Well keeps both levels without a second charge",()=>{
  const old=roseCafe();
  old.owned.push("wishingWell");
  old.coins-=10000;
  const s=decode(JSON.stringify(old),clock);
  equal(s.owned,["garden","wishingWell1","wishingWell2"]);
  equal([s.coins,specialOdds(s,true).redirect],[35000,.5]);
  equal(decode(JSON.stringify(s),clock),s);
  for(const key of ["wishingWell1","wishingWell2"])unchanged(s,()=>action(s,"buy",{key}));
  s.owned.splice(1,1);
  equal(decode(JSON.stringify(s),clock),null);
});
test("Wishing Well II redirects half of repeats only, with weighted missing coats and no extra specials",()=>{
  const s=roseCafe();
  expect(action(s,"buy",{key:"wishingWell1"}));
  expect(action(s,"buy",{key:"wishingWell2"}));
  equal(s.coins,35000);
  const roll=(...values)=>rollCoat(s,()=>values.shift(),true);
  equal(roll(.0168),null);
  equal(roll(0),"rainbow");
  register(s,{...s.cats[0],special:"rainbow"},clock);
  equal(specialOdds(s,true).newRate,153);
  equal(roll(0,.5),"rainbow");
  equal(roll(0,.499,.15),"golden");
  equal(roll(0,0,.16),"cosmic");
  equal(roll(.004,0,.99),"golden");
  equal(roll(.02,0,0),null);
  for(const v of specialVariants.slice(1,-1))register(s,{...s.cats[0],special:v.id},clock);
  expect(action(s,"buy",{key:"starRoses"}));
  const loaded=decode(JSON.stringify(s),clock);
  equal(specialOdds(loaded,true).newRate,168.5);
  feedPair(loaded);
  const draws=[.02,.49,0];
  const {cat,fresh}=Garden.attempt(loaded,clock,undefined,0,()=>0,()=>.75,()=>draws.shift()).babies[0];
  expect(fresh && cat.special==="phoenix");
  equal(specialOdds(loaded,true).newRate,0);
  equal(rollCoat(loaded,()=>0,true),"rainbow");
  equal(decode(JSON.stringify(loaded),clock),loaded);
});
test("Garden births roll separately for a special coat and preserve the first portrait",()=>{
  const s=roseCafe(6);
  for(const now of [clock,clock+restMs]){
    feedPair(s,1,2,now);
    const {cat:baby,fresh}=Garden.attempt(s,now,undefined,0,()=>0,()=>.75,()=>.006).babies[0];
    equal(fresh,now===clock);
    equal(baby.special,"cosmic");
    equal(s.specialCats.cosmic.at,clock);
  }
  expect(earnedAward(s,52));
  equal(decode(JSON.stringify(s),clock+restMs),s);
});


test("Personality is random per cat, independent of genes, parents and special coats",()=>{
  const s=fresh(),seen=new Set();
  for(let i=1;i<=200;i++){
    const c={id:i},nature=natureOf(s,c);
    seen.add(nature);
    equal(natureOf(s,{id:i,name:"New name",special:"cosmic",parents:s.cats,g:s.cats[0].g}),nature);
  }
  equal(seen.size,7);
  equal(Object.keys(signatures).sort(),specialVariants.map(v=>v.id).sort());
  equal(new Set(Object.values(signatures).map(v=>v[1])).size,20);
});
test("Both cats walk home after each social activity without saving a relationship",()=>{
  const s=fresh(),room=new RoomActivity(()=>.33);
  for(const kind of ["rub","tag","nap","groom"]){
    room.clear();room.nextMoment=room.nextSocial=Infinity;
    expect(room.meet(s,clock,null,kind));
    const a=room.actions.get(1);
    equal(room.position(s.cats[0],clock),a.from);
    room.frame(s,clock,a.out+a.hold*.72);
    expect(room.position(s.cats[0],clock)[0]<room.position(s.cats[1],clock)[0]);
    room.frame(s,clock,a.until-room.time);
    for(const c of s.cats)equal(room.position(c,clock),home(c,clock,false));
  }
  expect(!("friendships" in s));
});
test("Petting interrupts a greeting in place and releases the partner",()=>{
  const s=fresh(),room=new RoomActivity(),[a,b]=s.cats;
  room.meet(s,clock,a);
  room.frame(s,clock,1900);
  const x=room.position(a,clock),y=room.position(b,clock);
  room.beginCare(a.id,["love"],clock,true);room.syncCare(s,clock);
  equal(room.position(a,clock),x);equal(room.position(b,clock),y);
  equal(room.actions.get(b.id).type,"stroll");
  room.frame(s,clock+2500,2500);
  equal(room.position(b,clock),home(b,clock,false));
});
test("Reduced motion allows a stationary greeting, excluding sleeping or busy cats",()=>{
  const s=fresh(),room=new RoomActivity(),[a,b]=s.cats;s.reduced=true;
  room.sit(b,1,0,true,true);
  expect(!room.meet(s,clock,a));room.wake(b);
  expect(room.meet(s,clock,a));
  room.frame(s,clock,1600);
  equal(room.position(a,clock),home(a,clock,false));expect(!("friendships" in s));
});
test("Old saves retire social progress and minigame scores without losing coins or awards",()=>{
  const s=fresh();
  s.friendships=[[1,2,3]];s.playBest={ball:7,spoon:3};
  const restored=decode(JSON.stringify(s),clock);
  expect(!("friendships" in restored)&&!("playBest" in restored));
  equal(restored.coins,s.coins);equal(restored.awards,s.awards);
});
test("Every award has one category, a distinct badge and a matching shelf silhouette",()=>{
  const ids=achievementGroups.flatMap(([,indices])=>indices);
  equal(ids.sort((a,b)=>a-b),achievements.map((_,i)=>i));
  const images=achievements.map((_,i)=>{
    const {shape,color}=awardTheme(i);
    expect(trophyShapes[shape]?.length>=3 && /^#[a-f0-9]{6}$/i.test(color));
    const art=awardArt(i,true);
    expect(art?.startsWith("<svg") && !/undefined|NaN/.test(art),awardId(i));
    return art;
  });
  equal(new Set(images).size,achievements.length);
  for(const i of specialAwardIndices){
    equal(awardArt(i,false),awardArt(50,false));
    expect(images[i].includes("special-cat-art"));
  }
  expect(awardArt(16,true,240).includes(">240<"));
  expect(awardArt(16,true,480).includes(">480<"));
  expect(awardArt(16,true).includes(">500<"));
  expect(awardArt(6,true).includes(fur[3]));
  expect(awardArt(38,true).includes(fur[2]));
  expect(awardArt(39,true).includes(fur[5]));
  expect(awardArt(41,true).includes("#76ddff"));
  expect(awardArt(46,true).includes("#76ddff"));
});
test("The two maneki-neko unlock independently of album completion and backfill once",()=>{
  const regular=fresh(),shiny=fresh();
  photos(regular,479);
  expect(!earnedAward(regular,whiteNeko));
  photos(regular,480);
  expect(earnedAward(regular,whiteNeko)&&!earnedAward(regular,goldenNeko));
  for(const v of specialVariants.slice(0,-1))register(shiny,{...shiny.cats[0],special:v.id},clock);
  finish(shiny,clock);
  expect(!earnedAward(shiny,goldenNeko));
  register(shiny,{...shiny.cats[0],special:specialVariants.at(-1).id},clock);
  finish(shiny,clock);
  expect(earnedAward(shiny,goldenNeko)&&!earnedAward(shiny,whiteNeko));
  for(const [state,index] of [[regular,whiteNeko],[shiny,goldenNeko]]){
    expect(!state.wonAt&&trophySlots[index].row===-1&&trophyArt(index).includes("luckyPaw"));
    delete state.awards[awardId(index)];
    equal(backfillAchievements(state,clock+1),[index]);
    equal(backfillAchievements(state,clock+2),[]);
    equal(decode(JSON.stringify(state),clock+2),state);
  }
});
test("Trophies keep unique shelf and crown positions across save order and reload",()=>{
  const s=fresh();
  equal(new Set(trophySlots.map(t=>t.row+"/"+t.col)).size,achievements.length);
  equal(trophySlots.filter(t=>t.row<0).length,8);
  for(const {row,col} of trophySlots)expect(row>=-1&&row<trophyRows&&col>=0&&col<(row<0?8:trophyColumns));
  s.awards={"01":clock,"48":clock+1,"61":clock+2};
  const fixed=placedTrophies(s).find(t=>t.index===60);
  s.pendingTrophies=["01","48"];
  const loaded=decode(JSON.stringify(s),clock+3);
  equal(placedTrophies(loaded),[fixed]);
  loaded.pendingTrophies.shift();
  equal(placedTrophies(loaded).find(t=>t.index===60),fixed);
  expect(!validGame({...s,pendingTrophies:["02"]}));
  expect(!validGame({...s,pendingTrophies:["01","01"]}));
  expect(cabinetArt(trophyList(s)).includes('class="prizeCup"'));
});
test("The trophy cabinet fills one place per earned award",()=>{
  const s=fresh();
  equal(trophyList(s),[]);
  achievements.forEach((_,i)=>{
    s.awards[awardId(i)]=clock+i;
    equal(trophyList(s).length,i+1);
  });
  equal(trophyList(s).length,82);
  equal(trophyRows,8);
  equal(trophySlots.slice(-4).map(t=>[t.row,t.col]),[[7,3],[7,4],[7,5],[7,6]]);
});
test("Play partners stay at their meeting points during all three taps",()=>{
  const s=fresh(),room=new RoomActivity();
  expect(room.meet(s,clock,null,"tag"));
  for(const c of s.cats){
    const a=room.actions.get(c.id);
    room.time=a.start+a.out;
    const planted=room.position(c,clock);
    for(let ms=0;ms<a.hold;ms+=25){
      room.time=a.start+a.out+ms;
      equal(room.position(c,clock),planted);
    }
  }
});

function runTests() {
  return testCases.map(({name,run})=>{
    try { run(); return {name,ok:true}; }
    catch(error) { return {name,ok:false,error:error.message}; }
  });
}
if(typeof document!=="undefined") {
  const results=runTests();
  document.getElementById("summary").textContent=results.filter(r=>r.ok).length+"/"+results.length+" automated checks passed";
  for(const result of results) {
    const li=document.createElement("li");
    li.textContent=result.name+" · "+(result.ok?"Passed":"Failed · "+result.error);
    li.style.color=result.ok?"#20695d":"#a43e2f";
    document.getElementById("results").append(li);
  }
  for(const trial of paceTrials()) {
    const text=document.createElement("p");
    const purchases=Object.entries(trial.purchaseTimes).map(([key,t])=>items[key][0]+" at "+t+"s");
    text.textContent=trial.name+" · "+trial.coins+" coins · "+trial.photos+" new photos · "+trial.requests+
      " requests · "+trial.adoptions+" adoptions · "+trial.waiting+"s waiting · "+purchases.join(", ");
    document.getElementById("pace").append(text);
  }
  document.getElementById("portraits").innerHTML=fields.map(id=>`<div class="tile">${cat(id)}<strong>#${id+1}</strong>${description(id)}</div>`).join("")+
    specialVariants.map(v=>`<div class="tile">${cat(0,"",false,v.id)}<strong>#${v.number} · ${v.name}</strong>${signatures[v.id][2]}</div>`).join("");
}
