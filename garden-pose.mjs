const clamp=x=>Math.max(0,Math.min(1,x))
const smooth=x=>clamp(x)**2*(3-2*clamp(x))
const ramp=(t,a,b)=>smooth((t-a)/(b-a))
const windowed=(t,a,b,c,d)=>ramp(t,a,b)*(1-ramp(t,c,d))
const {sin,PI}=Math

// Keep couples together even when the roll order changes. Prefer the seats
// the two cats already occupy, then let single guests keep their old seats.
export function gardenSeats(cats,pairs,previous){
  const seats=Array(cats.length).fill(null),mates=new Map()
  const seat=c=>previous.get(c.id)?.slot
  const cost=(c,i)=>seat(c)==null?0:Math.abs(seat(c)-i)
  const stable=({a,b})=>seat(a)!=null&&seat(b)!=null&&Math.floor(seat(a)/2)===Math.floor(seat(b)/2)
  for(const {a,b} of [...pairs].sort((a,b)=>Number(stable(b))-Number(stable(a)))){
    let best=Infinity,index,left,right
    for(let i=0;i<seats.length-1;i+=2){
      if(seats[i])continue
      for(const [x,y] of [[a,b],[b,a]]){
        const value=cost(x,i)+cost(y,i+1)
        if(value<best){best=value;index=i;left=x;right=y}
      }
    }
    seats[index]=left;seats[index+1]=right
    mates.set(left.id,right.id);mates.set(right.id,left.id)
  }
  const singles=cats.filter(c=>!mates.has(c.id))
  for(const c of singles)if(seats[seat(c)]===null)seats[seat(c)]=c
  for(const c of singles)if(!seats.includes(c))seats[seats.indexOf(null)]=c
  return {seats,mates}
}

// A shared clock keeps both sides of the greeting in sync. Lean, gaze and
// cheek contact are local pose changes, never extra distance for the paws.
export function gardenBeat(time,id,mate,side,spacing,scale,reduced){
  const still={x:0,z:0,yaw:0,gaze:0,lean:0,rub:0,blink:0,ear:0,heart:0,step:0,paw:0,sniff:0}
  if(reduced)return still
  if(!mate){
    const t=(time+id*3.71)%12
    const sniff=windowed(t,1,2.1,3.2,4.2)
    const stroll=windowed(t,.08,1.51,3.8,5.49)
    const walk=windowed(t,.08,.51,1.02,1.5)+windowed(t,3.8,4.32,4.95,5.49)
    return {...still,x:.18*side*scale*stroll,z:.46*scale*stroll,step:walk*.38,sniff,
      yaw:.22*sin(id*3.8)+side*.36*stroll,gaze:.34*sin(.84*time+id),
      blink:windowed(t,6,6.25,6.53,6.83),ear:windowed(t,8,8.2,8.33,8.65),paw:windowed(t,8.2,8.57,8.77,9.43)}
  }
  const seed=Math.min(id,mate)*.91+Math.max(id,mate)*.41
  const t=(time+seed%1.35)%(12.8+seed%3)
  const approach=windowed(t,1.35,3.35,8.4,10.7)
  const turn=windowed(t,.38,1.43,7.8,8.47)
  const touch=windowed(t,3.31,4.16,7.14,8.1)
  const nuzzle=touch*sin((t-4.1)*3.2+side*.52)
  const stepIn=windowed(t,1.28,1.83,2.7,3.35)
  const stepOut=windowed(t,8.34,8.99,10.04,10.75)
  const distance=Math.max(0,spacing*.5-.98*scale)
  return {
    x:side*distance*approach,
    z:scale*(.29*stepIn+.42*stepOut+side*.07*approach),
    yaw:side*(.56*turn+.52*stepIn-.83*stepOut-.18*touch),
    gaze:side*(.35*windowed(t,.05,.74,7.6,8.34)+.07*nuzzle),
    step:Math.min(1,distance/scale+.1)*(.68*stepIn+.8*stepOut),
    lean:touch,rub:nuzzle,blink:windowed(t,3.7,4.16,6.85,7.6),
    ear:windowed(t,2.78,2.97,3.06,3.39),heart:clamp((t-4.2)/2.95),paw:0,sniff:0
  }
}

// On a partner change, take the right side of the path. Two cats exchanging
// places then pass on opposite sides rather than moving through one another.
export function gardenPath(fromX,fromZ,toX,toZ,seconds){
  const dx=toX-fromX,dz=toZ-fromZ,length=Math.hypot(dx,dz)
  const u=length<.001?1:clamp(seconds/Math.max(.7,length/2.5))
  const progress=smooth(u),arc=sin(PI*progress)*Math.min(.98,length*.34)/Math.max(length,.001)
  return {x:fromX+dx*progress-dz*arc,z:fromZ+dz*progress+dx*arc,done:u>=1}
}
