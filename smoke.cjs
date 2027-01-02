const {url,newPage,run}=require("./smoke-browser.cjs")
const assert=require('node:assert/strict')

async function cafe(browser){
 const p=await newPage(browser,{width:1100,height:720})
 const errors=[]
 p.on('pageerror',e=>{errors.push(e);console.log(String(e),e.stack?.slice(0,480))})
 p.on('console',m=>{if(['warning','error'].includes(m.type()))console.log(m.text().slice(0,150))})
 p.setDefaultTimeout(35000)
 await p.goto(url)
 await p.waitForSelector('#view canvas')
 await p.evaluate(()=>document.fonts.ready)
 const click=async a=>{
   const sel='[data-action="'+a+'"]'
   if(!await p.locator(sel+':visible').count() && await p.locator('#drawer '+sel).count())await p.click('#openMenu')
   await p.locator(sel+':visible').first().click()
 }
 const layout=()=>p.evaluate(()=>Object.fromEntries(['#scene','#profile','#top','#pet1','#pet2'].map(q=>{
 const {x,y,width,height}=document.querySelector(q).getBoundingClientRect()
 return [q,[x,y,width,height].map(Math.round)]})))
 console.log(await layout())
 await p.mouse.click(550,500)
 await p.waitForFunction(()=>activity.actions.get(selected)?.type==='stroll')
 await click('music')
 await p.keyboard.press('Escape')
 await click('quiet')
 assert(!await p.locator('#profile').isVisible())
 await p.keyboard.press('Escape')
 await click('step 1')
 assert.equal(await p.evaluate(()=>selected),2)
 await click('passport')
 await click('explainGenes')
 await p.waitForSelector('.geneDetails')
 await p.keyboard.press('Escape')
 await p.keyboard.press('Escape')
 await click('breed')
 await click('prepare 1')
 assert.equal(await p.evaluate(()=>selected),1)
 await click('zoom')
 await click('turn 1')
 const dl=p.waitForEvent('download')
 await click('capture')
 const download=await dl
 const png=require('node:fs').readFileSync(await download.path())
 assert.equal(png.readUInt32BE(16),1920)
 assert.equal(png.readUInt32BE(20),1140)
 console.log(download.suggestedFilename())
 await click('zoom')
 for(const id of [1,2]){
 if(id===2)await click('step 1')
 await click('care food')
 await p.waitForFunction(()=>!document.querySelector('#petButton').disabled)
 if(id===2)await click('step -1')
 const pet=p.locator(id===1?'#petButton':'#pet2')
 await pet.hover();await p.mouse.down()
 await p.waitForFunction(id=>byId(s,id).love,id)
 await p.mouse.up()
 assert.equal(await p.evaluate(()=>selected),id)
 await p.waitForFunction(()=>!document.querySelector('#petButton').disabled)
 }
 await p.waitForSelector('.match.available')
 await click('breed')
 assert.equal(await p.locator('#panel .findPair').count(),0)
 assert.doesNotMatch(await p.innerText('#panel'),/Coat Finder|Find best pair for new coats/i)
 await p.keyboard.press('Escape')
 await click('shop')
 await click('shopTab helpers')
 assert(await p.locator('[data-action="buy finder"]').isDisabled())
 await p.evaluate(()=>{
   for(const id of fields){
     if(total(s)>=20)break
     if(!s.album[id])s.album[id]={name:"Clover",at:Date.now(),g:targets[id].map((v,i)=>v?.[0]||variants[i][0])}
   }
   s.coins=300
   finish(s,Date.now())
   render()
 })
 await click('buy finder')
 assert.equal(await p.evaluate(()=>s.coins),0)
 await click('discover')
 await click('breedNow')
 await p.waitForFunction(()=>s.born===1)
 await p.reload()
 await p.waitForSelector('#pet3')
 assert.equal(await p.evaluate(()=>s.cats.length),3)
 assert(await p.evaluate(()=>s.owned.includes('finder')))
 for(const name of ['album','awards','guests','cats','settings','cosmetics']){
 await click(name)
 await p.waitForSelector('dialog[open]')
 if(name==='album'){
 // Starter coats vary. Navigate to a collected photo even if page one is empty.
 const photo=await p.evaluate(()=>Number(Object.keys(s.album)[0]))
 const [coat,point]=await p.evaluate(id=>[parts(id)[0],parts(id)[5]],photo)
 await click("coatType "+point)
 await click("color "+coat)
 await click("photo "+photo)
 await p.waitForSelector('#detail[open]')
 await p.keyboard.press('Escape')
 }
 await p.keyboard.press('Escape')
 }
 for(const width of [1024,390,350,320]){
 await p.setViewportSize({width,height:800})
 // CSS resizes immediately. Let the next 3D frame update the camera before dragging.
 await p.waitForFunction(()=>{
   const canvas=document.querySelector('#view canvas')
   return Math.abs(canvas.width/canvas.height-canvas.clientWidth/canvas.clientHeight)<.005
 })
 console.log(await layout())
 assert(await p.evaluate(()=>{
   const bar=document.querySelector('#profile')
   const rect=bar.getBoundingClientRect()
   return rect.left>=0 && rect.right<=innerWidth && bar.scrollWidth<=bar.clientWidth+1 && document.documentElement.scrollWidth<=innerWidth
 }))
 if(width===390){
   await p.mouse.move(310,270);await p.mouse.down();await p.mouse.move(60,270);await p.mouse.up()
   await p.waitForFunction(()=>parseFloat(document.querySelector('#pet1').style.left)<0)
   await click('step -1')
   await p.waitForFunction(()=>parseFloat(document.querySelector('.hit.active').style.left)>0)
   await p.click('#resetView')
   await p.waitForFunction(()=>[...document.querySelectorAll('.hit')].every(el=>{
     const r=el.getBoundingClientRect()
     return r.left>=0&&r.right<=innerWidth
   }))
   await click('shop')
   await p.waitForSelector('dialog[open]')
   await p.keyboard.press('Escape')
 }
 }
 await p.evaluate(()=>{
   for(let i=3;i<15;i++)addBase(s,i%2?'Saffron':'Mist',i%3?'male':'female',Date.now());
   s.owned.push('regulars','regulars2','regulars3','bench','plant','rug','cozy','ball','kit','bow','scarf');
   s.cats[0].wear='bow';s.cats[1].wear='scarf';
   s.active=['plant','cozy','rug'];s.ballOut=true;s.sky='night';
   render();
 })
 assert.equal(await p.locator('#animals button').count(),15)
 await p.waitForSelector("#view canvas")
 await p.evaluate(()=>{s.sky='golden';render()})
 assert.deepEqual(errors,[])
 console.log("3D smoke passed")
}

async function cafe2D(browser){
 const errors=[]
 const fallback=await newPage(browser,undefined,true)
 fallback.on("pageerror",e=>errors.push(e))
 await fallback.goto(url)
 await fallback.waitForSelector('#animals .pet')
 await fallback.evaluate(()=>{
   s.awards["01"]=s.awards["48"]=Date.now()
   announceAwards([0,47]);render()
 })
 assert.equal(await fallback.locator("#trophies svg g").count(),0)
 await fallback.click("#awardBanner button")
 await fallback.waitForFunction(()=>s.pendingTrophies.length===1)
 assert.equal(await fallback.locator("#trophies svg g").count(),1)
 await fallback.evaluate(()=>{
  $("prizeFlight").showPopover=undefined
  $("prizeFlight").animate=undefined
 })
 await fallback.click("#awardBanner button")
 await fallback.waitForSelector("#prizeFlight .flyingCup",{timeout:3000})
 assert.equal(await fallback.locator("#trophies .prizeCup").count(),0)
 await fallback.waitForFunction(()=>s.pendingTrophies.length===0)
 assert.equal(await fallback.locator("#trophies .prizeCup").count(),1)
 assert.equal(await fallback.locator("#awardBanner button").count(),0)
 await fallback.click("#crown47")
 assert.equal(await fallback.locator(".prizeStudy .prizeCup").evaluate(el=>getComputedStyle(el).animationName),"trophyShine")
 await fallback.click(".prizeMotion")
 assert.equal(await fallback.locator(".prizeStudy .prizeCup").evaluate(el=>getComputedStyle(el).animationPlayState),"paused")
 await fallback.keyboard.press("Escape")
 await fallback.click("#trophies")
 await fallback.waitForSelector(".cabinet")
 const ordinary=await fallback.evaluate(()=>{
   const [a,b]=s.cats
   a.food=a.love=b.food=b.love=true
   const {cat}=breed(s,a,b,1,Date.now(),()=>0,()=>.75,()=>0).babies[0]
   selected=cat.id
   openPanel("passport")
   return description(field(cat.g,cat.sex))
 })
 assert.equal(await fallback.innerText(".coatNumber"),"№ 481")
 assert.equal(await fallback.locator(".passport .geneToken").count(),8)
 await fallback.evaluate(()=>{renderHeader();openPanel("album")})
 assert.equal(await fallback.textContent('#menu [data-action="album"] small'),"3 / 500")
 assert.equal(await fallback.innerText("#panel #heading"),"Album · 3/500")
 await fallback.click('[data-action="coatType 2"]')
 assert.equal(await fallback.innerText("#panel #heading"),"Album · 3/500")
 const tiles=fallback.locator(".secrets .tile")
 assert.deepEqual(await tiles.locator("small").allTextContents(),
   Array.from({length:20},(_,i)=>"#"+(481+i)+" · "+(i?"Undiscovered":"Collected")))
 assert(!(await tiles.first().innerText()).includes(ordinary))
 assert.deepEqual(await tiles.locator("strong + span").allTextContents(),["Twists and hops in a sparkling dance."])
 await tiles.first().click()
 const photo=await fallback.innerText("#detail")
 assert(photo.includes("#481 · 0.3% per kitten") && !photo.includes(ordinary))
 assert(photo.includes("Genetics remain ordinary and this visual effect cannot be inherited."))
 await fallback.evaluate(()=>{
   detail.close()
   for(const v of specialVariants)register(s,{...s.cats[0],special:v.id},Date.now())
   renderPanel()
 })
 const captions=tiles.locator("strong + span")
 assert.equal(await fallback.innerText("#panel #heading"),"Album · 22/500")
 assert.equal(new Set(await captions.allTextContents()).size,20)
 for(const width of [320,980]){
   await fallback.setViewportSize({width,height:790})
   assert(await captions.evaluateAll(lines=>lines.every(line=>
     line.innerText.trim() && line.scrollWidth<=line.clientWidth+1 &&
     line.getBoundingClientRect().bottom<=line.parentElement.getBoundingClientRect().bottom)))
 }
 assert.deepEqual(errors,[])
 await fallback.evaluate(()=>{
   for(const id of fields)if(!s.album[id])s.album[id]={name:"Clover",g:targets[id].map((v,i)=>(v||variants[i])[0]),at:Date.now()}
   finish(s,Date.now())
   renderHeader()
   openPanel("win")
 })
 assert.equal(await fallback.textContent('#menu [data-action="album"] small'),"500 / 500")
 assert.equal(await fallback.locator(".family > svg").count(),500)
 assert.equal(await fallback.locator(".family .special-cat-art").count(),20)
 assert.deepEqual(errors,[])
 console.log("2D fallback passed")
}

module.exports={cafe,cafe2D}
if(require.main===module)run(Object.values(module.exports))
