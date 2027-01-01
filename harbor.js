import {gardenBeat,gardenSeats,gardenPath} from './garden-pose.mjs'
import {paintFur,specialFur} from './coats.mjs'
import {cafeFrame,gardenFrame,floorDepth,floorRow} from './framing.mjs'
import * as T from 'three'
import {advancePose,headAngles,pawStep,livingPose,pairGait,batPose,tablePounce} from './pose.mjs'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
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
  sun.castShadow=true
  sun.shadow.mapSize.set(1536,1536)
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
function bake(p){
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
  if(pieces.length)shape(p,mergeGeometries(pieces),solid,0,0,0)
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
function regular(p,x,i){
  const skin=['#efb789','#a76851','#ffd2a0'][i],hair=['#63303b','#39243a','#be6938'][i]
  oval(p,[rose,teal,gold][i],x,.94,-3.18,.54,.79,.43)
  oval(p,hair,x,1.96,-3.26,.56,.62,.51)
  oval(p,skin,x,1.88,-3.06,.49,.5,.44)
  oval(p,hair,x-.13,2.24,-2.85,.43,.18,.27).rotation.z=.3
  for(const d of [-1,1]){
    oval(p,dark,x+d*.19,1.91,-2.65,.042,.065,.038)
    oval(p,skin,x+d*.36,1.39,-2.5,.14)
  }
  cup(p,x,1.36,-2.36,ivory)
}
let mat,feeding,room,boat,yarn,yarnShade,spoon,key,particles,glints,steam,beacon,lanterns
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
// Six velvet-lined shelves. Keep the cabinet in the room's static mesh.
const cabinet={x:7,y:2.79,z:-4.13,width:2.68,height:3.12}
function trophyCabinet(p,s){
  const {x,y,z,width,height}=cabinet
  const trophies=trophyList(s)
  box(p,wood,x,y,z,width,height,.24,.08)
  box(p,'#183b43',x,y,z+.13,width-.18,height-.19,.06)
  for(const d of [-1,1]){
    box(p,oak,x+d*1.28,y,z+.19,.12,height,.28,.035)
    box(p,oak,x,y+d*1.52,z+.18,2.83,.14,.42,.045)
    box(p,gold,x,y+d*1.48,z+.4,2.72,.025,.02)
  }
  for(let row=0;row<6;row++){
    const shelf=y+1.06-row*.418
    box(p,oak,x,shelf,z+.25,2.47,.05,.27)
    for(let col=0;col<10;col++){
      const left=x+(col-4.5)*.24
      const color=trophies[row*10+col]
      if(!color)continue
      box(p,color,left,shelf+.061,z+.25,.165,.076,.16)
      drum(p,gold,left,shelf+.14,z+.25,.027,.1,.047,8)
      drum(p,'#ffdb6e',left,shelf+.233,z+.25,.09,.13,.034,10)
      for(const d of [-1,1])shape(p,new T.TorusGeometry(.038,.011,4,8),gold,left+d*.071,shelf+.247,z+.25)
    }
  }
  // Mount the counter on the plinth, clear of the cups and top trim.
  box(p,wood,x,y-1.255,z+.38,1.34,.34,.15,.06)
  painted(p,1.18,.27,x,y-1.255,z+.47,ctx=>{
    ctx.scale(1,2.8);ctx.fillStyle='#ffdf86';ctx.textAlign='center'
    ctx.font='bold 174px Georgia';ctx.fillText(trophies.length+' / '+achievements.length,384,145)
  })
}
function harbor(s){
  if(room)discard(room)
  const progress=s.bay?.lights?s.bay.chapter:0
  const p=room=group(scene),night=s.sky==='night'||(progress>=6&&s.bay.night),dusk=!night&&s.sky==='golden'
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
  if(progress>=6){
    for(let i=0;i<14;i++){
      const lamp=group(lanterns)
      drum(lamp,basic(i%3?'#ffb04e':'#ff8560'),0,0,0,.117,.31,.095,6)
      drum(lamp,wood,0,-.165,0,.09,.024)
      halo(lamp,0,0,.09,.95,'#ffb54d')
    }
  }
  if(progress){
    tube(p,wood,.017,[-5.8,4.84,-3.78],[0,4.04,-3.78],[5.8,4.84,-3.78])
    for(let i=-9;i<=9;i++){
      const x=i*.594,y=4.04+.024*x*x
      const color=[gold,rose,teal,ivory][(i+12)%4]
      if(progress>=5&&i%2===0){
        drum(p,wood,x,y-.11,-3.78,.023,.24)
        oval(p,basic(i%4?'#ff8b57':'#ffce68'),x,y-.45,-3.78,.245,.31,.235)
        for(const d of [-1,1])drum(p,dark,x,y-.45+.283*d,-3.78,.132,.068)
        halo(p,x,y-.45,-3.45,night?1.54:.77,'#ffb858')
      }else drum(p,color,x,y-.2,-3.78,.209,.41,.002,3).rotation.y=.55
    }
    if(progress>=3){
      drum(p,wood,-6.37,2.14,-2.31,.228,.11)
      oval(p,gold,-6.37,2.25,-2.31,.18,.19,.18)
      oval(p,ivory,-6.37,2.46,-2.31,.061)
    }
    if(progress>=7){
      oval(p,gold,.04,1.82,-4,.32,.42,.29)
      oval(p,gold,.04,2.26,-4,.42,.33,.31)
      for(const d of [-1,1]){
        drum(p,gold,.04+d*.24,2.58,-4,.018,.3,.135)
        oval(p,dark,.04+d*.16,2.3,-3.71,.031)
      }
      oval(p,rose,.04,2.11,-3.7,.054)
    }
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
  for(const d of [-1,1]){
    const mist=basic('#fff9eb')
    mist.transparent=true;mist.depthWrite=false
    tube(steam,mist,.014,[d*.31,0,0],[d*.36,.12,0],[d*.29,.22,0],[d*.32,.32,0])
  }
  // Espresso bar and handwritten menu.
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
  for(let i=0;i<3;i++){
    const bx=3.03+i*.214
    box(p,[rose,teal,gold][i],bx,1.72,-3.98,.2,.58+.12*i,.35,.02)
    box(p,ivory,bx,1.59,-3.79,.187,.055,.022)
  }
  trophyCabinet(p,s)
  pot(p,8.48,0,-2.39,1.14)
  mat=rug(p,0,1.75,4.94,3.41,s.active.includes('rug')?'#f39c38':s.currentRoom===1?'#459f96':theme.right[1])
  if(s.owned.includes('bench'))box(p,oak,0,.82,-3.76,3.67,.31,1.28,.11)
  if(s.active.includes('cozy')){
    oval(p,rose,0,.29,-2.22,1.42,.41,.81)
    oval(p,s.active.includes('blanket')?teal:ivory,0,.62,-2.22,1.28,.15,.75)
  }
  const visitors=regularCount(s)
  spoon=group(p)
  if(visitors){
    drum(p,wood,0,.65,-2.68,.22,1.3)
    box(p,oak,0,1.25,-2.58,visitors*1.7+1,.21,1.31,.1)
    guestSeats[visitors].forEach((x,i)=>regular(p,(x/9.6-50)*.136,i))
    oval(spoon,'#d4e5e3',-.17,0,0,.142,.054,.099)
    box(spoon,'#d4e5e3',.13,0,0,.47,.055,.067)
    bake(spoon)
  }
  s.rail.forEach((v,i)=>{
    const x=1+i*.84
    box(p,ivory,x,3.99,-4,.73,.68,.054).rotation.z=.08
    box(p,['#89bfc6',rose,gold][i],x,4.04,-3.96,.6,.44,.03).rotation.z=.08
    box(p,oak,x,4.32,-3.9,.08,.23,.09)
  })
  feeding=group(p)
  box(feeding,wood,-6.76,.083,5.01,2.18,.16,1.12,.07)
  dish(feeding,-6.96,.16,5.01,rose);dish(feeding,-6.08,.16,5.01,teal)
  bake(feeding)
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
  card.width=part==='haunch'?128:part==='tail'?256:512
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
// Stretch the existing coat mesh so stripes and patches continue over the ruff.
function furBall(p,mat,part,w,h,d,long=false){
  const g=new T.SphereGeometry(1,44,32)
  if(part==='body')g.rotateX(-PI/2).rotateZ(PI/2)
  else g.rotateY(-PI/2)
  if(long){
    const v=g.attributes.position
    for(let i=0;i<v.count;i++){
      const x=v.getX(i),y=v.getY(i),z=v.getZ(i)
      if(part==='head'){
        // Three sweeping cheek locks per side. Leave the muzzle and eye sockets alone.
        const side=Math.pow(Math.abs(x),4)
        const lock=Math.max(...[.01,-.29,-.55].map(h=>Math.exp(-((y-h)**2)/.012)))
        const sweep=side*(.16+.205*lock)*Math.exp(-((y+.24)**2)/.28)
        v.setXYZ(i,x*(1+sweep),y-sweep*.49,z)
      }else{
        const crest=Math.exp(-((y-.25)**2)/.16)
        const wave=.5+.5*cos(12*Math.atan2(x,z))
        const lift=crest*(.16+.13*wave)
        v.setXYZ(i,x*(1.12+lift),y-.11*crest*wave,z*(1.05+lift*(z>0?.36:1)))
      }
    }
    g.computeVertexNormals()
  }
  return shape(p,g,mat,0,0,0,w,h,d)
}

// A tapered plume with a narrow root, a full middle and a rounded tip.
// Preserve the tube UVs so the bands stay attached as the tail swings.
function plume(parent,color,side){
  const path=new T.CatmullRomCurve3([[0,0,0],[side*.61,.04,-.13],[side*.92,.39,.01],[side*.85,1.04,.04]].map(a=>new T.Vector3(...a)))
  const g=new T.TubeGeometry(path,32,1,16),v=g.attributes.position
  for(let i=0;i<=32;i++){
    const t=i/32,center=path.getPointAt(t)
    const radius=.145+.18*Math.pow(sin(PI*t),.8)*(.65+.72*t)
    for(let j=0;j<=16;j++){
      const k=i*17+j
      const r=radius*(1+.055*cos(8*tau*j/16+5*t)*sin(PI*t))
      v.setXYZ(k,center.x+(v.getX(k)-center.x)*r,center.y+(v.getY(k)-center.y)*r,center.z+(v.getZ(k)-center.z)*r)
    }
  }
  g.computeVertexNormals()
  shape(parent,g,color,0,0,0)
}
// A single soft window reflection painted into the pupil stays flush at grazing angles.
const pupilGeometry=(()=>{
  const g=new T.SphereGeometry(1,36,26),p=g.attributes.position
  const ink=new T.Color('#21192b'),light=new T.Color('#fff1dc'),tint=new T.Color()
  const rgb=new Float32Array(p.count*3)
  for(let i=0;i<p.count;i++){
    const u=(p.getX(i)+.29)/.24,v=(p.getY(i)-.34)/.19
    const glow=p.getZ(i)>0 ? .8*Math.exp(-((u*u+v*v)**2)):0
    tint.copy(ink).lerp(light,glow).toArray(rgb,i*3)
  }
  g.setAttribute('color',new T.BufferAttribute(rgb,3))
  return g
})()
function kitten(c){
  const id=field(c.g,c.sex),[col,,inherited,long,marks,points]=parts(id)
  const palette=specialFur[c.special]
  const pattern=palette?-1:inherited,white=palette?0:marks,point=palette?0:points
  const tip=palette?.[1]??fur[col%6],base=palette?.[0]??(point?pointCoats[col%6]:tip),patch=!palette&&col>=6?fur[col>=8?5:4]:null
  const mark=stripes[col%6],eye=palette?palette[2]:point?'#62cfff':col%2?'#8dddb1':'#ffce61'
  const root=group(scene),body=group(root),head=group(body,0,1.42,.09)
  const trunk=group(body),collar=group(body),shade=group(body)
  shadow(shade,0,.03,.87,.61,.025)
  const tail=group(body,.36,.33,-.28),feet=[],eyes=[],ears=[],lids=[]
  const side=c.id%2?1:-1
  tail.position.x*=side
  const coat={special:c.special,base,tip,patch,pattern,mark,white,ivory}
  const tailFur=palette||pattern>=0||patch?furMaterial('tail',coat):tip
  if(long)plume(tail,tailFur,side)
  else tube(tail,tailFur,.136,[0,0,0],[side*.61,.02,-.1],[side*.87,.3,.04],[side*.8,.79,.07])
  oval(tail,patch||tip,side*(long?.85:.8),long?1.04:.79,long?.04:.07,long?.149:.137)
  bake(tail)
  const curl=group(body)
  tube(curl,tailFur,long?.245:.145,[.24,.39,-.54],[.84,.32,-.37],[1,.21,.08],[.85,.17,.56],[.45,.17,.81],[.14,.18,.89])
  oval(curl,patch||tip,.14,.18,.89,long?.247:.148)
  bake(curl)
  const patterned=palette||!point&&(pattern>=0||patch)
  const hip=patterned?furMaterial('haunch',coat):base
  furBall(trunk,patterned||white===2?furMaterial('body',coat):base,'body',.61,.74,.57,long)
  if(white===2||long)oval(trunk,white===2?ivory:base,0,.09,.39,.43,.48,.23)
  furBall(head,furMaterial('head',coat),'head',.87,.717,.698,long)
  for(const d of [-1,1]){
    const ear=group(head,d*.53,.45,0)
    drum(ear,tip,0,.126,0,.068,.72,.345).scale.z=.69
    oval(ear,tip,0,.477,0,.071,.072,.054)
    drum(ear,'#ff9b93',0,.17,.111,.032,.448,.212).scale.z=.48
    if(long){
      drum(ear,tip,0,.531,0,.006,.29,.076,8).rotation.z=d*.18
      drum(ear,tip,d*.065,.481,0,.004,.23,.065,8).rotation.z=-d*.35
    }
    ears.push(bake(ear))
    const iris=group(head,d*.344,-.025,.63)
    iris.rotation.y=d*.28
    oval(iris,'#291d31',0,0,0,.158,.187,.079)
    oval(iris,eye,0,-.015,.026,.14,.164,.063)
    shape(iris,pupilGeometry,'#21192b',0,.016,.055,.107,.136,.054)
    eyes.push(bake(iris))
    const lid=group(head,d*.344,-.018,.656)
    lid.rotation.y=d*.39
    tube(lid,col===0?'#ead6ae':'#352538',.021,[-.12,-.02,0],[-.06,.02,.02],[0,.032,.024],[.06,.02,.02],[.12,-.02,0])
    lids.push(bake(lid))
    oval(head,'#e58d85',d*.502,-.202,.542,.089,.043,.028).rotation.y=d*.52
    oval(head,white===2?ivory:col===0?'#81717c':'#ffe1b9',d*.093,-.206,.671,.134,.103,.061)
    tube(head,dark,.014,[0,-.211,.738],[d*.059,-.258,.734],[d*.125,-.232,.733])
    for(let i of [0,1])tube(head,col===0?ivory:'#684445',.009,[d*.57,-.19-.076*i,.474],[d*.785,-.2-.108*i,.43],[d*1.013,-.156-.21*i,.383])
    for(const front of [false,true]){
      const thigh=front?oval(body,base,0,0,0,1):furBall(body,hip,'haunch',1,1,1)
      const shin=oval(body,point?tip:base,0,0,0,1)
      const paw=oval(body,white?ivory:tip,0,0,0,.187,.142,.222)
      feet.push({d,front,thigh,shin,paw})
    }
  }
  oval(head,'#6f3a47',0,-.174,.743,.085,.057,.044)
  oval(head,'#ffaca7',0,-.16,.767,.069,.038,.03)
  if(c.wear){
    const cloth=c.wear==='bow'?rose:'#64dbc0'
    oval(collar,cloth,0,.88,.032,.64,.144,.597)
    if(c.wear==='bow'){
      for(const d of [-1,1])oval(collar,cloth,d*.166,.849,.618,.161,.136,.09).rotation.z=d*.34
      oval(collar,gold,0,.85,.69,.096)
    }else box(collar,cloth,.22,.64,.572,.21,.56,.11,.053).rotation.z=.34
  }
  bake(head);bake(collar)
  const jaw=group(head,0,-.282,.678)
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
  return {root,body,trunk,jaw,motes,shade,collar,curl,side,head,tail,feet,ears,eyes,lids,meal,ring,hearts,id,special:c.special,wear:c.wear}
}

// Two segments join a shoulder or hip to a planted paw. Knees and
// elbows bend in opposite directions and the paw remains parallel to the floor.
function segment(mesh,x,y,z,endY,endZ,r){
  mesh.position.set(x,(y+endY)/2,(z+endZ)/2)
  mesh.rotation.x=Math.atan2(z-endZ,y-endY)
  mesh.scale.set(r,Math.hypot(y-endY,z-endZ)/2+r*.66,r)
}
function poseLegs(m,strike,bob,lift=0,life){
  const {walk,nap,cycle}=m
  for(const {d,front,thigh,shin,paw} of m.feet){
    const step=pawStep(cycle,front,d>0)
    const bat=front&&life?.bat?.side===d?life.bat:null
    const swat=front&&d<0?(strike ? .29*strike : .38*lift):0
    const guard=front&&life?Math.max(0,d*life.guard):0
    const tap=guard?life.tap:0
    const raise=front&&life?(d<0?life.left:life.right):0
    const stretch=life?.stretch||0
    const px=d*(front?.24+.035*walk:.495-.185*walk)
    let pz=.1*guard+.49*tap+(front?.424+.071*walk:.104-.636*walk)+walk*step.reach+swat+.24*raise+(front?.52:-.14)*stretch
    let py=.145+guard*(.34-.095*(life?.height||0))+.05*(guard-tap)+walk*step.lift+swat+raise*(.24+.52*(life?.wash||0))
    if(bat){
      pz=lerp(pz,bat.forward,bat.weight)
      py=lerp(py,bat.height,bat.weight)
    }
    const az=front?.35+.105*walk+.12*tap:-.063-.442*walk
    const ay=(front?.68:.46)+(front?.26:.48)*walk+bob+(front?-.29:.41)*stretch-(front?.19:.09)*(life?.bow||0)
    const ky=(ay+py)*.5-.105*guard+.05*tap
    const kz=(az+pz)*.5+(front?-1:1)*(.05+.095*walk)
    segment(thigh,px,ay,az,ky,kz,front?.175:.28-.066*walk)
    segment(shin,px,ky,kz,py,pz,.165-.023*walk)
    for(const part of [thigh,shin]){
      part.position.y*=1-.56*nap
      part.scale.multiplyScalar(1-.48*nap)
    }
    paw.rotation.x=-.58*guard+.41*tap
    paw.position.set(px+(front?-.31:.24)*nap,py,pz+nap*(front?.24:-.25))
  }
}

function poseBody(m,q,sleep,eat,love,play,reduced,garden=null,life=null){
  const {walk,nap,cycle,side}=m
  const bob=.033*walk*Math.cos(cycle*2*tau)
  const breath=.016*Math.sin(q*(sleep?1.8:2.68))
  m.body.rotation.y=m.yaw
  m.shade.scale.set(1-.25*walk,1,1+.69*walk+.23*nap)
  m.trunk.position.set(.19*nap,.68+.26*walk-.23*nap+bob,-.08-.12*nap)
  m.trunk.scale.set(1-.17*walk+.41*nap,1-.34*walk-.38*nap+breath,1+.68*walk+.2*nap)
  m.collar.visible=nap<.5
  m.collar.position.set(0,.14*walk+bob,.34*walk)
  m.collar.rotation.x=.18*walk
  m.tail.visible=nap<.5
  m.curl.visible=!m.tail.visible
  m.tail.position.set(side*(.36-.32*walk),.33+.67*walk,-.28-.45*walk)
  m.tail.rotation.set(.22*sin(2*q)*(1-walk),side*1.5*walk,side*.54*walk+.18*cos(q*2.3),'YZX')
  m.head.rotation.set(...headAngles(sleep,nap,walk,garden?m.x:cursor,m.x,q,eat,love,reduced))
  if(garden&&!sleep)m.head.rotation.y+=garden.gaze
  m.head.position.set(-.31*nap,(eat?1.08:1.42)-.15*walk-.62*nap+bob+.028*sin(2.4*q)*(1-nap),.09+.66*walk+.35*nap)
  const blink=reduced?1:Math.min(1-(garden?.blink||0),Math.abs(q%4.5-2.5)*11)
  const closed=sleep||nap>.55||love||blink<.2
  m.eyes.forEach(e=>{e.visible=!closed;e.scale.y=blink})
  m.lids.forEach(e=>{e.visible=closed;e.scale.y=sleep?-1:1})
  m.ears.forEach((e,i)=>e.rotation.z=(i?-1:1)*(.33+.22*nap+(sleep?0:.26*Math.pow(Math.max(0,sin(q*3+i)),16))))
  poseLegs(m,play,bob,garden?.reach,life)
  if(life){
    const {bow,stretch,tilt,twist,blink:slow,lean,wag,jump,pitch,look,twitch,mouth,face}=life
    m.trunk.rotation.set(.58*stretch,twist,twist*.31)
    m.trunk.position.y+=.076*stretch-.15*bow
    m.trunk.position.z+=.08*stretch
    m.trunk.scale.z+=.27*stretch
    m.tail.position.y+=.48*stretch
    m.tail.rotation.z+=wag
    m.tail.rotation.y+=twist
    m.head.position.x+=lean
    m.head.position.y-=.49*stretch+.29*bow
    m.head.position.z+=.49*stretch+.17*bow+life.shift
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
    if(slow>0&&!closed)m.eyes.forEach((e,i)=>{
      e.scale.y=Math.min(blink,1-slow)
      e.visible=e.scale.y>.21
      m.lids[i].visible=!e.visible
    })
  }
}

const models=new Map()
let zoom=0,spin=0,focus=false,previous=0,w=0,h=0
let manualX=null,drag=null,range=0,lastSelected=null,nextWalk=7600
const floor=new T.Plane(new T.Vector3(0,1,0),-.07)
const ray=new T.Raycaster()
// Compress the center on phones, retaining the actual positions of the chairs and bowls.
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
  range=framing.range
  layoutChanged=false
}
function frame(s,cats,selected,activity,now){
  const stamp=[s.currentRoom,Object.keys(s.awards).join(","),s.sky,s.active,s.owned,s.rail,s.ballColor,regularCount(s),s.bay?.chapter,s.bay?.lights,s.bay?.night].join('/')
  if(stamp!==key){harbor(s);key=stamp}
  if(!canvas.isConnected)$('view').replaceChildren(canvas)
  const width=canvas.parentElement.clientWidth,height=canvas.parentElement.clientHeight
  if(!width||!height)return
  const resized=width!==w||height!==h||!framing||camera.right!==framing.right
  if(resized){
    w=width;h=height
    renderer.setPixelRatio(Math.min(2,devicePixelRatio,Math.sqrt(2350000/(w*h))))
    renderer.setSize(w,h,false)
    setNear(false)
  }
  if(layoutChanged||barHeight!==$('profile').offsetHeight)layoutCafe(w,h)
  mat.position.z=1.75+framing.depth*.46
  mat.scale.z=1+framing.depth*.146
  mat.userData.motif.scale.z=1/mat.scale.z
  feeding.position.z=framing.depth*.88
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
    const lift=Math.max(0,Math.min(1,(49-(origin?.[1]??v))/9))*(1-travel)
    const perch=a?.seat===2?.69:a?.seat===3?.9:1.04
    const sizeBoost=1+Math.min(1,framing.depth/10)*(activity.compact?.14:cats.length<4?.45:.22)*(1-lift)
    const scale=(adult(c,now)?1:.67)*(activity.compact?.83:cats.length<4?1.12:1)*sizeBoost
    const nature=natureOf(s,c)
    const together=type==='together'&&!s.reduced
    const exchange=together&&a.kind==='tag'?pawExchange(activity.time,a):null
    const life=livingPose(activity.time,c.id,nature,a,s.reduced,exchange)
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
    if(nature===0&&!a&&!play&&!s.reduced)life.look=limit((cursor-x)*.065,.19)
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
    const love=type==='love',eat=type==='food' && m.walk<.25
    const q=t+c.id*2.7
    const swat=!play||beat ? 0 : run.reduced ? .72 : smoothToy(1-Math.abs(elapsed-run.contact)/245)
    m.root.position.set(x,.072+lift*perch,Math.max(-2.87,z))
    m.root.scale.setScalar(scale)
    poseBody(m,q,sleep,eat,love,swat,s.reduced,null,life)
    if(facing){
      const delta=aimYaw-m.yaw
      m.body.rotation.y+=facing*Math.atan2(sin(delta),cos(delta))
    }
    m.meal.visible=eat && (v<92||u>4||a.instant)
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
  const targetCabinet=$('trophies')
  project(targetCabinet,cabinet.x,cabinet.y,cabinet.z+.24)
  targetCabinet.style.width=cabinet.width*50*camera.zoom/camera.right+'%'
  targetCabinet.style.height=cabinet.height*50*camera.zoom*cos(pitch)/camera.top+'%'
  project($('careKitButton'),-6.76,.39,5.01+feeding.position.z)
  project($('serveCoffee'),-7.18,2.63,-2.36)
  project($('setSail'),boat.position.x,boat.position.y+.7,boat.position.z)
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
let cursor=0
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
  area.addEventListener('pointerleave',()=>cursor=0)
  document.body.classList.add('engine')
  window.harbor3D={preview,frame,drawGarden,leaveGarden,drawCoast,leaveCoast,closeup,snapshot,follow:()=>{manualX=null},turn:d=>spin=Math.max(-.68,Math.min(.68,spin+d))}
}

// The pier shares the café renderer and cat rig. The horizon stays high so that
// the three fishing spots remain reachable below it in portrait and landscape.
let coast=null
function makeCoast(zone,cat){
  const world=new T.Scene(),cam=new T.OrthographicCamera(-9,9,6,-6,.1,80)
  const day=zone===0,dusk=zone===1,night=zone===2
  const colors=[
    ['#56b7e0','#fff2c4','#50cec3','#125f88','#417d70','#7abd65'],
    ['#ac6ca0','#ffd17a','#ef9584','#454b84','#824861','#ee854f'],
    ['#131945','#605699','#436c9f','#101537','#24234d','#6d69af']
  ][zone]
  const [high,low,far,near,cliff,leaf]=colors
  const hemi=new T.HemisphereLight(night?'#c5caff':ivory,night?'#ad93ed':'#ffbca8',night?1.12:1.75)
  const light=put(world,new T.DirectionalLight(dusk?'#ffcd79':night?'#92cdff':'#fff0cd',night?1.3:2.1),-4,9,4)
  world.add(hemi);world.background=new T.Color(high)
  painted(world,60,26,0,-1,-15,ctx=>{
    const g=ctx.createLinearGradient(0,272,0,375)
    g.addColorStop(0,high);g.addColorStop(1,low)
    ctx.fillStyle=g;ctx.fillRect(0,0,768,512)
    ctx.fillStyle=night?'#fff5c3':'#fff7dd94'
    for(let i=0;i<115;i++){
      const x=40+i*175.95%660,y=182+i*53.66%150
      ctx.beginPath();ctx.ellipse(x,y,night?.85:18,night?1.3:3,0,0,tau);ctx.fill()
    }
  })
  const sunDisc=group(world,0,0,-12)
  oval(sunDisc,basic(night?'#c7fcff':'#fff7bf'),0,-1.47,0,.81)
  halo(sunDisc,0,-1.47,.31,5,night?'#84cbff':'#ffda78')
  const islands=group(world)
  for(let i=-13;i<=13;i++){
    const x=i*1.6
    if(i===2||i===3||i===-1||i%6===5)continue
    const rise=.6+.35*sin(i*1.85)
    oval(islands,cliff,x,-.36,-7.42,1.34,.43+rise*.35,.87)
    for(let j=0;j<3;j++){
      const u=x+j*.49-.49
      drum(islands,wood,u,.28,-7.32,.058,.58)
      if(day)drum(islands,leaf,u,.48+rise*.53+.16*sin(i+j),-7.32,.015,.71+.53*rise,.38,8)
      else oval(islands,j===1&&!night?'#ffbc5c':leaf,u,.36+rise*.46+.22*sin(i+j),-7.32,.45,.26+.29*rise,.35)
    }
  }
  bake(islands)
  islands.position.z=1.08
  islands.scale.y=.74
  const skiff=group(world)
  box(skiff,wood,0,.09,0,1.06,.17,.28,.066)
  drum(skiff,wood,0,.58,0,.021,1.02)
  for(const d of [-1,1]){
    const sail=new T.Shape()
    sail.moveTo(.04*d,.26);sail.lineTo(.46*d,.26);sail.lineTo(.04*d,d===1?.83:1)
    shape(skiff,new T.ShapeGeometry(sail),basic(d===1?'#ff8461':'#fff5cf'),0,0,0).material.side=T.DoubleSide
  }
  skiff.scale.setScalar(.71)
  const tower=group(world,0,0,-6.69)
  oval(tower,cliff,0,-.17,0,1.85,.54,.84)
  drum(tower,night?'#7771a4':ivory,0,1.43,0,.38,2.38,.68)
  drum(tower,wood,0,2.63,0,.63,.17)
  drum(tower,basic('#ffe8a0'),0,2.97,0,.38,.53)
  drum(tower,dusk?teal:rose,0,3.54,0,.016,.79,.7)
  const rotor=group(tower,0,2.34,.79)
  if(dusk){
    for(let i=0;i<4;i++){
      const vane=group(rotor);vane.rotation.z=i*PI/2
      box(vane,wood,0,.78,0,.08,1.6,.062)
      box(vane,ivory,.18,1.02,0,.29,1.1,.052)
      bake(vane)
    }
    oval(rotor,gold,0,0,.06,.15)
  }else{
    for(let i=0;i<2;i++)drum(tower,night?'#474573':rose,0,.75+i*.99,0,.642-i*.123,.37,.67-i*.123)
    halo(tower,0,2.93,.36,night?4:2,'#ffd966')
  }
  bake(tower)
  const waterMat=new T.ShaderMaterial({
    uniforms:{uTime:{value:0},topColor:{value:new T.Color(far)},baseColor:{value:new T.Color(near)},shine:{value:new T.Color(night?'#71f6fa':dusk?'#ffe89a':'#e7fff5')},sunX:{value:2}},
    vertexShader:`varying vec3 v;void main(){v=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(v,1.);}`,
    fragmentShader:`varying vec3 v; uniform float uTime,sunX;uniform vec3 topColor,baseColor,shine;
      void main(){
        float x=v.x,z=v.z,t=uTime;
        float rip=sin(z*13.+sin(x*2.+t)*1.5+t*1.4)+.48*cos(x*4.-z*7.+t*.84)+.28*sin(z*23.+x*3.-t);
        float glint=smoothstep(1.42,1.62,rip);
        float beam=exp(-abs(x-sunX+.23*rip)*1.23)*(1.-smoothstep(-6.,5.,z));
        vec3 col=mix(topColor,baseColor,clamp((z+6.+.55*rip)/17.,0.,1.));
        col=mix(col,shine,clamp(.24*glint+beam*(.28+smoothstep(.2,1.15,rip)),0.,1.));
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  })
  waterMat.userData.local=true
  shape(world,new T.PlaneGeometry(125,27),waterMat,0,-.03,6.42).rotation.x=-PI/2
  const pier=group(world)
  for(let j=0;j<18;j++){
    box(pier,[oak,'#e1a162','#c9824e'][j%3],0,.21,j*.56,4.24,.24,.545,.045)
    for(let d of [-1,1])drum(pier,wood,1.72*d,.335,j*.56,.045,.02)
  }
  for(const d of [-1,1]){
    for(let j=0;j<4;j++){
      drum(pier,wood,d*1.93,.44,j*2.7,.18,1.41)
      for(let k=0;k<3;k++)drum(pier,'#e8c591',d*1.93,.88+k*.07,j*2.7,.196,.059)
      if(j<3)tube(pier,ivory,.041,[d*1.93,.96,j*2.7],[d*1.93,.53,j*2.7+1.35],[d*1.93,.96,j*2.7+2.7])
    }
    drum(pier,teal,d*1.93,1.23,0,.26,.12)
    drum(pier,basic('#ffdf84'),d*1.93,1.53,0,.18,.52)
    drum(pier,teal,d*1.93,1.93,0,.049,.26,.32)
    halo(pier,d*1.93,1.51,.22,1.98,'#ffb94e')
  }
  put(pier,new T.PointLight('#ffbb6d',night?8:2,6),-.7,2.58,2.24)
  box(pier,teal,-1.23,.69,2.75,1.06,.77,.87,.09)
  box(pier,ivory,-1.23,1.11,2.75,1.11,.16,.91,.05)
  box(pier,gold,-1.23,1,3.2,.22,.21,.057)
  drum(pier,'#638c92',1.21,.69,2.12,.41,.76,.32)
  drum(pier,'#a2cdcb',1.21,1.08,2.12,.45,.09)
  drum(pier,near,1.21,1.13,2.12,.38,.02)
  const rod=group(pier,.78,.39,.61)
  tube(rod,wood,.052,[0,0,0],[.1,1,-.64],[.08,1.58,-1.6],[0,1.82,-2.36])
  oval(rod,rose,0,1.82,-2.36,.083)
  drum(rod,gold,0,.47,-.28,.154,.14).rotation.z=PI/2
  bake(rod);bake(pier)
  const buddy=kitten(cat)
  pier.add(buddy.root)
  buddy.root.scale.setScalar(.91)
  buddy.root.position.set(-.37,.37,.78)
  buddy.ring.visible=buddy.hearts.visible=buddy.meal.visible=false
  const bobber=group(world)
  oval(bobber,rose,0,.12,0,.18)
  drum(bobber,ivory,0,.13,0,.184,.073)
  drum(bobber,wood,0,.36,0,.027,.29)
  oval(bobber,gold,0,.52,0,.058)
  bake(bobber)
  const lineGeo=new T.BufferGeometry().setFromPoints(Array.from({length:17},()=>new T.Vector3()))
  const lineMat=new T.LineBasicMaterial({color:'#fff8dc',transparent:true,opacity:.87})
  lineMat.userData.local=true
  const line=put(world,new T.Line(lineGeo,lineMat),0,0,0);line.frustumCulled=false
  const spots=[0,1,2].map(i=>{
    const g=group(world),school=group(g)
    for(let j=0;j<3;j++){
      const f=group(school,.57*cos(j*2.1),.012,.48*sin(j*2.1))
      f.rotation.y=j*2.1
      oval(f,near,0,0,0,.096,.018,.28)
      for(const d of [-1,1])oval(f,near,d*.056,0,-.26,.051,.016,.11).rotation.y=-d*.56
      bake(f)
    }
    const rings=[0,1].map(()=>{
      const mat=basic(night?'#9cf8ff':'#fffbdd')
      mat.transparent=true;mat.depthWrite=false
      const ring=shape(g,new T.RingGeometry(.96,1,56),mat,0,.064,0)
      ring.rotation.x=-PI/2
      return ring
    })
    return {g,school,rings}
  })
  const motes=group(world)
  for(let i=0;i<32;i++)oval(motes,basic(night?'#8effed':dusk?'#ffdfa1':'#fffde7'),sin(i*113)*12,0,cos(i*13)*6,.015+i%3*.009)
  // A hooked fish breaches once on the bite and again on each successful pull.
  const spray=group(world)
  for(let i=0;i<14;i++)oval(spray,basic('#d6ffff'),0,0,0,.043,.09,.043)
  let jumping,breach,hook,hits
  function ripple(r,t,origin){
    if(hook!==r){
      if(jumping)discard(jumping)
      hook=r;hits=-1
      const [,color,fin]=Bay.fish[r.id]
      jumping=group(world)
      const length=r.id%5===4?.94:.68
      oval(jumping,color,0,0,0,length,.35,.27)
      oval(jumping,ivory,.046,-.131,0,length*.85,.235,.22)
      for(const d of [-1,1]){
        oval(jumping,fin,-length,d*.14,0,.29,.145,.09).rotation.z=-d*.56
        oval(jumping,dark,length*.63,.075,d*.211,.073)
        oval(jumping,ivory,length*.65,.1,d*.268,.026)
        oval(jumping,fin,-.14,-.024,d*.253,.22,.11,.053).rotation.z=.34
      }
      oval(jumping,fin,-.14,.28,0,.25,.16,.07)
      bake(jumping)
    }
    if(hits!==r.hits){breach=t;hits=r.hits}
    const u=Math.min(1,(t-breach)/.78)
    const arc=4*u*(1-u)
    jumping.visible=spray.visible=u<1
    jumping.position.copy(origin)
    jumping.position.x+=1.38*(u-.5)
    jumping.position.y+=1.78*arc-.47
    jumping.rotation.set(.21,0,1.05-u*2.35)
    jumping.scale.setScalar(.85+.083*r.spot)
    spray.position.copy(origin)
    spray.children.forEach((v,i)=>{
      const a=i*2.4,radius=u*(1.1+i%5*.23)
      v.position.set(radius*cos(a),arc*(.49+i%4*.19),radius*sin(a))
      v.scale.setScalar(1-u)
    })
  }

  const tip=new T.Vector3()
  function draw(view,width,height){
    const t=view.reduced?0:view.time,r=view.round,aspect=width/height
    const vertical=Math.max(5.8,Math.min(8.6,4.5/aspect)),horizontal=vertical*aspect
    cam.left=-horizontal;cam.right=horizontal;cam.top=vertical;cam.bottom=-vertical
    cam.position.set(0,14,22);cam.lookAt(0,0,0);cam.updateProjectionMatrix();cam.updateMatrixWorld()
    const reach=Math.min(horizontal,11.8)
    const inset=height<560?.48:width<680?.19:.32
    pier.position.set(-reach*inset,0,vertical*(width<680&&height>=560?.57:.71))
    pier.scale.setScalar(Math.min(1.15,horizontal*.27))
    tower.position.set(-reach*.49,0,-5.27)
    tower.scale.setScalar(Math.min(.67,vertical*.104))
    sunDisc.position.set(reach*.42,(vertical*.72-5.22)/.84,-12)
    skiff.position.set(reach*(.72+.095*sin(t*.18)),.02+.03*sin(t*2),-4.69)
    skiff.rotation.z=.06*sin(t*2)
    waterMat.uniforms.sunX.value=sunDisc.position.x;waterMat.uniforms.uTime.value=t
    rotor.rotation.z=t*.49
    motes.children.forEach((v,i)=>{v.position.y=(i*2.31+t*.26)%5})
    const cast=r?.phase==='cast',reel=r?.phase==='reel',success=r?.phase==='landed'
    const progress=cast&&!view.reduced?Math.min(1,r.elapsed/.6):1
    const index=r?.spot??1
    spots.forEach(({g,school,rings},i)=>{
      g.position.set(reach*[-.65,.015,.66][i],0,vertical*[-.40,-.56,.065][i])
      g.visible=!r||i===index
      school.rotation.y=t*(.6+i*.13)
      rings.forEach((ring,j)=>{
        const cycle=(t*.78+j*.5+i*.11)%1
        ring.scale.setScalar((.54+cycle*.86)*Math.min(1,horizontal*.21))
        ring.material.opacity=(1-cycle)*.86
      })
      const el=$('shoal'+i)
      if(el)projectBay(el,g.position)
    })
    function projectBay(el,pos){
      const xy=point.copy(pos).project(cam)
      el.style.left=(xy.x+1)*50+'%';el.style.top=(1-xy.y)*50+'%'
    }
    if(reel&&!view.reduced)ripple(r,t,spots[index].g.position)
    else{
      spray.visible=false
      if(jumping)jumping.visible=false
    }
    bobber.visible=line.visible=!!(cast||reel)
    rod.rotation.y=(1-index)*.56
    rod.rotation.x=cast?-.45*sin(progress*PI):reel?.088*sin(t*7):0
    rod.localToWorld(tip.set(0,1.82,-2.36))
    bobber.position.copy(tip).lerp(spots[index].g.position,progress)
    bobber.position.y+=sin(progress*PI)*1.5+.044*sin(t*4)
    if(reel)bobber.position.y+=.12*sin(t*8)
    for(let i=0;i<=16;i++){
      const u=i/16
      point.copy(tip).lerp(bobber.position,u)
      lineGeo.attributes.position.setXYZ(i,point.x,point.y+.38*u-.27*sin(u*PI),point.z)
    }
    lineGeo.attributes.position.needsUpdate=true
    advancePose(buddy,0,0,t*1000,1,false,view.reduced)
    buddy.yaw=.43+.19*sin(t*.71)
    buddy.root.position.y=.37+(success&&!view.reduced?.12*Math.max(0,sin(t*6)):0)
    poseBody(buddy,t,false,false,success,reel,view.reduced)
    buddy.head.rotation.y=(index-1)*.32
    buddy.hearts.visible=success
    buddy.hearts.children.forEach((heart,i)=>heart.position.set((i-1)*.45,2.63+.1*sin(t*3+i),0))
    renderer.render(world,cam)
  }
  return {draw,world,zone,id:cat.id}
}
function drawCoast(view){
  const width=canvas.parentElement.clientWidth,height=canvas.parentElement.clientHeight
  if(!width||!height)return
  if(!coast||coast.zone!==view.zone||coast.id!==view.cat.id){
    leaveCoast()
    coast=makeCoast(view.zone,view.cat)
  }
  if(width!==w||height!==h){
    w=width;h=height
    renderer.setPixelRatio(Math.min(2,devicePixelRatio,Math.sqrt(2350000/(w*h))))
    renderer.setSize(w,h,false)
  }
  coast.draw(view,width,height)
}
function leaveCoast(){
  if(!coast)return
  discard(coast.world);coast=null
  w=h=0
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
      poseBody(m,q,nursery,false,false,false,s.reduced,beat)
      if(!nursery){
        m.head.position.x+=side*(.131*beat.lean+.024*beat.rub)
        m.head.position.y+=.052*beat.rub-.06*beat.lean
        m.head.rotation.z+=side*(.14*beat.lean+.093*beat.rub)
        m.head.rotation.x+=.1*beat.lean+.053*beat.rub
        m.body.rotation.z=-side*.036*beat.lean+.064*beat.paw
        m.ears[side>0?0:1].rotation.z+=side*beat.ear*.27
        // Rest tails outside the pair. Fold them back in a crowded row.
        const mirror=-side*m.side
        m.tail.scale.x=mirror
        m.tail.position.x*=mirror
        m.tail.rotation.y=mirror*m.tail.rotation.y-side*(1-m.walk)*(spacing<2.5?.96:.44)
        m.tail.rotation.z*=mirror
        m.tail.rotation.x+=.13*beat.lean*sin(t*2.5+c.id)
        m.head.rotation.x+=.38*beat.sniff
        m.head.position.y-=.12*beat.sniff
        m.head.position.z+=.14*beat.sniff
      }else if(!s.reduced){
        const stir=Math.max(0,cos(q*.71))**36
        m.ears[0].rotation.z+=.19*stir*sin(q*9)
        m.head.position.y+=.018*sin(q*1.8)
        m.curl.rotation.y=.035*stir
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
    renderer.setPixelRatio(Math.min(2,devicePixelRatio,Math.sqrt(2350000/(w*h))))
    renderer.setSize(w,h,false)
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
let studyTarget
function preview(canvas,cat,key,angle){
  const n=288
  const stamp=JSON.stringify([key,angle,cat&&field(cat.g,cat.sex),cat?.special,cat?.wear,cat?.id%2])
  let pixels=studies.get(stamp)
  if(!pixels){
    const studio=new T.Scene(),lens=new T.OrthographicCamera(-1.68,1.68,1.68,-1.68,.1,45)
    studio.add(sky.clone(),keyLight.clone())
    const light=sun.clone();light.castShadow=false;studio.add(light)
    const display=group(studio)
    let height=.78,tilt=.34
    if(cat){
      const m=kitten(cat)
      display.add(m.root)
      m.meal.visible=m.hearts.visible=m.ring.visible=false
      advancePose(m,0,0,0,1,false,true)
      poseBody(m,0,false,false,false,false,true,{gaze:0})
      m.head.rotation.set(-.05,0,0)
      height=1.27;tilt=.19
    }else if(key==='plant'){
      pot(display,0,0,0,1.48);height=1.22
    }else if(key==='rug'){
      rug(display,0,0,1.56,1.18,'#f39c38');height=0;tilt=.96
    }else if(key==='cozy'){
      oval(display,rose,0,.4,0,1.5,.51,1.04)
      oval(display,ivory,0,.78,0,1.38,.19,.95)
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
    }else{
      const mug=group(display)
      cup(mug,0,0,0,key==='coffee2'?teal:rose)
      mug.scale.setScalar(3.55)
      drum(display,ivory,0,.04,0,1.17,.085)
    }
    display.rotation.y=angle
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
