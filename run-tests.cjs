"use strict";

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

// Load classic browser scripts into one shared context, as tests.html does.
const context = vm.createContext({ structuredClone, console });
for (const file of ["genetics.js", "game.js", "garden.js", "bay.js", "cats.js", "scene.js", "tests.js"]) {
  vm.runInContext(fs.readFileSync(path.join(__dirname, file), "utf8"), context, { filename: file });
}

const results = vm.runInContext("runTests()", context);
// Exercise the same motion functions esbuild bundles for the Three.js renderer.
const {advancePose,headAngles,pawStep,strideLength}=require("./pose.mjs");
const assert=require("node:assert/strict");
function poseTest(name,check) {
  try { check(); results.push({name,ok:true}); }
  catch(error) { results.push({name,ok:false,error:error.message}); }
}
poseTest("A new café can earn all upgrades, all rooms and all 500 photos without preview grants",()=>{
  const {simulate,profiles,itemCost,roomCost}=require("./balance.cjs");
  const run=simulate(77,profiles.steady);
  assert.equal(itemCost+roomCost,66819);
  assert.equal(Object.keys(run.purchases).length,44);
  assert.ok(run.at.wellLevel1>run.purchases.starRoses && run.at.wellLevel1<run.at.bothBoosts);
  assert.equal(run.photos,500);
  assert.ok(run.at.upgrades && run.at.album && run.at.bothBoosts && run.gardenBorn);
  assert.equal(run.at.both,Math.max(run.at.upgrades,run.at.album));
});
function previewRuntime(url) {
  const location=new URL(url,"https://razzertaz.github.io");
  const runtime=vm.createContext({structuredClone,location,URLSearchParams});
  for(const file of ["genetics.js","game.js","garden.js","bay.js","preview-tools.js"])
    vm.runInContext(fs.readFileSync(path.join(__dirname,file),"utf8"),runtime,{filename:file});
  return vm.runInContext("({previewTools,cafeSaveKey,newGame,decode,items,fields,total,roomOffer,Bay})",runtime);
}
poseTest("Local tools require an explicit file or loopback preview and keep a separate save",()=>{
  const normal=previewRuntime("file:///game/index.html");
  const local=previewRuntime("file:///game/index.html?dev=1");
  const boosted=local.previewTools.apply(local.newGame(),"garden");
  assert.ok(!normal.previewTools);
  assert.notEqual(normal.cafeSaveKey,local.cafeSaveKey);
  assert.equal(normal.decode(JSON.stringify(boosted)),null);
  assert.ok(local.decode(JSON.stringify(boosted)).garden);
  for(const host of ["localhost","127.0.0.1","[::1]"]){
    assert.ok(!previewRuntime("http://"+host+":8080/").previewTools);
    assert.ok(previewRuntime("http://"+host+":8080/?dev=1").previewTools);
  }
  assert.ok(!previewRuntime("/kitties2/?dev=1").previewTools);
  assert.ok(!previewRuntime("https://localhost.example.org/?dev=1").previewTools);
  assert.notEqual(previewRuntime("/previews/pr-42/?dev=1").cafeSaveKey,local.cafeSaveKey);
});
poseTest("Preview shortcuts and test saves are isolated from the regular café",()=>{
  const live=previewRuntime("/kitties2/");
  const pr=previewRuntime("/kitties2/previews/pr-42/");
  const other=previewRuntime("/kitties2/previews/pr-43/index.html");
  assert.ok(!live.previewTools);
  assert.notEqual(pr.cafeSaveKey,live.cafeSaveKey);
  assert.notEqual(pr.cafeSaveKey,other.cafeSaveKey);
  const clean=pr.newGame();
  const boosted=pr.previewTools.apply(clean,"coins");
  assert.equal(boosted.coins,clean.coins+50000);
  assert.ok(live.decode(JSON.stringify(clean)));
  assert.equal(live.decode(JSON.stringify(boosted)),null);
  assert.equal(pr.decode(JSON.stringify(boosted)).previewOnly,true);
});
poseTest("Each preview upgrade buys its prerequisites and preserves existing progress",()=>{
  const {previewTools,items,newGame,decode,total,roomOffer,Bay}=previewRuntime("/previews/pr-1/");
  const s=newGame();
  for(const key of Object.keys(items)){
    const saved=decode(JSON.stringify(previewTools.apply(s,key)));
    assert.ok(saved?.owned.includes(key),key);
    assert.equal(saved.coins,s.coins);
  }
  const kit=previewTools.apply(s,"kit");
  assert.deepEqual([...kit.owned],["brush","tray","kit"]);
  assert.equal(total(kit),40);
  const secret=previewTools.apply(s,"secret");
  assert.ok(secret.owned.includes("coffee1"));
  assert.equal(Bay.served(secret.bay),2);
  const garden=previewTools.apply(s,"pavilion");
  const nursery=previewTools.apply(s,"nursery12");
  assert.deepEqual([...nursery.owned],["garden","nursery8","nursery12"]);
  assert.equal(nursery.coins,s.coins);
  garden.garden.members.push(s.cats[0].id);
  const all=decode(JSON.stringify(previewTools.apply(garden,"all")));
  assert.equal(all.owned.length,Object.keys(items).length);
  assert.equal(roomOffer(all),null);
  assert.equal(all.garden.members[0],s.cats[0].id);
  assert.equal(total(all),120);
});
poseTest("Preview photos preserve breeding goals until the full album wins",()=>{
  const {previewTools,newGame,decode,fields,total}=previewRuntime("/previews/pr-1/");
  const s=newGame();
  s.target=fields.find(id=>!s.album[id]);
  const partial=previewTools.apply(s,"photos");
  assert.equal(total(partial),120);
  assert.equal(partial.target,s.target);
  const full=decode(JSON.stringify(previewTools.apply(partial,"album")));
  assert.equal(total(full),500);
  assert.equal(Object.keys(full.album).length,fields.length);
  assert.equal(Object.keys(full.specialCats).length,20);
  assert.ok(full.wonAt);
  assert.equal(full.target,null);
  for(const id of s.starterFields)assert.deepEqual(full.album[id],s.album[id]);
});
poseTest("Scene pacing follows graphics and idle settings without drift",()=>{
  const rate=vm.runInContext("sceneRate",context);
  const next=vm.runInContext("nextSceneDeadline",context);
  assert.equal(rate("High",false),Infinity);
  assert.equal(rate("High",true),30);
  assert.equal(rate("Performance",false),30);
  assert.equal(rate("Balanced",false),60);
  assert.equal(rate("Balanced",true),30);
  for(const hz of [60,90,144,175])for(const fps of [30,60]){
    let deadline=0,count=0;
    for(let i=0;i<5*hz;i++){
      const time=i*1000/hz;
      if(time+.5<deadline)continue;
      deadline=next(time,deadline,fps);
      count++;
    }
    assert.equal(count,5*fps);
    assert.equal(next(9000,deadline,fps),9000+1000/fps);
  }
});
poseTest("The idle limit changes the frame deadline after 15 seconds and wakes on input",()=>{
  const runtime=vm.createContext({achievements:[],whiteNeko:76,goldenNeko:77,prizeFlight:true,requestAnimationFrame:()=>1,performance:{now:()=>16000}});
  vm.runInContext(fs.readFileSync(path.join(__dirname,"scene.js"),"utf8"),runtime);
  const frame=vm.runInContext(`(ms,enabled)=>{
    limitIdleFps=enabled;
    nextSceneTime=0;
    animateScene(ms);
    return nextSceneTime;
  }`,runtime);
  assert.equal(frame(14999,true),14999+1000/60);
  assert.equal(frame(15000,true),15000+1000/30);
  assert.equal(frame(15000,false),15000+1000/60);
  vm.runInContext("limitIdleFps=true;wakeScene()",runtime);
  assert.equal(frame(16000,true),16000+1000/60);
});
poseTest("Sleeping heads ignore idle animation",()=>{
  assert.deepEqual(headAngles(true,1,0,0,false,false),headAngles(true,1,0,7,false,false));
});
poseTest("A planted paw stays in place and the gait never lifts all four feet",()=>{
  const reach=phase=>pawStep(phase,false,false).reach+phase*strideLength;
  assert.ok(Math.abs(reach(.1)-reach(.5))<1e-8);
  const feet=[[false,false],[false,true],[true,false],[true,true]];
  const lifted=new Set();
  for(let i=0;i<100;i++){
    const steps=feet.map(([front,right])=>pawStep(i/100,front,right));
    assert.ok(steps.filter(s=>s.lift===0).length>=2);
    steps.forEach((s,j)=>{if(s.lift>.12)lifted.add(j);});
  }
  assert.equal(lifted.size,4);
});
poseTest("Cats face their travel direction and settle only after stopping",()=>{
  const pose={};
  for(let i=0;i<=10;i++)advancePose(pose,.1*i,-.1*i,i*50,1,true,false);
  assert.equal(pose.walk,1);
  assert.equal(pose.nap,0);
  assert.ok(Math.abs(pose.yaw-3*Math.PI/4)<.001);
  for(let i=11;i<=20;i++)advancePose(pose,1,-1,i*50,1,true,false);
  assert.equal(pose.walk,0);
  assert.equal(pose.nap,1);
  advancePose(pose,3,2,1100,1,false,true);
  assert.equal(pose.walk,0);
  assert.equal(pose.nap,0);
});

const {cafeFrame,gardenFrame,floorDepth,floorRow}=require("./framing.mjs");
const viewports=[[320,800],[390,844],[560,770],[780,780],[1050,760],[844,390],[640,320],[1080,360],[1440,600]];
poseTest("Café overview contains both walls and the front row above the controls",()=>{
  for(const [w,h] of viewports){
    const bottom=h<420?65:94;
    const {right,half,pitch,center,depth}=cafeFrame(w,h,bottom);
    assert.ok(right>=8.56);
    assert.ok(Math.abs(right/half-w/h)<1e-8);
    const y=(z,up)=>h/2+((center-up)*Math.cos(pitch)+z*Math.sin(pitch))*h/(2*half);
    assert.ok(y(-4.2,4.35)>=0);
    assert.ok(y(floorDepth(115,depth),0)<=h-bottom+.01);
  }
});
poseTest("Calls on a deeper floor round-trip to the original play coordinates",()=>{
  for(const [w,h] of viewports){
    const {depth}=cafeFrame(w,h,82);
    for(const row of [49,62,76,100,105,115]){
      assert.ok(Math.abs(floorRow(floorDepth(row,depth),depth)-row)<1e-7);
    }
  }
});
poseTest("Garden rows stay between the header and dock at every guest count",()=>{
  for(const [w,h] of viewports)for(let n=1;n<=12;n++){
    const top=h<420?48:82,bottom=h<420?68:128;
    const {right,half,angle,scale,origin,rows,stride,center}=gardenFrame(w,h,n,top,bottom);
    assert.ok(Math.abs(right/half-w/h)<1e-8);
    const y=(z,up)=>h/2+(center-up*Math.cos(angle)+z*Math.sin(angle))*h/(2*half);
    const span=(rows-1)*stride/2;
    assert.ok(y(origin-span,scale*2.52)>=top-.01);
    assert.ok(y(origin+span+.5,0)<=h-bottom+.01);
  }
});

const {gardenBeat,gardenPath,gardenSeats}=require("./garden-pose.mjs");
const {paintFur}=require("./coats.mjs");
poseTest("Garden couples keep their places when the roll order changes",()=>{
  const cats=Array.from({length:6},(_,i)=>({id:i+1}));
  const previous=new Map(cats.map((c,slot)=>[c.id,{slot}]));
  const pairs=[{a:cats[3],b:cats[2]},{a:cats[0],b:cats[1]}];
  const {seats,mates}=gardenSeats(cats,pairs,previous);
  assert.deepEqual(seats,cats);
  assert.equal(mates.get(3),4);
  assert.equal(mates.get(4),3);
  assert.equal(mates.has(5),false);
  const next=gardenSeats(cats,[{a:cats[2],b:cats[5]}],previous);
  assert.equal(new Set(next.seats).size,6);
  assert.equal(Math.floor(next.seats.indexOf(cats[2])/2),Math.floor(next.seats.indexOf(cats[5])/2));
});
poseTest("Garden greetings are synchronised, stay planted during contact and respect reduced motion",()=>{
  for(const [spacing,scale] of [[2.16,.71],[2.16,.88],[2.34,.87],[3.26,1]]){
    let touches=0;
    for(let i=0;i<960;i++){
      const left=gardenBeat(i/60,1,2,1,spacing,scale,false);
      const right=gardenBeat(i/60,2,1,-1,spacing,scale,false);
      assert.equal(left.lean,right.lean);
      assert.equal(left.heart,right.heart);
      assert.ok(Math.abs(left.x+right.x)<1e-8);
      assert.ok(spacing-left.x+right.x>=1.95*scale);
      if(left.lean>.99){
        assert.equal(left.step,0);
        touches++;
      }
    }
    assert.ok(touches>150);
    const reduced=t=>gardenBeat(t,1,2,1,spacing,scale,true);
    assert.deepEqual(reduced(0),reduced(5));
  }
});
poseTest("Garden guests exchanging places take opposite arcs and arrive exactly",()=>{
  for(let i=0;i<=100;i++){
    const a=gardenPath(-1.6,0,1.6,0,i*.015),b=gardenPath(1.6,0,-1.6,0,i*.015);
    assert.ok(Math.hypot(a.x-b.x,a.z-b.z)>1.65);
  }
  assert.deepEqual(gardenPath(2,1,2,1,3),{x:2,z:1,done:true});
});
poseTest("Body markings differ from the face, keep points pale and reserve white chests for SS",()=>{
  function strokes(part,pattern,white,point=false){
    const paths=[];
    const ctx={fillRect(){},createLinearGradient(){return {addColorStop(){}}},beginPath(){},save(){},restore(){},translate(){},scale(){},moveTo(){},
      fill(){paths.push(this.fillStyle)},stroke(){paths.push(this.strokeStyle)},
      ellipse(...args){paths.push(args)},bezierCurveTo(...args){paths.push(args)}};
    paintFur(ctx,part,{base:point?"pale":"fur",tip:"fur",patch:null,mark:"ink",ivory:"cream",pattern,white});
    return paths;
  }
  for(const part of ["body","haunch","tail"]){
    const coats=[-1,0,1,2].map(n=>strokes(part,n,0));
    assert.equal(new Set(coats.map(c=>JSON.stringify(c))).size,4);
    for(const n of [0,1,2])assert.notDeepEqual(strokes(part,n,0),strokes("head",n,0));
  }
  assert.deepEqual(strokes("body",1,0,true),[]);
  assert.deepEqual(strokes("body",2,1),strokes("body",2,0));
  assert.ok(strokes("body",2,2).includes("cream"));
});


const {livingPose,pairGait,batPose,tablePounce}=require("./pose.mjs");
poseTest("Only awake, idle Curious cats turn their heads toward the pointer",()=>{
  const look=(nature,x,a=null,reduced=false)=>livingPose(1000,1,nature,a,reduced,null,x).look;
  for(const a of [null,{type:"sit"},{type:"habit"}]){
    assert.ok(look(0,-8,a)<0&&look(0,8,a)>0);
    for(let n=1;n<7;n++)assert.equal(look(n,-8,a),look(n,8,a));
  }
  assert.equal(look(0,8,{type:"sleep"}),0);
  assert.equal(look(0,8,null,true),0);
});
poseTest("Toy strikes lead with a raised paw and meet the spoon at table height for every size",()=>{
  const beat=vm.runInContext("toyBeat",context);
  for(const size of [.55,.75,1,1.12,1.62]){
    for(const dir of [-1,1]){
      const hit=batPose(beat(0),dir,true,true,size);
      const raised=batPose(beat(-120),dir,true,true,size);
      assert.ok(raised.height>hit.height&&raised.forward<hit.forward);
      assert.ok(Math.abs(.072+size*(tablePounce(0,size).lift+hit.height)-1.43)<1e-6);
      assert.equal(tablePounce(410,size).lift,0);
      assert.equal(beat(-100).plant,1);
      assert.equal(beat(150).plant,1);
      assert.equal(beat(740).plant,0);
    }
    const a=batPose(beat(0),-1,false,false,size),b=batPose(beat(0),1,false,false,size);
    assert.equal(a.dx,-b.dx);assert.equal(a.dz,b.dz);
  }
});
poseTest("Yarn bounces decay vertically before a grounded roll",()=>{
  const bounce=vm.runInContext("toyBounce",context);
  assert.equal(bounce(0),0);
  assert.ok(bounce(.185)>bounce(.475)&&bounce(.475)>0);
  for(const t of [.6,.8,1])assert.equal(bounce(t),0);
});
poseTest("Playmates take turns and meet at each beat with mirrored paws and planted hips",()=>{
  const exchange=vm.runInContext("pawExchange",context);
  for(const height of [-1,0,1]){
    const cats=[1,-1].map(side=>({type:"together",kind:"tag",side,height:side*height,start:0,out:1200,hold:4700}));
    const pose=(a,t)=>livingPose(t+a.out,1,1,a,false,exchange(t+a.out,a));
    for(const [t,i] of [[1140,0],[2490,1],[3470,0]]){
      const lead=cats[i],other=cats[1-i];
      assert.ok(Math.abs(pose(lead,t-270).guard)>Math.abs(pose(other,t-270).guard));
      assert.ok(pose(other,t+130).blink>pose(lead,t+130).blink);
      for(const a of cats){
        const p=pose(a,t);
        assert.equal(p.guard,-a.side);
        assert.equal(p.tap,1);
        assert.equal(p.jump,0);
        const gait=pairGait(t+a.out,a,p.turn,a.side*Math.PI/2);
        assert.equal(gait.step,0);
        assert.ok(Math.abs(gait.yaw-p.turn)<1e-6);
      }
    }
    for(const a of cats)for(let t=0;t<=a.hold;t+=10){
      const v=pose(a,t);
      assert.ok(v.tap>=0&&v.tap<=1&&Math.abs(v.guard)<=1);
      assert.equal(v.jump,0);
    }
  }
});
poseTest("Living Cats poses stay finite and keep sleeping cats still",()=>{
  for(const kind of ["wash","knead","look","pounce","peek","yawn","stretch",...vm.runInContext("Object.values(signatures).map(v=>v[1])",context)]){
    for(let ms=0;ms<=4400;ms+=50){
      const pose=livingPose(ms,2,1,{type:"moment",kind,start:0});
      assert.ok(Object.values(pose).every(v=>typeof v==="boolean"||Number.isFinite(v)));
      assert.ok(pose.jump>=0&&pose.blink>=0&&pose.blink<=1);
    }
  }
  const still=livingPose(0,1,2,null,true);
  assert.deepEqual(livingPose(3000,2,4,{type:"sleep"}),still);
  assert.deepEqual(livingPose(1700,2,3,{type:"moment",kind:"spark",start:0},true),still);
});
for (const result of results) {
  console.log(result.ok ? "PASS " + result.name : "FAIL " + result.name + ": " + result.error);
}
const passed = results.filter(result => result.ok).length;
console.log(passed + "/" + results.length + " automated checks passed");
if (!results.length || passed !== results.length) process.exitCode = 1;
