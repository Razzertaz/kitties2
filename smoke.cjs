const {chromium}=require('playwright-core')
const assert=require('node:assert/strict')
const url=require('node:url').pathToFileURL(__dirname+'/index.html').href
;(async()=>{
 const b=await chromium.launch({channel:'msedge',headless:true,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
 try{
 const p=await b.newPage({viewport:{width:1440,height:900}})
 const errors=[]
 p.on('pageerror',e=>{errors.push(e);console.log(String(e),e.stack?.slice(0,480))})
 p.on('console',m=>{if(['warning','error'].includes(m.type()))console.log(m.text().slice(0,150))})
 p.setDefaultTimeout(16000)
 await p.goto(url)
 await p.waitForSelector('#view canvas')
 await p.evaluate(()=>document.fonts.ready)
 const click=async a=>p.locator('[data-action="'+a+'"]').first().click()
 const layout=()=>p.evaluate(()=>Object.fromEntries(['#scene','#profile','#menu','#pet1','#pet2','#advice'].map(q=>{
 const {x,y,width,height}=document.querySelector(q).getBoundingClientRect()
 return [q,[x,y,width,height].map(Math.round)]})))
 console.log(await layout())
 await click('music')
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
 await click('cat '+id)
 await click('care food')
 await p.waitForFunction(()=>!document.querySelector('#petButton').disabled)
 const pet=p.locator('#petButton')
 await pet.hover();await p.mouse.down()
 await p.waitForFunction(id=>byId(s,id).love,id)
 await p.mouse.up()
 await p.waitForFunction(()=>!document.querySelector('#petButton').disabled)
 }
 await click('breed')
 await click('discover')
 await click('breedNow')
 await p.waitForFunction(()=>s.born===1)
 await p.reload()
 await p.waitForSelector('#pet3')
 assert.equal(await p.evaluate(()=>s.cats.length),3)
 for(const name of ['shop','album','awards','guests','cats','settings','cosmetics']){
 await click(name)
 await p.waitForSelector('dialog[open]')
 if(name==='album'){
 await p.locator('[data-action^="photo "]').first().click()
 await p.waitForSelector('#detail[open]')
 await p.keyboard.press('Escape')
 }
 await p.keyboard.press('Escape')
 }
 for(const width of [1024,390,350]){
 await p.setViewportSize({width,height:800})
 console.log(await layout())
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 }
 await p.evaluate(()=>{
   for(let i=3;i<15;i++)addBase(s,i%2?'Saffron':'Mist',i%3?'male':'female',Date.now());
   s.owned.push('regulars','regulars2','regulars3','bench','plant','rug','cozy','ball','kit','bow','scarf');
   s.cats[0].wear='bow';s.cats[1].wear='scarf';
   s.active=['plant','cozy','rug'];s.ballOut=true;s.sky='night';
   render();
 })
 assert.equal(await p.locator('#animals button').count(),15)
 await p.locator('#roll3').click({force:true})
 assert(await p.evaluate(()=>!!activity.run))
 await p.evaluate(()=>{s.sky='golden';render()})
 const fallback=await b.newPage()
 await fallback.addInitScript(()=>{
   const original=HTMLCanvasElement.prototype.getContext
   HTMLCanvasElement.prototype.getContext=function(name,...args){
     return name==='webgl2'?null:original.call(this,name,...args)
   }
 })
 await fallback.goto(url)
 await fallback.waitForSelector('#animals .pet')
 console.log("2D fallback passed")
 assert.deepEqual(errors,[])
 console.log('3D smoke passed')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
