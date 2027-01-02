const {url,newPage,run}=require("./smoke-browser.cjs")
const assert=require("node:assert/strict")

async function living(browser){
  const p=await newPage(browser,{width:720,height:520})
  const errors=[]
  p.on('pageerror',e=>{errors.push(e);console.log(String(e),e.stack?.slice(0,320))})
  p.on('console',m=>{if(m.type()==="error" && /shader/i.test(m.text()))errors.push(m.text())})
  await p.goto(url)
  await p.waitForSelector("#view canvas")
  await p.evaluate(()=>{
    const canvas=document.createElement("canvas")
    const cat={...s.cats[0],g:genes("bb dd aa Ll Ss o- Pp Cc"),special:null,wear:""}
    // The 288px study is read bottom-up, before the CSS flip.
    const pixels=(x,y,w,h)=>canvas.getContext("2d").getImageData(x,y,w,h).data
    harbor3D.preview(canvas,cat,"face",0)
    for(const x of [112,176]){
      // Sample an area so a small glint can cross the centre of either eye.
      const region=pixels(x-4,145,9,10)
      let dark=0
      for(let i=0;i<region.length;i+=4)if(region[i]<80&&region[i+3]>=240)dark++
      if(dark<60)throw Error("Missing pupil in front view")
    }
    // Follow the slope from the bridge of the nose up to the brow. The eye
    // must stay on the face even where the new muzzle projects beyond it.
    harbor3D.preview(canvas,cat,"face",Math.PI/2)
    let edge=237
    for(let y=160;y<=184;y++){
      const row=pixels(216,y,32,1)
      let x=247
      while(x>=216 && row[(x-216)*4+3]<128)x--
      if(x<222||x>edge+1)throw Error("Broken eye contour in profile")
      edge=Math.min(edge,x)
    }
    const colors=new Set()
    for(const v of specialVariants.slice(10)){
      harbor3D.preview(canvas,{...cat,special:v.id},"face",0)
      const data=pixels(80,100,128,100)
      let rgb=0
      for(let i=0;i<data.length;i+=4)rgb+=data[i]*65536+data[i+1]*256+data[i+2]
      if(!rgb||colors.has(rgb))throw Error("Missing or repeated special texture: "+v.name)
      colors.add(rgb)
    }
  })
  await p.evaluate(()=>{stopScene();openPanel("passport")})
  const nature=await p.locator(".character strong").innerText()
  assert.equal(await p.locator('[data-action="hello"]').count(),0)
  await p.evaluate(()=>{panel.close();activity.nextSocial=activity.time})
  await p.waitForFunction(()=>activity.actions.get(1)?.type==="together")
  for(const kind of ["rub","nap","tag","groom","wash","stretch","yawn"]){
   await p.evaluate(kind=>{
    cancelAnimationFrame(frameId);frameId=null
    activity.clear()
    const moment=["wash","stretch","yawn"].includes(kind)
    if(moment)activity.actions.set(1,{type:"moment",kind,start:activity.time,until:activity.time+4400})
    else if(!activity.meet(s,Date.now(),null,kind))throw Error("No partners")
    const a=activity.actions.get(1)
    activity.time+=(a.out||0)+(kind==="tag"?880:1975)
    for(let i=0;i<6;i++){activity.time+=45;paintScene()}
   },kind)
  }
  await p.evaluate(()=>{
    activity.clear()
    activity.meet(s,Date.now(),null,"rub")
    activity.time+=activity.actions.get(1).out+3660
    startScene()
  })
  await p.waitForFunction(()=>activity.actions.get(1)?.met)
  assert(await p.evaluate(()=>!("friendships" in s)))
  await p.reload()
  await p.evaluate(()=>openPanel("passport"))
  assert.equal(await p.locator(".character strong").innerText(),nature)
  assert.equal(await p.locator(".character summary").count(),0)
  await p.setViewportSize({width:320,height:680})
  assert(await p.evaluate(()=>panel.scrollWidth<=panel.clientWidth+1))
  await p.evaluate(()=>openPanel("settings"))
  assert.equal(await p.locator('[data-action="motion"]').count(),0)
  assert.equal(await p.inputValue("#graphics"),"Balanced")
  const idleLimit=p.getByRole("switch",{name:"Limit FPS when idle"})
  assert.equal(await idleLimit.getAttribute("aria-checked"),"true")
  await idleLimit.click()
  assert.equal(await idleLimit.getAttribute("aria-checked"),"false")
  assert.equal(await p.evaluate(()=>sceneRate(graphics,true)),60)
  await p.selectOption("#graphics","Performance")
  assert(await p.evaluate(()=>panel.scrollWidth<=panel.clientWidth+1))
  await p.reload()
  await p.evaluate(()=>openPanel("settings"))
  assert.equal(await p.inputValue("#graphics"),"Performance")
  assert.equal(await idleLimit.getAttribute("aria-checked"),"false")
  assert.equal(await p.evaluate(()=>sceneRate(graphics,true)),30)
  await p.selectOption("#graphics","High")
  assert.equal(await p.evaluate(()=>sceneRate(graphics,true)),Infinity)
  await idleLimit.click()
  assert.equal(await idleLimit.getAttribute("aria-checked"),"true")
  assert.equal(await p.evaluate(()=>sceneRate(graphics,true)),30)
  await p.selectOption("#graphics","Balanced")
  await p.click('[data-action="voices"]')
  assert(await p.evaluate(()=>jukebox.voices()))
  await p.evaluate(()=>{jukebox.voice(s.cats[0],true);panel.close()})
  await p.evaluate(()=>{
    stopScene()
    for(const c of s.cats)c.food=c.love=true
    const c=breed(s,s.cats[0],s.cats[1],1,Date.now(),()=>.25,()=>.75,()=>.006).babies[0].cat
    selected=c.id;render();openPanel("passport")
  })
  assert.match(await p.locator(".character").innerText(),/Stargazer/)
  await p.click('[data-action="signature"]')
  await p.waitForFunction(()=>activity.actions.get(selected)?.kind==="stars")
  await p.evaluate(()=>{
    cancelAnimationFrame(frameId);frameId=null
    activity.time+=1700;paintScene()
    activity.clear()
    activity.meet(s,Date.now(),s.cats[2],"tag")
    const action=activity.actions.get(selected)
    if(!action)throw Error("Kitten could not greet either adult")
    activity.time+=action.out+2480;paintScene()
    for(const c of s.cats)if(!activity.position(c,Date.now()).every(Number.isFinite))throw Error("Invalid position")
  })
  assert.deepEqual(errors,[])
  console.log("Living Cats interactions, voices, profile, narrow layout and reload passed")
}

module.exports={living}
if(require.main===module)run(Object.values(module.exports))
