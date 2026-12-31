// Wrap the body around the spine, the face around the crown and the tail along its curve.
// Drawing coordinates use a 512-unit square. The actual texture resolution follows the part.
export function paintFur(ctx,part,{base,tip,patch,pattern,mark,white,ivory}){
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
  if(white===2)for(const x of [0,512])spot(ivory,x,384,100,107)
}
