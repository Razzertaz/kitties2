import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Box3,Group,Vector3} from 'three'
import {createLeg,poseLegs,headGeometry,torsoGeometry,createTail,poseTail} from '../cat-model.mjs'
import {pawStep} from '../pose.mjs'

function cat(){
  const feet=[-1,1].flatMap(d=>[createLeg(true,d),createLeg(false,d)])
  return {feet,walk:0,nap:0,cycle:0}
}

test('Seated heels lie behind the forepaws and the hips tuck under the head',()=>{
  const m=cat()
  assert.equal(poseLegs(m,0,0),1)
  const head=new Box3().setFromBufferAttribute(headGeometry(false).attributes.position)
  const body=new Box3().setFromBufferAttribute(torsoGeometry(false).morphAttributes.position[0])
  const [arm,haunch]=m.feet.map(({mesh})=>new Box3().setFromObject(mesh))
  assert.ok(Math.abs(haunch.min.x)<head.max.x*.75)
  assert.ok(Math.abs(haunch.min.x)>body.max.x)
  assert.ok(haunch.min.z<arm.min.z-.5)
  assert.ok(haunch.max.z<arm.max.z-.2)
  for(const foot of [arm,haunch])assert.ok(Math.abs(foot.min.y)<.005)
})

test('The sole follows the gait without stretching or sinking through the floor',()=>{
  const m=cat()
  for(const walk of [0,.5,1]){
    m.walk=walk
    for(let i=0;i<32;i++){
      m.cycle=i/32
      poseLegs(m,0,.033*walk*Math.cos(m.cycle*4*Math.PI))
      for(const {mesh,front,d} of m.feet){
        const step=pawStep(m.cycle,front,d>0)
        const bounds=new Box3().setFromObject(mesh)
        assert.ok(Math.abs(bounds.min.y-walk*step.lift)<.005)
        if(front||walk===1){
          const v=mesh.geometry.attributes.position
          const toes=new Box3(),point=new Vector3()
          for(let k=0;k<v.count;k++){
            point.fromBufferAttribute(v,k)
            if(point.y<0)toes.expandByPoint(point)
          }
          const width=toes.max.x-toes.min.x
          if(walk===1)assert.ok(width>.2&&width<.225)
          else if(walk===0)assert.ok(Math.abs(width-.31)<.002)
          else assert.ok(width>.225&&width<.31)
        }
      }
    }
  }
})

test('A step rolls off the toes and flexes the wrist before landing flat',()=>{
  const m=cat()
  m.walk=1
  for(const leg of m.feet){
    const {front,d,mesh}=leg
    const heelAt=phase=>{
      m.cycle=(phase+2-(front?.8:0)-(d>0?.5:0))%1
      poseLegs(m,0,0)
      const {position,uv}=mesh.geometry.attributes
      let heel=Infinity
      for(let k=0;k<position.count;k++){
        if(uv.getY(k)<.22&&position.getZ(k)<-.04)heel=Math.min(heel,position.getY(k))
      }
      return heel+mesh.position.y
    }
    assert.ok(heelAt(.35)<.02)
    assert.ok(heelAt(.595)>.04)
    assert.ok(heelAt(.72)>.16)
    assert.ok(heelAt(0)<.02)
  }
})

test('Stretching unfolds both haunches and returning to rest restores every vertex',()=>{
  const m=cat()
  poseLegs(m,0,0)
  const vertices=()=>m.feet.map(({mesh})=>mesh.geometry.attributes.position.array.slice())
  const start=vertices()
  assert.equal(poseLegs(m,0,0,0,{stretch:1,guard:0,left:0,right:0}),0)
  for(const {mesh,front} of m.feet){
    if(!front)assert.ok(new Box3().setFromObject(mesh).max.y>1)
    assert.ok(mesh.geometry.attributes.normal.array.every(Number.isFinite))
  }
  poseLegs(m,0,0)
  assert.deepEqual(vertices(),start)
})

function tailRig(long=false,side=1){
  return {tail:createTail(long),body:new Group(),trunk:new Group(),side,nap:0,walk:0,cycle:0}
}

test('Tail bends without stretching, clipping the floor or swapping meshes at nap time',()=>{
  for(const side of [-1,1])for(const long of [false,true]){
    const m=tailRig(long,side)
    const {mesh}=m.tail
    const {position,uv}=mesh.geometry.attributes
    const tip=new Vector3()
    let length
    for(let i=0;i<=80;i++){
      const walk=m.walk=Math.max(0,1-i/40),nap=m.nap=Math.max(0,i/40-1)
      m.trunk.position.set(side*.19*nap,.68+.26*walk-.23*nap,-.08-.12*nap)
      m.trunk.scale.set(1-.17*walk+.41*nap,1-.34*walk-.38*nap,1+.68*walk+.2*nap)
      m.cycle=i/40
      poseTail(m,i/60,false)
      assert.equal(mesh,m.tail.mesh)
      assert.ok(new Box3().setFromObject(mesh,true).min.y>=0)
      // Take the midpoint between opposite vertices of each ring.
      let total=0,start,previous
      for(let j=0;j<position.count;j++){
        if(uv.getY(j)===0)start=new Vector3().fromBufferAttribute(position,j)
        if(uv.getY(j)!==.5)continue
        const point=new Vector3().fromBufferAttribute(position,j).lerp(start,.5)
        if(previous)total+=point.distanceTo(previous)
        previous=point
      }
      length??=total
      assert.ok(Math.abs(total-length)<1e-4)
      previous.add(mesh.position)
      if(i)assert.ok(previous.distanceTo(tip)<.2)
      tip.copy(previous)
    }
    assert.ok(tip.y<.3&&tip.z>.8)
  }
})

test('A turn trails through the tip while the tail root stays fixed to the hips',()=>{
  const m=tailRig()
  m.walk=1
  m.trunk.position.y=.94
  const {mesh}=m.tail
  const v=mesh.geometry.attributes.position
  const tip=()=>new Vector3().fromBufferAttribute(v,v.count-1)
  poseTail(m,0,false)
  const root=mesh.position.clone(),before=tip()
  m.body.rotation.y=.72
  poseTail(m,1/60,false)
  assert.deepEqual(mesh.position,root)
  assert.ok(tip().x>before.x+.15)
  poseTail(m,1,true)
  const still=tip()
  poseTail(m,2,true)
  assert.deepEqual(tip(),still)
})
