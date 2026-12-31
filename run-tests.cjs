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
poseTest("Sleeping heads ignore the pointer and idle animation",()=>{
  const angles=(sleep,x,t)=>headAngles(sleep,Number(sleep),0,x,0,t,false,false,false);
  assert.deepEqual(angles(true,-8,0),angles(true,8,7));
  assert.notDeepEqual(angles(false,-8,0),angles(false,8,0));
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

for (const result of results) {
  console.log(result.ok ? "PASS " + result.name : "FAIL " + result.name + ": " + result.error);
}
const passed = results.filter(result => result.ok).length;
console.log(passed + "/" + results.length + " automated checks passed");
if (!results.length || passed !== results.length) process.exitCode = 1;
