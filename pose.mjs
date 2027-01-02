// Local +Z points from the hips toward the nose. One stride is measured
// in adult body units so smaller kittens take more steps over the same path.
export const strideLength=1.48
export function pawStep(cycle,front,right){
  // Each hind paw lands shortly before the front paw on the same side.
  const phase=(cycle+(right?.5:0)+(front?.8:0))%1
  const stance=.6,span=strideLength*stance
  // Peel the heel off the ground before the toes leave. The wrist folds
  // on the backswing, then the toes extend just before landing.
  const roll=(front?.72:.51)*bell(phase,.49,.69,.702,.885)-.16*bell(phase,.82,.92,.93,1)
  if(phase<stance)return {reach:span/2-phase*strideLength,lift:0,roll}
  const swing=(phase-stance)/(1-stance)
  return {reach:span*(swing*swing*(3-2*swing)-.5),lift:.165*Math.sin(Math.PI*swing)**2,roll}
}

export function advancePose(m,x,z,time,scale,asleep,reduced,garden=null){
  const dt=Math.max(0,Math.min(.1,(time-(m.lastTime??time))/1000))
  const dx=x-(m.x??x),dz=z-(m.z??z)
  m.lastTime=time;m.x=x;m.z=z
  const distance=Math.hypot(dx,dz)/scale
  const moving=distance>.0001 && !reduced
  const heading=garden?garden.yaw:(moving?Math.atan2(dx,dz):-x*.035)
  if(m.yaw==null||reduced)m.yaw=heading
  const delta=heading-m.yaw
  m.yaw+=Math.atan2(Math.sin(delta),Math.cos(delta))*(1-Math.exp(-dt*(garden?7:moving?23:10)))
  m.cycle=reduced?0:((m.cycle||0)+distance/strideLength)%1
  const approach=(v,goal,rate)=>v+Math.sign(goal-v)*Math.min(Math.abs(goal-v),rate*dt)
  m.walk=reduced?0:approach(m.walk||0,garden?garden.step:moving?1:0,moving?8:4)
  // Walk onto the cushion first. Only the ribcage moves once settled.
  m.nap=reduced?Number(asleep):approach(m.nap||0,asleep&&!moving?1:0,moving?10:2.6)
}

export function headAngles(asleep,nap,walk,q,eat,love,side=1){
  const alert=asleep?0:1-nap
  return [
    (eat?.56+.12*Math.sin(12*q):-.16+.048*Math.sin(q*2))*alert+.085*nap,
    .125*Math.sin(q*1.38)*alert*(1-walk)+side*.14*nap,
    (love?.27*Math.sin(q*5):.069*Math.cos(q))*alert-side*.18*nap
  ]
}

// All clips fade back to the same neutral skeleton, with time in seconds.
const unit=x=>Math.min(1,Math.max(0,x))
const smooth=x=>unit(x)**2*(3-2*unit(x))
const bell=(t,a,b,c,d)=>smooth((t-a)/(b-a))*smooth((d-t)/(d-c))
export function livingPose(time,id,nature,a,reduced=false,exchange=null,pointerOffset=0){
  const v={look:0,tilt:0,pitch:0,bow:0,stretch:0,left:0,right:0,wash:0,blink:0,
    mouth:0,twitch:0,wag:0,jump:0,twist:0,lean:0,turn:0,face:0,nap:false,spark:0,joy:0,tap:0,guard:0,shift:0}
  if(reduced||a?.type==='sleep')return v
  const t=time/1000,q=t+id*1.713
  const idle=!a||['sit','habit','moment'].includes(a.type)
  if(nature===0&&(!a||a.type==='sit'||a.type==='habit')){
    v.look=Math.max(-.54,Math.min(.54,pointerOffset*.13))
  }
  v.wag=[.22,.14,.3,.05,.33,.09,.11][nature]*Math.sin(q*(nature===3?.89:2.16))
  v.twitch=idle?.24*Math.max(0,Math.sin(q*1.43))**32*Math.sin(32*q):0
  if(idle){
    v.blink=bell(q%11,6,6.34,6.72,7.19)
    v.pitch=nature===6?-.12:nature===3?.085:0
    v.tilt=(nature===0?.14:.05)*Math.sin(q*.86)
  }
  if(a?.type==='love'){
    v.tilt=.18*Math.sin(q*5)
    v.pitch=-.13
    v.wag=.28*Math.sin(q*4)
  }
  if(a?.type==='together'){
    const u=(time-a.start-a.out)/1000,side=a.side
    const end=a.hold/1000,w=bell(u,-.28,.6,end-.55,end+.23)
    v.face=w
    v.turn=side*(a.kind==='nap'?.22:a.kind==='tag'?1.12+.13*a.height:.68)
    v.look=side*w*.32
    v.wag*=1-w*.7
    if(a.kind==='nap'){
      v.nap=u>.6&&u<end-.88
      v.blink=bell(u,.18,.61,end-.87,end-.39)
      v.tilt=-side*.16*w
    }else if(a.kind==='tag'){
      if(exchange){
        const {raise,reach,coil,duck,flick}=exchange
        v.guard=-side*raise
        v.tap=reach
        v.shift=.105*reach-.075*coil-.14*duck
        v.bow=.51*coil+.26*reach+.32*duck
        v.pitch=(.24+.12*a.height)*w+.14*reach-.17*duck
        v.tilt=side*(.11*coil-.18*duck+.075*flick)
        v.twitch=.25*flick
        v.wag+=.21*side*(coil-flick)
        v.blink=.69*duck
      }
    }else{
      const rub=a.kind==='rub'
      const stroke=bell(u,.4,1.26,end-1.42,end-.39)
      v.lean=side*stroke*(rub?.11:.08)
      v.tilt=side*stroke*(.18+.09*Math.sin(u*4))
      v.blink=stroke
      v.joy=stroke
      if(rub)v.pitch=.14*stroke*Math.sin(u*3.1)
      else if(side===1){
        v.pitch=stroke*(.05+.19*Math.sin(u*6.4))
        v.mouth=stroke*Math.max(0,Math.sin(u*6.4))
        v.right=.62*stroke
      }else v.bow=stroke*.47
      v.bow+=Math.max(0,a.height)*stroke*.76
      v.pitch+=a.height*.18*stroke
    }
    return v
  }
  if(a?.type!=='moment')return v
  const u=(time-a.start)/1000,w=bell(u,0,.68,3.54,4.4)
  const rock=Math.sin(u*3.4),beat=Math.sin(u*6.25)
  v.face=w
  switch(a.kind){
    case 'wash':
      v.left=w;v.wash=w;v.look=-.29*w
      v.pitch=w*(.34+.14*beat);v.mouth=w*Math.max(0,beat)
      v.tilt=-.18*w;v.blink=w*.88;break
    case 'knead':
      v.left=w*(1+beat)*.35;v.right=w*(1-beat)*.35
      v.bow=.42*w;v.tilt=.12*w*beat;v.blink=w;break
    case 'yawn':case 'sing':
      v.mouth=bell(u,.65,1.46,2.38,3.28)
      v.pitch=-.52*v.mouth;v.blink=v.mouth
      v.stretch=a.kind==='yawn'?.34*bell(u,2.4,3.14,3.36,4.4):0;break
    case 'stretch':
      v.stretch=bell(u,.08,1.4,2.8,4.25);v.blink=v.stretch
      v.pitch=.21*v.stretch;v.wag=.3*w;break
    case 'pounce':case 'spark':
      v.bow=bell(u,.2,.81,1.58,1.93)+.6*bell(u,2.32,2.56,2.7,3.17)
      v.twist=.16*v.bow*Math.sin(u*24)
      v.jump=bell(u,1.72,2.08,2.1,2.52)*(a.kind==='spark'?.68:.43)
      v.left=v.right=v.jump;v.tilt=.18*bell(u,2.6,3,3.5,4.4);break
    case 'peek':v.bow=.49*w;v.look=.52*w*rock;v.twitch+=.18*w;break
    case 'pride':v.pitch=-.28*w;v.blink=.84*w;v.tilt=.14*w;break
    case 'stars':case 'wish':
      v.pitch=-.54*w;v.look=.44*w*Math.sin(2*u);v.left=a.kind==='wish'?w:0;break
    case 'petal':case 'drift':case 'glint':
      v.pitch=-.25*w;v.look=.5*w*rock;v.left=w*Math.max(0,-rock);v.right=w*Math.max(0,rock)
      v.jump=a.kind==='glint'?.3*v.left:0;v.tilt=a.kind==='drift'?.28*w:0;break
    case 'twirl':case 'sway':
      v.twist=w*rock*.34;v.tilt=-.28*w*rock;v.wag=w*rock*.55
      v.jump=a.kind==='twirl'?.18*w*Math.abs(rock):0;break
    case 'surf':
      v.bow=w*(.4+.38*rock);v.tilt=.28*w*Math.cos(3.4*u);v.wag=w*rock*.46;break
    case 'buzz':
      v.twitch=w*.31*Math.sin(16*u);v.wag=w*.42*Math.sin(12*u);v.look=w*.35*rock;break
    case 'skip':
      v.jump=.37*(bell(u,.6,1,1.05,1.48)+bell(u,1.65,2.05,2.1,2.53))
      v.left=v.jump*1.6;v.tilt=.38*bell(u,2.53,2.9,3.8,4.4);break
    case 'pluck':
      v.left=bell(u,.25,1.1,3.4,4);v.pitch=-.33*w+.63*bell(u,1.6,2.1,3.5,4.2)
      v.wash=bell(u,1.5,2,3.4,4);v.mouth=v.wash*Math.max(0,beat);v.look=-v.wash*.3;break
    case 'bow':
      v.bow=bell(u,.35,1.75,2.68,4.18);v.pitch=.38*v.bow;v.blink=v.bow;v.twist=.11*w;break
    case 'fish':
      v.bow=.55*w;v.pitch=.37*w;v.look=-.3*w;v.left=w*Math.max(0,beat);v.twitch=v.left*.22;break
    case 'follow':
      v.look=.55*w*rock;v.pitch=w*(.25-.19*u);v.tilt=.23*w*Math.cos(u*3.4);break
    case 'flutter':
      v.left=v.right=w*(.52+.4*Math.sin(u*11));v.tilt=.2*w*rock;v.wag=w*rock*.35;break
    case 'shade':
      v.pitch=-.42*w;v.left=bell(u,.65,1.3,3.25,4);v.wash=v.left;v.blink=v.left*.87;v.tilt=-.24*w;break
    case 'rise':
      v.bow=bell(u,0,.9,1.83,2.2);v.jump=.81*bell(u,1.9,2.44,2.6,3.32)
      v.left=v.right=v.jump;v.pitch=-.4*v.jump;v.twist=.3*w*rock;break
    default:v.pitch=-.19*w;v.look=.47*w*Math.sin(u*2);v.tilt=.24*w*rock
  }
  if(!['look','stretch','peek','pounce','wash','knead','yawn'].includes(a.kind))v.spark=w
  return v
}

// Pivot through the front before walking away. Blend into the stance only
// once the walk has slowed, so a moving cat never slides in a sitting pose.
export function pairGait(time,a,turn,heading){
  const u=time-a.start-a.out,end=a.hold
  const settle=smooth((u+250)/450)
  const depart=smooth((u-end+620)/560)
  const back=heading>0?heading-Math.PI:heading+Math.PI
  const delta=turn-heading
  const arrival=heading+Math.atan2(Math.sin(delta),Math.cos(delta))*settle
  const departure=turn+Math.atan2(Math.sin(back-turn),Math.cos(back-turn))*depart
  const yaw=depart>0?departure:arrival
  const step=Math.max(1-smooth((u+200)/230),smooth((u-end+35)/210))
  return {yaw,step}
}

// Local paw stroke. Raise before swinging, then sweep through at toy height.
// The tabletop cat jumps from the side so the visitor's seat stays clear.
export function batPose(beat,dir,spoon,table,scale){
  const yaw=dir*(table?1.98:1.04)
  const side=-dir
  const forward=.424+.36*beat.reach+.107*beat.follow-.13*beat.raise
  const high=table?.25:spoon?.145:Math.max(.18,Math.min(.43,.35/scale))
  const height=.145+.35*beat.raise+(high-.145)*beat.reach+.09*beat.follow
  const reach=.784*scale+(spoon?0:.32)
  return {
    side,yaw,forward,height,weight:beat.focus,
    dx:Math.sin(yaw)*reach+Math.cos(yaw)*side*.24*scale,
    dz:Math.cos(yaw)*reach-Math.sin(yaw)*side*.24*scale
  }
}
export function tablePounce(ms,scale){
  const rise=unit(1+ms/385),fall=unit(ms/395)
  const air=(1-(1-rise)**2)*(1-fall**2)
  return {
    lift:air*((1.43-.072)/scale-.25),
    reach:smooth(rise)*smooth(1-fall),
    brace:bell(ms,-640,-455,-410,-285)+bell(ms,300,405,430,635)
  }
}
