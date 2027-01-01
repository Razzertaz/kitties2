(()=>{var Ei=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var Yd=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function tu(i,t,e){let n=Array(i.length).fill(null),r=new Map,o=h=>e.get(h.id)?.slot,a=(h,f)=>o(h)==null?0:Math.abs(o(h)-f),l=({a:h,b:f})=>o(h)!=null&&o(f)!=null&&Math.floor(o(h)/2)===Math.floor(o(f)/2);for(let{a:h,b:f}of[...t].sort((u,d)=>Number(l(d))-Number(l(u)))){let u=1/0,d,p,m;for(let v=0;v<n.length-1;v+=2)if(!n[v])for(let[g,_]of[[h,f],[f,h]]){let y=a(g,v)+a(_,v+1);y<u&&(u=y,d=v,p=g,m=_)}n[d]=p,n[d+1]=m,r.set(p.id,m.id),r.set(m.id,p.id)}let c=i.filter(h=>!r.has(h.id));for(let h of c)n[o(h)]===null&&(n[o(h)]=h);for(let h of c)n.includes(h)||(n[n.indexOf(null)]=h);return{seats:n,mates:r}}function eu(i,t,e,n,r,o,a){let l={x:0,z:0,yaw:0,gaze:0,lean:0,rub:0,blink:0,ear:0,heart:0,step:0,paw:0,sniff:0};if(a)return l;if(!e){let _=(i+t*3.71)%12,y=on(_,1,2.1,3.2,4.2),A=on(_,.08,1.51,3.8,5.49),M=on(_,.08,.51,1.02,1.5)+on(_,3.8,4.32,4.95,5.49);return{...l,x:.18*n*o*A,z:.46*o*A,step:M*.38,sniff:y,yaw:.22*wo(t*3.8)+n*.36*A,gaze:.34*wo(.84*i+t),blink:on(_,6,6.25,6.53,6.83),ear:on(_,8,8.2,8.33,8.65),paw:on(_,8.2,8.57,8.77,9.43)}}let c=Math.min(t,e)*.91+Math.max(t,e)*.41,h=(i+c%1.35)%(12.8+c%3),f=on(h,1.35,3.35,8.4,10.7),u=on(h,.38,1.43,7.8,8.47),d=on(h,3.31,4.16,7.14,8.1),p=d*wo((h-4.1)*3.2+n*.52),m=on(h,1.28,1.83,2.7,3.35),v=on(h,8.34,8.99,10.04,10.75),g=Math.max(0,r*.5-.98*o);return{x:n*g*f,z:o*(.29*m+.42*v+n*.07*f),yaw:n*(.56*u+.52*m-.83*v-.18*d),gaze:n*(.35*on(h,.05,.74,7.6,8.34)+.07*p),step:Math.min(1,g/o+.1)*(.68*m+.8*v),lean:d,rub:p,blink:on(h,3.7,4.16,6.85,7.6),ear:on(h,2.78,2.97,3.06,3.39),heart:Ao((h-4.2)/2.95),paw:0,sniff:0}}function nu(i,t,e,n,r){let o=e-i,a=n-t,l=Math.hypot(o,a),c=l<.001?1:Ao(r/Math.max(.7,l/2.5)),h=jh(c),f=wo(Zd*h)*Math.min(.98,l*.34)/Math.max(l,.001);return{x:i+o*h-a*f,z:t+a*h+o*f,done:c>=1}}var Ao,jh,Qh,on,wo,Zd,iu=Ei(()=>{Ao=i=>Math.max(0,Math.min(1,i)),jh=i=>Ao(i)**2*(3-2*Ao(i)),Qh=(i,t,e)=>jh((i-t)/(e-t)),on=(i,t,e,n,r)=>Qh(i,t,e)*(1-Qh(i,n,r)),{sin:wo,PI:Zd}=Math});function su(i,t,{base:e,tip:n,patch:r,pattern:o,mark:a,white:l,ivory:c,special:h}){if(h)return Jd(i,h,t);let f=e!==n;function u(p,m,v,g,_,y=0){i.fillStyle=p,i.beginPath(),i.ellipse(m,v,g,_,y,0,Math.PI*2),i.fill()}function d(p,m,...v){i.strokeStyle=p,i.lineWidth=m,i.lineCap="round",i.beginPath(),i.moveTo(v[0],v[1]);for(let g=2;g<v.length;g+=6)i.bezierCurveTo(...v.slice(g,g+6));i.stroke()}if(i.fillStyle=t==="tail"?n:e,i.fillRect(0,0,512,512),t==="tail"){r&&(u(r,155,250,73,340,.11),u(r,468,237,85,340,-.09));let p=o===1?[158,319]:[112,235,359];if(o>=0)for(let m of p)if(o===2)for(let v=0;v<4;v++)u(a,m+12*(v%2),64+v*128,22,44);else d(a,o===0?36:55,m,-50,m+32,135,m-28,348,m,562);return}if(t==="head"){if(f){let m=i.createRadialGradient(256,279,64,256,279,146);m.addColorStop(0,n),m.addColorStop(1,e),i.save(),i.translate(256,279),i.scale(.85,1.04),i.translate(-256,-279),i.fillStyle=m,i.fillRect(70,80,370,400),i.restore()}r&&(u(r,219,f?209:142,34,f?42:81,-.44),u(r,f?312:358,308,f?21:53,52,.35),f||u(r,95,199,62,88,.31));for(let m of[-1,1]){let v=256+m*(f?63:86);if(o===0)for(let g of[265,301])u(a,v,g,26,8,-m*.25);else if(o===1)d(a,14,v-m*13,256,v+m*45,285,v-m*16,330,v-m*3,290);else if(o===2)for(let g=0;g<3;g++)u(a,v+m*(g%2*14-9),241+g*30,7,10);if(!f&&o>=0)for(let g=0;g<3;g++)u(a,256+m*(169+g*25),135+21*g,10,o===2?18:72,m*.19)}let p=f?174:97;if(o===0)for(let m=-1;m<=1;m++)u(a,256+22*m,p,8,f?35:108,-m*.09);else if(o===1)for(let m of[-1,1])d(a,13,256+m*8,p,256+m*6,229,256+m*47,201,256+m*32,171);else if(o===2){for(let m=-2;m<=2;m++)u(a,256+21*m,184-19*(m%2)**2,7,10);if(!f)for(let m=-2;m<=2;m++)u(a,256+31*m,119+18*(m%2)**2,10,15)}l===2&&(u(c,256,318,17,109),u(c,256,387,61,60));return}if(!f){if(t==="haunch"){for(let p of[128,384])if(r&&u(r,p+26,205,58,79,.24),o===0)for(let m of[190,271])u(a,p,m,57,15,.22);else if(o===1)d(a,26,p-49,230,p-12,119,p+72,231,p+11,288);else if(o===2)for(let[m,v]of[[-21,184],[24,234],[-16,281]])u(a,p+m,v,14,22);return}r&&(u(r,187,154,77,91,-.44),u(r,124,232,42,63,.28),u(r,308,308,73,108,.56),u(r,386,256,41,57,-.38),u(r,358,101,43,51));for(let p of[-1,1]){if(i.save(),i.translate(256,0),i.scale(p,1),o===0)for(let m=0;m<5;m++){let v=98+68*m,g=106+26*(m%2);i.beginPath(),i.moveTo(-2,v-13),i.bezierCurveTo(41,v-18,76,v+27,g,v-8),i.bezierCurveTo(g-14,v+32,56,v+14,-2,v+13),i.fillStyle=a,i.fill()}else if(o===1)d(a,23,19,75,15,155,55,147,94,121,176,68,186,289,109,282,42,275,73,164,119,189,145,204,120,245,104,224),d(a,21,30,188,12,368,115,286,141,369),d(a,18,16,292,11,367,50,403,94,403);else if(o===2)for(let m=0;m<5;m++)for(let v=0;v<3;v++){let g=24+v*51+14*(m%2);u(a,g,98+m*68+12*Math.sin(v*4+m),14+3*(v%2),19+4*(m%2),v*.24)}i.restore()}if((o===0||o===1)&&u(a,256,237,11,195),l===2)for(let p of[0,512])u(c,p,384,100,107)}}function Jd(i,t,e){let[n,r,o]=Xl[t],a=i.createLinearGradient(90,0,422,512),l=t==="rainbow"?["#ff3162","#ff9236","#ffe637","#49d880","#3acaff","#7256fe","#e055cd"]:[r,n,o,n,r];l.forEach((u,d)=>a.addColorStop(d/(l.length-1),u)),i.fillStyle=a,i.fillRect(0,0,512,512);let c=e.charCodeAt(0)*997,h=()=>(c=c*16807%2147483647)/2147483647,f=(u,d,p,m)=>{i.fillStyle=m,i.beginPath(),i.arc(u,d,p,0,2*Math.PI),i.fill()};if(t==="cosmic"||t==="stardust"){i.fillStyle=r,i.fillRect(0,0,512,512);for(let u=0;u<16;u++){let d=h()*512,p=240+106*Math.sin(d/90)+h()*80,m=i.createRadialGradient(d,p,0,d,p,135);m.addColorStop(0,[n,o,"#f459e8"][u%3]+"88"),m.addColorStop(1,n+"00"),f(d,p,135,m)}for(let u=0;u<320;u++)f(h()*512,h()*512,.6+h()*2,"#fffada")}if(t==="aurora"||t==="ember")for(let u=0;u<24;u++){let d=u*23;i.fillStyle=u%2?o+"ad":r+"70",i.beginPath(),i.moveTo(d,512),i.bezierCurveTo(d-100,300,d+130,230,d+18,h()*240),i.bezierCurveTo(d+200,250,d-50,350,d+46,512),i.fill()}if(t==="prism")for(let u=0;u<512;u+=64)for(let d=0;d<512;d+=64)i.fillStyle=[o,r,"#ffec89","#99edff","#c280ff"][Math.floor(h()*5)]+"c0",i.beginPath(),i.moveTo(d,u),i.lineTo(d+64,u+64),i.lineTo(d,u+64),i.fill();for(let u=0;u<36;u++){let d=h()*512,p=h()*512,m=6+h()*13;if(!(e==="head"&&Math.abs(d-256)<90&&p>195&&p<365)){if(i.save(),i.translate(d,p),t==="sakura"){for(let v=0;v<5;v++)i.rotate(Math.PI*2/5),f(m,0,m*.68,"#fff3ee");f(0,0,m*.44,"#ffa326")}else if(t==="frost"){i.lineWidth=3,i.strokeStyle=o;for(let v=0;v<6;v++)i.rotate(Math.PI/3),i.beginPath(),i.moveTo(0,0),i.lineTo(0,m),i.moveTo(-m*.3,m*.72),i.lineTo(0,m*.5),i.lineTo(m*.3,m*.72),i.stroke()}else if(t==="moonlight")f(0,0,m,o),f(m*.4,-m*.25,m*.9,n);else{i.fillStyle=u%2?"#ffffff":o,i.beginPath();for(let v=0;v<4;v++)i.rotate(Math.PI/2),i.lineTo(0,m),i.lineTo(-m*.2,m*.2);i.fill()}i.restore()}}}var Xl,ru=Ei(()=>{Xl={rainbow:["#fa527d","#8e5cee","#fff797"],golden:["#ffce42","#bd6815","#fff8be"],cosmic:["#432581","#211651","#8bf5ff"],aurora:["#288fa5","#204276","#73ffcb"],frost:["#a4eaff","#548ad9","#eeffff"],sakura:["#ffb3cb","#cf5286","#fff4dc"],ember:["#ed4b23","#812044","#ffe663"],moonlight:["#566cae","#233277","#fff5c3"],prism:["#967afa","#e052ab","#91ffff"],stardust:["#6651ab","#272557","#ffe9a4"]}});function lu(i,t,e,n=!1){let r=i/t,a=.43+ou((1.26-r)/.84,0,1)*.24,l=Math.sin(a),c=Math.cos(a),h=-5.85*l,f=5.96,d=Math.max(8.57,r*5.15,r*(f-h)*.5/(1-Math.min(.31,e/t)))/r,p=Math.max(0,2*d*(1-e/t)-(f-h)),m=ou((p-2)*.65/l,0,24),v=h-m*l,g=Math.min((f+v)*.5,d+v-2*d*Math.min(.31,e/t)),_=n?Math.min(d,Math.max(6.6,3.55/r)):d;return{right:_*r,half:_,pitch:a,depth:m,center:g/c,range:Math.max(0,8.57-_*r)}}function cu(i,t,e,n,r){let o=Math.max(t*.42,t-n-r),a=i/o,l=a<.79,c=l||e<=2?2:e<=4||a<1.38?4:6,h=Math.max(1,Math.ceil(e/c)),f=l?2.16:c===6?2.34:3.26,u=l?2.26:3.58,d=l?h>4?.71:.88:c===6?.87:1,p=l?.76:.62,m=(h-1)*u,v=l?-.15:h===3?1.15:1,g=-(v+m*.5+.5)*Math.sin(p)-.38,_=Math.max(4.65,2.52*d*Math.cos(p)-(v-m*.5)*Math.sin(p)),y=Math.min(i/(l?7.2:16.5),o/(_-g));return{cols:c,rows:h,scale:d,stride:u,spacing:f,origin:v,compact:l,angle:p,half:t/(2*y),right:i/(2*y),center:(_+g)*.5+(n-r)/(2*y)}}var ou,ql,au,hu=Ei(()=>{ou=(i,t,e)=>Math.max(t,Math.min(e,i)),ql=(i,t)=>(i-76)*.109+1.48+Math.max(0,i-49)*t/66,au=(i,t)=>49+(i-ql(49,t))/(.109+t/66)});function $d(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Qd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cf(){let i=Er("canvas");return i.style.display="block",i}function rh(...i){let t="THREE."+i.shift();Us?Us("log",t,...i):console.log(t,...i)}function If(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Gt(...i){i=If(i);let t="THREE."+i.shift();if(Us)Us("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function kt(...i){i=If(i);let t="THREE."+i.shift();if(Us)Us("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Qn(...i){let t=i.join(" ");t in uu||(uu[t]=!0,Gt(...i))}function Pf(i,t,e){return new Promise(function(n,r){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function nr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function jd(i,t){return(i%t+t)%t}function Zl(i,t,e){return(1-e)*i+e*t}function Al(i){return Math.pow(2,Math.floor(Math.log2(i)))}function oh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=oh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ep(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=oh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function np(){let i={enabled:!0,workingColorSpace:wr,spaces:{},convert:function(r,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===ye&&(r.r=pi(r.r),r.g=pi(r.g),r.b=pi(r.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ye&&(r.r=Ps(r.r),r.g=Ps(r.g),r.b=Ps(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===bi?Ar:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[wr]:{primaries:t,whitePoint:n,transfer:Ar,toXYZ:du,fromXYZ:pu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:du,fromXYZ:pu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),i}function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Kl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ga.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Gt("Texture: Unable to serialize Texture."),{})}function nc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function hc(i,t,e,n,r){for(let o=0,a=i.length-3;o<=a;o+=3){ts.fromArray(i,o);let l=r.x*Math.abs(ts.x)+r.y*Math.abs(ts.y)+r.z*Math.abs(ts.z),c=t.dot(ts),h=e.dot(ts),f=n.dot(ts);if(Math.max(-Math.max(c,h,f),Math.min(c,h,f))>l)return!1}return!0}function vp(i,t,e,n,r,o,a,l){let c;if(t.side===fn?c=n.intersectTriangle(a,o,r,!0,l):c=n.intersectTriangle(r,o,a,t.side===ki,l),c===null)return null;Xo.copy(l),Xo.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Xo);return h<e.near||h>e.far?null:{distance:h,point:Xo.clone(),object:i}}function qo(i,t,e,n,r,o,a,l,c,h){i.getVertexAttribute("position",l,Bo),i.getVertexAttribute("position",c,zo),i.getVertexAttribute("position",h,ko);let f=vp(i,t,e,n,Bo,zo,ko,Ru);if(f){let u=new O;Cr.getBarycoord(Ru,Bo,zo,ko,u),r&&(i.getVertexAttribute("uv",l,Go),i.getVertexAttribute("uv",c,Vo),i.getVertexAttribute("uv",h,Ho),f.uv=new It().addScaledVector(Go,u.x).addScaledVector(Vo,u.y).addScaledVector(Ho,u.z)),o&&(i.getVertexAttribute("uv1",l,Go),i.getVertexAttribute("uv1",c,Vo),i.getVertexAttribute("uv1",h,Ho),f.uv1=new It().addScaledVector(Go,u.x).addScaledVector(Vo,u.y).addScaledVector(Ho,u.z)),a&&(i.getVertexAttribute("normal",l,wu),i.getVertexAttribute("normal",c,Au),i.getVertexAttribute("normal",h,Eu),f.normal=new O().addScaledVector(wu,u.x).addScaledVector(Au,u.y).addScaledVector(Eu,u.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let d={a:l,b:c,c:h,normal:new O,materialIndex:0};Cr.getNormal(Bo,zo,ko,d.normal),f.face=d,f.barycoord=u}return f}function $o(i,t,e,n,r,o,a){let l=i.geometry.attributes.position;if(ya.fromBufferAttribute(l,r),Ma.fromBufferAttribute(l,o),e.distanceSqToSegment(ya,Ma,gc,Du)>n)return;gc.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(gc);if(!(h<t.near||h>t.far))return{distance:h,point:Du.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}function ah(){let i=0,t=0,e=0,n=0;function r(o,a,l,c){i=o,t=l,e=-3*o+3*a-2*l-c,n=2*o-2*a+l+c}return{initCatmullRom:function(o,a,l,c,h){r(a,l,h*(l-o),h*(c-a))},initNonuniformCatmullRom:function(o,a,l,c,h,f,u){let d=(a-o)/h-(l-o)/(h+f)+(l-a)/f,p=(l-a)/f-(c-a)/(f+u)+(c-l)/u;d*=f,p*=f,r(a,l,d,p)},calc:function(o){let a=o*o,l=a*o;return i+t*o+e*a+n*l}}}function Fu(i,t,e,n,r){let o=(n-t)*.5,a=(r-e)*.5,l=i*i,c=i*l;return(2*e-2*n+o+a)*c+(-3*e+3*n-2*o-a)*l+o*i+e}function Sp(i,t){let e=1-i;return e*e*t}function bp(i,t){return 2*(1-i)*i*t}function Tp(i,t){return i*i*t}function Sr(i,t,e,n){return Sp(i,t)+bp(i,e)+Tp(i,n)}function wp(i,t){let e=1-i;return e*e*e*t}function Ap(i,t){let e=1-i;return 3*e*e*i*t}function Ep(i,t){return 3*(1-i)*i*i*t}function Rp(i,t){return i*i*i*t}function br(i,t,e,n,r){return wp(i,t)+Ap(i,e)+Ep(i,n)+Rp(i,r)}function Cp(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,o=Nf(i,0,r,e,!0),a=[];if(!o||o.next===o.prev)return a;let l,c,h;if(n&&(o=Np(i,t,o,e)),i.length>80*e){l=i[0],c=i[1];let f=l,u=c;for(let d=e;d<r;d+=e){let p=i[d],m=i[d+1];p<l&&(l=p),m<c&&(c=m),p>f&&(f=p),m>u&&(u=m)}h=Math.max(f-l,u-c),h=h!==0?32767/h:0}return Hr(o,a,e,l,c,h,0),a}function Nf(i,t,e,n,r){let o;if(r===Xp(i,t,e,n)>0)for(let a=t;a<e;a+=n)o=Ou(a/n|0,i[a],i[a+1],o);else for(let a=e-n;a>=t;a-=n)o=Ou(a/n|0,i[a],i[a+1],o);return o&&Ys(o,o.next)&&(Xr(o),o=o.next),o}function is(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ys(e,e.next)||Fe(e.prev,e,e.next)===0)){if(Xr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Hr(i,t,e,n,r,o,a){if(!i)return;!a&&o&&zp(i,n,r,o);let l=i;for(;i.prev!==i.next;){let c=i.prev,h=i.next;if(o?Pp(i,n,r,o):Ip(i)){t.push(c.i,i.i,h.i),Xr(i),i=h.next,l=h.next;continue}if(i=h,i===l){a?a===1?(i=Lp(is(i),t),Hr(i,t,e,n,r,o,2)):a===2&&Dp(i,t,e,n,r,o):Hr(is(i),t,e,n,r,o,1);break}}}function Ip(i){let t=i.prev,e=i,n=i.next;if(Fe(t,e,n)>=0)return!1;let r=t.x,o=e.x,a=n.x,l=t.y,c=e.y,h=n.y,f=Math.min(r,o,a),u=Math.min(l,c,h),d=Math.max(r,o,a),p=Math.max(l,c,h),m=n.next;for(;m!==t;){if(m.x>=f&&m.x<=d&&m.y>=u&&m.y<=p&&Mr(r,l,o,c,a,h,m.x,m.y)&&Fe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Pp(i,t,e,n){let r=i.prev,o=i,a=i.next;if(Fe(r,o,a)>=0)return!1;let l=r.x,c=o.x,h=a.x,f=r.y,u=o.y,d=a.y,p=Math.min(l,c,h),m=Math.min(f,u,d),v=Math.max(l,c,h),g=Math.max(f,u,d),_=Ac(p,m,t,e,n),y=Ac(v,g,t,e,n),A=i.prevZ,M=i.nextZ;for(;A&&A.z>=_&&M&&M.z<=y;){if(A.x>=p&&A.x<=v&&A.y>=m&&A.y<=g&&A!==r&&A!==a&&Mr(l,f,c,u,h,d,A.x,A.y)&&Fe(A.prev,A,A.next)>=0||(A=A.prevZ,M.x>=p&&M.x<=v&&M.y>=m&&M.y<=g&&M!==r&&M!==a&&Mr(l,f,c,u,h,d,M.x,M.y)&&Fe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;A&&A.z>=_;){if(A.x>=p&&A.x<=v&&A.y>=m&&A.y<=g&&A!==r&&A!==a&&Mr(l,f,c,u,h,d,A.x,A.y)&&Fe(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;M&&M.z<=y;){if(M.x>=p&&M.x<=v&&M.y>=m&&M.y<=g&&M!==r&&M!==a&&Mr(l,f,c,u,h,d,M.x,M.y)&&Fe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Lp(i,t){let e=i;do{let n=e.prev,r=e.next.next;!Ys(n,r)&&Ff(n,e,e.next,r)&&Wr(n,r)&&Wr(r,n)&&(t.push(n.i,e.i,r.i),Xr(e),Xr(e.next),e=i=r),e=e.next}while(e!==i);return is(e)}function Dp(i,t,e,n,r,o){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&Vp(a,l)){let c=Of(a,l);a=is(a,a.next),c=is(c,c.next),Hr(a,t,e,n,r,o,0),Hr(c,t,e,n,r,o,0);return}l=l.next}a=a.next}while(a!==i)}function Np(i,t,e,n){let r=[];for(let o=0,a=t.length;o<a;o++){let l=t[o]*n,c=o<a-1?t[o+1]*n:i.length,h=Nf(i,l,c,n,!1);h===h.next&&(h.steiner=!0),r.push(Gp(h))}r.sort(Up);for(let o=0;o<r.length;o++)e=Fp(r[o],e);return e}function Up(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function Fp(i,t){let e=Op(i,t);if(!e)return t;let n=Of(e,i);return is(n,n.next),is(e,e.next)}function Op(i,t){let e=t,n=i.x,r=i.y,o=-1/0,a;if(Ys(i,e))return e;do{if(Ys(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let u=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>o&&(o=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let l=a,c=a.x,h=a.y,f=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Uf(r<h?n:o,r,c,h,r<h?o:n,r,e.x,e.y)){let u=Math.abs(r-e.y)/(n-e.x);Wr(e,i)&&(u<f||u===f&&(e.x>a.x||e.x===a.x&&Bp(a,e)))&&(a=e,f=u)}e=e.next}while(e!==l);return a}function Bp(i,t){return Fe(i.prev,i,t.prev)<0&&Fe(t.next,i,i.next)<0}function zp(i,t,e,n){let r=i;do r.z===0&&(r.z=Ac(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,kp(r)}function kp(i){let t,e=1;do{let n=i,r;i=null;let o=null;for(t=0;n;){t++;let a=n,l=0;for(let h=0;h<e&&(l++,a=a.nextZ,!!a);h++);let c=e;for(;l>0||c>0&&a;)l!==0&&(c===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,l--):(r=a,a=a.nextZ,c--),o?o.nextZ=r:i=r,r.prevZ=o,o=r;n=a}o.nextZ=null,e*=2}while(t>1);return i}function Ac(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Gp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Uf(i,t,e,n,r,o,a,l){return(r-a)*(t-l)>=(i-a)*(o-l)&&(i-a)*(n-l)>=(e-a)*(t-l)&&(e-a)*(o-l)>=(r-a)*(n-l)}function Mr(i,t,e,n,r,o,a,l){return!(i===a&&t===l)&&Uf(i,t,e,n,r,o,a,l)}function Vp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Hp(i,t)&&(Wr(i,t)&&Wr(t,i)&&Wp(i,t)&&(Fe(i.prev,i,t.prev)||Fe(i,t.prev,t))||Ys(i,t)&&Fe(i.prev,i,i.next)>0&&Fe(t.prev,t,t.next)>0)}function Fe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ys(i,t){return i.x===t.x&&i.y===t.y}function Ff(i,t,e,n){let r=Qo(Fe(i,t,e)),o=Qo(Fe(i,t,n)),a=Qo(Fe(e,n,i)),l=Qo(Fe(e,n,t));return!!(r!==o&&a!==l||r===0&&Ko(i,e,t)||o===0&&Ko(i,n,t)||a===0&&Ko(e,i,n)||l===0&&Ko(e,t,n))}function Ko(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Qo(i){return i>0?1:i<0?-1:0}function Hp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ff(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Wr(i,t){return Fe(i.prev,i,i.next)<0?Fe(i,t,i.next)>=0&&Fe(i,i.prev,t)>=0:Fe(i,t,i.prev)<0||Fe(i,i.next,t)<0}function Wp(i,t){let e=i,n=!1,r=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&r<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Of(i,t){let e=Ec(i.i,i.x,i.y),n=Ec(t.i,t.x,t.y),r=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function Ou(i,t,e,n){let r=Ec(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Xr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ec(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xp(i,t,e,n){let r=0;for(let o=t,a=e-n;o<e;o+=n)r+=(i[a]-i[o])*(i[o+1]+i[a+1]),a=o;return r}function Bu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function zu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function qp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let r=i[e];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t}function us(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];if(ku(r))r.isRenderTargetTexture?(Gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(ku(r[0])){let o=[];for(let a=0,l=r.length;a<l;a++)o[a]=r[a].clone();t[e][n]=o}else t[e][n]=r.slice();else t[e][n]=r}}return t}function nn(i){let t={};for(let e=0;e<i.length;e++){let n=us(i[e]);for(let r in n)t[r]=n[r]}return t}function ku(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Yp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function lh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}function Rs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function jo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function zf(i,t,e,n,r){let o=1-i;return o*o*o*t+3*o*o*i*e+3*o*i*i*n+i*i*i*r}function $p(i,t,e,n,r){let o=1-i;return 3*o*o*(e-t)+6*o*i*(n-e)+3*i*i*(r-n)}function Kp(i,t,e,n,r){let o=(i-t)/(r-t);for(let a=0;a<8;a++){let l=zf(o,t,e,n,r)-i;if(Math.abs(l)<1e-10)break;let c=$p(o,t,e,n,r);if(Math.abs(c)<1e-10)break;o=Math.max(0,Math.min(1,o-l/c))}return o}function Gu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Vu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function Zu(i,t){return i.distance-t.distance}function Lc(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){let o=i.children;for(let a=0,l=o.length;a<l;a++)Lc(o[a],t,e,!0)}}function uh(i,t,e,n){let r=om(n);switch(e){case jc:return i*t;case Xa:return i*t/r.components*r.byteLength;case qa:return i*t/r.components*r.byteLength;case Vi:return i*t*2/r.components*r.byteLength;case Ya:return i*t*2/r.components*r.byteLength;case th:return i*t*3/r.components*r.byteLength;case qn:return i*t*4/r.components*r.byteLength;case Za:return i*t*4/r.components*r.byteLength;case to:case eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case no:case io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $a:case Qa:return Math.max(i,16)*Math.max(t,8)/4;case Ja:case Ka:return Math.max(i,8)*Math.max(t,8)/2;case ja:case tl:case nl:case il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case el:case so:case sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ol:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case al:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ll:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case cl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case hl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case fl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case dl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ml:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case _l:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case xl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case vl:case yl:case Ml:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Sl:case bl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ro:case Tl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function om(i){switch(i){case _n:case Jc:return{byteLength:1,components:1};case er:case $c:case Xn:return{byteLength:2,components:1};case Ha:case Wa:return{byteLength:2,components:4};case Wn:case Va:case dn:return{byteLength:4,components:1};case Kc:case Qc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Ju,Nc,$u,os,Ku,js,ki,fn,En,as,tr,Kr,Uc,Fc,Qu,ls,ju,tf,ef,nf,sf,rf,of,af,Oc,Bc,lf,cf,hf,uf,ff,df,pf,mf,gf,ra,oa,aa,Ds,la,ca,ha,ua,zc,_f,xf,si,kc,Gc,Vc,Hc,Wc,Xc,qc,Yc,Si,Gi,Qr,jr,fa,Kn,da,Oe,Ga,Zc,an,vf,cs,_n,Jc,$c,er,Va,Wn,dn,Xn,Ha,Wa,hs,Kc,Qc,jc,th,qn,jn,ri,Xa,qa,Vi,Ya,Za,to,eo,no,io,Ja,$a,Ka,Qa,ja,tl,el,nl,il,so,sl,rl,ol,al,ll,cl,hl,ul,fl,dl,pl,ml,gl,_l,xl,vl,yl,Ml,Sl,bl,ro,Tl,Tr,pa,ia,Mc,Sc,bc,Tc,yf,wl,Mf,bi,Je,wr,Ar,ye,sa,Sf,bf,Tf,wf,eh,Af,Ef,nh,ih,Rf,sh,Pn,Ns,Kd,uu,Us,Lf,ti,je,Yl,ma,It,ei,O,Jl,fu,Xt,$l,du,pu,le,_s,ga,ip,Fs,sp,Ql,ln,Re,_a,cn,Rr,xa,me,xs,zn,rp,op,Ri,Eo,Sn,mu,gu,mi,Os,ap,_u,vs,li,Ro,pr,lp,cp,xu,vu,yu,Mu,hp,ys,jl,tc,ec,hn,di,up,Bs,Df,kn,Qi,Ht,tn,gi,Gn,ci,ic,hi,Ms,Ss,Su,sc,rc,oc,ac,lc,cc,Cr,ni,ui,Vn,Co,bs,Ts,ws,Ci,Ii,ji,mr,Io,Po,ts,fp,He,Lo,dp,en,zs,ks,he,pp,gr,uc,_i,mp,In,fc,As,bn,_r,Jn,Do,No,We,dc,gp,_p,Tn,xp,xi,fi,pc,Uo,Fo,Gs,Li,bu,es,Oo,Tu,Bo,zo,ko,wu,Au,Eu,Go,Vo,Ho,mc,Wo,Ru,Xo,gn,Ir,Vs,Es,Cu,Yo,Iu,yp,xr,vr,Pr,ns,Mp,Zo,Di,Pu,va,Hs,ya,Ma,Lu,yr,Jo,gc,Du,Lr,Dr,Ws,vi,Nr,Ur,ii,Fr,Sa,wn,Xs,ba,Nu,Uu,_c,xc,vc,qs,Or,Ta,Br,wa,zr,kr,Gr,wc,Aa,Vr,yi,Rc,Ls,Zs,Ni,Js,Ui,Fi,un,qr,Bf,Zp,Jp,Ln,Ea,ss,Ra,Ca,Oi,Ia,Pa,La,Da,An,Bi,Na,Ua,Fa,Yr,zi,Oa,Ba,kf,za,$s,rs,yc,Hu,Wu,Zr,ta,ea,$n,Jr,Pi,Xu,qu,mn,Cc,Ks,Hn,Ic,Mi,Cs,Is,Qs,ka,ch,Qp,hh,jp,tm,em,nm,im,sm,rm,na,Pc,Le,Cv,Yu,$r,Dc,fh=Ei(()=>{Ju=0,Nc=1,$u=2,os=1,Ku=2,js=3,ki=0,fn=1,En=2,as=0,tr=1,Kr=2,Uc=3,Fc=4,Qu=5,ls=100,ju=101,tf=102,ef=103,nf=104,sf=200,rf=201,of=202,af=203,Oc=204,Bc=205,lf=206,cf=207,hf=208,uf=209,ff=210,df=211,pf=212,mf=213,gf=214,ra=0,oa=1,aa=2,Ds=3,la=4,ca=5,ha=6,ua=7,zc=0,_f=1,xf=2,si=0,kc=1,Gc=2,Vc=3,Hc=4,Wc=5,Xc=6,qc=7,Yc=300,Si=301,Gi=302,Qr=303,jr=304,fa=1e3,Kn=1001,da=1002,Oe=1003,Ga=1004,Zc=1005,an=1006,vf=1007,cs=1008,_n=1009,Jc=1010,$c=1011,er=1012,Va=1013,Wn=1014,dn=1015,Xn=1016,Ha=1017,Wa=1018,hs=1020,Kc=35902,Qc=35899,jc=1021,th=1022,qn=1023,jn=1026,ri=1027,Xa=1028,qa=1029,Vi=1030,Ya=1031,Za=1033,to=33776,eo=33777,no=33778,io=33779,Ja=35840,$a=35841,Ka=35842,Qa=35843,ja=36196,tl=37492,el=37496,nl=37488,il=37489,so=37490,sl=37491,rl=37808,ol=37809,al=37810,ll=37811,cl=37812,hl=37813,ul=37814,fl=37815,dl=37816,pl=37817,ml=37818,gl=37819,_l=37820,xl=37821,vl=36492,yl=36494,Ml=36495,Sl=36283,bl=36284,ro=36285,Tl=36286,Tr=2300,pa=2301,ia=2302,Mc=2303,Sc=2400,bc=2401,Tc=2402,yf=3200,wl=0,Mf=1,bi="",Je="srgb",wr="srgb-linear",Ar="linear",ye="srgb",sa=7680,Sf=519,bf=512,Tf=513,wf=514,eh=515,Af=516,Ef=517,nh=518,ih=519,Rf=35044,sh="300 es",Pn=2e3,Ns=2001;Kd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Kd.Float16Array=Float16Array);uu={},Us=null;Lf={[ra]:ra,[aa]:ha,[la]:la,[Ds]:ca,[oa]:oa,[ha]:aa,[ua]:ua,[ca]:Ds},ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let o=r.indexOf(e);o!==-1&&r.splice(o,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let o=0,a=r.length;o<a;o++)r[o].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yl=Math.PI/180,ma=180/Math.PI;It=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),o=this.x-t.x,a=this.y-t.y;return this.x=o*n-a*r+t.x,this.y=o*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ei=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,o,a,l){let c=n[r+0],h=n[r+1],f=n[r+2],u=n[r+3],d=o[a+0],p=o[a+1],m=o[a+2],v=o[a+3];if(u!==v||c!==d||h!==p||f!==m){let g=c*d+h*p+f*m+u*v;g<0&&(d=-d,p=-p,m=-m,v=-v,g=-g);let _=1-l;if(g<.9995){let y=Math.acos(g),A=Math.sin(y);_=Math.sin(_*y)/A,l=Math.sin(l*y)/A,c=c*_+d*l,h=h*_+p*l,f=f*_+m*l,u=u*_+v*l}else{c=c*_+d*l,h=h*_+p*l,f=f*_+m*l,u=u*_+v*l;let y=1/Math.sqrt(c*c+h*h+f*f+u*u);c*=y,h*=y,f*=y,u*=y}}t[e]=c,t[e+1]=h,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,r,o,a){let l=n[r],c=n[r+1],h=n[r+2],f=n[r+3],u=o[a],d=o[a+1],p=o[a+2],m=o[a+3];return t[e]=l*m+f*u+c*p-h*d,t[e+1]=c*m+f*d+h*u-l*p,t[e+2]=h*m+f*p+l*d-c*u,t[e+3]=f*m-l*u-c*d-h*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,o=t._z,a=t._order,l=Math.cos,c=Math.sin,h=l(n/2),f=l(r/2),u=l(o/2),d=c(n/2),p=c(r/2),m=c(o/2);switch(a){case"XYZ":this._x=d*f*u+h*p*m,this._y=h*p*u-d*f*m,this._z=h*f*m+d*p*u,this._w=h*f*u-d*p*m;break;case"YXZ":this._x=d*f*u+h*p*m,this._y=h*p*u-d*f*m,this._z=h*f*m-d*p*u,this._w=h*f*u+d*p*m;break;case"ZXY":this._x=d*f*u-h*p*m,this._y=h*p*u+d*f*m,this._z=h*f*m+d*p*u,this._w=h*f*u-d*p*m;break;case"ZYX":this._x=d*f*u-h*p*m,this._y=h*p*u+d*f*m,this._z=h*f*m-d*p*u,this._w=h*f*u+d*p*m;break;case"YZX":this._x=d*f*u+h*p*m,this._y=h*p*u+d*f*m,this._z=h*f*m-d*p*u,this._w=h*f*u-d*p*m;break;case"XZY":this._x=d*f*u-h*p*m,this._y=h*p*u-d*f*m,this._z=h*f*m+d*p*u,this._w=h*f*u+d*p*m;break;default:Gt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],o=e[8],a=e[1],l=e[5],c=e[9],h=e[2],f=e[6],u=e[10],d=n+l+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(f-c)*p,this._y=(o-h)*p,this._z=(a-r)*p}else if(n>l&&n>u){let p=2*Math.sqrt(1+n-l-u);this._w=(f-c)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(o+h)/p}else if(l>u){let p=2*Math.sqrt(1+l-n-u);this._w=(o-h)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(c+f)/p}else{let p=2*Math.sqrt(1+u-n-l);this._w=(a-r)/p,this._x=(o+h)/p,this._y=(c+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,o=t._z,a=t._w,l=e._x,c=e._y,h=e._z,f=e._w;return this._x=n*f+a*l+r*h-o*c,this._y=r*f+a*c+o*l-n*h,this._z=o*f+a*h+n*c-r*l,this._w=a*f-n*l-r*c-o*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,o=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,r=-r,o=-o,a=-a,l=-l);let c=1-e;if(l<.9995){let h=Math.acos(l),f=Math.sin(h);c=Math.sin(c*h)/f,e=Math.sin(e*h)/f,this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+o*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+o*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*r,this.y=o[1]*e+o[4]*n+o[7]*r,this.z=o[2]*e+o[5]*n+o[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,o=t.elements,a=1/(o[3]*e+o[7]*n+o[11]*r+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*r+o[12])*a,this.y=(o[1]*e+o[5]*n+o[9]*r+o[13])*a,this.z=(o[2]*e+o[6]*n+o[10]*r+o[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,o=t.x,a=t.y,l=t.z,c=t.w,h=2*(a*r-l*n),f=2*(l*e-o*r),u=2*(o*n-a*e);return this.x=e+c*h+a*u-l*f,this.y=n+c*f+l*h-o*u,this.z=r+c*u+o*f-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r,this.y=o[1]*e+o[5]*n+o[9]*r,this.z=o[2]*e+o[6]*n+o[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,o=t.z,a=e.x,l=e.y,c=e.z;return this.x=r*c-o*l,this.y=o*a-n*c,this.z=n*l-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Jl.copy(this).projectOnVector(t),this.sub(Jl)}reflect(t){return this.sub(Jl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jl=new O,fu=new ei,Xt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,r,o,a,l,c,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,o,a,l,c,h)}set(t,e,n,r,o,a,l,c,h){let f=this.elements;return f[0]=t,f[1]=r,f[2]=l,f[3]=e,f[4]=o,f[5]=c,f[6]=n,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,o=this.elements,a=n[0],l=n[3],c=n[6],h=n[1],f=n[4],u=n[7],d=n[2],p=n[5],m=n[8],v=r[0],g=r[3],_=r[6],y=r[1],A=r[4],M=r[7],R=r[2],b=r[5],x=r[8];return o[0]=a*v+l*y+c*R,o[3]=a*g+l*A+c*b,o[6]=a*_+l*M+c*x,o[1]=h*v+f*y+u*R,o[4]=h*g+f*A+u*b,o[7]=h*_+f*M+u*x,o[2]=d*v+p*y+m*R,o[5]=d*g+p*A+m*b,o[8]=d*_+p*M+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],o=t[3],a=t[4],l=t[5],c=t[6],h=t[7],f=t[8];return e*a*f-e*l*h-n*o*f+n*l*c+r*o*h-r*a*c}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],o=t[3],a=t[4],l=t[5],c=t[6],h=t[7],f=t[8],u=f*a-l*h,d=l*c-f*o,p=h*o-a*c,m=e*u+n*d+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=u*v,t[1]=(r*h-f*n)*v,t[2]=(l*n-r*a)*v,t[3]=d*v,t[4]=(f*e-r*c)*v,t[5]=(r*o-l*e)*v,t[6]=p*v,t[7]=(n*c-h*e)*v,t[8]=(a*e-n*o)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,o,a,l){let c=Math.cos(o),h=Math.sin(o);return this.set(n*c,n*h,-n*(c*a+h*l)+a+t,-r*h,r*c,-r*(-h*a+c*l)+l+e,0,0,1),this}scale(t,e){return Qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($l.makeScale(t,e)),this}rotate(t){return Qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($l.makeRotation(-t)),this}translate(t,e){return Qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($l.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},$l=new Xt,du=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pu=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);le=np();ga=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{_s===void 0&&(_s=Er("canvas")),_s.width=t.width,_s.height=t.height;let r=_s.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=_s}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Er("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),o=r.data;for(let a=0;a<o.length;a++)o[a]=pi(o[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(pi(e[n]/255)*255):e[n]=pi(e[n]);return{data:e,width:t.width,height:t.height}}else return Gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ip=0,Fs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=nr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let a=0,l=r.length;a<l;a++)r[a].isDataTexture?o.push(Kl(r[a].image)):o.push(Kl(r[a]))}else o=Kl(r);n.url=o}return e||(t.images[this.uuid]=n),n}};sp=0,Ql=new O,ln=class i extends ti{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Kn,r=Kn,o=an,a=cs,l=qn,c=_n,h=i.DEFAULT_ANISOTROPY,f=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=nr(),this.name="",this.source=new Fs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=o,this.minFilter=a,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=c,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ql).x}get height(){return this.source.getSize(Ql).y}get depth(){return this.source.getSize(Ql).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Gt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Gt(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fa:t.x=t.x-Math.floor(t.x);break;case Kn:t.x=t.x<0?0:1;break;case da:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fa:t.y=t.y-Math.floor(t.y);break;case Kn:t.y=t.y<0?0:1;break;case da:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Yc;ln.DEFAULT_ANISOTROPY=1;Re=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,o=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*o,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*o,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*o,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=se(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,r,o,c=t.elements,h=c[0],f=c[4],u=c[8],d=c[1],p=c[5],m=c[9],v=c[2],g=c[6],_=c[10];if(Math.abs(f-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(h+p+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(h+1)/2,M=(p+1)/2,R=(_+1)/2,b=(f+d)/4,x=(u+v)/4,S=(m+g)/4;return A>M&&A>R?A<.01?(n=0,r=.707106781,o=.707106781):(n=Math.sqrt(A),r=b/n,o=x/n):M>R?M<.01?(n=.707106781,r=0,o=.707106781):(r=Math.sqrt(M),n=b/r,o=S/r):R<.01?(n=.707106781,r=.707106781,o=0):(o=Math.sqrt(R),n=x/o,r=S/o),this.set(n,r,o,e),this}let y=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(d-f)*(d-f));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-v)/y,this.z=(d-f)/y,this.w=Math.acos((h+p+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_a=class extends ti{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e),this.textures=[];let r=n.count;for(let o=0;o<r;o++)this.textures[o]=new ln({width:t,height:e,depth:n.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let o=0,a=this.textures.length;o<a;o++){let l=this.textures[o],c=l.images?l.images[0]:l.image;c.width=t,c.height=e,c.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=t,r.image.height=e,r.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Fs(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends _a{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Rr=class extends ln{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},xa=class extends ln{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},me=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,r,o,a,l,c,h,f,u,d,p,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,o,a,l,c,h,f,u,d,p,m,v,g)}set(t,e,n,r,o,a,l,c,h,f,u,d,p,m,v,g){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=r,_[1]=o,_[5]=a,_[9]=l,_[13]=c,_[2]=h,_[6]=f,_[10]=u,_[14]=d,_[3]=p,_[7]=m,_[11]=v,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,r=1/xs.setFromMatrixColumn(t,0).length(),o=1/xs.setFromMatrixColumn(t,1).length(),a=1/xs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,o=t.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(r),h=Math.sin(r),f=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){let d=a*f,p=a*u,m=l*f,v=l*u;e[0]=c*f,e[4]=-c*u,e[8]=h,e[1]=p+m*h,e[5]=d-v*h,e[9]=-l*c,e[2]=v-d*h,e[6]=m+p*h,e[10]=a*c}else if(t.order==="YXZ"){let d=c*f,p=c*u,m=h*f,v=h*u;e[0]=d+v*l,e[4]=m*l-p,e[8]=a*h,e[1]=a*u,e[5]=a*f,e[9]=-l,e[2]=p*l-m,e[6]=v+d*l,e[10]=a*c}else if(t.order==="ZXY"){let d=c*f,p=c*u,m=h*f,v=h*u;e[0]=d-v*l,e[4]=-a*u,e[8]=m+p*l,e[1]=p+m*l,e[5]=a*f,e[9]=v-d*l,e[2]=-a*h,e[6]=l,e[10]=a*c}else if(t.order==="ZYX"){let d=a*f,p=a*u,m=l*f,v=l*u;e[0]=c*f,e[4]=m*h-p,e[8]=d*h+v,e[1]=c*u,e[5]=v*h+d,e[9]=p*h-m,e[2]=-h,e[6]=l*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,p=a*h,m=l*c,v=l*h;e[0]=c*f,e[4]=v-d*u,e[8]=m*u+p,e[1]=u,e[5]=a*f,e[9]=-l*f,e[2]=-h*f,e[6]=p*u+m,e[10]=d-v*u}else if(t.order==="XZY"){let d=a*c,p=a*h,m=l*c,v=l*h;e[0]=c*f,e[4]=-u,e[8]=h*f,e[1]=d*u+v,e[5]=a*f,e[9]=p*u-m,e[2]=m*u-p,e[6]=l*f,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rp,t,op)}lookAt(t,e,n){let r=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Ri.crossVectors(n,Sn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Ri.crossVectors(n,Sn)),Ri.normalize(),Eo.crossVectors(Sn,Ri),r[0]=Ri.x,r[4]=Eo.x,r[8]=Sn.x,r[1]=Ri.y,r[5]=Eo.y,r[9]=Sn.y,r[2]=Ri.z,r[6]=Eo.z,r[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,o=this.elements,a=n[0],l=n[4],c=n[8],h=n[12],f=n[1],u=n[5],d=n[9],p=n[13],m=n[2],v=n[6],g=n[10],_=n[14],y=n[3],A=n[7],M=n[11],R=n[15],b=r[0],x=r[4],S=r[8],C=r[12],E=r[1],L=r[5],B=r[9],P=r[13],D=r[2],F=r[6],V=r[10],G=r[14],K=r[3],Y=r[7],tt=r[11],pt=r[15];return o[0]=a*b+l*E+c*D+h*K,o[4]=a*x+l*L+c*F+h*Y,o[8]=a*S+l*B+c*V+h*tt,o[12]=a*C+l*P+c*G+h*pt,o[1]=f*b+u*E+d*D+p*K,o[5]=f*x+u*L+d*F+p*Y,o[9]=f*S+u*B+d*V+p*tt,o[13]=f*C+u*P+d*G+p*pt,o[2]=m*b+v*E+g*D+_*K,o[6]=m*x+v*L+g*F+_*Y,o[10]=m*S+v*B+g*V+_*tt,o[14]=m*C+v*P+g*G+_*pt,o[3]=y*b+A*E+M*D+R*K,o[7]=y*x+A*L+M*F+R*Y,o[11]=y*S+A*B+M*V+R*tt,o[15]=y*C+A*P+M*G+R*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],o=t[12],a=t[1],l=t[5],c=t[9],h=t[13],f=t[2],u=t[6],d=t[10],p=t[14],m=t[3],v=t[7],g=t[11],_=t[15],y=c*p-h*d,A=l*p-h*u,M=l*d-c*u,R=a*p-h*f,b=a*d-c*f,x=a*u-l*f;return e*(v*y-g*A+_*M)-n*(m*y-g*R+_*b)+r*(m*A-v*R+_*x)-o*(m*M-v*b+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10];return e*(a*f-l*h)-n*(o*f-l*c)+r*(o*h-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],o=t[3],a=t[4],l=t[5],c=t[6],h=t[7],f=t[8],u=t[9],d=t[10],p=t[11],m=t[12],v=t[13],g=t[14],_=t[15],y=e*l-n*a,A=e*c-r*a,M=e*h-o*a,R=n*c-r*l,b=n*h-o*l,x=r*h-o*c,S=f*v-u*m,C=f*g-d*m,E=f*_-p*m,L=u*g-d*v,B=u*_-p*v,P=d*_-p*g,D=y*P-A*B+M*L+R*E-b*C+x*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/D;return t[0]=(l*P-c*B+h*L)*F,t[1]=(r*B-n*P-o*L)*F,t[2]=(v*x-g*b+_*R)*F,t[3]=(d*b-u*x-p*R)*F,t[4]=(c*E-a*P-h*C)*F,t[5]=(e*P-r*E+o*C)*F,t[6]=(g*M-m*x-_*A)*F,t[7]=(f*x-d*M+p*A)*F,t[8]=(a*B-l*E+h*S)*F,t[9]=(n*E-e*B-o*S)*F,t[10]=(m*b-v*M+_*y)*F,t[11]=(u*M-f*b-p*y)*F,t[12]=(l*C-a*L-c*S)*F,t[13]=(e*L-n*C+r*S)*F,t[14]=(v*A-m*R-g*y)*F,t[15]=(f*R-u*A+d*y)*F,this}scale(t){let e=this.elements,n=t.x,r=t.y,o=t.z;return e[0]*=n,e[4]*=r,e[8]*=o,e[1]*=n,e[5]*=r,e[9]*=o,e[2]*=n,e[6]*=r,e[10]*=o,e[3]*=n,e[7]*=r,e[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),o=1-n,a=t.x,l=t.y,c=t.z,h=o*a,f=o*l;return this.set(h*a+n,h*l-r*c,h*c+r*l,0,h*l+r*c,f*l+n,f*c-r*a,0,h*c-r*l,f*c+r*a,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,o,a){return this.set(1,n,o,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,o=e._x,a=e._y,l=e._z,c=e._w,h=o+o,f=a+a,u=l+l,d=o*h,p=o*f,m=o*u,v=a*f,g=a*u,_=l*u,y=c*h,A=c*f,M=c*u,R=n.x,b=n.y,x=n.z;return r[0]=(1-(v+_))*R,r[1]=(p+M)*R,r[2]=(m-A)*R,r[3]=0,r[4]=(p-M)*b,r[5]=(1-(d+_))*b,r[6]=(g+y)*b,r[7]=0,r[8]=(m+A)*x,r[9]=(g-y)*x,r[10]=(1-(d+v))*x,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let o=this.determinantAffine();if(o===0)return n.set(1,1,1),e.identity(),this;let a=xs.set(r[0],r[1],r[2]).length(),l=xs.set(r[4],r[5],r[6]).length(),c=xs.set(r[8],r[9],r[10]).length();o<0&&(a=-a),zn.copy(this);let h=1/a,f=1/l,u=1/c;return zn.elements[0]*=h,zn.elements[1]*=h,zn.elements[2]*=h,zn.elements[4]*=f,zn.elements[5]*=f,zn.elements[6]*=f,zn.elements[8]*=u,zn.elements[9]*=u,zn.elements[10]*=u,e.setFromRotationMatrix(zn),n.x=a,n.y=l,n.z=c,this}makePerspective(t,e,n,r,o,a,l=Pn,c=!1){let h=this.elements,f=2*o/(e-t),u=2*o/(n-r),d=(e+t)/(e-t),p=(n+r)/(n-r),m,v;if(c)m=o/(a-o),v=a*o/(a-o);else if(l===Pn)m=-(a+o)/(a-o),v=-2*a*o/(a-o);else if(l===Ns)m=-a/(a-o),v=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=f,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=m,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,r,o,a,l=Pn,c=!1){let h=this.elements,f=2/(e-t),u=2/(n-r),d=-(e+t)/(e-t),p=-(n+r)/(n-r),m,v;if(c)m=1/(a-o),v=a/(a-o);else if(l===Pn)m=-2/(a-o),v=-(a+o)/(a-o);else if(l===Ns)m=-1/(a-o),v=-o/(a-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=f,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=m,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},xs=new O,zn=new me,rp=new O(0,0,0),op=new O(1,1,1),Ri=new O,Eo=new O,Sn=new O,mu=new me,gu=new ei,mi=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,o=r[0],a=r[4],l=r[8],c=r[1],h=r[5],f=r[9],u=r[2],d=r[6],p=r[10];switch(e){case"XYZ":this._y=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(se(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(l,o)):(this._x=Math.atan2(-f,p),this._y=0);break;default:Gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return mu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gu.setFromEuler(this),this.setFromQuaternion(gu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";Os=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ap=0,_u=new O,vs=new ei,li=new me,Ro=new O,pr=new O,lp=new O,cp=new ei,xu=new O(1,0,0),vu=new O(0,1,0),yu=new O(0,0,1),Mu={type:"added"},hp={type:"removed"},ys={type:"childadded",child:null},jl={type:"childremoved",child:null},tc=!0,ec=!0,hn=class i extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new mi,n=new ei,r=new O(1,1,1);function o(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new me},normalMatrix:{value:new Xt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=tc,this.matrixWorldAutoUpdate=ec,this.matrixWorldNeedsUpdate=!1,this.layers=new Os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vs.setFromAxisAngle(t,e),this.quaternion.multiply(vs),this}rotateOnWorldAxis(t,e){return vs.setFromAxisAngle(t,e),this.quaternion.premultiply(vs),this}rotateX(t){return this.rotateOnAxis(xu,t)}rotateY(t){return this.rotateOnAxis(vu,t)}rotateZ(t){return this.rotateOnAxis(yu,t)}translateOnAxis(t,e){return _u.copy(t).applyQuaternion(this.quaternion),this.position.add(_u.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xu,t)}translateY(t){return this.translateOnAxis(vu,t)}translateZ(t){return this.translateOnAxis(yu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ro.copy(t):Ro.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(pr,Ro,this.up):li.lookAt(Ro,pr,this.up),this.quaternion.setFromRotationMatrix(li),r&&(li.extractRotation(r.matrixWorld),vs.setFromRotationMatrix(li),this.quaternion.premultiply(vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mu),ys.child=t,this.dispatchEvent(ys),ys.child=null):kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hp),jl.child=t,this.dispatchEvent(jl),jl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),li.multiply(t.parent.matrixWorld)),t.applyMatrix4(li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mu),ys.child=t,this.dispatchEvent(ys),ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,t,lp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,cp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*n-o[8]*r,o[13]+=n-o[1]*e-o[5]*n-o[9]*r,o[14]+=r-o[2]*e-o[6]*n-o[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let o=this.children;for(let a=0,l=o.length;a<l;a++)o[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let h=0,f=c.length;h<f;h++){let u=c[h];o(t.shapes,u)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,h=this.material.length;c<h;c++)l.push(o(t.materials,this.material[c]));r.material=l}else r.material=o(t.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];r.animations.push(o(t.animations,c))}}if(e){let l=a(t.geometries),c=a(t.materials),h=a(t.textures),f=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),m=a(t.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=r,n;function a(l){let c=[];for(let h in l){let f=l[h];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ec}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ec=t}};hn.DEFAULT_UP=new O(0,1,0);di=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},up={type:"move"},Bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,o=null,a=null,l=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),_=this._getHandJoint(h,v);g!==null&&(_.matrix.fromArray(g.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=g.radius),_.visible=g!==null}let f=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=f.position.distanceTo(u.position),p=.02,m=.005;h.inputState.pinching&&d>p+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=p-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&o!==null&&(r=o),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(up)))}return l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new di;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},Qi={h:0,s:0,l:0};Ht=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=le.workingColorSpace){if(t=jd(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{let o=n<=.5?n*(1+e):n+e-n*e,a=2*n-o;this.r=nc(a,o,t+1/3),this.g=nc(a,o,t),this.b=nc(a,o,t-1/3)}return le.colorSpaceToWorking(this,r),this}setStyle(t,e=Je){function n(o){o!==void 0&&parseFloat(o)<1&&Gt("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,a=r[1],l=r[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,e);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:Gt("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=r[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(o,16),e);Gt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let n=Df[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Gt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}copyLinearToSRGB(t){return this.r=Ps(t.r),this.g=Ps(t.g),this.b=Ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return le.workingToColorSpace(tn.copy(this),t),Math.round(se(tn.r*255,0,255))*65536+Math.round(se(tn.g*255,0,255))*256+Math.round(se(tn.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(tn.copy(this),e);let n=tn.r,r=tn.g,o=tn.b,a=Math.max(n,r,o),l=Math.min(n,r,o),c,h,f=(l+a)/2;if(l===a)c=0,h=0;else{let u=a-l;switch(h=f<=.5?u/(a+l):u/(2-a-l),a){case n:c=(r-o)/u+(r<o?6:0);break;case r:c=(o-n)/u+2;break;case o:c=(n-r)/u+4;break}c/=6}return t.h=c,t.s=h,t.l=f,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=Je){le.workingToColorSpace(tn.copy(this),t);let e=tn.r,n=tn.g,r=tn.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(kn),this.setHSL(kn.h+t,kn.s+e,kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(kn),t.getHSL(Qi),kn.s===0&&(kn.h=Qi.h),Qi.s===0&&(Qi.h=kn.h);let n=Zl(kn.h,Qi.h,e),r=Zl(kn.s,Qi.s,e),o=Zl(kn.l,Qi.l,e);return this.setHSL(n,r,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*r,this.g=o[1]*e+o[4]*n+o[7]*r,this.b=o[2]*e+o[5]*n+o[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new Ht;Ht.NAMES=Df;gi=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Gn=new O,ci=new O,ic=new O,hi=new O,Ms=new O,Ss=new O,Su=new O,sc=new O,rc=new O,oc=new O,ac=new Re,lc=new Re,cc=new Re,Cr=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Gn.subVectors(t,e),r.cross(Gn);let o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(t,e,n,r,o){Gn.subVectors(r,e),ci.subVectors(n,e),ic.subVectors(t,e);let a=Gn.dot(Gn),l=Gn.dot(ci),c=Gn.dot(ic),h=ci.dot(ci),f=ci.dot(ic),u=a*h-l*l;if(u===0)return o.set(0,0,0),null;let d=1/u,p=(h*c-l*f)*d,m=(a*f-l*c)*d;return o.set(1-p-m,m,p)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(t,e,n,r,o,a,l,c){return this.getBarycoord(t,e,n,r,hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,hi.x),c.addScaledVector(a,hi.y),c.addScaledVector(l,hi.z),c)}static getInterpolatedAttribute(t,e,n,r,o,a){return ac.setScalar(0),lc.setScalar(0),cc.setScalar(0),ac.fromBufferAttribute(t,e),lc.fromBufferAttribute(t,n),cc.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(ac,o.x),a.addScaledVector(lc,o.y),a.addScaledVector(cc,o.z),a}static isFrontFacing(t,e,n,r){return Gn.subVectors(n,e),ci.subVectors(t,e),Gn.cross(ci).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Gn.cross(ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,o){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,o)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,o=this.c,a,l;Ms.subVectors(r,n),Ss.subVectors(o,n),sc.subVectors(t,n);let c=Ms.dot(sc),h=Ss.dot(sc);if(c<=0&&h<=0)return e.copy(n);rc.subVectors(t,r);let f=Ms.dot(rc),u=Ss.dot(rc);if(f>=0&&u<=f)return e.copy(r);let d=c*u-f*h;if(d<=0&&c>=0&&f<=0&&c-f>0)return a=c/(c-f),e.copy(n).addScaledVector(Ms,a);oc.subVectors(t,o);let p=Ms.dot(oc),m=Ss.dot(oc);if(m>=0&&p<=m)return e.copy(o);let v=p*h-c*m;if(v<=0&&h>=0&&m<=0)return l=h/(h-m),e.copy(n).addScaledVector(Ss,l);let g=f*m-p*u;if(g<=0&&u-f>=0&&p-m>=0)return Su.subVectors(o,r),l=(u-f)/(u-f+(p-m)),e.copy(r).addScaledVector(Su,l);let _=1/(g+v+d);return a=v*_,l=d*_,e.copy(n).addScaledVector(Ms,a).addScaledVector(Ss,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ni=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=o.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Vn):Vn.fromBufferAttribute(o,a),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Co.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Co.copy(n.boundingBox)),Co.applyMatrix4(t.matrixWorld),this.union(Co)}let r=t.children;for(let o=0,a=r.length;o<a;o++)this.expandByObject(r[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(mr),Io.subVectors(this.max,mr),bs.subVectors(t.a,mr),Ts.subVectors(t.b,mr),ws.subVectors(t.c,mr),!hc(fp,bs,Ts,ws,Io)))return!1;Ci.subVectors(Ts,bs),Ii.subVectors(ws,Ts),ji.subVectors(bs,ws);let e=[0,-Ci.z,Ci.y,0,-Ii.z,Ii.y,0,-ji.z,ji.y,Ci.z,0,-Ci.x,Ii.z,0,-Ii.x,ji.z,0,-ji.x,-Ci.y,Ci.x,0,-Ii.y,Ii.x,0,-ji.y,ji.x,0];return hc(e,bs,Ts,ws,Io)?(Po.crossVectors(Ci,Ii),e=[Po.x,Po.y,Po.z],hc(e,bs,Ts,ws,Io)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ui=[new O,new O,new O,new O,new O,new O,new O,new O],Vn=new O,Co=new ni,bs=new O,Ts=new O,ws=new O,Ci=new O,Ii=new O,ji=new O,mr=new O,Io=new O,Po=new O,ts=new O,fp=[1,0,0,0,1,0,0,0,1];He=new O,Lo=new It,dp=0,en=class extends ti{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Rf,this.updateRanges=[],this.gpuType=dn,this.version=0,this._normalizationScale=t!==void 0?oh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Lo.fromBufferAttribute(this,e),Lo.applyMatrix3(t),this.setXY(e,Lo.x,Lo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,o){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),o=this._normalize(o)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):tp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ep(t,this.array)}},zs=class extends en{constructor(t,e,n){super(new Uint16Array(t),e,n)}},ks=class extends en{constructor(t,e,n){super(new Uint32Array(t),e,n)}},he=class extends en{constructor(t,e,n){super(new Float32Array(t),e,n)}},pp=new ni,gr=new O,uc=new O,_i=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):pp.setFromPoints(t).getCenter(n);let r=0;for(let o=0,a=t.length;o<a;o++)r=Math.max(r,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gr.subVectors(t,this.center);let e=gr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(gr,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(uc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gr.copy(t.center).add(uc)),this.expandByPoint(gr.copy(t.center).sub(uc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},mp=0,In=new me,fc=new hn,As=new O,bn=new ni,_r=new ni,Jn=new O,Do=new O,No=new O,We=class i extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($d(t)?ks:zs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let o=new Xt().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,n){return In.makeTranslation(t,e,n),this.applyMatrix4(In),this}scale(t,e,n){return In.makeScale(t,e,n),this.applyMatrix4(In),this}lookAt(t){return fc.lookAt(t),fc.updateMatrix(),this.applyMatrix4(fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,o=t.length;r<o;r++){let a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new he(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let o=t[r];e.setXYZ(r,o.x,o.y,o.z||0)}t.length>e.count&&Gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let o=e[n];bn.setFromBufferAttribute(o),this.morphTargetsRelative?(Do.addVectors(this.boundingBox.min,bn.min),No.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Do),this.boundingBox.expandByPoint(No)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let o=0,a=e.length;o<a;o++){let l=e[o];_r.setFromBufferAttribute(l),this.morphTargetsRelative?(Do.addVectors(bn.min,_r.min),No.addVectors(bn.max,_r.max),bn.expandByPoint(Do),bn.expandByPoint(No)):(bn.expandByPoint(_r.min),bn.expandByPoint(_r.max))}bn.getCenter(n);let r=0;for(let o=0,a=t.count;o<a;o++)Jn.fromBufferAttribute(t,o),r=Math.max(r,n.distanceToSquared(Jn));if(e)for(let o=0,a=e.length;o<a;o++){let l=e[o],c=this.morphTargetsRelative;for(let h=0,f=l.count;h<f;h++)Jn.fromBufferAttribute(l,h),c&&(As.fromBufferAttribute(t,h),Jn.add(As)),r=Math.max(r,n.distanceToSquared(Jn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,o=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new en(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],c=[],h=new Uint8Array(n.count);for(let C=0;C<n.count;C++)l[C]=new O,c[C]=new O;let f=new O,u=new O,d=new O,p=new It,m=new It,v=new It,g=new O,_=new O;function y(C,E,L){h[C]=h[E]=h[L]=1,f.fromBufferAttribute(n,C),u.fromBufferAttribute(n,E),d.fromBufferAttribute(n,L),p.fromBufferAttribute(o,C),m.fromBufferAttribute(o,E),v.fromBufferAttribute(o,L),u.sub(f),d.sub(f),m.sub(p),v.sub(p);let B=1/(m.x*v.y-v.x*m.y);isFinite(B)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(d,-m.y).multiplyScalar(B),_.copy(d).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(B),l[C].add(g),l[E].add(g),l[L].add(g),c[C].add(_),c[E].add(_),c[L].add(_))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let C=0,E=A.length;C<E;++C){let L=A[C],B=L.start,P=L.count;for(let D=B,F=Math.min(t.count,B+P);D<F;D+=3)y(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let M=new O,R=new O,b=new O,x=new O;function S(C){b.fromBufferAttribute(r,C),x.copy(b);let E=l[C];M.copy(E),M.sub(b.multiplyScalar(b.dot(E))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),R.crossVectors(x,E);let B=R.dot(c[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,B)}for(let C=0,E=n.count;C<E;++C)h[C]&&S(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new en(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let r=new O,o=new O,a=new O,l=new O,c=new O,h=new O,f=new O,u=new O;if(t)for(let d=0,p=t.count;d<p;d+=3){let m=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),f.subVectors(a,o),u.subVectors(r,o),f.cross(u),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),h.fromBufferAttribute(n,g),l.add(f),c.add(f),h.add(f),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let d=0,p=e.count;d<p;d+=3)r.fromBufferAttribute(e,d+0),o.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),f.subVectors(a,o),u.subVectors(r,o),f.cross(u),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Jn.fromBufferAttribute(t,e),Jn.normalize(),t.setXYZ(e,Jn.x,Jn.y,Jn.z)}toNonIndexed(){function t(l,c){let h=l.array,f=l.itemSize,u=l.normalized,d=new h.constructor(c.length*f),p=0,m=0;for(let v=0,g=c.length;v<g;v++){l.isInterleavedBufferAttribute?p=c[v]*l.data.stride+l.offset:p=c[v]*f;for(let _=0;_<f;_++)d[m++]=h[p++]}return new en(d,f,u)}if(this.index===null)return Gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let l in r){let c=r[l],h=t(c,n);e.setAttribute(l,h)}let o=this.morphAttributes;for(let l in o){let c=[],h=o[l];for(let f=0,u=h.length;f<u;f++){let d=h[f],p=t(d,n);c.push(p)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let h=a[l];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let r={},o=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],f=[];for(let u=0,d=h.length;u<d;u++){let p=h[u];f.push(p.toJSON(t.data))}f.length>0&&(r[c]=f,o=!0)}o&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let h in r){let f=r[h];this.setAttribute(h,f.clone(e))}let o=t.morphAttributes;for(let h in o){let f=[],u=o[h];for(let d=0,p=u.length;d<p;d++)f.push(u[d].clone(e));this.morphAttributes[h]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,f=a.length;h<f;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},dc=new O,gp=new O,_p=new Xt,Tn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=dc.subVectors(n,e).cross(gp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let r=t.delta(dc),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/o;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(r,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||_p.getNormalMatrix(t),r=this.coplanarPoint(dc).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},xp=0,xi=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=nr(),this.name="",this.type="Material",this.blending=tr,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oc,this.blendDst=Bc,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sa,this.stencilZFail=sa,this.stencilZPass=sa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Gt(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Gt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(o){let a=[];for(let l in o){let c=o[l];delete c.metadata,a.push(c)}return a}if(e){let o=r(t.textures),a=r(t.images);o.length>0&&(n.textures=o),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ht().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Tn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new It().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new It().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let o=0;o!==r;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},fi=new O,pc=new O,Uo=new O,Fo=new O,Gs=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fi.copy(this.origin).addScaledVector(this.direction,e),fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){pc.copy(t).add(e).multiplyScalar(.5),Uo.copy(e).sub(t).normalize(),Fo.copy(this.origin).sub(pc);let o=t.distanceTo(e)*.5,a=-this.direction.dot(Uo),l=Fo.dot(this.direction),c=-Fo.dot(Uo),h=Fo.lengthSq(),f=Math.abs(1-a*a),u,d,p,m;if(f>0)if(u=a*c-l,d=a*l-c,m=o*f,u>=0)if(d>=-m)if(d<=m){let v=1/f;u*=v,d*=v,p=u*(u+a*d+2*l)+d*(a*u+d+2*c)+h}else d=o,u=Math.max(0,-(a*d+l)),p=-u*u+d*(d+2*c)+h;else d=-o,u=Math.max(0,-(a*d+l)),p=-u*u+d*(d+2*c)+h;else d<=-m?(u=Math.max(0,-(-a*o+l)),d=u>0?-o:Math.min(Math.max(-o,-c),o),p=-u*u+d*(d+2*c)+h):d<=m?(u=0,d=Math.min(Math.max(-o,-c),o),p=d*(d+2*c)+h):(u=Math.max(0,-(a*o+l)),d=u>0?o:Math.min(Math.max(-o,-c),o),p=-u*u+d*(d+2*c)+h);else d=a>0?-o:o,u=Math.max(0,-(a*d+l)),p=-u*u+d*(d+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(pc).addScaledVector(Uo,d),p}intersectSphere(t,e){if(t.radius<0)return null;fi.subVectors(t.center,this.origin);let n=fi.dot(this.direction),r=fi.dot(fi)-n*n,o=t.radius*t.radius;if(r>o)return null;let a=Math.sqrt(o-r),l=n-a,c=n+a;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,o,a,l,c,h=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(n=(t.min.x-d.x)*h,r=(t.max.x-d.x)*h):(n=(t.max.x-d.x)*h,r=(t.min.x-d.x)*h),f>=0?(o=(t.min.y-d.y)*f,a=(t.max.y-d.y)*f):(o=(t.max.y-d.y)*f,a=(t.min.y-d.y)*f),n>a||o>r||((o>n||isNaN(n))&&(n=o),(a<r||isNaN(r))&&(r=a),u>=0?(l=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(l=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||l>r)||((l>n||n!==n)&&(n=l),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,fi)!==null}intersectTriangle(t,e,n,r,o){let a=this.origin,l=this.direction,c=l.x,h=l.y,f=l.z,u=t.x-a.x,d=t.y-a.y,p=t.z-a.z,m=e.x-a.x,v=e.y-a.y,g=e.z-a.z,_=n.x-a.x,y=n.y-a.y,A=n.z-a.z,M=Math.abs(c),R=Math.abs(h),b=Math.abs(f),x,S,C,E,L,B,P,D,F,V,G,K;if(M>=R&&M>=b?(C=c,B=u,F=m,K=_,c>=0?(x=h,S=f,E=d,L=p,P=v,D=g,V=y,G=A):(x=f,S=h,E=p,L=d,P=g,D=v,V=A,G=y)):R>=b?(C=h,B=d,F=v,K=y,h>=0?(x=f,S=c,E=p,L=u,P=g,D=m,V=A,G=_):(x=c,S=f,E=u,L=p,P=m,D=g,V=_,G=A)):(C=f,B=p,F=g,K=A,f>=0?(x=c,S=h,E=u,L=d,P=m,D=v,V=_,G=y):(x=h,S=c,E=d,L=u,P=v,D=m,V=y,G=_)),C===0)return null;let Y=x/C,tt=S/C,pt=1/C,Rt=E-Y*B,q=L-tt*B,k=P-Y*F,nt=D-tt*F,rt=V-Y*K,ut=G-tt*K,st=rt*nt-ut*k,ct=Rt*ut-q*rt,et=k*q-nt*Rt;if(r){if(st<0||ct<0||et<0)return null}else if((st<0||ct<0||et<0)&&(st>0||ct>0||et>0))return null;let yt=st+ct+et;if(yt===0)return null;let ee=pt*(st*B+ct*F+et*K);return(yt>0?ee<0:ee>0)?null:this.at(ee/yt,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Li=class extends xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},bu=new me,es=new Gs,Oo=new _i,Tu=new O,Bo=new O,zo=new O,ko=new O,wu=new O,Au=new O,Eu=new O,Go=new It,Vo=new It,Ho=new It,mc=new Re,Wo=new Re,Ru=new O,Xo=new O,gn=class extends hn{constructor(t=new We,e=new Li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=r.length;o<a;o++){let l=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=o}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let r=this.geometry,o=r.attributes[t],a=r.morphAttributes[t],l=r.morphTargetsRelative;n.fromBufferAttribute(o,e);let c=this.morphTargetInfluences;if(a&&c){Wo.setScalar(0);for(let h=0,f=a.length;h<f;h++){let u=c[h];u!==0&&(mc.fromBufferAttribute(a[h],e),l?Wo.addScaledVector(mc,u):Wo.addScaledVector(mc.sub(n),u))}n.add(Wo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(o),es.copy(t.ray).recast(t.near),!(Oo.containsPoint(es.origin)===!1&&(es.intersectSphere(Oo,Tu)===null||es.origin.distanceToSquared(Tu)>(t.far-t.near)**2))&&(bu.copy(o).invert(),es.copy(t.ray).applyMatrix4(bu),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,n){let r,o=this.geometry,a=this.material,l=o.index,c=o.attributes.position,h=o.attributes.uv,f=o.attributes.uv1,u=o.attributes.normal,d=o.groups,p=o.drawRange;if(l!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let g=d[m],_=a[g.materialIndex],y=Math.max(g.start,p.start),A=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let M=y,R=A;M<R;M+=3){let b=l.getX(M),x=l.getX(M+1),S=l.getX(M+2);r=qo(this,_,t,n,h,f,u,b,x,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{let m=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let g=m,_=v;g<_;g+=3){let y=l.getX(g),A=l.getX(g+1),M=l.getX(g+2);r=qo(this,a,t,n,h,f,u,y,A,M),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let g=d[m],_=a[g.materialIndex],y=Math.max(g.start,p.start),A=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let M=y,R=A;M<R;M+=3){let b=M,x=M+1,S=M+2;r=qo(this,_,t,n,h,f,u,b,x,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{let m=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let g=m,_=v;g<_;g+=3){let y=g,A=g+1,M=g+2;r=qo(this,a,t,n,h,f,u,y,A,M),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}}};Ir=class extends ln{constructor(t=null,e=1,n=1,r,o,a,l,c,h=Oe,f=Oe,u,d){super(null,a,l,c,h,f,r,o,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vs=class extends en{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Es=new me,Cu=new me,Yo=[],Iu=new ni,yp=new me,xr=new gn,vr=new _i,Pr=class extends gn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,yp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Es),Iu.copy(t.boundingBox).applyMatrix4(Es),this.boundingBox.union(Iu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _i),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Es),vr.copy(t.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,o=n.length+1,a=t*o+1;for(let l=0;l<n.length;l++)n[l]=r[a+l]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(xr.geometry=this.geometry,xr.material=this.material,xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vr.copy(this.boundingSphere),vr.applyMatrix4(n),t.ray.intersectsSphere(vr)!==!1))for(let o=0;o<r;o++){this.getMatrixAt(o,Es),Cu.multiplyMatrices(n,Es),xr.matrixWorld=Cu,xr.raycast(t,Yo);for(let a=0,l=Yo.length;a<l;a++){let c=Yo[a];c.instanceId=o,c.object=this,e.push(c)}Yo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Vs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ir(new Float32Array(r*this.count),r,this.count,Xa,dn));let o=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let l=this.geometry.morphTargetsRelative?1:1-a,c=r*t;return o[c]=l,o.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ns=new _i,Mp=new It(.5,.5),Zo=new O,Di=class{constructor(t=new Tn,e=new Tn,n=new Tn,r=new Tn,o=new Tn,a=new Tn){this.planes=[t,e,n,r,o,a]}set(t,e,n,r,o,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(r),l[4].copy(o),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pn,n=!1){let r=this.planes,o=t.elements,a=o[0],l=o[1],c=o[2],h=o[3],f=o[4],u=o[5],d=o[6],p=o[7],m=o[8],v=o[9],g=o[10],_=o[11],y=o[12],A=o[13],M=o[14],R=o[15];if(r[0].setComponents(h-a,p-f,_-m,R-y).normalize(),r[1].setComponents(h+a,p+f,_+m,R+y).normalize(),r[2].setComponents(h+l,p+u,_+v,R+A).normalize(),r[3].setComponents(h-l,p-u,_-v,R-A).normalize(),n)r[4].setComponents(c,d,g,M).normalize(),r[5].setComponents(h-c,p-d,_-g,R-M).normalize();else if(r[4].setComponents(h-c,p-d,_-g,R-M).normalize(),e===Pn)r[5].setComponents(h+c,p+d,_+g,R+M).normalize();else if(e===Ns)r[5].setComponents(c,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){ns.center.set(0,0,0);let e=Mp.distanceTo(t.center);return ns.radius=.7071067811865476+e,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(Zo.x=r.normal.x>0?t.max.x:t.min.x,Zo.y=r.normal.y>0?t.max.y:t.min.y,Zo.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pu=new me,va=class i{constructor(){this.coordinateSystem=Pn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let r=0;r<e.length;r++){let o=e[r];Pu.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),n[r]===void 0&&(n[r]=new Di),n[r].setFromProjectionMatrix(Pu,o.coordinateSystem,o.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new Di),e[r].copy(n[r]);return this._count=t._count,this}clone(){return new i().copy(this)}},Hs=class extends xi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ya=new O,Ma=new O,Lu=new me,yr=new Gs,Jo=new _i,gc=new O,Du=new O,Lr=class extends hn{constructor(t=new We,e=new Hs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let r=1,o=e.count;r<o;r++)ya.fromBufferAttribute(e,r-1),Ma.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=ya.distanceTo(Ma);t.setAttribute("lineDistance",new he(n,1))}else Gt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.matrixWorld,o=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(r),Jo.radius+=o,t.ray.intersectsSphere(Jo)===!1)return;Lu.copy(r).invert(),yr.copy(t.ray).applyMatrix4(Lu);let l=o/r.getMaxScaleOnAxis(),c=l*l,h=this.isLineSegments?2:1,f=n.index,d=n.attributes.position;if(f!==null){let p=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let v=p,g=m-1;v<g;v+=h){let _=f.getX(v),y=f.getX(v+1),A=$o(this,t,yr,c,_,y,v);A&&e.push(A)}if(this.isLineLoop){let v=f.getX(m-1),g=f.getX(p),_=$o(this,t,yr,c,v,g,m-1);_&&e.push(_)}}else{let p=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let v=p,g=m-1;v<g;v+=h){let _=$o(this,t,yr,c,v,v+1,v);_&&e.push(_)}if(this.isLineLoop){let v=$o(this,t,yr,c,m-1,p,m-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=r.length;o<a;o++){let l=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=o}}}}};Dr=class extends ln{constructor(t=[],e=Si,n,r,o,a,l,c,h,f){super(t,e,n,r,o,a,l,c,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ws=class extends ln{constructor(t,e,n,r,o,a,l,c,h){super(t,e,n,r,o,a,l,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},vi=class extends ln{constructor(t,e,n=Wn,r,o,a,l=Oe,c=Oe,h,f=jn,u=1){if(f!==jn&&f!==ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,r,o,a,l,c,f,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Nr=class extends vi{constructor(t,e=Wn,n=Si,r,o,a=Oe,l=Oe,c,h=jn){let f={width:t,height:t,depth:1},u=[f,f,f,f,f,f];super(t,t,e,n,r,o,a,l,c,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ur=class extends ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ii=class i extends We{constructor(t=1,e=1,n=1,r=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:o,depthSegments:a};let l=this;r=Math.floor(r),o=Math.floor(o),a=Math.floor(a);let c=[],h=[],f=[],u=[],d=0,p=0;m("z","y","x",-1,-1,n,e,t,a,o,0),m("z","y","x",1,-1,n,e,-t,a,o,1),m("x","z","y",1,1,t,n,e,r,a,2),m("x","z","y",1,-1,t,n,-e,r,a,3),m("x","y","z",1,-1,t,e,n,r,o,4),m("x","y","z",-1,-1,t,e,-n,r,o,5),this.setIndex(c),this.setAttribute("position",new he(h,3)),this.setAttribute("normal",new he(f,3)),this.setAttribute("uv",new he(u,2));function m(v,g,_,y,A,M,R,b,x,S,C){let E=M/x,L=R/S,B=M/2,P=R/2,D=b/2,F=x+1,V=S+1,G=0,K=0,Y=new O;for(let tt=0;tt<V;tt++){let pt=tt*L-P;for(let Rt=0;Rt<F;Rt++){let q=Rt*E-B;Y[v]=q*y,Y[g]=pt*A,Y[_]=D,h.push(Y.x,Y.y,Y.z),Y[v]=0,Y[g]=0,Y[_]=b>0?1:-1,f.push(Y.x,Y.y,Y.z),u.push(Rt/x),u.push(1-tt/S),G+=1}}for(let tt=0;tt<S;tt++)for(let pt=0;pt<x;pt++){let Rt=d+pt+F*tt,q=d+pt+F*(tt+1),k=d+(pt+1)+F*(tt+1),nt=d+(pt+1)+F*tt;c.push(Rt,q,nt),c.push(q,k,nt),K+=6}l.addGroup(p,K,C),p+=K,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Fr=class i extends We{constructor(t=1,e=1,n=1,r=32,o=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:o,openEnded:a,thetaStart:l,thetaLength:c};let h=this;r=Math.floor(r),o=Math.floor(o);let f=[],u=[],d=[],p=[],m=0,v=[],g=n/2,_=0;y(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(f),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(d,3)),this.setAttribute("uv",new he(p,2));function y(){let M=new O,R=new O,b=0,x=(e-t)/n;for(let S=0;S<=o;S++){let C=[],E=S/o,L=E*(e-t)+t;for(let B=0;B<=r;B++){let P=B/r,D=P*c+l,F=Math.sin(D),V=Math.cos(D);R.x=L*F,R.y=-E*n+g,R.z=L*V,u.push(R.x,R.y,R.z),M.set(F,x,V).normalize(),d.push(M.x,M.y,M.z),p.push(P,1-E),C.push(m++)}v.push(C)}for(let S=0;S<r;S++)for(let C=0;C<o;C++){let E=v[C][S],L=v[C+1][S],B=v[C+1][S+1],P=v[C][S+1];(t>0||C!==0)&&(f.push(E,L,P),b+=3),(e>0||C!==o-1)&&(f.push(L,B,P),b+=3)}h.addGroup(_,b,0),_+=b}function A(M){let R=m,b=new It,x=new O,S=0,C=M===!0?t:e,E=M===!0?1:-1;for(let B=1;B<=r;B++)u.push(0,g*E,0),d.push(0,E,0),p.push(.5,.5),m++;let L=m;for(let B=0;B<=r;B++){let D=B/r*c+l,F=Math.cos(D),V=Math.sin(D);x.x=C*V,x.y=g*E,x.z=C*F,u.push(x.x,x.y,x.z),d.push(0,E,0),b.x=F*.5+.5,b.y=V*.5*E+.5,p.push(b.x,b.y),m++}for(let B=0;B<r;B++){let P=R+B,D=L+B;M===!0?f.push(D,D+1,P):f.push(D+1,D,P),S+=3}h.addGroup(_,S,M===!0?1:2),_+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Sa=class i extends We{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};let o=[],a=[];l(r),h(n),f(),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(o.slice(),3)),this.setAttribute("uv",new he(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function l(y){let A=new O,M=new O,R=new O;for(let b=0;b<e.length;b+=3)p(e[b+0],A),p(e[b+1],M),p(e[b+2],R),c(A,M,R,y)}function c(y,A,M,R){let b=R+1,x=[];for(let S=0;S<=b;S++){x[S]=[];let C=y.clone().lerp(M,S/b),E=A.clone().lerp(M,S/b),L=b-S;for(let B=0;B<=L;B++)B===0&&S===b?x[S][B]=C:x[S][B]=C.clone().lerp(E,B/L)}for(let S=0;S<b;S++)for(let C=0;C<2*(b-S)-1;C++){let E=Math.floor(C/2);C%2===0?(d(x[S][E+1]),d(x[S+1][E]),d(x[S][E])):(d(x[S][E+1]),d(x[S+1][E+1]),d(x[S+1][E]))}}function h(y){let A=new O;for(let M=0;M<o.length;M+=3)A.x=o[M+0],A.y=o[M+1],A.z=o[M+2],A.normalize().multiplyScalar(y),o[M+0]=A.x,o[M+1]=A.y,o[M+2]=A.z}function f(){let y=new O;for(let A=0;A<o.length;A+=3){y.x=o[A+0],y.y=o[A+1],y.z=o[A+2];let M=g(y)/2/Math.PI+.5,R=_(y)/Math.PI+.5;a.push(M,1-R)}m(),u()}function u(){for(let y=0;y<a.length;y+=6){let A=a[y+0],M=a[y+2],R=a[y+4],b=Math.max(A,M,R),x=Math.min(A,M,R);b>.9&&x<.1&&(A<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),R<.2&&(a[y+4]+=1))}}function d(y){o.push(y.x,y.y,y.z)}function p(y,A){let M=y*3;A.x=t[M+0],A.y=t[M+1],A.z=t[M+2]}function m(){let y=new O,A=new O,M=new O,R=new O,b=new It,x=new It,S=new It;for(let C=0,E=0;C<o.length;C+=9,E+=6){y.set(o[C+0],o[C+1],o[C+2]),A.set(o[C+3],o[C+4],o[C+5]),M.set(o[C+6],o[C+7],o[C+8]),b.set(a[E+0],a[E+1]),x.set(a[E+2],a[E+3]),S.set(a[E+4],a[E+5]),R.copy(y).add(A).add(M).divideScalar(3);let L=g(R);v(b,E+0,y,L),v(x,E+2,A,L),v(S,E+4,M,L)}}function v(y,A,M,R){R<0&&y.x===1&&(a[A]=y.x-1),M.x===0&&M.z===0&&(a[A]=R/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function _(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Gt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),o=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),o+=n.distanceTo(r),e.push(o),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,o=n.length,a;e?a=e:a=t*n[o-1];let l=0,c=o-1,h;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),h=n[r]-a,h<0)l=r+1;else if(h>0)c=r-1;else{c=r;break}if(r=c,n[r]===a)return r/(o-1);let f=n[r],d=n[r+1]-f,p=(a-f)/d;return(r+p)/(o-1)}getTangent(t,e){let r=t-1e-4,o=t+1e-4;r<0&&(r=0),o>1&&(o=1);let a=this.getPoint(r),l=this.getPoint(o),c=e||(a.isVector2?new It:new O);return c.copy(l).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,r=[],o=[],a=[],l=new O,c=new me;for(let p=0;p<=t;p++){let m=p/t;r[p]=this.getTangentAt(m,new O)}o[0]=new O,a[0]=new O;let h=Number.MAX_VALUE,f=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);f<=h&&(h=f,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),d<=h&&n.set(0,0,1),l.crossVectors(r[0],n).normalize(),o[0].crossVectors(r[0],l),a[0].crossVectors(r[0],o[0]);for(let p=1;p<=t;p++){if(o[p]=o[p-1].clone(),a[p]=a[p-1].clone(),l.crossVectors(r[p-1],r[p]),l.length()>Number.EPSILON){l.normalize();let m=Math.acos(se(r[p-1].dot(r[p]),-1,1));o[p].applyMatrix4(c.makeRotationAxis(l,m))}a[p].crossVectors(r[p],o[p])}if(e===!0){let p=Math.acos(se(o[0].dot(o[t]),-1,1));p/=t,r[0].dot(l.crossVectors(o[0],o[t]))>0&&(p=-p);for(let m=1;m<=t;m++)o[m].applyMatrix4(c.makeRotationAxis(r[m],p*m)),a[m].crossVectors(r[m],o[m])}return{tangents:r,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Xs=class extends wn{constructor(t=0,e=0,n=1,r=1,o=0,a=Math.PI*2,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=o,this.aEndAngle=a,this.aClockwise=l,this.aRotation=c}getPoint(t,e=new It){let n=e,r=Math.PI*2,o=this.aEndAngle-this.aStartAngle,a=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=r;for(;o>r;)o-=r;o<Number.EPSILON&&(a?o=0:o=r),this.aClockwise===!0&&!a&&(o===r?o=-r:o=o-r);let l=this.aStartAngle+t*o,c=this.aX+this.xRadius*Math.cos(l),h=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=h-this.aY;c=d*f-p*u+this.aX,h=d*u+p*f+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ba=class extends Xs{constructor(t,e,n,r,o,a){super(t,e,n,n,r,o,a),this.isArcCurve=!0,this.type="ArcCurve"}};Nu=new O,Uu=new O,_c=new ah,xc=new ah,vc=new ah,qs=class extends wn{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new O){let n=e,r=this.points,o=r.length,a=(o-(this.closed?0:1))*t,l=Math.floor(a),c=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/o)+1)*o:c===0&&l===o-1&&(l=o-2,c=1);let h,f;this.closed||l>0?h=r[(l-1)%o]:(Uu.subVectors(r[0],r[1]).add(r[0]),h=Uu);let u=r[l%o],d=r[(l+1)%o];if(this.closed||l+2<o?f=r[(l+2)%o]:(Nu.subVectors(r[o-1],r[o-2]).add(r[o-1]),f=Nu),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(h.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(f),p);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),_c.initNonuniformCatmullRom(h.x,u.x,d.x,f.x,m,v,g),xc.initNonuniformCatmullRom(h.y,u.y,d.y,f.y,m,v,g),vc.initNonuniformCatmullRom(h.z,u.z,d.z,f.z,m,v,g)}else this.curveType==="catmullrom"&&(_c.initCatmullRom(h.x,u.x,d.x,f.x,this.tension),xc.initCatmullRom(h.y,u.y,d.y,f.y,this.tension),vc.initCatmullRom(h.z,u.z,d.z,f.z,this.tension));return n.set(_c.calc(c),xc.calc(c),vc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new O().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Or=class extends wn{constructor(t=new It,e=new It,n=new It,r=new It){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new It){let n=e,r=this.v0,o=this.v1,a=this.v2,l=this.v3;return n.set(br(t,r.x,o.x,a.x,l.x),br(t,r.y,o.y,a.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ta=class extends wn{constructor(t=new O,e=new O,n=new O,r=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new O){let n=e,r=this.v0,o=this.v1,a=this.v2,l=this.v3;return n.set(br(t,r.x,o.x,a.x,l.x),br(t,r.y,o.y,a.y,l.y),br(t,r.z,o.z,a.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Br=class extends wn{constructor(t=new It,e=new It){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new It){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new It){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wa=class extends wn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zr=class extends wn{constructor(t=new It,e=new It,n=new It){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new It){let n=e,r=this.v0,o=this.v1,a=this.v2;return n.set(Sr(t,r.x,o.x,a.x),Sr(t,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kr=class extends wn{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,r=this.v0,o=this.v1,a=this.v2;return n.set(Sr(t,r.x,o.x,a.x),Sr(t,r.y,o.y,a.y),Sr(t,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gr=class extends wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new It){let n=e,r=this.points,o=(r.length-1)*t,a=Math.floor(o),l=o-a,c=r[a===0?a:a-1],h=r[a],f=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Fu(l,c.x,h.x,f.x,u.x),Fu(l,c.y,h.y,f.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new It().fromArray(r))}return this}},wc=Object.freeze({__proto__:null,ArcCurve:ba,CatmullRomCurve3:qs,CubicBezierCurve:Or,CubicBezierCurve3:Ta,EllipseCurve:Xs,LineCurve:Br,LineCurve3:wa,QuadraticBezierCurve:zr,QuadraticBezierCurve3:kr,SplineCurve:Gr}),Aa=class extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),r=this.getCurveLengths(),o=0;for(;o<r.length;){if(r[o]>=n){let a=r[o]-n,l=this.curves[o],c=l.getLength(),h=c===0?0:1-a/c;return l.getPointAt(h,e)}o++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let r=0,o=this.curves;r<o.length;r++){let a=o[r],l=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(l);for(let h=0;h<c.length;h++){let f=c[h];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(new wc[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Vr=class extends Aa{constructor(t){super(),this.type="Path",this.currentPoint=new It,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Br(this.currentPoint.clone(),new It(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){let o=new zr(this.currentPoint.clone(),new It(t,e),new It(n,r));return this.curves.push(o),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,o,a){let l=new Or(this.currentPoint.clone(),new It(t,e),new It(n,r),new It(o,a));return this.curves.push(l),this.currentPoint.set(o,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Gr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,o,a){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+l,e+c,n,r,o,a),this}absarc(t,e,n,r,o,a){return this.absellipse(t,e,n,n,r,o,a),this}ellipse(t,e,n,r,o,a,l,c){let h=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+h,e+f,n,r,o,a,l,c),this}absellipse(t,e,n,r,o,a,l,c){let h=new Xs(t,e,n,r,o,a,l,c);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let f=h.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},yi=class extends Vr{constructor(t){super(t),this.uuid=nr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(new Vr().fromJSON(r))}return this}};Rc=class{static triangulate(t,e,n=2){return Cp(t,e,n)}},Ls=class i{static area(t){let e=t.length,n=0;for(let r=e-1,o=0;o<e;r=o++)n+=t[r].x*t[o].y-t[o].x*t[r].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],o=[];Bu(t),zu(n,t);let a=t.length;e.forEach(Bu);for(let c=0;c<e.length;c++)r.push(a),a+=e[c].length,zu(n,e[c]);let l=Rc.triangulate(n,r);for(let c=0;c<l.length;c+=3)o.push(l.slice(c,c+3));return o}};Zs=class i extends Sa{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ni=class i extends We{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let o=t/2,a=e/2,l=Math.floor(n),c=Math.floor(r),h=l+1,f=c+1,u=t/l,d=e/c,p=[],m=[],v=[],g=[];for(let _=0;_<f;_++){let y=_*d-a;for(let A=0;A<h;A++){let M=A*u-o;m.push(M,-y,0),v.push(0,0,1),g.push(A/l),g.push(1-_/c)}}for(let _=0;_<c;_++)for(let y=0;y<l;y++){let A=y+h*_,M=y+h*(_+1),R=y+1+h*(_+1),b=y+1+h*_;p.push(A,M,b),p.push(M,R,b)}this.setIndex(p),this.setAttribute("position",new he(m,3)),this.setAttribute("normal",new he(v,3)),this.setAttribute("uv",new he(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Js=class i extends We{constructor(t=.5,e=1,n=32,r=1,o=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:o,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let l=[],c=[],h=[],f=[],u=t,d=(e-t)/r,p=new O,m=new It;for(let v=0;v<=r;v++){for(let g=0;g<=n;g++){let _=o+g/n*a;p.x=u*Math.cos(_),p.y=u*Math.sin(_),c.push(p.x,p.y,p.z),h.push(0,0,1),m.x=(p.x/e+1)/2,m.y=(p.y/e+1)/2,f.push(m.x,m.y)}u+=d}for(let v=0;v<r;v++){let g=v*(n+1);for(let _=0;_<n;_++){let y=_+g,A=y,M=y+n+1,R=y+n+2,b=y+1;l.push(A,M,b),l.push(M,R,b)}}this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ui=class i extends We{constructor(t=new yi([new It(0,.5),new It(-.5,-.5),new It(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],r=[],o=[],a=[],l=0,c=0;if(Array.isArray(t)===!1)h(t);else for(let f=0;f<t.length;f++)h(t[f]),this.addGroup(l,c,f),l+=c,c=0;this.setIndex(n),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(o,3)),this.setAttribute("uv",new he(a,2));function h(f){let u=r.length/3,d=f.extractPoints(e),p=d.shape,m=d.holes;Ls.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,_=m.length;g<_;g++){let y=m[g];Ls.isClockWise(y)===!0&&(m[g]=y.reverse())}let v=Ls.triangulateShape(p,m);for(let g=0,_=m.length;g<_;g++){let y=m[g];p=p.concat(y)}for(let g=0,_=p.length;g<_;g++){let y=p[g];r.push(y.x,y.y,0),o.push(0,0,1),a.push(y.x,y.y)}for(let g=0,_=v.length;g<_;g++){let y=v[g],A=y[0]+u,M=y[1]+u,R=y[2]+u;n.push(A,M,R),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return qp(e,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}return new i(n,t.curveSegments)}};Fi=class i extends We{constructor(t=1,e=32,n=16,r=0,o=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:o,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+l,Math.PI),h=0,f=[],u=new O,d=new O,p=[],m=[],v=[],g=[];for(let _=0;_<=n;_++){let y=[],A=_/n,M=a+A*l,R=t*Math.cos(M),b=Math.sqrt(t*t-R*R),x=0;_===0&&a===0?x=.5/e:_===n&&c===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let C=S/e,E=r+C*o;u.x=-b*Math.cos(E),u.y=R,u.z=b*Math.sin(E),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(C+x,1-A),y.push(h++)}f.push(y)}for(let _=0;_<n;_++)for(let y=0;y<e;y++){let A=f[_][y+1],M=f[_][y],R=f[_+1][y],b=f[_+1][y+1];(_!==0||a>0)&&p.push(A,M,b),(_!==n-1||c<Math.PI)&&p.push(M,R,b)}this.setIndex(p),this.setAttribute("position",new he(m,3)),this.setAttribute("normal",new he(v,3)),this.setAttribute("uv",new he(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},un=class i extends We{constructor(t=1,e=.4,n=12,r=48,o=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:o,thetaStart:a,thetaLength:l},n=Math.floor(n),r=Math.floor(r);let c=[],h=[],f=[],u=[],d=new O,p=new O,m=new O;for(let v=0;v<=n;v++){let g=a+v/n*l;for(let _=0;_<=r;_++){let y=_/r*o;p.x=(t+e*Math.cos(g))*Math.cos(y),p.y=(t+e*Math.cos(g))*Math.sin(y),p.z=e*Math.sin(g),h.push(p.x,p.y,p.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),m.subVectors(p,d).normalize(),f.push(m.x,m.y,m.z),u.push(_/r),u.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=r;g++){let _=(r+1)*v+g-1,y=(r+1)*(v-1)+g-1,A=(r+1)*(v-1)+g,M=(r+1)*v+g;c.push(_,y,M),c.push(y,A,M)}this.setIndex(c),this.setAttribute("position",new he(h,3)),this.setAttribute("normal",new he(f,3)),this.setAttribute("uv",new he(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},qr=class i extends We{constructor(t=new kr(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,n=1,r=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:o};let a=t.computeFrenetFrames(e,o);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new O,c=new O,h=new It,f=new O,u=[],d=[],p=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(d,3)),this.setAttribute("uv",new he(p,2));function v(){for(let A=0;A<e;A++)g(A);g(o===!1?e:0),y(),_()}function g(A){f=t.getPointAt(A/e,f);let M=a.normals[A],R=a.binormals[A];for(let b=0;b<=r;b++){let x=b/r*Math.PI*2,S=Math.sin(x),C=-Math.cos(x);c.x=C*M.x+S*R.x,c.y=C*M.y+S*R.y,c.z=C*M.z+S*R.z,c.normalize(),d.push(c.x,c.y,c.z),l.x=f.x+n*c.x,l.y=f.y+n*c.y,l.z=f.z+n*c.z,u.push(l.x,l.y,l.z)}}function _(){for(let A=1;A<=e;A++)for(let M=1;M<=r;M++){let R=(r+1)*(A-1)+(M-1),b=(r+1)*A+(M-1),x=(r+1)*A+M,S=(r+1)*(A-1)+M;m.push(R,b,S),m.push(b,x,S)}}function y(){for(let A=0;A<=e;A++)for(let M=0;M<=r;M++)h.x=A/e,h.y=M/r,p.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new wc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};Bf={clone:us,merge:nn},Zp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ln=class extends xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zp,this.fragmentShader=Jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=us(t.uniforms),this.uniformsGroups=Yp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new Ht().setHex(r.value);break;case"v2":this.uniforms[n].value=new It().fromArray(r.value);break;case"v3":this.uniforms[n].value=new O().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Re().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Xt().fromArray(r.value);break;case"m4":this.uniforms[n].value=new me().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ea=class extends Ln{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ss=class extends xi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wl,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ra=class extends xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ca=class extends xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Oi=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],o=e[n-1];n:{t:{let a;e:{i:if(!(t<r)){for(let l=n+2;;){if(r===void 0){if(t<o)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(o=r,r=e[++n],t<r)break t}a=e.length;break e}if(!(t>=o)){let l=e[1];t<l&&(n=2,o=l);for(let c=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=o,o=e[--n-1],t>=o)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(r=e[n],o=e[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,r)}return this.interpolate_(n,o,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,o=t*r;for(let a=0;a!==r;++a)e[a]=n[o+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ia=class extends Oi{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sc,endingEnd:Sc}}intervalChanged_(t,e,n){let r=this.parameterPositions,o=t-2,a=t+1,l=r[o],c=r[a];if(l===void 0)switch(this.getSettings_().endingStart){case bc:o=t,l=2*e-n;break;case Tc:o=r.length-2,l=e+r[o]-r[o+1];break;default:o=t,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case bc:a=t,c=2*n-e;break;case Tc:a=1,c=n+r[1]-r[0];break;default:a=t-1,c=e}let h=(n-e)*.5,f=this.valueSize;this._weightPrev=h/(e-l),this._weightNext=h/(c-n),this._offsetPrev=o*f,this._offsetNext=a*f}interpolate_(t,e,n,r){let o=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,h=c-l,f=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(n-e)/(r-e),v=m*m,g=v*m,_=-d*g+2*d*v-d*m,y=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*m+1,A=(-1-p)*g+(1.5+p)*v+.5*m,M=p*g-p*v;for(let R=0;R!==l;++R)o[R]=_*a[f+R]+y*a[h+R]+A*a[c+R]+M*a[u+R];return o}},Pa=class extends Oi{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let o=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,h=c-l,f=(n-e)/(r-e),u=1-f;for(let d=0;d!==l;++d)o[d]=a[h+d]*u+a[c+d]*f;return o}},La=class extends Oi{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Da=class extends Oi{interpolate_(t,e,n,r){let o=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,h=c-l,f=this.inTangents,u=this.outTangents;if(!f||!u){let m=(n-e)/(r-e),v=1-m;for(let g=0;g!==l;++g)o[g]=a[h+g]*v+a[c+g]*m;return o}let d=l*2,p=t-1;for(let m=0;m!==l;++m){let v=a[h+m],g=a[c+m],_=p*d+m*2,y=u[_],A=u[_+1],M=t*d+m*2,R=f[M],b=f[M+1],x=Kp(n,e,y,R,r);o[m]=zf(x,v,A,b,g)}return o}};An=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Rs(e,this.TimeBufferType),this.values=Rs(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Rs(t.times,Array),values:Rs(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),jo(t.settings)&&(n.settings={inTangents:Rs(t.settings.inTangents,Array),outTangents:Rs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new La(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Da(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Tr:e=this.InterpolantFactoryMethodDiscrete;break;case pa:e=this.InterpolantFactoryMethodLinear;break;case ia:e=this.InterpolantFactoryMethodSmooth;break;case Mc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Gt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Tr;case this.InterpolantFactoryMethodLinear:return pa;case this.InterpolantFactoryMethodSmooth:return ia;case this.InterpolantFactoryMethodBezier:return Mc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t;jo(this.settings)&&(Gu(this.settings.inTangents,t),Gu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;jo(this.settings)&&(Vu(this.settings.inTangents,t),Vu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,r=n.length,o=0,a=r-1;for(;o!==r&&n[o]<t;)++o;for(;a!==-1&&n[a]>e;)--a;if(++a,o!==0||a!==r){o>=a&&(a=Math.max(a,1),o=a-1);let l=this.getValueSize();this.times=n.slice(o,a),this.values=this.values.slice(o*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,o=n.length;o===0&&(kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==o;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){kt("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(a!==null&&a>c){kt("KeyframeTrack: Out of order keys.",this,l,c,a),t=!1;break}a=c}if(r!==void 0&&Qd(r))for(let l=0,c=r.length;l!==c;++l){let h=r[l];if(isNaN(h)){kt("KeyframeTrack: Value is not a valid number.",this,l,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ia,o=t.length-1,a=1;for(let l=1;l<o;++l){let c=!1,h=t[l],f=t[l+1];if(h!==f&&(l!==1||h!==t[0]))if(r)c=!0;else{let u=l*n,d=u-n,p=u+n;for(let m=0;m!==n;++m){let v=e[u+m];if(v!==e[d+m]||v!==e[p+m]){c=!0;break}}}if(c){if(l!==a){t[a]=t[l];let u=l*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++a}}if(o>0){t[a]=t[o];for(let l=o*n,c=a*n,h=0;h!==n;++h)e[c+h]=e[l+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,jo(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=pa;Bi=class extends An{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Tr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;Na=class extends An{constructor(t,e,n,r){super(t,e,n,r)}};Na.prototype.ValueTypeName="color";Ua=class extends An{constructor(t,e,n,r){super(t,e,n,r)}};Ua.prototype.ValueTypeName="number";Fa=class extends Oi{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let o=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(n-e)/(r-e),h=t*l;for(let f=h+l;h!==f;h+=4)ei.slerpFlat(o,0,a,h-l,a,h,c);return o}},Yr=class extends An{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new Fa(this.times,this.values,this.getValueSize(),t)}};Yr.prototype.ValueTypeName="quaternion";Yr.prototype.InterpolantFactoryMethodSmooth=void 0;zi=class extends An{constructor(t,e,n){super(t,e,n)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Tr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;Oa=class extends An{constructor(t,e,n,r){super(t,e,n,r)}};Oa.prototype.ValueTypeName="vector";Ba=class{constructor(t,e,n){let r=this,o=!1,a=0,l=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){l++,o===!1&&r.onStart!==void 0&&r.onStart(f,a,l),o=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,l),a===l&&(o=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,u){return h.push(f,u),this},this.removeHandler=function(f){let u=h.indexOf(f);return u!==-1&&h.splice(u,2),this},this.getHandler=function(f){for(let u=0,d=h.length;u<d;u+=2){let p=h[u],m=h[u+1];if(p.global&&(p.lastIndex=0),p.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kf=new Ba,za=class{constructor(t){this.manager=t!==void 0?t:kf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,o){n.load(t,r,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};za.DEFAULT_MATERIAL_NAME="__DEFAULT";$s=class extends hn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},rs=class extends $s{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},yc=new me,Hu=new O,Wu=new O,Zr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Di,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Hu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hu),Wu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){yc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(yc,t.coordinateSystem,t.reversedDepth);let o=this._frameExtents,a=r?r.z/o.x:1,l=r?r.w/o.y:1,c=r?r.x/o.x:0,h=r?r.y/o.y:0;t.coordinateSystem===Ns||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+h,0,0,.5,.5,0,0,0,1),e.multiply(yc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ta=new O,ea=new ei,$n=new O,Jr=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ta,ea,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ta,ea,$n.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let r=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ta,ea,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ta,ea,$n.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Pi=new O,Xu=new It,qu=new It,mn=class extends Jr{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ma*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Yl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ma*2*Math.atan(Math.tan(Yl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z)}getViewSize(t,e){return this.getViewBounds(t,Xu,qu),e.subVectors(qu,Xu)}setViewOffset(t,e,n,r,o,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Yl*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,o=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;o+=a.offsetX*r/c,e-=a.offsetY*n/h,r*=a.width/c,n*=a.height/h}let l=this.filmOffset;l!==0&&(o+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Cc=class extends Zr{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0}},Ks=class extends $s{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Cc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Hn=class extends Jr{constructor(t=-1,e=1,n=1,r=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,o=n-t,a=n+t,l=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=h*this.view.offsetX,a=o+h*this.view.width,l-=f*this.view.offsetY,c=l-f*this.view.height}this.projectionMatrix.makeOrthographic(o,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ic=class extends Zr{constructor(){super(new Hn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mi=class extends $s{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new Ic}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Cs=-90,Is=1,Qs=class extends hn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new mn(Cs,Is,t,e);r.layers=this.layers,this.add(r);let o=new mn(Cs,Is,t,e);o.layers=this.layers,this.add(o);let a=new mn(Cs,Is,t,e);a.layers=this.layers,this.add(a);let l=new mn(Cs,Is,t,e);l.layers=this.layers,this.add(l);let c=new mn(Cs,Is,t,e);c.layers=this.layers,this.add(c);let h=new mn(Cs,Is,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,o,a,l,c]=e;for(let h of e)this.remove(h);if(t===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ns)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[o,a,l,c,h,f]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,1,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(u,d,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ka=class extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},ch="\\[\\]\\.:\\/",Qp=new RegExp("["+ch+"]","g"),hh="[^"+ch+"]",jp="[^"+ch.replace("\\.","")+"]",tm=/((?:WC+[\/:])*)/.source.replace("WC",hh),em=/(WCOD+)?/.source.replace("WCOD",jp),nm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hh),im=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hh),sm=new RegExp("^"+tm+em+nm+im+"$"),rm=["material","materials","bones","map"],na=["__proto__","constructor","prototype"],Pc=class{constructor(t,e,n){let r=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,o=n.length;r!==o;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Qp,"")}static parseTrackName(t){let e=sm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let o=n.nodeName.substring(r+1);rm.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(o){for(let a=0;a<o.length;a++){let l=o[a];if(l.name===e||l.uuid===e)return l;let c=n(l.children);if(c)return c}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,o=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(na.includes(n)||na.includes(e.objectIndex)||na.includes(r)||na.includes(o)){kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===h){h=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[r];if(a===void 0){let h=e.nodeName;kt("PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}if(a[o]===void 0){kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=o}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=Pc;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Cv=new Float32Array(1),Yu=new me,$r=class{constructor(t,e,n=0,r=1/0){this.ray=new Gs(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new Os,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):kt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Yu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yu),this}intersectObject(t,e=!0,n=[]){return Lc(t,this,n,e),n.sort(Zu),n}intersectObjects(t,e=!0,n=[]){for(let r=0,o=t.length;r<o;r++)Lc(t[r],this,n,e);return n.sort(Zu),n}};Dc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){let o=this.elements;return o[0]=t,o[2]=e,o[1]=n,o[3]=r,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function ld(){let i=null,t=!1,e=null,n=null;function r(o,a){n=i.requestAnimationFrame(r),e(o,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function pm(i){let t=new WeakMap;function e(c,h){let f=c.array,u=c.usage,d=f.byteLength,p=i.createBuffer();i.bindBuffer(h,p),i.bufferData(h,f,u),c.onUploadCallback();let m;if(f instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)m=i.HALF_FLOAT;else if(f instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)m=i.SHORT;else if(f instanceof Uint32Array)m=i.UNSIGNED_INT;else if(f instanceof Int32Array)m=i.INT;else if(f instanceof Int8Array)m=i.BYTE;else if(f instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,h,f){let u=h.array,d=h.updateRanges;if(i.bindBuffer(f,c),d.length===0)i.bufferSubData(f,0,u);else{d.sort(r);let p=0;for(let m=1;m<d.length;m++){let v=d[p],g=d[m];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++p,d[p]=g)}d.length=p+1;for(let m=0,v=d.length;m<v;m++){let g=d[m];i.bufferSubData(f,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function r(c,h){return c.start-h.start}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=t.get(c);h&&(i.deleteBuffer(h.buffer),t.delete(c))}function l(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=t.get(c);(!u||u.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let f=t.get(c);if(f===void 0)t.set(c,e(c,h));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,c,h),f.version=c.version}}return{get:o,remove:a,update:l}}function Il(i,t,e){return new lo(i,{minFilter:cs,generateMipmaps:t,type:Xn,colorSpace:wr,depthBuffer:e})}function sr(i,t,e){return new Ln({name:i,uniforms:t,vertexShader:Kt.cube_vert,fragmentShader:e,side:fn,blending:as,depthTest:!1,depthWrite:!1})}function Gf(i){return sr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vf(i){return sr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function $g(){return sr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function Qg(i,t,e,n,r,o){let a=new Ht(0),l=r===!0?0:1,c,h,f=null,u=0,d=null,p=new WeakMap,m=null;function v(R){let b=R.isScene===!0?R.background:null;if(b&&b.isTexture){let x=b.mapping;(x===Si||x===Gi||x===Qr||x===jr)&&R.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(R):b=t.get(b)}return b}function g(R){let b=R.background,x=p.get(R);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(R,x));let S=R.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==S){let C=b.image;if(!(C&&(b.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;m===null&&(m=new mh(i)),x.renderTarget=m.fromTexture(b,S,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function _(R){let b=!1,x=v(R);x===null?A(a,l):x&&x.isColor&&(A(x,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(R,b){let x=v(b);x&&x.isCubeTexture?(h===void 0&&(h=new gn(new ii(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:us(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Kg.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(cd),h.material.toneMapped=le.getTransfer(x.colorSpace)!==ye,(f!==x||u!==x.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=x,u=x.version,d=i.toneMapping),h.layers.enableAll(),R.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new gn(new Ni(2,2),new Ln({name:"BackgroundMaterial",uniforms:us(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=le.getTransfer(x.colorSpace)!==ye,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null))}function A(R,b){R.getRGB(El,lh(i)),e.buffers.color.setClear(El.r,El.g,El.b,b,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(R,b=1){a.set(R),l=b,A(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,A(a,l)},render:_,addToRenderList:y,dispose:M}}function jg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),o=r,a=!1;function l(L,B,P,D,F){let V=!1,G=u(L,D,P,B);o!==G&&(o=G,h(o.object)),V=p(L,D,P,F),V&&m(L,D,P,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,M(L,B,P,D),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return i.createVertexArray()}function h(L){return i.bindVertexArray(L)}function f(L){return i.deleteVertexArray(L)}function u(L,B,P,D){let F=D.wireframe===!0,V=n[B.id];V===void 0&&(V={},n[B.id]=V);let G=L.isInstancedMesh===!0?L.id:0,K=V[G];K===void 0&&(K={},V[G]=K);let Y=K[P.id];Y===void 0&&(Y={},K[P.id]=Y);let tt=Y[F];return tt===void 0&&(tt=d(c()),Y[F]=tt),tt}function d(L){let B=[],P=[],D=[];for(let F=0;F<e;F++)B[F]=0,P[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:P,attributeDivisors:D,object:L,attributes:{},index:null}}function p(L,B,P,D){let F=o.attributes,V=B.attributes,G=0,K=P.getAttributes();for(let Y in K)if(K[Y].location>=0){let pt=F[Y],Rt=V[Y];if(Rt===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(Rt=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(Rt=L.instanceColor)),pt===void 0||pt.attribute!==Rt||Rt&&pt.data!==Rt.data)return!0;G++}return o.attributesNum!==G||o.index!==D}function m(L,B,P,D){let F={},V=B.attributes,G=0,K=P.getAttributes();for(let Y in K)if(K[Y].location>=0){let pt=V[Y];pt===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(pt=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(pt=L.instanceColor));let Rt={};Rt.attribute=pt,pt&&pt.data&&(Rt.data=pt.data),F[Y]=Rt,G++}o.attributes=F,o.attributesNum=G,o.index=D}function v(){let L=o.newAttributes;for(let B=0,P=L.length;B<P;B++)L[B]=0}function g(L){_(L,0)}function _(L,B){let P=o.newAttributes,D=o.enabledAttributes,F=o.attributeDivisors;P[L]=1,D[L]===0&&(i.enableVertexAttribArray(L),D[L]=1),F[L]!==B&&(i.vertexAttribDivisor(L,B),F[L]=B)}function y(){let L=o.newAttributes,B=o.enabledAttributes;for(let P=0,D=B.length;P<D;P++)B[P]!==L[P]&&(i.disableVertexAttribArray(P),B[P]=0)}function A(L,B,P,D,F,V,G){G===!0?i.vertexAttribIPointer(L,B,P,F,V):i.vertexAttribPointer(L,B,P,D,F,V)}function M(L,B,P,D){v();let F=D.attributes,V=P.getAttributes(),G=B.defaultAttributeValues;for(let K in V){let Y=V[K];if(Y.location>=0){let tt=F[K];if(tt===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(tt=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(tt=L.instanceColor)),tt!==void 0){let pt=tt.normalized,Rt=tt.itemSize,q=t.get(tt);if(q===void 0)continue;let k=q.buffer,nt=q.type,rt=q.bytesPerElement,ut=nt===i.INT||nt===i.UNSIGNED_INT||tt.gpuType===Va;if(tt.isInterleavedBufferAttribute){let st=tt.data,ct=st.isInterleavedBuffer===!0?st.stride:st.itemSize,et=tt.offset;if(st.isInstancedInterleavedBuffer||st.isInstancedBufferAttribute){for(let yt=0;yt<Y.locationSize;yt++)_(Y.location+yt,st.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let yt=0;yt<Y.locationSize;yt++)g(Y.location+yt);i.bindBuffer(i.ARRAY_BUFFER,k);for(let yt=0;yt<Y.locationSize;yt++)A(Y.location+yt,Rt/Y.locationSize,nt,pt,ct*rt,(et+Rt/Y.locationSize*yt)*rt,ut)}else{if(tt.isInstancedBufferAttribute){for(let st=0;st<Y.locationSize;st++)_(Y.location+st,tt.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let st=0;st<Y.locationSize;st++)g(Y.location+st);i.bindBuffer(i.ARRAY_BUFFER,k);for(let st=0;st<Y.locationSize;st++)A(Y.location+st,Rt/Y.locationSize,nt,pt,Rt*rt,Rt/Y.locationSize*st*rt,ut)}}else if(G!==void 0){let pt=G[K];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(Y.location,pt);break;case 3:i.vertexAttrib3fv(Y.location,pt);break;case 4:i.vertexAttrib4fv(Y.location,pt);break;default:i.vertexAttrib1fv(Y.location,pt)}}}}y()}function R(){C();for(let L in n){let B=n[L];for(let P in B){let D=B[P];for(let F in D){let V=D[F];for(let G in V)f(V[G].object),delete V[G];delete D[F]}}delete n[L]}}function b(L){if(n[L.id]===void 0)return;let B=n[L.id];for(let P in B){let D=B[P];for(let F in D){let V=D[F];for(let G in V)f(V[G].object),delete V[G];delete D[F]}}delete n[L.id]}function x(L){for(let B in n){let P=n[B];for(let D in P){let F=P[D];if(F[L.id]===void 0)continue;let V=F[L.id];for(let G in V)f(V[G].object),delete V[G];delete F[L.id]}}}function S(L){for(let B in n){let P=n[B],D=L.isInstancedMesh===!0?L.id:0,F=P[D];if(F!==void 0){for(let V in F){let G=F[V];for(let K in G)f(G[K].object),delete G[K];delete F[V]}delete P[D],Object.keys(P).length===0&&delete n[B]}}}function C(){E(),a=!0,o!==r&&(o=r,h(o.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:C,resetDefaultState:E,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function t_(i,t,e){let n;function r(c){n=c}function o(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function l(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let p=0;p<f;p++)d+=h[p];e.update(d,n,1)}this.setMode=r,this.render=o,this.renderInstances=a,this.renderMultiDraw=l}function e_(i,t,e,n){let r;function o(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(x){return!(x!==qn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let S=x===Xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==_n&&x!==dn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",f=c(h);f!==h&&(Gt("WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:y,maxVaryings:A,maxFragmentUniforms:M,maxSamples:R,samples:b}}function n_(i){let t=this,e=null,n=0,r=!1,o=!1,a=new Tn,l=new Xt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||r;return r=d,n=u.length,p},this.beginShadows=function(){o=!0,f(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,d){e=f(u,d,0)},this.setState=function(u,d,p){let m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,_=i.get(u);if(!r||m===null||m.length===0||o&&!g)o?f(null):h();else{let y=o?0:n,A=y*4,M=_.clippingState||null;c.value=M,M=f(m,d,A,p);for(let R=0;R!==A;++R)M[R]=e[R];_.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(u,d,p,m){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=c.value,m!==!0||g===null){let _=p+v*4,y=d.matrixWorldInverse;l.getNormalMatrix(y),(g===null||g.length<_)&&(g=new Float32Array(_));for(let A=0,M=p;A!==v;++A,M+=4)a.copy(u[A]).applyMatrix4(y,l),a.normal.toArray(g,M),g[M+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function l_(){return sr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hd}u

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
	`)}function c_(){return sr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ud}},`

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
	`)}function h_(){return sr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${s_}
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
	`)}function u_(i){let t=new WeakMap,e=new WeakMap,n=null;function r(d,p=!1){return d==null?null:p?a(d):o(d)}function o(d){if(d&&d.isTexture){let p=d.mapping;if(p===Qr||p===jr)if(t.has(d)){let m=t.get(d).texture;return l(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let v=new lo(m.height);return v.fromEquirectangularTexture(i,d),t.set(d,v),d.addEventListener("dispose",h),l(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,m=p===Qr||p===jr,v=p===Si||p===Gi;if(m||v){let g=e.get(d),_=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return n===null&&(n=new Pl(i)),g=m?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let y=d.image;return m&&y&&y.height>0||v&&y&&c(y)?(n===null&&(n=new Pl(i)),g=m?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",f),g.texture):null}}}return d}function l(d,p){return p===Qr?d.mapping=Si:p===jr&&(d.mapping=Gi),d}function c(d){let p=0,m=6;for(let v=0;v<m;v++)d[v]!==void 0&&p++;return p===m}function h(d){let p=d.target;p.removeEventListener("dispose",h);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function f(d){let p=d.target;p.removeEventListener("dispose",f);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:u}}function f_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&Qn("WebGLRenderer: "+n+" extension not supported."),r}}}function d_(i,t,e,n){let r={},o=new WeakMap,a=new FinalizationRegistry(m=>delete r[m]);function l(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",l),delete r[m.id],a.unregister(m);let v=o.get(m);v&&(t.remove(v),o.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function h(m,v){return r[v.id]!==void 0||(v.addEventListener("dispose",l),r[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function f(m){let v=m.attributes;for(let g in v)t.update(v[g],i.ARRAY_BUFFER)}function u(m){let v=m.index,g=m.attributes.position,_=0;if(g===void 0)return;let y=v!==null?v.count:g.count-1,A=g.count>=65535?ks:zs,M=new A(Math.ceil(y/3)*6,1),R=M.array;if(v!==null){let x=v.array;_=v.version;for(let S=0,C=0;S<y;S+=3){let E=x[S+0],L=x[S+1],B=x[S+2];R[C++]=E,R[C++]=L,R[C++]=L,R[C++]=B,R[C++]=B,R[C++]=E}}else{_=g.version;for(let x=0,S=0;x<y;x+=3){let C=x+0,E=x+1,L=x+2;R[S++]=C,R[S++]=E,R[S++]=E,R[S++]=L,R[S++]=L,R[S++]=C}}M.version=_;let b=o.get(m);b&&t.remove(b),o.set(m,M)}function d(m){let v=o.get(m);if(v){let g=m.index;g!==null&&v.version<g.version&&u(m)}else u(m);return o.get(m)}function p(){for(let m in r){let v=r[m].deref();v!==void 0&&c(v)}}return{get:h,update:f,getWireframeAttribute:d,dispose:p}}function p_(i,t,e){let n;function r(u){n=u}let o,a;function l(u){o=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,o,u*a),e.update(d,n,1)}function h(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,o,u*a,p),e.update(d,n,p))}function f(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,o,u,0,p);let v=0;for(let g=0;g<p;g++)v+=d[g];e.update(v,n,1)}this.setMode=r,this.setIndex=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=f}function m_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(o/3);break;case i.LINES:e.lines+=l*(o/2);break;case i.LINE_STRIP:e.lines+=l*(o-1);break;case i.LINE_LOOP:e.lines+=l*o;break;case i.POINTS:e.points+=l*o;break;default:kt("WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function g_(i,t,e){let n=new WeakMap,r=new Re;function o(a,l,c){let h=a.morphTargetInfluences,f=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=f!==void 0?f.length:0,d=n.get(l);if(d===void 0||d.count!==u){let C=function(){x.dispose(),n.delete(l),l.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let p=l.morphAttributes.position!==void 0,m=l.morphAttributes.normal!==void 0,v=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],_=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],A=0;p===!0&&(A=1),m===!0&&(A=2),v===!0&&(A=3);let M=l.attributes.position.count*A,R=1;M>t.maxTextureSize&&(R=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*R*4*u),x=new Rr(b,M,R,u);x.type=dn,x.needsUpdate=!0;let S=A*4;for(let E=0;E<u;E++){let L=g[E],B=_[E],P=y[E],D=M*R*4*E;for(let F=0;F<L.count;F++){let V=F*S;p===!0&&(r.fromBufferAttribute(L,F),b[D+V+0]=r.x,b[D+V+1]=r.y,b[D+V+2]=r.z,b[D+V+3]=0),m===!0&&(r.fromBufferAttribute(B,F),b[D+V+4]=r.x,b[D+V+5]=r.y,b[D+V+6]=r.z,b[D+V+7]=0),v===!0&&(r.fromBufferAttribute(P,F),b[D+V+8]=r.x,b[D+V+9]=r.y,b[D+V+10]=r.z,b[D+V+11]=P.itemSize===4?r.w:1)}}d={count:u,texture:x,size:new It(M,R)},n.set(l,d),l.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let v=0;v<h.length;v++)p+=h[v];let m=l.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:o}}function __(i,t,e,n,r){let o=new WeakMap;function a(h){let f=r.render.frame,u=h.geometry,d=t.get(h,u);if(o.get(d)!==f&&(t.update(d),o.set(d,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),o.get(h)!==f&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),o.set(h,f))),h.isSkinnedMesh){let p=h.skeleton;o.get(p)!==f&&(p.update(),o.set(p,f))}return d}function l(){o=new WeakMap}function c(h){let f=h.target;f.removeEventListener("dispose",c),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:l}}function v_(i,t,e,n,r,o){let a=new cn(t,e,{type:i,depthBuffer:r,stencilBuffer:o,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,h=null,f=new We;f.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new he([0,2,0,0,2,0],2));let u=new Ea({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new gn(f,u),p=new Hn(-1,1,1,-1,0,1),m=null,v=null,g=!1,_,y=null,A=[],M=!1,R=performance.now();this.setSize=function(b,x){a.setSize(b,x),l!==null&&l.setSize(b,x),c!==null&&c.setSize(b,x);for(let S=0;S<A.length;S++){let C=A[S];C.setSize&&C.setSize(b,x)}},this.setEffects=function(b){A=b,M=A.length>0&&A[0].isRenderPass===!0;let x=a.width,S=a.height;A.length>0&&l===null&&(l=new cn(x,S,{type:Xn,depthBuffer:!1,stencilBuffer:!1}),c=new cn(x,S,{type:Xn,depthBuffer:!1,stencilBuffer:!1}));let C=r===!0&&A.some(E=>E.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&h===null&&(h=new vi(x,S),o===!0&&(h.format=ri,h.type=hs)),a.dispose(),a.depthTexture=C?h:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let E=0;E<A.length;E++){let L=A[E];L.setSize&&L.setSize(x,S),C&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(h)}},this.begin=function(b,x){if(g||b.toneMapping===si&&A.length===0)return!1;if(y=x,x!==null){let S=x.width,C=x.height;(a.width!==S||a.height!==C)&&this.setSize(S,C)}return M===!1&&b.setRenderTarget(a),_=b.toneMapping,b.toneMapping=si,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=_,g=!0;let x=performance.now(),S=(x-R)/1e3;R=x;let C=a,E=l;for(let L=0;L<A.length;L++){let B=A[L];B.enabled!==!1&&(B.render(b,E,C,S),B.needsSwap!==!1&&(C=E,E=E===l?c:l))}if(m!==b.outputColorSpace||v!==b.toneMapping){m=b.outputColorSpace,v=b.toneMapping,u.defines={},le.getTransfer(m)===ye&&(u.defines.SRGB_TRANSFER="");let L=x_[v];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,b.setRenderTarget(y),b.render(d,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),f.dispose(),u.dispose()}}function rr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,o=Xf[r];if(o===void 0&&(o=new Float32Array(r),Xf[r]=o),t!==0){n.toArray(o,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(o,l)}return o}function qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Dl(i,t){let e=qf[t];e===void 0&&(e=new Int32Array(t),qf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function y_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function M_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2fv(this.addr,t),Ye(e,t)}}function S_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;i.uniform3fv(this.addr,t),Ye(e,t)}}function b_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4fv(this.addr,t),Ye(e,t)}}function T_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Jf.set(n),i.uniformMatrix2fv(this.addr,!1,Jf),Ye(e,n)}}function w_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Zf.set(n),i.uniformMatrix3fv(this.addr,!1,Zf),Ye(e,n)}}function A_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Yf.set(n),i.uniformMatrix4fv(this.addr,!1,Yf),Ye(e,n)}}function E_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function R_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2iv(this.addr,t),Ye(e,t)}}function C_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3iv(this.addr,t),Ye(e,t)}}function I_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4iv(this.addr,t),Ye(e,t)}}function P_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2uiv(this.addr,t),Ye(e,t)}}function D_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3uiv(this.addr,t),Ye(e,t)}}function N_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4uiv(this.addr,t),Ye(e,t)}}function Nl(i){return i.version===0&&(i.compareFunction=ih,i.needsUpdate=!0),i}function U_(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let o;this.type===i.SAMPLER_2D_SHADOW?o=Nl(dd):o=fd,e.setTexture2D(t||o,r)}function F_(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||gd,r)}function O_(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Nl(pd):o=_d,e.setTextureCube(t||o,r)}function B_(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||md,r)}function z_(i){switch(i){case 5126:return y_;case 35664:return M_;case 35665:return S_;case 35666:return b_;case 35674:return T_;case 35675:return w_;case 35676:return A_;case 5124:case 35670:return E_;case 35667:case 35671:return R_;case 35668:case 35672:return C_;case 35669:case 35673:return I_;case 5125:return P_;case 36294:return L_;case 36295:return D_;case 36296:return N_;case 35678:case 36198:case 36298:case 36306:case 35682:return U_;case 35679:case 36299:case 36307:return F_;case 35680:case 36300:case 36308:case 36293:return O_;case 36289:case 36303:case 36311:case 36292:return B_}}function k_(i,t){i.uniform1fv(this.addr,t)}function G_(i,t){let e=rr(t,this.size,2);i.uniform2fv(this.addr,e)}function V_(i,t){let e=rr(t,this.size,3);i.uniform3fv(this.addr,e)}function H_(i,t){let e=rr(t,this.size,4);i.uniform4fv(this.addr,e)}function W_(i,t){let e=rr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function X_(i,t){let e=rr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function q_(i,t){let e=rr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Y_(i,t){i.uniform1iv(this.addr,t)}function Z_(i,t){i.uniform2iv(this.addr,t)}function J_(i,t){i.uniform3iv(this.addr,t)}function $_(i,t){i.uniform4iv(this.addr,t)}function K_(i,t){i.uniform1uiv(this.addr,t)}function Q_(i,t){i.uniform2uiv(this.addr,t)}function j_(i,t){i.uniform3uiv(this.addr,t)}function tx(i,t){i.uniform4uiv(this.addr,t)}function ex(i,t,e){let n=this.cache,r=t.length,o=Dl(e,r);qe(n,o)||(i.uniform1iv(this.addr,o),Ye(n,o));let a;this.type===i.SAMPLER_2D_SHADOW?a=Nl(dd):a=fd;for(let l=0;l!==r;++l)e.setTexture2D(t[l]||a,o[l])}function nx(i,t,e){let n=this.cache,r=t.length,o=Dl(e,r);qe(n,o)||(i.uniform1iv(this.addr,o),Ye(n,o));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||gd,o[a])}function ix(i,t,e){let n=this.cache,r=t.length,o=Dl(e,r);qe(n,o)||(i.uniform1iv(this.addr,o),Ye(n,o));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Nl(pd):a=_d;for(let l=0;l!==r;++l)e.setTextureCube(t[l]||a,o[l])}function sx(i,t,e){let n=this.cache,r=t.length,o=Dl(e,r);qe(n,o)||(i.uniform1iv(this.addr,o),Ye(n,o));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||md,o[a])}function rx(i){switch(i){case 5126:return k_;case 35664:return G_;case 35665:return V_;case 35666:return H_;case 35674:return W_;case 35675:return X_;case 35676:return q_;case 5124:case 35670:return Y_;case 35667:case 35671:return Z_;case 35668:case 35672:return J_;case 35669:case 35673:return $_;case 5125:return K_;case 36294:return Q_;case 36295:return j_;case 36296:return tx;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return sx}}function $f(i,t){i.seq.push(t),i.map[t.id]=t}function ox(i,t,e){let n=i.name,r=n.length;for(dh.lastIndex=0;;){let o=dh.exec(n),a=dh.lastIndex,l=o[1],c=o[2]==="]",h=o[3];if(c&&(l=l|0),h===void 0||h==="["&&a+2===r){$f(e,h===void 0?new gh(l,i,t):new _h(l,i,t));break}else{let u=e.map[l];u===void 0&&(u=new xh(l),$f(e,u)),e=u}}}function Kf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function cx(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let a=r;a<o;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}function hx(i){le._getMatrix(Qf,le.workingColorSpace,i);let t=`mat3( ${Qf.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case Ar:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return Gt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function jf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),o=(i.getShaderInfoLog(t)||"").trim();if(n&&o==="")return"";let a=/ERROR: 0:(\d+)/.exec(o);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+o+`

`+cx(i.getShaderSource(t),l)}else return o}function ux(i,t){let e=hx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function dx(i,t){let e=fx[t];return e===void 0?(Gt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function px(){le.getLuminanceCoefficients(Rl);let i=Rl.x.toFixed(4),t=Rl.y.toFixed(4),e=Rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ao).join(`
`)}function gx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _x(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let o=i.getActiveAttrib(t,r),a=o.name,l=1;o.type===i.FLOAT_MAT2&&(l=2),o.type===i.FLOAT_MAT3&&(l=3),o.type===i.FLOAT_MAT4&&(l=4),e[a]={type:o.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function ao(i){return i!==""}function td(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ed(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function vh(i){return i.replace(xx,vx)}function vx(i,t){let e=Kt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return vh(e)}function nd(i){return i.replace(yx,Mx)}function Mx(i,t,e,n){let r="";for(let o=parseInt(t);o<parseInt(e);o++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function id(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function bx(i){return Sx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function wx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Tx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Ex(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ax[i.combine]||"ENVMAP_BLENDING_NONE"}function Rx(i,t,e,n){let r=i.getContext(),o=e.defines,a=e.vertexShader,l=e.fragmentShader,c=bx(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=wx(e),u=Ex(e),d=mx(e),p=gx(o),m=r.createProgram(),v,g,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ao).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ao).join(`
`),g.length>0&&(g+=`
`)):(v=[id(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ao).join(`
`),g=[id(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==si?"#define TONE_MAPPING":"",e.toneMapping!==si?Kt.tonemapping_pars_fragment:"",e.toneMapping!==si?dx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,ux("linearToOutputTexel",e.outputColorSpace),px(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ao).join(`
`)),a=vh(a),a=td(a,e),a=ed(a,e),l=vh(l),l=td(l,e),l=ed(l,e),a=nd(a),l=nd(l),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=_+v+a,A=_+g+l,M=Kf(r,r.VERTEX_SHADER,y),R=Kf(r,r.FRAGMENT_SHADER,A);r.attachShader(m,M),r.attachShader(m,R),e.index0AttributeName!==void 0?r.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function b(E){if(i.debug.checkShaderErrors){let L=r.getProgramInfoLog(m)||"",B=r.getShaderInfoLog(M)||"",P=r.getShaderInfoLog(R)||"",D=L.trim(),F=B.trim(),V=P.trim(),G=!0,K=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,m,M,R);else{let Y=jf(r,M,"vertex"),tt=jf(r,R,"fragment");kt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+D+`
`+Y+`
`+tt)}else D!==""?Gt("WebGLProgram: Program Info Log:",D):(F===""||V==="")&&(K=!1);K&&(E.diagnostics={runnable:G,programLog:D,vertexShader:{log:F,prefix:v},fragmentShader:{log:V,prefix:g}})}r.deleteShader(M),r.deleteShader(R),x=new ir(r,m),S=_x(r,m)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(m,ax)),C},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=R,this}function Ix(i){return i===Vi||i===so||i===ro}function Px(i,t,e,n,r,o){let a=new Os,l=new yh,c=new Set,h=[],f=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,S,C,E,L,B){let P=E.fog,D=L.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=t.get(x.envMap||F,V),K=d[x.type],Y=n.precision;x.precision!==null&&(Y=n.getMaxPrecision(x.precision),Y!==x.precision&&Gt("WebGLProgram.getParameters:",x.precision,"not supported, using",Y,"instead."));let tt=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,pt=tt!==void 0?tt.length:0,Rt=0;D.morphAttributes.position!==void 0&&(Rt=1),D.morphAttributes.normal!==void 0&&(Rt=2),D.morphAttributes.color!==void 0&&(Rt=3);let q,k,nt,rt;if(K){let Tt=ai[K];q=Tt.vertexShader,k=Tt.fragmentShader}else{q=x.vertexShader,k=x.fragmentShader;let Tt=l.getVertexShaderStage(x),$t=l.getFragmentShaderStage(x);l.update(x,Tt,$t),nt=Tt.id,rt=$t.id}let ut=i.getRenderTarget(),st=i.state.buffers.depth.getReversed(),ct=L.isInstancedMesh===!0,et=L.isBatchedMesh===!0,yt=!!x.map,ee=!!x.matcap,Yt=!!G,zt=Yt&&G.isPMREMTexture===!0,Te=!!x.aoMap,pe=!!x.lightMap,we=!!x.bumpMap&&x.wireframe===!1,ce=!!x.normalMap,fe=!!x.displacementMap,oe=!!x.emissiveMap,Ie=!!x.metalnessMap,De=!!x.roughnessMap,Ae=x.anisotropy>0,U=x.clearcoat>0,_e=x.diffuseRoughness>0,ne=x.dispersion>0,be=x.retroreflectivity>0,ft=x.iridescence>0,Ne=x.sheen>0,Ot=x.transmission>0,Zt=Ae&&!!x.anisotropyMap,I=U&&!!x.clearcoatMap,T=U&&!!x.clearcoatNormalMap,H=U&&!!x.clearcoatRoughnessMap,ot=_e&&!!x.diffuseRoughnessMap,it=ft&&!!x.iridescenceMap,mt=ft&&!!x.iridescenceThicknessMap,_t=Ne&&!!x.sheenColorMap,Q=Ne&&!!x.sheenRoughnessMap,j=!!x.specularMap,gt=!!x.specularColorMap,Lt=!!x.specularIntensityMap,N=Ot&&!!x.transmissionMap,J=Ot&&!!x.thicknessMap,at=!!x.gradientMap,dt=!!x.alphaMap,Mt=x.alphaTest>0,bt=!!x.alphaHash,Vt=!!x.extensions,lt=si;x.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(lt=i.toneMapping);let Jt=zt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ft={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:q,fragmentShader:k,defines:x.defines,customVertexShaderID:nt,customFragmentShaderID:rt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Y,batching:et,batchingColor:et&&L._colorsTexture!==null,instancing:ct,instancingColor:ct&&L.instanceColor!==null,instancingMorph:ct&&L.morphTexture!==null,outputColorSpace:ut===null?i.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:yt,matcap:ee,envMap:Yt,envMapMode:Yt&&G.mapping,envMapPMREM:zt,envMapMaxLod:zt?Jt.length-1:null,envMapSize:zt?Jt[0].width:null,aoMap:Te,lightMap:pe,bumpMap:we,normalMap:ce,displacementMap:fe,emissiveMap:oe,normalMapObjectSpace:ce&&x.normalMapType===Mf,normalMapTangentSpace:ce&&x.normalMapType===wl,packedNormalMap:ce&&x.normalMapType===wl&&Ix(x.normalMap.format),metalnessMap:Ie,roughnessMap:De,anisotropy:Ae,anisotropyMap:Zt,clearcoat:U,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:H,diffuseRoughness:_e,diffuseRoughnessMap:ot,dispersion:ne,retroreflection:be,iridescence:ft,iridescenceMap:it,iridescenceThicknessMap:mt,sheen:Ne,sheenColorMap:_t,sheenRoughnessMap:Q,specularMap:j,specularColorMap:gt,specularIntensityMap:Lt,transmission:Ot,transmissionMap:N,thicknessMap:J,gradientMap:at,opaque:x.transparent===!1&&x.blending===tr&&x.alphaToCoverage===!1,alphaMap:dt,alphaTest:Mt,alphaHash:bt,combine:x.combine,mapUv:yt&&p(x.map.channel),aoMapUv:Te&&p(x.aoMap.channel),lightMapUv:pe&&p(x.lightMap.channel),bumpMapUv:we&&p(x.bumpMap.channel),normalMapUv:ce&&p(x.normalMap.channel),displacementMapUv:fe&&p(x.displacementMap.channel),emissiveMapUv:oe&&p(x.emissiveMap.channel),metalnessMapUv:Ie&&p(x.metalnessMap.channel),roughnessMapUv:De&&p(x.roughnessMap.channel),anisotropyMapUv:Zt&&p(x.anisotropyMap.channel),clearcoatMapUv:I&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:it&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&p(x.sheenRoughnessMap.channel),specularMapUv:j&&p(x.specularMap.channel),specularColorMapUv:gt&&p(x.specularColorMap.channel),specularIntensityMapUv:Lt&&p(x.specularIntensityMap.channel),transmissionMapUv:N&&p(x.transmissionMap.channel),thicknessMapUv:J&&p(x.thicknessMap.channel),alphaMapUv:dt&&p(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ce||Ae),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(yt||dt),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&ce===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:st,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Rt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,decodeVideoTexture:yt&&x.map.isVideoTexture===!0&&le.getTransfer(x.map.colorSpace)===ye,decodeVideoTextureEmissive:oe&&x.emissiveMap.isVideoTexture===!0&&le.getTransfer(x.emissiveMap.colorSpace)===ye,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===En,flipSided:x.side===fn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Vt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&x.extensions.multiDraw===!0||et)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ft.vertexUv1s=c.has(1),Ft.vertexUv2s=c.has(2),Ft.vertexUv3s=c.has(3),c.clear(),Ft}function v(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)S.push(C),S.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(g(S,x),_(S,x)),S.push(x.customProgramCacheKey),S.join()}function g(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function _(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let S=d[x.type],C;if(S){let E=ai[S];C=Bf.clone(E.uniforms)}else C=x.uniforms;return C}function A(x,S){let C=f.get(S);return C!==void 0?++C.usedTimes:(C=new Rx(i,S,x,r),h.push(C),f.set(S,C)),C}function M(x){if(--x.usedTimes===0){let S=h.indexOf(x);h[S]=h[h.length-1],h.pop(),f.delete(x.cacheKey),x.destroy()}}function R(x){l.remove(x)}function b(){l.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:y,acquireProgram:A,releaseProgram:M,releaseShaderCache:R,programs:h,dispose:b}}function Lx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function r(a,l,c){i.get(a)[l]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:o}}function Dx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function sd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function rd(){let i=[],t=0,e=[],n=[],r=[];function o(){t=0,e.length=0,n.length=0,r.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function l(d,p,m,v,g,_){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:p,material:m,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:g,group:_},i[t]=y):(y.id=d.id,y.object=d,y.geometry=p,y.material=m,y.materialVariant=a(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=g,y.group=_),t++,y}function c(d,p,m,v,g,_,y){y.reversedDepth===!0&&(g=-g);let A=l(d,p,m,v,g,_);m.transmission>0?n.push(A):m.transparent===!0?r.push(A):e.push(A)}function h(d,p,m,v,g,_){let y=l(d,p,m,v,g,_);m.transmission>0?n.unshift(y):m.transparent===!0?r.unshift(y):e.unshift(y)}function f(d,p){e.length>1&&e.sort(d||Dx),n.length>1&&n.sort(p||sd),r.length>1&&r.sort(p||sd)}function u(){for(let d=t,p=i.length;d<p;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:r,init:o,push:c,unshift:h,finish:u,sort:f}}function Nx(){let i=new WeakMap;function t(n,r){let o=i.get(n),a;return o===void 0?(a=new rd,i.set(n,[a])):r>=o.length?(a=new rd,o.push(a)):a=o[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ux(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Ht};break;case"SpotLight":e={position:new O,direction:new O,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function Fx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function Bx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function zx(i){let t=new Ux,e=Fx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new O,o=new me,a=new me;function l(h){let f=0,u=0,d=0,p=0,m=0,v=0,g=0,_=0,y=0,A=0,M=0,R=0,b=0,x=0,S=0,C=0;h.sort(Bx);for(let L=0,B=h.length;L<B;L++){let P=h[L],D=P.color,F=P.intensity,V=P.distance,G=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Vi?G=P.shadow.map.texture:G=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)f+=D.r*F,u+=D.g*F,d+=D.b*F;else if(P.isSunLight){let K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Y=P.shadow,tt=e.get(P);tt.shadowIntensity=Y.intensity,tt.shadowBias=Y.bias,tt.shadowNormalBias=Y.normalBias,tt.shadowRadius=Y.radius,tt.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[m]=tt,n.sunShadowMap[m]=G;let pt=Y.getViewportCount();for(let Rt=0;Rt<pt;Rt++)n.sunShadowMatrix[v+Rt]=Y.getMatrix(Rt),n.sunShadowCascade[v+Rt]=Y._cascadeData[Rt];v+=pt,m++}n.sun[p]=K,p++}else if(P.isDirectionalLight){let K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Y=P.shadow,tt=e.get(P);tt.shadowIntensity=Y.intensity,tt.shadowBias=Y.bias,tt.shadowNormalBias=Y.normalBias,tt.shadowRadius=Y.radius,tt.shadowMapSize=Y.mapSize,n.directionalShadow[g]=tt,n.directionalShadowMap[g]=G,n.directionalShadowMatrix[g]=P.shadow.matrix,R++}n.directional[g]=K,g++}else if(P.isSpotLight){let K=t.get(P);K.position.setFromMatrixPosition(P.matrixWorld),K.color.copy(D).multiplyScalar(F),K.distance=V,K.coneCos=Math.cos(P.angle),K.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),K.decay=P.decay,n.spot[y]=K;let Y=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,Y.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[y]=Y.matrix,P.castShadow){let tt=e.get(P);tt.shadowIntensity=Y.intensity,tt.shadowBias=Y.bias,tt.shadowNormalBias=Y.normalBias,tt.shadowRadius=Y.radius,tt.shadowMapSize=Y.mapSize,n.spotShadow[y]=tt,n.spotShadowMap[y]=G,x++}y++}else if(P.isRectAreaLight){let K=t.get(P);K.color.copy(D).multiplyScalar(F),K.halfWidth.set(P.width*.5,0,0),K.halfHeight.set(0,P.height*.5,0),n.rectArea[A]=K,A++}else if(P.isPointLight){let K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),K.distance=P.distance,K.decay=P.decay,P.castShadow){let Y=P.shadow,tt=e.get(P);tt.shadowIntensity=Y.intensity,tt.shadowBias=Y.bias,tt.shadowNormalBias=Y.normalBias,tt.shadowRadius=Y.radius,tt.shadowMapSize=Y.mapSize,tt.shadowCameraNear=Y.camera.near,tt.shadowCameraFar=Y.camera.far,n.pointShadow[_]=tt,n.pointShadowMap[_]=G,n.pointShadowMatrix[_]=P.shadow.matrix,b++}n.point[_]=K,_++}else if(P.isHemisphereLight){let K=t.get(P);K.skyColor.copy(P.color).multiplyScalar(F),K.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[M]=K,M++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=d;let E=n.hash;(E.sunLength!==p||E.directionalLength!==g||E.pointLength!==_||E.spotLength!==y||E.rectAreaLength!==A||E.hemiLength!==M||E.numSunShadows!==m||E.numDirectionalShadows!==R||E.numPointShadows!==b||E.numSpotShadows!==x||E.numSpotMaps!==S)&&(n.sun.length=p,n.directional.length=g,n.spot.length=y,n.rectArea.length=A,n.point.length=_,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,E.sunLength=p,E.directionalLength=g,E.pointLength=_,E.spotLength=y,E.rectAreaLength=A,E.hemiLength=M,E.numSunShadows=m,E.numDirectionalShadows=R,E.numPointShadows=b,E.numSpotShadows=x,E.numSpotMaps=S,n.version=Ox++)}function c(h,f){let u=0,d=0,p=0,m=0,v=0,g=0,_=f.matrixWorldInverse;for(let y=0,A=h.length;y<A;y++){let M=h[y];if(M.isSunLight){let R=n.sun[u];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(_),u++}else if(M.isDirectionalLight){let R=n.directional[d];R.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(_),d++}else if(M.isSpotLight){let R=n.spot[m];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(_),R.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(_),m++}else if(M.isRectAreaLight){let R=n.rectArea[v];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(_),a.identity(),o.copy(M.matrixWorld),o.premultiply(_),a.extractRotation(o),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let R=n.point[p];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(_),p++}else if(M.isHemisphereLight){let R=n.hemi[g];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(_),g++}}}return{setup:l,setupView:c,state:n}}function od(i){let t=new zx(i),e=[],n=[],r=[];function o(u){f.camera=u,e.length=0,n.length=0,r.length=0}function a(u){u.isLightProbeGrid?r.push(u):e.push(u)}function l(u){n.push(u)}function c(){t.setup(e),r.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function h(u){t.setupView(e,u)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:f,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:l}}function kx(i){let t=new WeakMap;function e(r,o=0){let a=t.get(r),l;return a===void 0?(l=new od(i),t.set(r,[l])):o>=a.length?(l=new od(i),a.push(l)):l=a[o],l}function n(){t=new WeakMap}return{get:e,dispose:n}}function Xx(i,t,e){let n=new Di,r=new It,o=new It,a=new Re,l=new Ra,c=new Ca,h={},f=e.maxTextureSize,u={[ki]:fn,[fn]:ki,[En]:En},d=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:Gx,fragmentShader:Vx}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new We;m.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new gn(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=os;let _=this.type;this.render=function(b,x,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===Ku&&(Gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=os);let C=i.getRenderTarget(),E=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),B=i.state;B.setBlending(as),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let P=_!==this.type;P&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(F=>F.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,F=b.length;D<F;D++){let V=b[D],G=V.shadow;if(G===void 0){Gt("WebGLShadowMap:",V,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);let K=G.getFrameExtents();r.multiply(K),o.copy(G.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(o.x=Math.floor(f/K.x),r.x=o.x*K.x,G.mapSize.x=o.x),r.y>f&&(o.y=Math.floor(f/K.y),r.y=o.y*K.y,G.mapSize.y=o.y));let Y=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=Y,G.map===null||P===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===js){if(V.isPointLight){Gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new cn(r.x,r.y,{format:Vi,type:Xn,minFilter:an,magFilter:an,generateMipmaps:!1}),G.map.texture.name=V.name+".shadowMap",G.map.depthTexture=new vi(r.x,r.y,dn),G.map.depthTexture.name=V.name+".shadowMapDepth",G.map.depthTexture.format=jn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Oe,G.map.depthTexture.magFilter=Oe}else V.isPointLight?(G.map=new lo(r.x),G.map.depthTexture=new Nr(r.x,Wn)):(G.map=new cn(r.x,r.y),G.map.depthTexture=new vi(r.x,r.y,Wn)),G.map.depthTexture.name=V.name+".shadowMap",G.map.depthTexture.format=jn,this.type===os?(G.map.depthTexture.compareFunction=Y?nh:eh,G.map.depthTexture.minFilter=an,G.map.depthTexture.magFilter=an):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Oe,G.map.depthTexture.magFilter=Oe);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==r.x||G.map.height!==r.y)&&G.map.setSize(r.x,r.y);let tt=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();V.isPointLight!==!0&&G.updateMatrices(V,S);let pt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:S.layers;for(let Rt=0;Rt<tt;Rt++){let q=G.getCamera(Rt);if(V.isPointLight){let k=G.camera,nt=G.matrix,rt=V.distance||k.far;rt!==k.far&&(k.far=rt,k.updateProjectionMatrix()),oo.setFromMatrixPosition(V.matrixWorld),k.position.copy(oo),ph.copy(k.position),ph.add(Hx[Rt]),k.up.copy(Wx[Rt]),k.lookAt(ph),k.updateMatrixWorld(),nt.makeTranslation(-oo.x,-oo.y,-oo.z),ad.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),G._frustum.setFromProjectionMatrix(ad,k.coordinateSystem,k.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,Rt),i.clear();else{Rt===0&&(i.setRenderTarget(G.map),i.clear());let k=G.getViewport(Rt);a.set(o.x*k.x,o.y*k.y,o.x*k.z,o.y*k.w),B.viewport(a)}n=G.getFrustum(Rt),M(x,S,q,V,pt,this.type)}G.isPointLightShadow!==!0&&this.type===js&&y(G,S),G.needsUpdate=!1}_=this.type,g.needsUpdate=!1,i.setRenderTarget(C,E,L)};function y(b,x){let S=t.update(v);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new cn(r.x,r.y,{format:Vi,type:Xn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,S,d,v,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,S,p,v,null)}function A(b,x,S,C){let E=null,L=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)E=L;else if(E=S.isPointLight===!0?c:l,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let B=E.uuid,P=x.uuid,D=h[B];D===void 0&&(D={},h[B]=D);let F=D[P];F===void 0&&(F=E.clone(),D[P]=F,x.addEventListener("dispose",R)),E=F}if(E.visible=x.visible,E.wireframe=x.wireframe,C===js?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:u[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let B=i.properties.get(E);B.light=S}return E}function M(b,x,S,C,E,L){if(b.visible===!1)return;if(b.layers.test(E)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===js)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let D=t.update(b),F=b.material;if(Array.isArray(F)){let V=D.groups;for(let G=0,K=V.length;G<K;G++){let Y=V[G],tt=F[Y.materialIndex];if(tt&&tt.visible){let pt=A(b,tt,C,L);b.onBeforeShadow(i,b,x,S,D,pt,Y),i.renderBufferDirect(S,null,D,pt,b,Y),b.onAfterShadow(i,b,x,S,D,pt,Y)}}}else if(F.visible){let V=A(b,F,C,L);b.onBeforeShadow(i,b,x,S,D,V,null),i.renderBufferDirect(S,null,D,V,b,null),b.onAfterShadow(i,b,x,S,D,V,null)}}let P=b.children;for(let D=0,F=P.length;D<F;D++)M(P[D],x,S,C,E,L)}function R(b){b.target.removeEventListener("dispose",R);for(let S in h){let C=h[S],E=b.target.uuid;E in C&&(C[E].dispose(),delete C[E])}}}function qx(i,t){function e(){let N=!1,J=new Re,at=null,dt=new Re(0,0,0,0);return{setMask:function(Mt){at!==Mt&&!N&&(i.colorMask(Mt,Mt,Mt,Mt),at=Mt)},setLocked:function(Mt){N=Mt},setClear:function(Mt,bt,Vt,lt,Jt){Jt===!0&&(Mt*=lt,bt*=lt,Vt*=lt),J.set(Mt,bt,Vt,lt),dt.equals(J)===!1&&(i.clearColor(Mt,bt,Vt,lt),dt.copy(J))},reset:function(){N=!1,at=null,dt.set(-1,0,0,0)}}}function n(){let N=!1,J=!1,at=null,dt=null,Mt=null;return{setReversed:function(bt){if(J!==bt){let Vt=t.get("EXT_clip_control");bt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),J=bt;let lt=Mt;Mt=null,this.setClear(lt)}},getReversed:function(){return J},setTest:function(bt){bt?st(i.DEPTH_TEST):ct(i.DEPTH_TEST)},setMask:function(bt){at!==bt&&!N&&(i.depthMask(bt),at=bt)},setFunc:function(bt){if(J&&(bt=Lf[bt]),dt!==bt){switch(bt){case ra:i.depthFunc(i.NEVER);break;case oa:i.depthFunc(i.ALWAYS);break;case aa:i.depthFunc(i.LESS);break;case Ds:i.depthFunc(i.LEQUAL);break;case la:i.depthFunc(i.EQUAL);break;case ca:i.depthFunc(i.GEQUAL);break;case ha:i.depthFunc(i.GREATER);break;case ua:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}dt=bt}},setLocked:function(bt){N=bt},setClear:function(bt){Mt!==bt&&(Mt=bt,J&&(bt=1-bt),i.clearDepth(bt))},reset:function(){N=!1,at=null,dt=null,Mt=null,J=!1}}}function r(){let N=!1,J=null,at=null,dt=null,Mt=null,bt=null,Vt=null,lt=null,Jt=null;return{setTest:function(Ft){N||(Ft?st(i.STENCIL_TEST):ct(i.STENCIL_TEST))},setMask:function(Ft){J!==Ft&&!N&&(i.stencilMask(Ft),J=Ft)},setFunc:function(Ft,Tt,$t){(at!==Ft||dt!==Tt||Mt!==$t)&&(i.stencilFunc(Ft,Tt,$t),at=Ft,dt=Tt,Mt=$t)},setOp:function(Ft,Tt,$t){(bt!==Ft||Vt!==Tt||lt!==$t)&&(i.stencilOp(Ft,Tt,$t),bt=Ft,Vt=Tt,lt=$t)},setLocked:function(Ft){N=Ft},setClear:function(Ft){Jt!==Ft&&(i.clearStencil(Ft),Jt=Ft)},reset:function(){N=!1,J=null,at=null,dt=null,Mt=null,bt=null,Vt=null,lt=null,Jt=null}}}let o=new e,a=new n,l=new r,c={},h=new WeakMap,f={},u={},d={},p=new WeakMap,m=[],v=null,g=!1,_=null,y=null,A=null,M=null,R=null,b=null,x=null,S=new Ht(0,0,0),C=0,E=!1,L=null,B=null,P=null,D=null,F=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,K=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(Y)[1]),G=K>=1):Y.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),G=K>=2);let tt=null,pt={},Rt=i.getParameter(i.SCISSOR_BOX),q=i.getParameter(i.VIEWPORT),k=new Re().fromArray(Rt),nt=new Re().fromArray(q);function rt(N,J,at,dt){let Mt=new Uint8Array(4),bt=i.createTexture();i.bindTexture(N,bt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<at;Vt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,dt,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(J+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return bt}let ut={};ut[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),ut[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ut[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),l.setClear(0),st(i.DEPTH_TEST),a.setFunc(Ds),ce(!1),fe(Nc),st(i.CULL_FACE),pe(as);function st(N){f[N]!==!0&&(i.enable(N),f[N]=!0)}function ct(N){f[N]!==!1&&(i.disable(N),f[N]=!1)}function et(N,J){return N===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===J&&d[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),d[i.DRAW_FRAMEBUFFER]=J,d[i.READ_FRAMEBUFFER]=J,!0):d[N]===J?!1:(i.bindFramebuffer(N,J),d[N]=J,!0)}function yt(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),d[N]||null}function ee(N,J){let at=m,dt=!1;if(N){at=p.get(J),at===void 0&&(at=[],p.set(J,at));let Mt=N.textures;if(at.length!==Mt.length||at[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,Vt=Mt.length;bt<Vt;bt++)at[bt]=i.COLOR_ATTACHMENT0+bt;at.length=Mt.length,dt=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,dt=!0);dt&&i.drawBuffers(at)}function Yt(N){return v!==N?(i.useProgram(N),v=N,!0):!1}let zt={[ls]:i.FUNC_ADD,[ju]:i.FUNC_SUBTRACT,[tf]:i.FUNC_REVERSE_SUBTRACT};zt[ef]=i.MIN,zt[nf]=i.MAX;let Te={[sf]:i.ZERO,[rf]:i.ONE,[of]:i.SRC_COLOR,[Oc]:i.SRC_ALPHA,[ff]:i.SRC_ALPHA_SATURATE,[hf]:i.DST_COLOR,[lf]:i.DST_ALPHA,[af]:i.ONE_MINUS_SRC_COLOR,[Bc]:i.ONE_MINUS_SRC_ALPHA,[uf]:i.ONE_MINUS_DST_COLOR,[cf]:i.ONE_MINUS_DST_ALPHA,[df]:i.CONSTANT_COLOR,[pf]:i.ONE_MINUS_CONSTANT_COLOR,[mf]:i.CONSTANT_ALPHA,[gf]:i.ONE_MINUS_CONSTANT_ALPHA};function pe(N,J,at,dt,Mt,bt,Vt,lt,Jt,Ft){if(N===as){g===!0&&(ct(i.BLEND),g=!1);return}if(g===!1&&(st(i.BLEND),g=!0),N!==Qu){if(N!==_||Ft!==E){if((y!==ls||R!==ls)&&(i.blendEquation(i.FUNC_ADD),y=ls,R=ls),Ft)switch(N){case tr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kr:i.blendFunc(i.ONE,i.ONE);break;case Uc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:kt("WebGLState: Invalid blending: ",N);break}else switch(N){case tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Uc:kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fc:kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:kt("WebGLState: Invalid blending: ",N);break}A=null,M=null,b=null,x=null,S.set(0,0,0),C=0,_=N,E=Ft}return}Mt=Mt||J,bt=bt||at,Vt=Vt||dt,(J!==y||Mt!==R)&&(i.blendEquationSeparate(zt[J],zt[Mt]),y=J,R=Mt),(at!==A||dt!==M||bt!==b||Vt!==x)&&(i.blendFuncSeparate(Te[at],Te[dt],Te[bt],Te[Vt]),A=at,M=dt,b=bt,x=Vt),(lt.equals(S)===!1||Jt!==C)&&(i.blendColor(lt.r,lt.g,lt.b,Jt),S.copy(lt),C=Jt),_=N,E=!1}function we(N,J){N.side===En?ct(i.CULL_FACE):st(i.CULL_FACE);let at=N.side===fn;J&&(at=!at),ce(at),N.blending===tr&&N.transparent===!1?pe(as):pe(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),o.setMask(N.colorWrite);let dt=N.stencilWrite;l.setTest(dt),dt&&(l.setMask(N.stencilWriteMask),l.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),l.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ie(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function ce(N){L!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),L=N)}function fe(N){N!==Ju?(st(i.CULL_FACE),N!==B&&(N===Nc?i.cullFace(i.BACK):N===$u?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ct(i.CULL_FACE),B=N}function oe(N){N!==P&&(G&&i.lineWidth(N),P=N)}function Ie(N,J,at){N?(st(i.POLYGON_OFFSET_FILL),(D!==J||F!==at)&&(D=J,F=at,a.getReversed()&&(J=-J,at=-at),i.polygonOffset(J,at))):ct(i.POLYGON_OFFSET_FILL)}function De(N){N?st(i.SCISSOR_TEST):ct(i.SCISSOR_TEST)}function Ae(N){N===void 0&&(N=i.TEXTURE0+V-1),tt!==N&&(i.activeTexture(N),tt=N)}function U(N,J,at){at===void 0&&(tt===null?at=i.TEXTURE0+V-1:at=tt);let dt=pt[at];dt===void 0&&(dt={type:void 0,texture:void 0},pt[at]=dt),(dt.type!==N||dt.texture!==J)&&(tt!==at&&(i.activeTexture(at),tt=at),i.bindTexture(N,J||ut[N]),dt.type=N,dt.texture=J)}function _e(){let N=pt[tt];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ne(){try{i.compressedTexImage2D(...arguments)}catch(N){kt("WebGLState:",N)}}function be(){try{i.compressedTexImage3D(...arguments)}catch(N){kt("WebGLState:",N)}}function ft(){try{i.texSubImage2D(...arguments)}catch(N){kt("WebGLState:",N)}}function Ne(){try{i.texSubImage3D(...arguments)}catch(N){kt("WebGLState:",N)}}function Ot(){try{i.compressedTexSubImage2D(...arguments)}catch(N){kt("WebGLState:",N)}}function Zt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){kt("WebGLState:",N)}}function I(){try{i.texStorage2D(...arguments)}catch(N){kt("WebGLState:",N)}}function T(){try{i.texStorage3D(...arguments)}catch(N){kt("WebGLState:",N)}}function H(){try{i.texImage2D(...arguments)}catch(N){kt("WebGLState:",N)}}function ot(){try{i.texImage3D(...arguments)}catch(N){kt("WebGLState:",N)}}function it(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function mt(N,J){u[N]!==J&&(i.pixelStorei(N,J),u[N]=J)}function _t(N){k.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),k.copy(N))}function Q(N){nt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),nt.copy(N))}function j(N,J){let at=h.get(J);at===void 0&&(at=new WeakMap,h.set(J,at));let dt=at.get(N);dt===void 0&&(dt=i.getUniformBlockIndex(J,N.name),i.uniformBlockBinding(J,dt,dt),at.set(N,dt))}function gt(N,J,at){let Mt=h.get(J).get(N);c[Mt]!==at&&(i.bindBufferBase(i.UNIFORM_BUFFER,Mt,at),c[Mt]=at)}function Lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},u={},tt=null,pt={},d={},c={},p=new WeakMap,m=[],v=null,g=!1,_=null,y=null,A=null,M=null,R=null,b=null,x=null,S=new Ht(0,0,0),C=0,E=!1,L=null,B=null,P=null,D=null,F=null,k.set(0,0,i.canvas.width,i.canvas.height),nt.set(0,0,i.canvas.width,i.canvas.height),o.reset(),a.reset(),l.reset()}return{buffers:{color:o,depth:a,stencil:l},enable:st,disable:ct,bindFramebuffer:et,getBoundFramebuffer:yt,drawBuffers:ee,useProgram:Yt,setBlending:pe,setMaterial:we,setFlipSided:ce,setCullFace:fe,setLineWidth:oe,setPolygonOffset:Ie,setScissorTest:De,activeTexture:Ae,bindTexture:U,unbindTexture:_e,compressedTexImage2D:ne,compressedTexImage3D:be,texImage2D:H,texImage3D:ot,pixelStorei:mt,getParameter:it,updateUBOMapping:j,uniformBlockBinding:gt,texStorage2D:I,texStorage3D:T,texSubImage2D:ft,texSubImage3D:Ne,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Zt,scissor:_t,viewport:Q,reset:Lt}}function Yx(i,t,e,n,r,o,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new It,f=new WeakMap,u=new Set,d,p=new WeakMap,m=new Set,v=new FinalizationRegistry(I=>m.delete(I)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(I,T){return g?new OffscreenCanvas(I,T):Er("canvas")}function y(I,T,H){let ot=1,it=Zt(I);if((it.width>H||it.height>H)&&(ot=H/Math.max(it.width,it.height)),ot<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let mt=Math.floor(ot*it.width),_t=Math.floor(ot*it.height);d===void 0&&(d=_(mt,_t));let Q=T?_(mt,_t):d;return Q.width=mt,Q.height=_t,Q.getContext("2d").drawImage(I,0,0,mt,_t),Gt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+mt+"x"+_t+")."),Q}else return"data"in I&&Gt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),I;return I}function A(I){return I.type===dn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function M(I){i.generateMipmap(I)}function R(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(I,T,H,ot,it,mt=!1){if(I!==null){if(i[I]!==void 0)return i[I];Gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let _t;ot&&(_t=t.get("EXT_texture_norm16"),_t||Gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=T;if(T===i.RED&&(H===i.FLOAT&&(Q=i.R32F),H===i.HALF_FLOAT&&(Q=i.R16F),H===i.UNSIGNED_BYTE&&(Q=i.R8),H===i.UNSIGNED_SHORT&&_t&&(Q=_t.R16_EXT),H===i.SHORT&&_t&&(Q=_t.R16_SNORM_EXT)),T===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.R8UI),H===i.UNSIGNED_SHORT&&(Q=i.R16UI),H===i.UNSIGNED_INT&&(Q=i.R32UI),H===i.BYTE&&(Q=i.R8I),H===i.SHORT&&(Q=i.R16I),H===i.INT&&(Q=i.R32I)),T===i.RG&&(H===i.FLOAT&&(Q=i.RG32F),H===i.HALF_FLOAT&&(Q=i.RG16F),H===i.UNSIGNED_BYTE&&(Q=i.RG8),H===i.UNSIGNED_SHORT&&_t&&(Q=_t.RG16_EXT),H===i.SHORT&&_t&&(Q=_t.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RG8UI),H===i.UNSIGNED_SHORT&&(Q=i.RG16UI),H===i.UNSIGNED_INT&&(Q=i.RG32UI),H===i.BYTE&&(Q=i.RG8I),H===i.SHORT&&(Q=i.RG16I),H===i.INT&&(Q=i.RG32I)),T===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),H===i.UNSIGNED_INT&&(Q=i.RGB32UI),H===i.BYTE&&(Q=i.RGB8I),H===i.SHORT&&(Q=i.RGB16I),H===i.INT&&(Q=i.RGB32I)),T===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),H===i.UNSIGNED_INT&&(Q=i.RGBA32UI),H===i.BYTE&&(Q=i.RGBA8I),H===i.SHORT&&(Q=i.RGBA16I),H===i.INT&&(Q=i.RGBA32I)),T===i.RGB&&(H===i.UNSIGNED_SHORT&&_t&&(Q=_t.RGB16_EXT),H===i.SHORT&&_t&&(Q=_t.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),T===i.RGBA){let j=mt?Ar:le.getTransfer(it);H===i.FLOAT&&(Q=i.RGBA32F),H===i.HALF_FLOAT&&(Q=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Q=j===ye?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&_t&&(Q=_t.RGBA16_EXT),H===i.SHORT&&_t&&(Q=_t.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(I,T){let H;return I?T===null||T===Wn||T===hs?H=i.DEPTH24_STENCIL8:T===dn?H=i.DEPTH32F_STENCIL8:T===er&&(H=i.DEPTH24_STENCIL8,Gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Wn||T===hs?H=i.DEPTH_COMPONENT24:T===dn?H=i.DEPTH_COMPONENT32F:T===er&&(H=i.DEPTH_COMPONENT16),H}function S(I,T){return A(I)===!0||I.isFramebufferTexture&&I.minFilter!==Oe&&I.minFilter!==an?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function C(I){let T=new WeakRef(I);n.get(I).__ref=T,m.add(T),v.register(I,T,T)}function E(I){let T=n.get(I).__ref;T!==void 0&&(m.delete(T),v.unregister(T))}function L(I){P(I.target)}function B(I){D(I.target)}function P(I){I.removeEventListener("dispose",L),E(I),V(I),I.isVideoTexture&&f.delete(I),I.isHTMLTexture&&u.delete(I)}function D(I){I.removeEventListener("dispose",B),E(I),K(I)}function F(){for(let I of m){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):P(T))}m.clear(),u.clear()}function V(I){let T=n.get(I);if(T.__webglInit===void 0)return;let H=I.source,ot=p.get(H);if(ot){let it=ot[T.__cacheKey];it.usedTimes--,it.usedTimes===0&&G(I),Object.keys(ot).length===0&&p.delete(H)}n.remove(I)}function G(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let H=I.source,ot=p.get(H);delete ot[T.__cacheKey],a.memory.textures--}function K(I){let T=n.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let H=I.depthTexture;if(H&&H.renderTarget===I&&P(H),I.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(T.__webglFramebuffer[it]))for(let mt=0;mt<T.__webglFramebuffer[it].length;mt++)i.deleteFramebuffer(T.__webglFramebuffer[it][mt]);else i.deleteFramebuffer(T.__webglFramebuffer[it]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[it])}else{if(Array.isArray(T.__webglFramebuffer))for(let it=0;it<T.__webglFramebuffer.length;it++)i.deleteFramebuffer(T.__webglFramebuffer[it]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let it=0;it<T.__webglColorRenderbuffer.length;it++)T.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[it]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ot=I.textures;for(let it=0,mt=ot.length;it<mt;it++){let _t=n.get(ot[it]);_t.__webglTexture&&(i.deleteTexture(_t.__webglTexture),a.memory.textures--),n.remove(ot[it])}n.remove(I)}let Y=0;function tt(){Y=0}function pt(){return Y}function Rt(I){Y=I}function q(){let I=Y;return I>=r.maxTextures&&Gt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+r.maxTextures),Y+=1,I}function k(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function nt(I,T){let H=n.get(I);if(I.isVideoTexture&&Ne(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&H.__version!==I.version){let ot=I.image;if(ot===null)Gt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Gt("WebGLRenderer: Texture marked for update but image is incomplete");else{pe(H,I,T);return}}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+T)}function rt(I,T){let H=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){pe(H,I,T);return}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+T)}function ut(I,T){let H=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){pe(H,I,T);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+T)}function st(I,T){let H=n.get(I);if(I.version>0&&H.__version!==I.version){we(H,I,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+T)}let ct={[fa]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[da]:i.MIRRORED_REPEAT},et={[Oe]:i.NEAREST,[Ga]:i.NEAREST_MIPMAP_NEAREST,[Zc]:i.NEAREST_MIPMAP_LINEAR,[an]:i.LINEAR,[vf]:i.LINEAR_MIPMAP_NEAREST,[cs]:i.LINEAR_MIPMAP_LINEAR},yt={[bf]:i.NEVER,[ih]:i.ALWAYS,[Tf]:i.LESS,[eh]:i.LEQUAL,[wf]:i.EQUAL,[nh]:i.GEQUAL,[Af]:i.GREATER,[Ef]:i.NOTEQUAL};function ee(I,T){let H=T.magFilter,ot=T.minFilter;if(T.type===dn&&T.format!==jn&&T.format!==ri&&t.has("OES_texture_float_linear")===!1&&((H!==Oe||ot!==Oe&&ot!==Ga)&&Qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Oe,ot=ot!==Oe&&ot!==an&&T.mipmaps.length>0?Ga:Oe),i.texParameteri(I,i.TEXTURE_WRAP_S,ct[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ct[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ct[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,et[H]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,et[ot]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,yt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Oe||T.minFilter!==Zc&&T.minFilter!==cs||T.type===dn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Yt(I,T){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",L),C(T));let ot=T.source,it=p.get(ot);it===void 0&&(it={},p.set(ot,it));let mt=k(T);if(mt!==I.__cacheKey){it[mt]===void 0&&(it[mt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),it[mt].usedTimes++;let _t=it[I.__cacheKey];_t!==void 0&&(it[I.__cacheKey].usedTimes--,_t.usedTimes===0&&G(T)),I.__cacheKey=mt,I.__webglTexture=it[mt].texture}return H}function zt(I,T,H){return Math.floor(Math.floor(I/H)/T)}function Te(I,T,H,ot){let mt=I.updateRanges;if(mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,H,ot,T.data);else{mt.sort((Lt,N)=>Lt.start-N.start);let _t=0;for(let Lt=1;Lt<mt.length;Lt++){let N=mt[_t],J=mt[Lt],at=N.start+N.count,dt=zt(J.start,T.width,4),Mt=zt(N.start,T.width,4);J.start<=at+1&&dt===Mt&&zt(J.start+J.count-1,T.width,4)===dt?N.count=Math.max(N.count,J.start+J.count-N.start):(++_t,mt[_t]=J)}mt.length=_t+1;let Q=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),gt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Lt=0,N=mt.length;Lt<N;Lt++){let J=mt[Lt],at=Math.floor(J.start/4),dt=Math.ceil(J.count/4),Mt=at%T.width,bt=Math.floor(at/T.width),Vt=dt,lt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(i.TEXTURE_2D,0,Mt,bt,Vt,lt,H,ot,T.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt)}}function pe(I,T,H){let ot=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ot=i.TEXTURE_3D);let it=Yt(I,T),mt=T.source;e.bindTexture(ot,I.__webglTexture,i.TEXTURE0+H);let _t=n.get(mt);if(mt.version!==_t.__version||it===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let lt=le.getPrimaries(le.workingColorSpace),Jt=T.colorSpace===bi?null:le.getPrimaries(T.colorSpace),Ft=T.colorSpace===bi||lt===Jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let j=y(T.image,!1,r.maxTextureSize);j=Ot(T,j);let gt=o.convert(T.format,T.colorSpace),Lt=o.convert(T.type),N=b(T.internalFormat,gt,Lt,T.normalized,T.colorSpace,T.isVideoTexture);ee(ot,T);let J,at=T.mipmaps,dt=T.isVideoTexture!==!0,Mt=_t.__version===void 0||it===!0,bt=mt.dataReady,Vt=S(T,j);if(T.isDepthTexture)N=x(T.format===ri,T.type),Mt&&(dt?e.texStorage2D(i.TEXTURE_2D,1,N,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,N,j.width,j.height,0,gt,Lt,null));else if(T.isDataTexture)if(at.length>0){dt&&Mt&&e.texStorage2D(i.TEXTURE_2D,Vt,N,at[0].width,at[0].height);for(let lt=0,Jt=at.length;lt<Jt;lt++)J=at[lt],dt?bt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,J.width,J.height,gt,Lt,J.data):e.texImage2D(i.TEXTURE_2D,lt,N,J.width,J.height,0,gt,Lt,J.data);T.generateMipmaps=!1}else dt?(Mt&&e.texStorage2D(i.TEXTURE_2D,Vt,N,j.width,j.height),bt&&Te(T,j,gt,Lt)):e.texImage2D(i.TEXTURE_2D,0,N,j.width,j.height,0,gt,Lt,j.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){dt&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,N,at[0].width,at[0].height,j.depth);for(let lt=0,Jt=at.length;lt<Jt;lt++)if(J=at[lt],T.format!==qn)if(gt!==null)if(dt){if(bt)if(T.layerUpdates.size>0){let Ft=uh(J.width,J.height,T.format,T.type);for(let Tt of T.layerUpdates){let $t=J.data.subarray(Tt*Ft/J.data.BYTES_PER_ELEMENT,(Tt+1)*Ft/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,Tt,J.width,J.height,1,gt,$t)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,J.width,J.height,j.depth,gt,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,N,J.width,J.height,j.depth,0,J.data,0,0);else Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,J.width,J.height,j.depth,gt,Lt,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,N,J.width,J.height,j.depth,0,gt,Lt,J.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{dt&&Mt&&e.texStorage2D(i.TEXTURE_2D,Vt,N,at[0].width,at[0].height);for(let lt=0,Jt=at.length;lt<Jt;lt++)J=at[lt],T.format!==qn?gt!==null?dt?bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,J.width,J.height,gt,J.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,N,J.width,J.height,0,J.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?bt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,J.width,J.height,gt,Lt,J.data):e.texImage2D(i.TEXTURE_2D,lt,N,J.width,J.height,0,gt,Lt,J.data)}else if(T.isDataArrayTexture)if(dt){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,N,j.width,j.height,j.depth),bt)if(T.layerUpdates.size>0){let lt=uh(j.width,j.height,T.format,T.type);for(let Jt of T.layerUpdates){let Ft=j.data.subarray(Jt*lt/j.data.BYTES_PER_ELEMENT,(Jt+1)*lt/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Jt,j.width,j.height,1,gt,Lt,Ft)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,gt,Lt,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,j.width,j.height,j.depth,0,gt,Lt,j.data);else if(T.isData3DTexture)dt?(Mt&&e.texStorage3D(i.TEXTURE_3D,Vt,N,j.width,j.height,j.depth),bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,gt,Lt,j.data)):e.texImage3D(i.TEXTURE_3D,0,N,j.width,j.height,j.depth,0,gt,Lt,j.data);else if(T.isFramebufferTexture){if(Mt)if(dt)e.texStorage2D(i.TEXTURE_2D,Vt,N,j.width,j.height);else{let lt=j.width,Jt=j.height;for(let Ft=0;Ft<Vt;Ft++)e.texImage2D(i.TEXTURE_2D,Ft,N,lt,Jt,0,gt,Lt,null),lt>>=1,Jt>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let lt=i.canvas;if(lt.getAttribute("content")!=="drawable"&&lt.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==lt){lt.appendChild(j),u.add(T),lt.onpaint=$t=>{let Ve=$t.changedElements;for(let On of u)Ve.includes(On.image)&&(On.needsUpdate=!0)},lt.requestPaint();return}let Jt;try{Jt=lt.getElementImageDefaultSize(j)}catch($t){if($t.name!=="InvalidStateError")throw $t;lt.requestPaint();return}let Ft=Math.ceil(Jt.width),Tt=Math.ceil(Jt.height);if(Ft===0||Tt===0)return;(Mt||I.__width!==Ft||I.__height!==Tt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ft,Tt,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Ft,I.__height=Tt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Ft,height:Tt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(at.length>0){if(dt&&Mt){let lt=Zt(at[0]);e.texStorage2D(i.TEXTURE_2D,Vt,N,lt.width,lt.height)}for(let lt=0,Jt=at.length;lt<Jt;lt++)J=at[lt],dt?bt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,gt,Lt,J):e.texImage2D(i.TEXTURE_2D,lt,N,gt,Lt,J);T.generateMipmaps=!1}else if(dt){if(Mt){let lt=Zt(j);e.texStorage2D(i.TEXTURE_2D,Vt,N,lt.width,lt.height)}bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,Lt,j)}else e.texImage2D(i.TEXTURE_2D,0,N,gt,Lt,j);A(T)&&T.mipmapsAutoUpdate===!0&&M(ot),_t.__version=mt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function we(I,T,H){if(T.image.length!==6)return;let ot=Yt(I,T),it=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+H);let mt=n.get(it);if(it.version!==mt.__version||ot===!0){e.activeTexture(i.TEXTURE0+H);let _t=le.getPrimaries(le.workingColorSpace),Q=T.colorSpace===bi?null:le.getPrimaries(T.colorSpace),j=T.colorSpace===bi||_t===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let gt=T.isCompressedTexture||T.image[0].isCompressedTexture,Lt=T.image[0]&&T.image[0].isDataTexture,N=[];for(let Tt=0;Tt<6;Tt++)!gt&&!Lt?N[Tt]=y(T.image[Tt],!0,r.maxCubemapSize):N[Tt]=Lt?T.image[Tt].image:T.image[Tt],N[Tt]=Ot(T,N[Tt]);let J=N[0],at=o.convert(T.format,T.colorSpace),dt=o.convert(T.type),Mt=b(T.internalFormat,at,dt,T.normalized,T.colorSpace),bt=T.isVideoTexture!==!0,Vt=mt.__version===void 0||ot===!0,lt=it.dataReady,Jt=S(T,J);ee(i.TEXTURE_CUBE_MAP,T);let Ft;if(T.isDepthTexture){if(Mt=x(T.format===ri,T.type),Vt)if(bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Mt,J.width,J.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,Mt,J.width,J.height,0,at,dt,null)}else if(gt){bt&&Vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,Mt,J.width,J.height);for(let Tt=0;Tt<6;Tt++){Ft=N[Tt].mipmaps;for(let $t=0;$t<Ft.length;$t++){let Ve=Ft[$t];T.format!==qn?at!==null?bt?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,$t,0,0,Ve.width,Ve.height,at,Ve.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,$t,Mt,Ve.width,Ve.height,0,Ve.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,$t,0,0,Ve.width,Ve.height,at,dt,Ve.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,$t,Mt,Ve.width,Ve.height,0,at,dt,Ve.data)}}}else{if(Ft=T.mipmaps,bt&&Vt){Ft.length>0&&Jt++;let Tt=Zt(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,Mt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(Lt){bt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,N[Tt].width,N[Tt].height,at,dt,N[Tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,Mt,N[Tt].width,N[Tt].height,0,at,dt,N[Tt].data);for(let $t=0;$t<Ft.length;$t++){let On=Ft[$t].image[Tt].image;bt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,$t+1,0,0,On.width,On.height,at,dt,On.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,$t+1,Mt,On.width,On.height,0,at,dt,On.data)}}else{bt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,at,dt,N[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,Mt,at,dt,N[Tt]);for(let $t=0;$t<Ft.length;$t++){let Ve=Ft[$t];bt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,$t+1,0,0,at,dt,Ve.image[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,$t+1,Mt,at,dt,Ve.image[Tt])}}}A(T)&&T.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),mt.__version=it.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function ce(I,T,H,ot,it,mt){let _t=o.convert(H.format,H.colorSpace),Q=o.convert(H.type),j=b(H.internalFormat,_t,Q,H.normalized,H.colorSpace),gt=n.get(T),Lt=n.get(H);if(Lt.__renderTarget=T,!gt.__hasExternalTextures){let N=Math.max(1,T.width>>mt),J=Math.max(1,T.height>>mt);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,mt,j,N,J,T.depth,0,_t,Q,null):e.texImage2D(it,mt,j,N,J,0,_t,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),ft(T)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,it,Lt.__webglTexture,0,be(T)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,it,Lt.__webglTexture,mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(I,T,H){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let ot=T.depthTexture,it=ot&&ot.isDepthTexture?ot.type:null,mt=x(T.stencilBuffer,it),_t=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ft(T)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(T),mt,T.width,T.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(T),mt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,mt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,I)}else{let ot=T.textures;for(let it=0;it<ot.length;it++){let mt=ot[it],_t=o.convert(mt.format,mt.colorSpace),Q=o.convert(mt.type),j=b(mt.internalFormat,_t,Q,mt.normalized,mt.colorSpace);ft(T)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(T),j,T.width,T.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(T),j,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,j,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function oe(I,T,H){let ot=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(T.depthTexture);it.__renderTarget=T;let mt=ot?T.depthTexture.image[0]:T.depthTexture.image;(!it.__webglTexture||mt.width!==T.width||mt.height!==T.height)&&(mt.width=T.width,mt.height=T.height,T.depthTexture.needsUpdate=!0),ot?st(T.depthTexture,0):nt(T.depthTexture,0);let _t=it.__webglTexture,Q=be(T),j=ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,gt=T.depthTexture.format===ri?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===jn)ft(T)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,j,_t,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,gt,j,_t,0);else if(T.depthTexture.format===ri)ft(T)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,j,_t,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,gt,j,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ie(I){let T=n.get(I),H=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let ot=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ot){let it=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ot.removeEventListener("dispose",it)};ot.addEventListener("dispose",it),T.__depthDisposeCallback=it}T.__boundDepthTexture=ot}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(H)for(let ot=0;ot<6;ot++)oe(T.__webglFramebuffer[ot],I,ot);else I.texture.mipmaps.length>0?oe(T.__webglFramebuffer[0],I,0):oe(T.__webglFramebuffer,I,0);else if(H){T.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ot]),T.__webglDepthbuffer[ot]===void 0)T.__webglDepthbuffer[ot]=i.createRenderbuffer(),fe(T.__webglDepthbuffer[ot],I,!1);else{let it=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=T.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,mt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),fe(T.__webglDepthbuffer,I,!1);else{let it=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function De(I,T,H){let ot=n.get(I);T!==void 0&&ce(ot.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Ie(I)}function Ae(I){let T=I.texture,H=n.get(I),ot=n.get(T);I.addEventListener("dispose",B),C(I);let it=I.textures,mt=I.isWebGLCubeRenderTarget===!0,_t=it.length>1;if(_t||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=T.version,a.memory.textures++),mt){H.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0){H.__webglFramebuffer[Q]=[];for(let j=0;j<T.mipmaps.length;j++)H.__webglFramebuffer[Q][j]=i.createFramebuffer()}else H.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(T.mipmaps.length>0){H.__webglFramebuffer=[];for(let Q=0;Q<T.mipmaps.length;Q++)H.__webglFramebuffer[Q]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(_t)for(let Q=0,j=it.length;Q<j;Q++){let gt=n.get(it[Q]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&ft(I)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Q=0;Q<it.length;Q++){let j=it[Q];H.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[Q]);let gt=o.convert(j.format,j.colorSpace),Lt=o.convert(j.type),N=b(j.internalFormat,gt,Lt,j.normalized,j.colorSpace,I.isXRRenderTarget===!0),J=be(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,N,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,H.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),fe(H.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(mt){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),ee(i.TEXTURE_CUBE_MAP,T);for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)ce(H.__webglFramebuffer[Q][j],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,j);else ce(H.__webglFramebuffer[Q],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);A(T)?M(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let Q=0,j=it.length;Q<j;Q++){let gt=it[Q],Lt=n.get(gt),N=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(N=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,Lt.__webglTexture),ee(N,gt),ce(H.__webglFramebuffer,I,gt,i.COLOR_ATTACHMENT0+Q,N,0),A(gt)&&M(N)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Q=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,ot.__webglTexture),ee(Q,T),T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)ce(H.__webglFramebuffer[j],I,T,i.COLOR_ATTACHMENT0,Q,j);else ce(H.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,Q,0);A(T)?M(Q):T.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&Ie(I)}function U(I){let T=I.textures;for(let H=0,ot=T.length;H<ot;H++){let it=T[H];if(A(it)&&it.mipmapsAutoUpdate===!0){let mt=R(I),_t=n.get(it).__webglTexture;e.bindTexture(mt,_t),M(mt),e.unbindTexture()}}}let _e=[];function ne(I){if(I.samples>0){if(ft(I)===!1){let T=I.textures,H=I.width,ot=I.height,it=i.COLOR_BUFFER_BIT,mt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(I),Q=T.length>1;if(Q)for(let gt=0;gt<T.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let gt=0;gt<T.length;gt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[gt]);let Lt=n.get(T[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Lt,0)}i.blitFramebuffer(0,0,H,ot,0,0,H,ot,it,i.NEAREST),c===!0&&(_e.length=0,_e.push(i.COLOR_ATTACHMENT0+gt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&_e.push(mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_e))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let gt=0;gt<T.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,_t.__webglColorRenderbuffer[gt]);let Lt=n.get(T[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,Lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function be(I){return Math.min(r.maxSamples,I.samples)}function ft(I){let T=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ne(I){let T=a.render.frame;f.get(I)!==T&&(f.set(I,T),I.update())}function Ot(I,T){let H=I.colorSpace,ot=I.format,it=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==wr&&H!==bi&&(le.getTransfer(H)===ye?(ot!==qn||it!==_n)&&Gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):kt("WebGLTextures: Unsupported texture color space:",H)),T}function Zt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(h.width=I.naturalWidth||I.width,h.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(h.width=I.displayWidth,h.height=I.displayHeight):(h.width=I.width,h.height=I.height),h}this.allocateTextureUnit=q,this.resetTextureUnits=tt,this.getTextureUnits=pt,this.setTextureUnits=Rt,this.setTexture2D=nt,this.setTexture2DArray=rt,this.setTexture3D=ut,this.setTextureCube=st,this.rebindTextures=De,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=ft,this.dispose=F}function Zx(i,t){function e(n,r=bi){let o,a=le.getTransfer(r);if(n===_n)return i.UNSIGNED_BYTE;if(n===Ha)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jc)return i.BYTE;if(n===$c)return i.SHORT;if(n===er)return i.UNSIGNED_SHORT;if(n===Va)return i.INT;if(n===Wn)return i.UNSIGNED_INT;if(n===dn)return i.FLOAT;if(n===Xn)return i.HALF_FLOAT;if(n===jc)return i.ALPHA;if(n===th)return i.RGB;if(n===qn)return i.RGBA;if(n===jn)return i.DEPTH_COMPONENT;if(n===ri)return i.DEPTH_STENCIL;if(n===Xa)return i.RED;if(n===qa)return i.RED_INTEGER;if(n===Vi)return i.RG;if(n===Ya)return i.RG_INTEGER;if(n===Za)return i.RGBA_INTEGER;if(n===to||n===eo||n===no||n===io)if(a===ye)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===to)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===eo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===no)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===io)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===to)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===eo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===no)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===io)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ja||n===$a||n===Ka||n===Qa)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Ja)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$a)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ka)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qa)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ja||n===tl||n===el||n===nl||n===il||n===so||n===sl)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===ja||n===tl)return a===ye?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===el)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(n===nl)return o.COMPRESSED_R11_EAC;if(n===il)return o.COMPRESSED_SIGNED_R11_EAC;if(n===so)return o.COMPRESSED_RG11_EAC;if(n===sl)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===rl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===_l||n===xl)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===rl)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ol)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===al)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ll)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cl)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hl)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ul)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fl)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dl)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pl)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ml)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gl)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_l)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xl)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vl||n===yl||n===Ml)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===vl)return a===ye?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ml)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sl||n===bl||n===ro||n===Tl)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Sl)return o.COMPRESSED_RED_RGTC1_EXT;if(n===bl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ro)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function Qx(i,t){function e(g,_){g.matrixAutoUpdate===!0&&g.updateMatrix(),_.value.copy(g.matrix)}function n(g,_){_.color.getRGB(g.fogColor.value,lh(i)),_.isFog?(g.fogNear.value=_.near,g.fogFar.value=_.far):_.isFogExp2&&(g.fogDensity.value=_.density)}function r(g,_,y,A,M){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?o(g,_):_.isMeshLambertMaterial?(o(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(o(g,_),u(g,_)):_.isMeshPhongMaterial?(o(g,_),f(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(o(g,_),d(g,_),_.isMeshPhysicalMaterial&&p(g,_,M)):_.isMeshMatcapMaterial?(o(g,_),m(g,_)):_.isMeshDepthMaterial?o(g,_):_.isMeshDistanceMaterial?(o(g,_),v(g,_)):_.isMeshNormalMaterial?o(g,_):_.isLineBasicMaterial?(a(g,_),_.isLineDashedMaterial&&l(g,_)):_.isPointsMaterial?c(g,_,y,A):_.isSpriteMaterial?h(g,_):_.isShadowMaterial?(g.color.value.copy(_.color),g.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function o(g,_){g.opacity.value=_.opacity,_.color&&g.diffuse.value.copy(_.color),_.emissive&&g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.bumpMap&&(g.bumpMap.value=_.bumpMap,e(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===fn&&(g.bumpScale.value*=-1)),_.normalMap&&(g.normalMap.value=_.normalMap,e(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===fn&&g.normalScale.value.negate()),_.displacementMap&&(g.displacementMap.value=_.displacementMap,e(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias),_.emissiveMap&&(g.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,g.emissiveMapTransform)),_.specularMap&&(g.specularMap.value=_.specularMap,e(_.specularMap,g.specularMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest);let y=t.get(_),A=y.envMap,M=y.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(M)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(xd),g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio),_.lightMap&&(g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,g.lightMapTransform)),_.aoMap&&(g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,g.aoMapTransform))}function a(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform))}function l(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function c(g,_,y,A){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*y,g.scale.value=A*.5,_.map&&(g.map.value=_.map,e(_.map,g.uvTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function h(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function f(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,1e-4)}function u(g,_){_.gradientMap&&(g.gradientMap.value=_.gradientMap)}function d(g,_){g.metalness.value=_.metalness,_.metalnessMap&&(g.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,g.metalnessMapTransform)),g.roughness.value=_.roughness,_.roughnessMap&&(g.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,g.roughnessMapTransform)),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)}function p(g,_,y){g.ior.value=_.ior,_.diffuseRoughness>0&&(g.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),_.sheen>0&&(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(g.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,g.sheenColorMapTransform)),_.sheenRoughnessMap&&(g.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,g.sheenRoughnessMapTransform))),_.clearcoat>0&&(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(g.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,g.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(g.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===fn&&g.clearcoatNormalScale.value.negate())),_.dispersion>0&&(g.dispersion.value=_.dispersion),_.retroreflectivity>0&&(g.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(g.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,g.iridescenceMapTransform)),_.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),_.transmission>0&&(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),_.transmissionMap&&(g.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,g.transmissionMapTransform)),g.thickness.value=_.thickness,_.thicknessMap&&(g.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(g.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap&&(g.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,g.specularColorMapTransform)),_.specularIntensityMap&&(g.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,_){_.matcap&&(g.matcap.value=_.matcap)}function v(g,_){let y=t.get(_).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function jx(i,t,e,n){let r={},o={};function a(y,A){let M=A.program;n.uniformBlockBinding(y,M,r[y.id])}function l(y,A){let M=r[y.id];M===void 0&&(m(y),M=c(y),r[y.id]=M,y.addEventListener("dispose",g));let R=A.program;n.updateUBOMapping(y,R);let b=t.render.frame;o[y.id]!==b&&(h(y),o[y.id]=b)}function c(y){let A=i.createBuffer(),M=y.__size,R=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,M,R),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function h(y){let A=r[y.id],M=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let b=0,x=M.length;b<x;b++){let S=M[b];if(Array.isArray(S))for(let C=0,E=S.length;C<E;C++)f(S[C],b,C,R);else f(S,b,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,A,M,R){if(d(y,A,M,R)===!0){let b=y.__offset,x=y.value;if(Array.isArray(x)){let S=0;for(let C=0;C<x.length;C++){let E=x[C],L=v(E,!0);u(E,y.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,y.__data)}}function u(y,A,M){typeof y=="number"||typeof y=="boolean"?A[M]=y:y.isMatrix3?(A[M]=y.elements[0],A[M+1]=y.elements[1],A[M+2]=y.elements[2],A[M+3]=0,A[M+4]=y.elements[3],A[M+5]=y.elements[4],A[M+6]=y.elements[5],A[M+7]=0,A[M+8]=y.elements[6],A[M+9]=y.elements[7],A[M+10]=y.elements[8],A[M+11]=0):ArrayBuffer.isView(y)?A.set(y.subarray(0,A.length-M),M):y.toArray(A,M)}function d(y,A,M,R){let b=y.value,x=A+"_"+M;if(Array.isArray(b)){R[x]===void 0&&(R[x]=[]);let S=R[x],C=!1;for(let E=0;E<b.length;E++)p(b[E],S,E)===!0&&(C=!0);return C}return p(b,R,x)}function p(y,A,M){if(A[M]===void 0)return typeof y=="number"||typeof y=="boolean"?A[M]=y:ArrayBuffer.isView(y)?A[M]=y.slice():A[M]=y.clone(),!0;{let R=A[M];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return A[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function m(y){let A=y.uniforms,M=0,R=16;for(let x=0,S=A.length;x<S;x++){let C=Array.isArray(A[x])?A[x]:[A[x]];for(let E=0,L=C.length;E<L;E++){let B=C[E],P=Array.isArray(B.value)?B.value:[B.value],D=Array.isArray(A[x])||Array.isArray(B.value),F=M;for(let G=0,K=P.length;G<K;G++){let Y=P[G],tt=v(Y,D),pt=M%R,Rt=pt%tt.boundary,q=pt+Rt;M+=Rt,q!==0&&R-q<tt.storage&&(M+=R-q),G===0&&(F=M),M+=tt.storage}let V=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new V((M-F)/Float32Array.BYTES_PER_ELEMENT),B.__offset=F}}let b=M%R;return b>0&&(M+=R-b),y.__size=M,y.__cache={},this}function v(y,A){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Gt("WebGLRenderer: Unsupported uniform value type.",y),A===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(y){let A=y.target;A.removeEventListener("dispose",g),i.deleteBuffer(r[A.id]),delete r[A.id],delete o[A.id]}function _(){for(let y in r)i.deleteBuffer(r[y]);r={},o={}}return{bind:a,update:l,dispose:_}}function ev(){return oi===null&&(oi=new Ir(tv,16,16,Vi,Xn),oi.name="DFG_LUT",oi.minFilter=an,oi.magFilter=an,oi.wrapS=Kn,oi.wrapT=Kn,oi.generateMipmaps=!1,oi.needsUpdate=!0),oi}var mm,gm,_m,xm,vm,ym,Mm,Sm,bm,Tm,wm,Am,Em,Rm,Cm,Im,Pm,Lm,Dm,Nm,Um,Fm,Om,Bm,zm,km,Gm,Vm,Hm,Wm,Xm,qm,Ym,Zm,Jm,$m,Km,Qm,jm,t0,e0,n0,i0,s0,r0,o0,a0,l0,c0,h0,u0,f0,d0,p0,m0,g0,_0,x0,v0,y0,M0,S0,b0,T0,w0,A0,E0,R0,C0,I0,P0,L0,D0,N0,U0,F0,O0,B0,z0,k0,G0,V0,H0,W0,X0,q0,Y0,Z0,J0,$0,K0,Q0,j0,tg,eg,ng,ig,sg,rg,og,ag,lg,cg,hg,ug,fg,dg,pg,mg,gg,_g,xg,vg,yg,Mg,Sg,bg,Tg,wg,Ag,Eg,Rg,Cg,Ig,Pg,Lg,Dg,Ng,Ug,Fg,Og,Bg,zg,kg,Gg,Vg,Hg,Wg,Xg,qg,Yg,Kt,lo,Cl,Zg,Hf,Jg,mh,wt,ai,El,Kg,cd,Wf,i_,s_,hd,ud,r_,o_,a_,Pl,x_,fd,dd,pd,md,gd,_d,Xf,qf,Yf,Zf,Jf,gh,_h,xh,dh,ir,ax,lx,Qf,fx,Rl,xx,yx,Sx,Tx,Ax,Cx,yh,Mh,Ox,Gx,Vx,Hx,Wx,ad,oo,ph,Jx,$x,Sh,bh,Kx,xd,tv,oi,Ll,Ul=Ei(()=>{fh();fh();mm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gm=`#ifdef USE_ALPHAHASH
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
#endif`,_m=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ym=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mm=`#ifdef USE_AOMAP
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
#endif`,Sm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bm=`#ifdef USE_BATCHING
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
#endif`,Tm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Am=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Em=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rm=`#ifdef USE_IRIDESCENCE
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
#endif`,Cm=`#ifdef USE_BUMPMAP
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
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Bm=`#define PI 3.141592653589793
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
} // validated`,zm=`vec3 transformedNormal = objectNormal;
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
#endif`,km=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$m=`#ifdef USE_ENVMAP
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
#endif`,Km=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e0=`#ifdef USE_GRADIENTMAP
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
}`,n0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,o0=`#ifdef USE_ANISOTROPY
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
#endif`,a0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u0=`PhysicalMaterial material;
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
#endif`,f0=`uniform sampler2D dfgLUT;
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
}`,d0=`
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
#endif`,p0=`#if defined( RE_IndirectDiffuse )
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
#endif`,m0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,_0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,x0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,M0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,T0=`#if defined( USE_POINTS_UV )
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
#endif`,w0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,A0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R0=`#if defined( USE_MORPHCOLORS )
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
#endif`,C0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I0=`#ifdef USE_MORPHTARGETS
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
#endif`,P0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,D0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,O0=`#ifdef USE_NORMALMAP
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
#endif`,B0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,z0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,W0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Z0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,j0=`float getShadowMask() {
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
}`,tg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eg=`#ifdef USE_SKINNING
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
#endif`,ng=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ig=`#ifdef USE_SKINNING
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
#endif`,sg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,og=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ag=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lg=`#ifdef USE_TRANSMISSION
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
#endif`,cg=`#ifdef USE_TRANSMISSION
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mg=`uniform sampler2D t2D;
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_g=`uniform float backgroundBlurriness;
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
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yg=`#include <common>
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
}`,Mg=`#if DEPTH_PACKING == 3200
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
}`,Sg=`#define DISTANCE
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
}`,bg=`#define DISTANCE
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ag=`uniform float scale;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Rg=`#include <common>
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Ig=`#define LAMBERT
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
}`,Pg=`#define LAMBERT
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
}`,Lg=`#define MATCAP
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
}`,Dg=`#define MATCAP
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
}`,Ng=`#define NORMAL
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
}`,Ug=`#define NORMAL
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
}`,Fg=`#define PHONG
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
}`,Og=`#define PHONG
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
}`,Bg=`#define STANDARD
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
}`,zg=`#define STANDARD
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
}`,kg=`#define TOON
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
}`,Gg=`#define TOON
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
}`,Vg=`uniform float size;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,Wg=`#include <common>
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
}`,Xg=`uniform vec3 color;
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
}`,qg=`uniform float rotation;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:mm,alphahash_pars_fragment:gm,alphamap_fragment:_m,alphamap_pars_fragment:xm,alphatest_fragment:vm,alphatest_pars_fragment:ym,aomap_fragment:Mm,aomap_pars_fragment:Sm,batching_pars_vertex:bm,batching_vertex:Tm,begin_vertex:wm,beginnormal_vertex:Am,bsdfs:Em,iridescence_fragment:Rm,bumpmap_pars_fragment:Cm,clipping_planes_fragment:Im,clipping_planes_pars_fragment:Pm,clipping_planes_pars_vertex:Lm,clipping_planes_vertex:Dm,color_fragment:Nm,color_pars_fragment:Um,color_pars_vertex:Fm,color_vertex:Om,common:Bm,defaultnormal_vertex:zm,displacementmap_pars_vertex:km,displacementmap_vertex:Gm,emissivemap_fragment:Vm,emissivemap_pars_fragment:Hm,colorspace_fragment:Wm,colorspace_pars_fragment:Xm,envmap_fragment:qm,envmap_common_pars_fragment:Ym,envmap_pars_fragment:Zm,envmap_pars_vertex:Jm,envmap_physical_pars_fragment:o0,envmap_vertex:$m,fog_vertex:Km,fog_pars_vertex:Qm,fog_fragment:jm,fog_pars_fragment:t0,gradientmap_pars_fragment:e0,lightmap_pars_fragment:n0,lights_lambert_fragment:i0,lights_lambert_pars_fragment:s0,lights_pars_begin:r0,lights_toon_fragment:a0,lights_toon_pars_fragment:l0,lights_phong_fragment:c0,lights_phong_pars_fragment:h0,lights_physical_fragment:u0,lights_physical_pars_fragment:f0,lights_fragment_begin:d0,lights_fragment_maps:p0,lights_fragment_end:m0,lightprobes_pars_fragment:g0,logdepthbuf_fragment:_0,logdepthbuf_pars_fragment:x0,logdepthbuf_pars_vertex:v0,logdepthbuf_vertex:y0,map_fragment:M0,map_pars_fragment:S0,map_particle_fragment:b0,map_particle_pars_fragment:T0,metalnessmap_fragment:w0,metalnessmap_pars_fragment:A0,morphinstance_vertex:E0,morphcolor_vertex:R0,morphnormal_vertex:C0,morphtarget_pars_vertex:I0,morphtarget_vertex:P0,normal_fragment_begin:L0,normal_fragment_maps:D0,normal_pars_fragment:N0,normal_pars_vertex:U0,normal_vertex:F0,normalmap_pars_fragment:O0,clearcoat_normal_fragment_begin:B0,clearcoat_normal_fragment_maps:z0,clearcoat_pars_fragment:k0,iridescence_pars_fragment:G0,opaque_fragment:V0,packing:H0,premultiplied_alpha_fragment:W0,project_vertex:X0,dithering_fragment:q0,dithering_pars_fragment:Y0,roughnessmap_fragment:Z0,roughnessmap_pars_fragment:J0,shadowmap_pars_fragment:$0,shadowmap_pars_vertex:K0,shadowmap_vertex:Q0,shadowmask_pars_fragment:j0,skinbase_vertex:tg,skinning_pars_vertex:eg,skinning_vertex:ng,skinnormal_vertex:ig,specularmap_fragment:sg,specularmap_pars_fragment:rg,tonemapping_fragment:og,tonemapping_pars_fragment:ag,transmission_fragment:lg,transmission_pars_fragment:cg,uv_pars_fragment:hg,uv_pars_vertex:ug,uv_vertex:fg,worldpos_vertex:dg,background_vert:pg,background_frag:mg,backgroundCube_vert:gg,backgroundCube_frag:_g,cube_vert:xg,cube_frag:vg,depth_vert:yg,depth_frag:Mg,distance_vert:Sg,distance_frag:bg,equirect_vert:Tg,equirect_frag:wg,linedashed_vert:Ag,linedashed_frag:Eg,meshbasic_vert:Rg,meshbasic_frag:Cg,meshlambert_vert:Ig,meshlambert_frag:Pg,meshmatcap_vert:Lg,meshmatcap_frag:Dg,meshnormal_vert:Ng,meshnormal_frag:Ug,meshphong_vert:Fg,meshphong_frag:Og,meshphysical_vert:Bg,meshphysical_frag:zg,meshtoon_vert:kg,meshtoon_frag:Gg,points_vert:Vg,points_frag:Hg,shadow_vert:Wg,shadow_frag:Xg,sprite_vert:qg,sprite_frag:Yg},lo=class extends cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Dr(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ii(5,5,5),o=new Ln({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:as});o.uniforms.tEquirect.value=e;let a=new gn(r,o),l=e.minFilter;return e.minFilter===cs&&(e.minFilter=an),new Qs(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let o=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(o)}},Cl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Qs(1,10,null),this._boxMesh=new gn(new ii(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Si||t.mapping===Gi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let r=this._boxMesh,o=this._cubeCamera;r.material=n,o.renderTarget=t,o.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),o.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};Zg=256,Hf=256,Jg=512,mh=class{constructor(t){this._cubeMapGenerator=new Cl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let r=e*9-1,o=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(Al(6/o),16),Zg),l=Math.min(2*a,Hf),c=2/l,h=2/a,f=Math.max(Math.sqrt(Math.max(o*o-h*h/3-c*c/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Il(a,!1,!1),n.texture.minFilter=an);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=$g());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(f*f),d.level.value=Math.log2(u.width/l),d.sourceSize.value=l,d.radius.value=a>16?Math.ceil(4*f/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,r=t.mapping===Si||t.mapping===Gi?e[0].width||e[0].image.width:e.width/8,o=Math.min(Math.max(Al(r),Hf),Jg);return this._sourceTarget!==null&&this._sourceTarget.width!==o&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Il(o,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};wt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},ai={basic:{uniforms:nn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:nn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Ht(0)},envMapIntensity:{value:1}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:nn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:nn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:nn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:nn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:nn([wt.points,wt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:nn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:nn([wt.common,wt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:nn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:nn([wt.sprite,wt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distance:{uniforms:nn([wt.common,wt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distance_vert,fragmentShader:Kt.distance_frag},shadow:{uniforms:nn([wt.lights,wt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};ai.physical={uniforms:nn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};El={r:0,b:0,g:0},Kg=new me,cd=new Xt;cd.set(-1,0,0,0,1,0,0,0,1);Wf=256,i_=3,s_=20,hd=256,ud=16,r_=3,o_=new O,a_=new Ht,Pl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Cl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,r=100,o={}){let{size:a=256,position:l=o_}=o,c=this._renderer;this._setSize(a);let h=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,p=c.autoClearDepth,m=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(a_));let g=new Qs(n,r,f);return g.position.copy(l),g.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=p,c.autoClearStencil=m,t.background=v,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Wf,Al(t))}_fromTexture(t,e){t.mapping===Si||t.mapping===Gi?this._setSize(t.image.length===0?Wf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Il(t,!1,!1),n=Math.log2(t)-i_;for(let r=0;r<=n;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Il(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=l_(),this._integrationMaterial=c_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(e/ud);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-r_)o.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=l>0?Math.log2(e)+.5*Math.log2(6/(hd*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=h_());let n=this._blurMaterial,r=n.uniforms,o=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=o.texture,this._cubeMapGenerator.render(t,0,n),r.envMap.value=t.texture,this._cubeMapGenerator.render(o,0,n)}};x_={[kc]:"LINEAR_TONE_MAPPING",[Gc]:"REINHARD_TONE_MAPPING",[Vc]:"CINEON_TONE_MAPPING",[Hc]:"ACES_FILMIC_TONE_MAPPING",[Xc]:"AGX_TONE_MAPPING",[qc]:"NEUTRAL_TONE_MAPPING",[Wc]:"CUSTOM_TONE_MAPPING"};fd=new ln,dd=new vi(1,1),pd=new Nr(1),md=new Rr,gd=new xa,_d=new Dr,Xf=[],qf=[],Yf=new Float32Array(16),Zf=new Float32Array(9),Jf=new Float32Array(4);gh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=z_(e.type)}},_h=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rx(e.type)}},xh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let o=0,a=r.length;o!==a;++o){let l=r[o];l.setValue(t,e[l.id],n)}}},dh=/(\w+)(\])?(\[|\.)?/g;ir=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),c=t.getUniformLocation(e,l.name);ox(l,c,this)}let r=[],o=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):o.push(a);r.length>0&&(this.seq=r.concat(o))}setValue(t,e,n,r){let o=this.map[e];o!==void 0&&o.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let o=0,a=e.length;o!==a;++o){let l=e[o],c=n[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,o=t.length;r!==o;++r){let a=t[r];a.id in e&&n.push(a)}return n}};ax=37297,lx=0;Qf=new Xt;fx={[kc]:"Linear",[Gc]:"Reinhard",[Vc]:"Cineon",[Hc]:"ACESFilmic",[Xc]:"AgX",[qc]:"Neutral",[Wc]:"Custom"};Rl=new O;xx=/^[ \t]*#include +<([\w\d./]+)>/gm;yx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Sx={[os]:"SHADOWMAP_TYPE_PCF",[js]:"SHADOWMAP_TYPE_VSM"};Tx={[Gi]:"ENVMAP_MODE_REFRACTION"};Ax={[zc]:"ENVMAP_BLENDING_MULTIPLY",[_f]:"ENVMAP_BLENDING_MIX",[xf]:"ENVMAP_BLENDING_ADD"};Cx=0,yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Mh(t),e.set(t,n)),n}},Mh=class{constructor(t){this.id=Cx++,this.code=t,this.usedTimes=0}};Ox=0;Gx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vx=`uniform sampler2D shadow_pass;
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
}`,Hx=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Wx=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],ad=new me,oo=new O,ph=new O;Jx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$x=`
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

}`,Sh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ur(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ln({vertexShader:Jx,fragmentShader:$x,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new gn(new Ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bh=class extends ti{constructor(t,e){super();let n=this,r=null,o=1,a=null,l="local-floor",c=1,h=null,f=null,u=null,d=null,p=null,m=null,v=typeof XRWebGLBinding<"u",g=new Sh,_={},y=e.getContextAttributes(),A=null,M=null,R=[],b=[],x=new It,S=null,C=null,E=new mn;E.viewport=new Re;let L=new mn;L.viewport=new Re;let B=[E,L],P=new ka,D=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let nt=R[k];return nt===void 0&&(nt=new Bs,R[k]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(k){let nt=R[k];return nt===void 0&&(nt=new Bs,R[k]=nt),nt.getGripSpace()},this.getHand=function(k){let nt=R[k];return nt===void 0&&(nt=new Bs,R[k]=nt),nt.getHandSpace()};function V(k){let nt=b.indexOf(k.inputSource);if(nt===-1)return;let rt=R[nt];rt!==void 0&&(rt.update(k.inputSource,k.frame,h||a),rt.dispatchEvent({type:k.type,data:k.inputSource}))}function G(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",K);for(let k=0;k<R.length;k++){let nt=b[k];nt!==null&&(b[k]=null,R[k].disconnect(nt))}D=null,F=null,g.reset();for(let k in _)delete _[k];if(t.setRenderTarget(A),p=null,d=null,u=null,r=null,M=null,q.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),C!==null){let k=C.camera;k.fov=C.fov,k.zoom=C.zoom,k.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){o=k,n.isPresenting===!0&&Gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){l=k,n.isPresenting===!0&&Gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(k){h=k},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(k){if(r=k,r!==null){if(A=t.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",G),r.addEventListener("inputsourceschange",K),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,ut=null,st=null;y.depth&&(st=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=y.stencil?ri:jn,ut=y.stencil?hs:Wn);let ct={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:o};u=this.getBinding(),d=u.createProjectionLayer(ct),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new cn(d.textureWidth,d.textureHeight,{format:qn,type:_n,depthTexture:new vi(d.textureWidth,d.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let rt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(r,e,rt),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new cn(p.framebufferWidth,p.framebufferHeight,{format:qn,type:_n,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await r.requestReferenceSpace(l),q.setContext(r),q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(k){for(let nt=0;nt<k.removed.length;nt++){let rt=k.removed[nt],ut=b.indexOf(rt);ut>=0&&(b[ut]=null,R[ut].disconnect(rt))}for(let nt=0;nt<k.added.length;nt++){let rt=k.added[nt],ut=b.indexOf(rt);if(ut===-1){for(let ct=0;ct<R.length;ct++)if(ct>=b.length){b.push(rt),ut=ct;break}else if(b[ct]===null){b[ct]=rt,ut=ct;break}if(ut===-1)break}let st=R[ut];st&&st.connect(rt)}}function Y(k,nt){nt===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(nt.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(r===null)return;let nt=k.near,rt=k.far;g.texture!==null&&(g.depthNear>0&&(nt=g.depthNear),g.depthFar>0&&(rt=g.depthFar)),P.near=L.near=E.near=nt,P.far=L.far=E.far=rt,(D!==P.near||F!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),D=P.near,F=P.far),P.layers.mask=k.layers.mask|6,E.layers.mask=P.layers.mask&-5,L.layers.mask=P.layers.mask&-3;let ut=k.parent,st=P.cameras;Y(P,ut);for(let ct=0;ct<st.length;ct++)Y(st[ct],ut);P.projectionMatrix.copy(E.projectionMatrix),P.projectionMatrixInverse.copy(E.projectionMatrixInverse),C===null&&k.isPerspectiveCamera&&(C={camera:k,fov:k.fov,zoom:k.zoom}),tt(k,P,ut)};function tt(k,nt,rt){rt===null?k.matrix.copy(nt.matrixWorld):(k.matrix.copy(rt.matrixWorld),k.matrix.invert(),k.matrix.multiply(nt.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(nt.projectionMatrix),k.projectionMatrixInverse.copy(nt.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=ma*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(k){c=k,d!==null&&(d.fixedFoveation=k),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=k)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(k){return _[k]};let pt=null;function Rt(k,nt){if(f=nt.getViewerPose(h||a),m=nt,f!==null){let rt=f.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let ut=!1;rt.length!==P.cameras.length&&(P.cameras.length=0,ut=!0);for(let yt=0;yt<rt.length;yt++){let ee=rt[yt],Yt=null;if(p!==null)Yt=p.getViewport(ee);else{let Te=u.getViewSubImage(d,ee);Yt=Te.viewport,yt===0&&(t.setRenderTargetTextures(M,Te.colorTexture,Te.depthStencilTexture),t.setRenderTarget(M))}let zt=B[yt];zt===void 0&&(zt=new mn,zt.layers.enable(yt),zt.viewport=new Re,B[yt]=zt),zt.matrix.fromArray(ee.transform.matrix),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.projectionMatrix.fromArray(ee.projectionMatrix),zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),yt===0&&(P.matrix.copy(zt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ut===!0&&P.cameras.push(zt)}let st=r.enabledFeatures;if(st&&st.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let yt=u.getDepthInformation(rt[0]);yt&&yt.isValid&&yt.texture&&g.init(yt,r.renderState)}if(st&&st.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let yt=0;yt<rt.length;yt++){let ee=rt[yt].camera;if(ee){let Yt=_[ee];Yt||(Yt=new Ur,_[ee]=Yt);let zt=u.getCameraImage(ee);Yt.sourceTexture=zt}}}}for(let rt=0;rt<R.length;rt++){let ut=b[rt],st=R[rt];ut!==null&&st!==void 0&&st.update(ut,nt,h||a)}pt&&pt(k,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),m=null}let q=new ld;q.setAnimationLoop(Rt),this.setAnimationLoop=function(k){pt=k},this.dispose=function(){}}},Kx=new me,xd=new Xt;xd.set(-1,0,0,0,1,0,0,0,1);tv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),oi=null;Ll=class{constructor(t={}){let{canvas:e=Cf(),context:n=null,depth:r=!0,stencil:o=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=_n}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let v=p,g=new Set([Za,Ya,qa]),_=new Set([_n,Wn,er,hs,Ha,Wa]),y=new Uint32Array(4),A=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,b=null,x=[],S=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,L=!1,B=null,P=null,D=null,F=null;this._outputColorSpace=Je;let V=0,G=0,K=null,Y=-1,tt=null,pt=new Re,Rt=new Re,q=null,k=new Ht(0),nt=0,rt=e.width,ut=e.height,st=1,ct=null,et=null,yt=new Re(0,0,rt,ut),ee=new Re(0,0,rt,ut),Yt=!1,zt=new Di,Te=new va,pe=!1,we=!1,ce=new me,fe=new O,oe=new Re,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},De=!1;function Ae(){return K===null?st:1}let U=n;function _e(w,z){return e.getContext(w,z)}let ne,be,ft,Ne,Ot,Zt,I,T,H,ot,it,mt,_t,Q,j,gt,Lt,N,J,at,dt,Mt,bt;try{let w={alpha:!0,depth:r,stencil:o,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Jt,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),U===null){let z="webgl2";if(U=_e(z,w),U===null)throw _e(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(w){throw e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),kt("WebGLRenderer: "+w.message),w}function Vt(){ne=new f_(U),ne.init(),dt=new Zx(U,ne),be=new e_(U,ne,t,dt),ft=new qx(U,ne),be.reversedDepthBuffer&&d&&ft.buffers.depth.setReversed(!0),P=U.createFramebuffer(),D=U.createFramebuffer(),F=U.createFramebuffer(),Ne=new m_(U),Ot=new Lx,Zt=new Yx(U,ne,ft,Ot,be,dt,Ne),I=new u_(E),T=new pm(U),Mt=new jg(U,T),H=new d_(U,T,Ne,Mt),ot=new __(U,H,T,Mt,Ne),N=new g_(U,be,Zt),j=new n_(Ot),it=new Px(E,I,ne,be,Mt,j),mt=new Qx(E,Ot),_t=new Nx,Q=new kx(ne),Lt=new Qg(E,I,ft,ot,m,c),gt=new Xx(E,ot,be),bt=new jx(U,Ne,be,ft),J=new t_(U,ne,Ne),at=new p_(U,ne,Ne),Ne.programs=it.programs,E.capabilities=be,E.extensions=ne,E.properties=Ot,E.renderLists=_t,E.shadowMap=gt,E.state=ft,E.info=Ne}v!==_n&&(C=new v_(v,e.width,e.height,l,r,o));let lt=new bh(E,U);this.xr=lt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=ne.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ne.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(w){w===void 0||w===st||(st=w,this.setSize(rt,ut,!1))},this.getSize=function(w){return w.set(rt,ut)},this.setSize=function(w,z,Z=!0){if(lt.isPresenting){Gt("WebGLRenderer: Can't change size while VR device is presenting.");return}rt=w,ut=z,e.width=Math.floor(w*st),e.height=Math.floor(z*st),Z===!0&&(e.style.width=w+"px",e.style.height=z+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,w,z)},this.getDrawingBufferSize=function(w){return w.set(rt*st,ut*st).floor()},this.setDrawingBufferSize=function(w,z,Z){rt=w,ut=z,st=Z,e.width=Math.floor(w*Z),e.height=Math.floor(z*Z),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,w,z)},this.setEffects=function(w){if(v===_n){kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let z=0;z<w.length;z++)if(w[z].isOutputPass===!0){Gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(pt)},this.getViewport=function(w){return w.copy(yt)},this.setViewport=function(w,z,Z,W){w.isVector4?yt.set(w.x,w.y,w.z,w.w):yt.set(w,z,Z,W),ft.viewport(pt.copy(yt).multiplyScalar(Ae()).round())},this.getScissor=function(w){return w.copy(ee)},this.setScissor=function(w,z,Z,W){w.isVector4?ee.set(w.x,w.y,w.z,w.w):ee.set(w,z,Z,W),ft.scissor(Rt.copy(ee).multiplyScalar(Ae()).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(w){ft.setScissorTest(Yt=w)},this.setOpaqueSort=function(w){ct=w},this.setTransparentSort=function(w){et=w},this.getClearColor=function(w){return w.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(w=!0,z=!0,Z=!0){let W=0;if(w){let X=!1;if(K!==null){let xt=K.texture.format;X=g.has(xt)}if(X){let xt=K.texture.type,Dt=_.has(xt),vt=Lt.getClearColor(),Ct=Lt.getClearAlpha(),Bt=vt.r,Wt=vt.g,ae=vt.b;Dt?(y[0]=Bt,y[1]=Wt,y[2]=ae,y[3]=Ct,U.clearBufferuiv(U.COLOR,0,y)):(A[0]=Bt,A[1]=Wt,A[2]=ae,A[3]=Ct,U.clearBufferiv(U.COLOR,0,A))}else W|=U.COLOR_BUFFER_BIT}z&&(W|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&U.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),B=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),C!==null&&C.dispose(),Lt.dispose(),_t.dispose(),Q.dispose(),Zt.dispose(),Ot.dispose(),I.dispose(),ot.dispose(),H.dispose(),Mt.dispose(),bt.dispose(),it.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Vh),lt.removeEventListener("sessionend",Hh),Ji.stop()};function Jt(w){w.preventDefault(),rh("WebGLRenderer: Context Lost."),L=!0}function Ft(){rh("WebGLRenderer: Context Restored."),L=!1;let w=Ne.autoReset,z=gt.enabled,Z=gt.autoUpdate,W=gt.needsUpdate,X=gt.type;Vt(),Ne.autoReset=w,gt.enabled=z,gt.autoUpdate=Z,gt.needsUpdate=W,gt.type=X}function Tt(w){kt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function $t(w){let z=w.target;z.removeEventListener("dispose",$t),Ve(z)}function Ve(w){On(w),Ot.remove(w)}function On(w){let z=Ot.get(w).programs;z!==void 0&&(z.forEach(function(Z){it.releaseProgram(Z)}),(w.isShaderMaterial||w.isNodeMaterial)&&it.releaseShaderCache(w))}this.renderBufferDirect=function(w,z,Z,W,X,xt){z===null&&(z=Ie);let Dt=X.isMesh&&X.matrixWorld.determinantAffine()<0,vt=Wd(w,z,Z,W,X);ft.setMaterial(W,Dt);let Ct=Z.index,Bt=1;if(W.wireframe===!0){if(Ct=H.getWireframeAttribute(Z),Ct===void 0)return;Bt=2}let Wt=Z.drawRange,ae=Z.attributes.position,Ut=Wt.start*Bt,ie=(Wt.start+Wt.count)*Bt;xt!==null&&(Ut=Math.max(Ut,xt.start*Bt),ie=Math.min(ie,(xt.start+xt.count)*Bt)),Ct!==null?(Ut=Math.max(Ut,0),ie=Math.min(ie,Ct.count)):ae!=null&&(Ut=Math.max(Ut,0),ie=Math.min(ie,ae.count));let ze=ie-Ut;if(ze<0||ze===1/0)return;Mt.setup(X,W,vt,Z,Ct);let Ce,Ee=J;if(Ct!==null&&(Ce=T.get(Ct),Ee=at,Ee.setIndex(Ce)),X.isMesh)W.wireframe===!0?(ft.setLineWidth(W.wireframeLinewidth*Ae()),Ee.setMode(U.LINES)):Ee.setMode(U.TRIANGLES);else if(X.isLine){let Ke=W.linewidth;Ke===void 0&&(Ke=1),ft.setLineWidth(Ke*Ae()),X.isLineSegments?Ee.setMode(U.LINES):X.isLineLoop?Ee.setMode(U.LINE_LOOP):Ee.setMode(U.LINE_STRIP)}else X.isPoints?Ee.setMode(U.POINTS):X.isSprite&&Ee.setMode(U.TRIANGLES);if(X.isBatchedMesh)if(ne.get("WEBGL_multi_draw"))Ee.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ke=X._multiDrawStarts,Nt=X._multiDrawCounts,rn=X._multiDrawCount,xe=Ct?T.get(Ct).bytesPerElement:1,$i=Ot.get(W).currentProgram.getUniforms();for(let Qe=0;Qe<rn;Qe++)$i.setValue(U,"_gl_DrawID",Qe),Ee.render(Ke[Qe]/xe,Nt[Qe])}else if(X.isInstancedMesh)Ee.renderInstances(Ut,ze,X.count);else if(Z.isInstancedBufferGeometry){let Ke=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Nt=Math.min(Z.instanceCount,Ke);Ee.renderInstances(Ut,ze,Nt)}else Ee.render(Ut,ze)};function Gh(w,z,Z,W){B!==null&&w.isNodeMaterial&&B.setObject(W,w),pe===!0&&j.setState(w,Z,!1),w.transparent===!0&&w.side===En&&w.forceSinglePass===!1?(w.side=fn,w.needsUpdate=!0,dr(w,z,W),w.side=ki,w.needsUpdate=!0,dr(w,z,W),w.side=En):dr(w,z,W)}this.compile=function(w,z,Z=null){Z===null&&(Z=w),B!==null&&B.renderStart(w,z,Z),b=Q.get(Z),b.init(z),S.push(b),Z.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),w!==Z&&w.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),b.setupLights(),B!==null&&B.updateLights(b.state.lightsArray),we=this.localClippingEnabled,pe=j.init(this.clippingPlanes,we),pe===!0&&j.setGlobalState(this.clippingPlanes,z),B!==null&&gt.render(b.state.shadowsArray,Z,z);let W=new Set;return w.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let xt=X.material;if(xt)if(Array.isArray(xt))for(let Dt=0;Dt<xt.length;Dt++){let vt=xt[Dt];Gh(vt,Z,z,X),W.add(vt)}else Gh(xt,Z,z,X),W.add(xt)}),b=S.pop(),B!==null&&B.renderEnd(),W},this.compileAsync=function(w,z,Z=null){let W=this.compile(w,z,Z);return new Promise(X=>{function xt(){if(W.forEach(function(Dt){let Ct=Ot.get(Dt).currentProgram;(Ct===void 0||Ct.isReady())&&W.delete(Dt)}),W.size===0){X(w);return}setTimeout(xt,10)}ne.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let Hl=null;function Vd(w){Hl&&Hl(w)}function Vh(){Ji.stop()}function Hh(){Ji.start()}let Ji=new ld;Ji.setAnimationLoop(Vd),typeof self<"u"&&Ji.setContext(self),this.setAnimationLoop=function(w){Hl=w,lt.setAnimationLoop(w),w===null?Ji.stop():Ji.start()},lt.addEventListener("sessionstart",Vh),lt.addEventListener("sessionend",Hh),this.render=function(w,z){if(z!==void 0&&z.isCamera!==!0){kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;B!==null&&B.renderStart(w,z);let Z=lt.enabled===!0&&lt.isPresenting===!0,W=C!==null&&(K===null||Z)&&C.begin(E,K);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(z),z=lt.getCamera()),w.isScene===!0&&w.onBeforeRender(E,w,z,K),b=Q.get(w,S.length),b.init(z),b.state.textureUnits=Zt.getTextureUnits(),S.push(b),ce.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Te.setFromArrayCamera(z):zt.setFromProjectionMatrix(ce,Pn,z.reversedDepth),we=this.localClippingEnabled,pe=j.init(this.clippingPlanes,we),R=_t.get(w,x.length),R.init(),x.push(R),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let Dt=E.xr.getDepthSensingMesh();Dt!==null&&Wl(Dt,z,-1/0,E.sortObjects)}Wl(w,z,0,E.sortObjects),R.finish(),B!==null&&B.updateLights(b.state.lightsArray),E.sortObjects===!0&&R.sort(ct,et),De=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,De&&Lt.addToRenderList(R,w),this.info.autoReset===!0&&this.info.reset(),pe===!0&&j.beginShadows();let X=b.state.shadowsArray;if(gt.render(X,w,z),pe===!0&&j.endShadows(),(W&&C.hasRenderPass())===!1){let Dt=R.opaque,vt=R.transmissive;if(b.setupLights(),z.isArrayCamera){let Ct=z.cameras;if(vt.length>0)for(let Bt=0,Wt=Ct.length;Bt<Wt;Bt++){let ae=Ct[Bt];Xh(Dt,vt,w,ae)}De&&Lt.render(w);for(let Bt=0,Wt=Ct.length;Bt<Wt;Bt++){let ae=Ct[Bt];Wh(R,w,ae,ae.viewport)}}else vt.length>0&&Xh(Dt,vt,w,z),De&&Lt.render(w),Wh(R,w,z)}K!==null&&G===0&&(Zt.updateMultisampleRenderTarget(K),Zt.updateRenderTargetMipmap(K)),W&&C.end(E),w.isScene===!0&&w.onAfterRender(E,w,z),Mt.resetDefaultState(),Y=-1,tt=null,S.pop(),S.length>0?(b=S[S.length-1],Zt.setTextureUnits(b.state.textureUnits),pe===!0&&j.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,B!==null&&B.renderEnd()};function Wl(w,z,Z,W){if(w.visible===!1)return;if(w.layers.test(z.layers)){if(w.isGroup)Z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(z);else if(w.isLight)b.pushLight(w),w.castShadow&&b.pushShadow(w);else if(w.isSprite){let Dt=z.isArrayCamera?Te:zt;if(!w.frustumCulled||w.intersectsFrustum(Dt)){W&&oe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ce);let vt=ot.update(w),Ct=w.material;Ct.visible&&R.push(w,vt,Ct,Z,oe.z,null,z)}}else if(w.isMesh||w.isLine||w.isPoints){let Dt=z.isArrayCamera?Te:zt;if(!w.frustumCulled||w.intersectsFrustum(Dt)){let vt=ot.update(w),Ct=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),oe.copy(w.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),oe.copy(vt.boundingSphere.center)),oe.applyMatrix4(w.matrixWorld).applyMatrix4(ce)),Array.isArray(Ct)){let Bt=vt.groups;for(let Wt=0,ae=Bt.length;Wt<ae;Wt++){let Ut=Bt[Wt],ie=Ct[Ut.materialIndex];ie&&ie.visible&&R.push(w,vt,ie,Z,oe.z,Ut,z)}}else Ct.visible&&R.push(w,vt,Ct,Z,oe.z,null,z)}}}let xt=w.children;for(let Dt=0,vt=xt.length;Dt<vt;Dt++)Wl(xt[Dt],z,Z,W)}function Wh(w,z,Z,W){let{opaque:X,transmissive:xt,transparent:Dt}=w;b.setupLightsView(Z),pe===!0&&j.setGlobalState(E.clippingPlanes,Z),W&&ft.viewport(pt.copy(W)),X.length>0&&bo(X,z,Z),xt.length>0&&bo(xt,z,Z),Dt.length>0&&bo(Dt,z,Z),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Xh(w,z,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[W.id]===void 0){let Ut=ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[W.id]=new cn(1,1,{generateMipmaps:!0,type:Ut?Xn:_n,minFilter:cs,samples:Math.max(4,be.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}let xt=b.state.transmissionRenderTarget[W.id],Dt=W.viewport||pt;xt.setSize(Dt.z*E.transmissionResolutionScale,Dt.w*E.transmissionResolutionScale);let vt=E.getRenderTarget(),Ct=E.getActiveCubeFace(),Bt=E.getActiveMipmapLevel();E.setRenderTarget(xt),E.getClearColor(k),nt=E.getClearAlpha(),nt<1&&E.setClearColor(16777215,.5),E.clear(),De&&Lt.render(Z);let Wt=E.toneMapping;E.toneMapping=si;let ae=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),b.setupLightsView(W),pe===!0&&j.setGlobalState(E.clippingPlanes,W),bo(w,Z,W),Zt.updateMultisampleRenderTarget(xt),Zt.updateRenderTargetMipmap(xt),ne.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let ie=0,ze=z.length;ie<ze;ie++){let Ce=z[ie],{object:Ee,geometry:Ke,material:Nt,group:rn}=Ce;if(Nt.side===En&&Ee.layers.test(W.layers)){let xe=Nt.side;Nt.side=fn,Nt.needsUpdate=!0,qh(Ee,Z,W,Ke,Nt,rn),Nt.side=xe,Nt.needsUpdate=!0,Ut=!0}}Ut===!0&&(Zt.updateMultisampleRenderTarget(xt),Zt.updateRenderTargetMipmap(xt))}E.setRenderTarget(vt,Ct,Bt),E.setClearColor(k,nt),ae!==void 0&&(W.viewport=ae),E.toneMapping=Wt}function bo(w,z,Z){let W=z.isScene===!0?z.overrideMaterial:null;for(let X=0,xt=w.length;X<xt;X++){let Dt=w[X],{object:vt,geometry:Ct,group:Bt}=Dt,Wt=Dt.material;Wt.allowOverride===!0&&W!==null&&(Wt=W),vt.layers.test(Z.layers)&&qh(vt,z,Z,Ct,Wt,Bt)}}function qh(w,z,Z,W,X,xt){B!==null&&X.isNodeMaterial&&B.setObject(w,X),w.onBeforeRender(E,z,Z,W,X,xt),w.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),X.onBeforeRender(E,z,Z,W,w,xt),X.transparent===!0&&X.side===En&&X.forceSinglePass===!1?(X.side=fn,X.needsUpdate=!0,E.renderBufferDirect(Z,z,W,X,w,xt),X.side=ki,X.needsUpdate=!0,E.renderBufferDirect(Z,z,W,X,w,xt),X.side=En):E.renderBufferDirect(Z,z,W,X,w,xt),w.onAfterRender(E,z,Z,W,X,xt)}function Yh(w){let z=0;for(let Z of w)Z.texture!==null&&z++;return z}function dr(w,z,Z){z.isScene!==!0&&(z=Ie);let W=Ot.get(w),X=b.state.lights,xt=b.state.shadowsArray,Dt=X.state.version,vt=it.getParameters(w,X.state,xt,z,Z,b.state.lightProbeGridArray),Ct=it.getProgramCacheKey(vt),Bt=W.programs;W.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?z.environment:null,W.fog=z.fog;let Wt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;W.envMap=I.get(w.envMap||W.environment,Wt),W.envMapRotation=W.environment!==null&&w.envMap===null?z.environmentRotation:w.envMapRotation,Bt===void 0&&(w.addEventListener("dispose",$t),Bt=new Map,W.programs=Bt,W.programVariants=new Map);let ae=Bt.get(Ct);if(ae!==void 0){if(W.currentProgram===ae&&W.lightsStateVersion===Dt)return Jh(w,vt),ae}else vt.uniforms=it.getUniforms(w),B!==null&&w.isNodeMaterial&&B.build(w,Z,vt),w.onBeforeCompile(vt,E),ae=it.acquireProgram(vt,Ct),Bt.set(Ct,ae),W.uniforms=vt.uniforms;let Ut=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ut.clippingPlanes=j.uniform),Jh(w,vt),W.needsLights=qd(w),W.lightsStateVersion=Dt,W.needsLights&&(Ut.ambientLightColor.value=X.state.ambient,Ut.sunLights.value=X.state.sun,Ut.sunLightShadows.value=X.state.sunShadow,Ut.directionalLights.value=X.state.directional,Ut.directionalLightShadows.value=X.state.directionalShadow,Ut.spotLights.value=X.state.spot,Ut.spotLightShadows.value=X.state.spotShadow,Ut.rectAreaLights.value=X.state.rectArea,Ut.ltc_1.value=X.state.rectAreaLTC1,Ut.ltc_2.value=X.state.rectAreaLTC2,Ut.pointLights.value=X.state.point,Ut.pointLightShadows.value=X.state.pointShadow,Ut.hemisphereLights.value=X.state.hemi,Ut.sunShadowMatrix.value=X.state.sunShadowMatrix,Ut.sunShadowCascade.value=X.state.sunShadowCascade,Ut.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ut.spotLightMatrix.value=X.state.spotLightMatrix,Ut.spotLightMap.value=X.state.spotLightMap,Ut.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=Yh(b.state.lightProbeGridArray),W.currentProgram=ae,W.uniformsList=null,ae}function Hd(w,z,Z,W,X){let xt=Ot.get(w),Dt=xt.currentProgram.id+","+W+","+X,vt=xt.programVariants.get(Dt);return vt===void 0?(vt=dr(w,z,Z),xt.programVariants.set(Dt,vt)):(xt.currentProgram=vt,xt.uniformsList=null,xt.outputColorSpace=W,xt.toneMapping=X),vt}function Zh(w){if(w.uniformsList===null){let z=w.currentProgram.getUniforms();w.uniformsList=ir.seqWithValue(z.seq,w.uniforms)}return w.uniformsList}function Jh(w,z){let Z=Ot.get(w);Z.outputColorSpace=z.outputColorSpace,Z.batching=z.batching,Z.batchingColor=z.batchingColor,Z.instancing=z.instancing,Z.instancingColor=z.instancingColor,Z.instancingMorph=z.instancingMorph,Z.skinning=z.skinning,Z.morphTargets=z.morphTargets,Z.morphNormals=z.morphNormals,Z.morphColors=z.morphColors,Z.morphTargetsCount=z.morphTargetsCount,Z.numClippingPlanes=z.numClippingPlanes,Z.numIntersection=z.numClipIntersection,Z.vertexAlphas=z.vertexAlphas,Z.vertexTangents=z.vertexTangents,Z.toneMapping=z.toneMapping}function Wd(w,z,Z,W,X){z.isScene!==!0&&(z=Ie),Zt.resetTextureUnits();let xt=z.fog,Dt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?z.environment:null,vt=K===null?E.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:le.workingColorSpace,Ct=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Bt=I.get(W.envMap||Dt,Ct),Wt=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ae=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ut=!!Z.morphAttributes.position,ie=!!Z.morphAttributes.normal,ze=!!Z.morphAttributes.color,Ce=si;W.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ce=E.toneMapping);let Ee=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ke=Ee!==void 0?Ee.length:0,Nt=Ot.get(W),rn=b.state.lights;if(pe===!0&&(we===!0||w!==tt)){let Pe=w===tt&&W.id===Y;j.setState(W,w,Pe)}let xe=!1,$i=!1;W.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==rn.state.version||X.isBatchedMesh&&Nt.batching===!1||!X.isBatchedMesh&&Nt.batching===!0||X.isBatchedMesh&&Nt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Nt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Nt.instancing===!1||!X.isInstancedMesh&&Nt.instancing===!0||X.isSkinnedMesh&&Nt.skinning===!1||!X.isSkinnedMesh&&Nt.skinning===!0||X.isInstancedMesh&&Nt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Nt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Nt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Nt.instancingMorph===!1&&X.morphTexture!==null||Nt.envMap!==Bt||W.fog===!0&&Nt.fog!==xt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==j.numPlanes||Nt.numIntersection!==j.numIntersection)||Nt.vertexAlphas!==Wt||Nt.vertexTangents!==ae||Nt.morphTargets!==Ut||Nt.morphNormals!==ie||Nt.morphColors!==ze||Nt.morphTargetsCount!==Ke||Nt.numLightProbeGrids!==Yh(b.state.lightProbeGridArray)?xe=!0:(Nt.outputColorSpace!==vt||Nt.toneMapping!==Ce)&&($i=!0):(xe=!0,Nt.__version=W.version);let Qe=Nt.currentProgram;(xe===!0||$i===!0)&&(Qe=$i===!0?Hd(W,z,X,vt,Ce):dr(W,z,X),B&&W.isNodeMaterial&&B.onUpdateProgram(W,Qe,Nt));let To=!1,Ai=!1,Ki=!1,de=Qe.getUniforms(),Ze=Nt.uniforms;if(ft.useProgram(Qe.program)&&(To=!0,Ai=!0,Ki=!0),W.id!==Y&&(Y=W.id,Ai=!0),To||tt!==w){ft.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),de.setValue(U,"projectionMatrix",w.projectionMatrix),de.setValue(U,"viewMatrix",w.matrixWorldInverse);let Xe=de.map.cameraPosition;Xe!==void 0&&Xe.setValue(U,fe.setFromMatrixPosition(w.matrixWorld)),be.logarithmicDepthBuffer&&de.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&de.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),tt!==w&&(tt=w,Ai=!0,Ki=!0)}if(Nt.needsLights&&(rn.state.sunShadowMap.length>0&&de.setValue(U,"sunShadowMap",rn.state.sunShadowMap,Zt),rn.state.directionalShadowMap.length>0&&de.setValue(U,"directionalShadowMap",rn.state.directionalShadowMap,Zt),rn.state.spotShadowMap.length>0&&de.setValue(U,"spotShadowMap",rn.state.spotShadowMap,Zt),rn.state.pointShadowMap.length>0&&de.setValue(U,"pointShadowMap",rn.state.pointShadowMap,Zt)),X.isSkinnedMesh){de.setOptional(U,X,"bindMatrix"),de.setOptional(U,X,"bindMatrixInverse");let Pe=X.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),de.setValue(U,"boneTexture",Pe.boneTexture,Zt))}X.isBatchedMesh&&(de.setOptional(U,X,"batchingTexture"),de.setValue(U,"batchingTexture",X._matricesTexture,Zt),de.setOptional(U,X,"batchingIdTexture"),de.setValue(U,"batchingIdTexture",X._indirectTexture,Zt),de.setOptional(U,X,"batchingColorTexture"),X._colorsTexture!==null&&de.setValue(U,"batchingColorTexture",X._colorsTexture,Zt));let Bn=Z.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&N.update(X,Z,Qe),(Ai||Nt.receiveShadow!==X.receiveShadow)&&(Nt.receiveShadow=X.receiveShadow,de.setValue(U,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&z.environment!==null&&(Ze.envMapIntensity.value=z.environmentIntensity),Ze.dfgLUT!==void 0&&(Ze.dfgLUT.value=ev()),Ai){if(de.setValue(U,"toneMappingExposure",E.toneMappingExposure),Nt.needsLights&&Xd(Ze,Ki),xt&&W.fog===!0&&mt.refreshFogUniforms(Ze,xt),mt.refreshMaterialUniforms(Ze,W,st,ut,b.state.transmissionRenderTarget[w.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let Pe=M,Xe=0;for(let Zn of b.state.lightProbeGridArray)Zn.texture!==null&&(Pe.textures[Xe]=Zn.texture,Pe.min[Xe]=Zn.boundingBox.min,Pe.max[Xe]=Zn.boundingBox.max,Pe.resolution[Xe]=Zn.resolution,Pe.intensity[Xe]=Zn.intensity,Xe++);for(let Zn in Pe)Pe[Zn].length=Xe;Ze.probesSH.value=Pe.textures,Ze.probesMin.value=Pe.min,Ze.probesMax.value=Pe.max,Ze.probesResolution.value=Pe.resolution,Ze.probesIntensity.value=Pe.intensity}ir.upload(U,Zh(Nt),Ze,Zt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ir.upload(U,Zh(Nt),Ze,Zt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&de.setValue(U,"center",X.center),de.setValue(U,"modelViewMatrix",X.modelViewMatrix),de.setValue(U,"normalMatrix",X.normalMatrix),de.setValue(U,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Pe=W.uniformsGroups;for(let Xe=0,Zn=Pe.length;Xe<Zn;Xe++){let Kh=Pe[Xe];bt.update(Kh,Qe),bt.bind(Kh,Qe)}}return Qe}function Xd(w,z){w.ambientLightColor.needsUpdate=z,w.sunLights.needsUpdate=z,w.sunLightShadows.needsUpdate=z,w.directionalLights.needsUpdate=z,w.directionalLightShadows.needsUpdate=z,w.pointLights.needsUpdate=z,w.pointLightShadows.needsUpdate=z,w.spotLights.needsUpdate=z,w.spotLightShadows.needsUpdate=z,w.rectAreaLights.needsUpdate=z,w.hemisphereLights.needsUpdate=z}function qd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(w,z,Z){let W=Ot.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ot.get(w.texture).__webglTexture=z,Ot.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,z){let Z=Ot.get(w);Z.__webglFramebuffer=z,Z.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(w,z=0,Z=0){K=w,V=z,G=Z;let W=null,X=!1,xt=!1;if(w){let vt=Ot.get(w);if(vt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(U.FRAMEBUFFER,vt.__webglFramebuffer),pt.copy(w.viewport),Rt.copy(w.scissor),q=w.scissorTest,ft.viewport(pt),ft.scissor(Rt),ft.setScissorTest(q),Y=-1;return}else if(vt.__webglFramebuffer===void 0)Zt.setupRenderTarget(w);else if(vt.__hasExternalTextures)Zt.rebindTextures(w,Ot.get(w.texture).__webglTexture,Ot.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Wt=w.depthTexture;if(vt.__boundDepthTexture!==Wt){if(Wt!==null&&Ot.has(Wt)&&(w.width!==Wt.image.width||w.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(w)}}let Ct=w.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(xt=!0);let Bt=Ot.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Bt[z])?W=Bt[z][Z]:W=Bt[z],X=!0):w.samples>0&&Zt.useMultisampledRTT(w)===!1?W=Ot.get(w).__webglMultisampledFramebuffer:Array.isArray(Bt)?W=Bt[Z]:W=Bt,pt.copy(w.viewport),Rt.copy(w.scissor),q=w.scissorTest}else pt.copy(yt).multiplyScalar(st).round(),Rt.copy(ee).multiplyScalar(st).round(),q=Yt;if(Z!==0&&(W=P),ft.bindFramebuffer(U.FRAMEBUFFER,W)&&ft.drawBuffers(w,W),ft.viewport(pt),ft.scissor(Rt),ft.setScissorTest(q),X){let vt=Ot.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+z,vt.__webglTexture,Z)}else if(xt){let vt=z;for(let Ct=0;Ct<w.textures.length;Ct++){let Bt=Ot.get(w.textures[Ct]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ct,Bt.__webglTexture,Z,vt)}}else if(w!==null&&Z!==0){let vt=Ot.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,vt.__webglTexture,Z)}Y=-1};function $h(w){let z=Ot.get(w);return(z.__readFormat!==w.format||z.__readType!==w.type)&&(z.__readFormat=w.format,z.__readType=w.type,z.__formatReadable=be.textureFormatReadable(w.format),z.__typeReadable=be.textureTypeReadable(w.type)),z}this.readRenderTargetPixels=function(w,z,Z,W,X,xt,Dt,vt=0){if(!(w&&w.isWebGLRenderTarget)){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Ot.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ct=Ct[Dt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct){let Bt=ft.getBoundFramebuffer(U.READ_FRAMEBUFFER);ft.bindFramebuffer(U.READ_FRAMEBUFFER,Ct);try{let Wt=w.textures[vt],ae=Wt.format,Ut=Wt.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+vt);let ie=$h(Wt);if(ie.__formatReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ie.__typeReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=w.width-W&&Z>=0&&Z<=w.height-X&&U.readPixels(z,Z,W,X,dt.convert(ae),dt.convert(Ut),xt)}finally{ft.bindFramebuffer(U.READ_FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(w,z,Z,W,X,xt,Dt,vt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Ot.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ct=Ct[Dt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct)if(z>=0&&z<=w.width-W&&Z>=0&&Z<=w.height-X){let Bt=ft.getBoundFramebuffer(U.READ_FRAMEBUFFER);ft.bindFramebuffer(U.READ_FRAMEBUFFER,Ct);let Wt=w.textures[vt],ae=Wt.format,Ut=Wt.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+vt);let ie=$h(Wt);if(ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ze=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ze),U.bufferData(U.PIXEL_PACK_BUFFER,xt.byteLength,U.STREAM_READ),U.readPixels(z,Z,W,X,dt.convert(ae),dt.convert(Ut),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ft.bindFramebuffer(U.READ_FRAMEBUFFER,Bt);let Ce=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Pf(U,Ce,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ze),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,xt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(ze),U.deleteSync(Ce),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,z=null,Z=0){let W=Math.pow(2,-Z),X=Math.floor(w.image.width*W),xt=Math.floor(w.image.height*W),Dt=z!==null?z.x:0,vt=z!==null?z.y:0;Zt.setTexture2D(w,0),ft.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,Z,0,0,Dt,vt,X,xt),ft.unbindTexture()},this.copyTextureToTexture=function(w,z,Z=null,W=null,X=0,xt=0){let Dt,vt,Ct,Bt,Wt,ae,Ut,ie,ze,Ce=w.isCompressedTexture?w.mipmaps[xt]:w.image;if(Z!==null)Dt=Z.max.x-Z.min.x,vt=Z.max.y-Z.min.y,Ct=Z.isBox3?Z.max.z-Z.min.z:1,Bt=Z.min.x,Wt=Z.min.y,ae=Z.isBox3?Z.min.z:0;else{let de=Math.pow(2,-X);Dt=Math.floor(w.width*de),vt=Math.floor(w.height*de),w.isDataArrayTexture?Ct=Ce.depth:w.isData3DTexture?Ct=Math.floor(Ce.depth*de):Ct=1,Bt=0,Wt=0,ae=0}W!==null?(Ut=W.x,ie=W.y,ze=W.z):(Ut=0,ie=0,ze=0);let Ee=dt.convert(z.format),Ke=dt.convert(z.type),Nt;z.isData3DTexture?(Zt.setTexture3D(z,0),Nt=U.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Zt.setTexture2DArray(z,0),Nt=U.TEXTURE_2D_ARRAY):(Zt.setTexture2D(z,0),Nt=U.TEXTURE_2D),ft.activeTexture(U.TEXTURE0),ft.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,z.flipY),ft.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),ft.pixelStorei(U.UNPACK_ALIGNMENT,z.unpackAlignment);let rn=ft.getParameter(U.UNPACK_ROW_LENGTH),xe=ft.getParameter(U.UNPACK_IMAGE_HEIGHT),$i=ft.getParameter(U.UNPACK_SKIP_PIXELS),Qe=ft.getParameter(U.UNPACK_SKIP_ROWS),To=ft.getParameter(U.UNPACK_SKIP_IMAGES);ft.pixelStorei(U.UNPACK_ROW_LENGTH,Ce.width),ft.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ce.height),ft.pixelStorei(U.UNPACK_SKIP_PIXELS,Bt),ft.pixelStorei(U.UNPACK_SKIP_ROWS,Wt),ft.pixelStorei(U.UNPACK_SKIP_IMAGES,ae);let Ai=w.isDataArrayTexture||w.isData3DTexture,Ki=z.isDataArrayTexture||z.isData3DTexture;if(w.isDepthTexture){let de=Ot.get(w),Ze=Ot.get(z),Bn=Ot.get(de.__renderTarget),Pe=Ot.get(Ze.__renderTarget);ft.bindFramebuffer(U.READ_FRAMEBUFFER,Bn.__webglFramebuffer),ft.bindFramebuffer(U.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Xe=0;Xe<Ct;Xe++)Ai&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ot.get(w).__webglTexture,X,ae+Xe),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ot.get(z).__webglTexture,xt,ze+Xe)),U.blitFramebuffer(Bt,Wt,Bt+Dt,Wt+vt,Ut,ie,Ut+Dt,ie+vt,U.DEPTH_BUFFER_BIT,U.NEAREST);ft.bindFramebuffer(U.READ_FRAMEBUFFER,null),ft.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(X!==0||w.isRenderTargetTexture||Ot.has(w)){let de=Ot.get(w),Ze=Ot.get(z);ft.bindFramebuffer(U.READ_FRAMEBUFFER,D),ft.bindFramebuffer(U.DRAW_FRAMEBUFFER,F);for(let Bn=0;Bn<Ct;Bn++)Ai?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,de.__webglTexture,X,ae+Bn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,de.__webglTexture,X),Ki?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ze.__webglTexture,xt,ze+Bn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ze.__webglTexture,xt),X!==0?U.blitFramebuffer(Bt,Wt,Bt+Dt,Wt+vt,Ut,ie,Ut+Dt,ie+vt,U.COLOR_BUFFER_BIT,U.NEAREST):Ki?U.copyTexSubImage3D(Nt,xt,Ut,ie,ze+Bn,Bt,Wt,Dt,vt):U.copyTexSubImage2D(Nt,xt,Ut,ie,Bt,Wt,Dt,vt);ft.bindFramebuffer(U.READ_FRAMEBUFFER,null),ft.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ki?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(Nt,xt,Ut,ie,ze,Dt,vt,Ct,Ee,Ke,Ce.data):z.isCompressedArrayTexture?U.compressedTexSubImage3D(Nt,xt,Ut,ie,ze,Ce.width,Ce.height,Ct,Ee,Ce.data):U.texSubImage3D(Nt,xt,Ut,ie,ze,Dt,vt,Ct,Ee,Ke,Ce):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,xt,Ut,ie,Dt,vt,Ee,Ke,Ce.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,xt,Ut,ie,Ce.width,Ce.height,Ee,Ce.data):U.texSubImage2D(U.TEXTURE_2D,xt,Ut,ie,Dt,vt,Ee,Ke,Ce);ft.pixelStorei(U.UNPACK_ROW_LENGTH,rn),ft.pixelStorei(U.UNPACK_IMAGE_HEIGHT,xe),ft.pixelStorei(U.UNPACK_SKIP_PIXELS,$i),ft.pixelStorei(U.UNPACK_SKIP_ROWS,Qe),ft.pixelStorei(U.UNPACK_SKIP_IMAGES,To),xt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&U.generateMipmap(Nt),ft.unbindTexture()},this.initRenderTarget=function(w){Ot.get(w).__webglFramebuffer===void 0&&Zt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Zt.setTextureCube(w,0):w.isData3DTexture?Zt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Zt.setTexture2DArray(w,0):Zt.setTexture2D(w,0),ft.unbindTexture()},this.resetState=function(){V=0,G=0,K=null,ft.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}}});function yd(i,t,e){let n=(i+(e?.5:0)+(t?.8:0))%1,r=.6,o=1.48*r;if(n<r)return{reach:o/2-n*1.48,lift:0};let a=(n-r)/(1-r);return{reach:o*(a*a*(3-2*a)-.5),lift:.19*Math.sin(Math.PI*a)**2}}function ar(i,t,e,n,r,o,a,l=null){let c=Math.max(0,Math.min(.1,(n-(i.lastTime??n))/1e3)),h=t-(i.x??t),f=e-(i.z??e);i.lastTime=n,i.x=t,i.z=e;let u=Math.hypot(h,f)/r,d=u>1e-4&&!a,p=l?l.yaw:d?Math.atan2(h,f):-t*.035;(i.yaw==null||a)&&(i.yaw=p);let m=p-i.yaw;i.yaw+=Math.atan2(Math.sin(m),Math.cos(m))*(1-Math.exp(-c*(l?7:d?23:10))),i.cycle=a?0:((i.cycle||0)+u/1.48)%1;let v=(g,_,y)=>g+Math.sign(_-g)*Math.min(Math.abs(_-g),y*c);i.walk=a?0:v(i.walk||0,l?l.step:d?1:0,d?8:4),i.nap=a?Number(o):v(i.nap||0,o&&!d?1:0,d?10:2.6)}function Md(i,t,e,n,r,o,a,l,c){let h=i?0:1-t,f=c?0:Math.max(-.35,Math.min(.35,(n-r)*.065));return[(a?.56+.12*Math.sin(12*o):-.16+.048*Math.sin(o*2))*h+.085*t,(f+.125*Math.sin(o*1.38))*h*(1-e)+.14*t,(l?.27*Math.sin(o*5):.069*Math.cos(o))*h-.18*t]}function Sd(i,t,e,n,r=!1,o=null){let a={look:0,tilt:0,pitch:0,bow:0,stretch:0,left:0,right:0,wash:0,blink:0,mouth:0,twitch:0,wag:0,jump:0,twist:0,lean:0,turn:0,face:0,nap:!1,spark:0,joy:0,tap:0,guard:0,shift:0};if(r||n?.type==="sleep")return a;let l=i/1e3,c=l+t*1.713,h=!n||["sit","habit","moment"].includes(n.type);if(a.wag=[.22,.14,.3,.05,.33,.09,.11][e]*Math.sin(c*(e===3?.89:2.16)),a.twitch=h?.24*Math.max(0,Math.sin(c*1.43))**32*Math.sin(32*c):0,h&&(a.blink=Dn(c%11,6,6.34,6.72,7.19),a.pitch=e===6?-.12:e===3?.085:0,a.tilt=(e===0?.14:.05)*Math.sin(c*.86)),n?.type==="love"&&(a.tilt=.18*Math.sin(c*5),a.pitch=-.13,a.wag=.28*Math.sin(c*4)),n?.type==="together"){let m=(i-n.start-n.out)/1e3,v=n.side,g=n.hold/1e3,_=Dn(m,-.28,.6,g-.55,g+.23);if(a.face=_,a.turn=v*(n.kind==="nap"?.22:n.kind==="tag"?1.12+.13*n.height:.68),a.look=v*_*.32,a.wag*=1-_*.7,n.kind==="nap")a.nap=m>.6&&m<g-.88,a.blink=Dn(m,.18,.61,g-.87,g-.39),a.tilt=-v*.16*_;else if(n.kind==="tag"){if(o){let{raise:y,reach:A,coil:M,duck:R,flick:b}=o;a.guard=-v*y,a.tap=A,a.shift=.105*A-.075*M-.14*R,a.bow=.51*M+.26*A+.32*R,a.pitch=(.24+.12*n.height)*_+.14*A-.17*R,a.tilt=v*(.11*M-.18*R+.075*b),a.twitch=.25*b,a.wag+=.21*v*(M-b),a.blink=.69*R}}else{let y=n.kind==="rub",A=Dn(m,.4,1.26,g-1.42,g-.39);a.lean=v*A*(y?.11:.08),a.tilt=v*A*(.18+.09*Math.sin(m*4)),a.blink=A,a.joy=A,y?a.pitch=.14*A*Math.sin(m*3.1):v===1?(a.pitch=A*(.05+.19*Math.sin(m*6.4)),a.mouth=A*Math.max(0,Math.sin(m*6.4)),a.right=.62*A):a.bow=A*.47,a.bow+=Math.max(0,n.height)*A*.76,a.pitch+=n.height*.18*A}return a}if(n?.type!=="moment")return a;let f=(i-n.start)/1e3,u=Dn(f,0,.68,3.54,4.4),d=Math.sin(f*3.4),p=Math.sin(f*6.25);switch(a.face=u,n.kind){case"wash":a.left=u,a.wash=u,a.look=-.29*u,a.pitch=u*(.34+.14*p),a.mouth=u*Math.max(0,p),a.tilt=-.18*u,a.blink=u*.88;break;case"knead":a.left=u*(1+p)*.35,a.right=u*(1-p)*.35,a.bow=.42*u,a.tilt=.12*u*p,a.blink=u;break;case"yawn":case"sing":a.mouth=Dn(f,.65,1.46,2.38,3.28),a.pitch=-.52*a.mouth,a.blink=a.mouth,a.stretch=n.kind==="yawn"?.34*Dn(f,2.4,3.14,3.36,4.4):0;break;case"stretch":a.stretch=Dn(f,.08,1.4,2.8,4.25),a.blink=a.stretch,a.pitch=.21*a.stretch,a.wag=.3*u;break;case"pounce":case"spark":a.bow=Dn(f,.2,.81,1.58,1.93)+.6*Dn(f,2.32,2.56,2.7,3.17),a.twist=.16*a.bow*Math.sin(f*24),a.jump=Dn(f,1.72,2.08,2.1,2.52)*(n.kind==="spark"?.68:.43),a.left=a.right=a.jump,a.tilt=.18*Dn(f,2.6,3,3.5,4.4);break;case"peek":a.bow=.49*u,a.look=.52*u*d,a.twitch+=.18*u;break;case"pride":a.pitch=-.28*u,a.blink=.84*u,a.tilt=.14*u;break;case"stars":case"wish":a.pitch=-.54*u,a.look=.44*u*Math.sin(2*f),a.left=n.kind==="wish"?u:0;break;case"petal":case"drift":case"glint":a.pitch=-.25*u,a.look=.5*u*d,a.left=u*Math.max(0,-d),a.right=u*Math.max(0,d),a.jump=n.kind==="glint"?.3*a.left:0,a.tilt=n.kind==="drift"?.28*u:0;break;case"twirl":case"sway":a.twist=u*d*.34,a.tilt=-.28*u*d,a.wag=u*d*.55,a.jump=n.kind==="twirl"?.18*u*Math.abs(d):0;break;default:a.pitch=-.19*u,a.look=.47*u*Math.sin(f*2),a.tilt=.24*u*d}return["look","stretch","peek","pounce","wash","knead","yawn"].includes(n.kind)||(a.spark=u),a}function bd(i,t,e,n){let r=i-t.start-t.out,o=t.hold,a=or((r+250)/450),l=or((r-o+620)/560),c=n>0?n-Math.PI:n+Math.PI,h=e-n,f=n+Math.atan2(Math.sin(h),Math.cos(h))*a,u=e+Math.atan2(Math.sin(c-e),Math.cos(c-e))*l,d=l>0?u:f,p=Math.max(1-or((r+200)/230),or((r-o+35)/210));return{yaw:d,step:p}}var vd,or,Dn,Td=Ei(()=>{vd=i=>Math.min(1,Math.max(0,i)),or=i=>vd(i)**2*(3-2*vd(i)),Dn=(i,t,e,n,r)=>or((i-t)/(e-t))*or((r-i)/(r-n))});function Nn(i,t,e,n,r,o){let a=2*Math.PI*r/4,l=Math.max(o-2*r,0),c=Math.PI/4;co.copy(t),co[n]=0,co.normalize();let h=.5*a/(a+l),f=1-co.angleTo(i)/c;return Math.sign(co[e])===1?f*h:l/(a+l)+h+h*(1-f)}var co,Fl,wd=Ei(()=>{Ul();co=new O;Fl=class i extends ii{constructor(t=1,e=1,n=1,r=2,o=.1){let a=r*2+1;if(o=Math.min(t/2,e/2,n/2,o),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:r,radius:o},a===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let c=new O,h=new O,f=new O(t,e,n).divideScalar(2).subScalar(o),u=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,m=u.length/6,v=new O,g=.5/a;for(let _=0,y=0;_<u.length;_+=3,y+=2)switch(c.fromArray(u,_),h.copy(c),h.x-=Math.sign(h.x)*g,h.y-=Math.sign(h.y)*g,h.z-=Math.sign(h.z)*g,h.normalize(),u[_+0]=f.x*Math.sign(c.x)+h.x*o,u[_+1]=f.y*Math.sign(c.y)+h.y*o,u[_+2]=f.z*Math.sign(c.z)+h.z*o,d[_+0]=h.x,d[_+1]=h.y,d[_+2]=h.z,Math.floor(_/m)){case 0:v.set(1,0,0),p[y+0]=Nn(v,h,"z","y",o,n),p[y+1]=1-Nn(v,h,"y","z",o,e);break;case 1:v.set(-1,0,0),p[y+0]=1-Nn(v,h,"z","y",o,n),p[y+1]=1-Nn(v,h,"y","z",o,e);break;case 2:v.set(0,1,0),p[y+0]=1-Nn(v,h,"x","z",o,t),p[y+1]=Nn(v,h,"z","x",o,n);break;case 3:v.set(0,-1,0),p[y+0]=1-Nn(v,h,"x","z",o,t),p[y+1]=1-Nn(v,h,"z","x",o,n);break;case 4:v.set(0,0,1),p[y+0]=1-Nn(v,h,"x","y",o,t),p[y+1]=1-Nn(v,h,"y","x",o,e);break;case 5:v.set(0,0,-1),p[y+0]=Nn(v,h,"x","y",o,t),p[y+1]=1-Nn(v,h,"y","x",o,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}}});function Ed(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),o={},a={},l=i[0].morphTargetsRelative,c=new We;c.morphTargetsRelative=l;let h=0;for(let f=0;f<i.length;++f){let u=i[f],d=0,p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(l!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,m,f),h+=m}}if(e){let f=0,u=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let m=0;m<p.count;++m)u.push(p.getX(m)+f);f+=i[d].attributes.position.count}c.setIndex(u)}for(let f in o){let u=Ad(o[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,u)}for(let f in a){let u=a[f][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let d=0;d<u;++d){let p=[];for(let v=0;v<a[f].length;++v)p.push(a[f][v][d]);let m=Ad(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(m)}}}return c}function Ad(i){let t,e,n,r=-1,o=0;for(let h=0;h<i.length;++h){let f=i[h];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=f.isInterleavedBufferAttribute?dn:f.gpuType;if(r===-1&&(r=u),r!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=f.count*e}let a=new t(o),l=new en(a,e,n),c=0;for(let h=0;h<i.length;++h){let f=i[h];if(f.isInterleavedBufferAttribute){let u=c/e;for(let d=0,p=f.count;d<p;d++)for(let m=0;m<e;m++){let v=f.getComponent(d,m);l.setComponent(d+u,m,v)}}else a.set(f.array,c);c+=f.count*e}return r!==void 0&&(l.gpuType=r),l}var iv,FM,Rd=Ei(()=>{Ul();iv=new Float64Array(1),FM=new Int32Array(iv.buffer)});var Tv=Yd(()=>{iu();ru();hu();Ul();Td();wd();Rd();var{sin:At,cos:Qt,PI:te}=Math,Mn=2*te,ue="#965132",sn="#d7894f",qt="#fff0ce",Ge="#277a76",Me="#e36152",Rn="#352538",Ue="#ffbc4c",Zi=new gi,jt=new Hn(-8,8,4.75,-4.75,.1,150),$e=document.createElement("canvas"),Cd=$e.getContext("webgl2",{antialias:!0,alpha:!1}),ve=Cd&&new Ll({canvas:$e,context:Cd,antialias:!0}),go=new rs("#fff5ed","#ffcfcb",1.85),Un=new Mi("#fff0cb",2.05);Un.position.set(-6,10,-3);var yo=new Mi("#fff0dd",1.22);yo.position.set(4,5,7);Zi.add(yo);ve&&(ve.shadowMap.enabled=!0,ve.shadowMap.type=os,Un.castShadow=!0,Un.shadow.mapSize.set(1536,1536),Object.assign(Un.shadow.camera,{left:-10,right:10,bottom:-9,top:9,near:.1,far:30}),Un.shadow.normalBias=.018,Un.shadow.bias=-2e-4,Un.shadow.radius=3.5);function Nd(i){i.traverse(t=>{t.isMesh&&t.material.isMeshStandardMaterial&&(t.receiveShadow=!0,t.castShadow=!0)})}Zi.add(go,Un);var Th=new Map,Ud=new Fi(1,24,16),Bh=new ii;function sv(i){return typeof i!="string"?i:(Th.has(i)||Th.set(i,new ss({color:i,roughness:.79})),Th.get(i))}function wi(i,t,e,n,r){return i.add(t),t.position.set(e,n,r),t}var Pt=(i,t=0,e=0,n=0)=>wi(i,new di,t,e,n);function Se(i,t,e,n,r,o,a=1,l=1,c=1){let h=wi(i,new gn(t,sv(e)),n,r,o);return h.scale.set(a,l,c),h}var ht=(i,t,e,n,r,o,a=o,l=o)=>Se(i,Ud,t,e,n,r,o,a,l),St=(i,t,e,n,r,o,a,l,c=0)=>c?Se(i,new Fl(o,a,l,2,c),t,e,n,r):Se(i,Bh,t,e,n,r,o,a,l),Et=(i,t,e,n,r,o,a,l=o,c=32)=>Se(i,new Fr(o,l,a,c),t,e,n,r),yn=(i,t,e,...n)=>Se(i,new qr(new qs(n.map(r=>new O(...r))),16,e,8),t,0,0,0),rv=new ss({vertexColors:!0,roughness:.78});function re(i){let t=[];for(let e of[...i.children]){if(!e.isMesh||!e.material.isMeshStandardMaterial||e.material.map||e.material.vertexColors)continue;e.updateMatrix();let n=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone();if(n.applyMatrix4(e.matrix),!n.hasAttribute("color")){let r=new Float32Array(n.attributes.position.count*3);for(let o=0;o<r.length;o+=3)e.material.color.toArray(r,o);n.setAttribute("color",new en(r,3))}t.push(n),i.remove(e)}return t.length&&Se(i,Ed(t),rv,0,0,0),i}function Yn(i){i.removeFromParent(),i.traverse(t=>{t.isInstancedMesh&&t.dispose(),t.geometry&&t.geometry!==Ud&&t.geometry!==Bh&&t.geometry.dispose(),t.material?.userData.local&&(t.material.map?.dispose(),t.material.dispose())})}function fr(i,t,e,n,r,o,a,l=1){let c=document.createElement("canvas");c.width=768*l,c.height=512*l;let h=c.getContext("2d");h.scale(l,l),a(h);let f=new Ws(c);f.colorSpace=Je;let u=new Li({map:f,transparent:!0});return u.userData.local=!0,Se(i,new Ni(t,e),u,n,r,o)}var Eh=new Li({transparent:!0,opacity:.18,color:"#552333",depthWrite:!1});function po(i,t,e,n,r,o=.012){ht(i,Eh,t,o,e,n,.008,r),ht(i,Eh,t,o+.005,e,n*.76,.008,r*.78)}function hr(i,t,e,n,r=1){let o=Pt(i,t,e,n);o.scale.setScalar(r),Et(o,"#cb6243",0,.32,0,.39,.61,.27),Et(o,"#ffb476",0,.6,0,.43,.13),Et(o,ue,0,.68,0,.36,.04);for(let a=0;a<11;a++){let l=2.4*a,c=a*.038,h=ht(o,["#377761","#75a852","#aaca66"][a%3],At(l)*c,1.35-c,Qt(l)*c,.17,.56,.11);h.rotation.order="YXZ",h.rotation.y=l,h.rotation.x=c*3.6}re(o)}function _o(i,t,e,n,r){Et(i,r,t,e+.14,n,.31,.26,.4),Et(i,qt,t,e+.28,n,.34,.06),Et(i,ue,t,e+.316,n,.29,.02);for(let o=0;o<7;o++)ht(i,o%2?sn:Ue,t+.18*At(o),e+.34,n+.18*Qt(o),.084,.057,.085)}function xo(i,t,e,n,r){Et(i,r,t,e+.19,n,.215,.38,.16),Et(i,"#653530",t,e+.388,n,.18,.01),Se(i,new un(.117,.038,8,16),r,t+.21,e+.21,n)}function zl(i,t,e,n,r,o){ht(i,o,t,e,n,r,.009,r*.76);for(let a=-1.5;a<2;a++)ht(i,o,t+a*r*.72,e,n-r*(1.45-.25*a*a),r*.31,.009,r*.42)}function zh(i,t,e,n,r,o){let a=Pt(i,t,0,e);for(let[c,h]of[o,qt,o,qt,o].entries()){let f=Et(a,h,0,.012+c*.009,0,n-c*.12,.012,n-c*.12,96);f.scale.z=r/n}for(let c=0;c<48;c++){let h=c/48*Mn;St(a,qt,(n-.69)*Qt(h),.061,(n-.69)*r/n*At(h),.12,.012,.12).rotation.y=.785}let l=Pt(a);return zl(l,0,.066,.23,.49,qt),re(l),a.userData.motif=l,re(a),a}function ov(i,t,e){let n=["#efb789","#a76851","#ffd2a0"][e],r=["#63303b","#39243a","#be6938"][e];ht(i,[Me,Ge,Ue][e],t,.94,-3.18,.54,.79,.43),ht(i,r,t,1.96,-3.26,.56,.62,.51),ht(i,n,t,1.88,-3.06,.49,.5,.44),ht(i,r,t-.13,2.24,-2.85,.43,.18,.27).rotation.z=.3;for(let o of[-1,1])ht(i,Rn,t+o*.19,1.91,-2.65,.042,.065,.038),ht(i,n,t+o*.36,1.39,-2.5,.14);xo(i,t,1.36,-2.36,qt)}var uo,ds,wh,vn,qi,ms,Id,Rh,Ch,Ih,Fd,Ph;function av(i,t,e){let n=fr(i,60,48.95,0,.001,19.93,r=>{r.scale(.4,.4),r.translate(576,0);let o=r.createRadialGradient(350,168,40,384,215,412);o.addColorStop(0,"#ffecb600"),o.addColorStop(.58,"#83312019"),o.addColorStop(1,t?"#180f33cf":"#62203190"),r.fillStyle=o,r.fillRect(-576,0,1920,1280),r.lineWidth=.65;for(let a=0;a<55;a++){let l=a*512/22;for(let c=0;c<43;c++){let h=(a*131+c*57)%1920-576,f=l+2+(c*11+a*17)%19;r.strokeStyle=c%3?"#8f432520":"#fff3bd39",r.beginPath(),r.moveTo(h,f),r.bezierCurveTo(h+21,f+2,h+35,f-2,h+49+c,f),r.stroke()}for(let c=-4;c<9;c++){let h=384+(c-2.5+.5*(a%2))*153.6+5;r.fillStyle="#79382559";for(let f of[5,18])r.beginPath(),r.arc(h,l+f,.83,0,Mn),r.fill()}}if(!t){r.transform(1,0,.37,1,-55,0);let a=r.createLinearGradient(0,20,0,389);a.addColorStop(0,e?"#ffcd7399":"#fff5bf77"),a.addColorStop(1,"#ffebae00"),r.fillStyle=a;for(let l=0;l<4;l++)r.fillRect(164+l*111,12,101,395)}});n.rotation.x=-te/2,n.material.depthWrite=!1}function lv(i,t,e){let n=Pt(i,0,-.8,-11.65),r=["#c55043","#387575","#965a4d"],o=new yi;o.moveTo(-.22,0),o.lineTo(.22,0),o.lineTo(0,.18);for(let a=0;a<10;a++){let l=a*.49-1.6,c=.32+.32*(.5+.5*At(a*7.8)),h=.08+.21*Qt(a*.75),f=[qt,"#ffbd77","#ed9680","#f4e3ba"];St(n,t?"#536080":f[a%4],l,h+c/2,0,.44,c,.43),Se(n,new Ui(o),t?"#536080":f[a%4],l,h+c,.215);for(let u of[-1,1])St(n,t?"#323b62":r[a%3],l+u*.126,h+c+.088,0,.341,.06,.52).rotation.z=-u*.68,St(n,t||e?"#ffe798":"#406b71",l+u*.097,h+c*.68,.219,.067,.1,.02);St(n,r[a%3],l+.09,h+c+.11,-.08,.068,.25,.07),St(n,Ge,l,h+.095,.22,.088,.19,.02)}re(n),Ch=Pt(i);for(let a=0;a<2;a++){let l=Pt(Ch),c=ge(t?"#92bdd2":e?"#ffde95":"#befff6");c.transparent=!0,c.opacity=.68;let h=wi(l,new Pr(Bh,c,18),0,0,0);for(let f=0;f<18;f++){let u=(f*3.79+a*2.37)%11-5.5,d=-8.05-(f*1.73+a)%3.1;h.setMatrixAt(f,new me().makeScale(.12+.14*(1+At(f)),.009,.045).setPosition(u,-.862,d))}}}function Fn(i,t,e,n,r,o){let a=fr(i,r,r,t,e,n,l=>{l.scale(1.5,1);let c=l.createRadialGradient(256,256,1,256,256,256);c.addColorStop(0,o+"c0"),c.addColorStop(.34,o+"50"),c.addColorStop(1,o+"00"),l.fillStyle=c,l.fillRect(0,0,512,512)},.25);return a.material.depthWrite=!1,a.material.blending=Kr,a}var ge=i=>{let t=new Li({color:i});return t.userData.local=!0,t};function cv(i){wh&&Yn(wh);let t=i.bay?.lights?i.bay.chapter:0,e=wh=Pt(Zi),n=i.sky==="night"||t>=6&&i.bay.night,r=!n&&i.sky==="golden",o=rooms[i.currentRoom-1];go.color.set(n?"#c3c6ff":r?"#ffcdaf":"#fff5ed"),Un.color.set(n?"#ffd097":r?"#ffb16b":"#fff0cb"),Un.intensity=n?.58:2.4,yo.intensity=n?.67:1.04,go.intensity=n?1.18:1.31;let a=n?"#263262":r?"#ff9585":"#78d2eb";Zi.background=new Ht(a),fr(e,32,12,0,-.8,-13,u=>{let d=u.createLinearGradient(0,40,0,310);d.addColorStop(0,a),d.addColorStop(1,n?"#a079a2":r?"#ffe593":"#fff4cd"),u.fillStyle=d,u.fillRect(0,0,768,512),u.fillStyle="#fffae2";for(let p=0;p<55;p++)u.beginPath(),u.ellipse(70+p*113%640,120+p*51%140,n?1:24,n?1:6,0,0,Mn),u.fill()}),ht(e,ge(n?"#f0f7ff":"#fff4bc"),2.55,1.2,-11,.61),Fn(e,2.55,1.2,-10.9,3,n?"#acdbff":"#ffdd88"),lv(e,n,r),St(e,ge(n?"#355579":r?"#d58179":"#50bcc4"),0,-.96,-8.7,30,.12,9);for(let u=0;u<60;u++)ht(e,n?"#6687a3":r?"#ffc989":"#90e4df",u*3.71%17-8.5,-.88,-5-u*1.615%6,.12+u%4*.09,.012,.033);for(let u=0;u<7;u++)ht(e,n?"#434771":"#7cb3a1",u*3-9,-1.11,-11.6,2.5,.46+.25*Qt(u*2),1.2);let l=-2.62+.2*(i.currentRoom-1);ht(e,Ge,l,-1.12,-9.6,1.32,.42,.71),Et(e,qt,l,-.32,-9.6,.24,2.14,.42);for(let u=0;u<2;u++)Et(e,Me,l,-.81+u*.86,-9.6,.37-.072*u,.38,.4-.072*u);Et(e,Rn,l,.79,-9.6,.39,.11),Et(e,ge("#ffe578"),l,1.04,-9.6,.218,.44),Et(e,Me,l,1.42,-9.6,.02,.4,.38);for(let u=0;u<8;u++){let d=u*te/4;Et(e,Rn,l+.28*At(d),1.02,-9.6+.28*Qt(d),.018,.46)}Fd=Fn(e,l,1.05,-9.22,1.84,"#ffcd62"),vn=Pt(e,0,-.91,-10.04),St(vn,Me,0,.12,0,1.19,.25,.36,.12),Et(vn,ue,0,.68,0,.024,1.3);for(let u of[-1,1]){let d=new yi;d.moveTo(.04*u,.31),d.lineTo(.54*u,.31),d.lineTo(.04*u,u<0?1.34:1.04);let p=ge(u<0?"#fff9e0":"#ffd36a");p.side=En,Se(vn,new Ui(d),p,0,0,0)}St(vn,qt,0,.19,.187,1.1,.048,.02);for(let u=-1;u<=1;u++)ht(vn,Rn,u*.26,.094,.185,.045,.045,.012);if(St(vn,Me,.124,1.32,0,.25,.107,.04),re(vn),av(e,n,r),Ph=Pt(e),t>=6)for(let u=0;u<14;u++){let d=Pt(Ph);Et(d,ge(u%3?"#ffb04e":"#ff8560"),0,0,0,.117,.31,.095,6),Et(d,ue,0,-.165,0,.09,.024),Fn(d,0,0,.09,.95,"#ffb54d")}if(t){yn(e,ue,.017,[-5.8,4.84,-3.78],[0,4.04,-3.78],[5.8,4.84,-3.78]);for(let u=-9;u<=9;u++){let d=u*.594,p=4.04+.024*d*d,m=[Ue,Me,Ge,qt][(u+12)%4];if(t>=5&&u%2===0){Et(e,ue,d,p-.11,-3.78,.023,.24),ht(e,ge(u%4?"#ff8b57":"#ffce68"),d,p-.45,-3.78,.245,.31,.235);for(let v of[-1,1])Et(e,Rn,d,p-.45+.283*v,-3.78,.132,.068);Fn(e,d,p-.45,-3.45,n?1.54:.77,"#ffb858")}else Et(e,m,d,p-.2,-3.78,.209,.41,.002,3).rotation.y=.55}if(t>=3&&(Et(e,ue,-6.37,2.14,-2.31,.228,.11),ht(e,Ue,-6.37,2.25,-2.31,.18,.19,.18),ht(e,qt,-6.37,2.46,-2.31,.061)),t>=7){ht(e,Ue,.04,1.82,-4,.32,.42,.29),ht(e,Ue,.04,2.26,-4,.42,.33,.31);for(let u of[-1,1])Et(e,Ue,.04+u*.24,2.58,-4,.018,.3,.135),ht(e,Rn,.04+u*.16,2.3,-3.71,.031);ht(e,Me,.04,2.11,-3.7,.054)}}St(e,ue,0,-.21,26,110,.25,62),St(e,"#703e39",0,18,-4.88,110,24,.4);for(let u of[-1,1]){St(e,"#ecb678",u*23,3.58,-4.65,27,5.1,.38),St(e,Ge,u*23,.65,-4.54,27,1.35,.31),St(e,sn,u*23,1.33,-4.26,27,.19,.61);for(let d=0;d<5;d++){let p=u*(10.15+3.46*d);St(e,ue,p,3.03,-4.32,.32,6.12,.37);for(let m of[2.4,3.96]){St(e,sn,p+u*1.72,m,-4.01,3.08,.13,.61);for(let v=0;v<7;v++){let g=.55+.19*Qt(v*5+d+m);St(e,[Ge,Me,qt,"#a24e3c"][v%4],p+u*(.57+v*.268),m+.06+g*.5,-4.01,.25,g,.34)}}}hr(e,u*9.91,0,-2.16,1.61)}St(e,ue,0,-.18,3.8,24,.23,19);for(let u=0;u<55;u++)for(let d=-6;d<=6;d++)St(e,["#e8a569","#f3b677","#eeb074","#edab6c"][(d+6+3*u)%4],d*4.8+u%2*2.4,-.062,u*.89-4.1,4.78,.12,.88,Math.abs(d)<3&&u<14?.028:0);St(e,Ge,0,.66,-4.54,24,1.34,.31);for(let u=-18;u<=18;u++)St(e,"#438e84",u*.5,.66,-4.36,.45,1.16,.06);for(let u of[.13,1.33])St(e,sn,0,u,-4.26,23,.19,.61,.045);for(let u of[-1,1]){St(e,"#ffe0a6",u*7.7,3.8,-4.6,4,5.3,.46);for(let d of[5.82,3.89])St(e,qt,d*u,3.74,-4.42,.21,4.65,.33);St(e,ue,u*5.98,3.6,-4.41,.16,4.5,.37)}St(e,ue,0,7.1,-4.43,24,3.5,.4);for(let u=0;u<6;u++)St(e,u%2?sn:"#c3804a",0,5.9+u*.48,-4.19,23,.46,.14);St(e,"#693735",0,5.8,-3.93,24,.17,.42,.04);for(let u=-2;u<=2;u++){let d=u*4;yn(e,Rn,.018,[d-2,6.69,-3.84],[d,6.12,-3.84],[d+2,6.69,-3.84]);for(let p=-2;p<=2;p++){let m=6.12+.09*p*p;Et(e,Ge,d+p*.8,m-.05,-3.84,.045,.12),ht(e,ge("#ffec9c"),d+p*.8,m-.17,-3.84,.095,.13,.095)}}for(let u=-10;u<=10;u++){let d=u%2?qt:Me;St(e,d,u*.59,5.45,-4.1,.6,1.45,.32),ht(e,d,u*.59,4.73,-4.1,.3,.25,.16)}for(let u of[-4.84,4.84])Et(e,ue,u,5,-2.83,.03,2.3),ht(e,ge("#fff0a4"),u,3.88,-2.83,.25),Et(e,Ge,u,4.1,-2.83,.17,.45,.61),Et(e,Ue,u,3.88,-2.83,.62,.06),Et(e,Ue,u,4.38,-2.83,.105,.18),Fn(e,u,3.8,-2.35,n?2.54:1.55,"#ffbc63");if(n||r)for(let u of[-4.84,4.84]){let d=new Ks("#ffb054",n?10:4,6,1.7);wi(e,d,u,3.54,-2.61)}if(hr(e,-3.45,1.43,-4,.79),hr(e,5.21,1.43,-4,.65),i.active.includes("plant")){hr(e,3.4,3.02,-3.8,.97);for(let u of[-1,1])St(e,ue,3.4+u*.25,4.13,-3.8,.028,2.34,.03).rotation.z=u*.22}for(let u of[-1,1]){let d=u*4.88,p=u<0?o.left[1]:o.right[1];po(e,d,-2.92,1.44,.85);for(let m of[-1,1])Et(e,ue,d+m*.81,.38,-2.8,.09,.75,.14);St(e,ue,d,.67,-2.88,2.39,.31,1.57,.14),St(e,p,d,.93,-2.88,2.37,.38,1.59,.18),St(e,p,d,1.32,-3.55,2.4,1.28,.34,.17);for(let m=-1;m<=1;m++)ht(e,qt,d+.66*m,1.59,-3.37,.052)}let c=Pt(e,-7.18,3.86,-4.25);ht(c,Ge,0,0,0,.64,.64,.11),ht(c,qt,0,0,.08,.54,.54,.06);for(let u=0;u<12;u++)ht(c,ue,.44*At(u*te/6),.44*Qt(u*te/6),.144,.027);for(let u of[-.65,1.1])St(c,Rn,.172*At(u),.172*Qt(u),.156,.04,.35,.024).rotation.z=-u;ht(c,Me,0,0,.19,.055),re(c),Ih=Pt(e,-7.18,2.53,-2.06);for(let u of[-1,1]){let d=ge("#fff9eb");d.transparent=!0,d.depthWrite=!1,yn(Ih,d,.014,[u*.31,0,0],[u*.36,.12,0],[u*.29,.22,0],[u*.32,.32,0])}for(let u=0;u<5;u++)St(e,"#aa6541",-7.9+u*.37,.95,-1.69,.325,1.58,.037,.018);St(e,ue,-7.15,1,-2.7,1.89,2,2,.07),St(e,sn,-7.15,2,-2.7,2.16,.17,2.14,.06),St(e,Ge,-7.18,2.63,-2.88,1.51,1.18,.94,.13),St(e,Rn,-7.18,2.49,-2.39,1.22,.72,.26,.05);for(let u of[-1,1])xo(e,-7.18+.31*u,2.1,-2.1,qt),Et(e,Ue,-7.18+.31*u,2.78,-2.19,.104,.21),xo(e,-7.18+.31*u,3.23,-2.94,Me);St(e,ue,6.99,3.18,-4.21,1.83,2.37,.15,.07),St(e,"#224846",6.99,3.18,-4.11,1.67,2.21,.08),fr(e,1.61,2.14,6.99,3.18,-4.05,u=>{u.scale(2,1),u.textAlign="center",u.fillStyle=qt,u.font="italic bold 75px Georgia",u.fillText("Menu",192,116),u.font="48px Georgia",["Latte   \xB7  4","Mocha  \xB7  5","Tea       \xB7  3"].forEach((d,p)=>u.fillText(d,192,218+73*p)),u.fillStyle="#ffa89b",u.fillText("\u2665",192,454)});for(let u=0;u<3;u++){let d=3.03+u*.214;St(e,[Me,Ge,Ue][u],d,1.72,-3.98,.2,.58+.12*u,.35,.02),St(e,qt,d,1.59,-3.79,.187,.055,.022)}hr(e,7.14,0,-2.39,1.67),uo=zh(e,0,1.75,4.94,3.41,i.active.includes("rug")?"#f39c38":i.currentRoom===1?"#459f96":o.right[1]),i.owned.includes("bench")&&St(e,sn,0,.82,-3.76,3.67,.31,1.28,.11),i.active.includes("cozy")&&(ht(e,Me,0,.29,-2.22,1.42,.41,.81),ht(e,i.active.includes("blanket")?Ge:qt,0,.62,-2.22,1.28,.15,.75));let h=regularCount(i);ms=Pt(e),h&&(Et(e,ue,0,.65,-2.68,.22,1.3),St(e,sn,0,1.25,-2.58,h*1.7+1,.21,1.31,.1),guestSeats[h].forEach((u,d)=>ov(e,(u/9.6-50)*.136,d)),ht(ms,"#d4e5e3",-.17,0,0,.142,.054,.099),St(ms,"#d4e5e3",.13,0,0,.47,.055,.067),re(ms)),i.rail.forEach((u,d)=>{let p=1+d*.84;St(e,qt,p,3.99,-4,.73,.68,.054).rotation.z=.08,St(e,["#89bfc6",Me,Ue][d],p,4.04,-3.96,.6,.44,.03).rotation.z=.08,St(e,sn,p,4.32,-3.9,.08,.23,.09)}),ds=Pt(e),St(ds,ue,-6.76,.083,5.01,2.18,.16,1.12,.07),_o(ds,-6.96,.16,5.01,Me),_o(ds,-6.08,.16,5.01,Ge),re(ds),qi=Pt(e);let f=["#f25c58","#427ddb","#ffa770","#e6ddfa"][i.ballColor];ht(qi,f,0,0,0,.365);for(let u=0;u<8;u++)Se(qi,new un(.363,.017,6,36),u%2?qt:f,0,0,0).rotation.set(u*.3,u*.71,0);re(qi),Rh=Pt(e);for(let u=0;u<27;u++)ht(Rh,ge("#fff5c3"),At(u*17)*7,0,Qt(u*29)*3,.012+u%3*.006);re(e),Nd(e),e.children.at(-1).castShadow=!1}function Ol(i,t){let e=document.createElement("canvas");e.width=i==="haunch"?128:i==="tail"?256:512,e.height=i==="head"?512:i==="body"?256:128;let n=e.getContext("2d");n.scale(e.width/512,e.height/512),su(n,i,t);let r=new Ws(e);r.colorSpace=Je;let o=new ss({map:r});return t.special&&(o.emissiveMap=r,o.emissive.set(16777215),o.emissiveIntensity=.32,t.special==="golden"&&(o.metalness=.32,o.roughness=.24)),o.userData.local=!0,o}function Ah(i,t,e,n,r,o){let a=new Fi(1,44,32);return e==="body"?a.rotateX(-te/2).rotateZ(te/2):a.rotateY(-te/2),Se(i,a,t,0,0,0,n,r,o)}var hv=(()=>{let i=new Fi(1,36,26),t=i.attributes.position,e=new Ht("#21192b"),n=new Ht("#fff1dc"),r=new Ht,o=new Float32Array(t.count*3);for(let a=0;a<t.count;a++){let l=(t.getX(a)+.29)/.24,c=(t.getY(a)-.34)/.19,h=t.getZ(a)>0?.8*Math.exp(-((l*l+c*c)**2)):0;r.copy(e).lerp(n,h).toArray(o,a*3)}return i.setAttribute("color",new en(o,3)),i})();function Mo(i){let t=field(i.g,i.sex),[e,,n,r,o,a]=parts(t),l=Xl[i.special],c=l?-1:n,h=l?0:o,f=l?0:a,u=l?.[1]??fur[e%6],d=l?.[0]??(f?pointCoats[e%6]:u),p=!l&&e>=6?fur[e>=8?5:4]:null,m=stripes[e%6],v=l?l[2]:f?"#62cfff":e%2?"#8dddb1":"#ffce61",g=Pt(Zi),_=Pt(g),y=Pt(_,0,1.42,.09),A=Pt(_),M=Pt(_),R=Pt(_);po(R,0,.03,.87,.61,.025);let b=Pt(_,.36,.33,-.28),x=[],S=[],C=[],E=[],L=i.id%2?1:-1;b.position.x*=L;let B={special:i.special,base:d,tip:u,patch:p,pattern:c,mark:m,white:h,ivory:qt},P=l||c>=0||p?Ol("tail",B):u;yn(b,P,r?.205:.136,[0,0,0],[L*.61,.02,-.1],[L*.87,.3,.04],[L*.8,.79,.07]),ht(b,p||u,L*.8,.79,.07,r?.207:.137),re(b);let D=Pt(_);yn(D,P,r?.205:.145,[.24,.39,-.54],[.84,.32,-.37],[1,.21,.08],[.85,.17,.56],[.45,.17,.81],[.14,.18,.89]),ht(D,p||u,.14,.18,.89,r?.207:.148),re(D);let F=l||!f&&(c>=0||p),V=F?Ol("haunch",B):d;Ah(A,F||h===2?Ol("body",B):d,"body",.61,.74,.57),(h===2||r)&&ht(A,h===2?qt:d,0,.09,.39,.43,.48,.23),Ah(y,Ol("head",B),"head",.87,.717,.698);for(let q of[-1,1]){let k=Pt(y,q*.53,.45,0);if(Et(k,u,0,.126,0,.068,.72,.345).scale.z=.69,ht(k,u,0,.477,0,.071,.072,.054),Et(k,"#ff9b93",0,.17,.111,.032,.448,.212).scale.z=.48,C.push(re(k)),r)for(let ut of[0,1,2])Et(y,d,q*(.77-ut*.048),-.12-ut*.113,0,.01,.46,.181).rotation.z=q*(-1.32-ut*.31);let nt=Pt(y,q*.344,-.025,.63);nt.rotation.y=q*.28,ht(nt,"#291d31",0,0,0,.158,.187,.079),ht(nt,v,0,-.015,.026,.14,.164,.063),Se(nt,hv,"#21192b",0,.016,.055,.107,.136,.054),S.push(re(nt));let rt=Pt(y,q*.344,-.018,.656);rt.rotation.y=q*.39,yn(rt,e===0?"#ead6ae":"#352538",.021,[-.12,-.02,0],[-.06,.02,.02],[0,.032,.024],[.06,.02,.02],[.12,-.02,0]),E.push(re(rt)),ht(y,"#e58d85",q*.502,-.202,.542,.089,.043,.028).rotation.y=q*.52,ht(y,h===2?qt:e===0?"#81717c":"#ffe1b9",q*.093,-.206,.671,.134,.103,.061),yn(y,Rn,.014,[0,-.211,.738],[q*.059,-.258,.734],[q*.125,-.232,.733]);for(let ut of[0,1])yn(y,e===0?qt:"#684445",.009,[q*.57,-.19-.076*ut,.474],[q*.785,-.2-.108*ut,.43],[q*1.013,-.156-.21*ut,.383]);for(let ut of[!1,!0]){let st=ut?ht(_,d,0,0,0,1):Ah(_,V,"haunch",1,1,1),ct=ht(_,f?u:d,0,0,0,1),et=ht(_,h?qt:u,0,0,0,.187,.142,.222);x.push({d:q,front:ut,thigh:st,shin:ct,paw:et})}}if(ht(y,"#6f3a47",0,-.174,.743,.085,.057,.044),ht(y,"#ffaca7",0,-.16,.767,.069,.038,.03),i.wear){let q=i.wear==="bow"?Me:"#64dbc0";if(ht(M,q,0,.88,.032,.64,.144,.597),i.wear==="bow"){for(let k of[-1,1])ht(M,q,k*.166,.849,.618,.161,.136,.09).rotation.z=k*.34;ht(M,Ue,0,.85,.69,.096)}else St(M,q,.22,.64,.572,.21,.56,.11,.053).rotation.z=.34}re(y),re(M);let G=Pt(y,0,-.282,.678);ht(G,"#501f38",0,0,0,.097,.122,.042),ht(G,"#ff93a1",0,-.067,.026,.067,.041,.022),re(G),G.visible=!1;let K=Pt(g);if(K.visible=!1,l)for(let q=0;q<5;q++){let k=Pt(K);if(i.special==="sakura")ht(k,ge("#ffb0ca"),0,0,0,.058,.094,.018);else for(let nt of[0,1])Se(k,new Zs(.093),ge(l[2]),0,0,0,.32,1,.32).rotation.z=nt*te/2}if(l){let q=l[2];if(Fn(y,0,.1,-.28,3.2,q),Fn(A,0,0,-.32,2.7,l[0]),i.special==="cosmic"){let k=Pt(y,0,.74,0);k.rotation.set(.16,.05,-.21);for(let nt of[1.01,1.12])Se(k,new un(nt,nt>1.1?.014:.036,8,64),ge(nt>1.1?q:"#ffcf76"),0,0,0).rotation.x=te/2;ht(k,ge("#fff3bc"),.88,0,.5,.099)}else if(i.special==="golden")for(let k=-1;k<=1;k++){let nt=k===0?.34:.24;Et(y,"#ffb62e",k*.195,.72,0,.012,nt,.16),ht(y,ge(q),k*.195,.72+nt/2,0,.05)}else if(i.special==="sakura"){for(let k=0;k<5;k++)ht(y,"#fff3fa",.55+.125*At(k*Mn/5),.51+.125*Qt(k*Mn/5),.33,.092);ht(y,ge("#ffbf43"),.55,.51,.4,.072)}else if(i.special==="moonlight")Se(y,new un(.165,.042,8,36,te*1.48),ge(q),.04,.45,.56).rotation.z=te*.26;else for(let k=-1;k<=1;k++)Se(y,new Zs(.076),ge(q),k*.16,.44-.06*Math.abs(k),.57,1,k?1:1.75,1)}let Y=Pt(g,0,0,.89);_o(Y,0,0,0,Me),re(Y);let tt=Pt(g),pt=new yi;pt.moveTo(0,-.14),pt.bezierCurveTo(-.32,.08,-.09,.22,0,.09),pt.bezierCurveTo(.09,.22,.32,.08,0,-.14);for(let q=0;q<3;q++)Se(tt,new Ui(pt),ge(q===1?"#ffbb7d":"#fa5c63"),0,0,0);let Rt=Se(g,new un(.98,.023,7,72),ge("#fff2ae"),0,.036,0);return Rt.rotation.x=te/2,Nd(g),{root:g,body:_,trunk:A,jaw:G,motes:K,shade:R,collar:M,curl:D,side:L,head:y,tail:b,feet:x,ears:C,eyes:S,lids:E,meal:Y,ring:Rt,hearts:tt,id:t,special:i.special,wear:i.wear}}function Pd(i,t,e,n,r,o,a){i.position.set(t,(e+r)/2,(n+o)/2),i.rotation.x=Math.atan2(n-o,e-r),i.scale.set(a,Math.hypot(e-r,n-o)/2+a*.66,a)}function uv(i,t,e,n=0,r){let{walk:o,nap:a,cycle:l}=i;for(let{d:c,front:h,thigh:f,shin:u,paw:d}of i.feet){let p=yd(l,h,c>0),m=h&&c<0?t?.29*t:.38*n:0,v=h&&r?Math.max(0,c*r.guard):0,g=v?r.tap:0,_=h&&r?c<0?r.left:r.right:0,y=r?.stretch||0,A=c*(h?.24+.035*o:.495-.185*o),M=.1*v+.49*g+(h?.424+.071*o:.104-.636*o)+o*p.reach+m+.24*_+(h?.52:-.14)*y,R=.145+v*(.34-.095*(r?.height||0))+.05*(v-g)+o*p.lift+m+_*(.24+.52*(r?.wash||0)),b=h?.35+.105*o+.12*g:-.063-.442*o,x=(h?.68:.46)+(h?.26:.48)*o+e+(h?-.29:.41)*y-(h?.19:.09)*(r?.bow||0),S=(x+R)*.5-.105*v+.05*g,C=(b+M)*.5+(h?-1:1)*(.05+.095*o);Pd(f,A,x,b,S,C,h?.175:.28-.066*o),Pd(u,A,S,C,R,M,.165-.023*o);for(let E of[f,u])E.position.y*=1-.56*a,E.scale.multiplyScalar(1-.48*a);d.rotation.x=-.58*v+.41*g,d.position.set(A+(h?-.31:.24)*a,R,M+a*(h?.24:-.25))}}function So(i,t,e,n,r,o,a,l=null,c=null){let{walk:h,nap:f,cycle:u,side:d}=i,p=.033*h*Math.cos(u*2*Mn),m=.016*Math.sin(t*(e?1.8:2.68));i.body.rotation.y=i.yaw,i.shade.scale.set(1-.25*h,1,1+.69*h+.23*f),i.trunk.position.set(.19*f,.68+.26*h-.23*f+p,-.08-.12*f),i.trunk.scale.set(1-.17*h+.41*f,1-.34*h-.38*f+m,1+.68*h+.2*f),i.collar.visible=f<.5,i.collar.position.set(0,.14*h+p,.34*h),i.collar.rotation.x=.18*h,i.tail.visible=f<.5,i.curl.visible=!i.tail.visible,i.tail.position.set(d*(.36-.32*h),.33+.67*h,-.28-.45*h),i.tail.rotation.set(.22*At(2*t)*(1-h),d*1.5*h,d*.54*h+.18*Qt(t*2.3),"YZX"),i.head.rotation.set(...Md(e,f,h,l?i.x:Gl,i.x,t,n,r,a)),l&&!e&&(i.head.rotation.y+=l.gaze),i.head.position.set(-.31*f,(n?1.08:1.42)-.15*h-.62*f+p+.028*At(2.4*t)*(1-f),.09+.66*h+.35*f);let v=a?1:Math.min(1-(l?.blink||0),Math.abs(t%4.5-2.5)*11),g=e||f>.55||r||v<.2;if(i.eyes.forEach(_=>{_.visible=!g,_.scale.y=v}),i.lids.forEach(_=>{_.visible=g,_.scale.y=e?-1:1}),i.ears.forEach((_,y)=>_.rotation.z=(y?-1:1)*(.33+.22*f+(e?0:.26*Math.pow(Math.max(0,At(t*3+y)),16)))),uv(i,o,p,l?.reach,c),c){let{bow:_,stretch:y,tilt:A,twist:M,blink:R,lean:b,wag:x,jump:S,pitch:C,look:E,twitch:L,mouth:B,face:P}=c;i.trunk.rotation.set(.58*y,M,M*.31),i.trunk.position.y+=.076*y-.15*_,i.trunk.position.z+=.08*y,i.trunk.scale.z+=.27*y,i.tail.position.y+=.48*y,i.tail.rotation.z+=x,i.tail.rotation.y+=M,i.head.position.x+=b,i.head.position.y-=.49*y+.29*_,i.head.position.z+=.49*y+.17*_+c.shift,i.trunk.position.z+=c.shift*.62,i.collar.position.z+=c.shift*.8,i.collar.position.y-=.33*y+.22*_,i.collar.position.z+=.31*y,i.head.rotation.x+=C,i.head.rotation.z+=A,i.head.rotation.y=i.head.rotation.y*(1-P)+E,i.ears[0].rotation.z+=L,i.ears[1].rotation.z-=.64*L,i.jaw.visible=B>.08,i.jaw.scale.y=B,i.jaw.position.y=-.259-B*.056,i.motes.visible=c.spark>0,i.motes.visible&&i.motes.children.forEach((D,F)=>{let V=(t*.62+F*.2)%1;D.position.set(1.33*At(F*3.8+t*.7),1+V*1.72,.72*Qt(F*2+t)),D.rotation.set(.4*At(t),t,V*5),D.scale.setScalar(c.spark*At(te*V))}),i.body.position.y=S,i.shade.position.y=-S,R>0&&!g&&i.eyes.forEach((D,F)=>{D.scale.y=Math.min(v,1-R),D.visible=D.scale.y>.21,i.lids[F].visible=!D.visible})}}var Hi=new Map,lr=0,ur=0,Wi=!1,Ld=0,ke=0,Be=0,vo=null,xn=null,kl=0,Lh=null,Dh=7600,fv=new Tn(new O(0,1,0),-.07),Dd=new $r;function Nh(i,t){return i.length<=3&&!t?Math.max(0,2.72-Math.max(1.46,jt.right-1.36)):0}function fo(i,t){let e=Math.max(0,1-Math.abs(Math.abs(i)-2.72)/2.12);return i-Math.sign(i)*t*e}function Od(i,t){let e=Math.abs(i);return!t||e<=.6||e>=4.84?i:Math.sign(i)*(e<2.72-t?.6+(e-.6)*2.12/(2.12-t):4.84-(4.84-e)*2.12/(2.12+t))}var Yi=Se(Zi,new Js(.87,1,44),ge("#fff9ce"),0,.085,0);Yi.rotation.x=-te/2;Yi.material.transparent=!0;Yi.material.depthWrite=!1;var Bd=-1/0,zd=0;function dv(i){let t=$e.getBoundingClientRect();Dd.setFromCamera(new It((i.clientX-t.x)/t.width*2-1,1-(i.clientY-t.y)/t.height*2),jt);let e=Dd.ray.intersectPlane(fv,new O);if(!e||e.z<-.6||e.z>ps(120)||Math.abs(e.x)>8.57)return;let n=Nh(roomCats(s),activity.compact),r=byId(s,selected);if(activity.stroll(s,r,Date.now(),Od(e.x,n)/.136+50,au(e.z,pn.depth))){let[o,a]=activity.actions.get(r.id).target;Yi.position.set(fo(fs(o),n),.085,ps(a)),activity.chirp={x:o,id:r.id,at:activity.time},jukebox.voice(r),Bd=activity.time,zd=s.currentRoom,Dh=activity.time+11e3}}var gs=(i,t)=>Math.max(-t,Math.min(t,i)),mo=new O(0,1.06,0),Cn=new O;function cr(i,t,e,n){Cn.set(t,e,n).project(jt),i.style.left=(Cn.x+1)*50+"%",i.style.top=(1-Cn.y)*50+"%"}var pn,Vl=!1,kh=!1,Uh=0,Fh=1,fs=i=>(i-50)*.136,ps=i=>ql(i,pn.depth);function Oh(i){Vl=i,vo=null,kh=!0,$("resetView").hidden=!i}function kd(i,t){let e=$("profile");Uh=e.offsetHeight;let n=Uh+Math.max(10,parseFloat(getComputedStyle(e).bottom)||0)+5;pn=lu(i,t,n,Vl),jt.top=pn.half,jt.bottom=-jt.top,jt.right=pn.right,jt.left=-jt.right,kl=pn.range,kh=!1}function pv(i,t,e,n,r){let o=[i.currentRoom,i.sky,i.active,i.owned,i.rail,i.ballColor,regularCount(i),i.bay?.chapter,i.bay?.lights,i.bay?.night].join("/");o!==Id&&(cv(i),Id=o),$e.isConnected||$("view").replaceChildren($e);let a=$e.parentElement.clientWidth,l=$e.parentElement.clientHeight;if(!a||!l)return;let c=a!==ke||l!==Be||!pn||jt.right!==pn.right;c&&(ke=a,Be=l,ve.setPixelRatio(Math.min(2,devicePixelRatio,Math.sqrt(235e4/(ke*Be)))),ve.setSize(ke,Be,!1),Oh(!1)),(kh||Uh!==$("profile").offsetHeight)&&kd(ke,Be),uo.position.z=1.75+pn.depth*.46,uo.scale.z=1+pn.depth*.146,uo.userData.motif.scale.z=1/uo.scale.z,ds.position.z=pn.depth*.88;let h=i.reduced?0:n.time/1e3,f=Math.min(.1,(r-Ld)/1e3);Ld=r;let u=(n.time-Bd)/660;Yi.visible=u<1&&zd===i.currentRoom&&!i.reduced&&!Wi,Yi.visible&&(Yi.scale.setScalar(.15+.65*Math.sqrt(u)),Yi.material.opacity=(1-u)**2);let d=Nh(t,n.compact),p=1+Math.min(1,pn.depth/10)*(n.compact?.14:t.length<4?.45:.22);if(n.fitPair=(P,D)=>Od(fo(fs(P),d)+(D-P)*.136*p,d)/.136+50,n.time>=Dh&&!Wi&&!i.reduced&&!xn&&!n.run){Dh=n.time+8500+Math.random()*8e3;let P=t.filter(D=>!n.actions.has(D.id)&&D.seat%15<13);if(P.length&&t.length<=7){let D=P.find(V=>natureOf(i,V)===0&&Math.random()<.54)||P[Math.floor(Math.random()*P.length)],[F]=n.position(D,r);n.stroll(i,D,r,F+(F<50?1:-1)*(8+Math.random()*14),88+Math.random()*14)}}vn.position.x=1.86+1.42*At(h*.17),vn.rotation.z=.066*At(1.7*h),vn.position.y=-.91+.034*At(1.7*h),Ch.children.forEach((P,D)=>{P.position.x=.15*At(h*.71+D*te),P.children[0].material.opacity=.55+.23*At(h*1.8+D*te)}),Ph.children.forEach((P,D)=>{let F=(D*.618+h*.049)%1;P.position.set(D*4.354%10-5+.39*At(h*.4+D),-.68+F*6,-8.6+D%3),P.scale.setScalar(Math.min(1,F*9,(1-F)*9))}),Fd.material.opacity=.35+.55*Math.pow(.5+.5*Qt(h*1.6),5),Ih.children.forEach((P,D)=>{let F=(.54*h+D*.34+.21)%1;P.position.set(.03*At(5*h+D),.29*F,0),P.material.opacity=.55*At(F*te)}),Rh.children.forEach((P,D)=>P.position.y=(D*1.618+h*.13)%5);for(let[P,D]of Hi)t.some(F=>F.id===P)||(Yn(D.root),Hi.delete(P));for(let P of t){let D=Hi.get(P.id);(!D||D.special!==P.special||D.wear!==P.wear||D.id!==field(P.g,P.sex))&&(D&&Yn(D.root),Hi.set(P.id,D=Mo(P)));let F=n.actions.get(P.id),V=F?.type,G=n.busy(P.id,r)==="play",[K,Y]=n.position(P,r),tt=fo(fs(K),Nh(t,n.compact)),pt=ps(Y),Rt=Math.max(0,Math.min(1,(49-Y)/9)),q=F?.seat===2?.69:F?.seat===3?.9:1.04,k=1+Math.min(1,pn.depth/10)*(n.compact?.14:t.length<4?.45:.22)*(1-Rt),nt=(adult(P,r)?1:.67)*(n.compact?.83:t.length<4?1.12:1)*k,rt=natureOf(i,P),ut=V==="together"&&!i.reduced,st=ut&&F.kind==="tag"?pawExchange(n.time,F):null,ct=Sd(n.time,P.id,rt,F,i.reduced,st);ct.height=F?.height||0;let et=V==="sleep",yt=ct.nap||et&&(F.seat===void 0||F.instant||n.time-F.start>=900&&F.until-n.time>=900),ee=null;if(ut){let U=fo(fs(F.from[0]),d),_e=fo(fs(F.target[0]+F.side*F.span),d)-F.side*F.span*.136*p,ne=Math.atan2(_e-U,ps(F.target[1])-ps(F.from[1]));ee=bd(n.time,F,ct.turn,ne)}ar(D,tt,pt,n.time,nt,yt,i.reduced,ee),rt===0&&!F&&!G&&!i.reduced&&(ct.look=gs((Gl-tt)*.065,.19));let Yt=n.chirp;if(Yt&&!i.reduced&&!yt&&!G&&(!F||V==="stroll")){let U=(n.time-Yt.at)/1e3;if(U<1.1){let _e=At(te*U/1.1)**2;P.id===Yt.id?ct.mouth=.52*Math.max(0,At(te*Math.min(1,U/.48))):(ct.look+=gs((Yt.x-K)*.026,.46)*_e,ct.twitch+=.29*_e)}}!adult(P,r)&&!i.reduced&&(ct.tilt+=.09*D.walk*At(D.cycle*Mn),ct.jump+=.085*D.walk*Math.abs(At(D.cycle*Mn)));let zt=V==="love",Te=V==="food"&&D.walk<.25,pe=h+P.id*2.7,we=n.run,ce=G&&n.swat(P.id),fe=ce?ce.at:we?.id===P.id?we.spoon?spoonTap:we.contact:null,oe=G&&!i.reduced&&fe!=null?Math.max(0,1-Math.abs(n.time-we.at-fe)/245):0,Ie=oe*oe*(3-2*oe),De=Ie*.14*D.walk;D.root.position.set(tt,.072+De+Rt*(n.run?.spoon&&n.run.id===P.id?1.32:q),Math.max(-2.87,pt)),D.root.scale.setScalar(nt),So(D,pe,yt,Te,zt,Ie,i.reduced,null,ct),D.meal.visible=Te&&(Y<92||K>4||F.instant),D.ring.visible=e===P.id&&!Wi&&!document.body.classList.contains("quiet"),D.hearts.visible=zt||ct.joy>.15,D.hearts.visible&&D.hearts.children.forEach((U,_e)=>{let ne=i.reduced?.45:(h*1.1+_e/3)%1;U.position.set((_e-1)*.52+.08*At(ne*6),2.2+ne*.95,.3),U.rotation.x=-.3,U.scale.setScalar(Math.sin(ne*te)*(zt?1:ct.joy*.65))});let Ae=$("pet"+P.id);if(Ae){Ae.classList.add("hit"),Ae.classList.toggle("active",e===P.id);let U=yt?"z z z":Te?"Yum!":P.special?"\u2605 "+P.name:P.name;Ae.dataset.name!==U&&(Ae.dataset.name=U);let _e=nt*100/jt.right+"%";Ae.style.getPropertyValue("--size")!==_e&&Ae.style.setProperty("--size",_e),Ae.style.height=nt*(112-29*D.nap)/jt.top+"%"}}let m=Hi.get(e)?.root;$("zoom").disabled=!m,Lh!==e&&(vo=null,Lh=e);let v=i.reduced||xn||c?1:1-Math.exp(-f*9);lr+=((Wi&&m?1:0)-lr)*v;let g=Math.max(0,jt.right-1.27),_=m?.position.x||0,y=_-gs(_,g),A=n.busy(e,r),M=gs(A?y:vo??y,kl),R=pn.center;Wi&&m?Cn.copy(m.position).y+=(1.02-.27*Hi.get(e).nap)*m.scale.x:Vl&&m?Cn.set(M,.92,m.position.z):Cn.set(M,R,0),mo.lerp(Cn,v);let b=lr*ur;Fh=Math.max(1,(m?.scale.x||1)/1.12),jt.zoom=1+lr*(Math.min(jt.top/1.94,jt.right/1.84)/Fh-1);let x=pn.pitch*(1-lr)+lr*.245;jt.position.set(At(b)*Qt(x),At(x),Qt(b)*Qt(x)).multiplyScalar(70).add(mo),jt.lookAt(mo),jt.updateProjectionMatrix(),jt.updateMatrixWorld();for(let[P,D]of Hi){let F=$("pet"+P),V=D.root.position;if(!F)continue;let G=P===e?"Hold to pet":"Select or hold to pet";F.title!==G&&(F.title=G),F.style.zIndex=String(20+Math.round(V.z*2)),cr(F,V.x,V.y+D.root.scale.x*(1.18-.31*D.nap),V.z);let Y=((1-Cn.y)/2+D.root.scale.x*(.56-.145*D.nap)/jt.top)*Be>Be-(ke<=640||Be<=520?105:128);F.classList.contains("above")!==Y&&F.classList.toggle("above",Y)}qi.visible=i.ballOut;let[S,C]=n.ball;qi.position.set(fs(S),.43,ps(C)-.72),qi.rotation.z=-n.angle*te/180,$("roll3")&&cr($("roll3"),...qi.position.toArray());let E=n.run?.hits||0;$("roll3")&&($("roll3").dataset.hits=E&&!n.run?.spoon?"\xD7"+E:"");let L=n.run?.spoon,B=L?Math.min(1,Math.max(0,(n.time-n.run.at-spoonTap)/(spoonLand-spoonTap))):0;ms.position.set(fs((L?.x??spoonHome(regularCount(i))[0])/9.6),1.43-1.335*B*B,L?-2.04+(ps(L.y/5.7)+2.04)*B:-2.04),ms.rotation.set(0,L?L.angle*te/180:.33,B*2*te),cr($("spoonButton"),...ms.position.toArray()),$("spoonButton").disabled=!!n.run,cr($("careKitButton"),-6.76,.39,5.01+ds.position.z),cr($("serveCoffee"),-7.18,2.63,-2.36),cr($("setSail"),vn.position.x,vn.position.y+.7,vn.position.z),ve.render(Zi,jt)}function mv(i){Wi=i,ur=0,$("scene").classList.toggle("closeup",i),$("zoom").textContent=i?"Wide view":"Portrait"}function gv(){let i=ve.getPixelRatio();ve.setPixelRatio(1),ve.setSize(1920,1140,!1);let t=jt.right,e=jt.zoom;jt.zoom=jt.top/1.94/Fh,jt.right=jt.top*1920/1140,jt.left=-jt.right,jt.updateProjectionMatrix(),ve.render(Zi,jt),jt.zoom=e,jt.right=t,jt.left=-t,jt.updateProjectionMatrix();let n=document.createElement("a");n.href=$e.toDataURL(),n.download="Kitties-"+Date.now()+".png",n.click(),ve.setSize(ke,Be,!1),ve.setPixelRatio(i)}var Gl=0;if(ve){let i=document.getElementById("scene");document.getElementById("resetView").addEventListener("click",()=>Oh(!1)),i.addEventListener("pointerdown",t=>{t.button!==0||t.target!==$e||(xn={id:t.pointerId,start:t.clientX,y:t.clientY,from:mo.x,angle:ur},$e.setPointerCapture(t.pointerId))}),i.addEventListener("pointerup",t=>{xn?.id===t.pointerId&&!Wi&&!xn.moved&&Math.abs(t.clientY-xn.y)<8&&dv(t)}),i.addEventListener("lostpointercapture",t=>{xn?.id===t.pointerId&&(xn=null)}),i.addEventListener("pointermove",t=>{if(xn?.id===t.pointerId){let n=t.clientX-xn.start;Math.abs(n)>6&&(xn.moved=!0,Wi?(cancelPet(),ur=gs(xn.angle+n*.004,.68)):(!Vl&&ke/Be<1.23&&(Oh(!0),kd(ke,Be),xn.from=Hi.get(Lh)?.root.position.x||0),kl&&(vo=gs(xn.from-n*jt.right*2/ke,kl))))}let e=i.getBoundingClientRect();Gl=mo.x+2*jt.right*((t.clientX-e.x)/e.width-.5)/jt.zoom}),i.addEventListener("pointerleave",()=>Gl=0),document.body.classList.add("engine"),window.harbor3D={preview:bv,playStage:Sv,frame:pv,drawGarden:yv,leaveGarden:Mv,drawCoast:xv,leaveCoast:Gd,closeup:mv,snapshot:gv,follow:()=>{vo=null},turn:t=>ur=Math.max(-.68,Math.min(.68,ur+t))}}var Xi=null;function _v(i,t){let e=new gi,n=new Hn(-9,9,6,-6,.1,80),r=i===0,o=i===1,a=i===2,l=[["#56b7e0","#fff2c4","#50cec3","#125f88","#417d70","#7abd65"],["#ac6ca0","#ffd17a","#ef9584","#454b84","#824861","#ee854f"],["#131945","#605699","#436c9f","#101537","#24234d","#6d69af"]][i],[c,h,f,u,d,p]=l,m=new rs(a?"#c5caff":qt,a?"#ad93ed":"#ffbca8",a?1.12:1.75),v=wi(e,new Mi(o?"#ffcd79":a?"#92cdff":"#fff0cd",a?1.3:2.1),-4,9,4);e.add(m),e.background=new Ht(c),fr(e,60,26,0,-1,-15,q=>{let k=q.createLinearGradient(0,272,0,375);k.addColorStop(0,c),k.addColorStop(1,h),q.fillStyle=k,q.fillRect(0,0,768,512),q.fillStyle=a?"#fff5c3":"#fff7dd94";for(let nt=0;nt<115;nt++){let rt=40+nt*175.95%660,ut=182+nt*53.66%150;q.beginPath(),q.ellipse(rt,ut,a?.85:18,a?1.3:3,0,0,Mn),q.fill()}});let g=Pt(e,0,0,-12);ht(g,ge(a?"#c7fcff":"#fff7bf"),0,-1.47,0,.81),Fn(g,0,-1.47,.31,5,a?"#84cbff":"#ffda78");let _=Pt(e);for(let q=-13;q<=13;q++){let k=q*1.6;if(q===2||q===3||q===-1||q%6===5)continue;let nt=.6+.35*At(q*1.85);ht(_,d,k,-.36,-7.42,1.34,.43+nt*.35,.87);for(let rt=0;rt<3;rt++){let ut=k+rt*.49-.49;Et(_,ue,ut,.28,-7.32,.058,.58),r?Et(_,p,ut,.48+nt*.53+.16*At(q+rt),-7.32,.015,.71+.53*nt,.38,8):ht(_,rt===1&&!a?"#ffbc5c":p,ut,.36+nt*.46+.22*At(q+rt),-7.32,.45,.26+.29*nt,.35)}}re(_),_.position.z=1.08,_.scale.y=.74;let y=Pt(e);St(y,ue,0,.09,0,1.06,.17,.28,.066),Et(y,ue,0,.58,0,.021,1.02);for(let q of[-1,1]){let k=new yi;k.moveTo(.04*q,.26),k.lineTo(.46*q,.26),k.lineTo(.04*q,q===1?.83:1),Se(y,new Ui(k),ge(q===1?"#ff8461":"#fff5cf"),0,0,0).material.side=En}y.scale.setScalar(.71);let A=Pt(e,0,0,-6.69);ht(A,d,0,-.17,0,1.85,.54,.84),Et(A,a?"#7771a4":qt,0,1.43,0,.38,2.38,.68),Et(A,ue,0,2.63,0,.63,.17),Et(A,ge("#ffe8a0"),0,2.97,0,.38,.53),Et(A,o?Ge:Me,0,3.54,0,.016,.79,.7);let M=Pt(A,0,2.34,.79);if(o){for(let q=0;q<4;q++){let k=Pt(M);k.rotation.z=q*te/2,St(k,ue,0,.78,0,.08,1.6,.062),St(k,qt,.18,1.02,0,.29,1.1,.052),re(k)}ht(M,Ue,0,0,.06,.15)}else{for(let q=0;q<2;q++)Et(A,a?"#474573":Me,0,.75+q*.99,0,.642-q*.123,.37,.67-q*.123);Fn(A,0,2.93,.36,a?4:2,"#ffd966")}re(A);let R=new Ln({uniforms:{uTime:{value:0},topColor:{value:new Ht(f)},baseColor:{value:new Ht(u)},shine:{value:new Ht(a?"#71f6fa":o?"#ffe89a":"#e7fff5")},sunX:{value:2}},vertexShader:"varying vec3 v;void main(){v=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(v,1.);}",fragmentShader:`varying vec3 v; uniform float uTime,sunX;uniform vec3 topColor,baseColor,shine;
      void main(){
        float x=v.x,z=v.z,t=uTime;
        float rip=sin(z*13.+sin(x*2.+t)*1.5+t*1.4)+.48*cos(x*4.-z*7.+t*.84)+.28*sin(z*23.+x*3.-t);
        float glint=smoothstep(1.42,1.62,rip);
        float beam=exp(-abs(x-sunX+.23*rip)*1.23)*(1.-smoothstep(-6.,5.,z));
        vec3 col=mix(topColor,baseColor,clamp((z+6.+.55*rip)/17.,0.,1.));
        col=mix(col,shine,clamp(.24*glint+beam*(.28+smoothstep(.2,1.15,rip)),0.,1.));
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});R.userData.local=!0,Se(e,new Ni(125,27),R,0,-.03,6.42).rotation.x=-te/2;let b=Pt(e);for(let q=0;q<18;q++){St(b,[sn,"#e1a162","#c9824e"][q%3],0,.21,q*.56,4.24,.24,.545,.045);for(let k of[-1,1])Et(b,ue,1.72*k,.335,q*.56,.045,.02)}for(let q of[-1,1]){for(let k=0;k<4;k++){Et(b,ue,q*1.93,.44,k*2.7,.18,1.41);for(let nt=0;nt<3;nt++)Et(b,"#e8c591",q*1.93,.88+nt*.07,k*2.7,.196,.059);k<3&&yn(b,qt,.041,[q*1.93,.96,k*2.7],[q*1.93,.53,k*2.7+1.35],[q*1.93,.96,k*2.7+2.7])}Et(b,Ge,q*1.93,1.23,0,.26,.12),Et(b,ge("#ffdf84"),q*1.93,1.53,0,.18,.52),Et(b,Ge,q*1.93,1.93,0,.049,.26,.32),Fn(b,q*1.93,1.51,.22,1.98,"#ffb94e")}wi(b,new Ks("#ffbb6d",a?8:2,6),-.7,2.58,2.24),St(b,Ge,-1.23,.69,2.75,1.06,.77,.87,.09),St(b,qt,-1.23,1.11,2.75,1.11,.16,.91,.05),St(b,Ue,-1.23,1,3.2,.22,.21,.057),Et(b,"#638c92",1.21,.69,2.12,.41,.76,.32),Et(b,"#a2cdcb",1.21,1.08,2.12,.45,.09),Et(b,u,1.21,1.13,2.12,.38,.02);let x=Pt(b,.78,.39,.61);yn(x,ue,.052,[0,0,0],[.1,1,-.64],[.08,1.58,-1.6],[0,1.82,-2.36]),ht(x,Me,0,1.82,-2.36,.083),Et(x,Ue,0,.47,-.28,.154,.14).rotation.z=te/2,re(x),re(b);let S=Mo(t);b.add(S.root),S.root.scale.setScalar(.91),S.root.position.set(-.37,.37,.78),S.ring.visible=S.hearts.visible=S.meal.visible=!1;let C=Pt(e);ht(C,Me,0,.12,0,.18),Et(C,qt,0,.13,0,.184,.073),Et(C,ue,0,.36,0,.027,.29),ht(C,Ue,0,.52,0,.058),re(C);let E=new We().setFromPoints(Array.from({length:17},()=>new O)),L=new Hs({color:"#fff8dc",transparent:!0,opacity:.87});L.userData.local=!0;let B=wi(e,new Lr(E,L),0,0,0);B.frustumCulled=!1;let P=[0,1,2].map(q=>{let k=Pt(e),nt=Pt(k);for(let ut=0;ut<3;ut++){let st=Pt(nt,.57*Qt(ut*2.1),.012,.48*At(ut*2.1));st.rotation.y=ut*2.1,ht(st,u,0,0,0,.096,.018,.28);for(let ct of[-1,1])ht(st,u,ct*.056,0,-.26,.051,.016,.11).rotation.y=-ct*.56;re(st)}let rt=[0,1].map(()=>{let ut=ge(a?"#9cf8ff":"#fffbdd");ut.transparent=!0,ut.depthWrite=!1;let st=Se(k,new Js(.96,1,56),ut,0,.064,0);return st.rotation.x=-te/2,st});return{g:k,school:nt,rings:rt}}),D=Pt(e);for(let q=0;q<32;q++)ht(D,ge(a?"#8effed":o?"#ffdfa1":"#fffde7"),At(q*113)*12,0,Qt(q*13)*6,.015+q%3*.009);let F=Pt(e);for(let q=0;q<14;q++)ht(F,ge("#d6ffff"),0,0,0,.043,.09,.043);let V,G,K,Y;function tt(q,k,nt){if(K!==q){V&&Yn(V),K=q,Y=-1;let[,st,ct]=Bay.fish[q.id];V=Pt(e);let et=q.id%5===4?.94:.68;ht(V,st,0,0,0,et,.35,.27),ht(V,qt,.046,-.131,0,et*.85,.235,.22);for(let yt of[-1,1])ht(V,ct,-et,yt*.14,0,.29,.145,.09).rotation.z=-yt*.56,ht(V,Rn,et*.63,.075,yt*.211,.073),ht(V,qt,et*.65,.1,yt*.268,.026),ht(V,ct,-.14,-.024,yt*.253,.22,.11,.053).rotation.z=.34;ht(V,ct,-.14,.28,0,.25,.16,.07),re(V)}Y!==q.hits&&(G=k,Y=q.hits);let rt=Math.min(1,(k-G)/.78),ut=4*rt*(1-rt);V.visible=F.visible=rt<1,V.position.copy(nt),V.position.x+=1.38*(rt-.5),V.position.y+=1.78*ut-.47,V.rotation.set(.21,0,1.05-rt*2.35),V.scale.setScalar(.85+.083*q.spot),F.position.copy(nt),F.children.forEach((st,ct)=>{let et=ct*2.4,yt=rt*(1.1+ct%5*.23);st.position.set(yt*Qt(et),ut*(.49+ct%4*.19),yt*At(et)),st.scale.setScalar(1-rt)})}let pt=new O;function Rt(q,k,nt){let rt=q.reduced?0:q.time,ut=q.round,st=k/nt,ct=Math.max(5.8,Math.min(8.6,4.5/st)),et=ct*st;n.left=-et,n.right=et,n.top=ct,n.bottom=-ct,n.position.set(0,14,22),n.lookAt(0,0,0),n.updateProjectionMatrix(),n.updateMatrixWorld();let yt=Math.min(et,11.8),ee=nt<560?.48:k<680?.19:.32;b.position.set(-yt*ee,0,ct*(k<680&&nt>=560?.57:.71)),b.scale.setScalar(Math.min(1.15,et*.27)),A.position.set(-yt*.49,0,-5.27),A.scale.setScalar(Math.min(.67,ct*.104)),g.position.set(yt*.42,(ct*.72-5.22)/.84,-12),y.position.set(yt*(.72+.095*At(rt*.18)),.02+.03*At(rt*2),-4.69),y.rotation.z=.06*At(rt*2),R.uniforms.sunX.value=g.position.x,R.uniforms.uTime.value=rt,M.rotation.z=rt*.49,D.children.forEach((fe,oe)=>{fe.position.y=(oe*2.31+rt*.26)%5});let Yt=ut?.phase==="cast",zt=ut?.phase==="reel",Te=ut?.phase==="landed",pe=Yt&&!q.reduced?Math.min(1,ut.elapsed/.6):1,we=ut?.spot??1;P.forEach(({g:fe,school:oe,rings:Ie},De)=>{fe.position.set(yt*[-.65,.015,.66][De],0,ct*[-.4,-.56,.065][De]),fe.visible=!ut||De===we,oe.rotation.y=rt*(.6+De*.13),Ie.forEach((U,_e)=>{let ne=(rt*.78+_e*.5+De*.11)%1;U.scale.setScalar((.54+ne*.86)*Math.min(1,et*.21)),U.material.opacity=(1-ne)*.86});let Ae=$("shoal"+De);Ae&&ce(Ae,fe.position)});function ce(fe,oe){let Ie=Cn.copy(oe).project(n);fe.style.left=(Ie.x+1)*50+"%",fe.style.top=(1-Ie.y)*50+"%"}zt&&!q.reduced?tt(ut,rt,P[we].g.position):(F.visible=!1,V&&(V.visible=!1)),C.visible=B.visible=!!(Yt||zt),x.rotation.y=(1-we)*.56,x.rotation.x=Yt?-.45*At(pe*te):zt?.088*At(rt*7):0,x.localToWorld(pt.set(0,1.82,-2.36)),C.position.copy(pt).lerp(P[we].g.position,pe),C.position.y+=At(pe*te)*1.5+.044*At(rt*4),zt&&(C.position.y+=.12*At(rt*8));for(let fe=0;fe<=16;fe++){let oe=fe/16;Cn.copy(pt).lerp(C.position,oe),E.attributes.position.setXYZ(fe,Cn.x,Cn.y+.38*oe-.27*At(oe*te),Cn.z)}E.attributes.position.needsUpdate=!0,ar(S,0,0,rt*1e3,1,!1,q.reduced),S.yaw=.43+.19*At(rt*.71),S.root.position.y=.37+(Te&&!q.reduced?.12*Math.max(0,At(rt*6)):0),So(S,rt,!1,!1,Te,zt,q.reduced),S.head.rotation.y=(we-1)*.32,S.hearts.visible=Te,S.hearts.children.forEach((fe,oe)=>fe.position.set((oe-1)*.45,2.63+.1*At(rt*3+oe),0)),ve.render(e,n)}return{draw:Rt,world:e,zone:i,id:t.id}}function xv(i){let t=$e.parentElement.clientWidth,e=$e.parentElement.clientHeight;!t||!e||((!Xi||Xi.zone!==i.zone||Xi.id!==i.cat.id)&&(Gd(),Xi=_v(i.zone,i.cat)),(t!==ke||e!==Be)&&(ke=t,Be=e,ve.setPixelRatio(Math.min(2,devicePixelRatio,Math.sqrt(235e4/(ke*Be)))),ve.setSize(ke,Be,!1)),Xi.draw(i,t,e))}function Gd(){Xi&&(Yn(Xi.world),Xi=null,ke=Be=0)}var Ti=null;function vv(i,t,e,n){let r=new gi,o=new Hn(-9,9,6,-6,.1,95),a="#276660",l="#df9a4f",c="#ffdfa1",h="#cf3554",f="#9861a4",u=e?-8.3:-5.38,d=e?3.2:7.85;r.background=new Ht("#ffdfa0"),r.add(new rs("#fff7e2","#f9b294",1.72)),wi(r,new Mi("#ffdfaa",1.84),-7,10,-3),wi(r,new Mi("#fff6f1",.88),3,6,9);let p=Pt(r),m=new Fi(1,9,6),v=(S,C,E,L,B,P,D,F)=>Se(S,m,C,E,L,B,P,D,F),g=(S,C,E,L,B)=>{let P=[h,"#ec645a","#ff9186","#ffce83"][B%4];for(let D=0;D<5;D++){let F=D*Mn/5;v(p,P,S+Qt(F)*L*.49,C+At(F)*L*.49,E,L*.57,L*.57,L*.56)}v(p,B%2?h:"#ffb561",S,C,E+L*.39,L*.42,L*.42,L*.47),v(p,"#4d9763",S+L,C-L*.56,E,L*.9,L*.38,L*.39).rotation.z=.62};fr(r,58,27,0,-4,-15,S=>{let C=S.createLinearGradient(0,241,0,371);C.addColorStop(0,"#e27775"),C.addColorStop(.63,"#ffb481"),C.addColorStop(1,"#ffeeaf"),S.fillStyle=C,S.fillRect(0,0,768,512),S.fillStyle="#ffedcd85";for(let E=0;E<34;E++)S.beginPath(),S.ellipse(80+E*67%600,196+E*23%190,28+E%5*7,4,0,0,Mn),S.fill()}),ht(p,ge("#fff7bc"),2.6,-1.34,-11.2,.76),Fn(p,2.6,-1.34,-10.65,5.6,"#ffca66");for(let S=-16;S<=16;S++){let C=S*1.04;v(p,"#68865f",C,-1.21,u-2.75,1.56,1.24+.51*At(S*1.2),1),S%3!==0&&v(p,S%2?"#378175":"#4a6955",C,-.37,u-2.1,.49,1.46+.47*Qt(S*7),.53)}St(p,"#6d985d",0,-.17,u+10.5,55,.29,23);for(let S=0;S<16;S++)for(let C=-9;C<=9;C++){let E=C*1.66+S%2*.83,L=u+S*1.45;Et(p,t?["#c99378","#e6ac88","#df9c7d"][(C+S+9)%3]:["#a3bb76","#94b976","#a8bf82"][(C+S+9)%3],E,-.042,L,.944,.11,.944,6)}St(p,a,0,.4,u,44,.83,.43),St(p,c,0,.85,u,44,.14,.53);for(let S=-5;S<=5;S++){let C=S*3.4;for(let E of[-1,1])Et(p,a,C+E*1.69,2.4,u,.066,4.8);yn(p,a,.089,[C-1.68,2.8,u],[C-1.42,3.98,u],[C,4.81,u],[C+1.42,3.98,u],[C+1.68,2.8,u]),Et(p,l,C,2.74,u,.034,3.68),St(p,a,C,2.8,u,3.4,.08,.08);for(let E of[-1,1])St(p,l,C+E*.28,3.31,u,.052,1.14,.061).rotation.z=E*.5;for(let E=0;E<5;E++)v(p,E%2?"#377355":"#579758",C+E*.68-1.38,.71,u+.33,.7,.61+.24*At(E+S),.54);for(let E=0;E<4;E++)g(C+E*.84-1.26,1.14+.15*Qt(S*E),u+.67,.175+.06*(E%2),S+E+8);if(Math.abs(S)<3){let E=Pt(p,C,2.99,u+.43);Et(E,l,0,.75,0,.022,1.58),Et(E,ge("#ffdd81"),0,0,0,.17,.46,.22,6),Et(E,a,0,.32,0,.05,.22,.28,6),Et(E,a,0,-.26,0,.259,.095,.24,6),Fn(E,0,0,.21,1.56,"#ffb763"),re(E)}}for(let S of[-1,1]){let C=S*d;St(p,a,C,.2,2,.19,.52,19);for(let L=0;L<6;L++){let B=u+L*2.7;Et(p,a,C,2.23,B,.09,4.5),L===0&&yn(p,a,.082,[C,3.7,B],[C*.86,5,B],[0,6.6,B]);for(let P=0;P<4;P++)v(p,P%2?"#2f774f":"#47874e",C,.55,B+P*.64,.56,.64+.24*Qt(L+P),.71),g(C-S*.34,1+.18*At(P*L),B+P*.64,.21,L+P)}let E=Pt(p,S*(d-2.25),.02,u+1.34);e&&E.scale.setScalar(.58);for(let L of[-1,1])Et(E,ue,L*1.66,.86,0,.074,1.73),ht(E,Ue,L*1.66,1.74,0,.116);for(let L=-6;L<=6;L++){let B=L*.063;yn(E,L%3?qt:t?f:Me,.049,[-1.65,1.58,0],[-1.07,.92,B],[0,.54+B*B,B],[1.07,.92,B],[1.65,1.58,0])}ht(E,t?"#bf92dc":"#f1997c",-.71,.85,0,.42,.18,.35).rotation.z=-.42,re(E)}let _=Pt(p,0,.02,u+1.67),y=[];if(t||!i.owned.includes("fountain")){Et(_,sn,0,.35,0,.77,.71,.55,10),Et(_,l,0,.68,0,.83,.13,.8,10);for(let S=0;S<9;S++){let C=2.4*S;v(_,"#4d9469",.48*Qt(C),.92,.48*At(C),.29,.49,.25).rotation.z=-Qt(C),g(.63*Qt(C),1.37+.27*At(C),u+1.78+.48*At(C),.27,S)}}else{for(let[S,C]of[[.28,1.24],[1.18,.74],[1.94,.37]])Et(_,c,0,S,0,C,.36,C*.66),Et(_,l,0,S+.19,0,C+.04,.09),Et(_,"#52d5bf",0,S+.25,0,C-.066,.066);Et(_,c,0,1.07,0,.13,1.9,.27),ht(_,Ue,0,2.36,0,.16);for(let S=0;S<10;S++){let C=S*Mn/10,E=Pt(_);E.rotation.y=C,yn(E,"#85fff0",.035,[0,1.48,.63],[0,1.41,.92],[0,.49,1.08]);let L=ht(E,ge("#e1ffff"),0,0,0,.049,.081,.05);y.push(L)}}e&&_.scale.setScalar(.63),po(_,0,0,1.72,.99,.028);for(let S of[-1,1]){po(p,S*(d-2.25),u+1.36,e?1.03:1.77,.55,.033);for(let C=0;C<20;C++){let E=S*(d-1.11+.32*At(C*43)),L=u+2+C*.68;C%3===0&&po(p,E,L,.26,.18,.024);for(let B=0;B<4;B++)v(p,C%2?qt:Ue,E+.071*Qt(B*te/2),.069,L+.071*At(B*te/2),.072,.043,.071);v(p,Me,E,.104,L,.057,.044,.057)}}re(_),re(p),m.dispose();let A=[];if(i.owned.includes("pavilion")&&!t)for(let S=0;S<9;S++){let C=Pt(r);for(let E of[-1,1]){let L=Pt(C);ht(L,S%2?"#ff8b38":"#9f81da",E*.14,.06,0,.16,.18,.032),ht(L,S%2?c:"#ffa5b7",E*.108,-.083,0,.11,.13,.035),ht(L,Rn,E*.21,.13,.026,.042),re(L)}A.push(C)}let M=Pt(r);for(let S=0;S<37;S++)ht(M,S%2?"#ffc9a2":"#ff8294",0,0,0,.068,.025,.048);let R=new Map,b=new O;function x(S,C,E,L,B,P,D){let{half:F,right:V,cols:G,rows:K,scale:Y,spacing:tt,stride:pt,origin:Rt,angle:q,center:k}=D;o.left=-V,o.right=V,o.top=F,o.bottom=-F,o.position.set(0,k/Qt(q)+30*At(q),30*Qt(q)),o.lookAt(0,k/Qt(q),0),o.updateProjectionMatrix(),o.updateMatrixWorld(),A.forEach((st,ct)=>{let et=ct*13.4+L*(.34+.055*(ct%4)),yt=At(L*(15+ct*.43)+ct),ee=.5+.5*Qt(et*2.7);st.position.set((d-1)*At(et)+.21*At(4*et),1.8+.66*ee+.095*yt,u+2.36+1.49*Qt(et*1.8)),st.rotation.set(-.37+.24*At(et*3),.64*Qt(et),-.32*Qt(2*et)),st.children.forEach((Yt,zt)=>Yt.rotation.y=(zt?1:-1)*(.61+yt*.81))}),M.children.forEach((st,ct)=>{let et=ct*2.12+L*(.83+.09*(ct%5)),yt=(ct*.618+L*(.089+.007*(ct%6)))%1;st.position.set(d*At(ct*113)+.47*At(et)+.16*At(L),5*(1-yt),u+4.8+4.2*Qt(ct*11)+.34*Qt(et)),st.rotation.set(et*2,et,et*.7),st.scale.set(.068,.025,.048).multiplyScalar(Math.min(1,yt*10,(1-yt)*8))}),y.forEach((st,ct)=>{let et=(L*1.27+ct*.27)%1;st.position.set(0,1.51-et*et,1.08-.43*(1-et)**2)});for(let[st,ct]of R)S.some(et=>et.id===st)||(Yn(ct.root),Yn(ct.bed),R.delete(st));let nt=t||E.garden.paused?[]:C,{seats:rt,mates:ut}=tu(S,nt,R);rt.forEach((st,ct)=>{let et=R.get(st.id);et||(et=Mo(st),r.add(et.root),et.bed=Pt(r),t&&(ht(et.bed,ct%2?f:"#df805d",0,.12,0,.95,.21,.77),ht(et.bed,qt,0,.22,0,.84,.16,.66),et.nap=1),et.ring.visible=et.meal.visible=!1,R.set(st.id,et));let yt=Math.floor(ct/G),ee=ct%G,Yt=ct%2?-1:1,zt=(ee-(Math.min(G,S.length-yt*G)-1)*.5)*tt,Te=Rt+(yt-(K-1)*.5)*pt,pe=t?Y*.67:Y,we=E.reduced?0:L+st.id*2.61,ce=ut.get(st.id),fe=et.cols!==G||et.rows!==K,oe=et.mate!==ce||et.slot!==ct;(fe||oe)&&(et.trip=!fe&&!E.reduced&&!t&&et.x!=null?{x:et.x,z:et.z,start:L}:null,et.slot=ct,et.mate=ce,et.cols=G,et.rows=K,et.since=L);let Ie=et.trip&&nu(et.trip.x,et.trip.z,zt,Te,L-et.trip.start);Ie?.done&&(et.trip=null);let De=ce&&R.get(ce),Ae=et.trip||De?.trip;Ae&&(et.since=L);let U=eu(L-Math.max(et.since,De?.since||0),st.id,ce,Yt,tt,Y,E.reduced||t||Ae),_e=et.trip?Ie.x:zt+U.x,ne=et.trip?Ie.z:Te+U.z;if(ar(et,_e,ne,L*1e3,pe,t,E.reduced,et.trip?null:U),et.root.position.set(_e,t?.33:.048,ne),et.root.scale.setScalar(pe),et.bed.position.set(_e,0,ne),et.bed.scale.set(Y,1,Y),So(et,we,t,!1,!1,!1,E.reduced,U),t){if(!E.reduced){let ft=Math.max(0,Qt(we*.71))**36;et.ears[0].rotation.z+=.19*ft*At(we*9),et.head.position.y+=.018*At(we*1.8),et.curl.rotation.y=.035*ft}}else{et.head.position.x+=Yt*(.131*U.lean+.024*U.rub),et.head.position.y+=.052*U.rub-.06*U.lean,et.head.rotation.z+=Yt*(.14*U.lean+.093*U.rub),et.head.rotation.x+=.1*U.lean+.053*U.rub,et.body.rotation.z=-Yt*.036*U.lean+.064*U.paw,et.ears[Yt>0?0:1].rotation.z+=Yt*U.ear*.27;let ft=-Yt*et.side;et.tail.scale.x=ft,et.tail.position.x*=ft,et.tail.rotation.y=ft*et.tail.rotation.y-Yt*(1-et.walk)*(tt<2.5?.96:.44),et.tail.rotation.z*=ft,et.tail.rotation.x+=.13*U.lean*At(L*2.5+st.id),et.head.rotation.x+=.38*U.sniff,et.head.position.y-=.12*U.sniff,et.head.position.z+=.14*U.sniff}et.hearts.visible=Yt===1&&U.heart>0&&U.heart<1,et.hearts.visible&&et.hearts.children.forEach((ft,Ne)=>{let Ot=Math.min(1,Math.max(0,U.heart*1.6-Ne*.3));ft.position.set(.96+(Ne-1)*.37+.11*At(5*Ot+Ne),1.99+Ot*.88,.06),ft.scale.setScalar(At(te*Ot)*.85),ft.rotation.set(-q,0,.18*At(6*Ot+Ne))});let be=$("roseCat"+st.id);be&&(b.set(et.trip?_e:zt*.75+_e*.25,.06,ne+.44*pe).project(o),be.style.maxWidth=Math.max(28,tt*B/(2*V)*.77)+"px",be.style.left=(b.x+1)*50+"%",be.style.top=(1-b.y)*50+"%")}),ve.render(r,o)}return{world:r,draw:x,stamp:n}}function yv(i,t,e,n,r,o){let a=i.clientWidth,l=i.clientHeight;if(!a||!l)return;let c=document.querySelector(".gardenTop"),h=document.querySelector(".gardenDock"),f=c.offsetTop+c.offsetHeight+6,u=l-h.offsetTop+20,d=cu(a,l,t.length,f,u),p=d.compact,m=[n,p,r.owned].join("/");(!Ti||m!==Ti.stamp)&&(Ti&&Yn(Ti.world),Ti=vv(r,n,p,m)),$e.parentElement!==i&&i.replaceChildren($e),(a!==ke||l!==Be)&&(ke=a,Be=l,ve.setPixelRatio(Math.min(2,devicePixelRatio,Math.sqrt(235e4/(ke*Be)))),ve.setSize(ke,Be,!1)),Ti.draw(t,e,r,o,ke,Be,d)}function Mv(){Ti&&Yn(Ti.world),Ti=null,$("view").replaceChildren($e),ke=Be=0}function Sv(i,t,e,n){let r=new gi,o=new Hn(-5,5,4,-4,.1,60);o.position.set(0,16,12),o.lookAt(0,0,0),r.add(go.clone(),yo.clone());let a=Un.clone();a.castShadow=!1,r.add(a);let l=e==="ball",c=Pt(r),h=l?"#216565":"#703955";St(c,ue,0,-.36,0,11,.4,11);for(let M=0;M<9;M++)St(c,M%2?sn:"#c87947",0,-.2,1.25*(M-4),11,.22,1.235,.035);for(let[M,R]of[Rn,Ue,qt,h].entries())St(c,R,0,-.13+M*.027,0,9.76-M*.17,.1,9.84-M*.17,.05);for(let M of[-1,1]){for(let R=-9;R<=9;R++)St(c,"#efbc81",4.41*M,.014,R*.46,.035,.01,.23),St(c,"#efbc81",R*.46,.014,M*4.44,.22,.01,.035);for(let R of[-3.88,3.88])zl(c,M*3.93,.017,R,.19,l?"#43807b":"#9e5970")}if(l){for(let M=-8;M<=8;M++)St(c,"#61978a",M*.51,.013,.88,.25,.012,.04);Se(c,new un(1.05,.026,6,64),"#61978a",0,.02,.88).rotation.x=te/2,zl(c,0,.02,1.04,.34,"#57958a")}else{for(let M=0;M<16;M++){let R=3.78*Qt(Mn*M/16),b=3.72*At(Mn*M/16);St(c,"#b57380",R,.03,b,.16,.02,.16).rotation.y=te/4}zh(c,0,-1.7,2.1,1.8,"#c26065")}re(c);let f=Mo(t);r.add(f.root),f.meal.visible=f.ring.visible=!1;let u=Pt(r),d=Pt(r),p=[];if(l){let M=["#fc6255","#538fff","#ffad64","#eee2ff"][n];ht(u,M,0,0,0,.37);for(let R=0;R<10;R++)Se(u,new un(.366,.016,7,40),R%3?M:qt,0,0,0).rotation.set(R*.24,.6*R,0);St(d,"#ffecce",0,.22,0,2.38,.42,.68,.19),ht(d,"#ed8271",0,.436,.06,.34,.045,.18);for(let R=-1.5;R<2;R++)ht(d,"#fb9278",R*.24,.437,-.165,.088,.039,.096);re(d)}else{for(let[M,R]of[Me,Ue,"#49b6a1"].entries()){let b=Pt(r,(M-1)*3,0,1.48);Et(b,qt,0,.1,0,1.17,.12,1.08,56),Et(b,R,0,.18,0,1.06,.07,1.02,56);let x=Pt(b,0,.21,0);xo(x,0,0,0,R),x.scale.set(3.47,2.48,3.47),Se(b,new un(.705,.058,8,56),qt,0,1.17,0).rotation.x=te/2,zl(b,0,1.2,0,.225,"#ffe2ab"),re(x),re(b),p.push(b)}ht(u,"#e5f4ed",0,0,0,.24,.065,.33),St(u,"#abcad5",0,0,-.91,.127,.09,1.52,.04),ht(u,Ue,0,0,-1.65,.116,.065,.15),re(u)}let m=ht(r,Eh,0,.05,0,.39,.01,.37);m.visible=l;let v,g,_=0,y=0;i.replaceChildren($e);function A(M){(v!==i.clientWidth||g!==i.clientHeight)&&(v=i.clientWidth,g=i.clientHeight,ve.setPixelRatio(Math.min(2,devicePixelRatio)),ve.setSize(v,g,!1));let R=M.time-M.strike,b=M.slow?0:M.time,x=M.slow?0:Math.max(0,1-R*3.3)**2,S=M.score===M.goal,C=l?M.effect==="swat":M.effect==="note",E=l?gs((M.x-M.catX)*.18,.52):M.flash<0?0:(M.flash-1)*.52,L=l?M.catX:E*1.52,B=l?-2.54:-1.64,P=l?1.06:1.26,D={yaw:E*.4,step:0,gaze:E*.66,reach:C?x:0};if(ar(f,L,B,b*1e3,P,!1,M.slow,D),f.root.position.set(L,.075+(C?x*.16:0),B),f.root.scale.setScalar(P),So(f,b*2,!1,!1,S,!1,M.slow,D),f.head.rotation.x+=-.46+(C?x*.24:0),f.hearts.visible=S,S&&f.hearts.children.forEach((F,V)=>F.position.set(V-1,2.14+.09*At(b*4+V),.35)),l){let F=M.effect==="catch"?x:0;d.position.set(M.paddle,.02+F*.16,4.05),d.scale.z=1+F*.35,m.position.set(M.x,.05,M.z),u.position.set(M.x,.43+Math.max(F,C?x:0)*.35,M.z),u.rotation.set(M.slow?0:M.z*2,0,M.slow?0:-M.x*2)}else{let F=M.flash<0?0:M.flash-1;_=M.slow?F:_+(F-_)*(1-Math.exp(-30*(b-y))),y=b;let V=_*3-L+.3,G=1.96,K=.94-.48*Math.max(0,1-Math.abs(R-.14)*6);u.position.set(_*3,.83+K,1.04),u.rotation.set(-Math.atan2(K,Math.hypot(V,G)),Math.atan2(V,G),.12,"YXZ"),u.scale.z=Math.hypot(V,K,G)/1.65,p.forEach((Y,tt)=>Y.rotation.z=tt===M.flash?.13*x:0)}ve.render(r,o)}return{draw:A,close(){Yn(r),$("view").replaceChildren($e),ke=Be=0}}}var ho=new Map,Bl;function bv(i,t,e,n){let o=JSON.stringify([e,n,t&&field(t.g,t.sex),t?.special,t?.wear,t?.id%2]),a=ho.get(o);if(!a){let l=new gi,c=new Hn(-1.68,1.68,1.68,-1.68,.1,45);l.add(go.clone(),yo.clone());let h=Un.clone();h.castShadow=!1,l.add(h);let f=Pt(l),u=.78,d=.34;if(t){let g=Mo(t);f.add(g.root),g.meal.visible=g.hearts.visible=g.ring.visible=!1,ar(g,0,0,0,1,!1,!0),So(g,0,!1,!1,!1,!1,!0,{gaze:0}),g.head.rotation.set(-.05,0,0),u=1.27,d=.19}else if(e==="plant")hr(f,0,0,0,1.48),u=1.22;else if(e==="rug")zh(f,0,0,1.56,1.18,"#f39c38"),u=0,d=.96;else if(e==="cozy")ht(f,Me,0,.4,0,1.5,.51,1.04),ht(f,qt,0,.78,0,1.38,.19,.95),u=.5,d=.57;else if(e==="ball"){ht(f,Me,0,1,0,1);for(let g=0;g<10;g++)Se(f,new un(1,.038,7,48),g%3?Me:qt,0,1,0).rotation.set(g*.24,.6*g,0);u=1}else if(e==="tray"||e==="kit"){St(f,sn,0,.13,0,2.85,.22,1.65,.1);let g=Pt(f,0,.24,0);_o(g,-.48,0,0,Me),_o(g,.48,0,0,Ge),g.scale.setScalar(1.48),u=.44,d=.57}else if(e==="bench"){St(f,sn,0,.8,0,2.9,.28,1.25,.1);for(let g of[-1,1])St(f,ue,g*1.07,.35,0,.21,.7,.85,.06);u=.54}else if(e==="brush"){St(f,sn,0,.62,0,2.65,.28,.46,.12),St(f,Ge,-.47,.65,0,1.76,.36,1.04,.16);for(let g=0;g<6;g++)for(let _=0;_<4;_++)Et(f,qt,-1.12+g*.26,1.04,-.35+_*.23,.068,.43);d=.56}else if(e==="basket"){Et(f,sn,0,.53,0,1.27,1,1);for(let g=0;g<5;g++)Se(f,new un(1.05+g*.055,.07,8,48),Ue,0,.18+g*.21,0).rotation.x=te/2;ht(f,Me,0,1.04,0,1.16,.22,1.16),Se(f,new un(1.21,.087,8,48,te),ue,0,.91,0),u=1.06}else{let g=Pt(f);xo(g,0,0,0,e==="coffee2"?Ge:Me),g.scale.setScalar(3.55),Et(f,qt,0,.04,0,1.17,.085)}f.rotation.y=n,c.position.set(0,u+10*At(d),10*Qt(d)),c.lookAt(0,u,0),Bl??=new cn(288,288,{samples:4}),Bl.texture.colorSpace=Je;let p=ve.getRenderTarget(),m=ve.getClearColor(new Ht),v=ve.getClearAlpha();try{ve.setRenderTarget(Bl),ve.setClearColor(0,0),ve.render(l,c);let g=new Uint8Array(288*288*4);ve.readRenderTargetPixels(Bl,0,0,288,288,g),a=new ImageData(new Uint8ClampedArray(g.buffer),288,288),ho.size>=32&&ho.delete(ho.keys().next().value),ho.set(o,a)}finally{ve.setRenderTarget(p),ve.setClearColor(m,v),Yn(f)}}i.width=i.height=288,i.getContext("2d").putImageData(a,0,0)}});Tv();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
