import * as T from 'three'
import {pawStep} from './pose.mjs'

const {sin,cos,PI,abs,exp}=Math
const tau=2*PI

// Each row is a closed contour. Duplicate the seam for the coat UVs only.
function loft(rows,sides,point){
  const g=new T.BufferGeometry(),positions=[],uv=[],indices=[]
  for(let i=0;i<rows;i++){
    for(let j=0;j<=sides;j++){
      const u=j/sides
      const [x,y,z,s=u,t=i/(rows-1)]=point(i,tau*(u-.5),u)
      positions.push(x,y,z)
      uv.push(s,t)
      if(i && j){
        const k=i*(sides+1)+j,a=k-sides-2
        if(i>1)indices.push(a,a+1,k)
        if(i<rows-1)indices.push(a,k,k-1)
      }
    }
  }
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(indices)
  smooth(g,sides)
  return g
}

const normal=new T.Vector3(),other=new T.Vector3()
function smooth(g,sides){
  g.computeVertexNormals()
  const n=g.attributes.normal
  for(let k=0;k<n.count;k+=sides+1){
    const pole=k===0||k+sides===n.count-1
    const step=pole?1:sides
    normal.set(0,0,0)
    for(let j=k;j<=k+sides;j+=step)normal.add(other.fromBufferAttribute(n,j))
    normal.normalize()
    for(let j=k;j<=k+sides;j+=step)n.setXYZ(j,normal.x,normal.y,normal.z)
  }
}

// Sole, toes and instep. Each row gives height above the paw pivot, half
// width, depth, forward offset and the depth of the two interdigital folds.
const foot=[
  [-.142,0,0,.056,0],[-.141,.093,.132,.055,.09],
  [-.134,.124,.165,.056,.15],[-.114,.144,.186,.059,.17],
  [-.081,.155,.191,.058,.17],[-.044,.152,.181,.052,.155],
  [-.006,.14,.155,.039,.115],[.029,.124,.128,.018,.045],
  [.063,.113,.113,.004,0]
]
// A weight-bearing paw stands on the pads. Keep the heel narrow, with
// the wrist above and behind the toes. Heights here start at the floor.
const pads=[
  [.003,0,0,.051],[.005,.059,.074,.048],[.011,.089,.111,.045],
  [.027,.103,.125,.043],[.054,.107,.127,.041],[.078,.104,.119,.034],
  [.1,.097,.102,.017],[.119,.09,.09,-.002],[.142,.085,.084,-.014]
]
// Fraction along the limb, radius, depth and lateral sweep. The rear leg
// flares into a broad seated haunch while the foreleg curves into the chest.
const fore=[
  [.16,.111,.117,.007],[.24,.12,.126,.019],[.34,.133,.139,.041],
  [.46,.147,.152,.071],[.6,.158,.163,.097],[.76,.169,.174,.112],
  [.9,.169,.178,.103],[1,.153,.155,.078],[1.09,.098,.105,.047],[1.13,0,0,.03]
]
const hind=[
  [.16,.118,.123,0],[.26,.134,.14,0],[.39,.162,.169,0],
  [.52,.191,.208,0],[.66,.214,.249,0],[.8,.235,.275,0],
  [.93,.241,.287,0],[1.06,.213,.241,0],[1.16,.144,.159,0],[1.21,0,0,0]
]
// A sitting cat folds the hock flat under the thigh. Give the heel its own
// ground contact well behind the toes. Rows follow the moving leg topology
// from sole to hip: floor height, lateral centre, depth centre and radii.
const folded=[
  [.003,.457,.118,0,0],[.004,.46,.115,.084,.216],
  [.009,.463,.084,.121,.307],[.022,.462,.056,.143,.359],
  [.051,.459,.028,.156,.394],[.092,.454,.004,.161,.412],
  [.126,.451,-.026,.159,.406],[.151,.45,-.063,.155,.389],
  [.168,.447,-.112,.156,.356],[.185,.446,-.14,.165,.351],
  [.216,.445,-.139,.182,.359],[.267,.441,-.125,.202,.374],
  [.33,.432,-.114,.219,.381],[.403,.417,-.108,.228,.373],
  [.481,.397,-.108,.227,.353],[.557,.366,-.111,.218,.314],
  [.64,.329,-.116,.188,.248],[.699,.303,-.121,.122,.161],[.727,.29,-.127,0,0]
]
const legSides=32
const toeGroove=a=>exp(-(((abs(a)-PI/8)/.116)**2))
export function createLeg(front,d,material){
  const profile=front?fore:hind
  const g=loft(foot.length+profile.length,legSides,(i,a,u)=>{
    if(i>=foot.length){
      const [t,w,r]=profile[i-foot.length]
      return [w*sin(a),t,r*cos(a),u,.22+.78*(i-foot.length+1)/profile.length]
    }
    const [y,w,r,z,fold]=foot[i]
    const groove=fold*toeGroove(a)
    return [w*sin(a),y,z+r*(cos(a)-groove),u,.22*i/(foot.length-1)]
  })
  g.attributes.position.setUsage(T.DynamicDrawUsage)
  g.attributes.normal.setUsage(T.DynamicDrawUsage)
  const rest=g.attributes.position.clone()
  const stride=rest.clone()
  for(let k=0;k<pads.length*(legSides+1);k++){
    const i=Math.floor(k/(legSides+1)),a=tau*((k%(legSides+1))/legSides-.5)
    const [y,w,r,z]=pads[i]
    stride.setXYZ(k,w*sin(a),y,z+r*(cos(a)-foot[i][4]*toeGroove(a)))
  }
  const seated=front?null:rest.clone()
  if(seated)for(let k=0;k<seated.count;k++){
    const i=Math.floor(k/(legSides+1)),a=tau*((k%(legSides+1))/legSides-.5)
    const [y,x,z,w,r]=folded[i]
    const crease=(foot[i]?.[4]||0)*.18*toeGroove(a)
    seated.setXYZ(k,d*(x-.46)+w*sin(a),y-.145,z-.18+r*cos(a)-crease)
  }
  return {front,d,mesh:new T.Mesh(g,material),rest,seated,stride}
}

// Rotate about the front pads, then solve the height of the lowest pad.
// The same pivot carries the ankle, so the sole rolls instead of sliding.
function walkingLeg(leg,dy,dz,roll,weight){
  const {front,mesh,rest,stride}=leg,v=mesh.geometry.attributes.position
  const c=cos(roll),s=sin(roll)
  // During a transition the lowest point on the blended paw can move
  // from one pad to another. Check both ends of each oval before lifting.
  let low=Infinity
  for(let i=0;i<pads.length;i++){
    const [y,,depth,z]=pads[i],k=i*(legSides+1)
    low=Math.min(low,
      (1-weight)*v.getY(k)+weight*(c*y-s*(z-depth)),
      (1-weight)*v.getY(k+legSides/2)+weight*(c*y-s*(z+depth)))
  }
  const origin=T.MathUtils.clamp((-.142-low)/weight,-.2,0)
  const shift=.134*(1-c)-.012*s
  const ankleY=origin+c*.142+s*.014,ankleZ=shift+s*.142-c*.014
  const tilt=Math.atan2(dz-ankleZ,dy-ankleY)
  const profile=front?fore:hind
  for(let i=0,k=0;i<foot.length+profile.length;i++){
    const paw=i<foot.length
    const t=paw?0:(profile[i-foot.length][0]-.08)/.92
    const rot=roll+(tilt-roll)*Math.min(1,t*1.65)
    const cr=cos(rot),sr=sin(rot)
    const width=.74+.17*Math.min(1,t*1.6)
    // The elbow trails the shoulder. The hock folds back below the stifle.
    const arc=front?-.07*sin(PI*t):-.089*sin(tau*t)+.042*sin(PI*t)
    const y=ankleY+(dy-ankleY)*t
    const z=ankleZ+(dz-ankleZ)*t+arc
    for(let j=0;j<=legSides;j++,k++){
      const r=stride.getZ(k)*(paw?1:width)
      const x=paw?stride.getX(k):rest.getX(k)*width
      const h=paw?origin+c*stride.getY(k)-s*r:y-sr*r
      const depth=paw?shift+s*stride.getY(k)+c*r:z+cr*r
      v.setXYZ(k,v.getX(k)+(x-v.getX(k))*weight,v.getY(k)+(h-v.getY(k))*weight,v.getZ(k)+(depth-v.getZ(k))*weight)
    }
  }
}

// Deform the same mesh from sole to shoulder. Rotate the cross sections
// gradually away from the planted foot so a lifted wrist can flex freely.
function bendLeg(leg,dy,dz,bend,angle,walk,nap,sit,roll){
  if(leg.dy===dy&&leg.dz===dz&&leg.bend===bend&&leg.angle===angle&&leg.walk===walk&&leg.nap===nap&&leg.sit===sit&&leg.roll===roll)return
  Object.assign(leg,{dy,dz,bend,angle,walk,nap,sit,roll})
  const {front,d,mesh,rest,seated}=leg,profile=front?fore:hind
  const g=mesh.geometry,v=g.attributes.position
  const tilt=Math.atan2(dz,dy)*(.46+.54*walk)
  const shrink=1-.46*nap
  for(let i=0,k=0;walk<1&&i<foot.length+profile.length;i++){
    const paw=i<foot.length
    const row=profile[i-foot.length]
    const t=paw?0:row[0],flex=Math.min(1,t*1.6)
    const rot=angle+(tilt-angle)*flex*flex
    const c=cos(rot),s=sin(rot)
    const scale=paw?1:shrink*(1-(front?.06:.12)*walk*flex)
    const x=paw?0:d*row[3]*(1-walk)*shrink
    const arc=4*t*Math.max(0,1-t)*bend
    const y=dy*t-s*arc+Math.max(0,.63-dy)*.14*(1-t)
    const z=dz*t+c*arc-(front?.056:0)*(1-walk)*t**3
    for(let j=0;j<=legSides;j++,k++){
      const h=paw?rest.getY(k):0,r=rest.getZ(k)*scale
      v.setXYZ(k,x+rest.getX(k)*scale,(paw?0:y)+c*h-s*r,z+s*h+c*r)
    }
  }
  if(seated&&sit>0){
    const weight=sit/(1-walk)
    for(let i=0;i<v.array.length;i++)v.array[i]+=(seated.array[i]-v.array[i])*weight
  }
  if(walk>0)walkingLeg(leg,dy,dz,roll,walk)
  v.needsUpdate=true
  smooth(g,legSides)
  g.boundingBox=null
  g.boundingSphere=null
}

// The planted toe position drives the whole limb, including toy strikes.
export function poseLegs(m,strike,bob,lift=0,life,side=1){
  const {walk,nap,cycle}=m
  const stretch=life?.stretch||0
  const sit=Math.max(0,1-walk-nap-stretch)
  for(const leg of m.feet){
    const {d,front,mesh}=leg
    const step=pawStep(cycle,front,d>0)
    const bat=front&&life?.bat?.side===d?life.bat:null
    const swat=front&&d<0?(strike ? .29*strike : .38*lift):0
    const guard=front&&life?Math.max(0,d*life.guard):0
    const tap=guard?life.tap:0
    const raise=front&&life?(d<0?life.left:life.right):0
    let px=d*(front?.165+.11*walk+.104*stretch:.46-.15*walk-.143*stretch)
    let pz=.1*guard+.49*tap+(front?.512-.017*walk:.18-.712*walk)+walk*step.reach+swat+.24*raise+(front?.57:-.77)*stretch
    let py=.145+guard*(.34-.095*(life?.height||0))+.05*(guard-tap)+walk*step.lift+swat+raise*(.24+.52*(life?.wash||0))
    if(bat){
      px=T.MathUtils.lerp(px,d*.24,bat.weight)
      pz=T.MathUtils.lerp(pz,bat.forward,bat.weight)
      py=T.MathUtils.lerp(py,bat.height,bat.weight)
    }
    const az=front?.396+.059*walk+.12*tap:-.068-.437*walk-.44*stretch
    const ay=(front?.936:.568)+(front?.004:.372)*walk+bob+(front?-.29:.53)*stretch-(front?.19:.09)*(life?.bow||0)
    mesh.position.set(px+side*(front?-.31:.24)*nap,py,pz+nap*(front?.24:-.25))
    const bend=(front?-.064:.029)+(front?-.043:.095)*walk
    const flex=-.58*guard+.41*tap-.56*raise
    bendLeg(leg,Math.max(.26,ay-py)*(1-.34*nap),az-pz,bend,flex,walk,nap,sit,step.roll)
  }
  return sit
}

// Run the coat along the spine from rump to bib, with the seam underneath.
// The lower ribs are wider than the shoulders and flatten into the seat.
export function torsoGeometry(long){
  const build=sitting=>loft(33,48,(i,a,u)=>{
    const b=PI*i/32,r=sin(b),y=r*cos(a),z=-cos(b)
    const ruff=long?Math.max(0,1-((y-.28)/.66)**2)*(.092+.027*cos(10*a+2*z)):0
    if(sitting){
      const flank=.46-.132*y-.036*z+.66*ruff
      const chest=.084*exp(-(((y-.23)/.51)**2))*Math.max(z,0)**2
      return [-r*sin(a)*flank,.738*y+.059*y*y-.001,
        (.548-.094*y)*z+.321*y+.032+chest+ruff*r*r*z*.44,u,1-i/32]
    }
    const w=.555-.135*y-.032*z+ruff
    return [-r*sin(a)*w,.768*y+.095*y*y-.013,.592*z-.042*y+ruff*r*r*z,u,1-i/32]
  })
  const g=build(false),sit=build(true)
  g.morphAttributes.position=[sit.attributes.position]
  g.morphAttributes.normal=[sit.attributes.normal]
  return g
}

// A broad jaw with a soft transition into the muzzle, all on the same
// surface as the forehead. Keep the centre of the face at UV (.5,.5).
export function headGeometry(long){
  return loft(41,64,(i,a,u)=>{
    const b=PI*i/40,r=sin(b),h=-cos(b)
    const cheek=exp(-(((h+.36)/.48)**2))
    const x=r*sin(a)*(.873+.109*cheek-.046*h)
    const y=.706*h+.042*h*h
    const muzzle=.104*exp(-((x/.245)**2+((y+.22)/.17)**2))*Math.max(0,cos(a))
    const z=r*cos(a)*(.717+.045*cheek)+muzzle
    const fringe=long?cheek*Math.pow(abs(sin(a)),6)*(.083+.102*cos(12*(h+.32))**4):0
    return [x+Math.sign(x)*fringe,y-.48*fringe,z,u,i/40]
  })
}

// Sweep a rounded triangular outline over the rim and back down into the ear.
const earOutline=new T.CatmullRomCurve3([
  [0,-.26],[.258,-.202],[.305,.025],[.236,.298],[.09,.513],
  [0,.552],[-.09,.513],[-.236,.298],[-.305,.025],[-.258,-.202]
].map(([x,y])=>new T.Vector3(x,y,0)),true)
export function earGeometry(fur){
  const rings=[
    [0,-.216,0],[.52,-.193,0],[.84,-.121,0],[.98,-.043,0],
    [1,.041,0],[.962,.107,0],[.874,.155,0],[.781,.163,0],
    [.714,.14,.5],[.671,.102,.91],[.59,.05,1],[.39,-.011,1],[0,-.045,1]
  ]
  const colors=[],outer=new T.Color(fur),inner=new T.Color('#ff9f91')
  const g=loft(rings.length,32,(i,a,u)=>{
    const [scale,z,pink]=rings[i],p=earOutline.getPoint(u)
    colors.push(...outer.clone().lerp(inner,pink).toArray())
    return [p.x*scale,.11+(p.y-.11)*scale,z-.07*p.y*scale]
  })
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  return g
}

export function noseGeometry(){
  const profile=[
    [-.06,0,0],[-.048,.03,.021],[-.018,.069,.042],[.012,.084,.049],
    [.031,.08,.041],[.043,.056,.028],[.046,0,0]
  ]
  return loft(profile.length,20,(i,a)=>{
    const [y,w,r]=profile[i]
    return [w*sin(a),y,r*cos(a)]
  })
}

// Blend directions, not positions. Each link keeps its length when the cat
// gets up, curls up or turns. Local +Z is forward and +Y is up.
const links=32,sections=14,linkLength=2.22/links
const directions=points=>new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
  .getPoints(links).map(p=>p.normalize())
const resting=directions([
  [.58,-.4,-.81],[.97,-.26,-.18],[.94,-.11,.36],[.8,.02,.65],
  [.47,.33,.84],[.16,.85,.55],[.23,.96,.04],[.58,.7,-.38]
])
const striding=directions([
  [0,.23,-1],[0,.39,-.91],[0,.73,-.69],[0,.96,-.3],
  [0,1,.07],[0,.94,.33],[0,.73,.68],[0,.12,1]
])
const sleeping=directions([
  [.91,-.33,.08],[.68,-.3,.7],[.25,-.2,.96],[.01,-.08,1],
  [-.22,0,.98],[-.63,0,.79],[-.97,.02,.33],[-1,.06,.09]
])

export function createTail(long,material){
  const g=loft(links+6,sections,(i,a,u)=>[cos(a),sin(a),i,i/(links+5),u])
  g.attributes.position.setUsage(T.DynamicDrawUsage)
  g.attributes.normal.setUsage(T.DynamicDrawUsage)
  const radii=Array.from({length:links+1},(_,i)=>{
    const t=i/links
    return long?.116+.117*sin(PI*t*.94):.106+.024*sin(PI*t)-.026*t
  })
  return {mesh:new T.Mesh(g,material),radii,lag:0}
}

const axis=new T.Vector3(),radial=new T.Vector3(),cross=new T.Vector3(),center=new T.Vector3()
const up=new T.Vector3(0,1,0),lateral=new T.Vector3(1,0,0)
const circle=Array.from({length:sections+1},(_,j)=>[cos(tau*j/sections),sin(tau*j/sections)])
export function poseTail(m,time,reduced,life,garden){
  const {tail,trunk,nap,walk,cycle}=m,{mesh,radii}=tail
  const move=Math.min(1-nap,walk+(life?.stretch||0)),sit=1-move-nap
  const side=garden?.tailSide??m.side
  // Place the root inside the rump in trunk space, including its squash,
  // twist and breathing. All other rings are positioned relative to it.
  mesh.position.set(side*.235*nap,-.317*sit+.183*move-.14*nap,-.506+.206*nap)
    .multiply(trunk.scale).applyQuaternion(trunk.quaternion).add(trunk.position)
  const elapsed=time-tail.time
  const yaw=m.body.rotation.y-(tail.heading??m.body.rotation.y)
  tail.time=time
  tail.heading=m.body.rotation.y
  const reset=reduced||!(elapsed>=0&&elapsed<=.5)
  tail.lag=reset?0:T.MathUtils.clamp(
    tail.lag*exp(-7*elapsed)+Math.atan2(sin(yaw),cos(yaw)),-.94,.94)
  // The tip trails a posture change by a fraction of a second.
  tail.carry=reset?move:T.MathUtils.damp(tail.carry,move,9,elapsed)
  const g=mesh.geometry,v=g.attributes.position
  const wag=reduced?0:(life?.wag||0)+.16*(garden?.lean||0)
  const q=reduced?0:time
  const fold=(garden?.tailFold||0)*sit
  const activity=reduced?0:1-nap
  center.set(0,0,0)
  radial.set(0,1,0)
  for(let i=0,k=0;i<=links+5;i++){
    const j=Math.min(i,links),t=j/links,cap=(i-j)*PI/10
    if(i<=links){
      const sway=activity*(.14*sin(2.2*q-2.7*t)+.21*move*sin(tau*cycle-2*t))
      const flick=activity*Math.max(0,cos(q*1.14-1.6*t))**10*sin(7*q-4*t)
      const raised=Math.min(1-nap,move+t*(tail.carry-move))
      axis.copy(resting[i]).multiplyScalar(1-nap-raised)
      axis.addScaledVector(striding[i],raised).addScaledVector(sleeping[i],nap)
      axis.x*=side
      axis.x+=t*(sway+.53*activity*tail.lag+.44*wag)+.39*t**3*flick
      axis.y+=sit*t*(.24*wag+.09*sway)
      axis.z+=t*(.43*wag+.3*sway)
      if(raised)axis.applyAxisAngle(lateral,raised*(activity*.42*t*sin(1.63*q-2.7*t)-.56*(life?.stretch||0)))
      if(fold)axis.applyAxisAngle(up,side*fold)
      axis.normalize()
      if(i){
        const floor=radii[i]+.009-mesh.position.y-center.y
        if(axis.y*linkLength<floor){
          const y=Math.min(.99,floor/linkLength)
          axis.setY(0).setLength(Math.sqrt(1-y*y)).setY(y)
        }
        center.addScaledVector(axis,linkLength)
      }
      // Transport a stable frame down the curve to keep coat bands aligned.
      radial.projectOnPlane(axis).normalize()
      cross.crossVectors(axis,radial)
    }
    const r=i===0||i===links+5?0:radii[j]*cos(cap),offset=radii[j]*sin(cap)
    for(const [x,y] of circle){
      v.setXYZ(k++,center.x+axis.x*offset+r*(radial.x*x+cross.x*y),
        center.y+axis.y*offset+r*(radial.y*x+cross.y*y),
        center.z+axis.z*offset+r*(radial.z*x+cross.z*y))
    }
  }
  v.needsUpdate=true
  smooth(g,sections)
  g.boundingBox=null
  g.boundingSphere=null
}
