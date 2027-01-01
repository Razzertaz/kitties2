const {chromium}=require("playwright-core")
const assert=require("node:assert/strict")
const url=process.env.CAFE_TEST_URL||require("node:url").pathToFileURL(__dirname+"/index.html").href
;(async()=>{
 const b=await chromium.launch({channel:"msedge",args:["--enable-unsafe-swiftshader","--use-angle=swiftshader"]})
 try{
  for(const flat of [false,true]){
   const p=await b.newPage({viewport:{width:flat?390:980,height:740}})
   const errors=[]
   p.on("pageerror",e=>errors.push(String(e)))
   if(flat)await p.addInitScript(()=>{
    const get=HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext=function(name,...args){
      return name==="webgl2"?null:get.call(this,name,...args)
    }
   })
   await p.goto(url)
   await p.waitForSelector(flat?"#animals .pet":"#view canvas")
   assert.equal(await p.locator("#toy button:visible").count(),0)
   if(flat){
    const counts=await p.evaluate(()=>{
     const original=Date.now,now=original(),start=activity.time
     try{
      cancelAnimationFrame(frameId);frameId=null
      activity.clear();activity.arrange(roomCats(s),true)
      const seen=[document.querySelectorAll("#meals>div").length]
      activity.perform(s,{type:"care",id:1,key:"food"},now)
      for(const t of [50,800,1700,2100]){
       Date.now=()=>now+t
       activity.time=start+t
       paintScene()
       seen.push(document.querySelectorAll("#meals>div").length)
      }
      return seen
     }finally{Date.now=original;s=newGame(now,77)}
    })
    assert.deepEqual(counts,[0,0,1,0,0])
   }
   await p.evaluate(()=>{
    s.owned.push("ball","regulars")
    s.ballOut=true
    s.cats[0].special="rainbow"
    s.cats[0].g[3]="ll"
    render()
    cancelAnimationFrame(frameId);frameId=null
    activity.clear()
    activity.arrange(roomCats(s),true)
    paintScene()
   })
   for(const spoon of [false,true,false,true]){
    if(spoon&&!flat&&p.viewportSize().width!==390){
      await p.setViewportSize({width:390,height:800})
      await p.evaluate(()=>{
        addBase(s,"Mist","female",Date.now())
        render()
        cancelAnimationFrame(frameId);frameId=null
        activity.clear();activity.arrange(roomCats(s),true);paintScene()
      })
    }
    await p.click(spoon?"#tapSpoon":"#tapYarn",{timeout:8000})
    const result=await p.evaluate(()=>{
      const r=activity.run
      if(!r)return null
      const now=Date.now()
      const frame=ms=>{activity.frame(s,now,ms);paintScene()}
      const until=t=>frame(t-(activity.time-r.at))
      if(r.spoon){
        until(spoonTap-120);until(spoonTap);until(spoonLand+100)
        if(!(r.spoon.lift>0))throw Error("Missing spoon rebound")
      }
      const positions=()=>r.spoon.positions.map(({id})=>{
        const {left,top}=document.getElementById("pet"+id).style
        return [parseFloat(left),parseFloat(top)]
      })
      let planted
      for(const pass of r.passes){
        until(pass.at-110);until(pass.at);until(pass.at+120)
        if(activity.swat(pass.id)!==pass)throw Error("Missing follow-through")
        if(r.spoon){
          planted??=positions()
          until(pass.at+(pass===r.passes.at(-1)?410:770))
          positions().forEach(([x,y],i)=>{
            if(!(Math.hypot(x-planted[i][0],y-planted[i][1])<.01))throw Error("Spoon player drifted between taps")
          })
        }
      }
      const moved=r.spoon?r.spoon.y>300:activity.ballLift>0
      frame(r.duration-(activity.time-r.at)+1)
      return [!!r.spoon,moved,!activity.run,document.querySelectorAll("dialog[open]").length]
    })
    assert.deepEqual(result,[spoon,true,true,0])
   }
   for(const upgrade of ["regulars2","regulars3","coffee1","coffee2","reduced"]){
     const result=await p.evaluate(key=>{
       if(key==="reduced")s.reduced=true
       else s.owned.push(key)
       render()
       cancelAnimationFrame(frameId);frameId=null
       activity.clear()
       activity.time=7500
       paintScene()
       return [document.querySelectorAll("#view .regular .coffee").length,
         document.querySelectorAll("#view .guestHead").length,!!window.harbor3D]
     },upgrade)
     const count=upgrade==="regulars2"?2:3
     assert.deepEqual(result,[flat&&!upgrade.startsWith("regulars")?count:0,flat?count:0,!flat])
   }
   const visits=await p.evaluate(()=>{
     s.reduced=false
     while(s.cats.length<3)addBase(s,"Mist","female",Date.now())
     for(const c of s.cats)c.food=c.love=false
     render()
     cancelAnimationFrame(frameId);frameId=null
     activity.clear()
     const originalNow=Date.now,start=Date.now(),result=[]
     runGuestTimers=guestTimers(s,start)
     for(const elapsed of [3500,7000,10000]){
       const now=start+elapsed
       Date.now=()=>now
       runGuestTimers(now,slot=>{
         const ok=dispatch({type:"visit",slot})
         cancelAnimationFrame(frameId);frameId=null
         if(!ok)return false
         const cat=s.cats[slot],phase=activity.care.get(cat.id)[0]
         Date.now=()=>now+700
         activity.frame(s,phase.start+700,700);paintScene()
         const out=activity.position(cat,phase.start+700)
         Date.now=()=>now+1650
         activity.frame(s,phase.start+1650,950);paintScene()
         result.push([slot,Math.round(out[0]*9.6),Math.round(activity.position(cat,phase.start+1650)[0]*9.6)])
         return true
       })
     }
     Date.now=originalNow
     return result
   })
   assert.deepEqual(visits,[[0,350,350],[1,480,480],[2,610,610]])
   assert.deepEqual(errors,[])
   await p.close()
   console.log((flat?"Illustrated":"3D")+" café toy taps and replay passed")
  }
 }finally{await b.close()}
})()
