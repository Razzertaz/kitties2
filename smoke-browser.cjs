"use strict"
const {chromium}=require("playwright-core")
const {execFileSync}=require("node:child_process")
const {pathToFileURL}=require("node:url")
const url=process.env.CAFE_TEST_URL||pathToFileURL(__dirname+"/index.html").href
const full=process.env.CAFE_TEST_FULL==="1"

// SwiftShader workers can use every core even with just one page.
// Target only the GPU process reported by this isolated Playwright browser.
async function limitWindowsGPU(browser){
  const session=await browser.newBrowserCDPSession()
  try{
    // The headless shell can report only the browser until GPU startup finishes.
    await session.send("SystemInfo.getInfo")
    const {processInfo}=await session.send("SystemInfo.getProcessInfo")
    const gpu=processInfo.find(p=>p.type==="GPU")
    if(!Number.isSafeInteger(gpu?.id))throw Error("No GPU process found")
    execFileSync("powershell.exe",["-NoProfile","-NonInteractive","-Command",`
      $ErrorActionPreference="Stop"
      $gpu=Get-Process -Id ${gpu.id}
      $allowed=$gpu.ProcessorAffinity.ToInt64()
      $cores=@(0..63 | Where-Object { $allowed -band (1L -shl $_) })
      if($cores.Count -gt 3){
        $mask=0L
        foreach($i in 0,1,2){
          $index=[int][math]::Floor($i*$cores.Count/3)
          $mask=$mask -bor (1L -shl $cores[$index])
        }
        $gpu.ProcessorAffinity=[IntPtr]$mask
      }
    `],{windowsHide:true,timeout:10000})
  }catch(error){
    console.warn("Could not limit test GPU affinity:",error.message)
  }finally{await session.detach()}
}

async function launchBrowser(only2D){
  const target=process.env.CAFE_TEST_BROWSER||(process.platform==="win32"?"msedge":"chromium")
  const browser=await chromium.launch({
    channel:target==="chromium"?undefined:target,
    headless:true,
    args:only2D?["--disable-webgl"]:["--enable-unsafe-swiftshader","--use-gl=angle",
      full?"--use-angle=swiftshader":"--use-angle=swiftshader-webgl"]
  })
  if(!only2D&&!full&&process.platform==="win32")await limitWindowsGPU(browser)
  return browser
}

async function newPage(browser,viewport,flat=false){
  const page=await browser.newPage({viewport})
  if(flat||!full)await page.addInitScript(flat=>{
    const get=HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext=function(name,options){
      if(name==="webgl2"){
        if(flat)return null
        options={...options,antialias:false}
      }
      return get.call(this,name,options)
    }
    if(flat)return
    // Keep CSS pixels, input, previews and the 1920x1140 export at native size.
    Object.defineProperty(window,"devicePixelRatio",{value:.5})
    // Pace only the game's continuous loop. Explicit paintScene calls, prize
    // animations and Playwright's own animation-frame polling run as usual.
    document.addEventListener("DOMContentLoaded",()=>{
      if(typeof animateScene!=="function")return
      const step=animateScene
      let next=0
      animateScene=time=>{
        if(time<next)frameId=requestAnimationFrame(animateScene)
        else{next=time+350;step(time)}
      }
    })
  },flat)
  return page
}

async function run(suites,{only2D=false}={}){
  const browser=await launchBrowser(only2D)
  try{
    for(const test of suites){
      console.log("Running",test.name)
      try{await test(browser)}
      finally{
        for(const context of browser.contexts())await context.close()
      }
    }
  }finally{await browser.close()}
}

module.exports={url,newPage,launchBrowser,run}
