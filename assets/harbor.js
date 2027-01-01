(()=>{var Ai=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var Wd=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function $h(i,t,e){let n=Array(i.length).fill(null),r=new Map,o=h=>e.get(h.id)?.slot,a=(h,f)=>o(h)==null?0:Math.abs(o(h)-f),l=({a:h,b:f})=>o(h)!=null&&o(f)!=null&&Math.floor(o(h)/2)===Math.floor(o(f)/2);for(let{a:h,b:f}of[...t].sort((d,u)=>Number(l(u))-Number(l(d)))){let d=1/0,u,m,p;for(let v=0;v<n.length-1;v+=2)if(!n[v])for(let[g,_]of[[h,f],[f,h]]){let y=a(g,v)+a(_,v+1);y<d&&(d=y,u=v,m=g,p=_)}n[u]=m,n[u+1]=p,r.set(m.id,p.id),r.set(p.id,m.id)}let c=i.filter(h=>!r.has(h.id));for(let h of c)n[o(h)]===null&&(n[o(h)]=h);for(let h of c)n.includes(h)||(n[n.indexOf(null)]=h);return{seats:n,mates:r}}function Kh(i,t,e,n,r,o,a){let l={x:0,z:0,yaw:0,gaze:0,lean:0,rub:0,blink:0,ear:0,heart:0,step:0,paw:0,sniff:0};if(a)return l;if(!e){let _=(i+t*3.71)%12,y=on(_,1,2.1,3.2,4.2),w=on(_,.08,1.51,3.8,5.49),b=on(_,.08,.51,1.02,1.5)+on(_,3.8,4.32,4.95,5.49);return{...l,x:.18*n*o*w,z:.46*o*w,step:b*.38,sniff:y,yaw:.22*_o(t*3.8)+n*.36*w,gaze:.34*_o(.84*i+t),blink:on(_,6,6.25,6.53,6.83),ear:on(_,8,8.2,8.33,8.65),paw:on(_,8.2,8.57,8.77,9.43)}}let c=Math.min(t,e)*.91+Math.max(t,e)*.41,h=(i+c%1.35)%(12.8+c%3),f=on(h,1.35,3.35,8.4,10.7),d=on(h,.38,1.43,7.8,8.47),u=on(h,3.31,4.16,7.14,8.1),m=u*_o((h-4.1)*3.2+n*.52),p=on(h,1.28,1.83,2.7,3.35),v=on(h,8.34,8.99,10.04,10.75),g=Math.max(0,r*.5-.98*o);return{x:n*g*f,z:o*(.29*p+.42*v+n*.07*f),yaw:n*(.56*d+.52*p-.83*v-.18*u),gaze:n*(.35*on(h,.05,.74,7.6,8.34)+.07*m),step:Math.min(1,g/o+.1)*(.68*p+.8*v),lean:u,rub:m,blink:on(h,3.7,4.16,6.85,7.6),ear:on(h,2.78,2.97,3.06,3.39),heart:xo((h-4.2)/2.95),paw:0,sniff:0}}function Qh(i,t,e,n,r){let o=e-i,a=n-t,l=Math.hypot(o,a),c=l<.001?1:xo(r/Math.max(.7,l/2.5)),h=Jh(c),f=_o(Xd*h)*Math.min(.98,l*.34)/Math.max(l,.001);return{x:i+o*h-a*f,z:t+a*h+o*f,done:c>=1}}var xo,Jh,Zh,on,_o,Xd,jh=Ai(()=>{xo=i=>Math.max(0,Math.min(1,i)),Jh=i=>xo(i)**2*(3-2*xo(i)),Zh=(i,t,e)=>Jh((i-t)/(e-t)),on=(i,t,e,n,r)=>Zh(i,t,e)*(1-Zh(i,n,r)),{sin:_o,PI:Xd}=Math});function tu(i,t,{base:e,tip:n,patch:r,pattern:o,mark:a,white:l,ivory:c,special:h}){if(h)return qd(i,h,t);let f=e!==n;function d(m,p,v,g,_,y=0){i.fillStyle=m,i.beginPath(),i.ellipse(p,v,g,_,y,0,Math.PI*2),i.fill()}function u(m,p,...v){i.strokeStyle=m,i.lineWidth=p,i.lineCap="round",i.beginPath(),i.moveTo(v[0],v[1]);for(let g=2;g<v.length;g+=6)i.bezierCurveTo(...v.slice(g,g+6));i.stroke()}if(i.fillStyle=t==="tail"?n:e,i.fillRect(0,0,512,512),t==="tail"){r&&(d(r,155,250,73,340,.11),d(r,468,237,85,340,-.09));let m=o===1?[158,319]:[112,235,359];if(o>=0)for(let p of m)if(o===2)for(let v=0;v<4;v++)d(a,p+12*(v%2),64+v*128,22,44);else u(a,o===0?36:55,p,-50,p+32,135,p-28,348,p,562);return}if(t==="head"){if(f){let p=i.createRadialGradient(256,279,64,256,279,146);p.addColorStop(0,n),p.addColorStop(1,e),i.save(),i.translate(256,279),i.scale(.85,1.04),i.translate(-256,-279),i.fillStyle=p,i.fillRect(70,80,370,400),i.restore()}r&&(d(r,219,f?209:142,34,f?42:81,-.44),d(r,f?312:358,308,f?21:53,52,.35),f||d(r,95,199,62,88,.31));for(let p of[-1,1]){let v=256+p*(f?63:86);if(o===0)for(let g of[265,301])d(a,v,g,26,8,-p*.25);else if(o===1)u(a,14,v-p*13,256,v+p*45,285,v-p*16,330,v-p*3,290);else if(o===2)for(let g=0;g<3;g++)d(a,v+p*(g%2*14-9),241+g*30,7,10);if(!f&&o>=0)for(let g=0;g<3;g++)d(a,256+p*(169+g*25),135+21*g,10,o===2?18:72,p*.19)}let m=f?174:97;if(o===0)for(let p=-1;p<=1;p++)d(a,256+22*p,m,8,f?35:108,-p*.09);else if(o===1)for(let p of[-1,1])u(a,13,256+p*8,m,256+p*6,229,256+p*47,201,256+p*32,171);else if(o===2){for(let p=-2;p<=2;p++)d(a,256+21*p,184-19*(p%2)**2,7,10);if(!f)for(let p=-2;p<=2;p++)d(a,256+31*p,119+18*(p%2)**2,10,15)}l===2&&(d(c,256,318,17,109),d(c,256,387,61,60));return}if(!f){if(t==="haunch"){for(let m of[128,384])if(r&&d(r,m+26,205,58,79,.24),o===0)for(let p of[190,271])d(a,m,p,57,15,.22);else if(o===1)u(a,26,m-49,230,m-12,119,m+72,231,m+11,288);else if(o===2)for(let[p,v]of[[-21,184],[24,234],[-16,281]])d(a,m+p,v,14,22);return}r&&(d(r,187,154,77,91,-.44),d(r,124,232,42,63,.28),d(r,308,308,73,108,.56),d(r,386,256,41,57,-.38),d(r,358,101,43,51));for(let m of[-1,1]){if(i.save(),i.translate(256,0),i.scale(m,1),o===0)for(let p=0;p<5;p++){let v=98+68*p,g=106+26*(p%2);i.beginPath(),i.moveTo(-2,v-13),i.bezierCurveTo(41,v-18,76,v+27,g,v-8),i.bezierCurveTo(g-14,v+32,56,v+14,-2,v+13),i.fillStyle=a,i.fill()}else if(o===1)u(a,23,19,75,15,155,55,147,94,121,176,68,186,289,109,282,42,275,73,164,119,189,145,204,120,245,104,224),u(a,21,30,188,12,368,115,286,141,369),u(a,18,16,292,11,367,50,403,94,403);else if(o===2)for(let p=0;p<5;p++)for(let v=0;v<3;v++){let g=24+v*51+14*(p%2);d(a,g,98+p*68+12*Math.sin(v*4+p),14+3*(v%2),19+4*(p%2),v*.24)}i.restore()}if((o===0||o===1)&&d(a,256,237,11,195),l===2)for(let m of[0,512])d(c,m,384,100,107)}}function qd(i,t,e){let[n,r,o]=zl[t],a=i.createLinearGradient(90,0,422,512),l=t==="rainbow"?["#ff3162","#ff9236","#ffe637","#49d880","#3acaff","#7256fe","#e055cd"]:[r,n,o,n,r];l.forEach((d,u)=>a.addColorStop(u/(l.length-1),d)),i.fillStyle=a,i.fillRect(0,0,512,512);let c=e.charCodeAt(0)*997,h=()=>(c=c*16807%2147483647)/2147483647,f=(d,u,m,p)=>{i.fillStyle=p,i.beginPath(),i.arc(d,u,m,0,2*Math.PI),i.fill()};if(t==="cosmic"||t==="stardust"){i.fillStyle=r,i.fillRect(0,0,512,512);for(let d=0;d<16;d++){let u=h()*512,m=240+106*Math.sin(u/90)+h()*80,p=i.createRadialGradient(u,m,0,u,m,135);p.addColorStop(0,[n,o,"#f459e8"][d%3]+"88"),p.addColorStop(1,n+"00"),f(u,m,135,p)}for(let d=0;d<320;d++)f(h()*512,h()*512,.6+h()*2,"#fffada")}if(t==="aurora"||t==="ember")for(let d=0;d<24;d++){let u=d*23;i.fillStyle=d%2?o+"ad":r+"70",i.beginPath(),i.moveTo(u,512),i.bezierCurveTo(u-100,300,u+130,230,u+18,h()*240),i.bezierCurveTo(u+200,250,u-50,350,u+46,512),i.fill()}if(t==="prism")for(let d=0;d<512;d+=64)for(let u=0;u<512;u+=64)i.fillStyle=[o,r,"#ffec89","#99edff","#c280ff"][Math.floor(h()*5)]+"c0",i.beginPath(),i.moveTo(u,d),i.lineTo(u+64,d+64),i.lineTo(u,d+64),i.fill();for(let d=0;d<36;d++){let u=h()*512,m=h()*512,p=6+h()*13;if(!(e==="head"&&Math.abs(u-256)<90&&m>195&&m<365)){if(i.save(),i.translate(u,m),t==="sakura"){for(let v=0;v<5;v++)i.rotate(Math.PI*2/5),f(p,0,p*.68,"#fff3ee");f(0,0,p*.44,"#ffa326")}else if(t==="frost"){i.lineWidth=3,i.strokeStyle=o;for(let v=0;v<6;v++)i.rotate(Math.PI/3),i.beginPath(),i.moveTo(0,0),i.lineTo(0,p),i.moveTo(-p*.3,p*.72),i.lineTo(0,p*.5),i.lineTo(p*.3,p*.72),i.stroke()}else if(t==="moonlight")f(0,0,p,o),f(p*.4,-p*.25,p*.9,n);else{i.fillStyle=d%2?"#ffffff":o,i.beginPath();for(let v=0;v<4;v++)i.rotate(Math.PI/2),i.lineTo(0,p),i.lineTo(-p*.2,p*.2);i.fill()}i.restore()}}}var zl,eu=Ai(()=>{zl={rainbow:["#fa527d","#8e5cee","#fff797"],golden:["#ffce42","#bd6815","#fff8be"],cosmic:["#432581","#211651","#8bf5ff"],aurora:["#288fa5","#204276","#73ffcb"],frost:["#a4eaff","#548ad9","#eeffff"],sakura:["#ffb3cb","#cf5286","#fff4dc"],ember:["#ed4b23","#812044","#ffe663"],moonlight:["#566cae","#233277","#fff5c3"],prism:["#967afa","#e052ab","#91ffff"],stardust:["#6651ab","#272557","#ffe9a4"]}});function iu(i,t,e,n=!1){let r=i/t,a=.43+nu((1.26-r)/.84,0,1)*.24,l=Math.sin(a),c=Math.cos(a),h=-5.85*l,f=5.96,u=Math.max(8.57,r*5.15,r*(f-h)*.5/(1-Math.min(.31,e/t)))/r,m=Math.max(0,2*u*(1-e/t)-(f-h)),p=nu((m-2)*.65/l,0,24),v=h-p*l,g=Math.min((f+v)*.5,u+v-2*u*Math.min(.31,e/t)),_=n?Math.min(u,Math.max(6.6,3.55/r)):u;return{right:_*r,half:_,pitch:a,depth:p,center:g/c,range:Math.max(0,8.57-_*r)}}function su(i,t,e,n,r){let o=Math.max(t*.42,t-n-r),a=i/o,l=a<.79,c=l||e<=2?2:e<=4||a<1.38?4:6,h=Math.max(1,Math.ceil(e/c)),f=l?2.16:c===6?2.34:3.26,d=l?2.26:3.58,u=l?h>4?.71:.88:c===6?.87:1,m=l?.76:.62,p=(h-1)*d,v=l?-.15:h===3?1.15:1,g=-(v+p*.5+.5)*Math.sin(m)-.38,_=Math.max(4.65,2.52*u*Math.cos(m)-(v-p*.5)*Math.sin(m)),y=Math.min(i/(l?7.2:16.5),o/(_-g));return{cols:c,rows:h,scale:u,stride:d,spacing:f,origin:v,compact:l,angle:m,half:t/(2*y),right:i/(2*y),center:(_+g)*.5+(n-r)/(2*y)}}var nu,kl,Gl,ru=Ai(()=>{nu=(i,t,e)=>Math.max(t,Math.min(e,i)),kl=(i,t)=>(i-76)*.109+1.48+Math.max(0,i-49)*t/66,Gl=(i,t)=>49+(i-kl(49,t))/(.109+t/66)});function Yd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Jd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Tr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sf(){let i=Tr("canvas");return i.style.display="block",i}function Qc(...i){let t="THREE."+i.shift();Fs?Fs("log",t,...i):console.log(t,...i)}function bf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Jt(...i){i=bf(i);let t="THREE."+i.shift();if(Fs)Fs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Xt(...i){i=bf(i);let t="THREE."+i.shift();if(Fs)Fs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Kn(...i){let t=i.join(" ");t in ou||(ou[t]=!0,Jt(...i))}function Tf(i,t,e){return new Promise(function(n,r){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function er(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function $d(i,t){return(i%t+t)%t}function Hl(i,t,e){return(1-e)*i+e*t}function ml(i){return Math.pow(2,Math.floor(Math.log2(i)))}function jc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=jc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Qd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=jc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function jd(){let i={enabled:!0,workingColorSpace:Sr,spaces:{},convert:function(r,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===Se&&(r.r=_i(r.r),r.g=_i(r.g),r.b=_i(r.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Se&&(r.r=Ds(r.r),r.g=Ds(r.g),r.b=Ds(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Si?br:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Sr]:{primaries:t,whitePoint:n,transfer:br,toXYZ:lu,fromXYZ:cu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:lu,fromXYZ:cu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}}),i}function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function ql(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?oa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}function Kl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function rc(i,t,e,n,r){for(let o=0,a=i.length-3;o<=a;o+=3){es.fromArray(i,o);let l=r.x*Math.abs(es.x)+r.y*Math.abs(es.y)+r.z*Math.abs(es.z),c=t.dot(es),h=e.dot(es),f=n.dot(es);if(Math.max(-Math.max(c,h,f),Math.min(c,h,f))>l)return!1}return!0}function gp(i,t,e,n,r,o,a,l){let c;if(t.side===un?c=n.intersectTriangle(a,o,r,!0,l):c=n.intersectTriangle(r,o,a,t.side===zi,l),c===null)return null;Oo.copy(l),Oo.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Oo);return h<e.near||h>e.far?null:{distance:h,point:Oo.clone(),object:i}}function Bo(i,t,e,n,r,o,a,l,c,h){i.getVertexAttribute("position",l,Io),i.getVertexAttribute("position",c,Po),i.getVertexAttribute("position",h,Lo);let f=gp(i,t,e,n,Io,Po,Lo,bu);if(f){let d=new O;Ar.getBarycoord(bu,Io,Po,Lo,d),r&&(i.getVertexAttribute("uv",l,Do),i.getVertexAttribute("uv",c,No),i.getVertexAttribute("uv",h,Uo),f.uv=new pt().addScaledVector(Do,d.x).addScaledVector(No,d.y).addScaledVector(Uo,d.z)),o&&(i.getVertexAttribute("uv1",l,Do),i.getVertexAttribute("uv1",c,No),i.getVertexAttribute("uv1",h,Uo),f.uv1=new pt().addScaledVector(Do,d.x).addScaledVector(No,d.y).addScaledVector(Uo,d.z)),a&&(i.getVertexAttribute("normal",l,yu),i.getVertexAttribute("normal",c,Mu),i.getVertexAttribute("normal",h,Su),f.normal=new O().addScaledVector(yu,d.x).addScaledVector(Mu,d.y).addScaledVector(Su,d.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a:l,b:c,c:h,normal:new O,materialIndex:0};Ar.getNormal(Io,Po,Lo,u.normal),f.face=u,f.barycoord=d}return f}function th(){let i=0,t=0,e=0,n=0;function r(o,a,l,c){i=o,t=l,e=-3*o+3*a-2*l-c,n=2*o-2*a+l+c}return{initCatmullRom:function(o,a,l,c,h){r(a,l,h*(l-o),h*(c-a))},initNonuniformCatmullRom:function(o,a,l,c,h,f,d){let u=(a-o)/h-(l-o)/(h+f)+(l-a)/f,m=(l-a)/f-(c-a)/(f+d)+(c-l)/d;u*=f,m*=f,r(a,l,u,m)},calc:function(o){let a=o*o,l=a*o;return i+t*o+e*a+n*l}}}function Cu(i,t,e,n,r){let o=(n-t)*.5,a=(r-e)*.5,l=i*i,c=i*l;return(2*e-2*n+o+a)*c+(-3*e+3*n-2*o-a)*l+o*i+e}function vp(i,t){let e=1-i;return e*e*t}function yp(i,t){return 2*(1-i)*i*t}function Mp(i,t){return i*i*t}function vr(i,t,e,n){return vp(i,t)+yp(i,e)+Mp(i,n)}function Sp(i,t){let e=1-i;return e*e*e*t}function bp(i,t){let e=1-i;return 3*e*e*i*t}function Tp(i,t){return 3*(1-i)*i*i*t}function wp(i,t){return i*i*i*t}function yr(i,t,e,n,r){return Sp(i,t)+bp(i,e)+Tp(i,n)+wp(i,r)}function Ap(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,o=Ef(i,0,r,e,!0),a=[];if(!o||o.next===o.prev)return a;let l,c,h;if(n&&(o=Pp(i,t,o,e)),i.length>80*e){l=i[0],c=i[1];let f=l,d=c;for(let u=e;u<r;u+=e){let m=i[u],p=i[u+1];m<l&&(l=m),p<c&&(c=p),m>f&&(f=m),p>d&&(d=p)}h=Math.max(f-l,d-c),h=h!==0?32767/h:0}return kr(o,a,e,l,c,h,0),a}function Ef(i,t,e,n,r){let o;if(r===Vp(i,t,e,n)>0)for(let a=t;a<e;a+=n)o=Iu(a/n|0,i[a],i[a+1],o);else for(let a=e-n;a>=t;a-=n)o=Iu(a/n|0,i[a],i[a+1],o);return o&&Xs(o,o.next)&&(Vr(o),o=o.next),o}function os(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Xs(e,e.next)||Ne(e.prev,e,e.next)===0)){if(Vr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function kr(i,t,e,n,r,o,a){if(!i)return;!a&&o&&Fp(i,n,r,o);let l=i;for(;i.prev!==i.next;){let c=i.prev,h=i.next;if(o?Rp(i,n,r,o):Ep(i)){t.push(c.i,i.i,h.i),Vr(i),i=h.next,l=h.next;continue}if(i=h,i===l){a?a===1?(i=Cp(os(i),t),kr(i,t,e,n,r,o,2)):a===2&&Ip(i,t,e,n,r,o):kr(os(i),t,e,n,r,o,1);break}}}function Ep(i){let t=i.prev,e=i,n=i.next;if(Ne(t,e,n)>=0)return!1;let r=t.x,o=e.x,a=n.x,l=t.y,c=e.y,h=n.y,f=Math.min(r,o,a),d=Math.min(l,c,h),u=Math.max(r,o,a),m=Math.max(l,c,h),p=n.next;for(;p!==t;){if(p.x>=f&&p.x<=u&&p.y>=d&&p.y<=m&&xr(r,l,o,c,a,h,p.x,p.y)&&Ne(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Rp(i,t,e,n){let r=i.prev,o=i,a=i.next;if(Ne(r,o,a)>=0)return!1;let l=r.x,c=o.x,h=a.x,f=r.y,d=o.y,u=a.y,m=Math.min(l,c,h),p=Math.min(f,d,u),v=Math.max(l,c,h),g=Math.max(f,d,u),_=vc(m,p,t,e,n),y=vc(v,g,t,e,n),w=i.prevZ,b=i.nextZ;for(;w&&w.z>=_&&b&&b.z<=y;){if(w.x>=m&&w.x<=v&&w.y>=p&&w.y<=g&&w!==r&&w!==a&&xr(l,f,c,d,h,u,w.x,w.y)&&Ne(w.prev,w,w.next)>=0||(w=w.prevZ,b.x>=m&&b.x<=v&&b.y>=p&&b.y<=g&&b!==r&&b!==a&&xr(l,f,c,d,h,u,b.x,b.y)&&Ne(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;w&&w.z>=_;){if(w.x>=m&&w.x<=v&&w.y>=p&&w.y<=g&&w!==r&&w!==a&&xr(l,f,c,d,h,u,w.x,w.y)&&Ne(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;b&&b.z<=y;){if(b.x>=m&&b.x<=v&&b.y>=p&&b.y<=g&&b!==r&&b!==a&&xr(l,f,c,d,h,u,b.x,b.y)&&Ne(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Cp(i,t){let e=i;do{let n=e.prev,r=e.next.next;!Xs(n,r)&&Cf(n,e,e.next,r)&&Gr(n,r)&&Gr(r,n)&&(t.push(n.i,e.i,r.i),Vr(e),Vr(e.next),e=i=r),e=e.next}while(e!==i);return os(e)}function Ip(i,t,e,n,r,o){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&zp(a,l)){let c=If(a,l);a=os(a,a.next),c=os(c,c.next),kr(a,t,e,n,r,o,0),kr(c,t,e,n,r,o,0);return}l=l.next}a=a.next}while(a!==i)}function Pp(i,t,e,n){let r=[];for(let o=0,a=t.length;o<a;o++){let l=t[o]*n,c=o<a-1?t[o+1]*n:i.length,h=Ef(i,l,c,n,!1);h===h.next&&(h.steiner=!0),r.push(Bp(h))}r.sort(Lp);for(let o=0;o<r.length;o++)e=Dp(r[o],e);return e}function Lp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function Dp(i,t){let e=Np(i,t);if(!e)return t;let n=If(e,i);return os(n,n.next),os(e,e.next)}function Np(i,t){let e=t,n=i.x,r=i.y,o=-1/0,a;if(Xs(i,e))return e;do{if(Xs(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let d=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>o&&(o=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let l=a,c=a.x,h=a.y,f=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Rf(r<h?n:o,r,c,h,r<h?o:n,r,e.x,e.y)){let d=Math.abs(r-e.y)/(n-e.x);Gr(e,i)&&(d<f||d===f&&(e.x>a.x||e.x===a.x&&Up(a,e)))&&(a=e,f=d)}e=e.next}while(e!==l);return a}function Up(i,t){return Ne(i.prev,i,t.prev)<0&&Ne(t.next,i,i.next)<0}function Fp(i,t,e,n){let r=i;do r.z===0&&(r.z=vc(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Op(r)}function Op(i){let t,e=1;do{let n=i,r;i=null;let o=null;for(t=0;n;){t++;let a=n,l=0;for(let h=0;h<e&&(l++,a=a.nextZ,!!a);h++);let c=e;for(;l>0||c>0&&a;)l!==0&&(c===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,l--):(r=a,a=a.nextZ,c--),o?o.nextZ=r:i=r,r.prevZ=o,o=r;n=a}o.nextZ=null,e*=2}while(t>1);return i}function vc(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Bp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Rf(i,t,e,n,r,o,a,l){return(r-a)*(t-l)>=(i-a)*(o-l)&&(i-a)*(n-l)>=(e-a)*(t-l)&&(e-a)*(o-l)>=(r-a)*(n-l)}function xr(i,t,e,n,r,o,a,l){return!(i===a&&t===l)&&Rf(i,t,e,n,r,o,a,l)}function zp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!kp(i,t)&&(Gr(i,t)&&Gr(t,i)&&Gp(i,t)&&(Ne(i.prev,i,t.prev)||Ne(i,t.prev,t))||Xs(i,t)&&Ne(i.prev,i,i.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Xs(i,t){return i.x===t.x&&i.y===t.y}function Cf(i,t,e,n){let r=Vo(Ne(i,t,e)),o=Vo(Ne(i,t,n)),a=Vo(Ne(e,n,i)),l=Vo(Ne(e,n,t));return!!(r!==o&&a!==l||r===0&&Go(i,e,t)||o===0&&Go(i,n,t)||a===0&&Go(e,i,n)||l===0&&Go(e,t,n))}function Go(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Vo(i){return i>0?1:i<0?-1:0}function kp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Cf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Gr(i,t){return Ne(i.prev,i,i.next)<0?Ne(i,t,i.next)>=0&&Ne(i,i.prev,t)>=0:Ne(i,t,i.prev)<0||Ne(i,i.next,t)<0}function Gp(i,t){let e=i,n=!1,r=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&r<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function If(i,t){let e=yc(i.i,i.x,i.y),n=yc(t.i,t.x,t.y),r=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function Iu(i,t,e,n){let r=yc(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Vr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Vp(i,t,e,n){let r=0;for(let o=t,a=e-n;o<e;o+=n)r+=(i[a]-i[o])*(i[o+1]+i[a+1]),a=o;return r}function Pu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Lu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function Wp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function Xp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let r=i[e];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t}function gs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];if(Du(r))r.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(Du(r[0])){let o=[];for(let a=0,l=r.length;a<l;a++)o[a]=r[a].clone();t[e][n]=o}else t[e][n]=r.slice();else t[e][n]=r}}return t}function en(i){let t={};for(let e=0;e<i.length;e++){let n=gs(i[e]);for(let r in n)t[r]=n[r]}return t}function Du(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function qp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function eh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}function Is(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ho(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Lf(i,t,e,n,r){let o=1-i;return o*o*o*t+3*o*o*i*e+3*o*i*i*n+i*i*i*r}function Jp(i,t,e,n,r){let o=1-i;return 3*o*o*(e-t)+6*o*i*(n-e)+3*i*i*(r-n)}function $p(i,t,e,n,r){let o=(i-t)/(r-t);for(let a=0;a<8;a++){let l=Lf(o,t,e,n,r)-i;if(Math.abs(l)<1e-10)break;let c=Jp(o,t,e,n,r);if(Math.abs(c)<1e-10)break;o=Math.max(0,Math.min(1,o-l/c))}return o}function Nu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Uu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function Gu(i,t){return i.distance-t.distance}function wc(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){let o=i.children;for(let a=0,l=o.length;a<l;a++)wc(o[a],t,e,!0)}}function sh(i,t,e,n){let r=rm(n);switch(e){case qc:return i*t;case Na:return i*t/r.components*r.byteLength;case Ua:return i*t/r.components*r.byteLength;case Gi:return i*t*2/r.components*r.byteLength;case Fa:return i*t*2/r.components*r.byteLength;case Yc:return i*t*3/r.components*r.byteLength;case Vn:return i*t*4/r.components*r.byteLength;case Oa:return i*t*4/r.components*r.byteLength;case Qr:case jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case to:case eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case za:case Ga:return Math.max(i,16)*Math.max(t,8)/4;case Ba:case ka:return Math.max(i,8)*Math.max(t,8)/2;case Va:case Ha:case Xa:case qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wa:case no:case Ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case $a:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ja:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case nl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ll:case cl:case hl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ul:case fl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case io:case dl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rm(i){switch(i){case xn:case Vc:return{byteLength:1,components:1};case tr:case Hc:case Gn:return{byteLength:2,components:1};case La:case Da:return{byteLength:2,components:4};case kn:case Pa:case fn:return{byteLength:4,components:1};case Wc:case Xc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Vu,Ec,Hu,us,Wu,Qs,zi,un,In,fs,js,Jr,Rc,Cc,Xu,ds,qu,Yu,Zu,Ju,$u,Ku,Qu,ju,Ic,Pc,tf,ef,nf,sf,rf,of,af,lf,cf,Jo,$o,Ko,Ns,Qo,jo,ta,ea,Lc,hf,uf,ri,Dc,Nc,Uc,Fc,Oc,Bc,zc,kc,Mi,ki,$r,Kr,na,$n,ia,Ue,Ia,Gc,ln,ff,ps,xn,Vc,Hc,tr,Pa,kn,fn,Gn,La,Da,ms,Wc,Xc,qc,Yc,Vn,jn,oi,Na,Ua,Gi,Fa,Oa,Qr,jr,to,eo,Ba,za,ka,Ga,Va,Ha,Wa,Xa,qa,no,Ya,Za,Ja,$a,Ka,Qa,ja,tl,el,nl,il,sl,rl,ol,al,ll,cl,hl,ul,fl,io,dl,Mr,sa,Yo,mc,gc,_c,xc,df,pl,pf,Si,Ze,Sr,br,Se,Zo,mf,gf,_f,xf,Zc,vf,yf,Jc,$c,Mf,Kc,Cn,Us,Zd,ou,Fs,wf,ti,Qe,Vl,ra,pt,ei,O,Wl,au,te,Xl,lu,cu,me,vs,oa,tp,Os,ep,Yl,cn,Re,aa,hn,wr,la,ye,ys,Un,np,ip,Ei,vo,Sn,hu,uu,xi,Bs,sp,fu,Ms,ui,yo,fr,rp,op,du,pu,mu,gu,ap,Ss,Zl,Jl,$l,gn,gi,lp,zs,Af,Fn,ji,se,je,ss,On,fi,Ql,di,bs,Ts,_u,jl,tc,ec,nc,ic,sc,Ar,ni,pi,Bn,Mo,ws,As,Es,Ri,Ci,ts,dr,So,bo,es,cp,Ge,To,hp,an,ks,Gs,ge,up,pr,oc,Pi,fp,Rn,ac,Rs,bn,mr,Zn,wo,Ao,Ye,lc,dp,pp,Tn,mp,Li,mi,cc,Eo,Ro,Er,Di,xu,ns,Co,vu,Io,Po,Lo,yu,Mu,Su,Do,No,Uo,hc,Fo,bu,Oo,_n,Rr,Vs,Cs,Tu,zo,wu,_p,gr,_r,Cr,is,xp,ko,Ni,Au,ca,Ir,Hs,vi,Pr,Lr,ii,Dr,ha,wn,Ws,ua,Eu,Ru,uc,fc,dc,rs,Nr,fa,Ur,da,Fr,Or,Br,pa,ma,zr,zn,Mc,Qn,qs,Hp,Ys,as,Hr,ls,cs,tn,Zs,Pf,Yp,Zp,si,ga,hs,_a,xa,Ui,va,ya,Ma,Sa,An,Fi,ba,Ta,wa,Wr,Oi,Aa,Ea,Df,Ra,Js,$s,pc,Fu,Ou,Xr,Wo,Xo,Jn,qr,Ii,Bu,zu,mn,Sc,Yr,yi,bc,Bi,Ps,Ls,Ks,Ca,nh,Kp,ih,Qp,jp,tm,em,nm,im,sm,qo,Tc,Le,Lv,ku,Zr,Ac,rh=Ai(()=>{Vu=0,Ec=1,Hu=2,us=1,Wu=2,Qs=3,zi=0,un=1,In=2,fs=0,js=1,Jr=2,Rc=3,Cc=4,Xu=5,ds=100,qu=101,Yu=102,Zu=103,Ju=104,$u=200,Ku=201,Qu=202,ju=203,Ic=204,Pc=205,tf=206,ef=207,nf=208,sf=209,rf=210,of=211,af=212,lf=213,cf=214,Jo=0,$o=1,Ko=2,Ns=3,Qo=4,jo=5,ta=6,ea=7,Lc=0,hf=1,uf=2,ri=0,Dc=1,Nc=2,Uc=3,Fc=4,Oc=5,Bc=6,zc=7,kc=300,Mi=301,ki=302,$r=303,Kr=304,na=1e3,$n=1001,ia=1002,Ue=1003,Ia=1004,Gc=1005,ln=1006,ff=1007,ps=1008,xn=1009,Vc=1010,Hc=1011,tr=1012,Pa=1013,kn=1014,fn=1015,Gn=1016,La=1017,Da=1018,ms=1020,Wc=35902,Xc=35899,qc=1021,Yc=1022,Vn=1023,jn=1026,oi=1027,Na=1028,Ua=1029,Gi=1030,Fa=1031,Oa=1033,Qr=33776,jr=33777,to=33778,eo=33779,Ba=35840,za=35841,ka=35842,Ga=35843,Va=36196,Ha=37492,Wa=37496,Xa=37488,qa=37489,no=37490,Ya=37491,Za=37808,Ja=37809,$a=37810,Ka=37811,Qa=37812,ja=37813,tl=37814,el=37815,nl=37816,il=37817,sl=37818,rl=37819,ol=37820,al=37821,ll=36492,cl=36494,hl=36495,ul=36283,fl=36284,io=36285,dl=36286,Mr=2300,sa=2301,Yo=2302,mc=2303,gc=2400,_c=2401,xc=2402,df=3200,pl=0,pf=1,Si="",Ze="srgb",Sr="srgb-linear",br="linear",Se="srgb",Zo=7680,mf=519,gf=512,_f=513,xf=514,Zc=515,vf=516,yf=517,Jc=518,$c=519,Mf=35044,Kc="300 es",Cn=2e3,Us=2001;Zd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Zd.Float16Array=Float16Array);ou={},Fs=null;wf={[Jo]:Jo,[Ko]:ta,[Qo]:Qo,[Ns]:jo,[$o]:$o,[ta]:Ko,[ea]:ea,[jo]:Ns},ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let o=r.indexOf(e);o!==-1&&r.splice(o,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let o=0,a=r.length;o<a;o++)r[o].call(this,t);t.target=null}}},Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vl=Math.PI/180,ra=180/Math.PI;pt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),o=this.x-t.x,a=this.y-t.y;return this.x=o*n-a*r+t.x,this.y=o*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ei=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,o,a,l){let c=n[r+0],h=n[r+1],f=n[r+2],d=n[r+3],u=o[a+0],m=o[a+1],p=o[a+2],v=o[a+3];if(d!==v||c!==u||h!==m||f!==p){let g=c*u+h*m+f*p+d*v;g<0&&(u=-u,m=-m,p=-p,v=-v,g=-g);let _=1-l;if(g<.9995){let y=Math.acos(g),w=Math.sin(y);_=Math.sin(_*y)/w,l=Math.sin(l*y)/w,c=c*_+u*l,h=h*_+m*l,f=f*_+p*l,d=d*_+v*l}else{c=c*_+u*l,h=h*_+m*l,f=f*_+p*l,d=d*_+v*l;let y=1/Math.sqrt(c*c+h*h+f*f+d*d);c*=y,h*=y,f*=y,d*=y}}t[e]=c,t[e+1]=h,t[e+2]=f,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,r,o,a){let l=n[r],c=n[r+1],h=n[r+2],f=n[r+3],d=o[a],u=o[a+1],m=o[a+2],p=o[a+3];return t[e]=l*p+f*d+c*m-h*u,t[e+1]=c*p+f*u+h*d-l*m,t[e+2]=h*p+f*m+l*u-c*d,t[e+3]=f*p-l*d-c*u-h*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,o=t._z,a=t._order,l=Math.cos,c=Math.sin,h=l(n/2),f=l(r/2),d=l(o/2),u=c(n/2),m=c(r/2),p=c(o/2);switch(a){case"XYZ":this._x=u*f*d+h*m*p,this._y=h*m*d-u*f*p,this._z=h*f*p+u*m*d,this._w=h*f*d-u*m*p;break;case"YXZ":this._x=u*f*d+h*m*p,this._y=h*m*d-u*f*p,this._z=h*f*p-u*m*d,this._w=h*f*d+u*m*p;break;case"ZXY":this._x=u*f*d-h*m*p,this._y=h*m*d+u*f*p,this._z=h*f*p+u*m*d,this._w=h*f*d-u*m*p;break;case"ZYX":this._x=u*f*d-h*m*p,this._y=h*m*d+u*f*p,this._z=h*f*p-u*m*d,this._w=h*f*d+u*m*p;break;case"YZX":this._x=u*f*d+h*m*p,this._y=h*m*d+u*f*p,this._z=h*f*p-u*m*d,this._w=h*f*d-u*m*p;break;case"XZY":this._x=u*f*d-h*m*p,this._y=h*m*d-u*f*p,this._z=h*f*p+u*m*d,this._w=h*f*d+u*m*p;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],o=e[8],a=e[1],l=e[5],c=e[9],h=e[2],f=e[6],d=e[10],u=n+l+d;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(f-c)*m,this._y=(o-h)*m,this._z=(a-r)*m}else if(n>l&&n>d){let m=2*Math.sqrt(1+n-l-d);this._w=(f-c)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(o+h)/m}else if(l>d){let m=2*Math.sqrt(1+l-n-d);this._w=(o-h)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(c+f)/m}else{let m=2*Math.sqrt(1+d-n-l);this._w=(a-r)/m,this._x=(o+h)/m,this._y=(c+f)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,o=t._z,a=t._w,l=e._x,c=e._y,h=e._z,f=e._w;return this._x=n*f+a*l+r*h-o*c,this._y=r*f+a*c+o*l-n*h,this._z=o*f+a*h+n*c-r*l,this._w=a*f-n*l-r*c-o*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,o=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,r=-r,o=-o,a=-a,l=-l);let c=1-e;if(l<.9995){let h=Math.acos(l),f=Math.sin(h);c=Math.sin(c*h)/f,e=Math.sin(e*h)/f,this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+o*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+o*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(au.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(au.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*r,this.y=o[1]*e+o[4]*n+o[7]*r,this.z=o[2]*e+o[5]*n+o[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,o=t.elements,a=1/(o[3]*e+o[7]*n+o[11]*r+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*r+o[12])*a,this.y=(o[1]*e+o[5]*n+o[9]*r+o[13])*a,this.z=(o[2]*e+o[6]*n+o[10]*r+o[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,o=t.x,a=t.y,l=t.z,c=t.w,h=2*(a*r-l*n),f=2*(l*e-o*r),d=2*(o*n-a*e);return this.x=e+c*h+a*d-l*f,this.y=n+c*f+l*h-o*d,this.z=r+c*d+o*f-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r,this.y=o[1]*e+o[5]*n+o[9]*r,this.z=o[2]*e+o[6]*n+o[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,o=t.z,a=e.x,l=e.y,c=e.z;return this.x=r*c-o*l,this.y=o*a-n*c,this.z=n*l-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wl.copy(this).projectOnVector(t),this.sub(Wl)}reflect(t){return this.sub(Wl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wl=new O,au=new ei,te=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,r,o,a,l,c,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,o,a,l,c,h)}set(t,e,n,r,o,a,l,c,h){let f=this.elements;return f[0]=t,f[1]=r,f[2]=l,f[3]=e,f[4]=o,f[5]=c,f[6]=n,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,o=this.elements,a=n[0],l=n[3],c=n[6],h=n[1],f=n[4],d=n[7],u=n[2],m=n[5],p=n[8],v=r[0],g=r[3],_=r[6],y=r[1],w=r[4],b=r[7],C=r[2],A=r[5],x=r[8];return o[0]=a*v+l*y+c*C,o[3]=a*g+l*w+c*A,o[6]=a*_+l*b+c*x,o[1]=h*v+f*y+d*C,o[4]=h*g+f*w+d*A,o[7]=h*_+f*b+d*x,o[2]=u*v+m*y+p*C,o[5]=u*g+m*w+p*A,o[8]=u*_+m*b+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],o=t[3],a=t[4],l=t[5],c=t[6],h=t[7],f=t[8];return e*a*f-e*l*h-n*o*f+n*l*c+r*o*h-r*a*c}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],o=t[3],a=t[4],l=t[5],c=t[6],h=t[7],f=t[8],d=f*a-l*h,u=l*c-f*o,m=h*o-a*c,p=e*d+n*u+r*m;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=d*v,t[1]=(r*h-f*n)*v,t[2]=(l*n-r*a)*v,t[3]=u*v,t[4]=(f*e-r*c)*v,t[5]=(r*o-l*e)*v,t[6]=m*v,t[7]=(n*c-h*e)*v,t[8]=(a*e-n*o)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,o,a,l){let c=Math.cos(o),h=Math.sin(o);return this.set(n*c,n*h,-n*(c*a+h*l)+a+t,-r*h,r*c,-r*(-h*a+c*l)+l+e,0,0,1),this}scale(t,e){return Kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xl.makeScale(t,e)),this}rotate(t){return Kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xl.makeRotation(-t)),this}translate(t,e){return Kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Xl=new te,lu=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cu=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);me=jd();oa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{vs===void 0&&(vs=Tr("canvas")),vs.width=t.width,vs.height=t.height;let r=vs.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=vs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Tr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),o=r.data;for(let a=0;a<o.length;a++)o[a]=_i(o[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_i(e[n]/255)*255):e[n]=_i(e[n]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},tp=0,Os=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=er(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let a=0,l=r.length;a<l;a++)r[a].isDataTexture?o.push(ql(r[a].image)):o.push(ql(r[a]))}else o=ql(r);n.url=o}return e||(t.images[this.uuid]=n),n}};ep=0,Yl=new O,cn=class i extends ti{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=$n,r=$n,o=ln,a=ps,l=Vn,c=xn,h=i.DEFAULT_ANISOTROPY,f=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=er(),this.name="",this.source=new Os(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=o,this.minFilter=a,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=c,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yl).x}get height(){return this.source.getSize(Yl).y}get depth(){return this.source.getSize(Yl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case na:t.x=t.x-Math.floor(t.x);break;case $n:t.x=t.x<0?0:1;break;case ia:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case na:t.y=t.y-Math.floor(t.y);break;case $n:t.y=t.y<0?0:1;break;case ia:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=kc;cn.DEFAULT_ANISOTROPY=1;Re=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,o=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*o,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*o,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*o,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=fe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,r,o,c=t.elements,h=c[0],f=c[4],d=c[8],u=c[1],m=c[5],p=c[9],v=c[2],g=c[6],_=c[10];if(Math.abs(f-u)<.01&&Math.abs(d-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(d+v)<.1&&Math.abs(p+g)<.1&&Math.abs(h+m+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(h+1)/2,b=(m+1)/2,C=(_+1)/2,A=(f+u)/4,x=(d+v)/4,M=(p+g)/4;return w>b&&w>C?w<.01?(n=0,r=.707106781,o=.707106781):(n=Math.sqrt(w),r=A/n,o=x/n):b>C?b<.01?(n=.707106781,r=0,o=.707106781):(r=Math.sqrt(b),n=A/r,o=M/r):C<.01?(n=.707106781,r=.707106781,o=0):(o=Math.sqrt(C),n=x/o,r=M/o),this.set(n,r,o,e),this}let y=Math.sqrt((g-p)*(g-p)+(d-v)*(d-v)+(u-f)*(u-f));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(d-v)/y,this.z=(u-f)/y,this.w=Math.acos((h+m+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},aa=class extends ti{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e),this.textures=[];let r=n.count;for(let o=0;o<r;o++)this.textures[o]=new cn({width:t,height:e,depth:n.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let o=0,a=this.textures.length;o<a;o++){let l=this.textures[o],c=l.images?l.images[0]:l.image;c.width=t,c.height=e,c.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=t,r.image.height=e,r.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Os(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends aa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},wr=class extends cn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},la=class extends cn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},ye=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,r,o,a,l,c,h,f,d,u,m,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,o,a,l,c,h,f,d,u,m,p,v,g)}set(t,e,n,r,o,a,l,c,h,f,d,u,m,p,v,g){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=r,_[1]=o,_[5]=a,_[9]=l,_[13]=c,_[2]=h,_[6]=f,_[10]=d,_[14]=u,_[3]=m,_[7]=p,_[11]=v,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,r=1/ys.setFromMatrixColumn(t,0).length(),o=1/ys.setFromMatrixColumn(t,1).length(),a=1/ys.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,o=t.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(r),h=Math.sin(r),f=Math.cos(o),d=Math.sin(o);if(t.order==="XYZ"){let u=a*f,m=a*d,p=l*f,v=l*d;e[0]=c*f,e[4]=-c*d,e[8]=h,e[1]=m+p*h,e[5]=u-v*h,e[9]=-l*c,e[2]=v-u*h,e[6]=p+m*h,e[10]=a*c}else if(t.order==="YXZ"){let u=c*f,m=c*d,p=h*f,v=h*d;e[0]=u+v*l,e[4]=p*l-m,e[8]=a*h,e[1]=a*d,e[5]=a*f,e[9]=-l,e[2]=m*l-p,e[6]=v+u*l,e[10]=a*c}else if(t.order==="ZXY"){let u=c*f,m=c*d,p=h*f,v=h*d;e[0]=u-v*l,e[4]=-a*d,e[8]=p+m*l,e[1]=m+p*l,e[5]=a*f,e[9]=v-u*l,e[2]=-a*h,e[6]=l,e[10]=a*c}else if(t.order==="ZYX"){let u=a*f,m=a*d,p=l*f,v=l*d;e[0]=c*f,e[4]=p*h-m,e[8]=u*h+v,e[1]=c*d,e[5]=v*h+u,e[9]=m*h-p,e[2]=-h,e[6]=l*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,m=a*h,p=l*c,v=l*h;e[0]=c*f,e[4]=v-u*d,e[8]=p*d+m,e[1]=d,e[5]=a*f,e[9]=-l*f,e[2]=-h*f,e[6]=m*d+p,e[10]=u-v*d}else if(t.order==="XZY"){let u=a*c,m=a*h,p=l*c,v=l*h;e[0]=c*f,e[4]=-d,e[8]=h*f,e[1]=u*d+v,e[5]=a*f,e[9]=m*d-p,e[2]=p*d-m,e[6]=l*f,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(np,t,ip)}lookAt(t,e,n){let r=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Ei.crossVectors(n,Sn),Ei.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Ei.crossVectors(n,Sn)),Ei.normalize(),vo.crossVectors(Sn,Ei),r[0]=Ei.x,r[4]=vo.x,r[8]=Sn.x,r[1]=Ei.y,r[5]=vo.y,r[9]=Sn.y,r[2]=Ei.z,r[6]=vo.z,r[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,o=this.elements,a=n[0],l=n[4],c=n[8],h=n[12],f=n[1],d=n[5],u=n[9],m=n[13],p=n[2],v=n[6],g=n[10],_=n[14],y=n[3],w=n[7],b=n[11],C=n[15],A=r[0],x=r[4],M=r[8],I=r[12],E=r[1],P=r[5],z=r[9],F=r[13],N=r[2],U=r[6],k=r[10],G=r[14],K=r[3],q=r[7],j=r[11],ft=r[15];return o[0]=a*A+l*E+c*N+h*K,o[4]=a*x+l*P+c*U+h*q,o[8]=a*M+l*z+c*k+h*j,o[12]=a*I+l*F+c*G+h*ft,o[1]=f*A+d*E+u*N+m*K,o[5]=f*x+d*P+u*U+m*q,o[9]=f*M+d*z+u*k+m*j,o[13]=f*I+d*F+u*G+m*ft,o[2]=p*A+v*E+g*N+_*K,o[6]=p*x+v*P+g*U+_*q,o[10]=p*M+v*z+g*k+_*j,o[14]=p*I+v*F+g*G+_*ft,o[3]=y*A+w*E+b*N+C*K,o[7]=y*x+w*P+b*U+C*q,o[11]=y*M+w*z+b*k+C*j,o[15]=y*I+w*F+b*G+C*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],o=t[12],a=t[1],l=t[5],c=t[9],h=t[13],f=t[2],d=t[6],u=t[10],m=t[14],p=t[3],v=t[7],g=t[11],_=t[15],y=c*m-h*u,w=l*m-h*d,b=l*u-c*d,C=a*m-h*f,A=a*u-c*f,x=a*d-l*f;return e*(v*y-g*w+_*b)-n*(p*y-g*C+_*A)+r*(p*w-v*C+_*x)-o*(p*b-v*A+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10];return e*(a*f-l*h)-n*(o*f-l*c)+r*(o*h-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],o=t[3],a=t[4],l=t[5],c=t[6],h=t[7],f=t[8],d=t[9],u=t[10],m=t[11],p=t[12],v=t[13],g=t[14],_=t[15],y=e*l-n*a,w=e*c-r*a,b=e*h-o*a,C=n*c-r*l,A=n*h-o*l,x=r*h-o*c,M=f*v-d*p,I=f*g-u*p,E=f*_-m*p,P=d*g-u*v,z=d*_-m*v,F=u*_-m*g,N=y*F-w*z+b*P+C*E-A*I+x*M;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/N;return t[0]=(l*F-c*z+h*P)*U,t[1]=(r*z-n*F-o*P)*U,t[2]=(v*x-g*A+_*C)*U,t[3]=(u*A-d*x-m*C)*U,t[4]=(c*E-a*F-h*I)*U,t[5]=(e*F-r*E+o*I)*U,t[6]=(g*b-p*x-_*w)*U,t[7]=(f*x-u*b+m*w)*U,t[8]=(a*z-l*E+h*M)*U,t[9]=(n*E-e*z-o*M)*U,t[10]=(p*A-v*b+_*y)*U,t[11]=(d*b-f*A-m*y)*U,t[12]=(l*I-a*P-c*M)*U,t[13]=(e*P-n*I+r*M)*U,t[14]=(v*w-p*C-g*y)*U,t[15]=(f*C-d*w+u*y)*U,this}scale(t){let e=this.elements,n=t.x,r=t.y,o=t.z;return e[0]*=n,e[4]*=r,e[8]*=o,e[1]*=n,e[5]*=r,e[9]*=o,e[2]*=n,e[6]*=r,e[10]*=o,e[3]*=n,e[7]*=r,e[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),o=1-n,a=t.x,l=t.y,c=t.z,h=o*a,f=o*l;return this.set(h*a+n,h*l-r*c,h*c+r*l,0,h*l+r*c,f*l+n,f*c-r*a,0,h*c-r*l,f*c+r*a,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,o,a){return this.set(1,n,o,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,o=e._x,a=e._y,l=e._z,c=e._w,h=o+o,f=a+a,d=l+l,u=o*h,m=o*f,p=o*d,v=a*f,g=a*d,_=l*d,y=c*h,w=c*f,b=c*d,C=n.x,A=n.y,x=n.z;return r[0]=(1-(v+_))*C,r[1]=(m+b)*C,r[2]=(p-w)*C,r[3]=0,r[4]=(m-b)*A,r[5]=(1-(u+_))*A,r[6]=(g+y)*A,r[7]=0,r[8]=(p+w)*x,r[9]=(g-y)*x,r[10]=(1-(u+v))*x,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let o=this.determinantAffine();if(o===0)return n.set(1,1,1),e.identity(),this;let a=ys.set(r[0],r[1],r[2]).length(),l=ys.set(r[4],r[5],r[6]).length(),c=ys.set(r[8],r[9],r[10]).length();o<0&&(a=-a),Un.copy(this);let h=1/a,f=1/l,d=1/c;return Un.elements[0]*=h,Un.elements[1]*=h,Un.elements[2]*=h,Un.elements[4]*=f,Un.elements[5]*=f,Un.elements[6]*=f,Un.elements[8]*=d,Un.elements[9]*=d,Un.elements[10]*=d,e.setFromRotationMatrix(Un),n.x=a,n.y=l,n.z=c,this}makePerspective(t,e,n,r,o,a,l=Cn,c=!1){let h=this.elements,f=2*o/(e-t),d=2*o/(n-r),u=(e+t)/(e-t),m=(n+r)/(n-r),p,v;if(c)p=o/(a-o),v=a*o/(a-o);else if(l===Cn)p=-(a+o)/(a-o),v=-2*a*o/(a-o);else if(l===Us)p=-a/(a-o),v=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=f,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=d,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,r,o,a,l=Cn,c=!1){let h=this.elements,f=2/(e-t),d=2/(n-r),u=-(e+t)/(e-t),m=-(n+r)/(n-r),p,v;if(c)p=1/(a-o),v=a/(a-o);else if(l===Cn)p=-2/(a-o),v=-(a+o)/(a-o);else if(l===Us)p=-1/(a-o),v=-o/(a-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=f,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=d,h[9]=0,h[13]=m,h[2]=0,h[6]=0,h[10]=p,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ys=new O,Un=new ye,np=new O(0,0,0),ip=new O(1,1,1),Ei=new O,vo=new O,Sn=new O,hu=new ye,uu=new ei,xi=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,o=r[0],a=r[4],l=r[8],c=r[1],h=r[5],f=r[9],d=r[2],u=r[6],m=r[10];switch(e){case"XYZ":this._y=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,m),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-fe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(fe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(l,o)):(this._x=Math.atan2(-f,m),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return hu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uu.setFromEuler(this),this.setFromQuaternion(uu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";Bs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},sp=0,fu=new O,Ms=new ei,ui=new ye,yo=new O,fr=new O,rp=new O,op=new ei,du=new O(1,0,0),pu=new O(0,1,0),mu=new O(0,0,1),gu={type:"added"},ap={type:"removed"},Ss={type:"childadded",child:null},Zl={type:"childremoved",child:null},Jl=!0,$l=!0,gn=class i extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new xi,n=new ei,r=new O(1,1,1);function o(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ye},normalMatrix:{value:new te}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=Jl,this.matrixWorldAutoUpdate=$l,this.matrixWorldNeedsUpdate=!1,this.layers=new Bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.premultiply(Ms),this}rotateX(t){return this.rotateOnAxis(du,t)}rotateY(t){return this.rotateOnAxis(pu,t)}rotateZ(t){return this.rotateOnAxis(mu,t)}translateOnAxis(t,e){return fu.copy(t).applyQuaternion(this.quaternion),this.position.add(fu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(du,t)}translateY(t){return this.translateOnAxis(pu,t)}translateZ(t){return this.translateOnAxis(mu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?yo.copy(t):yo.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(fr,yo,this.up):ui.lookAt(yo,fr,this.up),this.quaternion.setFromRotationMatrix(ui),r&&(ui.extractRotation(r.matrixWorld),Ms.setFromRotationMatrix(ui),this.quaternion.premultiply(Ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gu),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ap),Zl.child=t,this.dispatchEvent(Zl),Zl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gu),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,t,rp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,op,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*n-o[8]*r,o[13]+=n-o[1]*e-o[5]*n-o[9]*r,o[14]+=r-o[2]*e-o[6]*n-o[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let o=this.children;for(let a=0,l=o.length;a<l;a++)o[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let h=0,f=c.length;h<f;h++){let d=c[h];o(t.shapes,d)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,h=this.material.length;c<h;c++)l.push(o(t.materials,this.material[c]));r.material=l}else r.material=o(t.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];r.animations.push(o(t.animations,c))}}if(e){let l=a(t.geometries),c=a(t.materials),h=a(t.textures),f=a(t.images),d=a(t.shapes),u=a(t.skeletons),m=a(t.animations),p=a(t.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),p.length>0&&(n.nodes=p)}return n.object=r,n;function a(l){let c=[];for(let h in l){let f=l[h];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$l}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$l=t}};gn.DEFAULT_UP=new O(0,1,0);gi=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},lp={type:"move"},zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,o=null,a=null,l=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),_=this._getHandJoint(h,v);g!==null&&(_.matrix.fromArray(g.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=g.radius),_.visible=g!==null}let f=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],u=f.position.distanceTo(d.position),m=.02,p=.005;h.inputState.pinching&&u>m+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&u<=m-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&o!==null&&(r=o),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(lp)))}return l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new gi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},ji={h:0,s:0,l:0};se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=me.workingColorSpace){if(t=$d(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let o=n<=.5?n*(1+e):n+e-n*e,a=2*n-o;this.r=Kl(a,o,t+1/3),this.g=Kl(a,o,t),this.b=Kl(a,o,t-1/3)}return me.colorSpaceToWorking(this,r),this}setStyle(t,e=Ze){function n(o){o!==void 0&&parseFloat(o)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,a=r[1],l=r[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,e);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=r[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(o,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ze){let n=Af[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return me.workingToColorSpace(je.copy(this),t),Math.round(fe(je.r*255,0,255))*65536+Math.round(fe(je.g*255,0,255))*256+Math.round(fe(je.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(je.copy(this),e);let n=je.r,r=je.g,o=je.b,a=Math.max(n,r,o),l=Math.min(n,r,o),c,h,f=(l+a)/2;if(l===a)c=0,h=0;else{let d=a-l;switch(h=f<=.5?d/(a+l):d/(2-a-l),a){case n:c=(r-o)/d+(r<o?6:0);break;case r:c=(o-n)/d+2;break;case o:c=(n-r)/d+4;break}c/=6}return t.h=c,t.s=h,t.l=f,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=Ze){me.workingToColorSpace(je.copy(this),t);let e=je.r,n=je.g,r=je.b;return t!==Ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Fn),this.setHSL(Fn.h+t,Fn.s+e,Fn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Fn),t.getHSL(ji),Fn.s===0&&(Fn.h=ji.h),ji.s===0&&(ji.h=Fn.h);let n=Hl(Fn.h,ji.h,e),r=Hl(Fn.s,ji.s,e),o=Hl(Fn.l,ji.l,e);return this.setHSL(n,r,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*r,this.g=o[1]*e+o[4]*n+o[7]*r,this.b=o[2]*e+o[5]*n+o[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new se;se.NAMES=Af;ss=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},On=new O,fi=new O,Ql=new O,di=new O,bs=new O,Ts=new O,_u=new O,jl=new O,tc=new O,ec=new O,nc=new Re,ic=new Re,sc=new Re,Ar=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),On.subVectors(t,e),r.cross(On);let o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(t,e,n,r,o){On.subVectors(r,e),fi.subVectors(n,e),Ql.subVectors(t,e);let a=On.dot(On),l=On.dot(fi),c=On.dot(Ql),h=fi.dot(fi),f=fi.dot(Ql),d=a*h-l*l;if(d===0)return o.set(0,0,0),null;let u=1/d,m=(h*c-l*f)*u,p=(a*f-l*c)*u;return o.set(1-m-p,p,m)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(t,e,n,r,o,a,l,c){return this.getBarycoord(t,e,n,r,di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,di.x),c.addScaledVector(a,di.y),c.addScaledVector(l,di.z),c)}static getInterpolatedAttribute(t,e,n,r,o,a){return nc.setScalar(0),ic.setScalar(0),sc.setScalar(0),nc.fromBufferAttribute(t,e),ic.fromBufferAttribute(t,n),sc.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(nc,o.x),a.addScaledVector(ic,o.y),a.addScaledVector(sc,o.z),a}static isFrontFacing(t,e,n,r){return On.subVectors(n,e),fi.subVectors(t,e),On.cross(fi).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return On.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),On.cross(fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,o){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,o)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,o=this.c,a,l;bs.subVectors(r,n),Ts.subVectors(o,n),jl.subVectors(t,n);let c=bs.dot(jl),h=Ts.dot(jl);if(c<=0&&h<=0)return e.copy(n);tc.subVectors(t,r);let f=bs.dot(tc),d=Ts.dot(tc);if(f>=0&&d<=f)return e.copy(r);let u=c*d-f*h;if(u<=0&&c>=0&&f<=0&&c-f>0)return a=c/(c-f),e.copy(n).addScaledVector(bs,a);ec.subVectors(t,o);let m=bs.dot(ec),p=Ts.dot(ec);if(p>=0&&m<=p)return e.copy(o);let v=m*h-c*p;if(v<=0&&h>=0&&p<=0)return l=h/(h-p),e.copy(n).addScaledVector(Ts,l);let g=f*p-m*d;if(g<=0&&d-f>=0&&m-p>=0)return _u.subVectors(o,r),l=(d-f)/(d-f+(m-p)),e.copy(r).addScaledVector(_u,l);let _=1/(g+v+u);return a=v*_,l=u*_,e.copy(n).addScaledVector(bs,a).addScaledVector(Ts,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ni=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=o.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Bn):Bn.fromBufferAttribute(o,a),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mo.copy(n.boundingBox)),Mo.applyMatrix4(t.matrixWorld),this.union(Mo)}let r=t.children;for(let o=0,a=r.length;o<a;o++)this.expandByObject(r[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(dr),So.subVectors(this.max,dr),ws.subVectors(t.a,dr),As.subVectors(t.b,dr),Es.subVectors(t.c,dr),!rc(cp,ws,As,Es,So)))return!1;Ri.subVectors(As,ws),Ci.subVectors(Es,As),ts.subVectors(ws,Es);let e=[0,-Ri.z,Ri.y,0,-Ci.z,Ci.y,0,-ts.z,ts.y,Ri.z,0,-Ri.x,Ci.z,0,-Ci.x,ts.z,0,-ts.x,-Ri.y,Ri.x,0,-Ci.y,Ci.x,0,-ts.y,ts.x,0];return rc(e,ws,As,Es,So)?(bo.crossVectors(Ri,Ci),e=[bo.x,bo.y,bo.z],rc(e,ws,As,Es,So)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},pi=[new O,new O,new O,new O,new O,new O,new O,new O],Bn=new O,Mo=new ni,ws=new O,As=new O,Es=new O,Ri=new O,Ci=new O,ts=new O,dr=new O,So=new O,bo=new O,es=new O,cp=[1,0,0,0,1,0,0,0,1];Ge=new O,To=new pt,hp=0,an=class extends ti{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Mf,this.updateRanges=[],this.gpuType=fn,this.version=0,this._normalizationScale=t!==void 0?jc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)To.fromBufferAttribute(this,e),To.applyMatrix3(t),this.setXY(e,To.x,To.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,o){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),o=this._normalize(o)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Kd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Qd(t,this.array)}},ks=class extends an{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Gs=class extends an{constructor(t,e,n){super(new Uint32Array(t),e,n)}},ge=class extends an{constructor(t,e,n){super(new Float32Array(t),e,n)}},up=new ni,pr=new O,oc=new O,Pi=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):up.setFromPoints(t).getCenter(n);let r=0;for(let o=0,a=t.length;o<a;o++)r=Math.max(r,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pr.subVectors(t,this.center);let e=pr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(pr,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(oc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pr.copy(t.center).add(oc)),this.expandByPoint(pr.copy(t.center).sub(oc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},fp=0,Rn=new ye,ac=new gn,Rs=new O,bn=new ni,mr=new ni,Zn=new O,wo=new O,Ao=new O,Ye=class i extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yd(t)?Gs:ks)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let o=new te().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Rn.makeRotationFromQuaternion(t),this.applyMatrix4(Rn),this}rotateX(t){return Rn.makeRotationX(t),this.applyMatrix4(Rn),this}rotateY(t){return Rn.makeRotationY(t),this.applyMatrix4(Rn),this}rotateZ(t){return Rn.makeRotationZ(t),this.applyMatrix4(Rn),this}translate(t,e,n){return Rn.makeTranslation(t,e,n),this.applyMatrix4(Rn),this}scale(t,e,n){return Rn.makeScale(t,e,n),this.applyMatrix4(Rn),this}lookAt(t){return ac.lookAt(t),ac.updateMatrix(),this.applyMatrix4(ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,o=t.length;r<o;r++){let a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ge(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let o=t[r];e.setXYZ(r,o.x,o.y,o.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let o=e[n];bn.setFromBufferAttribute(o),this.morphTargetsRelative?(wo.addVectors(this.boundingBox.min,bn.min),Ao.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(wo),this.boundingBox.expandByPoint(Ao)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let o=0,a=e.length;o<a;o++){let l=e[o];mr.setFromBufferAttribute(l),this.morphTargetsRelative?(wo.addVectors(bn.min,mr.min),Ao.addVectors(bn.max,mr.max),bn.expandByPoint(wo),bn.expandByPoint(Ao)):(bn.expandByPoint(mr.min),bn.expandByPoint(mr.max))}bn.getCenter(n);let r=0;for(let o=0,a=t.count;o<a;o++)Zn.fromBufferAttribute(t,o),r=Math.max(r,n.distanceToSquared(Zn));if(e)for(let o=0,a=e.length;o<a;o++){let l=e[o],c=this.morphTargetsRelative;for(let h=0,f=l.count;h<f;h++)Zn.fromBufferAttribute(l,h),c&&(Rs.fromBufferAttribute(t,h),Zn.add(Rs)),r=Math.max(r,n.distanceToSquared(Zn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,o=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new an(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],c=[],h=new Uint8Array(n.count);for(let I=0;I<n.count;I++)l[I]=new O,c[I]=new O;let f=new O,d=new O,u=new O,m=new pt,p=new pt,v=new pt,g=new O,_=new O;function y(I,E,P){h[I]=h[E]=h[P]=1,f.fromBufferAttribute(n,I),d.fromBufferAttribute(n,E),u.fromBufferAttribute(n,P),m.fromBufferAttribute(o,I),p.fromBufferAttribute(o,E),v.fromBufferAttribute(o,P),d.sub(f),u.sub(f),p.sub(m),v.sub(m);let z=1/(p.x*v.y-v.x*p.y);isFinite(z)&&(g.copy(d).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(z),_.copy(u).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(z),l[I].add(g),l[E].add(g),l[P].add(g),c[I].add(_),c[E].add(_),c[P].add(_))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let I=0,E=w.length;I<E;++I){let P=w[I],z=P.start,F=P.count;for(let N=z,U=Math.min(t.count,z+F);N<U;N+=3)y(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let b=new O,C=new O,A=new O,x=new O;function M(I){A.fromBufferAttribute(r,I),x.copy(A);let E=l[I];b.copy(E),b.sub(A.multiplyScalar(A.dot(E))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),C.crossVectors(x,E);let z=C.dot(c[I])<0?-1:1;a.setXYZW(I,b.x,b.y,b.z,z)}for(let I=0,E=n.count;I<E;++I)h[I]&&M(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new an(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let r=new O,o=new O,a=new O,l=new O,c=new O,h=new O,f=new O,d=new O;if(t)for(let u=0,m=t.count;u<m;u+=3){let p=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);r.fromBufferAttribute(e,p),o.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),f.subVectors(a,o),d.subVectors(r,o),f.cross(d),l.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),h.fromBufferAttribute(n,g),l.add(f),c.add(f),h.add(f),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let u=0,m=e.count;u<m;u+=3)r.fromBufferAttribute(e,u+0),o.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),f.subVectors(a,o),d.subVectors(r,o),f.cross(d),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Zn.fromBufferAttribute(t,e),Zn.normalize(),t.setXYZ(e,Zn.x,Zn.y,Zn.z)}toNonIndexed(){function t(l,c){let h=l.array,f=l.itemSize,d=l.normalized,u=new h.constructor(c.length*f),m=0,p=0;for(let v=0,g=c.length;v<g;v++){l.isInterleavedBufferAttribute?m=c[v]*l.data.stride+l.offset:m=c[v]*f;for(let _=0;_<f;_++)u[p++]=h[m++]}return new an(u,f,d)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let l in r){let c=r[l],h=t(c,n);e.setAttribute(l,h)}let o=this.morphAttributes;for(let l in o){let c=[],h=o[l];for(let f=0,d=h.length;f<d;f++){let u=h[f],m=t(u,n);c.push(m)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let h=a[l];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let r={},o=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],f=[];for(let d=0,u=h.length;d<u;d++){let m=h[d];f.push(m.toJSON(t.data))}f.length>0&&(r[c]=f,o=!0)}o&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let h in r){let f=r[h];this.setAttribute(h,f.clone(e))}let o=t.morphAttributes;for(let h in o){let f=[],d=o[h];for(let u=0,m=d.length;u<m;u++)f.push(d[u].clone(e));this.morphAttributes[h]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,f=a.length;h<f;h++){let d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},lc=new O,dp=new O,pp=new te,Tn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=lc.subVectors(n,e).cross(dp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let r=t.delta(lc),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/o;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(r,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||pp.getNormalMatrix(t),r=this.coplanarPoint(lc).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},mp=0,Li=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=er(),this.name="",this.type="Material",this.blending=js,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ic,this.blendDst=Pc,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zo,this.stencilZFail=Zo,this.stencilZPass=Zo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(o){let a=[];for(let l in o){let c=o[l];delete c.metadata,a.push(c)}return a}if(e){let o=r(t.textures),a=r(t.images);o.length>0&&(n.textures=o),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new se().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Tn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let o=0;o!==r;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},mi=new O,cc=new O,Eo=new O,Ro=new O,Er=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(mi.copy(this.origin).addScaledVector(this.direction,e),mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){cc.copy(t).add(e).multiplyScalar(.5),Eo.copy(e).sub(t).normalize(),Ro.copy(this.origin).sub(cc);let o=t.distanceTo(e)*.5,a=-this.direction.dot(Eo),l=Ro.dot(this.direction),c=-Ro.dot(Eo),h=Ro.lengthSq(),f=Math.abs(1-a*a),d,u,m,p;if(f>0)if(d=a*c-l,u=a*l-c,p=o*f,d>=0)if(u>=-p)if(u<=p){let v=1/f;d*=v,u*=v,m=d*(d+a*u+2*l)+u*(a*d+u+2*c)+h}else u=o,d=Math.max(0,-(a*u+l)),m=-d*d+u*(u+2*c)+h;else u=-o,d=Math.max(0,-(a*u+l)),m=-d*d+u*(u+2*c)+h;else u<=-p?(d=Math.max(0,-(-a*o+l)),u=d>0?-o:Math.min(Math.max(-o,-c),o),m=-d*d+u*(u+2*c)+h):u<=p?(d=0,u=Math.min(Math.max(-o,-c),o),m=u*(u+2*c)+h):(d=Math.max(0,-(a*o+l)),u=d>0?o:Math.min(Math.max(-o,-c),o),m=-d*d+u*(u+2*c)+h);else u=a>0?-o:o,d=Math.max(0,-(a*u+l)),m=-d*d+u*(u+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(cc).addScaledVector(Eo,u),m}intersectSphere(t,e){if(t.radius<0)return null;mi.subVectors(t.center,this.origin);let n=mi.dot(this.direction),r=mi.dot(mi)-n*n,o=t.radius*t.radius;if(r>o)return null;let a=Math.sqrt(o-r),l=n-a,c=n+a;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,o,a,l,c,h=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,u=this.origin;return h>=0?(n=(t.min.x-u.x)*h,r=(t.max.x-u.x)*h):(n=(t.max.x-u.x)*h,r=(t.min.x-u.x)*h),f>=0?(o=(t.min.y-u.y)*f,a=(t.max.y-u.y)*f):(o=(t.max.y-u.y)*f,a=(t.min.y-u.y)*f),n>a||o>r||((o>n||isNaN(n))&&(n=o),(a<r||isNaN(r))&&(r=a),d>=0?(l=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(l=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||l>r)||((l>n||n!==n)&&(n=l),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,mi)!==null}intersectTriangle(t,e,n,r,o){let a=this.origin,l=this.direction,c=l.x,h=l.y,f=l.z,d=t.x-a.x,u=t.y-a.y,m=t.z-a.z,p=e.x-a.x,v=e.y-a.y,g=e.z-a.z,_=n.x-a.x,y=n.y-a.y,w=n.z-a.z,b=Math.abs(c),C=Math.abs(h),A=Math.abs(f),x,M,I,E,P,z,F,N,U,k,G,K;if(b>=C&&b>=A?(I=c,z=d,U=p,K=_,c>=0?(x=h,M=f,E=u,P=m,F=v,N=g,k=y,G=w):(x=f,M=h,E=m,P=u,F=g,N=v,k=w,G=y)):C>=A?(I=h,z=u,U=v,K=y,h>=0?(x=f,M=c,E=m,P=d,F=g,N=p,k=w,G=_):(x=c,M=f,E=d,P=m,F=p,N=g,k=_,G=w)):(I=f,z=m,U=g,K=w,f>=0?(x=c,M=h,E=d,P=u,F=p,N=v,k=_,G=y):(x=h,M=c,E=u,P=d,F=v,N=p,k=y,G=_)),I===0)return null;let q=x/I,j=M/I,ft=1/I,it=E-q*z,ct=P-j*z,X=F-q*U,dt=N-j*U,wt=k-q*K,Bt=G-j*K,rt=wt*dt-Bt*X,ut=it*Bt-ct*wt,nt=X*ct-dt*it;if(r){if(rt<0||ut<0||nt<0)return null}else if((rt<0||ut<0||nt<0)&&(rt>0||ut>0||nt>0))return null;let Dt=rt+ut+nt;if(Dt===0)return null;let jt=ft*(rt*z+ut*U+nt*K);return(Dt>0?jt<0:jt>0)?null:this.at(jt/Dt,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Di=class extends Li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=Lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},xu=new ye,ns=new Er,Co=new Pi,vu=new O,Io=new O,Po=new O,Lo=new O,yu=new O,Mu=new O,Su=new O,Do=new pt,No=new pt,Uo=new pt,hc=new Re,Fo=new Re,bu=new O,Oo=new O,_n=class extends gn{constructor(t=new Ye,e=new Di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=r.length;o<a;o++){let l=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=o}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let r=this.geometry,o=r.attributes[t],a=r.morphAttributes[t],l=r.morphTargetsRelative;n.fromBufferAttribute(o,e);let c=this.morphTargetInfluences;if(a&&c){Fo.setScalar(0);for(let h=0,f=a.length;h<f;h++){let d=c[h];d!==0&&(hc.fromBufferAttribute(a[h],e),l?Fo.addScaledVector(hc,d):Fo.addScaledVector(hc.sub(n),d))}n.add(Fo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Co.copy(n.boundingSphere),Co.applyMatrix4(o),ns.copy(t.ray).recast(t.near),!(Co.containsPoint(ns.origin)===!1&&(ns.intersectSphere(Co,vu)===null||ns.origin.distanceToSquared(vu)>(t.far-t.near)**2))&&(xu.copy(o).invert(),ns.copy(t.ray).applyMatrix4(xu),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ns)))}_computeIntersections(t,e,n){let r,o=this.geometry,a=this.material,l=o.index,c=o.attributes.position,h=o.attributes.uv,f=o.attributes.uv1,d=o.attributes.normal,u=o.groups,m=o.drawRange;if(l!==null)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let g=u[p],_=a[g.materialIndex],y=Math.max(g.start,m.start),w=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let b=y,C=w;b<C;b+=3){let A=l.getX(b),x=l.getX(b+1),M=l.getX(b+2);r=Bo(this,_,t,n,h,f,d,A,x,M),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{let p=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let g=p,_=v;g<_;g+=3){let y=l.getX(g),w=l.getX(g+1),b=l.getX(g+2);r=Bo(this,a,t,n,h,f,d,y,w,b),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let g=u[p],_=a[g.materialIndex],y=Math.max(g.start,m.start),w=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let b=y,C=w;b<C;b+=3){let A=b,x=b+1,M=b+2;r=Bo(this,_,t,n,h,f,d,A,x,M),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{let p=Math.max(0,m.start),v=Math.min(c.count,m.start+m.count);for(let g=p,_=v;g<_;g+=3){let y=g,w=g+1,b=g+2;r=Bo(this,a,t,n,h,f,d,y,w,b),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}}};Rr=class extends cn{constructor(t=null,e=1,n=1,r,o,a,l,c,h=Ue,f=Ue,d,u){super(null,a,l,c,h,f,r,o,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vs=class extends an{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Cs=new ye,Tu=new ye,zo=[],wu=new ni,_p=new ye,gr=new _n,_r=new Pi,Cr=class extends _n{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,_p)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Cs),wu.copy(t.boundingBox).applyMatrix4(Cs),this.boundingBox.union(wu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Cs),_r.copy(t.boundingSphere).applyMatrix4(Cs),this.boundingSphere.union(_r)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,o=n.length+1,a=t*o+1;for(let l=0;l<n.length;l++)n[l]=r[a+l]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(gr.geometry=this.geometry,gr.material=this.material,gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_r.copy(this.boundingSphere),_r.applyMatrix4(n),t.ray.intersectsSphere(_r)!==!1))for(let o=0;o<r;o++){this.getMatrixAt(o,Cs),Tu.multiplyMatrices(n,Cs),gr.matrixWorld=Tu,gr.raycast(t,zo);for(let a=0,l=zo.length;a<l;a++){let c=zo[a];c.instanceId=o,c.object=this,e.push(c)}zo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Vs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rr(new Float32Array(r*this.count),r,this.count,Na,fn));let o=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let l=this.geometry.morphTargetsRelative?1:1-a,c=r*t;return o[c]=l,o.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},is=new Pi,xp=new pt(.5,.5),ko=new O,Ni=class{constructor(t=new Tn,e=new Tn,n=new Tn,r=new Tn,o=new Tn,a=new Tn){this.planes=[t,e,n,r,o,a]}set(t,e,n,r,o,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(r),l[4].copy(o),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Cn,n=!1){let r=this.planes,o=t.elements,a=o[0],l=o[1],c=o[2],h=o[3],f=o[4],d=o[5],u=o[6],m=o[7],p=o[8],v=o[9],g=o[10],_=o[11],y=o[12],w=o[13],b=o[14],C=o[15];if(r[0].setComponents(h-a,m-f,_-p,C-y).normalize(),r[1].setComponents(h+a,m+f,_+p,C+y).normalize(),r[2].setComponents(h+l,m+d,_+v,C+w).normalize(),r[3].setComponents(h-l,m-d,_-v,C-w).normalize(),n)r[4].setComponents(c,u,g,b).normalize(),r[5].setComponents(h-c,m-u,_-g,C-b).normalize();else if(r[4].setComponents(h-c,m-u,_-g,C-b).normalize(),e===Cn)r[5].setComponents(h+c,m+u,_+g,C+b).normalize();else if(e===Us)r[5].setComponents(c,u,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(t){is.center.set(0,0,0);let e=xp.distanceTo(t.center);return is.radius=.7071067811865476+e,is.applyMatrix4(t.matrixWorld),this.intersectsSphere(is)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(ko.x=r.normal.x>0?t.max.x:t.min.x,ko.y=r.normal.y>0?t.max.y:t.min.y,ko.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(ko)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Au=new ye,ca=class i{constructor(){this.coordinateSystem=Cn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let r=0;r<e.length;r++){let o=e[r];Au.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),n[r]===void 0&&(n[r]=new Ni),n[r].setFromProjectionMatrix(Au,o.coordinateSystem,o.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new Ni),e[r].copy(n[r]);return this._count=t._count,this}clone(){return new i().copy(this)}},Ir=class extends cn{constructor(t=[],e=Mi,n,r,o,a,l,c,h,f){super(t,e,n,r,o,a,l,c,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Hs=class extends cn{constructor(t,e,n,r,o,a,l,c,h){super(t,e,n,r,o,a,l,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},vi=class extends cn{constructor(t,e,n=kn,r,o,a,l=Ue,c=Ue,h,f=jn,d=1){if(f!==jn&&f!==oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,r,o,a,l,c,f,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Os(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Pr=class extends vi{constructor(t,e=kn,n=Mi,r,o,a=Ue,l=Ue,c,h=jn){let f={width:t,height:t,depth:1},d=[f,f,f,f,f,f];super(t,t,e,n,r,o,a,l,c,h),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Lr=class extends cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ii=class i extends Ye{constructor(t=1,e=1,n=1,r=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:o,depthSegments:a};let l=this;r=Math.floor(r),o=Math.floor(o),a=Math.floor(a);let c=[],h=[],f=[],d=[],u=0,m=0;p("z","y","x",-1,-1,n,e,t,a,o,0),p("z","y","x",1,-1,n,e,-t,a,o,1),p("x","z","y",1,1,t,n,e,r,a,2),p("x","z","y",1,-1,t,n,-e,r,a,3),p("x","y","z",1,-1,t,e,n,r,o,4),p("x","y","z",-1,-1,t,e,-n,r,o,5),this.setIndex(c),this.setAttribute("position",new ge(h,3)),this.setAttribute("normal",new ge(f,3)),this.setAttribute("uv",new ge(d,2));function p(v,g,_,y,w,b,C,A,x,M,I){let E=b/x,P=C/M,z=b/2,F=C/2,N=A/2,U=x+1,k=M+1,G=0,K=0,q=new O;for(let j=0;j<k;j++){let ft=j*P-F;for(let it=0;it<U;it++){let ct=it*E-z;q[v]=ct*y,q[g]=ft*w,q[_]=N,h.push(q.x,q.y,q.z),q[v]=0,q[g]=0,q[_]=A>0?1:-1,f.push(q.x,q.y,q.z),d.push(it/x),d.push(1-j/M),G+=1}}for(let j=0;j<M;j++)for(let ft=0;ft<x;ft++){let it=u+ft+U*j,ct=u+ft+U*(j+1),X=u+(ft+1)+U*(j+1),dt=u+(ft+1)+U*j;c.push(it,ct,dt),c.push(ct,X,dt),K+=6}l.addGroup(m,K,I),m+=K,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Dr=class i extends Ye{constructor(t=1,e=1,n=1,r=32,o=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:o,openEnded:a,thetaStart:l,thetaLength:c};let h=this;r=Math.floor(r),o=Math.floor(o);let f=[],d=[],u=[],m=[],p=0,v=[],g=n/2,_=0;y(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(f),this.setAttribute("position",new ge(d,3)),this.setAttribute("normal",new ge(u,3)),this.setAttribute("uv",new ge(m,2));function y(){let b=new O,C=new O,A=0,x=(e-t)/n;for(let M=0;M<=o;M++){let I=[],E=M/o,P=E*(e-t)+t;for(let z=0;z<=r;z++){let F=z/r,N=F*c+l,U=Math.sin(N),k=Math.cos(N);C.x=P*U,C.y=-E*n+g,C.z=P*k,d.push(C.x,C.y,C.z),b.set(U,x,k).normalize(),u.push(b.x,b.y,b.z),m.push(F,1-E),I.push(p++)}v.push(I)}for(let M=0;M<r;M++)for(let I=0;I<o;I++){let E=v[I][M],P=v[I+1][M],z=v[I+1][M+1],F=v[I][M+1];(t>0||I!==0)&&(f.push(E,P,F),A+=3),(e>0||I!==o-1)&&(f.push(P,z,F),A+=3)}h.addGroup(_,A,0),_+=A}function w(b){let C=p,A=new pt,x=new O,M=0,I=b===!0?t:e,E=b===!0?1:-1;for(let z=1;z<=r;z++)d.push(0,g*E,0),u.push(0,E,0),m.push(.5,.5),p++;let P=p;for(let z=0;z<=r;z++){let N=z/r*c+l,U=Math.cos(N),k=Math.sin(N);x.x=I*k,x.y=g*E,x.z=I*U,d.push(x.x,x.y,x.z),u.push(0,E,0),A.x=U*.5+.5,A.y=k*.5*E+.5,m.push(A.x,A.y),p++}for(let z=0;z<r;z++){let F=C+z,N=P+z;b===!0?f.push(N,N+1,F):f.push(N+1,N,F),M+=3}h.addGroup(_,M,b===!0?1:2),_+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ha=class i extends Ye{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};let o=[],a=[];l(r),h(n),f(),this.setAttribute("position",new ge(o,3)),this.setAttribute("normal",new ge(o.slice(),3)),this.setAttribute("uv",new ge(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function l(y){let w=new O,b=new O,C=new O;for(let A=0;A<e.length;A+=3)m(e[A+0],w),m(e[A+1],b),m(e[A+2],C),c(w,b,C,y)}function c(y,w,b,C){let A=C+1,x=[];for(let M=0;M<=A;M++){x[M]=[];let I=y.clone().lerp(b,M/A),E=w.clone().lerp(b,M/A),P=A-M;for(let z=0;z<=P;z++)z===0&&M===A?x[M][z]=I:x[M][z]=I.clone().lerp(E,z/P)}for(let M=0;M<A;M++)for(let I=0;I<2*(A-M)-1;I++){let E=Math.floor(I/2);I%2===0?(u(x[M][E+1]),u(x[M+1][E]),u(x[M][E])):(u(x[M][E+1]),u(x[M+1][E+1]),u(x[M+1][E]))}}function h(y){let w=new O;for(let b=0;b<o.length;b+=3)w.x=o[b+0],w.y=o[b+1],w.z=o[b+2],w.normalize().multiplyScalar(y),o[b+0]=w.x,o[b+1]=w.y,o[b+2]=w.z}function f(){let y=new O;for(let w=0;w<o.length;w+=3){y.x=o[w+0],y.y=o[w+1],y.z=o[w+2];let b=g(y)/2/Math.PI+.5,C=_(y)/Math.PI+.5;a.push(b,1-C)}p(),d()}function d(){for(let y=0;y<a.length;y+=6){let w=a[y+0],b=a[y+2],C=a[y+4],A=Math.max(w,b,C),x=Math.min(w,b,C);A>.9&&x<.1&&(w<.2&&(a[y+0]+=1),b<.2&&(a[y+2]+=1),C<.2&&(a[y+4]+=1))}}function u(y){o.push(y.x,y.y,y.z)}function m(y,w){let b=y*3;w.x=t[b+0],w.y=t[b+1],w.z=t[b+2]}function p(){let y=new O,w=new O,b=new O,C=new O,A=new pt,x=new pt,M=new pt;for(let I=0,E=0;I<o.length;I+=9,E+=6){y.set(o[I+0],o[I+1],o[I+2]),w.set(o[I+3],o[I+4],o[I+5]),b.set(o[I+6],o[I+7],o[I+8]),A.set(a[E+0],a[E+1]),x.set(a[E+2],a[E+3]),M.set(a[E+4],a[E+5]),C.copy(y).add(w).add(b).divideScalar(3);let P=g(C);v(A,E+0,y,P),v(x,E+2,w,P),v(M,E+4,b,P)}}function v(y,w,b,C){C<0&&y.x===1&&(a[w]=y.x-1),b.x===0&&b.z===0&&(a[w]=C/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function _(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),o=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),o+=n.distanceTo(r),e.push(o),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,o=n.length,a;e?a=e:a=t*n[o-1];let l=0,c=o-1,h;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),h=n[r]-a,h<0)l=r+1;else if(h>0)c=r-1;else{c=r;break}if(r=c,n[r]===a)return r/(o-1);let f=n[r],u=n[r+1]-f,m=(a-f)/u;return(r+m)/(o-1)}getTangent(t,e){let r=t-1e-4,o=t+1e-4;r<0&&(r=0),o>1&&(o=1);let a=this.getPoint(r),l=this.getPoint(o),c=e||(a.isVector2?new pt:new O);return c.copy(l).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,r=[],o=[],a=[],l=new O,c=new ye;for(let m=0;m<=t;m++){let p=m/t;r[m]=this.getTangentAt(p,new O)}o[0]=new O,a[0]=new O;let h=Number.MAX_VALUE,f=Math.abs(r[0].x),d=Math.abs(r[0].y),u=Math.abs(r[0].z);f<=h&&(h=f,n.set(1,0,0)),d<=h&&(h=d,n.set(0,1,0)),u<=h&&n.set(0,0,1),l.crossVectors(r[0],n).normalize(),o[0].crossVectors(r[0],l),a[0].crossVectors(r[0],o[0]);for(let m=1;m<=t;m++){if(o[m]=o[m-1].clone(),a[m]=a[m-1].clone(),l.crossVectors(r[m-1],r[m]),l.length()>Number.EPSILON){l.normalize();let p=Math.acos(fe(r[m-1].dot(r[m]),-1,1));o[m].applyMatrix4(c.makeRotationAxis(l,p))}a[m].crossVectors(r[m],o[m])}if(e===!0){let m=Math.acos(fe(o[0].dot(o[t]),-1,1));m/=t,r[0].dot(l.crossVectors(o[0],o[t]))>0&&(m=-m);for(let p=1;p<=t;p++)o[p].applyMatrix4(c.makeRotationAxis(r[p],m*p)),a[p].crossVectors(r[p],o[p])}return{tangents:r,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ws=class extends wn{constructor(t=0,e=0,n=1,r=1,o=0,a=Math.PI*2,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=o,this.aEndAngle=a,this.aClockwise=l,this.aRotation=c}getPoint(t,e=new pt){let n=e,r=Math.PI*2,o=this.aEndAngle-this.aStartAngle,a=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=r;for(;o>r;)o-=r;o<Number.EPSILON&&(a?o=0:o=r),this.aClockwise===!0&&!a&&(o===r?o=-r:o=o-r);let l=this.aStartAngle+t*o,c=this.aX+this.xRadius*Math.cos(l),h=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let f=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,m=h-this.aY;c=u*f-m*d+this.aX,h=u*d+m*f+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ua=class extends Ws{constructor(t,e,n,r,o,a){super(t,e,n,n,r,o,a),this.isArcCurve=!0,this.type="ArcCurve"}};Eu=new O,Ru=new O,uc=new th,fc=new th,dc=new th,rs=class extends wn{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new O){let n=e,r=this.points,o=r.length,a=(o-(this.closed?0:1))*t,l=Math.floor(a),c=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/o)+1)*o:c===0&&l===o-1&&(l=o-2,c=1);let h,f;this.closed||l>0?h=r[(l-1)%o]:(Ru.subVectors(r[0],r[1]).add(r[0]),h=Ru);let d=r[l%o],u=r[(l+1)%o];if(this.closed||l+2<o?f=r[(l+2)%o]:(Eu.subVectors(r[o-1],r[o-2]).add(r[o-1]),f=Eu),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(d),m),v=Math.pow(d.distanceToSquared(u),m),g=Math.pow(u.distanceToSquared(f),m);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),uc.initNonuniformCatmullRom(h.x,d.x,u.x,f.x,p,v,g),fc.initNonuniformCatmullRom(h.y,d.y,u.y,f.y,p,v,g),dc.initNonuniformCatmullRom(h.z,d.z,u.z,f.z,p,v,g)}else this.curveType==="catmullrom"&&(uc.initCatmullRom(h.x,d.x,u.x,f.x,this.tension),fc.initCatmullRom(h.y,d.y,u.y,f.y,this.tension),dc.initCatmullRom(h.z,d.z,u.z,f.z,this.tension));return n.set(uc.calc(c),fc.calc(c),dc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new O().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Nr=class extends wn{constructor(t=new pt,e=new pt,n=new pt,r=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new pt){let n=e,r=this.v0,o=this.v1,a=this.v2,l=this.v3;return n.set(yr(t,r.x,o.x,a.x,l.x),yr(t,r.y,o.y,a.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fa=class extends wn{constructor(t=new O,e=new O,n=new O,r=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new O){let n=e,r=this.v0,o=this.v1,a=this.v2,l=this.v3;return n.set(yr(t,r.x,o.x,a.x,l.x),yr(t,r.y,o.y,a.y,l.y),yr(t,r.z,o.z,a.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ur=class extends wn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},da=class extends wn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fr=class extends wn{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){let n=e,r=this.v0,o=this.v1,a=this.v2;return n.set(vr(t,r.x,o.x,a.x),vr(t,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Or=class extends wn{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,r=this.v0,o=this.v1,a=this.v2;return n.set(vr(t,r.x,o.x,a.x),vr(t,r.y,o.y,a.y),vr(t,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Br=class extends wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let n=e,r=this.points,o=(r.length-1)*t,a=Math.floor(o),l=o-a,c=r[a===0?a:a-1],h=r[a],f=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return n.set(Cu(l,c.x,h.x,f.x,d.x),Cu(l,c.y,h.y,f.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new pt().fromArray(r))}return this}},pa=Object.freeze({__proto__:null,ArcCurve:ua,CatmullRomCurve3:rs,CubicBezierCurve:Nr,CubicBezierCurve3:fa,EllipseCurve:Ws,LineCurve:Ur,LineCurve3:da,QuadraticBezierCurve:Fr,QuadraticBezierCurve3:Or,SplineCurve:Br}),ma=class extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),r=this.getCurveLengths(),o=0;for(;o<r.length;){if(r[o]>=n){let a=r[o]-n,l=this.curves[o],c=l.getLength(),h=c===0?0:1-a/c;return l.getPointAt(h,e)}o++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let r=0,o=this.curves;r<o.length;r++){let a=o[r],l=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(l);for(let h=0;h<c.length;h++){let f=c[h];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(new pa[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},zr=class extends ma{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ur(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){let o=new Fr(this.currentPoint.clone(),new pt(t,e),new pt(n,r));return this.curves.push(o),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,o,a){let l=new Nr(this.currentPoint.clone(),new pt(t,e),new pt(n,r),new pt(o,a));return this.curves.push(l),this.currentPoint.set(o,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Br(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,o,a){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+l,e+c,n,r,o,a),this}absarc(t,e,n,r,o,a){return this.absellipse(t,e,n,n,r,o,a),this}ellipse(t,e,n,r,o,a,l,c){let h=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+h,e+f,n,r,o,a,l,c),this}absellipse(t,e,n,r,o,a,l,c){let h=new Ws(t,e,n,r,o,a,l,c);if(this.curves.length>0){let d=h.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(h);let f=h.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},zn=class extends zr{constructor(t){super(t),this.uuid=er(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(new zr().fromJSON(r))}return this}};Mc=class{static triangulate(t,e,n=2){return Ap(t,e,n)}},Qn=class i{static area(t){let e=t.length,n=0;for(let r=e-1,o=0;o<e;r=o++)n+=t[r].x*t[o].y-t[o].x*t[r].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],o=[];Pu(t),Lu(n,t);let a=t.length;e.forEach(Pu);for(let c=0;c<e.length;c++)r.push(a),a+=e[c].length,Lu(n,e[c]);let l=Mc.triangulate(n,r);for(let c=0;c<l.length;c+=3)o.push(l.slice(c,c+3));return o}};qs=class i extends Ye{constructor(t=new zn([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,r=[],o=[];for(let l=0,c=t.length;l<c;l++){let h=t[l];a(h)}this.setAttribute("position",new ge(r,3)),this.setAttribute("uv",new ge(o,2)),this.computeVertexNormals();function a(l){let c=[],h=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:m-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Hp,w,b=!1,C,A,x,M;if(_){w=_.getSpacedPoints(f),b=!0,u=!1;let et=_.isCatmullRomCurve3?_.closed:!1;C=_.computeFrenetFrames(f,et),A=new O,x=new O,M=new O}u||(g=0,m=0,p=0,v=0);let I=l.extractPoints(h),E=I.shape,P=I.holes;!Qn.isClockWise(E)&&(E=E.reverse());for(let et=0,vt=P.length;et<vt;et++){let ht=P[et];Qn.isClockWise(ht)&&(P[et]=ht.reverse())}function F(et){let ht=10000000000000001e-36,Pt=et[0];for(let gt=1;gt<=et.length;gt++){let Yt=gt%et.length,Mt=et[Yt],ee=Mt.x-Pt.x,ne=Mt.y-Pt.y,oe=ee*ee+ne*ne,D=Math.max(Math.abs(Mt.x),Math.abs(Mt.y),Math.abs(Pt.x),Math.abs(Pt.y)),Me=ht*D*D;if(oe<=Me){et.splice(Yt,1),gt--;continue}Pt=Mt}}F(E),P.forEach(F);let N=P.length,U=E;for(let et=0;et<N;et++){let vt=P[et];E=E.concat(vt)}function k(et,vt,ht){return vt||Xt("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(vt,ht)}let G=E.length;function K(et,vt,ht){let Pt,gt,Yt,Mt=et.x-vt.x,ee=et.y-vt.y,ne=ht.x-et.x,oe=ht.y-et.y,D=Mt*Mt+ee*ee,Me=Mt*oe-ee*ne;if(Math.abs(Me)>Number.EPSILON){let Kt=Math.sqrt(D),de=Math.sqrt(ne*ne+oe*oe),lt=vt.x-ee/Kt,Te=vt.y+Mt/Kt,Vt=ht.x-oe/de,Ht=ht.y+ne/de,R=((Vt-lt)*oe-(Ht-Te)*ne)/(Mt*oe-ee*ne);Pt=lt+Mt*R-et.x,gt=Te+ee*R-et.y;let S=Pt*Pt+gt*gt;if(S<=2)return new pt(Pt,gt);Yt=Math.sqrt(S/2)}else{let Kt=!1;Mt>Number.EPSILON?ne>Number.EPSILON&&(Kt=!0):Mt<-Number.EPSILON?ne<-Number.EPSILON&&(Kt=!0):Math.sign(ee)===Math.sign(oe)&&(Kt=!0),Kt?(Pt=-ee,gt=Mt,Yt=Math.sqrt(D)):(Pt=Mt,gt=ee,Yt=Math.sqrt(D/2))}return new pt(Pt/Yt,gt/Yt)}let q=[];for(let et=0,vt=U.length,ht=vt-1,Pt=et+1;et<vt;et++,ht++,Pt++)ht===vt&&(ht=0),Pt===vt&&(Pt=0),q[et]=K(U[et],U[ht],U[Pt]);let j=[],ft,it=q.concat();for(let et=0,vt=N;et<vt;et++){let ht=P[et];ft=[];for(let Pt=0,gt=ht.length,Yt=gt-1,Mt=Pt+1;Pt<gt;Pt++,Yt++,Mt++)Yt===gt&&(Yt=0),Mt===gt&&(Mt=0),ft[Pt]=K(ht[Pt],ht[Yt],ht[Mt]);j.push(ft),it=it.concat(ft)}let ct;if(g===0)ct=Qn.triangulateShape(U,P);else{let et=[],vt=[];for(let ht=0;ht<g;ht++){let Pt=ht/g,gt=m*Math.cos(Pt*Math.PI/2),Yt=p*Math.sin(Pt*Math.PI/2)+v;for(let Mt=0,ee=U.length;Mt<ee;Mt++){let ne=k(U[Mt],q[Mt],Yt);ut(ne.x,ne.y,-gt),Pt===0&&et.push(ne)}for(let Mt=0,ee=N;Mt<ee;Mt++){let ne=P[Mt];ft=j[Mt];let oe=[];for(let D=0,Me=ne.length;D<Me;D++){let Kt=k(ne[D],ft[D],Yt);ut(Kt.x,Kt.y,-gt),Pt===0&&oe.push(Kt)}Pt===0&&vt.push(oe)}}ct=Qn.triangulateShape(et,vt)}let X=ct.length,dt=p+v;for(let et=0;et<G;et++){let vt=u?k(E[et],it[et],dt):E[et];b?(x.copy(C.normals[0]).multiplyScalar(vt.x),A.copy(C.binormals[0]).multiplyScalar(vt.y),M.copy(w[0]).add(x).add(A),ut(M.x,M.y,M.z)):ut(vt.x,vt.y,0)}for(let et=1;et<=f;et++)for(let vt=0;vt<G;vt++){let ht=u?k(E[vt],it[vt],dt):E[vt];b?(x.copy(C.normals[et]).multiplyScalar(ht.x),A.copy(C.binormals[et]).multiplyScalar(ht.y),M.copy(w[et]).add(x).add(A),ut(M.x,M.y,M.z)):ut(ht.x,ht.y,d/f*et)}for(let et=g-1;et>=0;et--){let vt=et/g,ht=m*Math.cos(vt*Math.PI/2),Pt=p*Math.sin(vt*Math.PI/2)+v;for(let gt=0,Yt=U.length;gt<Yt;gt++){let Mt=k(U[gt],q[gt],Pt);ut(Mt.x,Mt.y,d+ht)}for(let gt=0,Yt=P.length;gt<Yt;gt++){let Mt=P[gt];ft=j[gt];for(let ee=0,ne=Mt.length;ee<ne;ee++){let oe=k(Mt[ee],ft[ee],Pt);b?ut(oe.x,oe.y+w[f-1].y,w[f-1].x+ht):ut(oe.x,oe.y,d+ht)}}}wt(),Bt();function wt(){let et=r.length/3;if(u){let vt=0,ht=G*vt;for(let Pt=0;Pt<X;Pt++){let gt=ct[Pt];nt(gt[2]+ht,gt[1]+ht,gt[0]+ht)}vt=f+g*2,ht=G*vt;for(let Pt=0;Pt<X;Pt++){let gt=ct[Pt];nt(gt[0]+ht,gt[1]+ht,gt[2]+ht)}}else{for(let vt=0;vt<X;vt++){let ht=ct[vt];nt(ht[2],ht[1],ht[0])}for(let vt=0;vt<X;vt++){let ht=ct[vt];nt(ht[0]+G*f,ht[1]+G*f,ht[2]+G*f)}}n.addGroup(et,r.length/3-et,0)}function Bt(){let et=r.length/3,vt=0;rt(U,vt),vt+=U.length;for(let ht=0,Pt=P.length;ht<Pt;ht++){let gt=P[ht];rt(gt,vt),vt+=gt.length}n.addGroup(et,r.length/3-et,1)}function rt(et,vt){let ht=et.length;for(;--ht>=0;){let Pt=ht,gt=ht-1;gt<0&&(gt=et.length-1);for(let Yt=0,Mt=f+g*2;Yt<Mt;Yt++){let ee=G*Yt,ne=G*(Yt+1),oe=vt+Pt+ee,D=vt+gt+ee,Me=vt+gt+ne,Kt=vt+Pt+ne;Dt(oe,D,Me,Kt)}}}function ut(et,vt,ht){c.push(et),c.push(vt),c.push(ht)}function nt(et,vt,ht){jt(et),jt(vt),jt(ht);let Pt=r.length/3,gt=y.generateTopUV(n,r,Pt-3,Pt-2,Pt-1);qt(gt[0]),qt(gt[1]),qt(gt[2])}function Dt(et,vt,ht,Pt){jt(et),jt(vt),jt(Pt),jt(vt),jt(ht),jt(Pt);let gt=r.length/3,Yt=y.generateSideWallUV(n,r,gt-6,gt-3,gt-2,gt-1);qt(Yt[0]),qt(Yt[1]),qt(Yt[3]),qt(Yt[1]),qt(Yt[2]),qt(Yt[3])}function jt(et){r.push(c[et*3+0]),r.push(c[et*3+1]),r.push(c[et*3+2])}function qt(et){o.push(et.x),o.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Wp(e,n,t)}static fromJSON(t,e){let n=[];for(let o=0,a=t.shapes.length;o<a;o++){let l=e[t.shapes[o]];n.push(l)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new pa[r.type]().fromJSON(r)),new i(n,t.options)}},Hp={generateTopUV:function(i,t,e,n,r){let o=t[e*3],a=t[e*3+1],l=t[n*3],c=t[n*3+1],h=t[r*3],f=t[r*3+1];return[new pt(o,a),new pt(l,c),new pt(h,f)]},generateSideWallUV:function(i,t,e,n,r,o){let a=t[e*3],l=t[e*3+1],c=t[e*3+2],h=t[n*3],f=t[n*3+1],d=t[n*3+2],u=t[r*3],m=t[r*3+1],p=t[r*3+2],v=t[o*3],g=t[o*3+1],_=t[o*3+2];return Math.abs(l-f)<Math.abs(a-h)?[new pt(a,1-c),new pt(h,1-d),new pt(u,1-p),new pt(v,1-_)]:[new pt(l,1-c),new pt(f,1-d),new pt(m,1-p),new pt(g,1-_)]}};Ys=class i extends ha{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},as=class i extends Ye{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let o=t/2,a=e/2,l=Math.floor(n),c=Math.floor(r),h=l+1,f=c+1,d=t/l,u=e/c,m=[],p=[],v=[],g=[];for(let _=0;_<f;_++){let y=_*u-a;for(let w=0;w<h;w++){let b=w*d-o;p.push(b,-y,0),v.push(0,0,1),g.push(w/l),g.push(1-_/c)}}for(let _=0;_<c;_++)for(let y=0;y<l;y++){let w=y+h*_,b=y+h*(_+1),C=y+1+h*(_+1),A=y+1+h*_;m.push(w,b,A),m.push(b,C,A)}this.setIndex(m),this.setAttribute("position",new ge(p,3)),this.setAttribute("normal",new ge(v,3)),this.setAttribute("uv",new ge(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Hr=class i extends Ye{constructor(t=.5,e=1,n=32,r=1,o=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:o,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let l=[],c=[],h=[],f=[],d=t,u=(e-t)/r,m=new O,p=new pt;for(let v=0;v<=r;v++){for(let g=0;g<=n;g++){let _=o+g/n*a;m.x=d*Math.cos(_),m.y=d*Math.sin(_),c.push(m.x,m.y,m.z),h.push(0,0,1),p.x=(m.x/e+1)/2,p.y=(m.y/e+1)/2,f.push(p.x,p.y)}d+=u}for(let v=0;v<r;v++){let g=v*(n+1);for(let _=0;_<n;_++){let y=_+g,w=y,b=y+n+1,C=y+n+2,A=y+1;l.push(w,b,A),l.push(b,C,A)}}this.setIndex(l),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ls=class i extends Ye{constructor(t=new zn([new pt(0,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],r=[],o=[],a=[],l=0,c=0;if(Array.isArray(t)===!1)h(t);else for(let f=0;f<t.length;f++)h(t[f]),this.addGroup(l,c,f),l+=c,c=0;this.setIndex(n),this.setAttribute("position",new ge(r,3)),this.setAttribute("normal",new ge(o,3)),this.setAttribute("uv",new ge(a,2));function h(f){let d=r.length/3,u=f.extractPoints(e),m=u.shape,p=u.holes;Qn.isClockWise(m)===!1&&(m=m.reverse());for(let g=0,_=p.length;g<_;g++){let y=p[g];Qn.isClockWise(y)===!0&&(p[g]=y.reverse())}let v=Qn.triangulateShape(m,p);for(let g=0,_=p.length;g<_;g++){let y=p[g];m=m.concat(y)}for(let g=0,_=m.length;g<_;g++){let y=m[g];r.push(y.x,y.y,0),o.push(0,0,1),a.push(y.x,y.y)}for(let g=0,_=v.length;g<_;g++){let y=v[g],w=y[0]+d,b=y[1]+d,C=y[2]+d;n.push(w,b,C),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Xp(e,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}return new i(n,t.curveSegments)}};cs=class i extends Ye{constructor(t=1,e=32,n=16,r=0,o=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:o,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+l,Math.PI),h=0,f=[],d=new O,u=new O,m=[],p=[],v=[],g=[];for(let _=0;_<=n;_++){let y=[],w=_/n,b=a+w*l,C=t*Math.cos(b),A=Math.sqrt(t*t-C*C),x=0;_===0&&a===0?x=.5/e:_===n&&c===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){let I=M/e,E=r+I*o;d.x=-A*Math.cos(E),d.y=C,d.z=A*Math.sin(E),p.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),g.push(I+x,1-w),y.push(h++)}f.push(y)}for(let _=0;_<n;_++)for(let y=0;y<e;y++){let w=f[_][y+1],b=f[_][y],C=f[_+1][y],A=f[_+1][y+1];(_!==0||a>0)&&m.push(w,b,A),(_!==n-1||c<Math.PI)&&m.push(b,C,A)}this.setIndex(m),this.setAttribute("position",new ge(p,3)),this.setAttribute("normal",new ge(v,3)),this.setAttribute("uv",new ge(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},tn=class i extends Ye{constructor(t=1,e=.4,n=12,r=48,o=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:o,thetaStart:a,thetaLength:l},n=Math.floor(n),r=Math.floor(r);let c=[],h=[],f=[],d=[],u=new O,m=new O,p=new O;for(let v=0;v<=n;v++){let g=a+v/n*l;for(let _=0;_<=r;_++){let y=_/r*o;m.x=(t+e*Math.cos(g))*Math.cos(y),m.y=(t+e*Math.cos(g))*Math.sin(y),m.z=e*Math.sin(g),h.push(m.x,m.y,m.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),p.subVectors(m,u).normalize(),f.push(p.x,p.y,p.z),d.push(_/r),d.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=r;g++){let _=(r+1)*v+g-1,y=(r+1)*(v-1)+g-1,w=(r+1)*(v-1)+g,b=(r+1)*v+g;c.push(_,y,b),c.push(y,w,b)}this.setIndex(c),this.setAttribute("position",new ge(h,3)),this.setAttribute("normal",new ge(f,3)),this.setAttribute("uv",new ge(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Zs=class i extends Ye{constructor(t=new Or(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,n=1,r=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:o};let a=t.computeFrenetFrames(e,o);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new O,c=new O,h=new pt,f=new O,d=[],u=[],m=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new ge(d,3)),this.setAttribute("normal",new ge(u,3)),this.setAttribute("uv",new ge(m,2));function v(){for(let w=0;w<e;w++)g(w);g(o===!1?e:0),y(),_()}function g(w){f=t.getPointAt(w/e,f);let b=a.normals[w],C=a.binormals[w];for(let A=0;A<=r;A++){let x=A/r*Math.PI*2,M=Math.sin(x),I=-Math.cos(x);c.x=I*b.x+M*C.x,c.y=I*b.y+M*C.y,c.z=I*b.z+M*C.z,c.normalize(),u.push(c.x,c.y,c.z),l.x=f.x+n*c.x,l.y=f.y+n*c.y,l.z=f.z+n*c.z,d.push(l.x,l.y,l.z)}}function _(){for(let w=1;w<=e;w++)for(let b=1;b<=r;b++){let C=(r+1)*(w-1)+(b-1),A=(r+1)*w+(b-1),x=(r+1)*w+b,M=(r+1)*(w-1)+b;p.push(C,A,M),p.push(A,x,M)}}function y(){for(let w=0;w<=e;w++)for(let b=0;b<=r;b++)h.x=w/e,h.y=b/r,m.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new pa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};Pf={clone:gs,merge:en},Yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,si=class extends Li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yp,this.fragmentShader=Zp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gs(t.uniforms),this.uniformsGroups=qp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new se().setHex(r.value);break;case"v2":this.uniforms[n].value=new pt().fromArray(r.value);break;case"v3":this.uniforms[n].value=new O().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Re().fromArray(r.value);break;case"m3":this.uniforms[n].value=new te().fromArray(r.value);break;case"m4":this.uniforms[n].value=new ye().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ga=class extends si{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},hs=class extends Li{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pl,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},_a=class extends Li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},xa=class extends Li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Ui=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],o=e[n-1];n:{t:{let a;e:{i:if(!(t<r)){for(let l=n+2;;){if(r===void 0){if(t<o)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(o=r,r=e[++n],t<r)break t}a=e.length;break e}if(!(t>=o)){let l=e[1];t<l&&(n=2,o=l);for(let c=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=o,o=e[--n-1],t>=o)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(r=e[n],o=e[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,r)}return this.interpolate_(n,o,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,o=t*r;for(let a=0;a!==r;++a)e[a]=n[o+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},va=class extends Ui{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gc,endingEnd:gc}}intervalChanged_(t,e,n){let r=this.parameterPositions,o=t-2,a=t+1,l=r[o],c=r[a];if(l===void 0)switch(this.getSettings_().endingStart){case _c:o=t,l=2*e-n;break;case xc:o=r.length-2,l=e+r[o]-r[o+1];break;default:o=t,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case _c:a=t,c=2*n-e;break;case xc:a=1,c=n+r[1]-r[0];break;default:a=t-1,c=e}let h=(n-e)*.5,f=this.valueSize;this._weightPrev=h/(e-l),this._weightNext=h/(c-n),this._offsetPrev=o*f,this._offsetNext=a*f}interpolate_(t,e,n,r){let o=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,h=c-l,f=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,m=this._weightNext,p=(n-e)/(r-e),v=p*p,g=v*p,_=-u*g+2*u*v-u*p,y=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*p+1,w=(-1-m)*g+(1.5+m)*v+.5*p,b=m*g-m*v;for(let C=0;C!==l;++C)o[C]=_*a[f+C]+y*a[h+C]+w*a[c+C]+b*a[d+C];return o}},ya=class extends Ui{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let o=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,h=c-l,f=(n-e)/(r-e),d=1-f;for(let u=0;u!==l;++u)o[u]=a[h+u]*d+a[c+u]*f;return o}},Ma=class extends Ui{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Sa=class extends Ui{interpolate_(t,e,n,r){let o=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,h=c-l,f=this.inTangents,d=this.outTangents;if(!f||!d){let p=(n-e)/(r-e),v=1-p;for(let g=0;g!==l;++g)o[g]=a[h+g]*v+a[c+g]*p;return o}let u=l*2,m=t-1;for(let p=0;p!==l;++p){let v=a[h+p],g=a[c+p],_=m*u+p*2,y=d[_],w=d[_+1],b=t*u+p*2,C=f[b],A=f[b+1],x=$p(n,e,y,C,r);o[p]=Lf(x,v,w,A,g)}return o}};An=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Is(e,this.TimeBufferType),this.values=Is(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Is(t.times,Array),values:Is(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),Ho(t.settings)&&(n.settings={inTangents:Is(t.settings.inTangents,Array),outTangents:Is(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new va(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Sa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Mr:e=this.InterpolantFactoryMethodDiscrete;break;case sa:e=this.InterpolantFactoryMethodLinear;break;case Yo:e=this.InterpolantFactoryMethodSmooth;break;case mc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mr;case this.InterpolantFactoryMethodLinear:return sa;case this.InterpolantFactoryMethodSmooth:return Yo;case this.InterpolantFactoryMethodBezier:return mc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t;Ho(this.settings)&&(Nu(this.settings.inTangents,t),Nu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;Ho(this.settings)&&(Uu(this.settings.inTangents,t),Uu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,r=n.length,o=0,a=r-1;for(;o!==r&&n[o]<t;)++o;for(;a!==-1&&n[a]>e;)--a;if(++a,o!==0||a!==r){o>=a&&(a=Math.max(a,1),o=a-1);let l=this.getValueSize();this.times=n.slice(o,a),this.values=this.values.slice(o*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,o=n.length;o===0&&(Xt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==o;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){Xt("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(a!==null&&a>c){Xt("KeyframeTrack: Out of order keys.",this,l,c,a),t=!1;break}a=c}if(r!==void 0&&Jd(r))for(let l=0,c=r.length;l!==c;++l){let h=r[l];if(isNaN(h)){Xt("KeyframeTrack: Value is not a valid number.",this,l,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Yo,o=t.length-1,a=1;for(let l=1;l<o;++l){let c=!1,h=t[l],f=t[l+1];if(h!==f&&(l!==1||h!==t[0]))if(r)c=!0;else{let d=l*n,u=d-n,m=d+n;for(let p=0;p!==n;++p){let v=e[d+p];if(v!==e[u+p]||v!==e[m+p]){c=!0;break}}}if(c){if(l!==a){t[a]=t[l];let d=l*n,u=a*n;for(let m=0;m!==n;++m)e[u+m]=e[d+m]}++a}}if(o>0){t[a]=t[o];for(let l=o*n,c=a*n,h=0;h!==n;++h)e[c+h]=e[l+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,Ho(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=sa;Fi=class extends An{constructor(t,e,n){super(t,e,n)}};Fi.prototype.ValueTypeName="bool";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Mr;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;ba=class extends An{constructor(t,e,n,r){super(t,e,n,r)}};ba.prototype.ValueTypeName="color";Ta=class extends An{constructor(t,e,n,r){super(t,e,n,r)}};Ta.prototype.ValueTypeName="number";wa=class extends Ui{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let o=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(n-e)/(r-e),h=t*l;for(let f=h+l;h!==f;h+=4)ei.slerpFlat(o,0,a,h-l,a,h,c);return o}},Wr=class extends An{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new wa(this.times,this.values,this.getValueSize(),t)}};Wr.prototype.ValueTypeName="quaternion";Wr.prototype.InterpolantFactoryMethodSmooth=void 0;Oi=class extends An{constructor(t,e,n){super(t,e,n)}};Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Mr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;Aa=class extends An{constructor(t,e,n,r){super(t,e,n,r)}};Aa.prototype.ValueTypeName="vector";Ea=class{constructor(t,e,n){let r=this,o=!1,a=0,l=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){l++,o===!1&&r.onStart!==void 0&&r.onStart(f,a,l),o=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,l),a===l&&(o=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,d){return h.push(f,d),this},this.removeHandler=function(f){let d=h.indexOf(f);return d!==-1&&h.splice(d,2),this},this.getHandler=function(f){for(let d=0,u=h.length;d<u;d+=2){let m=h[d],p=h[d+1];if(m.global&&(m.lastIndex=0),m.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Df=new Ea,Ra=class{constructor(t){this.manager=t!==void 0?t:Df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,o){n.load(t,r,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ra.DEFAULT_MATERIAL_NAME="__DEFAULT";Js=class extends gn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},$s=class extends Js{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},pc=new ye,Fu=new O,Ou=new O,Xr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ni,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Fu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fu),Ou.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ou),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){pc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(pc,t.coordinateSystem,t.reversedDepth);let o=this._frameExtents,a=r?r.z/o.x:1,l=r?r.w/o.y:1,c=r?r.x/o.x:0,h=r?r.y/o.y:0;t.coordinateSystem===Us||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+h,0,0,.5,.5,0,0,0,1),e.multiply(pc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Wo=new O,Xo=new ei,Jn=new O,qr=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Wo,Xo,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wo,Xo,Jn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let r=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Wo,Xo,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wo,Xo,Jn.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Ii=new O,Bu=new pt,zu=new pt,mn=class extends qr{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ra*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ra*2*Math.atan(Math.tan(Vl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z)}getViewSize(t,e){return this.getViewBounds(t,Bu,zu),e.subVectors(zu,Bu)}setViewOffset(t,e,n,r,o,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Vl*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,o=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;o+=a.offsetX*r/c,e-=a.offsetY*n/h,r*=a.width/c,n*=a.height/h}let l=this.filmOffset;l!==0&&(o+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Sc=class extends Xr{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0}},Yr=class extends Js{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Sc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},yi=class extends qr{constructor(t=-1,e=1,n=1,r=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,o=n-t,a=n+t,l=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=h*this.view.offsetX,a=o+h*this.view.width,l-=f*this.view.offsetY,c=l-f*this.view.height}this.projectionMatrix.makeOrthographic(o,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},bc=class extends Xr{constructor(){super(new yi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bi=class extends Js{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new bc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Ps=-90,Ls=1,Ks=class extends gn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new mn(Ps,Ls,t,e);r.layers=this.layers,this.add(r);let o=new mn(Ps,Ls,t,e);o.layers=this.layers,this.add(o);let a=new mn(Ps,Ls,t,e);a.layers=this.layers,this.add(a);let l=new mn(Ps,Ls,t,e);l.layers=this.layers,this.add(l);let c=new mn(Ps,Ls,t,e);c.layers=this.layers,this.add(c);let h=new mn(Ps,Ls,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,o,a,l,c]=e;for(let h of e)this.remove(h);if(t===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Us)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[o,a,l,c,h,f]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,1,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(d,u,m),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ca=class extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},nh="\\[\\]\\.:\\/",Kp=new RegExp("["+nh+"]","g"),ih="[^"+nh+"]",Qp="[^"+nh.replace("\\.","")+"]",jp=/((?:WC+[\/:])*)/.source.replace("WC",ih),tm=/(WCOD+)?/.source.replace("WCOD",Qp),em=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ih),nm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ih),im=new RegExp("^"+jp+tm+em+nm+"$"),sm=["material","materials","bones","map"],qo=["__proto__","constructor","prototype"],Tc=class{constructor(t,e,n){let r=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,o=n.length;r!==o;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Kp,"")}static parseTrackName(t){let e=im.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let o=n.nodeName.substring(r+1);sm.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(o){for(let a=0;a<o.length;a++){let l=o[a];if(l.name===e||l.uuid===e)return l;let c=n(l.children);if(c)return c}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,o=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(qo.includes(n)||qo.includes(e.objectIndex)||qo.includes(r)||qo.includes(o)){Xt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===h){h=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[r];if(a===void 0){let h=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}if(a[o]===void 0){Xt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=o}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=Tc;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Lv=new Float32Array(1),ku=new ye,Zr=class{constructor(t,e,n=0,r=1/0){this.ray=new Er(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new Bs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Xt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ku.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ku),this}intersectObject(t,e=!0,n=[]){return wc(t,this,n,e),n.sort(Gu),n}intersectObjects(t,e=!0,n=[]){for(let r=0,o=t.length;r<o;r++)wc(t[r],this,n,e);return n.sort(Gu),n}};Ac=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){let o=this.elements;return o[0]=t,o[2]=e,o[1]=n,o[3]=r,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function ed(){let i=null,t=!1,e=null,n=null;function r(o,a){n=i.requestAnimationFrame(r),e(o,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function dm(i){let t=new WeakMap;function e(c,h){let f=c.array,d=c.usage,u=f.byteLength,m=i.createBuffer();i.bindBuffer(h,m),i.bufferData(h,f,d),c.onUploadCallback();let p;if(f instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)p=i.HALF_FLOAT;else if(f instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)p=i.SHORT;else if(f instanceof Uint32Array)p=i.UNSIGNED_INT;else if(f instanceof Int32Array)p=i.INT;else if(f instanceof Int8Array)p=i.BYTE;else if(f instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:m,type:p,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,h,f){let d=h.array,u=h.updateRanges;if(i.bindBuffer(f,c),u.length===0)i.bufferSubData(f,0,d);else{u.sort(r);let m=0;for(let p=1;p<u.length;p++){let v=u[m],g=u[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++m,u[m]=g)}u.length=m+1;for(let p=0,v=u.length;p<v;p++){let g=u[p];i.bufferSubData(f,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function r(c,h){return c.start-h.start}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=t.get(c);h&&(i.deleteBuffer(h.buffer),t.delete(c))}function l(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=t.get(c);(!d||d.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let f=t.get(c);if(f===void 0)t.set(c,e(c,h));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,c,h),f.version=c.version}}return{get:o,remove:a,update:l}}function vl(i,t,e){return new oo(i,{minFilter:ps,generateMipmaps:t,type:Gn,colorSpace:Sr,depthBuffer:e})}function ir(i,t,e){return new si({name:i,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:un,blending:fs,depthTest:!1,depthWrite:!1})}function Nf(i){return ir(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Uf(i){return ir(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function J0(){return ir("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function K0(i,t,e,n,r,o){let a=new se(0),l=r===!0?0:1,c,h,f=null,d=0,u=null,m=new WeakMap,p=null;function v(C){let A=C.isScene===!0?C.background:null;if(A&&A.isTexture){let x=A.mapping;(x===Mi||x===ki||x===$r||x===Kr)&&C.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=g(C):A=t.get(A)}return A}function g(C){let A=C.background,x=m.get(C);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},m.set(C,x));let M=C.backgroundBlurriness;if(x.texture!==A||x.version!==A.pmremVersion||x.blurriness!==M){let I=A.image;if(!(I&&(A.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new lh(i)),x.renderTarget=p.fromTexture(A,M,x.renderTarget),x.texture!==A&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),A.addEventListener("dispose",x.onTextureDispose),x.texture=A),x.version=A.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function _(C){let A=!1,x=v(C);x===null?w(a,l):x&&x.isColor&&(w(x,1),A=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(C,A){let x=v(A);x&&x.isCubeTexture?(h===void 0&&(h=new _n(new ii(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:gs(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,I,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($0.makeRotationFromEuler(A.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(nd),h.material.toneMapped=me.getTransfer(x.colorSpace)!==Se,(f!==x||d!==x.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,f=x,d=x.version,u=i.toneMapping),h.layers.enableAll(),C.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new _n(new as(2,2),new si({name:"BackgroundMaterial",uniforms:gs(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=me.getTransfer(x.colorSpace)!==Se,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||d!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=x,d=x.version,u=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null))}function w(C,A){C.getRGB(gl,eh(i)),e.buffers.color.setClear(gl.r,gl.g,gl.b,A,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),m=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(C,A=1){a.set(C),l=A,w(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(C){l=C,w(a,l)},render:_,addToRenderList:y,dispose:b}}function Q0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null),o=r,a=!1;function l(P,z,F,N,U){let k=!1,G=d(P,N,F,z);o!==G&&(o=G,h(o.object)),k=m(P,N,F,U),k&&p(P,N,F,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,b(P,z,F,N),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return i.createVertexArray()}function h(P){return i.bindVertexArray(P)}function f(P){return i.deleteVertexArray(P)}function d(P,z,F,N){let U=N.wireframe===!0,k=n[z.id];k===void 0&&(k={},n[z.id]=k);let G=P.isInstancedMesh===!0?P.id:0,K=k[G];K===void 0&&(K={},k[G]=K);let q=K[F.id];q===void 0&&(q={},K[F.id]=q);let j=q[U];return j===void 0&&(j=u(c()),q[U]=j),j}function u(P){let z=[],F=[],N=[];for(let U=0;U<e;U++)z[U]=0,F[U]=0,N[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:F,attributeDivisors:N,object:P,attributes:{},index:null}}function m(P,z,F,N){let U=o.attributes,k=z.attributes,G=0,K=F.getAttributes();for(let q in K)if(K[q].location>=0){let ft=U[q],it=k[q];if(it===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(it=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(it=P.instanceColor)),ft===void 0||ft.attribute!==it||it&&ft.data!==it.data)return!0;G++}return o.attributesNum!==G||o.index!==N}function p(P,z,F,N){let U={},k=z.attributes,G=0,K=F.getAttributes();for(let q in K)if(K[q].location>=0){let ft=k[q];ft===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(ft=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(ft=P.instanceColor));let it={};it.attribute=ft,ft&&ft.data&&(it.data=ft.data),U[q]=it,G++}o.attributes=U,o.attributesNum=G,o.index=N}function v(){let P=o.newAttributes;for(let z=0,F=P.length;z<F;z++)P[z]=0}function g(P){_(P,0)}function _(P,z){let F=o.newAttributes,N=o.enabledAttributes,U=o.attributeDivisors;F[P]=1,N[P]===0&&(i.enableVertexAttribArray(P),N[P]=1),U[P]!==z&&(i.vertexAttribDivisor(P,z),U[P]=z)}function y(){let P=o.newAttributes,z=o.enabledAttributes;for(let F=0,N=z.length;F<N;F++)z[F]!==P[F]&&(i.disableVertexAttribArray(F),z[F]=0)}function w(P,z,F,N,U,k,G){G===!0?i.vertexAttribIPointer(P,z,F,U,k):i.vertexAttribPointer(P,z,F,N,U,k)}function b(P,z,F,N){v();let U=N.attributes,k=F.getAttributes(),G=z.defaultAttributeValues;for(let K in k){let q=k[K];if(q.location>=0){let j=U[K];if(j===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&(j=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&(j=P.instanceColor)),j!==void 0){let ft=j.normalized,it=j.itemSize,ct=t.get(j);if(ct===void 0)continue;let X=ct.buffer,dt=ct.type,wt=ct.bytesPerElement,Bt=dt===i.INT||dt===i.UNSIGNED_INT||j.gpuType===Pa;if(j.isInterleavedBufferAttribute){let rt=j.data,ut=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,nt=j.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let Dt=0;Dt<q.locationSize;Dt++)_(q.location+Dt,rt.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Dt=0;Dt<q.locationSize;Dt++)g(q.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Dt=0;Dt<q.locationSize;Dt++)w(q.location+Dt,it/q.locationSize,dt,ft,ut*wt,(nt+it/q.locationSize*Dt)*wt,Bt)}else{if(j.isInstancedBufferAttribute){for(let rt=0;rt<q.locationSize;rt++)_(q.location+rt,j.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let rt=0;rt<q.locationSize;rt++)g(q.location+rt);i.bindBuffer(i.ARRAY_BUFFER,X);for(let rt=0;rt<q.locationSize;rt++)w(q.location+rt,it/q.locationSize,dt,ft,it*wt,it/q.locationSize*rt*wt,Bt)}}else if(G!==void 0){let ft=G[K];if(ft!==void 0)switch(ft.length){case 2:i.vertexAttrib2fv(q.location,ft);break;case 3:i.vertexAttrib3fv(q.location,ft);break;case 4:i.vertexAttrib4fv(q.location,ft);break;default:i.vertexAttrib1fv(q.location,ft)}}}}y()}function C(){I();for(let P in n){let z=n[P];for(let F in z){let N=z[F];for(let U in N){let k=N[U];for(let G in k)f(k[G].object),delete k[G];delete N[U]}}delete n[P]}}function A(P){if(n[P.id]===void 0)return;let z=n[P.id];for(let F in z){let N=z[F];for(let U in N){let k=N[U];for(let G in k)f(k[G].object),delete k[G];delete N[U]}}delete n[P.id]}function x(P){for(let z in n){let F=n[z];for(let N in F){let U=F[N];if(U[P.id]===void 0)continue;let k=U[P.id];for(let G in k)f(k[G].object),delete k[G];delete U[P.id]}}}function M(P){for(let z in n){let F=n[z],N=P.isInstancedMesh===!0?P.id:0,U=F[N];if(U!==void 0){for(let k in U){let G=U[k];for(let K in G)f(G[K].object),delete G[K];delete U[k]}delete F[N],Object.keys(F).length===0&&delete n[z]}}}function I(){E(),a=!0,o!==r&&(o=r,h(o.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:I,resetDefaultState:E,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function j0(i,t,e){let n;function r(c){n=c}function o(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function l(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let u=0;for(let m=0;m<f;m++)u+=h[m];e.update(u,n,1)}this.setMode=r,this.render=o,this.renderInstances=a,this.renderMultiDraw=l}function t_(i,t,e,n){let r;function o(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(x){return!(x!==Vn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let M=x===Gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==xn&&x!==fn&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",f=c(h);f!==h&&(Jt("WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:b,maxSamples:C,samples:A}}function e_(i){let t=this,e=null,n=0,r=!1,o=!1,a=new Tn,l=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||n!==0||r;return r=u,n=d.length,m},this.beginShadows=function(){o=!0,f(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,u){e=f(d,u,0)},this.setState=function(d,u,m){let p=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,_=i.get(d);if(!r||p===null||p.length===0||o&&!g)o?f(null):h();else{let y=o?0:n,w=y*4,b=_.clippingState||null;c.value=b,b=f(p,u,w,m);for(let C=0;C!==w;++C)b[C]=e[C];_.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(d,u,m,p){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=c.value,p!==!0||g===null){let _=m+v*4,y=u.matrixWorldInverse;l.getNormalMatrix(y),(g===null||g.length<_)&&(g=new Float32Array(_));for(let w=0,b=m;w!==v;++w,b+=4)a.copy(d[w]).applyMatrix4(y,l),a.normal.toArray(g,b),g[b+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function a_(){return ir("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${id}u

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
	`)}function l_(){return ir("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sd}},`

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
	`)}function c_(){return ir("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${i_}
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
	`)}function h_(i){let t=new WeakMap,e=new WeakMap,n=null;function r(u,m=!1){return u==null?null:m?a(u):o(u)}function o(u){if(u&&u.isTexture){let m=u.mapping;if(m===$r||m===Kr)if(t.has(u)){let p=t.get(u).texture;return l(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let v=new oo(p.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",h),l(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,p=m===$r||m===Kr,v=m===Mi||m===ki;if(p||v){let g=e.get(u),_=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==_)return n===null&&(n=new yl(i)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let y=u.image;return p&&y&&y.height>0||v&&y&&c(y)?(n===null&&(n=new yl(i)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",f),g.texture):null}}}return u}function l(u,m){return m===$r?u.mapping=Mi:m===Kr&&(u.mapping=ki),u}function c(u){let m=0,p=6;for(let v=0;v<p;v++)u[v]!==void 0&&m++;return m===p}function h(u){let m=u.target;m.removeEventListener("dispose",h);let p=t.get(m);p!==void 0&&(t.delete(m),p.dispose())}function f(u){let m=u.target;m.removeEventListener("dispose",f);let p=e.get(m);p!==void 0&&(e.delete(m),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:d}}function u_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&Kn("WebGLRenderer: "+n+" extension not supported."),r}}}function f_(i,t,e,n){let r={},o=new WeakMap,a=new FinalizationRegistry(p=>delete r[p]);function l(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",l),delete r[p.id],a.unregister(p);let v=o.get(p);v&&(t.remove(v),o.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function h(p,v){return r[v.id]!==void 0||(v.addEventListener("dispose",l),r[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function f(p){let v=p.attributes;for(let g in v)t.update(v[g],i.ARRAY_BUFFER)}function d(p){let v=p.index,g=p.attributes.position,_=0;if(g===void 0)return;let y=v!==null?v.count:g.count-1,w=g.count>=65535?Gs:ks,b=new w(Math.ceil(y/3)*6,1),C=b.array;if(v!==null){let x=v.array;_=v.version;for(let M=0,I=0;M<y;M+=3){let E=x[M+0],P=x[M+1],z=x[M+2];C[I++]=E,C[I++]=P,C[I++]=P,C[I++]=z,C[I++]=z,C[I++]=E}}else{_=g.version;for(let x=0,M=0;x<y;x+=3){let I=x+0,E=x+1,P=x+2;C[M++]=I,C[M++]=E,C[M++]=E,C[M++]=P,C[M++]=P,C[M++]=I}}b.version=_;let A=o.get(p);A&&t.remove(A),o.set(p,b)}function u(p){let v=o.get(p);if(v){let g=p.index;g!==null&&v.version<g.version&&d(p)}else d(p);return o.get(p)}function m(){for(let p in r){let v=r[p].deref();v!==void 0&&c(v)}}return{get:h,update:f,getWireframeAttribute:u,dispose:m}}function d_(i,t,e){let n;function r(d){n=d}let o,a;function l(d){o=d.type,a=d.bytesPerElement}function c(d,u){i.drawElements(n,u,o,d*a),e.update(u,n,1)}function h(d,u,m){m!==0&&(i.drawElementsInstanced(n,u,o,d*a,m),e.update(u,n,m))}function f(d,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,o,d,0,m);let v=0;for(let g=0;g<m;g++)v+=u[g];e.update(v,n,1)}this.setMode=r,this.setIndex=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=f}function p_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(o/3);break;case i.LINES:e.lines+=l*(o/2);break;case i.LINE_STRIP:e.lines+=l*(o-1);break;case i.LINE_LOOP:e.lines+=l*o;break;case i.POINTS:e.points+=l*o;break;default:Xt("WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function m_(i,t,e){let n=new WeakMap,r=new Re;function o(a,l,c){let h=a.morphTargetInfluences,f=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=f!==void 0?f.length:0,u=n.get(l);if(u===void 0||u.count!==d){let I=function(){x.dispose(),n.delete(l),l.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let m=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,v=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],_=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],w=0;m===!0&&(w=1),p===!0&&(w=2),v===!0&&(w=3);let b=l.attributes.position.count*w,C=1;b>t.maxTextureSize&&(C=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let A=new Float32Array(b*C*4*d),x=new wr(A,b,C,d);x.type=fn,x.needsUpdate=!0;let M=w*4;for(let E=0;E<d;E++){let P=g[E],z=_[E],F=y[E],N=b*C*4*E;for(let U=0;U<P.count;U++){let k=U*M;m===!0&&(r.fromBufferAttribute(P,U),A[N+k+0]=r.x,A[N+k+1]=r.y,A[N+k+2]=r.z,A[N+k+3]=0),p===!0&&(r.fromBufferAttribute(z,U),A[N+k+4]=r.x,A[N+k+5]=r.y,A[N+k+6]=r.z,A[N+k+7]=0),v===!0&&(r.fromBufferAttribute(F,U),A[N+k+8]=r.x,A[N+k+9]=r.y,A[N+k+10]=r.z,A[N+k+11]=F.itemSize===4?r.w:1)}}u={count:d,texture:x,size:new pt(b,C)},n.set(l,u),l.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let v=0;v<h.length;v++)m+=h[v];let p=l.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:o}}function g_(i,t,e,n,r){let o=new WeakMap;function a(h){let f=r.render.frame,d=h.geometry,u=t.get(h,d);if(o.get(u)!==f&&(t.update(u),o.set(u,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),o.get(h)!==f&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),o.set(h,f))),h.isSkinnedMesh){let m=h.skeleton;o.get(m)!==f&&(m.update(),o.set(m,f))}return u}function l(){o=new WeakMap}function c(h){let f=h.target;f.removeEventListener("dispose",c),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:l}}function x_(i,t,e,n,r,o){let a=new hn(t,e,{type:i,depthBuffer:r,stencilBuffer:o,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,h=null,f=new Ye;f.setAttribute("position",new ge([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new ge([0,2,0,0,2,0],2));let d=new ga({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new _n(f,d),m=new yi(-1,1,1,-1,0,1),p=null,v=null,g=!1,_,y=null,w=[],b=!1,C=performance.now();this.setSize=function(A,x){a.setSize(A,x),l!==null&&l.setSize(A,x),c!==null&&c.setSize(A,x);for(let M=0;M<w.length;M++){let I=w[M];I.setSize&&I.setSize(A,x)}},this.setEffects=function(A){w=A,b=w.length>0&&w[0].isRenderPass===!0;let x=a.width,M=a.height;w.length>0&&l===null&&(l=new hn(x,M,{type:Gn,depthBuffer:!1,stencilBuffer:!1}),c=new hn(x,M,{type:Gn,depthBuffer:!1,stencilBuffer:!1}));let I=r===!0&&w.some(E=>E.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&h===null&&(h=new vi(x,M),o===!0&&(h.format=oi,h.type=ms)),a.dispose(),a.depthTexture=I?h:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let E=0;E<w.length;E++){let P=w[E];P.setSize&&P.setSize(x,M),I&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(h)}},this.begin=function(A,x){if(g||A.toneMapping===ri&&w.length===0)return!1;if(y=x,x!==null){let M=x.width,I=x.height;(a.width!==M||a.height!==I)&&this.setSize(M,I)}return b===!1&&A.setRenderTarget(a),_=A.toneMapping,A.toneMapping=ri,!0},this.hasRenderPass=function(){return b},this.end=function(A){A.toneMapping=_,g=!0;let x=performance.now(),M=(x-C)/1e3;C=x;let I=a,E=l;for(let P=0;P<w.length;P++){let z=w[P];z.enabled!==!1&&(z.render(A,E,I,M),z.needsSwap!==!1&&(I=E,E=E===l?c:l))}if(p!==A.outputColorSpace||v!==A.toneMapping){p=A.outputColorSpace,v=A.toneMapping,d.defines={},me.getTransfer(p)===Se&&(d.defines.SRGB_TRANSFER="");let P=__[v];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,A.setRenderTarget(y),A.render(u,m),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),f.dispose(),d.dispose()}}function sr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,o=Bf[r];if(o===void 0&&(o=new Float32Array(r),Bf[r]=o),t!==0){n.toArray(o,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(o,l)}return o}function He(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Sl(i,t){let e=zf[t];e===void 0&&(e=new Int32Array(t),zf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function v_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function M_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function S_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function b_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(He(e,n))return;Vf.set(n),i.uniformMatrix2fv(this.addr,!1,Vf),We(e,n)}}function T_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(He(e,n))return;Gf.set(n),i.uniformMatrix3fv(this.addr,!1,Gf),We(e,n)}}function w_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(He(e,n))return;kf.set(n),i.uniformMatrix4fv(this.addr,!1,kf),We(e,n)}}function A_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function E_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function R_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function C_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function I_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function P_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function D_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function bl(i){return i.version===0&&(i.compareFunction=$c,i.needsUpdate=!0),i}function N_(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let o;this.type===i.SAMPLER_2D_SHADOW?o=bl(od):o=rd,e.setTexture2D(t||o,r)}function U_(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||cd,r)}function F_(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let o;this.type===i.SAMPLER_CUBE_SHADOW?o=bl(ad):o=hd,e.setTextureCube(t||o,r)}function O_(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||ld,r)}function B_(i){switch(i){case 5126:return v_;case 35664:return y_;case 35665:return M_;case 35666:return S_;case 35674:return b_;case 35675:return T_;case 35676:return w_;case 5124:case 35670:return A_;case 35667:case 35671:return E_;case 35668:case 35672:return R_;case 35669:case 35673:return C_;case 5125:return I_;case 36294:return P_;case 36295:return L_;case 36296:return D_;case 35678:case 36198:case 36298:case 36306:case 35682:return N_;case 35679:case 36299:case 36307:return U_;case 35680:case 36300:case 36308:case 36293:return F_;case 36289:case 36303:case 36311:case 36292:return O_}}function z_(i,t){i.uniform1fv(this.addr,t)}function k_(i,t){let e=sr(t,this.size,2);i.uniform2fv(this.addr,e)}function G_(i,t){let e=sr(t,this.size,3);i.uniform3fv(this.addr,e)}function V_(i,t){let e=sr(t,this.size,4);i.uniform4fv(this.addr,e)}function H_(i,t){let e=sr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function W_(i,t){let e=sr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function X_(i,t){let e=sr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function q_(i,t){i.uniform1iv(this.addr,t)}function Y_(i,t){i.uniform2iv(this.addr,t)}function Z_(i,t){i.uniform3iv(this.addr,t)}function J_(i,t){i.uniform4iv(this.addr,t)}function $_(i,t){i.uniform1uiv(this.addr,t)}function K_(i,t){i.uniform2uiv(this.addr,t)}function Q_(i,t){i.uniform3uiv(this.addr,t)}function j_(i,t){i.uniform4uiv(this.addr,t)}function tx(i,t,e){let n=this.cache,r=t.length,o=Sl(e,r);He(n,o)||(i.uniform1iv(this.addr,o),We(n,o));let a;this.type===i.SAMPLER_2D_SHADOW?a=bl(od):a=rd;for(let l=0;l!==r;++l)e.setTexture2D(t[l]||a,o[l])}function ex(i,t,e){let n=this.cache,r=t.length,o=Sl(e,r);He(n,o)||(i.uniform1iv(this.addr,o),We(n,o));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||cd,o[a])}function nx(i,t,e){let n=this.cache,r=t.length,o=Sl(e,r);He(n,o)||(i.uniform1iv(this.addr,o),We(n,o));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=bl(ad):a=hd;for(let l=0;l!==r;++l)e.setTextureCube(t[l]||a,o[l])}function ix(i,t,e){let n=this.cache,r=t.length,o=Sl(e,r);He(n,o)||(i.uniform1iv(this.addr,o),We(n,o));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||ld,o[a])}function sx(i){switch(i){case 5126:return z_;case 35664:return k_;case 35665:return G_;case 35666:return V_;case 35674:return H_;case 35675:return W_;case 35676:return X_;case 5124:case 35670:return q_;case 35667:case 35671:return Y_;case 35668:case 35672:return Z_;case 35669:case 35673:return J_;case 5125:return $_;case 36294:return K_;case 36295:return Q_;case 36296:return j_;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return ex;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}}function Hf(i,t){i.seq.push(t),i.map[t.id]=t}function rx(i,t,e){let n=i.name,r=n.length;for(oh.lastIndex=0;;){let o=oh.exec(n),a=oh.lastIndex,l=o[1],c=o[2]==="]",h=o[3];if(c&&(l=l|0),h===void 0||h==="["&&a+2===r){Hf(e,h===void 0?new ch(l,i,t):new hh(l,i,t));break}else{let d=e.map[l];d===void 0&&(d=new uh(l),Hf(e,d)),e=d}}}function Wf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function lx(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let a=r;a<o;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}function cx(i){me._getMatrix(Xf,me.workingColorSpace,i);let t=`mat3( ${Xf.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case br:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function qf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),o=(i.getShaderInfoLog(t)||"").trim();if(n&&o==="")return"";let a=/ERROR: 0:(\d+)/.exec(o);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+o+`

`+lx(i.getShaderSource(t),l)}else return o}function hx(i,t){let e=cx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function fx(i,t){let e=ux[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function dx(){me.getLuminanceCoefficients(_l);let i=_l.x.toFixed(4),t=_l.y.toFixed(4),e=_l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function px(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function mx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function gx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let o=i.getActiveAttrib(t,r),a=o.name,l=1;o.type===i.FLOAT_MAT2&&(l=2),o.type===i.FLOAT_MAT3&&(l=3),o.type===i.FLOAT_MAT4&&(l=4),e[a]={type:o.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function ro(i){return i!==""}function Yf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Zf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function fh(i){return i.replace(_x,xx)}function xx(i,t){let e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return fh(e)}function Jf(i){return i.replace(vx,yx)}function yx(i,t,e,n){let r="";for(let o=parseInt(t);o<parseInt(e);o++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function $f(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Sx(i){return Mx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Tx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":bx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Ax(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":wx[i.combine]||"ENVMAP_BLENDING_NONE"}function Ex(i,t,e,n){let r=i.getContext(),o=e.defines,a=e.vertexShader,l=e.fragmentShader,c=Sx(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Tx(e),d=Ax(e),u=px(e),m=mx(o),p=r.createProgram(),v,g,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ro).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ro).join(`
`),g.length>0&&(g+=`
`)):(v=[$f(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),g=[$f(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?ce.tonemapping_pars_fragment:"",e.toneMapping!==ri?fx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,hx("linearToOutputTexel",e.outputColorSpace),dx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ro).join(`
`)),a=fh(a),a=Yf(a,e),a=Zf(a,e),l=fh(l),l=Yf(l,e),l=Zf(l,e),a=Jf(a),l=Jf(l),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===Kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=_+v+a,w=_+g+l,b=Wf(r,r.VERTEX_SHADER,y),C=Wf(r,r.FRAGMENT_SHADER,w);r.attachShader(p,b),r.attachShader(p,C),e.index0AttributeName!==void 0?r.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function A(E){if(i.debug.checkShaderErrors){let P=r.getProgramInfoLog(p)||"",z=r.getShaderInfoLog(b)||"",F=r.getShaderInfoLog(C)||"",N=P.trim(),U=z.trim(),k=F.trim(),G=!0,K=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,p,b,C);else{let q=qf(r,b,"vertex"),j=qf(r,C,"fragment");Xt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+N+`
`+q+`
`+j)}else N!==""?Jt("WebGLProgram: Program Info Log:",N):(U===""||k==="")&&(K=!1);K&&(E.diagnostics={runnable:G,programLog:N,vertexShader:{log:U,prefix:v},fragmentShader:{log:k,prefix:g}})}r.deleteShader(b),r.deleteShader(C),x=new nr(r,p),M=gx(r,p)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(p,ox)),I},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ax++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=C,this}function Cx(i){return i===Gi||i===no||i===io}function Ix(i,t,e,n,r,o){let a=new Bs,l=new dh,c=new Set,h=[],f=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,M,I,E,P,z){let F=E.fog,N=P.geometry,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=t.get(x.envMap||U,k),K=u[x.type],q=n.precision;x.precision!==null&&(q=n.getMaxPrecision(x.precision),q!==x.precision&&Jt("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let j=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ft=j!==void 0?j.length:0,it=0;N.morphAttributes.position!==void 0&&(it=1),N.morphAttributes.normal!==void 0&&(it=2),N.morphAttributes.color!==void 0&&(it=3);let ct,X,dt,wt;if(K){let Ct=li[K];ct=Ct.vertexShader,X=Ct.fragmentShader}else{ct=x.vertexShader,X=x.fragmentShader;let Ct=l.getVertexShaderStage(x),le=l.getFragmentShaderStage(x);l.update(x,Ct,le),dt=Ct.id,wt=le.id}let Bt=i.getRenderTarget(),rt=i.state.buffers.depth.getReversed(),ut=P.isInstancedMesh===!0,nt=P.isBatchedMesh===!0,Dt=!!x.map,jt=!!x.matcap,qt=!!G,et=qt&&G.isPMREMTexture===!0,vt=!!x.aoMap,ht=!!x.lightMap,Pt=!!x.bumpMap&&x.wireframe===!1,gt=!!x.normalMap,Yt=!!x.displacementMap,Mt=!!x.emissiveMap,ee=!!x.metalnessMap,ne=!!x.roughnessMap,oe=x.anisotropy>0,D=x.clearcoat>0,Me=x.diffuseRoughness>0,Kt=x.dispersion>0,de=x.retroreflectivity>0,lt=x.iridescence>0,Te=x.sheen>0,Vt=x.transmission>0,Ht=oe&&!!x.anisotropyMap,R=D&&!!x.clearcoatMap,S=D&&!!x.clearcoatNormalMap,V=D&&!!x.clearcoatRoughnessMap,st=Me&&!!x.diffuseRoughnessMap,tt=lt&&!!x.iridescenceMap,yt=lt&&!!x.iridescenceThicknessMap,St=Te&&!!x.sheenColorMap,Z=Te&&!!x.sheenRoughnessMap,J=!!x.specularMap,_t=!!x.specularColorMap,Ut=!!x.specularIntensityMap,L=Vt&&!!x.transmissionMap,Q=Vt&&!!x.thicknessMap,ot=!!x.gradientMap,xt=!!x.alphaMap,At=x.alphaTest>0,Rt=!!x.alphaHash,Zt=!!x.extensions,at=ri;x.toneMapped&&(Bt===null||Bt.isXRRenderTarget===!0)&&(at=i.toneMapping);let ae=et?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Gt={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:ct,fragmentShader:X,defines:x.defines,customVertexShaderID:dt,customFragmentShaderID:wt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:nt,batchingColor:nt&&P._colorsTexture!==null,instancing:ut,instancingColor:ut&&P.instanceColor!==null,instancingMorph:ut&&P.morphTexture!==null,outputColorSpace:Bt===null?i.outputColorSpace:Bt.isXRRenderTarget===!0?Bt.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Dt,matcap:jt,envMap:qt,envMapMode:qt&&G.mapping,envMapPMREM:et,envMapMaxLod:et?ae.length-1:null,envMapSize:et?ae[0].width:null,aoMap:vt,lightMap:ht,bumpMap:Pt,normalMap:gt,displacementMap:Yt,emissiveMap:Mt,normalMapObjectSpace:gt&&x.normalMapType===pf,normalMapTangentSpace:gt&&x.normalMapType===pl,packedNormalMap:gt&&x.normalMapType===pl&&Cx(x.normalMap.format),metalnessMap:ee,roughnessMap:ne,anisotropy:oe,anisotropyMap:Ht,clearcoat:D,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:V,diffuseRoughness:Me,diffuseRoughnessMap:st,dispersion:Kt,retroreflection:de,iridescence:lt,iridescenceMap:tt,iridescenceThicknessMap:yt,sheen:Te,sheenColorMap:St,sheenRoughnessMap:Z,specularMap:J,specularColorMap:_t,specularIntensityMap:Ut,transmission:Vt,transmissionMap:L,thicknessMap:Q,gradientMap:ot,opaque:x.transparent===!1&&x.blending===js&&x.alphaToCoverage===!1,alphaMap:xt,alphaTest:At,alphaHash:Rt,combine:x.combine,mapUv:Dt&&m(x.map.channel),aoMapUv:vt&&m(x.aoMap.channel),lightMapUv:ht&&m(x.lightMap.channel),bumpMapUv:Pt&&m(x.bumpMap.channel),normalMapUv:gt&&m(x.normalMap.channel),displacementMapUv:Yt&&m(x.displacementMap.channel),emissiveMapUv:Mt&&m(x.emissiveMap.channel),metalnessMapUv:ee&&m(x.metalnessMap.channel),roughnessMapUv:ne&&m(x.roughnessMap.channel),anisotropyMapUv:Ht&&m(x.anisotropyMap.channel),clearcoatMapUv:R&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&m(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&m(x.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:St&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&m(x.sheenRoughnessMap.channel),specularMapUv:J&&m(x.specularMap.channel),specularColorMapUv:_t&&m(x.specularColorMap.channel),specularIntensityMapUv:Ut&&m(x.specularIntensityMap.channel),transmissionMapUv:L&&m(x.transmissionMap.channel),thicknessMapUv:Q&&m(x.thicknessMap.channel),alphaMapUv:xt&&m(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(gt||oe),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!N.attributes.uv&&(Dt||xt),fog:!!F,useFog:x.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&gt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:rt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:it,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,decodeVideoTexture:Dt&&x.map.isVideoTexture===!0&&me.getTransfer(x.map.colorSpace)===Se,decodeVideoTextureEmissive:Mt&&x.emissiveMap.isVideoTexture===!0&&me.getTransfer(x.emissiveMap.colorSpace)===Se,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===In,flipSided:x.side===un,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Zt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&x.extensions.multiDraw===!0||nt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Gt.vertexUv1s=c.has(1),Gt.vertexUv2s=c.has(2),Gt.vertexUv3s=c.has(3),c.clear(),Gt}function v(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)M.push(I),M.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(g(M,x),_(M,x)),M.push(x.customProgramCacheKey),M.join()}function g(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function _(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let M=u[x.type],I;if(M){let E=li[M];I=Pf.clone(E.uniforms)}else I=x.uniforms;return I}function w(x,M){let I=f.get(M);return I!==void 0?++I.usedTimes:(I=new Ex(i,M,x,r),h.push(I),f.set(M,I)),I}function b(x){if(--x.usedTimes===0){let M=h.indexOf(x);h[M]=h[h.length-1],h.pop(),f.delete(x.cacheKey),x.destroy()}}function C(x){l.remove(x)}function A(){l.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:w,releaseProgram:b,releaseShaderCache:C,programs:h,dispose:A}}function Px(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function r(a,l,c){i.get(a)[l]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:o}}function Lx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Kf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Qf(){let i=[],t=0,e=[],n=[],r=[];function o(){t=0,e.length=0,n.length=0,r.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function l(u,m,p,v,g,_){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:m,material:p,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:_},i[t]=y):(y.id=u.id,y.object=u,y.geometry=m,y.material=p,y.materialVariant=a(u),y.groupOrder=v,y.renderOrder=u.renderOrder,y.z=g,y.group=_),t++,y}function c(u,m,p,v,g,_,y){y.reversedDepth===!0&&(g=-g);let w=l(u,m,p,v,g,_);p.transmission>0?n.push(w):p.transparent===!0?r.push(w):e.push(w)}function h(u,m,p,v,g,_){let y=l(u,m,p,v,g,_);p.transmission>0?n.unshift(y):p.transparent===!0?r.unshift(y):e.unshift(y)}function f(u,m){e.length>1&&e.sort(u||Lx),n.length>1&&n.sort(m||Kf),r.length>1&&r.sort(m||Kf)}function d(){for(let u=t,m=i.length;u<m;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:r,init:o,push:c,unshift:h,finish:d,sort:f}}function Dx(){let i=new WeakMap;function t(n,r){let o=i.get(n),a;return o===void 0?(a=new Qf,i.set(n,[a])):r>=o.length?(a=new Qf,o.push(a)):a=o[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Nx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new se};break;case"SpotLight":e={position:new O,direction:new O,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function Ux(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function Ox(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Bx(i){let t=new Nx,e=Ux(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new O,o=new ye,a=new ye;function l(h){let f=0,d=0,u=0,m=0,p=0,v=0,g=0,_=0,y=0,w=0,b=0,C=0,A=0,x=0,M=0,I=0;h.sort(Ox);for(let P=0,z=h.length;P<z;P++){let F=h[P],N=F.color,U=F.intensity,k=F.distance,G=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Gi?G=F.shadow.map.texture:G=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)f+=N.r*U,d+=N.g*U,u+=N.b*U;else if(F.isSunLight){let K=t.get(F);if(K.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let q=F.shadow,j=e.get(F);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[p]=j,n.sunShadowMap[p]=G;let ft=q.getViewportCount();for(let it=0;it<ft;it++)n.sunShadowMatrix[v+it]=q.getMatrix(it),n.sunShadowCascade[v+it]=q._cascadeData[it];v+=ft,p++}n.sun[m]=K,m++}else if(F.isDirectionalLight){let K=t.get(F);if(K.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let q=F.shadow,j=e.get(F);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,n.directionalShadow[g]=j,n.directionalShadowMap[g]=G,n.directionalShadowMatrix[g]=F.shadow.matrix,C++}n.directional[g]=K,g++}else if(F.isSpotLight){let K=t.get(F);K.position.setFromMatrixPosition(F.matrixWorld),K.color.copy(N).multiplyScalar(U),K.distance=k,K.coneCos=Math.cos(F.angle),K.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),K.decay=F.decay,n.spot[y]=K;let q=F.shadow;if(F.map&&(n.spotLightMap[M]=F.map,M++,q.updateMatrices(F),F.castShadow&&I++),n.spotLightMatrix[y]=q.matrix,F.castShadow){let j=e.get(F);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,n.spotShadow[y]=j,n.spotShadowMap[y]=G,x++}y++}else if(F.isRectAreaLight){let K=t.get(F);K.color.copy(N).multiplyScalar(U),K.halfWidth.set(F.width*.5,0,0),K.halfHeight.set(0,F.height*.5,0),n.rectArea[w]=K,w++}else if(F.isPointLight){let K=t.get(F);if(K.color.copy(F.color).multiplyScalar(F.intensity),K.distance=F.distance,K.decay=F.decay,F.castShadow){let q=F.shadow,j=e.get(F);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,j.shadowCameraNear=q.camera.near,j.shadowCameraFar=q.camera.far,n.pointShadow[_]=j,n.pointShadowMap[_]=G,n.pointShadowMatrix[_]=F.shadow.matrix,A++}n.point[_]=K,_++}else if(F.isHemisphereLight){let K=t.get(F);K.skyColor.copy(F.color).multiplyScalar(U),K.groundColor.copy(F.groundColor).multiplyScalar(U),n.hemi[b]=K,b++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=u;let E=n.hash;(E.sunLength!==m||E.directionalLength!==g||E.pointLength!==_||E.spotLength!==y||E.rectAreaLength!==w||E.hemiLength!==b||E.numSunShadows!==p||E.numDirectionalShadows!==C||E.numPointShadows!==A||E.numSpotShadows!==x||E.numSpotMaps!==M)&&(n.sun.length=m,n.directional.length=g,n.spot.length=y,n.rectArea.length=w,n.point.length=_,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-I,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=I,E.sunLength=m,E.directionalLength=g,E.pointLength=_,E.spotLength=y,E.rectAreaLength=w,E.hemiLength=b,E.numSunShadows=p,E.numDirectionalShadows=C,E.numPointShadows=A,E.numSpotShadows=x,E.numSpotMaps=M,n.version=Fx++)}function c(h,f){let d=0,u=0,m=0,p=0,v=0,g=0,_=f.matrixWorldInverse;for(let y=0,w=h.length;y<w;y++){let b=h[y];if(b.isSunLight){let C=n.sun[d];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(_),d++}else if(b.isDirectionalLight){let C=n.directional[u];C.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(_),u++}else if(b.isSpotLight){let C=n.spot[p];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(_),C.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(_),p++}else if(b.isRectAreaLight){let C=n.rectArea[v];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(_),a.identity(),o.copy(b.matrixWorld),o.premultiply(_),a.extractRotation(o),C.halfWidth.set(b.width*.5,0,0),C.halfHeight.set(0,b.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let C=n.point[m];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(_),m++}else if(b.isHemisphereLight){let C=n.hemi[g];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(_),g++}}}return{setup:l,setupView:c,state:n}}function jf(i){let t=new Bx(i),e=[],n=[],r=[];function o(d){f.camera=d,e.length=0,n.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):e.push(d)}function l(d){n.push(d)}function c(){t.setup(e),r.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function h(d){t.setupView(e,d)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:f,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:l}}function zx(i){let t=new WeakMap;function e(r,o=0){let a=t.get(r),l;return a===void 0?(l=new jf(i),t.set(r,[l])):o>=a.length?(l=new jf(i),a.push(l)):l=a[o],l}function n(){t=new WeakMap}return{get:e,dispose:n}}function Wx(i,t,e){let n=new Ni,r=new pt,o=new pt,a=new Re,l=new _a,c=new xa,h={},f=e.maxTextureSize,d={[zi]:un,[un]:zi,[In]:In},u=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:kx,fragmentShader:Gx}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let p=new Ye;p.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new _n(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=us;let _=this.type;this.render=function(A,x,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===Wu&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=us);let I=i.getRenderTarget(),E=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),z=i.state;z.setBlending(fs),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let F=_!==this.type;F&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(U=>U.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,U=A.length;N<U;N++){let k=A[N],G=k.shadow;if(G===void 0){Jt("WebGLShadowMap:",k,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);let K=G.getFrameExtents();r.multiply(K),o.copy(G.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(o.x=Math.floor(f/K.x),r.x=o.x*K.x,G.mapSize.x=o.x),r.y>f&&(o.y=Math.floor(f/K.y),r.y=o.y*K.y,G.mapSize.y=o.y));let q=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=q,G.map===null||F===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Qs){if(k.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new hn(r.x,r.y,{format:Gi,type:Gn,minFilter:ln,magFilter:ln,generateMipmaps:!1}),G.map.texture.name=k.name+".shadowMap",G.map.depthTexture=new vi(r.x,r.y,fn),G.map.depthTexture.name=k.name+".shadowMapDepth",G.map.depthTexture.format=jn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ue,G.map.depthTexture.magFilter=Ue}else k.isPointLight?(G.map=new oo(r.x),G.map.depthTexture=new Pr(r.x,kn)):(G.map=new hn(r.x,r.y),G.map.depthTexture=new vi(r.x,r.y,kn)),G.map.depthTexture.name=k.name+".shadowMap",G.map.depthTexture.format=jn,this.type===us?(G.map.depthTexture.compareFunction=q?Jc:Zc,G.map.depthTexture.minFilter=ln,G.map.depthTexture.magFilter=ln):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ue,G.map.depthTexture.magFilter=Ue);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==r.x||G.map.height!==r.y)&&G.map.setSize(r.x,r.y);let j=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();k.isPointLight!==!0&&G.updateMatrices(k,M);let ft=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:M.layers;for(let it=0;it<j;it++){let ct=G.getCamera(it);if(k.isPointLight){let X=G.camera,dt=G.matrix,wt=k.distance||X.far;wt!==X.far&&(X.far=wt,X.updateProjectionMatrix()),so.setFromMatrixPosition(k.matrixWorld),X.position.copy(so),ah.copy(X.position),ah.add(Vx[it]),X.up.copy(Hx[it]),X.lookAt(ah),X.updateMatrixWorld(),dt.makeTranslation(-so.x,-so.y,-so.z),td.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),G._frustum.setFromProjectionMatrix(td,X.coordinateSystem,X.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,it),i.clear();else{it===0&&(i.setRenderTarget(G.map),i.clear());let X=G.getViewport(it);a.set(o.x*X.x,o.y*X.y,o.x*X.z,o.y*X.w),z.viewport(a)}n=G.getFrustum(it),b(x,M,ct,k,ft,this.type)}G.isPointLightShadow!==!0&&this.type===Qs&&y(G,M),G.needsUpdate=!1}_=this.type,g.needsUpdate=!1,i.setRenderTarget(I,E,P)};function y(A,x){let M=t.update(v);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null?A.mapPass=new hn(r.x,r.y,{format:Gi,type:Gn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(x,null,M,u,v,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value.set(A.map.width,A.map.height),m.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(x,null,M,m,v,null)}function w(A,x,M,I){let E=null,P=M.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)E=P;else if(E=M.isPointLight===!0?c:l,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let z=E.uuid,F=x.uuid,N=h[z];N===void 0&&(N={},h[z]=N);let U=N[F];U===void 0&&(U=E.clone(),N[F]=U,x.addEventListener("dispose",C)),E=U}if(E.visible=x.visible,E.wireframe=x.wireframe,I===Qs?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:d[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,M.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let z=i.properties.get(E);z.light=M}return E}function b(A,x,M,I,E,P){if(A.visible===!1)return;if(A.layers.test(E)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&P===Qs)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,A.matrixWorld);let N=t.update(A),U=A.material;if(Array.isArray(U)){let k=N.groups;for(let G=0,K=k.length;G<K;G++){let q=k[G],j=U[q.materialIndex];if(j&&j.visible){let ft=w(A,j,I,P);A.onBeforeShadow(i,A,x,M,N,ft,q),i.renderBufferDirect(M,null,N,ft,A,q),A.onAfterShadow(i,A,x,M,N,ft,q)}}}else if(U.visible){let k=w(A,U,I,P);A.onBeforeShadow(i,A,x,M,N,k,null),i.renderBufferDirect(M,null,N,k,A,null),A.onAfterShadow(i,A,x,M,N,k,null)}}let F=A.children;for(let N=0,U=F.length;N<U;N++)b(F[N],x,M,I,E,P)}function C(A){A.target.removeEventListener("dispose",C);for(let M in h){let I=h[M],E=A.target.uuid;E in I&&(I[E].dispose(),delete I[E])}}}function Xx(i,t){function e(){let L=!1,Q=new Re,ot=null,xt=new Re(0,0,0,0);return{setMask:function(At){ot!==At&&!L&&(i.colorMask(At,At,At,At),ot=At)},setLocked:function(At){L=At},setClear:function(At,Rt,Zt,at,ae){ae===!0&&(At*=at,Rt*=at,Zt*=at),Q.set(At,Rt,Zt,at),xt.equals(Q)===!1&&(i.clearColor(At,Rt,Zt,at),xt.copy(Q))},reset:function(){L=!1,ot=null,xt.set(-1,0,0,0)}}}function n(){let L=!1,Q=!1,ot=null,xt=null,At=null;return{setReversed:function(Rt){if(Q!==Rt){let Zt=t.get("EXT_clip_control");Rt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),Q=Rt;let at=At;At=null,this.setClear(at)}},getReversed:function(){return Q},setTest:function(Rt){Rt?rt(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function(Rt){ot!==Rt&&!L&&(i.depthMask(Rt),ot=Rt)},setFunc:function(Rt){if(Q&&(Rt=wf[Rt]),xt!==Rt){switch(Rt){case Jo:i.depthFunc(i.NEVER);break;case $o:i.depthFunc(i.ALWAYS);break;case Ko:i.depthFunc(i.LESS);break;case Ns:i.depthFunc(i.LEQUAL);break;case Qo:i.depthFunc(i.EQUAL);break;case jo:i.depthFunc(i.GEQUAL);break;case ta:i.depthFunc(i.GREATER);break;case ea:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=Rt}},setLocked:function(Rt){L=Rt},setClear:function(Rt){At!==Rt&&(At=Rt,Q&&(Rt=1-Rt),i.clearDepth(Rt))},reset:function(){L=!1,ot=null,xt=null,At=null,Q=!1}}}function r(){let L=!1,Q=null,ot=null,xt=null,At=null,Rt=null,Zt=null,at=null,ae=null;return{setTest:function(Gt){L||(Gt?rt(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function(Gt){Q!==Gt&&!L&&(i.stencilMask(Gt),Q=Gt)},setFunc:function(Gt,Ct,le){(ot!==Gt||xt!==Ct||At!==le)&&(i.stencilFunc(Gt,Ct,le),ot=Gt,xt=Ct,At=le)},setOp:function(Gt,Ct,le){(Rt!==Gt||Zt!==Ct||at!==le)&&(i.stencilOp(Gt,Ct,le),Rt=Gt,Zt=Ct,at=le)},setLocked:function(Gt){L=Gt},setClear:function(Gt){ae!==Gt&&(i.clearStencil(Gt),ae=Gt)},reset:function(){L=!1,Q=null,ot=null,xt=null,At=null,Rt=null,Zt=null,at=null,ae=null}}}let o=new e,a=new n,l=new r,c={},h=new WeakMap,f={},d={},u={},m=new WeakMap,p=[],v=null,g=!1,_=null,y=null,w=null,b=null,C=null,A=null,x=null,M=new se(0,0,0),I=0,E=!1,P=null,z=null,F=null,N=null,U=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,K=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=K>=1):q.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=K>=2);let j=null,ft={},it=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),X=new Re().fromArray(it),dt=new Re().fromArray(ct);function wt(L,Q,ot,xt){let At=new Uint8Array(4),Rt=i.createTexture();i.bindTexture(L,Rt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<ot;Zt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(Q+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return Rt}let Bt={};Bt[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Bt[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Bt[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Bt[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),l.setClear(0),rt(i.DEPTH_TEST),a.setFunc(Ns),gt(!1),Yt(Ec),rt(i.CULL_FACE),ht(fs);function rt(L){f[L]!==!0&&(i.enable(L),f[L]=!0)}function ut(L){f[L]!==!1&&(i.disable(L),f[L]=!1)}function nt(L,Q){return L===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Q&&u[i.READ_FRAMEBUFFER]===Q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Q),u[i.DRAW_FRAMEBUFFER]=Q,u[i.READ_FRAMEBUFFER]=Q,!0):u[L]===Q?!1:(i.bindFramebuffer(L,Q),u[L]=Q,!0)}function Dt(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),u[L]||null}function jt(L,Q){let ot=p,xt=!1;if(L){ot=m.get(Q),ot===void 0&&(ot=[],m.set(Q,ot));let At=L.textures;if(ot.length!==At.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let Rt=0,Zt=At.length;Rt<Zt;Rt++)ot[Rt]=i.COLOR_ATTACHMENT0+Rt;ot.length=At.length,xt=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,xt=!0);xt&&i.drawBuffers(ot)}function qt(L){return v!==L?(i.useProgram(L),v=L,!0):!1}let et={[ds]:i.FUNC_ADD,[qu]:i.FUNC_SUBTRACT,[Yu]:i.FUNC_REVERSE_SUBTRACT};et[Zu]=i.MIN,et[Ju]=i.MAX;let vt={[$u]:i.ZERO,[Ku]:i.ONE,[Qu]:i.SRC_COLOR,[Ic]:i.SRC_ALPHA,[rf]:i.SRC_ALPHA_SATURATE,[nf]:i.DST_COLOR,[tf]:i.DST_ALPHA,[ju]:i.ONE_MINUS_SRC_COLOR,[Pc]:i.ONE_MINUS_SRC_ALPHA,[sf]:i.ONE_MINUS_DST_COLOR,[ef]:i.ONE_MINUS_DST_ALPHA,[of]:i.CONSTANT_COLOR,[af]:i.ONE_MINUS_CONSTANT_COLOR,[lf]:i.CONSTANT_ALPHA,[cf]:i.ONE_MINUS_CONSTANT_ALPHA};function ht(L,Q,ot,xt,At,Rt,Zt,at,ae,Gt){if(L===fs){g===!0&&(ut(i.BLEND),g=!1);return}if(g===!1&&(rt(i.BLEND),g=!0),L!==Xu){if(L!==_||Gt!==E){if((y!==ds||C!==ds)&&(i.blendEquation(i.FUNC_ADD),y=ds,C=ds),Gt)switch(L){case js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jr:i.blendFunc(i.ONE,i.ONE);break;case Rc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xt("WebGLState: Invalid blending: ",L);break}else switch(L){case js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rc:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cc:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",L);break}w=null,b=null,A=null,x=null,M.set(0,0,0),I=0,_=L,E=Gt}return}At=At||Q,Rt=Rt||ot,Zt=Zt||xt,(Q!==y||At!==C)&&(i.blendEquationSeparate(et[Q],et[At]),y=Q,C=At),(ot!==w||xt!==b||Rt!==A||Zt!==x)&&(i.blendFuncSeparate(vt[ot],vt[xt],vt[Rt],vt[Zt]),w=ot,b=xt,A=Rt,x=Zt),(at.equals(M)===!1||ae!==I)&&(i.blendColor(at.r,at.g,at.b,ae),M.copy(at),I=ae),_=L,E=!1}function Pt(L,Q){L.side===In?ut(i.CULL_FACE):rt(i.CULL_FACE);let ot=L.side===un;Q&&(ot=!ot),gt(ot),L.blending===js&&L.transparent===!1?ht(fs):ht(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),o.setMask(L.colorWrite);let xt=L.stencilWrite;l.setTest(xt),xt&&(l.setMask(L.stencilWriteMask),l.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),l.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ee(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function gt(L){P!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),P=L)}function Yt(L){L!==Vu?(rt(i.CULL_FACE),L!==z&&(L===Ec?i.cullFace(i.BACK):L===Hu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),z=L}function Mt(L){L!==F&&(G&&i.lineWidth(L),F=L)}function ee(L,Q,ot){L?(rt(i.POLYGON_OFFSET_FILL),(N!==Q||U!==ot)&&(N=Q,U=ot,a.getReversed()&&(Q=-Q,ot=-ot),i.polygonOffset(Q,ot))):ut(i.POLYGON_OFFSET_FILL)}function ne(L){L?rt(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function oe(L){L===void 0&&(L=i.TEXTURE0+k-1),j!==L&&(i.activeTexture(L),j=L)}function D(L,Q,ot){ot===void 0&&(j===null?ot=i.TEXTURE0+k-1:ot=j);let xt=ft[ot];xt===void 0&&(xt={type:void 0,texture:void 0},ft[ot]=xt),(xt.type!==L||xt.texture!==Q)&&(j!==ot&&(i.activeTexture(ot),j=ot),i.bindTexture(L,Q||Bt[L]),xt.type=L,xt.texture=Q)}function Me(){let L=ft[j];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Kt(){try{i.compressedTexImage2D(...arguments)}catch(L){Xt("WebGLState:",L)}}function de(){try{i.compressedTexImage3D(...arguments)}catch(L){Xt("WebGLState:",L)}}function lt(){try{i.texSubImage2D(...arguments)}catch(L){Xt("WebGLState:",L)}}function Te(){try{i.texSubImage3D(...arguments)}catch(L){Xt("WebGLState:",L)}}function Vt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Xt("WebGLState:",L)}}function Ht(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Xt("WebGLState:",L)}}function R(){try{i.texStorage2D(...arguments)}catch(L){Xt("WebGLState:",L)}}function S(){try{i.texStorage3D(...arguments)}catch(L){Xt("WebGLState:",L)}}function V(){try{i.texImage2D(...arguments)}catch(L){Xt("WebGLState:",L)}}function st(){try{i.texImage3D(...arguments)}catch(L){Xt("WebGLState:",L)}}function tt(L){return d[L]!==void 0?d[L]:i.getParameter(L)}function yt(L,Q){d[L]!==Q&&(i.pixelStorei(L,Q),d[L]=Q)}function St(L){X.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),X.copy(L))}function Z(L){dt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),dt.copy(L))}function J(L,Q){let ot=h.get(Q);ot===void 0&&(ot=new WeakMap,h.set(Q,ot));let xt=ot.get(L);xt===void 0&&(xt=i.getUniformBlockIndex(Q,L.name),i.uniformBlockBinding(Q,xt,xt),ot.set(L,xt))}function _t(L,Q,ot){let At=h.get(Q).get(L);c[At]!==ot&&(i.bindBufferBase(i.UNIFORM_BUFFER,At,ot),c[At]=ot)}function Ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},d={},j=null,ft={},u={},c={},m=new WeakMap,p=[],v=null,g=!1,_=null,y=null,w=null,b=null,C=null,A=null,x=null,M=new se(0,0,0),I=0,E=!1,P=null,z=null,F=null,N=null,U=null,X.set(0,0,i.canvas.width,i.canvas.height),dt.set(0,0,i.canvas.width,i.canvas.height),o.reset(),a.reset(),l.reset()}return{buffers:{color:o,depth:a,stencil:l},enable:rt,disable:ut,bindFramebuffer:nt,getBoundFramebuffer:Dt,drawBuffers:jt,useProgram:qt,setBlending:ht,setMaterial:Pt,setFlipSided:gt,setCullFace:Yt,setLineWidth:Mt,setPolygonOffset:ee,setScissorTest:ne,activeTexture:oe,bindTexture:D,unbindTexture:Me,compressedTexImage2D:Kt,compressedTexImage3D:de,texImage2D:V,texImage3D:st,pixelStorei:yt,getParameter:tt,updateUBOMapping:J,uniformBlockBinding:_t,texStorage2D:R,texStorage3D:S,texSubImage2D:lt,texSubImage3D:Te,compressedTexSubImage2D:Vt,compressedTexSubImage3D:Ht,scissor:St,viewport:Z,reset:Ut}}function qx(i,t,e,n,r,o,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new pt,f=new WeakMap,d=new Set,u,m=new WeakMap,p=new Set,v=new FinalizationRegistry(R=>p.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,S){return g?new OffscreenCanvas(R,S):Tr("canvas")}function y(R,S,V){let st=1,tt=Ht(R);if((tt.width>V||tt.height>V)&&(st=V/Math.max(tt.width,tt.height)),st<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let yt=Math.floor(st*tt.width),St=Math.floor(st*tt.height);u===void 0&&(u=_(yt,St));let Z=S?_(yt,St):u;return Z.width=yt,Z.height=St,Z.getContext("2d").drawImage(R,0,0,yt,St),Jt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+yt+"x"+St+")."),Z}else return"data"in R&&Jt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),R;return R}function w(R){return R.type===fn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function b(R){i.generateMipmap(R)}function C(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(R,S,V,st,tt,yt=!1){if(R!==null){if(i[R]!==void 0)return i[R];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let St;st&&(St=t.get("EXT_texture_norm16"),St||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=S;if(S===i.RED&&(V===i.FLOAT&&(Z=i.R32F),V===i.HALF_FLOAT&&(Z=i.R16F),V===i.UNSIGNED_BYTE&&(Z=i.R8),V===i.UNSIGNED_SHORT&&St&&(Z=St.R16_EXT),V===i.SHORT&&St&&(Z=St.R16_SNORM_EXT)),S===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.R8UI),V===i.UNSIGNED_SHORT&&(Z=i.R16UI),V===i.UNSIGNED_INT&&(Z=i.R32UI),V===i.BYTE&&(Z=i.R8I),V===i.SHORT&&(Z=i.R16I),V===i.INT&&(Z=i.R32I)),S===i.RG&&(V===i.FLOAT&&(Z=i.RG32F),V===i.HALF_FLOAT&&(Z=i.RG16F),V===i.UNSIGNED_BYTE&&(Z=i.RG8),V===i.UNSIGNED_SHORT&&St&&(Z=St.RG16_EXT),V===i.SHORT&&St&&(Z=St.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RG8UI),V===i.UNSIGNED_SHORT&&(Z=i.RG16UI),V===i.UNSIGNED_INT&&(Z=i.RG32UI),V===i.BYTE&&(Z=i.RG8I),V===i.SHORT&&(Z=i.RG16I),V===i.INT&&(Z=i.RG32I)),S===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),V===i.UNSIGNED_INT&&(Z=i.RGB32UI),V===i.BYTE&&(Z=i.RGB8I),V===i.SHORT&&(Z=i.RGB16I),V===i.INT&&(Z=i.RGB32I)),S===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),V===i.UNSIGNED_INT&&(Z=i.RGBA32UI),V===i.BYTE&&(Z=i.RGBA8I),V===i.SHORT&&(Z=i.RGBA16I),V===i.INT&&(Z=i.RGBA32I)),S===i.RGB&&(V===i.UNSIGNED_SHORT&&St&&(Z=St.RGB16_EXT),V===i.SHORT&&St&&(Z=St.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),S===i.RGBA){let J=yt?br:me.getTransfer(tt);V===i.FLOAT&&(Z=i.RGBA32F),V===i.HALF_FLOAT&&(Z=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Z=J===Se?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&St&&(Z=St.RGBA16_EXT),V===i.SHORT&&St&&(Z=St.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(R,S){let V;return R?S===null||S===kn||S===ms?V=i.DEPTH24_STENCIL8:S===fn?V=i.DEPTH32F_STENCIL8:S===tr&&(V=i.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===kn||S===ms?V=i.DEPTH_COMPONENT24:S===fn?V=i.DEPTH_COMPONENT32F:S===tr&&(V=i.DEPTH_COMPONENT16),V}function M(R,S){return w(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ue&&R.minFilter!==ln?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function I(R){let S=new WeakRef(R);n.get(R).__ref=S,p.add(S),v.register(R,S,S)}function E(R){let S=n.get(R).__ref;S!==void 0&&(p.delete(S),v.unregister(S))}function P(R){F(R.target)}function z(R){N(R.target)}function F(R){R.removeEventListener("dispose",P),E(R),k(R),R.isVideoTexture&&f.delete(R),R.isHTMLTexture&&d.delete(R)}function N(R){R.removeEventListener("dispose",z),E(R),K(R)}function U(){for(let R of p){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?N(S):F(S))}p.clear(),d.clear()}function k(R){let S=n.get(R);if(S.__webglInit===void 0)return;let V=R.source,st=m.get(V);if(st){let tt=st[S.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&G(R),Object.keys(st).length===0&&m.delete(V)}n.remove(R)}function G(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let V=R.source,st=m.get(V);delete st[S.__cacheKey],a.memory.textures--}function K(R){let S=n.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let V=R.depthTexture;if(V&&V.renderTarget===R&&F(V),R.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(S.__webglFramebuffer[tt]))for(let yt=0;yt<S.__webglFramebuffer[tt].length;yt++)i.deleteFramebuffer(S.__webglFramebuffer[tt][yt]);else i.deleteFramebuffer(S.__webglFramebuffer[tt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[tt])}else{if(Array.isArray(S.__webglFramebuffer))for(let tt=0;tt<S.__webglFramebuffer.length;tt++)i.deleteFramebuffer(S.__webglFramebuffer[tt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let tt=0;tt<S.__webglColorRenderbuffer.length;tt++)S.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[tt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let st=R.textures;for(let tt=0,yt=st.length;tt<yt;tt++){let St=n.get(st[tt]);St.__webglTexture&&(i.deleteTexture(St.__webglTexture),a.memory.textures--),n.remove(st[tt])}n.remove(R)}let q=0;function j(){q=0}function ft(){return q}function it(R){q=R}function ct(){let R=q;return R>=r.maxTextures&&Jt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),q+=1,R}function X(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function dt(R,S){let V=n.get(R);if(R.isVideoTexture&&Te(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){let st=R.image;if(st===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(V,R,S);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+S)}function wt(R,S){let V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){ht(V,R,S);return}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+S)}function Bt(R,S){let V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){ht(V,R,S);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+S)}function rt(R,S){let V=n.get(R);if(R.version>0&&V.__version!==R.version){Pt(V,R,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+S)}let ut={[na]:i.REPEAT,[$n]:i.CLAMP_TO_EDGE,[ia]:i.MIRRORED_REPEAT},nt={[Ue]:i.NEAREST,[Ia]:i.NEAREST_MIPMAP_NEAREST,[Gc]:i.NEAREST_MIPMAP_LINEAR,[ln]:i.LINEAR,[ff]:i.LINEAR_MIPMAP_NEAREST,[ps]:i.LINEAR_MIPMAP_LINEAR},Dt={[gf]:i.NEVER,[$c]:i.ALWAYS,[_f]:i.LESS,[Zc]:i.LEQUAL,[xf]:i.EQUAL,[Jc]:i.GEQUAL,[vf]:i.GREATER,[yf]:i.NOTEQUAL};function jt(R,S){let V=S.magFilter,st=S.minFilter;if(S.type===fn&&S.format!==jn&&S.format!==oi&&t.has("OES_texture_float_linear")===!1&&((V!==Ue||st!==Ue&&st!==Ia)&&Kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Ue,st=st!==Ue&&st!==ln&&S.mipmaps.length>0?Ia:Ue),i.texParameteri(R,i.TEXTURE_WRAP_S,ut[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,ut[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,ut[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,nt[V]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,nt[st]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Dt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ue||S.minFilter!==Gc&&S.minFilter!==ps||S.type===fn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function qt(R,S){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",P),I(S));let st=S.source,tt=m.get(st);tt===void 0&&(tt={},m.set(st,tt));let yt=X(S);if(yt!==R.__cacheKey){tt[yt]===void 0&&(tt[yt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),tt[yt].usedTimes++;let St=tt[R.__cacheKey];St!==void 0&&(tt[R.__cacheKey].usedTimes--,St.usedTimes===0&&G(S)),R.__cacheKey=yt,R.__webglTexture=tt[yt].texture}return V}function et(R,S,V){return Math.floor(Math.floor(R/V)/S)}function vt(R,S,V,st){let yt=R.updateRanges;if(yt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,V,st,S.data);else{yt.sort((Ut,L)=>Ut.start-L.start);let St=0;for(let Ut=1;Ut<yt.length;Ut++){let L=yt[St],Q=yt[Ut],ot=L.start+L.count,xt=et(Q.start,S.width,4),At=et(L.start,S.width,4);Q.start<=ot+1&&xt===At&&et(Q.start+Q.count-1,S.width,4)===xt?L.count=Math.max(L.count,Q.start+Q.count-L.start):(++St,yt[St]=Q)}yt.length=St+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),_t=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Ut=0,L=yt.length;Ut<L;Ut++){let Q=yt[Ut],ot=Math.floor(Q.start/4),xt=Math.ceil(Q.count/4),At=ot%S.width,Rt=Math.floor(ot/S.width),Zt=xt,at=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,At),e.pixelStorei(i.UNPACK_SKIP_ROWS,Rt),e.texSubImage2D(i.TEXTURE_2D,0,At,Rt,Zt,at,V,st,S.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t)}}function ht(R,S,V){let st=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(st=i.TEXTURE_3D);let tt=qt(R,S),yt=S.source;e.bindTexture(st,R.__webglTexture,i.TEXTURE0+V);let St=n.get(yt);if(yt.version!==St.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let at=me.getPrimaries(me.workingColorSpace),ae=S.colorSpace===Si?null:me.getPrimaries(S.colorSpace),Gt=S.colorSpace===Si||at===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let J=y(S.image,!1,r.maxTextureSize);J=Vt(S,J);let _t=o.convert(S.format,S.colorSpace),Ut=o.convert(S.type),L=A(S.internalFormat,_t,Ut,S.normalized,S.colorSpace,S.isVideoTexture);jt(st,S);let Q,ot=S.mipmaps,xt=S.isVideoTexture!==!0,At=St.__version===void 0||tt===!0,Rt=yt.dataReady,Zt=M(S,J);if(S.isDepthTexture)L=x(S.format===oi,S.type),At&&(xt?e.texStorage2D(i.TEXTURE_2D,1,L,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,L,J.width,J.height,0,_t,Ut,null));else if(S.isDataTexture)if(ot.length>0){xt&&At&&e.texStorage2D(i.TEXTURE_2D,Zt,L,ot[0].width,ot[0].height);for(let at=0,ae=ot.length;at<ae;at++)Q=ot[at],xt?Rt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,Q.width,Q.height,_t,Ut,Q.data):e.texImage2D(i.TEXTURE_2D,at,L,Q.width,Q.height,0,_t,Ut,Q.data);S.generateMipmaps=!1}else xt?(At&&e.texStorage2D(i.TEXTURE_2D,Zt,L,J.width,J.height),Rt&&vt(S,J,_t,Ut)):e.texImage2D(i.TEXTURE_2D,0,L,J.width,J.height,0,_t,Ut,J.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){xt&&At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,L,ot[0].width,ot[0].height,J.depth);for(let at=0,ae=ot.length;at<ae;at++)if(Q=ot[at],S.format!==Vn)if(_t!==null)if(xt){if(Rt)if(S.layerUpdates.size>0){let Gt=sh(Q.width,Q.height,S.format,S.type);for(let Ct of S.layerUpdates){let le=Q.data.subarray(Ct*Gt/Q.data.BYTES_PER_ELEMENT,(Ct+1)*Gt/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,Ct,Q.width,Q.height,1,_t,le)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,Q.width,Q.height,J.depth,_t,Q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,L,Q.width,Q.height,J.depth,0,Q.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?Rt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,Q.width,Q.height,J.depth,_t,Ut,Q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,L,Q.width,Q.height,J.depth,0,_t,Ut,Q.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{xt&&At&&e.texStorage2D(i.TEXTURE_2D,Zt,L,ot[0].width,ot[0].height);for(let at=0,ae=ot.length;at<ae;at++)Q=ot[at],S.format!==Vn?_t!==null?xt?Rt&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,Q.width,Q.height,_t,Q.data):e.compressedTexImage2D(i.TEXTURE_2D,at,L,Q.width,Q.height,0,Q.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?Rt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,Q.width,Q.height,_t,Ut,Q.data):e.texImage2D(i.TEXTURE_2D,at,L,Q.width,Q.height,0,_t,Ut,Q.data)}else if(S.isDataArrayTexture)if(xt){if(At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,L,J.width,J.height,J.depth),Rt)if(S.layerUpdates.size>0){let at=sh(J.width,J.height,S.format,S.type);for(let ae of S.layerUpdates){let Gt=J.data.subarray(ae*at/J.data.BYTES_PER_ELEMENT,(ae+1)*at/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,J.width,J.height,1,_t,Ut,Gt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,_t,Ut,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,J.width,J.height,J.depth,0,_t,Ut,J.data);else if(S.isData3DTexture)xt?(At&&e.texStorage3D(i.TEXTURE_3D,Zt,L,J.width,J.height,J.depth),Rt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,_t,Ut,J.data)):e.texImage3D(i.TEXTURE_3D,0,L,J.width,J.height,J.depth,0,_t,Ut,J.data);else if(S.isFramebufferTexture){if(At)if(xt)e.texStorage2D(i.TEXTURE_2D,Zt,L,J.width,J.height);else{let at=J.width,ae=J.height;for(let Gt=0;Gt<Zt;Gt++)e.texImage2D(i.TEXTURE_2D,Gt,L,at,ae,0,_t,Ut,null),at>>=1,ae>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let at=i.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==at){at.appendChild(J),d.add(S),at.onpaint=le=>{let ke=le.changedElements;for(let Dn of d)ke.includes(Dn.image)&&(Dn.needsUpdate=!0)},at.requestPaint();return}let ae;try{ae=at.getElementImageDefaultSize(J)}catch(le){if(le.name!=="InvalidStateError")throw le;at.requestPaint();return}let Gt=Math.ceil(ae.width),Ct=Math.ceil(ae.height);if(Gt===0||Ct===0)return;(At||R.__width!==Gt||R.__height!==Ct)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Gt,Ct,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Gt,R.__height=Ct),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Gt,height:Ct}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ot.length>0){if(xt&&At){let at=Ht(ot[0]);e.texStorage2D(i.TEXTURE_2D,Zt,L,at.width,at.height)}for(let at=0,ae=ot.length;at<ae;at++)Q=ot[at],xt?Rt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,_t,Ut,Q):e.texImage2D(i.TEXTURE_2D,at,L,_t,Ut,Q);S.generateMipmaps=!1}else if(xt){if(At){let at=Ht(J);e.texStorage2D(i.TEXTURE_2D,Zt,L,at.width,at.height)}Rt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,Ut,J)}else e.texImage2D(i.TEXTURE_2D,0,L,_t,Ut,J);w(S)&&S.mipmapsAutoUpdate===!0&&b(st),St.__version=yt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Pt(R,S,V){if(S.image.length!==6)return;let st=qt(R,S),tt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+V);let yt=n.get(tt);if(tt.version!==yt.__version||st===!0){e.activeTexture(i.TEXTURE0+V);let St=me.getPrimaries(me.workingColorSpace),Z=S.colorSpace===Si?null:me.getPrimaries(S.colorSpace),J=S.colorSpace===Si||St===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let _t=S.isCompressedTexture||S.image[0].isCompressedTexture,Ut=S.image[0]&&S.image[0].isDataTexture,L=[];for(let Ct=0;Ct<6;Ct++)!_t&&!Ut?L[Ct]=y(S.image[Ct],!0,r.maxCubemapSize):L[Ct]=Ut?S.image[Ct].image:S.image[Ct],L[Ct]=Vt(S,L[Ct]);let Q=L[0],ot=o.convert(S.format,S.colorSpace),xt=o.convert(S.type),At=A(S.internalFormat,ot,xt,S.normalized,S.colorSpace),Rt=S.isVideoTexture!==!0,Zt=yt.__version===void 0||st===!0,at=tt.dataReady,ae=M(S,Q);jt(i.TEXTURE_CUBE_MAP,S);let Gt;if(S.isDepthTexture){if(At=x(S.format===oi,S.type),Zt)if(Rt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,At,Q.width,Q.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,At,Q.width,Q.height,0,ot,xt,null)}else if(_t){Rt&&Zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,At,Q.width,Q.height);for(let Ct=0;Ct<6;Ct++){Gt=L[Ct].mipmaps;for(let le=0;le<Gt.length;le++){let ke=Gt[le];S.format!==Vn?ot!==null?Rt?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,le,0,0,ke.width,ke.height,ot,ke.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,le,At,ke.width,ke.height,0,ke.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,le,0,0,ke.width,ke.height,ot,xt,ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,le,At,ke.width,ke.height,0,ot,xt,ke.data)}}}else{if(Gt=S.mipmaps,Rt&&Zt){Gt.length>0&&ae++;let Ct=Ht(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,At,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(Ut){Rt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,L[Ct].width,L[Ct].height,ot,xt,L[Ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,At,L[Ct].width,L[Ct].height,0,ot,xt,L[Ct].data);for(let le=0;le<Gt.length;le++){let Dn=Gt[le].image[Ct].image;Rt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,le+1,0,0,Dn.width,Dn.height,ot,xt,Dn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,le+1,At,Dn.width,Dn.height,0,ot,xt,Dn.data)}}else{Rt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,ot,xt,L[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,At,ot,xt,L[Ct]);for(let le=0;le<Gt.length;le++){let ke=Gt[le];Rt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,le+1,0,0,ot,xt,ke.image[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,le+1,At,ot,xt,ke.image[Ct])}}}w(S)&&S.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),yt.__version=tt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function gt(R,S,V,st,tt,yt){let St=o.convert(V.format,V.colorSpace),Z=o.convert(V.type),J=A(V.internalFormat,St,Z,V.normalized,V.colorSpace),_t=n.get(S),Ut=n.get(V);if(Ut.__renderTarget=S,!_t.__hasExternalTextures){let L=Math.max(1,S.width>>yt),Q=Math.max(1,S.height>>yt);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,yt,J,L,Q,S.depth,0,St,Z,null):e.texImage2D(tt,yt,J,L,Q,0,St,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),lt(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,tt,Ut.__webglTexture,0,de(S)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,tt,Ut.__webglTexture,yt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(R,S,V){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let st=S.depthTexture,tt=st&&st.isDepthTexture?st.type:null,yt=x(S.stencilBuffer,tt),St=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;lt(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(S),yt,S.width,S.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(S),yt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,yt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,R)}else{let st=S.textures;for(let tt=0;tt<st.length;tt++){let yt=st[tt],St=o.convert(yt.format,yt.colorSpace),Z=o.convert(yt.type),J=A(yt.internalFormat,St,Z,yt.normalized,yt.colorSpace);lt(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(S),J,S.width,S.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(S),J,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,J,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Mt(R,S,V){let st=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(S.depthTexture);tt.__renderTarget=S;let yt=st?S.depthTexture.image[0]:S.depthTexture.image;(!tt.__webglTexture||yt.width!==S.width||yt.height!==S.height)&&(yt.width=S.width,yt.height=S.height,S.depthTexture.needsUpdate=!0),st?rt(S.depthTexture,0):dt(S.depthTexture,0);let St=tt.__webglTexture,Z=de(S),J=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,_t=S.depthTexture.format===oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===jn)lt(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,J,St,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,_t,J,St,0);else if(S.depthTexture.format===oi)lt(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,J,St,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,_t,J,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ee(R){let S=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let st=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),st){let tt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,st.removeEventListener("dispose",tt)};st.addEventListener("dispose",tt),S.__depthDisposeCallback=tt}S.__boundDepthTexture=st}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(V)for(let st=0;st<6;st++)Mt(S.__webglFramebuffer[st],R,st);else R.texture.mipmaps.length>0?Mt(S.__webglFramebuffer[0],R,0):Mt(S.__webglFramebuffer,R,0);else if(V){S.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[st]),S.__webglDepthbuffer[st]===void 0)S.__webglDepthbuffer[st]=i.createRenderbuffer(),Yt(S.__webglDepthbuffer[st],R,!1);else{let tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=S.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,yt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Yt(S.__webglDepthbuffer,R,!1);else{let tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,yt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(R,S,V){let st=n.get(R);S!==void 0&&gt(st.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&ee(R)}function oe(R){let S=R.texture,V=n.get(R),st=n.get(S);R.addEventListener("dispose",z),I(R);let tt=R.textures,yt=R.isWebGLCubeRenderTarget===!0,St=tt.length>1;if(St||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=S.version,a.memory.textures++),yt){V.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(S.mipmaps.length>0){V.__webglFramebuffer[Z]=[];for(let J=0;J<S.mipmaps.length;J++)V.__webglFramebuffer[Z][J]=i.createFramebuffer()}else V.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(S.mipmaps.length>0){V.__webglFramebuffer=[];for(let Z=0;Z<S.mipmaps.length;Z++)V.__webglFramebuffer[Z]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(St)for(let Z=0,J=tt.length;Z<J;Z++){let _t=n.get(tt[Z]);_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&lt(R)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Z=0;Z<tt.length;Z++){let J=tt[Z];V.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[Z]);let _t=o.convert(J.format,J.colorSpace),Ut=o.convert(J.type),L=A(J.internalFormat,_t,Ut,J.normalized,J.colorSpace,R.isXRRenderTarget===!0),Q=de(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,L,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,V.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Yt(V.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(yt){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),jt(i.TEXTURE_CUBE_MAP,S);for(let Z=0;Z<6;Z++)if(S.mipmaps.length>0)for(let J=0;J<S.mipmaps.length;J++)gt(V.__webglFramebuffer[Z][J],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else gt(V.__webglFramebuffer[Z],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);w(S)?b(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(St){for(let Z=0,J=tt.length;Z<J;Z++){let _t=tt[Z],Ut=n.get(_t),L=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(L=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,Ut.__webglTexture),jt(L,_t),gt(V.__webglFramebuffer,R,_t,i.COLOR_ATTACHMENT0+Z,L,0),w(_t)&&b(L)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Z=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,st.__webglTexture),jt(Z,S),S.mipmaps.length>0)for(let J=0;J<S.mipmaps.length;J++)gt(V.__webglFramebuffer[J],R,S,i.COLOR_ATTACHMENT0,Z,J);else gt(V.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,Z,0);w(S)?b(Z):S.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&ee(R)}function D(R){let S=R.textures;for(let V=0,st=S.length;V<st;V++){let tt=S[V];if(w(tt)&&tt.mipmapsAutoUpdate===!0){let yt=C(R),St=n.get(tt).__webglTexture;e.bindTexture(yt,St),b(yt),e.unbindTexture()}}}let Me=[];function Kt(R){if(R.samples>0){if(lt(R)===!1){let S=R.textures,V=R.width,st=R.height,tt=i.COLOR_BUFFER_BIT,yt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(R),Z=S.length>1;if(Z)for(let _t=0;_t<S.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let _t=0;_t<S.length;_t++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[_t]);let Ut=n.get(S[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ut,0)}i.blitFramebuffer(0,0,V,st,0,0,V,st,tt,i.NEAREST),c===!0&&(Me.length=0,Me.push(i.COLOR_ATTACHMENT0+_t),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Me.push(yt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Me))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let _t=0;_t<S.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,St.__webglColorRenderbuffer[_t]);let Ut=n.get(S[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,Ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function de(R){return Math.min(r.maxSamples,R.samples)}function lt(R){let S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Te(R){let S=a.render.frame;f.get(R)!==S&&(f.set(R,S),R.update())}function Vt(R,S){let V=R.colorSpace,st=R.format,tt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==Sr&&V!==Si&&(me.getTransfer(V)===Se?(st!==Vn||tt!==xn)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",V)),S}function Ht(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=ct,this.resetTextureUnits=j,this.getTextureUnits=ft,this.setTextureUnits=it,this.setTexture2D=dt,this.setTexture2DArray=wt,this.setTexture3D=Bt,this.setTextureCube=rt,this.rebindTextures=ne,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=lt,this.dispose=U}function Yx(i,t){function e(n,r=Si){let o,a=me.getTransfer(r);if(n===xn)return i.UNSIGNED_BYTE;if(n===La)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Da)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vc)return i.BYTE;if(n===Hc)return i.SHORT;if(n===tr)return i.UNSIGNED_SHORT;if(n===Pa)return i.INT;if(n===kn)return i.UNSIGNED_INT;if(n===fn)return i.FLOAT;if(n===Gn)return i.HALF_FLOAT;if(n===qc)return i.ALPHA;if(n===Yc)return i.RGB;if(n===Vn)return i.RGBA;if(n===jn)return i.DEPTH_COMPONENT;if(n===oi)return i.DEPTH_STENCIL;if(n===Na)return i.RED;if(n===Ua)return i.RED_INTEGER;if(n===Gi)return i.RG;if(n===Fa)return i.RG_INTEGER;if(n===Oa)return i.RGBA_INTEGER;if(n===Qr||n===jr||n===to||n===eo)if(a===Se)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Qr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===to)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===eo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Qr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===to)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===eo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ba||n===za||n===ka||n===Ga)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Ba)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===za)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ka)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ga)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Va||n===Ha||n===Wa||n===Xa||n===qa||n===no||n===Ya)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Va||n===Ha)return a===Se?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Wa)return a===Se?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xa)return o.COMPRESSED_R11_EAC;if(n===qa)return o.COMPRESSED_SIGNED_R11_EAC;if(n===no)return o.COMPRESSED_RG11_EAC;if(n===Ya)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Za||n===Ja||n===$a||n===Ka||n===Qa||n===ja||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Za)return a===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ja)return a===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$a)return a===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ka)return a===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qa)return a===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ja)return a===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tl)return a===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===el)return a===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nl)return a===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===il)return a===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sl)return a===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rl)return a===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ol)return a===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===al)return a===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ll||n===cl||n===hl)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===ll)return a===Se?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ul||n===fl||n===io||n===dl)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===ul)return o.COMPRESSED_RED_RGTC1_EXT;if(n===fl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===io)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function Kx(i,t){function e(g,_){g.matrixAutoUpdate===!0&&g.updateMatrix(),_.value.copy(g.matrix)}function n(g,_){_.color.getRGB(g.fogColor.value,eh(i)),_.isFog?(g.fogNear.value=_.near,g.fogFar.value=_.far):_.isFogExp2&&(g.fogDensity.value=_.density)}function r(g,_,y,w,b){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?o(g,_):_.isMeshLambertMaterial?(o(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(o(g,_),d(g,_)):_.isMeshPhongMaterial?(o(g,_),f(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(o(g,_),u(g,_),_.isMeshPhysicalMaterial&&m(g,_,b)):_.isMeshMatcapMaterial?(o(g,_),p(g,_)):_.isMeshDepthMaterial?o(g,_):_.isMeshDistanceMaterial?(o(g,_),v(g,_)):_.isMeshNormalMaterial?o(g,_):_.isLineBasicMaterial?(a(g,_),_.isLineDashedMaterial&&l(g,_)):_.isPointsMaterial?c(g,_,y,w):_.isSpriteMaterial?h(g,_):_.isShadowMaterial?(g.color.value.copy(_.color),g.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function o(g,_){g.opacity.value=_.opacity,_.color&&g.diffuse.value.copy(_.color),_.emissive&&g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.bumpMap&&(g.bumpMap.value=_.bumpMap,e(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===un&&(g.bumpScale.value*=-1)),_.normalMap&&(g.normalMap.value=_.normalMap,e(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===un&&g.normalScale.value.negate()),_.displacementMap&&(g.displacementMap.value=_.displacementMap,e(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias),_.emissiveMap&&(g.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,g.emissiveMapTransform)),_.specularMap&&(g.specularMap.value=_.specularMap,e(_.specularMap,g.specularMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest);let y=t.get(_),w=y.envMap,b=y.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4($x.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ud),g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio),_.lightMap&&(g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,g.lightMapTransform)),_.aoMap&&(g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,g.aoMapTransform))}function a(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform))}function l(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function c(g,_,y,w){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*y,g.scale.value=w*.5,_.map&&(g.map.value=_.map,e(_.map,g.uvTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function h(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function f(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,1e-4)}function d(g,_){_.gradientMap&&(g.gradientMap.value=_.gradientMap)}function u(g,_){g.metalness.value=_.metalness,_.metalnessMap&&(g.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,g.metalnessMapTransform)),g.roughness.value=_.roughness,_.roughnessMap&&(g.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,g.roughnessMapTransform)),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)}function m(g,_,y){g.ior.value=_.ior,_.diffuseRoughness>0&&(g.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),_.sheen>0&&(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(g.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,g.sheenColorMapTransform)),_.sheenRoughnessMap&&(g.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,g.sheenRoughnessMapTransform))),_.clearcoat>0&&(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(g.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,g.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(g.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===un&&g.clearcoatNormalScale.value.negate())),_.dispersion>0&&(g.dispersion.value=_.dispersion),_.retroreflectivity>0&&(g.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(g.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,g.iridescenceMapTransform)),_.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),_.transmission>0&&(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),_.transmissionMap&&(g.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,g.transmissionMapTransform)),g.thickness.value=_.thickness,_.thicknessMap&&(g.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(g.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap&&(g.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,g.specularColorMapTransform)),_.specularIntensityMap&&(g.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,_){_.matcap&&(g.matcap.value=_.matcap)}function v(g,_){let y=t.get(_).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Qx(i,t,e,n){let r={},o={};function a(y,w){let b=w.program;n.uniformBlockBinding(y,b,r[y.id])}function l(y,w){let b=r[y.id];b===void 0&&(p(y),b=c(y),r[y.id]=b,y.addEventListener("dispose",g));let C=w.program;n.updateUBOMapping(y,C);let A=t.render.frame;o[y.id]!==A&&(h(y),o[y.id]=A)}function c(y){let w=i.createBuffer(),b=y.__size,C=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,b,C),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function h(y){let w=r[y.id],b=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let A=0,x=b.length;A<x;A++){let M=b[A];if(Array.isArray(M))for(let I=0,E=M.length;I<E;I++)f(M[I],A,I,C);else f(M,A,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,w,b,C){if(u(y,w,b,C)===!0){let A=y.__offset,x=y.value;if(Array.isArray(x)){let M=0;for(let I=0;I<x.length;I++){let E=x[I],P=v(E,!0);d(E,y.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,y.__data)}}function d(y,w,b){typeof y=="number"||typeof y=="boolean"?w[b]=y:y.isMatrix3?(w[b]=y.elements[0],w[b+1]=y.elements[1],w[b+2]=y.elements[2],w[b+3]=0,w[b+4]=y.elements[3],w[b+5]=y.elements[4],w[b+6]=y.elements[5],w[b+7]=0,w[b+8]=y.elements[6],w[b+9]=y.elements[7],w[b+10]=y.elements[8],w[b+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-b),b):y.toArray(w,b)}function u(y,w,b,C){let A=y.value,x=w+"_"+b;if(Array.isArray(A)){C[x]===void 0&&(C[x]=[]);let M=C[x],I=!1;for(let E=0;E<A.length;E++)m(A[E],M,E)===!0&&(I=!0);return I}return m(A,C,x)}function m(y,w,b){if(w[b]===void 0)return typeof y=="number"||typeof y=="boolean"?w[b]=y:ArrayBuffer.isView(y)?w[b]=y.slice():w[b]=y.clone(),!0;{let C=w[b];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return w[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(C.equals(y)===!1)return C.copy(y),!0}}return!1}function p(y){let w=y.uniforms,b=0,C=16;for(let x=0,M=w.length;x<M;x++){let I=Array.isArray(w[x])?w[x]:[w[x]];for(let E=0,P=I.length;E<P;E++){let z=I[E],F=Array.isArray(z.value)?z.value:[z.value],N=Array.isArray(w[x])||Array.isArray(z.value),U=b;for(let G=0,K=F.length;G<K;G++){let q=F[G],j=v(q,N),ft=b%C,it=ft%j.boundary,ct=ft+it;b+=it,ct!==0&&C-ct<j.storage&&(b+=C-ct),G===0&&(U=b),b+=j.storage}let k=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new k((b-U)/Float32Array.BYTES_PER_ELEMENT),z.__offset=U}}let A=b%C;return A>0&&(b+=C-A),y.__size=b,y.__cache={},this}function v(y,w){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(y){let w=y.target;w.removeEventListener("dispose",g),i.deleteBuffer(r[w.id]),delete r[w.id],delete o[w.id]}function _(){for(let y in r)i.deleteBuffer(r[y]);r={},o={}}return{bind:a,update:l,dispose:_}}function tv(){return ai===null&&(ai=new Rr(jx,16,16,Gi,Gn),ai.name="DFG_LUT",ai.minFilter=ln,ai.magFilter=ln,ai.wrapS=$n,ai.wrapT=$n,ai.generateMipmaps=!1,ai.needsUpdate=!0),ai}var pm,mm,gm,_m,xm,vm,ym,Mm,Sm,bm,Tm,wm,Am,Em,Rm,Cm,Im,Pm,Lm,Dm,Nm,Um,Fm,Om,Bm,zm,km,Gm,Vm,Hm,Wm,Xm,qm,Ym,Zm,Jm,$m,Km,Qm,jm,tg,eg,ng,ig,sg,rg,og,ag,lg,cg,hg,ug,fg,dg,pg,mg,gg,_g,xg,vg,yg,Mg,Sg,bg,Tg,wg,Ag,Eg,Rg,Cg,Ig,Pg,Lg,Dg,Ng,Ug,Fg,Og,Bg,zg,kg,Gg,Vg,Hg,Wg,Xg,qg,Yg,Zg,Jg,$g,Kg,Qg,jg,t0,e0,n0,i0,s0,r0,o0,a0,l0,c0,h0,u0,f0,d0,p0,m0,g0,_0,x0,v0,y0,M0,S0,b0,T0,w0,A0,E0,R0,C0,I0,P0,L0,D0,N0,U0,F0,O0,B0,z0,k0,G0,V0,H0,W0,X0,q0,ce,oo,xl,Y0,Ff,Z0,lh,It,li,gl,$0,nd,Of,n_,i_,id,sd,s_,r_,o_,yl,__,rd,od,ad,ld,cd,hd,Bf,zf,kf,Gf,Vf,ch,hh,uh,oh,nr,ox,ax,Xf,ux,_l,_x,vx,Mx,bx,wx,Rx,dh,ph,Fx,kx,Gx,Vx,Hx,td,so,ah,Zx,Jx,mh,gh,$x,ud,jx,ai,Ml,Tl=Ai(()=>{rh();rh();pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mm=`#ifdef USE_ALPHAHASH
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
#endif`,gm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ym=`#ifdef USE_AOMAP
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
#endif`,Mm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sm=`#ifdef USE_BATCHING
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
#endif`,bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Am=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Em=`#ifdef USE_IRIDESCENCE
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
#endif`,Rm=`#ifdef USE_BUMPMAP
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
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Om=`#define PI 3.141592653589793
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
} // validated`,Bm=`vec3 transformedNormal = objectNormal;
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
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,km=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xm=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tg=`#ifdef USE_GRADIENTMAP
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
}`,eg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ng=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,rg=`#ifdef USE_ANISOTROPY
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
#endif`,og=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hg=`PhysicalMaterial material;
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
#endif`,ug=`uniform sampler2D dfgLUT;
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
}`,fg=`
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
#endif`,dg=`#if defined( RE_IndirectDiffuse )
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
#endif`,pg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bg=`#if defined( USE_POINTS_UV )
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
#endif`,Tg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ag=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Eg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Rg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ig=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ug=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Fg=`#ifdef USE_NORMALMAP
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
#endif`,Og=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qg=`float getShadowMask() {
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
}`,jg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,t0=`#ifdef USE_SKINNING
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
#endif`,e0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n0=`#ifdef USE_SKINNING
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
#endif`,i0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,r0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,o0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,a0=`#ifdef USE_TRANSMISSION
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
#endif`,l0=`#ifdef USE_TRANSMISSION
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
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,d0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p0=`uniform sampler2D t2D;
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
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g0=`uniform float backgroundBlurriness;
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
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v0=`#include <common>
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
}`,y0=`#if DEPTH_PACKING == 3200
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
}`,M0=`#define DISTANCE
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
}`,S0=`#define DISTANCE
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,T0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`uniform float scale;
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
}`,A0=`uniform vec3 diffuse;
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
}`,E0=`#include <common>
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
}`,R0=`uniform vec3 diffuse;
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
}`,C0=`#define LAMBERT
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
}`,I0=`#define LAMBERT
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
}`,P0=`#define MATCAP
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
}`,L0=`#define MATCAP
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
}`,D0=`#define NORMAL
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
}`,N0=`#define NORMAL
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
}`,U0=`#define PHONG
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
}`,F0=`#define PHONG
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
}`,O0=`#define STANDARD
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
}`,B0=`#define STANDARD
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
}`,z0=`#define TOON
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
}`,k0=`#define TOON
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
}`,G0=`uniform float size;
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
}`,V0=`uniform vec3 diffuse;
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
}`,H0=`#include <common>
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
}`,W0=`uniform vec3 color;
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
}`,X0=`uniform float rotation;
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
}`,q0=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:pm,alphahash_pars_fragment:mm,alphamap_fragment:gm,alphamap_pars_fragment:_m,alphatest_fragment:xm,alphatest_pars_fragment:vm,aomap_fragment:ym,aomap_pars_fragment:Mm,batching_pars_vertex:Sm,batching_vertex:bm,begin_vertex:Tm,beginnormal_vertex:wm,bsdfs:Am,iridescence_fragment:Em,bumpmap_pars_fragment:Rm,clipping_planes_fragment:Cm,clipping_planes_pars_fragment:Im,clipping_planes_pars_vertex:Pm,clipping_planes_vertex:Lm,color_fragment:Dm,color_pars_fragment:Nm,color_pars_vertex:Um,color_vertex:Fm,common:Om,defaultnormal_vertex:Bm,displacementmap_pars_vertex:zm,displacementmap_vertex:km,emissivemap_fragment:Gm,emissivemap_pars_fragment:Vm,colorspace_fragment:Hm,colorspace_pars_fragment:Wm,envmap_fragment:Xm,envmap_common_pars_fragment:qm,envmap_pars_fragment:Ym,envmap_pars_vertex:Zm,envmap_physical_pars_fragment:rg,envmap_vertex:Jm,fog_vertex:$m,fog_pars_vertex:Km,fog_fragment:Qm,fog_pars_fragment:jm,gradientmap_pars_fragment:tg,lightmap_pars_fragment:eg,lights_lambert_fragment:ng,lights_lambert_pars_fragment:ig,lights_pars_begin:sg,lights_toon_fragment:og,lights_toon_pars_fragment:ag,lights_phong_fragment:lg,lights_phong_pars_fragment:cg,lights_physical_fragment:hg,lights_physical_pars_fragment:ug,lights_fragment_begin:fg,lights_fragment_maps:dg,lights_fragment_end:pg,lightprobes_pars_fragment:mg,logdepthbuf_fragment:gg,logdepthbuf_pars_fragment:_g,logdepthbuf_pars_vertex:xg,logdepthbuf_vertex:vg,map_fragment:yg,map_pars_fragment:Mg,map_particle_fragment:Sg,map_particle_pars_fragment:bg,metalnessmap_fragment:Tg,metalnessmap_pars_fragment:wg,morphinstance_vertex:Ag,morphcolor_vertex:Eg,morphnormal_vertex:Rg,morphtarget_pars_vertex:Cg,morphtarget_vertex:Ig,normal_fragment_begin:Pg,normal_fragment_maps:Lg,normal_pars_fragment:Dg,normal_pars_vertex:Ng,normal_vertex:Ug,normalmap_pars_fragment:Fg,clearcoat_normal_fragment_begin:Og,clearcoat_normal_fragment_maps:Bg,clearcoat_pars_fragment:zg,iridescence_pars_fragment:kg,opaque_fragment:Gg,packing:Vg,premultiplied_alpha_fragment:Hg,project_vertex:Wg,dithering_fragment:Xg,dithering_pars_fragment:qg,roughnessmap_fragment:Yg,roughnessmap_pars_fragment:Zg,shadowmap_pars_fragment:Jg,shadowmap_pars_vertex:$g,shadowmap_vertex:Kg,shadowmask_pars_fragment:Qg,skinbase_vertex:jg,skinning_pars_vertex:t0,skinning_vertex:e0,skinnormal_vertex:n0,specularmap_fragment:i0,specularmap_pars_fragment:s0,tonemapping_fragment:r0,tonemapping_pars_fragment:o0,transmission_fragment:a0,transmission_pars_fragment:l0,uv_pars_fragment:c0,uv_pars_vertex:h0,uv_vertex:u0,worldpos_vertex:f0,background_vert:d0,background_frag:p0,backgroundCube_vert:m0,backgroundCube_frag:g0,cube_vert:_0,cube_frag:x0,depth_vert:v0,depth_frag:y0,distance_vert:M0,distance_frag:S0,equirect_vert:b0,equirect_frag:T0,linedashed_vert:w0,linedashed_frag:A0,meshbasic_vert:E0,meshbasic_frag:R0,meshlambert_vert:C0,meshlambert_frag:I0,meshmatcap_vert:P0,meshmatcap_frag:L0,meshnormal_vert:D0,meshnormal_frag:N0,meshphong_vert:U0,meshphong_frag:F0,meshphysical_vert:O0,meshphysical_frag:B0,meshtoon_vert:z0,meshtoon_frag:k0,points_vert:G0,points_frag:V0,shadow_vert:H0,shadow_frag:W0,sprite_vert:X0,sprite_frag:q0},oo=class extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Ir(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ii(5,5,5),o=new si({name:"CubemapFromEquirect",uniforms:gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:fs});o.uniforms.tEquirect.value=e;let a=new _n(r,o),l=e.minFilter;return e.minFilter===ps&&(e.minFilter=ln),new Ks(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let o=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(o)}},xl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ks(1,10,null),this._boxMesh=new _n(new ii(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Mi||t.mapping===ki?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let r=this._boxMesh,o=this._cubeCamera;r.material=n,o.renderTarget=t,o.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),o.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};Y0=256,Ff=256,Z0=512,lh=class{constructor(t){this._cubeMapGenerator=new xl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let r=e*9-1,o=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(ml(6/o),16),Y0),l=Math.min(2*a,Ff),c=2/l,h=2/a,f=Math.max(Math.sqrt(Math.max(o*o-h*h/3-c*c/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=vl(a,!1,!1),n.texture.minFilter=ln);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=J0());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(f*f),u.level.value=Math.log2(d.width/l),u.sourceSize.value=l,u.radius.value=a>16?Math.ceil(4*f/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,r=t.mapping===Mi||t.mapping===ki?e[0].width||e[0].image.width:e.width/8,o=Math.min(Math.max(ml(r),Ff),Z0);return this._sourceTarget!==null&&this._sourceTarget.width!==o&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=vl(o,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};It={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},li={basic:{uniforms:en([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:en([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new se(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:en([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:en([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:en([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new se(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:en([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:en([It.points,It.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:en([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:en([It.common,It.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:en([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:en([It.sprite,It.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:en([It.common,It.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:en([It.lights,It.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};li.physical={uniforms:en([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};gl={r:0,b:0,g:0},$0=new ye,nd=new te;nd.set(-1,0,0,0,1,0,0,0,1);Of=256,n_=3,i_=20,id=256,sd=16,s_=3,r_=new O,o_=new se,yl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,r=100,o={}){let{size:a=256,position:l=r_}=o,c=this._renderer;this._setSize(a);let h=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,m=c.autoClearDepth,p=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(o_));let g=new Ks(n,r,f);return g.position.copy(l),g.update(c,t),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=m,c.autoClearStencil=p,t.background=v,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Of,ml(t))}_fromTexture(t,e){t.mapping===Mi||t.mapping===ki?this._setSize(t.image.length===0?Of:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=vl(t,!1,!1),n=Math.log2(t)-n_;for(let r=0;r<=n;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=vl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=a_(),this._integrationMaterial=l_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(e/sd);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-s_)o.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=l>0?Math.log2(e)+.5*Math.log2(6/(id*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=c_());let n=this._blurMaterial,r=n.uniforms,o=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=o.texture,this._cubeMapGenerator.render(t,0,n),r.envMap.value=t.texture,this._cubeMapGenerator.render(o,0,n)}};__={[Dc]:"LINEAR_TONE_MAPPING",[Nc]:"REINHARD_TONE_MAPPING",[Uc]:"CINEON_TONE_MAPPING",[Fc]:"ACES_FILMIC_TONE_MAPPING",[Bc]:"AGX_TONE_MAPPING",[zc]:"NEUTRAL_TONE_MAPPING",[Oc]:"CUSTOM_TONE_MAPPING"};rd=new cn,od=new vi(1,1),ad=new Pr(1),ld=new wr,cd=new la,hd=new Ir,Bf=[],zf=[],kf=new Float32Array(16),Gf=new Float32Array(9),Vf=new Float32Array(4);ch=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=B_(e.type)}},hh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sx(e.type)}},uh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let o=0,a=r.length;o!==a;++o){let l=r[o];l.setValue(t,e[l.id],n)}}},oh=/(\w+)(\])?(\[|\.)?/g;nr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),c=t.getUniformLocation(e,l.name);rx(l,c,this)}let r=[],o=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):o.push(a);r.length>0&&(this.seq=r.concat(o))}setValue(t,e,n,r){let o=this.map[e];o!==void 0&&o.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let o=0,a=e.length;o!==a;++o){let l=e[o],c=n[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,o=t.length;r!==o;++r){let a=t[r];a.id in e&&n.push(a)}return n}};ox=37297,ax=0;Xf=new te;ux={[Dc]:"Linear",[Nc]:"Reinhard",[Uc]:"Cineon",[Fc]:"ACESFilmic",[Bc]:"AgX",[zc]:"Neutral",[Oc]:"Custom"};_l=new O;_x=/^[ \t]*#include +<([\w\d./]+)>/gm;vx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Mx={[us]:"SHADOWMAP_TYPE_PCF",[Qs]:"SHADOWMAP_TYPE_VSM"};bx={[ki]:"ENVMAP_MODE_REFRACTION"};wx={[Lc]:"ENVMAP_BLENDING_MULTIPLY",[hf]:"ENVMAP_BLENDING_MIX",[uf]:"ENVMAP_BLENDING_ADD"};Rx=0,dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ph(t),e.set(t,n)),n}},ph=class{constructor(t){this.id=Rx++,this.code=t,this.usedTimes=0}};Fx=0;kx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gx=`uniform sampler2D shadow_pass;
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
}`,Vx=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Hx=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],td=new ye,so=new O,ah=new O;Zx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jx=`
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

}`,mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Lr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new si({vertexShader:Zx,fragmentShader:Jx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _n(new as(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gh=class extends ti{constructor(t,e){super();let n=this,r=null,o=1,a=null,l="local-floor",c=1,h=null,f=null,d=null,u=null,m=null,p=null,v=typeof XRWebGLBinding<"u",g=new mh,_={},y=e.getContextAttributes(),w=null,b=null,C=[],A=[],x=new pt,M=null,I=null,E=new mn;E.viewport=new Re;let P=new mn;P.viewport=new Re;let z=[E,P],F=new Ca,N=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let dt=C[X];return dt===void 0&&(dt=new zs,C[X]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(X){let dt=C[X];return dt===void 0&&(dt=new zs,C[X]=dt),dt.getGripSpace()},this.getHand=function(X){let dt=C[X];return dt===void 0&&(dt=new zs,C[X]=dt),dt.getHandSpace()};function k(X){let dt=A.indexOf(X.inputSource);if(dt===-1)return;let wt=C[dt];wt!==void 0&&(wt.update(X.inputSource,X.frame,h||a),wt.dispatchEvent({type:X.type,data:X.inputSource}))}function G(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",K);for(let X=0;X<C.length;X++){let dt=A[X];dt!==null&&(A[X]=null,C[X].disconnect(dt))}N=null,U=null,g.reset();for(let X in _)delete _[X];if(t.setRenderTarget(w),m=null,u=null,d=null,r=null,b=null,ct.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),I!==null){let X=I.camera;X.fov=I.fov,X.zoom=I.zoom,X.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){o=X,n.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){l=X,n.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(X){h=X},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(r,e)),d},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(w=t.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",G),r.addEventListener("inputsourceschange",K),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Bt=null,rt=null;y.depth&&(rt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=y.stencil?oi:jn,Bt=y.stencil?ms:kn);let ut={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:o};d=this.getBinding(),u=d.createProjectionLayer(ut),r.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new hn(u.textureWidth,u.textureHeight,{format:Vn,type:xn,depthTexture:new vi(u.textureWidth,u.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let wt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:o};m=new XRWebGLLayer(r,e,wt),r.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new hn(m.framebufferWidth,m.framebufferHeight,{format:Vn,type:xn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await r.requestReferenceSpace(l),ct.setContext(r),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(X){for(let dt=0;dt<X.removed.length;dt++){let wt=X.removed[dt],Bt=A.indexOf(wt);Bt>=0&&(A[Bt]=null,C[Bt].disconnect(wt))}for(let dt=0;dt<X.added.length;dt++){let wt=X.added[dt],Bt=A.indexOf(wt);if(Bt===-1){for(let ut=0;ut<C.length;ut++)if(ut>=A.length){A.push(wt),Bt=ut;break}else if(A[ut]===null){A[ut]=wt,Bt=ut;break}if(Bt===-1)break}let rt=C[Bt];rt&&rt.connect(wt)}}function q(X,dt){dt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(dt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let dt=X.near,wt=X.far;g.texture!==null&&(g.depthNear>0&&(dt=g.depthNear),g.depthFar>0&&(wt=g.depthFar)),F.near=P.near=E.near=dt,F.far=P.far=E.far=wt,(N!==F.near||U!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),N=F.near,U=F.far),F.layers.mask=X.layers.mask|6,E.layers.mask=F.layers.mask&-5,P.layers.mask=F.layers.mask&-3;let Bt=X.parent,rt=F.cameras;q(F,Bt);for(let ut=0;ut<rt.length;ut++)q(rt[ut],Bt);F.projectionMatrix.copy(E.projectionMatrix),F.projectionMatrixInverse.copy(E.projectionMatrixInverse),I===null&&X.isPerspectiveCamera&&(I={camera:X,fov:X.fov,zoom:X.zoom}),j(X,F,Bt)};function j(X,dt,wt){wt===null?X.matrix.copy(dt.matrixWorld):(X.matrix.copy(wt.matrixWorld),X.matrix.invert(),X.matrix.multiply(dt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(dt.projectionMatrix),X.projectionMatrixInverse.copy(dt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ra*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(X){c=X,u!==null&&(u.fixedFoveation=X),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(X){return _[X]};let ft=null;function it(X,dt){if(f=dt.getViewerPose(h||a),p=dt,f!==null){let wt=f.views;m!==null&&(t.setRenderTargetFramebuffer(b,m.framebuffer),t.setRenderTarget(b));let Bt=!1;wt.length!==F.cameras.length&&(F.cameras.length=0,Bt=!0);for(let Dt=0;Dt<wt.length;Dt++){let jt=wt[Dt],qt=null;if(m!==null)qt=m.getViewport(jt);else{let vt=d.getViewSubImage(u,jt);qt=vt.viewport,Dt===0&&(t.setRenderTargetTextures(b,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(b))}let et=z[Dt];et===void 0&&(et=new mn,et.layers.enable(Dt),et.viewport=new Re,z[Dt]=et),et.matrix.fromArray(jt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(jt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(qt.x,qt.y,qt.width,qt.height),Dt===0&&(F.matrix.copy(et.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Bt===!0&&F.cameras.push(et)}let rt=r.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let Dt=d.getDepthInformation(wt[0]);Dt&&Dt.isValid&&Dt.texture&&g.init(Dt,r.renderState)}if(rt&&rt.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let Dt=0;Dt<wt.length;Dt++){let jt=wt[Dt].camera;if(jt){let qt=_[jt];qt||(qt=new Lr,_[jt]=qt);let et=d.getCameraImage(jt);qt.sourceTexture=et}}}}for(let wt=0;wt<C.length;wt++){let Bt=A[wt],rt=C[wt];Bt!==null&&rt!==void 0&&rt.update(Bt,dt,h||a)}ft&&ft(X,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),p=null}let ct=new ed;ct.setAnimationLoop(it),this.setAnimationLoop=function(X){ft=X},this.dispose=function(){}}},$x=new ye,ud=new te;ud.set(-1,0,0,0,1,0,0,0,1);jx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ai=null;Ml=class{constructor(t={}){let{canvas:e=Sf(),context:n=null,depth:r=!0,stencil:o=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:m=xn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=m,g=new Set([Oa,Fa,Ua]),_=new Set([xn,kn,tr,ms,La,Da]),y=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,A=null,x=[],M=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,P=!1,z=null,F=null,N=null,U=null;this._outputColorSpace=Ze;let k=0,G=0,K=null,q=-1,j=null,ft=new Re,it=new Re,ct=null,X=new se(0),dt=0,wt=e.width,Bt=e.height,rt=1,ut=null,nt=null,Dt=new Re(0,0,wt,Bt),jt=new Re(0,0,wt,Bt),qt=!1,et=new Ni,vt=new ca,ht=!1,Pt=!1,gt=new ye,Yt=new O,Mt=new Re,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function oe(){return K===null?rt:1}let D=n;function Me(T,B){return e.getContext(T,B)}let Kt,de,lt,Te,Vt,Ht,R,S,V,st,tt,yt,St,Z,J,_t,Ut,L,Q,ot,xt,At,Rt;try{let T={alpha:!0,depth:r,stencil:o,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),D===null){let B="webgl2";if(D=Me(B,T),D===null)throw Me(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(T){throw e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Xt("WebGLRenderer: "+T.message),T}function Zt(){Kt=new u_(D),Kt.init(),xt=new Yx(D,Kt),de=new t_(D,Kt,t,xt),lt=new Xx(D,Kt),de.reversedDepthBuffer&&u&&lt.buffers.depth.setReversed(!0),F=D.createFramebuffer(),N=D.createFramebuffer(),U=D.createFramebuffer(),Te=new p_(D),Vt=new Px,Ht=new qx(D,Kt,lt,Vt,de,xt,Te),R=new h_(E),S=new dm(D),At=new Q0(D,S),V=new f_(D,S,Te,At),st=new g_(D,V,S,At,Te),L=new m_(D,de,Ht),J=new e_(Vt),tt=new Ix(E,R,Kt,de,At,J),yt=new Kx(E,Vt),St=new Dx,Z=new zx(Kt),Ut=new K0(E,R,lt,st,p,c),_t=new Wx(E,st,de),Rt=new Qx(D,Te,de,lt),Q=new j0(D,Kt,Te),ot=new d_(D,Kt,Te),Te.programs=tt.programs,E.capabilities=de,E.extensions=Kt,E.properties=Vt,E.renderLists=St,E.shadowMap=_t,E.state=lt,E.info=Te}v!==xn&&(I=new x_(v,e.width,e.height,l,r,o));let at=new gh(E,D);this.xr=at,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let T=Kt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Kt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(T){T===void 0||T===rt||(rt=T,this.setSize(wt,Bt,!1))},this.getSize=function(T){return T.set(wt,Bt)},this.setSize=function(T,B,Y=!0){if(at.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=T,Bt=B,e.width=Math.floor(T*rt),e.height=Math.floor(B*rt),Y===!0&&(e.style.width=T+"px",e.style.height=B+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(wt*rt,Bt*rt).floor()},this.setDrawingBufferSize=function(T,B,Y){wt=T,Bt=B,rt=Y,e.width=Math.floor(T*Y),e.height=Math.floor(B*Y),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,T,B)},this.setEffects=function(T){if(v===xn){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let B=0;B<T.length;B++)if(T[B].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ft)},this.getViewport=function(T){return T.copy(Dt)},this.setViewport=function(T,B,Y,H){T.isVector4?Dt.set(T.x,T.y,T.z,T.w):Dt.set(T,B,Y,H),lt.viewport(ft.copy(Dt).multiplyScalar(oe()).round())},this.getScissor=function(T){return T.copy(jt)},this.setScissor=function(T,B,Y,H){T.isVector4?jt.set(T.x,T.y,T.z,T.w):jt.set(T,B,Y,H),lt.scissor(it.copy(jt).multiplyScalar(oe()).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(T){lt.setScissorTest(qt=T)},this.setOpaqueSort=function(T){ut=T},this.setTransparentSort=function(T){nt=T},this.getClearColor=function(T){return T.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,Y=!0){let H=0;if(T){let W=!1;if(K!==null){let bt=K.texture.format;W=g.has(bt)}if(W){let bt=K.texture.type,Ft=_.has(bt),Tt=Ut.getClearColor(),Lt=Ut.getClearAlpha(),Wt=Tt.r,Qt=Tt.g,pe=Tt.b;Ft?(y[0]=Wt,y[1]=Qt,y[2]=pe,y[3]=Lt,D.clearBufferuiv(D.COLOR,0,y)):(w[0]=Wt,w[1]=Qt,w[2]=pe,w[3]=Lt,D.clearBufferiv(D.COLOR,0,w))}else H|=D.COLOR_BUFFER_BIT}B&&(H|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(H|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&D.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),z=T},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),I!==null&&I.dispose(),Ut.dispose(),St.dispose(),Z.dispose(),Ht.dispose(),Vt.dispose(),R.dispose(),st.dispose(),V.dispose(),At.dispose(),Rt.dispose(),tt.dispose(),at.dispose(),at.removeEventListener("sessionstart",Bh),at.removeEventListener("sessionend",zh),$i.stop()};function ae(T){T.preventDefault(),Qc("WebGLRenderer: Context Lost."),P=!0}function Gt(){Qc("WebGLRenderer: Context Restored."),P=!1;let T=Te.autoReset,B=_t.enabled,Y=_t.autoUpdate,H=_t.needsUpdate,W=_t.type;Zt(),Te.autoReset=T,_t.enabled=B,_t.autoUpdate=Y,_t.needsUpdate=H,_t.type=W}function Ct(T){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function le(T){let B=T.target;B.removeEventListener("dispose",le),ke(B)}function ke(T){Dn(T),Vt.remove(T)}function Dn(T){let B=Vt.get(T).programs;B!==void 0&&(B.forEach(function(Y){tt.releaseProgram(Y)}),(T.isShaderMaterial||T.isNodeMaterial)&&tt.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,Y,H,W,bt){B===null&&(B=ee);let Ft=W.isMesh&&W.matrixWorld.determinantAffine()<0,Tt=Gd(T,B,Y,H,W);lt.setMaterial(H,Ft);let Lt=Y.index,Wt=1;if(H.wireframe===!0){if(Lt=V.getWireframeAttribute(Y),Lt===void 0)return;Wt=2}let Qt=Y.drawRange,pe=Y.attributes.position,kt=Qt.start*Wt,ue=(Qt.start+Qt.count)*Wt;bt!==null&&(kt=Math.max(kt,bt.start*Wt),ue=Math.min(ue,(bt.start+bt.count)*Wt)),Lt!==null?(kt=Math.max(kt,0),ue=Math.min(ue,Lt.count)):pe!=null&&(kt=Math.max(kt,0),ue=Math.min(ue,pe.count));let Oe=ue-kt;if(Oe<0||Oe===1/0)return;At.setup(W,H,Tt,Y,Lt);let Ie,Ee=Q;if(Lt!==null&&(Ie=S.get(Lt),Ee=ot,Ee.setIndex(Ie)),W.isMesh)H.wireframe===!0?(lt.setLineWidth(H.wireframeLinewidth*oe()),Ee.setMode(D.LINES)):Ee.setMode(D.TRIANGLES);else if(W.isLine){let $e=H.linewidth;$e===void 0&&($e=1),lt.setLineWidth($e*oe()),W.isLineSegments?Ee.setMode(D.LINES):W.isLineLoop?Ee.setMode(D.LINE_LOOP):Ee.setMode(D.LINE_STRIP)}else W.isPoints?Ee.setMode(D.POINTS):W.isSprite&&Ee.setMode(D.TRIANGLES);if(W.isBatchedMesh)if(Kt.get("WEBGL_multi_draw"))Ee.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let $e=W._multiDrawStarts,Ot=W._multiDrawCounts,rn=W._multiDrawCount,ve=Lt?S.get(Lt).bytesPerElement:1,Ki=Vt.get(H).currentProgram.getUniforms();for(let Ke=0;Ke<rn;Ke++)Ki.setValue(D,"_gl_DrawID",Ke),Ee.render($e[Ke]/ve,Ot[Ke])}else if(W.isInstancedMesh)Ee.renderInstances(kt,Oe,W.count);else if(Y.isInstancedBufferGeometry){let $e=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ot=Math.min(Y.instanceCount,$e);Ee.renderInstances(kt,Oe,Ot)}else Ee.render(kt,Oe)};function Oh(T,B,Y,H){z!==null&&T.isNodeMaterial&&z.setObject(H,T),ht===!0&&J.setState(T,Y,!1),T.transparent===!0&&T.side===In&&T.forceSinglePass===!1?(T.side=un,T.needsUpdate=!0,ur(T,B,H),T.side=zi,T.needsUpdate=!0,ur(T,B,H),T.side=In):ur(T,B,H)}this.compile=function(T,B,Y=null){Y===null&&(Y=T),z!==null&&z.renderStart(T,B,Y),A=Z.get(Y),A.init(B),M.push(A),Y.traverseVisible(function(W){W.isLight&&W.layers.test(B.layers)&&(A.pushLight(W),W.castShadow&&A.pushShadow(W))}),T!==Y&&T.traverseVisible(function(W){W.isLight&&W.layers.test(B.layers)&&(A.pushLight(W),W.castShadow&&A.pushShadow(W))}),A.setupLights(),z!==null&&z.updateLights(A.state.lightsArray),Pt=this.localClippingEnabled,ht=J.init(this.clippingPlanes,Pt),ht===!0&&J.setGlobalState(this.clippingPlanes,B),z!==null&&_t.render(A.state.shadowsArray,Y,B);let H=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let bt=W.material;if(bt)if(Array.isArray(bt))for(let Ft=0;Ft<bt.length;Ft++){let Tt=bt[Ft];Oh(Tt,Y,B,W),H.add(Tt)}else Oh(bt,Y,B,W),H.add(bt)}),A=M.pop(),z!==null&&z.renderEnd(),H},this.compileAsync=function(T,B,Y=null){let H=this.compile(T,B,Y);return new Promise(W=>{function bt(){if(H.forEach(function(Ft){let Lt=Vt.get(Ft).currentProgram;(Lt===void 0||Lt.isReady())&&H.delete(Ft)}),H.size===0){W(T);return}setTimeout(bt,10)}Kt.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Ol=null;function zd(T){Ol&&Ol(T)}function Bh(){$i.stop()}function zh(){$i.start()}let $i=new ed;$i.setAnimationLoop(zd),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(T){Ol=T,at.setAnimationLoop(T),T===null?$i.stop():$i.start()},at.addEventListener("sessionstart",Bh),at.addEventListener("sessionend",zh),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;z!==null&&z.renderStart(T,B);let Y=at.enabled===!0&&at.isPresenting===!0,H=I!==null&&(K===null||Y)&&I.begin(E,K);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(B),B=at.getCamera()),T.isScene===!0&&T.onBeforeRender(E,T,B,K),A=Z.get(T,M.length),A.init(B),A.state.textureUnits=Ht.getTextureUnits(),M.push(A),gt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?vt.setFromArrayCamera(B):et.setFromProjectionMatrix(gt,Cn,B.reversedDepth),Pt=this.localClippingEnabled,ht=J.init(this.clippingPlanes,Pt),C=St.get(T,x.length),C.init(),x.push(C),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Ft=E.xr.getDepthSensingMesh();Ft!==null&&Bl(Ft,B,-1/0,E.sortObjects)}Bl(T,B,0,E.sortObjects),C.finish(),z!==null&&z.updateLights(A.state.lightsArray),E.sortObjects===!0&&C.sort(ut,nt),ne=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,ne&&Ut.addToRenderList(C,T),this.info.autoReset===!0&&this.info.reset(),ht===!0&&J.beginShadows();let W=A.state.shadowsArray;if(_t.render(W,T,B),ht===!0&&J.endShadows(),(H&&I.hasRenderPass())===!1){let Ft=C.opaque,Tt=C.transmissive;if(A.setupLights(),B.isArrayCamera){let Lt=B.cameras;if(Tt.length>0)for(let Wt=0,Qt=Lt.length;Wt<Qt;Wt++){let pe=Lt[Wt];Gh(Ft,Tt,T,pe)}ne&&Ut.render(T);for(let Wt=0,Qt=Lt.length;Wt<Qt;Wt++){let pe=Lt[Wt];kh(C,T,pe,pe.viewport)}}else Tt.length>0&&Gh(Ft,Tt,T,B),ne&&Ut.render(T),kh(C,T,B)}K!==null&&G===0&&(Ht.updateMultisampleRenderTarget(K),Ht.updateRenderTargetMipmap(K)),H&&I.end(E),T.isScene===!0&&T.onAfterRender(E,T,B),At.resetDefaultState(),q=-1,j=null,M.pop(),M.length>0?(A=M[M.length-1],Ht.setTextureUnits(A.state.textureUnits),ht===!0&&J.setGlobalState(E.clippingPlanes,A.state.camera)):A=null,x.pop(),x.length>0?C=x[x.length-1]:C=null,z!==null&&z.renderEnd()};function Bl(T,B,Y,H){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)A.pushLight(T),T.castShadow&&A.pushShadow(T);else if(T.isSprite){let Ft=B.isArrayCamera?vt:et;if(!T.frustumCulled||T.intersectsFrustum(Ft)){H&&Mt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(gt);let Tt=st.update(T),Lt=T.material;Lt.visible&&C.push(T,Tt,Lt,Y,Mt.z,null,B)}}else if(T.isMesh||T.isLine||T.isPoints){let Ft=B.isArrayCamera?vt:et;if(!T.frustumCulled||T.intersectsFrustum(Ft)){let Tt=st.update(T),Lt=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Mt.copy(T.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Mt.copy(Tt.boundingSphere.center)),Mt.applyMatrix4(T.matrixWorld).applyMatrix4(gt)),Array.isArray(Lt)){let Wt=Tt.groups;for(let Qt=0,pe=Wt.length;Qt<pe;Qt++){let kt=Wt[Qt],ue=Lt[kt.materialIndex];ue&&ue.visible&&C.push(T,Tt,ue,Y,Mt.z,kt,B)}}else Lt.visible&&C.push(T,Tt,Lt,Y,Mt.z,null,B)}}}let bt=T.children;for(let Ft=0,Tt=bt.length;Ft<Tt;Ft++)Bl(bt[Ft],B,Y,H)}function kh(T,B,Y,H){let{opaque:W,transmissive:bt,transparent:Ft}=T;A.setupLightsView(Y),ht===!0&&J.setGlobalState(E.clippingPlanes,Y),H&&lt.viewport(ft.copy(H)),W.length>0&&mo(W,B,Y),bt.length>0&&mo(bt,B,Y),Ft.length>0&&mo(Ft,B,Y),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Gh(T,B,Y,H){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[H.id]===void 0){let kt=Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[H.id]=new hn(1,1,{generateMipmaps:!0,type:kt?Gn:xn,minFilter:ps,samples:Math.max(4,de.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let bt=A.state.transmissionRenderTarget[H.id],Ft=H.viewport||ft;bt.setSize(Ft.z*E.transmissionResolutionScale,Ft.w*E.transmissionResolutionScale);let Tt=E.getRenderTarget(),Lt=E.getActiveCubeFace(),Wt=E.getActiveMipmapLevel();E.setRenderTarget(bt),E.getClearColor(X),dt=E.getClearAlpha(),dt<1&&E.setClearColor(16777215,.5),E.clear(),ne&&Ut.render(Y);let Qt=E.toneMapping;E.toneMapping=ri;let pe=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),A.setupLightsView(H),ht===!0&&J.setGlobalState(E.clippingPlanes,H),mo(T,Y,H),Ht.updateMultisampleRenderTarget(bt),Ht.updateRenderTargetMipmap(bt),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let ue=0,Oe=B.length;ue<Oe;ue++){let Ie=B[ue],{object:Ee,geometry:$e,material:Ot,group:rn}=Ie;if(Ot.side===In&&Ee.layers.test(H.layers)){let ve=Ot.side;Ot.side=un,Ot.needsUpdate=!0,Vh(Ee,Y,H,$e,Ot,rn),Ot.side=ve,Ot.needsUpdate=!0,kt=!0}}kt===!0&&(Ht.updateMultisampleRenderTarget(bt),Ht.updateRenderTargetMipmap(bt))}E.setRenderTarget(Tt,Lt,Wt),E.setClearColor(X,dt),pe!==void 0&&(H.viewport=pe),E.toneMapping=Qt}function mo(T,B,Y){let H=B.isScene===!0?B.overrideMaterial:null;for(let W=0,bt=T.length;W<bt;W++){let Ft=T[W],{object:Tt,geometry:Lt,group:Wt}=Ft,Qt=Ft.material;Qt.allowOverride===!0&&H!==null&&(Qt=H),Tt.layers.test(Y.layers)&&Vh(Tt,B,Y,Lt,Qt,Wt)}}function Vh(T,B,Y,H,W,bt){z!==null&&W.isNodeMaterial&&z.setObject(T,W),T.onBeforeRender(E,B,Y,H,W,bt),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(E,B,Y,H,T,bt),W.transparent===!0&&W.side===In&&W.forceSinglePass===!1?(W.side=un,W.needsUpdate=!0,E.renderBufferDirect(Y,B,H,W,T,bt),W.side=zi,W.needsUpdate=!0,E.renderBufferDirect(Y,B,H,W,T,bt),W.side=In):E.renderBufferDirect(Y,B,H,W,T,bt),T.onAfterRender(E,B,Y,H,W,bt)}function Hh(T){let B=0;for(let Y of T)Y.texture!==null&&B++;return B}function ur(T,B,Y){B.isScene!==!0&&(B=ee);let H=Vt.get(T),W=A.state.lights,bt=A.state.shadowsArray,Ft=W.state.version,Tt=tt.getParameters(T,W.state,bt,B,Y,A.state.lightProbeGridArray),Lt=tt.getProgramCacheKey(Tt),Wt=H.programs;H.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?B.environment:null,H.fog=B.fog;let Qt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;H.envMap=R.get(T.envMap||H.environment,Qt),H.envMapRotation=H.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Wt===void 0&&(T.addEventListener("dispose",le),Wt=new Map,H.programs=Wt,H.programVariants=new Map);let pe=Wt.get(Lt);if(pe!==void 0){if(H.currentProgram===pe&&H.lightsStateVersion===Ft)return Xh(T,Tt),pe}else Tt.uniforms=tt.getUniforms(T),z!==null&&T.isNodeMaterial&&z.build(T,Y,Tt),T.onBeforeCompile(Tt,E),pe=tt.acquireProgram(Tt,Lt),Wt.set(Lt,pe),H.uniforms=Tt.uniforms;let kt=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(kt.clippingPlanes=J.uniform),Xh(T,Tt),H.needsLights=Hd(T),H.lightsStateVersion=Ft,H.needsLights&&(kt.ambientLightColor.value=W.state.ambient,kt.sunLights.value=W.state.sun,kt.sunLightShadows.value=W.state.sunShadow,kt.directionalLights.value=W.state.directional,kt.directionalLightShadows.value=W.state.directionalShadow,kt.spotLights.value=W.state.spot,kt.spotLightShadows.value=W.state.spotShadow,kt.rectAreaLights.value=W.state.rectArea,kt.ltc_1.value=W.state.rectAreaLTC1,kt.ltc_2.value=W.state.rectAreaLTC2,kt.pointLights.value=W.state.point,kt.pointLightShadows.value=W.state.pointShadow,kt.hemisphereLights.value=W.state.hemi,kt.sunShadowMatrix.value=W.state.sunShadowMatrix,kt.sunShadowCascade.value=W.state.sunShadowCascade,kt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,kt.spotLightMatrix.value=W.state.spotLightMatrix,kt.spotLightMap.value=W.state.spotLightMap,kt.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=Hh(A.state.lightProbeGridArray),H.currentProgram=pe,H.uniformsList=null,pe}function kd(T,B,Y,H,W){let bt=Vt.get(T),Ft=bt.currentProgram.id+","+H+","+W,Tt=bt.programVariants.get(Ft);return Tt===void 0?(Tt=ur(T,B,Y),bt.programVariants.set(Ft,Tt)):(bt.currentProgram=Tt,bt.uniformsList=null,bt.outputColorSpace=H,bt.toneMapping=W),Tt}function Wh(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=nr.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function Xh(T,B){let Y=Vt.get(T);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function Gd(T,B,Y,H,W){B.isScene!==!0&&(B=ee),Ht.resetTextureUnits();let bt=B.fog,Ft=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?B.environment:null,Tt=K===null?E.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:me.workingColorSpace,Lt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Wt=R.get(H.envMap||Ft,Lt),Qt=H.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pe=!!Y.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),kt=!!Y.morphAttributes.position,ue=!!Y.morphAttributes.normal,Oe=!!Y.morphAttributes.color,Ie=ri;H.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ie=E.toneMapping);let Ee=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,$e=Ee!==void 0?Ee.length:0,Ot=Vt.get(H),rn=A.state.lights;if(ht===!0&&(Pt===!0||T!==j)){let Pe=T===j&&H.id===q;J.setState(H,T,Pe)}let ve=!1,Ki=!1;H.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==rn.state.version||W.isBatchedMesh&&Ot.batching===!1||!W.isBatchedMesh&&Ot.batching===!0||W.isBatchedMesh&&Ot.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ot.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ot.instancing===!1||!W.isInstancedMesh&&Ot.instancing===!0||W.isSkinnedMesh&&Ot.skinning===!1||!W.isSkinnedMesh&&Ot.skinning===!0||W.isInstancedMesh&&Ot.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ot.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ot.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ot.instancingMorph===!1&&W.morphTexture!==null||Ot.envMap!==Wt||H.fog===!0&&Ot.fog!==bt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==J.numPlanes||Ot.numIntersection!==J.numIntersection)||Ot.vertexAlphas!==Qt||Ot.vertexTangents!==pe||Ot.morphTargets!==kt||Ot.morphNormals!==ue||Ot.morphColors!==Oe||Ot.morphTargetsCount!==$e||Ot.numLightProbeGrids!==Hh(A.state.lightProbeGridArray)?ve=!0:(Ot.outputColorSpace!==Tt||Ot.toneMapping!==Ie)&&(Ki=!0):(ve=!0,Ot.__version=H.version);let Ke=Ot.currentProgram;(ve===!0||Ki===!0)&&(Ke=Ki===!0?kd(H,B,W,Tt,Ie):ur(H,B,W),z&&H.isNodeMaterial&&z.onUpdateProgram(H,Ke,Ot));let go=!1,wi=!1,Qi=!1,_e=Ke.getUniforms(),qe=Ot.uniforms;if(lt.useProgram(Ke.program)&&(go=!0,wi=!0,Qi=!0),H.id!==q&&(q=H.id,wi=!0),go||j!==T){lt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),_e.setValue(D,"projectionMatrix",T.projectionMatrix),_e.setValue(D,"viewMatrix",T.matrixWorldInverse);let Ve=_e.map.cameraPosition;Ve!==void 0&&Ve.setValue(D,Yt.setFromMatrixPosition(T.matrixWorld)),de.logarithmicDepthBuffer&&_e.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&_e.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),j!==T&&(j=T,wi=!0,Qi=!0)}if(Ot.needsLights&&(rn.state.sunShadowMap.length>0&&_e.setValue(D,"sunShadowMap",rn.state.sunShadowMap,Ht),rn.state.directionalShadowMap.length>0&&_e.setValue(D,"directionalShadowMap",rn.state.directionalShadowMap,Ht),rn.state.spotShadowMap.length>0&&_e.setValue(D,"spotShadowMap",rn.state.spotShadowMap,Ht),rn.state.pointShadowMap.length>0&&_e.setValue(D,"pointShadowMap",rn.state.pointShadowMap,Ht)),W.isSkinnedMesh){_e.setOptional(D,W,"bindMatrix"),_e.setOptional(D,W,"bindMatrixInverse");let Pe=W.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),_e.setValue(D,"boneTexture",Pe.boneTexture,Ht))}W.isBatchedMesh&&(_e.setOptional(D,W,"batchingTexture"),_e.setValue(D,"batchingTexture",W._matricesTexture,Ht),_e.setOptional(D,W,"batchingIdTexture"),_e.setValue(D,"batchingIdTexture",W._indirectTexture,Ht),_e.setOptional(D,W,"batchingColorTexture"),W._colorsTexture!==null&&_e.setValue(D,"batchingColorTexture",W._colorsTexture,Ht));let Nn=Y.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&L.update(W,Y,Ke),(wi||Ot.receiveShadow!==W.receiveShadow)&&(Ot.receiveShadow=W.receiveShadow,_e.setValue(D,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&B.environment!==null&&(qe.envMapIntensity.value=B.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=tv()),wi){if(_e.setValue(D,"toneMappingExposure",E.toneMappingExposure),Ot.needsLights&&Vd(qe,Qi),bt&&H.fog===!0&&yt.refreshFogUniforms(qe,bt),yt.refreshMaterialUniforms(qe,H,rt,Bt,A.state.transmissionRenderTarget[T.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let Pe=b,Ve=0;for(let Yn of A.state.lightProbeGridArray)Yn.texture!==null&&(Pe.textures[Ve]=Yn.texture,Pe.min[Ve]=Yn.boundingBox.min,Pe.max[Ve]=Yn.boundingBox.max,Pe.resolution[Ve]=Yn.resolution,Pe.intensity[Ve]=Yn.intensity,Ve++);for(let Yn in Pe)Pe[Yn].length=Ve;qe.probesSH.value=Pe.textures,qe.probesMin.value=Pe.min,qe.probesMax.value=Pe.max,qe.probesResolution.value=Pe.resolution,qe.probesIntensity.value=Pe.intensity}nr.upload(D,Wh(Ot),qe,Ht)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(nr.upload(D,Wh(Ot),qe,Ht),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&_e.setValue(D,"center",W.center),_e.setValue(D,"modelViewMatrix",W.modelViewMatrix),_e.setValue(D,"normalMatrix",W.normalMatrix),_e.setValue(D,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let Pe=H.uniformsGroups;for(let Ve=0,Yn=Pe.length;Ve<Yn;Ve++){let Yh=Pe[Ve];Rt.update(Yh,Ke),Rt.bind(Yh,Ke)}}return Ke}function Vd(T,B){T.ambientLightColor.needsUpdate=B,T.sunLights.needsUpdate=B,T.sunLightShadows.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function Hd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(T,B,Y){let H=Vt.get(T);H.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Vt.get(T.texture).__webglTexture=B,Vt.get(T.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Y,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){let Y=Vt.get(T);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,Y=0){K=T,k=B,G=Y;let H=null,W=!1,bt=!1;if(T){let Tt=Vt.get(T);if(Tt.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(D.FRAMEBUFFER,Tt.__webglFramebuffer),ft.copy(T.viewport),it.copy(T.scissor),ct=T.scissorTest,lt.viewport(ft),lt.scissor(it),lt.setScissorTest(ct),q=-1;return}else if(Tt.__webglFramebuffer===void 0)Ht.setupRenderTarget(T);else if(Tt.__hasExternalTextures)Ht.rebindTextures(T,Vt.get(T.texture).__webglTexture,Vt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Qt=T.depthTexture;if(Tt.__boundDepthTexture!==Qt){if(Qt!==null&&Vt.has(Qt)&&(T.width!==Qt.image.width||T.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(T)}}let Lt=T.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(bt=!0);let Wt=Vt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Wt[B])?H=Wt[B][Y]:H=Wt[B],W=!0):T.samples>0&&Ht.useMultisampledRTT(T)===!1?H=Vt.get(T).__webglMultisampledFramebuffer:Array.isArray(Wt)?H=Wt[Y]:H=Wt,ft.copy(T.viewport),it.copy(T.scissor),ct=T.scissorTest}else ft.copy(Dt).multiplyScalar(rt).round(),it.copy(jt).multiplyScalar(rt).round(),ct=qt;if(Y!==0&&(H=F),lt.bindFramebuffer(D.FRAMEBUFFER,H)&&lt.drawBuffers(T,H),lt.viewport(ft),lt.scissor(it),lt.setScissorTest(ct),W){let Tt=Vt.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+B,Tt.__webglTexture,Y)}else if(bt){let Tt=B;for(let Lt=0;Lt<T.textures.length;Lt++){let Wt=Vt.get(T.textures[Lt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Lt,Wt.__webglTexture,Y,Tt)}}else if(T!==null&&Y!==0){let Tt=Vt.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Tt.__webglTexture,Y)}q=-1};function qh(T){let B=Vt.get(T);return(B.__readFormat!==T.format||B.__readType!==T.type)&&(B.__readFormat=T.format,B.__readType=T.type,B.__formatReadable=de.textureFormatReadable(T.format),B.__typeReadable=de.textureTypeReadable(T.type)),B}this.readRenderTargetPixels=function(T,B,Y,H,W,bt,Ft,Tt=0){if(!(T&&T.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Vt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ft!==void 0&&(Lt=Lt[Ft]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt){let Wt=lt.getBoundFramebuffer(D.READ_FRAMEBUFFER);lt.bindFramebuffer(D.READ_FRAMEBUFFER,Lt);try{let Qt=T.textures[Tt],pe=Qt.format,kt=Qt.type;T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Tt);let ue=qh(Qt);if(ue.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ue.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-H&&Y>=0&&Y<=T.height-W&&D.readPixels(B,Y,H,W,xt.convert(pe),xt.convert(kt),bt)}finally{lt.bindFramebuffer(D.READ_FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(T,B,Y,H,W,bt,Ft,Tt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Vt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ft!==void 0&&(Lt=Lt[Ft]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt)if(B>=0&&B<=T.width-H&&Y>=0&&Y<=T.height-W){let Wt=lt.getBoundFramebuffer(D.READ_FRAMEBUFFER);lt.bindFramebuffer(D.READ_FRAMEBUFFER,Lt);let Qt=T.textures[Tt],pe=Qt.format,kt=Qt.type;T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Tt);let ue=qh(Qt);if(ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Oe=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Oe),D.bufferData(D.PIXEL_PACK_BUFFER,bt.byteLength,D.STREAM_READ),D.readPixels(B,Y,H,W,xt.convert(pe),xt.convert(kt),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(D.READ_FRAMEBUFFER,Wt);let Ie=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Tf(D,Ie,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Oe),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,bt),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Oe),D.deleteSync(Ie),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,Y=0){let H=Math.pow(2,-Y),W=Math.floor(T.image.width*H),bt=Math.floor(T.image.height*H),Ft=B!==null?B.x:0,Tt=B!==null?B.y:0;Ht.setTexture2D(T,0),lt.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,Y,0,0,Ft,Tt,W,bt),lt.unbindTexture()},this.copyTextureToTexture=function(T,B,Y=null,H=null,W=0,bt=0){let Ft,Tt,Lt,Wt,Qt,pe,kt,ue,Oe,Ie=T.isCompressedTexture?T.mipmaps[bt]:T.image;if(Y!==null)Ft=Y.max.x-Y.min.x,Tt=Y.max.y-Y.min.y,Lt=Y.isBox3?Y.max.z-Y.min.z:1,Wt=Y.min.x,Qt=Y.min.y,pe=Y.isBox3?Y.min.z:0;else{let _e=Math.pow(2,-W);Ft=Math.floor(T.width*_e),Tt=Math.floor(T.height*_e),T.isDataArrayTexture?Lt=Ie.depth:T.isData3DTexture?Lt=Math.floor(Ie.depth*_e):Lt=1,Wt=0,Qt=0,pe=0}H!==null?(kt=H.x,ue=H.y,Oe=H.z):(kt=0,ue=0,Oe=0);let Ee=xt.convert(B.format),$e=xt.convert(B.type),Ot;B.isData3DTexture?(Ht.setTexture3D(B,0),Ot=D.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ht.setTexture2DArray(B,0),Ot=D.TEXTURE_2D_ARRAY):(Ht.setTexture2D(B,0),Ot=D.TEXTURE_2D),lt.activeTexture(D.TEXTURE0),lt.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,B.flipY),lt.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),lt.pixelStorei(D.UNPACK_ALIGNMENT,B.unpackAlignment);let rn=lt.getParameter(D.UNPACK_ROW_LENGTH),ve=lt.getParameter(D.UNPACK_IMAGE_HEIGHT),Ki=lt.getParameter(D.UNPACK_SKIP_PIXELS),Ke=lt.getParameter(D.UNPACK_SKIP_ROWS),go=lt.getParameter(D.UNPACK_SKIP_IMAGES);lt.pixelStorei(D.UNPACK_ROW_LENGTH,Ie.width),lt.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ie.height),lt.pixelStorei(D.UNPACK_SKIP_PIXELS,Wt),lt.pixelStorei(D.UNPACK_SKIP_ROWS,Qt),lt.pixelStorei(D.UNPACK_SKIP_IMAGES,pe);let wi=T.isDataArrayTexture||T.isData3DTexture,Qi=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){let _e=Vt.get(T),qe=Vt.get(B),Nn=Vt.get(_e.__renderTarget),Pe=Vt.get(qe.__renderTarget);lt.bindFramebuffer(D.READ_FRAMEBUFFER,Nn.__webglFramebuffer),lt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ve=0;Ve<Lt;Ve++)wi&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Vt.get(T).__webglTexture,W,pe+Ve),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Vt.get(B).__webglTexture,bt,Oe+Ve)),D.blitFramebuffer(Wt,Qt,Wt+Ft,Qt+Tt,kt,ue,kt+Ft,ue+Tt,D.DEPTH_BUFFER_BIT,D.NEAREST);lt.bindFramebuffer(D.READ_FRAMEBUFFER,null),lt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||Vt.has(T)){let _e=Vt.get(T),qe=Vt.get(B);lt.bindFramebuffer(D.READ_FRAMEBUFFER,N),lt.bindFramebuffer(D.DRAW_FRAMEBUFFER,U);for(let Nn=0;Nn<Lt;Nn++)wi?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,_e.__webglTexture,W,pe+Nn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,_e.__webglTexture,W),Qi?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,qe.__webglTexture,bt,Oe+Nn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,qe.__webglTexture,bt),W!==0?D.blitFramebuffer(Wt,Qt,Wt+Ft,Qt+Tt,kt,ue,kt+Ft,ue+Tt,D.COLOR_BUFFER_BIT,D.NEAREST):Qi?D.copyTexSubImage3D(Ot,bt,kt,ue,Oe+Nn,Wt,Qt,Ft,Tt):D.copyTexSubImage2D(Ot,bt,kt,ue,Wt,Qt,Ft,Tt);lt.bindFramebuffer(D.READ_FRAMEBUFFER,null),lt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Qi?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(Ot,bt,kt,ue,Oe,Ft,Tt,Lt,Ee,$e,Ie.data):B.isCompressedArrayTexture?D.compressedTexSubImage3D(Ot,bt,kt,ue,Oe,Ie.width,Ie.height,Lt,Ee,Ie.data):D.texSubImage3D(Ot,bt,kt,ue,Oe,Ft,Tt,Lt,Ee,$e,Ie):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,bt,kt,ue,Ft,Tt,Ee,$e,Ie.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,bt,kt,ue,Ie.width,Ie.height,Ee,Ie.data):D.texSubImage2D(D.TEXTURE_2D,bt,kt,ue,Ft,Tt,Ee,$e,Ie);lt.pixelStorei(D.UNPACK_ROW_LENGTH,rn),lt.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ve),lt.pixelStorei(D.UNPACK_SKIP_PIXELS,Ki),lt.pixelStorei(D.UNPACK_SKIP_ROWS,Ke),lt.pixelStorei(D.UNPACK_SKIP_IMAGES,go),bt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&D.generateMipmap(Ot),lt.unbindTexture()},this.initRenderTarget=function(T){Vt.get(T).__webglFramebuffer===void 0&&Ht.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ht.setTextureCube(T,0):T.isData3DTexture?Ht.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ht.setTexture2DArray(T,0):Ht.setTexture2D(T,0),lt.unbindTexture()},this.resetState=function(){k=0,G=0,K=null,lt.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}}});function fd(i,t,e){let n=(i+(e?.5:0)+(t?.8:0))%1,r=.6,o=1.48*r;if(n<r)return{reach:o/2-n*1.48,lift:0};let a=(n-r)/(1-r);return{reach:o*(a*a*(3-2*a)-.5),lift:.19*Math.sin(Math.PI*a)**2}}function Al(i,t,e,n,r,o,a,l=null){let c=Math.max(0,Math.min(.1,(n-(i.lastTime??n))/1e3)),h=t-(i.x??t),f=e-(i.z??e);i.lastTime=n,i.x=t,i.z=e;let d=Math.hypot(h,f)/r,u=d>1e-4&&!a,m=l?l.yaw:u?Math.atan2(h,f):-t*.035;(i.yaw==null||a)&&(i.yaw=m);let p=m-i.yaw;i.yaw+=Math.atan2(Math.sin(p),Math.cos(p))*(1-Math.exp(-c*(l?7:u?23:10))),i.cycle=a?0:((i.cycle||0)+d/1.48)%1;let v=(g,_,y)=>g+Math.sign(_-g)*Math.min(Math.abs(_-g),y*c);i.walk=a?0:v(i.walk||0,l?l.step:u?1:0,u?8:4),i.nap=a?Number(o):v(i.nap||0,o&&!u?1:0,u?10:2.6)}function dd(i,t,e,n,r,o,a,l,c){let h=i?0:1-t,f=c?0:Math.max(-.35,Math.min(.35,(n-r)*.065));return[(a?.56+.12*Math.sin(12*o):-.16+.048*Math.sin(o*2))*h+.085*t,(f+.125*Math.sin(o*1.38))*h*(1-e)+.14*t,(l?.27*Math.sin(o*5):.069*Math.cos(o))*h-.18*t]}function pd(i,t,e,n,r=!1,o=null){let a={look:0,tilt:0,pitch:0,bow:0,stretch:0,left:0,right:0,wash:0,blink:0,mouth:0,twitch:0,wag:0,jump:0,twist:0,lean:0,turn:0,face:0,nap:!1,spark:0,joy:0,tap:0,guard:0,shift:0};if(r||n?.type==="sleep")return a;let l=i/1e3,c=l+t*1.713,h=!n||["sit","habit","moment"].includes(n.type);if(a.wag=[.22,.14,.3,.05,.33,.09,.11][e]*Math.sin(c*(e===3?.89:2.16)),a.twitch=h?.24*Math.max(0,Math.sin(c*1.43))**32*Math.sin(32*c):0,h&&(a.blink=vn(c%11,6,6.34,6.72,7.19),a.pitch=e===6?-.12:e===3?.085:0,a.tilt=(e===0?.14:.05)*Math.sin(c*.86)),n?.type==="love"&&(a.tilt=.18*Math.sin(c*5),a.pitch=-.13,a.wag=.28*Math.sin(c*4)),n?.type==="together"){let p=(i-n.start-n.out)/1e3,v=n.side,g=n.hold/1e3,_=vn(p,-.28,.6,g-.55,g+.23);if(a.face=_,a.turn=v*(n.kind==="nap"?.22:n.kind==="tag"?1.12+.13*n.height:.68),a.look=v*_*.32,a.wag*=1-_*.7,n.kind==="nap")a.nap=p>.6&&p<g-.88,a.blink=vn(p,.18,.61,g-.87,g-.39),a.tilt=-v*.16*_;else if(n.kind==="tag"){if(o){let{raise:y,reach:w,coil:b,duck:C,flick:A}=o;a.guard=-v*y,a.tap=w,a.shift=.105*w-.075*b-.14*C,a.bow=.51*b+.26*w+.32*C,a.pitch=(.24+.12*n.height)*_+.14*w-.17*C,a.tilt=v*(.11*b-.18*C+.075*A),a.twitch=.25*A,a.wag+=.21*v*(b-A),a.blink=.69*C}}else{let y=n.kind==="rub",w=vn(p,.4,1.26,g-1.42,g-.39);a.lean=v*w*(y?.11:.08),a.tilt=v*w*(.18+.09*Math.sin(p*4)),a.blink=w,a.joy=w,y?a.pitch=.14*w*Math.sin(p*3.1):v===1?(a.pitch=w*(.05+.19*Math.sin(p*6.4)),a.mouth=w*Math.max(0,Math.sin(p*6.4)),a.right=.62*w):a.bow=w*.47,a.bow+=Math.max(0,n.height)*w*.76,a.pitch+=n.height*.18*w}return a}if(n?.type!=="moment")return a;let f=(i-n.start)/1e3,d=vn(f,0,.68,3.54,4.4),u=Math.sin(f*3.4),m=Math.sin(f*6.25);switch(a.face=d,n.kind){case"wash":a.left=d,a.wash=d,a.look=-.29*d,a.pitch=d*(.34+.14*m),a.mouth=d*Math.max(0,m),a.tilt=-.18*d,a.blink=d*.88;break;case"knead":a.left=d*(1+m)*.35,a.right=d*(1-m)*.35,a.bow=.42*d,a.tilt=.12*d*m,a.blink=d;break;case"yawn":case"sing":a.mouth=vn(f,.65,1.46,2.38,3.28),a.pitch=-.52*a.mouth,a.blink=a.mouth,a.stretch=n.kind==="yawn"?.34*vn(f,2.4,3.14,3.36,4.4):0;break;case"stretch":a.stretch=vn(f,.08,1.4,2.8,4.25),a.blink=a.stretch,a.pitch=.21*a.stretch,a.wag=.3*d;break;case"pounce":case"spark":a.bow=vn(f,.2,.81,1.58,1.93)+.6*vn(f,2.32,2.56,2.7,3.17),a.twist=.16*a.bow*Math.sin(f*24),a.jump=vn(f,1.72,2.08,2.1,2.52)*(n.kind==="spark"?.68:.43),a.left=a.right=a.jump,a.tilt=.18*vn(f,2.6,3,3.5,4.4);break;case"peek":a.bow=.49*d,a.look=.52*d*u,a.twitch+=.18*d;break;case"pride":a.pitch=-.28*d,a.blink=.84*d,a.tilt=.14*d;break;case"stars":case"wish":a.pitch=-.54*d,a.look=.44*d*Math.sin(2*f),a.left=n.kind==="wish"?d:0;break;case"petal":case"drift":case"glint":a.pitch=-.25*d,a.look=.5*d*u,a.left=d*Math.max(0,-u),a.right=d*Math.max(0,u),a.jump=n.kind==="glint"?.3*a.left:0,a.tilt=n.kind==="drift"?.28*d:0;break;case"twirl":case"sway":a.twist=d*u*.34,a.tilt=-.28*d*u,a.wag=d*u*.55,a.jump=n.kind==="twirl"?.18*d*Math.abs(u):0;break;default:a.pitch=-.19*d,a.look=.47*d*Math.sin(f*2),a.tilt=.24*d*u}return["look","stretch","peek","pounce","wash","knead","yawn"].includes(n.kind)||(a.spark=d),a}function md(i,t,e,n){let r=i-t.start-t.out,o=t.hold,a=Vi((r+250)/450),l=Vi((r-o+620)/560),c=n>0?n-Math.PI:n+Math.PI,h=e-n,f=n+Math.atan2(Math.sin(h),Math.cos(h))*a,d=e+Math.atan2(Math.sin(c-e),Math.cos(c-e))*l,u=l>0?d:f,m=Math.max(1-Vi((r+200)/230),Vi((r-o+35)/210));return{yaw:u,step:m}}function gd(i,t,e,n,r){let o=t*(n?1.98:1.04),a=-t,l=.424+.36*i.reach+.107*i.follow-.13*i.raise,c=n?.25:e?.145:Math.max(.18,Math.min(.43,.35/r)),h=.145+.35*i.raise+(c-.145)*i.reach+.09*i.follow,f=.784*r+(e?0:.32);return{side:a,yaw:o,forward:l,height:h,weight:i.focus,dx:Math.sin(o)*f+Math.cos(o)*a*.24*r,dz:Math.cos(o)*f-Math.sin(o)*a*.24*r}}function _d(i,t){let e=wl(1+i/385),n=wl(i/395);return{lift:(1-(1-e)**2)*(1-n**2)*((1.43-.072)/t-.25),reach:Vi(e)*Vi(1-n),brace:vn(i,-640,-455,-410,-285)+vn(i,300,405,430,635)}}var wl,Vi,vn,xd=Ai(()=>{wl=i=>Math.min(1,Math.max(0,i)),Vi=i=>wl(i)**2*(3-2*wl(i)),vn=(i,t,e,n,r)=>Vi((i-t)/(e-t))*Vi((r-i)/(r-n))});function Pn(i,t,e,n,r,o){let a=2*Math.PI*r/4,l=Math.max(o-2*r,0),c=Math.PI/4;ao.copy(t),ao[n]=0,ao.normalize();let h=.5*a/(a+l),f=1-ao.angleTo(i)/c;return Math.sign(ao[e])===1?f*h:l/(a+l)+h+h*(1-f)}var ao,El,vd=Ai(()=>{Tl();ao=new O;El=class i extends ii{constructor(t=1,e=1,n=1,r=2,o=.1){let a=r*2+1;if(o=Math.min(t/2,e/2,n/2,o),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:r,radius:o},a===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let c=new O,h=new O,f=new O(t,e,n).divideScalar(2).subScalar(o),d=this.attributes.position.array,u=this.attributes.normal.array,m=this.attributes.uv.array,p=d.length/6,v=new O,g=.5/a;for(let _=0,y=0;_<d.length;_+=3,y+=2)switch(c.fromArray(d,_),h.copy(c),h.x-=Math.sign(h.x)*g,h.y-=Math.sign(h.y)*g,h.z-=Math.sign(h.z)*g,h.normalize(),d[_+0]=f.x*Math.sign(c.x)+h.x*o,d[_+1]=f.y*Math.sign(c.y)+h.y*o,d[_+2]=f.z*Math.sign(c.z)+h.z*o,u[_+0]=h.x,u[_+1]=h.y,u[_+2]=h.z,Math.floor(_/p)){case 0:v.set(1,0,0),m[y+0]=Pn(v,h,"z","y",o,n),m[y+1]=1-Pn(v,h,"y","z",o,e);break;case 1:v.set(-1,0,0),m[y+0]=1-Pn(v,h,"z","y",o,n),m[y+1]=1-Pn(v,h,"y","z",o,e);break;case 2:v.set(0,1,0),m[y+0]=1-Pn(v,h,"x","z",o,t),m[y+1]=Pn(v,h,"z","x",o,n);break;case 3:v.set(0,-1,0),m[y+0]=1-Pn(v,h,"x","z",o,t),m[y+1]=1-Pn(v,h,"z","x",o,n);break;case 4:v.set(0,0,1),m[y+0]=1-Pn(v,h,"x","y",o,t),m[y+1]=1-Pn(v,h,"y","x",o,e);break;case 5:v.set(0,0,-1),m[y+0]=Pn(v,h,"x","y",o,t),m[y+1]=1-Pn(v,h,"y","x",o,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}}});function Md(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),o={},a={},l=i[0].morphTargetsRelative,c=new Ye;c.morphTargetsRelative=l;let h=0;for(let f=0;f<i.length;++f){let d=i[f],u=0,m=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(l!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),m++}if(m!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,p,f),h+=p}}if(e){let f=0,d=[];for(let u=0;u<i.length;++u){let m=i[u].index;for(let p=0;p<m.count;++p)d.push(m.getX(p)+f);f+=i[u].attributes.position.count}c.setIndex(d)}for(let f in o){let d=yd(o[f]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,d)}for(let f in a){let d=a[f][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let u=0;u<d;++u){let m=[];for(let v=0;v<a[f].length;++v)m.push(a[f][v][u]);let p=yd(m);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(p)}}}return c}function yd(i){let t,e,n,r=-1,o=0;for(let h=0;h<i.length;++h){let f=i[h];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=f.isInterleavedBufferAttribute?fn:f.gpuType;if(r===-1&&(r=d),r!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=f.count*e}let a=new t(o),l=new an(a,e,n),c=0;for(let h=0;h<i.length;++h){let f=i[h];if(f.isInterleavedBufferAttribute){let d=c/e;for(let u=0,m=f.count;u<m;u++)for(let p=0;p<e;p++){let v=f.getComponent(u,p);l.setComponent(u+d,p,v)}}else a.set(f.array,c);c+=f.count*e}return r!==void 0&&(l.gpuType=r),l}var nv,k1,Sd=Ai(()=>{Tl();nv=new Float64Array(1),k1=new Int32Array(nv.buffer)});var Ev=Wd(()=>{jh();eu();ru();Tl();xd();vd();Sd();var{sin:zt,cos:re,PI:xe}=Math,Ln=2*xe,we="#965132",Xe="#d7894f",he="#fff0ce",Je="#277a76",Fe="#e36152",dn="#352538",Ae="#ffbc4c",Zi=new ss,ie=new yi(-8,8,4.75,-4.75,.1,150),Mn=document.createElement("canvas"),bd=Mn.getContext("webgl2",{antialias:!0,alpha:!1}),Be=bd&&new Ml({canvas:Mn,context:bd,antialias:!0}),Pl=new $s("#fff5ed","#ffcfcb",1.85),En=new Bi("#fff0cb",2.05);En.position.set(-6,10,-3);var Nl=new Bi("#fff0dd",1.22);Nl.position.set(4,5,7);Zi.add(Nl);Be&&(Be.shadowMap.enabled=!0,Be.shadowMap.type=us,Object.assign(En.shadow.camera,{left:-10,right:10,bottom:-9,top:9,near:.1,far:30}),En.shadow.normalBias=.018,En.shadow.bias=-2e-4,En.shadow.radius=3.5);function Cd(i){i.traverse(t=>{t.isMesh&&t.material.isMeshStandardMaterial&&(t.receiveShadow=!0,t.castShadow=!0)})}Zi.add(Pl,En);var _h=new Map,Id=new cs(1,24,16),Lh=new ii;function iv(i){return typeof i!="string"?i:(_h.has(i)||_h.set(i,new hs({color:i,roughness:.79})),_h.get(i))}function hr(i,t,e,n,r){return i.add(t),t.position.set(e,n,r),t}var $t=(i,t=0,e=0,n=0)=>hr(i,new gi,t,e,n);function be(i,t,e,n,r,o,a=1,l=1,c=1){let h=hr(i,new _n(t,iv(e)),n,r,o);return h.scale.set(a,l,c),h}var mt=(i,t,e,n,r,o,a=o,l=o)=>be(i,Id,t,e,n,r,o,a,l),Et=(i,t,e,n,r,o,a,l,c=0)=>c?be(i,new El(o,a,l,2,c),t,e,n,r):be(i,Lh,t,e,n,r,o,a,l),Nt=(i,t,e,n,r,o,a,l=o,c=32)=>be(i,new Dr(o,l,a,c),t,e,n,r),ze=(i,t,e,...n)=>be(i,new Zs(new rs(n.map(r=>new O(...r))),16,e,8),t,0,0,0),sv=new hs({vertexColors:!0,roughness:.78});function Ce(i){let t=[];for(let e of[...i.children]){if(!e.isMesh||!e.material.isMeshStandardMaterial||e.material.map||e.material.vertexColors)continue;e.updateMatrix();let n=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone();if(n.applyMatrix4(e.matrix),!n.hasAttribute("color")){let r=new Float32Array(n.attributes.position.count*3);for(let o=0;o<r.length;o+=3)e.material.color.toArray(r,o);n.setAttribute("color",new an(r,3))}t.push(n),i.remove(e)}return t.length&&be(i,Md(t),sv,0,0,0),i}function Ji(i){i.removeFromParent(),i.traverse(t=>{t.isInstancedMesh&&t.dispose(),t.geometry&&t.geometry!==Id&&t.geometry!==Lh&&t.geometry.dispose(),t.material?.userData.local&&(t.material.map?.dispose(),t.material.dispose())})}function po(i,t,e,n,r,o,a,l=1){let c=document.createElement("canvas");c.width=768*l,c.height=512*l;let h=c.getContext("2d");h.scale(l,l),a(h);let f=new Hs(c);f.colorSpace=Ze;let d=new Di({map:f,transparent:!0});return d.userData.local=!0,be(i,new as(t,e),d,n,r,o)}var Td=new Di({transparent:!0,opacity:.18,color:"#552333",depthWrite:!1});function Yi(i,t,e,n,r,o=.012){mt(i,Td,t,o,e,n,.008,r),mt(i,Td,t,o+.005,e,n*.76,.008,r*.78)}function ar(i,t,e,n,r=1){let o=$t(i,t,e,n);o.scale.setScalar(r),Nt(o,"#cb6243",0,.32,0,.39,.61,.27),Nt(o,"#ffb476",0,.6,0,.43,.13),Nt(o,we,0,.68,0,.36,.04);for(let a=0;a<11;a++){let l=2.4*a,c=a*.038,h=mt(o,["#377761","#75a852","#aaca66"][a%3],zt(l)*c,1.35-c,re(l)*c,.17,.56,.11);h.rotation.order="YXZ",h.rotation.y=l,h.rotation.x=c*3.6}Ce(o)}function yh(i,t,e,n,r){Nt(i,r,t,e+.14,n,.31,.26,.4),Nt(i,he,t,e+.28,n,.34,.06),Nt(i,we,t,e+.316,n,.29,.02);for(let o=0;o<7;o++)mt(i,o%2?Xe:Ae,t+.18*zt(o),e+.34,n+.18*re(o),.084,.057,.085)}function Mh(i,t,e,n,r){Nt(i,r,t,e+.19,n,.215,.38,.16),Nt(i,"#653530",t,e+.388,n,.18,.01),be(i,new tn(.117,.038,8,16),r,t+.21,e+.21,n)}function rv(i,t,e,n,r,o){mt(i,o,t,e,n,r,.009,r*.76);for(let a=-1.5;a<2;a++)mt(i,o,t+a*r*.72,e,n-r*(1.45-.25*a*a),r*.31,.009,r*.42)}function Pd(i,t,e,n,r,o){let a=$t(i,t,0,e);for(let[c,h]of[o,he,o,he,o].entries()){let f=Nt(a,h,0,.012+c*.009,0,n-c*.12,.012,n-c*.12,96);f.scale.z=r/n}for(let c=0;c<48;c++){let h=c/48*Ln;Et(a,he,(n-.69)*re(h),.061,(n-.69)*r/n*zt(h),.12,.012,.12).rotation.y=.785}let l=$t(a);return rv(l,0,.066,.23,.49,he),Ce(l),a.userData.motif=l,Ce(a),a}var Ul=[];function ov(i,t,e,n){let r=(t/9.6-50)*.136,o=$t(i,r,0,-3.39),a=visitorSkin[e],l=visitorColors[e],c=["#733c32","#39283b","#c36a32"][e],h=["#41415a","#354e60","#604058"][e];Yi(o,0,.26,.68,.77);for(let p of[-1,1]){for(let v of[-1,1])ze(o,we,.058,[p*.51,.02,v*.42],[p*.47,.39,v*.37],[p*.45,.68,v*.35]);ze(o,Xe,.062,[p*.46,.65,-.35],[p*.54,1.43,-.44],[p*.49,1.74,-.45]),ze(o,we,.037,[p*.49,.3,-.39],[p*.49,.3,0],[p*.49,.3,.39])}Et(o,we,0,.64,0,1.11,.12,.92,.055),Et(o,"#e6a14e",0,.74,0,1.04,.15,.87,.073),Et(o,Xe,0,1.64,-.44,1.17,.35,.13,.06),Et(o,"#efb861",0,1.67,-.36,1.05,.21,.05,.024);for(let p of[-1,1]){let v=.225*p,g=.26*p;ze(o,h,.147,[p*.17,.95,-.1],[p*.2,.957,.3],[v,.918,.59],[g,.69,.66],[g,.31,.62]),Nt(o,he,g,.26,.62,.107,.18),Nt(o,l,g,.29,.62,.11,.041);let _=Et(o,dn,g,.14,.735,.297,.21,.51,.099);_.rotation.y=p*.13,Et(o,"#cf9566",g,.062,.735,.302,.073,.52,.034).rotation.y=p*.13,mt(o,l,g,.211,.79,.119,.047,.085)}mt(o,h,0,.96,0,.405,.21,.32),mt(o,l,0,1.395,.015,.464,.525,.335),Nt(o,a,0,1.876,.05,.18,.26),Nt(o,he,0,1.815,.037,.24,.082,.281);for(let p of[-1,1])ze(o,l,.129,[p*.314,1.66,.08],[p*.488,1.55,.24],[p*.5,1.49,.44]),!(p===-1&&n)&&(ze(o,l,.115,[p*.5,1.49,.44],[p*.432,1.49,.61],[p*.334,1.47,.74]),mt(o,a,p*.283,1.46,.794,.137,.097,.129),mt(o,a,p*.19,1.49,.78,.062,.059,.069));let f=$t(o,0,2.24,.095),d=$t(f,0,0,.44);mt(f,c,0,.068,-.113,.545,.56,.47),mt(f,a,0,0,0,.487,.491,.449);for(let p of[-1,1])mt(f,a,p*.467,-.018,.012,.097,.132,.093),mt(f,"#dc8269",p*.47,-.021,.067,.053,.08,.046),mt(f,"#e78a74",p*.256,-.11,.35,.084,.043,.027).rotation.y=p*.53,mt(d,dn,p*.172,0,-.021,.04,.063,.029),mt(d,he,p*.172-.009,.023,.003,.012),ze(f,c,.016,[p*.118,.115,.427],[p*.177,.139,.404],[p*.228,.128,.379]),e===0&&(be(f,new tn(.144,.017,8,28),dn,p*.172,.001,.465),ze(f,dn,.014,[p*.318,.01,.464],[p*.45,.04,.255],[p*.483,.045,.02]));if(mt(f,a,0,-.061,.434,.046,.039,.043),ze(f,"#853f3c",.015,[-.094,-.145,.422],[0,-.18,.425],[.094,-.145,.422]),e===0)Et(f,dn,0,.004,.465,.083,.028,.027),mt(f,c,-.135,.338,.22,.398,.157,.187).rotation.z=.34,mt(f,c,.316,.291,.205,.211,.134,.167).rotation.z=-.66,mt(f,c,0,.474,-.339,.269,.23,.234);else if(e===1)for(let p=0;p<9;p++){let v=p*xe/8;mt(f,c,.434*re(v),.137+.322*zt(v),.188,.141,.129+.023*re(p*4),.15)}else mt(f,Je,0,.388,-.045,.528,.298,.487),Nt(f,"#6bbda0",0,.318,0,.544,.146,.551),mt(f,Ae,0,.689,-.046,.102);let u,m;if(n){Nt(o,he,-.17,1.38,.88,.291,.04,.235),u=$t(o,-.5,1.49,.44),ze(u,l,.113,[0,0,0],[.006,.017,.19],[.04,.062,.35]),mt(u,a,.076,.094,.418,.106,.106,.089),m=$t(u,.33,.09,.44);let p=n===2?Je:he;Nt(m,p,0,0,0,.186,.35,.138),Nt(m,"#633827",0,.177,0,.162,.009),Nt(m,n===2?Ae:l,0,.069,0,.176,.045),be(m,new tn(.09,.029,8,18),p,-.186,0,0),Ce(m),Ce(u)}Ce(d),Ce(f),Ce(o),Ul.push({seat:t,slot:e,chair:o,head:f,eyes:d,arm:u,drink:m,sip:0})}var Rl=new O;function av(i,t,e,n,r){for(let o of Ul){let{seat:a,slot:l,head:c,eyes:h,chair:f,arm:d,drink:u}=o,m=guestFocus(i,t,a,l,r),p=e+l*3.71,v=m&&t.actions.get(m.id)?.phase?.guestX===a,g=r?1:1-Math.exp(-n*5),_=0,y=.12;if(m&&!r){bi.get(m.id).head.getWorldPosition(Rl);let b=Rl.x-f.position.x,C=Math.max(.4,Rl.z-f.position.z-c.position.z);_=hi(Math.atan2(b,C),.78),y=hi(Math.atan2(c.position.y-Rl.y,Math.hypot(b,C)),.38)}if(d){let b=p%11,C=r||v?0:smoothToy((b-6)/.88)*smoothToy((8.8-b)/.88);o.sip=lerp(o.sip,C,r?1:1-Math.exp(-n*10)),d.rotation.x=-.78*o.sip,u.rotation.x=.59*o.sip}let w=o.sip;c.rotation.order="YXZ",c.rotation.y=lerp(c.rotation.y,lerp(_,-.24,w),g),c.rotation.x=lerp(c.rotation.x,lerp(y+(r?0:.026*zt(p*2)),.145,w),g),c.rotation.z=r?0:.055*zt(p*1.35)*(1-w),h.scale.y=r?1:1-.92*Math.max(w,Math.max(0,1-Math.abs(p%4.7-2.9)/.135))}}var co,qn,xh,Wn,Xn,ho,Xi,wd,Sh,bh,Th,Ld,wh;function lv(i,t,e){let n=po(i,60,48.95,0,.001,19.93,r=>{r.scale(.4,.4),r.translate(576,0);let o=r.createRadialGradient(350,168,40,384,215,412);o.addColorStop(0,"#ffecb600"),o.addColorStop(.58,"#83312019"),o.addColorStop(1,t?"#180f33cf":"#62203190"),r.fillStyle=o,r.fillRect(-576,0,1920,1280),r.lineWidth=.65;for(let a=0;a<55;a++){let l=a*512/22;for(let c=0;c<43;c++){let h=(a*131+c*57)%1920-576,f=l+2+(c*11+a*17)%19;r.strokeStyle=c%3?"#8f432520":"#fff3bd39",r.beginPath(),r.moveTo(h,f),r.bezierCurveTo(h+21,f+2,h+35,f-2,h+49+c,f),r.stroke()}for(let c=-4;c<9;c++){let h=384+(c-2.5+.5*(a%2))*153.6+5;r.fillStyle="#79382559";for(let f of[5,18])r.beginPath(),r.arc(h,l+f,.83,0,Ln),r.fill()}}if(!t){r.transform(1,0,.37,1,-55,0);let a=r.createLinearGradient(0,20,0,389);a.addColorStop(0,e?"#ffcd7399":"#fff5bf77"),a.addColorStop(1,"#ffebae00"),r.fillStyle=a;for(let l=0;l<4;l++)r.fillRect(164+l*111,12,101,395)}});n.rotation.x=-xe/2,n.material.depthWrite=!1}function cv(i,t,e){let n=$t(i,0,-.8,-11.65),r=["#c55043","#387575","#965a4d"],o=new zn;o.moveTo(-.22,0),o.lineTo(.22,0),o.lineTo(0,.18);for(let a=0;a<10;a++){let l=a*.49-1.6,c=.32+.32*(.5+.5*zt(a*7.8)),h=.08+.21*re(a*.75),f=[he,"#ffbd77","#ed9680","#f4e3ba"];Et(n,t?"#536080":f[a%4],l,h+c/2,0,.44,c,.43),be(n,new ls(o),t?"#536080":f[a%4],l,h+c,.215);for(let d of[-1,1])Et(n,t?"#323b62":r[a%3],l+d*.126,h+c+.088,0,.341,.06,.52).rotation.z=-d*.68,Et(n,t||e?"#ffe798":"#406b71",l+d*.097,h+c*.68,.219,.067,.1,.02);Et(n,r[a%3],l+.09,h+c+.11,-.08,.068,.25,.07),Et(n,Je,l,h+.095,.22,.088,.19,.02)}Ce(n),bh=$t(i);for(let a=0;a<2;a++){let l=$t(bh),c=De(t?"#92bdd2":e?"#ffde95":"#befff6");c.transparent=!0,c.opacity=.68;let h=hr(l,new Cr(Lh,c,18),0,0,0);for(let f=0;f<18;f++){let d=(f*3.79+a*2.37)%11-5.5,u=-8.05-(f*1.73+a)%3.1;h.setMatrixAt(f,new ye().makeScale(.12+.14*(1+zt(f)),.009,.045).setPosition(d,-.862,u))}}}function _s(i,t,e,n,r,o){let a=po(i,r,r,t,e,n,l=>{l.scale(1.5,1);let c=l.createRadialGradient(256,256,1,256,256,256);c.addColorStop(0,o+"c0"),c.addColorStop(.34,o+"50"),c.addColorStop(1,o+"00"),l.fillStyle=c,l.fillRect(0,0,512,512)},.25);return a.material.depthWrite=!1,a.material.blending=Jr,a}var De=i=>{let t=new Di({color:i});return t.userData.local=!0,t},xs={x:7,y:2.37,z:-4.13,width:2.68,height:3.12};function Ah({row:i,col:t}){let{x:e,y:n,z:r}=xs;return i<0?[e+(t-2.5)*.454,n+1.94,r+.35]:[e+(t-(trophyColumns-1)/2)*2.4/trophyColumns,n+1.287-i*.418,r+.25]}function hv(i){let t=Mn.getBoundingClientRect(),e=new O(...Ah(trophySlots[i])).project(ie);return[t.left+(1+e.x)*t.width/2,t.top+(1-e.y)*t.height/2]}function uv(i,t,e,n,r,o){let a=e-.35;Nt(i,we,t,a+.04,n,.156,.08,.173,12),Nt(i,Ae,t,a+.089,n,.14,.026,.153,12),Et(i,he,t,a+.044,n+.164,.14,.043,.012),Nt(i,Ae,t,a+.153,n,.044,.11,.09),mt(i,r,t,a+.16,n,.056),Nt(i,Ae,t,a+.282,n,.143,.18,.057,16),Nt(i,"#9b571c",t,a+.375,n,.126,.012);for(let c of[-1,1])be(i,new tn(.065,.015,6,16),Ae,t+c*.132,a+.298,n,.93,1.08,1),mt(i,he,t+c*.12,a+.378,n,.021);Nt(i,Ae,t,a+.372,n,.152,.025,.146);let l=new zn(trophyShapes[o].map(([c,h])=>new pt(c*.006,-h*.006)));be(i,new qs(l,{depth:.012,bevelSize:.003,bevelThickness:.003,bevelSegments:1}),r,t,a+.303,n+.125);for(let c=-1;c<=1;c++){let h=c===0?.113:.067;Nt(i,Ae,t+c*.076,a+.39+h/2,n,.01,h,.053,6),mt(i,r,t+c*.076,a+.39+h,n,.021)}}function fv(i,t){let{x:e,y:n,z:r,width:o,height:a}=xs,l=placedTrophies(t);Et(i,we,e,n,r,o,a,.24,.08),Et(i,"#183b43",e,n,r+.13,o-.18,a-.19,.06);for(let c of[-1,1])Et(i,Xe,e+c*1.28,n,r+.19,.12,a,.28,.035),Et(i,Xe,e,n+c*1.52,r+.18,2.83,.14,.42,.045),Et(i,Ae,e,n+c*1.48,r+.4,2.72,.025,.02);for(let c=0;c<6;c++){let h=n+1.06-c*.418;Et(i,Xe,e,h,r+.25,2.47,.05,.27);for(let f of l){if(f.row!==c)continue;let[d]=Ah(f),{color:u,shape:m}=f;Et(i,Ae,d,h+.061,r+.25,.165,.076,.16),Nt(i,Ae,d,h+.14,r+.25,.027,.1,.047,8);let p=new zn(trophyShapes[m].map(([g,_])=>new pt(g*.009,-_*.009))),v=new qs(p,{depth:.038,bevelSize:.005,bevelThickness:.006,bevelSegments:1});if(be(i,v,u,d,h+.227,r+.23),m==="cup")for(let g of[-1,1])be(i,new tn(.038,.011,4,8),Ae,d+g*.071,h+.257,r+.25)}}for(let c of l)c.row<0&&uv(i,...Ah(c),c.color,c.shape);Et(i,we,e,n-1.255,r+.38,1.34,.34,.15,.06),po(i,1.18,.27,e,n-1.255,r+.47,c=>{c.scale(1,2.8),c.fillStyle="#ffdf86",c.textAlign="center",c.font="bold 174px Georgia",c.fillText(l.length+" / "+achievements.length,384,145)})}function dv(i){xh&&Ji(xh);let t=i.sky==="lantern",e=i.active.includes("bunting"),n=xh=$t(Zi),r=i.sky==="night"||t,o=i.sky==="golden",a=rooms[i.currentRoom-1];Pl.color.set(r?"#c3c6ff":o?"#ffcdaf":"#fff5ed"),En.color.set(r?"#ffd097":o?"#ffb16b":"#fff0cb"),En.intensity=r?.58:2.4,Nl.intensity=r?.67:1.04,Pl.intensity=r?1.18:1.31;let l=r?"#263262":o?"#ff9585":"#78d2eb";Zi.background=new se(l),po(n,32,12,0,-.8,-13,u=>{let m=u.createLinearGradient(0,40,0,310);m.addColorStop(0,l),m.addColorStop(1,r?"#a079a2":o?"#ffe593":"#fff4cd"),u.fillStyle=m,u.fillRect(0,0,768,512),u.fillStyle="#fffae2";for(let p=0;p<55;p++)u.beginPath(),u.ellipse(70+p*113%640,120+p*51%140,r?1:24,r?1:6,0,0,Ln),u.fill()}),mt(n,De(r?"#f0f7ff":"#fff4bc"),2.55,1.2,-11,.61),_s(n,2.55,1.2,-10.9,3,r?"#acdbff":"#ffdd88"),cv(n,r,o),Et(n,De(r?"#355579":o?"#d58179":"#50bcc4"),0,-.96,-8.7,30,.12,9);for(let u=0;u<60;u++)mt(n,r?"#6687a3":o?"#ffc989":"#90e4df",u*3.71%17-8.5,-.88,-5-u*1.615%6,.12+u%4*.09,.012,.033);for(let u=0;u<7;u++)mt(n,r?"#434771":"#7cb3a1",u*3-9,-1.11,-11.6,2.5,.46+.25*re(u*2),1.2);let c=-2.62+.2*(i.currentRoom-1);mt(n,Je,c,-1.12,-9.6,1.32,.42,.71),Nt(n,he,c,-.32,-9.6,.24,2.14,.42);for(let u=0;u<2;u++)Nt(n,Fe,c,-.81+u*.86,-9.6,.37-.072*u,.38,.4-.072*u);Nt(n,dn,c,.79,-9.6,.39,.11),Nt(n,De("#ffe578"),c,1.04,-9.6,.218,.44),Nt(n,Fe,c,1.42,-9.6,.02,.4,.38);for(let u=0;u<8;u++){let m=u*xe/4;Nt(n,dn,c+.28*zt(m),1.02,-9.6+.28*re(m),.018,.46)}Ld=_s(n,c,1.05,-9.22,1.84,"#ffcd62"),Wn=$t(n,0,-.91,-10.04),Et(Wn,Fe,0,.12,0,1.19,.25,.36,.12),Nt(Wn,we,0,.68,0,.024,1.3);for(let u of[-1,1]){let m=new zn;m.moveTo(.04*u,.31),m.lineTo(.54*u,.31),m.lineTo(.04*u,u<0?1.34:1.04);let p=De(u<0?"#fff9e0":"#ffd36a");p.side=In,be(Wn,new ls(m),p,0,0,0)}Et(Wn,he,0,.19,.187,1.1,.048,.02);for(let u=-1;u<=1;u++)mt(Wn,dn,u*.26,.094,.185,.045,.045,.012);if(Et(Wn,Fe,.124,1.32,0,.25,.107,.04),Ce(Wn),lv(n,r,o),wh=$t(n),t)for(let u=0;u<14;u++){let m=$t(wh);Nt(m,De(u%3?"#ffb04e":"#ff8560"),0,0,0,.117,.31,.095,6),Nt(m,we,0,-.165,0,.09,.024),_s(m,0,0,.09,.95,"#ffb54d")}if(t||e){ze(n,we,.017,[-5.8,4.84,-3.78],[0,4.04,-3.78],[5.8,4.84,-3.78]);for(let u=-9;u<=9;u++){let m=u*.594,p=4.04+.024*m*m,v=[Ae,Fe,Je,he][(u+12)%4];if(t&&u%2===0){Nt(n,we,m,p-.11,-3.78,.023,.24),mt(n,De(u%4?"#ff8b57":"#ffce68"),m,p-.45,-3.78,.245,.31,.235);for(let g of[-1,1])Nt(n,dn,m,p-.45+.283*g,-3.78,.132,.068);_s(n,m,p-.45,-3.45,r?1.54:.77,"#ffb858")}else e&&(Nt(n,v,m,p-.2,-3.78,.209,.41,.002,3).rotation.y=.55)}}if(i.active.includes("bell")&&(Nt(n,we,-6.37,2.14,-2.31,.228,.11),mt(n,Ae,-6.37,2.25,-2.31,.18,.19,.18),mt(n,he,-6.37,2.46,-2.31,.061)),i.active.includes("guardian")){mt(n,Ae,3.04,1.82,-4,.32,.42,.29),mt(n,Ae,3.04,2.26,-4,.42,.33,.31);for(let u of[-1,1])Nt(n,Ae,3.04+u*.24,2.58,-4,.018,.3,.135),mt(n,dn,3.04+u*.16,2.3,-3.71,.031);mt(n,Fe,3.04,2.11,-3.7,.054)}Et(n,we,0,-.21,26,110,.25,62),Et(n,"#703e39",0,18,-4.88,110,24,.4);for(let u of[-1,1]){Et(n,"#ecb678",u*23,3.58,-4.65,27,5.1,.38),Et(n,Je,u*23,.65,-4.54,27,1.35,.31),Et(n,Xe,u*23,1.33,-4.26,27,.19,.61);for(let m=0;m<5;m++){let p=u*(10.15+3.46*m);Et(n,we,p,3.03,-4.32,.32,6.12,.37);for(let v of[2.4,3.96]){Et(n,Xe,p+u*1.72,v,-4.01,3.08,.13,.61);for(let g=0;g<7;g++){let _=.55+.19*re(g*5+m+v);Et(n,[Je,Fe,he,"#a24e3c"][g%4],p+u*(.57+g*.268),v+.06+_*.5,-4.01,.25,_,.34)}}}ar(n,u*9.91,0,-2.16,1.61)}Et(n,we,0,-.18,3.8,24,.23,19);for(let u=0;u<55;u++)for(let m=-6;m<=6;m++)Et(n,["#e8a569","#f3b677","#eeb074","#edab6c"][(m+6+3*u)%4],m*4.8+u%2*2.4,-.062,u*.89-4.1,4.78,.12,.88,Math.abs(m)<3&&u<14?.028:0);Et(n,Je,0,.66,-4.54,24,1.34,.31);for(let u=-18;u<=18;u++)Et(n,"#438e84",u*.5,.66,-4.36,.45,1.16,.06);for(let u of[.13,1.33])Et(n,Xe,0,u,-4.26,23,.19,.61,.045);for(let u of[-1,1]){Et(n,"#ffe0a6",u*7.7,3.8,-4.6,4,5.3,.46);for(let m of[5.82,3.89])Et(n,he,m*u,3.74,-4.42,.21,4.65,.33);Et(n,we,u*5.98,3.6,-4.41,.16,4.5,.37)}Et(n,we,0,7.1,-4.43,24,3.5,.4);for(let u=0;u<6;u++)Et(n,u%2?Xe:"#c3804a",0,5.9+u*.48,-4.19,23,.46,.14);Et(n,"#693735",0,5.8,-3.93,24,.17,.42,.04);for(let u=-2;u<=2;u++){let m=u*4;ze(n,dn,.018,[m-2,6.69,-3.84],[m,6.12,-3.84],[m+2,6.69,-3.84]);for(let p=-2;p<=2;p++){let v=6.12+.09*p*p;Nt(n,Je,m+p*.8,v-.05,-3.84,.045,.12),mt(n,De("#ffec9c"),m+p*.8,v-.17,-3.84,.095,.13,.095)}}for(let u=-10;u<=10;u++){let m=u%2?he:Fe;Et(n,m,u*.59,5.45,-4.1,.6,1.45,.32),mt(n,m,u*.59,4.73,-4.1,.3,.25,.16)}for(let u of[-4.84,4.84])Nt(n,we,u,5,-2.83,.03,2.3),mt(n,De("#fff0a4"),u,3.88,-2.83,.25),Nt(n,Je,u,4.1,-2.83,.17,.45,.61),Nt(n,Ae,u,3.88,-2.83,.62,.06),Nt(n,Ae,u,4.38,-2.83,.105,.18),_s(n,u,3.8,-2.35,r?2.54:1.55,"#ffbc63");if(r||o)for(let u of[-4.84,4.84]){let m=new Yr("#ffb054",r?10:4,6,1.7);hr(n,m,u,3.54,-2.61)}if(ar(n,-3.45,1.43,-4,.79),ar(n,5.21,1.43,-4,.65),i.active.includes("plant")){ar(n,3.4,3.02,-3.8,.97);for(let u of[-1,1])Et(n,we,3.4+u*.25,4.13,-3.8,.028,2.34,.03).rotation.z=u*.22}for(let u of[-1,1]){let m=u*4.88,p=u<0?a.left[1]:a.right[1];Yi(n,m,-2.92,1.44,.85);for(let v of[-1,1])Nt(n,we,m+v*.81,.38,-2.8,.09,.75,.14);Et(n,we,m,.67,-2.88,2.39,.31,1.57,.14),Et(n,p,m,.93,-2.88,2.37,.38,1.59,.18),Et(n,p,m,1.32,-3.55,2.4,1.28,.34,.17);for(let v=-1;v<=1;v++)mt(n,he,m+.66*v,1.59,-3.37,.052)}let h=$t(n,-7.18,3.86,-4.25);mt(h,Je,0,0,0,.64,.64,.11),mt(h,he,0,0,.08,.54,.54,.06);for(let u=0;u<12;u++)mt(h,we,.44*zt(u*xe/6),.44*re(u*xe/6),.144,.027);for(let u of[-.65,1.1])Et(h,dn,.172*zt(u),.172*re(u),.156,.04,.35,.024).rotation.z=-u;if(mt(h,Fe,0,0,.19,.055),Ce(h),Th=$t(n,-7.18,2.53,-2.06),coffeeLevel(i)){for(let u of[-1,1]){let m=De("#fff9eb");m.transparent=!0,m.depthWrite=!1,ze(Th,m,.014,[u*.31,0,0],[u*.36,.12,0],[u*.29,.22,0],[u*.32,.32,0])}for(let u=0;u<5;u++)Et(n,"#aa6541",-7.9+u*.37,.95,-1.69,.325,1.58,.037,.018);Et(n,we,-7.15,1,-2.7,1.89,2,2,.07),Et(n,Xe,-7.15,2,-2.7,2.16,.17,2.14,.06),Et(n,Je,-7.18,2.63,-2.88,1.51,1.18,.94,.13),Et(n,dn,-7.18,2.49,-2.39,1.22,.72,.26,.05);for(let u of[-1,1])Mh(n,-7.18+.31*u,2.1,-2.1,he),Nt(n,Ae,-7.18+.31*u,2.78,-2.19,.104,.21),Mh(n,-7.18+.31*u,3.23,-2.94,Fe)}for(let u=0;u<3;u++){let m=3.03+u*.214;Et(n,[Fe,Je,Ae][u],m,1.72,-3.98,.2,.58+.12*u,.35,.02),Et(n,he,m,1.59,-3.79,.187,.055,.022)}fv(n,i),ar(n,8.48,0,-2.39,1.14),co=Pd(n,0,1.75,4.94,3.41,i.active.includes("rug")?"#f39c38":i.currentRoom===1?"#459f96":a.right[1]),i.owned.includes("bench")&&Et(n,Xe,0,.82,-3.76,3.67,.31,1.28,.11),qn=i.active.includes("cozy")?$t(n,Hn(cozyCorner[0])):null,qn&&(Yi(qn,0,0,1.48,.88),mt(qn,Fe,0,.29,0,1.42,.41,.81),mt(qn,i.active.includes("blanket")?Je:he,0,.62,0,1.28,.15,.75),Ce(qn)),Ul.length=0;let f=regularCount(i);if(Xi=$t(n),f){let u=f*.85+.19;for(let m of[-1,1]){for(let p of[-3.02,-2.15])Nt(n,we,m*u,.58,p,.083,1.16,.068);Et(n,we,m*u,.32,-2.58,.1,.09,.92,.035)}Et(n,Xe,0,1.25,-2.58,f*1.7+1,.21,1.31,.1),guestSeats[f].forEach((m,p)=>ov(n,m,p,coffeeLevel(i))),mt(Xi,"#d4e5e3",-.17,0,0,.142,.054,.099),Et(Xi,"#d4e5e3",.13,0,0,.47,.055,.067),Ce(Xi)}i.rail.forEach((u,m)=>{let p=1+m*.84;Et(n,he,p,3.99,-4,.73,.68,.054).rotation.z=.08,Et(n,["#89bfc6",Fe,Ae][m],p,4.04,-3.96,.6,.44,.03).rotation.z=.08,Et(n,Xe,p,4.32,-3.9,.08,.23,.09)}),ho=$t(n),Yi(ho,0,0,.39,.39),Xn=$t(n);let d=["#f25c58","#427ddb","#ffa770","#e6ddfa"][i.ballColor];mt(Xn,d,0,0,0,.365);for(let u=0;u<8;u++)be(Xn,new tn(.363,.017,6,36),u%2?he:d,0,0,0).rotation.set(u*.3,u*.71,0);Ce(Xn),Sh=$t(n);for(let u=0;u<27;u++)mt(Sh,De("#fff5c3"),zt(u*17)*7,0,re(u*29)*3,.012+u%3*.006);Ce(n),Cd(n),n.children.at(-1).castShadow=!1}function Il(i,t){let e=document.createElement("canvas");e.width=i==="haunch"?128:i==="tail"?256:512,e.height=i==="head"?512:i==="body"?256:128;let n=e.getContext("2d");n.scale(e.width/512,e.height/512),tu(n,i,t);let r=new Hs(e);r.colorSpace=Ze;let o=new hs({map:r});return t.special&&(o.emissiveMap=r,o.emissive.set(16777215),o.emissiveIntensity=.19,t.special==="golden"&&(o.metalness=.32,o.roughness=.24)),o.userData.local=!0,o}function vh(i,t,e,n,r,o,a=!1){let l=new cs(1,44,32);if(e==="body"?l.rotateX(-xe/2).rotateZ(xe/2):l.rotateY(-xe/2),a){let c=l.attributes.position;for(let h=0;h<c.count;h++){let f=c.getX(h),d=c.getY(h),u=c.getZ(h);if(e==="head"){let m=Math.pow(Math.abs(f),4),p=Math.max(...[.01,-.29,-.55].map(g=>Math.exp(-((d-g)**2)/.012))),v=m*(.16+.205*p)*Math.exp(-((d+.24)**2)/.28);c.setXYZ(h,f*(1+v),d-v*.49,u)}else{let m=Math.exp(-((d-.25)**2)/.16),p=.5+.5*re(12*Math.atan2(f,u)),v=m*(.16+.13*p);c.setXYZ(h,f*(1.12+v),d-.11*m*p,u*(1.05+v*(u>0?.36:1)))}}l.computeVertexNormals()}return be(i,l,t,0,0,0,n,r,o)}function pv(i,t,e){let n=new rs([[0,0,0],[e*.61,.04,-.13],[e*.92,.39,.01],[e*.85,1.04,.04]].map(a=>new O(...a))),r=new Zs(n,32,1,16),o=r.attributes.position;for(let a=0;a<=32;a++){let l=a/32,c=n.getPointAt(l),h=.145+.18*Math.pow(zt(xe*l),.8)*(.65+.72*l);for(let f=0;f<=16;f++){let d=a*17+f,u=h*(1+.055*re(8*Ln*f/16+5*l)*zt(xe*l));o.setXYZ(d,c.x+(o.getX(d)-c.x)*u,c.y+(o.getY(d)-c.y)*u,c.z+(o.getZ(d)-c.z)*u)}}r.computeVertexNormals(),be(i,r,t,0,0,0)}function mv(i,t,e){let n=Il("head",i),r={value:1};return n.onBeforeCompile=o=>{o.uniforms.eyeOpening=r,o.uniforms.irisColor={value:new se(t)},o.uniforms.lidColor={value:new se(e)},o.fragmentShader=`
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
      vec2 p=vec2(abs(faceUV.x)-33.5,faceUV.y+5.5)/vec2(16.0,43.0);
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
        eye=mix(eye,vec3(1.0,0.88,0.72),0.9*eyeMask(length(glint)));
      }else{
        // A relaxed downward curve for sleep, an upward arch for pets.
        float arch=(eyeOpening<0.0?-1.0:1.0)*(0.18-0.43*p.x*p.x);
        coverage=eyeMask(length(vec2(max(0.0,abs(p.x)-0.75),p.y-arch))/0.12);
        eye=lidColor;
      }
      diffuseColor.rgb=mix(diffuseColor.rgb,eye,coverage);
      totalEmissiveRadiance*=1.0-coverage;
    `)},{mat:n,opening:r}}function Dh(i){let t=field(i.g,i.sex),[e,,n,r,o,a]=parts(t),l=zl[i.special],c=l?-1:n,h=l?0:o,f=l?0:a,d=l?.[1]??fur[e%6],u=l?.[0]??(f?pointCoats[e%6]:d),m=!l&&e>=6?fur[e>=8?5:4]:null,p=stripes[e%6],v=l?l[2]:f?"#62cfff":e%2?"#8dddb1":"#ffce61",g=$t(Zi),_=$t(g),y=$t(_,0,1.42,.09),w=$t(_),b=$t(_),C=$t(_);Yi(C,0,.03,.87,.61,.025);let A=$t(_,.36,.33,-.28),x=[],M=[],I=i.id%2?1:-1;A.position.x*=I;let E={special:i.special,base:u,tip:d,patch:m,pattern:c,mark:p,white:h,ivory:he},P=l||c>=0||m?Il("tail",E):d;r?pv(A,P,I):ze(A,P,.136,[0,0,0],[I*.61,.02,-.1],[I*.87,.3,.04],[I*.8,.79,.07]),mt(A,m||d,I*(r?.85:.8),r?1.04:.79,r?.04:.07,r?.149:.137),Ce(A);let z=$t(_);ze(z,P,r?.245:.145,[.24,.39,-.54],[.84,.32,-.37],[1,.21,.08],[.85,.17,.56],[.45,.17,.81],[.14,.18,.89]),mt(z,m||d,.14,.18,.89,r?.247:.148),Ce(z);let F=l||!f&&(c>=0||m),N=F?Il("haunch",E):u;vh(w,F||h===2?Il("body",E):u,"body",.61,.74,.57,r),(h===2||r)&&mt(w,h===2?he:u,0,.09,.39,.43,.48,.23);let U=mv(E,v,e===0?"#ead6ae":"#352538");vh(y,U.mat,"head",.87,.717,.698,r);for(let it of[-1,1]){let ct=$t(y,it*.53,.45,0);Nt(ct,d,0,.126,0,.068,.72,.345).scale.z=.69,mt(ct,d,0,.477,0,.071,.072,.054),Nt(ct,"#ff9b93",0,.17,.111,.032,.448,.212).scale.z=.48,r&&(Nt(ct,d,0,.531,0,.006,.29,.076,8).rotation.z=it*.18,Nt(ct,d,it*.065,.481,0,.004,.23,.065,8).rotation.z=-it*.35),M.push(Ce(ct)),mt(y,"#e58d85",it*.502,-.202,.542,.089,.043,.028).rotation.y=it*.52,mt(y,h===2?he:e===0?"#81717c":"#ffe1b9",it*.093,-.206,.671,.134,.103,.061),ze(y,dn,.014,[0,-.211,.738],[it*.059,-.258,.734],[it*.125,-.232,.733]);for(let X of[0,1])ze(y,e===0?he:"#684445",.009,[it*.57,-.19-.076*X,.474],[it*.785,-.2-.108*X,.43],[it*1.013,-.156-.21*X,.383]);for(let X of[!1,!0]){let dt=X?mt(_,u,0,0,0,1):vh(_,N,"haunch",1,1,1),wt=mt(_,f?d:u,0,0,0,1),Bt=mt(_,h?he:d,0,0,0,.187,.142,.222);x.push({d:it,front:X,thigh:dt,shin:wt,paw:Bt})}}if(mt(y,"#6f3a47",0,-.174,.743,.085,.057,.044),mt(y,"#ffaca7",0,-.16,.767,.069,.038,.03),i.wear){let it=i.wear==="bow"?Fe:"#64dbc0";if(mt(b,it,0,.88,.032,.64,.144,.597),i.wear==="bow"){for(let ct of[-1,1])mt(b,it,ct*.166,.849,.618,.161,.136,.09).rotation.z=ct*.34;mt(b,Ae,0,.85,.69,.096)}else Et(b,it,.22,.64,.572,.21,.56,.11,.053).rotation.z=.34}Ce(y),Ce(b);let k=$t(y,0,-.282,.678);mt(k,"#501f38",0,0,0,.097,.122,.042),mt(k,"#ff93a1",0,-.067,.026,.067,.041,.022),Ce(k),k.visible=!1;let G=$t(g);if(G.visible=!1,l)for(let it=0;it<5;it++){let ct=$t(G);if(i.special==="sakura")mt(ct,De("#ffb0ca"),0,0,0,.058,.094,.018);else for(let X of[0,1])be(ct,new Ys(.093),De(l[2]),0,0,0,.32,1,.32).rotation.z=X*xe/2}if(l){let it=l[2];if(i.special==="cosmic"){let ct=$t(y,0,.74,0);ct.rotation.set(.16,.05,-.21);for(let X of[1.01,1.12])be(ct,new tn(X,X>1.1?.014:.036,8,64),De(X>1.1?it:"#ffcf76"),0,0,0).rotation.x=xe/2;mt(ct,De("#fff3bc"),.88,0,.5,.099)}else if(i.special==="golden")for(let ct=-1;ct<=1;ct++){let X=ct===0?.34:.24;Nt(y,"#ffb62e",ct*.195,.72,0,.012,X,.16),mt(y,De(it),ct*.195,.72+X/2,0,.05)}else if(i.special==="sakura"){for(let ct=0;ct<5;ct++)mt(y,"#fff3fa",.55+.125*zt(ct*Ln/5),.51+.125*re(ct*Ln/5),.33,.092);mt(y,De("#ffbf43"),.55,.51,.4,.072)}else if(i.special==="moonlight")be(y,new tn(.165,.042,8,36,xe*1.48),De(it),.04,.45,.56).rotation.z=xe*.26;else for(let ct=-1;ct<=1;ct++)be(y,new Ys(.076),De(it),ct*.16,.44-.06*Math.abs(ct),.57,1,ct?1:1.75,1)}let K=$t(g,0,0,.89);yh(K,0,0,0,Fe),Ce(K);let q=$t(g),j=new zn;j.moveTo(0,-.14),j.bezierCurveTo(-.32,.08,-.09,.22,0,.09),j.bezierCurveTo(.09,.22,.32,.08,0,-.14);for(let it=0;it<3;it++)be(q,new ls(j),De(it===1?"#ffbb7d":"#fa5c63"),0,0,0);let ft=be(g,new tn(.98,.023,7,72),De("#fff2ae"),0,.036,0);return ft.rotation.x=xe/2,Cd(g),{root:g,body:_,trunk:w,jaw:k,motes:G,shade:C,collar:b,curl:z,side:I,head:y,tail:A,feet:x,ears:M,eyeOpening:U.opening,meal:K,ring:ft,hearts:q,id:t,special:i.special,wear:i.wear}}function Ad(i,t,e,n,r,o,a){i.position.set(t,(e+r)/2,(n+o)/2),i.rotation.x=Math.atan2(n-o,e-r),i.scale.set(a,Math.hypot(e-r,n-o)/2+a*.66,a)}function gv(i,t,e,n=0,r){let{walk:o,nap:a,cycle:l}=i;for(let{d:c,front:h,thigh:f,shin:d,paw:u}of i.feet){let m=fd(l,h,c>0),p=h&&r?.bat?.side===c?r.bat:null,v=h&&c<0?t?.29*t:.38*n:0,g=h&&r?Math.max(0,c*r.guard):0,_=g?r.tap:0,y=h&&r?c<0?r.left:r.right:0,w=r?.stretch||0,b=c*(h?.24+.035*o:.495-.185*o),C=.1*g+.49*_+(h?.424+.071*o:.104-.636*o)+o*m.reach+v+.24*y+(h?.52:-.14)*w,A=.145+g*(.34-.095*(r?.height||0))+.05*(g-_)+o*m.lift+v+y*(.24+.52*(r?.wash||0));p&&(C=lerp(C,p.forward,p.weight),A=lerp(A,p.height,p.weight));let x=h?.35+.105*o+.12*_:-.063-.442*o,M=(h?.68:.46)+(h?.26:.48)*o+e+(h?-.29:.41)*w-(h?.19:.09)*(r?.bow||0),I=(M+A)*.5-.105*g+.05*_,E=(x+C)*.5+(h?-1:1)*(.05+.095*o);Ad(f,b,M,x,I,E,h?.175:.28-.066*o),Ad(d,b,I,E,A,C,.165-.023*o);for(let P of[f,d])P.position.y*=1-.56*a,P.scale.multiplyScalar(1-.48*a);u.rotation.x=-.58*g+.41*_,u.position.set(b+(h?-.31:.24)*a,A,C+a*(h?.24:-.25))}}function Nh(i,t,e,n,r,o,a,l=null,c=null){let{walk:h,nap:f,cycle:d,side:u}=i,m=.033*h*Math.cos(d*2*Ln),p=.016*Math.sin(t*(e?1.8:2.68));i.body.rotation.y=i.yaw,i.shade.scale.set(1-.25*h,1,1+.69*h+.23*f),i.trunk.position.set(.19*f,.68+.26*h-.23*f+m,-.08-.12*f),i.trunk.scale.set(1-.17*h+.41*f,1-.34*h-.38*f+p,1+.68*h+.2*f),i.collar.visible=f<.5,i.collar.position.set(0,.14*h+m,.34*h),i.collar.rotation.x=.18*h,i.tail.visible=f<.5,i.curl.visible=!i.tail.visible,i.tail.position.set(u*(.36-.32*h),.33+.67*h,-.28-.45*h),i.tail.rotation.set(.22*zt(2*t)*(1-h),u*1.5*h,u*.54*h+.18*re(t*2.3),"YZX"),i.head.rotation.set(...dd(e,f,h,l?i.x:Dl,i.x,t,n,r,a)),l&&!e&&(i.head.rotation.y+=l.gaze),i.head.position.set(-.31*f,(n?1.08:1.42)-.15*h-.62*f+m+.028*zt(2.4*t)*(1-f),.09+.66*h+.35*f);let v=a?1:Math.min(1-(l?.blink||0),Math.abs(t%4.5-2.5)*11),g=Math.min(v,1-(c?.blink||0));if(i.eyeOpening.value=e?-1:f>.55||r||g<.2?0:g,i.ears.forEach((_,y)=>_.rotation.z=(y?-1:1)*(.33+.22*f+(e?0:.26*Math.pow(Math.max(0,zt(t*3+y)),16)))),gv(i,o,m,l?.reach,c),c){let{bow:_,stretch:y,tilt:w,twist:b,lean:C,wag:A,jump:x,pitch:M,look:I,twitch:E,mouth:P,face:z}=c;i.trunk.rotation.set(.58*y,b,b*.31),i.trunk.position.y+=.076*y-.15*_,i.trunk.position.z+=.08*y,i.trunk.scale.z+=.27*y,i.tail.position.y+=.48*y,i.tail.rotation.z+=A,i.tail.rotation.y+=b,i.head.position.x+=C,i.head.position.y-=.49*y+.29*_,i.head.position.z+=.49*y+.17*_+c.shift,i.trunk.position.z+=c.shift*.62,i.collar.position.z+=c.shift*.8,i.collar.position.y-=.33*y+.22*_,i.collar.position.z+=.31*y,i.head.rotation.x+=M,i.head.rotation.z+=w,i.head.rotation.y=i.head.rotation.y*(1-z)+I,i.ears[0].rotation.z+=E,i.ears[1].rotation.z-=.64*E,i.jaw.visible=P>.08,i.jaw.scale.y=P,i.jaw.position.y=-.259-P*.056,i.motes.visible=c.spark>0,i.motes.visible&&i.motes.children.forEach((F,N)=>{let U=(t*.62+N*.2)%1;F.position.set(1.33*zt(N*3.8+t*.7),1+U*1.72,.72*re(N*2+t)),F.rotation.set(.4*zt(t),t,U*5),F.scale.setScalar(c.spark*zt(xe*U))}),i.body.position.y=x,i.shade.position.y=-x}}var bi=new Map,rr=0,cr=0,Hi=!1,Ed=0,pn=0,sn=0,Dd=235e4;function _v({pixels:i,shadow:t}){Dd=i,En.shadow.map?.dispose(),En.shadow.map=null,En.castShadow=t>0,t&&En.shadow.mapSize.set(t,t),pn&&sn&&Uh()}function Uh(){Be.setDrawingBufferSize(pn,sn,Math.min(2,devicePixelRatio,Math.sqrt(Dd/(pn*sn))))}var fo=null,yn=null,Ll=0,Eh=null,Rh=7600,xv=new Tn(new O(0,1,0),-.07),Rd=new Zr;function Nd(i,t){return i.length<=3&&!t?Math.max(0,2.72-Math.max(1.46,ie.right-1.36)):0}function lr(i,t){let e=Math.max(0,1-Math.abs(Math.abs(i)-2.72)/2.12);return i-Math.sign(i)*t*e}function Ud(i,t){let e=Math.abs(i);return!t||e<=.6||e>=4.84?i:Math.sign(i)*(e<2.72-t?.6+(e-.6)*2.12/(2.12-t):4.84-(4.84-e)*2.12/(2.12+t))}var qi=be(Zi,new Hr(.87,1,44),De("#fff9ce"),0,.085,0);qi.rotation.x=-xe/2;qi.material.transparent=!0;qi.material.depthWrite=!1;var Fd=-1/0,Od=0;function vv(i){let t=Mn.getBoundingClientRect();Rd.setFromCamera(new pt((i.clientX-t.x)/t.width*2-1,1-(i.clientY-t.y)/t.height*2),ie);let e=Rd.ray.intersectPlane(xv,new O);if(!e||e.z<-.6||e.z>ci(120)||Math.abs(e.x)>8.57)return;let n=Nd(roomCats(s),activity.compact),r=byId(s,selected);if(activity.stroll(s,r,Date.now(),Ud(e.x,n)/.136+50,Gl(e.z,nn.depth))){let[o,a]=activity.actions.get(r.id).target;qi.position.set(lr(Hn(o),n),.085,ci(a)),activity.chirp={x:o,id:r.id,at:activity.time},jukebox.voice(r),Fd=activity.time,Od=s.currentRoom,Rh=activity.time+11e3}}var hi=(i,t)=>Math.max(-t,Math.min(t,i)),uo=new O(0,1.06,0),Wi=new O;function or(i,t,e,n){Wi.set(t,e,n).project(ie),i.style.left=(Wi.x+1)*50+"%",i.style.top=(1-Wi.y)*50+"%"}var nn,Fl=!1,Fh=!1,Ch=0,Ih=1,Hn=i=>(i-50)*.136,ci=i=>kl(i,nn.depth);function Ph(i){Fl=i,fo=null,Fh=!0,$("resetView").hidden=!i}function Bd(i,t){let e=$("profile");Ch=e.offsetHeight;let n=Ch+Math.max(10,parseFloat(getComputedStyle(e).bottom)||0)+5;nn=iu(i,t,n,Fl),ie.top=nn.half,ie.bottom=-ie.top,ie.right=nn.right,ie.left=-ie.right,Ll=nn.range,Fh=!1}function yv(i,t,e,n,r){let o=[i.currentRoom,JSON.stringify(i.awards),i.pendingTrophies?.length||0,i.sky,i.active,i.owned,i.rail,i.ballColor,regularCount(i)].join("/");o!==wd&&(dv(i),wd=o),Mn.isConnected||$("view").replaceChildren(Mn);let a=Mn.parentElement.clientWidth,l=Mn.parentElement.clientHeight;if(!a||!l)return;let c=a!==pn||l!==sn||!nn||ie.right!==nn.right;c&&(pn=a,sn=l,Uh(),Ph(!1)),(Fh||Ch!==$("profile").offsetHeight)&&Bd(pn,sn),co.position.z=1.75+nn.depth*.46,co.scale.z=1+nn.depth*.146,co.userData.motif.scale.z=1/co.scale.z,qn&&(qn.position.z=ci(cozyCorner[1]));let h=i.reduced?0:n.time/1e3,f=Math.min(.1,(r-Ed)/1e3);Ed=r;let d=(n.time-Fd)/660;qi.visible=d<1&&Od===i.currentRoom&&!i.reduced&&!Hi,qi.visible&&(qi.scale.setScalar(.15+.65*Math.sqrt(d)),qi.material.opacity=(1-d)**2);let u=Nd(t,n.compact),m=1+Math.min(1,nn.depth/10)*(n.compact?.14:t.length<4?.45:.22);if(n.spoonRow=Gl(1.15+Math.min(1.3,nn.depth*.15),nn.depth),n.fitPair=(N,U)=>Ud(lr(Hn(N),u)+(U-N)*.136*m,u)/.136+50,n.time>=Rh&&!Hi&&!i.reduced&&!yn&&!n.run){Rh=n.time+8500+Math.random()*8e3;let N=t.filter(U=>!n.actions.has(U.id)&&U.seat%15<13);if(N.length&&t.length<=7){let U=N.find(G=>natureOf(i,G)===0&&Math.random()<.54)||N[Math.floor(Math.random()*N.length)],[k]=n.position(U,r);n.stroll(i,U,r,k+(k<50?1:-1)*(8+Math.random()*14),88+Math.random()*14)}}Wn.position.x=1.86+1.42*zt(h*.17),Wn.rotation.z=.066*zt(1.7*h),Wn.position.y=-.91+.034*zt(1.7*h),bh.children.forEach((N,U)=>{N.position.x=.15*zt(h*.71+U*xe),N.children[0].material.opacity=.55+.23*zt(h*1.8+U*xe)}),wh.children.forEach((N,U)=>{let k=(U*.618+h*.049)%1;N.position.set(U*4.354%10-5+.39*zt(h*.4+U),-.68+k*6,-8.6+U%3),N.scale.setScalar(Math.min(1,k*9,(1-k)*9))}),Ld.material.opacity=.35+.55*Math.pow(.5+.5*re(h*1.6),5),Th.children.forEach((N,U)=>{let k=(.54*h+U*.34+.21)%1;N.position.set(.03*zt(5*h+U),.29*k,0),N.material.opacity=.55*zt(k*xe)}),Sh.children.forEach((N,U)=>N.position.y=(U*1.618+h*.13)%5);for(let[N,U]of bi)t.some(k=>k.id===N)||(Ji(U.root),bi.delete(N));for(let N of t){let U=bi.get(N.id);(!U||U.special!==N.special||U.wear!==N.wear||U.id!==field(N.g,N.sex))&&(U&&Ji(U.root),bi.set(N.id,U=Dh(N)));let k=n.actions.get(N.id),G=k?.type,K=n.busy(N.id,r)==="play",[q,j]=n.position(N,r),ft=lr(Hn(q),u),it=ci(j),ct=n.run,X=K&&n.swat(N.id),dt=K&&ct.spoon&&ct.id===N.id,wt=K&&n.spoonStance(N.id),Bt=K?n.time-ct.at:0,rt=Bt-(dt?spoonTap:X?.at||0),ut=dt||X?toyBeat(rt):wt?toyBeat(-1/0):null,nt=null;wt?nt=wt.returning?home(N,r,n.compact):wt.from:ut&&(rt<0?nt=dt?ct.start:X.start:nt=home(N,r,n.compact));let Dt=dt?smoothToy(Math.min(Bt,ct.duration-Bt)/725):wt?.travel??ut?.plant??0,jt=qn&&k?.seat===2?smoothToy(1.7-Math.hypot((ft-qn.position.x)*.65,it-qn.position.z)):0,qt=Math.max(jt,clamp((49-(nt?.[1]??j))/9)*(1-Dt)),et=jt?.69:k?.seat===3?.9:1.04,vt=1+Math.min(1,nn.depth/10)*(n.compact?.14:t.length<4?.45:.22)*(1-qt),ht=(adult(N,r)?1:.67)*(n.compact?.83:t.length<4?1.12:1)*vt,Pt=natureOf(i,N),gt=G==="together"&&!i.reduced,Yt=gt&&k.kind==="tag"?pawExchange(n.time,k):null,Mt=pd(n.time,N.id,Pt,k,i.reduced,Yt);Mt.height=k?.height||0;let ee=G==="sleep",ne=Mt.nap||ee&&(k.seat===void 0||k.instant||n.time-k.start>=900&&k.until-n.time>=900),oe=null;if(gt){let R=lr(Hn(k.from[0]),u),S=lr(Hn(k.target[0]+k.side*k.span),u)-k.side*k.span*.136*m,V=Math.atan2(S-R,ci(k.target[1])-ci(k.from[1]));oe=md(n.time,k,Mt.turn,V)}let D=0,Me=0;if(ut){let R=wt?.target??X?.from,S=dt?ct.spoon.home[0]>480?-1:1:wt?.dir??X.dir,V=gd(ut,S,!!ct.spoon,dt,ht),st=lr(Hn(nt[0]),u),tt=ci(nt[1]),yt=Hn(dt?ct.spoon.home[0]/9.6:R[0]),St=dt?-2.04:ci(R[1])-(ct.spoon?0:.72);if(dt){let Z=Dt,J=_d(rt,ht);ft=lerp(lerp(st,yt-S*1.35,Z),yt-V.dx,J.reach),it=lerp(lerp(tt,-1.05,Z),St-V.dz,J.reach),Mt.jump=J.lift,Mt.bow+=.66*J.brace;let _t=Z*smoothToy((rt-100)/480);Mt.look+=_t*hi((Hn(ct.spoon.x/9.6)-ft)*.24,.59),Mt.pitch+=_t*.35,Mt.face=Z}else{let Z=yt-V.dx-st,J=St-V.dz-tt;ft=st+Z*Dt,it=tt+J*Dt;let _t=Math.hypot(Z,J)/ht;if(_t<1.6&&(oe={yaw:lerp(-st*.035,V.yaw,Dt),step:smoothToy(_t-.55)*zt(xe*Dt)}),wt){let Ut=hi((ct.spoon.x/9.6-R[0])*S/20,1);Mt.look+=Dt*S*.24*Ut,Mt.pitch+=Dt*(.32-.14*Ut)}else Mt.pitch+=.28*ut.focus;Mt.face=Dt}D=wt?smoothToy((Dt-.42)/.58):ut.focus,Me=V.yaw,(ut.raise||ut.reach||ut.follow)&&(Mt.bat=V),Mt.bow+=.19*ut.crouch+.11*ut.reach,Mt.wag+=S*(.37*ut.crouch-.3*ut.follow),Mt.tilt+=S*(.09*ut.raise-.06*ut.follow),Mt.shift+=.044*ut.reach-.03*ut.crouch,Mt.twitch+=.14*ut.follow,D&&!oe&&(oe={yaw:Me,step:1-D})}Al(U,ft,it,n.time,ht,ne,i.reduced,oe),Pt===0&&!k&&!K&&!i.reduced&&(Mt.look=hi((Dl-ft)*.065,.19));let Kt=n.chirp;if(Kt&&!i.reduced&&!ne&&!K&&(!k||G==="stroll")){let R=(n.time-Kt.at)/1e3;if(R<1.1){let S=zt(xe*R/1.1)**2;N.id===Kt.id?Mt.mouth=.52*Math.max(0,zt(xe*Math.min(1,R/.48))):(Mt.look+=hi((Kt.x-q)*.026,.46)*S,Mt.twitch+=.29*S)}}!adult(N,r)&&!i.reduced&&(Mt.tilt+=.09*U.walk*zt(U.cycle*Ln),dt||(Mt.jump+=.085*U.walk*Math.abs(zt(U.cycle*Ln))));let de=G==="love",lt=G==="food"&&!careWalking(k,n.time)&&U.walk<.25,Te=h+N.id*2.7,Vt=!K||ut?0:ct.reduced?.72:smoothToy(1-Math.abs(Bt-ct.contact)/245);if(U.root.position.set(ft,.072+qt*et,Math.max(-2.87,it)),U.root.scale.setScalar(ht),Nh(U,Te,ne,lt,de,Vt,i.reduced,null,Mt),D){let R=Me-U.yaw;U.body.rotation.y+=D*Math.atan2(zt(R),re(R))}U.meal.visible=lt,U.ring.visible=e===N.id&&!Hi&&!document.body.classList.contains("quiet"),U.hearts.visible=de||Mt.joy>.15,U.hearts.visible&&U.hearts.children.forEach((R,S)=>{let V=i.reduced?.45:(h*1.1+S/3)%1;R.position.set((S-1)*.52+.08*zt(V*6),2.2+V*.95,.3),R.rotation.x=-.3,R.scale.setScalar(Math.sin(V*xe)*(de?1:Mt.joy*.65))});let Ht=$("pet"+N.id);if(Ht){Ht.classList.add("hit"),Ht.classList.toggle("active",e===N.id);let R=ne?"z z z":lt?"Yum!":N.special?"\u2605 "+N.name:N.name;Ht.dataset.name!==R&&(Ht.dataset.name=R);let S=ht*100/ie.right+"%";Ht.style.getPropertyValue("--size")!==S&&Ht.style.setProperty("--size",S),Ht.style.height=ht*(112-29*U.nap)/ie.top+"%"}}av(t,n,h,f,i.reduced);let p=bi.get(e)?.root;$("zoom").disabled=!p,Eh!==e&&(fo=null,Eh=e);let v=i.reduced||yn||c?1:1-Math.exp(-f*9);rr+=((Hi&&p?1:0)-rr)*v;let g=Math.max(0,ie.right-1.27),_=p?.position.x||0,y=_-hi(_,g),w=n.busy(e,r),b=hi(w?y:fo??y,Ll),C=nn.center;Hi&&p?Wi.copy(p.position).y+=(1.02-.27*bi.get(e).nap)*p.scale.x:Fl&&p?Wi.set(b,.92,p.position.z):Wi.set(b,C,0),uo.lerp(Wi,v);let A=rr*cr;Ih=Math.max(1,(p?.scale.x||1)/1.12),ie.zoom=1+rr*(Math.min(ie.top/1.94,ie.right/1.84)/Ih-1);let x=nn.pitch*(1-rr)+rr*.245;ie.position.set(zt(A)*re(x),zt(x),re(A)*re(x)).multiplyScalar(70).add(uo),ie.lookAt(uo),ie.updateProjectionMatrix(),ie.updateMatrixWorld();for(let[N,U]of bi){let k=$("pet"+N),G=U.root.position;if(!k)continue;let K=N===e?"Hold to pet":"Select or hold to pet";k.title!==K&&(k.title=K),k.style.zIndex=String(20+Math.round(G.z*2)),or(k,G.x,G.y+U.root.scale.x*(1.18-.31*U.nap),G.z);let j=((1-Wi.y)/2+U.root.scale.x*(.56-.145*U.nap)/ie.top)*sn>sn-(pn<=640||sn<=520?105:128);k.classList.contains("above")!==j&&k.classList.toggle("above",j)}ho.visible=Xn.visible=i.ballOut;let[M,I]=n.ball;Xn.position.set(Hn(M),.43+n.ballLift,ci(I)-.72),ho.position.set(Xn.position.x,.066,Xn.position.z),ho.scale.setScalar(1-.48*n.ballLift),Xn.rotation.z=-n.angle*xe/180,Xn.visible&&or($("tapYarn"),...Xn.position.toArray());let E=n.run?.spoon?n.run.duration-(n.time-n.run.at):1/0,P=E>250&&n.run?.spoon;Xi.scale.setScalar(Math.min(1,Math.abs(E-250)/250));let z=P?Math.min(1,Math.max(0,(n.time-n.run.at-spoonTap)/(spoonLand-spoonTap))):0;Xi.position.set(Hn((P?.x??spoonHome(regularCount(i))[0])/9.6),1.43-1.335*z*z+(P?P.lift:0),P?lerp(-2.04,ci(z<1?P.row:P.y/5.7),z):-2.04),Xi.rotation.set(0,P?.33-(P.angle+8)*xe/180:.33,z*2*xe+(P?P.lift*2:0)),regularCount(i)&&or($("tapSpoon"),...Xi.position.toArray());let F=$("trophies");or(F,xs.x,xs.y,xs.z+.24),F.style.width=xs.width*50*ie.zoom/ie.right+"%",F.style.height=xs.height*50*ie.zoom*re(x)/ie.top+"%",or($("serveCoffee"),-7.18,2.63,-2.36);for(let{slot:N,chair:U}of Ul){let k=$("tip"+N);k&&or(k,U.position.x,3.32,U.position.z)}Be.render(Zi,ie)}function Mv(i){Hi=i,cr=0,$("scene").classList.toggle("closeup",i),$("zoom").textContent=i?"Wide view":"Portrait"}function Sv(){let i=Be.getPixelRatio();Be.setPixelRatio(1),Be.setSize(1920,1140,!1);let t=ie.right,e=ie.zoom;ie.zoom=ie.top/1.94/Ih,ie.right=ie.top*1920/1140,ie.left=-ie.right,ie.updateProjectionMatrix(),Be.render(Zi,ie),ie.zoom=e,ie.right=t,ie.left=-t,ie.updateProjectionMatrix();let n=document.createElement("a");n.href=Mn.toDataURL(),n.download="Kitties-"+Date.now()+".png",n.click(),Be.setSize(pn,sn,!1),Be.setPixelRatio(i)}var Dl=0;if(Be){let i=document.getElementById("scene");document.getElementById("resetView").addEventListener("click",()=>Ph(!1)),i.addEventListener("pointerdown",t=>{t.button!==0||t.target!==Mn||(yn={id:t.pointerId,start:t.clientX,y:t.clientY,from:uo.x,angle:cr},Mn.setPointerCapture(t.pointerId))}),i.addEventListener("pointerup",t=>{yn?.id===t.pointerId&&!Hi&&!yn.moved&&Math.abs(t.clientY-yn.y)<8&&vv(t)}),i.addEventListener("lostpointercapture",t=>{yn?.id===t.pointerId&&(yn=null)}),i.addEventListener("pointermove",t=>{if(yn?.id===t.pointerId){let n=t.clientX-yn.start;Math.abs(n)>6&&(yn.moved=!0,Hi?(cancelPet(),cr=hi(yn.angle+n*.004,.68)):(!Fl&&pn/sn<1.23&&(Ph(!0),Bd(pn,sn),yn.from=bi.get(Eh)?.root.position.x||0),Ll&&(fo=hi(yn.from-n*ie.right*2/pn,Ll))))}let e=i.getBoundingClientRect();Dl=uo.x+2*ie.right*((t.clientX-e.x)/e.width-.5)/ie.zoom}),i.addEventListener("pointerleave",()=>Dl=0),document.body.classList.add("engine"),window.harbor3D={setGraphics:_v,trophyPoint:hv,preview:Av,frame:yv,drawGarden:Tv,leaveGarden:wv,closeup:Mv,snapshot:Sv,follow:()=>{fo=null},turn:t=>cr=Math.max(-.68,Math.min(.68,cr+t))}}var Ti=null;function bv(i,t,e,n){let r=new ss,o=new yi(-9,9,6,-6,.1,95),a="#276660",l="#df9a4f",c="#ffdfa1",h="#cf3554",f="#9861a4",d=e?-8.3:-5.38,u=e?3.2:7.85;r.background=new se("#ffdfa0"),r.add(new $s("#fff7e2","#f9b294",1.72)),hr(r,new Bi("#ffdfaa",1.84),-7,10,-3),hr(r,new Bi("#fff6f1",.88),3,6,9);let m=$t(r),p=new cs(1,9,6),v=(M,I,E,P,z,F,N,U)=>be(M,p,I,E,P,z,F,N,U),g=(M,I,E,P,z)=>{let F=[h,"#ec645a","#ff9186","#ffce83"][z%4];for(let N=0;N<5;N++){let U=N*Ln/5;v(m,F,M+re(U)*P*.49,I+zt(U)*P*.49,E,P*.57,P*.57,P*.56)}v(m,z%2?h:"#ffb561",M,I,E+P*.39,P*.42,P*.42,P*.47),v(m,"#4d9763",M+P,I-P*.56,E,P*.9,P*.38,P*.39).rotation.z=.62};po(r,58,27,0,-4,-15,M=>{let I=M.createLinearGradient(0,241,0,371);I.addColorStop(0,"#e27775"),I.addColorStop(.63,"#ffb481"),I.addColorStop(1,"#ffeeaf"),M.fillStyle=I,M.fillRect(0,0,768,512),M.fillStyle="#ffedcd85";for(let E=0;E<34;E++)M.beginPath(),M.ellipse(80+E*67%600,196+E*23%190,28+E%5*7,4,0,0,Ln),M.fill()}),mt(m,De("#fff7bc"),2.6,-1.34,-11.2,.76),_s(m,2.6,-1.34,-10.65,5.6,"#ffca66");for(let M=-16;M<=16;M++){let I=M*1.04;v(m,"#68865f",I,-1.21,d-2.75,1.56,1.24+.51*zt(M*1.2),1),M%3!==0&&v(m,M%2?"#378175":"#4a6955",I,-.37,d-2.1,.49,1.46+.47*re(M*7),.53)}Et(m,"#6d985d",0,-.17,d+10.5,55,.29,23);for(let M=0;M<16;M++)for(let I=-9;I<=9;I++){let E=I*1.66+M%2*.83,P=d+M*1.45;Nt(m,t?["#c99378","#e6ac88","#df9c7d"][(I+M+9)%3]:["#a3bb76","#94b976","#a8bf82"][(I+M+9)%3],E,-.042,P,.944,.11,.944,6)}Et(m,a,0,.4,d,44,.83,.43),Et(m,c,0,.85,d,44,.14,.53);for(let M=-5;M<=5;M++){let I=M*3.4;for(let E of[-1,1])Nt(m,a,I+E*1.69,2.4,d,.066,4.8);ze(m,a,.089,[I-1.68,2.8,d],[I-1.42,3.98,d],[I,4.81,d],[I+1.42,3.98,d],[I+1.68,2.8,d]),Nt(m,l,I,2.74,d,.034,3.68),Et(m,a,I,2.8,d,3.4,.08,.08);for(let E of[-1,1])Et(m,l,I+E*.28,3.31,d,.052,1.14,.061).rotation.z=E*.5;for(let E=0;E<5;E++)v(m,E%2?"#377355":"#579758",I+E*.68-1.38,.71,d+.33,.7,.61+.24*zt(E+M),.54);for(let E=0;E<4;E++)g(I+E*.84-1.26,1.14+.15*re(M*E),d+.67,.175+.06*(E%2),M+E+8);if(Math.abs(M)<3){let E=$t(m,I,2.99,d+.43);Nt(E,l,0,.75,0,.022,1.58),Nt(E,De("#ffdd81"),0,0,0,.17,.46,.22,6),Nt(E,a,0,.32,0,.05,.22,.28,6),Nt(E,a,0,-.26,0,.259,.095,.24,6),_s(E,0,0,.21,1.56,"#ffb763"),Ce(E)}}for(let M of[-1,1]){let I=M*u;Et(m,a,I,.2,2,.19,.52,19);for(let P=0;P<6;P++){let z=d+P*2.7;Nt(m,a,I,2.23,z,.09,4.5),P===0&&ze(m,a,.082,[I,3.7,z],[I*.86,5,z],[0,6.6,z]);for(let F=0;F<4;F++)v(m,F%2?"#2f774f":"#47874e",I,.55,z+F*.64,.56,.64+.24*re(P+F),.71),g(I-M*.34,1+.18*zt(F*P),z+F*.64,.21,P+F)}let E=$t(m,M*(u-2.25),.02,d+1.34);e&&E.scale.setScalar(.58);for(let P of[-1,1])Nt(E,we,P*1.66,.86,0,.074,1.73),mt(E,Ae,P*1.66,1.74,0,.116);for(let P=-6;P<=6;P++){let z=P*.063;ze(E,P%3?he:t?f:Fe,.049,[-1.65,1.58,0],[-1.07,.92,z],[0,.54+z*z,z],[1.07,.92,z],[1.65,1.58,0])}mt(E,t?"#bf92dc":"#f1997c",-.71,.85,0,.42,.18,.35).rotation.z=-.42,Ce(E)}let _=$t(m,0,.02,d+1.67),y=[];if(t||!i.owned.includes("fountain")){Nt(_,Xe,0,.35,0,.77,.71,.55,10),Nt(_,l,0,.68,0,.83,.13,.8,10);for(let M=0;M<9;M++){let I=2.4*M;v(_,"#4d9469",.48*re(I),.92,.48*zt(I),.29,.49,.25).rotation.z=-re(I),g(.63*re(I),1.37+.27*zt(I),d+1.78+.48*zt(I),.27,M)}}else{for(let[M,I]of[[.28,1.24],[1.18,.74],[1.94,.37]])Nt(_,c,0,M,0,I,.36,I*.66),Nt(_,l,0,M+.19,0,I+.04,.09),Nt(_,"#52d5bf",0,M+.25,0,I-.066,.066);Nt(_,c,0,1.07,0,.13,1.9,.27),mt(_,Ae,0,2.36,0,.16);for(let M=0;M<10;M++){let I=M*Ln/10,E=$t(_);E.rotation.y=I,ze(E,"#85fff0",.035,[0,1.48,.63],[0,1.41,.92],[0,.49,1.08]);let P=mt(E,De("#e1ffff"),0,0,0,.049,.081,.05);y.push(P)}}e&&_.scale.setScalar(.63),Yi(_,0,0,1.72,.99,.028);for(let M of[-1,1]){Yi(m,M*(u-2.25),d+1.36,e?1.03:1.77,.55,.033);for(let I=0;I<20;I++){let E=M*(u-1.11+.32*zt(I*43)),P=d+2+I*.68;I%3===0&&Yi(m,E,P,.26,.18,.024);for(let z=0;z<4;z++)v(m,I%2?he:Ae,E+.071*re(z*xe/2),.069,P+.071*zt(z*xe/2),.072,.043,.071);v(m,Fe,E,.104,P,.057,.044,.057)}}Ce(_),Ce(m),p.dispose();let w=[];if(i.owned.includes("pavilion")&&!t)for(let M=0;M<9;M++){let I=$t(r);for(let E of[-1,1]){let P=$t(I);mt(P,M%2?"#ff8b38":"#9f81da",E*.14,.06,0,.16,.18,.032),mt(P,M%2?c:"#ffa5b7",E*.108,-.083,0,.11,.13,.035),mt(P,dn,E*.21,.13,.026,.042),Ce(P)}w.push(I)}let b=$t(r);for(let M=0;M<37;M++)mt(b,M%2?"#ffc9a2":"#ff8294",0,0,0,.068,.025,.048);let C=new Map,A=new O;function x(M,I,E,P,z,F,N){let{half:U,right:k,cols:G,rows:K,scale:q,spacing:j,stride:ft,origin:it,angle:ct,center:X}=N;o.left=-k,o.right=k,o.top=U,o.bottom=-U,o.position.set(0,X/re(ct)+30*zt(ct),30*re(ct)),o.lookAt(0,X/re(ct),0),o.updateProjectionMatrix(),o.updateMatrixWorld(),w.forEach((rt,ut)=>{let nt=ut*13.4+P*(.34+.055*(ut%4)),Dt=zt(P*(15+ut*.43)+ut),jt=.5+.5*re(nt*2.7);rt.position.set((u-1)*zt(nt)+.21*zt(4*nt),1.8+.66*jt+.095*Dt,d+2.36+1.49*re(nt*1.8)),rt.rotation.set(-.37+.24*zt(nt*3),.64*re(nt),-.32*re(2*nt)),rt.children.forEach((qt,et)=>qt.rotation.y=(et?1:-1)*(.61+Dt*.81))}),b.children.forEach((rt,ut)=>{let nt=ut*2.12+P*(.83+.09*(ut%5)),Dt=(ut*.618+P*(.089+.007*(ut%6)))%1;rt.position.set(u*zt(ut*113)+.47*zt(nt)+.16*zt(P),5*(1-Dt),d+4.8+4.2*re(ut*11)+.34*re(nt)),rt.rotation.set(nt*2,nt,nt*.7),rt.scale.set(.068,.025,.048).multiplyScalar(Math.min(1,Dt*10,(1-Dt)*8))}),y.forEach((rt,ut)=>{let nt=(P*1.27+ut*.27)%1;rt.position.set(0,1.51-nt*nt,1.08-.43*(1-nt)**2)});for(let[rt,ut]of C)M.some(nt=>nt.id===rt)||(Ji(ut.root),Ji(ut.bed),C.delete(rt));let dt=t||E.garden.paused?[]:I,{seats:wt,mates:Bt}=$h(M,dt,C);wt.forEach((rt,ut)=>{let nt=C.get(rt.id);nt||(nt=Dh(rt),r.add(nt.root),nt.bed=$t(r),t&&(mt(nt.bed,ut%2?f:"#df805d",0,.12,0,.95,.21,.77),mt(nt.bed,he,0,.22,0,.84,.16,.66),nt.nap=1),nt.ring.visible=nt.meal.visible=!1,C.set(rt.id,nt));let Dt=Math.floor(ut/G),jt=ut%G,qt=ut%2?-1:1,et=(jt-(Math.min(G,M.length-Dt*G)-1)*.5)*j,vt=it+(Dt-(K-1)*.5)*ft,ht=t?q*.67:q,Pt=E.reduced?0:P+rt.id*2.61,gt=Bt.get(rt.id),Yt=nt.cols!==G||nt.rows!==K,Mt=nt.mate!==gt||nt.slot!==ut;(Yt||Mt)&&(nt.trip=!Yt&&!E.reduced&&!t&&nt.x!=null?{x:nt.x,z:nt.z,start:P}:null,nt.slot=ut,nt.mate=gt,nt.cols=G,nt.rows=K,nt.since=P);let ee=nt.trip&&Qh(nt.trip.x,nt.trip.z,et,vt,P-nt.trip.start);ee?.done&&(nt.trip=null);let ne=gt&&C.get(gt),oe=nt.trip||ne?.trip;oe&&(nt.since=P);let D=Kh(P-Math.max(nt.since,ne?.since||0),rt.id,gt,qt,j,q,E.reduced||t||oe),Me=nt.trip?ee.x:et+D.x,Kt=nt.trip?ee.z:vt+D.z;if(Al(nt,Me,Kt,P*1e3,ht,t,E.reduced,nt.trip?null:D),nt.root.position.set(Me,t?.33:.048,Kt),nt.root.scale.setScalar(ht),nt.bed.position.set(Me,0,Kt),nt.bed.scale.set(q,1,q),Nh(nt,Pt,t,!1,!1,!1,E.reduced,D),t){if(!E.reduced){let lt=Math.max(0,re(Pt*.71))**36;nt.ears[0].rotation.z+=.19*lt*zt(Pt*9),nt.head.position.y+=.018*zt(Pt*1.8),nt.curl.rotation.y=.035*lt}}else{nt.head.position.x+=qt*(.131*D.lean+.024*D.rub),nt.head.position.y+=.052*D.rub-.06*D.lean,nt.head.rotation.z+=qt*(.14*D.lean+.093*D.rub),nt.head.rotation.x+=.1*D.lean+.053*D.rub,nt.body.rotation.z=-qt*.036*D.lean+.064*D.paw,nt.ears[qt>0?0:1].rotation.z+=qt*D.ear*.27;let lt=-qt*nt.side;nt.tail.scale.x=lt,nt.tail.position.x*=lt,nt.tail.rotation.y=lt*nt.tail.rotation.y-qt*(1-nt.walk)*(j<2.5?.96:.44),nt.tail.rotation.z*=lt,nt.tail.rotation.x+=.13*D.lean*zt(P*2.5+rt.id),nt.head.rotation.x+=.38*D.sniff,nt.head.position.y-=.12*D.sniff,nt.head.position.z+=.14*D.sniff}nt.hearts.visible=qt===1&&D.heart>0&&D.heart<1,nt.hearts.visible&&nt.hearts.children.forEach((lt,Te)=>{let Vt=Math.min(1,Math.max(0,D.heart*1.6-Te*.3));lt.position.set(.96+(Te-1)*.37+.11*zt(5*Vt+Te),1.99+Vt*.88,.06),lt.scale.setScalar(zt(xe*Vt)*.85),lt.rotation.set(-ct,0,.18*zt(6*Vt+Te))});let de=$("roseCat"+rt.id);de&&(A.set(nt.trip?Me:et*.75+Me*.25,.06,Kt+.44*ht).project(o),de.style.maxWidth=Math.max(28,j*z/(2*k)*.77)+"px",de.style.left=(A.x+1)*50+"%",de.style.top=(1-A.y)*50+"%")}),Be.render(r,o)}return{world:r,draw:x,stamp:n}}function Tv(i,t,e,n,r,o){let a=i.clientWidth,l=i.clientHeight;if(!a||!l)return;let c=document.querySelector(".gardenTop"),h=document.querySelector(".gardenDock"),f=c.offsetTop+c.offsetHeight+6,d=l-h.offsetTop+20,u=su(a,l,t.length,f,d),m=u.compact,p=[n,m,r.owned].join("/");(!Ti||p!==Ti.stamp)&&(Ti&&Ji(Ti.world),Ti=bv(r,n,m,p)),Mn.parentElement!==i&&i.replaceChildren(Mn),(a!==pn||l!==sn)&&(pn=a,sn=l,Uh()),Ti.draw(t,e,r,o,pn,sn,u)}function wv(){Ti&&Ji(Ti.world),Ti=null,$("view").replaceChildren(Mn),pn=sn=0}var lo=new Map,Cl;function Av(i,t,e,n){let o=JSON.stringify([e,n,t&&field(t.g,t.sex),t?.special,t?.wear,t?.id%2]),a=lo.get(o);if(!a){let l=new ss,c=new yi(-1.68,1.68,1.68,-1.68,.1,45);l.add(Pl.clone(),Nl.clone());let h=En.clone();h.castShadow=!1,l.add(h);let f=$t(l),d=.78,u=.34;if(t){let g=Dh(t);f.add(g.root),g.meal.visible=g.hearts.visible=g.ring.visible=!1,Al(g,0,0,0,1,!1,!0),Nh(g,0,!1,!1,!1,!1,!0,{gaze:0}),g.head.rotation.set(-.05,0,0),d=1.27,u=.19}else if(e==="plant")ar(f,0,0,0,1.48),d=1.22;else if(e==="rug")Pd(f,0,0,1.56,1.18,"#f39c38"),d=0,u=.96;else if(e==="cozy")mt(f,Fe,0,.4,0,1.5,.51,1.04),mt(f,he,0,.78,0,1.38,.19,.95),d=.5,u=.57;else if(e==="ball"){mt(f,Fe,0,1,0,1);for(let g=0;g<10;g++)be(f,new tn(1,.038,7,48),g%3?Fe:he,0,1,0).rotation.set(g*.24,.6*g,0);d=1}else if(e==="tray"||e==="kit"){Et(f,Xe,0,.13,0,2.85,.22,1.65,.1);let g=$t(f,0,.24,0);yh(g,-.48,0,0,Fe),yh(g,.48,0,0,Je),g.scale.setScalar(1.48),d=.44,u=.57}else if(e==="bench"){Et(f,Xe,0,.8,0,2.9,.28,1.25,.1);for(let g of[-1,1])Et(f,we,g*1.07,.35,0,.21,.7,.85,.06);d=.54}else if(e==="brush"){Et(f,Xe,0,.62,0,2.65,.28,.46,.12),Et(f,Je,-.47,.65,0,1.76,.36,1.04,.16);for(let g=0;g<6;g++)for(let _=0;_<4;_++)Nt(f,he,-1.12+g*.26,1.04,-.35+_*.23,.068,.43);u=.56}else if(e==="basket"){Nt(f,Xe,0,.53,0,1.27,1,1);for(let g=0;g<5;g++)be(f,new tn(1.05+g*.055,.07,8,48),Ae,0,.18+g*.21,0).rotation.x=xe/2;mt(f,Fe,0,1.04,0,1.16,.22,1.16),be(f,new tn(1.21,.087,8,48,xe),we,0,.91,0),d=1.06}else{let g=$t(f);Mh(g,0,0,0,e==="coffee2"?Je:Fe),g.scale.setScalar(3.55),Nt(f,he,0,.04,0,1.17,.085)}f.rotation.y=n,c.position.set(0,d+10*zt(u),10*re(u)),c.lookAt(0,d,0),Cl??=new hn(288,288,{samples:4}),Cl.texture.colorSpace=Ze;let m=Be.getRenderTarget(),p=Be.getClearColor(new se),v=Be.getClearAlpha();try{Be.setRenderTarget(Cl),Be.setClearColor(0,0),Be.render(l,c);let g=new Uint8Array(288*288*4);Be.readRenderTargetPixels(Cl,0,0,288,288,g),a=new ImageData(new Uint8ClampedArray(g.buffer),288,288),lo.size>=32&&lo.delete(lo.keys().next().value),lo.set(o,a)}finally{Be.setRenderTarget(m),Be.setClearColor(p,v),Ji(f)}}i.width=i.height=288,i.getContext("2d").putImageData(a,0,0)}});Ev();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
