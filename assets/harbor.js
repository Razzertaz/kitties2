(()=>{var Wn=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var Kp=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function Fu(i,t,e){let n=Array(i.length).fill(null),r=new Map,o=u=>e.get(u.id)?.slot,a=(u,f)=>o(u)==null?0:Math.abs(o(u)-f),l=({a:u,b:f})=>o(u)!=null&&o(f)!=null&&Math.floor(o(u)/2)===Math.floor(o(f)/2);for(let{a:u,b:f}of[...t].sort((p,h)=>Number(l(h))-Number(l(p)))){let p=1/0,h,d,m;for(let x=0;x<n.length-1;x+=2)if(!n[x])for(let[g,_]of[[u,f],[f,u]]){let M=a(g,x)+a(_,x+1);M<p&&(p=M,h=x,d=g,m=_)}n[h]=d,n[h+1]=m,r.set(d.id,m.id),r.set(m.id,d.id)}let c=i.filter(u=>!r.has(u.id));for(let u of c)n[o(u)]===null&&(n[o(u)]=u);for(let u of c)n.includes(u)||(n[n.indexOf(null)]=u);return{seats:n,mates:r}}function Ou(i,t,e,n,r,o,a){let l={x:0,z:0,yaw:0,gaze:0,lean:0,rub:0,blink:0,ear:0,heart:0,step:0,paw:0,sniff:0};if(a)return l;if(!e){let _=(i+t*3.71)%12,M=pn(_,1,2.1,3.2,4.2),b=pn(_,.08,1.51,3.8,5.49),S=pn(_,.08,.51,1.02,1.5)+pn(_,3.8,4.32,4.95,5.49);return{...l,x:.18*n*o*b,z:.46*o*b,step:S*.38,sniff:M,yaw:.22*jo(t*3.8)+n*.36*b,gaze:.34*jo(.84*i+t),blink:pn(_,6,6.25,6.53,6.83),ear:pn(_,8,8.2,8.33,8.65),paw:pn(_,8.2,8.57,8.77,9.43)}}let c=Math.min(t,e)*.91+Math.max(t,e)*.41,u=(i+c%1.35)%(12.8+c%3),f=pn(u,1.35,3.35,8.4,10.7),p=pn(u,.38,1.43,7.8,8.47),h=pn(u,3.31,4.16,7.14,8.1),d=h*jo((u-4.1)*3.2+n*.52),m=pn(u,1.28,1.83,2.7,3.35),x=pn(u,8.34,8.99,10.04,10.75),g=Math.max(0,r*.5-.98*o);return{x:n*g*f,z:o*(.29*m+.42*x+n*.07*f),yaw:n*(.56*p+.52*m-.83*x-.18*h),gaze:n*(.35*pn(u,.05,.74,7.6,8.34)+.07*d),step:Math.min(1,g/o+.1)*(.68*m+.8*x),lean:h,rub:d,blink:pn(u,3.7,4.16,6.85,7.6),ear:pn(u,2.78,2.97,3.06,3.39),heart:Qo((u-4.2)/2.95),paw:0,sniff:0}}function Bu(i,t,e,n,r){let o=e-i,a=n-t,l=Math.hypot(o,a),c=l<.001?1:Qo(r/Math.max(.7,l/2.5)),u=Uu(c),f=jo(jp*u)*Math.min(.98,l*.34)/Math.max(l,.001);return{x:i+o*u-a*f,z:t+a*u+o*f,done:c>=1}}var Qo,Uu,Nu,pn,jo,jp,zu=Wn(()=>{Qo=i=>Math.max(0,Math.min(1,i)),Uu=i=>Qo(i)**2*(3-2*Qo(i)),Nu=(i,t,e)=>Uu((i-t)/(e-t)),pn=(i,t,e,n,r)=>Nu(i,t,e)*(1-Nu(i,n,r)),{sin:jo,PI:jp}=Math});function ku(i,t,e){Qp(i,t,e);let{base:n,tip:r,white:o,ivory:a,special:l}=e;if(t==="haunch"||t==="foreleg"){if(n!==r&&!l){let c=i.createLinearGradient(0,240,0,390);c.addColorStop(0,n),c.addColorStop(1,r),i.fillStyle=c,i.fillRect(0,240,512,272)}else n!==r&&(i.fillStyle=r,i.fillRect(0,320,512,192));o&&(i.fillStyle=a,i.fillRect(0,391,512,121));for(let c of[224,288])i.fillStyle="#341b293d",i.beginPath(),i.ellipse(c,465,6,43,0,0,Math.PI*2),i.fill()}if(t==="body"&&!l)if(o===2){for(let c of[0,512])i.fillStyle=a,i.beginPath(),i.ellipse(c,401,100,107,0,0,Math.PI*2),i.fill();i.fillRect(0,430,512,82)}else{let c=i.createLinearGradient(0,405,0,483);c.addColorStop(0,"#ffefcc00"),c.addColorStop(1,"#ffefcc38"),i.fillStyle=c,i.fillRect(0,405,512,107)}}function Qp(i,t,{base:e,tip:n,patch:r,pattern:o,mark:a,white:l,ivory:c,special:u,motif:f}){if(u)return tm(i,u,t,f);let p=e!==n;function h(m,x,g,_,M,b=0){i.fillStyle=m,i.beginPath(),i.ellipse(x,g,_,M,b,0,Math.PI*2),i.fill()}function d(m,x,...g){i.strokeStyle=m,i.lineWidth=x,i.lineCap="round",i.beginPath(),i.moveTo(g[0],g[1]);for(let _=2;_<g.length;_+=6)i.bezierCurveTo(...g.slice(_,_+6));i.stroke()}if(i.fillStyle=t==="tail"?n:e,i.fillRect(0,0,512,512),t!=="foreleg"){if(t==="tail"){r&&(h(r,155,250,73,340,.11),h(r,468,237,85,340,-.09));let m=o===1?[158,319]:[112,235,359];if(o>=0)for(let x of m)if(o===2)for(let g=0;g<4;g++)h(a,x+12*(g%2),64+g*128,22,44);else d(a,o===0?36:55,x,-50,x+32,135,x-28,348,x,562);return}if(t==="head"){if(p){let x=i.createRadialGradient(256,279,64,256,279,146);x.addColorStop(0,n),x.addColorStop(1,e),i.save(),i.translate(256,279),i.scale(.85,1.04),i.translate(-256,-279),i.fillStyle=x,i.fillRect(70,80,370,400),i.restore()}r&&(h(r,219,p?209:142,34,p?42:81,-.44),h(r,p?312:358,308,p?21:53,52,.35),p||h(r,95,199,62,88,.31));for(let x of[-1,1]){let g=256+x*(p?63:86);if(o===0)for(let _ of[265,301])h(a,g,_,26,8,-x*.25);else if(o===1)d(a,14,g-x*13,256,g+x*45,285,g-x*16,330,g-x*3,290);else if(o===2)for(let _=0;_<3;_++)h(a,g+x*(_%2*14-9),241+_*30,7,10);if(!p&&o>=0)for(let _=0;_<3;_++)h(a,256+x*(169+_*25),135+21*_,10,o===2?18:72,x*.19)}let m=p?174:97;if(o===0)for(let x=-1;x<=1;x++)h(a,256+22*x,m,8,p?35:108,-x*.09);else if(o===1)for(let x of[-1,1])d(a,13,256+x*8,m,256+x*6,229,256+x*47,201,256+x*32,171);else if(o===2){for(let x=-2;x<=2;x++)h(a,256+21*x,184-19*(x%2)**2,7,10);if(!p)for(let x=-2;x<=2;x++)h(a,256+31*x,119+18*(x%2)**2,10,15)}l===2&&(h(c,256,318,17,109),h(c,256,387,61,60));return}if(!p){if(t==="haunch"){for(let m of[128,384])if(r&&h(r,m+26,205,58,79,.24),o===0)for(let x of[190,271])h(a,m,x,57,15,.22);else if(o===1)d(a,26,m-49,230,m-12,119,m+72,231,m+11,288);else if(o===2)for(let[x,g]of[[-21,184],[24,234],[-16,281]])h(a,m+x,g,14,22);return}r&&(h(r,187,154,77,91,-.44),h(r,124,232,42,63,.28),h(r,308,308,73,108,.56),h(r,386,256,41,57,-.38),h(r,358,101,43,51));for(let m of[-1,1]){if(i.save(),i.translate(256,0),i.scale(m,1),o===0)for(let x=0;x<5;x++){let g=98+68*x,_=106+26*(x%2);i.beginPath(),i.moveTo(-2,g-13),i.bezierCurveTo(41,g-18,76,g+27,_,g-8),i.bezierCurveTo(_-14,g+32,56,g+14,-2,g+13),i.fillStyle=a,i.fill()}else if(o===1)d(a,23,19,75,15,155,55,147,94,121,176,68,186,289,109,282,42,275,73,164,119,189,145,204,120,245,104,224),d(a,21,30,188,12,368,115,286,141,369),d(a,18,16,292,11,367,50,403,94,403);else if(o===2)for(let x=0;x<5;x++)for(let g=0;g<3;g++){let _=24+g*51+14*(x%2);h(a,_,98+x*68+12*Math.sin(g*4+x),14+3*(g%2),19+4*(x%2),g*.24)}i.restore()}(o===0||o===1)&&h(a,256,237,11,195)}}}function tm(i,t,e,n){let[r,o,a]=n?.palette||gc[t],l=i.createLinearGradient(90,0,422,512),c=t==="rainbow"?["#ff3162","#ff9236","#ffe637","#49d880","#3acaff","#7256fe","#e055cd"]:n?[o,r,r,o]:[o,r,a,r,o];c.forEach((h,d)=>l.addColorStop(d/(c.length-1),h)),i.fillStyle=l,i.fillRect(0,0,512,512);let u=e.charCodeAt(0)*997,f=()=>(u=u*16807%2147483647)/2147483647,p=(h,d,m,x)=>{i.fillStyle=x,i.beginPath(),i.arc(h,d,m,0,2*Math.PI),i.fill()};if(n){let h=new Path2D(n.shape),d=new Path2D(n.detail);for(let m=0;m<6;m++)for(let x=0;x<7;x++){let g=22+x*75+m%2*34,_=44+m*86;if(e==="head"&&Math.abs(g-256)<104&&_>178&&_<370)continue;i.save(),i.translate(g,_),i.rotate((f()-.5)*.8);let M=1.6+f()*1.25;i.scale(M,M),i.lineWidth=1.5,i.strokeStyle=o,i.stroke(h),i.fillStyle=a,i.fill(h),i.fillStyle=n.accent,i.fill(d),i.restore(),p(g+24,_+31,3,a)}return}if(t==="cosmic"||t==="stardust"){i.fillStyle=o,i.fillRect(0,0,512,512);for(let h=0;h<16;h++){let d=f()*512,m=240+106*Math.sin(d/90)+f()*80,x=i.createRadialGradient(d,m,0,d,m,135);x.addColorStop(0,[r,a,"#f459e8"][h%3]+"88"),x.addColorStop(1,r+"00"),p(d,m,135,x)}for(let h=0;h<320;h++)p(f()*512,f()*512,.6+f()*2,"#fffada")}if(t==="aurora"||t==="ember")for(let h=0;h<24;h++){let d=h*23;i.fillStyle=h%2?a+"ad":o+"70",i.beginPath(),i.moveTo(d,512),i.bezierCurveTo(d-100,300,d+130,230,d+18,f()*240),i.bezierCurveTo(d+200,250,d-50,350,d+46,512),i.fill()}if(t==="prism")for(let h=0;h<512;h+=64)for(let d=0;d<512;d+=64)i.fillStyle=[a,o,"#ffec89","#99edff","#c280ff"][Math.floor(f()*5)]+"c0",i.beginPath(),i.moveTo(d,h),i.lineTo(d+64,h+64),i.lineTo(d,h+64),i.fill();for(let h=0;h<36;h++){let d=f()*512,m=f()*512,x=6+f()*13;if(!(e==="head"&&Math.abs(d-256)<90&&m>195&&m<365)){if(i.save(),i.translate(d,m),t==="sakura"){for(let g=0;g<5;g++)i.rotate(Math.PI*2/5),p(x,0,x*.68,"#fff3ee");p(0,0,x*.44,"#ffa326")}else if(t==="frost"){i.lineWidth=3,i.strokeStyle=a;for(let g=0;g<6;g++)i.rotate(Math.PI/3),i.beginPath(),i.moveTo(0,0),i.lineTo(0,x),i.moveTo(-x*.3,x*.72),i.lineTo(0,x*.5),i.lineTo(x*.3,x*.72),i.stroke()}else if(t==="moonlight")p(0,0,x,a),p(x*.4,-x*.25,x*.9,r);else{i.fillStyle=h%2?"#ffffff":a,i.beginPath();for(let g=0;g<4;g++)i.rotate(Math.PI/2),i.lineTo(0,x),i.lineTo(-x*.2,x*.2);i.fill()}i.restore()}}}var gc,Gu=Wn(()=>{gc={rainbow:["#fa527d","#8e5cee","#fff797"],golden:["#ffce42","#bd6815","#fff8be"],cosmic:["#432581","#211651","#8bf5ff"],aurora:["#288fa5","#204276","#73ffcb"],frost:["#a4eaff","#548ad9","#eeffff"],sakura:["#ffb3cb","#cf5286","#fff4dc"],ember:["#ed4b23","#812044","#ffe663"],moonlight:["#566cae","#233277","#fff5c3"],prism:["#967afa","#e052ab","#91ffff"],stardust:["#6651ab","#272557","#ffe9a4"]}});function Hu(i,t,e,n=!1){let r=i/t,a=.43+Vu((1.26-r)/.84,0,1)*.24,l=Math.sin(a),c=Math.cos(a),u=-5.85*l,f=5.96,h=Math.max(8.57,r*5.15,r*(f-u)*.5/(1-Math.min(.31,e/t)))/r,d=Math.max(0,2*h*(1-e/t)-(f-u)),m=Vu((d-2)*.65/l,0,24),x=u-m*l,g=Math.min((f+x)*.5,h+x-2*h*Math.min(.31,e/t)),_=n?Math.min(h,Math.max(6.6,3.55/r)):h;return{right:_*r,half:_,pitch:a,depth:m,center:g/c,range:Math.max(0,8.57-_*r)}}function Wu(i,t,e,n,r){let o=Math.max(t*.42,t-n-r),a=i/o,l=a<.79,c=l||e<=2?2:e<=4||a<1.38?4:6,u=Math.max(1,Math.ceil(e/c)),f=l?2.16:c===6?2.34:3.26,p=l?2.26:3.58,h=l?u>4?.71:.88:c===6?.87:1,d=l?.76:.62,m=(u-1)*p,x=l?-.15:u===3?1.15:1,g=-(x+m*.5+.5)*Math.sin(d)-.38,_=Math.max(4.65,2.52*h*Math.cos(d)-(x-m*.5)*Math.sin(d)),M=Math.min(i/(l?7.2:16.5),o/(_-g));return{cols:c,rows:u,scale:h,stride:p,spacing:f,origin:x,compact:l,angle:d,half:t/(2*M),right:i/(2*M),center:(_+g)*.5+(n-r)/(2*M)}}var Vu,_c,xc,Xu=Wn(()=>{Vu=(i,t,e)=>Math.max(t,Math.min(e,i)),_c=(i,t)=>(i-76)*.109+1.48+Math.max(0,i-49)*t/66,xc=(i,t)=>49+(i-_c(49,t))/(.109+t/66)});function em(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function im(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cd(){let i=jr("canvas");return i.style.display="block",i}function Eh(...i){let t="THREE."+i.shift();or?or("log",t,...i):console.log(t,...i)}function hd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Zt(...i){i=hd(i);let t="THREE."+i.shift();if(or)or("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function qt(...i){i=hd(i);let t="THREE."+i.shift();if(or)or("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function li(...i){let t=i.join(" ");t in qu||(qu[t]=!0,Zt(...i))}function ud(i,t,e){return new Promise(function(n,r){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function Us(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function he(i,t,e){return Math.max(t,Math.min(e,i))}function Rh(i,t){return(i%t+t)%t}function sm(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function rm(i,t,e){return i!==t?(e-i)/(t-i):0}function qr(i,t,e){return(1-e)*i+e*t}function om(i,t,e,n){return qr(i,t,1-Math.exp(-e*n))}function am(i,t=1){return t-Math.abs(Rh(i,t*2)-t)}function lm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function cm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function hm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function um(i,t){return i+Math.random()*(t-i)}function fm(i){return i*(.5-Math.random())}function dm(i){i!==void 0&&(Yu=i);let t=Yu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function pm(i){return i*Xr}function mm(i){return i*ar}function gm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function _m(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Uo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function xm(i,t,e,n,r){let o=Math.cos,a=Math.sin,l=o(e/2),c=a(e/2),u=o((t+n)/2),f=a((t+n)/2),p=o((t-n)/2),h=a((t-n)/2),d=o((n-t)/2),m=a((n-t)/2);switch(r){case"XYX":i.set(l*f,c*p,c*h,l*u);break;case"YZY":i.set(c*h,l*f,c*p,l*u);break;case"ZXZ":i.set(c*p,c*h,l*f,l*u);break;case"XZX":i.set(l*f,c*m,c*d,l*u);break;case"YXY":i.set(c*d,l*f,c*m,l*u);break;case"ZYZ":i.set(c*m,c*d,l*f,l*u);break;default:Zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ch(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function dd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ch(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function pd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ch(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function ym(){let i={enabled:!0,workingColorSpace:$r,spaces:{},convert:function(r,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===we&&(r.r=Li(r.r),r.g=Li(r.g),r.b=Li(r.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===we&&(r.r=ir(r.r),r.g=ir(r.g),r.b=ir(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Bi?Kr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$r]:{primaries:t,whitePoint:n,transfer:Kr,toXYZ:Ju,fromXYZ:$u,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:t,whitePoint:n,transfer:we,toXYZ:Ju,fromXYZ:$u,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),i}function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Mc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}function Ac(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function Nc(i,t,e,n,r){for(let o=0,a=i.length-3;o<=a;o+=3){Ss.fromArray(i,o);let l=r.x*Math.abs(Ss.x)+r.y*Math.abs(Ss.y)+r.z*Math.abs(Ss.z),c=t.dot(Ss),u=e.dot(Ss),f=n.dot(Ss);if(Math.max(-Math.max(c,u,f),Math.min(c,u,f))>l)return!1}return!0}function Fm(i,t,e,n,r,o,a,l){let c;if(t.side===xn?c=n.intersectTriangle(a,o,r,!0,l):c=n.intersectTriangle(r,o,a,t.side===ss,l),c===null)return null;xa.copy(l),xa.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(xa);return u<e.near||u>e.far?null:{distance:u,point:xa.clone(),object:i}}function ya(i,t,e,n,r,o,a,l,c,u){i.getVertexAttribute("position",l,ua),i.getVertexAttribute("position",c,fa),i.getVertexAttribute("position",u,da);let f=Fm(i,t,e,n,ua,fa,da,uf);if(f){let p=new B;to.getBarycoord(uf,ua,fa,da,p),r&&(i.getVertexAttribute("uv",l,pa),i.getVertexAttribute("uv",c,ma),i.getVertexAttribute("uv",u,ga),f.uv=new ct().addScaledVector(pa,p.x).addScaledVector(ma,p.y).addScaledVector(ga,p.z)),o&&(i.getVertexAttribute("uv1",l,pa),i.getVertexAttribute("uv1",c,ma),i.getVertexAttribute("uv1",u,ga),f.uv1=new ct().addScaledVector(pa,p.x).addScaledVector(ma,p.y).addScaledVector(ga,p.z)),a&&(i.getVertexAttribute("normal",l,lf),i.getVertexAttribute("normal",c,cf),i.getVertexAttribute("normal",u,hf),f.normal=new B().addScaledVector(lf,p.x).addScaledVector(cf,p.y).addScaledVector(hf,p.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a:l,b:c,c:u,normal:new B,materialIndex:0};to.getNormal(ua,fa,da,h.normal),f.face=h,f.barycoord=p}return f}function Ih(){let i=0,t=0,e=0,n=0;function r(o,a,l,c){i=o,t=l,e=-3*o+3*a-2*l-c,n=2*o-2*a+l+c}return{initCatmullRom:function(o,a,l,c,u){r(a,l,u*(l-o),u*(c-a))},initNonuniformCatmullRom:function(o,a,l,c,u,f,p){let h=(a-o)/u-(l-o)/(u+f)+(l-a)/f,d=(l-a)/f-(c-a)/(f+p)+(c-l)/p;h*=f,d*=f,r(a,l,h,d)},calc:function(o){let a=o*o,l=a*o;return i+t*o+e*a+n*l}}}function _f(i,t,e,n,r){let o=(n-t)*.5,a=(r-e)*.5,l=i*i,c=i*l;return(2*e-2*n+o+a)*c+(-3*e+3*n-2*o-a)*l+o*i+e}function zm(i,t){let e=1-i;return e*e*t}function km(i,t){return 2*(1-i)*i*t}function Gm(i,t){return i*i*t}function Yr(i,t,e,n){return zm(i,t)+km(i,e)+Gm(i,n)}function Vm(i,t){let e=1-i;return e*e*e*t}function Hm(i,t){let e=1-i;return 3*e*e*i*t}function Wm(i,t){return 3*(1-i)*i*i*t}function Xm(i,t){return i*i*i*t}function Zr(i,t,e,n,r){return Vm(i,t)+Hm(i,e)+Wm(i,n)+Xm(i,r)}function qm(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,o=gd(i,0,r,e,!0),a=[];if(!o||o.next===o.prev)return a;let l,c,u;if(n&&(o=Km(i,t,o,e)),i.length>80*e){l=i[0],c=i[1];let f=l,p=c;for(let h=e;h<r;h+=e){let d=i[h],m=i[h+1];d<l&&(l=d),m<c&&(c=m),d>f&&(f=d),m>p&&(p=m)}u=Math.max(f-l,p-c),u=u!==0?32767/u:0}return mo(o,a,e,l,c,u,0),a}function gd(i,t,e,n,r){let o;if(r===l0(i,t,e,n)>0)for(let a=t;a<e;a+=n)o=xf(a/n|0,i[a],i[a+1],o);else for(let a=e-n;a>=t;a-=n)o=xf(a/n|0,i[a],i[a+1],o);return o&&gr(o,o.next)&&(_o(o),o=o.next),o}function Ts(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(gr(e,e.next)||Oe(e.prev,e,e.next)===0)){if(_o(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function mo(i,t,e,n,r,o,a){if(!i)return;!a&&o&&n0(i,n,r,o);let l=i;for(;i.prev!==i.next;){let c=i.prev,u=i.next;if(o?Zm(i,n,r,o):Ym(i)){t.push(c.i,i.i,u.i),_o(i),i=u.next,l=u.next;continue}if(i=u,i===l){a?a===1?(i=Jm(Ts(i),t),mo(i,t,e,n,r,o,2)):a===2&&$m(i,t,e,n,r,o):mo(Ts(i),t,e,n,r,o,1);break}}}function Ym(i){let t=i.prev,e=i,n=i.next;if(Oe(t,e,n)>=0)return!1;let r=t.x,o=e.x,a=n.x,l=t.y,c=e.y,u=n.y,f=Math.min(r,o,a),p=Math.min(l,c,u),h=Math.max(r,o,a),d=Math.max(l,c,u),m=n.next;for(;m!==t;){if(m.x>=f&&m.x<=h&&m.y>=p&&m.y<=d&&Wr(r,l,o,c,a,u,m.x,m.y)&&Oe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Zm(i,t,e,n){let r=i.prev,o=i,a=i.next;if(Oe(r,o,a)>=0)return!1;let l=r.x,c=o.x,u=a.x,f=r.y,p=o.y,h=a.y,d=Math.min(l,c,u),m=Math.min(f,p,h),x=Math.max(l,c,u),g=Math.max(f,p,h),_=Zc(d,m,t,e,n),M=Zc(x,g,t,e,n),b=i.prevZ,S=i.nextZ;for(;b&&b.z>=_&&S&&S.z<=M;){if(b.x>=d&&b.x<=x&&b.y>=m&&b.y<=g&&b!==r&&b!==a&&Wr(l,f,c,p,u,h,b.x,b.y)&&Oe(b.prev,b,b.next)>=0||(b=b.prevZ,S.x>=d&&S.x<=x&&S.y>=m&&S.y<=g&&S!==r&&S!==a&&Wr(l,f,c,p,u,h,S.x,S.y)&&Oe(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;b&&b.z>=_;){if(b.x>=d&&b.x<=x&&b.y>=m&&b.y<=g&&b!==r&&b!==a&&Wr(l,f,c,p,u,h,b.x,b.y)&&Oe(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;S&&S.z<=M;){if(S.x>=d&&S.x<=x&&S.y>=m&&S.y<=g&&S!==r&&S!==a&&Wr(l,f,c,p,u,h,S.x,S.y)&&Oe(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Jm(i,t){let e=i;do{let n=e.prev,r=e.next.next;!gr(n,r)&&xd(n,e,e.next,r)&&go(n,r)&&go(r,n)&&(t.push(n.i,e.i,r.i),_o(e),_o(e.next),e=i=r),e=e.next}while(e!==i);return Ts(e)}function $m(i,t,e,n,r,o){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&r0(a,l)){let c=yd(a,l);a=Ts(a,a.next),c=Ts(c,c.next),mo(a,t,e,n,r,o,0),mo(c,t,e,n,r,o,0);return}l=l.next}a=a.next}while(a!==i)}function Km(i,t,e,n){let r=[];for(let o=0,a=t.length;o<a;o++){let l=t[o]*n,c=o<a-1?t[o+1]*n:i.length,u=gd(i,l,c,n,!1);u===u.next&&(u.steiner=!0),r.push(s0(u))}r.sort(jm);for(let o=0;o<r.length;o++)e=Qm(r[o],e);return e}function jm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function Qm(i,t){let e=t0(i,t);if(!e)return t;let n=yd(e,i);return Ts(n,n.next),Ts(e,e.next)}function t0(i,t){let e=t,n=i.x,r=i.y,o=-1/0,a;if(gr(i,e))return e;do{if(gr(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let p=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=n&&p>o&&(o=p,a=e.x<e.next.x?e:e.next,p===n))return a}e=e.next}while(e!==t);if(!a)return null;let l=a,c=a.x,u=a.y,f=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&_d(r<u?n:o,r,c,u,r<u?o:n,r,e.x,e.y)){let p=Math.abs(r-e.y)/(n-e.x);go(e,i)&&(p<f||p===f&&(e.x>a.x||e.x===a.x&&e0(a,e)))&&(a=e,f=p)}e=e.next}while(e!==l);return a}function e0(i,t){return Oe(i.prev,i,t.prev)<0&&Oe(t.next,i,i.next)<0}function n0(i,t,e,n){let r=i;do r.z===0&&(r.z=Zc(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,i0(r)}function i0(i){let t,e=1;do{let n=i,r;i=null;let o=null;for(t=0;n;){t++;let a=n,l=0;for(let u=0;u<e&&(l++,a=a.nextZ,!!a);u++);let c=e;for(;l>0||c>0&&a;)l!==0&&(c===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,l--):(r=a,a=a.nextZ,c--),o?o.nextZ=r:i=r,r.prevZ=o,o=r;n=a}o.nextZ=null,e*=2}while(t>1);return i}function Zc(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function s0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function _d(i,t,e,n,r,o,a,l){return(r-a)*(t-l)>=(i-a)*(o-l)&&(i-a)*(n-l)>=(e-a)*(t-l)&&(e-a)*(o-l)>=(r-a)*(n-l)}function Wr(i,t,e,n,r,o,a,l){return!(i===a&&t===l)&&_d(i,t,e,n,r,o,a,l)}function r0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!o0(i,t)&&(go(i,t)&&go(t,i)&&a0(i,t)&&(Oe(i.prev,i,t.prev)||Oe(i,t.prev,t))||gr(i,t)&&Oe(i.prev,i,i.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function gr(i,t){return i.x===t.x&&i.y===t.y}function xd(i,t,e,n){let r=ba(Oe(i,t,e)),o=ba(Oe(i,t,n)),a=ba(Oe(e,n,i)),l=ba(Oe(e,n,t));return!!(r!==o&&a!==l||r===0&&Sa(i,e,t)||o===0&&Sa(i,n,t)||a===0&&Sa(e,i,n)||l===0&&Sa(e,t,n))}function Sa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ba(i){return i>0?1:i<0?-1:0}function o0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&xd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function go(i,t){return Oe(i.prev,i,i.next)<0?Oe(i,t,i.next)>=0&&Oe(i,i.prev,t)>=0:Oe(i,t,i.prev)<0||Oe(i,i.next,t)<0}function a0(i,t){let e=i,n=!1,r=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&r<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function yd(i,t){let e=Jc(i.i,i.x,i.y),n=Jc(t.i,t.x,t.y),r=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function xf(i,t,e,n){let r=Jc(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function _o(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Jc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function l0(i,t,e,n){let r=0;for(let o=t,a=e-n;o<e;o+=n)r+=(i[a]-i[o])*(i[o+1]+i[a+1]),a=o;return r}function yf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function vf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function h0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function u0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let r=i[e];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t}function Fs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];if(Mf(r))r.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(Mf(r[0])){let o=[];for(let a=0,l=r.length;a<l;a++)o[a]=r[a].clone();t[e][n]=o}else t[e][n]=r.slice();else t[e][n]=r}}return t}function hn(i){let t={};for(let e=0;e<i.length;e++){let n=Fs(i[e]);for(let r in n)t[r]=n[r]}return t}function Mf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function f0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ph(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}function tr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function wa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Md(i,t,e,n,r){let o=1-i;return o*o*o*t+3*o*o*i*e+3*o*i*i*n+i*i*i*r}function m0(i,t,e,n,r){let o=1-i;return 3*o*o*(e-t)+6*o*i*(n-e)+3*i*i*(r-n)}function g0(i,t,e,n,r){let o=(i-t)/(r-t);for(let a=0;a<8;a++){let l=Md(o,t,e,n,r)-i;if(Math.abs(l)<1e-10)break;let c=m0(o,t,e,n,r);if(Math.abs(c)<1e-10)break;o=Math.max(0,Math.min(1,o-l/c))}return o}function Sf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function bf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function Cf(i,t){return i.distance-t.distance}function th(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){let o=i.children;for(let a=0,l=o.length;a<l;a++)th(o[a],t,e,!0)}}function Nh(i,t,e,n){let r=T0(n);switch(e){case Mh:return i*t;case pl:return i*t/r.components*r.byteLength;case ml:return i*t/r.components*r.byteLength;case os:return i*t*2/r.components*r.byteLength;case gl:return i*t*2/r.components*r.byteLength;case Sh:return i*t*3/r.components*r.byteLength;case jn:return i*t*4/r.components*r.byteLength;case _l:return i*t*4/r.components*r.byteLength;case Co:case Io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Po:case Lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yl:case Ml:return Math.max(i,16)*Math.max(t,8)/4;case xl:case vl:return Math.max(i,8)*Math.max(t,8)/2;case Sl:case bl:case Tl:case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wl:case Do:case El:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Vl:case Hl:case Wl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Xl:case ql:return Math.ceil(i/4)*Math.ceil(t/4)*8;case No:case Yl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function T0(i){switch(i){case Sn:case _h:return{byteLength:1,components:1};case Mr:case xh:case Kn:return{byteLength:2,components:1};case fl:case dl:return{byteLength:2,components:4};case $n:case ul:case yn:return{byteLength:4,components:1};case yh:case vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var If,nh,Pf,Is,Lf,yr,ss,xn,Bn,Ps,vr,Ao,ih,sh,Df,Ls,Nf,Uf,Ff,Of,Bf,zf,kf,Gf,rh,oh,Vf,Hf,Wf,Xf,qf,Yf,Zf,Jf,$f,Ia,Pa,La,sr,Da,Na,Ua,Fa,ah,Kf,jf,yi,lh,ch,hh,uh,fh,dh,ph,mh,Oi,rs,Eo,Ro,Oa,ai,Ba,Be,hl,gh,gn,Qf,Ds,Sn,_h,xh,Mr,ul,$n,yn,Kn,fl,dl,Ns,yh,vh,Mh,Sh,jn,hi,vi,pl,ml,os,gl,_l,Co,Io,Po,Lo,xl,yl,vl,Ml,Sl,bl,wl,Tl,Al,Do,El,Rl,Cl,Il,Pl,Ll,Dl,Nl,Ul,Fl,Ol,Bl,zl,kl,Gl,Vl,Hl,Wl,Xl,ql,No,Yl,Jr,za,Ra,Wc,Xc,qc,Yc,td,Zl,ed,Bi,tn,$r,Kr,we,Ca,nd,id,sd,rd,bh,od,ad,wh,Th,ld,Sr,Ah,Un,rr,nm,qu,or,fd,ui,an,Yu,Xr,ar,zi,ct,fi,B,yc,Zu,ie,vc,Ju,$u,me,Hs,ka,vm,lr,Mm,Sc,_n,Re,Ga,cn,Qr,Va,Se,Ws,Xn,Sm,bm,qi,ta,En,Ku,ju,Di,cr,wm,Qu,Xs,Ei,ea,Br,Tm,Am,tf,ef,nf,sf,Em,qs,bc,wc,Tc,Mn,Jn,Rm,hr,md,qn,vs,ee,ln,$i,Yn,Ri,Ec,Ci,Ys,Zs,rf,Rc,Cc,Ic,Pc,Lc,Dc,to,Fn,Ii,Zn,na,Js,$s,Ks,Yi,Zi,Ms,zr,ia,sa,Ss,Cm,We,ra,Im,mn,ur,fr,re,Pm,kr,Uc,Ki,Lm,Nn,Fc,js,Rn,Gr,ri,oa,aa,Ge,Oc,Dm,Nm,Cn,Um,ji,Pi,Bc,la,ca,eo,di,of,bs,ha,af,ua,fa,da,lf,cf,hf,pa,ma,ga,zc,_a,uf,xa,nn,no,dr,Qs,ff,va,df,Om,Vr,Hr,io,ws,Bm,Ma,Qi,pf,Ha,so,pr,Ni,ro,oo,pi,ao,Wa,In,mr,Xa,mf,gf,kc,Gc,Vc,Ui,lo,qa,co,Ya,ho,uo,fo,Za,Ja,po,On,$c,ci,As,c0,xo,mi,Es,yo,Rs,ts,Ze,vo,vd,d0,p0,gi,$a,Fi,Ka,ja,es,Qa,tl,el,nl,Pn,ns,il,sl,rl,Mo,is,ol,al,Sd,ll,_r,Cs,Hc,wf,Tf,So,Ta,Aa,oi,bo,Ji,Af,Ef,vn,Kc,wo,_i,jc,xi,er,nr,xr,cl,Lh,_0,Dh,x0,y0,v0,M0,S0,b0,w0,Ea,Qc,Ue,rv,Rf,To,eh,Uh=Wn(()=>{If=0,nh=1,Pf=2,Is=1,Lf=2,yr=3,ss=0,xn=1,Bn=2,Ps=0,vr=1,Ao=2,ih=3,sh=4,Df=5,Ls=100,Nf=101,Uf=102,Ff=103,Of=104,Bf=200,zf=201,kf=202,Gf=203,rh=204,oh=205,Vf=206,Hf=207,Wf=208,Xf=209,qf=210,Yf=211,Zf=212,Jf=213,$f=214,Ia=0,Pa=1,La=2,sr=3,Da=4,Na=5,Ua=6,Fa=7,ah=0,Kf=1,jf=2,yi=0,lh=1,ch=2,hh=3,uh=4,fh=5,dh=6,ph=7,mh=300,Oi=301,rs=302,Eo=303,Ro=304,Oa=1e3,ai=1001,Ba=1002,Be=1003,hl=1004,gh=1005,gn=1006,Qf=1007,Ds=1008,Sn=1009,_h=1010,xh=1011,Mr=1012,ul=1013,$n=1014,yn=1015,Kn=1016,fl=1017,dl=1018,Ns=1020,yh=35902,vh=35899,Mh=1021,Sh=1022,jn=1023,hi=1026,vi=1027,pl=1028,ml=1029,os=1030,gl=1031,_l=1033,Co=33776,Io=33777,Po=33778,Lo=33779,xl=35840,yl=35841,vl=35842,Ml=35843,Sl=36196,bl=37492,wl=37496,Tl=37488,Al=37489,Do=37490,El=37491,Rl=37808,Cl=37809,Il=37810,Pl=37811,Ll=37812,Dl=37813,Nl=37814,Ul=37815,Fl=37816,Ol=37817,Bl=37818,zl=37819,kl=37820,Gl=37821,Vl=36492,Hl=36494,Wl=36495,Xl=36283,ql=36284,No=36285,Yl=36286,Jr=2300,za=2301,Ra=2302,Wc=2303,Xc=2400,qc=2401,Yc=2402,td=3200,Zl=0,ed=1,Bi="",tn="srgb",$r="srgb-linear",Kr="linear",we="srgb",Ca=7680,nd=519,id=512,sd=513,rd=514,bh=515,od=516,ad=517,wh=518,Th=519,ld=35044,Sr=35048,Ah="300 es",Un=2e3,rr=2001;nm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(nm.Float16Array=Float16Array);qu={},or=null;fd={[Ia]:Ia,[La]:Ua,[Da]:Da,[sr]:Na,[Pa]:Pa,[Ua]:La,[Fa]:Fa,[Na]:sr},ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let o=r.indexOf(e);o!==-1&&r.splice(o,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let o=0,a=r.length;o<a;o++)r[o].call(this,t);t.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yu=1234567,Xr=Math.PI/180,ar=180/Math.PI;zi={DEG2RAD:Xr,RAD2DEG:ar,generateUUID:Us,clamp:he,euclideanModulo:Rh,mapLinear:sm,inverseLerp:rm,lerp:qr,damp:om,pingpong:am,smoothstep:lm,smootherstep:cm,randInt:hm,randFloat:um,randFloatSpread:fm,seededRandom:dm,degToRad:pm,radToDeg:mm,isPowerOfTwo:gm,ceilPowerOfTwo:_m,floorPowerOfTwo:Uo,setQuaternionFromProperEuler:xm,normalize:pd,denormalize:dd},ct=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),o=this.x-t.x,a=this.y-t.y;return this.x=o*n-a*r+t.x,this.y=o*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fi=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,o,a,l){let c=n[r+0],u=n[r+1],f=n[r+2],p=n[r+3],h=o[a+0],d=o[a+1],m=o[a+2],x=o[a+3];if(p!==x||c!==h||u!==d||f!==m){let g=c*h+u*d+f*m+p*x;g<0&&(h=-h,d=-d,m=-m,x=-x,g=-g);let _=1-l;if(g<.9995){let M=Math.acos(g),b=Math.sin(M);_=Math.sin(_*M)/b,l=Math.sin(l*M)/b,c=c*_+h*l,u=u*_+d*l,f=f*_+m*l,p=p*_+x*l}else{c=c*_+h*l,u=u*_+d*l,f=f*_+m*l,p=p*_+x*l;let M=1/Math.sqrt(c*c+u*u+f*f+p*p);c*=M,u*=M,f*=M,p*=M}}t[e]=c,t[e+1]=u,t[e+2]=f,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,r,o,a){let l=n[r],c=n[r+1],u=n[r+2],f=n[r+3],p=o[a],h=o[a+1],d=o[a+2],m=o[a+3];return t[e]=l*m+f*p+c*d-u*h,t[e+1]=c*m+f*h+u*p-l*d,t[e+2]=u*m+f*d+l*h-c*p,t[e+3]=f*m-l*p-c*h-u*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,o=t._z,a=t._order,l=Math.cos,c=Math.sin,u=l(n/2),f=l(r/2),p=l(o/2),h=c(n/2),d=c(r/2),m=c(o/2);switch(a){case"XYZ":this._x=h*f*p+u*d*m,this._y=u*d*p-h*f*m,this._z=u*f*m+h*d*p,this._w=u*f*p-h*d*m;break;case"YXZ":this._x=h*f*p+u*d*m,this._y=u*d*p-h*f*m,this._z=u*f*m-h*d*p,this._w=u*f*p+h*d*m;break;case"ZXY":this._x=h*f*p-u*d*m,this._y=u*d*p+h*f*m,this._z=u*f*m+h*d*p,this._w=u*f*p-h*d*m;break;case"ZYX":this._x=h*f*p-u*d*m,this._y=u*d*p+h*f*m,this._z=u*f*m-h*d*p,this._w=u*f*p+h*d*m;break;case"YZX":this._x=h*f*p+u*d*m,this._y=u*d*p+h*f*m,this._z=u*f*m-h*d*p,this._w=u*f*p-h*d*m;break;case"XZY":this._x=h*f*p-u*d*m,this._y=u*d*p-h*f*m,this._z=u*f*m+h*d*p,this._w=u*f*p+h*d*m;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],o=e[8],a=e[1],l=e[5],c=e[9],u=e[2],f=e[6],p=e[10],h=n+l+p;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-c)*d,this._y=(o-u)*d,this._z=(a-r)*d}else if(n>l&&n>p){let d=2*Math.sqrt(1+n-l-p);this._w=(f-c)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(o+u)/d}else if(l>p){let d=2*Math.sqrt(1+l-n-p);this._w=(o-u)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(c+f)/d}else{let d=2*Math.sqrt(1+p-n-l);this._w=(a-r)/d,this._x=(o+u)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,o=t._z,a=t._w,l=e._x,c=e._y,u=e._z,f=e._w;return this._x=n*f+a*l+r*u-o*c,this._y=r*f+a*c+o*l-n*u,this._z=o*f+a*u+n*c-r*l,this._w=a*f-n*l-r*c-o*u,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,o=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,r=-r,o=-o,a=-a,l=-l);let c=1-e;if(l<.9995){let u=Math.acos(l),f=Math.sin(u);c=Math.sin(c*u)/f,e=Math.sin(e*u)/f,this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+o*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+o*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*r,this.y=o[1]*e+o[4]*n+o[7]*r,this.z=o[2]*e+o[5]*n+o[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,o=t.elements,a=1/(o[3]*e+o[7]*n+o[11]*r+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*r+o[12])*a,this.y=(o[1]*e+o[5]*n+o[9]*r+o[13])*a,this.z=(o[2]*e+o[6]*n+o[10]*r+o[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,o=t.x,a=t.y,l=t.z,c=t.w,u=2*(a*r-l*n),f=2*(l*e-o*r),p=2*(o*n-a*e);return this.x=e+c*u+a*p-l*f,this.y=n+c*f+l*u-o*p,this.z=r+c*p+o*f-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r,this.y=o[1]*e+o[5]*n+o[9]*r,this.z=o[2]*e+o[6]*n+o[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,o=t.z,a=e.x,l=e.y,c=e.z;return this.x=r*c-o*l,this.y=o*a-n*c,this.z=n*l-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return yc.copy(this).projectOnVector(t),this.sub(yc)}reflect(t){return this.sub(yc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yc=new B,Zu=new fi,ie=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,r,o,a,l,c,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,o,a,l,c,u)}set(t,e,n,r,o,a,l,c,u){let f=this.elements;return f[0]=t,f[1]=r,f[2]=l,f[3]=e,f[4]=o,f[5]=c,f[6]=n,f[7]=a,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,o=this.elements,a=n[0],l=n[3],c=n[6],u=n[1],f=n[4],p=n[7],h=n[2],d=n[5],m=n[8],x=r[0],g=r[3],_=r[6],M=r[1],b=r[4],S=r[7],w=r[2],T=r[5],y=r[8];return o[0]=a*x+l*M+c*w,o[3]=a*g+l*b+c*T,o[6]=a*_+l*S+c*y,o[1]=u*x+f*M+p*w,o[4]=u*g+f*b+p*T,o[7]=u*_+f*S+p*y,o[2]=h*x+d*M+m*w,o[5]=h*g+d*b+m*T,o[8]=h*_+d*S+m*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],o=t[3],a=t[4],l=t[5],c=t[6],u=t[7],f=t[8];return e*a*f-e*l*u-n*o*f+n*l*c+r*o*u-r*a*c}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],o=t[3],a=t[4],l=t[5],c=t[6],u=t[7],f=t[8],p=f*a-l*u,h=l*c-f*o,d=u*o-a*c,m=e*p+n*h+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=p*x,t[1]=(r*u-f*n)*x,t[2]=(l*n-r*a)*x,t[3]=h*x,t[4]=(f*e-r*c)*x,t[5]=(r*o-l*e)*x,t[6]=d*x,t[7]=(n*c-u*e)*x,t[8]=(a*e-n*o)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,o,a,l){let c=Math.cos(o),u=Math.sin(o);return this.set(n*c,n*u,-n*(c*a+u*l)+a+t,-r*u,r*c,-r*(-u*a+c*l)+l+e,0,0,1),this}scale(t,e){return li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vc.makeScale(t,e)),this}rotate(t){return li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vc.makeRotation(-t)),this}translate(t,e){return li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},vc=new ie,Ju=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$u=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);me=ym();ka=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Hs===void 0&&(Hs=jr("canvas")),Hs.width=t.width,Hs.height=t.height;let r=Hs.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Hs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=jr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),o=r.data;for(let a=0;a<o.length;a++)o[a]=Li(o[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Li(e[n]/255)*255):e[n]=Li(e[n]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vm=0,lr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Us(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let a=0,l=r.length;a<l;a++)r[a].isDataTexture?o.push(Mc(r[a].image)):o.push(Mc(r[a]))}else o=Mc(r);n.url=o}return e||(t.images[this.uuid]=n),n}};Mm=0,Sc=new B,_n=class i extends ui{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ai,r=ai,o=gn,a=Ds,l=jn,c=Sn,u=i.DEFAULT_ANISOTROPY,f=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Us(),this.name="",this.source=new lr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=o,this.minFilter=a,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=c,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sc).x}get height(){return this.source.getSize(Sc).y}get depth(){return this.source.getSize(Sc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Oa:t.x=t.x-Math.floor(t.x);break;case ai:t.x=t.x<0?0:1;break;case Ba:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Oa:t.y=t.y-Math.floor(t.y);break;case ai:t.y=t.y<0?0:1;break;case Ba:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=mh;_n.DEFAULT_ANISOTROPY=1;Re=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,o=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*o,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*o,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*o,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=he(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,r,o,c=t.elements,u=c[0],f=c[4],p=c[8],h=c[1],d=c[5],m=c[9],x=c[2],g=c[6],_=c[10];if(Math.abs(f-h)<.01&&Math.abs(p-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+h)<.1&&Math.abs(p+x)<.1&&Math.abs(m+g)<.1&&Math.abs(u+d+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(u+1)/2,S=(d+1)/2,w=(_+1)/2,T=(f+h)/4,y=(p+x)/4,v=(m+g)/4;return b>S&&b>w?b<.01?(n=0,r=.707106781,o=.707106781):(n=Math.sqrt(b),r=T/n,o=y/n):S>w?S<.01?(n=.707106781,r=0,o=.707106781):(r=Math.sqrt(S),n=T/r,o=v/r):w<.01?(n=.707106781,r=.707106781,o=0):(o=Math.sqrt(w),n=y/o,r=v/o),this.set(n,r,o,e),this}let M=Math.sqrt((g-m)*(g-m)+(p-x)*(p-x)+(h-f)*(h-f));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(p-x)/M,this.z=(h-f)/M,this.w=Math.acos((u+d+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ga=class extends ui{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e),this.textures=[];let r=n.count;for(let o=0;o<r;o++)this.textures[o]=new _n({width:t,height:e,depth:n.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let o=0,a=this.textures.length;o<a;o++){let l=this.textures[o],c=l.images?l.images[0]:l.image;c.width=t,c.height=e,c.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=t,r.image.height=e,r.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new lr(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends Ga{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qr=class extends _n{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Be,this.minFilter=Be,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Va=class extends _n{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Be,this.minFilter=Be,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Se=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,r,o,a,l,c,u,f,p,h,d,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,o,a,l,c,u,f,p,h,d,m,x,g)}set(t,e,n,r,o,a,l,c,u,f,p,h,d,m,x,g){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=r,_[1]=o,_[5]=a,_[9]=l,_[13]=c,_[2]=u,_[6]=f,_[10]=p,_[14]=h,_[3]=d,_[7]=m,_[11]=x,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,r=1/Ws.setFromMatrixColumn(t,0).length(),o=1/Ws.setFromMatrixColumn(t,1).length(),a=1/Ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,o=t.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(r),u=Math.sin(r),f=Math.cos(o),p=Math.sin(o);if(t.order==="XYZ"){let h=a*f,d=a*p,m=l*f,x=l*p;e[0]=c*f,e[4]=-c*p,e[8]=u,e[1]=d+m*u,e[5]=h-x*u,e[9]=-l*c,e[2]=x-h*u,e[6]=m+d*u,e[10]=a*c}else if(t.order==="YXZ"){let h=c*f,d=c*p,m=u*f,x=u*p;e[0]=h+x*l,e[4]=m*l-d,e[8]=a*u,e[1]=a*p,e[5]=a*f,e[9]=-l,e[2]=d*l-m,e[6]=x+h*l,e[10]=a*c}else if(t.order==="ZXY"){let h=c*f,d=c*p,m=u*f,x=u*p;e[0]=h-x*l,e[4]=-a*p,e[8]=m+d*l,e[1]=d+m*l,e[5]=a*f,e[9]=x-h*l,e[2]=-a*u,e[6]=l,e[10]=a*c}else if(t.order==="ZYX"){let h=a*f,d=a*p,m=l*f,x=l*p;e[0]=c*f,e[4]=m*u-d,e[8]=h*u+x,e[1]=c*p,e[5]=x*u+h,e[9]=d*u-m,e[2]=-u,e[6]=l*c,e[10]=a*c}else if(t.order==="YZX"){let h=a*c,d=a*u,m=l*c,x=l*u;e[0]=c*f,e[4]=x-h*p,e[8]=m*p+d,e[1]=p,e[5]=a*f,e[9]=-l*f,e[2]=-u*f,e[6]=d*p+m,e[10]=h-x*p}else if(t.order==="XZY"){let h=a*c,d=a*u,m=l*c,x=l*u;e[0]=c*f,e[4]=-p,e[8]=u*f,e[1]=h*p+x,e[5]=a*f,e[9]=d*p-m,e[2]=m*p-d,e[6]=l*f,e[10]=x*p+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sm,t,bm)}lookAt(t,e,n){let r=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),qi.crossVectors(n,En),qi.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),qi.crossVectors(n,En)),qi.normalize(),ta.crossVectors(En,qi),r[0]=qi.x,r[4]=ta.x,r[8]=En.x,r[1]=qi.y,r[5]=ta.y,r[9]=En.y,r[2]=qi.z,r[6]=ta.z,r[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,o=this.elements,a=n[0],l=n[4],c=n[8],u=n[12],f=n[1],p=n[5],h=n[9],d=n[13],m=n[2],x=n[6],g=n[10],_=n[14],M=n[3],b=n[7],S=n[11],w=n[15],T=r[0],y=r[4],v=r[8],C=r[12],A=r[1],I=r[5],U=r[9],L=r[13],D=r[2],N=r[6],k=r[10],G=r[14],Z=r[3],X=r[7],Q=r[11],ut=r[15];return o[0]=a*T+l*A+c*D+u*Z,o[4]=a*y+l*I+c*N+u*X,o[8]=a*v+l*U+c*k+u*Q,o[12]=a*C+l*L+c*G+u*ut,o[1]=f*T+p*A+h*D+d*Z,o[5]=f*y+p*I+h*N+d*X,o[9]=f*v+p*U+h*k+d*Q,o[13]=f*C+p*L+h*G+d*ut,o[2]=m*T+x*A+g*D+_*Z,o[6]=m*y+x*I+g*N+_*X,o[10]=m*v+x*U+g*k+_*Q,o[14]=m*C+x*L+g*G+_*ut,o[3]=M*T+b*A+S*D+w*Z,o[7]=M*y+b*I+S*N+w*X,o[11]=M*v+b*U+S*k+w*Q,o[15]=M*C+b*L+S*G+w*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],o=t[12],a=t[1],l=t[5],c=t[9],u=t[13],f=t[2],p=t[6],h=t[10],d=t[14],m=t[3],x=t[7],g=t[11],_=t[15],M=c*d-u*h,b=l*d-u*p,S=l*h-c*p,w=a*d-u*f,T=a*h-c*f,y=a*p-l*f;return e*(x*M-g*b+_*S)-n*(m*M-g*w+_*T)+r*(m*b-x*w+_*y)-o*(m*S-x*T+g*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10];return e*(a*f-l*u)-n*(o*f-l*c)+r*(o*u-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],o=t[3],a=t[4],l=t[5],c=t[6],u=t[7],f=t[8],p=t[9],h=t[10],d=t[11],m=t[12],x=t[13],g=t[14],_=t[15],M=e*l-n*a,b=e*c-r*a,S=e*u-o*a,w=n*c-r*l,T=n*u-o*l,y=r*u-o*c,v=f*x-p*m,C=f*g-h*m,A=f*_-d*m,I=p*g-h*x,U=p*_-d*x,L=h*_-d*g,D=M*L-b*U+S*I+w*A-T*C+y*v;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/D;return t[0]=(l*L-c*U+u*I)*N,t[1]=(r*U-n*L-o*I)*N,t[2]=(x*y-g*T+_*w)*N,t[3]=(h*T-p*y-d*w)*N,t[4]=(c*A-a*L-u*C)*N,t[5]=(e*L-r*A+o*C)*N,t[6]=(g*S-m*y-_*b)*N,t[7]=(f*y-h*S+d*b)*N,t[8]=(a*U-l*A+u*v)*N,t[9]=(n*A-e*U-o*v)*N,t[10]=(m*T-x*S+_*M)*N,t[11]=(p*S-f*T-d*M)*N,t[12]=(l*C-a*I-c*v)*N,t[13]=(e*I-n*C+r*v)*N,t[14]=(x*b-m*w-g*M)*N,t[15]=(f*w-p*b+h*M)*N,this}scale(t){let e=this.elements,n=t.x,r=t.y,o=t.z;return e[0]*=n,e[4]*=r,e[8]*=o,e[1]*=n,e[5]*=r,e[9]*=o,e[2]*=n,e[6]*=r,e[10]*=o,e[3]*=n,e[7]*=r,e[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),o=1-n,a=t.x,l=t.y,c=t.z,u=o*a,f=o*l;return this.set(u*a+n,u*l-r*c,u*c+r*l,0,u*l+r*c,f*l+n,f*c-r*a,0,u*c-r*l,f*c+r*a,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,o,a){return this.set(1,n,o,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,o=e._x,a=e._y,l=e._z,c=e._w,u=o+o,f=a+a,p=l+l,h=o*u,d=o*f,m=o*p,x=a*f,g=a*p,_=l*p,M=c*u,b=c*f,S=c*p,w=n.x,T=n.y,y=n.z;return r[0]=(1-(x+_))*w,r[1]=(d+S)*w,r[2]=(m-b)*w,r[3]=0,r[4]=(d-S)*T,r[5]=(1-(h+_))*T,r[6]=(g+M)*T,r[7]=0,r[8]=(m+b)*y,r[9]=(g-M)*y,r[10]=(1-(h+x))*y,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let o=this.determinantAffine();if(o===0)return n.set(1,1,1),e.identity(),this;let a=Ws.set(r[0],r[1],r[2]).length(),l=Ws.set(r[4],r[5],r[6]).length(),c=Ws.set(r[8],r[9],r[10]).length();o<0&&(a=-a),Xn.copy(this);let u=1/a,f=1/l,p=1/c;return Xn.elements[0]*=u,Xn.elements[1]*=u,Xn.elements[2]*=u,Xn.elements[4]*=f,Xn.elements[5]*=f,Xn.elements[6]*=f,Xn.elements[8]*=p,Xn.elements[9]*=p,Xn.elements[10]*=p,e.setFromRotationMatrix(Xn),n.x=a,n.y=l,n.z=c,this}makePerspective(t,e,n,r,o,a,l=Un,c=!1){let u=this.elements,f=2*o/(e-t),p=2*o/(n-r),h=(e+t)/(e-t),d=(n+r)/(n-r),m,x;if(c)m=o/(a-o),x=a*o/(a-o);else if(l===Un)m=-(a+o)/(a-o),x=-2*a*o/(a-o);else if(l===rr)m=-a/(a-o),x=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=f,u[4]=0,u[8]=h,u[12]=0,u[1]=0,u[5]=p,u[9]=d,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=x,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,r,o,a,l=Un,c=!1){let u=this.elements,f=2/(e-t),p=2/(n-r),h=-(e+t)/(e-t),d=-(n+r)/(n-r),m,x;if(c)m=1/(a-o),x=a/(a-o);else if(l===Un)m=-2/(a-o),x=-(a+o)/(a-o);else if(l===rr)m=-1/(a-o),x=-o/(a-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=f,u[4]=0,u[8]=0,u[12]=h,u[1]=0,u[5]=p,u[9]=0,u[13]=d,u[2]=0,u[6]=0,u[10]=m,u[14]=x,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ws=new B,Xn=new Se,Sm=new B(0,0,0),bm=new B(1,1,1),qi=new B,ta=new B,En=new B,Ku=new Se,ju=new fi,Di=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,o=r[0],a=r[4],l=r[8],c=r[1],u=r[5],f=r[9],p=r[2],h=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-he(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-p,o),this._z=0);break;case"ZXY":this._x=Math.asin(he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-he(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(he(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-p,o)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(l,o)):(this._x=Math.atan2(-f,d),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ku.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ku,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ju.setFromEuler(this),this.setFromQuaternion(ju,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Di.DEFAULT_ORDER="XYZ";cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},wm=0,Qu=new B,Xs=new fi,Ei=new Se,ea=new B,Br=new B,Tm=new B,Am=new fi,tf=new B(1,0,0),ef=new B(0,1,0),nf=new B(0,0,1),sf={type:"added"},Em={type:"removed"},qs={type:"childadded",child:null},bc={type:"childremoved",child:null},wc=!0,Tc=!0,Mn=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=Us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new Di,n=new fi,r=new B(1,1,1);function o(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Se},normalMatrix:{value:new ie}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=wc,this.matrixWorldAutoUpdate=Tc,this.matrixWorldNeedsUpdate=!1,this.layers=new cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.premultiply(Xs),this}rotateX(t){return this.rotateOnAxis(tf,t)}rotateY(t){return this.rotateOnAxis(ef,t)}rotateZ(t){return this.rotateOnAxis(nf,t)}translateOnAxis(t,e){return Qu.copy(t).applyQuaternion(this.quaternion),this.position.add(Qu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tf,t)}translateY(t){return this.translateOnAxis(ef,t)}translateZ(t){return this.translateOnAxis(nf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ea.copy(t):ea.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Br,ea,this.up):Ei.lookAt(ea,Br,this.up),this.quaternion.setFromRotationMatrix(Ei),r&&(Ei.extractRotation(r.matrixWorld),Xs.setFromRotationMatrix(Ei),this.quaternion.premultiply(Xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sf),qs.child=t,this.dispatchEvent(qs),qs.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Em),bc.child=t,this.dispatchEvent(bc),bc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sf),qs.child=t,this.dispatchEvent(qs),qs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,t,Tm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,Am,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*n-o[8]*r,o[13]+=n-o[1]*e-o[5]*n-o[9]*r,o[14]+=r-o[2]*e-o[6]*n-o[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let o=this.children;for(let a=0,l=o.length;a<l;a++)o[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let u=0,f=c.length;u<f;u++){let p=c[u];o(t.shapes,p)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,u=this.material.length;c<u;c++)l.push(o(t.materials,this.material[c]));r.material=l}else r.material=o(t.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];r.animations.push(o(t.animations,c))}}if(e){let l=a(t.geometries),c=a(t.materials),u=a(t.textures),f=a(t.images),p=a(t.shapes),h=a(t.skeletons),d=a(t.animations),m=a(t.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),f.length>0&&(n.images=f),p.length>0&&(n.shapes=p),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=r,n;function a(l){let c=[];for(let u in l){let f=l[u];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tc=t}};Mn.DEFAULT_UP=new B(0,1,0);Jn=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rm={type:"move"},hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,o=null,a=null,l=this._targetRay,c=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),_=this._getHandJoint(u,x);g!==null&&(_.matrix.fromArray(g.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=g.radius),_.visible=g!==null}let f=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],h=f.position.distanceTo(p.position),d=.02,m=.005;u.inputState.pinching&&h>d+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&h<=d-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&o!==null&&(r=o),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Rm)))}return l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Jn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},vs={h:0,s:0,l:0};ee=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=me.workingColorSpace){if(t=Rh(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{let o=n<=.5?n*(1+e):n+e-n*e,a=2*n-o;this.r=Ac(a,o,t+1/3),this.g=Ac(a,o,t),this.b=Ac(a,o,t-1/3)}return me.colorSpaceToWorking(this,r),this}setStyle(t,e=tn){function n(o){o!==void 0&&parseFloat(o)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,a=r[1],l=r[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,e);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=r[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(o,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){let n=md[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}copyLinearToSRGB(t){return this.r=ir(t.r),this.g=ir(t.g),this.b=ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return me.workingToColorSpace(ln.copy(this),t),Math.round(he(ln.r*255,0,255))*65536+Math.round(he(ln.g*255,0,255))*256+Math.round(he(ln.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(ln.copy(this),e);let n=ln.r,r=ln.g,o=ln.b,a=Math.max(n,r,o),l=Math.min(n,r,o),c,u,f=(l+a)/2;if(l===a)c=0,u=0;else{let p=a-l;switch(u=f<=.5?p/(a+l):p/(2-a-l),a){case n:c=(r-o)/p+(r<o?6:0);break;case r:c=(o-n)/p+2;break;case o:c=(n-r)/p+4;break}c/=6}return t.h=c,t.s=u,t.l=f,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=tn){me.workingToColorSpace(ln.copy(this),t);let e=ln.r,n=ln.g,r=ln.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(qn),this.setHSL(qn.h+t,qn.s+e,qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qn),t.getHSL(vs),qn.s===0&&(qn.h=vs.h),vs.s===0&&(vs.h=qn.h);let n=qr(qn.h,vs.h,e),r=qr(qn.s,vs.s,e),o=qr(qn.l,vs.l,e);return this.setHSL(n,r,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*r,this.g=o[1]*e+o[4]*n+o[7]*r,this.b=o[2]*e+o[5]*n+o[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new ee;ee.NAMES=md;$i=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Yn=new B,Ri=new B,Ec=new B,Ci=new B,Ys=new B,Zs=new B,rf=new B,Rc=new B,Cc=new B,Ic=new B,Pc=new Re,Lc=new Re,Dc=new Re,to=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Yn.subVectors(t,e),r.cross(Yn);let o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(t,e,n,r,o){Yn.subVectors(r,e),Ri.subVectors(n,e),Ec.subVectors(t,e);let a=Yn.dot(Yn),l=Yn.dot(Ri),c=Yn.dot(Ec),u=Ri.dot(Ri),f=Ri.dot(Ec),p=a*u-l*l;if(p===0)return o.set(0,0,0),null;let h=1/p,d=(u*c-l*f)*h,m=(a*f-l*c)*h;return o.set(1-d-m,m,d)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(t,e,n,r,o,a,l,c){return this.getBarycoord(t,e,n,r,Ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Ci.x),c.addScaledVector(a,Ci.y),c.addScaledVector(l,Ci.z),c)}static getInterpolatedAttribute(t,e,n,r,o,a){return Pc.setScalar(0),Lc.setScalar(0),Dc.setScalar(0),Pc.fromBufferAttribute(t,e),Lc.fromBufferAttribute(t,n),Dc.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Pc,o.x),a.addScaledVector(Lc,o.y),a.addScaledVector(Dc,o.z),a}static isFrontFacing(t,e,n,r){return Yn.subVectors(n,e),Ri.subVectors(t,e),Yn.cross(Ri).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yn.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),Yn.cross(Ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,o){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,o)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,o=this.c,a,l;Ys.subVectors(r,n),Zs.subVectors(o,n),Rc.subVectors(t,n);let c=Ys.dot(Rc),u=Zs.dot(Rc);if(c<=0&&u<=0)return e.copy(n);Cc.subVectors(t,r);let f=Ys.dot(Cc),p=Zs.dot(Cc);if(f>=0&&p<=f)return e.copy(r);let h=c*p-f*u;if(h<=0&&c>=0&&f<=0&&c-f>0)return a=c/(c-f),e.copy(n).addScaledVector(Ys,a);Ic.subVectors(t,o);let d=Ys.dot(Ic),m=Zs.dot(Ic);if(m>=0&&d<=m)return e.copy(o);let x=d*u-c*m;if(x<=0&&u>=0&&m<=0)return l=u/(u-m),e.copy(n).addScaledVector(Zs,l);let g=f*m-d*p;if(g<=0&&p-f>=0&&d-m>=0)return rf.subVectors(o,r),l=(p-f)/(p-f+(d-m)),e.copy(r).addScaledVector(rf,l);let _=1/(g+x+h);return a=x*_,l=h*_,e.copy(n).addScaledVector(Ys,a).addScaledVector(Zs,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fn=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=o.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Zn):Zn.fromBufferAttribute(o,a),Zn.applyMatrix4(t.matrixWorld),this.expandByPoint(Zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),na.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),na.copy(n.boundingBox)),na.applyMatrix4(t.matrixWorld),this.union(na)}let r=t.children;for(let o=0,a=r.length;o<a;o++)this.expandByObject(r[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Zn),Zn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(zr),ia.subVectors(this.max,zr),Js.subVectors(t.a,zr),$s.subVectors(t.b,zr),Ks.subVectors(t.c,zr),!Nc(Cm,Js,$s,Ks,ia)))return!1;Yi.subVectors($s,Js),Zi.subVectors(Ks,$s),Ms.subVectors(Js,Ks);let e=[0,-Yi.z,Yi.y,0,-Zi.z,Zi.y,0,-Ms.z,Ms.y,Yi.z,0,-Yi.x,Zi.z,0,-Zi.x,Ms.z,0,-Ms.x,-Yi.y,Yi.x,0,-Zi.y,Zi.x,0,-Ms.y,Ms.x,0];return Nc(e,Js,$s,Ks,ia)?(sa.crossVectors(Yi,Zi),e=[sa.x,sa.y,sa.z],Nc(e,Js,$s,Ks,ia)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ii=[new B,new B,new B,new B,new B,new B,new B,new B],Zn=new B,na=new Fn,Js=new B,$s=new B,Ks=new B,Yi=new B,Zi=new B,Ms=new B,zr=new B,ia=new B,sa=new B,Ss=new B,Cm=[1,0,0,0,1,0,0,0,1];We=new B,ra=new ct,Im=0,mn=class extends ui{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Im++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ld,this.updateRanges=[],this.gpuType=yn,this.version=0,this._normalizationScale=t!==void 0?Ch(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ra.fromBufferAttribute(this,e),ra.applyMatrix3(t),this.setXY(e,ra.x,ra.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,o){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),o=this._normalize(o)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):dd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):pd(t,this.array)}},ur=class extends mn{constructor(t,e,n){super(new Uint16Array(t),e,n)}},fr=class extends mn{constructor(t,e,n){super(new Uint32Array(t),e,n)}},re=class extends mn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Pm=new Fn,kr=new B,Uc=new B,Ki=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Pm.setFromPoints(t).getCenter(n);let r=0;for(let o=0,a=t.length;o<a;o++)r=Math.max(r,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;kr.subVectors(t,this.center);let e=kr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(kr,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Uc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(kr.copy(t.center).add(Uc)),this.expandByPoint(kr.copy(t.center).sub(Uc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Lm=0,Nn=new Se,Fc=new Mn,js=new B,Rn=new Fn,Gr=new Fn,ri=new B,oa=new B,aa=new B,Ge=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=Us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(em(t)?fr:ur)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let o=new ie().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,n){return Nn.makeTranslation(t,e,n),this.applyMatrix4(Nn),this}scale(t,e,n){return Nn.makeScale(t,e,n),this.applyMatrix4(Nn),this}lookAt(t){return Fc.lookAt(t),Fc.updateMatrix(),this.applyMatrix4(Fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,o=t.length;r<o;r++){let a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new re(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let o=t[r];e.setXYZ(r,o.x,o.y,o.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let o=e[n];Rn.setFromBufferAttribute(o),this.morphTargetsRelative?(oa.addVectors(this.boundingBox.min,Rn.min),aa.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(oa),this.boundingBox.expandByPoint(aa)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let o=0,a=e.length;o<a;o++){let l=e[o];Gr.setFromBufferAttribute(l),this.morphTargetsRelative?(oa.addVectors(Rn.min,Gr.min),aa.addVectors(Rn.max,Gr.max),Rn.expandByPoint(oa),Rn.expandByPoint(aa)):(Rn.expandByPoint(Gr.min),Rn.expandByPoint(Gr.max))}Rn.getCenter(n);let r=0;for(let o=0,a=t.count;o<a;o++)ri.fromBufferAttribute(t,o),r=Math.max(r,n.distanceToSquared(ri));if(e)for(let o=0,a=e.length;o<a;o++){let l=e[o],c=this.morphTargetsRelative;for(let u=0,f=l.count;u<f;u++)ri.fromBufferAttribute(l,u),c&&(js.fromBufferAttribute(t,u),ri.add(js)),r=Math.max(r,n.distanceToSquared(ri))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,o=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new mn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],c=[],u=new Uint8Array(n.count);for(let C=0;C<n.count;C++)l[C]=new B,c[C]=new B;let f=new B,p=new B,h=new B,d=new ct,m=new ct,x=new ct,g=new B,_=new B;function M(C,A,I){u[C]=u[A]=u[I]=1,f.fromBufferAttribute(n,C),p.fromBufferAttribute(n,A),h.fromBufferAttribute(n,I),d.fromBufferAttribute(o,C),m.fromBufferAttribute(o,A),x.fromBufferAttribute(o,I),p.sub(f),h.sub(f),m.sub(d),x.sub(d);let U=1/(m.x*x.y-x.x*m.y);isFinite(U)&&(g.copy(p).multiplyScalar(x.y).addScaledVector(h,-m.y).multiplyScalar(U),_.copy(h).multiplyScalar(m.x).addScaledVector(p,-x.x).multiplyScalar(U),l[C].add(g),l[A].add(g),l[I].add(g),c[C].add(_),c[A].add(_),c[I].add(_))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let C=0,A=b.length;C<A;++C){let I=b[C],U=I.start,L=I.count;for(let D=U,N=Math.min(t.count,U+L);D<N;D+=3)M(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let S=new B,w=new B,T=new B,y=new B;function v(C){T.fromBufferAttribute(r,C),y.copy(T);let A=l[C];S.copy(A),S.sub(T.multiplyScalar(T.dot(A))).normalize(),S.lengthSq()===0&&(Math.abs(y.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(y,S).normalize()),w.crossVectors(y,A);let U=w.dot(c[C])<0?-1:1;a.setXYZW(C,S.x,S.y,S.z,U)}for(let C=0,A=n.count;C<A;++C)u[C]&&v(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new mn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let r=new B,o=new B,a=new B,l=new B,c=new B,u=new B,f=new B,p=new B;if(t)for(let h=0,d=t.count;h<d;h+=3){let m=t.getX(h+0),x=t.getX(h+1),g=t.getX(h+2);r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),f.subVectors(a,o),p.subVectors(r,o),f.cross(p),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),u.fromBufferAttribute(n,g),l.add(f),c.add(f),u.add(f),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,u.x,u.y,u.z)}else for(let h=0,d=e.count;h<d;h+=3)r.fromBufferAttribute(e,h+0),o.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),f.subVectors(a,o),p.subVectors(r,o),f.cross(p),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ri.fromBufferAttribute(t,e),ri.normalize(),t.setXYZ(e,ri.x,ri.y,ri.z)}toNonIndexed(){function t(l,c){let u=l.array,f=l.itemSize,p=l.normalized,h=new u.constructor(c.length*f),d=0,m=0;for(let x=0,g=c.length;x<g;x++){l.isInterleavedBufferAttribute?d=c[x]*l.data.stride+l.offset:d=c[x]*f;for(let _=0;_<f;_++)h[m++]=u[d++]}return new mn(h,f,p)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let l in r){let c=r[l],u=t(c,n);e.setAttribute(l,u)}let o=this.morphAttributes;for(let l in o){let c=[],u=o[l];for(let f=0,p=u.length;f<p;f++){let h=u[f],d=t(h,n);c.push(d)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let u=a[l];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let u in c)c[u]!==void 0&&(t[u]=c[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let u=n[c];t.data.attributes[c]=u.toJSON(t.data)}let r={},o=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],f=[];for(let p=0,h=u.length;p<h;p++){let d=u[p];f.push(d.toJSON(t.data))}f.length>0&&(r[c]=f,o=!0)}o&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let u in r){let f=r[u];this.setAttribute(u,f.clone(e))}let o=t.morphAttributes;for(let u in o){let f=[],p=o[u];for(let h=0,d=p.length;h<d;h++)f.push(p[h].clone(e));this.morphAttributes[u]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let u=0,f=a.length;u<f;u++){let p=a[u];this.addGroup(p.start,p.count,p.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oc=new B,Dm=new B,Nm=new ie,Cn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=Oc.subVectors(n,e).cross(Dm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let r=t.delta(Oc),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/o;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(r,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Nm.getNormalMatrix(t),r=this.coplanarPoint(Oc).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Um=0,ji=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Us(),this.name="",this.type="Material",this.blending=vr,this.side=ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rh,this.blendDst=oh,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ca,this.stencilZFail=Ca,this.stencilZPass=Ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(o){let a=[];for(let l in o){let c=o[l];delete c.metadata,a.push(c)}return a}if(e){let o=r(t.textures),a=r(t.images);o.length>0&&(n.textures=o),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ee().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Cn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ct().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let o=0;o!==r;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Pi=new B,Bc=new B,la=new B,ca=new B,eo=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Bc.copy(t).add(e).multiplyScalar(.5),la.copy(e).sub(t).normalize(),ca.copy(this.origin).sub(Bc);let o=t.distanceTo(e)*.5,a=-this.direction.dot(la),l=ca.dot(this.direction),c=-ca.dot(la),u=ca.lengthSq(),f=Math.abs(1-a*a),p,h,d,m;if(f>0)if(p=a*c-l,h=a*l-c,m=o*f,p>=0)if(h>=-m)if(h<=m){let x=1/f;p*=x,h*=x,d=p*(p+a*h+2*l)+h*(a*p+h+2*c)+u}else h=o,p=Math.max(0,-(a*h+l)),d=-p*p+h*(h+2*c)+u;else h=-o,p=Math.max(0,-(a*h+l)),d=-p*p+h*(h+2*c)+u;else h<=-m?(p=Math.max(0,-(-a*o+l)),h=p>0?-o:Math.min(Math.max(-o,-c),o),d=-p*p+h*(h+2*c)+u):h<=m?(p=0,h=Math.min(Math.max(-o,-c),o),d=h*(h+2*c)+u):(p=Math.max(0,-(a*o+l)),h=p>0?o:Math.min(Math.max(-o,-c),o),d=-p*p+h*(h+2*c)+u);else h=a>0?-o:o,p=Math.max(0,-(a*h+l)),d=-p*p+h*(h+2*c)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(Bc).addScaledVector(la,h),d}intersectSphere(t,e){if(t.radius<0)return null;Pi.subVectors(t.center,this.origin);let n=Pi.dot(this.direction),r=Pi.dot(Pi)-n*n,o=t.radius*t.radius;if(r>o)return null;let a=Math.sqrt(o-r),l=n-a,c=n+a;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,o,a,l,c,u=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,h=this.origin;return u>=0?(n=(t.min.x-h.x)*u,r=(t.max.x-h.x)*u):(n=(t.max.x-h.x)*u,r=(t.min.x-h.x)*u),f>=0?(o=(t.min.y-h.y)*f,a=(t.max.y-h.y)*f):(o=(t.max.y-h.y)*f,a=(t.min.y-h.y)*f),n>a||o>r||((o>n||isNaN(n))&&(n=o),(a<r||isNaN(r))&&(r=a),p>=0?(l=(t.min.z-h.z)*p,c=(t.max.z-h.z)*p):(l=(t.max.z-h.z)*p,c=(t.min.z-h.z)*p),n>c||l>r)||((l>n||n!==n)&&(n=l),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,n,r,o){let a=this.origin,l=this.direction,c=l.x,u=l.y,f=l.z,p=t.x-a.x,h=t.y-a.y,d=t.z-a.z,m=e.x-a.x,x=e.y-a.y,g=e.z-a.z,_=n.x-a.x,M=n.y-a.y,b=n.z-a.z,S=Math.abs(c),w=Math.abs(u),T=Math.abs(f),y,v,C,A,I,U,L,D,N,k,G,Z;if(S>=w&&S>=T?(C=c,U=p,N=m,Z=_,c>=0?(y=u,v=f,A=h,I=d,L=x,D=g,k=M,G=b):(y=f,v=u,A=d,I=h,L=g,D=x,k=b,G=M)):w>=T?(C=u,U=h,N=x,Z=M,u>=0?(y=f,v=c,A=d,I=p,L=g,D=m,k=b,G=_):(y=c,v=f,A=p,I=d,L=m,D=g,k=_,G=b)):(C=f,U=d,N=g,Z=b,f>=0?(y=c,v=u,A=p,I=h,L=m,D=x,k=_,G=M):(y=u,v=c,A=h,I=p,L=x,D=m,k=M,G=_)),C===0)return null;let X=y/C,Q=v/C,ut=1/C,St=A-X*U,pt=I-Q*U,H=L-X*N,st=D-Q*N,bt=k-X*Z,kt=G-Q*Z,rt=bt*st-kt*H,ht=St*kt-pt*bt,it=H*pt-st*St;if(r){if(rt<0||ht<0||it<0)return null}else if((rt<0||ht<0||it<0)&&(rt>0||ht>0||it>0))return null;let Lt=rt+ht+it;if(Lt===0)return null;let ne=ut*(rt*U+ht*N+it*Z);return(Lt>0?ne<0:ne>0)?null:this.at(ne/Lt,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},di=class extends ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},of=new Se,bs=new eo,ha=new Ki,af=new B,ua=new B,fa=new B,da=new B,lf=new B,cf=new B,hf=new B,pa=new ct,ma=new ct,ga=new ct,zc=new Re,_a=new Re,uf=new B,xa=new B,nn=class extends Mn{constructor(t=new Ge,e=new di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=r.length;o<a;o++){let l=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=o}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let r=this.geometry,o=r.attributes[t],a=r.morphAttributes[t],l=r.morphTargetsRelative;n.fromBufferAttribute(o,e);let c=this.morphTargetInfluences;if(a&&c){_a.setScalar(0);for(let u=0,f=a.length;u<f;u++){let p=c[u];p!==0&&(zc.fromBufferAttribute(a[u],e),l?_a.addScaledVector(zc,p):_a.addScaledVector(zc.sub(n),p))}n.add(_a)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(o),bs.copy(t.ray).recast(t.near),!(ha.containsPoint(bs.origin)===!1&&(bs.intersectSphere(ha,af)===null||bs.origin.distanceToSquared(af)>(t.far-t.near)**2))&&(of.copy(o).invert(),bs.copy(t.ray).applyMatrix4(of),!(n.boundingBox!==null&&bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bs)))}_computeIntersections(t,e,n){let r,o=this.geometry,a=this.material,l=o.index,c=o.attributes.position,u=o.attributes.uv,f=o.attributes.uv1,p=o.attributes.normal,h=o.groups,d=o.drawRange;if(l!==null)if(Array.isArray(a))for(let m=0,x=h.length;m<x;m++){let g=h[m],_=a[g.materialIndex],M=Math.max(g.start,d.start),b=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let S=M,w=b;S<w;S+=3){let T=l.getX(S),y=l.getX(S+1),v=l.getX(S+2);r=ya(this,_,t,n,u,f,p,T,y,v),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,_=x;g<_;g+=3){let M=l.getX(g),b=l.getX(g+1),S=l.getX(g+2);r=ya(this,a,t,n,u,f,p,M,b,S),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=h.length;m<x;m++){let g=h[m],_=a[g.materialIndex],M=Math.max(g.start,d.start),b=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let S=M,w=b;S<w;S+=3){let T=S,y=S+1,v=S+2;r=ya(this,_,t,n,u,f,p,T,y,v),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=m,_=x;g<_;g+=3){let M=g,b=g+1,S=g+2;r=ya(this,a,t,n,u,f,p,M,b,S),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}}};no=class extends _n{constructor(t=null,e=1,n=1,r,o,a,l,c,u=Be,f=Be,p,h){super(null,a,l,c,u,f,r,o,p,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},dr=class extends mn{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Qs=new Se,ff=new Se,va=[],df=new Fn,Om=new Se,Vr=new nn,Hr=new Ki,io=class extends nn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new dr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Om)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qs),df.copy(t.boundingBox).applyMatrix4(Qs),this.boundingBox.union(df)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qs),Hr.copy(t.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(Hr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,o=n.length+1,a=t*o+1;for(let l=0;l<n.length;l++)n[l]=r[a+l]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(Vr.geometry=this.geometry,Vr.material=this.material,Vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hr.copy(this.boundingSphere),Hr.applyMatrix4(n),t.ray.intersectsSphere(Hr)!==!1))for(let o=0;o<r;o++){this.getMatrixAt(o,Qs),ff.multiplyMatrices(n,Qs),Vr.matrixWorld=ff,Vr.raycast(t,va);for(let a=0,l=va.length;a<l;a++){let c=va[a];c.instanceId=o,c.object=this,e.push(c)}va.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new dr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new no(new Float32Array(r*this.count),r,this.count,pl,yn));let o=this.morphTexture.source.data.data,a=0;for(let u=0;u<n.length;u++)a+=n[u];let l=this.geometry.morphTargetsRelative?1:1-a,c=r*t;return o[c]=l,o.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ws=new Ki,Bm=new ct(.5,.5),Ma=new B,Qi=class{constructor(t=new Cn,e=new Cn,n=new Cn,r=new Cn,o=new Cn,a=new Cn){this.planes=[t,e,n,r,o,a]}set(t,e,n,r,o,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(r),l[4].copy(o),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Un,n=!1){let r=this.planes,o=t.elements,a=o[0],l=o[1],c=o[2],u=o[3],f=o[4],p=o[5],h=o[6],d=o[7],m=o[8],x=o[9],g=o[10],_=o[11],M=o[12],b=o[13],S=o[14],w=o[15];if(r[0].setComponents(u-a,d-f,_-m,w-M).normalize(),r[1].setComponents(u+a,d+f,_+m,w+M).normalize(),r[2].setComponents(u+l,d+p,_+x,w+b).normalize(),r[3].setComponents(u-l,d-p,_-x,w-b).normalize(),n)r[4].setComponents(c,h,g,S).normalize(),r[5].setComponents(u-c,d-h,_-g,w-S).normalize();else if(r[4].setComponents(u-c,d-h,_-g,w-S).normalize(),e===Un)r[5].setComponents(u+c,d+h,_+g,w+S).normalize();else if(e===rr)r[5].setComponents(c,h,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(t){ws.center.set(0,0,0);let e=Bm.distanceTo(t.center);return ws.radius=.7071067811865476+e,ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(Ma.x=r.normal.x>0?t.max.x:t.min.x,Ma.y=r.normal.y>0?t.max.y:t.min.y,Ma.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Ma)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pf=new Se,Ha=class i{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let r=0;r<e.length;r++){let o=e[r];pf.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),n[r]===void 0&&(n[r]=new Qi),n[r].setFromProjectionMatrix(pf,o.coordinateSystem,o.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new Qi),e[r].copy(n[r]);return this._count=t._count,this}clone(){return new i().copy(this)}},so=class extends _n{constructor(t=[],e=Oi,n,r,o,a,l,c,u,f){super(t,e,n,r,o,a,l,c,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},pr=class extends _n{constructor(t,e,n,r,o,a,l,c,u){super(t,e,n,r,o,a,l,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ni=class extends _n{constructor(t,e,n=$n,r,o,a,l=Be,c=Be,u,f=hi,p=1){if(f!==hi&&f!==vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:p};super(h,r,o,a,l,c,f,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new lr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ro=class extends Ni{constructor(t,e=$n,n=Oi,r,o,a=Be,l=Be,c,u=hi){let f={width:t,height:t,depth:1},p=[f,f,f,f,f,f];super(t,t,e,n,r,o,a,l,c,u),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},oo=class extends _n{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},pi=class i extends Ge{constructor(t=1,e=1,n=1,r=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:o,depthSegments:a};let l=this;r=Math.floor(r),o=Math.floor(o),a=Math.floor(a);let c=[],u=[],f=[],p=[],h=0,d=0;m("z","y","x",-1,-1,n,e,t,a,o,0),m("z","y","x",1,-1,n,e,-t,a,o,1),m("x","z","y",1,1,t,n,e,r,a,2),m("x","z","y",1,-1,t,n,-e,r,a,3),m("x","y","z",1,-1,t,e,n,r,o,4),m("x","y","z",-1,-1,t,e,-n,r,o,5),this.setIndex(c),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(f,3)),this.setAttribute("uv",new re(p,2));function m(x,g,_,M,b,S,w,T,y,v,C){let A=S/y,I=w/v,U=S/2,L=w/2,D=T/2,N=y+1,k=v+1,G=0,Z=0,X=new B;for(let Q=0;Q<k;Q++){let ut=Q*I-L;for(let St=0;St<N;St++){let pt=St*A-U;X[x]=pt*M,X[g]=ut*b,X[_]=D,u.push(X.x,X.y,X.z),X[x]=0,X[g]=0,X[_]=T>0?1:-1,f.push(X.x,X.y,X.z),p.push(St/y),p.push(1-Q/v),G+=1}}for(let Q=0;Q<v;Q++)for(let ut=0;ut<y;ut++){let St=h+ut+N*Q,pt=h+ut+N*(Q+1),H=h+(ut+1)+N*(Q+1),st=h+(ut+1)+N*Q;c.push(St,pt,st),c.push(pt,H,st),Z+=6}l.addGroup(d,Z,C),d+=Z,h+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ao=class i extends Ge{constructor(t=1,e=1,n=1,r=32,o=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:o,openEnded:a,thetaStart:l,thetaLength:c};let u=this;r=Math.floor(r),o=Math.floor(o);let f=[],p=[],h=[],d=[],m=0,x=[],g=n/2,_=0;M(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(f),this.setAttribute("position",new re(p,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(d,2));function M(){let S=new B,w=new B,T=0,y=(e-t)/n;for(let v=0;v<=o;v++){let C=[],A=v/o,I=A*(e-t)+t;for(let U=0;U<=r;U++){let L=U/r,D=L*c+l,N=Math.sin(D),k=Math.cos(D);w.x=I*N,w.y=-A*n+g,w.z=I*k,p.push(w.x,w.y,w.z),S.set(N,y,k).normalize(),h.push(S.x,S.y,S.z),d.push(L,1-A),C.push(m++)}x.push(C)}for(let v=0;v<r;v++)for(let C=0;C<o;C++){let A=x[C][v],I=x[C+1][v],U=x[C+1][v+1],L=x[C][v+1];(t>0||C!==0)&&(f.push(A,I,L),T+=3),(e>0||C!==o-1)&&(f.push(I,U,L),T+=3)}u.addGroup(_,T,0),_+=T}function b(S){let w=m,T=new ct,y=new B,v=0,C=S===!0?t:e,A=S===!0?1:-1;for(let U=1;U<=r;U++)p.push(0,g*A,0),h.push(0,A,0),d.push(.5,.5),m++;let I=m;for(let U=0;U<=r;U++){let D=U/r*c+l,N=Math.cos(D),k=Math.sin(D);y.x=C*k,y.y=g*A,y.z=C*N,p.push(y.x,y.y,y.z),h.push(0,A,0),T.x=N*.5+.5,T.y=k*.5*A+.5,d.push(T.x,T.y),m++}for(let U=0;U<r;U++){let L=w+U,D=I+U;S===!0?f.push(D,D+1,L):f.push(D+1,D,L),v+=3}u.addGroup(_,v,S===!0?1:2),_+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wa=class i extends Ge{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};let o=[],a=[];l(r),u(n),f(),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(o.slice(),3)),this.setAttribute("uv",new re(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function l(M){let b=new B,S=new B,w=new B;for(let T=0;T<e.length;T+=3)d(e[T+0],b),d(e[T+1],S),d(e[T+2],w),c(b,S,w,M)}function c(M,b,S,w){let T=w+1,y=[];for(let v=0;v<=T;v++){y[v]=[];let C=M.clone().lerp(S,v/T),A=b.clone().lerp(S,v/T),I=T-v;for(let U=0;U<=I;U++)U===0&&v===T?y[v][U]=C:y[v][U]=C.clone().lerp(A,U/I)}for(let v=0;v<T;v++)for(let C=0;C<2*(T-v)-1;C++){let A=Math.floor(C/2);C%2===0?(h(y[v][A+1]),h(y[v+1][A]),h(y[v][A])):(h(y[v][A+1]),h(y[v+1][A+1]),h(y[v+1][A]))}}function u(M){let b=new B;for(let S=0;S<o.length;S+=3)b.x=o[S+0],b.y=o[S+1],b.z=o[S+2],b.normalize().multiplyScalar(M),o[S+0]=b.x,o[S+1]=b.y,o[S+2]=b.z}function f(){let M=new B;for(let b=0;b<o.length;b+=3){M.x=o[b+0],M.y=o[b+1],M.z=o[b+2];let S=g(M)/2/Math.PI+.5,w=_(M)/Math.PI+.5;a.push(S,1-w)}m(),p()}function p(){for(let M=0;M<a.length;M+=6){let b=a[M+0],S=a[M+2],w=a[M+4],T=Math.max(b,S,w),y=Math.min(b,S,w);T>.9&&y<.1&&(b<.2&&(a[M+0]+=1),S<.2&&(a[M+2]+=1),w<.2&&(a[M+4]+=1))}}function h(M){o.push(M.x,M.y,M.z)}function d(M,b){let S=M*3;b.x=t[S+0],b.y=t[S+1],b.z=t[S+2]}function m(){let M=new B,b=new B,S=new B,w=new B,T=new ct,y=new ct,v=new ct;for(let C=0,A=0;C<o.length;C+=9,A+=6){M.set(o[C+0],o[C+1],o[C+2]),b.set(o[C+3],o[C+4],o[C+5]),S.set(o[C+6],o[C+7],o[C+8]),T.set(a[A+0],a[A+1]),y.set(a[A+2],a[A+3]),v.set(a[A+4],a[A+5]),w.copy(M).add(b).add(S).divideScalar(3);let I=g(w);x(T,A+0,M,I),x(y,A+2,b,I),x(v,A+4,S,I)}}function x(M,b,S,w){w<0&&M.x===1&&(a[b]=M.x-1),S.x===0&&S.z===0&&(a[b]=w/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function _(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},In=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),o=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),o+=n.distanceTo(r),e.push(o),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,o=n.length,a;e?a=e:a=t*n[o-1];let l=0,c=o-1,u;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),u=n[r]-a,u<0)l=r+1;else if(u>0)c=r-1;else{c=r;break}if(r=c,n[r]===a)return r/(o-1);let f=n[r],h=n[r+1]-f,d=(a-f)/h;return(r+d)/(o-1)}getTangent(t,e){let r=t-1e-4,o=t+1e-4;r<0&&(r=0),o>1&&(o=1);let a=this.getPoint(r),l=this.getPoint(o),c=e||(a.isVector2?new ct:new B);return c.copy(l).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new B,r=[],o=[],a=[],l=new B,c=new Se;for(let d=0;d<=t;d++){let m=d/t;r[d]=this.getTangentAt(m,new B)}o[0]=new B,a[0]=new B;let u=Number.MAX_VALUE,f=Math.abs(r[0].x),p=Math.abs(r[0].y),h=Math.abs(r[0].z);f<=u&&(u=f,n.set(1,0,0)),p<=u&&(u=p,n.set(0,1,0)),h<=u&&n.set(0,0,1),l.crossVectors(r[0],n).normalize(),o[0].crossVectors(r[0],l),a[0].crossVectors(r[0],o[0]);for(let d=1;d<=t;d++){if(o[d]=o[d-1].clone(),a[d]=a[d-1].clone(),l.crossVectors(r[d-1],r[d]),l.length()>Number.EPSILON){l.normalize();let m=Math.acos(he(r[d-1].dot(r[d]),-1,1));o[d].applyMatrix4(c.makeRotationAxis(l,m))}a[d].crossVectors(r[d],o[d])}if(e===!0){let d=Math.acos(he(o[0].dot(o[t]),-1,1));d/=t,r[0].dot(l.crossVectors(o[0],o[t]))>0&&(d=-d);for(let m=1;m<=t;m++)o[m].applyMatrix4(c.makeRotationAxis(r[m],d*m)),a[m].crossVectors(r[m],o[m])}return{tangents:r,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},mr=class extends In{constructor(t=0,e=0,n=1,r=1,o=0,a=Math.PI*2,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=o,this.aEndAngle=a,this.aClockwise=l,this.aRotation=c}getPoint(t,e=new ct){let n=e,r=Math.PI*2,o=this.aEndAngle-this.aStartAngle,a=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=r;for(;o>r;)o-=r;o<Number.EPSILON&&(a?o=0:o=r),this.aClockwise===!0&&!a&&(o===r?o=-r:o=o-r);let l=this.aStartAngle+t*o,c=this.aX+this.xRadius*Math.cos(l),u=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let f=Math.cos(this.aRotation),p=Math.sin(this.aRotation),h=c-this.aX,d=u-this.aY;c=h*f-d*p+this.aX,u=h*p+d*f+this.aY}return n.set(c,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Xa=class extends mr{constructor(t,e,n,r,o,a){super(t,e,n,n,r,o,a),this.isArcCurve=!0,this.type="ArcCurve"}};mf=new B,gf=new B,kc=new Ih,Gc=new Ih,Vc=new Ih,Ui=class extends In{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new B){let n=e,r=this.points,o=r.length,a=(o-(this.closed?0:1))*t,l=Math.floor(a),c=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/o)+1)*o:c===0&&l===o-1&&(l=o-2,c=1);let u,f;this.closed||l>0?u=r[(l-1)%o]:(gf.subVectors(r[0],r[1]).add(r[0]),u=gf);let p=r[l%o],h=r[(l+1)%o];if(this.closed||l+2<o?f=r[(l+2)%o]:(mf.subVectors(r[o-1],r[o-2]).add(r[o-1]),f=mf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(u.distanceToSquared(p),d),x=Math.pow(p.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(f),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),kc.initNonuniformCatmullRom(u.x,p.x,h.x,f.x,m,x,g),Gc.initNonuniformCatmullRom(u.y,p.y,h.y,f.y,m,x,g),Vc.initNonuniformCatmullRom(u.z,p.z,h.z,f.z,m,x,g)}else this.curveType==="catmullrom"&&(kc.initCatmullRom(u.x,p.x,h.x,f.x,this.tension),Gc.initCatmullRom(u.y,p.y,h.y,f.y,this.tension),Vc.initCatmullRom(u.z,p.z,h.z,f.z,this.tension));return n.set(kc.calc(c),Gc.calc(c),Vc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new B().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};lo=class extends In{constructor(t=new ct,e=new ct,n=new ct,r=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new ct){let n=e,r=this.v0,o=this.v1,a=this.v2,l=this.v3;return n.set(Zr(t,r.x,o.x,a.x,l.x),Zr(t,r.y,o.y,a.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qa=class extends In{constructor(t=new B,e=new B,n=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new B){let n=e,r=this.v0,o=this.v1,a=this.v2,l=this.v3;return n.set(Zr(t,r.x,o.x,a.x,l.x),Zr(t,r.y,o.y,a.y,l.y),Zr(t,r.z,o.z,a.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},co=class extends In{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ya=class extends In{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ho=class extends In{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){let n=e,r=this.v0,o=this.v1,a=this.v2;return n.set(Yr(t,r.x,o.x,a.x),Yr(t,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uo=class extends In{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,r=this.v0,o=this.v1,a=this.v2;return n.set(Yr(t,r.x,o.x,a.x),Yr(t,r.y,o.y,a.y),Yr(t,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fo=class extends In{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let n=e,r=this.points,o=(r.length-1)*t,a=Math.floor(o),l=o-a,c=r[a===0?a:a-1],u=r[a],f=r[a>r.length-2?r.length-1:a+1],p=r[a>r.length-3?r.length-1:a+2];return n.set(_f(l,c.x,u.x,f.x,p.x),_f(l,c.y,u.y,f.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new ct().fromArray(r))}return this}},Za=Object.freeze({__proto__:null,ArcCurve:Xa,CatmullRomCurve3:Ui,CubicBezierCurve:lo,CubicBezierCurve3:qa,EllipseCurve:mr,LineCurve:co,LineCurve3:Ya,QuadraticBezierCurve:ho,QuadraticBezierCurve3:uo,SplineCurve:fo}),Ja=class extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Za[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),r=this.getCurveLengths(),o=0;for(;o<r.length;){if(r[o]>=n){let a=r[o]-n,l=this.curves[o],c=l.getLength(),u=c===0?0:1-a/c;return l.getPointAt(u,e)}o++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let r=0,o=this.curves;r<o.length;r++){let a=o[r],l=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(l);for(let u=0;u<c.length;u++){let f=c[u];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(new Za[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},po=class extends Ja{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new co(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){let o=new ho(this.currentPoint.clone(),new ct(t,e),new ct(n,r));return this.curves.push(o),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,o,a){let l=new lo(this.currentPoint.clone(),new ct(t,e),new ct(n,r),new ct(o,a));return this.curves.push(l),this.currentPoint.set(o,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new fo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,o,a){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+l,e+c,n,r,o,a),this}absarc(t,e,n,r,o,a){return this.absellipse(t,e,n,n,r,o,a),this}ellipse(t,e,n,r,o,a,l,c){let u=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+u,e+f,n,r,o,a,l,c),this}absellipse(t,e,n,r,o,a,l,c){let u=new mr(t,e,n,r,o,a,l,c);if(this.curves.length>0){let p=u.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(u);let f=u.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},On=class extends po{constructor(t){super(t),this.uuid=Us(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(new po().fromJSON(r))}return this}};$c=class{static triangulate(t,e,n=2){return qm(t,e,n)}},ci=class i{static area(t){let e=t.length,n=0;for(let r=e-1,o=0;o<e;r=o++)n+=t[r].x*t[o].y-t[o].x*t[r].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],o=[];yf(t),vf(n,t);let a=t.length;e.forEach(yf);for(let c=0;c<e.length;c++)r.push(a),a+=e[c].length,vf(n,e[c]);let l=$c.triangulate(n,r);for(let c=0;c<l.length;c+=3)o.push(l.slice(c,c+3));return o}};As=class i extends Ge{constructor(t=new On([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,r=[],o=[];for(let l=0,c=t.length;l<c;l++){let u=t[l];a(u)}this.setAttribute("position",new re(r,3)),this.setAttribute("uv",new re(o,2)),this.computeVertexNormals();function a(l){let c=[],u=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:c0,b,S=!1,w,T,y,v;if(_){b=_.getSpacedPoints(f),S=!0,h=!1;let et=_.isCatmullRomCurve3?_.closed:!1;w=_.computeFrenetFrames(f,et),T=new B,y=new B,v=new B}h||(g=0,d=0,m=0,x=0);let C=l.extractPoints(u),A=C.shape,I=C.holes;!ci.isClockWise(A)&&(A=A.reverse());for(let et=0,_t=I.length;et<_t;et++){let lt=I[et];ci.isClockWise(lt)&&(I[et]=lt.reverse())}function L(et){let lt=10000000000000001e-36,It=et[0];for(let mt=1;mt<=et.length;mt++){let Jt=mt%et.length,Bt=et[Jt],Nt=Bt.x-It.x,oe=Bt.y-It.y,le=Nt*Nt+oe*oe,O=Math.max(Math.abs(Bt.x),Math.abs(Bt.y),Math.abs(It.x),Math.abs(It.y)),xe=lt*O*O;if(le<=xe){et.splice(Jt,1),mt--;continue}It=Bt}}L(A),I.forEach(L);let D=I.length,N=A;for(let et=0;et<D;et++){let _t=I[et];A=A.concat(_t)}function k(et,_t,lt){return _t||qt("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(_t,lt)}let G=A.length;function Z(et,_t,lt){let It,mt,Jt,Bt=et.x-_t.x,Nt=et.y-_t.y,oe=lt.x-et.x,le=lt.y-et.y,O=Bt*Bt+Nt*Nt,xe=Bt*le-Nt*oe;if(Math.abs(xe)>Number.EPSILON){let te=Math.sqrt(O),de=Math.sqrt(oe*oe+le*le),ft=_t.x-Nt/te,ve=_t.y+Bt/te,Ht=lt.x-le/de,$t=lt.y+oe/de,P=((Ht-ft)*le-($t-ve)*oe)/(Bt*le-Nt*oe);It=ft+Bt*P-et.x,mt=ve+Nt*P-et.y;let E=It*It+mt*mt;if(E<=2)return new ct(It,mt);Jt=Math.sqrt(E/2)}else{let te=!1;Bt>Number.EPSILON?oe>Number.EPSILON&&(te=!0):Bt<-Number.EPSILON?oe<-Number.EPSILON&&(te=!0):Math.sign(Nt)===Math.sign(le)&&(te=!0),te?(It=-Nt,mt=Bt,Jt=Math.sqrt(O)):(It=Bt,mt=Nt,Jt=Math.sqrt(O/2))}return new ct(It/Jt,mt/Jt)}let X=[];for(let et=0,_t=N.length,lt=_t-1,It=et+1;et<_t;et++,lt++,It++)lt===_t&&(lt=0),It===_t&&(It=0),X[et]=Z(N[et],N[lt],N[It]);let Q=[],ut,St=X.concat();for(let et=0,_t=D;et<_t;et++){let lt=I[et];ut=[];for(let It=0,mt=lt.length,Jt=mt-1,Bt=It+1;It<mt;It++,Jt++,Bt++)Jt===mt&&(Jt=0),Bt===mt&&(Bt=0),ut[It]=Z(lt[It],lt[Jt],lt[Bt]);Q.push(ut),St=St.concat(ut)}let pt;if(g===0)pt=ci.triangulateShape(N,I);else{let et=[],_t=[];for(let lt=0;lt<g;lt++){let It=lt/g,mt=d*Math.cos(It*Math.PI/2),Jt=m*Math.sin(It*Math.PI/2)+x;for(let Bt=0,Nt=N.length;Bt<Nt;Bt++){let oe=k(N[Bt],X[Bt],Jt);ht(oe.x,oe.y,-mt),It===0&&et.push(oe)}for(let Bt=0,Nt=D;Bt<Nt;Bt++){let oe=I[Bt];ut=Q[Bt];let le=[];for(let O=0,xe=oe.length;O<xe;O++){let te=k(oe[O],ut[O],Jt);ht(te.x,te.y,-mt),It===0&&le.push(te)}It===0&&_t.push(le)}}pt=ci.triangulateShape(et,_t)}let H=pt.length,st=m+x;for(let et=0;et<G;et++){let _t=h?k(A[et],St[et],st):A[et];S?(y.copy(w.normals[0]).multiplyScalar(_t.x),T.copy(w.binormals[0]).multiplyScalar(_t.y),v.copy(b[0]).add(y).add(T),ht(v.x,v.y,v.z)):ht(_t.x,_t.y,0)}for(let et=1;et<=f;et++)for(let _t=0;_t<G;_t++){let lt=h?k(A[_t],St[_t],st):A[_t];S?(y.copy(w.normals[et]).multiplyScalar(lt.x),T.copy(w.binormals[et]).multiplyScalar(lt.y),v.copy(b[et]).add(y).add(T),ht(v.x,v.y,v.z)):ht(lt.x,lt.y,p/f*et)}for(let et=g-1;et>=0;et--){let _t=et/g,lt=d*Math.cos(_t*Math.PI/2),It=m*Math.sin(_t*Math.PI/2)+x;for(let mt=0,Jt=N.length;mt<Jt;mt++){let Bt=k(N[mt],X[mt],It);ht(Bt.x,Bt.y,p+lt)}for(let mt=0,Jt=I.length;mt<Jt;mt++){let Bt=I[mt];ut=Q[mt];for(let Nt=0,oe=Bt.length;Nt<oe;Nt++){let le=k(Bt[Nt],ut[Nt],It);S?ht(le.x,le.y+b[f-1].y,b[f-1].x+lt):ht(le.x,le.y,p+lt)}}}bt(),kt();function bt(){let et=r.length/3;if(h){let _t=0,lt=G*_t;for(let It=0;It<H;It++){let mt=pt[It];it(mt[2]+lt,mt[1]+lt,mt[0]+lt)}_t=f+g*2,lt=G*_t;for(let It=0;It<H;It++){let mt=pt[It];it(mt[0]+lt,mt[1]+lt,mt[2]+lt)}}else{for(let _t=0;_t<H;_t++){let lt=pt[_t];it(lt[2],lt[1],lt[0])}for(let _t=0;_t<H;_t++){let lt=pt[_t];it(lt[0]+G*f,lt[1]+G*f,lt[2]+G*f)}}n.addGroup(et,r.length/3-et,0)}function kt(){let et=r.length/3,_t=0;rt(N,_t),_t+=N.length;for(let lt=0,It=I.length;lt<It;lt++){let mt=I[lt];rt(mt,_t),_t+=mt.length}n.addGroup(et,r.length/3-et,1)}function rt(et,_t){let lt=et.length;for(;--lt>=0;){let It=lt,mt=lt-1;mt<0&&(mt=et.length-1);for(let Jt=0,Bt=f+g*2;Jt<Bt;Jt++){let Nt=G*Jt,oe=G*(Jt+1),le=_t+It+Nt,O=_t+mt+Nt,xe=_t+mt+oe,te=_t+It+oe;Lt(le,O,xe,te)}}}function ht(et,_t,lt){c.push(et),c.push(_t),c.push(lt)}function it(et,_t,lt){ne(et),ne(_t),ne(lt);let It=r.length/3,mt=M.generateTopUV(n,r,It-3,It-2,It-1);jt(mt[0]),jt(mt[1]),jt(mt[2])}function Lt(et,_t,lt,It){ne(et),ne(_t),ne(It),ne(_t),ne(lt),ne(It);let mt=r.length/3,Jt=M.generateSideWallUV(n,r,mt-6,mt-3,mt-2,mt-1);jt(Jt[0]),jt(Jt[1]),jt(Jt[3]),jt(Jt[1]),jt(Jt[2]),jt(Jt[3])}function ne(et){r.push(c[et*3+0]),r.push(c[et*3+1]),r.push(c[et*3+2])}function jt(et){o.push(et.x),o.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return h0(e,n,t)}static fromJSON(t,e){let n=[];for(let o=0,a=t.shapes.length;o<a;o++){let l=e[t.shapes[o]];n.push(l)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Za[r.type]().fromJSON(r)),new i(n,t.options)}},c0={generateTopUV:function(i,t,e,n,r){let o=t[e*3],a=t[e*3+1],l=t[n*3],c=t[n*3+1],u=t[r*3],f=t[r*3+1];return[new ct(o,a),new ct(l,c),new ct(u,f)]},generateSideWallUV:function(i,t,e,n,r,o){let a=t[e*3],l=t[e*3+1],c=t[e*3+2],u=t[n*3],f=t[n*3+1],p=t[n*3+2],h=t[r*3],d=t[r*3+1],m=t[r*3+2],x=t[o*3],g=t[o*3+1],_=t[o*3+2];return Math.abs(l-f)<Math.abs(a-u)?[new ct(a,1-c),new ct(u,1-p),new ct(h,1-m),new ct(x,1-_)]:[new ct(l,1-c),new ct(f,1-p),new ct(d,1-m),new ct(g,1-_)]}};xo=class i extends Ge{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=he(r,0,Math.PI*2);let o=[],a=[],l=[],c=[],u=[],f=1/e,p=new B,h=new ct,d=new B,m=new B,x=new B,g=0,_=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,_=t[M+1].y-t[M].y,d.x=_*1,d.y=-g,d.z=_*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:g=t[M+1].x-t[M].x,_=t[M+1].y-t[M].y,d.x=_*1,d.y=-g,d.z=_*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(m)}for(let M=0;M<=e;M++){let b=n+M*f*r,S=Math.sin(b),w=Math.cos(b);for(let T=0;T<=t.length-1;T++){p.x=t[T].x*S,p.y=t[T].y,p.z=t[T].x*w,a.push(p.x,p.y,p.z),h.x=M/e,h.y=T/(t.length-1),l.push(h.x,h.y);let y=c[3*T+0]*S,v=c[3*T+1],C=c[3*T+0]*w;u.push(y,v,C)}}for(let M=0;M<e;M++)for(let b=0;b<t.length-1;b++){let S=b+M*t.length,w=S,T=S+t.length,y=S+t.length+1,v=S+1;o.push(w,T,v),o.push(y,v,T)}this.setIndex(o),this.setAttribute("position",new re(a,3)),this.setAttribute("uv",new re(l,2)),this.setAttribute("normal",new re(u,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},mi=class i extends Wa{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Es=class i extends Ge{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let o=t/2,a=e/2,l=Math.floor(n),c=Math.floor(r),u=l+1,f=c+1,p=t/l,h=e/c,d=[],m=[],x=[],g=[];for(let _=0;_<f;_++){let M=_*h-a;for(let b=0;b<u;b++){let S=b*p-o;m.push(S,-M,0),x.push(0,0,1),g.push(b/l),g.push(1-_/c)}}for(let _=0;_<c;_++)for(let M=0;M<l;M++){let b=M+u*_,S=M+u*(_+1),w=M+1+u*(_+1),T=M+1+u*_;d.push(b,S,T),d.push(S,w,T)}this.setIndex(d),this.setAttribute("position",new re(m,3)),this.setAttribute("normal",new re(x,3)),this.setAttribute("uv",new re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},yo=class i extends Ge{constructor(t=.5,e=1,n=32,r=1,o=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:o,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let l=[],c=[],u=[],f=[],p=t,h=(e-t)/r,d=new B,m=new ct;for(let x=0;x<=r;x++){for(let g=0;g<=n;g++){let _=o+g/n*a;d.x=p*Math.cos(_),d.y=p*Math.sin(_),c.push(d.x,d.y,d.z),u.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,f.push(m.x,m.y)}p+=h}for(let x=0;x<r;x++){let g=x*(n+1);for(let _=0;_<n;_++){let M=_+g,b=M,S=M+n+1,w=M+n+2,T=M+1;l.push(b,S,T),l.push(S,w,T)}}this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Rs=class i extends Ge{constructor(t=new On([new ct(0,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],r=[],o=[],a=[],l=0,c=0;if(Array.isArray(t)===!1)u(t);else for(let f=0;f<t.length;f++)u(t[f]),this.addGroup(l,c,f),l+=c,c=0;this.setIndex(n),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(o,3)),this.setAttribute("uv",new re(a,2));function u(f){let p=r.length/3,h=f.extractPoints(e),d=h.shape,m=h.holes;ci.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,_=m.length;g<_;g++){let M=m[g];ci.isClockWise(M)===!0&&(m[g]=M.reverse())}let x=ci.triangulateShape(d,m);for(let g=0,_=m.length;g<_;g++){let M=m[g];d=d.concat(M)}for(let g=0,_=d.length;g<_;g++){let M=d[g];r.push(M.x,M.y,0),o.push(0,0,1),a.push(M.x,M.y)}for(let g=0,_=x.length;g<_;g++){let M=x[g],b=M[0]+p,S=M[1]+p,w=M[2]+p;n.push(b,S,w),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return u0(e,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}return new i(n,t.curveSegments)}};ts=class i extends Ge{constructor(t=1,e=32,n=16,r=0,o=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:o,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+l,Math.PI),u=0,f=[],p=new B,h=new B,d=[],m=[],x=[],g=[];for(let _=0;_<=n;_++){let M=[],b=_/n,S=a+b*l,w=t*Math.cos(S),T=Math.sqrt(t*t-w*w),y=0;_===0&&a===0?y=.5/e:_===n&&c===Math.PI&&(y=-.5/e);for(let v=0;v<=e;v++){let C=v/e,A=r+C*o;p.x=-T*Math.cos(A),p.y=w,p.z=T*Math.sin(A),m.push(p.x,p.y,p.z),h.copy(p).normalize(),x.push(h.x,h.y,h.z),g.push(C+y,1-b),M.push(u++)}f.push(M)}for(let _=0;_<n;_++)for(let M=0;M<e;M++){let b=f[_][M+1],S=f[_][M],w=f[_+1][M],T=f[_+1][M+1];(_!==0||a>0)&&d.push(b,S,T),(_!==n-1||c<Math.PI)&&d.push(S,w,T)}this.setIndex(d),this.setAttribute("position",new re(m,3)),this.setAttribute("normal",new re(x,3)),this.setAttribute("uv",new re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ze=class i extends Ge{constructor(t=1,e=.4,n=12,r=48,o=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:o,thetaStart:a,thetaLength:l},n=Math.floor(n),r=Math.floor(r);let c=[],u=[],f=[],p=[],h=new B,d=new B,m=new B;for(let x=0;x<=n;x++){let g=a+x/n*l;for(let _=0;_<=r;_++){let M=_/r*o;d.x=(t+e*Math.cos(g))*Math.cos(M),d.y=(t+e*Math.cos(g))*Math.sin(M),d.z=e*Math.sin(g),u.push(d.x,d.y,d.z),h.x=t*Math.cos(M),h.y=t*Math.sin(M),m.subVectors(d,h).normalize(),f.push(m.x,m.y,m.z),p.push(_/r),p.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=r;g++){let _=(r+1)*x+g-1,M=(r+1)*(x-1)+g-1,b=(r+1)*(x-1)+g,S=(r+1)*x+g;c.push(_,M,S),c.push(M,b,S)}this.setIndex(c),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(f,3)),this.setAttribute("uv",new re(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},vo=class i extends Ge{constructor(t=new uo(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,r=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:o};let a=t.computeFrenetFrames(e,o);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new B,c=new B,u=new ct,f=new B,p=[],h=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new re(p,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(d,2));function x(){for(let b=0;b<e;b++)g(b);g(o===!1?e:0),M(),_()}function g(b){f=t.getPointAt(b/e,f);let S=a.normals[b],w=a.binormals[b];for(let T=0;T<=r;T++){let y=T/r*Math.PI*2,v=Math.sin(y),C=-Math.cos(y);c.x=C*S.x+v*w.x,c.y=C*S.y+v*w.y,c.z=C*S.z+v*w.z,c.normalize(),h.push(c.x,c.y,c.z),l.x=f.x+n*c.x,l.y=f.y+n*c.y,l.z=f.z+n*c.z,p.push(l.x,l.y,l.z)}}function _(){for(let b=1;b<=e;b++)for(let S=1;S<=r;S++){let w=(r+1)*(b-1)+(S-1),T=(r+1)*b+(S-1),y=(r+1)*b+S,v=(r+1)*(b-1)+S;m.push(w,T,v),m.push(T,y,v)}}function M(){for(let b=0;b<=e;b++)for(let S=0;S<=r;S++)u.x=b/e,u.y=S/r,d.push(u.x,u.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Za[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};vd={clone:Fs,merge:hn},d0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,p0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gi=class extends ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d0,this.fragmentShader=p0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=f0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new ee().setHex(r.value);break;case"v2":this.uniforms[n].value=new ct().fromArray(r.value);break;case"v3":this.uniforms[n].value=new B().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Re().fromArray(r.value);break;case"m3":this.uniforms[n].value=new ie().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Se().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},$a=class extends gi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Fi=class extends ji{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zl,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ka=class extends ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=td,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ja=class extends ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};es=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],o=e[n-1];n:{t:{let a;e:{i:if(!(t<r)){for(let l=n+2;;){if(r===void 0){if(t<o)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(o=r,r=e[++n],t<r)break t}a=e.length;break e}if(!(t>=o)){let l=e[1];t<l&&(n=2,o=l);for(let c=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=o,o=e[--n-1],t>=o)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(r=e[n],o=e[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,r)}return this.interpolate_(n,o,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,o=t*r;for(let a=0;a!==r;++a)e[a]=n[o+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qa=class extends es{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xc,endingEnd:Xc}}intervalChanged_(t,e,n){let r=this.parameterPositions,o=t-2,a=t+1,l=r[o],c=r[a];if(l===void 0)switch(this.getSettings_().endingStart){case qc:o=t,l=2*e-n;break;case Yc:o=r.length-2,l=e+r[o]-r[o+1];break;default:o=t,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case qc:a=t,c=2*n-e;break;case Yc:a=1,c=n+r[1]-r[0];break;default:a=t-1,c=e}let u=(n-e)*.5,f=this.valueSize;this._weightPrev=u/(e-l),this._weightNext=u/(c-n),this._offsetPrev=o*f,this._offsetNext=a*f}interpolate_(t,e,n,r){let o=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,f=this._offsetPrev,p=this._offsetNext,h=this._weightPrev,d=this._weightNext,m=(n-e)/(r-e),x=m*m,g=x*m,_=-h*g+2*h*x-h*m,M=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*m+1,b=(-1-d)*g+(1.5+d)*x+.5*m,S=d*g-d*x;for(let w=0;w!==l;++w)o[w]=_*a[f+w]+M*a[u+w]+b*a[c+w]+S*a[p+w];return o}},tl=class extends es{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let o=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,f=(n-e)/(r-e),p=1-f;for(let h=0;h!==l;++h)o[h]=a[u+h]*p+a[c+h]*f;return o}},el=class extends es{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},nl=class extends es{interpolate_(t,e,n,r){let o=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,f=this.inTangents,p=this.outTangents;if(!f||!p){let m=(n-e)/(r-e),x=1-m;for(let g=0;g!==l;++g)o[g]=a[u+g]*x+a[c+g]*m;return o}let h=l*2,d=t-1;for(let m=0;m!==l;++m){let x=a[u+m],g=a[c+m],_=d*h+m*2,M=p[_],b=p[_+1],S=t*h+m*2,w=f[S],T=f[S+1],y=g0(n,e,M,w,r);o[m]=Md(y,x,b,T,g)}return o}};Pn=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=tr(e,this.TimeBufferType),this.values=tr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:tr(t.times,Array),values:tr(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),wa(t.settings)&&(n.settings={inTangents:tr(t.settings.inTangents,Array),outTangents:tr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new el(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new nl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Jr:e=this.InterpolantFactoryMethodDiscrete;break;case za:e=this.InterpolantFactoryMethodLinear;break;case Ra:e=this.InterpolantFactoryMethodSmooth;break;case Wc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jr;case this.InterpolantFactoryMethodLinear:return za;case this.InterpolantFactoryMethodSmooth:return Ra;case this.InterpolantFactoryMethodBezier:return Wc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t;wa(this.settings)&&(Sf(this.settings.inTangents,t),Sf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;wa(this.settings)&&(bf(this.settings.inTangents,t),bf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,r=n.length,o=0,a=r-1;for(;o!==r&&n[o]<t;)++o;for(;a!==-1&&n[a]>e;)--a;if(++a,o!==0||a!==r){o>=a&&(a=Math.max(a,1),o=a-1);let l=this.getValueSize();this.times=n.slice(o,a),this.values=this.values.slice(o*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,o=n.length;o===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==o;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){qt("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(a!==null&&a>c){qt("KeyframeTrack: Out of order keys.",this,l,c,a),t=!1;break}a=c}if(r!==void 0&&im(r))for(let l=0,c=r.length;l!==c;++l){let u=r[l];if(isNaN(u)){qt("KeyframeTrack: Value is not a valid number.",this,l,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ra,o=t.length-1,a=1;for(let l=1;l<o;++l){let c=!1,u=t[l],f=t[l+1];if(u!==f&&(l!==1||u!==t[0]))if(r)c=!0;else{let p=l*n,h=p-n,d=p+n;for(let m=0;m!==n;++m){let x=e[p+m];if(x!==e[h+m]||x!==e[d+m]){c=!0;break}}}if(c){if(l!==a){t[a]=t[l];let p=l*n,h=a*n;for(let d=0;d!==n;++d)e[h+d]=e[p+d]}++a}}if(o>0){t[a]=t[o];for(let l=o*n,c=a*n,u=0;u!==n;++u)e[c+u]=e[l+u];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,wa(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=za;ns=class extends Pn{constructor(t,e,n){super(t,e,n)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Jr;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;il=class extends Pn{constructor(t,e,n,r){super(t,e,n,r)}};il.prototype.ValueTypeName="color";sl=class extends Pn{constructor(t,e,n,r){super(t,e,n,r)}};sl.prototype.ValueTypeName="number";rl=class extends es{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let o=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(n-e)/(r-e),u=t*l;for(let f=u+l;u!==f;u+=4)fi.slerpFlat(o,0,a,u-l,a,u,c);return o}},Mo=class extends Pn{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new rl(this.times,this.values,this.getValueSize(),t)}};Mo.prototype.ValueTypeName="quaternion";Mo.prototype.InterpolantFactoryMethodSmooth=void 0;is=class extends Pn{constructor(t,e,n){super(t,e,n)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Jr;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;ol=class extends Pn{constructor(t,e,n,r){super(t,e,n,r)}};ol.prototype.ValueTypeName="vector";al=class{constructor(t,e,n){let r=this,o=!1,a=0,l=0,c,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){l++,o===!1&&r.onStart!==void 0&&r.onStart(f,a,l),o=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,l),a===l&&(o=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,p){return u.push(f,p),this},this.removeHandler=function(f){let p=u.indexOf(f);return p!==-1&&u.splice(p,2),this},this.getHandler=function(f){for(let p=0,h=u.length;p<h;p+=2){let d=u[p],m=u[p+1];if(d.global&&(d.lastIndex=0),d.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sd=new al,ll=class{constructor(t){this.manager=t!==void 0?t:Sd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,o){n.load(t,r,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ll.DEFAULT_MATERIAL_NAME="__DEFAULT";_r=class extends Mn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Cs=class extends _r{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Hc=new Se,wf=new B,Tf=new B,So=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;wf.setFromMatrixPosition(t.matrixWorld),e.position.copy(wf),Tf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Tf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){Hc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Hc,t.coordinateSystem,t.reversedDepth);let o=this._frameExtents,a=r?r.z/o.x:1,l=r?r.w/o.y:1,c=r?r.x/o.x:0,u=r?r.y/o.y:0;t.coordinateSystem===rr||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+u,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+u,0,0,.5,.5,0,0,0,1),e.multiply(Hc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ta=new B,Aa=new fi,oi=new B,bo=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ta,Aa,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,Aa,oi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let r=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ta,Aa,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,Aa,oi.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Ji=new B,Af=new ct,Ef=new ct,vn=class extends bo{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ar*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ar*2*Math.atan(Math.tan(Xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z)}getViewSize(t,e){return this.getViewBounds(t,Af,Ef),e.subVectors(Ef,Af)}setViewOffset(t,e,n,r,o,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xr*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,o=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,u=a.fullHeight;o+=a.offsetX*r/c,e-=a.offsetY*n/u,r*=a.width/c,n*=a.height/u}let l=this.filmOffset;l!==0&&(o+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Kc=class extends So{constructor(){super(new vn(90,1,.5,500)),this.isPointLightShadow=!0}},wo=class extends _r{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Kc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},_i=class extends bo{constructor(t=-1,e=1,n=1,r=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,o=n-t,a=n+t,l=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=u*this.view.offsetX,a=o+u*this.view.width,l-=f*this.view.offsetY,c=l-f*this.view.height}this.projectionMatrix.makeOrthographic(o,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},jc=class extends So{constructor(){super(new _i(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xi=class extends _r{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.shadow=new jc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},er=-90,nr=1,xr=class extends Mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new vn(er,nr,t,e);r.layers=this.layers,this.add(r);let o=new vn(er,nr,t,e);o.layers=this.layers,this.add(o);let a=new vn(er,nr,t,e);a.layers=this.layers,this.add(a);let l=new vn(er,nr,t,e);l.layers=this.layers,this.add(l);let c=new vn(er,nr,t,e);c.layers=this.layers,this.add(c);let u=new vn(er,nr,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,o,a,l,c]=e;for(let u of e)this.remove(u);if(t===Un)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[o,a,l,c,u,f]=this.children,p=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,1,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(p,h,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},cl=class extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Lh="\\[\\]\\.:\\/",_0=new RegExp("["+Lh+"]","g"),Dh="[^"+Lh+"]",x0="[^"+Lh.replace("\\.","")+"]",y0=/((?:WC+[\/:])*)/.source.replace("WC",Dh),v0=/(WCOD+)?/.source.replace("WCOD",x0),M0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dh),S0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dh),b0=new RegExp("^"+y0+v0+M0+S0+"$"),w0=["material","materials","bones","map"],Ea=["__proto__","constructor","prototype"],Qc=class{constructor(t,e,n){let r=n||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,o=n.length;r!==o;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_0,"")}static parseTrackName(t){let e=b0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let o=n.nodeName.substring(r+1);w0.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(o){for(let a=0;a<o.length;a++){let l=o[a];if(l.name===e||l.uuid===e)return l;let c=n(l.children);if(c)return c}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,o=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ea.includes(n)||Ea.includes(e.objectIndex)||Ea.includes(r)||Ea.includes(o)){qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===u){u=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[r];if(a===void 0){let u=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+u+"."+r+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}if(a[o]===void 0){qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=o}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=Qc;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];rv=new Float32Array(1),Rf=new Se,To=class{constructor(t,e,n=0,r=1/0){this.ray=new eo(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Rf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rf),this}intersectObject(t,e=!0,n=[]){return th(t,this,n,e),n.sort(Cf),n}intersectObjects(t,e=!0,n=[]){for(let r=0,o=t.length;r<o;r++)th(t[r],this,n,e);return n.sort(Cf),n}};eh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){let o=this.elements;return o[0]=t,o[2]=e,o[1]=n,o[3]=r,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Wd(){let i=null,t=!1,e=null,n=null;function r(o,a){n=i.requestAnimationFrame(r),e(o,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function L0(i){let t=new WeakMap;function e(c,u){let f=c.array,p=c.usage,h=f.byteLength,d=i.createBuffer();i.bindBuffer(u,d),i.bufferData(u,f,p),c.onUploadCallback();let m;if(f instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)m=i.HALF_FLOAT;else if(f instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)m=i.SHORT;else if(f instanceof Uint32Array)m=i.UNSIGNED_INT;else if(f instanceof Int32Array)m=i.INT;else if(f instanceof Int8Array)m=i.BYTE;else if(f instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:h}}function n(c,u,f){let p=u.array,h=u.updateRanges;if(i.bindBuffer(f,c),h.length===0)i.bufferSubData(f,0,p);else{h.sort(r);let d=0;for(let m=1;m<h.length;m++){let x=h[d],g=h[m];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,h[d]=g)}h.length=d+1;for(let m=0,x=h.length;m<x;m++){let g=h[m];i.bufferSubData(f,g.start*p.BYTES_PER_ELEMENT,p,g.start,g.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(c,u){return c.start-u.start}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=t.get(c);u&&(i.deleteBuffer(u.buffer),t.delete(c))}function l(c,u){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let p=t.get(c);(!p||p.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let f=t.get(c);if(f===void 0)t.set(c,e(c,u));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,c,u),f.version=c.version}}return{get:o,remove:a,update:l}}function jl(i,t,e){return new Bo(i,{minFilter:Ds,generateMipmaps:t,type:Kn,colorSpace:$r,depthBuffer:e})}function wr(i,t,e){return new gi({name:i,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:xn,blending:Ps,depthTest:!1,depthWrite:!1})}function bd(i){return wr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function wd(i){return wr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function px(){return wr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}function gx(i,t,e,n,r,o){let a=new ee(0),l=r===!0?0:1,c,u,f=null,p=0,h=null,d=new WeakMap,m=null;function x(w){let T=w.isScene===!0?w.background:null;if(T&&T.isTexture){let y=T.mapping;(y===Oi||y===rs||y===Eo||y===Ro)&&w.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=g(w):T=t.get(T)}return T}function g(w){let T=w.background,y=d.get(w);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},d.set(w,y));let v=w.backgroundBlurriness;if(y.texture!==T||y.version!==T.pmremVersion||y.blurriness!==v){let C=T.image;if(!(C&&(T.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;m===null&&(m=new Bh(i)),y.renderTarget=m.fromTexture(T,v,y.renderTarget),y.texture!==T&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),T.addEventListener("dispose",y.onTextureDispose),y.texture=T),y.version=T.pmremVersion,y.blurriness=v}return y.renderTarget.texture}function _(w){let T=!1,y=x(w);y===null?b(a,l):y&&y.isColor&&(b(y,1),T=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(w,T){let y=x(T);y&&y.isCubeTexture?(u===void 0&&(u=new nn(new pi(1,1,1),new gi({name:"BackgroundCubeMaterial",uniforms:Fs(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(v,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=y,u.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(mx.makeRotationFromEuler(T.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Xd),u.material.toneMapped=me.getTransfer(y.colorSpace)!==we,(f!==y||p!==y.version||h!==i.toneMapping)&&(u.material.needsUpdate=!0,f=y,p=y.version,h=i.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new nn(new Es(2,2),new gi({name:"BackgroundMaterial",uniforms:Fs(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=me.getTransfer(y.colorSpace)!==we,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||p!==y.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,f=y,p=y.version,h=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function b(w,T){w.getRGB(Jl,Ph(i)),e.buffers.color.setClear(Jl.r,Jl.g,Jl.b,T,o)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(w,T=1){a.set(w),l=T,b(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,b(a,l)},render:_,addToRenderList:M,dispose:S}}function _x(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),o=r,a=!1;function l(I,U,L,D,N){let k=!1,G=p(I,D,L,U);o!==G&&(o=G,u(o.object)),k=d(I,D,L,N),k&&m(I,D,L,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,S(I,U,L,D),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return i.createVertexArray()}function u(I){return i.bindVertexArray(I)}function f(I){return i.deleteVertexArray(I)}function p(I,U,L,D){let N=D.wireframe===!0,k=n[U.id];k===void 0&&(k={},n[U.id]=k);let G=I.isInstancedMesh===!0?I.id:0,Z=k[G];Z===void 0&&(Z={},k[G]=Z);let X=Z[L.id];X===void 0&&(X={},Z[L.id]=X);let Q=X[N];return Q===void 0&&(Q=h(c()),X[N]=Q),Q}function h(I){let U=[],L=[],D=[];for(let N=0;N<e;N++)U[N]=0,L[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:L,attributeDivisors:D,object:I,attributes:{},index:null}}function d(I,U,L,D){let N=o.attributes,k=U.attributes,G=0,Z=L.getAttributes();for(let X in Z)if(Z[X].location>=0){let ut=N[X],St=k[X];if(St===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(St=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(St=I.instanceColor)),ut===void 0||ut.attribute!==St||St&&ut.data!==St.data)return!0;G++}return o.attributesNum!==G||o.index!==D}function m(I,U,L,D){let N={},k=U.attributes,G=0,Z=L.getAttributes();for(let X in Z)if(Z[X].location>=0){let ut=k[X];ut===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(ut=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(ut=I.instanceColor));let St={};St.attribute=ut,ut&&ut.data&&(St.data=ut.data),N[X]=St,G++}o.attributes=N,o.attributesNum=G,o.index=D}function x(){let I=o.newAttributes;for(let U=0,L=I.length;U<L;U++)I[U]=0}function g(I){_(I,0)}function _(I,U){let L=o.newAttributes,D=o.enabledAttributes,N=o.attributeDivisors;L[I]=1,D[I]===0&&(i.enableVertexAttribArray(I),D[I]=1),N[I]!==U&&(i.vertexAttribDivisor(I,U),N[I]=U)}function M(){let I=o.newAttributes,U=o.enabledAttributes;for(let L=0,D=U.length;L<D;L++)U[L]!==I[L]&&(i.disableVertexAttribArray(L),U[L]=0)}function b(I,U,L,D,N,k,G){G===!0?i.vertexAttribIPointer(I,U,L,N,k):i.vertexAttribPointer(I,U,L,D,N,k)}function S(I,U,L,D){x();let N=D.attributes,k=L.getAttributes(),G=U.defaultAttributeValues;for(let Z in k){let X=k[Z];if(X.location>=0){let Q=N[Z];if(Q===void 0&&(Z==="instanceMatrix"&&I.instanceMatrix&&(Q=I.instanceMatrix),Z==="instanceColor"&&I.instanceColor&&(Q=I.instanceColor)),Q!==void 0){let ut=Q.normalized,St=Q.itemSize,pt=t.get(Q);if(pt===void 0)continue;let H=pt.buffer,st=pt.type,bt=pt.bytesPerElement,kt=st===i.INT||st===i.UNSIGNED_INT||Q.gpuType===ul;if(Q.isInterleavedBufferAttribute){let rt=Q.data,ht=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,it=Q.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let Lt=0;Lt<X.locationSize;Lt++)_(X.location+Lt,rt.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Lt=0;Lt<X.locationSize;Lt++)g(X.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,H);for(let Lt=0;Lt<X.locationSize;Lt++)b(X.location+Lt,St/X.locationSize,st,ut,ht*bt,(it+St/X.locationSize*Lt)*bt,kt)}else{if(Q.isInstancedBufferAttribute){for(let rt=0;rt<X.locationSize;rt++)_(X.location+rt,Q.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let rt=0;rt<X.locationSize;rt++)g(X.location+rt);i.bindBuffer(i.ARRAY_BUFFER,H);for(let rt=0;rt<X.locationSize;rt++)b(X.location+rt,St/X.locationSize,st,ut,St*bt,St/X.locationSize*rt*bt,kt)}}else if(G!==void 0){let ut=G[Z];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(X.location,ut);break;case 3:i.vertexAttrib3fv(X.location,ut);break;case 4:i.vertexAttrib4fv(X.location,ut);break;default:i.vertexAttrib1fv(X.location,ut)}}}}M()}function w(){C();for(let I in n){let U=n[I];for(let L in U){let D=U[L];for(let N in D){let k=D[N];for(let G in k)f(k[G].object),delete k[G];delete D[N]}}delete n[I]}}function T(I){if(n[I.id]===void 0)return;let U=n[I.id];for(let L in U){let D=U[L];for(let N in D){let k=D[N];for(let G in k)f(k[G].object),delete k[G];delete D[N]}}delete n[I.id]}function y(I){for(let U in n){let L=n[U];for(let D in L){let N=L[D];if(N[I.id]===void 0)continue;let k=N[I.id];for(let G in k)f(k[G].object),delete k[G];delete N[I.id]}}}function v(I){for(let U in n){let L=n[U],D=I.isInstancedMesh===!0?I.id:0,N=L[D];if(N!==void 0){for(let k in N){let G=N[k];for(let Z in G)f(G[Z].object),delete G[Z];delete N[k]}delete L[D],Object.keys(L).length===0&&delete n[U]}}}function C(){A(),a=!0,o!==r&&(o=r,u(o.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:C,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:v,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function xx(i,t,e){let n;function r(c){n=c}function o(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),e.update(u,n,f))}function l(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let h=0;for(let d=0;d<f;d++)h+=u[d];e.update(h,n,1)}this.setMode=r,this.render=o,this.renderInstances=a,this.renderMultiDraw=l}function yx(i,t,e,n){let r;function o(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(y){return!(y!==jn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(y){let v=y===Kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Sn&&y!==yn&&!v&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",f=c(u);f!==u&&(Zt("WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:S,maxSamples:w,samples:T}}function vx(i){let t=this,e=null,n=0,r=!1,o=!1,a=new Cn,l=new ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){let d=p.length!==0||h||n!==0||r;return r=h,n=p.length,d},this.beginShadows=function(){o=!0,f(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(p,h){e=f(p,h,0)},this.setState=function(p,h,d){let m=p.clippingPlanes,x=p.clipIntersection,g=p.clipShadows,_=i.get(p);if(!r||m===null||m.length===0||o&&!g)o?f(null):u();else{let M=o?0:n,b=M*4,S=_.clippingState||null;c.value=S,S=f(m,h,b,d);for(let w=0;w!==b;++w)S[w]=e[w];_.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function u(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(p,h,d,m){let x=p!==null?p.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let _=d+x*4,M=h.matrixWorldInverse;l.getNormalMatrix(M),(g===null||g.length<_)&&(g=new Float32Array(_));for(let b=0,S=d;b!==x;++b,S+=4)a.copy(p[b]).applyMatrix4(M,l),a.normal.toArray(g,S),g[S+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Ax(){return wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ex(){return wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Yd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Rx(){return wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Cx(i){let t=new WeakMap,e=new WeakMap,n=null;function r(h,d=!1){return h==null?null:d?a(h):o(h)}function o(h){if(h&&h.isTexture){let d=h.mapping;if(d===Eo||d===Ro)if(t.has(h)){let m=t.get(h).texture;return l(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let x=new Bo(m.height);return x.fromEquirectangularTexture(i,h),t.set(h,x),h.addEventListener("dispose",u),l(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,m=d===Eo||d===Ro,x=d===Oi||d===rs;if(m||x){let g=e.get(h),_=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==_)return n===null&&(n=new Ql(i)),g=m?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{let M=h.image;return m&&M&&M.height>0||x&&M&&c(M)?(n===null&&(n=new Ql(i)),g=m?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",f),g.texture):null}}}return h}function l(h,d){return d===Eo?h.mapping=Oi:d===Ro&&(h.mapping=rs),h}function c(h){let d=0,m=6;for(let x=0;x<m;x++)h[x]!==void 0&&d++;return d===m}function u(h){let d=h.target;d.removeEventListener("dispose",u);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(h){let d=h.target;d.removeEventListener("dispose",f);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:p}}function Ix(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&li("WebGLRenderer: "+n+" extension not supported."),r}}}function Px(i,t,e,n){let r={},o=new WeakMap,a=new FinalizationRegistry(m=>delete r[m]);function l(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",l),delete r[m.id],a.unregister(m);let x=o.get(m);x&&(t.remove(x),o.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function u(m,x){return r[x.id]!==void 0||(x.addEventListener("dispose",l),r[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function f(m){let x=m.attributes;for(let g in x)t.update(x[g],i.ARRAY_BUFFER)}function p(m){let x=m.index,g=m.attributes.position,_=0;if(g===void 0)return;let M=x!==null?x.count:g.count-1,b=g.count>=65535?fr:ur,S=new b(Math.ceil(M/3)*6,1),w=S.array;if(x!==null){let y=x.array;_=x.version;for(let v=0,C=0;v<M;v+=3){let A=y[v+0],I=y[v+1],U=y[v+2];w[C++]=A,w[C++]=I,w[C++]=I,w[C++]=U,w[C++]=U,w[C++]=A}}else{_=g.version;for(let y=0,v=0;y<M;y+=3){let C=y+0,A=y+1,I=y+2;w[v++]=C,w[v++]=A,w[v++]=A,w[v++]=I,w[v++]=I,w[v++]=C}}S.version=_;let T=o.get(m);T&&t.remove(T),o.set(m,S)}function h(m){let x=o.get(m);if(x){let g=m.index;g!==null&&x.version<g.version&&p(m)}else p(m);return o.get(m)}function d(){for(let m in r){let x=r[m].deref();x!==void 0&&c(x)}}return{get:u,update:f,getWireframeAttribute:h,dispose:d}}function Lx(i,t,e){let n;function r(p){n=p}let o,a;function l(p){o=p.type,a=p.bytesPerElement}function c(p,h){i.drawElements(n,h,o,p*a),e.update(h,n,1)}function u(p,h,d){d!==0&&(i.drawElementsInstanced(n,h,o,p*a,d),e.update(h,n,d))}function f(p,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,o,p,0,d);let x=0;for(let g=0;g<d;g++)x+=h[g];e.update(x,n,1)}this.setMode=r,this.setIndex=l,this.render=c,this.renderInstances=u,this.renderMultiDraw=f}function Dx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(o/3);break;case i.LINES:e.lines+=l*(o/2);break;case i.LINE_STRIP:e.lines+=l*(o-1);break;case i.LINE_LOOP:e.lines+=l*o;break;case i.POINTS:e.points+=l*o;break;default:qt("WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Nx(i,t,e){let n=new WeakMap,r=new Re;function o(a,l,c){let u=a.morphTargetInfluences,f=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,p=f!==void 0?f.length:0,h=n.get(l);if(h===void 0||h.count!==p){let C=function(){y.dispose(),n.delete(l),l.removeEventListener("dispose",C)};h!==void 0&&h.texture.dispose();let d=l.morphAttributes.position!==void 0,m=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],_=l.morphAttributes.normal||[],M=l.morphAttributes.color||[],b=0;d===!0&&(b=1),m===!0&&(b=2),x===!0&&(b=3);let S=l.attributes.position.count*b,w=1;S>t.maxTextureSize&&(w=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let T=new Float32Array(S*w*4*p),y=new Qr(T,S,w,p);y.type=yn,y.needsUpdate=!0;let v=b*4;for(let A=0;A<p;A++){let I=g[A],U=_[A],L=M[A],D=S*w*4*A;for(let N=0;N<I.count;N++){let k=N*v;d===!0&&(r.fromBufferAttribute(I,N),T[D+k+0]=r.x,T[D+k+1]=r.y,T[D+k+2]=r.z,T[D+k+3]=0),m===!0&&(r.fromBufferAttribute(U,N),T[D+k+4]=r.x,T[D+k+5]=r.y,T[D+k+6]=r.z,T[D+k+7]=0),x===!0&&(r.fromBufferAttribute(L,N),T[D+k+8]=r.x,T[D+k+9]=r.y,T[D+k+10]=r.z,T[D+k+11]=L.itemSize===4?r.w:1)}}h={count:p,texture:y,size:new ct(S,w)},n.set(l,h),l.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<u.length;x++)d+=u[x];let m=l.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",u)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:o}}function Ux(i,t,e,n,r){let o=new WeakMap;function a(u){let f=r.render.frame,p=u.geometry,h=t.get(u,p);if(o.get(h)!==f&&(t.update(h),o.set(h,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),o.get(u)!==f&&(e.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,i.ARRAY_BUFFER),o.set(u,f))),u.isSkinnedMesh){let d=u.skeleton;o.get(d)!==f&&(d.update(),o.set(d,f))}return h}function l(){o=new WeakMap}function c(u){let f=u.target;f.removeEventListener("dispose",c),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:l}}function Ox(i,t,e,n,r,o){let a=new cn(t,e,{type:i,depthBuffer:r,stencilBuffer:o,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,u=null,f=new Ge;f.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new re([0,2,0,0,2,0],2));let p=new $a({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new nn(f,p),d=new _i(-1,1,1,-1,0,1),m=null,x=null,g=!1,_,M=null,b=[],S=!1,w=performance.now();this.setSize=function(T,y){a.setSize(T,y),l!==null&&l.setSize(T,y),c!==null&&c.setSize(T,y);for(let v=0;v<b.length;v++){let C=b[v];C.setSize&&C.setSize(T,y)}},this.setEffects=function(T){b=T,S=b.length>0&&b[0].isRenderPass===!0;let y=a.width,v=a.height;b.length>0&&l===null&&(l=new cn(y,v,{type:Kn,depthBuffer:!1,stencilBuffer:!1}),c=new cn(y,v,{type:Kn,depthBuffer:!1,stencilBuffer:!1}));let C=r===!0&&b.some(A=>A.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&u===null&&(u=new Ni(y,v),o===!0&&(u.format=vi,u.type=Ns)),a.dispose(),a.depthTexture=C?u:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let A=0;A<b.length;A++){let I=b[A];I.setSize&&I.setSize(y,v),C&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(u)}},this.begin=function(T,y){if(g||T.toneMapping===yi&&b.length===0)return!1;if(M=y,y!==null){let v=y.width,C=y.height;(a.width!==v||a.height!==C)&&this.setSize(v,C)}return S===!1&&T.setRenderTarget(a),_=T.toneMapping,T.toneMapping=yi,!0},this.hasRenderPass=function(){return S},this.end=function(T){T.toneMapping=_,g=!0;let y=performance.now(),v=(y-w)/1e3;w=y;let C=a,A=l;for(let I=0;I<b.length;I++){let U=b[I];U.enabled!==!1&&(U.render(T,A,C,v),U.needsSwap!==!1&&(C=A,A=A===l?c:l))}if(m!==T.outputColorSpace||x!==T.toneMapping){m=T.outputColorSpace,x=T.toneMapping,p.defines={},me.getTransfer(m)===we&&(p.defines.SRGB_TRANSFER="");let I=Fx[x];I&&(p.defines[I]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=C.texture,T.setRenderTarget(M),T.render(h,d),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u!==null&&u.dispose(),f.dispose(),p.dispose()}}function Tr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,o=Ed[r];if(o===void 0&&(o=new Float32Array(r),Ed[r]=o),t!==0){n.toArray(o,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(o,l)}return o}function Je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function $e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ec(i,t){let e=Rd[t];e===void 0&&(e=new Int32Array(t),Rd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Bx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2fv(this.addr,t),$e(e,t)}}function kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;i.uniform3fv(this.addr,t),$e(e,t)}}function Gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4fv(this.addr,t),$e(e,t)}}function Vx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Je(e,n))return;Pd.set(n),i.uniformMatrix2fv(this.addr,!1,Pd),$e(e,n)}}function Hx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Je(e,n))return;Id.set(n),i.uniformMatrix3fv(this.addr,!1,Id),$e(e,n)}}function Wx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Je(e,n))return;Cd.set(n),i.uniformMatrix4fv(this.addr,!1,Cd),$e(e,n)}}function Xx(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2iv(this.addr,t),$e(e,t)}}function Yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3iv(this.addr,t),$e(e,t)}}function Zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4iv(this.addr,t),$e(e,t)}}function Jx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function $x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2uiv(this.addr,t),$e(e,t)}}function Kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3uiv(this.addr,t),$e(e,t)}}function jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4uiv(this.addr,t),$e(e,t)}}function nc(i){return i.version===0&&(i.compareFunction=Th,i.needsUpdate=!0),i}function Qx(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let o;this.type===i.SAMPLER_2D_SHADOW?o=nc(Jd):o=Zd,e.setTexture2D(t||o,r)}function t1(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||jd,r)}function e1(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let o;this.type===i.SAMPLER_CUBE_SHADOW?o=nc($d):o=Qd,e.setTextureCube(t||o,r)}function n1(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Kd,r)}function i1(i){switch(i){case 5126:return Bx;case 35664:return zx;case 35665:return kx;case 35666:return Gx;case 35674:return Vx;case 35675:return Hx;case 35676:return Wx;case 5124:case 35670:return Xx;case 35667:case 35671:return qx;case 35668:case 35672:return Yx;case 35669:case 35673:return Zx;case 5125:return Jx;case 36294:return $x;case 36295:return Kx;case 36296:return jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Qx;case 35679:case 36299:case 36307:return t1;case 35680:case 36300:case 36308:case 36293:return e1;case 36289:case 36303:case 36311:case 36292:return n1}}function s1(i,t){i.uniform1fv(this.addr,t)}function r1(i,t){let e=Tr(t,this.size,2);i.uniform2fv(this.addr,e)}function o1(i,t){let e=Tr(t,this.size,3);i.uniform3fv(this.addr,e)}function a1(i,t){let e=Tr(t,this.size,4);i.uniform4fv(this.addr,e)}function l1(i,t){let e=Tr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function c1(i,t){let e=Tr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function h1(i,t){let e=Tr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function u1(i,t){i.uniform1iv(this.addr,t)}function f1(i,t){i.uniform2iv(this.addr,t)}function d1(i,t){i.uniform3iv(this.addr,t)}function p1(i,t){i.uniform4iv(this.addr,t)}function m1(i,t){i.uniform1uiv(this.addr,t)}function g1(i,t){i.uniform2uiv(this.addr,t)}function _1(i,t){i.uniform3uiv(this.addr,t)}function x1(i,t){i.uniform4uiv(this.addr,t)}function y1(i,t,e){let n=this.cache,r=t.length,o=ec(e,r);Je(n,o)||(i.uniform1iv(this.addr,o),$e(n,o));let a;this.type===i.SAMPLER_2D_SHADOW?a=nc(Jd):a=Zd;for(let l=0;l!==r;++l)e.setTexture2D(t[l]||a,o[l])}function v1(i,t,e){let n=this.cache,r=t.length,o=ec(e,r);Je(n,o)||(i.uniform1iv(this.addr,o),$e(n,o));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||jd,o[a])}function M1(i,t,e){let n=this.cache,r=t.length,o=ec(e,r);Je(n,o)||(i.uniform1iv(this.addr,o),$e(n,o));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=nc($d):a=Qd;for(let l=0;l!==r;++l)e.setTextureCube(t[l]||a,o[l])}function S1(i,t,e){let n=this.cache,r=t.length,o=ec(e,r);Je(n,o)||(i.uniform1iv(this.addr,o),$e(n,o));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||Kd,o[a])}function b1(i){switch(i){case 5126:return s1;case 35664:return r1;case 35665:return o1;case 35666:return a1;case 35674:return l1;case 35675:return c1;case 35676:return h1;case 5124:case 35670:return u1;case 35667:case 35671:return f1;case 35668:case 35672:return d1;case 35669:case 35673:return p1;case 5125:return m1;case 36294:return g1;case 36295:return _1;case 36296:return x1;case 35678:case 36198:case 36298:case 36306:case 35682:return y1;case 35679:case 36299:case 36307:return v1;case 35680:case 36300:case 36308:case 36293:return M1;case 36289:case 36303:case 36311:case 36292:return S1}}function Ld(i,t){i.seq.push(t),i.map[t.id]=t}function w1(i,t,e){let n=i.name,r=n.length;for(Fh.lastIndex=0;;){let o=Fh.exec(n),a=Fh.lastIndex,l=o[1],c=o[2]==="]",u=o[3];if(c&&(l=l|0),u===void 0||u==="["&&a+2===r){Ld(e,u===void 0?new zh(l,i,t):new kh(l,i,t));break}else{let p=e.map[l];p===void 0&&(p=new Gh(l),Ld(e,p)),e=p}}}function Dd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function E1(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let a=r;a<o;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}function R1(i){me._getMatrix(Nd,me.workingColorSpace,i);let t=`mat3( ${Nd.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case Kr:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ud(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),o=(i.getShaderInfoLog(t)||"").trim();if(n&&o==="")return"";let a=/ERROR: 0:(\d+)/.exec(o);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+o+`

`+E1(i.getShaderSource(t),l)}else return o}function C1(i,t){let e=R1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function P1(i,t){let e=I1[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function L1(){me.getLuminanceCoefficients($l);let i=$l.x.toFixed(4),t=$l.y.toFixed(4),e=$l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oo).join(`
`)}function N1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function U1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let o=i.getActiveAttrib(t,r),a=o.name,l=1;o.type===i.FLOAT_MAT2&&(l=2),o.type===i.FLOAT_MAT3&&(l=3),o.type===i.FLOAT_MAT4&&(l=4),e[a]={type:o.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function Oo(i){return i!==""}function Fd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Od(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Vh(i){return i.replace(F1,O1)}function O1(i,t){let e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Vh(e)}function Bd(i){return i.replace(B1,z1)}function z1(i,t,e,n){let r="";for(let o=parseInt(t);o<parseInt(e);o++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function zd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function G1(i){return k1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function H1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":V1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function X1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":W1[i.combine]||"ENVMAP_BLENDING_NONE"}function q1(i,t,e,n){let r=i.getContext(),o=e.defines,a=e.vertexShader,l=e.fragmentShader,c=G1(e),u=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=H1(e),p=X1(e),h=D1(e),d=N1(o),m=r.createProgram(),x,g,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Oo).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Oo).join(`
`),g.length>0&&(g+=`
`)):(x=[zd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oo).join(`
`),g=[zd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?ue.tonemapping_pars_fragment:"",e.toneMapping!==yi?P1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,C1("linearToOutputTexel",e.outputColorSpace),L1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Oo).join(`
`)),a=Vh(a),a=Fd(a,e),a=Od(a,e),l=Vh(l),l=Fd(l,e),l=Od(l,e),a=Bd(a),l=Bd(l),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=_+x+a,b=_+g+l,S=Dd(r,r.VERTEX_SHADER,M),w=Dd(r,r.FRAGMENT_SHADER,b);r.attachShader(m,S),r.attachShader(m,w),e.index0AttributeName!==void 0?r.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function T(A){if(i.debug.checkShaderErrors){let I=r.getProgramInfoLog(m)||"",U=r.getShaderInfoLog(S)||"",L=r.getShaderInfoLog(w)||"",D=I.trim(),N=U.trim(),k=L.trim(),G=!0,Z=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,m,S,w);else{let X=Ud(r,S,"vertex"),Q=Ud(r,w,"fragment");qt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+X+`
`+Q)}else D!==""?Zt("WebGLProgram: Program Info Log:",D):(N===""||k==="")&&(Z=!1);Z&&(A.diagnostics={runnable:G,programLog:D,vertexShader:{log:N,prefix:x},fragmentShader:{log:k,prefix:g}})}r.deleteShader(S),r.deleteShader(w),y=new br(r,m),v=U1(r,m)}let y;this.getUniforms=function(){return y===void 0&&T(this),y};let v;this.getAttributes=function(){return v===void 0&&T(this),v};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(m,T1)),C},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=A1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=w,this}function Z1(i){return i===os||i===Do||i===No}function J1(i,t,e,n,r,o){let a=new cr,l=new Hh,c=new Set,u=[],f=new Map,p=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,v,C,A,I,U){let L=A.fog,D=I.geometry,N=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,k=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,G=t.get(y.envMap||N,k),Z=h[y.type],X=n.precision;y.precision!==null&&(X=n.getMaxPrecision(y.precision),X!==y.precision&&Zt("WebGLProgram.getParameters:",y.precision,"not supported, using",X,"instead."));let Q=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ut=Q!==void 0?Q.length:0,St=0;D.morphAttributes.position!==void 0&&(St=1),D.morphAttributes.normal!==void 0&&(St=2),D.morphAttributes.color!==void 0&&(St=3);let pt,H,st,bt;if(Z){let Rt=Si[Z];pt=Rt.vertexShader,H=Rt.fragmentShader}else{pt=y.vertexShader,H=y.fragmentShader;let Rt=l.getVertexShaderStage(y),ce=l.getFragmentShaderStage(y);l.update(y,Rt,ce),st=Rt.id,bt=ce.id}let kt=i.getRenderTarget(),rt=i.state.buffers.depth.getReversed(),ht=I.isInstancedMesh===!0,it=I.isBatchedMesh===!0,Lt=!!y.map,ne=!!y.matcap,jt=!!G,et=jt&&G.isPMREMTexture===!0,_t=!!y.aoMap,lt=!!y.lightMap,It=!!y.bumpMap&&y.wireframe===!1,mt=!!y.normalMap,Jt=!!y.displacementMap,Bt=!!y.emissiveMap,Nt=!!y.metalnessMap,oe=!!y.roughnessMap,le=y.anisotropy>0,O=y.clearcoat>0,xe=y.diffuseRoughness>0,te=y.dispersion>0,de=y.retroreflectivity>0,ft=y.iridescence>0,ve=y.sheen>0,Ht=y.transmission>0,$t=le&&!!y.anisotropyMap,P=O&&!!y.clearcoatMap,E=O&&!!y.clearcoatNormalMap,V=O&&!!y.clearcoatRoughnessMap,nt=xe&&!!y.diffuseRoughnessMap,tt=ft&&!!y.iridescenceMap,xt=ft&&!!y.iridescenceThicknessMap,yt=ve&&!!y.sheenColorMap,j=ve&&!!y.sheenRoughnessMap,J=!!y.specularMap,dt=!!y.specularColorMap,Dt=!!y.specularIntensityMap,F=Ht&&!!y.transmissionMap,K=Ht&&!!y.thicknessMap,ot=!!y.gradientMap,gt=!!y.alphaMap,Tt=y.alphaTest>0,Et=!!y.alphaHash,Kt=!!y.extensions,at=yi;y.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(at=i.toneMapping);let ae=et?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Vt={shaderID:Z,shaderType:y.type,shaderName:y.name,vertexShader:pt,fragmentShader:H,defines:y.defines,customVertexShaderID:st,customFragmentShaderID:bt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:X,batching:it,batchingColor:it&&I._colorsTexture!==null,instancing:ht,instancingColor:ht&&I.instanceColor!==null,instancingMorph:ht&&I.morphTexture!==null,outputColorSpace:kt===null?i.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Lt,matcap:ne,envMap:jt,envMapMode:jt&&G.mapping,envMapPMREM:et,envMapMaxLod:et?ae.length-1:null,envMapSize:et?ae[0].width:null,aoMap:_t,lightMap:lt,bumpMap:It,normalMap:mt,displacementMap:Jt,emissiveMap:Bt,normalMapObjectSpace:mt&&y.normalMapType===ed,normalMapTangentSpace:mt&&y.normalMapType===Zl,packedNormalMap:mt&&y.normalMapType===Zl&&Z1(y.normalMap.format),metalnessMap:Nt,roughnessMap:oe,anisotropy:le,anisotropyMap:$t,clearcoat:O,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:V,diffuseRoughness:xe,diffuseRoughnessMap:nt,dispersion:te,retroreflection:de,iridescence:ft,iridescenceMap:tt,iridescenceThicknessMap:xt,sheen:ve,sheenColorMap:yt,sheenRoughnessMap:j,specularMap:J,specularColorMap:dt,specularIntensityMap:Dt,transmission:Ht,transmissionMap:F,thicknessMap:K,gradientMap:ot,opaque:y.transparent===!1&&y.blending===vr&&y.alphaToCoverage===!1,alphaMap:gt,alphaTest:Tt,alphaHash:Et,combine:y.combine,mapUv:Lt&&d(y.map.channel),aoMapUv:_t&&d(y.aoMap.channel),lightMapUv:lt&&d(y.lightMap.channel),bumpMapUv:It&&d(y.bumpMap.channel),normalMapUv:mt&&d(y.normalMap.channel),displacementMapUv:Jt&&d(y.displacementMap.channel),emissiveMapUv:Bt&&d(y.emissiveMap.channel),metalnessMapUv:Nt&&d(y.metalnessMap.channel),roughnessMapUv:oe&&d(y.roughnessMap.channel),anisotropyMapUv:$t&&d(y.anisotropyMap.channel),clearcoatMapUv:P&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(y.sheenRoughnessMap.channel),specularMapUv:J&&d(y.specularMap.channel),specularColorMapUv:dt&&d(y.specularColorMap.channel),specularIntensityMapUv:Dt&&d(y.specularIntensityMap.channel),transmissionMapUv:F&&d(y.transmissionMap.channel),thicknessMapUv:K&&d(y.thicknessMap.channel),alphaMapUv:gt&&d(y.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(mt||le),vertexNormals:!!D.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&(Lt||gt),fog:!!L,useFog:y.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||D.attributes.normal===void 0&&mt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:rt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:St,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Rt=>Rt.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,decodeVideoTexture:Lt&&y.map.isVideoTexture===!0&&me.getTransfer(y.map.colorSpace)===we,decodeVideoTextureEmissive:Bt&&y.emissiveMap.isVideoTexture===!0&&me.getTransfer(y.emissiveMap.colorSpace)===we,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Bn,flipSided:y.side===xn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Kt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&y.extensions.multiDraw===!0||it)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Vt.vertexUv1s=c.has(1),Vt.vertexUv2s=c.has(2),Vt.vertexUv3s=c.has(3),c.clear(),Vt}function x(y){let v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(let C in y.defines)v.push(C),v.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(g(v,y),_(v,y)),v.push(y.customProgramCacheKey),v.join()}function g(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapPMREM),y.push(v.envMapMaxLod),y.push(v.envMapSize),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.diffuseRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.numSunLights),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numSunLightShadows),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbeGrids),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function _(y,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function M(y){let v=h[y.type],C;if(v){let A=Si[v];C=vd.clone(A.uniforms)}else C=y.uniforms;return C}function b(y,v){let C=f.get(v);return C!==void 0?++C.usedTimes:(C=new q1(i,v,y,r),u.push(C),f.set(v,C)),C}function S(y){if(--y.usedTimes===0){let v=u.indexOf(y);u[v]=u[u.length-1],u.pop(),f.delete(y.cacheKey),y.destroy()}}function w(y){l.remove(y)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:M,acquireProgram:b,releaseProgram:S,releaseShaderCache:w,programs:u,dispose:T}}function $1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function r(a,l,c){i.get(a)[l]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:o}}function K1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function kd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Gd(){let i=[],t=0,e=[],n=[],r=[];function o(){t=0,e.length=0,n.length=0,r.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function l(h,d,m,x,g,_){let M=i[t];return M===void 0?(M={id:h.id,object:h,geometry:d,material:m,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:g,group:_},i[t]=M):(M.id=h.id,M.object=h,M.geometry=d,M.material=m,M.materialVariant=a(h),M.groupOrder=x,M.renderOrder=h.renderOrder,M.z=g,M.group=_),t++,M}function c(h,d,m,x,g,_,M){M.reversedDepth===!0&&(g=-g);let b=l(h,d,m,x,g,_);m.transmission>0?n.push(b):m.transparent===!0?r.push(b):e.push(b)}function u(h,d,m,x,g,_){let M=l(h,d,m,x,g,_);m.transmission>0?n.unshift(M):m.transparent===!0?r.unshift(M):e.unshift(M)}function f(h,d){e.length>1&&e.sort(h||K1),n.length>1&&n.sort(d||kd),r.length>1&&r.sort(d||kd)}function p(){for(let h=t,d=i.length;h<d;h++){let m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:r,init:o,push:c,unshift:u,finish:p,sort:f}}function j1(){let i=new WeakMap;function t(n,r){let o=i.get(n),a;return o===void 0?(a=new Gd,i.set(n,[a])):r>=o.length?(a=new Gd,o.push(a)):a=o[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Q1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new ee};break;case"SpotLight":e={position:new B,direction:new B,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function ty(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function ny(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function iy(i){let t=new Q1,e=ty(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new B,o=new Se,a=new Se;function l(u){let f=0,p=0,h=0,d=0,m=0,x=0,g=0,_=0,M=0,b=0,S=0,w=0,T=0,y=0,v=0,C=0;u.sort(ny);for(let I=0,U=u.length;I<U;I++){let L=u[I],D=L.color,N=L.intensity,k=L.distance,G=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===os?G=L.shadow.map.texture:G=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)f+=D.r*N,p+=D.g*N,h+=D.b*N;else if(L.isSunLight){let Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,Q=e.get(L);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[m]=Q,n.sunShadowMap[m]=G;let ut=X.getViewportCount();for(let St=0;St<ut;St++)n.sunShadowMatrix[x+St]=X.getMatrix(St),n.sunShadowCascade[x+St]=X._cascadeData[St];x+=ut,m++}n.sun[d]=Z,d++}else if(L.isDirectionalLight){let Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,Q=e.get(L);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,n.directionalShadow[g]=Q,n.directionalShadowMap[g]=G,n.directionalShadowMatrix[g]=L.shadow.matrix,w++}n.directional[g]=Z,g++}else if(L.isSpotLight){let Z=t.get(L);Z.position.setFromMatrixPosition(L.matrixWorld),Z.color.copy(D).multiplyScalar(N),Z.distance=k,Z.coneCos=Math.cos(L.angle),Z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Z.decay=L.decay,n.spot[M]=Z;let X=L.shadow;if(L.map&&(n.spotLightMap[v]=L.map,v++,X.updateMatrices(L),L.castShadow&&C++),n.spotLightMatrix[M]=X.matrix,L.castShadow){let Q=e.get(L);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,n.spotShadow[M]=Q,n.spotShadowMap[M]=G,y++}M++}else if(L.isRectAreaLight){let Z=t.get(L);Z.color.copy(D).multiplyScalar(N),Z.halfWidth.set(L.width*.5,0,0),Z.halfHeight.set(0,L.height*.5,0),n.rectArea[b]=Z,b++}else if(L.isPointLight){let Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),Z.distance=L.distance,Z.decay=L.decay,L.castShadow){let X=L.shadow,Q=e.get(L);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,Q.shadowCameraNear=X.camera.near,Q.shadowCameraFar=X.camera.far,n.pointShadow[_]=Q,n.pointShadowMap[_]=G,n.pointShadowMatrix[_]=L.shadow.matrix,T++}n.point[_]=Z,_++}else if(L.isHemisphereLight){let Z=t.get(L);Z.skyColor.copy(L.color).multiplyScalar(N),Z.groundColor.copy(L.groundColor).multiplyScalar(N),n.hemi[S]=Z,S++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=p,n.ambient[2]=h;let A=n.hash;(A.sunLength!==d||A.directionalLength!==g||A.pointLength!==_||A.spotLength!==M||A.rectAreaLength!==b||A.hemiLength!==S||A.numSunShadows!==m||A.numDirectionalShadows!==w||A.numPointShadows!==T||A.numSpotShadows!==y||A.numSpotMaps!==v)&&(n.sun.length=d,n.directional.length=g,n.spot.length=M,n.rectArea.length=b,n.point.length=_,n.hemi.length=S,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+v-C,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=C,A.sunLength=d,A.directionalLength=g,A.pointLength=_,A.spotLength=M,A.rectAreaLength=b,A.hemiLength=S,A.numSunShadows=m,A.numDirectionalShadows=w,A.numPointShadows=T,A.numSpotShadows=y,A.numSpotMaps=v,n.version=ey++)}function c(u,f){let p=0,h=0,d=0,m=0,x=0,g=0,_=f.matrixWorldInverse;for(let M=0,b=u.length;M<b;M++){let S=u[M];if(S.isSunLight){let w=n.sun[p];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(_),p++}else if(S.isDirectionalLight){let w=n.directional[h];w.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(_),h++}else if(S.isSpotLight){let w=n.spot[m];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(_),w.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(_),m++}else if(S.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(_),a.identity(),o.copy(S.matrixWorld),o.premultiply(_),a.extractRotation(o),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(_),d++}else if(S.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(_),g++}}}return{setup:l,setupView:c,state:n}}function Vd(i){let t=new iy(i),e=[],n=[],r=[];function o(p){f.camera=p,e.length=0,n.length=0,r.length=0}function a(p){p.isLightProbeGrid?r.push(p):e.push(p)}function l(p){n.push(p)}function c(){t.setup(e),r.sort((p,h)=>p.priority-h.priority||p.id-h.id)}function u(p){t.setupView(e,p)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:f,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:l}}function sy(i){let t=new WeakMap;function e(r,o=0){let a=t.get(r),l;return a===void 0?(l=new Vd(i),t.set(r,[l])):o>=a.length?(l=new Vd(i),a.push(l)):l=a[o],l}function n(){t=new WeakMap}return{get:e,dispose:n}}function cy(i,t,e){let n=new Qi,r=new ct,o=new ct,a=new Re,l=new Ka,c=new ja,u={},f=e.maxTextureSize,p={[ss]:xn,[xn]:ss,[Bn]:Bn},h=new gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:ry,fragmentShader:oy}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ge;m.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new nn(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Is;let _=this.type;this.render=function(T,y,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Lf&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Is);let C=i.getRenderTarget(),A=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Ps),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let L=_!==this.type;L&&y.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(N=>N.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,N=T.length;D<N;D++){let k=T[D],G=k.shadow;if(G===void 0){Zt("WebGLShadowMap:",k,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);let Z=G.getFrameExtents();r.multiply(Z),o.copy(G.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(o.x=Math.floor(f/Z.x),r.x=o.x*Z.x,G.mapSize.x=o.x),r.y>f&&(o.y=Math.floor(f/Z.y),r.y=o.y*Z.y,G.mapSize.y=o.y));let X=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=X,G.map===null||L===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===yr){if(k.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new cn(r.x,r.y,{format:os,type:Kn,minFilter:gn,magFilter:gn,generateMipmaps:!1}),G.map.texture.name=k.name+".shadowMap",G.map.depthTexture=new Ni(r.x,r.y,yn),G.map.depthTexture.name=k.name+".shadowMapDepth",G.map.depthTexture.format=hi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Be,G.map.depthTexture.magFilter=Be}else k.isPointLight?(G.map=new Bo(r.x),G.map.depthTexture=new ro(r.x,$n)):(G.map=new cn(r.x,r.y),G.map.depthTexture=new Ni(r.x,r.y,$n)),G.map.depthTexture.name=k.name+".shadowMap",G.map.depthTexture.format=hi,this.type===Is?(G.map.depthTexture.compareFunction=X?wh:bh,G.map.depthTexture.minFilter=gn,G.map.depthTexture.magFilter=gn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Be,G.map.depthTexture.magFilter=Be);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==r.x||G.map.height!==r.y)&&G.map.setSize(r.x,r.y);let Q=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();k.isPointLight!==!0&&G.updateMatrices(k,v);let ut=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:v.layers;for(let St=0;St<Q;St++){let pt=G.getCamera(St);if(k.isPointLight){let H=G.camera,st=G.matrix,bt=k.distance||H.far;bt!==H.far&&(H.far=bt,H.updateProjectionMatrix()),Fo.setFromMatrixPosition(k.matrixWorld),H.position.copy(Fo),Oh.copy(H.position),Oh.add(ay[St]),H.up.copy(ly[St]),H.lookAt(Oh),H.updateMatrixWorld(),st.makeTranslation(-Fo.x,-Fo.y,-Fo.z),Hd.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Hd,H.coordinateSystem,H.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,St),i.clear();else{St===0&&(i.setRenderTarget(G.map),i.clear());let H=G.getViewport(St);a.set(o.x*H.x,o.y*H.y,o.x*H.z,o.y*H.w),U.viewport(a)}n=G.getFrustum(St),S(y,v,pt,k,ut,this.type)}G.isPointLightShadow!==!0&&this.type===yr&&M(G,v),G.needsUpdate=!1}_=this.type,g.needsUpdate=!1,i.setRenderTarget(C,A,I)};function M(T,y){let v=t.update(x);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new cn(r.x,r.y,{format:os,type:Kn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(y,null,v,h,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(y,null,v,d,x,null)}function b(T,y,v,C){let A=null,I=v.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)A=I;else if(A=v.isPointLight===!0?c:l,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let U=A.uuid,L=y.uuid,D=u[U];D===void 0&&(D={},u[U]=D);let N=D[L];N===void 0&&(N=A.clone(),D[L]=N,y.addEventListener("dispose",w)),A=N}if(A.visible=y.visible,A.wireframe=y.wireframe,C===yr?A.side=y.shadowSide!==null?y.shadowSide:y.side:A.side=y.shadowSide!==null?y.shadowSide:p[y.side],A.alphaMap=y.alphaMap,A.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,A.map=y.map,A.clipShadows=y.clipShadows,A.clippingPlanes=y.clippingPlanes,A.clipIntersection=y.clipIntersection,A.displacementMap=y.displacementMap,A.displacementScale=y.displacementScale,A.displacementBias=y.displacementBias,A.wireframeLinewidth=y.wireframeLinewidth,A.linewidth=y.linewidth,v.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=i.properties.get(A);U.light=v}return A}function S(T,y,v,C,A,I){if(T.visible===!1)return;if(T.layers.test(A)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&I===yr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,T.matrixWorld);let D=t.update(T),N=T.material;if(Array.isArray(N)){let k=D.groups;for(let G=0,Z=k.length;G<Z;G++){let X=k[G],Q=N[X.materialIndex];if(Q&&Q.visible){let ut=b(T,Q,C,I);T.onBeforeShadow(i,T,y,v,D,ut,X),i.renderBufferDirect(v,null,D,ut,T,X),T.onAfterShadow(i,T,y,v,D,ut,X)}}}else if(N.visible){let k=b(T,N,C,I);T.onBeforeShadow(i,T,y,v,D,k,null),i.renderBufferDirect(v,null,D,k,T,null),T.onAfterShadow(i,T,y,v,D,k,null)}}let L=T.children;for(let D=0,N=L.length;D<N;D++)S(L[D],y,v,C,A,I)}function w(T){T.target.removeEventListener("dispose",w);for(let v in u){let C=u[v],A=T.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function hy(i,t){function e(){let F=!1,K=new Re,ot=null,gt=new Re(0,0,0,0);return{setMask:function(Tt){ot!==Tt&&!F&&(i.colorMask(Tt,Tt,Tt,Tt),ot=Tt)},setLocked:function(Tt){F=Tt},setClear:function(Tt,Et,Kt,at,ae){ae===!0&&(Tt*=at,Et*=at,Kt*=at),K.set(Tt,Et,Kt,at),gt.equals(K)===!1&&(i.clearColor(Tt,Et,Kt,at),gt.copy(K))},reset:function(){F=!1,ot=null,gt.set(-1,0,0,0)}}}function n(){let F=!1,K=!1,ot=null,gt=null,Tt=null;return{setReversed:function(Et){if(K!==Et){let Kt=t.get("EXT_clip_control");Et?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),K=Et;let at=Tt;Tt=null,this.setClear(at)}},getReversed:function(){return K},setTest:function(Et){Et?rt(i.DEPTH_TEST):ht(i.DEPTH_TEST)},setMask:function(Et){ot!==Et&&!F&&(i.depthMask(Et),ot=Et)},setFunc:function(Et){if(K&&(Et=fd[Et]),gt!==Et){switch(Et){case Ia:i.depthFunc(i.NEVER);break;case Pa:i.depthFunc(i.ALWAYS);break;case La:i.depthFunc(i.LESS);break;case sr:i.depthFunc(i.LEQUAL);break;case Da:i.depthFunc(i.EQUAL);break;case Na:i.depthFunc(i.GEQUAL);break;case Ua:i.depthFunc(i.GREATER);break;case Fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=Et}},setLocked:function(Et){F=Et},setClear:function(Et){Tt!==Et&&(Tt=Et,K&&(Et=1-Et),i.clearDepth(Et))},reset:function(){F=!1,ot=null,gt=null,Tt=null,K=!1}}}function r(){let F=!1,K=null,ot=null,gt=null,Tt=null,Et=null,Kt=null,at=null,ae=null;return{setTest:function(Vt){F||(Vt?rt(i.STENCIL_TEST):ht(i.STENCIL_TEST))},setMask:function(Vt){K!==Vt&&!F&&(i.stencilMask(Vt),K=Vt)},setFunc:function(Vt,Rt,ce){(ot!==Vt||gt!==Rt||Tt!==ce)&&(i.stencilFunc(Vt,Rt,ce),ot=Vt,gt=Rt,Tt=ce)},setOp:function(Vt,Rt,ce){(Et!==Vt||Kt!==Rt||at!==ce)&&(i.stencilOp(Vt,Rt,ce),Et=Vt,Kt=Rt,at=ce)},setLocked:function(Vt){F=Vt},setClear:function(Vt){ae!==Vt&&(i.clearStencil(Vt),ae=Vt)},reset:function(){F=!1,K=null,ot=null,gt=null,Tt=null,Et=null,Kt=null,at=null,ae=null}}}let o=new e,a=new n,l=new r,c={},u=new WeakMap,f={},p={},h={},d=new WeakMap,m=[],x=null,g=!1,_=null,M=null,b=null,S=null,w=null,T=null,y=null,v=new ee(0,0,0),C=0,A=!1,I=null,U=null,L=null,D=null,N=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Z=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=Z>=1):X.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=Z>=2);let Q=null,ut={},St=i.getParameter(i.SCISSOR_BOX),pt=i.getParameter(i.VIEWPORT),H=new Re().fromArray(St),st=new Re().fromArray(pt);function bt(F,K,ot,gt){let Tt=new Uint8Array(4),Et=i.createTexture();i.bindTexture(F,Et),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Kt=0;Kt<ot;Kt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(K+Kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return Et}let kt={};kt[i.TEXTURE_2D]=bt(i.TEXTURE_2D,i.TEXTURE_2D,1),kt[i.TEXTURE_CUBE_MAP]=bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[i.TEXTURE_2D_ARRAY]=bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),kt[i.TEXTURE_3D]=bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),l.setClear(0),rt(i.DEPTH_TEST),a.setFunc(sr),mt(!1),Jt(nh),rt(i.CULL_FACE),lt(Ps);function rt(F){f[F]!==!0&&(i.enable(F),f[F]=!0)}function ht(F){f[F]!==!1&&(i.disable(F),f[F]=!1)}function it(F,K){return F===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===K&&h[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),h[i.DRAW_FRAMEBUFFER]=K,h[i.READ_FRAMEBUFFER]=K,!0):h[F]===K?!1:(i.bindFramebuffer(F,K),h[F]=K,!0)}function Lt(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),h[F]||null}function ne(F,K){let ot=m,gt=!1;if(F){ot=d.get(K),ot===void 0&&(ot=[],d.set(K,ot));let Tt=F.textures;if(ot.length!==Tt.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let Et=0,Kt=Tt.length;Et<Kt;Et++)ot[Et]=i.COLOR_ATTACHMENT0+Et;ot.length=Tt.length,gt=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,gt=!0);gt&&i.drawBuffers(ot)}function jt(F){return x!==F?(i.useProgram(F),x=F,!0):!1}let et={[Ls]:i.FUNC_ADD,[Nf]:i.FUNC_SUBTRACT,[Uf]:i.FUNC_REVERSE_SUBTRACT};et[Ff]=i.MIN,et[Of]=i.MAX;let _t={[Bf]:i.ZERO,[zf]:i.ONE,[kf]:i.SRC_COLOR,[rh]:i.SRC_ALPHA,[qf]:i.SRC_ALPHA_SATURATE,[Wf]:i.DST_COLOR,[Vf]:i.DST_ALPHA,[Gf]:i.ONE_MINUS_SRC_COLOR,[oh]:i.ONE_MINUS_SRC_ALPHA,[Xf]:i.ONE_MINUS_DST_COLOR,[Hf]:i.ONE_MINUS_DST_ALPHA,[Yf]:i.CONSTANT_COLOR,[Zf]:i.ONE_MINUS_CONSTANT_COLOR,[Jf]:i.CONSTANT_ALPHA,[$f]:i.ONE_MINUS_CONSTANT_ALPHA};function lt(F,K,ot,gt,Tt,Et,Kt,at,ae,Vt){if(F===Ps){g===!0&&(ht(i.BLEND),g=!1);return}if(g===!1&&(rt(i.BLEND),g=!0),F!==Df){if(F!==_||Vt!==A){if((M!==Ls||w!==Ls)&&(i.blendEquation(i.FUNC_ADD),M=Ls,w=Ls),Vt)switch(F){case vr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ao:i.blendFunc(i.ONE,i.ONE);break;case ih:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:qt("WebGLState: Invalid blending: ",F);break}else switch(F){case vr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ao:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ih:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sh:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",F);break}b=null,S=null,T=null,y=null,v.set(0,0,0),C=0,_=F,A=Vt}return}Tt=Tt||K,Et=Et||ot,Kt=Kt||gt,(K!==M||Tt!==w)&&(i.blendEquationSeparate(et[K],et[Tt]),M=K,w=Tt),(ot!==b||gt!==S||Et!==T||Kt!==y)&&(i.blendFuncSeparate(_t[ot],_t[gt],_t[Et],_t[Kt]),b=ot,S=gt,T=Et,y=Kt),(at.equals(v)===!1||ae!==C)&&(i.blendColor(at.r,at.g,at.b,ae),v.copy(at),C=ae),_=F,A=!1}function It(F,K){F.side===Bn?ht(i.CULL_FACE):rt(i.CULL_FACE);let ot=F.side===xn;K&&(ot=!ot),mt(ot),F.blending===vr&&F.transparent===!1?lt(Ps):lt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),o.setMask(F.colorWrite);let gt=F.stencilWrite;l.setTest(gt),gt&&(l.setMask(F.stencilWriteMask),l.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),l.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Nt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function mt(F){I!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),I=F)}function Jt(F){F!==If?(rt(i.CULL_FACE),F!==U&&(F===nh?i.cullFace(i.BACK):F===Pf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ht(i.CULL_FACE),U=F}function Bt(F){F!==L&&(G&&i.lineWidth(F),L=F)}function Nt(F,K,ot){F?(rt(i.POLYGON_OFFSET_FILL),(D!==K||N!==ot)&&(D=K,N=ot,a.getReversed()&&(K=-K,ot=-ot),i.polygonOffset(K,ot))):ht(i.POLYGON_OFFSET_FILL)}function oe(F){F?rt(i.SCISSOR_TEST):ht(i.SCISSOR_TEST)}function le(F){F===void 0&&(F=i.TEXTURE0+k-1),Q!==F&&(i.activeTexture(F),Q=F)}function O(F,K,ot){ot===void 0&&(Q===null?ot=i.TEXTURE0+k-1:ot=Q);let gt=ut[ot];gt===void 0&&(gt={type:void 0,texture:void 0},ut[ot]=gt),(gt.type!==F||gt.texture!==K)&&(Q!==ot&&(i.activeTexture(ot),Q=ot),i.bindTexture(F,K||kt[F]),gt.type=F,gt.texture=K)}function xe(){let F=ut[Q];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function te(){try{i.compressedTexImage2D(...arguments)}catch(F){qt("WebGLState:",F)}}function de(){try{i.compressedTexImage3D(...arguments)}catch(F){qt("WebGLState:",F)}}function ft(){try{i.texSubImage2D(...arguments)}catch(F){qt("WebGLState:",F)}}function ve(){try{i.texSubImage3D(...arguments)}catch(F){qt("WebGLState:",F)}}function Ht(){try{i.compressedTexSubImage2D(...arguments)}catch(F){qt("WebGLState:",F)}}function $t(){try{i.compressedTexSubImage3D(...arguments)}catch(F){qt("WebGLState:",F)}}function P(){try{i.texStorage2D(...arguments)}catch(F){qt("WebGLState:",F)}}function E(){try{i.texStorage3D(...arguments)}catch(F){qt("WebGLState:",F)}}function V(){try{i.texImage2D(...arguments)}catch(F){qt("WebGLState:",F)}}function nt(){try{i.texImage3D(...arguments)}catch(F){qt("WebGLState:",F)}}function tt(F){return p[F]!==void 0?p[F]:i.getParameter(F)}function xt(F,K){p[F]!==K&&(i.pixelStorei(F,K),p[F]=K)}function yt(F){H.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),H.copy(F))}function j(F){st.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),st.copy(F))}function J(F,K){let ot=u.get(K);ot===void 0&&(ot=new WeakMap,u.set(K,ot));let gt=ot.get(F);gt===void 0&&(gt=i.getUniformBlockIndex(K,F.name),i.uniformBlockBinding(K,gt,gt),ot.set(F,gt))}function dt(F,K,ot){let Tt=u.get(K).get(F);c[Tt]!==ot&&(i.bindBufferBase(i.UNIFORM_BUFFER,Tt,ot),c[Tt]=ot)}function Dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},p={},Q=null,ut={},h={},c={},d=new WeakMap,m=[],x=null,g=!1,_=null,M=null,b=null,S=null,w=null,T=null,y=null,v=new ee(0,0,0),C=0,A=!1,I=null,U=null,L=null,D=null,N=null,H.set(0,0,i.canvas.width,i.canvas.height),st.set(0,0,i.canvas.width,i.canvas.height),o.reset(),a.reset(),l.reset()}return{buffers:{color:o,depth:a,stencil:l},enable:rt,disable:ht,bindFramebuffer:it,getBoundFramebuffer:Lt,drawBuffers:ne,useProgram:jt,setBlending:lt,setMaterial:It,setFlipSided:mt,setCullFace:Jt,setLineWidth:Bt,setPolygonOffset:Nt,setScissorTest:oe,activeTexture:le,bindTexture:O,unbindTexture:xe,compressedTexImage2D:te,compressedTexImage3D:de,texImage2D:V,texImage3D:nt,pixelStorei:xt,getParameter:tt,updateUBOMapping:J,uniformBlockBinding:dt,texStorage2D:P,texStorage3D:E,texSubImage2D:ft,texSubImage3D:ve,compressedTexSubImage2D:Ht,compressedTexSubImage3D:$t,scissor:yt,viewport:j,reset:Dt}}function uy(i,t,e,n,r,o,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ct,f=new WeakMap,p=new Set,h,d=new WeakMap,m=new Set,x=new FinalizationRegistry(P=>m.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,E){return g?new OffscreenCanvas(P,E):jr("canvas")}function M(P,E,V){let nt=1,tt=$t(P);if((tt.width>V||tt.height>V)&&(nt=V/Math.max(tt.width,tt.height)),nt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let xt=Math.floor(nt*tt.width),yt=Math.floor(nt*tt.height);h===void 0&&(h=_(xt,yt));let j=E?_(xt,yt):h;return j.width=xt,j.height=yt,j.getContext("2d").drawImage(P,0,0,xt,yt),Zt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+xt+"x"+yt+")."),j}else return"data"in P&&Zt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),P;return P}function b(P){return P.type===yn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function S(P){i.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(P,E,V,nt,tt,xt=!1){if(P!==null){if(i[P]!==void 0)return i[P];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let yt;nt&&(yt=t.get("EXT_texture_norm16"),yt||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=E;if(E===i.RED&&(V===i.FLOAT&&(j=i.R32F),V===i.HALF_FLOAT&&(j=i.R16F),V===i.UNSIGNED_BYTE&&(j=i.R8),V===i.UNSIGNED_SHORT&&yt&&(j=yt.R16_EXT),V===i.SHORT&&yt&&(j=yt.R16_SNORM_EXT)),E===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.R8UI),V===i.UNSIGNED_SHORT&&(j=i.R16UI),V===i.UNSIGNED_INT&&(j=i.R32UI),V===i.BYTE&&(j=i.R8I),V===i.SHORT&&(j=i.R16I),V===i.INT&&(j=i.R32I)),E===i.RG&&(V===i.FLOAT&&(j=i.RG32F),V===i.HALF_FLOAT&&(j=i.RG16F),V===i.UNSIGNED_BYTE&&(j=i.RG8),V===i.UNSIGNED_SHORT&&yt&&(j=yt.RG16_EXT),V===i.SHORT&&yt&&(j=yt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RG8UI),V===i.UNSIGNED_SHORT&&(j=i.RG16UI),V===i.UNSIGNED_INT&&(j=i.RG32UI),V===i.BYTE&&(j=i.RG8I),V===i.SHORT&&(j=i.RG16I),V===i.INT&&(j=i.RG32I)),E===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGB8UI),V===i.UNSIGNED_SHORT&&(j=i.RGB16UI),V===i.UNSIGNED_INT&&(j=i.RGB32UI),V===i.BYTE&&(j=i.RGB8I),V===i.SHORT&&(j=i.RGB16I),V===i.INT&&(j=i.RGB32I)),E===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),V===i.UNSIGNED_INT&&(j=i.RGBA32UI),V===i.BYTE&&(j=i.RGBA8I),V===i.SHORT&&(j=i.RGBA16I),V===i.INT&&(j=i.RGBA32I)),E===i.RGB&&(V===i.UNSIGNED_SHORT&&yt&&(j=yt.RGB16_EXT),V===i.SHORT&&yt&&(j=yt.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),E===i.RGBA){let J=xt?Kr:me.getTransfer(tt);V===i.FLOAT&&(j=i.RGBA32F),V===i.HALF_FLOAT&&(j=i.RGBA16F),V===i.UNSIGNED_BYTE&&(j=J===we?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&yt&&(j=yt.RGBA16_EXT),V===i.SHORT&&yt&&(j=yt.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function y(P,E){let V;return P?E===null||E===$n||E===Ns?V=i.DEPTH24_STENCIL8:E===yn?V=i.DEPTH32F_STENCIL8:E===Mr&&(V=i.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===$n||E===Ns?V=i.DEPTH_COMPONENT24:E===yn?V=i.DEPTH_COMPONENT32F:E===Mr&&(V=i.DEPTH_COMPONENT16),V}function v(P,E){return b(P)===!0||P.isFramebufferTexture&&P.minFilter!==Be&&P.minFilter!==gn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function C(P){let E=new WeakRef(P);n.get(P).__ref=E,m.add(E),x.register(P,E,E)}function A(P){let E=n.get(P).__ref;E!==void 0&&(m.delete(E),x.unregister(E))}function I(P){L(P.target)}function U(P){D(P.target)}function L(P){P.removeEventListener("dispose",I),A(P),k(P),P.isVideoTexture&&f.delete(P),P.isHTMLTexture&&p.delete(P)}function D(P){P.removeEventListener("dispose",U),A(P),Z(P)}function N(){for(let P of m){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?D(E):L(E))}m.clear(),p.clear()}function k(P){let E=n.get(P);if(E.__webglInit===void 0)return;let V=P.source,nt=d.get(V);if(nt){let tt=nt[E.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&G(P),Object.keys(nt).length===0&&d.delete(V)}n.remove(P)}function G(P){let E=n.get(P);i.deleteTexture(E.__webglTexture);let V=P.source,nt=d.get(V);delete nt[E.__cacheKey],a.memory.textures--}function Z(P){let E=n.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let V=P.depthTexture;if(V&&V.renderTarget===P&&L(V),P.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(E.__webglFramebuffer[tt]))for(let xt=0;xt<E.__webglFramebuffer[tt].length;xt++)i.deleteFramebuffer(E.__webglFramebuffer[tt][xt]);else i.deleteFramebuffer(E.__webglFramebuffer[tt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[tt])}else{if(Array.isArray(E.__webglFramebuffer))for(let tt=0;tt<E.__webglFramebuffer.length;tt++)i.deleteFramebuffer(E.__webglFramebuffer[tt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let tt=0;tt<E.__webglColorRenderbuffer.length;tt++)E.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[tt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let nt=P.textures;for(let tt=0,xt=nt.length;tt<xt;tt++){let yt=n.get(nt[tt]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),a.memory.textures--),n.remove(nt[tt])}n.remove(P)}let X=0;function Q(){X=0}function ut(){return X}function St(P){X=P}function pt(){let P=X;return P>=r.maxTextures&&Zt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),X+=1,P}function H(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function st(P,E){let V=n.get(P);if(P.isVideoTexture&&ve(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&V.__version!==P.version){let nt=P.image;if(nt===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(V,P,E);return}}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+E)}function bt(P,E){let V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){lt(V,P,E);return}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+E)}function kt(P,E){let V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){lt(V,P,E);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+E)}function rt(P,E){let V=n.get(P);if(P.version>0&&V.__version!==P.version){It(V,P,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+E)}let ht={[Oa]:i.REPEAT,[ai]:i.CLAMP_TO_EDGE,[Ba]:i.MIRRORED_REPEAT},it={[Be]:i.NEAREST,[hl]:i.NEAREST_MIPMAP_NEAREST,[gh]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[Qf]:i.LINEAR_MIPMAP_NEAREST,[Ds]:i.LINEAR_MIPMAP_LINEAR},Lt={[id]:i.NEVER,[Th]:i.ALWAYS,[sd]:i.LESS,[bh]:i.LEQUAL,[rd]:i.EQUAL,[wh]:i.GEQUAL,[od]:i.GREATER,[ad]:i.NOTEQUAL};function ne(P,E){let V=E.magFilter,nt=E.minFilter;if(E.type===yn&&E.format!==hi&&E.format!==vi&&t.has("OES_texture_float_linear")===!1&&((V!==Be||nt!==Be&&nt!==hl)&&li("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Be,nt=nt!==Be&&nt!==gn&&E.mipmaps.length>0?hl:Be),i.texParameteri(P,i.TEXTURE_WRAP_S,ht[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ht[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ht[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,it[V]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,it[nt]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Lt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Be||E.minFilter!==gh&&E.minFilter!==Ds||E.type===yn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function jt(P,E){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",I),C(E));let nt=E.source,tt=d.get(nt);tt===void 0&&(tt={},d.set(nt,tt));let xt=H(E);if(xt!==P.__cacheKey){tt[xt]===void 0&&(tt[xt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),tt[xt].usedTimes++;let yt=tt[P.__cacheKey];yt!==void 0&&(tt[P.__cacheKey].usedTimes--,yt.usedTimes===0&&G(E)),P.__cacheKey=xt,P.__webglTexture=tt[xt].texture}return V}function et(P,E,V){return Math.floor(Math.floor(P/V)/E)}function _t(P,E,V,nt){let xt=P.updateRanges;if(xt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,V,nt,E.data);else{xt.sort((Dt,F)=>Dt.start-F.start);let yt=0;for(let Dt=1;Dt<xt.length;Dt++){let F=xt[yt],K=xt[Dt],ot=F.start+F.count,gt=et(K.start,E.width,4),Tt=et(F.start,E.width,4);K.start<=ot+1&&gt===Tt&&et(K.start+K.count-1,E.width,4)===gt?F.count=Math.max(F.count,K.start+K.count-F.start):(++yt,xt[yt]=K)}xt.length=yt+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Dt=0,F=xt.length;Dt<F;Dt++){let K=xt[Dt],ot=Math.floor(K.start/4),gt=Math.ceil(K.count/4),Tt=ot%E.width,Et=Math.floor(ot/E.width),Kt=gt,at=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Et),e.texSubImage2D(i.TEXTURE_2D,0,Tt,Et,Kt,at,V,nt,E.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt)}}function lt(P,E,V){let nt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(nt=i.TEXTURE_3D);let tt=jt(P,E),xt=E.source;e.bindTexture(nt,P.__webglTexture,i.TEXTURE0+V);let yt=n.get(xt);if(xt.version!==yt.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let at=me.getPrimaries(me.workingColorSpace),ae=E.colorSpace===Bi?null:me.getPrimaries(E.colorSpace),Vt=E.colorSpace===Bi||at===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let J=M(E.image,!1,r.maxTextureSize);J=Ht(E,J);let dt=o.convert(E.format,E.colorSpace),Dt=o.convert(E.type),F=T(E.internalFormat,dt,Dt,E.normalized,E.colorSpace,E.isVideoTexture);ne(nt,E);let K,ot=E.mipmaps,gt=E.isVideoTexture!==!0,Tt=yt.__version===void 0||tt===!0,Et=xt.dataReady,Kt=v(E,J);if(E.isDepthTexture)F=y(E.format===vi,E.type),Tt&&(gt?e.texStorage2D(i.TEXTURE_2D,1,F,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,F,J.width,J.height,0,dt,Dt,null));else if(E.isDataTexture)if(ot.length>0){gt&&Tt&&e.texStorage2D(i.TEXTURE_2D,Kt,F,ot[0].width,ot[0].height);for(let at=0,ae=ot.length;at<ae;at++)K=ot[at],gt?Et&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,K.width,K.height,dt,Dt,K.data):e.texImage2D(i.TEXTURE_2D,at,F,K.width,K.height,0,dt,Dt,K.data);E.generateMipmaps=!1}else gt?(Tt&&e.texStorage2D(i.TEXTURE_2D,Kt,F,J.width,J.height),Et&&_t(E,J,dt,Dt)):e.texImage2D(i.TEXTURE_2D,0,F,J.width,J.height,0,dt,Dt,J.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){gt&&Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,F,ot[0].width,ot[0].height,J.depth);for(let at=0,ae=ot.length;at<ae;at++)if(K=ot[at],E.format!==jn)if(dt!==null)if(gt){if(Et)if(E.layerUpdates.size>0){let Vt=Nh(K.width,K.height,E.format,E.type);for(let Rt of E.layerUpdates){let ce=K.data.subarray(Rt*Vt/K.data.BYTES_PER_ELEMENT,(Rt+1)*Vt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,Rt,K.width,K.height,1,dt,ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,K.width,K.height,J.depth,dt,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,F,K.width,K.height,J.depth,0,K.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?Et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,K.width,K.height,J.depth,dt,Dt,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,F,K.width,K.height,J.depth,0,dt,Dt,K.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{gt&&Tt&&e.texStorage2D(i.TEXTURE_2D,Kt,F,ot[0].width,ot[0].height);for(let at=0,ae=ot.length;at<ae;at++)K=ot[at],E.format!==jn?dt!==null?gt?Et&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,K.width,K.height,dt,K.data):e.compressedTexImage2D(i.TEXTURE_2D,at,F,K.width,K.height,0,K.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?Et&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,K.width,K.height,dt,Dt,K.data):e.texImage2D(i.TEXTURE_2D,at,F,K.width,K.height,0,dt,Dt,K.data)}else if(E.isDataArrayTexture)if(gt){if(Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,F,J.width,J.height,J.depth),Et)if(E.layerUpdates.size>0){let at=Nh(J.width,J.height,E.format,E.type);for(let ae of E.layerUpdates){let Vt=J.data.subarray(ae*at/J.data.BYTES_PER_ELEMENT,(ae+1)*at/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,J.width,J.height,1,dt,Dt,Vt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,dt,Dt,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,F,J.width,J.height,J.depth,0,dt,Dt,J.data);else if(E.isData3DTexture)gt?(Tt&&e.texStorage3D(i.TEXTURE_3D,Kt,F,J.width,J.height,J.depth),Et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,dt,Dt,J.data)):e.texImage3D(i.TEXTURE_3D,0,F,J.width,J.height,J.depth,0,dt,Dt,J.data);else if(E.isFramebufferTexture){if(Tt)if(gt)e.texStorage2D(i.TEXTURE_2D,Kt,F,J.width,J.height);else{let at=J.width,ae=J.height;for(let Vt=0;Vt<Kt;Vt++)e.texImage2D(i.TEXTURE_2D,Vt,F,at,ae,0,dt,Dt,null),at>>=1,ae>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let at=i.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==at){at.appendChild(J),p.add(E),at.onpaint=ce=>{let He=ce.changedElements;for(let Vn of p)He.includes(Vn.image)&&(Vn.needsUpdate=!0)},at.requestPaint();return}let ae;try{ae=at.getElementImageDefaultSize(J)}catch(ce){if(ce.name!=="InvalidStateError")throw ce;at.requestPaint();return}let Vt=Math.ceil(ae.width),Rt=Math.ceil(ae.height);if(Vt===0||Rt===0)return;(Tt||P.__width!==Vt||P.__height!==Rt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Vt,Rt,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=Vt,P.__height=Rt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Vt,height:Rt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ot.length>0){if(gt&&Tt){let at=$t(ot[0]);e.texStorage2D(i.TEXTURE_2D,Kt,F,at.width,at.height)}for(let at=0,ae=ot.length;at<ae;at++)K=ot[at],gt?Et&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,dt,Dt,K):e.texImage2D(i.TEXTURE_2D,at,F,dt,Dt,K);E.generateMipmaps=!1}else if(gt){if(Tt){let at=$t(J);e.texStorage2D(i.TEXTURE_2D,Kt,F,at.width,at.height)}Et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,Dt,J)}else e.texImage2D(i.TEXTURE_2D,0,F,dt,Dt,J);b(E)&&E.mipmapsAutoUpdate===!0&&S(nt),yt.__version=xt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function It(P,E,V){if(E.image.length!==6)return;let nt=jt(P,E),tt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+V);let xt=n.get(tt);if(tt.version!==xt.__version||nt===!0){e.activeTexture(i.TEXTURE0+V);let yt=me.getPrimaries(me.workingColorSpace),j=E.colorSpace===Bi?null:me.getPrimaries(E.colorSpace),J=E.colorSpace===Bi||yt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let dt=E.isCompressedTexture||E.image[0].isCompressedTexture,Dt=E.image[0]&&E.image[0].isDataTexture,F=[];for(let Rt=0;Rt<6;Rt++)!dt&&!Dt?F[Rt]=M(E.image[Rt],!0,r.maxCubemapSize):F[Rt]=Dt?E.image[Rt].image:E.image[Rt],F[Rt]=Ht(E,F[Rt]);let K=F[0],ot=o.convert(E.format,E.colorSpace),gt=o.convert(E.type),Tt=T(E.internalFormat,ot,gt,E.normalized,E.colorSpace),Et=E.isVideoTexture!==!0,Kt=xt.__version===void 0||nt===!0,at=tt.dataReady,ae=v(E,K);ne(i.TEXTURE_CUBE_MAP,E);let Vt;if(E.isDepthTexture){if(Tt=y(E.format===vi,E.type),Kt)if(Et)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Tt,K.width,K.height);else for(let Rt=0;Rt<6;Rt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,Tt,K.width,K.height,0,ot,gt,null)}else if(dt){Et&&Kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Tt,K.width,K.height);for(let Rt=0;Rt<6;Rt++){Vt=F[Rt].mipmaps;for(let ce=0;ce<Vt.length;ce++){let He=Vt[ce];E.format!==jn?ot!==null?Et?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ce,0,0,He.width,He.height,ot,He.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ce,Tt,He.width,He.height,0,He.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ce,0,0,He.width,He.height,ot,gt,He.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ce,Tt,He.width,He.height,0,ot,gt,He.data)}}}else{if(Vt=E.mipmaps,Et&&Kt){Vt.length>0&&ae++;let Rt=$t(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Tt,Rt.width,Rt.height)}for(let Rt=0;Rt<6;Rt++)if(Dt){Et?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,F[Rt].width,F[Rt].height,ot,gt,F[Rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,Tt,F[Rt].width,F[Rt].height,0,ot,gt,F[Rt].data);for(let ce=0;ce<Vt.length;ce++){let Vn=Vt[ce].image[Rt].image;Et?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ce+1,0,0,Vn.width,Vn.height,ot,gt,Vn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ce+1,Tt,Vn.width,Vn.height,0,ot,gt,Vn.data)}}else{Et?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,ot,gt,F[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,Tt,ot,gt,F[Rt]);for(let ce=0;ce<Vt.length;ce++){let He=Vt[ce];Et?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ce+1,0,0,ot,gt,He.image[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ce+1,Tt,ot,gt,He.image[Rt])}}}b(E)&&E.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),xt.__version=tt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function mt(P,E,V,nt,tt,xt){let yt=o.convert(V.format,V.colorSpace),j=o.convert(V.type),J=T(V.internalFormat,yt,j,V.normalized,V.colorSpace),dt=n.get(E),Dt=n.get(V);if(Dt.__renderTarget=E,!dt.__hasExternalTextures){let F=Math.max(1,E.width>>xt),K=Math.max(1,E.height>>xt);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,xt,J,F,K,E.depth,0,yt,j,null):e.texImage2D(tt,xt,J,F,K,0,yt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),ft(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,tt,Dt.__webglTexture,0,de(E)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,tt,Dt.__webglTexture,xt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Jt(P,E,V){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){let nt=E.depthTexture,tt=nt&&nt.isDepthTexture?nt.type:null,xt=y(E.stencilBuffer,tt),yt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ft(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(E),xt,E.width,E.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(E),xt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,xt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,P)}else{let nt=E.textures;for(let tt=0;tt<nt.length;tt++){let xt=nt[tt],yt=o.convert(xt.format,xt.colorSpace),j=o.convert(xt.type),J=T(xt.internalFormat,yt,j,xt.normalized,xt.colorSpace);ft(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(E),J,E.width,E.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(E),J,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,J,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Bt(P,E,V){let nt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(E.depthTexture);tt.__renderTarget=E;let xt=nt?E.depthTexture.image[0]:E.depthTexture.image;(!tt.__webglTexture||xt.width!==E.width||xt.height!==E.height)&&(xt.width=E.width,xt.height=E.height,E.depthTexture.needsUpdate=!0),nt?rt(E.depthTexture,0):st(E.depthTexture,0);let yt=tt.__webglTexture,j=de(E),J=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,dt=E.depthTexture.format===vi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===hi)ft(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,J,yt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,dt,J,yt,0);else if(E.depthTexture.format===vi)ft(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,J,yt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,dt,J,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Nt(P){let E=n.get(P),V=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let nt=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),nt){let tt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,nt.removeEventListener("dispose",tt)};nt.addEventListener("dispose",tt),E.__depthDisposeCallback=tt}E.__boundDepthTexture=nt}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(V)for(let nt=0;nt<6;nt++)Bt(E.__webglFramebuffer[nt],P,nt);else P.texture.mipmaps.length>0?Bt(E.__webglFramebuffer[0],P,0):Bt(E.__webglFramebuffer,P,0);else if(V){E.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[nt]),E.__webglDepthbuffer[nt]===void 0)E.__webglDepthbuffer[nt]=i.createRenderbuffer(),Jt(E.__webglDepthbuffer[nt],P,!1);else{let tt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=E.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,xt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Jt(E.__webglDepthbuffer,P,!1);else{let tt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(P,E,V){let nt=n.get(P);E!==void 0&&mt(nt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Nt(P)}function le(P){let E=P.texture,V=n.get(P),nt=n.get(E);P.addEventListener("dispose",U),C(P);let tt=P.textures,xt=P.isWebGLCubeRenderTarget===!0,yt=tt.length>1;if(yt||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=E.version,a.memory.textures++),xt){V.__webglFramebuffer=[];for(let j=0;j<6;j++)if(E.mipmaps.length>0){V.__webglFramebuffer[j]=[];for(let J=0;J<E.mipmaps.length;J++)V.__webglFramebuffer[j][J]=i.createFramebuffer()}else V.__webglFramebuffer[j]=i.createFramebuffer()}else{if(E.mipmaps.length>0){V.__webglFramebuffer=[];for(let j=0;j<E.mipmaps.length;j++)V.__webglFramebuffer[j]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(yt)for(let j=0,J=tt.length;j<J;j++){let dt=n.get(tt[j]);dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&ft(P)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let j=0;j<tt.length;j++){let J=tt[j];V.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[j]);let dt=o.convert(J.format,J.colorSpace),Dt=o.convert(J.type),F=T(J.internalFormat,dt,Dt,J.normalized,J.colorSpace,P.isXRRenderTarget===!0),K=de(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,F,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,V.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Jt(V.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xt){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),ne(i.TEXTURE_CUBE_MAP,E);for(let j=0;j<6;j++)if(E.mipmaps.length>0)for(let J=0;J<E.mipmaps.length;J++)mt(V.__webglFramebuffer[j][J],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,J);else mt(V.__webglFramebuffer[j],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);b(E)?S(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let j=0,J=tt.length;j<J;j++){let dt=tt[j],Dt=n.get(dt),F=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(F=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,Dt.__webglTexture),ne(F,dt),mt(V.__webglFramebuffer,P,dt,i.COLOR_ATTACHMENT0+j,F,0),b(dt)&&S(F)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(j=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,nt.__webglTexture),ne(j,E),E.mipmaps.length>0)for(let J=0;J<E.mipmaps.length;J++)mt(V.__webglFramebuffer[J],P,E,i.COLOR_ATTACHMENT0,j,J);else mt(V.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,j,0);b(E)?S(j):E.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&Nt(P)}function O(P){let E=P.textures;for(let V=0,nt=E.length;V<nt;V++){let tt=E[V];if(b(tt)&&tt.mipmapsAutoUpdate===!0){let xt=w(P),yt=n.get(tt).__webglTexture;e.bindTexture(xt,yt),S(xt),e.unbindTexture()}}}let xe=[];function te(P){if(P.samples>0){if(ft(P)===!1){let E=P.textures,V=P.width,nt=P.height,tt=i.COLOR_BUFFER_BIT,xt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(P),j=E.length>1;if(j)for(let dt=0;dt<E.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let dt=0;dt<E.length;dt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[dt]);let Dt=n.get(E[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Dt,0)}i.blitFramebuffer(0,0,V,nt,0,0,V,nt,tt,i.NEAREST),c===!0&&(xe.length=0,xe.push(i.COLOR_ATTACHMENT0+dt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&xe.push(xt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let dt=0;dt<E.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,yt.__webglColorRenderbuffer[dt]);let Dt=n.get(E[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,Dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function de(P){return Math.min(r.maxSamples,P.samples)}function ft(P){let E=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ve(P){let E=a.render.frame;f.get(P)!==E&&(f.set(P,E),P.update())}function Ht(P,E){let V=P.colorSpace,nt=P.format,tt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==$r&&V!==Bi&&(me.getTransfer(V)===we?(nt!==jn||tt!==Sn)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",V)),E}function $t(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(u.width=P.naturalWidth||P.width,u.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(u.width=P.displayWidth,u.height=P.displayHeight):(u.width=P.width,u.height=P.height),u}this.allocateTextureUnit=pt,this.resetTextureUnits=Q,this.getTextureUnits=ut,this.setTextureUnits=St,this.setTexture2D=st,this.setTexture2DArray=bt,this.setTexture3D=kt,this.setTextureCube=rt,this.rebindTextures=oe,this.setupRenderTarget=le,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=ft,this.dispose=N}function fy(i,t){function e(n,r=Bi){let o,a=me.getTransfer(r);if(n===Sn)return i.UNSIGNED_BYTE;if(n===fl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_h)return i.BYTE;if(n===xh)return i.SHORT;if(n===Mr)return i.UNSIGNED_SHORT;if(n===ul)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===Kn)return i.HALF_FLOAT;if(n===Mh)return i.ALPHA;if(n===Sh)return i.RGB;if(n===jn)return i.RGBA;if(n===hi)return i.DEPTH_COMPONENT;if(n===vi)return i.DEPTH_STENCIL;if(n===pl)return i.RED;if(n===ml)return i.RED_INTEGER;if(n===os)return i.RG;if(n===gl)return i.RG_INTEGER;if(n===_l)return i.RGBA_INTEGER;if(n===Co||n===Io||n===Po||n===Lo)if(a===we)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Co)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Io)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Po)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Co)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Io)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Po)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xl||n===yl||n===vl||n===Ml)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===xl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ml)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sl||n===bl||n===wl||n===Tl||n===Al||n===Do||n===El)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Sl||n===bl)return a===we?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===wl)return a===we?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(n===Tl)return o.COMPRESSED_R11_EAC;if(n===Al)return o.COMPRESSED_SIGNED_R11_EAC;if(n===Do)return o.COMPRESSED_RG11_EAC;if(n===El)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Gl)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Rl)return a===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cl)return a===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Il)return a===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pl)return a===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ll)return a===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dl)return a===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nl)return a===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ul)return a===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fl)return a===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ol)return a===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bl)return a===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zl)return a===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===kl)return a===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gl)return a===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vl||n===Hl||n===Wl)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Vl)return a===we?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xl||n===ql||n===No||n===Yl)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Xl)return o.COMPRESSED_RED_RGTC1_EXT;if(n===ql)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===No)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ns?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function gy(i,t){function e(g,_){g.matrixAutoUpdate===!0&&g.updateMatrix(),_.value.copy(g.matrix)}function n(g,_){_.color.getRGB(g.fogColor.value,Ph(i)),_.isFog?(g.fogNear.value=_.near,g.fogFar.value=_.far):_.isFogExp2&&(g.fogDensity.value=_.density)}function r(g,_,M,b,S){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?o(g,_):_.isMeshLambertMaterial?(o(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(o(g,_),p(g,_)):_.isMeshPhongMaterial?(o(g,_),f(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(o(g,_),h(g,_),_.isMeshPhysicalMaterial&&d(g,_,S)):_.isMeshMatcapMaterial?(o(g,_),m(g,_)):_.isMeshDepthMaterial?o(g,_):_.isMeshDistanceMaterial?(o(g,_),x(g,_)):_.isMeshNormalMaterial?o(g,_):_.isLineBasicMaterial?(a(g,_),_.isLineDashedMaterial&&l(g,_)):_.isPointsMaterial?c(g,_,M,b):_.isSpriteMaterial?u(g,_):_.isShadowMaterial?(g.color.value.copy(_.color),g.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function o(g,_){g.opacity.value=_.opacity,_.color&&g.diffuse.value.copy(_.color),_.emissive&&g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.bumpMap&&(g.bumpMap.value=_.bumpMap,e(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===xn&&(g.bumpScale.value*=-1)),_.normalMap&&(g.normalMap.value=_.normalMap,e(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===xn&&g.normalScale.value.negate()),_.displacementMap&&(g.displacementMap.value=_.displacementMap,e(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias),_.emissiveMap&&(g.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,g.emissiveMapTransform)),_.specularMap&&(g.specularMap.value=_.specularMap,e(_.specularMap,g.specularMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest);let M=t.get(_),b=M.envMap,S=M.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(my.makeRotationFromEuler(S)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(tp),g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio),_.lightMap&&(g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,g.lightMapTransform)),_.aoMap&&(g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,g.aoMapTransform))}function a(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform))}function l(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function c(g,_,M,b){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*M,g.scale.value=b*.5,_.map&&(g.map.value=_.map,e(_.map,g.uvTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function u(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function f(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,1e-4)}function p(g,_){_.gradientMap&&(g.gradientMap.value=_.gradientMap)}function h(g,_){g.metalness.value=_.metalness,_.metalnessMap&&(g.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,g.metalnessMapTransform)),g.roughness.value=_.roughness,_.roughnessMap&&(g.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,g.roughnessMapTransform)),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)}function d(g,_,M){g.ior.value=_.ior,_.diffuseRoughness>0&&(g.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),_.sheen>0&&(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(g.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,g.sheenColorMapTransform)),_.sheenRoughnessMap&&(g.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,g.sheenRoughnessMapTransform))),_.clearcoat>0&&(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(g.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,g.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(g.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===xn&&g.clearcoatNormalScale.value.negate())),_.dispersion>0&&(g.dispersion.value=_.dispersion),_.retroreflectivity>0&&(g.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(g.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,g.iridescenceMapTransform)),_.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),_.transmission>0&&(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),_.transmissionMap&&(g.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,g.transmissionMapTransform)),g.thickness.value=_.thickness,_.thicknessMap&&(g.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(g.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap&&(g.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,g.specularColorMapTransform)),_.specularIntensityMap&&(g.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,_){_.matcap&&(g.matcap.value=_.matcap)}function x(g,_){let M=t.get(_).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function _y(i,t,e,n){let r={},o={};function a(M,b){let S=b.program;n.uniformBlockBinding(M,S,r[M.id])}function l(M,b){let S=r[M.id];S===void 0&&(m(M),S=c(M),r[M.id]=S,M.addEventListener("dispose",g));let w=b.program;n.updateUBOMapping(M,w);let T=t.render.frame;o[M.id]!==T&&(u(M),o[M.id]=T)}function c(M){let b=i.createBuffer(),S=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function u(M){let b=r[M.id],S=M.uniforms,w=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,y=S.length;T<y;T++){let v=S[T];if(Array.isArray(v))for(let C=0,A=v.length;C<A;C++)f(v[C],T,C,w);else f(v,T,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,b,S,w){if(h(M,b,S,w)===!0){let T=M.__offset,y=M.value;if(Array.isArray(y)){let v=0;for(let C=0;C<y.length;C++){let A=y[C],I=x(A,!0);p(A,M.__data,v),v+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else p(y,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,M.__data)}}function p(M,b,S){typeof M=="number"||typeof M=="boolean"?b[S]=M:M.isMatrix3?(b[S]=M.elements[0],b[S+1]=M.elements[1],b[S+2]=M.elements[2],b[S+3]=0,b[S+4]=M.elements[3],b[S+5]=M.elements[4],b[S+6]=M.elements[5],b[S+7]=0,b[S+8]=M.elements[6],b[S+9]=M.elements[7],b[S+10]=M.elements[8],b[S+11]=0):ArrayBuffer.isView(M)?b.set(M.subarray(0,b.length-S),S):M.toArray(b,S)}function h(M,b,S,w){let T=M.value,y=b+"_"+S;if(Array.isArray(T)){w[y]===void 0&&(w[y]=[]);let v=w[y],C=!1;for(let A=0;A<T.length;A++)d(T[A],v,A)===!0&&(C=!0);return C}return d(T,w,y)}function d(M,b,S){if(b[S]===void 0)return typeof M=="number"||typeof M=="boolean"?b[S]=M:ArrayBuffer.isView(M)?b[S]=M.slice():b[S]=M.clone(),!0;{let w=b[S];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return b[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(w.equals(M)===!1)return w.copy(M),!0}}return!1}function m(M){let b=M.uniforms,S=0,w=16;for(let y=0,v=b.length;y<v;y++){let C=Array.isArray(b[y])?b[y]:[b[y]];for(let A=0,I=C.length;A<I;A++){let U=C[A],L=Array.isArray(U.value)?U.value:[U.value],D=Array.isArray(b[y])||Array.isArray(U.value),N=S;for(let G=0,Z=L.length;G<Z;G++){let X=L[G],Q=x(X,D),ut=S%w,St=ut%Q.boundary,pt=ut+St;S+=St,pt!==0&&w-pt<Q.storage&&(S+=w-pt),G===0&&(N=S),S+=Q.storage}let k=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new k((S-N)/Float32Array.BYTES_PER_ELEMENT),U.__offset=N}}let T=S%w;return T>0&&(S+=w-T),M.__size=S,M.__cache={},this}function x(M,b){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",M),b===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(M){let b=M.target;b.removeEventListener("dispose",g),i.deleteBuffer(r[b.id]),delete r[b.id],delete o[b.id]}function _(){for(let M in r)i.deleteBuffer(r[M]);r={},o={}}return{bind:a,update:l,dispose:_}}function yy(){return Mi===null&&(Mi=new no(xy,16,16,os,Kn),Mi.name="DFG_LUT",Mi.minFilter=gn,Mi.magFilter=gn,Mi.wrapS=ai,Mi.wrapT=ai,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}var D0,N0,U0,F0,O0,B0,z0,k0,G0,V0,H0,W0,X0,q0,Y0,Z0,J0,$0,K0,j0,Q0,tg,eg,ng,ig,sg,rg,og,ag,lg,cg,hg,ug,fg,dg,pg,mg,gg,_g,xg,yg,vg,Mg,Sg,bg,wg,Tg,Ag,Eg,Rg,Cg,Ig,Pg,Lg,Dg,Ng,Ug,Fg,Og,Bg,zg,kg,Gg,Vg,Hg,Wg,Xg,qg,Yg,Zg,Jg,$g,Kg,jg,Qg,t_,e_,n_,i_,s_,r_,o_,a_,l_,c_,h_,u_,f_,d_,p_,m_,g_,__,x_,y_,v_,M_,S_,b_,w_,T_,A_,E_,R_,C_,I_,P_,L_,D_,N_,U_,F_,O_,B_,z_,k_,G_,V_,H_,W_,X_,q_,Y_,Z_,J_,$_,K_,j_,Q_,tx,ex,nx,ix,sx,rx,ox,ax,lx,cx,hx,ux,ue,Bo,Kl,fx,Td,dx,Bh,Ct,Si,Jl,mx,Xd,Ad,Mx,Sx,qd,Yd,bx,wx,Tx,Ql,Fx,Zd,Jd,$d,Kd,jd,Qd,Ed,Rd,Cd,Id,Pd,zh,kh,Gh,Fh,br,T1,A1,Nd,I1,$l,F1,B1,k1,V1,W1,Y1,Hh,Wh,ey,ry,oy,ay,ly,Hd,Fo,Oh,dy,py,Xh,qh,my,tp,xy,Mi,tc,Os=Wn(()=>{Uh();Uh();D0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,N0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,U0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,F0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,O0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,B0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,z0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,k0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,G0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,V0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,H0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,W0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,X0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,q0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Y0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,j0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,ng=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,ig=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,sg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,og=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ag=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lg="gl_FragColor = linearToOutputTexel( gl_FragColor );",cg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ug=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,dg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,mg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_g=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,vg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,wg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Tg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ag=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Eg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ig=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Pg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Dg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ng=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Vg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Jg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$g=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Kg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,e_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,n_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,o_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,l_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,h_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,u_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,p_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,m_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,g_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,__=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,x_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,v_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,S_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,w_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,T_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,A_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,E_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,R_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,C_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,I_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,P_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,L_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,z_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,k_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,G_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,V_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,H_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,X_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,q_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Y_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Z_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,J_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,K_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,j_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Q_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,tx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ex=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ix=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ox=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ax=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,lx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,hx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ux=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ue={alphahash_fragment:D0,alphahash_pars_fragment:N0,alphamap_fragment:U0,alphamap_pars_fragment:F0,alphatest_fragment:O0,alphatest_pars_fragment:B0,aomap_fragment:z0,aomap_pars_fragment:k0,batching_pars_vertex:G0,batching_vertex:V0,begin_vertex:H0,beginnormal_vertex:W0,bsdfs:X0,iridescence_fragment:q0,bumpmap_pars_fragment:Y0,clipping_planes_fragment:Z0,clipping_planes_pars_fragment:J0,clipping_planes_pars_vertex:$0,clipping_planes_vertex:K0,color_fragment:j0,color_pars_fragment:Q0,color_pars_vertex:tg,color_vertex:eg,common:ng,defaultnormal_vertex:ig,displacementmap_pars_vertex:sg,displacementmap_vertex:rg,emissivemap_fragment:og,emissivemap_pars_fragment:ag,colorspace_fragment:lg,colorspace_pars_fragment:cg,envmap_fragment:hg,envmap_common_pars_fragment:ug,envmap_pars_fragment:fg,envmap_pars_vertex:dg,envmap_physical_pars_fragment:wg,envmap_vertex:pg,fog_vertex:mg,fog_pars_vertex:gg,fog_fragment:_g,fog_pars_fragment:xg,gradientmap_pars_fragment:yg,lightmap_pars_fragment:vg,lights_lambert_fragment:Mg,lights_lambert_pars_fragment:Sg,lights_pars_begin:bg,lights_toon_fragment:Tg,lights_toon_pars_fragment:Ag,lights_phong_fragment:Eg,lights_phong_pars_fragment:Rg,lights_physical_fragment:Cg,lights_physical_pars_fragment:Ig,lights_fragment_begin:Pg,lights_fragment_maps:Lg,lights_fragment_end:Dg,lightprobes_pars_fragment:Ng,logdepthbuf_fragment:Ug,logdepthbuf_pars_fragment:Fg,logdepthbuf_pars_vertex:Og,logdepthbuf_vertex:Bg,map_fragment:zg,map_pars_fragment:kg,map_particle_fragment:Gg,map_particle_pars_fragment:Vg,metalnessmap_fragment:Hg,metalnessmap_pars_fragment:Wg,morphinstance_vertex:Xg,morphcolor_vertex:qg,morphnormal_vertex:Yg,morphtarget_pars_vertex:Zg,morphtarget_vertex:Jg,normal_fragment_begin:$g,normal_fragment_maps:Kg,normal_pars_fragment:jg,normal_pars_vertex:Qg,normal_vertex:t_,normalmap_pars_fragment:e_,clearcoat_normal_fragment_begin:n_,clearcoat_normal_fragment_maps:i_,clearcoat_pars_fragment:s_,iridescence_pars_fragment:r_,opaque_fragment:o_,packing:a_,premultiplied_alpha_fragment:l_,project_vertex:c_,dithering_fragment:h_,dithering_pars_fragment:u_,roughnessmap_fragment:f_,roughnessmap_pars_fragment:d_,shadowmap_pars_fragment:p_,shadowmap_pars_vertex:m_,shadowmap_vertex:g_,shadowmask_pars_fragment:__,skinbase_vertex:x_,skinning_pars_vertex:y_,skinning_vertex:v_,skinnormal_vertex:M_,specularmap_fragment:S_,specularmap_pars_fragment:b_,tonemapping_fragment:w_,tonemapping_pars_fragment:T_,transmission_fragment:A_,transmission_pars_fragment:E_,uv_pars_fragment:R_,uv_pars_vertex:C_,uv_vertex:I_,worldpos_vertex:P_,background_vert:L_,background_frag:D_,backgroundCube_vert:N_,backgroundCube_frag:U_,cube_vert:F_,cube_frag:O_,depth_vert:B_,depth_frag:z_,distance_vert:k_,distance_frag:G_,equirect_vert:V_,equirect_frag:H_,linedashed_vert:W_,linedashed_frag:X_,meshbasic_vert:q_,meshbasic_frag:Y_,meshlambert_vert:Z_,meshlambert_frag:J_,meshmatcap_vert:$_,meshmatcap_frag:K_,meshnormal_vert:j_,meshnormal_frag:Q_,meshphong_vert:tx,meshphong_frag:ex,meshphysical_vert:nx,meshphysical_frag:ix,meshtoon_vert:sx,meshtoon_frag:rx,points_vert:ox,points_frag:ax,shadow_vert:lx,shadow_frag:cx,sprite_vert:hx,sprite_frag:ux},Bo=class extends cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new so(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new pi(5,5,5),o=new gi({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:Ps});o.uniforms.tEquirect.value=e;let a=new nn(r,o),l=e.minFilter;return e.minFilter===Ds&&(e.minFilter=gn),new xr(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let o=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(o)}},Kl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new xr(1,10,null),this._boxMesh=new nn(new pi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Oi||t.mapping===rs?(this._cubemapMaterial===null&&(this._cubemapMaterial=wd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let r=this._boxMesh,o=this._cubeCamera;r.material=n,o.renderTarget=t,o.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),o.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};fx=256,Td=256,dx=512,Bh=class{constructor(t){this._cubeMapGenerator=new Kl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let r=e*9-1,o=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(Uo(6/o),16),fx),l=Math.min(2*a,Td),c=2/l,u=2/a,f=Math.max(Math.sqrt(Math.max(o*o-u*u/3-c*c/6,0)),.25*u);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=jl(a,!1,!1),n.texture.minFilter=gn);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=px());let h=this._blurMaterial.uniforms;return h.envMap.value=p.texture,h.falloff.value=-.5/(f*f),h.level.value=Math.log2(p.width/l),h.sourceSize.value=l,h.radius.value=a>16?Math.ceil(4*f/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,r=t.mapping===Oi||t.mapping===rs?e[0].width||e[0].image.width:e.width/8,o=Math.min(Math.max(Uo(r),Td),dx);return this._sourceTarget!==null&&this._sourceTarget.width!==o&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=jl(o,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};Ct={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Si={basic:{uniforms:hn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:hn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new ee(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:hn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:hn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:hn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new ee(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:hn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:hn([Ct.points,Ct.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:hn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:hn([Ct.common,Ct.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:hn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:hn([Ct.sprite,Ct.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:hn([Ct.common,Ct.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:hn([Ct.lights,Ct.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Si.physical={uniforms:hn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};Jl={r:0,b:0,g:0},mx=new Se,Xd=new ie;Xd.set(-1,0,0,0,1,0,0,0,1);Ad=256,Mx=3,Sx=20,qd=256,Yd=16,bx=3,wx=new B,Tx=new ee,Ql=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Kl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,r=100,o={}){let{size:a=256,position:l=wx}=o,c=this._renderer;this._setSize(a);let u=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let p=c.autoClear,h=c.autoClearColor,d=c.autoClearDepth,m=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(Tx));let g=new xr(n,r,f);return g.position.copy(l),g.update(c,t),c.autoClear=p,c.autoClearColor=h,c.autoClearDepth=d,c.autoClearStencil=m,t.background=x,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(u,e)),this._applyPMREM(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ad,Uo(t))}_fromTexture(t,e){t.mapping===Oi||t.mapping===rs?this._setSize(t.image.length===0?Ad:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=jl(t,!1,!1),n=Math.log2(t)-Mx;for(let r=0;r<=n;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=jl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ax(),this._integrationMaterial=Ex());let e=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(e/Yd);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-bx)o.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=l>0?Math.log2(e)+.5*Math.log2(6/(qd*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Rx());let n=this._blurMaterial,r=n.uniforms,o=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=o.texture,this._cubeMapGenerator.render(t,0,n),r.envMap.value=t.texture,this._cubeMapGenerator.render(o,0,n)}};Fx={[lh]:"LINEAR_TONE_MAPPING",[ch]:"REINHARD_TONE_MAPPING",[hh]:"CINEON_TONE_MAPPING",[uh]:"ACES_FILMIC_TONE_MAPPING",[dh]:"AGX_TONE_MAPPING",[ph]:"NEUTRAL_TONE_MAPPING",[fh]:"CUSTOM_TONE_MAPPING"};Zd=new _n,Jd=new Ni(1,1),$d=new ro(1),Kd=new Qr,jd=new Va,Qd=new so,Ed=[],Rd=[],Cd=new Float32Array(16),Id=new Float32Array(9),Pd=new Float32Array(4);zh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=i1(e.type)}},kh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=b1(e.type)}},Gh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let o=0,a=r.length;o!==a;++o){let l=r[o];l.setValue(t,e[l.id],n)}}},Fh=/(\w+)(\])?(\[|\.)?/g;br=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),c=t.getUniformLocation(e,l.name);w1(l,c,this)}let r=[],o=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):o.push(a);r.length>0&&(this.seq=r.concat(o))}setValue(t,e,n,r){let o=this.map[e];o!==void 0&&o.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let o=0,a=e.length;o!==a;++o){let l=e[o],c=n[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,o=t.length;r!==o;++r){let a=t[r];a.id in e&&n.push(a)}return n}};T1=37297,A1=0;Nd=new ie;I1={[lh]:"Linear",[ch]:"Reinhard",[hh]:"Cineon",[uh]:"ACESFilmic",[dh]:"AgX",[ph]:"Neutral",[fh]:"Custom"};$l=new B;F1=/^[ \t]*#include +<([\w\d./]+)>/gm;B1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;k1={[Is]:"SHADOWMAP_TYPE_PCF",[yr]:"SHADOWMAP_TYPE_VSM"};V1={[rs]:"ENVMAP_MODE_REFRACTION"};W1={[ah]:"ENVMAP_BLENDING_MULTIPLY",[Kf]:"ENVMAP_BLENDING_MIX",[jf]:"ENVMAP_BLENDING_ADD"};Y1=0,Hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Wh(t),e.set(t,n)),n}},Wh=class{constructor(t){this.id=Y1++,this.code=t,this.usedTimes=0}};ey=0;ry=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ay=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],ly=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Hd=new Se,Fo=new B,Oh=new B;dy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,py=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new oo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new gi({vertexShader:dy,fragmentShader:py,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new nn(new Es(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qh=class extends ui{constructor(t,e){super();let n=this,r=null,o=1,a=null,l="local-floor",c=1,u=null,f=null,p=null,h=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new Xh,_={},M=e.getContextAttributes(),b=null,S=null,w=[],T=[],y=new ct,v=null,C=null,A=new vn;A.viewport=new Re;let I=new vn;I.viewport=new Re;let U=[A,I],L=new cl,D=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let st=w[H];return st===void 0&&(st=new hr,w[H]=st),st.getTargetRaySpace()},this.getControllerGrip=function(H){let st=w[H];return st===void 0&&(st=new hr,w[H]=st),st.getGripSpace()},this.getHand=function(H){let st=w[H];return st===void 0&&(st=new hr,w[H]=st),st.getHandSpace()};function k(H){let st=T.indexOf(H.inputSource);if(st===-1)return;let bt=w[st];bt!==void 0&&(bt.update(H.inputSource,H.frame,u||a),bt.dispatchEvent({type:H.type,data:H.inputSource}))}function G(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",Z);for(let H=0;H<w.length;H++){let st=T[H];st!==null&&(T[H]=null,w[H].disconnect(st))}D=null,N=null,g.reset();for(let H in _)delete _[H];if(t.setRenderTarget(b),d=null,h=null,p=null,r=null,S=null,pt.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(y.width,y.height,!1),C!==null){let H=C.camera;H.fov=C.fov,H.zoom=C.zoom,H.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){o=H,n.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){l=H,n.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(H){u=H},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return p===null&&x&&(p=new XRWebGLBinding(r,e)),p},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(H){if(r=H,r!==null){if(b=t.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",G),r.addEventListener("inputsourceschange",Z),M.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,kt=null,rt=null;M.depth&&(rt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=M.stencil?vi:hi,kt=M.stencil?Ns:$n);let ht={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:o};p=this.getBinding(),h=p.createProjectionLayer(ht),r.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),S=new cn(h.textureWidth,h.textureHeight,{format:jn,type:Sn,depthTexture:new Ni(h.textureWidth,h.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let bt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:o};d=new XRWebGLLayer(r,e,bt),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new cn(d.framebufferWidth,d.framebufferHeight,{format:jn,type:Sn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),u=null,a=await r.requestReferenceSpace(l),pt.setContext(r),pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(H){for(let st=0;st<H.removed.length;st++){let bt=H.removed[st],kt=T.indexOf(bt);kt>=0&&(T[kt]=null,w[kt].disconnect(bt))}for(let st=0;st<H.added.length;st++){let bt=H.added[st],kt=T.indexOf(bt);if(kt===-1){for(let ht=0;ht<w.length;ht++)if(ht>=T.length){T.push(bt),kt=ht;break}else if(T[ht]===null){T[ht]=bt,kt=ht;break}if(kt===-1)break}let rt=w[kt];rt&&rt.connect(bt)}}function X(H,st){st===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(st.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(r===null)return;let st=H.near,bt=H.far;g.texture!==null&&(g.depthNear>0&&(st=g.depthNear),g.depthFar>0&&(bt=g.depthFar)),L.near=I.near=A.near=st,L.far=I.far=A.far=bt,(D!==L.near||N!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),D=L.near,N=L.far),L.layers.mask=H.layers.mask|6,A.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let kt=H.parent,rt=L.cameras;X(L,kt);for(let ht=0;ht<rt.length;ht++)X(rt[ht],kt);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&H.isPerspectiveCamera&&(C={camera:H,fov:H.fov,zoom:H.zoom}),Q(H,L,kt)};function Q(H,st,bt){bt===null?H.matrix.copy(st.matrixWorld):(H.matrix.copy(bt.matrixWorld),H.matrix.invert(),H.matrix.multiply(st.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(st.projectionMatrix),H.projectionMatrixInverse.copy(st.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=ar*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(H){c=H,h!==null&&(h.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(H){return _[H]};let ut=null;function St(H,st){if(f=st.getViewerPose(u||a),m=st,f!==null){let bt=f.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let kt=!1;bt.length!==L.cameras.length&&(L.cameras.length=0,kt=!0);for(let Lt=0;Lt<bt.length;Lt++){let ne=bt[Lt],jt=null;if(d!==null)jt=d.getViewport(ne);else{let _t=p.getViewSubImage(h,ne);jt=_t.viewport,Lt===0&&(t.setRenderTargetTextures(S,_t.colorTexture,_t.depthStencilTexture),t.setRenderTarget(S))}let et=U[Lt];et===void 0&&(et=new vn,et.layers.enable(Lt),et.viewport=new Re,U[Lt]=et),et.matrix.fromArray(ne.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(ne.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(jt.x,jt.y,jt.width,jt.height),Lt===0&&(L.matrix.copy(et.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),kt===!0&&L.cameras.push(et)}let rt=r.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){p=n.getBinding();let Lt=p.getDepthInformation(bt[0]);Lt&&Lt.isValid&&Lt.texture&&g.init(Lt,r.renderState)}if(rt&&rt.includes("camera-access")&&x){t.state.unbindTexture(),p=n.getBinding();for(let Lt=0;Lt<bt.length;Lt++){let ne=bt[Lt].camera;if(ne){let jt=_[ne];jt||(jt=new oo,_[ne]=jt);let et=p.getCameraImage(ne);jt.sourceTexture=et}}}}for(let bt=0;bt<w.length;bt++){let kt=T[bt],rt=w[bt];kt!==null&&rt!==void 0&&rt.update(kt,st,u||a)}ut&&ut(H,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),m=null}let pt=new Wd;pt.setAnimationLoop(St),this.setAnimationLoop=function(H){ut=H},this.dispose=function(){}}},my=new Se,tp=new ie;tp.set(-1,0,0,0,1,0,0,0,1);xy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mi=null;tc=class{constructor(t={}){let{canvas:e=cd(),context:n=null,depth:r=!0,stencil:o=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Sn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=d,g=new Set([_l,gl,ml]),_=new Set([Sn,$n,Mr,Ns,fl,dl]),M=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,T=null,y=[],v=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,U=null,L=null,D=null,N=null;this._outputColorSpace=tn;let k=0,G=0,Z=null,X=-1,Q=null,ut=new Re,St=new Re,pt=null,H=new ee(0),st=0,bt=e.width,kt=e.height,rt=1,ht=null,it=null,Lt=new Re(0,0,bt,kt),ne=new Re(0,0,bt,kt),jt=!1,et=new Qi,_t=new Ha,lt=!1,It=!1,mt=new Se,Jt=new B,Bt=new Re,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function le(){return Z===null?rt:1}let O=n;function xe(R,z){return e.getContext(R,z)}let te,de,ft,ve,Ht,$t,P,E,V,nt,tt,xt,yt,j,J,dt,Dt,F,K,ot,gt,Tt,Et;try{let R={alpha:!0,depth:r,stencil:o,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),O===null){let z="webgl2";if(O=xe(z,R),O===null)throw xe(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(R){throw e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),qt("WebGLRenderer: "+R.message),R}function Kt(){te=new Ix(O),te.init(),gt=new fy(O,te),de=new yx(O,te,t,gt),ft=new hy(O,te),de.reversedDepthBuffer&&h&&ft.buffers.depth.setReversed(!0),L=O.createFramebuffer(),D=O.createFramebuffer(),N=O.createFramebuffer(),ve=new Dx(O),Ht=new $1,$t=new uy(O,te,ft,Ht,de,gt,ve),P=new Cx(A),E=new L0(O),Tt=new _x(O,E),V=new Px(O,E,ve,Tt),nt=new Ux(O,V,E,Tt,ve),F=new Nx(O,de,$t),J=new vx(Ht),tt=new J1(A,P,te,de,Tt,J),xt=new gy(A,Ht),yt=new j1,j=new sy(te),Dt=new gx(A,P,ft,nt,m,c),dt=new cy(A,nt,de),Et=new _y(O,ve,de,ft),K=new xx(O,te,ve),ot=new Lx(O,te,ve),ve.programs=tt.programs,A.capabilities=de,A.extensions=te,A.properties=Ht,A.renderLists=yt,A.shadowMap=dt,A.state=ft,A.info=ve}x!==Sn&&(C=new Ox(x,e.width,e.height,l,r,o));let at=new qh(A,O);this.xr=at,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let R=te.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=te.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(R){R===void 0||R===rt||(rt=R,this.setSize(bt,kt,!1))},this.getSize=function(R){return R.set(bt,kt)},this.setSize=function(R,z,Y=!0){if(at.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=R,kt=z,e.width=Math.floor(R*rt),e.height=Math.floor(z*rt),Y===!0&&(e.style.width=R+"px",e.style.height=z+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set(bt*rt,kt*rt).floor()},this.setDrawingBufferSize=function(R,z,Y){bt=R,kt=z,rt=Y,e.width=Math.floor(R*Y),e.height=Math.floor(z*Y),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,R,z)},this.setEffects=function(R){if(x===Sn){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let z=0;z<R.length;z++)if(R[z].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ut)},this.getViewport=function(R){return R.copy(Lt)},this.setViewport=function(R,z,Y,W){R.isVector4?Lt.set(R.x,R.y,R.z,R.w):Lt.set(R,z,Y,W),ft.viewport(ut.copy(Lt).multiplyScalar(le()).round())},this.getScissor=function(R){return R.copy(ne)},this.setScissor=function(R,z,Y,W){R.isVector4?ne.set(R.x,R.y,R.z,R.w):ne.set(R,z,Y,W),ft.scissor(St.copy(ne).multiplyScalar(le()).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(R){ft.setScissorTest(jt=R)},this.setOpaqueSort=function(R){ht=R},this.setTransparentSort=function(R){it=R},this.getClearColor=function(R){return R.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(R=!0,z=!0,Y=!0){let W=0;if(R){let q=!1;if(Z!==null){let vt=Z.texture.format;q=g.has(vt)}if(q){let vt=Z.texture.type,Ut=_.has(vt),Mt=Dt.getClearColor(),Pt=Dt.getClearAlpha(),Xt=Mt.r,Qt=Mt.g,pe=Mt.b;Ut?(M[0]=Xt,M[1]=Qt,M[2]=pe,M[3]=Pt,O.clearBufferuiv(O.COLOR,0,M)):(b[0]=Xt,b[1]=Qt,b[2]=pe,b[3]=Pt,O.clearBufferiv(O.COLOR,0,b))}else W|=O.COLOR_BUFFER_BIT}z&&(W|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(W|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&O.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),U=R},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),C!==null&&C.dispose(),Dt.dispose(),yt.dispose(),j.dispose(),$t.dispose(),Ht.dispose(),P.dispose(),nt.dispose(),V.dispose(),Tt.dispose(),Et.dispose(),tt.dispose(),at.dispose(),at.removeEventListener("sessionstart",wu),at.removeEventListener("sessionend",Tu),_s.stop()};function ae(R){R.preventDefault(),Eh("WebGLRenderer: Context Lost."),I=!0}function Vt(){Eh("WebGLRenderer: Context Restored."),I=!1;let R=ve.autoReset,z=dt.enabled,Y=dt.autoUpdate,W=dt.needsUpdate,q=dt.type;Kt(),ve.autoReset=R,dt.enabled=z,dt.autoUpdate=Y,dt.needsUpdate=W,dt.type=q}function Rt(R){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ce(R){let z=R.target;z.removeEventListener("dispose",ce),He(z)}function He(R){Vn(R),Ht.remove(R)}function Vn(R){let z=Ht.get(R).programs;z!==void 0&&(z.forEach(function(Y){tt.releaseProgram(Y)}),(R.isShaderMaterial||R.isNodeMaterial)&&tt.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,Y,W,q,vt){z===null&&(z=Nt);let Ut=q.isMesh&&q.matrixWorld.determinantAffine()<0,Mt=Zp(R,z,Y,W,q);ft.setMaterial(W,Ut);let Pt=Y.index,Xt=1;if(W.wireframe===!0){if(Pt=V.getWireframeAttribute(Y),Pt===void 0)return;Xt=2}let Qt=Y.drawRange,pe=Y.attributes.position,Gt=Qt.start*Xt,fe=(Qt.start+Qt.count)*Xt;vt!==null&&(Gt=Math.max(Gt,vt.start*Xt),fe=Math.min(fe,(vt.start+vt.count)*Xt)),Pt!==null?(Gt=Math.max(Gt,0),fe=Math.min(fe,Pt.count)):pe!=null&&(Gt=Math.max(Gt,0),fe=Math.min(fe,pe.count));let ke=fe-Gt;if(ke<0||ke===1/0)return;Tt.setup(q,W,Mt,Y,Pt);let Pe,Ee=K;if(Pt!==null&&(Pe=E.get(Pt),Ee=ot,Ee.setIndex(Pe)),q.isMesh)W.wireframe===!0?(ft.setLineWidth(W.wireframeLinewidth*le()),Ee.setMode(O.LINES)):Ee.setMode(O.TRIANGLES);else if(q.isLine){let rn=W.linewidth;rn===void 0&&(rn=1),ft.setLineWidth(rn*le()),q.isLineSegments?Ee.setMode(O.LINES):q.isLineLoop?Ee.setMode(O.LINE_LOOP):Ee.setMode(O.LINE_STRIP)}else q.isPoints?Ee.setMode(O.POINTS):q.isSprite&&Ee.setMode(O.TRIANGLES);if(q.isBatchedMesh)if(te.get("WEBGL_multi_draw"))Ee.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let rn=q._multiDrawStarts,Ft=q._multiDrawCounts,dn=q._multiDrawCount,Me=Pt?E.get(Pt).bytesPerElement:1,xs=Ht.get(W).currentProgram.getUniforms();for(let on=0;on<dn;on++)xs.setValue(O,"_gl_DrawID",on),Ee.render(rn[on]/Me,Ft[on])}else if(q.isInstancedMesh)Ee.renderInstances(Gt,ke,q.count);else if(Y.isInstancedBufferGeometry){let rn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ft=Math.min(Y.instanceCount,rn);Ee.renderInstances(Gt,ke,Ft)}else Ee.render(Gt,ke)};function bu(R,z,Y,W){U!==null&&R.isNodeMaterial&&U.setObject(W,R),lt===!0&&J.setState(R,Y,!1),R.transparent===!0&&R.side===Bn&&R.forceSinglePass===!1?(R.side=xn,R.needsUpdate=!0,Or(R,z,W),R.side=ss,R.needsUpdate=!0,Or(R,z,W),R.side=Bn):Or(R,z,W)}this.compile=function(R,z,Y=null){Y===null&&(Y=R),U!==null&&U.renderStart(R,z,Y),T=j.get(Y),T.init(z),v.push(T),Y.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(T.pushLight(q),q.castShadow&&T.pushShadow(q))}),R!==Y&&R.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(T.pushLight(q),q.castShadow&&T.pushShadow(q))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),It=this.localClippingEnabled,lt=J.init(this.clippingPlanes,It),lt===!0&&J.setGlobalState(this.clippingPlanes,z),U!==null&&dt.render(T.state.shadowsArray,Y,z);let W=new Set;return R.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let vt=q.material;if(vt)if(Array.isArray(vt))for(let Ut=0;Ut<vt.length;Ut++){let Mt=vt[Ut];bu(Mt,Y,z,q),W.add(Mt)}else bu(vt,Y,z,q),W.add(vt)}),T=v.pop(),U!==null&&U.renderEnd(),W},this.compileAsync=function(R,z,Y=null){let W=this.compile(R,z,Y);return new Promise(q=>{function vt(){if(W.forEach(function(Ut){let Pt=Ht.get(Ut).currentProgram;(Pt===void 0||Pt.isReady())&&W.delete(Ut)}),W.size===0){q(R);return}setTimeout(vt,10)}te.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let pc=null;function qp(R){pc&&pc(R)}function wu(){_s.stop()}function Tu(){_s.start()}let _s=new Wd;_s.setAnimationLoop(qp),typeof self<"u"&&_s.setContext(self),this.setAnimationLoop=function(R){pc=R,at.setAnimationLoop(R),R===null?_s.stop():_s.start()},at.addEventListener("sessionstart",wu),at.addEventListener("sessionend",Tu),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;U!==null&&U.renderStart(R,z);let Y=at.enabled===!0&&at.isPresenting===!0,W=C!==null&&(Z===null||Y)&&C.begin(A,Z);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(z),z=at.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,z,Z),T=j.get(R,v.length),T.init(z),T.state.textureUnits=$t.getTextureUnits(),v.push(T),mt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?_t.setFromArrayCamera(z):et.setFromProjectionMatrix(mt,Un,z.reversedDepth),It=this.localClippingEnabled,lt=J.init(this.clippingPlanes,It),w=yt.get(R,y.length),w.init(),y.push(w),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Ut=A.xr.getDepthSensingMesh();Ut!==null&&mc(Ut,z,-1/0,A.sortObjects)}mc(R,z,0,A.sortObjects),w.finish(),U!==null&&U.updateLights(T.state.lightsArray),A.sortObjects===!0&&w.sort(ht,it),oe=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,oe&&Dt.addToRenderList(w,R),this.info.autoReset===!0&&this.info.reset(),lt===!0&&J.beginShadows();let q=T.state.shadowsArray;if(dt.render(q,R,z),lt===!0&&J.endShadows(),(W&&C.hasRenderPass())===!1){let Ut=w.opaque,Mt=w.transmissive;if(T.setupLights(),z.isArrayCamera){let Pt=z.cameras;if(Mt.length>0)for(let Xt=0,Qt=Pt.length;Xt<Qt;Xt++){let pe=Pt[Xt];Eu(Ut,Mt,R,pe)}oe&&Dt.render(R);for(let Xt=0,Qt=Pt.length;Xt<Qt;Xt++){let pe=Pt[Xt];Au(w,R,pe,pe.viewport)}}else Mt.length>0&&Eu(Ut,Mt,R,z),oe&&Dt.render(R),Au(w,R,z)}Z!==null&&G===0&&($t.updateMultisampleRenderTarget(Z),$t.updateRenderTargetMipmap(Z)),W&&C.end(A),R.isScene===!0&&R.onAfterRender(A,R,z),Tt.resetDefaultState(),X=-1,Q=null,v.pop(),v.length>0?(T=v[v.length-1],$t.setTextureUnits(T.state.textureUnits),lt===!0&&J.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,y.pop(),y.length>0?w=y[y.length-1]:w=null,U!==null&&U.renderEnd()};function mc(R,z,Y,W){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)Y=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)T.pushLight(R),R.castShadow&&T.pushShadow(R);else if(R.isSprite){let Ut=z.isArrayCamera?_t:et;if(!R.frustumCulled||R.intersectsFrustum(Ut)){W&&Bt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(mt);let Mt=nt.update(R),Pt=R.material;Pt.visible&&w.push(R,Mt,Pt,Y,Bt.z,null,z)}}else if(R.isMesh||R.isLine||R.isPoints){let Ut=z.isArrayCamera?_t:et;if(!R.frustumCulled||R.intersectsFrustum(Ut)){let Mt=nt.update(R),Pt=R.material;if(W&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Bt.copy(R.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Bt.copy(Mt.boundingSphere.center)),Bt.applyMatrix4(R.matrixWorld).applyMatrix4(mt)),Array.isArray(Pt)){let Xt=Mt.groups;for(let Qt=0,pe=Xt.length;Qt<pe;Qt++){let Gt=Xt[Qt],fe=Pt[Gt.materialIndex];fe&&fe.visible&&w.push(R,Mt,fe,Y,Bt.z,Gt,z)}}else Pt.visible&&w.push(R,Mt,Pt,Y,Bt.z,null,z)}}}let vt=R.children;for(let Ut=0,Mt=vt.length;Ut<Mt;Ut++)mc(vt[Ut],z,Y,W)}function Au(R,z,Y,W){let{opaque:q,transmissive:vt,transparent:Ut}=R;T.setupLightsView(Y),lt===!0&&J.setGlobalState(A.clippingPlanes,Y),W&&ft.viewport(ut.copy(W)),q.length>0&&$o(q,z,Y),vt.length>0&&$o(vt,z,Y),Ut.length>0&&$o(Ut,z,Y),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Eu(R,z,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[W.id]===void 0){let Gt=te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[W.id]=new cn(1,1,{generateMipmaps:!0,type:Gt?Kn:Sn,minFilter:Ds,samples:Math.max(4,de.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let vt=T.state.transmissionRenderTarget[W.id],Ut=W.viewport||ut;vt.setSize(Ut.z*A.transmissionResolutionScale,Ut.w*A.transmissionResolutionScale);let Mt=A.getRenderTarget(),Pt=A.getActiveCubeFace(),Xt=A.getActiveMipmapLevel();A.setRenderTarget(vt),A.getClearColor(H),st=A.getClearAlpha(),st<1&&A.setClearColor(16777215,.5),A.clear(),oe&&Dt.render(Y);let Qt=A.toneMapping;A.toneMapping=yi;let pe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),T.setupLightsView(W),lt===!0&&J.setGlobalState(A.clippingPlanes,W),$o(R,Y,W),$t.updateMultisampleRenderTarget(vt),$t.updateRenderTargetMipmap(vt),te.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let fe=0,ke=z.length;fe<ke;fe++){let Pe=z[fe],{object:Ee,geometry:rn,material:Ft,group:dn}=Pe;if(Ft.side===Bn&&Ee.layers.test(W.layers)){let Me=Ft.side;Ft.side=xn,Ft.needsUpdate=!0,Ru(Ee,Y,W,rn,Ft,dn),Ft.side=Me,Ft.needsUpdate=!0,Gt=!0}}Gt===!0&&($t.updateMultisampleRenderTarget(vt),$t.updateRenderTargetMipmap(vt))}A.setRenderTarget(Mt,Pt,Xt),A.setClearColor(H,st),pe!==void 0&&(W.viewport=pe),A.toneMapping=Qt}function $o(R,z,Y){let W=z.isScene===!0?z.overrideMaterial:null;for(let q=0,vt=R.length;q<vt;q++){let Ut=R[q],{object:Mt,geometry:Pt,group:Xt}=Ut,Qt=Ut.material;Qt.allowOverride===!0&&W!==null&&(Qt=W),Mt.layers.test(Y.layers)&&Ru(Mt,z,Y,Pt,Qt,Xt)}}function Ru(R,z,Y,W,q,vt){U!==null&&q.isNodeMaterial&&U.setObject(R,q),R.onBeforeRender(A,z,Y,W,q,vt),R.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),q.onBeforeRender(A,z,Y,W,R,vt),q.transparent===!0&&q.side===Bn&&q.forceSinglePass===!1?(q.side=xn,q.needsUpdate=!0,A.renderBufferDirect(Y,z,W,q,R,vt),q.side=ss,q.needsUpdate=!0,A.renderBufferDirect(Y,z,W,q,R,vt),q.side=Bn):A.renderBufferDirect(Y,z,W,q,R,vt),R.onAfterRender(A,z,Y,W,q,vt)}function Cu(R){let z=0;for(let Y of R)Y.texture!==null&&z++;return z}function Or(R,z,Y){z.isScene!==!0&&(z=Nt);let W=Ht.get(R),q=T.state.lights,vt=T.state.shadowsArray,Ut=q.state.version,Mt=tt.getParameters(R,q.state,vt,z,Y,T.state.lightProbeGridArray),Pt=tt.getProgramCacheKey(Mt),Xt=W.programs;W.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?z.environment:null,W.fog=z.fog;let Qt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;W.envMap=P.get(R.envMap||W.environment,Qt),W.envMapRotation=W.environment!==null&&R.envMap===null?z.environmentRotation:R.envMapRotation,Xt===void 0&&(R.addEventListener("dispose",ce),Xt=new Map,W.programs=Xt,W.programVariants=new Map);let pe=Xt.get(Pt);if(pe!==void 0){if(W.currentProgram===pe&&W.lightsStateVersion===Ut)return Pu(R,Mt),pe}else Mt.uniforms=tt.getUniforms(R),U!==null&&R.isNodeMaterial&&U.build(R,Y,Mt),R.onBeforeCompile(Mt,A),pe=tt.acquireProgram(Mt,Pt),Xt.set(Pt,pe),W.uniforms=Mt.uniforms;let Gt=W.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Gt.clippingPlanes=J.uniform),Pu(R,Mt),W.needsLights=$p(R),W.lightsStateVersion=Ut,W.needsLights&&(Gt.ambientLightColor.value=q.state.ambient,Gt.sunLights.value=q.state.sun,Gt.sunLightShadows.value=q.state.sunShadow,Gt.directionalLights.value=q.state.directional,Gt.directionalLightShadows.value=q.state.directionalShadow,Gt.spotLights.value=q.state.spot,Gt.spotLightShadows.value=q.state.spotShadow,Gt.rectAreaLights.value=q.state.rectArea,Gt.ltc_1.value=q.state.rectAreaLTC1,Gt.ltc_2.value=q.state.rectAreaLTC2,Gt.pointLights.value=q.state.point,Gt.pointLightShadows.value=q.state.pointShadow,Gt.hemisphereLights.value=q.state.hemi,Gt.sunShadowMatrix.value=q.state.sunShadowMatrix,Gt.sunShadowCascade.value=q.state.sunShadowCascade,Gt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Gt.spotLightMatrix.value=q.state.spotLightMatrix,Gt.spotLightMap.value=q.state.spotLightMap,Gt.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=Cu(T.state.lightProbeGridArray),W.currentProgram=pe,W.uniformsList=null,pe}function Yp(R,z,Y,W,q){let vt=Ht.get(R),Ut=vt.currentProgram.id+","+W+","+q,Mt=vt.programVariants.get(Ut);return Mt===void 0?(Mt=Or(R,z,Y),vt.programVariants.set(Ut,Mt)):(vt.currentProgram=Mt,vt.uniformsList=null,vt.outputColorSpace=W,vt.toneMapping=q),Mt}function Iu(R){if(R.uniformsList===null){let z=R.currentProgram.getUniforms();R.uniformsList=br.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function Pu(R,z){let Y=Ht.get(R);Y.outputColorSpace=z.outputColorSpace,Y.batching=z.batching,Y.batchingColor=z.batchingColor,Y.instancing=z.instancing,Y.instancingColor=z.instancingColor,Y.instancingMorph=z.instancingMorph,Y.skinning=z.skinning,Y.morphTargets=z.morphTargets,Y.morphNormals=z.morphNormals,Y.morphColors=z.morphColors,Y.morphTargetsCount=z.morphTargetsCount,Y.numClippingPlanes=z.numClippingPlanes,Y.numIntersection=z.numClipIntersection,Y.vertexAlphas=z.vertexAlphas,Y.vertexTangents=z.vertexTangents,Y.toneMapping=z.toneMapping}function Zp(R,z,Y,W,q){z.isScene!==!0&&(z=Nt),$t.resetTextureUnits();let vt=z.fog,Ut=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?z.environment:null,Mt=Z===null?A.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:me.workingColorSpace,Pt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Xt=P.get(W.envMap||Ut,Pt),Qt=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pe=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Gt=!!Y.morphAttributes.position,fe=!!Y.morphAttributes.normal,ke=!!Y.morphAttributes.color,Pe=yi;W.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Pe=A.toneMapping);let Ee=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,rn=Ee!==void 0?Ee.length:0,Ft=Ht.get(W),dn=T.state.lights;if(lt===!0&&(It===!0||R!==Q)){let Ne=R===Q&&W.id===X;J.setState(W,R,Ne)}let Me=!1,xs=!1;W.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==dn.state.version||q.isBatchedMesh&&Ft.batching===!1||!q.isBatchedMesh&&Ft.batching===!0||q.isBatchedMesh&&Ft.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ft.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ft.instancing===!1||!q.isInstancedMesh&&Ft.instancing===!0||q.isSkinnedMesh&&Ft.skinning===!1||!q.isSkinnedMesh&&Ft.skinning===!0||q.isInstancedMesh&&Ft.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ft.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ft.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ft.instancingMorph===!1&&q.morphTexture!==null||Ft.envMap!==Xt||W.fog===!0&&Ft.fog!==vt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==J.numPlanes||Ft.numIntersection!==J.numIntersection)||Ft.vertexAlphas!==Qt||Ft.vertexTangents!==pe||Ft.morphTargets!==Gt||Ft.morphNormals!==fe||Ft.morphColors!==ke||Ft.morphTargetsCount!==rn||Ft.numLightProbeGrids!==Cu(T.state.lightProbeGridArray)?Me=!0:(Ft.outputColorSpace!==Mt||Ft.toneMapping!==Pe)&&(xs=!0):(Me=!0,Ft.__version=W.version);let on=Ft.currentProgram;(Me===!0||xs===!0)&&(on=xs===!0?Yp(W,z,q,Mt,Pe):Or(W,z,q),U&&W.isNodeMaterial&&U.onUpdateProgram(W,on,Ft));let Ko=!1,Xi=!1,ys=!1,_e=on.getUniforms(),Qe=Ft.uniforms;if(ft.useProgram(on.program)&&(Ko=!0,Xi=!0,ys=!0),W.id!==X&&(X=W.id,Xi=!0),Ko||Q!==R){ft.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),_e.setValue(O,"projectionMatrix",R.projectionMatrix),_e.setValue(O,"viewMatrix",R.matrixWorldInverse);let Ye=_e.map.cameraPosition;Ye!==void 0&&Ye.setValue(O,Jt.setFromMatrixPosition(R.matrixWorld)),de.logarithmicDepthBuffer&&_e.setValue(O,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&_e.setValue(O,"isOrthographic",R.isOrthographicCamera===!0),Q!==R&&(Q=R,Xi=!0,ys=!0)}if(Ft.needsLights&&(dn.state.sunShadowMap.length>0&&_e.setValue(O,"sunShadowMap",dn.state.sunShadowMap,$t),dn.state.directionalShadowMap.length>0&&_e.setValue(O,"directionalShadowMap",dn.state.directionalShadowMap,$t),dn.state.spotShadowMap.length>0&&_e.setValue(O,"spotShadowMap",dn.state.spotShadowMap,$t),dn.state.pointShadowMap.length>0&&_e.setValue(O,"pointShadowMap",dn.state.pointShadowMap,$t)),q.isSkinnedMesh){_e.setOptional(O,q,"bindMatrix"),_e.setOptional(O,q,"bindMatrixInverse");let Ne=q.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),_e.setValue(O,"boneTexture",Ne.boneTexture,$t))}q.isBatchedMesh&&(_e.setOptional(O,q,"batchingTexture"),_e.setValue(O,"batchingTexture",q._matricesTexture,$t),_e.setOptional(O,q,"batchingIdTexture"),_e.setValue(O,"batchingIdTexture",q._indirectTexture,$t),_e.setOptional(O,q,"batchingColorTexture"),q._colorsTexture!==null&&_e.setValue(O,"batchingColorTexture",q._colorsTexture,$t));let Hn=Y.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&F.update(q,Y,on),(Xi||Ft.receiveShadow!==q.receiveShadow)&&(Ft.receiveShadow=q.receiveShadow,_e.setValue(O,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&z.environment!==null&&(Qe.envMapIntensity.value=z.environmentIntensity),Qe.dfgLUT!==void 0&&(Qe.dfgLUT.value=yy()),Xi){if(_e.setValue(O,"toneMappingExposure",A.toneMappingExposure),Ft.needsLights&&Jp(Qe,ys),vt&&W.fog===!0&&xt.refreshFogUniforms(Qe,vt),xt.refreshMaterialUniforms(Qe,W,rt,kt,T.state.transmissionRenderTarget[R.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){let Ne=S,Ye=0;for(let si of T.state.lightProbeGridArray)si.texture!==null&&(Ne.textures[Ye]=si.texture,Ne.min[Ye]=si.boundingBox.min,Ne.max[Ye]=si.boundingBox.max,Ne.resolution[Ye]=si.resolution,Ne.intensity[Ye]=si.intensity,Ye++);for(let si in Ne)Ne[si].length=Ye;Qe.probesSH.value=Ne.textures,Qe.probesMin.value=Ne.min,Qe.probesMax.value=Ne.max,Qe.probesResolution.value=Ne.resolution,Qe.probesIntensity.value=Ne.intensity}br.upload(O,Iu(Ft),Qe,$t)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(br.upload(O,Iu(Ft),Qe,$t),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&_e.setValue(O,"center",q.center),_e.setValue(O,"modelViewMatrix",q.modelViewMatrix),_e.setValue(O,"normalMatrix",q.normalMatrix),_e.setValue(O,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let Ne=W.uniformsGroups;for(let Ye=0,si=Ne.length;Ye<si;Ye++){let Du=Ne[Ye];Et.update(Du,on),Et.bind(Du,on)}}return on}function Jp(R,z){R.ambientLightColor.needsUpdate=z,R.sunLights.needsUpdate=z,R.sunLightShadows.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function $p(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(R,z,Y){let W=Ht.get(R);W.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ht.get(R.texture).__webglTexture=z,Ht.get(R.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,z){let Y=Ht.get(R);Y.__webglFramebuffer=z,Y.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(R,z=0,Y=0){Z=R,k=z,G=Y;let W=null,q=!1,vt=!1;if(R){let Mt=Ht.get(R);if(Mt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(O.FRAMEBUFFER,Mt.__webglFramebuffer),ut.copy(R.viewport),St.copy(R.scissor),pt=R.scissorTest,ft.viewport(ut),ft.scissor(St),ft.setScissorTest(pt),X=-1;return}else if(Mt.__webglFramebuffer===void 0)$t.setupRenderTarget(R);else if(Mt.__hasExternalTextures)$t.rebindTextures(R,Ht.get(R.texture).__webglTexture,Ht.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Qt=R.depthTexture;if(Mt.__boundDepthTexture!==Qt){if(Qt!==null&&Ht.has(Qt)&&(R.width!==Qt.image.width||R.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(R)}}let Pt=R.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(vt=!0);let Xt=Ht.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Xt[z])?W=Xt[z][Y]:W=Xt[z],q=!0):R.samples>0&&$t.useMultisampledRTT(R)===!1?W=Ht.get(R).__webglMultisampledFramebuffer:Array.isArray(Xt)?W=Xt[Y]:W=Xt,ut.copy(R.viewport),St.copy(R.scissor),pt=R.scissorTest}else ut.copy(Lt).multiplyScalar(rt).round(),St.copy(ne).multiplyScalar(rt).round(),pt=jt;if(Y!==0&&(W=L),ft.bindFramebuffer(O.FRAMEBUFFER,W)&&ft.drawBuffers(R,W),ft.viewport(ut),ft.scissor(St),ft.setScissorTest(pt),q){let Mt=Ht.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+z,Mt.__webglTexture,Y)}else if(vt){let Mt=z;for(let Pt=0;Pt<R.textures.length;Pt++){let Xt=Ht.get(R.textures[Pt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Pt,Xt.__webglTexture,Y,Mt)}}else if(R!==null&&Y!==0){let Mt=Ht.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Mt.__webglTexture,Y)}X=-1};function Lu(R){let z=Ht.get(R);return(z.__readFormat!==R.format||z.__readType!==R.type)&&(z.__readFormat=R.format,z.__readType=R.type,z.__formatReadable=de.textureFormatReadable(R.format),z.__typeReadable=de.textureTypeReadable(R.type)),z}this.readRenderTargetPixels=function(R,z,Y,W,q,vt,Ut,Mt=0){if(!(R&&R.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Ht.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ut!==void 0&&(Pt=Pt[Ut]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt){let Xt=ft.getBoundFramebuffer(O.READ_FRAMEBUFFER);ft.bindFramebuffer(O.READ_FRAMEBUFFER,Pt);try{let Qt=R.textures[Mt],pe=Qt.format,Gt=Qt.type;R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Mt);let fe=Lu(Qt);if(fe.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(fe.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-W&&Y>=0&&Y<=R.height-q&&O.readPixels(z,Y,W,q,gt.convert(pe),gt.convert(Gt),vt)}finally{ft.bindFramebuffer(O.READ_FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(R,z,Y,W,q,vt,Ut,Mt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Ht.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ut!==void 0&&(Pt=Pt[Ut]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt)if(z>=0&&z<=R.width-W&&Y>=0&&Y<=R.height-q){let Xt=ft.getBoundFramebuffer(O.READ_FRAMEBUFFER);ft.bindFramebuffer(O.READ_FRAMEBUFFER,Pt);let Qt=R.textures[Mt],pe=Qt.format,Gt=Qt.type;R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Mt);let fe=Lu(Qt);if(fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ke=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ke),O.bufferData(O.PIXEL_PACK_BUFFER,vt.byteLength,O.STREAM_READ),O.readPixels(z,Y,W,q,gt.convert(pe),gt.convert(Gt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ft.bindFramebuffer(O.READ_FRAMEBUFFER,Xt);let Pe=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await ud(O,Pe,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ke),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,vt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ke),O.deleteSync(Pe),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,z=null,Y=0){let W=Math.pow(2,-Y),q=Math.floor(R.image.width*W),vt=Math.floor(R.image.height*W),Ut=z!==null?z.x:0,Mt=z!==null?z.y:0;$t.setTexture2D(R,0),ft.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Y,0,0,Ut,Mt,q,vt),ft.unbindTexture()},this.copyTextureToTexture=function(R,z,Y=null,W=null,q=0,vt=0){let Ut,Mt,Pt,Xt,Qt,pe,Gt,fe,ke,Pe=R.isCompressedTexture?R.mipmaps[vt]:R.image;if(Y!==null)Ut=Y.max.x-Y.min.x,Mt=Y.max.y-Y.min.y,Pt=Y.isBox3?Y.max.z-Y.min.z:1,Xt=Y.min.x,Qt=Y.min.y,pe=Y.isBox3?Y.min.z:0;else{let _e=Math.pow(2,-q);Ut=Math.floor(R.width*_e),Mt=Math.floor(R.height*_e),R.isDataArrayTexture?Pt=Pe.depth:R.isData3DTexture?Pt=Math.floor(Pe.depth*_e):Pt=1,Xt=0,Qt=0,pe=0}W!==null?(Gt=W.x,fe=W.y,ke=W.z):(Gt=0,fe=0,ke=0);let Ee=gt.convert(z.format),rn=gt.convert(z.type),Ft;z.isData3DTexture?($t.setTexture3D(z,0),Ft=O.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?($t.setTexture2DArray(z,0),Ft=O.TEXTURE_2D_ARRAY):($t.setTexture2D(z,0),Ft=O.TEXTURE_2D),ft.activeTexture(O.TEXTURE0),ft.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,z.flipY),ft.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),ft.pixelStorei(O.UNPACK_ALIGNMENT,z.unpackAlignment);let dn=ft.getParameter(O.UNPACK_ROW_LENGTH),Me=ft.getParameter(O.UNPACK_IMAGE_HEIGHT),xs=ft.getParameter(O.UNPACK_SKIP_PIXELS),on=ft.getParameter(O.UNPACK_SKIP_ROWS),Ko=ft.getParameter(O.UNPACK_SKIP_IMAGES);ft.pixelStorei(O.UNPACK_ROW_LENGTH,Pe.width),ft.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Pe.height),ft.pixelStorei(O.UNPACK_SKIP_PIXELS,Xt),ft.pixelStorei(O.UNPACK_SKIP_ROWS,Qt),ft.pixelStorei(O.UNPACK_SKIP_IMAGES,pe);let Xi=R.isDataArrayTexture||R.isData3DTexture,ys=z.isDataArrayTexture||z.isData3DTexture;if(R.isDepthTexture){let _e=Ht.get(R),Qe=Ht.get(z),Hn=Ht.get(_e.__renderTarget),Ne=Ht.get(Qe.__renderTarget);ft.bindFramebuffer(O.READ_FRAMEBUFFER,Hn.__webglFramebuffer),ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Ye=0;Ye<Pt;Ye++)Xi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ht.get(R).__webglTexture,q,pe+Ye),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ht.get(z).__webglTexture,vt,ke+Ye)),O.blitFramebuffer(Xt,Qt,Xt+Ut,Qt+Mt,Gt,fe,Gt+Ut,fe+Mt,O.DEPTH_BUFFER_BIT,O.NEAREST);ft.bindFramebuffer(O.READ_FRAMEBUFFER,null),ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(q!==0||R.isRenderTargetTexture||Ht.has(R)){let _e=Ht.get(R),Qe=Ht.get(z);ft.bindFramebuffer(O.READ_FRAMEBUFFER,D),ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,N);for(let Hn=0;Hn<Pt;Hn++)Xi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,_e.__webglTexture,q,pe+Hn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,_e.__webglTexture,q),ys?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Qe.__webglTexture,vt,ke+Hn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Qe.__webglTexture,vt),q!==0?O.blitFramebuffer(Xt,Qt,Xt+Ut,Qt+Mt,Gt,fe,Gt+Ut,fe+Mt,O.COLOR_BUFFER_BIT,O.NEAREST):ys?O.copyTexSubImage3D(Ft,vt,Gt,fe,ke+Hn,Xt,Qt,Ut,Mt):O.copyTexSubImage2D(Ft,vt,Gt,fe,Xt,Qt,Ut,Mt);ft.bindFramebuffer(O.READ_FRAMEBUFFER,null),ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ys?R.isDataTexture||R.isData3DTexture?O.texSubImage3D(Ft,vt,Gt,fe,ke,Ut,Mt,Pt,Ee,rn,Pe.data):z.isCompressedArrayTexture?O.compressedTexSubImage3D(Ft,vt,Gt,fe,ke,Pe.width,Pe.height,Pt,Ee,Pe.data):O.texSubImage3D(Ft,vt,Gt,fe,ke,Ut,Mt,Pt,Ee,rn,Pe):R.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,vt,Gt,fe,Ut,Mt,Ee,rn,Pe.data):R.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,vt,Gt,fe,Pe.width,Pe.height,Ee,Pe.data):O.texSubImage2D(O.TEXTURE_2D,vt,Gt,fe,Ut,Mt,Ee,rn,Pe);ft.pixelStorei(O.UNPACK_ROW_LENGTH,dn),ft.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Me),ft.pixelStorei(O.UNPACK_SKIP_PIXELS,xs),ft.pixelStorei(O.UNPACK_SKIP_ROWS,on),ft.pixelStorei(O.UNPACK_SKIP_IMAGES,Ko),vt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&O.generateMipmap(Ft),ft.unbindTexture()},this.initRenderTarget=function(R){Ht.get(R).__webglFramebuffer===void 0&&$t.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?$t.setTextureCube(R,0):R.isData3DTexture?$t.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?$t.setTexture2DArray(R,0):$t.setTexture2D(R,0),ft.unbindTexture()},this.resetState=function(){k=0,G=0,Z=null,ft.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}}});function ep(i,t,e){let n=(i+(e?.5:0)+(t?.8:0))%1,r=.6,o=1.48*r,a=(t?.72:.51)*Le(n,.49,.69,.702,.885)-.16*Le(n,.82,.92,.93,1);if(n<r)return{reach:o/2-n*1.48,lift:0,roll:a};let l=(n-r)/(1-r);return{reach:o*(l*l*(3-2*l)-.5),lift:.165*Math.sin(Math.PI*l)**2,roll:a}}function sc(i,t,e,n,r,o,a,l=null){let c=Math.max(0,Math.min(.1,(n-(i.lastTime??n))/1e3)),u=t-(i.x??t),f=e-(i.z??e);i.lastTime=n,i.x=t,i.z=e;let p=Math.hypot(u,f)/r,h=p>1e-4&&!a,d=l?l.yaw:h?Math.atan2(u,f):-t*.035;(i.yaw==null||a)&&(i.yaw=d);let m=d-i.yaw;i.yaw+=Math.atan2(Math.sin(m),Math.cos(m))*(1-Math.exp(-c*(l?7:h?23:10))),i.cycle=a?0:((i.cycle||0)+p/1.48)%1;let x=(g,_,M)=>g+Math.sign(_-g)*Math.min(Math.abs(_-g),M*c);i.walk=a?0:x(i.walk||0,l?l.step:h?1:0,h?8:4),i.nap=a?Number(o):x(i.nap||0,o&&!h?1:0,h?10:2.6)}function np(i,t,e,n,r,o,a=1){let l=i?0:1-t;return[(r?.56+.12*Math.sin(12*n):-.16+.048*Math.sin(n*2))*l+.085*t,.125*Math.sin(n*1.38)*l*(1-e)+a*.14*t,(o?.27*Math.sin(n*5):.069*Math.cos(n))*l-a*.18*t]}function ip(i,t,e,n,r=!1,o=null,a=0){let l={look:0,tilt:0,pitch:0,bow:0,stretch:0,left:0,right:0,wash:0,blink:0,mouth:0,twitch:0,wag:0,jump:0,twist:0,lean:0,turn:0,face:0,nap:!1,spark:0,joy:0,tap:0,guard:0,shift:0};if(r||n?.type==="sleep")return l;let c=i/1e3,u=c+t*1.713,f=!n||["sit","habit","moment"].includes(n.type);if(e===0&&(!n||n.type==="sit"||n.type==="habit")&&(l.look=Math.max(-.54,Math.min(.54,a*.13))),l.wag=[.22,.14,.3,.05,.33,.09,.11][e]*Math.sin(u*(e===3?.89:2.16)),l.twitch=f?.24*Math.max(0,Math.sin(u*1.43))**32*Math.sin(32*u):0,f&&(l.blink=Le(u%11,6,6.34,6.72,7.19),l.pitch=e===6?-.12:e===3?.085:0,l.tilt=(e===0?.14:.05)*Math.sin(u*.86)),n?.type==="love"&&(l.tilt=.18*Math.sin(u*5),l.pitch=-.13,l.wag=.28*Math.sin(u*4)),n?.type==="together"){let x=(i-n.start-n.out)/1e3,g=n.side,_=n.hold/1e3,M=Le(x,-.28,.6,_-.55,_+.23);if(l.face=M,l.turn=g*(n.kind==="nap"?.22:n.kind==="tag"?1.12+.13*n.height:.68),l.look=g*M*.32,l.wag*=1-M*.7,n.kind==="nap")l.nap=x>.6&&x<_-.88,l.blink=Le(x,.18,.61,_-.87,_-.39),l.tilt=-g*.16*M;else if(n.kind==="tag"){if(o){let{raise:b,reach:S,coil:w,duck:T,flick:y}=o;l.guard=-g*b,l.tap=S,l.shift=.105*S-.075*w-.14*T,l.bow=.51*w+.26*S+.32*T,l.pitch=(.24+.12*n.height)*M+.14*S-.17*T,l.tilt=g*(.11*w-.18*T+.075*y),l.twitch=.25*y,l.wag+=.21*g*(w-y),l.blink=.69*T}}else{let b=n.kind==="rub",S=Le(x,.4,1.26,_-1.42,_-.39);l.lean=g*S*(b?.11:.08),l.tilt=g*S*(.18+.09*Math.sin(x*4)),l.blink=S,l.joy=S,b?l.pitch=.14*S*Math.sin(x*3.1):g===1?(l.pitch=S*(.05+.19*Math.sin(x*6.4)),l.mouth=S*Math.max(0,Math.sin(x*6.4)),l.right=.62*S):l.bow=S*.47,l.bow+=Math.max(0,n.height)*S*.76,l.pitch+=n.height*.18*S}return l}if(n?.type!=="moment")return l;let p=(i-n.start)/1e3,h=Le(p,0,.68,3.54,4.4),d=Math.sin(p*3.4),m=Math.sin(p*6.25);switch(l.face=h,n.kind){case"wash":l.left=h,l.wash=h,l.look=-.29*h,l.pitch=h*(.34+.14*m),l.mouth=h*Math.max(0,m),l.tilt=-.18*h,l.blink=h*.88;break;case"knead":l.left=h*(1+m)*.35,l.right=h*(1-m)*.35,l.bow=.42*h,l.tilt=.12*h*m,l.blink=h;break;case"yawn":case"sing":l.mouth=Le(p,.65,1.46,2.38,3.28),l.pitch=-.52*l.mouth,l.blink=l.mouth,l.stretch=n.kind==="yawn"?.34*Le(p,2.4,3.14,3.36,4.4):0;break;case"stretch":l.stretch=Le(p,.08,1.4,2.8,4.25),l.blink=l.stretch,l.pitch=.21*l.stretch,l.wag=.3*h;break;case"pounce":case"spark":l.bow=Le(p,.2,.81,1.58,1.93)+.6*Le(p,2.32,2.56,2.7,3.17),l.twist=.16*l.bow*Math.sin(p*24),l.jump=Le(p,1.72,2.08,2.1,2.52)*(n.kind==="spark"?.68:.43),l.left=l.right=l.jump,l.tilt=.18*Le(p,2.6,3,3.5,4.4);break;case"peek":l.bow=.49*h,l.look=.52*h*d,l.twitch+=.18*h;break;case"pride":l.pitch=-.28*h,l.blink=.84*h,l.tilt=.14*h;break;case"stars":case"wish":l.pitch=-.54*h,l.look=.44*h*Math.sin(2*p),l.left=n.kind==="wish"?h:0;break;case"petal":case"drift":case"glint":l.pitch=-.25*h,l.look=.5*h*d,l.left=h*Math.max(0,-d),l.right=h*Math.max(0,d),l.jump=n.kind==="glint"?.3*l.left:0,l.tilt=n.kind==="drift"?.28*h:0;break;case"twirl":case"sway":l.twist=h*d*.34,l.tilt=-.28*h*d,l.wag=h*d*.55,l.jump=n.kind==="twirl"?.18*h*Math.abs(d):0;break;case"surf":l.bow=h*(.4+.38*d),l.tilt=.28*h*Math.cos(3.4*p),l.wag=h*d*.46;break;case"buzz":l.twitch=h*.31*Math.sin(16*p),l.wag=h*.42*Math.sin(12*p),l.look=h*.35*d;break;case"skip":l.jump=.37*(Le(p,.6,1,1.05,1.48)+Le(p,1.65,2.05,2.1,2.53)),l.left=l.jump*1.6,l.tilt=.38*Le(p,2.53,2.9,3.8,4.4);break;case"pluck":l.left=Le(p,.25,1.1,3.4,4),l.pitch=-.33*h+.63*Le(p,1.6,2.1,3.5,4.2),l.wash=Le(p,1.5,2,3.4,4),l.mouth=l.wash*Math.max(0,m),l.look=-l.wash*.3;break;case"bow":l.bow=Le(p,.35,1.75,2.68,4.18),l.pitch=.38*l.bow,l.blink=l.bow,l.twist=.11*h;break;case"fish":l.bow=.55*h,l.pitch=.37*h,l.look=-.3*h,l.left=h*Math.max(0,m),l.twitch=l.left*.22;break;case"follow":l.look=.55*h*d,l.pitch=h*(.25-.19*p),l.tilt=.23*h*Math.cos(p*3.4);break;case"flutter":l.left=l.right=h*(.52+.4*Math.sin(p*11)),l.tilt=.2*h*d,l.wag=h*d*.35;break;case"shade":l.pitch=-.42*h,l.left=Le(p,.65,1.3,3.25,4),l.wash=l.left,l.blink=l.left*.87,l.tilt=-.24*h;break;case"rise":l.bow=Le(p,0,.9,1.83,2.2),l.jump=.81*Le(p,1.9,2.44,2.6,3.32),l.left=l.right=l.jump,l.pitch=-.4*l.jump,l.twist=.3*h*d;break;default:l.pitch=-.19*h,l.look=.47*h*Math.sin(p*2),l.tilt=.24*h*d}return["look","stretch","peek","pounce","wash","knead","yawn"].includes(n.kind)||(l.spark=h),l}function sp(i,t,e,n){let r=i-t.start-t.out,o=t.hold,a=as((r+250)/450),l=as((r-o+620)/560),c=n>0?n-Math.PI:n+Math.PI,u=e-n,f=n+Math.atan2(Math.sin(u),Math.cos(u))*a,p=e+Math.atan2(Math.sin(c-e),Math.cos(c-e))*l,h=l>0?p:f,d=Math.max(1-as((r+200)/230),as((r-o+35)/210));return{yaw:h,step:d}}function rp(i,t,e,n,r){let o=t*(n?1.98:1.04),a=-t,l=.424+.36*i.reach+.107*i.follow-.13*i.raise,c=n?.25:e?.145:Math.max(.18,Math.min(.43,.35/r)),u=.145+.35*i.raise+(c-.145)*i.reach+.09*i.follow,f=.784*r+(e?0:.32);return{side:a,yaw:o,forward:l,height:u,weight:i.focus,dx:Math.sin(o)*f+Math.cos(o)*a*.24*r,dz:Math.cos(o)*f-Math.sin(o)*a*.24*r}}function op(i,t){let e=ic(1+i/385),n=ic(i/395);return{lift:(1-(1-e)**2)*(1-n**2)*((1.43-.072)/t-.25),reach:as(e)*as(1-n),brace:Le(i,-640,-455,-410,-285)+Le(i,300,405,430,635)}}var ic,as,Le,Zh=Wn(()=>{ic=i=>Math.min(1,Math.max(0,i)),as=i=>ic(i)**2*(3-2*ic(i)),Le=(i,t,e,n,r)=>as((i-t)/(e-t))*as((r-i)/(r-n))});function Cr(i,t,e){let n=new Ge,r=[],o=[],a=[];for(let l=0;l<i;l++)for(let c=0;c<=t;c++){let u=c/t,[f,p,h,d=u,m=l/(i-1)]=e(l,Bs*(u-.5),u);if(r.push(f,p,h),o.push(d,m),l&&c){let x=l*(t+1)+c,g=x-t-2;l>1&&a.push(g,g+1,x),l<i-1&&a.push(g,x,x-1)}}return n.setAttribute("position",new re(r,3)),n.setAttribute("uv",new re(o,2)),n.setIndex(a),Kh(n,t),n}function Kh(i,t){i.computeVertexNormals();let e=i.attributes.normal;for(let n=0;n<e.count;n+=t+1){let o=n===0||n+t===e.count-1?1:t;Ar.set(0,0,0);for(let a=n;a<=n+t;a+=o)Ar.add(vy.fromBufferAttribute(e,a));Ar.normalize();for(let a=n;a<=n+t;a+=o)e.setXYZ(a,Ar.x,Ar.y,Ar.z)}}function lp(i,t,e){let n=i?jh:Qh,r=Cr(bn.length+n.length,Ln,(c,u,f)=>{if(c>=bn.length){let[_,M,b]=n[c-bn.length];return[M*Ce(u),_,b*Xe(u),f,.22+.78*(c-bn.length+1)/n.length]}let[p,h,d,m,x]=bn[c],g=x*Jh(u);return[h*Ce(u),p,m+d*(Xe(u)-g),f,.22*c/(bn.length-1)]});r.attributes.position.setUsage(Sr),r.attributes.normal.setUsage(Sr);let o=r.attributes.position.clone(),a=o.clone();for(let c=0;c<oc.length*(Ln+1);c++){let u=Math.floor(c/(Ln+1)),f=Bs*(c%(Ln+1)/Ln-.5),[p,h,d,m]=oc[u];a.setXYZ(c,h*Ce(f),p,m+d*(Xe(f)-bn[u][4]*Jh(f)))}let l=i?null:o.clone();if(l)for(let c=0;c<l.count;c++){let u=Math.floor(c/(Ln+1)),f=Bs*(c%(Ln+1)/Ln-.5),[p,h,d,m,x]=My[u],g=(bn[u]?.[4]||0)*.18*Jh(f);l.setXYZ(c,t*(h-.46)+m*Ce(f),p-.145,d-.18+x*Xe(f)-g)}return{front:i,d:t,mesh:new nn(r,e),rest:o,seated:l,stride:a}}function Sy(i,t,e,n,r){let{front:o,mesh:a,rest:l,stride:c}=i,u=a.geometry.attributes.position,f=Xe(n),p=Ce(n),h=1/0;for(let b=0;b<oc.length;b++){let[S,,w,T]=oc[b],y=b*(Ln+1);h=Math.min(h,(1-r)*u.getY(y)+r*(f*S-p*(T-w)),(1-r)*u.getY(y+Ln/2)+r*(f*S-p*(T+w)))}let d=zi.clamp((-.142-h)/r,-.2,0),m=.134*(1-f)-.012*p,x=d+f*.142+p*.014,g=m+p*.142-f*.014,_=Math.atan2(e-g,t-x),M=o?jh:Qh;for(let b=0,S=0;b<bn.length+M.length;b++){let w=b<bn.length,T=w?0:(M[b-bn.length][0]-.08)/.92,y=n+(_-n)*Math.min(1,T*1.65),v=Xe(y),C=Ce(y),A=.74+.17*Math.min(1,T*1.6),I=o?-.07*Ce(ki*T):-.089*Ce(Bs*T)+.042*Ce(ki*T),U=x+(t-x)*T,L=g+(e-g)*T+I;for(let D=0;D<=Ln;D++,S++){let N=c.getZ(S)*(w?1:A),k=w?c.getX(S):l.getX(S)*A,G=w?d+f*c.getY(S)-p*N:U-C*N,Z=w?m+p*c.getY(S)+f*N:L+v*N;u.setXYZ(S,u.getX(S)+(k-u.getX(S))*r,u.getY(S)+(G-u.getY(S))*r,u.getZ(S)+(Z-u.getZ(S))*r)}}}function by(i,t,e,n,r,o,a,l,c){if(i.dy===t&&i.dz===e&&i.bend===n&&i.angle===r&&i.walk===o&&i.nap===a&&i.sit===l&&i.roll===c)return;Object.assign(i,{dy:t,dz:e,bend:n,angle:r,walk:o,nap:a,sit:l,roll:c});let{front:u,d:f,mesh:p,rest:h,seated:d}=i,m=u?jh:Qh,x=p.geometry,g=x.attributes.position,_=Math.atan2(e,t)*(.46+.54*o),M=1-.46*a;for(let b=0,S=0;o<1&&b<bn.length+m.length;b++){let w=b<bn.length,T=m[b-bn.length],y=w?0:T[0],v=Math.min(1,y*1.6),C=r+(_-r)*v*v,A=Xe(C),I=Ce(C),U=w?1:M*(1-(u?.06:.12)*o*v),L=w?0:f*T[3]*(1-o)*M,D=4*y*Math.max(0,1-y)*n,N=t*y-I*D+Math.max(0,.63-t)*.14*(1-y),k=e*y+A*D-(u?.056:0)*(1-o)*y**3;for(let G=0;G<=Ln;G++,S++){let Z=w?h.getY(S):0,X=h.getZ(S)*U;g.setXYZ(S,L+h.getX(S)*U,(w?0:N)+A*Z-I*X,k+I*Z+A*X)}}if(d&&l>0){let b=l/(1-o);for(let S=0;S<g.array.length;S++)g.array[S]+=(d.array[S]-g.array[S])*b}o>0&&Sy(i,t,e,c,o),g.needsUpdate=!0,Kh(x,Ln),x.boundingBox=null,x.boundingSphere=null}function cp(i,t,e,n=0,r,o=1){let{walk:a,nap:l,cycle:c}=i,u=r?.stretch||0,f=Math.max(0,1-a-l-u);for(let p of i.feet){let{d:h,front:d,mesh:m}=p,x=ep(c,d,h>0),g=d&&r?.bat?.side===h?r.bat:null,_=d&&h<0?t?.29*t:.38*n:0,M=d&&r?Math.max(0,h*r.guard):0,b=M?r.tap:0,S=d&&r?h<0?r.left:r.right:0,w=h*(d?.165+.11*a+.104*u:.46-.15*a-.143*u),T=.1*M+.49*b+(d?.512-.017*a:.18-.712*a)+a*x.reach+_+.24*S+(d?.57:-.77)*u,y=.145+M*(.34-.095*(r?.height||0))+.05*(M-b)+a*x.lift+_+S*(.24+.52*(r?.wash||0));g&&(w=zi.lerp(w,h*.24,g.weight),T=zi.lerp(T,g.forward,g.weight),y=zi.lerp(y,g.height,g.weight));let v=d?.396+.059*a+.12*b:-.068-.437*a-.44*u,C=(d?.936:.568)+(d?.004:.372)*a+e+(d?-.29:.53)*u-(d?.19:.09)*(r?.bow||0);m.position.set(w+o*(d?-.31:.24)*l,y,T+l*(d?.24:-.25));let A=(d?-.064:.029)+(d?-.043:.095)*a,I=-.58*M+.41*b-.56*S;by(p,Math.max(.26,C-y)*(1-.34*l),v-T,A,I,a,l,f,x.roll)}return f}function hp(i){let t=r=>Cr(33,48,(o,a,l)=>{let c=ki*o/32,u=Ce(c),f=u*Xe(a),p=-Xe(c),h=i?Math.max(0,1-((f-.28)/.66)**2)*(.092+.027*Xe(10*a+2*p)):0;if(r){let m=.46-.132*f-.036*p+.66*h,x=.084*ko(-(((f-.23)/.51)**2))*Math.max(p,0)**2;return[-u*Ce(a)*m,.738*f+.059*f*f-.001,(.548-.094*f)*p+.321*f+.032+x+h*u*u*p*.44,l,1-o/32]}let d=.555-.135*f-.032*p+h;return[-u*Ce(a)*d,.768*f+.095*f*f-.013,.592*p-.042*f+h*u*u*p,l,1-o/32]}),e=t(!1),n=t(!0);return e.morphAttributes.position=[n.attributes.position],e.morphAttributes.normal=[n.attributes.normal],e}function up(i){return Cr(41,64,(t,e,n)=>{let r=ki*t/40,o=Ce(r),a=-Xe(r),l=ko(-(((a+.36)/.48)**2)),c=o*Ce(e)*(.873+.109*l-.046*a),u=.706*a+.042*a*a,f=.104*ko(-((c/.245)**2+((u+.22)/.17)**2))*Math.max(0,Xe(e)),p=o*Xe(e)*(.717+.045*l)+f,h=i?l*Math.pow(ap(Ce(e)),6)*(.083+.102*Xe(12*(a+.32))**4):0;return[c+Math.sign(c)*h,u-.48*h,p,n,t/40]})}function fp(i){let t=[[0,-.216,0],[.52,-.193,0],[.84,-.121,0],[.98,-.043,0],[1,.041,0],[.962,.107,0],[.874,.155,0],[.781,.163,0],[.714,.14,.5],[.671,.102,.91],[.59,.05,1],[.39,-.011,1],[0,-.045,1]],e=[],n=new ee(i),r=new ee("#ff9f91"),o=Cr(t.length,32,(a,l,c)=>{let[u,f,p]=t[a],h=wy.getPoint(c);return e.push(...n.clone().lerp(r,p).toArray()),[h.x*u,.11+(h.y-.11)*u,f-.07*h.y*u]});return o.setAttribute("color",new re(e,3)),o}function dp(){let i=[[-.06,0,0],[-.048,.03,.021],[-.018,.069,.042],[.012,.084,.049],[.031,.08,.041],[.043,.056,.028],[.046,0,0]];return Cr(i.length,20,(t,e)=>{let[n,r,o]=i[t];return[r*Ce(e),n,o*Xe(e)]})}function pp(i,t){let e=Cr(Qn+6,zo,(r,o,a)=>[Xe(o),Ce(o),r,r/(Qn+5),a]);e.attributes.position.setUsage(Sr),e.attributes.normal.setUsage(Sr);let n=Array.from({length:Qn+1},(r,o)=>{let a=o/Qn;return i?.116+.117*Ce(ki*a*.94):.106+.024*Ce(ki*a)-.026*a});return{mesh:new nn(e,t),radii:n,lag:0}}function mp(i,t,e,n,r){let{tail:o,trunk:a,nap:l,walk:c,cycle:u}=i,{mesh:f,radii:p}=o,h=Math.min(1-l,c+(n?.stretch||0)),d=1-h-l,m=r?.tailSide??i.side;f.position.set(m*.235*l,-.317*d+.183*h-.14*l,-.506+.206*l).multiply(a.scale).applyQuaternion(a.quaternion).add(a.position);let x=t-o.time,g=i.body.rotation.y-(o.heading??i.body.rotation.y);o.time=t,o.heading=i.body.rotation.y;let _=e||!(x>=0&&x<=.5);o.lag=_?0:zi.clamp(o.lag*ko(-7*x)+Math.atan2(Ce(g),Xe(g)),-.94,.94),o.carry=_?h:zi.damp(o.carry,h,9,x);let M=f.geometry,b=M.attributes.position,S=e?0:(n?.wag||0)+.16*(r?.lean||0),w=e?0:t,T=(r?.tailFold||0)*d,y=e?0:1-l;Rr.set(0,0,0),Er.set(0,1,0);for(let v=0,C=0;v<=Qn+5;v++){let A=Math.min(v,Qn),I=A/Qn,U=(v-A)*ki/10;if(v<=Qn){let N=y*(.14*Ce(2.2*w-2.7*I)+.21*h*Ce(Bs*u-2*I)),k=y*Math.max(0,Xe(w*1.14-1.6*I))**10*Ce(7*w-4*I),G=Math.min(1-l,h+I*(o.carry-h));if(sn.copy(Ty[v]).multiplyScalar(1-l-G),sn.addScaledVector(Ay[v],G).addScaledVector(Ey[v],l),sn.x*=m,sn.x+=I*(N+.53*y*o.lag+.44*S)+.39*I**3*k,sn.y+=d*I*(.24*S+.09*N),sn.z+=I*(.43*S+.3*N),G&&sn.applyAxisAngle(Cy,G*(y*.42*I*Ce(1.63*w-2.7*I)-.56*(n?.stretch||0))),T&&sn.applyAxisAngle(Ry,m*T),sn.normalize(),v){let Z=p[v]+.009-f.position.y-Rr.y;if(sn.y*$h<Z){let X=Math.min(.99,Z/$h);sn.setY(0).setLength(Math.sqrt(1-X*X)).setY(X)}Rr.addScaledVector(sn,$h)}Er.projectOnPlane(sn).normalize(),rc.crossVectors(sn,Er)}let L=v===0||v===Qn+5?0:p[A]*Xe(U),D=p[A]*Ce(U);for(let[N,k]of Iy)b.setXYZ(C++,Rr.x+sn.x*D+L*(Er.x*N+rc.x*k),Rr.y+sn.y*D+L*(Er.y*N+rc.y*k),Rr.z+sn.z*D+L*(Er.z*N+rc.z*k))}b.needsUpdate=!0,Kh(M,zo),M.boundingBox=null,M.boundingSphere=null}var Ce,Xe,ki,ap,ko,Bs,Ar,vy,bn,oc,jh,Qh,My,Ln,Jh,wy,Qn,zo,$h,tu,Ty,Ay,Ey,sn,Er,rc,Rr,Ry,Cy,Iy,gp=Wn(()=>{Os();Zh();({sin:Ce,cos:Xe,PI:ki,abs:ap,exp:ko}=Math),Bs=2*ki;Ar=new B,vy=new B;bn=[[-.142,0,0,.056,0],[-.141,.093,.132,.055,.09],[-.134,.124,.165,.056,.15],[-.114,.144,.186,.059,.17],[-.081,.155,.191,.058,.17],[-.044,.152,.181,.052,.155],[-.006,.14,.155,.039,.115],[.029,.124,.128,.018,.045],[.063,.113,.113,.004,0]],oc=[[.003,0,0,.051],[.005,.059,.074,.048],[.011,.089,.111,.045],[.027,.103,.125,.043],[.054,.107,.127,.041],[.078,.104,.119,.034],[.1,.097,.102,.017],[.119,.09,.09,-.002],[.142,.085,.084,-.014]],jh=[[.16,.111,.117,.007],[.24,.12,.126,.019],[.34,.133,.139,.041],[.46,.147,.152,.071],[.6,.158,.163,.097],[.76,.169,.174,.112],[.9,.169,.178,.103],[1,.153,.155,.078],[1.09,.098,.105,.047],[1.13,0,0,.03]],Qh=[[.16,.118,.123,0],[.26,.134,.14,0],[.39,.162,.169,0],[.52,.191,.208,0],[.66,.214,.249,0],[.8,.235,.275,0],[.93,.241,.287,0],[1.06,.213,.241,0],[1.16,.144,.159,0],[1.21,0,0,0]],My=[[.003,.457,.118,0,0],[.004,.46,.115,.084,.216],[.009,.463,.084,.121,.307],[.022,.462,.056,.143,.359],[.051,.459,.028,.156,.394],[.092,.454,.004,.161,.412],[.126,.451,-.026,.159,.406],[.151,.45,-.063,.155,.389],[.168,.447,-.112,.156,.356],[.185,.446,-.14,.165,.351],[.216,.445,-.139,.182,.359],[.267,.441,-.125,.202,.374],[.33,.432,-.114,.219,.381],[.403,.417,-.108,.228,.373],[.481,.397,-.108,.227,.353],[.557,.366,-.111,.218,.314],[.64,.329,-.116,.188,.248],[.699,.303,-.121,.122,.161],[.727,.29,-.127,0,0]],Ln=32,Jh=i=>ko(-(((ap(i)-ki/8)/.116)**2));wy=new Ui([[0,-.26],[.258,-.202],[.305,.025],[.236,.298],[.09,.513],[0,.552],[-.09,.513],[-.236,.298],[-.305,.025],[-.258,-.202]].map(([i,t])=>new B(i,t,0)),!0);Qn=32,zo=14,$h=2.22/Qn,tu=i=>new Ui(i.map(t=>new B(...t))).getPoints(Qn).map(t=>t.normalize()),Ty=tu([[.58,-.4,-.81],[.97,-.26,-.18],[.94,-.11,.36],[.8,.02,.65],[.47,.33,.84],[.16,.85,.55],[.23,.96,.04],[.58,.7,-.38]]),Ay=tu([[0,.23,-1],[0,.39,-.91],[0,.73,-.69],[0,.96,-.3],[0,1,.07],[0,.94,.33],[0,.73,.68],[0,.12,1]]),Ey=tu([[.91,-.33,.08],[.68,-.3,.7],[.25,-.2,.96],[.01,-.08,1],[-.22,0,.98],[-.63,0,.79],[-.97,.02,.33],[-1,.06,.09]]);sn=new B,Er=new B,rc=new B,Rr=new B,Ry=new B(0,1,0),Cy=new B(1,0,0),Iy=Array.from({length:zo+1},(i,t)=>[Xe(Bs*t/zo),Ce(Bs*t/zo)])});function zn(i,t,e,n,r,o){let a=2*Math.PI*r/4,l=Math.max(o-2*r,0),c=Math.PI/4;Go.copy(t),Go[n]=0,Go.normalize();let u=.5*a/(a+l),f=1-Go.angleTo(i)/c;return Math.sign(Go[e])===1?f*u:l/(a+l)+u+u*(1-f)}var Go,ac,_p=Wn(()=>{Os();Go=new B;ac=class i extends pi{constructor(t=1,e=1,n=1,r=2,o=.1){let a=r*2+1;if(o=Math.min(t/2,e/2,n/2,o),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:r,radius:o},a===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let c=new B,u=new B,f=new B(t,e,n).divideScalar(2).subScalar(o),p=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,m=p.length/6,x=new B,g=.5/a;for(let _=0,M=0;_<p.length;_+=3,M+=2)switch(c.fromArray(p,_),u.copy(c),u.x-=Math.sign(u.x)*g,u.y-=Math.sign(u.y)*g,u.z-=Math.sign(u.z)*g,u.normalize(),p[_+0]=f.x*Math.sign(c.x)+u.x*o,p[_+1]=f.y*Math.sign(c.y)+u.y*o,p[_+2]=f.z*Math.sign(c.z)+u.z*o,h[_+0]=u.x,h[_+1]=u.y,h[_+2]=u.z,Math.floor(_/m)){case 0:x.set(1,0,0),d[M+0]=zn(x,u,"z","y",o,n),d[M+1]=1-zn(x,u,"y","z",o,e);break;case 1:x.set(-1,0,0),d[M+0]=1-zn(x,u,"z","y",o,n),d[M+1]=1-zn(x,u,"y","z",o,e);break;case 2:x.set(0,1,0),d[M+0]=1-zn(x,u,"x","z",o,t),d[M+1]=zn(x,u,"z","x",o,n);break;case 3:x.set(0,-1,0),d[M+0]=1-zn(x,u,"x","z",o,t),d[M+1]=1-zn(x,u,"z","x",o,n);break;case 4:x.set(0,0,1),d[M+0]=1-zn(x,u,"x","y",o,t),d[M+1]=1-zn(x,u,"y","x",o,e);break;case 5:x.set(0,0,-1),d[M+0]=zn(x,u,"x","y",o,t),d[M+1]=1-zn(x,u,"y","x",o,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}}});function xp({group:i,oval:t,drum:e,box:n,tube:r,shape:o,basic:a,pot:l,wood:c,oak:u,ivory:f,teal:p,rose:h,dark:d,gold:m}){let{sin:x,cos:g,PI:_}=Math,M="#edaa48",b="#ed7494",S="#276660",w="#6dcdd6";function T(C,A,I,U,L){o(C,new mi(L),a("#ffeb84"),A,I,U,1,1.56,1)}function y(C,A,I,U,L){for(let D=0;D<5;D++){let N=D*2*_/5;t(C,b,A+L*.55*x(N),I+L*.55*g(N),U,L*.52)}t(C,h,A,I,U+.05,L*.57),t(C,m,A,I,U+L*.72,L*.23)}function v(C,A){if(e(C,p,0,.06,0,1.12,.15,1.02),e(C,"#94bf68",0,.16,0,1.07,.08),A==="fountain"){for(let L=0;L<2;L++){let D=.93-.42*L,N=.34+L*.62;e(C,f,0,N,0,D,.26,D*.65),e(C,w,0,N+.14,0,D*.91,.06),e(C,M,0,N+.33,0,.09,.44,.2)}for(let L=0;L<6;L++){let D=x(L*_/3),N=g(L*_/3);r(C,w,.044,[0,1.4,0],[D*.28,1.49,N*.28],[D*.43,1.13,N*.43]),r(C,w,.05,[D*.37,1.1,N*.37],[D*.58,1,N*.58],[D*.67,.51,N*.67])}return}if(A==="starRoses"){for(let L of[-1,0,1]){let D=L*.59,N=L?1:1.55;r(C,S,.053,[0,.15,0],[D,.63,0],[D,N,0]),y(C,D,N,0,.4),T(C,D,N,.33,.15),t(C,p,D*.68+.22,.45,.21,.24,.1,.09).rotation.z=.62}return}let I=A.startsWith("wishingWell"),U=A==="pavilion";if(I){for(let L=0;L<3;L++)for(let D=0;D<10;D++){let N=(D+L*.5)*_/5;n(C,D%2?f:"#ffd69e",.72*x(N),.25+L*.21,.72*g(N),.44,.2,.17,.035).rotation.y=N}e(C,w,0,.65,0,.67,.06);for(let L of[-1,1])n(C,c,L*.62,1,0,.13,1.48,.14);e(C,A==="wishingWell2"?m:h,0,1.86,0,.12,.65,1.08,8),e(C,c,0,1.3,0,.066,1.6).rotation.z=_/2,e(C,u,0,1.1,0,.02,.4),e(C,M,0,.93,0,.21,.27,.15);for(let L of A==="wishingWell2"?[-1,1]:[0])T(C,L*.31,1.85,.79,.18);return}for(let L of[-1,1]){for(let D of[-.42,.42])e(C,S,L*.76,.82,D,.061,1.28);n(C,M,0,1.46,L*.42,1.7,.1,.09),n(C,U?"#865b97":p,L*.44,1.7,0,1.12,.12,1.29,.055).rotation.z=-L*.56;for(let D=0;D<3;D++)y(C,L*.8,.32+D*.29,.51,.19)}if(U){for(let L of[-1,1])t(C,m,L*.28,1.15,.66,.23,.39,.09).rotation.z=-L*.72,t(C,h,L*.24,.79,.66,.225,.21,.09);t(C,d,0,.97,.72,.066,.32,.085)}else A==="extension"?(n(C,f,0,.86,.54,.81,.12,.08),n(C,f,0,.86,.54,.12,.81,.08)):l(C,0,.18,0,.48)}return function(A,I){if(I==="bell")e(A,c,0,.1,0,1,.2),t(A,m,0,.28,0,.84,.83,.84),e(A,M,0,.28,0,.93,.12),e(A,d,0,1.16,0,.084,.26),t(A,f,0,1.31,0,.27,.12,.27);else if(I==="guardian"){t(A,m,0,.42,0,.32,.42,.29),t(A,m,0,.86,0,.42,.33,.31);for(let U of[-1,1])e(A,m,U*.24,1.18,0,.018,.3,.135),t(A,d,U*.16,.9,.29,.031);t(A,h,0,.71,.3,.054)}else if(I==="bunting"){r(A,c,.04,[-1.42,.42,0],[0,0,0],[1.42,.42,0]);for(let U of[-1,0,1])e(A,[m,h,p][U+1],U*.91,.18*U*U-.5,0,.47,1,.01,3).rotation.y=.52}else if(I==="rail"){r(A,c,.045,[-1.64,.8,0],[0,.54,0],[1.64,.8,0]);for(let U of[-1,0,1]){let L=i(A,U*1.04,U*U*.13,0);L.rotation.z=U*.13,n(L,f,0,0,0,.93,1.2,.08,.04),n(L,[p,h,M][U+1],0,.06,.05,.79,.86,.04),t(L,f,0,.03,.095,.25,.21,.06);for(let D of[-1,1])e(L,f,D*.16,.22,.1,.01,.23,.1);n(L,u,0,.56,.11,.14,.35,.14,.035)}}else if(["golden","night","lantern","day"].includes(I)){let U=I==="night"||I==="lantern";n(A,c,0,0,0,2.4,2.08,.24,.12),n(A,U?"#343460":I==="day"?w:"#ff8560",0,0,.13,2.19,1.88,.08),t(A,a(U?"#ffeecc":"#ffe069"),.37,.32,.22,.4,.4,.064);for(let L=0;L<3;L++)n(A,[p,w,S][L],0,-.42-.2*L,.23+L*.06,2.2,.26,.1,.05);if(U)for(let L=0;L<3;L++)T(A,-.88+L*.3,.47+.22*x(L*4),.23,.07);if(I==="lantern"){t(A,h,-.44,.13,.71,.45,.64,.45);for(let L of[-1,1])e(A,M,-.44,.13+L*.59,.71,.23,.14)}}else if(I.startsWith("room-")){let U=rooms[Number(I.slice(5))-1];n(A,u,0,0,0,3,.16,1.83,.07),n(A,f,0,.94,-.84,3,1.87,.15);for(let L of[-1,1]){let D=(L<0?U.left:U.right)[1];n(A,D,L*.72,.41,0,1.25,.56,1.24,.17),n(A,D,L*.72,.79,-.49,1.28,1.25,.36,.15),t(A,f,L*.72,1.08,-.32,.08)}}else if(I==="journal"||I==="finder"||I==="matchmaker")if(n(A,p,0,.89,0,1.46,1.79,.44,.1),n(A,f,.08,.89,0,1.39,1.62,.29,.07),n(A,M,-.49,.89,.23,.076,1.76,.04),I==="finder")o(A,new Ze(.47,.077,10,40),m,.09,1.07,.32),n(A,u,.64,.48,.32,.18,.81,.17,.07).rotation.z=.76;else{for(let U of[-1,1])t(A,I==="journal"?m:b,.1+U*.175,.93,.29,.24,.42,.1).rotation.z=-U*.7;n(A,h,.35,.05,0,.28,.46,.03)}else if(I.startsWith("nursery")){for(let U of[-1,1]){let L=I==="nursery12",D=L?(U+1)*.52:0,N=L?0:U*.95;t(A,U<0?h:"#9066b3",N,D+.22,0,.91,.35,.76),t(A,f,N,D+.48,0,.77,.15,.65),I==="nursery12"&&n(A,u,U*.83,.83,0,.12,1.54,.18)}return .53}else v(A,I);return .18}}var yp=Wn(()=>{Os()});function Mp({group:i,shape:t,oval:e,drum:n,tube:r,bake:o}){let a=new ts(1,10,7),l=(x,g,_,M,b,S,w=S,T=S)=>Math.max(S,w,T)<.12?t(x,a,g,_,M,b,S,w,T):e(x,g,_,M,b,S,w,T),c=(x,g,_,M,b,S,w)=>t(x,new Ze(S,w,8,36),g,_,M,b),u=(x,g,_,M,b)=>c(x,g,0,_,0,M,b).rotation.x=bi/2,f=(x,g,_,M,b,S,w,T=.015)=>{let y=new On(g.map(([v,C])=>new ct(w*v,w*C)));return t(x,new As(y,{depth:T,bevelSize:.009,bevelThickness:.008,bevelSegments:2}),_,M,b,S)},p=[[0,1],[.21,.23],[.82,0],[.21,-.23],[0,-1],[-.21,-.23],[-.82,0],[-.21,.23]];function h(x,g,_){n(x,cs,0,-.895,0,_,.176,_*.98,48),n(x,g,0,-.89,0,_+.01,.092,_+.01,48),u(x,kn,-.97,_,.028),u(x,Gi,-.811,_,.026),n(x,kn,0,-.785,0,_*.91,.06,_,48);for(let M=0;M<12;M++){let b=M*bi/6;l(x,Ir,wi(b)*_,-.89,ls(b)*_,.038)}}function d(x,g,_,M){let b=i(x);h(x,g,.56),n(x,Gi,0,-.59,0,.115,.33,.32),l(x,g,0,-.47,0,.175,.119,.175),u(x,Ir,-.47,.17,.019),n(x,kn,0,-.33,0,.346,.18,.09);for(let w of[-1,1])r(b,Gi,.058,[w*.51,.43,0],[w*.78,.5,0],[w*.875,.36,0],[w*.77,.115,0],[w*.37,-.126,0]),l(b,g,w*.776,.49,0,.079);let S=[[0,-.315],[.29,-.255],[.45,-.08],[.545,.19],[.59,.48],[.54,.48],[.49,.18],[.355,0],[0,-.17]];t(b,new xo(S.map(([w,T])=>new ct(w,T)),48),Gi,0,0,0),u(b,kn,.47,.579,.043),u(b,Ir,.503,.582,.023);for(let w of[-1,1])l(b,kn,0,.165,w*.52,.356,.351,.079),l(b,g,0,.165,w*.535,.317,.318,.08),c(b,Ir,0,.165,w*.571,.309,.021),f(b,_.map(([T,y])=>[T,-y]),cs,0,.165,w*.617,.021).rotation.y=w<0?bi:0;if(M)for(let w=0;w<8;w++){let T=w*bi/4,y=.46,v=.215+.106*ls(T*4),C=n(b,kn,y*wi(T),.49+v/2,y*ls(T),.03,v,.17,6);C.rotation.y=T,l(b,w%2?Ir:g,y*wi(T),.49+v,y*ls(T),.066)}return o(b,zs),w=>{b.rotation.y=.46*wi(w*1.52)}}function m(x,g){let _=g?"#ffbd26":"#fff7ec",M=g?"#ffe381":"#ffffff",b=g?"#f57226":"#ff9191";h(x,g?vp:Pr,.61),l(x,Pr,0,-.73,0,.57,.086,.51),l(x,_,0,-.346,0,.472,.568,.401),l(x,M,0,-.393,.224,.364,.377,.235),r(x,_,.094,[.13,-.61,-.12],[.34,-.6,-.38],[.485,-.32,-.31],[.443,-.16,-.254]),l(x,g?Gi:cs,.443,-.16,-.254,.099),u(x,Pr,-.025,.411,.069),l(x,Gi,0,-.09,.49,.108),c(x,kn,0,-.09,.49,.106,.017).rotation.x=bi/2,l(x,cs,0,-.126,.592,.018,.025,.01);let S=i(x,.222,-.42,.451);S.rotation.z=-.31,l(S,kn,0,0,0,.202,.288,.062),l(S,Gi,0,0,.016,.178,.255,.062),f(S,p,g?Pr:kn,0,0,.077,.139),o(S,zs),l(x,_,.389,-.312,.349,.165,.238,.153).rotation.z=.34;let w=i(x,0,.335,0);l(w,_,0,0,0,.578,.453,.467);for(let v of[-1,1]){l(x,_,v*.292,-.636,.275,.202,.126,.2);for(let A=-1;A<=1;A++)l(x,M,v*.292+A*.073,-.64,.402,.067,.079,.086);let C=i(w,v*.34,.285,0);C.rotation.z=-v*.38,n(C,_,0,.09,0,.036,.419,.257).scale.z=.76,l(C,_,0,.299,0,.036,.035,.028),f(C,[[-1,-1],[0,1.42],[1,-1]],b,0,.068,.117,.123).rotation.x=-.359,o(C,zs),r(w,cs,.021,[v*.112,.026,.46],[v*.201,.092,.435],[v*.299,.032,.398]),l(w,b,v*.288,-.076,.395,.077,.043,.018).rotation.y=v*.45,l(w,M,v*.077,-.103,.42,.122,.083,.061),r(w,cs,.011,[0,-.073,.485],[v*.064,-.127,.484],[v*.122,-.096,.482]);for(let A=0;A<2;A++)r(w,cs,.01,[v*.359,-.047-A*.059,.358],[v*.45,-.036-A*.083,.307],[v*.542,-.022-A*.114,.228]);l(w,g?kn:v<0?cs:"#db782b",v*.141,.318,.26,.055,.134,.069).rotation.x=-.67}if(l(w,g?Pr:"#cd3745",0,-.052,.477,.047,.03,.032),g){c(w,kn,0,.42,0,.298,.042).rotation.x=bi/2;for(let v=0;v<6;v++){let C=v*bi/3;t(w,new mi(.098),v%2?vp:Pr,.269*wi(C),.478,.269*ls(C),.87,1.43,.88)}}o(w,zs);let T=i(x,-.481,-.193,.222);l(T,_,0,.265,0,.139,.41,.141),l(T,_,0,.615,0,.177,.183,.16),l(T,b,0,.596,.153,.083,.064,.023);for(let v=-1;v<=1;v++)l(T,b,v*.076,.711-.02*Math.abs(v),.134,.028,.034,.023);o(T,zs);let y;if(g){y=i(x,0,.278,-.434),c(y,Gi,0,0,0,.681,.022),c(y,kn,0,0,0,.621,.012);for(let v=0;v<16;v++){let C=v*bi/8;f(y,p,v%2?Ir:Gi,.683*wi(C),.683*ls(C),0,v%2?.052:.09).rotation.z=-C}o(y,zs)}return v=>{T.rotation.x=.52+.47*wi(v*3.84),T.rotation.z=.116+.034*ls(v*3.84),y&&(y.rotation.z=v*.34,w.rotation.z=.075*wi(v*1.92))}}return({cat:x,royal:g,color:_,crest:M,grand:b})=>{let S=new Jn,w=x?m(S,g):d(S,_,M,b);o(S,zs);let T=[];if(b){let y=g?7:2;for(let v=0;v<y;v++){let C=f(S,p,new di({color:v%2?"#ffea70":"#fffbe3"}),0,0,0,.08);C.material.userData.local=!0,T.push(C)}}return S.userData.animate=y=>{w(y),T.forEach((v,C)=>{let A=y*.43+C/T.length,I=A%1;v.position.set((C%2?1:-1)*(.64+.07*ls(C+6*I)),.1+.77*I,.34+.146*wi(C)),v.scale.setScalar(.02+1.23*wi(I*bi)**4),v.rotation.z=A*bi})},S.userData.animate(0),S}}var zs,bi,wi,ls,kn,Gi,Ir,cs,Pr,vp,Sp=Wn(()=>{Os();zs=new Fi({vertexColors:!0,metalness:.18,roughness:.245}),{PI:bi,sin:wi,cos:ls}=Math,kn="#e69a23",Gi="#ffd45c",Ir="#fff2ae",cs="#302036",Pr="#c82137",vp="#008b82"});function wp(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),o={},a={},l=i[0].morphTargetsRelative,c=new Ge;c.morphTargetsRelative=l;let u=0;for(let f=0;f<i.length;++f){let p=i[f],h=0,d=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in p.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(p.attributes[m]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(l!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in p.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(p.morphAttributes[m]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=p.index.count;else if(p.attributes.position!==void 0)m=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(u,m,f),u+=m}}if(e){let f=0,p=[];for(let h=0;h<i.length;++h){let d=i[h].index;for(let m=0;m<d.count;++m)p.push(d.getX(m)+f);f+=i[h].attributes.position.count}c.setIndex(p)}for(let f in o){let p=bp(o[f]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,p)}for(let f in a){let p=a[f][0].length;if(p!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let h=0;h<p;++h){let d=[];for(let x=0;x<a[f].length;++x)d.push(a[f][x][h]);let m=bp(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(m)}}}return c}function bp(i){let t,e,n,r=-1,o=0;for(let u=0;u<i.length;++u){let f=i[u];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let p=f.isInterleavedBufferAttribute?yn:f.gpuType;if(r===-1&&(r=p),r!==p)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=f.count*e}let a=new t(o),l=new mn(a,e,n),c=0;for(let u=0;u<i.length;++u){let f=i[u];if(f.isInterleavedBufferAttribute){let p=c/e;for(let h=0,d=f.count;h<d;h++)for(let m=0;m<e;m++){let x=f.getComponent(h,m);l.setComponent(h+p,m,x)}}else a.set(f.array,c);c+=f.count*e}return r!==void 0&&(l.gpuType=r),l}var Py,gb,Tp=Wn(()=>{Os();Py=new Float64Array(1),gb=new Int32Array(Py.buffer)});var tv=Kp(()=>{zu();Gu();Xu();Os();gp();Zh();_p();yp();Sp();Tp();var{sin:zt,cos:se,PI:Ae}=Math,Gn=2*Ae,Te="#965132",qe="#d7894f",ge="#fff0ce",Ke="#277a76",ze="#e36152",un="#352538",Fe="#ffbc4c",gs=new $i,Wt=new _i(-8,8,4.75,-4.75,.1,150),An=document.createElement("canvas"),Ap=An.getContext("webgl2",{antialias:!0,alpha:!1}),be=Ap&&new tc({canvas:An,context:Ap,antialias:!0}),hc=new Cs("#fff5ed","#ffcfcb",1.85),Dn=new xi("#fff0cb",2.05);Dn.position.set(-6,10,-3);var dc=new xi("#fff0dd",1.22);dc.position.set(4,5,7);gs.add(dc);be&&(be.shadowMap.enabled=!0,be.shadowMap.type=Is,Object.assign(Dn.shadow.camera,{left:-10,right:10,bottom:-9,top:9,near:.1,far:30}),Dn.shadow.normalBias=.018,Dn.shadow.bias=-2e-4,Dn.shadow.radius=3.5);function Pp(i){i.traverse(t=>{t.isMesh&&t.material.isMeshStandardMaterial&&(t.receiveShadow=!0,t.castShadow=!0)})}gs.add(hc,Dn);var eu=new Map,Lp=new ts(1,24,16),gu=new pi;function Dp(i){return typeof i!="string"?i:(eu.has(i)||eu.set(i,new Fi({color:i,roughness:.79})),eu.get(i))}function Vs(i,t,e,n,r){return i.add(t),t.position.set(e,n,r),t}var Yt=(i,t=0,e=0,n=0)=>Vs(i,new Jn,t,e,n);function ye(i,t,e,n,r,o,a=1,l=1,c=1){let u=Vs(i,new nn(t,Dp(e)),n,r,o);return u.scale.set(a,l,c),u}var wt=(i,t,e,n,r,o,a=o,l=o)=>ye(i,Lp,t,e,n,r,o,a,l),At=(i,t,e,n,r,o,a,l,c=0)=>c?ye(i,new ac(o,a,l,2,c),t,e,n,r):ye(i,gu,t,e,n,r,o,a,l),Ot=(i,t,e,n,r,o,a,l=o,c=32)=>ye(i,new ao(o,l,a,c),t,e,n,r),Ve=(i,t,e,...n)=>ye(i,new vo(new Ui(n.map(r=>new B(...r))),16,e,8),t,0,0,0),Ly=new Fi({vertexColors:!0,roughness:.78});function Ie(i,t=Ly){let e=[];for(let n of[...i.children]){if(!n.isMesh||!n.material.isMeshStandardMaterial||n.material.map||n.material.vertexColors)continue;n.updateMatrix();let r=n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone();if(r.applyMatrix4(n.matrix),!r.hasAttribute("color")){let o=new Float32Array(r.attributes.position.count*3);for(let a=0;a<o.length;a+=3)n.material.color.toArray(o,a);r.setAttribute("color",new mn(o,3))}e.push(r),i.remove(n)}return e.length&&ye(i,wp(e),t,0,0,0),i}function Wi(i){i.removeFromParent(),i.traverse(t=>{t.isInstancedMesh&&t.dispose(),t.geometry&&t.geometry!==Lp&&t.geometry!==gu&&t.geometry.dispose(),t.material?.userData.local&&(t.material.map?.dispose(),t.material.dispose())})}function Fr(i,t,e,n,r,o,a,l=1){let c=document.createElement("canvas");c.width=768*l,c.height=512*l;let u=c.getContext("2d");u.scale(l,l),a(u);let f=new pr(c);f.colorSpace=tn;let p=new di({map:f,transparent:!0});return p.userData.local=!0,ye(i,new Es(t,e),p,n,r,o)}var Ep=new di({transparent:!0,opacity:.18,color:"#552333",depthWrite:!1});function ms(i,t,e,n,r,o=.012){wt(i,Ep,t,o,e,n,.008,r),wt(i,Ep,t,o+.005,e,n*.76,.008,r*.78)}function ks(i,t,e,n,r=1){let o=Yt(i,t,e,n);o.scale.setScalar(r),Ot(o,"#cb6243",0,.32,0,.39,.61,.27),Ot(o,"#ffb476",0,.6,0,.43,.13),Ot(o,Te,0,.68,0,.36,.04);for(let a=0;a<11;a++){let l=2.4*a,c=a*.038,u=wt(o,["#377761","#75a852","#aaca66"][a%3],zt(l)*c,1.35-c,se(l)*c,.17,.56,.11);u.rotation.order="YXZ",u.rotation.y=l,u.rotation.x=c*3.6}Ie(o)}function iu(i,t,e,n,r){Ot(i,r,t,e+.14,n,.31,.26,.4),Ot(i,ge,t,e+.28,n,.34,.06),Ot(i,Te,t,e+.316,n,.29,.02);for(let o=0;o<7;o++)wt(i,o%2?qe:Fe,t+.18*zt(o),e+.34,n+.18*se(o),.084,.057,.085)}function su(i,t,e,n,r){Ot(i,r,t,e+.19,n,.215,.38,.16),Ot(i,"#653530",t,e+.388,n,.18,.01),ye(i,new Ze(.117,.038,8,16),r,t+.21,e+.21,n)}function Dy(i,t,e,n,r,o){wt(i,o,t,e,n,r,.009,r*.76);for(let a=-1.5;a<2;a++)wt(i,o,t+a*r*.72,e,n-r*(1.45-.25*a*a),r*.31,.009,r*.42)}function Np(i,t,e,n,r,o){let a=Yt(i,t,0,e);for(let[c,u]of[o,ge,o,ge,o].entries()){let f=Ot(a,u,0,.012+c*.009,0,n-c*.12,.012,n-c*.12,96);f.scale.z=r/n}for(let c=0;c<48;c++){let u=c/48*Gn;At(a,ge,(n-.69)*se(u),.061,(n-.69)*r/n*zt(u),.12,.012,.12).rotation.y=.785}let l=Yt(a);return Dy(l,0,.066,.23,.49,ge),Ie(l),a.userData.motif=l,Ie(a),a}var Yo=[];function Up(i,t,e,n){let r=(t/9.6-50)*.136,o=Yt(i,r,0,-3.39),a=visitorSkin[e],l=visitorColors[e],c=["#733c32","#39283b","#c36a32"][e],u=["#41415a","#354e60","#604058"][e];ms(o,0,.26,.68,.77);for(let m of[-1,1]){for(let x of[-1,1])Ve(o,Te,.058,[m*.51,.02,x*.42],[m*.47,.39,x*.37],[m*.45,.68,x*.35]);Ve(o,qe,.062,[m*.46,.65,-.35],[m*.54,1.43,-.44],[m*.49,1.74,-.45]),Ve(o,Te,.037,[m*.49,.3,-.39],[m*.49,.3,0],[m*.49,.3,.39])}At(o,Te,0,.64,0,1.11,.12,.92,.055),At(o,"#e6a14e",0,.74,0,1.04,.15,.87,.073),At(o,qe,0,1.64,-.44,1.17,.35,.13,.06),At(o,"#efb861",0,1.67,-.36,1.05,.21,.05,.024);for(let m of[-1,1]){let x=.225*m,g=.26*m;Ve(o,u,.147,[m*.17,.95,-.1],[m*.2,.957,.3],[x,.918,.59],[g,.69,.66],[g,.31,.62]),Ot(o,ge,g,.26,.62,.107,.18),Ot(o,l,g,.29,.62,.11,.041);let _=At(o,un,g,.14,.735,.297,.21,.51,.099);_.rotation.y=m*.13,At(o,"#cf9566",g,.062,.735,.302,.073,.52,.034).rotation.y=m*.13,wt(o,l,g,.211,.79,.119,.047,.085)}wt(o,u,0,.96,0,.405,.21,.32),wt(o,l,0,1.395,.015,.464,.525,.335),Ot(o,a,0,1.876,.05,.18,.26),Ot(o,ge,0,1.815,.037,.24,.082,.281);for(let m of[-1,1])Ve(o,l,.129,[m*.314,1.66,.08],[m*.488,1.55,.24],[m*.5,1.49,.44]),!(m===-1&&n)&&(Ve(o,l,.115,[m*.5,1.49,.44],[m*.432,1.49,.61],[m*.334,1.47,.74]),wt(o,a,m*.283,1.46,.794,.137,.097,.129),wt(o,a,m*.19,1.49,.78,.062,.059,.069));let f=Yt(o,0,2.24,.095),p=Yt(f,0,0,.44);wt(f,c,0,.068,-.113,.545,.56,.47),wt(f,a,0,0,0,.487,.491,.449);for(let m of[-1,1])wt(f,a,m*.467,-.018,.012,.097,.132,.093),wt(f,"#dc8269",m*.47,-.021,.067,.053,.08,.046),wt(f,"#e78a74",m*.256,-.11,.35,.084,.043,.027).rotation.y=m*.53,wt(p,un,m*.172,0,-.021,.04,.063,.029),wt(p,ge,m*.172-.009,.023,.003,.012),Ve(f,c,.016,[m*.118,.115,.427],[m*.177,.139,.404],[m*.228,.128,.379]),e===0&&(ye(f,new Ze(.144,.017,8,28),un,m*.172,.001,.465),Ve(f,un,.014,[m*.318,.01,.464],[m*.45,.04,.255],[m*.483,.045,.02]));if(wt(f,a,0,-.061,.434,.046,.039,.043),Ve(f,"#853f3c",.015,[-.094,-.145,.422],[0,-.18,.425],[.094,-.145,.422]),e===0)At(f,un,0,.004,.465,.083,.028,.027),wt(f,c,-.135,.338,.22,.398,.157,.187).rotation.z=.34,wt(f,c,.316,.291,.205,.211,.134,.167).rotation.z=-.66,wt(f,c,0,.474,-.339,.269,.23,.234);else if(e===1)for(let m=0;m<9;m++){let x=m*Ae/8;wt(f,c,.434*se(x),.137+.322*zt(x),.188,.141,.129+.023*se(m*4),.15)}else wt(f,Ke,0,.388,-.045,.528,.298,.487),Ot(f,"#6bbda0",0,.318,0,.544,.146,.551),wt(f,Fe,0,.689,-.046,.102);let h,d;if(n){Ot(o,ge,-.17,1.38,.88,.291,.04,.235),h=Yt(o,-.5,1.49,.44),Ve(h,l,.113,[0,0,0],[.006,.017,.19],[.04,.062,.35]),wt(h,a,.076,.094,.418,.106,.106,.089),d=Yt(h,.33,.09,.44);let m=n===2?Ke:ge;Ot(d,m,0,0,0,.186,.35,.138),Ot(d,"#633827",0,.177,0,.162,.009),Ot(d,n===2?Fe:l,0,.069,0,.176,.045),ye(d,new Ze(.09,.029,8,18),m,-.186,0,0),Ie(d),Ie(h)}return Ie(p),Ie(f),Ie(o),{seat:t,slot:e,chair:o,head:f,eyes:p,arm:h,drink:d,sip:0}}var lc=new B;function Ny(i,t,e,n,r){for(let o of Yo){let{seat:a,slot:l,head:c,eyes:u,chair:f,arm:p,drink:h}=o,d=guestFocus(i,t,a,l,r),m=e+l*3.71,x=d&&t.actions.get(d.id)?.phase?.guestX===a,g=r?1:1-Math.exp(-n*5),_=0,M=.12;if(d&&!r){Vi.get(d.id).head.getWorldPosition(lc);let S=lc.x-f.position.x,w=Math.max(.4,lc.z-f.position.z-c.position.z);_=Ai(Math.atan2(S,w),.78),M=Ai(Math.atan2(c.position.y-lc.y,Math.hypot(S,w)),.38)}if(p){let S=m%11,w=r||x?0:smoothToy((S-6)/.88)*smoothToy((8.8-S)/.88);o.sip=lerp(o.sip,w,r?1:1-Math.exp(-n*10)),p.rotation.x=-.78*o.sip,h.rotation.x=.59*o.sip}let b=o.sip;c.rotation.order="YXZ",c.rotation.y=lerp(c.rotation.y,lerp(_,-.24,b),g),c.rotation.x=lerp(c.rotation.x,lerp(M+(r?0:.026*zt(m*2)),.145,b),g),c.rotation.z=r?0:.055*zt(m*1.35)*(1-b),u.scale.y=r?1:1-.92*Math.max(b,Math.max(0,1-Math.abs(m%4.7-2.9)/.135))}}var Ho,ii,nu,ei,ni,Xo,ds,Rp,ru,ou,au,Fp,lu;function Uy(i,t,e){let n=Fr(i,60,48.95,0,.001,19.93,r=>{r.scale(.4,.4),r.translate(576,0);let o=r.createRadialGradient(350,168,40,384,215,412);o.addColorStop(0,"#ffecb600"),o.addColorStop(.58,"#83312019"),o.addColorStop(1,t?"#180f33cf":"#62203190"),r.fillStyle=o,r.fillRect(-576,0,1920,1280),r.lineWidth=.65;for(let a=0;a<55;a++){let l=a*512/22;for(let c=0;c<43;c++){let u=(a*131+c*57)%1920-576,f=l+2+(c*11+a*17)%19;r.strokeStyle=c%3?"#8f432520":"#fff3bd39",r.beginPath(),r.moveTo(u,f),r.bezierCurveTo(u+21,f+2,u+35,f-2,u+49+c,f),r.stroke()}for(let c=-4;c<9;c++){let u=384+(c-2.5+.5*(a%2))*153.6+5;r.fillStyle="#79382559";for(let f of[5,18])r.beginPath(),r.arc(u,l+f,.83,0,Gn),r.fill()}}if(!t){r.transform(1,0,.37,1,-55,0);let a=r.createLinearGradient(0,20,0,389);a.addColorStop(0,e?"#ffcd7399":"#fff5bf77"),a.addColorStop(1,"#ffebae00"),r.fillStyle=a;for(let l=0;l<4;l++)r.fillRect(164+l*111,12,101,395)}});n.rotation.x=-Ae/2,n.material.depthWrite=!1}function Fy(i,t,e){let n=Yt(i,0,-.8,-11.65),r=["#c55043","#387575","#965a4d"],o=new On;o.moveTo(-.22,0),o.lineTo(.22,0),o.lineTo(0,.18);for(let a=0;a<10;a++){let l=a*.49-1.6,c=.32+.32*(.5+.5*zt(a*7.8)),u=.08+.21*se(a*.75),f=[ge,"#ffbd77","#ed9680","#f4e3ba"];At(n,t?"#536080":f[a%4],l,u+c/2,0,.44,c,.43),ye(n,new Rs(o),t?"#536080":f[a%4],l,u+c,.215);for(let p of[-1,1])At(n,t?"#323b62":r[a%3],l+p*.126,u+c+.088,0,.341,.06,.52).rotation.z=-p*.68,At(n,t||e?"#ffe798":"#406b71",l+p*.097,u+c*.68,.219,.067,.1,.02);At(n,r[a%3],l+.09,u+c+.11,-.08,.068,.25,.07),At(n,Ke,l,u+.095,.22,.088,.19,.02)}Ie(n),ou=Yt(i);for(let a=0;a<2;a++){let l=Yt(ou),c=De(t?"#92bdd2":e?"#ffde95":"#befff6");c.transparent=!0,c.opacity=.68;let u=Vs(l,new io(gu,c,18),0,0,0);for(let f=0;f<18;f++){let p=(f*3.79+a*2.37)%11-5.5,h=-8.05-(f*1.73+a)%3.1;u.setMatrixAt(f,new Se().makeScale(.12+.14*(1+zt(f)),.009,.045).setPosition(p,-.862,h))}}}function Gs(i,t,e,n,r,o){let a=Fr(i,r,r,t,e,n,l=>{l.scale(1.5,1);let c=l.createRadialGradient(256,256,1,256,256,256);c.addColorStop(0,o+"c0"),c.addColorStop(.34,o+"50"),c.addColorStop(1,o+"00"),l.fillStyle=c,l.fillRect(0,0,512,512)},.25);return a.material.depthWrite=!1,a.material.blending=Ao,a}var De=i=>{let t=new di({color:i});return t.userData.local=!0,t},Tn={x:7,y:2.37,z:-4.13,width:2.68,height:3.12},cu=[],Oy=Mp({group:Yt,shape:ye,oval:wt,drum:Ot,tube:Ve,bake:Ie});function _u(i){let{color:t,shape:e}=awardTheme(i);return Oy({color:t,crest:trophyShapes[e],grand:trophySlots[i].row<0,cat:i===whiteNeko||i===goldenNeko,royal:i===goldenNeko})}function By(i,t,e){let n=new $i,r=new _i(-1.22,1.22,1.22,-1.22,.1,18);r.position.z=8;let o=new xi("#ffdf9b",2.45);o.position.set(1,2,-3);let a=new xi("#fff8e9",2.14);a.position.set(-3,4,5);let l=_u(t);n.add(l,a,o,new Cs("#fff9ec","#f2bfaf",1.72));let c=i.querySelector("canvas"),u=c.getContext("2d"),f=c.width,p=new cn(f,f,{samples:4});p.texture.colorSpace=tn;let h=new Uint8Array(f*f*4),d=new ImageData(new Uint8ClampedArray(h.buffer),f,f),m=new ee,x=0,g=.12,_=null,M=!0,b=0,S=0,w;c.addEventListener("pointerdown",v=>{v.button!==0||_||(c.setPointerCapture(v.pointerId),_={id:v.pointerId,x:v.clientX,y:v.clientY,yaw:x,pitch:g})}),c.addEventListener("pointermove",v=>{_?.id===v.pointerId&&(x=_.yaw+(v.clientX-_.x)*.018,g=Ai(_.pitch+(v.clientY-_.y)*.012,1.28),M=!0)}),c.addEventListener("lostpointercapture",()=>_=null);function T(v){v?x+=v*Ae/6:(x=0,g=.12),M=!0}i.addEventListener("click",v=>{let C=v.target.closest("[data-turn]");C&&T(Number(C.dataset.turn))}),c.addEventListener("keydown",v=>{["ArrowLeft","ArrowRight","Home"].includes(v.key)&&(v.preventDefault(),T(v.key==="Home"?0:v.key==="ArrowLeft"?-1:1))});function y(v){if(!i.isConnected||!i.closest("dialog[open]")){p.dispose(),Wi(l);return}let C=!i.classList.contains("paused");if(C&&w!==void 0&&(S+=Math.min(100,v-w)),w=v,M||C&&v>=b){l.rotation.set(g,x,0),l.userData.animate(S*(e?5e-4:.001));let A=be.getRenderTarget(),I=be.getClearAlpha();be.getClearColor(m);try{be.setRenderTarget(p),be.setClearColor(0,0),be.render(n,r),be.readRenderTargetPixels(p,0,0,f,f,h),u.putImageData(d,0,0)}finally{be.setRenderTarget(A),be.setClearColor(m,I)}M=!1,b=v+32}requestAnimationFrame(y)}requestAnimationFrame(y)}var xu=i=>i===3||i===4?.238:.164,Op=i=>Tn.y+1.06-i*2.09/(trophyRows-1);function hu({row:i,col:t}){let{x:e,y:n,z:r}=Tn;return i<0?[e+(t-3.5)*.339,n+1.59+xu(t),r+.23]:[e+(t-(trophyColumns-1)/2)*2.4/trophyColumns,Op(i)+.182,r+.25]}function zy(i){let t=An.getBoundingClientRect(),e=new B(...hu(trophySlots[i])).project(Wt);return[t.left+(1+e.x)*t.width/2,t.top+(1-e.y)*t.height/2]}function ky(i,t){let{x:e,y:n,z:r,width:o,height:a}=Tn,l=placedTrophies(t);At(i,Te,e,n,r,o,a,.24,.08),At(i,"#183b43",e,n,r+.13,o-.18,a-.19,.06);for(let c of[-1,1])At(i,qe,e+c*1.28,n,r+.19,.12,a,.28,.035),At(i,qe,e,n+c*1.52,r+.18,2.83,.14,.42,.045),At(i,Fe,e,n+c*1.48,r+.4,2.72,.025,.02);for(let c=0;c<trophyRows;c++){let u=Op(c);At(i,qe,e,u,r+.25,2.47,.05,.27);for(let f of l){if(f.row!==c)continue;let[p,h]=hu(f),{color:d,shape:m}=f;At(i,Fe,p,u+.052,r+.25,.165,.056,.16),Ot(i,Fe,p,u+.116,r+.25,.027,.09,.047,8);let x=new On(trophyShapes[m].map(([_,M])=>new ct(_*.0075,-M*.0075))),g=new As(x,{depth:.038,bevelSize:.005,bevelThickness:.006,bevelSegments:1});if(ye(i,g,d,p,h,r+.23),m==="cup")for(let _ of[-1,1])ye(i,new Ze(.032,.01,4,8),Fe,p+_*.061,h+.025,r+.25)}}cu.length=0;for(let c of l)if(c.row<0){let u=Vs(i,_u(c.index),...hu(c));u.scale.setScalar(xu(c.col)),cu.push({model:u,index:c.index,col:c.col})}At(i,Te,e,n-1.255,r+.38,1.34,.34,.15,.06),Fr(i,1.18,.27,e,n-1.255,r+.47,c=>{c.scale(1,2.8),c.fillStyle="#ffdf86",c.textAlign="center",c.font="bold 174px Georgia",c.fillText(l.length+" / "+achievements.length,384,145)})}var Bp=(i,t)=>[(i-(t-1)/2)*1.44,4.2,-3.08],qo;function Gy(i,t){if(qo=null,!t.rail.length)return;let e=qo=Yt(i);At(e,Te,0,4.8,-3.22,4.55,.09,.13,.025);for(let n of[-1,1])wt(e,Fe,n*2.26,4.8,-3.22,.104);t.rail.forEach((n,r)=>{let o=t.cards.find(p=>p.id===n),[a,l,c]=Bp(r,t.rail.length),u=[.072,-.054,.043][r];At(e,o.special?Fe:ge,a,l,c,1.22,1.25,.056,.025).rotation.z=u;let f=document.createElement("canvas");Xp(f,o,"portrait",-.24),Fr(e,1.11,1.11,a,l+.015,c+.032,p=>{let h=p.createLinearGradient(0,0,0,512);h.addColorStop(0,o.special?"#3b2864":"#63c5c8"),h.addColorStop(1,o.special?"#e984ac":"#fff4c6"),p.fillStyle=h,p.fillRect(0,0,768,512),p.fillStyle="#ffef9f",p.beginPath(),p.ellipse(604,111,85,57,0,0,Gn),p.fill(),o.special&&(p.font="bold 110px Georgia",p.fillText("\u2726",56,157),p.fillText("\u2726",638,360)),p.scale(1,-1),p.drawImage(f,-45,-554,858,572)},.5).rotation.z=u,At(e,qe,a,4.77,-2.99,.115,.315,.13,.02),wt(e,Fe,a,4.78,-2.91,.042)}),Ie(e)}function Vy(i){nu&&Wi(nu);let t=i.sky==="lantern",e=i.active.includes("bunting"),n=nu=Yt(gs),r=i.sky==="night"||t,o=i.sky==="golden",a=rooms[i.currentRoom-1];hc.color.set(r?"#c3c6ff":o?"#ffcdaf":"#fff5ed"),Dn.color.set(r?"#ffd097":o?"#ffb16b":"#fff0cb"),Dn.intensity=r?.58:2.4,dc.intensity=r?.67:1.04,hc.intensity=r?1.18:1.31;let l=r?"#263262":o?"#ff9585":"#78d2eb";gs.background=new ee(l),Fr(n,32,12,0,-.8,-13,h=>{let d=h.createLinearGradient(0,40,0,310);d.addColorStop(0,l),d.addColorStop(1,r?"#a079a2":o?"#ffe593":"#fff4cd"),h.fillStyle=d,h.fillRect(0,0,768,512),h.fillStyle="#fffae2";for(let m=0;m<55;m++)h.beginPath(),h.ellipse(70+m*113%640,120+m*51%140,r?1:24,r?1:6,0,0,Gn),h.fill()}),wt(n,De(r?"#f0f7ff":"#fff4bc"),2.55,1.2,-11,.61),Gs(n,2.55,1.2,-10.9,3,r?"#acdbff":"#ffdd88"),Fy(n,r,o),At(n,De(r?"#355579":o?"#d58179":"#50bcc4"),0,-.96,-8.7,30,.12,9);for(let h=0;h<60;h++)wt(n,r?"#6687a3":o?"#ffc989":"#90e4df",h*3.71%17-8.5,-.88,-5-h*1.615%6,.12+h%4*.09,.012,.033);for(let h=0;h<7;h++)wt(n,r?"#434771":"#7cb3a1",h*3-9,-1.11,-11.6,2.5,.46+.25*se(h*2),1.2);let c=-2.62+.2*(i.currentRoom-1);wt(n,Ke,c,-1.12,-9.6,1.32,.42,.71),Ot(n,ge,c,-.32,-9.6,.24,2.14,.42);for(let h=0;h<2;h++)Ot(n,ze,c,-.81+h*.86,-9.6,.37-.072*h,.38,.4-.072*h);Ot(n,un,c,.79,-9.6,.39,.11),Ot(n,De("#ffe578"),c,1.04,-9.6,.218,.44),Ot(n,ze,c,1.42,-9.6,.02,.4,.38);for(let h=0;h<8;h++){let d=h*Ae/4;Ot(n,un,c+.28*zt(d),1.02,-9.6+.28*se(d),.018,.46)}Fp=Gs(n,c,1.05,-9.22,1.84,"#ffcd62"),ei=Yt(n,0,-.91,-10.04),At(ei,ze,0,.12,0,1.19,.25,.36,.12),Ot(ei,Te,0,.68,0,.024,1.3);for(let h of[-1,1]){let d=new On;d.moveTo(.04*h,.31),d.lineTo(.54*h,.31),d.lineTo(.04*h,h<0?1.34:1.04);let m=De(h<0?"#fff9e0":"#ffd36a");m.side=Bn,ye(ei,new Rs(d),m,0,0,0)}At(ei,ge,0,.19,.187,1.1,.048,.02);for(let h=-1;h<=1;h++)wt(ei,un,h*.26,.094,.185,.045,.045,.012);if(At(ei,ze,.124,1.32,0,.25,.107,.04),Ie(ei),Uy(n,r,o),lu=Yt(n),t)for(let h=0;h<14;h++){let d=Yt(lu);Ot(d,De(h%3?"#ffb04e":"#ff8560"),0,0,0,.117,.31,.095,6),Ot(d,Te,0,-.165,0,.09,.024),Gs(d,0,0,.09,.95,"#ffb54d")}if(t||e){Ve(n,Te,.017,[-5.8,4.84,-3.78],[0,4.04,-3.78],[5.8,4.84,-3.78]);for(let h=-9;h<=9;h++){let d=h*.594,m=4.04+.024*d*d,x=[Fe,ze,Ke,ge][(h+12)%4];if(t&&h%2===0){Ot(n,Te,d,m-.11,-3.78,.023,.24),wt(n,De(h%4?"#ff8b57":"#ffce68"),d,m-.45,-3.78,.245,.31,.235);for(let g of[-1,1])Ot(n,un,d,m-.45+.283*g,-3.78,.132,.068);Gs(n,d,m-.45,-3.45,r?1.54:.77,"#ffb858")}else e&&(Ot(n,x,d,m-.2,-3.78,.209,.41,.002,3).rotation.y=.55)}}if(i.active.includes("bell")&&(Ot(n,Te,-6.37,2.14,-2.31,.228,.11),wt(n,Fe,-6.37,2.25,-2.31,.18,.19,.18),wt(n,ge,-6.37,2.46,-2.31,.061)),i.active.includes("guardian")){wt(n,Fe,3.04,1.82,-4,.32,.42,.29),wt(n,Fe,3.04,2.26,-4,.42,.33,.31);for(let h of[-1,1])Ot(n,Fe,3.04+h*.24,2.58,-4,.018,.3,.135),wt(n,un,3.04+h*.16,2.3,-3.71,.031);wt(n,ze,3.04,2.11,-3.7,.054)}At(n,Te,0,-.21,26,110,.25,62),At(n,"#703e39",0,18,-4.88,110,24,.4);for(let h of[-1,1]){At(n,"#ecb678",h*23,3.58,-4.65,27,5.1,.38),At(n,Ke,h*23,.65,-4.54,27,1.35,.31),At(n,qe,h*23,1.33,-4.26,27,.19,.61);for(let d=0;d<5;d++){let m=h*(10.15+3.46*d);At(n,Te,m,3.03,-4.32,.32,6.12,.37);for(let x of[2.4,3.96]){At(n,qe,m+h*1.72,x,-4.01,3.08,.13,.61);for(let g=0;g<7;g++){let _=.55+.19*se(g*5+d+x);At(n,[Ke,ze,ge,"#a24e3c"][g%4],m+h*(.57+g*.268),x+.06+_*.5,-4.01,.25,_,.34)}}}ks(n,h*9.91,0,-2.16,1.61)}At(n,Te,0,-.18,3.8,24,.23,19);for(let h=0;h<55;h++)for(let d=-6;d<=6;d++)At(n,["#e8a569","#f3b677","#eeb074","#edab6c"][(d+6+3*h)%4],d*4.8+h%2*2.4,-.062,h*.89-4.1,4.78,.12,.88,Math.abs(d)<3&&h<14?.028:0);At(n,Ke,0,.66,-4.54,24,1.34,.31);for(let h=-18;h<=18;h++)At(n,"#438e84",h*.5,.66,-4.36,.45,1.16,.06);for(let h of[.13,1.33])At(n,qe,0,h,-4.26,23,.19,.61,.045);for(let h of[-1,1]){At(n,"#ffe0a6",h*7.7,3.8,-4.6,4,5.3,.46);for(let d of[5.82,3.89])At(n,ge,d*h,3.74,-4.42,.21,4.65,.33);At(n,Te,h*5.98,3.6,-4.41,.16,4.5,.37)}At(n,Te,0,7.1,-4.43,24,3.5,.4);for(let h=0;h<6;h++)At(n,h%2?qe:"#c3804a",0,5.9+h*.48,-4.19,23,.46,.14);At(n,"#693735",0,5.8,-3.93,24,.17,.42,.04);for(let h=-2;h<=2;h++){let d=h*4;Ve(n,un,.018,[d-2,6.69,-3.84],[d,6.12,-3.84],[d+2,6.69,-3.84]);for(let m=-2;m<=2;m++){let x=6.12+.09*m*m;Ot(n,Ke,d+m*.8,x-.05,-3.84,.045,.12),wt(n,De("#ffec9c"),d+m*.8,x-.17,-3.84,.095,.13,.095)}}for(let h=-10;h<=10;h++){let d=h%2?ge:ze;At(n,d,h*.59,5.45,-4.1,.6,1.45,.32),wt(n,d,h*.59,4.73,-4.1,.3,.25,.16)}for(let h of[-4.84,4.84])Ot(n,Te,h,5,-2.83,.03,2.3),wt(n,De("#fff0a4"),h,3.88,-2.83,.25),Ot(n,Ke,h,4.1,-2.83,.17,.45,.61),Ot(n,Fe,h,3.88,-2.83,.62,.06),Ot(n,Fe,h,4.38,-2.83,.105,.18),Gs(n,h,3.8,-2.35,r?2.54:1.55,"#ffbc63");if(r||o)for(let h of[-4.84,4.84]){let d=new wo("#ffb054",r?10:4,6,1.7);Vs(n,d,h,3.54,-2.61)}if(ks(n,-3.45,1.43,-4,.79),ks(n,5.21,1.43,-4,.65),i.active.includes("plant")){ks(n,3.4,3.02,-3.8,.97);for(let h of[-1,1])At(n,Te,3.4+h*.25,4.13,-3.8,.028,2.34,.03).rotation.z=h*.22}for(let h of[-1,1]){let d=h*4.88,m=h<0?a.left[1]:a.right[1];ms(n,d,-2.92,1.44,.85);for(let x of[-1,1])Ot(n,Te,d+x*.81,.38,-2.8,.09,.75,.14);At(n,Te,d,.67,-2.88,2.39,.31,1.57,.14),At(n,m,d,.93,-2.88,2.37,.38,1.59,.18),At(n,m,d,1.32,-3.55,2.4,1.28,.34,.17);for(let x=-1;x<=1;x++)wt(n,ge,d+.66*x,1.59,-3.37,.052)}let u=Yt(n,-7.18,3.86,-4.25);wt(u,Ke,0,0,0,.64,.64,.11),wt(u,ge,0,0,.08,.54,.54,.06);for(let h=0;h<12;h++)wt(u,Te,.44*zt(h*Ae/6),.44*se(h*Ae/6),.144,.027);for(let h of[-.65,1.1])At(u,un,.172*zt(h),.172*se(h),.156,.04,.35,.024).rotation.z=-h;if(wt(u,ze,0,0,.19,.055),Ie(u),au=Yt(n,-7.18,2.53,-2.06),coffeeLevel(i)){for(let h of[-1,1]){let d=De("#fff9eb");d.transparent=!0,d.depthWrite=!1,Ve(au,d,.014,[h*.31,0,0],[h*.36,.12,0],[h*.29,.22,0],[h*.32,.32,0])}for(let h=0;h<5;h++)At(n,"#aa6541",-7.9+h*.37,.95,-1.69,.325,1.58,.037,.018);At(n,Te,-7.15,1,-2.7,1.89,2,2,.07),At(n,qe,-7.15,2,-2.7,2.16,.17,2.14,.06),At(n,Ke,-7.18,2.63,-2.88,1.51,1.18,.94,.13),At(n,un,-7.18,2.49,-2.39,1.22,.72,.26,.05);for(let h of[-1,1])su(n,-7.18+.31*h,2.1,-2.1,ge),Ot(n,Fe,-7.18+.31*h,2.78,-2.19,.104,.21),su(n,-7.18+.31*h,3.23,-2.94,ze)}for(let h=0;h<3;h++){let d=3.03+h*.214;At(n,[ze,Ke,Fe][h],d,1.72,-3.98,.2,.58+.12*h,.35,.02),At(n,ge,d,1.59,-3.79,.187,.055,.022)}ky(n,i),ks(n,8.48,0,-2.39,1.14),Ho=Np(n,0,1.75,4.94,3.41,i.active.includes("rug")?"#f39c38":i.currentRoom===1?"#459f96":a.right[1]),i.owned.includes("bench")&&At(n,qe,0,.82,-3.76,3.67,.31,1.28,.11),ii=i.active.includes("cozy")?Yt(n,ti(cozyCorner[0])):null,ii&&(ms(ii,0,0,1.48,.88),wt(ii,ze,0,.29,0,1.42,.41,.81),wt(ii,i.active.includes("blanket")?Ke:ge,0,.62,0,1.28,.15,.75),Ie(ii)),Yo.length=0;let f=regularCount(i);if(ds=Yt(n),f){let h=f*.85+.19;for(let d of[-1,1]){for(let m of[-3.02,-2.15])Ot(n,Te,d*h,.58,m,.083,1.16,.068);At(n,Te,d*h,.32,-2.58,.1,.09,.92,.035)}At(n,qe,0,1.25,-2.58,f*1.7+1,.21,1.31,.1),guestSeats[f].forEach((d,m)=>Yo.push(Up(n,d,m,coffeeLevel(i)))),wt(ds,"#d4e5e3",-.17,0,0,.142,.054,.099),At(ds,"#d4e5e3",.13,0,0,.47,.055,.067),Ie(ds)}Gy(n,i),Xo=Yt(n),ms(Xo,0,0,.39,.39),ni=Yt(n);let p=["#f25c58","#427ddb","#ffa770","#e6ddfa"][i.ballColor];wt(ni,p,0,0,0,.365);for(let h=0;h<8;h++)ye(ni,new Ze(.363,.017,6,36),h%2?ge:p,0,0,0).rotation.set(h*.3,h*.71,0);Ie(ni),ru=Yt(n);for(let h=0;h<27;h++)wt(ru,De("#fff5c3"),zt(h*17)*7,0,se(h*29)*3,.012+h%3*.006);Ie(n),Pp(n),n.children.at(-1).castShadow=!1}function Wo(i,t){let e=document.createElement("canvas");e.width=i==="head"||i==="body"?512:256,e.height=i==="head"?512:i==="body"?256:128;let n=e.getContext("2d");n.scale(e.width/512,e.height/512),ku(n,i,t);let r=new pr(e);r.colorSpace=tn;let o=new Fi({map:r});return t.special&&(o.emissiveMap=r,o.emissive.set(16777215),o.emissiveIntensity=.19,t.special==="golden"&&(o.metalness=.32,o.roughness=.24)),o.userData.local=!0,o}function Hy(i,t,e){let n=Wo("head",i),r={value:1};return n.onBeforeCompile=o=>{o.uniforms.eyeOpening=r,o.uniforms.irisColor={value:new ee(t)},o.uniforms.lidColor={value:new ee(e)},o.fragmentShader=`
      uniform float eyeOpening;
      uniform vec3 irisColor;
      uniform vec3 lidColor;
      float eyeMask(float radius){
        float edge=clamp(fwidth(radius)*0.55,0.008,0.65);
        return 1.0-smoothstep(1.0-edge,1.0+edge,radius);
      }
    `+o.fragmentShader.replace("#include <emissivemap_fragment>",`
      #include <emissivemap_fragment>
      // The face is centred on the 512-unit coat map. Mirror the eyes but
      // keep the window reflection on the same side of both pupils.
      vec2 faceUV=(vMapUv-0.5)*512.0;
      vec2 cheek=vec2(abs(faceUV.x),faceUV.y);
      float muzzle=length((cheek-vec2(6.0,-54.0))/vec2(20.0,39.0));
      float blush=length((cheek-vec2(49.0,-51.0))/vec2(12.0,15.0));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.0,0.82,0.6),0.38*(1.0-smoothstep(0.35,1.26,muzzle)));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.96,0.27,0.23),0.48*(1.0-smoothstep(0.5,1.0,blush)));
      vec2 p=(cheek-vec2(34.0,-9.0))/vec2(16.0,43.0);
      float coverage;
      vec3 eye;
      if(eyeOpening>0.0){
        p.y/=eyeOpening;
        coverage=eyeMask(length(p));
        float iris=eyeMask(length((p+vec2(0.0,0.08))/0.88));
        float pupil=eyeMask(length((p-vec2(0.0,0.08))/vec2(0.67,0.73)));
        eye=mix(vec3(0.022,0.012,0.031),irisColor*(0.89-0.22*p.y),iris);
        eye=mix(eye,vec3(0.015,0.010,0.024),pupil);
        vec2 glint=(vec2(p.x*sign(faceUV.x),p.y)-vec2(-0.2,0.33))/vec2(0.155,0.14);
        eye=mix(eye,vec3(1.0,0.98,0.9),0.9*eyeMask(length(glint)));
      }else{
        // A relaxed downward curve for sleep, an upward arch for pets.
        float arch=(eyeOpening<0.0?-1.0:1.0)*(0.18-0.43*p.x*p.x);
        coverage=eyeMask(length(vec2(max(0.0,abs(p.x)-0.75),p.y-arch))/0.12);
        eye=lidColor;
      }
      diffuseColor.rgb=mix(diffuseColor.rgb,eye,coverage);
      totalEmissiveRadiance*=1.0-coverage;
    `)},{mat:n,opening:r}}function yu(i,t=field(i.g,i.sex)){let[e,,n,r,o,a]=parts(t),l=specialPatterns[i.special],c=l?.palette||gc[i.special],u=c?-1:n,f=c?0:o,p=c?0:a,h=c?.[1]??fur[e%6],d=c?.[0]??(p?pointCoats[e%6]:h),m=!c&&e>=6?fur[e>=8?5:4]:null,x=stripes[e%6],g=c?c[2]:p?"#62cfff":e%2?"#8dddb1":"#ffce61",_=Yt(gs),M=Yt(_),b=Yt(M,0,1.42,.09),S=Yt(M),w=Yt(M),T=Yt(M);ms(T,0,.03,.87,.61,.025);let y=[],v=[],C=i.id%2?1:-1,A={special:i.special,motif:l,base:d,tip:h,patch:m,pattern:u,mark:x,white:f,ivory:ge},I=c||u>=0||m?Wo("tail",A):h,U=pp(r,Dp(I));M.add(U.mesh);let L=Wo("haunch",A),D=Wo("foreleg",A),N=ye(S,hp(r),Wo("body",A),0,0,0),k=Hy(A,g,e===0?"#ead6ae":"#352538");ye(b,up(r),k.mat,0,0,0);for(let pt of[-1,1]){let H=Yt(b,pt*.54,.388,-.061);ye(H,fp(h),h,0,0,0),v.push(Ie(H)),Ve(b,un,.015,[0,-.213,.832],[pt*.064,-.278,.794],[pt*.128,-.271,.758],[pt*.173,-.228,.758]);for(let st of[0,1])Ve(b,e===0?ge:"#684445",.011,[pt*.586,-.207-.074*st,.505],[pt*.851,-.181-.129*st,.493],[pt*1.099,-.168-.201*st,.422]);for(let st of[!1,!0]){let bt=lp(st,pt,st?D:L);M.add(bt.mesh),y.push(bt)}}if(ye(b,dp(),"#6b3540",0,-.177,.837),i.wear){let pt=i.wear==="bow"?ze:"#64dbc0";if(wt(w,pt,0,.88,.032,.64,.144,.597),i.wear==="bow"){for(let H of[-1,1])wt(w,pt,H*.166,.849,.618,.161,.136,.09).rotation.z=H*.34;wt(w,Fe,0,.85,.69,.096)}else At(w,pt,.22,.64,.572,.21,.56,.11,.053).rotation.z=.34}Ie(b),Ie(w);let G=Yt(b,0,-.282,.781);wt(G,"#501f38",0,0,0,.097,.122,.042),wt(G,"#ff93a1",0,-.067,.026,.067,.041,.022),Ie(G),G.visible=!1;let Z=Yt(_);if(Z.visible=!1,c)for(let pt=0;pt<5;pt++){let H=Yt(Z);if(i.special==="sakura")wt(H,De("#ffb0ca"),0,0,0,.058,.094,.018);else for(let st of[0,1])ye(H,new mi(.093),De(c[2]),0,0,0,.32,1,.32).rotation.z=st*Ae/2}if(c){let pt=c[2];if(i.special==="cosmic"){let H=Yt(b,0,.74,0);H.rotation.set(.16,.05,-.21);for(let st of[1.01,1.12])ye(H,new Ze(st,st>1.1?.014:.036,8,64),De(st>1.1?pt:"#ffcf76"),0,0,0).rotation.x=Ae/2;wt(H,De("#fff3bc"),.88,0,.5,.099)}else if(i.special==="golden")for(let H=-1;H<=1;H++){let st=H===0?.34:.24;Ot(b,"#ffb62e",H*.195,.72,0,.012,st,.16),wt(b,De(pt),H*.195,.72+st/2,0,.05)}else if(i.special==="sakura"){for(let H=0;H<5;H++)wt(b,"#fff3fa",.55+.125*zt(H*Gn/5),.51+.125*se(H*Gn/5),.33,.092);wt(b,De("#ffbf43"),.55,.51,.4,.072)}else if(i.special==="moonlight")ye(b,new Ze(.165,.042,8,36,Ae*1.48),De(pt),.04,.45,.56).rotation.z=Ae*.26;else for(let H=-1;H<=1;H++)ye(b,new mi(.076),De(pt),H*.16,.44-.06*Math.abs(H),.57,1,H?1:1.75,1)}let X=Yt(_,0,0,.89);iu(X,0,0,0,ze),Ie(X);let Q=Yt(_),ut=new On;ut.moveTo(0,-.14),ut.bezierCurveTo(-.32,.08,-.09,.22,0,.09),ut.bezierCurveTo(.09,.22,.32,.08,0,-.14);for(let pt=0;pt<3;pt++)ye(Q,new Rs(ut),De(pt===1?"#ffbb7d":"#fa5c63"),0,0,0);let St=ye(_,new Ze(.98,.023,7,72),De("#fff2ae"),0,.036,0);return St.rotation.x=Ae/2,Pp(_),{root:_,body:M,trunk:S,torso:N,jaw:G,motes:Z,shade:T,collar:w,side:C,head:b,tail:U,feet:y,ears:v,eyeOpening:k.opening,meal:X,ring:St,hearts:Q,id:t,special:i.special,wear:i.wear}}function vu(i,t,e,n,r,o,a,l=null,c=null){let{walk:u,nap:f,cycle:p}=i,h=.033*u*Math.cos(p*2*Gn),d=.016*Math.sin(t*(e?1.8:2.68)),m=l?.tailSide??i.side,x=cp(i,o,h,l?.reach,c,m);i.torso.morphTargetInfluences[0]=x,i.body.rotation.y=i.yaw,i.shade.scale.set(1-.25*u,1,1+.69*u+.23*f),i.trunk.position.set(m*.19*f,.68+.26*u-.23*f+h,-.08-.12*f),i.trunk.scale.set(1-.17*u+.41*f,1-.34*u-.38*f+d,1+.68*u+.2*f),i.collar.visible=f<.5,i.collar.position.set(0,.14*u+h+.097*x,.34*u+.104*x),i.collar.scale.set(1-.216*x,1,1-.175*x),i.collar.rotation.x=.18*u,i.head.rotation.set(...np(e,f,u,t,n,r,m)),l&&!e&&(i.head.rotation.y+=l.gaze),i.head.position.set(-m*.31*f,(n?1.08:1.42)-.15*u-.62*f+h+.028*zt(2.4*t)*(1-f),.09+.66*u+.35*f),n||(i.head.position.y+=.115*x,i.head.position.z+=.171*x);let g=a?1:Math.min(1-(l?.blink||0),Math.abs(t%4.5-2.5)*11),_=Math.min(g,1-(c?.blink||0));if(i.eyeOpening.value=e?-1:f>.55||r||_<.2?0:_,i.ears.forEach((M,b)=>M.rotation.z=(b?-1:1)*(.33+.22*f+(e?0:.26*Math.pow(Math.max(0,zt(t*3+b)),16)))),c){let{bow:M,stretch:b,tilt:S,twist:w,lean:T,jump:y,pitch:v,look:C,twitch:A,mouth:I,face:U}=c;i.trunk.rotation.set(.58*b,w,w*.31),i.trunk.position.y+=.19*b-.15*M,i.trunk.scale.y-=.31*b,i.trunk.scale.x-=.16*b,i.trunk.scale.z+=.69*b,i.head.position.x+=T,i.head.position.y-=.49*b+.29*M,i.head.position.z+=.67*b+.17*M+c.shift,i.trunk.position.z+=c.shift*.62,i.collar.position.z+=c.shift*.8,i.collar.position.y-=.33*b+.22*M,i.collar.position.z+=.31*b,i.head.rotation.x+=v,i.head.rotation.z+=S,i.head.rotation.y=i.head.rotation.y*(1-U)+C,i.ears[0].rotation.z+=A,i.ears[1].rotation.z-=.64*A,i.jaw.visible=I>.08,i.jaw.scale.y=I,i.jaw.position.y=-.259-I*.056,i.motes.visible=c.spark>0,i.motes.visible&&i.motes.children.forEach((L,D)=>{let N=(t*.62+D*.2)%1;L.position.set(1.33*zt(D*3.8+t*.7),1+N*1.72,.72*se(D*2+t)),L.rotation.set(.4*zt(t),t,N*5),L.scale.setScalar(c.spark*zt(Ae*N))}),i.body.position.y=y,i.shade.position.y=-y}mp(i,t,a,c,l)}var Vi=new Map,Lr=0,Nr=0,us=!1,Cp=0,fn=0,en=0,zp=235e4;function Wy({pixels:i,shadow:t}){zp=i,Dn.shadow.map?.dispose(),Dn.shadow.map=null,Dn.castShadow=t>0,t&&Dn.shadow.mapSize.set(t,t),fn&&en&&Mu()}function Mu(){be.setDrawingBufferSize(fn,en,Math.min(2,devicePixelRatio,Math.sqrt(zp/(fn*en))))}var Zo=null,wn=null,uc=0,uu=null,fu=7600,Xy=new Cn(new B(0,1,0),-.07),Ip=new To;function kp(i,t){return i.length<=3&&!t?Math.max(0,2.72-Math.max(1.46,Wt.right-1.36)):0}function Dr(i,t){let e=Math.max(0,1-Math.abs(Math.abs(i)-2.72)/2.12);return i-Math.sign(i)*t*e}function Gp(i,t){let e=Math.abs(i);return!t||e<=.6||e>=4.84?i:Math.sign(i)*(e<2.72-t?.6+(e-.6)*2.12/(2.12-t):4.84-(4.84-e)*2.12/(2.12+t))}var ps=ye(gs,new yo(.87,1,44),De("#fff9ce"),0,.085,0);ps.rotation.x=-Ae/2;ps.material.transparent=!0;ps.material.depthWrite=!1;var Vp=-1/0,Hp=0;function qy(i){let t=An.getBoundingClientRect();Ip.setFromCamera(new ct((i.clientX-t.x)/t.width*2-1,1-(i.clientY-t.y)/t.height*2),Wt);let e=Ip.ray.intersectPlane(Xy,new B);if(!e||e.z<-.6||e.z>Ti(120)||Math.abs(e.x)>8.57)return;let n=kp(roomCats(s),activity.compact),r=byId(s,selected);if(activity.stroll(s,r,Date.now(),Gp(e.x,n)/.136+50,xc(e.z,je.depth))){let[o,a]=activity.actions.get(r.id).target;ps.position.set(Dr(ti(o),n),.085,Ti(a)),activity.chirp={x:o,id:r.id,at:activity.time},jukebox.voice(r),Vp=activity.time,Hp=s.currentRoom,fu=activity.time+11e3}}var Ai=(i,t)=>Math.max(-t,Math.min(t,i)),Ur=new B(0,1.06,0),fs=new B;function hs(i,t,e,n){fs.set(t,e,n).project(Wt),i.style.left=(fs.x+1)*50+"%",i.style.top=(1-fs.y)*50+"%"}var je,Jo=!1,Su=!1,du=0,pu=1,ti=i=>(i-50)*.136,Ti=i=>_c(i,je.depth);function mu(i){Jo=i,Zo=null,Su=!0,$("resetView").hidden=!i}function Wp(i,t){let e=$("profile");du=e.offsetHeight;let n=du+Math.max(10,parseFloat(getComputedStyle(e).bottom)||0)+5;je=Hu(i,t,n,Jo),Wt.top=je.half,Wt.bottom=-Wt.top,Wt.right=je.right,Wt.left=-Wt.right;let r=(1-((Tn.y+2.07-je.center)*se(je.pitch)-Tn.z*zt(je.pitch))/Wt.top)*t/2,o=(1-(Tn.x-Tn.width/2)/Wt.right)*i/2,a=(1-(Tn.x+Tn.width/2)/Wt.right)*i/2;$("scene").closest(".layout").style.setProperty("--crown-gap",!Jo&&r<65&&a<196&&i>510?o+"px":"0px"),uc=je.range,Su=!1}function Yy(i,t,e,n,r){let o=[i.currentRoom,JSON.stringify(i.awards),i.pendingTrophies?.length||0,i.sky,i.active,i.owned,railStamp,i.ballColor,regularCount(i)].join("/");o!==Rp&&(Vy(i),Rp=o),An.isConnected||$("view").replaceChildren(An);let a=An.parentElement.clientWidth,l=An.parentElement.clientHeight;if(!a||!l)return;let c=a!==fn||l!==en||!je||Wt.right!==je.right;c&&(fn=a,en=l,Mu(),mu(!1)),(Su||du!==$("profile").offsetHeight)&&Wp(fn,en),Ho.position.z=1.75+je.depth*.46,Ho.scale.z=1+je.depth*.146,Ho.userData.motif.scale.z=1/Ho.scale.z,ii&&(ii.position.z=Ti(cozyCorner[1]));let u=i.reduced?0:n.time/1e3,f=Math.min(.1,(r-Cp)/1e3);Cp=r;let p=(n.time-Vp)/660;ps.visible=p<1&&Hp===i.currentRoom&&!i.reduced&&!us,ps.visible&&(ps.scale.setScalar(.15+.65*Math.sqrt(p)),ps.material.opacity=(1-p)**2);let h=kp(t,n.compact),d=1+Math.min(1,je.depth/10)*(n.compact?.14:t.length<4?.45:.22);if(n.spoonRow=xc(1.15+Math.min(1.3,je.depth*.15),je.depth),n.fitPair=(D,N)=>Gp(Dr(ti(D),h)+(N-D)*.136*d,h)/.136+50,n.time>=fu&&!us&&!i.reduced&&!wn&&!n.run){fu=n.time+8500+Math.random()*8e3;let D=t.filter(N=>!n.actions.has(N.id)&&N.seat%15<13);if(D.length&&t.length<=7){let N=D.find(G=>natureOf(i,G)===0&&Math.random()<.54)||D[Math.floor(Math.random()*D.length)],[k]=n.position(N,r);n.stroll(i,N,r,k+(k<50?1:-1)*(8+Math.random()*14),88+Math.random()*14)}}ei.position.x=1.86+1.42*zt(u*.17),ei.rotation.z=.066*zt(1.7*u),ei.position.y=-.91+.034*zt(1.7*u),ou.children.forEach((D,N)=>{D.position.x=.15*zt(u*.71+N*Ae),D.children[0].material.opacity=.55+.23*zt(u*1.8+N*Ae)}),lu.children.forEach((D,N)=>{let k=(N*.618+u*.049)%1;D.position.set(N*4.354%10-5+.39*zt(u*.4+N),-.68+k*6,-8.6+N%3),D.scale.setScalar(Math.min(1,k*9,(1-k)*9))}),Fp.material.opacity=.35+.55*Math.pow(.5+.5*se(u*1.6),5),au.children.forEach((D,N)=>{let k=(.54*u+N*.34+.21)%1;D.position.set(.03*zt(5*u+N),.29*k,0),D.material.opacity=.55*zt(k*Ae)}),ru.children.forEach((D,N)=>D.position.y=(N*1.618+u*.13)%5);for(let[D,N]of Vi)t.some(k=>k.id===D)||(Wi(N.root),Vi.delete(D));for(let D of t){let N=Vi.get(D.id);(!N||N.special!==D.special||N.wear!==D.wear||N.id!==field(D.g,D.sex))&&(N&&Wi(N.root),Vi.set(D.id,N=yu(D)));let k=n.actions.get(D.id),G=k?.type,Z=n.busy(D.id,r)==="play",[X,Q]=n.position(D,r),ut=Dr(ti(X),h),St=Ti(Q),pt=n.run,H=Z&&n.swat(D.id),st=Z&&pt.spoon&&pt.id===D.id,bt=Z&&n.spoonStance(D.id),kt=Z?n.time-pt.at:0,rt=kt-(st?spoonTap:H?.at||0),ht=st||H?toyBeat(rt):bt?toyBeat(-1/0):null,it=null;bt?it=bt.returning?home(D,r,n.compact):bt.from:ht&&(rt<0?it=st?pt.start:H.start:it=home(D,r,n.compact));let Lt=st?smoothToy(Math.min(kt,pt.duration-kt)/725):bt?.travel??ht?.plant??0,ne=ii&&k?.seat===2?smoothToy(1.7-Math.hypot((ut-ii.position.x)*.65,St-ii.position.z)):0,jt=Math.max(ne,clamp((49-(it?.[1]??Q))/9)*(1-Lt)),et=ne?.69:k?.seat===3?.9:1.04,_t=1+Math.min(1,je.depth/10)*(n.compact?.14:t.length<4?.45:.22)*(1-jt),lt=(adult(D,r)?1:.67)*(n.compact?.83:t.length<4?1.12:1)*_t,It=natureOf(i,D),mt=G==="together"&&!i.reduced,Jt=mt&&k.kind==="tag"?pawExchange(n.time,k):null,Bt=fc==null||Z?0:fc-ut,Nt=ip(n.time,D.id,It,k,i.reduced,Jt,Bt);Nt.height=k?.height||0;let oe=G==="sleep",le=Nt.nap||oe&&(k.seat===void 0||k.instant||n.time-k.start>=900&&k.until-n.time>=900),O=null;if(mt){let E=Dr(ti(k.from[0]),h),V=Dr(ti(k.target[0]+k.side*k.span),h)-k.side*k.span*.136*d,nt=Math.atan2(V-E,Ti(k.target[1])-Ti(k.from[1]));O=sp(n.time,k,Nt.turn,nt)}let xe=0,te=0;if(ht){let E=bt?.target??H?.from,V=st?pt.spoon.home[0]>480?-1:1:bt?.dir??H.dir,nt=rp(ht,V,!!pt.spoon,st,lt),tt=Dr(ti(it[0]),h),xt=Ti(it[1]),yt=ti(st?pt.spoon.home[0]/9.6:E[0]),j=st?-2.04:Ti(E[1])-(pt.spoon?0:.72);if(st){let J=Lt,dt=op(rt,lt);ut=lerp(lerp(tt,yt-V*1.35,J),yt-nt.dx,dt.reach),St=lerp(lerp(xt,-1.05,J),j-nt.dz,dt.reach),Nt.jump=dt.lift,Nt.bow+=.66*dt.brace;let Dt=J*smoothToy((rt-100)/480);Nt.look+=Dt*Ai((ti(pt.spoon.x/9.6)-ut)*.24,.59),Nt.pitch+=Dt*.35,Nt.face=J}else{let J=yt-nt.dx-tt,dt=j-nt.dz-xt;ut=tt+J*Lt,St=xt+dt*Lt;let Dt=Math.hypot(J,dt)/lt;if(Dt<1.6&&(O={yaw:lerp(-tt*.035,nt.yaw,Lt),step:smoothToy(Dt-.55)*zt(Ae*Lt)}),bt){let F=Ai((pt.spoon.x/9.6-E[0])*V/20,1);Nt.look+=Lt*V*.24*F,Nt.pitch+=Lt*(.32-.14*F)}else Nt.pitch+=.28*ht.focus;Nt.face=Lt}xe=bt?smoothToy((Lt-.42)/.58):ht.focus,te=nt.yaw,(ht.raise||ht.reach||ht.follow)&&(Nt.bat=nt),Nt.bow+=.19*ht.crouch+.11*ht.reach,Nt.wag+=V*(.37*ht.crouch-.3*ht.follow),Nt.tilt+=V*(.09*ht.raise-.06*ht.follow),Nt.shift+=.044*ht.reach-.03*ht.crouch,Nt.twitch+=.14*ht.follow,xe&&!O&&(O={yaw:te,step:1-xe})}sc(N,ut,St,n.time,lt,le,i.reduced,O);let de=n.chirp;if(de&&!i.reduced&&!le&&!Z&&(!k||G==="stroll")){let E=(n.time-de.at)/1e3;if(E<1.1){let V=zt(Ae*E/1.1)**2;D.id===de.id?Nt.mouth=.52*Math.max(0,zt(Ae*Math.min(1,E/.48))):(Nt.look+=Ai((de.x-X)*.026,.46)*V,Nt.twitch+=.29*V)}}!adult(D,r)&&!i.reduced&&(Nt.tilt+=.09*N.walk*zt(N.cycle*Gn),st||(Nt.jump+=.085*N.walk*Math.abs(zt(N.cycle*Gn))));let ft=G==="love",ve=G==="food"&&!careWalking(k,n.time)&&N.walk<.25,Ht=u+D.id*2.7,$t=!Z||ht?0:pt.reduced?.72:smoothToy(1-Math.abs(kt-pt.contact)/245);if(N.root.position.set(ut,.072+jt*et,Math.max(-2.87,St)),N.root.scale.setScalar(lt),vu(N,Ht,le,ve,ft,$t,i.reduced,null,Nt),xe){let E=te-N.yaw;N.body.rotation.y+=xe*Math.atan2(zt(E),se(E))}N.meal.visible=ve,N.ring.visible=e===D.id&&!us&&!document.body.classList.contains("quiet"),N.hearts.visible=ft||Nt.joy>.15,N.hearts.visible&&N.hearts.children.forEach((E,V)=>{let nt=i.reduced?.45:(u*1.1+V/3)%1;E.position.set((V-1)*.52+.08*zt(nt*6),2.2+nt*.95,.3),E.rotation.x=-.3,E.scale.setScalar(Math.sin(nt*Ae)*(ft?1:Nt.joy*.65))});let P=$("pet"+D.id);if(P){P.classList.add("hit"),P.classList.toggle("active",e===D.id);let E=le?"z z z":ve?"Yum!":D.special?"\u2605 "+D.name:D.name;P.dataset.name!==E&&(P.dataset.name=E);let V=lt*100/Wt.right+"%";P.style.getPropertyValue("--size")!==V&&P.style.setProperty("--size",V),P.style.height=lt*(112-29*N.nap)/Wt.top+"%"}}Ny(t,n,u,f,i.reduced);let m=Vi.get(e)?.root;$("zoom").disabled=!m,uu!==e&&(Zo=null,uu=e);let x=i.reduced||wn||c?1:1-Math.exp(-f*9);Lr+=((us&&m?1:0)-Lr)*x;let g=Math.max(0,Wt.right-1.27),_=m?.position.x||0,M=_-Ai(_,g),b=n.busy(e,r),S=Ai(b?M:Zo??M,uc),w=je.center;us&&m?fs.copy(m.position).y+=(1.02-.27*Vi.get(e).nap)*m.scale.x:Jo&&m?fs.set(S,.92,m.position.z):fs.set(S,w,0),Ur.lerp(fs,x);let T=Lr*Nr;pu=Math.max(1,(m?.scale.x||1)/1.12),Wt.zoom=1+Lr*(Math.min(Wt.top/1.94,Wt.right/1.84)/pu-1);let y=je.pitch*(1-Lr)+Lr*.245;Wt.position.set(zt(T)*se(y),zt(y),se(T)*se(y)).multiplyScalar(70).add(Ur),Wt.lookAt(Ur),Wt.updateProjectionMatrix(),Wt.updateMatrixWorld();for(let[D,N]of Vi){let k=$("pet"+D),G=N.root.position;if(!k)continue;let Z=D===e?"Hold to pet":"Select or hold to pet";k.title!==Z&&(k.title=Z),k.style.zIndex=String(20+Math.round(G.z*2)),hs(k,G.x,G.y+N.root.scale.x*(1.18-.31*N.nap),G.z);let Q=((1-fs.y)/2+N.root.scale.x*(.56-.145*N.nap)/Wt.top)*en>en-(fn<=640||en<=520?105:128);k.classList.contains("above")!==Q&&k.classList.toggle("above",Q)}Xo.visible=ni.visible=i.ballOut;let[v,C]=n.ball;ni.position.set(ti(v),.43+n.ballLift,Ti(C)-.72),Xo.position.set(ni.position.x,.066,ni.position.z),Xo.scale.setScalar(1-.48*n.ballLift),ni.rotation.z=-n.angle*Ae/180,ni.visible&&hs($("tapYarn"),...ni.position.toArray());let A=n.run?.spoon?n.run.duration-(n.time-n.run.at):1/0,I=A>250&&n.run?.spoon;ds.scale.setScalar(Math.min(1,Math.abs(A-250)/250));let U=I?Math.min(1,Math.max(0,(n.time-n.run.at-spoonTap)/(spoonLand-spoonTap))):0;if(ds.position.set(ti((I?.x??spoonHome(regularCount(i))[0])/9.6),1.43-1.335*U*U+(I?I.lift:0),I?lerp(-2.04,Ti(U<1?I.row:I.y/5.7),U):-2.04),ds.rotation.set(0,I?.33-(I.angle+8)*Ae/180:.33,U*2*Ae+(I?I.lift*2:0)),regularCount(i)&&hs($("tapSpoon"),...ds.position.toArray()),qo){let D=en*Wt.zoom/(2*Wt.top),N=Math.max(12.5,Math.min(16,fn*.02)),k=.88*se(y)-.31*zt(y),G=(.65*se(y)+(N+3)/D-k)/se(y),Z=Ur.y+(en*.5/D-3.08*zt(y))/se(y)-4.96;qo.position.y=Yo.length?Math.max(0,Math.min(G,Z,1.3)):0}i.rail.forEach((D,N)=>{let k=$("railPhoto"+D);if(!k)return;let[G,Z,X]=Bp(N,i.rail.length);hs(k,G,Z+qo.position.y,X),k.style.width=1.27*50*Wt.zoom/Wt.right+"%",k.style.height=1.3*50*Wt.zoom*se(y)/Wt.top+"%"});let L=$("trophies");hs(L,Tn.x,Tn.y,Tn.z+.24),L.style.width=Tn.width*50*Wt.zoom/Wt.right+"%",L.style.height=Tn.height*50*Wt.zoom*se(y)/Wt.top+"%";for(let{model:D,index:N,col:k}of cu){D.userData.animate(i.reduced?0:u+k*.54);let G=$("crown"+N);G&&(hs(G,...D.position.toArray()),G.style.width=.339*50*Wt.zoom/Wt.right+"%",G.style.height=xu(k)*2.45*50*Wt.zoom/Wt.top+"%")}hs($("serveCoffee"),-7.18,2.63,-2.36);for(let{slot:D,chair:N}of Yo){let k=$("tip"+D);k&&hs(k,N.position.x,3.32,N.position.z)}be.render(gs,Wt)}function Zy(i){us=i,Nr=0,$("scene").classList.toggle("closeup",i),$("zoom").textContent=i?"Wide view":"Portrait"}function Jy(){let i=be.getPixelRatio();be.setPixelRatio(1),be.setSize(1920,1140,!1);let t=Wt.right,e=Wt.zoom;Wt.zoom=Wt.top/1.94/pu,Wt.right=Wt.top*1920/1140,Wt.left=-Wt.right,Wt.updateProjectionMatrix(),be.render(gs,Wt),Wt.zoom=e,Wt.right=t,Wt.left=-t,Wt.updateProjectionMatrix();let n=document.createElement("a");n.href=An.toDataURL(),n.download="Kitties-"+Date.now()+".png",n.click(),be.setSize(fn,en,!1),be.setPixelRatio(i)}var fc=null;if(be){let i=document.getElementById("scene");document.getElementById("resetView").addEventListener("click",()=>mu(!1)),i.addEventListener("pointerdown",t=>{t.button!==0||t.target!==An||(wn={id:t.pointerId,start:t.clientX,y:t.clientY,from:Ur.x,angle:Nr},An.setPointerCapture(t.pointerId))}),i.addEventListener("pointerup",t=>{wn?.id===t.pointerId&&!us&&!wn.moved&&Math.abs(t.clientY-wn.y)<8&&qy(t)}),i.addEventListener("lostpointercapture",t=>{wn?.id===t.pointerId&&(wn=null)}),i.addEventListener("pointermove",t=>{if(wn?.id===t.pointerId){let n=t.clientX-wn.start;Math.abs(n)>6&&(wn.moved=!0,us?(cancelPet(),Nr=Ai(wn.angle+n*.004,.68)):(!Jo&&fn/en<1.23&&(mu(!0),Wp(fn,en),wn.from=Vi.get(uu)?.root.position.x||0),uc&&(Zo=Ai(wn.from-n*Wt.right*2/fn,uc))))}let e=i.getBoundingClientRect();fc=Ur.x+2*Wt.right*((t.clientX-e.x)/e.width-.5)/Wt.zoom}),i.addEventListener("pointerleave",()=>fc=null),document.body.classList.add("engine"),window.harbor3D={setGraphics:Wy,trophyPoint:zy,inspectTrophy:By,preview:Xp,frame:Yy,drawGarden:Ky,leaveGarden:jy,closeup:Zy,snapshot:Jy,follow:()=>{Zo=null},turn:t=>Nr=Math.max(-.68,Math.min(.68,Nr+t))}}var Hi=null;function $y(i,t,e,n){let r=new $i,o=new _i(-9,9,6,-6,.1,95),a="#276660",l="#df9a4f",c="#ffdfa1",u="#cf3554",f="#9861a4",p=e?-8.3:-5.38,h=e?3.2:7.85;r.background=new ee("#ffdfa0"),r.add(new Cs("#fff7e2","#f9b294",1.72)),Vs(r,new xi("#ffdfaa",1.84),-7,10,-3),Vs(r,new xi("#fff6f1",.88),3,6,9);let d=Yt(r),m=new ts(1,9,6),x=(v,C,A,I,U,L,D,N)=>ye(v,m,C,A,I,U,L,D,N),g=(v,C,A,I,U)=>{let L=[u,"#ec645a","#ff9186","#ffce83"][U%4];for(let D=0;D<5;D++){let N=D*Gn/5;x(d,L,v+se(N)*I*.49,C+zt(N)*I*.49,A,I*.57,I*.57,I*.56)}x(d,U%2?u:"#ffb561",v,C,A+I*.39,I*.42,I*.42,I*.47),x(d,"#4d9763",v+I,C-I*.56,A,I*.9,I*.38,I*.39).rotation.z=.62};Fr(r,58,27,0,-4,-15,v=>{let C=v.createLinearGradient(0,241,0,371);C.addColorStop(0,"#e27775"),C.addColorStop(.63,"#ffb481"),C.addColorStop(1,"#ffeeaf"),v.fillStyle=C,v.fillRect(0,0,768,512),v.fillStyle="#ffedcd85";for(let A=0;A<34;A++)v.beginPath(),v.ellipse(80+A*67%600,196+A*23%190,28+A%5*7,4,0,0,Gn),v.fill()}),wt(d,De("#fff7bc"),2.6,-1.34,-11.2,.76),Gs(d,2.6,-1.34,-10.65,5.6,"#ffca66");for(let v=-16;v<=16;v++){let C=v*1.04;x(d,"#68865f",C,-1.21,p-2.75,1.56,1.24+.51*zt(v*1.2),1),v%3!==0&&x(d,v%2?"#378175":"#4a6955",C,-.37,p-2.1,.49,1.46+.47*se(v*7),.53)}At(d,"#6d985d",0,-.17,p+10.5,55,.29,23);for(let v=0;v<16;v++)for(let C=-9;C<=9;C++){let A=C*1.66+v%2*.83,I=p+v*1.45;Ot(d,t?["#c99378","#e6ac88","#df9c7d"][(C+v+9)%3]:["#a3bb76","#94b976","#a8bf82"][(C+v+9)%3],A,-.042,I,.944,.11,.944,6)}At(d,a,0,.4,p,44,.83,.43),At(d,c,0,.85,p,44,.14,.53);for(let v=-5;v<=5;v++){let C=v*3.4;for(let A of[-1,1])Ot(d,a,C+A*1.69,2.4,p,.066,4.8);Ve(d,a,.089,[C-1.68,2.8,p],[C-1.42,3.98,p],[C,4.81,p],[C+1.42,3.98,p],[C+1.68,2.8,p]),Ot(d,l,C,2.74,p,.034,3.68),At(d,a,C,2.8,p,3.4,.08,.08);for(let A of[-1,1])At(d,l,C+A*.28,3.31,p,.052,1.14,.061).rotation.z=A*.5;for(let A=0;A<5;A++)x(d,A%2?"#377355":"#579758",C+A*.68-1.38,.71,p+.33,.7,.61+.24*zt(A+v),.54);for(let A=0;A<4;A++)g(C+A*.84-1.26,1.14+.15*se(v*A),p+.67,.175+.06*(A%2),v+A+8);if(Math.abs(v)<3){let A=Yt(d,C,2.99,p+.43);Ot(A,l,0,.75,0,.022,1.58),Ot(A,De("#ffdd81"),0,0,0,.17,.46,.22,6),Ot(A,a,0,.32,0,.05,.22,.28,6),Ot(A,a,0,-.26,0,.259,.095,.24,6),Gs(A,0,0,.21,1.56,"#ffb763"),Ie(A)}}for(let v of[-1,1]){let C=v*h;At(d,a,C,.2,2,.19,.52,19);for(let I=0;I<6;I++){let U=p+I*2.7;Ot(d,a,C,2.23,U,.09,4.5),I===0&&Ve(d,a,.082,[C,3.7,U],[C*.86,5,U],[0,6.6,U]);for(let L=0;L<4;L++)x(d,L%2?"#2f774f":"#47874e",C,.55,U+L*.64,.56,.64+.24*se(I+L),.71),g(C-v*.34,1+.18*zt(L*I),U+L*.64,.21,I+L)}let A=Yt(d,v*(h-2.25),.02,p+1.34);e&&A.scale.setScalar(.58);for(let I of[-1,1])Ot(A,Te,I*1.66,.86,0,.074,1.73),wt(A,Fe,I*1.66,1.74,0,.116);for(let I=-6;I<=6;I++){let U=I*.063;Ve(A,I%3?ge:t?f:ze,.049,[-1.65,1.58,0],[-1.07,.92,U],[0,.54+U*U,U],[1.07,.92,U],[1.65,1.58,0])}wt(A,t?"#bf92dc":"#f1997c",-.71,.85,0,.42,.18,.35).rotation.z=-.42,Ie(A)}let _=Yt(d,0,.02,p+1.67),M=[];if(t||!i.owned.includes("fountain")){Ot(_,qe,0,.35,0,.77,.71,.55,10),Ot(_,l,0,.68,0,.83,.13,.8,10);for(let v=0;v<9;v++){let C=2.4*v;x(_,"#4d9469",.48*se(C),.92,.48*zt(C),.29,.49,.25).rotation.z=-se(C),g(.63*se(C),1.37+.27*zt(C),p+1.78+.48*zt(C),.27,v)}}else{for(let[v,C]of[[.28,1.24],[1.18,.74],[1.94,.37]])Ot(_,c,0,v,0,C,.36,C*.66),Ot(_,l,0,v+.19,0,C+.04,.09),Ot(_,"#52d5bf",0,v+.25,0,C-.066,.066);Ot(_,c,0,1.07,0,.13,1.9,.27),wt(_,Fe,0,2.36,0,.16);for(let v=0;v<10;v++){let C=v*Gn/10,A=Yt(_);A.rotation.y=C,Ve(A,"#85fff0",.035,[0,1.48,.63],[0,1.41,.92],[0,.49,1.08]);let I=wt(A,De("#e1ffff"),0,0,0,.049,.081,.05);M.push(I)}}e&&_.scale.setScalar(.63),ms(_,0,0,1.72,.99,.028);for(let v of[-1,1]){ms(d,v*(h-2.25),p+1.36,e?1.03:1.77,.55,.033);for(let C=0;C<20;C++){let A=v*(h-1.11+.32*zt(C*43)),I=p+2+C*.68;C%3===0&&ms(d,A,I,.26,.18,.024);for(let U=0;U<4;U++)x(d,C%2?ge:Fe,A+.071*se(U*Ae/2),.069,I+.071*zt(U*Ae/2),.072,.043,.071);x(d,ze,A,.104,I,.057,.044,.057)}}Ie(_),Ie(d),m.dispose();let b=[];if(i.owned.includes("pavilion")&&!t)for(let v=0;v<9;v++){let C=Yt(r);for(let A of[-1,1]){let I=Yt(C);wt(I,v%2?"#ff8b38":"#9f81da",A*.14,.06,0,.16,.18,.032),wt(I,v%2?c:"#ffa5b7",A*.108,-.083,0,.11,.13,.035),wt(I,un,A*.21,.13,.026,.042),Ie(I)}b.push(C)}let S=Yt(r);for(let v=0;v<37;v++)wt(S,v%2?"#ffc9a2":"#ff8294",0,0,0,.068,.025,.048);let w=new Map,T=new B;function y(v,C,A,I,U,L,D){let{half:N,right:k,cols:G,rows:Z,scale:X,spacing:Q,stride:ut,origin:St,angle:pt,center:H}=D;o.left=-k,o.right=k,o.top=N,o.bottom=-N,o.position.set(0,H/se(pt)+30*zt(pt),30*se(pt)),o.lookAt(0,H/se(pt),0),o.updateProjectionMatrix(),o.updateMatrixWorld(),b.forEach((rt,ht)=>{let it=ht*13.4+I*(.34+.055*(ht%4)),Lt=zt(I*(15+ht*.43)+ht),ne=.5+.5*se(it*2.7);rt.position.set((h-1)*zt(it)+.21*zt(4*it),1.8+.66*ne+.095*Lt,p+2.36+1.49*se(it*1.8)),rt.rotation.set(-.37+.24*zt(it*3),.64*se(it),-.32*se(2*it)),rt.children.forEach((jt,et)=>jt.rotation.y=(et?1:-1)*(.61+Lt*.81))}),S.children.forEach((rt,ht)=>{let it=ht*2.12+I*(.83+.09*(ht%5)),Lt=(ht*.618+I*(.089+.007*(ht%6)))%1;rt.position.set(h*zt(ht*113)+.47*zt(it)+.16*zt(I),5*(1-Lt),p+4.8+4.2*se(ht*11)+.34*se(it)),rt.rotation.set(it*2,it,it*.7),rt.scale.set(.068,.025,.048).multiplyScalar(Math.min(1,Lt*10,(1-Lt)*8))}),M.forEach((rt,ht)=>{let it=(I*1.27+ht*.27)%1;rt.position.set(0,1.51-it*it,1.08-.43*(1-it)**2)});for(let[rt,ht]of w)v.some(it=>it.id===rt)||(Wi(ht.root),Wi(ht.bed),w.delete(rt));let st=t||A.garden.paused?[]:C,{seats:bt,mates:kt}=Fu(v,st,w);bt.forEach((rt,ht)=>{let it=w.get(rt.id);it||(it=yu(rt),r.add(it.root),it.bed=Yt(r),t&&(wt(it.bed,ht%2?f:"#df805d",0,.12,0,.95,.21,.77),wt(it.bed,ge,0,.22,0,.84,.16,.66),it.nap=1),it.ring.visible=it.meal.visible=!1,w.set(rt.id,it));let Lt=Math.floor(ht/G),ne=ht%G,jt=ht%2?-1:1,et=(ne-(Math.min(G,v.length-Lt*G)-1)*.5)*Q,_t=St+(Lt-(Z-1)*.5)*ut,lt=t?X*.67:X,It=A.reduced?0:I+rt.id*2.61,mt=kt.get(rt.id),Jt=it.cols!==G||it.rows!==Z,Bt=it.mate!==mt||it.slot!==ht;(Jt||Bt)&&(it.trip=!Jt&&!A.reduced&&!t&&it.x!=null?{x:it.x,z:it.z,start:I}:null,it.slot=ht,it.mate=mt,it.cols=G,it.rows=Z,it.since=I);let Nt=it.trip&&Bu(it.trip.x,it.trip.z,et,_t,I-it.trip.start);Nt?.done&&(it.trip=null);let oe=mt&&w.get(mt),le=it.trip||oe?.trip;le&&(it.since=I);let O=Ou(I-Math.max(it.since,oe?.since||0),rt.id,mt,jt,Q,X,A.reduced||t||le),xe=it.trip?Nt.x:et+O.x,te=it.trip?Nt.z:_t+O.z;if(sc(it,xe,te,I*1e3,lt,t,A.reduced,it.trip?null:O),it.root.position.set(xe,t?.33:.048,te),it.root.scale.setScalar(lt),it.bed.position.set(xe,0,te),it.bed.scale.set(X,1,X),O.tailSide=-jt,O.tailFold=Q<2.5?.96:.44,vu(it,It,t,!1,!1,!1,A.reduced,O),!t)it.head.position.x+=jt*(.131*O.lean+.024*O.rub),it.head.position.y+=.052*O.rub-.06*O.lean,it.head.rotation.z+=jt*(.14*O.lean+.093*O.rub),it.head.rotation.x+=.1*O.lean+.053*O.rub,it.body.rotation.z=-jt*.036*O.lean+.064*O.paw,it.ears[jt>0?0:1].rotation.z+=jt*O.ear*.27,it.head.rotation.x+=.38*O.sniff,it.head.position.y-=.12*O.sniff,it.head.position.z+=.14*O.sniff;else if(!A.reduced){let ft=Math.max(0,se(It*.71))**36;it.ears[0].rotation.z+=.19*ft*zt(It*9),it.head.position.y+=.018*zt(It*1.8)}it.hearts.visible=jt===1&&O.heart>0&&O.heart<1,it.hearts.visible&&it.hearts.children.forEach((ft,ve)=>{let Ht=Math.min(1,Math.max(0,O.heart*1.6-ve*.3));ft.position.set(.96+(ve-1)*.37+.11*zt(5*Ht+ve),1.99+Ht*.88,.06),ft.scale.setScalar(zt(Ae*Ht)*.85),ft.rotation.set(-pt,0,.18*zt(6*Ht+ve))});let de=$("roseCat"+rt.id);de&&(T.set(it.trip?xe:et*.75+xe*.25,.06,te+.44*lt).project(o),de.style.maxWidth=Math.max(28,Q*U/(2*k)*.77)+"px",de.style.left=(T.x+1)*50+"%",de.style.top=(1-T.y)*50+"%")}),be.render(r,o)}return{world:r,draw:y,stamp:n}}function Ky(i,t,e,n,r,o){let a=i.clientWidth,l=i.clientHeight;if(!a||!l)return;let c=document.querySelector(".gardenTop"),u=document.querySelector(".gardenDock"),f=c.offsetTop+c.offsetHeight+6,p=l-u.offsetTop+20,h=Wu(a,l,t.length,f,p),d=h.compact,m=[n,d,r.owned].join("/");(!Hi||m!==Hi.stamp)&&(Hi&&Wi(Hi.world),Hi=$y(r,n,d,m)),An.parentElement!==i&&i.replaceChildren(An),(a!==fn||l!==en)&&(fn=a,en=l,Mu()),Hi.draw(t,e,r,o,fn,en,h)}function jy(){Hi&&Wi(Hi.world),Hi=null,$("view").replaceChildren(An),fn=en=0}var Vo=new Map,Qy=xp({group:Yt,oval:wt,drum:Ot,box:At,tube:Ve,shape:ye,basic:De,pot:ks,wood:Te,oak:qe,ivory:ge,teal:Ke,rose:ze,dark:un,gold:Fe}),cc;function Xp(i,t,e,n){let o=t&&(t.coatId??field(t.g,t.sex)),a=e.startsWith("trophy-")?Number(e.slice(7)):null,l=a!==null&&trophySlots[a].row>=0?awardTheme(a):null,c=l?"cup-"+l.shape+l.color:e,u=JSON.stringify([t?"cat":c,n,o,t?.special||"",t?.wear||"",t?.id%2]),f=Vo.get(u);if(!f){let p=new $i,h=new _i(-1.68,1.68,1.68,-1.68,.1,45);p.add(hc.clone(),dc.clone());let d=Dn.clone();d.castShadow=!1,p.add(d);let m=Yt(p),x=.78,g=.34,_=!1;if(t){let w=yu(t,o);m.add(w.root),w.meal.visible=w.hearts.visible=w.ring.visible=!1,sc(w,0,0,0,1,!1,!0),vu(w,0,!1,!1,!1,!1,!0,{gaze:0}),w.head.rotation.set(-.05,0,0),x=1.27,g=.19}else if(e.startsWith("trophy-"))m.add(_u(Number(e.slice(7)))),g=.12,_=!0;else if(e.startsWith("guest-")){let{chair:w}=Up(m,480,Number(e.slice(6)),0);w.position.z=0,g=.07,x=2.1,h.zoom=1.72}else if(e==="plant")ks(m,0,0,0,1.48),x=1.22;else if(e==="rug")Np(m,0,0,1.56,1.18,"#f39c38"),x=0,g=.96;else if(e==="cozy"||e==="blanket")wt(m,ze,0,.4,0,1.5,.51,1.04),wt(m,e==="blanket"?Ke:ge,0,.78,0,1.38,.19,.95),x=.5,g=.57;else if(e==="ball"){wt(m,ze,0,1,0,1);for(let w=0;w<10;w++)ye(m,new Ze(1,.038,7,48),w%3?ze:ge,0,1,0).rotation.set(w*.24,.6*w,0);x=1}else if(e==="tray"||e==="kit"){At(m,qe,0,.13,0,2.85,.22,1.65,.1);let w=Yt(m,0,.24,0);iu(w,-.48,0,0,ze),iu(w,.48,0,0,Ke),w.scale.setScalar(1.48),x=.44,g=.57}else if(e==="bench"){At(m,qe,0,.8,0,2.9,.28,1.25,.1);for(let w of[-1,1])At(m,Te,w*1.07,.35,0,.21,.7,.85,.06);x=.54}else if(e==="brush"){At(m,qe,0,.62,0,2.65,.28,.46,.12),At(m,Ke,-.47,.65,0,1.76,.36,1.04,.16);for(let w=0;w<6;w++)for(let T=0;T<4;T++)Ot(m,ge,-1.12+w*.26,1.04,-.35+T*.23,.068,.43);g=.56}else if(e==="basket"){Ot(m,qe,0,.53,0,1.27,1,1);for(let w=0;w<5;w++)ye(m,new Ze(1.05+w*.055,.07,8,48),Fe,0,.18+w*.21,0).rotation.x=Ae/2;wt(m,ze,0,1.04,0,1.16,.22,1.16),ye(m,new Ze(1.21,.087,8,48,Ae),Te,0,.91,0),x=1.06}else if(e==="coffee1"||e==="coffee2"){let w=Yt(m);su(w,0,0,0,e==="coffee2"?Ke:ze),w.scale.setScalar(3.55),Ot(m,ge,0,.04,0,1.17,.085)}else g=Qy(m,e),_=!0;if(m.rotation.y=n,_){let w=Yt(p);w.add(m),w.rotation.x=g;let T=new Fn().setFromObject(w,!0),y=T.getSize(new B);w.position.copy(T.getCenter(new B)).negate(),h.zoom=3/Math.max(y.x,y.y),x=g=0}h.updateProjectionMatrix(),h.position.set(0,x+10*zt(g),10*se(g)),h.lookAt(0,x,0),cc??=new cn(288,288,{samples:4}),cc.texture.colorSpace=tn;let M=be.getRenderTarget(),b=be.getClearColor(new ee),S=be.getClearAlpha();try{be.setRenderTarget(cc),be.setClearColor(0,0),be.render(p,h);let w=new Uint8Array(288*288*4);be.readRenderTargetPixels(cc,0,0,288,288,w),f=new ImageData(new Uint8ClampedArray(w.buffer),288,288),Vo.size>=32&&Vo.delete(Vo.keys().next().value),Vo.set(u,f)}finally{be.setRenderTarget(M),be.setClearColor(b,S),Wi(m)}}i.width=i.height=288,i.getContext("2d").putImageData(f,0,0)}});tv();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
