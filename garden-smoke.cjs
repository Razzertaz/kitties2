// Isolated endgame café. No browser profile or player saves are used.
const {url,newPage,run}=require("./smoke-browser.cjs")
const assert=require("node:assert/strict")

async function garden(browser){
    const p=await newPage(browser,{width:1080,height:720})
    const errors=[]
    p.on("pageerror",e=>{errors.push(e);console.log(String(e))})
    p.on("console",m=>{if(m.type()==="error")errors.push(m.text())})
    const click=a=>p.locator('[data-action="'+a+'"]:visible').last().click()
    const fit=async()=>assert(await p.evaluate(()=>panel.scrollWidth<=panel.clientWidth+1),await p.evaluate(()=>[panel.scrollWidth,panel.clientWidth].join("/")))
    await p.clock.install()
    await p.goto(url)
    await click("shop")
    await click("shopTab garden")
    assert(await p.locator('[data-action="buy garden"]').isDisabled())
    const original=await p.evaluate(()=>JSON.stringify(s))
    await click("rose tour")
    await p.waitForSelector("#roseGate .gateSign")
    assert.equal(await p.locator("#gardenView canvas,.roseTag").count(),0)
    assert.match(await p.locator(".gateSign").innerText(),/120 coat photos/)
    await click("rose home")
    await p.waitForSelector('[data-action="buy garden"]')
    assert.equal(await p.evaluate(()=>JSON.stringify(s)),original)
    assert(await p.evaluate(()=>{
      for(const id of fields){
        if(total(s)>=120)break
        if(!s.album[id])s.album[id]={name:"Clover",at:Date.now(),g:targets[id].map((v,i)=>v?.[0]||variants[i][0])}
      }
      s.coins=30000
      finish(s,Date.now());render()
      return validGame(s)
    }))
    await click("buy garden")
    await p.waitForSelector("#roseGate.opening",{state:"hidden"})
    await p.waitForSelector("#gardenView canvas")
    await click("rose tab members")
    await click("rose join 1")
    await click("rose join 2")
    await p.setViewportSize({width:320,height:710})
    await fit()
    await click("rose tab shop")
    await fit()
    assert.match(await p.locator(".roseBanner").innerText(),/15%/)
    for(const key of ["extension","fountain","pavilion","matchmaker"])await click("buy "+key)
    assert.match(await p.locator(".roseBanner").innerText(),/12 adults[\s\S]*25%/)
    await p.keyboard.press("Escape")
    await p.waitForSelector("#gardenView canvas")
    await click("rose pause")
    assert(await p.evaluate(()=>s.garden.paused))
    await p.evaluate(()=>{
      for(const c of s.cats)c.food=c.love=true
      const attempt=Garden.attempt
      Garden.attempt=(s,now,busy,turn)=>attempt(s,now,busy,turn,()=>0,()=>.5)
      render()
    })
    await click("rose pause")
    // Run every 500 ms game tick without drawing 30 seconds of idle frames.
    await p.evaluate(()=>{cancelAnimationFrame(frameId);frameId=null})
    await p.clock.runFor(31000)
    assert.equal(await p.evaluate(()=>s.garden.born),1)
    await p.evaluate(()=>startScene())
    await click("rose toggle")
    await p.waitForSelector("#roseCat3")
    await click("rose tab nursery")
    await fit()
    await p.reload()
    assert.deepEqual(await p.evaluate(()=>[s.garden.members,s.garden.nursery,s.garden.born,s.coins]),[[1,2],[3],1,1500])
    await p.click("#openMenu")
    assert.match(await p.locator("#gardenDoor").innerText(),/Rose Garden/)
    await p.click("#gardenDoor")
    await click("rose toggle")
    await click("rose inspect 3")
    await click("rose release 3")
    await p.keyboard.press("Escape")
    await click("rose home")
    await p.waitForSelector("#view canvas")
    assert(await p.evaluate(()=>validGame(s)&&s.garden.nursery.length===0&&s.cats.length===3))
    assert.deepEqual(errors,[])
    console.log("Rose Garden unlock, upgrades, timer, nursery, mobile and save passed")
}

module.exports={garden}
if(require.main===module)run(Object.values(module.exports))
