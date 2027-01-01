// Verify projected hit areas in isolated Edge, including the crowded endgame layout.
const {chromium}=require("playwright-core")
const assert=require("node:assert/strict")
const url=process.env.CAFE_TEST_URL||require("node:url").pathToFileURL(__dirname+"/index.html").href
const sizes=[[320,800],[390,844],[560,770],[780,780],[1050,760],[844,390],[640,320],[1080,360],[1440,600]]
;(async()=>{
 const b=await chromium.launch({channel:"msedge",args:["--enable-unsafe-swiftshader","--use-angle=swiftshader"]})
 try{
  const p=await b.newPage()
  const errors=[]
  p.on("pageerror",e=>errors.push(String(e)))
  await p.goto(url)
  await p.evaluate(()=>{
    s.reduced=true
    for(let i=2;i<15;i++)addBase(s,"Mist",i%2?"female":"male",Date.now())
    s.owned.push("bench","kit","regulars","regulars2","regulars3","ball",...Garden.upgrades)
    s.garden={members:s.cats.slice(0,12).map(c=>c.id),paused:false,nursery:[],born:0}
    s.cats.forEach(c=>c.love=c.food=true)
    s.ballOut=true
    render()
  })
  for(const area of ["café","garden","pier"]){
    if(area==="garden")await p.evaluate(()=>GardenUI.open())
    if(area==="pier"){
      await p.click('[data-action="rose home"]')
      await p.waitForSelector("#view canvas")
      await p.evaluate(()=>{BayUI.open();BayUI.handle("sail","0")})
    }
    for(const [width,height] of sizes){
      await p.setViewportSize({width,height})
      const bad=await p.evaluate(area=>{
        if(area==="café")paintScene()
        if(area==="garden")GardenUI.frame(performance.now())
        if(area==="pier")BayUI.frame(performance.now())
        const selector={"café":".hit,#setSail,#serveCoffee,#trophies,#tapYarn,#tapSpoon","garden":".roseTag","pier":".cast"}[area]
        const buttons=[...document.querySelectorAll(selector)]
        const bad=[]
        if(buttons.length!==({"café":20,"garden":12,"pier":3})[area])bad.push("count "+buttons.length)
        for(const el of buttons){
          const r=el.getBoundingClientRect()
          const other=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest("button")
          if(r.left<-.5||r.right>innerWidth+.5||r.top<0||r.bottom>innerHeight+.5||other!==el)
            bad.push(el.id+" → "+(other?.id||other?.dataset.action||"outside"))
        }
        return bad
      },area)
      if(bad.length)errors.push([area,width,height,bad])
    }
    console.log(area,JSON.stringify(errors))
  }
  assert.deepEqual(errors,[])
 }finally{await b.close()}
})()
