// Verify projected hit areas in an isolated browser, including the crowded endgame layout.
const {url,newPage,run}=require("./smoke-browser.cjs")
const assert=require("node:assert/strict")
const sizes=[[320,800],[390,844],[560,770],[780,780],[1050,760],[844,390],[640,320],[1080,360],[1440,600]]

async function layout(browser){
  const p=await newPage(browser)
  const errors=[]
  p.on("pageerror",e=>errors.push(String(e)))
  await p.goto(url)
  await p.evaluate(()=>{
    s.reduced=true
    for(let i=2;i<15;i++)addBase(s,"Mist",i%2?"female":"male",Date.now())
    s.owned.push("bench","kit","regulars","regulars2","regulars3","coffee1","ball","rail",...Garden.upgrades)
    for(const i of crownAwards)s.awards[awardId(i)]=Date.now()
    s.cards=s.cats.slice(0,3).map((c,i)=>({...c,id:51+i}))
    s.rail=s.cards.map(c=>c.id)
    s.garden={members:s.cats.slice(0,12).map(c=>c.id),paused:false,nursery:[],born:0}
    s.cats.forEach(c=>c.love=c.food=true)
    s.ballOut=true
    render()
  })
  for(const area of ["café","Cozy Corner","garden"]){
    if(area==="Cozy Corner")await p.evaluate(()=>{
      s.owned.push("cozy")
      s.active.push("cozy","blanket")
      activity.clear()
      activity.sit(s.cats[0],s.currentRoom,2,true,true)
      render()
    })
    if(area==="garden")await p.evaluate(()=>GardenUI.open())
    for(const [width,height] of sizes){
      await p.setViewportSize({width,height})
      const bad=await p.evaluate(area=>{
        const garden=area==="garden"
        if(garden)GardenUI.frame(performance.now())
        else paintScene()
        const selector=garden?".roseTag":".hit,.tipBubble,#serveCoffee,#careKitButton,#trophies,#tapYarn,#tapSpoon,.railPhoto,#crownTargets button"
        const buttons=[...document.querySelectorAll(selector)]
        const bad=[]
        if(buttons.length!==(garden?12:23+crownAwards.length+s.rail.length))bad.push("count "+buttons.length)
        if(area==="Cozy Corner"){
          const cat=$("pet"+s.cats[0].id),r=cat.getBoundingClientRect()
          if(r.x+r.width/2>=innerWidth*.35 || r.y+r.height/2<=innerHeight*.45)bad.push("sleeper outside the front left corner")
        }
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
}

module.exports={layout}
if(require.main===module)run(Object.values(module.exports))
