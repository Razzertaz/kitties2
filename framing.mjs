// Orthographic half-extents in world units. HUD insets are CSS pixels.
const clamp=(x,low,high)=>Math.max(low,Math.min(high,x))

// The rear furniture stays fixed. Only the walkable rows in front stretch.
export const floorDepth=(row,depth)=>(row-76)*.109+1.48+Math.max(0,row-49)*depth/66
export const floorRow=(z,depth)=>49+(z-floorDepth(49,depth))/(.109+depth/66)

export function cafeFrame(w,h,bottom,near=false){
  const aspect=w/h
  const headroom=clamp((1.26-aspect)/.84,0,1)
  const pitch=.43+headroom*.24
  const sin=Math.sin(pitch),cos=Math.cos(pitch)
  // Reserve the bottom controls below the front row, bowls and yarn.
  const floor=-5.85*sin
  const top=5.96
  const right=Math.max(8.57,aspect*5.15,aspect*(top-floor)*.5/(1-Math.min(.31,bottom/h)))
  const height=right/aspect
  // Taller rooms get a deeper play area, without stretching cats or furniture.
  const spare=Math.max(0,2*height*(1-bottom/h)-(top-floor))
  const depth=clamp((spare-2)*.65/sin,0,24)
  const low=floor-depth*sin
  const center=Math.min((top+low)*.5,(height+low)-2*height*Math.min(.31,bottom/h))
  const half=near?Math.min(height,Math.max(6.6,3.55/aspect)):height
  return {right:half*aspect,half,pitch,depth,center:center/cos,range:Math.max(0,8.57-half*aspect)}
}

export function gardenFrame(w,h,n,top,bottom){
  // Use the area between the two docks to choose rows and framing.
  const available=Math.max(h*.42,h-top-bottom)
  const aspect=w/available
  const compact=aspect<.79
  const cols=compact?2:n<=2?2:n<=4||aspect<1.38?4:6
  const rows=Math.max(1,Math.ceil(n/cols))
  const spacing=compact?2.16:cols===6?2.34:3.26
  const stride=compact?2.26:3.58
  const scale=compact?(rows>4?.71:.88):cols===6?.87:1
  const angle=compact?.76:.62
  const span=(rows-1)*stride
  const origin=compact?-.15:rows===3?1.15:1
  const min=-(origin+span*.5+.5)*Math.sin(angle)-.38
  const max=Math.max(4.65,2.52*scale*Math.cos(angle)-(origin-span*.5)*Math.sin(angle))
  const zoom=Math.min(w/(compact?7.2:16.5),available/(max-min))
  return {cols,rows,scale,stride,spacing,origin,compact,angle,
    half:h/(2*zoom),right:w/(2*zoom),center:(max+min)*.5+(top-bottom)/(2*zoom)}
}
