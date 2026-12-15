(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();const Il="187",Nd=0,hh=1,Id=2,Gr=1,Fd=2,Fr=3,ps=0,Un=1,mn=2,nr=0,Hr=1,uo=2,uh=3,fh=4,Ud=5,Zs=100,kd=101,Od=102,zd=103,Bd=104,Gd=200,Hd=201,Vd=202,Wd=203,Zu=204,$u=205,qd=206,Xd=207,jd=208,Kd=209,Jd=210,Yd=211,Zd=212,$d=213,Qd=214,Pc=0,Cc=1,Lc=2,Jr=3,Dc=4,Nc=5,Ic=6,Fc=7,Qu=0,ep=1,tp=2,ji=0,ef=1,tf=2,nf=3,sf=4,rf=5,af=6,of=7,dh="attached",np="detached",cf=300,cr=301,Yr=302,Oo=303,zo=304,Cs=1e3,Ti=1001,fo=1002,Qt=1003,lf=1004,Ur=1005,Jt=1006,to=1007,Ai=1008,In=1009,hf=1010,uf=1011,Zr=1012,Fl=1013,fi=1014,Zn=1015,ti=1016,Ul=1017,kl=1018,lr=1020,ff=35902,df=35899,pf=1021,mf=1022,$n=1023,ms=1026,us=1027,Ol=1028,zl=1029,Ls=1030,Bl=1031,Gl=1033,no=33776,io=33777,so=33778,ro=33779,Uc=35840,kc=35841,Oc=35842,zc=35843,Bc=36196,Gc=37492,Hc=37496,Vc=37488,Wc=37489,po=37490,qc=37491,Xc=37808,jc=37809,Kc=37810,Jc=37811,Yc=37812,Zc=37813,$c=37814,Qc=37815,el=37816,tl=37817,nl=37818,il=37819,sl=37820,rl=37821,al=36492,ol=36494,cl=36495,ll=36283,hl=36284,mo=36285,ul=36286,$r=2300,Qr=2301,Bo=2302,ph=2303,mh=2400,gh=2401,bh=2402,ip=2500,sp=0,gf=1,fl=2,rp=3200,dl=0,ap=1,hs="",Zt="srgb",kn="srgb-linear",go="linear",Rt="srgb",Go=7680,op=519,cp=512,lp=513,hp=514,bf=515,up=516,fp=517,xf=518,vf=519,_f=35044,dp=35048,xh="300 es",ui=2e3,ea=2001;function pp(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function mp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ta(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function gp(){const s=ta("canvas");return s.style.display="block",s}const vh={};function bo(...s){const e="THREE."+s.shift();console.log(e,...s)}function Mf(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function $e(...s){s=Mf(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function rt(...s){s=Mf(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function ir(...s){const e=s.join(" ");e in vh||(vh[e]=!0,$e(...s))}function bp(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const xp={[Pc]:Pc,[Lc]:Ic,[Dc]:Dc,[Jr]:Nc,[Cc]:Cc,[Ic]:Lc,[Fc]:Fc,[Nc]:Jr};class Is{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}}const _n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let _h=1234567;const Vr=Math.PI/180,hr=180/Math.PI;function di(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[s&255]+_n[s>>8&255]+_n[s>>16&255]+_n[s>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function dt(s,e,t){return Math.max(e,Math.min(t,s))}function Hl(s,e){return(s%e+e)%e}function vp(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function _p(s,e,t){return s!==e?(t-s)/(e-s):0}function Wr(s,e,t){return(1-t)*s+t*e}function Mp(s,e,t,n){return Wr(s,e,1-Math.exp(-t*n))}function yp(s,e=1){return e-Math.abs(Hl(s,e*2)-e)}function Sp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function wp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Ep(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Tp(s,e){return s+Math.random()*(e-s)}function Ap(s){return s*(.5-Math.random())}function Rp(s){s!==void 0&&(_h=s);let e=_h+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Pp(s){return s*Vr}function Cp(s){return s*hr}function Lp(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Dp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function yf(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Np(s,e,t,n,i){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*g,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*g,o*c);break;case"ZYZ":s.set(l*g,l*f,o*h,o*c);break;default:$e("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Po(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vl(s,e){if(e.constructor===Float32Array)return s;const t=Po(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Wl(s,e){if(e.constructor===Float32Array)return s;const t=Po(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const Co={DEG2RAD:Vr,RAD2DEG:hr,generateUUID:di,clamp:dt,euclideanModulo:Hl,mapLinear:vp,inverseLerp:_p,lerp:Wr,damp:Mp,pingpong:yp,smoothstep:Sp,smootherstep:wp,randInt:Ep,randFloat:Tp,randFloatSpread:Ap,seededRandom:Rp,degToRad:Pp,radToDeg:Cp,isPowerOfTwo:Lp,ceilPowerOfTwo:Dp,floorPowerOfTwo:yf,setQuaternionFromProperEuler:Np,normalize:Wl,denormalize:Vl};class Pe{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class un{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(u!==v||l!==d||c!==f||h!==g){let p=l*d+c*f+h*g+u*v;p<0&&(d=-d,f=-f,g=-g,v=-v,p=-p);let m=1-o;if(p<.9995){const b=Math.acos(p),M=Math.sin(b);m=Math.sin(m*b)/M,o=Math.sin(o*b)/M,l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+v*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+v*o;const b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-o*f,e[t+2]=c*g+h*f+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),f=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class J{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ho.copy(this).projectOnVector(e),this.sub(Ho)}reflect(e){return this.sub(Ho.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ho=new J,Mh=new un;class ct{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=i[0],p=i[3],m=i[6],b=i[1],M=i[4],x=i[7],S=i[2],w=i[5],_=i[8];return r[0]=a*v+o*b+l*S,r[3]=a*p+o*M+l*w,r[6]=a*m+o*x+l*_,r[1]=c*v+h*b+u*S,r[4]=c*p+h*M+u*w,r[7]=c*m+h*x+u*_,r[2]=d*v+f*b+g*S,r[5]=d*p+f*M+g*w,r[8]=d*m+f*x+g*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=t*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=u*v,e[1]=(i*c-h*n)*v,e[2]=(o*n-i*a)*v,e[3]=d*v,e[4]=(h*t-i*l)*v,e[5]=(i*r-o*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ir("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vo.makeScale(e,t)),this}rotate(e){return ir("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vo.makeRotation(-e)),this}translate(e,t){return ir("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Vo=new ct,yh=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sh=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ip(){const s={enabled:!0,workingColorSpace:kn,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Rt&&(i.r=Ki(i.r),i.g=Ki(i.g),i.b=Ki(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Rt&&(i.r=sr(i.r),i.g=sr(i.g),i.b=sr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===hs?go:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[kn]:{primaries:e,whitePoint:n,transfer:go,toXYZ:yh,fromXYZ:Sh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:n,transfer:Rt,toXYZ:yh,fromXYZ:Sh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),s}const gt=Ip();function Ki(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function sr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Fs;class Fp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Fs===void 0&&(Fs=ta("canvas")),Fs.width=e.width,Fs.height=e.height;const i=Fs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Fs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ta("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ki(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ki(t[n]/255)*255):t[n]=Ki(t[n]);return{data:t,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Up=0;class ql{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=di(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Wo(i[a].image)):r.push(Wo(i[a]))}else r=Wo(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Wo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Fp.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}let kp=0;const qo=new J;class tn extends Is{constructor(e=tn.DEFAULT_IMAGE,t=tn.DEFAULT_MAPPING,n=Ti,i=Ti,r=Jt,a=Ai,o=$n,l=In,c=tn.DEFAULT_ANISOTROPY,h=hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=di(),this.name="",this.source=new ql(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qo).x}get height(){return this.source.getSize(qo).y}get depth(){return this.source.getSize(qo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){$e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){$e(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cs:e.x=e.x-Math.floor(e.x);break;case Ti:e.x=e.x<0?0:1;break;case fo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cs:e.y=e.y-Math.floor(e.y);break;case Ti:e.y=e.y<0?0:1;break;case fo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=cf;tn.DEFAULT_ANISOTROPY=1;class Ct{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,x=(f+1)/2,S=(m+1)/2,w=(h+d)/4,_=(u+v)/4,y=(g+p)/4;return M>x&&M>S?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=w/n,r=_/n):x>S?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=w/i,r=y/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=_/r,i=y/r),this.set(n,i,r,t),this}let b=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(p-g)/b,this.y=(u-v)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Op extends Is{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t),this.textures=[];const i=n.count;for(let r=0;r<i;r++)this.textures[r]=new tn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new ql(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Pn extends Op{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Sf extends tn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class wf extends tn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class et{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,o,l,c,h,u,d,f,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,u,d,f,g,v,p)}set(e,t,n,i,r,a,o,l,c,h,u,d,f,g,v,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new et().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,i=1/Us.setFromMatrixColumn(e,0).length(),r=1/Us.setFromMatrixColumn(e,1).length(),a=1/Us.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*h,f=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d+v*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d-v*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*h,f=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){const d=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zp,e,Bp)}lookAt(e,t,n){const i=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),$i.crossVectors(n,Bn),$i.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),$i.crossVectors(n,Bn)),$i.normalize(),Ma.crossVectors(Bn,$i),i[0]=$i.x,i[4]=Ma.x,i[8]=Bn.x,i[1]=$i.y,i[5]=Ma.y,i[9]=Bn.y,i[2]=$i.z,i[6]=Ma.z,i[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],p=n[10],m=n[14],b=n[3],M=n[7],x=n[11],S=n[15],w=i[0],_=i[4],y=i[8],A=i[12],E=i[1],T=i[5],L=i[9],H=i[13],D=i[2],X=i[6],I=i[10],G=i[14],O=i[3],C=i[7],N=i[11],z=i[15];return r[0]=a*w+o*E+l*D+c*O,r[4]=a*_+o*T+l*X+c*C,r[8]=a*y+o*L+l*I+c*N,r[12]=a*A+o*H+l*G+c*z,r[1]=h*w+u*E+d*D+f*O,r[5]=h*_+u*T+d*X+f*C,r[9]=h*y+u*L+d*I+f*N,r[13]=h*A+u*H+d*G+f*z,r[2]=g*w+v*E+p*D+m*O,r[6]=g*_+v*T+p*X+m*C,r[10]=g*y+v*L+p*I+m*N,r[14]=g*A+v*H+p*G+m*z,r[3]=b*w+M*E+x*D+S*O,r[7]=b*_+M*T+x*X+S*C,r[11]=b*y+M*L+x*I+S*N,r[15]=b*A+M*H+x*G+S*z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],p=e[11],m=e[15],b=l*f-c*d,M=o*f-c*u,x=o*d-l*u,S=a*f-c*h,w=a*d-l*h,_=a*u-o*h;return t*(v*b-p*M+m*x)-n*(g*b-p*S+m*w)+i*(g*M-v*S+m*_)-r*(g*x-v*w+p*_)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],p=e[14],m=e[15],b=t*o-n*a,M=t*l-i*a,x=t*c-r*a,S=n*l-i*o,w=n*c-r*o,_=i*c-r*l,y=h*v-u*g,A=h*p-d*g,E=h*m-f*g,T=u*p-d*v,L=u*m-f*v,H=d*m-f*p,D=b*H-M*L+x*T+S*E-w*A+_*y;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const X=1/D;return e[0]=(o*H-l*L+c*T)*X,e[1]=(i*L-n*H-r*T)*X,e[2]=(v*_-p*w+m*S)*X,e[3]=(d*w-u*_-f*S)*X,e[4]=(l*E-a*H-c*A)*X,e[5]=(t*H-i*E+r*A)*X,e[6]=(p*x-g*_-m*M)*X,e[7]=(h*_-d*x+f*M)*X,e[8]=(a*L-o*E+c*y)*X,e[9]=(n*E-t*L-r*y)*X,e[10]=(g*w-v*x+m*b)*X,e[11]=(u*x-h*w-f*b)*X,e[12]=(o*A-a*T-l*y)*X,e[13]=(t*T-n*A+i*y)*X,e[14]=(v*M-g*S-p*b)*X,e[15]=(h*S-u*M+d*b)*X,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,v=a*h,p=a*u,m=o*u,b=l*c,M=l*h,x=l*u,S=n.x,w=n.y,_=n.z;return i[0]=(1-(v+m))*S,i[1]=(f+x)*S,i[2]=(g-M)*S,i[3]=0,i[4]=(f-x)*w,i[5]=(1-(d+m))*w,i[6]=(p+b)*w,i[7]=0,i[8]=(g+M)*_,i[9]=(p-b)*_,i[10]=(1-(d+v))*_,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Us.set(i[0],i[1],i[2]).length();const o=Us.set(i[4],i[5],i[6]).length(),l=Us.set(i[8],i[9],i[10]).length();r<0&&(a=-a),si.copy(this);const c=1/a,h=1/o,u=1/l;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=u,si.elements[9]*=u,si.elements[10]*=u,t.setFromRotationMatrix(si),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=ui,l=!1){const c=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i);let g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===ui)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ea)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=ui,l=!1){const c=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i);let g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===ui)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===ea)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Us=new J,si=new et,zp=new J(0,0,0),Bp=new J(1,1,1),$i=new J,Ma=new J,Bn=new J,wh=new et,Eh=new un;class Li{constructor(e=0,t=0,n=0,i=Li.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Eh.setFromEuler(this),this.setFromQuaternion(Eh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Li.DEFAULT_ORDER="XYZ";class Ef{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Gp=0;const Th=new J,ks=new un,Ui=new et,ya=new J,Mr=new J,Hp=new J,Vp=new un,Ah=new J(1,0,0),Rh=new J(0,1,0),Ph=new J(0,0,1),Ch={type:"added"},Wp={type:"removed"},Os={type:"childadded",child:null},Xo={type:"childremoved",child:null};class Bt extends Is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Bt.DEFAULT_UP.clone();const e=new J,t=new Li,n=new un,i=new J(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new et},normalMatrix:{value:new ct}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=Bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ef,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.multiply(ks),this}rotateOnWorldAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.premultiply(ks),this}rotateX(e){return this.rotateOnAxis(Ah,e)}rotateY(e){return this.rotateOnAxis(Rh,e)}rotateZ(e){return this.rotateOnAxis(Ph,e)}translateOnAxis(e,t){return Th.copy(e).applyQuaternion(this.quaternion),this.position.add(Th.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ah,e)}translateY(e){return this.translateOnAxis(Rh,e)}translateZ(e){return this.translateOnAxis(Ph,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ya.copy(e):ya.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(Mr,ya,this.up):Ui.lookAt(ya,Mr,this.up),this.quaternion.setFromRotationMatrix(Ui),i&&(Ui.extractRotation(i.matrixWorld),ks.setFromRotationMatrix(Ui),this.quaternion.premultiply(ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ch),Os.child=e,this.dispatchEvent(Os),Os.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wp),Xo.child=e,this.dispatchEvent(Xo),Xo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ch),Os.child=e,this.dispatchEvent(Os),Os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,e,Hp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,Vp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Bt.DEFAULT_UP=new J(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class en extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const qp={type:"move"};class jo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qp)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new en;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},Sa={h:0,s:0,l:0};function Ko(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class st{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=gt.workingColorSpace){if(e=Hl(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ko(a,r,e+1/3),this.g=Ko(a,r,e),this.b=Ko(a,r,e-1/3)}return gt.colorSpaceToWorking(this,i),this}setStyle(e,t=Zt){function n(r){r!==void 0&&parseFloat(r)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){const n=Tf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}copyLinearToSRGB(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return gt.workingToColorSpace(Mn.copy(this),e),Math.round(dt(Mn.r*255,0,255))*65536+Math.round(dt(Mn.g*255,0,255))*256+Math.round(dt(Mn.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(Mn.copy(this),t);const n=Mn.r,i=Mn.g,r=Mn.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=Zt){gt.workingToColorSpace(Mn.copy(this),e);const t=Mn.r,n=Mn.g,i=Mn.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Qi),this.setHSL(Qi.h+e,Qi.s+t,Qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qi),e.getHSL(Sa);const n=Wr(Qi.h,Sa.h,t),i=Wr(Qi.s,Sa.s,t),r=Wr(Qi.l,Sa.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Mn=new st;st.NAMES=Tf;class xo extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ri=new J,ki=new J,Jo=new J,Oi=new J,zs=new J,Bs=new J,Lh=new J,Yo=new J,Zo=new J,$o=new J,Qo=new Ct,ec=new Ct,tc=new Ct;class hi{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ri.subVectors(e,t),i.cross(ri);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ri.subVectors(i,t),ki.subVectors(n,t),Jo.subVectors(e,t);const a=ri.dot(ri),o=ri.dot(ki),l=ri.dot(Jo),c=ki.dot(ki),h=ki.dot(Jo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Oi.x),l.addScaledVector(a,Oi.y),l.addScaledVector(o,Oi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return Qo.setScalar(0),ec.setScalar(0),tc.setScalar(0),Qo.fromBufferAttribute(e,t),ec.fromBufferAttribute(e,n),tc.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Qo,r.x),a.addScaledVector(ec,r.y),a.addScaledVector(tc,r.z),a}static isFrontFacing(e,t,n,i){return ri.subVectors(n,t),ki.subVectors(e,t),ri.cross(ki).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),ri.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return hi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return hi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return hi.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return hi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return hi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let a,o;zs.subVectors(i,n),Bs.subVectors(r,n),Yo.subVectors(e,n);const l=zs.dot(Yo),c=Bs.dot(Yo);if(l<=0&&c<=0)return t.copy(n);Zo.subVectors(e,i);const h=zs.dot(Zo),u=Bs.dot(Zo);if(h>=0&&u<=h)return t.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(zs,a);$o.subVectors(e,r);const f=zs.dot($o),g=Bs.dot($o);if(g>=0&&f<=g)return t.copy(r);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Bs,o);const p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return Lh.subVectors(r,i),o=(u-h)/(u-h+(f-g)),t.copy(i).addScaledVector(Lh,o);const m=1/(p+v+d);return a=v*m,o=d*m,t.copy(n).addScaledVector(zs,a).addScaledVector(Bs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class pi{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ai):ai.fromBufferAttribute(r,a),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wa.copy(n.boundingBox)),wa.applyMatrix4(e.matrixWorld),this.union(wa)}const i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(yr),Ea.subVectors(this.max,yr),Gs.subVectors(e.a,yr),Hs.subVectors(e.b,yr),Vs.subVectors(e.c,yr),es.subVectors(Hs,Gs),ts.subVectors(Vs,Hs),_s.subVectors(Gs,Vs);let t=[0,-es.z,es.y,0,-ts.z,ts.y,0,-_s.z,_s.y,es.z,0,-es.x,ts.z,0,-ts.x,_s.z,0,-_s.x,-es.y,es.x,0,-ts.y,ts.x,0,-_s.y,_s.x,0];return!nc(t,Gs,Hs,Vs,Ea)||(t=[1,0,0,0,1,0,0,0,1],!nc(t,Gs,Hs,Vs,Ea))?!1:(Ta.crossVectors(es,ts),t=[Ta.x,Ta.y,Ta.z],nc(t,Gs,Hs,Vs,Ea))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const zi=[new J,new J,new J,new J,new J,new J,new J,new J],ai=new J,wa=new pi,Gs=new J,Hs=new J,Vs=new J,es=new J,ts=new J,_s=new J,yr=new J,Ea=new J,Ta=new J,Ms=new J;function nc(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Ms.fromArray(s,r);const o=i.x*Math.abs(Ms.x)+i.y*Math.abs(Ms.y)+i.z*Math.abs(Ms.z),l=e.dot(Ms),c=t.dot(Ms),h=n.dot(Ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Kt=new J,Aa=new Pe;let Xp=0;class nn extends Is{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=_f,this.updateRanges=[],this.gpuType=Zn,this.version=0,this._normalizationScale=e!==void 0?Po(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Aa.fromBufferAttribute(this,t),Aa.applyMatrix3(e),this.setXY(t,Aa.x,Aa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vl(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wl(e,this.array)}}class Af extends nn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Rf extends nn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class mt extends nn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const jp=new pi,Sr=new J,ic=new J;class Di{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):jp.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sr.subVectors(e,this.center);const t=Sr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Sr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ic.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sr.copy(e.center).add(ic)),this.expandByPoint(Sr.copy(e.center).sub(ic))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Kp=0;const qn=new et,sc=new Bt,Ws=new J,Gn=new pi,wr=new pi,ln=new J;class Ut extends Is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pp(e)?Rf:Af)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ct().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,n){return qn.makeTranslation(e,t,n),this.applyMatrix4(qn),this}scale(e,t,n){return qn.makeScale(e,t,n),this.applyMatrix4(qn),this}lookAt(e){return sc.lookAt(e),sc.updateMatrix(),this.applyMatrix4(sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new mt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){const n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];wr.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(Gn.min,wr.min),Gn.expandByPoint(ln),ln.addVectors(Gn.max,wr.max),Gn.expandByPoint(ln)):(Gn.expandByPoint(wr.min),Gn.expandByPoint(wr.max))}Gn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)ln.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(ln));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ln.fromBufferAttribute(o,c),l&&(Ws.fromBufferAttribute(e,c),ln.add(Ws)),i=Math.max(i,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new nn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)o[A]=new J,l[A]=new J;const h=new J,u=new J,d=new J,f=new Pe,g=new Pe,v=new Pe,p=new J,m=new J;function b(A,E,T){c[A]=c[E]=c[T]=1,h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,E),d.fromBufferAttribute(n,T),f.fromBufferAttribute(r,A),g.fromBufferAttribute(r,E),v.fromBufferAttribute(r,T),u.sub(h),d.sub(h),g.sub(f),v.sub(f);const L=1/(g.x*v.y-v.x*g.y);isFinite(L)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(d,-g.y).multiplyScalar(L),m.copy(d).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(L),o[A].add(p),o[E].add(p),o[T].add(p),l[A].add(m),l[E].add(m),l[T].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let A=0,E=M.length;A<E;++A){const T=M[A],L=T.start,H=T.count;for(let D=L,X=L+H;D<X;D+=3)b(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const x=new J,S=new J,w=new J,_=new J;function y(A){w.fromBufferAttribute(i,A),_.copy(w);const E=o[A];x.copy(E),x.sub(w.multiplyScalar(w.dot(E))).normalize(),S.crossVectors(_,E);const L=S.dot(l[A])<0?-1:1;a.setXYZW(A,x.x,x.y,x.z,L)}for(let A=0,E=n.count;A<E;++A)c[A]&&y(A);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new nn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new J,r=new J,a=new J,o=new J,l=new J,c=new J,h=new J,u=new J;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new nn(d,h,u)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ut,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Jp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=_f,this.updateRanges=[],this.version=0,this.uuid=di()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Dh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Dh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Dh(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=di()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const En=new J;class Xl{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Po(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){bo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new nn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Xl(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){bo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vl(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wl(e,this.data.array)}}const rc=new J,Yp=new J,Zp=new ct;class os{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=rc.subVectors(n,t).cross(Yp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const i=e.delta(rc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Zp.getNormalMatrix(e),i=this.coplanarPoint(rc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let $p=0;class Ci extends Is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=di(),this.name="",this.type="Material",this.blending=Hr,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zu,this.blendDst=$u,this.blendEquation=Zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=Jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=op,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Go,this.stencilZFail=Go,this.stencilZPass=Go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){$e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new st().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new os().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Bi=new J,ac=new J,Ra=new J,Pa=new J;class Lo{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bi.copy(this.origin).addScaledVector(this.direction,t),Bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ac.copy(e).add(t).multiplyScalar(.5),Ra.copy(t).sub(e).normalize(),Pa.copy(this.origin).sub(ac);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Ra),o=Pa.dot(this.direction),l=-Pa.dot(Ra),c=Pa.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ac).addScaledVector(Ra,d),f}intersectSphere(e,t){if(e.radius<0)return null;Bi.subVectors(e.center,this.origin);const n=Bi.dot(this.direction),i=Bi.dot(Bi)-n*n,r=e.radius*e.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Bi)!==null}intersectTriangle(e,t,n,i,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,g=t.x-a.x,v=t.y-a.y,p=t.z-a.z,m=n.x-a.x,b=n.y-a.y,M=n.z-a.z,x=Math.abs(l),S=Math.abs(c),w=Math.abs(h);let _,y,A,E,T,L,H,D,X,I,G,O;if(x>=S&&x>=w?(A=l,L=u,X=g,O=m,l>=0?(_=c,y=h,E=d,T=f,H=v,D=p,I=b,G=M):(_=h,y=c,E=f,T=d,H=p,D=v,I=M,G=b)):S>=w?(A=c,L=d,X=v,O=b,c>=0?(_=h,y=l,E=f,T=u,H=p,D=g,I=M,G=m):(_=l,y=h,E=u,T=f,H=g,D=p,I=m,G=M)):(A=h,L=f,X=p,O=M,h>=0?(_=l,y=c,E=u,T=d,H=g,D=v,I=m,G=b):(_=c,y=l,E=d,T=u,H=v,D=g,I=b,G=m)),A===0)return null;const C=_/A,N=y/A,z=1/A,W=E-C*L,ee=T-N*L,K=H-C*X,$=D-N*X,k=I-C*O,V=G-N*O,q=k*$-V*K,te=W*V-ee*k,ue=K*ee-$*W;if(i){if(q<0||te<0||ue<0)return null}else if((q<0||te<0||ue<0)&&(q>0||te>0||ue>0))return null;const se=q+te+ue;if(se===0)return null;const xe=z*(q*L+te*X+ue*O);return(se>0?xe<0:xe>0)?null:this.at(xe/se,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fs extends Ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=Qu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Nh=new et,ys=new Lo,Ca=new Di,Ih=new J,La=new J,Da=new J,Na=new J,oc=new J,Ia=new J,Fh=new J,Fa=new J;class sn extends Bt{constructor(e=new Ut,t=new fs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(r&&o){Ia.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(oc.fromBufferAttribute(u,e),a?Ia.addScaledVector(oc,h):Ia.addScaledVector(oc.sub(t),h))}t.add(Ia)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(r),ys.copy(e.ray).recast(e.near),!(Ca.containsPoint(ys.origin)===!1&&(ys.intersectSphere(Ca,Ih)===null||ys.origin.distanceToSquared(Ih)>(e.far-e.near)**2))&&(Nh.copy(r).invert(),ys.copy(e.ray).applyMatrix4(Nh),!(n.boundingBox!==null&&ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ys)))}_computeIntersections(e,t,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const p=d[g],m=a[p.materialIndex],b=Math.max(p.start,f.start),M=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let x=b,S=M;x<S;x+=3){const w=o.getX(x),_=o.getX(x+1),y=o.getX(x+2);i=Ua(this,m,e,n,c,h,u,w,_,y),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const b=o.getX(p),M=o.getX(p+1),x=o.getX(p+2);i=Ua(this,a,e,n,c,h,u,b,M,x),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const p=d[g],m=a[p.materialIndex],b=Math.max(p.start,f.start),M=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let x=b,S=M;x<S;x+=3){const w=x,_=x+1,y=x+2;i=Ua(this,m,e,n,c,h,u,w,_,y),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const b=p,M=p+1,x=p+2;i=Ua(this,a,e,n,c,h,u,b,M,x),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}}function Qp(s,e,t,n,i,r,a,o){let l;if(e.side===Un?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===ps,o),l===null)return null;Fa.copy(o),Fa.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Fa);return c<t.near||c>t.far?null:{distance:c,point:Fa.clone(),object:s}}function Ua(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,La),s.getVertexPosition(l,Da),s.getVertexPosition(c,Na);const h=Qp(s,e,t,n,La,Da,Na,Fh);if(h){const u=new J;hi.getBarycoord(Fh,La,Da,Na,u),i&&(h.uv=hi.getInterpolatedAttribute(i,o,l,c,u,new Pe)),r&&(h.uv1=hi.getInterpolatedAttribute(r,o,l,c,u,new Pe)),a&&(h.normal=hi.getInterpolatedAttribute(a,o,l,c,u,new J),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new J,materialIndex:0};hi.getNormal(La,Da,Na,d.normal),h.face=d,h.barycoord=u}return h}const Er=new Ct,Uh=new Ct,kh=new Ct,e0=new Ct,Oh=new et,ka=new J,cc=new Di,zh=new et,lc=new Lo;class t0 extends sn{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=dh,this.bindMatrix=new et,this.bindMatrixInverse=new et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new pi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ka),this.boundingBox.expandByPoint(ka)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Di),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ka),this.boundingSphere.expandByPoint(ka)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cc.copy(this.boundingSphere),cc.applyMatrix4(i),e.ray.intersectsSphere(cc)!==!1&&(zh.copy(i).invert(),lc.copy(e.ray).applyMatrix4(zh),!(this.boundingBox!==null&&lc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,lc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Ct,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===dh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===np?this.bindMatrixInverse.copy(this.bindMatrix).invert():$e("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Uh.fromBufferAttribute(i.attributes.skinIndex,e),kh.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Er.copy(t),t.set(0,0,0,0)):(Er.set(t.x,t.y,t.z,1),t.set(0,0,0)),Er.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=kh.getComponent(r);if(a!==0){const o=Uh.getComponent(r);Oh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(e0.copy(Er).applyMatrix4(Oh),a)}}return t.isVector4&&(t.w=Er.w),t.applyMatrix4(this.bindMatrixInverse)}}class Pf extends Bt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class jl extends tn{constructor(e=null,t=1,n=1,i,r,a,o,l,c=Qt,h=Qt,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Bh=new et,n0=new et;class Kl{constructor(e=[],t=[]){this.uuid=di(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){$e("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new et)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new et;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:n0;Bh.multiplyMatrices(o,t[r]),Bh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Kl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new jl(t,e,e,$n,Zn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let a=t[r];a===void 0&&($e("Skeleton: No bone found with UUID:",r),a=new Pf),this.bones.push(a),this.boneInverses.push(new et().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const a=t[i];e.bones.push(a.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class vo extends nn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const qs=new et,Gh=new et,Oa=[],Hh=new pi,i0=new et,Tr=new sn,Ar=new Di;class s0 extends sn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,i0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qs),Hh.copy(e.boundingBox).applyMatrix4(qs),this.boundingBox.union(Hh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Di),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qs),Ar.copy(e.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(Ar)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Tr.geometry=this.geometry,Tr.material=this.material,Tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ar.copy(this.boundingSphere),Ar.applyMatrix4(n),e.ray.intersectsSphere(Ar)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,qs),Gh.multiplyMatrices(n,qs),Tr.matrixWorld=Gh,Tr.raycast(e,Oa);for(let a=0,o=Oa.length;a<o;a++){const l=Oa[a];l.instanceId=r,l.object=this,t.push(l)}Oa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new jl(new Float32Array(i*this.count),i,this.count,Ol,Zn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ss=new Di,r0=new Pe(.5,.5),za=new J;class na{constructor(e=new os,t=new os,n=new os,i=new os,r=new os,a=new os){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ui,n=!1){const i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],v=r[9],p=r[10],m=r[11],b=r[12],M=r[13],x=r[14],S=r[15];if(i[0].setComponents(c-a,f-h,m-g,S-b).normalize(),i[1].setComponents(c+a,f+h,m+g,S+b).normalize(),i[2].setComponents(c+o,f+u,m+v,S+M).normalize(),i[3].setComponents(c-o,f-u,m-v,S-M).normalize(),n)i[4].setComponents(l,d,p,x).normalize(),i[5].setComponents(c-l,f-d,m-p,S-x).normalize();else if(i[4].setComponents(c-l,f-d,m-p,S-x).normalize(),t===ui)i[5].setComponents(c+l,f+d,m+p,S+x).normalize();else if(t===ea)i[5].setComponents(l,d,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(e){Ss.center.set(0,0,0);const t=r0.distanceTo(e.center);return Ss.radius=.7071067811865476+t,Ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(za.x=i.normal.x>0?e.max.x:e.min.x,za.y=i.normal.y>0?e.max.y:e.min.y,za.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(za)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Vh=new et;class Jl{constructor(){this.coordinateSystem=ui,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){const r=t[i];Vh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new na),n[i].setFromProjectionMatrix(Vh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new na),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new Jl().copy(this)}}class Cf extends Ci{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new st(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const _o=new J,Mo=new J,Wh=new et,Rr=new Lo,Ba=new Di,hc=new J,qh=new J;class Yl extends Bt{constructor(e=new Ut,t=new Cf){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)_o.fromBufferAttribute(t,i-1),Mo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=_o.distanceTo(Mo);e.setAttribute("lineDistance",new mt(n,1))}else $e("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(i),Ba.radius+=r,e.ray.intersectsSphere(Ba)===!1)return;Wh.copy(i).invert(),Rr.copy(e.ray).applyMatrix4(Wh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=f,p=g-1;v<p;v+=c){const m=h.getX(v),b=h.getX(v+1),M=Ga(this,e,Rr,l,m,b,v);M&&t.push(M)}if(this.isLineLoop){const v=h.getX(g-1),p=h.getX(f),m=Ga(this,e,Rr,l,v,p,g-1);m&&t.push(m)}}else{const f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let v=f,p=g-1;v<p;v+=c){const m=Ga(this,e,Rr,l,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){const v=Ga(this,e,Rr,l,g-1,f,g-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ga(s,e,t,n,i,r,a){const o=s.geometry.attributes.position;if(_o.fromBufferAttribute(o,i),Mo.fromBufferAttribute(o,r),t.distanceSqToSegment(_o,Mo,hc,qh)>n)return;hc.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(hc);if(!(c<e.near||c>e.far))return{distance:c,point:qh.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const Xh=new J,jh=new J;class Lf extends Yl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Xh.fromBufferAttribute(t,i),jh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Xh.distanceTo(jh);e.setAttribute("lineDistance",new mt(n,1))}else $e("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class a0 extends Yl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Df extends Ci{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new st(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Kh=new et,pl=new Lo,Ha=new Di,Va=new J;class Nf extends Bt{constructor(e=new Ut,t=new Df){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(i),Ha.radius+=r,e.ray.intersectsSphere(Ha)===!1)return;Kh.copy(i).invert(),pl.copy(e.ray).applyMatrix4(Kh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,v=f;g<v;g++){const p=c.getX(g);Va.fromBufferAttribute(u,p),Jh(Va,p,l,i,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,v=f;g<v;g++)Va.fromBufferAttribute(u,g),Jh(Va,g,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Jh(s,e,t,n,i,r,a){const o=pl.distanceSqToPoint(s);if(o<t){const l=new J;pl.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class If extends tn{constructor(e=[],t=cr,n,i,r,a,o,l,c,h){super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Zl extends tn{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ji extends tn{constructor(e,t,n=fi,i,r,a,o=Qt,l=Qt,c,h=ms,u=1){if(h!==ms&&h!==us)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ql(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Ff extends Ji{constructor(e,t=fi,n=cr,i,r,a=Qt,o=Qt,l,c=ms){const h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Uf extends tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Yi extends Ut{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(u,2));function g(v,p,m,b,M,x,S,w,_,y,A){const E=x/_,T=S/y,L=x/2,H=S/2,D=w/2,X=_+1,I=y+1;let G=0,O=0;const C=new J;for(let N=0;N<I;N++){const z=N*T-H;for(let W=0;W<X;W++){const ee=W*E-L;C[v]=ee*b,C[p]=z*M,C[m]=D,c.push(C.x,C.y,C.z),C[v]=0,C[p]=0,C[m]=w>0?1:-1,h.push(C.x,C.y,C.z),u.push(W/_),u.push(1-N/y),G+=1}}for(let N=0;N<y;N++)for(let z=0;z<_;z++){const W=d+z+X*N,ee=d+z+X*(N+1),K=d+(z+1)+X*(N+1),$=d+(z+1)+X*N;l.push(W,ee,$),l.push(ee,K,$),O+=6}o.addGroup(f,O,A),f+=O,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ia extends Ut{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const v=[],p=n/2;let m=0;b(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new mt(u,3)),this.setAttribute("normal",new mt(d,3)),this.setAttribute("uv",new mt(f,2));function b(){const x=new J,S=new J;let w=0;const _=(t-e)/n;for(let y=0;y<=r;y++){const A=[],E=y/r,T=E*(t-e)+e;for(let L=0;L<=i;L++){const H=L/i,D=H*l+o,X=Math.sin(D),I=Math.cos(D);S.x=T*X,S.y=-E*n+p,S.z=T*I,u.push(S.x,S.y,S.z),x.set(X,_,I).normalize(),d.push(x.x,x.y,x.z),f.push(H,1-E),A.push(g++)}v.push(A)}for(let y=0;y<i;y++)for(let A=0;A<r;A++){const E=v[A][y],T=v[A+1][y],L=v[A+1][y+1],H=v[A][y+1];(e>0||A!==0)&&(h.push(E,T,H),w+=3),(t>0||A!==r-1)&&(h.push(T,L,H),w+=3)}c.addGroup(m,w,0),m+=w}function M(x){const S=g,w=new Pe,_=new J;let y=0;const A=x===!0?e:t,E=x===!0?1:-1;for(let L=1;L<=i;L++)u.push(0,p*E,0),d.push(0,E,0),f.push(.5,.5),g++;const T=g;for(let L=0;L<=i;L++){const D=L/i*l+o,X=Math.cos(D),I=Math.sin(D);_.x=A*I,_.y=p*E,_.z=A*X,u.push(_.x,_.y,_.z),d.push(0,E,0),w.x=X*.5+.5,w.y=I*.5*E+.5,f.push(w.x,w.y),g++}for(let L=0;L<i;L++){const H=S+L,D=T+L;x===!0?h.push(D,D+1,H):h.push(D+1,D,H),y+=3}c.addGroup(m,y,x===!0?1:2),m+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ia(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ni{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$e("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new Pe:new J);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new J,i=[],r=[],a=[],o=new J,l=new et;for(let f=0;f<=e;f++){const g=f/e;i[f]=this.getTangentAt(g,new J)}r[0]=new J,a[0]=new J;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(dt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(dt(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class $l extends Ni{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Pe){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class o0 extends $l{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Ql(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return s+e*r+t*a+n*o}}}const Yh=new J,Zh=new J,uc=new Ql,fc=new Ql,dc=new Ql;class ma extends Ni{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new J){const n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Zh.subVectors(i[0],i[1]).add(i[0]),c=Zh);const u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Yh.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Yh),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),uc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,p),fc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,p),dc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&(uc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),fc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),dc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(uc.calc(l),fc.calc(l),dc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new J().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function $h(s,e,t,n,i){const r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function c0(s,e){const t=1-s;return t*t*e}function l0(s,e){return 2*(1-s)*s*e}function h0(s,e){return s*s*e}function qr(s,e,t,n){return c0(s,e)+l0(s,t)+h0(s,n)}function u0(s,e){const t=1-s;return t*t*t*e}function f0(s,e){const t=1-s;return 3*t*t*s*e}function d0(s,e){return 3*(1-s)*s*s*e}function p0(s,e){return s*s*s*e}function Xr(s,e,t,n,i){return u0(s,e)+f0(s,t)+d0(s,n)+p0(s,i)}class kf extends Ni{constructor(e=new Pe,t=new Pe,n=new Pe,i=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Pe){const n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xr(e,i.x,r.x,a.x,o.x),Xr(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class m0 extends Ni{constructor(e=new J,t=new J,n=new J,i=new J){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new J){const n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xr(e,i.x,r.x,a.x,o.x),Xr(e,i.y,r.y,a.y,o.y),Xr(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Of extends Ni{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class g0 extends Ni{constructor(e=new J,t=new J){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new J){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new J){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class zf extends Ni{constructor(e=new Pe,t=new Pe,n=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Pe){const n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(qr(e,i.x,r.x,a.x),qr(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Bf extends Ni{constructor(e=new J,t=new J,n=new J){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new J){const n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(qr(e,i.x,r.x,a.x),qr(e,i.y,r.y,a.y),qr(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Gf extends Ni{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){const n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set($h(o,l.x,c.x,h.x,u.x),$h(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new Pe().fromArray(i))}return this}}var yo=Object.freeze({__proto__:null,ArcCurve:o0,CatmullRomCurve3:ma,CubicBezierCurve:kf,CubicBezierCurve3:m0,EllipseCurve:$l,LineCurve:Of,LineCurve3:g0,QuadraticBezierCurve:zf,QuadraticBezierCurve3:Bf,SplineCurve:Gf});class b0 extends Ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yo[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new yo[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class ml extends b0{constructor(e){super(),this.type="Path",this.currentPoint=new Pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Of(this.currentPoint.clone(),new Pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new zf(this.currentPoint.clone(),new Pe(e,t),new Pe(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){const o=new kf(this.currentPoint.clone(),new Pe(e,t),new Pe(n,i),new Pe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Gf(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){const c=new $l(e,t,n,i,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Hf extends ml{constructor(e){super(e),this.uuid=di(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new ml().fromJSON(i))}return this}}function x0(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=Vf(s,0,i,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=S0(s,e,r,t)),s.length>80*t){o=s[0],l=s[1];let h=o,u=l;for(let d=t;d<i;d+=t){const f=s[d],g=s[d+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return sa(r,a,t,o,l,c,0),a}function Vf(s,e,t,n,i){let r;if(i===I0(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=Qh(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Qh(a/n|0,s[a],s[a+1],r);return r&&ur(r,r.next)&&(aa(r),r=r.next),r}function Ds(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(ur(t,t.next)||Vt(t.prev,t,t.next)===0)){if(aa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function sa(s,e,t,n,i,r,a){if(!s)return;!a&&r&&R0(s,n,i,r);let o=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(r?_0(s,n,i,r):v0(s)){e.push(l.i,s.i,c.i),aa(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=M0(Ds(s),e),sa(s,e,t,n,i,r,2)):a===2&&y0(s,e,t,n,i,r):sa(Ds(s),e,t,n,i,r,1);break}}}function v0(s){const e=s.prev,t=s,n=s.next;if(Vt(e,t,n)>=0)return!1;const i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,r,a),u=Math.min(o,l,c),d=Math.max(i,r,a),f=Math.max(o,l,c);let g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&kr(i,o,r,l,a,c,g.x,g.y)&&Vt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function _0(s,e,t,n){const i=s.prev,r=s,a=s.next;if(Vt(i,r,a)>=0)return!1;const o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,d=a.y,f=Math.min(o,l,c),g=Math.min(h,u,d),v=Math.max(o,l,c),p=Math.max(h,u,d),m=gl(f,g,e,t,n),b=gl(v,p,e,t,n);let M=s.prevZ,x=s.nextZ;for(;M&&M.z>=m&&x&&x.z<=b;){if(M.x>=f&&M.x<=v&&M.y>=g&&M.y<=p&&M!==i&&M!==a&&kr(o,h,l,u,c,d,M.x,M.y)&&Vt(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=f&&x.x<=v&&x.y>=g&&x.y<=p&&x!==i&&x!==a&&kr(o,h,l,u,c,d,x.x,x.y)&&Vt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=m;){if(M.x>=f&&M.x<=v&&M.y>=g&&M.y<=p&&M!==i&&M!==a&&kr(o,h,l,u,c,d,M.x,M.y)&&Vt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=b;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=p&&x!==i&&x!==a&&kr(o,h,l,u,c,d,x.x,x.y)&&Vt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function M0(s,e){let t=s;do{const n=t.prev,i=t.next.next;!ur(n,i)&&qf(n,t,t.next,i)&&ra(n,i)&&ra(i,n)&&(e.push(n.i,t.i,i.i),aa(t),aa(t.next),t=s=i),t=t.next}while(t!==s);return Ds(t)}function y0(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&L0(a,o)){let l=Xf(a,o);a=Ds(a,a.next),l=Ds(l,l.next),sa(a,e,t,n,i,r,0),sa(l,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function S0(s,e,t,n){const i=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,l=r<a-1?e[r+1]*n:s.length,c=Vf(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(C0(c))}i.sort(w0);for(let r=0;r<i.length;r++)t=E0(i[r],t);return t}function w0(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function E0(s,e){const t=T0(s,e);if(!t)return e;const n=Xf(t,s);return Ds(n,n.next),Ds(t,t.next)}function T0(s,e){let t=e;const n=s.x,i=s.y;let r=-1/0,a;if(ur(s,t))return t;do{if(ur(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){const u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Wf(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){const u=Math.abs(i-t.y)/(n-t.x);ra(t,s)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&A0(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function A0(s,e){return Vt(s.prev,s,e.prev)<0&&Vt(e.next,s,s.next)<0}function R0(s,e,t,n){let i=s;do i.z===0&&(i.z=gl(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,P0(i)}function P0(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function gl(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function C0(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Wf(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function kr(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&Wf(s,e,t,n,i,r,a,o)}function L0(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!D0(s,e)&&(ra(s,e)&&ra(e,s)&&N0(s,e)&&(Vt(s.prev,s,e.prev)||Vt(s,e.prev,e))||ur(s,e)&&Vt(s.prev,s,s.next)>0&&Vt(e.prev,e,e.next)>0)}function Vt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function ur(s,e){return s.x===e.x&&s.y===e.y}function qf(s,e,t,n){const i=qa(Vt(s,e,t)),r=qa(Vt(s,e,n)),a=qa(Vt(t,n,s)),o=qa(Vt(t,n,e));return!!(i!==r&&a!==o||i===0&&Wa(s,t,e)||r===0&&Wa(s,n,e)||a===0&&Wa(t,s,n)||o===0&&Wa(t,e,n))}function Wa(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function qa(s){return s>0?1:s<0?-1:0}function D0(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&qf(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function ra(s,e){return Vt(s.prev,s,s.next)<0?Vt(s,e,s.next)>=0&&Vt(s,s.prev,e)>=0:Vt(s,e,s.prev)<0||Vt(s,s.next,e)<0}function N0(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Xf(s,e){const t=bl(s.i,s.x,s.y),n=bl(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Qh(s,e,t,n){const i=bl(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function aa(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function bl(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function I0(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class F0{static triangulate(e,t,n=2){return x0(e,t,n)}}class Qs{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return Qs.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];eu(e),tu(n,e);let a=e.length;t.forEach(eu);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,tu(n,t[l]);const o=F0.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function eu(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function tu(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class eh extends Ut{constructor(e=new Hf([new Pe(.5,.5),new Pe(-.5,.5),new Pe(-.5,-.5),new Pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new mt(i,3)),this.setAttribute("uv",new mt(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:U0;let M,x=!1,S,w,_,y;if(m){M=m.getSpacedPoints(h),x=!0,d=!1;const oe=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(h,oe),w=new J,_=new J,y=new J}d||(p=0,f=0,g=0,v=0);const A=o.extractPoints(c);let E=A.shape;const T=A.holes;if(!Qs.isClockWise(E)){E=E.reverse();for(let oe=0,ve=T.length;oe<ve;oe++){const Me=T[oe];Qs.isClockWise(Me)&&(T[oe]=Me.reverse())}}function H(oe){const Me=10000000000000001e-36;let Fe=oe[0];for(let Ae=1;Ae<=oe.length;Ae++){const tt=Ae%oe.length,B=oe[tt],Q=B.x-Fe.x,le=B.y-Fe.y,re=Q*Q+le*le,U=Math.max(Math.abs(B.x),Math.abs(B.y),Math.abs(Fe.x),Math.abs(Fe.y)),Oe=Me*U*U;if(re<=Oe){oe.splice(tt,1),Ae--;continue}Fe=B}}H(E),T.forEach(H);const D=T.length,X=E;for(let oe=0;oe<D;oe++){const ve=T[oe];E=E.concat(ve)}function I(oe,ve,Me){return ve||rt("ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(ve,Me)}const G=E.length;function O(oe,ve,Me){let Fe,Ae,tt;const B=oe.x-ve.x,Q=oe.y-ve.y,le=Me.x-oe.x,re=Me.y-oe.y,U=B*B+Q*Q,Oe=B*re-Q*le;if(Math.abs(Oe)>Number.EPSILON){const Ce=Math.sqrt(U),Ze=Math.sqrt(le*le+re*re),be=ve.x-Q/Ce,at=ve.y+B/Ce,De=Me.x-re/Ze,Ve=Me.y+le/Ze,F=((De-be)*re-(Ve-at)*le)/(B*re-Q*le);Fe=be+B*F-oe.x,Ae=at+Q*F-oe.y;const R=Fe*Fe+Ae*Ae;if(R<=2)return new Pe(Fe,Ae);tt=Math.sqrt(R/2)}else{let Ce=!1;B>Number.EPSILON?le>Number.EPSILON&&(Ce=!0):B<-Number.EPSILON?le<-Number.EPSILON&&(Ce=!0):Math.sign(Q)===Math.sign(re)&&(Ce=!0),Ce?(Fe=-Q,Ae=B,tt=Math.sqrt(U)):(Fe=B,Ae=Q,tt=Math.sqrt(U/2))}return new Pe(Fe/tt,Ae/tt)}const C=[];for(let oe=0,ve=X.length,Me=ve-1,Fe=oe+1;oe<ve;oe++,Me++,Fe++)Me===ve&&(Me=0),Fe===ve&&(Fe=0),C[oe]=O(X[oe],X[Me],X[Fe]);const N=[];let z,W=C.concat();for(let oe=0,ve=D;oe<ve;oe++){const Me=T[oe];z=[];for(let Fe=0,Ae=Me.length,tt=Ae-1,B=Fe+1;Fe<Ae;Fe++,tt++,B++)tt===Ae&&(tt=0),B===Ae&&(B=0),z[Fe]=O(Me[Fe],Me[tt],Me[B]);N.push(z),W=W.concat(z)}let ee;if(p===0)ee=Qs.triangulateShape(X,T);else{const oe=[],ve=[];for(let Me=0;Me<p;Me++){const Fe=Me/p,Ae=f*Math.cos(Fe*Math.PI/2),tt=g*Math.sin(Fe*Math.PI/2)+v;for(let B=0,Q=X.length;B<Q;B++){const le=I(X[B],C[B],tt);te(le.x,le.y,-Ae),Fe===0&&oe.push(le)}for(let B=0,Q=D;B<Q;B++){const le=T[B];z=N[B];const re=[];for(let U=0,Oe=le.length;U<Oe;U++){const Ce=I(le[U],z[U],tt);te(Ce.x,Ce.y,-Ae),Fe===0&&re.push(Ce)}Fe===0&&ve.push(re)}}ee=Qs.triangulateShape(oe,ve)}const K=ee.length,$=g+v;for(let oe=0;oe<G;oe++){const ve=d?I(E[oe],W[oe],$):E[oe];x?(_.copy(S.normals[0]).multiplyScalar(ve.x),w.copy(S.binormals[0]).multiplyScalar(ve.y),y.copy(M[0]).add(_).add(w),te(y.x,y.y,y.z)):te(ve.x,ve.y,0)}for(let oe=1;oe<=h;oe++)for(let ve=0;ve<G;ve++){const Me=d?I(E[ve],W[ve],$):E[ve];x?(_.copy(S.normals[oe]).multiplyScalar(Me.x),w.copy(S.binormals[oe]).multiplyScalar(Me.y),y.copy(M[oe]).add(_).add(w),te(y.x,y.y,y.z)):te(Me.x,Me.y,u/h*oe)}for(let oe=p-1;oe>=0;oe--){const ve=oe/p,Me=f*Math.cos(ve*Math.PI/2),Fe=g*Math.sin(ve*Math.PI/2)+v;for(let Ae=0,tt=X.length;Ae<tt;Ae++){const B=I(X[Ae],C[Ae],Fe);te(B.x,B.y,u+Me)}for(let Ae=0,tt=T.length;Ae<tt;Ae++){const B=T[Ae];z=N[Ae];for(let Q=0,le=B.length;Q<le;Q++){const re=I(B[Q],z[Q],Fe);x?te(re.x,re.y+M[h-1].y,M[h-1].x+Me):te(re.x,re.y,u+Me)}}}k(),V();function k(){const oe=i.length/3;if(d){let ve=0,Me=G*ve;for(let Fe=0;Fe<K;Fe++){const Ae=ee[Fe];ue(Ae[2]+Me,Ae[1]+Me,Ae[0]+Me)}ve=h+p*2,Me=G*ve;for(let Fe=0;Fe<K;Fe++){const Ae=ee[Fe];ue(Ae[0]+Me,Ae[1]+Me,Ae[2]+Me)}}else{for(let ve=0;ve<K;ve++){const Me=ee[ve];ue(Me[2],Me[1],Me[0])}for(let ve=0;ve<K;ve++){const Me=ee[ve];ue(Me[0]+G*h,Me[1]+G*h,Me[2]+G*h)}}n.addGroup(oe,i.length/3-oe,0)}function V(){const oe=i.length/3;let ve=0;q(X,ve),ve+=X.length;for(let Me=0,Fe=T.length;Me<Fe;Me++){const Ae=T[Me];q(Ae,ve),ve+=Ae.length}n.addGroup(oe,i.length/3-oe,1)}function q(oe,ve){let Me=oe.length;for(;--Me>=0;){const Fe=Me;let Ae=Me-1;Ae<0&&(Ae=oe.length-1);for(let tt=0,B=h+p*2;tt<B;tt++){const Q=G*tt,le=G*(tt+1),re=ve+Fe+Q,U=ve+Ae+Q,Oe=ve+Ae+le,Ce=ve+Fe+le;se(re,U,Oe,Ce)}}}function te(oe,ve,Me){l.push(oe),l.push(ve),l.push(Me)}function ue(oe,ve,Me){xe(oe),xe(ve),xe(Me);const Fe=i.length/3,Ae=b.generateTopUV(n,i,Fe-3,Fe-2,Fe-1);qe(Ae[0]),qe(Ae[1]),qe(Ae[2])}function se(oe,ve,Me,Fe){xe(oe),xe(ve),xe(Fe),xe(ve),xe(Me),xe(Fe);const Ae=i.length/3,tt=b.generateSideWallUV(n,i,Ae-6,Ae-3,Ae-2,Ae-1);qe(tt[0]),qe(tt[1]),qe(tt[3]),qe(tt[1]),qe(tt[2]),qe(tt[3])}function xe(oe){i.push(l[oe*3+0]),i.push(l[oe*3+1]),i.push(l[oe*3+2])}function qe(oe){r.push(oe.x),r.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return k0(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new yo[i.type]().fromJSON(i)),new eh(n,e.options)}}const U0={generateTopUV:function(s,e,t,n,i){const r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new Pe(r,a),new Pe(o,l),new Pe(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],g=e[i*3+2],v=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Pe(a,1-l),new Pe(c,1-u),new Pe(d,1-g),new Pe(v,1-m)]:[new Pe(o,1-l),new Pe(h,1-u),new Pe(f,1-g),new Pe(p,1-m)]}};function k0(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class th extends Ut{constructor(e=[new Pe(0,-.5),new Pe(.5,0),new Pe(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=dt(i,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/t,u=new J,d=new Pe,f=new J,g=new J,v=new J;let p=0,m=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:p=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,f.x=m*1,f.y=-p,f.z=m*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:p=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let b=0;b<=t;b++){const M=n+b*h*i,x=Math.sin(M),S=Math.cos(M);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*x,u.y=e[w].y,u.z=e[w].x*S,a.push(u.x,u.y,u.z),d.x=b/t,d.y=w/(e.length-1),o.push(d.x,d.y);const _=l[3*w+0]*x,y=l[3*w+1],A=l[3*w+0]*S;c.push(_,y,A)}}for(let b=0;b<t;b++)for(let M=0;M<e.length-1;M++){const x=M+b*e.length,S=x,w=x+e.length,_=x+e.length+1,y=x+1;r.push(S,w,y),r.push(_,y,w)}this.setIndex(r),this.setAttribute("position",new mt(a,3)),this.setAttribute("uv",new mt(o,2)),this.setAttribute("normal",new mt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new th(e.points,e.segments,e.phiStart,e.phiLength)}}class gn extends Ut{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,f=[],g=[],v=[],p=[];for(let m=0;m<h;m++){const b=m*d-a;for(let M=0;M<c;M++){const x=M*u-r;g.push(x,-b,0),v.push(0,0,1),p.push(M/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){const M=b+c*m,x=b+c*(m+1),S=b+1+c*(m+1),w=b+1+c*m;f.push(M,x,w),f.push(x,S,w)}this.setIndex(f),this.setAttribute("position",new mt(g,3)),this.setAttribute("normal",new mt(v,3)),this.setAttribute("uv",new mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ns extends Ut{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new J,d=new J,f=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){const b=[],M=m/n,x=a+M*o,S=e*Math.cos(x),w=Math.sqrt(e*e-S*S);let _=0;m===0&&a===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let y=0;y<=t;y++){const A=y/t,E=i+A*r;u.x=-w*Math.cos(E),u.y=S,u.z=w*Math.sin(E),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),p.push(A+_,1-M),b.push(c++)}h.push(b)}for(let m=0;m<n;m++)for(let b=0;b<t;b++){const M=h[m][b+1],x=h[m][b],S=h[m+1][b],w=h[m+1][b+1];(m!==0||a>0)&&f.push(M,x,w),(m!==n-1||l<Math.PI)&&f.push(x,S,w)}this.setIndex(f),this.setAttribute("position",new mt(g,3)),this.setAttribute("normal",new mt(v,3)),this.setAttribute("uv",new mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ns(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ga extends Ut{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);const l=[],c=[],h=[],u=[],d=new J,f=new J,g=new J;for(let v=0;v<=n;v++){const p=a+v/n*o;for(let m=0;m<=i;m++){const b=m/i*r;f.x=(e+t*Math.cos(p))*Math.cos(b),f.y=(e+t*Math.cos(p))*Math.sin(b),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),d.x=e*Math.cos(b),d.y=e*Math.sin(b),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(m/i),u.push(v/n)}}for(let v=1;v<=n;v++)for(let p=1;p<=i;p++){const m=(i+1)*v+p-1,b=(i+1)*(v-1)+p-1,M=(i+1)*(v-1)+p,x=(i+1)*v+p;l.push(m,b,x),l.push(b,M,x)}this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ga(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class ba extends Ut{constructor(e=new Bf(new J(-1,-1,0),new J(-1,1,0),new J(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new J,l=new J,c=new Pe;let h=new J;const u=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new mt(u,3)),this.setAttribute("normal",new mt(d,3)),this.setAttribute("uv",new mt(f,2));function v(){for(let M=0;M<t;M++)p(M);p(r===!1?t:0),b(),m()}function p(M){h=e.getPointAt(M/t,h);const x=a.normals[M],S=a.binormals[M];for(let w=0;w<=i;w++){const _=w/i*Math.PI*2,y=Math.sin(_),A=-Math.cos(_);l.x=A*x.x+y*S.x,l.y=A*x.y+y*S.y,l.z=A*x.z+y*S.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let M=1;M<=t;M++)for(let x=1;x<=i;x++){const S=(i+1)*(M-1)+(x-1),w=(i+1)*M+(x-1),_=(i+1)*M+x,y=(i+1)*(M-1)+x;g.push(S,w,y),g.push(w,_,y)}}function b(){for(let M=0;M<=t;M++)for(let x=0;x<=i;x++)c.x=M/t,c.y=x/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new ba(new yo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function fr(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];if(nu(i))i.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(nu(i[0])){const r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function An(s){const e={};for(let t=0;t<s.length;t++){const n=fr(s[t]);for(const i in n)e[i]=n[i]}return e}function nu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function O0(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function jf(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}const z0={clone:fr,merge:An};var B0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,G0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Fn extends Ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=B0,this.fragmentShader=G0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fr(e.uniforms),this.uniformsGroups=O0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new st().setHex(i.value);break;case"v2":this.uniforms[n].value=new Pe().fromArray(i.value);break;case"v3":this.uniforms[n].value=new J().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ct().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ct().fromArray(i.value);break;case"m4":this.uniforms[n].value=new et().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class H0 extends Fn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class pr extends Ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new st(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dl,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class mi extends pr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Pe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return dt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new st(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new st(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new st(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ir('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ir('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class V0 extends Ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class W0 extends Ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function cs(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Or(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function q0(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function iu(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function X0(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}class mr{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class j0 extends mr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mh,endingEnd:mh}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case gh:r=e,o=2*t-n;break;case bh:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case gh:a=e,l=2*n-t;break;case bh:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),v=g*g,p=v*g,m=-d*p+2*d*v-d*g,b=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*g+1,M=(-1-f)*p+(1.5+f)*v+.5*g,x=f*p-f*v;for(let S=0;S!==o;++S)r[S]=m*a[h+S]+b*a[c+S]+M*a[l+S]+x*a[u+S];return r}}class K0 extends mr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}}class J0 extends mr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Y0 extends mr{interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){const g=(n-t)/(i-t),v=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*v+a[l+p]*g;return r}const d=o*2,f=e-1;for(let g=0;g!==o;++g){const v=a[c+g],p=a[l+g],m=f*d+g*2,b=u[m],M=u[m+1],x=e*d+g*2,S=h[x],w=h[x+1],_=$0(n,t,b,S,i);r[g]=Kf(_,v,M,w,p)}return r}}function Kf(s,e,t,n,i){const r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function Z0(s,e,t,n,i){const r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function $0(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){const o=Kf(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;const l=Z0(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class gi{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cs(t,this.TimeBufferType),this.values=cs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:cs(e.times,Array),values:cs(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Or(e.settings)&&(n.settings={inTangents:cs(e.settings.inTangents,Array),outTangents:cs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new J0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new K0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new j0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new Y0(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case $r:t=this.InterpolantFactoryMethodDiscrete;break;case Qr:t=this.InterpolantFactoryMethodLinear;break;case Bo:t=this.InterpolantFactoryMethodSmooth;break;case ph:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $e("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $r;case this.InterpolantFactoryMethodLinear:return Qr;case this.InterpolantFactoryMethodSmooth:return Bo;case this.InterpolantFactoryMethodBezier:return ph}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Or(this.settings)&&(su(this.settings.inTangents,e),su(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Or(this.settings)&&(ru(this.settings.inTangents,e),ru(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,i=n.length;let r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){rt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){rt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&mp(i))for(let o=0,l=i.length;o!==l;++o){const c=i[o];if(isNaN(c)){rt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Bo,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{const u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){const v=t[u+g];if(v!==t[d+g]||v!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Or(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}}function su(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function ru(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}gi.prototype.ValueTypeName="";gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=Qr;class gr extends gi{constructor(e,t,n){super(e,t,n)}}gr.prototype.ValueTypeName="bool";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=$r;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;class Jf extends gi{constructor(e,t,n,i){super(e,t,n,i)}}Jf.prototype.ValueTypeName="color";class oa extends gi{constructor(e,t,n,i){super(e,t,n,i)}}oa.prototype.ValueTypeName="number";class Q0 extends mr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t);let c=e*o;for(let h=c+o;c!==h;c+=4)un.slerpFlat(r,0,a,c-o,a,c,l);return r}}class ca extends gi{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Q0(this.times,this.values,this.getValueSize(),e)}}ca.prototype.ValueTypeName="quaternion";ca.prototype.InterpolantFactoryMethodSmooth=void 0;class br extends gi{constructor(e,t,n){super(e,t,n)}}br.prototype.ValueTypeName="string";br.prototype.ValueBufferType=Array;br.prototype.DefaultInterpolation=$r;br.prototype.InterpolantFactoryMethodLinear=void 0;br.prototype.InterpolantFactoryMethodSmooth=void 0;class So extends gi{constructor(e,t,n,i){super(e,t,n,i)}}So.prototype.ValueTypeName="vector";class em{constructor(e="",t=-1,n=[],i=ip){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=di(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(nm(n[a]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(gi.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const h=q0(l);l=iu(l,1,h),c=iu(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new oa(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(c)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function tm(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return oa;case"vector":case"vector2":case"vector3":case"vector4":return So;case"color":return Jf;case"quaternion":return ca;case"bool":case"boolean":return gr;case"string":return br}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function nm(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=tm(s.type);if(s.times===void 0){const n=[],i=[];X0(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Or(s.settings)&&(t.settings={inTangents:cs(s.settings.inTangents,Float32Array),outTangents:cs(s.settings.outTangents,Float32Array)}),t}const qi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(au(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!au(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function au(s){try{const e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class im{constructor(e,t,n){const i=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const sm=new im;class xr{constructor(e){this.manager=e!==void 0?e:sm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}xr.DEFAULT_MATERIAL_NAME="__DEFAULT";const Gi={};class rm extends Error{constructor(e,t){super(e),this.response=t}}class Yf extends xr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=qi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Gi[e]!==void 0){Gi[e].push({onLoad:t,onProgress:n,onError:i});return}Gi[e]=[],Gi[e].push({onLoad:t,onProgress:n,onError:i});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&$e("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Gi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0;let v=0;const p=new ReadableStream({start(m){b();function b(){u.read().then(({done:M,value:x})=>{if(M)m.close();else{v+=x.byteLength;const S=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:f});for(let w=0,_=h.length;w<_;w++){const y=h[w];y.onProgress&&y.onProgress(S)}m.enqueue(x),b()}},M=>{m.error(M)})}}});return new Response(p)}else throw new rm(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{qi.add(`file:${e}`,c);const h=Gi[e];delete Gi[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=Gi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Gi[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Xs=new WeakMap;class am extends xr{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=qi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Xs.get(a);u===void 0&&(u=[],Xs.set(a,u)),u.push({onLoad:t,onError:i})}return a}const o=ta("img");function l(){h(),t&&t(this);const u=Xs.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}Xs.delete(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),qi.remove(`image:${e}`);const d=Xs.get(this)||[];for(let f=0;f<d.length;f++){const g=d[f];g.onError&&g.onError(u)}Xs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),qi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class Zf extends xr{constructor(e){super(e)}load(e,t,n,i){const r=new tn,a=new am(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class Do extends Bt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new st(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class $f extends Do{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new st(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const pc=new et,ou=new J,cu=new J;class nh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new na,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;ou.setFromMatrixPosition(e.matrixWorld),t.position.copy(ou),cu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){pc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(pc,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===ea||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(pc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Xa=new J,ja=new un,xi=new J;class No extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Xa,ja,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xa,ja,xi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Xa,ja,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xa,ja,xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ns=new J,lu=new Pe,hu=new Pe;class $t extends No{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Vr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hr*2*Math.atan(Math.tan(Vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ns.x,ns.y).multiplyScalar(-e/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-e/ns.z)}getViewSize(e,t){return this.getViewBounds(e,lu,hu),t.subVectors(hu,lu)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Vr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class om extends nh{constructor(){super(new $t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=hr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Qf extends Do{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new om}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class cm extends nh{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0}}class wo extends Do{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new cm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class la extends No{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class lm extends nh{constructor(){super(new la(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class xl extends Do{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new lm}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class jr{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const mc=new WeakMap;class hm extends xr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&$e("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&$e("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=qi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{mc.has(a)===!0?(i&&i(mc.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return qi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),mc.set(l,c),qi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});qi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const js=-90,Ks=1;class vl extends Bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new $t(js,Ks,e,t);i.layers=this.layers,this.add(i);const r=new $t(js,Ks,e,t);r.layers=this.layers,this.add(r);const a=new $t(js,Ks,e,t);a.layers=this.layers,this.add(a);const o=new $t(js,Ks,e,t);o.layers=this.layers,this.add(o);const l=new $t(js,Ks,e,t);l.layers=this.layers,this.add(l);const c=new $t(js,Ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===ui)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ea)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class um extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const ih="\\[\\]\\.:\\/",fm=new RegExp("["+ih+"]","g"),sh="[^"+ih+"]",dm="[^"+ih.replace("\\.","")+"]",pm=/((?:WC+[\/:])*)/.source.replace("WC",sh),mm=/(WCOD+)?/.source.replace("WCOD",dm),gm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sh),bm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sh),xm=new RegExp("^"+pm+mm+gm+bm+"$"),vm=["material","materials","bones","map"];class _m{constructor(e,t,n){const i=n||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Pt{constructor(e,t,n){this.path=t,this.parsedPath=n||Pt.parseTrackName(t),this.node=Pt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Pt.Composite(e,t,n):new Pt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(fm,"")}static parseTrackName(e){const t=xm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);vm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=Pt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[i];if(a===void 0){const c=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Pt.Composite=_m;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function uu(s,e,t,n){const i=Mm(n);switch(t){case pf:return s*e;case Ol:return s*e/i.components*i.byteLength;case zl:return s*e/i.components*i.byteLength;case Ls:return s*e*2/i.components*i.byteLength;case Bl:return s*e*2/i.components*i.byteLength;case mf:return s*e*3/i.components*i.byteLength;case $n:return s*e*4/i.components*i.byteLength;case Gl:return s*e*4/i.components*i.byteLength;case no:case io:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case so:case ro:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case kc:case zc:return Math.max(s,16)*Math.max(e,8)/4;case Uc:case Oc:return Math.max(s,8)*Math.max(e,8)/2;case Bc:case Gc:case Vc:case Wc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Hc:case po:case qc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Xc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case jc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Kc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Yc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Zc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case $c:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Qc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case el:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case tl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case nl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case il:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case sl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case rl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case al:case ol:case cl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case ll:case hl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case mo:case ul:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Mm(s){switch(s){case In:case hf:return{byteLength:1,components:1};case Zr:case uf:case ti:return{byteLength:2,components:1};case Ul:case kl:return{byteLength:2,components:4};case fi:case Fl:case Zn:return{byteLength:4,components:1};case ff:case df:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Il}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Il);function ed(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function ym(s){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var Sm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wm=`#ifdef USE_ALPHAHASH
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
#endif`,Em=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Am=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pm=`#ifdef USE_AOMAP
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
#endif`,Cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lm=`#ifdef USE_BATCHING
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
#endif`,Dm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Im=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Um=`#ifdef USE_IRIDESCENCE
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
#endif`,km=`#ifdef USE_BUMPMAP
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
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xm=`#define PI 3.141592653589793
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
} // validated`,jm=`vec3 transformedNormal = objectNormal;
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
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ym=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$m="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e1=`#ifdef USE_ENVMAP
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
#endif`,t1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,n1=`#ifdef USE_ENVMAP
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
#endif`,i1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,s1=`#ifdef USE_ENVMAP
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
#endif`,r1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,a1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,o1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,c1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l1=`#ifdef USE_GRADIENTMAP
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
}`,h1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,d1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,p1=`#ifdef USE_ENVMAP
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
#endif`,m1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,b1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,x1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v1=`PhysicalMaterial material;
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
#endif`,_1=`uniform sampler2D dfgLUT;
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
}`,M1=`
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
#endif`,y1=`#if defined( RE_IndirectDiffuse )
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
#endif`,S1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,E1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,P1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,D1=`#if defined( USE_POINTS_UV )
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
#endif`,N1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,I1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,F1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,U1=`#if defined( USE_MORPHCOLORS )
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
#endif`,k1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O1=`#ifdef USE_MORPHTARGETS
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
#endif`,z1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,G1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,H1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,q1=`#ifdef USE_NORMALMAP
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
#endif`,X1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,j1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,K1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Y1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Z1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Q1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ng=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ig=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ag=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,og=`float getShadowMask() {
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
}`,cg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lg=`#ifdef USE_SKINNING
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
#endif`,hg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ug=`#ifdef USE_SKINNING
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
#endif`,fg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gg=`#ifdef USE_TRANSMISSION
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
#endif`,bg=`#ifdef USE_TRANSMISSION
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
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const yg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sg=`uniform sampler2D t2D;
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
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eg=`uniform float backgroundBlurriness;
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`#include <common>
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
}`,Pg=`#if DEPTH_PACKING == 3200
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
}`,Cg=`#define DISTANCE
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
}`,Lg=`#define DISTANCE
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ng=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ig=`uniform float scale;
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
}`,Fg=`uniform vec3 diffuse;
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
}`,Ug=`#include <common>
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
}`,kg=`uniform vec3 diffuse;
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
}`,Og=`#define LAMBERT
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
}`,zg=`#define LAMBERT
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
}`,Bg=`#define MATCAP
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
}`,Gg=`#define MATCAP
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
}`,Hg=`#define NORMAL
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
}`,Vg=`#define NORMAL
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
}`,Wg=`#define PHONG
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
}`,qg=`#define PHONG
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
}`,Xg=`#define STANDARD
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
}`,jg=`#define STANDARD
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
}`,Kg=`#define TOON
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
}`,Jg=`#define TOON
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
}`,Yg=`uniform float size;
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
}`,Zg=`uniform vec3 diffuse;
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
}`,$g=`#include <common>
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
}`,Qg=`uniform vec3 color;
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
}`,e2=`uniform float rotation;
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
}`,t2=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:Sm,alphahash_pars_fragment:wm,alphamap_fragment:Em,alphamap_pars_fragment:Tm,alphatest_fragment:Am,alphatest_pars_fragment:Rm,aomap_fragment:Pm,aomap_pars_fragment:Cm,batching_pars_vertex:Lm,batching_vertex:Dm,begin_vertex:Nm,beginnormal_vertex:Im,bsdfs:Fm,iridescence_fragment:Um,bumpmap_pars_fragment:km,clipping_planes_fragment:Om,clipping_planes_pars_fragment:zm,clipping_planes_pars_vertex:Bm,clipping_planes_vertex:Gm,color_fragment:Hm,color_pars_fragment:Vm,color_pars_vertex:Wm,color_vertex:qm,common:Xm,defaultnormal_vertex:jm,displacementmap_pars_vertex:Km,displacementmap_vertex:Jm,emissivemap_fragment:Ym,emissivemap_pars_fragment:Zm,colorspace_fragment:$m,colorspace_pars_fragment:Qm,envmap_fragment:e1,envmap_common_pars_fragment:t1,envmap_pars_fragment:n1,envmap_pars_vertex:i1,envmap_physical_pars_fragment:p1,envmap_vertex:s1,fog_vertex:r1,fog_pars_vertex:a1,fog_fragment:o1,fog_pars_fragment:c1,gradientmap_pars_fragment:l1,lightmap_pars_fragment:h1,lights_lambert_fragment:u1,lights_lambert_pars_fragment:f1,lights_pars_begin:d1,lights_toon_fragment:m1,lights_toon_pars_fragment:g1,lights_phong_fragment:b1,lights_phong_pars_fragment:x1,lights_physical_fragment:v1,lights_physical_pars_fragment:_1,lights_fragment_begin:M1,lights_fragment_maps:y1,lights_fragment_end:S1,lightprobes_pars_fragment:w1,logdepthbuf_fragment:E1,logdepthbuf_pars_fragment:T1,logdepthbuf_pars_vertex:A1,logdepthbuf_vertex:R1,map_fragment:P1,map_pars_fragment:C1,map_particle_fragment:L1,map_particle_pars_fragment:D1,metalnessmap_fragment:N1,metalnessmap_pars_fragment:I1,morphinstance_vertex:F1,morphcolor_vertex:U1,morphnormal_vertex:k1,morphtarget_pars_vertex:O1,morphtarget_vertex:z1,normal_fragment_begin:B1,normal_fragment_maps:G1,normal_pars_fragment:H1,normal_pars_vertex:V1,normal_vertex:W1,normalmap_pars_fragment:q1,clearcoat_normal_fragment_begin:X1,clearcoat_normal_fragment_maps:j1,clearcoat_pars_fragment:K1,iridescence_pars_fragment:J1,opaque_fragment:Y1,packing:Z1,premultiplied_alpha_fragment:$1,project_vertex:Q1,dithering_fragment:eg,dithering_pars_fragment:tg,roughnessmap_fragment:ng,roughnessmap_pars_fragment:ig,shadowmap_pars_fragment:sg,shadowmap_pars_vertex:rg,shadowmap_vertex:ag,shadowmask_pars_fragment:og,skinbase_vertex:cg,skinning_pars_vertex:lg,skinning_vertex:hg,skinnormal_vertex:ug,specularmap_fragment:fg,specularmap_pars_fragment:dg,tonemapping_fragment:pg,tonemapping_pars_fragment:mg,transmission_fragment:gg,transmission_pars_fragment:bg,uv_pars_fragment:xg,uv_pars_vertex:vg,uv_vertex:_g,worldpos_vertex:Mg,background_vert:yg,background_frag:Sg,backgroundCube_vert:wg,backgroundCube_frag:Eg,cube_vert:Tg,cube_frag:Ag,depth_vert:Rg,depth_frag:Pg,distance_vert:Cg,distance_frag:Lg,equirect_vert:Dg,equirect_frag:Ng,linedashed_vert:Ig,linedashed_frag:Fg,meshbasic_vert:Ug,meshbasic_frag:kg,meshlambert_vert:Og,meshlambert_frag:zg,meshmatcap_vert:Bg,meshmatcap_frag:Gg,meshnormal_vert:Hg,meshnormal_frag:Vg,meshphong_vert:Wg,meshphong_frag:qg,meshphysical_vert:Xg,meshphysical_frag:jg,meshtoon_vert:Kg,meshtoon_frag:Jg,points_vert:Yg,points_frag:Zg,shadow_vert:$g,shadow_frag:Qg,sprite_vert:e2,sprite_frag:t2},ze={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},yi={basic:{uniforms:An([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:An([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new st(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:An([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:An([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:An([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new st(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:An([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:An([ze.points,ze.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:An([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:An([ze.common,ze.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:An([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:An([ze.sprite,ze.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:An([ze.common,ze.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:An([ze.lights,ze.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};yi.physical={uniforms:An([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};const Ka={r:0,b:0,g:0},n2=new et,td=new ct;td.set(-1,0,0,0,1,0,0,0,1);function i2(s,e,t,n,i,r){const a=new st(0);let o=i===!0?0:1,l,c,h=null,u=0,d=null;function f(b){let M=b.isScene===!0?b.background:null;if(M&&M.isTexture){const x=b.backgroundBlurriness>0;M=e.get(M,x)}return M}function g(b){let M=!1;const x=f(b);x===null?p(a,o):x&&x.isColor&&(p(x,1),M=!0);const S=s.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(b,M){const x=f(M);x&&x.isCubeTexture?(c===void 0&&(c=new sn(new Yi(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:fr(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(n2.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(td),c.material.toneMapped=gt.getTransfer(x.colorSpace)!==Rt,(h!==x||u!==x.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new sn(new gn(2,2),new Fn({name:"BackgroundMaterial",uniforms:fr(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=gt.getTransfer(x.colorSpace)!==Rt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,M){b.getRGB(Ka,jf(s)),t.buffers.color.setClear(Ka.r,Ka.g,Ka.b,M,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),o=M,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,p(a,o)},render:g,addToRenderList:v,dispose:m}}function s2(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,a=!1;function o(T,L,H,D,X){let I=!1;const G=u(T,D,H,L);r!==G&&(r=G,c(r.object)),I=f(T,D,H,X),I&&g(T,D,H,X),X!==null&&e.update(X,s.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,x(T,L,H,D),X!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return s.createVertexArray()}function c(T){return s.bindVertexArray(T)}function h(T){return s.deleteVertexArray(T)}function u(T,L,H,D){const X=D.wireframe===!0;let I=n[L.id];I===void 0&&(I={},n[L.id]=I);const G=T.isInstancedMesh===!0?T.id:0;let O=I[G];O===void 0&&(O={},I[G]=O);let C=O[H.id];C===void 0&&(C={},O[H.id]=C);let N=C[X];return N===void 0&&(N=d(l()),C[X]=N),N}function d(T){const L=[],H=[],D=[];for(let X=0;X<t;X++)L[X]=0,H[X]=0,D[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:H,attributeDivisors:D,object:T,attributes:{},index:null}}function f(T,L,H,D){const X=r.attributes,I=L.attributes;let G=0;const O=H.getAttributes();for(const C in O)if(O[C].location>=0){const z=X[C];let W=I[C];if(W===void 0&&(C==="instanceMatrix"&&T.instanceMatrix&&(W=T.instanceMatrix),C==="instanceColor"&&T.instanceColor&&(W=T.instanceColor)),z===void 0||z.attribute!==W||W&&z.data!==W.data)return!0;G++}return r.attributesNum!==G||r.index!==D}function g(T,L,H,D){const X={},I=L.attributes;let G=0;const O=H.getAttributes();for(const C in O)if(O[C].location>=0){let z=I[C];z===void 0&&(C==="instanceMatrix"&&T.instanceMatrix&&(z=T.instanceMatrix),C==="instanceColor"&&T.instanceColor&&(z=T.instanceColor));const W={};W.attribute=z,z&&z.data&&(W.data=z.data),X[C]=W,G++}r.attributes=X,r.attributesNum=G,r.index=D}function v(){const T=r.newAttributes;for(let L=0,H=T.length;L<H;L++)T[L]=0}function p(T){m(T,0)}function m(T,L){const H=r.newAttributes,D=r.enabledAttributes,X=r.attributeDivisors;H[T]=1,D[T]===0&&(s.enableVertexAttribArray(T),D[T]=1),X[T]!==L&&(s.vertexAttribDivisor(T,L),X[T]=L)}function b(){const T=r.newAttributes,L=r.enabledAttributes;for(let H=0,D=L.length;H<D;H++)L[H]!==T[H]&&(s.disableVertexAttribArray(H),L[H]=0)}function M(T,L,H,D,X,I,G){G===!0?s.vertexAttribIPointer(T,L,H,X,I):s.vertexAttribPointer(T,L,H,D,X,I)}function x(T,L,H,D){v();const X=D.attributes,I=H.getAttributes(),G=L.defaultAttributeValues;for(const O in I){const C=I[O];if(C.location>=0){let N=X[O];if(N===void 0&&(O==="instanceMatrix"&&T.instanceMatrix&&(N=T.instanceMatrix),O==="instanceColor"&&T.instanceColor&&(N=T.instanceColor)),N!==void 0){const z=N.normalized,W=N.itemSize,ee=e.get(N);if(ee===void 0)continue;const K=ee.buffer,$=ee.type,k=ee.bytesPerElement,V=$===s.INT||$===s.UNSIGNED_INT||N.gpuType===Fl;if(N.isInterleavedBufferAttribute){const q=N.data,te=q.isInterleavedBuffer===!0?q.stride:q.itemSize,ue=N.offset;if(q.isInstancedInterleavedBuffer||q.isInstancedBufferAttribute){for(let se=0;se<C.locationSize;se++)m(C.location+se,q.meshPerAttribute);T.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let se=0;se<C.locationSize;se++)p(C.location+se);s.bindBuffer(s.ARRAY_BUFFER,K);for(let se=0;se<C.locationSize;se++)M(C.location+se,W/C.locationSize,$,z,te*k,(ue+W/C.locationSize*se)*k,V)}else{if(N.isInstancedBufferAttribute){for(let q=0;q<C.locationSize;q++)m(C.location+q,N.meshPerAttribute);T.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let q=0;q<C.locationSize;q++)p(C.location+q);s.bindBuffer(s.ARRAY_BUFFER,K);for(let q=0;q<C.locationSize;q++)M(C.location+q,W/C.locationSize,$,z,W*k,W/C.locationSize*q*k,V)}}else if(G!==void 0){const z=G[O];if(z!==void 0)switch(z.length){case 2:s.vertexAttrib2fv(C.location,z);break;case 3:s.vertexAttrib3fv(C.location,z);break;case 4:s.vertexAttrib4fv(C.location,z);break;default:s.vertexAttrib1fv(C.location,z)}}}}b()}function S(){A();for(const T in n){const L=n[T];for(const H in L){const D=L[H];for(const X in D){const I=D[X];for(const G in I)h(I[G].object),delete I[G];delete D[X]}}delete n[T]}}function w(T){if(n[T.id]===void 0)return;const L=n[T.id];for(const H in L){const D=L[H];for(const X in D){const I=D[X];for(const G in I)h(I[G].object),delete I[G];delete D[X]}}delete n[T.id]}function _(T){for(const L in n){const H=n[L];for(const D in H){const X=H[D];if(X[T.id]===void 0)continue;const I=X[T.id];for(const G in I)h(I[G].object),delete I[G];delete X[T.id]}}}function y(T){for(const L in n){const H=n[L],D=T.isInstancedMesh===!0?T.id:0,X=H[D];if(X!==void 0){for(const I in X){const G=X[I];for(const O in G)h(G[O].object),delete G[O];delete X[I]}delete H[D],Object.keys(H).length===0&&delete n[L]}}}function A(){E(),a=!0,r!==i&&(r=i,c(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:A,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:p,disableUnusedAttributes:b}}function r2(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function a2(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(_){return!(_!==$n&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const y=_===ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==In&&_!==Zn&&!y&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&($e("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:x,maxSamples:S,samples:w}}function o2(s){const e=this;let t=null,n=0,i=!1,r=!1;const a=new os,o=new ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=s.get(u);if(!i||g===null||g.length===0||r&&!p)r?h(null):c();else{const b=r?0:n,M=b*4;let x=m.clippingState||null;l.value=x,x=h(g,d,M,f);for(let S=0;S!==M;++S)x[S]=t[S];m.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const m=f+v*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,x=f;M!==v;++M,x+=4)a.copy(u[M]).applyMatrix4(b,o),a.normal.toArray(p,x),p[x+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}class rh extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new If(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Yi(5,5,5),r=new Fn({name:"CubemapFromEquirect",uniforms:fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Un,blending:nr});r.uniforms.tEquirect.value=t;const a=new sn(i,r),o=t.minFilter;return t.minFilter===Ai&&(t.minFilter=Jt),new vl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}}const fu=256,c2=3,l2=20,nd=256,id=16,h2=3,u2=new J,f2=new st;class Eo{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new vl(1,10,null),this._boxMesh=new sn(new Yi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){const{size:a=256,position:o=u2}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(f2));const p=new vl(n,i,h);return p.position.copy(o),p.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(fu,yf(e))}_fromTexture(e,t){e.mapping===cr||e.mapping===Yr?this._setSize(e.image.length===0?fu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=du(e,!1,!1),n=Math.log2(e)-c2;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=du(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===cr||e.mapping===Yr?(this._cubemapMaterial===null&&(this._cubemapMaterial=mu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=d2(),this._integrationMaterial=p2());const t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/id);for(let a=0;a<=n;a++){const o=Eo.lodToRoughness(a,n);if(a>n-h2)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(nd*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=m2());const n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}}function du(s,e,t){return new rh(s,{minFilter:Ai,generateMipmaps:e,type:ti,colorSpace:kn,depthBuffer:t})}function xa(s,e,t){return new Fn({name:s,uniforms:e,vertexShader:ft.cube_vert,fragmentShader:t,side:Un,blending:nr,depthTest:!1,depthWrite:!1})}function d2(){return xa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nd}u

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
	`)}function p2(){return xa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:id}},`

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
	`)}function m2(){return xa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${l2}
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
	`)}function pu(){return xa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function mu(){return xa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function g2(s){let e=new WeakMap,t=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){const f=d.mapping;if(f===Oo||f===zo)if(e.has(d)){const g=e.get(d).texture;return o(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const v=new rh(g.height);return v.fromEquirectangularTexture(s,d),e.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,g=f===Oo||f===zo,v=f===cr||f===Yr;if(g||v){let p=t.get(d);const m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Eo(s)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{const b=d.image;return g&&b&&b.height>0||v&&b&&l(b)?(n===null&&(n=new Eo(s)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===Oo?d.mapping=cr:f===zo&&(d.mapping=Yr),d}function l(d){let f=0;const g=6;for(let v=0;v<g;v++)d[v]!==void 0&&f++;return f===g}function c(d){const f=d.target;f.removeEventListener("dispose",c);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(d){const f=d.target;f.removeEventListener("dispose",h);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function b2(s){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&ir("WebGLRenderer: "+n+" extension not supported."),i}}}function x2(s,e,t,n){const i={},r=new WeakMap,a=new FinalizationRegistry(g=>delete i[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete i[g.id],a.unregister(g);const v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,v){return i[v.id]!==void 0||(v.addEventListener("dispose",o),i[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(g){const v=g.attributes;for(const p in v)e.update(v[p],s.ARRAY_BUFFER)}function u(g){const v=g.index,p=g.attributes.position;let m=0;if(p===void 0)return;const b=v!==null?v.array.length:p.array.length/3-1,M=p.count>=65535?Rf:Af,x=new M(Math.ceil(b/3)*6,1),S=x.array;if(v!==null){const _=v.array;m=v.version;for(let y=0,A=0;y<b;y+=3){const E=_[y+0],T=_[y+1],L=_[y+2];S[A++]=E,S[A++]=T,S[A++]=T,S[A++]=L,S[A++]=L,S[A++]=E}}else{m=p.version;for(let _=0,y=0;_<b;_+=3){const A=_+0,E=_+1,T=_+2;S[y++]=A,S[y++]=E,S[y++]=E,S[y++]=T,S[y++]=T,S[y++]=A}}x.version=m;const w=r.get(g);w&&e.remove(w),r.set(g,x)}function d(g){const v=r.get(g);if(v){const p=g.index;p!==null&&v.version<p.version&&u(g)}else u(g);return r.get(g)}function f(){for(const g in i){const v=i[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function v2(s,e,t){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let v=0;for(let p=0;p<f;p++)v+=d[p];t.update(v,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function _2(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:rt("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function M2(s,e,t){const n=new WeakMap,i=new Ct;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let A=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let M=0;f===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let x=o.attributes.position.count*M,S=1;x>e.maxTextureSize&&(S=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const w=new Float32Array(x*S*4*u),_=new Sf(w,x,S,u);_.type=Zn,_.needsUpdate=!0;const y=M*4;for(let E=0;E<u;E++){const T=p[E],L=m[E],H=b[E],D=x*S*4*E;for(let X=0;X<T.count;X++){const I=X*y;f===!0&&(i.fromBufferAttribute(T,X),w[D+I+0]=i.x,w[D+I+1]=i.y,w[D+I+2]=i.z,w[D+I+3]=0),g===!0&&(i.fromBufferAttribute(L,X),w[D+I+4]=i.x,w[D+I+5]=i.y,w[D+I+6]=i.z,w[D+I+7]=0),v===!0&&(i.fromBufferAttribute(H,X),w[D+I+8]=i.x,w[D+I+9]=i.y,w[D+I+10]=i.z,w[D+I+11]=H.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new Pe(x,S)},n.set(o,d),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function y2(s,e,t,n,i){let r=new WeakMap;function a(c){const h=i.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const S2={[ef]:"LINEAR_TONE_MAPPING",[tf]:"REINHARD_TONE_MAPPING",[nf]:"CINEON_TONE_MAPPING",[sf]:"ACES_FILMIC_TONE_MAPPING",[af]:"AGX_TONE_MAPPING",[of]:"NEUTRAL_TONE_MAPPING",[rf]:"CUSTOM_TONE_MAPPING"};function w2(s,e,t,n,i,r){const a=new Pn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Ut;h.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new mt([0,2,0,0,2,0],2));const u=new H0({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new sn(h,u),f=new la(-1,1,1,-1,0,1);let g=null,v=null,p=!1,m,b=null,M=[],x=!1;this.setSize=function(S,w){a.setSize(S,w),o!==null&&o.setSize(S,w),l!==null&&l.setSize(S,w);for(let _=0;_<M.length;_++){const y=M[_];y.setSize&&y.setSize(S,w)}},this.setEffects=function(S){M=S,x=M.length>0&&M[0].isRenderPass===!0;const w=a.width,_=a.height;M.length>0&&o===null&&(o=new Pn(w,_,{type:ti,depthBuffer:!1,stencilBuffer:!1}),l=new Pn(w,_,{type:ti,depthBuffer:!1,stencilBuffer:!1}));const y=i===!0&&M.some(A=>A.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&c===null&&(c=new Ji(w,_),r===!0&&(c.format=us,c.type=lr)),a.dispose(),a.depthTexture=y?c:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let A=0;A<M.length;A++){const E=M[A];E.setSize&&E.setSize(w,_),y&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(S,w){if(p||S.toneMapping===ji&&M.length===0)return!1;if(b=w,w!==null){const _=w.width,y=w.height;(a.width!==_||a.height!==y)&&this.setSize(_,y)}return x===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=ji,!0},this.hasRenderPass=function(){return x},this.end=function(S,w){S.toneMapping=m,p=!0;let _=a,y=o;for(let A=0;A<M.length;A++){const E=M[A];E.enabled!==!1&&(E.render(S,y,_,w),E.needsSwap!==!1&&(_=y,y=y===o?l:o))}if(g!==S.outputColorSpace||v!==S.toneMapping){g=S.outputColorSpace,v=S.toneMapping,u.defines={},gt.getTransfer(g)===Rt&&(u.defines.SRGB_TRANSFER="");const A=S2[v];A&&(u.defines[A]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,S.setRenderTarget(b),S.render(d,f),b=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const sd=new tn,rd=new Ji(1,1),ad=new Ff(1),od=new Sf,cd=new wf,ld=new If,gu=[],bu=[],xu=new Float32Array(16),vu=new Float32Array(9),_u=new Float32Array(4);function vr(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=gu[i];if(r===void 0&&(r=new Float32Array(i),gu[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function rn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function an(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Io(s,e){let t=bu[e];t===void 0&&(t=new Int32Array(e),bu[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function E2(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function T2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;s.uniform2fv(this.addr,e),an(t,e)}}function A2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;s.uniform3fv(this.addr,e),an(t,e)}}function R2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;s.uniform4fv(this.addr,e),an(t,e)}}function P2(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(rn(t,n))return;_u.set(n),s.uniformMatrix2fv(this.addr,!1,_u),an(t,n)}}function C2(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(rn(t,n))return;vu.set(n),s.uniformMatrix3fv(this.addr,!1,vu),an(t,n)}}function L2(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(rn(t,n))return;xu.set(n),s.uniformMatrix4fv(this.addr,!1,xu),an(t,n)}}function D2(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function N2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;s.uniform2iv(this.addr,e),an(t,e)}}function I2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;s.uniform3iv(this.addr,e),an(t,e)}}function F2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;s.uniform4iv(this.addr,e),an(t,e)}}function U2(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function k2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;s.uniform2uiv(this.addr,e),an(t,e)}}function O2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;s.uniform3uiv(this.addr,e),an(t,e)}}function z2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;s.uniform4uiv(this.addr,e),an(t,e)}}function Fo(s){return s.version===0&&(s.compareFunction=vf,s.needsUpdate=!0),s}function B2(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Fo(rd):r=sd,t.setTexture2D(e||r,i)}function G2(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||cd,i)}function H2(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Fo(ad):r=ld,t.setTextureCube(e||r,i)}function V2(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||od,i)}function W2(s){switch(s){case 5126:return E2;case 35664:return T2;case 35665:return A2;case 35666:return R2;case 35674:return P2;case 35675:return C2;case 35676:return L2;case 5124:case 35670:return D2;case 35667:case 35671:return N2;case 35668:case 35672:return I2;case 35669:case 35673:return F2;case 5125:return U2;case 36294:return k2;case 36295:return O2;case 36296:return z2;case 35678:case 36198:case 36298:case 36306:case 35682:return B2;case 35679:case 36299:case 36307:return G2;case 35680:case 36300:case 36308:case 36293:return H2;case 36289:case 36303:case 36311:case 36292:return V2}}function q2(s,e){s.uniform1fv(this.addr,e)}function X2(s,e){const t=vr(e,this.size,2);s.uniform2fv(this.addr,t)}function j2(s,e){const t=vr(e,this.size,3);s.uniform3fv(this.addr,t)}function K2(s,e){const t=vr(e,this.size,4);s.uniform4fv(this.addr,t)}function J2(s,e){const t=vr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Y2(s,e){const t=vr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Z2(s,e){const t=vr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function $2(s,e){s.uniform1iv(this.addr,e)}function Q2(s,e){s.uniform2iv(this.addr,e)}function eb(s,e){s.uniform3iv(this.addr,e)}function tb(s,e){s.uniform4iv(this.addr,e)}function nb(s,e){s.uniform1uiv(this.addr,e)}function ib(s,e){s.uniform2uiv(this.addr,e)}function sb(s,e){s.uniform3uiv(this.addr,e)}function rb(s,e){s.uniform4uiv(this.addr,e)}function ab(s,e,t){const n=this.cache,i=e.length,r=Io(t,i);rn(n,r)||(s.uniform1iv(this.addr,r),an(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Fo(rd):a=sd;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function ob(s,e,t){const n=this.cache,i=e.length,r=Io(t,i);rn(n,r)||(s.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||cd,r[a])}function cb(s,e,t){const n=this.cache,i=e.length,r=Io(t,i);rn(n,r)||(s.uniform1iv(this.addr,r),an(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Fo(ad):a=ld;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function lb(s,e,t){const n=this.cache,i=e.length,r=Io(t,i);rn(n,r)||(s.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||od,r[a])}function hb(s){switch(s){case 5126:return q2;case 35664:return X2;case 35665:return j2;case 35666:return K2;case 35674:return J2;case 35675:return Y2;case 35676:return Z2;case 5124:case 35670:return $2;case 35667:case 35671:return Q2;case 35668:case 35672:return eb;case 35669:case 35673:return tb;case 5125:return nb;case 36294:return ib;case 36295:return sb;case 36296:return rb;case 35678:case 36198:case 36298:case 36306:case 35682:return ab;case 35679:case 36299:case 36307:return ob;case 35680:case 36300:case 36308:case 36293:return cb;case 36289:case 36303:case 36311:case 36292:return lb}}class ub{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=W2(t.type)}}class fb{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hb(t.type)}}class db{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(e,t[o.id],n)}}}const gc=/(\w+)(\])?(\[|\.)?/g;function Mu(s,e){s.seq.push(e),s.map[e.id]=e}function pb(s,e,t){const n=s.name,i=n.length;for(gc.lastIndex=0;;){const r=gc.exec(n),a=gc.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Mu(t,c===void 0?new ub(o,s,e):new fb(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new db(o),Mu(t,u)),t=u}}}class ao{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);pb(o,l,this)}const i=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function yu(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const mb=37297;let gb=0;function bb(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Su=new ct;function xb(s){gt._getMatrix(Su,gt.workingColorSpace,s);const e=`mat3( ${Su.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(s)){case go:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function wu(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+bb(s.getShaderSource(e),o)}else return r}function vb(s,e){const t=xb(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const _b={[ef]:"Linear",[tf]:"Reinhard",[nf]:"Cineon",[sf]:"ACESFilmic",[af]:"AgX",[of]:"Neutral",[rf]:"Custom"};function Mb(s,e){const t=_b[e];return t===void 0?($e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ja=new J;function yb(){gt.getLuminanceCoefficients(Ja);const s=Ja.x.toFixed(4),e=Ja.y.toFixed(4),t=Ja.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sb(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zr).join(`
`)}function wb(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Eb(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function zr(s){return s!==""}function Eu(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Tu(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Tb=/^[ \t]*#include +<([\w\d./]+)>/gm;function _l(s){return s.replace(Tb,Ab)}function Ab(s,e){const t=ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return _l(t)}const Rb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Au(s){return s.replace(Rb,Pb)}function Pb(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Ru(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}const Cb={[Gr]:"SHADOWMAP_TYPE_PCF",[Fr]:"SHADOWMAP_TYPE_VSM"};function Lb(s){return Cb[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Db={[Yr]:"ENVMAP_MODE_REFRACTION"};function Nb(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Db[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Ib={[Qu]:"ENVMAP_BLENDING_MULTIPLY",[ep]:"ENVMAP_BLENDING_MIX",[tp]:"ENVMAP_BLENDING_ADD"};function Fb(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Ib[s.combine]||"ENVMAP_BLENDING_NONE"}function Ub(s,e,t,n){const i=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Lb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Nb(t),u=Fb(t),d=Sb(t),f=wb(r),g=i.createProgram();let v,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(zr).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(zr).join(`
`),p.length>0&&(p+=`
`)):(v=[Ru(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zr).join(`
`),p=[Ru(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ji?"#define TONE_MAPPING":"",t.toneMapping!==ji?ft.tonemapping_pars_fragment:"",t.toneMapping!==ji?Mb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,vb("linearToOutputTexel",t.outputColorSpace),yb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zr).join(`
`)),a=_l(a),a=Eu(a,t),a=Tu(a,t),o=_l(o),o=Eu(o,t),o=Tu(o,t),a=Au(a),o=Au(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=m+v+a,M=m+p+o,x=yu(i,i.VERTEX_SHADER,b),S=yu(i,i.FRAGMENT_SHADER,M);i.attachShader(g,x),i.attachShader(g,S),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function w(E){if(s.debug.checkShaderErrors){const T=i.getProgramInfoLog(g)||"",L=i.getShaderInfoLog(x)||"",H=i.getShaderInfoLog(S)||"",D=T.trim(),X=L.trim(),I=H.trim();let G=!0,O=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,x,S);else{const C=wu(i,x,"vertex"),N=wu(i,S,"fragment");rt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+D+`
`+C+`
`+N)}else D!==""?$e("WebGLProgram: Program Info Log:",D):(X===""||I==="")&&(O=!1);O&&(E.diagnostics={runnable:G,programLog:D,vertexShader:{log:X,prefix:v},fragmentShader:{log:I,prefix:p}})}i.deleteShader(x),i.deleteShader(S),_=new ao(i,g),y=Eb(i,g)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(g,mb)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gb++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=S,this}let kb=0;class Ob{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new zb(e),t.set(e,n)),n}}class zb{constructor(e){this.id=kb++,this.code=e,this.usedTimes=0}}function Bb(s){return s===Ls||s===po||s===mo}function Gb(s,e,t,n,i,r){const a=new Ef,o=new Ob,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,y,A,E,T,L){const H=E.fog,D=T.geometry,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,I=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,G=e.get(_.envMap||X,I),O=d[_.type];let C=n.precision;_.precision!==null&&(C=n.getMaxPrecision(_.precision),C!==_.precision&&$e("WebGLProgram.getParameters:",_.precision,"not supported, using",C,"instead."));const N=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,z=N!==void 0?N.length:0;let W=0;D.morphAttributes.position!==void 0&&(W=1),D.morphAttributes.normal!==void 0&&(W=2),D.morphAttributes.color!==void 0&&(W=3);let ee,K,$,k;if(O){const ke=yi[O];ee=ke.vertexShader,K=ke.fragmentShader}else{ee=_.vertexShader,K=_.fragmentShader;const ke=o.getVertexShaderStage(_),wt=o.getFragmentShaderStage(_);o.update(_,ke,wt),$=ke.id,k=wt.id}const V=s.getRenderTarget(),q=s.state.buffers.depth.getReversed(),te=T.isInstancedMesh===!0,ue=T.isBatchedMesh===!0,se=!!_.map,xe=!!_.matcap,qe=!!G,oe=qe&&G.isPMREMTexture===!0,ve=!!_.aoMap,Me=!!_.lightMap,Fe=!!_.bumpMap&&_.wireframe===!1,Ae=!!_.normalMap,tt=!!_.displacementMap,B=!!_.emissiveMap,Q=!!_.metalnessMap,le=!!_.roughnessMap,re=_.anisotropy>0,U=_.clearcoat>0,Oe=_.diffuseRoughness>0,Ce=_.dispersion>0,Ze=_.retroreflectivity>0,be=_.iridescence>0,at=_.sheen>0,De=_.transmission>0,Ve=re&&!!_.anisotropyMap,F=U&&!!_.clearcoatMap,R=U&&!!_.clearcoatNormalMap,ne=U&&!!_.clearcoatRoughnessMap,_e=Oe&&!!_.diffuseRoughnessMap,pe=be&&!!_.iridescenceMap,we=be&&!!_.iridescenceThicknessMap,Le=at&&!!_.sheenColorMap,fe=at&&!!_.sheenRoughnessMap,me=!!_.specularMap,Se=!!_.specularColorMap,j=!!_.specularIntensityMap,ge=De&&!!_.transmissionMap,he=De&&!!_.thicknessMap,Re=!!_.gradientMap,Ee=!!_.alphaMap,Te=_.alphaTest>0,Je=!!_.alphaHash,ht=!!_.extensions;let ye=ji;_.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(ye=s.toneMapping);const Qe=oe?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,lt={shaderID:O,shaderType:_.type,shaderName:_.name,vertexShader:ee,fragmentShader:K,defines:_.defines,customVertexShaderID:$,customFragmentShaderID:k,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:C,batching:ue,batchingColor:ue&&T._colorsTexture!==null,instancing:te,instancingColor:te&&T.instanceColor!==null,instancingMorph:te&&T.morphTexture!==null,outputColorSpace:V===null?s.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:se,matcap:xe,envMap:qe,envMapMode:qe&&G.mapping,envMapPMREM:oe,envMapMaxLod:oe?Qe.length-1:null,envMapSize:oe?Qe[0].width:null,aoMap:ve,lightMap:Me,bumpMap:Fe,normalMap:Ae,displacementMap:tt,emissiveMap:B,normalMapObjectSpace:Ae&&_.normalMapType===ap,normalMapTangentSpace:Ae&&_.normalMapType===dl,packedNormalMap:Ae&&_.normalMapType===dl&&Bb(_.normalMap.format),metalnessMap:Q,roughnessMap:le,anisotropy:re,anisotropyMap:Ve,clearcoat:U,clearcoatMap:F,clearcoatNormalMap:R,clearcoatRoughnessMap:ne,diffuseRoughness:Oe,diffuseRoughnessMap:_e,dispersion:Ce,retroreflection:Ze,iridescence:be,iridescenceMap:pe,iridescenceThicknessMap:we,sheen:at,sheenColorMap:Le,sheenRoughnessMap:fe,specularMap:me,specularColorMap:Se,specularIntensityMap:j,transmission:De,transmissionMap:ge,thicknessMap:he,gradientMap:Re,opaque:_.transparent===!1&&_.blending===Hr&&_.alphaToCoverage===!1,alphaMap:Ee,alphaTest:Te,alphaHash:Je,combine:_.combine,mapUv:se&&f(_.map.channel),aoMapUv:ve&&f(_.aoMap.channel),lightMapUv:Me&&f(_.lightMap.channel),bumpMapUv:Fe&&f(_.bumpMap.channel),normalMapUv:Ae&&f(_.normalMap.channel),displacementMapUv:tt&&f(_.displacementMap.channel),emissiveMapUv:B&&f(_.emissiveMap.channel),metalnessMapUv:Q&&f(_.metalnessMap.channel),roughnessMapUv:le&&f(_.roughnessMap.channel),anisotropyMapUv:Ve&&f(_.anisotropyMap.channel),clearcoatMapUv:F&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:R&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:we&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:fe&&f(_.sheenRoughnessMap.channel),specularMapUv:me&&f(_.specularMap.channel),specularColorMapUv:Se&&f(_.specularColorMap.channel),specularIntensityMapUv:j&&f(_.specularIntensityMap.channel),transmissionMapUv:ge&&f(_.transmissionMap.channel),thicknessMapUv:he&&f(_.thicknessMap.channel),alphaMapUv:Ee&&f(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Ae||re),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!D.attributes.uv&&(se||Ee),fog:!!H,useFog:_.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&Ae===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:q,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:W,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:L.filter(ke=>ke.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:ye,decodeVideoTexture:se&&_.map.isVideoTexture===!0&&gt.getTransfer(_.map.colorSpace)===Rt,decodeVideoTextureEmissive:B&&_.emissiveMap.isVideoTexture===!0&&gt.getTransfer(_.emissiveMap.colorSpace)===Rt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===mn,flipSided:_.side===Un,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ht&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&_.extensions.multiDraw===!0||ue)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return lt.vertexUv1s=l.has(1),lt.vertexUv2s=l.has(2),lt.vertexUv3s=l.has(3),l.clear(),lt}function v(_){const y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(const A in _.defines)y.push(A),y.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(p(y,_),m(y,_),y.push(s.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function p(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapPMREM),_.push(y.envMapMaxLod),_.push(y.envMapSize),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.diffuseRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.numSunLights),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numSunLightShadows),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.numLightProbeGrids),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function m(_,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function b(_){const y=d[_.type];let A;if(y){const E=yi[y];A=z0.clone(E.uniforms)}else A=_.uniforms;return A}function M(_,y){let A=h.get(y);return A!==void 0?++A.usedTimes:(A=new Ub(s,y,_,i),c.push(A),h.set(y,A)),A}function x(_){if(--_.usedTimes===0){const y=c.indexOf(_);c[y]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function S(_){o.remove(_)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:b,acquireProgram:M,releaseProgram:x,releaseShaderCache:S,programs:c,dispose:w}}function Hb(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Vb(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Pu(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Cu(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,v,p,m){let b=s[e];return b===void 0?(b={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:p,group:m},s[e]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=g,b.materialVariant=a(d),b.groupOrder=v,b.renderOrder=d.renderOrder,b.z=p,b.group=m),e++,b}function l(d,f,g,v,p,m,b){b.reversedDepth===!0&&(p=-p);const M=o(d,f,g,v,p,m);g.transmission>0?n.push(M):g.transparent===!0?i.push(M):t.push(M)}function c(d,f,g,v,p,m){const b=o(d,f,g,v,p,m);g.transmission>0?n.unshift(b):g.transparent===!0?i.unshift(b):t.unshift(b)}function h(d,f){t.length>1&&t.sort(d||Vb),n.length>1&&n.sort(f||Pu),i.length>1&&i.sort(f||Pu)}function u(){for(let d=e,f=s.length;d<f;d++){const g=s[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function Wb(){let s=new WeakMap;function e(n,i){const r=s.get(n);let a;return r===void 0?(a=new Cu,s.set(n,[a])):i>=r.length?(a=new Cu,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function qb(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new J,color:new st};break;case"SpotLight":t={position:new J,direction:new J,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new J,halfWidth:new J,halfHeight:new J};break}return s[e.id]=t,t}}}function Xb(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let jb=0;function Kb(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Jb(s){const e=new qb,t=Xb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new J);const i=new J,r=new et,a=new et;function o(c){let h=0,u=0,d=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,b=0,M=0,x=0,S=0,w=0,_=0,y=0,A=0,E=0;c.sort(Kb);for(let L=0,H=c.length;L<H;L++){const D=c[L],X=D.color,I=D.intensity,G=D.distance;let O=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ls?O=D.shadow.map.texture:O=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=X.r*I,u+=X.g*I,d+=X.b*I;else if(D.isLightProbe){for(let C=0;C<9;C++)n.probe[C].addScaledVector(D.sh.coefficients[C],I);E++}else if(D.isSunLight){const C=e.get(D);if(C.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const N=D.shadow,z=t.get(D);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize.copy(N.mapSize).multiply(N.getFrameExtents()),n.sunShadow[g]=z,n.sunShadowMap[g]=O;const W=N.getViewportCount();for(let ee=0;ee<W;ee++)n.sunShadowMatrix[v+ee]=N.getMatrix(ee),n.sunShadowCascade[v+ee]=N._cascadeData[ee];v+=W,g++}n.sun[f]=C,f++}else if(D.isDirectionalLight){const C=e.get(D);if(C.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const N=D.shadow,z=t.get(D);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,n.directionalShadow[p]=z,n.directionalShadowMap[p]=O,n.directionalShadowMatrix[p]=D.shadow.matrix,S++}n.directional[p]=C,p++}else if(D.isSpotLight){const C=e.get(D);C.position.setFromMatrixPosition(D.matrixWorld),C.color.copy(X).multiplyScalar(I),C.distance=G,C.coneCos=Math.cos(D.angle),C.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),C.decay=D.decay,n.spot[b]=C;const N=D.shadow;if(D.map&&(n.spotLightMap[y]=D.map,y++,N.updateMatrices(D),D.castShadow&&A++),n.spotLightMatrix[b]=N.matrix,D.castShadow){const z=t.get(D);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,n.spotShadow[b]=z,n.spotShadowMap[b]=O,_++}b++}else if(D.isRectAreaLight){const C=e.get(D);C.color.copy(X).multiplyScalar(I),C.halfWidth.set(D.width*.5,0,0),C.halfHeight.set(0,D.height*.5,0),n.rectArea[M]=C,M++}else if(D.isPointLight){const C=e.get(D);if(C.color.copy(D.color).multiplyScalar(D.intensity),C.distance=D.distance,C.decay=D.decay,D.castShadow){const N=D.shadow,z=t.get(D);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,z.shadowCameraNear=N.camera.near,z.shadowCameraFar=N.camera.far,n.pointShadow[m]=z,n.pointShadowMap[m]=O,n.pointShadowMatrix[m]=D.shadow.matrix,w++}n.point[m]=C,m++}else if(D.isHemisphereLight){const C=e.get(D);C.skyColor.copy(D.color).multiplyScalar(I),C.groundColor.copy(D.groundColor).multiplyScalar(I),n.hemi[x]=C,x++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const T=n.hash;(T.sunLength!==f||T.directionalLength!==p||T.pointLength!==m||T.spotLength!==b||T.rectAreaLength!==M||T.hemiLength!==x||T.numSunShadows!==g||T.numDirectionalShadows!==S||T.numPointShadows!==w||T.numSpotShadows!==_||T.numSpotMaps!==y||T.numLightProbes!==E)&&(n.sun.length=f,n.directional.length=p,n.spot.length=b,n.rectArea.length=M,n.point.length=m,n.hemi.length=x,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+y-A,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=E,T.sunLength=f,T.directionalLength=p,T.pointLength=m,T.spotLength=b,T.rectAreaLength=M,T.hemiLength=x,T.numSunShadows=g,T.numDirectionalShadows=S,T.numPointShadows=w,T.numSpotShadows=_,T.numSpotMaps=y,T.numLightProbes=E,n.version=jb++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0,p=0;const m=h.matrixWorldInverse;for(let b=0,M=c.length;b<M;b++){const x=c[b];if(x.isSunLight){const S=n.sun[u];S.direction.setFromMatrixPosition(x.matrixWorld),S.direction.transformDirection(m),u++}else if(x.isDirectionalLight){const S=n.directional[d];S.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(m),d++}else if(x.isSpotLight){const S=n.spot[g];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(m),g++}else if(x.isRectAreaLight){const S=n.rectArea[v];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(x.width*.5,0,0),S.halfHeight.set(0,x.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),v++}else if(x.isPointLight){const S=n.point[f];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){const S=n.hemi[p];S.direction.setFromMatrixPosition(x.matrixWorld),S.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function Lu(s){const e=new Jb(s),t=[],n=[],i=[];function r(u){h.camera=u,t.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Yb(s){let e=new WeakMap;function t(i,r=0){const a=e.get(i);let o;return a===void 0?(o=new Lu(s),e.set(i,[o])):r>=a.length?(o=new Lu(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Zb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$b=`uniform sampler2D shadow_pass;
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
}`,Qb=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],ex=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],Du=new et,Pr=new J,bc=new J;function tx(s,e,t){let n=new na;const i=new Pe,r=new Pe,a=new Ct,o=new V0,l=new W0,c={},h=t.maxTextureSize,u={[ps]:Un,[Un]:ps,[mn]:mn},d=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:Zb,fragmentShader:$b}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ut;g.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new sn(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gr;let m=this.type;this.render=function(w,_,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Fd&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gr);const A=s.getRenderTarget(),E=s.getActiveCubeFace(),T=s.getActiveMipmapLevel(),L=s.state;L.setBlending(nr),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const H=m!==this.type;H&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(X=>X.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,X=w.length;D<X;D++){const I=w[D],G=I.shadow;if(G===void 0){$e("WebGLShadowMap:",I,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const O=G.getFrameExtents();i.multiply(O),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/O.x),i.x=r.x*O.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/O.y),i.y=r.y*O.y,G.mapSize.y=r.y));const C=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=C,G.map===null||H===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Fr){if(I.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Pn(i.x,i.y,{format:Ls,type:ti,minFilter:Jt,magFilter:Jt,generateMipmaps:!1}),G.map.texture.name=I.name+".shadowMap",G.map.depthTexture=new Ji(i.x,i.y,Zn),G.map.depthTexture.name=I.name+".shadowMapDepth",G.map.depthTexture.format=ms,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Qt,G.map.depthTexture.magFilter=Qt}else I.isPointLight?(G.map=new rh(i.x),G.map.depthTexture=new Ff(i.x,fi)):(G.map=new Pn(i.x,i.y),G.map.depthTexture=new Ji(i.x,i.y,fi)),G.map.depthTexture.name=I.name+".shadowMap",G.map.depthTexture.format=ms,this.type===Gr?(G.map.depthTexture.compareFunction=C?xf:bf,G.map.depthTexture.minFilter=Jt,G.map.depthTexture.magFilter=Jt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Qt,G.map.depthTexture.magFilter=Qt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==i.x||G.map.height!==i.y)&&G.map.setSize(i.x,i.y);const N=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();I.isPointLight!==!0&&G.updateMatrices(I,y);const z=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:y.layers;for(let W=0;W<N;W++){const ee=G.getCamera(W);if(I.isPointLight){const K=G.camera,$=G.matrix,k=I.distance||K.far;k!==K.far&&(K.far=k,K.updateProjectionMatrix()),Pr.setFromMatrixPosition(I.matrixWorld),K.position.copy(Pr),bc.copy(K.position),bc.add(Qb[W]),K.up.copy(ex[W]),K.lookAt(bc),K.updateMatrixWorld(),$.makeTranslation(-Pr.x,-Pr.y,-Pr.z),Du.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Du,K.coordinateSystem,K.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,W),s.clear();else{W===0&&(s.setRenderTarget(G.map),s.clear());const K=G.getViewport(W);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),L.viewport(a)}n=G.getFrustum(W),x(_,y,ee,I,z,this.type)}G.isPointLightShadow!==!0&&this.type===Fr&&b(G,y),G.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(A,E,T)};function b(w,_){const y=e.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Pn(i.x,i.y,{format:Ls,type:ti}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(_,null,y,d,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(_,null,y,f,v,null)}function M(w,_,y,A){let E=null;const T=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)E=T;else if(E=y.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const L=E.uuid,H=_.uuid;let D=c[L];D===void 0&&(D={},c[L]=D);let X=D[H];X===void 0&&(X=E.clone(),D[H]=X,_.addEventListener("dispose",S)),E=X}if(E.visible=_.visible,E.wireframe=_.wireframe,A===Fr?E.side=_.shadowSide!==null?_.shadowSide:_.side:E.side=_.shadowSide!==null?_.shadowSide:u[_.side],E.alphaMap=_.alphaMap,E.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,E.map=_.map,E.clipShadows=_.clipShadows,E.clippingPlanes=_.clippingPlanes,E.clipIntersection=_.clipIntersection,E.displacementMap=_.displacementMap,E.displacementScale=_.displacementScale,E.displacementBias=_.displacementBias,E.wireframeLinewidth=_.wireframeLinewidth,E.linewidth=_.linewidth,y.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const L=s.properties.get(E);L.light=y}return E}function x(w,_,y,A,E,T){if(w.visible===!1)return;if(w.layers.test(E)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&T===Fr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);const D=e.update(w),X=w.material;if(Array.isArray(X)){const I=D.groups;for(let G=0,O=I.length;G<O;G++){const C=I[G],N=X[C.materialIndex];if(N&&N.visible){const z=M(w,N,A,T);w.onBeforeShadow(s,w,_,y,D,z,C),s.renderBufferDirect(y,null,D,z,w,C),w.onAfterShadow(s,w,_,y,D,z,C)}}}else if(X.visible){const I=M(w,X,A,T);w.onBeforeShadow(s,w,_,y,D,I,null),s.renderBufferDirect(y,null,D,I,w,null),w.onAfterShadow(s,w,_,y,D,I,null)}}const H=w.children;for(let D=0,X=H.length;D<X;D++)x(H[D],_,y,A,E,T)}function S(w){w.target.removeEventListener("dispose",S);for(const y in c){const A=c[y],E=w.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}function nx(s,e){function t(){let j=!1;const ge=new Ct;let he=null;const Re=new Ct(0,0,0,0);return{setMask:function(Ee){he!==Ee&&!j&&(s.colorMask(Ee,Ee,Ee,Ee),he=Ee)},setLocked:function(Ee){j=Ee},setClear:function(Ee,Te,Je,ht,ye){ye===!0&&(Ee*=ht,Te*=ht,Je*=ht),ge.set(Ee,Te,Je,ht),Re.equals(ge)===!1&&(s.clearColor(Ee,Te,Je,ht),Re.copy(ge))},reset:function(){j=!1,he=null,Re.set(-1,0,0,0)}}}function n(){let j=!1,ge=!1,he=null,Re=null,Ee=null;return{setReversed:function(Te){if(ge!==Te){const Je=e.get("EXT_clip_control");Te?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),ge=Te;const ht=Ee;Ee=null,this.setClear(ht)}},getReversed:function(){return ge},setTest:function(Te){Te?q(s.DEPTH_TEST):te(s.DEPTH_TEST)},setMask:function(Te){he!==Te&&!j&&(s.depthMask(Te),he=Te)},setFunc:function(Te){if(ge&&(Te=xp[Te]),Re!==Te){switch(Te){case Pc:s.depthFunc(s.NEVER);break;case Cc:s.depthFunc(s.ALWAYS);break;case Lc:s.depthFunc(s.LESS);break;case Jr:s.depthFunc(s.LEQUAL);break;case Dc:s.depthFunc(s.EQUAL);break;case Nc:s.depthFunc(s.GEQUAL);break;case Ic:s.depthFunc(s.GREATER);break;case Fc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Re=Te}},setLocked:function(Te){j=Te},setClear:function(Te){Ee!==Te&&(Ee=Te,ge&&(Te=1-Te),s.clearDepth(Te))},reset:function(){j=!1,he=null,Re=null,Ee=null,ge=!1}}}function i(){let j=!1,ge=null,he=null,Re=null,Ee=null,Te=null,Je=null,ht=null,ye=null;return{setTest:function(Qe){j||(Qe?q(s.STENCIL_TEST):te(s.STENCIL_TEST))},setMask:function(Qe){ge!==Qe&&!j&&(s.stencilMask(Qe),ge=Qe)},setFunc:function(Qe,lt,ke){(he!==Qe||Re!==lt||Ee!==ke)&&(s.stencilFunc(Qe,lt,ke),he=Qe,Re=lt,Ee=ke)},setOp:function(Qe,lt,ke){(Te!==Qe||Je!==lt||ht!==ke)&&(s.stencilOp(Qe,lt,ke),Te=Qe,Je=lt,ht=ke)},setLocked:function(Qe){j=Qe},setClear:function(Qe){ye!==Qe&&(s.clearStencil(Qe),ye=Qe)},reset:function(){j=!1,ge=null,he=null,Re=null,Ee=null,Te=null,Je=null,ht=null,ye=null}}}const r=new t,a=new n,o=new i;let l={};const c=new WeakMap;let h={},u={},d={},f=new WeakMap,g=[],v=null,p=!1,m=null,b=null,M=null,x=null,S=null,w=null,_=null,y=new st(0,0,0),A=0,E=!1,T=null,L=null,H=null,D=null,X=null;const I=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,O=0;const C=s.getParameter(s.VERSION);C.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(C)[1]),G=O>=1):C.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(C)[1]),G=O>=2);let N=null,z={};const W=s.getParameter(s.SCISSOR_BOX),ee=s.getParameter(s.VIEWPORT),K=new Ct().fromArray(W),$=new Ct().fromArray(ee);function k(j,ge,he,Re){const Ee=new Uint8Array(4),Te=s.createTexture();s.bindTexture(j,Te),s.texParameteri(j,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(j,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Je=0;Je<he;Je++)j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?s.texImage3D(ge,0,s.RGBA,1,1,Re,0,s.RGBA,s.UNSIGNED_BYTE,Ee):s.texImage2D(ge+Je,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ee);return Te}const V={};V[s.TEXTURE_2D]=k(s.TEXTURE_2D,s.TEXTURE_2D,1),V[s.TEXTURE_CUBE_MAP]=k(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[s.TEXTURE_2D_ARRAY]=k(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),V[s.TEXTURE_3D]=k(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),q(s.DEPTH_TEST),a.setFunc(Jr),Fe(!1),Ae(hh),q(s.CULL_FACE),ve(nr);function q(j){h[j]!==!0&&(s.enable(j),h[j]=!0)}function te(j){h[j]!==!1&&(s.disable(j),h[j]=!1)}function ue(j,ge){return d[j]!==ge?(s.bindFramebuffer(j,ge),d[j]=ge,j===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=ge),j===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=ge),!0):!1}function se(j,ge){let he=g,Re=!1;if(j){he=f.get(ge),he===void 0&&(he=[],f.set(ge,he));const Ee=j.textures;if(he.length!==Ee.length||he[0]!==s.COLOR_ATTACHMENT0){for(let Te=0,Je=Ee.length;Te<Je;Te++)he[Te]=s.COLOR_ATTACHMENT0+Te;he.length=Ee.length,Re=!0}}else he[0]!==s.BACK&&(he[0]=s.BACK,Re=!0);Re&&s.drawBuffers(he)}function xe(j){return v!==j?(s.useProgram(j),v=j,!0):!1}const qe={[Zs]:s.FUNC_ADD,[kd]:s.FUNC_SUBTRACT,[Od]:s.FUNC_REVERSE_SUBTRACT};qe[zd]=s.MIN,qe[Bd]=s.MAX;const oe={[Gd]:s.ZERO,[Hd]:s.ONE,[Vd]:s.SRC_COLOR,[Zu]:s.SRC_ALPHA,[Jd]:s.SRC_ALPHA_SATURATE,[jd]:s.DST_COLOR,[qd]:s.DST_ALPHA,[Wd]:s.ONE_MINUS_SRC_COLOR,[$u]:s.ONE_MINUS_SRC_ALPHA,[Kd]:s.ONE_MINUS_DST_COLOR,[Xd]:s.ONE_MINUS_DST_ALPHA,[Yd]:s.CONSTANT_COLOR,[Zd]:s.ONE_MINUS_CONSTANT_COLOR,[$d]:s.CONSTANT_ALPHA,[Qd]:s.ONE_MINUS_CONSTANT_ALPHA};function ve(j,ge,he,Re,Ee,Te,Je,ht,ye,Qe){if(j===nr){p===!0&&(te(s.BLEND),p=!1);return}if(p===!1&&(q(s.BLEND),p=!0),j!==Ud){if(j!==m||Qe!==E){if((b!==Zs||S!==Zs)&&(s.blendEquation(s.FUNC_ADD),b=Zs,S=Zs),Qe)switch(j){case Hr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case uo:s.blendFunc(s.ONE,s.ONE);break;case uh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case fh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:rt("WebGLState: Invalid blending: ",j);break}else switch(j){case Hr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case uo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case uh:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fh:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",j);break}M=null,x=null,w=null,_=null,y.set(0,0,0),A=0,m=j,E=Qe}return}Ee=Ee||ge,Te=Te||he,Je=Je||Re,(ge!==b||Ee!==S)&&(s.blendEquationSeparate(qe[ge],qe[Ee]),b=ge,S=Ee),(he!==M||Re!==x||Te!==w||Je!==_)&&(s.blendFuncSeparate(oe[he],oe[Re],oe[Te],oe[Je]),M=he,x=Re,w=Te,_=Je),(ht.equals(y)===!1||ye!==A)&&(s.blendColor(ht.r,ht.g,ht.b,ye),y.copy(ht),A=ye),m=j,E=!1}function Me(j,ge){j.side===mn?te(s.CULL_FACE):q(s.CULL_FACE);let he=j.side===Un;ge&&(he=!he),Fe(he),j.blending===Hr&&j.transparent===!1?ve(nr):ve(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),a.setFunc(j.depthFunc),a.setTest(j.depthTest),a.setMask(j.depthWrite),r.setMask(j.colorWrite);const Re=j.stencilWrite;o.setTest(Re),Re&&(o.setMask(j.stencilWriteMask),o.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),o.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),B(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?q(s.SAMPLE_ALPHA_TO_COVERAGE):te(s.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(j){T!==j&&(j?s.frontFace(s.CW):s.frontFace(s.CCW),T=j)}function Ae(j){j!==Nd?(q(s.CULL_FACE),j!==L&&(j===hh?s.cullFace(s.BACK):j===Id?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):te(s.CULL_FACE),L=j}function tt(j){j!==H&&(G&&s.lineWidth(j),H=j)}function B(j,ge,he){j?(q(s.POLYGON_OFFSET_FILL),(D!==ge||X!==he)&&(D=ge,X=he,a.getReversed()&&(ge=-ge,he=-he),s.polygonOffset(ge,he))):te(s.POLYGON_OFFSET_FILL)}function Q(j){j?q(s.SCISSOR_TEST):te(s.SCISSOR_TEST)}function le(j){j===void 0&&(j=s.TEXTURE0+I-1),N!==j&&(s.activeTexture(j),N=j)}function re(j,ge,he){he===void 0&&(N===null?he=s.TEXTURE0+I-1:he=N);let Re=z[he];Re===void 0&&(Re={type:void 0,texture:void 0},z[he]=Re),(Re.type!==j||Re.texture!==ge)&&(N!==he&&(s.activeTexture(he),N=he),s.bindTexture(j,ge||V[j]),Re.type=j,Re.texture=ge)}function U(){const j=z[N];j!==void 0&&j.type!==void 0&&(s.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function Oe(){try{s.compressedTexImage2D(...arguments)}catch(j){rt("WebGLState:",j)}}function Ce(){try{s.compressedTexImage3D(...arguments)}catch(j){rt("WebGLState:",j)}}function Ze(){try{s.texSubImage2D(...arguments)}catch(j){rt("WebGLState:",j)}}function be(){try{s.texSubImage3D(...arguments)}catch(j){rt("WebGLState:",j)}}function at(){try{s.compressedTexSubImage2D(...arguments)}catch(j){rt("WebGLState:",j)}}function De(){try{s.compressedTexSubImage3D(...arguments)}catch(j){rt("WebGLState:",j)}}function Ve(){try{s.texStorage2D(...arguments)}catch(j){rt("WebGLState:",j)}}function F(){try{s.texStorage3D(...arguments)}catch(j){rt("WebGLState:",j)}}function R(){try{s.texImage2D(...arguments)}catch(j){rt("WebGLState:",j)}}function ne(){try{s.texImage3D(...arguments)}catch(j){rt("WebGLState:",j)}}function _e(j){return u[j]!==void 0?u[j]:s.getParameter(j)}function pe(j,ge){u[j]!==ge&&(s.pixelStorei(j,ge),u[j]=ge)}function we(j){K.equals(j)===!1&&(s.scissor(j.x,j.y,j.z,j.w),K.copy(j))}function Le(j){$.equals(j)===!1&&(s.viewport(j.x,j.y,j.z,j.w),$.copy(j))}function fe(j,ge){let he=c.get(ge);he===void 0&&(he=new WeakMap,c.set(ge,he));let Re=he.get(j);Re===void 0&&(Re=s.getUniformBlockIndex(ge,j.name),s.uniformBlockBinding(ge,Re,Re),he.set(j,Re))}function me(j,ge,he){const Ee=c.get(ge).get(j);l[Ee]!==he&&(s.bindBufferBase(s.UNIFORM_BUFFER,Ee,he),l[Ee]=he)}function Se(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},N=null,z={},d={},l={},f=new WeakMap,g=[],v=null,p=!1,m=null,b=null,M=null,x=null,S=null,w=null,_=null,y=new st(0,0,0),A=0,E=!1,T=null,L=null,H=null,D=null,X=null,K.set(0,0,s.canvas.width,s.canvas.height),$.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:q,disable:te,bindFramebuffer:ue,drawBuffers:se,useProgram:xe,setBlending:ve,setMaterial:Me,setFlipSided:Fe,setCullFace:Ae,setLineWidth:tt,setPolygonOffset:B,setScissorTest:Q,activeTexture:le,bindTexture:re,unbindTexture:U,compressedTexImage2D:Oe,compressedTexImage3D:Ce,texImage2D:R,texImage3D:ne,pixelStorei:pe,getParameter:_e,updateUBOMapping:fe,uniformBlockBinding:me,texStorage2D:Ve,texStorage3D:F,texSubImage2D:Ze,texSubImage3D:be,compressedTexSubImage2D:at,compressedTexSubImage3D:De,scissor:we,viewport:Le,reset:Se}}function ix(s,e,t,n,i,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pe,h=new WeakMap,u=new Set;let d;const f=new WeakMap,g=new Set,v=new FinalizationRegistry(F=>g.delete(F));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(F,R){return p?new OffscreenCanvas(F,R):ta("canvas")}function b(F,R,ne){let _e=1;const pe=Ve(F);if((pe.width>ne||pe.height>ne)&&(_e=ne/Math.max(pe.width,pe.height)),_e<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const we=Math.floor(_e*pe.width),Le=Math.floor(_e*pe.height);d===void 0&&(d=m(we,Le));const fe=R?m(we,Le):d;return fe.width=we,fe.height=Le,fe.getContext("2d").drawImage(F,0,0,we,Le),$e("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+we+"x"+Le+")."),fe}else return"data"in F&&$e("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),F;return F}function M(F){return F.generateMipmaps}function x(F){s.generateMipmap(F)}function S(F){return F.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?s.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(F,R,ne,_e,pe,we=!1){if(F!==null){if(s[F]!==void 0)return s[F];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Le;_e&&(Le=e.get("EXT_texture_norm16"),Le||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let fe=R;if(R===s.RED&&(ne===s.FLOAT&&(fe=s.R32F),ne===s.HALF_FLOAT&&(fe=s.R16F),ne===s.UNSIGNED_BYTE&&(fe=s.R8),ne===s.UNSIGNED_SHORT&&Le&&(fe=Le.R16_EXT),ne===s.SHORT&&Le&&(fe=Le.R16_SNORM_EXT)),R===s.RED_INTEGER&&(ne===s.UNSIGNED_BYTE&&(fe=s.R8UI),ne===s.UNSIGNED_SHORT&&(fe=s.R16UI),ne===s.UNSIGNED_INT&&(fe=s.R32UI),ne===s.BYTE&&(fe=s.R8I),ne===s.SHORT&&(fe=s.R16I),ne===s.INT&&(fe=s.R32I)),R===s.RG&&(ne===s.FLOAT&&(fe=s.RG32F),ne===s.HALF_FLOAT&&(fe=s.RG16F),ne===s.UNSIGNED_BYTE&&(fe=s.RG8),ne===s.UNSIGNED_SHORT&&Le&&(fe=Le.RG16_EXT),ne===s.SHORT&&Le&&(fe=Le.RG16_SNORM_EXT)),R===s.RG_INTEGER&&(ne===s.UNSIGNED_BYTE&&(fe=s.RG8UI),ne===s.UNSIGNED_SHORT&&(fe=s.RG16UI),ne===s.UNSIGNED_INT&&(fe=s.RG32UI),ne===s.BYTE&&(fe=s.RG8I),ne===s.SHORT&&(fe=s.RG16I),ne===s.INT&&(fe=s.RG32I)),R===s.RGB_INTEGER&&(ne===s.UNSIGNED_BYTE&&(fe=s.RGB8UI),ne===s.UNSIGNED_SHORT&&(fe=s.RGB16UI),ne===s.UNSIGNED_INT&&(fe=s.RGB32UI),ne===s.BYTE&&(fe=s.RGB8I),ne===s.SHORT&&(fe=s.RGB16I),ne===s.INT&&(fe=s.RGB32I)),R===s.RGBA_INTEGER&&(ne===s.UNSIGNED_BYTE&&(fe=s.RGBA8UI),ne===s.UNSIGNED_SHORT&&(fe=s.RGBA16UI),ne===s.UNSIGNED_INT&&(fe=s.RGBA32UI),ne===s.BYTE&&(fe=s.RGBA8I),ne===s.SHORT&&(fe=s.RGBA16I),ne===s.INT&&(fe=s.RGBA32I)),R===s.RGB&&(ne===s.UNSIGNED_SHORT&&Le&&(fe=Le.RGB16_EXT),ne===s.SHORT&&Le&&(fe=Le.RGB16_SNORM_EXT),ne===s.UNSIGNED_INT_5_9_9_9_REV&&(fe=s.RGB9_E5),ne===s.UNSIGNED_INT_10F_11F_11F_REV&&(fe=s.R11F_G11F_B10F)),R===s.RGBA){const me=we?go:gt.getTransfer(pe);ne===s.FLOAT&&(fe=s.RGBA32F),ne===s.HALF_FLOAT&&(fe=s.RGBA16F),ne===s.UNSIGNED_BYTE&&(fe=me===Rt?s.SRGB8_ALPHA8:s.RGBA8),ne===s.UNSIGNED_SHORT&&Le&&(fe=Le.RGBA16_EXT),ne===s.SHORT&&Le&&(fe=Le.RGBA16_SNORM_EXT),ne===s.UNSIGNED_SHORT_4_4_4_4&&(fe=s.RGBA4),ne===s.UNSIGNED_SHORT_5_5_5_1&&(fe=s.RGB5_A1)}return(fe===s.R16F||fe===s.R32F||fe===s.RG16F||fe===s.RG32F||fe===s.RGBA16F||fe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function _(F,R){let ne;return F?R===null||R===fi||R===lr?ne=s.DEPTH24_STENCIL8:R===Zn?ne=s.DEPTH32F_STENCIL8:R===Zr&&(ne=s.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===fi||R===lr?ne=s.DEPTH_COMPONENT24:R===Zn?ne=s.DEPTH_COMPONENT32F:R===Zr&&(ne=s.DEPTH_COMPONENT16),ne}function y(F,R){return M(F)===!0||F.isFramebufferTexture&&F.minFilter!==Qt&&F.minFilter!==Jt?Math.log2(Math.max(R.width,R.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?R.mipmaps.length:1}function A(F){const R=new WeakRef(F);n.get(F).__ref=R,g.add(R),v.register(F,R,R)}function E(F){const R=n.get(F).__ref;R!==void 0&&(g.delete(R),v.unregister(R))}function T(F){H(F.target)}function L(F){D(F.target)}function H(F){F.removeEventListener("dispose",T),E(F),I(F),F.isVideoTexture&&h.delete(F),F.isHTMLTexture&&u.delete(F)}function D(F){F.removeEventListener("dispose",L),E(F),O(F)}function X(){for(const F of g){const R=F.deref();R!==void 0&&(R.isRenderTarget===!0?D(R):H(R))}g.clear(),u.clear()}function I(F){const R=n.get(F);if(R.__webglInit===void 0)return;const ne=F.source,_e=f.get(ne);if(_e){const pe=_e[R.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&G(F),Object.keys(_e).length===0&&f.delete(ne)}n.remove(F)}function G(F){const R=n.get(F);s.deleteTexture(R.__webglTexture);const ne=F.source,_e=f.get(ne);delete _e[R.__cacheKey],a.memory.textures--}function O(F){const R=n.get(F);R.__depthDisposeCallback&&R.__depthDisposeCallback();const ne=F.depthTexture;if(ne&&ne.renderTarget===F&&H(ne),F.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(R.__webglFramebuffer[pe]))for(let we=0;we<R.__webglFramebuffer[pe].length;we++)s.deleteFramebuffer(R.__webglFramebuffer[pe][we]);else s.deleteFramebuffer(R.__webglFramebuffer[pe]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[pe])}else{if(Array.isArray(R.__webglFramebuffer))for(let pe=0;pe<R.__webglFramebuffer.length;pe++)s.deleteFramebuffer(R.__webglFramebuffer[pe]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let pe=0;pe<R.__webglColorRenderbuffer.length;pe++)R.__webglColorRenderbuffer[pe]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[pe]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const _e=F.textures;for(let pe=0,we=_e.length;pe<we;pe++){const Le=n.get(_e[pe]);Le.__webglTexture&&(s.deleteTexture(Le.__webglTexture),a.memory.textures--),n.remove(_e[pe])}n.remove(F)}let C=0;function N(){C=0}function z(){return C}function W(F){C=F}function ee(){const F=C;return F>=i.maxTextures&&$e("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+i.maxTextures),C+=1,F}function K(F){const R=[];return R.push(F.wrapS),R.push(F.wrapT),R.push(F.wrapR||0),R.push(F.magFilter),R.push(F.minFilter),R.push(F.anisotropy),R.push(F.internalFormat),R.push(F.format),R.push(F.type),R.push(F.generateMipmaps),R.push(F.mipmapsAutoUpdate),R.push(F.premultiplyAlpha),R.push(F.flipY),R.push(F.unpackAlignment),R.push(F.colorSpace),R.join()}function $(F,R){const ne=n.get(F);if(F.isVideoTexture&&at(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&ne.__version!==F.version){const _e=F.image;if(_e===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{Me(ne,F,R);return}}else F.isExternalTexture&&(ne.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,ne.__webglTexture,s.TEXTURE0+R)}function k(F,R){const ne=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ne.__version!==F.version){Me(ne,F,R);return}else F.isExternalTexture&&(ne.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,ne.__webglTexture,s.TEXTURE0+R)}function V(F,R){const ne=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ne.__version!==F.version){Me(ne,F,R);return}t.bindTexture(s.TEXTURE_3D,ne.__webglTexture,s.TEXTURE0+R)}function q(F,R){const ne=n.get(F);if(F.version>0&&ne.__version!==F.version){Fe(ne,F,R);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture,s.TEXTURE0+R)}const te={[Cs]:s.REPEAT,[Ti]:s.CLAMP_TO_EDGE,[fo]:s.MIRRORED_REPEAT},ue={[Qt]:s.NEAREST,[lf]:s.NEAREST_MIPMAP_NEAREST,[Ur]:s.NEAREST_MIPMAP_LINEAR,[Jt]:s.LINEAR,[to]:s.LINEAR_MIPMAP_NEAREST,[Ai]:s.LINEAR_MIPMAP_LINEAR},se={[cp]:s.NEVER,[vf]:s.ALWAYS,[lp]:s.LESS,[bf]:s.LEQUAL,[hp]:s.EQUAL,[xf]:s.GEQUAL,[up]:s.GREATER,[fp]:s.NOTEQUAL};function xe(F,R){if(R.type===Zn&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Jt||R.magFilter===to||R.magFilter===Ur||R.magFilter===Ai||R.minFilter===Jt||R.minFilter===to||R.minFilter===Ur||R.minFilter===Ai)&&$e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(F,s.TEXTURE_WRAP_S,te[R.wrapS]),s.texParameteri(F,s.TEXTURE_WRAP_T,te[R.wrapT]),(F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY)&&s.texParameteri(F,s.TEXTURE_WRAP_R,te[R.wrapR]),s.texParameteri(F,s.TEXTURE_MAG_FILTER,ue[R.magFilter]),s.texParameteri(F,s.TEXTURE_MIN_FILTER,ue[R.minFilter]),R.compareFunction&&(s.texParameteri(F,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(F,s.TEXTURE_COMPARE_FUNC,se[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Qt||R.minFilter!==Ur&&R.minFilter!==Ai||R.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){const ne=e.get("EXT_texture_filter_anisotropic");s.texParameterf(F,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function qe(F,R){let ne=!1;F.__webglInit===void 0&&(F.__webglInit=!0,R.addEventListener("dispose",T),A(R));const _e=R.source;let pe=f.get(_e);pe===void 0&&(pe={},f.set(_e,pe));const we=K(R);if(we!==F.__cacheKey){pe[we]===void 0&&(pe[we]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,ne=!0),pe[we].usedTimes++;const Le=pe[F.__cacheKey];Le!==void 0&&(pe[F.__cacheKey].usedTimes--,Le.usedTimes===0&&G(R)),F.__cacheKey=we,F.__webglTexture=pe[we].texture}return ne}function oe(F,R,ne){return Math.floor(Math.floor(F/ne)/R)}function ve(F,R,ne,_e){const we=F.updateRanges;if(we.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,R.width,R.height,ne,_e,R.data);else{we.sort((j,ge)=>j.start-ge.start);let Le=0;for(let j=1;j<we.length;j++){const ge=we[Le],he=we[j],Re=ge.start+ge.count,Ee=oe(he.start,R.width,4),Te=oe(ge.start,R.width,4);he.start<=Re+1&&Ee===Te&&oe(he.start+he.count-1,R.width,4)===Ee?ge.count=Math.max(ge.count,he.start+he.count-ge.start):(++Le,we[Le]=he)}we.length=Le+1;const fe=t.getParameter(s.UNPACK_ROW_LENGTH),me=t.getParameter(s.UNPACK_SKIP_PIXELS),Se=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,R.width);for(let j=0,ge=we.length;j<ge;j++){const he=we[j],Re=Math.floor(he.start/4),Ee=Math.ceil(he.count/4),Te=Re%R.width,Je=Math.floor(Re/R.width),ht=Ee,ye=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(s.UNPACK_SKIP_ROWS,Je),t.texSubImage2D(s.TEXTURE_2D,0,Te,Je,ht,ye,ne,_e,R.data)}F.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,fe),t.pixelStorei(s.UNPACK_SKIP_PIXELS,me),t.pixelStorei(s.UNPACK_SKIP_ROWS,Se)}}function Me(F,R,ne){let _e=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(_e=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(_e=s.TEXTURE_3D);const pe=qe(F,R),we=R.source;t.bindTexture(_e,F.__webglTexture,s.TEXTURE0+ne);const Le=n.get(we);if(we.version!==Le.__version||pe===!0){if(t.activeTexture(s.TEXTURE0+ne),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){const ye=gt.getPrimaries(gt.workingColorSpace),Qe=R.colorSpace===hs?null:gt.getPrimaries(R.colorSpace),lt=R.colorSpace===hs||ye===Qe?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt)}t.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment);let me=b(R.image,!1,i.maxTextureSize);me=De(R,me);const Se=r.convert(R.format,R.colorSpace),j=r.convert(R.type);let ge=w(R.internalFormat,Se,j,R.normalized,R.colorSpace,R.isVideoTexture);xe(_e,R);let he;const Re=R.mipmaps,Ee=R.isVideoTexture!==!0,Te=Le.__version===void 0||pe===!0,Je=we.dataReady,ht=y(R,me);if(R.isDepthTexture)ge=_(R.format===us,R.type),Te&&(Ee?t.texStorage2D(s.TEXTURE_2D,1,ge,me.width,me.height):t.texImage2D(s.TEXTURE_2D,0,ge,me.width,me.height,0,Se,j,null));else if(R.isDataTexture)if(Re.length>0){Ee&&Te&&t.texStorage2D(s.TEXTURE_2D,ht,ge,Re[0].width,Re[0].height);for(let ye=0,Qe=Re.length;ye<Qe;ye++)he=Re[ye],Ee?Je&&t.texSubImage2D(s.TEXTURE_2D,ye,0,0,he.width,he.height,Se,j,he.data):t.texImage2D(s.TEXTURE_2D,ye,ge,he.width,he.height,0,Se,j,he.data);R.generateMipmaps=!1}else Ee?(Te&&t.texStorage2D(s.TEXTURE_2D,ht,ge,me.width,me.height),Je&&ve(R,me,Se,j)):t.texImage2D(s.TEXTURE_2D,0,ge,me.width,me.height,0,Se,j,me.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Ee&&Te&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ht,ge,Re[0].width,Re[0].height,me.depth);for(let ye=0,Qe=Re.length;ye<Qe;ye++)if(he=Re[ye],R.format!==$n)if(Se!==null)if(Ee){if(Je)if(R.layerUpdates.size>0){const lt=uu(he.width,he.height,R.format,R.type);for(const ke of R.layerUpdates){const wt=he.data.subarray(ke*lt/he.data.BYTES_PER_ELEMENT,(ke+1)*lt/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ye,0,0,ke,he.width,he.height,1,Se,wt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ye,0,0,0,he.width,he.height,me.depth,Se,he.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ye,ge,he.width,he.height,me.depth,0,he.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?Je&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ye,0,0,0,he.width,he.height,me.depth,Se,j,he.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ye,ge,he.width,he.height,me.depth,0,Se,j,he.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Ee&&Te&&t.texStorage2D(s.TEXTURE_2D,ht,ge,Re[0].width,Re[0].height);for(let ye=0,Qe=Re.length;ye<Qe;ye++)he=Re[ye],R.format!==$n?Se!==null?Ee?Je&&t.compressedTexSubImage2D(s.TEXTURE_2D,ye,0,0,he.width,he.height,Se,he.data):t.compressedTexImage2D(s.TEXTURE_2D,ye,ge,he.width,he.height,0,he.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?Je&&t.texSubImage2D(s.TEXTURE_2D,ye,0,0,he.width,he.height,Se,j,he.data):t.texImage2D(s.TEXTURE_2D,ye,ge,he.width,he.height,0,Se,j,he.data)}else if(R.isDataArrayTexture)if(Ee){if(Te&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ht,ge,me.width,me.height,me.depth),Je)if(R.layerUpdates.size>0){const ye=uu(me.width,me.height,R.format,R.type);for(const Qe of R.layerUpdates){const lt=me.data.subarray(Qe*ye/me.data.BYTES_PER_ELEMENT,(Qe+1)*ye/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Qe,me.width,me.height,1,Se,j,lt)}R.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Se,j,me.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ge,me.width,me.height,me.depth,0,Se,j,me.data);else if(R.isData3DTexture)Ee?(Te&&t.texStorage3D(s.TEXTURE_3D,ht,ge,me.width,me.height,me.depth),Je&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Se,j,me.data)):t.texImage3D(s.TEXTURE_3D,0,ge,me.width,me.height,me.depth,0,Se,j,me.data);else if(R.isFramebufferTexture){if(Te)if(Ee)t.texStorage2D(s.TEXTURE_2D,ht,ge,me.width,me.height);else{let ye=me.width,Qe=me.height;for(let lt=0;lt<ht;lt++)t.texImage2D(s.TEXTURE_2D,lt,ge,ye,Qe,0,Se,j,null),ye>>=1,Qe>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in s){const ye=s.canvas;if(ye.hasAttribute("layoutsubtree")||ye.setAttribute("layoutsubtree","true"),me.parentNode!==ye){ye.appendChild(me),u.add(R),ye.onpaint=Qe=>{const lt=Qe.changedElements;for(const ke of u)lt.includes(ke.image)&&(ke.needsUpdate=!0)},ye.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,me);else{const lt=s.RGBA,ke=s.RGBA,wt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,lt,ke,wt,me)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Re.length>0){if(Ee&&Te){const ye=Ve(Re[0]);t.texStorage2D(s.TEXTURE_2D,ht,ge,ye.width,ye.height)}for(let ye=0,Qe=Re.length;ye<Qe;ye++)he=Re[ye],Ee?Je&&t.texSubImage2D(s.TEXTURE_2D,ye,0,0,Se,j,he):t.texImage2D(s.TEXTURE_2D,ye,ge,Se,j,he);R.generateMipmaps=!1}else if(Ee){if(Te){const ye=Ve(me);t.texStorage2D(s.TEXTURE_2D,ht,ge,ye.width,ye.height)}Je&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Se,j,me)}else t.texImage2D(s.TEXTURE_2D,0,ge,Se,j,me);M(R)&&R.mipmapsAutoUpdate===!0&&x(_e),Le.__version=we.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function Fe(F,R,ne){if(R.image.length!==6)return;const _e=qe(F,R),pe=R.source;t.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+ne);const we=n.get(pe);if(pe.version!==we.__version||_e===!0){t.activeTexture(s.TEXTURE0+ne);const Le=gt.getPrimaries(gt.workingColorSpace),fe=R.colorSpace===hs?null:gt.getPrimaries(R.colorSpace),me=R.colorSpace===hs||Le===fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);const Se=R.isCompressedTexture||R.image[0].isCompressedTexture,j=R.image[0]&&R.image[0].isDataTexture,ge=[];for(let ke=0;ke<6;ke++)!Se&&!j?ge[ke]=b(R.image[ke],!0,i.maxCubemapSize):ge[ke]=j?R.image[ke].image:R.image[ke],ge[ke]=De(R,ge[ke]);const he=ge[0],Re=r.convert(R.format,R.colorSpace),Ee=r.convert(R.type);let Te=w(R.internalFormat,Re,Ee,R.normalized,R.colorSpace);const Je=R.isVideoTexture!==!0,ht=we.__version===void 0||_e===!0,ye=pe.dataReady;let Qe=y(R,he);xe(s.TEXTURE_CUBE_MAP,R);let lt;if(R.isDepthTexture){if(Te=_(R.format===us,R.type),ht)if(Je)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Te,he.width,he.height);else for(let ke=0;ke<6;ke++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Te,he.width,he.height,0,Re,Ee,null)}else if(Se){Je&&ht&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Qe,Te,he.width,he.height);for(let ke=0;ke<6;ke++){lt=ge[ke].mipmaps;for(let wt=0;wt<lt.length;wt++){const Xt=lt[wt];R.format!==$n?Re!==null?Je?ye&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,wt,0,0,Xt.width,Xt.height,Re,Xt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,wt,Te,Xt.width,Xt.height,0,Xt.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,wt,0,0,Xt.width,Xt.height,Re,Ee,Xt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,wt,Te,Xt.width,Xt.height,0,Re,Ee,Xt.data)}}}else{if(lt=R.mipmaps,Je&&ht){lt.length>0&&Qe++;const ke=Ve(ge[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Qe,Te,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if(j){Je?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,ge[ke].width,ge[ke].height,Re,Ee,ge[ke].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Te,ge[ke].width,ge[ke].height,0,Re,Ee,ge[ke].data);for(let wt=0;wt<lt.length;wt++){const de=lt[wt].image[ke].image;Je?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,wt+1,0,0,de.width,de.height,Re,Ee,de.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,wt+1,Te,de.width,de.height,0,Re,Ee,de.data)}}else{Je?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,Re,Ee,ge[ke]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Te,Re,Ee,ge[ke]);for(let wt=0;wt<lt.length;wt++){const Xt=lt[wt];Je?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,wt+1,0,0,Re,Ee,Xt.image[ke]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,wt+1,Te,Re,Ee,Xt.image[ke])}}}M(R)&&R.mipmapsAutoUpdate===!0&&x(s.TEXTURE_CUBE_MAP),we.__version=pe.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function Ae(F,R,ne,_e,pe,we){const Le=r.convert(ne.format,ne.colorSpace),fe=r.convert(ne.type),me=w(ne.internalFormat,Le,fe,ne.normalized,ne.colorSpace),Se=n.get(R),j=n.get(ne);if(j.__renderTarget=R,!Se.__hasExternalTextures){const ge=Math.max(1,R.width>>we),he=Math.max(1,R.height>>we);pe===s.TEXTURE_3D||pe===s.TEXTURE_2D_ARRAY?t.texImage3D(pe,we,me,ge,he,R.depth,0,Le,fe,null):t.texImage2D(pe,we,me,ge,he,0,Le,fe,null)}t.bindFramebuffer(s.FRAMEBUFFER,F),be(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_e,pe,j.__webglTexture,0,Ze(R)):(pe===s.TEXTURE_2D||pe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,_e,pe,j.__webglTexture,we),t.bindFramebuffer(s.FRAMEBUFFER,null)}function tt(F,R,ne){if(s.bindRenderbuffer(s.RENDERBUFFER,F),R.depthBuffer){const _e=R.depthTexture,pe=_e&&_e.isDepthTexture?_e.type:null,we=_(R.stencilBuffer,pe),Le=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;be(R)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ze(R),we,R.width,R.height):ne?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ze(R),we,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,we,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Le,s.RENDERBUFFER,F)}else{const _e=R.textures;for(let pe=0;pe<_e.length;pe++){const we=_e[pe],Le=r.convert(we.format,we.colorSpace),fe=r.convert(we.type),me=w(we.internalFormat,Le,fe,we.normalized,we.colorSpace);be(R)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ze(R),me,R.width,R.height):ne?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ze(R),me,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,me,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function B(F,R,ne){const _e=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,F),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const pe=n.get(R.depthTexture);pe.__renderTarget=R;const we=_e?R.depthTexture.image[0]:R.depthTexture.image;(!pe.__webglTexture||we.width!==R.width||we.height!==R.height)&&(we.width=R.width,we.height=R.height,R.depthTexture.needsUpdate=!0),_e?q(R.depthTexture,0):$(R.depthTexture,0);const Le=pe.__webglTexture,fe=Ze(R),me=_e?s.TEXTURE_CUBE_MAP_POSITIVE_X+ne:s.TEXTURE_2D,Se=R.depthTexture.format===us?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(R.depthTexture.format===ms)be(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Se,me,Le,0,fe):s.framebufferTexture2D(s.FRAMEBUFFER,Se,me,Le,0);else if(R.depthTexture.format===us)be(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Se,me,Le,0,fe):s.framebufferTexture2D(s.FRAMEBUFFER,Se,me,Le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Q(F){const R=n.get(F),ne=F.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==F.depthTexture){const _e=F.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),_e){const pe=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,_e.removeEventListener("dispose",pe)};_e.addEventListener("dispose",pe),R.__depthDisposeCallback=pe}R.__boundDepthTexture=_e}if(F.depthTexture&&!R.__autoAllocateDepthBuffer)if(ne)for(let _e=0;_e<6;_e++)B(R.__webglFramebuffer[_e],F,_e);else F.texture.mipmaps.length>0?B(R.__webglFramebuffer[0],F,0):B(R.__webglFramebuffer,F,0);else if(ne){R.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[_e]),R.__webglDepthbuffer[_e]===void 0)R.__webglDepthbuffer[_e]=s.createRenderbuffer(),tt(R.__webglDepthbuffer[_e],F,!1);else{const pe=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,we=R.__webglDepthbuffer[_e];s.bindRenderbuffer(s.RENDERBUFFER,we),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,we)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),tt(R.__webglDepthbuffer,F,!1);else{const pe=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,we=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,we),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,we)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function le(F,R,ne){const _e=n.get(F);R!==void 0&&Ae(_e.__webglFramebuffer,F,F.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ne!==void 0&&Q(F)}function re(F){const R=F.texture,ne=n.get(F),_e=n.get(R);F.addEventListener("dispose",L),A(F);const pe=F.textures,we=F.isWebGLCubeRenderTarget===!0,Le=pe.length>1;if(Le||(_e.__webglTexture===void 0&&(_e.__webglTexture=s.createTexture()),_e.__version=R.version,a.memory.textures++),we){ne.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(R.mipmaps.length>0){ne.__webglFramebuffer[fe]=[];for(let me=0;me<R.mipmaps.length;me++)ne.__webglFramebuffer[fe][me]=s.createFramebuffer()}else ne.__webglFramebuffer[fe]=s.createFramebuffer()}else{if(R.mipmaps.length>0){ne.__webglFramebuffer=[];for(let fe=0;fe<R.mipmaps.length;fe++)ne.__webglFramebuffer[fe]=s.createFramebuffer()}else ne.__webglFramebuffer=s.createFramebuffer();if(Le)for(let fe=0,me=pe.length;fe<me;fe++){const Se=n.get(pe[fe]);Se.__webglTexture===void 0&&(Se.__webglTexture=s.createTexture(),a.memory.textures++)}if(F.samples>0&&be(F)===!1){ne.__webglMultisampledFramebuffer=s.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let fe=0;fe<pe.length;fe++){const me=pe[fe];ne.__webglColorRenderbuffer[fe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ne.__webglColorRenderbuffer[fe]);const Se=r.convert(me.format,me.colorSpace),j=r.convert(me.type),ge=w(me.internalFormat,Se,j,me.normalized,me.colorSpace,F.isXRRenderTarget===!0),he=Ze(F);s.renderbufferStorageMultisample(s.RENDERBUFFER,he,ge,F.width,F.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,ne.__webglColorRenderbuffer[fe])}s.bindRenderbuffer(s.RENDERBUFFER,null),F.depthBuffer&&(ne.__webglDepthRenderbuffer=s.createRenderbuffer(),tt(ne.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(we){t.bindTexture(s.TEXTURE_CUBE_MAP,_e.__webglTexture),xe(s.TEXTURE_CUBE_MAP,R);for(let fe=0;fe<6;fe++)if(R.mipmaps.length>0)for(let me=0;me<R.mipmaps.length;me++)Ae(ne.__webglFramebuffer[fe][me],F,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,me);else Ae(ne.__webglFramebuffer[fe],F,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);M(R)?x(s.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(Le){for(let fe=0,me=pe.length;fe<me;fe++){const Se=pe[fe],j=n.get(Se);let ge=s.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ge=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ge,j.__webglTexture),xe(ge,Se),Ae(ne.__webglFramebuffer,F,Se,s.COLOR_ATTACHMENT0+fe,ge,0),M(Se)&&x(ge)}t.unbindTexture()}else{let fe=s.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(fe=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(fe,_e.__webglTexture),xe(fe,R),R.mipmaps.length>0)for(let me=0;me<R.mipmaps.length;me++)Ae(ne.__webglFramebuffer[me],F,R,s.COLOR_ATTACHMENT0,fe,me);else Ae(ne.__webglFramebuffer,F,R,s.COLOR_ATTACHMENT0,fe,0);M(R)?x(fe):R.mipmaps.length>0&&s.texParameteri(fe,s.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&Q(F)}function U(F){const R=F.textures;for(let ne=0,_e=R.length;ne<_e;ne++){const pe=R[ne];if(M(pe)&&pe.mipmapsAutoUpdate===!0){const we=S(F),Le=n.get(pe).__webglTexture;t.bindTexture(we,Le),x(we),t.unbindTexture()}}}const Oe=[];function Ce(F){if(F.samples>0){if(be(F)===!1){const R=F.textures,ne=F.width,_e=F.height;let pe=s.COLOR_BUFFER_BIT;const we=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Le=n.get(F),fe=R.length>1;if(fe)for(let Se=0;Se<R.length;Se++)t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Se=0;Se<R.length;Se++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(pe|=s.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(pe|=s.STENCIL_BUFFER_BIT)),fe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Le.__webglColorRenderbuffer[Se]);const j=n.get(R[Se]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,j,0)}s.blitFramebuffer(0,0,ne,_e,0,0,ne,_e,pe,s.NEAREST),l===!0&&(Oe.length=0,Oe.push(s.COLOR_ATTACHMENT0+Se),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&Oe.push(we),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),fe)for(let Se=0;Se<R.length;Se++){t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.RENDERBUFFER,Le.__webglColorRenderbuffer[Se]);const j=n.get(R[Se]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.TEXTURE_2D,j,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){const R=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function Ze(F){return Math.min(i.maxSamples,F.samples)}function be(F){const R=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function at(F){const R=a.render.frame;h.get(F)!==R&&(h.set(F,R),F.update())}function De(F,R){const ne=F.colorSpace,_e=F.format,pe=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||ne!==kn&&ne!==hs&&(gt.getTransfer(ne)===Rt?(_e!==$n||pe!==In)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",ne)),R}function Ve(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=ee,this.resetTextureUnits=N,this.getTextureUnits=z,this.setTextureUnits=W,this.setTexture2D=$,this.setTexture2DArray=k,this.setTexture3D=V,this.setTextureCube=q,this.rebindTextures=le,this.setupRenderTarget=re,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=Q,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=be,this.dispose=X}function sx(s,e){function t(n,i=hs){let r;const a=gt.getTransfer(i);if(n===In)return s.UNSIGNED_BYTE;if(n===Ul)return s.UNSIGNED_SHORT_4_4_4_4;if(n===kl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ff)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===df)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===hf)return s.BYTE;if(n===uf)return s.SHORT;if(n===Zr)return s.UNSIGNED_SHORT;if(n===Fl)return s.INT;if(n===fi)return s.UNSIGNED_INT;if(n===Zn)return s.FLOAT;if(n===ti)return s.HALF_FLOAT;if(n===pf)return s.ALPHA;if(n===mf)return s.RGB;if(n===$n)return s.RGBA;if(n===ms)return s.DEPTH_COMPONENT;if(n===us)return s.DEPTH_STENCIL;if(n===Ol)return s.RED;if(n===zl)return s.RED_INTEGER;if(n===Ls)return s.RG;if(n===Bl)return s.RG_INTEGER;if(n===Gl)return s.RGBA_INTEGER;if(n===no||n===io||n===so||n===ro)if(a===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===no)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===no)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Uc||n===kc||n===Oc||n===zc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bc||n===Gc||n===Hc||n===Vc||n===Wc||n===po||n===qc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Bc||n===Gc)return a===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Hc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Vc)return r.COMPRESSED_R11_EAC;if(n===Wc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===po)return r.COMPRESSED_RG11_EAC;if(n===qc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Xc||n===jc||n===Kc||n===Jc||n===Yc||n===Zc||n===$c||n===Qc||n===el||n===tl||n===nl||n===il||n===sl||n===rl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Kc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$c)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===el)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===il)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===al||n===ol||n===cl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===al)return a===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ll||n===hl||n===mo||n===ul)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ll)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===lr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const rx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ax=`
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

}`;class ox{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Uf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Fn({vertexShader:rx,fragmentShader:ax,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new sn(new gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class cx extends Is{constructor(e,t){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",p=new ox,m={},b=t.getContextAttributes();let M=null,x=null;const S=[],w=[],_=new Pe;let y=null,A=null;const E=new $t;E.viewport=new Ct;const T=new $t;T.viewport=new Ct;const L=[E,T],H=new um;let D=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let $=S[K];return $===void 0&&($=new jo,S[K]=$),$.getTargetRaySpace()},this.getControllerGrip=function(K){let $=S[K];return $===void 0&&($=new jo,S[K]=$),$.getGripSpace()},this.getHand=function(K){let $=S[K];return $===void 0&&($=new jo,S[K]=$),$.getHandSpace()};function I(K){const $=w.indexOf(K.inputSource);if($===-1)return;const k=S[$];k!==void 0&&(k.update(K.inputSource,K.frame,c||a),k.dispatchEvent({type:K.type,data:K.inputSource}))}function G(){i.removeEventListener("select",I),i.removeEventListener("selectstart",I),i.removeEventListener("selectend",I),i.removeEventListener("squeeze",I),i.removeEventListener("squeezestart",I),i.removeEventListener("squeezeend",I),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",O);for(let K=0;K<S.length;K++){const $=w[K];$!==null&&(w[K]=null,S[K].disconnect($))}D=null,X=null,p.reset();for(const K in m)delete m[K];if(e.setRenderTarget(M),f=null,d=null,u=null,i=null,x=null,ee.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(_.width,_.height,!1),A!==null){const K=A.camera;K.fov=A.fov,K.zoom=A.zoom,K.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",I),i.addEventListener("selectstart",I),i.addEventListener("selectend",I),i.addEventListener("squeeze",I),i.addEventListener("squeezestart",I),i.addEventListener("squeezeend",I),i.addEventListener("end",G),i.addEventListener("inputsourceschange",O),b.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let k=null,V=null,q=null;b.depth&&(q=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,k=b.stencil?us:ms,V=b.stencil?lr:fi);const te={colorFormat:t.RGBA8,depthFormat:q,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(te),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Pn(d.textureWidth,d.textureHeight,{format:$n,type:In,depthTexture:new Ji(d.textureWidth,d.textureHeight,V,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const k={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,k),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Pn(f.framebufferWidth,f.framebufferHeight,{format:$n,type:In,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ee.setContext(i),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function O(K){for(let $=0;$<K.removed.length;$++){const k=K.removed[$],V=w.indexOf(k);V>=0&&(w[V]=null,S[V].disconnect(k))}for(let $=0;$<K.added.length;$++){const k=K.added[$];let V=w.indexOf(k);if(V===-1){for(let te=0;te<S.length;te++)if(te>=w.length){w.push(k),V=te;break}else if(w[te]===null){w[te]=k,V=te;break}if(V===-1)break}const q=S[V];q&&q.connect(k)}}function C(K,$){$===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices($.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let $=K.near,k=K.far;p.texture!==null&&(p.depthNear>0&&($=p.depthNear),p.depthFar>0&&(k=p.depthFar)),H.near=T.near=E.near=$,H.far=T.far=E.far=k,(D!==H.near||X!==H.far)&&(i.updateRenderState({depthNear:H.near,depthFar:H.far}),D=H.near,X=H.far),H.layers.mask=K.layers.mask|6,E.layers.mask=H.layers.mask&-5,T.layers.mask=H.layers.mask&-3;const V=K.parent,q=H.cameras;C(H,V);for(let te=0;te<q.length;te++)C(q[te],V);H.projectionMatrix.copy(E.projectionMatrix),H.projectionMatrixInverse.copy(E.projectionMatrixInverse),A===null&&K.isPerspectiveCamera&&(A={camera:K,fov:K.fov,zoom:K.zoom}),N(K,H,V)};function N(K,$,k){k===null?K.matrix.copy($.matrixWorld):(K.matrix.copy(k.matrixWorld),K.matrix.invert(),K.matrix.multiply($.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy($.projectionMatrix),K.projectionMatrixInverse.copy($.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=hr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(H)},this.getCameraTexture=function(K){return m[K]};let z=null;function W(K,$){if(h=$.getViewerPose(c||a),g=$,h!==null){const k=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let V=!1;k.length!==H.cameras.length&&(H.cameras.length=0,V=!0);for(let se=0;se<k.length;se++){const xe=k[se];let qe=null;if(f!==null)qe=f.getViewport(xe);else{const ve=u.getViewSubImage(d,xe);qe=ve.viewport,se===0&&(e.setRenderTargetTextures(x,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(x))}let oe=L[se];oe===void 0&&(oe=new $t,oe.layers.enable(se),oe.viewport=new Ct,L[se]=oe),oe.matrix.fromArray(xe.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(xe.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(qe.x,qe.y,qe.width,qe.height),se===0&&(H.matrix.copy(oe.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),V===!0&&H.cameras.push(oe)}const q=i.enabledFeatures;if(q&&q.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const se=u.getDepthInformation(k[0]);se&&se.isValid&&se.texture&&p.init(se,i.renderState)}if(q&&q.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let se=0;se<k.length;se++){const xe=k[se].camera;if(xe){let qe=m[xe];qe||(qe=new Uf,m[xe]=qe);const oe=u.getCameraImage(xe);qe.sourceTexture=oe}}}}for(let k=0;k<S.length;k++){const V=w[k],q=S[k];V!==null&&q!==void 0&&q.update(V,$,c||a)}z&&z(K,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),g=null}const ee=new ed;ee.setAnimationLoop(W),this.setAnimationLoop=function(K){z=K},this.dispose=function(){}}}const lx=new et,hd=new ct;hd.set(-1,0,0,0,1,0,0,0,1);function hx(s,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,jf(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,b,M,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,x)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,b,M):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Un&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Un&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const b=e.get(m),M=b.envMap,x=b.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(lx.makeRotationFromEuler(x)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(hd),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,b,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*b,p.scale.value=M*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,b){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Un&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const b=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function ux(s,e,t,n){let i={},r={};function a(b,M){const x=M.program;n.uniformBlockBinding(b,x,i[b.id])}function o(b,M){let x=i[b.id];x===void 0&&(g(b),x=l(b),i[b.id]=x,b.addEventListener("dispose",p));const S=M.program;n.updateUBOMapping(b,S);const w=e.render.frame;r[b.id]!==w&&(c(b),r[b.id]=w)}function l(b){const M=s.createBuffer(),x=b.__size,S=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,x,S),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(b){const M=i[b.id],x=b.uniforms,S=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let w=0,_=x.length;w<_;w++){const y=x[w];if(Array.isArray(y))for(let A=0,E=y.length;A<E;A++)h(y[A],w,A,S);else h(y,w,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(b,M,x,S){if(d(b,M,x,S)===!0){const w=b.__offset,_=b.value;if(Array.isArray(_)){let y=0;for(let A=0;A<_.length;A++){const E=_[A],T=v(E,!0);u(E,b.__data,y),y+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,b.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,b.__data)}}function u(b,M,x){typeof b=="number"||typeof b=="boolean"?M[x]=b:b.isMatrix3?(M[x]=b.elements[0],M[x+1]=b.elements[1],M[x+2]=b.elements[2],M[x+3]=0,M[x+4]=b.elements[3],M[x+5]=b.elements[4],M[x+6]=b.elements[5],M[x+7]=0,M[x+8]=b.elements[6],M[x+9]=b.elements[7],M[x+10]=b.elements[8],M[x+11]=0):ArrayBuffer.isView(b)?M.set(b.subarray(0,M.length-x),x):b.toArray(M,x)}function d(b,M,x,S){const w=b.value,_=M+"_"+x;if(Array.isArray(w)){S[_]===void 0&&(S[_]=[]);const y=S[_];let A=!1;for(let E=0;E<w.length;E++)f(w[E],y,E)===!0&&(A=!0);return A}return f(w,S,_)}function f(b,M,x){if(M[x]===void 0)return typeof b=="number"||typeof b=="boolean"?M[x]=b:ArrayBuffer.isView(b)?M[x]=b.slice():M[x]=b.clone(),!0;{const S=M[x];if(typeof b=="number"||typeof b=="boolean"){if(S!==b)return M[x]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(S.equals(b)===!1)return S.copy(b),!0}}return!1}function g(b){const M=b.uniforms;let x=0;const S=16;for(let _=0,y=M.length;_<y;_++){const A=Array.isArray(M[_])?M[_]:[M[_]];for(let E=0,T=A.length;E<T;E++){const L=A[E],H=Array.isArray(L.value)?L.value:[L.value],D=Array.isArray(M[_])||Array.isArray(L.value);let X=x;for(let G=0,O=H.length;G<O;G++){const C=H[G],N=v(C,D),z=x%S,W=z%N.boundary,ee=z+W;x+=W,ee!==0&&S-ee<N.storage&&(x+=S-ee),G===0&&(X=x),x+=N.storage}const I=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new I((x-X)/Float32Array.BYTES_PER_ELEMENT),L.__offset=X}}const w=x%S;return w>0&&(x+=S-w),b.__size=x,b.__cache={},this}function v(b,M){const x={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(x.boundary=4,x.storage=4):b.isVector2?(x.boundary=8,x.storage=8):b.isVector3||b.isColor?(x.boundary=16,x.storage=12):b.isVector4?(x.boundary=16,x.storage=16):b.isMatrix3?(x.boundary=16,x.storage=48):b.isMatrix4?(x.boundary=16,x.storage=64):b.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(x.boundary=16,x.storage=b.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",b),M===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function p(b){const M=b.target;M.removeEventListener("dispose",p),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function m(){for(const b in i)s.deleteBuffer(i[b]);i={},r={}}return{bind:a,update:o,dispose:m}}const fx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let vi=null;function dx(){return vi===null&&(vi=new jl(fx,16,16,Ls,ti),vi.name="DFG_LUT",vi.minFilter=Jt,vi.magFilter=Jt,vi.wrapS=Ti,vi.wrapT=Ti,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}class px{constructor(e={}){const{canvas:t=gp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=In}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const v=f,p=new Set([Gl,Bl,zl]),m=new Set([In,fi,Zr,lr,Ul,kl]),b=new Uint32Array(4),M=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let S=null,w=null;const _=[],y=[];let A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let T=!1,L=null,H=null,D=null,X=null;this._outputColorSpace=Zt;let I=0,G=0,O=null,C=-1,N=null;const z=new Ct,W=new Ct;let ee=null;const K=new st(0);let $=0,k=t.width,V=t.height,q=1,te=null,ue=null;const se=new Ct(0,0,k,V),xe=new Ct(0,0,k,V);let qe=!1;const oe=new na,ve=new Jl;let Me=!1,Fe=!1;const Ae=new et,tt=new J,B=new Ct,Q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let le=!1;function re(){return O===null?q:1}let U=n;function Oe(P,Y){return t.getContext(P,Y)}let Ce,Ze,be,at,De,Ve,F,R,ne,_e,pe,we,Le,fe,me,Se,j,ge,he,Re,Ee,Te,Je;try{const P={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Il}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",lt,!1),t.addEventListener("webglcontextcreationerror",ke,!1),U===null){const Y="webgl2";if(U=Oe(Y,P),U===null)throw Oe(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ht()}catch(P){throw t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),rt("WebGLRenderer: "+P.message),P}function ht(){Ce=new b2(U),Ce.init(),Ee=new sx(U,Ce),Ze=new a2(U,Ce,e,Ee),be=new nx(U,Ce),Ze.reversedDepthBuffer&&d&&be.buffers.depth.setReversed(!0),H=U.createFramebuffer(),D=U.createFramebuffer(),X=U.createFramebuffer(),at=new _2(U),De=new Hb,Ve=new ix(U,Ce,be,De,Ze,Ee,at),F=new g2(E),R=new ym(U),Te=new s2(U,R),ne=new x2(U,R,at,Te),_e=new y2(U,ne,R,Te,at),ge=new M2(U,Ze,Ve),me=new o2(De),pe=new Gb(E,F,Ce,Ze,Te,me),we=new hx(E,De),Le=new Wb,fe=new Yb(Ce),j=new i2(E,F,be,_e,g,l),Se=new tx(E,_e,Ze),Je=new ux(U,at,Ze,be),he=new r2(U,Ce,at),Re=new v2(U,Ce,at),at.programs=pe.programs,E.capabilities=Ze,E.extensions=Ce,E.properties=De,E.renderLists=Le,E.shadowMap=Se,E.state=be,E.info=at}v!==In&&(A=new w2(v,t.width,t.height,o,i,r));const ye=new cx(E,U);this.xr=ye,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const P=Ce.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Ce.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(P){P!==void 0&&(q=P,this.setSize(k,V,!1))},this.getSize=function(P){return P.set(k,V)},this.setSize=function(P,Y,ae=!0){if(ye.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}k=P,V=Y,t.width=Math.floor(P*q),t.height=Math.floor(Y*q),ae===!0&&(t.style.width=P+"px",t.style.height=Y+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,P,Y)},this.getDrawingBufferSize=function(P){return P.set(k*q,V*q).floor()},this.setDrawingBufferSize=function(P,Y,ae){k=P,V=Y,q=ae,t.width=Math.floor(P*ae),t.height=Math.floor(Y*ae),this.setViewport(0,0,P,Y)},this.setEffects=function(P){if(v===In){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let Y=0;Y<P.length;Y++)if(P[Y].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(z)},this.getViewport=function(P){return P.copy(se)},this.setViewport=function(P,Y,ae,Z){P.isVector4?se.set(P.x,P.y,P.z,P.w):se.set(P,Y,ae,Z),be.viewport(z.copy(se).multiplyScalar(re()).round())},this.getScissor=function(P){return P.copy(xe)},this.setScissor=function(P,Y,ae,Z){P.isVector4?xe.set(P.x,P.y,P.z,P.w):xe.set(P,Y,ae,Z),be.scissor(W.copy(xe).multiplyScalar(re()).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(P){be.setScissorTest(qe=P)},this.setOpaqueSort=function(P){te=P},this.setTransparentSort=function(P){ue=P},this.getClearColor=function(P){return P.copy(j.getClearColor())},this.setClearColor=function(){j.setClearColor(...arguments)},this.getClearAlpha=function(){return j.getClearAlpha()},this.setClearAlpha=function(){j.setClearAlpha(...arguments)},this.clear=function(P=!0,Y=!0,ae=!0){let Z=0;if(P){let ie=!1;if(O!==null){const Ie=O.texture.format;ie=p.has(Ie)}if(ie){const Ie=O.texture.type,We=m.has(Ie),Ne=j.getClearColor(),Be=j.getClearAlpha(),Ke=Ne.r,ot=Ne.g,bt=Ne.b;We?(b[0]=Ke,b[1]=ot,b[2]=bt,b[3]=Be,U.clearBufferuiv(U.COLOR,0,b)):(M[0]=Ke,M[1]=ot,M[2]=bt,M[3]=Be,U.clearBufferiv(U.COLOR,0,M))}else Z|=U.COLOR_BUFFER_BIT}Y&&(Z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(Z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&U.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),L=P},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),j.dispose(),Le.dispose(),fe.dispose(),Ve.dispose(),De.dispose(),F.dispose(),_e.dispose(),ne.dispose(),Te.dispose(),Je.dispose(),pe.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",Mt),ye.removeEventListener("sessionend",yt),_t.stop()};function Qe(P){P.preventDefault(),bo("WebGLRenderer: Context Lost."),T=!0}function lt(){bo("WebGLRenderer: Context Restored."),T=!1;const P=at.autoReset,Y=Se.enabled,ae=Se.autoUpdate,Z=Se.needsUpdate,ie=Se.type;ht(),at.autoReset=P,Se.enabled=Y,Se.autoUpdate=ae,Se.needsUpdate=Z,Se.type=ie}function ke(P){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function wt(P){const Y=P.target;Y.removeEventListener("dispose",wt),Xt(Y)}function Xt(P){de(P),De.remove(P)}function de(P){const Y=De.get(P).programs;Y!==void 0&&(Y.forEach(function(ae){pe.releaseProgram(ae)}),P.isShaderMaterial&&pe.releaseShaderCache(P))}this.renderBufferDirect=function(P,Y,ae,Z,ie,Ie){Y===null&&(Y=Q);const We=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,Ne=_r(P,Y,ae,Z,ie);be.setMaterial(Z,We);let Be=ae.index,Ke=1;if(Z.wireframe===!0){if(Be=ne.getWireframeAttribute(ae),Be===void 0)return;Ke=2}const ot=ae.drawRange,bt=ae.attributes.position;let Xe=ot.start*Ke,xt=(ot.start+ot.count)*Ke;Ie!==null&&(Xe=Math.max(Xe,Ie.start*Ke),xt=Math.min(xt,(Ie.start+Ie.count)*Ke)),Be!==null?(Xe=Math.max(Xe,0),xt=Math.min(xt,Be.count)):bt!=null&&(Xe=Math.max(Xe,0),xt=Math.min(xt,bt.count));const jt=xt-Xe;if(jt<0||jt===1/0)return;Te.setup(ie,Z,Ne,ae,Be);let Ft,Dt=he;if(Be!==null&&(Ft=R.get(Be),Dt=Re,Dt.setIndex(Ft)),ie.isMesh)Z.wireframe===!0?(be.setLineWidth(Z.wireframeLinewidth*re()),Dt.setMode(U.LINES)):Dt.setMode(U.TRIANGLES);else if(ie.isLine){let xn=Z.linewidth;xn===void 0&&(xn=1),be.setLineWidth(xn*re()),ie.isLineSegments?Dt.setMode(U.LINES):ie.isLineLoop?Dt.setMode(U.LINE_LOOP):Dt.setMode(U.LINE_STRIP)}else ie.isPoints?Dt.setMode(U.POINTS):ie.isSprite&&Dt.setMode(U.TRIANGLES);if(ie.isBatchedMesh)if(Ce.get("WEBGL_multi_draw"))Dt.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{const xn=ie._multiDrawStarts,je=ie._multiDrawCounts,wn=ie._multiDrawCount,Tt=Be?R.get(Be).bytesPerElement:1,xs=De.get(Z).currentProgram.getUniforms();for(let vn=0;vn<wn;vn++)xs.setValue(U,"_gl_DrawID",vn),Dt.render(xn[vn]/Tt,je[vn])}else if(ie.isInstancedMesh)Dt.renderInstances(Xe,jt,ie.count);else if(ae.isInstancedBufferGeometry){const xn=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,je=Math.min(ae.instanceCount,xn);Dt.renderInstances(Xe,jt,je)}else Dt.render(Xe,jt)};function Ue(P,Y,ae,Z){L!==null&&P.isNodeMaterial&&L.setObject(Z,P),Me===!0&&me.setState(P,ae,!1),P.transparent===!0&&P.side===mn&&P.forceSinglePass===!1?(P.side=Un,P.needsUpdate=!0,bn(P,Y,Z),P.side=ps,P.needsUpdate=!0,bn(P,Y,Z),P.side=mn):bn(P,Y,Z)}this.compile=function(P,Y,ae=null){ae===null&&(ae=P),L!==null&&L.renderStart(P,Y,ae),w=fe.get(ae),w.init(Y),y.push(w),ae.traverseVisible(function(ie){ie.isLight&&ie.layers.test(Y.layers)&&(w.pushLight(ie),ie.castShadow&&w.pushShadow(ie))}),P!==ae&&P.traverseVisible(function(ie){ie.isLight&&ie.layers.test(Y.layers)&&(w.pushLight(ie),ie.castShadow&&w.pushShadow(ie))}),w.setupLights(),L!==null&&L.updateLights(w.state.lightsArray),Fe=this.localClippingEnabled,Me=me.init(this.clippingPlanes,Fe),Me===!0&&me.setGlobalState(this.clippingPlanes,Y),L!==null&&Se.render(w.state.shadowsArray,ae,Y);const Z=new Set;return P.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;const Ie=ie.material;if(Ie)if(Array.isArray(Ie))for(let We=0;We<Ie.length;We++){const Ne=Ie[We];Ue(Ne,ae,Y,ie),Z.add(Ne)}else Ue(Ie,ae,Y,ie),Z.add(Ie)}),w=y.pop(),L!==null&&L.renderEnd(),Z},this.compileAsync=function(P,Y,ae=null){const Z=this.compile(P,Y,ae);return new Promise(ie=>{function Ie(){if(Z.forEach(function(We){const Be=De.get(We).currentProgram;(Be===void 0||Be.isReady())&&Z.delete(We)}),Z.size===0){ie(P);return}setTimeout(Ie,10)}Ce.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let it=null;function Ye(P){it&&it(P)}function Mt(){_t.stop()}function yt(){_t.start()}const _t=new ed;_t.setAnimationLoop(Ye),typeof self<"u"&&_t.setContext(self),this.setAnimationLoop=function(P){it=P,ye.setAnimationLoop(P),P===null?_t.stop():_t.start()},ye.addEventListener("sessionstart",Mt),ye.addEventListener("sessionend",yt),this.render=function(P,Y){if(Y!==void 0&&Y.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;L!==null&&L.renderStart(P,Y);const ae=ye.enabled===!0&&ye.isPresenting===!0,Z=A!==null&&(O===null||ae)&&A.begin(E,O);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(Y),Y=ye.getCamera()),P.isScene===!0&&P.onBeforeRender(E,P,Y,O),w=fe.get(P,y.length),w.init(Y),w.state.textureUnits=Ve.getTextureUnits(),y.push(w),Ae.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?ve.setFromArrayCamera(Y):oe.setFromProjectionMatrix(Ae,ui,Y.reversedDepth),Fe=this.localClippingEnabled,Me=me.init(this.clippingPlanes,Fe),S=Le.get(P,_.length),S.init(),_.push(S),this.info.render.frame++,ye.enabled===!0&&ye.isPresenting===!0){const We=E.xr.getDepthSensingMesh();We!==null&&Lt(We,Y,-1/0,E.sortObjects)}Lt(P,Y,0,E.sortObjects),S.finish(),L!==null&&L.updateLights(w.state.lightsArray),E.sortObjects===!0&&S.sort(te,ue),le=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,le&&j.addToRenderList(S,P),this.info.autoReset===!0&&this.info.reset(),Me===!0&&me.beginShadows();const ie=w.state.shadowsArray;if(Se.render(ie,P,Y),Me===!0&&me.endShadows(),(Z&&A.hasRenderPass())===!1){const We=S.opaque,Ne=S.transmissive;if(w.setupLights(),Y.isArrayCamera){const Be=Y.cameras;if(Ne.length>0)for(let Ke=0,ot=Be.length;Ke<ot;Ke++){const bt=Be[Ke];on(We,Ne,P,bt)}le&&j.render(P);for(let Ke=0,ot=Be.length;Ke<ot;Ke++){const bt=Be[Ke];Gt(S,P,bt,bt.viewport)}}else Ne.length>0&&on(We,Ne,P,Y),le&&j.render(P),Gt(S,P,Y)}O!==null&&G===0&&(Ve.updateMultisampleRenderTarget(O),Ve.updateRenderTargetMipmap(O)),Z&&A.end(E),P.isScene===!0&&P.onAfterRender(E,P,Y),Te.resetDefaultState(),C=-1,N=null,y.pop(),y.length>0?(w=y[y.length-1],Ve.setTextureUnits(w.state.textureUnits),Me===!0&&me.setGlobalState(E.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?S=_[_.length-1]:S=null,L!==null&&L.renderEnd()};function Lt(P,Y,ae,Z){if(P.visible===!1)return;if(P.layers.test(Y.layers)){if(P.isGroup)ae=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Y);else if(P.isLight)w.pushLight(P),P.castShadow&&w.pushShadow(P);else if(P.isSprite){const We=Y.isArrayCamera?ve:oe;if(!P.frustumCulled||P.intersectsFrustum(We)){Z&&B.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Ae);const Ne=_e.update(P),Be=P.material;Be.visible&&S.push(P,Ne,Be,ae,B.z,null,Y)}}else if(P.isMesh||P.isLine||P.isPoints){const We=Y.isArrayCamera?ve:oe;if(!P.frustumCulled||P.intersectsFrustum(We)){const Ne=_e.update(P),Be=P.material;if(Z&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),B.copy(P.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),B.copy(Ne.boundingSphere.center)),B.applyMatrix4(P.matrixWorld).applyMatrix4(Ae)),Array.isArray(Be)){const Ke=Ne.groups;for(let ot=0,bt=Ke.length;ot<bt;ot++){const Xe=Ke[ot],xt=Be[Xe.materialIndex];xt&&xt.visible&&S.push(P,Ne,xt,ae,B.z,Xe,Y)}}else Be.visible&&S.push(P,Ne,Be,ae,B.z,null,Y)}}}const Ie=P.children;for(let We=0,Ne=Ie.length;We<Ne;We++)Lt(Ie[We],Y,ae,Z)}function Gt(P,Y,ae,Z){const{opaque:ie,transmissive:Ie,transparent:We}=P;w.setupLightsView(ae),Me===!0&&me.setGlobalState(E.clippingPlanes,ae),Z&&be.viewport(z.copy(Z)),ie.length>0&&kt(ie,Y,ae),Ie.length>0&&kt(Ie,Y,ae),We.length>0&&kt(We,Y,ae),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function on(P,Y,ae,Z){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Z.id]===void 0){const Xe=Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Z.id]=new Pn(1,1,{generateMipmaps:!0,type:Xe?ti:In,minFilter:Ai,samples:Math.max(4,Ze.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}const Ie=w.state.transmissionRenderTarget[Z.id],We=Z.viewport||z;Ie.setSize(We.z*E.transmissionResolutionScale,We.w*E.transmissionResolutionScale);const Ne=E.getRenderTarget(),Be=E.getActiveCubeFace(),Ke=E.getActiveMipmapLevel();E.setRenderTarget(Ie),E.getClearColor(K),$=E.getClearAlpha(),$<1&&E.setClearColor(16777215,.5),E.clear(),le&&j.render(ae);const ot=E.toneMapping;E.toneMapping=ji;const bt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),w.setupLightsView(Z),Me===!0&&me.setGlobalState(E.clippingPlanes,Z),kt(P,ae,Z),Ve.updateMultisampleRenderTarget(Ie),Ve.updateRenderTargetMipmap(Ie),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let xt=0,jt=Y.length;xt<jt;xt++){const Ft=Y[xt],{object:Dt,geometry:xn,material:je,group:wn}=Ft;if(je.side===mn&&Dt.layers.test(Z.layers)){const Tt=je.side;je.side=Un,je.needsUpdate=!0,Cn(Dt,ae,Z,xn,je,wn),je.side=Tt,je.needsUpdate=!0,Xe=!0}}Xe===!0&&(Ve.updateMultisampleRenderTarget(Ie),Ve.updateRenderTargetMipmap(Ie))}E.setRenderTarget(Ne,Be,Ke),E.setClearColor(K,$),bt!==void 0&&(Z.viewport=bt),E.toneMapping=ot}function kt(P,Y,ae){const Z=Y.isScene===!0?Y.overrideMaterial:null;for(let ie=0,Ie=P.length;ie<Ie;ie++){const We=P[ie],{object:Ne,geometry:Be,group:Ke}=We;let ot=We.material;ot.allowOverride===!0&&Z!==null&&(ot=Z),Ne.layers.test(ae.layers)&&Cn(Ne,Y,ae,Be,ot,Ke)}}function Cn(P,Y,ae,Z,ie,Ie){L!==null&&ie.isNodeMaterial&&L.setObject(P,ie),P.onBeforeRender(E,Y,ae,Z,ie,Ie),P.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),ie.onBeforeRender(E,Y,ae,Z,P,Ie),ie.transparent===!0&&ie.side===mn&&ie.forceSinglePass===!1?(ie.side=Un,ie.needsUpdate=!0,E.renderBufferDirect(ae,Y,Z,ie,P,Ie),ie.side=ps,ie.needsUpdate=!0,E.renderBufferDirect(ae,Y,Z,ie,P,Ie),ie.side=mn):E.renderBufferDirect(ae,Y,Z,ie,P,Ie),P.onAfterRender(E,Y,ae,Z,ie,Ie)}function ut(P){let Y=0;for(const ae of P)ae.texture!==null&&Y++;return Y}function bn(P,Y,ae){Y.isScene!==!0&&(Y=Q);const Z=De.get(P),ie=w.state.lights,Ie=w.state.shadowsArray,We=ie.state.version,Ne=pe.getParameters(P,ie.state,Ie,Y,ae,w.state.lightProbeGridArray),Be=pe.getProgramCacheKey(Ne);let Ke=Z.programs;Z.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?Y.environment:null,Z.fog=Y.fog;const ot=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;Z.envMap=F.get(P.envMap||Z.environment,ot),Z.envMapRotation=Z.environment!==null&&P.envMap===null?Y.environmentRotation:P.envMapRotation,Ke===void 0&&(P.addEventListener("dispose",wt),Ke=new Map,Z.programs=Ke,Z.programVariants=new Map);let bt=Ke.get(Be);if(bt!==void 0){if(Z.currentProgram===bt&&Z.lightsStateVersion===We)return bs(P,Ne),bt}else Ne.uniforms=pe.getUniforms(P),L!==null&&P.isNodeMaterial&&L.build(P,ae,Ne),P.onBeforeCompile(Ne,E),bt=pe.acquireProgram(Ne,Be),Ke.set(Be,bt),Z.uniforms=Ne.uniforms;const Xe=Z.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Xe.clippingPlanes=me.uniform),bs(P,Ne),Z.needsLights=zn(P),Z.lightsStateVersion=We,Z.needsLights&&(Xe.ambientLightColor.value=ie.state.ambient,Xe.lightProbe.value=ie.state.probe,Xe.sunLights.value=ie.state.sun,Xe.sunLightShadows.value=ie.state.sunShadow,Xe.directionalLights.value=ie.state.directional,Xe.directionalLightShadows.value=ie.state.directionalShadow,Xe.spotLights.value=ie.state.spot,Xe.spotLightShadows.value=ie.state.spotShadow,Xe.rectAreaLights.value=ie.state.rectArea,Xe.ltc_1.value=ie.state.rectAreaLTC1,Xe.ltc_2.value=ie.state.rectAreaLTC2,Xe.pointLights.value=ie.state.point,Xe.pointLightShadows.value=ie.state.pointShadow,Xe.hemisphereLights.value=ie.state.hemi,Xe.sunShadowMatrix.value=ie.state.sunShadowMatrix,Xe.sunShadowCascade.value=ie.state.sunShadowCascade,Xe.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,Xe.spotLightMatrix.value=ie.state.spotLightMatrix,Xe.spotLightMap.value=ie.state.spotLightMap,Xe.pointShadowMatrix.value=ie.state.pointShadowMatrix),Z.numLightProbeGrids=ut(w.state.lightProbeGridArray),Z.currentProgram=bt,Z.uniformsList=null,bt}function Ii(P,Y,ae,Z,ie){const Ie=De.get(P),We=Ie.currentProgram.id+","+Z+","+ie;let Ne=Ie.programVariants.get(We);return Ne===void 0?(Ne=bn(P,Y,ae),Ie.programVariants.set(We,Ne)):(Ie.currentProgram=Ne,Ie.uniformsList=null,Ie.outputColorSpace=Z,Ie.toneMapping=ie),Ne}function bi(P){if(P.uniformsList===null){const Y=P.currentProgram.getUniforms();P.uniformsList=ao.seqWithValue(Y.seq,P.uniforms)}return P.uniformsList}function bs(P,Y){const ae=De.get(P);ae.outputColorSpace=Y.outputColorSpace,ae.batching=Y.batching,ae.batchingColor=Y.batchingColor,ae.instancing=Y.instancing,ae.instancingColor=Y.instancingColor,ae.instancingMorph=Y.instancingMorph,ae.skinning=Y.skinning,ae.morphTargets=Y.morphTargets,ae.morphNormals=Y.morphNormals,ae.morphColors=Y.morphColors,ae.morphTargetsCount=Y.morphTargetsCount,ae.numClippingPlanes=Y.numClippingPlanes,ae.numIntersection=Y.numClipIntersection,ae.vertexAlphas=Y.vertexAlphas,ae.vertexTangents=Y.vertexTangents,ae.toneMapping=Y.toneMapping}function _r(P,Y,ae,Z,ie){Y.isScene!==!0&&(Y=Q),Ve.resetTextureUnits();const Ie=Y.fog,We=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?Y.environment:null,Ne=O===null?E.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:gt.workingColorSpace,Be=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Ke=F.get(Z.envMap||We,Be),ot=Z.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,bt=!!ae.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Xe=!!ae.morphAttributes.position,xt=!!ae.morphAttributes.normal,jt=!!ae.morphAttributes.color;let Ft=ji;Z.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Ft=E.toneMapping);const Dt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,xn=Dt!==void 0?Dt.length:0,je=De.get(Z),wn=w.state.lights;if(Me===!0&&(Fe===!0||P!==N)){const Ht=P===N&&Z.id===C;me.setState(Z,P,Ht)}let Tt=!1,xs=!1;Z.version===je.__version?je.needsLights&&je.lightsStateVersion!==wn.state.version||ie.isBatchedMesh&&je.batching===!1||!ie.isBatchedMesh&&je.batching===!0||ie.isBatchedMesh&&je.batchingColor===!0&&ie._colorsTexture===null||ie.isBatchedMesh&&je.batchingColor===!1&&ie._colorsTexture!==null||ie.isInstancedMesh&&je.instancing===!1||!ie.isInstancedMesh&&je.instancing===!0||ie.isSkinnedMesh&&je.skinning===!1||!ie.isSkinnedMesh&&je.skinning===!0||ie.isInstancedMesh&&je.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&je.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&je.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&je.instancingMorph===!1&&ie.morphTexture!==null||je.envMap!==Ke||Z.fog===!0&&je.fog!==Ie||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==me.numPlanes||je.numIntersection!==me.numIntersection)||je.vertexAlphas!==ot||je.vertexTangents!==bt||je.morphTargets!==Xe||je.morphNormals!==xt||je.morphColors!==jt||je.morphTargetsCount!==xn||je.numLightProbeGrids!==ut(w.state.lightProbeGridArray)?Tt=!0:(je.outputColorSpace!==Ne||je.toneMapping!==Ft)&&(xs=!0):(Tt=!0,je.__version=Z.version);let vn=je.currentProgram;(Tt===!0||xs===!0)&&(vn=xs===!0?Ii(Z,Y,ie,Ne,Ft):bn(Z,Y,ie),L&&Z.isNodeMaterial&&L.onUpdateProgram(Z,vn,je));let _a=!1,Zi=!1,vs=!1;const St=vn.getUniforms(),dn=je.uniforms;if(be.useProgram(vn.program)&&(_a=!0,Zi=!0,vs=!0),Z.id!==C&&(C=Z.id,Zi=!0),_a||N!==P){be.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),St.setValue(U,"projectionMatrix",P.projectionMatrix),St.setValue(U,"viewMatrix",P.matrixWorldInverse);const cn=St.map.cameraPosition;cn!==void 0&&cn.setValue(U,tt.setFromMatrixPosition(P.matrixWorld)),Ze.logarithmicDepthBuffer&&St.setValue(U,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&St.setValue(U,"isOrthographic",P.isOrthographicCamera===!0),N!==P&&(N=P,Zi=!0,vs=!0)}if(je.needsLights&&(wn.state.sunShadowMap.length>0&&St.setValue(U,"sunShadowMap",wn.state.sunShadowMap,Ve),wn.state.directionalShadowMap.length>0&&St.setValue(U,"directionalShadowMap",wn.state.directionalShadowMap,Ve),wn.state.spotShadowMap.length>0&&St.setValue(U,"spotShadowMap",wn.state.spotShadowMap,Ve),wn.state.pointShadowMap.length>0&&St.setValue(U,"pointShadowMap",wn.state.pointShadowMap,Ve)),ie.isSkinnedMesh){St.setOptional(U,ie,"bindMatrix"),St.setOptional(U,ie,"bindMatrixInverse");const Ht=ie.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),St.setValue(U,"boneTexture",Ht.boneTexture,Ve))}ie.isBatchedMesh&&(St.setOptional(U,ie,"batchingTexture"),St.setValue(U,"batchingTexture",ie._matricesTexture,Ve),St.setOptional(U,ie,"batchingIdTexture"),St.setValue(U,"batchingIdTexture",ie._indirectTexture,Ve),St.setOptional(U,ie,"batchingColorTexture"),ie._colorsTexture!==null&&St.setValue(U,"batchingColorTexture",ie._colorsTexture,Ve));const ii=ae.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&ge.update(ie,ae,vn),(Zi||je.receiveShadow!==ie.receiveShadow)&&(je.receiveShadow=ie.receiveShadow,St.setValue(U,"receiveShadow",ie.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&Y.environment!==null&&(dn.envMapIntensity.value=Y.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=dx()),Zi){if(St.setValue(U,"toneMappingExposure",E.toneMappingExposure),je.needsLights&&Wn(dn,vs),Ie&&Z.fog===!0&&we.refreshFogUniforms(dn,Ie),we.refreshMaterialUniforms(dn,Z,q,V,w.state.transmissionRenderTarget[P.id]),je.needsLights&&je.numLightProbeGrids>0){const Ht=x;let cn=0;for(const Fi of w.state.lightProbeGridArray)Fi.texture!==null&&(Ht.textures[cn]=Fi.texture,Ht.min[cn]=Fi.boundingBox.min,Ht.max[cn]=Fi.boundingBox.max,Ht.resolution[cn]=Fi.resolution,cn++);for(const Fi in Ht)Ht[Fi].length=cn;dn.probesSH.value=Ht.textures,dn.probesMin.value=Ht.min,dn.probesMax.value=Ht.max,dn.probesResolution.value=Ht.resolution}ao.upload(U,bi(je),dn,Ve)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(ao.upload(U,bi(je),dn,Ve),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&St.setValue(U,"center",ie.center),St.setValue(U,"modelViewMatrix",ie.modelViewMatrix),St.setValue(U,"normalMatrix",ie.normalMatrix),St.setValue(U,"modelMatrix",ie.matrixWorld),Z.uniformsGroups!==void 0){const Ht=Z.uniformsGroups;for(let cn=0,Fi=Ht.length;cn<Fi;cn++){const lh=Ht[cn];Je.update(lh,vn),Je.bind(lh,vn)}}return vn}function Wn(P,Y){P.ambientLightColor.needsUpdate=Y,P.lightProbe.needsUpdate=Y,P.sunLights.needsUpdate=Y,P.sunLightShadows.needsUpdate=Y,P.directionalLights.needsUpdate=Y,P.directionalLightShadows.needsUpdate=Y,P.pointLights.needsUpdate=Y,P.pointLightShadows.needsUpdate=Y,P.spotLights.needsUpdate=Y,P.spotLightShadows.needsUpdate=Y,P.rectAreaLights.needsUpdate=Y,P.hemisphereLights.needsUpdate=Y}function zn(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(P,Y,ae){const Z=De.get(P);Z.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),De.get(P.texture).__webglTexture=Y,De.get(P.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:ae,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,Y){const ae=De.get(P);ae.__webglFramebuffer=Y,ae.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(P,Y=0,ae=0){O=P,I=Y,G=ae;let Z=null,ie=!1,Ie=!1;if(P){const Ne=De.get(P);if(Ne.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(U.FRAMEBUFFER,Ne.__webglFramebuffer),z.copy(P.viewport),W.copy(P.scissor),ee=P.scissorTest,be.viewport(z),be.scissor(W),be.setScissorTest(ee),C=-1;return}else if(Ne.__webglFramebuffer===void 0)Ve.setupRenderTarget(P);else if(Ne.__hasExternalTextures)Ve.rebindTextures(P,De.get(P.texture).__webglTexture,De.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const ot=P.depthTexture;if(Ne.__boundDepthTexture!==ot){if(ot!==null&&De.has(ot)&&(P.width!==ot.image.width||P.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(P)}}const Be=P.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Ie=!0);const Ke=De.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ke[Y])?Z=Ke[Y][ae]:Z=Ke[Y],ie=!0):P.samples>0&&Ve.useMultisampledRTT(P)===!1?Z=De.get(P).__webglMultisampledFramebuffer:Array.isArray(Ke)?Z=Ke[ae]:Z=Ke,z.copy(P.viewport),W.copy(P.scissor),ee=P.scissorTest}else z.copy(se).multiplyScalar(q).floor(),W.copy(xe).multiplyScalar(q).floor(),ee=qe;if(ae!==0&&(Z=H),be.bindFramebuffer(U.FRAMEBUFFER,Z)&&be.drawBuffers(P,Z),be.viewport(z),be.scissor(W),be.setScissorTest(ee),ie){const Ne=De.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ne.__webglTexture,ae)}else if(Ie){const Ne=Y;for(let Be=0;Be<P.textures.length;Be++){const Ke=De.get(P.textures[Be]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Be,Ke.__webglTexture,ae,Ne)}}else if(P!==null&&ae!==0){const Ne=De.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ne.__webglTexture,ae)}C=-1};function fn(P){const Y=De.get(P);return(Y.__readFormat!==P.format||Y.__readType!==P.type)&&(Y.__readFormat=P.format,Y.__readType=P.type,Y.__formatReadable=Ze.textureFormatReadable(P.format),Y.__typeReadable=Ze.textureTypeReadable(P.type)),Y}this.readRenderTargetPixels=function(P,Y,ae,Z,ie,Ie,We,Ne=0){if(!(P&&P.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=De.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&We!==void 0&&(Be=Be[We],Array.isArray(Be)&&(Be=Be[0])),Be){be.bindFramebuffer(U.FRAMEBUFFER,Be);try{const Ke=P.textures[Ne],ot=Ke.format,bt=Ke.type;P.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ne);const Xe=fn(Ke);if(Xe.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xe.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=P.width-Z&&ae>=0&&ae<=P.height-ie&&U.readPixels(Y,ae,Z,ie,Ee.convert(ot),Ee.convert(bt),Ie)}finally{const Ke=O!==null?De.get(O).__webglFramebuffer:null;be.bindFramebuffer(U.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(P,Y,ae,Z,ie,Ie,We,Ne=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=De.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&We!==void 0&&(Be=Be[We],Array.isArray(Be)&&(Be=Be[0])),Be)if(Y>=0&&Y<=P.width-Z&&ae>=0&&ae<=P.height-ie){be.bindFramebuffer(U.FRAMEBUFFER,Be);const Ke=P.textures[Ne],ot=Ke.format,bt=Ke.type;P.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ne);const Xe=fn(Ke);if(Xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const xt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,xt),U.bufferData(U.PIXEL_PACK_BUFFER,Ie.byteLength,U.STREAM_READ),U.readPixels(Y,ae,Z,ie,Ee.convert(ot),Ee.convert(bt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);const jt=O!==null?De.get(O).__webglFramebuffer:null;be.bindFramebuffer(U.FRAMEBUFFER,jt);const Ft=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await bp(U,Ft,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,xt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Ie),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(xt),U.deleteSync(Ft),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,Y=null,ae=0){const Z=Math.pow(2,-ae),ie=Math.floor(P.image.width*Z),Ie=Math.floor(P.image.height*Z),We=Y!==null?Y.x:0,Ne=Y!==null?Y.y:0;Ve.setTexture2D(P,0),U.copyTexSubImage2D(U.TEXTURE_2D,ae,0,0,We,Ne,ie,Ie),be.unbindTexture()},this.copyTextureToTexture=function(P,Y,ae=null,Z=null,ie=0,Ie=0){let We,Ne,Be,Ke,ot,bt,Xe,xt,jt;const Ft=P.isCompressedTexture?P.mipmaps[Ie]:P.image;if(ae!==null)We=ae.max.x-ae.min.x,Ne=ae.max.y-ae.min.y,Be=ae.isBox3?ae.max.z-ae.min.z:1,Ke=ae.min.x,ot=ae.min.y,bt=ae.isBox3?ae.min.z:0;else{const St=Math.pow(2,-ie);We=Math.floor(Ft.width*St),Ne=Math.floor(Ft.height*St),P.isDataArrayTexture?Be=Ft.depth:P.isData3DTexture?Be=Math.floor(Ft.depth*St):Be=1,Ke=0,ot=0,bt=0}Z!==null?(Xe=Z.x,xt=Z.y,jt=Z.z):(Xe=0,xt=0,jt=0);const Dt=Ee.convert(Y.format),xn=Ee.convert(Y.type);let je;Y.isData3DTexture?(Ve.setTexture3D(Y,0),je=U.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Ve.setTexture2DArray(Y,0),je=U.TEXTURE_2D_ARRAY):(Ve.setTexture2D(Y,0),je=U.TEXTURE_2D),be.activeTexture(U.TEXTURE0),be.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,Y.flipY),be.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),be.pixelStorei(U.UNPACK_ALIGNMENT,Y.unpackAlignment);const wn=be.getParameter(U.UNPACK_ROW_LENGTH),Tt=be.getParameter(U.UNPACK_IMAGE_HEIGHT),xs=be.getParameter(U.UNPACK_SKIP_PIXELS),vn=be.getParameter(U.UNPACK_SKIP_ROWS),_a=be.getParameter(U.UNPACK_SKIP_IMAGES);be.pixelStorei(U.UNPACK_ROW_LENGTH,Ft.width),be.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ft.height),be.pixelStorei(U.UNPACK_SKIP_PIXELS,Ke),be.pixelStorei(U.UNPACK_SKIP_ROWS,ot),be.pixelStorei(U.UNPACK_SKIP_IMAGES,bt);const Zi=P.isDataArrayTexture||P.isData3DTexture,vs=Y.isDataArrayTexture||Y.isData3DTexture;if(P.isDepthTexture){const St=De.get(P),dn=De.get(Y),ii=De.get(St.__renderTarget),Ht=De.get(dn.__renderTarget);be.bindFramebuffer(U.READ_FRAMEBUFFER,ii.__webglFramebuffer),be.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let cn=0;cn<Be;cn++)Zi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,De.get(P).__webglTexture,ie,bt+cn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,De.get(Y).__webglTexture,Ie,jt+cn)),U.blitFramebuffer(Ke,ot,Ke+We,ot+Ne,Xe,xt,Xe+We,xt+Ne,U.DEPTH_BUFFER_BIT,U.NEAREST);be.bindFramebuffer(U.READ_FRAMEBUFFER,null),be.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(ie!==0||P.isRenderTargetTexture||De.has(P)){const St=De.get(P),dn=De.get(Y);be.bindFramebuffer(U.READ_FRAMEBUFFER,D),be.bindFramebuffer(U.DRAW_FRAMEBUFFER,X);for(let ii=0;ii<Be;ii++)Zi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,St.__webglTexture,ie,bt+ii):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,St.__webglTexture,ie),vs?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,dn.__webglTexture,Ie,jt+ii):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,dn.__webglTexture,Ie),ie!==0?U.blitFramebuffer(Ke,ot,Ke+We,ot+Ne,Xe,xt,Xe+We,xt+Ne,U.COLOR_BUFFER_BIT,U.NEAREST):vs?U.copyTexSubImage3D(je,Ie,Xe,xt,jt+ii,Ke,ot,We,Ne):U.copyTexSubImage2D(je,Ie,Xe,xt,Ke,ot,We,Ne);be.bindFramebuffer(U.READ_FRAMEBUFFER,null),be.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else vs?P.isDataTexture||P.isData3DTexture?U.texSubImage3D(je,Ie,Xe,xt,jt,We,Ne,Be,Dt,xn,Ft.data):Y.isCompressedArrayTexture?U.compressedTexSubImage3D(je,Ie,Xe,xt,jt,We,Ne,Be,Dt,Ft.data):U.texSubImage3D(je,Ie,Xe,xt,jt,We,Ne,Be,Dt,xn,Ft):P.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Ie,Xe,xt,We,Ne,Dt,xn,Ft.data):P.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Ie,Xe,xt,Ft.width,Ft.height,Dt,Ft.data):U.texSubImage2D(U.TEXTURE_2D,Ie,Xe,xt,We,Ne,Dt,xn,Ft);be.pixelStorei(U.UNPACK_ROW_LENGTH,wn),be.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Tt),be.pixelStorei(U.UNPACK_SKIP_PIXELS,xs),be.pixelStorei(U.UNPACK_SKIP_ROWS,vn),be.pixelStorei(U.UNPACK_SKIP_IMAGES,_a),Ie===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&U.generateMipmap(je),be.unbindTexture()},this.initRenderTarget=function(P){De.get(P).__webglFramebuffer===void 0&&Ve.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Ve.setTextureCube(P,0):P.isData3DTexture?Ve.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Ve.setTexture2DArray(P,0):Ve.setTexture2D(P,0),be.unbindTexture()},this.resetState=function(){I=0,G=0,O=null,be.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}}var Vn=Uint8Array,er=Uint16Array,mx=Int32Array,ud=new Vn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),fd=new Vn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),gx=new Vn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),dd=function(s,e){for(var t=new er(31),n=0;n<31;++n)t[n]=e+=1<<s[n-1];for(var i=new mx(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)i[r]=r-t[n]<<5|n;return{b:t,r:i}},pd=dd(ud,2),md=pd.b,bx=pd.r;md[28]=258,bx[258]=28;var xx=dd(fd,0),vx=xx.b,Ml=new er(32768);for(var Ot=0;Ot<32768;++Ot){var is=(Ot&43690)>>1|(Ot&21845)<<1;is=(is&52428)>>2|(is&13107)<<2,is=(is&61680)>>4|(is&3855)<<4,Ml[Ot]=((is&65280)>>8|(is&255)<<8)>>1}var Kr=(function(s,e,t){for(var n=s.length,i=0,r=new er(e);i<n;++i)s[i]&&++r[s[i]-1];var a=new er(e);for(i=1;i<e;++i)a[i]=a[i-1]+r[i-1]<<1;var o;if(t){o=new er(1<<e);var l=15-e;for(i=0;i<n;++i)if(s[i])for(var c=i<<4|s[i],h=e-s[i],u=a[s[i]-1]++<<h,d=u|(1<<h)-1;u<=d;++u)o[Ml[u]>>l]=c}else for(o=new er(n),i=0;i<n;++i)s[i]&&(o[i]=Ml[a[s[i]-1]++]>>15-s[i]);return o}),va=new Vn(288);for(var Ot=0;Ot<144;++Ot)va[Ot]=8;for(var Ot=144;Ot<256;++Ot)va[Ot]=9;for(var Ot=256;Ot<280;++Ot)va[Ot]=7;for(var Ot=280;Ot<288;++Ot)va[Ot]=8;var gd=new Vn(32);for(var Ot=0;Ot<32;++Ot)gd[Ot]=5;var _x=Kr(va,9,1),Mx=Kr(gd,5,1),xc=function(s){for(var e=s[0],t=1;t<s.length;++t)s[t]>e&&(e=s[t]);return e},oi=function(s,e,t){var n=e/8|0;return(s[n]|s[n+1]<<8)>>(e&7)&t},vc=function(s,e){var t=e/8|0;return(s[t]|s[t+1]<<8|s[t+2]<<16)>>(e&7)},yx=function(s){return(s+7)/8|0},Sx=function(s,e,t){return(t==null||t>s.length)&&(t=s.length),new Vn(s.subarray(e,t))},wx=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],li=function(s,e,t){var n=new Error(e||wx[s]);if(n.code=s,Error.captureStackTrace&&Error.captureStackTrace(n,li),!t)throw n;return n},Ex=function(s,e,t,n){var i=s.length,r=0;if(!i||e.f&&!e.l)return t||new Vn(0);var a=!t,o=a||e.i!=2,l=e.i;a&&(t=new Vn(i*3));var c=function(se){var xe=t.length;if(se>xe){var qe=new Vn(Math.max(xe*2,se));qe.set(t),t=qe}},h=e.f||0,u=e.p||0,d=e.b||0,f=e.l,g=e.d,v=e.m,p=e.n,m=i*8;do{if(!f){h=oi(s,u,1);var b=oi(s,u+1,3);if(u+=3,b)if(b==1)f=_x,g=Mx,v=9,p=5;else if(b==2){var w=oi(s,u,31)+257,_=oi(s,u+10,15)+4,y=w+oi(s,u+5,31)+1;u+=14;for(var A=new Vn(y),E=new Vn(19),T=0;T<_;++T)E[gx[T]]=oi(s,u+T*3,7);u+=_*3;for(var L=xc(E),H=(1<<L)-1,D=Kr(E,L,1),T=0;T<y;){var X=D[oi(s,u,H)];u+=X&15;var M=X>>4;if(M<16)A[T++]=M;else{var I=0,G=0;for(M==16?(G=3+oi(s,u,3),u+=2,I=A[T-1]):M==17?(G=3+oi(s,u,7),u+=3):M==18&&(G=11+oi(s,u,127),u+=7);G--;)A[T++]=I}}var O=A.subarray(0,w),C=A.subarray(w);v=xc(O),p=xc(C),f=Kr(O,v,1),g=Kr(C,p,1)}else li(1);else{var M=yx(u)+4,x=s[M-4]|s[M-3]<<8,S=M+x;if(S>i){l&&li(0);break}o&&c(d+x),t.set(s.subarray(M,S),d),e.b=d+=x,e.p=u=S*8,e.f=h;continue}if(u>m){l&&li(0);break}}o&&c(d+131072);for(var N=(1<<v)-1,z=(1<<p)-1,W=u;;W=u){var I=f[vc(s,u)&N],ee=I>>4;if(u+=I&15,u>m){l&&li(0);break}if(I||li(2),ee<256)t[d++]=ee;else if(ee==256){W=u,f=null;break}else{var K=ee-254;if(ee>264){var T=ee-257,$=ud[T];K=oi(s,u,(1<<$)-1)+md[T],u+=$}var k=g[vc(s,u)&z],V=k>>4;k||li(3),u+=k&15;var C=vx[V];if(V>3){var $=fd[V];C+=vc(s,u)&(1<<$)-1,u+=$}if(u>m){l&&li(0);break}o&&c(d+131072);var q=d+K;if(d<C){var te=r-C,ue=Math.min(C,q);for(te+d<0&&li(3);d<ue;++d)t[d]=n[te+d]}for(;d<q;++d)t[d]=t[d-C]}}e.l=f,e.p=W,e.b=d,e.f=h,f&&(h=1,e.m=v,e.d=g,e.n=p)}while(!h);return d!=t.length&&a?Sx(t,0,d):t.subarray(0,d)},Tx=new Vn(0),Ax=function(s){(s[0]!=31||s[1]!=139||s[2]!=8)&&li(6,"invalid gzip data");var e=s[3],t=10;e&4&&(t+=(s[10]|s[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!s[t++]);return t+(e&2)},Rx=function(s){var e=s.length;return(s[e-4]|s[e-3]<<8|s[e-2]<<16|s[e-1]<<24)>>>0};function Px(s,e){var t=Ax(s);return t+8>s.length&&li(6,"invalid gzip data"),Ex(s.subarray(t,-8),{i:2},new Vn(Rx(s)),e)}var Cx=typeof TextDecoder<"u"&&new TextDecoder,Lx=0;try{Cx.decode(Tx,{stream:!0}),Lx=1}catch{}function Nu(s,e){if(e===sp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===fl||e===gf){let t=s.getIndex();if(t===null){const r=[],a=s.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===fl)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function Dx(s){const e=new Map,t=new Map,n=s.clone();return bd(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function bd(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)bd(s.children[n],e.children[n],t)}class Nx extends xr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ox(t)}),this.register(function(t){return new zx(t)}),this.register(function(t){return new Bx(t)}),this.register(function(t){return new Jx(t)}),this.register(function(t){return new Yx(t)}),this.register(function(t){return new Zx(t)}),this.register(function(t){return new Hx(t)}),this.register(function(t){return new Vx(t)}),this.register(function(t){return new Wx(t)}),this.register(function(t){return new qx(t)}),this.register(function(t){return new kx(t)}),this.register(function(t){return new Xx(t)}),this.register(function(t){return new Gx(t)}),this.register(function(t){return new Kx(t)}),this.register(function(t){return new jx(t)}),this.register(function(t){return new Fx(t)}),this.register(function(t){return new Iu(t,pt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Iu(t,pt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new $x(t)})}load(e,t,n,i){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=jr.extractUrlBase(e);a=jr.resolveURL(c,this.path)}else a=jr.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Yf(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===xd){try{a[pt.KHR_BINARY_GLTF]=new Qx(e)}catch(u){i&&i(u);return}r=JSON.parse(a[pt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new f3(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case pt.KHR_MATERIALS_UNLIT:a[u]=new Ux;break;case pt.KHR_DRACO_MESH_COMPRESSION:a[u]=new e3(r,this.dracoLoader);break;case pt.KHR_TEXTURE_TRANSFORM:a[u]=new t3;break;case pt.KHR_MESH_QUANTIZATION:a[u]=new n3;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function Ix(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Wt(s,e,t){const n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const pt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Fx{constructor(e){this.parser=e,this.name=pt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new st(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],kn);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new xl(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new wo(h),c.distance=u;break;case"spot":c=new Qf(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Mi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class Ux{constructor(){this.name=pt.KHR_MATERIALS_UNLIT}getMaterialType(){return fs}extendParams(e,t,n){const i=[];e.color=new st(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],kn),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Zt))}return Promise.all(i)}}class kx{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=Wt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class Ox{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){const n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Pe(r,r)}return Promise.all(i)}}class zx{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){const n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}}class Bx{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){const n=Wt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class Gx{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){const n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}}class Hx{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){const n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(t.sheenColor=new st(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],kn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Zt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}}class Vx{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){const n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}}class Wx{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){const n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new st().setRGB(r[0],r[1],r[2],kn),Promise.all(i)}}class qx{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IOR}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){const n=Wt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class Xx{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){const n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new st().setRGB(r[0],r[1],r[2],kn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Zt)),Promise.all(i)}}class jx{constructor(e){this.parser=e,this.name=pt.EXT_MATERIALS_BUMP}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){const n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}}class Kx{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){const n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}}class Jx{constructor(e){this.parser=e,this.name=pt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class Yx{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class Zx{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class Iu{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class $x{constructor(e){this.name=pt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==Jn.TRIANGLES&&c.mode!==Jn.TRIANGLE_STRIP&&c.mode!==Jn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const g of u){const v=new et,p=new J,m=new un,b=new J(1,1,1),M=new s0(g.geometry,g.material,d);for(let S=0;S<d;S++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,S),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,S),l.SCALE&&b.fromBufferAttribute(l.SCALE,S),M.setMatrixAt(S,v.compose(p,m,b));let x=null;for(const S in l)if(S==="_COLOR_0"){const w=l[S];M.instanceColor=new vo(w.array,w.itemSize,w.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(x===null){const _=M.geometry;x=new Ut,x.name=_.name;for(const y in _.attributes)x.setAttribute(y,_.attributes[y]);for(const y in _.morphAttributes)x.morphAttributes[y]=_.morphAttributes[y];_.index!==null&&x.setIndex(_.index),x.morphTargetsRelative=_.morphTargetsRelative;for(const y of _.groups)x.addGroup(y.start,y.count,y.materialIndex);_.boundingBox!==null&&(x.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(x.boundingSphere=_.boundingSphere.clone()),x.drawRange.start=_.drawRange.start,x.drawRange.count=_.drawRange.count,x.userData=Object.assign({},_.userData),M.geometry=x}const w=l[S];x.setAttribute(S,new vo(w.array,w.itemSize,w.normalized))}Bt.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),f.push(M)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const xd="glTF",Cr=12,Fu={JSON:1313821514,BIN:5130562};class Qx{constructor(e){this.name=pt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Cr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==xd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Cr,r=new DataView(e,Cr);let a=0;for(;a<i;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===Fu.JSON){const c=new Uint8Array(e,Cr+a,o);this.content=n.decode(c)}else if(l===Fu.BIN){const c=Cr+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class e3{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=pt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const h in a){const u=yl[h]||h.toLowerCase();o[u]=a[h]}for(const h in e.attributes){const u=yl[h]||h.toLowerCase();if(a[h]!==void 0){const d=n.accessors[e.attributes[h]],f=rr[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const g in f.attributes){const v=f.attributes[g],p=l[g];p!==void 0&&(v.normalized=p)}u(f)},o,c,kn,d)})})}}class t3{constructor(){this.name=pt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class n3{constructor(){this.name=pt.KHR_MESH_QUANTIZATION}}class vd extends mr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,g=e*c,v=g-c,p=-2*f+3*d,m=f-d,b=1-p,M=m-d+u;for(let x=0;x!==o;x++){const S=a[v+x+o],w=a[v+x+l]*h,_=a[g+x+o],y=a[g+x]*h;r[x]=b*S+M*w+p*_+m*y}return r}}const i3=new un;class s3 extends vd{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return i3.fromArray(r).normalize().toArray(r),r}}const Jn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},rr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Uu={9728:Qt,9729:Jt,9984:lf,9985:to,9986:Ur,9987:Ai},ku={33071:Ti,33648:fo,10497:Cs},_c={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},yl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ss={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},r3={CUBICSPLINE:void 0,LINEAR:Qr,STEP:$r},Mc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function a3(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new pr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ps})),s.DefaultMaterial}function ws(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Mi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function o3(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(d)}if(i){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(d)}if(r){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function c3(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function l3(s){let e;const t=s.extensions&&s.extensions[pt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+yc(t.attributes):e=s.indices+":"+yc(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+yc(s.targets[n]);return e}function yc(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Sl(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function h3(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const u3=new et;class f3{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Ix,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?(this.textureLoader=new Zf(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new hm(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Yf(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return ws(r,o,i),Mi(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,h]of a.children.entries())r(h,o.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[pt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,a){n.load(jr.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const a=_c[i.type],o=rr[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new nn(c,a,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=_c[i.type],c=rr[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let v,p;if(f&&f!==u){const m=Math.floor(d/f),b="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let M=t.cache.get(b);M||(v=new c(o,m*f,i.count*f/h),M=new Jp(v,f/h),t.cache.add(b,M)),p=new Xl(M,l,d%f/h,g)}else o===null?v=new c(i.count*l):v=new c(o,d,i.count*l),p=new nn(v,l,g);if(i.sparse!==void 0){const m=_c.SCALAR,b=rr[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,S=new b(a[1],M,i.sparse.count*m),w=new c(a[2],x,i.sparse.count*l);o!==null&&(p=new nn(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let _=0,y=S.length;_<y;_++){const A=S[_];if(p.setX(A,w[_*l]),l>=2&&p.setY(A,w[_*l+1]),l>=3&&p.setZ(A,w[_*l+2]),l>=4&&p.setW(A,w[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Uu[d.magFilter]||Jt,h.minFilter=Uu[d.minFilter]||Ai,h.wrapS=ku[d.wrapS]||Cs,h.wrapT=ku[d.wrapT]||Cs,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Qt&&h.minFilter!==Jt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const a=i.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,g){t.parse(d,f,g)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;const f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,g){let v=f;t.isImageBitmapLoader===!0&&(v=function(p){const m=new tn(p);m.needsUpdate=!0,f(m)}),t.load(jr.resolveURL(d,r.path),v,void 0,g)})})}const u=h.then(function(d){return c===!0&&o.revokeObjectURL(l),Mi(d,a),d.userData.mimeType=a.mimeType||h3(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[pt.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[pt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[pt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Df,Ci.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Cf,Ci.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return pr}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[pt.KHR_MATERIALS_UNLIT]){const u=i[pt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{const u=r.pbrMetallicRoughness||{};if(o.color=new st(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],kn),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Zt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=mn);const h=r.alphaMode||Mc.OPAQUE;if(h===Mc.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Mc.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==fs&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Pe(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==fs&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==fs){const u=r.emissiveFactor;o.emissive=new st().setRGB(u[0],u[1],u[2],kn)}return r.emissiveTexture!==void 0&&a!==fs&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Zt)),Promise.all(c).then(function(){const u=new a(o);return r.name&&(u.name=r.name),Mi(u,r),t.associations.set(u,{materials:e}),r.extensions&&ws(i,u,r),u})}createUniqueName(e){const t=Pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[pt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Ou(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],h=l3(c),u=i[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[pt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Ou(new Ut,c,t),c.mode===Jn.TRIANGLE_STRIP?d=d.then(f=>Nu(f,gf)):c.mode===Jn.TRIANGLE_FAN&&(d=d.then(f=>Nu(f,fl))),i[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const h=a[l].material===void 0?a3(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){const v=h[f],p=a[f];let m;const b=c[f];if(p.mode===Jn.TRIANGLES||p.mode===Jn.TRIANGLE_STRIP||p.mode===Jn.TRIANGLE_FAN||p.mode===void 0){const M=r.isSkinnedMesh===!0,x=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");M&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=M&&x?new t0(v,b):new sn(v,b),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(p.mode===Jn.LINES)m=new Lf(v,b);else if(p.mode===Jn.LINE_STRIP)m=new Yl(v,b);else if(p.mode===Jn.LINE_LOOP)m=new a0(v,b);else if(p.mode===Jn.POINTS)m=new Nf(v,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&c3(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Mi(m,r),p.extensions&&ws(i,m,p),t.assignFinalMaterial(m),u.push(m)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&ws(i,u[0],r),u[0];const d=new en;r.extensions&&ws(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new $t(Co.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new la(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Mi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){const u=a[c];if(u){o.push(u);const d=new et;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Kl(o,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],g=i.samplers[f.sampler],v=f.target,p=v.node,m=i.parameters!==void 0?i.parameters[g.input]:g.input,b=i.parameters!==void 0?i.parameters[g.output]:g.output;v.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",b)),c.push(g),h.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],g=u[2],v=u[3],p=u[4],m=[];for(let M=0,x=d.length;M<x;M++){const S=d[M],w=f[M],_=g[M],y=v[M],A=p[M];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();const E=n._createAnimationTracks(S,w,_,y,A);if(E)for(let T=0;T<E.length;T++)m.push(E[T])}const b=new em(r,void 0,m);return Mi(b,i),b})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,u3)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){const f=h.userData.pivot,g=u[0];h.pivot=new J().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Pf:c.length>1?h=new en:c.length===1?h=c[0]:h=new Bt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Mi(h,r),r.extensions&&ws(n,h,r),r.matrix!==void 0){const u=new et;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){const u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new en;n.name&&(r.name=i.createUniqueName(n.name)),Mi(r,n),n.extensions&&ws(t,r,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){const d=l[h];d.parent!==null?r.add(Dx(d)):r.add(d)}const c=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof Ci||d instanceof tn)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){const a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}ss[r.path]===ss.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(ss[r.path]){case ss.weights:h=oa;break;case ss.rotation:h=ca;break;case ss.translation:case ss.scale:h=So;break;default:n.itemSize===1?h=oa:h=So;break}const u=i.interpolation!==void 0?r3[i.interpolation]:Qr,d=this._getArrayFromAccessor(n);for(let f=0,g=l.length;f<g;f++){const v=new h(l[f]+"."+ss[r.path],t.array,d,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Sl(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof ca?s3:vd;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function d3(s,e,t){const n=e.attributes,i=new pi;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new J(l[0],l[1],l[2]),new J(c[0],c[1],c[2])),o.normalized){const h=Sl(rr[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new J,l=new J;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const v=Sl(rr[d.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;const a=new Di;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function Ou(s,e,t){const n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(const a in n){const o=yl[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){const a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return gt.workingColorSpace!==kn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${gt.workingColorSpace}" not supported.`),Mi(s,e),d3(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?o3(s,e.targets,t):s})}var p3=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(s),r,a=WebAssembly.instantiate(i,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var b=new Uint8Array(m.length),M=0;M<m.length;++M){var x=m.charCodeAt(M);b[M]=x>96?x-97:x>64?x-39:x+4}for(var S=0,M=0;M<m.length;++M)b[S++]=b[M]<60?n[b[M]]:(b[M]-60)*64+b[++M];return b.buffer.slice(0,S)}function l(m,b,M,x,S,w,_){var y=m.exports.sbrk,A=x+3&-4,E=y(A*S),T=y(w.length),L=new Uint8Array(m.exports.memory.buffer);L.set(w,T);var H=b(E,x,S,T,w.length);if(H==0&&_&&_(E,A,S),M.set(L.subarray(E,E+x*S)),y(E-y(0)),H!=0)throw new Error("Malformed buffer data: "+H)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(m){var b={object:new Worker(m),pending:0,requests:{}};return b.object.onmessage=function(M){var x=M.data;b.pending-=x.count,b.requests[x.id][x.action](x.value),delete b.requests[x.id]},b}function g(m){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+p.name+";"+l.toString()+p.toString(),M=new Blob([b],{type:"text/javascript"}),x=URL.createObjectURL(M),S=u.length;S<m;++S)u[S]=f(x);for(var S=m;S<u.length;++S)u[S].object.postMessage({});u.length=m,URL.revokeObjectURL(x)}function v(m,b,M,x,S){for(var w=u[0],_=1;_<u.length;++_)u[_].pending<w.pending&&(w=u[_]);return new Promise(function(y,A){var E=new Uint8Array(M),T=++d;w.pending+=m,w.requests[T]={resolve:y,reject:A},w.object.postMessage({id:T,count:m,size:b,source:E,mode:x,filter:S},[E.buffer])})}function p(m){var b=m.data;self.ready.then(function(M){if(!b.id)return self.close();try{var x=new Uint8Array(b.count*b.size);l(M,M.exports[b.mode],x,b.count,b.size,b.source,M.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:x},[x.buffer])}catch(S){self.postMessage({id:b.id,count:b.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(m){g(m)},decodeVertexBuffer:function(m,b,M,x,S){l(r,r.exports.meshopt_decodeVertexBuffer,m,b,M,x,r.exports[c[S]])},decodeIndexBuffer:function(m,b,M,x){l(r,r.exports.meshopt_decodeIndexBuffer,m,b,M,x)},decodeIndexSequence:function(m,b,M,x){l(r,r.exports.meshopt_decodeIndexSequence,m,b,M,x)},decodeGltfBuffer:function(m,b,M,x,S,w){l(r,r.exports[h[S]],m,b,M,x,r.exports[c[w]])},decodeGltfBufferAsync:function(m,b,M,x,S){return u.length>0?v(m,b,M,h[x],c[S]):a.then(function(){var w=new Uint8Array(m*b);return l(r,r.exports[h[x]],w,m,b,M,r.exports[c[S]]),w})}}})();const Lr=new J;function Xn(s,e,t,n,i,r){const a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;Lr.copy(e),Lr[n]=0,Lr.normalize();const c=.5*a/(a+o),h=1-Lr.angleTo(s)/l;return Math.sign(Lr[t])===1?h*c:o/(a+o)+c+c*(1-h)}class ar extends Yi{constructor(e=1,t=1,n=1,i=2,r=.1){const a=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new J,c=new J,h=new J(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,v=new J,p=.5/a;for(let m=0,b=0;m<u.length;m+=3,b+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/g)){case 0:v.set(1,0,0),f[b+0]=Xn(v,c,"z","y",r,n),f[b+1]=1-Xn(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),f[b+0]=1-Xn(v,c,"z","y",r,n),f[b+1]=1-Xn(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),f[b+0]=1-Xn(v,c,"x","z",r,e),f[b+1]=Xn(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),f[b+0]=1-Xn(v,c,"x","z",r,e),f[b+1]=1-Xn(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),f[b+0]=1-Xn(v,c,"x","y",r,e),f[b+1]=1-Xn(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),f[b+0]=Xn(v,c,"x","y",r,e),f[b+1]=1-Xn(v,c,"y","x",r,t);break}}static fromJSON(e){return new ar(e.width,e.height,e.depth,e.segments,e.radius)}}function ni(s){return()=>(s^=s<<13,s^=s>>>17,s^=s<<5,(s>>>0)/4294967296)}const nt=Math.PI,Ge=nt/2,ce={tile:2,sign:10,film:12,mirror:13,sky:14,bakelite:18,alloy:19,rubber:20,lens:21,nickel:22,glass:23,paper:24,ink:25,pearl:26,varnish:27,frosted:28},Ri={cream:13157033,blue:6454135,lake:3958374,ink:1844775,rust:7750960,iron:7695971,silver:12500400,red:11220775,green:2444098,black:1382424},He=(s,e,t)=>new J(s,e,t);function m3(s){const e=new en,t=ni(51131),n=[],i=[],r=new Map,a=new Map,o={};let l=new et,c=e,h="hall",u=0;const d=(O,C)=>O+(C-O)*t(),f=O=>O[Math.floor(t()*O.length)],g=new Yi,v=new gn,p=new Map,m=(O=0,C=0,N=0)=>new un().setFromEuler(new Li(C,O,N,"YXZ")),b=(O,C,N,z=0,W=0,ee=0)=>new et().compose(He(O,C,N),m(z,W,ee),He(1,1,1));function M(O,C,N,z,W,ee=0,K=0){const $=l;l=l.clone().multiply(b(O,C,N,z,ee,K)),W(),l=$}function x(O,C,N,z,W,ee=0){const K=l,$=c,k=new en;return l.clone().multiply(b(C,N,z,ee)).decompose(k.position,k.quaternion,k.scale),k.userData.origin=k.position.clone(),k.name=O,o[O]=k,c.add(k),c=k,l=new et,W(k),c=$,l=K,k}const S=(O,C,N,z,W,ee)=>new pi(He(O-z/2,C-W/2,N-ee/2),He(O+z/2,C+W/2,N+ee/2)).applyMatrix4(l);function w(O,C,N,z,W=""){let ee=S(O,0,C,N,1,z);n.push({x0:ee.min.x,x1:ee.max.x,z0:ee.min.z,z1:ee.max.z,name:W})}function _(O,C,N,z,W,ee,K){let{min:$,max:k}=S(O,C,N,z,W,ee),V=new st(K);i.push([$.x,$.y,$.z,k.x,k.y,k.z,V.r,V.g,V.b])}let y=He(),A=He();function E(O,C,N,z,W,ee,K,$,k=0,V=null,q=null){const te=c===e?k===ce.sky?"sky":k===ce.tile?"ground":h:c.uuid;let ue=a.get(te);ue||(ue={part:c,p:[],n:[],uv:[],style:[],idx:[]},a.set(te,ue));const{p:se,n:xe,uv:qe,style:oe,idx:ve}=ue,Me=se.length/3,Fe=new et().compose(He(C,N,z),V||new un,He(W,ee,K)).premultiply(l),Ae=new ct().getNormalMatrix(Fe),tt=new st($),B=O.attributes;let Q=0;q!==null&&(r.has(q)||r.set(q,u++),Q=r.get(q));for(let le=0;le<B.position.count;le++){y.fromBufferAttribute(B.position,le).applyMatrix4(Fe),A.fromBufferAttribute(B.normal,le).applyNormalMatrix(Ae),se.push(y.x,y.y,y.z),xe.push(A.x,A.y,A.z),oe.push(tt.r,tt.g,tt.b,k);let re=B.uv.getX(le),U=B.uv.getY(le);q!==null&&(re=(Q%10+.006+re*.988)/10,U=1-(Math.floor(Q/10)+.006+(1-U)*.988)/10),qe.push(re,U)}if(O.index)for(const le of O.index.array)ve.push(Me+le);else for(let le=0;le<B.position.count;le++)ve.push(Me+le)}function T(O,C,N,z,W,ee,K,$=0,k=0){if(k>0){let V=new ar(z,W,ee,1,k);E(V,O,C,N,1,1,1,K,$),V.dispose()}else E(g,O,C,N,z,W,ee,K,$);c===e&&$!==ce.sky&&$!==ce.mirror&&Math.min(z,W,ee)>.058&&z*W*ee>.004&&_(O,C,N,z,W,ee,K)}function L(O,C,N,z,W,ee,K=3,$="y",k=10,V=1){let q=k+"-"+V;p.has(q)||p.set(q,new ia(V,1,1,k));let te=$==="x"?m(0,0,Ge):$==="z"?m(0,Ge):null;E(p.get(q),O,C,N,z,W,z,ee,K,te)}function H(O,C,N,z,W,ee,K,$=0,k=10){E(new Ns(1,k,Math.round(k*.7)),O,C,N,z,W,ee,K,$)}function D(O,C,N,z=3,W=14,ee=7){let K=new ma(O.map($=>He(...$)));E(new ba(K,W,C,ee,!1),0,0,0,1,1,1,N,z)}function X(O,C,N,z,W,ee,K="z",$=3){E(new ga(z,W,7,32),O,C,N,1,1,1,ee,$,K==="x"?m(Ge):K==="y"?m(0,Ge):null)}function I(O,C,N,z,W,ee,K=0,$=0,k=0,V=ce.sign,q=16777215){E(v,C,N,z,W,ee,1,q,V,m(K,$,k),O)}function G(){for(const[O,{part:C,p:N,n:z,uv:W,style:ee,idx:K}]of a){let $=new Ut;for(let[V,q,te]of[["position",N,3],["normal",z,3],["uv",W,2],["surface",ee,4]])$.setAttribute(V,new mt(q,te));$.setIndex(K),$.computeBoundingSphere();const k=new sn($,s);k.name=O,k.frustumCulled=!0,C.add(k)}a.clear()}return{root:e,pick:f,rand:d,r:t,block:w,stamp:_,box:T,rod:L,ball:H,panel:I,hoop:X,group:M,mobile:x,tube:D,draw:E,moving:o,labels:r,voxels:i,blockers:n,flush:G,setZone:O=>h=O}}function g3(s){const{box:e,ball:t,tube:n,rod:i,group:r,hoop:a,panel:o}=s,l=ni(88723),c=(u,d)=>u+(d-u)*l(),h=2435110;s.setZone("counter"),r(2.24,0,3.429,-Ge,()=>{for(let u=0;u<4;u++)r(-.348+.002*u,1.003+u*.00155,.297+u*.005,.114-.078*u,()=>{e(0,0,0,.164,.0015,.098,11968368,24),o("visitor",0,92e-5,0,.163,.097,0,-Ge)});r(-.388,1.003,.13,.174,()=>{i(0,.009,0,.063,.018,h,18,"y",36),a(0,.019,0,.059,.002,11509113,"y",19),i(0,.019,0,.052,.004,8463902,6,"y",32),i(-.083,.058,0,.025,.018,6763297,27,"y",28),i(-.083,.028,0,.014,.044,3546131,18,"y",24,.784),t(-.083,.076,0,.021,.025,.021,5317397,27,20),i(-.083,.005,0,.02,.01,8592407,7,"y",28)});for(let u=0;u<48;u++)l();for(const u of[-1.464,-.51,.51,1.464])for(let d=0;d<8;d++)i(u,1.106+d*.167,.049,.0063,.022,6049857,3,"z",6);for(let u=0;u<6;u++)e(.878,1.004+u*.004,.286,.36,.002,.241,u%2?6837314:11244664,6);e(.86,1.034,.269,.382,.019,.266,4138786,7,.005),o("ledger",.867,1.045,.278,.355,.24,0,-Ge),i(.655,1.019,.418,.009,.207,1120022,7,"x"),i(.569,1.019,.418,.0095,.023,11375217,3,"x")});for(let u=0;u<3;u++){const d=-4.45-10*u;r(2.18,0,d,-Ge,()=>{for(let f of[-1,1]){e(0,2.302,f*.073,1.737,.061,.068,4540993,3),e(0,.021,f*.079,1.812,.009,.024,6708556,3);for(let g=-8;g<9;g+=2)i(g*.103,2.302,f*.113,.01,.011,7826007,3,"z",6)}for(let f of[1.805,1.952,2.116])i(1.14,f,.201,.039,.016,5723723,3,"z");for(let f of[-1,1])for(let g=0;g<13;g++)i(.942*f,g*.171+.126,.218,.006,.038,6905418,3,"z",7)})}for(let u=0;u<9;u++){const d=4-u*4.03;s.setZone("broken"+u);for(let f=0;f<112;f++){const g=(l()<.5?-1:1)*(1.92-Math.pow(l(),2.66)*1.119),v=.008+.146*Math.pow(l(),4),p=d+c(-2.54,1.49),m=c(.002,.02);r(g,m*.24+.003,p,l()*6,()=>t(0,0,0,v*.701,m,v,l()<.38?4472116:12102545,1,4),c(-.165,.165))}if(u%2===0)for(let f=0;f<4;f++){const g=[];for(let v=0;v<=11;v++){const p=v/11;g.push([1.319-.54*p+.062*Math.sin(9*p+f),3.45-Math.sin(Math.PI*p)*(1.117+.085*f),d+.72-.028*f+p*(1.2+.322*f)])}n(g,f===1?.019:.009,f===3?5646106:2370342,7,26)}if(u===2||u===5||u===8){const f=-7.79-10*(u-2)/3;r(2.086,.857,f,-Ge,()=>{e(0,.337,-.038,1.155,.72,.061,3747625,3);for(let g of[-.023,.696])e(0,g,0,1.182,.063,.093,5850171,3)});for(let g=0;g<7;g++){let v=f+(.486-g*.162);r(2.089,.861,v,-Ge,()=>{e(0,.32,.02,.021,.643,.043,5850171,3),i(0,-.06,-.042,.048,.177,6639940,3,"x"),e(0,.446,.012,.11,.073,.014,11506540,5)})}}}s.setZone("linework");for(let[u,d]of[[-1.54,-1.889],[1.47,-9.794],[-1.41,-19.48],[5.39,-5.219],[3.925,-15.639],[7.711,-26.17]]){const f=[];for(let p=0;p<=64;p++){let m=p/64,b=5.73*m+1.97*Math.sin(6.75*m);f.push([u+.536*Math.cos(b)+m*.172,.013+.024*Math.sin(2.79*m),d+.53*Math.sin(b)-m*.846])}n(f,.009,2696738,7,83,6);let[g,,v]=f.at(-1);e(g,.029,v,.049,.04,.082,7694430,7,.006);for(let p of[-1,1])e(g+p*.009,.03,v+.047,.004,.014,.026,9338996,3)}}function _d(s){const{box:e,rod:t,ball:n,hoop:i,group:r,mobile:a,tube:o,panel:l,draw:c}=s,{cream:h,ink:u,green:d,silver:f,iron:g}=Ri,{rubber:v,alloy:p,pearl:m,glass:b,nickel:M}=ce,x=ni(792657),S=2239270,w=10720369;function _(I,G,O,C=.0071){t(I,G,O,C,C*.57,f,M,"z",9),r(I,G,O+C*.31,0,()=>e(0,0,0,C*1.49,C*.324,7e-4,u,v),0,x()*nt)}function y(I,G,O,C,N){r(G,O,C,0,()=>{t(0,0,0,N*1.32,.022,S,v,"z",32),t(0,0,.011,N*1.193,.024,w,p,"z",36),i(0,0,.021,N*1.12,.006,g,"z",M),i(0,0,.024,N*1.014,.004,u,"z",v),t(0,0,.025,N,.014,4262924,b,"z",32),n(0,0,.03,N*.971,N*.971,N*.804,3214091,b,26),a(I,0,0,.032,()=>n(0,0,0,N*.986,N*.986,N*.814,16529697,ce.lens,36));for(let z=0;z<3;z++){const W=z*2*nt/3+.5;_(N*1.223*Math.cos(W),N*1.223*Math.sin(W),.023,.0042)}})}function A(I){r(1.145,1.511,.174,0,()=>{e(0,0,0,.242,.412,.078,5331275,4,.014),e(0,0,.038,.219,.393,.021,10261114,22,.009);for(let G of[-.088,.088])for(let O of[-.173,.173])_(G,O,.051);y("light"+I,0,.049,.054,.071);for(let G=-3;G<=3;G++)e(G*.023,-.147,.051,.009,.039,.003,2432793,20,.001);e(0,-.087,.051,.171,.053,.005,u,20),l("station"+I,0,-.087,.055,.162,.047,0,0,0,ce.ink),o([[0,.188,-.006],[0,.284,-.011],[-.013,.351,-.026],[-.012,.686,-.031]],.011,6906703,M);for(let G of[.358,.556])e(-.014,G,-.022,.055,.017,.018,w,3)})}function E(I){e(0,0,0,.216,.308,.059,7760209,3,.021),e(0,0,.034,.213,.303,.045,13024675,m,.021);for(let G of[-.081,.081])for(let O of[-.129,.129])_(G,O,.056);e(0,.017,.058,.168,.19,.009,6050369,v,.004),e(0,.017,.065,.159,.182,.008,10655612,M,.003);for(let G=-4;G<=4;G++)e(G*.015,.089,.07,.007,.017,.004,u,v,.002);i(0,.013,.07,.061,.006,w,"z",p),t(0,.013,.076,.055,.022,2689026,20,"z",40),t(0,.013,.088,.049,.019,8659739,b,"z",42,.94),a("led"+I,0,.013,.092,()=>{n(0,0,0,.049,.049,.016,16007724,ce.lens,26),i(0,0,.005,.046,.002,11285792,"z",b)}),l("call",0,-.102,.058,.145,.038,0,0,0,ce.ink);for(let G=0;G<4;G++)t(0,-.149-G*.008,0,.015,.006,u,20);o([[0,-.158,0],[.047,-.325,.054],[.022,-.46,.087],[-.091,-.501,.08],[-.162,-.388,.004],[-.161,-.221,-.025]],.007,10917747,20,33),e(-.161,-.241,-.026,.057,.086,.036,h,m,.007)}function T(I,G,O,C,N,z,W,ee=0){const K=new gn(1,1,19,1),$=K.attributes.position;for(let k=0;k<$.count;k++){const V=$.getX(k)*W*2+ee;$.setXYZ(k,N*Math.sin(V),z*$.getY(k),N*Math.cos(V))}K.computeVertexNormals(),c(K,G,O,C,1,1,1,16777215,ce.ink,null,I)}function L(I,G,O,C,N,z,W){const ee=[8799523,3233602,13813415,7816999][z],K=[3744041,13223597,5726041,8464928][z];r(I,G,O,W,()=>{const $=N*.613,k=z===2?.84:.62;if(t(0,$*.5,0,C,$,ee,b,"y",20),t(0,$+.059*N,0,C,.118*N,ee,b,"y",20,k),t(0,N*.779,0,C*k,N*.096,ee,b,"y",20),t(0,N*.91,0,C*(k+.126),N*.18,K,z===1?M:m,"y",22),t(0,N*.842,0,C*(k+.139),.003,w,p,"y",20),t(0,.003,0,C*1.023,.006,S,b,"y",20),T("rx"+z,0,$*.56,0,C+76e-5,N*.367,1.98),z===0||z===2)for(let V=0;V<10;V++)r(0,0,0,.53*V,()=>{t(0,N*.931,C*(k+.114),.00154,N*.104,K,m,"y",5)})})}function H(I,G,O,C,N,z,W,ee=1){r(I,G,O,W,()=>{e(0,z/2,0,C,z,N,12433570,ce.paper,.003),l("rx"+ee,0,z+7e-4,0,C*.953,N*.968,0,-Ge,0,ce.ink),l("rx"+ee,0,z*.5,N*.501,C*.94,z*.947,0,0,0,ce.ink),e(C*.45,z*.5,0,.011,z+.001,N+.001,ee===3?10171169:d,26)})}function D(){o([[.133,1.875,0],[.133,1.923,0],[.169,1.925,0],[.183,1.889,0],[.181,1.878,0]],.0024,14802380,m),e(.16,1.766,0,.133,.238,.029,9213315,26,.013),n(.16,1.75,0,.063,.101,.038,9278337,26,14);for(let I of[-1,1])e(.16+I*.067,1.773,0,.004,.21,.013,7764838,M),l("drip",.16,1.758,.038*I,.095,.127,I>0?0:nt,0,0,ce.ink),t(.16+.019*I,1.634,0,.012,.033,9011047,m);for(let I=0;I<8;I++)e(.109,1.697+I*.016,.021,I%2?.022:.012,.002,.003,u);t(.179,1.563,0,.011,.098,6910557,b,"y",14),t(.179,1.584,0,.012,.021,h,m),o([[.179,1.517,0],[.181,1.44,.033],[.22,1.107,.056],[.143,.624,.111],[.169,.494,.158],[.271,.523,.192],[.347,.812,.193]],.0037,10656627,m,37),e(.22,1.081,.059,.031,.057,.021,4683654,m,.006),t(.231,1.09,.064,.013,.029,h,M,"x",14)}function X(){r(7,0,-22.428,nt,()=>{e(0,.086,0,2.397,.172,.582,S,3),e(0,.554,0,2.491,.887,.621,4278082,4,.014),e(0,1.007,0,2.57,.058,.705,8029300,M,.009);for(const I of[-1,1])e(I*1.226,.555,0,.036,.897,.64,h,4),e(I*1.27,1.033,0,.018,.033,.689,f,22);e(0,1.084,-.34,2.532,.133,.023,f,22,.008),e(0,.971,.332,2.506,.029,.021,11578774,22,.004);for(let I=0;I<4;I++){const G=(I-1.5)*.607;for(let O=0;O<2;O++){const C=O?.829:.443,N=O?.236:.511,z=I===1&&O?.134:0;if(z){e(G,C-.109,.376,.599,.016,.16,g,4);for(let K of[-1,1])e(G+K*.29,C,.369,.013,.201,.154,h,4);for(let K=0;K<4;K++)H(G-.181+.122*K,C-.097,.392,.11,.132,.093,.09,K)}const W=.329+z;e(G,C,W,.592,N,.036,O?10657421:7178627,4,.009);const ee=C+(O?.013:.17);for(let K of[-1,1])t(G+.106*K,ee,W+.047,.011,.055,f,M,"z",16),O||e(G-.289,C+K*.17,W+.021,.019,.077,.009,7828328,3);if(t(G,ee,W+.073,.012,.236,f,p,"x",16),e(G,ee-.077,W+.02,.142,.051,.009,w,M),l("rx"+I,G,ee-.077,W+.025,.126,.036,0,0,0,ce.ink),!O)for(let K=0;K<4;K++)e(G,C-.114-.018*K,W+.02,.254,.008,.004,S,v)}}for(let I=0;I<6;I++)r(-1.031+I*.062,1.193,-.104,0,()=>{e(0,0,0,.053,.308,.323,I%2?d:5908256,6,.004),l("folder",0,0,.164,.043,.267,0,0,0,ce.ink),t(0,-.102,.169,.009,.008,u,M,"z",12)},0,I===5?-.134:-.009);H(.017,1.036,-.092,.34,.22,.087,.089),H(.043,1.123,-.092,.3,.191,.102,-.061,2);for(let I=0;I<3;I++)L(.903+I*.092,1.036,-.085,.039,.194,I,x()-.5)})}return{screw:_,hallLight:A,button:E,vial:L,carton:H,drip:D,consoleCabinet:X,signal:y}}const Sc=new J(1.969,1.523,2.41),zu=new J(-.092,-.888,.451).normalize();function b3(s){const{rod:e,group:t,hoop:n,box:i,tube:r,ball:a,draw:o}=s,l=9994330,c=1382163,h=1788227,u=14926482;function d(f,g,v){const p=new th(f.map(([m,b])=>new Pe(m,b)),76);o(p,0,0,0,1,1,1,g,v),p.dispose()}t(-1.267,1.003,.215,0,()=>{e(0,.004,0,.126,.008,c,ce.rubber,"y",54),d([[.124,.006],[.127,.011],[.127,.026],[.123,.035],[.112,.043],[.071,.05],[.047,.06],[.041,.067],[.041,.081],[0,.081]],h,ce.bakelite);for(const[p,m]of[[.017,.126],[.035,.123],[.071,.041]])n(0,p,0,m,.0024,l,"y",ce.alloy);e(0,.089,0,.026,.028,l,ce.alloy,"y",32),e(0,.173,0,.015,.151,5326647,ce.nickel,"y",40),e(0,.255,0,.023,.04,l,ce.alloy,"y",24);for(let p=0;p<4;p++)n(0,.239+p*.008,0,.023,.002,c,"y",ce.rubber);t(-.013,.047,.079,0,()=>{e(0,0,0,.017,.013,l,ce.alloy,"y",24),i(0,.009,0,.017,.014,.022,c,ce.bakelite,.003),i(0,.017,.004,.002,.001,.008,u,ce.pearl)},.129),r([[0,.021,-.115],[-.075,.009,-.136],[-.186,.006,-.101],[-.272,.009,-.142],[-.312,-.178,-.31]],.0045,c,ce.rubber,24);const f=new ma([[0,.256,0],[-.005,.439,.019],[.043,.599,.028],[.161,.676,.047],[.201,.612,.046]].map(p=>new J(...p)));o(new ba(f,84,.012,12,!1),0,0,0,1,1,1,4801592,ce.nickel);const g=new ga(.0117,.0019,5,16),v=new J(0,0,1);for(let p=0;p<114;p++){const m=(p+.5)/114,b=f.getPointAt(m),M=new un().setFromUnitVectors(v,f.getTangentAt(m));o(g,b.x,b.y,b.z,1,1,1,7891791,ce.alloy,M)}g.dispose()}),t(-1.019,1.523,.271,0,()=>{e(0,.101,0,.034,.046,c,ce.bakelite,"y",48);for(let f=0;f<6;f++)n(0,.078+f*.006,0,.033,.00135,l,"y",ce.alloy);i(0,.104,-.005,.02,.036,.118,6837555,ce.alloy,.004),e(0,.104,0,.024,.145,l,ce.alloy,"z",22);for(let f of[-1,1])e(0,.104,f*.076,.016,.018,h,ce.bakelite,"z",8),i(0,.104,f*.091,.042,.008,.009,l,ce.nickel,.003);d([[.147,-.063],[.15,-.058],[.148,-.052],[.141,-.05],[.133,-.033],[.119,.012],[.101,.041],[.076,.057],[.055,.062],[.049,.076],[.033,.078],[0,.079]],h,ce.bakelite),d([[.031,.075],[.046,.07],[.051,.058],[.071,.054],[.096,.038],[.114,.01],[.129,-.035],[.138,-.057],[.145,-.063]],u,32),n(0,-.06,0,.146,.0042,l,"y",ce.alloy),n(0,.062,0,.054,.0026,l,"y",ce.nickel);for(let f=0;f<22;f++){const g=f*2*nt/22;t(.065*Math.sin(g),.061,.065*Math.cos(g),g,()=>i(0,0,0,.009,.003,.003,c,7))}e(0,.043,0,.026,.056,12629658,ce.pearl,"y",28),a(0,-.011,0,.032,.047,.032,16763271,31,32)},-.103,.47)}const Md=.136,x3=[-.695,1.003,.304];function v3(s){const{rod:e,box:t,hoop:n,tube:i,group:r,draw:a,ball:o,panel:l,mobile:c}=s,{bakelite:h,alloy:u,rubber:d}=ce,f=1710359,g=2433822,v=592651,p=12168336;function m(x,S,w,_){const y=[],A=[],E=[];x.forEach(([H,D,X,I,G,O=0],C)=>{const N=z=>Math.sign(z)*Math.pow(Math.abs(z),G);for(let z=0;z<72;z++){const W=z*2*nt/72,ee=N(Math.cos(W))*D,K=N(Math.sin(W))*X;if(S==="y"?y.push(ee,H-K*O,I+K):y.push(H,I+ee,K),A.push(z/72,C/(x.length-1)),!C)continue;const $=(C-1)*72+z,k=(C-1)*72+(z+1)%72;S==="y"?E.push($,$+72,k,k,$+72,k+72):E.push($,k,$+72,k,k+72,$+72)}});const L=new Ut;L.setAttribute("position",new mt(y,3)),L.setAttribute("uv",new mt(A,2)),L.setIndex(E),L.computeVertexNormals(),a(L,0,0,0,1,1,1,w,_)}const b=(x,S,w,_,y,A,E=u)=>a(new ga(_,y,10,88),x,S,w,1,1,1,A,E),M=(x,S,w,_,y=u)=>e(0,0,S,x,w,_,y,"z",88);r(...x3,Md,()=>{t(0,.009,0,.31,.018,.36,v,d,.009),t(0,.021,0,.314,.012,.362,3157543,h,.005),t(0,.027,0,.313,.004,.361,v,d,.002),m([[.027,.154,.176,0,.247],[.032,.158,.181,0,.247],[.044,.157,.18,0,.247],[.056,.154,.177,0,.253],[.068,.151,.176,0,.27,.027],[.103,.143,.165,-.002,.285,.177],[.159,.137,.149,-.003,.29,.492],[.167,.133,.146,-.003,.286,.531],[.17,.126,.14,-.003,.294,.545],[.17,.106,.125,-.003,.341,.545],[.17,.001,.001,-.003,.6,.545]],"y",f,h);for(let _ of[-1,1]){for(let A=0;A<7;A++)t(_*.15,.052,-.118+A*.016,.007,.023,.007,v,d,.003);const y=_*.103;for(let A of[-.156,-.081])t(y,.239,A,.033,.089,.029,f,h,.012),t(y,.279,A,.032,.016,.032,g,h,.008);e(y,.259,-.118,.011,.054,p,u,"y",24),e(y,.278,-.118,.014,.012,v,d,"y",26)}r(0,.1465,.052,0,()=>{M(.118,0,.018,v,h),b(0,0,.007,.114,.0045,g,h),M(.109,.01,.008,p),b(0,0,.014,.108,.00195,11972002),M(.106,.015,.003,15127989,ce.paper);const _=new Hf;_.absarc(0,0,.106,0,nt*2,!1);const y=[];for(let E=0;E<10;E++){const T=(34+E*29.53)*nt/180,L=.0812*Math.cos(T),H=.0812*Math.sin(T),D=new ml;D.absarc(L,H,.01791,0,nt*2,!0),_.holes.push(D),y.push([L,H,E]),l("dial"+(E+1)%10,L,H,.0168,.029,.029,0,0,0,ce.ink)}const A=new eh(_,{depth:.005,bevelSegments:3,bevelThickness:.001,bevelSize:.001,curveSegments:24,steps:1});a(A,0,0,.019,1,1,1,7695191,u);for(const[E,T]of y)b(E,T,.024,.0189,96e-5,14143673);b(0,0,.024,.103,.00168,p),M(.059,.024,.011,g,h),b(0,0,.03,.055,.00165,p),b(0,0,.032,.047,.0024,8288360),M(.044,.03,.004,15721676,ce.paper),l("extension",0,0,.0324,.068,.055,0,0,0,ce.ink),b(0,0,.034,.043,.00145,14209211),r(.103,-.028,.028,-.088,()=>{t(0,0,0,.053,.009,.018,14077362,u,.0024),t(.022,0,-.012,.011,.012,.036,p,u,.002);for(let E of[-.018,.011])e(E,0,.0096,.0025,.002,13616804,u,"z",12)},.139,-.27)},-1.045),c("phone",0,.292,-.118,()=>{const _=[[0,.028,.033,.01,.597],[.051,.029,.034,.008,.603],[.103,.031,.035,-.003,.653],[.139,.034,.043,-.017,.823],[.161,.031,.041,-.024,.876],[.183,.025,.035,-.035,.939],[.195,.002,.004,-.047,1]];m([..._.slice(1).reverse().map(([y,...A])=>[-y,...A]),..._],"x",f,h);for(const y of[-1,1])r(y*.167,-.047,0,0,()=>{m([[-.048,.045,.045,0,1],[-.021,.061,.061,0,1],[.006,.059,.059,0,1],[.023,.054,.054,0,1],[.039,.043,.043,0,1],[.051,.026,.026,0,1],[.055,.001,.001,0,1]],"y",f,h),e(0,-.027,0,.062,.018,g,h,"y",64,.989);for(const[A,E,T]of[[-.017,.061,.0016],[-.024,.061,.0023],[-.033,.061,.0016],[-.04,.055,.0024]])n(0,A,0,E,T,A===-.017?v:f,"y",h);for(let A=0;A<42;A++){const E=A*2*nt/42;e(.0617*Math.cos(E),-.027,.0617*Math.sin(E),93e-5,.009,g,h,"y",6)}e(0,-.043,0,.055,.014,f,h,"y",48,.98);for(let A=-3;A<=3;A++)for(let E=-3;E<=3;E++)E*E+A*A<=10&&e(E*.011,-.0504,A*.011,.0028,.001,v,d,"y",8)},0,y*.219);e(-.225,-.052,0,.012,.044,v,d,"x",20);for(let y=0;y<7;y++)n(-.214-.005*y,-.052,0,.012,.002,f,"x",d)});const x=[],S=new ma([[-.27,.227,.008],[-.277,.133,.086],[-.253,.027,.159],[-.258,.005,.268],[-.268,-.184,.304],[-.238,-.377,.298],[-.157,-.411,.294],[-.128,-.217,.283],[-.141,-.021,.251],[-.185,.019,.189],[-.186,.035,.127]].map(([_,y,A])=>new J(_,y,A))),w=S.computeFrenetFrames(588,!1);for(let _=0;_<=588;_++){const y=_/588,A=y*82*2*nt,E=S.getPointAt(y),T=.0115*Math.min(1,y*29,(1-y)*29);E.addScaledVector(w.normals[_],T*Math.cos(A)).addScaledVector(w.binormals[_],T*Math.sin(A)),x.push(E.toArray())}i(x,.0038,1841689,h,916,8),i([[-.246,.24,-.118],[-.269,.235,-.082],[-.27,.227,.008]],.006,f,d),e(-.166,.035,.127,.009,.042,f,d,"x",16),i([[.1,.047,-.175],[.134,.026,-.243],[.289,.012,-.295],[.42,.012,-.245],[.472,.011,-.377],[.479,-.21,-.459]],.0048,3157028,d,31)})}const or=[-1,-11,-31.2],ei=[-4.45,-14.45,-24.45,-4.3,-11,-19,-28.8],Uo=["処置室","四〇二号室","レントゲン室","ナースステーション","カルテ庫","談話室","水治療室"],ds=[1.8,-6.7,-16.6,-24.6,-32.4],ko=[[20.38,-6.7],[16.1,-24.6]],wi=[20.4,-32.4];function yd(s,e){return s>14.2&&e<=ds[0]&&e>ds[4]?3+ds.findIndex((t,n)=>e<=t&&e>ds[n+1]):s>2.29&&s<10.62?[-6,-16,-26].findIndex(t=>Math.abs(e-t)<4.001):-1}function ah(s,e,t){return e<-32.4?"非常階段":t>=0?Uo[t]:s>10.6?"職員回廊":s>2.29?["南渡り廊下","中央渡り廊下","北渡り廊下"][or.findIndex(n=>Math.abs(e-n)<2.9)]||"渡り廊下":e>1.7?"夜間受付":"東病棟　４階"}const On=[{id:"note0",room:0,name:"引継ぎ",hint:"薬瓶の並ぶ机"},{id:"note1",room:1,name:"入院記録",hint:"入口のワゴン"},{id:"note2",room:2,name:"再撮影の所見",hint:"操作卓"},{id:"find0",room:0,name:"曇った鏡",hint:"洗面台の鏡",photo:0,date:"11月2日　21時16分",text:"髪をとかすあいだ、鏡越しにずっと廊下を見ていた。",changed:"私の立っている場所から、鏡のほうへ髪が伸びている。"},{id:"find1",room:1,name:"右端の空床",hint:"窓側のベッド",photo:1,date:"11月4日　消灯前",text:"右のベッドは使っていません。今夜も、真ん中の方おひとりです。",changed:"空いているはずのベッドに、うつ伏せの人がいる。"},{id:"find2",room:2,name:"撮影の合間",hint:"撮影台の奥の壁",photo:2,date:"11月5日　00時13分",text:"一枚撮るたび、扉の向こうで誰かが「もう一枚」と言う。",changed:"写真の奥から、撮った人のすぐ前まで来ている。"},{id:"find3",room:3,name:"交換台の伝言",hint:"電話の横の伝言票",date:"11月5日　午前零時",text:`四〇二から内線。
「面会の方、もうお見えですか」

受付に確かめた。一人なら、さっき帰ったという。

電話を切ると、私の椅子の下で、受話器を置く音がした。`,changed:"二人目の方。まだこちらにいらっしゃいます。"},{id:"find4",room:4,name:"退院届の控え",hint:"書架の奥の引き出し",date:"11月5日　提出先　医事課",text:`退院を許可する。
本人は迎えが来るまで、東病棟四階にて待機。

付き添い人　＿＿＿＿＿＿

何度消しても、濡れた字が浮かんでくる。`,changed:"付き添い人の欄に、私の筆跡で「いま、となりに」。"},{id:"find5",room:5,name:"消えた放送",hint:"テレビの前のテーブル",photo:3,date:"11月4日　23時59分",text:"放送が終わったら、椅子を窓に向けてください。誰も待っていないと思えるように。",changed:"画面に人が映っている。写真の右端にも、同じ人が。"},{id:"find6",room:6,name:"排水のあと",hint:"奥の浴槽の縁",photo:4,date:"11月5日　04時02分",text:"空の浴槽の中から、「手を貸してください」と言われた。",changed:"水の中から、あの人がこちらを見ている。手を引いたのは、私のほうだ。"}],Pi=new Map(On.map((s,e)=>[s.id,e])),gs=On.length,_3=s=>"わたしもつれていって。".slice(0,s);function M3(s){const e=s.found,t=5e3+e*500;return{n:e,score:t,grade:e===gs?"特別退院":e>=8?"身元判明":e>=5?"記憶復元":e>=2?"記録照合":"退館確認",photos:On.filter((n,i)=>n.photo!=null&&s.collected(i)).length,seen:s.encounters.size,seconds:Math.floor(s.t)}}function y3(s,e){const{box:t,ball:n,rod:i,hoop:r,tube:a,block:o,group:l,mobile:c,panel:h,rand:u,r:d,pick:f,setZone:g}=s,{silver:v,iron:p,cream:m,blue:b,red:M,green:x,black:S,ink:w}=Ri,{target:_,flyer:y,paper:A,sign:E,cabinet:T,chair:L,chairs:H,iv:D,trolley:X,bottle:I}=e,G=11503445,O=9395250;function C(k,V,q,te,ue=0,se=!1,xe=.064){const qe=On[k+3];c("find"+k,V,q,te,()=>{l(0,0,0,0,()=>{if(qe.photo!=null){t(0,0,0,.27,.313,.005,15852742,24),h("print"+qe.photo,0,.015,.0032,.239,.228,0,0,0,10);for(let oe=0;oe<6;oe++)t(-.089+oe*.018,-.126,.0034,.011,.01,.001,oe===2?M:w,24)}else t(0,0,0,.296,.393,.013,9331509,24),h("log",0,0,.008,.28,.37),t(0,.166,.011,.087,.034,.018,v,ce.nickel),t(.132,.105,.009,.068,.028,.008,M,7);se||t(.022,.165,.009,.111,.039,.002,11241059,24)},se?-Ge:0,xe)},ue),_("find"+k,V,q,te,se?2.193:2.395)}C(0,8.919,1.334,-9.703,0,!1,-.083),C(1,8.943,.845,-17.436,0,!1,.095),C(2,10.486,1.448,-27.382,-Ge,!1,-.123),E("admit",6.525,1.179,-17.467,0,.737,.217,!0);function N(k,V,q,te,ue=.803){t(k,ue-.043,V,q,.086,te,O,ce.varnish,.014);for(let se of[-1,1])t(k+se*(q/2-.122),ue*.5,V,.091,ue,te-.095,6312771,5),t(k+se*(q/2-.122),.07,V,.094,.14,te-.088,p,3);o(k,V,q,te)}function z(k,V,q){i(k,V+.049,q,.143,.096,x,4,"y",36,.76),a([[k,V+.043,q],[k,V+.354,q],[k-.129,V+.526,q],[k-.296,V+.529,q]],.016,v,ce.nickel,24),i(k-.304,V+.472,q,.179,.161,2905675,4,"y",44,.41),r(k-.304,V+.391,q,.179,.007,G,"y",ce.alloy),n(k-.304,V+.384,q,.148,.042,.148,16768402,41,24)}function W(k,V,q,te=.56){t(k,V,q,te,.229,.053,5399649,4,.008),t(k,V+.045,q+.033,.147,.055,.019,G,3),t(k,V+.045,q+.044,.125,.041,.004,15458495,24);for(let ue=0;ue<4;ue++)t(k-.038+ue*.026,V+.045,q+.047,.014,.019,.002,w,24);for(let ue of[-1,1])i(k+.091*ue,V-.049,q+.064,.008,.058,v,3,"z");i(k,V-.049,q+.09,.011,.193,v,ce.nickel,"x")}function ee(k,V,q,te,ue){const se=f([9864527,8937801,5527629,3961199,10305844,11967849,4744560]);l(k,V,q,te,()=>{t(0,.153,0,ue,.306,.232,se,24),t(0,.313,0,ue*.74,.006,.214,m,24),t(0,.19,.117,ue*.613,.155,.004,m,24),t(0,.083,.117,ue*.85,.036,.005,d()<.26?M:w,24);for(let xe=0;xe<4;xe++)t(0,.239-.029*xe,.12,ue*.37,.016,.002,w,24);i(0,.046,.118,.011,.008,w,3,"z")},0,u(-.038,.038))}g("suiteDetail0"),N(18.07,-.622,4.176,.984,.925),N(19.816,-2.315,.722,2.381,.925),z(19.498,.926,-.895),L(18.434,.437,nt-.274);for(let k=0;k<4;k++)T(14.926+k*1.122,1.428,nt);for(let k=0;k<2;k++){t(17.262+k*1.968,1.805,1.572,1.855,1.16,.206,5655863,5),t(15.24+k*2.08,1.748,-6.448,1.96,1.26,.19,4802104,5),t(15.24+k*2.08,1.748,-6.33,1.831,1.141,.087,2372919,3);for(let V=0;V<7;V++)for(let q=0;q<5;q++){const te=14.486+k*2.08+.249*V,ue=1.361+q*.199;t(te,ue,-6.262,.199,.158,.071,8875080,3),t(te,ue+.029,-6.219,.154,.072,.018,13549214,24),i(te,ue-.038,-6.208,.029,.038,p,ce.nickel,"z"),d()<.25&&(r(te,ue-.073,-6.18,.029,.003,v),t(te,ue-.14,-6.165,.018,.104,.014,G,3))}}t(17.221,1.177,-.66,1.353,.494,.328,2306353,18,.053);for(let k=0;k<10;k++){const V=16.672+k*.123;for(let q=0;q<3;q++)i(V,1.063+q*.136,-.484,.036,.034,G,ce.alloy,"z",20),i(V,1.063+q*.136,-.46,.022,.02,q===2&&k%4===0?14234393:w,q===2&&k%4===0?17:7,"z");k%2===0&&a([[V,1.06,-.482],[V,1.001,-.148],[V+.092,.654,.046],[V+.196,1.166,-.446]],.009,2695966,ce.rubber)}t(18.64,1.02,-.725,.36,.198,.312,w,18,.052);for(let k of[-1,1])i(18.64+k*.172,1.172,-.73,.077,.091,w,18,"y",20,.72);a([[18.466,1.21,-.73],[18.563,1.229,-.73],[18.776,1.224,-.73],[18.816,1.21,-.73]],.038,w,18,18),i(18.64,1.122,-.66,.113,.025,G,3,"y",32);for(let k=0;k<10;k++)i(18.64+.084*Math.cos(k*.628),1.137,-.66+.084*Math.sin(k*.628),.014,.01,S,7);C(3,18.09,.941,-.451,nt,!0,-.105);for(let k=0;k<7;k++)A(19.83,.939+k*.009,u(-2.966,-1.439),"chart",u(1.28,1.9));E("nurse",16.274,2.608,-6.533,0,2.202,.372,!0),X(14.929,-1.825,Ge),D(21.354,-4.87);for(let k=0;k<6;k++)I(15.015+u(-.126,.126),.992,-1.83+u(-.328,.328));y(14.346,1.774,-2.704,Ge,"aid"),g("suiteDetail1");function K(k,V,q){l(k,0,V,0,()=>{for(let te of[-1,1])t((q-.05)*.5*te,1.182,0,.093,2.367,.61,6512464,3),t(q*.5*te,1.674,0,.007,.23,.279,m,24);t(0,1.18,0,q,2.34,.026,4538941,3);for(let te=0;te<7;te++)if(t(0,.133+.366*te,0,q,.042,.638,7960680,4),te!==6)for(let ue of[-1,1])for(let se=-q/2+.153;se<q/2-.127;se+=.14)d()<.285||ee(se,.157+.366*te,ue*.139,ue>0?0:nt,u(.084,.133))}),o(k,V,q,.636)}K(17.423,-9.174,4.15),K(19.202,-12.542,3.644);for(let k=0;k<6;k++){const V=17.318+k*.694;t(V,1.084,-16.154,.686,2.168,.624,3754053,3);for(let q=0;q<8;q++)W(V,.23+q*.253,-15.814,.641)}o(19.053,-16.112,4.184,.744);for(let k=0;k<3;k++)c("drawer"+k,17.32+.694*(k+1),.989+k*.253,-15.78,()=>{t(0,0,-.298,.608,.194,.579,3818817,3);for(let V=0;V<8;V++)t(0,.079,-.048-V*.059,.573,.106,.041,V%2?m:G,24);W(0,0,0,.645)});C(4,18.717,1.58,-15.706,0,!1,.048),E("records",18.703,2.432,-16.435,0,2.103,.363,!0),L(15.04,-14.902,.56),T(14.675,-8.593,Ge),y(14.376,1.766,-12.963,Ge,"notice"),g("suiteDetail2"),N(18.593,-23.876,2.137,.868,.744),t(18.593,1.287,-23.817,1.455,1.013,.723,7553322,ce.varnish,.076),t(18.593,1.287,-23.427,1.391,.942,.094,w,18,.038),t(18.473,1.287,-23.364,1.055,.808,.137,8753814,39,.064);for(let k=0;k<2;k++)i(19.136,1.569-.191*k,-23.341,.079,.086,p,18,"z",32),t(19.136,1.569-.191*k,-23.292,.019,.124,.014,m,4);for(let k=0;k<10;k++)t(19.132,.936+.032*k,-23.375,.184,.014,.01,v,3);for(let k of[-1,1])l(18.592,1.795,-23.782,0,()=>i(0,.464,0,.009,.93,v,ce.nickel),0,k*.592);a([[19.214,.724,-23.73],[19.43,.076,-23.62],[20.339,.014,-23.811],[21.613,.029,-24.359],[21.852,.43,-24.434]],.013,w,7),N(18.482,-21.43,1.903,.827,.539),C(5,18.652,.554,-21.344,0,!0,.069),A(17.911,.546,-21.428,"poster",-.44,-Ge,.351),H(16.354,-17.135,nt),H(20.096,-17.135,nt);for(const[k,V,q,te]of[[0,16.663,-21.187,Ge],[1,20.369,-21.809,-Ge],[2,19.718,-19.556,-2.847]])L(V,q,te,"watch"+k);E("programme",18.46,2.464,-24.433,0,1.948,.334),X(15.12,-17.423,0),g("suiteDetail3");function $(k,V){l(k,0,V,0,()=>{t(0,.17,0,1.164,.249,2.37,7639697,4,.119),t(0,.274,0,1.064,.103,2.241,11843492,34,.048),t(0,.522,0,1.023,.02,2.196,4021854,42);for(let q of[-1,1])t(.538*q,.478,0,.122,.564,2.35,12698288,34,.058),t(0,.478,1.128*q,1.057,.564,.136,12698288,34,.048),t(.54*q,.76,0,.184,.074,2.48,m,34,.036),t(0,.76,1.172*q,1.021,.074,.137,m,34,.031),a([[.56*q,.776,.382],[.561*q,1.084,.227],[.561*q,1.088,-.498],[.561*q,.784,-.721]],.024,v,ce.nickel,20),i(.542*q,.747,1.176,.024,1.488,p,ce.nickel,"y",20),i(.542*q,3.348,1.176,.084,.148,p,3);for(let q of[-1,1])a([[.233*q,.761,-1.171],[.231*q,1.013,-1.171],[0,1.022,-1.151],[0,1.003,-.853],[0,.936,-.825]],.021,v,ce.nickel,22),r(.232*q,1.043,-1.169,.066,.012,q===1?M:b,"y");i(0,3.23,0,.044,2.76,p,3,"z");for(let q=0;q<12;q++)r(-.448,3.194,q*.163-1,.057,.007,G,"z")}),o(k,V,1.235,2.424)}$(16.781,-30.316),$(18.645,-26.279),C(6,16.783,.813,-29.151,0,!0,.079);for(let k of[15.195,16.82,18.418]){i(k,1.766,-32.164,.024,2.945,p,3),a([[k,2.314,-32.183],[k,2.595,-31.999],[k,2.574,-31.683]],.024,v,ce.nickel,17),i(k,2.524,-31.695,.126,.083,p,ce.nickel,"y",26,.37),i(k,.022,-31.526,.17,.024,p,ce.nickel,"y",28);for(let V=-3;V<4;V++)t(k,.039,-31.526+.028*V,.236,.006,.02,S,7)}for(let k=0;k<9;k++)I(21.68,.019,-25.675+.082*k);E("escapeMark",20.5,2.752,-24.762,nt,1.958,.327,!0)}function S3(s,e){const{group:t,box:n,ball:i,block:r,rod:a,tube:o,mobile:l,panel:c,setZone:h,rand:u}=s,{ceiling:d,pipes:f,wall:g,fluo:v,sign:p,windowBay:m,chairs:b,chair:M,iv:x,paper:S,target:w,trolley:_}=e,{ink:y,iron:A,silver:E,rust:T}=Ri,L=(O,C,N,z,W=10925740)=>{n(O,-.1,C,N,.2,z,W,2),d(O,C,N,z)};function H(O,C,N,z){N<=.04||(g(O,C,N,z),z===0||z===nt?r(O,C,N,.206):r(O,C,.206,N))}function D(O,C,N,z,W,ee){t(O,0,C,N,()=>{n(0,2.963,0,z,1.074,.207,11184537,1);for(let K of[-1,1]){const $=z*.5*K;n($,1.201,0,.122,2.416,.263,4020568,4),n($-.053*K,1.204,0,.044,2.408,.165,A,ce.nickel),n($,.197,0,.146,.394,.276,A,3);for(let k=.275;k<2.344;k+=.56)a($,k,.136,.007,.012,E,3,"z");n(K*(z*.5-.092),.013,0,.039,.01,.243,14005585,4)}n(0,2.415,0,z+.129,.087,.286,3428171,3),n(0,.004,0,z,.008,.314,E,ce.alloy),W&&p(W,0,2.732,.129,0,z*.884,.365,!0),ee&&p(ee,0,2.732,-.129,nt,z*.884,.365,!0)})}const X=(O,C,N,z,W)=>{let ee=C;for(const[K,$,k,V]of z.slice().sort(([q],[te])=>q-te)){const q=K-$/2;H(O,(q+ee)*.5,q-ee,W),D(O,K,W,$,k,V),ee=K+$/2}H(O,(N+ee)*.5,N-ee,W)};h("transepts");for(let O=0;O<or.length;O++){const C=or[O];D(2.25,C,-Ge,1.656,"link"+O,"backHall");const N=O===0?-.102:C,z=O===0?3.786:O===1?2:2.42;L(6.44,N,8.39,z),O===0&&H(8.23,1.809,4.773,nt),O===2&&H(6.45,-32.403,8.4,0);for(let W of[-1,1]){const ee=O===0?-.1+W*1.9:C+W*z/2;if(!(O===0&&W===1||O===2&&W===-1)){n(6.44,.603,ee,.01+8.39,1.206,.222,8295557,1),n(6.44,1.221,ee,8.398,.039,.236,4281160,3),a(6.43,.844,ee-W*.183,.029,7.87,8999739,5,"x",18);for(let K=0;K<8;K++)a(3.025+K,.834,ee-W*.146,.019,.109,A,3,"z")}}for(let W=0;W<3;W++)a(6.435,3.2-W*.108,N-z*.383,.045,8.42,W===1?T:A,3,"x");for(let W=0;W<2;W++)v(4.51+W*4.25,N,Ge,"auxLink"+O+W,W===0&&O===1?.056:0);for(let W=2.65;W<10.62;W+=.79)n(W,.006,C+.586,.724,.005,.044,5873027,40);p("toStaff",7.12,1.779,O===0?-1.85:C-z/2+.17,0,1.39,.336);for(let W=0;W<11;W++)S(u(2.82,10.13),.009+u(0,.004),C+u(-.64,.61),W%2?"ledger":"chart",u(-2,2),-Ge,.21)}H(10.62,-21,2,Ge),n(5.777,.66,2.18,.22,1.32,.62,5735543,1),r(4.024,1.802,3.566,.26),r(5.77,3.465,.24,3.36),M(6.053,1.01,2.662),_(8.7,1.348,nt),h("eastGallery"),L(12.415,-15.3,3.594,34.2,11643546),f(13.44,-15.3,34.12),H(12.41,1.8,3.59,nt),H(12.41,-32.4,3.59,0);for(let O=0;O<11;O++){const C=.28-3.08*O;if(v(12.39,C,0,"auxEast"+O,O===7?.166:0),n(12.419,3.344,C+1.494,3.573,.275,.196,14143159,1),O>0&&O<10){for(let N of[-1,1])n(12.35+.463*N,.005,C,.033,.009,3.08,6522488,3);t(12.35,.012,C,nt,()=>{for(let N of[-1,1])t(.102*N,0,0,N*-.786,()=>n(0,0,0,.064,.004,.33,7057289,40))})}}for(const[O,C]of[[-2,"toStairs"],[-14.77,"toStairs"],[-25.64,"toHydro"]]){n(12.41,2.577,O,1.782,.396,.088,A,3),c(C,12.41,2.577,O+.046,1.76,.369,0,0,0,ce.film),c("toFront",12.41,2.577,O-.046,1.76,.369,nt,0,0,ce.film);for(let N of[-1,1])a(12.41+.74*N,3.1,O,.013,.746,y)}for(const O of or){p("backHall",10.895,2.627,O,Ge,1.592,.345,!0);for(let C of[-1,1])n(10.82,3.06,O+C*.63,.028,.875,.026,A,3)}p("toHydro",12.448,1.68,-32.241,0,2.18,.48,!0),p("toFront",12.441,1.78,1.667,nt,1.846,.361,!0),b(11.112,-6.16,Ge),x(11.12,-7.71),_(11.08,-14.1,Ge),M(13.43,-16.64,-1.72),b(11.122,-21.85,Ge),x(11.19,-25.92),X(14.2,-32.4,1.8,ei.slice(3).map((O,C)=>[O,1.98,"suite"+C,C===3?"toFront":"toStairs"]),-Ge);for(let O=0;O<4;O++){h("suiteShell"+O);const C=ds[O+1],N=ds[O],z=(C+N)/2;L(18.2,z,8,N-C,[12040353,9932404,12031862,10865343][O]);for(const W of[-1,1])m(22.2,z+W*(N-C)*.25,(N-C)*.5,-Ge,O===1?2:0),r(22.2,z+W*(N-C)*.25,.224,(N-C)*.5),v(18.34,z+W*(N-C)*.228,Ge,"auxSuite"+O+W,O===1&&W===1?.11:0);for(const[W,ee]of[[C,ei[O+3]-.99],[ei[O+3]+.99,N]])n(14.31,.61,(W+ee)/2,.039,1.22,ee-W,7504504,1),n(14.327,1.219,(W+ee)/2,.032,.037,ee-W,A,3),n(14.33,.079,(W+ee)/2,.03,.158,ee-W,y,3);for(let W=0;W<27;W++)S(u(14.52,21.81),.009+u(0,.003),u(C+.153,N-.151),W%3===1?"inventory":"log",u(-3,3),-Ge,u(.165,.249))}h("suiteWalls"),H(18.2,1.8,8,nt),H(18.2,-16.6,8,0);for(const[O,C]of ko)H((14.2+O-.91)/2,C,O-.91-14.2,0),H((22.2+O+.91)/2,C,22.2-O-.91,0),D(O,C,0,1.82,C<-20?"suite3":"suite1",C<-20?"suite2":"suite0");h("fireStairs");const[I,G]=wi;H((14.2+I-1)/2,G,I-1-14.2,0),H((22.2+I+1)/2,G,22.2-I-1,0),D(I,G,0,2,"stairs","suite3");for(let O of[-1,1])l("fireGate"+O,I+O*.487,0,G,()=>{n(0,1.186,0,.974,2.372,.082,5599335,4,.015),n(0,.202,.045,.929,.369,.011,E,ce.alloy),n(0,1.658,.054,.533,.702,.064,A,ce.nickel),n(0,1.658,.09,.454,.618,.017,1320492,28);for(let C=0;C<5;C++)n(0,1.436+C*.113,.104,.467,.014,.015,A,3);for(let C of[-1,1])n(.351*C,.954,.089,.083,.14,.142,A,ce.nickel);n(0,.961,.165,.785,.093,.063,12283992,4,.019),n(0,2.128,.052,.506,.037,.031,9498040,40)});r(I,G,1.98,.18,"fireGate"),w("stairs",I,1.321,G+.151,2.411),n(I-1.269,1.369,G+.145,.278,.39,.137,y,4,.018),l("indicator",I-1.269,1.399,G+.215,()=>i(0,0,0,.062,.062,.036,16730142,17)),n(I-1.269,1.399,G+.213,.114,.114,.026,5826713,40),d(20.15,-35.09,4.103,5.38),n(20.15,-.105,-33.19,4.103,.21,1.58,10789773,2),H(18.09,-35.09,5.38,Ge),H(22.2,-35.09,5.38,-Ge),m(20.15,-37.78,4.11,0),r(20.15,-37.78,4.11,.22),p("escapeMark",18.25,1.728,-33.475,Ge,1.46,.471,!0),p("down",20.151,-.395,-37.61,0,1.64,.526,!0),n(20.15,-1.21,-37.78,4.18,2.526,.163,11906961,1);for(let O of[-1,1]){n(20.145+O*2.054,-1.21,-35.09,.162,2.526,5.39,6323833,1);const C=20.152+O*1.47,N=[[C,.893,-33.17],[C,.968,-33.25],[C,.951,-33.82],[C,.842,-34.04],[C,-.709,-36.642],[C,-.785,-36.948],[C,-.798,-37.26],[C,-.928,-37.31]];o(N,.051,7754561,5,59,14);for(let z=0;z<N.length;z++)(z===0||z===N.length-1)&&a(C,N[z][1]-.418,N[z][2],.034,.89,A,3);for(let z=0;z<5;z++){const W=-34.117-z*.54,ee=-.17-.34*z;a(C,ee+.47,W,.027,1.089,A,3),a(C,ee+.029,W,.074,.052,E,ce.alloy)}}for(let O=0;O<10;O++){const C=-34.115-O*.27,N=-.17*(O+1);if(n(20.15,N-.122,C,4.084,.244,.273,9212801,1),n(20.15,N+.003,C+.096,4.042,.008,.075,12232046,4),n(20.15,N+.007,C+.102,4.04,.005,.018,y,4),!(O%3))for(const z of[-1,1])n(20.15+z*1.243,N+.089,C+.137,.231,.051,.018,7983020,40)}n(20.151,.003,-33.934,4.047,.01,.089,13546856,4),n(20.151,-1.809,-37.227,4.091,.217,1.108,10789773,2),v(20.15,-35.96,0,"auxExit"),y3(s,e)}function w3(s){const{group:e,draw:t,rod:n,box:i,ball:r,tube:a,hoop:o,panel:l}=s,{silver:c,ink:h,iron:u}=Ri,{rubber:d,nickel:f,alloy:g}=ce,v=[-1,1],p=10590335,m=10060893;function b(){const S=[[.02,.02,.663,.021],[.194,.104,.674,.026],[.284,.153,.707,.017],[.335,.199,.786,0],[.354,.215,.853,0],[.354,.217,.871,0],[.35,.212,.879,0],[.338,.204,.882,0],[.326,.197,.88,0],[.323,.195,.865,0],[.301,.153,.862,.046],[.282,.139,.855,.046],[.266,.134,.826,.046],[.241,.125,.771,.045],[.198,.104,.736,.042],[.136,.073,.723,.038],[.054,.046,.719,.033],[.02,.02,.719,.033]],w=[],_=[],y=[],A=84;for(const[T,[L,H,D,X]]of S.entries())for(let I=0;I<A;I++){const G=I*2*nt/A,O=Math.cos(G),C=Math.sin(G),N=T<4?.657:T>12?.835:.468;if(w.push(L*Math.sign(O)*Math.abs(O)**N,D,X+H*Math.sign(C)*Math.abs(C)**N),y.push(I/A,T/S.length),T){const z=(T-1)*A+I,W=(T-1)*A+(I+1)%A;_.push(z,z+A,W,W,z+A,W+A)}}const E=new Ut;E.setAttribute("position",new mt(w,3)),E.setAttribute("uv",new mt(y,2)),E.setIndex(_),E.computeVertexNormals(),t(E,0,0,0,1,1,1,14539978,34),n(0,.72,.033,.045,.006,h,d,"y",48),n(0,.724,.033,.038,.006,u,f,"y",48),o(0,.726,.033,.036,.0026,c,"y",f);for(let T=0;T<8;T++){let L=T*2*nt/8;n(.022*Math.cos(L),.728,.033+.022*Math.sin(L),.0054,.003,h,d,"y",12)}a([[0,.696,.032],[0,.325,.032],[0,.266,-.011],[0,.345,-.105],[0,.378,-.285]],.029,p,f,37,14);for(let T of[.645,.613,.36])n(0,T,.032,.039,.03,m,g,"y",8);for(let T of v){const L=.132*T;i(L,.648,-.147,.034,.042,.309,u,f,.007),a([[L,.656,-.005],[L,.602,-.06],[L,.452,-.27]],.012,u,3),a([[L,.763,-.145],[L,.532,-.152],[L,.453,-.231],[L,.45,-.28]],.011,u,f);for(let[H,D,X]of[[.87,.038,.02],[.892,.031,.027],[.918,.021,.036],[.945,.015,.038],[.979,.022,.032]])n(L,H,-.144,D,X,c,f,"y",24);for(let H=0;H<4;H++)e(L,.976,-.144,H*Ge,()=>{n(.026,0,0,.009,.05,p,g,"x",12),r(.049,0,0,.012,.012,.012,c,f)});n(L,.996,-.144,.014,.006,T===1?3294582:9054492,ce.pearl,"y",24)}n(0,.875,-.142,.048,.026,p,f,"y",40),n(0,.928,-.142,.026,.099,p,f,"y",28,.71),a([[0,.963,-.142],[0,1.04,-.134],[0,1.077,-.086],[0,1.07,.01],[0,1.043,.05],[0,1.017,.051]],.014,c,f,36,14),n(0,1.013,.051,.019,.033,m,g,"y",26),n(0,.995,.051,.013,.003,h,d,"y",18),r(0,.986,.051,.004,.008,.004,7841197,ce.glass,9),i(0,1.59,-.205,.692,.923,.032,u,3,.012),i(0,1.59,-.181,.665,.897,.022,7836037,37,.009);for(let T of[-.237,.237])for(let L of[1.148,2.029])i(T,L,-.164,.042,.049,.023,10983801,f,.005),n(T,L,-.15,.006,.007,h,ce.alloy,"z",12);i(0,1.127,-.138,.665,.015,.139,p,f,.006),r(.225,1.152,-.122,.076,.012,.044,8685683,34,18),i(.226,1.173,-.121,.084,.028,.059,11638635,34,.012)}function M(S,w,_=.074){e(S,0,w,0,()=>{n(0,_,0,_*.873,.032,h,d,"x",22),o(0,_,0,_*.824,_*.176,2368551,"x",d),n(0,_,0,_*.587,.048,u,f,"x",20);for(let y of v)i(.027*y,_+.025,-.008,.009,.066,.026,p,3,.002),n(.034*y,_,0,_*.156,.011,9930357,g,"x",6);i(0,_+.065,-.011,.062,.021,.049,c,f,.006),n(0,_+.108,-.009,.018,.084,5262658,f,"y",14),n(0,_+.151,-.009,.022,.021,5721407,3,"y",12)})}function x(){const S=new gn(.502,.414,48,44),w=S.attributes.position;function _(y,A){const E=1-(y/.252)**2,T=.013*Math.sin(A*32+y*9)+.007*Math.sin(A*67-y*12);return[y,A-.036*E,.002-E*(.042+.01*Math.sin(y*18+A*17))+.041*A+T*Math.abs(y)*2.8]}for(let y=0;y<w.count;y++)w.setXYZ(y,..._(w.getX(y),w.getY(y)));S.computeVertexNormals(),e(0,.746,-.176,0,()=>{t(S,0,0,0,1,1,1,3952973,35);const y=(A,E)=>a(Array.from({length:23},(T,L)=>A(L/22)),E,3028531,d,24);for(const A of v){y(E=>_(.5*E-.25,.204*A),.005),y(E=>_(.225*A,.402*E-.201),.003);for(let E=0;E<5;E++){let[T,L,H]=_(.233*A,-.169+E*.081);n(T,L,H+.002,.011,.008,m,g,"z",14),n(T,L,H+.007,.0044,.004,h,d,"z",12)}}i(.011,-.002,-.078,.249,.092,.009,p,f,.003),l("case",.011,-.001,-.084,.234,.081,nt)},-.15);for(let y of v){const A=.32*y;for(let E=0;E<7;E++){const T=2*nt*E/7;e(A,.321,0,0,()=>{n(.023*y,0,.274,.005,.039,m,f,"x",10),n(.047*y,0,.274,.008,.008,u,f,"x",6)},T)}a([[A*.8,.483,.21],[A*.95,.538,.195],[A*.942,.636,.236]],.0085,u,f),e(A*.942,.638,.238,0,()=>i(0,0,0,.029,.066,.026,h,d,.008),.42);for(let E of[-.04,.301])n(.258*y,.677,E,.021,.018,m,f,"y",16),n(.26*y,.697,E,.016,.028,u,3);a([[A*.79,.202,.559],[A*.656,.183,.686],[A*.46,.183,.734],[A*.374,.207,.691]],.0075,h,d,20)}}return{basin:b,wheel:M,wheelchair:x}}function E3(s){const{group:e,draw:t,mobile:n,box:i,tube:r,rod:a,hoop:o,panel:l}=s,{sin:c,cos:h,exp:u,abs:d}=Math,f=ni(1402),g=[-1,1],{silver:v,iron:p,ink:m}=Ri;function b(S){const w=f()*nt,_=new gn(1.256,1.905,96,102),y=_.attributes.position;for(let E=0;E<y.count;E++){const T=y.getX(E),L=y.getY(E),H=d(T),D=Math.sign(T),X=L+.035*c(8*T+w),I=Math.max(0,H-.414),G=Math.max(0,-X-.66),O=H-I+.091*Math.tanh(I*11.79),C=X>.614?.614+.069*Math.tanh((X-.614)*11.5):X+G-.096*Math.tanh(G*10.82),N=I*1.142+G*.784,z=Math.min(.628-H,.9525-d(L)),W=u(-((z-.017)**2)*8971),ee=d(Math.sin((T+.041*c(X*4.5+w))*nt*6)),K=Math.max(0,1.08-(d(L+.12)+.75*H)),$=L*17.3+T*4+c(X*8)+w,k=T*24+L*8.2+c(X*16+T*17),V=1/(1+170*(T+.231*c(L*3.37+.272)+.06)**2),q=.0084*c($+k*1.24)*c(29*T-8*L)+.0031*c(k*3.8+$+w);let te=.768-N+(.009+.016*h(X*10))*c(k)+.013*h(19*T+29*X+w)+.073*K*K;te+=q-.026*V+.009*W-.006*u(-ee*15),te+=.028*u(-((L-.756)**2)*146)-.046*u(-((L-.919)**2)*433);const ue=D*O+.015*c(14*X+2.2*T)+.009*c(X*37+T*16);y.setXYZ(E,ue,te,C+.031*c(T*7.1)+.018*c(18*T+L*6))}_.setIndex(Array.from(_.index.array).reverse()),_.computeVertexNormals();const A=()=>{t(_,0,0,.187,1,1,1,S?12039841:11119265,33);const E=T=>Array.from({length:97},(L,H)=>{let D=T*97+H;return[y.getX(D),y.getY(D)+.002,y.getZ(D)+.187]});for(const T of[0,1,92,101])r(E(T),T===0?.0041:.0026,T===0?Ri.green:10000518,6,84,5)};S?n(S,0,0,0,A):A()}function M(){for(const w of g){const _=new gn(2,2,56,26),y=_.attributes.position;for(let A=0;A<y.count;A++){const E=y.getX(A),T=y.getY(A),L=.378*E*(1-.048*T**6),H=.198*T*(1-.085*E**6),D=Math.max(0,(1-E*E)*(1-T*T)),X=.093*D**.34,I=.011*(.42+d(E)*.59)*c(E*32+T*4.61+1.4*c(19*T)+.8*h(14*E)),G=.047*u(-(L*L*41+H*H*74)),O=.013*E*T+w*(X+.009+(I-G)*D**.24);y.setXYZ(A,L,O,H)}w===1&&_.setIndex(Array.from(_.index.array).reverse()),_.computeVertexNormals(),t(_,0,0,0,1,1,1,14143929,33)}const S=[];for(let w=0;w<=96;w++){let _=2*nt*w/96,y=Math.cos(_),A=Math.sin(_);const E=T=>Math.sign(T)*Math.pow(Math.abs(T),.174);S.push([.373*E(y),.013*E(y)*E(A),.197*E(A)])}r(S,.009,10394498,6,92),r(S.map(([w,_,y])=>[w*1.011,_,y*1.029]),.003,4742742,6,92)}function x(S){for(let w of g){for(let _ of[-.903,.903]){let y=w*.445;a(y,.268,_,.027,.062,p,ce.nickel,"y",16);for(const A of[.241,.286,.417])o(y,A,_,.028,.004,Ri.ink,"y",ce.rubber);i(y,.44,_,.087,.063,.118,6315343,3,.013),a(y+w*.048,.437,_,.016,.016,11510145,ce.alloy,"x",6)}i(w*.446,.379,0,.028,.032,1.817,p,3,.004),i(w*.499,.465,0,.024,.047,1.884,11053720,36,.005);for(let _ of[-.873,.173]){a(.515*w,.568,_,.035,.062,p,3,"x",22),a(.551*w,.568,_,.018,.014,v,ce.nickel,"x",6);for(let y=0;y<3;y++)o(w*.51,.631+y*.142,_,.018,.004,Ri.ink,"y",ce.rubber)}for(let _ of[-1,1])for(let y of[-.367,.377])a(y,.832,_*1.024,.015,.009,7628618,ce.alloy,"z",16),a(y,.832,_*1.03,.009,.005,p,ce.nickel,"z",6)}for(let w of[-.908,.903])a(0,.384,w,.022,.913,v,3,"x");a(0,.367,.512,.037,.872,p,3,"z",16),r([[0,.367,.943],[0,.367,1.037],[-.081,.328,1.074],[-.123,.317,1.075]],.009,v,ce.nickel),a(-.127,.319,1.074,.016,.097,m,ce.bakelite,"x",14),S&&e(-.47,.915,-.46,.037,()=>{o(0,-.011,0,.042,.008,8596514,"z",ce.rubber),i(.015,-.052,.004,.103,.032,.011,9252896,ce.rubber,.005),l("band",.014,-.052,.011,.078,.022,0,0,0,ce.ink)},-.07,-.27)}return{pillow:M,blanket:b,hinges:x}}function T3(s){const{box:e,rod:t,ball:n,hoop:i,group:r,mobile:a,tube:o,panel:l,block:c,rand:h,pick:u,r:d}=s,{cream:f,blue:g,lake:v,ink:p,rust:m,iron:b,silver:M,green:x}=Ri,{vial:S,carton:w,drip:_}=_d(s),y=ni(49144),{wheel:A,basin:E,wheelchair:T}=w3(s),{blanket:L,pillow:H,hinges:D}=E3(s);function X($,k){r($,0,k,h(-1,1),()=>{t(0,1.02,0,.016,1.94,M),t(0,.51,0,.023,.84,b);for(let V=0;V<5;V++)r(0,0,0,V*nt*.4,()=>{e(0,.095,.14,.024,.025,.28,b,3),t(0,.052,.27,.043,.04,p,7,"x")});o([[-.204,1.95,0],[-.18,1.9,0],[-.135,2,0],[.135,2,0],[.18,1.9,0],[.204,1.95,0]],.009,b),_(),t(0,1.108,0,.031,.097,5065536,22,"y",17),t(.03,1.1,0,.016,.044,p,20,"x"),t(.056,1.1,0,.029,.014,p,20,"x",14)}),c($,k,.24,.25)}function I($,k,V){r($,0,k,V,E),c($,k,.68,.5)}function G($,k,V=0,q=""){r($,0,k,V,()=>{for(let te of[-.445,.445])for(let ue of[-.9,.9])A(te,ue),t(te,.398,ue,.021,.399,b);e(0,.49,0,1.01,.088,2.08,11250336,36,.021),e(0,.62,0,.96,.18,2,12366747,33,.058),D(q);for(let te of[-1,1]){o([[-.48,.43,te],[-.48,.94,te],[-.43,1.03,te],[.43,1.03,te],[.48,.94,te],[.48,.43,te]],.026,M,3,32);for(let ue=-3;ue<=3;ue++)t(ue*.128,.751,te,.012,.535,b);e(0,.83,te,.88,.185,.042,f,4,.02),l("case",.242,.837,te+.023,.242,.108)}for(let te of[-.51,.51]){for(let ue=0;ue<3;ue++)t(te,.63+ue*.145,-.35,.014,1.06,M,3,"z");for(let ue of[-.88,.18])t(te,.71,ue,.018,.44,b)}r(.02,.76,-.71,.09,H),L(q)}),c($,k,Math.abs(Math.cos(V))*.98+Math.abs(Math.sin(V))*2,Math.abs(Math.sin(V))*.98+Math.abs(Math.cos(V))*2)}function O($,k,V,q){r($,0,k,V,()=>{const te=()=>{for(let ue of[-1,1]){let se=.325*ue;i(se,.321,0,.303,.028,p,"x",7),i(se*1.1,.321,0,.274,.008,M,"x"),i(se,.321,0,.28,.012,M,"x");for(let xe=0;xe<12;xe++)r(se,.321,0,0,()=>t(0,0,0,.0037,.566,b,3,"z",5),xe*nt/12);t(se,.321,0,.049,.134,M,3,"x"),A(se*.79,.477,.088),o([[se*.79,.191,.47],[se*.79,.43,.412],[se*.79,.46,-.166],[se*.79,.93,-.25],[se*.79,1,-.42]],.019,M,3,24),t(se*.79,.995,-.409,.026,.18,p,7,"z"),o([[se*.8,.288,0],[se*.8,.7,.04],[se*.8,.7,.33],[se*.8,.398,.35],[se*.8,.16,.648]],.015,b),e(se*.8,.712,.15,.064,.055,.42,p,7,.018),e(se*.54,.155,.656,.177,.03,.205,3685437,3,.012),o([[se*.74,.2,.38],[-se*.74,.44,.071]],.014,b)}e(0,.49,.12,.496,.071,.49,3622464,35,.026);for(let ue of[-1,1]){const se=ue*.221;o([[se,.52,-.098],[se,.525,.008],[se,.525,.218],[se,.513,.348]],.003,6643533,6,14);for(let xe=0;xe<6;xe++)e(.175*ue,.171,.58+xe*.03,.146,.006,.007,b,22);t(.386*ue,.321,0,.031,.019,b,22,"x",20),t(.398*ue,.321,0,.017,.013,p,3,"x",6);for(let xe=0;xe<5;xe++)t(.257*ue,.995,-.381-.021*xe,.028,.007,p,20,"z",12)}T()};q?a(q,0,0,0,te):te()}),c($,k,.674,.85,q||"")}function C($,k,V,q=""){r($,0,k,V,()=>{for(let te of[-.746,.746])e(te,.264,0,.081,.4,.073,b,3),e(te,.066,0,.079,.077,.58,p,3);e(0,.35,0,2.02,.083,.086,M,3);for(let te=-1;te<=1;te++){const ue=te*.686;r(ue,.66,-.25,0,()=>{e(0,0,0,.665,.43,.088,v,7,.043),e(0,.022,-.052,.562,.09,.025,b,3)},-.163);const se=()=>e(0,0,.224,.66,.113,.495,4025704,35,.04);q?a(q+(te+1),ue,.444,-.194,se):r(ue,.444,-.194,0,se);for(let xe of[-.28,.28])o([[ue+xe,.36,.23],[ue+xe,.36,-.225],[ue+xe,.54,-.301],[ue+xe,.72,-.33]],.021,M)}c(0,0,2.05,.65)})}function N($,k,V){const q=h(.086,.166),te=h(.019,.036),ue=u([5583913,5861466,13881024,5523251]);S($,k,V,te,q,[5583913,5861466,13881024,5523251].indexOf(ue),y()*1.62-.814)}function z($,k,V,q=!1){r($,0,k,V,()=>{for(let ue of[-.344,.344])for(let se of[-.206,.206])A(ue,se,.051),t(ue,.55,se,.014,.83,b);for(let ue of[.214,.54,.89]){e(0,ue,0,.719,.038,.455,M,3);for(let se of[-1,1])e(se*.351,ue+.04,0,.014,.054,.452,b,3),e(0,ue+.04,se*.22,.72,.048,.014,b,3);if(ue>.8){for(let se=0;se<4;se++)S(-.287+se*.073,ue+.02,-.12,.031+se*.001,.119+y()*.072,se,y()-.49);w(-.189,ue+.02,.076,.213,.116,.061,-.19,3),w(-.197,ue+.081,.088,.19,.093,.071,.081,1);for(let se=0;se<5;se++)S(.043+se*.057,ue+.02,-.153,.022,.086+y()*.043,se%2,0)}else{for(let se=0;se<3;se++)S(-.21+se*.083,ue+.02,-.097,.034,.144+y()*.045,se,y()*1.47-.69);w(.161,ue+.02,.063,.219,.144,.092,.072,2),ue<.3&&w(.136,ue+.112,.046,.209,.138,.086,-.147)}}for(let ue of[-1,1]){o([[ue*.334,.844,-.159],[ue*.338,1.017,-.176],[ue*.349,1.047,.003],[ue*.338,1.017,.176],[ue*.334,.844,.16]],.012,M,22,25,10);for(let se of[-.206,.206])for(let xe of[.239,.574,.923])t(ue*.344,xe,se,.021,.039,b,22,"y",14)}const te=()=>{e(0,0,0,.346,.014,.209,11841698,22,.005);for(let se of[-1,1])e(se*.169,.017,0,.009,.044,.203,11841698,22,.004),e(0,.017,se*.101,.348,.044,.009,11841698,22,.004);for(let se=0;se<4;se++)r(-.1+se*.068,.021,.008,se*.28-.43,()=>{t(0,0,0,.012,.127,se%2?6568481:4745049,23,"z",14),t(0,0,.064,.014,.023,f,26,"z",16),t(0,0,-.016,.013,.054,11774859,24,"z",18)})};q?a("tray",.126,.917,.073,te,.071):r(.127,.918,.057,-.074,te),c(0,0,.77,.46)})}function W($,k,V,q=!1){r($,0,k,V,()=>{e(0,1,-.21,1.06,2,.049,g,4);for(let te of[-.51,.51])e(te,1,0,.048,2,.482,11316894,4);for(let te=0;te<7;te++){const ue=.082+te*.316;if(e(0,ue,0,1.02,.035,.474,f,4),te===6)break;if(te<2)r(0,ue+.168,.229+(d()<.3?.13:0),0,()=>{e(0,0,-.173,.974,.285,.352,10398622,4),e(0,.036,.036,.185,.021,.046,b,3)});else if(te%2&&!q)for(let se=0;se<12;se++)r(-.433+se*.077,ue+.143,.02,0,()=>{e(0,0,0,.069,.25,.28,u([x,p,g,f,m]),6),e(0,.021,.143,.045,.087,.006,14670787)},0,h(-.075,.075));else for(let se=0;se<7;se++)N(-.399+.126*se,ue+.021,h(-.08,.135))}c(0,0,1.08,.51)})}let ee=0;function K($,k,V,q,te=2.04){r($,0,k,V,()=>{t(0,2.224,0,.018,te+.16,b,3,"x");for(let xe of[-1,1])t(te/2*xe,1.19,0,.018,2.1,M),t(te/2*xe,.108,0,.02,.46,M,3,"z"),A(te/2*xe,.2,.044),A(te/2*xe,-.2,.044);function ue(){let xe=new gn(te,1.91,120,20),qe=xe.attributes.position;for(let oe=0;oe<qe.count;oe++){let ve=qe.getX(oe)+te/2,Me=qe.getY(oe);qe.setXYZ(oe,ve,Me+1.18+.019*Math.cos(ve*7.2)+.005*Math.sin(19*ve),Math.sin(34*ve+.46*Math.sin(7*ve+Me*2))*(.07+.022*Math.cos(Me*2+ve))+.031*Math.sin(Me*2+ve*5))}xe.computeVertexNormals(),s.draw(xe,0,0,0,1,1,1,10598059,6);for(let oe=0;oe<12;oe++)i((oe+.4)*te/12,2.18,0,.068,.006,M,"x")}const se=a(q||"partition"+ee++,-te/2,0,0,ue);se.userData.fabricWidth=te,c(0,0,te,.12,q||"")})}return{iv:X,basin:I,bed:G,seats:C,chair:O,trolley:z,cabinet:W,curtain:K,bottle:N}}const Sn=[-6,-16,-26],Bu=["処置室","四〇二号室","レントゲン室"],A3=[-.92,.43,-.82];function R3(s){const e=m3(s),{box:t,rod:n,ball:i,hoop:r,group:a,mobile:o,tube:l,panel:c,block:h,rand:u,pick:d,r:f,setZone:g}=e,{cream:v,blue:p,lake:m,ink:b,rust:M,iron:x,silver:S,green:w,black:_}=Ri,{iv:y,basin:A,bed:E,seats:T,chair:L,trolley:H,cabinet:D,curtain:X,bottle:I}=T3(e),{button:G,hallLight:O,screw:C,consoleCabinet:N,signal:z}=_d(e),W=[-1,1],ee=[],K=[];function $(B,Q,le,re,U=2.25){K.push({id:B,x:Q,y:le,z:re,d:U})}function k(B,Q,le,re,U=0){a(B,U?2.88:3.28,Q,le,()=>{for(let Oe of W)n(.51*Oe,U?.35:.105,0,.006,U?.7:.21,_);a(0,0,0,0,()=>{t(0,0,0,1.37,.101,.254,8947833,4),t(0,-.052,0,1.48,.028,.314,v,3);for(let Ce of W)t(Ce*.684,-.104,0,.059,.093,.24,S,4);const Oe=()=>{for(let Ce of W)n(0,-.112,Ce*.074,.022,1.33,re?15136988:10001038,re?11:4,"x")};re?o(re,0,0,0,Oe):Oe()},0,U)}),re&&!re.startsWith("aux")&&ee.push([B,3.06,Q])}function V(B,Q,le,re=0){a(B,0,Q,re,()=>{if(t(0,1.75,0,le,3.5,.164,15262416,1),t(0,.64,.087,le,1.28,.017,7903637,1),t(0,1.28,.103,le,.037,.028,3755337,4),t(0,.076,.109,le,.152,.061,3425089,4),le>=1.15){n(0,.864,.192,.038,le-.14,8606777,5,"x",26);for(let U of W)i(U*(le/2-.067),.864,.192,.037,.038,.038,5255194,5,13),n(U*(le/2-.079),.864,.192,.04,.021,x,ce.nickel,"x",20);for(let U=-le/2+.18;U<=le/2-.125;U+=.916)n(U,.85,.134,.012,.128,x,3,"z"),n(U,.84,.097,.045,.034,M,3,"z")}})}function q(B,Q){t(B,1.75,Q,.392,3.5,.49,15788761,1),t(B,.63,Q,.405,1.26,.506,8561050,1),t(B,1.27,Q,.416,.049,.518,w,3),t(B,.077,Q,.42,.15,.527,b,4),t(B,3.296,Q,.47,.42,.56,v,1),h(B,Q,.42,.52)}function te(B,Q,le,re,U=0){a(B,0,Q,re,()=>{t(0,.363,0,le,.726,.19,8495772,1),t(0,.736,.02,le,.059,.351,S,4),t(0,.071,.12,le,.142,.039,4474951,3),t(0,3.225,0,le,.55,.24,14933963,1),t(0,2.994,.085,le,.108,.16,6906707,4);for(let Ce of[.823,1.013,2.346,2.44,2.909])t(0,Ce,.03,le,.046,.081,4738629,3);let Oe=(le-.12)/4;for(let Ce=0;Ce<=4;Ce++){let Ze=(Ce-2)*Oe;if(t(Ze,1.844,.032,Ce===2?.076:.038,2.16,.097,5067082,3),t(Ze+.016,1.842,.085,.009,2.12,.012,x,3),Ce<4){let be=Ze+Oe/2;if(f()<.7&&t(be,.94,.084,.162,.025,.05,x,3),f()<.65&&t(be,2.68,.013,Oe-.034,.417,.016,12106919,16),(U||f()<.24)&&t(be,1.67,.001,Oe-.038,1.28,.014,9869713,16),!U&&f()<.3)for(let at=0;at<8;at++){let De=Ze+.03+u(0,Oe-.07),Ve=f()<.5?1.047:2.317,F=u(.032,.185)*(Ve<2?1:-1);const R=new Ut;R.setAttribute("position",new mt([De-.039,Ve,.021,De+.039,Ve,.021,De+u(-.045,.045),Ve+F,.021],3)),R.setAttribute("uv",new mt([0,0,1,0,.5,1],2)),R.computeVertexNormals(),e.draw(R,0,0,0,1,1,1,8621961,7)}}}n(0,1.102,.182,.018,le-.05,x,3,"x");for(let Ce of W)n((le/2-.14)*Ce,1.097,.117,.023,.15,M,3,"z");if(U){const Ce=U===2?21:10;for(let Ze=0;Ze<Ce;Ze++)a(0,2.869-Ze*.092,.194,0,()=>t(0,0,0,le-.12,.081,.021,7501673,4),-.23,.007*Ze);for(let Ze of W)n((le/2-.32)*Ze,2.93-Ce*.055,.223,.005,Ce*.11,5064507)}})}function ue(B,Q,le,re){t(B,3.583,Q,le,.161,re,11184018,1);let U=Math.ceil(le/.79),Oe=Math.ceil(re/.82),Ce=le/U,Ze=re/Oe;for(let be=0;be<=U;be++)t(B-le/2+be*Ce,3.493,Q,.022,.021,re,6776927,4);for(let be=0;be<=Oe;be++)t(B,3.487,Q-re/2+Ze*be,le,.019,.018,6776926,4);for(let be=0;be<U*Oe*.042;be++){let at=B-le/2+Ce*(.5+Math.floor(f()*U)),De=Q-re/2+Ze*(.5+Math.floor(f()*Oe));t(at,3.478,De,Ce-.018,.026,Ze-.018,b);for(let Ve of W)n(at+Ve*.103,3.457,De,.028,Ze,x,3,"z");f()<.7&&a(at,3.309,De,0,()=>t(0,0,0,Ce-.037,.034,Ze-.05,9012854,1),u(-.46,.45),u(-.36,.29)),l([[at-.084,3.5,De],[at+.029,3.2,De+.09],[at-.133,u(2.23,2.97),De-.073],[at+.06,3.18,De-.22],[at+.14,3.5,De]],.008,_,0,22)}}function se(B,Q,le){for(let re=0;re<4;re++){let U=B+.136*re;n(U,3.135,Q,re?.027:.063,le,re===2?8664872:9341559,3,"z");for(let Oe=-le/2+.47;Oe<le/2;Oe+=2.44)n(U,3.135,Q+Oe,re?.044:.078,.082,M,3,"z")}for(let re=-le/2;re<le/2;re+=2.44){t(B+.21,3.033,Q+re,.704,.03,.036,x,3);for(let U of W)n(B+.205+U*.313,3.253,Q+re,.01,.439,b)}}function xe(B,Q,le,re,U,Oe=.82,Ce=.239,Ze=!1){a(Q,le,re,U,()=>{t(0,0,0,Oe+.024,Ce+.023,.045,x,3),c(B,0,0,.026,Oe,Ce,0,0,0,Ze?ce.film:ce.sign)})}function qe(B,Q,le,re,U,Oe,Ce,Ze,be,at){const De=new gn(U,Oe,14,16),Ve=De.attributes.position,F=Q*13.298+re*31.142;for(let R=0;R<Ve.count;R++){const ne=Ve.getX(R)/U,_e=Ve.getY(R)/Oe,pe=.5-_e;let we=at?.003+.018*pe*pe+.006*Math.sin(13*ne+F)*pe+.039*pe**9*(.5+.47*Math.cos(ne*4+F)):6e-4+.011*(2*Math.abs(ne))**6*(.5+_e)**3+.007*(2*Math.abs(_e))**5*(ne+.5);we+=.003*Math.sin(17*ne+F+_e*7)*(.5+_e)*pe,Ve.setZ(R,we)}De.computeVertexNormals(),a(Q,le,re,Ce,()=>e.draw(De,0,0,0,1,1,1,16184035,ce.sign,null,B),Ze,be)}function oe(B,Q,le,re,U,Oe=-Ge,Ce=.257){qe(re,B,Q,le,Ce,Ce*1.406,U,Oe,Oe?0:u(-.08,.08),!1)}function ve(B,Q,le,re,U){a(B,Q,le,re,()=>{const Oe=u(-.073,.067);qe(U,0,0,.006,.469,.653,0,0,Oe,!0);for(let Ce of W)a(Ce*.159,.32+Ce*Oe*.158,.012,0,()=>{t(0,0,0,.106,.043,.002,11771507,24);for(let Ze of W)for(let be=-4;be<5;be++)t(.052*Ze,.0046*be,28e-5,.002+.004*Math.abs(Math.sin(be*3.29+B)),.0047,.0013,11376491,24)},0,.17*Ce)})}function Me(B,Q){a(B,0,Q,-Ge,()=>{t(0,.602,0,.68,1.18,.2,10918784,4),t(0,.602,.104,.62,1.09,.018,5792349,4),n(0,.758,.139,.199,.067,5918010,3,"z",24),r(0,.758,.181,.174,.019,S),c("fire",0,.308,.136,.371,.14),i(0,1.46,.08,.082,.082,.073,16722197,17),n(0,1.46,.035,.129,.072,x,3,"z",16)})}function Fe(B,Q,le,re=2.556,U=1.36){for(let Oe of W)n(B+Oe*U*.384,(re+3.524)/2,Q,.009,3.54-re,b);xe(le,B,re,Q,0,U,.35),c("exit",B,re,Q-.026,U,.34,nt)}function Ae(B,Q){e.setZone("entrance"+Q),a(2.236,0,B,-Ge,()=>{t(0,2.881,0,1.85,1.24,.21,v,1),t(0,2.521,0,1.85,.347,.24,w,4),t(0,2.521,.128,1.664,.254,.022,6124134,7);for(let le of W)t(le*.896,1.169,0,.078,2.34,.292,5397841,3),t(le*.92,1.159,.155,.069,2.32,.062,10063732,4);t(0,2.334,0,1.86,.087,.27,x,3),t(0,.008,0,1.792,.017,.272,7962490,3),o("door"+Q,0,0,.113,()=>{t(0,1.155,0,1.76,2.29,.063,Q===2?6910568:11514522,36,.009),t(0,.16,.039,1.67,.268,.02,x,3),t(0,1.65,.041,.703,.508,.02,b,3),t(0,1.65,.049,.666,.456,.01,3359293,7);for(let re of W){n(.676,1.109,.098*re,.022,.369,S,ce.nickel,"y",24);for(let U of[.951,1.28])n(.676,U,.063*re,.018,.107,x,3,"z")}t(.33,1.08,.036,.356,.149,.006,5327930,ce.nickel,.002),c("slide",.33,1.08,.04,.344,.137);for(let re of W)C(.33+re*.157,1.08,.042,.006);for(let re of W){t(re*.855,1.146,.034,.017,2.227,.009,4603958,ce.rubber,.003);for(let U of[.31,2.066])C(re*.842,U,.042);for(let U of[1.414,1.885])C(re*.346,U,.08,.006)}a(-.633,.504,.037,-.031,()=>{t(0,0,0,.161,.079,.008,5457206,ce.alloy,.003),c("inventory",0,0,.005,.149,.069,0,0,0,ce.ink);for(let re of W)C(re*.071,0,.007,.0037)});for(const re of W){for(let U of[-.82,-.415,0,.415,.82])C(U,.245,.052);for(let U of[-1,1]){t(.35*U,1.65,.064*re,.028,.509,.027,7433565,ce.nickel,.006),t(0,1.65+.246*U,.064*re,.723,.023,.027,7433565,ce.nickel,.006);for(let Oe of[.951,1.28])n(.676,Oe,.047*re,.041,.026,7233869,ce.alloy,"z",20),le(.676,Oe,.061*re)}t(0,1.65,.06*re,.67,.457,.006,4218971,ce.frosted)}function le(re,U,Oe){r(re,U,Oe,.033,.003,S,"z",ce.alloy)}}),h(0,0,1.845,.185,"door"+Q),xe("room"+Q,0,2.528,.16,0,1.29,.288,!0),O(Q),t(1.246,2.235,.424,.102,.303,.719,x,4,.008),t(1.246,2.235,.13,.157,.342,.156,b,ce.nickel,.013);for(let le of W)a(1.246+.055*le,2.235,.424,le*Ge,()=>{c("room"+Q,0,0,0,.706,.284,0,0,0,ce.film);for(let re of W){t(0,re*.144,.001,.721,.014,.011,x,ce.nickel,.003),t(re*.351,0,.001,.014,.293,.011,x,ce.nickel,.003);for(let U of W)C(.342*re,.131*U,.008,.0044)}})}),$("door"+Q,2.22,1.36,B+.12,2.57)}function tt(B,Q,le,re,U=1.221){a(Q,U,le,re,()=>{G(B)}),$(B,Q,U,le,3.04)}g("spine");for(let B=0;B<12;B++){let Q=4.4-B*3.2;te(-2.25,Q,3.2,Ge,B===4||B===10?1:0),q(-2.175,Q+1.6),t(0,3.361,Q+1.6,4.5,.28,.29,11842211,1),B%2===1&&n(-.9,3.424,Q,.068,.096,x),k(0,Q,0,B===0||B===4||B===9?"strip"+B:"auxStrip"+B,B===6?.305:0)}V(0,6,4.5,nt),V(0,-32.4,4.5),t(0,-.094,-13.2,4.62,.188,38.41,16053226,2),h(-2.283,-13,.32,39),h(0,6,4.73,.21),h(0,-32.4,4.74,.21),ue(0,-13.2,4.5,38.4),se(1.518,-13.2,38.4);for(let B of[-1.963,-9.794,-19.62,-29.2])q(2.185,B);Fe(.044,-1.4,"ward"),Fe(-.161,-12.2,"east"),Fe(.164,-22.4,"last");for(let B of[-9.1,-18.527,-29.43])Me(2.041,B);for(let B of[3,-7,-17,-27])for(let Q=0;Q<3;Q++)l([[-1.9,3.425,B],[-1.48,2.939-Q*.093,B-.46],[-.828,3.144-Q*.223,B-2.66],[-.411,3.52,B-3.013]],.008,b,0,26);for(let[B,Q]of[[6,4.928],[1.93,-.172],[-1.828,-3.525],[-5.375,-10.172],[-11.828,-13.525],[-15.375,-23.525],[-25.375,-30.372],[-32.028,-32.4]])V(2.25,(B+Q)*.5,B-Q,-Ge),h(2.25,(B+Q)*.5,.193,B-Q);g("reception"),h(2.25,3.444,.22,3.1),V(4.006,5.117,3.56,nt),V(4.006,1.836,3.56),V(5.777,3.486,3.24,-Ge),t(4,-.1,3.5,3.51,.2,3.4,12958367,2),ue(4,3.5,3.5,3.4),D(5.431,3.102,-Ge),k(3.857,3.33,Ge,"deskbulb"),a(2.24,0,3.429,-Ge,()=>{t(0,.47,0,3.01,.94,.3,m,4),t(0,.957,.066,3.18,.09,.867,10843219,27,.021),t(0,2.96,0,3.15,1.09,.217,v,1);for(let B of[-1.49,-.521,.521,1.49])t(B,1.696,0,.039,1.48,.077,x,3);for(let B of[-1,1])t(B,1.708,0,.92,1.384,.028,5599600,13);o("shutter",0,2.398,0,()=>{t(0,.72,0,1,1.44,.079,7240048,3);for(let B=0;B<16;B++)t(0,.046+B*.09,.049,1,.014,.018,4277823,3)}),xe("night",0,2.644,.138,0,2.2,.386,!0),xe("schedule",1.016,1.694,.057,0,.638,.751),c("poster",-1.353,1.636,.055,.207,.301,0,0,-.085),v3(e),b3(e),t(0,1.028,.305,.437,.051,.31,w,6),o("ticket",0,1.056,.305,()=>c("ticket",0,.006,0,.334,.22,-.047,-Ge,0,ce.film));for(let B=0;B<6;B++)oe(.816,1.005+.003*B,.282,"log",u(-.24,.24),-Ge,.229);n(.424,1.099,.186,.06,.193,7044204,3,"y",28),n(.424,1.196,.186,.057,.002,_,7,"y",28),r(.424,1.198,.186,.059,.0035,x,"y",ce.nickel),r(.424,1.014,.186,.059,.004,b,"y",ce.rubber);for(let B=0;B<7;B++)a(.424+u(-.036,.036),1.192,.193+Math.cos(B*1.927)*.026,0,()=>{n(0,0,0,.006,.205,B%3?1651758:11764025,5,"y",6),n(0,.112,0,.006,.019,12887924,5,"y",7,.258),n(0,.123,0,.0018,.006,b,7,"y",7,.04)},u(-.19,.19),u(-.181,.17))}),h(2.045,3.441,.643,3.013),$("desk",1.964,1.197,3.43,2.462),xe("roster",2.05,1.741,.655,-Ge,1.678,.776,!0),a(2.018,0,1.221,-Ge,()=>{for(let B=0;B<3;B++)z("dot"+B,0,1.961-.229*B,0,.046)}),$("roster",2,1.62,.652),xe("map",.03,1.7,5.853,nt,1.64,.924,!0),$("map",.03,1.54,5.81),T(-1.612,3.305,Ge),L(-1.13,-.437,.802,"runner"),y(-1.695,-1.31),H(1.602,-2.22,-.21),E(-1.192,-6.848,-.136),y(-1.541,-8.184),T(1.633,-7.64,-Ge),H(-1.613,-11.25,.183),L(1.24,-11.86,-2.6),T(-1.579,-14.52,Ge),E(1.215,-17.64,.249),y(1.781,-18.78),L(-1.403,-21.057,.752),T(1.643,-21.36,-Ge,"jumpSeat"),H(-1.69,-24.23,nt),L(.866,-27.345,-.707),T(-1.723,-29,Ge);for(let B of[-2.648,-6.133,-8.513,-12.664,-17.401,-21.526,-28.312,-29.671])ve(2.149,1.82,B,-Ge,d(["poster","aid","notice","chart"]));for(let B of[-6.02,-16.006,-26.25])a(2.09,2.625,B,-Ge,()=>{n(0,0,0,.243,.067,6708046,3,"z",52),c("clock",0,0,.042,.457,.457),r(0,0,.041,.224,.013,9600603,"z",ce.alloy),r(0,0,.049,.213,.004,x,"z",ce.nickel),n(0,0,.047,.015,.009,b,ce.bakelite,"z",24),C(0,0,.053)});for(const B of[-.68,.68])t(B,1.177,-32.235,1.34,2.354,.083,6517617,4),t(B,1.691,-32.175,.911,.449,.068,b,7),n(B*.244,1,-32.14,.033,.556,x);xe("toStaff",0,2.636,-32.21,0,1.166,.357,!0),xe("noentry",0,1.389,-32.106,0,1.232,.29),$("endwall",0,1.44,-32);for(let[B,Q]of Sn.entries()){const le=Q+1.55;Ae(le,B),g("bay"+B),V(6.46,Q-4,8.48,0),V(6.46,Q+4,8.48,nt);for(let re of W)h(6.46,Q+re*4,8.48,.23);if(h(10.62,Q,.26,8),B===2)V(10.62,Q,8,-Ge);else for(let re of[Q-2,Q+2])te(10.62,re,4,-Ge,B===0?1:2);ue(6.45,Q,8.41,8),t(6.45,-.098,Q,8.41,.196,8,B===0?14477279:B===1?14010543:11186095,2);for(let re=0;re<2;re++)k(4.38+3.66*re,Q,Ge,re===1?"roomlamp"+B:"",re?.03:.196),se(3.019+6.374*re,Q,8);for(let[re,U]of[[Q-4,le-.928],[le+.928,Q+4]]){const Oe=(re+U)/2;t(2.348,.615,Oe,.04,1.23,U-re,8756365,1),t(2.362,1.236,Oe,.05,.056,U-re,w,3),t(2.362,.08,Oe,.06,.16,U-re,b)}xe("exit",2.446,2.622,le,Ge,1.115,.28,!0),ve(2.391,1.786,Q-.463,Ge,"notice"),ve(6.184,1.834,Q+3.895,nt,B===2?"film":"aid");for(let re=0;re<3;re++)c("chart",3.61+re*.34,1.768,Q-3.886,.31,.423,0,0,u(-.083,.075))}g("treatment"),X(6.915,-7.62,0,"drape",2.46),E(6.978,-8.736,Ge),y(8.08,-8.106),tt("call0",6.97,-9.706,0,1.407),$("drape",6.866,1.38,-7.63,2.364),H(5.599,-6.915,.181,!0),D(3.68,-9.495,0,!0),D(4.804,-9.495,0),A(9.735,-9.568,0),A(8.933,-9.568,0),t(9.756,1.793,-6.31,.123,2.043,2.164,4610391,3),t(9.678,1.78,-6.31,.04,1.876,2,10071724,7),h(9.74,-6.322,.188,2.16),t(7.744,.684,-2.845,2.72,.102,.886,12105890,4,.024);for(let B of W)for(let Q of W)n(7.744+B*1.281,.341,-2.845+Q*.351,.027,.685,x);for(let B=0;B<13;B++)I(7.97+u(-.918,.916),.737,-2.766+u(-.191,.168));h(7.744,-2.845,2.72,.886),oe(6.81,.746,-2.972,"note0",.061),$("note0",6.81,.82,-3.013),L(4.897,-3.186,2.69),xe("ward1",6.988,2.51,-9.828,0,1.368,.345,!0),g("beds");for(let B=0;B<3;B++){const Q=4.133+B*2.403;E(Q,-18.506,0,B===1?"sheet":""),B<2&&(X(Q+1.143,-18.46,Ge,"",2.469),y(Q+1.375,-17.459)),xe("no"+B,Q,1.664,-19.813,0,.645,.264,!0),n(Q,1.308,-19.825,.052,.661,x,3,"x"),B!==1&&c("chart",Q,1.072,-17.452,.24,.33)}a(7.011,1.16,-19.774,0,()=>{t(0,0,0,.129,.163,.047,12497562,ce.pearl,.011),n(0,0,.029,.038,.017,x,ce.nickel,"z",28),n(0,0,.047,.026,.031,b,ce.rubber,"z",18);for(let B=0;B<7;B++)n(0,0,.064+.006*B,.017-B*.001,.004,b,ce.rubber,"z",18);for(let B of W)C(0,.065*B,.026,.006)}),l([[7.011,1.16,-19.681],[7.051,1.141,-19.63],[7.147,1.004,-19.392],[7.146,.41,-19.183],[7.092,.081,-19.093],[7.015,.031,-18.861],[6.833,.024,-18.257],[6.53,.033,-18.138],[6.553,.025,-18.005]],.008,3551526,ce.rubber,63),o("cord",6.536,0,-17.462,()=>{l([[.017,.025,-.543],[.012,.023,-.174],[-.052,.023,.096],[0,.051,.18]],.008,3551526,ce.rubber,26);for(let B=0;B<6;B++)n(0,.051,.157+.007*B,.012+B*.001,.005,b,ce.rubber,"z",14);t(0,.055,.289,.128,.09,.197,v,36,.029),t(0,.056,.289,.129,.007,.199,6179389,ce.rubber,.003),n(0,.104,.289,.048,.013,b,ce.nickel,"y",32),r(0,.112,.289,.043,.004,10653288,"y",ce.alloy),i(0,.112,.289,.041,.022,.041,15677475,21,30);for(let B of W)n(B*.042,.099,.349,.005,.004,x,ce.nickel,"y",12)}),$("cord",6.532,.469,-17.184,2.394),tt("call1",6.529,-17.419,0,.836),D(9.711,-12.535,nt),D(8.588,-12.535,nt),H(4.362,-12.848,nt),L(7.501,-13.369,-2.308),oe(4.373,.999,-13.07,"note1",.04),$("note1",4.373,1.06,-13.07),xe("ward2",6.68,2.322,-19.798,0,1.36,.34),g("radiology"),a(7.61,0,-27.32,0,()=>{t(0,.309,0,.807,.638,1.21,p,4,.048),t(0,.773,0,1.003,.267,2.67,6056038,4,.073),t(0,.952,0,.883,.111,2.495,9999488,7,.041),t(.855,1.647,-.439,.323,3.294,.393,9473667,4,.029),t(.46,2.25,-.438,1.386,.274,.253,m,4,.038),n(0,2.05,-.439,.279,.462,S,4,"y",24),n(0,1.821,-.439,.193,.17,b,3,"y",18),t(0,1.719,-.439,.411,.113,.394,v,4,.017);for(let B of W)a(.497*B,.784,.027,B*Ge,()=>{t(0,0,0,2.474,.195,.018,3488566,3,.009),t(0,0,.009,2.09,.087,.019,x,ce.nickel,.009);for(let Q of[-1.139,-.85,0,.85,1.139])C(Q,0,.022,.01);for(let Q=-5;Q<=5;Q++)t(.187*Q,.075,.012,.083,.012,.006,b,ce.rubber)}),n(.854+B*.11,1.691,-.236,.019,3.162,S,ce.nickel,"y",16),t(B*.168,1.621,-.453,.033,.113,.229,x,ce.nickel,.009);for(let[B,Q]of[[2.201,.278],[1.936,.281],[1.865,.28],[1.807,.197]])r(0,B,-.439,Q,.012,b,"y",ce.rubber),r(0,B+.018,-.439,Q,.006,S,"y",ce.nickel);n(0,1.648,-.44,.126,.053,b,ce.rubber,"y",36),n(0,1.613,-.44,.099,.021,3753026,ce.glass,"y",36),t(0,1.721,-.237,.363,.078,.014,3422517,ce.rubber,.004);for(let B of W){const Q=B*.124;n(Q,1.723,-.209,.032,.061,b,ce.bakelite,"z",32),n(Q,1.723,-.177,.022,.005,12825482,ce.alloy,"z",20);for(let le=0;le<14;le++)n(Q+Math.cos(le*.449)*.032,1.723+Math.sin(le*.449)*.032,-.201,.003,.035,3290935,ce.rubber,"z",7);C(Q,1.723,-.172)}for(let B=-8;B<=8;B++)t(.009*B,1.709,-.229,.002,B%4?.012:.027,.003,v,ce.paper);for(let B=-13;B<=13;B++){let Q=B*.084;a(.282*Math.sin(Q),1.899,-.439+.282*Math.cos(Q),Q,()=>t(0,0,0,.004,B%4?.017:.033,.003,b,ce.rubber))}t(.855,1.606,-.185,.359,.534,.129,12235932,4,.027),t(.855,1.624,-.113,.318,.438,.019,5593425,3,.01),t(.855,1.736,-.096,.264,.16,.022,b,ce.bakelite,.01),c("meter",.855,1.736,-.083,.237,.136);for(let B of W){for(let le of[1.421,1.821])C(.855+B*.142,le,-.099);let Q=.855+B*.077;n(Q,1.52,-.084,.052,.056,b,ce.bakelite,"z",32),r(Q,1.52,-.082,.056,.006,x,"z",ce.nickel),a(Q,1.52,-.048,0,()=>t(0,.006,0,.022,.089,.023,v,ce.pearl,.006),0,B*.67),l([[Q,1.344,-.201],[Q,1.193,-.152],[Q+B*.051,.825,-.302],[Q,.62,-.441]],.014,_,ce.rubber,18)}l([[.84,2.469,-.492],[.254,2.813,-.663],[-.383,2.486,-.559],[-.18,2.193,-.527]],.019,2566441,ce.rubber,33),l([[.838,2.464,-.412],[.234,2.95,-.367],[-.316,2.533,-.307],[0,2.199,-.401]],.022,_,7,28),h(0,0,1,2.71),h(.8,-.446,.4,.4)}),a(10.394,0,-24.463,-Ge,()=>{t(0,1.684,0,2.24,1.15,.233,6780017,3);for(let B=-1;B<=1;B++){let Q="film"+(B+1);t(B*.651,1.677,.139,.63,.916,.046,792349,7),o(Q,B*.651,1.677,.165,()=>c("film",0,0,0,.585,.875,0,0,0,ce.film)),B===0&&o("haunted",0,1.677,.17,()=>c("haunt",0,0,0,.585,.875,0,0,0,ce.film))}}),$("film",10.19,1.534,-24.474),tt("call2",10.317,-23.136,-Ge),D(9.487,-29.495,0,!0),D(4.036,-29.518,0),X(5.26,-26.25,0,"",2.667),H(3.33,-26.3,Ge),L(5.633,-29.123,.41),N(),h(7,-22.428,2.516,.661);for(let B=0;B<8;B++)oe(6.36,1.04+B*.004,-22.483,"log",u(-.326,.363));oe(7.601,1.045,-22.546,"note2",.187),$("note2",7.601,1.14,-22.596),xe("ward3",7.232,2.164,-29.818,0,1.594,.32,!0);for(let B=5;B>-32;B-=3){g("floor"+Math.floor(B/9));for(let Q=0;Q<58;Q++){let le=d(W)*(Q<35?u(1.318,2.048):u(.03,1.93)),re=B+u(-1.09,1.66),U=u(.012,.092);a(le,.009,re,u(0,nt),()=>{if(Q%4===0)t(0,0,0,U,u(.008,.035),U*.629,d([9208427,11246980,6575684]),1);else{let Oe=d([8671781,6438952,4601123,13212240,7758385]);i(0,0,0,U*.406,U*.109,U,Oe,15,5)}},u(-.157,.17),u(-.12,.13))}for(let Q=0;Q<6;Q++){let le=u(-1.945,1.942),re=B+u(-.871,.875);oe(le,.008+u(0,.005),re,d(["chart","log","chart","notice"]),u(-nt,nt),-Ge,u(.127,.243))}}for(let B=0;B<3;B++){g("bay"+B);for(let Q=0;Q<36;Q++)oe(u(2.774,10),.011+u(0,.007),Sn[B]+u(-3.77,3.686),d(["chart","log","notice","chart"]),u(-nt,nt),-Ge,u(.137,.236))}g("canopy");for(let B=-31;B<=8;B+=4.97){const Q=u(-6.4,-4.1);n(Q,1.82,B,.181,10,4338473,5,"y",10,.49);for(let le=0;le<9;le++){const re=u(-.34,4.366),U=u(-.816,1.398),Oe=u(.616,2.066),Ce=u(-2.243,2.45);l([[Q,re,B],[Q+U*.34,re+Oe*.42,B+Ce*.227],[Q+U,re+Oe,B+Ce]],.024,3878434,5,6,5);for(let Ze=0;Ze<19;Ze++){let be=u(.488,1.041),at=Q+U*be+u(-.447,.39),De=re+Oe*be+u(-.51,.44),Ve=B+Ce*be+u(-.561,.524);a(at,De,Ve,u(0,nt),()=>i(0,0,0,.088,.019,.16,d([10519093,7689009,8863261,7694897,10895637]),15,5),u(-.8,.8))}}}for(let B of[2.96,-3.18,-10.124,-18.655,-26.48])for(let Q=0;Q<6;Q++){let le=u(-2.601,-2.46),re=u(1.66,2.95),U=B+u(-.299,.292),Oe=u(.339,1.797);l([[le,re,U],[le-.036,re-Oe*.3,U+.09],[le,re-Oe*.7,U-.06],[le,re-Oe,U+.11]],.006,4797983,0);for(let Ce=0;Ce<18;Ce++)a(le,re-Oe*Ce/18,U+u(-.115,.191),u(-1,1),()=>i(0,0,0,.033,.052,.015,d([4345888,8418598,7232295]),15,6))}for(let B=0;B<4;B++)a(3,1,-13,B*Ge,()=>c(null,0,0,-32,64.05,29,0,0,0,ce.sky));return g3(e),S3(e,{ceiling:ue,pipes:se,wall:V,fluo:k,sign:xe,windowBay:te,chairs:T,chair:L,iv:y,paper:oe,target:$,trolley:H,flyer:ve,cabinet:D,bottle:I}),e.flush(),{...e,lights:ee,spots:K}}function P3(s,e){const t=new xo,n=new No,i=Array.from({length:5},()=>new Pn(1,1,{type:e.texture.type,depthBuffer:!1,minFilter:Jt,magFilter:Jt})),r={img:{value:null},stepUV:{value:new Pe},isFirst:{value:0}},a=new Fn({depthTest:!1,depthWrite:!1,uniforms:r,vertexShader:`varying vec2 v;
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
   }`}),o=new sn(new gn(2,2),a);return o.frustumCulled=!1,t.add(o),{maps:i.map(l=>l.texture),resize(l,c){for(let h of i)l=Math.max(1,Math.ceil(l*.5)),c=Math.max(1,Math.ceil(c*.5)),h.setSize(l,c)},render(){let l=e;for(let c of i)r.img.value=l.texture,r.stepUV.value.set(.891/l.width,.891/l.height),r.isFirst.value=+(l===e),s.setRenderTarget(c),s.render(t,n),l=c}}}function C3(s,e){const t=s.getContext(),n=e.texture.type===ti?t.RGBA16F:t.RGBA8,i=t.getInternalformatParameter(t.RENDERBUFFER,n,t.SAMPLES),r=t.getInternalformatParameter(t.RENDERBUFFER,t.DEPTH_COMPONENT24,t.SAMPLES);return Math.max(0,...Array.from(i).filter(a=>a<=4&&r.includes(a)))}function L3(s,e){const t=ni(56246),n={time:{value:0},weather:e.weather,lit:e.lamp,beam:e.lampDir,light:e.lampPos,sky:e.surge,day:e.sunset},i=new Fn({uniforms:n,transparent:!0,depthWrite:!1,side:mn,vertexShader:`varying vec3 world;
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
   }`}),r=new sn(new gn(38.34,2.116),i);r.position.set(-2.235,1.89,-13.2),r.rotation.y=Math.PI/2,s.add(r);const a=new Ut,o=2160,l=[];for(let u=0;u<o;u++){let d=-2.54-t()*4.2,f=t()*7.8,g=t()*41-33.1;for(let v=0;v<2;v++)l.push(d,f,g)}a.setAttribute("position",new mt(l,3));const c=new Lf(a,new Fn({transparent:!0,depthWrite:!1,blending:uo,uniforms:n,vertexShader:`uniform float time,sky;varying float alpha;
    void main(){
       float a=fract(position.z*913.39);float u=float(gl_VertexID%2);
       vec3 p=position;
       p.y=mod(p.y-time*(6.3+2.92*a),7.8)-2.33-u*(.093+.079*a);
       p.z+=.18*p.y+.096*sin(time*.37);
       vec4 v=modelViewMatrix*vec4(p,1.);
       alpha=(.022+.119*a)*(.2+u*.8)*smoothstep(-12.,-2.,v.z)*(1.+2.76*sky);
       gl_Position=projectionMatrix*v;
    }`,fragmentShader:`varying float alpha;
    void main(){gl_FragColor=vec4(.255,.443,.609,alpha);}`}));s.add(c);const h=[];for(const[u,d]of[[-.423,-1.645],[.212,-14.1],[4.692,-6.244],[8.858,-24.809]]){const f=new en;for(let g=0;g<4;g++){let v=new sn(new Ns(.0056,6,4),new fs({color:6455175}));v.position.set(u+t()*.04,0,d+t()*.057),f.add(v)}s.add(f),h.push(f)}return u=>{n.time.value=u.t;for(const[d,f]of h.entries())for(const[g,v]of f.children.entries()){let p=((u.t*.763+d*.35-g*.013)%1+1)%1;v.position.y=3.289-4.9*(p/.763)**2,v.scale.y=(1+p*12)/(1+g*.16),v.visible=v.position.y>.01}}}const Sd=s=>Math.min(1,Math.max(0,s)),Yn=s=>(s=Sd(s),s*s*(3-2*s)),{sin:qt,cos:D3,PI:tr,exp:ha}=Math;function N3(s){const e=[];for(const n of Object.values(s.moving)){if(n.name==="cord"){const g=n.children[0].geometry,v=g.attributes.position,p=v.array.slice();let m=NaN;e.push(()=>{const b=n.userData.origin.z-n.position.z;if(b!==m){m=b;for(let M=0;M<v.count;M++){const x=p[M*3],S=p[M*3+2],w=Sd((S+.543)/.677);w>=1||(v.setX(M,x+.348*b*qt(2*tr*w)*qt(tr*w)),v.setZ(M,S+b*(1-Yn(w))))}v.needsUpdate=!0,g.computeVertexNormals()}});continue}const i=n.userData.fabricWidth;if(!i&&n.name!=="sheet")continue;const r=n.children[0].geometry,a=r.attributes.position,o=a.array.slice();a.setUsage(dp);const l=new Float32Array(21),c=new Float32Array(21),h=new Float32Array(21),u=new Float32Array(21),d=i||1;n.children[0].frustumCulled=!1;let f=-1;e.push((g,v)=>{let{x:p,z:m,t:b}=g,M=Math.hypot(p-n.position.x,m-n.position.z);const x=n.userData.pull??-1;if(x<f||v===0&&f<0)for(let S of[l,c,h,u])S.fill(0);if(f=x,!(M>12&&x<0)){if(i){const S=x>=0,w=(1-Yn((M-.9)/2.2))*(1.3+.6*qt(b*3)),_=S?Yn((x-.024)/.746):0,y=Math.max(1,Math.ceil(v*144)),A=v/y;for(let T=0;T<y;T++){c[0]=_;for(let L=1;L<=20;L++){let H=L/20;const D=S?Yn((x-.023-H*.254)/.751):0,X=(c[L-1]+c[Math.min(20,L+1)]-2*c[L])*1230;l[L]+=A*((D-c[L])*(274-H*83)+X-l[L]*(19-6*H));const I=(h[L-1]+h[Math.min(20,L+1)]-2*h[L])*931;u[L]+=A*(I-44*h[L]-7.7*u[L]+(l[L]*3.91+w*1.28+qt(b*1.17+H*4)*.453)*H)}for(let L=1;L<=20;L++){c[L]+=l[L]*A,h[L]+=A*u[L];const H=(S?.192:.098)*L/20;Math.abs(h[L])>H&&(h[L]=Math.sign(h[L])*H,u[L]*=-.13)}}for(let T=0;T<2541;T++){const L=T/121|0,H=T%121/120,D=L/20,X=o[T*3],I=o[T*3+1],G=Math.min(1.039,Math.max(0,c[L]));let O=H*tr*24+.78*qt(I*1.74+X*3.176)+.66*D*qt(b*2.08+X*7.171);const C=D*.017*qt(X*2.14+b*1.34+I),N=Math.sin(D*tr)*.018*l[L]*H;let z=X*(1-.853*G)+N+.0077*qt(O*2)*G+C,W=I+(.046*l[L]+.026*G)*D*D*H+.006*qt(b*2.3+X)*D*D,ee=o[T*3+2]*(1-G)+G*.113*qt(O)+h[L]*(.36+.64*H)+C+.014*D*qt(9*X+b+I*2);a.setXYZ(T,z,W,ee)}const E=(a.count-2541)/12;for(let T=2541;T<a.count;T++){let L=(Math.floor((T-2541)/E)+.4)/12;a.setX(T,o[T*3]-L*d*.853*_)}}else for(let S=0;S<a.count;S++){let w=o[3*S],_=o[3*S+1],y=o[3*S+2];const A=Math.exp(-((w-.045)**2*12+(y+.217)**2*3.76)),E=x-Math.hypot(w,y+.136)*.23,T=x<0?.022*(.52+.48*qt(b*2.36)):.207*ha(-((E-.504)**2)*41)-.067*Yn((E-.568)*6.65),L=E>.66?Math.sin((E-.66)*24)*ha(-(E-.66)*4.3):0,H=T*A+L*.041*A;a.setXYZ(S,w-.35*H*w,_+H,y-.26*H*(y+.1))}a.needsUpdate=!0,r.computeVertexNormals()}})}let t=0;return n=>{const i=Math.min(.09,Math.max(0,n.t-t));t=n.t;for(const r of e)r(n,i)}}function I3(s,e,t){const n={value:0},i=Array.from({length:8},()=>He()),r=i.map(()=>He()),a=He(),o=He(),l=He(),c=He(),h=He(),u=He(),d=new un,f=d.clone();let g=-1,v=0,p=!1;e.updateWorldMatrix(!0,!0),e.traverse(M=>{if(!M.isSkinnedMesh)return;const x=M.geometry,S=x.attributes.position,w=new Float32Array(S.count*4),_=new Float32Array(S.count*3),y=M.matrixWorld.clone().invert();for(let E=0;E<S.count;E++){c.fromBufferAttribute(S,E).applyMatrix4(M.matrixWorld);const{x:T,y:L,z:H}=c,D=Math.abs(T),X=Yn((1.09-L)/.54)*Yn((L-.168)/.178),I=Yn((D-.144)/.171)*(1-Yn((D-.484)/.137))*Yn((L-.7)/.19);w.set([X,I,T,H],E*4),_.set([T,L,H],E*3)}x.setAttribute("bindPoint",new nn(_,3)),x.setAttribute("drape",new nn(w,4));const A=M.material;A.side=mn,A.emissive.setRGB(.015,.019,.028),A.roughness=.757,A.normalMap&&A.normalScale.setScalar(.763),A.onBeforeCompile=E=>{E.fragmentShader=`varying vec3 restP;
`+E.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`),E.uniforms.emerging=n,E.uniforms.ribbons={value:i},E.uniforms.toLocal={value:y},E.vertexShader=`uniform float emerging; attribute vec3 bindPoint; varying vec3 restP; attribute vec4 drape; uniform vec3 ribbons[8]; uniform mat4 toLocal;
`+E.vertexShader.replace("#include <skinning_vertex>",`#include <skinning_vertex>
     restP=bindPoint;
     float lane=clamp(drape.x*6.98,0.,6.98);
     int k=int(lane);
     vec3 ripple=mix(ribbons[k],ribbons[k+1],fract(lane));
     float side=sign(drape.z);
     vec3 drift=ripple*drape.x*(.8+.19*sin(drape.z*53.+drape.w*23.));
     drift.z+=side*drape.x*ripple.x*.62;
     drift+=drape.y*(ribbons[5]+side*ribbons[3]*.4)*.48;
     // Fold the dress back into the mirror at its lower rim. Both arms
     // are free to spill out over the shelf and the wash bowl.
     if(emerging>.5){
       vec3 wp=(modelMatrix*vec4(transformed,1.)).xyz;
       float cloth=(1.-smoothstep(1.14,1.41,wp.y))*(1.-smoothstep(.185,.337,abs(restP.x)));
       drift.z-=cloth*(.246+max(0.,wp.z+9.739));
       if(wp.y<1.11&&abs(restP.x)<.39&&restP.y<1.04)drift.z-=.55;
     }
     transformed+=(toLocal*vec4(drift,0.)).xyz;`)}});const m=F3(s,t),b=U3(s,e);return(M,x)=>{if(n.value=x?.breach?1:0,!x){p=!1;return}const S=Math.min(.082,Math.max(.001,M-g)),w=!p||g>M||M-g>.17||o.distanceTo(s.position)>1.01||Math.abs(d.dot(s.quaternion))<.4;g=M,p=!0,s.updateMatrixWorld(!0),f.copy(s.quaternion).invert(),a.copy(s.position).sub(o).applyQuaternion(f).divideScalar(S),w&&(l.set(0,0,0),a.set(0,0,0),v=x.rush||0,r.forEach(E=>E.set(0,0,0)),i.forEach(E=>E.set(0,0,0))),h.copy(a).sub(l).multiplyScalar(-1/S).clampLength(0,42),l.lerp(a,1-ha(-S*14)),o.copy(s.position),d.copy(s.quaternion);const _=((x.rush||0)-v)/S;v=x.rush||0;const y=Math.ceil(S*144),A=S/y;for(let E=0;E<y;E++){for(let T=1;T<8;T++){let L=T/7;u.copy(h).multiplyScalar(.46*L),u.x+=.52*qt(3.2*M+2.2*L)+(x.walking?3.17*qt((x.distance||0)*4.17):0),u.y+=Math.abs(_)*.94*L+(x.invert?11:0),u.z+=.742*D3(2.86*M-2*L)-_*4.638*L,u.addScaledVector(i[T],-205+79*L).addScaledVector(r[T],-13+5*L),u.addScaledVector(i[T-1],284).addScaledVector(i[T],-568).addScaledVector(i[Math.min(T+1,7)],284),r[T].addScaledVector(u,A)}for(let T=1;T<8;T++)i[T].addScaledVector(r[T],A).clampLength(0,.124)}m(M,S,x,w,h),b(M,S,x,w,h)}}function F3(s,e){const t=e.Head,n=ni(1761),i=t.matrixWorld.clone().invert(),r=new et,a=He(),o=He(),l=new Ut,c=[],h=[],u=184,d=20,f=d+1,g=new nn(new Float32Array(6*f*u),3),v=new nn(new Float32Array(6*f*u),3);l.setAttribute("position",g),l.setAttribute("color",v),t.getWorldPosition(o);for(let w=0;w<u;w++){const _=w%2?1:-1,y=w%5===0,A=_*(y?.026+n()*.039:.061+n()*.032),E=y?.09:.039+n()*.044,T=y?.133+n()*.238:.313+n()*.205,L=He(A,.063+n()*.043,E).add(o).applyMatrix4(i),H=51e-5+n()**2*.00337,D=Array.from({length:f},()=>({p:He(),last:He()}));h.push({joint:L,segments:D,width:H,length:T,side:_,front:y});const X=.006+n()*.015;for(let I=0;I<f;I++){const G=2*(w*f+I);for(let O=0;O<2;O++)v.setXYZ(G+O,X*.9,X*.81,X*.77);I<d&&c.push(G,G+1,G+2,G+2,G+1,G+3)}}l.setIndex(c);const p=new sn(l,new pr({side:mn,vertexColors:!0,roughness:.636,metalness:.857}));p.material.onBeforeCompile=w=>{w.fragmentShader=w.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight*=.28;
#include <opaque_fragment>`)},p.frustumCulled=!1,s.add(p);const m=He(),b=He(),M=He(),x=He(),S=He();return(w,_,y,A,E)=>{r.copy(s.matrixWorld).invert().multiply(t.matrixWorld),o.setFromMatrixPosition(r);let T=Math.ceil(_*105),L=_/T;for(let H=0;H<u;H++){const{joint:D,segments:X,width:I,length:G,side:O,front:C}=h[H],N=G/d;m.copy(D).applyMatrix4(r);for(let z=0;z<T;z++){X[0].p.lerp(m,A?1:1/(T-z));for(let W=1;W<=d;W++){let{p:ee,last:K}=X[W],$=X[W-1].p,k=W/d;b.copy(ee),M.set(m.x+O*.018*k,m.y-G*k,m.z+.038*qt(k*tr)+.035*k),A?ee.copy(M):(a.copy(ee).sub(K).multiplyScalar(ha(-L*7.48)),ee.add(a).addScaledVector(E,.68*L*L),ee.y+=(y.invert?12.6:-9.8)*L*L,ee.x+=qt(w*3+k*5+H)*.82*L*L,y.invert||ee.lerp(M,L*(1.7-k))),S.copy(ee).sub(o),S.y*=.711,S.lengthSq()<.0144&&(S.normalize().multiplyScalar(.12),S.y/=.711,ee.copy(o).add(S)),ee.y<1.455&&!y.invert&&Math.abs(ee.x)<.231&&(ee.z=Math.max(ee.z,.118+.027*qt(k*4))),x.copy(ee).sub($).normalize(),ee.copy($).addScaledVector(x,N),K.copy(A?ee:b)}}for(let z=0;z<=d;z++){let W=X[z].p,ee=I*(1-z/(d+.176))*Yn(z*.29),K=2*(f*H+z);g.setXYZ(K,W.x-ee,W.y,W.z-.22*ee),g.setXYZ(K+1,W.x+ee,W.y,W.z+.25*ee)}}g.needsUpdate=!0,l.computeVertexNormals()}}function U3(s,e){const t=[],n=ni(34821),i=new et,r=He();let a=null;if(e.traverse(b=>{b.isSkinnedMesh&&(a=b)}),!a)return()=>{};const o=a.geometry.attributes.position;for(const[b,M,x]of[[-89,1439,71],[-85,1460,68],[-73,1444,56],[-68,1445,63],[-62,1444,71],[-52,1446,89],[117,1481,59],[117,1481,59],[83,1487,62],[95,1456,68],[88,1491,61],[63,1454,72],[77,1449,71],[86,1450,56],[95,1456,68],[99,1443,66],[109,1445,48],[116,1438,58],[126,1451,38],[128,1446,36]]){const S=He(b*.001,M*.001,x*.001);let w=-1,_=1/0;for(let y=0;y<o.count;y++){let A=r.fromBufferAttribute(o,y).applyMatrix4(a.matrixWorld).distanceToSquared(S);A<_&&(_=A,w=y)}_<1e-4&&t.push({index:w,at:S,side:Math.sign(b)})}const l=new Ut,c=12,h=c+1,u=t.length*9,d=[],f=[],g=new nn(new Float32Array(6*h*u),3),v=new nn(new Float32Array(6*h*u),3);l.setAttribute("position",g),l.setAttribute("color",v);for(let b=0;b<u;b++){const M=Math.floor(b/9),x=t[M],S=b%9===0,w=.0031+n()*.011,_=n()*6.28,y=S?.00477:41e-5+.00243*n()**2,A=.108+qt(M*1.21)*.021+n()*(S?.046:.089);f.push({a:x,phase:_,w:y,fall:A,dx:(n()-.5)*.014,dz:-.003+.013*n(),bend:He(),speed:He(),prev:He()});for(let E=0;E<h;E++){let T=2*(h*b+E);for(let L=0;L<=1;L++){const H=w*(1-.37*L);v.setXYZ(T+L,H*.85,H*.773,H*.714)}E<c&&d.push(T,T+1,T+2,T+2,T+1,T+3)}}l.setIndex(d);const p=new sn(l,new pr({side:mn,vertexColors:!0,roughness:.609,metalness:.731}));p.frustumCulled=!1,s.add(p),p.material.onBeforeCompile=b=>{b.fragmentShader=b.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight*=.24;
#include <opaque_fragment>`)};const m=He();return(b,M,x,S,w)=>{i.copy(s.matrixWorld).invert().multiply(a.matrixWorld);for(const A of t)a.getVertexPosition(A.index,A.at).applyMatrix4(i);const _=Math.ceil(120*M),y=M/_;for(let A=0;A<u;A++){const{a:E,phase:T,w:L,fall:H,dx:D,dz:X,bend:I,speed:G,prev:O}=f[A],C=E.at;S&&(I.set(0,0,0),G.set(0,0,0),O.copy(C)),m.copy(O).sub(C).multiplyScalar(9/M).addScaledVector(w,.41).clampLength(0,18),O.copy(C);for(let N=0;N<_;N++)G.addScaledVector(m,y).addScaledVector(I,-151*y).multiplyScalar(ha(-y*13)),I.addScaledVector(G,y).clampLength(0,.061);for(let N=0;N<=c;N++){const z=N/c,W=z*z,ee=x.invert?-1:1,K=2*(A*h+N),$=C.x+D+E.side*z*.008+qt(z*3.023+T+b*1.58)*z*.011+I.x*W,k=C.y-ee*H*z+I.y*W,V=C.z+X+.021*qt(z*tr*.751)+.016*z+I.z*W,q=L*(1-z**1.84)*(.964+.137*qt(T+z*13))*Yn(z*4.92);g.setXYZ(K,$-q,k,V-q*.241),g.setXYZ(K+1,$+q,k,V+q*.279)}}g.needsUpdate=!0,l.computeVertexNormals()}}const k3=Math.PI*2,To=s=>Math.min(1,Math.max(0,s)),Yt=(s,e)=>Math.exp(-(s*s)/(e*e)),Rs=(s,e,t)=>{let n=To((s-e)/(t-e));return n*n*(3-2*n)};function Gu(s){const e=new en;return s.add(e),e}function Rn(s,e,t,n=0,i=0,r=0){const a=new sn(e,t);return a.castShadow=a.receiveShadow=!0,a.position.set(n,i,r),s.add(a),a}function Nn(s,e={}){return new pr({color:s,roughness:.75,...e})}function ua(s,e,t,n,i=48){const r=[],a=[],o=[],l=[],c=new Ut,h=t.length;for(let d=0;d<h;d++){const[f,g,v,p=0,m=0]=t[d];for(let b=0;b<=i;b++){const M=b/i*k3,x={x:p+g*Math.sin(M),y:f,z:m+v*Math.cos(M),r:v,w:g,a:M,s:Math.cos(M),d:1,c:new st(1,1,1)};if(n&&n(x,d),r.push(x.x,x.y,x.z),a.push(...x.c.multiplyScalar(x.d).toArray()),l.push(b/i,d/(h-1)),d&&b){const S=d*(i+1)+b;o.push(S-i-2,S-i-1,S-1,S-1,S-i-1,S)}}}c.setAttribute("position",new mt(r,3)),c.setAttribute("color",new mt(a,3)),c.setAttribute("uv",new mt(l,2)),c.setIndex(o),c.computeVertexNormals();const u=c.attributes.normal;for(let d=0;d<h;d++){const f=d*(i+1),g=f+i,v=He().fromBufferAttribute(u,f).add(He().fromBufferAttribute(u,g)).normalize();u.setXYZ(f,...v.toArray()),u.setXYZ(g,...v.toArray())}return Rn(s,c,e)}function oh(s,e=.16){const t=[];for(let n=1;n<s.length;n++){const i=s[n-1],r=s[n],a=Math.max(1,Math.ceil((r[0]-i[0])/e));for(let o=0;o<a;o++)t.push(i.map((l,c)=>l+(r[c]-l)*o/a))}return t.push(s.at(-1)),t}function O3(s){const t=document.createElement("canvas");t.width=t.height=384;const n=t.getContext("2d"),i=ni(s?587048:17664),r=n.createImageData(384,384);for(let o=0;o<384;o++)for(let l=0;l<384;l++){const c=l/384,h=o/384,u=(o*384+l)*4,d=.49*Math.sin(30*c-14*h)*Math.cos(53*h)+.4*Math.sin(173*c+71*h)*Math.cos(108*h-92*c)+.21*Math.cos(316*c+392*h),f=241-14*i()+d*(s?22:10);r.data.set([f,f-d*5,f-2,255],u)}n.putImageData(r,0,0);for(let o=0;o<(s?14:5);o++){let l=32+i()*320,c=8;n.strokeStyle=s?"#40395939":"#25556020",n.lineWidth=.67+i()*1.67,n.beginPath(),n.moveTo(l,c);const h=i()-.5;for(let u=0;u<36;u++)l+=h*13+(i()-.5)*14,c+=i()*13,n.lineTo(l,c),i()<.145&&(n.bezierCurveTo(l-2,c+11,l-12,c+14,l-22,c+22),n.moveTo(l,c));n.stroke()}for(let o=0;o<3600;o++)n.fillStyle=o%4?"#6c45351f":"#73513b36",n.fillRect(i()*384,i()*384,.1+i()*1.16,.1+i()*1.3);const a=new Zl(t);return a.colorSpace=Zt,a}function z3(s,e,t,n,i,r){const a=Rn(s,new Ns(1,22,11),e,0,n*.698,i);a.scale.set(t,n*(r?.298:.249),.096),a.rotation.x=-.085}function B3(s,e,t,n,i){const r=e===4,a=[1.002,.999,.936,.802,1.138][e]*(i?.889:1),o=[7.119,7.946,7.424,5.654,6.35][e]*(i?1.121:1),l=Gu(s),c=[-2.934,-.915,1.073,2.911,-3.784][e],h=[8.23,8.524,8.339,7.763,3.285][e];l.position.set(c,h,r?-.358:.14-.081*Math.abs(c));const u=[],d=r?[.294,.37,.336]:[.441,.318,.241],f=r?[1.111,1.021,.906]:[1,.863,.764];let g=l;for(let p=0;p<3;p++){const m=Gu(g);u.push(m),g=m,p&&(m.position.y=o*d[p-1]);const b=d[p]*o,M=f[p]*a,x=M*(r?.918:.821),S=p===2,w=[[-.68,.16,.15],[-.47,.73,.67],[-.17,.997,.978],[0,1,1],[.12,.98,.972],[.18,.955,.926],[.42,.914,.892],[.604,.887,.86],[.715,.907,.866],[.77,.936,.881],[.844,.932,.85],[.91,.899,.844],[.984,.831,.801],[1.027,.771,.744],[1.069,.63,.585],[1.101,.147,.148]];S&&w.splice(5,20,[.212,.943,.939],[.336,.953,.95],[.603,.939,.921],[.786,.867,.859],[.89,.728,.758],[.948,.588,.535],[.981,.419,.341],[1,.02,.018]);const _=w.map(([y,A,E])=>[y<0?y*M:y*b,A*M,E*x,0,S?-.117*Rs(y,.25,.85):0]);ua(m,t,oh(_,.103),y=>{const A=y.y/b,E=(Yt(A-.012,.021)+Yt(A-.102,.015)+Yt(A-.166,.017))*To(y.s);y.z+=.041*Yt(A,.24)*Math.sin(y.a*7)-.042*E,y.d=(1-.179*E)*(.904+.088*y.s+.073*Math.sin(y.a*8)*Yt(A-.379,.53)),y.c.g*=1-.122*Yt(A-.072,.252),i&&(y.d*=.714+.193*Math.sin(y.a*7+p)*Yt(A-.61,.54),S&&(y.d*=1-.423*Rs(A,.27,.706)))},24),S&&z3(m,n,M*.683,b,x*.828-.082,i)}const v=[.166,.023,-.142,-.321,.746][e];return(p,m,b)=>{l.rotation.z=v*b+(r?.253:0),l.rotation.y=r?.648:0;const M=To(p*(1-.036*e)),x=Math.sin(e*3.72)*.041;u[0].rotation.x=-(r?.217+.403*M:.093+x+m*.27+M*(i?.516:.496)),u[1].rotation.x=-(r?.178+.476*M:.181+m*.64+M*(i?1.212:.86)),u[2].rotation.x=-(r?.047+.506*M:.128+m*.303+M*(i?.756:.58)),r&&(u[1].rotation.z=-.423-.291*M)}}function G3(s){const e=Nn(13812647),t=Nn(9970456),n=Nn(7156263);ua(s,t,[[-3.86,3.07,2.42],[-3.79,3.221,2.569],[-2.07,3.168,2.489],[-1.98,3.005,2.34]]);for(const o of[-3.67,-2.18])ua(s,n,[[o,3.266,2.583],[o+.059,3.266,2.566]]);const i=Rn(s,new Yi(3.811,1.143,.091),e,0,-2.899,2.581),r=document.createElement("canvas");r.width=320,r.height=96;const a=r.getContext("2d");a.fillStyle="#fff3db",a.fillRect(0,0,320,96),a.fillStyle="#371811",a.font="bold 45px serif",a.fillText("４０２",11,63);for(let o=166;o<305;o+=7)a.fillRect(o,9,1+Math.abs(Math.sin(o))*4,78);i.material.map=new Zl(r),i.material.map.colorSpace=Zt}function H3(s,e){const t=Nn(e?10524791:2898242,{roughness:.964,vertexColors:!0}),n=e?-7.6:-5.4,i=oh([[-51,6.7,6.2],[-34,6.33,5.97],[-18,5.407,4.97],[n-3.656,5.296,4.813],[n-2.664,4.211,3.524],[n-2.497,4.423,3.671],[n-.242,4.25,3.423],[n,4.054,3.312],[n+.038,3.731,3.134],[n-.04,3.19,2.615],[n-.135,2.87,2.217]],.245);ua(s,t,i,r=>{const a=r.y-n;let o=Math.sin(r.a*6+Math.cos(r.a*5)+r.y*.43)*.068;o+=Math.sin(r.a*13+r.y*.7)*.024+Math.sin(a*1.972+1.8*Math.sin(r.a*2+.87))*Yt(a+6,4)*.068,o*=.18+.82*(1-Rs(a,-4,-2.6)),r.d=1+o*3.4+.053*Math.cos(r.y*12.53),r.d*=1-.51*Yt(a+2.657,.173)-.32*Yt(a+.321,.084),r.x*=1+o,r.z*=1+o,r.y+=.325*Math.sin(r.a*3+.746)},64)}function Hu(s){const e=new en,t=O3(s),n=Nn(s?12035999:12228739,{vertexColors:!0,roughness:s?.47:.592,map:t,bumpMap:t,bumpScale:.022}),i=Nn(s?5521474:13740692,{roughness:.39}),r=oh([[-21,4.621,3.784,-.214,-.258],[-10,3.611,2.81,0,0],[-4,3.088,2.359,0,0],[-1.89,2.941,2.222,0,0],[-1.187,2.99,2.196,.048,0],[-.581,3.121,2.182,.084,0],[.12,3.093,2.1,.057,0],[1.391,3.545,2.18,-.151,.048],[2.915,4.179,2.15,-.439,.032],[3.791,4.398,2.008,-.623,.074],[4.712,4.346,1.897,-.576,.082],[5.564,4.177,1.711,-.306,.067],[6.5,3.988,1.562,-.109,.08],[7.541,4.018,1.409,-.021,.02],[8.169,3.99,1.197,.017,.011],[8.673,3.53,.934,-.167,0],[9.08,3.128,.521,-.229,-.013],[9.364,2.387,.234,-.313,-.025],[9.43,.074,.037,-.702,0]],.128);ua(e,n,r,l=>{const{x:c,y:h,s:u}=l,d=To(u*1.897),f=Rs(h,.8,8.43),g=.78+Math.sin(h*.867+c)*.17,v=[-2.918,-.93,1.103,2.844].reduce((S,w,_)=>{const y=c-w*(.403+.584*f);return S+Yt(y,.291+.139*f)*(Yt(h-4.66,6.1)*.137+Yt(h-8.043,.759)*.211)},0),p=c-(.319*h-1.744+Math.sin(h*1.91)*.137+Math.cos(h*.427)*.398),b=(Yt(p,.134)+Yt(p+.697*(h-3)+.345*Math.sin(h*3.341),.127)*Rs(h,2,3.73))*d*Yt(h-3.8,5.176),M=Yt(h+1.667-.152*u,.09)+.61*Yt(h+.993-.088*u,.061);l.z+=d*((s?1.36:1)*v+.086*b-.047*M),l.z-=.083*(1-d)*Rs(h,2,5),l.d=1-.16*M-.09*(1-d)-.12*b,l.c.r*=1-.296*b;const x=Yt(h-8,.74)*(s?.203:.094);l.c.g*=1-x,s&&(l.d*=.771+.189*g+.135*Math.sin(h*3.01+c*.93)*Math.cos(h+c*3.12),l.c.g*=1-.083*Math.cos(l.a*3+h*.6),l.c.b*=1+.11*Math.sin(l.a*4-h*.9)),h>7.46&&(l.y-=Rs(h,7.46,8.93)*.231*Math.max(0,c))},88),H3(e,s),s&&G3(e);const a=Array.from({length:5},(l,c)=>B3(e,c,n,i,s));function o(l,c,h){for(let u=0;u<5;u++)a[u](l,c,h)}return{arm:e,pose:o}}const V3=s=>{const e=Math.min(1,Math.max(0,s));return e*e*(3-2*e)},Hn=(s,e,t)=>V3((s-e)/(t-e)),W3=(s,e,t)=>s+(e-s)*t;function q3(s,e,t){const n=new en,i=new en,r=new en;s.add(n,i,r);const a=Nn(13747367),o=Nn(1382683),l=Nn(8941930,{metalness:.784}),c=new ma([He(0,3.8,0),He(.03,7,0),He(-1.1,11,0),He(-8,16.7,1.3),He(-10,20,.2),He(-14,32,0),He(-36,56,0)]);Rn(n,new ba(c,82,.343,16),o);for(let g=0;g<6;g++)Rn(n,new ia(.516-g*.02,.57-g*.021,.21,20),o,0,3.81+g*.28);Rn(n,new ar(5.42,8.02,3.831,5,1.196),a),Rn(n,new ar(5.447,8.06,.194,3,.076),l);for(const[g,v,p,m]of[[2.104,1.946,.28,o],[1.93,2.088,.11,l],[1.674,2.157,.091,o]]){const b=Rn(n,new ia(g,g,p,48),m,0,.643,v);b.rotation.x=Math.PI/2}Rn(n,new Ns(1,36,16),Nn(10428696,{roughness:.29,emissive:6556931}),0,.649,2.144).scale.set(1.545,1.545,.816);for(const g of[-1.649,1.649])Rn(n,new Ns(.17,12,8),l,g,-2.78,1.83);const u=Nn(15196625);Rn(i,new ar(9.42,10.27,.101,2,.035),u);const d=[];for(let g=0;g<5;g++){const v=new gn(8.66,7.94),p=v.attributes.uv,m=t.get("print"+g);for(let M=0;M<p.count;M++)p.setXY(M,(m%10+.01+p.getX(M)*.98)/10,1-(Math.floor(m/10)+.99-p.getY(M)*.98)/10);const b=Rn(i,v,Nn(5852999,{map:e,roughness:.866}),0,.57,.062);d.push(b)}Rn(r,new Yi(12.6,15.57,.12),u);const f=Nn(6441785);for(let g=0;g<13;g++)Rn(r,new gn(g%5===0?5.64:10.5,g?.053:.533),f,g%5===0?-2.39:0,6.11-g*.853,.076);return Rn(r,new gn(1.83,1.22),Nn(9183771),3.866,-5.936,.079),g=>{const v=On[Pi.get(g)];i.visible=v?.photo!=null,r.visible=!!v&&!i.visible,n.visible=!v;for(let p=0;p<5;p++)d[p].visible=v?.photo===p}}function X3(s,e,t){const n=new xo,i=new $t(48,1,.113,95),r=new en,a=new en,o=new en;n.add(r),r.add(a,o),r.scale.setScalar(.01);const l=Hu(!1),c=Hu(!0);a.add(l.arm,c.arm);const h=q3(o,e,t),u=new xl(16249310,2.882),d=new $f(10668761,5848119,.609),f=new xl(11658215,1.396);u.position.set(-.162,.286,.382),f.position.set(.4,-.062,-.337);const g=new wo(16716808,0,.32,2);return n.add(u,d,f,g),u.castShadow=!0,Object.assign(u.shadow.camera,{left:-.325,right:.325,top:.325,bottom:-.325,near:.025,far:1.26}),u.shadow.camera.updateProjectionMatrix(),u.shadow.mapSize.set(1024,1024),u.shadow.bias=-271e-6,u.shadow.normalBias=.00138,u.shadow.radius=2.4,(p,m)=>{const{sec:b,held:M,id:x,amount:S,full:w}=m;if(S<1e-4)return;i.aspect=p,i.position.z=.44*Math.max(1,.807/p),i.updateProjectionMatrix();const _=M?Hn(b,.429,.682)*(1-Hn(b,1.39,1.846)):0,y=M?Hn(b,.573,.767)*(1-Hn(b,1.342,1.681)):0,A=M?Hn(b,.677,1.122)*(1-Hn(b,1.286,1.754)):0,E=w?Hn(b,1.222,1.62):M?Hn(b,1.417,1.817):Hn(b,.481,.838),T=M?Hn(b,.661,.814)*(1-Hn(b,1.296,1.641)):0,L=Hn(b,M?1.706:.746,M?2.116:1.18),H=Math.sin(b*87.1)*A*.218;a.position.set(4.1+(1-S)*23+H-T*2.43,-5.78-(1-S)*33-1.87*T+Math.cos(b*61.16)*A*.136,2.17+1.1*T+3.846*L),a.rotation.set(-.143+.079*T-.156*E,-.267-.039*T,.635+.077*T-.041*E,"ZXY"),l.pose(.089+E*.47+.121*y,A*.144+.081,1.218-.81*A-.816*E),c.arm.visible=M&&_>1e-4,c.arm.position.set(-7.164-(1-_)*36+H,.772+(1-_)*11-.84*T,4.388+4.11*(1-y)-.461*A),c.arm.rotation.set(-.051*y,.092+.036*T,W3(-2.11,-1.782,_),"ZXY"),c.pose(y,.025+.019*A,1.718-1.579*y),h(x),w&&(c.arm.position.y+=1.48*Hn(b,1.119,1.612),c.pose(y*.742,.019,1.388-1.25*y)),o.position.set(-8.153+(1-S)*-14-T*2.5+E*3.126,7.934-(1-S)*31-T*1.93-(x?2.597:4.743)*E,-6.423+1.04*E),o.rotation.set(-.178-.126*E,-.079-.227*E,x?.203-.351*E:.374),u.intensity=2.287-.632*y-.247*A,g.position.set(-.086,.093,-.008),g.intensity=x?0:.00173*S;const D=s.autoClear;s.autoClear=!1,s.shadowMap.needsUpdate=!0,s.render(n,i),s.autoClear=D}}const{sin:ci,cos:j3,PI:Dr,abs:K3}=Math,Es=(s=0,e=0,t=0)=>new J(s,e,t),Vu=s=>Co.smoothstep(s,0,1);function J3(s,e,t){const n=new et,i=Es(),r=Es(),a=Es(),o=Es(),l=Es();function c(p){return e[p].getWorldPosition(i),i.applyMatrix4(n)}const h={};for(const p of["Left","Right"])for(const m of["Leg","Foot","ForeArm","Hand"]){const b=e[p+m];h[p+m]=b.getWorldPosition(Es()).distanceTo(b.parent.getWorldPosition(Es()))}function u(p,m,b,M,x,S){const w=p+(m?"Arm":"UpLeg"),_=p+(m?"ForeArm":"Leg"),y=p+(m?"Hand":"Foot"),A=h[_],E=h[y];l.set(b,M,x).sub(c(w));const T=Co.clamp(l.length(),K3(A-E)+1e-4,A+E-3e-4);r.copy(l).normalize(),m?o.set(S*.82,.1,-1):o.set(.57*S,-1,.65),o.addScaledVector(r,-o.dot(r)).normalize();const L=(A*A-E*E+T*T)/(2*T);a.copy(r).multiplyScalar(L).addScaledVector(o,Math.sqrt(Math.max(0,A*A-L*L))),t(w,_,a.x,a.y,a.z),l.copy(r).multiplyScalar(T).sub(a),t(_,y,l.x,l.y,l.z)}function d(p,m,b,M){for(const[x,S]of["Index","Middle","Ring","Pinky"].entries())for(let w=1;w<=3;w++){const _=e[p+"Hand"+S+w];_&&(_.quaternion.copy(_.userData.rest),_.rotateZ(m*b*(1+.061*x)*(w===1?.82:1)),w===1&&_.rotateY(m*(x-1.37)*M))}}function f(){s.updateMatrixWorld(!0),n.copy(s.matrixWorld).invert()}function g(p,m){const b=m.distance||0,M=.762,x=b/M,S=ci(2*Dr*x),w=j3(4*Dr*x),_=m.grab||0,y=m.dip||0,A=.018*ci(p*3.46),E=.494+.026*w-.09*y+.147*_+A,T=.985-E;s.position.y+=m.invert?T:-T,f(),t("Hips","Spine",.157*S,.354,1),t("Spine","Spine1",-.237*S,-.295+.42*_,1),t("Spine1","Spine2",-.121*S,-.276+.38*_,1),t("Spine2","Neck",.051*S,-.088+.746*_-.25*y,1),t("Neck","Head",.15*S,.631+_,1);const L=ci(38*p)*Math.pow(Math.max(0,ci(2.255*p)),17);t("Head","HeadTop_End",-.274+.136*S+.135*L+(m.tilt||0),1,-.497+.191*y+.219*L+.16*ci(p*1.523));for(const[H,D]of[["Left",1],["Right",-1]]){const X=(x+(D>0?.5:0))%1,I=Math.max(0,(X-.552)/.448),G=ci(Dr*I),O=M*(.276-X+Vu(I)),C=D<0?_:0;u(H,!0,D*(.234+.086*G+.04*C),T+.057+.112*G+.639*C,.463+O+.33*C,D),t(H+"Hand",H+"HandMiddle1",.235*D,-.282-.454*G+.74*C,1),d(H,D,.069+.271*G+.489*C,.116);const N=(X+.48)%1,z=Math.max(0,(N-.626)/.374),W=M*(.313-N+Vu(z));u(H,!1,D*(.159+.051*ci(Dr*z)),T+.094+.095*ci(Dr*z),-.424+W,D),t(H+"Foot",H+"ToeBase",D*.2,-.53,-1)}return E}function v(p,m){f();const b=m.breach,M=m.rush||0;t("Hips","Spine",-.051,.87,.56),t("Spine","Spine1",.03,.87,.732),t("Spine1","Spine2",.07,1,.961+.479*b),t("Spine2","Neck",.014,.522,1),t("Neck","Head",-.127,.79,1),t("Head","HeadTop_End",-.34+.36*M+.086*ci(p*3.72),1,-.044+.173*ci(5*p));for(const[x,S]of[["Left",1],["Right",-1]]){const w=S===1?1:0,_=Math.min(1,b*(w?2.37:1.28));u(x,!0,S*(.21+.124*_-.115*M),1.314-.113*_-.211*w*_+.29*M,.367+.174*w+.205*_+.167*M,S),t(x+"Hand",x+"HandMiddle1",-.26*S,-.64+M*.58,.355+.641*M),d(x,S,.288+.239*M+.127*ci(p*7+S),.151)}}return{crawl:g,emerge:v}}const wd=s=>Math.max(0,Math.min(1,s)),hn=s=>{const e=wd(s);return e*e*(3-2*e)},Js=(s,e,t)=>s+(e-s)*t,wc=(s,e,t)=>s+t*Math.atan2(Math.sin(e-s),Math.cos(e-s)),rs=(s,e,t,n,i)=>hn((s-e)/(t-e))*(1-hn((s-n)/(i-n)));class Y3{constructor(e){this.g=e,this.mirrorSpot=e.world.spots.find(t=>t.id==="find0"),this.outage=null,this.crawler=null,this.watcher=null,this.shot=null,this.relay=0,this.shadows=0,this.nextSound=15,this.huntAfter=0}turnOff(e,t,n){const i=this.g,r=e===0?4.4:.28,a=e===0?3.2:3.08,o=e===0?12:11;this.outage={at:i.t,axis:e,dir:t,z:t>0?r-(o-1)*a:r,step:a,count:o,final:n},this.relay=0,i.noise("switch",.26,.64,[e,this.outage.z]),i.noise("fuse",-.1,.76),i.encounters.add("追い消し")}cut(){if(!this.outage)return[0,1,-10,0];const{g:e,outage:t}=this,n=e.t-t.at;let i=(n-.53)/.44;n>1.16&&(i=1.43+Math.max(0,n-2.13)/(.322-.105*e.found/gs));const r=1-hn((n-(t.final?8.1:6.55))/2.13);return[t.z,t.dir,t.step*i,r]}flow(e){const{g:t,outage:n}=this;if(!n)return;const i=this.cut();if(!i[3]){this.outage=null;return}if(this.relay<n.count&&i[2]>=this.relay*n.step){const r=this.relay++,a=n.z+r*n.step*n.dir,o=Math.max(-.86,Math.min(.86,((n.axis-t.x)*Math.cos(t.yaw)-(a-t.z)*Math.sin(t.yaw))*.12));t.noise("switch",0,.524+Math.min(.64,r*.052),[n.axis,a]),t.noise("relay",o,.497+Math.min(.431,r*.043),[n.axis,a]),r===1&&t.noise("breath",-.51,.41)}}beginCrawl(e,t,n){const i=this.g,r=t>0?Math.min(10.8,i.z+31.54):Math.min(10.8,(e===0?4.71:1.16)-i.z);r<5.61||(i.stamp(n),this.crawler={axis:e,dir:t,z:i.z-r*t,at:i.t,distance:0,next:0,contact:null,key:n,overhead:n==="overhead"},i.noise("wet",0,.61,[e,i.z-r*t]),i.noise("scrape",-.106,.607))}crawl(e){const{g:t,crawler:n}=this;if(!n)return;if(Math.abs(t.x-n.axis)>1.97||t.room!==-1||t.t-n.at>9.83){this.crawler=null,this.huntAfter=t.t+6,n.contact||t.noise("gown",.771,.32);return}const i=t.t-n.at,r=(t.z-n.z)*n.dir,a=(2.17+t.found*.147+1.65*hn((i-2.16)/.39))*(.84+.16*Math.sin(n.distance*16.49)),o=Math.max(0,Math.min(r-1.374,a*e*hn((i-.523)/.894)));if(n.z+=o*n.dir,n.distance+=o,n.distance>=n.next){const l=Math.round(n.next/.381)%2?1:-1;t.noise(n.overhead?"ceiling":"palm",0,.261+.36*hn((7-r)/6),[n.axis+l*.273,n.z+n.dir*.63]),n.next+=.381}i>.646&&t.look(n.axis,n.z)>.61&&t.encounters.add(n.overhead?"天井の患者":"床を這う患者"),r<1.49&&!n.contact&&(n.contact=t.t,t.stamp("clutch"),t.hit("濡れた掌・"+n.key,"snare",-.293,.882),t.noise("gown",.481,.629),t.noise("whisper",-.83,.839),t.encounters.add("耳元の息")),n.contact&&t.t-n.contact>.785&&(this.crawler=null,this.huntAfter=t.t+9.7,t.noise("wet",.91,.72))}take(e,t=null){const n=this.g;if(this.shot)return;const i=e==="mirror",r=e==="grip",a=i?3.581:r?2.117:1.182;this.shot={kind:e,id:t,at:n.t,len:a,source:[n.x,n.z,n.yaw,n.pitch]},n.vx=n.vz=n.stride=0,n.muteUntil=n.t+a,n.msg("",0),i?(n.stamp("emerge"),n.encounters.add("鏡の向こう"),n.noise("drop",.243,.93),n.noise("silver",-.12,.684),n.wait(.679,()=>n.noise("cloth",-.26,.583)),n.wait(.889,()=>n.noise("glassTap",-.18,.96)),n.wait(1.48,()=>{n.noise("gown",-.258,.811),n.noise("scrape",.31,.82)}),n.wait(2.321,()=>{n.hit("鏡から伸びる指","snare",.038,.862),n.noise("whisper",-.559,.812)}),n.wait(2.942,()=>n.noise("wet",-.217,.91))):(n.noise("cloth",.351,.57),r&&(n.stamp("gripped"),n.encounters.add("離さない手"),n.wait(.633,()=>{n.hit("手首・"+(t||"cord"),"snare",-.4,.7),n.noise("cloth",.242,.739)}),n.wait(.948,()=>n.noise("beat",0,.346)),n.wait(1.292,()=>n.noise("whisper",.628,.634)),n.wait(1.761,()=>n.noise("gown",-.43,.53))))}tickShot(){const{g:e,shot:t}=this;!t||e.t-t.at<t.len||(this.shot=null,t.id?(e.noise("leaf",.12,.763),e.ui.open(t.id)):t.kind==="mirror"?e.msg("鏡の内側に、指で書いた跡がある。"):t.kind==="grip"&&e.msg("離れた手が、私の指をボタンに戻した。",2.45))}inspect(e){const t=this.g,n=On[e];if(t.collected(e))return t.ui.open(n.id);e<3?t.papers[e]=!0:t.finds[e-3]=!0,t.stamp("picked"+e),t.stamp("acquired"),t.sequence.push(e);const i=t.found;this.nextSound=t.t+5.79,(i===2||i===5||i===8||i===10)&&t.stamp("layer"+i),e===3&&!t.has("emerge")?this.take("mirror",n.id):[2,7,10].includes(i)&&(i===10||t.since("gripped")>6)?this.take("grip",n.id):n.photo!=null?this.take("reach",n.id):(t.noise("leaf",-.08,.8),t.ui.open(n.id))}archive(e){const t=this.g;if(t.room!==4||t.found<3||t.has("shelved")){this.watcher=null;return}!this.watcher&&t.x<18.7&&t.z<-9.59&&t.z>-12.06&&t.look(20.482,-10.713)>.741&&(this.watcher={x:20.482,z:-10.713,at:t.t,distance:0,seen:0,catch:0,turned:!1,next:.18},t.noise("breath",-.21,.587),t.encounters.add("書架のあいだ"));const n=this.watcher;if(!n)return;const i=t.look(n.x,n.z),r=t.z>-12.12&&t.z<-9.55,a=Math.hypot(n.x-t.x,n.z-t.z);if(i>.711&&r)n.seen+=e,n.turned&&n.distance>.65&&(t.noise("whisper",.56,.516),n.turned=!1,a<1.978&&!n.catch&&(t.hit("書架から覗く目","snare",.236,.72),n.catch=t.t));else if(n.seen>.243&&i<.22){n.turned=!0;const o=Math.max(15.17,t.x+1.169),l=Math.max(0,Math.min(n.x-o,(1.891+.493*t.found)*e));n.x-=l,n.distance+=l,n.distance>n.next&&(t.noise("other",.349,.674,[n.x,n.z]),n.next+=.612)}(a<1.183||t.z<-12.312||t.z>-9.143)&&!n.catch&&(t.noise("scrape",-.487,.29),n.catch=t.t),n.catch&&t.t-n.catch>.772&&(t.stamp("shelved"),this.watcher=null)}enter(){const e=this.g;e.room<0||(e.room===3&&e.once("exchange",e.x>16.12,()=>{e.noise("line",.66,.62),e.wait(.924,()=>e.noise("whisper",-.66,.522)),e.encounters.add("切れない内線")}),e.room===4&&e.once("drawer",e.z<-12.72&&e.look(18.74,-15.84)>.63,()=>{for(let t=0;t<3;t++)e.wait(.28+t*.234,()=>e.noise("knock",0,.748,[18+t*.694,-15.7]));e.wait(.962,()=>e.noise("drawer",0,.854,[18.734,-15.731])),e.encounters.add("ひとりでに開く棚")}),e.room===5&&e.once("telecast",e.x>15.05&&e.look(18.52,-23.43)>.49,()=>{e.noise("snow",-.13,.68);for(let t=0;t<3;t++)e.wait(.714+t*.316,()=>e.noise("chair",.671-t*.53,.416,[20.9-t*1.64,-21.317]));e.encounters.add("砂嵐の視線")}),e.room===6&&e.once("waterline",e.look(16.81,-30.24)>.43||e.z<-29.9,()=>{e.noise("silver",-.234,.481),e.wait(.455,()=>e.noise("drain",0,.762,[16.8,-30.2])),e.wait(1.412,()=>e.noise("other",-.743,.49)),e.encounters.add("空の浴槽")}))}trigger(e){const t=this.g;if(this.flow(e),!t.ticket||t.end||this.shot)return;this.enter();const{x:n,z:i,room:r,found:a}=t,o=Math.abs(n)<1.838?0:Math.abs(n-12.39)<1.65?12.39:null;if(t.room===0&&t.has("basin")&&!t.has("emerge")&&t.since("basin")>1.81&&n>8.18&&n<10.18&&i>-9.09&&i<-6.996&&t.look(n<9.334?8.933:9.735,-9.738)>.755&&t.t>t.muteUntil){this.take("mirror");return}if(!this.outage&&o!==null&&t.t>t.muteUntil&&t.since("breaker")>10.91){const l=Math.cos(t.yaw)<-.763,c=Math.cos(t.yaw)>.749;let h="";t.cleared&&!t.has("flight")&&c&&i>-20?h="flight":!t.has("longHall")&&c&&i<-2.48&&i>-16.1?h="longHall":a>=4&&!t.has("reverse")&&l&&i<-13.87?h="reverse":a>=8&&!t.has("late")&&c&&i>-12&&(h="late"),h&&(t.stamp(h),t.stamp("breaker"),this.turnOff(o,l?-1:1,h==="flight"))}if(this.archive(e),!this.crawler&&o!==null&&t.t>this.huntAfter&&t.t-t.hitAt>1.83&&t.t>t.muteUntil){const l=Math.cos(t.yaw)>.74?1:Math.cos(t.yaw)<-.779?-1:0;if(l&&(l>0?i>-25:i<-6.6)){let c="";a>=7&&t.has("firstCrawl")&&!t.has("overhead")&&t.since("acquired")>1.733?c="overhead":t.cleared&&!t.has("lastCrawl")&&t.since("permit")>2.77?c="lastCrawl":a>=6&&!t.has("stalker")&&t.since("acquired")>2.15?c="stalker":!t.has("firstCrawl")&&(t.since("longHall")>2.041&&i<-5.2||o!==0&&i<-4)&&(c="firstCrawl"),c&&this.beginCrawl(o,l,c)}}if(this.crawl(e),a&&t.t>this.nextSound&&t.listener.free()&&!t.listener.shadow&&!t.listener.trail&&!t.listener.returning&&t.since("rainShadow")>3){const l=this.shadows++%2===0?1:-1;t.noise(a>=7?"whisper":a>=4?"palm":"other",.84*l,.27+.037*a,a>=7?null:t.listener.behind(1.76,l*1.236)),a>=3&&t.wait(.394,()=>t.noise("other",-.63*l,.369,t.listener.behind(1.18,-l*1.122))),this.nextSound=t.t+23.85-a*.961+2.13*Math.sin(t.travel)}}animate(e,t){const{g:n,shot:i,crawler:r}=this,a=n.found,o=n.z,l=n.world.moving,c=v=>n.since(v),h=n.t,u=a/gs;e.haunt=u,e.outage=this.cut(),e.visitor=c("clutch")<1.371?rs(c("clutch"),.337,.514,.77,1.37):0,(c("clutch")<1.36||c("emerge")<3.35||c("gripped")<2.14||this.watcher)&&(e.flash*=.014,e.scare*=.738),e.power*=1-.317*u,e.gateLight=n.cleared?1:0,e.filmed=(.65+.35*u)*rs(c("telecast"),.41,1.05,3.1,4.41),a>=5&&n.room===5&&c("telecast")>5&&(e.filmed=.449+.311*Math.sin(h*2.31)),e.drain=n.has("waterline")?1:0,e.handprint=n.has("emerge")?1:0,e.wetFace=0;for(let v=0;v<7;v++)l["find"+v].visible=!n.finds[v];const d=l.find0,f=n.has("emerge")?hn((c("emerge")-.579)/.496):0;d.position.copy(d.userData.origin),d.position.x-=.139*f,d.position.y-=.425*f*f,d.position.z+=.316*f,d.rotation.x=-1.486*f,d.rotation.z=.195*f,this.mirrorSpot&&(this.mirrorSpot.x=d.position.x,this.mirrorSpot.y=d.position.y,this.mirrorSpot.z=d.position.z);for(let v=0;v<3;v++){const p=l["drawer"+v],m=c("drawer")-.234*v;p.position.z=p.userData.origin.z+(n.has("drawer")?(.354+.085*v)*hn((m-.137)/.276)*(1-.65*hn((m-2.49)/.387)):0);const b=l["watch"+v],M=[Math.PI/2,-Math.PI/2,-2.847][v],x=Math.atan2(n.x-b.position.x,o-b.position.z),S=n.has("telecast")?hn((c("telecast")-.45-v*.297)/.781):0;b.rotation.y=wc(M,x,S)}for(const v of[-1,1]){const p=l["fireGate"+v];p.position.x=p.userData.origin.x+v*1.023*(n.has("unseal")?hn((c("unseal")-.19)/1.384):0)}if(l.indicator.visible=!n.cleared,n.end)return e;if(n.has("gripped")&&t.motion&&(e.lampPitch+=Math.sin(31.13*h)*(.0032+u*.0041)),n.room===6&&a>=4&&c("waterline")<2.474&&!i){const v=c("waterline");e.ghost={x:16.781,z:-30.22,y:-1.41+.641*rs(v,.323,.996,1.81,2.31),light:.687,rush:.34,tilt:-.34,face:0},e.drain=1.41}if(this.watcher&&!i){const v=this.watcher,p=h-v.at,m=v.catch?hn((h-v.catch-.326)/.446):0;e.ghost={x:v.x,z:v.z,y:-1.98*m,light:.221+.642*hn(p/.62),rush:.322+.62*m,distance:v.distance,walking:v.turned&&n.look(v.x,v.z)<.21,tilt:.56,headTurn:.163*Math.cos(h*1.52)}}if(r&&n.room<0&&!i){const v=h-r.at,p=r.contact?hn((h-r.contact)/.286):0,m=r.z+r.dir*.217*p,b=wd((5-Math.abs(n.z-m))*.238),M=r.axis+Math.sin(r.distance*4.216)*.051+(n.x-r.axis)*b*.816+(r.overhead?.717*(1-.94*b):0),x=Math.atan2(n.x-M,n.z-m),S=n.look(M,m);if(e.ghost={x:M,z:m,face:x,distance:r.distance,crawl:!0,invert:r.overhead,walking:!0,only:v<.544?"water":void 0,grab:p,rush:.112+.75*p,light:.756+.245*u+.23*p,dip:.674*(1-hn((v-.54)*3))},S>.67&&t.motion){const w=hn((S-.67)/.285)*hn((v-.48)/.67),_=Math.atan2(r.overhead?1.276-.118*p:-1.105+.137*p,Math.max(.988,Math.abs(m-n.z)-.239));e.pitch=Js(e.pitch,_,w*.835),e.lampPitch=Js(e.lampPitch,_,w*.869)}}if(e.visitor&&(e.lamp*=1-.831*e.visitor,e.dim*=1-(t.flicker?.672:.37)*e.visitor),!i)return e;const g=h-i.at;if(e.pane=0,e.ghost=null,i.kind==="mirror"){const[v,p,m,b]=i.source,M=i.id||v<9.334?8.933:9.735,x=rs(g,0,.794,2.932,i.len);e.x=Js(v,M,x),e.z=Js(p,-8.469,x),e.yaw=wc(m,0,x),e.pitch=Js(b,-.081,x),e.lampYaw=wc(e.lampYaw,.028,x),e.lampPitch=Js(e.lampPitch,-.083,x);const S=rs(g,.631,2.584,2.727,3.143),w=rs(g,2.206,2.587,2.733,3.131);e.wetFace=rs(g,.351,1.27,2.863,3.385),e.handprint=hn((g-2.68)/.672),e.lamp=(n.lamp?.96:.16)*(1-.563*S),g>.695&&g<3.232&&(e.ghost={x:M-.046+.039*Math.cos(g*5.671),z:-10.39+.512*S+.194*w,y:.023+.174*S+.057*w,face:0,breach:Math.max(.001,S),rush:.125+.857*w,light:.74+.303*S}),e.dim*=1-.15*e.wetFace}else{const v=i.kind==="grip",p=rs(g,0,.481,i.len-.375,i.len);e.reach={sec:g,held:v,amount:p,full:a===10,id:i.id},t.motion&&(e.pitch-=.08*p,e.roll+=.019*Math.sin(9*g)*p),e.dim*=1-.337*p}return e}}const fa=7,da=8,Ao=9,Ro=12,Xi=[];function dr(s,e,t,n,i=-1){Xi.push({a:s,b:e,x:t,z:n,gate:i})}ei.forEach((s,e)=>dr(e<3?fa:da,e,e<3?2.29:14.2,s,e<3?e:-1));or.forEach((s,e)=>{dr(fa,Ao+e,2.29,s),dr(Ao+e,da,10.62,s)});dr(3,4,...ko[0]);dr(5,6,...ko[1]);dr(6,Ro,...wi,3);const Wu=Array.from({length:13},(s,e)=>Xi.flatMap((t,n)=>t.a===e||t.b===e?[n]:[])),Z3=Xi.map((s,e)=>Xi.flatMap((t,n)=>e!==n&&(s.a===t.a||s.b===t.a||s.a===t.b||s.b===t.b)?[[n,Math.hypot(s.x-t.x,s.z-t.z)]]:[]));function wl(s,e){if(e<wi[1]&&s>18)return Ro;if(s<=2.29)return fa;if(s>=10.62&&s<=14.2)return da;const t=yd(s,e);return t>=0?t:s>14.2?da:Ao+(e>-6?0:e>-21?1:2)}const Hi=Xi.length;class El{constructor(){this.length=new Float32Array(Hi),this.done=new Uint8Array(Hi),this.first=new Uint8Array(Hi),this.count=new Uint8Array(Hi),this.leak=new Float32Array(Hi),this.open=new Float32Array(Hi)}update(e){const t=this.from=wl(e.x,e.z);this.x=e.x,this.z=e.z,this.length.fill(1/0),this.done.fill(0);for(let n=0;n<Hi;n++){const i=Xi[n].gate;this.leak[n]=this.open[n]=i<0?1:i===3?e.has?.("unseal")?1:.19:.28+.72*Math.sqrt(Math.min(1,Math.max(0,e.gate?.(i)??+!!e.rooms?.[i])))}for(const n of Wu[t]){const i=Xi[n];this.length[n]=Math.hypot(e.x-i.x,e.z-i.z),this.first[n]=n,this.count[n]=1}for(let n=0;n<Hi;n++){let i=-1,r=1/0;for(let a=0;a<Hi;a++)!this.done[a]&&this.length[a]<r&&(r=this.length[a],i=a);if(i<0)break;this.done[i]=1;for(const[a,o]of Z3[i])r+o<this.length[a]-1e-4&&(this.length[a]=r+o,this.first[a]=this.first[i],this.count[a]=this.count[i]+1,this.leak[a]=this.open[a]*this.leak[i])}}path(e,t,n=!1){const i=wl(e,t),r=e-this.x,a=t-this.z,o=Math.hypot(r,a);if(this.from===i||o<.18)return{dx:r,dz:a,d:o,leak:1,bends:0};let l=1/0,c=0;for(const b of Wu[i]){const M=Xi[b],x=this.length[b]+Math.hypot(e-M.x,t-M.z);x<l&&(l=x,c=b)}const h=Xi[this.first[c]],u=this.count[c],d=h.x-this.x,f=h.z-this.z,g=Math.min(1,Math.hypot(d,f)/1.43),v=o<2.35&&u===1&&l-o<.83,m=(n&&u===1?Math.max(.869,this.leak[c]):this.leak[c])*(v?1:Math.pow(.915,u));return{dx:d*g+r*(1-g),dz:f*g+a*(1-g),d:v?o:l,leak:m,bends:u}}}const $3=[[-.21,-1.65,1.6,2.34],[.232,-14.071,.69,.78],[4.712,-6.214,.674,.674],[8.878,-24.779,.69,.69]];function Ed(s,e){const t=wl(s,e);let n=0;for(const[a,o,l,c]of $3)n=Math.max(n,Math.min(1,(1.08-Math.hypot((s-a)/l,(e-o)/c))*2.42));t===6&&(n=Math.max(n,Math.min(.89,Math.max(0,(1.7-Math.hypot(s-16.84,e+29.82))*.78))));const i=t===Ro?"stair":t===6||t===0?"tile":t===4||t===5?"hollow":t===fa||t===2?"stone":"lino",r=t===Ro?1.35:t===6?1.18:t===fa||t===da?1:t>=Ao?.85:t===1||t===4||t===5?.37:.671;return{kind:i,water:n,tail:r}}const Q3=[[6.97,-9.706],[6.529,-17.419],[10.317,-23.136]],ev=[[[8.99,-9.64,"drop"],[4.712,-6.214,"drop"]],[[7.18,-17.34,"cloth"],[9.72,-14.3,"pipe"]],[[8.878,-24.779,"drop"],[8.86,-29.58,"switch"]],[[18.09,-.48,"cradle"],[21.78,-3.41,"pipe"]],[[18.71,-15.79,"leaf"],[20.61,-9.89,"drag"]],[[18.58,-23.34,"switch"],[20.81,-20.18,"chair"]],[[16.82,-30.21,"drain"],[21.17,-28.96,"drop"]]],tv=[[-.403,-1.622,"drop"],[.232,-14.071,"drop"],[-1.94,-21.44,"pipe"],[1.97,-30.26,"pipe"]],nv=[[12.61,-.8,"pipe"],[18.71,-15.79,"leaf"],[14.17,-20.41,"pipe"],[16.87,-30.23,"drain"]],iv=new Set(["ring","tray","slam","silver","snare","knock","glassTap","shock","scream","snow","line","door","shut","switch","light","chair","bow","fuse","drawer","done","whisper","thunder"]);class sv{constructor(e){this.g=e,this.lastMove=-10,this.lastHeel=-10,this.pace=.413,this.damp=[0,0],this.dry=-1,this.distance=0,this.blocks=0,this.lastQuiet=0,this.stops=0,this.steps=0,this.shadow=null,this.trail=null,this.returning=null,this.counted=!1,this.turn=e.yaw,this.steady=0,this.field=new El,this.signalAt=-10,this.signalDistance=-10,this.signalKey=""}note(e){if(!iv.has(e))return;const t=["ring","thunder","snow","line","bow","silver"].includes(e)?3.14:["shut","door"].includes(e)?1.39:e==="switch"?.39:1.76;this.blocks=Math.max(this.g.t+t,this.blocks)}free(){const e=this.g;return e.ticket&&!e.end&&!e.busy&&!e.pursuit&&!e.director.crawler&&!e.director.outage&&!e.director.watcher&&e.t>this.blocks&&e.t>e.muteUntil&&e.t-e.hitAt>2.69&&e.since("ticket")>5.48&&e.since("acquired")>1.84&&e.since("permit")>2.45&&!e.has("unseal")}reserve(e){const t=this.g;this.blocks=t.t+e,t.director.nextSound=Math.max(t.director.nextSound,this.blocks+3.5),t.ripple=Math.max(t.ripple,this.blocks+2),t.ping=Math.max(t.ping,this.blocks)}move(e,t){const n=this.g,i=n.t;t>e*.141&&(this.lastMove=i,this.distance+=t,this.shadow=null);const r=n.running?.837:.689;if(n.travel-n.lastStep>r){n.lastStep=n.travel,n.heel=1-n.heel;const o=n.heel?1:-1,l=n.x+o*.112*Math.cos(n.yaw),c=n.z-o*.112*Math.sin(n.yaw),h=Ed(l,c),u=Math.max(h.water,this.damp[n.heel]*.48);this.damp[n.heel]=Math.max(this.damp[n.heel]*.25,h.water),this.steps++,i-this.lastHeel<.9&&(this.pace=Math.max(.236,i-this.lastHeel)),this.lastHeel=i,n.noise(h.water>.18?"wet":n.running?"run":"step",o*.146,n.running?.99:.902,null,{run:n.running,floor:h,water:u,rubber:this.damp[n.heel]>.12&&u<.112}),h.water>.28?this.dry=0:this.dry>=0&&this.dry++,this.dry===3&&n.found>=3&&this.free()&&!n.has("delayedWater")&&(this.trail={at:i+.291,yaw:n.yaw,point:this.behind(2.38,-.68)})}if(i-this.lastMove>.146&&this.distance>.144){i-this.lastHeel>.218&&n.noise("plant",n.heel?-.128:.128,Math.min(1,this.distance*.73+.24),null,{water:this.damp[1-n.heel]}),this.stops++;const o=n.found>=6?3:n.found>=2?2:1;if(this.distance>2.51&&n.lamp&&this.free()&&this.extraCount<o&&i-this.lastQuiet>9.7&&n.since("extra")>19){const l=this.stops%2?1:-1;this.shadow={at:i+.17+this.pace*.59,point:this.behind(Math.max(.81,2.42-.155*n.found),l*.82),yaw:n.yaw}}this.distance=0}}get extraCount(){return this.count||0}behind(e,t){const n=this.g,i=Math.sin(n.yaw),r=Math.cos(n.yaw);return[n.x+i*e+r*t,n.z+r*e-i*t]}closed(e){const t=this.g;t.found>=6&&!t.has("latchBack")?this.returning={i:e,until:t.t+5.881,away:0}:t.wait(.55,()=>t.noise("knock",0,.59,[2.16,ei[e]-.09]))}listen(){const e=this.g,t=this.field;if(e.lamp||e.since("light")<.809||e.t-this.lastMove<.979||e.t-this.signalAt<4.1)return!1;let n,i;if(e.cleared)n="stairs",i=wi;else if(e.off.every(Boolean))n="desk",i=[1.924,2.695];else{t.update(e);let r=1/0;Q3.forEach((a,o)=>{if(e.off[o])return;const l=t.path(...a).d;l<r&&(r=l,n="call"+o,i=a)})}return n===this.signalKey&&e.travel-this.signalDistance<2.94&&this.signalAt>=e.events.light?!1:(this.signalAt=e.t,this.signalKey=n,this.signalDistance=e.travel,this.shadow=null,e.noise("guide",0,1,i,{target:n}),e.ping=Math.max(e.ping,e.t+5.73),this.reserve(3.67),!0)}update(e){const t=this.g,n=t.t,i=n-this.lastMove;if(this.steady=Math.cos(t.yaw-this.turn)>Math.cos(e*.79)?this.steady+e:0,this.turn=t.yaw,this.returning){const u=this.returning,d=ei[u.i];n>u.until||t.rooms[u.i]||t.room!==u.i?this.returning=null:(u.away=t.look(2.17,d)<-.15?u.away+e:0,u.away>=.701&&this.free()&&(this.returning=null,t.stamp("latchBack"),t.noise("latchBack",0,.73,[2.17,d],{door:u.i}),t.encounters.add("向こう側の取っ手"),this.reserve(1.77)))}if(this.trail&&n>=this.trail.at){const u=this.trail;this.trail=null,i<.044&&Math.cos(t.yaw-u.yaw)>.889&&this.free()&&(t.noise("wetBehind",0,.771,u.point),t.stamp("delayedWater"),t.encounters.add("乾いた床の水音"),this.reserve(1.66))}if(this.shadow&&n>=this.shadow.at){const u=this.shadow;this.shadow=null,i>.39&&Math.cos(t.yaw-u.yaw)>.847&&this.free()&&(this.count=this.extraCount+1,t.stamp("extra"),t.noise("extraFoot",0,.561+.023*t.found,u.point),t.encounters.add("止まらない一歩"),this.reserve(2.28),this.lastQuiet=n)}if(!this.free()||this.shadow||this.trail||this.returning||this.listen())return;if(t.found>=7&&i>1.186&&this.steady>.42&&!t.has("beside")&&t.since("rainShadow")>18){t.stamp("rainShadow"),t.noise("rainShadow");const u=t.yaw;t.wait(.937,()=>{t.t-this.lastMove<1.87||Math.cos(u-t.yaw)<.792||!this.free()||(t.stamp("beside"),t.noise("beside",-.751,.613),t.t>t.cueAt&&t.msg("「いま、となりに」",2.358),t.encounters.add("雨を遮るもの"),this.reserve(3.416))});return}if(t.since("rainShadow")<1.34)return;if(t.found>=5&&t.room===3&&!this.counted&&t.since("exchange")>3.671&&t.has("exchange")){this.counted=!0,t.noise("two",0,.694,[18.09,-.481]),t.encounters.add("二人分の内線"),t.t>t.cueAt&&t.msg("交換台「おふたりさま、ですね」",2.52),this.reserve(3.38);return}if(n<t.ripple||n-this.lastQuiet<3.8||t.since("extra")<3)return;const a=[...ev[t.room]||(t.x>8?nv:tv)].sort(([u,d],[f,g])=>Math.hypot(t.x-u,t.z-d)-Math.hypot(t.x-f,t.z-g)),o=this.steps+Math.floor(n*.714),[l,c,h]=a[o%3===0&&a.length>1?1:0];t.ripple=n+6.45+2.26*Math.sin(n*2.516)+.84*Math.cos(this.steps*.71),Math.hypot(t.x-l,t.z-c)<13&&t.noise(h,0,(h==="drop"?.415:.244)+.068*Math.sin(n*.776),[l,c])}}const as=Math.PI,Tl=[["処置室　／　引継ぎ","十一月二日",`点滴台を戻すと、カーテンの向こうで返事がした。
四〇二の人。今朝、もう搬送されたはず。

呼出器が切れない時は、三つのランプが光った順に同じボタンを押すこと。`,"紙の裏に、青い字で「帰りたい」。"],["四〇二号室　／　入院記録","入院日　十一月四日",`右手に赤い識別帯。面会者欄は、今日も空白。

廊下から足音がすると、必ず片手を上げていた。あの人はあれで、私たちを呼んでいたのかもしれない。`,"呼出器の暗証は入院月日。月と日を二桁ずつ。"],["放射線科　／　再撮影","十一月五日",`同じフィルムに、どうしても二人写る。
破れた胸部写真をつないでも、もう一人の顔だけ消せない。

面会票を返す時に、私が一人だと言ったからだ。`,"この三枚を受付に出せば、あの人も退院できる。"]],Wi=s=>Math.max(0,Math.min(1,s)),vt=s=>(s=Wi(s),s*s*(3-2*s)),Ec=s=>Math.min(1.7,Math.max(0,(-s-33.935)*(.17/.27))),Tc=(s,e,t)=>Math.hypot(s.x-e,s.z-t),rv=["カーテンを開く","ベッド下のコードを引く","フィルムをつなぐ"];class qu{constructor(e,t,n){this.world=e,this.audio=t,this.ui=n,this.x=.444,this.z=4.019,this.yaw=-1.041,this.pitch=-.219,this.t=0,this.walk=0,this.stride=0,this.vx=this.vz=0,this.travel=0,this.lastStep=0,this.lamp=!0,this.fatigue=0,this.running=!1,this.lung=0,this.nextIn=1.67,this.heel=0,this.slam=null,this.handYaw=this.yaw,this.handPitch=this.pitch,this.ticket=!1,this.rooms=[!1,!1,!1],this.off=[!1,!1,!1],this.papers=[!1,!1,!1],this.used=[!1,!1,!1],this.events={},this.jobs=[],this.order=[],this.hits=[],this.hitAt=-100,this.muteUntil=0,this.count=0,this.end="",this.dark=0,this.room=-1,this.combo=0,this.touched=0,this.finds=Array(7).fill(!1),this.sequence=[],this.encounters=new Set,this.director=new Y3(this),this.listener=new sv(this),this.cleared=!1,this.paired=!1,this.maps=0,this.ping=2,this.surprise=0,this.intro=!0,this.ripple=0,this.cueAt=0}get found(){return this.papers.filter(Boolean).length+this.finds.filter(Boolean).length}collected(e){return e<3?this.papers[e]:this.finds[e-3]}get busy(){return!!this.director.shot}has(e){return e in this.events}since(e){return e in this.events?this.t-this.events[e]:1e4}stamp(e){this.events[e]=this.t}once(e,t,n){t&&!this.has(e)&&(this.stamp(e),n())}wait(e,t){this.jobs.push([this.t+e,t])}msg(e,t=2.8){this.ui.message(e,t),this.cueAt=this.t+t}noise(e,t=0,n=1,i=null,r){if(e==="ring"){if(this.since("bell")<2.955||this.since("lift")<3.24)return;i=[1.924,2.695],this.stamp("bell")}(e==="lift"||e==="cradle")&&(i=[1.924,2.695]),e.startsWith("call")&&(i=[2.18,Sn[+e.slice(-1)]+1.55]),this.listener.note(e),this.audio.play(e,t,n,i,r)}armPhone(){this.nextBell=this.t+.866}answerPhone(e){const t=this.since("bell"),n=t<2.962;!n&&e&&this.noise("ring");const i=e?0:n?Math.max(.81,1.38-t):.987;if(!e){const a=n?Math.max(.578,1.157-t):.583;this.wait(Math.max(.01,a-.139),()=>this.stamp("shutter")),this.wait(a,()=>this.hit("受付の小窓","slam",.18,.846)),n||this.wait(i,()=>this.noise("ring"))}const r=n?Math.max(e?.28:i+.29,1.19-t):i+1.163;this.wait(r,()=>{this.stamp("lift"),this.noise("lift")}),this.wait(r+.178,()=>{this.audio.voice(e?"last":"welcome"),this.msg(e?"「お連れの方は、もうお帰りですか」":"「おひとりさま、ですね」",e?3.27:2.52)}),this.wait(r+(e?3.145:2.485),()=>{this.stamp("cradle"),this.noise("cradle")})}breathe(e,t){const n=t/e>2.09;this.fatigue=Wi(this.fatigue+(n?e*.34:-e*(.066+.047*this.fatigue)));const i=this.fatigue;if(n&&!this.running&&(this.nextIn=Math.min(this.nextIn,Math.max((this.lastIn??-4)+1.34,this.t+.39))),n&&this.lastIn!==void 0&&(this.nextIn=Math.min(this.nextIn,this.lastIn+1.504+.67*(1-i))),!n&&this.running&&i>.161&&(this.nextIn=Math.min(this.nextIn,Math.max((this.lastIn??-4)+1.35,this.t+.143))),this.running=n,this.t>=this.nextIn){const a=this.since("blackout")<4||this.t-this.hitAt<3,o=Math.min(1,i+(a?.297:0)),l=.045+.586*Math.sqrt(o);this.lastIn=this.t,this.nextIn=this.t+1.463+Math.pow(1-o,2)*2.785+.097*Math.sin(this.t*1.27),this.noise("breath",-.068,l*.83),this.wait(.621+.36*(1-o),()=>{this.end||this.noise("exhale",.061,l)}),o>.66&&this.wait(.32,()=>this.noise("beat",0,.122*o))}const r=this.t-(this.lastIn??-10);this.lung=(.006+.026*i)*(vt(r/.55)-vt((r-.66)/(.93+.63*(1-i))))}slide(e,t){const n="door"+e;this.rooms[e]=t,this.stamp(n),this.noise(t?"door":"shut",0,1,[2.17,Sn[e]+1.55],{door:e}),t||(this.slam=[e,this.t+.932])}gate(e){let t="door"+e;if(!this.has(t))return 0;const n=this.rooms[e],i=this.since(t),r=n?1.245:.932,a=Wi((i-.123)/(r-.123)),o=a*a*(2.4-1.4*a),l=i<r?0:Math.exp(-17*(i-r))*Math.sin(41*(i-r))*.019;return n?o-l:1-o+l}look(e,t){return(-Math.sin(this.yaw)*(e-this.x)-Math.cos(this.yaw)*(t-this.z))/Math.max(.01,Tc(this,e,t))}hit(e,t="shock",n=0,i=1,r=null,a){this.noise(t,n,i,r,a),this.hitAt=this.t,this.surprise=i,this.hits.push(e),this.muteUntil=Math.max(this.muteUntil,this.t+.74)}move(e,t,n){let i=Math.hypot(e,t),r=.208;i>1&&(e/=i,t/=i);let a=Math.sin(this.yaw),o=Math.cos(this.yaw),l=this.speed||1.78;this.vx+=((e*o-t*a)*l-this.vx)*(1-Math.exp(-n*12)),this.vz+=((-t*o-e*a)*l-this.vz)*(1-Math.exp(-n*12));let c=this.x,h=this.z,u=Math.ceil(n*l/.054);for(let f=0;f<u;f++){this.x+=n*this.vx/u,this.z+=n*this.vz/u;for(let g of this.world.blockers){if(g.name==="fireGate"&&this.has("unseal")&&this.since("unseal")>1.33||g.name==="drape"&&this.used[0]&&this.since("drape")>.789)continue;let v=0,p=0;g.name==="runner"&&this.has("dash")?(v=.39*Math.sin(as*vt(this.since("dash"))),p=-2.117*vt(this.since("dash")*.93)):g.name.startsWith("door")&&(p=-1.705*this.gate(+g.name.slice(-1)));const m=this.x-Math.min(g.x1+v,Math.max(g.x0+v,this.x)),b=this.z-Math.min(g.z1+p,Math.max(g.z0+p,this.z)),M=m*m+b*b;if(M<r*r&&M>1e-9){let x=r/Math.sqrt(M)-1;this.x+=m*x,this.z+=b*x}}}let d=Tc(this,c,h);this.breathe(n,d),this.travel+=d,this.walk+=d*4.49,this.stride+=(Math.min(1,d/(n+1e-6)*.68)-this.stride)*(1-Math.exp(-n*9)),this.listener.move(n,d),this.room=yd(this.x,this.z);for(let f=0;f<3;f++)!this.rooms[f]||this.since("door"+f)<1.34||(this.room===f&&this.x>4.708||this.room!==f&&this.x>2.46||this.room<0&&this.x<.79&&Math.abs(this.z-Sn[f]-1.55)>2.89)&&this.slide(f,!1);if(this.slam&&this.t>=this.slam[1]){const[f]=this.slam;this.slam=null,this.room===f&&this.once("slam"+f,!0,()=>{this.cueAt<this.t&&this.msg("背後で、扉が閉まった。",1.56),this.listener.closed(f)})}}label(e){const t=+e.slice(-1);if(e==="desk")return this.ticket?this.cleared?"退館の手続きを見直す":this.count===3?"面会票を返す":"面会票を確かめる":"面会票を取る";if(e==="stairs")return this.room!==6||this.has("unseal")?"":this.cleared?"通用口を開錠する":"通用口を調べる";if(e.startsWith("find")){const i=Pi.get(e),r=On[i];return!this.ticket||!r||this.room!==r.room||this.collected(i)?"":r.photo!=null?"古い写真を拾う":"記録を持ち帰る"}if(e==="map"||e==="roster")return e==="map"?"院内図を見る":"呼出盤を見る";if(e==="endwall")return"扉に耳を当てる";if(e.startsWith("door"))return this.x>10.62||this.room>=0&&this.room!==t||this.since(e)<1.31?"":this.rooms[t]?Math.abs(this.x-2.22)<.61?"":"引き戸を閉める":this.x>2.22?"廊下への扉を開ける":Bu[t]+"を開ける";if(this.room===-1||this.room>=3||!this.ticket||/^(call|note)/.test(e)&&this.room!==t)return"";if(e.startsWith("note"))return this.papers[t]?"記録を読み返す":"記録を読む";if(e.startsWith("call"))return this.used[t]&&!this.off[t]?"呼出を止める":"";const n=["drape","cord","film"].indexOf(e);return this.room!==n||this.used[n]?"":rv[n]}target(){let e=null,t=-100;if(this.end||this.busy||this.t<this.muteUntil)return null;for(let n of this.world.spots){const{x:i,y:r,z:a,id:o,d:l}=n;if(Tc(this,i,a)>l||Math.abs(this.z-a)>3.05||["desk","map","roster","endwall"].includes(o)&&this.x>2.35)continue;const c=this.label(o);if(!c)continue;const h=i-this.x,u=a-this.z,d=r-1.56,f=Math.hypot(h,d,u),g=(-(Math.sin(this.yaw)*h+Math.cos(this.yaw)*u)*Math.cos(this.pitch)+Math.sin(this.pitch)*d)/f;let v=g-.062*f;(g>.766||g>.47&&f<1.42||o==="cord"&&g>.524)&&v>t&&(t=v,e={...n,label:c})}return e}objective(){if(!this.ticket)return"夜間受付で面会票を取る";if(this.end)return"";if(this.cleared)return this.has("unseal")?"水治療室の非常口を抜ける":this.room===6?"緑の非常口を開ける":this.room===5?"テレビの左の戸口から水治療室へ":this.room>=3?"職員回廊へ出て水治療室へ":this.x>10.62?"回廊の奥、緑の矢印をたどり水治療室へ":this.x>2.29?this.room<0?"職員回廊を通り、水治療室へ":"東病棟の廊下に戻り、渡り廊下へ":"渡り廊下を通り、水治療室の非常口へ";if(this.count===3)return this.x>10.62?"渡り廊下を通り夜間受付へ戻る":"夜間受付に面会票を返す";if(this.room>=3)return"遺留品を探すか、渡り廊下から東病棟へ";if(this.x>2.29&&this.room<0)return"渡り廊下から東病棟の赤い呼出灯へ";if(this.room!==-1){const e=this.room;return this.off[e]?"廊下に戻り、赤い呼出灯を探す":this.used[e]?e===1&&!this.papers[1]?"ベッドの札にある入院日で呼出を止める":["ベッドの向こうの呼出を止める","中央のベッドの呼出を止める","フィルム右の呼出を止める"][e]:["奥のカーテンを開く","中央のベッドの足元を調べる","壁のフィルムを調べる"][e]}return"赤い呼出灯の部屋を調べる"}action(){let e=this.target();if(!e)return;let{id:t}=e,n=+t.slice(-1);if(this.touched++,this.muteUntil=this.t+.285,!t.startsWith("door")&&t!=="stairs"&&t!=="drape"&&!Pi.has(t)&&this.noise("click",0,.47),t==="stairs")this.cleared?(this.noise("done"),this.stamp("unseal"),this.noise("door",0,.94,wi),this.msg("解錠。扉の向こうへ。",2.19),this.wait(1.07,()=>this.noise("other",-.714,.69))):(this.noise("knock"),this.msg(this.count===3?"面会票を夜間受付に返さなければ。":"閉まっている。三つの呼出を止め、面会票を返す。",3.74));else if(Pi.has(t))this.director.inspect(Pi.get(t));else if(t==="desk")this.ticket?this.count<3?this.ui.open("map"):this.cleared?(this.end="await",this.ui.open("choice")):this.finish():(this.ticket=!0,this.stamp("ticket"),this.noise("leaf",.119,.873),this.msg("面会票　　四〇二号室　　一名",2.88),this.answerPhone(!1),this.ping=this.t+5.136,this.wait(5,()=>this.msg("誰もいない病棟で、ナースコールが三つ鳴った。",3.44)));else if(t==="roster"||t==="map")this.ui.open("map");else if(t.startsWith("door")){if(!this.ticket){this.msg("夜間受付で面会票をもらってください。"),this.noise("knock",.14);return}this.slide(n,!this.rooms[n]),this.rooms[n]&&!this.off[n]&&this.wait(1.64,()=>this.noise("call"+n,.14,.48))}else t==="drape"?(this.used[0]=!0,this.stamp(t),this.noise("curtain",0,.867,[6.866,-7.63]),this.wait(.241,()=>this.noise("gown",-.463,.422)),this.wait(.73,()=>{this.hit("落下するトレー","tray",-.67,1),this.noise("whisper",.79)}),this.wait(1.48,()=>this.msg("今、布の下から足が見えた。"))):t==="cord"?(this.stamp("cord"),this.used[1]=!0,this.noise("cloth",.23),this.director.take("grip"),this.wait(.692,()=>{this.noise("slam",0,.697),this.noise("bow",-.16,.44)})):t==="film"?this.ui.open("film"):t==="call0"?this.ui.open("pulse"):t==="call1"?this.ui.open("code"):t==="call2"?this.stop(2):t==="endwall"&&(this.noise("knock",0,1,[0,-32.12]),this.msg("「非常階段は、右手の渡り廊下の先です」"),this.once("behind",!0,()=>this.wait(1,()=>this.noise("whisper",.91))))}solveFilm(){this.used[2]=!0,this.stamp("film"),this.noise("light"),this.wait(.541,()=>{this.hit("四枚目の写真","shock",0,.76),this.msg("撮ったのは、胸のはずだ。")})}stop(e){this.off[e]||(this.encounters.add(["すりガラス","枕元の顔","暗室の閃光"][e]),this.off[e]=!0,this.order.push(e),this.count++,this.stamp("off"+e),this.noise("done"),this.msg(Bu[e]+"　　呼出停止　"+this.count+" / 3",2.47),this.muteUntil=this.t+1.89,this.wait([.93,1.17,1.42][e],()=>{this.stamp("lunge"+e),this.hit(["すりガラス","枕元の顔","暗室の閃光"][e],e===1?"scream":"shock",e===0?.79:-.27,1),e===0&&this.noise("slam",.859)}),this.wait(2.423,()=>{this.count===3?(this.noise("ring",.64,1.26),this.msg("呼出元　　夜間受付",3.675)):this.count===1&&(this.noise("whisper",-.809,.74),this.msg("廊下で、またひとつ灯りが消えた。"))}))}finish(){this.end="await",this.stamp("last"),this.answerPhone(!0),this.muteUntil=this.t+5,this.wait(4.72,()=>this.ui.open("choice"))}authorise(e){this.end="",this.cleared=!0,this.paired=!!e,this.stamp("permit"),this.muteUntil=this.t+.43,this.noise("done"),this.noise("switch",-.43,.71),this.msg("非常階段の錠が外れた。水治療室まで、緑の矢印をたどろう。",4.32)}ending(e){this.end=e?"release":"stay",this.stamp("choice"),this.vx=this.vz=0,this.stride=0;for(let t=0;t<(e?6:4);t++)this.wait(.418+t*.568,()=>this.noise("step",t%2?.175:-.175,.574-t*.047));if(this.found>=8){this.encounters.add("もう一人の下りる音");for(let t=0;t<5;t++)this.wait(.624+t*.484,()=>this.noise("other",t%2?-.456:.662,.635-t*.07))}e?(this.noise("cloth"),this.wait(.71,()=>{this.audio.voice("leave"),this.msg("「ありがとう」",3.4),this.noise("piano")})):(this.noise("whisper",.94),this.wait(.85,()=>{this.audio.voice("answer",-.77),this.msg("「まだです」",1.1)}),this.wait(2.135,()=>{this.stamp("close"),this.hit("お連れの方","scream",0,1.09)})),this.wait(e?5.74:4.568,()=>{this.ui.open("end"),this.noise(e?"done":"beat")})}trigger(e){if(this.t>=this.nextBell&&!this.ticket&&this.z>-.4&&this.x<2.3&&(this.noise("ring"),this.nextBell=this.t+3),!this.ticket||this.end)return;const{x:t,z:n,count:i,room:r}=this;if(this.director.trigger(e),!this.busy){if(this.has("unseal")&&n<-33.24&&t>18.13){this.ending(this.paired);return}if(!(t>10.62||this.cleared||r===-1&&t>2.29)){if(this.once("dash",t<2&&n<1.123,()=>{this.hit("車椅子","chair",0,.84,[-1.13,-.437],{track:{dx:0,dz:-2.117,seconds:1.075,fire:!0}}),this.wait(.937,()=>this.noise("slam",-.72,.67,[-1.13,-2.554]))}),this.once("pool",t<2&&n<.18,()=>{this.noise("other",.36),this.wait(.72,()=>this.msg("足音が、一人ぶん多い。"))}),this.once("storm",n<-3.029&&r===-1,()=>this.wait(1.82,()=>this.noise("thunder",-.48,.76))),r===-1&&t<1.825&&!this.has("pane")){const a=Sn.findIndex(o=>Math.abs(o+1.55-n)<1.12&&this.look(2.18,o+1.55)>.887);a>=0&&!this.rooms[a]&&!this.off[a]&&!this.has("door"+a)&&(this.pane=a,this.stamp("pane"),this.noise("glassTap",0,1,[2.18,Sn[a]+1.55]),this.wait(.648,()=>{this.noise("gown",-.22,.298),this.noise("whisper",.154,.538)}))}if(this.once("tap",n<-7.98&&r===-1,()=>{this.noise("knock",-.776,1,[-1.99,-9.84]),this.wait(.727,()=>this.noise("whisper",-.99))}),this.once("cross",!this.director.crawler&&n<-10.116&&n>-13&&this.look(.34,-16.87)>.72,()=>{this.noise("bow",.21);for(let a=0;a<8;a++)this.wait(.029+a*.267,()=>this.noise("other",0,.281+a*.049,[-1.89+a*.473,-15.983]))}),this.once("blackout",!this.director.outage&&n<-17.952&&r===-1,()=>{this.noise("light"),this.wait(.91,()=>this.noise("ring",.59,.869))}),this.once("chairs",n<-19.2&&r===-1,()=>{this.hit("待合椅子","slam",.717,.91),this.wait(.281,()=>this.noise("tray",.69,.41))}),this.once("window",r===0&&t>4.712,()=>this.noise("whisper",-.74)),this.once("basin",r===0&&t>7.83&&t<10.21&&n<-6.92&&n>-9.08&&this.look(t<9.334?8.933:9.735,-9.738)>.798,()=>{const a=t<9.334?8.933:9.735;this.mirrorAt=t+(a-t)*(2+.765/(n+9.738)),this.behind=n+.771,this.noise("drop",-.1,.683),this.wait(.467,()=>this.noise("gown",.79,.7)),this.wait(1.112,()=>this.noise("whisper",-.692,.69))}),this.once("ward",r===1&&t>3.945,()=>{this.noise("beat"),this.wait(.81,()=>this.noise("beat"))}),this.once("xray",r===2&&t>5.213,()=>{this.noise("light"),this.noise("bow",-.76)}),i>0&&r===-1&&t<2.19){const a=this.order[i-1];this.once("exit"+a,this.since("off"+a)>2.4,()=>{this.noise(["cloth","other","light"][a],-.887,1),this.wait(.74,()=>this.noise("other",.767,.62)),i===3&&(this.stamp("chase"),this.msg("走る足音が、近づいてくる。"))})}if(i===3&&this.has("chase")&&r===-1&&n<1.64&&!this.has("caughtUp")&&this.since("lost")>2.143){this.pursuit||(this.pursuit={z:Math.max(-31.43,n-5.731),speed:1.31,distance:0,contact:0});const a=this.pursuit,o=n-a.z,l=3.62*vt((o-1.304)/4.85);a.speed+=(l-a.speed)*(1-Math.exp(-e*6.14));const c=Math.max(0,Math.min(o-1.135,a.speed*e));a.z+=c,a.distance+=c,a.distance>=a.contact&&(this.noise("other",0,.724,[-.08,a.z]),a.contact+=.473),o<1.39&&this.since("chase")>4.25&&!this.director.crawler?(this.stamp("caughtUp"),this.stamp("clutch"),this.encounters.add("重なる足音"),this.noise("whisper",-.694,.817),this.pursuit=null):o<.915&&(this.noise("whisper",-.83,.812),this.stamp("lost"),this.pursuit=null);const h=Math.floor((n+32.126+3.4)/.615);this.foot!==void 0&&h>this.foot&&this.noise("wet",h%2?.29:-.29,.37),this.foot=Math.max(this.foot||0,h),this.once("trail",this.since("chase")>3.63&&n<-3.78&&this.look(0,3)>.55,()=>this.msg("足跡が、私を追い越した。"))}if(this.once("return",i===3&&n>-.46,()=>{this.noise("ring",-.5),this.ping=this.t+3,this.wait(1.319,()=>{this.end||this.noise("light")}),this.msg("受付のガラスに、誰かがいる。")}),this.once("reflection",this.has("return")&&n>1.63&&this.look(2.2,3.38)>.81,()=>this.noise("whisper",.86)),this.once("turn",this.has("reflection")&&this.since("reflection")>.68&&this.look(2,2.76)<-.32,()=>this.noise("other",.46)),this.once("near",this.has("turn")&&this.look(2,2.76)>.37,()=>this.hit("窓の手前","shock",-.48,.79)),this.t>=this.ping&&this.t>this.muteUntil)if(this.ping=this.t+4.2+Math.random()*3.45,i===3)n<-.67?this.noise("beat"):(this.noise("ring",.46,1),this.ping=this.t+3);else{let o=Sn.map((l,c)=>c).filter(l=>!this.off[l]).sort((l,c)=>Math.abs(n-Sn[l])-Math.abs(n-Sn[c]))[0];this.noise("call"+o,Math.cos(this.yaw)*.68,r===o?.618:.318)}}}}step(e,t){this.t+=e;const n=this.jobs;this.jobs=[];for(let[i,r]of n)i<=this.t?r():this.jobs.push([i,r]);if(this.busy)this.director.tickShot();else if(!this.end)this.speed=t.sprint?3.317:1.645,this.move(t.right,t.forward,e),this.trigger(e);else if(this.end!=="await"){const i=-this.yaw;this.yaw+=Math.atan2(Math.sin(i),Math.cos(i))*Wi(e*3.87),this.pitch+=(-.342-this.pitch)*Wi(e*3.05),this.z=Math.max(-36.241,this.z-e*(this.paired?.798:.701)),this.x+=(20.4-this.x)*Wi(e*1.321)}else{const i=Math.atan2(this.x-1.974,this.z-3.4)-this.yaw;this.yaw+=Math.atan2(Math.sin(i),Math.cos(i))*Wi(e*3.6),this.pitch*=1-Wi(e*3.6)}this.t>this.cueAt&&this.ui.message("",0),this.handYaw+=Math.atan2(Math.sin(this.yaw-this.handYaw),Math.cos(this.yaw-this.handYaw))*(1-Math.exp(-e*13.5)),this.handPitch+=(this.pitch-this.handPitch)*(1-Math.exp(-e*12)),this.listener.update(e),this.audio.tick(this.dark,.37*this.count/3+.63*this.found/10,this.x,this)}frame(e){const{world:{moving:t},t:n,x:i,z:r,yaw:a,pitch:o,walk:l,stride:c}=this,h=V=>this.since(V),u=V=>this.has(V),d=n-this.hitAt,f=Math.max(0,1-d/1.23)**2*this.surprise;let g=0,v=0,p=f,m=e.flicker?Math.max(0,1-d/.155)*this.surprise:0,b=null,M=1,x=1,S=1,w=this.lamp?1:0,_=this.dark;const y=e.motion?1:0,A=1.56-Ec(r)+y*(this.lung+(.026+.018*this.fatigue)*c*Math.sin(2*l)),E=(V,q=0)=>({x:i-Math.sin(a)*V+q*Math.cos(a),z:r-Math.cos(a)*V-q*Math.sin(a)}),T=(V,q=2.17,te=.74,ue=0,se=.662)=>{const xe=vt((V-.022)/(te*.557)),qe=q+(se-q)*xe+.054*Math.sin(V*28)*Math.exp(-2.64*V),oe=Math.max(-.88,Math.min(.84,o)),ve=qe*Math.cos(oe);return{...E(ve,ue*(1.1-xe)),rush:xe,y:Math.sin(oe)*qe+.057*xe,light:1.13}};t.ticket.visible=!this.ticket,t.shutter.position.y=2.398-1.36*(u("shutter")?vt(h("shutter")*6.82):0)+1.36*(u("return")?vt(h("return")):0);const L=h("bell"),H=h("lift"),D=h("cradle"),X=Wi((1.058-L)*22)*(1-.28*Math.cos(31*L)),I=H<D?vt(H*5.6):1-vt(D*9.3),G=D<.48?Math.sin(D*63)*Math.exp(-D*14):0;t.phone.rotation.order="YXZ",t.phone.rotation.y=-as/2+Md,t.phone.rotation.z=X*(Math.sin(L*100.53)*.014+Math.cos(L*142)*.0048)+I*.092+G*.043,t.phone.position.y=t.phone.userData.origin.y+.0022*X*Math.abs(Math.sin(L*100.53))+I*.032+G*.008,t.runner.position.z=-.437-2.117*(u("dash")?vt(h("dash")*.93):0),t.runner.position.x=-1.13+.39*Math.sin(as*vt(h("dash"))),t.runner.rotation.y=.802+.866*(u("dash")?vt(h("dash")):0),t.drape.userData.pull=this.used[0]?h("drape"):-1;const O=this.used[0]?Math.max(0,h("drape")-.292):0;t.tray.position.y=.918-Math.min(.875,4.91*O*O)+Math.max(0,.095-(O-.49)**2*18)*(O>.425?1:0),t.tray.position.x=t.tray.userData.origin.x+vt(O*1.832)*.351,t.tray.position.z=t.tray.userData.origin.z+(this.used[0]?.59*vt((h("drape")-.204)*1.985):0),t.tray.rotation.x=this.used[0]?3.126*vt((h("drape")-.288)*2.12):0,t.cord.position.z=-17.462-(this.used[1]?.401*vt(h("cord")*3):0),t.sheet.userData.pull=this.used[1]?h("cord"):-1,t.haunted.visible=this.used[2]&&h("film")>.46&&!this.off[2];for(let V=0;V<3;V++)t["door"+V].position.z=Sn[V]+1.55-1.705*this.gate(V),t["light"+V].visible=t["dot"+V].visible=t["ledcall"+V].visible=!this.off[V],t["jumpSeat"+V].rotation.order="YXZ",t["jumpSeat"+V].rotation.y=-as/2,t["jumpSeat"+V].rotation.x=u("chairs")?-1.482*vt((h("chairs")-.07*V)*6):0,t["film"+V].visible=!this.off[2]||h("off2")<.43,V===1&&t.haunted.visible&&(t.film1.visible=!1);if(!this.count&&this.ticket&&i<2.11&&r<2.11&&r>-2.07&&(b={x:-.092,z:-3.23,only:"water",light:2.38,tilt:-.24}),this.room===0&&(!this.used[0]||h("drape")<.194)&&(b={x:6.92,z:-7.918,light:.28,tilt:.164}),this.room===1&&!this.used[1]&&h("ward")<1.82&&(b={x:8.775,z:-17.968,light:.36,tilt:.4}),h("cross")<2.18){const V=h("cross"),q=V*1.773;b={x:-1.94+q,z:-15.983,face:as*.5,walking:!0,distance:q,headTurn:-1.236*vt((V-.69)*2.99),light:.485,tilt:.174}}if(h("basin")<2.74&&this.room===0&&this.z>-9.27&&h("drape")>.24){const V=h("basin"),q=vt((V-.364)*1.443),te=vt((V-1.647)*1.871);b={only:"basin",x:this.mirrorAt+.954*(1-q)-1.215*te,z:this.behind+.96*(1-q),face:as,tilt:-.55+.37*te,headTurn:-.37*q,light:1.69*(1-te),rush:.314*q}}const C=h("pane"),N=this.pane,z=h("pane")<1.673?vt(C*5.7)*(1-vt((C-1.013)*1.75))*(1-vt(this.gate(N)*2.77)):0;if(z>1e-4&&this.room<0&&!this.end&&this.count<3){const V=vt((C-.458)*5.36)*(1-vt((C-1.02)*1.99)),q=1-vt((C-.861)*3.181);b={only:"wire",x:3.164-.689*V,z:Sn[N]+1.55+.32*(1-V)-.069*q,y:.071*V,face:-as/2,headTurn:.447*(1-V),light:.81+.72*V,tilt:.156-.457*V,rush:.21*V};let te=0;for(let se of[0,.151,.674,.833]){const xe=C-se;xe>=0&&(te+=Math.sin(xe*78)*Math.exp(-xe*21))}const ue=t["door"+N];ue.position.z+=te*.013,w*=1-.53*V}if((h("blackout")<1.873||h("xray")<1.218)&&(M=.018,x=.369,w*=.59),this.count===3&&this.has("chase")&&!u("return")&&!u("caughtUp")&&i<2.29&&!this.cleared){M=.139;let V=h("chase");if((V<1.95||this.order[2]===2)&&(M=.12+.32*(.5+.5*Math.sin(n*3.6))),this.room===-1&&this.pursuit){const q=this.pursuit,te=Math.atan2(i+.08,Math.max(.71,r-q.z));b={x:-.08,z:q.z,face:0,walking:!0,distance:q.distance,headTurn:te*.86,rush:.34+.126*Math.cos(8*V),light:.388,tilt:-.36}}h("lost")<.159&&(w=0,x=.119)}if(u("return")&&!u("turn")&&!this.cleared&&i<2.29&&r>.16){const V=u("reflection")?vt(h("reflection")*.589):0,q=Math.max(.39,2.21-i),te=i-.714+.527*V,ue=1.286,se=(4.42-i-te)/q,xe=1.852+.027*Math.sin(2.36*n)-.088*vt((i-.66)*1.23);b={x:te,y:1.56+(xe-1.56)*se-1.589*ue,z:r+(2.544-r)*se,only:"glass",light:3.637+.914*V,tilt:.27-.46*V,headTurn:.157-.18*V,size:ue}}h("near")<.63&&(b=T(h("near"),1.51,.51,-.76),b.tilt=-.73,w=0);for(let V=0;V<3;V++){let q=h("lunge"+V);q<.91?(M=.03,x=.934,w*=.13,g=V+1,v=q,V===0?(b=T(q,1.93,.89,.69,.78),b.tilt=-.36-.094*Math.sin(q*21),b.light=.74):V===1?(b=T(q,1.49,.668,-.16,.738),b.y+=.145+.91*(1-vt(q*2.78)),b.invert=!0,b.tilt=.23*Math.sin(q*8),b.light=1.38):(b=T(q,2.22,.88,-.42,.61),b.tilt=.37*Math.cos(q*14),b.light=.63)):q<1.064&&(x=.063,M=.07)}if(this.end){if(this.end==="stay")b=null,h("close")<.91&&(w=0,M=.031,_=0,b=T(h("close"),1.325,.53,0,.59),b.y-=Ec(r),b.light=.534,b.tilt=-.12,p=Math.max(p,.44)),u("close")&&(S=1-vt((h("close")-.724)*3.97));else if(this.end==="release"){let V=h("choice");_=vt(V*.51),M=_;const q=-35.364-.571*V;b=V<3.16?{x:19.836+.19*Math.sin(V*1.43),z:q,y:-Ec(q)-1.87*vt((V-2.386)/.76),face:as+.97*vt((V-.94)*.751),light:.384+.146*_,tilt:.14,walking:!0,distance:.571*V,headTurn:1.069*vt((V-.551)*1.31)}:null,S=1-vt((V-3.249)*.511)}}const W=this.foot===void 0?-66:this.foot*.615-32.126,ee=e.flicker?.043*Math.sin(n*27.13)+.043*Math.sin(n*31.62):0;h("light")<.267&&(w*=.762),e.flicker||(M=.42+.58*M,x=.59+.41*x,p*=.39,g===3&&(g=0));const K=a+y*(Math.max(-.21,Math.min(.21,Math.atan2(Math.sin(this.handYaw-a),Math.cos(this.handYaw-a))))+.027*c*Math.sin(l)+.006*Math.sin(n*1.74)),$=o+y*(Math.max(-.177,Math.min(.177,this.handPitch-o))+this.lung*.81+.023*c*Math.cos(l*2)),k=e.flicker?Math.max(0,1-h("storm")*1.269)**2:0;return this.director.animate({x:i,z:r,t:n,y:A,storm:k,pane:b?.only==="wire"?z:0,trail:W,lampYaw:K,lampPitch:$,yaw:a+y*(Math.sin(n*51)*f*.037+.006*Math.sin(l)*c),pitch:o+y*(f*.054*Math.cos(n*45)+.005*Math.sin(n*1.62)),roll:y*(Math.sin(l)*.013*c+f*.036*Math.sin(n*28)),effect:g,shockPhase:v,off:this.off,ghost:b,lamp:w,power:M*(1+ee),sunset:_,dim:x,fade:S,scare:p,flash:m,glow:e.flicker?.694+.306*Math.sin(n*4):.853},e)}}const Xu={down:"↓　３ 階　正 面 玄 関",link0:"職員回廊　南渡り廊下",link1:"職員回廊　中央渡り廊下",link2:"職員回廊　北渡り廊下",backHall:"東 病 棟　・　病 室",toStaff:"職 員 回 廊　→",toFront:"夜間受付　↑",toHydro:"水治療室　非常階段 →",toStairs:"非常階段　↑",stairs:"非 常 階 段　▴",escapeMark:"非常階段　４ 階",suite0:"ナースステーション",suite1:"カ ル テ 庫",suite2:"談 話 室",suite3:"水 治 療 室",nurse:"夜 間　交 換 台",records:"退 院 届　04-02",programme:"消灯時刻　午後九時",admit:"４０２　入院　１１／０４",room0:"処 置 室",room1:"四〇二号室",room2:"レントゲン室",night:"夜 間 受 付",exit:"夜 間 受 付　↑",ward:"東病棟    ４階   ↑",east:"病 室   401 – 403   ↑",last:"Ｘ線撮影室   →",ward1:"点 滴 処 置",ward2:"安 静 病 棟",ward3:"放射線管理区域",fire:"消 火 栓",call:"呼 出 停 止",noentry:"立 入 禁 止",slide:"◀  引く",case:"市立 夕凪病院",no0:"４０１",no1:"４０２",no2:"４０３"};async function av(s){const[e,...t]=await Promise.all(["films",...Array.from({length:5},(b,M)=>"evidence-"+M+"a")].map(async b=>{const M=new Image;return M.src="./"+b+".webp",await M.decode(),M})),n=document.createElement("canvas");if(s.size>100)throw Error("Atlas capacity exceeded");n.width=n.height=4096;const i=n.getContext("2d"),r=ni(712);i.scale(4096/3840,4096/3840);const a="#192825",o="#102424",l="#145549",c="#ece5d1",h="#9c2018",u="#d9f6e4";function d(b,M,x,S,w){i.fillStyle=w,i.fillRect(b,M,x,S)}function f(b,M,x,S,w=a,_=356,y="sans-serif"){i.fillStyle=w,i.font="bold "+S+'px "Yu Gothic", "Hiragino Sans", '+y,i.textAlign="center",i.textBaseline="middle",i.fillText(b,M,x,_)}function g(b,M,x,S,w){i.fillStyle=w,i.beginPath(),i.ellipse(b,M,x,S,0,0,7),i.fill()}function v(b){d(18,b,348,2,"#786c5c")}function p(b,M,x){d(0,0,384,384,M),i.strokeStyle=x,i.lineWidth=3,i.strokeRect(12,22,360,340),i.save(),i.scale(1,2.8),f(b,192,72,74,x,332),i.restore()}for(let[b,M]of s){if(i.save(),i.translate(M%10*384,Math.floor(M/10)*384),i.beginPath(),i.rect(0,0,384,384),i.clip(),d(0,0,384,384,c),b.startsWith("rx")){const x=+b.slice(2),S=["#7b2324","#1c4748","#2e4c75","#742120"][x];d(0,0,384,384,["#d1ba8e","#dad5bd","#d9d7cb","#e6d6b8"][x]),d(0,12,384,36,S),d(0,326,384,47,S),f(["外用","滅菌済","処置用","院内用"][x],192,30,22,c),f(["消毒液","ガーゼ","脱脂綿","包帯"][x],192,111,77,S,286),d(28,163,328,4,S),f(["遮光保存","医療用","清潔保管","伸縮性"][x],192,202,34,a);for(let w=0;w<4;w++)d(51,246+w*14,198-w%2*51,4,a);d(275,229,61,72,S),f("＋",305,268,43,c),f("市立夕凪病院　　No. 0"+(359+x*37),192,348,20,c)}else if(b.startsWith("print"))i.drawImage(t[+b.slice(-1)],0,0,384,384);else if(b.startsWith("station")){const x=+b.slice(-1);d(0,0,384,384,"#dfd7bf"),i.save(),i.scale(1,2.56),f(["処 置 室","４０２","Ｘ 線 室"][x],192,82,81,a,335),i.restore()}else if(b==="folder"){d(0,0,384,384,"#cfc1a5"),d(0,21,384,22,l);for(const[x,S]of[..."撮影記録"].entries())f(S,192,85+x*53,41,a);v(290),f("Ｘ",192,338,54,h)}else if(b==="drip"){d(0,0,384,384,"#dfdbbb"),d(12,16,360,56,"#446886"),f("輸 液 用",192,43,39,c),f("生理食塩液",192,123,52),v(173),f("500 mL",192,223,54,h);for(let x=0;x<5;x++)d(36,283+x*13,276-x%3*28,4,a)}else if(b.startsWith("dial"))d(0,0,384,384,"#eee4c8"),f(b.slice(-1),192,204,288,"#1c1611",307,"serif");else if(b==="extension")d(0,0,384,384,"#efe4cc"),d(17,96,350,6,h),d(17,294,350,6,h),f("夕 凪 病 院",192,59,42,"#372d20"),f("４０２",192,209,138,"#1b1512",321),f("夜 間 直 通",192,343,37,h);else if(Xu[b]){let x=["ward","exit","night","east","last","noentry","fire","case","stairs","escapeMark","toStairs","toHydro","backHall","toStaff","toFront","link0","link1","link2"].includes(b);const S=["noentry","fire","call","ward3"].includes(b)?h:l;p(Xu[b],x?S:c,x?c:S)}else if(b==="line")d(4,4,376,376,"#dad8cc"),f("内 線",192,92,67),v(152),f("402",192,241,122,h);else if(b==="visitor")d(0,0,384,384,"#decfae"),i.strokeStyle=l,i.lineWidth=4,i.strokeRect(15,26,354,337),d(16,27,352,77,l),f("面　会　証",192,69,45,c),f("東病棟　　号室",147,145,28,a),d(33,173,290,2,l),f("４０２",287,143,32,a),f("第 ０４ 番",115,230,36),d(36,278,301,3,a),f("市立夕凪病院",171,320,32,a),i.save(),i.translate(294,239),i.rotate(-.184),i.scale(1,1.44),i.strokeStyle=h,i.lineWidth=5,i.beginPath(),i.arc(0,0,55,0,7),i.stroke(),f("退 館",0,3,34,h,97),i.restore();else if(b==="inventory"){d(0,0,384,384,"#bfb499"),d(13,18,358,7,a),d(13,361,358,7,a),i.save(),i.scale(1,2.11),f("市立夕凪病院",192,43,38,a),f("管財課   49-113",192,101,31,a);for(let x=0;x<52;x++)d(60+x*5,125,1+3*r(),39,a);i.restore()}else if(b==="band")d(0,0,384,384,"#ede3c5"),i.save(),i.scale(1,2.875),f("東病棟　402",192,72,56,a),i.restore();else if(b==="meter"){d(0,0,384,384,"#d6caab"),i.save(),i.translate(192,343),i.scale(1,1.55);for(let x=0;x<=40;x++)i.save(),i.rotate(-.991+x*.04955),d(-1.65,-191,x%5===0?4:2,x%5===0?32:17,x>31?h:a),x%5===0&&f(x*4,0,-136,19,a,46),i.restore();f("kV",0,-76,28),i.rotate(-.875),d(-2,-180,4,188,h),i.restore(),g(192,343,23,31,a),d(0,359,384,25,o)}else if(b==="ledger")d(0,0,384,384,"#442625"),d(86,61,212,113,c),f("夜 間 受 付",192,95,29,a,186),f("患者台帳",192,138,26,h),f("市立夕凪病院",192,341,22,"#ae8e5c");else if(b==="clock"){d(0,0,384,384,a),g(192,192,183,183,c);for(let x=0;x<60;x++)i.save(),i.translate(192,192),i.rotate(x*Math.PI/30),d(-1.35,-181,x%5?2:4,x%5?7:13,a),i.restore();f("夕凪病院",192,116,13,a);for(let x=1;x<=12;x++)f(x,192+144*Math.sin(x*.524),192-144*Math.cos(x*.524),37);for(let[x,S]of[[2.9,101],[4.18,136],[-.369,149]])i.save(),i.translate(192,192),i.rotate(x),d(-4,-S,8,S+21,S>140?h:a),i.restore()}else if(b==="film"||b==="haunt")i.drawImage(e,b==="haunt"?e.width/2:0,0,e.width/2,e.height,0,0,384,384),f("YUNAGI   X-RAY      11   04   L",165,23,15,u);else if(b==="roster"){d(0,0,384,384,o);for(let x=0;x<3;x++)d(8,23+x*111,368,99,"#25443b"),f(["処 置 室","四〇二号室","Ｘ 線 室"][x],151,80+x*111,51,c,211)}else if(b==="map"){f("東 病 棟　四 階",192,36,32);for(let x=0;x<4;x++)d(17+x*89,67,83,84,a),f(["浴室","談話","書庫","看護"][x],59+x*89,109,23,c,80);d(17,154,350,27,l),d(17,263,350,27,l);for(let x of[0,2,3])d(17+x*85,170,13,120,l);for(let x=0;x<3;x++)d(35+x*86,186,74,72,h),f(["Ｘ線","402","処置"][x],72+x*86,222,26,c,64);f("夜間受付　▲　現在地",192,336,24)}else if(b==="schedule")f("面会時間",192,58,48,h),v(102),f("14:00 ～ 17:00",192,158,35),f("受付にて記帳のうえ",192,225,23),f("面会票をお持ちください",192,268,23),f("夕凪病院　看護部",192,338,24,l);else if(b==="ticket")f("面　会　票",192,67,52),v(120),f("一  名",192,201,84,h),v(273),f("夕凪病院    ０４０２",192,326,31);else if(b==="poster"||b==="aid"){const x=b==="poster"?l:"#435873";if(d(0,0,384,384,x),d(17,18,350,348,c),f(b==="poster"?"手を洗おう":"院内は禁煙です",192,74,45,x),b==="poster"){g(195,202,122,92,"#a0bbac"),g(195,202,71,49,x);for(let S=0;S<5;S++)g(108+S*40,167,15,53,x);for(let S=0;S<16;S++)g(78+220*r(),143+110*r(),8,6,u)}else g(192,201,109,89,h),g(192,201,89,70,c),d(113,203,141,14,a),i.save(),i.translate(192,201),i.rotate(.7),d(-114,-9,228,18,h),i.restore();f("市立 夕凪病院   予防衛生課",192,329,22,x)}else if(b==="notice"){d(0,0,384,384,"#e4d9bd"),d(24,25,336,5,l),f("閉院のお知らせ",192,62,37,a),v(94),f("患者様とご家族の皆様へ",147,121,19,l,235);for(const[x,S]of["市立夕凪病院は、十一月三十日をもちまして","すべての診療を終了いたします。","長きにわたり当院にお寄せいただきました","ご厚情に、心より御礼申し上げます。"].entries())f(S,192,153+22*x,15,a,319);d(31,242,322,47,"#bfad88"),f("東病棟の面会は十一月四日まで",192,266,19,h),f("市立夕凪病院　病院長",217,329,21),i.save(),i.translate(326,327),i.rotate(-.121),i.strokeStyle=h,i.lineWidth=3,i.strokeRect(-24,-24,48,48),f("夕 凪",0,-9,14,h),f("院 印",0,10,14,h),i.restore()}else if(b.startsWith("note")){const[x,S,w,_]=Tl[+b.slice(-1)];d(0,0,384,384,"#e1dcc1"),d(18,26,348,51,l),f(x,192,53,26,c,315),f(S,104,98,18);for(let A=0;A<8;A++)d(23,117+25*A,338,1,"#93a5a1");let y=0;for(let A of w.split(/(?<=。)/u))for(let E=0;E<A.length;E+=19)f(A.slice(E,E+19),191+r()*7,132+25*y++,16,"#243d54",316,"serif");i.save(),i.translate(192,336),i.rotate(-.041),f(_,0,0,17,h,337,"serif"),i.restore()}else if(b==="chart"){d(0,0,384,384,"#dbd9c4"),f("経過記録　／　体温表",192,35,25,a),v(58),f("市立夕凪病院　  東病棟 402号室",192,77,15,l);for(let x=0;x<=24;x++)d(54+x*12,102,1,194,x%4?"#a6adaa":l);for(let x=0;x<=20;x++)d(53,102+x*9.7,290,1,x%5?"#b8afa0":l),x%5===0&&f(String(40-x/5),34,102+x*9.7,13,a);for(let x=0;x<6;x++)f("11 / "+(1+x),79+x*48,94,10,l);for(let x of[h,"#304878"]){i.beginPath(),i.strokeStyle=x,i.lineWidth=2.5;for(let S=0;S<16;S++){let w=x===h?244+17*Math.sin(S*2.23)-11*S:186+21*Math.cos(S*3.45)+5*S;i.lineTo(60+S*12,w)}i.stroke()}f("記録者　　　　　　　　　 看護師長",192,333,17,a),v(352)}else{d(0,0,384,384,"#dfd6b6"),f("夜間面会者名簿",192,39,34,a),v(64),f("月 日　　お 名 前　　　  病 室　　 時 刻",192,82,14,l);for(let x of[22,89,213,273,362])d(x,69,1,265,l);for(let x=0;x<13;x++)d(22,94+x*20,340,1,"#7b857d");for(let x=0;x<7;x++){f("11 / "+(x<3?"02":"04"),55,105+x*20,13),f(x%3?"401":"402",241,105+x*20,13),f(18+Math.floor(x*.5)+" : "+(14+x*4),317,105+x*20,13),i.beginPath(),i.strokeStyle="#304356",i.lineWidth=1.4;for(let S=0;S<24;S++)i.lineTo(112+S*3.04+8*r(),106+x*20-6*r()+8*r());i.stroke()}i.save(),i.translate(285,273),i.rotate(-.198),i.strokeStyle=h,i.lineWidth=3,i.strokeRect(-65,-24,130,48),f("一 名 未 退 館",0,0,17,h),i.restore()}for(let x=0;x<951;x++)d(r()*384,r()*384,r()*4,r()*3,"#3117022d");i.restore()}const m=new Zl(n);return m.anisotropy=12,m}const ov=`varying vec3 P,N,localPoint,localNormal;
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
uniform vec4 outage,contact;
uniform float wetFace,handprint,drain,visitor,haunt,filmed,gateLight;
// The moving edge of darkness is in world metres, shared by tubes, specular
// highlights, and light pools sampled in the planar reflections.
float circuit(float z){
 float edge=outage.z-(z-outage.x)*outage.y;
 return 1.-outage.w*smoothstep(-.18,.47,edge);
}
float lineMark(vec2 a,vec2 b,vec2 p){
 vec2 d=b-a;
 return length(p-a-d*sat(dot(p-a,d)/dot(d,d)));
}
float nameInSteam(vec2 uv){
 float d=min(lineMark(vec2(.17,.73),vec2(.38,.75),uv),lineMark(vec2(.11,.55),vec2(.44,.56),uv));
 d=min(d,lineMark(vec2(.66,.85),vec2(.54,.70),uv));
 d=min(d,lineMark(vec2(.612,.776),vec2(.84,.789),uv));
 d=min(d,lineMark(vec2(.84,.789),vec2(.49,.552),uv));
 d=min(d,lineMark(vec2(.608,.683),vec2(.70,.648),uv));
 d=min(d,lineMark(vec2(.626,.59),vec2(.86,.59),uv));
 d=min(d,lineMark(vec2(.625,.606),vec2(.628,.445),uv));
 d=min(d,lineMark(vec2(.86,.59),vec2(.856,.442),uv));
 d=min(d,lineMark(vec2(.636,.462),vec2(.856,.47),uv));
 return 1.-smoothstep(.011,.024,d);
}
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
 if(passId==1&&P.y<.004&&k!=14)discard;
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
 }else if(k==11){
   bool hall=P.x<1.||abs(P.x-12.39)<1.;
   float on=hall?circuit(P.z):1.;
   if(hall)base*=.12+.88*on;
   emit=base*(hall?1.95:P.x>14.?(P.z< -24.6?.67:.36):.18)*power*on;
 }
 else if(k==39){
   vec2 uv=(P.xy-vec2(18.473,1.287))/vec2(1.04,.786);
   float band=fract(uv.y*.79+worldTime*.267);
   float grain=hash(floor(uv*vec2(382.,270.))+floor(worldTime*22.));
   float scan=.5+.5*sin(uv.y*813.);
   vec2 warped=uv+vec2(.017*grain+.074*exp(-abs(band-.47)*41.),0.);
   vec2 pp=warped-vec2(.093*sin(worldTime*.73),.047);
   float shadow=1.-smoothstep(.127,.16,length(pp*vec2(1.,.68)));
   shadow=max(shadow,(1.-smoothstep(.212,.257,length((pp+vec2(0.,.39))*vec2(1.,.68)))));
   float noise=(.17+.63*grain+.32*exp(-abs(band-.54)*13.))*(.58+.42*scan);
   float white=1.-smoothstep(.32,.79,length(warped));
   emit=vec3(.194,.462,.651)*white*noise*(1.-shadow*filmed);
   base=vec3(.021,.056,.061);
 }
 else if(k==40){emit=base*(.116+1.76*gateLight);base*=.66;}
 else if(k==41){emit=vec3(4.86,2.44,.759);}
 else if(k==42){
   vec2 uv=P.xz-vec2(P.z< -28.?16.781:18.645,P.z< -28.?-30.316:-26.279);
   float d=length(uv+vec2(.09,-.46));
   float wave=sin(57.*d-worldTime*5.)*exp(-1.4*d)*(.25+drain);
   vec2 sheen=reflect(-V,normalize(n+vec3(.13*(wave+pat.r-.5),0.,.036*wave))).xz;
   float flake=exp(-pow(abs(sheen.y-.37)*21.,2.));
   emit=vec3(.094,.204,.178)*(.047+.89*flake)*(.9+.1*little);
   base*=.47;gloss=421.;spec=.44;
 }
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
 vec3 dims=vec3(textureSize(bounce,0))*.1;
 vec3 p=(P+normalize(N)*(gl_FrontFacing?.068:-.068)+vec3(3.5,.4,dims.z-7.2))/dims;
 vec4 field=texture(bounce,clamp(p,0.,1.));
 float ao=max(.138,field.w);
 vec3 gi=field.rgb*field.rgb;
 vec3 dirSun=mix(vec3(.052,.159,.237)*(1.+1.8*surge),vec3(5.58,3.16,1.29),sunset);
 vec3 indirect=(vec3(.0014,.0024,.0031)+gi*(vec3(.038,.079,.129)+sunset*vec3(.92,.72,.398)))*shade;
 vec3 diffuse=indirect*(.27+ao*.93);
 if(P.x< -2.38)diffuse+=vec3(.003,.007,.012)+sunset*vec3(.57,.343,.136);
 if(P.x>18.09&&P.z< -32.407){
   float landing=smoothstep(.1,3.95,-32.4-P.z);
   diffuse+=landing*(vec3(.024,.065,.063)+sunset*vec3(.857,.545,.241))*(.42+.58*max(n.y,0.));
 }
 vec3 shine=vec3(0.);
 float ss=max(0.,dot(n,sun));
 if(ss>0.){
   vec3 sunL=sunAt(P,n)*dirSun;
   diffuse+=ss*sunL;
   vec3 h=normalize(V+sun);
   shine+=sunL*pow(sat(dot(n,h)),gloss)*spec*3.32*ss;
 }
 // Broken light from the opposite windows only reaches the first two rooms.
 if(P.x>2.28&&P.x<10.64&&P.z> -20.3&&P.z< -1.84){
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
 if(P.x>7.41&&P.x<10.64&&P.z< -22.1&&P.z> -26.75){
   vec3 src=vec3(10.201,1.674,-24.464)-P;
   diffuse+=vec3(.188,.356,.42)*(.42+.58*power)*(.08+.92*sat(dot(n,normalize(src))))/(.554+dot(src,src));
 }
 // Local fill lights.
 // Adjacent fluorescent strips are a regular lattice, so the three
 // closest strips are sufficient even as the outage traverses the floor.
 if(P.x<2.3||abs(P.x-12.39)<1.82){
   bool garden=P.x<2.3;
   float x= garden?0.:12.39, z=garden?4.4:.28, gap=garden?3.2:3.08;
   float nearId=floor((z-P.z)/gap+.5);
   for(int j=-1;j<=1;j++){
      float id=nearId+float(j),ceilZ=z-gap*id;
      if(id<0.||id>(garden?11.:10.))continue;
      vec3 d=vec3(x,3.11,ceilZ)-P;
      float l=dot(d,d);
      float state=circuit(ceilZ);
      vec3 energy=vec3(.107,.239,.206)*sat(1.-.045*l)*power*state/(.51+l);
      vec3 ld=normalize(d);
      diffuse+=energy*(.21+1.47*sat(dot(ld,n)))*ao;
      shine+=energy*pow(sat(dot(n,normalize(ld+V))),gloss)*spec*3.71;
   }
   float fall=circuit(z-gap*clamp(nearId,0.,garden?11.:10.));
   diffuse*=.44+.56*fall;
   if(gateLight>.0&&abs(P.x-x)<1.9){
     float lane=abs(abs(P.x-x)-.46);
     diffuse+=vec3(.001,.032,.017)*gateLight*exp(-lane*3.89);
   }
 }
 if(P.x>2.32&&P.x<10.64&&P.z<1.82){
   float row=P.z> -1.98?-.1:abs(P.z+11.)<1.026?-11.:P.z< -29.98?-31.2:-60.;
   vec3 d=vec3(P.x<6.5?4.51:8.76,3.12,row)-P;
   diffuse+=vec3(.174,.28,.293)*(.21+.79*sat(dot(n,normalize(d))))*sat(1.-.052*dot(d,d))/(.923+dot(d,d))*power;
 }
 if(P.x>14.06){
   int room=P.z> -6.7?0:P.z> -16.6?1:P.z> -24.6?2:3;
   float z=room==0?-2.45:room==1?-11.65:room==2?-20.6:-28.5;
   vec3 tint=room==0?vec3(.261,.204,.123):room==1?vec3(.169,.183,.129):room==2?vec3(.091,.137,.219):vec3(.128,.269,.241);
   vec3 d=vec3(18.34,3.12,z+(P.z>z?1.93:-1.93))-P;
   float l=dot(d,d);vec3 ld=normalize(d);
   vec3 energy=tint*(.196+.804*power)*ao/(1.41+l);
   diffuse+=energy*(.223+1.73*sat(dot(ld,n)));
   shine+=energy*pow(sat(dot(n,normalize(ld+V))),gloss)*spec*1.9;
   vec3 local=room==0?vec3(19.194,1.282,-.895):room==2?vec3(18.473,1.29,-23.09):room==3?vec3(20.4,2.39,-32.12):vec3(18.74,2.14,-15.6);
   vec3 delta=local-P;
   vec3 pool=room==0?vec3(1.,.46,.157)*.382:room==2?vec3(.114,.31,.479)*(.598+.34*hash(vec2(floor(worldTime*18.),.51))):room==3?vec3(.057,.64,.32)*(.081+gateLight*.569):vec3(.257,.052,.01);
   float cone=room==0?smoothstep(.06,.73,normalize(delta).y):1.;
   diffuse+=pool*(.07+cone*.93)*(.078+.922*sat(dot(n,normalize(delta))))/(.192+dot(delta,delta));
   diffuse+=vec3(.004,.011,.017)*ao*(.602+surge);
   if(P.z< -32.39)diffuse+=vec3(.078,.257,.199)*(.54+1.91*sunset);
 }
 for(int i=3;i<7;i++){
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
   float radius=length(U-.5);
   vec2 ripple=(U-.5)*.119*sin(radius*63.-worldTime*12.)*(1.-smoothstep(.15,.638,radius));
   vec3 reflected=texture(mirror,clamp(pt+(pat.gb-.5)*.001+wetFace*(ripple+vec2(0.,.034*pat.g)),.002,.998)).rgb;
   float fogged=smoothstep(.068,.77,grime+.225*little)*handprint;
   float letters=nameInSteam(U+.017*(pat.bg-.5));
   reflected+=vec3(.137,.195,.197)*fogged;
   reflected=mix(reflected,vec3(.013,.018,.018),letters*handprint*.926);
   col=mix(reflected*vec3(.72,.856,.783),col*(.34+.66*wear),.12+.79*loss);
 }
 if(k==13&&passId==0&&mirrorOn>.5&&mirrorOn<1.5){
   vec4 projected=mirrorVP*vec4(P,1.);
   vec3 ref=texture(mirror,clamp(projected.xy/projected.w*.5+.5+delta*.069,.001,.999)).rgb;
   col=mix(col,ref*vec3(.61,.749,.69),.73*fade);
 }
 if(k==16)col+=vec3(.012,.041,.052)*(.317+.79*sunset);
 if(k==2&&nn.y>.6&&contact.w>.1){
   vec2 body=P.xz-contact.xy;
   vec2 dir=vec2(sin(contact.z),cos(contact.z));
   vec2 footShadow=vec2(dot(body,dir),dot(body,vec2(dir.y,-dir.x)));
   col*=1.-.79*exp(-dot(footShadow*vec2(1.4,3.5),footShadow*vec2(1.4,3.5)));
 }
 if(printWet>0.)col=mix(col,col*.029+vec3(.023,.003,.002),printWet);
 float fog=1.-exp(-dist*(.028+.007*sunset));
 col=mix(col,vec3(.0026,.0067,.0093)+sunset*vec3(.046,.032,.015),fog);
 gl_FragColor=vec4(col,1.);
}\r
`,cv=`varying vec2 tex;
uniform sampler2D frame,zbuf,shadowMapA;
uniform sampler2D halos[5];
uniform mat4 eastVP;
uniform mat4 unproject,sunVP;
uniform vec3 eye,sun,beam;
uniform float torch,visitor,haunt,touch;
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
 // Breath fogging a lens and a slight pull near the temples.
 float rim=smoothstep(.09,.31,r2);
 float breath=visitor*(.6+.4*rim)+haunt*rim*.13*(.54+.46*sin(t*1.817));
 vec2 streak=vec2(cos(uv.y*67.+t*.7),sin(uv.x*47.+uv.y*13.+t*.94));
 q+=breath*(streak*.00164-uv*.030);
 vec3 base=texture(frame,q).rgb;
 if(breath>.014){
   vec2 d=vec2(1.0,-.318)*breath*.0061;
   base=mix(base,.5*(texture(frame,q+d).rgb+texture(frame,q-d).rgb),.45*breath);
 }
 vec2 shift=uv*r2*(.00169+scare*.024+breath*.021);
 base.r=texture(frame,q+shift).r;base.b=texture(frame,q-shift).b;
 vec4 at=unproject*vec4(q*2.-1.,texture(zbuf,q).x*2.-1.,1.);
 if(touch>.001 && texture(zbuf,q).x>.899){
   float spread=.0096*touch;
   vec3 nearBlur=base;
   for(int i=0;i<14;i++){
     float a=float(i)*2.399+rand;
     vec2 u=q+vec2(cos(a)*pixel.x/pixel.y,sin(a))*spread*sqrt(float(i+1)/14.);
     nearBlur+=textureLod(frame,u,0.).rgb;
   }
   base=mix(base,nearBlur/15.*.628,touch*.91);
 }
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
 float mist=(.55+.45*sin(tex.y*11.+3.1*streak.x+1.764*t))*rim;
 color*=vec3(1.)-haunt*vec3(.11,.031,.012)*(.28+.72*rim);
 color+=vec3(.043,.068,.071)*mist*breath;
 color*=1.-(touch*.28+visitor*.37)*rim;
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
`,lv=`attribute vec4 surface;
varying vec3 P,N,localPoint,localNormal;varying vec4 S;varying vec2 U;
void main(){
 vec4 world=modelMatrix*vec4(position,1.);
 P=world.xyz;localPoint=position;localNormal=normal;N=mat3(modelMatrix)*normal;S=surface;U=uv;
 gl_Position=projectionMatrix*viewMatrix*world;
}`,At=s=>({value:s}),Ac=(s,e)=>new et().multiplyMatrices(s,e),Nr=Co.clamp;async function hv(s,e){const t=new px({canvas:s,powerPreference:"high-performance",antialias:!1,alpha:!1});t.outputColorSpace=kn;const n=t.extensions.has("EXT_color_buffer_float"),i=new xo,r=new $t(69,1,.04,95),a={outage:new Ct(0,1,-10,0),wetFace:0,handprint:0,drain:0,visitor:0,haunt:0,filmed:0,contact:new Ct(0,0,0,0),gateLight:0,knock:0,objects:null,finish:null,surge:0,surfaces:null,slope:null,age:null,ageG:null,tile:null,tileG:null,weather:null,court:null,signs:null,bounce:null,sun:He(...A3).normalize(),sunVP:new et,refVP:new et,mirrorVP:new et,lampPos:He(),lampDir:He(),sunset:1,power:1,glow:1,detail:1,worldTime:0,passId:0,shade:1,mirrorOn:0,waterGhost:He(0,-999,0),lamp:0,trail:-66,redLamps:Sn.map(de=>He(1.961,1.538,de+2.689))},o=new Zf;let l=0;const c=["plaster","plaster-g","floor","floor-g","weather","court","surfaces","slope","objects","finish"].map(async(de,Ue)=>{let it=await o.loadAsync("./"+de+".webp");it.wrapS=it.wrapT=Cs,it.anisotropy=Ue===4||Ue===5?2:8,Ue>=6&&(it.flipY=!1),a[["age","ageG","tile","tileG","weather","court","surfaces","slope","objects","finish"][Ue]]=it,e(++l)}),h=fetch("./ward.gi?v=200").then(de=>de.arrayBuffer()).then(de=>{const Ue=Px(new Uint8Array(de));if(Ue.length!==268*44*460*4)throw Error("照明データを取得できません");const it=new wf(Ue,268,44,460);it.format=$n,it.minFilter=it.magFilter=Jt,it.needsUpdate=!0,a.bounce=it,e(++l)}),u=new Nx().setMeshoptDecoder(p3).loadAsync("./patient.glb"),d=new Fn({side:mn,vertexShader:lv,fragmentShader:ov,uniforms:{}}),f=R3(d);i.add(f.root),e(++l),a.cold=f.lights.map(de=>He(...de)),a.signs=await av(f.labels);const g=X3(t,a.signs,f.labels),v=(de,Ue,it=!1)=>{const Ye=new Pn(de,Ue,{type:n?ti:In,depthBuffer:!0});return it&&(Ye.depthTexture=new Ji(de,Ue)),Ye},p=v(1,1,!0),m=v(1,1),b=v(1,1),M=P3(t,p),x=C3(t,p),S=new Pn(4096,4096);S.depthTexture=new Ji(4096,4096);const w=new la(-25.5,25.5,13.2,-13.2,.2,86),_=He(9.92,1.34,-15.55);w.position.copy(_).addScaledVector(a.sun,32),w.lookAt(_),w.updateMatrixWorld(),a.sunVP=Ac(w.projectionMatrix,w.matrixWorldInverse);const y=He(1,.342,-.283).normalize(),A=He(6.59,1.654,-11.124),E=new la(-11,11,5,-5,.2,48);E.position.copy(A).addScaledVector(y,22),E.lookAt(A),E.updateMatrixWorld(!0);const T=new $t(118,1,.081,3.7);T.position.copy(Sc),T.lookAt(Sc.clone().add(zu)),T.updateMatrixWorld(!0),Object.assign(a,{eastSun:y,bulb:Sc,axis:zu,eastVP:Ac(E.projectionMatrix,E.matrixWorldInverse),deskVP:Ac(T.projectionMatrix,T.matrixWorldInverse)});const L=[f.root.getObjectByName("sky"),...Object.values(f.moving)],H=new fs({side:mn,colorWrite:!1});function D(){const de=L.map(Ye=>Ye.visible);L.forEach(Ye=>Ye.visible=!1);const Ue=new Fn({colorWrite:!1,side:mn,vertexShader:`attribute vec4 surface; varying float kind;
       void main(){kind=surface.w;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying float kind;
       void main(){int k=int(kind+.5);if(k==13||k==14||k==16||k==31||k==32)discard;gl_FragColor=vec4(1.);}`});i.overrideMaterial=Ue,S.scissorTest=!0;const it=(Ye,Mt,yt,_t,Lt)=>{S.scissor.set(Mt,yt,_t,Lt),S.viewport.set(Mt,yt,_t,Lt),t.setRenderTarget(S),t.render(i,Ye)};it(w,0,0,4096,2048);for(const Ye of L)(Ye.name.startsWith("partition")||Ye.name==="sheet")&&(Ye.visible=!0);it(E,0,2048,2560,2048);for(const Ye of L)Ye.visible=Ye.name==="phone"||Ye.name==="ticket";it(T,2560,2048,1536,1536),Ue.dispose(),t.setRenderTarget(null),i.overrideMaterial=null,L.forEach((Ye,Mt)=>Ye.visible=de[Mt])}D(),a.shadowMapA=S.depthTexture,a.lake=m.texture,a.mirror=b.texture;const{scene:X}=await u;e(++l),await Promise.all([...c,h]);for(let[de,Ue]of Object.entries(a))d.uniforms[de]=At(Ue);const I=d.uniforms,G=new $t(82,1,.052,24),O=new un,C=new Pn(2304,2304);C.depthTexture=new Ji(2304,2304,fi),I.spotMap=At(C.depthTexture),I.spotVP=At(new et),I.spotShadow=At(0);const N=new en;N.add(X),i.add(N),X.rotation.y=-Math.PI/2,X.updateMatrixWorld(!0);const z={};X.traverse(de=>{de.isSkinnedMesh&&(de.frustumCulled=!1,de.material.roughness=.813,de.material.metalness=.04,de.material.emissiveMap=de.material.map,de.material.emissive.setRGB(.015,.019,.028)),de.isBone&&(z[de.name.replace(/mixamorig:?/,"")]=de,de.userData.rest=de.quaternion.clone())});const W=new pi().setFromObject(X,!0),ee=1.762/(W.max.y-W.min.y);X.scale.multiplyScalar(ee),X.position.set(-(W.max.x+W.min.x)*.5*ee,-W.min.y*ee,-(W.max.z+W.min.z)*.5*ee),X.updateMatrixWorld(!0),N.visible=!1;const K=new wo(16574925,1.85,5),$=new $f(9812955,5717826,.171),k=new wo(10997214,.68,3.4);t.shadowMap.enabled=!0,t.shadowMap.type=Gr,t.shadowMap.autoUpdate=!1,k.castShadow=!0,k.shadow.mapSize.set(512,512),k.shadow.camera.near=.082,k.shadow.camera.far=3.4,k.shadow.normalBias=.0034,k.shadow.bias=-36e-5,k.shadow.radius=1.64,k.shadow.camera.updateProjectionMatrix();const V=new Qf(16773848,0,12,.472,.78,1.84);i.add(K,$,k,V,V.target);const q=new $t;q.layers.set(3);for(const de of[K,$,k,V])de.layers.enable(3);const te=L3(i,I),ue=N3(f),se=I3(N,X,z);N.traverse(de=>{de.layers.enable(3),de.isMesh&&(de.castShadow=!0,de.receiveShadow=!0)});const xe=He(),qe=He(),oe=He(),ve=He(),Me=He(),Fe=new et;function Ae(de,Ue,it,Ye,Mt,yt){z[de+"UpLeg"].getWorldPosition(xe).applyMatrix4(Fe);const Lt=.946,Gt=((it/Lt+(Ue<0?.5:0))%1+1)%1,on=Gt>.553?tt((Gt-.553)/.447):0,kt=Ye?Lt*(.2765-Gt+on):Ue*.061,Cn=Ye&&Gt>.553?Math.sin((Gt-.553)*Math.PI/.447):0;qe.set(.119*Ue,.084+yt+Cn*(Ue<0?.062:.118),kt-.013-.066*Mt),Me.copy(qe).sub(xe);const ut=Math.min(.866,Me.length()),bn=.44,Ii=.43;Me.normalize();const bi=(bn*bn-Ii*Ii+ut*ut)/(2*ut);ve.set(.142*Ue,0,1),ve.addScaledVector(Me,-ve.dot(Me)).normalize(),oe.copy(Me).multiplyScalar(bi).addScaledVector(ve,Math.sqrt(Math.max(1e-4,bn*bn-bi*bi))),re(de+"UpLeg",de+"Leg",oe.x,oe.y,oe.z),qe.sub(xe).sub(oe),re(de+"Leg",de+"Foot",qe.x,qe.y,qe.z),re(de+"Foot",de+"ToeBase",Ue*.057,-.364-Cn*.42,1)}function tt(de){return de*de*(3-2*de)}let B=new un,Q=new J,le=new J;function re(de,Ue,it,Ye,Mt,yt=1){const _t=z[de],Lt=z[Ue];if(!_t||!Lt)return;_t.quaternion.copy(_t.userData.rest),_t.updateWorldMatrix(!0,!1),Q.copy(Lt.position).normalize().applyQuaternion(_t.getWorldQuaternion(B)),le.set(it,Ye,Mt).normalize().applyQuaternion(N.quaternion);const Gt=new un().setFromUnitVectors(Q,le),on=_t.parent.getWorldQuaternion(B);Gt.premultiply(on.clone().invert()).multiply(on),_t.quaternion.premultiply(new un().slerp(Gt,yt))}const U=J3(N,z,re);function Oe(de,Ue){if(!Ue){N.visible=!1,se(de,null);return}N.position.set(Ue.x,Ue.y||0,Ue.z);const it=Ue.only==="glass"?4.42-r.position.x:r.position.x;N.rotation.set(0,Ue.face??Math.atan2(it-Ue.x,r.position.z-Ue.z)+(Ue.yaw||0),Ue.invert?Math.PI:0,"YXZ"),Ue.invert&&(N.position.y+=Ue.crawl?3.244:3.117),N.scale.setScalar(Ue.size||1),N.visible=!0;const Ye=Ue.rush||0,Mt=!!Ue.walking,yt=Ue.distance||0;z.Hips.quaternion.copy(z.Hips.userData.rest);let _t=1.652;if(Ue.crawl)_t=U.crawl(de,Ue)+.238;else if(Ue.breach)U.emerge(de,Ue);else{const Lt=yt*2*Math.PI/.946,Gt=Mt?Math.cos(Lt):0,on=Mt?.072+.02*Math.cos(2*Lt):Ue.only?.006:.022;N.position.y-=(Ue.invert?-1:1)*on,N.updateMatrixWorld(!0),Fe.copy(N.matrixWorld).invert();const kt=.71*Math.sin(de*2.3)+.29*Math.sin(de*3.42),Cn=Math.pow(Math.max(0,Math.sin(de*2.32+.84)),21)*Math.sin(de*37),ut=Math.sin(de*36)*Ye+Cn*.63,bn=Mt?.246:.082;re("Spine","Spine1",.052*kt-.145*Gt,1,.107+.183*Ye+bn),re("Spine1","Spine2",-.033*kt+.136*Gt,1,.031+.214*Ye+.41*bn),re("Spine2","Neck",-.038*Gt,1,.111+.154*Ye,.39),re("Neck","Head",.081+.06*ut,1,.11+.23*Ye+bn),re("Head","HeadTop_End",.145*kt+.046+ut*.151+(Ue.tilt||0),1,.265-.51*Ye+.167*Cn);const Ii=z.Neck,bi=(Ue.headTurn||0)+.081*kt+.21*ut,bs=Ii.parent.getWorldQuaternion(B),_r=new un().setFromAxisAngle(He(0,1,0),bi);Ii.quaternion.premultiply(_r.premultiply(bs.clone().invert()).multiply(bs));for(let[Wn,zn]of[["Left",1],["Right",-1]]){const fn=zn===1?Math.pow(Ye,.73):Math.pow(Ye,1.58)*.791,P=Mt?-.69*zn*Gt:.067*Math.sin(de*2.63+zn);re(Wn+"Arm",Wn+"ForeArm",zn*(.213+.53*fn),-1+.942*fn+.121*kt*zn,-.193+1.22*fn+P),re(Wn+"ForeArm",Wn+"Hand",zn*(.038-.27*fn),-.895+fn*1.265,.292+.628*fn+.074*kt+P*.81),re(Wn+"Hand",Wn+"HandMiddle1",zn*(.188-.24*fn),-.945+1.14*fn,.153+fn*.965,.76),Ae(Wn,zn,yt,Mt,Ye,on);for(let Y of["Index","Middle","Ring","Pinky"])for(let ae=1;ae<4;ae++){const Z=z[Wn+"Hand"+Y+ae];Z&&(Z.quaternion.copy(Z.userData.rest),Z.rotateZ(zn*(.157+.188*Ye+.064*Math.sin(de*5.42+ae*2.79)+.065*Cn)))}}}se(de,Ue),K.position.copy(N.position).add(He(.457,Ue.crawl?_t+1.02:_t,Ue.crawl||Ue.breach?1.329:.729).multiplyScalar(Ue.size||1).applyQuaternion(N.quaternion)),K.intensity=(Ue.light??1)*(.206+.467*Ye),k.position.copy(N.position).add(He(-.524,Ue.crawl?1.647:1.986,-.613).multiplyScalar(Ue.size||1).applyQuaternion(N.quaternion)),k.intensity=(Ue.light??1)*(.834+.73*Ye)}const Ce=new Ut,Ze=ni(334),be=new Float32Array(3900*3);for(let de=0;de<be.length;de+=3)be[de]=Ze()*12.71-2.15,be[de+1]=Ze()*3.349,be[de+2]=Ze()*38-32;Ce.setAttribute("position",new nn(be,3));const at=new Nf(Ce,new Fn({uniforms:{time:At(0),sunset:At(1),beam:I.lampDir,torch:I.lamp,sunVP:At(a.sunVP),sm:At(S.depthTexture)},transparent:!0,blending:uo,depthWrite:!1,vertexShader:`uniform float time,sunset,torch;uniform vec3 beam;uniform mat4 sunVP;uniform sampler2D sm;varying float a;
  void main(){
    vec3 p=position+vec3(.14*sin(position.z+time*.35),.104*cos(time*.67+position.x*2.),.11*cos(time*.35+position.y));
    vec3 q=(sunVP*vec4(p,1.)).xyz*.5+.5;float sun=step(q.z,texture2D(sm,q.xy*vec2(1.,.5)).r);
    vec4 cp=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*cp;gl_PointSize=clamp(3.1/-cp.z,1.,3.5);
    a=((.009+.053*sun)+sun*sunset*.68+.29*torch*smoothstep(.938,.998,dot(beam,normalize(p-cameraPosition))))*(1.-smoothstep(1.,12.,-cp.z))*smoothstep(.32,.958,-cp.z);
  }`,fragmentShader:"varying float a;void main(){gl_FragColor=vec4(1.,.83,.57,a*(1.-smoothstep(.11,.51,length(gl_PointCoord-.5))));}"}));i.add(at);const De=new $t,Ve=He(),F=He(),R=f.root.getObjectByName("ground"),ne=Array.from({length:4},()=>He());function _e(de){let Ue=1,it=-1,Ye=1,Mt=-1;for(let on=0;on<4;on++){const kt=ne[on].set(on%2?10.127:8.527,on<2?.986:2.352,-9.738).applyMatrix4(r.matrixWorldInverse);if(kt.z>-.035)return!0;kt.applyMatrix4(r.projectionMatrix),Ue=Math.min(Ue,kt.x),it=Math.max(it,kt.x),Ye=Math.min(Ye,kt.y),Mt=Math.max(Mt,kt.y)}const yt=Math.floor(Nr(.5*Ue+.405,0,1)*de.width),_t=Math.ceil(Nr(.5*it+.595,0,1)*de.width),Lt=Math.floor(Nr(.5*Ye+.405,0,1)*de.height),Gt=Math.ceil(Nr(.5*Mt+.595,0,1)*de.height);return _t<=yt||Gt<=Lt?!1:(de.scissor.set(yt,Lt,_t-yt,Gt-Lt),de.scissorTest=!0,!0)}function pe(de,Ue,it,Ye,Mt){if(Ue.scissorTest=!1,de===3&&!_e(Ue))return;De.projectionMatrix.copy(r.projectionMatrix),De.position.copy(r.position).addScaledVector(it,2*(Ye-r.position.dot(it))),r.getWorldDirection(F).reflect(it),Ve.set(0,1,0).applyQuaternion(r.quaternion).reflect(it),De.up.copy(Ve),De.lookAt(F.add(De.position)),De.updateMatrixWorld();const yt=de===1?"lake":"mirror";I[de===1?"refVP":"mirrorVP"].value.multiplyMatrices(De.projectionMatrix,De.matrixWorldInverse),Mt&&(t.shadowMap.needsUpdate=!0);const _t=I[yt].value;I[yt].value=null,I.passId.value=de,N.visible=Mt,R.visible=de!==1,t.setRenderTarget(Ue),t.render(i,De),Ue.scissorTest=!1,I[yt].value=_t,R.visible=!0,I.passId.value=0}const we=new Fn({uniforms:{halos:At(M.maps),frame:At(p.texture),zbuf:At(p.depthTexture),shadowMapA:At(S.depthTexture),eastVP:At(a.eastVP),sunVP:At(a.sunVP),sun:At(a.sun),eye:At(r.position),visitor:I.visitor,haunt:I.haunt,touch:At(0),torch:At(0),beam:At(I.lampDir.value),unproject:At(new et),pixel:At(new Pe),t:At(0),sunset:At(1),scare:At(0),effect:At(0),shockPhase:At(0),flash:At(0),fade:At(1),dim:At(1),detail:At(1),contrast:At(1.07)},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 tex; void main(){tex=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:cv}),Le=new sn(new gn(2,2),we),fe=new xo;Le.frustumCulled=!1,fe.add(Le);const me=new No,Se=we.uniforms;let j=1,ge=1;function he(de=j){j=de;const Ue=s.clientWidth||innerWidth,it=s.clientHeight||innerHeight,Ye=Math.min(de===2?Math.max(devicePixelRatio,1.19):devicePixelRatio,Math.sqrt([638e3,21e5,61e5][de]/(Ue*it)))*ge,Mt=Math.max(32,Math.round(Ue*Ye)),yt=Math.max(32,Math.round(it*Ye));r.aspect=Ue/it,r.fov=r.aspect<1?78:67,r.updateProjectionMatrix();const _t=de===2&&Mt*yt<45e5?x:0;_t!==p.samples&&(p.dispose(),p.samples=_t),t.setSize(Mt,yt,!1),p.setSize(Mt,yt),M.resize(Mt,yt);const Lt=[.26,.58,.872][de];m.setSize(Math.ceil(Mt*Lt),Math.ceil(yt*Lt)),b.setSize(Math.ceil(Mt*Lt),Math.ceil(yt*Lt)),Se.pixel.value.set(1/Mt,1/yt),Se.detail.value=de,I.detail.value=de}window.addEventListener("resize",()=>he()),he();const Re=He(0,1,0),Ee=He(1,0,0),Te=He(0,0,1),Je=["treatment","beds","radiology"].map(de=>f.root.getObjectByName(de)),ht=[0,1,2,3].map(de=>f.root.getObjectByName("suiteDetail"+de)),ye=de=>f.root.getObjectByName(de),Qe=ye("reception"),lt=[0,1,2].map(de=>ye("bay"+de)),ke=["transepts","eastGallery","suiteWalls","fireStairs",...Array.from({length:4},(de,Ue)=>"suiteShell"+Ue)].map(ye);function wt(de,Ue=null){let{x:it,z:Ye,y:Mt=1.56,yaw:yt,pitch:_t,roll:Lt=0,sunset:Gt=0,power:on=1,lamp:kt=1,t:Cn,ghost:ut,glow:bn=1,dim:Ii=1,scare:bi=0,effect:bs=0,shockPhase:_r=0,flash:Wn=0,fade:zn=1}=de;r.position.set(it,Mt,Ye),r.rotation.set(_t,yt,Lt,"YXZ"),r.updateMatrixWorld();for(let Z=0;Z<3;Z++){const ie=f.moving["door"+Z];Je[Z].visible=ie.position.z<ie.userData.origin.z-.001||it>2.06&&Math.abs(Ye-Sn[Z])<6.5}const fn=it>2.495&&it<10.55?Sn.findIndex(Z=>Math.abs(Ye-Z)<4):-1,P=fn>=0&&Math.abs(f.moving["door"+fn].position.z-(Sn[fn]+1.55))<.001;Qe.visible=!P;for(let Z=0;Z<3;Z++)lt[Z].visible=!P||Z===fn;for(const Z of ke)Z.visible=!P;for(let Z=0;Z<4;Z++)ht[Z].visible=!P&&(it>2.09||Ye>-3.2||Math.abs(Ye+11)<2.3||Ye<-29.4)&&Math.abs(Ye+2.5+8.7*Z)<(it>14?17:21);O.setFromEuler(new Li(de.lampPitch??_t,de.lampYaw??yt,Lt,"YXZ")),I.lampDir.value.set(0,0,-1).applyQuaternion(O),I.lampPos.value.copy(r.position).add(He(.153,-.177,-.063).applyQuaternion(O));for(const[Z,ie]of Object.entries({sunset:Gt,power:on,glow:bn,lamp:kt,trail:de.trail??-66,worldTime:Cn,shade:de.shade??1}))I[Z].value=ie;I.outage.value.fromArray(de.outage||[0,1,-10,0]);for(const Z of["wetFace","handprint","drain","visitor","haunt","filmed","gateLight"])I[Z].value=de[Z]||0;I.contact.value.set(ut?.x||0,ut?.z||0,ut?.face||0,ut?.crawl&&!ut.only&&!ut.invert?1:0);for(let Z=0;Z<3;Z++)I.redLamps.value[Z].y=de.off?.[Z]?-20:1.538;at.material.uniforms.time.value=Cn,at.material.uniforms.sunset.value=Gt,I.surge.value=de.storm||0,te(de),ue(de),Oe(Cn,ut),I.knock.value=de.pane||0,V.position.copy(I.lampPos.value),V.target.position.copy(V.position).add(I.lampDir.value),V.intensity=ut?kt*(ut.only==="wire"?.12:1.548)*Math.min(1,.216+.17*r.position.distanceTo(N.position)**2):0,I.waterGhost.value.set(ut?.x||0,ut?.only==="water"?1:-999,ut?.z||0),I.spotShadow.value=0,kt>.12&&j>0&&(G.position.copy(I.lampPos.value),G.quaternion.copy(O),G.updateMatrixWorld(),I.spotVP.value.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),at.visible=!1,N.visible=!!ut&&!ut.only&&!ut.breach,i.overrideMaterial=H,t.setRenderTarget(C),t.render(i,G),i.overrideMaterial=null,at.visible=!0,I.spotShadow.value=1);const Y=it>4.64&&it<10.7&&Ye>-9.737&&Ye<-2.2&&Math.cos(yt)>-.12;I.mirrorOn.value=Y?2:it<2.17&&Ye>.11&&I.lampDir.value.x>-.35?1:0,ut?.only==="wire"?(q.projectionMatrix.copy(r.projectionMatrix),q.position.copy(r.position),q.quaternion.copy(r.quaternion),q.updateMatrixWorld(),I.mirrorVP.value.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),N.visible=!0,I.mirrorOn.value=0,t.setClearAlpha(0),t.shadowMap.needsUpdate=!0,t.setRenderTarget(b),t.render(i,q),t.setClearAlpha(1)):Y?pe(3,b,Te,-9.738,!!ut&&!ut.breach&&(!ut.only||ut.only==="basin")):I.mirrorOn.value&&pe(2,b,Ee,2.21,!!ut&&ut.only!=="water"),Y&&Ye<-8.283&&Math.cos(yt)>.967&&_t>-.125&&r.aspect>1&&r.aspect<2.15?ut&&!ut.only&&(t.shadowMap.needsUpdate=!0):pe(1,m,Re,0,!!ut&&(!ut.only||ut.only==="water")),N.visible=!!ut&&!ut.only,N.visible&&k.shadow.map===null&&(t.shadowMap.needsUpdate=!0),t.setRenderTarget(p),t.render(i,r),de.reach&&g(r.aspect,de.reach),M.render(),Se.touch.value=de.reach?.amount||0,Se.torch.value=kt,Se.unproject.value.multiplyMatrices(r.matrixWorld,r.projectionMatrixInverse);for(let[Z,ie]of Object.entries({t:Cn,sunset:Gt,scare:bi,effect:bs,shockPhase:_r,flash:Wn,fade:zn,dim:Ii}))Se[Z].value=ie;t.setRenderTarget(Ue),t.render(fe,me)}function Xt(){const de=new Pn(16,9);wt({x:8.92,z:-8.39,yaw:0,pitch:-.08,t:0,wetFace:.64,ghost:{x:8.93,z:-9.858,y:.19,breach:.77,rush:.51,light:.73},reach:{amount:1,sec:1,held:!0,id:"find0"}},de),t.setRenderTarget(null),de.dispose()}return{renderer:t,eye:r,world:f,draw:wt,prepare:Xt,resize:he,ghost:N,bones:z,scene:i,postU:Se,u:I,canvas:s,adapt(de){ge=Nr(de,.58,1),he()}}}const uv=[0,.61],fv=[.655,.61],dv=[1.31,.61],pv=[1.965,.63],mv=[2.64,.61],gv=[3.295,.61],bv=[3.95,.61],xv=[4.605,.63],vv=[5.28,.61],_v=[5.935,.61],Mv=[6.59,.61],yv=[7.245,.63],Sv=[7.92,.61],wv=[8.575,.61],Ev=[9.23,.61],Tv=[9.885,.63],Av=[10.56,.61],Rv=[11.215,.61],Pv=[11.87,.61],Cv=[12.525,.63],Lv=[13.2,1.7],Dv=[14.945,1.7],Nv=[16.69,1.7],Iv=[18.435,2.02],Fv=[20.5,2.02],Uv=[22.565,2.02],kv=[24.63,2.02],Ov=[26.695,2.705],zv=[29.445,2.705],Bv=[32.195,2.705],Gv=[34.945,2.705],Hv=[37.695,.62],Vv=[38.36,.62],Wv=[39.025,2.56025],qv=[41.63025,3.1578125],Xv=[44.8330625,2.0528125],jv=[46.930875,1.40571875],Kv=[48.38159375,1.47],Jv=[49.89659375,1.47],Yv=[51.41159375,1.47],Zv=[52.92659375,.68975],$v=[53.66134375,.63003125],Qv=[54.93865625,1.29],e_=[56.27365625,1.29],t_=[57.60865625,1.29],n_=[58.94365625,.606],i_=[59.59465625,.744],s_=[60.38365625,.645],r_=[61.07365625,.75],a_=[61.86865625,.63796875],o_=[62.551625,.753],c_=[63.349625,.658],l_=[64.052625,.72496875],h_=[64.82259375,.706],u_=[65.57359375,.69896875],f_=[66.3175625,.67996875],d_=[67.04253125,.665],p_=[67.75253125,.60596875],m_=[68.4035,.686],g_=[69.1345,.65496875],b_=[69.83446875,.72],x_={step0:uv,wet0:fv,other0:dv,hit0:pv,step1:mv,wet1:gv,other1:bv,hit1:xv,step2:vv,wet2:_v,other2:Mv,hit2:yv,step3:Sv,wet3:wv,other3:Ev,hit3:Tv,step4:Av,wet4:Rv,other4:Pv,hit4:Cv,knock0:Lv,knock1:Dv,knock2:Nv,door0:Iv,door1:Fv,shut0:Uv,shut1:kv,ring0:Ov,ring1:zv,ring2:Bv,ring3:Gv,lift:Hv,cradle:Vv,welcome:Wv,last:qv,answer:Xv,leave:jv,call0:Kv,call1:Jv,call2:Yv,cloth:Zv,gown:$v,switch:[54.336375,.55728125],tray0:Qv,tray1:e_,tray2:t_,breath0:n_,exhale0:i_,breath1:s_,exhale1:r_,breath2:a_,exhale2:o_,breath3:c_,exhale3:l_,breath4:h_,exhale4:u_,breath5:f_,exhale5:d_,breath6:p_,exhale6:m_,breath7:g_,exhale7:b_},v_=[0,.36],__=[.405,.36],M_=[.81,.36],y_=[1.215,.36],S_=[1.62,.36],w_=[2.025,.36],E_=[2.43,.36],T_=[2.835,.36],A_=[3.24,.36],R_=[3.645,.36],P_=[4.05,.565],C_=[4.66,.565],L_=[5.27,.565],D_=[5.88,.565],N_=[6.49,.565],I_=[7.1,.36],F_=[7.505,.36],U_=[7.91,.36],k_=[8.315,.36],O_=[8.72,.36],z_=[9.125,.565],B_=[9.735,.565],G_=[10.345,.565],H_=[10.955,.565],V_=[11.565,.565],W_=[12.175,.285],q_=[12.505,.354],X_=[12.904,.282],j_=[13.231,.324],K_=[13.6,.313],J_=[13.958,.451],Y_=[14.454,.685],Z_=[15.184,.285],$_=[15.514,.354],Q_=[15.913,.282],eM=[16.24,.324],tM=[16.609,.313],nM=[16.967,.451],iM=[17.463,.685],sM=[18.193,.285],rM=[18.523,.354],aM=[18.922,.282],oM=[19.249,.324],cM=[19.618,.313],lM=[19.976,.451],hM=[20.472,.685],uM=[21.202,.285],fM=[21.532,.354],dM=[21.931,.282],pM=[22.258,.324],mM=[22.627,.313],gM=[22.985,.451],bM=[23.481,.685],xM=[24.211,.285],vM=[24.541,.354],_M=[24.94,.282],MM=[25.267,.324],yM=[25.636,.313],SM=[25.994,.451],wM=[26.49,.685],EM=[27.22,.285],TM=[27.55,.354],AM=[27.949,.282],RM=[28.276,.324],PM=[28.645,.313],CM=[29.003,.451],LM=[29.499,.685],DM=[30.229,.345],NM=[30.619,.345],IM=[31.009,1.26],FM=[32.314,.949],UM=[33.308,.947],kM=[34.3,.949],OM=[35.294,.345],zM=[35.684,.345],BM=[36.074,1.26],GM=[37.379,.949],HM=[38.373,.947],VM=[39.365,.949],WM=[40.359,.345],qM=[40.749,.345],XM=[41.139,1.26],jM=[42.444,.949],KM=[43.438,.947],JM=[44.43,.949],YM=[45.424,1.622],ZM=[47.091,.379],$M=[47.515,.749],QM=[48.309,.467],ey=[48.821,.874],ty=[49.74,.782],ny=[50.567,1.244],iy=[51.856,1.135],sy=[53.036,.379],ry=[53.46,.749],ay=[54.254,.467],oy=[54.766,.874],cy=[55.685,.782],ly=[56.512,1.244],hy=[57.801,1.135],uy=[58.981,.379],fy=[59.405,.749],dy=[60.199,.467],py=[60.711,.874],my=[61.63,.782],gy=[62.457,1.244],by=[63.746,1.135],xy=[64.926,1.897],vy=[66.868,1.032],_y=[67.945,1.58],My=[69.57,1.692875],yy=[71.307875,2.058375],Sy={stone0:v_,stone1:__,stone2:M_,stone3:y_,stone4:S_,lino0:w_,lino1:E_,lino2:T_,lino3:A_,lino4:R_,hollow0:P_,hollow1:C_,hollow2:L_,hollow3:D_,hollow4:N_,tile0:I_,tile1:F_,tile2:U_,tile3:k_,tile4:O_,stair0:z_,stair1:B_,stair2:G_,stair3:H_,stair4:V_,sole0:W_,sleeve0:q_,rubber0:X_,splash0:j_,peel0:K_,skin0:J_,drag0:Y_,sole1:Z_,sleeve1:$_,rubber1:Q_,splash1:eM,peel1:tM,skin1:nM,drag1:iM,sole2:sM,sleeve2:rM,rubber2:aM,splash2:oM,peel2:cM,skin2:lM,drag2:hM,sole3:uM,sleeve3:fM,rubber3:dM,splash3:pM,peel3:mM,skin3:gM,drag3:bM,sole4:xM,sleeve4:vM,rubber4:_M,splash4:MM,peel4:yM,skin4:SM,drag4:wM,sole5:EM,sleeve5:TM,rubber5:AM,splash5:RM,peel5:PM,skin5:CM,drag5:LM,catch0:DM,return0:NM,openRail0:IM,openStop0:FM,closeRail0:UM,closeStop0:kM,catch1:OM,return1:zM,openRail1:BM,openStop1:GM,closeRail1:HM,closeStop1:VM,catch2:WM,return2:qM,openRail2:XM,openStop2:jM,closeRail2:KM,closeStop2:JM,fireRail:YM,breaker0:ZM,leaf0:$M,grip0:QM,caster0:ey,drip0:ty,pipe0:ny,drain0:iy,breaker1:sy,leaf1:ry,grip1:ay,caster1:oy,drip1:cy,pipe1:ly,drain1:hy,breaker2:uy,leaf2:fy,grip2:dy,caster2:py,drip2:my,pipe2:gy,drain2:by,meniscus:xy,curtain:vy,drawer:_y,beside:My,two:yy};function wy(s,e,t,n,i,r,a){const o=s.ear,l=(u,d,f=0,g=1,v=.51,p={})=>{s.sample(u,{pan:t,point:i,gain:n*d,delay:f,rate:g,send:v,...p})},c=(u,d=3)=>s.variant(u,d),h=(u=.055)=>1+(a()-.5)*u;switch(e){case"step":case"run":case"wet":case"landing":{const u=e==="run"||r?.run,d=r?.floor||Ed(o?.x??0,o?.z??3.61),{tail:f,kind:g}=d,v=r?.water??(e==="wet"?1:d.water),p=t<0?-1:1,m=p<0,b=(u?1.074:.958)*(m?.971:1.022)*h(.084),M=(u?.035:.057)+a()*.035+(m?.013:0),x=u?.138:.23,S=u?.772:g==="stair"?.599:.676,w=c(g,5);return l(w,S,0,b,f*.793,{color:g==="lino"?7990:13810}),f>=.83&&l(w,.067*f,.021+f*.013+a()*.004,b,.118,{pan:-.474*p,color:2450}),l(c("sole",6),u?.168:.211,M,b*h(.104),f*.587,{pan:t*.74}),v>.025?(l(c("splash",6),(.374+a()*.19)*v,.007+a()*.025,b*h(.251),f*.822,{pan:t*1.341}),l(c("peel",6),(.071+a()*.101)*v,x-.047+a()*.049,b*.798*h(.28),f*.487,{pan:t*1.72})):(r?.rubber||a()<(g==="lino"?.155:.037))&&g!=="stair"&&l(c("rubber",6),.046+a()*.057,M+.021,h(.27),f*.634),(u||a()>.492)&&l(c("sleeve",6),u?.113:.071,u?.051:.115,h(.17),.077,{pan:-t*1.434}),!0}case"plant":return l(c("sole",6),.298,0,.823*h(.095),.36),l(c("sleeve",6),.114,.055,.851*h(.17),.08,{pan:-t}),r?.water>.23&&l(c("peel",6),.161*r.water,.114,.923,.65),!0;case"palm":case"other":case"extraFoot":case"wetBehind":case"ceiling":{const u=e==="palm"||e==="ceiling",d=e==="extraFoot",f=e==="ceiling",g=(u?.967:d?.758:.852)*h(.204);return l(c("skin",6),u?.933:d?.845:.731,0,g,u?1.02:d?.457:1.25,{reflection:u?.083:.116,color:f?3470:10340}),(e==="wetBehind"||u||d)&&(l(c("splash",6),e==="wetBehind"?.734:f?.116:.214,.015,g*.929,.758),l(c("peel",6),u?.152:.243,u?.126:.175,g*.79,.513)),f?l(c("pipe"),.316,.019,1.24,1.5):d||u&&a()>.57?l(c("drag",6),d?.327:.127,.083,h(.22),.727):u||l(c("sole",6),.181,.074,.77*h(.314),.77),!0}case"door":case"shut":{if(i?.[1]===wi[1]){l("catch1",.719,0,.853,.754,{frame:!0}),l("return0",.518,.106,.813,.896,{frame:!0});for(const M of[-1,1]){const x=[wi[0]+.471*M,wi[1]+.056],S=[wi[0]+1.493*M,wi[1]+.056];l("fireRail",M===1?.343:.282,.19,M===1?1:1.013,.86,{point:x,frame:!0,track:{dx:1.023*M,dz:0,seconds:1.384,fire:!0}}),l("openStop"+(M>0?1:0),.716,1.574+(M>0?.027:0),.815,1.29,{point:S,frame:!0,reflection:.144})}return!0}const u=r?.door??(i?ei.slice(0,3).findIndex(M=>Math.abs(i[1]-M)<.1):0),d=Math.max(0,u),f=e==="door",g=f?"open":"close",v=[2.178,ei[d]-(f?0:1.705)],p=[2.178,ei[d]-(f?1.705:0)],m=f?1.245:.932,b={point:v,frame:!0};return l((f?"catch":"return")+d,f?.53:.39,0,h(.082),.661,b),l(g+"Rail"+d,f?.339:.409,.123,1,.701,{...b,track:{seconds:m-.123,dx:0,dz:f?-1.705:1.705}}),l(g+"Stop"+d,f?.839:1.104,m,h(.064),f?.821:1.191,{point:p,frame:!0,reflection:f?.113:.188}),f||l("return"+d,.144,m+.187,.879*h(.072),.761,{point:p,frame:!0}),!0}case"latchBack":return l("return"+(r?.door??1),.692,0,.827,.794,{frame:!0,reflection:.115}),!0;case"leaf":return l(c("leaf"),.42,0,h(.152),.168),!0;case"curtain":return l("curtain",.773,0,.968,.64),!0;case"drawer":return l("drawer",.66,0,1.073,.85),!0;case"drop":return l(c("drip"),.516,0,.861*h(.283),.946,{reflection:.115}),!0;case"pipe":return l(c("pipe"),.671,0,.821*h(.196),1.257,{reflection:.174}),!0;case"drain":return l(c("drain"),.753,0,.826*h(.176),1.132),!0;case"drag":return l(c("drag",6),.674,0,.839*h(.12),.768),!0;case"relay":return l(c("breaker"),.84,0,h(.149),1.145,{reflection:.141}),!0;case"chair":return l(c("caster"),1,0,.887*h(.115),1.074,{reflection:.173,track:r?.track}),!0;case"snare":return l(c("grip"),.821,0,.891*h(),.2),!1;case"silver":return l("meniscus",.698,.216,.913,.662),!1;case"rainShadow":return!0;case"two":return l("two",.621,0,.976,.514,{reflection:.078}),!0;case"beside":return l("beside",.676,0,.81,.064),!0;default:return!1}}const Ln=ni(459073);class ch{async load(){const e=async i=>{const r=await fetch(i);if(!r.ok)throw Error("音響ファイルが見つかりません");return new OfflineAudioContext(1,1024,32e3).decodeAudioData(await r.arrayBuffer())},[t,n]=await Promise.all([e("./ward.flac?v=12"),e("./afterhours.flac?v=21").catch(()=>e("./afterhours.flac?v=21").catch(()=>null))]);this.bank=t,this.after=n,this.last={},this.placed=new Set,this.field=new El,this.closeUntil=this.restUntil=0,this.refresh=-1}start(e,t=!1){if(this.ctx){this.volume(e,t),this.ctx.resume();return}const n=this.ctx=new AudioContext;n.resume(),this.out=n.createGain();const i=this.compressor=n.createDynamicsCompressor();i.threshold.value=-9.6,i.knee.value=9,i.ratio.value=8,i.attack.value=.003,i.release.value=.195;const r=n.createWaveShaper();r.curve=Float32Array.from({length:4097},(v,p)=>{const m=p/2048-1,b=Math.abs(m);return b<.57?m:Math.sign(m)*(.57+.316*Math.tanh((b-.57)*3.165))}),this.master=this.trim=n.createGain(),this.out.connect(i).connect(r).connect(this.trim).connect(n.destination),this.volume(e,t);const a=(v,p)=>{const m=n.createBuffer(2,Math.floor(n.sampleRate*v),n.sampleRate);for(let x=0;x<2;x++){let S=m.getChannelData(x),w=0,_=0;for(let y=0;y<S.length;y++){const A=y/n.sampleRate,E=Ln()*2-1;w+=.063*(E-w),_+=.37*(E-_),S[y]=Math.min(1,Math.max(0,A-.009)*55)*(.58*w*Math.exp(-6.92*A/v)+_*.23*Math.exp(-9.1*A/v)+.147*E*Math.exp(-13.3*A/v))}for(let y=0;y<p.length;y++)S[Math.floor((p[y]+x*.003*(y%2?1:-1))*n.sampleRate)]+=(y%2?-1:1)*4.4/(1+y*.42)}const b=n.createConvolver(),M=n.createGain();return b.buffer=m,b.connect(M).connect(this.out),[b,M]},[o,l]=a(3.82,[.016,.023,.048,.069,.101,.149,.213,.247,.366]),[c,h]=a(1.48,[.009,.018,.027,.039,.045,.063,.117]);this.reverb=n.createGain(),this.reverb.connect(o),this.reverb.connect(c),this.send=l,this.roomSend=h,l.gain.value=.5,h.gain.value=.144;const u=this.static=n.createBuffer(1,n.sampleRate*4,n.sampleRate),d=u.getChannelData(0);for(let v=0;v<u.length;v++)d[v]=2*Ln()-1;this.air=n.createGain(),this.air.gain.value=.069,this.air.connect(this.out);for(let v=0;v<4;v++){const p=n.createBufferSource();p.buffer=u,p.loop=!0,p.playbackRate.value=.183+Ln()*.86;const m=n.createBiquadFilter();m.type="bandpass",m.frequency.value=[130,381,890,2882][v],m.Q.value=1.73;const b=n.createGain();b.gain.value=[1.3,.62,.11,.057][v],p.connect(m).connect(b).connect(this.air),p.start(0,v*.97)}this.rain=n.createGain(),this.rain.gain.value=.012,this.rainFilter=n.createBiquadFilter(),this.rainFilter.frequency.value=13e3,this.rainFilter.Q.value=-3,this.rain.connect(this.rainFilter).connect(this.out);for(let v=0;v<3;v++){const p=n.createBufferSource(),m=n.createBiquadFilter(),b=n.createStereoPanner();p.buffer=u,p.loop=!0,p.playbackRate.value=.81+v*.077,m.type="bandpass",m.frequency.value=[970,2890,5232][v],m.Q.value=.68,b.pan.value=[-.46,.33,-.69][v],p.connect(m).connect(b).connect(this.rain),p.start(0,v*1.24)}this.hum=n.createGain(),this.hum.gain.value=.003,this.hum.connect(this.out);for(let v of[45.96,46.36,69.32,91.98,92.38,140.05,184.52,246.88]){const p=n.createOscillator();p.frequency.value=v,p.connect(this.hum),p.start()}this.buzz=n.createGain(),this.buzz.gain.value=.001,this.buzz.connect(this.out);for(const v of[99.81,100.17,200.12,398.7]){const p=n.createOscillator(),m=n.createGain();p.frequency.value=v,m.gain.value=100/v,p.connect(m).connect(this.buzz),p.start()}this.pipe=n.createGain(),this.pipe.gain.value=0,this.pipePan=n.createStereoPanner();const f=n.createBufferSource(),g=n.createBiquadFilter();f.buffer=u,f.loop=!0,f.playbackRate.value=.485,g.type="bandpass",g.frequency.value=591,g.Q.value=1.46,f.connect(g).connect(this.pipe).connect(this.pipePan).connect(this.out),f.start(),this.sources=[]}audition(e,t,n){this.endPreview();const i=new ch;i.bank=this.bank,i.after=this.after,i.placed=new Set,i.last={},i.field=new El,i.refresh=-1,i.closeUntil=i.restUntil=0,this.preview=i,i.done=n;try{i.start(e,t);const r=(o,l,c)=>{i.sample(i.after?"stone"+c:"step"+c,{pan:o*.731,delay:l,gain:.626,rate:1-c*.014,send:.714}),i.after&&i.sample("sole"+c,{pan:o*.611,delay:l+.086,gain:.26,send:.533})};if(r(-1,.15,1),r(1,.816,2),i.after){const o=(l,c,h,u,d=.621)=>i.sample(l,{delay:c,gain:h,pan:u,send:d});o("catch0",1.563,.508,.074),o("openRail0",1.686,.342,-.143),o("openStop0",2.808,.829,-.262,.831),o("return0",3.32,.387,-.239),o("closeRail0",3.443,.408,-.133),o("closeStop0",4.252,1.071,.082,1.161)}else i.sample("door0",{delay:1.563,gain:.81}),i.sample("shut0",{delay:3.32,gain:1.04});const a=i.ctx.createBufferSource();a.buffer=i.ctx.createBuffer(1,16,i.ctx.sampleRate),a.connect(i.out),a.onended=()=>{this.preview===i&&this.endPreview()},a.start(i.ctx.currentTime+5.79)}catch(r){throw this.endPreview(),r}}endPreview(){const e=this.preview;e&&(this.preview=null,e.stop(),e.ctx?.close().catch(()=>{}),e.done?.())}setPaused(e){this.ctx&&(e?this.ctx.suspend():this.ctx.resume())}volume(e,t=this.night){if(this.preview?.volume(e,t),this.night=!!t,!this.ctx)return;const n=this.ctx.currentTime,i=(a,o)=>{a.cancelScheduledValues(n),!this.initialized||this.ctx.state==="suspended"?a.setValueAtTime(o,n):a.setTargetAtTime(o,n,.022)},r=this.compressor;i(r.threshold,t?-19.5:-9.6),i(r.knee,t?13:9),i(r.ratio,t?12:8),i(r.attack,t?.001:.003),i(r.release,t?.244:.195),i(this.out.gain,.84*Math.max(0,Math.min(1,e))),i(this.trim.gain,t?.61:1),this.initialized=!0}tick(e,t,n,i){if(!this.ctx)return;const r=this.ctx.currentTime,a=this.ear!==i;if(this.ear=i,!a&&r-this.refresh<.026)return;this.refresh=r,this.field.update(i);const o=this.field.from,l=o>=7,c=o===6,h=[1,4,5].includes(o),u=i.director?.outage,d=u?Math.min(1,Math.max(0,(i.t-u.at-2)*.53)):0,f=r<this.closeUntil,g=i.ticket&&!i.lamp&&!i.end&&i.listener&&i.t-i.listener.lastMove>.39,v=r<this.restUntil?.27:f?.58:g?.438:1,p=.92+.08*Math.cos(i.t*.351),m=(b,M,x)=>b.setTargetAtTime(M,r,x);m(this.hum.gain,(.0026+.0032*t)*p*(1-d*.94)*v,.284),m(this.air.gain,(l?.046:h?.017:.022)*(1-d*.83)*v,.226),m(this.send.gain,l?o===12?.691:.55:c?.427:h?.116:.218,.164),m(this.roomSend.gain,l?.115:c?.641:h?.313:.536,.178),m(this.rain.gain,(n<2?.011-.0026*n:.0037+Math.max(0,(n-16)*.00157))*v,.272),m(this.rainFilter.frequency,(f?1190:h?4620:12300)*(1-.6*d),f?.069:.422),m(this.buzz.gain,v*(d>.64?16e-5:.0016)*(1-.63*e),.119),m(this.pipe.gain,v*(c?.0092:o===0?.0041:8e-5),.46),m(this.pipePan.pan,Math.max(-.83,Math.min(.83,((c?16.8:8.9)-n)*Math.cos(i.yaw)*.26-((c?-30.2:-9.7)-i.z)*Math.sin(i.yaw)*.26)),.104);for(const b of this.placed){if(r>b.end+.06){this.placed.delete(b);continue}r+.07>=b.start&&this.spatial(b)}}spatial(e){if(!this.ear)return;const{yaw:t}=this.ear,n=this.ctx.currentTime;let[i,r]=e.point;if(e.track){const b=Math.max(0,Math.min(1,(n-e.start)/e.track.seconds)),M=e.track.fire?b*b*(3-2*b):b*b*(2.4-1.4*b);i+=e.track.dx*M,r+=e.track.dz*M}const{dx:a,dz:o,d:l,leak:c,bends:h}=this.field.path(i,r,e.frame),u=Math.max(.53,Math.hypot(a,o)),d=Math.max(0,(Math.sin(t)*a+Math.cos(t)*o)/u),f=(a*Math.cos(t)-o*Math.sin(t))/u,g=(b,M)=>{e.live?b.setTargetAtTime(M,n,.043):b.setValueAtTime(M,n)};g(e.pan.pan,.837*f);const v=(e.color||16300)*(1-.469*d)*Math.pow(c,1.28)/(1+.076*l+.151*h);g(e.lp.frequency,Math.max(e.guide?3130:480,v));const p=Math.min(1.06,(e.bell?2.52:2.65)/(l*.584+1)),m=Math.max(e.guide?.557:0,p*c);g(e.direct.gain,m*(1-.12*d)),g(e.wet.gain,e.send*Math.min(1,Math.sqrt(m))*(h?.89:1)),e.left&&(g(e.left.delayTime,61e-5*Math.max(0,f)),g(e.right.delayTime,61e-5*Math.max(0,-f))),e.echo&&(g(e.echo.delayTime,.017+Math.min(.076,l/342)+h*.003),g(e.wall.gain,e.reflection*p*c),g(e.opposite.pan,Math.max(-.83,Math.min(.83,-.71*f-.193)))),e.live=!0}variant(e,t){let n=Math.floor(Ln()*(t-1));return this.last[e]===void 0?n=Math.floor(Ln()*t):n>=this.last[e]&&n++,this.last[e]=n,e+n}sample(e,{gain:t=1,rate:n=1,pan:i=0,delay:r=0,send:a=.5,point:o=null,bell:l=!1,guide:c=!1,frame:h=!1,track:u=null,reflection:d=0,color:f=0}={}){const g=Sy[e],v=g?this.after:this.bank;if(!v||t<=1e-4)return;const p=this.ctx,m=p.currentTime,[b,M]=g||x_[e],x=p.createBufferSource(),S=p.createGain(),w=p.createStereoPanner();x.buffer=v,x.playbackRate.value=n,S.gain.value=t,w.pan.value=Math.min(1,Math.max(-1,i));const _=p.createGain(),y=p.createGain(),A=p.createBiquadFilter();_.gain.value=a,A.type="lowpass",A.frequency.value=f||13900,A.Q.value=-3,x.connect(S).connect(A).connect(w),w.connect(_).connect(this.reverb);const E=m+r+(o&&this.ear?Math.min(.107,Math.hypot(this.ear.x-o[0],this.ear.z-o[1])/343):0);let T;if(o){T={point:o,pan:w,direct:y,lp:A,wet:_,send:a,bell:l,guide:c,frame:h,track:u,reflection:d,color:f,start:E,end:E+M/n};const L=p.createChannelSplitter(2),H=p.createChannelMerger(2);if(T.left=p.createDelay(.001),T.right=p.createDelay(.001),w.connect(L),L.connect(T.left,0),L.connect(T.right,1),T.left.connect(H,0,0),T.right.connect(H,0,1),H.connect(y).connect(this.out),d){T.echo=p.createDelay(.19),T.wall=p.createGain();const D=T.opposite=p.createStereoPanner(),X=p.createBiquadFilter();X.type="lowpass",X.frequency.value=3850,D.pan.value=-.52,A.connect(T.echo).connect(X).connect(T.wall).connect(D).connect(this.out)}this.placed.add(T),this.spatial(T)}else w.connect(this.out);x.start(E,b,M),this.sources.push(x),x.onended=()=>{this.placed.delete(T),this.sources=this.sources.filter(L=>L!==x)}}foley(e,t,n,i,r){if(!this.bank)return!1;if(e==="guide"){const u=r.target;return u==="stairs"?(this.sample(this.after?"return1":"switch",{point:i,guide:!0,delay:.123,gain:.62,send:.864,reflection:.128}),this.sample(this.after?"catch2":"switch",{point:i,guide:!0,delay:.683,gain:.526,rate:.864,send:1.1})):u==="desk"?this.sample(this.variant("ring",4),{point:i,guide:!0,delay:.119,gain:.852,send:.694,reflection:.116}):(this.sample(u,{point:i,guide:!0,delay:.153,gain:.596,send:.894,reflection:.136}),this.sample(u,{point:i,guide:!0,delay:1.363,gain:.426,send:1.032})),!0}if(this.after&&wy(this,e,t,n,i,r,Ln))return!0;if(!this.after){const u={wetBehind:"wet",extraFoot:"other",ceiling:"knock",plant:"cloth",leaf:"cloth",curtain:"cloth",drawer:"tray",latchBack:"switch",drag:"gown",beside:"breath",two:"call1"};u[e]&&(e=u[e],n*=.77)}let a=e,o=1,l=.974+Ln()*.046,c=.5;const h=(u,d)=>this.variant(u,d);switch(e){case"step":case"other":case"wet":case"run":a=h(e==="run"?"step":e,5),l*=e==="run"?1.043:e==="other"?.787:.936,o=e==="run"?.87:e==="other"?.77:.741,c=e==="other"?1.61:.71;break;case"ring":a=h("ring",4),l=.998+Ln()*.004,o=1.94,c=.919;break;case"lift":case"cradle":o=e==="lift"?.57:.796,l=.937,c=.708;break;case"welcome":case"last":o=.438,l=1,c=.74;break;case"answer":case"leave":o=.573,l=1,c=.395;break;case"glassTap":a="knock0",l=1,o=.978,c=1.362;break;case"knock":a=h("knock",3),o=1.04,c=1.43;break;case"door":case"shut":a=h(e,2),o=e==="door"?.879:1.14,l=1,c=e==="door"?.861:1.331;break;case"slam":a=h("hit",5),o=1.04,c=1.62;break;case"breath":case"exhale":a=h(e,8),o=e==="breath"?.362:.467,c=.138,l*=.899+n*.217;break;case"palm":a=h("wet",5),l=.662+Ln()*.175,o=.937,c=1.21;break;case"switch":a="switch",l=.79+Ln()*.193,o=.881,c=1.221;break;case"click":a="switch",o=.49;break;case"cloth":case"gown":o=.57;break;case"call":a="call0",o=.46,c=1.25;break;case"call0":case"call1":case"call2":o=.47,c=1.54;break;case"tray":a=h("tray",3),o=.91,c=1.29;break;default:return!1}return this.sample(a,{gain:o*n,pan:t,rate:l,send:c,point:i,bell:e==="ring",reflection:e==="ring"?.158:e==="knock"?.118:0}),!0}emit(e,t,n,i,r,a=0,o=0,l=.008,c="sine",h=1){if(!this.ctx)return;const u=this.ctx,d=u.currentTime+a,f=e?u.createBufferSource():u.createOscillator(),g=u.createGain(),v=u.createStereoPanner();let p;if(e){f.buffer=this.static,f.loop=!0;const m=u.createBiquadFilter();m.type="bandpass",m.Q.value=h,f.connect(m).connect(g),p=m.frequency}else f.type=c,f.connect(g),p=f.frequency;p.setValueAtTime(t,d),p.exponentialRampToValueAtTime(n,d+i),g.gain.setValueAtTime(1e-5,d),g.gain.linearRampToValueAtTime(r,d+l),g.gain.exponentialRampToValueAtTime(1e-5,d+i+l),v.pan.value=Math.max(-1,Math.min(o,1)),g.connect(v),v.connect(this.out),v.connect(this.reverb),e?f.start(d,Ln()*3):f.start(d),f.stop(d+i+l+.03),this.sources.push(f),f.onended=()=>{this.sources=this.sources.filter(m=>m!==f)}}stop(){for(let e of this.sources||[])try{e.stop()}catch{}this.ear=null,this.placed?.clear(),this.closeUntil=this.restUntil=0,this.refresh=-1}tone(...e){this.emit(!1,...e)}hiss(...e){this.emit(!0,...e)}play(e,t=0,n=1,i,r){if(!this.ctx)return;const a=this.ctx.currentTime;if(["guide","beside","rainShadow","snare","ring","two","welcome","last","leave","answer","scream"].includes(e)&&(this.restUntil=Math.max(this.restUntil,a+(e==="ring"?1.46:e==="rainShadow"?1.28:2.27))),(e==="rainShadow"||e==="beside")&&(this.closeUntil=a+(e==="beside"?2.165:1.24)),this.foley(e,t,n,i,r))return;const o=(c,h,u,d,f=0,g=t,v,p)=>this.hiss(c,h,u,d*n,f,g,v,"",p),l=(c,h,u,d,f=0,g=t,v,p)=>this.tone(c,h,u,d*n,f,g,v,p);switch(e){case"relay":o(727,111,.189,.51),l(207,88,.164,.103,0,t,.007,"triangle"),o(5258,1941,.092,.32,.039,t,.002,2);break;case"snare":this.foley("palm",t,.61*n),this.foley("cloth",-t,.56*n),l(127,33,1.047,.535),o(1541,227,.746,.64,.011),o(463,190,1.17,.39,.099,-t,.027),l(208,47,.383,.186,.041,t,.006,"triangle");break;case"scrape":for(let c=0;c<4;c++)o(2301+c*321,667+c*69,.564,.159,.078*c,t-.04*c,.044,6),l(533+c*87,358+c*19,.557,.029,.091*c,t,.098,"triangle");break;case"silver":for(let c=0;c<4;c++)l(2386+c*1.42,1137+c*3.17,2.27,.015,.047*c,t+c*.08,.53),o(379+c*542,2620+c*44,1.513,.152,.23*c,t-c*.147,.386,5);l(72,100,2.694,.147,.117,t,.718);break;case"fuse":o(8022,528,1.256,.196),l(103,44,1.739,.177,0,t,.016,"triangle"),l(61.2,40,1.149,.162,.109);break;case"snow":o(6494,944,2.576,.276,.087,-.183,.226,.38),o(5494,4471,1.357,.139,1.014,.142,.37,.7),l(59.96,57,2.885,.12,.214,t,.161,"triangle");for(let c=0;c<8;c++)o(4768,1094,.091,.128,.948+.062*c,t);break;case"line":for(let c=0;c<2;c++){const h=.408*c;l(400,400,.434,.083,h),l(455,455,.467,.068,h+.016),o(1174,884,.42,.121,h+.035,t,.011)}o(2496,1784,1.276,.177,.933,-t,.039);break;case"chair":for(let c=0;c<16;c++)o(431,217,.164,.341,.068*c,t-c*.054),c%4===0&&l(991,1503,.276,.024,.062*c,t,.03,"triangle");break;case"shock":l(131,24,2.17,.613),o(899,92,1.903,.97);for(let c=0;c<8;c++)l(212+c*41,97+c*11,1.9,.06,.01*c,t,.008,"sawtooth");o(3919,1466,1.229,.195,.036);break;case"scream":this.play("shock",t,n);for(let c=0;c<7;c++)l(463+c*38,981+9*c,.993,.062,.056,t,.11,"triangle");o(2688,918,1.7,.729,.028,t,.124,3.06),o(700,1461,2,.715,.034,t,.13,4);break;case"light":l(75,36,1.538,.316),o(434,163,1.236,.369);for(let c=0;c<5;c++)o(3187,406,.066,.176,.073*c);break;case"thunder":for(let c=0;c<13;c++)o(81+Ln()*122,42,2.8+Ln(),.51-c*.027,c*.193,t+.031*c,.16),o(420+Ln()*211,123,1.42,.076,c*.274,t,.18);break;case"drop":l(816,1590,.18,.071),l(921,1198,.48,.032,.015);break;case"whisper":o(843,2255,1.47,.229,0,t,.31),o(3588,1062,.876,.145,.25,t,.08);break;case"bow":for(let c=0;c<7;c++)l(130+c*1.8,288-c*13,4.4,.034,c*.02,t,.73,"triangle");break;case"beat":l(69,34,.362,.22),l(56,37,.426,.169,.173);break;case"done":l(739,739,1.279,.067),l(493,493,1.668,.061,.248);break;case"piano":for(let c=0;c<4;c++)for(let h of[1,2,3.001]){let u=[246.93,369.99,349.23,164.82][c]*h;l(u,u-.97,3.818,.093/h,.56*c)}break}}voice(e,t=0){this.play(e,t,1,["welcome","last"].includes(e)?[1.924,2.695]:null)}}const Ya=s=>40+14*s,Vi=s=>350+10*s,pa=s=>String(s).padStart(2,"0"),Rc=s=>s.toLocaleString("ja-JP");function Ey(s){const e=r=>{const a=r<3?2.22:14.2,o=r<3?10.62:22.2,l=r<3?-2-10*r:ds[r-3],c=r<3?l-8:ds[r-2],h=Ya(a),u=(o-a)*14,d=Vi(c),f=Vi((c+l)/2),g=r<3&&!s.off[r],v=On.flatMap((m,b)=>m.room===r?[s.collected(b)]:[]),p=r===3?"ナース|ステーション":r===1?"４０２号室":Uo[r];return`<g class="${s.room===r?"is-here":""}">
    <rect x="${h}" y="${d}" width="${u}" height="${(l-c)*10}" class="cell"/>
    <path d="M${h},${Vi(ei[r])-8.4}v16.8" class="gap"/>
    <path d="M${h},${Vi(ei[r])-8.4}h7m-7 16.8h7" class="jamb"/>
    <text x="${h+u*.53}" y="${f-(r===3?8:0)}">${p.replace("|",'<tspan x="'+(h+u*.53)+'" dy="15">')}</text>
    ${r<3?`<circle class="${g?"alert":"quiet"}" cx="${h+14}" cy="${Vi(ei[r])}" r="5"/>`:""}
    ${v.map((m,b)=>`<path transform="translate(${h+u-14-b*10} ${d+11})" d="M-3 -3H3V3H-3Z" class="${m?"filed":"missing"}"/>`).join("")}
   </g>`.replace("</text>",r===3?"</tspan></text>":"</text>")},t=Ya(s.x),n=Vi(s.z);let i="";if(s.found>=2){const r=Math.max(.83,10.9-s.found*.957-Math.min(6,s.maps)*.415);let a=s.x+Math.sin(s.yaw)*r,o=s.z+Math.cos(s.yaw)*r;r>3.4&&(a=s.x>10.62?12.39:0,o=s.z+(s.z<-15?1:-1)*r),a=Math.max(-1.39,Math.min(21.27,a)),o=Math.max(-31.58,Math.min(5,o));const l=Ya(a),c=Vi(o),h=5.84;i=`<g class="echo" transform="translate(${l} ${c}) rotate(${90+Math.atan2(10*(s.z-o),14*(s.x-a))*57.296})">
      <path d="M0 -10L6 6 0 3 -6 7Z M1 -8L7 7 -1 4 -6 6Z"/>
      <circle r="${h+5.5}" stroke-dasharray="23 6 34 6" stroke-width="1.6"/>
      <circle r="${h+4.6}" stroke-width=".65" cx=".6" cy="1.1"/>
    </g>`}return`<svg class="plan" viewBox="0 0 365 424" role="img" aria-label="東病棟四階の案内図。現在地は${ah(s.x,s.z,s.room)}">
  <defs><pattern id="rule" width="14" height="10" patternUnits="userSpaceOnUse"><path d="M14 0H0V10" stroke="#385653" opacity=".14" stroke-width=".85" fill="none"/></pattern></defs>
  <rect width="365" height="424" fill="url(#rule)"/>
  <g class="walls">
    <rect x="9" y="26" width="62" height="382" class="path"/>
    <rect x="189" y="26" width="50" height="342" class="path"/>
    ${or.map(r=>`<path class="passage" d="M66 ${Vi(r)}h129"/>`).join("")}
    ${[0,1,2,3,4,5,6].map(e).join("")}
    ${ko.map(([r,a])=>`<path d="M${Ya(r)-12} ${Vi(a)}h24" class="gap"/>`).join("")}
    <path d="M71.5 50H189M71.5 350H189" class="jamb"/>
    <path d="M310 26h32" class="gap"/>
  </g>
  <g class="route">
    <path d="M207 323l7 -8 7 8M207 222l7 -8 7 8M207 113l7 -8 7 8M233 56h34m-9 -6 9 6 -9 6M325 47V20m-6 8 6 -8 6 8"/>
    <text x="285" y="17">非常階段</text>
    <text transform="translate(40 186) rotate(90)">東　病　棟</text>
    <text transform="translate(215 170) rotate(90)">職 員 回 廊</text>
    <text x="130" y="42">北渡り廊下</text><text x="130" y="244">中央渡り廊下</text><text x="130" y="344">南渡り廊下</text>
    <path d="M62 384h33"/><circle cx="62" cy="384" r="5" class="${s.count===3&&!s.cleared?"alert":"filed"}"/>
    <text x="140" y="389">夜間受付</text>
  </g>
  <g class="north"><path d="M320 369l6 21 -6 -3 -6 3Z"/><text x="320" y="405">N</text></g>
  ${i}
  <g id="position" transform="translate(${t} ${n}) rotate(${-s.yaw*57.29578})">
   <circle fill="#f8f1df" stroke="#196c5b" r="10.6" stroke-width="1.3"/>
   <path fill="#106253" d="M0 -10 L6 6 0 3 -6 6Z"/>
  </g>
 </svg>`}function Ty(s){const e=s.found,t=[0,3,1,4,2,5,6,7,8,9].map(n=>{const i=On[n],r=s.collected(n),a=["処置室","４０２","Ｘ線室","詰所","カルテ庫","談話室","水治療室"][i.room];return`<button class="entry ${r?"collected":""} ${s.room===i.room?"present":""}" ${r?'data-do="'+i.id+'"':"disabled"}>
    <b>${pa(n+1)}</b><span>${a}</span><em>${i.photo!=null?"写":"録"}</em>
    <span>${r?i.name:i.hint}</span><i>${r?"›":"　"}</i></button>`}).join("");return`<small>市立夕凪病院　／　東病棟　　　４Ｆ</small>
 <h2 id="h">四階案内図<span>${ah(s.x,s.z,s.room)}</span></h2>
 <div class="folio">
   <div class="plot">${Ey(s)}
     <div class="legend"><span>▲ 現在地</span><span>● 呼出中</span><span>■ 回収済み</span></div>
   </div>
   <div class="index">
    <div class="direction">${s.objective()}</div>
    <div class="tally">遺留品　<output>${pa(e)} / ${gs}</output>　<small>任意</small><b>１点につき ＋500</b></div>
    ${t}
    <div class="undertext">${e>=2?"「 "+_3(e).split("").join("　")+" 」":s.ticket?"写真と記録は、ここで読み返せます。":"受付にて面会票をお受け取りください。"}</div>
   </div>
 </div>
 <div class="footnote"><span>呼出３件を止め、面会票を受付に返すと、水治療室の非常口から脱出できます。<br>遺留品は集めるほど怪異が強まり、退館時の評価が上がります。</span>
 <button class="affirm" data-do="close">院内図を閉じる</button></div>`}function Ay({mask:s,count:e,altered:t}){const n=On.map((i,r)=>{const a=s&1<<r,o=a&&i.photo!=null&&t&1<<r?"二重露光":"";return'<button class="entry '+(a?"collected":"")+'" '+(a?'data-do="'+i.id+'"':"disabled")+"><b>"+pa(r+1)+"</b><em>"+(i.photo!=null?"写":"録")+"</em><span>"+(a?i.name:"未回収")+"</span><span>"+(o||Uo[i.room])+"</span><i>"+(a?"›":"")+"</i></button>"}).join("");return'<small>市立夕凪病院　／　保管台帳</small><h2 id="h">持ち帰った遺留品　'+e+" / "+gs+"</h2>"+n+'<div class="instruction">脱出したときに持ち帰った品です。<br>記録はこのブラウザに残ります。次の探索で回収した分だけが、その回の成績に加算されます。</div><div class="line"><button data-do="close" class="affirm">タイトルへ</button></div>'}function Ry(s,e,t,n){const i=On.indexOf(e),r=e.photo!=null,a=t==="collection"?!!(n.altered&1<<i):s.found>=5&&(s.found>=8||s.sequence.indexOf(i)<s.found-1),o=`<small>遺留品　№ ${pa(i+1)}　／　${Uo[e.room]}</small><h2 id="h">${e.name}</h2>`,l=`<div class="line">${r?'<button data-do="flip">裏を見る</button>':""}${r&&a?'<button data-do="examine">元の写真</button>':""}<button class="affirm" data-do="close">${t==="collection"?"台帳に戻る":t==="map"?"院内図に戻る":r?"写真をしまう":"記録をしまう"}</button></div>`,c=a?`<p class="new-ink">${e.changed}</p>`:"";if(!r)return o+`<div class="stamp">${e.date}</div><p>${e.text}</p>`+c+l;const h="./evidence-"+e.photo+"a.webp",u="./evidence-"+e.photo+"b.webp";return o+`<div class="instant">
   <div class="exposure">
    <img src="${h}" width="896" height="794" alt="${e.name}">
    ${a?`<img class="intruder" src="${u}" width="896" height="794" alt="${e.changed}">`:""}
   </div>
   <div class="reverse" hidden><p>${e.text}</p>${c}</div>
   <div class="caption">${e.date}</div>
 </div>`+l}function Py(s,e){const t=M3(s),n=s.end==="release",i=e.logEnding(s.end,t.score),r=n?"門を出るまで、右手に重みがあった。<br>朝日に透かすと、赤い識別帯は空っぽだった。":"非常階段を駆け下り、雨の中へ飛び出した。<br>家に着くと、留守番電話のランプが点いていた。",a=n?t.n===gs?"「ぜんぶ、覚えていてくれたんですね」":"帰り道の足音は、私の分だけ。":"「四〇二です。いま、玄関にいます」";return`<small>市立夕凪病院　東病棟　／　面会票（控え）</small>
 <h2 id="h">脱出　<span>結末　${n?"弐　退院":"壱　退館"}</span></h2>
 <p class="epilogue">${r}</p><p class="new-ink">${a}</p>
 <section class="result">
  <div class="score"><small>調査成績</small><output>${Rc(t.score)}</output><small> 点</small><em>${t.grade}</em></div>
  <dl>
   <dt>呼出停止　${s.count}／3　・　脱出</dt><dd>5,000 点</dd>
   <dt>遺留品　${t.n}／10　×　500 点</dt><dd>＋${Rc(500*t.n)} 点</dd>
   <dt>写真　${t.photos}／5　　記録　${t.n-t.photos}／5</dt><dd>怪異　${t.seen} 種</dd>
  </dl>
  <div class="time"><span>滞在時間　${Math.floor(t.seconds/60)}分${pa(t.seconds%60)}秒</span>自己最高　${Rc(i)} 点</div>
 </section>
 <div class="line"><button data-do="title">タイトルへ</button><button data-do="again" class="affirm">もう一度</button></div>`}const Tn=s=>document.querySelector(s),Ts=(s,e)=>"<small>"+s+'</small><h2 id="h">'+e+"</h2>",jn=(s,e,t="")=>'<button type="button" data-do="'+s+'" class="'+t+'">'+e+"</button>",Ys=(...s)=>'<div class="line">'+s.join("")+"</div>",Za=(s="閉じる")=>jn("close",s,"affirm"),Cy='<button class="x" aria-label="閉じる" data-do="close">×</button>';class Ly{constructor(e){this.host=e,this.panel=Tn("#panel"),this.panel.addEventListener("click",t=>{const n=t.target.closest("button");n&&!n.disabled&&this.press(n.dataset.do)}),this.panel.addEventListener("input",t=>{const n=t.target;n.name&&(e.opts[n.name]=n.type==="checkbox"?n.checked:+n.value,e.configure(n.name),n.name==="vol"&&(this.panel.querySelector("#volume-value").textContent=n.value+"%",this.panel.querySelector("[data-do=audition]").disabled=Number(n.value)===0&&!e.sound.preview))}),this.timers=[]}clean(){this.host.sound.endPreview(),this.timers.forEach(clearTimeout),this.timers.length=0}later(e,t){this.timers.push(setTimeout(t,e))}set(e,t="",n=!0){this.panel.className=t,this.panel.innerHTML=(n?Cy:"")+e,this.panel.focus({preventScroll:!0}),Tn("#shade").scrollTop=0}show(e,t){this.clean(),this.busy=!1,this.id=e,this.back=t;const n=this.host.game;if(e==="pause"||e==="settings"){const{vol:i,night:r,sens:a,q:o,motion:l,flicker:c}=this.host.opts,h=(f,g)=>'<label class="opt">'+f+g+"</label>",u=(f,g,v,p)=>'<input type="range" name="'+f+'" min="'+v+'" max="'+p+'" value="'+g+'">',d=(f,g)=>'<input type="checkbox" name="'+f+'" '+(g?"checked":"")+">";this.set(Ts("夕凪病院　／　東病棟　４階",e==="pause"?"一時停止":"操作・設定")+'<p class="info">'+(this.host.touch?"左でスライドして歩く。大きく倒すと走ります。右をなぞって視点を動かし、丸いボタンで調べます。":"WASD で移動、Shift で走る。マウスまたは矢印キーで視点を動かす。E またはクリックで調べる。<br>F  懐中電灯　 M  院内図　 Esc  一時停止")+'<br>ライトを消して立ち止まると、目的地の音が聞こえます。</p><section class="sound-test" aria-label="音響設定">'+h('音量　<span id="volume-value">'+i+"%</span>",u("vol",i,0,100))+'<div class="audition"><button type="button" data-do="audition" aria-pressed="false" '+(i===0?"disabled":"")+">試聴する</button><span>左の足音　右の足音　引き戸</span></div>"+h("深夜モード　大きな音を抑える",d("night",r))+"</section>"+h("視点の感度",u("sens",a,24,175))+h("画質",'<select name="q">'+["軽量","標準","高精細"].map((f,g)=>'<option value="'+g+'" '+(g===o?"selected":"")+">"+f+"</option>").join("")+"</select>")+h("光の点滅",d("flicker",c))+h("カメラの揺れ",d("motion",l))+(e==="pause"?Ys(jn("quit","最初に戻る"),Za("再開する")):Ys(Za("決定")))+'<div class="credits">XenithONE　/　Three.js　/　Ghost · Tripo Studio MCP<br> Voice · HTS Voice Mei (MMDAgent)　<a href="./LICENSES.txt" target="_blank" rel="noopener">ライセンス</a>　　 v2.1</div>',"preferences")}else if(e==="quit")this.set(Ts("夜間受付","面会を中断しますか")+"<p>今回の探索の進行状況は失われます。</p>"+Ys(jn("title","タイトルへ"),Za("続ける")));else if(e==="collection")this.set(Ay(this.host.collection),"sheet collection");else if(e==="map")t==="play"&&n.found>=2&&(n.maps++,(n.maps===1||n.found>=8)&&(n.noise("cloth",.38,.471),n.noise("other",-.697,.427)),n.encounters.add("もう一つの現在地")),this.set(Ty(n),"sheet atlas");else if(e.startsWith("find")){const i=On[Pi.get(e)];this.set(Ry(n,i,t,this.host.collection),"sheet "+(i.photo!=null?"photograph":"slip")),t!=="collection"&&this.panel.querySelector(".intruder")&&(n.encounters.add("写り込む患者"),this.later(1043,()=>n.noise("glassTap",.623,.367)))}else if(e.startsWith("note")){const i=Tl[+e.slice(-1)];this.set(Ts("市立夕凪病院　医事課　　№ 04-0"+(+e.slice(-1)+1),i[0])+'<div class="stamp">'+i[1]+"</div><p>"+i[2]+'</p><p class="pen">'+i[3]+"</p>"+Ys(Za(t==="collection"?"台帳に戻る":t==="map"?"院内図に戻る":"記録をしまう")),"sheet")}else if(e==="pulse")this.set(Ts("処置室　　親機 01","呼出停止　／　点灯試験")+'<p>ランプが光った順に、四回押してください。</p><div class="pads" id="tones">'+["Ⅰ","Ⅱ","Ⅲ"].map((i,r)=>jn("k"+r,i)).join("")+'</div><div id="readout">· · · ·</div><p role="status" id="notice"></p>'+Ys(jn("play","もう一度見る"),jn("help","ヒント"))),this.pattern=[2,0,1,0],this.playPattern();else if(e==="code")this.code="",this.set(Ts("四〇二号室　　親機 02","呼出停止　／　暗証照合")+'<p>入院月日を四桁で入力してください。</p><div id="readout">_ _ _ _</div><div class="pads">'+"123456789C0⌫".split("").map(i=>jn("k"+i,i)).join("")+'</div><p role="status" id="notice">'+(n.papers[1]?Tl[1][1]+"　／　月と日を二桁ずつ":"中央のベッドの札に、入院月日がある。")+"</p>","code");else if(e==="film")this.tiles=[2,4,0,5,1,3],this.choice=-1,this.help=!1,this.set(Ts("放射線科　　撮影 № 03","胸部写真を復元する")+'<p>二枚選ぶと入れ替わる。肩が上、横隔膜が下。</p><div id="tiles">'+this.tiles.map((i,r)=>jn("k"+r,"")).join("")+'</div><p id="notice" role="status"></p>'+Ys(jn("help","裏番号を見る")),"film"),this.paint();else if(e==="choice"){const i=n.papers.filter(Boolean).length;this.set(Ts("四〇二号室　／　夜間受付","面会票の返却")+'<div class="stamp">面会者　　二 名</div><p>「お連れの方は、もうお帰りですか」</p><div class="instruction">非常口は水治療室にあります。今からでも脱出できます。<br>呼出３室の記録　'+i+" / 3　　遺留品　"+n.found+" / 10</div>"+jn("alone","一人で帰る","full "+(i<3?"affirm":""))+(i===3?jn("both","３室の記録を渡し、二人で帰る","full affirm"):"")+jn("back","もう少し探索する","full"),"sheet choice",!1)}else e==="end"&&this.set(Py(n,this.host),"sheet discharge",!1)}playPattern(){this.clean(),this.answer=[],this.busy=!0;const e=[...Tn("#tones").children];Tn("#readout").textContent="· · · ·",Tn("#notice").textContent="点灯中…",e.forEach(t=>{t.disabled=!0,t.classList.remove("lit")}),this.pattern.forEach((t,n)=>{this.later(340+n*610,()=>{e[t].classList.add("lit"),this.tone(t)}),this.later(765+n*610,()=>e[t].classList.remove("lit"))}),this.later(2720,()=>{this.busy=!1,e.forEach(t=>t.disabled=!1),Tn("#notice").textContent="光った順に押す。"})}tone(e){const t=[330,440,659][e];this.host.sound.tone(t,t,.33,.13,0,(e-1)*.4)}paint(){let e=0;this.tiles.forEach((t,n)=>{let i=Tn("#tiles").children[n];i.style.backgroundPosition=t%2*33.3333+"% "+Math.floor(t/2)*50+"%",i.setAttribute("aria-label","位置 "+(n+1)+"　裏番号 "+(t+1)),i.classList.toggle("chosen",this.choice===n),i.innerHTML=this.help?"<i>"+(t+1)+"</i>":"",t===n&&e++}),Tn("#notice").textContent=this.help?"左上から横に 1、2、次の段が 3、4、下が 5、6。":"合っている断片　"+e+" / 6",e===6&&(this.busy=!0,Tn("#notice").textContent="復元完了",this.later(510,()=>this.host.solve("film")))}press(e){const t=this.host,n=t.game,i=this.id;if(!(this.busy&&["pulse","film"].includes(i)&&e.startsWith("k"))){if(e==="audition"){const r=this.panel.querySelector("[data-do=audition]");if(t.sound.preview){t.sound.endPreview();return}const a=()=>{r.textContent="試聴する",r.setAttribute("aria-pressed","false"),r.disabled=t.opts.vol===0};r.textContent="停止する",r.setAttribute("aria-pressed","true");try{t.sound.audition(t.opts.vol*.01,t.opts.night,a)}catch{a(),r.parentNode.querySelector("span").textContent="音声を再生できませんでした"}return}if(e==="close"){if(i==="choice"||i==="end")return;i==="quit"?t.open("pause"):["map","collection"].includes(this.back)&&Pi.has(i)?t.open(this.back):t.close()}else if(e==="title")t.title();else if(e==="again")t.begin();else if(e==="quit"||Pi.has(e))t.open(e);else if(e==="flip"&&i.startsWith("find")){const r=this.panel.querySelector(".exposure"),a=this.panel.querySelector(".reverse");r.hidden=!r.hidden,a.hidden=!r.hidden,this.panel.querySelector("[data-do=flip]").textContent=r.hidden?"表を見る":"裏を見る";const o=this.panel.querySelector("[data-do=examine]");o&&(o.disabled=r.hidden),this.back!=="collection"&&n.noise("leaf",-.19,.721)}else if(e==="examine"){const r=this.panel.querySelector(".intruder");r.style.animation="none",r.hidden=!r.hidden,this.panel.querySelector("[data-do=examine]").textContent=r.hidden?"今の写真":"元の写真"}else if(e==="back")n.end="",t.close(),n.msg(n.cleared?"非常口へは、水治療室から。":"面会票を返せば、水治療室の非常口から出られる。");else if(e==="both"||e==="alone")n.authorise(e==="both"),t.close();else if(i==="pulse"){if(e==="play"&&this.playPattern(),e==="help"&&(Tn("#notice").textContent="点灯順　Ⅲ　Ⅰ　Ⅱ　Ⅰ"),!e.startsWith("k"))return;let r=+e[1];this.answer.push(r),this.tone(r),Tn("#readout").textContent=this.answer.map(a=>["Ⅰ","Ⅱ","Ⅲ"][a]).join(" "),this.answer.length===4&&(this.answer.join("")===this.pattern.join("")?t.solve(i):(this.answer=[],Tn("#notice").textContent="応答なし。もう一度、最初から。",n.noise("click")))}else if(i==="code"){const r=e.slice(1);if(r==="C")this.code="";else if(r==="⌫")this.code=this.code.slice(0,-1);else if(/^\d$/.test(r))this.code+=r;else return;n.noise("click"),Tn("#readout").textContent=this.code.padEnd(4,"_").split("").join(" "),this.code.length===4&&(this.code==="1104"?t.solve(i):(this.code="",Tn("#notice").textContent="照合失敗。"+(n.papers[1]?"入院日　十一月四日　　MM DD":"ベッドの札は十一月四日。月と日を二桁ずつ。"),n.noise("knock",0,.41)))}else if(i==="film"){if(e==="help")this.help=!this.help,Tn("#panel .line button").textContent=this.help?"番号を隠す":"裏番号を見る";else{let r=+e.slice(1),a=this.choice;if(n.noise("cloth",0,.3),a===-1)this.choice=r;else{let o=this.tiles;[o[a],o[r]]=[o[r],o[a]],this.choice=-1}}this.paint()}}}}const It=s=>document.querySelector(s),Si=It("#game"),Dy=It("#front"),Td=It("#hud"),Ny=It("#shade"),oo=(s,e)=>{s.textContent!==e&&(s.textContent=e)},Ad=(s,e,t)=>Math.min(t,Math.max(e,s)),ju=matchMedia("(prefers-reduced-motion:reduce)").matches,Rd=matchMedia("(pointer:coarse)").matches,pn={vol:48,night:!1,sens:76,q:Rd?1:2,motion:!ju,flicker:!ju},Pd="visitor-settings-1",$a="visitor-history-1";function Ku(s,e){try{localStorage.setItem(s,JSON.stringify(e))}catch{}}function co(s){try{return JSON.parse(localStorage.getItem(s))||{}}catch{return{}}}for(const[s,e]of Object.entries(co(Pd)))typeof pn[s]==typeof e&&(pn[s]=e);const Ps=new Set,Dn=new ch,As=new J;let Qn,Et,Nt="loading",Ei,Cd=0,Al=0,$s=0,Rl=0,Br=1,Ju=0,Qa=0,lo=0,Kn=null,yn=null,ls=!1,Pl="",Cl=0;function Ld(){Ps.clear(),Kn=null,yn=null;const s=It("#pad");s.style.cssText="",s.firstChild.style.transform=""}function eo(s){Ld(),Nt=s,document.body.dataset.mode=s,Dy.hidden=s!=="title",Td.hidden=s!=="play",Ny.hidden=s==="play"||s==="title"||s==="loading"||s==="lab",s!=="play"&&(ls=!1,document.pointerLockElement&&document.exitPointerLock()),Al=performance.now()}function Ll(){if(!(zt.touch||!Si.requestPointerLock||document.pointerLockElement||Nt!=="play"))try{Si.requestPointerLock()?.catch(()=>{})}catch{}}function ho(){Qn.draw(Et.frame(pn))}const zt={sound:Dn,opts:pn,touch:Rd,get game(){return Et},configure(s){Ku(Pd,pn),(s==="vol"||s==="night")&&Dn.volume(pn.vol*.01,pn.night),s==="q"&&(Br=1,Qn.adapt(1),Qn.resize(pn.q),lo=0,ho())},get collection(){const s=co($a),e=s.archive|0;return{mask:e,altered:s.altered|0,count:On.filter((t,n)=>e&1<<n).length}},logEnding(s,e){const t=co($a),n=Math.max(Number(t.best)||0,e),i=On.reduce((o,l,c)=>Et.collected(c)?o|1<<c:o,0),r=t.archive|0|i,a=t.altered|0|(Et.found>=5?i:0);return Ku($a,{...t,[s]:!0,best:n,archive:r,altered:a}),n},title(){Dn.stop(),Dn.setPaused(!0),Ei.clean(),Et=new qu(Qn.world,Dn,zt),$s=0,Rl=0;let s=co($a);It("#archive").hidden=zt.collection.count===0,It("#archive").textContent="持ち帰った遺留品　"+zt.collection.count+" / "+gs+"　›",It("#seen").textContent=[s.stay?"壱　退館":"",s.release?"弐　退院":"",s.best?"最高 "+Number(s.best).toLocaleString("ja-JP")+" 点":""].filter(Boolean).join("　　 "),eo("title")},begin(){Ei.clean(),Dn.stop();try{Dn.start(pn.vol*.01,pn.night)}catch(s){console.warn("音声の初期化に失敗",s)}Et=new qu(Qn.world,Dn,zt),zt.message(""),eo("play"),document.activeElement.blur(),Ll(),Et.noise("cloth",.095,.586),Et.noise("drop",-.4,.71),Et.armPhone(),Et.msg("閉院から十五年。今夜だけ、面会を許された。",4.15),Cl=performance.now(),Pl="*",ho(),Nl()},open(s){const e=Nt;eo(s),Ei.show(s,e),Dn.setPaused(e==="collection"||["pause","quit","settings","collection"].includes(s))},close(){if(Ei.clean(),Nt==="settings"||Nt==="collection")return zt.title();eo("play"),Dn.setPaused(!1),Ll(),Cl=performance.now(),ho(),Nl()},solve(s){zt.close(),s==="film"?Et.solveFilm():Et.stop(s==="pulse"?0:1)},message(s){oo(It("#say"),s)}};function _i(s){if(Nt==="play"){if(s==="pause"){zt.open("pause");return}Et.end||Et.busy||(s==="map"&&zt.open("map"),s==="lamp"&&(Et.lamp=!Et.lamp,Et.noise("click"),Et.stamp("light"),!Et.lamp&&Et.ticket&&(Et.ping=Math.max(Et.ping,Et.t+2.63))),s==="use"&&Et.action())}}function Dl(s,e,t){Et.end||Et.busy||Nt!=="play"||(Et.yaw-=s*t,Et.pitch=Ad(Et.pitch-e*t,-1.29,1.26))}function Iy(){document.body.classList.toggle("touch",zt.touch),It("#start").onclick=zt.begin,It("#config").onclick=()=>zt.open("settings"),It("#archive").onclick=()=>zt.open("collection"),Td.addEventListener("click",e=>{let t=e.target.closest("button");t&&_i(t.dataset.act)}),addEventListener("keydown",e=>{const t=e.code;if(!(e.ctrlKey||e.metaKey||e.altKey)){if(Nt==="title"&&t==="Enter"&&!e.target.closest("button")){e.preventDefault(),e.repeat||zt.begin();return}if(!(Nt==="title"||Nt==="loading"||Nt==="lab")){if(Nt!=="play"){if(e.repeat)return;if(t==="Tab"){let n=[...It("#panel").querySelectorAll("a,button:not(:disabled),input,select")],i=n.at(0),r=n.at(-1);e.shiftKey&&[i,It("#panel")].includes(document.activeElement)?(e.preventDefault(),r?.focus()):!e.shiftKey&&document.activeElement===r&&(e.preventDefault(),i?.focus())}(t==="Escape"||t==="KeyM"&&Nt==="map"||t==="KeyE"&&Pi.has(Nt))&&(e.preventDefault(),Ei.press("close")),Nt==="code"&&/^[0-9]$/.test(e.key)&&Ei.press("k"+e.key),Nt==="code"&&t==="Backspace"&&(e.preventDefault(),Ei.press("k⌫")),Nt==="pulse"&&/^[123]$/.test(e.key)&&Ei.press("k"+(+e.key-1));return}(t==="Tab"||t.startsWith("Arrow")||t==="Space")&&e.preventDefault(),Ps.add(t),!e.repeat&&((t==="Escape"||t==="KeyP")&&_i("pause"),t==="KeyM"&&_i("map"),t==="KeyF"&&_i("lamp"),(t==="KeyE"||t==="Space"||t==="Enter")&&_i("use"))}}}),addEventListener("keyup",e=>Ps.delete(e.code)),document.addEventListener("pointerlockchange",()=>{const e=ls;ls=document.pointerLockElement===Si,e&&!ls&&Nt==="play"&&_i("pause")}),document.addEventListener("mousemove",e=>{ls&&Nt==="play"&&Math.abs(e.movementX)<700&&Math.abs(e.movementY)<700&&Dl(e.movementX,e.movementY,29e-6*pn.sens)}),Si.addEventListener("pointerdown",e=>{if(Nt!=="play"||e.button!==0)return;if(e.pointerType==="touch"&&!zt.touch&&(zt.touch=!0,document.body.classList.add("touch")),ls){_i("use");return}Si.setPointerCapture(e.pointerId);let t={id:e.pointerId,x:e.clientX,y:e.clientY,run:0,dx:0,dy:0};if(zt.touch&&e.clientX<innerWidth*.44&&!yn){yn=t;const n=It("#pad");n.style.left=e.clientX-46+"px",n.style.top=e.clientY-46+"px"}else Kn||(Kn=t)}),Si.addEventListener("pointermove",e=>{if(!(Nt!=="play"||ls)){if(yn?.id===e.pointerId){let t=e.clientX-yn.x,n=e.clientY-yn.y,i=Math.max(48,Math.hypot(t,n));yn.dx=t/i,yn.dy=n/i,yn.run=Math.hypot(t,n)>59,It("#pad i").style.transform="translate("+yn.dx*33+"px,"+yn.dy*33+"px)"}else if(Kn?.id===e.pointerId){const t=e.clientX-Kn.x,n=e.clientY-Kn.y;Kn.x+=t,Kn.y+=n,Kn.run+=Math.abs(t)+Math.abs(n),Dl(t,n,pn.sens*(zt.touch?75e-6:41e-6))}}});const s=e=>{e.pointerId===yn?.id&&(yn=null,It("#pad").style.cssText="",It("#pad i").style.transform=""),e.pointerId===Kn?.id&&(e.type==="pointerup"&&Kn.run<6&&(_i("use"),Ll()),Kn=null)};Si.addEventListener("pointerup",s),Si.addEventListener("pointercancel",s),addEventListener("blur",()=>{Nt==="play"&&_i("pause"),Ld()}),document.addEventListener("visibilitychange",()=>{document.hidden?(Dn.endPreview(),Nt==="play"&&_i("pause"),Dn.setPaused(!0)):Ei.back!=="collection"&&!["pause","settings","title","quit","collection"].includes(Nt)&&Dn.setPaused(!1)})}const Fy=s=>/^(note|find|cord|film|call|drape|stairs)/.test(s);let Ir=[];const Uy=["zone","task","label","guide","interact","obj","topbar","tools","dot","markers"].reduce((s,e)=>({...s,[e]:It("#"+e)}),{});function Nl(){const s=Uy,e=Et,t=!!e.end||e.busy||e.t-e.hitAt<.96;for(let c of["obj","topbar","tools","dot","markers"])s[c].hidden=t;const n=e.target(),i=e.room;let r=n?.label||"";r!==Pl&&(s.label.innerHTML=r?(zt.touch?"":"<kbd>E</kbd>")+r:"",s.interact.classList.toggle("ready",!!r),Pl=r),oo(s.zone,ah(e.x,e.z,i)+(e.ticket?"　　呼出停止 "+e.count+"/3　　遺留品 "+e.found+"/"+gs:"")),oo(s.task,e.objective());let a="";if(e.ticket&&e.t>12&&e.room<0&&e.count<3&&e.z>1.8&&e.look(0,-4)<.31&&(a="受付の左手に廊下が続いている。"),e.ticket&&!e.lamp){const c=e.listener;a=e.has("unseal")?"通用口の先へ":e.t-c.signalAt<3.28?(c.signalKey==="desk"?"夜間受付の電話":c.signalKey==="stairs"?"非常口の錠":"呼出音")+"に耳を澄ます":e.since("light")<3.4?"立ち止まって耳を澄ます":zt.touch?"右下のライトで懐中電灯を点灯":"F で懐中電灯を点灯"}(e.t<10||!e.ticket)&&(a=zt.touch?"左で移動　　右で視点　　タップで調べる":(ls?"マウスで視点":"ドラッグか矢印キーで視点")+"　　WASD 移動　　Shift 走る　　E 調べる　　M 院内図　　F 灯り"),e.ticket&&e.since("ticket")>6.7&&e.since("ticket")<13&&(a="写真・記録の回収は任意。院内図で確認できます。"),oo(s.guide,t?"":a);const o=It("[data-act=lamp]");o.getAttribute("aria-pressed")!==String(e.lamp)&&o.setAttribute("aria-pressed",e.lamp);let l=0;if(!t)for(let c of Qn.world.spots){let{id:h,x:u,y:d,z:f}=c;if(!h.startsWith("door")&&Fy(h)!==(i!==-1)||!e.label(h)||!e.ticket&&h!=="desk"||e.count===3&&h==="roster"||h.startsWith("note")&&e.papers[+h.slice(-1)]&&n?.id!==h)continue;let g=Math.hypot(e.x-u,e.z-f);if(g>(i>=0?7.92:5.1)||(As.set(u,d,f).project(Qn.eye),As.z>1||As.z<0||Math.abs(As.x)>.97||Math.abs(As.y)>.95))continue;Ir[l]||(Ir[l]=s.markers.appendChild(document.createElement("i")));const v=Ir[l++];v.className=(n?.id===h?"here ":"")+(Pi.has(h)?"keepsake":""),v.style.cssText="left:"+50*(1+As.x)+"%;top:"+50*(1-As.y)+"%;opacity:"+(n?.id===h?1:.89-g*.045)}for(;l<Ir.length;l++)Ir[l].style.display="none"}function Dd(s){const e=s-Al,t=Ad(e*.001,.001,.084);if(Al=s,Nt==="title"&&s>=Rl){Rl=s+40,$s+=pn.motion?.046:0;let n=Et.frame(pn);Qn.draw({...n,x:.328+.067*Math.sin($s*.31),z:1.626+.218*Math.sin($s*.24),yaw:(innerWidth<innerHeight?.378:.021)+.012*Math.cos($s*.27),pitch:(innerWidth<innerHeight?-.166:-.072)+.009*Math.sin($s*.38),y:1.473,lampYaw:.026,lampPitch:-.103,lamp:.846,title:1,t:s*.001,glow:.768+.232*Math.sin(s*.0038)})}else if(Nt==="play"){let n=(i,r)=>Number(Ps.has(i))-Number(Ps.has(r));Dl(n("ArrowRight","ArrowLeft"),n("ArrowDown","ArrowUp"),t*.021*pn.sens),Et.step(t,{right:n("KeyD","KeyA")+(yn?.dx||0),forward:n("KeyW","KeyS")-(yn?.dy||0),sprint:Ps.has("ShiftLeft")||Ps.has("ShiftRight")||yn?.run}),Nt==="play"&&(ho(),Nl()),s-Cl>1500&&e>0&&e<240&&(Qa+=e,lo++,Qa>2600&&(Ju=Qa/lo,pn.q<2&&Ju>41&&Br>.62&&(Br=Math.max(.61,Br*.84),Qn.adapt(Br)),lo=Qa=0))}Cd=requestAnimationFrame(Dd)}function Yu(s){console.error(s),cancelAnimationFrame(Cd),It("#load").hidden=!1,It("#load").style.zIndex=10,It("#status").innerHTML="読み込めませんでした。WebGL 2 が有効なブラウザでご利用ください。<br><button>再読み込み</button>",It("#status button").onclick=()=>location.reload()}try{[Qn]=await Promise.all([hv(Si,s=>It("#bar i").style.width=s/13*100+"%"),Dn.load()]),Qn.resize(pn.q),It("#status").textContent="東病棟の照明を調整中",await new Promise(requestAnimationFrame),Qn.prepare(),Ei=new Ly(zt),Iy(),zt.title(),Dd(performance.now()),It("#load").hidden=!0,Si.addEventListener("webglcontextlost",s=>{s.preventDefault(),Yu(new Error("WebGL context lost"))})}catch(s){Yu(s)}
