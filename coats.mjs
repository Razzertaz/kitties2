// Wrap the body around the spine, the face around the crown and the tail along its curve.
// Drawing coordinates use a 512-unit square. The actual texture resolution follows the part.
export function paintFur(ctx,part,coat){
  paintCoat(ctx,part,coat)
  const {base,tip,white,ivory,special}=coat
  if(part==='haunch'||part==='foreleg'){
    if(base!==tip && !special){
      const fade=ctx.createLinearGradient(0,240,0,390)
      fade.addColorStop(0,base)
      fade.addColorStop(1,tip)
      ctx.fillStyle=fade
      ctx.fillRect(0,240,512,272)
    }else if(base!==tip){
      ctx.fillStyle=tip
      ctx.fillRect(0,320,512,192)
    }
    if(white){
      ctx.fillStyle=ivory
      ctx.fillRect(0,391,512,121)
    }
    // Occlusion in the grooves between toes, including at café scale.
    for(const x of [224,288]){
      ctx.fillStyle='#341b293d'
      ctx.beginPath();ctx.ellipse(x,465,6,43,0,0,Math.PI*2);ctx.fill()
    }
  }
  if(part==='body'&&!special){
    // The front pole of the torso sits in the centre of the bib.
    if(white===2){
      for(const x of [0,512]){
        ctx.fillStyle=ivory
        ctx.beginPath();ctx.ellipse(x,401,100,107,0,0,Math.PI*2);ctx.fill()
      }
      ctx.fillRect(0,430,512,82)
    }else{
      const bib=ctx.createLinearGradient(0,405,0,483)
      bib.addColorStop(0,'#ffefcc00');bib.addColorStop(1,'#ffefcc38')
      ctx.fillStyle=bib
      ctx.fillRect(0,405,512,107)
    }
  }
}

function paintCoat(ctx,part,{base,tip,patch,pattern,mark,white,ivory,special,motif}){
  if(special)return paintSpecial(ctx,special,part,motif)
  const point=base!==tip
  function spot(color,x,y,w,h,angle=0){
    ctx.fillStyle=color
    ctx.beginPath();ctx.ellipse(x,y,w,h,angle,0,Math.PI*2);ctx.fill()
  }
  function line(color,width,...points){
    ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap="round"
    ctx.beginPath();ctx.moveTo(points[0],points[1])
    for(let i=2;i<points.length;i+=6)ctx.bezierCurveTo(...points.slice(i,i+6))
    ctx.stroke()
  }
  ctx.fillStyle=part==="tail"?tip:base
  ctx.fillRect(0,0,512,512)
  if(part==="foreleg")return
  if(part==="tail"){
    if(patch){
      spot(patch,155,250,73,340,.11)
      spot(patch,468,237,85,340,-.09)
    }
    const bands=pattern===1?[158,319]:[112,235,359]
    if(pattern>=0)for(const x of bands){
      if(pattern===2){
        for(let i=0;i<4;i++)spot(mark,x+12*(i%2),64+i*128,22,44)
      }else line(mark,pattern===0?36:55,x,-50,x+32,135,x-28,348,x,562)
    }
    return
  }
  if(part==="head"){
    // The mask and blaze stop at the cheeks. The back of the head has its own nape.
    if(point){
      const g=ctx.createRadialGradient(256,279,64,256,279,146)
      g.addColorStop(0,tip);g.addColorStop(1,base)
      ctx.save();ctx.translate(256,279);ctx.scale(.85,1.04);ctx.translate(-256,-279)
      ctx.fillStyle=g;ctx.fillRect(70,80,370,400);ctx.restore()
    }
    if(patch){
      spot(patch,219,point?209:142,34,point?42:81,-.44)
      spot(patch,point?312:358,308,point?21:53,52,.35)
      if(!point)spot(patch,95,199,62,88,.31)
    }
    for(const d of [-1,1]){
      const x=256+d*(point?63:86)
      if(pattern===0){
        for(const y of [265,301])spot(mark,x,y,26,8,-d*.25)
      }else if(pattern===1){
        line(mark,14,x-d*13,256,x+d*45,285,x-d*16,330,x-d*3,290)
      }else if(pattern===2){
        for(let j=0;j<3;j++)spot(mark,x+d*(j%2*14-9),241+j*30,7,10)
      }
      if(!point&&pattern>=0){
        for(let i=0;i<3;i++)spot(mark,256+d*(169+i*25),135+21*i,10,pattern===2?18:72,d*.19)
      }
    }
    const y=point?174:97
    if(pattern===0){
      for(let d=-1;d<=1;d++)spot(mark,256+22*d,y,8,point?35:108,-d*.09)
    }else if(pattern===1){
      for(const d of [-1,1])line(mark,13,256+d*8,y,256+d*6,229,256+d*47,201,256+d*32,171)
    }else if(pattern===2){
      for(let d=-2;d<=2;d++)spot(mark,256+21*d,184-19*(d%2)**2,7,10)
      if(!point)for(let d=-2;d<=2;d++)spot(mark,256+31*d,119+18*(d%2)**2,10,15)
    }
    if(white===2){
      spot(ivory,256,318,17,109)
      spot(ivory,256,387,61,60)
    }
    return
  }
  if(point)return
  if(part==="haunch"){
    for(const x of [128,384]){
      if(patch)spot(patch,x+26,205,58,79,.24)
      if(pattern===0){
        for(const y of [190,271])spot(mark,x,y,57,15,.22)
      }else if(pattern===1)line(mark,26,x-49,230,x-12,119,x+72,231,x+11,288)
      else if(pattern===2)for(const [dx,y] of [[-21,184],[24,234],[-16,281]])spot(mark,x+dx,y,14,22)
    }
    return
  }
  // Body seam runs under the belly. Longitude 256 is the spine, 128 and 384 are the flanks.
  if(patch){
    spot(patch,187,154,77,91,-.44)
    spot(patch,124,232,42,63,.28)
    spot(patch,308,308,73,108,.56)
    spot(patch,386,256,41,57,-.38)
    spot(patch,358,101,43,51)
  }
  for(const d of [-1,1]){
    ctx.save();ctx.translate(256,0);ctx.scale(d,1)
    if(pattern===0){
      for(let i=0;i<5;i++){
        const y=98+68*i,end=106+26*(i%2)
        ctx.beginPath();ctx.moveTo(-2,y-13)
        ctx.bezierCurveTo(41,y-18,76,y+27,end,y-8)
        ctx.bezierCurveTo(end-14,y+32,56,y+14,-2,y+13)
        ctx.fillStyle=mark;ctx.fill()
      }
    }else if(pattern===1){
      line(mark,23,19,75,15,155,55,147,94,121,176,68,186,289,109,282,42,275,73,164,119,189,145,204,120,245,104,224)
      line(mark,21,30,188,12,368,115,286,141,369)
      line(mark,18,16,292,11,367,50,403,94,403)
    }else if(pattern===2){
      for(let row=0;row<5;row++)for(let j=0;j<3;j++){
        const x=24+j*51+14*(row%2)
        spot(mark,x,98+row*68+12*Math.sin(j*4+row),14+3*(j%2),19+4*(row%2),j*.24)
      }
    }
    ctx.restore()
  }
  if(pattern===0||pattern===1)spot(mark,256,237,11,195)
}

// Pigment, extremities, reflected light. Textures live on the moving meshes.
export const specialFur={
  rainbow:['#fa527d','#8e5cee','#fff797'],
  golden:['#ffce42','#bd6815','#fff8be'],
  cosmic:['#432581','#211651','#8bf5ff'],
  aurora:['#288fa5','#204276','#73ffcb'],
  frost:['#a4eaff','#548ad9','#eeffff'],
  sakura:['#ffb3cb','#cf5286','#fff4dc'],
  ember:['#ed4b23','#812044','#ffe663'],
  moonlight:['#566cae','#233277','#fff5c3'],
  prism:['#967afa','#e052ab','#91ffff'],
  stardust:['#6651ab','#272557','#ffe9a4']
}
function paintSpecial(ctx,key,part,motif){
  const [base,tip,light]=motif?.palette||specialFur[key]
  const gradient=ctx.createLinearGradient(90,0,422,512)
  const colors=key==='rainbow'?['#ff3162','#ff9236','#ffe637','#49d880','#3acaff','#7256fe','#e055cd']:motif?[tip,base,base,tip]:[tip,base,light,base,tip]
  colors.forEach((v,i)=>gradient.addColorStop(i/(colors.length-1),v))
  ctx.fillStyle=gradient
  ctx.fillRect(0,0,512,512)
  // Deterministic decorations keep the same coat after changing accessories.
  let seed=part.charCodeAt(0)*997
  const rand=()=>((seed=seed*16807%2147483647)/2147483647)
  const disc=(x,y,r,color)=>{
    ctx.fillStyle=color
    ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.fill()
  }
  if(motif){
    const shape=new Path2D(motif.shape),detail=new Path2D(motif.detail)
    for(let row=0;row<6;row++)for(let col=0;col<7;col++){
      const x=22+col*75+row%2*34,y=44+row*86
      if(part==='head'&&Math.abs(x-256)<104&&y>178&&y<370)continue
      ctx.save();ctx.translate(x,y);ctx.rotate((rand()-.5)*.8)
      const size=1.6+rand()*1.25
      ctx.scale(size,size)
      ctx.lineWidth=1.5;ctx.strokeStyle=tip;ctx.stroke(shape)
      ctx.fillStyle=light;ctx.fill(shape)
      ctx.fillStyle=motif.accent;ctx.fill(detail)
      ctx.restore()
      disc(x+24,y+31,3,light)
    }
    return
  }
  if(key==='cosmic'||key==='stardust'){
    ctx.fillStyle=tip;ctx.fillRect(0,0,512,512)
    for(let i=0;i<16;i++){
      const x=rand()*512,y=240+106*Math.sin(x/90)+rand()*80
      const cloud=ctx.createRadialGradient(x,y,0,x,y,135)
      cloud.addColorStop(0,[base,light,'#f459e8'][i%3]+'88');cloud.addColorStop(1,base+'00')
      disc(x,y,135,cloud)
    }
    for(let i=0;i<320;i++)disc(rand()*512,rand()*512,.6+rand()*2,'#fffada')
  }
  if(key==='aurora'||key==='ember'){
    for(let i=0;i<24;i++){
      const x=i*23
      ctx.fillStyle=i%2?light+'ad':tip+'70'
      ctx.beginPath();ctx.moveTo(x,512)
      ctx.bezierCurveTo(x-100,300,x+130,230,x+18,rand()*240)
      ctx.bezierCurveTo(x+200,250,x-50,350,x+46,512);ctx.fill()
    }
  }
  if(key==='prism'){
    for(let y=0;y<512;y+=64)for(let x=0;x<512;x+=64){
      ctx.fillStyle=[light,tip,'#ffec89','#99edff','#c280ff'][Math.floor(rand()*5)]+'c0'
      ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+64,y+64);ctx.lineTo(x,y+64);ctx.fill()
    }
  }
  for(let i=0;i<36;i++){
    const x=rand()*512,y=rand()*512,r=6+rand()*13
    if(part==='head'&&Math.abs(x-256)<90&&y>195&&y<365)continue
    ctx.save();ctx.translate(x,y)
    if(key==='sakura'){
      for(let j=0;j<5;j++){ctx.rotate(Math.PI*2/5);disc(r,0,r*.68,'#fff3ee')}
      disc(0,0,r*.44,'#ffa326')
    }else if(key==='frost'){
      ctx.lineWidth=3;ctx.strokeStyle=light
      for(let j=0;j<6;j++){
        ctx.rotate(Math.PI/3);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,r)
        ctx.moveTo(-r*.3,r*.72);ctx.lineTo(0,r*.5);ctx.lineTo(r*.3,r*.72);ctx.stroke()
      }
    }else if(key==='moonlight'){
      disc(0,0,r,light);disc(r*.4,-r*.25,r*.9,base)
    }else{
      ctx.fillStyle=i%2?'#ffffff':light;ctx.beginPath()
      for(let j=0;j<4;j++){ctx.rotate(Math.PI/2);ctx.lineTo(0,r);ctx.lineTo(-r*.2,r*.2)}
      ctx.fill()
    }
    ctx.restore()
  }
}
