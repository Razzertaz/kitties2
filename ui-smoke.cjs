const {chromium}=require("playwright-core")
const assert=require("node:assert/strict")
const url=process.env.CAFE_TEST_URL||require("node:url").pathToFileURL(__dirname+"/index.html").href
;(async()=>{
 const b=await chromium.launch({channel:"msedge",args:["--enable-unsafe-swiftshader","--use-angle=swiftshader"]})
 try{
  const p=await b.newPage({viewport:{width:980,height:790}})
  p.setDefaultTimeout(18000)
  const errors=[]
  p.on("pageerror",e=>{errors.push(e);console.log(e.stack)})
  p.on("console",m=>{if(m.text().includes("illustrated preview")){errors.push(m.text());console.log(m.text())}})
  const click=a=>p.locator('[data-action="'+a+'"]:visible').last().click()
  const check=async name=>{
   const layout=await p.evaluate(()=>{
    const d=detail.open?detail:panel,r=d.getBoundingClientRect()
    return [d.scrollWidth-d.clientWidth,...[...d.querySelectorAll("button,select,input")].filter(e=>e.offsetWidth&&(e.getBoundingClientRect().right>r.right+2||e.getBoundingClientRect().left<r.left-2)).map(e=>e.dataset.action||e.id)]
   })
   if(layout[0]>2||layout.length>1)errors.push(name+" "+JSON.stringify(layout))
  }
  await p.goto(url)
  await p.waitForSelector("#view canvas")
  assert.equal(await p.locator("#playTable,#playDoors,#spoonButton,#roll3").count(),0)
  await p.evaluate(()=>{achievements.forEach((_,i)=>s.awards[awardId(i)]=Date.now());render()})
  await p.waitForSelector('#trophies[title="Awards · 60 / 60"]')
  await p.click("#trophies")
  await p.waitForSelector(".cabinet")
  await p.keyboard.press("Escape")
  await p.evaluate(()=>{s.awards={};render();openPanel("breed")})
  await p.waitForSelector(".pairing .loaded canvas")
  assert.deepEqual(await p.locator(".pairing .parent .genes").evaluateAll(rows=>rows.map(r=>[...r.children].map(g=>g.textContent))),await p.evaluate(()=>pair.map(id=>byId(s,id).g)))
  await p.locator(".compareGenes summary").click()
  const sums=await p.locator(".geneOdds").evaluateAll(rows=>rows.map(row=>
    [...row.children].reduce((sum,cell)=>sum+parseFloat(cell.innerText.split(" · ")[1]),0)))
  assert.deepEqual(sums,Array(8).fill(100))
  assert.equal(await p.locator(".pairing button canvas").count(),0)
  await p.evaluate(()=>openPanel("shop"))
  await p.waitForSelector(".bases .loaded canvas")
  await click("shopTab decor")
  await p.waitForSelector(".product .loaded canvas")
  assert.equal(await p.locator(".product button canvas").count(),0)
  await p.evaluate(()=>openPanel("album"))
  await click("color 0")
  const previous=await p.evaluate(()=>albumPage)
  await p.locator(".pageTurn button:enabled").first().click()
  assert.notEqual(await p.evaluate(()=>albumPage),previous)
  await p.evaluate(()=>openPanel("awards"))
  await click("awardsTab 1")
  await p.evaluate(()=>openPanel("cats"))
  await p.selectOption("#sortCats","name")
  await click("catGenes")
  await p.evaluate(()=>openPanel("passport"))
  await click("renameCat 1")
  await p.fill("#newName",await p.evaluate(()=>s.cats[1].name))
  await p.press("#newName","Enter")
  await p.waitForSelector("#newName[aria-invalid=true]")
  await p.fill("#newName","Coco")
  await p.press("#newName","Enter")
  await p.waitForSelector("#detail",{state:"hidden"})
  assert.equal(await p.evaluate(()=>s.cats[0].name),"Coco")
  await click("explainGenes")
  assert.equal(await p.locator(".alleles").count(),8)
  await p.keyboard.press("Escape")
  for(const width of [320,390,720,980]){
   await p.setViewportSize({width,height:700})
   for(const name of ["breed","album","awards","cats","shop","care","decor","garden","projects"]){
    await p.evaluate(name=>{
      if(["care","decor","garden","projects"].includes(name)){shopTab=name;renderPanel()}
      else openPanel(name)
    },name)
    if(name==="breed")await p.locator(".compareGenes").evaluate(d=>d.open=true)
    if(name==="album"&&width<=390)await p.selectOption("#albumColor","1")
    await check(name+" "+width)
   }
  }
  await p.reload()
  assert.equal(await p.evaluate(()=>s.cats[0].name),"Coco")
  assert.deepEqual(errors,[])
  console.log("UI previews, album, cabinet, cat sorting, genes, rename and responsive layouts passed")
 }finally{await b.close()}
})()
