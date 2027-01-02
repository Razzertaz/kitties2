import {gardenBeat,gardenSeats,gardenPath} from './garden-pose.mjs'
import {paintFur,specialFur} from './coats.mjs'
import {cafeFrame,gardenFrame,floorDepth,floorRow} from './framing.mjs'
import * as T from 'three'
import {createLeg,poseLegs,headGeometry,torsoGeometry,earGeometry,noseGeometry,createTail,poseTail} from './cat-model.mjs'
import {advancePose,headAngles,livingPose,pairGait,batPose,tablePounce} from './pose.mjs'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {catalogue} from './catalogue.mjs'
import {trophyFactory} from './trophy-model.mjs'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

const {sin,cos,PI}=Math, tau=2*PI
const wood='#965132', oak='#d7894f', ivory='#fff0ce', teal='#277a76', rose='#e36152', dark='#352538', gold='#ffbc4c'
const scene=new T.Scene(), camera=new T.OrthographicCamera(-8,8,4.75,-4.75,.1,150)
const canvas=document.createElement('canvas')
const gl=canvas.getContext('webgl2',{antialias:true,alpha:false})
const renderer=gl && new T.WebGLRenderer({canvas,context:gl,antialias:true})
const sky=new T.HemisphereLight('#fff5ed','#ffcfcb',1.85)
const sun=new T.DirectionalLight('#fff0cb',2.05)
sun.position.set(-6,10,-3)
const keyLight=new T.DirectionalLight('#fff0dd',1.22)
keyLight.position.set(4,5,7)
scene.add(keyLight)
if(renderer){
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=T.PCFShadowMap
  Object.assign(sun.shadow.camera,{left:-10,right:10,bottom:-9,top:9,near:.1,far:30})
  sun.shadow.normalBias=.018
  sun.shadow.bias=-.0002
  sun.shadow.radius=3.5
}
function lightModel(p){
  p.traverse(o=>{
    if(o.isMesh && o.material.isMeshStandardMaterial){
      o.receiveShadow=true
      o.castShadow=true
    }
  })
}
scene.add(sky,sun)
const mats=new Map(), sphere=new T.SphereGeometry(1,24,16), cube=new T.BoxGeometry()
function material(color){
  if(typeof color!=='string') return color
  if(!mats.has(color)) mats.set(color,new T.MeshStandardMaterial({color,roughness:.79}))
  return mats.get(color)
}
function put(p,o,x,y,z){
  p.add(o);o.position.set(x,y,z);return o
}
const group=(p,x=0,y=0,z=0)=>put(p,new T.Group(),x,y,z)
function shape(p,g,c,x,y,z,w=1,h=1,d=1){
  const m=put(p,new T.Mesh(g,material(c)),x,y,z)
  m.scale.set(w,h,d);return m
}
const oval=(p,c,x,y,z,w,h=w,d=w)=>shape(p,sphere,c,x,y,z,w,h,d)
const box=(p,c,x,y,z,w,h,d,r=0)=>r?shape(p,new RoundedBoxGeometry(w,h,d,2,r),c,x,y,z):shape(p,cube,c,x,y,z,w,h,d)
const drum=(p,c,x,y,z,r,h,b=r,n=32)=>shape(p,new T.CylinderGeometry(r,b,h,n),c,x,y,z)
const tube=(p,c,r,...points)=>shape(p,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a))),16,r,8),c,0,0,0)
const solid=new T.MeshStandardMaterial({vertexColors:true,roughness:.78})
// Bake stationary pieces into one draw call per articulated part.
function bake(p,finish=solid){
  const pieces=[]
  for(const m of [...p.children]){
    if(!m.isMesh || !m.material.isMeshStandardMaterial || m.material.map || m.material.vertexColors)continue
    m.updateMatrix()
    const g=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone()
    g.applyMatrix4(m.matrix)
    if(!g.hasAttribute('color')){
      const rgb=new Float32Array(g.attributes.position.count*3)
      for(let i=0;i<rgb.length;i+=3)m.material.color.toArray(rgb,i)
      g.setAttribute('color',new T.BufferAttribute(rgb,3))
    }
    pieces.push(g);p.remove(m)
  }
  if(pieces.length)shape(p,mergeGeometries(pieces),finish,0,0,0)
  return p
}
function discard(p){
  p.removeFromParent()
  p.traverse(o=>{
    if(o.isInstancedMesh)o.dispose()
    if(o.geometry && o.geometry!==sphere && o.geometry!==cube)o.geometry.dispose()
    if(o.material?.userData.local){o.material.map?.dispose();o.material.dispose()}
  })
}
function painted(p,w,h,x,y,z,draw,resolution=1){
  const card=document.createElement('canvas')
  card.width=768*resolution;card.height=512*resolution
  const context=card.getContext('2d')
  context.scale(resolution,resolution);draw(context)
  const map=new T.CanvasTexture(card);map.colorSpace=T.SRGBColorSpace
  const mat=new T.MeshBasicMaterial({map,transparent:true})
  mat.userData.local=true
  return shape(p,new T.PlaneGeometry(w,h),mat,x,y,z)
}
const shadowMat=new T.MeshBasicMaterial({transparent:true,opacity:.18,color:'#552333',depthWrite:false})
function shadow(p,x,z,w,d,y=.012){
  oval(p,shadowMat,x,y,z,w,.008,d)
  oval(p,shadowMat,x,y+.005,z,w*.76,.008,d*.78)
}
function pot(p,x,y,z,k=1){
  const g=group(p,x,y,z);g.scale.setScalar(k)
  drum(g,'#cb6243',0,.32,0,.39,.61,.27)
  drum(g,'#ffb476',0,.6,0,.43,.13)
  drum(g,wood,0,.68,0,.36,.04)
  for(let i=0;i<11;i++){
    const a=2.4*i,b=i*.038
    const l=oval(g,['#377761','#75a852','#aaca66'][i%3],sin(a)*b,1.35-b,cos(a)*b,.17,.56,.11)
    l.rotation.order='YXZ';l.rotation.y=a;l.rotation.x=b*3.6
  }
  bake(g)
}
function dish(p,x,y,z,c){
  drum(p,c,x,y+.14,z,.31,.26,.4)
  drum(p,ivory,x,y+.28,z,.34,.06)
  drum(p,wood,x,y+.316,z,.29,.02)
  for(let i=0;i<7;i++)oval(p,i%2?oak:gold,x+.18*sin(i),y+.34,z+.18*cos(i),.084,.057,.085)
}
function cup(p,x,y,z,c){
  drum(p,c,x,y+.19,z,.215,.38,.16)
  drum(p,'#653530',x,y+.388,z,.18,.01)
  shape(p,new T.TorusGeometry(.117,.038,8,16),c,x+.21,y+.21,z)
}
function pawPrint(p,x,y,z,k,c){
  oval(p,c,x,y,z,k,.009,k*.76)
  for(let i=-1.5;i<2;i++)oval(p,c,x+i*k*.72,y,z-k*(1.45-.25*i*i),k*.31,.009,k*.42)
}
function rug(p,x,z,w,d,c){
  const g=group(p,x,0,z)
  for(const [i,col] of [c,ivory,c,ivory,c].entries()){
    const m=drum(g,col,0,.012+i*.009,0,w-i*.12,.012,w-i*.12,96)
    m.scale.z=d/w
  }
  for(let i=0;i<48;i++){
    const a=i/48*tau
    box(g,ivory,(w-.69)*cos(a),.061,(w-.69)*d/w*sin(a),.12,.012,.12).rotation.y=.785
  }
  const motif=group(g)
  pawPrint(motif,0,.066,.23,.49,ivory)
  bake(motif);g.userData.motif=motif
  bake(g)
  return g
}
const diners=[]
function regular(p,seat,slot,level){
  const x=(seat/9.6-50)*.136
  const chair=group(p,x,0,-3.39)
  const skin=visitorSkin[slot],shirt=visitorColors[slot],hair=['#733c32','#39283b','#c36a32'][slot]
  const pants=['#41415a','#354e60','#604058'][slot]
  // A low bentwood chair with a padded seat and splayed feet.
  shadow(chair,0,.26,.68,.77)
  for(const d of [-1,1]){
    for(const z of [-1,1])
      tube(chair,wood,.058,[d*.51,.02,z*.42],[d*.47,.39,z*.37],[d*.45,.68,z*.35])
    tube(chair,oak,.062,[d*.46,.65,-.35],[d*.54,1.43,-.44],[d*.49,1.74,-.45])
    tube(chair,wood,.037,[d*.49,.3,-.39],[d*.49,.3,0],[d*.49,.3,.39])
  }
  box(chair,wood,0,.64,0,1.11,.12,.92,.055)
  box(chair,'#e6a14e',0,.74,0,1.04,.15,.87,.073)
  box(chair,oak,0,1.64,-.44,1.17,.35,.13,.06)
  box(chair,'#efb861',0,1.67,-.36,1.05,.21,.05,.024)
  for(const d of [-1,1]){
    const knee=.225*d,foot=.26*d
    tube(chair,pants,.147,[d*.17,.95,-.1],[d*.2,.957,.3],[knee,.918,.59],[foot,.69,.66],[foot,.31,.62])
    drum(chair,ivory,foot,.26,.62,.107,.18)
    drum(chair,shirt,foot,.29,.62,.11,.041)
    const shoe=box(chair,dark,foot,.14,.735,.297,.21,.51,.099)
    shoe.rotation.y=d*.13
    box(chair,'#cf9566',foot,.062,.735,.302,.073,.52,.034).rotation.y=d*.13
    oval(chair,shirt,foot,.211,.79,.119,.047,.085)
  }
  oval(chair,pants,0,.96,0,.405,.21,.32)
  oval(chair,shirt,0,1.395,.015,.464,.525,.335)
  drum(chair,skin,0,1.876,.05,.18,.26)
  drum(chair,ivory,0,1.815,.037,.24,.082,.281)
  for(const d of [-1,1]){
    tube(chair,shirt,.129,[d*.314,1.66,.08],[d*.488,1.55,.24],[d*.5,1.49,.44])
    if(d===-1&&level)continue
    tube(chair,shirt,.115,[d*.5,1.49,.44],[d*.432,1.49,.61],[d*.334,1.47,.74])
    oval(chair,skin,d*.283,1.46,.794,.137,.097,.129)
    oval(chair,skin,d*.19,1.49,.78,.062,.059,.069)
  }
  const head=group(chair,0,2.24,.095)
  const eyes=group(head,0,0,.44)
  oval(head,hair,0,.068,-.113,.545,.56,.47)
  oval(head,skin,0,0,0,.487,.491,.449)
  for(const d of [-1,1]){
    oval(head,skin,d*.467,-.018,.012,.097,.132,.093)
    oval(head,'#dc8269',d*.47,-.021,.067,.053,.08,.046)
    oval(head,'#e78a74',d*.256,-.11,.35,.084,.043,.027).rotation.y=d*.53
    oval(eyes,dark,d*.172,0,-.021,.04,.063,.029)
    oval(eyes,ivory,d*.172-.009,.023,.003,.012)
    tube(head,hair,.016,[d*.118,.115,.427],[d*.177,.139,.404],[d*.228,.128,.379])
    if(slot===0){
      shape(head,new T.TorusGeometry(.144,.017,8,28),dark,d*.172,.001,.465)
      tube(head,dark,.014,[d*.318,.01,.464],[d*.45,.04,.255],[d*.483,.045,.02])
    }
  }
  oval(head,skin,0,-.061,.434,.046,.039,.043)
  tube(head,'#853f3c',.015,[-.094,-.145,.422],[0,-.18,.425],[.094,-.145,.422])
  if(slot===0){
    box(head,dark,0,.004,.465,.083,.028,.027)
    oval(head,hair,-.135,.338,.22,.398,.157,.187).rotation.z=.34
    oval(head,hair,.316,.291,.205,.211,.134,.167).rotation.z=-.66
    oval(head,hair,0,.474,-.339,.269,.23,.234)
  }else if(slot===1){
    for(let i=0;i<9;i++){
      const a=i*PI/8
      oval(head,hair,.434*cos(a),.137+.322*sin(a),.188,.141,.129+.023*cos(i*4),.15)
    }
  }else{
    oval(head,teal,0,.388,-.045,.528,.298,.487)
    drum(head,'#6bbda0',0,.318,0,.544,.146,.551)
    oval(head,gold,0,.689,-.046,.102)
  }
  let arm,drink
  if(level){
    drum(chair,ivory,-.17,1.38,.88,.291,.04,.235)
    arm=group(chair,-.5,1.49,.44)
    tube(arm,shirt,.113,[0,0,0],[.006,.017,.19],[.04,.062,.35])
    oval(arm,skin,.076,.094,.418,.106,.106,.089)
    drink=group(arm,.33,.09,.44)
    const glaze=level===2?teal:ivory
    drum(drink,glaze,0,0,0,.186,.35,.138)
    drum(drink,'#633827',0,.177,0,.162,.009)
    drum(drink,level===2?gold:shirt,0,.069,0,.176,.045)
    shape(drink,new T.TorusGeometry(.09,.029,8,18),glaze,-.186,0,0)
    bake(drink);bake(arm)
  }
  bake(eyes);bake(head);bake(chair)
  return {seat,slot,chair,head,eyes,arm,drink,sip:0}
}
const watched=new T.Vector3()
function watchCats(cats,activity,t,dt,reduced){
  for(const guest of diners){
    const {seat,slot,head,eyes,chair,arm,drink}=guest
    const cat=guestFocus(cats,activity,seat,slot,reduced)
    const q=t+slot*3.71
    const active=cat&&activity.actions.get(cat.id)?.phase?.guestX===seat
    const blend=reduced?1:1-Math.exp(-dt*5)
    let yaw=0,pitch=.12
    if(cat&&!reduced){
      models.get(cat.id).head.getWorldPosition(watched)
      const dx=watched.x-chair.position.x,dz=Math.max(.4,watched.z-chair.position.z-head.position.z)
      yaw=limit(Math.atan2(dx,dz),.78)
      pitch=limit(Math.atan2(head.position.y-watched.y,Math.hypot(dx,dz)),.38)
    }
    if(arm){
      const phase=q%11
      const lift=reduced||active?0:smoothToy((phase-6)/.88)*smoothToy((8.8-phase)/.88)
      guest.sip=lerp(guest.sip,lift,reduced?1:1-Math.exp(-dt*10))
      arm.rotation.x=-.78*guest.sip
      drink.rotation.x=.59*guest.sip
    }
    const sip=guest.sip
    head.rotation.order='YXZ'
    head.rotation.y=lerp(head.rotation.y,lerp(yaw,-.24,sip),blend)
    head.rotation.x=lerp(head.rotation.x,lerp(pitch+(reduced?0:.026*sin(q*2)),.145,sip),blend)
    head.rotation.z=reduced?0:.055*sin(q*1.35)*(1-sip)
    eyes.scale.y=reduced?1:1-.92*Math.max(sip,Math.max(0,1-Math.abs(q%4.7-2.9)/.135))
  }
}
let mat,bed,room,boat,yarn,yarnShade,spoon,key,particles,glints,steam,beacon,lanterns
// Decoration is deterministic and never consumes the game's random draws.
function timber(p,night,dusk){
  const floor=painted(p,60,48.95,0,.001,19.93,ctx=>{
    ctx.scale(.4,.4);ctx.translate(576,0)
    const shade=ctx.createRadialGradient(350,168,40,384,215,412)
    shade.addColorStop(0,'#ffecb600')
    shade.addColorStop(.58,'#83312019')
    shade.addColorStop(1,night?'#180f33cf':'#62203190')
    ctx.fillStyle=shade;ctx.fillRect(-576,0,1920,1280)
    ctx.lineWidth=.65
    for(let i=0;i<55;i++){
      const y=i*512/22
      for(let j=0;j<43;j++){
        const x=(i*131+j*57)%1920-576,v=y+2+((j*11+i*17)%19)
        ctx.strokeStyle=j%3?'#8f432520':'#fff3bd39'
        ctx.beginPath();ctx.moveTo(x,v)
        ctx.bezierCurveTo(x+21,v+2,x+35,v-2,x+49+j,v)
        ctx.stroke()
      }
      for(let j=-4;j<9;j++){
        const x=384+(j-2.5+.5*(i%2))*153.6+5
        ctx.fillStyle='#79382559'
        for(const v of [5,18]){
          ctx.beginPath();ctx.arc(x,y+v,.83,0,tau);ctx.fill()
        }
      }
    }
    if(!night){
      ctx.transform(1,0,.37,1,-55,0)
      const glow=ctx.createLinearGradient(0,20,0,389)
      glow.addColorStop(0,dusk?'#ffcd7399':'#fff5bf77')
      glow.addColorStop(1,'#ffebae00')
      ctx.fillStyle=glow
      for(let i=0;i<4;i++)ctx.fillRect(164+i*111,12,101,395)
    }
  })
  floor.rotation.x=-PI/2
  floor.material.depthWrite=false
}
function shoreline(p,night,dusk){
  const village=group(p,0,-.8,-11.65)
  const roofs=['#c55043','#387575','#965a4d']
  const gable=new T.Shape()
  gable.moveTo(-.22,0);gable.lineTo(.22,0);gable.lineTo(0,.18)
  for(let i=0;i<10;i++){
    const x=i*.49-1.6,h=.32+.32*(.5+.5*sin(i*7.8))
    const y=.08+.21*cos(i*.75)
    const walls=[ivory,'#ffbd77','#ed9680','#f4e3ba']
    box(village,night?'#536080':walls[i%4],x,y+h/2,0,.44,h,.43)
    shape(village,new T.ShapeGeometry(gable),night?'#536080':walls[i%4],x,y+h,.215)
    for(const d of [-1,1]){
      box(village,night?'#323b62':roofs[i%3],x+d*.126,y+h+.088,0,.341,.06,.52).rotation.z=-d*.68
      box(village,night||dusk?'#ffe798':'#406b71',x+d*.097,y+h*.68,.219,.067,.1,.02)
    }
    box(village,roofs[i%3],x+.09,y+h+.11,-.08,.068,.25,.07)
    box(village,teal,x,y+.095,.22,.088,.19,.02)
  }
  bake(village)
  glints=group(p)
  for(let i=0;i<2;i++){
    const row=group(glints)
    const col=basic(night?'#92bdd2':dusk?'#ffde95':'#befff6')
    col.transparent=true;col.opacity=.68
    const ripples=put(row,new T.InstancedMesh(cube,col,18),0,0,0)
    for(let n=0;n<18;n++){
      const x=(n*3.79+i*2.37)%11-5.5,z=-8.05-(n*1.73+i)%3.1
      ripples.setMatrixAt(n,new T.Matrix4().makeScale(.12+.14*(1+sin(n)),.009,.045).setPosition(x,-.862,z))
    }
  }
}
function halo(p,x,y,z,size,color){
  const glow=painted(p,size,size,x,y,z,ctx=>{
    ctx.scale(1.5,1)
    const g=ctx.createRadialGradient(256,256,1,256,256,256)
    g.addColorStop(0,color+'c0');g.addColorStop(.34,color+'50');g.addColorStop(1,color+'00')
    ctx.fillStyle=g;ctx.fillRect(0,0,512,512)
  },.25)
  glow.material.depthWrite=false
  glow.material.blending=T.AdditiveBlending
  return glow
}
const basic=color=>{
  const m=new T.MeshBasicMaterial({color})
  m.userData.local=true
  return m
}
// The cabinet itself is baked into the room. Crown trophies keep moving parts.
const cabinet={x:7,y:2.37,z:-4.13,width:2.68,height:3.12}
const crownModels=[]
const makeTrophy=trophyFactory({group,shape,oval,drum,tube,bake})
function trophyModel(index){
  const {color,shape}=awardTheme(index)
  return makeTrophy({color,crest:trophyShapes[shape],grand:trophySlots[index].row<0,
    cat:index===whiteNeko||index===goldenNeko,royal:index===goldenNeko})
}
// A single off-screen pass lets the cabinet and its close-up share a WebGL context.
function inspectTrophy(stage,index,reduced){
  const world=new T.Scene(),lens=new T.OrthographicCamera(-1.22,1.22,1.22,-1.22,.1,18)
  lens.position.z=8
  const rim=new T.DirectionalLight('#ffdf9b',2.45)
  rim.position.set(1,2,-3)
  const key=new T.DirectionalLight('#fff8e9',2.14)
  key.position.set(-3,4,5)
  const model=trophyModel(index)
  world.add(model,key,rim,new T.HemisphereLight('#fff9ec','#f2bfaf',1.72))
  const picture=stage.querySelector('canvas'),ctx=picture.getContext('2d')
  const n=picture.width
  const target=new T.WebGLRenderTarget(n,n,{samples:4})
  target.texture.colorSpace=T.SRGBColorSpace
  const pixels=new Uint8Array(n*n*4),image=new ImageData(new Uint8ClampedArray(pixels.buffer),n,n)
  const clear=new T.Color()
  let yaw=0,pitch=.12,drag=null,changed=true,next=0
  // The café clock stops during dialogs. Keep the model's own movement
  // independent of both the room and the viewing angle chosen by the player.
  let elapsed=0,previous
  picture.addEventListener('pointerdown',e=>{
    if(e.button!==0||drag)return
    picture.setPointerCapture(e.pointerId)
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,yaw,pitch}
  })
  picture.addEventListener('pointermove',e=>{
    if(drag?.id!==e.pointerId)return
    yaw=drag.yaw+(e.clientX-drag.x)*.018
    pitch=limit(drag.pitch+(e.clientY-drag.y)*.012,1.28)
    changed=true
  })
  picture.addEventListener('lostpointercapture',()=>drag=null)
  function turn(direction){
    if(!direction){yaw=0;pitch=.12}
    else yaw+=direction*PI/6
    changed=true
  }
  stage.addEventListener('click',e=>{
    const control=e.target.closest('[data-turn]')
    if(control)turn(Number(control.dataset.turn))
  })
  picture.addEventListener('keydown',e=>{
    if(!['ArrowLeft','ArrowRight','Home'].includes(e.key))return
    e.preventDefault()
    turn(e.key==='Home'?0:e.key==='ArrowLeft'?-1:1)
  })
  function draw(time){
    if(!stage.isConnected||!stage.closest('dialog[open]')){
      target.dispose();discard(model)
      return
    }
    const playing=!stage.classList.contains('paused')
    if(playing&&previous!==undefined)elapsed+=Math.min(100,time-previous)
    previous=time
    if(changed||playing&&time>=next){
      model.rotation.set(pitch,yaw,0)
      model.userData.animate(elapsed*(reduced?.0005:.001))
      const before=renderer.getRenderTarget(),alpha=renderer.getClearAlpha()
      renderer.getClearColor(clear)
      try{
        renderer.setRenderTarget(target)
        renderer.setClearColor(0,0)
        renderer.render(world,lens)
        renderer.readRenderTargetPixels(target,0,0,n,n,pixels)
        ctx.putImageData(image,0,0)
      }finally{
        renderer.setRenderTarget(before);renderer.setClearColor(clear,alpha)
      }
      changed=false
      next=time+32
    }
    requestAnimationFrame(draw)
  }
  requestAnimationFrame(draw)
}
const crownSize=col=>(col===3||col===4) ? .238 : .164
const shelfY=row=>cabinet.y+1.06-row*2.09/(trophyRows-1)
function trophyPosition({row,col}){
  const {x,y,z}=cabinet
  return row<0?[x+(col-3.5)*.339,y+1.59+crownSize(col),z+.23]:
    [x+(col-(trophyColumns-1)/2)*2.4/trophyColumns,shelfY(row)+.182,z+.25]
}
function trophyPoint(index){
  const r=canvas.getBoundingClientRect()
  const v=new T.Vector3(...trophyPosition(trophySlots[index])).project(camera)
  return [r.left+(1+v.x)*r.width/2,r.top+(1-v.y)*r.height/2]
}
function trophyCabinet(p,s){
  const {x,y,z,width,height}=cabinet
  const trophies=placedTrophies(s)
  box(p,wood,x,y,z,width,height,.24,.08)
  box(p,'#183b43',x,y,z+.13,width-.18,height-.19,.06)
  for(const d of [-1,1]){
    box(p,oak,x+d*1.28,y,z+.19,.12,height,.28,.035)
    box(p,oak,x,y+d*1.52,z+.18,2.83,.14,.42,.045)
    box(p,gold,x,y+d*1.48,z+.4,2.72,.025,.02)
  }
  for(let row=0;row<trophyRows;row++){
    const shelf=shelfY(row)
    box(p,oak,x,shelf,z+.25,2.47,.05,.27)
    for(const trophy of trophies){
      if(trophy.row!==row)continue
      const [left,center]=trophyPosition(trophy)
      const {color,shape:kind}=trophy
      box(p,gold,left,shelf+.052,z+.25,.165,.056,.16)
      drum(p,gold,left,shelf+.116,z+.25,.027,.09,.047,8)
      const outline=new T.Shape(trophyShapes[kind].map(([u,v])=>new T.Vector2(u*.0075,-v*.0075)))
      const enamel=new T.ExtrudeGeometry(outline,{depth:.038,bevelSize:.005,bevelThickness:.006,bevelSegments:1})
      shape(p,enamel,color,left,center,z+.23)
      if(kind==='cup')for(const d of [-1,1])shape(p,new T.TorusGeometry(.032,.01,4,8),gold,left+d*.061,center+.025,z+.25)
    }
  }
  crownModels.length=0
  for(const trophy of trophies)if(trophy.row<0){
    const model=put(p,trophyModel(trophy.index),...trophyPosition(trophy))
    model.scale.setScalar(crownSize(trophy.col))
    crownModels.push({model,index:trophy.index,col:trophy.col})
  }
  // Mount the counter on the plinth, clear of the cups and top trim.
  box(p,wood,x,y-1.255,z+.38,1.34,.34,.15,.06)
  painted(p,1.18,.27,x,y-1.255,z+.47,ctx=>{
    ctx.scale(1,2.8);ctx.fillStyle='#ffdf86';ctx.textAlign='center'
    ctx.font='bold 174px Georgia';ctx.fillText(trophies.length+' / '+achievements.length,384,145)
  })
}
const railCenter=(i,count)=>[(i-(count-1)/2)*1.44,4.2,-3.08]
let wallRail
function postcardRail(room,s){
  wallRail=null
  if(!s.rail.length)return
  const p=wallRail=group(room)
  box(p,wood,0,4.8,-3.22,4.55,.09,.13,.025)
  for(const side of [-1,1])oval(p,gold,side*2.26,4.8,-3.22,.104)
  s.rail.forEach((id,i)=>{
    const card=s.cards.find(c=>c.id===id)
    const [x,y,z]=railCenter(i,s.rail.length)
    const tilt=[.072,-.054,.043][i]
    box(p,card.special?gold:ivory,x,y,z,1.22,1.25,.056,.025).rotation.z=tilt
    const photo=document.createElement('canvas')
    preview(photo,card,'portrait',-.24)
    painted(p,1.11,1.11,x,y+.015,z+.032,ctx=>{
      const gradient=ctx.createLinearGradient(0,0,0,512)
      gradient.addColorStop(0,card.special?'#3b2864':'#63c5c8')
      gradient.addColorStop(1,card.special?'#e984ac':'#fff4c6')
      ctx.fillStyle=gradient;ctx.fillRect(0,0,768,512)
      ctx.fillStyle='#ffef9f'
      ctx.beginPath();ctx.ellipse(604,111,85,57,0,0,tau);ctx.fill()
      if(card.special){
        ctx.font='bold 110px Georgia'
        ctx.fillText('✦',56,157);ctx.fillText('✦',638,360)
      }
      // The WebGL study is read from the bottom row up.
      ctx.scale(1,-1)
      ctx.drawImage(photo,-45,-554,858,572)
    },.5).rotation.z=tilt
    box(p,oak,x,4.77,-2.99,.115,.315,.13,.02)
    oval(p,gold,x,4.78,-2.91,.042)
  })
  bake(p)
}
function harbor(s){
  if(room)discard(room)
  const festival=s.sky==='lantern',flags=s.active.includes('bunting')
  const p=room=group(scene),night=s.sky==='night'||festival,dusk=s.sky==='golden'
  const theme=rooms[s.currentRoom-1]
  sky.color.set(night?'#c3c6ff':dusk?'#ffcdaf':'#fff5ed')
  sun.color.set(night?'#ffd097':dusk?'#ffb16b':'#fff0cb')
  sun.intensity=night?.58:2.4
  keyLight.intensity=night?.67:1.04
  sky.intensity=night?1.18:1.31
  const blue=night?'#263262':dusk?'#ff9585':'#78d2eb'
  scene.background=new T.Color(blue)
  // The sea and skyline sit beyond the open sash.
  painted(p,32,12,0,-.8,-13,ctx=>{
    const grad=ctx.createLinearGradient(0,40,0,310)
    grad.addColorStop(0,blue);grad.addColorStop(1,night?'#a079a2':dusk?'#ffe593':'#fff4cd')
    ctx.fillStyle=grad;ctx.fillRect(0,0,768,512)
    ctx.fillStyle='#fffae2'
    for(let i=0;i<55;i++){
      ctx.beginPath();ctx.ellipse(70+(i*113)%640,120+(i*51)%140,night?1:24,night?1:6,0,0,tau);ctx.fill()
    }
  })
  oval(p,basic(night?'#f0f7ff':'#fff4bc'),2.55,1.2,-11,.61)
  halo(p,2.55,1.2,-10.9,3,night?'#acdbff':'#ffdd88')
  shoreline(p,night,dusk)
  box(p,basic(night?'#355579':dusk?'#d58179':'#50bcc4'),0,-.96,-8.7,30,.12,9)
  for(let i=0;i<60;i++)oval(p,night?'#6687a3':dusk?'#ffc989':'#90e4df',i*3.71%17-8.5,-.88,-5-i*1.615%6,.12+i%4*.09,.012,.033)
  for(let i=0;i<7;i++)oval(p,night?'#434771':'#7cb3a1',i*3-9,-1.11,-11.6,2.5,.46+.25*cos(i*2),1.2)
  const lx=-2.62+.2*(s.currentRoom-1)
  oval(p,teal,lx,-1.12,-9.6,1.32,.42,.71)
  drum(p,ivory,lx,-.32,-9.6,.24,2.14,.42)
  for(let i=0;i<2;i++)drum(p,rose,lx,-.81+i*.86,-9.6,.37-.072*i,.38,.4-.072*i)
  drum(p,dark,lx,.79,-9.6,.39,.11)
  drum(p,basic('#ffe578'),lx,1.04,-9.6,.218,.44)
  drum(p,rose,lx,1.42,-9.6,.02,.4,.38)
  for(let j=0;j<8;j++){
    const a=j*PI/4
    drum(p,dark,lx+.28*sin(a),1.02,-9.6+.28*cos(a),.018,.46)
  }
  beacon=halo(p,lx,1.05,-9.22,1.84,'#ffcd62')
  boat=group(p,0,-.91,-10.04)
  box(boat,rose,0,.12,0,1.19,.25,.36,.12)
  drum(boat,wood,0,.68,0,.024,1.3)
  for(const i of [-1,1]){
    const sail=new T.Shape()
    sail.moveTo(.04*i,.31);sail.lineTo(.54*i,.31);sail.lineTo(.04*i,i<0?1.34:1.04)
    const m=basic(i<0?'#fff9e0':'#ffd36a');m.side=T.DoubleSide
    shape(boat,new T.ShapeGeometry(sail),m,0,0,0)
  }
  box(boat,ivory,0,.19,.187,1.1,.048,.02)
  for(let i=-1;i<=1;i++)oval(boat,dark,i*.26,.094,.185,.045,.045,.012)
  box(boat,rose,.124,1.32,0,.25,.107,.04)
  bake(boat)
  timber(p,night,dusk)
  lanterns=group(p)
  // Keep the paid starry sky clear even when the indoor festival décor is on.
  if(festival){
    for(let i=0;i<14;i++){
      const lamp=group(lanterns)
      drum(lamp,basic(i%3?'#ffb04e':'#ff8560'),0,0,0,.117,.31,.095,6)
      drum(lamp,wood,0,-.165,0,.09,.024)
      halo(lamp,0,0,.09,.95,'#ffb54d')
    }
  }
  if(festival||flags){
    tube(p,wood,.017,[-5.8,4.84,-3.78],[0,4.04,-3.78],[5.8,4.84,-3.78])
    for(let i=-9;i<=9;i++){
      const x=i*.594,y=4.04+.024*x*x
      const color=[gold,rose,teal,ivory][(i+12)%4]
      if(festival&&i%2===0){
        drum(p,wood,x,y-.11,-3.78,.023,.24)
        oval(p,basic(i%4?'#ff8b57':'#ffce68'),x,y-.45,-3.78,.245,.31,.235)
        for(const d of [-1,1])drum(p,dark,x,y-.45+.283*d,-3.78,.132,.068)
        halo(p,x,y-.45,-3.45,night?1.54:.77,'#ffb858')
      }else if(flags)drum(p,color,x,y-.2,-3.78,.209,.41,.002,3).rotation.y=.55
    }
  }
  if(s.active.includes("bell")){
      drum(p,wood,-6.37,2.14,-2.31,.228,.11)
      oval(p,gold,-6.37,2.25,-2.31,.18,.19,.18)
      oval(p,ivory,-6.37,2.46,-2.31,.061)
    }
  if(s.active.includes("guardian")){
      oval(p,gold,3.04,1.82,-4,.32,.42,.29)
      oval(p,gold,3.04,2.26,-4,.42,.33,.31)
      for(const d of [-1,1]){
        drum(p,gold,3.04+d*.24,2.58,-4,.018,.3,.135)
        oval(p,dark,3.04+d*.16,2.3,-3.71,.031)
      }
      oval(p,rose,3.04,2.11,-3.7,.054)
  }
  // Maple planks, wainscot, window and striped valance.
  // Continue the room past the original set on panoramic and tall screens.
  box(p,wood,0,-.21,26,110,.25,62)
  box(p,'#703e39',0,18,-4.88,110,24,.4)
  for(const d of [-1,1]){
    box(p,'#ecb678',d*23,3.58,-4.65,27,5.1,.38)
    box(p,teal,d*23,.65,-4.54,27,1.35,.31)
    box(p,oak,d*23,1.33,-4.26,27,.19,.61)
    for(let i=0;i<5;i++){
      const x=d*(10.15+3.46*i)
      box(p,wood,x,3.03,-4.32,.32,6.12,.37)
      for(const y of [2.4,3.96]){
        box(p,oak,x+d*1.72,y,-4.01,3.08,.13,.61)
        for(let j=0;j<7;j++){
          const tall=.55+.19*cos(j*5+i+y)
          box(p,[teal,rose,ivory,'#a24e3c'][j%4],x+d*(.57+j*.268),y+.06+tall*.5,-4.01,.25,tall,.34)
        }
      }
    }
    pot(p,d*9.91,0,-2.16,1.61)
  }

  box(p,wood,0,-.18,3.8,24,.23,19)
  for(let j=0;j<55;j++)for(let i=-6;i<=6;i++)
    box(p,['#e8a569','#f3b677','#eeb074','#edab6c'][(i+6+3*j)%4],i*4.8+j%2*2.4,-.062,j*.89-4.1,4.78,.12,.88,Math.abs(i)<3&&j<14?.028:0)
  box(p,teal,0,.66,-4.54,24,1.34,.31)
  for(let i=-18;i<=18;i++)box(p,'#438e84',i*.5,.66,-4.36,.45,1.16,.06)
  for(const y of [.13,1.33])box(p,oak,0,y,-4.26,23,.19,.61,.045)
  for(const i of [-1,1]){
    box(p,'#ffe0a6',i*7.7,3.8,-4.6,4,5.3,.46)
    for(const x of [5.82,3.89])box(p,ivory,x*i,3.74,-4.42,.21,4.65,.33)
    box(p,wood,i*5.98,3.6,-4.41,.16,4.5,.37)
  }
  // A timber lintel and string of lights frame the taller phone camera.
  box(p,wood,0,7.1,-4.43,24,3.5,.4)
  for(let i=0;i<6;i++)box(p,i%2?oak:'#c3804a',0,5.9+i*.48,-4.19,23,.46,.14)
  box(p,'#693735',0,5.8,-3.93,24,.17,.42,.04)
  for(let i=-2;i<=2;i++){
    const x=i*4
    tube(p,dark,.018,[x-2,6.69,-3.84],[x,6.12,-3.84],[x+2,6.69,-3.84])
    for(let j=-2;j<=2;j++){
      const y=6.12+.09*j*j
      drum(p,teal,x+j*.8,y-.05,-3.84,.045,.12)
      oval(p,basic('#ffec9c'),x+j*.8,y-.17,-3.84,.095,.13,.095)
    }
  }
  for(let i=-10;i<=10;i++){
    const c=i%2?ivory:rose
    box(p,c,i*.59,5.45,-4.1,.6,1.45,.32)
    oval(p,c,i*.59,4.73,-4.1,.3,.25,.16)
  }
  for(const x of [-4.84,4.84]){
    drum(p,wood,x,5,-2.83,.03,2.3)
    oval(p,basic('#fff0a4'),x,3.88,-2.83,.25)
    drum(p,teal,x,4.1,-2.83,.17,.45,.61)
    drum(p,gold,x,3.88,-2.83,.62,.06)
    drum(p,gold,x,4.38,-2.83,.105,.18)
    halo(p,x,3.8,-2.35,night?2.54:1.55,'#ffbc63')
  }
  if(night||dusk){
    for(const x of [-4.84,4.84]){
      const light=new T.PointLight('#ffb054',night?10:4,6,1.7)
      put(p,light,x,3.54,-2.61)
    }
  }
  pot(p,-3.45,1.43,-4,.79);pot(p,5.21,1.43,-4,.65)
  if(s.active.includes('plant')){
    pot(p,3.4,3.02,-3.8,.97)
    for(let i of [-1,1])box(p,wood,3.4+i*.25,4.13,-3.8,.028,2.34,.03).rotation.z=i*.22
  }
  for(const d of [-1,1]){
    const x=d*4.88,c=d<0?theme.left[1]:theme.right[1]
    shadow(p,x,-2.92,1.44,.85)
    for(const a of [-1,1])drum(p,wood,x+a*.81,.38,-2.8,.09,.75,.14)
    box(p,wood,x,.67,-2.88,2.39,.31,1.57,.14)
    box(p,c,x,.93,-2.88,2.37,.38,1.59,.18)
    box(p,c,x,1.32,-3.55,2.4,1.28,.34,.17)
    for(let a=-1;a<=1;a++)oval(p,ivory,x+.66*a,1.59,-3.37,.052)
  }
  // A small wall clock above the espresso machine.
  const clock=group(p,-7.18,3.86,-4.25)
  oval(clock,teal,0,0,0,.64,.64,.11)
  oval(clock,ivory,0,0,.08,.54,.54,.06)
  for(let i=0;i<12;i++)oval(clock,wood,.44*sin(i*PI/6),.44*cos(i*PI/6),.144,.027)
  for(const a of [-.65,1.1])box(clock,dark,.172*sin(a),.172*cos(a),.156,.04,.35,.024).rotation.z=-a
  oval(clock,rose,0,0,.19,.055)
  bake(clock)
  steam=group(p,-7.18,2.53,-2.06)
  if(coffeeLevel(s)){
    for(const d of [-1,1]){
      const mist=basic('#fff9eb')
      mist.transparent=true;mist.depthWrite=false
      tube(steam,mist,.014,[d*.31,0,0],[d*.36,.12,0],[d*.29,.22,0],[d*.32,.32,0])
    }
    // Espresso bar.
    for(let i=0;i<5;i++){
      box(p,'#aa6541',-7.9+i*.37,.95,-1.69,.325,1.58,.037,.018)
    }
    box(p,wood,-7.15,1,-2.7,1.89,2,2,.07)
    box(p,oak,-7.15,2,-2.7,2.16,.17,2.14,.06)
    box(p,teal,-7.18,2.63,-2.88,1.51,1.18,.94,.13)
    box(p,dark,-7.18,2.49,-2.39,1.22,.72,.26,.05)
    for(let d of [-1,1]){
      cup(p,-7.18+.31*d,2.1,-2.1,ivory)
      drum(p,gold,-7.18+.31*d,2.78,-2.19,.104,.21)
      cup(p,-7.18+.31*d,3.23,-2.94,rose)
    }
  }
  for(let i=0;i<3;i++){
    const bx=3.03+i*.214
    box(p,[rose,teal,gold][i],bx,1.72,-3.98,.2,.58+.12*i,.35,.02)
    box(p,ivory,bx,1.59,-3.79,.187,.055,.022)
  }
  trophyCabinet(p,s)
  pot(p,8.48,0,-2.39,1.14)
  mat=rug(p,0,1.75,4.94,3.41,s.active.includes('rug')?'#f39c38':s.currentRoom===1?'#459f96':theme.right[1])
  if(s.owned.includes('bench'))box(p,oak,0,.82,-3.76,3.67,.31,1.28,.11)
  bed=s.active.includes('cozy')?group(p,worldX(cozyCorner[0])):null
  if(bed){
    shadow(bed,0,0,1.48,.88)
    oval(bed,rose,0,.29,0,1.42,.41,.81)
    oval(bed,s.active.includes('blanket')?teal:ivory,0,.62,0,1.28,.15,.75)
    bake(bed)
  }
  diners.length=0
  const visitors=regularCount(s)
  spoon=group(p)
  if(visitors){
    const legX=visitors*.85+.19
    for(const d of [-1,1]){
      for(const z of [-3.02,-2.15])drum(p,wood,d*legX,.58,z,.083,1.16,.068)
      box(p,wood,d*legX,.32,-2.58,.1,.09,.92,.035)
    }
    box(p,oak,0,1.25,-2.58,visitors*1.7+1,.21,1.31,.1)
    guestSeats[visitors].forEach((x,i)=>diners.push(regular(p,x,i,coffeeLevel(s))))
    oval(spoon,'#d4e5e3',-.17,0,0,.142,.054,.099)
    box(spoon,'#d4e5e3',.13,0,0,.47,.055,.067)
    bake(spoon)
  }
  postcardRail(p,s)
  yarnShade=group(p)
  shadow(yarnShade,0,0,.39,.39)
  yarn=group(p)
  const color=['#f25c58','#427ddb','#ffa770','#e6ddfa'][s.ballColor]
  oval(yarn,color,0,0,0,.365)
  for(let i=0;i<8;i++)shape(yarn,new T.TorusGeometry(.363,.017,6,36),i%2?ivory:color,0,0,0).rotation.set(i*.3,i*.71,0)
  bake(yarn)
  particles=group(p)
  for(let i=0;i<27;i++)oval(particles,basic('#fff5c3'),sin(i*17)*7,0,cos(i*29)*3,.012+i%3*.006)
  bake(p)
  lightModel(p)
  // Keep the rear wall from blocking daylight across the entire floor.
  p.children.at(-1).castShadow=false
}

function furMaterial(part,coat){
  const card=document.createElement('canvas')
  card.width=part==='head'||part==='body'?512:256
  card.height=part==='head'?512:part==='body'?256:128
  const ctx=card.getContext('2d')
  ctx.scale(card.width/512,card.height/512)
  paintFur(ctx,part,coat)
  const map=new T.CanvasTexture(card)
  map.colorSpace=T.SRGBColorSpace
  const mat=new T.MeshStandardMaterial({map})
  if(coat.special){
    mat.emissiveMap=map
    mat.emissive.set(0xffffff)
    mat.emissiveIntensity=.19
    if(coat.special==='golden'){mat.metalness=.32;mat.roughness=.24}
  }
  mat.userData.local=true
  return mat
}
// Use the head's own UVs so even a blinking eye follows the exact cheek contour.
// Only the opening changes during a blink. The coat texture stays on the GPU.
function faceMaterial(coat,iris,lid){
  const mat=furMaterial('head',coat)
  const opening={value:1}
  mat.onBeforeCompile=shader=>{
    shader.uniforms.eyeOpening=opening
    shader.uniforms.irisColor={value:new T.Color(iris)}
    shader.uniforms.lidColor={value:new T.Color(lid)}
    shader.fragmentShader=`
      uniform float eyeOpening;
      uniform vec3 irisColor;
      uniform vec3 lidColor;
      float eyeMask(float radius){
        float edge=clamp(fwidth(radius)*0.55,0.008,0.65);
        return 1.0-smoothstep(1.0-edge,1.0+edge,radius);
      }
    `+shader.fragmentShader.replace('#include <emissivemap_fragment>',`
      #include <emissivemap_fragment>
      // The face is centred on the 512-unit coat map. Mirror the eyes but
      // keep the window reflection on the same side of both pupils.
      vec2 faceUV=(vMapUv-0.5)*512.0;
      vec2 cheek=vec2(abs(faceUV.x),faceUV.y);
      float muzzle=length((cheek-vec2(6.0,-54.0))/vec2(20.0,39.0));
      float blush=length((cheek-vec2(49.0,-51.0))/vec2(12.0,15.0));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.0,0.82,0.6),0.38*(1.0-smoothstep(0.35,1.26,muzzle)));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.96,0.27,0.23),0.48*(1.0-smoothstep(0.5,1.0,blush)));
      vec2 p=(cheek-vec2(34.0,-9.0))/vec2(16.0,43.0);
      float coverage;
      vec3 eye;
      if(eyeOpening>0.0){
        p.y/=eyeOpening;
        coverage=eyeMask(length(p));
        float iris=eyeMask(length((p+vec2(0.0,0.08))/0.88));
        float pupil=eyeMask(length((p-vec2(0.0,0.08))/vec2(0.67,0.73)));
        eye=mix(vec3(0.022,0.012,0.031),irisColor*(0.89-0.22*p.y),iris);
        eye=mix(eye,vec3(0.015,0.010,0.024),pupil);
        vec2 glint=(vec2(p.x*sign(faceUV.x),p.y)-vec2(-0.2,0.33))/vec2(0.155,0.14);
        eye=mix(eye,vec3(1.0,0.98,0.9),0.9*eyeMask(length(glint)));
      }else{
        // A relaxed downward curve for sleep, an upward arch for pets.
        float arch=(eyeOpening<0.0?-1.0:1.0)*(0.18-0.43*p.x*p.x);
        coverage=eyeMask(length(vec2(max(0.0,abs(p.x)-0.75),p.y-arch))/0.12);
        eye=lidColor;
      }
      diffuseColor.rgb=mix(diffuseColor.rgb,eye,coverage);
      totalEmissiveRadiance*=1.0-coverage;
    `)
  }
  return {mat,opening}
}
function kitten(c,id=field(c.g,c.sex)){
  const [col,,inherited,long,marks,points]=parts(id)
  const motif=specialPatterns[c.special]
  const palette=motif?.palette||specialFur[c.special]
  const pattern=palette?-1:inherited,white=palette?0:marks,point=palette?0:points
  const tip=palette?.[1]??fur[col%6],base=palette?.[0]??(point?pointCoats[col%6]:tip),patch=!palette&&col>=6?fur[col>=8?5:4]:null
  const mark=stripes[col%6],eye=palette?palette[2]:point?'#62cfff':col%2?'#8dddb1':'#ffce61'
  const root=group(scene),body=group(root),head=group(body,0,1.42,.09)
  const trunk=group(body),collar=group(body),shade=group(body)
  shadow(shade,0,.03,.87,.61,.025)
  const feet=[],ears=[]
  const side=c.id%2?1:-1
  const coat={special:c.special,motif,base,tip,patch,pattern,mark,white,ivory}
  const tailFur=palette||pattern>=0||patch?furMaterial('tail',coat):tip
  const tail=createTail(long,material(tailFur))
  body.add(tail.mesh)
  const hip=furMaterial('haunch',coat),arm=furMaterial('foreleg',coat)
  const torso=shape(trunk,torsoGeometry(long),furMaterial('body',coat),0,0,0)
  const face=faceMaterial(coat,eye,col===0?'#ead6ae':'#352538')
  shape(head,headGeometry(long),face.mat,0,0,0)
  for(const d of [-1,1]){
    const ear=group(head,d*.54,.388,-.061)
    shape(ear,earGeometry(tip),tip,0,0,0)
    ears.push(bake(ear))
    tube(head,dark,.015,[0,-.213,.832],[d*.064,-.278,.794],[d*.128,-.271,.758],[d*.173,-.228,.758])
    for(const i of [0,1])tube(head,col===0?ivory:'#684445',.011,
      [d*.586,-.207-.074*i,.505],[d*.851,-.181-.129*i,.493],[d*1.099,-.168-.201*i,.422])
    for(const front of [false,true]){
      const leg=createLeg(front,d,front?arm:hip)
      body.add(leg.mesh)
      feet.push(leg)
    }
  }
  shape(head,noseGeometry(),'#6b3540',0,-.177,.837)
  if(c.wear){
    const cloth=c.wear==='bow'?rose:'#64dbc0'
    oval(collar,cloth,0,.88,.032,.64,.144,.597)
    if(c.wear==='bow'){
      for(const d of [-1,1])oval(collar,cloth,d*.166,.849,.618,.161,.136,.09).rotation.z=d*.34
      oval(collar,gold,0,.85,.69,.096)
    }else box(collar,cloth,.22,.64,.572,.21,.56,.11,.053).rotation.z=.34
  }
  bake(head);bake(collar)
  const jaw=group(head,0,-.282,.781)
  oval(jaw,'#501f38',0,0,0,.097,.122,.042)
  oval(jaw,'#ff93a1',0,-.067,.026,.067,.041,.022)
  bake(jaw);jaw.visible=false
  const motes=group(root)
  motes.visible=false
  if(palette)for(let i=0;i<5;i++){
    const spark=group(motes)
    if(c.special==='sakura')oval(spark,basic('#ffb0ca'),0,0,0,.058,.094,.018)
    else for(const d of [0,1])shape(spark,new T.OctahedronGeometry(.093),basic(palette[2]),0,0,0,.32,1,.32).rotation.z=d*PI/2
  }
  if(palette){
    const light=palette[2]
    // Anchor ornaments to articulated parts so they follow naps and head turns.
    if(c.special==='cosmic'){
      const orbit=group(head,0,.74,0)
      orbit.rotation.set(.16,.05,-.21)
      for(const r of [1.01,1.12]){
        shape(orbit,new T.TorusGeometry(r,r>1.1?.014:.036,8,64),basic(r>1.1?light:'#ffcf76'),0,0,0).rotation.x=PI/2
      }
      oval(orbit,basic('#fff3bc'),.88,0,.5,.099)
    }else if(c.special==='golden'){
      for(let i=-1;i<=1;i++){
        const h=i===0?.34:.24
        drum(head,'#ffb62e',i*.195,.72,0,.012,h,.16)
        oval(head,basic(light),i*.195,.72+h/2,0,.05)
      }
    }else if(c.special==='sakura'){
      for(let i=0;i<5;i++)oval(head,'#fff3fa',.55+.125*sin(i*tau/5),.51+.125*cos(i*tau/5),.33,.092)
      oval(head,basic('#ffbf43'),.55,.51,.4,.072)
    }else if(c.special==='moonlight'){
      shape(head,new T.TorusGeometry(.165,.042,8,36,PI*1.48),basic(light),.04,.45,.56).rotation.z=PI*.26
    }else{
      for(let i=-1;i<=1;i++)shape(head,new T.OctahedronGeometry(.076),basic(light),i*.16,.44-.06*Math.abs(i),.57,1,i?1:1.75,1)
    }
  }
  const meal=group(root,0,0,.89);dish(meal,0,0,0,rose);bake(meal)
  const hearts=group(root)
  const heartShape=new T.Shape()
  heartShape.moveTo(0,-.14)
  heartShape.bezierCurveTo(-.32,.08,-.09,.22,0,.09)
  heartShape.bezierCurveTo(.09,.22,.32,.08,0,-.14)
  for(let i=0;i<3;i++)shape(hearts,new T.ShapeGeometry(heartShape),basic(i===1?'#ffbb7d':'#fa5c63'),0,0,0)
  const ring=shape(root,new T.TorusGeometry(.98,.023,7,72),basic('#fff2ae'),0,.036,0)
  ring.rotation.x=PI/2
  lightModel(root)
  return {root,body,trunk,torso,jaw,motes,shade,collar,side,head,tail,feet,ears,eyeOpening:face.opening,meal,ring,hearts,id,special:c.special,wear:c.wear}
}

function poseBody(m,q,sleep,eat,love,play,reduced,garden=null,life=null){
  const {walk,nap,cycle}=m
  const bob=.033*walk*Math.cos(cycle*2*tau)
  const breath=.016*Math.sin(q*(sleep?1.8:2.68))
  // Curl towards the resting tail, so it never sweeps through the sleeper.
  const side=garden?.tailSide??m.side
  const seated=poseLegs(m,play,bob,garden?.reach,life,side)
  m.torso.morphTargetInfluences[0]=seated
  m.body.rotation.y=m.yaw
  m.shade.scale.set(1-.25*walk,1,1+.69*walk+.23*nap)
  m.trunk.position.set(side*.19*nap,.68+.26*walk-.23*nap+bob,-.08-.12*nap)
  m.trunk.scale.set(1-.17*walk+.41*nap,1-.34*walk-.38*nap+breath,1+.68*walk+.2*nap)
  m.collar.visible=nap<.5
  m.collar.position.set(0,.14*walk+bob+.097*seated,.34*walk+.104*seated)
  m.collar.scale.set(1-.216*seated,1,1-.175*seated)
  m.collar.rotation.x=.18*walk
  m.head.rotation.set(...headAngles(sleep,nap,walk,q,eat,love,side))
  if(garden&&!sleep)m.head.rotation.y+=garden.gaze
  m.head.position.set(-side*.31*nap,(eat?1.08:1.42)-.15*walk-.62*nap+bob+.028*sin(2.4*q)*(1-nap),.09+.66*walk+.35*nap)
  if(!eat){
    m.head.position.y+=.115*seated
    m.head.position.z+=.171*seated
  }
  const blink=reduced?1:Math.min(1-(garden?.blink||0),Math.abs(q%4.5-2.5)*11)
  const opening=Math.min(blink,1-(life?.blink||0))
  m.eyeOpening.value=sleep?-1:nap>.55||love||opening<.2?0:opening
  m.ears.forEach((e,i)=>e.rotation.z=(i?-1:1)*(.33+.22*nap+(sleep?0:.26*Math.pow(Math.max(0,sin(q*3+i)),16))))
  if(life){
    const {bow,stretch,tilt,twist,lean,jump,pitch,look,twitch,mouth,face}=life
    m.trunk.rotation.set(.58*stretch,twist,twist*.31)
    m.trunk.position.y+=.19*stretch-.15*bow
    m.trunk.scale.y-=.31*stretch
    m.trunk.scale.x-=.16*stretch
    m.trunk.scale.z+=.69*stretch
    m.head.position.x+=lean
    m.head.position.y-=.49*stretch+.29*bow
    m.head.position.z+=.67*stretch+.17*bow+life.shift
    m.trunk.position.z+=life.shift*.62
    m.collar.position.z+=life.shift*.8
    m.collar.position.y-=.33*stretch+.22*bow
    m.collar.position.z+=.31*stretch
    m.head.rotation.x+=pitch
    m.head.rotation.z+=tilt
    m.head.rotation.y=m.head.rotation.y*(1-face)+look
    m.ears[0].rotation.z+=twitch
    m.ears[1].rotation.z-=.64*twitch
    m.jaw.visible=mouth>.08
    m.jaw.scale.y=mouth
    m.jaw.position.y=-.259-mouth*.056
    m.motes.visible=life.spark>0
    if(m.motes.visible)m.motes.children.forEach((star,i)=>{
      const phase=(q*.62+i*.2)%1
      star.position.set(1.33*sin(i*3.8+q*.7),1+phase*1.72,.72*cos(i*2+q))
      star.rotation.set(.4*sin(q),q,phase*5)
      star.scale.setScalar(life.spark*sin(PI*phase))
    })
    m.body.position.y=jump
    m.shade.position.y=-jump
  }
  poseTail(m,q,reduced,life,garden)
}

const models=new Map()
let zoom=0,spin=0,focus=false,previous=0,w=0,h=0
let pixelBudget=2350000
function setGraphics({pixels,shadow}){
  pixelBudget=pixels
  // Three.js allocates the shadow target lazily. Release the old size first.
  sun.shadow.map?.dispose()
  sun.shadow.map=null
  sun.castShadow=shadow>0
  if(shadow)sun.shadow.mapSize.set(shadow,shadow)
  if(w&&h)sizeCanvas()
}
function sizeCanvas(){
  renderer.setDrawingBufferSize(w,h,Math.min(2,devicePixelRatio,Math.sqrt(pixelBudget/(w*h))))
}
let manualX=null,drag=null,range=0,lastSelected=null,nextWalk=7600
const floor=new T.Plane(new T.Vector3(0,1,0),-.07)
const ray=new T.Raycaster()
// Compress the center on phones, retaining the actual positions of the chairs.
function insetFor(cats,compact){
  return cats.length<=3&&!compact?Math.max(0,2.72-Math.max(1.46,camera.right-1.36)):0
}
function mapX(x,inset){
  const near=Math.max(0,1-Math.abs(Math.abs(x)-2.72)/2.12)
  return x-Math.sign(x)*inset*near
}
function roomX(x,inset){
  // Inverse of the two straight segments on either side of the founder's seat.
  const a=Math.abs(x)
  if(!inset||a<=.60||a>=4.84)return x
  const side=Math.sign(x)
  return side*(a<2.72-inset?.6+(a-.6)*2.12/(2.12-inset):4.84-(4.84-a)*2.12/(2.12+inset))
}
const ripple=shape(scene,new T.RingGeometry(.87,1,44),basic('#fff9ce'),0,.085,0)
ripple.rotation.x=-PI/2
ripple.material.transparent=true
ripple.material.depthWrite=false
let calledAt=-Infinity,calledRoom=0
function callCat(ev){
  const rect=canvas.getBoundingClientRect()
  ray.setFromCamera(new T.Vector2((ev.clientX-rect.x)/rect.width*2-1,1-(ev.clientY-rect.y)/rect.height*2),camera)
  const hit=ray.ray.intersectPlane(floor,new T.Vector3())
  if(!hit||hit.z<-.6||hit.z>worldZ(120)||Math.abs(hit.x)>8.57)return
  const inset=insetFor(roomCats(s),activity.compact)
  const cat=byId(s,selected)
  if(activity.stroll(s,cat,Date.now(),roomX(hit.x,inset)/.136+50,floorRow(hit.z,framing.depth))){
    const [u,v]=activity.actions.get(cat.id).target
    ripple.position.set(mapX(worldX(u),inset),.085,worldZ(v))
    activity.chirp={x:u,id:cat.id,at:activity.time}
    jukebox.voice(cat)
    calledAt=activity.time
    calledRoom=s.currentRoom
    nextWalk=activity.time+11000
  }
}
const limit=(v,bound)=>Math.max(-bound,Math.min(bound,v))
const center=new T.Vector3(0,1.06,0),point=new T.Vector3()
function project(el,x,y,z){
  point.set(x,y,z).project(camera)
  el.style.left=(point.x+1)*50+'%';el.style.top=(1-point.y)*50+'%'
}
let framing,nearView=false,layoutChanged=false,barHeight=0,portraitScale=1
const worldX=x=>(x-50)*.136
const worldZ=y=>floorDepth(y,framing.depth)
function setNear(on){
  nearView=on;manualX=null;layoutChanged=true
  $('resetView').hidden=!on
}
function layoutCafe(width,height){
  const bar=$('profile')
  barHeight=bar.offsetHeight
  const bottom=barHeight+Math.max(10,parseFloat(getComputedStyle(bar).bottom)||0)+5
  framing=cafeFrame(width,height,bottom,nearView)
  camera.top=framing.half;camera.bottom=-camera.top
  camera.right=framing.right;camera.left=-camera.right
  // In landscape the top row may sit underneath the camera controls.
  const top=(1-((cabinet.y+2.07-framing.center)*cos(framing.pitch)-cabinet.z*sin(framing.pitch))/camera.top)*height/2
  const gap=(1-(cabinet.x-cabinet.width/2)/camera.right)*width/2
  const rightEdge=(1-(cabinet.x+cabinet.width/2)/camera.right)*width/2
  $('scene').closest('.layout').style.setProperty('--crown-gap',!nearView&&top<65&&rightEdge<196&&width>510?gap+'px':'0px')
  range=framing.range
  layoutChanged=false
}
function frame(s,cats,selected,activity,now){
  const stamp=[s.currentRoom,JSON.stringify(s.awards),s.pendingTrophies?.length||0,s.sky,s.active,s.owned,railStamp,s.ballColor,regularCount(s)].join('/')
  if(stamp!==key){harbor(s);key=stamp}
  if(!canvas.isConnected)$('view').replaceChildren(canvas)
  const width=canvas.parentElement.clientWidth,height=canvas.parentElement.clientHeight
  if(!width||!height)return
  const resized=width!==w||height!==h||!framing||camera.right!==framing.right
  if(resized){
    w=width;h=height
    sizeCanvas()
    setNear(false)
  }
  if(layoutChanged||barHeight!==$('profile').offsetHeight)layoutCafe(w,h)
  mat.position.z=1.75+framing.depth*.46
  mat.scale.z=1+framing.depth*.146
  mat.userData.motif.scale.z=1/mat.scale.z
  if(bed)bed.position.z=worldZ(cozyCorner[1])
  const t=s.reduced?0:activity.time/1000,dt=Math.min(.1,(now-previous)/1000)
  previous=now
  const wave=(activity.time-calledAt)/660
  ripple.visible=wave<1 && calledRoom===s.currentRoom && !s.reduced && !focus
  if(ripple.visible){
    ripple.scale.setScalar(.15+.65*Math.sqrt(wave))
    ripple.material.opacity=(1-wave)**2
  }
  const fitInset=insetFor(cats,activity.compact)
  const boardScale=1+Math.min(1,framing.depth/10)*(activity.compact?.14:cats.length<4?.45:.22)
  // Keep the drop close to the table even when the phone layout deepens the floor.
  activity.spoonRow=floorRow(1.15+Math.min(1.3,framing.depth*.15),framing.depth)
  activity.fitPair=(mid,u)=>roomX(mapX(worldX(mid),fitInset)+(u-mid)*.136*boardScale,fitInset)/.136+50
  if(activity.time>=nextWalk && !focus && !s.reduced && !drag && !activity.run){
    nextWalk=activity.time+8500+Math.random()*8000
    const free=cats.filter(c=>!activity.actions.has(c.id)&&c.seat%15<13)
    if(free.length && cats.length<=7){
      const c=free.find(c=>natureOf(s,c)===0&&Math.random()<.54)||free[Math.floor(Math.random()*free.length)]
      const [sx]=activity.position(c,now)
      activity.stroll(s,c,now,sx+(sx<50?1:-1)*(8+Math.random()*14),88+Math.random()*14)
    }
  }
  boat.position.x=1.86+1.42*sin(t*.17);boat.rotation.z=.066*sin(1.7*t)
  boat.position.y=-.91+.034*sin(1.7*t)
  glints.children.forEach((row,i)=>{
    row.position.x=.15*sin(t*.71+i*PI)
    row.children[0].material.opacity=.55+.23*sin(t*1.8+i*PI)
  })
  lanterns.children.forEach((lamp,i)=>{
    const phase=(i*.618+t*.049)%1
    lamp.position.set(i*4.354%10-5+.39*sin(t*.4+i),-.68+phase*6,-8.6+i%3)
    lamp.scale.setScalar(Math.min(1,phase*9,(1-phase)*9))
  })
  beacon.material.opacity=.35+.55*Math.pow(.5+.5*cos(t*1.6),5)
  steam.children.forEach((wisp,i)=>{
    const phase=(.54*t+i*.34+.21)%1
    wisp.position.set(.03*sin(5*t+i),.29*phase,0)
    wisp.material.opacity=.55*sin(phase*PI)
  })
  particles.children.forEach((v,i)=>v.position.y=(i*1.618+t*.13)%5)
  for(const [id,m] of models)if(!cats.some(c=>c.id===id)){discard(m.root);models.delete(id)}
  for(const c of cats){
    let m=models.get(c.id)
    if(!m||m.special!==c.special||m.wear!==c.wear||m.id!==field(c.g,c.sex)){
      if(m)discard(m.root)
      models.set(c.id,m=kitten(c))
    }
    const a=activity.actions.get(c.id),type=a?.type,play=activity.busy(c.id,now)==='play'
    const [u,v]=activity.position(c,now)
    let x=mapX(worldX(u),fitInset),z=worldZ(v)
    const run=activity.run,pass=play&&activity.swat(c.id)
    const table=play&&run.spoon&&run.id===c.id
    const stance=play&&activity.spoonStance(c.id)
    const elapsed=play?activity.time-run.at:0
    const ms=elapsed-(table?spoonTap:pass?.at||0)
    const beat=table||pass?toyBeat(ms):stance?toyBeat(-Infinity):null
    let origin=null
    if(stance)origin=stance.returning?home(c,now,activity.compact):stance.from
    else if(beat){
      if(ms<0)origin=table?run.start:pass.start
      else origin=home(c,now,activity.compact)
    }
    const travel=table?smoothToy(Math.min(elapsed,run.duration-elapsed)/725):stance?.travel??beat?.plant??0
    // The bed moves with the floor on tall screens. Step up near its rim.
    const onBed=bed && a?.seat===2?smoothToy(1.7-Math.hypot((x-bed.position.x)*.65,z-bed.position.z)):0
    const lift=Math.max(onBed,clamp((49-(origin?.[1]??v))/9)*(1-travel))
    const perch=onBed?.69:a?.seat===3?.9:1.04
    const sizeBoost=1+Math.min(1,framing.depth/10)*(activity.compact?.14:cats.length<4?.45:.22)*(1-lift)
    const scale=(adult(c,now)?1:.67)*(activity.compact?.83:cats.length<4?1.12:1)*sizeBoost
    const nature=natureOf(s,c)
    const together=type==='together'&&!s.reduced
    const exchange=together&&a.kind==='tag'?pawExchange(activity.time,a):null
    const pointerOffset=cursor==null||play?0:cursor-x
    const life=livingPose(activity.time,c.id,nature,a,s.reduced,exchange,pointerOffset)
    life.height=a?.height||0
    const asleep=type==='sleep'
    const sleep=life.nap||asleep && (a.seat===undefined || a.instant ||
      activity.time-a.start>=900 && a.until-activity.time>=900)
    let gait=null
    if(together){
      const startX=mapX(worldX(a.from[0]),fitInset)
      const endX=mapX(worldX(a.target[0]+a.side*a.span),fitInset)-a.side*a.span*.136*boardScale
      const heading=Math.atan2(endX-startX,worldZ(a.target[1])-worldZ(a.from[1]))
      gait=pairGait(activity.time,a,life.turn,heading)
    }
    let facing=0,aimYaw=0
    if(beat){
      const target=stance?.target??pass?.from
      const dir=table?(run.spoon.home[0]>480?-1:1):stance?.dir??pass.dir
      const bat=batPose(beat,dir,!!run.spoon,table,scale)
      const sx=mapX(worldX(origin[0]),fitInset),sz=worldZ(origin[1])
      const spotX=worldX(table?run.spoon.home[0]/9.6:target[0])
      const spotZ=table?-2.04:worldZ(target[1])-(run.spoon?0:.72)
      if(table){
        // Approach the edge, spring to the teaspoon, then land beside the table.
        const watching=travel
        const jump=tablePounce(ms,scale)
        x=lerp(lerp(sx,spotX-dir*1.35,watching),spotX-bat.dx,jump.reach)
        z=lerp(lerp(sz,-1.05,watching),spotZ-bat.dz,jump.reach)
        life.jump=jump.lift
        life.bow+=.66*jump.brace
        const follow=watching*smoothToy((ms-100)/480)
        life.look+=follow*limit((worldX(run.spoon.x/9.6)-x)*.24,.59)
        life.pitch+=follow*.35
        life.face=watching
      }else{
        const dx=spotX-bat.dx-sx,dz=spotZ-bat.dz-sz
        x=sx+dx*travel
        z=sz+dz*travel
        // A small weight shift should not trigger a running stride and
        // a full turn away from the toy as the cat settles back.
        const distance=Math.hypot(dx,dz)/scale
        if(distance<1.6){
          gait={yaw:lerp(-sx*.035,bat.yaw,travel),step:smoothToy(distance-.55)*sin(PI*travel)}
        }
        if(stance){
          // Hold hips and hind paws still. The eyes follow the passing spoon.
          const away=limit((run.spoon.x/9.6-target[0])*dir/20,1)
          life.look+=travel*dir*.24*away
          life.pitch+=travel*(.32-.14*away)
        }else life.pitch+=.28*beat.focus
        life.face=travel
      }
      facing=stance?smoothToy((travel-.42)/.58):beat.focus;aimYaw=bat.yaw
      if(beat.raise||beat.reach||beat.follow)life.bat=bat
      life.bow+=.19*beat.crouch+.11*beat.reach
      life.wag+=dir*(.37*beat.crouch-.3*beat.follow)
      life.tilt+=dir*(.09*beat.raise-.06*beat.follow)
      life.shift+=.044*beat.reach-.03*beat.crouch
      life.twitch+=.14*beat.follow
      if(facing&&!gait)gait={yaw:aimYaw,step:1-facing}
    }
    advancePose(m,x,z,activity.time,scale,sleep,s.reduced,gait)
    const chirp=activity.chirp
    if(chirp&&!s.reduced&&!sleep&&!play&&(!a||type==='stroll')){
      const since=(activity.time-chirp.at)/1000
      if(since<1.1){
        const beat=sin(PI*since/1.1)**2
        if(c.id===chirp.id)life.mouth=.52*Math.max(0,sin(PI*Math.min(1,since/.48)))
        else{
          life.look+=limit((chirp.x-u)*.026,.46)*beat
          life.twitch+=.29*beat
        }
      }
    }
    if(!adult(c,now)&&!s.reduced){
      life.tilt+=.09*m.walk*sin(m.cycle*tau)
      if(!table)life.jump+=.085*m.walk*Math.abs(sin(m.cycle*tau))
    }
    const love=type==='love',eat=type==='food' && !careWalking(a,activity.time) && m.walk<.25
    const q=t+c.id*2.7
    const swat=!play||beat ? 0 : run.reduced ? .72 : smoothToy(1-Math.abs(elapsed-run.contact)/245)
    m.root.position.set(x,.072+lift*perch,Math.max(-2.87,z))
    m.root.scale.setScalar(scale)
    poseBody(m,q,sleep,eat,love,swat,s.reduced,null,life)
    if(facing){
      const delta=aimYaw-m.yaw
      m.body.rotation.y+=facing*Math.atan2(sin(delta),cos(delta))
    }
    m.meal.visible=eat
    m.ring.visible=selected===c.id&&!focus&&!document.body.classList.contains('quiet')
    m.hearts.visible=love||life.joy>.15
    if(m.hearts.visible)m.hearts.children.forEach((heart,i)=>{
      const r=s.reduced?.45:((t*1.1+i/3)%1)
      heart.position.set((i-1)*.52+.08*sin(r*6),2.2+r*.95,.3)
      heart.rotation.x=-.3
      heart.scale.setScalar(Math.sin(r*PI)*(love?1:life.joy*.65))
    })
    const tag=$('pet'+c.id)
    if(tag){
      tag.classList.add('hit')
      tag.classList.toggle('active',selected===c.id)
      const msg=sleep?'z z z':eat?'Yum!':c.special?'★ '+c.name:c.name
      if(tag.dataset.name!==msg)tag.dataset.name=msg
      const size=(scale*100/camera.right)+'%'
      if(tag.style.getPropertyValue('--size')!==size)tag.style.setProperty('--size',size)
      tag.style.height=(scale*(112-29*m.nap)/camera.top)+'%'
    }
  }
  watchCats(cats,activity,t,dt,s.reduced)
  const target=models.get(selected)?.root
  $("zoom").disabled=!target
  if(lastSelected!==selected){manualX=null;lastSelected=selected}
  const smooth=s.reduced||drag||resized?1:1-Math.exp(-dt*9)
  zoom+=((focus&&target?1:0)-zoom)*smooth
  const margin=Math.max(0,camera.right-1.27)
  const offset=target?.position.x||0
  const autoX=offset-limit(offset,margin)
  const following=activity.busy(selected,now)
  const aim=limit(following?autoX:manualX??autoX,range)
  const floorY=framing.center
  if(focus && target)point.copy(target.position).y+=(1.02-.27*models.get(selected).nap)*target.scale.x
  else if(nearView&&target)point.set(aim,.92,target.position.z)
  else point.set(aim,floorY,0)
  center.lerp(point,smooth)
  const theta=zoom*spin
  portraitScale=Math.max(1,(target?.scale.x||1)/1.12)
  camera.zoom=1+zoom*(Math.min(camera.top/1.94,camera.right/1.84)/portraitScale-1)
  const pitch=framing.pitch*(1-zoom)+zoom*.245
  camera.position.set(sin(theta)*cos(pitch),sin(pitch),cos(theta)*cos(pitch)).multiplyScalar(70).add(center)
  camera.lookAt(center);camera.updateProjectionMatrix();camera.updateMatrixWorld()
  for(const [id,m] of models){
    const el=$('pet'+id),p=m.root.position
    if(!el)continue
    const hint=id===selected?'Hold to pet':'Select or hold to pet'
    if(el.title!==hint)el.title=hint
    el.style.zIndex=String(20+Math.round(p.z*2))
    project(el,p.x,p.y+m.root.scale.x*(1.18-.31*m.nap),p.z)
    const bottom=(1-point.y)/2+m.root.scale.x*(.56-.145*m.nap)/camera.top
    const above=bottom*h>h-(w<=640||h<=520?105:128)
    if(el.classList.contains('above')!==above)el.classList.toggle('above',above)
  }
  yarnShade.visible=yarn.visible=s.ballOut
  const [bx,by]=activity.ball
  yarn.position.set(worldX(bx),.43+activity.ballLift,worldZ(by)-.72)
  yarnShade.position.set(yarn.position.x,.066,yarn.position.z)
  yarnShade.scale.setScalar(1-.48*activity.ballLift)
  yarn.rotation.z=-activity.angle*PI/180
  if(yarn.visible)project($('tapYarn'),...yarn.position.toArray())
  const remaining=activity.run?.spoon?activity.run.duration-(activity.time-activity.run.at):Infinity
  const move=remaining>250&&activity.run?.spoon
  spoon.scale.setScalar(Math.min(1,Math.abs(remaining-250)/250))
  const fall=move?Math.min(1,Math.max(0,(activity.time-activity.run.at-spoonTap)/(spoonLand-spoonTap))):0
  spoon.position.set(worldX((move?.x??spoonHome(regularCount(s))[0])/9.6),
    1.43-1.335*fall*fall+(move?move.lift:0),move?lerp(-2.04,worldZ(fall<1?move.row:move.y/5.7),fall):-2.04)
  spoon.rotation.set(0,move ? .33-(move.angle+8)*PI/180 : .33,fall*2*PI+(move?move.lift*2:0))
  if(regularCount(s))project($('tapSpoon'),...spoon.position.toArray())
  if(wallRail){
    // The speech bubbles have a minimum size in CSS pixels. Leave space for
    // them on narrow phones while keeping the rail inside the camera frame.
    const unit=h*camera.zoom/(2*camera.top)
    const bubble=Math.max(12.5,Math.min(16,w*.02))
    const separation=.88*cos(pitch)-.31*sin(pitch)
    const lift=(.65*cos(pitch)+(bubble+3)/unit-separation)/cos(pitch)
    const headroom=center.y+(h*.5/unit-3.08*sin(pitch))/cos(pitch)-4.96
    wallRail.position.y=diners.length?Math.max(0,Math.min(lift,headroom,1.3)):0
  }
  s.rail.forEach((id,i)=>{
    const target=$('railPhoto'+id)
    if(!target)return
    const [x,y,z]=railCenter(i,s.rail.length)
    project(target,x,y+wallRail.position.y,z)
    target.style.width=1.27*50*camera.zoom/camera.right+'%'
    target.style.height=1.3*50*camera.zoom*cos(pitch)/camera.top+'%'
  })
  const targetCabinet=$('trophies')
  project(targetCabinet,cabinet.x,cabinet.y,cabinet.z+.24)
  targetCabinet.style.width=cabinet.width*50*camera.zoom/camera.right+'%'
  targetCabinet.style.height=cabinet.height*50*camera.zoom*cos(pitch)/camera.top+'%'
  for(const {model,index,col} of crownModels){
    model.userData.animate(s.reduced?0:t+col*.54)
    const target=$('crown'+index)
    if(target){
      project(target,...model.position.toArray())
      target.style.width=.339*50*camera.zoom/camera.right+'%'
      target.style.height=(crownSize(col)*2.45)*50*camera.zoom/camera.top+'%'
    }
  }
  project($('serveCoffee'),-7.18,2.63,-2.36)
  for(const {slot,chair} of diners){
    const bubble=$('tip'+slot)
    if(bubble)project(bubble,chair.position.x,3.32,chair.position.z)
  }
  renderer.render(scene,camera)
}
function closeup(on){
  focus=on;spin=0
  $('scene').classList.toggle('closeup',on)
  $('zoom').textContent=on?'Wide view':'Portrait'
}
function snapshot(){
  const ratio=renderer.getPixelRatio()
  renderer.setPixelRatio(1)
  renderer.setSize(1920,1140,false)
  const right=camera.right
  const originalZoom=camera.zoom
  camera.zoom=camera.top/1.94/portraitScale
  camera.right=camera.top*1920/1140;camera.left=-camera.right
  camera.updateProjectionMatrix()
  renderer.render(scene,camera)
  camera.zoom=originalZoom
  camera.right=right;camera.left=-right
  camera.updateProjectionMatrix()
  const a=document.createElement('a')
  a.href=canvas.toDataURL();a.download='Kitties-'+Date.now()+'.png';a.click()
  renderer.setSize(w,h,false)
  renderer.setPixelRatio(ratio)
}
let cursor=null
if(renderer){
  const area=document.getElementById('scene')
  document.getElementById('resetView').addEventListener('click',()=>setNear(false))
  area.addEventListener('pointerdown',ev=>{
    if(ev.button!==0||ev.target!==canvas)return
    drag={id:ev.pointerId,start:ev.clientX,y:ev.clientY,from:center.x,angle:spin}
    canvas.setPointerCapture(ev.pointerId)
  })
  area.addEventListener('pointerup',ev=>{
    if(drag?.id===ev.pointerId && !focus && !drag.moved && Math.abs(ev.clientY-drag.y)<8)callCat(ev)
  })
  area.addEventListener('lostpointercapture',ev=>{
    if(drag?.id===ev.pointerId)drag=null
  })
  area.addEventListener('pointermove',ev=>{
    if(drag?.id===ev.pointerId){
      const dx=ev.clientX-drag.start
      if(Math.abs(dx)>6){
        drag.moved=true
        if(focus){
          cancelPet()
          spin=limit(drag.angle+dx*.004,.68)
        }else{
          if(!nearView&&w/h<1.23){
            setNear(true);layoutCafe(w,h)
            drag.from=models.get(lastSelected)?.root.position.x||0
          }
          if(range)manualX=limit(drag.from-dx*camera.right*2/w,range)
        }
      }
    }
    const rect=area.getBoundingClientRect()
    cursor=center.x+2*camera.right*((ev.clientX-rect.x)/rect.width-.5)/camera.zoom
  })
  area.addEventListener('pointerleave',()=>cursor=null)
  document.body.classList.add('engine')
  window.harbor3D={setGraphics,trophyPoint,inspectTrophy,preview,frame,drawGarden,leaveGarden,closeup,snapshot,follow:()=>{manualX=null},turn:d=>spin=Math.max(-.68,Math.min(.68,spin+d))}
}

// Rose Garden. Reuse the café renderer, rigs and lighting materials.
let glasshouse=null
function makeGarden(s,nursery,narrow,stamp){
  const world=new T.Scene(),cam=new T.OrthographicCamera(-9,9,6,-6,.1,95)
  const frame='#276660',brass='#df9a4f',cream='#ffdfa1',pink='#cf3554',lilac='#9861a4'
  const wall=narrow?-8.3:-5.38,side=narrow?3.2:7.85
  world.background=new T.Color('#ffdfa0')
  world.add(new T.HemisphereLight('#fff7e2','#f9b294',1.72))
  put(world,new T.DirectionalLight('#ffdfaa',1.84),-7,10,-3)
  put(world,new T.DirectionalLight('#fff6f1',.88),3,6,9)
  const garden=group(world)
  const bud=new T.SphereGeometry(1,9,6)
  const leaf=(p,c,x,y,z,w,h,d)=>shape(p,bud,c,x,y,z,w,h,d)
  const bloom=(x,y,z,r,i)=>{
    const shade=[pink,'#ec645a','#ff9186','#ffce83'][i%4]
    for(let n=0;n<5;n++){
      const a=n*tau/5
      leaf(garden,shade,x+cos(a)*r*.49,y+sin(a)*r*.49,z,r*.57,r*.57,r*.56)
    }
    leaf(garden,i%2?pink:'#ffb561',x,y,z+r*.39,r*.42,r*.42,r*.47)
    leaf(garden,'#4d9763',x+r,y-r*.56,z,r*.9,r*.38,r*.39).rotation.z=.62
  }
  // Beyond the arches, a warm sky and a grove of cypress trees.
  painted(world,58,27,0,-4,-15,ctx=>{
    const g=ctx.createLinearGradient(0,241,0,371)
    g.addColorStop(0,'#e27775');g.addColorStop(.63,'#ffb481');g.addColorStop(1,'#ffeeaf')
    ctx.fillStyle=g;ctx.fillRect(0,0,768,512)
    ctx.fillStyle='#ffedcd85'
    for(let i=0;i<34;i++){
      ctx.beginPath();ctx.ellipse(80+i*67%600,196+i*23%190,28+i%5*7,4,0,0,tau);ctx.fill()
    }
  })
  oval(garden,basic('#fff7bc'),2.6,-1.34,-11.2,.76)
  halo(garden,2.6,-1.34,-10.65,5.6,'#ffca66')
  for(let i=-16;i<=16;i++){
    const x=i*1.04
    leaf(garden,'#68865f',x,-1.21,wall-2.75,1.56,1.24+.51*sin(i*1.2),1)
    if(i%3!==0)leaf(garden,i%2?'#378175':'#4a6955',x,-.37,wall-2.1,.49,1.46+.47*cos(i*7),.53)
  }
  box(garden,'#6d985d',0,-.17,wall+10.5,55,.29,23)
  for(let j=0;j<16;j++)for(let i=-9;i<=9;i++){
    const x=i*1.66+(j%2)*.83,z=wall+j*1.45
    drum(garden,nursery?['#c99378','#e6ac88','#df9c7d'][(i+j+9)%3]:['#a3bb76','#94b976','#a8bf82'][(i+j+9)%3],x,-.042,z,.944,.11,.944,6)
  }
  box(garden,frame,0,.4,wall,44,.83,.43)
  box(garden,cream,0,.85,wall,44,.14,.53)
  for(let i=-5;i<=5;i++){
    const x=i*3.4
    for(const d of [-1,1])drum(garden,frame,x+d*1.69,2.4,wall,.066,4.8)
    tube(garden,frame,.089,[x-1.68,2.8,wall],[x-1.42,3.98,wall],[x,4.81,wall],[x+1.42,3.98,wall],[x+1.68,2.8,wall])
    drum(garden,brass,x,2.74,wall,.034,3.68)
    box(garden,frame,x,2.8,wall,3.4,.08,.08)
    for(const d of [-1,1])box(garden,brass,x+d*.28,3.31,wall,.052,1.14,.061).rotation.z=d*.5
    for(let j=0;j<5;j++)leaf(garden,j%2?'#377355':'#579758',x+j*.68-1.38,.71,wall+.33,.7,.61+.24*sin(j+i),.54)
    for(let j=0;j<4;j++)bloom(x+j*.84-1.26,1.14+.15*cos(i*j),wall+.67,.175+.06*(j%2),i+j+8)
    if(Math.abs(i)<3){
      const lantern=group(garden,x,2.99,wall+.43)
      drum(lantern,brass,0,.75,0,.022,1.58)
      drum(lantern,basic('#ffdd81'),0,0,0,.17,.46,.22,6)
      drum(lantern,frame,0,.32,0,.05,.22,.28,6)
      drum(lantern,frame,0,-.26,0,.259,.095,.24,6)
      halo(lantern,0,0,.21,1.56,'#ffb763')
      bake(lantern)
    }
  }
  for(const d of [-1,1]){
    const x=d*side
    box(garden,frame,x,.2,2,.19,.52,19)
    for(let j=0;j<6;j++){
      const z=wall+j*2.7
      drum(garden,frame,x,2.23,z,.09,4.5)
      if(j===0)tube(garden,frame,.082,[x,3.7,z],[x*.86,5,z],[0,6.6,z])
      for(let k=0;k<4;k++){
        leaf(garden,k%2?'#2f774f':'#47874e',x,.55,z+k*.64,.56,.64+.24*cos(j+k),.71)
        bloom(x-d*.34,1+.18*sin(k*j),z+k*.64,.21,j+k)
      }
    }
    // A woven sling between the two brass-tipped hammock posts.
    const hammock=group(garden,d*(side-2.25),.02,wall+1.34)
    if(narrow)hammock.scale.setScalar(.58)
    for(const k of [-1,1]){
      drum(hammock,wood,k*1.66,.86,0,.074,1.73)
      oval(hammock,gold,k*1.66,1.74,0,.116)
    }
    for(let i=-6;i<=6;i++){
      const z=i*.063
      tube(hammock,i%3?ivory:nursery?lilac:rose,.049,[-1.65,1.58,0],[-1.07,.92,z],[0,.54+z*z,z],[1.07,.92,z],[1.65,1.58,0])
    }
    oval(hammock,nursery?'#bf92dc':'#f1997c',-.71,.85,0,.42,.18,.35).rotation.z=-.42
    bake(hammock)
  }
  const f=group(garden,0,.02,wall+1.67),drops=[]
  if(nursery||!s.owned.includes('fountain')){
    drum(f,oak,0,.35,0,.77,.71,.55,10)
    drum(f,brass,0,.68,0,.83,.13,.8,10)
    for(let i=0;i<9;i++){
      const a=2.4*i
      leaf(f,'#4d9469',.48*cos(a),.92,.48*sin(a),.29,.49,.25).rotation.z=-cos(a)
      bloom(.63*cos(a),1.37+.27*sin(a),wall+1.78+.48*sin(a),.27,i)
    }
  }else{
    for(const [y,r] of [[.28,1.24],[1.18,.74],[1.94,.37]]){
      drum(f,cream,0,y,0,r,.36,r*.66)
      drum(f,brass,0,y+.19,0,r+.04,.09)
      drum(f,'#52d5bf',0,y+.25,0,r-.066,.066)
    }
    drum(f,cream,0,1.07,0,.13,1.9,.27)
    oval(f,gold,0,2.36,0,.16)
    for(let i=0;i<10;i++){
      const a=i*tau/10
      const stream=group(f);stream.rotation.y=a
      tube(stream,'#85fff0',.035,[0,1.48,.63],[0,1.41,.92],[0,.49,1.08])
      const drop=oval(stream,basic('#e1ffff'),0,0,0,.049,.081,.05)
      drops.push(drop)
    }
  }
  if(narrow)f.scale.setScalar(.63)
  shadow(f,0,0,1.72,.99,.028)
  for(const d of [-1,1]){
    shadow(garden,d*(side-2.25),wall+1.36,narrow?1.03:1.77,.55,.033)
    for(let i=0;i<20;i++){
      const x=d*(side-1.11+.32*sin(i*43)),z=wall+2+i*.68
      if(i%3===0)shadow(garden,x,z,.26,.18,.024)
      for(let j=0;j<4;j++)leaf(garden,i%2?ivory:gold,x+.071*cos(j*PI/2),.069,z+.071*sin(j*PI/2),.072,.043,.071)
      leaf(garden,rose,x,.104,z,.057,.044,.057)
    }
  }
  bake(f);bake(garden);bud.dispose()
  const wings=[]
  if(s.owned.includes('pavilion')&&!nursery){
    for(let i=0;i<9;i++){
      const insect=group(world)
      for(const d of [-1,1]){
        const wing=group(insect)
        oval(wing,i%2?'#ff8b38':'#9f81da',d*.14,.06,0,.16,.18,.032)
        oval(wing,i%2?cream:'#ffa5b7',d*.108,-.083,0,.11,.13,.035)
        oval(wing,dark,d*.21,.13,.026,.042)
        bake(wing)
      }
      wings.push(insect)
    }
  }
  const petals=group(world)
  for(let i=0;i<37;i++)oval(petals,i%2?'#ffc9a2':'#ff8294',0,0,0,.068,.025,.048)
  const residents=new Map(),point=new T.Vector3()
  function draw(cats,pairs,s,t,w,h,layout){
    const {half:vertical,right:horizontal,cols,rows,scale,spacing,stride,origin,angle,center}=layout
    cam.left=-horizontal;cam.right=horizontal;cam.top=vertical;cam.bottom=-vertical
    cam.position.set(0,center/cos(angle)+30*sin(angle),30*cos(angle));cam.lookAt(0,center/cos(angle),0);cam.updateProjectionMatrix();cam.updateMatrixWorld()
    wings.forEach((g,i)=>{
      const a=i*13.4+t*(.34+.055*(i%4)),flutter=sin(t*(15+i*.43)+i)
      const hover=.5+.5*cos(a*2.7)
      g.position.set((side-1)*sin(a)+.21*sin(4*a),1.8+.66*hover+.095*flutter,wall+2.36+1.49*cos(a*1.8))
      g.rotation.set(-.37+.24*sin(a*3),.64*cos(a),-.32*cos(2*a))
      g.children.forEach((wing,j)=>wing.rotation.y=(j?1:-1)*(.61+flutter*.81))
    })
    petals.children.forEach((m,i)=>{
      const a=i*2.12+t*(.83+.09*(i%5)),fall=(i*.618+t*(.089+.007*(i%6)))%1
      m.position.set(side*sin(i*113)+.47*sin(a)+.16*sin(t),5*(1-fall),wall+4.8+4.2*cos(i*11)+.34*cos(a))
      m.rotation.set(a*2,a,a*.7)
      m.scale.set(.068,.025,.048).multiplyScalar(Math.min(1,fall*10,(1-fall)*8))
    })
    drops.forEach((drop,i)=>{
      const u=(t*1.27+i*.27)%1
      drop.position.set(0,1.51-u*u,1.08-.43*(1-u)**2)
    })
    for(const [id,m] of residents)if(!cats.some(c=>c.id===id)){
      discard(m.root);discard(m.bed);residents.delete(id)
    }
    const activePairs=nursery||s.garden.paused?[]:pairs
    const {seats,mates}=gardenSeats(cats,activePairs,residents)
    seats.forEach((c,i)=>{
      let m=residents.get(c.id)
      if(!m){
        m=kitten(c);world.add(m.root);m.bed=group(world)
        if(nursery){
          oval(m.bed,i%2?lilac:'#df805d',0,.12,0,.95,.21,.77)
          oval(m.bed,ivory,0,.22,0,.84,.16,.66)
          m.nap=1
        }
        m.ring.visible=m.meal.visible=false
        residents.set(c.id,m)
      }
      const row=Math.floor(i/cols),col=i%cols,side=i%2?-1:1
      const slotX=(col-(Math.min(cols,cats.length-row*cols)-1)*.5)*spacing
      const slotZ=origin+(row-(rows-1)*.5)*stride
      const size=nursery?scale*.67:scale,q=s.reduced?0:t+c.id*2.61
      const mate=mates.get(c.id)
      const reflow=m.cols!==cols||m.rows!==rows
      const changed=m.mate!==mate||m.slot!==i
      if(reflow||changed){
        m.trip=!reflow&&!s.reduced&&!nursery&&m.x!=null?{x:m.x,z:m.z,start:t}:null
        m.slot=i;m.mate=mate;m.cols=cols;m.rows=rows
        m.since=t
      }
      const path=m.trip&&gardenPath(m.trip.x,m.trip.z,slotX,slotZ,t-m.trip.start)
      if(path?.done)m.trip=null
      const partner=mate&&residents.get(mate)
      const waiting=m.trip||partner?.trip
      if(waiting)m.since=t
      const beat=gardenBeat(t-Math.max(m.since,partner?.since||0),c.id,mate,side,spacing,scale,s.reduced||nursery||waiting)
      const px=m.trip?path.x:slotX+beat.x,pz=m.trip?path.z:slotZ+beat.z
      advancePose(m,px,pz,t*1000,size,nursery,s.reduced,m.trip?null:beat)
      m.root.position.set(px,nursery?.33:.048,pz)
      m.root.scale.setScalar(size)
      m.bed.position.set(px,0,pz);m.bed.scale.set(scale,1,scale)
      // Rest tails outside the pair. Fold them back in a crowded row.
      beat.tailSide=-side
      beat.tailFold=spacing<2.5?.96:.44
      poseBody(m,q,nursery,false,false,false,s.reduced,beat)
      if(!nursery){
        m.head.position.x+=side*(.131*beat.lean+.024*beat.rub)
        m.head.position.y+=.052*beat.rub-.06*beat.lean
        m.head.rotation.z+=side*(.14*beat.lean+.093*beat.rub)
        m.head.rotation.x+=.1*beat.lean+.053*beat.rub
        m.body.rotation.z=-side*.036*beat.lean+.064*beat.paw
        m.ears[side>0?0:1].rotation.z+=side*beat.ear*.27
        m.head.rotation.x+=.38*beat.sniff
        m.head.position.y-=.12*beat.sniff
        m.head.position.z+=.14*beat.sniff
      }else if(!s.reduced){
        const stir=Math.max(0,cos(q*.71))**36
        m.ears[0].rotation.z+=.19*stir*sin(q*9)
        m.head.position.y+=.018*sin(q*1.8)
      }
      m.hearts.visible=side===1&&beat.heart>0&&beat.heart<1
      if(m.hearts.visible)m.hearts.children.forEach((heart,j)=>{
        const u=Math.min(1,Math.max(0,beat.heart*1.6-j*.3))
        heart.position.set(.96+(j-1)*.37+.11*sin(5*u+j),1.99+u*.88,.06)
        heart.scale.setScalar(sin(PI*u)*.85)
        heart.rotation.set(-angle,0,.18*sin(6*u+j))
      })
      const el=$('roseCat'+c.id)
      if(el){
        point.set(m.trip?px:slotX*.75+px*.25,.06,pz+.44*size).project(cam)
        el.style.maxWidth=Math.max(28,spacing*w/(2*horizontal)*.77)+'px'
        el.style.left=(point.x+1)*50+'%';el.style.top=(1-point.y)*50+'%'
      }
    })
    renderer.render(world,cam)
  }
  return {world,draw,stamp}
}
function drawGarden(view,cats,pairs,nursery,s,time){
  const width=view.clientWidth,height=view.clientHeight
  if(!width||!height)return
  const header=document.querySelector('.gardenTop'),dock=document.querySelector('.gardenDock')
  const top=header.offsetTop+header.offsetHeight+6
  const bottom=height-dock.offsetTop+20
  const layout=gardenFrame(width,height,cats.length,top,bottom)
  const narrow=layout.compact,stamp=[nursery,narrow,s.owned].join('/')
  if(!glasshouse||stamp!==glasshouse.stamp){
    if(glasshouse)discard(glasshouse.world)
    glasshouse=makeGarden(s,nursery,narrow,stamp)
  }
  if(canvas.parentElement!==view)view.replaceChildren(canvas)
  if(width!==w||height!==h){
    w=width;h=height
    sizeCanvas()
  }
  glasshouse.draw(cats,pairs,s,time,w,h,layout)
}
function leaveGarden(){
  if(glasshouse)discard(glasshouse.world)
  glasshouse=null
  $('view').replaceChildren(canvas)
  w=h=0
}

// Small product studies share the café's WebGL context. Only one off-screen
// target is needed, and no animation loop runs behind an open catalogue.
const studies=new Map()
const productModel=catalogue({group,oval,drum,box,tube,shape,basic,pot,wood,oak,ivory,teal,rose,dark,gold})
let studyTarget
function preview(canvas,cat,key,angle){
  const n=288
  const coat=cat&&(cat.coatId??field(cat.g,cat.sex))
  // Ordinary cups share the same casting in each collection. Their individual
  // front illustrations are layered on the thumbnails by the achievement menu.
  const award=key.startsWith('trophy-')?Number(key.slice(7)):null
  const medal=award!==null&&trophySlots[award].row>=0?awardTheme(award):null
  const subject=medal?'cup-'+medal.shape+medal.color:key
  const stamp=JSON.stringify([cat?'cat':subject,angle,coat,cat?.special||'',cat?.wear||'',cat?.id%2])
  let pixels=studies.get(stamp)
  if(!pixels){
    const studio=new T.Scene(),lens=new T.OrthographicCamera(-1.68,1.68,1.68,-1.68,.1,45)
    studio.add(sky.clone(),keyLight.clone())
    const light=sun.clone();light.castShadow=false;studio.add(light)
    const display=group(studio)
    let height=.78,tilt=.34,fit=false
    if(cat){
      const m=kitten(cat,coat)
      display.add(m.root)
      m.meal.visible=m.hearts.visible=m.ring.visible=false
      advancePose(m,0,0,0,1,false,true)
      poseBody(m,0,false,false,false,false,true,{gaze:0})
      m.head.rotation.set(-.05,0,0)
      height=1.27;tilt=.19
    }else if(key.startsWith('trophy-')){
      display.add(trophyModel(Number(key.slice(7))))
      tilt=.12;fit=true
    }else if(key.startsWith('guest-')){
      const {chair}=regular(display,480,Number(key.slice(6)),0)
      chair.position.z=0
      tilt=.07;height=2.1;lens.zoom=1.72
    }else if(key==='plant'){
      pot(display,0,0,0,1.48);height=1.22
    }else if(key==='rug'){
      rug(display,0,0,1.56,1.18,'#f39c38');height=0;tilt=.96
    }else if(key==='cozy'||key==='blanket'){
      oval(display,rose,0,.4,0,1.5,.51,1.04)
      oval(display,key==='blanket'?teal:ivory,0,.78,0,1.38,.19,.95)
      height=.5;tilt=.57
    }else if(key==='ball'){
      oval(display,rose,0,1,0,1)
      for(let i=0;i<10;i++)shape(display,new T.TorusGeometry(1,.038,7,48),i%3?rose:ivory,0,1,0).rotation.set(i*.24,.6*i,0)
      height=1
    }else if(key==='tray'||key==='kit'){
      box(display,oak,0,.13,0,2.85,.22,1.65,.1)
      const bowls=group(display,0,.24,0)
      dish(bowls,-.48,0,0,rose);dish(bowls,.48,0,0,teal)
      bowls.scale.setScalar(1.48);height=.44;tilt=.57
    }else if(key==='bench'){
      box(display,oak,0,.8,0,2.9,.28,1.25,.1)
      for(const d of [-1,1])box(display,wood,d*1.07,.35,0,.21,.7,.85,.06)
      height=.54
    }else if(key==='brush'){
      box(display,oak,0,.62,0,2.65,.28,.46,.12)
      box(display,teal,-.47,.65,0,1.76,.36,1.04,.16)
      for(let i=0;i<6;i++)for(let j=0;j<4;j++)drum(display,ivory,-1.12+i*.26,1.04,-.35+j*.23,.068,.43)
      tilt=.56
    }else if(key==='basket'){
      drum(display,oak,0,.53,0,1.27,1,1)
      for(let i=0;i<5;i++)shape(display,new T.TorusGeometry(1.05+i*.055,.07,8,48),gold,0,.18+i*.21,0).rotation.x=PI/2
      oval(display,rose,0,1.04,0,1.16,.22,1.16)
      shape(display,new T.TorusGeometry(1.21,.087,8,48,PI),wood,0,.91,0);height=1.06
    }else if(key==='coffee1'||key==='coffee2'){
      const mug=group(display)
      cup(mug,0,0,0,key==='coffee2'?teal:rose)
      mug.scale.setScalar(3.55)
      drum(display,ivory,0,.04,0,1.17,.085)
    }else{
      tilt=productModel(display,key)
      fit=true
    }
    display.rotation.y=angle
    if(fit){
      // Measure the visible silhouette in camera space, including tilted props.
      const framing=group(studio)
      framing.add(display)
      framing.rotation.x=tilt
      const bounds=new T.Box3().setFromObject(framing,true)
      const size=bounds.getSize(new T.Vector3())
      framing.position.copy(bounds.getCenter(new T.Vector3())).negate()
      lens.zoom=3/Math.max(size.x,size.y)
      height=tilt=0
    }
    lens.updateProjectionMatrix()
    lens.position.set(0,height+10*sin(tilt),10*cos(tilt));lens.lookAt(0,height,0)
    studyTarget??=new T.WebGLRenderTarget(n,n,{samples:4})
    studyTarget.texture.colorSpace=T.SRGBColorSpace
    const before=renderer.getRenderTarget()
    const oldColor=renderer.getClearColor(new T.Color()),alpha=renderer.getClearAlpha()
    try{
      renderer.setRenderTarget(studyTarget)
      renderer.setClearColor(0,0)
      renderer.render(studio,lens)
      const data=new Uint8Array(n*n*4)
      renderer.readRenderTargetPixels(studyTarget,0,0,n,n,data)
      pixels=new ImageData(new Uint8ClampedArray(data.buffer),n,n)
      if(studies.size>=32)studies.delete(studies.keys().next().value)
      studies.set(stamp,pixels)
    }finally{
      renderer.setRenderTarget(before);renderer.setClearColor(oldColor,alpha)
      discard(display)
    }
  }
  canvas.width=canvas.height=n
  canvas.getContext('2d').putImageData(pixels,0,0)
}
