// Local +Z points from the hips toward the nose. One stride is measured
// in adult body units so smaller kittens take more steps over the same path.
export const strideLength=1.48
export function pawStep(cycle,front,right){
  // Each hind paw lands shortly before the front paw on the same side.
  const phase=(cycle+(right?.5:0)+(front?.8:0))%1
  const stance=.6,span=strideLength*stance
  if(phase<stance)return {reach:span/2-phase*strideLength,lift:0}
  const swing=(phase-stance)/(1-stance)
  return {reach:span*(swing*swing*(3-2*swing)-.5),lift:.19*Math.sin(Math.PI*swing)**2}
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

export function headAngles(asleep,nap,walk,cursor,x,q,eat,love,reduced){
  const alert=asleep?0:1-nap
  const gaze=reduced?0:Math.max(-.35,Math.min(.35,(cursor-x)*.065))
  return [
    (eat?.56+.12*Math.sin(12*q):-.16+.048*Math.sin(q*2))*alert+.085*nap,
    (gaze+.125*Math.sin(q*1.38))*alert*(1-walk)+.14*nap,
    (love?.27*Math.sin(q*5):.069*Math.cos(q))*alert-.18*nap
  ]
}
