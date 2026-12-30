// Render a sample café without touching player storage.
const {chromium}=require('playwright-core')
;(async()=>{
 const b=await chromium.launch({channel:'msedge',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
 try {
  const page=await b.newPage({viewport:{width:1440,height:940}})
  await page.goto(require('node:url').pathToFileURL(__dirname+'/index.html').href)
  const url=await page.evaluate(()=>{
    s.reduced=true
    s.cats[0].wear='scarf'
    s.cats[1].wear='bow'
    for(const g of ['bb dd AA ll Ss Oo pp cc','BB Dd aa Ll Ss O- Pp Cc','BB dd AA ll SS oo PP Cc']){
      const cat=addBase(s,'Mist',g.includes('O-')?'male':'female',Date.now())
      cat.g=genes(g)
      cat.adultAt=Date.now()+60000
    }
    s.owned.push('plant','bow','scarf','ball')
    s.active=['plant']
    s.ballOut=true
    s.sky='golden'
    render()
    return document.querySelector('#view canvas').toDataURL()
  })
  require('node:fs').writeFileSync('Harbor.png',Buffer.from(url.split(',')[1],'base64'))
 }finally{await b.close()}
})()
