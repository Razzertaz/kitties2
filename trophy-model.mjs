import * as T from 'three'

// Keep the enamel, brass and porcelain glossy under the café lights.
const glaze=new T.MeshStandardMaterial({vertexColors:true,metalness:.18,roughness:.245})
const {PI,sin,cos}=Math
const brass='#e69a23',gold='#ffd45c',edge='#fff2ae',ink='#302036',ruby='#c82137',jade='#008b82'

export function trophyFactory({group,shape,oval:round,drum,tube,bake}){
  // Small beads are baked by the dozen. Save the fine mesh for larger shapes.
  const bead=new T.SphereGeometry(1,10,7)
  const oval=(p,c,x,y,z,w,h=w,d=w)=>Math.max(w,h,d)<.12?
    shape(p,bead,c,x,y,z,w,h,d):round(p,c,x,y,z,w,h,d)
  const ring=(p,c,x,y,z,r,w)=>shape(p,new T.TorusGeometry(r,w,8,36),c,x,y,z)
  const band=(p,c,y,r,w)=>ring(p,c,0,y,0,r,w).rotation.x=PI/2
  const relief=(p,points,c,x,y,z,size,depth=.015)=>{
    const outline=new T.Shape(points.map(([u,v])=>new T.Vector2(size*u,size*v)))
    return shape(p,new T.ExtrudeGeometry(outline,{depth,bevelSize:.009,bevelThickness:.008,bevelSegments:2}),c,x,y,z)
  }
  const star=[[0,1],[.21,.23],[.82,0],[.21,-.23],[0,-1],[-.21,-.23],[-.82,0],[-.21,.23]]
  function pedestal(p,c,r){
    drum(p,ink,0,-.895,0,r,.176,r*.98,48)
    drum(p,c,0,-.89,0,r+.01,.092,r+.01,48)
    band(p,brass,-.97,r,.028)
    band(p,gold,-.811,r,.026)
    drum(p,brass,0,-.785,0,r*.91,.06,r,48)
    for(let i=0;i<12;i++){
      const a=i*PI/6
      oval(p,edge,sin(a)*r,-.89,cos(a)*r,.038)
    }
  }
  function cup(root,color,crest,grand){
    const bowl=group(root)
    pedestal(root,color,.56)
    drum(root,gold,0,-.59,0,.115,.33,.32)
    oval(root,color,0,-.47,0,.175,.119,.175)
    band(root,edge,-.47,.17,.019)
    drum(root,brass,0,-.33,0,.346,.18,.09)
    for(const d of [-1,1]){
      tube(bowl,gold,.058,[d*.51,.43,0],[d*.78,.5,0],[d*.875,.36,0],[d*.77,.115,0],[d*.37,-.126,0])
      oval(bowl,color,d*.776,.49,0,.079)
    }
    const profile=[[0,-.315],[.29,-.255],[.45,-.08],[.545,.19],[.59,.48],[.54,.48],[.49,.18],[.355,0],[0,-.17]]
    shape(bowl,new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),48),gold,0,0,0)
    band(bowl,brass,.47,.579,.043)
    band(bowl,edge,.503,.582,.023)
    for(const d of [-1,1]){
      oval(bowl,brass,0,.165,d*.52,.356,.351,.079)
      oval(bowl,color,0,.165,d*.535,.317,.318,.08)
      ring(bowl,edge,0,.165,d*.571,.309,.021)
      relief(bowl,crest.map(([u,v])=>[u,-v]),ink,0,.165,d*.617,.021).rotation.y=d<0?PI:0
    }
    if(grand){
      for(let j=0;j<8;j++){
        const a=j*PI/4,r=.46,h=.215+.106*cos(a*4)
        const tip=drum(bowl,brass,r*sin(a),.49+h/2,r*cos(a),.03,h,.17,6)
        tip.rotation.y=a
        oval(bowl,j%2?edge:color,r*sin(a),.49+h,r*cos(a),.066)
      }
    }
    bake(bowl,glaze)
    return t=>{bowl.rotation.y=.46*sin(t*1.52)}
  }
  function maneki(root,royal){
    const body=royal?'#ffbd26':'#fff7ec',muzzle=royal?'#ffe381':'#ffffff',blush=royal?'#f57226':'#ff9191'
    pedestal(root,royal?jade:ruby,.61)
    oval(root,ruby,0,-.73,0,.57,.086,.51)
    oval(root,body,0,-.346,0,.472,.568,.401)
    oval(root,muzzle,0,-.393,.224,.364,.377,.235)
    tube(root,body,.094,[.13,-.61,-.12],[.34,-.6,-.38],[.485,-.32,-.31],[.443,-.16,-.254])
    oval(root,royal?gold:ink,.443,-.16,-.254,.099)
    // Glazed collar, bell and a stamped koban held under the lowered paw.
    band(root,ruby,-.025,.411,.069)
    oval(root,gold,0,-.09,.49,.108)
    ring(root,brass,0,-.09,.49,.106,.017).rotation.x=PI/2
    oval(root,ink,0,-.126,.592,.018,.025,.01)
    const coin=group(root,.222,-.42,.451)
    coin.rotation.z=-.31
    oval(coin,brass,0,0,0,.202,.288,.062)
    oval(coin,gold,0,0,.016,.178,.255,.062)
    relief(coin,star,royal?ruby:brass,0,0,.077,.139)
    bake(coin,glaze)
    oval(root,body,.389,-.312,.349,.165,.238,.153).rotation.z=.34
    const head=group(root,0,.335,0)
    oval(head,body,0,0,0,.578,.453,.467)
    for(const d of [-1,1]){
      oval(root,body,d*.292,-.636,.275,.202,.126,.20)
      for(let i=-1;i<=1;i++)oval(root,muzzle,d*.292+i*.073,-.64,.402,.067,.079,.086)
      const ear=group(head,d*.34,.285,0)
      ear.rotation.z=-d*.38
      drum(ear,body,0,.09,0,.036,.419,.257).scale.z=.76
      oval(ear,body,0,.299,0,.036,.035,.028)
      relief(ear,[[-1,-1],[0,1.42],[1,-1]],blush,0,.068,.117,.123).rotation.x=-.359
      bake(ear,glaze)
      // Closed smiling eyes, cheeks and fine painted whiskers.
      tube(head,ink,.021,[d*.112,.026,.46],[d*.201,.092,.435],[d*.299,.032,.398])
      oval(head,blush,d*.288,-.076,.395,.077,.043,.018).rotation.y=d*.45
      oval(head,muzzle,d*.077,-.103,.42,.122,.083,.061)
      tube(head,ink,.011,[0,-.073,.485],[d*.064,-.127,.484],[d*.122,-.096,.482])
      for(let i=0;i<2;i++)tube(head,ink,.01,[d*.359,-.047-i*.059,.358],[d*.45,-.036-i*.083,.307],[d*.542,-.022-i*.114,.228])
      oval(head,royal?brass:d<0?ink:'#db782b',d*.141,.318,.26,.055,.134,.069).rotation.x=-.67
    }
    oval(head,royal?ruby:'#cd3745',0,-.052,.477,.047,.03,.032)
    if(royal){
      ring(head,brass,0,.42,0,.298,.042).rotation.x=PI/2
      for(let i=0;i<6;i++){
        const a=i*PI/3
        shape(head,new T.OctahedronGeometry(.098),i%2?jade:ruby,.269*sin(a),.478,.269*cos(a),.87,1.43,.88)
      }
    }
    bake(head,glaze)
    const arm=group(root,-.481,-.193,.222)
    oval(arm,body,0,.265,0,.139,.41,.141)
    oval(arm,body,0,.615,0,.177,.183,.16)
    oval(arm,blush,0,.596,.153,.083,.064,.023)
    for(let i=-1;i<=1;i++)oval(arm,blush,i*.076,.711-.02*Math.abs(i),.134,.028,.034,.023)
    bake(arm,glaze)
    let sun
    if(royal){
      sun=group(root,0,.278,-.434)
      ring(sun,gold,0,0,0,.681,.022)
      ring(sun,brass,0,0,0,.621,.012)
      for(let i=0;i<16;i++){
        const a=i*PI/8
        relief(sun,star,i%2?edge:gold,.683*sin(a),.683*cos(a),0,i%2?.052:.09).rotation.z=-a
      }
      bake(sun,glaze)
    }
    return t=>{
      arm.rotation.x=.52+.47*sin(t*3.84)
      arm.rotation.z=.116+.034*cos(t*3.84)
      if(sun){
        sun.rotation.z=t*.34
        head.rotation.z=.075*sin(t*1.92)
      }
    }
  }
  return ({cat,royal,color,crest,grand})=>{
    const root=new T.Group()
    const pose=cat?maneki(root,royal):cup(root,color,crest,grand)
    bake(root,glaze)
    const glints=[]
    if(grand){
      const n=royal?7:2
      for(let i=0;i<n;i++){
        const light=relief(root,star,new T.MeshBasicMaterial({color:i%2?'#ffea70':'#fffbe3'}),0,0,0,.08)
        light.material.userData.local=true
        glints.push(light)
      }
    }
    root.userData.animate=t=>{
      pose(t)
      glints.forEach((g,i)=>{
        const phase=t*.43+i/glints.length,beat=phase%1
        g.position.set((i%2?1:-1)*(.64+.07*cos(i+6*beat)),.1+.77*beat,.34+.146*sin(i))
        g.scale.setScalar(.02+1.23*sin(beat*PI)**4)
        g.rotation.z=phase*PI
      })
    }
    root.userData.animate(0)
    return root
  }
}
