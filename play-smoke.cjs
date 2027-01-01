const {chromium}=require("playwright-core")
const assert=require("node:assert/strict")
const url=process.env.CAFE_TEST_URL||require("node:url").pathToFileURL(__dirname+"/index.html").href
;(async()=>{
 const b=await chromium.launch({channel:"msedge",args:["--enable-unsafe-swiftshader","--use-angle=swiftshader"]})
 try{
  for(const flat of [false,true]){
   const p=await b.newPage({viewport:{width:520,height:650}})
   const errors=[]
   p.on("pageerror",e=>{errors.push(e);console.log(e.stack)})
   if(flat)await p.addInitScript(()=>{
    const get=HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext=function(t,...a){return t==="webgl2"?null:get.call(this,t,...a)}
   })
   await p.goto(url)
   await p.click("#openMenu")
   assert.equal(await p.locator("#drawer button[hidden]:visible").count(),0)
   assert.equal(await p.locator("#drawer button:visible").evaluateAll(buttons=>
     buttons.filter(b=>!b.innerText.trim()&&!b.getAttribute("aria-label")).length),0)
   await p.keyboard.press("Escape")
   await p.evaluate(()=>{
    for(const c of s.cats)c.food=c.love=true
    const kitten=breed(s,s.cats[0],s.cats[1],1,Date.now(),()=>.25,()=>.75,()=>.008).babies[0].cat
    if(kitten.special!=="cosmic")throw Error("Expected Cosmic kitten")
    selected=kitten.id
    for(const id of fields){
     if(total(s)>=8)break
     if(!s.album[id])s.album[id]={name:"Clover",at:Date.now(),g:targets[id].map((v,i)=>v?.[0]||variants[i][0])}
    }
    s.owned.push("ball","regulars");s.ballOut=true;s.reduced=true;finish(s,Date.now());render()
    if(!validGame(s))throw Error("Invalid play fixture")
   })
   const coins=await p.evaluate(()=>s.coins)
   for(const game of ["roll","spoon"]){
    await p.click("#openMenu")
    await p.click('#playDoors [data-action="'+game+'"]')
    await p.waitForSelector(flat?"#playFriend":"#playWorld canvas")
    for(const [width,height] of [[320,568],[667,320],[520,650]]){
      await p.setViewportSize({width,height})
      assert(await p.evaluate(()=>{const d=document.querySelector("#playTable");return d.scrollWidth<=d.clientWidth+1&&d.scrollHeight<=d.clientHeight+1}),game+" "+width)
    }
    if(game==="spoon"){
     await p.click("#playSound")
     assert.equal(await p.locator("#playSound").getAttribute("aria-pressed"),"true")
    }
    // Record short flashes as they happen, even on a busy software renderer.
    if(game==="spoon")await p.evaluate(()=>{
      window.flashes=[]
      const observer=new MutationObserver(()=>{
        const lit=document.querySelector("#playCups .lit")
        if(lit)window.flashes.push(lit.innerText)
        if(window.flashes.length===2)observer.disconnect()
      })
      observer.observe(document.querySelector("#playCups"),{subtree:true,attributes:true,attributeFilter:["class"]})
    })
    await p.click("#playStart")
    if(game==="roll"){
     const rect=await p.locator("#playBoard").boundingBox()
     await p.mouse.move(rect.x+rect.width*.82,rect.y+rect.height*.8)
     await p.keyboard.press("ArrowLeft")
     await p.waitForFunction(()=>document.querySelector("#playLives").textContent.includes("♡")||s.playBest?.ball>0)
    }else{
     await p.waitForSelector("#playCups button:enabled")
     const sequence=await p.evaluate(()=>window.flashes)
     assert.equal(sequence.length,2)
     await p.keyboard.press(sequence[0])
     await p.waitForFunction(()=>document.querySelector("#playHint").textContent.includes("●"))
     await p.click("#playCups button:nth-child("+sequence[1]+")")
     assert.equal(await p.evaluate(()=>s.playBest.spoon),1)
    }
    await p.keyboard.press("Escape")
    await p.waitForSelector(flat?"#animals .pet":"#view canvas")
   }
   assert(await p.evaluate(n=>validGame(s)&&s.coins>=n+5,coins))
   assert.deepEqual(errors,[])
   await p.reload()
   assert.equal(await p.evaluate(()=>s.playBest.spoon),1)
   assert(await p.evaluate(()=>s.specialCats.cosmic&&s.cats.at(-1).special==="cosmic"))
   console.log(flat?"Illustrated":"3D","play table passed")
   await p.close()
  }
 }finally{await b.close()}
})()
