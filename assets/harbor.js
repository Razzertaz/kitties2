(()=>{var us=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var Sf=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function Oh(i,t,e,n=!1){let r=i/t,a=.43+Uh((1.26-r)/.84,0,1)*.24,l=Math.sin(a),c=Math.cos(a),h=-5.85*l,f=5.96,d=Math.max(8.57,r*5.15,r*(f-h)*.5/(1-Math.min(.31,e/t)))/r,p=Math.max(0,2*d*(1-e/t)-(f-h)),m=Uh((p-2)*.65/l,0,24),v=h-m*l,_=Math.min((f+v)*.5,d+v-2*d*Math.min(.31,e/t)),g=n?Math.min(d,Math.max(6.6,3.55/r)):d;return{right:g*r,half:g,pitch:a,depth:m,center:_/c,range:Math.max(0,8.57-g*r)}}function Bh(i,t,e,n,r){let o=Math.max(t*.42,t-n-r),a=i/o,l=a<.79,c=l||e<=2?2:e<=4||a<1.38?4:6,h=Math.max(1,Math.ceil(e/c)),f=l?2.16:c===6?2.34:3.26,u=l?2.26:3.58,d=l?h>4?.71:.88:c===6?.87:1,p=l?.76:.62,m=(h-1)*u,v=l?-.15:h===3?1.15:1,_=-(v+m*.5+.5)*Math.sin(p)-.38,g=Math.max(4.65,2.52*d*Math.cos(p)-(v-m*.5)*Math.sin(p)),b=Math.min(i/(l?7.2:16.5),o/(g-_));return{cols:c,rows:h,scale:d,stride:u,spacing:f,origin:v,compact:l,angle:p,half:t/(2*b),right:i/(2*b),center:(g+_)*.5+(n-r)/(2*b)}}var Uh,wl,Fh,zh=us(()=>{Uh=(i,t,e)=>Math.max(t,Math.min(e,i)),wl=(i,t)=>(i-76)*.109+1.48+Math.max(0,i-49)*t/66,Fh=(i,t)=>49+(i-wl(49,t))/(.109+t/66)});function bf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Af(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function id(){let i=xr("canvas");return i.style.display="block",i}function zc(...i){let t="THREE."+i.shift();Is?Is("log",t,...i):console.log(t,...i)}function sd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Bt(...i){i=sd(i);let t="THREE."+i.shift();if(Is)Is("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ot(...i){i=sd(i);let t="THREE."+i.shift();if(Is)Is("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Wn(...i){let t=i.join(" ");t in kh||(kh[t]=!0,Bt(...i))}function rd(i,t,e){return new Promise(function(n,r){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function $s(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]).toLowerCase()}function te(i,t,e){return Math.max(t,Math.min(e,i))}function wf(i,t){return(i%t+t)%t}function Rl(i,t,e){return(1-e)*i+e*t}function ll(i){return Math.pow(2,Math.floor(Math.log2(i)))}function kc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ef(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=kc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Rf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=kc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function Cf(){let i={enabled:!0,workingColorSpace:gr,spaces:{},convert:function(r,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===me&&(r.r=ci(r.r),r.g=ci(r.g),r.b=ci(r.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===me&&(r.r=ws(r.r),r.g=ws(r.g),r.b=ws(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===xi?_r:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[gr]:{primaries:t,whitePoint:n,transfer:_r,toXYZ:Vh,fromXYZ:Hh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:n,transfer:me,toXYZ:Vh,fromXYZ:Hh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),i}function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Pl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?jo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}function Fl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function Wl(i,t,e,n,r){for(let o=0,a=i.length-3;o<=a;o+=3){Zi.fromArray(i,o);let l=r.x*Math.abs(Zi.x)+r.y*Math.abs(Zi.y)+r.z*Math.abs(Zi.z),c=t.dot(Zi),h=e.dot(Zi),f=n.dot(Zi);if(Math.max(-Math.max(c,h,f),Math.min(c,h,f))>l)return!1}return!0}function qf(i,t,e,n,r,o,a,l){let c;if(t.side===an?c=n.intersectTriangle(a,o,r,!0,l):c=n.intersectTriangle(r,o,a,t.side===Ni,l),c===null)return null;Ro.copy(l),Ro.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Ro);return h<e.near||h>e.far?null:{distance:h,point:Ro.clone(),object:i}}function Co(i,t,e,n,r,o,a,l,c,h){i.getVertexAttribute("position",l,Mo),i.getVertexAttribute("position",c,So),i.getVertexAttribute("position",h,bo);let f=qf(i,t,e,n,Mo,So,bo,iu);if(f){let u=new O;yr.getBarycoord(iu,Mo,So,bo,u),r&&(i.getVertexAttribute("uv",l,To),i.getVertexAttribute("uv",c,Ao),i.getVertexAttribute("uv",h,wo),f.uv=new At().addScaledVector(To,u.x).addScaledVector(Ao,u.y).addScaledVector(wo,u.z)),o&&(i.getVertexAttribute("uv1",l,To),i.getVertexAttribute("uv1",c,Ao),i.getVertexAttribute("uv1",h,wo),f.uv1=new At().addScaledVector(To,u.x).addScaledVector(Ao,u.y).addScaledVector(wo,u.z)),a&&(i.getVertexAttribute("normal",l,tu),i.getVertexAttribute("normal",c,eu),i.getVertexAttribute("normal",h,nu),f.normal=new O().addScaledVector(tu,u.x).addScaledVector(eu,u.y).addScaledVector(nu,u.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let d={a:l,b:c,c:h,normal:new O,materialIndex:0};yr.getNormal(Mo,So,bo,d.normal),f.face=d,f.barycoord=u}return f}function Do(i,t,e,n,r,o,a){let l=i.geometry.attributes.position;if(ia.fromBufferAttribute(l,r),sa.fromBufferAttribute(l,o),e.distanceSqToSegment(ia,sa,$l,lu)>n)return;$l.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo($l);if(!(h<t.near||h>t.far))return{distance:h,point:lu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}function Gc(){let i=0,t=0,e=0,n=0;function r(o,a,l,c){i=o,t=l,e=-3*o+3*a-2*l-c,n=2*o-2*a+l+c}return{initCatmullRom:function(o,a,l,c,h){r(a,l,h*(l-o),h*(c-a))},initNonuniformCatmullRom:function(o,a,l,c,h,f,u){let d=(a-o)/h-(l-o)/(h+f)+(l-a)/f,p=(l-a)/f-(c-a)/(f+u)+(c-l)/u;d*=f,p*=f,r(a,l,d,p)},calc:function(o){let a=o*o,l=a*o;return i+t*o+e*a+n*l}}}function uu(i,t,e,n,r){let o=(n-t)*.5,a=(r-e)*.5,l=i*i,c=i*l;return(2*e-2*n+o+a)*c+(-3*e+3*n-2*o-a)*l+o*i+e}function Jf(i,t){let e=1-i;return e*e*t}function $f(i,t){return 2*(1-i)*i*t}function Kf(i,t){return i*i*t}function fr(i,t,e,n){return Jf(i,t)+$f(i,e)+Kf(i,n)}function Qf(i,t){let e=1-i;return e*e*e*t}function jf(i,t){let e=1-i;return 3*e*e*i*t}function tp(i,t){return 3*(1-i)*i*i*t}function ep(i,t){return i*i*i*t}function pr(i,t,e,n,r){return Qf(i,t)+jf(i,e)+tp(i,n)+ep(i,r)}function np(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,o=ld(i,0,r,e,!0),a=[];if(!o||o.next===o.prev)return a;let l,c,h;if(n&&(o=ap(i,t,o,e)),i.length>80*e){l=i[0],c=i[1];let f=l,u=c;for(let d=e;d<r;d+=e){let p=i[d],m=i[d+1];p<l&&(l=p),m<c&&(c=m),p>f&&(f=p),m>u&&(u=m)}h=Math.max(f-l,u-c),h=h!==0?32767/h:0}return Nr(o,a,e,l,c,h,0),a}function ld(i,t,e,n,r){let o;if(r===xp(i,t,e,n)>0)for(let a=t;a<e;a+=n)o=du(a/n|0,i[a],i[a+1],o);else for(let a=e-n;a>=t;a-=n)o=du(a/n|0,i[a],i[a+1],o);return o&&Vs(o,o.next)&&(Fr(o),o=o.next),o}function Qi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Vs(e,e.next)||we(e.prev,e,e.next)===0)){if(Fr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Nr(i,t,e,n,r,o,a){if(!i)return;!a&&o&&dp(i,n,r,o);let l=i;for(;i.prev!==i.next;){let c=i.prev,h=i.next;if(o?sp(i,n,r,o):ip(i)){t.push(c.i,i.i,h.i),Fr(i),i=h.next,l=h.next;continue}if(i=h,i===l){a?a===1?(i=rp(Qi(i),t),Nr(i,t,e,n,r,o,2)):a===2&&op(i,t,e,n,r,o):Nr(Qi(i),t,e,n,r,o,1);break}}}function ip(i){let t=i.prev,e=i,n=i.next;if(we(t,e,n)>=0)return!1;let r=t.x,o=e.x,a=n.x,l=t.y,c=e.y,h=n.y,f=Math.min(r,o,a),u=Math.min(l,c,h),d=Math.max(r,o,a),p=Math.max(l,c,h),m=n.next;for(;m!==t;){if(m.x>=f&&m.x<=d&&m.y>=u&&m.y<=p&&dr(r,l,o,c,a,h,m.x,m.y)&&we(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function sp(i,t,e,n){let r=i.prev,o=i,a=i.next;if(we(r,o,a)>=0)return!1;let l=r.x,c=o.x,h=a.x,f=r.y,u=o.y,d=a.y,p=Math.min(l,c,h),m=Math.min(f,u,d),v=Math.max(l,c,h),_=Math.max(f,u,d),g=oc(p,m,t,e,n),b=oc(v,_,t,e,n),E=i.prevZ,A=i.nextZ;for(;E&&E.z>=g&&A&&A.z<=b;){if(E.x>=p&&E.x<=v&&E.y>=m&&E.y<=_&&E!==r&&E!==a&&dr(l,f,c,u,h,d,E.x,E.y)&&we(E.prev,E,E.next)>=0||(E=E.prevZ,A.x>=p&&A.x<=v&&A.y>=m&&A.y<=_&&A!==r&&A!==a&&dr(l,f,c,u,h,d,A.x,A.y)&&we(A.prev,A,A.next)>=0))return!1;A=A.nextZ}for(;E&&E.z>=g;){if(E.x>=p&&E.x<=v&&E.y>=m&&E.y<=_&&E!==r&&E!==a&&dr(l,f,c,u,h,d,E.x,E.y)&&we(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;A&&A.z<=b;){if(A.x>=p&&A.x<=v&&A.y>=m&&A.y<=_&&A!==r&&A!==a&&dr(l,f,c,u,h,d,A.x,A.y)&&we(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function rp(i,t){let e=i;do{let n=e.prev,r=e.next.next;!Vs(n,r)&&hd(n,e,e.next,r)&&Ur(n,r)&&Ur(r,n)&&(t.push(n.i,e.i,r.i),Fr(e),Fr(e.next),e=i=r),e=e.next}while(e!==i);return Qi(e)}function op(i,t,e,n,r,o){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&mp(a,l)){let c=ud(a,l);a=Qi(a,a.next),c=Qi(c,c.next),Nr(a,t,e,n,r,o,0),Nr(c,t,e,n,r,o,0);return}l=l.next}a=a.next}while(a!==i)}function ap(i,t,e,n){let r=[];for(let o=0,a=t.length;o<a;o++){let l=t[o]*n,c=o<a-1?t[o+1]*n:i.length,h=ld(i,l,c,n,!1);h===h.next&&(h.steiner=!0),r.push(pp(h))}r.sort(lp);for(let o=0;o<r.length;o++)e=cp(r[o],e);return e}function lp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function cp(i,t){let e=hp(i,t);if(!e)return t;let n=ud(e,i);return Qi(n,n.next),Qi(e,e.next)}function hp(i,t){let e=t,n=i.x,r=i.y,o=-1/0,a;if(Vs(i,e))return e;do{if(Vs(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let u=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>o&&(o=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let l=a,c=a.x,h=a.y,f=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&cd(r<h?n:o,r,c,h,r<h?o:n,r,e.x,e.y)){let u=Math.abs(r-e.y)/(n-e.x);Ur(e,i)&&(u<f||u===f&&(e.x>a.x||e.x===a.x&&up(a,e)))&&(a=e,f=u)}e=e.next}while(e!==l);return a}function up(i,t){return we(i.prev,i,t.prev)<0&&we(t.next,i,i.next)<0}function dp(i,t,e,n){let r=i;do r.z===0&&(r.z=oc(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,fp(r)}function fp(i){let t,e=1;do{let n=i,r;i=null;let o=null;for(t=0;n;){t++;let a=n,l=0;for(let h=0;h<e&&(l++,a=a.nextZ,!!a);h++);let c=e;for(;l>0||c>0&&a;)l!==0&&(c===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,l--):(r=a,a=a.nextZ,c--),o?o.nextZ=r:i=r,r.prevZ=o,o=r;n=a}o.nextZ=null,e*=2}while(t>1);return i}function oc(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function pp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function cd(i,t,e,n,r,o,a,l){return(r-a)*(t-l)>=(i-a)*(o-l)&&(i-a)*(n-l)>=(e-a)*(t-l)&&(e-a)*(o-l)>=(r-a)*(n-l)}function dr(i,t,e,n,r,o,a,l){return!(i===a&&t===l)&&cd(i,t,e,n,r,o,a,l)}function mp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!gp(i,t)&&(Ur(i,t)&&Ur(t,i)&&_p(i,t)&&(we(i.prev,i,t.prev)||we(i,t.prev,t))||Vs(i,t)&&we(i.prev,i,i.next)>0&&we(t.prev,t,t.next)>0)}function we(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Vs(i,t){return i.x===t.x&&i.y===t.y}function hd(i,t,e,n){let r=Uo(we(i,t,e)),o=Uo(we(i,t,n)),a=Uo(we(e,n,i)),l=Uo(we(e,n,t));return!!(r!==o&&a!==l||r===0&&No(i,e,t)||o===0&&No(i,n,t)||a===0&&No(e,i,n)||l===0&&No(e,t,n))}function No(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Uo(i){return i>0?1:i<0?-1:0}function gp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&hd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ur(i,t){return we(i.prev,i,i.next)<0?we(i,t,i.next)>=0&&we(i,i.prev,t)>=0:we(i,t,i.prev)<0||we(i,i.next,t)<0}function _p(i,t){let e=i,n=!1,r=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&r<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ud(i,t){let e=ac(i.i,i.x,i.y),n=ac(t.i,t.x,t.y),r=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function du(i,t,e,n){let r=ac(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Fr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ac(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xp(i,t,e,n){let r=0;for(let o=t,a=e-n;o<e;o+=n)r+=(i[a]-i[o])*(i[o+1]+i[a+1]),a=o;return r}function fu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function pu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function vp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let r=i[e];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t}function ls(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];if(mu(r))r.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(mu(r[0])){let o=[];for(let a=0,l=r.length;a<l;a++)o[a]=r[a].clone();t[e][n]=o}else t[e][n]=r.slice();else t[e][n]=r}}return t}function tn(i){let t={};for(let e=0;e<i.length;e++){let n=ls(i[e]);for(let r in n)t[r]=n[r]}return t}function mu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function yp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Vc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}function bs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Fo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function fd(i,t,e,n,r){let o=1-i;return o*o*o*t+3*o*o*i*e+3*o*i*i*n+i*i*i*r}function bp(i,t,e,n,r){let o=1-i;return 3*o*o*(e-t)+6*o*i*(n-e)+3*i*i*(r-n)}function Tp(i,t,e,n,r){let o=(i-t)/(r-t);for(let a=0;a<8;a++){let l=fd(o,t,e,n,r)-i;if(Math.abs(l)<1e-10)break;let c=bp(o,t,e,n,r);if(Math.abs(c)<1e-10)break;o=Math.max(0,Math.min(1,o-l/c))}return o}function gu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function _u(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function bu(i,t){return i.distance-t.distance}function dc(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){let o=i.children;for(let a=0,l=o.length;a<l;a++)dc(o[a],t,e,!0)}}function Xc(i,t,e,n){let r=Dp(n);switch(e){case Dc:return i*t;case Ea:return i*t/r.components*r.byteLength;case Ra:return i*t/r.components*r.byteLength;case Fi:return i*t*2/r.components*r.byteLength;case Ca:return i*t*2/r.components*r.byteLength;case Nc:return i*t*3/r.components*r.byteLength;case Bn:return i*t*4/r.components*r.byteLength;case Ia:return i*t*4/r.components*r.byteLength;case Xr:case qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yr:case Zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case La:case Na:return Math.max(i,16)*Math.max(t,8)/4;case Pa:case Da:return Math.max(i,8)*Math.max(t,8)/2;case Ua:case Fa:case Ba:case za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Oa:case Jr:case ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Va:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ha:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case qa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ya:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Za:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case $a:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ja:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case tl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case el:case nl:case il:return Math.ceil(i/4)*Math.ceil(t/4)*16;case sl:case rl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case $r:case ol:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Dp(i){switch(i){case dn:case Cc:return{byteLength:1,components:1};case Js:case Ic:case On:return{byteLength:2,components:1};case Aa:case wa:return{byteLength:2,components:4};case Fn:case Ta:case ln:return{byteLength:4,components:1};case Pc:case Lc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Tu,pc,Au,is,wu,Ys,Ni,an,bn,ss,Zs,Vr,mc,gc,Eu,rs,Ru,Cu,Iu,Pu,Lu,Du,Nu,Uu,_c,xc,Fu,Ou,Bu,zu,ku,Gu,Vu,Hu,Wu,Vo,Ho,Wo,Rs,Xo,qo,Yo,Zo,vc,Xu,qu,$n,yc,Mc,Sc,bc,Tc,Ac,wc,Ec,_i,Ui,Hr,Wr,Jo,Hn,$o,Ee,ba,Rc,sn,Yu,os,dn,Cc,Ic,Js,Ta,Fn,ln,On,Aa,wa,as,Pc,Lc,Dc,Nc,Bn,Xn,Kn,Ea,Ra,Fi,Ca,Ia,Xr,qr,Yr,Zr,Pa,La,Da,Na,Ua,Fa,Oa,Ba,za,Jr,ka,Ga,Va,Ha,Wa,Xa,qa,Ya,Za,Ja,$a,Ka,Qa,ja,tl,el,nl,il,sl,rl,$r,ol,mr,Ko,ko,ec,nc,ic,sc,Zu,al,Ju,xi,je,gr,_r,me,Go,$u,Ku,Qu,ju,Uc,td,ed,Fc,Oc,nd,Bc,wn,Cs,Tf,kh,Is,od,qn,Ke,El,Qo,At,Yn,O,Cl,Gh,Ht,Il,Vh,Hh,ie,ds,jo,If,Ps,Pf,Ll,rn,ve,ta,yn,vr,ea,ae,fs,Ln,Lf,Df,bi,co,_n,Wh,Xh,hi,Ls,Nf,qh,ps,ii,ho,rr,Uf,Ff,Yh,Zh,Jh,$h,Of,ms,Dl,Nl,Ul,on,li,Bf,Ds,ad,Dn,qi,qt,Qe,Ki,Nn,si,Ol,ri,gs,_s,Kh,Bl,zl,kl,Gl,Vl,Hl,yr,Zn,oi,Un,uo,xs,vs,ys,Ti,Ai,Yi,or,fo,po,Zi,zf,Fe,mo,kf,nn,Ns,Us,le,Gf,ar,Xl,ui,Vf,An,ql,Ms,xn,lr,Gn,go,_o,ke,Yl,Hf,Wf,vn,Xf,di,ai,Zl,xo,vo,Fs,Ei,Qh,Ji,yo,jh,Mo,So,bo,tu,eu,nu,To,Ao,wo,Jl,Eo,iu,Ro,un,Mr,Os,Ss,su,Io,ru,Yf,cr,hr,Sr,$i,Zf,Po,Ri,ou,na,Bs,ia,sa,au,ur,Lo,$l,lu,br,Tr,zs,fi,Ar,wr,Jn,Er,Mn,ks,ra,cu,hu,Kl,Ql,jl,Gs,Rr,oa,Cr,aa,Ir,Pr,Lr,rc,la,Dr,pi,lc,Es,Ci,Hs,Ii,ji,ts,Or,dd,Mp,Sp,En,ca,es,ha,ua,Pi,da,fa,pa,ma,Sn,Li,ga,_a,xa,Br,Di,va,ya,pd,Ma,Ws,ns,tc,xu,vu,zr,Oo,Bo,Vn,kr,wi,yu,Mu,hn,cc,Xs,mi,hc,gi,Ts,As,qs,Sa,Hc,Ap,Wc,wp,Ep,Rp,Cp,Ip,Pp,Lp,zo,uc,be,ev,Su,Gr,fc,qc=us(()=>{Tu=0,pc=1,Au=2,is=1,wu=2,Ys=3,Ni=0,an=1,bn=2,ss=0,Zs=1,Vr=2,mc=3,gc=4,Eu=5,rs=100,Ru=101,Cu=102,Iu=103,Pu=104,Lu=200,Du=201,Nu=202,Uu=203,_c=204,xc=205,Fu=206,Ou=207,Bu=208,zu=209,ku=210,Gu=211,Vu=212,Hu=213,Wu=214,Vo=0,Ho=1,Wo=2,Rs=3,Xo=4,qo=5,Yo=6,Zo=7,vc=0,Xu=1,qu=2,$n=0,yc=1,Mc=2,Sc=3,bc=4,Tc=5,Ac=6,wc=7,Ec=300,_i=301,Ui=302,Hr=303,Wr=304,Jo=1e3,Hn=1001,$o=1002,Ee=1003,ba=1004,Rc=1005,sn=1006,Yu=1007,os=1008,dn=1009,Cc=1010,Ic=1011,Js=1012,Ta=1013,Fn=1014,ln=1015,On=1016,Aa=1017,wa=1018,as=1020,Pc=35902,Lc=35899,Dc=1021,Nc=1022,Bn=1023,Xn=1026,Kn=1027,Ea=1028,Ra=1029,Fi=1030,Ca=1031,Ia=1033,Xr=33776,qr=33777,Yr=33778,Zr=33779,Pa=35840,La=35841,Da=35842,Na=35843,Ua=36196,Fa=37492,Oa=37496,Ba=37488,za=37489,Jr=37490,ka=37491,Ga=37808,Va=37809,Ha=37810,Wa=37811,Xa=37812,qa=37813,Ya=37814,Za=37815,Ja=37816,$a=37817,Ka=37818,Qa=37819,ja=37820,tl=37821,el=36492,nl=36494,il=36495,sl=36283,rl=36284,$r=36285,ol=36286,mr=2300,Ko=2301,ko=2302,ec=2303,nc=2400,ic=2401,sc=2402,Zu=3200,al=0,Ju=1,xi="",je="srgb",gr="srgb-linear",_r="linear",me="srgb",Go=7680,$u=519,Ku=512,Qu=513,ju=514,Uc=515,td=516,ed=517,Fc=518,Oc=519,nd=35044,Bc="300 es",wn=2e3,Cs=2001;Tf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Tf.Float16Array=Float16Array);kh={},Is=null;od={[Vo]:Vo,[Wo]:Yo,[Xo]:Xo,[Rs]:qo,[Ho]:Ho,[Yo]:Wo,[Zo]:Zo,[qo]:Rs},qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let o=r.indexOf(e);o!==-1&&r.splice(o,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let o=0,a=r.length;o<a;o++)r[o].call(this,t);t.target=null}}},Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],El=Math.PI/180,Qo=180/Math.PI;At=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),o=this.x-t.x,a=this.y-t.y;return this.x=o*n-a*r+t.x,this.y=o*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yn=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,o,a,l){let c=n[r+0],h=n[r+1],f=n[r+2],u=n[r+3],d=o[a+0],p=o[a+1],m=o[a+2],v=o[a+3];if(u!==v||c!==d||h!==p||f!==m){let _=c*d+h*p+f*m+u*v;_<0&&(d=-d,p=-p,m=-m,v=-v,_=-_);let g=1-l;if(_<.9995){let b=Math.acos(_),E=Math.sin(b);g=Math.sin(g*b)/E,l=Math.sin(l*b)/E,c=c*g+d*l,h=h*g+p*l,f=f*g+m*l,u=u*g+v*l}else{c=c*g+d*l,h=h*g+p*l,f=f*g+m*l,u=u*g+v*l;let b=1/Math.sqrt(c*c+h*h+f*f+u*u);c*=b,h*=b,f*=b,u*=b}}t[e]=c,t[e+1]=h,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,r,o,a){let l=n[r],c=n[r+1],h=n[r+2],f=n[r+3],u=o[a],d=o[a+1],p=o[a+2],m=o[a+3];return t[e]=l*m+f*u+c*p-h*d,t[e+1]=c*m+f*d+h*u-l*p,t[e+2]=h*m+f*p+l*d-c*u,t[e+3]=f*m-l*u-c*d-h*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,o=t._z,a=t._order,l=Math.cos,c=Math.sin,h=l(n/2),f=l(r/2),u=l(o/2),d=c(n/2),p=c(r/2),m=c(o/2);switch(a){case"XYZ":this._x=d*f*u+h*p*m,this._y=h*p*u-d*f*m,this._z=h*f*m+d*p*u,this._w=h*f*u-d*p*m;break;case"YXZ":this._x=d*f*u+h*p*m,this._y=h*p*u-d*f*m,this._z=h*f*m-d*p*u,this._w=h*f*u+d*p*m;break;case"ZXY":this._x=d*f*u-h*p*m,this._y=h*p*u+d*f*m,this._z=h*f*m+d*p*u,this._w=h*f*u-d*p*m;break;case"ZYX":this._x=d*f*u-h*p*m,this._y=h*p*u+d*f*m,this._z=h*f*m-d*p*u,this._w=h*f*u+d*p*m;break;case"YZX":this._x=d*f*u+h*p*m,this._y=h*p*u+d*f*m,this._z=h*f*m-d*p*u,this._w=h*f*u-d*p*m;break;case"XZY":this._x=d*f*u-h*p*m,this._y=h*p*u-d*f*m,this._z=h*f*m+d*p*u,this._w=h*f*u+d*p*m;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],o=e[8],a=e[1],l=e[5],c=e[9],h=e[2],f=e[6],u=e[10],d=n+l+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(f-c)*p,this._y=(o-h)*p,this._z=(a-r)*p}else if(n>l&&n>u){let p=2*Math.sqrt(1+n-l-u);this._w=(f-c)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(o+h)/p}else if(l>u){let p=2*Math.sqrt(1+l-n-u);this._w=(o-h)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(c+f)/p}else{let p=2*Math.sqrt(1+u-n-l);this._w=(a-r)/p,this._x=(o+h)/p,this._y=(c+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,o=t._z,a=t._w,l=e._x,c=e._y,h=e._z,f=e._w;return this._x=n*f+a*l+r*h-o*c,this._y=r*f+a*c+o*l-n*h,this._z=o*f+a*h+n*c-r*l,this._w=a*f-n*l-r*c-o*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,o=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,r=-r,o=-o,a=-a,l=-l);let c=1-e;if(l<.9995){let h=Math.acos(l),f=Math.sin(h);c=Math.sin(c*h)/f,e=Math.sin(e*h)/f,this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+o*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+o*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*r,this.y=o[1]*e+o[4]*n+o[7]*r,this.z=o[2]*e+o[5]*n+o[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,o=t.elements,a=1/(o[3]*e+o[7]*n+o[11]*r+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*r+o[12])*a,this.y=(o[1]*e+o[5]*n+o[9]*r+o[13])*a,this.z=(o[2]*e+o[6]*n+o[10]*r+o[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,o=t.x,a=t.y,l=t.z,c=t.w,h=2*(a*r-l*n),f=2*(l*e-o*r),u=2*(o*n-a*e);return this.x=e+c*h+a*u-l*f,this.y=n+c*f+l*h-o*u,this.z=r+c*u+o*f-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r,this.y=o[1]*e+o[5]*n+o[9]*r,this.z=o[2]*e+o[6]*n+o[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,o=t.z,a=e.x,l=e.y,c=e.z;return this.x=r*c-o*l,this.y=o*a-n*c,this.z=n*l-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Cl.copy(this).projectOnVector(t),this.sub(Cl)}reflect(t){return this.sub(Cl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cl=new O,Gh=new Yn,Ht=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,r,o,a,l,c,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,o,a,l,c,h)}set(t,e,n,r,o,a,l,c,h){let f=this.elements;return f[0]=t,f[1]=r,f[2]=l,f[3]=e,f[4]=o,f[5]=c,f[6]=n,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,o=this.elements,a=n[0],l=n[3],c=n[6],h=n[1],f=n[4],u=n[7],d=n[2],p=n[5],m=n[8],v=r[0],_=r[3],g=r[6],b=r[1],E=r[4],A=r[7],P=r[2],T=r[5],x=r[8];return o[0]=a*v+l*b+c*P,o[3]=a*_+l*E+c*T,o[6]=a*g+l*A+c*x,o[1]=h*v+f*b+u*P,o[4]=h*_+f*E+u*T,o[7]=h*g+f*A+u*x,o[2]=d*v+p*b+m*P,o[5]=d*_+p*E+m*T,o[8]=d*g+p*A+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],o=t[3],a=t[4],l=t[5],c=t[6],h=t[7],f=t[8];return e*a*f-e*l*h-n*o*f+n*l*c+r*o*h-r*a*c}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],o=t[3],a=t[4],l=t[5],c=t[6],h=t[7],f=t[8],u=f*a-l*h,d=l*c-f*o,p=h*o-a*c,m=e*u+n*d+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=u*v,t[1]=(r*h-f*n)*v,t[2]=(l*n-r*a)*v,t[3]=d*v,t[4]=(f*e-r*c)*v,t[5]=(r*o-l*e)*v,t[6]=p*v,t[7]=(n*c-h*e)*v,t[8]=(a*e-n*o)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,o,a,l){let c=Math.cos(o),h=Math.sin(o);return this.set(n*c,n*h,-n*(c*a+h*l)+a+t,-r*h,r*c,-r*(-h*a+c*l)+l+e,0,0,1),this}scale(t,e){return Wn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Il.makeScale(t,e)),this}rotate(t){return Wn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Il.makeRotation(-t)),this}translate(t,e){return Wn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Il.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Il=new Ht,Vh=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hh=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ie=Cf();jo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ds===void 0&&(ds=xr("canvas")),ds.width=t.width,ds.height=t.height;let r=ds.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=ds}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),o=r.data;for(let a=0;a<o.length;a++)o[a]=ci(o[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ci(e[n]/255)*255):e[n]=ci(e[n]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},If=0,Ps=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=$s(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let a=0,l=r.length;a<l;a++)r[a].isDataTexture?o.push(Pl(r[a].image)):o.push(Pl(r[a]))}else o=Pl(r);n.url=o}return e||(t.images[this.uuid]=n),n}};Pf=0,Ll=new O,rn=class i extends qn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Hn,r=Hn,o=sn,a=os,l=Bn,c=dn,h=i.DEFAULT_ANISOTROPY,f=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=$s(),this.name="",this.source=new Ps(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=o,this.minFilter=a,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=c,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ll).x}get height(){return this.source.getSize(Ll).y}get depth(){return this.source.getSize(Ll).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ec)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Jo:t.x=t.x-Math.floor(t.x);break;case Hn:t.x=t.x<0?0:1;break;case $o:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Jo:t.y=t.y-Math.floor(t.y);break;case Hn:t.y=t.y<0?0:1;break;case $o:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Ec;rn.DEFAULT_ANISOTROPY=1;ve=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,o=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*o,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*o,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*o,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=te(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,r,o,c=t.elements,h=c[0],f=c[4],u=c[8],d=c[1],p=c[5],m=c[9],v=c[2],_=c[6],g=c[10];if(Math.abs(f-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-_)<.01){if(Math.abs(f+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+_)<.1&&Math.abs(h+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(h+1)/2,A=(p+1)/2,P=(g+1)/2,T=(f+d)/4,x=(u+v)/4,y=(m+_)/4;return E>A&&E>P?E<.01?(n=0,r=.707106781,o=.707106781):(n=Math.sqrt(E),r=T/n,o=x/n):A>P?A<.01?(n=.707106781,r=0,o=.707106781):(r=Math.sqrt(A),n=T/r,o=y/r):P<.01?(n=.707106781,r=.707106781,o=0):(o=Math.sqrt(P),n=x/o,r=y/o),this.set(n,r,o,e),this}let b=Math.sqrt((_-m)*(_-m)+(u-v)*(u-v)+(d-f)*(d-f));return Math.abs(b)<.001&&(b=1),this.x=(_-m)/b,this.y=(u-v)/b,this.z=(d-f)/b,this.w=Math.acos((h+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ta=class extends qn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e),this.textures=[];let r=n.count;for(let o=0;o<r;o++)this.textures[o]=new rn({width:t,height:e,depth:n.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let o=0,a=this.textures.length;o<a;o++){let l=this.textures[o],c=l.images?l.images[0]:l.image;c.width=t,c.height=e,c.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=t,r.image.height=e,r.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Ps(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends ta{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},vr=class extends rn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},ea=class extends rn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},ae=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,r,o,a,l,c,h,f,u,d,p,m,v,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,o,a,l,c,h,f,u,d,p,m,v,_)}set(t,e,n,r,o,a,l,c,h,f,u,d,p,m,v,_){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=r,g[1]=o,g[5]=a,g[9]=l,g[13]=c,g[2]=h,g[6]=f,g[10]=u,g[14]=d,g[3]=p,g[7]=m,g[11]=v,g[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,r=1/fs.setFromMatrixColumn(t,0).length(),o=1/fs.setFromMatrixColumn(t,1).length(),a=1/fs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,o=t.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(r),h=Math.sin(r),f=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){let d=a*f,p=a*u,m=l*f,v=l*u;e[0]=c*f,e[4]=-c*u,e[8]=h,e[1]=p+m*h,e[5]=d-v*h,e[9]=-l*c,e[2]=v-d*h,e[6]=m+p*h,e[10]=a*c}else if(t.order==="YXZ"){let d=c*f,p=c*u,m=h*f,v=h*u;e[0]=d+v*l,e[4]=m*l-p,e[8]=a*h,e[1]=a*u,e[5]=a*f,e[9]=-l,e[2]=p*l-m,e[6]=v+d*l,e[10]=a*c}else if(t.order==="ZXY"){let d=c*f,p=c*u,m=h*f,v=h*u;e[0]=d-v*l,e[4]=-a*u,e[8]=m+p*l,e[1]=p+m*l,e[5]=a*f,e[9]=v-d*l,e[2]=-a*h,e[6]=l,e[10]=a*c}else if(t.order==="ZYX"){let d=a*f,p=a*u,m=l*f,v=l*u;e[0]=c*f,e[4]=m*h-p,e[8]=d*h+v,e[1]=c*u,e[5]=v*h+d,e[9]=p*h-m,e[2]=-h,e[6]=l*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,p=a*h,m=l*c,v=l*h;e[0]=c*f,e[4]=v-d*u,e[8]=m*u+p,e[1]=u,e[5]=a*f,e[9]=-l*f,e[2]=-h*f,e[6]=p*u+m,e[10]=d-v*u}else if(t.order==="XZY"){let d=a*c,p=a*h,m=l*c,v=l*h;e[0]=c*f,e[4]=-u,e[8]=h*f,e[1]=d*u+v,e[5]=a*f,e[9]=p*u-m,e[2]=m*u-p,e[6]=l*f,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Lf,t,Df)}lookAt(t,e,n){let r=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),bi.crossVectors(n,_n),bi.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),bi.crossVectors(n,_n)),bi.normalize(),co.crossVectors(_n,bi),r[0]=bi.x,r[4]=co.x,r[8]=_n.x,r[1]=bi.y,r[5]=co.y,r[9]=_n.y,r[2]=bi.z,r[6]=co.z,r[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,o=this.elements,a=n[0],l=n[4],c=n[8],h=n[12],f=n[1],u=n[5],d=n[9],p=n[13],m=n[2],v=n[6],_=n[10],g=n[14],b=n[3],E=n[7],A=n[11],P=n[15],T=r[0],x=r[4],y=r[8],C=r[12],w=r[1],I=r[5],D=r[9],L=r[13],U=r[2],z=r[6],X=r[10],k=r[14],K=r[3],q=r[7],nt=r[11],ft=r[15];return o[0]=a*T+l*w+c*U+h*K,o[4]=a*x+l*I+c*z+h*q,o[8]=a*y+l*D+c*X+h*nt,o[12]=a*C+l*L+c*k+h*ft,o[1]=f*T+u*w+d*U+p*K,o[5]=f*x+u*I+d*z+p*q,o[9]=f*y+u*D+d*X+p*nt,o[13]=f*C+u*L+d*k+p*ft,o[2]=m*T+v*w+_*U+g*K,o[6]=m*x+v*I+_*z+g*q,o[10]=m*y+v*D+_*X+g*nt,o[14]=m*C+v*L+_*k+g*ft,o[3]=b*T+E*w+A*U+P*K,o[7]=b*x+E*I+A*z+P*q,o[11]=b*y+E*D+A*X+P*nt,o[15]=b*C+E*L+A*k+P*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],o=t[12],a=t[1],l=t[5],c=t[9],h=t[13],f=t[2],u=t[6],d=t[10],p=t[14],m=t[3],v=t[7],_=t[11],g=t[15],b=c*p-h*d,E=l*p-h*u,A=l*d-c*u,P=a*p-h*f,T=a*d-c*f,x=a*u-l*f;return e*(v*b-_*E+g*A)-n*(m*b-_*P+g*T)+r*(m*E-v*P+g*x)-o*(m*A-v*T+_*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10];return e*(a*f-l*h)-n*(o*f-l*c)+r*(o*h-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],o=t[3],a=t[4],l=t[5],c=t[6],h=t[7],f=t[8],u=t[9],d=t[10],p=t[11],m=t[12],v=t[13],_=t[14],g=t[15],b=e*l-n*a,E=e*c-r*a,A=e*h-o*a,P=n*c-r*l,T=n*h-o*l,x=r*h-o*c,y=f*v-u*m,C=f*_-d*m,w=f*g-p*m,I=u*_-d*v,D=u*g-p*v,L=d*g-p*_,U=b*L-E*D+A*I+P*w-T*C+x*y;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/U;return t[0]=(l*L-c*D+h*I)*z,t[1]=(r*D-n*L-o*I)*z,t[2]=(v*x-_*T+g*P)*z,t[3]=(d*T-u*x-p*P)*z,t[4]=(c*w-a*L-h*C)*z,t[5]=(e*L-r*w+o*C)*z,t[6]=(_*A-m*x-g*E)*z,t[7]=(f*x-d*A+p*E)*z,t[8]=(a*D-l*w+h*y)*z,t[9]=(n*w-e*D-o*y)*z,t[10]=(m*T-v*A+g*b)*z,t[11]=(u*A-f*T-p*b)*z,t[12]=(l*C-a*I-c*y)*z,t[13]=(e*I-n*C+r*y)*z,t[14]=(v*E-m*P-_*b)*z,t[15]=(f*P-u*E+d*b)*z,this}scale(t){let e=this.elements,n=t.x,r=t.y,o=t.z;return e[0]*=n,e[4]*=r,e[8]*=o,e[1]*=n,e[5]*=r,e[9]*=o,e[2]*=n,e[6]*=r,e[10]*=o,e[3]*=n,e[7]*=r,e[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),o=1-n,a=t.x,l=t.y,c=t.z,h=o*a,f=o*l;return this.set(h*a+n,h*l-r*c,h*c+r*l,0,h*l+r*c,f*l+n,f*c-r*a,0,h*c-r*l,f*c+r*a,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,o,a){return this.set(1,n,o,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,o=e._x,a=e._y,l=e._z,c=e._w,h=o+o,f=a+a,u=l+l,d=o*h,p=o*f,m=o*u,v=a*f,_=a*u,g=l*u,b=c*h,E=c*f,A=c*u,P=n.x,T=n.y,x=n.z;return r[0]=(1-(v+g))*P,r[1]=(p+A)*P,r[2]=(m-E)*P,r[3]=0,r[4]=(p-A)*T,r[5]=(1-(d+g))*T,r[6]=(_+b)*T,r[7]=0,r[8]=(m+E)*x,r[9]=(_-b)*x,r[10]=(1-(d+v))*x,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let o=this.determinantAffine();if(o===0)return n.set(1,1,1),e.identity(),this;let a=fs.set(r[0],r[1],r[2]).length(),l=fs.set(r[4],r[5],r[6]).length(),c=fs.set(r[8],r[9],r[10]).length();o<0&&(a=-a),Ln.copy(this);let h=1/a,f=1/l,u=1/c;return Ln.elements[0]*=h,Ln.elements[1]*=h,Ln.elements[2]*=h,Ln.elements[4]*=f,Ln.elements[5]*=f,Ln.elements[6]*=f,Ln.elements[8]*=u,Ln.elements[9]*=u,Ln.elements[10]*=u,e.setFromRotationMatrix(Ln),n.x=a,n.y=l,n.z=c,this}makePerspective(t,e,n,r,o,a,l=wn,c=!1){let h=this.elements,f=2*o/(e-t),u=2*o/(n-r),d=(e+t)/(e-t),p=(n+r)/(n-r),m,v;if(c)m=o/(a-o),v=a*o/(a-o);else if(l===wn)m=-(a+o)/(a-o),v=-2*a*o/(a-o);else if(l===Cs)m=-a/(a-o),v=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=f,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=m,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,r,o,a,l=wn,c=!1){let h=this.elements,f=2/(e-t),u=2/(n-r),d=-(e+t)/(e-t),p=-(n+r)/(n-r),m,v;if(c)m=1/(a-o),v=a/(a-o);else if(l===wn)m=-2/(a-o),v=-(a+o)/(a-o);else if(l===Cs)m=-1/(a-o),v=-o/(a-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=f,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=m,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},fs=new O,Ln=new ae,Lf=new O(0,0,0),Df=new O(1,1,1),bi=new O,co=new O,_n=new O,Wh=new ae,Xh=new Yn,hi=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,o=r[0],a=r[4],l=r[8],c=r[1],h=r[5],f=r[9],u=r[2],d=r[6],p=r[10];switch(e){case"XYZ":this._y=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-te(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(te(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(te(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(l,o)):(this._x=Math.atan2(-f,p),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Wh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xh.setFromEuler(this),this.setFromQuaternion(Xh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hi.DEFAULT_ORDER="XYZ";Ls=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Nf=0,qh=new O,ps=new Yn,ii=new ae,ho=new O,rr=new O,Uf=new O,Ff=new Yn,Yh=new O(1,0,0),Zh=new O(0,1,0),Jh=new O(0,0,1),$h={type:"added"},Of={type:"removed"},ms={type:"childadded",child:null},Dl={type:"childremoved",child:null},Nl=!0,Ul=!0,on=class i extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=$s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new hi,n=new Yn,r=new O(1,1,1);function o(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ae},normalMatrix:{value:new Ht}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=Nl,this.matrixWorldAutoUpdate=Ul,this.matrixWorldNeedsUpdate=!1,this.layers=new Ls,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.multiply(ps),this}rotateOnWorldAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.premultiply(ps),this}rotateX(t){return this.rotateOnAxis(Yh,t)}rotateY(t){return this.rotateOnAxis(Zh,t)}rotateZ(t){return this.rotateOnAxis(Jh,t)}translateOnAxis(t,e){return qh.copy(t).applyQuaternion(this.quaternion),this.position.add(qh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yh,t)}translateY(t){return this.translateOnAxis(Zh,t)}translateZ(t){return this.translateOnAxis(Jh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ho.copy(t):ho.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(rr,ho,this.up):ii.lookAt(ho,rr,this.up),this.quaternion.setFromRotationMatrix(ii),r&&(ii.extractRotation(r.matrixWorld),ps.setFromRotationMatrix(ii),this.quaternion.premultiply(ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ot("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($h),ms.child=t,this.dispatchEvent(ms),ms.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Of),Dl.child=t,this.dispatchEvent(Dl),Dl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($h),ms.child=t,this.dispatchEvent(ms),ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,t,Uf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,Ff,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*n-o[8]*r,o[13]+=n-o[1]*e-o[5]*n-o[9]*r,o[14]+=r-o[2]*e-o[6]*n-o[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let o=this.children;for(let a=0,l=o.length;a<l;a++)o[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let h=0,f=c.length;h<f;h++){let u=c[h];o(t.shapes,u)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,h=this.material.length;c<h;c++)l.push(o(t.materials,this.material[c]));r.material=l}else r.material=o(t.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];r.animations.push(o(t.animations,c))}}if(e){let l=a(t.geometries),c=a(t.materials),h=a(t.textures),f=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),m=a(t.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=r,n;function a(l){let c=[];for(let h in l){let f=l[h];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ul}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ul=t}};on.DEFAULT_UP=new O(0,1,0);li=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bf={type:"move"},Ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,o=null,a=null,l=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let v of t.hand.values()){let _=e.getJointPose(v,n),g=this._getHandJoint(h,v);_!==null&&(g.matrix.fromArray(_.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=_.radius),g.visible=_!==null}let f=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=f.position.distanceTo(u.position),p=.02,m=.005;h.inputState.pinching&&d>p+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=p-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&o!==null&&(r=o),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Bf)))}return l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new li;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},qi={h:0,s:0,l:0};qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=ie.workingColorSpace){if(t=wf(t,1),e=te(e,0,1),n=te(n,0,1),e===0)this.r=this.g=this.b=n;else{let o=n<=.5?n*(1+e):n+e-n*e,a=2*n-o;this.r=Fl(a,o,t+1/3),this.g=Fl(a,o,t),this.b=Fl(a,o,t-1/3)}return ie.colorSpaceToWorking(this,r),this}setStyle(t,e=je){function n(o){o!==void 0&&parseFloat(o)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,a=r[1],l=r[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,e);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=r[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(o,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let n=ad[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ci(t.r),this.g=ci(t.g),this.b=ci(t.b),this}copyLinearToSRGB(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return ie.workingToColorSpace(Qe.copy(this),t),Math.round(te(Qe.r*255,0,255))*65536+Math.round(te(Qe.g*255,0,255))*256+Math.round(te(Qe.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(Qe.copy(this),e);let n=Qe.r,r=Qe.g,o=Qe.b,a=Math.max(n,r,o),l=Math.min(n,r,o),c,h,f=(l+a)/2;if(l===a)c=0,h=0;else{let u=a-l;switch(h=f<=.5?u/(a+l):u/(2-a-l),a){case n:c=(r-o)/u+(r<o?6:0);break;case r:c=(o-n)/u+2;break;case o:c=(n-r)/u+4;break}c/=6}return t.h=c,t.s=h,t.l=f,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=je){ie.workingToColorSpace(Qe.copy(this),t);let e=Qe.r,n=Qe.g,r=Qe.b;return t!==je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Dn),this.setHSL(Dn.h+t,Dn.s+e,Dn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Dn),t.getHSL(qi),Dn.s===0&&(Dn.h=qi.h),qi.s===0&&(qi.h=Dn.h);let n=Rl(Dn.h,qi.h,e),r=Rl(Dn.s,qi.s,e),o=Rl(Dn.l,qi.l,e);return this.setHSL(n,r,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*r,this.g=o[1]*e+o[4]*n+o[7]*r,this.b=o[2]*e+o[5]*n+o[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new qt;qt.NAMES=ad;Ki=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Nn=new O,si=new O,Ol=new O,ri=new O,gs=new O,_s=new O,Kh=new O,Bl=new O,zl=new O,kl=new O,Gl=new ve,Vl=new ve,Hl=new ve,yr=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Nn.subVectors(t,e),r.cross(Nn);let o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(t,e,n,r,o){Nn.subVectors(r,e),si.subVectors(n,e),Ol.subVectors(t,e);let a=Nn.dot(Nn),l=Nn.dot(si),c=Nn.dot(Ol),h=si.dot(si),f=si.dot(Ol),u=a*h-l*l;if(u===0)return o.set(0,0,0),null;let d=1/u,p=(h*c-l*f)*d,m=(a*f-l*c)*d;return o.set(1-p-m,m,p)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(t,e,n,r,o,a,l,c){return this.getBarycoord(t,e,n,r,ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,ri.x),c.addScaledVector(a,ri.y),c.addScaledVector(l,ri.z),c)}static getInterpolatedAttribute(t,e,n,r,o,a){return Gl.setScalar(0),Vl.setScalar(0),Hl.setScalar(0),Gl.fromBufferAttribute(t,e),Vl.fromBufferAttribute(t,n),Hl.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Gl,o.x),a.addScaledVector(Vl,o.y),a.addScaledVector(Hl,o.z),a}static isFrontFacing(t,e,n,r){return Nn.subVectors(n,e),si.subVectors(t,e),Nn.cross(si).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Nn.cross(si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,o){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,o)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,o=this.c,a,l;gs.subVectors(r,n),_s.subVectors(o,n),Bl.subVectors(t,n);let c=gs.dot(Bl),h=_s.dot(Bl);if(c<=0&&h<=0)return e.copy(n);zl.subVectors(t,r);let f=gs.dot(zl),u=_s.dot(zl);if(f>=0&&u<=f)return e.copy(r);let d=c*u-f*h;if(d<=0&&c>=0&&f<=0&&c-f>0)return a=c/(c-f),e.copy(n).addScaledVector(gs,a);kl.subVectors(t,o);let p=gs.dot(kl),m=_s.dot(kl);if(m>=0&&p<=m)return e.copy(o);let v=p*h-c*m;if(v<=0&&h>=0&&m<=0)return l=h/(h-m),e.copy(n).addScaledVector(_s,l);let _=f*m-p*u;if(_<=0&&u-f>=0&&p-m>=0)return Kh.subVectors(o,r),l=(u-f)/(u-f+(p-m)),e.copy(r).addScaledVector(Kh,l);let g=1/(_+v+d);return a=v*g,l=d*g,e.copy(n).addScaledVector(gs,a).addScaledVector(_s,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=o.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Un):Un.fromBufferAttribute(o,a),Un.applyMatrix4(t.matrixWorld),this.expandByPoint(Un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),uo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),uo.copy(n.boundingBox)),uo.applyMatrix4(t.matrixWorld),this.union(uo)}let r=t.children;for(let o=0,a=r.length;o<a;o++)this.expandByObject(r[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Un),Un.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(or),fo.subVectors(this.max,or),xs.subVectors(t.a,or),vs.subVectors(t.b,or),ys.subVectors(t.c,or),!Wl(zf,xs,vs,ys,fo)))return!1;Ti.subVectors(vs,xs),Ai.subVectors(ys,vs),Yi.subVectors(xs,ys);let e=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-Yi.z,Yi.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,Yi.z,0,-Yi.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-Yi.y,Yi.x,0];return Wl(e,xs,vs,ys,fo)?(po.crossVectors(Ti,Ai),e=[po.x,po.y,po.z],Wl(e,xs,vs,ys,fo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},oi=[new O,new O,new O,new O,new O,new O,new O,new O],Un=new O,uo=new Zn,xs=new O,vs=new O,ys=new O,Ti=new O,Ai=new O,Yi=new O,or=new O,fo=new O,po=new O,Zi=new O,zf=[1,0,0,0,1,0,0,0,1];Fe=new O,mo=new At,kf=0,nn=class extends qn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=nd,this.updateRanges=[],this.gpuType=ln,this.version=0,this._normalizationScale=t!==void 0?kc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)mo.fromBufferAttribute(this,e),mo.applyMatrix3(t),this.setXY(e,mo.x,mo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,o){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),o=this._normalize(o)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ef(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rf(t,this.array)}},Ns=class extends nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Us=class extends nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}},le=class extends nn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Gf=new Zn,ar=new O,Xl=new O,ui=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Gf.setFromPoints(t).getCenter(n);let r=0;for(let o=0,a=t.length;o<a;o++)r=Math.max(r,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ar.subVectors(t,this.center);let e=ar.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(ar,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ar.copy(t.center).add(Xl)),this.expandByPoint(ar.copy(t.center).sub(Xl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Vf=0,An=new ae,ql=new on,Ms=new O,xn=new Zn,lr=new Zn,Gn=new O,go=new O,_o=new O,ke=class i extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=$s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bf(t)?Us:Ns)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let o=new Ht().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,n){return An.makeTranslation(t,e,n),this.applyMatrix4(An),this}scale(t,e,n){return An.makeScale(t,e,n),this.applyMatrix4(An),this}lookAt(t){return ql.lookAt(t),ql.updateMatrix(),this.applyMatrix4(ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,o=t.length;r<o;r++){let a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new le(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let o=t[r];e.setXYZ(r,o.x,o.y,o.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let o=e[n];xn.setFromBufferAttribute(o),this.morphTargetsRelative?(go.addVectors(this.boundingBox.min,xn.min),_o.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(go),this.boundingBox.expandByPoint(_o)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let o=0,a=e.length;o<a;o++){let l=e[o];lr.setFromBufferAttribute(l),this.morphTargetsRelative?(go.addVectors(xn.min,lr.min),_o.addVectors(xn.max,lr.max),xn.expandByPoint(go),xn.expandByPoint(_o)):(xn.expandByPoint(lr.min),xn.expandByPoint(lr.max))}xn.getCenter(n);let r=0;for(let o=0,a=t.count;o<a;o++)Gn.fromBufferAttribute(t,o),r=Math.max(r,n.distanceToSquared(Gn));if(e)for(let o=0,a=e.length;o<a;o++){let l=e[o],c=this.morphTargetsRelative;for(let h=0,f=l.count;h<f;h++)Gn.fromBufferAttribute(l,h),c&&(Ms.fromBufferAttribute(t,h),Gn.add(Ms)),r=Math.max(r,n.distanceToSquared(Gn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,o=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new nn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],c=[],h=new Uint8Array(n.count);for(let C=0;C<n.count;C++)l[C]=new O,c[C]=new O;let f=new O,u=new O,d=new O,p=new At,m=new At,v=new At,_=new O,g=new O;function b(C,w,I){h[C]=h[w]=h[I]=1,f.fromBufferAttribute(n,C),u.fromBufferAttribute(n,w),d.fromBufferAttribute(n,I),p.fromBufferAttribute(o,C),m.fromBufferAttribute(o,w),v.fromBufferAttribute(o,I),u.sub(f),d.sub(f),m.sub(p),v.sub(p);let D=1/(m.x*v.y-v.x*m.y);isFinite(D)&&(_.copy(u).multiplyScalar(v.y).addScaledVector(d,-m.y).multiplyScalar(D),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(D),l[C].add(_),l[w].add(_),l[I].add(_),c[C].add(g),c[w].add(g),c[I].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let C=0,w=E.length;C<w;++C){let I=E[C],D=I.start,L=I.count;for(let U=D,z=Math.min(t.count,D+L);U<z;U+=3)b(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let A=new O,P=new O,T=new O,x=new O;function y(C){T.fromBufferAttribute(r,C),x.copy(T);let w=l[C];A.copy(w),A.sub(T.multiplyScalar(T.dot(w))).normalize(),A.lengthSq()===0&&(Math.abs(x.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(x,A).normalize()),P.crossVectors(x,w);let D=P.dot(c[C])<0?-1:1;a.setXYZW(C,A.x,A.y,A.z,D)}for(let C=0,w=n.count;C<w;++C)h[C]&&y(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let r=new O,o=new O,a=new O,l=new O,c=new O,h=new O,f=new O,u=new O;if(t)for(let d=0,p=t.count;d<p;d+=3){let m=t.getX(d+0),v=t.getX(d+1),_=t.getX(d+2);r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,v),a.fromBufferAttribute(e,_),f.subVectors(a,o),u.subVectors(r,o),f.cross(u),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),h.fromBufferAttribute(n,_),l.add(f),c.add(f),h.add(f),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(_,h.x,h.y,h.z)}else for(let d=0,p=e.count;d<p;d+=3)r.fromBufferAttribute(e,d+0),o.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),f.subVectors(a,o),u.subVectors(r,o),f.cross(u),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Gn.fromBufferAttribute(t,e),Gn.normalize(),t.setXYZ(e,Gn.x,Gn.y,Gn.z)}toNonIndexed(){function t(l,c){let h=l.array,f=l.itemSize,u=l.normalized,d=new h.constructor(c.length*f),p=0,m=0;for(let v=0,_=c.length;v<_;v++){l.isInterleavedBufferAttribute?p=c[v]*l.data.stride+l.offset:p=c[v]*f;for(let g=0;g<f;g++)d[m++]=h[p++]}return new nn(d,f,u)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let l in r){let c=r[l],h=t(c,n);e.setAttribute(l,h)}let o=this.morphAttributes;for(let l in o){let c=[],h=o[l];for(let f=0,u=h.length;f<u;f++){let d=h[f],p=t(d,n);c.push(p)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let h=a[l];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let r={},o=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],f=[];for(let u=0,d=h.length;u<d;u++){let p=h[u];f.push(p.toJSON(t.data))}f.length>0&&(r[c]=f,o=!0)}o&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let h in r){let f=r[h];this.setAttribute(h,f.clone(e))}let o=t.morphAttributes;for(let h in o){let f=[],u=o[h];for(let d=0,p=u.length;d<p;d++)f.push(u[d].clone(e));this.morphAttributes[h]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,f=a.length;h<f;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yl=new O,Hf=new O,Wf=new Ht,vn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=Yl.subVectors(n,e).cross(Hf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let r=t.delta(Yl),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/o;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(r,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Wf.getNormalMatrix(t),r=this.coplanarPoint(Yl).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Xf=0,di=class extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=$s(),this.name="",this.type="Material",this.blending=Zs,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_c,this.blendDst=xc,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$u,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Go,this.stencilZFail=Go,this.stencilZPass=Go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(o){let a=[];for(let l in o){let c=o[l];delete c.metadata,a.push(c)}return a}if(e){let o=r(t.textures),a=r(t.images);o.length>0&&(n.textures=o),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new vn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new At().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new At().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let o=0;o!==r;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ai=new O,Zl=new O,xo=new O,vo=new O,Fs=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ai.copy(this.origin).addScaledVector(this.direction,e),ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Zl.copy(t).add(e).multiplyScalar(.5),xo.copy(e).sub(t).normalize(),vo.copy(this.origin).sub(Zl);let o=t.distanceTo(e)*.5,a=-this.direction.dot(xo),l=vo.dot(this.direction),c=-vo.dot(xo),h=vo.lengthSq(),f=Math.abs(1-a*a),u,d,p,m;if(f>0)if(u=a*c-l,d=a*l-c,m=o*f,u>=0)if(d>=-m)if(d<=m){let v=1/f;u*=v,d*=v,p=u*(u+a*d+2*l)+d*(a*u+d+2*c)+h}else d=o,u=Math.max(0,-(a*d+l)),p=-u*u+d*(d+2*c)+h;else d=-o,u=Math.max(0,-(a*d+l)),p=-u*u+d*(d+2*c)+h;else d<=-m?(u=Math.max(0,-(-a*o+l)),d=u>0?-o:Math.min(Math.max(-o,-c),o),p=-u*u+d*(d+2*c)+h):d<=m?(u=0,d=Math.min(Math.max(-o,-c),o),p=d*(d+2*c)+h):(u=Math.max(0,-(a*o+l)),d=u>0?o:Math.min(Math.max(-o,-c),o),p=-u*u+d*(d+2*c)+h);else d=a>0?-o:o,u=Math.max(0,-(a*d+l)),p=-u*u+d*(d+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Zl).addScaledVector(xo,d),p}intersectSphere(t,e){if(t.radius<0)return null;ai.subVectors(t.center,this.origin);let n=ai.dot(this.direction),r=ai.dot(ai)-n*n,o=t.radius*t.radius;if(r>o)return null;let a=Math.sqrt(o-r),l=n-a,c=n+a;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,o,a,l,c,h=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(n=(t.min.x-d.x)*h,r=(t.max.x-d.x)*h):(n=(t.max.x-d.x)*h,r=(t.min.x-d.x)*h),f>=0?(o=(t.min.y-d.y)*f,a=(t.max.y-d.y)*f):(o=(t.max.y-d.y)*f,a=(t.min.y-d.y)*f),n>a||o>r||((o>n||isNaN(n))&&(n=o),(a<r||isNaN(r))&&(r=a),u>=0?(l=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(l=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||l>r)||((l>n||n!==n)&&(n=l),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,ai)!==null}intersectTriangle(t,e,n,r,o){let a=this.origin,l=this.direction,c=l.x,h=l.y,f=l.z,u=t.x-a.x,d=t.y-a.y,p=t.z-a.z,m=e.x-a.x,v=e.y-a.y,_=e.z-a.z,g=n.x-a.x,b=n.y-a.y,E=n.z-a.z,A=Math.abs(c),P=Math.abs(h),T=Math.abs(f),x,y,C,w,I,D,L,U,z,X,k,K;if(A>=P&&A>=T?(C=c,D=u,z=m,K=g,c>=0?(x=h,y=f,w=d,I=p,L=v,U=_,X=b,k=E):(x=f,y=h,w=p,I=d,L=_,U=v,X=E,k=b)):P>=T?(C=h,D=d,z=v,K=b,h>=0?(x=f,y=c,w=p,I=u,L=_,U=m,X=E,k=g):(x=c,y=f,w=u,I=p,L=m,U=_,X=g,k=E)):(C=f,D=p,z=_,K=E,f>=0?(x=c,y=h,w=u,I=d,L=m,U=v,X=g,k=b):(x=h,y=c,w=d,I=u,L=v,U=m,X=b,k=g)),C===0)return null;let q=x/C,nt=y/C,ft=1/C,Tt=w-q*D,et=I-nt*D,G=L-q*z,rt=U-nt*z,Q=X-q*K,st=k-nt*K,Z=Q*rt-st*G,wt=Tt*st-et*Q,Gt=G*et-rt*Tt;if(r){if(Z<0||wt<0||Gt<0)return null}else if((Z<0||wt<0||Gt<0)&&(Z>0||wt>0||Gt>0))return null;let Mt=Z+wt+Gt;if(Mt===0)return null;let Zt=ft*(Z*D+wt*z+Gt*K);return(Mt>0?Zt<0:Zt>0)?null:this.at(Zt/Mt,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ei=class extends di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Qh=new ae,Ji=new Fs,yo=new ui,jh=new O,Mo=new O,So=new O,bo=new O,tu=new O,eu=new O,nu=new O,To=new At,Ao=new At,wo=new At,Jl=new ve,Eo=new ve,iu=new O,Ro=new O,un=class extends on{constructor(t=new ke,e=new Ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=r.length;o<a;o++){let l=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=o}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let r=this.geometry,o=r.attributes[t],a=r.morphAttributes[t],l=r.morphTargetsRelative;n.fromBufferAttribute(o,e);let c=this.morphTargetInfluences;if(a&&c){Eo.setScalar(0);for(let h=0,f=a.length;h<f;h++){let u=c[h];u!==0&&(Jl.fromBufferAttribute(a[h],e),l?Eo.addScaledVector(Jl,u):Eo.addScaledVector(Jl.sub(n),u))}n.add(Eo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(o),Ji.copy(t.ray).recast(t.near),!(yo.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(yo,jh)===null||Ji.origin.distanceToSquared(jh)>(t.far-t.near)**2))&&(Qh.copy(o).invert(),Ji.copy(t.ray).applyMatrix4(Qh),!(n.boundingBox!==null&&Ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ji)))}_computeIntersections(t,e,n){let r,o=this.geometry,a=this.material,l=o.index,c=o.attributes.position,h=o.attributes.uv,f=o.attributes.uv1,u=o.attributes.normal,d=o.groups,p=o.drawRange;if(l!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let _=d[m],g=a[_.materialIndex],b=Math.max(_.start,p.start),E=Math.min(l.count,Math.min(_.start+_.count,p.start+p.count));for(let A=b,P=E;A<P;A+=3){let T=l.getX(A),x=l.getX(A+1),y=l.getX(A+2);r=Co(this,g,t,n,h,f,u,T,x,y),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=_.materialIndex,e.push(r))}}else{let m=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let _=m,g=v;_<g;_+=3){let b=l.getX(_),E=l.getX(_+1),A=l.getX(_+2);r=Co(this,a,t,n,h,f,u,b,E,A),r&&(r.faceIndex=Math.floor(_/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let _=d[m],g=a[_.materialIndex],b=Math.max(_.start,p.start),E=Math.min(c.count,Math.min(_.start+_.count,p.start+p.count));for(let A=b,P=E;A<P;A+=3){let T=A,x=A+1,y=A+2;r=Co(this,g,t,n,h,f,u,T,x,y),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=_.materialIndex,e.push(r))}}else{let m=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let _=m,g=v;_<g;_+=3){let b=_,E=_+1,A=_+2;r=Co(this,a,t,n,h,f,u,b,E,A),r&&(r.faceIndex=Math.floor(_/3),e.push(r))}}}};Mr=class extends rn{constructor(t=null,e=1,n=1,r,o,a,l,c,h=Ee,f=Ee,u,d){super(null,a,l,c,h,f,r,o,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Os=class extends nn{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ss=new ae,su=new ae,Io=[],ru=new Zn,Yf=new ae,cr=new un,hr=new ui,Sr=class extends un{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Os(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Yf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ss),ru.copy(t.boundingBox).applyMatrix4(Ss),this.boundingBox.union(ru)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ss),hr.copy(t.boundingSphere).applyMatrix4(Ss),this.boundingSphere.union(hr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,o=n.length+1,a=t*o+1;for(let l=0;l<n.length;l++)n[l]=r[a+l]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(cr.geometry=this.geometry,cr.material=this.material,cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hr.copy(this.boundingSphere),hr.applyMatrix4(n),t.ray.intersectsSphere(hr)!==!1))for(let o=0;o<r;o++){this.getMatrixAt(o,Ss),su.multiplyMatrices(n,Ss),cr.matrixWorld=su,cr.raycast(t,Io);for(let a=0,l=Io.length;a<l;a++){let c=Io[a];c.instanceId=o,c.object=this,e.push(c)}Io.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Os(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Mr(new Float32Array(r*this.count),r,this.count,Ea,ln));let o=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let l=this.geometry.morphTargetsRelative?1:1-a,c=r*t;return o[c]=l,o.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},$i=new ui,Zf=new At(.5,.5),Po=new O,Ri=class{constructor(t=new vn,e=new vn,n=new vn,r=new vn,o=new vn,a=new vn){this.planes=[t,e,n,r,o,a]}set(t,e,n,r,o,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(r),l[4].copy(o),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wn,n=!1){let r=this.planes,o=t.elements,a=o[0],l=o[1],c=o[2],h=o[3],f=o[4],u=o[5],d=o[6],p=o[7],m=o[8],v=o[9],_=o[10],g=o[11],b=o[12],E=o[13],A=o[14],P=o[15];if(r[0].setComponents(h-a,p-f,g-m,P-b).normalize(),r[1].setComponents(h+a,p+f,g+m,P+b).normalize(),r[2].setComponents(h+l,p+u,g+v,P+E).normalize(),r[3].setComponents(h-l,p-u,g-v,P-E).normalize(),n)r[4].setComponents(c,d,_,A).normalize(),r[5].setComponents(h-c,p-d,g-_,P-A).normalize();else if(r[4].setComponents(h-c,p-d,g-_,P-A).normalize(),e===wn)r[5].setComponents(h+c,p+d,g+_,P+A).normalize();else if(e===Cs)r[5].setComponents(c,d,_,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(t){$i.center.set(0,0,0);let e=Zf.distanceTo(t.center);return $i.radius=.7071067811865476+e,$i.applyMatrix4(t.matrixWorld),this.intersectsSphere($i)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(Po.x=r.normal.x>0?t.max.x:t.min.x,Po.y=r.normal.y>0?t.max.y:t.min.y,Po.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Po)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ou=new ae,na=class i{constructor(){this.coordinateSystem=wn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let r=0;r<e.length;r++){let o=e[r];ou.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),n[r]===void 0&&(n[r]=new Ri),n[r].setFromProjectionMatrix(ou,o.coordinateSystem,o.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new Ri),e[r].copy(n[r]);return this._count=t._count,this}clone(){return new i().copy(this)}},Bs=class extends di{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ia=new O,sa=new O,au=new ae,ur=new Fs,Lo=new ui,$l=new O,lu=new O,br=class extends on{constructor(t=new ke,e=new Bs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let r=1,o=e.count;r<o;r++)ia.fromBufferAttribute(e,r-1),sa.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=ia.distanceTo(sa);t.setAttribute("lineDistance",new le(n,1))}else Bt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.matrixWorld,o=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(r),Lo.radius+=o,t.ray.intersectsSphere(Lo)===!1)return;au.copy(r).invert(),ur.copy(t.ray).applyMatrix4(au);let l=o/r.getMaxScaleOnAxis(),c=l*l,h=this.isLineSegments?2:1,f=n.index,d=n.attributes.position;if(f!==null){let p=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let v=p,_=m-1;v<_;v+=h){let g=f.getX(v),b=f.getX(v+1),E=Do(this,t,ur,c,g,b,v);E&&e.push(E)}if(this.isLineLoop){let v=f.getX(m-1),_=f.getX(p),g=Do(this,t,ur,c,v,_,m-1);g&&e.push(g)}}else{let p=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let v=p,_=m-1;v<_;v+=h){let g=Do(this,t,ur,c,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){let v=Do(this,t,ur,c,m-1,p,m-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=r.length;o<a;o++){let l=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=o}}}}};Tr=class extends rn{constructor(t=[],e=_i,n,r,o,a,l,c,h,f){super(t,e,n,r,o,a,l,c,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},zs=class extends rn{constructor(t,e,n,r,o,a,l,c,h){super(t,e,n,r,o,a,l,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},fi=class extends rn{constructor(t,e,n=Fn,r,o,a,l=Ee,c=Ee,h,f=Xn,u=1){if(f!==Xn&&f!==Kn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,r,o,a,l,c,f,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ps(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ar=class extends fi{constructor(t,e=Fn,n=_i,r,o,a=Ee,l=Ee,c,h=Xn){let f={width:t,height:t,depth:1},u=[f,f,f,f,f,f];super(t,t,e,n,r,o,a,l,c,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},wr=class extends rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Jn=class i extends ke{constructor(t=1,e=1,n=1,r=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:o,depthSegments:a};let l=this;r=Math.floor(r),o=Math.floor(o),a=Math.floor(a);let c=[],h=[],f=[],u=[],d=0,p=0;m("z","y","x",-1,-1,n,e,t,a,o,0),m("z","y","x",1,-1,n,e,-t,a,o,1),m("x","z","y",1,1,t,n,e,r,a,2),m("x","z","y",1,-1,t,n,-e,r,a,3),m("x","y","z",1,-1,t,e,n,r,o,4),m("x","y","z",-1,-1,t,e,-n,r,o,5),this.setIndex(c),this.setAttribute("position",new le(h,3)),this.setAttribute("normal",new le(f,3)),this.setAttribute("uv",new le(u,2));function m(v,_,g,b,E,A,P,T,x,y,C){let w=A/x,I=P/y,D=A/2,L=P/2,U=T/2,z=x+1,X=y+1,k=0,K=0,q=new O;for(let nt=0;nt<X;nt++){let ft=nt*I-L;for(let Tt=0;Tt<z;Tt++){let et=Tt*w-D;q[v]=et*b,q[_]=ft*E,q[g]=U,h.push(q.x,q.y,q.z),q[v]=0,q[_]=0,q[g]=T>0?1:-1,f.push(q.x,q.y,q.z),u.push(Tt/x),u.push(1-nt/y),k+=1}}for(let nt=0;nt<y;nt++)for(let ft=0;ft<x;ft++){let Tt=d+ft+z*nt,et=d+ft+z*(nt+1),G=d+(ft+1)+z*(nt+1),rt=d+(ft+1)+z*nt;c.push(Tt,et,rt),c.push(et,G,rt),K+=6}l.addGroup(p,K,C),p+=K,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Er=class i extends ke{constructor(t=1,e=1,n=1,r=32,o=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:o,openEnded:a,thetaStart:l,thetaLength:c};let h=this;r=Math.floor(r),o=Math.floor(o);let f=[],u=[],d=[],p=[],m=0,v=[],_=n/2,g=0;b(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(f),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(d,3)),this.setAttribute("uv",new le(p,2));function b(){let A=new O,P=new O,T=0,x=(e-t)/n;for(let y=0;y<=o;y++){let C=[],w=y/o,I=w*(e-t)+t;for(let D=0;D<=r;D++){let L=D/r,U=L*c+l,z=Math.sin(U),X=Math.cos(U);P.x=I*z,P.y=-w*n+_,P.z=I*X,u.push(P.x,P.y,P.z),A.set(z,x,X).normalize(),d.push(A.x,A.y,A.z),p.push(L,1-w),C.push(m++)}v.push(C)}for(let y=0;y<r;y++)for(let C=0;C<o;C++){let w=v[C][y],I=v[C+1][y],D=v[C+1][y+1],L=v[C][y+1];(t>0||C!==0)&&(f.push(w,I,L),T+=3),(e>0||C!==o-1)&&(f.push(I,D,L),T+=3)}h.addGroup(g,T,0),g+=T}function E(A){let P=m,T=new At,x=new O,y=0,C=A===!0?t:e,w=A===!0?1:-1;for(let D=1;D<=r;D++)u.push(0,_*w,0),d.push(0,w,0),p.push(.5,.5),m++;let I=m;for(let D=0;D<=r;D++){let U=D/r*c+l,z=Math.cos(U),X=Math.sin(U);x.x=C*X,x.y=_*w,x.z=C*z,u.push(x.x,x.y,x.z),d.push(0,w,0),T.x=z*.5+.5,T.y=X*.5*w+.5,p.push(T.x,T.y),m++}for(let D=0;D<r;D++){let L=P+D,U=I+D;A===!0?f.push(U,U+1,L):f.push(U+1,U,L),y+=3}h.addGroup(g,y,A===!0?1:2),g+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Bt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),o=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),o+=n.distanceTo(r),e.push(o),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,o=n.length,a;e?a=e:a=t*n[o-1];let l=0,c=o-1,h;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),h=n[r]-a,h<0)l=r+1;else if(h>0)c=r-1;else{c=r;break}if(r=c,n[r]===a)return r/(o-1);let f=n[r],d=n[r+1]-f,p=(a-f)/d;return(r+p)/(o-1)}getTangent(t,e){let r=t-1e-4,o=t+1e-4;r<0&&(r=0),o>1&&(o=1);let a=this.getPoint(r),l=this.getPoint(o),c=e||(a.isVector2?new At:new O);return c.copy(l).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,r=[],o=[],a=[],l=new O,c=new ae;for(let p=0;p<=t;p++){let m=p/t;r[p]=this.getTangentAt(m,new O)}o[0]=new O,a[0]=new O;let h=Number.MAX_VALUE,f=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);f<=h&&(h=f,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),d<=h&&n.set(0,0,1),l.crossVectors(r[0],n).normalize(),o[0].crossVectors(r[0],l),a[0].crossVectors(r[0],o[0]);for(let p=1;p<=t;p++){if(o[p]=o[p-1].clone(),a[p]=a[p-1].clone(),l.crossVectors(r[p-1],r[p]),l.length()>Number.EPSILON){l.normalize();let m=Math.acos(te(r[p-1].dot(r[p]),-1,1));o[p].applyMatrix4(c.makeRotationAxis(l,m))}a[p].crossVectors(r[p],o[p])}if(e===!0){let p=Math.acos(te(o[0].dot(o[t]),-1,1));p/=t,r[0].dot(l.crossVectors(o[0],o[t]))>0&&(p=-p);for(let m=1;m<=t;m++)o[m].applyMatrix4(c.makeRotationAxis(r[m],p*m)),a[m].crossVectors(r[m],o[m])}return{tangents:r,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ks=class extends Mn{constructor(t=0,e=0,n=1,r=1,o=0,a=Math.PI*2,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=o,this.aEndAngle=a,this.aClockwise=l,this.aRotation=c}getPoint(t,e=new At){let n=e,r=Math.PI*2,o=this.aEndAngle-this.aStartAngle,a=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=r;for(;o>r;)o-=r;o<Number.EPSILON&&(a?o=0:o=r),this.aClockwise===!0&&!a&&(o===r?o=-r:o=o-r);let l=this.aStartAngle+t*o,c=this.aX+this.xRadius*Math.cos(l),h=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=h-this.aY;c=d*f-p*u+this.aX,h=d*u+p*f+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ra=class extends ks{constructor(t,e,n,r,o,a){super(t,e,n,n,r,o,a),this.isArcCurve=!0,this.type="ArcCurve"}};cu=new O,hu=new O,Kl=new Gc,Ql=new Gc,jl=new Gc,Gs=class extends Mn{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new O){let n=e,r=this.points,o=r.length,a=(o-(this.closed?0:1))*t,l=Math.floor(a),c=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/o)+1)*o:c===0&&l===o-1&&(l=o-2,c=1);let h,f;this.closed||l>0?h=r[(l-1)%o]:(hu.subVectors(r[0],r[1]).add(r[0]),h=hu);let u=r[l%o],d=r[(l+1)%o];if(this.closed||l+2<o?f=r[(l+2)%o]:(cu.subVectors(r[o-1],r[o-2]).add(r[o-1]),f=cu),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(h.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),_=Math.pow(d.distanceToSquared(f),p);v<1e-4&&(v=1),m<1e-4&&(m=v),_<1e-4&&(_=v),Kl.initNonuniformCatmullRom(h.x,u.x,d.x,f.x,m,v,_),Ql.initNonuniformCatmullRom(h.y,u.y,d.y,f.y,m,v,_),jl.initNonuniformCatmullRom(h.z,u.z,d.z,f.z,m,v,_)}else this.curveType==="catmullrom"&&(Kl.initCatmullRom(h.x,u.x,d.x,f.x,this.tension),Ql.initCatmullRom(h.y,u.y,d.y,f.y,this.tension),jl.initCatmullRom(h.z,u.z,d.z,f.z,this.tension));return n.set(Kl.calc(c),Ql.calc(c),jl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new O().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Rr=class extends Mn{constructor(t=new At,e=new At,n=new At,r=new At){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new At){let n=e,r=this.v0,o=this.v1,a=this.v2,l=this.v3;return n.set(pr(t,r.x,o.x,a.x,l.x),pr(t,r.y,o.y,a.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oa=class extends Mn{constructor(t=new O,e=new O,n=new O,r=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new O){let n=e,r=this.v0,o=this.v1,a=this.v2,l=this.v3;return n.set(pr(t,r.x,o.x,a.x,l.x),pr(t,r.y,o.y,a.y,l.y),pr(t,r.z,o.z,a.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Cr=class extends Mn{constructor(t=new At,e=new At){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new At){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new At){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends Mn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ir=class extends Mn{constructor(t=new At,e=new At,n=new At){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new At){let n=e,r=this.v0,o=this.v1,a=this.v2;return n.set(fr(t,r.x,o.x,a.x),fr(t,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pr=class extends Mn{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,r=this.v0,o=this.v1,a=this.v2;return n.set(fr(t,r.x,o.x,a.x),fr(t,r.y,o.y,a.y),fr(t,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lr=class extends Mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new At){let n=e,r=this.points,o=(r.length-1)*t,a=Math.floor(o),l=o-a,c=r[a===0?a:a-1],h=r[a],f=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(uu(l,c.x,h.x,f.x,u.x),uu(l,c.y,h.y,f.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new At().fromArray(r))}return this}},rc=Object.freeze({__proto__:null,ArcCurve:ra,CatmullRomCurve3:Gs,CubicBezierCurve:Rr,CubicBezierCurve3:oa,EllipseCurve:ks,LineCurve:Cr,LineCurve3:aa,QuadraticBezierCurve:Ir,QuadraticBezierCurve3:Pr,SplineCurve:Lr}),la=class extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),r=this.getCurveLengths(),o=0;for(;o<r.length;){if(r[o]>=n){let a=r[o]-n,l=this.curves[o],c=l.getLength(),h=c===0?0:1-a/c;return l.getPointAt(h,e)}o++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let r=0,o=this.curves;r<o.length;r++){let a=o[r],l=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(l);for(let h=0;h<c.length;h++){let f=c[h];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(new rc[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Dr=class extends la{constructor(t){super(),this.type="Path",this.currentPoint=new At,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Cr(this.currentPoint.clone(),new At(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){let o=new Ir(this.currentPoint.clone(),new At(t,e),new At(n,r));return this.curves.push(o),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,o,a){let l=new Rr(this.currentPoint.clone(),new At(t,e),new At(n,r),new At(o,a));return this.curves.push(l),this.currentPoint.set(o,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Lr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,o,a){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+l,e+c,n,r,o,a),this}absarc(t,e,n,r,o,a){return this.absellipse(t,e,n,n,r,o,a),this}ellipse(t,e,n,r,o,a,l,c){let h=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+h,e+f,n,r,o,a,l,c),this}absellipse(t,e,n,r,o,a,l,c){let h=new ks(t,e,n,r,o,a,l,c);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let f=h.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},pi=class extends Dr{constructor(t){super(t),this.uuid=$s(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(new Dr().fromJSON(r))}return this}};lc=class{static triangulate(t,e,n=2){return np(t,e,n)}},Es=class i{static area(t){let e=t.length,n=0;for(let r=e-1,o=0;o<e;r=o++)n+=t[r].x*t[o].y-t[o].x*t[r].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],o=[];fu(t),pu(n,t);let a=t.length;e.forEach(fu);for(let c=0;c<e.length;c++)r.push(a),a+=e[c].length,pu(n,e[c]);let l=lc.triangulate(n,r);for(let c=0;c<l.length;c+=3)o.push(l.slice(c,c+3));return o}};Ci=class i extends ke{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let o=t/2,a=e/2,l=Math.floor(n),c=Math.floor(r),h=l+1,f=c+1,u=t/l,d=e/c,p=[],m=[],v=[],_=[];for(let g=0;g<f;g++){let b=g*d-a;for(let E=0;E<h;E++){let A=E*u-o;m.push(A,-b,0),v.push(0,0,1),_.push(E/l),_.push(1-g/c)}}for(let g=0;g<c;g++)for(let b=0;b<l;b++){let E=b+h*g,A=b+h*(g+1),P=b+1+h*(g+1),T=b+1+h*g;p.push(E,A,T),p.push(A,P,T)}this.setIndex(p),this.setAttribute("position",new le(m,3)),this.setAttribute("normal",new le(v,3)),this.setAttribute("uv",new le(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Hs=class i extends ke{constructor(t=.5,e=1,n=32,r=1,o=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:o,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let l=[],c=[],h=[],f=[],u=t,d=(e-t)/r,p=new O,m=new At;for(let v=0;v<=r;v++){for(let _=0;_<=n;_++){let g=o+_/n*a;p.x=u*Math.cos(g),p.y=u*Math.sin(g),c.push(p.x,p.y,p.z),h.push(0,0,1),m.x=(p.x/e+1)/2,m.y=(p.y/e+1)/2,f.push(m.x,m.y)}u+=d}for(let v=0;v<r;v++){let _=v*(n+1);for(let g=0;g<n;g++){let b=g+_,E=b,A=b+n+1,P=b+n+2,T=b+1;l.push(E,A,T),l.push(A,P,T)}}this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ii=class i extends ke{constructor(t=new pi([new At(0,.5),new At(-.5,-.5),new At(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],r=[],o=[],a=[],l=0,c=0;if(Array.isArray(t)===!1)h(t);else for(let f=0;f<t.length;f++)h(t[f]),this.addGroup(l,c,f),l+=c,c=0;this.setIndex(n),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(o,3)),this.setAttribute("uv",new le(a,2));function h(f){let u=r.length/3,d=f.extractPoints(e),p=d.shape,m=d.holes;Es.isClockWise(p)===!1&&(p=p.reverse());for(let _=0,g=m.length;_<g;_++){let b=m[_];Es.isClockWise(b)===!0&&(m[_]=b.reverse())}let v=Es.triangulateShape(p,m);for(let _=0,g=m.length;_<g;_++){let b=m[_];p=p.concat(b)}for(let _=0,g=p.length;_<g;_++){let b=p[_];r.push(b.x,b.y,0),o.push(0,0,1),a.push(b.x,b.y)}for(let _=0,g=v.length;_<g;_++){let b=v[_],E=b[0]+u,A=b[1]+u,P=b[2]+u;n.push(E,A,P),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return vp(e,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}return new i(n,t.curveSegments)}};ji=class i extends ke{constructor(t=1,e=32,n=16,r=0,o=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:o,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+l,Math.PI),h=0,f=[],u=new O,d=new O,p=[],m=[],v=[],_=[];for(let g=0;g<=n;g++){let b=[],E=g/n,A=a+E*l,P=t*Math.cos(A),T=Math.sqrt(t*t-P*P),x=0;g===0&&a===0?x=.5/e:g===n&&c===Math.PI&&(x=-.5/e);for(let y=0;y<=e;y++){let C=y/e,w=r+C*o;u.x=-T*Math.cos(w),u.y=P,u.z=T*Math.sin(w),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),_.push(C+x,1-E),b.push(h++)}f.push(b)}for(let g=0;g<n;g++)for(let b=0;b<e;b++){let E=f[g][b+1],A=f[g][b],P=f[g+1][b],T=f[g+1][b+1];(g!==0||a>0)&&p.push(E,A,T),(g!==n-1||c<Math.PI)&&p.push(A,P,T)}this.setIndex(p),this.setAttribute("position",new le(m,3)),this.setAttribute("normal",new le(v,3)),this.setAttribute("uv",new le(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ts=class i extends ke{constructor(t=1,e=.4,n=12,r=48,o=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:o,thetaStart:a,thetaLength:l},n=Math.floor(n),r=Math.floor(r);let c=[],h=[],f=[],u=[],d=new O,p=new O,m=new O;for(let v=0;v<=n;v++){let _=a+v/n*l;for(let g=0;g<=r;g++){let b=g/r*o;p.x=(t+e*Math.cos(_))*Math.cos(b),p.y=(t+e*Math.cos(_))*Math.sin(b),p.z=e*Math.sin(_),h.push(p.x,p.y,p.z),d.x=t*Math.cos(b),d.y=t*Math.sin(b),m.subVectors(p,d).normalize(),f.push(m.x,m.y,m.z),u.push(g/r),u.push(v/n)}}for(let v=1;v<=n;v++)for(let _=1;_<=r;_++){let g=(r+1)*v+_-1,b=(r+1)*(v-1)+_-1,E=(r+1)*(v-1)+_,A=(r+1)*v+_;c.push(g,b,A),c.push(b,E,A)}this.setIndex(c),this.setAttribute("position",new le(h,3)),this.setAttribute("normal",new le(f,3)),this.setAttribute("uv",new le(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Or=class i extends ke{constructor(t=new Pr(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,n=1,r=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:o};let a=t.computeFrenetFrames(e,o);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new O,c=new O,h=new At,f=new O,u=[],d=[],p=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(d,3)),this.setAttribute("uv",new le(p,2));function v(){for(let E=0;E<e;E++)_(E);_(o===!1?e:0),b(),g()}function _(E){f=t.getPointAt(E/e,f);let A=a.normals[E],P=a.binormals[E];for(let T=0;T<=r;T++){let x=T/r*Math.PI*2,y=Math.sin(x),C=-Math.cos(x);c.x=C*A.x+y*P.x,c.y=C*A.y+y*P.y,c.z=C*A.z+y*P.z,c.normalize(),d.push(c.x,c.y,c.z),l.x=f.x+n*c.x,l.y=f.y+n*c.y,l.z=f.z+n*c.z,u.push(l.x,l.y,l.z)}}function g(){for(let E=1;E<=e;E++)for(let A=1;A<=r;A++){let P=(r+1)*(E-1)+(A-1),T=(r+1)*E+(A-1),x=(r+1)*E+A,y=(r+1)*(E-1)+A;m.push(P,T,y),m.push(T,x,y)}}function b(){for(let E=0;E<=e;E++)for(let A=0;A<=r;A++)h.x=E/e,h.y=A/r,p.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new rc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};dd={clone:ls,merge:tn},Mp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,En=class extends di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mp,this.fragmentShader=Sp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ls(t.uniforms),this.uniformsGroups=yp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new qt().setHex(r.value);break;case"v2":this.uniforms[n].value=new At().fromArray(r.value);break;case"v3":this.uniforms[n].value=new O().fromArray(r.value);break;case"v4":this.uniforms[n].value=new ve().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Ht().fromArray(r.value);break;case"m4":this.uniforms[n].value=new ae().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ca=class extends En{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},es=class extends di{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=al,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ha=class extends di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ua=class extends di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Pi=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],o=e[n-1];n:{t:{let a;e:{i:if(!(t<r)){for(let l=n+2;;){if(r===void 0){if(t<o)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(o=r,r=e[++n],t<r)break t}a=e.length;break e}if(!(t>=o)){let l=e[1];t<l&&(n=2,o=l);for(let c=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=o,o=e[--n-1],t>=o)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(r=e[n],o=e[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,r)}return this.interpolate_(n,o,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,o=t*r;for(let a=0;a!==r;++a)e[a]=n[o+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},da=class extends Pi{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nc,endingEnd:nc}}intervalChanged_(t,e,n){let r=this.parameterPositions,o=t-2,a=t+1,l=r[o],c=r[a];if(l===void 0)switch(this.getSettings_().endingStart){case ic:o=t,l=2*e-n;break;case sc:o=r.length-2,l=e+r[o]-r[o+1];break;default:o=t,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ic:a=t,c=2*n-e;break;case sc:a=1,c=n+r[1]-r[0];break;default:a=t-1,c=e}let h=(n-e)*.5,f=this.valueSize;this._weightPrev=h/(e-l),this._weightNext=h/(c-n),this._offsetPrev=o*f,this._offsetNext=a*f}interpolate_(t,e,n,r){let o=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,h=c-l,f=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(n-e)/(r-e),v=m*m,_=v*m,g=-d*_+2*d*v-d*m,b=(1+d)*_+(-1.5-2*d)*v+(-.5+d)*m+1,E=(-1-p)*_+(1.5+p)*v+.5*m,A=p*_-p*v;for(let P=0;P!==l;++P)o[P]=g*a[f+P]+b*a[h+P]+E*a[c+P]+A*a[u+P];return o}},fa=class extends Pi{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let o=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,h=c-l,f=(n-e)/(r-e),u=1-f;for(let d=0;d!==l;++d)o[d]=a[h+d]*u+a[c+d]*f;return o}},pa=class extends Pi{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},ma=class extends Pi{interpolate_(t,e,n,r){let o=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,h=c-l,f=this.inTangents,u=this.outTangents;if(!f||!u){let m=(n-e)/(r-e),v=1-m;for(let _=0;_!==l;++_)o[_]=a[h+_]*v+a[c+_]*m;return o}let d=l*2,p=t-1;for(let m=0;m!==l;++m){let v=a[h+m],_=a[c+m],g=p*d+m*2,b=u[g],E=u[g+1],A=t*d+m*2,P=f[A],T=f[A+1],x=Tp(n,e,b,P,r);o[m]=fd(x,v,E,T,_)}return o}};Sn=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=bs(e,this.TimeBufferType),this.values=bs(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:bs(t.times,Array),values:bs(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),Fo(t.settings)&&(n.settings={inTangents:bs(t.settings.inTangents,Array),outTangents:bs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ma(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case mr:e=this.InterpolantFactoryMethodDiscrete;break;case Ko:e=this.InterpolantFactoryMethodLinear;break;case ko:e=this.InterpolantFactoryMethodSmooth;break;case ec:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Bt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mr;case this.InterpolantFactoryMethodLinear:return Ko;case this.InterpolantFactoryMethodSmooth:return ko;case this.InterpolantFactoryMethodBezier:return ec}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t;Fo(this.settings)&&(gu(this.settings.inTangents,t),gu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;Fo(this.settings)&&(_u(this.settings.inTangents,t),_u(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,r=n.length,o=0,a=r-1;for(;o!==r&&n[o]<t;)++o;for(;a!==-1&&n[a]>e;)--a;if(++a,o!==0||a!==r){o>=a&&(a=Math.max(a,1),o=a-1);let l=this.getValueSize();this.times=n.slice(o,a),this.values=this.values.slice(o*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ot("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,o=n.length;o===0&&(Ot("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==o;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){Ot("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(a!==null&&a>c){Ot("KeyframeTrack: Out of order keys.",this,l,c,a),t=!1;break}a=c}if(r!==void 0&&Af(r))for(let l=0,c=r.length;l!==c;++l){let h=r[l];if(isNaN(h)){Ot("KeyframeTrack: Value is not a valid number.",this,l,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ko,o=t.length-1,a=1;for(let l=1;l<o;++l){let c=!1,h=t[l],f=t[l+1];if(h!==f&&(l!==1||h!==t[0]))if(r)c=!0;else{let u=l*n,d=u-n,p=u+n;for(let m=0;m!==n;++m){let v=e[u+m];if(v!==e[d+m]||v!==e[p+m]){c=!0;break}}}if(c){if(l!==a){t[a]=t[l];let u=l*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++a}}if(o>0){t[a]=t[o];for(let l=o*n,c=a*n,h=0;h!==n;++h)e[c+h]=e[l+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,Fo(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=Ko;Li=class extends Sn{constructor(t,e,n){super(t,e,n)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=mr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;ga=class extends Sn{constructor(t,e,n,r){super(t,e,n,r)}};ga.prototype.ValueTypeName="color";_a=class extends Sn{constructor(t,e,n,r){super(t,e,n,r)}};_a.prototype.ValueTypeName="number";xa=class extends Pi{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let o=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(n-e)/(r-e),h=t*l;for(let f=h+l;h!==f;h+=4)Yn.slerpFlat(o,0,a,h-l,a,h,c);return o}},Br=class extends Sn{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new xa(this.times,this.values,this.getValueSize(),t)}};Br.prototype.ValueTypeName="quaternion";Br.prototype.InterpolantFactoryMethodSmooth=void 0;Di=class extends Sn{constructor(t,e,n){super(t,e,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=mr;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;va=class extends Sn{constructor(t,e,n,r){super(t,e,n,r)}};va.prototype.ValueTypeName="vector";ya=class{constructor(t,e,n){let r=this,o=!1,a=0,l=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){l++,o===!1&&r.onStart!==void 0&&r.onStart(f,a,l),o=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,l),a===l&&(o=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,u){return h.push(f,u),this},this.removeHandler=function(f){let u=h.indexOf(f);return u!==-1&&h.splice(u,2),this},this.getHandler=function(f){for(let u=0,d=h.length;u<d;u+=2){let p=h[u],m=h[u+1];if(p.global&&(p.lastIndex=0),p.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pd=new ya,Ma=class{constructor(t){this.manager=t!==void 0?t:pd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,o){n.load(t,r,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ma.DEFAULT_MATERIAL_NAME="__DEFAULT";Ws=class extends on{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ns=class extends Ws{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},tc=new ae,xu=new O,vu=new O,zr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ri,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;xu.setFromMatrixPosition(t.matrixWorld),e.position.copy(xu),vu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){tc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(tc,t.coordinateSystem,t.reversedDepth);let o=this._frameExtents,a=r?r.z/o.x:1,l=r?r.w/o.y:1,c=r?r.x/o.x:0,h=r?r.y/o.y:0;t.coordinateSystem===Cs||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+h,0,0,.5,.5,0,0,0,1),e.multiply(tc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Oo=new O,Bo=new Yn,Vn=new O,kr=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Oo,Bo,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oo,Bo,Vn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let r=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Oo,Bo,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oo,Bo,Vn.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},wi=new O,yu=new At,Mu=new At,hn=class extends kr{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(El*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qo*2*Math.atan(Math.tan(El*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wi.x,wi.y).multiplyScalar(-t/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-t/wi.z)}getViewSize(t,e){return this.getViewBounds(t,yu,Mu),e.subVectors(Mu,yu)}setViewOffset(t,e,n,r,o,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(El*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,o=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;o+=a.offsetX*r/c,e-=a.offsetY*n/h,r*=a.width/c,n*=a.height/h}let l=this.filmOffset;l!==0&&(o+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},cc=class extends zr{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0}},Xs=class extends Ws{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new cc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},mi=class extends kr{constructor(t=-1,e=1,n=1,r=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,o=n-t,a=n+t,l=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=h*this.view.offsetX,a=o+h*this.view.width,l-=f*this.view.offsetY,c=l-f*this.view.height}this.projectionMatrix.makeOrthographic(o,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},hc=class extends zr{constructor(){super(new mi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gi=class extends Ws{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new hc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Ts=-90,As=1,qs=class extends on{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new hn(Ts,As,t,e);r.layers=this.layers,this.add(r);let o=new hn(Ts,As,t,e);o.layers=this.layers,this.add(o);let a=new hn(Ts,As,t,e);a.layers=this.layers,this.add(a);let l=new hn(Ts,As,t,e);l.layers=this.layers,this.add(l);let c=new hn(Ts,As,t,e);c.layers=this.layers,this.add(c);let h=new hn(Ts,As,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,o,a,l,c]=e;for(let h of e)this.remove(h);if(t===wn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Cs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[o,a,l,c,h,f]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,1,r),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,r),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,r),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,r),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,r),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(u,d,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Sa=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Hc="\\[\\]\\.:\\/",Ap=new RegExp("["+Hc+"]","g"),Wc="[^"+Hc+"]",wp="[^"+Hc.replace("\\.","")+"]",Ep=/((?:WC+[\/:])*)/.source.replace("WC",Wc),Rp=/(WCOD+)?/.source.replace("WCOD",wp),Cp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wc),Ip=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wc),Pp=new RegExp("^"+Ep+Rp+Cp+Ip+"$"),Lp=["material","materials","bones","map"],zo=["__proto__","constructor","prototype"],uc=class{constructor(t,e,n){let r=n||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,o=n.length;r!==o;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ap,"")}static parseTrackName(t){let e=Pp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let o=n.nodeName.substring(r+1);Lp.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(o){for(let a=0;a<o.length;a++){let l=o[a];if(l.name===e||l.uuid===e)return l;let c=n(l.children);if(c)return c}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,o=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(zo.includes(n)||zo.includes(e.objectIndex)||zo.includes(r)||zo.includes(o)){Ot("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===h){h=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){Ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[r];if(a===void 0){let h=e.nodeName;Ot("PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}if(a[o]===void 0){Ot("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=o}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=uc;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];ev=new Float32Array(1),Su=new ae,Gr=class{constructor(t,e,n=0,r=1/0){this.ray=new Fs(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new Ls,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ot("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Su.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Su),this}intersectObject(t,e=!0,n=[]){return dc(t,this,n,e),n.sort(bu),n}intersectObjects(t,e=!0,n=[]){for(let r=0,o=t.length;r<o;r++)dc(t[r],this,n,e);return n.sort(bu),n}};fc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){let o=this.elements;return o[0]=t,o[2]=e,o[1]=n,o[3]=r,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Fd(){let i=null,t=!1,e=null,n=null;function r(o,a){n=i.requestAnimationFrame(r),e(o,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function Gp(i){let t=new WeakMap;function e(c,h){let f=c.array,u=c.usage,d=f.byteLength,p=i.createBuffer();i.bindBuffer(h,p),i.bufferData(h,f,u),c.onUploadCallback();let m;if(f instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)m=i.HALF_FLOAT;else if(f instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)m=i.SHORT;else if(f instanceof Uint32Array)m=i.UNSIGNED_INT;else if(f instanceof Int32Array)m=i.INT;else if(f instanceof Int8Array)m=i.BYTE;else if(f instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,h,f){let u=h.array,d=h.updateRanges;if(i.bindBuffer(f,c),d.length===0)i.bufferSubData(f,0,u);else{d.sort(r);let p=0;for(let m=1;m<d.length;m++){let v=d[p],_=d[m];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++p,d[p]=_)}d.length=p+1;for(let m=0,v=d.length;m<v;m++){let _=d[m];i.bufferSubData(f,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}h.clearUpdateRanges()}h.onUploadCallback()}function r(c,h){return c.start-h.start}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=t.get(c);h&&(i.deleteBuffer(h.buffer),t.delete(c))}function l(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=t.get(c);(!u||u.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let f=t.get(c);if(f===void 0)t.set(c,e(c,h));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,c,h),f.version=c.version}}return{get:o,remove:a,update:l}}function dl(i,t,e){return new jr(i,{minFilter:os,generateMipmaps:t,type:On,colorSpace:gr,depthBuffer:e})}function Qs(i,t,e){return new En({name:i,uniforms:t,vertexShader:$t.cube_vert,fragmentShader:e,side:an,blending:ss,depthTest:!1,depthWrite:!1})}function md(i){return Qs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gd(i){return Qs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function b0(){return Qs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function A0(i,t,e,n,r,o){let a=new qt(0),l=r===!0?0:1,c,h,f=null,u=0,d=null,p=new WeakMap,m=null;function v(P){let T=P.isScene===!0?P.background:null;if(T&&T.isTexture){let x=T.mapping;(x===_i||x===Ui||x===Hr||x===Wr)&&P.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=_(P):T=t.get(T)}return T}function _(P){let T=P.background,x=p.get(P);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(P,x));let y=P.backgroundBlurriness;if(x.texture!==T||x.version!==T.pmremVersion||x.blurriness!==y){let C=T.image;if(!(C&&(T.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;m===null&&(m=new Jc(i)),x.renderTarget=m.fromTexture(T,y,x.renderTarget),x.texture!==T&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),T.addEventListener("dispose",x.onTextureDispose),x.texture=T),x.version=T.pmremVersion,x.blurriness=y}return x.renderTarget.texture}function g(P){let T=!1,x=v(P);x===null?E(a,l):x&&x.isColor&&(E(x,1),T=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(P,T){let x=v(T);x&&x.isCubeTexture?(h===void 0&&(h=new un(new Jn(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:ls(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,C,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(T0.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Od),h.material.toneMapped=ie.getTransfer(x.colorSpace)!==me,(f!==x||u!==x.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=x,u=x.version,d=i.toneMapping),h.layers.enableAll(),P.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new un(new Ci(2,2),new En({name:"BackgroundMaterial",uniforms:ls(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=ie.getTransfer(x.colorSpace)!==me,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null))}function E(P,T){P.getRGB(cl,Vc(i)),e.buffers.color.setClear(cl.r,cl.g,cl.b,T,o)}function A(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(P,T=1){a.set(P),l=T,E(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(P){l=P,E(a,l)},render:g,addToRenderList:b,dispose:A}}function w0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),o=r,a=!1;function l(I,D,L,U,z){let X=!1,k=u(I,U,L,D);o!==k&&(o=k,h(o.object)),X=p(I,U,L,z),X&&m(I,U,L,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,A(I,D,L,U),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return i.createVertexArray()}function h(I){return i.bindVertexArray(I)}function f(I){return i.deleteVertexArray(I)}function u(I,D,L,U){let z=U.wireframe===!0,X=n[D.id];X===void 0&&(X={},n[D.id]=X);let k=I.isInstancedMesh===!0?I.id:0,K=X[k];K===void 0&&(K={},X[k]=K);let q=K[L.id];q===void 0&&(q={},K[L.id]=q);let nt=q[z];return nt===void 0&&(nt=d(c()),q[z]=nt),nt}function d(I){let D=[],L=[],U=[];for(let z=0;z<e;z++)D[z]=0,L[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:L,attributeDivisors:U,object:I,attributes:{},index:null}}function p(I,D,L,U){let z=o.attributes,X=D.attributes,k=0,K=L.getAttributes();for(let q in K)if(K[q].location>=0){let ft=z[q],Tt=X[q];if(Tt===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(Tt=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(Tt=I.instanceColor)),ft===void 0||ft.attribute!==Tt||Tt&&ft.data!==Tt.data)return!0;k++}return o.attributesNum!==k||o.index!==U}function m(I,D,L,U){let z={},X=D.attributes,k=0,K=L.getAttributes();for(let q in K)if(K[q].location>=0){let ft=X[q];ft===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(ft=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(ft=I.instanceColor));let Tt={};Tt.attribute=ft,ft&&ft.data&&(Tt.data=ft.data),z[q]=Tt,k++}o.attributes=z,o.attributesNum=k,o.index=U}function v(){let I=o.newAttributes;for(let D=0,L=I.length;D<L;D++)I[D]=0}function _(I){g(I,0)}function g(I,D){let L=o.newAttributes,U=o.enabledAttributes,z=o.attributeDivisors;L[I]=1,U[I]===0&&(i.enableVertexAttribArray(I),U[I]=1),z[I]!==D&&(i.vertexAttribDivisor(I,D),z[I]=D)}function b(){let I=o.newAttributes,D=o.enabledAttributes;for(let L=0,U=D.length;L<U;L++)D[L]!==I[L]&&(i.disableVertexAttribArray(L),D[L]=0)}function E(I,D,L,U,z,X,k){k===!0?i.vertexAttribIPointer(I,D,L,z,X):i.vertexAttribPointer(I,D,L,U,z,X)}function A(I,D,L,U){v();let z=U.attributes,X=L.getAttributes(),k=D.defaultAttributeValues;for(let K in X){let q=X[K];if(q.location>=0){let nt=z[K];if(nt===void 0&&(K==="instanceMatrix"&&I.instanceMatrix&&(nt=I.instanceMatrix),K==="instanceColor"&&I.instanceColor&&(nt=I.instanceColor)),nt!==void 0){let ft=nt.normalized,Tt=nt.itemSize,et=t.get(nt);if(et===void 0)continue;let G=et.buffer,rt=et.type,Q=et.bytesPerElement,st=rt===i.INT||rt===i.UNSIGNED_INT||nt.gpuType===Ta;if(nt.isInterleavedBufferAttribute){let Z=nt.data,wt=Z.isInterleavedBuffer===!0?Z.stride:Z.itemSize,Gt=nt.offset;if(Z.isInstancedInterleavedBuffer||Z.isInstancedBufferAttribute){for(let Mt=0;Mt<q.locationSize;Mt++)g(q.location+Mt,Z.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Mt=0;Mt<q.locationSize;Mt++)_(q.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,G);for(let Mt=0;Mt<q.locationSize;Mt++)E(q.location+Mt,Tt/q.locationSize,rt,ft,wt*Q,(Gt+Tt/q.locationSize*Mt)*Q,st)}else{if(nt.isInstancedBufferAttribute){for(let Z=0;Z<q.locationSize;Z++)g(q.location+Z,nt.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Z=0;Z<q.locationSize;Z++)_(q.location+Z);i.bindBuffer(i.ARRAY_BUFFER,G);for(let Z=0;Z<q.locationSize;Z++)E(q.location+Z,Tt/q.locationSize,rt,ft,Tt*Q,Tt/q.locationSize*Z*Q,st)}}else if(k!==void 0){let ft=k[K];if(ft!==void 0)switch(ft.length){case 2:i.vertexAttrib2fv(q.location,ft);break;case 3:i.vertexAttrib3fv(q.location,ft);break;case 4:i.vertexAttrib4fv(q.location,ft);break;default:i.vertexAttrib1fv(q.location,ft)}}}}b()}function P(){C();for(let I in n){let D=n[I];for(let L in D){let U=D[L];for(let z in U){let X=U[z];for(let k in X)f(X[k].object),delete X[k];delete U[z]}}delete n[I]}}function T(I){if(n[I.id]===void 0)return;let D=n[I.id];for(let L in D){let U=D[L];for(let z in U){let X=U[z];for(let k in X)f(X[k].object),delete X[k];delete U[z]}}delete n[I.id]}function x(I){for(let D in n){let L=n[D];for(let U in L){let z=L[U];if(z[I.id]===void 0)continue;let X=z[I.id];for(let k in X)f(X[k].object),delete X[k];delete z[I.id]}}}function y(I){for(let D in n){let L=n[D],U=I.isInstancedMesh===!0?I.id:0,z=L[U];if(z!==void 0){for(let X in z){let k=z[X];for(let K in k)f(k[K].object),delete k[K];delete z[X]}delete L[U],Object.keys(L).length===0&&delete n[D]}}}function C(){w(),a=!0,o!==r&&(o=r,h(o.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:C,resetDefaultState:w,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:_,disableUnusedAttributes:b}}function E0(i,t,e){let n;function r(c){n=c}function o(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function l(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let p=0;p<f;p++)d+=h[p];e.update(d,n,1)}this.setMode=r,this.render=o,this.renderInstances=a,this.renderMultiDraw=l}function R0(i,t,e,n){let r;function o(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(x){return!(x!==Bn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let y=x===On&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==dn&&x!==ln&&!y&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",f=c(h);f!==h&&(Bt("WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:_,maxAttributes:g,maxVertexUniforms:b,maxVaryings:E,maxFragmentUniforms:A,maxSamples:P,samples:T}}function C0(i){let t=this,e=null,n=0,r=!1,o=!1,a=new vn,l=new Ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||r;return r=d,n=u.length,p},this.beginShadows=function(){o=!0,f(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,d){e=f(u,d,0)},this.setState=function(u,d,p){let m=u.clippingPlanes,v=u.clipIntersection,_=u.clipShadows,g=i.get(u);if(!r||m===null||m.length===0||o&&!_)o?f(null):h();else{let b=o?0:n,E=b*4,A=g.clippingState||null;c.value=A,A=f(m,d,E,p);for(let P=0;P!==E;++P)A[P]=e[P];g.clippingState=A,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(u,d,p,m){let v=u!==null?u.length:0,_=null;if(v!==0){if(_=c.value,m!==!0||_===null){let g=p+v*4,b=d.matrixWorldInverse;l.getNormalMatrix(b),(_===null||_.length<g)&&(_=new Float32Array(g));for(let E=0,A=p;E!==v;++E,A+=4)a.copy(u[E]).applyMatrix4(b,l),a.normal.toArray(_,A),_[A+3]=a.constant}c.value=_,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,_}}function U0(){return Qs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bd}u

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
	`)}function F0(){return Qs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zd}},`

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
	`)}function O0(){return Qs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${P0}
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
	`)}function B0(i){let t=new WeakMap,e=new WeakMap,n=null;function r(d,p=!1){return d==null?null:p?a(d):o(d)}function o(d){if(d&&d.isTexture){let p=d.mapping;if(p===Hr||p===Wr)if(t.has(d)){let m=t.get(d).texture;return l(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let v=new jr(m.height);return v.fromEquirectangularTexture(i,d),t.set(d,v),d.addEventListener("dispose",h),l(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,m=p===Hr||p===Wr,v=p===_i||p===Ui;if(m||v){let _=e.get(d),g=_!==void 0?_.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new fl(i)),_=m?n.fromEquirectangular(d,_):n.fromCubemap(d,_),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),_.texture;if(_!==void 0)return _.texture;{let b=d.image;return m&&b&&b.height>0||v&&b&&c(b)?(n===null&&(n=new fl(i)),_=m?n.fromEquirectangular(d):n.fromCubemap(d),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),d.addEventListener("dispose",f),_.texture):null}}}return d}function l(d,p){return p===Hr?d.mapping=_i:p===Wr&&(d.mapping=Ui),d}function c(d){let p=0,m=6;for(let v=0;v<m;v++)d[v]!==void 0&&p++;return p===m}function h(d){let p=d.target;p.removeEventListener("dispose",h);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function f(d){let p=d.target;p.removeEventListener("dispose",f);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:u}}function z0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&Wn("WebGLRenderer: "+n+" extension not supported."),r}}}function k0(i,t,e,n){let r={},o=new WeakMap,a=new FinalizationRegistry(m=>delete r[m]);function l(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let _ in m.attributes)t.remove(m.attributes[_]);m.removeEventListener("dispose",l),delete r[m.id],a.unregister(m);let v=o.get(m);v&&(t.remove(v),o.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function h(m,v){return r[v.id]!==void 0||(v.addEventListener("dispose",l),r[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function f(m){let v=m.attributes;for(let _ in v)t.update(v[_],i.ARRAY_BUFFER)}function u(m){let v=m.index,_=m.attributes.position,g=0;if(_===void 0)return;let b=v!==null?v.count:_.count-1,E=_.count>=65535?Us:Ns,A=new E(Math.ceil(b/3)*6,1),P=A.array;if(v!==null){let x=v.array;g=v.version;for(let y=0,C=0;y<b;y+=3){let w=x[y+0],I=x[y+1],D=x[y+2];P[C++]=w,P[C++]=I,P[C++]=I,P[C++]=D,P[C++]=D,P[C++]=w}}else{g=_.version;for(let x=0,y=0;x<b;x+=3){let C=x+0,w=x+1,I=x+2;P[y++]=C,P[y++]=w,P[y++]=w,P[y++]=I,P[y++]=I,P[y++]=C}}A.version=g;let T=o.get(m);T&&t.remove(T),o.set(m,A)}function d(m){let v=o.get(m);if(v){let _=m.index;_!==null&&v.version<_.version&&u(m)}else u(m);return o.get(m)}function p(){for(let m in r){let v=r[m].deref();v!==void 0&&c(v)}}return{get:h,update:f,getWireframeAttribute:d,dispose:p}}function G0(i,t,e){let n;function r(u){n=u}let o,a;function l(u){o=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,o,u*a),e.update(d,n,1)}function h(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,o,u*a,p),e.update(d,n,p))}function f(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,o,u,0,p);let v=0;for(let _=0;_<p;_++)v+=d[_];e.update(v,n,1)}this.setMode=r,this.setIndex=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=f}function V0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(o/3);break;case i.LINES:e.lines+=l*(o/2);break;case i.LINE_STRIP:e.lines+=l*(o-1);break;case i.LINE_LOOP:e.lines+=l*o;break;case i.POINTS:e.points+=l*o;break;default:Ot("WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function H0(i,t,e){let n=new WeakMap,r=new ve;function o(a,l,c){let h=a.morphTargetInfluences,f=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=f!==void 0?f.length:0,d=n.get(l);if(d===void 0||d.count!==u){let C=function(){x.dispose(),n.delete(l),l.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let p=l.morphAttributes.position!==void 0,m=l.morphAttributes.normal!==void 0,v=l.morphAttributes.color!==void 0,_=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],b=l.morphAttributes.color||[],E=0;p===!0&&(E=1),m===!0&&(E=2),v===!0&&(E=3);let A=l.attributes.position.count*E,P=1;A>t.maxTextureSize&&(P=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let T=new Float32Array(A*P*4*u),x=new vr(T,A,P,u);x.type=ln,x.needsUpdate=!0;let y=E*4;for(let w=0;w<u;w++){let I=_[w],D=g[w],L=b[w],U=A*P*4*w;for(let z=0;z<I.count;z++){let X=z*y;p===!0&&(r.fromBufferAttribute(I,z),T[U+X+0]=r.x,T[U+X+1]=r.y,T[U+X+2]=r.z,T[U+X+3]=0),m===!0&&(r.fromBufferAttribute(D,z),T[U+X+4]=r.x,T[U+X+5]=r.y,T[U+X+6]=r.z,T[U+X+7]=0),v===!0&&(r.fromBufferAttribute(L,z),T[U+X+8]=r.x,T[U+X+9]=r.y,T[U+X+10]=r.z,T[U+X+11]=L.itemSize===4?r.w:1)}}d={count:u,texture:x,size:new At(A,P)},n.set(l,d),l.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let v=0;v<h.length;v++)p+=h[v];let m=l.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:o}}function W0(i,t,e,n,r){let o=new WeakMap;function a(h){let f=r.render.frame,u=h.geometry,d=t.get(h,u);if(o.get(d)!==f&&(t.update(d),o.set(d,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),o.get(h)!==f&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),o.set(h,f))),h.isSkinnedMesh){let p=h.skeleton;o.get(p)!==f&&(p.update(),o.set(p,f))}return d}function l(){o=new WeakMap}function c(h){let f=h.target;f.removeEventListener("dispose",c),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:l}}function q0(i,t,e,n,r,o){let a=new yn(t,e,{type:i,depthBuffer:r,stencilBuffer:o,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,h=null,f=new ke;f.setAttribute("position",new le([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new le([0,2,0,0,2,0],2));let u=new ca({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new un(f,u),p=new mi(-1,1,1,-1,0,1),m=null,v=null,_=!1,g,b=null,E=[],A=!1,P=performance.now();this.setSize=function(T,x){a.setSize(T,x),l!==null&&l.setSize(T,x),c!==null&&c.setSize(T,x);for(let y=0;y<E.length;y++){let C=E[y];C.setSize&&C.setSize(T,x)}},this.setEffects=function(T){E=T,A=E.length>0&&E[0].isRenderPass===!0;let x=a.width,y=a.height;E.length>0&&l===null&&(l=new yn(x,y,{type:On,depthBuffer:!1,stencilBuffer:!1}),c=new yn(x,y,{type:On,depthBuffer:!1,stencilBuffer:!1}));let C=r===!0&&E.some(w=>w.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&h===null&&(h=new fi(x,y),o===!0&&(h.format=Kn,h.type=as)),a.dispose(),a.depthTexture=C?h:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let w=0;w<E.length;w++){let I=E[w];I.setSize&&I.setSize(x,y),C&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(h)}},this.begin=function(T,x){if(_||T.toneMapping===$n&&E.length===0)return!1;if(b=x,x!==null){let y=x.width,C=x.height;(a.width!==y||a.height!==C)&&this.setSize(y,C)}return A===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=$n,!0},this.hasRenderPass=function(){return A},this.end=function(T){T.toneMapping=g,_=!0;let x=performance.now(),y=(x-P)/1e3;P=x;let C=a,w=l;for(let I=0;I<E.length;I++){let D=E[I];D.enabled!==!1&&(D.render(T,w,C,y),D.needsSwap!==!1&&(C=w,w=w===l?c:l))}if(m!==T.outputColorSpace||v!==T.toneMapping){m=T.outputColorSpace,v=T.toneMapping,u.defines={},ie.getTransfer(m)===me&&(u.defines.SRGB_TRANSFER="");let I=X0[v];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,T.setRenderTarget(b),T.render(d,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),f.dispose(),u.dispose()}}function js(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,o=vd[r];if(o===void 0&&(o=new Float32Array(r),vd[r]=o),t!==0){n.toArray(o,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(o,l)}return o}function Ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ml(i,t){let e=yd[t];e===void 0&&(e=new Int32Array(t),yd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Y0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2fv(this.addr,t),Ve(e,t)}}function J0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;i.uniform3fv(this.addr,t),Ve(e,t)}}function $0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4fv(this.addr,t),Ve(e,t)}}function K0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,n))return;bd.set(n),i.uniformMatrix2fv(this.addr,!1,bd),Ve(e,n)}}function Q0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,n))return;Sd.set(n),i.uniformMatrix3fv(this.addr,!1,Sd),Ve(e,n)}}function j0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,n))return;Md.set(n),i.uniformMatrix4fv(this.addr,!1,Md),Ve(e,n)}}function t_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function e_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2iv(this.addr,t),Ve(e,t)}}function n_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3iv(this.addr,t),Ve(e,t)}}function i_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4iv(this.addr,t),Ve(e,t)}}function s_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function r_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2uiv(this.addr,t),Ve(e,t)}}function o_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3uiv(this.addr,t),Ve(e,t)}}function a_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4uiv(this.addr,t),Ve(e,t)}}function gl(i){return i.version===0&&(i.compareFunction=Oc,i.needsUpdate=!0),i}function l_(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let o;this.type===i.SAMPLER_2D_SHADOW?o=gl(Gd):o=kd,e.setTexture2D(t||o,r)}function c_(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Wd,r)}function h_(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let o;this.type===i.SAMPLER_CUBE_SHADOW?o=gl(Vd):o=Xd,e.setTextureCube(t||o,r)}function u_(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Hd,r)}function d_(i){switch(i){case 5126:return Y0;case 35664:return Z0;case 35665:return J0;case 35666:return $0;case 35674:return K0;case 35675:return Q0;case 35676:return j0;case 5124:case 35670:return t_;case 35667:case 35671:return e_;case 35668:case 35672:return n_;case 35669:case 35673:return i_;case 5125:return s_;case 36294:return r_;case 36295:return o_;case 36296:return a_;case 35678:case 36198:case 36298:case 36306:case 35682:return l_;case 35679:case 36299:case 36307:return c_;case 35680:case 36300:case 36308:case 36293:return h_;case 36289:case 36303:case 36311:case 36292:return u_}}function f_(i,t){i.uniform1fv(this.addr,t)}function p_(i,t){let e=js(t,this.size,2);i.uniform2fv(this.addr,e)}function m_(i,t){let e=js(t,this.size,3);i.uniform3fv(this.addr,e)}function g_(i,t){let e=js(t,this.size,4);i.uniform4fv(this.addr,e)}function __(i,t){let e=js(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function x_(i,t){let e=js(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function v_(i,t){let e=js(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function y_(i,t){i.uniform1iv(this.addr,t)}function M_(i,t){i.uniform2iv(this.addr,t)}function S_(i,t){i.uniform3iv(this.addr,t)}function b_(i,t){i.uniform4iv(this.addr,t)}function T_(i,t){i.uniform1uiv(this.addr,t)}function A_(i,t){i.uniform2uiv(this.addr,t)}function w_(i,t){i.uniform3uiv(this.addr,t)}function E_(i,t){i.uniform4uiv(this.addr,t)}function R_(i,t,e){let n=this.cache,r=t.length,o=ml(e,r);Ge(n,o)||(i.uniform1iv(this.addr,o),Ve(n,o));let a;this.type===i.SAMPLER_2D_SHADOW?a=gl(Gd):a=kd;for(let l=0;l!==r;++l)e.setTexture2D(t[l]||a,o[l])}function C_(i,t,e){let n=this.cache,r=t.length,o=ml(e,r);Ge(n,o)||(i.uniform1iv(this.addr,o),Ve(n,o));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||Wd,o[a])}function I_(i,t,e){let n=this.cache,r=t.length,o=ml(e,r);Ge(n,o)||(i.uniform1iv(this.addr,o),Ve(n,o));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=gl(Vd):a=Xd;for(let l=0;l!==r;++l)e.setTextureCube(t[l]||a,o[l])}function P_(i,t,e){let n=this.cache,r=t.length,o=ml(e,r);Ge(n,o)||(i.uniform1iv(this.addr,o),Ve(n,o));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||Hd,o[a])}function L_(i){switch(i){case 5126:return f_;case 35664:return p_;case 35665:return m_;case 35666:return g_;case 35674:return __;case 35675:return x_;case 35676:return v_;case 5124:case 35670:return y_;case 35667:case 35671:return M_;case 35668:case 35672:return S_;case 35669:case 35673:return b_;case 5125:return T_;case 36294:return A_;case 36295:return w_;case 36296:return E_;case 35678:case 36198:case 36298:case 36306:case 35682:return R_;case 35679:case 36299:case 36307:return C_;case 35680:case 36300:case 36308:case 36293:return I_;case 36289:case 36303:case 36311:case 36292:return P_}}function Td(i,t){i.seq.push(t),i.map[t.id]=t}function D_(i,t,e){let n=i.name,r=n.length;for(Yc.lastIndex=0;;){let o=Yc.exec(n),a=Yc.lastIndex,l=o[1],c=o[2]==="]",h=o[3];if(c&&(l=l|0),h===void 0||h==="["&&a+2===r){Td(e,h===void 0?new $c(l,i,t):new Kc(l,i,t));break}else{let u=e.map[l];u===void 0&&(u=new Qc(l),Td(e,u)),e=u}}}function Ad(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function F_(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let a=r;a<o;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}function O_(i){ie._getMatrix(wd,ie.workingColorSpace,i);let t=`mat3( ${wd.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case _r:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ed(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),o=(i.getShaderInfoLog(t)||"").trim();if(n&&o==="")return"";let a=/ERROR: 0:(\d+)/.exec(o);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+o+`

`+F_(i.getShaderSource(t),l)}else return o}function B_(i,t){let e=O_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function k_(i,t){let e=z_[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function G_(){ie.getLuminanceCoefficients(hl);let i=hl.x.toFixed(4),t=hl.y.toFixed(4),e=hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qr).join(`
`)}function H_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function W_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let o=i.getActiveAttrib(t,r),a=o.name,l=1;o.type===i.FLOAT_MAT2&&(l=2),o.type===i.FLOAT_MAT3&&(l=3),o.type===i.FLOAT_MAT4&&(l=4),e[a]={type:o.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function Qr(i){return i!==""}function Rd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Cd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function jc(i){return i.replace(X_,q_)}function q_(i,t){let e=$t[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return jc(e)}function Id(i){return i.replace(Y_,Z_)}function Z_(i,t,e,n){let r="";for(let o=parseInt(t);o<parseInt(e);o++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function Pd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function $_(i){return J_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Q_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":K_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function tx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":j_[i.combine]||"ENVMAP_BLENDING_NONE"}function ex(i,t,e,n){let r=i.getContext(),o=e.defines,a=e.vertexShader,l=e.fragmentShader,c=$_(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Q_(e),u=tx(e),d=V_(e),p=H_(o),m=r.createProgram(),v,_,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Qr).join(`
`),v.length>0&&(v+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Qr).join(`
`),_.length>0&&(_+=`
`)):(v=[Pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qr).join(`
`),_=[Pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$n?"#define TONE_MAPPING":"",e.toneMapping!==$n?$t.tonemapping_pars_fragment:"",e.toneMapping!==$n?k_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,B_("linearToOutputTexel",e.outputColorSpace),G_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qr).join(`
`)),a=jc(a),a=Rd(a,e),a=Cd(a,e),l=jc(l),l=Rd(l,e),l=Cd(l,e),a=Id(a),l=Id(l),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,_=["#define varying in",e.glslVersion===Bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let b=g+v+a,E=g+_+l,A=Ad(r,r.VERTEX_SHADER,b),P=Ad(r,r.FRAGMENT_SHADER,E);r.attachShader(m,A),r.attachShader(m,P),e.index0AttributeName!==void 0?r.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function T(w){if(i.debug.checkShaderErrors){let I=r.getProgramInfoLog(m)||"",D=r.getShaderInfoLog(A)||"",L=r.getShaderInfoLog(P)||"",U=I.trim(),z=D.trim(),X=L.trim(),k=!0,K=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,m,A,P);else{let q=Ed(r,A,"vertex"),nt=Ed(r,P,"fragment");Ot("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+U+`
`+q+`
`+nt)}else U!==""?Bt("WebGLProgram: Program Info Log:",U):(z===""||X==="")&&(K=!1);K&&(w.diagnostics={runnable:k,programLog:U,vertexShader:{log:z,prefix:v},fragmentShader:{log:X,prefix:_}})}r.deleteShader(A),r.deleteShader(P),x=new Ks(r,m),y=W_(r,m)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(m,N_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=U_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=A,this.fragmentShader=P,this}function ix(i){return i===Fi||i===Jr||i===$r}function sx(i,t,e,n,r,o){let a=new Ls,l=new th,c=new Set,h=[],f=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,y,C,w,I,D){let L=w.fog,U=I.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?w.environment:null,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=t.get(x.envMap||z,X),K=d[x.type],q=n.precision;x.precision!==null&&(q=n.getMaxPrecision(x.precision),q!==x.precision&&Bt("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let nt=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ft=nt!==void 0?nt.length:0,Tt=0;U.morphAttributes.position!==void 0&&(Tt=1),U.morphAttributes.normal!==void 0&&(Tt=2),U.morphAttributes.color!==void 0&&(Tt=3);let et,G,rt,Q;if(K){let yt=jn[K];et=yt.vertexShader,G=yt.fragmentShader}else{et=x.vertexShader,G=x.fragmentShader;let yt=l.getVertexShaderStage(x),Jt=l.getFragmentShaderStage(x);l.update(x,yt,Jt),rt=yt.id,Q=Jt.id}let st=i.getRenderTarget(),Z=i.state.buffers.depth.getReversed(),wt=I.isInstancedMesh===!0,Gt=I.isBatchedMesh===!0,Mt=!!x.map,Zt=!!x.matcap,ee=!!k,Wt=ee&&k.isPMREMTexture===!0,Me=!!x.aoMap,fe=!!x.lightMap,Ne=!!x.bumpMap&&x.wireframe===!1,ge=!!x.normalMap,oe=!!x.displacementMap,se=!!x.emissiveMap,Ce=!!x.metalnessMap,Le=!!x.roughnessMap,Xe=x.anisotropy>0,B=x.clearcoat>0,Ze=x.diffuseRoughness>0,pe=x.dispersion>0,_e=x.retroreflectivity>0,pt=x.iridescence>0,Be=x.sheen>0,zt=x.transmission>0,Xt=Xe&&!!x.anisotropyMap,R=B&&!!x.clearcoatMap,M=B&&!!x.clearcoatNormalMap,V=B&&!!x.clearcoatRoughnessMap,ot=Ze&&!!x.diffuseRoughnessMap,it=pt&&!!x.iridescenceMap,ut=pt&&!!x.iridescenceThicknessMap,mt=Be&&!!x.sheenColorMap,j=Be&&!!x.sheenRoughnessMap,tt=!!x.specularMap,dt=!!x.specularColorMap,Ct=!!x.specularIntensityMap,N=zt&&!!x.transmissionMap,J=zt&&!!x.thicknessMap,at=!!x.gradientMap,ct=!!x.alphaMap,xt=x.alphaTest>0,vt=!!x.alphaHash,kt=!!x.extensions,lt=$n;x.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(lt=i.toneMapping);let Yt=Wt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Dt={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:et,fragmentShader:G,defines:x.defines,customVertexShaderID:rt,customFragmentShaderID:Q,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:Gt,batchingColor:Gt&&I._colorsTexture!==null,instancing:wt,instancingColor:wt&&I.instanceColor!==null,instancingMorph:wt&&I.morphTexture!==null,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:ie.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Mt,matcap:Zt,envMap:ee,envMapMode:ee&&k.mapping,envMapPMREM:Wt,envMapMaxLod:Wt?Yt.length-1:null,envMapSize:Wt?Yt[0].width:null,aoMap:Me,lightMap:fe,bumpMap:Ne,normalMap:ge,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:ge&&x.normalMapType===Ju,normalMapTangentSpace:ge&&x.normalMapType===al,packedNormalMap:ge&&x.normalMapType===al&&ix(x.normalMap.format),metalnessMap:Ce,roughnessMap:Le,anisotropy:Xe,anisotropyMap:Xt,clearcoat:B,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:V,diffuseRoughness:Ze,diffuseRoughnessMap:ot,dispersion:pe,retroreflection:_e,iridescence:pt,iridescenceMap:it,iridescenceThicknessMap:ut,sheen:Be,sheenColorMap:mt,sheenRoughnessMap:j,specularMap:tt,specularColorMap:dt,specularIntensityMap:Ct,transmission:zt,transmissionMap:N,thicknessMap:J,gradientMap:at,opaque:x.transparent===!1&&x.blending===Zs&&x.alphaToCoverage===!1,alphaMap:ct,alphaTest:xt,alphaHash:vt,combine:x.combine,mapUv:Mt&&p(x.map.channel),aoMapUv:Me&&p(x.aoMap.channel),lightMapUv:fe&&p(x.lightMap.channel),bumpMapUv:Ne&&p(x.bumpMap.channel),normalMapUv:ge&&p(x.normalMap.channel),displacementMapUv:oe&&p(x.displacementMap.channel),emissiveMapUv:se&&p(x.emissiveMap.channel),metalnessMapUv:Ce&&p(x.metalnessMap.channel),roughnessMapUv:Le&&p(x.roughnessMap.channel),anisotropyMapUv:Xt&&p(x.anisotropyMap.channel),clearcoatMapUv:R&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:it&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&p(x.sheenRoughnessMap.channel),specularMapUv:tt&&p(x.specularMap.channel),specularColorMapUv:dt&&p(x.specularColorMap.channel),specularIntensityMapUv:Ct&&p(x.specularIntensityMap.channel),transmissionMapUv:N&&p(x.transmissionMap.channel),thicknessMapUv:J&&p(x.thicknessMap.channel),alphaMapUv:ct&&p(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ge||Xe),vertexNormals:!!U.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!U.attributes.uv&&(Mt||ct),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||U.attributes.normal===void 0&&ge===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Z,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:Tt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(yt=>yt.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,decodeVideoTexture:Mt&&x.map.isVideoTexture===!0&&ie.getTransfer(x.map.colorSpace)===me,decodeVideoTextureEmissive:se&&x.emissiveMap.isVideoTexture===!0&&ie.getTransfer(x.emissiveMap.colorSpace)===me,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===bn,flipSided:x.side===an,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:kt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&x.extensions.multiDraw===!0||Gt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Dt.vertexUv1s=c.has(1),Dt.vertexUv2s=c.has(2),Dt.vertexUv3s=c.has(3),c.clear(),Dt}function v(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)y.push(C),y.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(_(y,x),g(y,x)),y.push(x.customProgramCacheKey),y.join()}function _(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function g(x,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function b(x){let y=d[x.type],C;if(y){let w=jn[y];C=dd.clone(w.uniforms)}else C=x.uniforms;return C}function E(x,y){let C=f.get(y);return C!==void 0?++C.usedTimes:(C=new ex(i,y,x,r),h.push(C),f.set(y,C)),C}function A(x){if(--x.usedTimes===0){let y=h.indexOf(x);h[y]=h[h.length-1],h.pop(),f.delete(x.cacheKey),x.destroy()}}function P(x){l.remove(x)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:b,acquireProgram:E,releaseProgram:A,releaseShaderCache:P,programs:h,dispose:T}}function rx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function r(a,l,c){i.get(a)[l]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:o}}function ox(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ld(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Dd(){let i=[],t=0,e=[],n=[],r=[];function o(){t=0,e.length=0,n.length=0,r.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function l(d,p,m,v,_,g){let b=i[t];return b===void 0?(b={id:d.id,object:d,geometry:p,material:m,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:_,group:g},i[t]=b):(b.id=d.id,b.object=d,b.geometry=p,b.material=m,b.materialVariant=a(d),b.groupOrder=v,b.renderOrder=d.renderOrder,b.z=_,b.group=g),t++,b}function c(d,p,m,v,_,g,b){b.reversedDepth===!0&&(_=-_);let E=l(d,p,m,v,_,g);m.transmission>0?n.push(E):m.transparent===!0?r.push(E):e.push(E)}function h(d,p,m,v,_,g){let b=l(d,p,m,v,_,g);m.transmission>0?n.unshift(b):m.transparent===!0?r.unshift(b):e.unshift(b)}function f(d,p){e.length>1&&e.sort(d||ox),n.length>1&&n.sort(p||Ld),r.length>1&&r.sort(p||Ld)}function u(){for(let d=t,p=i.length;d<p;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:r,init:o,push:c,unshift:h,finish:u,sort:f}}function ax(){let i=new WeakMap;function t(n,r){let o=i.get(n),a;return o===void 0?(a=new Dd,i.set(n,[a])):r>=o.length?(a=new Dd,o.push(a)):a=o[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function lx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new qt};break;case"SpotLight":e={position:new O,direction:new O,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function cx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function ux(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function dx(i){let t=new lx,e=cx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new O,o=new ae,a=new ae;function l(h){let f=0,u=0,d=0,p=0,m=0,v=0,_=0,g=0,b=0,E=0,A=0,P=0,T=0,x=0,y=0,C=0;h.sort(ux);for(let I=0,D=h.length;I<D;I++){let L=h[I],U=L.color,z=L.intensity,X=L.distance,k=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Fi?k=L.shadow.map.texture:k=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)f+=U.r*z,u+=U.g*z,d+=U.b*z;else if(L.isSunLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,nt=e.get(L);nt.shadowIntensity=q.intensity,nt.shadowBias=q.bias,nt.shadowNormalBias=q.normalBias,nt.shadowRadius=q.radius,nt.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[m]=nt,n.sunShadowMap[m]=k;let ft=q.getViewportCount();for(let Tt=0;Tt<ft;Tt++)n.sunShadowMatrix[v+Tt]=q.getMatrix(Tt),n.sunShadowCascade[v+Tt]=q._cascadeData[Tt];v+=ft,m++}n.sun[p]=K,p++}else if(L.isDirectionalLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,nt=e.get(L);nt.shadowIntensity=q.intensity,nt.shadowBias=q.bias,nt.shadowNormalBias=q.normalBias,nt.shadowRadius=q.radius,nt.shadowMapSize=q.mapSize,n.directionalShadow[_]=nt,n.directionalShadowMap[_]=k,n.directionalShadowMatrix[_]=L.shadow.matrix,P++}n.directional[_]=K,_++}else if(L.isSpotLight){let K=t.get(L);K.position.setFromMatrixPosition(L.matrixWorld),K.color.copy(U).multiplyScalar(z),K.distance=X,K.coneCos=Math.cos(L.angle),K.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),K.decay=L.decay,n.spot[b]=K;let q=L.shadow;if(L.map&&(n.spotLightMap[y]=L.map,y++,q.updateMatrices(L),L.castShadow&&C++),n.spotLightMatrix[b]=q.matrix,L.castShadow){let nt=e.get(L);nt.shadowIntensity=q.intensity,nt.shadowBias=q.bias,nt.shadowNormalBias=q.normalBias,nt.shadowRadius=q.radius,nt.shadowMapSize=q.mapSize,n.spotShadow[b]=nt,n.spotShadowMap[b]=k,x++}b++}else if(L.isRectAreaLight){let K=t.get(L);K.color.copy(U).multiplyScalar(z),K.halfWidth.set(L.width*.5,0,0),K.halfHeight.set(0,L.height*.5,0),n.rectArea[E]=K,E++}else if(L.isPointLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),K.distance=L.distance,K.decay=L.decay,L.castShadow){let q=L.shadow,nt=e.get(L);nt.shadowIntensity=q.intensity,nt.shadowBias=q.bias,nt.shadowNormalBias=q.normalBias,nt.shadowRadius=q.radius,nt.shadowMapSize=q.mapSize,nt.shadowCameraNear=q.camera.near,nt.shadowCameraFar=q.camera.far,n.pointShadow[g]=nt,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=L.shadow.matrix,T++}n.point[g]=K,g++}else if(L.isHemisphereLight){let K=t.get(L);K.skyColor.copy(L.color).multiplyScalar(z),K.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[A]=K,A++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=d;let w=n.hash;(w.sunLength!==p||w.directionalLength!==_||w.pointLength!==g||w.spotLength!==b||w.rectAreaLength!==E||w.hemiLength!==A||w.numSunShadows!==m||w.numDirectionalShadows!==P||w.numPointShadows!==T||w.numSpotShadows!==x||w.numSpotMaps!==y)&&(n.sun.length=p,n.directional.length=_,n.spot.length=b,n.rectArea.length=E,n.point.length=g,n.hemi.length=A,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-C,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=C,w.sunLength=p,w.directionalLength=_,w.pointLength=g,w.spotLength=b,w.rectAreaLength=E,w.hemiLength=A,w.numSunShadows=m,w.numDirectionalShadows=P,w.numPointShadows=T,w.numSpotShadows=x,w.numSpotMaps=y,n.version=hx++)}function c(h,f){let u=0,d=0,p=0,m=0,v=0,_=0,g=f.matrixWorldInverse;for(let b=0,E=h.length;b<E;b++){let A=h[b];if(A.isSunLight){let P=n.sun[u];P.direction.setFromMatrixPosition(A.matrixWorld),P.direction.transformDirection(g),u++}else if(A.isDirectionalLight){let P=n.directional[d];P.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(g),d++}else if(A.isSpotLight){let P=n.spot[m];P.position.setFromMatrixPosition(A.matrixWorld),P.position.applyMatrix4(g),P.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(g),m++}else if(A.isRectAreaLight){let P=n.rectArea[v];P.position.setFromMatrixPosition(A.matrixWorld),P.position.applyMatrix4(g),a.identity(),o.copy(A.matrixWorld),o.premultiply(g),a.extractRotation(o),P.halfWidth.set(A.width*.5,0,0),P.halfHeight.set(0,A.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),v++}else if(A.isPointLight){let P=n.point[p];P.position.setFromMatrixPosition(A.matrixWorld),P.position.applyMatrix4(g),p++}else if(A.isHemisphereLight){let P=n.hemi[_];P.direction.setFromMatrixPosition(A.matrixWorld),P.direction.transformDirection(g),_++}}}return{setup:l,setupView:c,state:n}}function Nd(i){let t=new dx(i),e=[],n=[],r=[];function o(u){f.camera=u,e.length=0,n.length=0,r.length=0}function a(u){u.isLightProbeGrid?r.push(u):e.push(u)}function l(u){n.push(u)}function c(){t.setup(e),r.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function h(u){t.setupView(e,u)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:f,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:l}}function fx(i){let t=new WeakMap;function e(r,o=0){let a=t.get(r),l;return a===void 0?(l=new Nd(i),t.set(r,[l])):o>=a.length?(l=new Nd(i),a.push(l)):l=a[o],l}function n(){t=new WeakMap}return{get:e,dispose:n}}function xx(i,t,e){let n=new Ri,r=new At,o=new At,a=new ve,l=new ha,c=new ua,h={},f=e.maxTextureSize,u={[Ni]:an,[an]:Ni,[bn]:bn},d=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:px,fragmentShader:mx}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new ke;m.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new un(m,d),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=is;let g=this.type;this.render=function(T,x,y){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||T.length===0)return;this.type===wu&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=is);let C=i.getRenderTarget(),w=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),D=i.state;D.setBlending(ss),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let L=g!==this.type;L&&x.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(z=>z.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,z=T.length;U<z;U++){let X=T[U],k=X.shadow;if(k===void 0){Bt("WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);let K=k.getFrameExtents();r.multiply(K),o.copy(k.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(o.x=Math.floor(f/K.x),r.x=o.x*K.x,k.mapSize.x=o.x),r.y>f&&(o.y=Math.floor(f/K.y),r.y=o.y*K.y,k.mapSize.y=o.y));let q=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=q,k.map===null||L===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Ys){if(X.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new yn(r.x,r.y,{format:Fi,type:On,minFilter:sn,magFilter:sn,generateMipmaps:!1}),k.map.texture.name=X.name+".shadowMap",k.map.depthTexture=new fi(r.x,r.y,ln),k.map.depthTexture.name=X.name+".shadowMapDepth",k.map.depthTexture.format=Xn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ee,k.map.depthTexture.magFilter=Ee}else X.isPointLight?(k.map=new jr(r.x),k.map.depthTexture=new Ar(r.x,Fn)):(k.map=new yn(r.x,r.y),k.map.depthTexture=new fi(r.x,r.y,Fn)),k.map.depthTexture.name=X.name+".shadowMap",k.map.depthTexture.format=Xn,this.type===is?(k.map.depthTexture.compareFunction=q?Fc:Uc,k.map.depthTexture.minFilter=sn,k.map.depthTexture.magFilter=sn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ee,k.map.depthTexture.magFilter=Ee);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==r.x||k.map.height!==r.y)&&k.map.setSize(r.x,r.y);let nt=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();X.isPointLight!==!0&&k.updateMatrices(X,y);let ft=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:y.layers;for(let Tt=0;Tt<nt;Tt++){let et=k.getCamera(Tt);if(X.isPointLight){let G=k.camera,rt=k.matrix,Q=X.distance||G.far;Q!==G.far&&(G.far=Q,G.updateProjectionMatrix()),Kr.setFromMatrixPosition(X.matrixWorld),G.position.copy(Kr),Zc.copy(G.position),Zc.add(gx[Tt]),G.up.copy(_x[Tt]),G.lookAt(Zc),G.updateMatrixWorld(),rt.makeTranslation(-Kr.x,-Kr.y,-Kr.z),Ud.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Ud,G.coordinateSystem,G.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,Tt),i.clear();else{Tt===0&&(i.setRenderTarget(k.map),i.clear());let G=k.getViewport(Tt);a.set(o.x*G.x,o.y*G.y,o.x*G.z,o.y*G.w),D.viewport(a)}n=k.getFrustum(Tt),A(x,y,et,X,ft,this.type)}k.isPointLightShadow!==!0&&this.type===Ys&&b(k,y),k.needsUpdate=!1}g=this.type,_.needsUpdate=!1,i.setRenderTarget(C,w,I)};function b(T,x){let y=t.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new yn(r.x,r.y,{format:Fi,type:On}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(x,null,y,d,v,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(x,null,y,p,v,null)}function E(T,x,y,C){let w=null,I=y.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)w=I;else if(w=y.isPointLight===!0?c:l,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=w.uuid,L=x.uuid,U=h[D];U===void 0&&(U={},h[D]=U);let z=U[L];z===void 0&&(z=w.clone(),U[L]=z,x.addEventListener("dispose",P)),w=z}if(w.visible=x.visible,w.wireframe=x.wireframe,C===Ys?w.side=x.shadowSide!==null?x.shadowSide:x.side:w.side=x.shadowSide!==null?x.shadowSide:u[x.side],w.alphaMap=x.alphaMap,w.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,w.map=x.map,w.clipShadows=x.clipShadows,w.clippingPlanes=x.clippingPlanes,w.clipIntersection=x.clipIntersection,w.displacementMap=x.displacementMap,w.displacementScale=x.displacementScale,w.displacementBias=x.displacementBias,w.wireframeLinewidth=x.wireframeLinewidth,w.linewidth=x.linewidth,y.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let D=i.properties.get(w);D.light=y}return w}function A(T,x,y,C,w,I){if(T.visible===!1)return;if(T.layers.test(w)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&I===Ys)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,T.matrixWorld);let U=t.update(T),z=T.material;if(Array.isArray(z)){let X=U.groups;for(let k=0,K=X.length;k<K;k++){let q=X[k],nt=z[q.materialIndex];if(nt&&nt.visible){let ft=E(T,nt,C,I);T.onBeforeShadow(i,T,x,y,U,ft,q),i.renderBufferDirect(y,null,U,ft,T,q),T.onAfterShadow(i,T,x,y,U,ft,q)}}}else if(z.visible){let X=E(T,z,C,I);T.onBeforeShadow(i,T,x,y,U,X,null),i.renderBufferDirect(y,null,U,X,T,null),T.onAfterShadow(i,T,x,y,U,X,null)}}let L=T.children;for(let U=0,z=L.length;U<z;U++)A(L[U],x,y,C,w,I)}function P(T){T.target.removeEventListener("dispose",P);for(let y in h){let C=h[y],w=T.target.uuid;w in C&&(C[w].dispose(),delete C[w])}}}function vx(i,t){function e(){let N=!1,J=new ve,at=null,ct=new ve(0,0,0,0);return{setMask:function(xt){at!==xt&&!N&&(i.colorMask(xt,xt,xt,xt),at=xt)},setLocked:function(xt){N=xt},setClear:function(xt,vt,kt,lt,Yt){Yt===!0&&(xt*=lt,vt*=lt,kt*=lt),J.set(xt,vt,kt,lt),ct.equals(J)===!1&&(i.clearColor(xt,vt,kt,lt),ct.copy(J))},reset:function(){N=!1,at=null,ct.set(-1,0,0,0)}}}function n(){let N=!1,J=!1,at=null,ct=null,xt=null;return{setReversed:function(vt){if(J!==vt){let kt=t.get("EXT_clip_control");vt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),J=vt;let lt=xt;xt=null,this.setClear(lt)}},getReversed:function(){return J},setTest:function(vt){vt?Z(i.DEPTH_TEST):wt(i.DEPTH_TEST)},setMask:function(vt){at!==vt&&!N&&(i.depthMask(vt),at=vt)},setFunc:function(vt){if(J&&(vt=od[vt]),ct!==vt){switch(vt){case Vo:i.depthFunc(i.NEVER);break;case Ho:i.depthFunc(i.ALWAYS);break;case Wo:i.depthFunc(i.LESS);break;case Rs:i.depthFunc(i.LEQUAL);break;case Xo:i.depthFunc(i.EQUAL);break;case qo:i.depthFunc(i.GEQUAL);break;case Yo:i.depthFunc(i.GREATER);break;case Zo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=vt}},setLocked:function(vt){N=vt},setClear:function(vt){xt!==vt&&(xt=vt,J&&(vt=1-vt),i.clearDepth(vt))},reset:function(){N=!1,at=null,ct=null,xt=null,J=!1}}}function r(){let N=!1,J=null,at=null,ct=null,xt=null,vt=null,kt=null,lt=null,Yt=null;return{setTest:function(Dt){N||(Dt?Z(i.STENCIL_TEST):wt(i.STENCIL_TEST))},setMask:function(Dt){J!==Dt&&!N&&(i.stencilMask(Dt),J=Dt)},setFunc:function(Dt,yt,Jt){(at!==Dt||ct!==yt||xt!==Jt)&&(i.stencilFunc(Dt,yt,Jt),at=Dt,ct=yt,xt=Jt)},setOp:function(Dt,yt,Jt){(vt!==Dt||kt!==yt||lt!==Jt)&&(i.stencilOp(Dt,yt,Jt),vt=Dt,kt=yt,lt=Jt)},setLocked:function(Dt){N=Dt},setClear:function(Dt){Yt!==Dt&&(i.clearStencil(Dt),Yt=Dt)},reset:function(){N=!1,J=null,at=null,ct=null,xt=null,vt=null,kt=null,lt=null,Yt=null}}}let o=new e,a=new n,l=new r,c={},h=new WeakMap,f={},u={},d={},p=new WeakMap,m=[],v=null,_=!1,g=null,b=null,E=null,A=null,P=null,T=null,x=null,y=new qt(0,0,0),C=0,w=!1,I=null,D=null,L=null,U=null,z=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,K=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(q)[1]),k=K>=1):q.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),k=K>=2);let nt=null,ft={},Tt=i.getParameter(i.SCISSOR_BOX),et=i.getParameter(i.VIEWPORT),G=new ve().fromArray(Tt),rt=new ve().fromArray(et);function Q(N,J,at,ct){let xt=new Uint8Array(4),vt=i.createTexture();i.bindTexture(N,vt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<at;kt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(J+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return vt}let st={};st[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),st[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),st[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Z(i.DEPTH_TEST),a.setFunc(Rs),ge(!1),oe(pc),Z(i.CULL_FACE),fe(ss);function Z(N){f[N]!==!0&&(i.enable(N),f[N]=!0)}function wt(N){f[N]!==!1&&(i.disable(N),f[N]=!1)}function Gt(N,J){return N===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===J&&d[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),d[i.DRAW_FRAMEBUFFER]=J,d[i.READ_FRAMEBUFFER]=J,!0):d[N]===J?!1:(i.bindFramebuffer(N,J),d[N]=J,!0)}function Mt(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),d[N]||null}function Zt(N,J){let at=m,ct=!1;if(N){at=p.get(J),at===void 0&&(at=[],p.set(J,at));let xt=N.textures;if(at.length!==xt.length||at[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,kt=xt.length;vt<kt;vt++)at[vt]=i.COLOR_ATTACHMENT0+vt;at.length=xt.length,ct=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,ct=!0);ct&&i.drawBuffers(at)}function ee(N){return v!==N?(i.useProgram(N),v=N,!0):!1}let Wt={[rs]:i.FUNC_ADD,[Ru]:i.FUNC_SUBTRACT,[Cu]:i.FUNC_REVERSE_SUBTRACT};Wt[Iu]=i.MIN,Wt[Pu]=i.MAX;let Me={[Lu]:i.ZERO,[Du]:i.ONE,[Nu]:i.SRC_COLOR,[_c]:i.SRC_ALPHA,[ku]:i.SRC_ALPHA_SATURATE,[Bu]:i.DST_COLOR,[Fu]:i.DST_ALPHA,[Uu]:i.ONE_MINUS_SRC_COLOR,[xc]:i.ONE_MINUS_SRC_ALPHA,[zu]:i.ONE_MINUS_DST_COLOR,[Ou]:i.ONE_MINUS_DST_ALPHA,[Gu]:i.CONSTANT_COLOR,[Vu]:i.ONE_MINUS_CONSTANT_COLOR,[Hu]:i.CONSTANT_ALPHA,[Wu]:i.ONE_MINUS_CONSTANT_ALPHA};function fe(N,J,at,ct,xt,vt,kt,lt,Yt,Dt){if(N===ss){_===!0&&(wt(i.BLEND),_=!1);return}if(_===!1&&(Z(i.BLEND),_=!0),N!==Eu){if(N!==g||Dt!==w){if((b!==rs||P!==rs)&&(i.blendEquation(i.FUNC_ADD),b=rs,P=rs),Dt)switch(N){case Zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vr:i.blendFunc(i.ONE,i.ONE);break;case mc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ot("WebGLState: Invalid blending: ",N);break}else switch(N){case Zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mc:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gc:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",N);break}E=null,A=null,T=null,x=null,y.set(0,0,0),C=0,g=N,w=Dt}return}xt=xt||J,vt=vt||at,kt=kt||ct,(J!==b||xt!==P)&&(i.blendEquationSeparate(Wt[J],Wt[xt]),b=J,P=xt),(at!==E||ct!==A||vt!==T||kt!==x)&&(i.blendFuncSeparate(Me[at],Me[ct],Me[vt],Me[kt]),E=at,A=ct,T=vt,x=kt),(lt.equals(y)===!1||Yt!==C)&&(i.blendColor(lt.r,lt.g,lt.b,Yt),y.copy(lt),C=Yt),g=N,w=!1}function Ne(N,J){N.side===bn?wt(i.CULL_FACE):Z(i.CULL_FACE);let at=N.side===an;J&&(at=!at),ge(at),N.blending===Zs&&N.transparent===!1?fe(ss):fe(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),o.setMask(N.colorWrite);let ct=N.stencilWrite;l.setTest(ct),ct&&(l.setMask(N.stencilWriteMask),l.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),l.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ce(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ge(N){I!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),I=N)}function oe(N){N!==Tu?(Z(i.CULL_FACE),N!==D&&(N===pc?i.cullFace(i.BACK):N===Au?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):wt(i.CULL_FACE),D=N}function se(N){N!==L&&(k&&i.lineWidth(N),L=N)}function Ce(N,J,at){N?(Z(i.POLYGON_OFFSET_FILL),(U!==J||z!==at)&&(U=J,z=at,a.getReversed()&&(J=-J,at=-at),i.polygonOffset(J,at))):wt(i.POLYGON_OFFSET_FILL)}function Le(N){N?Z(i.SCISSOR_TEST):wt(i.SCISSOR_TEST)}function Xe(N){N===void 0&&(N=i.TEXTURE0+X-1),nt!==N&&(i.activeTexture(N),nt=N)}function B(N,J,at){at===void 0&&(nt===null?at=i.TEXTURE0+X-1:at=nt);let ct=ft[at];ct===void 0&&(ct={type:void 0,texture:void 0},ft[at]=ct),(ct.type!==N||ct.texture!==J)&&(nt!==at&&(i.activeTexture(at),nt=at),i.bindTexture(N,J||st[N]),ct.type=N,ct.texture=J)}function Ze(){let N=ft[nt];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function pe(){try{i.compressedTexImage2D(...arguments)}catch(N){Ot("WebGLState:",N)}}function _e(){try{i.compressedTexImage3D(...arguments)}catch(N){Ot("WebGLState:",N)}}function pt(){try{i.texSubImage2D(...arguments)}catch(N){Ot("WebGLState:",N)}}function Be(){try{i.texSubImage3D(...arguments)}catch(N){Ot("WebGLState:",N)}}function zt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Ot("WebGLState:",N)}}function Xt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Ot("WebGLState:",N)}}function R(){try{i.texStorage2D(...arguments)}catch(N){Ot("WebGLState:",N)}}function M(){try{i.texStorage3D(...arguments)}catch(N){Ot("WebGLState:",N)}}function V(){try{i.texImage2D(...arguments)}catch(N){Ot("WebGLState:",N)}}function ot(){try{i.texImage3D(...arguments)}catch(N){Ot("WebGLState:",N)}}function it(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function ut(N,J){u[N]!==J&&(i.pixelStorei(N,J),u[N]=J)}function mt(N){G.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),G.copy(N))}function j(N){rt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),rt.copy(N))}function tt(N,J){let at=h.get(J);at===void 0&&(at=new WeakMap,h.set(J,at));let ct=at.get(N);ct===void 0&&(ct=i.getUniformBlockIndex(J,N.name),i.uniformBlockBinding(J,ct,ct),at.set(N,ct))}function dt(N,J,at){let xt=h.get(J).get(N);c[xt]!==at&&(i.bindBufferBase(i.UNIFORM_BUFFER,xt,at),c[xt]=at)}function Ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},u={},nt=null,ft={},d={},c={},p=new WeakMap,m=[],v=null,_=!1,g=null,b=null,E=null,A=null,P=null,T=null,x=null,y=new qt(0,0,0),C=0,w=!1,I=null,D=null,L=null,U=null,z=null,G.set(0,0,i.canvas.width,i.canvas.height),rt.set(0,0,i.canvas.width,i.canvas.height),o.reset(),a.reset(),l.reset()}return{buffers:{color:o,depth:a,stencil:l},enable:Z,disable:wt,bindFramebuffer:Gt,getBoundFramebuffer:Mt,drawBuffers:Zt,useProgram:ee,setBlending:fe,setMaterial:Ne,setFlipSided:ge,setCullFace:oe,setLineWidth:se,setPolygonOffset:Ce,setScissorTest:Le,activeTexture:Xe,bindTexture:B,unbindTexture:Ze,compressedTexImage2D:pe,compressedTexImage3D:_e,texImage2D:V,texImage3D:ot,pixelStorei:ut,getParameter:it,updateUBOMapping:tt,uniformBlockBinding:dt,texStorage2D:R,texStorage3D:M,texSubImage2D:pt,texSubImage3D:Be,compressedTexSubImage2D:zt,compressedTexSubImage3D:Xt,scissor:mt,viewport:j,reset:Ct}}function yx(i,t,e,n,r,o,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new At,f=new WeakMap,u=new Set,d,p=new WeakMap,m=new Set,v=new FinalizationRegistry(R=>m.delete(R)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return _?new OffscreenCanvas(R,M):xr("canvas")}function b(R,M,V){let ot=1,it=Xt(R);if((it.width>V||it.height>V)&&(ot=V/Math.max(it.width,it.height)),ot<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ut=Math.floor(ot*it.width),mt=Math.floor(ot*it.height);d===void 0&&(d=g(ut,mt));let j=M?g(ut,mt):d;return j.width=ut,j.height=mt,j.getContext("2d").drawImage(R,0,0,ut,mt),Bt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+ut+"x"+mt+")."),j}else return"data"in R&&Bt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),R;return R}function E(R){return R.type===ln&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function A(R){i.generateMipmap(R)}function P(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(R,M,V,ot,it,ut=!1){if(R!==null){if(i[R]!==void 0)return i[R];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let mt;ot&&(mt=t.get("EXT_texture_norm16"),mt||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=M;if(M===i.RED&&(V===i.FLOAT&&(j=i.R32F),V===i.HALF_FLOAT&&(j=i.R16F),V===i.UNSIGNED_BYTE&&(j=i.R8),V===i.UNSIGNED_SHORT&&mt&&(j=mt.R16_EXT),V===i.SHORT&&mt&&(j=mt.R16_SNORM_EXT)),M===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.R8UI),V===i.UNSIGNED_SHORT&&(j=i.R16UI),V===i.UNSIGNED_INT&&(j=i.R32UI),V===i.BYTE&&(j=i.R8I),V===i.SHORT&&(j=i.R16I),V===i.INT&&(j=i.R32I)),M===i.RG&&(V===i.FLOAT&&(j=i.RG32F),V===i.HALF_FLOAT&&(j=i.RG16F),V===i.UNSIGNED_BYTE&&(j=i.RG8),V===i.UNSIGNED_SHORT&&mt&&(j=mt.RG16_EXT),V===i.SHORT&&mt&&(j=mt.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RG8UI),V===i.UNSIGNED_SHORT&&(j=i.RG16UI),V===i.UNSIGNED_INT&&(j=i.RG32UI),V===i.BYTE&&(j=i.RG8I),V===i.SHORT&&(j=i.RG16I),V===i.INT&&(j=i.RG32I)),M===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGB8UI),V===i.UNSIGNED_SHORT&&(j=i.RGB16UI),V===i.UNSIGNED_INT&&(j=i.RGB32UI),V===i.BYTE&&(j=i.RGB8I),V===i.SHORT&&(j=i.RGB16I),V===i.INT&&(j=i.RGB32I)),M===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),V===i.UNSIGNED_INT&&(j=i.RGBA32UI),V===i.BYTE&&(j=i.RGBA8I),V===i.SHORT&&(j=i.RGBA16I),V===i.INT&&(j=i.RGBA32I)),M===i.RGB&&(V===i.UNSIGNED_SHORT&&mt&&(j=mt.RGB16_EXT),V===i.SHORT&&mt&&(j=mt.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),M===i.RGBA){let tt=ut?_r:ie.getTransfer(it);V===i.FLOAT&&(j=i.RGBA32F),V===i.HALF_FLOAT&&(j=i.RGBA16F),V===i.UNSIGNED_BYTE&&(j=tt===me?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&mt&&(j=mt.RGBA16_EXT),V===i.SHORT&&mt&&(j=mt.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(R,M){let V;return R?M===null||M===Fn||M===as?V=i.DEPTH24_STENCIL8:M===ln?V=i.DEPTH32F_STENCIL8:M===Js&&(V=i.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Fn||M===as?V=i.DEPTH_COMPONENT24:M===ln?V=i.DEPTH_COMPONENT32F:M===Js&&(V=i.DEPTH_COMPONENT16),V}function y(R,M){return E(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ee&&R.minFilter!==sn?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function C(R){let M=new WeakRef(R);n.get(R).__ref=M,m.add(M),v.register(R,M,M)}function w(R){let M=n.get(R).__ref;M!==void 0&&(m.delete(M),v.unregister(M))}function I(R){L(R.target)}function D(R){U(R.target)}function L(R){R.removeEventListener("dispose",I),w(R),X(R),R.isVideoTexture&&f.delete(R),R.isHTMLTexture&&u.delete(R)}function U(R){R.removeEventListener("dispose",D),w(R),K(R)}function z(){for(let R of m){let M=R.deref();M!==void 0&&(M.isRenderTarget===!0?U(M):L(M))}m.clear(),u.clear()}function X(R){let M=n.get(R);if(M.__webglInit===void 0)return;let V=R.source,ot=p.get(V);if(ot){let it=ot[M.__cacheKey];it.usedTimes--,it.usedTimes===0&&k(R),Object.keys(ot).length===0&&p.delete(V)}n.remove(R)}function k(R){let M=n.get(R);i.deleteTexture(M.__webglTexture);let V=R.source,ot=p.get(V);delete ot[M.__cacheKey],a.memory.textures--}function K(R){let M=n.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();let V=R.depthTexture;if(V&&V.renderTarget===R&&L(V),R.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(M.__webglFramebuffer[it]))for(let ut=0;ut<M.__webglFramebuffer[it].length;ut++)i.deleteFramebuffer(M.__webglFramebuffer[it][ut]);else i.deleteFramebuffer(M.__webglFramebuffer[it]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[it])}else{if(Array.isArray(M.__webglFramebuffer))for(let it=0;it<M.__webglFramebuffer.length;it++)i.deleteFramebuffer(M.__webglFramebuffer[it]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let it=0;it<M.__webglColorRenderbuffer.length;it++)M.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[it]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ot=R.textures;for(let it=0,ut=ot.length;it<ut;it++){let mt=n.get(ot[it]);mt.__webglTexture&&(i.deleteTexture(mt.__webglTexture),a.memory.textures--),n.remove(ot[it])}n.remove(R)}let q=0;function nt(){q=0}function ft(){return q}function Tt(R){q=R}function et(){let R=q;return R>=r.maxTextures&&Bt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),q+=1,R}function G(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function rt(R,M){let V=n.get(R);if(R.isVideoTexture&&Be(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){let ot=R.image;if(ot===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(V,R,M);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+M)}function Q(R,M){let V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){fe(V,R,M);return}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+M)}function st(R,M){let V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){fe(V,R,M);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+M)}function Z(R,M){let V=n.get(R);if(R.version>0&&V.__version!==R.version){Ne(V,R,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+M)}let wt={[Jo]:i.REPEAT,[Hn]:i.CLAMP_TO_EDGE,[$o]:i.MIRRORED_REPEAT},Gt={[Ee]:i.NEAREST,[ba]:i.NEAREST_MIPMAP_NEAREST,[Rc]:i.NEAREST_MIPMAP_LINEAR,[sn]:i.LINEAR,[Yu]:i.LINEAR_MIPMAP_NEAREST,[os]:i.LINEAR_MIPMAP_LINEAR},Mt={[Ku]:i.NEVER,[Oc]:i.ALWAYS,[Qu]:i.LESS,[Uc]:i.LEQUAL,[ju]:i.EQUAL,[Fc]:i.GEQUAL,[td]:i.GREATER,[ed]:i.NOTEQUAL};function Zt(R,M){let V=M.magFilter,ot=M.minFilter;if(M.type===ln&&M.format!==Xn&&M.format!==Kn&&t.has("OES_texture_float_linear")===!1&&((V!==Ee||ot!==Ee&&ot!==ba)&&Wn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Ee,ot=ot!==Ee&&ot!==sn&&M.mipmaps.length>0?ba:Ee),i.texParameteri(R,i.TEXTURE_WRAP_S,wt[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,wt[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,wt[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Gt[V]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Gt[ot]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Mt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ee||M.minFilter!==Rc&&M.minFilter!==os||M.type===ln&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ee(R,M){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",I),C(M));let ot=M.source,it=p.get(ot);it===void 0&&(it={},p.set(ot,it));let ut=G(M);if(ut!==R.__cacheKey){it[ut]===void 0&&(it[ut]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),it[ut].usedTimes++;let mt=it[R.__cacheKey];mt!==void 0&&(it[R.__cacheKey].usedTimes--,mt.usedTimes===0&&k(M)),R.__cacheKey=ut,R.__webglTexture=it[ut].texture}return V}function Wt(R,M,V){return Math.floor(Math.floor(R/V)/M)}function Me(R,M,V,ot){let ut=R.updateRanges;if(ut.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,V,ot,M.data);else{ut.sort((Ct,N)=>Ct.start-N.start);let mt=0;for(let Ct=1;Ct<ut.length;Ct++){let N=ut[mt],J=ut[Ct],at=N.start+N.count,ct=Wt(J.start,M.width,4),xt=Wt(N.start,M.width,4);J.start<=at+1&&ct===xt&&Wt(J.start+J.count-1,M.width,4)===ct?N.count=Math.max(N.count,J.start+J.count-N.start):(++mt,ut[mt]=J)}ut.length=mt+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Ct=0,N=ut.length;Ct<N;Ct++){let J=ut[Ct],at=Math.floor(J.start/4),ct=Math.ceil(J.count/4),xt=at%M.width,vt=Math.floor(at/M.width),kt=ct,lt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(i.TEXTURE_2D,0,xt,vt,kt,lt,V,ot,M.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt)}}function fe(R,M,V){let ot=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ot=i.TEXTURE_3D);let it=ee(R,M),ut=M.source;e.bindTexture(ot,R.__webglTexture,i.TEXTURE0+V);let mt=n.get(ut);if(ut.version!==mt.__version||it===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let lt=ie.getPrimaries(ie.workingColorSpace),Yt=M.colorSpace===xi?null:ie.getPrimaries(M.colorSpace),Dt=M.colorSpace===xi||lt===Yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let tt=b(M.image,!1,r.maxTextureSize);tt=zt(M,tt);let dt=o.convert(M.format,M.colorSpace),Ct=o.convert(M.type),N=T(M.internalFormat,dt,Ct,M.normalized,M.colorSpace,M.isVideoTexture);Zt(ot,M);let J,at=M.mipmaps,ct=M.isVideoTexture!==!0,xt=mt.__version===void 0||it===!0,vt=ut.dataReady,kt=y(M,tt);if(M.isDepthTexture)N=x(M.format===Kn,M.type),xt&&(ct?e.texStorage2D(i.TEXTURE_2D,1,N,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,N,tt.width,tt.height,0,dt,Ct,null));else if(M.isDataTexture)if(at.length>0){ct&&xt&&e.texStorage2D(i.TEXTURE_2D,kt,N,at[0].width,at[0].height);for(let lt=0,Yt=at.length;lt<Yt;lt++)J=at[lt],ct?vt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,J.width,J.height,dt,Ct,J.data):e.texImage2D(i.TEXTURE_2D,lt,N,J.width,J.height,0,dt,Ct,J.data);M.generateMipmaps=!1}else ct?(xt&&e.texStorage2D(i.TEXTURE_2D,kt,N,tt.width,tt.height),vt&&Me(M,tt,dt,Ct)):e.texImage2D(i.TEXTURE_2D,0,N,tt.width,tt.height,0,dt,Ct,tt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ct&&xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,N,at[0].width,at[0].height,tt.depth);for(let lt=0,Yt=at.length;lt<Yt;lt++)if(J=at[lt],M.format!==Bn)if(dt!==null)if(ct){if(vt)if(M.layerUpdates.size>0){let Dt=Xc(J.width,J.height,M.format,M.type);for(let yt of M.layerUpdates){let Jt=J.data.subarray(yt*Dt/J.data.BYTES_PER_ELEMENT,(yt+1)*Dt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,yt,J.width,J.height,1,dt,Jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,J.width,J.height,tt.depth,dt,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,N,J.width,J.height,tt.depth,0,J.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,J.width,J.height,tt.depth,dt,Ct,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,N,J.width,J.height,tt.depth,0,dt,Ct,J.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ct&&xt&&e.texStorage2D(i.TEXTURE_2D,kt,N,at[0].width,at[0].height);for(let lt=0,Yt=at.length;lt<Yt;lt++)J=at[lt],M.format!==Bn?dt!==null?ct?vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,J.width,J.height,dt,J.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,N,J.width,J.height,0,J.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?vt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,J.width,J.height,dt,Ct,J.data):e.texImage2D(i.TEXTURE_2D,lt,N,J.width,J.height,0,dt,Ct,J.data)}else if(M.isDataArrayTexture)if(ct){if(xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,N,tt.width,tt.height,tt.depth),vt)if(M.layerUpdates.size>0){let lt=Xc(tt.width,tt.height,M.format,M.type);for(let Yt of M.layerUpdates){let Dt=tt.data.subarray(Yt*lt/tt.data.BYTES_PER_ELEMENT,(Yt+1)*lt/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Yt,tt.width,tt.height,1,dt,Ct,Dt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,dt,Ct,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,tt.width,tt.height,tt.depth,0,dt,Ct,tt.data);else if(M.isData3DTexture)ct?(xt&&e.texStorage3D(i.TEXTURE_3D,kt,N,tt.width,tt.height,tt.depth),vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,dt,Ct,tt.data)):e.texImage3D(i.TEXTURE_3D,0,N,tt.width,tt.height,tt.depth,0,dt,Ct,tt.data);else if(M.isFramebufferTexture){if(xt)if(ct)e.texStorage2D(i.TEXTURE_2D,kt,N,tt.width,tt.height);else{let lt=tt.width,Yt=tt.height;for(let Dt=0;Dt<kt;Dt++)e.texImage2D(i.TEXTURE_2D,Dt,N,lt,Yt,0,dt,Ct,null),lt>>=1,Yt>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let lt=i.canvas;if(lt.getAttribute("content")!=="drawable"&&lt.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==lt){lt.appendChild(tt),u.add(M),lt.onpaint=Jt=>{let Ue=Jt.changedElements;for(let In of u)Ue.includes(In.image)&&(In.needsUpdate=!0)},lt.requestPaint();return}let Yt;try{Yt=lt.getElementImageDefaultSize(tt)}catch(Jt){if(Jt.name!=="InvalidStateError")throw Jt;lt.requestPaint();return}let Dt=Math.ceil(Yt.width),yt=Math.ceil(Yt.height);if(Dt===0||yt===0)return;(xt||R.__width!==Dt||R.__height!==yt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Dt,yt,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Dt,R.__height=yt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,tt,{width:Dt,height:yt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(at.length>0){if(ct&&xt){let lt=Xt(at[0]);e.texStorage2D(i.TEXTURE_2D,kt,N,lt.width,lt.height)}for(let lt=0,Yt=at.length;lt<Yt;lt++)J=at[lt],ct?vt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,dt,Ct,J):e.texImage2D(i.TEXTURE_2D,lt,N,dt,Ct,J);M.generateMipmaps=!1}else if(ct){if(xt){let lt=Xt(tt);e.texStorage2D(i.TEXTURE_2D,kt,N,lt.width,lt.height)}vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,Ct,tt)}else e.texImage2D(i.TEXTURE_2D,0,N,dt,Ct,tt);E(M)&&M.mipmapsAutoUpdate===!0&&A(ot),mt.__version=ut.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Ne(R,M,V){if(M.image.length!==6)return;let ot=ee(R,M),it=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+V);let ut=n.get(it);if(it.version!==ut.__version||ot===!0){e.activeTexture(i.TEXTURE0+V);let mt=ie.getPrimaries(ie.workingColorSpace),j=M.colorSpace===xi?null:ie.getPrimaries(M.colorSpace),tt=M.colorSpace===xi||mt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let dt=M.isCompressedTexture||M.image[0].isCompressedTexture,Ct=M.image[0]&&M.image[0].isDataTexture,N=[];for(let yt=0;yt<6;yt++)!dt&&!Ct?N[yt]=b(M.image[yt],!0,r.maxCubemapSize):N[yt]=Ct?M.image[yt].image:M.image[yt],N[yt]=zt(M,N[yt]);let J=N[0],at=o.convert(M.format,M.colorSpace),ct=o.convert(M.type),xt=T(M.internalFormat,at,ct,M.normalized,M.colorSpace),vt=M.isVideoTexture!==!0,kt=ut.__version===void 0||ot===!0,lt=it.dataReady,Yt=y(M,J);Zt(i.TEXTURE_CUBE_MAP,M);let Dt;if(M.isDepthTexture){if(xt=x(M.format===Kn,M.type),kt)if(vt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,xt,J.width,J.height);else for(let yt=0;yt<6;yt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,xt,J.width,J.height,0,at,ct,null)}else if(dt){vt&&kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,xt,J.width,J.height);for(let yt=0;yt<6;yt++){Dt=N[yt].mipmaps;for(let Jt=0;Jt<Dt.length;Jt++){let Ue=Dt[Jt];M.format!==Bn?at!==null?vt?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Jt,0,0,Ue.width,Ue.height,at,Ue.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Jt,xt,Ue.width,Ue.height,0,Ue.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Jt,0,0,Ue.width,Ue.height,at,ct,Ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Jt,xt,Ue.width,Ue.height,0,at,ct,Ue.data)}}}else{if(Dt=M.mipmaps,vt&&kt){Dt.length>0&&Yt++;let yt=Xt(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,xt,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(Ct){vt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,N[yt].width,N[yt].height,at,ct,N[yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,xt,N[yt].width,N[yt].height,0,at,ct,N[yt].data);for(let Jt=0;Jt<Dt.length;Jt++){let In=Dt[Jt].image[yt].image;vt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Jt+1,0,0,In.width,In.height,at,ct,In.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Jt+1,xt,In.width,In.height,0,at,ct,In.data)}}else{vt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,at,ct,N[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,xt,at,ct,N[yt]);for(let Jt=0;Jt<Dt.length;Jt++){let Ue=Dt[Jt];vt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Jt+1,0,0,at,ct,Ue.image[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Jt+1,xt,at,ct,Ue.image[yt])}}}E(M)&&M.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),ut.__version=it.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ge(R,M,V,ot,it,ut){let mt=o.convert(V.format,V.colorSpace),j=o.convert(V.type),tt=T(V.internalFormat,mt,j,V.normalized,V.colorSpace),dt=n.get(M),Ct=n.get(V);if(Ct.__renderTarget=M,!dt.__hasExternalTextures){let N=Math.max(1,M.width>>ut),J=Math.max(1,M.height>>ut);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,ut,tt,N,J,M.depth,0,mt,j,null):e.texImage2D(it,ut,tt,N,J,0,mt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),pt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,it,Ct.__webglTexture,0,_e(M)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,it,Ct.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(R,M,V){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){let ot=M.depthTexture,it=ot&&ot.isDepthTexture?ot.type:null,ut=x(M.stencilBuffer,it),mt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pt(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(M),ut,M.width,M.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(M),ut,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ut,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,R)}else{let ot=M.textures;for(let it=0;it<ot.length;it++){let ut=ot[it],mt=o.convert(ut.format,ut.colorSpace),j=o.convert(ut.type),tt=T(ut.internalFormat,mt,j,ut.normalized,ut.colorSpace);pt(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(M),tt,M.width,M.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(M),tt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,tt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function se(R,M,V){let ot=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(M.depthTexture);it.__renderTarget=M;let ut=ot?M.depthTexture.image[0]:M.depthTexture.image;(!it.__webglTexture||ut.width!==M.width||ut.height!==M.height)&&(ut.width=M.width,ut.height=M.height,M.depthTexture.needsUpdate=!0),ot?Z(M.depthTexture,0):rt(M.depthTexture,0);let mt=it.__webglTexture,j=_e(M),tt=ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,dt=M.depthTexture.format===Kn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Xn)pt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,tt,mt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,dt,tt,mt,0);else if(M.depthTexture.format===Kn)pt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,tt,mt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,dt,tt,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ce(R){let M=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let ot=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ot){let it=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ot.removeEventListener("dispose",it)};ot.addEventListener("dispose",it),M.__depthDisposeCallback=it}M.__boundDepthTexture=ot}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(V)for(let ot=0;ot<6;ot++)se(M.__webglFramebuffer[ot],R,ot);else R.texture.mipmaps.length>0?se(M.__webglFramebuffer[0],R,0):se(M.__webglFramebuffer,R,0);else if(V){M.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ot]),M.__webglDepthbuffer[ot]===void 0)M.__webglDepthbuffer[ot]=i.createRenderbuffer(),oe(M.__webglDepthbuffer[ot],R,!1);else{let it=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=M.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,ut)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),oe(M.__webglDepthbuffer,R,!1);else{let it=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,ut)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(R,M,V){let ot=n.get(R);M!==void 0&&ge(ot.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Ce(R)}function Xe(R){let M=R.texture,V=n.get(R),ot=n.get(M);R.addEventListener("dispose",D),C(R);let it=R.textures,ut=R.isWebGLCubeRenderTarget===!0,mt=it.length>1;if(mt||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=M.version,a.memory.textures++),ut){V.__webglFramebuffer=[];for(let j=0;j<6;j++)if(M.mipmaps.length>0){V.__webglFramebuffer[j]=[];for(let tt=0;tt<M.mipmaps.length;tt++)V.__webglFramebuffer[j][tt]=i.createFramebuffer()}else V.__webglFramebuffer[j]=i.createFramebuffer()}else{if(M.mipmaps.length>0){V.__webglFramebuffer=[];for(let j=0;j<M.mipmaps.length;j++)V.__webglFramebuffer[j]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(mt)for(let j=0,tt=it.length;j<tt;j++){let dt=n.get(it[j]);dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&pt(R)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let j=0;j<it.length;j++){let tt=it[j];V.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[j]);let dt=o.convert(tt.format,tt.colorSpace),Ct=o.convert(tt.type),N=T(tt.internalFormat,dt,Ct,tt.normalized,tt.colorSpace,R.isXRRenderTarget===!0),J=_e(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,N,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,V.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),oe(V.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),Zt(i.TEXTURE_CUBE_MAP,M);for(let j=0;j<6;j++)if(M.mipmaps.length>0)for(let tt=0;tt<M.mipmaps.length;tt++)ge(V.__webglFramebuffer[j][tt],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,tt);else ge(V.__webglFramebuffer[j],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);E(M)?A(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let j=0,tt=it.length;j<tt;j++){let dt=it[j],Ct=n.get(dt),N=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(N=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,Ct.__webglTexture),Zt(N,dt),ge(V.__webglFramebuffer,R,dt,i.COLOR_ATTACHMENT0+j,N,0),E(dt)&&A(N)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,ot.__webglTexture),Zt(j,M),M.mipmaps.length>0)for(let tt=0;tt<M.mipmaps.length;tt++)ge(V.__webglFramebuffer[tt],R,M,i.COLOR_ATTACHMENT0,j,tt);else ge(V.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,j,0);E(M)?A(j):M.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Ce(R)}function B(R){let M=R.textures;for(let V=0,ot=M.length;V<ot;V++){let it=M[V];if(E(it)&&it.mipmapsAutoUpdate===!0){let ut=P(R),mt=n.get(it).__webglTexture;e.bindTexture(ut,mt),A(ut),e.unbindTexture()}}}let Ze=[];function pe(R){if(R.samples>0){if(pt(R)===!1){let M=R.textures,V=R.width,ot=R.height,it=i.COLOR_BUFFER_BIT,ut=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=n.get(R),j=M.length>1;if(j)for(let dt=0;dt<M.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let dt=0;dt<M.length;dt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,mt.__webglColorRenderbuffer[dt]);let Ct=n.get(M[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ct,0)}i.blitFramebuffer(0,0,V,ot,0,0,V,ot,it,i.NEAREST),c===!0&&(Ze.length=0,Ze.push(i.COLOR_ATTACHMENT0+dt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ze.push(ut),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ze))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let dt=0;dt<M.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,mt.__webglColorRenderbuffer[dt]);let Ct=n.get(M[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,Ct,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function _e(R){return Math.min(r.maxSamples,R.samples)}function pt(R){let M=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Be(R){let M=a.render.frame;f.get(R)!==M&&(f.set(R,M),R.update())}function zt(R,M){let V=R.colorSpace,ot=R.format,it=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==gr&&V!==xi&&(ie.getTransfer(V)===me?(ot!==Bn||it!==dn)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",V)),M}function Xt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=et,this.resetTextureUnits=nt,this.getTextureUnits=ft,this.setTextureUnits=Tt,this.setTexture2D=rt,this.setTexture2DArray=Q,this.setTexture3D=st,this.setTextureCube=Z,this.rebindTextures=Le,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=pt,this.dispose=z}function Mx(i,t){function e(n,r=xi){let o,a=ie.getTransfer(r);if(n===dn)return i.UNSIGNED_BYTE;if(n===Aa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Cc)return i.BYTE;if(n===Ic)return i.SHORT;if(n===Js)return i.UNSIGNED_SHORT;if(n===Ta)return i.INT;if(n===Fn)return i.UNSIGNED_INT;if(n===ln)return i.FLOAT;if(n===On)return i.HALF_FLOAT;if(n===Dc)return i.ALPHA;if(n===Nc)return i.RGB;if(n===Bn)return i.RGBA;if(n===Xn)return i.DEPTH_COMPONENT;if(n===Kn)return i.DEPTH_STENCIL;if(n===Ea)return i.RED;if(n===Ra)return i.RED_INTEGER;if(n===Fi)return i.RG;if(n===Ca)return i.RG_INTEGER;if(n===Ia)return i.RGBA_INTEGER;if(n===Xr||n===qr||n===Yr||n===Zr)if(a===me)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Xr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Xr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pa||n===La||n===Da||n===Na)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Pa)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===La)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Da)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Na)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ua||n===Fa||n===Oa||n===Ba||n===za||n===Jr||n===ka)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Ua||n===Fa)return a===me?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Oa)return a===me?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ba)return o.COMPRESSED_R11_EAC;if(n===za)return o.COMPRESSED_SIGNED_R11_EAC;if(n===Jr)return o.COMPRESSED_RG11_EAC;if(n===ka)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ga||n===Va||n===Ha||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ja||n===$a||n===Ka||n===Qa||n===ja||n===tl)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Ga)return a===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Va)return a===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ha)return a===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wa)return a===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xa)return a===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qa)return a===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ya)return a===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Za)return a===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ja)return a===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$a)return a===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ka)return a===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qa)return a===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ja)return a===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tl)return a===me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===el||n===nl||n===il)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===el)return a===me?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===il)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sl||n===rl||n===$r||n===ol)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===sl)return o.COMPRESSED_RED_RGTC1_EXT;if(n===rl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$r)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ol)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function Ax(i,t){function e(_,g){_.matrixAutoUpdate===!0&&_.updateMatrix(),g.value.copy(_.matrix)}function n(_,g){g.color.getRGB(_.fogColor.value,Vc(i)),g.isFog?(_.fogNear.value=g.near,_.fogFar.value=g.far):g.isFogExp2&&(_.fogDensity.value=g.density)}function r(_,g,b,E,A){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?o(_,g):g.isMeshLambertMaterial?(o(_,g),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(o(_,g),u(_,g)):g.isMeshPhongMaterial?(o(_,g),f(_,g),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(o(_,g),d(_,g),g.isMeshPhysicalMaterial&&p(_,g,A)):g.isMeshMatcapMaterial?(o(_,g),m(_,g)):g.isMeshDepthMaterial?o(_,g):g.isMeshDistanceMaterial?(o(_,g),v(_,g)):g.isMeshNormalMaterial?o(_,g):g.isLineBasicMaterial?(a(_,g),g.isLineDashedMaterial&&l(_,g)):g.isPointsMaterial?c(_,g,b,E):g.isSpriteMaterial?h(_,g):g.isShadowMaterial?(_.color.value.copy(g.color),_.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function o(_,g){_.opacity.value=g.opacity,g.color&&_.diffuse.value.copy(g.color),g.emissive&&_.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(_.map.value=g.map,e(g.map,_.mapTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,e(g.alphaMap,_.alphaMapTransform)),g.bumpMap&&(_.bumpMap.value=g.bumpMap,e(g.bumpMap,_.bumpMapTransform),_.bumpScale.value=g.bumpScale,g.side===an&&(_.bumpScale.value*=-1)),g.normalMap&&(_.normalMap.value=g.normalMap,e(g.normalMap,_.normalMapTransform),_.normalScale.value.copy(g.normalScale),g.side===an&&_.normalScale.value.negate()),g.displacementMap&&(_.displacementMap.value=g.displacementMap,e(g.displacementMap,_.displacementMapTransform),_.displacementScale.value=g.displacementScale,_.displacementBias.value=g.displacementBias),g.emissiveMap&&(_.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,_.emissiveMapTransform)),g.specularMap&&(_.specularMap.value=g.specularMap,e(g.specularMap,_.specularMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest);let b=t.get(g),E=b.envMap,A=b.envMapRotation;E&&(_.envMap.value=E,_.envMapRotation.value.setFromMatrix4(Tx.makeRotationFromEuler(A)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(qd),_.reflectivity.value=g.reflectivity,_.ior.value=g.ior,_.refractionRatio.value=g.refractionRatio),g.lightMap&&(_.lightMap.value=g.lightMap,_.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,_.lightMapTransform)),g.aoMap&&(_.aoMap.value=g.aoMap,_.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,_.aoMapTransform))}function a(_,g){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,g.map&&(_.map.value=g.map,e(g.map,_.mapTransform))}function l(_,g){_.dashSize.value=g.dashSize,_.totalSize.value=g.dashSize+g.gapSize,_.scale.value=g.scale}function c(_,g,b,E){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,_.size.value=g.size*b,_.scale.value=E*.5,g.map&&(_.map.value=g.map,e(g.map,_.uvTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,e(g.alphaMap,_.alphaMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest)}function h(_,g){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,_.rotation.value=g.rotation,g.map&&(_.map.value=g.map,e(g.map,_.mapTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,e(g.alphaMap,_.alphaMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest)}function f(_,g){_.specular.value.copy(g.specular),_.shininess.value=Math.max(g.shininess,1e-4)}function u(_,g){g.gradientMap&&(_.gradientMap.value=g.gradientMap)}function d(_,g){_.metalness.value=g.metalness,g.metalnessMap&&(_.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,_.metalnessMapTransform)),_.roughness.value=g.roughness,g.roughnessMap&&(_.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,_.roughnessMapTransform)),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)}function p(_,g,b){_.ior.value=g.ior,g.diffuseRoughness>0&&(_.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),g.sheen>0&&(_.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),_.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(_.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,_.sheenColorMapTransform)),g.sheenRoughnessMap&&(_.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,_.sheenRoughnessMapTransform))),g.clearcoat>0&&(_.clearcoat.value=g.clearcoat,_.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(_.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,_.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(_.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===an&&_.clearcoatNormalScale.value.negate())),g.dispersion>0&&(_.dispersion.value=g.dispersion),g.retroreflectivity>0&&(_.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(_.iridescence.value=g.iridescence,_.iridescenceIOR.value=g.iridescenceIOR,_.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(_.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,_.iridescenceMapTransform)),g.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),g.transmission>0&&(_.transmission.value=g.transmission,_.transmissionSamplerMap.value=b.texture,_.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(_.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,_.transmissionMapTransform)),_.thickness.value=g.thickness,g.thicknessMap&&(_.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=g.attenuationDistance,_.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(_.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(_.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=g.specularIntensity,_.specularColor.value.copy(g.specularColor),g.specularColorMap&&(_.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,_.specularColorMapTransform)),g.specularIntensityMap&&(_.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,_.specularIntensityMapTransform))}function m(_,g){g.matcap&&(_.matcap.value=g.matcap)}function v(_,g){let b=t.get(g).light;_.referencePosition.value.setFromMatrixPosition(b.matrixWorld),_.nearDistance.value=b.shadow.camera.near,_.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function wx(i,t,e,n){let r={},o={};function a(b,E){let A=E.program;n.uniformBlockBinding(b,A,r[b.id])}function l(b,E){let A=r[b.id];A===void 0&&(m(b),A=c(b),r[b.id]=A,b.addEventListener("dispose",_));let P=E.program;n.updateUBOMapping(b,P);let T=t.render.frame;o[b.id]!==T&&(h(b),o[b.id]=T)}function c(b){let E=i.createBuffer(),A=b.__size,P=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,A,P),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function h(b){let E=r[b.id],A=b.uniforms,P=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let T=0,x=A.length;T<x;T++){let y=A[T];if(Array.isArray(y))for(let C=0,w=y.length;C<w;C++)f(y[C],T,C,P);else f(y,T,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,E,A,P){if(d(b,E,A,P)===!0){let T=b.__offset,x=b.value;if(Array.isArray(x)){let y=0;for(let C=0;C<x.length;C++){let w=x[C],I=v(w,!0);u(w,b.__data,y),y+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,b.__data)}}function u(b,E,A){typeof b=="number"||typeof b=="boolean"?E[A]=b:b.isMatrix3?(E[A]=b.elements[0],E[A+1]=b.elements[1],E[A+2]=b.elements[2],E[A+3]=0,E[A+4]=b.elements[3],E[A+5]=b.elements[4],E[A+6]=b.elements[5],E[A+7]=0,E[A+8]=b.elements[6],E[A+9]=b.elements[7],E[A+10]=b.elements[8],E[A+11]=0):ArrayBuffer.isView(b)?E.set(b.subarray(0,E.length-A),A):b.toArray(E,A)}function d(b,E,A,P){let T=b.value,x=E+"_"+A;if(Array.isArray(T)){P[x]===void 0&&(P[x]=[]);let y=P[x],C=!1;for(let w=0;w<T.length;w++)p(T[w],y,w)===!0&&(C=!0);return C}return p(T,P,x)}function p(b,E,A){if(E[A]===void 0)return typeof b=="number"||typeof b=="boolean"?E[A]=b:ArrayBuffer.isView(b)?E[A]=b.slice():E[A]=b.clone(),!0;{let P=E[A];if(typeof b=="number"||typeof b=="boolean"){if(P!==b)return E[A]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(P.equals(b)===!1)return P.copy(b),!0}}return!1}function m(b){let E=b.uniforms,A=0,P=16;for(let x=0,y=E.length;x<y;x++){let C=Array.isArray(E[x])?E[x]:[E[x]];for(let w=0,I=C.length;w<I;w++){let D=C[w],L=Array.isArray(D.value)?D.value:[D.value],U=Array.isArray(E[x])||Array.isArray(D.value),z=A;for(let k=0,K=L.length;k<K;k++){let q=L[k],nt=v(q,U),ft=A%P,Tt=ft%nt.boundary,et=ft+Tt;A+=Tt,et!==0&&P-et<nt.storage&&(A+=P-et),k===0&&(z=A),A+=nt.storage}let X=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new X((A-z)/Float32Array.BYTES_PER_ELEMENT),D.__offset=z}}let T=A%P;return T>0&&(A+=P-T),b.__size=A,b.__cache={},this}function v(b,E){let A={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(A.boundary=4,A.storage=4):b.isVector2?(A.boundary=8,A.storage=8):b.isVector3||b.isColor?(A.boundary=16,A.storage=12):b.isVector4?(A.boundary=16,A.storage=16):b.isMatrix3?(A.boundary=16,A.storage=48):b.isMatrix4?(A.boundary=16,A.storage=64):b.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(A.boundary=16,A.storage=b.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",b),E===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function _(b){let E=b.target;E.removeEventListener("dispose",_),i.deleteBuffer(r[E.id]),delete r[E.id],delete o[E.id]}function g(){for(let b in r)i.deleteBuffer(r[b]);r={},o={}}return{bind:a,update:l,dispose:g}}function Rx(){return Qn===null&&(Qn=new Mr(Ex,16,16,Fi,On),Qn.name="DFG_LUT",Qn.minFilter=sn,Qn.magFilter=sn,Qn.wrapS=Hn,Qn.wrapT=Hn,Qn.generateMipmaps=!1,Qn.needsUpdate=!0),Qn}var Vp,Hp,Wp,Xp,qp,Yp,Zp,Jp,$p,Kp,Qp,jp,tm,em,nm,im,sm,rm,om,am,lm,cm,hm,um,dm,fm,pm,mm,gm,_m,xm,vm,ym,Mm,Sm,bm,Tm,Am,wm,Em,Rm,Cm,Im,Pm,Lm,Dm,Nm,Um,Fm,Om,Bm,zm,km,Gm,Vm,Hm,Wm,Xm,qm,Ym,Zm,Jm,$m,Km,Qm,jm,tg,eg,ng,ig,sg,rg,og,ag,lg,cg,hg,ug,dg,fg,pg,mg,gg,_g,xg,vg,yg,Mg,Sg,bg,Tg,Ag,wg,Eg,Rg,Cg,Ig,Pg,Lg,Dg,Ng,Ug,Fg,Og,Bg,zg,kg,Gg,Vg,Hg,Wg,Xg,qg,Yg,Zg,Jg,$g,Kg,Qg,jg,t0,e0,n0,i0,s0,r0,o0,a0,l0,c0,h0,u0,d0,f0,p0,m0,g0,_0,x0,v0,y0,$t,jr,ul,M0,_d,S0,Jc,St,jn,cl,T0,Od,xd,I0,P0,Bd,zd,L0,D0,N0,fl,X0,kd,Gd,Vd,Hd,Wd,Xd,vd,yd,Md,Sd,bd,$c,Kc,Qc,Yc,Ks,N_,U_,wd,z_,hl,X_,Y_,J_,K_,j_,nx,th,eh,hx,px,mx,gx,_x,Ud,Kr,Zc,Sx,bx,nh,ih,Tx,qd,Ex,Qn,pl,_l=us(()=>{qc();qc();Vp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hp=`#ifdef USE_ALPHAHASH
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
#endif`,Wp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zp=`#ifdef USE_AOMAP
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
#endif`,Jp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$p=`#ifdef USE_BATCHING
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
#endif`,Kp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,em=`#ifdef USE_IRIDESCENCE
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
#endif`,nm=`#ifdef USE_BUMPMAP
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
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,um=`#define PI 3.141592653589793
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
} // validated`,dm=`vec3 transformedNormal = objectNormal;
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
#endif`,fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_m="gl_FragColor = linearToOutputTexel( gl_FragColor );",xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vm=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bm=`#ifdef USE_ENVMAP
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
#endif`,Tm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Am=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Em=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rm=`#ifdef USE_GRADIENTMAP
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
}`,Cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Im=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Dm=`#ifdef USE_ANISOTROPY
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
#endif`,Nm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bm=`PhysicalMaterial material;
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
#endif`,zm=`uniform sampler2D dfgLUT;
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
}`,km=`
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
#endif`,Gm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$m=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Km=`#if defined( USE_POINTS_UV )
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
#endif`,Qm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,eg=`#if defined( USE_MORPHCOLORS )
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
#endif`,ng=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ig=`#ifdef USE_MORPHTARGETS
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
#endif`,sg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,og=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hg=`#ifdef USE_NORMALMAP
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
#endif`,ug=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_g=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ag=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wg=`float getShadowMask() {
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
}`,Eg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rg=`#ifdef USE_SKINNING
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
#endif`,Cg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ig=`#ifdef USE_SKINNING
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
#endif`,Pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ng=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ug=`#ifdef USE_TRANSMISSION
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
#endif`,Fg=`#ifdef USE_TRANSMISSION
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vg=`uniform sampler2D t2D;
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wg=`uniform float backgroundBlurriness;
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
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yg=`#include <common>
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
}`,Zg=`#if DEPTH_PACKING == 3200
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
}`,Jg=`#define DISTANCE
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
}`,$g=`#define DISTANCE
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
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jg=`uniform float scale;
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
}`,t0=`uniform vec3 diffuse;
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
}`,e0=`#include <common>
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
}`,n0=`uniform vec3 diffuse;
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
}`,i0=`#define LAMBERT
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
}`,s0=`#define LAMBERT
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
}`,r0=`#define MATCAP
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
}`,o0=`#define MATCAP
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
}`,a0=`#define NORMAL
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
}`,l0=`#define NORMAL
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
}`,c0=`#define PHONG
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
}`,h0=`#define PHONG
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
}`,u0=`#define STANDARD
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
}`,d0=`#define STANDARD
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
}`,f0=`#define TOON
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
}`,p0=`#define TOON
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
}`,m0=`uniform float size;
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
}`,g0=`uniform vec3 diffuse;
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
}`,_0=`#include <common>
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
}`,x0=`uniform vec3 color;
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
}`,v0=`uniform float rotation;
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
}`,y0=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:Vp,alphahash_pars_fragment:Hp,alphamap_fragment:Wp,alphamap_pars_fragment:Xp,alphatest_fragment:qp,alphatest_pars_fragment:Yp,aomap_fragment:Zp,aomap_pars_fragment:Jp,batching_pars_vertex:$p,batching_vertex:Kp,begin_vertex:Qp,beginnormal_vertex:jp,bsdfs:tm,iridescence_fragment:em,bumpmap_pars_fragment:nm,clipping_planes_fragment:im,clipping_planes_pars_fragment:sm,clipping_planes_pars_vertex:rm,clipping_planes_vertex:om,color_fragment:am,color_pars_fragment:lm,color_pars_vertex:cm,color_vertex:hm,common:um,defaultnormal_vertex:dm,displacementmap_pars_vertex:fm,displacementmap_vertex:pm,emissivemap_fragment:mm,emissivemap_pars_fragment:gm,colorspace_fragment:_m,colorspace_pars_fragment:xm,envmap_fragment:vm,envmap_common_pars_fragment:ym,envmap_pars_fragment:Mm,envmap_pars_vertex:Sm,envmap_physical_pars_fragment:Dm,envmap_vertex:bm,fog_vertex:Tm,fog_pars_vertex:Am,fog_fragment:wm,fog_pars_fragment:Em,gradientmap_pars_fragment:Rm,lightmap_pars_fragment:Cm,lights_lambert_fragment:Im,lights_lambert_pars_fragment:Pm,lights_pars_begin:Lm,lights_toon_fragment:Nm,lights_toon_pars_fragment:Um,lights_phong_fragment:Fm,lights_phong_pars_fragment:Om,lights_physical_fragment:Bm,lights_physical_pars_fragment:zm,lights_fragment_begin:km,lights_fragment_maps:Gm,lights_fragment_end:Vm,lightprobes_pars_fragment:Hm,logdepthbuf_fragment:Wm,logdepthbuf_pars_fragment:Xm,logdepthbuf_pars_vertex:qm,logdepthbuf_vertex:Ym,map_fragment:Zm,map_pars_fragment:Jm,map_particle_fragment:$m,map_particle_pars_fragment:Km,metalnessmap_fragment:Qm,metalnessmap_pars_fragment:jm,morphinstance_vertex:tg,morphcolor_vertex:eg,morphnormal_vertex:ng,morphtarget_pars_vertex:ig,morphtarget_vertex:sg,normal_fragment_begin:rg,normal_fragment_maps:og,normal_pars_fragment:ag,normal_pars_vertex:lg,normal_vertex:cg,normalmap_pars_fragment:hg,clearcoat_normal_fragment_begin:ug,clearcoat_normal_fragment_maps:dg,clearcoat_pars_fragment:fg,iridescence_pars_fragment:pg,opaque_fragment:mg,packing:gg,premultiplied_alpha_fragment:_g,project_vertex:xg,dithering_fragment:vg,dithering_pars_fragment:yg,roughnessmap_fragment:Mg,roughnessmap_pars_fragment:Sg,shadowmap_pars_fragment:bg,shadowmap_pars_vertex:Tg,shadowmap_vertex:Ag,shadowmask_pars_fragment:wg,skinbase_vertex:Eg,skinning_pars_vertex:Rg,skinning_vertex:Cg,skinnormal_vertex:Ig,specularmap_fragment:Pg,specularmap_pars_fragment:Lg,tonemapping_fragment:Dg,tonemapping_pars_fragment:Ng,transmission_fragment:Ug,transmission_pars_fragment:Fg,uv_pars_fragment:Og,uv_pars_vertex:Bg,uv_vertex:zg,worldpos_vertex:kg,background_vert:Gg,background_frag:Vg,backgroundCube_vert:Hg,backgroundCube_frag:Wg,cube_vert:Xg,cube_frag:qg,depth_vert:Yg,depth_frag:Zg,distance_vert:Jg,distance_frag:$g,equirect_vert:Kg,equirect_frag:Qg,linedashed_vert:jg,linedashed_frag:t0,meshbasic_vert:e0,meshbasic_frag:n0,meshlambert_vert:i0,meshlambert_frag:s0,meshmatcap_vert:r0,meshmatcap_frag:o0,meshnormal_vert:a0,meshnormal_frag:l0,meshphong_vert:c0,meshphong_frag:h0,meshphysical_vert:u0,meshphysical_frag:d0,meshtoon_vert:f0,meshtoon_frag:p0,points_vert:m0,points_frag:g0,shadow_vert:_0,shadow_frag:x0,sprite_vert:v0,sprite_frag:y0},jr=class extends yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Tr(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Jn(5,5,5),o=new En({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:ss});o.uniforms.tEquirect.value=e;let a=new un(r,o),l=e.minFilter;return e.minFilter===os&&(e.minFilter=sn),new qs(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let o=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(o)}},ul=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new qs(1,10,null),this._boxMesh=new un(new Jn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===_i||t.mapping===Ui?(this._cubemapMaterial===null&&(this._cubemapMaterial=gd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=md(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let r=this._boxMesh,o=this._cubeCamera;r.material=n,o.renderTarget=t,o.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),o.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=md(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};M0=256,_d=256,S0=512,Jc=class{constructor(t){this._cubeMapGenerator=new ul(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let r=e*9-1,o=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(ll(6/o),16),M0),l=Math.min(2*a,_d),c=2/l,h=2/a,f=Math.max(Math.sqrt(Math.max(o*o-h*h/3-c*c/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=dl(a,!1,!1),n.texture.minFilter=sn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=b0());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(f*f),d.level.value=Math.log2(u.width/l),d.sourceSize.value=l,d.radius.value=a>16?Math.ceil(4*f/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,r=t.mapping===_i||t.mapping===Ui?e[0].width||e[0].image.width:e.width/8,o=Math.min(Math.max(ll(r),_d),S0);return this._sourceTarget!==null&&this._sourceTarget.width!==o&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=dl(o,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};St={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},jn={basic:{uniforms:tn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:tn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:tn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:tn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:tn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new qt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:tn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:tn([St.points,St.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:tn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:tn([St.common,St.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:tn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:tn([St.sprite,St.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distance:{uniforms:tn([St.common,St.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distance_vert,fragmentShader:$t.distance_frag},shadow:{uniforms:tn([St.lights,St.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};jn.physical={uniforms:tn([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};cl={r:0,b:0,g:0},T0=new ae,Od=new Ht;Od.set(-1,0,0,0,1,0,0,0,1);xd=256,I0=3,P0=20,Bd=256,zd=16,L0=3,D0=new O,N0=new qt,fl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ul(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,r=100,o={}){let{size:a=256,position:l=D0}=o,c=this._renderer;this._setSize(a);let h=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,p=c.autoClearDepth,m=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(N0));let _=new qs(n,r,f);return _.position.copy(l),_.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=p,c.autoClearStencil=m,t.background=v,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(xd,ll(t))}_fromTexture(t,e){t.mapping===_i||t.mapping===Ui?this._setSize(t.image.length===0?xd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=dl(t,!1,!1),n=Math.log2(t)-I0;for(let r=0;r<=n;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=dl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=U0(),this._integrationMaterial=F0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(e/zd);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-L0)o.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=l>0?Math.log2(e)+.5*Math.log2(6/(Bd*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=O0());let n=this._blurMaterial,r=n.uniforms,o=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=o.texture,this._cubeMapGenerator.render(t,0,n),r.envMap.value=t.texture,this._cubeMapGenerator.render(o,0,n)}};X0={[yc]:"LINEAR_TONE_MAPPING",[Mc]:"REINHARD_TONE_MAPPING",[Sc]:"CINEON_TONE_MAPPING",[bc]:"ACES_FILMIC_TONE_MAPPING",[Ac]:"AGX_TONE_MAPPING",[wc]:"NEUTRAL_TONE_MAPPING",[Tc]:"CUSTOM_TONE_MAPPING"};kd=new rn,Gd=new fi(1,1),Vd=new Ar(1),Hd=new vr,Wd=new ea,Xd=new Tr,vd=[],yd=[],Md=new Float32Array(16),Sd=new Float32Array(9),bd=new Float32Array(4);$c=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=d_(e.type)}},Kc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=L_(e.type)}},Qc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let o=0,a=r.length;o!==a;++o){let l=r[o];l.setValue(t,e[l.id],n)}}},Yc=/(\w+)(\])?(\[|\.)?/g;Ks=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),c=t.getUniformLocation(e,l.name);D_(l,c,this)}let r=[],o=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):o.push(a);r.length>0&&(this.seq=r.concat(o))}setValue(t,e,n,r){let o=this.map[e];o!==void 0&&o.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let o=0,a=e.length;o!==a;++o){let l=e[o],c=n[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,o=t.length;r!==o;++r){let a=t[r];a.id in e&&n.push(a)}return n}};N_=37297,U_=0;wd=new Ht;z_={[yc]:"Linear",[Mc]:"Reinhard",[Sc]:"Cineon",[bc]:"ACESFilmic",[Ac]:"AgX",[wc]:"Neutral",[Tc]:"Custom"};hl=new O;X_=/^[ \t]*#include +<([\w\d./]+)>/gm;Y_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;J_={[is]:"SHADOWMAP_TYPE_PCF",[Ys]:"SHADOWMAP_TYPE_VSM"};K_={[Ui]:"ENVMAP_MODE_REFRACTION"};j_={[vc]:"ENVMAP_BLENDING_MULTIPLY",[Xu]:"ENVMAP_BLENDING_MIX",[qu]:"ENVMAP_BLENDING_ADD"};nx=0,th=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new eh(t),e.set(t,n)),n}},eh=class{constructor(t){this.id=nx++,this.code=t,this.usedTimes=0}};hx=0;px=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mx=`uniform sampler2D shadow_pass;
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
}`,gx=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],_x=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Ud=new ae,Kr=new O,Zc=new O;Sx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bx=`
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

}`,nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new wr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new En({vertexShader:Sx,fragmentShader:bx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new un(new Ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ih=class extends qn{constructor(t,e){super();let n=this,r=null,o=1,a=null,l="local-floor",c=1,h=null,f=null,u=null,d=null,p=null,m=null,v=typeof XRWebGLBinding<"u",_=new nh,g={},b=e.getContextAttributes(),E=null,A=null,P=[],T=[],x=new At,y=null,C=null,w=new hn;w.viewport=new ve;let I=new hn;I.viewport=new ve;let D=[w,I],L=new Sa,U=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let rt=P[G];return rt===void 0&&(rt=new Ds,P[G]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(G){let rt=P[G];return rt===void 0&&(rt=new Ds,P[G]=rt),rt.getGripSpace()},this.getHand=function(G){let rt=P[G];return rt===void 0&&(rt=new Ds,P[G]=rt),rt.getHandSpace()};function X(G){let rt=T.indexOf(G.inputSource);if(rt===-1)return;let Q=P[rt];Q!==void 0&&(Q.update(G.inputSource,G.frame,h||a),Q.dispatchEvent({type:G.type,data:G.inputSource}))}function k(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",K);for(let G=0;G<P.length;G++){let rt=T[G];rt!==null&&(T[G]=null,P[G].disconnect(rt))}U=null,z=null,_.reset();for(let G in g)delete g[G];if(t.setRenderTarget(E),p=null,d=null,u=null,r=null,A=null,et.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(x.width,x.height,!1),C!==null){let G=C.camera;G.fov=C.fov,G.zoom=C.zoom,G.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){o=G,n.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){l=G,n.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(G){h=G},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(G){if(r=G,r!==null){if(E=t.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",k),r.addEventListener("inputsourceschange",K),b.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,st=null,Z=null;b.depth&&(Z=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=b.stencil?Kn:Xn,st=b.stencil?as:Fn);let wt={colorFormat:e.RGBA8,depthFormat:Z,scaleFactor:o};u=this.getBinding(),d=u.createProjectionLayer(wt),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),A=new yn(d.textureWidth,d.textureHeight,{format:Bn,type:dn,depthTexture:new fi(d.textureWidth,d.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Q={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(r,e,Q),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),A=new yn(p.framebufferWidth,p.framebufferHeight,{format:Bn,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await r.requestReferenceSpace(l),et.setContext(r),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function K(G){for(let rt=0;rt<G.removed.length;rt++){let Q=G.removed[rt],st=T.indexOf(Q);st>=0&&(T[st]=null,P[st].disconnect(Q))}for(let rt=0;rt<G.added.length;rt++){let Q=G.added[rt],st=T.indexOf(Q);if(st===-1){for(let wt=0;wt<P.length;wt++)if(wt>=T.length){T.push(Q),st=wt;break}else if(T[wt]===null){T[wt]=Q,st=wt;break}if(st===-1)break}let Z=P[st];Z&&Z.connect(Q)}}function q(G,rt){rt===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(rt.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(r===null)return;let rt=G.near,Q=G.far;_.texture!==null&&(_.depthNear>0&&(rt=_.depthNear),_.depthFar>0&&(Q=_.depthFar)),L.near=I.near=w.near=rt,L.far=I.far=w.far=Q,(U!==L.near||z!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,z=L.far),L.layers.mask=G.layers.mask|6,w.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let st=G.parent,Z=L.cameras;q(L,st);for(let wt=0;wt<Z.length;wt++)q(Z[wt],st);L.projectionMatrix.copy(w.projectionMatrix),L.projectionMatrixInverse.copy(w.projectionMatrixInverse),C===null&&G.isPerspectiveCamera&&(C={camera:G,fov:G.fov,zoom:G.zoom}),nt(G,L,st)};function nt(G,rt,Q){Q===null?G.matrix.copy(rt.matrixWorld):(G.matrix.copy(Q.matrixWorld),G.matrix.invert(),G.matrix.multiply(rt.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(rt.projectionMatrix),G.projectionMatrixInverse.copy(rt.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Qo*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(G){c=G,d!==null&&(d.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(L)},this.getCameraTexture=function(G){return g[G]};let ft=null;function Tt(G,rt){if(f=rt.getViewerPose(h||a),m=rt,f!==null){let Q=f.views;p!==null&&(t.setRenderTargetFramebuffer(A,p.framebuffer),t.setRenderTarget(A));let st=!1;Q.length!==L.cameras.length&&(L.cameras.length=0,st=!0);for(let Mt=0;Mt<Q.length;Mt++){let Zt=Q[Mt],ee=null;if(p!==null)ee=p.getViewport(Zt);else{let Me=u.getViewSubImage(d,Zt);ee=Me.viewport,Mt===0&&(t.setRenderTargetTextures(A,Me.colorTexture,Me.depthStencilTexture),t.setRenderTarget(A))}let Wt=D[Mt];Wt===void 0&&(Wt=new hn,Wt.layers.enable(Mt),Wt.viewport=new ve,D[Mt]=Wt),Wt.matrix.fromArray(Zt.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Zt.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(ee.x,ee.y,ee.width,ee.height),Mt===0&&(L.matrix.copy(Wt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),st===!0&&L.cameras.push(Wt)}let Z=r.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Mt=u.getDepthInformation(Q[0]);Mt&&Mt.isValid&&Mt.texture&&_.init(Mt,r.renderState)}if(Z&&Z.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let Mt=0;Mt<Q.length;Mt++){let Zt=Q[Mt].camera;if(Zt){let ee=g[Zt];ee||(ee=new wr,g[Zt]=ee);let Wt=u.getCameraImage(Zt);ee.sourceTexture=Wt}}}}for(let Q=0;Q<P.length;Q++){let st=T[Q],Z=P[Q];st!==null&&Z!==void 0&&Z.update(st,rt,h||a)}ft&&ft(G,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),m=null}let et=new Fd;et.setAnimationLoop(Tt),this.setAnimationLoop=function(G){ft=G},this.dispose=function(){}}},Tx=new ae,qd=new Ht;qd.set(-1,0,0,0,1,0,0,0,1);Ex=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qn=null;pl=class{constructor(t={}){let{canvas:e=id(),context:n=null,depth:r=!0,stencil:o=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=dn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let v=p,_=new Set([Ia,Ca,Ra]),g=new Set([dn,Fn,Js,as,Aa,wa]),b=new Uint32Array(4),E=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,T=null,x=[],y=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,I=!1,D=null,L=null,U=null,z=null;this._outputColorSpace=je;let X=0,k=0,K=null,q=-1,nt=null,ft=new ve,Tt=new ve,et=null,G=new qt(0),rt=0,Q=e.width,st=e.height,Z=1,wt=null,Gt=null,Mt=new ve(0,0,Q,st),Zt=new ve(0,0,Q,st),ee=!1,Wt=new Ri,Me=new na,fe=!1,Ne=!1,ge=new ae,oe=new O,se=new ve,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function Xe(){return K===null?Z:1}let B=n;function Ze(S,F){return e.getContext(S,F)}let pe,_e,pt,Be,zt,Xt,R,M,V,ot,it,ut,mt,j,tt,dt,Ct,N,J,at,ct,xt,vt;try{let S={alpha:!0,depth:r,stencil:o,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),B===null){let F="webgl2";if(B=Ze(F,S),B===null)throw Ze(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(S){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Ot("WebGLRenderer: "+S.message),S}function kt(){pe=new z0(B),pe.init(),ct=new Mx(B,pe),_e=new R0(B,pe,t,ct),pt=new vx(B,pe),_e.reversedDepthBuffer&&d&&pt.buffers.depth.setReversed(!0),L=B.createFramebuffer(),U=B.createFramebuffer(),z=B.createFramebuffer(),Be=new V0(B),zt=new rx,Xt=new yx(B,pe,pt,zt,_e,ct,Be),R=new B0(w),M=new Gp(B),xt=new w0(B,M),V=new k0(B,M,Be,xt),ot=new W0(B,V,M,xt,Be),N=new H0(B,_e,Xt),tt=new C0(zt),it=new sx(w,R,pe,_e,xt,tt),ut=new Ax(w,zt),mt=new ax,j=new fx(pe),Ct=new A0(w,R,pt,ot,m,c),dt=new xx(w,ot,_e),vt=new wx(B,Be,_e,pt),J=new E0(B,pe,Be),at=new G0(B,pe,Be),Be.programs=it.programs,w.capabilities=_e,w.extensions=pe,w.properties=zt,w.renderLists=mt,w.shadowMap=dt,w.state=pt,w.info=Be}v!==dn&&(C=new q0(v,e.width,e.height,l,r,o));let lt=new ih(w,B);this.xr=lt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let S=pe.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=pe.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(S){S===void 0||S===Z||(Z=S,this.setSize(Q,st,!1))},this.getSize=function(S){return S.set(Q,st)},this.setSize=function(S,F,Y=!0){if(lt.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=S,st=F,e.width=Math.floor(S*Z),e.height=Math.floor(F*Z),Y===!0&&(e.style.width=S+"px",e.style.height=F+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(Q*Z,st*Z).floor()},this.setDrawingBufferSize=function(S,F,Y){Q=S,st=F,Z=Y,e.width=Math.floor(S*Y),e.height=Math.floor(F*Y),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,S,F)},this.setEffects=function(S){if(v===dn){Ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let F=0;F<S.length;F++)if(S[F].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(ft)},this.getViewport=function(S){return S.copy(Mt)},this.setViewport=function(S,F,Y,H){S.isVector4?Mt.set(S.x,S.y,S.z,S.w):Mt.set(S,F,Y,H),pt.viewport(ft.copy(Mt).multiplyScalar(Xe()).round())},this.getScissor=function(S){return S.copy(Zt)},this.setScissor=function(S,F,Y,H){S.isVector4?Zt.set(S.x,S.y,S.z,S.w):Zt.set(S,F,Y,H),pt.scissor(Tt.copy(Zt).multiplyScalar(Xe()).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(S){pt.setScissorTest(ee=S)},this.setOpaqueSort=function(S){wt=S},this.setTransparentSort=function(S){Gt=S},this.getClearColor=function(S){return S.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(S=!0,F=!0,Y=!0){let H=0;if(S){let W=!1;if(K!==null){let gt=K.texture.format;W=_.has(gt)}if(W){let gt=K.texture.type,It=g.has(gt),_t=Ct.getClearColor(),bt=Ct.getClearAlpha(),Ut=_t.r,Vt=_t.g,ne=_t.b;It?(b[0]=Ut,b[1]=Vt,b[2]=ne,b[3]=bt,B.clearBufferuiv(B.COLOR,0,b)):(E[0]=Ut,E[1]=Vt,E[2]=ne,E[3]=bt,B.clearBufferiv(B.COLOR,0,E))}else H|=B.COLOR_BUFFER_BIT}F&&(H|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(H|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&B.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),D=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),C!==null&&C.dispose(),Ct.dispose(),mt.dispose(),j.dispose(),Xt.dispose(),zt.dispose(),R.dispose(),ot.dispose(),V.dispose(),xt.dispose(),vt.dispose(),it.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Ah),lt.removeEventListener("sessionend",wh),Hi.stop()};function Yt(S){S.preventDefault(),zc("WebGLRenderer: Context Lost."),I=!0}function Dt(){zc("WebGLRenderer: Context Restored."),I=!1;let S=Be.autoReset,F=dt.enabled,Y=dt.autoUpdate,H=dt.needsUpdate,W=dt.type;kt(),Be.autoReset=S,dt.enabled=F,dt.autoUpdate=Y,dt.needsUpdate=H,dt.type=W}function yt(S){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Jt(S){let F=S.target;F.removeEventListener("dispose",Jt),Ue(F)}function Ue(S){In(S),zt.remove(S)}function In(S){let F=zt.get(S).programs;F!==void 0&&(F.forEach(function(Y){it.releaseProgram(Y)}),(S.isShaderMaterial||S.isNodeMaterial)&&it.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,Y,H,W,gt){F===null&&(F=Ce);let It=W.isMesh&&W.matrixWorld.determinantAffine()<0,_t=vf(S,F,Y,H,W);pt.setMaterial(H,It);let bt=Y.index,Ut=1;if(H.wireframe===!0){if(bt=V.getWireframeAttribute(Y),bt===void 0)return;Ut=2}let Vt=Y.drawRange,ne=Y.attributes.position,Lt=Vt.start*Ut,jt=(Vt.start+Vt.count)*Ut;gt!==null&&(Lt=Math.max(Lt,gt.start*Ut),jt=Math.min(jt,(gt.start+gt.count)*Ut)),bt!==null?(Lt=Math.max(Lt,0),jt=Math.min(jt,bt.count)):ne!=null&&(Lt=Math.max(Lt,0),jt=Math.min(jt,ne.count));let Ie=jt-Lt;if(Ie<0||Ie===1/0)return;xt.setup(W,H,_t,Y,bt);let ye,xe=J;if(bt!==null&&(ye=M.get(bt),xe=at,xe.setIndex(ye)),W.isMesh)H.wireframe===!0?(pt.setLineWidth(H.wireframeLinewidth*Xe()),xe.setMode(B.LINES)):xe.setMode(B.TRIANGLES);else if(W.isLine){let Je=H.linewidth;Je===void 0&&(Je=1),pt.setLineWidth(Je*Xe()),W.isLineSegments?xe.setMode(B.LINES):W.isLineLoop?xe.setMode(B.LINE_LOOP):xe.setMode(B.LINE_STRIP)}else W.isPoints?xe.setMode(B.POINTS):W.isSprite&&xe.setMode(B.TRIANGLES);if(W.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))xe.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Je=W._multiDrawStarts,Pt=W._multiDrawCounts,en=W._multiDrawCount,ce=bt?M.get(bt).bytesPerElement:1,Wi=zt.get(H).currentProgram.getUniforms();for(let $e=0;$e<en;$e++)Wi.setValue(B,"_gl_DrawID",$e),xe.render(Je[$e]/ce,Pt[$e])}else if(W.isInstancedMesh)xe.renderInstances(Lt,Ie,W.count);else if(Y.isInstancedBufferGeometry){let Je=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Pt=Math.min(Y.instanceCount,Je);xe.renderInstances(Lt,Ie,Pt)}else xe.render(Lt,Ie)};function Th(S,F,Y,H){D!==null&&S.isNodeMaterial&&D.setObject(H,S),fe===!0&&tt.setState(S,Y,!1),S.transparent===!0&&S.side===bn&&S.forceSinglePass===!1?(S.side=an,S.needsUpdate=!0,sr(S,F,H),S.side=Ni,S.needsUpdate=!0,sr(S,F,H),S.side=bn):sr(S,F,H)}this.compile=function(S,F,Y=null){Y===null&&(Y=S),D!==null&&D.renderStart(S,F,Y),T=j.get(Y),T.init(F),y.push(T),Y.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),S!==Y&&S.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),T.setupLights(),D!==null&&D.updateLights(T.state.lightsArray),Ne=this.localClippingEnabled,fe=tt.init(this.clippingPlanes,Ne),fe===!0&&tt.setGlobalState(this.clippingPlanes,F),D!==null&&dt.render(T.state.shadowsArray,Y,F);let H=new Set;return S.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let gt=W.material;if(gt)if(Array.isArray(gt))for(let It=0;It<gt.length;It++){let _t=gt[It];Th(_t,Y,F,W),H.add(_t)}else Th(gt,Y,F,W),H.add(gt)}),T=y.pop(),D!==null&&D.renderEnd(),H},this.compileAsync=function(S,F,Y=null){let H=this.compile(S,F,Y);return new Promise(W=>{function gt(){if(H.forEach(function(It){let bt=zt.get(It).currentProgram;(bt===void 0||bt.isReady())&&H.delete(It)}),H.size===0){W(S);return}setTimeout(gt,10)}pe.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let Tl=null;function _f(S){Tl&&Tl(S)}function Ah(){Hi.stop()}function wh(){Hi.start()}let Hi=new Fd;Hi.setAnimationLoop(_f),typeof self<"u"&&Hi.setContext(self),this.setAnimationLoop=function(S){Tl=S,lt.setAnimationLoop(S),S===null?Hi.stop():Hi.start()},lt.addEventListener("sessionstart",Ah),lt.addEventListener("sessionend",wh),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;D!==null&&D.renderStart(S,F);let Y=lt.enabled===!0&&lt.isPresenting===!0,H=C!==null&&(K===null||Y)&&C.begin(w,K);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(F),F=lt.getCamera()),S.isScene===!0&&S.onBeforeRender(w,S,F,K),T=j.get(S,y.length),T.init(F),T.state.textureUnits=Xt.getTextureUnits(),y.push(T),ge.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Me.setFromArrayCamera(F):Wt.setFromProjectionMatrix(ge,wn,F.reversedDepth),Ne=this.localClippingEnabled,fe=tt.init(this.clippingPlanes,Ne),P=mt.get(S,x.length),P.init(),x.push(P),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let It=w.xr.getDepthSensingMesh();It!==null&&Al(It,F,-1/0,w.sortObjects)}Al(S,F,0,w.sortObjects),P.finish(),D!==null&&D.updateLights(T.state.lightsArray),w.sortObjects===!0&&P.sort(wt,Gt),Le=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Le&&Ct.addToRenderList(P,S),this.info.autoReset===!0&&this.info.reset(),fe===!0&&tt.beginShadows();let W=T.state.shadowsArray;if(dt.render(W,S,F),fe===!0&&tt.endShadows(),(H&&C.hasRenderPass())===!1){let It=P.opaque,_t=P.transmissive;if(T.setupLights(),F.isArrayCamera){let bt=F.cameras;if(_t.length>0)for(let Ut=0,Vt=bt.length;Ut<Vt;Ut++){let ne=bt[Ut];Rh(It,_t,S,ne)}Le&&Ct.render(S);for(let Ut=0,Vt=bt.length;Ut<Vt;Ut++){let ne=bt[Ut];Eh(P,S,ne,ne.viewport)}}else _t.length>0&&Rh(It,_t,S,F),Le&&Ct.render(S),Eh(P,S,F)}K!==null&&k===0&&(Xt.updateMultisampleRenderTarget(K),Xt.updateRenderTargetMipmap(K)),H&&C.end(w),S.isScene===!0&&S.onAfterRender(w,S,F),xt.resetDefaultState(),q=-1,nt=null,y.pop(),y.length>0?(T=y[y.length-1],Xt.setTextureUnits(T.state.textureUnits),fe===!0&&tt.setGlobalState(w.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?P=x[x.length-1]:P=null,D!==null&&D.renderEnd()};function Al(S,F,Y,H){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)Y=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)T.pushLight(S),S.castShadow&&T.pushShadow(S);else if(S.isSprite){let It=F.isArrayCamera?Me:Wt;if(!S.frustumCulled||S.intersectsFrustum(It)){H&&se.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ge);let _t=ot.update(S),bt=S.material;bt.visible&&P.push(S,_t,bt,Y,se.z,null,F)}}else if(S.isMesh||S.isLine||S.isPoints){let It=F.isArrayCamera?Me:Wt;if(!S.frustumCulled||S.intersectsFrustum(It)){let _t=ot.update(S),bt=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),se.copy(S.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),se.copy(_t.boundingSphere.center)),se.applyMatrix4(S.matrixWorld).applyMatrix4(ge)),Array.isArray(bt)){let Ut=_t.groups;for(let Vt=0,ne=Ut.length;Vt<ne;Vt++){let Lt=Ut[Vt],jt=bt[Lt.materialIndex];jt&&jt.visible&&P.push(S,_t,jt,Y,se.z,Lt,F)}}else bt.visible&&P.push(S,_t,bt,Y,se.z,null,F)}}}let gt=S.children;for(let It=0,_t=gt.length;It<_t;It++)Al(gt[It],F,Y,H)}function Eh(S,F,Y,H){let{opaque:W,transmissive:gt,transparent:It}=S;T.setupLightsView(Y),fe===!0&&tt.setGlobalState(w.clippingPlanes,Y),H&&pt.viewport(ft.copy(H)),W.length>0&&ao(W,F,Y),gt.length>0&&ao(gt,F,Y),It.length>0&&ao(It,F,Y),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Rh(S,F,Y,H){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[H.id]===void 0){let Lt=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[H.id]=new yn(1,1,{generateMipmaps:!0,type:Lt?On:dn,minFilter:os,samples:Math.max(4,_e.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ie.workingColorSpace})}let gt=T.state.transmissionRenderTarget[H.id],It=H.viewport||ft;gt.setSize(It.z*w.transmissionResolutionScale,It.w*w.transmissionResolutionScale);let _t=w.getRenderTarget(),bt=w.getActiveCubeFace(),Ut=w.getActiveMipmapLevel();w.setRenderTarget(gt),w.getClearColor(G),rt=w.getClearAlpha(),rt<1&&w.setClearColor(16777215,.5),w.clear(),Le&&Ct.render(Y);let Vt=w.toneMapping;w.toneMapping=$n;let ne=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),T.setupLightsView(H),fe===!0&&tt.setGlobalState(w.clippingPlanes,H),ao(S,Y,H),Xt.updateMultisampleRenderTarget(gt),Xt.updateRenderTargetMipmap(gt),pe.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let jt=0,Ie=F.length;jt<Ie;jt++){let ye=F[jt],{object:xe,geometry:Je,material:Pt,group:en}=ye;if(Pt.side===bn&&xe.layers.test(H.layers)){let ce=Pt.side;Pt.side=an,Pt.needsUpdate=!0,Ch(xe,Y,H,Je,Pt,en),Pt.side=ce,Pt.needsUpdate=!0,Lt=!0}}Lt===!0&&(Xt.updateMultisampleRenderTarget(gt),Xt.updateRenderTargetMipmap(gt))}w.setRenderTarget(_t,bt,Ut),w.setClearColor(G,rt),ne!==void 0&&(H.viewport=ne),w.toneMapping=Vt}function ao(S,F,Y){let H=F.isScene===!0?F.overrideMaterial:null;for(let W=0,gt=S.length;W<gt;W++){let It=S[W],{object:_t,geometry:bt,group:Ut}=It,Vt=It.material;Vt.allowOverride===!0&&H!==null&&(Vt=H),_t.layers.test(Y.layers)&&Ch(_t,F,Y,bt,Vt,Ut)}}function Ch(S,F,Y,H,W,gt){D!==null&&W.isNodeMaterial&&D.setObject(S,W),S.onBeforeRender(w,F,Y,H,W,gt),S.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),W.onBeforeRender(w,F,Y,H,S,gt),W.transparent===!0&&W.side===bn&&W.forceSinglePass===!1?(W.side=an,W.needsUpdate=!0,w.renderBufferDirect(Y,F,H,W,S,gt),W.side=Ni,W.needsUpdate=!0,w.renderBufferDirect(Y,F,H,W,S,gt),W.side=bn):w.renderBufferDirect(Y,F,H,W,S,gt),S.onAfterRender(w,F,Y,H,W,gt)}function Ih(S){let F=0;for(let Y of S)Y.texture!==null&&F++;return F}function sr(S,F,Y){F.isScene!==!0&&(F=Ce);let H=zt.get(S),W=T.state.lights,gt=T.state.shadowsArray,It=W.state.version,_t=it.getParameters(S,W.state,gt,F,Y,T.state.lightProbeGridArray),bt=it.getProgramCacheKey(_t),Ut=H.programs;H.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?F.environment:null,H.fog=F.fog;let Vt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;H.envMap=R.get(S.envMap||H.environment,Vt),H.envMapRotation=H.environment!==null&&S.envMap===null?F.environmentRotation:S.envMapRotation,Ut===void 0&&(S.addEventListener("dispose",Jt),Ut=new Map,H.programs=Ut,H.programVariants=new Map);let ne=Ut.get(bt);if(ne!==void 0){if(H.currentProgram===ne&&H.lightsStateVersion===It)return Lh(S,_t),ne}else _t.uniforms=it.getUniforms(S),D!==null&&S.isNodeMaterial&&D.build(S,Y,_t),S.onBeforeCompile(_t,w),ne=it.acquireProgram(_t,bt),Ut.set(bt,ne),H.uniforms=_t.uniforms;let Lt=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Lt.clippingPlanes=tt.uniform),Lh(S,_t),H.needsLights=Mf(S),H.lightsStateVersion=It,H.needsLights&&(Lt.ambientLightColor.value=W.state.ambient,Lt.sunLights.value=W.state.sun,Lt.sunLightShadows.value=W.state.sunShadow,Lt.directionalLights.value=W.state.directional,Lt.directionalLightShadows.value=W.state.directionalShadow,Lt.spotLights.value=W.state.spot,Lt.spotLightShadows.value=W.state.spotShadow,Lt.rectAreaLights.value=W.state.rectArea,Lt.ltc_1.value=W.state.rectAreaLTC1,Lt.ltc_2.value=W.state.rectAreaLTC2,Lt.pointLights.value=W.state.point,Lt.pointLightShadows.value=W.state.pointShadow,Lt.hemisphereLights.value=W.state.hemi,Lt.sunShadowMatrix.value=W.state.sunShadowMatrix,Lt.sunShadowCascade.value=W.state.sunShadowCascade,Lt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Lt.spotLightMatrix.value=W.state.spotLightMatrix,Lt.spotLightMap.value=W.state.spotLightMap,Lt.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=Ih(T.state.lightProbeGridArray),H.currentProgram=ne,H.uniformsList=null,ne}function xf(S,F,Y,H,W){let gt=zt.get(S),It=gt.currentProgram.id+","+H+","+W,_t=gt.programVariants.get(It);return _t===void 0?(_t=sr(S,F,Y),gt.programVariants.set(It,_t)):(gt.currentProgram=_t,gt.uniformsList=null,gt.outputColorSpace=H,gt.toneMapping=W),_t}function Ph(S){if(S.uniformsList===null){let F=S.currentProgram.getUniforms();S.uniformsList=Ks.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function Lh(S,F){let Y=zt.get(S);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function vf(S,F,Y,H,W){F.isScene!==!0&&(F=Ce),Xt.resetTextureUnits();let gt=F.fog,It=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?F.environment:null,_t=K===null?w.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ie.workingColorSpace,bt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ut=R.get(H.envMap||It,bt),Vt=H.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ne=!!Y.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Lt=!!Y.morphAttributes.position,jt=!!Y.morphAttributes.normal,Ie=!!Y.morphAttributes.color,ye=$n;H.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ye=w.toneMapping);let xe=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Je=xe!==void 0?xe.length:0,Pt=zt.get(H),en=T.state.lights;if(fe===!0&&(Ne===!0||S!==nt)){let Se=S===nt&&H.id===q;tt.setState(H,S,Se)}let ce=!1,Wi=!1;H.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==en.state.version||W.isBatchedMesh&&Pt.batching===!1||!W.isBatchedMesh&&Pt.batching===!0||W.isBatchedMesh&&Pt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Pt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Pt.instancing===!1||!W.isInstancedMesh&&Pt.instancing===!0||W.isSkinnedMesh&&Pt.skinning===!1||!W.isSkinnedMesh&&Pt.skinning===!0||W.isInstancedMesh&&Pt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Pt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Pt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Pt.instancingMorph===!1&&W.morphTexture!==null||Pt.envMap!==Ut||H.fog===!0&&Pt.fog!==gt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==tt.numPlanes||Pt.numIntersection!==tt.numIntersection)||Pt.vertexAlphas!==Vt||Pt.vertexTangents!==ne||Pt.morphTargets!==Lt||Pt.morphNormals!==jt||Pt.morphColors!==Ie||Pt.morphTargetsCount!==Je||Pt.numLightProbeGrids!==Ih(T.state.lightProbeGridArray)?ce=!0:(Pt.outputColorSpace!==_t||Pt.toneMapping!==ye)&&(Wi=!0):(ce=!0,Pt.__version=H.version);let $e=Pt.currentProgram;(ce===!0||Wi===!0)&&($e=Wi===!0?xf(H,F,W,_t,ye):sr(H,F,W),D&&H.isNodeMaterial&&D.onUpdateProgram(H,$e,Pt));let lo=!1,Si=!1,Xi=!1,re=$e.getUniforms(),qe=Pt.uniforms;if(pt.useProgram($e.program)&&(lo=!0,Si=!0,Xi=!0),H.id!==q&&(q=H.id,Si=!0),lo||nt!==S){pt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),re.setValue(B,"projectionMatrix",S.projectionMatrix),re.setValue(B,"viewMatrix",S.matrixWorldInverse);let ze=re.map.cameraPosition;ze!==void 0&&ze.setValue(B,oe.setFromMatrixPosition(S.matrixWorld)),_e.logarithmicDepthBuffer&&re.setValue(B,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&re.setValue(B,"isOrthographic",S.isOrthographicCamera===!0),nt!==S&&(nt=S,Si=!0,Xi=!0)}if(Pt.needsLights&&(en.state.sunShadowMap.length>0&&re.setValue(B,"sunShadowMap",en.state.sunShadowMap,Xt),en.state.directionalShadowMap.length>0&&re.setValue(B,"directionalShadowMap",en.state.directionalShadowMap,Xt),en.state.spotShadowMap.length>0&&re.setValue(B,"spotShadowMap",en.state.spotShadowMap,Xt),en.state.pointShadowMap.length>0&&re.setValue(B,"pointShadowMap",en.state.pointShadowMap,Xt)),W.isSkinnedMesh){re.setOptional(B,W,"bindMatrix"),re.setOptional(B,W,"bindMatrixInverse");let Se=W.skeleton;Se&&(Se.boneTexture===null&&Se.computeBoneTexture(),re.setValue(B,"boneTexture",Se.boneTexture,Xt))}W.isBatchedMesh&&(re.setOptional(B,W,"batchingTexture"),re.setValue(B,"batchingTexture",W._matricesTexture,Xt),re.setOptional(B,W,"batchingIdTexture"),re.setValue(B,"batchingIdTexture",W._indirectTexture,Xt),re.setOptional(B,W,"batchingColorTexture"),W._colorsTexture!==null&&re.setValue(B,"batchingColorTexture",W._colorsTexture,Xt));let Pn=Y.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&N.update(W,Y,$e),(Si||Pt.receiveShadow!==W.receiveShadow)&&(Pt.receiveShadow=W.receiveShadow,re.setValue(B,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&F.environment!==null&&(qe.envMapIntensity.value=F.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=Rx()),Si){if(re.setValue(B,"toneMappingExposure",w.toneMappingExposure),Pt.needsLights&&yf(qe,Xi),gt&&H.fog===!0&&ut.refreshFogUniforms(qe,gt),ut.refreshMaterialUniforms(qe,H,Z,st,T.state.transmissionRenderTarget[S.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let Se=A,ze=0;for(let kn of T.state.lightProbeGridArray)kn.texture!==null&&(Se.textures[ze]=kn.texture,Se.min[ze]=kn.boundingBox.min,Se.max[ze]=kn.boundingBox.max,Se.resolution[ze]=kn.resolution,Se.intensity[ze]=kn.intensity,ze++);for(let kn in Se)Se[kn].length=ze;qe.probesSH.value=Se.textures,qe.probesMin.value=Se.min,qe.probesMax.value=Se.max,qe.probesResolution.value=Se.resolution,qe.probesIntensity.value=Se.intensity}Ks.upload(B,Ph(Pt),qe,Xt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Ks.upload(B,Ph(Pt),qe,Xt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&re.setValue(B,"center",W.center),re.setValue(B,"modelViewMatrix",W.modelViewMatrix),re.setValue(B,"normalMatrix",W.normalMatrix),re.setValue(B,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let Se=H.uniformsGroups;for(let ze=0,kn=Se.length;ze<kn;ze++){let Nh=Se[ze];vt.update(Nh,$e),vt.bind(Nh,$e)}}return $e}function yf(S,F){S.ambientLightColor.needsUpdate=F,S.sunLights.needsUpdate=F,S.sunLightShadows.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function Mf(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(S,F,Y){let H=zt.get(S);H.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),zt.get(S.texture).__webglTexture=F,zt.get(S.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Y,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,F){let Y=zt.get(S);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(S,F=0,Y=0){K=S,X=F,k=Y;let H=null,W=!1,gt=!1;if(S){let _t=zt.get(S);if(_t.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(B.FRAMEBUFFER,_t.__webglFramebuffer),ft.copy(S.viewport),Tt.copy(S.scissor),et=S.scissorTest,pt.viewport(ft),pt.scissor(Tt),pt.setScissorTest(et),q=-1;return}else if(_t.__webglFramebuffer===void 0)Xt.setupRenderTarget(S);else if(_t.__hasExternalTextures)Xt.rebindTextures(S,zt.get(S.texture).__webglTexture,zt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Vt=S.depthTexture;if(_t.__boundDepthTexture!==Vt){if(Vt!==null&&zt.has(Vt)&&(S.width!==Vt.image.width||S.height!==Vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(S)}}let bt=S.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(gt=!0);let Ut=zt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ut[F])?H=Ut[F][Y]:H=Ut[F],W=!0):S.samples>0&&Xt.useMultisampledRTT(S)===!1?H=zt.get(S).__webglMultisampledFramebuffer:Array.isArray(Ut)?H=Ut[Y]:H=Ut,ft.copy(S.viewport),Tt.copy(S.scissor),et=S.scissorTest}else ft.copy(Mt).multiplyScalar(Z).round(),Tt.copy(Zt).multiplyScalar(Z).round(),et=ee;if(Y!==0&&(H=L),pt.bindFramebuffer(B.FRAMEBUFFER,H)&&pt.drawBuffers(S,H),pt.viewport(ft),pt.scissor(Tt),pt.setScissorTest(et),W){let _t=zt.get(S.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,_t.__webglTexture,Y)}else if(gt){let _t=F;for(let bt=0;bt<S.textures.length;bt++){let Ut=zt.get(S.textures[bt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+bt,Ut.__webglTexture,Y,_t)}}else if(S!==null&&Y!==0){let _t=zt.get(S.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,_t.__webglTexture,Y)}q=-1};function Dh(S){let F=zt.get(S);return(F.__readFormat!==S.format||F.__readType!==S.type)&&(F.__readFormat=S.format,F.__readType=S.type,F.__formatReadable=_e.textureFormatReadable(S.format),F.__typeReadable=_e.textureTypeReadable(S.type)),F}this.readRenderTargetPixels=function(S,F,Y,H,W,gt,It,_t=0){if(!(S&&S.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=zt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&It!==void 0&&(bt=bt[It]),Array.isArray(bt)&&(bt=bt[0]),bt){let Ut=pt.getBoundFramebuffer(B.READ_FRAMEBUFFER);pt.bindFramebuffer(B.READ_FRAMEBUFFER,bt);try{let Vt=S.textures[_t],ne=Vt.format,Lt=Vt.type;S.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+_t);let jt=Dh(Vt);if(jt.__formatReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(jt.__typeReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-H&&Y>=0&&Y<=S.height-W&&B.readPixels(F,Y,H,W,ct.convert(ne),ct.convert(Lt),gt)}finally{pt.bindFramebuffer(B.READ_FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(S,F,Y,H,W,gt,It,_t=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=zt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&It!==void 0&&(bt=bt[It]),Array.isArray(bt)&&(bt=bt[0]),bt)if(F>=0&&F<=S.width-H&&Y>=0&&Y<=S.height-W){let Ut=pt.getBoundFramebuffer(B.READ_FRAMEBUFFER);pt.bindFramebuffer(B.READ_FRAMEBUFFER,bt);let Vt=S.textures[_t],ne=Vt.format,Lt=Vt.type;S.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+_t);let jt=Dh(Vt);if(jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ie=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ie),B.bufferData(B.PIXEL_PACK_BUFFER,gt.byteLength,B.STREAM_READ),B.readPixels(F,Y,H,W,ct.convert(ne),ct.convert(Lt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),pt.bindFramebuffer(B.READ_FRAMEBUFFER,Ut);let ye=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await rd(B,ye,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ie),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,gt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Ie),B.deleteSync(ye),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,F=null,Y=0){let H=Math.pow(2,-Y),W=Math.floor(S.image.width*H),gt=Math.floor(S.image.height*H),It=F!==null?F.x:0,_t=F!==null?F.y:0;Xt.setTexture2D(S,0),pt.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,Y,0,0,It,_t,W,gt),pt.unbindTexture()},this.copyTextureToTexture=function(S,F,Y=null,H=null,W=0,gt=0){let It,_t,bt,Ut,Vt,ne,Lt,jt,Ie,ye=S.isCompressedTexture?S.mipmaps[gt]:S.image;if(Y!==null)It=Y.max.x-Y.min.x,_t=Y.max.y-Y.min.y,bt=Y.isBox3?Y.max.z-Y.min.z:1,Ut=Y.min.x,Vt=Y.min.y,ne=Y.isBox3?Y.min.z:0;else{let re=Math.pow(2,-W);It=Math.floor(S.width*re),_t=Math.floor(S.height*re),S.isDataArrayTexture?bt=ye.depth:S.isData3DTexture?bt=Math.floor(ye.depth*re):bt=1,Ut=0,Vt=0,ne=0}H!==null?(Lt=H.x,jt=H.y,Ie=H.z):(Lt=0,jt=0,Ie=0);let xe=ct.convert(F.format),Je=ct.convert(F.type),Pt;F.isData3DTexture?(Xt.setTexture3D(F,0),Pt=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Xt.setTexture2DArray(F,0),Pt=B.TEXTURE_2D_ARRAY):(Xt.setTexture2D(F,0),Pt=B.TEXTURE_2D),pt.activeTexture(B.TEXTURE0),pt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),pt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),pt.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);let en=pt.getParameter(B.UNPACK_ROW_LENGTH),ce=pt.getParameter(B.UNPACK_IMAGE_HEIGHT),Wi=pt.getParameter(B.UNPACK_SKIP_PIXELS),$e=pt.getParameter(B.UNPACK_SKIP_ROWS),lo=pt.getParameter(B.UNPACK_SKIP_IMAGES);pt.pixelStorei(B.UNPACK_ROW_LENGTH,ye.width),pt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ye.height),pt.pixelStorei(B.UNPACK_SKIP_PIXELS,Ut),pt.pixelStorei(B.UNPACK_SKIP_ROWS,Vt),pt.pixelStorei(B.UNPACK_SKIP_IMAGES,ne);let Si=S.isDataArrayTexture||S.isData3DTexture,Xi=F.isDataArrayTexture||F.isData3DTexture;if(S.isDepthTexture){let re=zt.get(S),qe=zt.get(F),Pn=zt.get(re.__renderTarget),Se=zt.get(qe.__renderTarget);pt.bindFramebuffer(B.READ_FRAMEBUFFER,Pn.__webglFramebuffer),pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let ze=0;ze<bt;ze++)Si&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,zt.get(S).__webglTexture,W,ne+ze),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,zt.get(F).__webglTexture,gt,Ie+ze)),B.blitFramebuffer(Ut,Vt,Ut+It,Vt+_t,Lt,jt,Lt+It,jt+_t,B.DEPTH_BUFFER_BIT,B.NEAREST);pt.bindFramebuffer(B.READ_FRAMEBUFFER,null),pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(W!==0||S.isRenderTargetTexture||zt.has(S)){let re=zt.get(S),qe=zt.get(F);pt.bindFramebuffer(B.READ_FRAMEBUFFER,U),pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,z);for(let Pn=0;Pn<bt;Pn++)Si?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,re.__webglTexture,W,ne+Pn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,re.__webglTexture,W),Xi?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,qe.__webglTexture,gt,Ie+Pn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,qe.__webglTexture,gt),W!==0?B.blitFramebuffer(Ut,Vt,Ut+It,Vt+_t,Lt,jt,Lt+It,jt+_t,B.COLOR_BUFFER_BIT,B.NEAREST):Xi?B.copyTexSubImage3D(Pt,gt,Lt,jt,Ie+Pn,Ut,Vt,It,_t):B.copyTexSubImage2D(Pt,gt,Lt,jt,Ut,Vt,It,_t);pt.bindFramebuffer(B.READ_FRAMEBUFFER,null),pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Xi?S.isDataTexture||S.isData3DTexture?B.texSubImage3D(Pt,gt,Lt,jt,Ie,It,_t,bt,xe,Je,ye.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(Pt,gt,Lt,jt,Ie,ye.width,ye.height,bt,xe,ye.data):B.texSubImage3D(Pt,gt,Lt,jt,Ie,It,_t,bt,xe,Je,ye):S.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,gt,Lt,jt,It,_t,xe,Je,ye.data):S.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,gt,Lt,jt,ye.width,ye.height,xe,ye.data):B.texSubImage2D(B.TEXTURE_2D,gt,Lt,jt,It,_t,xe,Je,ye);pt.pixelStorei(B.UNPACK_ROW_LENGTH,en),pt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ce),pt.pixelStorei(B.UNPACK_SKIP_PIXELS,Wi),pt.pixelStorei(B.UNPACK_SKIP_ROWS,$e),pt.pixelStorei(B.UNPACK_SKIP_IMAGES,lo),gt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&B.generateMipmap(Pt),pt.unbindTexture()},this.initRenderTarget=function(S){zt.get(S).__webglFramebuffer===void 0&&Xt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Xt.setTextureCube(S,0):S.isData3DTexture?Xt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Xt.setTexture2DArray(S,0):Xt.setTexture2D(S,0),pt.unbindTexture()},this.resetState=function(){X=0,k=0,K=null,pt.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}}});function Yd(i,t,e){let n=(i+(e?.5:0)+(t?.8:0))%1,r=.6,o=1.48*r;if(n<r)return{reach:o/2-n*1.48,lift:0};let a=(n-r)/(1-r);return{reach:o*(a*a*(3-2*a)-.5),lift:.19*Math.sin(Math.PI*a)**2}}function xl(i,t,e,n,r,o,a){let l=Math.max(0,Math.min(.1,(n-(i.lastTime??n))/1e3)),c=t-(i.x??t),h=e-(i.z??e);i.lastTime=n,i.x=t,i.z=e;let f=Math.hypot(c,h)/r,u=f>1e-4&&!a,d=u?Math.atan2(c,h):-t*.035;(i.yaw==null||a)&&(i.yaw=d);let p=d-i.yaw;i.yaw+=Math.atan2(Math.sin(p),Math.cos(p))*(1-Math.exp(-l*(u?23:10))),i.cycle=a?0:((i.cycle||0)+f/1.48)%1;let m=(v,_,g)=>v+Math.sign(_-v)*Math.min(Math.abs(_-v),g*l);i.walk=a?0:m(i.walk||0,u?1:0,u?8:4),i.nap=a?Number(o):m(i.nap||0,o&&!u?1:0,u?10:2.6)}function Zd(i,t,e,n,r,o,a,l,c){let h=i?0:1-t,f=c?0:Math.max(-.35,Math.min(.35,(n-r)*.065));return[(a?.56+.12*Math.sin(12*o):-.16+.048*Math.sin(o*2))*h+.085*t,(f+.125*Math.sin(o*1.38))*h*(1-e)+.14*t,(l?.27*Math.sin(o*5):.069*Math.cos(o))*h-.18*t]}var Jd=us(()=>{});function Rn(i,t,e,n,r,o){let a=2*Math.PI*r/4,l=Math.max(o-2*r,0),c=Math.PI/4;to.copy(t),to[n]=0,to.normalize();let h=.5*a/(a+l),f=1-to.angleTo(i)/c;return Math.sign(to[e])===1?f*h:l/(a+l)+h+h*(1-f)}var to,vl,$d=us(()=>{_l();to=new O;vl=class i extends Jn{constructor(t=1,e=1,n=1,r=2,o=.1){let a=r*2+1;if(o=Math.min(t/2,e/2,n/2,o),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:r,radius:o},a===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let c=new O,h=new O,f=new O(t,e,n).divideScalar(2).subScalar(o),u=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,m=u.length/6,v=new O,_=.5/a;for(let g=0,b=0;g<u.length;g+=3,b+=2)switch(c.fromArray(u,g),h.copy(c),h.x-=Math.sign(h.x)*_,h.y-=Math.sign(h.y)*_,h.z-=Math.sign(h.z)*_,h.normalize(),u[g+0]=f.x*Math.sign(c.x)+h.x*o,u[g+1]=f.y*Math.sign(c.y)+h.y*o,u[g+2]=f.z*Math.sign(c.z)+h.z*o,d[g+0]=h.x,d[g+1]=h.y,d[g+2]=h.z,Math.floor(g/m)){case 0:v.set(1,0,0),p[b+0]=Rn(v,h,"z","y",o,n),p[b+1]=1-Rn(v,h,"y","z",o,e);break;case 1:v.set(-1,0,0),p[b+0]=1-Rn(v,h,"z","y",o,n),p[b+1]=1-Rn(v,h,"y","z",o,e);break;case 2:v.set(0,1,0),p[b+0]=1-Rn(v,h,"x","z",o,t),p[b+1]=Rn(v,h,"z","x",o,n);break;case 3:v.set(0,-1,0),p[b+0]=1-Rn(v,h,"x","z",o,t),p[b+1]=1-Rn(v,h,"z","x",o,n);break;case 4:v.set(0,0,1),p[b+0]=1-Rn(v,h,"x","y",o,t),p[b+1]=1-Rn(v,h,"y","x",o,e);break;case 5:v.set(0,0,-1),p[b+0]=Rn(v,h,"x","y",o,t),p[b+1]=1-Rn(v,h,"y","x",o,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}}});function Qd(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),o={},a={},l=i[0].morphTargetsRelative,c=new ke;c.morphTargetsRelative=l;let h=0;for(let f=0;f<i.length;++f){let u=i[f],d=0,p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(l!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,m,f),h+=m}}if(e){let f=0,u=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let m=0;m<p.count;++m)u.push(p.getX(m)+f);f+=i[d].attributes.position.count}c.setIndex(u)}for(let f in o){let u=Kd(o[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,u)}for(let f in a){let u=a[f][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let d=0;d<u;++d){let p=[];for(let v=0;v<a[f].length;++v)p.push(a[f][v][d]);let m=Kd(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(m)}}}return c}function Kd(i){let t,e,n,r=-1,o=0;for(let h=0;h<i.length;++h){let f=i[h];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=f.isInterleavedBufferAttribute?ln:f.gpuType;if(r===-1&&(r=u),r!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=f.count*e}let a=new t(o),l=new nn(a,e,n),c=0;for(let h=0;h<i.length;++h){let f=i[h];if(f.isInterleavedBufferAttribute){let u=c/e;for(let d=0,p=f.count;d<p;d++)for(let m=0;m<e;m++){let v=f.getComponent(d,m);l.setComponent(d+u,m,v)}}else a.set(f.array,c);c+=f.count*e}return r!==void 0&&(l.gpuType=r),l}var Ix,hS,jd=us(()=>{_l();Ix=new Float64Array(1),hS=new Int32Array(Ix.buffer)});var Qx=Sf(()=>{zh();_l();Jd();$d();jd();var{sin:Nt,cos:ue,PI:Ae}=Math,ni=2*Ae,he="#965132",zn="#d7894f",Kt="#fff0ce",Ye="#277a76",Re="#e36152",Cn="#352538",Oe="#ffbc4c",Vi=new Ki,Qt=new mi(-8,8,4.75,-4.75,.1,150),cn=document.createElement("canvas"),tf=cn.getContext("webgl2",{antialias:!0,alpha:!1}),He=tf&&new pl({canvas:cn,context:tf,antialias:!0}),oh=new ns("#fff5ed","#ffcfcb",1.85),ti=new gi("#fff0cb",2.05);ti.position.set(-6,10,-3);var vh=new gi("#fff0dd",1.22);vh.position.set(4,5,7);Vi.add(vh);He&&(He.shadowMap.enabled=!0,He.shadowMap.type=is,ti.castShadow=!0,ti.shadow.mapSize.set(1536,1536),Object.assign(ti.shadow.camera,{left:-10,right:10,bottom:-9,top:9,near:.1,far:30}),ti.shadow.normalBias=.018,ti.shadow.bias=-2e-4,ti.shadow.radius=3.5);function lf(i){i.traverse(t=>{t.isMesh&&t.material.isMeshStandardMaterial&&(t.receiveShadow=!0,t.castShadow=!0)})}Vi.add(oh,ti);var sh=new Map,cf=new ji(1,24,16),yh=new Jn;function Px(i){return typeof i!="string"?i:(sh.has(i)||sh.set(i,new es({color:i,roughness:.79})),sh.get(i))}function yi(i,t,e,n,r){return i.add(t),t.position.set(e,n,r),t}var Ft=(i,t=0,e=0,n=0)=>yi(i,new li,t,e,n);function We(i,t,e,n,r,o,a=1,l=1,c=1){let h=yi(i,new un(t,Px(e)),n,r,o);return h.scale.set(a,l,c),h}var ht=(i,t,e,n,r,o,a=o,l=o)=>We(i,cf,t,e,n,r,o,a,l),Rt=(i,t,e,n,r,o,a,l,c=0)=>c?We(i,new vl(o,a,l,2,c),t,e,n,r):We(i,yh,t,e,n,r,o,a,l),Et=(i,t,e,n,r,o,a,l=o,c=32)=>We(i,new Er(o,l,a,c),t,e,n,r),gn=(i,t,e,...n)=>We(i,new Or(new Gs(n.map(r=>new O(...r))),16,e,8),t,0,0,0),Lx=new es({vertexColors:!0,roughness:.78});function de(i){let t=[];for(let e of[...i.children]){if(!e.isMesh||!e.material.isMeshStandardMaterial||e.material.map||e.material.vertexColors)continue;e.updateMatrix();let n=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone();n.applyMatrix4(e.matrix);let r=new Float32Array(n.attributes.position.count*3);for(let o=0;o<r.length;o+=3)e.material.color.toArray(r,o);n.setAttribute("color",new nn(r,3)),t.push(n),i.remove(e)}return t.length&&We(i,Qd(t),Lx,0,0,0),i}function Mi(i){i.removeFromParent(),i.traverse(t=>{t.isInstancedMesh&&t.dispose(),t.geometry&&t.geometry!==cf&&t.geometry!==yh&&t.geometry.dispose(),t.material?.userData.local&&(t.material.map?.dispose(),t.material.dispose())})}function ir(i,t,e,n,r,o,a,l=1){let c=document.createElement("canvas");c.width=768*l,c.height=512*l;let h=c.getContext("2d");h.scale(l,l),a(h);let f=new zs(c);f.colorSpace=je;let u=new Ei({map:f,transparent:!0});return u.userData.local=!0,We(i,new Ci(t,e),u,n,r,o)}var ef=new Ei({transparent:!0,opacity:.18,color:"#552333",depthWrite:!1});function io(i,t,e,n,r,o=.012){ht(i,ef,t,o,e,n,.008,r),ht(i,ef,t,o+.005,e,n*.76,.008,r*.78)}function eo(i,t,e,n,r=1){let o=Ft(i,t,e,n);o.scale.setScalar(r),Et(o,"#cb6243",0,.32,0,.39,.61,.27),Et(o,"#ffb476",0,.6,0,.43,.13),Et(o,he,0,.68,0,.36,.04);for(let a=0;a<11;a++){let l=2.4*a,c=a*.038,h=ht(o,["#377761","#75a852","#aaca66"][a%3],Nt(l)*c,1.35-c,ue(l)*c,.17,.56,.11);h.rotation.order="YXZ",h.rotation.y=l,h.rotation.x=c*3.6}de(o)}function ah(i,t,e,n,r){Et(i,r,t,e+.14,n,.31,.26,.4),Et(i,Kt,t,e+.28,n,.34,.06),Et(i,he,t,e+.316,n,.29,.02);for(let o=0;o<7;o++)ht(i,o%2?zn:Oe,t+.18*Nt(o),e+.34,n+.18*ue(o),.084,.057,.085)}function lh(i,t,e,n,r){Et(i,r,t,e+.19,n,.215,.38,.16),Et(i,"#653530",t,e+.388,n,.18,.01),We(i,new ts(.117,.038,8,16),r,t+.21,e+.21,n)}function Dx(i,t,e,n,r,o){ht(i,o,t,e,n,r,.009,r*.76);for(let a=-1.5;a<2;a++)ht(i,o,t+a*r*.72,e,n-r*(1.45-.25*a*a),r*.31,.009,r*.42)}function Nx(i,t,e,n,r,o){let a=Ft(i,t,0,e);for(let[c,h]of[o,Kt,o,Kt,o].entries()){let f=Et(a,h,0,.012+c*.009,0,n-c*.12,.012,n-c*.12,96);f.scale.z=r/n}for(let c=0;c<48;c++){let h=c/48*ni;Rt(a,Kt,(n-.69)*ue(h),.061,(n-.69)*r/n*Nt(h),.12,.012,.12).rotation.y=.785}let l=Ft(a);return Dx(l,0,.066,.23,.49,Kt),de(l),a.userData.motif=l,de(a),a}function Ux(i,t,e){let n=["#efb789","#a76851","#ffd2a0"][e],r=["#63303b","#39243a","#be6938"][e];ht(i,[Re,Ye,Oe][e],t,.94,-3.18,.54,.79,.43),ht(i,r,t,1.96,-3.26,.56,.62,.51),ht(i,n,t,1.88,-3.06,.49,.5,.44),ht(i,r,t-.13,2.24,-2.85,.43,.18,.27).rotation.z=.3;for(let o of[-1,1])ht(i,Cn,t+o*.19,1.91,-2.65,.042,.065,.038),ht(i,n,t+o*.36,1.39,-2.5,.14);lh(i,t,1.36,-2.36,Kt)}var no,cs,rh,pn,ki,hs,nf,ch,hh,uh,hf,dh;function Fx(i,t,e){let n=ir(i,60,48.95,0,.001,19.93,r=>{r.scale(.4,.4),r.translate(576,0);let o=r.createRadialGradient(350,168,40,384,215,412);o.addColorStop(0,"#ffecb600"),o.addColorStop(.58,"#83312019"),o.addColorStop(1,t?"#180f33cf":"#62203190"),r.fillStyle=o,r.fillRect(-576,0,1920,1280),r.lineWidth=.65;for(let a=0;a<55;a++){let l=a*512/22;for(let c=0;c<43;c++){let h=(a*131+c*57)%1920-576,f=l+2+(c*11+a*17)%19;r.strokeStyle=c%3?"#8f432520":"#fff3bd39",r.beginPath(),r.moveTo(h,f),r.bezierCurveTo(h+21,f+2,h+35,f-2,h+49+c,f),r.stroke()}for(let c=-4;c<9;c++){let h=384+(c-2.5+.5*(a%2))*153.6+5;r.fillStyle="#79382559";for(let f of[5,18])r.beginPath(),r.arc(h,l+f,.83,0,ni),r.fill()}}if(!t){r.transform(1,0,.37,1,-55,0);let a=r.createLinearGradient(0,20,0,389);a.addColorStop(0,e?"#ffcd7399":"#fff5bf77"),a.addColorStop(1,"#ffebae00"),r.fillStyle=a;for(let l=0;l<4;l++)r.fillRect(164+l*111,12,101,395)}});n.rotation.x=-Ae/2,n.material.depthWrite=!1}function Ox(i,t,e){let n=Ft(i,0,-.8,-11.65),r=["#c55043","#387575","#965a4d"],o=new pi;o.moveTo(-.22,0),o.lineTo(.22,0),o.lineTo(0,.18);for(let a=0;a<10;a++){let l=a*.49-1.6,c=.32+.32*(.5+.5*Nt(a*7.8)),h=.08+.21*ue(a*.75),f=[Kt,"#ffbd77","#ed9680","#f4e3ba"];Rt(n,t?"#536080":f[a%4],l,h+c/2,0,.44,c,.43),We(n,new Ii(o),t?"#536080":f[a%4],l,h+c,.215);for(let u of[-1,1])Rt(n,t?"#323b62":r[a%3],l+u*.126,h+c+.088,0,.341,.06,.52).rotation.z=-u*.68,Rt(n,t||e?"#ffe798":"#406b71",l+u*.097,h+c*.68,.219,.067,.1,.02);Rt(n,r[a%3],l+.09,h+c+.11,-.08,.068,.25,.07),Rt(n,Ye,l,h+.095,.22,.088,.19,.02)}de(n),hh=Ft(i);for(let a=0;a<2;a++){let l=Ft(hh),c=Te(t?"#92bdd2":e?"#ffde95":"#befff6");c.transparent=!0,c.opacity=.68;let h=yi(l,new Sr(yh,c,18),0,0,0);for(let f=0;f<18;f++){let u=(f*3.79+a*2.37)%11-5.5,d=-8.05-(f*1.73+a)%3.1;h.setMatrixAt(f,new ae().makeScale(.12+.14*(1+Nt(f)),.009,.045).setPosition(u,-.862,d))}}}function ei(i,t,e,n,r,o){let a=ir(i,r,r,t,e,n,l=>{l.scale(1.5,1);let c=l.createRadialGradient(256,256,1,256,256,256);c.addColorStop(0,o+"c0"),c.addColorStop(.34,o+"50"),c.addColorStop(1,o+"00"),l.fillStyle=c,l.fillRect(0,0,512,512)},.25);return a.material.depthWrite=!1,a.material.blending=Vr,a}var Te=i=>{let t=new Ei({color:i});return t.userData.local=!0,t};function Bx(i){rh&&Mi(rh);let t=i.bay?.lights?i.bay.chapter:0,e=rh=Ft(Vi),n=i.sky==="night"||t>=6&&i.bay.night,r=!n&&i.sky==="golden",o=rooms[i.currentRoom-1];oh.color.set(n?"#c3c6ff":r?"#ffcdaf":"#fff5ed"),ti.color.set(n?"#ffd097":r?"#ffb16b":"#fff0cb"),ti.intensity=n?.58:2.4,vh.intensity=n?.67:1.04,oh.intensity=n?1.18:1.31;let a=n?"#263262":r?"#ff9585":"#78d2eb";Vi.background=new qt(a),ir(e,32,12,0,-.8,-13,u=>{let d=u.createLinearGradient(0,40,0,310);d.addColorStop(0,a),d.addColorStop(1,n?"#a079a2":r?"#ffe593":"#fff4cd"),u.fillStyle=d,u.fillRect(0,0,768,512),u.fillStyle="#fffae2";for(let p=0;p<55;p++)u.beginPath(),u.ellipse(70+p*113%640,120+p*51%140,n?1:24,n?1:6,0,0,ni),u.fill()}),ht(e,Te(n?"#f0f7ff":"#fff4bc"),2.55,1.2,-11,.61),ei(e,2.55,1.2,-10.9,3,n?"#acdbff":"#ffdd88"),Ox(e,n,r),Rt(e,Te(n?"#355579":r?"#d58179":"#50bcc4"),0,-.96,-8.7,30,.12,9);for(let u=0;u<60;u++)ht(e,n?"#6687a3":r?"#ffc989":"#90e4df",u*3.71%17-8.5,-.88,-5-u*1.615%6,.12+u%4*.09,.012,.033);for(let u=0;u<7;u++)ht(e,n?"#434771":"#7cb3a1",u*3-9,-1.11,-11.6,2.5,.46+.25*ue(u*2),1.2);let l=-2.62+.2*(i.currentRoom-1);ht(e,Ye,l,-1.12,-9.6,1.32,.42,.71),Et(e,Kt,l,-.32,-9.6,.24,2.14,.42);for(let u=0;u<2;u++)Et(e,Re,l,-.81+u*.86,-9.6,.37-.072*u,.38,.4-.072*u);Et(e,Cn,l,.79,-9.6,.39,.11),Et(e,Te("#ffe578"),l,1.04,-9.6,.218,.44),Et(e,Re,l,1.42,-9.6,.02,.4,.38);for(let u=0;u<8;u++){let d=u*Ae/4;Et(e,Cn,l+.28*Nt(d),1.02,-9.6+.28*ue(d),.018,.46)}hf=ei(e,l,1.05,-9.22,1.84,"#ffcd62"),pn=Ft(e,0,-.91,-10.04),Rt(pn,Re,0,.12,0,1.19,.25,.36,.12),Et(pn,he,0,.68,0,.024,1.3);for(let u of[-1,1]){let d=new pi;d.moveTo(.04*u,.31),d.lineTo(.54*u,.31),d.lineTo(.04*u,u<0?1.34:1.04);let p=Te(u<0?"#fff9e0":"#ffd36a");p.side=bn,We(pn,new Ii(d),p,0,0,0)}Rt(pn,Kt,0,.19,.187,1.1,.048,.02);for(let u=-1;u<=1;u++)ht(pn,Cn,u*.26,.094,.185,.045,.045,.012);if(Rt(pn,Re,.124,1.32,0,.25,.107,.04),de(pn),Fx(e,n,r),dh=Ft(e),t>=6)for(let u=0;u<14;u++){let d=Ft(dh);Et(d,Te(u%3?"#ffb04e":"#ff8560"),0,0,0,.117,.31,.095,6),Et(d,he,0,-.165,0,.09,.024),ei(d,0,0,.09,.95,"#ffb54d")}if(t){gn(e,he,.017,[-5.8,4.84,-3.78],[0,4.04,-3.78],[5.8,4.84,-3.78]);for(let u=-9;u<=9;u++){let d=u*.594,p=4.04+.024*d*d,m=[Oe,Re,Ye,Kt][(u+12)%4];if(t>=5&&u%2===0){Et(e,he,d,p-.11,-3.78,.023,.24),ht(e,Te(u%4?"#ff8b57":"#ffce68"),d,p-.45,-3.78,.245,.31,.235);for(let v of[-1,1])Et(e,Cn,d,p-.45+.283*v,-3.78,.132,.068);ei(e,d,p-.45,-3.45,n?1.54:.77,"#ffb858")}else Et(e,m,d,p-.2,-3.78,.209,.41,.002,3).rotation.y=.55}if(t>=3&&(Et(e,he,-6.37,2.14,-2.31,.228,.11),ht(e,Oe,-6.37,2.25,-2.31,.18,.19,.18),ht(e,Kt,-6.37,2.46,-2.31,.061)),t>=7){ht(e,Oe,.04,1.82,-4,.32,.42,.29),ht(e,Oe,.04,2.26,-4,.42,.33,.31);for(let u of[-1,1])Et(e,Oe,.04+u*.24,2.58,-4,.018,.3,.135),ht(e,Cn,.04+u*.16,2.3,-3.71,.031);ht(e,Re,.04,2.11,-3.7,.054)}}Rt(e,he,0,-.21,26,110,.25,62),Rt(e,"#703e39",0,18,-4.88,110,24,.4);for(let u of[-1,1]){Rt(e,"#ecb678",u*23,3.58,-4.65,27,5.1,.38),Rt(e,Ye,u*23,.65,-4.54,27,1.35,.31),Rt(e,zn,u*23,1.33,-4.26,27,.19,.61);for(let d=0;d<5;d++){let p=u*(10.15+3.46*d);Rt(e,he,p,3.03,-4.32,.32,6.12,.37);for(let m of[2.4,3.96]){Rt(e,zn,p+u*1.72,m,-4.01,3.08,.13,.61);for(let v=0;v<7;v++){let _=.55+.19*ue(v*5+d+m);Rt(e,[Ye,Re,Kt,"#a24e3c"][v%4],p+u*(.57+v*.268),m+.06+_*.5,-4.01,.25,_,.34)}}}eo(e,u*9.91,0,-2.16,1.61)}Rt(e,he,0,-.18,3.8,24,.23,19);for(let u=0;u<55;u++)for(let d=-6;d<=6;d++)Rt(e,["#e8a569","#f3b677","#eeb074","#edab6c"][(d+6+3*u)%4],d*4.8+u%2*2.4,-.062,u*.89-4.1,4.78,.12,.88,Math.abs(d)<3&&u<14?.028:0);Rt(e,Ye,0,.66,-4.54,24,1.34,.31);for(let u=-18;u<=18;u++)Rt(e,"#438e84",u*.5,.66,-4.36,.45,1.16,.06);for(let u of[.13,1.33])Rt(e,zn,0,u,-4.26,23,.19,.61,.045);for(let u of[-1,1]){Rt(e,"#ffe0a6",u*7.7,3.8,-4.6,4,5.3,.46);for(let d of[5.82,3.89])Rt(e,Kt,d*u,3.74,-4.42,.21,4.65,.33);Rt(e,he,u*5.98,3.6,-4.41,.16,4.5,.37)}Rt(e,he,0,7.1,-4.43,24,3.5,.4);for(let u=0;u<6;u++)Rt(e,u%2?zn:"#c3804a",0,5.9+u*.48,-4.19,23,.46,.14);Rt(e,"#693735",0,5.8,-3.93,24,.17,.42,.04);for(let u=-2;u<=2;u++){let d=u*4;gn(e,Cn,.018,[d-2,6.69,-3.84],[d,6.12,-3.84],[d+2,6.69,-3.84]);for(let p=-2;p<=2;p++){let m=6.12+.09*p*p;Et(e,Ye,d+p*.8,m-.05,-3.84,.045,.12),ht(e,Te("#ffec9c"),d+p*.8,m-.17,-3.84,.095,.13,.095)}}for(let u=-10;u<=10;u++){let d=u%2?Kt:Re;Rt(e,d,u*.59,5.45,-4.1,.6,1.45,.32),ht(e,d,u*.59,4.73,-4.1,.3,.25,.16)}for(let u of[-4.84,4.84])Et(e,he,u,5,-2.83,.03,2.3),ht(e,Te("#fff0a4"),u,3.88,-2.83,.25),Et(e,Ye,u,4.1,-2.83,.17,.45,.61),Et(e,Oe,u,3.88,-2.83,.62,.06),Et(e,Oe,u,4.38,-2.83,.105,.18),ei(e,u,3.8,-2.35,n?2.54:1.55,"#ffbc63");if(n||r)for(let u of[-4.84,4.84]){let d=new Xs("#ffb054",n?10:4,6,1.7);yi(e,d,u,3.54,-2.61)}if(eo(e,-3.45,1.43,-4,.79),eo(e,5.21,1.43,-4,.65),i.active.includes("plant")){eo(e,3.4,3.02,-3.8,.97);for(let u of[-1,1])Rt(e,he,3.4+u*.25,4.13,-3.8,.028,2.34,.03).rotation.z=u*.22}for(let u of[-1,1]){let d=u*4.88,p=u<0?o.left[1]:o.right[1];io(e,d,-2.92,1.44,.85);for(let m of[-1,1])Et(e,he,d+m*.81,.38,-2.8,.09,.75,.14);Rt(e,he,d,.67,-2.88,2.39,.31,1.57,.14),Rt(e,p,d,.93,-2.88,2.37,.38,1.59,.18),Rt(e,p,d,1.32,-3.55,2.4,1.28,.34,.17);for(let m=-1;m<=1;m++)ht(e,Kt,d+.66*m,1.59,-3.37,.052)}let c=Ft(e,-7.18,3.86,-4.25);ht(c,Ye,0,0,0,.64,.64,.11),ht(c,Kt,0,0,.08,.54,.54,.06);for(let u=0;u<12;u++)ht(c,he,.44*Nt(u*Ae/6),.44*ue(u*Ae/6),.144,.027);for(let u of[-.65,1.1])Rt(c,Cn,.172*Nt(u),.172*ue(u),.156,.04,.35,.024).rotation.z=-u;ht(c,Re,0,0,.19,.055),de(c),uh=Ft(e,-7.18,2.53,-2.06);for(let u of[-1,1]){let d=Te("#fff9eb");d.transparent=!0,d.depthWrite=!1,gn(uh,d,.014,[u*.31,0,0],[u*.36,.12,0],[u*.29,.22,0],[u*.32,.32,0])}for(let u=0;u<5;u++)Rt(e,"#aa6541",-7.9+u*.37,.95,-1.69,.325,1.58,.037,.018);Rt(e,he,-7.15,1,-2.7,1.89,2,2,.07),Rt(e,zn,-7.15,2,-2.7,2.16,.17,2.14,.06),Rt(e,Ye,-7.18,2.63,-2.88,1.51,1.18,.94,.13),Rt(e,Cn,-7.18,2.49,-2.39,1.22,.72,.26,.05);for(let u of[-1,1])lh(e,-7.18+.31*u,2.1,-2.1,Kt),Et(e,Oe,-7.18+.31*u,2.78,-2.19,.104,.21),lh(e,-7.18+.31*u,3.23,-2.94,Re);Rt(e,he,6.99,3.18,-4.21,1.83,2.37,.15,.07),Rt(e,"#224846",6.99,3.18,-4.11,1.67,2.21,.08),ir(e,1.61,2.14,6.99,3.18,-4.05,u=>{u.scale(2,1),u.textAlign="center",u.fillStyle=Kt,u.font="italic bold 75px Georgia",u.fillText("Menu",192,116),u.font="48px Georgia",["Latte   \xB7  4","Mocha  \xB7  5","Tea       \xB7  3"].forEach((d,p)=>u.fillText(d,192,218+73*p)),u.fillStyle="#ffa89b",u.fillText("\u2665",192,454)});for(let u=0;u<3;u++){let d=3.03+u*.214;Rt(e,[Re,Ye,Oe][u],d,1.72,-3.98,.2,.58+.12*u,.35,.02),Rt(e,Kt,d,1.59,-3.79,.187,.055,.022)}eo(e,7.14,0,-2.39,1.67),no=Nx(e,0,1.75,4.94,3.41,i.active.includes("rug")?"#f39c38":i.currentRoom===1?"#459f96":o.right[1]),i.owned.includes("bench")&&Rt(e,zn,0,.82,-3.76,3.67,.31,1.28,.11),i.active.includes("cozy")&&(ht(e,Re,0,.29,-2.22,1.42,.41,.81),ht(e,i.active.includes("blanket")?Ye:Kt,0,.62,-2.22,1.28,.15,.75));let h=regularCount(i);hs=Ft(e),h&&(Et(e,he,0,.65,-2.68,.22,1.3),Rt(e,zn,0,1.25,-2.58,h*1.7+1,.21,1.31,.1),guestSeats[h].forEach((u,d)=>Ux(e,(u/9.6-50)*.136,d)),ht(hs,"#d4e5e3",-.17,0,0,.142,.054,.099),Rt(hs,"#d4e5e3",.13,0,0,.47,.055,.067),de(hs)),i.rail.forEach((u,d)=>{let p=1+d*.84;Rt(e,Kt,p,3.99,-4,.73,.68,.054).rotation.z=.08,Rt(e,["#89bfc6",Re,Oe][d],p,4.04,-3.96,.6,.44,.03).rotation.z=.08,Rt(e,zn,p,4.32,-3.9,.08,.23,.09)}),cs=Ft(e),Rt(cs,he,-6.76,.083,5.01,2.18,.16,1.12,.07),ah(cs,-6.96,.16,5.01,Re),ah(cs,-6.08,.16,5.01,Ye),de(cs),ki=Ft(e);let f=["#f25c58","#427ddb","#ffa770","#e6ddfa"][i.ballColor];ht(ki,f,0,0,0,.365);for(let u=0;u<8;u++)We(ki,new ts(.363,.017,6,36),u%2?Kt:f,0,0,0).rotation.set(u*.3,u*.71,0);de(ki),ch=Ft(e);for(let u=0;u<27;u++)ht(ch,Te("#fff5c3"),Nt(u*17)*7,0,ue(u*29)*3,.012+u%3*.006);de(e),lf(e),e.children.at(-1).castShadow=!1}function zx(i,t,e,n,r,o,a){let l=document.createElement("canvas");l.width=l.height=512;let c=l.getContext("2d");function h(d,p,m,v,_,g=0){c.fillStyle=d,c.beginPath(),c.ellipse(p,m,v,_,g,0,ni),c.fill()}if(c.fillStyle=i,c.fillRect(0,0,512,512),a&&i!==t){let d=c.createRadialGradient(256,284,89,256,284,247);d.addColorStop(0,t),d.addColorStop(1,i),c.fillStyle=d,c.fillRect(0,0,512,512)}if(e&&(h(e,125,94,115,142,-.6),h(e,445,335,90,120,.5),h(e,54,299,50,59)),n===0){for(let d=-1;d<=1;d++)h(r,256+d*65,50,17,118-d*d*21,-d*.18);for(let d of[-1,1])for(let p of[0,1])h(r,256+d*237,273+p*54,69,13,-d*.17)}else if(n===1){c.lineWidth=28,c.strokeStyle=r,c.lineCap="round";for(let d of[-1,1])c.beginPath(),c.moveTo(256+d*25,0),c.bezierCurveTo(256+d*20,220,256+d*155,80,256+d*160,39),c.stroke(),c.beginPath(),c.arc(256+d*243,263,58,0,ni),c.stroke()}else if(n===2){for(let d=0;d<14;d++)h(r,93+d*93%341,16+d*47%134,17,21,d);for(let d of[-1,1])for(let p=0;p<4;p++)h(r,256+d*(193+p%2*37),209+39*p,16,15)}o===2&&(h(Kt,256,357,51,189),h(Kt,256,461,140,109));let f=new zs(l);f.colorSpace=je;let u=new es({map:f});return u.userData.local=!0,u}function sf(i,t,e,n,r,o,a,l){let c=new ji(1,44,32),{position:h,uv:f}=c.attributes;for(let u=0;u<h.count;u++)f.setXY(u,.5+.5*h.getX(u),.5+.5*h.getY(u));We(i,c,t,e,n,r,o,a,l)}function Mh(i){let t=field(i.g,i.sex),[e,,n,r,o,a]=parts(t),l=fur[e%6],c=a?pointCoats[e%6]:l,h=e>=6?fur[e>=8?5:4]:null,f=stripes[e%6],u=a?"#62cfff":e%2?"#8dddb1":"#ffce61",d=Ft(Vi),p=Ft(d),m=Ft(p,0,1.42,.09),v=Ft(p),_=Ft(p),g=Ft(p);io(g,0,.03,.87,.61,.025);let b=Ft(p,.36,.33,-.28),E=[],A=[],P=[],T=[],x=i.id%2?1:-1;if(b.position.x*=x,gn(b,l,r?.205:.136,[0,0,0],[x*.61,.02,-.1],[x*.87,.3,.04],[x*.8,.79,.07]),ht(b,h||l,x*.8,.79,.07,r?.207:.137),n>=0)for(let U=0;U<3;U++)ht(b,f,x*(.87-U*U*.011),.33+U*.15,.062,r?.212:.145,.057,r?.212:.145);de(b);let y=Ft(p);if(gn(y,l,r?.205:.145,[.24,.39,-.54],[.84,.32,-.37],[1,.21,.08],[.85,.17,.56],[.45,.17,.81],[.14,.18,.89]),ht(y,h||l,.14,.18,.89,r?.207:.148),n>=0)for(let U=0;U<3;U++)ht(y,f,.31+U*.16,.17,.86-U*U*.028,.052,r?.21:.15,r?.21:.15).rotation.y=U*.26;de(y);let C=U=>zx(c,l,h,n,f,o,U);sf(v,C(!1),0,0,0,.61,.74,.57),(o||r)&&ht(v,o?Kt:c,0,.09,.39,.43,.48,.23),sf(m,C(!0),0,0,0,.87,.717,.698);for(let U of[-1,1]){let z=Ft(m,U*.53,.45,0);if(Et(z,l,0,.126,0,.068,.72,.345).scale.z=.69,ht(z,l,0,.477,0,.071,.072,.054),Et(z,"#ff9b93",0,.17,.111,.032,.448,.212).scale.z=.48,P.push(de(z)),r)for(let K of[0,1,2])Et(m,c,U*(.77-K*.048),-.12-K*.113,0,.01,.46,.181).rotation.z=U*(-1.32-K*.31);let X=Ft(m,U*.344,-.025,.63);X.rotation.y=U*.28,ht(X,"#291d31",0,0,0,.158,.187,.079),ht(X,u,0,-.015,.026,.14,.164,.063),ht(X,"#21192b",0,.016,.047,.107,.136,.065),ht(X,"#ffffff",-.041,.075,.103,.044),ht(X,Kt,.043,-.043,.108,.019),A.push(de(X));let k=Ft(m,U*.344,-.018,.656);k.rotation.y=U*.39,gn(k,e===0?"#ead6ae":"#352538",.021,[-.12,-.02,0],[-.06,.02,.02],[0,.032,.024],[.06,.02,.02],[.12,-.02,0]),T.push(de(k)),ht(m,"#e58d85",U*.502,-.202,.542,.089,.043,.028).rotation.y=U*.52,ht(m,o===2?Kt:e===0?"#81717c":"#ffe1b9",U*.093,-.206,.671,.134,.103,.061),gn(m,Cn,.014,[0,-.211,.738],[U*.059,-.258,.734],[U*.125,-.232,.733]);for(let K of[0,1])gn(m,e===0?Kt:"#684445",.009,[U*.57,-.19-.076*K,.474],[U*.785,-.2-.108*K,.43],[U*1.013,-.156-.21*K,.383]);for(let K of[!1,!0]){let q=ht(p,c,0,0,0,1),nt=ht(p,c,0,0,0,1),ft=ht(p,o?Kt:l,0,0,0,.187,.142,.222);E.push({d:U,front:K,thigh:q,shin:nt,paw:ft})}}if(ht(m,"#6f3a47",0,-.174,.743,.085,.057,.044),ht(m,"#ffaca7",0,-.16,.767,.069,.038,.03),i.wear){let U=i.wear==="bow"?Re:"#64dbc0";if(ht(_,U,0,.88,.032,.64,.144,.597),i.wear==="bow"){for(let z of[-1,1])ht(_,U,z*.166,.849,.618,.161,.136,.09).rotation.z=z*.34;ht(_,Oe,0,.85,.69,.096)}else Rt(_,U,.22,.64,.572,.21,.56,.11,.053).rotation.z=.34}de(m),de(_);let w=Ft(d,0,0,.89);ah(w,0,0,0,Re),de(w);let I=Ft(d),D=new pi;D.moveTo(0,-.14),D.bezierCurveTo(-.32,.08,-.09,.22,0,.09),D.bezierCurveTo(.09,.22,.32,.08,0,-.14);for(let U=0;U<3;U++)We(I,new Ii(D),Te(U===1?"#ffbb7d":"#fa5c63"),0,0,0);let L=We(d,new ts(.98,.023,7,72),Te("#fff2ae"),0,.036,0);return L.rotation.x=Ae/2,lf(d),{root:d,body:p,trunk:v,shade:g,collar:_,curl:y,side:x,head:m,tail:b,feet:E,ears:P,eyes:A,lids:T,meal:w,ring:L,hearts:I,id:t,wear:i.wear}}function rf(i,t,e,n,r,o,a){i.position.set(t,(e+r)/2,(n+o)/2),i.rotation.x=Math.atan2(n-o,e-r),i.scale.set(a,Math.hypot(e-r,n-o)/2+a*.66,a)}function kx(i,t,e){let{walk:n,nap:r,cycle:o}=i;for(let{d:a,front:l,thigh:c,shin:h,paw:f}of i.feet){let u=Yd(o,l,a>0),d=t&&l&&a<0?.29:0,p=a*(l?.24+.035*n:.495-.185*n),m=(l?.424+.071*n:.104-.636*n)+n*u.reach+d,v=.145+n*u.lift+d,_=l?.35+.105*n:-.063-.442*n,g=(l?.68:.46)+(l?.26:.48)*n+e,b=(g+v)*.5,E=(_+m)*.5+(l?-1:1)*(.05+.095*n);rf(c,p,g,_,b,E,l?.175:.28-.066*n),rf(h,p,b,E,v,m,.165-.023*n);for(let A of[c,h])A.position.y*=1-.56*r,A.scale.multiplyScalar(1-.48*r);f.position.set(p+(l?-.31:.24)*r,v,m+r*(l?.24:-.25))}}function Sh(i,t,e,n,r,o,a){let{walk:l,nap:c,cycle:h,side:f}=i,u=.033*l*Math.cos(h*2*ni),d=.016*Math.sin(t*(e?1.8:2.68));i.body.rotation.y=i.yaw,i.shade.scale.set(1-.25*l,1,1+.69*l+.23*c),i.trunk.position.set(.19*c,.68+.26*l-.23*c+u,-.08-.12*c),i.trunk.scale.set(1-.17*l+.41*c,1-.34*l-.38*c+d,1+.68*l+.2*c),i.collar.visible=c<.5,i.collar.position.set(0,.14*l+u,.34*l),i.collar.rotation.x=.18*l,i.tail.visible=c<.5,i.curl.visible=!i.tail.visible,i.tail.position.set(f*(.36-.32*l),.33+.67*l,-.28-.45*l),i.tail.rotation.set(.22*Nt(2*t)*(1-l),f*1.5*l,f*.54*l+.18*ue(t*2.3),"YZX"),i.head.rotation.set(...Zd(e,c,l,xh,i.x,t,n,r,a)),i.head.position.set(-.31*c,(n?1.08:1.42)-.15*l-.62*c+u+.028*Nt(2.4*t)*(1-c),.09+.66*l+.35*c);let p=a?1:Math.min(1,Math.abs(t%4.5-2.5)*11),m=e||c>.55||r||p<.2;i.eyes.forEach(v=>{v.visible=!m,v.scale.y=p}),i.lids.forEach(v=>{v.visible=m,v.scale.y=e?-1:1}),i.ears.forEach((v,_)=>v.rotation.z=(_?-1:1)*(.33+.22*c+(e?0:.26*Math.pow(Math.max(0,Nt(t*3+_)),16)))),kx(i,o,u)}var Oi=new Map,tr=0,nr=0,Bi=!1,of=0,De=0,Pe=0,oo=null,fn=null,Ml=0,fh=null,ph=7600,Gx=new vn(new O(0,1,0),-.07),af=new Gr;function uf(i,t){return i.length<=3&&!t?Math.max(0,2.72-Math.max(1.46,Qt.right-1.36)):0}function df(i,t){let e=Math.max(0,1-Math.abs(Math.abs(i)-2.72)/2.12);return i-Math.sign(i)*t*e}function Vx(i,t){let e=Math.abs(i);return!t||e<=.6||e>=4.84?i:Math.sign(i)*(e<2.72-t?.6+(e-.6)*2.12/(2.12-t):4.84-(4.84-e)*2.12/(2.12+t))}var Gi=We(Vi,new Hs(.87,1,44),Te("#fff9ce"),0,.085,0);Gi.rotation.x=-Ae/2;Gi.material.transparent=!0;Gi.material.depthWrite=!1;var ff=-1/0,pf=0;function Hx(i){let t=cn.getBoundingClientRect();af.setFromCamera(new At((i.clientX-t.x)/t.width*2-1,1-(i.clientY-t.y)/t.height*2),Qt);let e=af.ray.intersectPlane(Gx,new O);if(!e||e.z<-.6||e.z>ro(120)||Math.abs(e.x)>8.57)return;let n=uf(roomCats(s),activity.compact),r=byId(s,selected);if(activity.stroll(s,r,Date.now(),Vx(e.x,n)/.136+50,Fh(e.z,mn.depth))){let[o,a]=activity.actions.get(r.id).target;Gi.position.set(df(yl(o),n),.085,ro(a)),ff=activity.time,pf=s.currentRoom,ph=activity.time+11e3}}var Sl=(i,t)=>Math.max(-t,Math.min(t,i)),so=new O(0,1.06,0),Tn=new O;function er(i,t,e,n){Tn.set(t,e,n).project(Qt),i.style.left=(Tn.x+1)*50+"%",i.style.top=(1-Tn.y)*50+"%"}var mn,bl=!1,bh=!1,mh=0,gh=1,yl=i=>(i-50)*.136,ro=i=>wl(i,mn.depth);function _h(i){bl=i,oo=null,bh=!0,$("resetView").hidden=!i}function mf(i,t){let e=$("profile");mh=e.offsetHeight;let n=mh+Math.max(10,parseFloat(getComputedStyle(e).bottom)||0)+5;mn=Oh(i,t,n,bl),Qt.top=mn.half,Qt.bottom=-Qt.top,Qt.right=mn.right,Qt.left=-Qt.right,Ml=mn.range,bh=!1}function Wx(i,t,e,n,r){let o=[i.currentRoom,i.sky,i.active,i.owned,i.rail,i.ballColor,regularCount(i),i.bay?.chapter,i.bay?.lights,i.bay?.night].join("/");o!==nf&&(Bx(i),nf=o),cn.isConnected||$("view").replaceChildren(cn);let a=cn.parentElement.clientWidth,l=cn.parentElement.clientHeight;if(!a||!l)return;let c=a!==De||l!==Pe||!mn||Qt.right!==mn.right;c&&(De=a,Pe=l,He.setPixelRatio(Math.min(2,devicePixelRatio,Math.sqrt(235e4/(De*Pe)))),He.setSize(De,Pe,!1),_h(!1)),(bh||mh!==$("profile").offsetHeight)&&mf(De,Pe),no.position.z=1.75+mn.depth*.46,no.scale.z=1+mn.depth*.146,no.userData.motif.scale.z=1/no.scale.z,cs.position.z=mn.depth*.88;let h=i.reduced?0:n.time/1e3,f=Math.min(.1,(r-of)/1e3);of=r;let u=(n.time-ff)/660;if(Gi.visible=u<1&&pf===i.currentRoom&&!i.reduced&&!Bi,Gi.visible&&(Gi.scale.setScalar(.15+.65*Math.sqrt(u)),Gi.material.opacity=(1-u)**2),n.time>=ph&&!Bi&&!i.reduced&&!fn&&!n.run){ph=n.time+8500+Math.random()*8e3;let I=t.filter(D=>!n.actions.has(D.id)&&D.seat%15<13);if(I.length&&t.length<=7){let D=I[Math.floor(Math.random()*I.length)],[L]=n.position(D,r);n.stroll(i,D,r,L+(L<50?1:-1)*(8+Math.random()*14),88+Math.random()*14)}}pn.position.x=1.86+1.42*Nt(h*.17),pn.rotation.z=.066*Nt(1.7*h),pn.position.y=-.91+.034*Nt(1.7*h),hh.children.forEach((I,D)=>{I.position.x=.15*Nt(h*.71+D*Ae),I.children[0].material.opacity=.55+.23*Nt(h*1.8+D*Ae)}),dh.children.forEach((I,D)=>{let L=(D*.618+h*.049)%1;I.position.set(D*4.354%10-5+.39*Nt(h*.4+D),-.68+L*6,-8.6+D%3),I.scale.setScalar(Math.min(1,L*9,(1-L)*9))}),hf.material.opacity=.35+.55*Math.pow(.5+.5*ue(h*1.6),5),uh.children.forEach((I,D)=>{let L=(.54*h+D*.34+.21)%1;I.position.set(.03*Nt(5*h+D),.29*L,0),I.material.opacity=.55*Nt(L*Ae)}),ch.children.forEach((I,D)=>I.position.y=(D*1.618+h*.13)%5);for(let[I,D]of Oi)t.some(L=>L.id===I)||(Mi(D.root),Oi.delete(I));for(let I of t){let D=Oi.get(I.id);(!D||D.wear!==I.wear||D.id!==field(I.g,I.sex))&&(D&&Mi(D.root),Oi.set(I.id,D=Mh(I)));let L=n.actions.get(I.id),U=L?.type,z=n.busy(I.id,r)==="play",[X,k]=n.position(I,r),K=df(yl(X),uf(t,n.compact)),q=ro(k),nt=Math.max(0,Math.min(1,(49-k)/9)),ft=L?.seat===2?.69:L?.seat===3?.9:1.04,Tt=1+Math.min(1,mn.depth/10)*(n.compact?.14:t.length<4?.45:.22)*(1-nt),et=(adult(I,r)?1:.67)*(n.compact?.83:t.length<4?1.12:1)*Tt,rt=U==="sleep"&&(L.seat===void 0||L.instant||n.time-L.start>=900&&L.until-n.time>=900);xl(D,K,q,n.time,et,rt,i.reduced);let Q=U==="love",st=U==="food"&&D.walk<.25,Z=h+I.id*2.7,wt=z&&!i.reduced?.21*Math.max(0,Nt(h*8))*D.walk:0;D.root.position.set(K,.072+wt+nt*(n.run?.spoon&&n.run.id===I.id?1.32:ft),Math.max(-2.87,q)),D.root.scale.setScalar(et),Sh(D,Z,rt,st,Q,z,i.reduced),D.meal.visible=st&&(k<92||X>4||L.instant),D.ring.visible=e===I.id&&!Bi&&!document.body.classList.contains("quiet"),D.hearts.visible=Q,Q&&D.hearts.children.forEach((Mt,Zt)=>{let ee=i.reduced?.45:(h*1.1+Zt/3)%1;Mt.position.set((Zt-1)*.52+.08*Nt(ee*6),2.2+ee*.95,.3),Mt.rotation.x=-.3,Mt.scale.setScalar(Math.sin(ee*Ae))});let Gt=$("pet"+I.id);if(Gt){Gt.classList.add("hit"),Gt.classList.toggle("active",e===I.id);let Mt=rt?"z z z":st?"Yum!":I.name;Gt.dataset.name!==Mt&&(Gt.dataset.name=Mt);let Zt=et*100/Qt.right+"%";Gt.style.getPropertyValue("--size")!==Zt&&Gt.style.setProperty("--size",Zt),Gt.style.height=et*(112-29*D.nap)/Qt.top+"%"}}let d=Oi.get(e)?.root;$("zoom").disabled=!d,fh!==e&&(oo=null,fh=e);let p=i.reduced||fn||c?1:1-Math.exp(-f*9);tr+=((Bi&&d?1:0)-tr)*p;let m=Math.max(0,Qt.right-1.27),v=d?.position.x||0,_=v-Sl(v,m),g=n.busy(e,r),b=Sl(g?_:oo??_,Ml),E=mn.center;Bi&&d?Tn.copy(d.position).y+=(1.02-.27*Oi.get(e).nap)*d.scale.x:bl&&d?Tn.set(b,.92,d.position.z):Tn.set(b,E,0),so.lerp(Tn,p);let A=tr*nr;gh=Math.max(1,(d?.scale.x||1)/1.12),Qt.zoom=1+tr*(Math.min(Qt.top/1.94,Qt.right/1.84)/gh-1);let P=mn.pitch*(1-tr)+tr*.245;Qt.position.set(Nt(A)*ue(P),Nt(P),ue(A)*ue(P)).multiplyScalar(70).add(so),Qt.lookAt(so),Qt.updateProjectionMatrix(),Qt.updateMatrixWorld();for(let[I,D]of Oi){let L=$("pet"+I),U=D.root.position;if(!L)continue;let z=I===e?"Hold to pet":"Select or hold to pet";L.title!==z&&(L.title=z),L.style.zIndex=String(20+Math.round(U.z*2)),er(L,U.x,U.y+D.root.scale.x*(1.18-.31*D.nap),U.z);let k=((1-Tn.y)/2+D.root.scale.x*(.56-.145*D.nap)/Qt.top)*Pe>Pe-(De<=640||Pe<=520?105:128);L.classList.contains("above")!==k&&L.classList.toggle("above",k)}ki.visible=i.ballOut;let[T,x]=n.ball;ki.position.set(yl(T),.43,ro(x)-.72),ki.rotation.z=-n.angle*Ae/180,$("roll3")&&er($("roll3"),...ki.position.toArray());let y=n.run?.hits||0;$("roll3")&&($("roll3").dataset.hits=y&&!n.run?.spoon?"\xD7"+y:"");let C=n.run?.spoon,w=C?Math.min(1,Math.max(0,(n.time-n.run.at-spoonTap)/(spoonLand-spoonTap))):0;hs.position.set(yl((C?.x??spoonHome(regularCount(i))[0])/9.6),1.43-1.335*w*w,C?-2.04+(ro(C.y/5.7)+2.04)*w:-2.04),hs.rotation.set(0,C?C.angle*Ae/180:.33,w*2*Ae),er($("spoonButton"),...hs.position.toArray()),$("spoonButton").disabled=!!n.run,er($("careKitButton"),-6.76,.39,5.01+cs.position.z),er($("serveCoffee"),-7.18,2.63,-2.36),er($("setSail"),pn.position.x,pn.position.y+.7,pn.position.z),He.render(Vi,Qt)}function Xx(i){Bi=i,nr=0,$("scene").classList.toggle("closeup",i),$("zoom").textContent=i?"Wide view":"Portrait"}function qx(){let i=He.getPixelRatio();He.setPixelRatio(1),He.setSize(1920,1140,!1);let t=Qt.right,e=Qt.zoom;Qt.zoom=Qt.top/1.94/gh,Qt.right=Qt.top*1920/1140,Qt.left=-Qt.right,Qt.updateProjectionMatrix(),He.render(Vi,Qt),Qt.zoom=e,Qt.right=t,Qt.left=-t,Qt.updateProjectionMatrix();let n=document.createElement("a");n.href=cn.toDataURL(),n.download="Kitties-"+Date.now()+".png",n.click(),He.setSize(De,Pe,!1),He.setPixelRatio(i)}var xh=0;if(He){let i=document.getElementById("scene");document.getElementById("resetView").addEventListener("click",()=>_h(!1)),i.addEventListener("pointerdown",t=>{t.button!==0||t.target!==cn||(fn={id:t.pointerId,start:t.clientX,y:t.clientY,from:so.x,angle:nr},cn.setPointerCapture(t.pointerId))}),i.addEventListener("pointerup",t=>{fn?.id===t.pointerId&&!Bi&&!fn.moved&&Math.abs(t.clientY-fn.y)<8&&Hx(t)}),i.addEventListener("lostpointercapture",t=>{fn?.id===t.pointerId&&(fn=null)}),i.addEventListener("pointermove",t=>{if(fn?.id===t.pointerId){let n=t.clientX-fn.start;Math.abs(n)>6&&(fn.moved=!0,Bi?(cancelPet(),nr=Sl(fn.angle+n*.004,.68)):(!bl&&De/Pe<1.23&&(_h(!0),mf(De,Pe),fn.from=Oi.get(fh)?.root.position.x||0),Ml&&(oo=Sl(fn.from-n*Qt.right*2/De,Ml))))}let e=i.getBoundingClientRect();xh=so.x+2*Qt.right*((t.clientX-e.x)/e.width-.5)/Qt.zoom}),i.addEventListener("pointerleave",()=>xh=0),document.body.classList.add("engine"),window.harbor3D={frame:Wx,drawGarden:$x,leaveGarden:Kx,drawCoast:Zx,leaveCoast:gf,closeup:Xx,snapshot:qx,follow:()=>{oo=null},turn:t=>nr=Math.max(-.68,Math.min(.68,nr+t))}}var zi=null;function Yx(i,t){let e=new Ki,n=new mi(-9,9,6,-6,.1,80),r=i===0,o=i===1,a=i===2,l=[["#56b7e0","#fff2c4","#50cec3","#125f88","#417d70","#7abd65"],["#ac6ca0","#ffd17a","#ef9584","#454b84","#824861","#ee854f"],["#131945","#605699","#436c9f","#101537","#24234d","#6d69af"]][i],[c,h,f,u,d,p]=l,m=new ns(a?"#c5caff":Kt,a?"#ad93ed":"#ffbca8",a?1.12:1.75),v=yi(e,new gi(o?"#ffcd79":a?"#92cdff":"#fff0cd",a?1.3:2.1),-4,9,4);e.add(m),e.background=new qt(c),ir(e,60,26,0,-1,-15,et=>{let G=et.createLinearGradient(0,272,0,375);G.addColorStop(0,c),G.addColorStop(1,h),et.fillStyle=G,et.fillRect(0,0,768,512),et.fillStyle=a?"#fff5c3":"#fff7dd94";for(let rt=0;rt<115;rt++){let Q=40+rt*175.95%660,st=182+rt*53.66%150;et.beginPath(),et.ellipse(Q,st,a?.85:18,a?1.3:3,0,0,ni),et.fill()}});let _=Ft(e,0,0,-12);ht(_,Te(a?"#c7fcff":"#fff7bf"),0,-1.47,0,.81),ei(_,0,-1.47,.31,5,a?"#84cbff":"#ffda78");let g=Ft(e);for(let et=-13;et<=13;et++){let G=et*1.6;if(et===2||et===3||et===-1||et%6===5)continue;let rt=.6+.35*Nt(et*1.85);ht(g,d,G,-.36,-7.42,1.34,.43+rt*.35,.87);for(let Q=0;Q<3;Q++){let st=G+Q*.49-.49;Et(g,he,st,.28,-7.32,.058,.58),r?Et(g,p,st,.48+rt*.53+.16*Nt(et+Q),-7.32,.015,.71+.53*rt,.38,8):ht(g,Q===1&&!a?"#ffbc5c":p,st,.36+rt*.46+.22*Nt(et+Q),-7.32,.45,.26+.29*rt,.35)}}de(g),g.position.z=1.08,g.scale.y=.74;let b=Ft(e);Rt(b,he,0,.09,0,1.06,.17,.28,.066),Et(b,he,0,.58,0,.021,1.02);for(let et of[-1,1]){let G=new pi;G.moveTo(.04*et,.26),G.lineTo(.46*et,.26),G.lineTo(.04*et,et===1?.83:1),We(b,new Ii(G),Te(et===1?"#ff8461":"#fff5cf"),0,0,0).material.side=bn}b.scale.setScalar(.71);let E=Ft(e,0,0,-6.69);ht(E,d,0,-.17,0,1.85,.54,.84),Et(E,a?"#7771a4":Kt,0,1.43,0,.38,2.38,.68),Et(E,he,0,2.63,0,.63,.17),Et(E,Te("#ffe8a0"),0,2.97,0,.38,.53),Et(E,o?Ye:Re,0,3.54,0,.016,.79,.7);let A=Ft(E,0,2.34,.79);if(o){for(let et=0;et<4;et++){let G=Ft(A);G.rotation.z=et*Ae/2,Rt(G,he,0,.78,0,.08,1.6,.062),Rt(G,Kt,.18,1.02,0,.29,1.1,.052),de(G)}ht(A,Oe,0,0,.06,.15)}else{for(let et=0;et<2;et++)Et(E,a?"#474573":Re,0,.75+et*.99,0,.642-et*.123,.37,.67-et*.123);ei(E,0,2.93,.36,a?4:2,"#ffd966")}de(E);let P=new En({uniforms:{uTime:{value:0},topColor:{value:new qt(f)},baseColor:{value:new qt(u)},shine:{value:new qt(a?"#71f6fa":o?"#ffe89a":"#e7fff5")},sunX:{value:2}},vertexShader:"varying vec3 v;void main(){v=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(v,1.);}",fragmentShader:`varying vec3 v; uniform float uTime,sunX;uniform vec3 topColor,baseColor,shine;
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
      }`});P.userData.local=!0,We(e,new Ci(125,27),P,0,-.03,6.42).rotation.x=-Ae/2;let T=Ft(e);for(let et=0;et<18;et++){Rt(T,[zn,"#e1a162","#c9824e"][et%3],0,.21,et*.56,4.24,.24,.545,.045);for(let G of[-1,1])Et(T,he,1.72*G,.335,et*.56,.045,.02)}for(let et of[-1,1]){for(let G=0;G<4;G++){Et(T,he,et*1.93,.44,G*2.7,.18,1.41);for(let rt=0;rt<3;rt++)Et(T,"#e8c591",et*1.93,.88+rt*.07,G*2.7,.196,.059);G<3&&gn(T,Kt,.041,[et*1.93,.96,G*2.7],[et*1.93,.53,G*2.7+1.35],[et*1.93,.96,G*2.7+2.7])}Et(T,Ye,et*1.93,1.23,0,.26,.12),Et(T,Te("#ffdf84"),et*1.93,1.53,0,.18,.52),Et(T,Ye,et*1.93,1.93,0,.049,.26,.32),ei(T,et*1.93,1.51,.22,1.98,"#ffb94e")}yi(T,new Xs("#ffbb6d",a?8:2,6),-.7,2.58,2.24),Rt(T,Ye,-1.23,.69,2.75,1.06,.77,.87,.09),Rt(T,Kt,-1.23,1.11,2.75,1.11,.16,.91,.05),Rt(T,Oe,-1.23,1,3.2,.22,.21,.057),Et(T,"#638c92",1.21,.69,2.12,.41,.76,.32),Et(T,"#a2cdcb",1.21,1.08,2.12,.45,.09),Et(T,u,1.21,1.13,2.12,.38,.02);let x=Ft(T,.78,.39,.61);gn(x,he,.052,[0,0,0],[.1,1,-.64],[.08,1.58,-1.6],[0,1.82,-2.36]),ht(x,Re,0,1.82,-2.36,.083),Et(x,Oe,0,.47,-.28,.154,.14).rotation.z=Ae/2,de(x),de(T);let y=Mh(t);T.add(y.root),y.root.scale.setScalar(.91),y.root.position.set(-.37,.37,.78),y.ring.visible=y.hearts.visible=y.meal.visible=!1;let C=Ft(e);ht(C,Re,0,.12,0,.18),Et(C,Kt,0,.13,0,.184,.073),Et(C,he,0,.36,0,.027,.29),ht(C,Oe,0,.52,0,.058),de(C);let w=new ke().setFromPoints(Array.from({length:17},()=>new O)),I=new Bs({color:"#fff8dc",transparent:!0,opacity:.87});I.userData.local=!0;let D=yi(e,new br(w,I),0,0,0);D.frustumCulled=!1;let L=[0,1,2].map(et=>{let G=Ft(e),rt=Ft(G);for(let st=0;st<3;st++){let Z=Ft(rt,.57*ue(st*2.1),.012,.48*Nt(st*2.1));Z.rotation.y=st*2.1,ht(Z,u,0,0,0,.096,.018,.28);for(let wt of[-1,1])ht(Z,u,wt*.056,0,-.26,.051,.016,.11).rotation.y=-wt*.56;de(Z)}let Q=[0,1].map(()=>{let st=Te(a?"#9cf8ff":"#fffbdd");st.transparent=!0,st.depthWrite=!1;let Z=We(G,new Hs(.96,1,56),st,0,.064,0);return Z.rotation.x=-Ae/2,Z});return{g:G,school:rt,rings:Q}}),U=Ft(e);for(let et=0;et<32;et++)ht(U,Te(a?"#8effed":o?"#ffdfa1":"#fffde7"),Nt(et*113)*12,0,ue(et*13)*6,.015+et%3*.009);let z=Ft(e);for(let et=0;et<14;et++)ht(z,Te("#d6ffff"),0,0,0,.043,.09,.043);let X,k,K,q;function nt(et,G,rt){if(K!==et){X&&Mi(X),K=et,q=-1;let[,Z,wt]=Bay.fish[et.id];X=Ft(e);let Gt=et.id%5===4?.94:.68;ht(X,Z,0,0,0,Gt,.35,.27),ht(X,Kt,.046,-.131,0,Gt*.85,.235,.22);for(let Mt of[-1,1])ht(X,wt,-Gt,Mt*.14,0,.29,.145,.09).rotation.z=-Mt*.56,ht(X,Cn,Gt*.63,.075,Mt*.211,.073),ht(X,Kt,Gt*.65,.1,Mt*.268,.026),ht(X,wt,-.14,-.024,Mt*.253,.22,.11,.053).rotation.z=.34;ht(X,wt,-.14,.28,0,.25,.16,.07),de(X)}q!==et.hits&&(k=G,q=et.hits);let Q=Math.min(1,(G-k)/.78),st=4*Q*(1-Q);X.visible=z.visible=Q<1,X.position.copy(rt),X.position.x+=1.38*(Q-.5),X.position.y+=1.78*st-.47,X.rotation.set(.21,0,1.05-Q*2.35),X.scale.setScalar(.85+.083*et.spot),z.position.copy(rt),z.children.forEach((Z,wt)=>{let Gt=wt*2.4,Mt=Q*(1.1+wt%5*.23);Z.position.set(Mt*ue(Gt),st*(.49+wt%4*.19),Mt*Nt(Gt)),Z.scale.setScalar(1-Q)})}let ft=new O;function Tt(et,G,rt){let Q=et.reduced?0:et.time,st=et.round,Z=G/rt,wt=Math.max(5.8,Math.min(8.6,4.5/Z)),Gt=wt*Z;n.left=-Gt,n.right=Gt,n.top=wt,n.bottom=-wt,n.position.set(0,14,22),n.lookAt(0,0,0),n.updateProjectionMatrix(),n.updateMatrixWorld();let Mt=Math.min(Gt,11.8),Zt=rt<560?.48:G<680?.19:.32;T.position.set(-Mt*Zt,0,wt*(G<680&&rt>=560?.57:.71)),T.scale.setScalar(Math.min(1.15,Gt*.27)),E.position.set(-Mt*.49,0,-5.27),E.scale.setScalar(Math.min(.67,wt*.104)),_.position.set(Mt*.42,(wt*.72-5.22)/.84,-12),b.position.set(Mt*(.72+.095*Nt(Q*.18)),.02+.03*Nt(Q*2),-4.69),b.rotation.z=.06*Nt(Q*2),P.uniforms.sunX.value=_.position.x,P.uniforms.uTime.value=Q,A.rotation.z=Q*.49,U.children.forEach((oe,se)=>{oe.position.y=(se*2.31+Q*.26)%5});let ee=st?.phase==="cast",Wt=st?.phase==="reel",Me=st?.phase==="landed",fe=ee&&!et.reduced?Math.min(1,st.elapsed/.6):1,Ne=st?.spot??1;L.forEach(({g:oe,school:se,rings:Ce},Le)=>{oe.position.set(Mt*[-.65,.015,.66][Le],0,wt*[-.4,-.56,.065][Le]),oe.visible=!st||Le===Ne,se.rotation.y=Q*(.6+Le*.13),Ce.forEach((B,Ze)=>{let pe=(Q*.78+Ze*.5+Le*.11)%1;B.scale.setScalar((.54+pe*.86)*Math.min(1,Gt*.21)),B.material.opacity=(1-pe)*.86});let Xe=$("shoal"+Le);Xe&&ge(Xe,oe.position)});function ge(oe,se){let Ce=Tn.copy(se).project(n);oe.style.left=(Ce.x+1)*50+"%",oe.style.top=(1-Ce.y)*50+"%"}Wt&&!et.reduced?nt(st,Q,L[Ne].g.position):(z.visible=!1,X&&(X.visible=!1)),C.visible=D.visible=!!(ee||Wt),x.rotation.y=(1-Ne)*.56,x.rotation.x=ee?-.45*Nt(fe*Ae):Wt?.088*Nt(Q*7):0,x.localToWorld(ft.set(0,1.82,-2.36)),C.position.copy(ft).lerp(L[Ne].g.position,fe),C.position.y+=Nt(fe*Ae)*1.5+.044*Nt(Q*4),Wt&&(C.position.y+=.12*Nt(Q*8));for(let oe=0;oe<=16;oe++){let se=oe/16;Tn.copy(ft).lerp(C.position,se),w.attributes.position.setXYZ(oe,Tn.x,Tn.y+.38*se-.27*Nt(se*Ae),Tn.z)}w.attributes.position.needsUpdate=!0,xl(y,0,0,Q*1e3,1,!1,et.reduced),y.yaw=.43+.19*Nt(Q*.71),y.root.position.y=.37+(Me&&!et.reduced?.12*Math.max(0,Nt(Q*6)):0),Sh(y,Q,!1,!1,Me,Wt,et.reduced),y.head.rotation.y=(Ne-1)*.32,y.hearts.visible=Me,y.hearts.children.forEach((oe,se)=>oe.position.set((se-1)*.45,2.63+.1*Nt(Q*3+se),0)),He.render(e,n)}return{draw:Tt,world:e,zone:i,id:t.id}}function Zx(i){let t=cn.parentElement.clientWidth,e=cn.parentElement.clientHeight;!t||!e||((!zi||zi.zone!==i.zone||zi.id!==i.cat.id)&&(gf(),zi=Yx(i.zone,i.cat)),(t!==De||e!==Pe)&&(De=t,Pe=e,He.setPixelRatio(Math.min(2,devicePixelRatio,Math.sqrt(235e4/(De*Pe)))),He.setSize(De,Pe,!1)),zi.draw(i,t,e))}function gf(){zi&&(Mi(zi.world),zi=null,De=Pe=0)}var vi=null;function Jx(i,t,e,n){let r=new Ki,o=new mi(-9,9,6,-6,.1,95),a="#276660",l="#df9a4f",c="#ffdfa1",h="#cf3554",f="#9861a4",u=e?-8.3:-5.38,d=e?3.2:7.85;r.background=new qt("#ffdfa0"),r.add(new ns("#fff7e2","#f9b294",1.72)),yi(r,new gi("#ffdfaa",1.84),-7,10,-3),yi(r,new gi("#fff6f1",.88),3,6,9);let p=Ft(r),m=new ji(1,9,6),v=(y,C,w,I,D,L,U,z)=>We(y,m,C,w,I,D,L,U,z),_=(y,C,w,I,D)=>{let L=[h,"#ec645a","#ff9186","#ffce83"][D%4];for(let U=0;U<5;U++){let z=U*ni/5;v(p,L,y+ue(z)*I*.49,C+Nt(z)*I*.49,w,I*.57,I*.57,I*.56)}v(p,D%2?h:"#ffb561",y,C,w+I*.39,I*.42,I*.42,I*.47),v(p,"#4d9763",y+I,C-I*.56,w,I*.9,I*.38,I*.39).rotation.z=.62};ir(r,58,27,0,-4,-15,y=>{let C=y.createLinearGradient(0,241,0,371);C.addColorStop(0,"#e27775"),C.addColorStop(.63,"#ffb481"),C.addColorStop(1,"#ffeeaf"),y.fillStyle=C,y.fillRect(0,0,768,512),y.fillStyle="#ffedcd85";for(let w=0;w<34;w++)y.beginPath(),y.ellipse(80+w*67%600,196+w*23%190,28+w%5*7,4,0,0,ni),y.fill()}),ht(p,Te("#fff7bc"),2.6,-1.34,-11.2,.76),ei(p,2.6,-1.34,-10.65,5.6,"#ffca66");for(let y=-16;y<=16;y++){let C=y*1.04;v(p,"#68865f",C,-1.21,u-2.75,1.56,1.24+.51*Nt(y*1.2),1),y%3!==0&&v(p,y%2?"#378175":"#4a6955",C,-.37,u-2.1,.49,1.46+.47*ue(y*7),.53)}Rt(p,"#6d985d",0,-.17,u+10.5,55,.29,23);for(let y=0;y<16;y++)for(let C=-9;C<=9;C++){let w=C*1.66+y%2*.83,I=u+y*1.45;Et(p,t?["#c99378","#e6ac88","#df9c7d"][(C+y+9)%3]:["#a3bb76","#94b976","#a8bf82"][(C+y+9)%3],w,-.042,I,.944,.11,.944,6)}Rt(p,a,0,.4,u,44,.83,.43),Rt(p,c,0,.85,u,44,.14,.53);for(let y=-5;y<=5;y++){let C=y*3.4;for(let w of[-1,1])Et(p,a,C+w*1.69,2.4,u,.066,4.8);gn(p,a,.089,[C-1.68,2.8,u],[C-1.42,3.98,u],[C,4.81,u],[C+1.42,3.98,u],[C+1.68,2.8,u]),Et(p,l,C,2.74,u,.034,3.68),Rt(p,a,C,2.8,u,3.4,.08,.08);for(let w of[-1,1])Rt(p,l,C+w*.28,3.31,u,.052,1.14,.061).rotation.z=w*.5;for(let w=0;w<5;w++)v(p,w%2?"#377355":"#579758",C+w*.68-1.38,.71,u+.33,.7,.61+.24*Nt(w+y),.54);for(let w=0;w<4;w++)_(C+w*.84-1.26,1.14+.15*ue(y*w),u+.67,.175+.06*(w%2),y+w+8);if(Math.abs(y)<3){let w=Ft(p,C,2.99,u+.43);Et(w,l,0,.75,0,.022,1.58),Et(w,Te("#ffdd81"),0,0,0,.17,.46,.22,6),Et(w,a,0,.32,0,.05,.22,.28,6),Et(w,a,0,-.26,0,.259,.095,.24,6),ei(w,0,0,.21,1.56,"#ffb763"),de(w)}}for(let y of[-1,1]){let C=y*d;Rt(p,a,C,.2,2,.19,.52,19);for(let I=0;I<6;I++){let D=u+I*2.7;Et(p,a,C,2.23,D,.09,4.5),I===0&&gn(p,a,.082,[C,3.7,D],[C*.86,5,D],[0,6.6,D]);for(let L=0;L<4;L++)v(p,L%2?"#2f774f":"#47874e",C,.55,D+L*.64,.56,.64+.24*ue(I+L),.71),_(C-y*.34,1+.18*Nt(L*I),D+L*.64,.21,I+L)}let w=Ft(p,y*(d-2.25),.02,u+1.34);e&&w.scale.setScalar(.58);for(let I of[-1,1])Et(w,he,I*1.66,.86,0,.074,1.73),ht(w,Oe,I*1.66,1.74,0,.116);for(let I=-6;I<=6;I++){let D=I*.063;gn(w,I%3?Kt:t?f:Re,.049,[-1.65,1.58,0],[-1.07,.92,D],[0,.54+D*D,D],[1.07,.92,D],[1.65,1.58,0])}ht(w,t?"#bf92dc":"#f1997c",-.71,.85,0,.42,.18,.35).rotation.z=-.42,de(w)}let g=Ft(p,0,.02,u+1.67),b=[];if(t||!i.owned.includes("fountain")){Et(g,zn,0,.35,0,.77,.71,.55,10),Et(g,l,0,.68,0,.83,.13,.8,10);for(let y=0;y<9;y++){let C=2.4*y;v(g,"#4d9469",.48*ue(C),.92,.48*Nt(C),.29,.49,.25).rotation.z=-ue(C),_(.63*ue(C),1.37+.27*Nt(C),u+1.78+.48*Nt(C),.27,y)}}else{for(let[y,C]of[[.28,1.24],[1.18,.74],[1.94,.37]])Et(g,c,0,y,0,C,.36,C*.66),Et(g,l,0,y+.19,0,C+.04,.09),Et(g,"#52d5bf",0,y+.25,0,C-.066,.066);Et(g,c,0,1.07,0,.13,1.9,.27),ht(g,Oe,0,2.36,0,.16);for(let y=0;y<10;y++){let C=y*ni/10,w=Ft(g);w.rotation.y=C,gn(w,"#85fff0",.035,[0,1.48,.63],[0,1.41,.92],[0,.49,1.08]);let I=ht(w,Te("#e1ffff"),0,0,0,.049,.081,.05);b.push(I)}}e&&g.scale.setScalar(.63),io(g,0,0,1.72,.99,.028);for(let y of[-1,1]){io(p,y*(d-2.25),u+1.36,e?1.03:1.77,.55,.033);for(let C=0;C<20;C++){let w=y*(d-1.11+.32*Nt(C*43)),I=u+2+C*.68;C%3===0&&io(p,w,I,.26,.18,.024);for(let D=0;D<4;D++)v(p,C%2?Kt:Oe,w+.071*ue(D*Ae/2),.069,I+.071*Nt(D*Ae/2),.072,.043,.071);v(p,Re,w,.104,I,.057,.044,.057)}}de(g),de(p),m.dispose();let E=[];if(i.owned.includes("pavilion")&&!t)for(let y=0;y<9;y++){let C=Ft(r);for(let w of[-1,1]){let I=Ft(C);ht(I,y%2?"#ff8b38":"#9f81da",w*.14,.06,0,.16,.18,.032),ht(I,y%2?c:"#ffa5b7",w*.108,-.083,0,.11,.13,.035),ht(I,Cn,w*.21,.13,.026,.042),de(I)}E.push(C)}let A=Ft(r);for(let y=0;y<37;y++)ht(A,y%2?"#ffc9a2":"#ff8294",0,0,0,.068,.025,.048);let P=new Map,T=new O;function x(y,C,w,I,D,L,U){let{half:z,right:X,cols:k,rows:K,scale:q,spacing:nt,stride:ft,origin:Tt,angle:et,center:G}=U;o.left=-X,o.right=X,o.top=z,o.bottom=-z,o.position.set(0,G/ue(et)+30*Nt(et),30*ue(et)),o.lookAt(0,G/ue(et),0),o.updateProjectionMatrix(),o.updateMatrixWorld(),E.forEach((Q,st)=>{let Z=st*13.4+I*.61;Q.position.set((d-1)*Nt(Z),1.96+.48*Nt(Z*3.1),u+2.6+1.7*ue(Z*1.8)),Q.children.forEach((wt,Gt)=>wt.rotation.y=(Gt?1:-1)*Nt(I*12+st)*1.25)}),A.children.forEach((Q,st)=>{let Z=st*2.12+I*.47;Q.position.set(d*Nt(st*113)+.6*Nt(Z),5-(st*7.52+I*.53)%5,u+4.8+4.2*ue(st*11)),Q.rotation.set(Z*2,Z,Z*.7)}),b.forEach((Q,st)=>{let Z=(I*1.27+st*.27)%1;Q.position.set(0,1.51-Z*Z,1.08-.43*(1-Z)**2)});for(let[Q,st]of P)y.some(Z=>Z.id===Q)||(Mi(st.root),Mi(st.bed),P.delete(Q));(t?y:[...C.flatMap(Q=>[Q.a,Q.b]),...y.filter(Q=>!C.some(st=>st.a===Q||st.b===Q))]).forEach((Q,st)=>{let Z=P.get(Q.id);Z||(Z=Mh(Q),r.add(Z.root),Z.bed=Ft(r),t&&(ht(Z.bed,st%2?f:"#df805d",0,.12,0,.95,.21,.77),ht(Z.bed,Kt,0,.22,0,.84,.16,.66)),Z.ring.visible=Z.meal.visible=!1,P.set(Q.id,Z));let wt=Math.floor(st/k),Gt=st%k,Mt=!t&&st<C.length*2,Zt=I*.85+Math.floor(st/2)*1.73,ee=Mt&&!w.garden.paused?Math.max(0,Math.min(1,2.5*Nt(Zt))):0,Wt=(Gt-(Math.min(k,y.length-wt*k)-1)*.5)*nt,Me=Wt+(Mt?(st%2?-1:1)*ee*(nt*.5-.72*q):t||w.reduced?0:.28*Nt(Zt)),fe=Tt+(wt-(K-1)*.5)*ft,Ne=Math.max(0,Math.min(.1,I-(Z.t??I)));Z.t=I;let ge=w.reduced||Z.x==null||Z.cols!==k?1:Math.min(1,Ne*3/Math.max(.001,Math.hypot(Z.x-Me,Z.z-fe)));Z.cols=k;let oe=Z.x==null?Me:Z.x+(Me-Z.x)*ge,se=Z.z==null?fe:Z.z+(fe-Z.z)*ge,Ce=t?q*.67:q,Le=w.reduced?0:I+Q.id*2.61;xl(Z,oe,se,I*1e3,Ce,t,w.reduced),Z.root.position.set(oe,t?.33:.048,se),Z.root.scale.setScalar(Ce),Z.bed.position.set(oe,0,se),Z.bed.scale.set(q,1,q);let Xe=ee>.95&&Z.walk<.35;Sh(Z,Le,t,!1,Xe,!1,w.reduced),Mt&&(Z.head.rotation.y=(st%2?-1:1)*.52*ee),Z.hearts.visible=Xe&&st%2===0,Z.hearts.children.forEach((Ze,pe)=>{let _e=(I*.68+pe/3)%1;Ze.position.set(.56+.36*pe,2.19+.83*_e,.03),Ze.scale.setScalar(Math.sin(Ae*_e))});let B=$("roseCat"+Q.id);B&&(T.set(Wt*.75+oe*.25,.06,se+.44*Ce).project(o),B.style.maxWidth=Math.max(28,nt*D/(2*X)*.77)+"px",B.style.left=(T.x+1)*50+"%",B.style.top=(1-T.y)*50+"%")}),He.render(r,o)}return{world:r,draw:x,stamp:n}}function $x(i,t,e,n,r,o){let a=i.clientWidth,l=i.clientHeight;if(!a||!l)return;let c=document.querySelector(".gardenTop"),h=document.querySelector(".gardenDock"),f=c.offsetTop+c.offsetHeight+6,u=l-h.offsetTop+20,d=Bh(a,l,t.length,f,u),p=d.compact,m=[n,p,r.owned].join("/");(!vi||m!==vi.stamp)&&(vi&&Mi(vi.world),vi=Jx(r,n,p,m)),cn.parentElement!==i&&i.replaceChildren(cn),(a!==De||l!==Pe)&&(De=a,Pe=l,He.setPixelRatio(Math.min(2,devicePixelRatio,Math.sqrt(235e4/(De*Pe)))),He.setSize(De,Pe,!1)),vi.draw(t,e,r,o,De,Pe,d)}function Kx(){vi&&Mi(vi.world),vi=null,$("view").replaceChildren(cn),De=Pe=0}});Qx();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
