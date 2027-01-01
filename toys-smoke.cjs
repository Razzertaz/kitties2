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
   for(const spoon of [false,true,false]){
    await p.click(spoon?"#tapSpoon":"#tapYarn",{timeout:8000})
    const result=await p.evaluate(()=>{
      const r=activity.run
      if(!r)return null
      const now=Date.now()
      const frame=ms=>{activity.frame(s,now,ms);paintScene()}
      frame(r.spoon?spoonTap:r.contact)
      if(r.spoon)frame(r.passes[0].at-spoonTap)
      frame(220)
      const moved=r.spoon?r.spoon.y>300:activity.ball[0]!==r.origin[0]
      frame(r.duration-(activity.time-r.at)+1)
      return [!!r.spoon,moved,!activity.run,document.querySelectorAll("dialog[open]").length]
    })
    assert.deepEqual(result,[spoon,true,true,0])
   }
   assert.deepEqual(errors,[])
   await p.close()
   console.log((flat?"Illustrated":"3D")+" café toy taps and replay passed")
  }
 }finally{await b.close()}
})()
