import {TorusGeometry,OctahedronGeometry} from 'three'

// Small tabletop versions of the upgrades that change a whole room or view.
// Return the camera elevation. The studio fits the model to its square frame.
export function catalogue({group,oval,drum,box,tube,shape,basic,pot,wood,oak,ivory,teal,rose,dark,gold}){
  const {sin,cos,PI}=Math
  const brass='#edaa48',pink='#ed7494',frame='#276660',blue='#6dcdd6'
  function star(p,x,y,z,r){
    shape(p,new OctahedronGeometry(r),basic('#ffeb84'),x,y,z,1,1.56,1)
  }
  function bloom(p,x,y,z,r){
    for(let i=0;i<5;i++){
      const a=i*2*PI/5
      oval(p,pink,x+r*.55*sin(a),y+r*.55*cos(a),z,r*.52)
    }
    oval(p,rose,x,y,z+.05,r*.57)
    oval(p,gold,x,y,z+r*.72,r*.23)
  }
  function garden(p,key){
    drum(p,teal,0,.06,0,1.12,.15,1.02)
    drum(p,'#94bf68',0,.16,0,1.07,.08)
    if(key==='fountain'){
      for(let i=0;i<2;i++){
        const r=.93-.42*i,y=.34+i*.62
        drum(p,ivory,0,y,0,r,.26,r*.65)
        drum(p,blue,0,y+.14,0,r*.91,.06)
        drum(p,brass,0,y+.33,0,.09,.44,.2)
      }
      for(let i=0;i<6;i++){
        const x=sin(i*PI/3),z=cos(i*PI/3)
        tube(p,blue,.044,[0,1.4,0],[x*.28,1.49,z*.28],[x*.43,1.13,z*.43])
        tube(p,blue,.05,[x*.37,1.1,z*.37],[x*.58,1,z*.58],[x*.67,.51,z*.67])
      }
      return
    }
    if(key==='starRoses'){
      for(const d of [-1,0,1]){
        const x=d*.59,y=d?1:1.55
        tube(p,frame,.053,[0,.15,0],[x,.63,0],[x,y,0])
        bloom(p,x,y,0,.4)
        star(p,x,y,.33,.15)
        oval(p,teal,x*.68+.22,.45,.21,.24,.1,.09).rotation.z=.62
      }
      return
    }
    const well=key.startsWith('wishingWell'),butterfly=key==='pavilion'
    if(well){
      for(let j=0;j<3;j++)for(let i=0;i<10;i++){
        const a=(i+j*.5)*PI/5
        box(p,i%2?ivory:'#ffd69e',.72*sin(a),.25+j*.21,.72*cos(a),.44,.2,.17,.035).rotation.y=a
      }
      drum(p,blue,0,.65,0,.67,.06)
      for(const d of [-1,1])box(p,wood,d*.62,1,0,.13,1.48,.14)
      drum(p,key==='wishingWell2'?gold:rose,0,1.86,0,.12,.65,1.08,8)
      drum(p,wood,0,1.3,0,.066,1.6).rotation.z=PI/2
      drum(p,oak,0,1.1,0,.02,.4)
      drum(p,brass,0,.93,0,.21,.27,.15)
      for(const d of key==='wishingWell2'?[-1,1]:[0])star(p,d*.31,1.85,.79,.18)
      return
    }
    for(const d of [-1,1]){
      for(const z of [-.42,.42])drum(p,frame,d*.76,.82,z,.061,1.28)
      box(p,brass,0,1.46,d*.42,1.7,.1,.09)
      box(p,butterfly?'#865b97':teal,d*.44,1.7,0,1.12,.12,1.29,.055).rotation.z=-d*.56
      for(let j=0;j<3;j++)bloom(p,d*.8,.32+j*.29,.51,.19)
    }
    if(butterfly){
      for(const d of [-1,1]){
        oval(p,gold,d*.28,1.15,.66,.23,.39,.09).rotation.z=-d*.72
        oval(p,rose,d*.24,.79,.66,.225,.21,.09)
      }
      oval(p,dark,0,.97,.72,.066,.32,.085)
    }else if(key==='extension'){
      box(p,ivory,0,.86,.54,.81,.12,.08)
      box(p,ivory,0,.86,.54,.12,.81,.08)
    }else pot(p,0,.18,0,.48)
  }
  return function productModel(p,key){
    if(key==='bell'){
      drum(p,wood,0,.1,0,1,.2)
      oval(p,gold,0,.28,0,.84,.83,.84)
      drum(p,brass,0,.28,0,.93,.12)
      drum(p,dark,0,1.16,0,.084,.26)
      oval(p,ivory,0,1.31,0,.27,.12,.27)
    }else if(key==='guardian'){
      oval(p,gold,0,.42,0,.32,.42,.29)
      oval(p,gold,0,.86,0,.42,.33,.31)
      for(const d of [-1,1]){
        drum(p,gold,d*.24,1.18,0,.018,.3,.135)
        oval(p,dark,d*.16,.9,.29,.031)
      }
      oval(p,rose,0,.71,.3,.054)
    }else if(key==='bunting'){
      tube(p,wood,.04,[-1.42,.42,0],[0,0,0],[1.42,.42,0])
      for(const i of [-1,0,1])drum(p,[gold,rose,teal][i+1],i*.91,.18*i*i-.5,0,.47,1,.01,3).rotation.y=.52
    }else if(key==='rail'){
      tube(p,wood,.045,[-1.64,.8,0],[0,.54,0],[1.64,.8,0])
      for(const i of [-1,0,1]){
        const card=group(p,i*1.04,i*i*.13,0)
        card.rotation.z=i*.13
        box(card,ivory,0,0,0,.93,1.2,.08,.04)
        box(card,[teal,rose,brass][i+1],0,.06,.05,.79,.86,.04)
        oval(card,ivory,0,.03,.095,.25,.21,.06)
        for(const d of [-1,1])drum(card,ivory,d*.16,.22,.1,.01,.23,.1)
        box(card,oak,0,.56,.11,.14,.35,.14,.035)
      }
    }else if(['golden','night','lantern','day'].includes(key)){
      const night=key==='night'||key==='lantern'
      box(p,wood,0,0,0,2.4,2.08,.24,.12)
      box(p,night?'#343460':key==='day'?blue:'#ff8560',0,0,.13,2.19,1.88,.08)
      oval(p,basic(night?'#ffeecc':'#ffe069'),.37,.32,.22,.4,.4,.064)
      for(let i=0;i<3;i++)box(p,[teal,blue,frame][i],0,-.42-.2*i,.23+i*.06,2.2,.26,.1,.05)
      if(night)for(let i=0;i<3;i++)star(p,-.88+i*.3,.47+.22*sin(i*4),.23,.07)
      if(key==='lantern'){
        oval(p,rose,-.44,.13,.71,.45,.64,.45)
        for(const d of [-1,1])drum(p,brass,-.44,.13+d*.59,.71,.23,.14)
      }
    }else if(key.startsWith('room-')){
      const theme=rooms[Number(key.slice(5))-1]
      box(p,oak,0,0,0,3,.16,1.83,.07)
      box(p,ivory,0,.94,-.84,3,1.87,.15)
      for(const d of [-1,1]){
        const color=(d<0?theme.left:theme.right)[1]
        box(p,color,d*.72,.41,0,1.25,.56,1.24,.17)
        box(p,color,d*.72,.79,-.49,1.28,1.25,.36,.15)
        oval(p,ivory,d*.72,1.08,-.32,.08)
      }
    }else if(key==='journal'||key==='finder'||key==='matchmaker'){
      box(p,teal,0,.89,0,1.46,1.79,.44,.1)
      box(p,ivory,.08,.89,0,1.39,1.62,.29,.07)
      box(p,brass,-.49,.89,.23,.076,1.76,.04)
      if(key==='finder'){
        shape(p,new TorusGeometry(.47,.077,10,40),gold,.09,1.07,.32)
        box(p,oak,.64,.48,.32,.18,.81,.17,.07).rotation.z=.76
      }else{
        for(const d of [-1,1])oval(p,key==='journal'?gold:pink,.1+d*.175,.93,.29,.24,.42,.1).rotation.z=-d*.7
        box(p,rose,.35,.05,0,.28,.46,.03)
      }
    }else if(key.startsWith('nursery')){
      for(const d of [-1,1]){
        const loft=key==='nursery12',y=loft?(d+1)*.52:0,x=loft?0:d*.95
        oval(p,d<0?rose:'#9066b3',x,y+.22,0,.91,.35,.76)
        oval(p,ivory,x,y+.48,0,.77,.15,.65)
        if(key==='nursery12')box(p,oak,d*.83,.83,0,.12,1.54,.18)
      }
      return .53
    }else garden(p,key)
    return .18
  }
}
