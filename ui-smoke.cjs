const {url,newPage,run}=require("./smoke-browser.cjs")
const assert=require("node:assert/strict")

async function ui(browser){
  const p=await newPage(browser,{width:980,height:790})
  p.setDefaultTimeout(18000)
  const errors=[]
  p.on("pageerror",e=>{errors.push(e);console.log(e.stack)})
  p.on("console",m=>{if(m.text().includes("illustrated preview")||m.text().includes("Trophy animation unavailable")){errors.push(m.text());console.log(m.text())}})
  const click=a=>p.locator('[data-action="'+a+'"]:visible').last().click()
  const check=async name=>{
   const layout=await p.evaluate(()=>{
    const d=detail.open?detail:panel,r=d.getBoundingClientRect()
    const brokenPairs=[...d.querySelectorAll(".genes")].filter(row=>{
     if(!row.offsetWidth)return false
     const pairs=[...row.querySelectorAll(".geneToken")]
     const columns=pairs.filter(p=>p.offsetTop===pairs[0].offsetTop).length
     return pairs.length!==8||![4,8].includes(columns)||pairs.some((p,i)=>{
      const [a,b]=p.children
      return !b||Math.abs(a.getBoundingClientRect().right-b.getBoundingClientRect().left)>0.5||
       (i%columns!==0&&p.getBoundingClientRect().left-pairs[i-1].getBoundingClientRect().right<3)
     })
    })
    return [d.scrollWidth-d.clientWidth,...brokenPairs.map(()=>"gene pair spacing"),...[...d.querySelectorAll("button,select,input")].filter(e=>e.offsetWidth&&(e.getBoundingClientRect().right>r.right+2||e.getBoundingClientRect().left<r.left-2)).map(e=>e.dataset.action||e.id)]
   })
   if(layout[0]>2||layout.length>1)errors.push(name+" "+JSON.stringify(layout))
  }
  await p.goto(url)
  await p.waitForSelector("#view canvas")
  assert.equal(await p.locator("#playTable,#playDoors,#spoonButton,#roll3").count(),0)
  await p.evaluate(()=>{
   s.awards={"01":Date.now(),"48":Date.now()}
   announceAwards([0,47]);save();render()
   notify("Café update")
  })
  await p.reload()
  await p.waitForSelector("#awardBanner button")
  await p.waitForSelector("#awardBanner canvas.prizeCup")
  assert.equal(await p.locator("#trophies").getAttribute("title"),"Awards · 0 / 82")
  await p.waitForTimeout(4600)
  assert.match(await p.innerText("#awardBanner"),/Four Little Paws/)
  const placeAndTrack=async remaining=>{
   await p.evaluate(()=>{
    const points=window.prizePositions=[]
    document.querySelector("#awardBanner button").addEventListener("click",()=>{
     requestAnimationFrame(function sample(){
      const cup=document.querySelector("#prizeFlight .flyingCup .prizeCup")
      if(!cup)return
      const r=cup.getBoundingClientRect()
      if(r.width&&r.height&&getComputedStyle(cup).visibility==="visible"){
       points.push([r.x+r.width/2,r.y+r.height/2])
      }
      requestAnimationFrame(sample)
     })
    },{once:true})
   })
   await p.click("#awardBanner button")
   await p.waitForFunction(n=>s.pendingTrophies.length===n,remaining)
   const points=await p.evaluate(()=>window.prizePositions)
   assert(points.length>10,"The trophy must stay visible during the flight")
   const [x,y]=points[0],distance=([px,py])=>Math.hypot(px-x,py-y)
   const length=distance(points.at(-1))
   assert(length>40)
   for(const t of [.25,.5,.75])assert(points.some(pt=>Math.abs(distance(pt)/length-t)<.1),"Skipped part of trophy flight")
  }
  await p.emulateMedia({reducedMotion:"no-preference"})
  await placeAndTrack(1)
  assert.equal(await p.locator("#trophies").getAttribute("title"),"Awards · 1 / 82")
  await p.evaluate(()=>openPanel("awards"))
  await check("Achievement banner")
  assert.match(await p.innerText("#awardBanner"),/All Recessive/)
  await p.emulateMedia({reducedMotion:"reduce"})
  await placeAndTrack(0)
  await p.emulateMedia({reducedMotion:"no-preference"})
  assert.equal(await p.locator("#trophies").getAttribute("title"),"Awards · 2 / 82")
  assert.equal(await p.locator("#awardBanner button").count(),0)
  assert(await p.locator(".cabinet .locked").first().evaluate(el=>getComputedStyle(el).filter==="grayscale(1)"))
  await p.keyboard.press("Escape")
  await p.evaluate(()=>{achievements.forEach((_,i)=>s.awards[awardId(i)]=Date.now());render()})
  await p.waitForSelector('#trophies[title="Awards · 82 / 82"]')
  assert.equal(await p.locator('#crownTargets button').count(),8)
  // Sample the model, not its CSS or background. Require several distinct
  // frames so a single repaint after turning the trophy cannot pass.
  const moving=async()=>{
    await p.waitForFunction(()=>{
      const canvas=document.querySelector(".prizeStudy canvas")
      const data=canvas.getContext("2d").getImageData(122,190,320,250).data
      let sum=0
      for(let i=0;i<data.length;i+=32)sum+=data[i]
      if(sum)(canvas.samples??=new Set()).add(sum)
      return canvas.samples?.size>=3
    })
    await p.locator(".prizeStudy canvas").evaluate(canvas=>canvas.samples.clear())
  }
  await p.emulateMedia({reducedMotion:"reduce"})
  await p.click("#crown77")
  assert.match(await p.innerText("#detail"),/Golden Maneki-neko/)
  await moving()
  await p.click(".prizeStudy [data-turn='1']")
  await moving()
  await p.click(".prizeMotion")
  assert.equal(await p.innerText(".prizeMotion"),"Play animation")
  await p.click(".prizeMotion")
  await moving()
  await p.emulateMedia({reducedMotion:"no-preference"})
  await p.getByRole("button",{name:"Previous trophy"}).click()
  assert.match(await p.innerText("#detail"),/White Maneki-neko/)
  await moving()
  await p.getByRole("button",{name:"Next trophy"}).click()
  assert.match(await p.innerText("#detail"),/Golden Maneki-neko/)
  await p.keyboard.press("Escape")
  await p.click("#trophies")
  await p.waitForSelector(".cabinet")
  assert.equal(await p.locator(".cabinet .tile").count(),82)
  assert.equal(await p.locator(".cabinet .badge canvas").count(),82)
  await p.waitForSelector(".cabinet [data-action='inspectAward 76'] .loaded canvas")
  await p.click(".cabinet [data-action='inspectAward 76']")
  assert.match(await p.innerText("#detail"),/White Maneki-neko/)
  await p.getByRole("button",{name:"Previous trophy"}).click()
  await moving()
  await p.keyboard.press("Escape")
  assert.equal(await p.locator(".cabinet .special-cat-art").count(),20)
  assert.equal(await p.locator(".cabinet .badge>svg").count(),80)
  for(const width of [320,980]){
    await p.setViewportSize({width,height:790})
    await check("Full trophy cabinet "+width)
    const crowns=p.locator(".cabinet button.badge")
    assert.equal(await crowns.count(),8)
    for(const button of await crowns.all()){
      await button.scrollIntoViewIfNeeded()
      await button.locator(".loaded canvas").waitFor({state:"visible"})
    }
    assert.deepEqual(await crowns.evaluateAll(buttons=>buttons.filter(button=>{
      const badge=button.getBoundingClientRect(),image=button.querySelector("canvas").getBoundingClientRect()
      return image.width<60||image.height<60||Math.abs(image.width-badge.width)>1||Math.abs(image.height-badge.height)>1
    }).map(button=>button.dataset.action)),[])
    assert.deepEqual(await p.locator(".cabinet .badge>svg").evaluateAll(icons=>icons.filter(svg=>{
      const r=svg.getBoundingClientRect(),card=svg.closest(".tile").getBoundingClientRect()
      return r.width<32||r.left<card.left||r.right>card.right||!svg.getBBox().width
    }).map(svg=>svg.closest(".tile").dataset.award)),[])
  }
  await p.evaluate(()=>{s.awards={};awardGroup=6;render()})
  assert.equal(await p.locator(".cabinet .locked").count(),21)
  assert.equal(await p.locator(".cabinet .special-cat-art").count(),0)
  assert.equal(await p.locator(".cabinet strong").first().innerText(),"???")
  await click("awardsTab 7")
  assert.match(await p.locator("#panel").innerText(),/first trophy/)
  await p.keyboard.press("Escape")
  await p.evaluate(()=>{s.awards={};render();openPanel("breed")})
  await p.waitForSelector(".pairing .loaded canvas")
  assert.deepEqual(await p.locator(".pairing .parent .genes").evaluateAll(rows=>rows.map(r=>[...r.children].map(g=>g.textContent))),await p.evaluate(()=>pair.map(id=>byId(s,id).g)))
  assert(await p.evaluate(()=>document.querySelector('[data-action="breedNow"]').getBoundingClientRect().bottom<=document.querySelector(".compareGenes").getBoundingClientRect().top))
  await p.locator(".compareGenes summary").click()
  const sums=await p.locator(".geneOdds").evaluateAll(rows=>rows.map(row=>
    [...row.children].reduce((sum,cell)=>sum+parseFloat(cell.querySelector("strong").textContent),0)))
  assert.deepEqual(sums,Array(8).fill(100))
  assert(await p.locator(".geneOdds").evaluateAll(rows=>rows.every(row=>
    [...row.children].every(cell=>cell.querySelector(".outcomeMeaning").lastChild.textContent.trim() &&
      Math.abs(cell.querySelector(".oddsSegment").getBoundingClientRect().width-row.getBoundingClientRect().width*parseFloat(cell.querySelector("strong").textContent)/100)<1) &&
    new Set([...row.children].map(cell=>getComputedStyle(cell.querySelector(".oddsSegment")).backgroundColor)).size===row.children.length)))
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
  assert.equal(await p.inputValue("#sortCats"),"name")
  await click("catGenes")
  await click("genes")
  assert.equal(await p.locator(".filterRow .geneToken").count(),26)
  await click("gene 5 O-")
  await check("Gene filters")
  await click("clearGenes")
  await click("genes")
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
  assert.equal(await p.locator(".transmission").count(),8)
  for(const width of [980,640,320]){
   await p.setViewportSize({width,height:700})
   await check("Gene details "+width)
   assert.deepEqual(await p.locator(".geneDetails tbody tr").evaluateAll(rows=>rows.filter(r=>r.scrollWidth>r.clientWidth+1&&getComputedStyle(r).display==="grid").map(r=>r.innerText)),[])
   assert.deepEqual(await p.locator(".geneKey i").evaluateAll(els=>els.map(e=>getComputedStyle(e).backgroundColor)),["rgb(33, 103, 92)","rgb(255, 207, 170)","rgb(226, 228, 230)"])
   assert(await p.locator(".geneDetails").evaluate(el=>el.scrollWidth<=el.clientWidth+1))
  }
  await p.keyboard.press("Escape")
  for(const width of [320,390,720,980]){
   await p.setViewportSize({width,height:700})
   let shopAnchor
   for(const name of ["breed","album","awards","cats","shop","care","helpers","accessories","rooms","decor","garden","projects"]){
    await p.evaluate(name=>{
      if(["care","helpers","accessories","rooms","decor","garden","projects"].includes(name)){shopTab=name;renderPanel()}
      else openPanel(name)
    },name)
    if(name==="breed")await p.locator(".compareGenes").evaluate(d=>d.open=true)
    if(name==="album"&&width<=390)await p.selectOption("#albumColor","1")
    if(name==="shop"||shopAnchor){
      const positions=await p.locator(".shopNav button").evaluateAll(buttons=>buttons.map(b=>{
        const {x,y}=b.getBoundingClientRect()
        return [Math.round(x),Math.round(y)]
      }))
      shopAnchor??=positions
      assert.equal(positions.length,8)
      assert.deepEqual(positions,shopAnchor,"Shop tabs moved at "+width+"px on "+name)
      assert.equal(await p.locator("#panel :is(.product,.bases .tile):not(:has(canvas[data-study]))").count(),0)
    }
    await check(name+" "+width)
   }
  }
  await p.reload()
  assert.equal(await p.evaluate(()=>s.cats[0].name),"Coco")
  await p.evaluate(()=>openPanel("shop"))
  await click("shopTab care")
  assert.match(await p.locator("#panel").innerText(),/14 more coins needed/)
  const stockKeys=()=>p.locator('#panel [data-action^="buy "]').evaluateAll(buttons=>buttons.map(b=>b.dataset.action.slice(4)))
  assert.deepEqual(await stockKeys(),["brush","ball","basket"])
  await p.evaluate(()=>{s.coins=44;renderPanel()})
  await click("buy brush")
  assert.deepEqual(await stockKeys(),["ball","tray","basket"])
  assert(await p.locator('[data-action="buy tray"]').isDisabled())
  assert.match(await p.locator('[data-action="buy tray"]').locator("..").innerText(),/2\/8 photos.*200 more coins needed/)
  await click("shopTab helpers")
  assert.deepEqual(await stockKeys(),["finder","regulars"])
  await p.evaluate(()=>{s.owned.push("regulars");renderPanel()})
  assert.deepEqual(await stockKeys(),["finder","regulars2","coffee1"])
  await p.evaluate(()=>{s.owned.push("coffee1","tray");renderPanel()})
  assert.deepEqual(await stockKeys(),["finder","regulars2","coffee2","kit"])
  assert.match(await p.locator("#panel").innerText(),/30s → 10s/)
  await p.reload()
  await p.evaluate(()=>{
    s.owned.push("golden","night","bow","lantern")
    openPanel("cosmetics")
  })
  for(const key of ["lantern","golden","night","day","lantern"]){
    await click("sky "+key)
    assert.deepEqual(await p.locator('#panel [data-action^="sky "][aria-pressed=true]').evaluateAll(nodes=>nodes.map(n=>n.dataset.action)),["sky "+key])
    await check("Cosmetics "+key)
  }
  assert.equal(await p.locator('[data-action="sky lantern"]').count(),1)
  await p.setViewportSize({width:320,height:710})
  const sale=await p.evaluate(()=>{
    s=newGame(Date.now(),77)
    for(const c of s.cats)c.food=c.love=true
    const kitten=breed(s,...s.cats,1,Date.now(),()=>.75,()=>.75,()=>.75).babies[0].cat
    kitten.locked=true
    openPanel("cats")
    return {coins:s.coins,pay:guestPay(kitten,0)}
  })
  assert.equal(await p.locator(".saleBlocked").count(),3)
  const kittenLock=p.locator('.saleActions [data-action="lockCat 3"]')
  assert.equal(await kittenLock.getAttribute("aria-pressed"),"true")
  await kittenLock.click()
  assert.equal(await kittenLock.getAttribute("aria-pressed"),"false")
  assert.equal(await p.locator(".saleBlocked").count(),2)
  await kittenLock.click()
  assert.equal(await p.evaluate(()=>s.cats[2].locked),true)
  assert.equal(await p.locator('.saleActions [data-action^="sell "]').count(),0)
  await check("Protect from My Cats")
  await kittenLock.click()
  await p.selectOption("#sortCats","price")
  await check("Sell from My Cats")
  assert.equal(await p.locator('.catColumn:has([data-action="cat 3"]) .saleCard .tile').first().getAttribute("data-action"),"cat 3")
  await click("sell 3 0")
  await click("sell 3 home")
  assert.equal(await p.locator('#confirm [data-action="confirm"]').innerText(),"Sell for 10 coins")
  await p.keyboard.press("Escape")
  assert.equal(await p.evaluate(()=>s.cats.length),3)
  await click("sell 3 0")
  await click("confirm")
  assert.deepEqual(await p.evaluate(()=>[panel.open,screen,sortCats,s.cats.length,s.cards.length,s.coins]),[true,"cats","price",2,1,sale.coins+sale.pay])
  await p.evaluate(()=>{s=newGame(Date.now(),77);pair=[1,2];selected=1;activity.clear();render();openPanel("breed")})
  assert.equal(await p.locator(".parentPicker button:disabled").count(),4)
  await p.evaluate(()=>{
   for(const sex of ["male","female"])for(const key of ["Mist","Miso"])addBase(s,key,sex,Date.now())
   renderPanel()
  })
  for(const i of [0,1]){
   const picker=p.locator('[data-parent="'+i+'"]')
   await picker.selectOption({index:1})
   const before=await p.evaluate(()=>pair.slice())
   await click("parentStep "+i+" -1")
   const last=await picker.evaluate(e=>Number(e.options[3].value))
   assert.deepEqual(await p.evaluate(()=>pair.slice()),before.map((id,j)=>i===j?last:id))
   await click("parentStep "+i+" 1")
   assert.deepEqual(await p.evaluate(()=>pair.slice()),before)
  }
  await check("Parent arrows")
  await p.keyboard.press("Escape")
  await p.evaluate(()=>{s.owned.push("brush","tray","kit");render()})
  await p.click("#careKitButton")
  assert(await p.evaluate(()=>s.cats.every(c=>c.food&&c.love)))
  assert(await p.isDisabled("#careKitButton"))
  await p.evaluate(()=>{
   s=newGame(Date.now(),77)
   s.cats[0].g=genes("Bb Dd Aa Ll Ss o- Pp Cc")
   s.target=4*pageSize
   render()
  })
  await p.click("#openMenu")
  assert.match(await p.innerText(".geneOffer"),/Saffron/)
  assert(await p.locator("#drawer").evaluate(d=>d.scrollWidth<=d.clientWidth+1))
  await click("shopGene")
  await check("Recommended shop cat")
  assert.equal(await p.locator(".genePick select").inputValue(),"female")
  assert.equal(await p.locator(".genePick select").getAttribute("data-sex"),"Saffron")
  assert.equal(await p.evaluate(()=>s.cats.length),2)
  await p.evaluate(()=>{
    for(const sex of ["male","female"])for(const name of ["Finn","Alba","Zoe","Cleo","Dex","Bella"]){
      addBase(s,"Mist",sex,Date.now()).name=name+(sex==="male"?" M":" F")
    }
    openPanel("cats")
  })
  await p.selectOption("#sex","male")
  assert.equal(await p.locator(".filters .activeChoice").count(),1)
  await click("clearAll")
  assert.equal(await p.inputValue("#sortCats"),"price")
  await p.selectOption("#sortCats","name")
  const names=()=>p.locator(".catColumn").evaluateAll(cols=>cols.map(col=>
    [...col.querySelectorAll(".tile>strong")].map(el=>el.textContent)))
  const left=["Alba M","Bella M","Cleo M","Dex M","Finn M","Pip"]
  const right=["Alba F","Bella F","Cleo F","Dex F","Finn F","Poppy"]
  assert.deepEqual(await names(),[left,right])
  for(const [width,across] of [[320,1],[720,1],[980,2],[1600,3]]){
    await p.setViewportSize({width,height:800})
    await check("Cat columns "+width)
    assert.ok(await p.evaluate(()=>document.querySelector(".filters").getBoundingClientRect().bottom<
      document.querySelector("#sortCats").getBoundingClientRect().top))
    assert.deepEqual(await p.locator(".catColumn").evaluateAll(cols=>cols.map((col,i)=>{
      const tiles=[...col.querySelectorAll(".tile")].map(t=>t.getBoundingClientRect())
      const middle=document.querySelector(".catColumns").getBoundingClientRect()
      const split=middle.left+middle.width/2
      return [tiles.every(r=>i?r.left>=split:r.right<=split),tiles.filter(r=>r.top===tiles[0].top).length,tiles[0].top]
    })).then(([a,b])=>[...a.slice(0,2),...b.slice(0,2),a[2]===b[2]]),[true,across,true,across,true])
  }
  await click("catPage male 1")
  assert.deepEqual(await names(),[["Zoe M"],right])
  await click("catPage female 1")
  assert.deepEqual(await names(),[["Zoe M"],["Zoe F"]])
  await p.selectOption("#sex","female")
  assert.deepEqual(await names(),[[],right])
  await click("clearAll")
  assert.deepEqual(await names(),[left,right])
  // Mix heights on opposite sides, including multi-line names and care states.
  await p.evaluate(()=>{
    s.roomCount=2
    Object.assign(s.cats[2],{name:"A very long kitten name",special:"honeycomb",adultAt:Date.now()+60000})
    Object.assign(s.cats[9],{locked:true,food:true,love:true,restUntil:Date.now()+30000})
    s.cats[11].special="strawberry"
    showAllGenes=true
    renderPanel()
  })
  const checkRows=async (width,across)=>{
    await p.setViewportSize({width,height:800})
    await check("Aligned cards "+width)
    const errors=await p.evaluate(across=>{
      const failures=[],rows=[]
      for(const group of document.querySelectorAll(".grid.cats")){
        group.querySelectorAll(".tile").forEach((tile,i)=>{
          const row=rows[Math.floor(i/across)]??={}
          const card=tile.getBoundingClientRect()
          const fields={width:card.width,top:card.top,bottom:card.bottom}
          for(const selector of [".catStamp","strong",".special-name","small","small+small",".coatCaption",".genes",".status"]){
            const el=tile.querySelector(selector)
            if(el)fields[selector]=el.getBoundingClientRect().top
          }
          const actions=tile.closest(".saleCard")?.querySelector(".saleActions")
          if(actions)fields.actions=actions.getBoundingClientRect().top
          for(const [key,value] of Object.entries(fields)){
            row[key]??=value
            if(Math.abs(row[key]-value)>0.5)failures.push([tile.dataset.action,key,row[key],value])
          }
          if(card.height<150||card.top<rows[Math.floor(i/across)-1]?.bottom||
             tile.scrollWidth>tile.clientWidth+1||tile.scrollHeight>tile.clientHeight+1)failures.push(tile.dataset.action)
        })
      }
      return failures
    },across)
    assert.deepEqual(errors,[],"Misaligned cards at "+width+"px "+JSON.stringify(errors))
  }
  assert.equal(await p.locator(".cats .special-name").count(),2)
  assert.equal(await p.locator(".cats .genes").count(),12)
  for(const [width,across] of [[320,1],[390,1],[720,1],[980,2],[1600,3]])await checkRows(width,across)
  await click("catPage male 1")
  await checkRows(1600,3)
  await click("toggleMove")
  await checkRows(980,2)
  await click("catGenes")
  await checkRows(320,1)
  assert.deepEqual(errors,[])
  console.log("UI previews, album, cabinet, cat sorting, genes, rename and responsive layouts passed")
}

module.exports={ui}
if(require.main===module)run(Object.values(module.exports))
