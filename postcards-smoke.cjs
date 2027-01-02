"use strict"
const {url,newPage,run}=require("./smoke-browser.cjs")
const assert=require("node:assert/strict")

async function checkPostcards(browser,flat){
  const p=await newPage(browser,{width:980,height:740},flat)
  const errors=[]
  p.on("pageerror",error=>errors.push(error.message))
  p.on("console",m=>{if(m.text().includes("illustrated preview"))errors.push(m.text())})
  const click=(root,action)=>p.locator(root+' [data-action="'+action+'"]').click()
  await p.goto(url)
  await p.waitForSelector(flat?"#view svg":"#view canvas")
  const sale=await p.evaluate(()=>{
    const now=Date.now()
    s=newGame(now-restMs,77)
    for(const id of fields.slice(0,24))
      s.album[id]??={name:"Clover",at:now,g:targets[id].map((allowed,i)=>(allowed||variants[i])[0])}
    s.owned.push("rail")
    const kitten=(at,special)=>{
      for(const c of s.cats)c.food=c.love=true
      return breed(s,s.cats[0],s.cats[1],1,at,()=>.75,()=>.75,()=>special).babies[0].cat
    }
    const regular=kitten(now-restMs,.75)
    act(s,{type:"adopt",id:regular.id,guest:0,step:0},now-restMs)
    const shiny=kitten(now,0)
    render()
    confirmMove(shiny,null,true)
    return {regular:regular.id,shiny:shiny.id,before:s.coins}
  })
  assert.match(await p.innerText("#confirm"),/shiny postcard/i)
  assert.equal(await p.innerText('#confirm [data-action="confirm"]'),"Sell for 100 coins")
  await click("#confirm","confirm")
  assert.deepEqual(await p.evaluate(()=>[s.cards.length,fulfilledWishes(s),s.coins]),[2,1,sale.before+100])
  await p.evaluate(()=>openPanel("guests"))
  await click("#panel","archive")
  assert.equal(await p.locator("#panel .postcard.foil").count(),1)
  assert.equal(await p.locator("#panel .postcard:not(.foil)").count(),1)
  await p.waitForSelector(flat?"#panel .foil .mailPhoto svg":"#panel .foil .modelPortrait.loaded canvas")
  await click("#panel","postcard "+sale.shiny)
  assert.match(await p.innerText("#detail .postcard"),/Rainbow/)
  await click("#detail","rail "+sale.shiny)
  await click("#detail","close")
  await click("#panel","rail "+sale.regular)
  await p.reload()
  await p.waitForSelector("#railPhoto"+sale.shiny)
  assert.deepEqual(await p.evaluate(()=>s.rail),[sale.shiny,sale.regular])
  for(const [id,width] of [[sale.regular,980],[sale.shiny,360]]){
    await p.setViewportSize({width,height:740})
    await p.evaluate(()=>paintScene())
    await p.locator("#railPhoto"+id).click()
    const note=await p.evaluate(id=>s.cards.find(c=>c.id===id).text,id)
    assert.equal(await p.innerText("#detail .mailNote p"),note)
    assert.equal(await p.locator("#detail .foil").count(),Number(id===sale.shiny))
    assert(await p.evaluate(()=>detail.scrollWidth<=detail.clientWidth+1))
    if(id===sale.shiny)await click("#detail","rail "+id)
    await click("#detail","close")
  }
  assert.deepEqual(await p.evaluate(()=>s.rail),[sale.regular])
  assert.deepEqual(errors,[])
}

async function postcards(browser){await checkPostcards(browser,false)}
async function postcards2D(browser){await checkPostcards(browser,true)}
module.exports={postcards,postcards2D}
if(require.main===module)run(Object.values(module.exports))
