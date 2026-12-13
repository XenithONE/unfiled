(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();const Pc="187",xf=0,al=1,vf=2,ir=1,_f=2,Zs=3,Gi=0,xn=1,Qt=2,Es=0,sr=1,ga=2,ol=3,cl=4,Mf=5,vs=100,yf=101,Sf=102,Ef=103,Tf=104,wf=200,Af=201,Rf=202,Pf=203,Hh=204,Vh=205,Cf=206,Lf=207,Df=208,Nf=209,If=210,Ff=211,Uf=212,Of=213,kf=214,To=0,wo=1,Ao=2,hr=3,Ro=4,Po=5,Co=6,Lo=7,Wh=0,zf=1,Bf=2,Si=0,qh=1,Xh=2,jh=3,Kh=4,Jh=5,Yh=6,Zh=7,ll="attached",Gf="detached",$h=300,Rs=301,ur=302,Oa=303,ka=304,es=1e3,ai=1001,ba=1002,Gt=1003,Qh=1004,$s=1005,zt=1006,oa=1007,oi=1008,gn=1009,eu=1010,tu=1011,fr=1012,Cc=1013,jn=1014,Ln=1015,Nn=1016,Lc=1017,Dc=1018,Ps=1020,nu=35902,iu=35899,su=1021,ru=1022,Dn=1023,Hi=1026,ki=1027,Nc=1028,Ic=1029,ts=1030,Fc=1031,Uc=1033,ca=33776,la=33777,ha=33778,ua=33779,Do=35840,No=35841,Io=35842,Fo=35843,Uo=36196,Oo=37492,ko=37496,zo=37488,Bo=37489,xa=37490,Go=37491,Ho=37808,Vo=37809,Wo=37810,qo=37811,Xo=37812,jo=37813,Ko=37814,Jo=37815,Yo=37816,Zo=37817,$o=37818,Qo=37819,ec=37820,tc=37821,nc=36492,ic=36494,sc=36495,rc=36283,ac=36284,va=36285,oc=36286,dr=2300,pr=2301,za=2302,hl=2303,ul=2400,fl=2401,dl=2402,Hf=2500,Vf=0,au=1,cc=2,Wf=3200,lc=0,qf=1,Oi="",$t="srgb",_n="srgb-linear",_a="linear",Mt="srgb",Ba=7680,Xf=519,jf=512,Kf=513,Jf=514,ou=515,Yf=516,Zf=517,cu=518,lu=519,hu=35044,$f=35048,pl="300 es",Wn=2e3,mr=2001;function Qf(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function ed(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function gr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function td(){const s=gr("canvas");return s.style.display="block",s}const ml={};function Ma(...s){const e="THREE."+s.shift();console.log(e,...s)}function uu(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Je(...s){s=uu(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function nt(...s){s=uu(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Ts(...s){const e=s.join(" ");e in ml||(ml[e]=!0,Je(...s))}function nd(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const id={[To]:To,[Ao]:Co,[Ro]:Ro,[hr]:Po,[wo]:wo,[Co]:Ao,[Lo]:Lo,[Po]:hr};class is{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}}const nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let gl=1234567;const rr=Math.PI/180,Cs=180/Math.PI;function Kn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[s&255]+nn[s>>8&255]+nn[s>>16&255]+nn[s>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function ct(s,e,t){return Math.max(e,Math.min(t,s))}function Oc(s,e){return(s%e+e)%e}function sd(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function rd(s,e,t){return s!==e?(t-s)/(e-s):0}function ar(s,e,t){return(1-t)*s+t*e}function ad(s,e,t,n){return ar(s,e,1-Math.exp(-t*n))}function od(s,e=1){return e-Math.abs(Oc(s,e*2)-e)}function cd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function ld(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function hd(s,e){return s+Math.floor(Math.random()*(e-s+1))}function ud(s,e){return s+Math.random()*(e-s)}function fd(s){return s*(.5-Math.random())}function dd(s){s!==void 0&&(gl=s);let e=gl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function pd(s){return s*rr}function md(s){return s*Cs}function gd(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function bd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function fu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function xd(s,e,t,n,i){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),m=a((n-e)/2);switch(i){case"XYX":s.set(o*u,c*h,c*f,o*l);break;case"YZY":s.set(c*f,o*u,c*h,o*l);break;case"ZXZ":s.set(c*h,c*f,o*u,o*l);break;case"XZX":s.set(o*u,c*m,c*d,o*l);break;case"YXY":s.set(c*d,o*u,c*m,o*l);break;case"ZYZ":s.set(c*m,c*d,o*u,o*l);break;default:Je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ra(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kc(s,e){if(e.constructor===Float32Array)return s;const t=Ra(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function zc(s,e){if(e.constructor===Float32Array)return s;const t=Ra(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const du={DEG2RAD:rr,RAD2DEG:Cs,generateUUID:Kn,clamp:ct,euclideanModulo:Oc,mapLinear:sd,inverseLerp:rd,lerp:ar,damp:ad,pingpong:od,smoothstep:cd,smootherstep:ld,randInt:hd,randFloat:ud,randFloatSpread:fd,seededRandom:dd,degToRad:pd,radToDeg:md,isPowerOfTwo:gd,ceilPowerOfTwo:bd,floorPowerOfTwo:fu,setQuaternionFromProperEuler:xd,normalize:zc,denormalize:kc};class De{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Jt{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3],f=r[a+0],d=r[a+1],m=r[a+2],M=r[a+3];if(h!==M||c!==f||l!==d||u!==m){let g=c*f+l*d+u*m+h*M;g<0&&(f=-f,d=-d,m=-m,M=-M,g=-g);let p=1-o;if(g<.9995){const x=Math.acos(g),v=Math.sin(x);p=Math.sin(p*x)/v,o=Math.sin(o*x)/v,c=c*p+f*o,l=l*p+d*o,u=u*p+m*o,h=h*p+M*o}else{c=c*p+f*o,l=l*p+d*o,u=u*p+m*o,h=h*p+M*o;const x=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=x,l*=x,u*=x,h*=x}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,a){const o=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+u*h+c*d-l*f,e[t+1]=c*m+u*f+l*h-o*d,e[t+2]=l*m+u*d+o*f-c*h,e[t+3]=u*m-o*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(i/2),h=o(r/2),f=c(n/2),d=c(i/2),m=c(r/2);switch(a){case"XYZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"YZX":this._x=f*u*h+l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h-f*d*m;break;case"XZY":this._x=f*u*h-l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h+f*d*m;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(a-i)*d}else if(n>o&&n>h){const d=2*Math.sqrt(1+n-o-h);this._w=(u-c)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+l)/d}else if(o>h){const d=2*Math.sqrt(1+o-n-h);this._w=(r-l)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+h-n-o);this._w=(a-i)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+i*l-r*c,this._y=i*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-i*o,this._w=a*u-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class V{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),u=2*(o*t-r*i),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=i+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ga.copy(this).projectOnVector(e),this.sub(Ga)}reflect(e){return this.sub(Ga.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ga=new V,bl=new Jt;class st{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){const u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],m=n[8],M=i[0],g=i[3],p=i[6],x=i[1],v=i[4],_=i[7],S=i[2],E=i[5],b=i[8];return r[0]=a*M+o*x+c*S,r[3]=a*g+o*v+c*E,r[6]=a*p+o*_+c*b,r[1]=l*M+u*x+h*S,r[4]=l*g+u*v+h*E,r[7]=l*p+u*_+h*b,r[2]=f*M+d*x+m*S,r[5]=f*g+d*v+m*E,r[8]=f*p+d*_+m*b,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+i*r*l-i*a*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,f=o*c-u*r,d=l*r-a*c,m=t*h+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/m;return e[0]=h*M,e[1]=(i*l-u*n)*M,e[2]=(o*n-i*a)*M,e[3]=f*M,e[4]=(u*t-i*c)*M,e[5]=(i*r-o*t)*M,e[6]=d*M,e[7]=(n*c-l*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Ts("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ha.makeScale(e,t)),this}rotate(e){return Ts("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ha.makeRotation(-e)),this}translate(e,t){return Ts("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ha.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ha=new st,xl=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vl=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vd(){const s={enabled:!0,workingColorSpace:_n,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Mt&&(i.r=Ei(i.r),i.g=Ei(i.g),i.b=Ei(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Mt&&(i.r=ws(i.r),i.g=ws(i.g),i.b=ws(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Oi?_a:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[_n]:{primaries:e,whitePoint:n,transfer:_a,toXYZ:xl,fromXYZ:vl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:xl,fromXYZ:vl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),s}const ut=vd();function Ei(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ws(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let rs;class _d{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{rs===void 0&&(rs=gr("canvas")),rs.width=e.width,rs.height=e.height;const i=rs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=rs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=gr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ei(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ei(t[n]/255)*255):t[n]=Ei(t[n]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Md=0;class Bc{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=Kn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Va(i[a].image)):r.push(Va(i[a]))}else r=Va(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Va(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?_d.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}let yd=0;const Wa=new V;class Ht extends is{constructor(e=Ht.DEFAULT_IMAGE,t=Ht.DEFAULT_MAPPING,n=ai,i=ai,r=zt,a=oi,o=Dn,c=gn,l=Ht.DEFAULT_ANISOTROPY,u=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=Kn(),this.name="",this.source=new Bc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wa).x}get height(){return this.source.getSize(Wa).y}get depth(){return this.source.getSize(Wa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$h)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case es:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case es:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=$h;Ht.DEFAULT_ANISOTROPY=1;class wt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],m=c[9],M=c[2],g=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-M)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+M)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(l+1)/2,_=(d+1)/2,S=(p+1)/2,E=(u+f)/4,b=(h+M)/4,y=(m+g)/4;return v>_&&v>S?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=E/n,r=b/n):_>S?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=E/i,r=y/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=b/r,i=y/r),this.set(n,i,r,t),this}let x=Math.sqrt((g-m)*(g-m)+(h-M)*(h-M)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(h-M)/x,this.z=(f-u)/x,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Sd extends is{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t),this.textures=[];const i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Ht({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new Bc(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vn extends Sd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class pu extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class mu extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Qe{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,o,c,l,u,h,f,d,m,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,u,h,f,d,m,M,g)}set(e,t,n,i,r,a,o,c,l,u,h,f,d,m,M,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=M,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,i=1/as.setFromMatrixColumn(e,0).length(),r=1/as.setFromMatrixColumn(e,1).length(),a=1/as.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=a*u,d=a*h,m=o*u,M=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+m*l,t[5]=f-M*l,t[9]=-o*c,t[2]=M-f*l,t[6]=m+d*l,t[10]=a*c}else if(e.order==="YXZ"){const f=c*u,d=c*h,m=l*u,M=l*h;t[0]=f+M*o,t[4]=m*o-d,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-m,t[6]=M+f*o,t[10]=a*c}else if(e.order==="ZXY"){const f=c*u,d=c*h,m=l*u,M=l*h;t[0]=f-M*o,t[4]=-a*h,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*u,t[9]=M-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const f=a*u,d=a*h,m=o*u,M=o*h;t[0]=c*u,t[4]=m*l-d,t[8]=f*l+M,t[1]=c*h,t[5]=M*l+f,t[9]=d*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const f=a*c,d=a*l,m=o*c,M=o*l;t[0]=c*u,t[4]=M-f*h,t[8]=m*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=d*h+m,t[10]=f-M*h}else if(e.order==="XZY"){const f=a*c,d=a*l,m=o*c,M=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+M,t[5]=a*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=o*u,t[10]=M*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ed,e,Td)}lookAt(e,t,n){const i=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Ai.crossVectors(n,Sn),Ai.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Ai.crossVectors(n,Sn)),Ai.normalize(),Cr.crossVectors(Sn,Ai),i[0]=Ai.x,i[4]=Cr.x,i[8]=Sn.x,i[1]=Ai.y,i[5]=Cr.y,i[9]=Sn.y,i[2]=Ai.z,i[6]=Cr.z,i[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],m=n[2],M=n[6],g=n[10],p=n[14],x=n[3],v=n[7],_=n[11],S=n[15],E=i[0],b=i[4],y=i[8],R=i[12],w=i[1],P=i[5],C=i[9],B=i[13],N=i[2],U=i[6],k=i[10],O=i[14],q=i[3],I=i[7],H=i[11],G=i[15];return r[0]=a*E+o*w+c*N+l*q,r[4]=a*b+o*P+c*U+l*I,r[8]=a*y+o*C+c*k+l*H,r[12]=a*R+o*B+c*O+l*G,r[1]=u*E+h*w+f*N+d*q,r[5]=u*b+h*P+f*U+d*I,r[9]=u*y+h*C+f*k+d*H,r[13]=u*R+h*B+f*O+d*G,r[2]=m*E+M*w+g*N+p*q,r[6]=m*b+M*P+g*U+p*I,r[10]=m*y+M*C+g*k+p*H,r[14]=m*R+M*B+g*O+p*G,r[3]=x*E+v*w+_*N+S*q,r[7]=x*b+v*P+_*U+S*I,r[11]=x*y+v*C+_*k+S*H,r[15]=x*R+v*B+_*O+S*G,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],M=e[7],g=e[11],p=e[15],x=c*d-l*f,v=o*d-l*h,_=o*f-c*h,S=a*d-l*u,E=a*f-c*u,b=a*h-o*u;return t*(M*x-g*v+p*_)-n*(m*x-g*S+p*E)+i*(m*v-M*S+p*b)-r*(m*_-M*E+g*b)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(r*u-o*c)+i*(r*l-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],M=e[13],g=e[14],p=e[15],x=t*o-n*a,v=t*c-i*a,_=t*l-r*a,S=n*c-i*o,E=n*l-r*o,b=i*l-r*c,y=u*M-h*m,R=u*g-f*m,w=u*p-d*m,P=h*g-f*M,C=h*p-d*M,B=f*p-d*g,N=x*B-v*C+_*P+S*w-E*R+b*y;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/N;return e[0]=(o*B-c*C+l*P)*U,e[1]=(i*C-n*B-r*P)*U,e[2]=(M*b-g*E+p*S)*U,e[3]=(f*E-h*b-d*S)*U,e[4]=(c*w-a*B-l*R)*U,e[5]=(t*B-i*w+r*R)*U,e[6]=(g*_-m*b-p*v)*U,e[7]=(u*b-f*_+d*v)*U,e[8]=(a*C-o*w+l*y)*U,e[9]=(n*w-t*C-r*y)*U,e[10]=(m*E-M*_+p*x)*U,e[11]=(h*_-u*E-d*x)*U,e[12]=(o*R-a*P-c*y)*U,e[13]=(t*P-n*R+i*y)*U,e[14]=(M*v-m*S-g*x)*U,e[15]=(u*S-h*v+f*x)*U,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,u*o+n,u*c-i*a,0,l*c-i*o,u*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,f=r*l,d=r*u,m=r*h,M=a*u,g=a*h,p=o*h,x=c*l,v=c*u,_=c*h,S=n.x,E=n.y,b=n.z;return i[0]=(1-(M+p))*S,i[1]=(d+_)*S,i[2]=(m-v)*S,i[3]=0,i[4]=(d-_)*E,i[5]=(1-(f+p))*E,i[6]=(g+x)*E,i[7]=0,i[8]=(m+v)*b,i[9]=(g-x)*b,i[10]=(1-(f+M))*b,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=as.set(i[0],i[1],i[2]).length();const o=as.set(i[4],i[5],i[6]).length(),c=as.set(i[8],i[9],i[10]).length();r<0&&(a=-a),zn.copy(this);const l=1/a,u=1/o,h=1/c;return zn.elements[0]*=l,zn.elements[1]*=l,zn.elements[2]*=l,zn.elements[4]*=u,zn.elements[5]*=u,zn.elements[6]*=u,zn.elements[8]*=h,zn.elements[9]*=h,zn.elements[10]*=h,t.setFromRotationMatrix(zn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,i,r,a,o=Wn,c=!1){const l=this.elements,u=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i);let m,M;if(c)m=r/(a-r),M=a*r/(a-r);else if(o===Wn)m=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===mr)m=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Wn,c=!1){const l=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i);let m,M;if(c)m=1/(a-r),M=a/(a-r);else if(o===Wn)m=-2/(a-r),M=-(a+r)/(a-r);else if(o===mr)m=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const as=new V,zn=new Qe,Ed=new V(0,0,0),Td=new V(1,1,1),Ai=new V,Cr=new V,Sn=new V,_l=new Qe,Ml=new Jt;class li{constructor(e=0,t=0,n=0,i=li.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _l.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_l,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ml.setFromEuler(this),this.setFromQuaternion(Ml,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}li.DEFAULT_ORDER="XYZ";class gu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let wd=0;const yl=new V,os=new Jt,pi=new Qe,Lr=new V,ks=new V,Ad=new V,Rd=new Jt,Sl=new V(1,0,0),El=new V(0,1,0),Tl=new V(0,0,1),wl={type:"added"},Pd={type:"removed"},cs={type:"childadded",child:null},qa={type:"childremoved",child:null};class Rt extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Rt.DEFAULT_UP.clone();const e=new V,t=new li,n=new Jt,i=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Qe},normalMatrix:{value:new st}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=Rt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.multiply(os),this}rotateOnWorldAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.premultiply(os),this}rotateX(e){return this.rotateOnAxis(Sl,e)}rotateY(e){return this.rotateOnAxis(El,e)}rotateZ(e){return this.rotateOnAxis(Tl,e)}translateOnAxis(e,t){return yl.copy(e).applyQuaternion(this.quaternion),this.position.add(yl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sl,e)}translateY(e){return this.translateOnAxis(El,e)}translateZ(e){return this.translateOnAxis(Tl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Lr.copy(e):Lr.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(ks,Lr,this.up):pi.lookAt(Lr,ks,this.up),this.quaternion.setFromRotationMatrix(pi),i&&(pi.extractRotation(i.matrixWorld),os.setFromRotationMatrix(pi),this.quaternion.premultiply(os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wl),cs.child=e,this.dispatchEvent(cs),cs.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pd),qa.child=e,this.dispatchEvent(qa),qa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wl),cs.child=e,this.dispatchEvent(cs),cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,e,Ad),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,Rd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Rt.DEFAULT_UP=new V(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class qn extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Cd={type:"move"};class Xa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const M of e.hand.values()){const g=t.getJointPose(M,n),p=this._getHandJoint(l,M);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cd)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new qn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function ja(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class et{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ut.workingColorSpace){if(e=Oc(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ja(a,r,e+1/3),this.g=ja(a,r,e),this.b=ja(a,r,e-1/3)}return ut.colorSpaceToWorking(this,i),this}setStyle(e,t=$t){function n(r){r!==void 0&&parseFloat(r)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){const n=bu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return ut.workingToColorSpace(sn.copy(this),e),Math.round(ct(sn.r*255,0,255))*65536+Math.round(ct(sn.g*255,0,255))*256+Math.round(ct(sn.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(sn.copy(this),t);const n=sn.r,i=sn.g,r=sn.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=$t){ut.workingToColorSpace(sn.copy(this),e);const t=sn.r,n=sn.g,i=sn.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ri),this.setHSL(Ri.h+e,Ri.s+t,Ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ri),e.getHSL(Dr);const n=ar(Ri.h,Dr.h,t),i=ar(Ri.s,Dr.s,t),r=ar(Ri.l,Dr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const sn=new et;et.NAMES=bu;class hc extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Bn=new V,mi=new V,Ka=new V,gi=new V,ls=new V,hs=new V,Al=new V,Ja=new V,Ya=new V,Za=new V,$a=new wt,Qa=new wt,eo=new wt;class Vn{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Bn.subVectors(e,t),i.cross(Bn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Bn.subVectors(i,t),mi.subVectors(n,t),Ka.subVectors(e,t);const a=Bn.dot(Bn),o=Bn.dot(mi),c=Bn.dot(Ka),l=mi.dot(mi),u=mi.dot(Ka),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(l*c-o*u)*f,m=(a*u-o*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,gi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,gi.x),c.addScaledVector(a,gi.y),c.addScaledVector(o,gi.z),c)}static getInterpolatedAttribute(e,t,n,i,r,a){return $a.setScalar(0),Qa.setScalar(0),eo.setScalar(0),$a.fromBufferAttribute(e,t),Qa.fromBufferAttribute(e,n),eo.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector($a,r.x),a.addScaledVector(Qa,r.y),a.addScaledVector(eo,r.z),a}static isFrontFacing(e,t,n,i){return Bn.subVectors(n,t),mi.subVectors(e,t),Bn.cross(mi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Bn.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Vn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Vn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return Vn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Vn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Vn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let a,o;ls.subVectors(i,n),hs.subVectors(r,n),Ja.subVectors(e,n);const c=ls.dot(Ja),l=hs.dot(Ja);if(c<=0&&l<=0)return t.copy(n);Ya.subVectors(e,i);const u=ls.dot(Ya),h=hs.dot(Ya);if(u>=0&&h<=u)return t.copy(i);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(n).addScaledVector(ls,a);Za.subVectors(e,r);const d=ls.dot(Za),m=hs.dot(Za);if(m>=0&&d<=m)return t.copy(r);const M=d*l-c*m;if(M<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(hs,o);const g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return Al.subVectors(r,i),o=(h-u)/(h-u+(d-m)),t.copy(i).addScaledVector(Al,o);const p=1/(g+M+f);return a=M*p,o=f*p,t.copy(n).addScaledVector(ls,a).addScaledVector(hs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Jn{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Gn):Gn.fromBufferAttribute(r,a),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Nr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nr.copy(n.boundingBox)),Nr.applyMatrix4(e.matrixWorld),this.union(Nr)}const i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zs),Ir.subVectors(this.max,zs),us.subVectors(e.a,zs),fs.subVectors(e.b,zs),ds.subVectors(e.c,zs),Pi.subVectors(fs,us),Ci.subVectors(ds,fs),Xi.subVectors(us,ds);let t=[0,-Pi.z,Pi.y,0,-Ci.z,Ci.y,0,-Xi.z,Xi.y,Pi.z,0,-Pi.x,Ci.z,0,-Ci.x,Xi.z,0,-Xi.x,-Pi.y,Pi.x,0,-Ci.y,Ci.x,0,-Xi.y,Xi.x,0];return!to(t,us,fs,ds,Ir)||(t=[1,0,0,0,1,0,0,0,1],!to(t,us,fs,ds,Ir))?!1:(Fr.crossVectors(Pi,Ci),t=[Fr.x,Fr.y,Fr.z],to(t,us,fs,ds,Ir))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const bi=[new V,new V,new V,new V,new V,new V,new V,new V],Gn=new V,Nr=new Jn,us=new V,fs=new V,ds=new V,Pi=new V,Ci=new V,Xi=new V,zs=new V,Ir=new V,Fr=new V,ji=new V;function to(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ji.fromArray(s,r);const o=i.x*Math.abs(ji.x)+i.y*Math.abs(ji.y)+i.z*Math.abs(ji.z),c=e.dot(ji),l=t.dot(ji),u=n.dot(ji);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const kt=new V,Ur=new De;let Ld=0;class Vt extends is{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ld++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=hu,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=e!==void 0?Ra(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ur.fromBufferAttribute(this,t),Ur.applyMatrix3(e),this.setXY(t,Ur.x,Ur.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):kc(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):zc(e,this.array)}}class xu extends Vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class vu extends Vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class pt extends Vt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Dd=new Jn,Bs=new V,no=new V;class hi{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Dd.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bs.subVectors(e,this.center);const t=Bs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Bs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(no.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bs.copy(e.center).add(no)),this.expandByPoint(Bs.copy(e.center).sub(no))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Nd=0;const wn=new Qe,io=new Rt,ps=new V,En=new Jn,Gs=new Jn,jt=new V;class At extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qf(e)?vu:xu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return io.lookAt(e),io.updateMatrix(),this.applyMatrix4(io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){const n=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Gs.setFromBufferAttribute(o),this.morphTargetsRelative?(jt.addVectors(En.min,Gs.min),En.expandByPoint(jt),jt.addVectors(En.max,Gs.max),En.expandByPoint(jt)):(En.expandByPoint(Gs.min),En.expandByPoint(Gs.max))}En.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)jt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(jt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)jt.fromBufferAttribute(o,l),c&&(ps.fromBufferAttribute(e,l),jt.add(ps)),i=Math.max(i,n.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Vt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new V,c[R]=new V;const u=new V,h=new V,f=new V,d=new De,m=new De,M=new De,g=new V,p=new V;function x(R,w,P){l[R]=l[w]=l[P]=1,u.fromBufferAttribute(n,R),h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,P),d.fromBufferAttribute(r,R),m.fromBufferAttribute(r,w),M.fromBufferAttribute(r,P),h.sub(u),f.sub(u),m.sub(d),M.sub(d);const C=1/(m.x*M.y-M.x*m.y);isFinite(C)&&(g.copy(h).multiplyScalar(M.y).addScaledVector(f,-m.y).multiplyScalar(C),p.copy(f).multiplyScalar(m.x).addScaledVector(h,-M.x).multiplyScalar(C),o[R].add(g),o[w].add(g),o[P].add(g),c[R].add(p),c[w].add(p),c[P].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let R=0,w=v.length;R<w;++R){const P=v[R],C=P.start,B=P.count;for(let N=C,U=C+B;N<U;N+=3)x(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const _=new V,S=new V,E=new V,b=new V;function y(R){E.fromBufferAttribute(i,R),b.copy(E);const w=o[R];_.copy(w),_.sub(E.multiplyScalar(E.dot(w))).normalize(),S.crossVectors(b,w);const C=S.dot(c[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,C)}for(let R=0,w=n.count;R<w;++R)l[R]&&y(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new V,r=new V,a=new V,o=new V,c=new V,l=new V,u=new V,h=new V;if(e)for(let f=0,d=e.count;f<d;f+=3){const m=e.getX(f+0),M=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,g),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,g),o.add(u),c.add(u),l.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(o,c){const l=o.array,u=o.itemSize,h=o.normalized,f=new l.constructor(c.length*u);let d=0,m=0;for(let M=0,g=c.length;M<g;M++){o.isInterleavedBufferAttribute?d=c[M]*o.data.stride+o.offset:d=c[M]*u;for(let p=0;p<u;p++)f[m++]=l[d++]}return new Vt(f,u,h)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new At,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){const f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const l in i){const u=i[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,u=a.length;l<u;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Id{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=hu,this.updateRanges=[],this.version=0,this.uuid=Kn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Rl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Rl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Rl(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Kn()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const ln=new V;class Gc{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Ra(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ma("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Gc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ma("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):kc(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):zc(e,this.data.array)}}const so=new V,Fd=new V,Ud=new st;class Ii{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=so.subVectors(n,t).cross(Fd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const i=e.delta(so),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Ud.getNormalMatrix(e),i=this.coplanarPoint(so).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Od=0;class ci extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Kn(),this.name="",this.type="Material",this.blending=sr,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hh,this.blendDst=Vh,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ba,this.stencilZFail=Ba,this.stencilZPass=Ba,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ii().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new De().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new De().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const xi=new V,ro=new V,Or=new V,kr=new V;class Pa{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ro.copy(e).add(t).multiplyScalar(.5),Or.copy(t).sub(e).normalize(),kr.copy(this.origin).sub(ro);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Or),o=kr.dot(this.direction),c=-kr.dot(Or),l=kr.lengthSq(),u=Math.abs(1-a*a);let h,f,d,m;if(u>0)if(h=a*c-o,f=a*o-c,m=r*u,h>=0)if(f>=-m)if(f<=m){const M=1/u;h*=M,f*=M,d=h*(h+a*f+2*o)+f*(a*h+f+2*c)+l}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;else f<=-m?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=m?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(ro).addScaledVector(Or,f),d}intersectSphere(e,t){if(e.radius<0)return null;xi.subVectors(e.center,this.origin);const n=xi.dot(this.direction),i=xi.dot(xi)-n*n,r=e.radius*e.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(o=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,n,i,r){const a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,h=e.x-a.x,f=e.y-a.y,d=e.z-a.z,m=t.x-a.x,M=t.y-a.y,g=t.z-a.z,p=n.x-a.x,x=n.y-a.y,v=n.z-a.z,_=Math.abs(c),S=Math.abs(l),E=Math.abs(u);let b,y,R,w,P,C,B,N,U,k,O,q;if(_>=S&&_>=E?(R=c,C=h,U=m,q=p,c>=0?(b=l,y=u,w=f,P=d,B=M,N=g,k=x,O=v):(b=u,y=l,w=d,P=f,B=g,N=M,k=v,O=x)):S>=E?(R=l,C=f,U=M,q=x,l>=0?(b=u,y=c,w=d,P=h,B=g,N=m,k=v,O=p):(b=c,y=u,w=h,P=d,B=m,N=g,k=p,O=v)):(R=u,C=d,U=g,q=v,u>=0?(b=c,y=l,w=h,P=f,B=m,N=M,k=p,O=x):(b=l,y=c,w=f,P=h,B=M,N=m,k=x,O=p)),R===0)return null;const I=b/R,H=y/R,G=1/R,Z=w-I*C,re=P-H*C,X=B-I*U,J=N-H*U,$=k-I*q,K=O-H*q,ne=$*J-K*X,he=Z*K-re*$,ve=X*re-J*Z;if(i){if(ne<0||he<0||ve<0)return null}else if((ne<0||he<0||ve<0)&&(ne>0||he>0||ve>0))return null;const le=ne+he+ve;if(le===0)return null;const ye=G*(ne*C+he*U+ve*q);return(le>0?ye<0:ye>0)?null:this.at(ye/le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class zi extends ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=Wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Pl=new Qe,Ki=new Pa,zr=new hi,Cl=new V,Br=new V,Gr=new V,Hr=new V,ao=new V,Vr=new V,Ll=new V,Wr=new V;class Yt extends Rt{constructor(e=new At,t=new zi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(r&&o){Vr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=o[c],h=r[c];u!==0&&(ao.fromBufferAttribute(h,e),a?Vr.addScaledVector(ao,u):Vr.addScaledVector(ao.sub(t),u))}t.add(Vr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zr.copy(n.boundingSphere),zr.applyMatrix4(r),Ki.copy(e.ray).recast(e.near),!(zr.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(zr,Cl)===null||Ki.origin.distanceToSquared(Cl)>(e.far-e.near)**2))&&(Pl.copy(r).invert(),Ki.copy(e.ray).applyMatrix4(Pl),!(n.boundingBox!==null&&Ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ki)))}_computeIntersections(e,t,n){let i;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,M=f.length;m<M;m++){const g=f[m],p=a[g.materialIndex],x=Math.max(g.start,d.start),v=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let _=x,S=v;_<S;_+=3){const E=o.getX(_),b=o.getX(_+1),y=o.getX(_+2);i=qr(this,p,e,n,l,u,h,E,b,y),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,d.start),M=Math.min(o.count,d.start+d.count);for(let g=m,p=M;g<p;g+=3){const x=o.getX(g),v=o.getX(g+1),_=o.getX(g+2);i=qr(this,a,e,n,l,u,h,x,v,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,M=f.length;m<M;m++){const g=f[m],p=a[g.materialIndex],x=Math.max(g.start,d.start),v=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let _=x,S=v;_<S;_+=3){const E=_,b=_+1,y=_+2;i=qr(this,p,e,n,l,u,h,E,b,y),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,d.start),M=Math.min(c.count,d.start+d.count);for(let g=m,p=M;g<p;g+=3){const x=g,v=g+1,_=g+2;i=qr(this,a,e,n,l,u,h,x,v,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function kd(s,e,t,n,i,r,a,o){let c;if(e.side===xn?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===Gi,o),c===null)return null;Wr.copy(o),Wr.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Wr);return l<t.near||l>t.far?null:{distance:l,point:Wr.clone(),object:s}}function qr(s,e,t,n,i,r,a,o,c,l){s.getVertexPosition(o,Br),s.getVertexPosition(c,Gr),s.getVertexPosition(l,Hr);const u=kd(s,e,t,n,Br,Gr,Hr,Ll);if(u){const h=new V;Vn.getBarycoord(Ll,Br,Gr,Hr,h),i&&(u.uv=Vn.getInterpolatedAttribute(i,o,c,l,h,new De)),r&&(u.uv1=Vn.getInterpolatedAttribute(r,o,c,l,h,new De)),a&&(u.normal=Vn.getInterpolatedAttribute(a,o,c,l,h,new V),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new V,materialIndex:0};Vn.getNormal(Br,Gr,Hr,f.normal),u.face=f,u.barycoord=h}return u}const Hs=new wt,Dl=new wt,Nl=new wt,zd=new wt,Il=new Qe,Xr=new V,oo=new hi,Fl=new Qe,co=new Pa;class Bd extends Yt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ll,this.bindMatrix=new Qe,this.bindMatrixInverse=new Qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Jn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Xr),this.boundingBox.expandByPoint(Xr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new hi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Xr),this.boundingSphere.expandByPoint(Xr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oo.copy(this.boundingSphere),oo.applyMatrix4(i),e.ray.intersectsSphere(oo)!==!1&&(Fl.copy(i).invert(),co.copy(e.ray).applyMatrix4(Fl),!(this.boundingBox!==null&&co.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,co)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new wt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ll?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Gf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Je("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Dl.fromBufferAttribute(i.attributes.skinIndex,e),Nl.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Hs.copy(t),t.set(0,0,0,0)):(Hs.set(t.x,t.y,t.z,1),t.set(0,0,0)),Hs.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=Nl.getComponent(r);if(a!==0){const o=Dl.getComponent(r);Il.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(zd.copy(Hs).applyMatrix4(Il),a)}}return t.isVector4&&(t.w=Hs.w),t.applyMatrix4(this.bindMatrixInverse)}}class _u extends Rt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Hc extends Ht{constructor(e=null,t=1,n=1,i,r,a,o,c,l=Gt,u=Gt,h,f){super(null,a,o,c,l,u,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ul=new Qe,Gd=new Qe;class Vc{constructor(e=[],t=[]){this.uuid=Kn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Je("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:Gd;Ul.multiplyMatrices(o,t[r]),Ul.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Vc(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Hc(t,e,e,Dn,Ln);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let a=t[r];a===void 0&&(Je("Skeleton: No bone found with UUID:",r),a=new _u),this.bones.push(a),this.boneInverses.push(new Qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const a=t[i];e.bones.push(a.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class ya extends Vt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ms=new Qe,Ol=new Qe,jr=[],kl=new Jn,Hd=new Qe,Vs=new Yt,Ws=new hi;class Vd extends Yt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ya(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Hd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ms),kl.copy(e.boundingBox).applyMatrix4(ms),this.boundingBox.union(kl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ms),Ws.copy(e.boundingSphere).applyMatrix4(ms),this.boundingSphere.union(Ws)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Vs.geometry=this.geometry,Vs.material=this.material,Vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ws.copy(this.boundingSphere),Ws.applyMatrix4(n),e.ray.intersectsSphere(Ws)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ms),Ol.multiplyMatrices(n,ms),Vs.matrixWorld=Ol,Vs.raycast(e,jr);for(let a=0,o=jr.length;a<o;a++){const c=jr[a];c.instanceId=r,c.object=this,t.push(c)}jr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ya(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hc(new Float32Array(i*this.count),i,this.count,Nc,Ln));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ji=new hi,Wd=new De(.5,.5),Kr=new V;class br{constructor(e=new Ii,t=new Ii,n=new Ii,i=new Ii,r=new Ii,a=new Ii){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wn,n=!1){const i=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],m=r[8],M=r[9],g=r[10],p=r[11],x=r[12],v=r[13],_=r[14],S=r[15];if(i[0].setComponents(l-a,d-u,p-m,S-x).normalize(),i[1].setComponents(l+a,d+u,p+m,S+x).normalize(),i[2].setComponents(l+o,d+h,p+M,S+v).normalize(),i[3].setComponents(l-o,d-h,p-M,S-v).normalize(),n)i[4].setComponents(c,f,g,_).normalize(),i[5].setComponents(l-c,d-f,p-g,S-_).normalize();else if(i[4].setComponents(l-c,d-f,p-g,S-_).normalize(),t===Wn)i[5].setComponents(l+c,d+f,p+g,S+_).normalize();else if(t===mr)i[5].setComponents(c,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(e){Ji.center.set(0,0,0);const t=Wd.distanceTo(e.center);return Ji.radius=.7071067811865476+t,Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Kr.x=i.normal.x>0?e.max.x:e.min.x,Kr.y=i.normal.y>0?e.max.y:e.min.y,Kr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Kr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const zl=new Qe;class Wc{constructor(){this.coordinateSystem=Wn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){const r=t[i];zl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new br),n[i].setFromProjectionMatrix(zl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new br),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new Wc().copy(this)}}class Mu extends ci{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Sa=new V,Ea=new V,Bl=new Qe,qs=new Pa,Jr=new hi,lo=new V,Gl=new V;class qc extends Rt{constructor(e=new At,t=new Mu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Sa.fromBufferAttribute(t,i-1),Ea.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Sa.distanceTo(Ea);e.setAttribute("lineDistance",new pt(n,1))}else Je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(i),Jr.radius+=r,e.ray.intersectsSphere(Jr)===!1)return;Bl.copy(i).invert(),qs.copy(e.ray).applyMatrix4(Bl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let M=d,g=m-1;M<g;M+=l){const p=u.getX(M),x=u.getX(M+1),v=Yr(this,e,qs,c,p,x,M);v&&t.push(v)}if(this.isLineLoop){const M=u.getX(m-1),g=u.getX(d),p=Yr(this,e,qs,c,M,g,m-1);p&&t.push(p)}}else{const d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let M=d,g=m-1;M<g;M+=l){const p=Yr(this,e,qs,c,M,M+1,M);p&&t.push(p)}if(this.isLineLoop){const M=Yr(this,e,qs,c,m-1,d,m-1);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Yr(s,e,t,n,i,r,a){const o=s.geometry.attributes.position;if(Sa.fromBufferAttribute(o,i),Ea.fromBufferAttribute(o,r),t.distanceSqToSegment(Sa,Ea,lo,Gl)>n)return;lo.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(lo);if(!(l<e.near||l>e.far))return{distance:l,point:Gl.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const Hl=new V,Vl=new V;class yu extends qc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Hl.fromBufferAttribute(t,i),Vl.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Hl.distanceTo(Vl);e.setAttribute("lineDistance",new pt(n,1))}else Je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class qd extends qc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Su extends ci{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Wl=new Qe,uc=new Pa,Zr=new hi,$r=new V;class Eu extends Rt{constructor(e=new At,t=new Su){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(i),Zr.radius+=r,e.ray.intersectsSphere(Zr)===!1)return;Wl.copy(i).invert(),uc.copy(e.ray).applyMatrix4(Wl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){const f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let m=f,M=d;m<M;m++){const g=l.getX(m);$r.fromBufferAttribute(h,g),ql($r,g,c,i,e,t,this)}}else{const f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let m=f,M=d;m<M;m++)$r.fromBufferAttribute(h,m),ql($r,m,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ql(s,e,t,n,i,r,a){const o=uc.distanceSqToPoint(s);if(o<t){const c=new V;uc.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Tu extends Ht{constructor(e=[],t=Rs,n,i,r,a,o,c,l,u){super(e,t,n,i,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Xd extends Ht{constructor(e,t,n,i,r,a,o,c,l){super(e,t,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ti extends Ht{constructor(e,t,n=jn,i,r,a,o=Gt,c=Gt,l,u=Hi,h=1){if(u!==Hi&&u!==ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,i,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class wu extends Ti{constructor(e,t=jn,n=Rs,i,r,a=Gt,o=Gt,c,l=Hi){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,i,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Au extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ss extends At{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],u=[],h=[];let f=0,d=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(h,2));function m(M,g,p,x,v,_,S,E,b,y,R){const w=_/b,P=S/y,C=_/2,B=S/2,N=E/2,U=b+1,k=y+1;let O=0,q=0;const I=new V;for(let H=0;H<k;H++){const G=H*P-B;for(let Z=0;Z<U;Z++){const re=Z*w-C;I[M]=re*x,I[g]=G*v,I[p]=N,l.push(I.x,I.y,I.z),I[M]=0,I[g]=0,I[p]=E>0?1:-1,u.push(I.x,I.y,I.z),h.push(Z/b),h.push(1-H/y),O+=1}}for(let H=0;H<y;H++)for(let G=0;G<b;G++){const Z=f+G+U*H,re=f+G+U*(H+1),X=f+(G+1)+U*(H+1),J=f+(G+1)+U*H;c.push(Z,re,J),c.push(re,X,J),q+=6}o.addGroup(d,q,R),d+=q,f+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ss(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Xc extends At{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const u=[],h=[],f=[],d=[];let m=0;const M=[],g=n/2;let p=0;x(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new pt(h,3)),this.setAttribute("normal",new pt(f,3)),this.setAttribute("uv",new pt(d,2));function x(){const _=new V,S=new V;let E=0;const b=(t-e)/n;for(let y=0;y<=r;y++){const R=[],w=y/r,P=w*(t-e)+e;for(let C=0;C<=i;C++){const B=C/i,N=B*c+o,U=Math.sin(N),k=Math.cos(N);S.x=P*U,S.y=-w*n+g,S.z=P*k,h.push(S.x,S.y,S.z),_.set(U,b,k).normalize(),f.push(_.x,_.y,_.z),d.push(B,1-w),R.push(m++)}M.push(R)}for(let y=0;y<i;y++)for(let R=0;R<r;R++){const w=M[R][y],P=M[R+1][y],C=M[R+1][y+1],B=M[R][y+1];(e>0||R!==0)&&(u.push(w,P,B),E+=3),(t>0||R!==r-1)&&(u.push(P,C,B),E+=3)}l.addGroup(p,E,0),p+=E}function v(_){const S=m,E=new De,b=new V;let y=0;const R=_===!0?e:t,w=_===!0?1:-1;for(let C=1;C<=i;C++)h.push(0,g*w,0),f.push(0,w,0),d.push(.5,.5),m++;const P=m;for(let C=0;C<=i;C++){const N=C/i*c+o,U=Math.cos(N),k=Math.sin(N);b.x=R*k,b.y=g*w,b.z=R*U,h.push(b.x,b.y,b.z),f.push(0,w,0),E.x=U*.5+.5,E.y=k*.5*w+.5,d.push(E.x,E.y),m++}for(let C=0;C<i;C++){const B=S+C,N=P+C;_===!0?u.push(N,N+1,B):u.push(N+1,N,B),y+=3}l.addGroup(p,y,_===!0?1:2),p+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xc(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ui{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);const u=n[i],f=n[i+1]-u,d=(a-u)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),c=t||(a.isVector2?new De:new V);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new V,i=[],r=[],a=[],o=new V,c=new Qe;for(let d=0;d<=e;d++){const m=d/e;i[d]=this.getTangentAt(m,new V)}r[0]=new V,a[0]=new V;let l=Number.MAX_VALUE;const u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(ct(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,m))}a[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(ct(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],d*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class jc extends ui{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new De){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class jd extends jc{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Kc(){let s=0,e=0,t=0,n=0;function i(r,a,o,c){s=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,h){let f=(a-r)/l-(o-r)/(l+u)+(o-a)/u,d=(o-a)/u-(c-a)/(u+h)+(c-o)/h;f*=u,d*=u,i(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return s+e*r+t*a+n*o}}}const Xl=new V,jl=new V,ho=new Kc,uo=new Kc,fo=new Kc;class Ca extends ui{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new V){const n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=i[(o-1)%r]:(jl.subVectors(i[0],i[1]).add(i[0]),l=jl);const h=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?u=i[(o+2)%r]:(Xl.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Xl),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(h),d),M=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);M<1e-4&&(M=1),m<1e-4&&(m=M),g<1e-4&&(g=M),ho.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,m,M,g),uo.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,m,M,g),fo.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,m,M,g)}else this.curveType==="catmullrom"&&(ho.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),uo.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),fo.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(ho.calc(c),uo.calc(c),fo.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new V().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Kl(s,e,t,n,i){const r=(n-e)*.5,a=(i-t)*.5,o=s*s,c=s*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*s+t}function Kd(s,e){const t=1-s;return t*t*e}function Jd(s,e){return 2*(1-s)*s*e}function Yd(s,e){return s*s*e}function or(s,e,t,n){return Kd(s,e)+Jd(s,t)+Yd(s,n)}function Zd(s,e){const t=1-s;return t*t*t*e}function $d(s,e){const t=1-s;return 3*t*t*s*e}function Qd(s,e){return 3*(1-s)*s*s*e}function ep(s,e){return s*s*s*e}function cr(s,e,t,n,i){return Zd(s,e)+$d(s,t)+Qd(s,n)+ep(s,i)}class Ru extends ui{constructor(e=new De,t=new De,n=new De,i=new De){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new De){const n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(cr(e,i.x,r.x,a.x,o.x),cr(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class tp extends ui{constructor(e=new V,t=new V,n=new V,i=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new V){const n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(cr(e,i.x,r.x,a.x,o.x),cr(e,i.y,r.y,a.y,o.y),cr(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Pu extends ui{constructor(e=new De,t=new De){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new De){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new De){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class np extends ui{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Cu extends ui{constructor(e=new De,t=new De,n=new De){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new De){const n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(or(e,i.x,r.x,a.x),or(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Lu extends ui{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){const n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(or(e,i.x,r.x,a.x),or(e,i.y,r.y,a.y),or(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Du extends ui{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new De){const n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],u=i[a>i.length-2?i.length-1:a+1],h=i[a>i.length-3?i.length-1:a+2];return n.set(Kl(o,c.x,l.x,u.x,h.x),Kl(o,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new De().fromArray(i))}return this}}var Ta=Object.freeze({__proto__:null,ArcCurve:jd,CatmullRomCurve3:Ca,CubicBezierCurve:Ru,CubicBezierCurve3:tp,EllipseCurve:jc,LineCurve:Pu,LineCurve3:np,QuadraticBezierCurve:Cu,QuadraticBezierCurve3:Lu,SplineCurve:Du});class ip extends ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ta[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Ta[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class fc extends ip{constructor(e){super(),this.type="Path",this.currentPoint=new De,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Pu(this.currentPoint.clone(),new De(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new Cu(this.currentPoint.clone(),new De(e,t),new De(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){const o=new Ru(this.currentPoint.clone(),new De(e,t),new De(n,i),new De(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Du(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,i,r,a,o,c),this}absellipse(e,t,n,i,r,a,o,c){const l=new jc(e,t,n,i,r,a,o,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Nu extends fc{constructor(e){super(e),this.uuid=Kn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new fc().fromJSON(i))}return this}}function sp(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=Iu(s,0,i,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=lp(s,e,r,t)),s.length>80*t){o=s[0],c=s[1];let u=o,h=c;for(let f=t;f<i;f+=t){const d=s[f],m=s[f+1];d<o&&(o=d),m<c&&(c=m),d>u&&(u=d),m>h&&(h=m)}l=Math.max(u-o,h-c),l=l!==0?32767/l:0}return xr(r,a,t,o,c,l,0),a}function Iu(s,e,t,n,i){let r;if(i===_p(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=Jl(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Jl(a/n|0,s[a],s[a+1],r);return r&&Ls(r,r.next)&&(_r(r),r=r.next),r}function ns(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Ls(t,t.next)||Dt(t.prev,t,t.next)===0)){if(_r(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function xr(s,e,t,n,i,r,a){if(!s)return;!a&&r&&pp(s,n,i,r);let o=s;for(;s.prev!==s.next;){const c=s.prev,l=s.next;if(r?ap(s,n,i,r):rp(s)){e.push(c.i,s.i,l.i),_r(s),s=l.next,o=l.next;continue}if(s=l,s===o){a?a===1?(s=op(ns(s),e),xr(s,e,t,n,i,r,2)):a===2&&cp(s,e,t,n,i,r):xr(ns(s),e,t,n,i,r,1);break}}}function rp(s){const e=s.prev,t=s,n=s.next;if(Dt(e,t,n)>=0)return!1;const i=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,u=Math.min(i,r,a),h=Math.min(o,c,l),f=Math.max(i,r,a),d=Math.max(o,c,l);let m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&Qs(i,o,r,c,a,l,m.x,m.y)&&Dt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ap(s,e,t,n){const i=s.prev,r=s,a=s.next;if(Dt(i,r,a)>=0)return!1;const o=i.x,c=r.x,l=a.x,u=i.y,h=r.y,f=a.y,d=Math.min(o,c,l),m=Math.min(u,h,f),M=Math.max(o,c,l),g=Math.max(u,h,f),p=dc(d,m,e,t,n),x=dc(M,g,e,t,n);let v=s.prevZ,_=s.nextZ;for(;v&&v.z>=p&&_&&_.z<=x;){if(v.x>=d&&v.x<=M&&v.y>=m&&v.y<=g&&v!==i&&v!==a&&Qs(o,u,c,h,l,f,v.x,v.y)&&Dt(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=d&&_.x<=M&&_.y>=m&&_.y<=g&&_!==i&&_!==a&&Qs(o,u,c,h,l,f,_.x,_.y)&&Dt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=M&&v.y>=m&&v.y<=g&&v!==i&&v!==a&&Qs(o,u,c,h,l,f,v.x,v.y)&&Dt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=x;){if(_.x>=d&&_.x<=M&&_.y>=m&&_.y<=g&&_!==i&&_!==a&&Qs(o,u,c,h,l,f,_.x,_.y)&&Dt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function op(s,e){let t=s;do{const n=t.prev,i=t.next.next;!Ls(n,i)&&Uu(n,t,t.next,i)&&vr(n,i)&&vr(i,n)&&(e.push(n.i,t.i,i.i),_r(t),_r(t.next),t=s=i),t=t.next}while(t!==s);return ns(t)}function cp(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&bp(a,o)){let c=Ou(a,o);a=ns(a,a.next),c=ns(c,c.next),xr(a,e,t,n,i,r,0),xr(c,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function lp(s,e,t,n){const i=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,c=r<a-1?e[r+1]*n:s.length,l=Iu(s,o,c,n,!1);l===l.next&&(l.steiner=!0),i.push(gp(l))}i.sort(hp);for(let r=0;r<i.length;r++)t=up(i[r],t);return t}function hp(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function up(s,e){const t=fp(s,e);if(!t)return e;const n=Ou(t,s);return ns(n,n.next),ns(t,t.next)}function fp(s,e){let t=e;const n=s.x,i=s.y;let r=-1/0,a;if(Ls(s,t))return t;do{if(Ls(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){const h=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,c=a.x,l=a.y;let u=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Fu(i<l?n:r,i,c,l,i<l?r:n,i,t.x,t.y)){const h=Math.abs(i-t.y)/(n-t.x);vr(t,s)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&dp(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function dp(s,e){return Dt(s.prev,s,e.prev)<0&&Dt(e.next,s,s.next)<0}function pp(s,e,t,n){let i=s;do i.z===0&&(i.z=dc(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,mp(i)}function mp(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function dc(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function gp(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Fu(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function Qs(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&Fu(s,e,t,n,i,r,a,o)}function bp(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!xp(s,e)&&(vr(s,e)&&vr(e,s)&&vp(s,e)&&(Dt(s.prev,s,e.prev)||Dt(s,e.prev,e))||Ls(s,e)&&Dt(s.prev,s,s.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Ls(s,e){return s.x===e.x&&s.y===e.y}function Uu(s,e,t,n){const i=ea(Dt(s,e,t)),r=ea(Dt(s,e,n)),a=ea(Dt(t,n,s)),o=ea(Dt(t,n,e));return!!(i!==r&&a!==o||i===0&&Qr(s,t,e)||r===0&&Qr(s,n,e)||a===0&&Qr(t,s,n)||o===0&&Qr(t,e,n))}function Qr(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function ea(s){return s>0?1:s<0?-1:0}function xp(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Uu(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function vr(s,e){return Dt(s.prev,s,s.next)<0?Dt(s,e,s.next)>=0&&Dt(s,s.prev,e)>=0:Dt(s,e,s.prev)<0||Dt(s,s.next,e)<0}function vp(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Ou(s,e){const t=pc(s.i,s.x,s.y),n=pc(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Jl(s,e,t,n){const i=pc(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function _r(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function pc(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _p(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class Mp{static triangulate(e,t,n=2){return sp(e,t,n)}}class ys{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return ys.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];Yl(e),Zl(n,e);let a=e.length;t.forEach(Yl);for(let c=0;c<t.length;c++)i.push(a),a+=t[c].length,Zl(n,t[c]);const o=Mp.triangulate(n,i);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function Yl(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Zl(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Jc extends At{constructor(e=new Nu([new De(.5,.5),new De(-.5,.5),new De(-.5,-.5),new De(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let o=0,c=e.length;o<c;o++){const l=e[o];a(l)}this.setAttribute("position",new pt(i,3)),this.setAttribute("uv",new pt(r,2)),this.computeVertexNormals();function a(o){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:yp;let v,_=!1,S,E,b,y;if(p){v=p.getSpacedPoints(u),_=!0,f=!1;const ce=p.isCatmullRomCurve3?p.closed:!1;S=p.computeFrenetFrames(u,ce),E=new V,b=new V,y=new V}f||(g=0,d=0,m=0,M=0);const R=o.extractPoints(l);let w=R.shape;const P=R.holes;if(!ys.isClockWise(w)){w=w.reverse();for(let ce=0,_e=P.length;ce<_e;ce++){const Ee=P[ce];ys.isClockWise(Ee)&&(P[ce]=Ee.reverse())}}function B(ce){const Ee=10000000000000001e-36;let ke=ce[0];for(let Re=1;Re<=ce.length;Re++){const $e=Re%ce.length,F=ce[$e],j=F.x-ke.x,se=F.y-ke.y,oe=j*j+se*se,D=Math.max(Math.abs(F.x),Math.abs(F.y),Math.abs(ke.x),Math.abs(ke.y)),Oe=Ee*D*D;if(oe<=Oe){ce.splice($e,1),Re--;continue}ke=F}}B(w),P.forEach(B);const N=P.length,U=w;for(let ce=0;ce<N;ce++){const _e=P[ce];w=w.concat(_e)}function k(ce,_e,Ee){return _e||nt("ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(_e,Ee)}const O=w.length;function q(ce,_e,Ee){let ke,Re,$e;const F=ce.x-_e.x,j=ce.y-_e.y,se=Ee.x-ce.x,oe=Ee.y-ce.y,D=F*F+j*j,Oe=F*oe-j*se;if(Math.abs(Oe)>Number.EPSILON){const Ae=Math.sqrt(D),je=Math.sqrt(se*se+oe*oe),xe=_e.x-j/Ae,at=_e.y+F/Ae,ze=Ee.x-oe/je,He=Ee.y+se/je,L=((ze-xe)*oe-(He-at)*se)/(F*oe-j*se);ke=xe+F*L-ce.x,Re=at+j*L-ce.y;const T=ke*ke+Re*Re;if(T<=2)return new De(ke,Re);$e=Math.sqrt(T/2)}else{let Ae=!1;F>Number.EPSILON?se>Number.EPSILON&&(Ae=!0):F<-Number.EPSILON?se<-Number.EPSILON&&(Ae=!0):Math.sign(j)===Math.sign(oe)&&(Ae=!0),Ae?(ke=-j,Re=F,$e=Math.sqrt(D)):(ke=F,Re=j,$e=Math.sqrt(D/2))}return new De(ke/$e,Re/$e)}const I=[];for(let ce=0,_e=U.length,Ee=_e-1,ke=ce+1;ce<_e;ce++,Ee++,ke++)Ee===_e&&(Ee=0),ke===_e&&(ke=0),I[ce]=q(U[ce],U[Ee],U[ke]);const H=[];let G,Z=I.concat();for(let ce=0,_e=N;ce<_e;ce++){const Ee=P[ce];G=[];for(let ke=0,Re=Ee.length,$e=Re-1,F=ke+1;ke<Re;ke++,$e++,F++)$e===Re&&($e=0),F===Re&&(F=0),G[ke]=q(Ee[ke],Ee[$e],Ee[F]);H.push(G),Z=Z.concat(G)}let re;if(g===0)re=ys.triangulateShape(U,P);else{const ce=[],_e=[];for(let Ee=0;Ee<g;Ee++){const ke=Ee/g,Re=d*Math.cos(ke*Math.PI/2),$e=m*Math.sin(ke*Math.PI/2)+M;for(let F=0,j=U.length;F<j;F++){const se=k(U[F],I[F],$e);he(se.x,se.y,-Re),ke===0&&ce.push(se)}for(let F=0,j=N;F<j;F++){const se=P[F];G=H[F];const oe=[];for(let D=0,Oe=se.length;D<Oe;D++){const Ae=k(se[D],G[D],$e);he(Ae.x,Ae.y,-Re),ke===0&&oe.push(Ae)}ke===0&&_e.push(oe)}}re=ys.triangulateShape(ce,_e)}const X=re.length,J=m+M;for(let ce=0;ce<O;ce++){const _e=f?k(w[ce],Z[ce],J):w[ce];_?(b.copy(S.normals[0]).multiplyScalar(_e.x),E.copy(S.binormals[0]).multiplyScalar(_e.y),y.copy(v[0]).add(b).add(E),he(y.x,y.y,y.z)):he(_e.x,_e.y,0)}for(let ce=1;ce<=u;ce++)for(let _e=0;_e<O;_e++){const Ee=f?k(w[_e],Z[_e],J):w[_e];_?(b.copy(S.normals[ce]).multiplyScalar(Ee.x),E.copy(S.binormals[ce]).multiplyScalar(Ee.y),y.copy(v[ce]).add(b).add(E),he(y.x,y.y,y.z)):he(Ee.x,Ee.y,h/u*ce)}for(let ce=g-1;ce>=0;ce--){const _e=ce/g,Ee=d*Math.cos(_e*Math.PI/2),ke=m*Math.sin(_e*Math.PI/2)+M;for(let Re=0,$e=U.length;Re<$e;Re++){const F=k(U[Re],I[Re],ke);he(F.x,F.y,h+Ee)}for(let Re=0,$e=P.length;Re<$e;Re++){const F=P[Re];G=H[Re];for(let j=0,se=F.length;j<se;j++){const oe=k(F[j],G[j],ke);_?he(oe.x,oe.y+v[u-1].y,v[u-1].x+Ee):he(oe.x,oe.y,h+Ee)}}}$(),K();function $(){const ce=i.length/3;if(f){let _e=0,Ee=O*_e;for(let ke=0;ke<X;ke++){const Re=re[ke];ve(Re[2]+Ee,Re[1]+Ee,Re[0]+Ee)}_e=u+g*2,Ee=O*_e;for(let ke=0;ke<X;ke++){const Re=re[ke];ve(Re[0]+Ee,Re[1]+Ee,Re[2]+Ee)}}else{for(let _e=0;_e<X;_e++){const Ee=re[_e];ve(Ee[2],Ee[1],Ee[0])}for(let _e=0;_e<X;_e++){const Ee=re[_e];ve(Ee[0]+O*u,Ee[1]+O*u,Ee[2]+O*u)}}n.addGroup(ce,i.length/3-ce,0)}function K(){const ce=i.length/3;let _e=0;ne(U,_e),_e+=U.length;for(let Ee=0,ke=P.length;Ee<ke;Ee++){const Re=P[Ee];ne(Re,_e),_e+=Re.length}n.addGroup(ce,i.length/3-ce,1)}function ne(ce,_e){let Ee=ce.length;for(;--Ee>=0;){const ke=Ee;let Re=Ee-1;Re<0&&(Re=ce.length-1);for(let $e=0,F=u+g*2;$e<F;$e++){const j=O*$e,se=O*($e+1),oe=_e+ke+j,D=_e+Re+j,Oe=_e+Re+se,Ae=_e+ke+se;le(oe,D,Oe,Ae)}}}function he(ce,_e,Ee){c.push(ce),c.push(_e),c.push(Ee)}function ve(ce,_e,Ee){ye(ce),ye(_e),ye(Ee);const ke=i.length/3,Re=x.generateTopUV(n,i,ke-3,ke-2,ke-1);Ye(Re[0]),Ye(Re[1]),Ye(Re[2])}function le(ce,_e,Ee,ke){ye(ce),ye(_e),ye(ke),ye(_e),ye(Ee),ye(ke);const Re=i.length/3,$e=x.generateSideWallUV(n,i,Re-6,Re-3,Re-2,Re-1);Ye($e[0]),Ye($e[1]),Ye($e[3]),Ye($e[1]),Ye($e[2]),Ye($e[3])}function ye(ce){i.push(c[ce*3+0]),i.push(c[ce*3+1]),i.push(c[ce*3+2])}function Ye(ce){r.push(ce.x),r.push(ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Sp(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Ta[i.type]().fromJSON(i)),new Jc(n,e.options)}}const yp={generateTopUV:function(s,e,t,n,i){const r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[i*3],u=e[i*3+1];return[new De(r,a),new De(o,c),new De(l,u)]},generateSideWallUV:function(s,e,t,n,i,r){const a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[i*3],d=e[i*3+1],m=e[i*3+2],M=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new De(a,1-c),new De(l,1-h),new De(f,1-m),new De(M,1-p)]:[new De(o,1-c),new De(u,1-h),new De(d,1-m),new De(g,1-p)]}};function Sp(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Yc extends At{constructor(e=[new De(0,-.5),new De(.5,0),new De(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=ct(i,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],u=1/t,h=new V,f=new De,d=new V,m=new V,M=new V;let g=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-g,d.z=p*0,M.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:M.normalize(),c.push(M.x,M.y,M.z);break;default:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=M.x,d.y+=M.y,d.z+=M.z,d.normalize(),c.push(d.x,d.y,d.z),M.copy(m)}for(let x=0;x<=t;x++){const v=n+x*u*i,_=Math.sin(v),S=Math.cos(v);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*_,h.y=e[E].y,h.z=e[E].x*S,a.push(h.x,h.y,h.z),f.x=x/t,f.y=E/(e.length-1),o.push(f.x,f.y);const b=c[3*E+0]*_,y=c[3*E+1],R=c[3*E+0]*S;l.push(b,y,R)}}for(let x=0;x<t;x++)for(let v=0;v<e.length-1;v++){const _=v+x*e.length,S=_,E=_+e.length,b=_+e.length+1,y=_+1;r.push(S,E,y),r.push(b,y,E)}this.setIndex(r),this.setAttribute("position",new pt(a,3)),this.setAttribute("uv",new pt(o,2)),this.setAttribute("normal",new pt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yc(e.points,e.segments,e.phiStart,e.phiLength)}}class Mn extends At{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,u=c+1,h=e/o,f=t/c,d=[],m=[],M=[],g=[];for(let p=0;p<u;p++){const x=p*f-a;for(let v=0;v<l;v++){const _=v*h-r;m.push(_,-x,0),M.push(0,0,1),g.push(v/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<o;x++){const v=x+l*p,_=x+l*(p+1),S=x+1+l*(p+1),E=x+1+l*p;d.push(v,_,E),d.push(_,S,E)}this.setIndex(d),this.setAttribute("position",new pt(m,3)),this.setAttribute("normal",new pt(M,3)),this.setAttribute("uv",new pt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mn(e.width,e.height,e.widthSegments,e.heightSegments)}}class La extends At{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const u=[],h=new V,f=new V,d=[],m=[],M=[],g=[];for(let p=0;p<=n;p++){const x=[],v=p/n,_=a+v*o,S=e*Math.cos(_),E=Math.sqrt(e*e-S*S);let b=0;p===0&&a===0?b=.5/t:p===n&&c===Math.PI&&(b=-.5/t);for(let y=0;y<=t;y++){const R=y/t,w=i+R*r;h.x=-E*Math.cos(w),h.y=S,h.z=E*Math.sin(w),m.push(h.x,h.y,h.z),f.copy(h).normalize(),M.push(f.x,f.y,f.z),g.push(R+b,1-v),x.push(l++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){const v=u[p][x+1],_=u[p][x],S=u[p+1][x],E=u[p+1][x+1];(p!==0||a>0)&&d.push(v,_,E),(p!==n-1||c<Math.PI)&&d.push(_,S,E)}this.setIndex(d),this.setAttribute("position",new pt(m,3)),this.setAttribute("normal",new pt(M,3)),this.setAttribute("uv",new pt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new La(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class wr extends At{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);const c=[],l=[],u=[],h=[],f=new V,d=new V,m=new V;for(let M=0;M<=n;M++){const g=a+M/n*o;for(let p=0;p<=i;p++){const x=p/i*r;d.x=(e+t*Math.cos(g))*Math.cos(x),d.y=(e+t*Math.cos(g))*Math.sin(x),d.z=t*Math.sin(g),l.push(d.x,d.y,d.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),m.subVectors(d,f).normalize(),u.push(m.x,m.y,m.z),h.push(p/i),h.push(M/n)}}for(let M=1;M<=n;M++)for(let g=1;g<=i;g++){const p=(i+1)*M+g-1,x=(i+1)*(M-1)+g-1,v=(i+1)*(M-1)+g,_=(i+1)*M+g;c.push(p,x,_),c.push(x,v,_)}this.setIndex(c),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Da extends At{constructor(e=new Lu(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new V,c=new V,l=new De;let u=new V;const h=[],f=[],d=[],m=[];M(),this.setIndex(m),this.setAttribute("position",new pt(h,3)),this.setAttribute("normal",new pt(f,3)),this.setAttribute("uv",new pt(d,2));function M(){for(let v=0;v<t;v++)g(v);g(r===!1?t:0),x(),p()}function g(v){u=e.getPointAt(v/t,u);const _=a.normals[v],S=a.binormals[v];for(let E=0;E<=i;E++){const b=E/i*Math.PI*2,y=Math.sin(b),R=-Math.cos(b);c.x=R*_.x+y*S.x,c.y=R*_.y+y*S.y,c.z=R*_.z+y*S.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=u.x+n*c.x,o.y=u.y+n*c.y,o.z=u.z+n*c.z,h.push(o.x,o.y,o.z)}}function p(){for(let v=1;v<=t;v++)for(let _=1;_<=i;_++){const S=(i+1)*(v-1)+(_-1),E=(i+1)*v+(_-1),b=(i+1)*v+_,y=(i+1)*(v-1)+_;m.push(S,E,y),m.push(E,b,y)}}function x(){for(let v=0;v<=t;v++)for(let _=0;_<=i;_++)l.x=v/t,l.y=_/i,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Da(new Ta[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Ds(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];if($l(i))i.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if($l(i[0])){const r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function fn(s){const e={};for(let t=0;t<s.length;t++){const n=Ds(s[t]);for(const i in n)e[i]=n[i]}return e}function $l(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Ep(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function ku(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}const Tp={clone:Ds,merge:fn};var wp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ap=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class bn extends ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wp,this.fragmentShader=Ap,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=Ep(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new et().setHex(i.value);break;case"v2":this.uniforms[n].value=new De().fromArray(i.value);break;case"v3":this.uniforms[n].value=new V().fromArray(i.value);break;case"v4":this.uniforms[n].value=new wt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new st().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Qe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Rp extends bn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ar extends ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lc,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Yn extends Ar{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new De(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ts('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ts('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Pp extends ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Cp extends ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Fi(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function er(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Lp(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Ql(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let c=0;c!==e;++c)i[a++]=s[o+c]}return i}function Dp(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}class Ns{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Np extends Ns{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ul,endingEnd:ul}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case fl:r=e,o=2*t-n;break;case dl:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case fl:a=e,c=2*n-t;break;case dl:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}const l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),M=m*m,g=M*m,p=-f*g+2*f*M-f*m,x=(1+f)*g+(-1.5-2*f)*M+(-.5+f)*m+1,v=(-1-d)*g+(1.5+d)*M+.5*m,_=d*g-d*M;for(let S=0;S!==o;++S)r[S]=p*a[u+S]+x*a[l+S]+v*a[c+S]+_*a[h+S];return r}}class Ip extends Ns{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[l+f]*h+a[c+f]*u;return r}}class Fp extends Ns{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Up extends Ns{interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,h=this.outTangents;if(!u||!h){const m=(n-t)/(i-t),M=1-m;for(let g=0;g!==o;++g)r[g]=a[l+g]*M+a[c+g]*m;return r}const f=o*2,d=e-1;for(let m=0;m!==o;++m){const M=a[l+m],g=a[c+m],p=d*f+m*2,x=h[p],v=h[p+1],_=e*f+m*2,S=u[_],E=u[_+1],b=kp(n,t,x,S,i);r[m]=zu(b,M,v,E,g)}return r}}function zu(s,e,t,n,i){const r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function Op(s,e,t,n,i){const r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function kp(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){const o=zu(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;const c=Op(r,e,t,n,i);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}class Zn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fi(t,this.TimeBufferType),this.values=Fi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Fi(e.times,Array),values:Fi(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),er(e.settings)&&(n.settings={inTangents:Fi(e.settings.inTangents,Array),outTangents:Fi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ip(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Np(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new Up(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case dr:t=this.InterpolantFactoryMethodDiscrete;break;case pr:t=this.InterpolantFactoryMethodLinear;break;case za:t=this.InterpolantFactoryMethodSmooth;break;case hl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dr;case this.InterpolantFactoryMethodLinear:return pr;case this.InterpolantFactoryMethodSmooth:return za;case this.InterpolantFactoryMethodBezier:return hl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;er(this.settings)&&(eh(this.settings.inTangents,e),eh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;er(this.settings)&&(th(this.settings.inTangents,e),th(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,i=n.length;let r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(nt("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(nt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){nt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){nt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&ed(i))for(let o=0,c=i.length;o!==c;++o){const l=i[o];if(isNaN(l)){nt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===za,r=e.length-1;let a=1;for(let o=1;o<r;++o){let c=!1;const l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(i)c=!0;else{const h=o*n,f=h-n,d=h+n;for(let m=0;m!==n;++m){const M=t[h+m];if(M!==t[f+m]||M!==t[d+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];const h=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,er(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}}function eh(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function th(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=pr;class Is extends Zn{constructor(e,t,n){super(e,t,n)}}Is.prototype.ValueTypeName="bool";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=dr;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;class Bu extends Zn{constructor(e,t,n,i){super(e,t,n,i)}}Bu.prototype.ValueTypeName="color";class Mr extends Zn{constructor(e,t,n,i){super(e,t,n,i)}}Mr.prototype.ValueTypeName="number";class zp extends Ns{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t);let l=e*o;for(let u=l+o;l!==u;l+=4)Jt.slerpFlat(r,0,a,l-o,a,l,c);return r}}class yr extends Zn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new zp(this.times,this.values,this.getValueSize(),e)}}yr.prototype.ValueTypeName="quaternion";yr.prototype.InterpolantFactoryMethodSmooth=void 0;class Fs extends Zn{constructor(e,t,n){super(e,t,n)}}Fs.prototype.ValueTypeName="string";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=dr;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;class wa extends Zn{constructor(e,t,n,i){super(e,t,n,i)}}wa.prototype.ValueTypeName="vector";class Bp{constructor(e="",t=-1,n=[],i=Hf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Kn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Hp(n[a]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Zn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);const u=Lp(c);c=Ql(c,1,u),l=Ql(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Mr(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],u=l.name.match(r);if(u&&u.length>1){const h=u[1];let f=i[h];f||(i[h]=f=[]),f.push(l)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Gp(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Mr;case"vector":case"vector2":case"vector3":case"vector4":return wa;case"color":return Bu;case"quaternion":return yr;case"bool":case"boolean":return Is;case"string":return Fs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Hp(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Gp(s.type);if(s.times===void 0){const n=[],i=[];Dp(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),er(s.settings)&&(t.settings={inTangents:Fi(s.settings.inTangents,Float32Array),outTangents:Fi(s.settings.outTangents,Float32Array)}),t}const Mi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(nh(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!nh(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function nh(s){try{const e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Vp{constructor(e,t,n){const i=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){const d=l[h],m=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Wp=new Vp;class Us{constructor(e){this.manager=e!==void 0?e:Wp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Us.DEFAULT_MATERIAL_NAME="__DEFAULT";const vi={};class qp extends Error{constructor(e,t){super(e),this.response=t}}class Gu extends Us{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Mi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(vi[e]!==void 0){vi[e].push({onLoad:t,onProgress:n,onError:i});return}vi[e]=[],vi[e].push({onLoad:t,onProgress:n,onError:i});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Je("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=vi[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0;let M=0;const g=new ReadableStream({start(p){x();function x(){h.read().then(({done:v,value:_})=>{if(v)p.close();else{M+=_.byteLength;const S=new ProgressEvent("progress",{lengthComputable:m,loaded:M,total:d});for(let E=0,b=u.length;E<b;E++){const y=u[E];y.onProgress&&y.onProgress(S)}p.enqueue(_),x()}},v=>{p.error(v)})}}});return new Response(g)}else throw new qp(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{Mi.add(`file:${e}`,l);const u=vi[e];delete vi[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{const u=vi[e];if(u===void 0)throw this.manager.itemError(e),l;delete vi[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const gs=new WeakMap;class Xp extends Us{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Mi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=gs.get(a);h===void 0&&(h=[],gs.set(a,h)),h.push({onLoad:t,onError:i})}return a}const o=gr("img");function c(){u(),t&&t(this);const h=gs.get(this)||[];for(let f=0;f<h.length;f++){const d=h[f];d.onLoad&&d.onLoad(this)}gs.delete(this),r.manager.itemEnd(e)}function l(h){u(),i&&i(h),Mi.remove(`image:${e}`);const f=gs.get(this)||[];for(let d=0;d<f.length;d++){const m=f[d];m.onError&&m.onError(h)}gs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Mi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class Hu extends Us{constructor(e){super(e)}load(e,t,n,i){const r=new Ht,a=new Xp(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class Na extends Rt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class jp extends Na{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const po=new Qe,ih=new V,sh=new V;class Zc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new br,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;ih.setFromMatrixPosition(e.matrixWorld),t.position.copy(ih),sh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){po.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(po,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,c=i?i.x/r.x:0,l=i?i.y/r.y:0;e.coordinateSystem===mr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(po)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ta=new V,na=new Jt,ei=new V;class Ia extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ta,na,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ta,na,ei.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ta,na,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ta,na,ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Li=new V,rh=new De,ah=new De;class Kt extends Ia{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Cs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(rr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cs*2*Math.atan(Math.tan(rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Li.x,Li.y).multiplyScalar(-e/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-e/Li.z)}getViewSize(e,t){return this.getViewBounds(e,rh,ah),t.subVectors(ah,rh)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(rr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Kp extends Zc{constructor(){super(new Kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Cs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Vu extends Na{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Kp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Jp extends Zc{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0}}class mc extends Na{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Jp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Sr extends Ia{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Yp extends Zc{constructor(){super(new Sr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Zp extends Na{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new Yp}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class lr{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const mo=new WeakMap;class $p extends Us{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Je("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Je("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Mi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{mo.has(a)===!0?(i&&i(mo.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Mi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),mo.set(c,l),Mi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Mi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const bs=-90,xs=1;class gc extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Kt(bs,xs,e,t);i.layers=this.layers,this.add(i);const r=new Kt(bs,xs,e,t);r.layers=this.layers,this.add(r);const a=new Kt(bs,xs,e,t);a.layers=this.layers,this.add(a);const o=new Kt(bs,xs,e,t);o.layers=this.layers,this.add(o);const c=new Kt(bs,xs,e,t);c.layers=this.layers,this.add(c);const l=new Kt(bs,xs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Qp extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const $c="\\[\\]\\.:\\/",e0=new RegExp("["+$c+"]","g"),Qc="[^"+$c+"]",t0="[^"+$c.replace("\\.","")+"]",n0=/((?:WC+[\/:])*)/.source.replace("WC",Qc),i0=/(WCOD+)?/.source.replace("WCOD",t0),s0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qc),r0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qc),a0=new RegExp("^"+n0+i0+s0+r0+"$"),o0=["material","materials","bones","map"];class c0{constructor(e,t,n){const i=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class yt{constructor(e,t,n){this.path=t,this.parsedPath=n||yt.parseTrackName(t),this.node=yt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new yt.Composite(e,t,n):new yt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(e0,"")}static parseTrackName(e){const t=a0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);o0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=yt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const a=e[i];if(a===void 0){const l=t.nodeName;nt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}yt.Composite=c0;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function oh(s,e,t,n){const i=l0(n);switch(t){case su:return s*e;case Nc:return s*e/i.components*i.byteLength;case Ic:return s*e/i.components*i.byteLength;case ts:return s*e*2/i.components*i.byteLength;case Fc:return s*e*2/i.components*i.byteLength;case ru:return s*e*3/i.components*i.byteLength;case Dn:return s*e*4/i.components*i.byteLength;case Uc:return s*e*4/i.components*i.byteLength;case ca:case la:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ha:case ua:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case No:case Fo:return Math.max(s,16)*Math.max(e,8)/4;case Do:case Io:return Math.max(s,8)*Math.max(e,8)/2;case Uo:case Oo:case zo:case Bo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ko:case xa:case Go:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ho:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Vo:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Wo:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case qo:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case jo:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Jo:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Yo:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Zo:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case $o:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Qo:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case ec:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case tc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case nc:case ic:case sc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case rc:case ac:return Math.ceil(s/4)*Math.ceil(e/4)*8;case va:case oc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function l0(s){switch(s){case gn:case eu:return{byteLength:1,components:1};case fr:case tu:case Nn:return{byteLength:2,components:1};case Lc:case Dc:return{byteLength:2,components:4};case jn:case Cc:case Ln:return{byteLength:4,components:1};case nu:case iu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Pc}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Pc);function Wu(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function h0(s){const e=new WeakMap;function t(o,c){const l=o.array,u=o.usage,h=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,u),o.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){const u=c.array,h=c.updateRanges;if(s.bindBuffer(l,o),h.length===0)s.bufferSubData(l,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){const m=h[f],M=h[d];M.start<=m.start+m.count+1?m.count=Math.max(m.count,M.start+M.count-m.start):(++f,h[f]=M)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){const M=h[d];s.bufferSubData(l,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var u0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,f0=`#ifdef USE_ALPHAHASH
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
#endif`,d0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,p0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,m0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,g0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,b0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,x0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,v0=`#ifdef USE_BATCHING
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
#endif`,_0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,M0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,y0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,S0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,E0=`#ifdef USE_IRIDESCENCE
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
#endif`,T0=`#ifdef USE_BUMPMAP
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
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,L0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,D0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,N0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,I0=`#define PI 3.141592653589793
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
} // validated`,F0=`vec3 transformedNormal = objectNormal;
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
#endif`,U0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,O0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,k0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,z0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,B0="gl_FragColor = linearToOutputTexel( gl_FragColor );",G0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,H0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,W0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,K0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,J0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Y0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Z0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,$0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Q0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,nm=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,im=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,om=`PhysicalMaterial material;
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
#endif`,cm=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lm=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,hm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,um=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,dm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_m=`#if defined( USE_POINTS_UV )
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
#endif`,Mm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ym=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Em=`#if defined( USE_MORPHCOLORS )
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
#endif`,Tm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wm=`#ifdef USE_MORPHTARGETS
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
#endif`,Am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Nm=`#ifdef USE_NORMALMAP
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
#endif`,Im=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Um=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Om=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,km=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Km=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jm=`float getShadowMask() {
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
}`,Ym=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zm=`#ifdef USE_SKINNING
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
#endif`,$m=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qm=`#ifdef USE_SKINNING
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
#endif`,eg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ng=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ig=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sg=`#ifdef USE_TRANSMISSION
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
#endif`,rg=`#ifdef USE_TRANSMISSION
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ug=`uniform sampler2D t2D;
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`#include <common>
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
}`,bg=`#if DEPTH_PACKING == 3200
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
}`,xg=`#define DISTANCE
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
}`,vg=`#define DISTANCE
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yg=`uniform float scale;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,Eg=`#include <common>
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
}`,Tg=`uniform vec3 diffuse;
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
}`,wg=`#define LAMBERT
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
}`,Ag=`#define LAMBERT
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
}`,Rg=`#define MATCAP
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
}`,Pg=`#define MATCAP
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
}`,Cg=`#define NORMAL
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
}`,Lg=`#define NORMAL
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
}`,Dg=`#define PHONG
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
}`,Ng=`#define PHONG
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
}`,Ig=`#define STANDARD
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
}`,Fg=`#define STANDARD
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
}`,Ug=`#define TOON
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
}`,Og=`#define TOON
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
}`,kg=`uniform float size;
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
}`,zg=`uniform vec3 diffuse;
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
}`,Bg=`#include <common>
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
}`,Gg=`uniform vec3 color;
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
}`,Hg=`uniform float rotation;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:u0,alphahash_pars_fragment:f0,alphamap_fragment:d0,alphamap_pars_fragment:p0,alphatest_fragment:m0,alphatest_pars_fragment:g0,aomap_fragment:b0,aomap_pars_fragment:x0,batching_pars_vertex:v0,batching_vertex:_0,begin_vertex:M0,beginnormal_vertex:y0,bsdfs:S0,iridescence_fragment:E0,bumpmap_pars_fragment:T0,clipping_planes_fragment:w0,clipping_planes_pars_fragment:A0,clipping_planes_pars_vertex:R0,clipping_planes_vertex:P0,color_fragment:C0,color_pars_fragment:L0,color_pars_vertex:D0,color_vertex:N0,common:I0,defaultnormal_vertex:F0,displacementmap_pars_vertex:U0,displacementmap_vertex:O0,emissivemap_fragment:k0,emissivemap_pars_fragment:z0,colorspace_fragment:B0,colorspace_pars_fragment:G0,envmap_fragment:H0,envmap_common_pars_fragment:V0,envmap_pars_fragment:W0,envmap_pars_vertex:q0,envmap_physical_pars_fragment:nm,envmap_vertex:X0,fog_vertex:j0,fog_pars_vertex:K0,fog_fragment:J0,fog_pars_fragment:Y0,gradientmap_pars_fragment:Z0,lightmap_pars_fragment:$0,lights_lambert_fragment:Q0,lights_lambert_pars_fragment:em,lights_pars_begin:tm,lights_toon_fragment:im,lights_toon_pars_fragment:sm,lights_phong_fragment:rm,lights_phong_pars_fragment:am,lights_physical_fragment:om,lights_physical_pars_fragment:cm,lights_fragment_begin:lm,lights_fragment_maps:hm,lights_fragment_end:um,lightprobes_pars_fragment:fm,logdepthbuf_fragment:dm,logdepthbuf_pars_fragment:pm,logdepthbuf_pars_vertex:mm,logdepthbuf_vertex:gm,map_fragment:bm,map_pars_fragment:xm,map_particle_fragment:vm,map_particle_pars_fragment:_m,metalnessmap_fragment:Mm,metalnessmap_pars_fragment:ym,morphinstance_vertex:Sm,morphcolor_vertex:Em,morphnormal_vertex:Tm,morphtarget_pars_vertex:wm,morphtarget_vertex:Am,normal_fragment_begin:Rm,normal_fragment_maps:Pm,normal_pars_fragment:Cm,normal_pars_vertex:Lm,normal_vertex:Dm,normalmap_pars_fragment:Nm,clearcoat_normal_fragment_begin:Im,clearcoat_normal_fragment_maps:Fm,clearcoat_pars_fragment:Um,iridescence_pars_fragment:Om,opaque_fragment:km,packing:zm,premultiplied_alpha_fragment:Bm,project_vertex:Gm,dithering_fragment:Hm,dithering_pars_fragment:Vm,roughnessmap_fragment:Wm,roughnessmap_pars_fragment:qm,shadowmap_pars_fragment:Xm,shadowmap_pars_vertex:jm,shadowmap_vertex:Km,shadowmask_pars_fragment:Jm,skinbase_vertex:Ym,skinning_pars_vertex:Zm,skinning_vertex:$m,skinnormal_vertex:Qm,specularmap_fragment:eg,specularmap_pars_fragment:tg,tonemapping_fragment:ng,tonemapping_pars_fragment:ig,transmission_fragment:sg,transmission_pars_fragment:rg,uv_pars_fragment:ag,uv_pars_vertex:og,uv_vertex:cg,worldpos_vertex:lg,background_vert:hg,background_frag:ug,backgroundCube_vert:fg,backgroundCube_frag:dg,cube_vert:pg,cube_frag:mg,depth_vert:gg,depth_frag:bg,distance_vert:xg,distance_frag:vg,equirect_vert:_g,equirect_frag:Mg,linedashed_vert:yg,linedashed_frag:Sg,meshbasic_vert:Eg,meshbasic_frag:Tg,meshlambert_vert:wg,meshlambert_frag:Ag,meshmatcap_vert:Rg,meshmatcap_frag:Pg,meshnormal_vert:Cg,meshnormal_frag:Lg,meshphong_vert:Dg,meshphong_frag:Ng,meshphysical_vert:Ig,meshphysical_frag:Fg,meshtoon_vert:Ug,meshtoon_frag:Og,points_vert:kg,points_frag:zg,shadow_vert:Bg,shadow_frag:Gg,sprite_vert:Hg,sprite_frag:Vg},Be={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},si={basic:{uniforms:fn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:fn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:fn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:fn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:fn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new et(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:fn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:fn([Be.points,Be.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:fn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:fn([Be.common,Be.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:fn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:fn([Be.sprite,Be.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:fn([Be.common,Be.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:fn([Be.lights,Be.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};si.physical={uniforms:fn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};const ia={r:0,b:0,g:0},Wg=new Qe,qu=new st;qu.set(-1,0,0,0,1,0,0,0,1);function qg(s,e,t,n,i,r){const a=new et(0);let o=i===!0?0:1,c,l,u=null,h=0,f=null;function d(x){let v=x.isScene===!0?x.background:null;if(v&&v.isTexture){const _=x.backgroundBlurriness>0;v=e.get(v,_)}return v}function m(x){let v=!1;const _=d(x);_===null?g(a,o):_&&_.isColor&&(g(_,1),v=!0);const S=s.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function M(x,v){const _=d(v);_&&_.isCubeTexture?(l===void 0&&(l=new Yt(new ss(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:Ds(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,E,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Wg.makeRotationFromEuler(v.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(qu),l.material.toneMapped=ut.getTransfer(_.colorSpace)!==Mt,(u!==_||h!==_.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=_,h=_.version,f=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Yt(new Mn(2,2),new bn({name:"BackgroundMaterial",uniforms:Ds(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ut.getTransfer(_.colorSpace)!==Mt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||h!==_.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,h=_.version,f=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function g(x,v){x.getRGB(ia,ku(s)),t.buffers.color.setClear(ia.r,ia.g,ia.b,v,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),o=v,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,g(a,o)},render:m,addToRenderList:M,dispose:p}}function Xg(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,a=!1;function o(P,C,B,N,U){let k=!1;const O=h(P,N,B,C);r!==O&&(r=O,l(r.object)),k=d(P,N,B,U),k&&m(P,N,B,U),U!==null&&e.update(U,s.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,_(P,C,B,N),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return s.createVertexArray()}function l(P){return s.bindVertexArray(P)}function u(P){return s.deleteVertexArray(P)}function h(P,C,B,N){const U=N.wireframe===!0;let k=n[C.id];k===void 0&&(k={},n[C.id]=k);const O=P.isInstancedMesh===!0?P.id:0;let q=k[O];q===void 0&&(q={},k[O]=q);let I=q[B.id];I===void 0&&(I={},q[B.id]=I);let H=I[U];return H===void 0&&(H=f(c()),I[U]=H),H}function f(P){const C=[],B=[],N=[];for(let U=0;U<t;U++)C[U]=0,B[U]=0,N[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:B,attributeDivisors:N,object:P,attributes:{},index:null}}function d(P,C,B,N){const U=r.attributes,k=C.attributes;let O=0;const q=B.getAttributes();for(const I in q)if(q[I].location>=0){const G=U[I];let Z=k[I];if(Z===void 0&&(I==="instanceMatrix"&&P.instanceMatrix&&(Z=P.instanceMatrix),I==="instanceColor"&&P.instanceColor&&(Z=P.instanceColor)),G===void 0||G.attribute!==Z||Z&&G.data!==Z.data)return!0;O++}return r.attributesNum!==O||r.index!==N}function m(P,C,B,N){const U={},k=C.attributes;let O=0;const q=B.getAttributes();for(const I in q)if(q[I].location>=0){let G=k[I];G===void 0&&(I==="instanceMatrix"&&P.instanceMatrix&&(G=P.instanceMatrix),I==="instanceColor"&&P.instanceColor&&(G=P.instanceColor));const Z={};Z.attribute=G,G&&G.data&&(Z.data=G.data),U[I]=Z,O++}r.attributes=U,r.attributesNum=O,r.index=N}function M(){const P=r.newAttributes;for(let C=0,B=P.length;C<B;C++)P[C]=0}function g(P){p(P,0)}function p(P,C){const B=r.newAttributes,N=r.enabledAttributes,U=r.attributeDivisors;B[P]=1,N[P]===0&&(s.enableVertexAttribArray(P),N[P]=1),U[P]!==C&&(s.vertexAttribDivisor(P,C),U[P]=C)}function x(){const P=r.newAttributes,C=r.enabledAttributes;for(let B=0,N=C.length;B<N;B++)C[B]!==P[B]&&(s.disableVertexAttribArray(B),C[B]=0)}function v(P,C,B,N,U,k,O){O===!0?s.vertexAttribIPointer(P,C,B,U,k):s.vertexAttribPointer(P,C,B,N,U,k)}function _(P,C,B,N){M();const U=N.attributes,k=B.getAttributes(),O=C.defaultAttributeValues;for(const q in k){const I=k[q];if(I.location>=0){let H=U[q];if(H===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(H=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(H=P.instanceColor)),H!==void 0){const G=H.normalized,Z=H.itemSize,re=e.get(H);if(re===void 0)continue;const X=re.buffer,J=re.type,$=re.bytesPerElement,K=J===s.INT||J===s.UNSIGNED_INT||H.gpuType===Cc;if(H.isInterleavedBufferAttribute){const ne=H.data,he=ne.isInterleavedBuffer===!0?ne.stride:ne.itemSize,ve=H.offset;if(ne.isInstancedInterleavedBuffer||ne.isInstancedBufferAttribute){for(let le=0;le<I.locationSize;le++)p(I.location+le,ne.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let le=0;le<I.locationSize;le++)g(I.location+le);s.bindBuffer(s.ARRAY_BUFFER,X);for(let le=0;le<I.locationSize;le++)v(I.location+le,Z/I.locationSize,J,G,he*$,(ve+Z/I.locationSize*le)*$,K)}else{if(H.isInstancedBufferAttribute){for(let ne=0;ne<I.locationSize;ne++)p(I.location+ne,H.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ne=0;ne<I.locationSize;ne++)g(I.location+ne);s.bindBuffer(s.ARRAY_BUFFER,X);for(let ne=0;ne<I.locationSize;ne++)v(I.location+ne,Z/I.locationSize,J,G,Z*$,Z/I.locationSize*ne*$,K)}}else if(O!==void 0){const G=O[q];if(G!==void 0)switch(G.length){case 2:s.vertexAttrib2fv(I.location,G);break;case 3:s.vertexAttrib3fv(I.location,G);break;case 4:s.vertexAttrib4fv(I.location,G);break;default:s.vertexAttrib1fv(I.location,G)}}}}x()}function S(){R();for(const P in n){const C=n[P];for(const B in C){const N=C[B];for(const U in N){const k=N[U];for(const O in k)u(k[O].object),delete k[O];delete N[U]}}delete n[P]}}function E(P){if(n[P.id]===void 0)return;const C=n[P.id];for(const B in C){const N=C[B];for(const U in N){const k=N[U];for(const O in k)u(k[O].object),delete k[O];delete N[U]}}delete n[P.id]}function b(P){for(const C in n){const B=n[C];for(const N in B){const U=B[N];if(U[P.id]===void 0)continue;const k=U[P.id];for(const O in k)u(k[O].object),delete k[O];delete U[P.id]}}}function y(P){for(const C in n){const B=n[C],N=P.isInstancedMesh===!0?P.id:0,U=B[N];if(U!==void 0){for(const k in U){const O=U[k];for(const q in O)u(O[q].object),delete O[q];delete U[k]}delete B[N],Object.keys(B).length===0&&delete n[C]}}}function R(){w(),a=!0,r!==i&&(r=i,l(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfObject:y,releaseStatesOfProgram:b,initAttributes:M,enableAttribute:g,disableUnusedAttributes:x}}function jg(s,e,t){let n;function i(c){n=c}function r(c,l){s.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(s.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let f=0;for(let d=0;d<u;d++)f+=l[d];t.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Kg(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const b=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(b){return!(b!==Dn&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){const y=b===Nn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==gn&&b!==Ln&&!y&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(Je("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:M,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:_,maxSamples:S,samples:E}}function Jg(s){const e=this;let t=null,n=0,i=!1,r=!1;const a=new Ii,o=new st,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){const m=h.clippingPlanes,M=h.clipIntersection,g=h.clipShadows,p=s.get(h);if(!i||m===null||m.length===0||r&&!g)r?u(null):l();else{const x=r?0:n,v=x*4;let _=p.clippingState||null;c.value=_,_=u(m,f,v,d);for(let S=0;S!==v;++S)_[S]=t[S];p.clippingState=_,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,m){const M=h!==null?h.length:0;let g=null;if(M!==0){if(g=c.value,m!==!0||g===null){const p=d+M*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,_=d;v!==M;++v,_+=4)a.copy(h[v]).applyMatrix4(x,o),a.normal.toArray(g,_),g[_+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,g}}class el extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Tu(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ss(5,5,5),r=new bn({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:Es});r.uniforms.tEquirect.value=t;const a=new Yt(i,r),o=t.minFilter;return t.minFilter===oi&&(t.minFilter=zt),new gc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}}const ch=256,Yg=3,Zg=20,Xu=256,ju=16,$g=3,Qg=new V,e1=new et;class Aa{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new gc(1,10,null),this._boxMesh=new Yt(new ss(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){const{size:a=256,position:o=Qg}=r,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,m=c.autoClearStencil,M=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(e.background=c.getClearColor(e1));const g=new gc(n,i,u);return g.position.copy(o),g.update(c,e),c.autoClear=h,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=m,e.background=M,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ch,fu(e))}_fromTexture(e,t){e.mapping===Rs||e.mapping===ur?this._setSize(e.image.length===0?ch:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=lh(e,!1,!1),n=Math.log2(e)-Yg;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=lh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Rs||e.mapping===ur?(this._cubemapMaterial===null&&(this._cubemapMaterial=uh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=t1(),this._integrationMaterial=n1());const t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ju);for(let a=0;a<=n;a++){const o=Aa.lodToRoughness(a,n);if(a>n-$g)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const c=o>0?Math.log2(t)+.5*Math.log2(6/(Xu*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=i1());const n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}}function lh(s,e,t){return new el(s,{minFilter:oi,generateMipmaps:e,type:Nn,colorSpace:_n,depthBuffer:t})}function Rr(s,e,t){return new bn({name:s,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:xn,blending:Es,depthTest:!1,depthWrite:!1})}function t1(){return Rr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xu}u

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
	`)}function n1(){return Rr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ju}},`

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
	`)}function i1(){return Rr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zg}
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
	`)}function hh(){return Rr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function uh(){return Rr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function s1(s){let e=new WeakMap,t=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){const d=f.mapping;if(d===Oa||d===ka)if(e.has(f)){const m=e.get(f).texture;return o(m,f.mapping)}else{const m=f.image;if(m&&m.height>0){const M=new el(m.height);return M.fromEquirectangularTexture(s,f),e.set(f,M),f.addEventListener("dispose",l),o(M.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,m=d===Oa||d===ka,M=d===Rs||d===ur;if(m||M){let g=t.get(f);const p=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new Aa(s)),g=m?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{const x=f.image;return m&&x&&x.height>0||M&&x&&c(x)?(n===null&&(n=new Aa(s)),g=m?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function o(f,d){return d===Oa?f.mapping=Rs:d===ka&&(f.mapping=ur),f}function c(f){let d=0;const m=6;for(let M=0;M<m;M++)f[M]!==void 0&&d++;return d===m}function l(f){const d=f.target;d.removeEventListener("dispose",l);const m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(f){const d=f.target;d.removeEventListener("dispose",u);const m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function r1(s){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Ts("WebGLRenderer: "+n+" extension not supported."),i}}}function a1(s,e,t,n){const i={},r=new WeakMap,a=new FinalizationRegistry(m=>delete i[m]);function o(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(const g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete i[m.id],a.unregister(m);const M=r.get(m);M&&(e.remove(M),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,M){return i[M.id]!==void 0||(M.addEventListener("dispose",o),i[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function u(m){const M=m.attributes;for(const g in M)e.update(M[g],s.ARRAY_BUFFER)}function h(m){const M=m.index,g=m.attributes.position;let p=0;if(g===void 0)return;const x=M!==null?M.array.length:g.array.length/3-1,v=g.count>=65535?vu:xu,_=new v(Math.ceil(x/3)*6,1),S=_.array;if(M!==null){const b=M.array;p=M.version;for(let y=0,R=0;y<x;y+=3){const w=b[y+0],P=b[y+1],C=b[y+2];S[R++]=w,S[R++]=P,S[R++]=P,S[R++]=C,S[R++]=C,S[R++]=w}}else{p=g.version;for(let b=0,y=0;b<x;b+=3){const R=b+0,w=b+1,P=b+2;S[y++]=R,S[y++]=w,S[y++]=w,S[y++]=P,S[y++]=P,S[y++]=R}}_.version=p;const E=r.get(m);E&&e.remove(E),r.set(m,_)}function f(m){const M=r.get(m);if(M){const g=m.index;g!==null&&M.version<g.version&&h(m)}else h(m);return r.get(m)}function d(){for(const m in i){const M=i[m].deref();M!==void 0&&c(M)}}return{get:l,update:u,getWireframeAttribute:f,dispose:d}}function o1(s,e,t){let n;function i(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,f){s.drawElements(n,f,r,h*a),t.update(f,n,1)}function l(h,f,d){d!==0&&(s.drawElementsInstanced(n,f,r,h*a,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let M=0;for(let g=0;g<d;g++)M+=f[g];t.update(M,n,1)}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function c1(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:nt("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function l1(s,e,t){const n=new WeakMap,i=new wt;function r(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(o);if(f===void 0||f.count!==h){let R=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let v=0;d===!0&&(v=1),m===!0&&(v=2),M===!0&&(v=3);let _=o.attributes.position.count*v,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const E=new Float32Array(_*S*4*h),b=new pu(E,_,S,h);b.type=Ln,b.needsUpdate=!0;const y=v*4;for(let w=0;w<h;w++){const P=g[w],C=p[w],B=x[w],N=_*S*4*w;for(let U=0;U<P.count;U++){const k=U*y;d===!0&&(i.fromBufferAttribute(P,U),E[N+k+0]=i.x,E[N+k+1]=i.y,E[N+k+2]=i.z,E[N+k+3]=0),m===!0&&(i.fromBufferAttribute(C,U),E[N+k+4]=i.x,E[N+k+5]=i.y,E[N+k+6]=i.z,E[N+k+7]=0),M===!0&&(i.fromBufferAttribute(B,U),E[N+k+8]=i.x,E[N+k+9]=i.y,E[N+k+10]=i.z,E[N+k+11]=B.itemSize===4?i.w:1)}}f={count:h,texture:b,size:new De(_,S)},n.set(o,f),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let d=0;for(let M=0;M<l.length;M++)d+=l[M];const m=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function h1(s,e,t,n,i){let r=new WeakMap;function a(l){const u=i.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const u1={[qh]:"LINEAR_TONE_MAPPING",[Xh]:"REINHARD_TONE_MAPPING",[jh]:"CINEON_TONE_MAPPING",[Kh]:"ACES_FILMIC_TONE_MAPPING",[Yh]:"AGX_TONE_MAPPING",[Zh]:"NEUTRAL_TONE_MAPPING",[Jh]:"CUSTOM_TONE_MAPPING"};function f1(s,e,t,n,i,r){const a=new vn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const u=new At;u.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new pt([0,2,0,0,2,0],2));const h=new Rp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Yt(u,h),d=new Sr(-1,1,1,-1,0,1);let m=null,M=null,g=!1,p,x=null,v=[],_=!1;this.setSize=function(S,E){a.setSize(S,E),o!==null&&o.setSize(S,E),c!==null&&c.setSize(S,E);for(let b=0;b<v.length;b++){const y=v[b];y.setSize&&y.setSize(S,E)}},this.setEffects=function(S){v=S,_=v.length>0&&v[0].isRenderPass===!0;const E=a.width,b=a.height;v.length>0&&o===null&&(o=new vn(E,b,{type:Nn,depthBuffer:!1,stencilBuffer:!1}),c=new vn(E,b,{type:Nn,depthBuffer:!1,stencilBuffer:!1}));const y=i===!0&&v.some(R=>R.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&l===null&&(l=new Ti(E,b),r===!0&&(l.format=ki,l.type=Ps)),a.dispose(),a.depthTexture=y?l:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let R=0;R<v.length;R++){const w=v[R];w.setSize&&w.setSize(E,b),y&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(l)}},this.begin=function(S,E){if(g||S.toneMapping===Si&&v.length===0)return!1;if(x=E,E!==null){const b=E.width,y=E.height;(a.width!==b||a.height!==y)&&this.setSize(b,y)}return _===!1&&S.setRenderTarget(a),p=S.toneMapping,S.toneMapping=Si,!0},this.hasRenderPass=function(){return _},this.end=function(S,E){S.toneMapping=p,g=!0;let b=a,y=o;for(let R=0;R<v.length;R++){const w=v[R];w.enabled!==!1&&(w.render(S,y,b,E),w.needsSwap!==!1&&(b=y,y=y===o?c:o))}if(m!==S.outputColorSpace||M!==S.toneMapping){m=S.outputColorSpace,M=S.toneMapping,h.defines={},ut.getTransfer(m)===Mt&&(h.defines.SRGB_TRANSFER="");const R=u1[M];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=b.texture,S.setRenderTarget(x),S.render(f,d),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}const Ku=new Ht,Ju=new Ti(1,1),Yu=new wu(1),Zu=new pu,$u=new mu,Qu=new Tu,fh=[],dh=[],ph=new Float32Array(16),mh=new Float32Array(9),gh=new Float32Array(4);function Os(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=fh[i];if(r===void 0&&(r=new Float32Array(i),fh[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Wt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function qt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Fa(s,e){let t=dh[e];t===void 0&&(t=new Int32Array(e),dh[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function d1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function p1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;s.uniform2fv(this.addr,e),qt(t,e)}}function m1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;s.uniform3fv(this.addr,e),qt(t,e)}}function g1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;s.uniform4fv(this.addr,e),qt(t,e)}}function b1(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Wt(t,n))return;gh.set(n),s.uniformMatrix2fv(this.addr,!1,gh),qt(t,n)}}function x1(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Wt(t,n))return;mh.set(n),s.uniformMatrix3fv(this.addr,!1,mh),qt(t,n)}}function v1(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Wt(t,n))return;ph.set(n),s.uniformMatrix4fv(this.addr,!1,ph),qt(t,n)}}function _1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function M1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;s.uniform2iv(this.addr,e),qt(t,e)}}function y1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;s.uniform3iv(this.addr,e),qt(t,e)}}function S1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;s.uniform4iv(this.addr,e),qt(t,e)}}function E1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function T1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;s.uniform2uiv(this.addr,e),qt(t,e)}}function w1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;s.uniform3uiv(this.addr,e),qt(t,e)}}function A1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;s.uniform4uiv(this.addr,e),qt(t,e)}}function Ua(s){return s.version===0&&(s.compareFunction=lu,s.needsUpdate=!0),s}function R1(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Ua(Ju):r=Ku,t.setTexture2D(e||r,i)}function P1(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||$u,i)}function C1(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Ua(Yu):r=Qu,t.setTextureCube(e||r,i)}function L1(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Zu,i)}function D1(s){switch(s){case 5126:return d1;case 35664:return p1;case 35665:return m1;case 35666:return g1;case 35674:return b1;case 35675:return x1;case 35676:return v1;case 5124:case 35670:return _1;case 35667:case 35671:return M1;case 35668:case 35672:return y1;case 35669:case 35673:return S1;case 5125:return E1;case 36294:return T1;case 36295:return w1;case 36296:return A1;case 35678:case 36198:case 36298:case 36306:case 35682:return R1;case 35679:case 36299:case 36307:return P1;case 35680:case 36300:case 36308:case 36293:return C1;case 36289:case 36303:case 36311:case 36292:return L1}}function N1(s,e){s.uniform1fv(this.addr,e)}function I1(s,e){const t=Os(e,this.size,2);s.uniform2fv(this.addr,t)}function F1(s,e){const t=Os(e,this.size,3);s.uniform3fv(this.addr,t)}function U1(s,e){const t=Os(e,this.size,4);s.uniform4fv(this.addr,t)}function O1(s,e){const t=Os(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function k1(s,e){const t=Os(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function z1(s,e){const t=Os(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function B1(s,e){s.uniform1iv(this.addr,e)}function G1(s,e){s.uniform2iv(this.addr,e)}function H1(s,e){s.uniform3iv(this.addr,e)}function V1(s,e){s.uniform4iv(this.addr,e)}function W1(s,e){s.uniform1uiv(this.addr,e)}function q1(s,e){s.uniform2uiv(this.addr,e)}function X1(s,e){s.uniform3uiv(this.addr,e)}function j1(s,e){s.uniform4uiv(this.addr,e)}function K1(s,e,t){const n=this.cache,i=e.length,r=Fa(t,i);Wt(n,r)||(s.uniform1iv(this.addr,r),qt(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Ua(Ju):a=Ku;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function J1(s,e,t){const n=this.cache,i=e.length,r=Fa(t,i);Wt(n,r)||(s.uniform1iv(this.addr,r),qt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||$u,r[a])}function Y1(s,e,t){const n=this.cache,i=e.length,r=Fa(t,i);Wt(n,r)||(s.uniform1iv(this.addr,r),qt(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Ua(Yu):a=Qu;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function Z1(s,e,t){const n=this.cache,i=e.length,r=Fa(t,i);Wt(n,r)||(s.uniform1iv(this.addr,r),qt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Zu,r[a])}function $1(s){switch(s){case 5126:return N1;case 35664:return I1;case 35665:return F1;case 35666:return U1;case 35674:return O1;case 35675:return k1;case 35676:return z1;case 5124:case 35670:return B1;case 35667:case 35671:return G1;case 35668:case 35672:return H1;case 35669:case 35673:return V1;case 5125:return W1;case 36294:return q1;case 36295:return X1;case 36296:return j1;case 35678:case 36198:case 36298:case 36306:case 35682:return K1;case 35679:case 36299:case 36307:return J1;case 35680:case 36300:case 36308:case 36293:return Y1;case 36289:case 36303:case 36311:case 36292:return Z1}}class Q1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=D1(t.type)}}class eb{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$1(t.type)}}class tb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(e,t[o.id],n)}}}const go=/(\w+)(\])?(\[|\.)?/g;function bh(s,e){s.seq.push(e),s.map[e.id]=e}function nb(s,e,t){const n=s.name,i=n.length;for(go.lastIndex=0;;){const r=go.exec(n),a=go.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){bh(t,l===void 0?new Q1(o,s,e):new eb(o,s,e));break}else{let h=t.map[o];h===void 0&&(h=new tb(o),bh(t,h)),t=h}}}class fa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);nb(o,c,this)}const i=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function xh(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const ib=37297;let sb=0;function rb(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const vh=new st;function ab(s){ut._getMatrix(vh,ut.workingColorSpace,s);const e=`mat3( ${vh.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(s)){case _a:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function _h(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+rb(s.getShaderSource(e),o)}else return r}function ob(s,e){const t=ab(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const cb={[qh]:"Linear",[Xh]:"Reinhard",[jh]:"Cineon",[Kh]:"ACESFilmic",[Yh]:"AgX",[Zh]:"Neutral",[Jh]:"Custom"};function lb(s,e){const t=cb[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const sa=new V;function hb(){ut.getLuminanceCoefficients(sa);const s=sa.x.toFixed(4),e=sa.y.toFixed(4),t=sa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ub(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tr).join(`
`)}function fb(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function db(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function tr(s){return s!==""}function Mh(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function yh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const pb=/^[ \t]*#include +<([\w\d./]+)>/gm;function bc(s){return s.replace(pb,mb)}function mb(s,e){const t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return bc(t)}const gb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sh(s){return s.replace(gb,bb)}function bb(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Eh(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const xb={[ir]:"SHADOWMAP_TYPE_PCF",[Zs]:"SHADOWMAP_TYPE_VSM"};function vb(s){return xb[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const _b={[ur]:"ENVMAP_MODE_REFRACTION"};function Mb(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":_b[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const yb={[Wh]:"ENVMAP_BLENDING_MULTIPLY",[zf]:"ENVMAP_BLENDING_MIX",[Bf]:"ENVMAP_BLENDING_ADD"};function Sb(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":yb[s.combine]||"ENVMAP_BLENDING_NONE"}function Eb(s,e,t,n){const i=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=vb(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Mb(t),h=Sb(t),f=ub(t),d=fb(r),m=i.createProgram();let M,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(tr).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(tr).join(`
`),g.length>0&&(g+=`
`)):(M=[Eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tr).join(`
`),g=[Eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Si?"#define TONE_MAPPING":"",t.toneMapping!==Si?ot.tonemapping_pars_fragment:"",t.toneMapping!==Si?lb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,ob("linearToOutputTexel",t.outputColorSpace),hb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(tr).join(`
`)),a=bc(a),a=Mh(a,t),a=yh(a,t),o=bc(o),o=Mh(o,t),o=yh(o,t),a=Sh(a),o=Sh(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",t.glslVersion===pl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const x=p+M+a,v=p+g+o,_=xh(i,i.VERTEX_SHADER,x),S=xh(i,i.FRAGMENT_SHADER,v);i.attachShader(m,_),i.attachShader(m,S),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function E(w){if(s.debug.checkShaderErrors){const P=i.getProgramInfoLog(m)||"",C=i.getShaderInfoLog(_)||"",B=i.getShaderInfoLog(S)||"",N=P.trim(),U=C.trim(),k=B.trim();let O=!0,q=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,_,S);else{const I=_h(i,_,"vertex"),H=_h(i,S,"fragment");nt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+N+`
`+I+`
`+H)}else N!==""?Je("WebGLProgram: Program Info Log:",N):(U===""||k==="")&&(q=!1);q&&(w.diagnostics={runnable:O,programLog:N,vertexShader:{log:U,prefix:M},fragmentShader:{log:k,prefix:g}})}i.deleteShader(_),i.deleteShader(S),b=new fa(i,m),y=db(i,m)}let b;this.getUniforms=function(){return b===void 0&&E(this),b};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(m,ib)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=sb++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=S,this}let Tb=0;class wb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Ab(e),t.set(e,n)),n}}class Ab{constructor(e){this.id=Tb++,this.code=e,this.usedTimes=0}}function Rb(s){return s===ts||s===xa||s===va}function Pb(s,e,t,n,i,r){const a=new gu,o=new wb,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,y,R,w,P,C){const B=w.fog,N=P.geometry,U=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?w.environment:null,k=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,O=e.get(b.envMap||U,k),q=f[b.type];let I=n.precision;b.precision!==null&&(I=n.getMaxPrecision(b.precision),I!==b.precision&&Je("WebGLProgram.getParameters:",b.precision,"not supported, using",I,"instead."));const H=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,G=H!==void 0?H.length:0;let Z=0;N.morphAttributes.position!==void 0&&(Z=1),N.morphAttributes.normal!==void 0&&(Z=2),N.morphAttributes.color!==void 0&&(Z=3);let re,X,J,$;if(q){const Se=si[q];re=Se.vertexShader,X=Se.fragmentShader}else{re=b.vertexShader,X=b.fragmentShader;const Se=o.getVertexShaderStage(b),rt=o.getFragmentShaderStage(b);o.update(b,Se,rt),J=Se.id,$=rt.id}const K=s.getRenderTarget(),ne=s.state.buffers.depth.getReversed(),he=P.isInstancedMesh===!0,ve=P.isBatchedMesh===!0,le=!!b.map,ye=!!b.matcap,Ye=!!O,ce=Ye&&O.isPMREMTexture===!0,_e=!!b.aoMap,Ee=!!b.lightMap,ke=!!b.bumpMap&&b.wireframe===!1,Re=!!b.normalMap,$e=!!b.displacementMap,F=!!b.emissiveMap,j=!!b.metalnessMap,se=!!b.roughnessMap,oe=b.anisotropy>0,D=b.clearcoat>0,Oe=b.diffuseRoughness>0,Ae=b.dispersion>0,je=b.retroreflectivity>0,xe=b.iridescence>0,at=b.sheen>0,ze=b.transmission>0,He=oe&&!!b.anisotropyMap,L=D&&!!b.clearcoatMap,T=D&&!!b.clearcoatNormalMap,Q=D&&!!b.clearcoatRoughnessMap,Me=Oe&&!!b.diffuseRoughnessMap,pe=xe&&!!b.iridescenceMap,Te=xe&&!!b.iridescenceThicknessMap,Pe=at&&!!b.sheenColorMap,fe=at&&!!b.sheenRoughnessMap,de=!!b.specularMap,Ce=!!b.specularColorMap,z=!!b.specularIntensityMap,me=ze&&!!b.transmissionMap,ue=ze&&!!b.thicknessMap,Le=!!b.gradientMap,Y=!!b.alphaMap,ie=b.alphaTest>0,we=!!b.alphaHash,Ne=!!b.extensions;let ge=Si;b.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ge=s.toneMapping);const Ue=ce?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Ve={shaderID:q,shaderType:b.type,shaderName:b.name,vertexShader:re,fragmentShader:X,defines:b.defines,customVertexShaderID:J,customFragmentShaderID:$,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:I,batching:ve,batchingColor:ve&&P._colorsTexture!==null,instancing:he,instancingColor:he&&P.instanceColor!==null,instancingMorph:he&&P.morphTexture!==null,outputColorSpace:K===null?s.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:le,matcap:ye,envMap:Ye,envMapMode:Ye&&O.mapping,envMapPMREM:ce,envMapMaxLod:ce?Ue.length-1:null,envMapSize:ce?Ue[0].width:null,aoMap:_e,lightMap:Ee,bumpMap:ke,normalMap:Re,displacementMap:$e,emissiveMap:F,normalMapObjectSpace:Re&&b.normalMapType===qf,normalMapTangentSpace:Re&&b.normalMapType===lc,packedNormalMap:Re&&b.normalMapType===lc&&Rb(b.normalMap.format),metalnessMap:j,roughnessMap:se,anisotropy:oe,anisotropyMap:He,clearcoat:D,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:Q,diffuseRoughness:Oe,diffuseRoughnessMap:Me,dispersion:Ae,retroreflection:je,iridescence:xe,iridescenceMap:pe,iridescenceThicknessMap:Te,sheen:at,sheenColorMap:Pe,sheenRoughnessMap:fe,specularMap:de,specularColorMap:Ce,specularIntensityMap:z,transmission:ze,transmissionMap:me,thicknessMap:ue,gradientMap:Le,opaque:b.transparent===!1&&b.blending===sr&&b.alphaToCoverage===!1,alphaMap:Y,alphaTest:ie,alphaHash:we,combine:b.combine,mapUv:le&&d(b.map.channel),aoMapUv:_e&&d(b.aoMap.channel),lightMapUv:Ee&&d(b.lightMap.channel),bumpMapUv:ke&&d(b.bumpMap.channel),normalMapUv:Re&&d(b.normalMap.channel),displacementMapUv:$e&&d(b.displacementMap.channel),emissiveMapUv:F&&d(b.emissiveMap.channel),metalnessMapUv:j&&d(b.metalnessMap.channel),roughnessMapUv:se&&d(b.roughnessMap.channel),anisotropyMapUv:He&&d(b.anisotropyMap.channel),clearcoatMapUv:L&&d(b.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&d(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Me&&d(b.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&d(b.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&d(b.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&d(b.sheenColorMap.channel),sheenRoughnessMapUv:fe&&d(b.sheenRoughnessMap.channel),specularMapUv:de&&d(b.specularMap.channel),specularColorMapUv:Ce&&d(b.specularColorMap.channel),specularIntensityMapUv:z&&d(b.specularIntensityMap.channel),transmissionMapUv:me&&d(b.transmissionMap.channel),thicknessMapUv:ue&&d(b.thicknessMap.channel),alphaMapUv:Y&&d(b.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Re||oe),vertexNormals:!!N.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!N.attributes.uv&&(le||Y),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||N.attributes.normal===void 0&&Re===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ne,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:Z,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:C.filter(Se=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:ge,decodeVideoTexture:le&&b.map.isVideoTexture===!0&&ut.getTransfer(b.map.colorSpace)===Mt,decodeVideoTextureEmissive:F&&b.emissiveMap.isVideoTexture===!0&&ut.getTransfer(b.emissiveMap.colorSpace)===Mt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Qt,flipSided:b.side===xn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ne&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&b.extensions.multiDraw===!0||ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ve.vertexUv1s=c.has(1),Ve.vertexUv2s=c.has(2),Ve.vertexUv3s=c.has(3),c.clear(),Ve}function M(b){const y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(const R in b.defines)y.push(R),y.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(g(y,b),p(y,b),y.push(s.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function g(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapPMREM),b.push(y.envMapMaxLod),b.push(y.envMapSize),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.diffuseRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.numSunLights),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numSunLightShadows),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.numLightProbeGrids),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function p(b,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function x(b){const y=f[b.type];let R;if(y){const w=si[y];R=Tp.clone(w.uniforms)}else R=b.uniforms;return R}function v(b,y){let R=u.get(y);return R!==void 0?++R.usedTimes:(R=new Eb(s,y,b,i),l.push(R),u.set(y,R)),R}function _(b){if(--b.usedTimes===0){const y=l.indexOf(b);l[y]=l[l.length-1],l.pop(),u.delete(b.cacheKey),b.destroy()}}function S(b){o.remove(b)}function E(){o.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:x,acquireProgram:v,releaseProgram:_,releaseShaderCache:S,programs:l,dispose:E}}function Cb(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Lb(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Th(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function wh(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,m,M,g,p){let x=s[e];return x===void 0?(x={id:f.id,object:f,geometry:d,material:m,materialVariant:a(f),groupOrder:M,renderOrder:f.renderOrder,z:g,group:p},s[e]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=m,x.materialVariant=a(f),x.groupOrder=M,x.renderOrder=f.renderOrder,x.z=g,x.group=p),e++,x}function c(f,d,m,M,g,p,x){x.reversedDepth===!0&&(g=-g);const v=o(f,d,m,M,g,p);m.transmission>0?n.push(v):m.transparent===!0?i.push(v):t.push(v)}function l(f,d,m,M,g,p){const x=o(f,d,m,M,g,p);m.transmission>0?n.unshift(x):m.transparent===!0?i.unshift(x):t.unshift(x)}function u(f,d){t.length>1&&t.sort(f||Lb),n.length>1&&n.sort(d||Th),i.length>1&&i.sort(d||Th)}function h(){for(let f=e,d=s.length;f<d;f++){const m=s[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:c,unshift:l,finish:h,sort:u}}function Db(){let s=new WeakMap;function e(n,i){const r=s.get(n);let a;return r===void 0?(a=new wh,s.set(n,[a])):i>=r.length?(a=new wh,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Nb(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new et};break;case"SpotLight":t={position:new V,direction:new V,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new V,halfWidth:new V,halfHeight:new V};break}return s[e.id]=t,t}}}function Ib(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Fb=0;function Ub(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Ob(s){const e=new Nb,t=Ib(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new V);const i=new V,r=new Qe,a=new Qe;function o(l){let u=0,h=0,f=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let d=0,m=0,M=0,g=0,p=0,x=0,v=0,_=0,S=0,E=0,b=0,y=0,R=0,w=0;l.sort(Ub);for(let C=0,B=l.length;C<B;C++){const N=l[C],U=N.color,k=N.intensity,O=N.distance;let q=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===ts?q=N.shadow.map.texture:q=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=U.r*k,h+=U.g*k,f+=U.b*k;else if(N.isLightProbe){for(let I=0;I<9;I++)n.probe[I].addScaledVector(N.sh.coefficients[I],k);w++}else if(N.isSunLight){const I=e.get(N);if(I.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const H=N.shadow,G=t.get(N);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[m]=G,n.sunShadowMap[m]=q;const Z=H.getViewportCount();for(let re=0;re<Z;re++)n.sunShadowMatrix[M+re]=H.getMatrix(re),n.sunShadowCascade[M+re]=H._cascadeData[re];M+=Z,m++}n.sun[d]=I,d++}else if(N.isDirectionalLight){const I=e.get(N);if(I.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const H=N.shadow,G=t.get(N);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,n.directionalShadow[g]=G,n.directionalShadowMap[g]=q,n.directionalShadowMatrix[g]=N.shadow.matrix,S++}n.directional[g]=I,g++}else if(N.isSpotLight){const I=e.get(N);I.position.setFromMatrixPosition(N.matrixWorld),I.color.copy(U).multiplyScalar(k),I.distance=O,I.coneCos=Math.cos(N.angle),I.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),I.decay=N.decay,n.spot[x]=I;const H=N.shadow;if(N.map&&(n.spotLightMap[y]=N.map,y++,H.updateMatrices(N),N.castShadow&&R++),n.spotLightMatrix[x]=H.matrix,N.castShadow){const G=t.get(N);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=q,b++}x++}else if(N.isRectAreaLight){const I=e.get(N);I.color.copy(U).multiplyScalar(k),I.halfWidth.set(N.width*.5,0,0),I.halfHeight.set(0,N.height*.5,0),n.rectArea[v]=I,v++}else if(N.isPointLight){const I=e.get(N);if(I.color.copy(N.color).multiplyScalar(N.intensity),I.distance=N.distance,I.decay=N.decay,N.castShadow){const H=N.shadow,G=t.get(N);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,G.shadowCameraNear=H.camera.near,G.shadowCameraFar=H.camera.far,n.pointShadow[p]=G,n.pointShadowMap[p]=q,n.pointShadowMatrix[p]=N.shadow.matrix,E++}n.point[p]=I,p++}else if(N.isHemisphereLight){const I=e.get(N);I.skyColor.copy(N.color).multiplyScalar(k),I.groundColor.copy(N.groundColor).multiplyScalar(k),n.hemi[_]=I,_++}}v>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const P=n.hash;(P.sunLength!==d||P.directionalLength!==g||P.pointLength!==p||P.spotLength!==x||P.rectAreaLength!==v||P.hemiLength!==_||P.numSunShadows!==m||P.numDirectionalShadows!==S||P.numPointShadows!==E||P.numSpotShadows!==b||P.numSpotMaps!==y||P.numLightProbes!==w)&&(n.sun.length=d,n.directional.length=g,n.spot.length=x,n.rectArea.length=v,n.point.length=p,n.hemi.length=_,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+y-R,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=w,P.sunLength=d,P.directionalLength=g,P.pointLength=p,P.spotLength=x,P.rectAreaLength=v,P.hemiLength=_,P.numSunShadows=m,P.numDirectionalShadows=S,P.numPointShadows=E,P.numSpotShadows=b,P.numSpotMaps=y,P.numLightProbes=w,n.version=Fb++)}function c(l,u){let h=0,f=0,d=0,m=0,M=0,g=0;const p=u.matrixWorldInverse;for(let x=0,v=l.length;x<v;x++){const _=l[x];if(_.isSunLight){const S=n.sun[h];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(p),h++}else if(_.isDirectionalLight){const S=n.directional[f];S.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(p),f++}else if(_.isSpotLight){const S=n.spot[m];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(p),m++}else if(_.isRectAreaLight){const S=n.rectArea[M];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(p),a.identity(),r.copy(_.matrixWorld),r.premultiply(p),a.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),M++}else if(_.isPointLight){const S=n.point[d];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(p),d++}else if(_.isHemisphereLight){const S=n.hemi[g];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(p),g++}}}return{setup:o,setupView:c,state:n}}function Ah(s){const e=new Ob(s),t=[],n=[],i=[];function r(h){u.camera=h,t.length=0,n.length=0,i.length=0}function a(h){h.isLightProbeGrid?i.push(h):t.push(h)}function o(h){n.push(h)}function c(){e.setup(t),i.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function l(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function kb(s){let e=new WeakMap;function t(i,r=0){const a=e.get(i);let o;return a===void 0?(o=new Ah(s),e.set(i,[o])):r>=a.length?(o=new Ah(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const zb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bb=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Gb=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Hb=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Rh=new Qe,Xs=new V,bo=new V;function Vb(s,e,t){let n=new br;const i=new De,r=new De,a=new wt,o=new Pp,c=new Cp,l={},u=t.maxTextureSize,h={[Gi]:xn,[xn]:Gi,[Qt]:Qt},f=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:zb,fragmentShader:Bb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new At;m.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Yt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ir;let p=this.type;this.render=function(E,b,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===_f&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ir);const R=s.getRenderTarget(),w=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),C=s.state;C.setBlending(Es),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const B=p!==this.type;B&&b.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(U=>U.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,U=E.length;N<U;N++){const k=E[N],O=k.shadow;if(O===void 0){Je("WebGLShadowMap:",k,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);const q=O.getFrameExtents();i.multiply(q),r.copy(O.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/q.x),i.x=r.x*q.x,O.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/q.y),i.y=r.y*q.y,O.mapSize.y=r.y));const I=s.state.buffers.depth.getReversed();if(O.camera._reversedDepth=I,O.map===null||B===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Zs){if(k.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new vn(i.x,i.y,{format:ts,type:Nn,minFilter:zt,magFilter:zt,generateMipmaps:!1}),O.map.texture.name=k.name+".shadowMap",O.map.depthTexture=new Ti(i.x,i.y,Ln),O.map.depthTexture.name=k.name+".shadowMapDepth",O.map.depthTexture.format=Hi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Gt,O.map.depthTexture.magFilter=Gt}else k.isPointLight?(O.map=new el(i.x),O.map.depthTexture=new wu(i.x,jn)):(O.map=new vn(i.x,i.y),O.map.depthTexture=new Ti(i.x,i.y,jn)),O.map.depthTexture.name=k.name+".shadowMap",O.map.depthTexture.format=Hi,this.type===ir?(O.map.depthTexture.compareFunction=I?cu:ou,O.map.depthTexture.minFilter=zt,O.map.depthTexture.magFilter=zt):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Gt,O.map.depthTexture.magFilter=Gt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==i.x||O.map.height!==i.y)&&O.map.setSize(i.x,i.y);const H=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();k.isPointLight!==!0&&O.updateMatrices(k,y);const G=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:y.layers;for(let Z=0;Z<H;Z++){const re=O.getCamera(Z);if(k.isPointLight){const X=O.camera,J=O.matrix,$=k.distance||X.far;$!==X.far&&(X.far=$,X.updateProjectionMatrix()),Xs.setFromMatrixPosition(k.matrixWorld),X.position.copy(Xs),bo.copy(X.position),bo.add(Gb[Z]),X.up.copy(Hb[Z]),X.lookAt(bo),X.updateMatrixWorld(),J.makeTranslation(-Xs.x,-Xs.y,-Xs.z),Rh.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Rh,X.coordinateSystem,X.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)s.setRenderTarget(O.map,Z),s.clear();else{Z===0&&(s.setRenderTarget(O.map),s.clear());const X=O.getViewport(Z);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),C.viewport(a)}n=O.getFrustum(Z),_(b,y,re,k,G,this.type)}O.isPointLightShadow!==!0&&this.type===Zs&&x(O,y),O.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(R,w,P)};function x(E,b){const y=e.update(M);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new vn(i.x,i.y,{format:ts,type:Nn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(b,null,y,f,M,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(b,null,y,d,M,null)}function v(E,b,y,R){let w=null;const P=y.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)w=P;else if(w=y.isPointLight===!0?c:o,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){const C=w.uuid,B=b.uuid;let N=l[C];N===void 0&&(N={},l[C]=N);let U=N[B];U===void 0&&(U=w.clone(),N[B]=U,b.addEventListener("dispose",S)),w=U}if(w.visible=b.visible,w.wireframe=b.wireframe,R===Zs?w.side=b.shadowSide!==null?b.shadowSide:b.side:w.side=b.shadowSide!==null?b.shadowSide:h[b.side],w.alphaMap=b.alphaMap,w.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,w.map=b.map,w.clipShadows=b.clipShadows,w.clippingPlanes=b.clippingPlanes,w.clipIntersection=b.clipIntersection,w.displacementMap=b.displacementMap,w.displacementScale=b.displacementScale,w.displacementBias=b.displacementBias,w.wireframeLinewidth=b.wireframeLinewidth,w.linewidth=b.linewidth,y.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const C=s.properties.get(w);C.light=y}return w}function _(E,b,y,R,w,P){if(E.visible===!1)return;if(E.layers.test(w)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&P===Zs)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,E.matrixWorld);const N=e.update(E),U=E.material;if(Array.isArray(U)){const k=N.groups;for(let O=0,q=k.length;O<q;O++){const I=k[O],H=U[I.materialIndex];if(H&&H.visible){const G=v(E,H,R,P);E.onBeforeShadow(s,E,b,y,N,G,I),s.renderBufferDirect(y,null,N,G,E,I),E.onAfterShadow(s,E,b,y,N,G,I)}}}else if(U.visible){const k=v(E,U,R,P);E.onBeforeShadow(s,E,b,y,N,k,null),s.renderBufferDirect(y,null,N,k,E,null),E.onAfterShadow(s,E,b,y,N,k,null)}}const B=E.children;for(let N=0,U=B.length;N<U;N++)_(B[N],b,y,R,w,P)}function S(E){E.target.removeEventListener("dispose",S);for(const y in l){const R=l[y],w=E.target.uuid;w in R&&(R[w].dispose(),delete R[w])}}}function Wb(s,e){function t(){let z=!1;const me=new wt;let ue=null;const Le=new wt(0,0,0,0);return{setMask:function(Y){ue!==Y&&!z&&(s.colorMask(Y,Y,Y,Y),ue=Y)},setLocked:function(Y){z=Y},setClear:function(Y,ie,we,Ne,ge){ge===!0&&(Y*=Ne,ie*=Ne,we*=Ne),me.set(Y,ie,we,Ne),Le.equals(me)===!1&&(s.clearColor(Y,ie,we,Ne),Le.copy(me))},reset:function(){z=!1,ue=null,Le.set(-1,0,0,0)}}}function n(){let z=!1,me=!1,ue=null,Le=null,Y=null;return{setReversed:function(ie){if(me!==ie){const we=e.get("EXT_clip_control");ie?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),me=ie;const Ne=Y;Y=null,this.setClear(Ne)}},getReversed:function(){return me},setTest:function(ie){ie?ne(s.DEPTH_TEST):he(s.DEPTH_TEST)},setMask:function(ie){ue!==ie&&!z&&(s.depthMask(ie),ue=ie)},setFunc:function(ie){if(me&&(ie=id[ie]),Le!==ie){switch(ie){case To:s.depthFunc(s.NEVER);break;case wo:s.depthFunc(s.ALWAYS);break;case Ao:s.depthFunc(s.LESS);break;case hr:s.depthFunc(s.LEQUAL);break;case Ro:s.depthFunc(s.EQUAL);break;case Po:s.depthFunc(s.GEQUAL);break;case Co:s.depthFunc(s.GREATER);break;case Lo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Le=ie}},setLocked:function(ie){z=ie},setClear:function(ie){Y!==ie&&(Y=ie,me&&(ie=1-ie),s.clearDepth(ie))},reset:function(){z=!1,ue=null,Le=null,Y=null,me=!1}}}function i(){let z=!1,me=null,ue=null,Le=null,Y=null,ie=null,we=null,Ne=null,ge=null;return{setTest:function(Ue){z||(Ue?ne(s.STENCIL_TEST):he(s.STENCIL_TEST))},setMask:function(Ue){me!==Ue&&!z&&(s.stencilMask(Ue),me=Ue)},setFunc:function(Ue,Ve,Se){(ue!==Ue||Le!==Ve||Y!==Se)&&(s.stencilFunc(Ue,Ve,Se),ue=Ue,Le=Ve,Y=Se)},setOp:function(Ue,Ve,Se){(ie!==Ue||we!==Ve||Ne!==Se)&&(s.stencilOp(Ue,Ve,Se),ie=Ue,we=Ve,Ne=Se)},setLocked:function(Ue){z=Ue},setClear:function(Ue){ge!==Ue&&(s.clearStencil(Ue),ge=Ue)},reset:function(){z=!1,me=null,ue=null,Le=null,Y=null,ie=null,we=null,Ne=null,ge=null}}}const r=new t,a=new n,o=new i;let c={};const l=new WeakMap;let u={},h={},f={},d=new WeakMap,m=[],M=null,g=!1,p=null,x=null,v=null,_=null,S=null,E=null,b=null,y=new et(0,0,0),R=0,w=!1,P=null,C=null,B=null,N=null,U=null;const k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,q=0;const I=s.getParameter(s.VERSION);I.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(I)[1]),O=q>=1):I.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),O=q>=2);let H=null,G={};const Z=s.getParameter(s.SCISSOR_BOX),re=s.getParameter(s.VIEWPORT),X=new wt().fromArray(Z),J=new wt().fromArray(re);function $(z,me,ue,Le){const Y=new Uint8Array(4),ie=s.createTexture();s.bindTexture(z,ie),s.texParameteri(z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let we=0;we<ue;we++)z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?s.texImage3D(me,0,s.RGBA,1,1,Le,0,s.RGBA,s.UNSIGNED_BYTE,Y):s.texImage2D(me+we,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Y);return ie}const K={};K[s.TEXTURE_2D]=$(s.TEXTURE_2D,s.TEXTURE_2D,1),K[s.TEXTURE_CUBE_MAP]=$(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[s.TEXTURE_2D_ARRAY]=$(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),K[s.TEXTURE_3D]=$(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ne(s.DEPTH_TEST),a.setFunc(hr),ke(!1),Re(al),ne(s.CULL_FACE),_e(Es);function ne(z){u[z]!==!0&&(s.enable(z),u[z]=!0)}function he(z){u[z]!==!1&&(s.disable(z),u[z]=!1)}function ve(z,me){return f[z]!==me?(s.bindFramebuffer(z,me),f[z]=me,z===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=me),z===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=me),!0):!1}function le(z,me){let ue=m,Le=!1;if(z){ue=d.get(me),ue===void 0&&(ue=[],d.set(me,ue));const Y=z.textures;if(ue.length!==Y.length||ue[0]!==s.COLOR_ATTACHMENT0){for(let ie=0,we=Y.length;ie<we;ie++)ue[ie]=s.COLOR_ATTACHMENT0+ie;ue.length=Y.length,Le=!0}}else ue[0]!==s.BACK&&(ue[0]=s.BACK,Le=!0);Le&&s.drawBuffers(ue)}function ye(z){return M!==z?(s.useProgram(z),M=z,!0):!1}const Ye={[vs]:s.FUNC_ADD,[yf]:s.FUNC_SUBTRACT,[Sf]:s.FUNC_REVERSE_SUBTRACT};Ye[Ef]=s.MIN,Ye[Tf]=s.MAX;const ce={[wf]:s.ZERO,[Af]:s.ONE,[Rf]:s.SRC_COLOR,[Hh]:s.SRC_ALPHA,[If]:s.SRC_ALPHA_SATURATE,[Df]:s.DST_COLOR,[Cf]:s.DST_ALPHA,[Pf]:s.ONE_MINUS_SRC_COLOR,[Vh]:s.ONE_MINUS_SRC_ALPHA,[Nf]:s.ONE_MINUS_DST_COLOR,[Lf]:s.ONE_MINUS_DST_ALPHA,[Ff]:s.CONSTANT_COLOR,[Uf]:s.ONE_MINUS_CONSTANT_COLOR,[Of]:s.CONSTANT_ALPHA,[kf]:s.ONE_MINUS_CONSTANT_ALPHA};function _e(z,me,ue,Le,Y,ie,we,Ne,ge,Ue){if(z===Es){g===!0&&(he(s.BLEND),g=!1);return}if(g===!1&&(ne(s.BLEND),g=!0),z!==Mf){if(z!==p||Ue!==w){if((x!==vs||S!==vs)&&(s.blendEquation(s.FUNC_ADD),x=vs,S=vs),Ue)switch(z){case sr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ga:s.blendFunc(s.ONE,s.ONE);break;case ol:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case cl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:nt("WebGLState: Invalid blending: ",z);break}else switch(z){case sr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ga:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ol:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cl:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",z);break}v=null,_=null,E=null,b=null,y.set(0,0,0),R=0,p=z,w=Ue}return}Y=Y||me,ie=ie||ue,we=we||Le,(me!==x||Y!==S)&&(s.blendEquationSeparate(Ye[me],Ye[Y]),x=me,S=Y),(ue!==v||Le!==_||ie!==E||we!==b)&&(s.blendFuncSeparate(ce[ue],ce[Le],ce[ie],ce[we]),v=ue,_=Le,E=ie,b=we),(Ne.equals(y)===!1||ge!==R)&&(s.blendColor(Ne.r,Ne.g,Ne.b,ge),y.copy(Ne),R=ge),p=z,w=!1}function Ee(z,me){z.side===Qt?he(s.CULL_FACE):ne(s.CULL_FACE);let ue=z.side===xn;me&&(ue=!ue),ke(ue),z.blending===sr&&z.transparent===!1?_e(Es):_e(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);const Le=z.stencilWrite;o.setTest(Le),Le&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),F(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ne(s.SAMPLE_ALPHA_TO_COVERAGE):he(s.SAMPLE_ALPHA_TO_COVERAGE)}function ke(z){P!==z&&(z?s.frontFace(s.CW):s.frontFace(s.CCW),P=z)}function Re(z){z!==xf?(ne(s.CULL_FACE),z!==C&&(z===al?s.cullFace(s.BACK):z===vf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):he(s.CULL_FACE),C=z}function $e(z){z!==B&&(O&&s.lineWidth(z),B=z)}function F(z,me,ue){z?(ne(s.POLYGON_OFFSET_FILL),(N!==me||U!==ue)&&(N=me,U=ue,a.getReversed()&&(me=-me,ue=-ue),s.polygonOffset(me,ue))):he(s.POLYGON_OFFSET_FILL)}function j(z){z?ne(s.SCISSOR_TEST):he(s.SCISSOR_TEST)}function se(z){z===void 0&&(z=s.TEXTURE0+k-1),H!==z&&(s.activeTexture(z),H=z)}function oe(z,me,ue){ue===void 0&&(H===null?ue=s.TEXTURE0+k-1:ue=H);let Le=G[ue];Le===void 0&&(Le={type:void 0,texture:void 0},G[ue]=Le),(Le.type!==z||Le.texture!==me)&&(H!==ue&&(s.activeTexture(ue),H=ue),s.bindTexture(z,me||K[z]),Le.type=z,Le.texture=me)}function D(){const z=G[H];z!==void 0&&z.type!==void 0&&(s.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Oe(){try{s.compressedTexImage2D(...arguments)}catch(z){nt("WebGLState:",z)}}function Ae(){try{s.compressedTexImage3D(...arguments)}catch(z){nt("WebGLState:",z)}}function je(){try{s.texSubImage2D(...arguments)}catch(z){nt("WebGLState:",z)}}function xe(){try{s.texSubImage3D(...arguments)}catch(z){nt("WebGLState:",z)}}function at(){try{s.compressedTexSubImage2D(...arguments)}catch(z){nt("WebGLState:",z)}}function ze(){try{s.compressedTexSubImage3D(...arguments)}catch(z){nt("WebGLState:",z)}}function He(){try{s.texStorage2D(...arguments)}catch(z){nt("WebGLState:",z)}}function L(){try{s.texStorage3D(...arguments)}catch(z){nt("WebGLState:",z)}}function T(){try{s.texImage2D(...arguments)}catch(z){nt("WebGLState:",z)}}function Q(){try{s.texImage3D(...arguments)}catch(z){nt("WebGLState:",z)}}function Me(z){return h[z]!==void 0?h[z]:s.getParameter(z)}function pe(z,me){h[z]!==me&&(s.pixelStorei(z,me),h[z]=me)}function Te(z){X.equals(z)===!1&&(s.scissor(z.x,z.y,z.z,z.w),X.copy(z))}function Pe(z){J.equals(z)===!1&&(s.viewport(z.x,z.y,z.z,z.w),J.copy(z))}function fe(z,me){let ue=l.get(me);ue===void 0&&(ue=new WeakMap,l.set(me,ue));let Le=ue.get(z);Le===void 0&&(Le=s.getUniformBlockIndex(me,z.name),s.uniformBlockBinding(me,Le,Le),ue.set(z,Le))}function de(z,me,ue){const Y=l.get(me).get(z);c[Y]!==ue&&(s.bindBufferBase(s.UNIFORM_BUFFER,Y,ue),c[Y]=ue)}function Ce(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},h={},H=null,G={},f={},c={},d=new WeakMap,m=[],M=null,g=!1,p=null,x=null,v=null,_=null,S=null,E=null,b=null,y=new et(0,0,0),R=0,w=!1,P=null,C=null,B=null,N=null,U=null,X.set(0,0,s.canvas.width,s.canvas.height),J.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ne,disable:he,bindFramebuffer:ve,drawBuffers:le,useProgram:ye,setBlending:_e,setMaterial:Ee,setFlipSided:ke,setCullFace:Re,setLineWidth:$e,setPolygonOffset:F,setScissorTest:j,activeTexture:se,bindTexture:oe,unbindTexture:D,compressedTexImage2D:Oe,compressedTexImage3D:Ae,texImage2D:T,texImage3D:Q,pixelStorei:pe,getParameter:Me,updateUBOMapping:fe,uniformBlockBinding:de,texStorage2D:He,texStorage3D:L,texSubImage2D:je,texSubImage3D:xe,compressedTexSubImage2D:at,compressedTexSubImage3D:ze,scissor:Te,viewport:Pe,reset:Ce}}function qb(s,e,t,n,i,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new De,u=new WeakMap,h=new Set;let f;const d=new WeakMap,m=new Set,M=new FinalizationRegistry(L=>m.delete(L));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,T){return g?new OffscreenCanvas(L,T):gr("canvas")}function x(L,T,Q){let Me=1;const pe=He(L);if((pe.width>Q||pe.height>Q)&&(Me=Q/Math.max(pe.width,pe.height)),Me<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Te=Math.floor(Me*pe.width),Pe=Math.floor(Me*pe.height);f===void 0&&(f=p(Te,Pe));const fe=T?p(Te,Pe):f;return fe.width=Te,fe.height=Pe,fe.getContext("2d").drawImage(L,0,0,Te,Pe),Je("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+Te+"x"+Pe+")."),fe}else return"data"in L&&Je("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),L;return L}function v(L){return L.generateMipmaps}function _(L){s.generateMipmap(L)}function S(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(L,T,Q,Me,pe,Te=!1){if(L!==null){if(s[L]!==void 0)return s[L];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Pe;Me&&(Pe=e.get("EXT_texture_norm16"),Pe||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let fe=T;if(T===s.RED&&(Q===s.FLOAT&&(fe=s.R32F),Q===s.HALF_FLOAT&&(fe=s.R16F),Q===s.UNSIGNED_BYTE&&(fe=s.R8),Q===s.UNSIGNED_SHORT&&Pe&&(fe=Pe.R16_EXT),Q===s.SHORT&&Pe&&(fe=Pe.R16_SNORM_EXT)),T===s.RED_INTEGER&&(Q===s.UNSIGNED_BYTE&&(fe=s.R8UI),Q===s.UNSIGNED_SHORT&&(fe=s.R16UI),Q===s.UNSIGNED_INT&&(fe=s.R32UI),Q===s.BYTE&&(fe=s.R8I),Q===s.SHORT&&(fe=s.R16I),Q===s.INT&&(fe=s.R32I)),T===s.RG&&(Q===s.FLOAT&&(fe=s.RG32F),Q===s.HALF_FLOAT&&(fe=s.RG16F),Q===s.UNSIGNED_BYTE&&(fe=s.RG8),Q===s.UNSIGNED_SHORT&&Pe&&(fe=Pe.RG16_EXT),Q===s.SHORT&&Pe&&(fe=Pe.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(Q===s.UNSIGNED_BYTE&&(fe=s.RG8UI),Q===s.UNSIGNED_SHORT&&(fe=s.RG16UI),Q===s.UNSIGNED_INT&&(fe=s.RG32UI),Q===s.BYTE&&(fe=s.RG8I),Q===s.SHORT&&(fe=s.RG16I),Q===s.INT&&(fe=s.RG32I)),T===s.RGB_INTEGER&&(Q===s.UNSIGNED_BYTE&&(fe=s.RGB8UI),Q===s.UNSIGNED_SHORT&&(fe=s.RGB16UI),Q===s.UNSIGNED_INT&&(fe=s.RGB32UI),Q===s.BYTE&&(fe=s.RGB8I),Q===s.SHORT&&(fe=s.RGB16I),Q===s.INT&&(fe=s.RGB32I)),T===s.RGBA_INTEGER&&(Q===s.UNSIGNED_BYTE&&(fe=s.RGBA8UI),Q===s.UNSIGNED_SHORT&&(fe=s.RGBA16UI),Q===s.UNSIGNED_INT&&(fe=s.RGBA32UI),Q===s.BYTE&&(fe=s.RGBA8I),Q===s.SHORT&&(fe=s.RGBA16I),Q===s.INT&&(fe=s.RGBA32I)),T===s.RGB&&(Q===s.UNSIGNED_SHORT&&Pe&&(fe=Pe.RGB16_EXT),Q===s.SHORT&&Pe&&(fe=Pe.RGB16_SNORM_EXT),Q===s.UNSIGNED_INT_5_9_9_9_REV&&(fe=s.RGB9_E5),Q===s.UNSIGNED_INT_10F_11F_11F_REV&&(fe=s.R11F_G11F_B10F)),T===s.RGBA){const de=Te?_a:ut.getTransfer(pe);Q===s.FLOAT&&(fe=s.RGBA32F),Q===s.HALF_FLOAT&&(fe=s.RGBA16F),Q===s.UNSIGNED_BYTE&&(fe=de===Mt?s.SRGB8_ALPHA8:s.RGBA8),Q===s.UNSIGNED_SHORT&&Pe&&(fe=Pe.RGBA16_EXT),Q===s.SHORT&&Pe&&(fe=Pe.RGBA16_SNORM_EXT),Q===s.UNSIGNED_SHORT_4_4_4_4&&(fe=s.RGBA4),Q===s.UNSIGNED_SHORT_5_5_5_1&&(fe=s.RGB5_A1)}return(fe===s.R16F||fe===s.R32F||fe===s.RG16F||fe===s.RG32F||fe===s.RGBA16F||fe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function b(L,T){let Q;return L?T===null||T===jn||T===Ps?Q=s.DEPTH24_STENCIL8:T===Ln?Q=s.DEPTH32F_STENCIL8:T===fr&&(Q=s.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===jn||T===Ps?Q=s.DEPTH_COMPONENT24:T===Ln?Q=s.DEPTH_COMPONENT32F:T===fr&&(Q=s.DEPTH_COMPONENT16),Q}function y(L,T){return v(L)===!0||L.isFramebufferTexture&&L.minFilter!==Gt&&L.minFilter!==zt?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function R(L){const T=new WeakRef(L);n.get(L).__ref=T,m.add(T),M.register(L,T,T)}function w(L){const T=n.get(L).__ref;T!==void 0&&(m.delete(T),M.unregister(T))}function P(L){B(L.target)}function C(L){N(L.target)}function B(L){L.removeEventListener("dispose",P),w(L),k(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&h.delete(L)}function N(L){L.removeEventListener("dispose",C),w(L),q(L)}function U(){for(const L of m){const T=L.deref();T!==void 0&&(T.isRenderTarget===!0?N(T):B(T))}m.clear(),h.clear()}function k(L){const T=n.get(L);if(T.__webglInit===void 0)return;const Q=L.source,Me=d.get(Q);if(Me){const pe=Me[T.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&O(L),Object.keys(Me).length===0&&d.delete(Q)}n.remove(L)}function O(L){const T=n.get(L);s.deleteTexture(T.__webglTexture);const Q=L.source,Me=d.get(Q);delete Me[T.__cacheKey],a.memory.textures--}function q(L){const T=n.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();const Q=L.depthTexture;if(Q&&Q.renderTarget===L&&B(Q),L.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(T.__webglFramebuffer[pe]))for(let Te=0;Te<T.__webglFramebuffer[pe].length;Te++)s.deleteFramebuffer(T.__webglFramebuffer[pe][Te]);else s.deleteFramebuffer(T.__webglFramebuffer[pe]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[pe])}else{if(Array.isArray(T.__webglFramebuffer))for(let pe=0;pe<T.__webglFramebuffer.length;pe++)s.deleteFramebuffer(T.__webglFramebuffer[pe]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let pe=0;pe<T.__webglColorRenderbuffer.length;pe++)T.__webglColorRenderbuffer[pe]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[pe]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const Me=L.textures;for(let pe=0,Te=Me.length;pe<Te;pe++){const Pe=n.get(Me[pe]);Pe.__webglTexture&&(s.deleteTexture(Pe.__webglTexture),a.memory.textures--),n.remove(Me[pe])}n.remove(L)}let I=0;function H(){I=0}function G(){return I}function Z(L){I=L}function re(){const L=I;return L>=i.maxTextures&&Je("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+i.maxTextures),I+=1,L}function X(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function J(L,T){const Q=n.get(L);if(L.isVideoTexture&&at(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Q.__version!==L.version){const Me=L.image;if(Me===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(Q,L,T);return}}else L.isExternalTexture&&(Q.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,Q.__webglTexture,s.TEXTURE0+T)}function $(L,T){const Q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Q.__version!==L.version){Ee(Q,L,T);return}else L.isExternalTexture&&(Q.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,Q.__webglTexture,s.TEXTURE0+T)}function K(L,T){const Q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Q.__version!==L.version){Ee(Q,L,T);return}t.bindTexture(s.TEXTURE_3D,Q.__webglTexture,s.TEXTURE0+T)}function ne(L,T){const Q=n.get(L);if(L.version>0&&Q.__version!==L.version){ke(Q,L,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture,s.TEXTURE0+T)}const he={[es]:s.REPEAT,[ai]:s.CLAMP_TO_EDGE,[ba]:s.MIRRORED_REPEAT},ve={[Gt]:s.NEAREST,[Qh]:s.NEAREST_MIPMAP_NEAREST,[$s]:s.NEAREST_MIPMAP_LINEAR,[zt]:s.LINEAR,[oa]:s.LINEAR_MIPMAP_NEAREST,[oi]:s.LINEAR_MIPMAP_LINEAR},le={[jf]:s.NEVER,[lu]:s.ALWAYS,[Kf]:s.LESS,[ou]:s.LEQUAL,[Jf]:s.EQUAL,[cu]:s.GEQUAL,[Yf]:s.GREATER,[Zf]:s.NOTEQUAL};function ye(L,T){if(T.type===Ln&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===zt||T.magFilter===oa||T.magFilter===$s||T.magFilter===oi||T.minFilter===zt||T.minFilter===oa||T.minFilter===$s||T.minFilter===oi)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,he[T.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,he[T.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,he[T.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,ve[T.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,ve[T.minFilter]),T.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,le[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Gt||T.minFilter!==$s&&T.minFilter!==oi||T.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const Q=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ye(L,T){let Q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",P),R(T));const Me=T.source;let pe=d.get(Me);pe===void 0&&(pe={},d.set(Me,pe));const Te=X(T);if(Te!==L.__cacheKey){pe[Te]===void 0&&(pe[Te]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),pe[Te].usedTimes++;const Pe=pe[L.__cacheKey];Pe!==void 0&&(pe[L.__cacheKey].usedTimes--,Pe.usedTimes===0&&O(T)),L.__cacheKey=Te,L.__webglTexture=pe[Te].texture}return Q}function ce(L,T,Q){return Math.floor(Math.floor(L/Q)/T)}function _e(L,T,Q,Me){const Te=L.updateRanges;if(Te.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,Q,Me,T.data);else{Te.sort((z,me)=>z.start-me.start);let Pe=0;for(let z=1;z<Te.length;z++){const me=Te[Pe],ue=Te[z],Le=me.start+me.count,Y=ce(ue.start,T.width,4),ie=ce(me.start,T.width,4);ue.start<=Le+1&&Y===ie&&ce(ue.start+ue.count-1,T.width,4)===Y?me.count=Math.max(me.count,ue.start+ue.count-me.start):(++Pe,Te[Pe]=ue)}Te.length=Pe+1;const fe=t.getParameter(s.UNPACK_ROW_LENGTH),de=t.getParameter(s.UNPACK_SKIP_PIXELS),Ce=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let z=0,me=Te.length;z<me;z++){const ue=Te[z],Le=Math.floor(ue.start/4),Y=Math.ceil(ue.count/4),ie=Le%T.width,we=Math.floor(Le/T.width),Ne=Y,ge=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(s.UNPACK_SKIP_ROWS,we),t.texSubImage2D(s.TEXTURE_2D,0,ie,we,Ne,ge,Q,Me,T.data)}L.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,fe),t.pixelStorei(s.UNPACK_SKIP_PIXELS,de),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ce)}}function Ee(L,T,Q){let Me=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Me=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Me=s.TEXTURE_3D);const pe=Ye(L,T),Te=T.source;t.bindTexture(Me,L.__webglTexture,s.TEXTURE0+Q);const Pe=n.get(Te);if(Te.version!==Pe.__version||pe===!0){if(t.activeTexture(s.TEXTURE0+Q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const ge=ut.getPrimaries(ut.workingColorSpace),Ue=T.colorSpace===Oi?null:ut.getPrimaries(T.colorSpace),Ve=T.colorSpace===Oi||ge===Ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let de=x(T.image,!1,i.maxTextureSize);de=ze(T,de);const Ce=r.convert(T.format,T.colorSpace),z=r.convert(T.type);let me=E(T.internalFormat,Ce,z,T.normalized,T.colorSpace,T.isVideoTexture);ye(Me,T);let ue;const Le=T.mipmaps,Y=T.isVideoTexture!==!0,ie=Pe.__version===void 0||pe===!0,we=Te.dataReady,Ne=y(T,de);if(T.isDepthTexture)me=b(T.format===ki,T.type),ie&&(Y?t.texStorage2D(s.TEXTURE_2D,1,me,de.width,de.height):t.texImage2D(s.TEXTURE_2D,0,me,de.width,de.height,0,Ce,z,null));else if(T.isDataTexture)if(Le.length>0){Y&&ie&&t.texStorage2D(s.TEXTURE_2D,Ne,me,Le[0].width,Le[0].height);for(let ge=0,Ue=Le.length;ge<Ue;ge++)ue=Le[ge],Y?we&&t.texSubImage2D(s.TEXTURE_2D,ge,0,0,ue.width,ue.height,Ce,z,ue.data):t.texImage2D(s.TEXTURE_2D,ge,me,ue.width,ue.height,0,Ce,z,ue.data);T.generateMipmaps=!1}else Y?(ie&&t.texStorage2D(s.TEXTURE_2D,Ne,me,de.width,de.height),we&&_e(T,de,Ce,z)):t.texImage2D(s.TEXTURE_2D,0,me,de.width,de.height,0,Ce,z,de.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Y&&ie&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ne,me,Le[0].width,Le[0].height,de.depth);for(let ge=0,Ue=Le.length;ge<Ue;ge++)if(ue=Le[ge],T.format!==Dn)if(Ce!==null)if(Y){if(we)if(T.layerUpdates.size>0){const Ve=oh(ue.width,ue.height,T.format,T.type);for(const Se of T.layerUpdates){const rt=ue.data.subarray(Se*Ve/ue.data.BYTES_PER_ELEMENT,(Se+1)*Ve/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ge,0,0,Se,ue.width,ue.height,1,Ce,rt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ge,0,0,0,ue.width,ue.height,de.depth,Ce,ue.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ge,me,ue.width,ue.height,de.depth,0,ue.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?we&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ge,0,0,0,ue.width,ue.height,de.depth,Ce,z,ue.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ge,me,ue.width,ue.height,de.depth,0,Ce,z,ue.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Y&&ie&&t.texStorage2D(s.TEXTURE_2D,Ne,me,Le[0].width,Le[0].height);for(let ge=0,Ue=Le.length;ge<Ue;ge++)ue=Le[ge],T.format!==Dn?Ce!==null?Y?we&&t.compressedTexSubImage2D(s.TEXTURE_2D,ge,0,0,ue.width,ue.height,Ce,ue.data):t.compressedTexImage2D(s.TEXTURE_2D,ge,me,ue.width,ue.height,0,ue.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?we&&t.texSubImage2D(s.TEXTURE_2D,ge,0,0,ue.width,ue.height,Ce,z,ue.data):t.texImage2D(s.TEXTURE_2D,ge,me,ue.width,ue.height,0,Ce,z,ue.data)}else if(T.isDataArrayTexture)if(Y){if(ie&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ne,me,de.width,de.height,de.depth),we)if(T.layerUpdates.size>0){const ge=oh(de.width,de.height,T.format,T.type);for(const Ue of T.layerUpdates){const Ve=de.data.subarray(Ue*ge/de.data.BYTES_PER_ELEMENT,(Ue+1)*ge/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ue,de.width,de.height,1,Ce,z,Ve)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Ce,z,de.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,me,de.width,de.height,de.depth,0,Ce,z,de.data);else if(T.isData3DTexture)Y?(ie&&t.texStorage3D(s.TEXTURE_3D,Ne,me,de.width,de.height,de.depth),we&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Ce,z,de.data)):t.texImage3D(s.TEXTURE_3D,0,me,de.width,de.height,de.depth,0,Ce,z,de.data);else if(T.isFramebufferTexture){if(ie)if(Y)t.texStorage2D(s.TEXTURE_2D,Ne,me,de.width,de.height);else{let ge=de.width,Ue=de.height;for(let Ve=0;Ve<Ne;Ve++)t.texImage2D(s.TEXTURE_2D,Ve,me,ge,Ue,0,Ce,z,null),ge>>=1,Ue>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in s){const ge=s.canvas;if(ge.hasAttribute("layoutsubtree")||ge.setAttribute("layoutsubtree","true"),de.parentNode!==ge){ge.appendChild(de),h.add(T),ge.onpaint=Ue=>{const Ve=Ue.changedElements;for(const Se of h)Ve.includes(Se.image)&&(Se.needsUpdate=!0)},ge.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,de);else{const Ve=s.RGBA,Se=s.RGBA,rt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Ve,Se,rt,de)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Le.length>0){if(Y&&ie){const ge=He(Le[0]);t.texStorage2D(s.TEXTURE_2D,Ne,me,ge.width,ge.height)}for(let ge=0,Ue=Le.length;ge<Ue;ge++)ue=Le[ge],Y?we&&t.texSubImage2D(s.TEXTURE_2D,ge,0,0,Ce,z,ue):t.texImage2D(s.TEXTURE_2D,ge,me,Ce,z,ue);T.generateMipmaps=!1}else if(Y){if(ie){const ge=He(de);t.texStorage2D(s.TEXTURE_2D,Ne,me,ge.width,ge.height)}we&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ce,z,de)}else t.texImage2D(s.TEXTURE_2D,0,me,Ce,z,de);v(T)&&T.mipmapsAutoUpdate===!0&&_(Me),Pe.__version=Te.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function ke(L,T,Q){if(T.image.length!==6)return;const Me=Ye(L,T),pe=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+Q);const Te=n.get(pe);if(pe.version!==Te.__version||Me===!0){t.activeTexture(s.TEXTURE0+Q);const Pe=ut.getPrimaries(ut.workingColorSpace),fe=T.colorSpace===Oi?null:ut.getPrimaries(T.colorSpace),de=T.colorSpace===Oi||Pe===fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);const Ce=T.isCompressedTexture||T.image[0].isCompressedTexture,z=T.image[0]&&T.image[0].isDataTexture,me=[];for(let Se=0;Se<6;Se++)!Ce&&!z?me[Se]=x(T.image[Se],!0,i.maxCubemapSize):me[Se]=z?T.image[Se].image:T.image[Se],me[Se]=ze(T,me[Se]);const ue=me[0],Le=r.convert(T.format,T.colorSpace),Y=r.convert(T.type);let ie=E(T.internalFormat,Le,Y,T.normalized,T.colorSpace);const we=T.isVideoTexture!==!0,Ne=Te.__version===void 0||Me===!0,ge=pe.dataReady;let Ue=y(T,ue);ye(s.TEXTURE_CUBE_MAP,T);let Ve;if(T.isDepthTexture){if(ie=b(T.format===ki,T.type),Ne)if(we)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,ie,ue.width,ue.height);else for(let Se=0;Se<6;Se++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ie,ue.width,ue.height,0,Le,Y,null)}else if(Ce){we&&Ne&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ue,ie,ue.width,ue.height);for(let Se=0;Se<6;Se++){Ve=me[Se].mipmaps;for(let rt=0;rt<Ve.length;rt++){const mt=Ve[rt];T.format!==Dn?Le!==null?we?ge&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,rt,0,0,mt.width,mt.height,Le,mt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,rt,ie,mt.width,mt.height,0,mt.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,rt,0,0,mt.width,mt.height,Le,Y,mt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,rt,ie,mt.width,mt.height,0,Le,Y,mt.data)}}}else{if(Ve=T.mipmaps,we&&Ne){Ve.length>0&&Ue++;const Se=He(me[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ue,ie,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(z){we?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,me[Se].width,me[Se].height,Le,Y,me[Se].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ie,me[Se].width,me[Se].height,0,Le,Y,me[Se].data);for(let rt=0;rt<Ve.length;rt++){const Bt=Ve[rt].image[Se].image;we?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,rt+1,0,0,Bt.width,Bt.height,Le,Y,Bt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,rt+1,ie,Bt.width,Bt.height,0,Le,Y,Bt.data)}}else{we?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,Le,Y,me[Se]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ie,Le,Y,me[Se]);for(let rt=0;rt<Ve.length;rt++){const mt=Ve[rt];we?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,rt+1,0,0,Le,Y,mt.image[Se]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,rt+1,ie,Le,Y,mt.image[Se])}}}v(T)&&T.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),Te.__version=pe.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Re(L,T,Q,Me,pe,Te){const Pe=r.convert(Q.format,Q.colorSpace),fe=r.convert(Q.type),de=E(Q.internalFormat,Pe,fe,Q.normalized,Q.colorSpace),Ce=n.get(T),z=n.get(Q);if(z.__renderTarget=T,!Ce.__hasExternalTextures){const me=Math.max(1,T.width>>Te),ue=Math.max(1,T.height>>Te);pe===s.TEXTURE_3D||pe===s.TEXTURE_2D_ARRAY?t.texImage3D(pe,Te,de,me,ue,T.depth,0,Pe,fe,null):t.texImage2D(pe,Te,de,me,ue,0,Pe,fe,null)}t.bindFramebuffer(s.FRAMEBUFFER,L),xe(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Me,pe,z.__webglTexture,0,je(T)):(pe===s.TEXTURE_2D||pe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Me,pe,z.__webglTexture,Te),t.bindFramebuffer(s.FRAMEBUFFER,null)}function $e(L,T,Q){if(s.bindRenderbuffer(s.RENDERBUFFER,L),T.depthBuffer){const Me=T.depthTexture,pe=Me&&Me.isDepthTexture?Me.type:null,Te=b(T.stencilBuffer,pe),Pe=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;xe(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,je(T),Te,T.width,T.height):Q?s.renderbufferStorageMultisample(s.RENDERBUFFER,je(T),Te,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Te,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Pe,s.RENDERBUFFER,L)}else{const Me=T.textures;for(let pe=0;pe<Me.length;pe++){const Te=Me[pe],Pe=r.convert(Te.format,Te.colorSpace),fe=r.convert(Te.type),de=E(Te.internalFormat,Pe,fe,Te.normalized,Te.colorSpace);xe(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,je(T),de,T.width,T.height):Q?s.renderbufferStorageMultisample(s.RENDERBUFFER,je(T),de,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,de,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function F(L,T,Q){const Me=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const pe=n.get(T.depthTexture);pe.__renderTarget=T;const Te=Me?T.depthTexture.image[0]:T.depthTexture.image;(!pe.__webglTexture||Te.width!==T.width||Te.height!==T.height)&&(Te.width=T.width,Te.height=T.height,T.depthTexture.needsUpdate=!0),Me?ne(T.depthTexture,0):J(T.depthTexture,0);const Pe=pe.__webglTexture,fe=je(T),de=Me?s.TEXTURE_CUBE_MAP_POSITIVE_X+Q:s.TEXTURE_2D,Ce=T.depthTexture.format===ki?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===Hi)xe(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ce,de,Pe,0,fe):s.framebufferTexture2D(s.FRAMEBUFFER,Ce,de,Pe,0);else if(T.depthTexture.format===ki)xe(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ce,de,Pe,0,fe):s.framebufferTexture2D(s.FRAMEBUFFER,Ce,de,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function j(L){const T=n.get(L),Q=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const Me=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Me){const pe=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Me.removeEventListener("dispose",pe)};Me.addEventListener("dispose",pe),T.__depthDisposeCallback=pe}T.__boundDepthTexture=Me}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(Q)for(let Me=0;Me<6;Me++)F(T.__webglFramebuffer[Me],L,Me);else L.texture.mipmaps.length>0?F(T.__webglFramebuffer[0],L,0):F(T.__webglFramebuffer,L,0);else if(Q){T.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[Me]),T.__webglDepthbuffer[Me]===void 0)T.__webglDepthbuffer[Me]=s.createRenderbuffer(),$e(T.__webglDepthbuffer[Me],L,!1);else{const pe=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Te=T.__webglDepthbuffer[Me];s.bindRenderbuffer(s.RENDERBUFFER,Te),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,Te)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),$e(T.__webglDepthbuffer,L,!1);else{const pe=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Te=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Te),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,Te)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function se(L,T,Q){const Me=n.get(L);T!==void 0&&Re(Me.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Q!==void 0&&j(L)}function oe(L){const T=L.texture,Q=n.get(L),Me=n.get(T);L.addEventListener("dispose",C),R(L);const pe=L.textures,Te=L.isWebGLCubeRenderTarget===!0,Pe=pe.length>1;if(Pe||(Me.__webglTexture===void 0&&(Me.__webglTexture=s.createTexture()),Me.__version=T.version,a.memory.textures++),Te){Q.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(T.mipmaps.length>0){Q.__webglFramebuffer[fe]=[];for(let de=0;de<T.mipmaps.length;de++)Q.__webglFramebuffer[fe][de]=s.createFramebuffer()}else Q.__webglFramebuffer[fe]=s.createFramebuffer()}else{if(T.mipmaps.length>0){Q.__webglFramebuffer=[];for(let fe=0;fe<T.mipmaps.length;fe++)Q.__webglFramebuffer[fe]=s.createFramebuffer()}else Q.__webglFramebuffer=s.createFramebuffer();if(Pe)for(let fe=0,de=pe.length;fe<de;fe++){const Ce=n.get(pe[fe]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=s.createTexture(),a.memory.textures++)}if(L.samples>0&&xe(L)===!1){Q.__webglMultisampledFramebuffer=s.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let fe=0;fe<pe.length;fe++){const de=pe[fe];Q.__webglColorRenderbuffer[fe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Q.__webglColorRenderbuffer[fe]);const Ce=r.convert(de.format,de.colorSpace),z=r.convert(de.type),me=E(de.internalFormat,Ce,z,de.normalized,de.colorSpace,L.isXRRenderTarget===!0),ue=je(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,ue,me,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,Q.__webglColorRenderbuffer[fe])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(Q.__webglDepthRenderbuffer=s.createRenderbuffer(),$e(Q.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Te){t.bindTexture(s.TEXTURE_CUBE_MAP,Me.__webglTexture),ye(s.TEXTURE_CUBE_MAP,T);for(let fe=0;fe<6;fe++)if(T.mipmaps.length>0)for(let de=0;de<T.mipmaps.length;de++)Re(Q.__webglFramebuffer[fe][de],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,de);else Re(Q.__webglFramebuffer[fe],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);v(T)?_(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let fe=0,de=pe.length;fe<de;fe++){const Ce=pe[fe],z=n.get(Ce);let me=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(me=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(me,z.__webglTexture),ye(me,Ce),Re(Q.__webglFramebuffer,L,Ce,s.COLOR_ATTACHMENT0+fe,me,0),v(Ce)&&_(me)}t.unbindTexture()}else{let fe=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(fe=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(fe,Me.__webglTexture),ye(fe,T),T.mipmaps.length>0)for(let de=0;de<T.mipmaps.length;de++)Re(Q.__webglFramebuffer[de],L,T,s.COLOR_ATTACHMENT0,fe,de);else Re(Q.__webglFramebuffer,L,T,s.COLOR_ATTACHMENT0,fe,0);v(T)?_(fe):T.mipmaps.length>0&&s.texParameteri(fe,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&j(L)}function D(L){const T=L.textures;for(let Q=0,Me=T.length;Q<Me;Q++){const pe=T[Q];if(v(pe)&&pe.mipmapsAutoUpdate===!0){const Te=S(L),Pe=n.get(pe).__webglTexture;t.bindTexture(Te,Pe),_(Te),t.unbindTexture()}}}const Oe=[];function Ae(L){if(L.samples>0){if(xe(L)===!1){const T=L.textures,Q=L.width,Me=L.height;let pe=s.COLOR_BUFFER_BIT;const Te=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pe=n.get(L),fe=T.length>1;if(fe)for(let Ce=0;Ce<T.length;Ce++)t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ce=0;Ce<T.length;Ce++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(pe|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(pe|=s.STENCIL_BUFFER_BIT)),fe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ce]);const z=n.get(T[Ce]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,z,0)}s.blitFramebuffer(0,0,Q,Me,0,0,Q,Me,pe,s.NEAREST),c===!0&&(Oe.length=0,Oe.push(s.COLOR_ATTACHMENT0+Ce),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Oe.push(Te),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),fe)for(let Ce=0;Ce<T.length;Ce++){t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ce]);const z=n.get(T[Ce]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.TEXTURE_2D,z,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){const T=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function je(L){return Math.min(i.maxSamples,L.samples)}function xe(L){const T=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function at(L){const T=a.render.frame;u.get(L)!==T&&(u.set(L,T),L.update())}function ze(L,T){const Q=L.colorSpace,Me=L.format,pe=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Q!==_n&&Q!==Oi&&(ut.getTransfer(Q)===Mt?(Me!==Dn||pe!==gn)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",Q)),T}function He(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=re,this.resetTextureUnits=H,this.getTextureUnits=G,this.setTextureUnits=Z,this.setTexture2D=J,this.setTexture2DArray=$,this.setTexture3D=K,this.setTextureCube=ne,this.rebindTextures=se,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=j,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=xe,this.dispose=U}function Xb(s,e){function t(n,i=Oi){let r;const a=ut.getTransfer(i);if(n===gn)return s.UNSIGNED_BYTE;if(n===Lc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Dc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===nu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===iu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===eu)return s.BYTE;if(n===tu)return s.SHORT;if(n===fr)return s.UNSIGNED_SHORT;if(n===Cc)return s.INT;if(n===jn)return s.UNSIGNED_INT;if(n===Ln)return s.FLOAT;if(n===Nn)return s.HALF_FLOAT;if(n===su)return s.ALPHA;if(n===ru)return s.RGB;if(n===Dn)return s.RGBA;if(n===Hi)return s.DEPTH_COMPONENT;if(n===ki)return s.DEPTH_STENCIL;if(n===Nc)return s.RED;if(n===Ic)return s.RED_INTEGER;if(n===ts)return s.RG;if(n===Fc)return s.RG_INTEGER;if(n===Uc)return s.RGBA_INTEGER;if(n===ca||n===la||n===ha||n===ua)if(a===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Do||n===No||n===Io||n===Fo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Do)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===No)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Io)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Uo||n===Oo||n===ko||n===zo||n===Bo||n===xa||n===Go)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Uo||n===Oo)return a===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ko)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===zo)return r.COMPRESSED_R11_EAC;if(n===Bo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===xa)return r.COMPRESSED_RG11_EAC;if(n===Go)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ho||n===Vo||n===Wo||n===qo||n===Xo||n===jo||n===Ko||n===Jo||n===Yo||n===Zo||n===$o||n===Qo||n===ec||n===tc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ho)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ko)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$o)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ec)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nc||n===ic||n===sc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===nc)return a===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rc||n===ac||n===va||n===oc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===rc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ps?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const jb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kb=`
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

}`;class Jb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Au(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new bn({vertexShader:jb,fragmentShader:Kb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Yt(new Mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Yb extends is{constructor(e,t){super();const n=this;let i=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,m=null;const M=typeof XRWebGLBinding<"u",g=new Jb,p={},x=t.getContextAttributes();let v=null,_=null;const S=[],E=[],b=new De;let y=null,R=null;const w=new Kt;w.viewport=new wt;const P=new Kt;P.viewport=new wt;const C=[w,P],B=new Qp;let N=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let J=S[X];return J===void 0&&(J=new Xa,S[X]=J),J.getTargetRaySpace()},this.getControllerGrip=function(X){let J=S[X];return J===void 0&&(J=new Xa,S[X]=J),J.getGripSpace()},this.getHand=function(X){let J=S[X];return J===void 0&&(J=new Xa,S[X]=J),J.getHandSpace()};function k(X){const J=E.indexOf(X.inputSource);if(J===-1)return;const $=S[J];$!==void 0&&($.update(X.inputSource,X.frame,l||a),$.dispatchEvent({type:X.type,data:X.inputSource}))}function O(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",q);for(let X=0;X<S.length;X++){const J=E[X];J!==null&&(E[X]=null,S[X].disconnect(J))}N=null,U=null,g.reset();for(const X in p)delete p[X];if(e.setRenderTarget(v),d=null,f=null,h=null,i=null,_=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(b.width,b.height,!1),R!==null){const X=R.camera;X.fov=R.fov,X.zoom=R.zoom,X.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&M&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",O),i.addEventListener("inputsourceschange",q),x.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(b),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,K=null,ne=null;x.depth&&(ne=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=x.stencil?ki:Hi,K=x.stencil?Ps:jn);const he={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(he),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new vn(f.textureWidth,f.textureHeight,{format:Dn,type:gn,depthTexture:new Ti(f.textureWidth,f.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const $={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,$),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new vn(d.framebufferWidth,d.framebufferHeight,{format:Dn,type:gn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),re.setContext(i),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function q(X){for(let J=0;J<X.removed.length;J++){const $=X.removed[J],K=E.indexOf($);K>=0&&(E[K]=null,S[K].disconnect($))}for(let J=0;J<X.added.length;J++){const $=X.added[J];let K=E.indexOf($);if(K===-1){for(let he=0;he<S.length;he++)if(he>=E.length){E.push($),K=he;break}else if(E[he]===null){E[he]=$,K=he;break}if(K===-1)break}const ne=S[K];ne&&ne.connect($)}}function I(X,J){J===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(J.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let J=X.near,$=X.far;g.texture!==null&&(g.depthNear>0&&(J=g.depthNear),g.depthFar>0&&($=g.depthFar)),B.near=P.near=w.near=J,B.far=P.far=w.far=$,(N!==B.near||U!==B.far)&&(i.updateRenderState({depthNear:B.near,depthFar:B.far}),N=B.near,U=B.far),B.layers.mask=X.layers.mask|6,w.layers.mask=B.layers.mask&-5,P.layers.mask=B.layers.mask&-3;const K=X.parent,ne=B.cameras;I(B,K);for(let he=0;he<ne.length;he++)I(ne[he],K);B.projectionMatrix.copy(w.projectionMatrix),B.projectionMatrixInverse.copy(w.projectionMatrixInverse),R===null&&X.isPerspectiveCamera&&(R={camera:X,fov:X.fov,zoom:X.zoom}),H(X,B,K)};function H(X,J,$){$===null?X.matrix.copy(J.matrixWorld):(X.matrix.copy($.matrixWorld),X.matrix.invert(),X.matrix.multiply(J.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(J.projectionMatrix),X.projectionMatrixInverse.copy(J.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Cs*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(X){c=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(X){return p[X]};let G=null;function Z(X,J){if(u=J.getViewerPose(l||a),m=J,u!==null){const $=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let K=!1;$.length!==B.cameras.length&&(B.cameras.length=0,K=!0);for(let le=0;le<$.length;le++){const ye=$[le];let Ye=null;if(d!==null)Ye=d.getViewport(ye);else{const _e=h.getViewSubImage(f,ye);Ye=_e.viewport,le===0&&(e.setRenderTargetTextures(_,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(_))}let ce=C[le];ce===void 0&&(ce=new Kt,ce.layers.enable(le),ce.viewport=new wt,C[le]=ce),ce.matrix.fromArray(ye.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(ye.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),le===0&&(B.matrix.copy(ce.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),K===!0&&B.cameras.push(ce)}const ne=i.enabledFeatures;if(ne&&ne.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&M){h=n.getBinding();const le=h.getDepthInformation($[0]);le&&le.isValid&&le.texture&&g.init(le,i.renderState)}if(ne&&ne.includes("camera-access")&&M){e.state.unbindTexture(),h=n.getBinding();for(let le=0;le<$.length;le++){const ye=$[le].camera;if(ye){let Ye=p[ye];Ye||(Ye=new Au,p[ye]=Ye);const ce=h.getCameraImage(ye);Ye.sourceTexture=ce}}}}for(let $=0;$<S.length;$++){const K=E[$],ne=S[$];K!==null&&ne!==void 0&&ne.update(K,J,l||a)}G&&G(X,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),m=null}const re=new Wu;re.setAnimationLoop(Z),this.setAnimationLoop=function(X){G=X},this.dispose=function(){}}}const Zb=new Qe,ef=new st;ef.set(-1,0,0,0,1,0,0,0,1);function $b(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,ku(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,x,v,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),M(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,x,v):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===xn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===xn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const x=e.get(p),v=x.envMap,_=x.envMapRotation;v&&(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(Zb.makeRotationFromEuler(_)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ef),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,x,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=v*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,x){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===xn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function M(g,p){const x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Qb(s,e,t,n){let i={},r={};function a(x,v){const _=v.program;n.uniformBlockBinding(x,_,i[x.id])}function o(x,v){let _=i[x.id];_===void 0&&(m(x),_=c(x),i[x.id]=_,x.addEventListener("dispose",g));const S=v.program;n.updateUBOMapping(x,S);const E=e.render.frame;r[x.id]!==E&&(l(x),r[x.id]=E)}function c(x){const v=s.createBuffer(),_=x.__size,S=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,_,S),s.bindBuffer(s.UNIFORM_BUFFER,null),v}function l(x){const v=i[x.id],_=x.uniforms,S=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let E=0,b=_.length;E<b;E++){const y=_[E];if(Array.isArray(y))for(let R=0,w=y.length;R<w;R++)u(y[R],E,R,S);else u(y,E,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(x,v,_,S){if(f(x,v,_,S)===!0){const E=x.__offset,b=x.value;if(Array.isArray(b)){let y=0;for(let R=0;R<b.length;R++){const w=b[R],P=M(w,!0);h(w,x.__data,y),y+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(b,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,E,x.__data)}}function h(x,v,_){typeof x=="number"||typeof x=="boolean"?v[_]=x:x.isMatrix3?(v[_]=x.elements[0],v[_+1]=x.elements[1],v[_+2]=x.elements[2],v[_+3]=0,v[_+4]=x.elements[3],v[_+5]=x.elements[4],v[_+6]=x.elements[5],v[_+7]=0,v[_+8]=x.elements[6],v[_+9]=x.elements[7],v[_+10]=x.elements[8],v[_+11]=0):ArrayBuffer.isView(x)?v.set(x.subarray(0,v.length-_),_):x.toArray(v,_)}function f(x,v,_,S){const E=x.value,b=v+"_"+_;if(Array.isArray(E)){S[b]===void 0&&(S[b]=[]);const y=S[b];let R=!1;for(let w=0;w<E.length;w++)d(E[w],y,w)===!0&&(R=!0);return R}return d(E,S,b)}function d(x,v,_){if(v[_]===void 0)return typeof x=="number"||typeof x=="boolean"?v[_]=x:ArrayBuffer.isView(x)?v[_]=x.slice():v[_]=x.clone(),!0;{const S=v[_];if(typeof x=="number"||typeof x=="boolean"){if(S!==x)return v[_]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(S.equals(x)===!1)return S.copy(x),!0}}return!1}function m(x){const v=x.uniforms;let _=0;const S=16;for(let b=0,y=v.length;b<y;b++){const R=Array.isArray(v[b])?v[b]:[v[b]];for(let w=0,P=R.length;w<P;w++){const C=R[w],B=Array.isArray(C.value)?C.value:[C.value],N=Array.isArray(v[b])||Array.isArray(C.value);let U=_;for(let O=0,q=B.length;O<q;O++){const I=B[O],H=M(I,N),G=_%S,Z=G%H.boundary,re=G+Z;_+=Z,re!==0&&S-re<H.storage&&(_+=S-re),O===0&&(U=_),_+=H.storage}const k=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new k((_-U)/Float32Array.BYTES_PER_ELEMENT),C.__offset=U}}const E=_%S;return E>0&&(_+=S-E),x.__size=_,x.__cache={},this}function M(x,v){const _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=16,_.storage=48):x.isMatrix4?(_.boundary=16,_.storage=64):x.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(_.boundary=16,_.storage=x.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",x),v===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(x){const v=x.target;v.removeEventListener("dispose",g),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function p(){for(const x in i)s.deleteBuffer(i[x]);i={},r={}}return{bind:a,update:o,dispose:p}}const ex=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ti=null;function tx(){return ti===null&&(ti=new Hc(ex,16,16,ts,Nn),ti.name="DFG_LUT",ti.minFilter=zt,ti.magFilter=zt,ti.wrapS=ai,ti.wrapT=ai,ti.generateMipmaps=!1,ti.needsUpdate=!0),ti}class nx{constructor(e={}){const{canvas:t=td(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=gn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const M=d,g=new Set([Uc,Fc,Ic]),p=new Set([gn,jn,fr,Ps,Lc,Dc]),x=new Uint32Array(4),v=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]};let S=null,E=null;const b=[],y=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let P=!1,C=null,B=null,N=null,U=null;this._outputColorSpace=$t;let k=0,O=0,q=null,I=-1,H=null;const G=new wt,Z=new wt;let re=null;const X=new et(0);let J=0,$=t.width,K=t.height,ne=1,he=null,ve=null;const le=new wt(0,0,$,K),ye=new wt(0,0,$,K);let Ye=!1;const ce=new br,_e=new Wc;let Ee=!1,ke=!1;const Re=new Qe,$e=new V,F=new wt,j={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let se=!1;function oe(){return q===null?ne:1}let D=n;function Oe(A,W){return t.getContext(A,W)}let Ae,je,xe,at,ze,He,L,T,Q,Me,pe,Te,Pe,fe,de,Ce,z,me,ue,Le,Y,ie,we;try{const A={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Pc}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Se,!1),D===null){const W="webgl2";if(D=Oe(W,A),D===null)throw Oe(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ne()}catch(A){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),nt("WebGLRenderer: "+A.message),A}function Ne(){Ae=new r1(D),Ae.init(),Y=new Xb(D,Ae),je=new Kg(D,Ae,e,Y),xe=new Wb(D,Ae),je.reversedDepthBuffer&&f&&xe.buffers.depth.setReversed(!0),B=D.createFramebuffer(),N=D.createFramebuffer(),U=D.createFramebuffer(),at=new c1(D),ze=new Cb,He=new qb(D,Ae,xe,ze,je,Y,at),L=new s1(w),T=new h0(D),ie=new Xg(D,T),Q=new a1(D,T,at,ie),Me=new h1(D,Q,T,ie,at),me=new l1(D,je,He),de=new Jg(ze),pe=new Pb(w,L,Ae,je,ie,de),Te=new $b(w,ze),Pe=new Db,fe=new kb(Ae),z=new qg(w,L,xe,Me,m,c),Ce=new Vb(w,Me,je),we=new Qb(D,at,je,xe),ue=new jg(D,Ae,at),Le=new o1(D,Ae,at),at.programs=pe.programs,w.capabilities=je,w.extensions=Ae,w.properties=ze,w.renderLists=Pe,w.shadowMap=Ce,w.state=xe,w.info=at}M!==gn&&(R=new f1(M,t.width,t.height,o,i,r));const ge=new Yb(w,D);this.xr=ge,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const A=Ae.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Ae.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(A){A!==void 0&&(ne=A,this.setSize($,K,!1))},this.getSize=function(A){return A.set($,K)},this.setSize=function(A,W,ae=!0){if(ge.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}$=A,K=W,t.width=Math.floor(A*ne),t.height=Math.floor(W*ne),ae===!0&&(t.style.width=A+"px",t.style.height=W+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,W)},this.getDrawingBufferSize=function(A){return A.set($*ne,K*ne).floor()},this.setDrawingBufferSize=function(A,W,ae){$=A,K=W,ne=ae,t.width=Math.floor(A*ae),t.height=Math.floor(W*ae),this.setViewport(0,0,A,W)},this.setEffects=function(A){if(M===gn){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let W=0;W<A.length;W++)if(A[W].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(G)},this.getViewport=function(A){return A.copy(le)},this.setViewport=function(A,W,ae,ee){A.isVector4?le.set(A.x,A.y,A.z,A.w):le.set(A,W,ae,ee),xe.viewport(G.copy(le).multiplyScalar(oe()).round())},this.getScissor=function(A){return A.copy(ye)},this.setScissor=function(A,W,ae,ee){A.isVector4?ye.set(A.x,A.y,A.z,A.w):ye.set(A,W,ae,ee),xe.scissor(Z.copy(ye).multiplyScalar(oe()).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(A){xe.setScissorTest(Ye=A)},this.setOpaqueSort=function(A){he=A},this.setTransparentSort=function(A){ve=A},this.getClearColor=function(A){return A.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(A=!0,W=!0,ae=!0){let ee=0;if(A){let te=!1;if(q!==null){const Fe=q.texture.format;te=g.has(Fe)}if(te){const Fe=q.texture.type,We=p.has(Fe),Ie=z.getClearColor(),Ge=z.getClearAlpha(),Ke=Ie.r,it=Ie.g,ft=Ie.b;We?(x[0]=Ke,x[1]=it,x[2]=ft,x[3]=Ge,D.clearBufferuiv(D.COLOR,0,x)):(v[0]=Ke,v[1]=it,v[2]=ft,v[3]=Ge,D.clearBufferiv(D.COLOR,0,v))}else ee|=D.COLOR_BUFFER_BIT}W&&(ee|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(ee|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&D.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),C=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),z.dispose(),Pe.dispose(),fe.dispose(),He.dispose(),ze.dispose(),L.dispose(),Me.dispose(),Q.dispose(),ie.dispose(),we.dispose(),pe.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",fi),ge.removeEventListener("sessionend",Fn),Un.stop()};function Ue(A){A.preventDefault(),Ma("WebGLRenderer: Context Lost."),P=!0}function Ve(){Ma("WebGLRenderer: Context Restored."),P=!1;const A=at.autoReset,W=Ce.enabled,ae=Ce.autoUpdate,ee=Ce.needsUpdate,te=Ce.type;Ne(),at.autoReset=A,Ce.enabled=W,Ce.autoUpdate=ae,Ce.needsUpdate=ee,Ce.type=te}function Se(A){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function rt(A){const W=A.target;W.removeEventListener("dispose",rt),mt(W)}function mt(A){Bt(A),ze.remove(A)}function Bt(A){const W=ze.get(A).programs;W!==void 0&&(W.forEach(function(ae){pe.releaseProgram(ae)}),A.isShaderMaterial&&pe.releaseShaderCache(A))}this.renderBufferDirect=function(A,W,ae,ee,te,Fe){W===null&&(W=j);const We=te.isMesh&&te.matrixWorld.determinantAffine()<0,Ie=mf(A,W,ae,ee,te);xe.setMaterial(ee,We);let Ge=ae.index,Ke=1;if(ee.wireframe===!0){if(Ge=Q.getWireframeAttribute(ae),Ge===void 0)return;Ke=2}const it=ae.drawRange,ft=ae.attributes.position;let qe=it.start*Ke,dt=(it.start+it.count)*Ke;Fe!==null&&(qe=Math.max(qe,Fe.start*Ke),dt=Math.min(dt,(Fe.start+Fe.count)*Ke)),Ge!==null?(qe=Math.max(qe,0),dt=Math.min(dt,Ge.count)):ft!=null&&(qe=Math.max(qe,0),dt=Math.min(dt,ft.count));const Ot=dt-qe;if(Ot<0||Ot===1/0)return;ie.setup(te,ee,Ie,ae,Ge);let Et,St=ue;if(Ge!==null&&(Et=T.get(Ge),St=Le,St.setIndex(Et)),te.isMesh)ee.wireframe===!0?(xe.setLineWidth(ee.wireframeLinewidth*oe()),St.setMode(D.LINES)):St.setMode(D.TRIANGLES);else if(te.isLine){let en=ee.linewidth;en===void 0&&(en=1),xe.setLineWidth(en*oe()),te.isLineSegments?St.setMode(D.LINES):te.isLineLoop?St.setMode(D.LINE_LOOP):St.setMode(D.LINE_STRIP)}else te.isPoints?St.setMode(D.POINTS):te.isSprite&&St.setMode(D.TRIANGLES);if(te.isBatchedMesh)if(Ae.get("WEBGL_multi_draw"))St.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{const en=te._multiDrawStarts,Xe=te._multiDrawCounts,cn=te._multiDrawCount,xt=Ge?T.get(Ge).bytesPerElement:1,Wi=ze.get(ee).currentProgram.getUniforms();for(let tn=0;tn<cn;tn++)Wi.setValue(D,"_gl_DrawID",tn),St.render(en[tn]/xt,Xe[tn])}else if(te.isInstancedMesh)St.renderInstances(qe,Ot,te.count);else if(ae.isInstancedBufferGeometry){const en=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Xe=Math.min(ae.instanceCount,en);St.renderInstances(qe,Ot,Xe)}else St.render(qe,Ot)};function _t(A,W,ae,ee){C!==null&&A.isNodeMaterial&&C.setObject(ee,A),Ee===!0&&de.setState(A,ae,!1),A.transparent===!0&&A.side===Qt&&A.forceSinglePass===!1?(A.side=xn,A.needsUpdate=!0,Qn(A,W,ee),A.side=Gi,A.needsUpdate=!0,Qn(A,W,ee),A.side=Qt):Qn(A,W,ee)}this.compile=function(A,W,ae=null){ae===null&&(ae=A),C!==null&&C.renderStart(A,W,ae),E=fe.get(ae),E.init(W),y.push(E),ae.traverseVisible(function(te){te.isLight&&te.layers.test(W.layers)&&(E.pushLight(te),te.castShadow&&E.pushShadow(te))}),A!==ae&&A.traverseVisible(function(te){te.isLight&&te.layers.test(W.layers)&&(E.pushLight(te),te.castShadow&&E.pushShadow(te))}),E.setupLights(),C!==null&&C.updateLights(E.state.lightsArray),ke=this.localClippingEnabled,Ee=de.init(this.clippingPlanes,ke),Ee===!0&&de.setGlobalState(this.clippingPlanes,W),C!==null&&Ce.render(E.state.shadowsArray,ae,W);const ee=new Set;return A.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;const Fe=te.material;if(Fe)if(Array.isArray(Fe))for(let We=0;We<Fe.length;We++){const Ie=Fe[We];_t(Ie,ae,W,te),ee.add(Ie)}else _t(Fe,ae,W,te),ee.add(Fe)}),E=y.pop(),C!==null&&C.renderEnd(),ee},this.compileAsync=function(A,W,ae=null){const ee=this.compile(A,W,ae);return new Promise(te=>{function Fe(){if(ee.forEach(function(We){const Ge=ze.get(We).currentProgram;(Ge===void 0||Ge.isReady())&&ee.delete(We)}),ee.size===0){te(A);return}setTimeout(Fe,10)}Ae.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let yn=null;function In(A){yn&&yn(A)}function fi(){Un.stop()}function Fn(){Un.start()}const Un=new Wu;Un.setAnimationLoop(In),typeof self<"u"&&Un.setContext(self),this.setAnimationLoop=function(A){yn=A,ge.setAnimationLoop(A),A===null?Un.stop():Un.start()},ge.addEventListener("sessionstart",fi),ge.addEventListener("sessionend",Fn),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;C!==null&&C.renderStart(A,W);const ae=ge.enabled===!0&&ge.isPresenting===!0,ee=R!==null&&(q===null||ae)&&R.begin(w,q);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(W),W=ge.getCamera()),A.isScene===!0&&A.onBeforeRender(w,A,W,q),E=fe.get(A,y.length),E.init(W),E.state.textureUnits=He.getTextureUnits(),y.push(E),Re.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?_e.setFromArrayCamera(W):ce.setFromProjectionMatrix(Re,Wn,W.reversedDepth),ke=this.localClippingEnabled,Ee=de.init(this.clippingPlanes,ke),S=Pe.get(A,b.length),S.init(),b.push(S),this.info.render.frame++,ge.enabled===!0&&ge.isPresenting===!0){const We=w.xr.getDepthSensingMesh();We!==null&&pn(We,W,-1/0,w.sortObjects)}pn(A,W,0,w.sortObjects),S.finish(),C!==null&&C.updateLights(E.state.lightsArray),w.sortObjects===!0&&S.sort(he,ve),se=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,se&&z.addToRenderList(S,A),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&de.beginShadows();const te=E.state.shadowsArray;if(Ce.render(te,A,W),Ee===!0&&de.endShadows(),(ee&&R.hasRenderPass())===!1){const We=S.opaque,Ie=S.transmissive;if(E.setupLights(),W.isArrayCamera){const Ge=W.cameras;if(Ie.length>0)for(let Ke=0,it=Ge.length;Ke<it;Ke++){const ft=Ge[Ke];on(We,Ie,A,ft)}se&&z.render(A);for(let Ke=0,it=Ge.length;Ke<it;Ke++){const ft=Ge[Ke];mn(S,A,ft,ft.viewport)}}else Ie.length>0&&on(We,Ie,A,W),se&&z.render(A),mn(S,A,W)}q!==null&&O===0&&(He.updateMultisampleRenderTarget(q),He.updateRenderTargetMipmap(q)),ee&&R.end(w),A.isScene===!0&&A.onAfterRender(w,A,W),ie.resetDefaultState(),I=-1,H=null,y.pop(),y.length>0?(E=y[y.length-1],He.setTextureUnits(E.state.textureUnits),Ee===!0&&de.setGlobalState(w.clippingPlanes,E.state.camera)):E=null,b.pop(),b.length>0?S=b[b.length-1]:S=null,C!==null&&C.renderEnd()};function pn(A,W,ae,ee){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)ae=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){const We=W.isArrayCamera?_e:ce;if(!A.frustumCulled||A.intersectsFrustum(We)){ee&&F.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Re);const Ie=Me.update(A),Ge=A.material;Ge.visible&&S.push(A,Ie,Ge,ae,F.z,null,W)}}else if(A.isMesh||A.isLine||A.isPoints){const We=W.isArrayCamera?_e:ce;if(!A.frustumCulled||A.intersectsFrustum(We)){const Ie=Me.update(A),Ge=A.material;if(ee&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),F.copy(A.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),F.copy(Ie.boundingSphere.center)),F.applyMatrix4(A.matrixWorld).applyMatrix4(Re)),Array.isArray(Ge)){const Ke=Ie.groups;for(let it=0,ft=Ke.length;it<ft;it++){const qe=Ke[it],dt=Ge[qe.materialIndex];dt&&dt.visible&&S.push(A,Ie,dt,ae,F.z,qe,W)}}else Ge.visible&&S.push(A,Ie,Ge,ae,F.z,null,W)}}}const Fe=A.children;for(let We=0,Ie=Fe.length;We<Ie;We++)pn(Fe[We],W,ae,ee)}function mn(A,W,ae,ee){const{opaque:te,transmissive:Fe,transparent:We}=A;E.setupLightsView(ae),Ee===!0&&de.setGlobalState(w.clippingPlanes,ae),ee&&xe.viewport(G.copy(ee)),te.length>0&&It(te,W,ae),Fe.length>0&&It(Fe,W,ae),We.length>0&&It(We,W,ae),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function on(A,W,ae,ee){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[ee.id]===void 0){const qe=Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[ee.id]=new vn(1,1,{generateMipmaps:!0,type:qe?Nn:gn,minFilter:oi,samples:Math.max(4,je.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}const Fe=E.state.transmissionRenderTarget[ee.id],We=ee.viewport||G;Fe.setSize(We.z*w.transmissionResolutionScale,We.w*w.transmissionResolutionScale);const Ie=w.getRenderTarget(),Ge=w.getActiveCubeFace(),Ke=w.getActiveMipmapLevel();w.setRenderTarget(Fe),w.getClearColor(X),J=w.getClearAlpha(),J<1&&w.setClearColor(16777215,.5),w.clear(),se&&z.render(ae);const it=w.toneMapping;w.toneMapping=Si;const ft=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),E.setupLightsView(ee),Ee===!0&&de.setGlobalState(w.clippingPlanes,ee),It(A,ae,ee),He.updateMultisampleRenderTarget(Fe),He.updateRenderTargetMipmap(Fe),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let dt=0,Ot=W.length;dt<Ot;dt++){const Et=W[dt],{object:St,geometry:en,material:Xe,group:cn}=Et;if(Xe.side===Qt&&St.layers.test(ee.layers)){const xt=Xe.side;Xe.side=xn,Xe.needsUpdate=!0,On(St,ae,ee,en,Xe,cn),Xe.side=xt,Xe.needsUpdate=!0,qe=!0}}qe===!0&&(He.updateMultisampleRenderTarget(Fe),He.updateRenderTargetMipmap(Fe))}w.setRenderTarget(Ie,Ge,Ke),w.setClearColor(X,J),ft!==void 0&&(ee.viewport=ft),w.toneMapping=it}function It(A,W,ae){const ee=W.isScene===!0?W.overrideMaterial:null;for(let te=0,Fe=A.length;te<Fe;te++){const We=A[te],{object:Ie,geometry:Ge,group:Ke}=We;let it=We.material;it.allowOverride===!0&&ee!==null&&(it=ee),Ie.layers.test(ae.layers)&&On(Ie,W,ae,Ge,it,Ke)}}function On(A,W,ae,ee,te,Fe){C!==null&&te.isNodeMaterial&&C.setObject(A,te),A.onBeforeRender(w,W,ae,ee,te,Fe),A.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),te.onBeforeRender(w,W,ae,ee,A,Fe),te.transparent===!0&&te.side===Qt&&te.forceSinglePass===!1?(te.side=xn,te.needsUpdate=!0,w.renderBufferDirect(ae,W,ee,te,A,Fe),te.side=Gi,te.needsUpdate=!0,w.renderBufferDirect(ae,W,ee,te,A,Fe),te.side=Qt):w.renderBufferDirect(ae,W,ee,te,A,Fe),A.onAfterRender(w,W,ae,ee,te,Fe)}function Vi(A){let W=0;for(const ae of A)ae.texture!==null&&W++;return W}function Qn(A,W,ae){W.isScene!==!0&&(W=j);const ee=ze.get(A),te=E.state.lights,Fe=E.state.shadowsArray,We=te.state.version,Ie=pe.getParameters(A,te.state,Fe,W,ae,E.state.lightProbeGridArray),Ge=pe.getProgramCacheKey(Ie);let Ke=ee.programs;ee.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?W.environment:null,ee.fog=W.fog;const it=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ee.envMap=L.get(A.envMap||ee.environment,it),ee.envMapRotation=ee.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,Ke===void 0&&(A.addEventListener("dispose",rt),Ke=new Map,ee.programs=Ke,ee.programVariants=new Map);let ft=Ke.get(Ge);if(ft!==void 0){if(ee.currentProgram===ft&&ee.lightsStateVersion===We)return il(A,Ie),ft}else Ie.uniforms=pe.getUniforms(A),C!==null&&A.isNodeMaterial&&C.build(A,ae,Ie),A.onBeforeCompile(Ie,w),ft=pe.acquireProgram(Ie,Ge),Ke.set(Ge,ft),ee.uniforms=Ie.uniforms;const qe=ee.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(qe.clippingPlanes=de.uniform),il(A,Ie),ee.needsLights=bf(A),ee.lightsStateVersion=We,ee.needsLights&&(qe.ambientLightColor.value=te.state.ambient,qe.lightProbe.value=te.state.probe,qe.sunLights.value=te.state.sun,qe.sunLightShadows.value=te.state.sunShadow,qe.directionalLights.value=te.state.directional,qe.directionalLightShadows.value=te.state.directionalShadow,qe.spotLights.value=te.state.spot,qe.spotLightShadows.value=te.state.spotShadow,qe.rectAreaLights.value=te.state.rectArea,qe.ltc_1.value=te.state.rectAreaLTC1,qe.ltc_2.value=te.state.rectAreaLTC2,qe.pointLights.value=te.state.point,qe.pointLightShadows.value=te.state.pointShadow,qe.hemisphereLights.value=te.state.hemi,qe.sunShadowMatrix.value=te.state.sunShadowMatrix,qe.sunShadowCascade.value=te.state.sunShadowCascade,qe.directionalShadowMatrix.value=te.state.directionalShadowMatrix,qe.spotLightMatrix.value=te.state.spotLightMatrix,qe.spotLightMap.value=te.state.spotLightMap,qe.pointShadowMatrix.value=te.state.pointShadowMatrix),ee.numLightProbeGrids=Vi(E.state.lightProbeGridArray),ee.currentProgram=ft,ee.uniformsList=null,ft}function pf(A,W,ae,ee,te){const Fe=ze.get(A),We=Fe.currentProgram.id+","+ee+","+te;let Ie=Fe.programVariants.get(We);return Ie===void 0?(Ie=Qn(A,W,ae),Fe.programVariants.set(We,Ie)):(Fe.currentProgram=Ie,Fe.uniformsList=null,Fe.outputColorSpace=ee,Fe.toneMapping=te),Ie}function nl(A){if(A.uniformsList===null){const W=A.currentProgram.getUniforms();A.uniformsList=fa.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function il(A,W){const ae=ze.get(A);ae.outputColorSpace=W.outputColorSpace,ae.batching=W.batching,ae.batchingColor=W.batchingColor,ae.instancing=W.instancing,ae.instancingColor=W.instancingColor,ae.instancingMorph=W.instancingMorph,ae.skinning=W.skinning,ae.morphTargets=W.morphTargets,ae.morphNormals=W.morphNormals,ae.morphColors=W.morphColors,ae.morphTargetsCount=W.morphTargetsCount,ae.numClippingPlanes=W.numClippingPlanes,ae.numIntersection=W.numClipIntersection,ae.vertexAlphas=W.vertexAlphas,ae.vertexTangents=W.vertexTangents,ae.toneMapping=W.toneMapping}function mf(A,W,ae,ee,te){W.isScene!==!0&&(W=j),He.resetTextureUnits();const Fe=W.fog,We=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?W.environment:null,Ie=q===null?w.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ut.workingColorSpace,Ge=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,Ke=L.get(ee.envMap||We,Ge),it=ee.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,ft=!!ae.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),qe=!!ae.morphAttributes.position,dt=!!ae.morphAttributes.normal,Ot=!!ae.morphAttributes.color;let Et=Si;ee.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Et=w.toneMapping);const St=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,en=St!==void 0?St.length:0,Xe=ze.get(ee),cn=E.state.lights;if(Ee===!0&&(ke===!0||A!==H)){const Pt=A===H&&ee.id===I;de.setState(ee,A,Pt)}let xt=!1,Wi=!1;ee.version===Xe.__version?Xe.needsLights&&Xe.lightsStateVersion!==cn.state.version||te.isBatchedMesh&&Xe.batching===!1||!te.isBatchedMesh&&Xe.batching===!0||te.isBatchedMesh&&Xe.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&Xe.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&Xe.instancing===!1||!te.isInstancedMesh&&Xe.instancing===!0||te.isSkinnedMesh&&Xe.skinning===!1||!te.isSkinnedMesh&&Xe.skinning===!0||te.isInstancedMesh&&Xe.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&Xe.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&Xe.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&Xe.instancingMorph===!1&&te.morphTexture!==null||Xe.envMap!==Ke||ee.fog===!0&&Xe.fog!==Fe||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==de.numPlanes||Xe.numIntersection!==de.numIntersection)||Xe.vertexAlphas!==it||Xe.vertexTangents!==ft||Xe.morphTargets!==qe||Xe.morphNormals!==dt||Xe.morphColors!==Ot||Xe.morphTargetsCount!==en||Xe.numLightProbeGrids!==Vi(E.state.lightProbeGridArray)?xt=!0:(Xe.outputColorSpace!==Ie||Xe.toneMapping!==Et)&&(Wi=!0):(xt=!0,Xe.__version=ee.version);let tn=Xe.currentProgram;(xt===!0||Wi===!0)&&(tn=Wi===!0?pf(ee,W,te,Ie,Et):Qn(ee,W,te),C&&ee.isNodeMaterial&&C.onUpdateProgram(ee,tn,Xe));let Pr=!1,wi=!1,qi=!1;const gt=tn.getUniforms(),Zt=Xe.uniforms;if(xe.useProgram(tn.program)&&(Pr=!0,wi=!0,qi=!0),ee.id!==I&&(I=ee.id,wi=!0),Pr||H!==A){xe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),gt.setValue(D,"projectionMatrix",A.projectionMatrix),gt.setValue(D,"viewMatrix",A.matrixWorldInverse);const Xt=gt.map.cameraPosition;Xt!==void 0&&Xt.setValue(D,$e.setFromMatrixPosition(A.matrixWorld)),je.logarithmicDepthBuffer&&gt.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&gt.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),H!==A&&(H=A,wi=!0,qi=!0)}if(Xe.needsLights&&(cn.state.sunShadowMap.length>0&&gt.setValue(D,"sunShadowMap",cn.state.sunShadowMap,He),cn.state.directionalShadowMap.length>0&&gt.setValue(D,"directionalShadowMap",cn.state.directionalShadowMap,He),cn.state.spotShadowMap.length>0&&gt.setValue(D,"spotShadowMap",cn.state.spotShadowMap,He),cn.state.pointShadowMap.length>0&&gt.setValue(D,"pointShadowMap",cn.state.pointShadowMap,He)),te.isSkinnedMesh){gt.setOptional(D,te,"bindMatrix"),gt.setOptional(D,te,"bindMatrixInverse");const Pt=te.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),gt.setValue(D,"boneTexture",Pt.boneTexture,He))}te.isBatchedMesh&&(gt.setOptional(D,te,"batchingTexture"),gt.setValue(D,"batchingTexture",te._matricesTexture,He),gt.setOptional(D,te,"batchingIdTexture"),gt.setValue(D,"batchingIdTexture",te._indirectTexture,He),gt.setOptional(D,te,"batchingColorTexture"),te._colorsTexture!==null&&gt.setValue(D,"batchingColorTexture",te._colorsTexture,He));const kn=ae.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&me.update(te,ae,tn),(wi||Xe.receiveShadow!==te.receiveShadow)&&(Xe.receiveShadow=te.receiveShadow,gt.setValue(D,"receiveShadow",te.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&W.environment!==null&&(Zt.envMapIntensity.value=W.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=tx()),wi){if(gt.setValue(D,"toneMappingExposure",w.toneMappingExposure),Xe.needsLights&&gf(Zt,qi),Fe&&ee.fog===!0&&Te.refreshFogUniforms(Zt,Fe),Te.refreshMaterialUniforms(Zt,ee,ne,K,E.state.transmissionRenderTarget[A.id]),Xe.needsLights&&Xe.numLightProbeGrids>0){const Pt=_;let Xt=0;for(const di of E.state.lightProbeGridArray)di.texture!==null&&(Pt.textures[Xt]=di.texture,Pt.min[Xt]=di.boundingBox.min,Pt.max[Xt]=di.boundingBox.max,Pt.resolution[Xt]=di.resolution,Xt++);for(const di in Pt)Pt[di].length=Xt;Zt.probesSH.value=Pt.textures,Zt.probesMin.value=Pt.min,Zt.probesMax.value=Pt.max,Zt.probesResolution.value=Pt.resolution}fa.upload(D,nl(Xe),Zt,He)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(fa.upload(D,nl(Xe),Zt,He),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&gt.setValue(D,"center",te.center),gt.setValue(D,"modelViewMatrix",te.modelViewMatrix),gt.setValue(D,"normalMatrix",te.normalMatrix),gt.setValue(D,"modelMatrix",te.matrixWorld),ee.uniformsGroups!==void 0){const Pt=ee.uniformsGroups;for(let Xt=0,di=Pt.length;Xt<di;Xt++){const rl=Pt[Xt];we.update(rl,tn),we.bind(rl,tn)}}return tn}function gf(A,W){A.ambientLightColor.needsUpdate=W,A.lightProbe.needsUpdate=W,A.sunLights.needsUpdate=W,A.sunLightShadows.needsUpdate=W,A.directionalLights.needsUpdate=W,A.directionalLightShadows.needsUpdate=W,A.pointLights.needsUpdate=W,A.pointLightShadows.needsUpdate=W,A.spotLights.needsUpdate=W,A.spotLightShadows.needsUpdate=W,A.rectAreaLights.needsUpdate=W,A.hemisphereLights.needsUpdate=W}function bf(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(A,W,ae){const ee=ze.get(A);ee.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),ze.get(A.texture).__webglTexture=W,ze.get(A.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:ae,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,W){const ae=ze.get(A);ae.__webglFramebuffer=W,ae.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(A,W=0,ae=0){q=A,k=W,O=ae;let ee=null,te=!1,Fe=!1;if(A){const Ie=ze.get(A);if(Ie.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(D.FRAMEBUFFER,Ie.__webglFramebuffer),G.copy(A.viewport),Z.copy(A.scissor),re=A.scissorTest,xe.viewport(G),xe.scissor(Z),xe.setScissorTest(re),I=-1;return}else if(Ie.__webglFramebuffer===void 0)He.setupRenderTarget(A);else if(Ie.__hasExternalTextures)He.rebindTextures(A,ze.get(A.texture).__webglTexture,ze.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const it=A.depthTexture;if(Ie.__boundDepthTexture!==it){if(it!==null&&ze.has(it)&&(A.width!==it.image.width||A.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(A)}}const Ge=A.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Fe=!0);const Ke=ze.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ke[W])?ee=Ke[W][ae]:ee=Ke[W],te=!0):A.samples>0&&He.useMultisampledRTT(A)===!1?ee=ze.get(A).__webglMultisampledFramebuffer:Array.isArray(Ke)?ee=Ke[ae]:ee=Ke,G.copy(A.viewport),Z.copy(A.scissor),re=A.scissorTest}else G.copy(le).multiplyScalar(ne).floor(),Z.copy(ye).multiplyScalar(ne).floor(),re=Ye;if(ae!==0&&(ee=B),xe.bindFramebuffer(D.FRAMEBUFFER,ee)&&xe.drawBuffers(A,ee),xe.viewport(G),xe.scissor(Z),xe.setScissorTest(re),te){const Ie=ze.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ie.__webglTexture,ae)}else if(Fe){const Ie=W;for(let Ge=0;Ge<A.textures.length;Ge++){const Ke=ze.get(A.textures[Ge]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ge,Ke.__webglTexture,ae,Ie)}}else if(A!==null&&ae!==0){const Ie=ze.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ie.__webglTexture,ae)}I=-1};function sl(A){const W=ze.get(A);return(W.__readFormat!==A.format||W.__readType!==A.type)&&(W.__readFormat=A.format,W.__readType=A.type,W.__formatReadable=je.textureFormatReadable(A.format),W.__typeReadable=je.textureTypeReadable(A.type)),W}this.readRenderTargetPixels=function(A,W,ae,ee,te,Fe,We,Ie=0){if(!(A&&A.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=ze.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&We!==void 0&&(Ge=Ge[We],Array.isArray(Ge)&&(Ge=Ge[0])),Ge){xe.bindFramebuffer(D.FRAMEBUFFER,Ge);try{const Ke=A.textures[Ie],it=Ke.format,ft=Ke.type;A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ie);const qe=sl(Ke);if(qe.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=A.width-ee&&ae>=0&&ae<=A.height-te&&D.readPixels(W,ae,ee,te,Y.convert(it),Y.convert(ft),Fe)}finally{const Ke=q!==null?ze.get(q).__webglFramebuffer:null;xe.bindFramebuffer(D.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(A,W,ae,ee,te,Fe,We,Ie=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=ze.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&We!==void 0&&(Ge=Ge[We],Array.isArray(Ge)&&(Ge=Ge[0])),Ge)if(W>=0&&W<=A.width-ee&&ae>=0&&ae<=A.height-te){xe.bindFramebuffer(D.FRAMEBUFFER,Ge);const Ke=A.textures[Ie],it=Ke.format,ft=Ke.type;A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ie);const qe=sl(Ke);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const dt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,dt),D.bufferData(D.PIXEL_PACK_BUFFER,Fe.byteLength,D.STREAM_READ),D.readPixels(W,ae,ee,te,Y.convert(it),Y.convert(ft),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);const Ot=q!==null?ze.get(q).__webglFramebuffer:null;xe.bindFramebuffer(D.FRAMEBUFFER,Ot);const Et=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await nd(D,Et,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,dt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Fe),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(dt),D.deleteSync(Et),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,W=null,ae=0){const ee=Math.pow(2,-ae),te=Math.floor(A.image.width*ee),Fe=Math.floor(A.image.height*ee),We=W!==null?W.x:0,Ie=W!==null?W.y:0;He.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,ae,0,0,We,Ie,te,Fe),xe.unbindTexture()},this.copyTextureToTexture=function(A,W,ae=null,ee=null,te=0,Fe=0){let We,Ie,Ge,Ke,it,ft,qe,dt,Ot;const Et=A.isCompressedTexture?A.mipmaps[Fe]:A.image;if(ae!==null)We=ae.max.x-ae.min.x,Ie=ae.max.y-ae.min.y,Ge=ae.isBox3?ae.max.z-ae.min.z:1,Ke=ae.min.x,it=ae.min.y,ft=ae.isBox3?ae.min.z:0;else{const gt=Math.pow(2,-te);We=Math.floor(Et.width*gt),Ie=Math.floor(Et.height*gt),A.isDataArrayTexture?Ge=Et.depth:A.isData3DTexture?Ge=Math.floor(Et.depth*gt):Ge=1,Ke=0,it=0,ft=0}ee!==null?(qe=ee.x,dt=ee.y,Ot=ee.z):(qe=0,dt=0,Ot=0);const St=Y.convert(W.format),en=Y.convert(W.type);let Xe;W.isData3DTexture?(He.setTexture3D(W,0),Xe=D.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(He.setTexture2DArray(W,0),Xe=D.TEXTURE_2D_ARRAY):(He.setTexture2D(W,0),Xe=D.TEXTURE_2D),xe.activeTexture(D.TEXTURE0),xe.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,W.flipY),xe.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),xe.pixelStorei(D.UNPACK_ALIGNMENT,W.unpackAlignment);const cn=xe.getParameter(D.UNPACK_ROW_LENGTH),xt=xe.getParameter(D.UNPACK_IMAGE_HEIGHT),Wi=xe.getParameter(D.UNPACK_SKIP_PIXELS),tn=xe.getParameter(D.UNPACK_SKIP_ROWS),Pr=xe.getParameter(D.UNPACK_SKIP_IMAGES);xe.pixelStorei(D.UNPACK_ROW_LENGTH,Et.width),xe.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Et.height),xe.pixelStorei(D.UNPACK_SKIP_PIXELS,Ke),xe.pixelStorei(D.UNPACK_SKIP_ROWS,it),xe.pixelStorei(D.UNPACK_SKIP_IMAGES,ft);const wi=A.isDataArrayTexture||A.isData3DTexture,qi=W.isDataArrayTexture||W.isData3DTexture;if(A.isDepthTexture){const gt=ze.get(A),Zt=ze.get(W),kn=ze.get(gt.__renderTarget),Pt=ze.get(Zt.__renderTarget);xe.bindFramebuffer(D.READ_FRAMEBUFFER,kn.__webglFramebuffer),xe.bindFramebuffer(D.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Xt=0;Xt<Ge;Xt++)wi&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ze.get(A).__webglTexture,te,ft+Xt),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ze.get(W).__webglTexture,Fe,Ot+Xt)),D.blitFramebuffer(Ke,it,Ke+We,it+Ie,qe,dt,qe+We,dt+Ie,D.DEPTH_BUFFER_BIT,D.NEAREST);xe.bindFramebuffer(D.READ_FRAMEBUFFER,null),xe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(te!==0||A.isRenderTargetTexture||ze.has(A)){const gt=ze.get(A),Zt=ze.get(W);xe.bindFramebuffer(D.READ_FRAMEBUFFER,N),xe.bindFramebuffer(D.DRAW_FRAMEBUFFER,U);for(let kn=0;kn<Ge;kn++)wi?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,gt.__webglTexture,te,ft+kn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,gt.__webglTexture,te),qi?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Zt.__webglTexture,Fe,Ot+kn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Zt.__webglTexture,Fe),te!==0?D.blitFramebuffer(Ke,it,Ke+We,it+Ie,qe,dt,qe+We,dt+Ie,D.COLOR_BUFFER_BIT,D.NEAREST):qi?D.copyTexSubImage3D(Xe,Fe,qe,dt,Ot+kn,Ke,it,We,Ie):D.copyTexSubImage2D(Xe,Fe,qe,dt,Ke,it,We,Ie);xe.bindFramebuffer(D.READ_FRAMEBUFFER,null),xe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else qi?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(Xe,Fe,qe,dt,Ot,We,Ie,Ge,St,en,Et.data):W.isCompressedArrayTexture?D.compressedTexSubImage3D(Xe,Fe,qe,dt,Ot,We,Ie,Ge,St,Et.data):D.texSubImage3D(Xe,Fe,qe,dt,Ot,We,Ie,Ge,St,en,Et):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Fe,qe,dt,We,Ie,St,en,Et.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Fe,qe,dt,Et.width,Et.height,St,Et.data):D.texSubImage2D(D.TEXTURE_2D,Fe,qe,dt,We,Ie,St,en,Et);xe.pixelStorei(D.UNPACK_ROW_LENGTH,cn),xe.pixelStorei(D.UNPACK_IMAGE_HEIGHT,xt),xe.pixelStorei(D.UNPACK_SKIP_PIXELS,Wi),xe.pixelStorei(D.UNPACK_SKIP_ROWS,tn),xe.pixelStorei(D.UNPACK_SKIP_IMAGES,Pr),Fe===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&D.generateMipmap(Xe),xe.unbindTexture()},this.initRenderTarget=function(A){ze.get(A).__webglFramebuffer===void 0&&He.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?He.setTextureCube(A,0):A.isData3DTexture?He.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?He.setTexture2DArray(A,0):He.setTexture2D(A,0),xe.unbindTexture()},this.resetState=function(){k=0,O=0,q=null,xe.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}}function Ph(s,e){if(e===Vf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===cc||e===au){let t=s.getIndex();if(t===null){const r=[],a=s.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===cc)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function ix(s){const e=new Map,t=new Map,n=s.clone();return tf(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function tf(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)tf(s.children[n],e.children[n],t)}class sx extends Us{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new lx(t)}),this.register(function(t){return new hx(t)}),this.register(function(t){return new ux(t)}),this.register(function(t){return new _x(t)}),this.register(function(t){return new Mx(t)}),this.register(function(t){return new yx(t)}),this.register(function(t){return new dx(t)}),this.register(function(t){return new px(t)}),this.register(function(t){return new mx(t)}),this.register(function(t){return new gx(t)}),this.register(function(t){return new cx(t)}),this.register(function(t){return new bx(t)}),this.register(function(t){return new fx(t)}),this.register(function(t){return new vx(t)}),this.register(function(t){return new xx(t)}),this.register(function(t){return new ax(t)}),this.register(function(t){return new Ch(t,lt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ch(t,lt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Sx(t)})}load(e,t,n,i){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=lr.extractUrlBase(e);a=lr.resolveURL(l,this.path)}else a=lr.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Gu(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===nf){try{a[lt.KHR_BINARY_GLTF]=new Ex(e)}catch(h){i&&i(h);return}r=JSON.parse(a[lt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new Ox(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case lt.KHR_MATERIALS_UNLIT:a[h]=new ox;break;case lt.KHR_DRACO_MESH_COMPRESSION:a[h]=new Tx(r,this.dracoLoader);break;case lt.KHR_TEXTURE_TRANSFORM:a[h]=new wx;break;case lt.KHR_MESH_QUANTIZATION:a[h]=new Ax;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function rx(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Nt(s,e,t){const n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const lt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class ax{constructor(e){this.parser=e,this.name=lt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const u=new et(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],_n);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Zp(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new mc(u),l.distance=h;break;case"spot":l=new Vu(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),ii(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}}class ox{constructor(){this.name=lt.KHR_MATERIALS_UNLIT}getMaterialType(){return zi}extendParams(e,t,n){const i=[];e.color=new et(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],_n),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,$t))}return Promise.all(i)}}class cx{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=Nt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class lx{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){const n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new De(r,r)}return Promise.all(i)}}class hx{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){const n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}}class ux{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){const n=Nt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class fx{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){const n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}}class dx{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){const n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(t.sheenColor=new et(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],_n)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,$t)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}}class px{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){const n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}}class mx{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){const n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new et().setRGB(r[0],r[1],r[2],_n),Promise.all(i)}}class gx{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IOR}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){const n=Nt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class bx{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){const n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new et().setRGB(r[0],r[1],r[2],_n),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,$t)),Promise.all(i)}}class xx{constructor(e){this.parser=e,this.name=lt.EXT_MATERIALS_BUMP}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){const n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}}class vx{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){const n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}}class _x{constructor(e){this.parser=e,this.name=lt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class Mx{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}}class yx{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}}class Ch{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const c=i.byteOffset||0,l=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(d){return d.buffer}):a.ready.then(function(){const d=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(d),u,h,f,i.mode,i.filter),d})})}else return null}}class Sx{constructor(e){this.name=lt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==Pn.TRIANGLES&&l.mode!==Pn.TRIANGLE_STRIP&&l.mode!==Pn.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],c={};for(const l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(const m of h){const M=new Qe,g=new V,p=new Jt,x=new V(1,1,1),v=new Vd(m.geometry,m.material,f);for(let S=0;S<f;S++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,S),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,S),c.SCALE&&x.fromBufferAttribute(c.SCALE,S),v.setMatrixAt(S,M.compose(g,p,x));let _=null;for(const S in c)if(S==="_COLOR_0"){const E=c[S];v.instanceColor=new ya(E.array,E.itemSize,E.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(_===null){const b=v.geometry;_=new At,_.name=b.name;for(const y in b.attributes)_.setAttribute(y,b.attributes[y]);for(const y in b.morphAttributes)_.morphAttributes[y]=b.morphAttributes[y];b.index!==null&&_.setIndex(b.index),_.morphTargetsRelative=b.morphTargetsRelative;for(const y of b.groups)_.addGroup(y.start,y.count,y.materialIndex);b.boundingBox!==null&&(_.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(_.boundingSphere=b.boundingSphere.clone()),_.drawRange.start=b.drawRange.start,_.drawRange.count=b.drawRange.count,_.userData=Object.assign({},b.userData),v.geometry=_}const E=c[S];_.setAttribute(S,new ya(E.array,E.itemSize,E.normalized))}Rt.prototype.copy.call(v,m),this.parser.assignFinalMaterial(v),d.push(v)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}}const nf="glTF",js=12,Lh={JSON:1313821514,BIN:5130562};class Ex{constructor(e){this.name=lt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,js),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==nf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-js,r=new DataView(e,js);let a=0;for(;a<i;){const o=r.getUint32(a,!0);a+=4;const c=r.getUint32(a,!0);if(a+=4,c===Lh.JSON){const l=new Uint8Array(e,js+a,o);this.content=n.decode(l)}else if(c===Lh.BIN){const l=js+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Tx{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=lt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(const u in a){const h=xc[u]||u.toLowerCase();o[h]=a[u]}for(const u in e.attributes){const h=xc[u]||u.toLowerCase();if(a[u]!==void 0){const f=n.accessors[e.attributes[u]],d=As[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(d){for(const m in d.attributes){const M=d.attributes[m],g=c[m];g!==void 0&&(M.normalized=g)}h(d)},o,l,_n,f)})})}}class wx{constructor(){this.name=lt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class Ax{constructor(){this.name=lt.KHR_MESH_QUANTIZATION}}class sf extends Ns{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=i-t,h=(n-t)/u,f=h*h,d=f*h,m=e*l,M=m-l,g=-2*d+3*f,p=d-f,x=1-g,v=p-f+h;for(let _=0;_!==o;_++){const S=a[M+_+o],E=a[M+_+c]*u,b=a[m+_+o],y=a[m+_]*u;r[_]=x*S+v*E+g*b+p*y}return r}}const Rx=new Jt;class Px extends sf{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return Rx.fromArray(r).normalize().toArray(r),r}}const Pn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},As={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Dh={9728:Gt,9729:zt,9984:Qh,9985:oa,9986:$s,9987:oi},Nh={33071:ai,33648:ba,10497:es},xo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},xc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Di={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Cx={CUBICSPLINE:void 0,LINEAR:pr,STEP:dr},vo={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Lx(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Ar({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Gi})),s.DefaultMaterial}function Yi(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ii(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Dx(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){const h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){const h=e[l];if(n){const f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;a.push(f)}if(i){const f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;o.push(f)}if(r){const f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){const u=l[0],h=l[1],f=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function Nx(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ix(s){let e;const t=s.extensions&&s.extensions[lt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+_o(t.attributes):e=s.indices+":"+_o(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+_o(s.targets[n]);return e}function _o(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function vc(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Fx(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Ux=new Qe;class Ox{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new rx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?(this.textureLoader=new Hu(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new $p(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Gu(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Yi(r,o,i),ii(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(a,o)=>{const c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(const[l,u]of a.children.entries())r(u,o.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[lt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,a){n.load(lr.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const a=xo[i.type],o=As[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new Vt(l,a,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],c=xo[i.type],l=As[i.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let M,g;if(d&&d!==h){const p=Math.floor(f/d),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let v=t.cache.get(x);v||(M=new l(o,p*d,i.count*d/u),v=new Id(M,d/u),t.cache.add(x,v)),g=new Gc(v,c,f%d/u,m)}else o===null?M=new l(i.count*c):M=new l(o,f,i.count*c),g=new Vt(M,c,m);if(i.sparse!==void 0){const p=xo.SCALAR,x=As[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,S=new x(a[1],v,i.sparse.count*p),E=new l(a[2],_,i.sparse.count*c);o!==null&&(g=new Vt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let b=0,y=S.length;b<y;b++){const R=S[b];if(g.setX(R,E[b*c]),c>=2&&g.setY(R,E[b*c+1]),c>=3&&g.setZ(R,E[b*c+2]),c>=4&&g.setW(R,E[b*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const i=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const f=(r.samplers||{})[a.sampler]||{};return u.magFilter=Dh[f.magFilter]||zt,u.minFilter=Dh[f.minFilter]||oi,u.wrapS=Nh[f.wrapS]||es,u.wrapT=Nh[f.wrapT]||es,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Gt&&u.minFilter!==zt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const a=i.images[e],o=self.URL||self.webkitURL;let c=a.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,m){t.parse(f,d,m)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(f){l=!0;const d=new Blob([f],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(f){return new Promise(function(d,m){let M=d;t.isImageBitmapLoader===!0&&(M=function(g){const p=new Ht(g);p.needsUpdate=!0,d(p)}),t.load(lr.resolveURL(f,r.path),M,void 0,m)})})}const h=u.then(function(f){return l===!0&&o.revokeObjectURL(c),ii(f,a),f.userData.mimeType=a.mimeType||Fx(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[lt.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[lt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=r.associations.get(a);a=r.extensions[lt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Su,ci.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Mu,ci.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Ar}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let a;const o={},c=r.extensions||{},l=[];if(c[lt.KHR_MATERIALS_UNLIT]){const h=i[lt.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,r,t))}else{const h=r.pbrMetallicRoughness||{};if(o.color=new et(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],_n),o.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,$t)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Qt);const u=r.alphaMode||vo.OPAQUE;if(u===vo.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===vo.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==zi&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new De(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==zi&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==zi){const h=r.emissiveFactor;o.emissive=new et().setRGB(h[0],h[1],h[2],_n)}return r.emissiveTexture!==void 0&&a!==zi&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,$t)),Promise.all(l).then(function(){const h=new a(o);return r.name&&(h.name=r.name),ii(h,r),t.associations.set(h,{materials:e}),r.extensions&&Yi(i,h,r),h})}createUniqueName(e){const t=yt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[lt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Ih(c,o,t)})}const a=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],u=Ix(l),h=i[u];if(h)a.push(h.promise);else{let f;l.extensions&&l.extensions[lt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Ih(new At,l,t),l.mode===Pn.TRIANGLE_STRIP?f=f.then(d=>Ph(d,au)):l.mode===Pn.TRIANGLE_FAN&&(f=f.then(d=>Ph(d,cc))),i[u]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){const u=a[c].material===void 0?Lx(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,m=u.length;d<m;d++){const M=u[d],g=a[d];let p;const x=l[d];if(g.mode===Pn.TRIANGLES||g.mode===Pn.TRIANGLE_STRIP||g.mode===Pn.TRIANGLE_FAN||g.mode===void 0){const v=r.isSkinnedMesh===!0,_=M.hasAttribute("skinIndex")&&M.hasAttribute("skinWeight");v&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=v&&_?new Bd(M,x):new Yt(M,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(g.mode===Pn.LINES)p=new yu(M,x);else if(g.mode===Pn.LINE_STRIP)p=new qc(M,x);else if(g.mode===Pn.LINE_LOOP)p=new qd(M,x);else if(g.mode===Pn.POINTS)p=new Eu(M,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&Nx(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ii(p,r),g.extensions&&Yi(i,p,g),t.assignFinalMaterial(p),h.push(p)}for(let d=0,m=h.length;d<m;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&Yi(i,h[0],r),h[0];const f=new qn;r.extensions&&Yi(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=h.length;d<m;d++)f.add(h[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Kt(du.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Sr(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ii(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),a=i,o=[],c=[];for(let l=0,u=a.length;l<u;l++){const h=a[l];if(h){o.push(h);const f=new Qe;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Vc(o,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){const d=i.channels[h],m=i.samplers[d.sampler],M=d.target,g=M.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,x=i.parameters!==void 0?i.parameters[m.output]:m.output;M.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",x)),l.push(m),u.push(M))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){const f=h[0],d=h[1],m=h[2],M=h[3],g=h[4],p=[];for(let v=0,_=f.length;v<_;v++){const S=f[v],E=d[v],b=m[v],y=M[v],R=g[v];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();const w=n._createAnimationTracks(S,E,b,y,R);if(w)for(let P=0;P<w.length;P++)p.push(w[P])}const x=new Bp(r,void 0,p);return ii(x,i),x})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){const u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Ux)});for(let d=0,m=h.length;d<m;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){const d=u.userData.pivot,m=h[0];u.pivot=new V().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new _u:l.length>1?u=new qn:l.length===1?u=l[0]:u=new Rt,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=a),ii(u,r),r.extensions&&Yi(n,u,r),r.matrix!==void 0){const h=new Qe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){const h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new qn;n.name&&(r.name=i.createUniqueName(n.name)),ii(r,n),n.extensions&&Yi(t,r,n);const a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,h=c.length;u<h;u++){const f=c[u];f.parent!==null?r.add(ix(f)):r.add(f)}const l=u=>{const h=new Map;for(const[f,d]of i.associations)(f instanceof ci||f instanceof Ht)&&h.set(f,d);return u.traverse(f=>{const d=i.associations.get(f);d!=null&&h.set(f,d)}),h};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const a=[],o=e.name?e.name:e.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}Di[r.path]===Di.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let u;switch(Di[r.path]){case Di.weights:u=Mr;break;case Di.rotation:u=yr;break;case Di.translation:case Di.scale:u=wa;break;default:n.itemSize===1?u=Mr:u=wa;break}const h=i.interpolation!==void 0?Cx[i.interpolation]:pr,f=this._getArrayFromAccessor(n);for(let d=0,m=c.length;d<m;d++){const M=new u(c[d]+"."+Di[r.path],t.array,f,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(M),a.push(M)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=vc(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof yr?Px:sf;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function kx(s,e,t){const n=e.attributes,i=new Jn;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new V(c[0],c[1],c[2]),new V(l[0],l[1],l[2])),o.normalized){const u=vc(As[o.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new V,c=new V;for(let l=0,u=r.length;l<u;l++){const h=r[l];if(h.POSITION!==void 0){const f=t.json.accessors[h.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){const M=vc(As[f.componentType]);c.multiplyScalar(M)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;const a=new hi;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function Ih(s,e,t){const n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(const a in n){const o=xc[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){const a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return ut.workingColorSpace!==_n&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ut.workingColorSpace}" not supported.`),ii(s,e),kx(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Dx(s,e.targets,t):s})}var zx=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(s),r,a=WebAssembly.instantiate(i,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var x=new Uint8Array(p.length),v=0;v<p.length;++v){var _=p.charCodeAt(v);x[v]=_>96?_-97:_>64?_-39:_+4}for(var S=0,v=0;v<p.length;++v)x[S++]=x[v]<60?n[x[v]]:(x[v]-60)*64+x[++v];return x.buffer.slice(0,S)}function c(p,x,v,_,S,E,b){var y=p.exports.sbrk,R=_+3&-4,w=y(R*S),P=y(E.length),C=new Uint8Array(p.exports.memory.buffer);C.set(E,P);var B=x(w,_,S,P,E.length);if(B==0&&b&&b(w,R,S),v.set(C.subarray(w,w+_*S)),y(w-y(0)),B!=0)throw new Error("Malformed buffer data: "+B)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],f=0;function d(p){var x={object:new Worker(p),pending:0,requests:{}};return x.object.onmessage=function(v){var _=v.data;x.pending-=_.count,x.requests[_.id][_.action](_.value),delete x.requests[_.id]},x}function m(p){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),v=new Blob([x],{type:"text/javascript"}),_=URL.createObjectURL(v),S=h.length;S<p;++S)h[S]=d(_);for(var S=p;S<h.length;++S)h[S].object.postMessage({});h.length=p,URL.revokeObjectURL(_)}function M(p,x,v,_,S){for(var E=h[0],b=1;b<h.length;++b)h[b].pending<E.pending&&(E=h[b]);return new Promise(function(y,R){var w=new Uint8Array(v),P=++f;E.pending+=p,E.requests[P]={resolve:y,reject:R},E.object.postMessage({id:P,count:p,size:x,source:w,mode:_,filter:S},[w.buffer])})}function g(p){var x=p.data;self.ready.then(function(v){if(!x.id)return self.close();try{var _=new Uint8Array(x.count*x.size);c(v,v.exports[x.mode],_,x.count,x.size,x.source,v.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:_},[_.buffer])}catch(S){self.postMessage({id:x.id,count:x.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,x,v,_,S){c(r,r.exports.meshopt_decodeVertexBuffer,p,x,v,_,r.exports[l[S]])},decodeIndexBuffer:function(p,x,v,_){c(r,r.exports.meshopt_decodeIndexBuffer,p,x,v,_)},decodeIndexSequence:function(p,x,v,_){c(r,r.exports.meshopt_decodeIndexSequence,p,x,v,_)},decodeGltfBuffer:function(p,x,v,_,S,E){c(r,r.exports[u[S]],p,x,v,_,r.exports[l[E]])},decodeGltfBufferAsync:function(p,x,v,_,S){return h.length>0?M(p,x,v,u[_],l[S]):a.then(function(){var E=new Uint8Array(p*x);return c(r,r.exports[u[_]],E,p,x,v,r.exports[l[S]]),E})}}})();const Ks=new V;function An(s,e,t,n,i,r){const a=2*Math.PI*i/4,o=Math.max(r-2*i,0),c=Math.PI/4;Ks.copy(e),Ks[n]=0,Ks.normalize();const l=.5*a/(a+o),u=1-Ks.angleTo(s)/c;return Math.sign(Ks[t])===1?u*l:o/(a+o)+l+l*(1-u)}class tl extends ss{constructor(e=1,t=1,n=1,i=2,r=.1){const a=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new V,l=new V,u=new V(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=h.length/6,M=new V,g=.5/a;for(let p=0,x=0;p<h.length;p+=3,x+=2)switch(c.fromArray(h,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[p+0]=u.x*Math.sign(c.x)+l.x*r,h[p+1]=u.y*Math.sign(c.y)+l.y*r,h[p+2]=u.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/m)){case 0:M.set(1,0,0),d[x+0]=An(M,l,"z","y",r,n),d[x+1]=1-An(M,l,"y","z",r,t);break;case 1:M.set(-1,0,0),d[x+0]=1-An(M,l,"z","y",r,n),d[x+1]=1-An(M,l,"y","z",r,t);break;case 2:M.set(0,1,0),d[x+0]=1-An(M,l,"x","z",r,e),d[x+1]=An(M,l,"z","x",r,n);break;case 3:M.set(0,-1,0),d[x+0]=1-An(M,l,"x","z",r,e),d[x+1]=1-An(M,l,"z","x",r,n);break;case 4:M.set(0,0,1),d[x+0]=1-An(M,l,"x","y",r,e),d[x+1]=1-An(M,l,"y","x",r,t);break;case 5:M.set(0,0,-1),d[x+0]=An(M,l,"x","y",r,e),d[x+1]=1-An(M,l,"y","x",r,t);break}}static fromJSON(e){return new tl(e.width,e.height,e.depth,e.segments,e.radius)}}function $n(s){return()=>(s^=s<<13,s^=s>>>17,s^=s<<5,(s>>>0)/4294967296)}const ht=Math.PI,tt=ht/2,be={tile:2,sign:10,film:12,mirror:13,sky:14,bakelite:18,alloy:19,rubber:20,lens:21,nickel:22,glass:23,paper:24,ink:25,pearl:26,frosted:28},Bi={cream:13157033,blue:6454135,lake:3958374,ink:1844775,rust:7750960,iron:7695971,silver:12500400,green:2444098,black:1382424},Ze=(s,e,t)=>new V(s,e,t);function Bx(s){const e=new qn,t=$n(51131),n=[],i=[],r=new Map,a=new Map,o={};let c=new Qe,l=e,u="hall",h=0;const f=(q,I)=>q+(I-q)*t(),d=q=>q[Math.floor(t()*q.length)],m=new ss,M=new Mn,g=new Map,p=(q=0,I=0,H=0)=>new Jt().setFromEuler(new li(I,q,H,"YXZ")),x=(q,I,H,G=0,Z=0,re=0)=>new Qe().compose(Ze(q,I,H),p(G,Z,re),Ze(1,1,1));function v(q,I,H,G,Z,re=0,X=0){const J=c;c=c.clone().multiply(x(q,I,H,G,re,X)),Z(),c=J}function _(q,I,H,G,Z,re=0){const X=c,J=l,$=new qn;return c.clone().multiply(x(I,H,G,re)).decompose($.position,$.quaternion,$.scale),$.userData.origin=$.position.clone(),$.name=q,o[q]=$,l.add($),l=$,c=new Qe,Z($),l=J,c=X,$}const S=(q,I,H,G,Z,re)=>new Jn(Ze(q-G/2,I-Z/2,H-re/2),Ze(q+G/2,I+Z/2,H+re/2)).applyMatrix4(c);function E(q,I,H,G,Z=""){let re=S(q,0,I,H,1,G);n.push({x0:re.min.x,x1:re.max.x,z0:re.min.z,z1:re.max.z,name:Z})}function b(q,I,H,G,Z,re,X){let{min:J,max:$}=S(q,I,H,G,Z,re),K=new et(X);i.push([J.x,J.y,J.z,$.x,$.y,$.z,K.r,K.g,K.b])}let y=Ze(),R=Ze();function w(q,I,H,G,Z,re,X,J,$=0,K=null,ne=null){const he=l===e?$===be.sky?"sky":$===be.tile?"ground":u:l.uuid;let ve=a.get(he);ve||(ve={part:l,p:[],n:[],uv:[],style:[],idx:[]},a.set(he,ve));const{p:le,n:ye,uv:Ye,style:ce,idx:_e}=ve,Ee=le.length/3,ke=new Qe().compose(Ze(I,H,G),K||new Jt,Ze(Z,re,X)).premultiply(c),Re=new st().getNormalMatrix(ke),$e=new et(J),F=q.attributes;let j=0;ne!==null&&(r.has(ne)||r.set(ne,h++),j=r.get(ne));for(let se=0;se<F.position.count;se++){y.fromBufferAttribute(F.position,se).applyMatrix4(ke),R.fromBufferAttribute(F.normal,se).applyNormalMatrix(Re),le.push(y.x,y.y,y.z),ye.push(R.x,R.y,R.z),ce.push($e.r,$e.g,$e.b,$);let oe=F.uv.getX(se),D=F.uv.getY(se);ne!==null&&(oe=(j%8+.006+oe*.988)/8,D=1-(Math.floor(j/8)+.006+(1-D)*.988)/8),Ye.push(oe,D)}if(q.index)for(const se of q.index.array)_e.push(Ee+se);else for(let se=0;se<F.position.count;se++)_e.push(Ee+se)}function P(q,I,H,G,Z,re,X,J=0,$=0){if($>0){let K=new tl(G,Z,re,1,$);w(K,q,I,H,1,1,1,X,J),K.dispose()}else w(m,q,I,H,G,Z,re,X,J);l===e&&J!==be.sky&&J!==be.mirror&&Math.min(G,Z,re)>.058&&G*Z*re>.004&&b(q,I,H,G,Z,re,X)}function C(q,I,H,G,Z,re,X=3,J="y",$=10,K=1){let ne=$+"-"+K;g.has(ne)||g.set(ne,new Xc(K,1,1,$));let he=J==="x"?p(0,0,tt):J==="z"?p(0,tt):null;w(g.get(ne),q,I,H,G,Z,G,re,X,he)}function B(q,I,H,G,Z,re,X,J=0,$=10){w(new La(1,$,Math.round($*.7)),q,I,H,G,Z,re,X,J)}function N(q,I,H,G=3,Z=14,re=7){let X=new Ca(q.map(J=>Ze(...J)));w(new Da(X,Z,I,re,!1),0,0,0,1,1,1,H,G)}function U(q,I,H,G,Z,re,X="z",J=3){w(new wr(G,Z,7,32),q,I,H,1,1,1,re,J,X==="x"?p(tt):X==="y"?p(0,tt):null)}function k(q,I,H,G,Z,re,X=0,J=0,$=0,K=be.sign,ne=16777215){w(M,I,H,G,Z,re,1,ne,K,p(X,J,$),q)}function O(){for(const[q,{part:I,p:H,n:G,uv:Z,style:re,idx:X}]of a){let J=new At;for(let[K,ne,he]of[["position",H,3],["normal",G,3],["uv",Z,2],["surface",re,4]])J.setAttribute(K,new pt(ne,he));J.setIndex(X),J.computeBoundingSphere();const $=new Yt(J,s);$.name=q,$.frustumCulled=!0,I.add($)}a.clear()}return{root:e,pick:d,rand:f,r:t,block:E,stamp:b,box:P,rod:C,ball:B,panel:k,hoop:U,group:v,mobile:_,tube:N,draw:w,moving:o,labels:r,voxels:i,blockers:n,flush:O,setZone:q=>u=q}}function Gx(s){const{box:e,ball:t,tube:n,rod:i,group:r,hoop:a,panel:o}=s,c=$n(88723),l=(h,f)=>h+(f-h)*c(),u=2435110;s.setZone("counter"),r(2.24,0,3.429,-tt,()=>{for(let h=0;h<4;h++)r(-.348+.002*h,1.003+h*.00155,.297+h*.005,.114-.078*h,()=>{e(0,0,0,.164,.0015,.098,11968368,24),o("visitor",0,92e-5,0,.163,.097,0,-tt)});r(-.388,1.003,.13,.174,()=>{i(0,.009,0,.063,.018,u,18,"y",36),a(0,.019,0,.059,.002,11509113,"y",19),i(0,.019,0,.052,.004,8463902,6,"y",32),i(-.083,.058,0,.025,.018,6763297,27,"y",28),i(-.083,.028,0,.014,.044,3546131,18,"y",24,.784),t(-.083,.076,0,.021,.025,.021,5317397,27,20),i(-.083,.005,0,.02,.01,8592407,7,"y",28)});for(let h=0;h<48;h++)c();for(const h of[-1.464,-.51,.51,1.464])for(let f=0;f<8;f++)i(h,1.106+f*.167,.049,.0063,.022,6049857,3,"z",6);for(let h=0;h<6;h++)e(.878,1.004+h*.004,.286,.36,.002,.241,h%2?6837314:11244664,6);e(.86,1.034,.269,.382,.019,.266,4138786,7,.005),o("ledger",.867,1.045,.278,.355,.24,0,-tt),i(.655,1.019,.418,.009,.207,1120022,7,"x"),i(.569,1.019,.418,.0095,.023,11375217,3,"x")});for(let h=0;h<3;h++){const f=-4.45-10*h;r(2.18,0,f,-tt,()=>{for(let d of[-1,1]){e(0,2.302,d*.073,1.737,.061,.068,4540993,3),e(0,.021,d*.079,1.812,.009,.024,6708556,3);for(let m=-8;m<9;m+=2)i(m*.103,2.302,d*.113,.01,.011,7826007,3,"z",6)}for(let d of[1.805,1.952,2.116])i(1.14,d,.201,.039,.016,5723723,3,"z");for(let d of[-1,1])for(let m=0;m<13;m++)i(.942*d,m*.171+.126,.218,.006,.038,6905418,3,"z",7)})}for(let h=0;h<9;h++){const f=4-h*4.03;s.setZone("broken"+h);for(let d=0;d<112;d++){const m=(c()<.5?-1:1)*(1.92-Math.pow(c(),2.66)*1.119),M=.008+.146*Math.pow(c(),4),g=f+l(-2.54,1.49),p=l(.002,.02);r(m,p*.24+.003,g,c()*6,()=>t(0,0,0,M*.701,p,M,c()<.38?4472116:12102545,1,4),l(-.165,.165))}if(h%2===0)for(let d=0;d<4;d++){const m=[];for(let M=0;M<=11;M++){const g=M/11;m.push([1.319-.54*g+.062*Math.sin(9*g+d),3.45-Math.sin(Math.PI*g)*(1.117+.085*d),f+.72-.028*d+g*(1.2+.322*d)])}n(m,d===1?.019:.009,d===3?5646106:2370342,7,26)}if(h===2||h===5||h===8){const d=-7.79-10*(h-2)/3;r(2.086,.857,d,-tt,()=>{e(0,.337,-.038,1.155,.72,.061,3747625,3);for(let m of[-.023,.696])e(0,m,0,1.182,.063,.093,5850171,3)});for(let m=0;m<7;m++){let M=d+(.486-m*.162);r(2.089,.861,M,-tt,()=>{e(0,.32,.02,.021,.643,.043,5850171,3),i(0,-.06,-.042,.048,.177,6639940,3,"x"),e(0,.446,.012,.11,.073,.014,11506540,5)})}}}s.setZone("linework");for(let[h,f]of[[-1.54,-1.889],[1.47,-9.794],[-1.41,-19.48],[5.39,-5.219],[3.925,-15.639],[7.711,-26.17]]){const d=[];for(let g=0;g<=64;g++){let p=g/64,x=5.73*p+1.97*Math.sin(6.75*p);d.push([h+.536*Math.cos(x)+p*.172,.013+.024*Math.sin(2.79*p),f+.53*Math.sin(x)-p*.846])}n(d,.009,2696738,7,83,6);let[m,,M]=d.at(-1);e(m,.029,M,.049,.04,.082,7694430,7,.006);for(let g of[-1,1])e(m+g*.009,.03,M+.047,.004,.014,.026,9338996,3)}}function rf(s){const{box:e,rod:t,ball:n,hoop:i,group:r,mobile:a,tube:o,panel:c,draw:l}=s,{cream:u,ink:h,green:f,silver:d,iron:m}=Bi,{rubber:M,alloy:g,pearl:p,glass:x,nickel:v}=be,_=$n(792657),S=2239270,E=10720369;function b(k,O,q,I=.0071){t(k,O,q,I,I*.57,d,v,"z",9),r(k,O,q+I*.31,0,()=>e(0,0,0,I*1.49,I*.324,7e-4,h,M),0,_()*ht)}function y(k,O,q,I,H){r(O,q,I,0,()=>{t(0,0,0,H*1.32,.022,S,M,"z",32),t(0,0,.011,H*1.193,.024,E,g,"z",36),i(0,0,.021,H*1.12,.006,m,"z",v),i(0,0,.024,H*1.014,.004,h,"z",M),t(0,0,.025,H,.014,4262924,x,"z",32),n(0,0,.03,H*.971,H*.971,H*.804,3214091,x,26),a(k,0,0,.032,()=>n(0,0,0,H*.986,H*.986,H*.814,16529697,be.lens,36));for(let G=0;G<3;G++){const Z=G*2*ht/3+.5;b(H*1.223*Math.cos(Z),H*1.223*Math.sin(Z),.023,.0042)}})}function R(k){r(1.145,1.511,.174,0,()=>{e(0,0,0,.242,.412,.078,5331275,4,.014),e(0,0,.038,.219,.393,.021,10261114,22,.009);for(let O of[-.088,.088])for(let q of[-.173,.173])b(O,q,.051);y("light"+k,0,.049,.054,.071);for(let O=-3;O<=3;O++)e(O*.023,-.147,.051,.009,.039,.003,2432793,20,.001);e(0,-.087,.051,.171,.053,.005,h,20),c("station"+k,0,-.087,.055,.162,.047,0,0,0,be.ink),o([[0,.188,-.006],[0,.284,-.011],[-.013,.351,-.026],[-.012,.686,-.031]],.011,6906703,v);for(let O of[.358,.556])e(-.014,O,-.022,.055,.017,.018,E,3)})}function w(k){e(0,0,0,.216,.308,.059,7760209,3,.021),e(0,0,.034,.213,.303,.045,13024675,p,.021);for(let O of[-.081,.081])for(let q of[-.129,.129])b(O,q,.056);e(0,.017,.058,.168,.19,.009,6050369,M,.004),e(0,.017,.065,.159,.182,.008,10655612,v,.003);for(let O=-4;O<=4;O++)e(O*.015,.089,.07,.007,.017,.004,h,M,.002);i(0,.013,.07,.061,.006,E,"z",g),t(0,.013,.076,.055,.022,2689026,20,"z",40),t(0,.013,.088,.049,.019,8659739,x,"z",42,.94),a("led"+k,0,.013,.092,()=>{n(0,0,0,.049,.049,.016,16007724,be.lens,26),i(0,0,.005,.046,.002,11285792,"z",x)}),c("call",0,-.102,.058,.145,.038,0,0,0,be.ink);for(let O=0;O<4;O++)t(0,-.149-O*.008,0,.015,.006,h,20);o([[0,-.158,0],[.047,-.325,.054],[.022,-.46,.087],[-.091,-.501,.08],[-.162,-.388,.004],[-.161,-.221,-.025]],.007,10917747,20,33),e(-.161,-.241,-.026,.057,.086,.036,u,p,.007)}function P(k,O,q,I,H,G,Z,re=0){const X=new Mn(1,1,19,1),J=X.attributes.position;for(let $=0;$<J.count;$++){const K=J.getX($)*Z*2+re;J.setXYZ($,H*Math.sin(K),G*J.getY($),H*Math.cos(K))}X.computeVertexNormals(),l(X,O,q,I,1,1,1,16777215,be.ink,null,k)}function C(k,O,q,I,H,G,Z){const re=[8799523,3233602,13813415,7816999][G],X=[3744041,13223597,5726041,8464928][G];r(k,O,q,Z,()=>{const J=H*.613,$=G===2?.84:.62;if(t(0,J*.5,0,I,J,re,x,"y",20),t(0,J+.059*H,0,I,.118*H,re,x,"y",20,$),t(0,H*.779,0,I*$,H*.096,re,x,"y",20),t(0,H*.91,0,I*($+.126),H*.18,X,G===1?v:p,"y",22),t(0,H*.842,0,I*($+.139),.003,E,g,"y",20),t(0,.003,0,I*1.023,.006,S,x,"y",20),P("rx"+G,0,J*.56,0,I+76e-5,H*.367,1.98),G===0||G===2)for(let K=0;K<10;K++)r(0,0,0,.53*K,()=>{t(0,H*.931,I*($+.114),.00154,H*.104,X,p,"y",5)})})}function B(k,O,q,I,H,G,Z,re=1){r(k,O,q,Z,()=>{e(0,G/2,0,I,G,H,12433570,be.paper,.003),c("rx"+re,0,G+7e-4,0,I*.953,H*.968,0,-tt,0,be.ink),c("rx"+re,0,G*.5,H*.501,I*.94,G*.947,0,0,0,be.ink),e(I*.45,G*.5,0,.011,G+.001,H+.001,re===3?10171169:f,26)})}function N(){o([[.133,1.875,0],[.133,1.923,0],[.169,1.925,0],[.183,1.889,0],[.181,1.878,0]],.0024,14802380,p),e(.16,1.766,0,.133,.238,.029,9213315,26,.013),n(.16,1.75,0,.063,.101,.038,9278337,26,14);for(let k of[-1,1])e(.16+k*.067,1.773,0,.004,.21,.013,7764838,v),c("drip",.16,1.758,.038*k,.095,.127,k>0?0:ht,0,0,be.ink),t(.16+.019*k,1.634,0,.012,.033,9011047,p);for(let k=0;k<8;k++)e(.109,1.697+k*.016,.021,k%2?.022:.012,.002,.003,h);t(.179,1.563,0,.011,.098,6910557,x,"y",14),t(.179,1.584,0,.012,.021,u,p),o([[.179,1.517,0],[.181,1.44,.033],[.22,1.107,.056],[.143,.624,.111],[.169,.494,.158],[.271,.523,.192],[.347,.812,.193]],.0037,10656627,p,37),e(.22,1.081,.059,.031,.057,.021,4683654,p,.006),t(.231,1.09,.064,.013,.029,u,v,"x",14)}function U(){r(7,0,-22.428,ht,()=>{e(0,.086,0,2.397,.172,.582,S,3),e(0,.554,0,2.491,.887,.621,4278082,4,.014),e(0,1.007,0,2.57,.058,.705,8029300,v,.009);for(const k of[-1,1])e(k*1.226,.555,0,.036,.897,.64,u,4),e(k*1.27,1.033,0,.018,.033,.689,d,22);e(0,1.084,-.34,2.532,.133,.023,d,22,.008),e(0,.971,.332,2.506,.029,.021,11578774,22,.004);for(let k=0;k<4;k++){const O=(k-1.5)*.607;for(let q=0;q<2;q++){const I=q?.829:.443,H=q?.236:.511,G=k===1&&q?.134:0;if(G){e(O,I-.109,.376,.599,.016,.16,m,4);for(let X of[-1,1])e(O+X*.29,I,.369,.013,.201,.154,u,4);for(let X=0;X<4;X++)B(O-.181+.122*X,I-.097,.392,.11,.132,.093,.09,X)}const Z=.329+G;e(O,I,Z,.592,H,.036,q?10657421:7178627,4,.009);const re=I+(q?.013:.17);for(let X of[-1,1])t(O+.106*X,re,Z+.047,.011,.055,d,v,"z",16),q||e(O-.289,I+X*.17,Z+.021,.019,.077,.009,7828328,3);if(t(O,re,Z+.073,.012,.236,d,g,"x",16),e(O,re-.077,Z+.02,.142,.051,.009,E,v),c("rx"+k,O,re-.077,Z+.025,.126,.036,0,0,0,be.ink),!q)for(let X=0;X<4;X++)e(O,I-.114-.018*X,Z+.02,.254,.008,.004,S,M)}}for(let k=0;k<6;k++)r(-1.031+k*.062,1.193,-.104,0,()=>{e(0,0,0,.053,.308,.323,k%2?f:5908256,6,.004),c("folder",0,0,.164,.043,.267,0,0,0,be.ink),t(0,-.102,.169,.009,.008,h,v,"z",12)},0,k===5?-.134:-.009);B(.017,1.036,-.092,.34,.22,.087,.089),B(.043,1.123,-.092,.3,.191,.102,-.061,2);for(let k=0;k<3;k++)C(.903+k*.092,1.036,-.085,.039,.194,k,_()-.5)})}return{screw:b,hallLight:R,button:w,vial:C,carton:B,drip:N,consoleCabinet:U,signal:y}}const Mo=new V(1.969,1.523,2.41),Fh=new V(-.092,-.888,.451).normalize();function Hx(s){const{rod:e,group:t,hoop:n,box:i,tube:r,ball:a,draw:o}=s,c=9994330,l=1382163,u=1788227,h=14926482;function f(d,m,M){const g=new Yc(d.map(([p,x])=>new De(p,x)),76);o(g,0,0,0,1,1,1,m,M),g.dispose()}t(-1.267,1.003,.215,0,()=>{e(0,.004,0,.126,.008,l,be.rubber,"y",54),f([[.124,.006],[.127,.011],[.127,.026],[.123,.035],[.112,.043],[.071,.05],[.047,.06],[.041,.067],[.041,.081],[0,.081]],u,be.bakelite);for(const[g,p]of[[.017,.126],[.035,.123],[.071,.041]])n(0,g,0,p,.0024,c,"y",be.alloy);e(0,.089,0,.026,.028,c,be.alloy,"y",32),e(0,.173,0,.015,.151,5326647,be.nickel,"y",40),e(0,.255,0,.023,.04,c,be.alloy,"y",24);for(let g=0;g<4;g++)n(0,.239+g*.008,0,.023,.002,l,"y",be.rubber);t(-.013,.047,.079,0,()=>{e(0,0,0,.017,.013,c,be.alloy,"y",24),i(0,.009,0,.017,.014,.022,l,be.bakelite,.003),i(0,.017,.004,.002,.001,.008,h,be.pearl)},.129),r([[0,.021,-.115],[-.075,.009,-.136],[-.186,.006,-.101],[-.272,.009,-.142],[-.312,-.178,-.31]],.0045,l,be.rubber,24);const d=new Ca([[0,.256,0],[-.005,.439,.019],[.043,.599,.028],[.161,.676,.047],[.201,.612,.046]].map(g=>new V(...g)));o(new Da(d,84,.012,12,!1),0,0,0,1,1,1,4801592,be.nickel);const m=new wr(.0117,.0019,5,16),M=new V(0,0,1);for(let g=0;g<114;g++){const p=(g+.5)/114,x=d.getPointAt(p),v=new Jt().setFromUnitVectors(M,d.getTangentAt(p));o(m,x.x,x.y,x.z,1,1,1,7891791,be.alloy,v)}m.dispose()}),t(-1.019,1.523,.271,0,()=>{e(0,.101,0,.034,.046,l,be.bakelite,"y",48);for(let d=0;d<6;d++)n(0,.078+d*.006,0,.033,.00135,c,"y",be.alloy);i(0,.104,-.005,.02,.036,.118,6837555,be.alloy,.004),e(0,.104,0,.024,.145,c,be.alloy,"z",22);for(let d of[-1,1])e(0,.104,d*.076,.016,.018,u,be.bakelite,"z",8),i(0,.104,d*.091,.042,.008,.009,c,be.nickel,.003);f([[.147,-.063],[.15,-.058],[.148,-.052],[.141,-.05],[.133,-.033],[.119,.012],[.101,.041],[.076,.057],[.055,.062],[.049,.076],[.033,.078],[0,.079]],u,be.bakelite),f([[.031,.075],[.046,.07],[.051,.058],[.071,.054],[.096,.038],[.114,.01],[.129,-.035],[.138,-.057],[.145,-.063]],h,32),n(0,-.06,0,.146,.0042,c,"y",be.alloy),n(0,.062,0,.054,.0026,c,"y",be.nickel);for(let d=0;d<22;d++){const m=d*2*ht/22;t(.065*Math.sin(m),.061,.065*Math.cos(m),m,()=>i(0,0,0,.009,.003,.003,l,7))}e(0,.043,0,.026,.056,12629658,be.pearl,"y",28),a(0,-.011,0,.032,.047,.032,16763271,31,32)},-.103,.47)}const af=.136,Vx=[-.695,1.003,.304];function Wx(s){const{rod:e,box:t,hoop:n,tube:i,group:r,draw:a,ball:o,panel:c,mobile:l}=s,{bakelite:u,alloy:h,rubber:f}=be,d=1710359,m=2433822,M=592651,g=12168336;function p(_,S,E,b){const y=[],R=[],w=[];_.forEach(([B,N,U,k,O,q=0],I)=>{const H=G=>Math.sign(G)*Math.pow(Math.abs(G),O);for(let G=0;G<72;G++){const Z=G*2*ht/72,re=H(Math.cos(Z))*N,X=H(Math.sin(Z))*U;if(S==="y"?y.push(re,B-X*q,k+X):y.push(B,k+re,X),R.push(G/72,I/(_.length-1)),!I)continue;const J=(I-1)*72+G,$=(I-1)*72+(G+1)%72;S==="y"?w.push(J,J+72,$,$,J+72,$+72):w.push(J,$,J+72,$,$+72,J+72)}});const C=new At;C.setAttribute("position",new pt(y,3)),C.setAttribute("uv",new pt(R,2)),C.setIndex(w),C.computeVertexNormals(),a(C,0,0,0,1,1,1,E,b)}const x=(_,S,E,b,y,R,w=h)=>a(new wr(b,y,10,88),_,S,E,1,1,1,R,w),v=(_,S,E,b,y=h)=>e(0,0,S,_,E,b,y,"z",88);r(...Vx,af,()=>{t(0,.009,0,.31,.018,.36,M,f,.009),t(0,.021,0,.314,.012,.362,3157543,u,.005),t(0,.027,0,.313,.004,.361,M,f,.002),p([[.027,.154,.176,0,.247],[.032,.158,.181,0,.247],[.044,.157,.18,0,.247],[.056,.154,.177,0,.253],[.068,.151,.176,0,.27,.027],[.103,.143,.165,-.002,.285,.177],[.159,.137,.149,-.003,.29,.492],[.167,.133,.146,-.003,.286,.531],[.17,.126,.14,-.003,.294,.545],[.17,.106,.125,-.003,.341,.545],[.17,.001,.001,-.003,.6,.545]],"y",d,u);for(let b of[-1,1]){for(let R=0;R<7;R++)t(b*.15,.052,-.118+R*.016,.007,.023,.007,M,f,.003);const y=b*.103;for(let R of[-.156,-.081])t(y,.239,R,.033,.089,.029,d,u,.012),t(y,.279,R,.032,.016,.032,m,u,.008);e(y,.259,-.118,.011,.054,g,h,"y",24),e(y,.278,-.118,.014,.012,M,f,"y",26)}r(0,.1465,.052,0,()=>{v(.118,0,.018,M,u),x(0,0,.007,.114,.0045,m,u),v(.109,.01,.008,g),x(0,0,.014,.108,.00195,11972002),v(.106,.015,.003,15127989,be.paper);const b=new Nu;b.absarc(0,0,.106,0,ht*2,!1);const y=[];for(let w=0;w<10;w++){const P=(34+w*29.53)*ht/180,C=.0812*Math.cos(P),B=.0812*Math.sin(P),N=new fc;N.absarc(C,B,.01791,0,ht*2,!0),b.holes.push(N),y.push([C,B,w]),c("dial"+(w+1)%10,C,B,.0168,.029,.029,0,0,0,be.ink)}const R=new Jc(b,{depth:.005,bevelSegments:3,bevelThickness:.001,bevelSize:.001,curveSegments:24,steps:1});a(R,0,0,.019,1,1,1,7695191,h);for(const[w,P]of y)x(w,P,.024,.0189,96e-5,14143673);x(0,0,.024,.103,.00168,g),v(.059,.024,.011,m,u),x(0,0,.03,.055,.00165,g),x(0,0,.032,.047,.0024,8288360),v(.044,.03,.004,15721676,be.paper),c("extension",0,0,.0324,.068,.055,0,0,0,be.ink),x(0,0,.034,.043,.00145,14209211),r(.103,-.028,.028,-.088,()=>{t(0,0,0,.053,.009,.018,14077362,h,.0024),t(.022,0,-.012,.011,.012,.036,g,h,.002);for(let w of[-.018,.011])e(w,0,.0096,.0025,.002,13616804,h,"z",12)},.139,-.27)},-1.045),l("phone",0,.292,-.118,()=>{const b=[[0,.028,.033,.01,.597],[.051,.029,.034,.008,.603],[.103,.031,.035,-.003,.653],[.139,.034,.043,-.017,.823],[.161,.031,.041,-.024,.876],[.183,.025,.035,-.035,.939],[.195,.002,.004,-.047,1]];p([...b.slice(1).reverse().map(([y,...R])=>[-y,...R]),...b],"x",d,u);for(const y of[-1,1])r(y*.167,-.047,0,0,()=>{p([[-.048,.045,.045,0,1],[-.021,.061,.061,0,1],[.006,.059,.059,0,1],[.023,.054,.054,0,1],[.039,.043,.043,0,1],[.051,.026,.026,0,1],[.055,.001,.001,0,1]],"y",d,u),e(0,-.027,0,.062,.018,m,u,"y",64,.989);for(const[R,w,P]of[[-.017,.061,.0016],[-.024,.061,.0023],[-.033,.061,.0016],[-.04,.055,.0024]])n(0,R,0,w,P,R===-.017?M:d,"y",u);for(let R=0;R<42;R++){const w=R*2*ht/42;e(.0617*Math.cos(w),-.027,.0617*Math.sin(w),93e-5,.009,m,u,"y",6)}e(0,-.043,0,.055,.014,d,u,"y",48,.98);for(let R=-3;R<=3;R++)for(let w=-3;w<=3;w++)w*w+R*R<=10&&e(w*.011,-.0504,R*.011,.0028,.001,M,f,"y",8)},0,y*.219);e(-.225,-.052,0,.012,.044,M,f,"x",20);for(let y=0;y<7;y++)n(-.214-.005*y,-.052,0,.012,.002,d,"x",f)});const _=[],S=new Ca([[-.27,.227,.008],[-.277,.133,.086],[-.253,.027,.159],[-.258,.005,.268],[-.268,-.184,.304],[-.238,-.377,.298],[-.157,-.411,.294],[-.128,-.217,.283],[-.141,-.021,.251],[-.185,.019,.189],[-.186,.035,.127]].map(([b,y,R])=>new V(b,y,R))),E=S.computeFrenetFrames(588,!1);for(let b=0;b<=588;b++){const y=b/588,R=y*82*2*ht,w=S.getPointAt(y),P=.0115*Math.min(1,y*29,(1-y)*29);w.addScaledVector(E.normals[b],P*Math.cos(R)).addScaledVector(E.binormals[b],P*Math.sin(R)),_.push(w.toArray())}i(_,.0038,1841689,u,916,8),i([[-.246,.24,-.118],[-.269,.235,-.082],[-.27,.227,.008]],.006,d,f),e(-.166,.035,.127,.009,.042,d,f,"x",16),i([[.1,.047,-.175],[.134,.026,-.243],[.289,.012,-.295],[.42,.012,-.245],[.472,.011,-.377],[.479,-.21,-.459]],.0048,3157028,f,31)})}function qx(s){const{group:e,draw:t,rod:n,box:i,ball:r,tube:a,hoop:o,panel:c}=s,{silver:l,ink:u,iron:h}=Bi,{rubber:f,nickel:d,alloy:m}=be,M=[-1,1],g=10590335,p=10060893;function x(){const S=[[.02,.02,.663,.021],[.194,.104,.674,.026],[.284,.153,.707,.017],[.335,.199,.786,0],[.354,.215,.853,0],[.354,.217,.871,0],[.35,.212,.879,0],[.338,.204,.882,0],[.326,.197,.88,0],[.323,.195,.865,0],[.301,.153,.862,.046],[.282,.139,.855,.046],[.266,.134,.826,.046],[.241,.125,.771,.045],[.198,.104,.736,.042],[.136,.073,.723,.038],[.054,.046,.719,.033],[.02,.02,.719,.033]],E=[],b=[],y=[],R=84;for(const[P,[C,B,N,U]]of S.entries())for(let k=0;k<R;k++){const O=k*2*ht/R,q=Math.cos(O),I=Math.sin(O),H=P<4?.657:P>12?.835:.468;if(E.push(C*Math.sign(q)*Math.abs(q)**H,N,U+B*Math.sign(I)*Math.abs(I)**H),y.push(k/R,P/S.length),P){const G=(P-1)*R+k,Z=(P-1)*R+(k+1)%R;b.push(G,G+R,Z,Z,G+R,Z+R)}}const w=new At;w.setAttribute("position",new pt(E,3)),w.setAttribute("uv",new pt(y,2)),w.setIndex(b),w.computeVertexNormals(),t(w,0,0,0,1,1,1,14539978,34),n(0,.72,.033,.045,.006,u,f,"y",48),n(0,.724,.033,.038,.006,h,d,"y",48),o(0,.726,.033,.036,.0026,l,"y",d);for(let P=0;P<8;P++){let C=P*2*ht/8;n(.022*Math.cos(C),.728,.033+.022*Math.sin(C),.0054,.003,u,f,"y",12)}a([[0,.696,.032],[0,.325,.032],[0,.266,-.011],[0,.345,-.105],[0,.378,-.285]],.029,g,d,37,14);for(let P of[.645,.613,.36])n(0,P,.032,.039,.03,p,m,"y",8);for(let P of M){const C=.132*P;i(C,.648,-.147,.034,.042,.309,h,d,.007),a([[C,.656,-.005],[C,.602,-.06],[C,.452,-.27]],.012,h,3),a([[C,.763,-.145],[C,.532,-.152],[C,.453,-.231],[C,.45,-.28]],.011,h,d);for(let[B,N,U]of[[.87,.038,.02],[.892,.031,.027],[.918,.021,.036],[.945,.015,.038],[.979,.022,.032]])n(C,B,-.144,N,U,l,d,"y",24);for(let B=0;B<4;B++)e(C,.976,-.144,B*tt,()=>{n(.026,0,0,.009,.05,g,m,"x",12),r(.049,0,0,.012,.012,.012,l,d)});n(C,.996,-.144,.014,.006,P===1?3294582:9054492,be.pearl,"y",24)}n(0,.875,-.142,.048,.026,g,d,"y",40),n(0,.928,-.142,.026,.099,g,d,"y",28,.71),a([[0,.963,-.142],[0,1.04,-.134],[0,1.077,-.086],[0,1.07,.01],[0,1.043,.05],[0,1.017,.051]],.014,l,d,36,14),n(0,1.013,.051,.019,.033,p,m,"y",26),n(0,.995,.051,.013,.003,u,f,"y",18),r(0,.986,.051,.004,.008,.004,7841197,be.glass,9),i(0,1.59,-.205,.692,.923,.032,h,3,.012),i(0,1.59,-.181,.665,.897,.022,7836037,37,.009);for(let P of[-.237,.237])for(let C of[1.148,2.029])i(P,C,-.164,.042,.049,.023,10983801,d,.005),n(P,C,-.15,.006,.007,u,be.alloy,"z",12);i(0,1.127,-.138,.665,.015,.139,g,d,.006),r(.225,1.152,-.122,.076,.012,.044,8685683,34,18),i(.226,1.173,-.121,.084,.028,.059,11638635,34,.012)}function v(S,E,b=.074){e(S,0,E,0,()=>{n(0,b,0,b*.873,.032,u,f,"x",22),o(0,b,0,b*.824,b*.176,2368551,"x",f),n(0,b,0,b*.587,.048,h,d,"x",20);for(let y of M)i(.027*y,b+.025,-.008,.009,.066,.026,g,3,.002),n(.034*y,b,0,b*.156,.011,9930357,m,"x",6);i(0,b+.065,-.011,.062,.021,.049,l,d,.006),n(0,b+.108,-.009,.018,.084,5262658,d,"y",14),n(0,b+.151,-.009,.022,.021,5721407,3,"y",12)})}function _(){const S=new Mn(.502,.414,48,44),E=S.attributes.position;function b(y,R){const w=1-(y/.252)**2,P=.013*Math.sin(R*32+y*9)+.007*Math.sin(R*67-y*12);return[y,R-.036*w,.002-w*(.042+.01*Math.sin(y*18+R*17))+.041*R+P*Math.abs(y)*2.8]}for(let y=0;y<E.count;y++)E.setXYZ(y,...b(E.getX(y),E.getY(y)));S.computeVertexNormals(),e(0,.746,-.176,0,()=>{t(S,0,0,0,1,1,1,3952973,35);const y=(R,w)=>a(Array.from({length:23},(P,C)=>R(C/22)),w,3028531,f,24);for(const R of M){y(w=>b(.5*w-.25,.204*R),.005),y(w=>b(.225*R,.402*w-.201),.003);for(let w=0;w<5;w++){let[P,C,B]=b(.233*R,-.169+w*.081);n(P,C,B+.002,.011,.008,p,m,"z",14),n(P,C,B+.007,.0044,.004,u,f,"z",12)}}i(.011,-.002,-.078,.249,.092,.009,g,d,.003),c("case",.011,-.001,-.084,.234,.081,ht)},-.15);for(let y of M){const R=.32*y;for(let w=0;w<7;w++){const P=2*ht*w/7;e(R,.321,0,0,()=>{n(.023*y,0,.274,.005,.039,p,d,"x",10),n(.047*y,0,.274,.008,.008,h,d,"x",6)},P)}a([[R*.8,.483,.21],[R*.95,.538,.195],[R*.942,.636,.236]],.0085,h,d),e(R*.942,.638,.238,0,()=>i(0,0,0,.029,.066,.026,u,f,.008),.42);for(let w of[-.04,.301])n(.258*y,.677,w,.021,.018,p,d,"y",16),n(.26*y,.697,w,.016,.028,h,3);a([[R*.79,.202,.559],[R*.656,.183,.686],[R*.46,.183,.734],[R*.374,.207,.691]],.0075,u,f,20)}}return{basin:x,wheel:v,wheelchair:_}}function Xx(s){const{group:e,draw:t,mobile:n,box:i,tube:r,rod:a,hoop:o,panel:c}=s,{sin:l,cos:u,exp:h,abs:f}=Math,d=$n(1402),m=[-1,1],{silver:M,iron:g,ink:p}=Bi;function x(S){const E=d()*ht,b=new Mn(1.256,1.905,96,102),y=b.attributes.position;for(let w=0;w<y.count;w++){const P=y.getX(w),C=y.getY(w),B=f(P),N=Math.sign(P),U=C+.035*l(8*P+E),k=Math.max(0,B-.414),O=Math.max(0,-U-.66),q=B-k+.091*Math.tanh(k*11.79),I=U>.614?.614+.069*Math.tanh((U-.614)*11.5):U+O-.096*Math.tanh(O*10.82),H=k*1.142+O*.784,G=Math.min(.628-B,.9525-f(C)),Z=h(-((G-.017)**2)*8971),re=f(Math.sin((P+.041*l(U*4.5+E))*ht*6)),X=Math.max(0,1.08-(f(C+.12)+.75*B)),J=C*17.3+P*4+l(U*8)+E,$=P*24+C*8.2+l(U*16+P*17),K=1/(1+170*(P+.231*l(C*3.37+.272)+.06)**2),ne=.0084*l(J+$*1.24)*l(29*P-8*C)+.0031*l($*3.8+J+E);let he=.768-H+(.009+.016*u(U*10))*l($)+.013*u(19*P+29*U+E)+.073*X*X;he+=ne-.026*K+.009*Z-.006*h(-re*15),he+=.028*h(-((C-.756)**2)*146)-.046*h(-((C-.919)**2)*433);const ve=N*q+.015*l(14*U+2.2*P)+.009*l(U*37+P*16);y.setXYZ(w,ve,he,I+.031*l(P*7.1)+.018*l(18*P+C*6))}b.setIndex(Array.from(b.index.array).reverse()),b.computeVertexNormals();const R=()=>{t(b,0,0,.187,1,1,1,S?12039841:11119265,33);const w=P=>Array.from({length:97},(C,B)=>{let N=P*97+B;return[y.getX(N),y.getY(N)+.002,y.getZ(N)+.187]});for(const P of[0,1,92,101])r(w(P),P===0?.0041:.0026,P===0?Bi.green:10000518,6,84,5)};S?n(S,0,0,0,R):R()}function v(){for(const E of m){const b=new Mn(2,2,56,26),y=b.attributes.position;for(let R=0;R<y.count;R++){const w=y.getX(R),P=y.getY(R),C=.378*w*(1-.048*P**6),B=.198*P*(1-.085*w**6),N=Math.max(0,(1-w*w)*(1-P*P)),U=.093*N**.34,k=.011*(.42+f(w)*.59)*l(w*32+P*4.61+1.4*l(19*P)+.8*u(14*w)),O=.047*h(-(C*C*41+B*B*74)),q=.013*w*P+E*(U+.009+(k-O)*N**.24);y.setXYZ(R,C,q,B)}E===1&&b.setIndex(Array.from(b.index.array).reverse()),b.computeVertexNormals(),t(b,0,0,0,1,1,1,14143929,33)}const S=[];for(let E=0;E<=96;E++){let b=2*ht*E/96,y=Math.cos(b),R=Math.sin(b);const w=P=>Math.sign(P)*Math.pow(Math.abs(P),.174);S.push([.373*w(y),.013*w(y)*w(R),.197*w(R)])}r(S,.009,10394498,6,92),r(S.map(([E,b,y])=>[E*1.011,b,y*1.029]),.003,4742742,6,92)}function _(S){for(let E of m){for(let b of[-.903,.903]){let y=E*.445;a(y,.268,b,.027,.062,g,be.nickel,"y",16);for(const R of[.241,.286,.417])o(y,R,b,.028,.004,Bi.ink,"y",be.rubber);i(y,.44,b,.087,.063,.118,6315343,3,.013),a(y+E*.048,.437,b,.016,.016,11510145,be.alloy,"x",6)}i(E*.446,.379,0,.028,.032,1.817,g,3,.004),i(E*.499,.465,0,.024,.047,1.884,11053720,36,.005);for(let b of[-.873,.173]){a(.515*E,.568,b,.035,.062,g,3,"x",22),a(.551*E,.568,b,.018,.014,M,be.nickel,"x",6);for(let y=0;y<3;y++)o(E*.51,.631+y*.142,b,.018,.004,Bi.ink,"y",be.rubber)}for(let b of[-1,1])for(let y of[-.367,.377])a(y,.832,b*1.024,.015,.009,7628618,be.alloy,"z",16),a(y,.832,b*1.03,.009,.005,g,be.nickel,"z",6)}for(let E of[-.908,.903])a(0,.384,E,.022,.913,M,3,"x");a(0,.367,.512,.037,.872,g,3,"z",16),r([[0,.367,.943],[0,.367,1.037],[-.081,.328,1.074],[-.123,.317,1.075]],.009,M,be.nickel),a(-.127,.319,1.074,.016,.097,p,be.bakelite,"x",14),S&&e(-.47,.915,-.46,.037,()=>{o(0,-.011,0,.042,.008,8596514,"z",be.rubber),i(.015,-.052,.004,.103,.032,.011,9252896,be.rubber,.005),c("band",.014,-.052,.011,.078,.022,0,0,0,be.ink)},-.07,-.27)}return{pillow:v,blanket:x,hinges:_}}function jx(s){const{box:e,rod:t,ball:n,hoop:i,group:r,mobile:a,tube:o,panel:c,block:l,rand:u,pick:h,r:f}=s,{cream:d,blue:m,lake:M,ink:g,rust:p,iron:x,silver:v,green:_}=Bi,{vial:S,carton:E,drip:b}=rf(s),y=$n(49144),{wheel:R,basin:w,wheelchair:P}=qx(s),{blanket:C,pillow:B,hinges:N}=Xx(s);function U(J,$){r(J,0,$,u(-1,1),()=>{t(0,1.02,0,.016,1.94,v),t(0,.51,0,.023,.84,x);for(let K=0;K<5;K++)r(0,0,0,K*ht*.4,()=>{e(0,.095,.14,.024,.025,.28,x,3),t(0,.052,.27,.043,.04,g,7,"x")});o([[-.204,1.95,0],[-.18,1.9,0],[-.135,2,0],[.135,2,0],[.18,1.9,0],[.204,1.95,0]],.009,x),b(),t(0,1.108,0,.031,.097,5065536,22,"y",17),t(.03,1.1,0,.016,.044,g,20,"x"),t(.056,1.1,0,.029,.014,g,20,"x",14)}),l(J,$,.24,.25)}function k(J,$,K){r(J,0,$,K,w),l(J,$,.68,.5)}function O(J,$,K=0,ne=""){r(J,0,$,K,()=>{for(let he of[-.445,.445])for(let ve of[-.9,.9])R(he,ve),t(he,.398,ve,.021,.399,x);e(0,.49,0,1.01,.088,2.08,11250336,36,.021),e(0,.62,0,.96,.18,2,12366747,33,.058),N(ne);for(let he of[-1,1]){o([[-.48,.43,he],[-.48,.94,he],[-.43,1.03,he],[.43,1.03,he],[.48,.94,he],[.48,.43,he]],.026,v,3,32);for(let ve=-3;ve<=3;ve++)t(ve*.128,.751,he,.012,.535,x);e(0,.83,he,.88,.185,.042,d,4,.02),c("case",.242,.837,he+.023,.242,.108)}for(let he of[-.51,.51]){for(let ve=0;ve<3;ve++)t(he,.63+ve*.145,-.35,.014,1.06,v,3,"z");for(let ve of[-.88,.18])t(he,.71,ve,.018,.44,x)}r(.02,.76,-.71,.09,B),C(ne)}),l(J,$,Math.abs(Math.cos(K))*.98+Math.abs(Math.sin(K))*2,Math.abs(Math.sin(K))*.98+Math.abs(Math.cos(K))*2)}function q(J,$,K,ne){r(J,0,$,K,()=>{const he=()=>{for(let ve of[-1,1]){let le=.325*ve;i(le,.321,0,.303,.028,g,"x",7),i(le*1.1,.321,0,.274,.008,v,"x"),i(le,.321,0,.28,.012,v,"x");for(let ye=0;ye<12;ye++)r(le,.321,0,0,()=>t(0,0,0,.0037,.566,x,3,"z",5),ye*ht/12);t(le,.321,0,.049,.134,v,3,"x"),R(le*.79,.477,.088),o([[le*.79,.191,.47],[le*.79,.43,.412],[le*.79,.46,-.166],[le*.79,.93,-.25],[le*.79,1,-.42]],.019,v,3,24),t(le*.79,.995,-.409,.026,.18,g,7,"z"),o([[le*.8,.288,0],[le*.8,.7,.04],[le*.8,.7,.33],[le*.8,.398,.35],[le*.8,.16,.648]],.015,x),e(le*.8,.712,.15,.064,.055,.42,g,7,.018),e(le*.54,.155,.656,.177,.03,.205,3685437,3,.012),o([[le*.74,.2,.38],[-le*.74,.44,.071]],.014,x)}e(0,.49,.12,.496,.071,.49,3622464,35,.026);for(let ve of[-1,1]){const le=ve*.221;o([[le,.52,-.098],[le,.525,.008],[le,.525,.218],[le,.513,.348]],.003,6643533,6,14);for(let ye=0;ye<6;ye++)e(.175*ve,.171,.58+ye*.03,.146,.006,.007,x,22);t(.386*ve,.321,0,.031,.019,x,22,"x",20),t(.398*ve,.321,0,.017,.013,g,3,"x",6);for(let ye=0;ye<5;ye++)t(.257*ve,.995,-.381-.021*ye,.028,.007,g,20,"z",12)}P()};ne?a(ne,0,0,0,he):he()}),l(J,$,.674,.85,ne||"")}function I(J,$,K,ne=""){r(J,0,$,K,()=>{for(let he of[-.746,.746])e(he,.264,0,.081,.4,.073,x,3),e(he,.066,0,.079,.077,.58,g,3);e(0,.35,0,2.02,.083,.086,v,3);for(let he=-1;he<=1;he++){const ve=he*.686;r(ve,.66,-.25,0,()=>{e(0,0,0,.665,.43,.088,M,7,.043),e(0,.022,-.052,.562,.09,.025,x,3)},-.163);const le=()=>e(0,0,.224,.66,.113,.495,4025704,35,.04);ne?a(ne+(he+1),ve,.444,-.194,le):r(ve,.444,-.194,0,le);for(let ye of[-.28,.28])o([[ve+ye,.36,.23],[ve+ye,.36,-.225],[ve+ye,.54,-.301],[ve+ye,.72,-.33]],.021,v)}l(0,0,2.05,.65)})}function H(J,$,K){const ne=u(.086,.166),he=u(.019,.036),ve=h([5583913,5861466,13881024,5523251]);S(J,$,K,he,ne,[5583913,5861466,13881024,5523251].indexOf(ve),y()*1.62-.814)}function G(J,$,K,ne=!1){r(J,0,$,K,()=>{for(let ve of[-.344,.344])for(let le of[-.206,.206])R(ve,le,.051),t(ve,.55,le,.014,.83,x);for(let ve of[.214,.54,.89]){e(0,ve,0,.719,.038,.455,v,3);for(let le of[-1,1])e(le*.351,ve+.04,0,.014,.054,.452,x,3),e(0,ve+.04,le*.22,.72,.048,.014,x,3);if(ve>.8){for(let le=0;le<4;le++)S(-.287+le*.073,ve+.02,-.12,.031+le*.001,.119+y()*.072,le,y()-.49);E(-.189,ve+.02,.076,.213,.116,.061,-.19,3),E(-.197,ve+.081,.088,.19,.093,.071,.081,1);for(let le=0;le<5;le++)S(.043+le*.057,ve+.02,-.153,.022,.086+y()*.043,le%2,0)}else{for(let le=0;le<3;le++)S(-.21+le*.083,ve+.02,-.097,.034,.144+y()*.045,le,y()*1.47-.69);E(.161,ve+.02,.063,.219,.144,.092,.072,2),ve<.3&&E(.136,ve+.112,.046,.209,.138,.086,-.147)}}for(let ve of[-1,1]){o([[ve*.334,.844,-.159],[ve*.338,1.017,-.176],[ve*.349,1.047,.003],[ve*.338,1.017,.176],[ve*.334,.844,.16]],.012,v,22,25,10);for(let le of[-.206,.206])for(let ye of[.239,.574,.923])t(ve*.344,ye,le,.021,.039,x,22,"y",14)}const he=()=>{e(0,0,0,.346,.014,.209,11841698,22,.005);for(let le of[-1,1])e(le*.169,.017,0,.009,.044,.203,11841698,22,.004),e(0,.017,le*.101,.348,.044,.009,11841698,22,.004);for(let le=0;le<4;le++)r(-.1+le*.068,.021,.008,le*.28-.43,()=>{t(0,0,0,.012,.127,le%2?6568481:4745049,23,"z",14),t(0,0,.064,.014,.023,d,26,"z",16),t(0,0,-.016,.013,.054,11774859,24,"z",18)})};ne?a("tray",.126,.917,.073,he,.071):r(.127,.918,.057,-.074,he),l(0,0,.77,.46)})}function Z(J,$,K,ne=!1){r(J,0,$,K,()=>{e(0,1,-.21,1.06,2,.049,m,4);for(let he of[-.51,.51])e(he,1,0,.048,2,.482,11316894,4);for(let he=0;he<7;he++){const ve=.082+he*.316;if(e(0,ve,0,1.02,.035,.474,d,4),he===6)break;if(he<2)r(0,ve+.168,.229+(f()<.3?.13:0),0,()=>{e(0,0,-.173,.974,.285,.352,10398622,4),e(0,.036,.036,.185,.021,.046,x,3)});else if(he%2&&!ne)for(let le=0;le<12;le++)r(-.433+le*.077,ve+.143,.02,0,()=>{e(0,0,0,.069,.25,.28,h([_,g,m,d,p]),6),e(0,.021,.143,.045,.087,.006,14670787)},0,u(-.075,.075));else for(let le=0;le<7;le++)H(-.399+.126*le,ve+.021,u(-.08,.135))}l(0,0,1.08,.51)})}let re=0;function X(J,$,K,ne,he=2.04){r(J,0,$,K,()=>{t(0,2.224,0,.018,he+.16,x,3,"x");for(let ye of[-1,1])t(he/2*ye,1.19,0,.018,2.1,v),t(he/2*ye,.108,0,.02,.46,v,3,"z"),R(he/2*ye,.2,.044),R(he/2*ye,-.2,.044);function ve(){let ye=new Mn(he,1.91,120,20),Ye=ye.attributes.position;for(let ce=0;ce<Ye.count;ce++){let _e=Ye.getX(ce)+he/2,Ee=Ye.getY(ce);Ye.setXYZ(ce,_e,Ee+1.18+.019*Math.cos(_e*7.2)+.005*Math.sin(19*_e),Math.sin(34*_e+.46*Math.sin(7*_e+Ee*2))*(.07+.022*Math.cos(Ee*2+_e))+.031*Math.sin(Ee*2+_e*5))}ye.computeVertexNormals(),s.draw(ye,0,0,0,1,1,1,10598059,6);for(let ce=0;ce<12;ce++)i((ce+.4)*he/12,2.18,0,.068,.006,v,"x")}const le=a(ne||"partition"+re++,-he/2,0,0,ve);le.userData.fabricWidth=he,l(0,0,he,.12,ne||"")})}return{iv:U,basin:k,bed:O,seats:I,chair:q,trolley:G,cabinet:Z,curtain:X,bottle:H}}const rn=[-6,-16,-26],Er=["処置室","四〇二号室","レントゲン室"],Kx=[-.92,.43,-.82];function Jx(s){const e=Bx(s),{box:t,rod:n,ball:i,hoop:r,group:a,mobile:o,tube:c,panel:l,block:u,rand:h,pick:f,r:d,setZone:m}=e,{cream:M,blue:g,lake:p,ink:x,rust:v,iron:_,silver:S,green:E,black:b}=Bi,{iv:y,basin:R,bed:w,seats:P,chair:C,trolley:B,cabinet:N,curtain:U,bottle:k}=jx(e),{button:O,hallLight:q,screw:I,consoleCabinet:H,signal:G}=rf(e),Z=[-1,1],re=[],X=[];function J(F,j,se,oe,D=2.25){X.push({id:F,x:j,y:se,z:oe,d:D})}function $(F,j,se,oe,D=0){a(F,D?2.88:3.28,j,se,()=>{for(let Oe of Z)n(.51*Oe,D?.35:.105,0,.006,D?.7:.21,b);a(0,0,0,0,()=>{t(0,0,0,1.37,.101,.254,8947833,4),t(0,-.052,0,1.48,.028,.314,M,3);for(let Ae of Z)t(Ae*.684,-.104,0,.059,.093,.24,S,4);const Oe=()=>{for(let Ae of Z)n(0,-.112,Ae*.074,.022,1.33,oe?15136988:10001038,oe?11:4,"x")};oe?o(oe,0,0,0,Oe):Oe()},0,D)}),oe&&re.push([F,3.06,j])}function K(F,j,se,oe=0){a(F,0,j,oe,()=>{if(t(0,1.75,0,se,3.5,.164,15262416,1),t(0,.64,.087,se,1.28,.017,7903637,1),t(0,1.28,.103,se,.037,.028,3755337,4),t(0,.076,.109,se,.152,.061,3425089,4),se>=1.15){n(0,.864,.192,.038,se-.14,8606777,5,"x",26);for(let D of Z)i(D*(se/2-.067),.864,.192,.037,.038,.038,5255194,5,13),n(D*(se/2-.079),.864,.192,.04,.021,_,be.nickel,"x",20);for(let D=-se/2+.18;D<=se/2-.125;D+=.916)n(D,.85,.134,.012,.128,_,3,"z"),n(D,.84,.097,.045,.034,v,3,"z")}})}function ne(F,j){t(F,1.75,j,.392,3.5,.49,15788761,1),t(F,.63,j,.405,1.26,.506,8561050,1),t(F,1.27,j,.416,.049,.518,E,3),t(F,.077,j,.42,.15,.527,x,4),t(F,3.296,j,.47,.42,.56,M,1),u(F,j,.42,.52)}function he(F,j,se,oe,D=0){a(F,0,j,oe,()=>{t(0,.363,0,se,.726,.19,8495772,1),t(0,.736,.02,se,.059,.351,S,4),t(0,.071,.12,se,.142,.039,4474951,3),t(0,3.225,0,se,.55,.24,14933963,1),t(0,2.994,.085,se,.108,.16,6906707,4);for(let Ae of[.823,1.013,2.346,2.44,2.909])t(0,Ae,.03,se,.046,.081,4738629,3);let Oe=(se-.12)/4;for(let Ae=0;Ae<=4;Ae++){let je=(Ae-2)*Oe;if(t(je,1.844,.032,Ae===2?.076:.038,2.16,.097,5067082,3),t(je+.016,1.842,.085,.009,2.12,.012,_,3),Ae<4){let xe=je+Oe/2;if(d()<.7&&t(xe,.94,.084,.162,.025,.05,_,3),d()<.65&&t(xe,2.68,.013,Oe-.034,.417,.016,12106919,16),(D||d()<.24)&&t(xe,1.67,.001,Oe-.038,1.28,.014,9869713,16),!D&&d()<.3)for(let at=0;at<8;at++){let ze=je+.03+h(0,Oe-.07),He=d()<.5?1.047:2.317,L=h(.032,.185)*(He<2?1:-1);const T=new At;T.setAttribute("position",new pt([ze-.039,He,.021,ze+.039,He,.021,ze+h(-.045,.045),He+L,.021],3)),T.setAttribute("uv",new pt([0,0,1,0,.5,1],2)),T.computeVertexNormals(),e.draw(T,0,0,0,1,1,1,8621961,7)}}}n(0,1.102,.182,.018,se-.05,_,3,"x");for(let Ae of Z)n((se/2-.14)*Ae,1.097,.117,.023,.15,v,3,"z");if(D){const Ae=D===2?21:10;for(let je=0;je<Ae;je++)a(0,2.869-je*.092,.194,0,()=>t(0,0,0,se-.12,.081,.021,7501673,4),-.23,.007*je);for(let je of Z)n((se/2-.32)*je,2.93-Ae*.055,.223,.005,Ae*.11,5064507)}})}function ve(F,j,se,oe){t(F,3.583,j,se,.161,oe,11184018,1);let D=Math.ceil(se/.79),Oe=Math.ceil(oe/.82),Ae=se/D,je=oe/Oe;for(let xe=0;xe<=D;xe++)t(F-se/2+xe*Ae,3.493,j,.022,.021,oe,6776927,4);for(let xe=0;xe<=Oe;xe++)t(F,3.487,j-oe/2+je*xe,se,.019,.018,6776926,4);for(let xe=0;xe<D*Oe*.042;xe++){let at=F-se/2+Ae*(.5+Math.floor(d()*D)),ze=j-oe/2+je*(.5+Math.floor(d()*Oe));t(at,3.478,ze,Ae-.018,.026,je-.018,x);for(let He of Z)n(at+He*.103,3.457,ze,.028,je,_,3,"z");d()<.7&&a(at,3.309,ze,0,()=>t(0,0,0,Ae-.037,.034,je-.05,9012854,1),h(-.46,.45),h(-.36,.29)),c([[at-.084,3.5,ze],[at+.029,3.2,ze+.09],[at-.133,h(2.23,2.97),ze-.073],[at+.06,3.18,ze-.22],[at+.14,3.5,ze]],.008,b,0,22)}}function le(F,j,se){for(let oe=0;oe<4;oe++){let D=F+.136*oe;n(D,3.135,j,oe?.027:.063,se,oe===2?8664872:9341559,3,"z");for(let Oe=-se/2+.47;Oe<se/2;Oe+=2.44)n(D,3.135,j+Oe,oe?.044:.078,.082,v,3,"z")}for(let oe=-se/2;oe<se/2;oe+=2.44){t(F+.21,3.033,j+oe,.704,.03,.036,_,3);for(let D of Z)n(F+.205+D*.313,3.253,j+oe,.01,.439,x)}}function ye(F,j,se,oe,D,Oe=.82,Ae=.239,je=!1){a(j,se,oe,D,()=>{t(0,0,0,Oe+.024,Ae+.023,.045,_,3),l(F,0,0,.026,Oe,Ae,0,0,0,je?be.film:be.sign)})}function Ye(F,j,se,oe,D,Oe,Ae,je,xe,at){const ze=new Mn(D,Oe,14,16),He=ze.attributes.position,L=j*13.298+oe*31.142;for(let T=0;T<He.count;T++){const Q=He.getX(T)/D,Me=He.getY(T)/Oe,pe=.5-Me;let Te=at?.003+.018*pe*pe+.006*Math.sin(13*Q+L)*pe+.039*pe**9*(.5+.47*Math.cos(Q*4+L)):6e-4+.011*(2*Math.abs(Q))**6*(.5+Me)**3+.007*(2*Math.abs(Me))**5*(Q+.5);Te+=.003*Math.sin(17*Q+L+Me*7)*(.5+Me)*pe,He.setZ(T,Te)}ze.computeVertexNormals(),a(j,se,oe,Ae,()=>e.draw(ze,0,0,0,1,1,1,16184035,be.sign,null,F),je,xe)}function ce(F,j,se,oe,D,Oe=-tt,Ae=.257){Ye(oe,F,j,se,Ae,Ae*1.406,D,Oe,Oe?0:h(-.08,.08),!1)}function _e(F,j,se,oe,D){a(F,j,se,oe,()=>{const Oe=h(-.073,.067);Ye(D,0,0,.006,.469,.653,0,0,Oe,!0);for(let Ae of Z)a(Ae*.159,.32+Ae*Oe*.158,.012,0,()=>{t(0,0,0,.106,.043,.002,11771507,24);for(let je of Z)for(let xe=-4;xe<5;xe++)t(.052*je,.0046*xe,28e-5,.002+.004*Math.abs(Math.sin(xe*3.29+F)),.0047,.0013,11376491,24)},0,.17*Ae)})}function Ee(F,j){a(F,0,j,-tt,()=>{t(0,.602,0,.68,1.18,.2,10918784,4),t(0,.602,.104,.62,1.09,.018,5792349,4),n(0,.758,.139,.199,.067,5918010,3,"z",24),r(0,.758,.181,.174,.019,S),l("fire",0,.308,.136,.371,.14),i(0,1.46,.08,.082,.082,.073,16722197,17),n(0,1.46,.035,.129,.072,_,3,"z",16)})}function ke(F,j,se,oe=2.556,D=1.36){for(let Oe of Z)n(F+Oe*D*.384,(oe+3.524)/2,j,.009,3.54-oe,x);ye(se,F,oe,j,0,D,.35),l("exit",F,oe,j-.026,D,.34,ht)}function Re(F,j){e.setZone("entrance"+j),a(2.236,0,F,-tt,()=>{t(0,2.881,0,1.85,1.24,.21,M,1),t(0,2.521,0,1.85,.347,.24,E,4),t(0,2.521,.128,1.664,.254,.022,6124134,7);for(let se of Z)t(se*.896,1.169,0,.078,2.34,.292,5397841,3),t(se*.92,1.159,.155,.069,2.32,.062,10063732,4);t(0,2.334,0,1.86,.087,.27,_,3),t(0,.008,0,1.792,.017,.272,7962490,3),o("door"+j,0,0,.113,()=>{t(0,1.155,0,1.76,2.29,.063,j===2?6910568:11514522,36,.009),t(0,.16,.039,1.67,.268,.02,_,3),t(0,1.65,.041,.703,.508,.02,x,3),t(0,1.65,.049,.666,.456,.01,3359293,7);for(let oe of Z){n(.676,1.109,.098*oe,.022,.369,S,be.nickel,"y",24);for(let D of[.951,1.28])n(.676,D,.063*oe,.018,.107,_,3,"z")}t(.33,1.08,.036,.356,.149,.006,5327930,be.nickel,.002),l("slide",.33,1.08,.04,.344,.137);for(let oe of Z)I(.33+oe*.157,1.08,.042,.006);for(let oe of Z){t(oe*.855,1.146,.034,.017,2.227,.009,4603958,be.rubber,.003);for(let D of[.31,2.066])I(oe*.842,D,.042);for(let D of[1.414,1.885])I(oe*.346,D,.08,.006)}a(-.633,.504,.037,-.031,()=>{t(0,0,0,.161,.079,.008,5457206,be.alloy,.003),l("inventory",0,0,.005,.149,.069,0,0,0,be.ink);for(let oe of Z)I(oe*.071,0,.007,.0037)});for(const oe of Z){for(let D of[-.82,-.415,0,.415,.82])I(D,.245,.052);for(let D of[-1,1]){t(.35*D,1.65,.064*oe,.028,.509,.027,7433565,be.nickel,.006),t(0,1.65+.246*D,.064*oe,.723,.023,.027,7433565,be.nickel,.006);for(let Oe of[.951,1.28])n(.676,Oe,.047*oe,.041,.026,7233869,be.alloy,"z",20),se(.676,Oe,.061*oe)}t(0,1.65,.06*oe,.67,.457,.006,4218971,be.frosted)}function se(oe,D,Oe){r(oe,D,Oe,.033,.003,S,"z",be.alloy)}}),u(0,0,1.845,.185,"door"+j),ye("room"+j,0,2.528,.16,0,1.29,.288,!0),q(j),t(1.246,2.235,.424,.102,.303,.719,_,4,.008),t(1.246,2.235,.13,.157,.342,.156,x,be.nickel,.013);for(let se of Z)a(1.246+.055*se,2.235,.424,se*tt,()=>{l("room"+j,0,0,0,.706,.284,0,0,0,be.film);for(let oe of Z){t(0,oe*.144,.001,.721,.014,.011,_,be.nickel,.003),t(oe*.351,0,.001,.014,.293,.011,_,be.nickel,.003);for(let D of Z)I(.342*oe,.131*D,.008,.0044)}})}),J("door"+j,2.22,1.36,F+.12,2.57)}function $e(F,j,se,oe,D=1.221){a(j,D,se,oe,()=>{O(F)}),J(F,j,D,se,3.04)}m("spine");for(let F=0;F<12;F++){let j=4.4-F*3.2;he(-2.25,j,3.2,tt,F===4||F===10?1:0),ne(-2.175,j+1.6),t(0,3.361,j+1.6,4.5,.28,.29,11842211,1),F%2===1&&n(-.9,3.424,j,.068,.096,_),$(0,j,0,F===0||F===4||F===9?"strip"+F:"",F===6?.305:0)}K(0,6,4.5,ht),K(0,-32.4,4.5),t(0,-.094,-13.2,4.62,.188,38.41,16053226,2),u(-2.283,-13,.32,39),u(0,6,4.73,.21),u(0,-32.4,4.74,.21),ve(0,-13.2,4.5,38.4),le(1.518,-13.2,38.4);for(let F of[-.4,-9.997,-19.62,-29.2])ne(2.185,F);ke(.044,-1.4,"ward"),ke(-.161,-12.2,"east"),ke(.164,-22.4,"last");for(let F of[-9.1,-18.527,-29.43])Ee(2.041,F);for(let F of[3,-7,-17,-27])for(let j=0;j<3;j++)c([[-1.9,3.425,F],[-1.48,2.939-j*.093,F-.46],[-.828,3.144-j*.223,F-2.66],[-.411,3.52,F-3.013]],.008,x,0,26);for(let[F,j]of[[6,4.928],[1.93,-3.525],[-5.375,-13.525],[-15.375,-23.525],[-25.375,-32.4]])K(2.25,(F+j)*.5,F-j,-tt),u(2.25,(F+j)*.5,.193,F-j);m("reception"),u(2.25,3.444,.22,3.1),K(4.006,5.117,3.56,ht),K(4.006,1.836,3.56),K(5.777,3.486,3.24,-tt),t(4,-.1,3.5,3.51,.2,3.4,12958367,2),ve(4,3.5,3.5,3.4),N(5.431,3.102,-tt),$(3.857,3.33,tt,"deskbulb"),a(2.24,0,3.429,-tt,()=>{t(0,.47,0,3.01,.94,.3,p,4),t(0,.957,.066,3.18,.09,.867,10843219,27,.021),t(0,2.96,0,3.15,1.09,.217,M,1);for(let F of[-1.49,-.521,.521,1.49])t(F,1.696,0,.039,1.48,.077,_,3);for(let F of[-1,1])t(F,1.708,0,.92,1.384,.028,5599600,13);o("shutter",0,2.398,0,()=>{t(0,.72,0,1,1.44,.079,7240048,3);for(let F=0;F<16;F++)t(0,.046+F*.09,.049,1,.014,.018,4277823,3)}),ye("night",0,2.644,.138,0,2.2,.386,!0),ye("schedule",1.016,1.694,.057,0,.638,.751),l("poster",-1.353,1.636,.055,.207,.301,0,0,-.085),Wx(e),Hx(e),t(0,1.028,.305,.437,.051,.31,E,6),o("ticket",0,1.056,.305,()=>l("ticket",0,.006,0,.334,.22,-.047,-tt,0,be.film));for(let F=0;F<6;F++)ce(.816,1.005+.003*F,.282,"log",h(-.24,.24),-tt,.229);n(.424,1.099,.186,.06,.193,7044204,3,"y",28),n(.424,1.196,.186,.057,.002,b,7,"y",28),r(.424,1.198,.186,.059,.0035,_,"y",be.nickel),r(.424,1.014,.186,.059,.004,x,"y",be.rubber);for(let F=0;F<7;F++)a(.424+h(-.036,.036),1.192,.193+Math.cos(F*1.927)*.026,0,()=>{n(0,0,0,.006,.205,F%3?1651758:11764025,5,"y",6),n(0,.112,0,.006,.019,12887924,5,"y",7,.258),n(0,.123,0,.0018,.006,x,7,"y",7,.04)},h(-.19,.19),h(-.181,.17))}),u(2.045,3.441,.643,3.013),J("desk",1.964,1.197,3.43,2.462),ye("roster",2.05,1.741,.655,-tt,1.678,.776,!0),a(2.018,0,1.221,-tt,()=>{for(let F=0;F<3;F++)G("dot"+F,0,1.961-.229*F,0,.046)}),J("roster",2,1.62,.652),ye("map",.03,1.7,5.853,ht,1.64,.924,!0),J("map",.03,1.54,5.81),P(-1.612,3.305,tt),C(-1.13,-.437,.802,"runner"),y(-1.695,-1.31),B(1.602,-2.22,-.21),w(-1.192,-6.848,-.136),y(-1.541,-8.184),P(1.633,-7.64,-tt),B(-1.613,-11.25,.183),C(1.24,-11.86,-2.6),P(-1.579,-14.52,tt),w(1.215,-17.64,.249),y(1.781,-18.78),C(-1.403,-21.057,.752),P(1.643,-21.36,-tt,"jumpSeat"),B(-1.69,-24.23,ht),C(.866,-27.345,-.707),P(-1.723,-29,tt);for(let F of[-2.648,-6.133,-8.513,-10.693,-17.401,-21.526,-28.312,-31.36])_e(2.149,1.82,F,-tt,f(["poster","aid","notice","chart"]));for(let F of[-6.02,-16.006,-26.25])a(2.09,2.625,F,-tt,()=>{n(0,0,0,.243,.067,6708046,3,"z",52),l("clock",0,0,.042,.457,.457),r(0,0,.041,.224,.013,9600603,"z",be.alloy),r(0,0,.049,.213,.004,_,"z",be.nickel),n(0,0,.047,.015,.009,x,be.bakelite,"z",24),I(0,0,.053)});for(const F of[-.68,.68])t(F,1.177,-32.235,1.34,2.354,.083,6517617,4),t(F,1.691,-32.175,.911,.449,.068,x,7),n(F*.244,1,-32.14,.033,.556,_);ye("exit",0,2.636,-32.21,0,1.166,.357,!0),ye("noentry",0,1.389,-32.106,0,1.232,.29),J("endwall",0,1.44,-32);for(let[F,j]of rn.entries()){const se=j+1.55;Re(se,F),m("bay"+F),K(6.46,j-4,8.48,0),K(6.46,j+4,8.48,ht);for(let oe of Z)u(6.46,j+oe*4,8.48,.23);if(u(10.62,j,.26,8),F===2)K(10.62,j,8,-tt);else for(let oe of[j-2,j+2])he(10.62,oe,4,-tt,F===0?1:2);ve(6.45,j,8.41,8),t(6.45,-.098,j,8.41,.196,8,F===0?14477279:F===1?14010543:11186095,2);for(let oe=0;oe<2;oe++)$(4.38+3.66*oe,j,tt,oe===1?"roomlamp"+F:"",oe?.03:.196),le(3.019+6.374*oe,j,8);for(let[oe,D]of[[j-4,se-.928],[se+.928,j+4]]){const Oe=(oe+D)/2;t(2.348,.615,Oe,.04,1.23,D-oe,8756365,1),t(2.362,1.236,Oe,.05,.056,D-oe,E,3),t(2.362,.08,Oe,.06,.16,D-oe,x)}ye("exit",2.446,2.622,se,tt,1.115,.28,!0),_e(2.391,1.786,j-.463,tt,"notice"),_e(6.184,1.834,j+3.895,ht,F===2?"film":"aid");for(let oe=0;oe<3;oe++)l("chart",3.61+oe*.34,1.768,j-3.886,.31,.423,0,0,h(-.083,.075))}m("treatment"),U(6.915,-7.62,0,"drape",2.46),w(6.978,-8.736,tt),y(8.08,-8.106),$e("call0",6.97,-9.706,0,1.407),J("drape",6.866,1.38,-7.63,2.364),B(5.599,-6.915,.181,!0),N(3.68,-9.495,0,!0),N(4.804,-9.495,0),R(9.735,-9.568,0),R(8.933,-9.568,0),t(9.756,1.793,-6.31,.123,2.043,2.164,4610391,3),t(9.678,1.78,-6.31,.04,1.876,2,10071724,7),u(9.74,-6.322,.188,2.16),t(7.744,.684,-2.845,2.72,.102,.886,12105890,4,.024);for(let F of Z)for(let j of Z)n(7.744+F*1.281,.341,-2.845+j*.351,.027,.685,_);for(let F=0;F<13;F++)k(7.97+h(-.918,.916),.737,-2.766+h(-.191,.168));u(7.744,-2.845,2.72,.886),ce(6.81,.746,-2.972,"note0",.061),J("note0",6.81,.82,-3.013),C(4.897,-3.186,2.69),ye("ward1",6.988,2.51,-9.828,0,1.368,.345,!0),m("beds");for(let F=0;F<3;F++){const j=4.133+F*2.403;w(j,-18.506,0,F===1?"sheet":""),F<2&&(U(j+1.143,-18.46,tt,"",2.469),y(j+1.375,-17.459)),ye("no"+F,j,1.664,-19.813,0,.645,.264,!0),n(j,1.308,-19.825,.052,.661,_,3,"x"),F!==1&&l("chart",j,1.072,-17.452,.24,.33)}a(7.011,1.16,-19.774,0,()=>{t(0,0,0,.129,.163,.047,12497562,be.pearl,.011),n(0,0,.029,.038,.017,_,be.nickel,"z",28),n(0,0,.047,.026,.031,x,be.rubber,"z",18);for(let F=0;F<7;F++)n(0,0,.064+.006*F,.017-F*.001,.004,x,be.rubber,"z",18);for(let F of Z)I(0,.065*F,.026,.006)}),c([[7.011,1.16,-19.681],[7.051,1.141,-19.63],[7.147,1.004,-19.392],[7.146,.41,-19.183],[7.092,.081,-19.093],[7.015,.031,-18.861],[6.833,.024,-18.257],[6.53,.033,-18.138],[6.553,.025,-18.005]],.008,3551526,be.rubber,63),o("cord",6.536,0,-17.462,()=>{c([[.017,.025,-.543],[.012,.023,-.174],[-.052,.023,.096],[0,.051,.18]],.008,3551526,be.rubber,26);for(let F=0;F<6;F++)n(0,.051,.157+.007*F,.012+F*.001,.005,x,be.rubber,"z",14);t(0,.055,.289,.128,.09,.197,M,36,.029),t(0,.056,.289,.129,.007,.199,6179389,be.rubber,.003),n(0,.104,.289,.048,.013,x,be.nickel,"y",32),r(0,.112,.289,.043,.004,10653288,"y",be.alloy),i(0,.112,.289,.041,.022,.041,15677475,21,30);for(let F of Z)n(F*.042,.099,.349,.005,.004,_,be.nickel,"y",12)}),J("cord",6.532,.469,-17.184,2.394),$e("call1",6.529,-17.419,0,.836),N(9.711,-12.535,ht),N(8.588,-12.535,ht),B(4.362,-12.848,ht),C(7.501,-13.369,-2.308),ce(4.373,.999,-13.07,"note1",.04),J("note1",4.373,1.06,-13.07),ye("ward2",6.68,2.322,-19.798,0,1.36,.34),m("radiology"),a(7.61,0,-27.32,0,()=>{t(0,.309,0,.807,.638,1.21,g,4,.048),t(0,.773,0,1.003,.267,2.67,6056038,4,.073),t(0,.952,0,.883,.111,2.495,9999488,7,.041),t(.855,1.647,-.439,.323,3.294,.393,9473667,4,.029),t(.46,2.25,-.438,1.386,.274,.253,p,4,.038),n(0,2.05,-.439,.279,.462,S,4,"y",24),n(0,1.821,-.439,.193,.17,x,3,"y",18),t(0,1.719,-.439,.411,.113,.394,M,4,.017);for(let F of Z)a(.497*F,.784,.027,F*tt,()=>{t(0,0,0,2.474,.195,.018,3488566,3,.009),t(0,0,.009,2.09,.087,.019,_,be.nickel,.009);for(let j of[-1.139,-.85,0,.85,1.139])I(j,0,.022,.01);for(let j=-5;j<=5;j++)t(.187*j,.075,.012,.083,.012,.006,x,be.rubber)}),n(.854+F*.11,1.691,-.236,.019,3.162,S,be.nickel,"y",16),t(F*.168,1.621,-.453,.033,.113,.229,_,be.nickel,.009);for(let[F,j]of[[2.201,.278],[1.936,.281],[1.865,.28],[1.807,.197]])r(0,F,-.439,j,.012,x,"y",be.rubber),r(0,F+.018,-.439,j,.006,S,"y",be.nickel);n(0,1.648,-.44,.126,.053,x,be.rubber,"y",36),n(0,1.613,-.44,.099,.021,3753026,be.glass,"y",36),t(0,1.721,-.237,.363,.078,.014,3422517,be.rubber,.004);for(let F of Z){const j=F*.124;n(j,1.723,-.209,.032,.061,x,be.bakelite,"z",32),n(j,1.723,-.177,.022,.005,12825482,be.alloy,"z",20);for(let se=0;se<14;se++)n(j+Math.cos(se*.449)*.032,1.723+Math.sin(se*.449)*.032,-.201,.003,.035,3290935,be.rubber,"z",7);I(j,1.723,-.172)}for(let F=-8;F<=8;F++)t(.009*F,1.709,-.229,.002,F%4?.012:.027,.003,M,be.paper);for(let F=-13;F<=13;F++){let j=F*.084;a(.282*Math.sin(j),1.899,-.439+.282*Math.cos(j),j,()=>t(0,0,0,.004,F%4?.017:.033,.003,x,be.rubber))}t(.855,1.606,-.185,.359,.534,.129,12235932,4,.027),t(.855,1.624,-.113,.318,.438,.019,5593425,3,.01),t(.855,1.736,-.096,.264,.16,.022,x,be.bakelite,.01),l("meter",.855,1.736,-.083,.237,.136);for(let F of Z){for(let se of[1.421,1.821])I(.855+F*.142,se,-.099);let j=.855+F*.077;n(j,1.52,-.084,.052,.056,x,be.bakelite,"z",32),r(j,1.52,-.082,.056,.006,_,"z",be.nickel),a(j,1.52,-.048,0,()=>t(0,.006,0,.022,.089,.023,M,be.pearl,.006),0,F*.67),c([[j,1.344,-.201],[j,1.193,-.152],[j+F*.051,.825,-.302],[j,.62,-.441]],.014,b,be.rubber,18)}c([[.84,2.469,-.492],[.254,2.813,-.663],[-.383,2.486,-.559],[-.18,2.193,-.527]],.019,2566441,be.rubber,33),c([[.838,2.464,-.412],[.234,2.95,-.367],[-.316,2.533,-.307],[0,2.199,-.401]],.022,b,7,28),u(0,0,1,2.71),u(.8,-.446,.4,.4)}),a(10.394,0,-24.463,-tt,()=>{t(0,1.684,0,2.24,1.15,.233,6780017,3);for(let F=-1;F<=1;F++){let j="film"+(F+1);t(F*.651,1.677,.139,.63,.916,.046,792349,7),o(j,F*.651,1.677,.165,()=>l("film",0,0,0,.585,.875,0,0,0,be.film)),F===0&&o("haunted",0,1.677,.17,()=>l("haunt",0,0,0,.585,.875,0,0,0,be.film))}}),J("film",10.19,1.534,-24.474),$e("call2",10.317,-23.136,-tt),N(9.487,-29.495,0,!0),N(4.036,-29.518,0),U(5.26,-26.25,0,"",2.667),B(3.33,-26.3,tt),C(5.633,-29.123,.41),H(),u(7,-22.428,2.516,.661);for(let F=0;F<8;F++)ce(6.36,1.04+F*.004,-22.483,"log",h(-.326,.363));ce(7.601,1.045,-22.546,"note2",.187),J("note2",7.601,1.14,-22.596),ye("ward3",7.232,2.164,-29.818,0,1.594,.32,!0);for(let F=5;F>-32;F-=3){m("floor"+Math.floor(F/9));for(let j=0;j<58;j++){let se=f(Z)*(j<35?h(1.318,2.048):h(.03,1.93)),oe=F+h(-1.09,1.66),D=h(.012,.092);a(se,.009,oe,h(0,ht),()=>{if(j%4===0)t(0,0,0,D,h(.008,.035),D*.629,f([9208427,11246980,6575684]),1);else{let Oe=f([8671781,6438952,4601123,13212240,7758385]);i(0,0,0,D*.406,D*.109,D,Oe,15,5)}},h(-.157,.17),h(-.12,.13))}for(let j=0;j<6;j++){let se=h(-1.945,1.942),oe=F+h(-.871,.875);ce(se,.008+h(0,.005),oe,f(["chart","log","chart","notice"]),h(-ht,ht),-tt,h(.127,.243))}}for(let F=0;F<3;F++){m("bay"+F);for(let j=0;j<36;j++)ce(h(2.774,10),.011+h(0,.007),rn[F]+h(-3.77,3.686),f(["chart","log","notice","chart"]),h(-ht,ht),-tt,h(.137,.236))}m("canopy");for(let F=-31;F<=8;F+=4.97){const j=h(-6.4,-4.1);n(j,1.82,F,.181,10,4338473,5,"y",10,.49);for(let se=0;se<9;se++){const oe=h(-.34,4.366),D=h(-.816,1.398),Oe=h(.616,2.066),Ae=h(-2.243,2.45);c([[j,oe,F],[j+D*.34,oe+Oe*.42,F+Ae*.227],[j+D,oe+Oe,F+Ae]],.024,3878434,5,6,5);for(let je=0;je<19;je++){let xe=h(.488,1.041),at=j+D*xe+h(-.447,.39),ze=oe+Oe*xe+h(-.51,.44),He=F+Ae*xe+h(-.561,.524);a(at,ze,He,h(0,ht),()=>i(0,0,0,.088,.019,.16,f([10519093,7689009,8863261,7694897,10895637]),15,5),h(-.8,.8))}}}for(let F of[2.96,-3.18,-10.124,-18.655,-26.48])for(let j=0;j<6;j++){let se=h(-2.601,-2.46),oe=h(1.66,2.95),D=F+h(-.299,.292),Oe=h(.339,1.797);c([[se,oe,D],[se-.036,oe-Oe*.3,D+.09],[se,oe-Oe*.7,D-.06],[se,oe-Oe,D+.11]],.006,4797983,0);for(let Ae=0;Ae<18;Ae++)a(se,oe-Oe*Ae/18,D+h(-.115,.191),h(-1,1),()=>i(0,0,0,.033,.052,.015,f([4345888,8418598,7232295]),15,6))}for(let F=0;F<4;F++)a(3,1,-13,F*tt,()=>l(null,0,0,-32,64.05,29,0,0,0,be.sky));return Gx(e),e.flush(),{...e,lights:re,spots:X}}function Yx(s,e){const t=new hc,n=new Ia,i=Array.from({length:5},()=>new vn(1,1,{type:e.texture.type,depthBuffer:!1,minFilter:zt,magFilter:zt})),r={img:{value:null},stepUV:{value:new De},isFirst:{value:0}},a=new bn({depthTest:!1,depthWrite:!1,uniforms:r,vertexShader:`varying vec2 v;
   void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 v;uniform vec2 stepUV;uniform sampler2D img;uniform float isFirst;
   vec3 tap(float x,float y){return texture2D(img,v+vec2(x,y)*stepUV).rgb;}
   void main(){
      vec3 q=(tap(-1.,1.)+tap(1.,1.)+tap(-1.,-1.)+tap(1.,-1.))*.125;
      q+=(tap(-2.,0.)+tap(2.,0.)+tap(0.,2.)+tap(0.,-2.))*.0625;
      q+=(tap(-2.,2.)+tap(2.,2.)+tap(-2.,-2.)+tap(2.,-2.))*.03125+tap(0.,0.)*.125;
      if(isFirst>.5){
         float l=max(q.r,max(q.g,q.b));
         q*=mix(.018,.97,smoothstep(.055,.49,l))/(1.+.049*l);
      }
      gl_FragColor=vec4(q,1.);
   }`}),o=new Yt(new Mn(2,2),a);return o.frustumCulled=!1,t.add(o),{maps:i.map(c=>c.texture),resize(c,l){for(let u of i)c=Math.max(1,Math.ceil(c*.5)),l=Math.max(1,Math.ceil(l*.5)),u.setSize(c,l)},render(){let c=e;for(let l of i)r.img.value=c.texture,r.stepUV.value.set(.891/c.width,.891/c.height),r.isFirst.value=+(c===e),s.setRenderTarget(l),s.render(t,n),c=l}}}function Zx(s,e){const t=s.getContext(),n=e.texture.type===Nn?t.RGBA16F:t.RGBA8,i=t.getInternalformatParameter(t.RENDERBUFFER,n,t.SAMPLES),r=t.getInternalformatParameter(t.RENDERBUFFER,t.DEPTH_COMPONENT24,t.SAMPLES);return Math.max(0,...Array.from(i).filter(a=>a<=4&&r.includes(a)))}function $x(s,e){const t=$n(56246),n={time:{value:0},weather:e.weather,lit:e.lamp,beam:e.lampDir,light:e.lampPos,sky:e.surge,day:e.sunset},i=new bn({uniforms:n,transparent:!0,depthWrite:!1,side:Qt,vertexShader:`varying vec3 world;
   void main(){vec4 p=modelMatrix*vec4(position,1.);world=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`varying vec3 world; uniform float time,lit,sky;uniform vec3 beam,light;uniform sampler2D weather;
   float h(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));q+=dot(q,q.yzx+19.19);return fract((q.x+q.y)*q.z);}
   vec2 beads(vec2 q){
     vec2 cell=floor(q),p=fract(q)-.5;
     p+=vec2(h(cell)-.5,h(cell-45.)-.5)*.636;
     float d=length(p);
     float m=1.-smoothstep(.136,.184,d);
     return p*5.*m*step(.39,h(cell+107.));
   }
   void main(){
     vec2 uv=world.zy;
     vec2 cell=vec2(floor(uv.x*14.),0.);
     float rand=h(cell),r=uv.y*1.18+time*(.13+.31*rand)+rand*53.;
     float x=fract(uv.x*14.)-.5+.174*sin(uv.y*8.+rand*10.)+.084*cos(uv.y*29.);
     float lane=1.-smoothstep(.006,.038,abs(x));
     float trail=lane*(1.-fract(r))*.41;
     float drop=1.-smoothstep(.069,.116,length(vec2(x,(fract(r)-.078)*9.)));
     vec2 q=beads(uv*21.)+.56*beads(uv*47.);
     float dirt=texture2D(weather,vec2(.24,1.3)*uv.yx).r;
     vec3 V=normalize(cameraPosition-world);
     float side=abs(V.x),rho=(.25+.75*side*side);
     float torch=lit*smoothstep(.921,.999,dot(beam,normalize(world-light)))*max(0.,V.x);
     float edge=smoothstep(.615,.891,dirt)+.095*abs(q.y);
     float marks=trail+drop*.504+edge*.435+max(0.,q.y)*.857;
     float opacity=min(.58,(marks*.667+.019)*rho);
     vec3 tint=vec3(.032,.076,.105)*(1.+3.*sky)+torch*vec3(.336,.364,.353)*side*side;
     gl_FragColor=vec4(tint,opacity);
   }`}),r=new Yt(new Mn(38.34,2.116),i);r.position.set(-2.235,1.89,-13.2),r.rotation.y=Math.PI/2,s.add(r);const a=new At,o=2160,c=[];for(let h=0;h<o;h++){let f=-2.54-t()*4.2,d=t()*7.8,m=t()*41-33.1;for(let M=0;M<2;M++)c.push(f,d,m)}a.setAttribute("position",new pt(c,3));const l=new yu(a,new bn({transparent:!0,depthWrite:!1,blending:ga,uniforms:n,vertexShader:`uniform float time,sky;varying float alpha;
    void main(){
       float a=fract(position.z*913.39);float u=float(gl_VertexID%2);
       vec3 p=position;
       p.y=mod(p.y-time*(6.3+2.92*a),7.8)-2.33-u*(.093+.079*a);
       p.z+=.18*p.y+.096*sin(time*.37);
       vec4 v=modelViewMatrix*vec4(p,1.);
       alpha=(.022+.119*a)*(.2+u*.8)*smoothstep(-12.,-2.,v.z)*(1.+2.76*sky);
       gl_Position=projectionMatrix*v;
    }`,fragmentShader:`varying float alpha;
    void main(){gl_FragColor=vec4(.255,.443,.609,alpha);}`}));s.add(l);const u=[];for(const[h,f]of[[-.423,-1.645],[.212,-14.1],[4.692,-6.244],[8.858,-24.809]]){const d=new qn;for(let m=0;m<4;m++){let M=new Yt(new La(.0056,6,4),new zi({color:6455175}));M.position.set(h+t()*.04,0,f+t()*.057),d.add(M)}s.add(d),u.push(d)}return h=>{n.time.value=h.t;for(const[f,d]of u.entries())for(const[m,M]of d.children.entries()){let g=((h.t*.763+f*.35-m*.013)%1+1)%1;M.position.y=3.289-4.9*(g/.763)**2,M.scale.y=(1+g*12)/(1+m*.16),M.visible=M.position.y>.01}}}const of=s=>Math.min(1,Math.max(0,s)),Cn=s=>(s=of(s),s*s*(3-2*s)),{sin:Ft,cos:Qx,PI:Ss,exp:Tr}=Math;function ev(s){const e=[];for(const n of Object.values(s.moving)){if(n.name==="cord"){const m=n.children[0].geometry,M=m.attributes.position,g=M.array.slice();let p=NaN;e.push(()=>{const x=n.userData.origin.z-n.position.z;if(x!==p){p=x;for(let v=0;v<M.count;v++){const _=g[v*3],S=g[v*3+2],E=of((S+.543)/.677);E>=1||(M.setX(v,_+.348*x*Ft(2*Ss*E)*Ft(Ss*E)),M.setZ(v,S+x*(1-Cn(E))))}M.needsUpdate=!0,m.computeVertexNormals()}});continue}const i=n.userData.fabricWidth;if(!i&&n.name!=="sheet")continue;const r=n.children[0].geometry,a=r.attributes.position,o=a.array.slice();a.setUsage($f);const c=new Float32Array(21),l=new Float32Array(21),u=new Float32Array(21),h=new Float32Array(21),f=i||1;n.children[0].frustumCulled=!1;let d=-1;e.push((m,M)=>{let{x:g,z:p,t:x}=m,v=Math.hypot(g-n.position.x,p-n.position.z);const _=n.userData.pull??-1;if(_<d||M===0&&d<0)for(let S of[c,l,u,h])S.fill(0);if(d=_,!(v>12&&_<0)){if(i){const S=_>=0,E=(1-Cn((v-.9)/2.2))*(1.3+.6*Ft(x*3)),b=S?Cn((_-.024)/.746):0,y=Math.max(1,Math.ceil(M*144)),R=M/y;for(let P=0;P<y;P++){l[0]=b;for(let C=1;C<=20;C++){let B=C/20;const N=S?Cn((_-.023-B*.254)/.751):0,U=(l[C-1]+l[Math.min(20,C+1)]-2*l[C])*1230;c[C]+=R*((N-l[C])*(274-B*83)+U-c[C]*(19-6*B));const k=(u[C-1]+u[Math.min(20,C+1)]-2*u[C])*931;h[C]+=R*(k-44*u[C]-7.7*h[C]+(c[C]*3.91+E*1.28+Ft(x*1.17+B*4)*.453)*B)}for(let C=1;C<=20;C++){l[C]+=c[C]*R,u[C]+=R*h[C];const B=(S?.192:.098)*C/20;Math.abs(u[C])>B&&(u[C]=Math.sign(u[C])*B,h[C]*=-.13)}}for(let P=0;P<2541;P++){const C=P/121|0,B=P%121/120,N=C/20,U=o[P*3],k=o[P*3+1],O=Math.min(1.039,Math.max(0,l[C]));let q=B*Ss*24+.78*Ft(k*1.74+U*3.176)+.66*N*Ft(x*2.08+U*7.171);const I=N*.017*Ft(U*2.14+x*1.34+k),H=Math.sin(N*Ss)*.018*c[C]*B;let G=U*(1-.853*O)+H+.0077*Ft(q*2)*O+I,Z=k+(.046*c[C]+.026*O)*N*N*B+.006*Ft(x*2.3+U)*N*N,re=o[P*3+2]*(1-O)+O*.113*Ft(q)+u[C]*(.36+.64*B)+I+.014*N*Ft(9*U+x+k*2);a.setXYZ(P,G,Z,re)}const w=(a.count-2541)/12;for(let P=2541;P<a.count;P++){let C=(Math.floor((P-2541)/w)+.4)/12;a.setX(P,o[P*3]-C*f*.853*b)}}else for(let S=0;S<a.count;S++){let E=o[3*S],b=o[3*S+1],y=o[3*S+2];const R=Math.exp(-((E-.045)**2*12+(y+.217)**2*3.76)),w=_-Math.hypot(E,y+.136)*.23,P=_<0?.022*(.52+.48*Ft(x*2.36)):.207*Tr(-((w-.504)**2)*41)-.067*Cn((w-.568)*6.65),C=w>.66?Math.sin((w-.66)*24)*Tr(-(w-.66)*4.3):0,B=P*R+C*.041*R;a.setXYZ(S,E-.35*B*E,b+B,y-.26*B*(y+.1))}a.needsUpdate=!0,r.computeVertexNormals()}})}let t=0;return n=>{const i=Math.min(.09,Math.max(0,n.t-t));t=n.t;for(const r of e)r(n,i)}}function tv(s,e,t){const n=Array.from({length:8},()=>Ze()),i=n.map(()=>Ze()),r=Ze(),a=Ze(),o=Ze(),c=Ze(),l=Ze(),u=Ze(),h=new Jt,f=h.clone();let d=-1,m=0,M=!1;e.updateWorldMatrix(!0,!0),e.traverse(x=>{if(!x.isSkinnedMesh)return;const v=x.geometry,_=v.attributes.position,S=new Float32Array(_.count*4),E=new Float32Array(_.count*3),b=x.matrixWorld.clone().invert();for(let R=0;R<_.count;R++){c.fromBufferAttribute(_,R).applyMatrix4(x.matrixWorld);const{x:w,y:P,z:C}=c,B=Math.abs(w),N=Cn((1.09-P)/.54)*Cn((P-.168)/.178),U=Cn((B-.144)/.171)*(1-Cn((B-.484)/.137))*Cn((P-.7)/.19);S.set([N,U,w,C],R*4),E.set([w,P,C],R*3)}v.setAttribute("bindPoint",new Vt(E,3)),v.setAttribute("drape",new Vt(S,4));const y=x.material;y.side=Qt,y.emissive.setRGB(.015,.019,.028),y.roughness=.757,y.normalMap&&y.normalScale.setScalar(.763),y.onBeforeCompile=R=>{R.fragmentShader=`varying vec3 restP;
`+R.fragmentShader.replace("#include <opaque_fragment>",`
      float a=dot(diffuseColor.rgb,vec3(.3333));
      float sideHair=smoothstep(1.328,1.415,restP.y)*smoothstep(.029,.057,abs(restP.x));
      float hair=max(sideHair,smoothstep(1.648,1.724,restP.y))*(1.-smoothstep(.011,.041,a));
      // Lock the fine breakup to bind space, even when the head snaps around.
      float lock=restP.x+.011*sin(restP.y*16.6)+.006*sin(21.4*restP.y+3.5*restP.z)+restP.z*.31;
      float band=.53+.28*sin(lock*634.)+.19*sin(lock*1773.+restP.y*71.);
      float breakup=mix(.59,band,1.-smoothstep(.0002,.0023,fwidth(lock)));
      outgoingLight*=.417+.583*smoothstep(.0045,.063,a);
      vec3 wetHair=outgoingLight*(.063+.326*breakup)+vec3(.001,.0011,.0013)*breakup;
      outgoingLight=mix(outgoingLight,wetHair,hair);
      #include <opaque_fragment>`),R.uniforms.ribbons={value:n},R.uniforms.toLocal={value:b},R.vertexShader=`attribute vec3 bindPoint; varying vec3 restP; attribute vec4 drape; uniform vec3 ribbons[8]; uniform mat4 toLocal;
`+R.vertexShader.replace("#include <skinning_vertex>",`#include <skinning_vertex>
     restP=bindPoint;
     float lane=clamp(drape.x*6.98,0.,6.98);
     int k=int(lane);
     vec3 ripple=mix(ribbons[k],ribbons[k+1],fract(lane));
     float side=sign(drape.z);
     vec3 drift=ripple*drape.x*(.8+.19*sin(drape.z*53.+drape.w*23.));
     drift.z+=side*drape.x*ripple.x*.62;
     drift+=drape.y*(ribbons[5]+side*ribbons[3]*.4)*.48;
     transformed+=(toLocal*vec4(drift,0.)).xyz;`)}});const g=nv(s,t),p=iv(s,e);return(x,v)=>{if(!v){M=!1;return}const _=Math.min(.082,Math.max(.001,x-d)),S=!M||d>x||x-d>.17||a.distanceTo(s.position)>1.01||Math.abs(h.dot(s.quaternion))<.4;d=x,M=!0,s.updateMatrixWorld(!0),f.copy(s.quaternion).invert(),r.copy(s.position).sub(a).applyQuaternion(f).divideScalar(_),S&&(o.set(0,0,0),r.set(0,0,0),m=v.rush||0,i.forEach(R=>R.set(0,0,0)),n.forEach(R=>R.set(0,0,0))),l.copy(r).sub(o).multiplyScalar(-1/_).clampLength(0,42),o.lerp(r,1-Tr(-_*14)),a.copy(s.position),h.copy(s.quaternion);const E=((v.rush||0)-m)/_;m=v.rush||0;const b=Math.ceil(_*144),y=_/b;for(let R=0;R<b;R++){for(let w=1;w<8;w++){let P=w/7;u.copy(l).multiplyScalar(.46*P),u.x+=.52*Ft(3.2*x+2.2*P)+(v.walking?3.17*Ft((v.distance||0)*4.17):0),u.y+=Math.abs(E)*.94*P+(v.invert?11:0),u.z+=.742*Qx(2.86*x-2*P)-E*4.638*P,u.addScaledVector(n[w],-205+79*P).addScaledVector(i[w],-13+5*P),u.addScaledVector(n[w-1],284).addScaledVector(n[w],-568).addScaledVector(n[Math.min(w+1,7)],284),i[w].addScaledVector(u,y)}for(let w=1;w<8;w++)n[w].addScaledVector(i[w],y).clampLength(0,.124)}g(x,_,v,S,l),p(x,_,v,S,l)}}function nv(s,e){const t=e.Head,n=$n(1761),i=t.matrixWorld.clone().invert(),r=new Qe,a=Ze(),o=Ze(),c=new At,l=[],u=[],h=184,f=20,d=f+1,m=new Vt(new Float32Array(6*d*h),3),M=new Vt(new Float32Array(6*d*h),3);c.setAttribute("position",m),c.setAttribute("color",M),t.getWorldPosition(o);for(let E=0;E<h;E++){const b=E%2?1:-1,y=E%5===0,R=b*(y?.026+n()*.039:.061+n()*.032),w=y?.09:.039+n()*.044,P=y?.133+n()*.238:.313+n()*.205,C=Ze(R,.063+n()*.043,w).add(o).applyMatrix4(i),B=51e-5+n()**2*.00337,N=Array.from({length:d},()=>({p:Ze(),last:Ze()}));u.push({joint:C,segments:N,width:B,length:P,side:b,front:y});const U=.006+n()*.015;for(let k=0;k<d;k++){const O=2*(E*d+k);for(let q=0;q<2;q++)M.setXYZ(O+q,U*.9,U*.81,U*.77);k<f&&l.push(O,O+1,O+2,O+2,O+1,O+3)}}c.setIndex(l);const g=new Yt(c,new Ar({side:Qt,vertexColors:!0,roughness:.636,metalness:.857}));g.material.onBeforeCompile=E=>{E.fragmentShader=E.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight*=.28;
#include <opaque_fragment>`)},g.frustumCulled=!1,s.add(g);const p=Ze(),x=Ze(),v=Ze(),_=Ze(),S=Ze();return(E,b,y,R,w)=>{r.copy(s.matrixWorld).invert().multiply(t.matrixWorld),o.setFromMatrixPosition(r);let P=Math.ceil(b*105),C=b/P;for(let B=0;B<h;B++){const{joint:N,segments:U,width:k,length:O,side:q,front:I}=u[B],H=O/f;p.copy(N).applyMatrix4(r);for(let G=0;G<P;G++){U[0].p.lerp(p,R?1:1/(P-G));for(let Z=1;Z<=f;Z++){let{p:re,last:X}=U[Z],J=U[Z-1].p,$=Z/f;x.copy(re),v.set(p.x+q*.018*$,p.y-O*$,p.z+.038*Ft($*Ss)+.035*$),R?re.copy(v):(a.copy(re).sub(X).multiplyScalar(Tr(-C*7.48)),re.add(a).addScaledVector(w,.68*C*C),re.y+=(y.invert?12.6:-9.8)*C*C,re.x+=Ft(E*3+$*5+B)*.82*C*C,y.invert||re.lerp(v,C*(1.7-$))),S.copy(re).sub(o),S.y*=.711,S.lengthSq()<.0144&&(S.normalize().multiplyScalar(.12),S.y/=.711,re.copy(o).add(S)),re.y<1.455&&!y.invert&&Math.abs(re.x)<.231&&(re.z=Math.max(re.z,.118+.027*Ft($*4))),_.copy(re).sub(J).normalize(),re.copy(J).addScaledVector(_,H),X.copy(R?re:x)}}for(let G=0;G<=f;G++){let Z=U[G].p,re=k*(1-G/(f+.176))*Cn(G*.29),X=2*(d*B+G);m.setXYZ(X,Z.x-re,Z.y,Z.z-.22*re),m.setXYZ(X+1,Z.x+re,Z.y,Z.z+.25*re)}}m.needsUpdate=!0,c.computeVertexNormals()}}function iv(s,e){const t=[],n=$n(34821),i=new Qe,r=Ze();let a=null;if(e.traverse(x=>{x.isSkinnedMesh&&(a=x)}),!a)return()=>{};const o=a.geometry.attributes.position;for(const[x,v,_]of[[-89,1439,71],[-85,1460,68],[-73,1444,56],[-68,1445,63],[-62,1444,71],[-52,1446,89],[117,1481,59],[117,1481,59],[83,1487,62],[95,1456,68],[88,1491,61],[63,1454,72],[77,1449,71],[86,1450,56],[95,1456,68],[99,1443,66],[109,1445,48],[116,1438,58],[126,1451,38],[128,1446,36]]){const S=Ze(x*.001,v*.001,_*.001);let E=-1,b=1/0;for(let y=0;y<o.count;y++){let R=r.fromBufferAttribute(o,y).applyMatrix4(a.matrixWorld).distanceToSquared(S);R<b&&(b=R,E=y)}b<1e-4&&t.push({index:E,at:S,side:Math.sign(x)})}const c=new At,l=12,u=l+1,h=t.length*9,f=[],d=[],m=new Vt(new Float32Array(6*u*h),3),M=new Vt(new Float32Array(6*u*h),3);c.setAttribute("position",m),c.setAttribute("color",M);for(let x=0;x<h;x++){const v=Math.floor(x/9),_=t[v],S=x%9===0,E=.0031+n()*.011,b=n()*6.28,y=S?.00477:41e-5+.00243*n()**2,R=.108+Ft(v*1.21)*.021+n()*(S?.046:.089);d.push({a:_,phase:b,w:y,fall:R,dx:(n()-.5)*.014,dz:-.003+.013*n(),bend:Ze(),speed:Ze(),prev:Ze()});for(let w=0;w<u;w++){let P=2*(u*x+w);for(let C=0;C<=1;C++){const B=E*(1-.37*C);M.setXYZ(P+C,B*.85,B*.773,B*.714)}w<l&&f.push(P,P+1,P+2,P+2,P+1,P+3)}}c.setIndex(f);const g=new Yt(c,new Ar({side:Qt,vertexColors:!0,roughness:.609,metalness:.731}));g.frustumCulled=!1,s.add(g),g.material.onBeforeCompile=x=>{x.fragmentShader=x.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight*=.24;
#include <opaque_fragment>`)};const p=Ze();return(x,v,_,S,E)=>{i.copy(s.matrixWorld).invert().multiply(a.matrixWorld);for(const R of t)a.getVertexPosition(R.index,R.at).applyMatrix4(i);const b=Math.ceil(120*v),y=v/b;for(let R=0;R<h;R++){const{a:w,phase:P,w:C,fall:B,dx:N,dz:U,bend:k,speed:O,prev:q}=d[R],I=w.at;S&&(k.set(0,0,0),O.set(0,0,0),q.copy(I)),p.copy(q).sub(I).multiplyScalar(9/v).addScaledVector(E,.41).clampLength(0,18),q.copy(I);for(let H=0;H<b;H++)O.addScaledVector(p,y).addScaledVector(k,-151*y).multiplyScalar(Tr(-y*13)),k.addScaledVector(O,y).clampLength(0,.061);for(let H=0;H<=l;H++){const G=H/l,Z=G*G,re=_.invert?-1:1,X=2*(R*u+H),J=I.x+N+w.side*G*.008+Ft(G*3.023+P+x*1.58)*G*.011+k.x*Z,$=I.y-re*B*G+k.y*Z,K=I.z+U+.021*Ft(G*Ss*.751)+.016*G+k.z*Z,ne=C*(1-G**1.84)*(.964+.137*Ft(P+G*13))*Cn(G*4.92);m.setXYZ(X,J-ne,$,K-ne*.241),m.setXYZ(X+1,J+ne,$,K+ne*.279)}}m.needsUpdate=!0,c.computeVertexNormals()}}const Zi=Math.PI,_c=[["処置室　／　引継ぎ","十一月二日",`点滴台を戻すと、カーテンの向こうで返事がした。
四〇二の人。今朝、もう搬送されたはず。

呼出器が切れない時は、三つのランプが光った順に同じボタンを押すこと。`,"紙の裏に、青い字で「帰りたい」。"],["四〇二号室　／　入院記録","入院日　十一月四日",`右手に赤い識別帯。面会者欄は、今日も空白。

廊下から足音がすると、必ず片手を上げていた。あの人はあれで、私たちを呼んでいたのかもしれない。`,"呼出器の暗証は入院月日。月と日を二桁ずつ。"],["放射線科　／　再撮影","十一月五日",`同じフィルムに、どうしても二人写る。
破れた胸部写真をつないでも、もう一人の顔だけ消せない。

面会票を返す時に、私が一人だと言ったからだ。`,"この三枚を受付に出せば、あの人も退院できる。"]],_s=s=>Math.max(0,Math.min(1,s)),bt=s=>(s=_s(s),s*s*(3-2*s)),yo=(s,e,t)=>Math.hypot(s.x-e,s.z-t),sv=["カーテンを開く","ベッド下のコードを引く","フィルムをつなぐ"];class Uh{constructor(e,t,n){this.world=e,this.audio=t,this.ui=n,this.x=.444,this.z=4.019,this.yaw=-1.041,this.pitch=-.219,this.t=0,this.walk=0,this.stride=0,this.vx=this.vz=0,this.travel=0,this.lastStep=0,this.lamp=!0,this.fatigue=0,this.running=!1,this.lung=0,this.nextIn=1.67,this.heel=0,this.slam=null,this.handYaw=this.yaw,this.handPitch=this.pitch,this.ticket=!1,this.rooms=[!1,!1,!1],this.off=[!1,!1,!1],this.papers=[!1,!1,!1],this.used=[!1,!1,!1],this.events={},this.jobs=[],this.order=[],this.hits=[],this.hitAt=-100,this.muteUntil=0,this.count=0,this.end="",this.dark=0,this.room=-1,this.combo=0,this.touched=0,this.ping=2,this.surprise=0,this.intro=!0,this.ripple=0,this.cueAt=0}has(e){return e in this.events}since(e){return e in this.events?this.t-this.events[e]:1e4}stamp(e){this.events[e]=this.t}once(e,t,n){t&&!this.has(e)&&(this.stamp(e),n())}wait(e,t){this.jobs.push([this.t+e,t])}msg(e,t=2.8){this.ui.message(e,t),this.cueAt=this.t+t}noise(e,t=0,n=1,i=null){if(e==="ring"){if(this.since("bell")<2.955||this.since("lift")<3.24)return;i=[1.924,2.695],this.stamp("bell")}(e==="lift"||e==="cradle")&&(i=[1.924,2.695]),e.startsWith("call")&&(i=[2.18,rn[+e.slice(-1)]+1.55]),this.audio.play(e,t,n,i)}armPhone(){this.nextBell=this.t+.866}answerPhone(e){const t=this.since("bell"),n=t<2.962;!n&&e&&this.noise("ring");const i=e?0:n?Math.max(.81,1.38-t):.987;if(!e){const a=n?Math.max(.578,1.157-t):.583;this.wait(Math.max(.01,a-.139),()=>this.stamp("shutter")),this.wait(a,()=>this.hit("受付の小窓","slam",.18,.846)),n||this.wait(i,()=>this.noise("ring"))}const r=n?Math.max(e?.28:i+.29,1.19-t):i+1.163;this.wait(r,()=>{this.stamp("lift"),this.noise("lift")}),this.wait(r+.178,()=>{this.audio.voice(e?"last":"welcome"),this.msg(e?"「お連れの方は、もうお帰りですか」":"「おひとりさま、ですね」",e?3.27:2.52)}),this.wait(r+(e?3.145:2.485),()=>{this.stamp("cradle"),this.noise("cradle")})}breathe(e,t){const n=t/e>2.09;this.fatigue=_s(this.fatigue+(n?e*.34:-e*(.066+.047*this.fatigue)));const i=this.fatigue;if(n&&!this.running&&(this.nextIn=Math.min(this.nextIn,Math.max((this.lastIn??-4)+1.34,this.t+.39))),n&&this.lastIn!==void 0&&(this.nextIn=Math.min(this.nextIn,this.lastIn+1.504+.67*(1-i))),!n&&this.running&&i>.161&&(this.nextIn=Math.min(this.nextIn,Math.max((this.lastIn??-4)+1.35,this.t+.143))),this.running=n,this.t>=this.nextIn){const a=this.since("blackout")<4||this.t-this.hitAt<3,o=Math.min(1,i+(a?.297:0)),c=.045+.586*Math.sqrt(o);this.lastIn=this.t,this.nextIn=this.t+1.463+Math.pow(1-o,2)*2.785+.097*Math.sin(this.t*1.27),this.noise("breath",-.068,c*.83),this.wait(.621+.36*(1-o),()=>{this.end||this.noise("exhale",.061,c)}),o>.66&&this.wait(.32,()=>this.noise("beat",0,.122*o))}const r=this.t-(this.lastIn??-10);this.lung=(.006+.026*i)*(bt(r/.55)-bt((r-.66)/(.93+.63*(1-i))))}slide(e,t){const n="door"+e;this.rooms[e]=t,this.stamp(n),this.noise(t?"door":"shut",0,1,[2.17,rn[e]+1.55]),t||(this.slam=[e,this.t+.932])}gate(e){let t="door"+e;if(!this.has(t))return 0;const n=this.rooms[e],i=this.since(t),r=n?1.245:.932,a=_s((i-.123)/(r-.123)),o=a*a*(2.4-1.4*a),c=i<r?0:Math.exp(-17*(i-r))*Math.sin(41*(i-r))*.019;return n?o-c:1-o+c}look(e,t){return(-Math.sin(this.yaw)*(e-this.x)-Math.cos(this.yaw)*(t-this.z))/Math.max(.01,yo(this,e,t))}hit(e,t="shock",n=0,i=1){this.noise(t,n,i),this.hitAt=this.t,this.surprise=i,this.hits.push(e),this.muteUntil=this.t+.74}move(e,t,n){let i=Math.hypot(e,t),r=.208;i>1&&(e/=i,t/=i);let a=Math.sin(this.yaw),o=Math.cos(this.yaw),c=this.speed||1.78;this.vx+=((e*o-t*a)*c-this.vx)*(1-Math.exp(-n*12)),this.vz+=((-t*o-e*a)*c-this.vz)*(1-Math.exp(-n*12));let l=this.x,u=this.z,h=Math.ceil(n*c/.054);for(let d=0;d<h;d++){this.x+=n*this.vx/h,this.z+=n*this.vz/h;for(let m of this.world.blockers){if(m.name==="drape"&&this.used[0]&&this.since("drape")>.789)continue;let M=0,g=0;m.name==="runner"&&this.has("dash")?(M=.39*Math.sin(Zi*bt(this.since("dash"))),g=-2.117*bt(this.since("dash")*.93)):m.name.startsWith("door")&&(g=-1.705*this.gate(+m.name.slice(-1)));const p=this.x-Math.min(m.x1+M,Math.max(m.x0+M,this.x)),x=this.z-Math.min(m.z1+g,Math.max(m.z0+g,this.z)),v=p*p+x*x;if(v<r*r&&v>1e-9){let _=r/Math.sqrt(v)-1;this.x+=p*_,this.z+=x*_}}}let f=yo(this,l,u);if(this.breathe(n,f),this.travel+=f,this.walk+=f*4.49,this.stride+=(Math.min(1,f/(n+1e-6)*.68)-this.stride)*(1-Math.exp(-n*9)),this.travel-this.lastStep>(this.running?.851:.687)){this.lastStep=this.travel,this.heel=1-this.heel;const d=this.x<2&&(Math.abs(this.z+1.57)<1.6||Math.abs(this.z+14)<1);if(this.noise(d?"wet":this.running?"run":"step",this.heel?.158:-.158,this.running?1:.849),this.running&&this.heel&&this.noise("cloth",-.156,.163),this.ticket&&(this.count||this.z<-.67)&&this.t>this.muteUntil&&(!this.running||!this.heel)&&Math.sin(this.travel*1.31)>.03){let m=this.x;this.wait(.269,()=>{this.end||this.noise("other",m>0?-.68:.674,.437+.061*this.count)})}}this.room=this.x>2.29?rn.findIndex(d=>Math.abs(this.z-d)<4.17):-1;for(let d=0;d<3;d++)!this.rooms[d]||this.since("door"+d)<1.34||(this.room===d&&this.x>4.708||this.room<0&&this.x<.79&&Math.abs(this.z-rn[d]-1.55)>2.89)&&this.slide(d,!1);if(this.slam&&this.t>=this.slam[1]){const[d]=this.slam;this.slam=null,this.room===d&&this.once("slam"+d,!0,()=>{this.cueAt<this.t&&this.msg("背後で、扉が閉まった。",1.56),this.wait(.55,()=>this.noise("knock",0,.59,[2.16,rn[d]+1.46]))})}}label(e){const t=+e.slice(-1);if(e==="desk")return this.ticket?this.count===3?"面会票を返す":"面会票を確かめる":"面会票を取る";if(e==="map"||e==="roster")return e==="map"?"院内図を見る":"呼出盤を見る";if(e==="endwall")return"扉に耳を当てる";if(e.startsWith("door"))return this.room>=0&&this.room!==t||this.since(e)<1.31?"":this.rooms[t]?Math.abs(this.x-2.22)<.61?"":"引き戸を閉める":this.x>2.22?"廊下への扉を開ける":Er[t]+"を開ける";if(this.room===-1||/^(call|note)/.test(e)&&this.room!==t)return"";if(e.startsWith("note"))return this.papers[t]?"記録を読み返す":"記録を読む";if(e.startsWith("call"))return this.used[t]&&!this.off[t]?"呼出を止める":"";const n=["drape","cord","film"].indexOf(e);return this.room!==n||this.used[n]?"":sv[n]}target(){let e=null,t=-100;if(this.end||this.t<this.muteUntil)return null;for(let n of this.world.spots){const{x:i,y:r,z:a,id:o,d:c}=n;if(yo(this,i,a)>c||Math.abs(this.z-a)>3.05||["desk","map","roster","endwall"].includes(o)&&this.x>2.35)continue;const l=this.label(o);if(!l)continue;const u=i-this.x,h=a-this.z,f=r-1.56,d=Math.hypot(u,f,h),m=(-(Math.sin(this.yaw)*u+Math.cos(this.yaw)*h)*Math.cos(this.pitch)+Math.sin(this.pitch)*f)/d;let M=m-.062*d;(m>.766||m>.47&&d<1.42||o==="cord"&&m>.524)&&M>t&&(t=M,e={...n,label:l})}return e}objective(){if(!this.ticket)return"夜間受付で面会票を取る";if(this.end)return"";if(this.count===3)return"夜間受付に面会票を返す";if(this.room!==-1){const e=this.room;return this.off[e]?"廊下に戻り、赤い呼出灯を探す":this.used[e]?e===1&&!this.papers[1]?"入口のワゴンで入院記録を読む":["ベッドの向こうの呼出を止める","中央のベッドの呼出を止める","フィルム右の呼出を止める"][e]:["奥のカーテンを開く","中央のベッドの足元を調べる","壁のフィルムを調べる"][e]}return"赤い呼出灯の部屋を調べる"}action(){let e=this.target();if(!e)return;let{id:t}=e,n=+t.slice(-1);if(this.touched++,this.muteUntil=this.t+.285,this.noise("click",0,.47),t==="desk")this.ticket?this.count<3?this.ui.open("map"):this.finish():(this.ticket=!0,this.stamp("ticket"),this.noise("cloth"),this.msg("面会票　　四〇二号室　　一名",2.88),this.answerPhone(!1),this.ping=this.t+5.136,this.wait(5,()=>this.msg("誰もいない病棟で、ナースコールが三つ鳴った。",3.44)));else if(t==="roster"||t==="map")this.ui.open("map");else if(t.startsWith("door")){if(!this.ticket){this.msg("夜間受付で面会票をもらってください。"),this.noise("knock",.14);return}this.slide(n,!this.rooms[n]),this.rooms[n]&&!this.off[n]&&this.wait(1.64,()=>this.noise("call"+n,.14,.48))}else t==="drape"?(this.used[0]=!0,this.stamp(t),this.noise("cloth",-.23),this.wait(.241,()=>this.noise("gown",-.463,.729)),this.wait(.73,()=>{this.hit("落下するトレー","tray",-.67,1),this.noise("whisper",.79)}),this.wait(1.48,()=>this.msg("今、布の下から足が見えた。"))):t==="cord"?(this.stamp("cord"),this.used[1]=!0,this.noise("cloth",.23),this.wait(.74,()=>{this.hit("沈む寝台","slam",0,.95),this.noise("bow")}),this.wait(1.72,()=>this.msg("ベッドの下で、指が触れた。"))):t==="film"?this.ui.open("film"):t==="call0"?this.ui.open("pulse"):t==="call1"?this.ui.open("code"):t==="call2"?this.stop(2):t.startsWith("note")?(this.papers[n]=!0,this.noise("cloth",0,.5),this.ui.open(t)):t==="endwall"&&(this.noise("knock",0,1,[0,-32.12]),this.msg("「こちらからは、出られません」"),this.once("behind",!0,()=>this.wait(1,()=>this.noise("whisper",.91))))}solveFilm(){this.used[2]=!0,this.stamp("film"),this.noise("light"),this.wait(.541,()=>{this.hit("四枚目の写真","shock",0,.76),this.msg("撮ったのは、胸のはずだ。")})}stop(e){this.off[e]||(this.off[e]=!0,this.order.push(e),this.count++,this.stamp("off"+e),this.noise("done"),this.msg(Er[e]+"　　呼出停止　"+this.count+" / 3",2.47),this.muteUntil=this.t+1.89,this.wait([.93,1.17,1.42][e],()=>{this.stamp("lunge"+e),this.hit(["すりガラス","枕元の顔","暗室の閃光"][e],e===1?"scream":"shock",e===0?.79:-.27,1),e===0&&this.noise("slam",.859)}),this.wait(2.423,()=>{this.count===3?(this.noise("ring",.64,1.26),this.msg("呼出元　　夜間受付",3.675)):this.count===1&&(this.noise("whisper",-.809,.74),this.msg("廊下で、またひとつ灯りが消えた。"))}))}finish(){this.end="await",this.stamp("last"),this.answerPhone(!0),this.muteUntil=this.t+5,this.wait(4.72,()=>this.ui.open("choice"))}ending(e){this.end=e?"release":"stay",this.stamp("choice"),e?(this.noise("cloth"),this.wait(.71,()=>{this.audio.voice("leave"),this.msg("「ありがとう」",3.4),this.noise("piano")})):(this.noise("whisper",.94),this.wait(.85,()=>{this.audio.voice("answer",-.77),this.msg("「まだです」",1.1)}),this.wait(2.135,()=>{this.stamp("close"),this.hit("お連れの方","scream",0,1.09)})),this.wait(e?5.74:4.568,()=>{this.ui.open("end"),this.noise(e?"done":"beat")})}trigger(e){if(this.t>=this.nextBell&&!this.ticket&&this.z>-.4&&this.x<2.3&&(this.noise("ring"),this.nextBell=this.t+3),!this.ticket||this.end)return;const{x:t,z:n,count:i,room:r}=this;if(this.once("dash",t<2&&n<1.123,()=>{this.hit("車椅子","chair",.29,.8),this.wait(.937,()=>this.noise("slam",-.72,.67))}),this.once("pool",t<2&&n<.18,()=>{this.noise("other",.36),this.wait(.72,()=>this.msg("足音が、一人ぶん多い。"))}),this.once("storm",n<-3.029&&r===-1,()=>this.wait(1.82,()=>this.noise("thunder",-.48,.76))),r===-1&&t<1.825&&!this.has("pane")){const a=rn.findIndex(o=>Math.abs(o+1.55-n)<1.12&&this.look(2.18,o+1.55)>.887);a>=0&&!this.rooms[a]&&!this.off[a]&&!this.has("door"+a)&&(this.pane=a,this.stamp("pane"),this.noise("glassTap",0,1,[2.18,rn[a]+1.55]),this.wait(.648,()=>{this.noise("gown",-.22,.298),this.noise("whisper",.154,.538)}))}if(this.once("tap",n<-7.98&&r===-1,()=>{this.noise("knock",-.776,1,[-1.99,-9.84]),this.wait(.727,()=>this.noise("whisper",-.99))}),this.once("cross",n<-10.116&&n>-13&&this.look(.34,-16.87)>.72,()=>{this.noise("bow",.21);for(let a=0;a<8;a++)this.wait(.029+a*.267,()=>this.noise("other",0,.281+a*.049,[-1.89+a*.473,-15.983]))}),this.once("blackout",n<-17.952&&r===-1,()=>{this.noise("light"),this.wait(.91,()=>this.noise("ring",.59,.869))}),this.once("chairs",n<-19.2&&r===-1,()=>{this.hit("待合椅子","slam",.717,.91),this.wait(.281,()=>this.noise("tray",.69,.41))}),this.once("window",r===0&&t>4.712,()=>this.noise("whisper",-.74)),this.once("basin",r===0&&t>7.83&&t<10.21&&n<-6.92&&n>-9.08&&this.look(t<9.334?8.933:9.735,-9.738)>.798,()=>{const a=t<9.334?8.933:9.735;this.mirrorAt=t+(a-t)*(2+.765/(n+9.738)),this.behind=n+.771,this.noise("drop",-.1,.683),this.wait(.467,()=>this.noise("gown",.79,.7)),this.wait(1.112,()=>this.noise("whisper",-.692,.69))}),this.once("ward",r===1&&t>3.945,()=>{this.noise("beat"),this.wait(.81,()=>this.noise("beat"))}),this.once("xray",r===2&&t>5.213,()=>{this.noise("light"),this.noise("bow",-.76)}),i>0&&r===-1){const a=this.order[i-1];this.once("exit"+a,this.since("off"+a)>2.4,()=>{this.noise(["cloth","other","light"][a],-.887,1),this.wait(.74,()=>this.noise("other",.767,.62)),i===3&&(this.stamp("chase"),this.msg("走る足音が、近づいてくる。"))})}if(i===3&&this.has("chase")&&r===-1&&n<1.64&&this.since("lost")>2.143){this.pursuit||(this.pursuit={z:Math.max(-31.43,n-5.731),speed:1.31,distance:0,contact:0});const a=this.pursuit,o=n-a.z,c=3.62*bt((o-1.304)/4.85);a.speed+=(c-a.speed)*(1-Math.exp(-e*6.14));const l=Math.max(0,Math.min(o-1.135,a.speed*e));a.z+=l,a.distance+=l,a.distance>=a.contact&&(this.noise("other",0,.724,[-.08,a.z]),a.contact+=.473),o<.915&&(this.noise("whisper",-.83,.812),this.stamp("lost"),this.pursuit=null);const u=Math.floor((n+32.126+3.4)/.615);this.foot!==void 0&&u>this.foot&&this.noise("wet",u%2?.29:-.29,.37),this.foot=Math.max(this.foot||0,u),this.once("trail",this.since("chase")>3.63&&n<-3.78&&this.look(0,3)>.55,()=>this.msg("足跡が、私を追い越した。"))}if(this.once("return",i===3&&n>-.46,()=>{this.noise("ring",-.5),this.ping=this.t+3,this.wait(1.319,()=>{this.end||this.noise("light")}),this.msg("受付のガラスに、誰かがいる。")}),this.once("reflection",this.has("return")&&n>1.63&&this.look(2.2,3.38)>.81,()=>this.noise("whisper",.86)),this.once("turn",this.has("reflection")&&this.since("reflection")>.68&&this.look(2,2.76)<-.32,()=>this.noise("other",.46)),this.once("near",this.has("turn")&&this.look(2,2.76)>.37,()=>this.hit("窓の手前","shock",-.48,.79)),this.t>=this.ping&&this.t>this.muteUntil)if(this.ping=this.t+4.2+Math.random()*3.45,i===3)n<-.67?this.noise("beat"):(this.noise("ring",.46,1),this.ping=this.t+3);else{let o=rn.map((c,l)=>l).filter(c=>!this.off[c]).sort((c,l)=>Math.abs(n-rn[c])-Math.abs(n-rn[l]))[0];this.noise("call"+o,Math.cos(this.yaw)*.68,r===o?.618:.318)}}step(e,t){this.t+=e;const n=this.jobs;this.jobs=[];for(let[i,r]of n)i<=this.t?r():this.jobs.push([i,r]);if(!this.end)this.speed=t.sprint?3.317:1.645,this.move(t.right,t.forward,e),this.trigger(e);else{const i=Math.atan2(this.x-1.974,this.z-3.4)-this.yaw;this.yaw+=Math.atan2(Math.sin(i),Math.cos(i))*_s(e*3.6),this.pitch*=1-_s(e*3.6)}this.t>this.cueAt&&this.ui.message("",0),this.handYaw+=Math.atan2(Math.sin(this.yaw-this.handYaw),Math.cos(this.yaw-this.handYaw))*(1-Math.exp(-e*13.5)),this.handPitch+=(this.pitch-this.handPitch)*(1-Math.exp(-e*12)),this.t>this.ripple&&(this.ripple=this.t+1.7+Math.random()*5,this.noise("drop",Math.sin(this.t),.396)),this.audio.tick(this.dark,this.count/3,this.x,this)}frame(e){const{world:{moving:t},t:n,x:i,z:r,yaw:a,pitch:o,walk:c,stride:l}=this,u=K=>this.since(K),h=K=>this.has(K),f=n-this.hitAt,d=Math.max(0,1-f/1.23)**2*this.surprise;let m=0,M=0,g=d,p=e.flicker?Math.max(0,1-f/.155)*this.surprise:0,x=null,v=1,_=1,S=1,E=this.lamp?1:0,b=this.dark;const y=e.motion?1:0,R=1.56+y*(this.lung+(.026+.018*this.fatigue)*l*Math.sin(2*c)),w=(K,ne=0)=>({x:i-Math.sin(a)*K+ne*Math.cos(a),z:r-Math.cos(a)*K-ne*Math.sin(a)}),P=(K,ne=2.17,he=.74,ve=0,le=.662)=>{const ye=bt((K-.022)/(he*.557)),Ye=ne+(le-ne)*ye+.054*Math.sin(K*28)*Math.exp(-2.64*K),ce=Math.max(-.88,Math.min(.84,o)),_e=Ye*Math.cos(ce);return{...w(_e,ve*(1.1-ye)),rush:ye,y:Math.sin(ce)*Ye+.057*ye,light:1.13}};t.ticket.visible=!this.ticket,t.shutter.position.y=2.398-1.36*(h("shutter")?bt(u("shutter")*6.82):0)+1.36*(h("return")?bt(u("return")):0);const C=u("bell"),B=u("lift"),N=u("cradle"),U=_s((1.058-C)*22)*(1-.28*Math.cos(31*C)),k=B<N?bt(B*5.6):1-bt(N*9.3),O=N<.48?Math.sin(N*63)*Math.exp(-N*14):0;t.phone.rotation.order="YXZ",t.phone.rotation.y=-Zi/2+af,t.phone.rotation.z=U*(Math.sin(C*100.53)*.014+Math.cos(C*142)*.0048)+k*.092+O*.043,t.phone.position.y=t.phone.userData.origin.y+.0022*U*Math.abs(Math.sin(C*100.53))+k*.032+O*.008,t.runner.position.z=-.437-2.117*(h("dash")?bt(u("dash")*.93):0),t.runner.position.x=-1.13+.39*Math.sin(Zi*bt(u("dash"))),t.runner.rotation.y=.802+.866*(h("dash")?bt(u("dash")):0),t.drape.userData.pull=this.used[0]?u("drape"):-1;const q=this.used[0]?Math.max(0,u("drape")-.292):0;t.tray.position.y=.918-Math.min(.875,4.91*q*q)+Math.max(0,.095-(q-.49)**2*18)*(q>.425?1:0),t.tray.position.x=t.tray.userData.origin.x+bt(q*1.832)*.351,t.tray.position.z=t.tray.userData.origin.z+(this.used[0]?.59*bt((u("drape")-.204)*1.985):0),t.tray.rotation.x=this.used[0]?3.126*bt((u("drape")-.288)*2.12):0,t.cord.position.z=-17.462-(this.used[1]?.401*bt(u("cord")*3):0),t.sheet.userData.pull=this.used[1]?u("cord"):-1,t.haunted.visible=this.used[2]&&u("film")>.46&&!this.off[2];for(let K=0;K<3;K++)t["door"+K].position.z=rn[K]+1.55-1.705*this.gate(K),t["light"+K].visible=t["dot"+K].visible=t["ledcall"+K].visible=!this.off[K],t["jumpSeat"+K].rotation.order="YXZ",t["jumpSeat"+K].rotation.y=-Zi/2,t["jumpSeat"+K].rotation.x=h("chairs")?-1.482*bt((u("chairs")-.07*K)*6):0,t["film"+K].visible=!this.off[2]||u("off2")<.43,K===1&&t.haunted.visible&&(t.film1.visible=!1);if(!this.count&&this.ticket&&i<2.11&&r<2.11&&r>-2.07&&(x={x:-.092,z:-3.23,only:"water",light:2.38,tilt:-.24}),this.room===0&&(!this.used[0]||u("drape")<.194)&&(x={x:6.92,z:-7.918,light:.28,tilt:.164}),this.room===1&&!this.used[1]&&u("ward")<1.82&&(x={x:8.775,z:-17.968,light:.36,tilt:.4}),u("cross")<2.18){const K=u("cross"),ne=K*1.773;x={x:-1.94+ne,z:-15.983,face:Zi*.5,walking:!0,distance:ne,headTurn:-1.236*bt((K-.69)*2.99),light:.485,tilt:.174}}if(u("basin")<2.74&&this.room===0&&this.z>-9.27&&u("drape")>.24){const K=u("basin"),ne=bt((K-.364)*1.443),he=bt((K-1.647)*1.871);x={only:"basin",x:this.mirrorAt+.954*(1-ne)-1.215*he,z:this.behind+.96*(1-ne),face:Zi,tilt:-.55+.37*he,headTurn:-.37*ne,light:1.69*(1-he),rush:.314*ne}}const I=u("pane"),H=this.pane,G=u("pane")<1.673?bt(I*5.7)*(1-bt((I-1.013)*1.75))*(1-bt(this.gate(H)*2.77)):0;if(G>1e-4&&this.room<0&&!this.end&&this.count<3){const K=bt((I-.458)*5.36)*(1-bt((I-1.02)*1.99)),ne=1-bt((I-.861)*3.181);x={only:"wire",x:3.164-.689*K,z:rn[H]+1.55+.32*(1-K)-.069*ne,y:.071*K,face:-Zi/2,headTurn:.447*(1-K),light:.81+.72*K,tilt:.156-.457*K,rush:.21*K};let he=0;for(let le of[0,.151,.674,.833]){const ye=I-le;ye>=0&&(he+=Math.sin(ye*78)*Math.exp(-ye*21))}const ve=t["door"+H];ve.position.z+=he*.013,E*=1-.53*K}if((u("blackout")<1.873||u("xray")<1.218)&&(v=.018,_=.369,E*=.59),this.count===3&&this.has("chase")&&!h("return")){v=.139;let K=u("chase");if((K<1.95||this.order[2]===2)&&(v=.12+.32*(.5+.5*Math.sin(n*3.6))),this.room===-1&&this.pursuit){const ne=this.pursuit,he=Math.atan2(i+.08,Math.max(.71,r-ne.z));x={x:-.08,z:ne.z,face:0,walking:!0,distance:ne.distance,headTurn:he*.86,rush:.34+.126*Math.cos(8*K),light:.388,tilt:-.36}}u("lost")<.159&&(E=0,_=.119)}if(h("return")&&!h("turn")){const K=h("reflection")?bt(u("reflection")*.589):0,ne=Math.max(.39,2.21-i),he=i-.714+.527*K,ve=1.286,le=(4.42-i-he)/ne,ye=1.852+.027*Math.sin(2.36*n)-.088*bt((i-.66)*1.23);x={x:he,y:1.56+(ye-1.56)*le-1.589*ve,z:r+(2.544-r)*le,only:"glass",light:3.637+.914*K,tilt:.27-.46*K,headTurn:.157-.18*K,size:ve}}u("near")<.63&&(x=P(u("near"),1.51,.51,-.76),x.tilt=-.73,E=0);for(let K=0;K<3;K++){let ne=u("lunge"+K);ne<.91?(v=.03,_=.934,E*=.13,m=K+1,M=ne,K===0?(x=P(ne,1.93,.89,.69,.78),x.tilt=-.36-.094*Math.sin(ne*21),x.light=.74):K===1?(x=P(ne,1.49,.668,-.16,.738),x.y+=.145+.91*(1-bt(ne*2.78)),x.invert=!0,x.tilt=.23*Math.sin(ne*8),x.light=1.38):(x=P(ne,2.22,.88,-.42,.61),x.tilt=.37*Math.cos(ne*14),x.light=.63)):ne<1.064&&(_=.063,v=.07)}if(this.end){if(this.end==="stay")x=null,u("close")<.91&&(E=0,v=.031,b=0,x=P(u("close"),1.325,.53,0,.59),x.light=.534,x.tilt=-.12,g=Math.max(g,.44)),h("close")&&(S=1-bt((u("close")-.724)*3.97));else if(this.end==="release"){let K=u("choice");b=bt(K*.51),v=b,x=K<2.39?{x:-.84,z:1.86,only:"glass",light:.743,yaw:K*.72}:null,S=1-bt((K-3)*.526)}}const Z=this.foot===void 0?-66:this.foot*.615-32.126,re=e.flicker?.043*Math.sin(n*27.13)+.043*Math.sin(n*31.62):0;u("light")<.267&&(E*=.762),e.flicker||(v=.42+.58*v,_=.59+.41*_,g*=.39,m===3&&(m=0));const X=a+y*(Math.max(-.21,Math.min(.21,Math.atan2(Math.sin(this.handYaw-a),Math.cos(this.handYaw-a))))+.027*l*Math.sin(c)+.006*Math.sin(n*1.74)),J=o+y*(Math.max(-.177,Math.min(.177,this.handPitch-o))+this.lung*.81+.023*l*Math.cos(c*2)),$=e.flicker?Math.max(0,1-u("storm")*1.269)**2:0;return{x:i,z:r,t:n,y:R,storm:$,pane:x?.only==="wire"?G:0,trail:Z,lampYaw:X,lampPitch:J,yaw:a+y*(Math.sin(n*51)*d*.037+.006*Math.sin(c)*l),pitch:o+y*(d*.054*Math.cos(n*45)+.005*Math.sin(n*1.62)),roll:y*(Math.sin(c)*.013*l+d*.036*Math.sin(n*28)),effect:m,shockPhase:M,off:this.off,ghost:x,lamp:E,power:v*(1+re),sunset:b,dim:_,fade:S,scare:g,flash:p,glow:e.flicker?.694+.306*Math.sin(n*4):.853}}}const Oh={room0:"処 置 室",room1:"四〇二号室",room2:"レントゲン室",night:"夜 間 受 付",exit:"←   夜間受付   出口",ward:"東病棟    ４階   ↑",east:"病 室   401 – 403   ↑",last:"Ｘ線撮影室   →",ward1:"点 滴 処 置",ward2:"安 静 病 棟",ward3:"放射線管理区域",fire:"消 火 栓",call:"呼 出 停 止",noentry:"立 入 禁 止",slide:"◀  引く",case:"市立 夕凪病院",no0:"４０１",no1:"４０２",no2:"４０３"};async function rv(s){const e=new Image;e.src="./films.webp",await e.decode();const t=document.createElement("canvas");if(s.size>64)throw Error("Atlas capacity exceeded");t.width=t.height=4096;const n=t.getContext("2d"),i=$n(712);n.scale(4/3,4/3);const r="#192825",a="#102424",o="#145549",c="#ece5d1",l="#9c2018",u="#d9f6e4";function h(p,x,v,_,S){n.fillStyle=S,n.fillRect(p,x,v,_)}function f(p,x,v,_,S=r,E=356,b="sans-serif"){n.fillStyle=S,n.font="bold "+_+'px "Yu Gothic", "Hiragino Sans", '+b,n.textAlign="center",n.textBaseline="middle",n.fillText(p,x,v,E)}function d(p,x,v,_,S){n.fillStyle=S,n.beginPath(),n.ellipse(p,x,v,_,0,0,7),n.fill()}function m(p){h(18,p,348,2,"#786c5c")}function M(p,x,v){h(0,0,384,384,x),n.strokeStyle=v,n.lineWidth=3,n.strokeRect(12,22,360,340),n.save(),n.scale(1,2.8),f(p,192,72,74,v,332),n.restore()}for(let[p,x]of s){if(n.save(),n.translate(x%8*384,Math.floor(x/8)*384),n.beginPath(),n.rect(0,0,384,384),n.clip(),h(0,0,384,384,c),p.startsWith("rx")){const v=+p.slice(2),_=["#7b2324","#1c4748","#2e4c75","#742120"][v];h(0,0,384,384,["#d1ba8e","#dad5bd","#d9d7cb","#e6d6b8"][v]),h(0,12,384,36,_),h(0,326,384,47,_),f(["外用","滅菌済","処置用","院内用"][v],192,30,22,c),f(["消毒液","ガーゼ","脱脂綿","包帯"][v],192,111,77,_,286),h(28,163,328,4,_),f(["遮光保存","医療用","清潔保管","伸縮性"][v],192,202,34,r);for(let S=0;S<4;S++)h(51,246+S*14,198-S%2*51,4,r);h(275,229,61,72,_),f("＋",305,268,43,c),f("市立夕凪病院　　No. 0"+(359+v*37),192,348,20,c)}else if(p.startsWith("station")){const v=+p.slice(-1);h(0,0,384,384,"#dfd7bf"),n.save(),n.scale(1,2.56),f(["処 置 室","４０２","Ｘ 線 室"][v],192,82,81,r,335),n.restore()}else if(p==="folder"){h(0,0,384,384,"#cfc1a5"),h(0,21,384,22,o);for(const[v,_]of[..."撮影記録"].entries())f(_,192,85+v*53,41,r);m(290),f("Ｘ",192,338,54,l)}else if(p==="drip"){h(0,0,384,384,"#dfdbbb"),h(12,16,360,56,"#446886"),f("輸 液 用",192,43,39,c),f("生理食塩液",192,123,52),m(173),f("500 mL",192,223,54,l);for(let v=0;v<5;v++)h(36,283+v*13,276-v%3*28,4,r)}else if(p.startsWith("dial"))h(0,0,384,384,"#eee4c8"),f(p.slice(-1),192,204,288,"#1c1611",307,"serif");else if(p==="extension")h(0,0,384,384,"#efe4cc"),h(17,96,350,6,l),h(17,294,350,6,l),f("夕 凪 病 院",192,59,42,"#372d20"),f("４０２",192,209,138,"#1b1512",321),f("夜 間 直 通",192,343,37,l);else if(Oh[p]){let v=["ward","exit","night","east","last","noentry","fire","case"].includes(p);const _=["noentry","fire","call","ward3"].includes(p)?l:o;M(Oh[p],v?_:c,v?c:_)}else if(p==="line")h(4,4,376,376,"#dad8cc"),f("内 線",192,92,67),m(152),f("402",192,241,122,l);else if(p==="visitor")h(0,0,384,384,"#decfae"),n.strokeStyle=o,n.lineWidth=4,n.strokeRect(15,26,354,337),h(16,27,352,77,o),f("面　会　証",192,69,45,c),f("東病棟　　号室",147,145,28,r),h(33,173,290,2,o),f("４０２",287,143,32,r),f("第 ０４ 番",115,230,36),h(36,278,301,3,r),f("市立夕凪病院",171,320,32,r),n.save(),n.translate(294,239),n.rotate(-.184),n.scale(1,1.44),n.strokeStyle=l,n.lineWidth=5,n.beginPath(),n.arc(0,0,55,0,7),n.stroke(),f("退 館",0,3,34,l,97),n.restore();else if(p==="inventory"){h(0,0,384,384,"#bfb499"),h(13,18,358,7,r),h(13,361,358,7,r),n.save(),n.scale(1,2.11),f("市立夕凪病院",192,43,38,r),f("管財課   49-113",192,101,31,r);for(let v=0;v<52;v++)h(60+v*5,125,1+3*i(),39,r);n.restore()}else if(p==="band")h(0,0,384,384,"#ede3c5"),n.save(),n.scale(1,2.875),f("東病棟　402",192,72,56,r),n.restore();else if(p==="meter"){h(0,0,384,384,"#d6caab"),n.save(),n.translate(192,343),n.scale(1,1.55);for(let v=0;v<=40;v++)n.save(),n.rotate(-.991+v*.04955),h(-1.65,-191,v%5===0?4:2,v%5===0?32:17,v>31?l:r),v%5===0&&f(v*4,0,-136,19,r,46),n.restore();f("kV",0,-76,28),n.rotate(-.875),h(-2,-180,4,188,l),n.restore(),d(192,343,23,31,r),h(0,359,384,25,a)}else if(p==="ledger")h(0,0,384,384,"#442625"),h(86,61,212,113,c),f("夜 間 受 付",192,95,29,r,186),f("患者台帳",192,138,26,l),f("市立夕凪病院",192,341,22,"#ae8e5c");else if(p==="clock"){h(0,0,384,384,r),d(192,192,183,183,c);for(let v=0;v<60;v++)n.save(),n.translate(192,192),n.rotate(v*Math.PI/30),h(-1.35,-181,v%5?2:4,v%5?7:13,r),n.restore();f("夕凪病院",192,116,13,r);for(let v=1;v<=12;v++)f(v,192+144*Math.sin(v*.524),192-144*Math.cos(v*.524),37);for(let[v,_]of[[2.9,101],[4.18,136],[-.369,149]])n.save(),n.translate(192,192),n.rotate(v),h(-4,-_,8,_+21,_>140?l:r),n.restore()}else if(p==="film"||p==="haunt")n.drawImage(e,p==="haunt"?e.width/2:0,0,e.width/2,e.height,0,0,384,384),f("YUNAGI   X-RAY      11   04   L",165,23,15,u);else if(p==="roster"){h(0,0,384,384,a);for(let v=0;v<3;v++)h(8,23+v*111,368,99,"#25443b"),f(["処 置 室","四〇二号室","Ｘ 線 室"][v],151,80+v*111,51,c,211)}else if(p==="map"){f("案 内 図    ｜   東病棟 四階",192,49,37),h(20,226,344,69,o);for(let v=0;v<4;v++)h(21+v*87,98,79,115,v===0?l:r),f(["受付","処置","402","Ｘ線"][v],60+v*87,156,34,c,71);f("現在地   ▶   ▶    ▶    ▶    ▶",192,262,31,u),f("市 立　夕 凪 病 院",192,341,29)}else if(p==="schedule")f("面会時間",192,58,48,l),m(102),f("14:00 ～ 17:00",192,158,35),f("受付にて記帳のうえ",192,225,23),f("面会票をお持ちください",192,268,23),f("夕凪病院　看護部",192,338,24,o);else if(p==="ticket")f("面　会　票",192,67,52),m(120),f("一  名",192,201,84,l),m(273),f("夕凪病院    ０４０２",192,326,31);else if(p==="poster"||p==="aid"){const v=p==="poster"?o:"#435873";if(h(0,0,384,384,v),h(17,18,350,348,c),f(p==="poster"?"手を洗おう":"院内は禁煙です",192,74,45,v),p==="poster"){d(195,202,122,92,"#a0bbac"),d(195,202,71,49,v);for(let _=0;_<5;_++)d(108+_*40,167,15,53,v);for(let _=0;_<16;_++)d(78+220*i(),143+110*i(),8,6,u)}else d(192,201,109,89,l),d(192,201,89,70,c),h(113,203,141,14,r),n.save(),n.translate(192,201),n.rotate(.7),h(-114,-9,228,18,l),n.restore();f("市立 夕凪病院   予防衛生課",192,329,22,v)}else if(p==="notice"){h(0,0,384,384,"#e4d9bd"),h(24,25,336,5,o),f("閉院のお知らせ",192,62,37,r),m(94),f("患者様とご家族の皆様へ",147,121,19,o,235);for(const[v,_]of["市立夕凪病院は、十一月三十日をもちまして","すべての診療を終了いたします。","長きにわたり当院にお寄せいただきました","ご厚情に、心より御礼申し上げます。"].entries())f(_,192,153+22*v,15,r,319);h(31,242,322,47,"#bfad88"),f("東病棟の面会は十一月四日まで",192,266,19,l),f("市立夕凪病院　病院長",217,329,21),n.save(),n.translate(326,327),n.rotate(-.121),n.strokeStyle=l,n.lineWidth=3,n.strokeRect(-24,-24,48,48),f("夕 凪",0,-9,14,l),f("院 印",0,10,14,l),n.restore()}else if(p.startsWith("note")){const[v,_,S,E]=_c[+p.slice(-1)];h(0,0,384,384,"#e1dcc1"),h(18,26,348,51,o),f(v,192,53,26,c,315),f(_,104,98,18);for(let y=0;y<8;y++)h(23,117+25*y,338,1,"#93a5a1");let b=0;for(let y of S.split(/(?<=。)/u))for(let R=0;R<y.length;R+=19)f(y.slice(R,R+19),191+i()*7,132+25*b++,16,"#243d54",316,"serif");n.save(),n.translate(192,336),n.rotate(-.041),f(E,0,0,17,l,337,"serif"),n.restore()}else if(p==="chart"){h(0,0,384,384,"#dbd9c4"),f("経過記録　／　体温表",192,35,25,r),m(58),f("市立夕凪病院　  東病棟 402号室",192,77,15,o);for(let v=0;v<=24;v++)h(54+v*12,102,1,194,v%4?"#a6adaa":o);for(let v=0;v<=20;v++)h(53,102+v*9.7,290,1,v%5?"#b8afa0":o),v%5===0&&f(String(40-v/5),34,102+v*9.7,13,r);for(let v=0;v<6;v++)f("11 / "+(1+v),79+v*48,94,10,o);for(let v of[l,"#304878"]){n.beginPath(),n.strokeStyle=v,n.lineWidth=2.5;for(let _=0;_<16;_++){let S=v===l?244+17*Math.sin(_*2.23)-11*_:186+21*Math.cos(_*3.45)+5*_;n.lineTo(60+_*12,S)}n.stroke()}f("記録者　　　　　　　　　 看護師長",192,333,17,r),m(352)}else{h(0,0,384,384,"#dfd6b6"),f("夜間面会者名簿",192,39,34,r),m(64),f("月 日　　お 名 前　　　  病 室　　 時 刻",192,82,14,o);for(let v of[22,89,213,273,362])h(v,69,1,265,o);for(let v=0;v<13;v++)h(22,94+v*20,340,1,"#7b857d");for(let v=0;v<7;v++){f("11 / "+(v<3?"02":"04"),55,105+v*20,13),f(v%3?"401":"402",241,105+v*20,13),f(18+Math.floor(v*.5)+" : "+(14+v*4),317,105+v*20,13),n.beginPath(),n.strokeStyle="#304356",n.lineWidth=1.4;for(let _=0;_<24;_++)n.lineTo(112+_*3.04+8*i(),106+v*20-6*i()+8*i());n.stroke()}n.save(),n.translate(285,273),n.rotate(-.198),n.strokeStyle=l,n.lineWidth=3,n.strokeRect(-65,-24,130,48),f("一 名 未 退 館",0,0,17,l),n.restore()}for(let v=0;v<951;v++)h(i()*384,i()*384,i()*4,i()*3,"#3117022d");n.restore()}const g=new Xd(t);return g.anisotropy=12,g}const av=`varying vec3 P,N,localPoint,localNormal;
varying vec2 U;
varying vec4 S;
uniform sampler2D age, ageG, tile, tileG, weather, signs, court, shadowMapA, lake, mirror;
uniform highp sampler3D bounce;
uniform sampler2D surfaces,slope,objects,finish;
uniform float knock;
vec3 sampleScan(sampler2D atlas,vec2 uv,vec2 quadrant){
 vec2 p=(fract(uv)*.998+.001+quadrant)*.5;
 return textureGrad(atlas,p,dFdx(uv)*.5,dFdy(uv)*.5).rgb;
}
uniform vec3 eastSun,bulb,axis;
uniform mat4 eastVP,deskVP;
uniform vec3 sun, lampPos, lampDir, waterGhost, cold[7], redLamps[3];
uniform mat4 sunVP,refVP,mirrorVP;
uniform float worldTime, lamp, sunset, power, surge, detail, glow, shade, gate, mirrorOn;
uniform int passId;
uniform sampler2D spotMap;
uniform mat4 spotVP;
uniform float spotShadow,trail;
const vec3 orange=vec3(1.,.61,.277);
float sat(float q){return clamp(q,0.,1.);}
float hash(vec2 p){return fract(52.982*fract(.06711056*p.x+.00583715*p.y));}
float sunAt(vec3 p,vec3 n){
 vec3 uv=(sunVP*vec4(p+n*.014,1.)).xyz*.5+.5;
 if(any(greaterThan(abs(uv.xy-.5),vec2(.5))))return 0.;
 uv.y*=.5;
 vec2 px=1./vec2(textureSize(shadowMapA,0));
 float z=uv.z-.00009-.00011*(1.-abs(dot(n,sun)));
 float v=0.;
 for(int i=0;i<9;i++){
   float a=2.39996*float(i);
   vec2 offset=vec2(cos(a),sin(a))*sqrt(float(i))*.74;
   float d=textureLod(shadowMapA,uv.xy+offset*px,0.).x;
   v+=smoothstep(z-.00022,z+.000085,d);
 }
 return v/9.;
}
// Separate pages in one depth atlas leave the other samplers for the PBR maps.
float areaOcclusion(vec3 ndc,vec4 region,float radius,float bias){
 if(any(greaterThan(abs(ndc),vec3(.999))))return 0.;
 vec3 q=ndc*.5+.5;
 vec2 center=q.xy*region.xy+region.zw;
 float sum=0.;
 for(int i=0;i<13;i++){
   float a=float(i)*2.4;
   vec2 offset=vec2(cos(a),sin(a))*sqrt(float(i))*(radius/14336.);
   float z=textureLod(shadowMapA,center+offset,0.).r;
   sum+=smoothstep(-bias*1.75,-bias*.32,z-q.z);
 }
 return sum*(1./13.);
}
// Damp footprints. Each step has its own orientation, heel, arch and toes.
float sole(vec2 p){
 float s=floor((p.y+32.126)/.615+.5);
 float z=s*.615-32.126;
 if(z>trail||z>3.52)return 0.;
 float side=mod(s,2.)*2.-1.;
 vec2 q=vec2((p.x-.193*sin(s*.33)-.068*cos(s*.91))*side-.105,p.y-z);
 q.x-=q.y*(.105+.1*sin(s*13.));
 q*=.922;
 float a=length((q-vec2(.0,-.084))*vec2(1.1,.85))-.045;
 a=min(a,length((q-vec2(.0,.051))*vec2(.85,1.08))-.051);
 a=min(a,length((q-vec2(.027,-.022))*vec2(1.,.355))-.022);
 for(int i=0;i<5;i++){
    float j=float(i);
    a=min(a,length(q-vec2(-.046+j*.023,.122-.0019*j*j))-.014+.00158*j);
 }
 return 1.-smoothstep(-.002,.005,a);
}
void main(){
 int k=int(S.w+.5);
 if(passId==2&&P.x>2.152&&k!=14)discard;
 if(passId==3&&P.z< -9.725&&k!=14)discard;
 vec3 V=normalize(cameraPosition-P);
 float dist=length(cameraPosition-P);
 if(k==14){
   vec2 uv=U;uv.y=clamp((P.y-1.)/31.+.5,.001,.998);
   vec3 outC=pow(texture(court,uv).rgb,vec3(2.15));
   float h=sat(-dot(V,sun));
   float gray=dot(outC,vec3(.212,.611,.177));
   vec3 env=(gray*gray+.012)*vec3(.013,.038,.066)+outC*sunset*vec3(1.58,1.03,.57);
   env+=vec3(.043,.098,.15)*pow(h,64.)+surge*vec3(.179,.249,.294)*gray;
   env+=vec3(1.,.75,.38)*sunset*(pow(h,76.)*3.8+pow(h,2500.)*26.);
   gl_FragColor=vec4(env,1.);return;
 }
 vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.);
 if(k==16){
   float frac=texture(weather,P.zy*vec2(1.2,.32)).r*.45+texture(weather,P.zy*.63).r*.4;
   if(frac<.53)discard;
 }
 vec3 base=S.rgb;
 vec3 nn=abs(n);
 vec2 uv=(nn.y>.613?P.xz:vec2(nn.x>nn.z?P.z:P.x,-P.y));
 // Keep oxide, resin scuffs and paint attached to moving objects.
 if(k==3||k==4||k==7||k==18||k==19||k==20||k==23||k==26||k==35||k==36){
    vec3 q=localPoint;
    vec3 ln=abs(localNormal);
    uv=ln.y>.61?q.xz:(ln.x>ln.z?vec2(q.z,-q.y):vec2(q.x,-q.y));
 }
 vec3 pat=texture(weather,uv*.264).rgb;
 float grime=texture(weather,uv*.907+vec2(.23)).r;
 float wear=texture(weather,uv*vec2(.76,.147)).r;
 float little=texture(weather,uv*2.02).g;
 float mold=.51*pat.r+.28*grime+.21*wear;
 float fade=1.-.78*smoothstep(.554,.736,mold);
 float spec=.045, gloss=44.,wet=0.,metal=0.,printWet=0.;
 vec3 emit=vec3(0.);
 vec2 delta=vec2(0.);
 if(k==1){
   vec2 tx=uv*.261;
   vec3 al=texture(age,tx).rgb;
   vec3 bumps=texture(ageG,tx).rgb;
   float bleed=1.-smoothstep(0.,.537,P.y);
   float stain=sat(.7*pat.r+.48*wear+bleed*.19+.093*step(3.15,P.y));
   base*=pow(al,vec3(2.0))*1.19*fade*(1.-bleed*.347);
   base=mix(base,base*vec3(.26,.189,.147),smoothstep(.62,.894,stain));
   base*=.91+.23*little;
   delta=(bumps.rg-.5)*.64+(pat.gg-.5)*.07;
   vec2 scan=uv*vec2(.37,.412)+vec2(.041,.14);
   vec3 chips=sampleScan(surfaces,scan,vec2(0.)),s1=sampleScan(slope,scan,vec2(0.));
   float peel=1.-smoothstep(.066,.164,chips.r-chips.g);
   float scale=.29+.71*smoothstep(.27,.76,wear);
   vec3 lower=base*vec3(.316,.69,.642);
   base=mix(base,lower,(1.-step(1.285,P.y))*.64);
   base=mix(base*(.33+1.12*chips.r),chips*chips*.52,peel*scale);
   vec3 pores=sampleScan(finish,uv*.331,vec2(1.));
   delta+=(pores.rg-.5)*(.43+.32*peel);
   // A chipped painted edge catches light above the exposed undercoat.
   vec3 plaster=sampleScan(objects,uv*.331,vec2(1.));
   float lift=pat.r*.22+wear*.169+grime*.105+plaster.g*.516+little*.132;
   float shell=smoothstep(.611,.644,lift);
   float rim=smoothstep(.587,.603,lift)*(1.-smoothstep(.606,.632,lift));
   vec3 lime=plaster*plaster*vec3(.523,.42,.286)*(.561+.747*grime);
   base=mix(base,lime,shell*.738);base*=1.+rim*(.046+.137*little);
   delta+=(pores.xy-.5)*(.298+.89*rim);
   float runs=texture(weather,uv*vec2(2.28,.109)).r;
   float wetspot=smoothstep(.54,.727,wear*.38+pat.r*.33+runs*.29);
   base*=1.-wetspot*vec3(.54,.74,.77);
   delta+=vec2(1.,-1.)*(s1.xy-.5)*1.42;
   spec=mix(.09,.017,s1.z)+wetspot*.18;gloss=62.-s1.z*29.;
 } else if(k==2){
   vec3 t=texture(tile,uv/2.4).rgb,ts=texture(tileG,uv/2.4).rgb;
   vec2 coord=uv*.61;
   vec3 vinyl=sampleScan(surfaces,coord,vec2(1.,0.)),sl=sampleScan(slope,coord,vec2(1.,0.));
   if(P.x>2.28){
     t=mix(vec3(dot(vinyl,vec3(.29,.63,.08))),vinyl,.42);
     ts.xy=sl.rg;
   }else t*=vec3(.87,.926,.914)*(.81+.29*sl.b);
   float gr=texture(weather,uv*.192+.065).r;
   float fine=grime*.08+little*.045;
   float pool=.547*gr+.20*pat.r+.224*texture(weather,uv*.511).r+fine;
   // The long pool next to the wheeled chair is deliberately readable from the desk.
   pool+=.29*(1.-smoothstep(.1,1.57,length((P.xz-vec2(-.21,-1.65))*vec2(1.,.65))));
   vec2 sources[4];
   sources[0]=vec2(-.403,-1.622);sources[1]=vec2(.232,-14.071);
   sources[2]=vec2(4.712,-6.214);sources[3]=vec2(8.878,-24.779);
   vec2 crests=vec2(0.);
   for(int j=0;j<4;j++){
     vec2 step=P.xz-sources[j];float radius=length(step);
     if(radius>.834)continue;
     pool+=.363*(1.-smoothstep(.12,.677,radius+grime*.115));
     float age=fract(worldTime*.763+float(j)*.35-.626);
     float wave=radius-.47*sqrt(age);
     crests+=step/max(.016,radius)*.024*sin(wave*149.)*(1.-smoothstep(.014,.129,abs(wave)))*(1.-age)*(1.-age);
   }
   wet=smoothstep(.566,.612,pool);
   base*=pow(t,vec3(2.11))*.807*fade*(1.-.67*wet)*(.42+smoothstep(.32,.61,gr)*.62);
   delta=(ts.xy-.5)*.27*(1.-.92*wet)+vec2(little-.5,pat.g-.5)*.007;
   vec2 cell=fract(uv*.92)-.5;
   float tm=fract(worldTime*.482+hash(floor(uv*.92)));
   float ripple=length(cell)-tm*.37;
   delta+=wet*crests;
   delta+=wet*cell*.017*sin(188.*ripple)*(1.-smoothstep(.01,.063,abs(ripple)))*(1.-tm);
   spec=.052+.077*(1.-sl.b)+wet*.563;gloss=mix(137.-sl.b*92.,347.,wet);
   if(trail> -40.&&abs(P.x)<.59&&dist<11.)printWet=sole(P.xz)*(.62+.38*little);
 } else if(k==3||k==4){
   vec2 st=uv*.934+vec2(.094,.137);
   vec3 iron=sampleScan(surfaces,st,vec2(0.,1.)),dmt=sampleScan(slope,st,vec2(0.,1.));
   float rust=smoothstep(.427,.698,grime*.28+pat.r*.238+little*.112+.084*(1.-sat(P.y))+(1.-iron.b)*.329);
   base*=.58+.64*iron;
   base=mix(base,iron*iron*.57,rust*(k==3?.79:.34));
   base=mix(base,vec3(.155,.056,.022)*(.36+pat.g),rust*(k==3?.95:.63))*fade;
   spec=(k==3?.58:.17)*(1.-.91*rust);metal=k==3?.8:.32;gloss=k==3?92.:46.;
   delta=(pat.gb-.5)*(.063+.16*rust)+(dmt.rg-.5)*.85;gloss*=1.39-dmt.b*.91;
 } else if(k==5){
   float grain=texture(weather,vec2(uv.x*.9,uv.y*10.)).r;
   base*=fade*(.37+.89*grain);spec=.112;
 } else if(k==6){
   base*=mix(vec3(.186,.121,.087),vec3(.991,.985,.911),smoothstep(.236,.502,pat.r*.37+grime*.63))*(.856+.238*little);
   vec2 weave=U*vec2(3.,4.);
   vec3 threads=sampleScan(slope,weave,vec2(1.));
   float rim=pow(1.-abs(dot(n,V)),3.);
   base*=.87+.24*threads.b+rim*.59;
   float hem=step(.973,max(abs(U.x-.5),abs(U.y-.5))*2.);
   base*=1.-.18*hem;
   spec=.037;gloss=22.;delta=(pat.gb-.5)*.054+(threads.rg-.5)*.54;
 } else if(k==33){
   // Laundered cotton. A selvedge, two faded warp stripes and quilt channels.
   vec2 st=U*vec2(3.2,4.6);
   vec3 yarn=sampleScan(surfaces,st,vec2(1.));
   vec3 bump=sampleScan(slope,st,vec2(1.));
   float seam=min(min(U.x,1.-U.x),min(U.y,1.-U.y));
   float warp=min(U.x,1.-U.x);
   float band=1.-smoothstep(.009,.011,abs(warp-.147));
   band+=.84*(1.-smoothstep(.002,.004,abs(warp-.165)));
   float stitch=1.-smoothstep(.001,.0027,abs(seam-.023));
   float stain=smoothstep(.535,.727,.39*pat.x+.48*grime+.13*little);
   base*=vec3(.953,.921,.854)*(.39+1.076*yarn.r);
   base=mix(base,base*vec3(.273,.47,.465),min(1.,band)*.889);
   base*=vec3(.964,.967,.963)-stain*vec3(.513,.661,.73)-.143*stitch;
   base+=vec3(.034,.038,.039)*pow(1.-abs(dot(n,V)),3.);
   delta=(bump.rg-.5)*.584+(pat.gb-.5)*.044;
   gloss=21.;spec=.029;
 } else if(k==34){
   vec3 spots=sampleScan(slope,uv*.966,vec2(0.,1.));
   float cracks=smoothstep(.536,.752,spots.x*.35+grime*.414+wear*.279);
   float stain=smoothstep(.422,.786,pat.r*.622+little*.413+cracks*.154);
   base*=vec3(.974,.951,.887)-stain*vec3(.381,.461,.529);
   base*=1.-.459*cracks;
   float distanceToHole=length(vec2(mod(P.x-8.933+.401,.802)-.401,P.z+9.535));
   float drain=1.-smoothstep(.036,.114,distanceToHole);
   base*=1.-drain*vec3(.386,.497,.543);
   spec=.363-.191*stain;gloss=253.-stain*157.;
   delta=(spots.xy-.5)*(.019+.164*cracks);
 } else if(k==35){
   vec3 hide=sampleScan(objects,uv*2.761,vec2(1.,0.)),grain=sampleScan(finish,uv*2.761,vec2(1.,0.));
   float crease=smoothstep(.45,.671,pat.r*.611+.38*wear);
   float edge=1.-smoothstep(.002,.028,abs(abs(U.x-.5)-.474));
   base*=(.295+1.33*hide.r)*(1.-.42*crease);
   base=mix(base,vec3(.091,.064,.032),edge*.28);
   delta=(grain.xy-.5)*.738+vec2(.017,.029)*(grime-.5);
   gloss=92.-grain.b*63.;spec=.119+.163*crease;
 } else if(k==36){
   vec3 iron=sampleScan(surfaces,uv*.617,vec2(0.,1.));
   vec3 oxide=sampleScan(slope,uv*.617,vec2(0.,1.));
   float chips=smoothstep(.564,.647,.294*wear+.343*grime+.257*pat.r+.16*little-.143*iron.b);
   float scuff=smoothstep(.569,.733,.691*little+.309*wear);
   base*=vec3(.921,.901,.852)*(.634+.497*pat.r);
   base=mix(base,iron*iron*vec3(.58,.48,.36),chips);
   base*=1.-.25*scuff;
   delta=(oxide.xy-.5)*(.094+.82*chips)+.016*(pat.gb-.5);
   gloss=73.-33.*chips;spec=.116-.079*chips;metal=.122;
 } else if(k==37){
   base*=.075;spec=.217;gloss=246.;delta=(pat.gb-.5)*.005;
 } else if(k==7){
   vec2 st=uv*1.84;
   vec3 hide=sampleScan(objects,st,vec2(1.,0.)),grain=sampleScan(finish,st,vec2(1.,0.));
   base*=fade*(.12+1.47*hide.r);
   gloss=98.-grain.b*37.;spec=.186-.116*grain.b;
   delta=(grain.xy-.5)*.397+(pat.gb-.5)*.032;
 } else if(k==13||k==16){
   base*=fade*(.48+.48*little);gloss=128.;spec=.34;
   delta=(pat.gb-.5)*.032;
 } else if(k==18||k==19||k==20||k==22||k==23||k==26||k==27){
   float rub=texture(weather,uv*vec2(2.81,4.52)).r;
   float grit=texture(weather,uv*vec2(5.4,12.9)).g;
   float line=texture(weather,uv*vec2(1.64,56.)).g;
   vec3 scan=sampleScan(slope,uv*vec2(.72,1.09),vec2(0.,1.));
   float flaw=smoothstep(.525,.86,grit*.41+rub*.53+.16*line);
   if(k==18){
     base*=.61+.47*grit;
     base+=vec3(.024,.019,.012)*flaw*smoothstep(-.2,1.,n.y);
     spec=.409-.27*flaw;gloss=277.-118.*flaw;
   }else if(k==19||k==22){
     float ox=k==19?.47:.77;
     base*=mix(.56,.187,flaw*ox);
     spec=k==19?.697:.389;
     gloss=k==19?148.:108.;metal=k==19?.863:.517;
     delta+=(scan.rg-.5)*(.013+.126*flaw);
   }else if(k==20){
     base*=.673+.33*grit;spec=.104;gloss=53.;
   }else if(k==23){
     base*=.277+.674*rub;
     spec=.548;gloss=353.;
   }else if(k==27){
     base*=.694+.38*line;spec=.23;gloss=63.;
   }else{
     base*=.64+.294*grit;
     spec=.178;gloss=94.;
   }
   if(k==27){
     vec2 table=vec2(-P.z,P.x+P.y-1.002)*vec2(.611,.998)+vec2(.237,.703);
     vec3 al=sampleScan(objects,table,vec2(0.,0.)),vm=sampleScan(finish,table,vec2(0.,0.));
     base=al*al*vec3(.811,.664,.563)*fade;
     delta=(vec2(vm.y,-vm.x)-vec2(.5,-.5))*.49;spec=.128*(1.-vm.z*.68);gloss=29.;
   }
   if(k==22||k==19){
     vec2 st=uv*.742;
     vec3 al=sampleScan(objects,st,vec2(0.,1.)),ag=sampleScan(finish,st,vec2(0.,1.));
     base*=.21+1.22*al.r;
     delta+=(ag.rg-.5)*(k==22?.173:.077);
     gloss*=1.16-.474*ag.b;
     if(k==22)base=mix(base,vec3(.096,.042,.013),flaw*.654);
   }
   delta+=(vec2(grit-.5,line-.5))*(.012+.022*flaw);
 } else if(k==28){
   vec2 pane=localPoint.xy;
   vec2 line=abs(fract(pane*35.+.5)-.5);
   float wire=1.-smoothstep(.012,.034,min(line.x,line.y));
   vec3 glass=texture(weather,pane*vec2(.89,.376)).rgb;
   float haze=smoothstep(.42,.69,glass.r*.65+grime*.35);
   base=vec3(.032,.046,.044)*(.395+1.22*haze)*(.909-.55*wire);
   emit=vec3(.007,.015,.018)*(.71+.46*little);
   spec=.103;gloss=113.;delta=(pat.gb-.5)*.02;
 } else if(k==21){
   float lensF=pow(1.-abs(dot(n,V)),1.9);
   float band=.43+.57*smoothstep(-.88,.63,sin(522.*P.y+.39*sin(413.*P.z)));
   emit=base*vec3(1.75,1.67,.529)*band*glow*(.047+1.24*pow(abs(dot(n,V)),4.48));
   base*=.088+.073*band;
   spec=.421;gloss=236.;
 } else if(k==24||k==25){
   if(k==25)base*=pow(texture(signs,U).rgb,vec3(2.15));
   base*=.747+.191*little;gloss=9.;spec=.021;
 } else if(k==10||k==12){
   base*=pow(texture(signs,U).rgb,vec3(2.1))*(.79+.244*grime);
   base*=mix(vec3(.233,.148,.064),vec3(.948,.968,.942),smoothstep(.135,.464,wear*.45+grime*.55));
   if(k==12)emit=base*vec3(.36,.686,.72)*((P.x>9.9?.29:.018)+power*(P.x>9.9?.71:.027));
 }else if(k==11){emit=base*(P.x>2.3?.067:.33)*power;}
 else if(k==31){emit=vec3(11.6,5.34,1.88)*(.112+.888*power);}
 else if(k==32){emit=vec3(1.82,.735,.208)*(.196+.804*power)*(.67+.48*little);}
 else if(k==17)emit=base*vec3(4.6,.9,.3)*glow;
 else if(k==15)base*=.33+pat.r;
 else base*=fade;
 if(k==27)n+=vec3(delta.x*n.y,-delta.x*n.x,delta.y);
 else if(nn.y>.613)n+=vec3(delta.x,0.,delta.y);
 else if(nn.x>nn.z)n+=vec3(0.,-delta.y,delta.x);
 else n+=vec3(delta.x,-delta.y,0.);
 n=normalize(n);
 // Broaden subpixel highlights using the local variance in surface normals.
 vec3 nx=dFdx(n),ny=dFdy(n);
 float curvature=min(.37,.49*(dot(nx,nx)+dot(ny,ny)));
 if(k==27)spec*=1./(1.+curvature*43.);
 float filterWidth=min(.113,curvature*.719);
 vec3 p=(P+normalize(N)*(gl_FrontFacing?.068:-.068)+vec3(3.5,.4,33.2))/vec3(16.,4.4,40.4);
 vec4 field=texture(bounce,clamp(p,0.,1.));
 float ao=max(.138,field.w);
 vec3 gi=field.rgb*field.rgb;
 vec3 dirSun=mix(vec3(.052,.159,.237)*(1.+1.8*surge),vec3(5.58,3.16,1.29),sunset);
 vec3 indirect=(vec3(.0014,.0024,.0031)+gi*(vec3(.038,.079,.129)+sunset*vec3(.92,.72,.398)))*shade;
 vec3 diffuse=indirect*(.27+ao*.93);
 if(P.x< -2.38)diffuse+=vec3(.003,.007,.012)+sunset*vec3(.57,.343,.136);
 vec3 shine=vec3(0.);
 float ss=max(0.,dot(n,sun));
 if(ss>0.){
   vec3 sunL=sunAt(P,n)*dirSun;
   diffuse+=ss*sunL;
   vec3 h=normalize(V+sun);
   shine+=sunL*pow(sat(dot(n,h)),gloss)*spec*3.32*ss;
 }
 // Broken light from the opposite windows only reaches the first two rooms.
 if(P.x>2.28&&P.z> -20.3&&P.z< -1.84){
   vec3 east=vec3(.142,.279,.414)*(1.+surge*2.)+sunset*vec3(.685,.59,.482);
   float lambert=dot(n,eastSun);
   vec3 q=(eastVP*vec4(P+.012*n,1.)).xyz;
   float through=areaOcclusion(q,vec4(.625,.5,0.,.5),1.99,.000178);
   float facing=max(0.,lambert);
   if(k==6||k==33)facing+=.29*max(0.,-lambert);
   diffuse+=east*(through*facing+.062*ao);
   shine+=through*east*pow(sat(dot(n,normalize(V+eastSun))),gloss)*spec*2.65;
 }
 // A pool of light on the counter and a warm reflection in polished materials.
 if(P.z>.11&&P.z<5.2&&P.x>-.433&&P.x<3.83){
   vec3 d=bulb-P;
   float range=dot(d,d);
   vec3 L=normalize(d);
   float cone=dot(-L,axis);
   vec3 flux=vec3(1.,.559,.265)*(.039+.961*power)*max(0.,1.-range*.223);
   float spill=.034/(.158+range);
   diffuse+=flux*spill*ao*(.29+.71*sat(dot(n,L)));
   if(cone>.398&&range<4.5){
     vec4 pr=deskVP*vec4(P+.0019*n,1.);
     float vis=areaOcclusion(pr.xyz/pr.w,vec4(.375,.375,.625,.5),4.72,.00047/max(.19,range));
     float shape=smoothstep(.418,.797,cone);
     vec3 energy=flux*.363*shape*(.044+.956*vis)/(.093+range);
     float nl=sat(dot(n,L));
     diffuse+=energy*(.032+.968*nl)*(.39+.61*ao);
     float h=sat(dot(n,normalize(L+V)));
     float a2=clamp(2./(gloss+2.)+filterWidth+.008/(range+.04),.028,.379);
     float denom=h*h*(a2-1.)+1.;
     shine+=energy*spec*nl*(.183+.285*metal)*min(4.1,a2/(3.14159*denom*denom));
   }
 }
 if(P.x>7.41&&P.z< -22.1&&P.z> -26.75){
   vec3 src=vec3(10.201,1.674,-24.464)-P;
   diffuse+=vec3(.188,.356,.42)*(.42+.58*power)*(.08+.92*sat(dot(n,normalize(src))))/(.554+dot(src,src));
 }
 // Local fill lights.
 for(int i=0;i<7;i++){
   vec3 d=cold[i]-P;
   float l=dot(d,d);
   if(l>22.||((P.x>2.38)!=(cold[i].x>2.38)))continue;
   vec3 ld=normalize(d);
   vec3 energy=vec3(.062,.16,.163)*sat(1.-.046*l)*power/(.44+l);
   energy*=i==3?.25:i>=4?.109:i==1?.061:.29;
   diffuse+=energy*(.22+1.39*max(0.,dot(ld,n)))*ao;
   shine+=energy*pow(sat(dot(n,normalize(ld+V))),gloss)*spec*3.;
 }
 for(int j=0;j<3;j++){
  vec3 l=redLamps[j]-P;
  float rl=dot(l,l);
  diffuse+=vec3(1.,.027,.007)*sat(1.-rl*.117)*(.082+.457*max(0.,dot(n,normalize(l))))*glow/(.4+rl);
  vec3 beacon=vec3(10.21,1.38,-9.706-10.*float(j))-P;
  if(j<2)beacon.x=6.71-P.x;
  if(j==1)beacon.z=-17.354-P.z;
  if(j==2)beacon.z=-23.151-P.z;
  if(redLamps[j].y>0.)diffuse+=vec3(.511,.017,.007)*sat(1.-dot(beacon,beacon)*.847)*glow;
 }
 vec3 fl=lampPos-P;float dist2=dot(fl,fl);vec3 l=normalize(fl);
 float cone=dot(-l,lampDir);
 if(lamp>0.&&cone>.782){
   float fall=(.16*smoothstep(.785,.927,cone)+.46*smoothstep(.919,.976,cone)+.5*smoothstep(.971,.997,cone)+.052*exp(-abs(cone-.946)*270.));
   float rad=sqrt(max(0.,1.-cone));
   float ring=.77+.18*smoothstep(.995,1.,cone)+.13*exp(-abs(rad-.232)*80.)+.078*exp(-abs(rad-.163)*91.);
   fall*=ring*(.982+.018*sin(rad*233.));
   vec3 torch=lamp*vec3(1.,.963,.854)*15.47*fall/(3.68+dist2);
   if(k==21)torch*=.39;
   if(spotShadow>.5){
     vec4 light=spotVP*vec4(P+n*(.0019+.0014*min(6.,sqrt(dist2))),1.);
     vec3 uv=light.xyz/light.w*.5+.5;
     if(uv.z<1.&&all(lessThan(abs(uv.xy-.5),vec2(.5)))){
       float mask=0.;
       for(int j=0;j<9;j++){
         float a=2.4*float(j)+hash(gl_FragCoord.xy)*1.57;vec2 pt=vec2(cos(a),sin(a))*sqrt(float(j))*.581;
         float depth=textureLod(spotMap,uv.xy+pt/vec2(textureSize(spotMap,0)),0.).r;
         float bias=.000012+.000077/max(.14,dist2);
         mask+=smoothstep(-bias*1.33,-bias*.13,depth-uv.z);
       }
       float bounceFill=k==33?.274:k==6?.153:.061;
       torch*=mix(bounceFill,1.,mask/9.);
     }
   }
   diffuse+=torch*(.035+sat(dot(n,l)))*(.436+.564*ao);
   vec3 hv=normalize(l+V);
   float nh=sat(dot(n,hv));
   float alpha=clamp(2./(gloss+2.)+filterWidth,.013,.32);
   float dv=nh*nh*(alpha-1.)+1.;
   float ggx=alpha/(3.14159*dv*dv+.00001);
   float f0=.037+.296*metal;
   shine+=torch*spec*(f0+.08)*min(k==18||k==23?14.:6.,ggx)*sat(dot(n,l))*(.24+.39*metal);
 }
 float fres=pow(1.-sat(dot(n,V)),4.);
 vec3 col=base*diffuse+emit+shine+metal*(.04+.25*fres)*diffuse;
 // Smooth, curved objects pick up the opposing window panes and fluorescent housings.
 if(k==18||k==19||k==21||k==22||k==23||k==26||k==27||k==34||k==35||k==36){
   vec3 refl=reflect(-V,n);
   float pane=smoothstep(.03,.18,refl.y)*(1.-smoothstep(.31,.62,refl.y));
   float bar=abs(fract((refl.z-P.z*.041)*4.62+.16)-.5);
   pane*=.24+.76*smoothstep(.047,.083,bar);
   float strip=smoothstep(.68,.83,refl.y)*(1.-smoothstep(.889,.92,refl.y));
   strip*=.13+.87*smoothstep(.073,.142,abs(refl.x));
   float night=P.x<2.34?.88:.395;
   float nv=abs(dot(V,n));
   vec3 windowTint=vec3(.317,.534,.746)*night;
   vec3 roomSpec=windowTint*(pane*.23+strip*.29+.021+.077*refl.y*refl.y);
   roomSpec+=vec3(.55,.336,.19)*pow(max(0.,dot(refl,normalize(vec3(-.74,.62,-.07)))),24.)*.18;
   roomSpec+=vec3(.19,.027,.008)*max(0.,pow(max(0.,-refl.z),11.))*.189;
   float polished=k==18?.79:k==19?1.63:k==21?.71:k==23?.96:k==27?.042:k==34?.46:k==35?.084:k==36?.124:.31;
   col+=roomSpec*(.316+1.54*fres)*polished*(.53+.47*ao)*(.71+.29*lamp);
   col+=windowTint*pow(1.-nv,3.)*.068*polished*ao;
 }
 if(passId==0&&k==2&&nn.y>.6){
   vec4 projected=refVP*vec4(P,1.);
   vec2 ruv=projected.xy/projected.w*.5+.5;
   vec2 jitter=delta*(.38+wet*.13)+.002*vec2(little-.5,pat.g-.5);
   vec3 ref=texture(lake,clamp(ruv+jitter,.002,.998)).rgb;
   if(detail>1.5&&wet<.985&&dist<9.1){
      vec2 spread=vec2(.001691,.0051)*(1.-wet)*max(.262,1.-dist*.104);
      vec3 blur=vec3(0.);
      for(int i=0;i<8;i++){
        float a=float(i)*2.4;
        vec2 offset=spread*vec2(cos(a),sin(a))*sqrt(float(i)+.5);
        blur+=textureLod(lake,clamp(ruv+jitter+offset,.002,.998),0.).rgb;
      }
      ref=mix(ref,blur*.125,(1.-wet)*.883);
   }
   float f=(.064+.74*fres)*(.2+.29*grime+.873*wet)+.168*wet*(1.-fres);
   if(waterGhost.y>0.){
      vec2 nearFoot=waterGhost.xz;
      vec2 head=mix(cameraPosition.xz,nearFoot,cameraPosition.y/(cameraPosition.y+1.71));
      vec2 axis=nearFoot-head;
      float d=length(P.xz-head-axis*clamp(dot(P.xz-head,axis)/max(.012,dot(axis,axis)),0.,1.));
      float band=1.-smoothstep(.18,.663,d+grime*.17);
      f=mix(f,.817,band);
      col*=1.-.964*band;
   }
   col=col*(1.-f*.68)+ref*f;
 }
 if(k==28&&passId==0&&knock>.001){
   vec4 pp=mirrorVP*vec4(P,1.);
   vec2 pt=pp.xy/pp.w*.5+.5;
   vec4 figure=vec4(0.);
   vec2 px=vec2(.00081,.00123)*min(2.4,2./max(.64,dist));
   pt+=(texture(weather,localPoint.xy*1.73).rg-.5)*px*5.22;
   for(int i=0;i<17;i++){
     float a=float(i)*2.3999;
     figure+=textureLod(mirror,pt+px*sqrt(float(i))*vec2(cos(a),sin(a)),0.);
   }
   figure/=17.;
   float tint=.37+.41*grime+.22*little;
   vec3 behind=figure.rgb*vec3(.874,1.119,1.067)*1.29*tint;
   col=mix(col,col*.167*figure.a+behind+vec3(.034,.088,.111)*(1.-figure.a)*tint,knock*.924);
 }
 if(k==37&&passId==0&&mirrorOn>1.5){
   vec4 pr=mirrorVP*vec4(P,1.);
   vec2 pt=pr.xy/pr.w*.5+.5;
   float side=min(.5-abs(U.x-.5),.5-abs(U.y-.5));
   float loss=smoothstep(.58,.74,.44*pat.x+.329*grime+.157*little+.32*(1.-smoothstep(.0,.133,side)));
   vec3 reflected=texture(mirror,clamp(pt+(pat.gb-.5)*.001,.002,.998)).rgb;
   col=mix(reflected*vec3(.72,.856,.783),col*(.34+.66*wear),.12+.79*loss);
 }
 if(k==13&&passId==0&&mirrorOn>.5&&mirrorOn<1.5){
   vec4 projected=mirrorVP*vec4(P,1.);
   vec3 ref=texture(mirror,clamp(projected.xy/projected.w*.5+.5+delta*.069,.001,.999)).rgb;
   col=mix(col,ref*vec3(.61,.749,.69),.73*fade);
 }
 if(k==16)col+=vec3(.012,.041,.052)*(.317+.79*sunset);
 if(printWet>0.)col=mix(col,col*.029+vec3(.023,.003,.002),printWet);
 float fog=1.-exp(-dist*(.028+.007*sunset));
 col=mix(col,vec3(.0026,.0067,.0093)+sunset*vec3(.046,.032,.015),fog);
 gl_FragColor=vec4(col,1.);
}
`,ov=`varying vec2 tex;
uniform sampler2D frame,zbuf,shadowMapA;
uniform sampler2D halos[5];
uniform mat4 eastVP;
uniform mat4 unproject,sunVP;
uniform vec3 eye,sun,beam;
uniform float torch;
uniform vec2 pixel;
uniform float t,sunset,scare,flash,fade,effect,shockPhase,dim,detail,contrast;
float crack(vec2 v,float a){
 float r=length(v),p=atan(v.y,v.x)+3.142;
 float bend=.22*sin(r*46.+a)+.09*sin(r*126.+a)+.039*sin(713.*r);
 float segment=p*2.228+sin(p*3.)*.63+bend;
 float branch=abs(fract(segment)-.5)*r;
 float web=abs(fract(r*8.+.12*sin(p*8.)+.034*sin(45.*p))-.5);
 return (1.-smoothstep(.00065,.0028,branch))*(1.-smoothstep(.115,.433,r))+
  (1.-smoothstep(.001,.013,web))*(1.-smoothstep(.051,.23,r));
}
float sat(float x){return clamp(x,0.,1.);}
float hash(vec2 p){return fract(52.982*fract(.06711056*p.x+.00583715*p.y));}
float distAt(vec2 uv){return 3.8/(95.-textureLod(zbuf,uv,0.).r*94.96);}
vec3 fit(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
vec3 printGrade(vec3 hdr){
 const vec3 weights=vec3(.2126,.7152,.0722);
 // Keep the toe cool, the mid tones neutral and high exposure lights warm.
 vec3 colour=max(vec3(0.),hdr);
 float l=dot(weights,colour),peak=max(colour.r,max(colour.g,colour.b));
 colour=mix(colour,vec3(l),.156*smoothstep(.61,2.34,peak));
 vec3 negative=colour*mat3(1.061,-.033,-.024, -.043,1.057,-.049, -.018,-.024,1.073);
 vec3 x=fit(max(vec3(0.),negative));
 float positive=dot(x,weights);
 x=mix(vec3(positive),x,.818+.154*smoothstep(.023,.29,positive));
 vec3 c=pow(max(vec3(0.),x),vec3(.446));
 float v=dot(c,weights);
 float toe=1.-smoothstep(.025,.36,v),h=smoothstep(.52,.963,v);
 c*=mix(vec3(.925,1.021,1.069),vec3(1.),1.-toe);
 c*=vec3(1.025,1.004,.961)+(vec3(-.014,-.011,.027)*h);
 c=(c-.349)*(contrast-.037)+.349;
 c+=vec3(.012,.016,.021)*toe;
 c-=vec3(.009,.006,.004)*(1.-v);
 c*=1.-vec3(.009,.023,.029)*h;
 return max(c,vec3(.002));
}
void main(){
 vec2 uv=tex-.5;float r2=dot(uv,uv);
 float rand=hash(gl_FragCoord.xy);
 vec2 q=.5+uv*(.988+.038*r2);
 vec3 base=texture(frame,q).rgb;
 vec2 shift=uv*r2*(.00169+scare*.024);
 base.r=texture(frame,q+shift).r;base.b=texture(frame,q-shift).b;
 vec4 at=unproject*vec4(q*2.-1.,texture(zbuf,q).x*2.-1.,1.);
 vec3 p=at.xyz/at.w;
 vec3 dir=normalize(p-eye);float len=length(p-eye);
 float z=distAt(q),ao=0.;vec3 bloom=vec3(0.);
 float a=rand*3.14;
 for(int i=0;i<12;i++){
   a+=2.4;
   vec2 v=vec2(cos(a),sin(a));
   float f=(float(i)+.73)/12.;
   float px=clamp(1./(pixel.y*z),24.,1390.);
   vec2 off=pixel*v*(1.13+px*(.076*f*f+.004));
   float d=z-distAt(q+off),d2=z-distAt(q-off);
   float width=max(.0018,.37*length(off)*z);
   float close=smoothstep(width,width+.012,d)+smoothstep(width,width+.012,d2);
   ao+=close*smoothstep(width,.023+width,d+d2)*(1.-smoothstep(.097,.36,max(d,d2)))*(1.31-.63*f);
 }
 base*=1.-min(.583,.061*ao);
 vec3 narrow=texture2D(halos[0],q).rgb*.28+texture2D(halos[1],q).rgb*.36;
 vec3 wide=texture2D(halos[2],q).rgb*.27+texture2D(halos[3],q).rgb*.18+texture2D(halos[4],q).rgb*.12;
 bloom=(narrow+wide)*vec3(.077,.055,.048);
 bloom+=max(wide*.91-narrow,vec3(0.))*vec3(.037,.007,.002);
 float ray=0.;
 float march=min(len,24.);
 int steps=detail>1.5?76:detail>.5?40:17;
 vec3 start=(sunVP*vec4(eye,1.)).xyz*.5+.5;
 vec3 stepDir=(sunVP*vec4(dir,0.)).xyz*.5*march/float(steps);
 bool east=eye.x>2.72&&eye.z< -2.&&eye.z> -20.;
 if(east){
   start=(eastVP*vec4(eye,1.)).xyz*.5+.5;
   start.xy=start.xy*vec2(.625,.5)+vec2(0.,.5);
   stepDir=(eastVP*vec4(dir,0.)).xyz*.5*march/float(steps);
   stepDir.xy*=vec2(.625,.5);
 }else{start.y*=.5;stepDir.y*=.5;}
 vec3 coord=start+stepDir*rand;
 for(int i=0;i<76;i++){
   if(i>=steps)break;
   float vis=step(coord.z-.0001,textureLod(shadowMapA,coord.xy,0.).r);
   float l=(float(i)+rand)*march/float(steps);
   float wall=eye.x+dir.x*l;
   float open=east?smoothstep(2.62,3.18,wall)*(1.-smoothstep(10.48,11.,wall)):smoothstep(-2.72,-2.12,wall);
   ray+=vis*exp(-.074*l)*open;
   coord+=stepDir;
 }
 float toward=max(0.,dot(dir,east?normalize(vec3(1.,.342,-.283)):sun));
 float sunlight=ray*march/float(steps)*(.024+pow(toward,4.)*.097+pow(toward,64.)*.81);
 if(east)sunlight*=.72;
 vec3 shafts=sunlight*mix(vec3(.032,.116,.177),vec3(1.,.618,.248),sunset);
 float center=dot(dir,beam);
 float haze=(.67*smoothstep(.941,.999,center)+.1*smoothstep(.739,.94,center))*(1.-exp(-len*.119));
 shafts+=vec3(.019,.023,.024)*torch*haze;
 vec3 hdr=(base+shafts+bloom)*(1.11+.26*(1.-sunset))*dim;
 hdr+=vec3(.81,.95,1.13)*flash*.75;
 hdr*=1.-.84*r2;
 vec3 color=printGrade(hdr);
 color+=vec3(.041,.008,-.021)*color*sunset;
 color*=1.-smoothstep(.076,.55,r2)*(.579+.25*scare);
 float grain=(hash(gl_FragCoord.xy+floor(t*19.2)*51.)-.5);
 color+=grain*(.011+.108*scare);
 color=mix(color,vec3(color.r*.55+.281,color.g*.21,color.b*.23),scare*.35);
 color+=(hash(gl_FragCoord.xy+fract(t)*51.)-.5)*(.017+.111*scare);
 if(effect>.5&&effect<1.5){
   float weight=smoothstep(.32,.399,shockPhase)*(1.-smoothstep(.69,.91,shockPhase));
   vec2 c=(uv-vec2(.119,.077))*vec2(pixel.y/pixel.x,1.);
   float edge=crack(c,.1);
   color=mix(color,vec3(.773,.867,.85),.47*weight*min(1.,edge));
   color*=mix(vec3(1.),vec3(.73,.88,.92),weight);
 }
 if(effect>1.5&&effect<2.5){
   float gray=dot(color,vec3(.26,.63,.11));
   color=mix(color,vec3(gray*.73,gray*.93,gray),.59)*(.85-.29*uv.y);
 }
 if(effect>2.5){
   float strength=smoothstep(.236,.363,shockPhase)*(1.-smoothstep(.718,.892,shockPhase));
   vec3 film=vec3(.61,.89,1.)*(1.-dot(color,vec3(.26,.65,.09)));
   film*=.9+.1*sin(tex.y/pixel.y*2.6);
   color=mix(color,film*(1.-2.*r2),strength*.918);
 }
 gl_FragColor=vec4(color*fade,1.);
}\r
`,cv=`attribute vec4 surface;
varying vec3 P,N,localPoint,localNormal;varying vec4 S;varying vec2 U;
void main(){
 vec4 world=modelMatrix*vec4(position,1.);
 P=world.xyz;localPoint=position;localNormal=normal;N=mat3(modelMatrix)*normal;S=surface;U=uv;
 gl_Position=projectionMatrix*viewMatrix*world;
}`,vt=s=>({value:s}),So=(s,e)=>new Qe().multiplyMatrices(s,e),lv=du.clamp;async function hv(s,e){const t=new nx({canvas:s,powerPreference:"high-performance",antialias:!1,alpha:!1});t.outputColorSpace=_n;const n=t.extensions.has("EXT_color_buffer_float"),i=new hc,r=new Kt(69,1,.04,95),a={knock:0,objects:null,finish:null,surge:0,surfaces:null,slope:null,age:null,ageG:null,tile:null,tileG:null,weather:null,court:null,signs:null,bounce:null,sun:Ze(...Kx).normalize(),sunVP:new Qe,refVP:new Qe,mirrorVP:new Qe,lampPos:Ze(),lampDir:Ze(),sunset:1,power:1,glow:1,detail:1,worldTime:0,passId:0,shade:1,mirrorOn:0,waterGhost:Ze(0,-999,0),lamp:0,trail:-66,redLamps:rn.map(Y=>Ze(1.961,1.538,Y+2.689))},o=new Hu;let c=0;const l=["plaster","plaster-g","floor","floor-g","weather","court","surfaces","slope","objects","finish"].map(async(Y,ie)=>{let we=await o.loadAsync("./"+Y+".webp");we.wrapS=we.wrapT=es,we.anisotropy=ie===4||ie===5?2:8,ie>=6&&(we.flipY=!1),a[["age","ageG","tile","tileG","weather","court","surfaces","slope","objects","finish"][ie]]=we,e(++c)}),u=fetch("./ward.gi?v=1203").then(Y=>Y.arrayBuffer()).then(Y=>{if(Y.byteLength!==11376640)throw Error("照明データを取得できません");const ie=new mu(new Uint8Array(Y),160,44,404);ie.format=Dn,ie.minFilter=ie.magFilter=zt,ie.needsUpdate=!0,a.bounce=ie,e(++c)}),h=new sx().setMeshoptDecoder(zx).loadAsync("./patient.glb"),f=new bn({side:Qt,vertexShader:cv,fragmentShader:av,uniforms:{}}),d=Jx(f);i.add(d.root),e(++c),a.cold=d.lights.map(Y=>Ze(...Y)),a.signs=await rv(d.labels);const m=(Y,ie,we=!1)=>{const Ne=new vn(Y,ie,{type:n?Nn:gn,depthBuffer:!0});return we&&(Ne.depthTexture=new Ti(Y,ie)),Ne},M=m(1,1,!0),g=m(1,1),p=m(1,1),x=Yx(t,M),v=Zx(t,M),_=new vn(4096,4096);_.depthTexture=new Ti(4096,4096);const S=new Sr(-20,20,10,-10,.2,64),E=Ze(2.85,1.26,-13.15);S.position.copy(E).addScaledVector(a.sun,32),S.lookAt(E),S.updateMatrixWorld(),a.sunVP=So(S.projectionMatrix,S.matrixWorldInverse);const b=Ze(1,.342,-.283).normalize(),y=Ze(6.59,1.654,-11.124),R=new Sr(-11,11,5,-5,.2,48);R.position.copy(y).addScaledVector(b,22),R.lookAt(y),R.updateMatrixWorld(!0);const w=new Kt(118,1,.081,3.7);w.position.copy(Mo),w.lookAt(Mo.clone().add(Fh)),w.updateMatrixWorld(!0),Object.assign(a,{eastSun:b,bulb:Mo,axis:Fh,eastVP:So(R.projectionMatrix,R.matrixWorldInverse),deskVP:So(w.projectionMatrix,w.matrixWorldInverse)});const P=[d.root.getObjectByName("sky"),...Object.values(d.moving)],C=new zi({side:Qt,colorWrite:!1});function B(){const Y=P.map(Ne=>Ne.visible);P.forEach(Ne=>Ne.visible=!1);const ie=new bn({colorWrite:!1,side:Qt,vertexShader:`attribute vec4 surface; varying float kind;
       void main(){kind=surface.w;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying float kind;
       void main(){int k=int(kind+.5);if(k==13||k==14||k==16||k==31||k==32)discard;gl_FragColor=vec4(1.);}`});i.overrideMaterial=ie,_.scissorTest=!0;const we=(Ne,ge,Ue,Ve,Se)=>{_.scissor.set(ge,Ue,Ve,Se),_.viewport.set(ge,Ue,Ve,Se),t.setRenderTarget(_),t.render(i,Ne)};we(S,0,0,4096,2048);for(const Ne of P)(Ne.name.startsWith("partition")||Ne.name==="sheet")&&(Ne.visible=!0);we(R,0,2048,2560,2048);for(const Ne of P)Ne.visible=Ne.name==="phone"||Ne.name==="ticket";we(w,2560,2048,1536,1536),ie.dispose(),t.setRenderTarget(null),i.overrideMaterial=null,P.forEach((Ne,ge)=>Ne.visible=Y[ge])}B(),a.shadowMapA=_.depthTexture,a.lake=g.texture,a.mirror=p.texture;const{scene:N}=await h;e(++c),await Promise.all([...l,u]);for(let[Y,ie]of Object.entries(a))f.uniforms[Y]=vt(ie);const U=f.uniforms,k=new Kt(82,1,.052,24),O=new Jt,q=new vn(2304,2304);q.depthTexture=new Ti(2304,2304,jn),U.spotMap=vt(q.depthTexture),U.spotVP=vt(new Qe),U.spotShadow=vt(0);const I=new qn;I.add(N),i.add(I),N.rotation.y=-Math.PI/2,N.updateMatrixWorld(!0);const H={};N.traverse(Y=>{Y.isSkinnedMesh&&(Y.frustumCulled=!1,Y.material.roughness=.813,Y.material.metalness=.04,Y.material.emissiveMap=Y.material.map,Y.material.emissive.setRGB(.015,.019,.028)),Y.isBone&&(H[Y.name.replace(/mixamorig:?/,"")]=Y,Y.userData.rest=Y.quaternion.clone())});const G=new Jn().setFromObject(N,!0),Z=1.762/(G.max.y-G.min.y);N.scale.multiplyScalar(Z),N.position.set(-(G.max.x+G.min.x)*.5*Z,-G.min.y*Z,-(G.max.z+G.min.z)*.5*Z),N.updateMatrixWorld(!0),I.visible=!1;const re=new mc(16574925,1.85,5),X=new jp(9812955,5717826,.171),J=new mc(10997214,.68,3.4);t.shadowMap.enabled=!0,t.shadowMap.type=ir,t.shadowMap.autoUpdate=!1,J.castShadow=!0,J.shadow.mapSize.set(512,512),J.shadow.camera.near=.082,J.shadow.camera.far=3.4,J.shadow.normalBias=.0034,J.shadow.bias=-36e-5,J.shadow.radius=1.64,J.shadow.camera.updateProjectionMatrix();const $=new Vu(16773848,0,12,.472,.78,1.84);i.add(re,X,J,$,$.target);const K=new Kt;K.layers.set(3);for(const Y of[re,X,J,$])Y.layers.enable(3);const ne=$x(i,U),he=ev(d),ve=tv(I,N,H);I.traverse(Y=>{Y.layers.enable(3),Y.isMesh&&(Y.castShadow=!0,Y.receiveShadow=!0)});const le=Ze(),ye=Ze(),Ye=Ze(),ce=Ze(),_e=Ze(),Ee=new Qe;function ke(Y,ie,we,Ne,ge,Ue){H[Y+"UpLeg"].getWorldPosition(le).applyMatrix4(Ee);const Se=.946,rt=((we/Se+(ie<0?.5:0))%1+1)%1,mt=rt>.553?Re((rt-.553)/.447):0,Bt=Ne?Se*(.2765-rt+mt):ie*.061,_t=Ne&&rt>.553?Math.sin((rt-.553)*Math.PI/.447):0;ye.set(.119*ie,.084+Ue+_t*(ie<0?.062:.118),Bt-.013-.066*ge),_e.copy(ye).sub(le);const yn=Math.min(.866,_e.length()),In=.44,fi=.43;_e.normalize();const Fn=(In*In-fi*fi+yn*yn)/(2*yn);ce.set(.142*ie,0,1),ce.addScaledVector(_e,-ce.dot(_e)).normalize(),Ye.copy(_e).multiplyScalar(Fn).addScaledVector(ce,Math.sqrt(Math.max(1e-4,In*In-Fn*Fn))),se(Y+"UpLeg",Y+"Leg",Ye.x,Ye.y,Ye.z),ye.sub(le).sub(Ye),se(Y+"Leg",Y+"Foot",ye.x,ye.y,ye.z),se(Y+"Foot",Y+"ToeBase",ie*.057,-.364-_t*.42,1)}function Re(Y){return Y*Y*(3-2*Y)}let $e=new Jt,F=new V,j=new V;function se(Y,ie,we,Ne,ge,Ue=1){const Ve=H[Y],Se=H[ie];if(!Ve||!Se)return;Ve.quaternion.copy(Ve.userData.rest),Ve.updateWorldMatrix(!0,!1),F.copy(Se.position).normalize().applyQuaternion(Ve.getWorldQuaternion($e)),j.set(we,Ne,ge).normalize().applyQuaternion(I.quaternion);const rt=new Jt().setFromUnitVectors(F,j),mt=Ve.parent.getWorldQuaternion($e);rt.premultiply(mt.clone().invert()).multiply(mt),Ve.quaternion.premultiply(new Jt().slerp(rt,Ue))}function oe(Y,ie){if(!ie){I.visible=!1,ve(Y,null);return}I.position.set(ie.x,ie.y||0,ie.z);const we=ie.only==="glass"?4.42-r.position.x:r.position.x;I.rotation.set(0,ie.face??Math.atan2(we-ie.x,r.position.z-ie.z)+(ie.yaw||0),ie.invert?Math.PI:0,"YXZ"),ie.invert&&(I.position.y+=3.117),I.scale.setScalar(ie.size||1),I.visible=!0;const Ne=ie.rush||0,ge=!!ie.walking,Ue=ie.distance||0,Ve=Ue*2*Math.PI/.946,Se=ge?Math.cos(Ve):0,rt=ge?.072+.02*Math.cos(2*Ve):ie.only?.006:.022;I.position.y-=(ie.invert?-1:1)*rt,I.updateMatrixWorld(!0),Ee.copy(I.matrixWorld).invert();const mt=.71*Math.sin(Y*2.3)+.29*Math.sin(Y*3.42),Bt=Math.pow(Math.max(0,Math.sin(Y*2.32+.84)),21)*Math.sin(Y*37),_t=Math.sin(Y*36)*Ne+Bt*.63,yn=ge?.246:.082;se("Spine","Spine1",.052*mt-.145*Se,1,.107+.183*Ne+yn),se("Spine1","Spine2",-.033*mt+.136*Se,1,.031+.214*Ne+.41*yn),se("Spine2","Neck",-.038*Se,1,.111+.154*Ne,.39),se("Neck","Head",.081+.06*_t,1,.11+.23*Ne+yn),se("Head","HeadTop_End",.145*mt+.046+_t*.151+(ie.tilt||0),1,.265-.51*Ne+.167*Bt);const In=H.Neck,fi=(ie.headTurn||0)+.081*mt+.21*_t,Fn=In.parent.getWorldQuaternion($e),Un=new Jt().setFromAxisAngle(Ze(0,1,0),fi);In.quaternion.premultiply(Un.premultiply(Fn.clone().invert()).multiply(Fn));for(let[pn,mn]of[["Left",1],["Right",-1]]){const on=mn===1?Math.pow(Ne,.73):Math.pow(Ne,1.58)*.791,It=ge?-.69*mn*Se:.067*Math.sin(Y*2.63+mn);se(pn+"Arm",pn+"ForeArm",mn*(.213+.53*on),-1+.942*on+.121*mt*mn,-.193+1.22*on+It),se(pn+"ForeArm",pn+"Hand",mn*(.038-.27*on),-.895+on*1.265,.292+.628*on+.074*mt+It*.81),se(pn+"Hand",pn+"HandMiddle1",mn*(.188-.24*on),-.945+1.14*on,.153+on*.965,.76),ke(pn,mn,Ue,ge,Ne,rt);for(let On of["Index","Middle","Ring","Pinky"])for(let Vi=1;Vi<4;Vi++){const Qn=H[pn+"Hand"+On+Vi];Qn&&(Qn.quaternion.copy(Qn.userData.rest),Qn.rotateZ(mn*(.157+.188*Ne+.064*Math.sin(Y*5.42+Vi*2.79)+.065*Bt)))}}ve(Y,ie),re.position.copy(I.position).add(Ze(.457,1.652,.729).multiplyScalar(ie.size||1).applyQuaternion(I.quaternion)),re.intensity=(ie.light??1)*(.206+.467*Ne),J.position.copy(I.position).add(Ze(-.524,1.986,-.613).multiplyScalar(ie.size||1).applyQuaternion(I.quaternion)),J.intensity=(ie.light??1)*(.834+.73*Ne)}const D=new At,Oe=$n(334),Ae=new Float32Array(3900*3);for(let Y=0;Y<Ae.length;Y+=3)Ae[Y]=Oe()*12.71-2.15,Ae[Y+1]=Oe()*3.349,Ae[Y+2]=Oe()*38-32;D.setAttribute("position",new Vt(Ae,3));const je=new Eu(D,new bn({uniforms:{time:vt(0),sunset:vt(1),beam:U.lampDir,torch:U.lamp,sunVP:vt(a.sunVP),sm:vt(_.depthTexture)},transparent:!0,blending:ga,depthWrite:!1,vertexShader:`uniform float time,sunset,torch;uniform vec3 beam;uniform mat4 sunVP;uniform sampler2D sm;varying float a;
  void main(){
    vec3 p=position+vec3(.14*sin(position.z+time*.35),.104*cos(time*.67+position.x*2.),.11*cos(time*.35+position.y));
    vec3 q=(sunVP*vec4(p,1.)).xyz*.5+.5;float sun=step(q.z,texture2D(sm,q.xy*vec2(1.,.5)).r);
    vec4 cp=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*cp;gl_PointSize=clamp(3.1/-cp.z,1.,3.5);
    a=((.009+.053*sun)+sun*sunset*.68+.29*torch*smoothstep(.938,.998,dot(beam,normalize(p-cameraPosition))))*(1.-smoothstep(1.,12.,-cp.z))*smoothstep(.32,.958,-cp.z);
  }`,fragmentShader:"varying float a;void main(){gl_FragColor=vec4(1.,.83,.57,a*(1.-smoothstep(.11,.51,length(gl_PointCoord-.5))));}"}));i.add(je);const xe=new Kt,at=Ze(),ze=Ze(),He=d.root.getObjectByName("ground");function L(Y,ie,we,Ne,ge){xe.projectionMatrix.copy(r.projectionMatrix),xe.position.copy(r.position).addScaledVector(we,2*(Ne-r.position.dot(we))),r.getWorldDirection(ze).reflect(we),at.set(0,1,0).applyQuaternion(r.quaternion).reflect(we),xe.up.copy(at),xe.lookAt(ze.add(xe.position)),xe.updateMatrixWorld();const Ue=Y===1?"lake":"mirror";U[Y===1?"refVP":"mirrorVP"].value.multiplyMatrices(xe.projectionMatrix,xe.matrixWorldInverse),ge&&(t.shadowMap.needsUpdate=!0);const Ve=U[Ue].value;U[Ue].value=null,U.passId.value=Y,I.visible=ge,He.visible=Y!==1,t.setRenderTarget(ie),t.render(i,xe),U[Ue].value=Ve,He.visible=!0,U.passId.value=0}const T=new bn({uniforms:{halos:vt(x.maps),frame:vt(M.texture),zbuf:vt(M.depthTexture),shadowMapA:vt(_.depthTexture),eastVP:vt(a.eastVP),sunVP:vt(a.sunVP),sun:vt(a.sun),eye:vt(r.position),torch:vt(0),beam:vt(U.lampDir.value),unproject:vt(new Qe),pixel:vt(new De),t:vt(0),sunset:vt(1),scare:vt(0),effect:vt(0),shockPhase:vt(0),flash:vt(0),fade:vt(1),dim:vt(1),detail:vt(1),contrast:vt(1.07)},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 tex; void main(){tex=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:ov}),Q=new Yt(new Mn(2,2),T),Me=new hc;Q.frustumCulled=!1,Me.add(Q);const pe=new Ia,Te=T.uniforms;let Pe=1,fe=1;function de(Y=Pe){Pe=Y;const ie=s.clientWidth||innerWidth,we=s.clientHeight||innerHeight,Ne=Math.min(Y===2?Math.max(devicePixelRatio,1.19):devicePixelRatio,Math.sqrt([638e3,21e5,61e5][Y]/(ie*we)))*fe,ge=Math.max(32,Math.round(ie*Ne)),Ue=Math.max(32,Math.round(we*Ne));r.aspect=ie/we,r.fov=r.aspect<1?78:67,r.updateProjectionMatrix();const Ve=Y===2&&ge*Ue<45e5?v:0;Ve!==M.samples&&(M.dispose(),M.samples=Ve),t.setSize(ge,Ue,!1),M.setSize(ge,Ue),x.resize(ge,Ue);const Se=[.26,.58,.872][Y];g.setSize(Math.ceil(ge*Se),Math.ceil(Ue*Se)),p.setSize(Math.ceil(ge*Se),Math.ceil(Ue*Se)),Te.pixel.value.set(1/ge,1/Ue),Te.detail.value=Y,U.detail.value=Y}window.addEventListener("resize",()=>de()),de();const Ce=Ze(0,1,0),z=Ze(1,0,0),me=Ze(0,0,1),ue=["treatment","beds","radiology"].map(Y=>d.root.getObjectByName(Y));function Le(Y){let{x:ie,z:we,y:Ne=1.56,yaw:ge,pitch:Ue,roll:Ve=0,sunset:Se=0,power:rt=1,lamp:mt=1,t:Bt,ghost:_t,glow:yn=1,dim:In=1,scare:fi=0,effect:Fn=0,shockPhase:Un=0,flash:pn=0,fade:mn=1}=Y;r.position.set(ie,Ne,we),r.rotation.set(Ue,ge,Ve,"YXZ"),r.updateMatrixWorld();for(let It=0;It<3;It++){const On=d.moving["door"+It];ue[It].visible=On.position.z<On.userData.origin.z-.001||ie>2.06&&Math.abs(we-rn[It])<4.34}O.setFromEuler(new li(Y.lampPitch??Ue,Y.lampYaw??ge,Ve,"YXZ")),U.lampDir.value.set(0,0,-1).applyQuaternion(O),U.lampPos.value.copy(r.position).add(Ze(.153,-.177,-.063).applyQuaternion(O));for(const[It,On]of Object.entries({sunset:Se,power:rt,glow:yn,lamp:mt,trail:Y.trail??-66,worldTime:Bt,shade:Y.shade??1}))U[It].value=On;for(let It=0;It<3;It++)U.redLamps.value[It].y=Y.off?.[It]?-20:1.538;je.material.uniforms.time.value=Bt,je.material.uniforms.sunset.value=Se,U.surge.value=Y.storm||0,ne(Y),he(Y),oe(Bt,_t),U.knock.value=Y.pane||0,$.position.copy(U.lampPos.value),$.target.position.copy($.position).add(U.lampDir.value),$.intensity=_t?mt*(_t.only==="wire"?.12:1.548)*Math.min(1,.216+.17*r.position.distanceTo(I.position)**2):0,U.waterGhost.value.set(_t?.x||0,_t?.only==="water"?1:-999,_t?.z||0),U.spotShadow.value=0,mt>.12&&Pe>0&&(k.position.copy(U.lampPos.value),k.quaternion.copy(O),k.updateMatrixWorld(),U.spotVP.value.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),je.visible=!1,I.visible=!!_t&&!_t.only,i.overrideMaterial=C,t.setRenderTarget(q),t.render(i,k),i.overrideMaterial=null,je.visible=!0,U.spotShadow.value=1);const on=ie>4.64&&we>-9.737&&we<-2.2&&Math.cos(ge)>-.12;U.mirrorOn.value=on?2:ie<2.17&&we>.11&&U.lampDir.value.x>-.35?1:0,_t?.only==="wire"?(K.projectionMatrix.copy(r.projectionMatrix),K.position.copy(r.position),K.quaternion.copy(r.quaternion),K.updateMatrixWorld(),U.mirrorVP.value.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),I.visible=!0,U.mirrorOn.value=0,t.setClearAlpha(0),t.shadowMap.needsUpdate=!0,t.setRenderTarget(p),t.render(i,K),t.setClearAlpha(1)):on?L(3,p,me,-9.738,!!_t&&(!_t.only||_t.only==="basin")):U.mirrorOn.value&&L(2,p,z,2.21,!!_t&&_t.only!=="water"),L(1,g,Ce,0,!!_t&&(!_t.only||_t.only==="water")),I.visible=!!_t&&!_t.only,I.visible&&J.shadow.map===null&&(t.shadowMap.needsUpdate=!0),t.setRenderTarget(M),t.render(i,r),x.render(),Te.torch.value=mt,Te.unproject.value.multiplyMatrices(r.matrixWorld,r.projectionMatrixInverse);for(let[It,On]of Object.entries({t:Bt,sunset:Se,scare:fi,effect:Fn,shockPhase:Un,flash:pn,fade:mn,dim:In}))Te[It].value=On;t.setRenderTarget(null),t.render(Me,pe)}return{renderer:t,eye:r,world:d,draw:Le,resize:de,ghost:I,bones:H,scene:i,postU:Te,u:U,canvas:s,adapt(Y){fe=lv(Y,.58,1),de()}}}const uv=[0,.61],fv=[.655,.61],dv=[1.31,.61],pv=[1.965,.63],mv=[2.64,.61],gv=[3.295,.61],bv=[3.95,.61],xv=[4.605,.63],vv=[5.28,.61],_v=[5.935,.61],Mv=[6.59,.61],yv=[7.245,.63],Sv=[7.92,.61],Ev=[8.575,.61],Tv=[9.23,.61],wv=[9.885,.63],Av=[10.56,.61],Rv=[11.215,.61],Pv=[11.87,.61],Cv=[12.525,.63],Lv=[13.2,1.7],Dv=[14.945,1.7],Nv=[16.69,1.7],Iv=[18.435,2.02],Fv=[20.5,2.02],Uv=[22.565,2.02],Ov=[24.63,2.02],kv=[26.695,2.705],zv=[29.445,2.705],Bv=[32.195,2.705],Gv=[34.945,2.705],Hv=[37.695,.62],Vv=[38.36,.62],Wv=[39.025,2.56025],qv=[41.63025,3.1578125],Xv=[44.8330625,2.0528125],jv=[46.930875,1.40571875],Kv=[48.38159375,1.47],Jv=[49.89659375,1.47],Yv=[51.41159375,1.47],Zv=[52.92659375,.68975],$v=[53.66134375,.63003125],Qv=[54.93865625,1.29],e_=[56.27365625,1.29],t_=[57.60865625,1.29],n_=[58.94365625,.606],i_=[59.59465625,.744],s_=[60.38365625,.645],r_=[61.07365625,.75],a_=[61.86865625,.63796875],o_=[62.551625,.753],c_=[63.349625,.658],l_=[64.052625,.72496875],h_=[64.82259375,.706],u_=[65.57359375,.69896875],f_=[66.3175625,.67996875],d_=[67.04253125,.665],p_=[67.75253125,.60596875],m_=[68.4035,.686],g_=[69.1345,.65496875],b_=[69.83446875,.72],x_={step0:uv,wet0:fv,other0:dv,hit0:pv,step1:mv,wet1:gv,other1:bv,hit1:xv,step2:vv,wet2:_v,other2:Mv,hit2:yv,step3:Sv,wet3:Ev,other3:Tv,hit3:wv,step4:Av,wet4:Rv,other4:Pv,hit4:Cv,knock0:Lv,knock1:Dv,knock2:Nv,door0:Iv,door1:Fv,shut0:Uv,shut1:Ov,ring0:kv,ring1:zv,ring2:Bv,ring3:Gv,lift:Hv,cradle:Vv,welcome:Wv,last:qv,answer:Xv,leave:jv,call0:Kv,call1:Jv,call2:Yv,cloth:Zv,gown:$v,switch:[54.336375,.55728125],tray0:Qv,tray1:e_,tray2:t_,breath0:n_,exhale0:i_,breath1:s_,exhale1:r_,breath2:a_,exhale2:o_,breath3:c_,exhale3:l_,breath4:h_,exhale4:u_,breath5:f_,exhale5:d_,breath6:p_,exhale6:m_,breath7:g_,exhale7:b_},Hn=$n(459073);class v_{async load(){const e=await fetch("./ward.flac?v=12");if(!e.ok)throw Error("音響ファイルが見つかりません");const t=new OfflineAudioContext(1,1024,32e3);this.bank=await t.decodeAudioData(await e.arrayBuffer()),this.last={},this.placed=new Set}start(e){if(this.ctx){this.volume(e),this.ctx.resume();return}const t=this.ctx=new AudioContext;t.resume(),this.out=t.createGain();const n=t.createDynamicsCompressor();n.threshold.value=-9.6,n.knee.value=9,n.ratio.value=8,n.attack.value=.003,n.release.value=.195;const i=this.master=t.createWaveShaper();i.curve=Float32Array.from({length:4097},(f,d)=>{const m=d/2048-1,M=Math.abs(m);return M<.57?m:Math.sign(m)*(.57+.316*Math.tanh((M-.57)*3.165))}),this.out.connect(n).connect(i).connect(t.destination),this.volume(e);const r=(f,d)=>{const m=t.createBuffer(2,Math.floor(t.sampleRate*f),t.sampleRate);for(let p=0;p<2;p++){let x=m.getChannelData(p),v=0,_=0;for(let S=0;S<x.length;S++){const E=S/t.sampleRate,b=Hn()*2-1;v+=.063*(b-v),_+=.37*(b-_),x[S]=Math.min(1,Math.max(0,E-.009)*55)*(.58*v*Math.exp(-6.92*E/f)+_*.23*Math.exp(-9.1*E/f)+.147*b*Math.exp(-13.3*E/f))}for(let S=0;S<d.length;S++)x[Math.floor((d[S]+p*.003*(S%2?1:-1))*t.sampleRate)]+=(S%2?-1:1)*4.4/(1+S*.42)}const M=t.createConvolver(),g=t.createGain();return M.buffer=m,M.connect(g).connect(this.out),[M,g]},[a,o]=r(3.82,[.016,.023,.048,.069,.101,.149,.213,.247,.366]),[c,l]=r(1.48,[.009,.018,.027,.039,.045,.063,.117]);this.reverb=t.createGain(),this.reverb.connect(a),this.reverb.connect(c),this.send=o,this.roomSend=l,o.gain.value=.5,l.gain.value=.144;const u=this.static=t.createBuffer(1,t.sampleRate*4,t.sampleRate),h=u.getChannelData(0);for(let f=0;f<u.length;f++)h[f]=2*Hn()-1;this.air=t.createGain(),this.air.gain.value=.069,this.air.connect(this.out);for(let f=0;f<4;f++){const d=t.createBufferSource();d.buffer=u,d.loop=!0,d.playbackRate.value=.183+Hn()*.86;const m=t.createBiquadFilter();m.type="bandpass",m.frequency.value=[130,381,890,2882][f],m.Q.value=1.73;const M=t.createGain();M.gain.value=[1.3,.62,.11,.057][f],d.connect(m).connect(M).connect(this.air),d.start(0,f*.97)}this.rain=t.createGain(),this.rain.gain.value=.012,this.rain.connect(this.out);for(let f=0;f<3;f++){const d=t.createBufferSource(),m=t.createBiquadFilter(),M=t.createStereoPanner();d.buffer=u,d.loop=!0,d.playbackRate.value=.81+f*.077,m.type="bandpass",m.frequency.value=[970,2890,5232][f],m.Q.value=.68,M.pan.value=[-.46,.33,-.69][f],d.connect(m).connect(M).connect(this.rain),d.start(0,f*1.24)}this.hum=t.createGain(),this.hum.gain.value=.003,this.hum.connect(this.out);for(let f of[45.96,46.36,69.32,91.98,92.38,140.05,184.52,246.88]){const d=t.createOscillator();d.frequency.value=f,d.connect(this.hum),d.start()}this.sources=[]}setPaused(e){this.ctx&&(e?this.ctx.suspend():this.ctx.resume())}volume(e){this.ctx&&this.out.gain.setTargetAtTime(.84*e,this.ctx.currentTime,.045)}tick(e,t,n,i){if(!this.ctx)return;const r=this.ctx.currentTime;this.hum.gain.setTargetAtTime(.003+.0036*t,r,.55),this.air.gain.setTargetAtTime(n<2?.058:.022,r,.6),this.send.gain.setTargetAtTime(n<2?.6:.145,r,.15),this.roomSend.gain.setTargetAtTime(n<2?.105:.476,r,.15),this.rain.gain.setTargetAtTime(n<2?.012-.003*n:.004,r,.56),this.ear=i;for(const a of this.placed)this.spatial(a)}spatial(e){if(!this.ear)return;const{x:t,z:n,yaw:i}=this.ear,r=e.x-t,a=e.z-n,o=Math.hypot(r,a),c=this.ctx.currentTime,l=Math.max(0,(Math.sin(i)*r+Math.cos(i)*a)/Math.max(.05,o)),u=e.x>2.42!=t>2.42,h=u?this.ear.rooms?.[this.ear.room]?.896:.464:1,f=(m,M)=>{e.live?m.setTargetAtTime(M,c,.056):m.setValueAtTime(M,c)};f(e.pan.pan,.86*(r*Math.cos(i)-a*Math.sin(i))/Math.max(1,o)),f(e.lp.frequency,(16400-6550*l)*h/(1+.124*o));const d=Math.min(1.09,(e.bell?2.48:2.8)/(o*.57+1));f(e.direct.gain,d*h),f(e.wet.gain,e.send*Math.min(1,Math.sqrt(d*h))*(u?.89:1)),e.echo&&(f(e.echo.delayTime,.019+Math.min(.066,o/342)),f(e.wall.gain,.165*d*h)),e.live=!0}foley(e,t,n,i){if(!this.bank)return!1;const r=this.ctx,a=r.currentTime;let o=e,c=1,l=.974+Hn()*.046,u=.5,h=0;const f=(E,b)=>{let y=Math.floor(Hn()*(b-1));return this.last[E]===void 0?y=Math.floor(Hn()*b):y>=this.last[E]&&y++,this.last[E]=y,E+y};switch(e){case"step":case"other":case"wet":case"run":o=f(e==="run"?"step":e,5),l*=e==="run"?1.043:e==="other"?.787:.936,c=e==="run"?.87:e==="other"?.77:.741,u=e==="other"?1.61:.71;break;case"ring":o=f("ring",4),l=.998+Hn()*.004,c=1.94,u=.919;break;case"lift":case"cradle":c=e==="lift"?.57:.796,l=.937,u=.708;break;case"welcome":case"last":c=.438,l=1,u=.74;break;case"answer":case"leave":c=.573,l=1,u=.395;break;case"glassTap":o="knock0",l=1,c=.978,u=1.362;break;case"knock":o=f("knock",3),c=1.04,u=1.43;break;case"door":case"shut":o=f(e,2),c=e==="door"?.879:1.14,l=1,u=e==="door"?.861:1.331;break;case"slam":o=f("hit",5),c=1.04,u=1.62;break;case"breath":case"exhale":o=f(e,8),c=e==="breath"?.362:.467,u=.138,l*=.899+n*.217;break;case"click":o="switch",c=.49;break;case"cloth":case"gown":c=.57;break;case"call":o="call0",c=.46,u=1.25;break;case"call0":case"call1":case"call2":c=.47,u=1.54;break;case"tray":o=f("tray",3),c=.91,u=1.29;break;default:return!1}const[d,m]=x_[o],M=r.createBufferSource(),g=r.createGain(),p=r.createStereoPanner();M.buffer=this.bank,M.playbackRate.value=l,g.gain.value=c*n,p.pan.value=Math.min(1,Math.max(-1,t));const x=r.createGain(),v=r.createGain(),_=r.createBiquadFilter();x.gain.value=u,_.type="lowpass",_.frequency.value=13900,_.Q.value=-3,M.connect(g).connect(_).connect(p).connect(v).connect(this.out),p.connect(x).connect(this.reverb);let S;if(i){if(S={x:i[0],z:i[1],pan:p,direct:v,lp:_,wet:x,send:u,bell:e==="ring"},S.bell){S.echo=r.createDelay(.16),S.wall=r.createGain();const E=r.createStereoPanner(),b=r.createBiquadFilter();b.type="lowpass",b.frequency.value=4450,E.pan.value=-.52,_.connect(S.echo).connect(b).connect(S.wall).connect(E).connect(this.out)}this.placed.add(S),this.spatial(S)}return M.start(a+h,d,m),this.sources.push(M),M.onended=()=>{this.placed.delete(S),this.sources=this.sources.filter(E=>E!==M)},!0}emit(e,t,n,i,r,a=0,o=0,c=.008,l="sine",u=1){if(!this.ctx)return;const h=this.ctx,f=h.currentTime+a,d=e?h.createBufferSource():h.createOscillator(),m=h.createGain(),M=h.createStereoPanner();let g;if(e){d.buffer=this.static,d.loop=!0;const p=h.createBiquadFilter();p.type="bandpass",p.Q.value=u,d.connect(p).connect(m),g=p.frequency}else d.type=l,d.connect(m),g=d.frequency;g.setValueAtTime(t,f),g.exponentialRampToValueAtTime(n,f+i),m.gain.setValueAtTime(1e-5,f),m.gain.linearRampToValueAtTime(r,f+c),m.gain.exponentialRampToValueAtTime(1e-5,f+i+c),M.pan.value=Math.max(-1,Math.min(o,1)),m.connect(M),M.connect(this.out),M.connect(this.reverb),e?d.start(f,Hn()*3):d.start(f),d.stop(f+i+c+.03),this.sources.push(d),d.onended=()=>{this.sources=this.sources.filter(p=>p!==d)}}stop(){for(let e of this.sources||[])try{e.stop()}catch{}this.ear=null,this.placed?.clear()}tone(...e){this.emit(!1,...e)}hiss(...e){this.emit(!0,...e)}play(e,t=0,n=1,i){if(!this.ctx||this.foley(e,t,n,i))return;const r=(o,c,l,u,h=0,f=t,d,m)=>this.hiss(o,c,l,u*n,h,f,d,"",m),a=(o,c,l,u,h=0,f=t,d,m)=>this.tone(o,c,l,u*n,h,f,d,m);switch(e){case"chair":for(let o=0;o<16;o++)r(431,217,.164,.341,.068*o,t-o*.054),o%4===0&&a(991,1503,.276,.024,.062*o,t,.03,"triangle");break;case"shock":a(131,24,2.17,.613),r(899,92,1.903,.97);for(let o=0;o<8;o++)a(212+o*41,97+o*11,1.9,.06,.01*o,t,.008,"sawtooth");r(3919,1466,1.229,.195,.036);break;case"scream":this.play("shock",t,n);for(let o=0;o<7;o++)a(463+o*38,981+9*o,.993,.062,.056,t,.11,"triangle");r(2688,918,1.7,.729,.028,t,.124,3.06),r(700,1461,2,.715,.034,t,.13,4);break;case"light":a(75,36,1.538,.316),r(434,163,1.236,.369);for(let o=0;o<5;o++)r(3187,406,.066,.176,.073*o);break;case"thunder":for(let o=0;o<13;o++)r(81+Hn()*122,42,2.8+Hn(),.51-o*.027,o*.193,t+.031*o,.16),r(420+Hn()*211,123,1.42,.076,o*.274,t,.18);break;case"drop":a(816,1590,.18,.071),a(921,1198,.48,.032,.015);break;case"whisper":r(843,2255,1.47,.229,0,t,.31),r(3588,1062,.876,.145,.25,t,.08);break;case"bow":for(let o=0;o<7;o++)a(130+o*1.8,288-o*13,4.4,.034,o*.02,t,.73,"triangle");break;case"beat":a(69,34,.362,.22),a(56,37,.426,.169,.173);break;case"done":a(739,739,1.279,.067),a(493,493,1.668,.061,.248);break;case"piano":for(let o=0;o<4;o++)for(let c of[1,2,3.001]){let l=[246.93,369.99,349.23,164.82][o]*c;a(l,l-.97,3.818,.093/c,.56*o)}break}}voice(e,t=0){this.play(e,t,1,["welcome","last"].includes(e)?[1.924,2.695]:null)}}const hn=s=>document.querySelector(s),_i=(s,e)=>"<small>"+s+'</small><h2 id="h">'+e+"</h2>",un=(s,e,t="")=>'<button type="button" data-do="'+s+'" class="'+t+'">'+e+"</button>",Ni=(...s)=>'<div class="line">'+s.join("")+"</div>",Js=(s="閉じる")=>un("close",s,"affirm"),__='<button class="x" aria-label="閉じる" data-do="close">×</button>';class M_{constructor(e){this.host=e,this.panel=hn("#panel"),this.panel.addEventListener("click",t=>{const n=t.target.closest("button");n&&!n.disabled&&this.press(n.dataset.do)}),this.panel.addEventListener("input",t=>{const n=t.target;n.name&&(e.opts[n.name]=n.type==="checkbox"?n.checked:+n.value,e.configure(n.name))}),this.timers=[]}clean(){this.timers.forEach(clearTimeout),this.timers.length=0}later(e,t){this.timers.push(setTimeout(t,e))}set(e,t="",n=!0){this.panel.className=t,this.panel.innerHTML=(n?__:"")+e,this.panel.focus({preventScroll:!0}),hn("#shade").scrollTop=0}show(e,t){this.clean(),this.busy=!1,this.id=e,this.back=t;const n=this.host.game;if(e==="pause"||e==="settings"){const{vol:i,sens:r,q:a,motion:o,flicker:c}=this.host.opts,l=(f,d)=>'<label class="opt">'+f+d+"</label>",u=(f,d,m,M)=>'<input type="range" name="'+f+'" min="'+m+'" max="'+M+'" value="'+d+'">',h=(f,d)=>'<input type="checkbox" name="'+f+'" '+(d?"checked":"")+">";this.set(_i("夕凪病院　／　東病棟　４階",e==="pause"?"一時停止":"操作・設定")+'<p class="info">'+(this.host.touch?"左でスライドして歩く。大きく倒すと走ります。右をなぞって視点を動かし、丸いボタンで調べます。":"WASD で移動、Shift で走る。マウスまたは矢印キーで視点を動かす。E またはクリックで調べる。<br>F  懐中電灯　 M  院内図　 Esc  一時停止")+"</p>"+l("音量",u("vol",i,0,100))+l("視点の感度",u("sens",r,24,175))+l("画質",'<select name="q">'+["軽量","標準","高精細"].map((f,d)=>'<option value="'+d+'" '+(d===a?"selected":"")+">"+f+"</option>").join("")+"</select>")+l("光の点滅",h("flicker",c))+l("カメラの揺れ",h("motion",o))+(e==="pause"?Ni(un("quit","最初に戻る"),Js("再開する")):Ni(Js("決定")))+'<div class="credits">XenithONE　/　Three.js　/　Ghost · Tripo Studio MCP<br>Voice · HTS Voice Mei (MMDAgent)　<a href="./LICENSES.txt" target="_blank" rel="noopener">ライセンス</a>　　 v1.2</div>')}else if(e==="quit")this.set(_i("夜間受付","面会を中断しますか")+"<p>今回の探索の進行状況は失われます。</p>"+Ni(un("title","タイトルへ"),Js("続ける")));else if(e==="map"){let i=Math.max(3,Math.min(96,(32+n.z)/38*100)),r=[2,1,0,-1].map(a=>{const o=a>=0?n.room===a:n.z>1.5,c=a<0?n.count===3:!n.off[a],l=a>=0?n.papers[a]?un("note"+a,"記録を読む"):"記録　未読":n.ticket?"持出中":"未受付";return'<div class="r '+(o?"active":"")+'"><span><i class="'+(c?"on":"")+'"></i>'+(a<0?"夜間受付":Er[a])+"</span><span>"+l+"</span></div>"}).join("");this.set(_i("市立夕凪病院　／　東病棟","四階案内図")+'<div class="plot"><div class="corr">窓 側 廊 下'+(n.room<0?'<i id="me" style="top:'+i+"%;transform:rotate("+-n.yaw+'rad)"></i>':"")+"</div>"+r+'</div><p class="info">赤は呼出中。'+(n.room<0?"緑の矢印が現在地と向き。":"現在地　"+Er[n.room])+"<br>各室に残された記録は一枚ずつ。三枚そろえて受付に持ち帰れば、面会者を追加できます。</p><p>"+n.objective()+"。</p>"+Ni(Js("院内図を閉じる")),"sheet")}else if(e.startsWith("note")){const i=_c[+e.slice(-1)];this.set(_i("市立夕凪病院　医事課　　№ 04-0"+(+e.slice(-1)+1),i[0])+'<div class="stamp">'+i[1]+"</div><p>"+i[2]+'</p><p class="pen">'+i[3]+"</p>"+Ni(Js(t==="map"?"院内図に戻る":"記録をしまう")),"sheet")}else if(e==="pulse")this.set(_i("処置室　　親機 01","呼出停止　／　点灯試験")+'<p>ランプが光った順に、四回押してください。</p><div class="pads" id="tones">'+["Ⅰ","Ⅱ","Ⅲ"].map((i,r)=>un("k"+r,i)).join("")+'</div><div id="readout">· · · ·</div><p role="status" id="notice"></p>'+Ni(un("play","もう一度見る"),un("help","ヒント"))),this.pattern=[2,0,1,0],this.playPattern();else if(e==="code")this.code="",this.set(_i("四〇二号室　　親機 02","呼出停止　／　暗証照合")+'<p>入院月日を四桁で入力してください。</p><div id="readout">_ _ _ _</div><div class="pads">'+"123456789C0⌫".split("").map(i=>un("k"+i,i)).join("")+'</div><p role="status" id="notice">'+(n.papers[1]?_c[1][1]+"　／　月と日を二桁ずつ":"記録は入口のワゴンにある。")+"</p>","code");else if(e==="film")this.tiles=[2,4,0,5,1,3],this.choice=-1,this.help=!1,this.set(_i("放射線科　　撮影 № 03","胸部写真を復元する")+'<p>二枚選ぶと入れ替わる。肩が上、横隔膜が下。</p><div id="tiles">'+this.tiles.map((i,r)=>un("k"+r,"")).join("")+'</div><p id="notice" role="status"></p>'+Ni(un("help","裏番号を見る")),"film"),this.paint();else if(e==="choice"){const i=n.papers.filter(Boolean).length;this.set(_i("四〇二号室　　　帰院確認","面会票　／　返却")+'<div class="stamp">面会者　　二 名</div><p>「お連れの方は、もうお帰りですか」</p>'+un("alone","一人で来ました","full")+(i===3?un("both","三枚の記録を渡し、二人で帰る","full affirm"):un("back","記録を探しに戻る　"+i+" / 3","full affirm")),"sheet",!1)}else if(e==="end"){let i=n.end==="release";this.host.logEnding(n.end),this.set(_i(i?"結末　弐　　／　退院":"結末　壱　　／　入院",i?"面会者、二名":"四〇二号室")+"<p>"+(i?"病院の門を出るまで、手に重みがあった。<br>朝日に透かすと、赤い識別帯は空っぽだった。<br><br>帰り道の足音は、私の分だけ。":"翌朝、ベッドの上で目を覚ました。<br>右手には赤い識別帯。廊下を歩く音がする。<br><br>私は、片手を上げた。")+"</p><small>記録　"+n.papers.filter(Boolean).length+" / 3　　"+(i?"退院手続　完了":"面会者欄　空白")+"</small>"+Ni(un("title","タイトルへ"),un("again","もう一度","affirm")),"ending",!1)}}playPattern(){this.clean(),this.answer=[],this.busy=!0;const e=[...hn("#tones").children];hn("#readout").textContent="· · · ·",hn("#notice").textContent="点灯中…",e.forEach(t=>{t.disabled=!0,t.classList.remove("lit")}),this.pattern.forEach((t,n)=>{this.later(340+n*610,()=>{e[t].classList.add("lit"),this.tone(t)}),this.later(765+n*610,()=>e[t].classList.remove("lit"))}),this.later(2720,()=>{this.busy=!1,e.forEach(t=>t.disabled=!1),hn("#notice").textContent="光った順に押す。"})}tone(e){const t=[330,440,659][e];this.host.sound.tone(t,t,.33,.13,0,(e-1)*.4)}paint(){let e=0;this.tiles.forEach((t,n)=>{let i=hn("#tiles").children[n];i.style.backgroundPosition=t%2*33.3333+"% "+Math.floor(t/2)*50+"%",i.setAttribute("aria-label","位置 "+(n+1)+"　裏番号 "+(t+1)),i.classList.toggle("chosen",this.choice===n),i.innerHTML=this.help?"<i>"+(t+1)+"</i>":"",t===n&&e++}),hn("#notice").textContent=this.help?"左上から横に 1、2、次の段が 3、4、下が 5、6。":"合っている断片　"+e+" / 6",e===6&&(this.busy=!0,hn("#notice").textContent="復元完了",this.later(510,()=>this.host.solve("film")))}press(e){const t=this.host,n=t.game,i=this.id;if(!(this.busy&&["pulse","film"].includes(i)&&e.startsWith("k"))){if(e==="close"){if(i==="choice"||i==="end")return;i==="quit"?t.open("pause"):this.back==="map"&&i.startsWith("note")?t.open("map"):t.close()}else if(e==="title")t.title();else if(e==="again")t.begin();else if(e==="quit"||e.startsWith("note"))t.open(e);else if(e==="back")n.end="",t.close(),n.msg("三つの部屋に、記録が一枚ずつ残っている。");else if(e==="both"||e==="alone")t.close(),n.ending(e==="both");else if(i==="pulse"){if(e==="play"&&this.playPattern(),e==="help"&&(hn("#notice").textContent="点灯順　Ⅲ　Ⅰ　Ⅱ　Ⅰ"),!e.startsWith("k"))return;let r=+e[1];this.answer.push(r),this.tone(r),hn("#readout").textContent=this.answer.map(a=>["Ⅰ","Ⅱ","Ⅲ"][a]).join(" "),this.answer.length===4&&(this.answer.join("")===this.pattern.join("")?t.solve(i):(this.answer=[],hn("#notice").textContent="応答なし。もう一度、最初から。",n.noise("click")))}else if(i==="code"){const r=e.slice(1);if(r==="C")this.code="";else if(r==="⌫")this.code=this.code.slice(0,-1);else if(/^\d$/.test(r))this.code+=r;else return;n.noise("click"),hn("#readout").textContent=this.code.padEnd(4,"_").split("").join(" "),this.code.length===4&&(this.code==="1104"?t.solve(i):(this.code="",hn("#notice").textContent="照合失敗。"+(n.papers[1]?"入院日　十一月四日　　MM DD":"入口のワゴンで入院記録を探す。"),n.noise("knock",0,.41)))}else if(i==="film"){if(e==="help")this.help=!this.help,hn("#panel .line button").textContent=this.help?"番号を隠す":"裏番号を見る";else{let r=+e.slice(1),a=this.choice;if(n.noise("cloth",0,.3),a===-1)this.choice=r;else{let o=this.tiles;[o[a],o[r]]=[o[r],o[a]],this.choice=-1}}this.paint()}}}}const Lt=s=>document.querySelector(s),ri=Lt("#game"),y_=Lt("#front"),cf=Lt("#hud"),S_=Lt("#shade"),da=(s,e)=>{s.textContent!==e&&(s.textContent=e)},lf=(s,e,t)=>Math.min(t,Math.max(e,s)),kh=matchMedia("(prefers-reduced-motion:reduce)").matches,E_=matchMedia("(pointer:coarse)").matches,dn={vol:48,sens:76,q:2,motion:!kh,flicker:!kh},hf="visitor-settings-1",Eo="visitor-history-1";function zh(s,e){try{localStorage.setItem(s,JSON.stringify(e))}catch{}}function Mc(s){try{return JSON.parse(localStorage.getItem(s))||{}}catch{return{}}}for(const[s,e]of Object.entries(Mc(hf)))typeof dn[s]==typeof e&&(dn[s]=e);const Qi=new Set,Tn=new v_,$i=new V;let Xn,Ct,Tt="loading",yi,uf=0,yc=0,Ms=0,Sc=0,nr=1,Bh=0,ra=0,pa=0,Rn=null,an=null,Ui=!1,Ec="",Tc=0;function ff(){Qi.clear(),Rn=null,an=null;const s=Lt("#pad");s.style.cssText="",s.firstChild.style.transform=""}function aa(s){ff(),Tt=s,document.body.dataset.mode=s,y_.hidden=s!=="title",cf.hidden=s!=="play",S_.hidden=s==="play"||s==="title"||s==="loading"||s==="lab",s!=="play"&&(Ui=!1,document.pointerLockElement&&document.exitPointerLock()),yc=performance.now()}function wc(){if(!(Ut.touch||!ri.requestPointerLock||document.pointerLockElement||Tt!=="play"))try{ri.requestPointerLock()?.catch(()=>{})}catch{}}function ma(){Xn.draw(Ct.frame(dn))}const Ut={sound:Tn,opts:dn,touch:E_,get game(){return Ct},configure(s){zh(hf,dn),s==="vol"&&Tn.volume(dn.vol*.01),s==="q"&&(nr=1,Xn.adapt(1),Xn.resize(dn.q),pa=0,ma())},logEnding(s){zh(Eo,{...Mc(Eo),[s]:!0})},title(){Tn.stop(),Tn.setPaused(!0),yi.clean(),Ct=new Uh(Xn.world,Tn,Ut),Ms=0,Sc=0;let s=Mc(Eo);Lt("#seen").textContent=[s.stay?"壱　入院":"",s.release?"弐　退院":""].filter(Boolean).join("　　 "),aa("title")},begin(){yi.clean(),Tn.stop();try{Tn.start(dn.vol*.01)}catch(s){console.warn("音声の初期化に失敗",s)}Ct=new Uh(Xn.world,Tn,Ut),Ut.message(""),aa("play"),document.activeElement.blur(),wc(),Ct.noise("cloth",.095,.586),Ct.noise("drop",-.4,.71),Ct.armPhone(),Ct.msg("閉院から十五年。今夜だけ、面会を許された。",4.15),Tc=performance.now(),Ec="*",ma(),Rc()},open(s){const e=Tt;aa(s),yi.show(s,e),Tn.setPaused(["pause","quit","settings"].includes(s))},close(){if(yi.clean(),Tt==="settings")return Ut.title();aa("play"),Tn.setPaused(!1),wc(),Tc=performance.now(),ma(),Rc()},solve(s){Ut.close(),s==="film"?Ct.solveFilm():Ct.stop(s==="pulse"?0:1)},message(s){da(Lt("#say"),s)}};function ni(s){if(Tt==="play"){if(s==="pause"){Ut.open("pause");return}Ct.end||(s==="map"&&Ut.open("map"),s==="lamp"&&(Ct.lamp=!Ct.lamp,Ct.noise("click"),Ct.stamp("light")),s==="use"&&Ct.action())}}function Ac(s,e,t){Ct.end||Tt!=="play"||(Ct.yaw-=s*t,Ct.pitch=lf(Ct.pitch-e*t,-1.29,1.26))}function T_(){document.body.classList.toggle("touch",Ut.touch),Lt("#start").onclick=Ut.begin,Lt("#config").onclick=()=>Ut.open("settings"),cf.addEventListener("click",e=>{let t=e.target.closest("button");t&&ni(t.dataset.act)}),addEventListener("keydown",e=>{const t=e.code;if(!(e.ctrlKey||e.metaKey||e.altKey)){if(Tt==="title"&&t==="Enter"&&!e.target.closest("button")){e.preventDefault(),e.repeat||Ut.begin();return}if(!(Tt==="title"||Tt==="loading"||Tt==="lab")){if(Tt!=="play"){if(e.repeat)return;if(t==="Tab"){let n=[...Lt("#panel").querySelectorAll("a,button:not(:disabled),input,select")],i=n.at(0),r=n.at(-1);e.shiftKey&&[i,Lt("#panel")].includes(document.activeElement)?(e.preventDefault(),r?.focus()):!e.shiftKey&&document.activeElement===r&&(e.preventDefault(),i?.focus())}(t==="Escape"||t==="KeyM"&&Tt==="map"||t==="KeyE"&&Tt.startsWith("note"))&&(e.preventDefault(),yi.press("close")),Tt==="code"&&/^[0-9]$/.test(e.key)&&yi.press("k"+e.key),Tt==="code"&&t==="Backspace"&&(e.preventDefault(),yi.press("k⌫")),Tt==="pulse"&&/^[123]$/.test(e.key)&&yi.press("k"+(+e.key-1));return}(t==="Tab"||t.startsWith("Arrow")||t==="Space")&&e.preventDefault(),Qi.add(t),!e.repeat&&((t==="Escape"||t==="KeyP")&&ni("pause"),t==="KeyM"&&ni("map"),t==="KeyF"&&ni("lamp"),(t==="KeyE"||t==="Space"||t==="Enter")&&ni("use"))}}}),addEventListener("keyup",e=>Qi.delete(e.code)),document.addEventListener("pointerlockchange",()=>{const e=Ui;Ui=document.pointerLockElement===ri,e&&!Ui&&Tt==="play"&&ni("pause")}),document.addEventListener("mousemove",e=>{Ui&&Tt==="play"&&Math.abs(e.movementX)<700&&Math.abs(e.movementY)<700&&Ac(e.movementX,e.movementY,29e-6*dn.sens)}),ri.addEventListener("pointerdown",e=>{if(Tt!=="play"||e.button!==0)return;if(e.pointerType==="touch"&&!Ut.touch&&(Ut.touch=!0,document.body.classList.add("touch")),Ui){ni("use");return}ri.setPointerCapture(e.pointerId);let t={id:e.pointerId,x:e.clientX,y:e.clientY,run:0,dx:0,dy:0};if(Ut.touch&&e.clientX<innerWidth*.44&&!an){an=t;const n=Lt("#pad");n.style.left=e.clientX-46+"px",n.style.top=e.clientY-46+"px"}else Rn||(Rn=t)}),ri.addEventListener("pointermove",e=>{if(!(Tt!=="play"||Ui)){if(an?.id===e.pointerId){let t=e.clientX-an.x,n=e.clientY-an.y,i=Math.max(48,Math.hypot(t,n));an.dx=t/i,an.dy=n/i,an.run=Math.hypot(t,n)>59,Lt("#pad i").style.transform="translate("+an.dx*33+"px,"+an.dy*33+"px)"}else if(Rn?.id===e.pointerId){const t=e.clientX-Rn.x,n=e.clientY-Rn.y;Rn.x+=t,Rn.y+=n,Rn.run+=Math.abs(t)+Math.abs(n),Ac(t,n,dn.sens*(Ut.touch?75e-6:41e-6))}}});const s=e=>{e.pointerId===an?.id&&(an=null,Lt("#pad").style.cssText="",Lt("#pad i").style.transform=""),e.pointerId===Rn?.id&&(e.type==="pointerup"&&Rn.run<6&&(ni("use"),wc()),Rn=null)};ri.addEventListener("pointerup",s),ri.addEventListener("pointercancel",s),addEventListener("blur",()=>{Tt==="play"&&ni("pause"),ff()}),document.addEventListener("visibilitychange",()=>{document.hidden?(Tt==="play"&&ni("pause"),Tn.setPaused(!0)):["pause","settings","title","quit"].includes(Tt)||Tn.setPaused(!1)})}const w_=s=>/^(note|cord|film|call|drape)/.test(s);let Ys=[];const A_=["zone","task","label","guide","interact","obj","topbar","tools","dot","markers"].reduce((s,e)=>({...s,[e]:Lt("#"+e)}),{});function Rc(){const s=A_,e=Ct,t=!!e.end||e.t-e.hitAt<.96;for(let l of["obj","topbar","tools","dot","markers"])s[l].hidden=t;const n=e.target(),i=e.room;let r=n?.label||"";r!==Ec&&(s.label.innerHTML=r?(Ut.touch?"":"<kbd>E</kbd>")+r:"",s.interact.classList.toggle("ready",!!r),Ec=r),da(s.zone,(i>=0?Er[i]:e.z>1.7?"夜間受付":"東病棟　４階")+(e.ticket?"　　呼出停止　"+e.count+" / 3":"")),da(s.task,e.objective());let a="";e.ticket&&e.t>12&&e.room<0&&e.count<3&&e.z>1.8&&e.look(0,-4)<.31&&(a="受付の左手に廊下が続いている。"),e.ticket&&!e.lamp&&(a=Ut.touch?"右下のライトで懐中電灯を点灯":"F で懐中電灯を点灯"),(e.t<10||!e.ticket)&&(a=Ut.touch?"左で移動　　右で視点　　タップで調べる":(Ui?"マウスで視点":"ドラッグか矢印キーで視点")+"　　WASD 移動　　Shift 走る　　E 調べる　　F 灯り"),da(s.guide,t?"":a);const o=Lt("[data-act=lamp]");o.getAttribute("aria-pressed")!==String(e.lamp)&&o.setAttribute("aria-pressed",e.lamp);let c=0;if(!t)for(let l of Xn.world.spots){let{id:u,x:h,y:f,z:d}=l;if(!u.startsWith("door")&&w_(u)!==(i!==-1)||!e.label(u)||!e.ticket&&u!=="desk"||e.count===3&&u==="roster"||u.startsWith("note")&&e.papers[+u.slice(-1)]&&n?.id!==u)continue;let m=Math.hypot(e.x-h,e.z-d);if(m>(i>=0?7.92:5.1)||($i.set(h,f,d).project(Xn.eye),$i.z>1||$i.z<0||Math.abs($i.x)>.97||Math.abs($i.y)>.95))continue;Ys[c]||(Ys[c]=s.markers.appendChild(document.createElement("i")));const M=Ys[c++];M.className=n?.id===u?"here":"",M.style.cssText="left:"+50*(1+$i.x)+"%;top:"+50*(1-$i.y)+"%;opacity:"+(n?.id===u?1:.89-m*.045)}for(;c<Ys.length;c++)Ys[c].style.display="none"}function df(s){const e=s-yc,t=lf(e*.001,.001,.084);if(yc=s,Tt==="title"&&s>=Sc){Sc=s+40,Ms+=dn.motion?.046:0;let n=Ct.frame(dn);Xn.draw({...n,x:.328+.067*Math.sin(Ms*.31),z:1.626+.218*Math.sin(Ms*.24),yaw:(innerWidth<innerHeight?.378:.021)+.012*Math.cos(Ms*.27),pitch:(innerWidth<innerHeight?-.166:-.072)+.009*Math.sin(Ms*.38),y:1.473,lampYaw:.026,lampPitch:-.103,lamp:.846,title:1,t:s*.001,glow:.768+.232*Math.sin(s*.0038)})}else if(Tt==="play"){let n=(i,r)=>Number(Qi.has(i))-Number(Qi.has(r));Ac(n("ArrowRight","ArrowLeft"),n("ArrowDown","ArrowUp"),t*.021*dn.sens),Ct.step(t,{right:n("KeyD","KeyA")+(an?.dx||0),forward:n("KeyW","KeyS")-(an?.dy||0),sprint:Qi.has("ShiftLeft")||Qi.has("ShiftRight")||an?.run}),Tt==="play"&&(ma(),Rc()),s-Tc>1500&&e>0&&e<240&&(ra+=e,pa++,ra>2600&&(Bh=ra/pa,dn.q<2&&Bh>41&&nr>.62&&(nr=Math.max(.61,nr*.84),Xn.adapt(nr)),pa=ra=0))}uf=requestAnimationFrame(df)}function Gh(s){console.error(s),cancelAnimationFrame(uf),Lt("#load").hidden=!1,Lt("#load").style.zIndex=10,Lt("#status").innerHTML="読み込めませんでした。WebGL 2 が有効なブラウザでご利用ください。<br><button>再読み込み</button>",Lt("#status button").onclick=()=>location.reload()}try{[Xn]=await Promise.all([hv(ri,s=>Lt("#bar i").style.width=s/13*100+"%"),Tn.load()]),Xn.resize(dn.q),yi=new M_(Ut),T_(),Ut.title(),df(performance.now()),Lt("#load").hidden=!0,ri.addEventListener("webglcontextlost",s=>{s.preventDefault(),Gh(new Error("WebGL context lost"))})}catch(s){Gh(s)}
