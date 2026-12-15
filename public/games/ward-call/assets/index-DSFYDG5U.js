(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();const Sl="187",_d=0,$l=1,Md=2,Ur=1,yd=2,Cr=3,hs=0,In=1,mn=2,$s=0,kr=1,ro=2,Ql=3,eh=4,Sd=5,js=100,wd=101,Ed=102,Td=103,Ad=104,Rd=200,Pd=201,Cd=202,Ld=203,zf=204,Bf=205,Dd=206,Nd=207,Id=208,Fd=209,Ud=210,kd=211,Od=212,zd=213,Bd=214,_c=0,Mc=1,yc=2,qr=3,Sc=4,wc=5,Ec=6,Tc=7,Gf=0,Gd=1,Hd=2,Hi=0,Hf=1,Vf=2,Wf=3,qf=4,Xf=5,jf=6,Kf=7,th="attached",Vd="detached",Jf=300,sr=301,Xr=302,Po=303,Co=304,Ts=1e3,wi=1001,ao=1002,Qt=1003,Yf=1004,Lr=1005,Jt=1006,Ja=1007,Ei=1008,Dn=1009,Zf=1010,$f=1011,jr=1012,wl=1013,fi=1014,Zn=1015,ei=1016,El=1017,Tl=1018,rr=1020,Qf=35902,eu=35899,tu=1021,nu=1022,$n=1023,fs=1026,os=1027,Al=1028,Rl=1029,As=1030,Pl=1031,Cl=1033,Ya=33776,Za=33777,$a=33778,Qa=33779,Ac=35840,Rc=35841,Pc=35842,Cc=35843,Lc=36196,Dc=37492,Nc=37496,Ic=37488,Fc=37489,oo=37490,Uc=37491,kc=37808,Oc=37809,zc=37810,Bc=37811,Gc=37812,Hc=37813,Vc=37814,Wc=37815,qc=37816,Xc=37817,jc=37818,Kc=37819,Jc=37820,Yc=37821,Zc=36492,$c=36494,Qc=36495,el=36283,tl=36284,co=36285,nl=36286,Kr=2300,Jr=2301,Lo=2302,nh=2303,ih=2400,sh=2401,rh=2402,Wd=2500,qd=0,iu=1,il=2,Xd=3200,sl=0,jd=1,as="",Zt="srgb",Fn="srgb-linear",lo="linear",At="srgb",Do=7680,Kd=519,Jd=512,Yd=513,Zd=514,su=515,$d=516,Qd=517,ru=518,au=519,ou=35044,ep=35048,ah="300 es",hi=2e3,Yr=2001;function tp(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function np(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Zr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ip(){const s=Zr("canvas");return s.style.display="block",s}const oh={};function ho(...s){const e="THREE."+s.shift();console.log(e,...s)}function cu(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function $e(...s){s=cu(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function rt(...s){s=cu(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Qs(...s){const e=s.join(" ");e in oh||(oh[e]=!0,$e(...s))}function sp(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const rp={[_c]:_c,[yc]:Ec,[Sc]:Sc,[qr]:wc,[Mc]:Mc,[Ec]:yc,[Tc]:Tc,[wc]:qr};class Cs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}}const _n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ch=1234567;const Or=Math.PI/180,ar=180/Math.PI;function ui(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[s&255]+_n[s>>8&255]+_n[s>>16&255]+_n[s>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function dt(s,e,t){return Math.max(e,Math.min(t,s))}function Ll(s,e){return(s%e+e)%e}function ap(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function op(s,e,t){return s!==e?(t-s)/(e-s):0}function zr(s,e,t){return(1-t)*s+t*e}function cp(s,e,t,n){return zr(s,e,1-Math.exp(-t*n))}function lp(s,e=1){return e-Math.abs(Ll(s,e*2)-e)}function hp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function fp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function up(s,e){return s+Math.floor(Math.random()*(e-s+1))}function dp(s,e){return s+Math.random()*(e-s)}function pp(s){return s*(.5-Math.random())}function mp(s){s!==void 0&&(ch=s);let e=ch+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function gp(s){return s*Or}function bp(s){return s*ar}function xp(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function vp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function lu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function _p(s,e,t,n,i){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),d=a((e-n)/2),u=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*h,c*f,c*d,o*l);break;case"YZY":s.set(c*d,o*h,c*f,o*l);break;case"ZXZ":s.set(c*f,c*d,o*h,o*l);break;case"XZX":s.set(o*h,c*g,c*u,o*l);break;case"YXY":s.set(c*u,o*h,c*g,o*l);break;case"ZYZ":s.set(c*g,c*u,o*h,o*l);break;default:$e("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Mo(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Dl(s,e){if(e.constructor===Float32Array)return s;const t=Mo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Nl(s,e){if(e.constructor===Float32Array)return s;const t=Mo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const yo={DEG2RAD:Or,RAD2DEG:ar,generateUUID:ui,clamp:dt,euclideanModulo:Ll,mapLinear:ap,inverseLerp:op,lerp:zr,damp:cp,pingpong:lp,smoothstep:hp,smootherstep:fp,randInt:up,randFloat:dp,randFloatSpread:pp,seededRandom:mp,degToRad:gp,radToDeg:bp,isPowerOfTwo:xp,ceilPowerOfTwo:vp,floorPowerOfTwo:lu,setQuaternionFromProperEuler:_p,normalize:Nl,denormalize:Dl};class Pe{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class fn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],f=n[i+3],d=r[a+0],u=r[a+1],g=r[a+2],_=r[a+3];if(f!==_||c!==d||l!==u||h!==g){let p=c*d+l*u+h*g+f*_;p<0&&(d=-d,u=-u,g=-g,_=-_,p=-p);let m=1-o;if(p<.9995){const x=Math.acos(p),M=Math.sin(x);m=Math.sin(m*x)/M,o=Math.sin(o*x)/M,c=c*m+d*o,l=l*m+u*o,h=h*m+g*o,f=f*m+_*o}else{c=c*m+d*o,l=l*m+u*o,h=h*m+g*o,f=f*m+_*o;const x=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=x,l*=x,h*=x,f*=x}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,r,a){const o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],f=r[a],d=r[a+1],u=r[a+2],g=r[a+3];return e[t]=o*g+h*f+c*u-l*d,e[t+1]=c*g+h*d+l*f-o*u,e[t+2]=l*g+h*u+o*d-c*f,e[t+3]=h*g-o*f-c*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),f=o(r/2),d=c(n/2),u=c(i/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*f+l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f-d*u*g;break;case"YXZ":this._x=d*h*f+l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f+d*u*g;break;case"ZXY":this._x=d*h*f-l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f-d*u*g;break;case"ZYX":this._x=d*h*f-l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f+d*u*g;break;case"YZX":this._x=d*h*f+l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f-d*u*g;break;case"XZY":this._x=d*h*f-l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f+d*u*g;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],f=t[10],d=n+o+f;if(d>0){const u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(a-i)*u}else if(n>o&&n>f){const u=2*Math.sqrt(1+n-o-f);this._w=(h-c)/u,this._x=.25*u,this._y=(i+a)/u,this._z=(r+l)/u}else if(o>f){const u=2*Math.sqrt(1+o-n-f);this._w=(r-l)/u,this._x=(i+a)/u,this._y=.25*u,this._z=(c+h)/u}else{const u=2*Math.sqrt(1+f-n-o);this._w=(a-i)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class J{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-r*i),f=2*(r*n-a*t);return this.x=t+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=i+c*f+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return No.copy(this).projectOnVector(e),this.sub(No)}reflect(e){return this.sub(No.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const No=new J,lh=new fn;class ct{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],d=n[2],u=n[5],g=n[8],_=i[0],p=i[3],m=i[6],x=i[1],M=i[4],b=i[7],S=i[2],w=i[5],v=i[8];return r[0]=a*_+o*x+c*S,r[3]=a*p+o*M+c*w,r[6]=a*m+o*b+c*v,r[1]=l*_+h*x+f*S,r[4]=l*p+h*M+f*w,r[7]=l*m+h*b+f*v,r[2]=d*_+u*x+g*S,r[5]=d*p+u*M+g*w,r[8]=d*m+u*b+g*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=h*a-o*l,d=o*c-h*r,u=l*r-a*c,g=t*f+n*d+i*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=f*_,e[1]=(i*l-h*n)*_,e[2]=(o*n-i*a)*_,e[3]=d*_,e[4]=(h*t-i*c)*_,e[5]=(i*r-o*t)*_,e[6]=u*_,e[7]=(n*c-l*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Qs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Io.makeScale(e,t)),this}rotate(e){return Qs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Io.makeRotation(-e)),this}translate(e,t){return Qs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Io.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Io=new ct,hh=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fh=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mp(){const s={enabled:!0,workingColorSpace:Fn,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===At&&(i.r=Vi(i.r),i.g=Vi(i.g),i.b=Vi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===At&&(i.r=er(i.r),i.g=er(i.g),i.b=er(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===as?lo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Fn]:{primaries:e,whitePoint:n,transfer:lo,toXYZ:hh,fromXYZ:fh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:n,transfer:At,toXYZ:hh,fromXYZ:fh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),s}const gt=Mp();function Vi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function er(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ls;class yp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ls===void 0&&(Ls=Zr("canvas")),Ls.width=e.width,Ls.height=e.height;const i=Ls.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ls}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Zr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Vi(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vi(t[n]/255)*255):t[n]=Vi(t[n]);return{data:t,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Sp=0;class Il{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=ui(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Fo(i[a].image)):r.push(Fo(i[a]))}else r=Fo(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Fo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?yp.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}let wp=0;const Uo=new J;class tn extends Cs{constructor(e=tn.DEFAULT_IMAGE,t=tn.DEFAULT_MAPPING,n=wi,i=wi,r=Jt,a=Ei,o=$n,c=Dn,l=tn.DEFAULT_ANISOTROPY,h=as){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=ui(),this.name="",this.source=new Il(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uo).x}get height(){return this.source.getSize(Uo).y}get depth(){return this.source.getSize(Uo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){$e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){$e(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ts:e.x=e.x-Math.floor(e.x);break;case wi:e.x=e.x<0?0:1;break;case ao:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ts:e.y=e.y-Math.floor(e.y);break;case wi:e.y=e.y<0?0:1;break;case ao:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Jf;tn.DEFAULT_ANISOTROPY=1;class Pt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],h=c[4],f=c[8],d=c[1],u=c[5],g=c[9],_=c[2],p=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(l+1)/2,b=(u+1)/2,S=(m+1)/2,w=(h+d)/4,v=(f+_)/4,y=(g+p)/4;return M>b&&M>S?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=w/n,r=v/n):b>S?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=w/i,r=y/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=v/r,i=y/r),this.set(n,i,r,t),this}let x=Math.sqrt((p-g)*(p-g)+(f-_)*(f-_)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(f-_)/x,this.z=(d-h)/x,this.w=Math.acos((l+u+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ep extends Cs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];const i=n.count;for(let r=0;r<i;r++)this.textures[r]=new tn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new Il(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Pn extends Ep{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class hu extends tn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class fu extends tn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class et{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,o,c,l,h,f,d,u,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,h,f,d,u,g,_,p)}set(e,t,n,i,r,a,o,c,l,h,f,d,u,g,_,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=f,m[14]=d,m[3]=u,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new et().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,i=1/Ds.setFromMatrixColumn(e,0).length(),r=1/Ds.setFromMatrixColumn(e,1).length(),a=1/Ds.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const d=a*h,u=a*f,g=o*h,_=o*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=u+g*l,t[5]=d-_*l,t[9]=-o*c,t[2]=_-d*l,t[6]=g+u*l,t[10]=a*c}else if(e.order==="YXZ"){const d=c*h,u=c*f,g=l*h,_=l*f;t[0]=d+_*o,t[4]=g*o-u,t[8]=a*l,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=u*o-g,t[6]=_+d*o,t[10]=a*c}else if(e.order==="ZXY"){const d=c*h,u=c*f,g=l*h,_=l*f;t[0]=d-_*o,t[4]=-a*f,t[8]=g+u*o,t[1]=u+g*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const d=a*h,u=a*f,g=o*h,_=o*f;t[0]=c*h,t[4]=g*l-u,t[8]=d*l+_,t[1]=c*f,t[5]=_*l+d,t[9]=u*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const d=a*c,u=a*l,g=o*c,_=o*l;t[0]=c*h,t[4]=_-d*f,t[8]=g*f+u,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=u*f+g,t[10]=d-_*f}else if(e.order==="XZY"){const d=a*c,u=a*l,g=o*c,_=o*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=d*f+_,t[5]=a*h,t[9]=u*f-g,t[2]=g*f-u,t[6]=o*h,t[10]=_*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Tp,e,Ap)}lookAt(e,t,n){const i=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),Ki.crossVectors(n,On),Ki.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),Ki.crossVectors(n,On)),Ki.normalize(),ma.crossVectors(On,Ki),i[0]=Ki.x,i[4]=ma.x,i[8]=On.x,i[1]=Ki.y,i[5]=ma.y,i[9]=On.y,i[2]=Ki.z,i[6]=ma.z,i[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],d=n[9],u=n[13],g=n[2],_=n[6],p=n[10],m=n[14],x=n[3],M=n[7],b=n[11],S=n[15],w=i[0],v=i[4],y=i[8],R=i[12],E=i[1],T=i[5],L=i[9],H=i[13],D=i[2],j=i[6],I=i[10],G=i[14],O=i[3],C=i[7],N=i[11],z=i[15];return r[0]=a*w+o*E+c*D+l*O,r[4]=a*v+o*T+c*j+l*C,r[8]=a*y+o*L+c*I+l*N,r[12]=a*R+o*H+c*G+l*z,r[1]=h*w+f*E+d*D+u*O,r[5]=h*v+f*T+d*j+u*C,r[9]=h*y+f*L+d*I+u*N,r[13]=h*R+f*H+d*G+u*z,r[2]=g*w+_*E+p*D+m*O,r[6]=g*v+_*T+p*j+m*C,r[10]=g*y+_*L+p*I+m*N,r[14]=g*R+_*H+p*G+m*z,r[3]=x*w+M*E+b*D+S*O,r[7]=x*v+M*T+b*j+S*C,r[11]=x*y+M*L+b*I+S*N,r[15]=x*R+M*H+b*G+S*z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],f=e[6],d=e[10],u=e[14],g=e[3],_=e[7],p=e[11],m=e[15],x=c*u-l*d,M=o*u-l*f,b=o*d-c*f,S=a*u-l*h,w=a*d-c*h,v=a*f-o*h;return t*(_*x-p*M+m*b)-n*(g*x-p*S+m*w)+i*(g*M-_*S+m*v)-r*(g*b-_*w+p*v)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+i*(r*l-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=e[9],d=e[10],u=e[11],g=e[12],_=e[13],p=e[14],m=e[15],x=t*o-n*a,M=t*c-i*a,b=t*l-r*a,S=n*c-i*o,w=n*l-r*o,v=i*l-r*c,y=h*_-f*g,R=h*p-d*g,E=h*m-u*g,T=f*p-d*_,L=f*m-u*_,H=d*m-u*p,D=x*H-M*L+b*T+S*E-w*R+v*y;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const j=1/D;return e[0]=(o*H-c*L+l*T)*j,e[1]=(i*L-n*H-r*T)*j,e[2]=(_*v-p*w+m*S)*j,e[3]=(d*w-f*v-u*S)*j,e[4]=(c*E-a*H-l*R)*j,e[5]=(t*H-i*E+r*R)*j,e[6]=(p*b-g*v-m*M)*j,e[7]=(h*v-d*b+u*M)*j,e[8]=(a*L-o*E+l*y)*j,e[9]=(n*E-t*L-r*y)*j,e[10]=(g*w-_*b+m*x)*j,e[11]=(f*b-h*w-u*x)*j,e[12]=(o*R-a*T-c*y)*j,e[13]=(t*T-n*R+i*y)*j,e[14]=(_*M-g*S-p*x)*j,e[15]=(h*S-f*M+d*x)*j,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,f=o+o,d=r*l,u=r*h,g=r*f,_=a*h,p=a*f,m=o*f,x=c*l,M=c*h,b=c*f,S=n.x,w=n.y,v=n.z;return i[0]=(1-(_+m))*S,i[1]=(u+b)*S,i[2]=(g-M)*S,i[3]=0,i[4]=(u-b)*w,i[5]=(1-(d+m))*w,i[6]=(p+x)*w,i[7]=0,i[8]=(g+M)*v,i[9]=(p-x)*v,i[10]=(1-(d+_))*v,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ds.set(i[0],i[1],i[2]).length();const o=Ds.set(i[4],i[5],i[6]).length(),c=Ds.set(i[8],i[9],i[10]).length();r<0&&(a=-a),ii.copy(this);const l=1/a,h=1/o,f=1/c;return ii.elements[0]*=l,ii.elements[1]*=l,ii.elements[2]*=l,ii.elements[4]*=h,ii.elements[5]*=h,ii.elements[6]*=h,ii.elements[8]*=f,ii.elements[9]*=f,ii.elements[10]*=f,t.setFromRotationMatrix(ii),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,i,r,a,o=hi,c=!1){const l=this.elements,h=2*r/(t-e),f=2*r/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i);let g,_;if(c)g=r/(a-r),_=a*r/(a-r);else if(o===hi)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Yr)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=hi,c=!1){const l=this.elements,h=2/(t-e),f=2/(n-i),d=-(t+e)/(t-e),u=-(n+i)/(n-i);let g,_;if(c)g=1/(a-r),_=a/(a-r);else if(o===hi)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Yr)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ds=new J,ii=new et,Tp=new J(0,0,0),Ap=new J(1,1,1),Ki=new J,ma=new J,On=new J,uh=new et,dh=new fn;class Ri{constructor(e=0,t=0,n=0,i=Ri.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],f=i[2],d=i[6],u=i[10];switch(t){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-dt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(dt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return uh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dh.setFromEuler(this),this.setFromQuaternion(dh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ri.DEFAULT_ORDER="XYZ";class uu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Rp=0;const ph=new J,Ns=new fn,Ni=new et,ga=new J,gr=new J,Pp=new J,Cp=new fn,mh=new J(1,0,0),gh=new J(0,1,0),bh=new J(0,0,1),xh={type:"added"},Lp={type:"removed"},Is={type:"childadded",child:null},ko={type:"childremoved",child:null};class Bt extends Cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Bt.DEFAULT_UP.clone();const e=new J,t=new Ri,n=new fn,i=new J(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new et},normalMatrix:{value:new ct}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=Bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ns.setFromAxisAngle(e,t),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(e,t){return Ns.setFromAxisAngle(e,t),this.quaternion.premultiply(Ns),this}rotateX(e){return this.rotateOnAxis(mh,e)}rotateY(e){return this.rotateOnAxis(gh,e)}rotateZ(e){return this.rotateOnAxis(bh,e)}translateOnAxis(e,t){return ph.copy(e).applyQuaternion(this.quaternion),this.position.add(ph.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mh,e)}translateY(e){return this.translateOnAxis(gh,e)}translateZ(e){return this.translateOnAxis(bh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ga.copy(e):ga.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(gr,ga,this.up):Ni.lookAt(ga,gr,this.up),this.quaternion.setFromRotationMatrix(Ni),i&&(Ni.extractRotation(i.matrixWorld),Ns.setFromRotationMatrix(Ni),this.quaternion.premultiply(Ns.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xh),Is.child=e,this.dispatchEvent(Is),Is.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lp),ko.child=e,this.dispatchEvent(ko),ko.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xh),Is.child=e,this.dispatchEvent(Is),Is.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,e,Pp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,Cp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),f=a(e.shapes),d=a(e.skeletons),u=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Bt.DEFAULT_UP=new J(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class en extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Dp={type:"move"};class Oo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,n),m=this._getHandJoint(l,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,g=.005;l.inputState.pinching&&d>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Dp)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new en;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},ba={h:0,s:0,l:0};function zo(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class st{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=gt.workingColorSpace){if(e=Ll(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=zo(a,r,e+1/3),this.g=zo(a,r,e),this.b=zo(a,r,e-1/3)}return gt.colorSpaceToWorking(this,i),this}setStyle(e,t=Zt){function n(r){r!==void 0&&parseFloat(r)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){const n=du[e.toLowerCase()];return n!==void 0?this.setHex(n,t):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}copyLinearToSRGB(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return gt.workingToColorSpace(Mn.copy(this),e),Math.round(dt(Mn.r*255,0,255))*65536+Math.round(dt(Mn.g*255,0,255))*256+Math.round(dt(Mn.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(Mn.copy(this),t);const n=Mn.r,i=Mn.g,r=Mn.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(i-r)/f+(i<r?6:0);break;case i:c=(r-n)/f+2;break;case r:c=(n-i)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=Zt){gt.workingToColorSpace(Mn.copy(this),e);const t=Mn.r,n=Mn.g,i=Mn.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ji),this.setHSL(Ji.h+e,Ji.s+t,Ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ji),e.getHSL(ba);const n=zr(Ji.h,ba.h,t),i=zr(Ji.s,ba.s,t),r=zr(Ji.l,ba.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Mn=new st;st.NAMES=du;class fo extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const si=new J,Ii=new J,Bo=new J,Fi=new J,Fs=new J,Us=new J,vh=new J,Go=new J,Ho=new J,Vo=new J,Wo=new Pt,qo=new Pt,Xo=new Pt;class li{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),si.subVectors(e,t),i.cross(si);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){si.subVectors(i,t),Ii.subVectors(n,t),Bo.subVectors(e,t);const a=si.dot(si),o=si.dot(Ii),c=si.dot(Bo),l=Ii.dot(Ii),h=Ii.dot(Bo),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;const d=1/f,u=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-u-g,g,u)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,Fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Fi.x),c.addScaledVector(a,Fi.y),c.addScaledVector(o,Fi.z),c)}static getInterpolatedAttribute(e,t,n,i,r,a){return Wo.setScalar(0),qo.setScalar(0),Xo.setScalar(0),Wo.fromBufferAttribute(e,t),qo.fromBufferAttribute(e,n),Xo.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Wo,r.x),a.addScaledVector(qo,r.y),a.addScaledVector(Xo,r.z),a}static isFrontFacing(e,t,n,i){return si.subVectors(n,t),Ii.subVectors(e,t),si.cross(Ii).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),si.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return li.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return li.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return li.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return li.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return li.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let a,o;Fs.subVectors(i,n),Us.subVectors(r,n),Go.subVectors(e,n);const c=Fs.dot(Go),l=Us.dot(Go);if(c<=0&&l<=0)return t.copy(n);Ho.subVectors(e,i);const h=Fs.dot(Ho),f=Us.dot(Ho);if(h>=0&&f<=h)return t.copy(i);const d=c*f-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Fs,a);Vo.subVectors(e,r);const u=Fs.dot(Vo),g=Us.dot(Vo);if(g>=0&&u<=g)return t.copy(r);const _=u*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Us,o);const p=h*g-u*f;if(p<=0&&f-h>=0&&u-g>=0)return vh.subVectors(r,i),o=(f-h)/(f-h+(u-g)),t.copy(i).addScaledVector(vh,o);const m=1/(p+_+d);return a=_*m,o=d*m,t.copy(n).addScaledVector(Fs,a).addScaledVector(Us,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class di{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ri):ri.fromBufferAttribute(r,a),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xa.copy(n.boundingBox)),xa.applyMatrix4(e.matrixWorld),this.union(xa)}const i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(br),va.subVectors(this.max,br),ks.subVectors(e.a,br),Os.subVectors(e.b,br),zs.subVectors(e.c,br),Yi.subVectors(Os,ks),Zi.subVectors(zs,Os),gs.subVectors(ks,zs);let t=[0,-Yi.z,Yi.y,0,-Zi.z,Zi.y,0,-gs.z,gs.y,Yi.z,0,-Yi.x,Zi.z,0,-Zi.x,gs.z,0,-gs.x,-Yi.y,Yi.x,0,-Zi.y,Zi.x,0,-gs.y,gs.x,0];return!jo(t,ks,Os,zs,va)||(t=[1,0,0,0,1,0,0,0,1],!jo(t,ks,Os,zs,va))?!1:(_a.crossVectors(Yi,Zi),t=[_a.x,_a.y,_a.z],jo(t,ks,Os,zs,va))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ui=[new J,new J,new J,new J,new J,new J,new J,new J],ri=new J,xa=new di,ks=new J,Os=new J,zs=new J,Yi=new J,Zi=new J,gs=new J,br=new J,va=new J,_a=new J,bs=new J;function jo(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){bs.fromArray(s,r);const o=i.x*Math.abs(bs.x)+i.y*Math.abs(bs.y)+i.z*Math.abs(bs.z),c=e.dot(bs),l=t.dot(bs),h=n.dot(bs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Kt=new J,Ma=new Pe;let Np=0;class nn extends Cs{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Np++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ou,this.updateRanges=[],this.gpuType=Zn,this.version=0,this._normalizationScale=e!==void 0?Mo(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ma.fromBufferAttribute(this,t),Ma.applyMatrix3(e),this.setXY(t,Ma.x,Ma.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Dl(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Nl(e,this.array)}}class pu extends nn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class mu extends nn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class mt extends nn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Ip=new di,xr=new J,Ko=new J;class Pi{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Ip.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xr.subVectors(e,this.center);const t=xr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(xr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ko.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xr.copy(e.center).add(Ko)),this.expandByPoint(xr.copy(e.center).sub(Ko))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Fp=0;const qn=new et,Jo=new Bt,Bs=new J,zn=new di,vr=new di,ln=new J;class Ut extends Cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tp(e)?mu:pu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ct().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,n){return qn.makeTranslation(e,t,n),this.applyMatrix4(qn),this}scale(e,t,n){return qn.makeScale(e,t,n),this.applyMatrix4(qn),this}lookAt(e){return Jo.lookAt(e),Jo.updateMatrix(),this.applyMatrix4(Jo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new mt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){const n=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];vr.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(zn.min,vr.min),zn.expandByPoint(ln),ln.addVectors(zn.max,vr.max),zn.expandByPoint(ln)):(zn.expandByPoint(vr.min),zn.expandByPoint(vr.max))}zn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)ln.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(ln));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ln.fromBufferAttribute(o,l),c&&(Bs.fromBufferAttribute(e,l),ln.add(Bs)),i=Math.max(i,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new nn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new J,c[R]=new J;const h=new J,f=new J,d=new J,u=new Pe,g=new Pe,_=new Pe,p=new J,m=new J;function x(R,E,T){l[R]=l[E]=l[T]=1,h.fromBufferAttribute(n,R),f.fromBufferAttribute(n,E),d.fromBufferAttribute(n,T),u.fromBufferAttribute(r,R),g.fromBufferAttribute(r,E),_.fromBufferAttribute(r,T),f.sub(h),d.sub(h),g.sub(u),_.sub(u);const L=1/(g.x*_.y-_.x*g.y);isFinite(L)&&(p.copy(f).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(L),m.copy(d).multiplyScalar(g.x).addScaledVector(f,-_.x).multiplyScalar(L),o[R].add(p),o[E].add(p),o[T].add(p),c[R].add(m),c[E].add(m),c[T].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let R=0,E=M.length;R<E;++R){const T=M[R],L=T.start,H=T.count;for(let D=L,j=L+H;D<j;D+=3)x(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const b=new J,S=new J,w=new J,v=new J;function y(R){w.fromBufferAttribute(i,R),v.copy(w);const E=o[R];b.copy(E),b.sub(w.multiplyScalar(w.dot(E))).normalize(),S.crossVectors(v,E);const L=S.dot(c[R])<0?-1:1;a.setXYZW(R,b.x,b.y,b.z,L)}for(let R=0,E=n.count;R<E;++R)l[R]&&y(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new nn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);const i=new J,r=new J,a=new J,o=new J,c=new J,l=new J,h=new J,f=new J;if(e)for(let d=0,u=e.count;d<u;d+=3){const g=e.getX(d+0),_=e.getX(d+1),p=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,f=o.normalized,d=new l.constructor(c.length*h);let u=0,g=0;for(let _=0,p=c.length;_<p;_++){o.isInterleavedBufferAttribute?u=c[_]*o.data.stride+o.offset:u=c[_]*h;for(let m=0;m<h;m++)d[g++]=l[u++]}return new nn(d,h,f)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ut,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){const d=l[h],u=e(d,n);c.push(u)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){const u=l[f];h.push(u.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],f=r[l];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,h=a.length;l<h;l++){const f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Up{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ou,this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=_h(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=_h(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function _h(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=ui()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const wn=new J;class Fl{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Mo(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ho("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new nn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Fl(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ho("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Dl(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Nl(e,this.data.array)}}const Yo=new J,kp=new J,Op=new ct;class is{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Yo.subVectors(n,t).cross(kp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const i=e.delta(Yo),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Op.getNormalMatrix(e),i=this.coplanarPoint(Yo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let zp=0;class Ai extends Cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=ui(),this.name="",this.type="Material",this.blending=kr,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zf,this.blendDst=Bf,this.blendEquation=js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Do,this.stencilZFail=Do,this.stencilZPass=Do,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){$e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new st().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new is().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const ki=new J,Zo=new J,ya=new J,Sa=new J;class So{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ki.copy(this.origin).addScaledVector(this.direction,t),ki.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Zo.copy(e).add(t).multiplyScalar(.5),ya.copy(t).sub(e).normalize(),Sa.copy(this.origin).sub(Zo);const r=e.distanceTo(t)*.5,a=-this.direction.dot(ya),o=Sa.dot(this.direction),c=-Sa.dot(ya),l=Sa.lengthSq(),h=Math.abs(1-a*a);let f,d,u,g;if(h>0)if(f=a*c-o,d=a*o-c,g=r*h,f>=0)if(d>=-g)if(d<=g){const _=1/h;f*=_,d*=_,u=f*(f+a*d+2*o)+d*(a*f+d+2*c)+l}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*c)+l;else d<=-g?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l):d<=g?(f=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+l):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Zo).addScaledVector(ya,d),u}intersectSphere(e,t){if(e.radius<0)return null;ki.subVectors(e.center,this.origin);const n=ki.dot(this.direction),i=ki.dot(ki)-n*n,r=e.radius*e.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(o=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ki)!==null}intersectTriangle(e,t,n,i,r){const a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,f=e.x-a.x,d=e.y-a.y,u=e.z-a.z,g=t.x-a.x,_=t.y-a.y,p=t.z-a.z,m=n.x-a.x,x=n.y-a.y,M=n.z-a.z,b=Math.abs(c),S=Math.abs(l),w=Math.abs(h);let v,y,R,E,T,L,H,D,j,I,G,O;if(b>=S&&b>=w?(R=c,L=f,j=g,O=m,c>=0?(v=l,y=h,E=d,T=u,H=_,D=p,I=x,G=M):(v=h,y=l,E=u,T=d,H=p,D=_,I=M,G=x)):S>=w?(R=l,L=d,j=_,O=x,l>=0?(v=h,y=c,E=u,T=f,H=p,D=g,I=M,G=m):(v=c,y=h,E=f,T=u,H=g,D=p,I=m,G=M)):(R=h,L=u,j=p,O=M,h>=0?(v=c,y=l,E=f,T=d,H=g,D=_,I=m,G=x):(v=l,y=c,E=d,T=f,H=_,D=g,I=x,G=m)),R===0)return null;const C=v/R,N=y/R,z=1/R,W=E-C*L,ee=T-N*L,K=H-C*j,$=D-N*j,k=I-C*O,V=G-N*O,q=k*$-V*K,te=W*V-ee*k,fe=K*ee-$*W;if(i){if(q<0||te<0||fe<0)return null}else if((q<0||te<0||fe<0)&&(q>0||te>0||fe>0))return null;const se=q+te+fe;if(se===0)return null;const xe=z*(q*L+te*j+fe*O);return(se>0?xe<0:xe>0)?null:this.at(xe/se,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class cs extends Ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=Gf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Mh=new et,xs=new So,wa=new Pi,yh=new J,Ea=new J,Ta=new J,Aa=new J,$o=new J,Ra=new J,Sh=new J,Pa=new J;class sn extends Bt{constructor(e=new Ut,t=new cs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(r&&o){Ra.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],f=r[c];h!==0&&($o.fromBufferAttribute(f,e),a?Ra.addScaledVector($o,h):Ra.addScaledVector($o.sub(t),h))}t.add(Ra)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(r),xs.copy(e.ray).recast(e.near),!(wa.containsPoint(xs.origin)===!1&&(xs.intersectSphere(wa,yh)===null||xs.origin.distanceToSquared(yh)>(e.far-e.near)**2))&&(Mh.copy(r).invert(),xs.copy(e.ray).applyMatrix4(Mh),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,xs)))}_computeIntersections(e,t,n){let i;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const p=d[g],m=a[p.materialIndex],x=Math.max(p.start,u.start),M=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let b=x,S=M;b<S;b+=3){const w=o.getX(b),v=o.getX(b+1),y=o.getX(b+2);i=Ca(this,m,e,n,l,h,f,w,v,y),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const g=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let p=g,m=_;p<m;p+=3){const x=o.getX(p),M=o.getX(p+1),b=o.getX(p+2);i=Ca(this,a,e,n,l,h,f,x,M,b),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const p=d[g],m=a[p.materialIndex],x=Math.max(p.start,u.start),M=Math.min(c.count,Math.min(p.start+p.count,u.start+u.count));for(let b=x,S=M;b<S;b+=3){const w=b,v=b+1,y=b+2;i=Ca(this,m,e,n,l,h,f,w,v,y),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const g=Math.max(0,u.start),_=Math.min(c.count,u.start+u.count);for(let p=g,m=_;p<m;p+=3){const x=p,M=p+1,b=p+2;i=Ca(this,a,e,n,l,h,f,x,M,b),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}}function Bp(s,e,t,n,i,r,a,o){let c;if(e.side===In?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===hs,o),c===null)return null;Pa.copy(o),Pa.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Pa);return l<t.near||l>t.far?null:{distance:l,point:Pa.clone(),object:s}}function Ca(s,e,t,n,i,r,a,o,c,l){s.getVertexPosition(o,Ea),s.getVertexPosition(c,Ta),s.getVertexPosition(l,Aa);const h=Bp(s,e,t,n,Ea,Ta,Aa,Sh);if(h){const f=new J;li.getBarycoord(Sh,Ea,Ta,Aa,f),i&&(h.uv=li.getInterpolatedAttribute(i,o,c,l,f,new Pe)),r&&(h.uv1=li.getInterpolatedAttribute(r,o,c,l,f,new Pe)),a&&(h.normal=li.getInterpolatedAttribute(a,o,c,l,f,new J),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new J,materialIndex:0};li.getNormal(Ea,Ta,Aa,d.normal),h.face=d,h.barycoord=f}return h}const _r=new Pt,wh=new Pt,Eh=new Pt,Gp=new Pt,Th=new et,La=new J,Qo=new Pi,Ah=new et,ec=new So;class Hp extends sn{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=th,this.bindMatrix=new et,this.bindMatrixInverse=new et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new di),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,La),this.boundingBox.expandByPoint(La)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Pi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,La),this.boundingSphere.expandByPoint(La)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qo.copy(this.boundingSphere),Qo.applyMatrix4(i),e.ray.intersectsSphere(Qo)!==!1&&(Ah.copy(i).invert(),ec.copy(e.ray).applyMatrix4(Ah),!(this.boundingBox!==null&&ec.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ec)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Pt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===th?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Vd?this.bindMatrixInverse.copy(this.bindMatrix).invert():$e("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;wh.fromBufferAttribute(i.attributes.skinIndex,e),Eh.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(_r.copy(t),t.set(0,0,0,0)):(_r.set(t.x,t.y,t.z,1),t.set(0,0,0)),_r.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=Eh.getComponent(r);if(a!==0){const o=wh.getComponent(r);Th.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Gp.copy(_r).applyMatrix4(Th),a)}}return t.isVector4&&(t.w=_r.w),t.applyMatrix4(this.bindMatrixInverse)}}class gu extends Bt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ul extends tn{constructor(e=null,t=1,n=1,i,r,a,o,c,l=Qt,h=Qt,f,d){super(null,a,o,c,l,h,i,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Rh=new et,Vp=new et;class kl{constructor(e=[],t=[]){this.uuid=ui(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){$e("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new et)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new et;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:Vp;Rh.multiplyMatrices(o,t[r]),Rh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new kl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Ul(t,e,e,$n,Zn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let a=t[r];a===void 0&&($e("Skeleton: No bone found with UUID:",r),a=new gu),this.bones.push(a),this.boneInverses.push(new et().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const a=t[i];e.bones.push(a.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class uo extends nn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Gs=new et,Ph=new et,Da=[],Ch=new di,Wp=new et,Mr=new sn,yr=new Pi;class qp extends sn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new uo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Wp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gs),Ch.copy(e.boundingBox).applyMatrix4(Gs),this.boundingBox.union(Ch)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gs),yr.copy(e.boundingSphere).applyMatrix4(Gs),this.boundingSphere.union(yr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Mr.geometry=this.geometry,Mr.material=this.material,Mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yr.copy(this.boundingSphere),yr.applyMatrix4(n),e.ray.intersectsSphere(yr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Gs),Ph.multiplyMatrices(n,Gs),Mr.matrixWorld=Ph,Mr.raycast(e,Da);for(let a=0,o=Da.length;a<o;a++){const c=Da[a];c.instanceId=r,c.object=this,t.push(c)}Da.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new uo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ul(new Float32Array(i*this.count),i,this.count,Al,Zn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const vs=new Pi,Xp=new Pe(.5,.5),Na=new J;class $r{constructor(e=new is,t=new is,n=new is,i=new is,r=new is,a=new is){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hi,n=!1){const i=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],d=r[6],u=r[7],g=r[8],_=r[9],p=r[10],m=r[11],x=r[12],M=r[13],b=r[14],S=r[15];if(i[0].setComponents(l-a,u-h,m-g,S-x).normalize(),i[1].setComponents(l+a,u+h,m+g,S+x).normalize(),i[2].setComponents(l+o,u+f,m+_,S+M).normalize(),i[3].setComponents(l-o,u-f,m-_,S-M).normalize(),n)i[4].setComponents(c,d,p,b).normalize(),i[5].setComponents(l-c,u-d,m-p,S-b).normalize();else if(i[4].setComponents(l-c,u-d,m-p,S-b).normalize(),t===hi)i[5].setComponents(l+c,u+d,m+p,S+b).normalize();else if(t===Yr)i[5].setComponents(c,d,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(e){vs.center.set(0,0,0);const t=Xp.distanceTo(e.center);return vs.radius=.7071067811865476+t,vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Na.x=i.normal.x>0?e.max.x:e.min.x,Na.y=i.normal.y>0?e.max.y:e.min.y,Na.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Na)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Lh=new et;class Ol{constructor(){this.coordinateSystem=hi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){const r=t[i];Lh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new $r),n[i].setFromProjectionMatrix(Lh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new $r),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new Ol().copy(this)}}class bu extends Ai{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new st(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const po=new J,mo=new J,Dh=new et,Sr=new So,Ia=new Pi,tc=new J,Nh=new J;class zl extends Bt{constructor(e=new Ut,t=new bu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)po.fromBufferAttribute(t,i-1),mo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=po.distanceTo(mo);e.setAttribute("lineDistance",new mt(n,1))}else $e("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(i),Ia.radius+=r,e.ray.intersectsSphere(Ia)===!1)return;Dh.copy(i).invert(),Sr.copy(e.ray).applyMatrix4(Dh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const u=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=u,p=g-1;_<p;_+=l){const m=h.getX(_),x=h.getX(_+1),M=Fa(this,e,Sr,c,m,x,_);M&&t.push(M)}if(this.isLineLoop){const _=h.getX(g-1),p=h.getX(u),m=Fa(this,e,Sr,c,_,p,g-1);m&&t.push(m)}}else{const u=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=u,p=g-1;_<p;_+=l){const m=Fa(this,e,Sr,c,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){const _=Fa(this,e,Sr,c,g-1,u,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Fa(s,e,t,n,i,r,a){const o=s.geometry.attributes.position;if(po.fromBufferAttribute(o,i),mo.fromBufferAttribute(o,r),t.distanceSqToSegment(po,mo,tc,Nh)>n)return;tc.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(tc);if(!(l<e.near||l>e.far))return{distance:l,point:Nh.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const Ih=new J,Fh=new J;class xu extends zl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Ih.fromBufferAttribute(t,i),Fh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ih.distanceTo(Fh);e.setAttribute("lineDistance",new mt(n,1))}else $e("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class jp extends zl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class vu extends Ai{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new st(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Uh=new et,rl=new So,Ua=new Pi,ka=new J;class _u extends Bt{constructor(e=new Ut,t=new vu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(i),Ua.radius+=r,e.ray.intersectsSphere(Ua)===!1)return;Uh.copy(i).invert(),rl.copy(e.ray).applyMatrix4(Uh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){const d=Math.max(0,a.start),u=Math.min(l.count,a.start+a.count);for(let g=d,_=u;g<_;g++){const p=l.getX(g);ka.fromBufferAttribute(f,p),kh(ka,p,c,i,e,t,this)}}else{const d=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let g=d,_=u;g<_;g++)ka.fromBufferAttribute(f,g),kh(ka,g,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function kh(s,e,t,n,i,r,a){const o=rl.distanceSqToPoint(s);if(o<t){const c=new J;rl.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Mu extends tn{constructor(e=[],t=sr,n,i,r,a,o,c,l,h){super(e,t,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Bl extends tn{constructor(e,t,n,i,r,a,o,c,l){super(e,t,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Wi extends tn{constructor(e,t,n=fi,i,r,a,o=Qt,c=Qt,l,h=fs,f=1){if(h!==fs&&h!==os)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:f};super(d,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Il(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class yu extends Wi{constructor(e,t=fi,n=sr,i,r,a=Qt,o=Qt,c,l=fs){const h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Su extends tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Xi extends Ut{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],f=[];let d=0,u=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(f,2));function g(_,p,m,x,M,b,S,w,v,y,R){const E=b/v,T=S/y,L=b/2,H=S/2,D=w/2,j=v+1,I=y+1;let G=0,O=0;const C=new J;for(let N=0;N<I;N++){const z=N*T-H;for(let W=0;W<j;W++){const ee=W*E-L;C[_]=ee*x,C[p]=z*M,C[m]=D,l.push(C.x,C.y,C.z),C[_]=0,C[p]=0,C[m]=w>0?1:-1,h.push(C.x,C.y,C.z),f.push(W/v),f.push(1-N/y),G+=1}}for(let N=0;N<y;N++)for(let z=0;z<v;z++){const W=d+z+j*N,ee=d+z+j*(N+1),K=d+(z+1)+j*(N+1),$=d+(z+1)+j*N;c.push(W,ee,$),c.push(ee,K,$),O+=6}o.addGroup(u,O,R),u+=O,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Qr extends Ut{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],f=[],d=[],u=[];let g=0;const _=[],p=n/2;let m=0;x(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new mt(f,3)),this.setAttribute("normal",new mt(d,3)),this.setAttribute("uv",new mt(u,2));function x(){const b=new J,S=new J;let w=0;const v=(t-e)/n;for(let y=0;y<=r;y++){const R=[],E=y/r,T=E*(t-e)+e;for(let L=0;L<=i;L++){const H=L/i,D=H*c+o,j=Math.sin(D),I=Math.cos(D);S.x=T*j,S.y=-E*n+p,S.z=T*I,f.push(S.x,S.y,S.z),b.set(j,v,I).normalize(),d.push(b.x,b.y,b.z),u.push(H,1-E),R.push(g++)}_.push(R)}for(let y=0;y<i;y++)for(let R=0;R<r;R++){const E=_[R][y],T=_[R+1][y],L=_[R+1][y+1],H=_[R][y+1];(e>0||R!==0)&&(h.push(E,T,H),w+=3),(t>0||R!==r-1)&&(h.push(T,L,H),w+=3)}l.addGroup(m,w,0),m+=w}function M(b){const S=g,w=new Pe,v=new J;let y=0;const R=b===!0?e:t,E=b===!0?1:-1;for(let L=1;L<=i;L++)f.push(0,p*E,0),d.push(0,E,0),u.push(.5,.5),g++;const T=g;for(let L=0;L<=i;L++){const D=L/i*c+o,j=Math.cos(D),I=Math.sin(D);v.x=R*I,v.y=p*E,v.z=R*j,f.push(v.x,v.y,v.z),d.push(0,E,0),w.x=j*.5+.5,w.y=I*.5*E+.5,u.push(w.x,w.y),g++}for(let L=0;L<i;L++){const H=S+L,D=T+L;b===!0?h.push(D,D+1,H):h.push(D+1,D,H),y+=3}l.addGroup(m,y,b===!0?1:2),m+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qr(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ci{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$e("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);const h=n[i],d=n[i+1]-h,u=(a-h)/d;return(i+u)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),c=t||(a.isVector2?new Pe:new J);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new J,i=[],r=[],a=[],o=new J,c=new et;for(let u=0;u<=e;u++){const g=u/e;i[u]=this.getTangentAt(g,new J)}r[0]=new J,a[0]=new J;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),f=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(dt(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(o,g))}a[u].crossVectors(i[u],r[u])}if(t===!0){let u=Math.acos(dt(r[0].dot(r[e]),-1,1));u/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],u*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Gl extends Ci{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Pe){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*h-u*f+this.aX,l=d*f+u*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Kp extends Gl{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Hl(){let s=0,e=0,t=0,n=0;function i(r,a,o,c){s=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,f){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,u=(o-a)/h-(c-a)/(h+f)+(c-o)/f;d*=h,u*=h,i(a,o,d,u)},calc:function(r){const a=r*r,o=a*r;return s+e*r+t*a+n*o}}}const Oh=new J,zh=new J,nc=new Hl,ic=new Hl,sc=new Hl;class la extends Ci{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new J){const n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%r]:(zh.subVectors(i[0],i[1]).add(i[0]),l=zh);const f=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Oh.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Oh),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(f),u),_=Math.pow(f.distanceToSquared(d),u),p=Math.pow(d.distanceToSquared(h),u);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),nc.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,g,_,p),ic.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,g,_,p),sc.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(nc.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),ic.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),sc.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return n.set(nc.calc(c),ic.calc(c),sc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new J().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Bh(s,e,t,n,i){const r=(n-e)*.5,a=(i-t)*.5,o=s*s,c=s*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*s+t}function Jp(s,e){const t=1-s;return t*t*e}function Yp(s,e){return 2*(1-s)*s*e}function Zp(s,e){return s*s*e}function Br(s,e,t,n){return Jp(s,e)+Yp(s,t)+Zp(s,n)}function $p(s,e){const t=1-s;return t*t*t*e}function Qp(s,e){const t=1-s;return 3*t*t*s*e}function e0(s,e){return 3*(1-s)*s*s*e}function t0(s,e){return s*s*s*e}function Gr(s,e,t,n,i){return $p(s,e)+Qp(s,t)+e0(s,n)+t0(s,i)}class wu extends Ci{constructor(e=new Pe,t=new Pe,n=new Pe,i=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Pe){const n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Gr(e,i.x,r.x,a.x,o.x),Gr(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class n0 extends Ci{constructor(e=new J,t=new J,n=new J,i=new J){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new J){const n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Gr(e,i.x,r.x,a.x,o.x),Gr(e,i.y,r.y,a.y,o.y),Gr(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Eu extends Ci{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class i0 extends Ci{constructor(e=new J,t=new J){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new J){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new J){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Tu extends Ci{constructor(e=new Pe,t=new Pe,n=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Pe){const n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Br(e,i.x,r.x,a.x),Br(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Au extends Ci{constructor(e=new J,t=new J,n=new J){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new J){const n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Br(e,i.x,r.x,a.x),Br(e,i.y,r.y,a.y),Br(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ru extends Ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){const n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],f=i[a>i.length-3?i.length-1:a+2];return n.set(Bh(o,c.x,l.x,h.x,f.x),Bh(o,c.y,l.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new Pe().fromArray(i))}return this}}var go=Object.freeze({__proto__:null,ArcCurve:Kp,CatmullRomCurve3:la,CubicBezierCurve:wu,CubicBezierCurve3:n0,EllipseCurve:Gl,LineCurve:Eu,LineCurve3:i0,QuadraticBezierCurve:Tu,QuadraticBezierCurve3:Au,SplineCurve:Ru});class s0 extends Ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new go[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new go[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class al extends s0{constructor(e){super(),this.type="Path",this.currentPoint=new Pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Eu(this.currentPoint.clone(),new Pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new Tu(this.currentPoint.clone(),new Pe(e,t),new Pe(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){const o=new wu(this.currentPoint.clone(),new Pe(e,t),new Pe(n,i),new Pe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Ru(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,a,o,c),this}absellipse(e,t,n,i,r,a,o,c){const l=new Gl(e,t,n,i,r,a,o,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Pu extends al{constructor(e){super(e),this.uuid=ui(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new al().fromJSON(i))}return this}}function r0(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=Cu(s,0,i,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=h0(s,e,r,t)),s.length>80*t){o=s[0],c=s[1];let h=o,f=c;for(let d=t;d<i;d+=t){const u=s[d],g=s[d+1];u<o&&(o=u),g<c&&(c=g),u>h&&(h=u),g>f&&(f=g)}l=Math.max(h-o,f-c),l=l!==0?32767/l:0}return ea(r,a,t,o,c,l,0),a}function Cu(s,e,t,n,i){let r;if(i===M0(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=Gh(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Gh(a/n|0,s[a],s[a+1],r);return r&&or(r,r.next)&&(na(r),r=r.next),r}function Rs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(or(t,t.next)||Vt(t.prev,t,t.next)===0)){if(na(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ea(s,e,t,n,i,r,a){if(!s)return;!a&&r&&m0(s,n,i,r);let o=s;for(;s.prev!==s.next;){const c=s.prev,l=s.next;if(r?o0(s,n,i,r):a0(s)){e.push(c.i,s.i,l.i),na(s),s=l.next,o=l.next;continue}if(s=l,s===o){a?a===1?(s=c0(Rs(s),e),ea(s,e,t,n,i,r,2)):a===2&&l0(s,e,t,n,i,r):ea(Rs(s),e,t,n,i,r,1);break}}}function a0(s){const e=s.prev,t=s,n=s.next;if(Vt(e,t,n)>=0)return!1;const i=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(i,r,a),f=Math.min(o,c,l),d=Math.max(i,r,a),u=Math.max(o,c,l);let g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=f&&g.y<=u&&Dr(i,o,r,c,a,l,g.x,g.y)&&Vt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function o0(s,e,t,n){const i=s.prev,r=s,a=s.next;if(Vt(i,r,a)>=0)return!1;const o=i.x,c=r.x,l=a.x,h=i.y,f=r.y,d=a.y,u=Math.min(o,c,l),g=Math.min(h,f,d),_=Math.max(o,c,l),p=Math.max(h,f,d),m=ol(u,g,e,t,n),x=ol(_,p,e,t,n);let M=s.prevZ,b=s.nextZ;for(;M&&M.z>=m&&b&&b.z<=x;){if(M.x>=u&&M.x<=_&&M.y>=g&&M.y<=p&&M!==i&&M!==a&&Dr(o,h,c,f,l,d,M.x,M.y)&&Vt(M.prev,M,M.next)>=0||(M=M.prevZ,b.x>=u&&b.x<=_&&b.y>=g&&b.y<=p&&b!==i&&b!==a&&Dr(o,h,c,f,l,d,b.x,b.y)&&Vt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;M&&M.z>=m;){if(M.x>=u&&M.x<=_&&M.y>=g&&M.y<=p&&M!==i&&M!==a&&Dr(o,h,c,f,l,d,M.x,M.y)&&Vt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;b&&b.z<=x;){if(b.x>=u&&b.x<=_&&b.y>=g&&b.y<=p&&b!==i&&b!==a&&Dr(o,h,c,f,l,d,b.x,b.y)&&Vt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function c0(s,e){let t=s;do{const n=t.prev,i=t.next.next;!or(n,i)&&Du(n,t,t.next,i)&&ta(n,i)&&ta(i,n)&&(e.push(n.i,t.i,i.i),na(t),na(t.next),t=s=i),t=t.next}while(t!==s);return Rs(t)}function l0(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&x0(a,o)){let c=Nu(a,o);a=Rs(a,a.next),c=Rs(c,c.next),ea(a,e,t,n,i,r,0),ea(c,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function h0(s,e,t,n){const i=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,c=r<a-1?e[r+1]*n:s.length,l=Cu(s,o,c,n,!1);l===l.next&&(l.steiner=!0),i.push(b0(l))}i.sort(f0);for(let r=0;r<i.length;r++)t=u0(i[r],t);return t}function f0(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function u0(s,e){const t=d0(s,e);if(!t)return e;const n=Nu(t,s);return Rs(n,n.next),Rs(t,t.next)}function d0(s,e){let t=e;const n=s.x,i=s.y;let r=-1/0,a;if(or(s,t))return t;do{if(or(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){const f=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,c=a.x,l=a.y;let h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Lu(i<l?n:r,i,c,l,i<l?r:n,i,t.x,t.y)){const f=Math.abs(i-t.y)/(n-t.x);ta(t,s)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&p0(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function p0(s,e){return Vt(s.prev,s,e.prev)<0&&Vt(e.next,s,s.next)<0}function m0(s,e,t,n){let i=s;do i.z===0&&(i.z=ol(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,g0(i)}function g0(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function ol(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function b0(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Lu(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function Dr(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&Lu(s,e,t,n,i,r,a,o)}function x0(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!v0(s,e)&&(ta(s,e)&&ta(e,s)&&_0(s,e)&&(Vt(s.prev,s,e.prev)||Vt(s,e.prev,e))||or(s,e)&&Vt(s.prev,s,s.next)>0&&Vt(e.prev,e,e.next)>0)}function Vt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function or(s,e){return s.x===e.x&&s.y===e.y}function Du(s,e,t,n){const i=za(Vt(s,e,t)),r=za(Vt(s,e,n)),a=za(Vt(t,n,s)),o=za(Vt(t,n,e));return!!(i!==r&&a!==o||i===0&&Oa(s,t,e)||r===0&&Oa(s,n,e)||a===0&&Oa(t,s,n)||o===0&&Oa(t,e,n))}function Oa(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function za(s){return s>0?1:s<0?-1:0}function v0(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Du(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function ta(s,e){return Vt(s.prev,s,s.next)<0?Vt(s,e,s.next)>=0&&Vt(s,s.prev,e)>=0:Vt(s,e,s.prev)<0||Vt(s,s.next,e)<0}function _0(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Nu(s,e){const t=cl(s.i,s.x,s.y),n=cl(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Gh(s,e,t,n){const i=cl(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function na(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function cl(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function M0(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class y0{static triangulate(e,t,n=2){return r0(e,t,n)}}class Js{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return Js.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];Hh(e),Vh(n,e);let a=e.length;t.forEach(Hh);for(let c=0;c<t.length;c++)i.push(a),a+=t[c].length,Vh(n,t[c]);const o=y0.triangulate(n,i);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function Hh(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Vh(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Vl extends Ut{constructor(e=new Pu([new Pe(.5,.5),new Pe(-.5,.5),new Pe(-.5,-.5),new Pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let o=0,c=e.length;o<c;o++){const l=e[o];a(l)}this.setAttribute("position",new mt(i,3)),this.setAttribute("uv",new mt(r,2)),this.computeVertexNormals();function a(o){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:u-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:S0;let M,b=!1,S,w,v,y;if(m){M=m.getSpacedPoints(h),b=!0,d=!1;const oe=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(h,oe),w=new J,v=new J,y=new J}d||(p=0,u=0,g=0,_=0);const R=o.extractPoints(l);let E=R.shape;const T=R.holes;if(!Js.isClockWise(E)){E=E.reverse();for(let oe=0,ve=T.length;oe<ve;oe++){const Me=T[oe];Js.isClockWise(Me)&&(T[oe]=Me.reverse())}}function H(oe){const Me=10000000000000001e-36;let Fe=oe[0];for(let Ae=1;Ae<=oe.length;Ae++){const tt=Ae%oe.length,B=oe[tt],Q=B.x-Fe.x,le=B.y-Fe.y,re=Q*Q+le*le,U=Math.max(Math.abs(B.x),Math.abs(B.y),Math.abs(Fe.x),Math.abs(Fe.y)),Oe=Me*U*U;if(re<=Oe){oe.splice(tt,1),Ae--;continue}Fe=B}}H(E),T.forEach(H);const D=T.length,j=E;for(let oe=0;oe<D;oe++){const ve=T[oe];E=E.concat(ve)}function I(oe,ve,Me){return ve||rt("ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(ve,Me)}const G=E.length;function O(oe,ve,Me){let Fe,Ae,tt;const B=oe.x-ve.x,Q=oe.y-ve.y,le=Me.x-oe.x,re=Me.y-oe.y,U=B*B+Q*Q,Oe=B*re-Q*le;if(Math.abs(Oe)>Number.EPSILON){const Ce=Math.sqrt(U),Ze=Math.sqrt(le*le+re*re),be=ve.x-Q/Ce,at=ve.y+B/Ce,De=Me.x-re/Ze,Ve=Me.y+le/Ze,F=((De-be)*re-(Ve-at)*le)/(B*re-Q*le);Fe=be+B*F-oe.x,Ae=at+Q*F-oe.y;const A=Fe*Fe+Ae*Ae;if(A<=2)return new Pe(Fe,Ae);tt=Math.sqrt(A/2)}else{let Ce=!1;B>Number.EPSILON?le>Number.EPSILON&&(Ce=!0):B<-Number.EPSILON?le<-Number.EPSILON&&(Ce=!0):Math.sign(Q)===Math.sign(re)&&(Ce=!0),Ce?(Fe=-Q,Ae=B,tt=Math.sqrt(U)):(Fe=B,Ae=Q,tt=Math.sqrt(U/2))}return new Pe(Fe/tt,Ae/tt)}const C=[];for(let oe=0,ve=j.length,Me=ve-1,Fe=oe+1;oe<ve;oe++,Me++,Fe++)Me===ve&&(Me=0),Fe===ve&&(Fe=0),C[oe]=O(j[oe],j[Me],j[Fe]);const N=[];let z,W=C.concat();for(let oe=0,ve=D;oe<ve;oe++){const Me=T[oe];z=[];for(let Fe=0,Ae=Me.length,tt=Ae-1,B=Fe+1;Fe<Ae;Fe++,tt++,B++)tt===Ae&&(tt=0),B===Ae&&(B=0),z[Fe]=O(Me[Fe],Me[tt],Me[B]);N.push(z),W=W.concat(z)}let ee;if(p===0)ee=Js.triangulateShape(j,T);else{const oe=[],ve=[];for(let Me=0;Me<p;Me++){const Fe=Me/p,Ae=u*Math.cos(Fe*Math.PI/2),tt=g*Math.sin(Fe*Math.PI/2)+_;for(let B=0,Q=j.length;B<Q;B++){const le=I(j[B],C[B],tt);te(le.x,le.y,-Ae),Fe===0&&oe.push(le)}for(let B=0,Q=D;B<Q;B++){const le=T[B];z=N[B];const re=[];for(let U=0,Oe=le.length;U<Oe;U++){const Ce=I(le[U],z[U],tt);te(Ce.x,Ce.y,-Ae),Fe===0&&re.push(Ce)}Fe===0&&ve.push(re)}}ee=Js.triangulateShape(oe,ve)}const K=ee.length,$=g+_;for(let oe=0;oe<G;oe++){const ve=d?I(E[oe],W[oe],$):E[oe];b?(v.copy(S.normals[0]).multiplyScalar(ve.x),w.copy(S.binormals[0]).multiplyScalar(ve.y),y.copy(M[0]).add(v).add(w),te(y.x,y.y,y.z)):te(ve.x,ve.y,0)}for(let oe=1;oe<=h;oe++)for(let ve=0;ve<G;ve++){const Me=d?I(E[ve],W[ve],$):E[ve];b?(v.copy(S.normals[oe]).multiplyScalar(Me.x),w.copy(S.binormals[oe]).multiplyScalar(Me.y),y.copy(M[oe]).add(v).add(w),te(y.x,y.y,y.z)):te(Me.x,Me.y,f/h*oe)}for(let oe=p-1;oe>=0;oe--){const ve=oe/p,Me=u*Math.cos(ve*Math.PI/2),Fe=g*Math.sin(ve*Math.PI/2)+_;for(let Ae=0,tt=j.length;Ae<tt;Ae++){const B=I(j[Ae],C[Ae],Fe);te(B.x,B.y,f+Me)}for(let Ae=0,tt=T.length;Ae<tt;Ae++){const B=T[Ae];z=N[Ae];for(let Q=0,le=B.length;Q<le;Q++){const re=I(B[Q],z[Q],Fe);b?te(re.x,re.y+M[h-1].y,M[h-1].x+Me):te(re.x,re.y,f+Me)}}}k(),V();function k(){const oe=i.length/3;if(d){let ve=0,Me=G*ve;for(let Fe=0;Fe<K;Fe++){const Ae=ee[Fe];fe(Ae[2]+Me,Ae[1]+Me,Ae[0]+Me)}ve=h+p*2,Me=G*ve;for(let Fe=0;Fe<K;Fe++){const Ae=ee[Fe];fe(Ae[0]+Me,Ae[1]+Me,Ae[2]+Me)}}else{for(let ve=0;ve<K;ve++){const Me=ee[ve];fe(Me[2],Me[1],Me[0])}for(let ve=0;ve<K;ve++){const Me=ee[ve];fe(Me[0]+G*h,Me[1]+G*h,Me[2]+G*h)}}n.addGroup(oe,i.length/3-oe,0)}function V(){const oe=i.length/3;let ve=0;q(j,ve),ve+=j.length;for(let Me=0,Fe=T.length;Me<Fe;Me++){const Ae=T[Me];q(Ae,ve),ve+=Ae.length}n.addGroup(oe,i.length/3-oe,1)}function q(oe,ve){let Me=oe.length;for(;--Me>=0;){const Fe=Me;let Ae=Me-1;Ae<0&&(Ae=oe.length-1);for(let tt=0,B=h+p*2;tt<B;tt++){const Q=G*tt,le=G*(tt+1),re=ve+Fe+Q,U=ve+Ae+Q,Oe=ve+Ae+le,Ce=ve+Fe+le;se(re,U,Oe,Ce)}}}function te(oe,ve,Me){c.push(oe),c.push(ve),c.push(Me)}function fe(oe,ve,Me){xe(oe),xe(ve),xe(Me);const Fe=i.length/3,Ae=x.generateTopUV(n,i,Fe-3,Fe-2,Fe-1);qe(Ae[0]),qe(Ae[1]),qe(Ae[2])}function se(oe,ve,Me,Fe){xe(oe),xe(ve),xe(Fe),xe(ve),xe(Me),xe(Fe);const Ae=i.length/3,tt=x.generateSideWallUV(n,i,Ae-6,Ae-3,Ae-2,Ae-1);qe(tt[0]),qe(tt[1]),qe(tt[3]),qe(tt[1]),qe(tt[2]),qe(tt[3])}function xe(oe){i.push(c[oe*3+0]),i.push(c[oe*3+1]),i.push(c[oe*3+2])}function qe(oe){r.push(oe.x),r.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return w0(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new go[i.type]().fromJSON(i)),new Vl(n,e.options)}}const S0={generateTopUV:function(s,e,t,n,i){const r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new Pe(r,a),new Pe(o,c),new Pe(l,h)]},generateSideWallUV:function(s,e,t,n,i,r){const a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],f=e[n*3+2],d=e[i*3],u=e[i*3+1],g=e[i*3+2],_=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new Pe(a,1-c),new Pe(l,1-f),new Pe(d,1-g),new Pe(_,1-m)]:[new Pe(o,1-c),new Pe(h,1-f),new Pe(u,1-g),new Pe(p,1-m)]}};function w0(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Wl extends Ut{constructor(e=[new Pe(0,-.5),new Pe(.5,0),new Pe(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=dt(i,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],h=1/t,f=new J,d=new Pe,u=new J,g=new J,_=new J;let p=0,m=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:p=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,u.x=m*1,u.y=-p,u.z=m*0,_.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case e.length-1:_.normalize(),c.push(_.x,_.y,_.z);break;default:p=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,u.x=m*1,u.y=-p,u.z=m*0,g.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),c.push(u.x,u.y,u.z),_.copy(g)}for(let x=0;x<=t;x++){const M=n+x*h*i,b=Math.sin(M),S=Math.cos(M);for(let w=0;w<=e.length-1;w++){f.x=e[w].x*b,f.y=e[w].y,f.z=e[w].x*S,a.push(f.x,f.y,f.z),d.x=x/t,d.y=w/(e.length-1),o.push(d.x,d.y);const v=c[3*w+0]*b,y=c[3*w+1],R=c[3*w+0]*S;l.push(v,y,R)}}for(let x=0;x<t;x++)for(let M=0;M<e.length-1;M++){const b=M+x*e.length,S=b,w=b+e.length,v=b+e.length+1,y=b+1;r.push(S,w,y),r.push(v,y,w)}this.setIndex(r),this.setAttribute("position",new mt(a,3)),this.setAttribute("uv",new mt(o,2)),this.setAttribute("normal",new mt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wl(e.points,e.segments,e.phiStart,e.phiLength)}}class gn extends Ut{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,f=e/o,d=t/c,u=[],g=[],_=[],p=[];for(let m=0;m<h;m++){const x=m*d-a;for(let M=0;M<l;M++){const b=M*f-r;g.push(b,-x,0),_.push(0,0,1),p.push(M/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<o;x++){const M=x+l*m,b=x+l*(m+1),S=x+1+l*(m+1),w=x+1+l*m;u.push(M,b,w),u.push(b,S,w)}this.setIndex(u),this.setAttribute("position",new mt(g,3)),this.setAttribute("normal",new mt(_,3)),this.setAttribute("uv",new mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ps extends Ut{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],f=new J,d=new J,u=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){const x=[],M=m/n,b=a+M*o,S=e*Math.cos(b),w=Math.sqrt(e*e-S*S);let v=0;m===0&&a===0?v=.5/t:m===n&&c===Math.PI&&(v=-.5/t);for(let y=0;y<=t;y++){const R=y/t,E=i+R*r;f.x=-w*Math.cos(E),f.y=S,f.z=w*Math.sin(E),g.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),p.push(R+v,1-M),x.push(l++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<t;x++){const M=h[m][x+1],b=h[m][x],S=h[m+1][x],w=h[m+1][x+1];(m!==0||a>0)&&u.push(M,b,w),(m!==n-1||c<Math.PI)&&u.push(b,S,w)}this.setIndex(u),this.setAttribute("position",new mt(g,3)),this.setAttribute("normal",new mt(_,3)),this.setAttribute("uv",new mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ps(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ha extends Ut{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);const c=[],l=[],h=[],f=[],d=new J,u=new J,g=new J;for(let _=0;_<=n;_++){const p=a+_/n*o;for(let m=0;m<=i;m++){const x=m/i*r;u.x=(e+t*Math.cos(p))*Math.cos(x),u.y=(e+t*Math.cos(p))*Math.sin(x),u.z=t*Math.sin(p),l.push(u.x,u.y,u.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),g.subVectors(u,d).normalize(),h.push(g.x,g.y,g.z),f.push(m/i),f.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=i;p++){const m=(i+1)*_+p-1,x=(i+1)*(_-1)+p-1,M=(i+1)*(_-1)+p,b=(i+1)*_+p;c.push(m,x,b),c.push(x,M,b)}this.setIndex(c),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ha(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class fa extends Ut{constructor(e=new Au(new J(-1,-1,0),new J(-1,1,0),new J(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new J,c=new J,l=new Pe;let h=new J;const f=[],d=[],u=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new mt(f,3)),this.setAttribute("normal",new mt(d,3)),this.setAttribute("uv",new mt(u,2));function _(){for(let M=0;M<t;M++)p(M);p(r===!1?t:0),x(),m()}function p(M){h=e.getPointAt(M/t,h);const b=a.normals[M],S=a.binormals[M];for(let w=0;w<=i;w++){const v=w/i*Math.PI*2,y=Math.sin(v),R=-Math.cos(v);c.x=R*b.x+y*S.x,c.y=R*b.y+y*S.y,c.z=R*b.z+y*S.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,f.push(o.x,o.y,o.z)}}function m(){for(let M=1;M<=t;M++)for(let b=1;b<=i;b++){const S=(i+1)*(M-1)+(b-1),w=(i+1)*M+(b-1),v=(i+1)*M+b,y=(i+1)*(M-1)+b;g.push(S,w,y),g.push(w,v,y)}}function x(){for(let M=0;M<=t;M++)for(let b=0;b<=i;b++)l.x=M/t,l.y=b/i,u.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new fa(new go[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function cr(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];if(Wh(i))i.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Wh(i[0])){const r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Tn(s){const e={};for(let t=0;t<s.length;t++){const n=cr(s[t]);for(const i in n)e[i]=n[i]}return e}function Wh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function E0(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Iu(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}const T0={clone:cr,merge:Tn};var A0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,R0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Nn extends Ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=A0,this.fragmentShader=R0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cr(e.uniforms),this.uniformsGroups=E0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new st().setHex(i.value);break;case"v2":this.uniforms[n].value=new Pe().fromArray(i.value);break;case"v3":this.uniforms[n].value=new J().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Pt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ct().fromArray(i.value);break;case"m4":this.uniforms[n].value=new et().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class P0 extends Nn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class lr extends Ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new st(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sl,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class pi extends lr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Pe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return dt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new st(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new st(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new st(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Qs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Qs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class C0 extends Ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class L0 extends Ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function ss(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Nr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function D0(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function qh(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let c=0;c!==e;++c)i[a++]=s[o+c]}return i}function N0(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}class hr{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class I0 extends hr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ih,endingEnd:ih}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case sh:r=e,o=2*t-n;break;case rh:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case sh:a=e,c=2*n-t;break;case rh:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}const l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(n-t)/(i-t),_=g*g,p=_*g,m=-d*p+2*d*_-d*g,x=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*g+1,M=(-1-u)*p+(1.5+u)*_+.5*g,b=u*p-u*_;for(let S=0;S!==o;++S)r[S]=m*a[h+S]+x*a[l+S]+M*a[c+S]+b*a[f+S];return r}}class F0 extends hr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),f=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*f+a[c+d]*h;return r}}class U0 extends hr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class k0 extends hr{interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,f=this.outTangents;if(!h||!f){const g=(n-t)/(i-t),_=1-g;for(let p=0;p!==o;++p)r[p]=a[l+p]*_+a[c+p]*g;return r}const d=o*2,u=e-1;for(let g=0;g!==o;++g){const _=a[l+g],p=a[c+g],m=u*d+g*2,x=f[m],M=f[m+1],b=e*d+g*2,S=h[b],w=h[b+1],v=z0(n,t,x,S,i);r[g]=Fu(v,_,M,w,p)}return r}}function Fu(s,e,t,n,i){const r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function O0(s,e,t,n,i){const r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function z0(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){const o=Fu(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;const c=O0(r,e,t,n,i);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}class mi{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ss(t,this.TimeBufferType),this.values=ss(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ss(e.times,Array),values:ss(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Nr(e.settings)&&(n.settings={inTangents:ss(e.settings.inTangents,Array),outTangents:ss(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new U0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new F0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new I0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new k0(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Kr:t=this.InterpolantFactoryMethodDiscrete;break;case Jr:t=this.InterpolantFactoryMethodLinear;break;case Lo:t=this.InterpolantFactoryMethodSmooth;break;case nh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $e("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kr;case this.InterpolantFactoryMethodLinear:return Jr;case this.InterpolantFactoryMethodSmooth:return Lo;case this.InterpolantFactoryMethodBezier:return nh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Nr(this.settings)&&(Xh(this.settings.inTangents,e),Xh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Nr(this.settings)&&(jh(this.settings.inTangents,e),jh(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,i=n.length;let r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){rt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){rt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&np(i))for(let o=0,c=i.length;o!==c;++o){const l=i[o];if(isNaN(l)){rt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Lo,r=e.length-1;let a=1;for(let o=1;o<r;++o){let c=!1;const l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(i)c=!0;else{const f=o*n,d=f-n,u=f+n;for(let g=0;g!==n;++g){const _=t[f+g];if(_!==t[d+g]||_!==t[u+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];const f=o*n,d=a*n;for(let u=0;u!==n;++u)t[d+u]=t[f+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Nr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}}function Xh(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function jh(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}mi.prototype.ValueTypeName="";mi.prototype.TimeBufferType=Float32Array;mi.prototype.ValueBufferType=Float32Array;mi.prototype.DefaultInterpolation=Jr;class fr extends mi{constructor(e,t,n){super(e,t,n)}}fr.prototype.ValueTypeName="bool";fr.prototype.ValueBufferType=Array;fr.prototype.DefaultInterpolation=Kr;fr.prototype.InterpolantFactoryMethodLinear=void 0;fr.prototype.InterpolantFactoryMethodSmooth=void 0;class Uu extends mi{constructor(e,t,n,i){super(e,t,n,i)}}Uu.prototype.ValueTypeName="color";class ia extends mi{constructor(e,t,n,i){super(e,t,n,i)}}ia.prototype.ValueTypeName="number";class B0 extends hr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t);let l=e*o;for(let h=l+o;l!==h;l+=4)fn.slerpFlat(r,0,a,l-o,a,l,c);return r}}class sa extends mi{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new B0(this.times,this.values,this.getValueSize(),e)}}sa.prototype.ValueTypeName="quaternion";sa.prototype.InterpolantFactoryMethodSmooth=void 0;class ur extends mi{constructor(e,t,n){super(e,t,n)}}ur.prototype.ValueTypeName="string";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=Kr;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;class bo extends mi{constructor(e,t,n,i){super(e,t,n,i)}}bo.prototype.ValueTypeName="vector";class G0{constructor(e="",t=-1,n=[],i=Wd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ui(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(V0(n[a]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(mi.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);const h=D0(c);c=qh(c,1,h),l=qh(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new ia(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],h=l.name.match(r);if(h&&h.length>1){const f=h[1];let d=i[f];d||(i[f]=d=[]),d.push(l)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function H0(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ia;case"vector":case"vector2":case"vector3":case"vector4":return bo;case"color":return Uu;case"quaternion":return sa;case"bool":case"boolean":return fr;case"string":return ur}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function V0(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=H0(s.type);if(s.times===void 0){const n=[],i=[];N0(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Nr(s.settings)&&(t.settings={inTangents:ss(s.settings.inTangents,Float32Array),outTangents:ss(s.settings.outTangents,Float32Array)}),t}const Gi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Kh(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Kh(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Kh(s){try{const e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class W0{constructor(e,t,n){const i=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){const f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){const u=l[f],g=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const q0=new W0;class dr{constructor(e){this.manager=e!==void 0?e:q0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}dr.DEFAULT_MATERIAL_NAME="__DEFAULT";const Oi={};class X0 extends Error{constructor(e,t){super(e),this.response=t}}class ku extends dr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Gi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Oi[e]!==void 0){Oi[e].push({onLoad:t,onProgress:n,onError:i});return}Oi[e]=[],Oi[e].push({onLoad:t,onProgress:n,onError:i});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&$e("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=Oi[e],f=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),u=d?parseInt(d):0,g=u!==0;let _=0;const p=new ReadableStream({start(m){x();function x(){f.read().then(({done:M,value:b})=>{if(M)m.close();else{_+=b.byteLength;const S=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:u});for(let w=0,v=h.length;w<v;w++){const y=h[w];y.onProgress&&y.onProgress(S)}m.enqueue(b),x()}},M=>{m.error(M)})}}});return new Response(p)}else throw new X0(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{const f=/charset="?([^;"\s]*)"?/i.exec(o),d=f&&f[1]?f[1].toLowerCase():void 0,u=new TextDecoder(d);return l.arrayBuffer().then(g=>u.decode(g))}}}).then(l=>{Gi.add(`file:${e}`,l);const h=Oi[e];delete Oi[e];for(let f=0,d=h.length;f<d;f++){const u=h[f];u.onLoad&&u.onLoad(l)}}).catch(l=>{const h=Oi[e];if(h===void 0)throw this.manager.itemError(e),l;delete Oi[e];for(let f=0,d=h.length;f<d;f++){const u=h[f];u.onError&&u.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Hs=new WeakMap;class j0 extends dr{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Gi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=Hs.get(a);f===void 0&&(f=[],Hs.set(a,f)),f.push({onLoad:t,onError:i})}return a}const o=Zr("img");function c(){h(),t&&t(this);const f=Hs.get(this)||[];for(let d=0;d<f.length;d++){const u=f[d];u.onLoad&&u.onLoad(this)}Hs.delete(this),r.manager.itemEnd(e)}function l(f){h(),i&&i(f),Gi.remove(`image:${e}`);const d=Hs.get(this)||[];for(let u=0;u<d.length;u++){const g=d[u];g.onError&&g.onError(f)}Hs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Gi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class Ou extends dr{constructor(e){super(e)}load(e,t,n,i){const r=new tn,a=new j0(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class wo extends Bt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new st(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class zu extends wo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new st(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const rc=new et,Jh=new J,Yh=new J;class ql{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $r,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Jh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jh),Yh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){rc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(rc,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,c=i?i.x/r.x:0,l=i?i.y/r.y:0;e.coordinateSystem===Yr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(rc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ba=new J,Ga=new fn,bi=new J;class Eo extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ba,Ga,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,Ga,bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ba,Ga,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,Ga,bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const $i=new J,Zh=new Pe,$h=new Pe;class $t extends Eo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Or*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ar*2*Math.atan(Math.tan(Or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($i.x,$i.y).multiplyScalar(-e/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($i.x,$i.y).multiplyScalar(-e/$i.z)}getViewSize(e,t){return this.getViewBounds(e,Zh,$h),t.subVectors($h,Zh)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Or*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class K0 extends ql{constructor(){super(new $t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=ar*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Bu extends wo{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new K0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class J0 extends ql{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0}}class xo extends wo{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new J0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class ra extends Eo{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Y0 extends ql{constructor(){super(new ra(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ll extends wo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new Y0}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Hr{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const ac=new WeakMap;class Z0 extends dr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&$e("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&$e("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Gi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{ac.has(a)===!0?(i&&i(ac.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Gi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),ac.set(c,l),Gi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Gi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Vs=-90,Ws=1;class hl extends Bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new $t(Vs,Ws,e,t);i.layers=this.layers,this.add(i);const r=new $t(Vs,Ws,e,t);r.layers=this.layers,this.add(r);const a=new $t(Vs,Ws,e,t);a.layers=this.layers,this.add(a);const o=new $t(Vs,Ws,e,t);o.layers=this.layers,this.add(o);const c=new $t(Vs,Ws,e,t);c.layers=this.layers,this.add(c);const l=new $t(Vs,Ws,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===hi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,d,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class $0 extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Xl="\\[\\]\\.:\\/",Q0=new RegExp("["+Xl+"]","g"),jl="[^"+Xl+"]",em="[^"+Xl.replace("\\.","")+"]",tm=/((?:WC+[\/:])*)/.source.replace("WC",jl),nm=/(WCOD+)?/.source.replace("WCOD",em),im=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jl),sm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jl),rm=new RegExp("^"+tm+nm+im+sm+"$"),am=["material","materials","bones","map"];class om{constructor(e,t,n){const i=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Rt{constructor(e,t,n){this.path=t,this.parsedPath=n||Rt.parseTrackName(t),this.node=Rt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Rt.Composite(e,t,n):new Rt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Q0,"")}static parseTrackName(e){const t=rm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);am.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=Rt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const a=e[i];if(a===void 0){const l=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Rt.Composite=om;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function Qh(s,e,t,n){const i=cm(n);switch(t){case tu:return s*e;case Al:return s*e/i.components*i.byteLength;case Rl:return s*e/i.components*i.byteLength;case As:return s*e*2/i.components*i.byteLength;case Pl:return s*e*2/i.components*i.byteLength;case nu:return s*e*3/i.components*i.byteLength;case $n:return s*e*4/i.components*i.byteLength;case Cl:return s*e*4/i.components*i.byteLength;case Ya:case Za:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case $a:case Qa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Rc:case Cc:return Math.max(s,16)*Math.max(e,8)/4;case Ac:case Pc:return Math.max(s,8)*Math.max(e,8)/2;case Lc:case Dc:case Ic:case Fc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Nc:case oo:case Uc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case kc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Oc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case zc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Hc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Wc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case qc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case jc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Kc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Jc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Yc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Zc:case $c:case Qc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case el:case tl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case co:case nl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cm(s){switch(s){case Dn:case Zf:return{byteLength:1,components:1};case jr:case $f:case ei:return{byteLength:2,components:1};case El:case Tl:return{byteLength:2,components:4};case fi:case wl:case Zn:return{byteLength:4,components:1};case Qf:case eu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sl}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sl);function Gu(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function lm(s){const e=new WeakMap;function t(o,c){const l=o.array,h=o.usage,f=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),o.onUploadCallback();let u;if(l instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=s.SHORT;else if(l instanceof Uint32Array)u=s.UNSIGNED_INT;else if(l instanceof Int32Array)u=s.INT;else if(l instanceof Int8Array)u=s.BYTE;else if(l instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){const h=c.array,f=c.updateRanges;if(s.bindBuffer(l,o),f.length===0)s.bufferSubData(l,0,h);else{f.sort((u,g)=>u.start-g.start);let d=0;for(let u=1;u<f.length;u++){const g=f[d],_=f[u];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,f[d]=_)}f.length=d+1;for(let u=0,g=f.length;u<g;u++){const _=f[u];s.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var hm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fm=`#ifdef USE_ALPHAHASH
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
#endif`,um=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gm=`#ifdef USE_AOMAP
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
#endif`,bm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xm=`#ifdef USE_BATCHING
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
#endif`,vm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_m=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ym=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sm=`#ifdef USE_IRIDESCENCE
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
#endif`,wm=`#ifdef USE_BUMPMAP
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
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Nm=`#define PI 3.141592653589793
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
} // validated`,Im=`vec3 transformedNormal = objectNormal;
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
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Um=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,km=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Om=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Hm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Km=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ym=`#ifdef USE_GRADIENTMAP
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
}`,Zm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$m=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,t1=`#ifdef USE_ENVMAP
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
#endif`,n1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,i1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,s1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,a1=`PhysicalMaterial material;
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
#endif`,o1=`uniform sampler2D dfgLUT;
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
}`,c1=`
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
#endif`,l1=`#if defined( RE_IndirectDiffuse )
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
#endif`,h1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,u1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,d1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,g1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,v1=`#if defined( USE_POINTS_UV )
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
#endif`,_1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,y1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,S1=`#if defined( USE_MORPHCOLORS )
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
#endif`,w1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E1=`#ifdef USE_MORPHTARGETS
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
#endif`,T1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,R1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,P1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,D1=`#ifdef USE_NORMALMAP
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
#endif`,N1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,U1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,O1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,z1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,q1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,K1=`float getShadowMask() {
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
}`,J1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y1=`#ifdef USE_SKINNING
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
#endif`,Z1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$1=`#ifdef USE_SKINNING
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
#endif`,Q1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,eg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ng=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ig=`#ifdef USE_TRANSMISSION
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
#endif`,sg=`#ifdef USE_TRANSMISSION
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
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const lg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hg=`uniform sampler2D t2D;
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
}`,ug=`uniform float backgroundBlurriness;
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
}`,dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mg=`#include <common>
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
}`,gg=`#if DEPTH_PACKING == 3200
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
}`,bg=`#define DISTANCE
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
}`,xg=`#define DISTANCE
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
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mg=`uniform float scale;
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
}`,yg=`uniform vec3 diffuse;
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
}`,Sg=`#include <common>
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
}`,wg=`uniform vec3 diffuse;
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
}`,Eg=`#define LAMBERT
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
}`,Tg=`#define LAMBERT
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
}`,Ag=`#define MATCAP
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
}`,Rg=`#define MATCAP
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
}`,Pg=`#define NORMAL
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
}`,Cg=`#define NORMAL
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
}`,Lg=`#define PHONG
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
}`,Dg=`#define PHONG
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
}`,Ng=`#define STANDARD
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
}`,Ig=`#define STANDARD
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
}`,Fg=`#define TOON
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
}`,Ug=`#define TOON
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
}`,Og=`uniform vec3 diffuse;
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
}`,zg=`#include <common>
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
}`,Bg=`uniform vec3 color;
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
}`,Gg=`uniform float rotation;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:hm,alphahash_pars_fragment:fm,alphamap_fragment:um,alphamap_pars_fragment:dm,alphatest_fragment:pm,alphatest_pars_fragment:mm,aomap_fragment:gm,aomap_pars_fragment:bm,batching_pars_vertex:xm,batching_vertex:vm,begin_vertex:_m,beginnormal_vertex:Mm,bsdfs:ym,iridescence_fragment:Sm,bumpmap_pars_fragment:wm,clipping_planes_fragment:Em,clipping_planes_pars_fragment:Tm,clipping_planes_pars_vertex:Am,clipping_planes_vertex:Rm,color_fragment:Pm,color_pars_fragment:Cm,color_pars_vertex:Lm,color_vertex:Dm,common:Nm,defaultnormal_vertex:Im,displacementmap_pars_vertex:Fm,displacementmap_vertex:Um,emissivemap_fragment:km,emissivemap_pars_fragment:Om,colorspace_fragment:zm,colorspace_pars_fragment:Bm,envmap_fragment:Gm,envmap_common_pars_fragment:Hm,envmap_pars_fragment:Vm,envmap_pars_vertex:Wm,envmap_physical_pars_fragment:t1,envmap_vertex:qm,fog_vertex:Xm,fog_pars_vertex:jm,fog_fragment:Km,fog_pars_fragment:Jm,gradientmap_pars_fragment:Ym,lightmap_pars_fragment:Zm,lights_lambert_fragment:$m,lights_lambert_pars_fragment:Qm,lights_pars_begin:e1,lights_toon_fragment:n1,lights_toon_pars_fragment:i1,lights_phong_fragment:s1,lights_phong_pars_fragment:r1,lights_physical_fragment:a1,lights_physical_pars_fragment:o1,lights_fragment_begin:c1,lights_fragment_maps:l1,lights_fragment_end:h1,lightprobes_pars_fragment:f1,logdepthbuf_fragment:u1,logdepthbuf_pars_fragment:d1,logdepthbuf_pars_vertex:p1,logdepthbuf_vertex:m1,map_fragment:g1,map_pars_fragment:b1,map_particle_fragment:x1,map_particle_pars_fragment:v1,metalnessmap_fragment:_1,metalnessmap_pars_fragment:M1,morphinstance_vertex:y1,morphcolor_vertex:S1,morphnormal_vertex:w1,morphtarget_pars_vertex:E1,morphtarget_vertex:T1,normal_fragment_begin:A1,normal_fragment_maps:R1,normal_pars_fragment:P1,normal_pars_vertex:C1,normal_vertex:L1,normalmap_pars_fragment:D1,clearcoat_normal_fragment_begin:N1,clearcoat_normal_fragment_maps:I1,clearcoat_pars_fragment:F1,iridescence_pars_fragment:U1,opaque_fragment:k1,packing:O1,premultiplied_alpha_fragment:z1,project_vertex:B1,dithering_fragment:G1,dithering_pars_fragment:H1,roughnessmap_fragment:V1,roughnessmap_pars_fragment:W1,shadowmap_pars_fragment:q1,shadowmap_pars_vertex:X1,shadowmap_vertex:j1,shadowmask_pars_fragment:K1,skinbase_vertex:J1,skinning_pars_vertex:Y1,skinning_vertex:Z1,skinnormal_vertex:$1,specularmap_fragment:Q1,specularmap_pars_fragment:eg,tonemapping_fragment:tg,tonemapping_pars_fragment:ng,transmission_fragment:ig,transmission_pars_fragment:sg,uv_pars_fragment:rg,uv_pars_vertex:ag,uv_vertex:og,worldpos_vertex:cg,background_vert:lg,background_frag:hg,backgroundCube_vert:fg,backgroundCube_frag:ug,cube_vert:dg,cube_frag:pg,depth_vert:mg,depth_frag:gg,distance_vert:bg,distance_frag:xg,equirect_vert:vg,equirect_frag:_g,linedashed_vert:Mg,linedashed_frag:yg,meshbasic_vert:Sg,meshbasic_frag:wg,meshlambert_vert:Eg,meshlambert_frag:Tg,meshmatcap_vert:Ag,meshmatcap_frag:Rg,meshnormal_vert:Pg,meshnormal_frag:Cg,meshphong_vert:Lg,meshphong_frag:Dg,meshphysical_vert:Ng,meshphysical_frag:Ig,meshtoon_vert:Fg,meshtoon_frag:Ug,points_vert:kg,points_frag:Og,shadow_vert:zg,shadow_frag:Bg,sprite_vert:Gg,sprite_frag:Hg},ze={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},Mi={basic:{uniforms:Tn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:Tn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new st(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:Tn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:Tn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:Tn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new st(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:Tn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:Tn([ze.points,ze.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:Tn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:Tn([ze.common,ze.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:Tn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:Tn([ze.sprite,ze.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:Tn([ze.common,ze.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:Tn([ze.lights,ze.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};Mi.physical={uniforms:Tn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};const Ha={r:0,b:0,g:0},Vg=new et,Hu=new ct;Hu.set(-1,0,0,0,1,0,0,0,1);function Wg(s,e,t,n,i,r){const a=new st(0);let o=i===!0?0:1,c,l,h=null,f=0,d=null;function u(x){let M=x.isScene===!0?x.background:null;if(M&&M.isTexture){const b=x.backgroundBlurriness>0;M=e.get(M,b)}return M}function g(x){let M=!1;const b=u(x);b===null?p(a,o):b&&b.isColor&&(p(b,1),M=!0);const S=s.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(x,M){const b=u(M);b&&b.isCubeTexture?(l===void 0&&(l=new sn(new Xi(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:cr(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,w,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Vg.makeRotationFromEuler(M.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Hu),l.material.toneMapped=gt.getTransfer(b.colorSpace)!==At,(h!==b||f!==b.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,d=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new sn(new gn(2,2),new Nn({name:"BackgroundMaterial",uniforms:cr(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=gt.getTransfer(b.colorSpace)!==At,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=b,f=b.version,d=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,M){x.getRGB(Ha,Iu(s)),t.buffers.color.setClear(Ha.r,Ha.g,Ha.b,M,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,M=1){a.set(x),o=M,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,p(a,o)},render:g,addToRenderList:_,dispose:m}}function qg(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,a=!1;function o(T,L,H,D,j){let I=!1;const G=f(T,D,H,L);r!==G&&(r=G,l(r.object)),I=u(T,D,H,j),I&&g(T,D,H,j),j!==null&&e.update(j,s.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,b(T,L,H,D),j!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function c(){return s.createVertexArray()}function l(T){return s.bindVertexArray(T)}function h(T){return s.deleteVertexArray(T)}function f(T,L,H,D){const j=D.wireframe===!0;let I=n[L.id];I===void 0&&(I={},n[L.id]=I);const G=T.isInstancedMesh===!0?T.id:0;let O=I[G];O===void 0&&(O={},I[G]=O);let C=O[H.id];C===void 0&&(C={},O[H.id]=C);let N=C[j];return N===void 0&&(N=d(c()),C[j]=N),N}function d(T){const L=[],H=[],D=[];for(let j=0;j<t;j++)L[j]=0,H[j]=0,D[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:H,attributeDivisors:D,object:T,attributes:{},index:null}}function u(T,L,H,D){const j=r.attributes,I=L.attributes;let G=0;const O=H.getAttributes();for(const C in O)if(O[C].location>=0){const z=j[C];let W=I[C];if(W===void 0&&(C==="instanceMatrix"&&T.instanceMatrix&&(W=T.instanceMatrix),C==="instanceColor"&&T.instanceColor&&(W=T.instanceColor)),z===void 0||z.attribute!==W||W&&z.data!==W.data)return!0;G++}return r.attributesNum!==G||r.index!==D}function g(T,L,H,D){const j={},I=L.attributes;let G=0;const O=H.getAttributes();for(const C in O)if(O[C].location>=0){let z=I[C];z===void 0&&(C==="instanceMatrix"&&T.instanceMatrix&&(z=T.instanceMatrix),C==="instanceColor"&&T.instanceColor&&(z=T.instanceColor));const W={};W.attribute=z,z&&z.data&&(W.data=z.data),j[C]=W,G++}r.attributes=j,r.attributesNum=G,r.index=D}function _(){const T=r.newAttributes;for(let L=0,H=T.length;L<H;L++)T[L]=0}function p(T){m(T,0)}function m(T,L){const H=r.newAttributes,D=r.enabledAttributes,j=r.attributeDivisors;H[T]=1,D[T]===0&&(s.enableVertexAttribArray(T),D[T]=1),j[T]!==L&&(s.vertexAttribDivisor(T,L),j[T]=L)}function x(){const T=r.newAttributes,L=r.enabledAttributes;for(let H=0,D=L.length;H<D;H++)L[H]!==T[H]&&(s.disableVertexAttribArray(H),L[H]=0)}function M(T,L,H,D,j,I,G){G===!0?s.vertexAttribIPointer(T,L,H,j,I):s.vertexAttribPointer(T,L,H,D,j,I)}function b(T,L,H,D){_();const j=D.attributes,I=H.getAttributes(),G=L.defaultAttributeValues;for(const O in I){const C=I[O];if(C.location>=0){let N=j[O];if(N===void 0&&(O==="instanceMatrix"&&T.instanceMatrix&&(N=T.instanceMatrix),O==="instanceColor"&&T.instanceColor&&(N=T.instanceColor)),N!==void 0){const z=N.normalized,W=N.itemSize,ee=e.get(N);if(ee===void 0)continue;const K=ee.buffer,$=ee.type,k=ee.bytesPerElement,V=$===s.INT||$===s.UNSIGNED_INT||N.gpuType===wl;if(N.isInterleavedBufferAttribute){const q=N.data,te=q.isInterleavedBuffer===!0?q.stride:q.itemSize,fe=N.offset;if(q.isInstancedInterleavedBuffer||q.isInstancedBufferAttribute){for(let se=0;se<C.locationSize;se++)m(C.location+se,q.meshPerAttribute);T.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let se=0;se<C.locationSize;se++)p(C.location+se);s.bindBuffer(s.ARRAY_BUFFER,K);for(let se=0;se<C.locationSize;se++)M(C.location+se,W/C.locationSize,$,z,te*k,(fe+W/C.locationSize*se)*k,V)}else{if(N.isInstancedBufferAttribute){for(let q=0;q<C.locationSize;q++)m(C.location+q,N.meshPerAttribute);T.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let q=0;q<C.locationSize;q++)p(C.location+q);s.bindBuffer(s.ARRAY_BUFFER,K);for(let q=0;q<C.locationSize;q++)M(C.location+q,W/C.locationSize,$,z,W*k,W/C.locationSize*q*k,V)}}else if(G!==void 0){const z=G[O];if(z!==void 0)switch(z.length){case 2:s.vertexAttrib2fv(C.location,z);break;case 3:s.vertexAttrib3fv(C.location,z);break;case 4:s.vertexAttrib4fv(C.location,z);break;default:s.vertexAttrib1fv(C.location,z)}}}}x()}function S(){R();for(const T in n){const L=n[T];for(const H in L){const D=L[H];for(const j in D){const I=D[j];for(const G in I)h(I[G].object),delete I[G];delete D[j]}}delete n[T]}}function w(T){if(n[T.id]===void 0)return;const L=n[T.id];for(const H in L){const D=L[H];for(const j in D){const I=D[j];for(const G in I)h(I[G].object),delete I[G];delete D[j]}}delete n[T.id]}function v(T){for(const L in n){const H=n[L];for(const D in H){const j=H[D];if(j[T.id]===void 0)continue;const I=j[T.id];for(const G in I)h(I[G].object),delete I[G];delete j[T.id]}}}function y(T){for(const L in n){const H=n[L],D=T.isInstancedMesh===!0?T.id:0,j=H[D];if(j!==void 0){for(const I in j){const G=j[I];for(const O in G)h(G[O].object),delete G[O];delete j[I]}delete H[D],Object.keys(H).length===0&&delete n[L]}}}function R(){E(),a=!0,r!==i&&(r=i,l(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:p,disableUnusedAttributes:x}}function Xg(s,e,t){let n;function i(c){n=c}function r(c,l){s.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(s.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let u=0;u<h;u++)d+=l[u];t.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function jg(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(v){return!(v!==$n&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const y=v===ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Dn&&v!==Zn&&!y&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&($e("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:b,maxSamples:S,samples:w}}function Kg(s){const e=this;let t=null,n=0,i=!1,r=!1;const a=new is,o=new ct,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const u=f.length!==0||d||n!==0||i;return i=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,u){const g=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,m=s.get(f);if(!i||g===null||g.length===0||r&&!p)r?h(null):l();else{const x=r?0:n,M=x*4;let b=m.clippingState||null;c.value=b,b=h(g,d,M,u);for(let S=0;S!==M;++S)b[S]=t[S];m.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,u,g){const _=f!==null?f.length:0;let p=null;if(_!==0){if(p=c.value,g!==!0||p===null){const m=u+_*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,b=u;M!==_;++M,b+=4)a.copy(f[M]).applyMatrix4(x,o),a.normal.toArray(p,b),p[b+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}class Kl extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Mu(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Xi(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:In,blending:$s});r.uniforms.tEquirect.value=t;const a=new sn(i,r),o=t.minFilter;return t.minFilter===Ei&&(t.minFilter=Jt),new hl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}}const ef=256,Jg=3,Yg=20,Vu=256,Wu=16,Zg=3,$g=new J,Qg=new st;class vo{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new hl(1,10,null),this._boxMesh=new sn(new Xi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){const{size:a=256,position:o=$g}=r,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const f=c.autoClear,d=c.autoClearColor,u=c.autoClearDepth,g=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(Qg));const p=new hl(n,i,h);return p.position.copy(o),p.update(c,e),c.autoClear=f,c.autoClearColor=d,c.autoClearDepth=u,c.autoClearStencil=g,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ef,lu(e))}_fromTexture(e,t){e.mapping===sr||e.mapping===Xr?this._setSize(e.image.length===0?ef:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=tf(e,!1,!1),n=Math.log2(e)-Jg;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===sr||e.mapping===Xr?(this._cubemapMaterial===null&&(this._cubemapMaterial=sf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=nf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=eb(),this._integrationMaterial=tb());const t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Wu);for(let a=0;a<=n;a++){const o=vo.lodToRoughness(a,n);if(a>n-Zg)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const c=o>0?Math.log2(t)+.5*Math.log2(6/(Vu*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=nb());const n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}}function tf(s,e,t){return new Kl(s,{minFilter:Ei,generateMipmaps:e,type:ei,colorSpace:Fn,depthBuffer:t})}function ua(s,e,t){return new Nn({name:s,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:t,side:In,blending:$s,depthTest:!1,depthWrite:!1})}function eb(){return ua("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vu}u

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
	`)}function tb(){return ua("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wu}},`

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
	`)}function nb(){return ua("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Yg}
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
	`)}function nf(){return ua("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sf(){return ua("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ib(s){let e=new WeakMap,t=new WeakMap,n=null;function i(d,u=!1){return d==null?null:u?a(d):r(d)}function r(d){if(d&&d.isTexture){const u=d.mapping;if(u===Po||u===Co)if(e.has(d)){const g=e.get(d).texture;return o(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const _=new Kl(g.height);return _.fromEquirectangularTexture(s,d),e.set(d,_),d.addEventListener("dispose",l),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const u=d.mapping,g=u===Po||u===Co,_=u===sr||u===Xr;if(g||_){let p=t.get(d);const m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new vo(s)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{const x=d.image;return g&&x&&x.height>0||_&&x&&c(x)?(n===null&&(n=new vo(s)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,u){return u===Po?d.mapping=sr:u===Co&&(d.mapping=Xr),d}function c(d){let u=0;const g=6;for(let _=0;_<g;_++)d[_]!==void 0&&u++;return u===g}function l(d){const u=d.target;u.removeEventListener("dispose",l);const g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function h(d){const u=d.target;u.removeEventListener("dispose",h);const g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function sb(s){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Qs("WebGLRenderer: "+n+" extension not supported."),i}}}function rb(s,e,t,n){const i={},r=new WeakMap,a=new FinalizationRegistry(g=>delete i[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(const p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete i[g.id],a.unregister(g);const _=r.get(g);_&&(e.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,_){return i[_.id]!==void 0||(_.addEventListener("dispose",o),i[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(g){const _=g.attributes;for(const p in _)e.update(_[p],s.ARRAY_BUFFER)}function f(g){const _=g.index,p=g.attributes.position;let m=0;if(p===void 0)return;const x=_!==null?_.array.length:p.array.length/3-1,M=p.count>=65535?mu:pu,b=new M(Math.ceil(x/3)*6,1),S=b.array;if(_!==null){const v=_.array;m=_.version;for(let y=0,R=0;y<x;y+=3){const E=v[y+0],T=v[y+1],L=v[y+2];S[R++]=E,S[R++]=T,S[R++]=T,S[R++]=L,S[R++]=L,S[R++]=E}}else{m=p.version;for(let v=0,y=0;v<x;v+=3){const R=v+0,E=v+1,T=v+2;S[y++]=R,S[y++]=E,S[y++]=E,S[y++]=T,S[y++]=T,S[y++]=R}}b.version=m;const w=r.get(g);w&&e.remove(w),r.set(g,b)}function d(g){const _=r.get(g);if(_){const p=g.index;p!==null&&_.version<p.version&&f(g)}else f(g);return r.get(g)}function u(){for(const g in i){const _=i[g].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:d,dispose:u}}function ab(s,e,t){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*a),t.update(d,n,1)}function l(f,d,u){u!==0&&(s.drawElementsInstanced(n,d,r,f*a,u),t.update(d,n,u))}function h(f,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,u);let _=0;for(let p=0;p<u;p++)_+=d[p];t.update(_,n,1)}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function ob(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:rt("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function cb(s,e,t){const n=new WeakMap,i=new Pt;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==f){let R=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();const u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let M=0;u===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let b=o.attributes.position.count*M,S=1;b>e.maxTextureSize&&(S=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const w=new Float32Array(b*S*4*f),v=new hu(w,b,S,f);v.type=Zn,v.needsUpdate=!0;const y=M*4;for(let E=0;E<f;E++){const T=p[E],L=m[E],H=x[E],D=b*S*4*E;for(let j=0;j<T.count;j++){const I=j*y;u===!0&&(i.fromBufferAttribute(T,j),w[D+I+0]=i.x,w[D+I+1]=i.y,w[D+I+2]=i.z,w[D+I+3]=0),g===!0&&(i.fromBufferAttribute(L,j),w[D+I+4]=i.x,w[D+I+5]=i.y,w[D+I+6]=i.z,w[D+I+7]=0),_===!0&&(i.fromBufferAttribute(H,j),w[D+I+8]=i.x,w[D+I+9]=i.y,w[D+I+10]=i.z,w[D+I+11]=H.itemSize===4?i.w:1)}}d={count:f,texture:v,size:new Pe(b,S)},n.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let u=0;for(let _=0;_<l.length;_++)u+=l[_];const g=o.morphTargetsRelative?1:1-u;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function lb(s,e,t,n,i){let r=new WeakMap;function a(l){const h=i.render.frame,f=l.geometry,d=e.get(l,f);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){const u=l.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function o(){r=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const hb={[Hf]:"LINEAR_TONE_MAPPING",[Vf]:"REINHARD_TONE_MAPPING",[Wf]:"CINEON_TONE_MAPPING",[qf]:"ACES_FILMIC_TONE_MAPPING",[jf]:"AGX_TONE_MAPPING",[Kf]:"NEUTRAL_TONE_MAPPING",[Xf]:"CUSTOM_TONE_MAPPING"};function fb(s,e,t,n,i,r){const a=new Pn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const h=new Ut;h.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new mt([0,2,0,0,2,0],2));const f=new P0({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new sn(h,f),u=new ra(-1,1,1,-1,0,1);let g=null,_=null,p=!1,m,x=null,M=[],b=!1;this.setSize=function(S,w){a.setSize(S,w),o!==null&&o.setSize(S,w),c!==null&&c.setSize(S,w);for(let v=0;v<M.length;v++){const y=M[v];y.setSize&&y.setSize(S,w)}},this.setEffects=function(S){M=S,b=M.length>0&&M[0].isRenderPass===!0;const w=a.width,v=a.height;M.length>0&&o===null&&(o=new Pn(w,v,{type:ei,depthBuffer:!1,stencilBuffer:!1}),c=new Pn(w,v,{type:ei,depthBuffer:!1,stencilBuffer:!1}));const y=i===!0&&M.some(R=>R.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&l===null&&(l=new Wi(w,v),r===!0&&(l.format=os,l.type=rr)),a.dispose(),a.depthTexture=y?l:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let R=0;R<M.length;R++){const E=M[R];E.setSize&&E.setSize(w,v),y&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(l)}},this.begin=function(S,w){if(p||S.toneMapping===Hi&&M.length===0)return!1;if(x=w,w!==null){const v=w.width,y=w.height;(a.width!==v||a.height!==y)&&this.setSize(v,y)}return b===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=Hi,!0},this.hasRenderPass=function(){return b},this.end=function(S,w){S.toneMapping=m,p=!0;let v=a,y=o;for(let R=0;R<M.length;R++){const E=M[R];E.enabled!==!1&&(E.render(S,y,v,w),E.needsSwap!==!1&&(v=y,y=y===o?c:o))}if(g!==S.outputColorSpace||_!==S.toneMapping){g=S.outputColorSpace,_=S.toneMapping,f.defines={},gt.getTransfer(g)===At&&(f.defines.SRGB_TRANSFER="");const R=hb[_];R&&(f.defines[R]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=v.texture,S.setRenderTarget(x),S.render(d,u),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}const qu=new tn,Xu=new Wi(1,1),ju=new yu(1),Ku=new hu,Ju=new fu,Yu=new Mu,rf=[],af=[],of=new Float32Array(16),cf=new Float32Array(9),lf=new Float32Array(4);function pr(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=rf[i];if(r===void 0&&(r=new Float32Array(i),rf[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function rn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function an(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function To(s,e){let t=af[e];t===void 0&&(t=new Int32Array(e),af[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function ub(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function db(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;s.uniform2fv(this.addr,e),an(t,e)}}function pb(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;s.uniform3fv(this.addr,e),an(t,e)}}function mb(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;s.uniform4fv(this.addr,e),an(t,e)}}function gb(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(rn(t,n))return;lf.set(n),s.uniformMatrix2fv(this.addr,!1,lf),an(t,n)}}function bb(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(rn(t,n))return;cf.set(n),s.uniformMatrix3fv(this.addr,!1,cf),an(t,n)}}function xb(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(rn(t,n))return;of.set(n),s.uniformMatrix4fv(this.addr,!1,of),an(t,n)}}function vb(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function _b(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;s.uniform2iv(this.addr,e),an(t,e)}}function Mb(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;s.uniform3iv(this.addr,e),an(t,e)}}function yb(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;s.uniform4iv(this.addr,e),an(t,e)}}function Sb(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function wb(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;s.uniform2uiv(this.addr,e),an(t,e)}}function Eb(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;s.uniform3uiv(this.addr,e),an(t,e)}}function Tb(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;s.uniform4uiv(this.addr,e),an(t,e)}}function Ao(s){return s.version===0&&(s.compareFunction=au,s.needsUpdate=!0),s}function Ab(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Ao(Xu):r=qu,t.setTexture2D(e||r,i)}function Rb(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Ju,i)}function Pb(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Ao(ju):r=Yu,t.setTextureCube(e||r,i)}function Cb(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Ku,i)}function Lb(s){switch(s){case 5126:return ub;case 35664:return db;case 35665:return pb;case 35666:return mb;case 35674:return gb;case 35675:return bb;case 35676:return xb;case 5124:case 35670:return vb;case 35667:case 35671:return _b;case 35668:case 35672:return Mb;case 35669:case 35673:return yb;case 5125:return Sb;case 36294:return wb;case 36295:return Eb;case 36296:return Tb;case 35678:case 36198:case 36298:case 36306:case 35682:return Ab;case 35679:case 36299:case 36307:return Rb;case 35680:case 36300:case 36308:case 36293:return Pb;case 36289:case 36303:case 36311:case 36292:return Cb}}function Db(s,e){s.uniform1fv(this.addr,e)}function Nb(s,e){const t=pr(e,this.size,2);s.uniform2fv(this.addr,t)}function Ib(s,e){const t=pr(e,this.size,3);s.uniform3fv(this.addr,t)}function Fb(s,e){const t=pr(e,this.size,4);s.uniform4fv(this.addr,t)}function Ub(s,e){const t=pr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function kb(s,e){const t=pr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Ob(s,e){const t=pr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function zb(s,e){s.uniform1iv(this.addr,e)}function Bb(s,e){s.uniform2iv(this.addr,e)}function Gb(s,e){s.uniform3iv(this.addr,e)}function Hb(s,e){s.uniform4iv(this.addr,e)}function Vb(s,e){s.uniform1uiv(this.addr,e)}function Wb(s,e){s.uniform2uiv(this.addr,e)}function qb(s,e){s.uniform3uiv(this.addr,e)}function Xb(s,e){s.uniform4uiv(this.addr,e)}function jb(s,e,t){const n=this.cache,i=e.length,r=To(t,i);rn(n,r)||(s.uniform1iv(this.addr,r),an(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Ao(Xu):a=qu;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function Kb(s,e,t){const n=this.cache,i=e.length,r=To(t,i);rn(n,r)||(s.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Ju,r[a])}function Jb(s,e,t){const n=this.cache,i=e.length,r=To(t,i);rn(n,r)||(s.uniform1iv(this.addr,r),an(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Ao(ju):a=Yu;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function Yb(s,e,t){const n=this.cache,i=e.length,r=To(t,i);rn(n,r)||(s.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Ku,r[a])}function Zb(s){switch(s){case 5126:return Db;case 35664:return Nb;case 35665:return Ib;case 35666:return Fb;case 35674:return Ub;case 35675:return kb;case 35676:return Ob;case 5124:case 35670:return zb;case 35667:case 35671:return Bb;case 35668:case 35672:return Gb;case 35669:case 35673:return Hb;case 5125:return Vb;case 36294:return Wb;case 36295:return qb;case 36296:return Xb;case 35678:case 36198:case 36298:case 36306:case 35682:return jb;case 35679:case 36299:case 36307:return Kb;case 35680:case 36300:case 36308:case 36293:return Jb;case 36289:case 36303:case 36311:case 36292:return Yb}}class $b{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Lb(t.type)}}class Qb{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zb(t.type)}}class e2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(e,t[o.id],n)}}}const oc=/(\w+)(\])?(\[|\.)?/g;function hf(s,e){s.seq.push(e),s.map[e.id]=e}function t2(s,e,t){const n=s.name,i=n.length;for(oc.lastIndex=0;;){const r=oc.exec(n),a=oc.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){hf(t,l===void 0?new $b(o,s,e):new Qb(o,s,e));break}else{let f=t.map[o];f===void 0&&(f=new e2(o),hf(t,f)),t=f}}}class eo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);t2(o,c,this)}const i=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function ff(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const n2=37297;let i2=0;function s2(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const uf=new ct;function r2(s){gt._getMatrix(uf,gt.workingColorSpace,s);const e=`mat3( ${uf.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(s)){case lo:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function df(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+s2(s.getShaderSource(e),o)}else return r}function a2(s,e){const t=r2(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const o2={[Hf]:"Linear",[Vf]:"Reinhard",[Wf]:"Cineon",[qf]:"ACESFilmic",[jf]:"AgX",[Kf]:"Neutral",[Xf]:"Custom"};function c2(s,e){const t=o2[e];return t===void 0?($e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Va=new J;function l2(){gt.getLuminanceCoefficients(Va);const s=Va.x.toFixed(4),e=Va.y.toFixed(4),t=Va.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ir).join(`
`)}function f2(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function u2(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Ir(s){return s!==""}function pf(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function mf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const d2=/^[ \t]*#include +<([\w\d./]+)>/gm;function fl(s){return s.replace(d2,p2)}function p2(s,e){const t=ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return fl(t)}const m2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gf(s){return s.replace(m2,g2)}function g2(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function bf(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}const b2={[Ur]:"SHADOWMAP_TYPE_PCF",[Cr]:"SHADOWMAP_TYPE_VSM"};function x2(s){return b2[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const v2={[Xr]:"ENVMAP_MODE_REFRACTION"};function _2(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":v2[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const M2={[Gf]:"ENVMAP_BLENDING_MULTIPLY",[Gd]:"ENVMAP_BLENDING_MIX",[Hd]:"ENVMAP_BLENDING_ADD"};function y2(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":M2[s.combine]||"ENVMAP_BLENDING_NONE"}function S2(s,e,t,n){const i=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=x2(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=_2(t),f=y2(t),d=h2(t),u=f2(r),g=i.createProgram();let _,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Ir).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Ir).join(`
`),p.length>0&&(p+=`
`)):(_=[bf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ir).join(`
`),p=[bf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hi?"#define TONE_MAPPING":"",t.toneMapping!==Hi?ut.tonemapping_pars_fragment:"",t.toneMapping!==Hi?c2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,a2("linearToOutputTexel",t.outputColorSpace),l2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ir).join(`
`)),a=fl(a),a=pf(a,t),a=mf(a,t),o=fl(o),o=pf(o,t),o=mf(o,t),a=gf(a),o=gf(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=m+_+a,M=m+p+o,b=ff(i,i.VERTEX_SHADER,x),S=ff(i,i.FRAGMENT_SHADER,M);i.attachShader(g,b),i.attachShader(g,S),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function w(E){if(s.debug.checkShaderErrors){const T=i.getProgramInfoLog(g)||"",L=i.getShaderInfoLog(b)||"",H=i.getShaderInfoLog(S)||"",D=T.trim(),j=L.trim(),I=H.trim();let G=!0,O=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,b,S);else{const C=df(i,b,"vertex"),N=df(i,S,"fragment");rt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+D+`
`+C+`
`+N)}else D!==""?$e("WebGLProgram: Program Info Log:",D):(j===""||I==="")&&(O=!1);O&&(E.diagnostics={runnable:G,programLog:D,vertexShader:{log:j,prefix:_},fragmentShader:{log:I,prefix:p}})}i.deleteShader(b),i.deleteShader(S),v=new eo(i,g),y=u2(i,g)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(g,n2)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=i2++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=S,this}let w2=0;class E2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new T2(e),t.set(e,n)),n}}class T2{constructor(e){this.id=w2++,this.code=e,this.usedTimes=0}}function A2(s){return s===As||s===oo||s===co}function R2(s,e,t,n,i,r){const a=new uu,o=new E2,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return c.add(v),v===0?"uv":`uv${v}`}function g(v,y,R,E,T,L){const H=E.fog,D=T.geometry,j=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?E.environment:null,I=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,G=e.get(v.envMap||j,I),O=d[v.type];let C=n.precision;v.precision!==null&&(C=n.getMaxPrecision(v.precision),C!==v.precision&&$e("WebGLProgram.getParameters:",v.precision,"not supported, using",C,"instead."));const N=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,z=N!==void 0?N.length:0;let W=0;D.morphAttributes.position!==void 0&&(W=1),D.morphAttributes.normal!==void 0&&(W=2),D.morphAttributes.color!==void 0&&(W=3);let ee,K,$,k;if(O){const ke=Mi[O];ee=ke.vertexShader,K=ke.fragmentShader}else{ee=v.vertexShader,K=v.fragmentShader;const ke=o.getVertexShaderStage(v),wt=o.getFragmentShaderStage(v);o.update(v,ke,wt),$=ke.id,k=wt.id}const V=s.getRenderTarget(),q=s.state.buffers.depth.getReversed(),te=T.isInstancedMesh===!0,fe=T.isBatchedMesh===!0,se=!!v.map,xe=!!v.matcap,qe=!!G,oe=qe&&G.isPMREMTexture===!0,ve=!!v.aoMap,Me=!!v.lightMap,Fe=!!v.bumpMap&&v.wireframe===!1,Ae=!!v.normalMap,tt=!!v.displacementMap,B=!!v.emissiveMap,Q=!!v.metalnessMap,le=!!v.roughnessMap,re=v.anisotropy>0,U=v.clearcoat>0,Oe=v.diffuseRoughness>0,Ce=v.dispersion>0,Ze=v.retroreflectivity>0,be=v.iridescence>0,at=v.sheen>0,De=v.transmission>0,Ve=re&&!!v.anisotropyMap,F=U&&!!v.clearcoatMap,A=U&&!!v.clearcoatNormalMap,ne=U&&!!v.clearcoatRoughnessMap,_e=Oe&&!!v.diffuseRoughnessMap,pe=be&&!!v.iridescenceMap,we=be&&!!v.iridescenceThicknessMap,Le=at&&!!v.sheenColorMap,ue=at&&!!v.sheenRoughnessMap,me=!!v.specularMap,Se=!!v.specularColorMap,X=!!v.specularIntensityMap,ge=De&&!!v.transmissionMap,he=De&&!!v.thicknessMap,Re=!!v.gradientMap,Ee=!!v.alphaMap,Te=v.alphaTest>0,Je=!!v.alphaHash,ht=!!v.extensions;let ye=Hi;v.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(ye=s.toneMapping);const Qe=oe?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,lt={shaderID:O,shaderType:v.type,shaderName:v.name,vertexShader:ee,fragmentShader:K,defines:v.defines,customVertexShaderID:$,customFragmentShaderID:k,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:C,batching:fe,batchingColor:fe&&T._colorsTexture!==null,instancing:te,instancingColor:te&&T.instanceColor!==null,instancingMorph:te&&T.morphTexture!==null,outputColorSpace:V===null?s.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:se,matcap:xe,envMap:qe,envMapMode:qe&&G.mapping,envMapPMREM:oe,envMapMaxLod:oe?Qe.length-1:null,envMapSize:oe?Qe[0].width:null,aoMap:ve,lightMap:Me,bumpMap:Fe,normalMap:Ae,displacementMap:tt,emissiveMap:B,normalMapObjectSpace:Ae&&v.normalMapType===jd,normalMapTangentSpace:Ae&&v.normalMapType===sl,packedNormalMap:Ae&&v.normalMapType===sl&&A2(v.normalMap.format),metalnessMap:Q,roughnessMap:le,anisotropy:re,anisotropyMap:Ve,clearcoat:U,clearcoatMap:F,clearcoatNormalMap:A,clearcoatRoughnessMap:ne,diffuseRoughness:Oe,diffuseRoughnessMap:_e,dispersion:Ce,retroreflection:Ze,iridescence:be,iridescenceMap:pe,iridescenceThicknessMap:we,sheen:at,sheenColorMap:Le,sheenRoughnessMap:ue,specularMap:me,specularColorMap:Se,specularIntensityMap:X,transmission:De,transmissionMap:ge,thicknessMap:he,gradientMap:Re,opaque:v.transparent===!1&&v.blending===kr&&v.alphaToCoverage===!1,alphaMap:Ee,alphaTest:Te,alphaHash:Je,combine:v.combine,mapUv:se&&u(v.map.channel),aoMapUv:ve&&u(v.aoMap.channel),lightMapUv:Me&&u(v.lightMap.channel),bumpMapUv:Fe&&u(v.bumpMap.channel),normalMapUv:Ae&&u(v.normalMap.channel),displacementMapUv:tt&&u(v.displacementMap.channel),emissiveMapUv:B&&u(v.emissiveMap.channel),metalnessMapUv:Q&&u(v.metalnessMap.channel),roughnessMapUv:le&&u(v.roughnessMap.channel),anisotropyMapUv:Ve&&u(v.anisotropyMap.channel),clearcoatMapUv:F&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:A&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&u(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&u(v.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:we&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:ue&&u(v.sheenRoughnessMap.channel),specularMapUv:me&&u(v.specularMap.channel),specularColorMapUv:Se&&u(v.specularColorMap.channel),specularIntensityMapUv:X&&u(v.specularIntensityMap.channel),transmissionMapUv:ge&&u(v.transmissionMap.channel),thicknessMapUv:he&&u(v.thicknessMap.channel),alphaMapUv:Ee&&u(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Ae||re),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!D.attributes.uv&&(se||Ee),fog:!!H,useFog:v.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&Ae===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:q,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:W,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:L.filter(ke=>ke.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:ye,decodeVideoTexture:se&&v.map.isVideoTexture===!0&&gt.getTransfer(v.map.colorSpace)===At,decodeVideoTextureEmissive:B&&v.emissiveMap.isVideoTexture===!0&&gt.getTransfer(v.emissiveMap.colorSpace)===At,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===mn,flipSided:v.side===In,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ht&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&v.extensions.multiDraw===!0||fe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt}function _(v){const y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(const R in v.defines)y.push(R),y.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(p(y,v),m(y,v),y.push(s.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function p(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapPMREM),v.push(y.envMapMaxLod),v.push(y.envMapSize),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.diffuseRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.numSunLights),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numSunLightShadows),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.numLightProbeGrids),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function m(v,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function x(v){const y=d[v.type];let R;if(y){const E=Mi[y];R=T0.clone(E.uniforms)}else R=v.uniforms;return R}function M(v,y){let R=h.get(y);return R!==void 0?++R.usedTimes:(R=new S2(s,y,v,i),l.push(R),h.set(y,R)),R}function b(v){if(--v.usedTimes===0){const y=l.indexOf(v);l[y]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function S(v){o.remove(v)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:x,acquireProgram:M,releaseProgram:b,releaseShaderCache:S,programs:l,dispose:w}}function P2(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function C2(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function xf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function vf(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function o(d,u,g,_,p,m){let x=s[e];return x===void 0?(x={id:d.id,object:d,geometry:u,material:g,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:m},s[e]=x):(x.id=d.id,x.object=d,x.geometry=u,x.material=g,x.materialVariant=a(d),x.groupOrder=_,x.renderOrder=d.renderOrder,x.z=p,x.group=m),e++,x}function c(d,u,g,_,p,m,x){x.reversedDepth===!0&&(p=-p);const M=o(d,u,g,_,p,m);g.transmission>0?n.push(M):g.transparent===!0?i.push(M):t.push(M)}function l(d,u,g,_,p,m){const x=o(d,u,g,_,p,m);g.transmission>0?n.unshift(x):g.transparent===!0?i.unshift(x):t.unshift(x)}function h(d,u){t.length>1&&t.sort(d||C2),n.length>1&&n.sort(u||xf),i.length>1&&i.sort(u||xf)}function f(){for(let d=e,u=s.length;d<u;d++){const g=s[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:c,unshift:l,finish:f,sort:h}}function L2(){let s=new WeakMap;function e(n,i){const r=s.get(n);let a;return r===void 0?(a=new vf,s.set(n,[a])):i>=r.length?(a=new vf,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function D2(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new J,color:new st};break;case"SpotLight":t={position:new J,direction:new J,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new J,halfWidth:new J,halfHeight:new J};break}return s[e.id]=t,t}}}function N2(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let I2=0;function F2(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function U2(s){const e=new D2,t=N2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new J);const i=new J,r=new et,a=new et;function o(l){let h=0,f=0,d=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let u=0,g=0,_=0,p=0,m=0,x=0,M=0,b=0,S=0,w=0,v=0,y=0,R=0,E=0;l.sort(F2);for(let L=0,H=l.length;L<H;L++){const D=l[L],j=D.color,I=D.intensity,G=D.distance;let O=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===As?O=D.shadow.map.texture:O=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=j.r*I,f+=j.g*I,d+=j.b*I;else if(D.isLightProbe){for(let C=0;C<9;C++)n.probe[C].addScaledVector(D.sh.coefficients[C],I);E++}else if(D.isSunLight){const C=e.get(D);if(C.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const N=D.shadow,z=t.get(D);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize.copy(N.mapSize).multiply(N.getFrameExtents()),n.sunShadow[g]=z,n.sunShadowMap[g]=O;const W=N.getViewportCount();for(let ee=0;ee<W;ee++)n.sunShadowMatrix[_+ee]=N.getMatrix(ee),n.sunShadowCascade[_+ee]=N._cascadeData[ee];_+=W,g++}n.sun[u]=C,u++}else if(D.isDirectionalLight){const C=e.get(D);if(C.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const N=D.shadow,z=t.get(D);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,n.directionalShadow[p]=z,n.directionalShadowMap[p]=O,n.directionalShadowMatrix[p]=D.shadow.matrix,S++}n.directional[p]=C,p++}else if(D.isSpotLight){const C=e.get(D);C.position.setFromMatrixPosition(D.matrixWorld),C.color.copy(j).multiplyScalar(I),C.distance=G,C.coneCos=Math.cos(D.angle),C.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),C.decay=D.decay,n.spot[x]=C;const N=D.shadow;if(D.map&&(n.spotLightMap[y]=D.map,y++,N.updateMatrices(D),D.castShadow&&R++),n.spotLightMatrix[x]=N.matrix,D.castShadow){const z=t.get(D);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=O,v++}x++}else if(D.isRectAreaLight){const C=e.get(D);C.color.copy(j).multiplyScalar(I),C.halfWidth.set(D.width*.5,0,0),C.halfHeight.set(0,D.height*.5,0),n.rectArea[M]=C,M++}else if(D.isPointLight){const C=e.get(D);if(C.color.copy(D.color).multiplyScalar(D.intensity),C.distance=D.distance,C.decay=D.decay,D.castShadow){const N=D.shadow,z=t.get(D);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,z.shadowCameraNear=N.camera.near,z.shadowCameraFar=N.camera.far,n.pointShadow[m]=z,n.pointShadowMap[m]=O,n.pointShadowMatrix[m]=D.shadow.matrix,w++}n.point[m]=C,m++}else if(D.isHemisphereLight){const C=e.get(D);C.skyColor.copy(D.color).multiplyScalar(I),C.groundColor.copy(D.groundColor).multiplyScalar(I),n.hemi[b]=C,b++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;const T=n.hash;(T.sunLength!==u||T.directionalLength!==p||T.pointLength!==m||T.spotLength!==x||T.rectAreaLength!==M||T.hemiLength!==b||T.numSunShadows!==g||T.numDirectionalShadows!==S||T.numPointShadows!==w||T.numSpotShadows!==v||T.numSpotMaps!==y||T.numLightProbes!==E)&&(n.sun.length=u,n.directional.length=p,n.spot.length=x,n.rectArea.length=M,n.point.length=m,n.hemi.length=b,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+y-R,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=E,T.sunLength=u,T.directionalLength=p,T.pointLength=m,T.spotLength=x,T.rectAreaLength=M,T.hemiLength=b,T.numSunShadows=g,T.numDirectionalShadows=S,T.numPointShadows=w,T.numSpotShadows=v,T.numSpotMaps=y,T.numLightProbes=E,n.version=I2++)}function c(l,h){let f=0,d=0,u=0,g=0,_=0,p=0;const m=h.matrixWorldInverse;for(let x=0,M=l.length;x<M;x++){const b=l[x];if(b.isSunLight){const S=n.sun[f];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),f++}else if(b.isDirectionalLight){const S=n.directional[d];S.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(m),d++}else if(b.isSpotLight){const S=n.spot[g];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(m),g++}else if(b.isRectAreaLight){const S=n.rectArea[_];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),_++}else if(b.isPointLight){const S=n.point[u];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),u++}else if(b.isHemisphereLight){const S=n.hemi[p];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),p++}}}return{setup:o,setupView:c,state:n}}function _f(s){const e=new U2(s),t=[],n=[],i=[];function r(f){h.camera=f,t.length=0,n.length=0,i.length=0}function a(f){f.isLightProbeGrid?i.push(f):t.push(f)}function o(f){n.push(f)}function c(){e.setup(t),i.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function l(f){e.setupView(t,f)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function k2(s){let e=new WeakMap;function t(i,r=0){const a=e.get(i);let o;return a===void 0?(o=new _f(s),e.set(i,[o])):r>=a.length?(o=new _f(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const O2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z2=`uniform sampler2D shadow_pass;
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
}`,B2=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],G2=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],Mf=new et,wr=new J,cc=new J;function H2(s,e,t){let n=new $r;const i=new Pe,r=new Pe,a=new Pt,o=new C0,c=new L0,l={},h=t.maxTextureSize,f={[hs]:In,[In]:hs,[mn]:mn},d=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:O2,fragmentShader:z2}),u=d.clone();u.defines.HORIZONTAL_PASS=1;const g=new Ut;g.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new sn(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ur;let m=this.type;this.render=function(w,v,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===yd&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ur);const R=s.getRenderTarget(),E=s.getActiveCubeFace(),T=s.getActiveMipmapLevel(),L=s.state;L.setBlending($s),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const H=m!==this.type;H&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(j=>j.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,j=w.length;D<j;D++){const I=w[D],G=I.shadow;if(G===void 0){$e("WebGLShadowMap:",I,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const O=G.getFrameExtents();i.multiply(O),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/O.x),i.x=r.x*O.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/O.y),i.y=r.y*O.y,G.mapSize.y=r.y));const C=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=C,G.map===null||H===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Cr){if(I.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Pn(i.x,i.y,{format:As,type:ei,minFilter:Jt,magFilter:Jt,generateMipmaps:!1}),G.map.texture.name=I.name+".shadowMap",G.map.depthTexture=new Wi(i.x,i.y,Zn),G.map.depthTexture.name=I.name+".shadowMapDepth",G.map.depthTexture.format=fs,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Qt,G.map.depthTexture.magFilter=Qt}else I.isPointLight?(G.map=new Kl(i.x),G.map.depthTexture=new yu(i.x,fi)):(G.map=new Pn(i.x,i.y),G.map.depthTexture=new Wi(i.x,i.y,fi)),G.map.depthTexture.name=I.name+".shadowMap",G.map.depthTexture.format=fs,this.type===Ur?(G.map.depthTexture.compareFunction=C?ru:su,G.map.depthTexture.minFilter=Jt,G.map.depthTexture.magFilter=Jt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Qt,G.map.depthTexture.magFilter=Qt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==i.x||G.map.height!==i.y)&&G.map.setSize(i.x,i.y);const N=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();I.isPointLight!==!0&&G.updateMatrices(I,y);const z=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:y.layers;for(let W=0;W<N;W++){const ee=G.getCamera(W);if(I.isPointLight){const K=G.camera,$=G.matrix,k=I.distance||K.far;k!==K.far&&(K.far=k,K.updateProjectionMatrix()),wr.setFromMatrixPosition(I.matrixWorld),K.position.copy(wr),cc.copy(K.position),cc.add(B2[W]),K.up.copy(G2[W]),K.lookAt(cc),K.updateMatrixWorld(),$.makeTranslation(-wr.x,-wr.y,-wr.z),Mf.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Mf,K.coordinateSystem,K.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,W),s.clear();else{W===0&&(s.setRenderTarget(G.map),s.clear());const K=G.getViewport(W);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),L.viewport(a)}n=G.getFrustum(W),b(v,y,ee,I,z,this.type)}G.isPointLightShadow!==!0&&this.type===Cr&&x(G,y),G.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(R,E,T)};function x(w,v){const y=e.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null?w.mapPass=new Pn(i.x,i.y,{format:As,type:ei}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(v,null,y,d,_,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(v,null,y,u,_,null)}function M(w,v,y,R){let E=null;const T=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)E=T;else if(E=y.isPointLight===!0?c:o,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const L=E.uuid,H=v.uuid;let D=l[L];D===void 0&&(D={},l[L]=D);let j=D[H];j===void 0&&(j=E.clone(),D[H]=j,v.addEventListener("dispose",S)),E=j}if(E.visible=v.visible,E.wireframe=v.wireframe,R===Cr?E.side=v.shadowSide!==null?v.shadowSide:v.side:E.side=v.shadowSide!==null?v.shadowSide:f[v.side],E.alphaMap=v.alphaMap,E.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,E.map=v.map,E.clipShadows=v.clipShadows,E.clippingPlanes=v.clippingPlanes,E.clipIntersection=v.clipIntersection,E.displacementMap=v.displacementMap,E.displacementScale=v.displacementScale,E.displacementBias=v.displacementBias,E.wireframeLinewidth=v.wireframeLinewidth,E.linewidth=v.linewidth,y.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const L=s.properties.get(E);L.light=y}return E}function b(w,v,y,R,E,T){if(w.visible===!1)return;if(w.layers.test(E)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&T===Cr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);const D=e.update(w),j=w.material;if(Array.isArray(j)){const I=D.groups;for(let G=0,O=I.length;G<O;G++){const C=I[G],N=j[C.materialIndex];if(N&&N.visible){const z=M(w,N,R,T);w.onBeforeShadow(s,w,v,y,D,z,C),s.renderBufferDirect(y,null,D,z,w,C),w.onAfterShadow(s,w,v,y,D,z,C)}}}else if(j.visible){const I=M(w,j,R,T);w.onBeforeShadow(s,w,v,y,D,I,null),s.renderBufferDirect(y,null,D,I,w,null),w.onAfterShadow(s,w,v,y,D,I,null)}}const H=w.children;for(let D=0,j=H.length;D<j;D++)b(H[D],v,y,R,E,T)}function S(w){w.target.removeEventListener("dispose",S);for(const y in l){const R=l[y],E=w.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function V2(s,e){function t(){let X=!1;const ge=new Pt;let he=null;const Re=new Pt(0,0,0,0);return{setMask:function(Ee){he!==Ee&&!X&&(s.colorMask(Ee,Ee,Ee,Ee),he=Ee)},setLocked:function(Ee){X=Ee},setClear:function(Ee,Te,Je,ht,ye){ye===!0&&(Ee*=ht,Te*=ht,Je*=ht),ge.set(Ee,Te,Je,ht),Re.equals(ge)===!1&&(s.clearColor(Ee,Te,Je,ht),Re.copy(ge))},reset:function(){X=!1,he=null,Re.set(-1,0,0,0)}}}function n(){let X=!1,ge=!1,he=null,Re=null,Ee=null;return{setReversed:function(Te){if(ge!==Te){const Je=e.get("EXT_clip_control");Te?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),ge=Te;const ht=Ee;Ee=null,this.setClear(ht)}},getReversed:function(){return ge},setTest:function(Te){Te?q(s.DEPTH_TEST):te(s.DEPTH_TEST)},setMask:function(Te){he!==Te&&!X&&(s.depthMask(Te),he=Te)},setFunc:function(Te){if(ge&&(Te=rp[Te]),Re!==Te){switch(Te){case _c:s.depthFunc(s.NEVER);break;case Mc:s.depthFunc(s.ALWAYS);break;case yc:s.depthFunc(s.LESS);break;case qr:s.depthFunc(s.LEQUAL);break;case Sc:s.depthFunc(s.EQUAL);break;case wc:s.depthFunc(s.GEQUAL);break;case Ec:s.depthFunc(s.GREATER);break;case Tc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Re=Te}},setLocked:function(Te){X=Te},setClear:function(Te){Ee!==Te&&(Ee=Te,ge&&(Te=1-Te),s.clearDepth(Te))},reset:function(){X=!1,he=null,Re=null,Ee=null,ge=!1}}}function i(){let X=!1,ge=null,he=null,Re=null,Ee=null,Te=null,Je=null,ht=null,ye=null;return{setTest:function(Qe){X||(Qe?q(s.STENCIL_TEST):te(s.STENCIL_TEST))},setMask:function(Qe){ge!==Qe&&!X&&(s.stencilMask(Qe),ge=Qe)},setFunc:function(Qe,lt,ke){(he!==Qe||Re!==lt||Ee!==ke)&&(s.stencilFunc(Qe,lt,ke),he=Qe,Re=lt,Ee=ke)},setOp:function(Qe,lt,ke){(Te!==Qe||Je!==lt||ht!==ke)&&(s.stencilOp(Qe,lt,ke),Te=Qe,Je=lt,ht=ke)},setLocked:function(Qe){X=Qe},setClear:function(Qe){ye!==Qe&&(s.clearStencil(Qe),ye=Qe)},reset:function(){X=!1,ge=null,he=null,Re=null,Ee=null,Te=null,Je=null,ht=null,ye=null}}}const r=new t,a=new n,o=new i;let c={};const l=new WeakMap;let h={},f={},d={},u=new WeakMap,g=[],_=null,p=!1,m=null,x=null,M=null,b=null,S=null,w=null,v=null,y=new st(0,0,0),R=0,E=!1,T=null,L=null,H=null,D=null,j=null;const I=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,O=0;const C=s.getParameter(s.VERSION);C.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(C)[1]),G=O>=1):C.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(C)[1]),G=O>=2);let N=null,z={};const W=s.getParameter(s.SCISSOR_BOX),ee=s.getParameter(s.VIEWPORT),K=new Pt().fromArray(W),$=new Pt().fromArray(ee);function k(X,ge,he,Re){const Ee=new Uint8Array(4),Te=s.createTexture();s.bindTexture(X,Te),s.texParameteri(X,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(X,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Je=0;Je<he;Je++)X===s.TEXTURE_3D||X===s.TEXTURE_2D_ARRAY?s.texImage3D(ge,0,s.RGBA,1,1,Re,0,s.RGBA,s.UNSIGNED_BYTE,Ee):s.texImage2D(ge+Je,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ee);return Te}const V={};V[s.TEXTURE_2D]=k(s.TEXTURE_2D,s.TEXTURE_2D,1),V[s.TEXTURE_CUBE_MAP]=k(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[s.TEXTURE_2D_ARRAY]=k(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),V[s.TEXTURE_3D]=k(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),q(s.DEPTH_TEST),a.setFunc(qr),Fe(!1),Ae($l),q(s.CULL_FACE),ve($s);function q(X){h[X]!==!0&&(s.enable(X),h[X]=!0)}function te(X){h[X]!==!1&&(s.disable(X),h[X]=!1)}function fe(X,ge){return d[X]!==ge?(s.bindFramebuffer(X,ge),d[X]=ge,X===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=ge),X===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=ge),!0):!1}function se(X,ge){let he=g,Re=!1;if(X){he=u.get(ge),he===void 0&&(he=[],u.set(ge,he));const Ee=X.textures;if(he.length!==Ee.length||he[0]!==s.COLOR_ATTACHMENT0){for(let Te=0,Je=Ee.length;Te<Je;Te++)he[Te]=s.COLOR_ATTACHMENT0+Te;he.length=Ee.length,Re=!0}}else he[0]!==s.BACK&&(he[0]=s.BACK,Re=!0);Re&&s.drawBuffers(he)}function xe(X){return _!==X?(s.useProgram(X),_=X,!0):!1}const qe={[js]:s.FUNC_ADD,[wd]:s.FUNC_SUBTRACT,[Ed]:s.FUNC_REVERSE_SUBTRACT};qe[Td]=s.MIN,qe[Ad]=s.MAX;const oe={[Rd]:s.ZERO,[Pd]:s.ONE,[Cd]:s.SRC_COLOR,[zf]:s.SRC_ALPHA,[Ud]:s.SRC_ALPHA_SATURATE,[Id]:s.DST_COLOR,[Dd]:s.DST_ALPHA,[Ld]:s.ONE_MINUS_SRC_COLOR,[Bf]:s.ONE_MINUS_SRC_ALPHA,[Fd]:s.ONE_MINUS_DST_COLOR,[Nd]:s.ONE_MINUS_DST_ALPHA,[kd]:s.CONSTANT_COLOR,[Od]:s.ONE_MINUS_CONSTANT_COLOR,[zd]:s.CONSTANT_ALPHA,[Bd]:s.ONE_MINUS_CONSTANT_ALPHA};function ve(X,ge,he,Re,Ee,Te,Je,ht,ye,Qe){if(X===$s){p===!0&&(te(s.BLEND),p=!1);return}if(p===!1&&(q(s.BLEND),p=!0),X!==Sd){if(X!==m||Qe!==E){if((x!==js||S!==js)&&(s.blendEquation(s.FUNC_ADD),x=js,S=js),Qe)switch(X){case kr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ro:s.blendFunc(s.ONE,s.ONE);break;case Ql:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case eh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:rt("WebGLState: Invalid blending: ",X);break}else switch(X){case kr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ro:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ql:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eh:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",X);break}M=null,b=null,w=null,v=null,y.set(0,0,0),R=0,m=X,E=Qe}return}Ee=Ee||ge,Te=Te||he,Je=Je||Re,(ge!==x||Ee!==S)&&(s.blendEquationSeparate(qe[ge],qe[Ee]),x=ge,S=Ee),(he!==M||Re!==b||Te!==w||Je!==v)&&(s.blendFuncSeparate(oe[he],oe[Re],oe[Te],oe[Je]),M=he,b=Re,w=Te,v=Je),(ht.equals(y)===!1||ye!==R)&&(s.blendColor(ht.r,ht.g,ht.b,ye),y.copy(ht),R=ye),m=X,E=!1}function Me(X,ge){X.side===mn?te(s.CULL_FACE):q(s.CULL_FACE);let he=X.side===In;ge&&(he=!he),Fe(he),X.blending===kr&&X.transparent===!1?ve($s):ve(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),a.setFunc(X.depthFunc),a.setTest(X.depthTest),a.setMask(X.depthWrite),r.setMask(X.colorWrite);const Re=X.stencilWrite;o.setTest(Re),Re&&(o.setMask(X.stencilWriteMask),o.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),o.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),B(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?q(s.SAMPLE_ALPHA_TO_COVERAGE):te(s.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(X){T!==X&&(X?s.frontFace(s.CW):s.frontFace(s.CCW),T=X)}function Ae(X){X!==_d?(q(s.CULL_FACE),X!==L&&(X===$l?s.cullFace(s.BACK):X===Md?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):te(s.CULL_FACE),L=X}function tt(X){X!==H&&(G&&s.lineWidth(X),H=X)}function B(X,ge,he){X?(q(s.POLYGON_OFFSET_FILL),(D!==ge||j!==he)&&(D=ge,j=he,a.getReversed()&&(ge=-ge,he=-he),s.polygonOffset(ge,he))):te(s.POLYGON_OFFSET_FILL)}function Q(X){X?q(s.SCISSOR_TEST):te(s.SCISSOR_TEST)}function le(X){X===void 0&&(X=s.TEXTURE0+I-1),N!==X&&(s.activeTexture(X),N=X)}function re(X,ge,he){he===void 0&&(N===null?he=s.TEXTURE0+I-1:he=N);let Re=z[he];Re===void 0&&(Re={type:void 0,texture:void 0},z[he]=Re),(Re.type!==X||Re.texture!==ge)&&(N!==he&&(s.activeTexture(he),N=he),s.bindTexture(X,ge||V[X]),Re.type=X,Re.texture=ge)}function U(){const X=z[N];X!==void 0&&X.type!==void 0&&(s.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function Oe(){try{s.compressedTexImage2D(...arguments)}catch(X){rt("WebGLState:",X)}}function Ce(){try{s.compressedTexImage3D(...arguments)}catch(X){rt("WebGLState:",X)}}function Ze(){try{s.texSubImage2D(...arguments)}catch(X){rt("WebGLState:",X)}}function be(){try{s.texSubImage3D(...arguments)}catch(X){rt("WebGLState:",X)}}function at(){try{s.compressedTexSubImage2D(...arguments)}catch(X){rt("WebGLState:",X)}}function De(){try{s.compressedTexSubImage3D(...arguments)}catch(X){rt("WebGLState:",X)}}function Ve(){try{s.texStorage2D(...arguments)}catch(X){rt("WebGLState:",X)}}function F(){try{s.texStorage3D(...arguments)}catch(X){rt("WebGLState:",X)}}function A(){try{s.texImage2D(...arguments)}catch(X){rt("WebGLState:",X)}}function ne(){try{s.texImage3D(...arguments)}catch(X){rt("WebGLState:",X)}}function _e(X){return f[X]!==void 0?f[X]:s.getParameter(X)}function pe(X,ge){f[X]!==ge&&(s.pixelStorei(X,ge),f[X]=ge)}function we(X){K.equals(X)===!1&&(s.scissor(X.x,X.y,X.z,X.w),K.copy(X))}function Le(X){$.equals(X)===!1&&(s.viewport(X.x,X.y,X.z,X.w),$.copy(X))}function ue(X,ge){let he=l.get(ge);he===void 0&&(he=new WeakMap,l.set(ge,he));let Re=he.get(X);Re===void 0&&(Re=s.getUniformBlockIndex(ge,X.name),s.uniformBlockBinding(ge,Re,Re),he.set(X,Re))}function me(X,ge,he){const Ee=l.get(ge).get(X);c[Ee]!==he&&(s.bindBufferBase(s.UNIFORM_BUFFER,Ee,he),c[Ee]=he)}function Se(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},N=null,z={},d={},c={},u=new WeakMap,g=[],_=null,p=!1,m=null,x=null,M=null,b=null,S=null,w=null,v=null,y=new st(0,0,0),R=0,E=!1,T=null,L=null,H=null,D=null,j=null,K.set(0,0,s.canvas.width,s.canvas.height),$.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:q,disable:te,bindFramebuffer:fe,drawBuffers:se,useProgram:xe,setBlending:ve,setMaterial:Me,setFlipSided:Fe,setCullFace:Ae,setLineWidth:tt,setPolygonOffset:B,setScissorTest:Q,activeTexture:le,bindTexture:re,unbindTexture:U,compressedTexImage2D:Oe,compressedTexImage3D:Ce,texImage2D:A,texImage3D:ne,pixelStorei:pe,getParameter:_e,updateUBOMapping:ue,uniformBlockBinding:me,texStorage2D:Ve,texStorage3D:F,texSubImage2D:Ze,texSubImage3D:be,compressedTexSubImage2D:at,compressedTexSubImage3D:De,scissor:we,viewport:Le,reset:Se}}function W2(s,e,t,n,i,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Pe,h=new WeakMap,f=new Set;let d;const u=new WeakMap,g=new Set,_=new FinalizationRegistry(F=>g.delete(F));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(F,A){return p?new OffscreenCanvas(F,A):Zr("canvas")}function x(F,A,ne){let _e=1;const pe=Ve(F);if((pe.width>ne||pe.height>ne)&&(_e=ne/Math.max(pe.width,pe.height)),_e<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const we=Math.floor(_e*pe.width),Le=Math.floor(_e*pe.height);d===void 0&&(d=m(we,Le));const ue=A?m(we,Le):d;return ue.width=we,ue.height=Le,ue.getContext("2d").drawImage(F,0,0,we,Le),$e("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+we+"x"+Le+")."),ue}else return"data"in F&&$e("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),F;return F}function M(F){return F.generateMipmaps}function b(F){s.generateMipmap(F)}function S(F){return F.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?s.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(F,A,ne,_e,pe,we=!1){if(F!==null){if(s[F]!==void 0)return s[F];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Le;_e&&(Le=e.get("EXT_texture_norm16"),Le||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ue=A;if(A===s.RED&&(ne===s.FLOAT&&(ue=s.R32F),ne===s.HALF_FLOAT&&(ue=s.R16F),ne===s.UNSIGNED_BYTE&&(ue=s.R8),ne===s.UNSIGNED_SHORT&&Le&&(ue=Le.R16_EXT),ne===s.SHORT&&Le&&(ue=Le.R16_SNORM_EXT)),A===s.RED_INTEGER&&(ne===s.UNSIGNED_BYTE&&(ue=s.R8UI),ne===s.UNSIGNED_SHORT&&(ue=s.R16UI),ne===s.UNSIGNED_INT&&(ue=s.R32UI),ne===s.BYTE&&(ue=s.R8I),ne===s.SHORT&&(ue=s.R16I),ne===s.INT&&(ue=s.R32I)),A===s.RG&&(ne===s.FLOAT&&(ue=s.RG32F),ne===s.HALF_FLOAT&&(ue=s.RG16F),ne===s.UNSIGNED_BYTE&&(ue=s.RG8),ne===s.UNSIGNED_SHORT&&Le&&(ue=Le.RG16_EXT),ne===s.SHORT&&Le&&(ue=Le.RG16_SNORM_EXT)),A===s.RG_INTEGER&&(ne===s.UNSIGNED_BYTE&&(ue=s.RG8UI),ne===s.UNSIGNED_SHORT&&(ue=s.RG16UI),ne===s.UNSIGNED_INT&&(ue=s.RG32UI),ne===s.BYTE&&(ue=s.RG8I),ne===s.SHORT&&(ue=s.RG16I),ne===s.INT&&(ue=s.RG32I)),A===s.RGB_INTEGER&&(ne===s.UNSIGNED_BYTE&&(ue=s.RGB8UI),ne===s.UNSIGNED_SHORT&&(ue=s.RGB16UI),ne===s.UNSIGNED_INT&&(ue=s.RGB32UI),ne===s.BYTE&&(ue=s.RGB8I),ne===s.SHORT&&(ue=s.RGB16I),ne===s.INT&&(ue=s.RGB32I)),A===s.RGBA_INTEGER&&(ne===s.UNSIGNED_BYTE&&(ue=s.RGBA8UI),ne===s.UNSIGNED_SHORT&&(ue=s.RGBA16UI),ne===s.UNSIGNED_INT&&(ue=s.RGBA32UI),ne===s.BYTE&&(ue=s.RGBA8I),ne===s.SHORT&&(ue=s.RGBA16I),ne===s.INT&&(ue=s.RGBA32I)),A===s.RGB&&(ne===s.UNSIGNED_SHORT&&Le&&(ue=Le.RGB16_EXT),ne===s.SHORT&&Le&&(ue=Le.RGB16_SNORM_EXT),ne===s.UNSIGNED_INT_5_9_9_9_REV&&(ue=s.RGB9_E5),ne===s.UNSIGNED_INT_10F_11F_11F_REV&&(ue=s.R11F_G11F_B10F)),A===s.RGBA){const me=we?lo:gt.getTransfer(pe);ne===s.FLOAT&&(ue=s.RGBA32F),ne===s.HALF_FLOAT&&(ue=s.RGBA16F),ne===s.UNSIGNED_BYTE&&(ue=me===At?s.SRGB8_ALPHA8:s.RGBA8),ne===s.UNSIGNED_SHORT&&Le&&(ue=Le.RGBA16_EXT),ne===s.SHORT&&Le&&(ue=Le.RGBA16_SNORM_EXT),ne===s.UNSIGNED_SHORT_4_4_4_4&&(ue=s.RGBA4),ne===s.UNSIGNED_SHORT_5_5_5_1&&(ue=s.RGB5_A1)}return(ue===s.R16F||ue===s.R32F||ue===s.RG16F||ue===s.RG32F||ue===s.RGBA16F||ue===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function v(F,A){let ne;return F?A===null||A===fi||A===rr?ne=s.DEPTH24_STENCIL8:A===Zn?ne=s.DEPTH32F_STENCIL8:A===jr&&(ne=s.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===fi||A===rr?ne=s.DEPTH_COMPONENT24:A===Zn?ne=s.DEPTH_COMPONENT32F:A===jr&&(ne=s.DEPTH_COMPONENT16),ne}function y(F,A){return M(F)===!0||F.isFramebufferTexture&&F.minFilter!==Qt&&F.minFilter!==Jt?Math.log2(Math.max(A.width,A.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?A.mipmaps.length:1}function R(F){const A=new WeakRef(F);n.get(F).__ref=A,g.add(A),_.register(F,A,A)}function E(F){const A=n.get(F).__ref;A!==void 0&&(g.delete(A),_.unregister(A))}function T(F){H(F.target)}function L(F){D(F.target)}function H(F){F.removeEventListener("dispose",T),E(F),I(F),F.isVideoTexture&&h.delete(F),F.isHTMLTexture&&f.delete(F)}function D(F){F.removeEventListener("dispose",L),E(F),O(F)}function j(){for(const F of g){const A=F.deref();A!==void 0&&(A.isRenderTarget===!0?D(A):H(A))}g.clear(),f.clear()}function I(F){const A=n.get(F);if(A.__webglInit===void 0)return;const ne=F.source,_e=u.get(ne);if(_e){const pe=_e[A.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&G(F),Object.keys(_e).length===0&&u.delete(ne)}n.remove(F)}function G(F){const A=n.get(F);s.deleteTexture(A.__webglTexture);const ne=F.source,_e=u.get(ne);delete _e[A.__cacheKey],a.memory.textures--}function O(F){const A=n.get(F);A.__depthDisposeCallback&&A.__depthDisposeCallback();const ne=F.depthTexture;if(ne&&ne.renderTarget===F&&H(ne),F.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(A.__webglFramebuffer[pe]))for(let we=0;we<A.__webglFramebuffer[pe].length;we++)s.deleteFramebuffer(A.__webglFramebuffer[pe][we]);else s.deleteFramebuffer(A.__webglFramebuffer[pe]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[pe])}else{if(Array.isArray(A.__webglFramebuffer))for(let pe=0;pe<A.__webglFramebuffer.length;pe++)s.deleteFramebuffer(A.__webglFramebuffer[pe]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let pe=0;pe<A.__webglColorRenderbuffer.length;pe++)A.__webglColorRenderbuffer[pe]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[pe]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const _e=F.textures;for(let pe=0,we=_e.length;pe<we;pe++){const Le=n.get(_e[pe]);Le.__webglTexture&&(s.deleteTexture(Le.__webglTexture),a.memory.textures--),n.remove(_e[pe])}n.remove(F)}let C=0;function N(){C=0}function z(){return C}function W(F){C=F}function ee(){const F=C;return F>=i.maxTextures&&$e("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+i.maxTextures),C+=1,F}function K(F){const A=[];return A.push(F.wrapS),A.push(F.wrapT),A.push(F.wrapR||0),A.push(F.magFilter),A.push(F.minFilter),A.push(F.anisotropy),A.push(F.internalFormat),A.push(F.format),A.push(F.type),A.push(F.generateMipmaps),A.push(F.mipmapsAutoUpdate),A.push(F.premultiplyAlpha),A.push(F.flipY),A.push(F.unpackAlignment),A.push(F.colorSpace),A.join()}function $(F,A){const ne=n.get(F);if(F.isVideoTexture&&at(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&ne.__version!==F.version){const _e=F.image;if(_e===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{Me(ne,F,A);return}}else F.isExternalTexture&&(ne.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,ne.__webglTexture,s.TEXTURE0+A)}function k(F,A){const ne=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ne.__version!==F.version){Me(ne,F,A);return}else F.isExternalTexture&&(ne.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,ne.__webglTexture,s.TEXTURE0+A)}function V(F,A){const ne=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ne.__version!==F.version){Me(ne,F,A);return}t.bindTexture(s.TEXTURE_3D,ne.__webglTexture,s.TEXTURE0+A)}function q(F,A){const ne=n.get(F);if(F.version>0&&ne.__version!==F.version){Fe(ne,F,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture,s.TEXTURE0+A)}const te={[Ts]:s.REPEAT,[wi]:s.CLAMP_TO_EDGE,[ao]:s.MIRRORED_REPEAT},fe={[Qt]:s.NEAREST,[Yf]:s.NEAREST_MIPMAP_NEAREST,[Lr]:s.NEAREST_MIPMAP_LINEAR,[Jt]:s.LINEAR,[Ja]:s.LINEAR_MIPMAP_NEAREST,[Ei]:s.LINEAR_MIPMAP_LINEAR},se={[Jd]:s.NEVER,[au]:s.ALWAYS,[Yd]:s.LESS,[su]:s.LEQUAL,[Zd]:s.EQUAL,[ru]:s.GEQUAL,[$d]:s.GREATER,[Qd]:s.NOTEQUAL};function xe(F,A){if(A.type===Zn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Jt||A.magFilter===Ja||A.magFilter===Lr||A.magFilter===Ei||A.minFilter===Jt||A.minFilter===Ja||A.minFilter===Lr||A.minFilter===Ei)&&$e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(F,s.TEXTURE_WRAP_S,te[A.wrapS]),s.texParameteri(F,s.TEXTURE_WRAP_T,te[A.wrapT]),(F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY)&&s.texParameteri(F,s.TEXTURE_WRAP_R,te[A.wrapR]),s.texParameteri(F,s.TEXTURE_MAG_FILTER,fe[A.magFilter]),s.texParameteri(F,s.TEXTURE_MIN_FILTER,fe[A.minFilter]),A.compareFunction&&(s.texParameteri(F,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(F,s.TEXTURE_COMPARE_FUNC,se[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Qt||A.minFilter!==Lr&&A.minFilter!==Ei||A.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const ne=e.get("EXT_texture_filter_anisotropic");s.texParameterf(F,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function qe(F,A){let ne=!1;F.__webglInit===void 0&&(F.__webglInit=!0,A.addEventListener("dispose",T),R(A));const _e=A.source;let pe=u.get(_e);pe===void 0&&(pe={},u.set(_e,pe));const we=K(A);if(we!==F.__cacheKey){pe[we]===void 0&&(pe[we]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,ne=!0),pe[we].usedTimes++;const Le=pe[F.__cacheKey];Le!==void 0&&(pe[F.__cacheKey].usedTimes--,Le.usedTimes===0&&G(A)),F.__cacheKey=we,F.__webglTexture=pe[we].texture}return ne}function oe(F,A,ne){return Math.floor(Math.floor(F/ne)/A)}function ve(F,A,ne,_e){const we=F.updateRanges;if(we.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,ne,_e,A.data);else{we.sort((X,ge)=>X.start-ge.start);let Le=0;for(let X=1;X<we.length;X++){const ge=we[Le],he=we[X],Re=ge.start+ge.count,Ee=oe(he.start,A.width,4),Te=oe(ge.start,A.width,4);he.start<=Re+1&&Ee===Te&&oe(he.start+he.count-1,A.width,4)===Ee?ge.count=Math.max(ge.count,he.start+he.count-ge.start):(++Le,we[Le]=he)}we.length=Le+1;const ue=t.getParameter(s.UNPACK_ROW_LENGTH),me=t.getParameter(s.UNPACK_SKIP_PIXELS),Se=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let X=0,ge=we.length;X<ge;X++){const he=we[X],Re=Math.floor(he.start/4),Ee=Math.ceil(he.count/4),Te=Re%A.width,Je=Math.floor(Re/A.width),ht=Ee,ye=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(s.UNPACK_SKIP_ROWS,Je),t.texSubImage2D(s.TEXTURE_2D,0,Te,Je,ht,ye,ne,_e,A.data)}F.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ue),t.pixelStorei(s.UNPACK_SKIP_PIXELS,me),t.pixelStorei(s.UNPACK_SKIP_ROWS,Se)}}function Me(F,A,ne){let _e=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(_e=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(_e=s.TEXTURE_3D);const pe=qe(F,A),we=A.source;t.bindTexture(_e,F.__webglTexture,s.TEXTURE0+ne);const Le=n.get(we);if(we.version!==Le.__version||pe===!0){if(t.activeTexture(s.TEXTURE0+ne),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const ye=gt.getPrimaries(gt.workingColorSpace),Qe=A.colorSpace===as?null:gt.getPrimaries(A.colorSpace),lt=A.colorSpace===as||ye===Qe?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt)}t.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment);let me=x(A.image,!1,i.maxTextureSize);me=De(A,me);const Se=r.convert(A.format,A.colorSpace),X=r.convert(A.type);let ge=w(A.internalFormat,Se,X,A.normalized,A.colorSpace,A.isVideoTexture);xe(_e,A);let he;const Re=A.mipmaps,Ee=A.isVideoTexture!==!0,Te=Le.__version===void 0||pe===!0,Je=we.dataReady,ht=y(A,me);if(A.isDepthTexture)ge=v(A.format===os,A.type),Te&&(Ee?t.texStorage2D(s.TEXTURE_2D,1,ge,me.width,me.height):t.texImage2D(s.TEXTURE_2D,0,ge,me.width,me.height,0,Se,X,null));else if(A.isDataTexture)if(Re.length>0){Ee&&Te&&t.texStorage2D(s.TEXTURE_2D,ht,ge,Re[0].width,Re[0].height);for(let ye=0,Qe=Re.length;ye<Qe;ye++)he=Re[ye],Ee?Je&&t.texSubImage2D(s.TEXTURE_2D,ye,0,0,he.width,he.height,Se,X,he.data):t.texImage2D(s.TEXTURE_2D,ye,ge,he.width,he.height,0,Se,X,he.data);A.generateMipmaps=!1}else Ee?(Te&&t.texStorage2D(s.TEXTURE_2D,ht,ge,me.width,me.height),Je&&ve(A,me,Se,X)):t.texImage2D(s.TEXTURE_2D,0,ge,me.width,me.height,0,Se,X,me.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Ee&&Te&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ht,ge,Re[0].width,Re[0].height,me.depth);for(let ye=0,Qe=Re.length;ye<Qe;ye++)if(he=Re[ye],A.format!==$n)if(Se!==null)if(Ee){if(Je)if(A.layerUpdates.size>0){const lt=Qh(he.width,he.height,A.format,A.type);for(const ke of A.layerUpdates){const wt=he.data.subarray(ke*lt/he.data.BYTES_PER_ELEMENT,(ke+1)*lt/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ye,0,0,ke,he.width,he.height,1,Se,wt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ye,0,0,0,he.width,he.height,me.depth,Se,he.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ye,ge,he.width,he.height,me.depth,0,he.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?Je&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ye,0,0,0,he.width,he.height,me.depth,Se,X,he.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ye,ge,he.width,he.height,me.depth,0,Se,X,he.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Ee&&Te&&t.texStorage2D(s.TEXTURE_2D,ht,ge,Re[0].width,Re[0].height);for(let ye=0,Qe=Re.length;ye<Qe;ye++)he=Re[ye],A.format!==$n?Se!==null?Ee?Je&&t.compressedTexSubImage2D(s.TEXTURE_2D,ye,0,0,he.width,he.height,Se,he.data):t.compressedTexImage2D(s.TEXTURE_2D,ye,ge,he.width,he.height,0,he.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?Je&&t.texSubImage2D(s.TEXTURE_2D,ye,0,0,he.width,he.height,Se,X,he.data):t.texImage2D(s.TEXTURE_2D,ye,ge,he.width,he.height,0,Se,X,he.data)}else if(A.isDataArrayTexture)if(Ee){if(Te&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ht,ge,me.width,me.height,me.depth),Je)if(A.layerUpdates.size>0){const ye=Qh(me.width,me.height,A.format,A.type);for(const Qe of A.layerUpdates){const lt=me.data.subarray(Qe*ye/me.data.BYTES_PER_ELEMENT,(Qe+1)*ye/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Qe,me.width,me.height,1,Se,X,lt)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Se,X,me.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ge,me.width,me.height,me.depth,0,Se,X,me.data);else if(A.isData3DTexture)Ee?(Te&&t.texStorage3D(s.TEXTURE_3D,ht,ge,me.width,me.height,me.depth),Je&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Se,X,me.data)):t.texImage3D(s.TEXTURE_3D,0,ge,me.width,me.height,me.depth,0,Se,X,me.data);else if(A.isFramebufferTexture){if(Te)if(Ee)t.texStorage2D(s.TEXTURE_2D,ht,ge,me.width,me.height);else{let ye=me.width,Qe=me.height;for(let lt=0;lt<ht;lt++)t.texImage2D(s.TEXTURE_2D,lt,ge,ye,Qe,0,Se,X,null),ye>>=1,Qe>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in s){const ye=s.canvas;if(ye.hasAttribute("layoutsubtree")||ye.setAttribute("layoutsubtree","true"),me.parentNode!==ye){ye.appendChild(me),f.add(A),ye.onpaint=Qe=>{const lt=Qe.changedElements;for(const ke of f)lt.includes(ke.image)&&(ke.needsUpdate=!0)},ye.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,me);else{const lt=s.RGBA,ke=s.RGBA,wt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,lt,ke,wt,me)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Re.length>0){if(Ee&&Te){const ye=Ve(Re[0]);t.texStorage2D(s.TEXTURE_2D,ht,ge,ye.width,ye.height)}for(let ye=0,Qe=Re.length;ye<Qe;ye++)he=Re[ye],Ee?Je&&t.texSubImage2D(s.TEXTURE_2D,ye,0,0,Se,X,he):t.texImage2D(s.TEXTURE_2D,ye,ge,Se,X,he);A.generateMipmaps=!1}else if(Ee){if(Te){const ye=Ve(me);t.texStorage2D(s.TEXTURE_2D,ht,ge,ye.width,ye.height)}Je&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Se,X,me)}else t.texImage2D(s.TEXTURE_2D,0,ge,Se,X,me);M(A)&&A.mipmapsAutoUpdate===!0&&b(_e),Le.__version=we.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function Fe(F,A,ne){if(A.image.length!==6)return;const _e=qe(F,A),pe=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+ne);const we=n.get(pe);if(pe.version!==we.__version||_e===!0){t.activeTexture(s.TEXTURE0+ne);const Le=gt.getPrimaries(gt.workingColorSpace),ue=A.colorSpace===as?null:gt.getPrimaries(A.colorSpace),me=A.colorSpace===as||Le===ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);const Se=A.isCompressedTexture||A.image[0].isCompressedTexture,X=A.image[0]&&A.image[0].isDataTexture,ge=[];for(let ke=0;ke<6;ke++)!Se&&!X?ge[ke]=x(A.image[ke],!0,i.maxCubemapSize):ge[ke]=X?A.image[ke].image:A.image[ke],ge[ke]=De(A,ge[ke]);const he=ge[0],Re=r.convert(A.format,A.colorSpace),Ee=r.convert(A.type);let Te=w(A.internalFormat,Re,Ee,A.normalized,A.colorSpace);const Je=A.isVideoTexture!==!0,ht=we.__version===void 0||_e===!0,ye=pe.dataReady;let Qe=y(A,he);xe(s.TEXTURE_CUBE_MAP,A);let lt;if(A.isDepthTexture){if(Te=v(A.format===os,A.type),ht)if(Je)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Te,he.width,he.height);else for(let ke=0;ke<6;ke++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Te,he.width,he.height,0,Re,Ee,null)}else if(Se){Je&&ht&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Qe,Te,he.width,he.height);for(let ke=0;ke<6;ke++){lt=ge[ke].mipmaps;for(let wt=0;wt<lt.length;wt++){const Xt=lt[wt];A.format!==$n?Re!==null?Je?ye&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,wt,0,0,Xt.width,Xt.height,Re,Xt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,wt,Te,Xt.width,Xt.height,0,Xt.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,wt,0,0,Xt.width,Xt.height,Re,Ee,Xt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,wt,Te,Xt.width,Xt.height,0,Re,Ee,Xt.data)}}}else{if(lt=A.mipmaps,Je&&ht){lt.length>0&&Qe++;const ke=Ve(ge[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Qe,Te,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if(X){Je?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,ge[ke].width,ge[ke].height,Re,Ee,ge[ke].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Te,ge[ke].width,ge[ke].height,0,Re,Ee,ge[ke].data);for(let wt=0;wt<lt.length;wt++){const de=lt[wt].image[ke].image;Je?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,wt+1,0,0,de.width,de.height,Re,Ee,de.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,wt+1,Te,de.width,de.height,0,Re,Ee,de.data)}}else{Je?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,Re,Ee,ge[ke]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Te,Re,Ee,ge[ke]);for(let wt=0;wt<lt.length;wt++){const Xt=lt[wt];Je?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,wt+1,0,0,Re,Ee,Xt.image[ke]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,wt+1,Te,Re,Ee,Xt.image[ke])}}}M(A)&&A.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),we.__version=pe.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function Ae(F,A,ne,_e,pe,we){const Le=r.convert(ne.format,ne.colorSpace),ue=r.convert(ne.type),me=w(ne.internalFormat,Le,ue,ne.normalized,ne.colorSpace),Se=n.get(A),X=n.get(ne);if(X.__renderTarget=A,!Se.__hasExternalTextures){const ge=Math.max(1,A.width>>we),he=Math.max(1,A.height>>we);pe===s.TEXTURE_3D||pe===s.TEXTURE_2D_ARRAY?t.texImage3D(pe,we,me,ge,he,A.depth,0,Le,ue,null):t.texImage2D(pe,we,me,ge,he,0,Le,ue,null)}t.bindFramebuffer(s.FRAMEBUFFER,F),be(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_e,pe,X.__webglTexture,0,Ze(A)):(pe===s.TEXTURE_2D||pe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,_e,pe,X.__webglTexture,we),t.bindFramebuffer(s.FRAMEBUFFER,null)}function tt(F,A,ne){if(s.bindRenderbuffer(s.RENDERBUFFER,F),A.depthBuffer){const _e=A.depthTexture,pe=_e&&_e.isDepthTexture?_e.type:null,we=v(A.stencilBuffer,pe),Le=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;be(A)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ze(A),we,A.width,A.height):ne?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ze(A),we,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,we,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Le,s.RENDERBUFFER,F)}else{const _e=A.textures;for(let pe=0;pe<_e.length;pe++){const we=_e[pe],Le=r.convert(we.format,we.colorSpace),ue=r.convert(we.type),me=w(we.internalFormat,Le,ue,we.normalized,we.colorSpace);be(A)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ze(A),me,A.width,A.height):ne?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ze(A),me,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,me,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function B(F,A,ne){const _e=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,F),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const pe=n.get(A.depthTexture);pe.__renderTarget=A;const we=_e?A.depthTexture.image[0]:A.depthTexture.image;(!pe.__webglTexture||we.width!==A.width||we.height!==A.height)&&(we.width=A.width,we.height=A.height,A.depthTexture.needsUpdate=!0),_e?q(A.depthTexture,0):$(A.depthTexture,0);const Le=pe.__webglTexture,ue=Ze(A),me=_e?s.TEXTURE_CUBE_MAP_POSITIVE_X+ne:s.TEXTURE_2D,Se=A.depthTexture.format===os?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(A.depthTexture.format===fs)be(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Se,me,Le,0,ue):s.framebufferTexture2D(s.FRAMEBUFFER,Se,me,Le,0);else if(A.depthTexture.format===os)be(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Se,me,Le,0,ue):s.framebufferTexture2D(s.FRAMEBUFFER,Se,me,Le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Q(F){const A=n.get(F),ne=F.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==F.depthTexture){const _e=F.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),_e){const pe=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,_e.removeEventListener("dispose",pe)};_e.addEventListener("dispose",pe),A.__depthDisposeCallback=pe}A.__boundDepthTexture=_e}if(F.depthTexture&&!A.__autoAllocateDepthBuffer)if(ne)for(let _e=0;_e<6;_e++)B(A.__webglFramebuffer[_e],F,_e);else F.texture.mipmaps.length>0?B(A.__webglFramebuffer[0],F,0):B(A.__webglFramebuffer,F,0);else if(ne){A.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[_e]),A.__webglDepthbuffer[_e]===void 0)A.__webglDepthbuffer[_e]=s.createRenderbuffer(),tt(A.__webglDepthbuffer[_e],F,!1);else{const pe=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,we=A.__webglDepthbuffer[_e];s.bindRenderbuffer(s.RENDERBUFFER,we),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,we)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),tt(A.__webglDepthbuffer,F,!1);else{const pe=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,we=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,we),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,we)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function le(F,A,ne){const _e=n.get(F);A!==void 0&&Ae(_e.__webglFramebuffer,F,F.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ne!==void 0&&Q(F)}function re(F){const A=F.texture,ne=n.get(F),_e=n.get(A);F.addEventListener("dispose",L),R(F);const pe=F.textures,we=F.isWebGLCubeRenderTarget===!0,Le=pe.length>1;if(Le||(_e.__webglTexture===void 0&&(_e.__webglTexture=s.createTexture()),_e.__version=A.version,a.memory.textures++),we){ne.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(A.mipmaps.length>0){ne.__webglFramebuffer[ue]=[];for(let me=0;me<A.mipmaps.length;me++)ne.__webglFramebuffer[ue][me]=s.createFramebuffer()}else ne.__webglFramebuffer[ue]=s.createFramebuffer()}else{if(A.mipmaps.length>0){ne.__webglFramebuffer=[];for(let ue=0;ue<A.mipmaps.length;ue++)ne.__webglFramebuffer[ue]=s.createFramebuffer()}else ne.__webglFramebuffer=s.createFramebuffer();if(Le)for(let ue=0,me=pe.length;ue<me;ue++){const Se=n.get(pe[ue]);Se.__webglTexture===void 0&&(Se.__webglTexture=s.createTexture(),a.memory.textures++)}if(F.samples>0&&be(F)===!1){ne.__webglMultisampledFramebuffer=s.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let ue=0;ue<pe.length;ue++){const me=pe[ue];ne.__webglColorRenderbuffer[ue]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ne.__webglColorRenderbuffer[ue]);const Se=r.convert(me.format,me.colorSpace),X=r.convert(me.type),ge=w(me.internalFormat,Se,X,me.normalized,me.colorSpace,F.isXRRenderTarget===!0),he=Ze(F);s.renderbufferStorageMultisample(s.RENDERBUFFER,he,ge,F.width,F.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.RENDERBUFFER,ne.__webglColorRenderbuffer[ue])}s.bindRenderbuffer(s.RENDERBUFFER,null),F.depthBuffer&&(ne.__webglDepthRenderbuffer=s.createRenderbuffer(),tt(ne.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(we){t.bindTexture(s.TEXTURE_CUBE_MAP,_e.__webglTexture),xe(s.TEXTURE_CUBE_MAP,A);for(let ue=0;ue<6;ue++)if(A.mipmaps.length>0)for(let me=0;me<A.mipmaps.length;me++)Ae(ne.__webglFramebuffer[ue][me],F,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,me);else Ae(ne.__webglFramebuffer[ue],F,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);M(A)?b(s.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Le){for(let ue=0,me=pe.length;ue<me;ue++){const Se=pe[ue],X=n.get(Se);let ge=s.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ge=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ge,X.__webglTexture),xe(ge,Se),Ae(ne.__webglFramebuffer,F,Se,s.COLOR_ATTACHMENT0+ue,ge,0),M(Se)&&b(ge)}t.unbindTexture()}else{let ue=s.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ue=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ue,_e.__webglTexture),xe(ue,A),A.mipmaps.length>0)for(let me=0;me<A.mipmaps.length;me++)Ae(ne.__webglFramebuffer[me],F,A,s.COLOR_ATTACHMENT0,ue,me);else Ae(ne.__webglFramebuffer,F,A,s.COLOR_ATTACHMENT0,ue,0);M(A)?b(ue):A.mipmaps.length>0&&s.texParameteri(ue,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&Q(F)}function U(F){const A=F.textures;for(let ne=0,_e=A.length;ne<_e;ne++){const pe=A[ne];if(M(pe)&&pe.mipmapsAutoUpdate===!0){const we=S(F),Le=n.get(pe).__webglTexture;t.bindTexture(we,Le),b(we),t.unbindTexture()}}}const Oe=[];function Ce(F){if(F.samples>0){if(be(F)===!1){const A=F.textures,ne=F.width,_e=F.height;let pe=s.COLOR_BUFFER_BIT;const we=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Le=n.get(F),ue=A.length>1;if(ue)for(let Se=0;Se<A.length;Se++)t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Se=0;Se<A.length;Se++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(pe|=s.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(pe|=s.STENCIL_BUFFER_BIT)),ue){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Le.__webglColorRenderbuffer[Se]);const X=n.get(A[Se]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,X,0)}s.blitFramebuffer(0,0,ne,_e,0,0,ne,_e,pe,s.NEAREST),c===!0&&(Oe.length=0,Oe.push(s.COLOR_ATTACHMENT0+Se),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&Oe.push(we),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ue)for(let Se=0;Se<A.length;Se++){t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.RENDERBUFFER,Le.__webglColorRenderbuffer[Se]);const X=n.get(A[Se]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.TEXTURE_2D,X,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&c){const A=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function Ze(F){return Math.min(i.maxSamples,F.samples)}function be(F){const A=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function at(F){const A=a.render.frame;h.get(F)!==A&&(h.set(F,A),F.update())}function De(F,A){const ne=F.colorSpace,_e=F.format,pe=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||ne!==Fn&&ne!==as&&(gt.getTransfer(ne)===At?(_e!==$n||pe!==Dn)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",ne)),A}function Ve(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=ee,this.resetTextureUnits=N,this.getTextureUnits=z,this.setTextureUnits=W,this.setTexture2D=$,this.setTexture2DArray=k,this.setTexture3D=V,this.setTextureCube=q,this.rebindTextures=le,this.setupRenderTarget=re,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=Q,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=be,this.dispose=j}function q2(s,e){function t(n,i=as){let r;const a=gt.getTransfer(i);if(n===Dn)return s.UNSIGNED_BYTE;if(n===El)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Tl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Qf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===eu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zf)return s.BYTE;if(n===$f)return s.SHORT;if(n===jr)return s.UNSIGNED_SHORT;if(n===wl)return s.INT;if(n===fi)return s.UNSIGNED_INT;if(n===Zn)return s.FLOAT;if(n===ei)return s.HALF_FLOAT;if(n===tu)return s.ALPHA;if(n===nu)return s.RGB;if(n===$n)return s.RGBA;if(n===fs)return s.DEPTH_COMPONENT;if(n===os)return s.DEPTH_STENCIL;if(n===Al)return s.RED;if(n===Rl)return s.RED_INTEGER;if(n===As)return s.RG;if(n===Pl)return s.RG_INTEGER;if(n===Cl)return s.RGBA_INTEGER;if(n===Ya||n===Za||n===$a||n===Qa)if(a===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ac||n===Rc||n===Pc||n===Cc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ac)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lc||n===Dc||n===Nc||n===Ic||n===Fc||n===oo||n===Uc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Lc||n===Dc)return a===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Nc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ic)return r.COMPRESSED_R11_EAC;if(n===Fc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===oo)return r.COMPRESSED_RG11_EAC;if(n===Uc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===kc||n===Oc||n===zc||n===Bc||n===Gc||n===Hc||n===Vc||n===Wc||n===qc||n===Xc||n===jc||n===Kc||n===Jc||n===Yc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===kc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Kc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zc||n===$c||n===Qc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Zc)return a===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===el||n===tl||n===co||n===nl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===el)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const X2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,j2=`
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

}`;class K2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Su(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Nn({vertexShader:X2,fragmentShader:j2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new sn(new gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class J2 extends Cs{constructor(e,t){super();const n=this;let i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,d=null,u=null,g=null;const _=typeof XRWebGLBinding<"u",p=new K2,m={},x=t.getContextAttributes();let M=null,b=null;const S=[],w=[],v=new Pe;let y=null,R=null;const E=new $t;E.viewport=new Pt;const T=new $t;T.viewport=new Pt;const L=[E,T],H=new $0;let D=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let $=S[K];return $===void 0&&($=new Oo,S[K]=$),$.getTargetRaySpace()},this.getControllerGrip=function(K){let $=S[K];return $===void 0&&($=new Oo,S[K]=$),$.getGripSpace()},this.getHand=function(K){let $=S[K];return $===void 0&&($=new Oo,S[K]=$),$.getHandSpace()};function I(K){const $=w.indexOf(K.inputSource);if($===-1)return;const k=S[$];k!==void 0&&(k.update(K.inputSource,K.frame,l||a),k.dispatchEvent({type:K.type,data:K.inputSource}))}function G(){i.removeEventListener("select",I),i.removeEventListener("selectstart",I),i.removeEventListener("selectend",I),i.removeEventListener("squeeze",I),i.removeEventListener("squeezestart",I),i.removeEventListener("squeezeend",I),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",O);for(let K=0;K<S.length;K++){const $=w[K];$!==null&&(w[K]=null,S[K].disconnect($))}D=null,j=null,p.reset();for(const K in m)delete m[K];if(e.setRenderTarget(M),u=null,d=null,f=null,i=null,b=null,ee.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(v.width,v.height,!1),R!==null){const K=R.camera;K.fov=R.fov,K.zoom=R.zoom,K.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(i,t)),f},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",I),i.addEventListener("selectstart",I),i.addEventListener("selectend",I),i.addEventListener("squeeze",I),i.addEventListener("squeezestart",I),i.addEventListener("squeezeend",I),i.addEventListener("end",G),i.addEventListener("inputsourceschange",O),x.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let k=null,V=null,q=null;x.depth&&(q=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,k=x.stencil?os:fs,V=x.stencil?rr:fi);const te={colorFormat:t.RGBA8,depthFormat:q,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(te),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Pn(d.textureWidth,d.textureHeight,{format:$n,type:Dn,depthTexture:new Wi(d.textureWidth,d.textureHeight,V,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const k={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,t,k),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new Pn(u.framebufferWidth,u.framebufferHeight,{format:$n,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),ee.setContext(i),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function O(K){for(let $=0;$<K.removed.length;$++){const k=K.removed[$],V=w.indexOf(k);V>=0&&(w[V]=null,S[V].disconnect(k))}for(let $=0;$<K.added.length;$++){const k=K.added[$];let V=w.indexOf(k);if(V===-1){for(let te=0;te<S.length;te++)if(te>=w.length){w.push(k),V=te;break}else if(w[te]===null){w[te]=k,V=te;break}if(V===-1)break}const q=S[V];q&&q.connect(k)}}function C(K,$){$===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices($.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let $=K.near,k=K.far;p.texture!==null&&(p.depthNear>0&&($=p.depthNear),p.depthFar>0&&(k=p.depthFar)),H.near=T.near=E.near=$,H.far=T.far=E.far=k,(D!==H.near||j!==H.far)&&(i.updateRenderState({depthNear:H.near,depthFar:H.far}),D=H.near,j=H.far),H.layers.mask=K.layers.mask|6,E.layers.mask=H.layers.mask&-5,T.layers.mask=H.layers.mask&-3;const V=K.parent,q=H.cameras;C(H,V);for(let te=0;te<q.length;te++)C(q[te],V);H.projectionMatrix.copy(E.projectionMatrix),H.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&K.isPerspectiveCamera&&(R={camera:K,fov:K.fov,zoom:K.zoom}),N(K,H,V)};function N(K,$,k){k===null?K.matrix.copy($.matrixWorld):(K.matrix.copy(k.matrixWorld),K.matrix.invert(),K.matrix.multiply($.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy($.projectionMatrix),K.projectionMatrixInverse.copy($.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ar*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(H)},this.getCameraTexture=function(K){return m[K]};let z=null;function W(K,$){if(h=$.getViewerPose(l||a),g=$,h!==null){const k=h.views;u!==null&&(e.setRenderTargetFramebuffer(b,u.framebuffer),e.setRenderTarget(b));let V=!1;k.length!==H.cameras.length&&(H.cameras.length=0,V=!0);for(let se=0;se<k.length;se++){const xe=k[se];let qe=null;if(u!==null)qe=u.getViewport(xe);else{const ve=f.getViewSubImage(d,xe);qe=ve.viewport,se===0&&(e.setRenderTargetTextures(b,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(b))}let oe=L[se];oe===void 0&&(oe=new $t,oe.layers.enable(se),oe.viewport=new Pt,L[se]=oe),oe.matrix.fromArray(xe.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(xe.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(qe.x,qe.y,qe.width,qe.height),se===0&&(H.matrix.copy(oe.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),V===!0&&H.cameras.push(oe)}const q=i.enabledFeatures;if(q&&q.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){f=n.getBinding();const se=f.getDepthInformation(k[0]);se&&se.isValid&&se.texture&&p.init(se,i.renderState)}if(q&&q.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let se=0;se<k.length;se++){const xe=k[se].camera;if(xe){let qe=m[xe];qe||(qe=new Su,m[xe]=qe);const oe=f.getCameraImage(xe);qe.sourceTexture=oe}}}}for(let k=0;k<S.length;k++){const V=w[k],q=S[k];V!==null&&q!==void 0&&q.update(V,$,l||a)}z&&z(K,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),g=null}const ee=new Gu;ee.setAnimationLoop(W),this.setAnimationLoop=function(K){z=K},this.dispose=function(){}}}const Y2=new et,Zu=new ct;Zu.set(-1,0,0,0,1,0,0,0,1);function Z2(s,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Iu(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,x,M,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&u(p,m,b)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,x,M):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===In&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===In&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const x=e.get(m),M=x.envMap,b=x.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(Y2.makeRotationFromEuler(b)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Zu),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,x,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=M*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function u(p,m,x){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===In&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const x=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function $2(s,e,t,n){let i={},r={};function a(x,M){const b=M.program;n.uniformBlockBinding(x,b,i[x.id])}function o(x,M){let b=i[x.id];b===void 0&&(g(x),b=c(x),i[x.id]=b,x.addEventListener("dispose",p));const S=M.program;n.updateUBOMapping(x,S);const w=e.render.frame;r[x.id]!==w&&(l(x),r[x.id]=w)}function c(x){const M=s.createBuffer(),b=x.__size,S=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,b,S),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function l(x){const M=i[x.id],b=x.uniforms,S=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let w=0,v=b.length;w<v;w++){const y=b[w];if(Array.isArray(y))for(let R=0,E=y.length;R<E;R++)h(y[R],w,R,S);else h(y,w,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(x,M,b,S){if(d(x,M,b,S)===!0){const w=x.__offset,v=x.value;if(Array.isArray(v)){let y=0;for(let R=0;R<v.length;R++){const E=v[R],T=_(E,!0);f(E,x.__data,y),y+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,x.__data)}}function f(x,M,b){typeof x=="number"||typeof x=="boolean"?M[b]=x:x.isMatrix3?(M[b]=x.elements[0],M[b+1]=x.elements[1],M[b+2]=x.elements[2],M[b+3]=0,M[b+4]=x.elements[3],M[b+5]=x.elements[4],M[b+6]=x.elements[5],M[b+7]=0,M[b+8]=x.elements[6],M[b+9]=x.elements[7],M[b+10]=x.elements[8],M[b+11]=0):ArrayBuffer.isView(x)?M.set(x.subarray(0,M.length-b),b):x.toArray(M,b)}function d(x,M,b,S){const w=x.value,v=M+"_"+b;if(Array.isArray(w)){S[v]===void 0&&(S[v]=[]);const y=S[v];let R=!1;for(let E=0;E<w.length;E++)u(w[E],y,E)===!0&&(R=!0);return R}return u(w,S,v)}function u(x,M,b){if(M[b]===void 0)return typeof x=="number"||typeof x=="boolean"?M[b]=x:ArrayBuffer.isView(x)?M[b]=x.slice():M[b]=x.clone(),!0;{const S=M[b];if(typeof x=="number"||typeof x=="boolean"){if(S!==x)return M[b]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(S.equals(x)===!1)return S.copy(x),!0}}return!1}function g(x){const M=x.uniforms;let b=0;const S=16;for(let v=0,y=M.length;v<y;v++){const R=Array.isArray(M[v])?M[v]:[M[v]];for(let E=0,T=R.length;E<T;E++){const L=R[E],H=Array.isArray(L.value)?L.value:[L.value],D=Array.isArray(M[v])||Array.isArray(L.value);let j=b;for(let G=0,O=H.length;G<O;G++){const C=H[G],N=_(C,D),z=b%S,W=z%N.boundary,ee=z+W;b+=W,ee!==0&&S-ee<N.storage&&(b+=S-ee),G===0&&(j=b),b+=N.storage}const I=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new I((b-j)/Float32Array.BYTES_PER_ELEMENT),L.__offset=j}}const w=b%S;return w>0&&(b+=S-w),x.__size=b,x.__cache={},this}function _(x,M){const b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=16,b.storage=48):x.isMatrix4?(b.boundary=16,b.storage=64):x.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(b.boundary=16,b.storage=x.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",x),M===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(x){const M=x.target;M.removeEventListener("dispose",p),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function m(){for(const x in i)s.deleteBuffer(i[x]);i={},r={}}return{bind:a,update:o,dispose:m}}const Q2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let xi=null;function ex(){return xi===null&&(xi=new Ul(Q2,16,16,As,ei),xi.name="DFG_LUT",xi.minFilter=Jt,xi.magFilter=Jt,xi.wrapS=wi,xi.wrapT=wi,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi}class tx{constructor(e={}){const{canvas:t=ip(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Dn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const _=u,p=new Set([Cl,Pl,Rl]),m=new Set([Dn,fi,jr,rr,El,Tl]),x=new Uint32Array(4),M=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]};let S=null,w=null;const v=[],y=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let T=!1,L=null,H=null,D=null,j=null;this._outputColorSpace=Zt;let I=0,G=0,O=null,C=-1,N=null;const z=new Pt,W=new Pt;let ee=null;const K=new st(0);let $=0,k=t.width,V=t.height,q=1,te=null,fe=null;const se=new Pt(0,0,k,V),xe=new Pt(0,0,k,V);let qe=!1;const oe=new $r,ve=new Ol;let Me=!1,Fe=!1;const Ae=new et,tt=new J,B=new Pt,Q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let le=!1;function re(){return O===null?q:1}let U=n;function Oe(P,Y){return t.getContext(P,Y)}let Ce,Ze,be,at,De,Ve,F,A,ne,_e,pe,we,Le,ue,me,Se,X,ge,he,Re,Ee,Te,Je;try{const P={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Sl}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",lt,!1),t.addEventListener("webglcontextcreationerror",ke,!1),U===null){const Y="webgl2";if(U=Oe(Y,P),U===null)throw Oe(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ht()}catch(P){throw t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),rt("WebGLRenderer: "+P.message),P}function ht(){Ce=new sb(U),Ce.init(),Ee=new q2(U,Ce),Ze=new jg(U,Ce,e,Ee),be=new V2(U,Ce),Ze.reversedDepthBuffer&&d&&be.buffers.depth.setReversed(!0),H=U.createFramebuffer(),D=U.createFramebuffer(),j=U.createFramebuffer(),at=new ob(U),De=new P2,Ve=new W2(U,Ce,be,De,Ze,Ee,at),F=new ib(E),A=new lm(U),Te=new qg(U,A),ne=new rb(U,A,at,Te),_e=new lb(U,ne,A,Te,at),ge=new cb(U,Ze,Ve),me=new Kg(De),pe=new R2(E,F,Ce,Ze,Te,me),we=new Z2(E,De),Le=new L2,ue=new k2(Ce),X=new Wg(E,F,be,_e,g,c),Se=new H2(E,_e,Ze),Je=new $2(U,at,Ze,be),he=new Xg(U,Ce,at),Re=new ab(U,Ce,at),at.programs=pe.programs,E.capabilities=Ze,E.extensions=Ce,E.properties=De,E.renderLists=Le,E.shadowMap=Se,E.state=be,E.info=at}_!==Dn&&(R=new fb(_,t.width,t.height,o,i,r));const ye=new J2(E,U);this.xr=ye,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const P=Ce.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Ce.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(P){P!==void 0&&(q=P,this.setSize(k,V,!1))},this.getSize=function(P){return P.set(k,V)},this.setSize=function(P,Y,ae=!0){if(ye.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}k=P,V=Y,t.width=Math.floor(P*q),t.height=Math.floor(Y*q),ae===!0&&(t.style.width=P+"px",t.style.height=Y+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,P,Y)},this.getDrawingBufferSize=function(P){return P.set(k*q,V*q).floor()},this.setDrawingBufferSize=function(P,Y,ae){k=P,V=Y,q=ae,t.width=Math.floor(P*ae),t.height=Math.floor(Y*ae),this.setViewport(0,0,P,Y)},this.setEffects=function(P){if(_===Dn){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let Y=0;Y<P.length;Y++)if(P[Y].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(z)},this.getViewport=function(P){return P.copy(se)},this.setViewport=function(P,Y,ae,Z){P.isVector4?se.set(P.x,P.y,P.z,P.w):se.set(P,Y,ae,Z),be.viewport(z.copy(se).multiplyScalar(re()).round())},this.getScissor=function(P){return P.copy(xe)},this.setScissor=function(P,Y,ae,Z){P.isVector4?xe.set(P.x,P.y,P.z,P.w):xe.set(P,Y,ae,Z),be.scissor(W.copy(xe).multiplyScalar(re()).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(P){be.setScissorTest(qe=P)},this.setOpaqueSort=function(P){te=P},this.setTransparentSort=function(P){fe=P},this.getClearColor=function(P){return P.copy(X.getClearColor())},this.setClearColor=function(){X.setClearColor(...arguments)},this.getClearAlpha=function(){return X.getClearAlpha()},this.setClearAlpha=function(){X.setClearAlpha(...arguments)},this.clear=function(P=!0,Y=!0,ae=!0){let Z=0;if(P){let ie=!1;if(O!==null){const Ie=O.texture.format;ie=p.has(Ie)}if(ie){const Ie=O.texture.type,We=m.has(Ie),Ne=X.getClearColor(),Be=X.getClearAlpha(),Ke=Ne.r,ot=Ne.g,bt=Ne.b;We?(x[0]=Ke,x[1]=ot,x[2]=bt,x[3]=Be,U.clearBufferuiv(U.COLOR,0,x)):(M[0]=Ke,M[1]=ot,M[2]=bt,M[3]=Be,U.clearBufferiv(U.COLOR,0,M))}else Z|=U.COLOR_BUFFER_BIT}Y&&(Z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(Z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&U.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),L=P},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),X.dispose(),Le.dispose(),ue.dispose(),Ve.dispose(),De.dispose(),F.dispose(),_e.dispose(),ne.dispose(),Te.dispose(),Je.dispose(),pe.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",Mt),ye.removeEventListener("sessionend",yt),_t.stop()};function Qe(P){P.preventDefault(),ho("WebGLRenderer: Context Lost."),T=!0}function lt(){ho("WebGLRenderer: Context Restored."),T=!1;const P=at.autoReset,Y=Se.enabled,ae=Se.autoUpdate,Z=Se.needsUpdate,ie=Se.type;ht(),at.autoReset=P,Se.enabled=Y,Se.autoUpdate=ae,Se.needsUpdate=Z,Se.type=ie}function ke(P){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function wt(P){const Y=P.target;Y.removeEventListener("dispose",wt),Xt(Y)}function Xt(P){de(P),De.remove(P)}function de(P){const Y=De.get(P).programs;Y!==void 0&&(Y.forEach(function(ae){pe.releaseProgram(ae)}),P.isShaderMaterial&&pe.releaseShaderCache(P))}this.renderBufferDirect=function(P,Y,ae,Z,ie,Ie){Y===null&&(Y=Q);const We=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,Ne=mr(P,Y,ae,Z,ie);be.setMaterial(Z,We);let Be=ae.index,Ke=1;if(Z.wireframe===!0){if(Be=ne.getWireframeAttribute(ae),Be===void 0)return;Ke=2}const ot=ae.drawRange,bt=ae.attributes.position;let Xe=ot.start*Ke,xt=(ot.start+ot.count)*Ke;Ie!==null&&(Xe=Math.max(Xe,Ie.start*Ke),xt=Math.min(xt,(Ie.start+Ie.count)*Ke)),Be!==null?(Xe=Math.max(Xe,0),xt=Math.min(xt,Be.count)):bt!=null&&(Xe=Math.max(Xe,0),xt=Math.min(xt,bt.count));const jt=xt-Xe;if(jt<0||jt===1/0)return;Te.setup(ie,Z,Ne,ae,Be);let Ft,Lt=he;if(Be!==null&&(Ft=A.get(Be),Lt=Re,Lt.setIndex(Ft)),ie.isMesh)Z.wireframe===!0?(be.setLineWidth(Z.wireframeLinewidth*re()),Lt.setMode(U.LINES)):Lt.setMode(U.TRIANGLES);else if(ie.isLine){let xn=Z.linewidth;xn===void 0&&(xn=1),be.setLineWidth(xn*re()),ie.isLineSegments?Lt.setMode(U.LINES):ie.isLineLoop?Lt.setMode(U.LINE_LOOP):Lt.setMode(U.LINE_STRIP)}else ie.isPoints?Lt.setMode(U.POINTS):ie.isSprite&&Lt.setMode(U.TRIANGLES);if(ie.isBatchedMesh)if(Ce.get("WEBGL_multi_draw"))Lt.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{const xn=ie._multiDrawStarts,je=ie._multiDrawCounts,Sn=ie._multiDrawCount,Et=Be?A.get(Be).bytesPerElement:1,ps=De.get(Z).currentProgram.getUniforms();for(let vn=0;vn<Sn;vn++)ps.setValue(U,"_gl_DrawID",vn),Lt.render(xn[vn]/Et,je[vn])}else if(ie.isInstancedMesh)Lt.renderInstances(Xe,jt,ie.count);else if(ae.isInstancedBufferGeometry){const xn=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,je=Math.min(ae.instanceCount,xn);Lt.renderInstances(Xe,jt,je)}else Lt.render(Xe,jt)};function Ue(P,Y,ae,Z){L!==null&&P.isNodeMaterial&&L.setObject(Z,P),Me===!0&&me.setState(P,ae,!1),P.transparent===!0&&P.side===mn&&P.forceSinglePass===!1?(P.side=In,P.needsUpdate=!0,bn(P,Y,Z),P.side=hs,P.needsUpdate=!0,bn(P,Y,Z),P.side=mn):bn(P,Y,Z)}this.compile=function(P,Y,ae=null){ae===null&&(ae=P),L!==null&&L.renderStart(P,Y,ae),w=ue.get(ae),w.init(Y),y.push(w),ae.traverseVisible(function(ie){ie.isLight&&ie.layers.test(Y.layers)&&(w.pushLight(ie),ie.castShadow&&w.pushShadow(ie))}),P!==ae&&P.traverseVisible(function(ie){ie.isLight&&ie.layers.test(Y.layers)&&(w.pushLight(ie),ie.castShadow&&w.pushShadow(ie))}),w.setupLights(),L!==null&&L.updateLights(w.state.lightsArray),Fe=this.localClippingEnabled,Me=me.init(this.clippingPlanes,Fe),Me===!0&&me.setGlobalState(this.clippingPlanes,Y),L!==null&&Se.render(w.state.shadowsArray,ae,Y);const Z=new Set;return P.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;const Ie=ie.material;if(Ie)if(Array.isArray(Ie))for(let We=0;We<Ie.length;We++){const Ne=Ie[We];Ue(Ne,ae,Y,ie),Z.add(Ne)}else Ue(Ie,ae,Y,ie),Z.add(Ie)}),w=y.pop(),L!==null&&L.renderEnd(),Z},this.compileAsync=function(P,Y,ae=null){const Z=this.compile(P,Y,ae);return new Promise(ie=>{function Ie(){if(Z.forEach(function(We){const Be=De.get(We).currentProgram;(Be===void 0||Be.isReady())&&Z.delete(We)}),Z.size===0){ie(P);return}setTimeout(Ie,10)}Ce.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let it=null;function Ye(P){it&&it(P)}function Mt(){_t.stop()}function yt(){_t.start()}const _t=new Gu;_t.setAnimationLoop(Ye),typeof self<"u"&&_t.setContext(self),this.setAnimationLoop=function(P){it=P,ye.setAnimationLoop(P),P===null?_t.stop():_t.start()},ye.addEventListener("sessionstart",Mt),ye.addEventListener("sessionend",yt),this.render=function(P,Y){if(Y!==void 0&&Y.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;L!==null&&L.renderStart(P,Y);const ae=ye.enabled===!0&&ye.isPresenting===!0,Z=R!==null&&(O===null||ae)&&R.begin(E,O);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(Y),Y=ye.getCamera()),P.isScene===!0&&P.onBeforeRender(E,P,Y,O),w=ue.get(P,y.length),w.init(Y),w.state.textureUnits=Ve.getTextureUnits(),y.push(w),Ae.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?ve.setFromArrayCamera(Y):oe.setFromProjectionMatrix(Ae,hi,Y.reversedDepth),Fe=this.localClippingEnabled,Me=me.init(this.clippingPlanes,Fe),S=Le.get(P,v.length),S.init(),v.push(S),this.info.render.frame++,ye.enabled===!0&&ye.isPresenting===!0){const We=E.xr.getDepthSensingMesh();We!==null&&Ct(We,Y,-1/0,E.sortObjects)}Ct(P,Y,0,E.sortObjects),S.finish(),L!==null&&L.updateLights(w.state.lightsArray),E.sortObjects===!0&&S.sort(te,fe),le=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,le&&X.addToRenderList(S,P),this.info.autoReset===!0&&this.info.reset(),Me===!0&&me.beginShadows();const ie=w.state.shadowsArray;if(Se.render(ie,P,Y),Me===!0&&me.endShadows(),(Z&&R.hasRenderPass())===!1){const We=S.opaque,Ne=S.transmissive;if(w.setupLights(),Y.isArrayCamera){const Be=Y.cameras;if(Ne.length>0)for(let Ke=0,ot=Be.length;Ke<ot;Ke++){const bt=Be[Ke];on(We,Ne,P,bt)}le&&X.render(P);for(let Ke=0,ot=Be.length;Ke<ot;Ke++){const bt=Be[Ke];Gt(S,P,bt,bt.viewport)}}else Ne.length>0&&on(We,Ne,P,Y),le&&X.render(P),Gt(S,P,Y)}O!==null&&G===0&&(Ve.updateMultisampleRenderTarget(O),Ve.updateRenderTargetMipmap(O)),Z&&R.end(E),P.isScene===!0&&P.onAfterRender(E,P,Y),Te.resetDefaultState(),C=-1,N=null,y.pop(),y.length>0?(w=y[y.length-1],Ve.setTextureUnits(w.state.textureUnits),Me===!0&&me.setGlobalState(E.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?S=v[v.length-1]:S=null,L!==null&&L.renderEnd()};function Ct(P,Y,ae,Z){if(P.visible===!1)return;if(P.layers.test(Y.layers)){if(P.isGroup)ae=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Y);else if(P.isLight)w.pushLight(P),P.castShadow&&w.pushShadow(P);else if(P.isSprite){const We=Y.isArrayCamera?ve:oe;if(!P.frustumCulled||P.intersectsFrustum(We)){Z&&B.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Ae);const Ne=_e.update(P),Be=P.material;Be.visible&&S.push(P,Ne,Be,ae,B.z,null,Y)}}else if(P.isMesh||P.isLine||P.isPoints){const We=Y.isArrayCamera?ve:oe;if(!P.frustumCulled||P.intersectsFrustum(We)){const Ne=_e.update(P),Be=P.material;if(Z&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),B.copy(P.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),B.copy(Ne.boundingSphere.center)),B.applyMatrix4(P.matrixWorld).applyMatrix4(Ae)),Array.isArray(Be)){const Ke=Ne.groups;for(let ot=0,bt=Ke.length;ot<bt;ot++){const Xe=Ke[ot],xt=Be[Xe.materialIndex];xt&&xt.visible&&S.push(P,Ne,xt,ae,B.z,Xe,Y)}}else Be.visible&&S.push(P,Ne,Be,ae,B.z,null,Y)}}}const Ie=P.children;for(let We=0,Ne=Ie.length;We<Ne;We++)Ct(Ie[We],Y,ae,Z)}function Gt(P,Y,ae,Z){const{opaque:ie,transmissive:Ie,transparent:We}=P;w.setupLightsView(ae),Me===!0&&me.setGlobalState(E.clippingPlanes,ae),Z&&be.viewport(z.copy(Z)),ie.length>0&&kt(ie,Y,ae),Ie.length>0&&kt(Ie,Y,ae),We.length>0&&kt(We,Y,ae),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function on(P,Y,ae,Z){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Z.id]===void 0){const Xe=Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Z.id]=new Pn(1,1,{generateMipmaps:!0,type:Xe?ei:Dn,minFilter:Ei,samples:Math.max(4,Ze.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}const Ie=w.state.transmissionRenderTarget[Z.id],We=Z.viewport||z;Ie.setSize(We.z*E.transmissionResolutionScale,We.w*E.transmissionResolutionScale);const Ne=E.getRenderTarget(),Be=E.getActiveCubeFace(),Ke=E.getActiveMipmapLevel();E.setRenderTarget(Ie),E.getClearColor(K),$=E.getClearAlpha(),$<1&&E.setClearColor(16777215,.5),E.clear(),le&&X.render(ae);const ot=E.toneMapping;E.toneMapping=Hi;const bt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),w.setupLightsView(Z),Me===!0&&me.setGlobalState(E.clippingPlanes,Z),kt(P,ae,Z),Ve.updateMultisampleRenderTarget(Ie),Ve.updateRenderTargetMipmap(Ie),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let xt=0,jt=Y.length;xt<jt;xt++){const Ft=Y[xt],{object:Lt,geometry:xn,material:je,group:Sn}=Ft;if(je.side===mn&&Lt.layers.test(Z.layers)){const Et=je.side;je.side=In,je.needsUpdate=!0,Cn(Lt,ae,Z,xn,je,Sn),je.side=Et,je.needsUpdate=!0,Xe=!0}}Xe===!0&&(Ve.updateMultisampleRenderTarget(Ie),Ve.updateRenderTargetMipmap(Ie))}E.setRenderTarget(Ne,Be,Ke),E.setClearColor(K,$),bt!==void 0&&(Z.viewport=bt),E.toneMapping=ot}function kt(P,Y,ae){const Z=Y.isScene===!0?Y.overrideMaterial:null;for(let ie=0,Ie=P.length;ie<Ie;ie++){const We=P[ie],{object:Ne,geometry:Be,group:Ke}=We;let ot=We.material;ot.allowOverride===!0&&Z!==null&&(ot=Z),Ne.layers.test(ae.layers)&&Cn(Ne,Y,ae,Be,ot,Ke)}}function Cn(P,Y,ae,Z,ie,Ie){L!==null&&ie.isNodeMaterial&&L.setObject(P,ie),P.onBeforeRender(E,Y,ae,Z,ie,Ie),P.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),ie.onBeforeRender(E,Y,ae,Z,P,Ie),ie.transparent===!0&&ie.side===mn&&ie.forceSinglePass===!1?(ie.side=In,ie.needsUpdate=!0,E.renderBufferDirect(ae,Y,Z,ie,P,Ie),ie.side=hs,ie.needsUpdate=!0,E.renderBufferDirect(ae,Y,Z,ie,P,Ie),ie.side=mn):E.renderBufferDirect(ae,Y,Z,ie,P,Ie),P.onAfterRender(E,Y,ae,Z,ie,Ie)}function ft(P){let Y=0;for(const ae of P)ae.texture!==null&&Y++;return Y}function bn(P,Y,ae){Y.isScene!==!0&&(Y=Q);const Z=De.get(P),ie=w.state.lights,Ie=w.state.shadowsArray,We=ie.state.version,Ne=pe.getParameters(P,ie.state,Ie,Y,ae,w.state.lightProbeGridArray),Be=pe.getProgramCacheKey(Ne);let Ke=Z.programs;Z.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?Y.environment:null,Z.fog=Y.fog;const ot=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;Z.envMap=F.get(P.envMap||Z.environment,ot),Z.envMapRotation=Z.environment!==null&&P.envMap===null?Y.environmentRotation:P.envMapRotation,Ke===void 0&&(P.addEventListener("dispose",wt),Ke=new Map,Z.programs=Ke,Z.programVariants=new Map);let bt=Ke.get(Be);if(bt!==void 0){if(Z.currentProgram===bt&&Z.lightsStateVersion===We)return ds(P,Ne),bt}else Ne.uniforms=pe.getUniforms(P),L!==null&&P.isNodeMaterial&&L.build(P,ae,Ne),P.onBeforeCompile(Ne,E),bt=pe.acquireProgram(Ne,Be),Ke.set(Be,bt),Z.uniforms=Ne.uniforms;const Xe=Z.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Xe.clippingPlanes=me.uniform),ds(P,Ne),Z.needsLights=kn(P),Z.lightsStateVersion=We,Z.needsLights&&(Xe.ambientLightColor.value=ie.state.ambient,Xe.lightProbe.value=ie.state.probe,Xe.sunLights.value=ie.state.sun,Xe.sunLightShadows.value=ie.state.sunShadow,Xe.directionalLights.value=ie.state.directional,Xe.directionalLightShadows.value=ie.state.directionalShadow,Xe.spotLights.value=ie.state.spot,Xe.spotLightShadows.value=ie.state.spotShadow,Xe.rectAreaLights.value=ie.state.rectArea,Xe.ltc_1.value=ie.state.rectAreaLTC1,Xe.ltc_2.value=ie.state.rectAreaLTC2,Xe.pointLights.value=ie.state.point,Xe.pointLightShadows.value=ie.state.pointShadow,Xe.hemisphereLights.value=ie.state.hemi,Xe.sunShadowMatrix.value=ie.state.sunShadowMatrix,Xe.sunShadowCascade.value=ie.state.sunShadowCascade,Xe.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,Xe.spotLightMatrix.value=ie.state.spotLightMatrix,Xe.spotLightMap.value=ie.state.spotLightMap,Xe.pointShadowMatrix.value=ie.state.pointShadowMatrix),Z.numLightProbeGrids=ft(w.state.lightProbeGridArray),Z.currentProgram=bt,Z.uniformsList=null,bt}function Li(P,Y,ae,Z,ie){const Ie=De.get(P),We=Ie.currentProgram.id+","+Z+","+ie;let Ne=Ie.programVariants.get(We);return Ne===void 0?(Ne=bn(P,Y,ae),Ie.programVariants.set(We,Ne)):(Ie.currentProgram=Ne,Ie.uniformsList=null,Ie.outputColorSpace=Z,Ie.toneMapping=ie),Ne}function gi(P){if(P.uniformsList===null){const Y=P.currentProgram.getUniforms();P.uniformsList=eo.seqWithValue(Y.seq,P.uniforms)}return P.uniformsList}function ds(P,Y){const ae=De.get(P);ae.outputColorSpace=Y.outputColorSpace,ae.batching=Y.batching,ae.batchingColor=Y.batchingColor,ae.instancing=Y.instancing,ae.instancingColor=Y.instancingColor,ae.instancingMorph=Y.instancingMorph,ae.skinning=Y.skinning,ae.morphTargets=Y.morphTargets,ae.morphNormals=Y.morphNormals,ae.morphColors=Y.morphColors,ae.morphTargetsCount=Y.morphTargetsCount,ae.numClippingPlanes=Y.numClippingPlanes,ae.numIntersection=Y.numClipIntersection,ae.vertexAlphas=Y.vertexAlphas,ae.vertexTangents=Y.vertexTangents,ae.toneMapping=Y.toneMapping}function mr(P,Y,ae,Z,ie){Y.isScene!==!0&&(Y=Q),Ve.resetTextureUnits();const Ie=Y.fog,We=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?Y.environment:null,Ne=O===null?E.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:gt.workingColorSpace,Be=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Ke=F.get(Z.envMap||We,Be),ot=Z.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,bt=!!ae.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Xe=!!ae.morphAttributes.position,xt=!!ae.morphAttributes.normal,jt=!!ae.morphAttributes.color;let Ft=Hi;Z.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Ft=E.toneMapping);const Lt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,xn=Lt!==void 0?Lt.length:0,je=De.get(Z),Sn=w.state.lights;if(Me===!0&&(Fe===!0||P!==N)){const Ht=P===N&&Z.id===C;me.setState(Z,P,Ht)}let Et=!1,ps=!1;Z.version===je.__version?je.needsLights&&je.lightsStateVersion!==Sn.state.version||ie.isBatchedMesh&&je.batching===!1||!ie.isBatchedMesh&&je.batching===!0||ie.isBatchedMesh&&je.batchingColor===!0&&ie._colorsTexture===null||ie.isBatchedMesh&&je.batchingColor===!1&&ie._colorsTexture!==null||ie.isInstancedMesh&&je.instancing===!1||!ie.isInstancedMesh&&je.instancing===!0||ie.isSkinnedMesh&&je.skinning===!1||!ie.isSkinnedMesh&&je.skinning===!0||ie.isInstancedMesh&&je.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&je.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&je.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&je.instancingMorph===!1&&ie.morphTexture!==null||je.envMap!==Ke||Z.fog===!0&&je.fog!==Ie||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==me.numPlanes||je.numIntersection!==me.numIntersection)||je.vertexAlphas!==ot||je.vertexTangents!==bt||je.morphTargets!==Xe||je.morphNormals!==xt||je.morphColors!==jt||je.morphTargetsCount!==xn||je.numLightProbeGrids!==ft(w.state.lightProbeGridArray)?Et=!0:(je.outputColorSpace!==Ne||je.toneMapping!==Ft)&&(ps=!0):(Et=!0,je.__version=Z.version);let vn=je.currentProgram;(Et===!0||ps===!0)&&(vn=ps===!0?Li(Z,Y,ie,Ne,Ft):bn(Z,Y,ie),L&&Z.isNodeMaterial&&L.onUpdateProgram(Z,vn,je));let pa=!1,ji=!1,ms=!1;const St=vn.getUniforms(),dn=je.uniforms;if(be.useProgram(vn.program)&&(pa=!0,ji=!0,ms=!0),Z.id!==C&&(C=Z.id,ji=!0),pa||N!==P){be.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),St.setValue(U,"projectionMatrix",P.projectionMatrix),St.setValue(U,"viewMatrix",P.matrixWorldInverse);const cn=St.map.cameraPosition;cn!==void 0&&cn.setValue(U,tt.setFromMatrixPosition(P.matrixWorld)),Ze.logarithmicDepthBuffer&&St.setValue(U,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&St.setValue(U,"isOrthographic",P.isOrthographicCamera===!0),N!==P&&(N=P,ji=!0,ms=!0)}if(je.needsLights&&(Sn.state.sunShadowMap.length>0&&St.setValue(U,"sunShadowMap",Sn.state.sunShadowMap,Ve),Sn.state.directionalShadowMap.length>0&&St.setValue(U,"directionalShadowMap",Sn.state.directionalShadowMap,Ve),Sn.state.spotShadowMap.length>0&&St.setValue(U,"spotShadowMap",Sn.state.spotShadowMap,Ve),Sn.state.pointShadowMap.length>0&&St.setValue(U,"pointShadowMap",Sn.state.pointShadowMap,Ve)),ie.isSkinnedMesh){St.setOptional(U,ie,"bindMatrix"),St.setOptional(U,ie,"bindMatrixInverse");const Ht=ie.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),St.setValue(U,"boneTexture",Ht.boneTexture,Ve))}ie.isBatchedMesh&&(St.setOptional(U,ie,"batchingTexture"),St.setValue(U,"batchingTexture",ie._matricesTexture,Ve),St.setOptional(U,ie,"batchingIdTexture"),St.setValue(U,"batchingIdTexture",ie._indirectTexture,Ve),St.setOptional(U,ie,"batchingColorTexture"),ie._colorsTexture!==null&&St.setValue(U,"batchingColorTexture",ie._colorsTexture,Ve));const ni=ae.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&ge.update(ie,ae,vn),(ji||je.receiveShadow!==ie.receiveShadow)&&(je.receiveShadow=ie.receiveShadow,St.setValue(U,"receiveShadow",ie.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&Y.environment!==null&&(dn.envMapIntensity.value=Y.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=ex()),ji){if(St.setValue(U,"toneMappingExposure",E.toneMappingExposure),je.needsLights&&Wn(dn,ms),Ie&&Z.fog===!0&&we.refreshFogUniforms(dn,Ie),we.refreshMaterialUniforms(dn,Z,q,V,w.state.transmissionRenderTarget[P.id]),je.needsLights&&je.numLightProbeGrids>0){const Ht=b;let cn=0;for(const Di of w.state.lightProbeGridArray)Di.texture!==null&&(Ht.textures[cn]=Di.texture,Ht.min[cn]=Di.boundingBox.min,Ht.max[cn]=Di.boundingBox.max,Ht.resolution[cn]=Di.resolution,cn++);for(const Di in Ht)Ht[Di].length=cn;dn.probesSH.value=Ht.textures,dn.probesMin.value=Ht.min,dn.probesMax.value=Ht.max,dn.probesResolution.value=Ht.resolution}eo.upload(U,gi(je),dn,Ve)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(eo.upload(U,gi(je),dn,Ve),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&St.setValue(U,"center",ie.center),St.setValue(U,"modelViewMatrix",ie.modelViewMatrix),St.setValue(U,"normalMatrix",ie.normalMatrix),St.setValue(U,"modelMatrix",ie.matrixWorld),Z.uniformsGroups!==void 0){const Ht=Z.uniformsGroups;for(let cn=0,Di=Ht.length;cn<Di;cn++){const Zl=Ht[cn];Je.update(Zl,vn),Je.bind(Zl,vn)}}return vn}function Wn(P,Y){P.ambientLightColor.needsUpdate=Y,P.lightProbe.needsUpdate=Y,P.sunLights.needsUpdate=Y,P.sunLightShadows.needsUpdate=Y,P.directionalLights.needsUpdate=Y,P.directionalLightShadows.needsUpdate=Y,P.pointLights.needsUpdate=Y,P.pointLightShadows.needsUpdate=Y,P.spotLights.needsUpdate=Y,P.spotLightShadows.needsUpdate=Y,P.rectAreaLights.needsUpdate=Y,P.hemisphereLights.needsUpdate=Y}function kn(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(P,Y,ae){const Z=De.get(P);Z.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),De.get(P.texture).__webglTexture=Y,De.get(P.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:ae,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,Y){const ae=De.get(P);ae.__webglFramebuffer=Y,ae.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(P,Y=0,ae=0){O=P,I=Y,G=ae;let Z=null,ie=!1,Ie=!1;if(P){const Ne=De.get(P);if(Ne.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(U.FRAMEBUFFER,Ne.__webglFramebuffer),z.copy(P.viewport),W.copy(P.scissor),ee=P.scissorTest,be.viewport(z),be.scissor(W),be.setScissorTest(ee),C=-1;return}else if(Ne.__webglFramebuffer===void 0)Ve.setupRenderTarget(P);else if(Ne.__hasExternalTextures)Ve.rebindTextures(P,De.get(P.texture).__webglTexture,De.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const ot=P.depthTexture;if(Ne.__boundDepthTexture!==ot){if(ot!==null&&De.has(ot)&&(P.width!==ot.image.width||P.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(P)}}const Be=P.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Ie=!0);const Ke=De.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ke[Y])?Z=Ke[Y][ae]:Z=Ke[Y],ie=!0):P.samples>0&&Ve.useMultisampledRTT(P)===!1?Z=De.get(P).__webglMultisampledFramebuffer:Array.isArray(Ke)?Z=Ke[ae]:Z=Ke,z.copy(P.viewport),W.copy(P.scissor),ee=P.scissorTest}else z.copy(se).multiplyScalar(q).floor(),W.copy(xe).multiplyScalar(q).floor(),ee=qe;if(ae!==0&&(Z=H),be.bindFramebuffer(U.FRAMEBUFFER,Z)&&be.drawBuffers(P,Z),be.viewport(z),be.scissor(W),be.setScissorTest(ee),ie){const Ne=De.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ne.__webglTexture,ae)}else if(Ie){const Ne=Y;for(let Be=0;Be<P.textures.length;Be++){const Ke=De.get(P.textures[Be]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Be,Ke.__webglTexture,ae,Ne)}}else if(P!==null&&ae!==0){const Ne=De.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ne.__webglTexture,ae)}C=-1};function un(P){const Y=De.get(P);return(Y.__readFormat!==P.format||Y.__readType!==P.type)&&(Y.__readFormat=P.format,Y.__readType=P.type,Y.__formatReadable=Ze.textureFormatReadable(P.format),Y.__typeReadable=Ze.textureTypeReadable(P.type)),Y}this.readRenderTargetPixels=function(P,Y,ae,Z,ie,Ie,We,Ne=0){if(!(P&&P.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=De.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&We!==void 0&&(Be=Be[We],Array.isArray(Be)&&(Be=Be[0])),Be){be.bindFramebuffer(U.FRAMEBUFFER,Be);try{const Ke=P.textures[Ne],ot=Ke.format,bt=Ke.type;P.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ne);const Xe=un(Ke);if(Xe.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xe.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=P.width-Z&&ae>=0&&ae<=P.height-ie&&U.readPixels(Y,ae,Z,ie,Ee.convert(ot),Ee.convert(bt),Ie)}finally{const Ke=O!==null?De.get(O).__webglFramebuffer:null;be.bindFramebuffer(U.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(P,Y,ae,Z,ie,Ie,We,Ne=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=De.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&We!==void 0&&(Be=Be[We],Array.isArray(Be)&&(Be=Be[0])),Be)if(Y>=0&&Y<=P.width-Z&&ae>=0&&ae<=P.height-ie){be.bindFramebuffer(U.FRAMEBUFFER,Be);const Ke=P.textures[Ne],ot=Ke.format,bt=Ke.type;P.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ne);const Xe=un(Ke);if(Xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const xt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,xt),U.bufferData(U.PIXEL_PACK_BUFFER,Ie.byteLength,U.STREAM_READ),U.readPixels(Y,ae,Z,ie,Ee.convert(ot),Ee.convert(bt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);const jt=O!==null?De.get(O).__webglFramebuffer:null;be.bindFramebuffer(U.FRAMEBUFFER,jt);const Ft=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await sp(U,Ft,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,xt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Ie),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(xt),U.deleteSync(Ft),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,Y=null,ae=0){const Z=Math.pow(2,-ae),ie=Math.floor(P.image.width*Z),Ie=Math.floor(P.image.height*Z),We=Y!==null?Y.x:0,Ne=Y!==null?Y.y:0;Ve.setTexture2D(P,0),U.copyTexSubImage2D(U.TEXTURE_2D,ae,0,0,We,Ne,ie,Ie),be.unbindTexture()},this.copyTextureToTexture=function(P,Y,ae=null,Z=null,ie=0,Ie=0){let We,Ne,Be,Ke,ot,bt,Xe,xt,jt;const Ft=P.isCompressedTexture?P.mipmaps[Ie]:P.image;if(ae!==null)We=ae.max.x-ae.min.x,Ne=ae.max.y-ae.min.y,Be=ae.isBox3?ae.max.z-ae.min.z:1,Ke=ae.min.x,ot=ae.min.y,bt=ae.isBox3?ae.min.z:0;else{const St=Math.pow(2,-ie);We=Math.floor(Ft.width*St),Ne=Math.floor(Ft.height*St),P.isDataArrayTexture?Be=Ft.depth:P.isData3DTexture?Be=Math.floor(Ft.depth*St):Be=1,Ke=0,ot=0,bt=0}Z!==null?(Xe=Z.x,xt=Z.y,jt=Z.z):(Xe=0,xt=0,jt=0);const Lt=Ee.convert(Y.format),xn=Ee.convert(Y.type);let je;Y.isData3DTexture?(Ve.setTexture3D(Y,0),je=U.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Ve.setTexture2DArray(Y,0),je=U.TEXTURE_2D_ARRAY):(Ve.setTexture2D(Y,0),je=U.TEXTURE_2D),be.activeTexture(U.TEXTURE0),be.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,Y.flipY),be.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),be.pixelStorei(U.UNPACK_ALIGNMENT,Y.unpackAlignment);const Sn=be.getParameter(U.UNPACK_ROW_LENGTH),Et=be.getParameter(U.UNPACK_IMAGE_HEIGHT),ps=be.getParameter(U.UNPACK_SKIP_PIXELS),vn=be.getParameter(U.UNPACK_SKIP_ROWS),pa=be.getParameter(U.UNPACK_SKIP_IMAGES);be.pixelStorei(U.UNPACK_ROW_LENGTH,Ft.width),be.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ft.height),be.pixelStorei(U.UNPACK_SKIP_PIXELS,Ke),be.pixelStorei(U.UNPACK_SKIP_ROWS,ot),be.pixelStorei(U.UNPACK_SKIP_IMAGES,bt);const ji=P.isDataArrayTexture||P.isData3DTexture,ms=Y.isDataArrayTexture||Y.isData3DTexture;if(P.isDepthTexture){const St=De.get(P),dn=De.get(Y),ni=De.get(St.__renderTarget),Ht=De.get(dn.__renderTarget);be.bindFramebuffer(U.READ_FRAMEBUFFER,ni.__webglFramebuffer),be.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let cn=0;cn<Be;cn++)ji&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,De.get(P).__webglTexture,ie,bt+cn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,De.get(Y).__webglTexture,Ie,jt+cn)),U.blitFramebuffer(Ke,ot,Ke+We,ot+Ne,Xe,xt,Xe+We,xt+Ne,U.DEPTH_BUFFER_BIT,U.NEAREST);be.bindFramebuffer(U.READ_FRAMEBUFFER,null),be.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(ie!==0||P.isRenderTargetTexture||De.has(P)){const St=De.get(P),dn=De.get(Y);be.bindFramebuffer(U.READ_FRAMEBUFFER,D),be.bindFramebuffer(U.DRAW_FRAMEBUFFER,j);for(let ni=0;ni<Be;ni++)ji?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,St.__webglTexture,ie,bt+ni):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,St.__webglTexture,ie),ms?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,dn.__webglTexture,Ie,jt+ni):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,dn.__webglTexture,Ie),ie!==0?U.blitFramebuffer(Ke,ot,Ke+We,ot+Ne,Xe,xt,Xe+We,xt+Ne,U.COLOR_BUFFER_BIT,U.NEAREST):ms?U.copyTexSubImage3D(je,Ie,Xe,xt,jt+ni,Ke,ot,We,Ne):U.copyTexSubImage2D(je,Ie,Xe,xt,Ke,ot,We,Ne);be.bindFramebuffer(U.READ_FRAMEBUFFER,null),be.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ms?P.isDataTexture||P.isData3DTexture?U.texSubImage3D(je,Ie,Xe,xt,jt,We,Ne,Be,Lt,xn,Ft.data):Y.isCompressedArrayTexture?U.compressedTexSubImage3D(je,Ie,Xe,xt,jt,We,Ne,Be,Lt,Ft.data):U.texSubImage3D(je,Ie,Xe,xt,jt,We,Ne,Be,Lt,xn,Ft):P.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Ie,Xe,xt,We,Ne,Lt,xn,Ft.data):P.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Ie,Xe,xt,Ft.width,Ft.height,Lt,Ft.data):U.texSubImage2D(U.TEXTURE_2D,Ie,Xe,xt,We,Ne,Lt,xn,Ft);be.pixelStorei(U.UNPACK_ROW_LENGTH,Sn),be.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Et),be.pixelStorei(U.UNPACK_SKIP_PIXELS,ps),be.pixelStorei(U.UNPACK_SKIP_ROWS,vn),be.pixelStorei(U.UNPACK_SKIP_IMAGES,pa),Ie===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&U.generateMipmap(je),be.unbindTexture()},this.initRenderTarget=function(P){De.get(P).__webglFramebuffer===void 0&&Ve.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Ve.setTextureCube(P,0):P.isData3DTexture?Ve.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Ve.setTexture2DArray(P,0):Ve.setTexture2D(P,0),be.unbindTexture()},this.resetState=function(){I=0,G=0,O=null,be.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}}var Vn=Uint8Array,Ys=Uint16Array,nx=Int32Array,$u=new Vn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Qu=new Vn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),ix=new Vn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),ed=function(s,e){for(var t=new Ys(31),n=0;n<31;++n)t[n]=e+=1<<s[n-1];for(var i=new nx(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)i[r]=r-t[n]<<5|n;return{b:t,r:i}},td=ed($u,2),nd=td.b,sx=td.r;nd[28]=258,sx[258]=28;var rx=ed(Qu,0),ax=rx.b,ul=new Ys(32768);for(var Ot=0;Ot<32768;++Ot){var Qi=(Ot&43690)>>1|(Ot&21845)<<1;Qi=(Qi&52428)>>2|(Qi&13107)<<2,Qi=(Qi&61680)>>4|(Qi&3855)<<4,ul[Ot]=((Qi&65280)>>8|(Qi&255)<<8)>>1}var Vr=(function(s,e,t){for(var n=s.length,i=0,r=new Ys(e);i<n;++i)s[i]&&++r[s[i]-1];var a=new Ys(e);for(i=1;i<e;++i)a[i]=a[i-1]+r[i-1]<<1;var o;if(t){o=new Ys(1<<e);var c=15-e;for(i=0;i<n;++i)if(s[i])for(var l=i<<4|s[i],h=e-s[i],f=a[s[i]-1]++<<h,d=f|(1<<h)-1;f<=d;++f)o[ul[f]>>c]=l}else for(o=new Ys(n),i=0;i<n;++i)s[i]&&(o[i]=ul[a[s[i]-1]++]>>15-s[i]);return o}),da=new Vn(288);for(var Ot=0;Ot<144;++Ot)da[Ot]=8;for(var Ot=144;Ot<256;++Ot)da[Ot]=9;for(var Ot=256;Ot<280;++Ot)da[Ot]=7;for(var Ot=280;Ot<288;++Ot)da[Ot]=8;var id=new Vn(32);for(var Ot=0;Ot<32;++Ot)id[Ot]=5;var ox=Vr(da,9,1),cx=Vr(id,5,1),lc=function(s){for(var e=s[0],t=1;t<s.length;++t)s[t]>e&&(e=s[t]);return e},ai=function(s,e,t){var n=e/8|0;return(s[n]|s[n+1]<<8)>>(e&7)&t},hc=function(s,e){var t=e/8|0;return(s[t]|s[t+1]<<8|s[t+2]<<16)>>(e&7)},lx=function(s){return(s+7)/8|0},hx=function(s,e,t){return(t==null||t>s.length)&&(t=s.length),new Vn(s.subarray(e,t))},fx=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],ci=function(s,e,t){var n=new Error(e||fx[s]);if(n.code=s,Error.captureStackTrace&&Error.captureStackTrace(n,ci),!t)throw n;return n},ux=function(s,e,t,n){var i=s.length,r=0;if(!i||e.f&&!e.l)return t||new Vn(0);var a=!t,o=a||e.i!=2,c=e.i;a&&(t=new Vn(i*3));var l=function(se){var xe=t.length;if(se>xe){var qe=new Vn(Math.max(xe*2,se));qe.set(t),t=qe}},h=e.f||0,f=e.p||0,d=e.b||0,u=e.l,g=e.d,_=e.m,p=e.n,m=i*8;do{if(!u){h=ai(s,f,1);var x=ai(s,f+1,3);if(f+=3,x)if(x==1)u=ox,g=cx,_=9,p=5;else if(x==2){var w=ai(s,f,31)+257,v=ai(s,f+10,15)+4,y=w+ai(s,f+5,31)+1;f+=14;for(var R=new Vn(y),E=new Vn(19),T=0;T<v;++T)E[ix[T]]=ai(s,f+T*3,7);f+=v*3;for(var L=lc(E),H=(1<<L)-1,D=Vr(E,L,1),T=0;T<y;){var j=D[ai(s,f,H)];f+=j&15;var M=j>>4;if(M<16)R[T++]=M;else{var I=0,G=0;for(M==16?(G=3+ai(s,f,3),f+=2,I=R[T-1]):M==17?(G=3+ai(s,f,7),f+=3):M==18&&(G=11+ai(s,f,127),f+=7);G--;)R[T++]=I}}var O=R.subarray(0,w),C=R.subarray(w);_=lc(O),p=lc(C),u=Vr(O,_,1),g=Vr(C,p,1)}else ci(1);else{var M=lx(f)+4,b=s[M-4]|s[M-3]<<8,S=M+b;if(S>i){c&&ci(0);break}o&&l(d+b),t.set(s.subarray(M,S),d),e.b=d+=b,e.p=f=S*8,e.f=h;continue}if(f>m){c&&ci(0);break}}o&&l(d+131072);for(var N=(1<<_)-1,z=(1<<p)-1,W=f;;W=f){var I=u[hc(s,f)&N],ee=I>>4;if(f+=I&15,f>m){c&&ci(0);break}if(I||ci(2),ee<256)t[d++]=ee;else if(ee==256){W=f,u=null;break}else{var K=ee-254;if(ee>264){var T=ee-257,$=$u[T];K=ai(s,f,(1<<$)-1)+nd[T],f+=$}var k=g[hc(s,f)&z],V=k>>4;k||ci(3),f+=k&15;var C=ax[V];if(V>3){var $=Qu[V];C+=hc(s,f)&(1<<$)-1,f+=$}if(f>m){c&&ci(0);break}o&&l(d+131072);var q=d+K;if(d<C){var te=r-C,fe=Math.min(C,q);for(te+d<0&&ci(3);d<fe;++d)t[d]=n[te+d]}for(;d<q;++d)t[d]=t[d-C]}}e.l=u,e.p=W,e.b=d,e.f=h,u&&(h=1,e.m=_,e.d=g,e.n=p)}while(!h);return d!=t.length&&a?hx(t,0,d):t.subarray(0,d)},dx=new Vn(0),px=function(s){(s[0]!=31||s[1]!=139||s[2]!=8)&&ci(6,"invalid gzip data");var e=s[3],t=10;e&4&&(t+=(s[10]|s[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!s[t++]);return t+(e&2)},mx=function(s){var e=s.length;return(s[e-4]|s[e-3]<<8|s[e-2]<<16|s[e-1]<<24)>>>0};function gx(s,e){var t=px(s);return t+8>s.length&&ci(6,"invalid gzip data"),ux(s.subarray(t,-8),{i:2},new Vn(mx(s)),e)}var bx=typeof TextDecoder<"u"&&new TextDecoder,xx=0;try{bx.decode(dx,{stream:!0}),xx=1}catch{}function yf(s,e){if(e===qd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===il||e===iu){let t=s.getIndex();if(t===null){const r=[],a=s.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===il)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function vx(s){const e=new Map,t=new Map,n=s.clone();return sd(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function sd(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)sd(s.children[n],e.children[n],t)}class _x extends dr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ex(t)}),this.register(function(t){return new Tx(t)}),this.register(function(t){return new Ax(t)}),this.register(function(t){return new Ux(t)}),this.register(function(t){return new kx(t)}),this.register(function(t){return new Ox(t)}),this.register(function(t){return new Px(t)}),this.register(function(t){return new Cx(t)}),this.register(function(t){return new Lx(t)}),this.register(function(t){return new Dx(t)}),this.register(function(t){return new wx(t)}),this.register(function(t){return new Nx(t)}),this.register(function(t){return new Rx(t)}),this.register(function(t){return new Fx(t)}),this.register(function(t){return new Ix(t)}),this.register(function(t){return new yx(t)}),this.register(function(t){return new Sf(t,pt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Sf(t,pt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new zx(t)})}load(e,t,n,i){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=Hr.extractUrlBase(e);a=Hr.resolveURL(l,this.path)}else a=Hr.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new ku(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===rd){try{a[pt.KHR_BINARY_GLTF]=new Bx(e)}catch(f){i&&i(f);return}r=JSON.parse(a[pt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new Qx(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const f=this.pluginCallbacks[h](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const f=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(f){case pt.KHR_MATERIALS_UNLIT:a[f]=new Sx;break;case pt.KHR_DRACO_MESH_COMPRESSION:a[f]=new Gx(r,this.dracoLoader);break;case pt.KHR_TEXTURE_TRANSFORM:a[f]=new Hx;break;case pt.KHR_MESH_QUANTIZATION:a[f]=new Vx;break;default:d.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function Mx(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Wt(s,e,t){const n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const pt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class yx{constructor(e){this.parser=e,this.name=pt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const h=new st(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Fn);const f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ll(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new xo(h),l.distance=f;break;case"spot":l=new Bu(h),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),_i(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}}class Sx{constructor(){this.name=pt.KHR_MATERIALS_UNLIT}getMaterialType(){return cs}extendParams(e,t,n){const i=[];e.color=new st(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Fn),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Zt))}return Promise.all(i)}}class wx{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=Wt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class Ex{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Pe(r,r)}return Promise.all(i)}}class Tx{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}}class Ax{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const n=Wt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class Rx{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}}class Px{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(t.sheenColor=new st(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Fn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Zt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}}class Cx{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}}class Lx{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new st().setRGB(r[0],r[1],r[2],Fn),Promise.all(i)}}class Dx{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IOR}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const n=Wt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class Nx{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new st().setRGB(r[0],r[1],r[2],Fn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Zt)),Promise.all(i)}}class Ix{constructor(e){this.parser=e,this.name=pt.EXT_MATERIALS_BUMP}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}}class Fx{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}}class Ux{constructor(e){this.parser=e,this.name=pt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class kx{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}}class Ox{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}}class Sf{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const c=i.byteOffset||0,l=i.byteLength||0,h=i.count,f=i.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,f,d,i.mode,i.filter).then(function(u){return u.buffer}):a.ready.then(function(){const u=new ArrayBuffer(h*f);return a.decodeGltfBuffer(new Uint8Array(u),h,f,d,i.mode,i.filter),u})})}else return null}}class zx{constructor(e){this.name=pt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==Jn.TRIANGLES&&l.mode!==Jn.TRIANGLE_STRIP&&l.mode!==Jn.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],c={};for(const l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const h=l.pop(),f=h.isGroup?h.children:[h],d=l[0].count,u=[];for(const g of f){const _=new et,p=new J,m=new fn,x=new J(1,1,1),M=new qp(g.geometry,g.material,d);for(let S=0;S<d;S++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,S),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,S),c.SCALE&&x.fromBufferAttribute(c.SCALE,S),M.setMatrixAt(S,_.compose(p,m,x));let b=null;for(const S in c)if(S==="_COLOR_0"){const w=c[S];M.instanceColor=new uo(w.array,w.itemSize,w.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(b===null){const v=M.geometry;b=new Ut,b.name=v.name;for(const y in v.attributes)b.setAttribute(y,v.attributes[y]);for(const y in v.morphAttributes)b.morphAttributes[y]=v.morphAttributes[y];v.index!==null&&b.setIndex(v.index),b.morphTargetsRelative=v.morphTargetsRelative;for(const y of v.groups)b.addGroup(y.start,y.count,y.materialIndex);v.boundingBox!==null&&(b.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(b.boundingSphere=v.boundingSphere.clone()),b.drawRange.start=v.drawRange.start,b.drawRange.count=v.drawRange.count,b.userData=Object.assign({},v.userData),M.geometry=b}const w=c[S];b.setAttribute(S,new uo(w.array,w.itemSize,w.normalized))}Bt.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),u.push(M)}return h.isGroup?(h.clear(),h.add(...u),h):u[0]}))}}const rd="glTF",Er=12,wf={JSON:1313821514,BIN:5130562};class Bx{constructor(e){this.name=pt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Er),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==rd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Er,r=new DataView(e,Er);let a=0;for(;a<i;){const o=r.getUint32(a,!0);a+=4;const c=r.getUint32(a,!0);if(a+=4,c===wf.JSON){const l=new Uint8Array(e,Er+a,o);this.content=n.decode(l)}else if(c===wf.BIN){const l=Er+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Gx{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=pt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(const h in a){const f=dl[h]||h.toLowerCase();o[f]=a[h]}for(const h in e.attributes){const f=dl[h]||h.toLowerCase();if(a[h]!==void 0){const d=n.accessors[e.attributes[h]],u=tr[d.componentType];l[f]=u.name,c[f]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(f,d){i.decodeDracoFile(h,function(u){for(const g in u.attributes){const _=u.attributes[g],p=c[g];p!==void 0&&(_.normalized=p)}f(u)},o,l,Fn,d)})})}}class Hx{constructor(){this.name=pt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class Vx{constructor(){this.name=pt.KHR_MESH_QUANTIZATION}}class ad extends hr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=i-t,f=(n-t)/h,d=f*f,u=d*f,g=e*l,_=g-l,p=-2*u+3*d,m=u-d,x=1-p,M=m-d+f;for(let b=0;b!==o;b++){const S=a[_+b+o],w=a[_+b+c]*h,v=a[g+b+o],y=a[g+b]*h;r[b]=x*S+M*w+p*v+m*y}return r}}const Wx=new fn;class qx extends ad{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return Wx.fromArray(r).normalize().toArray(r),r}}const Jn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},tr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ef={9728:Qt,9729:Jt,9984:Yf,9985:Ja,9986:Lr,9987:Ei},Tf={33071:wi,33648:ao,10497:Ts},fc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},dl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},es={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Xx={CUBICSPLINE:void 0,LINEAR:Jr,STEP:Kr},uc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function jx(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new lr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:hs})),s.DefaultMaterial}function _s(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function _i(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Kx(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){const f=e[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){const f=e[l];if(n){const d=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):s.attributes.position;a.push(d)}if(i){const d=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):s.attributes.normal;o.push(d)}if(r){const d=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){const h=l[0],f=l[1],d=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=f),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Jx(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Yx(s){let e;const t=s.extensions&&s.extensions[pt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+dc(t.attributes):e=s.indices+":"+dc(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+dc(s.targets[n]);return e}function dc(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function pl(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Zx(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const $x=new et;class Qx{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Mx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?(this.textureLoader=new Ou(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Z0(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ku(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return _s(r,o,i),_i(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(a,o)=>{const c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(const[l,h]of a.children.entries())r(h,o.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[pt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,a){n.load(Hr.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const a=fc[i.type],o=tr[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new nn(l,a,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],c=fc[i.type],l=tr[i.componentType],h=l.BYTES_PER_ELEMENT,f=h*c,d=i.byteOffset||0,u=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let _,p;if(u&&u!==f){const m=Math.floor(d/u),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let M=t.cache.get(x);M||(_=new l(o,m*u,i.count*u/h),M=new Up(_,u/h),t.cache.add(x,M)),p=new Fl(M,c,d%u/h,g)}else o===null?_=new l(i.count*c):_=new l(o,d,i.count*c),p=new nn(_,c,g);if(i.sparse!==void 0){const m=fc.SCALAR,x=tr[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,b=i.sparse.values.byteOffset||0,S=new x(a[1],M,i.sparse.count*m),w=new l(a[2],b,i.sparse.count*c);o!==null&&(p=new nn(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let v=0,y=S.length;v<y;v++){const R=S[v];if(p.setX(R,w[v*c]),c>=2&&p.setY(R,w[v*c+1]),c>=3&&p.setZ(R,w[v*c+2]),c>=4&&p.setW(R,w[v*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const i=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Ef[d.magFilter]||Jt,h.minFilter=Ef[d.minFilter]||Ei,h.wrapS=Tf[d.wrapS]||Ts,h.wrapT=Tf[d.wrapT]||Ts,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Qt&&h.minFilter!==Jt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const a=i.images[e],o=self.URL||self.webkitURL;let c=a.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(u,g){t.parse(d,u,g)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(d){l=!0;const u=new Blob([d],{type:a.mimeType});return c=o.createObjectURL(u),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(d){return new Promise(function(u,g){let _=u;t.isImageBitmapLoader===!0&&(_=function(p){const m=new tn(p);m.needsUpdate=!0,u(m)}),t.load(Hr.resolveURL(d,r.path),_,void 0,g)})})}const f=h.then(function(d){return l===!0&&o.revokeObjectURL(c),_i(d,a),d.userData.mimeType=a.mimeType||Zx(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=f,f}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[pt.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[pt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=r.associations.get(a);a=r.extensions[pt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new vu,Ai.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new bu,Ai.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return lr}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let a;const o={},c=r.extensions||{},l=[];if(c[pt.KHR_MATERIALS_UNLIT]){const f=i[pt.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),l.push(f.extendParams(o,r,t))}else{const f=r.pbrMetallicRoughness||{};if(o.color=new st(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){const d=f.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Fn),o.opacity=d[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",f.baseColorTexture,Zt)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=mn);const h=r.alphaMode||uc.OPAQUE;if(h===uc.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===uc.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==cs&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Pe(1,1),r.normalTexture.scale!==void 0)){const f=r.normalTexture.scale;o.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&a!==cs&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==cs){const f=r.emissiveFactor;o.emissive=new st().setRGB(f[0],f[1],f[2],Fn)}return r.emissiveTexture!==void 0&&a!==cs&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Zt)),Promise.all(l).then(function(){const f=new a(o);return r.name&&(f.name=r.name),_i(f,r),t.associations.set(f,{materials:e}),r.extensions&&_s(i,f,r),f})}createUniqueName(e){const t=Rt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[pt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Af(c,o,t)})}const a=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],h=Yx(l),f=i[h];if(f)a.push(f.promise);else{let d;l.extensions&&l.extensions[pt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Af(new Ut,l,t),l.mode===Jn.TRIANGLE_STRIP?d=d.then(u=>yf(u,iu)):l.mode===Jn.TRIANGLE_FAN&&(d=d.then(u=>yf(u,il))),i[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){const h=a[c].material===void 0?jx(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],f=[];for(let u=0,g=h.length;u<g;u++){const _=h[u],p=a[u];let m;const x=l[u];if(p.mode===Jn.TRIANGLES||p.mode===Jn.TRIANGLE_STRIP||p.mode===Jn.TRIANGLE_FAN||p.mode===void 0){const M=r.isSkinnedMesh===!0,b=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");M&&b===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=M&&b?new Hp(_,x):new sn(_,x),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(p.mode===Jn.LINES)m=new xu(_,x);else if(p.mode===Jn.LINE_STRIP)m=new zl(_,x);else if(p.mode===Jn.LINE_LOOP)m=new jp(_,x);else if(p.mode===Jn.POINTS)m=new _u(_,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&Jx(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),_i(m,r),p.extensions&&_s(i,m,p),t.assignFinalMaterial(m),f.push(m)}for(let u=0,g=f.length;u<g;u++)t.associations.set(f[u],{meshes:e,primitives:u});if(f.length===1)return r.extensions&&_s(i,f[0],r),f[0];const d=new en;r.extensions&&_s(i,d,r),t.associations.set(d,{meshes:e});for(let u=0,g=f.length;u<g;u++)d.add(f[u]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new $t(yo.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ra(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),_i(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),a=i,o=[],c=[];for(let l=0,h=a.length;l<h;l++){const f=a[l];if(f){o.push(f);const d=new et;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new kl(o,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let f=0,d=i.channels.length;f<d;f++){const u=i.channels[f],g=i.samplers[u.sampler],_=u.target,p=_.node,m=i.parameters!==void 0?i.parameters[g.input]:g.input,x=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",x)),l.push(g),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(f){const d=f[0],u=f[1],g=f[2],_=f[3],p=f[4],m=[];for(let M=0,b=d.length;M<b;M++){const S=d[M],w=u[M],v=g[M],y=_[M],R=p[M];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();const E=n._createAnimationTracks(S,w,v,y,R);if(E)for(let T=0;T<E.length;T++)m.push(E[T])}const x=new G0(r,void 0,m);return _i(x,i),x})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){const h=l[0],f=l[1],d=l[2];d!==null&&h.traverse(function(u){u.isSkinnedMesh&&u.bind(d,$x)});for(let u=0,g=f.length;u<g;u++)h.add(f[u]);if(h.userData.pivot!==void 0&&f.length>0){const u=h.userData.pivot,g=f[0];h.pivot=new J().fromArray(u),h.position.x-=u[0],h.position.y-=u[1],h.position.z-=u[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new gu:l.length>1?h=new en:l.length===1?h=l[0]:h=new Bt,h!==l[0])for(let f=0,d=l.length;f<d;f++)h.add(l[f]);if(r.name&&(h.userData.name=r.name,h.name=a),_i(h,r),r.extensions&&_s(n,h,r),r.matrix!==void 0){const f=new et;f.fromArray(r.matrix),h.applyMatrix4(f)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){const f=i.associations.get(h);i.associations.set(h,{...f})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new en;n.name&&(r.name=i.createUniqueName(n.name)),_i(r,n),n.extensions&&_s(t,r,n);const a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,f=c.length;h<f;h++){const d=c[h];d.parent!==null?r.add(vx(d)):r.add(d)}const l=h=>{const f=new Map;for(const[d,u]of i.associations)(d instanceof Ai||d instanceof tn)&&f.set(d,u);return h.traverse(d=>{const u=i.associations.get(d);u!=null&&f.set(d,u)}),f};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const a=[],o=e.name?e.name:e.uuid,c=[];function l(u){u.morphTargetInfluences&&c.push(u.name?u.name:u.uuid)}es[r.path]===es.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(es[r.path]){case es.weights:h=ia;break;case es.rotation:h=sa;break;case es.translation:case es.scale:h=bo;break;default:n.itemSize===1?h=ia:h=bo;break}const f=i.interpolation!==void 0?Xx[i.interpolation]:Jr,d=this._getArrayFromAccessor(n);for(let u=0,g=c.length;u<g;u++){const _=new h(c[u]+"."+es[r.path],t.array,d,f);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=pl(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof sa?qx:ad;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function ev(s,e,t){const n=e.attributes,i=new di;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new J(c[0],c[1],c[2]),new J(l[0],l[1],l[2])),o.normalized){const h=pl(tr[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new J,c=new J;for(let l=0,h=r.length;l<h;l++){const f=r[l];if(f.POSITION!==void 0){const d=t.json.accessors[f.POSITION],u=d.min,g=d.max;if(u!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(u[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(u[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(u[2]),Math.abs(g[2]))),d.normalized){const _=pl(tr[d.componentType]);c.multiplyScalar(_)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;const a=new Pi;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function Af(s,e,t){const n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(const a in n){const o=dl[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){const a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return gt.workingColorSpace!==Fn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${gt.workingColorSpace}" not supported.`),_i(s,e),ev(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Kx(s,e.targets,t):s})}var tv=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(s),r,a=WebAssembly.instantiate(i,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var x=new Uint8Array(m.length),M=0;M<m.length;++M){var b=m.charCodeAt(M);x[M]=b>96?b-97:b>64?b-39:b+4}for(var S=0,M=0;M<m.length;++M)x[S++]=x[M]<60?n[x[M]]:(x[M]-60)*64+x[++M];return x.buffer.slice(0,S)}function c(m,x,M,b,S,w,v){var y=m.exports.sbrk,R=b+3&-4,E=y(R*S),T=y(w.length),L=new Uint8Array(m.exports.memory.buffer);L.set(w,T);var H=x(E,b,S,T,w.length);if(H==0&&v&&v(E,R,S),M.set(L.subarray(E,E+b*S)),y(E-y(0)),H!=0)throw new Error("Malformed buffer data: "+H)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],d=0;function u(m){var x={object:new Worker(m),pending:0,requests:{}};return x.object.onmessage=function(M){var b=M.data;x.pending-=b.count,x.requests[b.id][b.action](b.value),delete x.requests[b.id]},x}function g(m){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+p.name+";"+c.toString()+p.toString(),M=new Blob([x],{type:"text/javascript"}),b=URL.createObjectURL(M),S=f.length;S<m;++S)f[S]=u(b);for(var S=m;S<f.length;++S)f[S].object.postMessage({});f.length=m,URL.revokeObjectURL(b)}function _(m,x,M,b,S){for(var w=f[0],v=1;v<f.length;++v)f[v].pending<w.pending&&(w=f[v]);return new Promise(function(y,R){var E=new Uint8Array(M),T=++d;w.pending+=m,w.requests[T]={resolve:y,reject:R},w.object.postMessage({id:T,count:m,size:x,source:E,mode:b,filter:S},[E.buffer])})}function p(m){var x=m.data;self.ready.then(function(M){if(!x.id)return self.close();try{var b=new Uint8Array(x.count*x.size);c(M,M.exports[x.mode],b,x.count,x.size,x.source,M.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:b},[b.buffer])}catch(S){self.postMessage({id:x.id,count:x.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(m){g(m)},decodeVertexBuffer:function(m,x,M,b,S){c(r,r.exports.meshopt_decodeVertexBuffer,m,x,M,b,r.exports[l[S]])},decodeIndexBuffer:function(m,x,M,b){c(r,r.exports.meshopt_decodeIndexBuffer,m,x,M,b)},decodeIndexSequence:function(m,x,M,b){c(r,r.exports.meshopt_decodeIndexSequence,m,x,M,b)},decodeGltfBuffer:function(m,x,M,b,S,w){c(r,r.exports[h[S]],m,x,M,b,r.exports[l[w]])},decodeGltfBufferAsync:function(m,x,M,b,S){return f.length>0?_(m,x,M,h[b],l[S]):a.then(function(){var w=new Uint8Array(m*x);return c(r,r.exports[h[b]],w,m,x,M,r.exports[l[S]]),w})}}})();const Tr=new J;function Xn(s,e,t,n,i,r){const a=2*Math.PI*i/4,o=Math.max(r-2*i,0),c=Math.PI/4;Tr.copy(e),Tr[n]=0,Tr.normalize();const l=.5*a/(a+o),h=1-Tr.angleTo(s)/c;return Math.sign(Tr[t])===1?h*l:o/(a+o)+l+l*(1-h)}class nr extends Xi{constructor(e=1,t=1,n=1,i=2,r=.1){const a=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new J,l=new J,h=new J(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,g=f.length/6,_=new J,p=.5/a;for(let m=0,x=0;m<f.length;m+=3,x+=2)switch(c.fromArray(f,m),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),f[m+0]=h.x*Math.sign(c.x)+l.x*r,f[m+1]=h.y*Math.sign(c.y)+l.y*r,f[m+2]=h.z*Math.sign(c.z)+l.z*r,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/g)){case 0:_.set(1,0,0),u[x+0]=Xn(_,l,"z","y",r,n),u[x+1]=1-Xn(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),u[x+0]=1-Xn(_,l,"z","y",r,n),u[x+1]=1-Xn(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),u[x+0]=1-Xn(_,l,"x","z",r,e),u[x+1]=Xn(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),u[x+0]=1-Xn(_,l,"x","z",r,e),u[x+1]=1-Xn(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),u[x+0]=1-Xn(_,l,"x","y",r,e),u[x+1]=1-Xn(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),u[x+0]=Xn(_,l,"x","y",r,e),u[x+1]=1-Xn(_,l,"y","x",r,t);break}}static fromJSON(e){return new nr(e.width,e.height,e.depth,e.segments,e.radius)}}function ti(s){return()=>(s^=s<<13,s^=s>>>17,s^=s<<5,(s>>>0)/4294967296)}const nt=Math.PI,Ge=nt/2,ce={tile:2,sign:10,film:12,mirror:13,sky:14,bakelite:18,alloy:19,rubber:20,lens:21,nickel:22,glass:23,paper:24,ink:25,pearl:26,varnish:27,frosted:28},Ti={cream:13157033,blue:6454135,lake:3958374,ink:1844775,rust:7750960,iron:7695971,silver:12500400,red:11220775,green:2444098,black:1382424},He=(s,e,t)=>new J(s,e,t);function nv(s){const e=new en,t=ti(51131),n=[],i=[],r=new Map,a=new Map,o={};let c=new et,l=e,h="hall",f=0;const d=(O,C)=>O+(C-O)*t(),u=O=>O[Math.floor(t()*O.length)],g=new Xi,_=new gn,p=new Map,m=(O=0,C=0,N=0)=>new fn().setFromEuler(new Ri(C,O,N,"YXZ")),x=(O,C,N,z=0,W=0,ee=0)=>new et().compose(He(O,C,N),m(z,W,ee),He(1,1,1));function M(O,C,N,z,W,ee=0,K=0){const $=c;c=c.clone().multiply(x(O,C,N,z,ee,K)),W(),c=$}function b(O,C,N,z,W,ee=0){const K=c,$=l,k=new en;return c.clone().multiply(x(C,N,z,ee)).decompose(k.position,k.quaternion,k.scale),k.userData.origin=k.position.clone(),k.name=O,o[O]=k,l.add(k),l=k,c=new et,W(k),l=$,c=K,k}const S=(O,C,N,z,W,ee)=>new di(He(O-z/2,C-W/2,N-ee/2),He(O+z/2,C+W/2,N+ee/2)).applyMatrix4(c);function w(O,C,N,z,W=""){let ee=S(O,0,C,N,1,z);n.push({x0:ee.min.x,x1:ee.max.x,z0:ee.min.z,z1:ee.max.z,name:W})}function v(O,C,N,z,W,ee,K){let{min:$,max:k}=S(O,C,N,z,W,ee),V=new st(K);i.push([$.x,$.y,$.z,k.x,k.y,k.z,V.r,V.g,V.b])}let y=He(),R=He();function E(O,C,N,z,W,ee,K,$,k=0,V=null,q=null){const te=l===e?k===ce.sky?"sky":k===ce.tile?"ground":h:l.uuid;let fe=a.get(te);fe||(fe={part:l,p:[],n:[],uv:[],style:[],idx:[]},a.set(te,fe));const{p:se,n:xe,uv:qe,style:oe,idx:ve}=fe,Me=se.length/3,Fe=new et().compose(He(C,N,z),V||new fn,He(W,ee,K)).premultiply(c),Ae=new ct().getNormalMatrix(Fe),tt=new st($),B=O.attributes;let Q=0;q!==null&&(r.has(q)||r.set(q,f++),Q=r.get(q));for(let le=0;le<B.position.count;le++){y.fromBufferAttribute(B.position,le).applyMatrix4(Fe),R.fromBufferAttribute(B.normal,le).applyNormalMatrix(Ae),se.push(y.x,y.y,y.z),xe.push(R.x,R.y,R.z),oe.push(tt.r,tt.g,tt.b,k);let re=B.uv.getX(le),U=B.uv.getY(le);q!==null&&(re=(Q%10+.006+re*.988)/10,U=1-(Math.floor(Q/10)+.006+(1-U)*.988)/10),qe.push(re,U)}if(O.index)for(const le of O.index.array)ve.push(Me+le);else for(let le=0;le<B.position.count;le++)ve.push(Me+le)}function T(O,C,N,z,W,ee,K,$=0,k=0){if(k>0){let V=new nr(z,W,ee,1,k);E(V,O,C,N,1,1,1,K,$),V.dispose()}else E(g,O,C,N,z,W,ee,K,$);l===e&&$!==ce.sky&&$!==ce.mirror&&Math.min(z,W,ee)>.058&&z*W*ee>.004&&v(O,C,N,z,W,ee,K)}function L(O,C,N,z,W,ee,K=3,$="y",k=10,V=1){let q=k+"-"+V;p.has(q)||p.set(q,new Qr(V,1,1,k));let te=$==="x"?m(0,0,Ge):$==="z"?m(0,Ge):null;E(p.get(q),O,C,N,z,W,z,ee,K,te)}function H(O,C,N,z,W,ee,K,$=0,k=10){E(new Ps(1,k,Math.round(k*.7)),O,C,N,z,W,ee,K,$)}function D(O,C,N,z=3,W=14,ee=7){let K=new la(O.map($=>He(...$)));E(new fa(K,W,C,ee,!1),0,0,0,1,1,1,N,z)}function j(O,C,N,z,W,ee,K="z",$=3){E(new ha(z,W,7,32),O,C,N,1,1,1,ee,$,K==="x"?m(Ge):K==="y"?m(0,Ge):null)}function I(O,C,N,z,W,ee,K=0,$=0,k=0,V=ce.sign,q=16777215){E(_,C,N,z,W,ee,1,q,V,m(K,$,k),O)}function G(){for(const[O,{part:C,p:N,n:z,uv:W,style:ee,idx:K}]of a){let $=new Ut;for(let[V,q,te]of[["position",N,3],["normal",z,3],["uv",W,2],["surface",ee,4]])$.setAttribute(V,new mt(q,te));$.setIndex(K),$.computeBoundingSphere();const k=new sn($,s);k.name=O,k.frustumCulled=!0,C.add(k)}a.clear()}return{root:e,pick:u,rand:d,r:t,block:w,stamp:v,box:T,rod:L,ball:H,panel:I,hoop:j,group:M,mobile:b,tube:D,draw:E,moving:o,labels:r,voxels:i,blockers:n,flush:G,setZone:O=>h=O}}function iv(s){const{box:e,ball:t,tube:n,rod:i,group:r,hoop:a,panel:o}=s,c=ti(88723),l=(f,d)=>f+(d-f)*c(),h=2435110;s.setZone("counter"),r(2.24,0,3.429,-Ge,()=>{for(let f=0;f<4;f++)r(-.348+.002*f,1.003+f*.00155,.297+f*.005,.114-.078*f,()=>{e(0,0,0,.164,.0015,.098,11968368,24),o("visitor",0,92e-5,0,.163,.097,0,-Ge)});r(-.388,1.003,.13,.174,()=>{i(0,.009,0,.063,.018,h,18,"y",36),a(0,.019,0,.059,.002,11509113,"y",19),i(0,.019,0,.052,.004,8463902,6,"y",32),i(-.083,.058,0,.025,.018,6763297,27,"y",28),i(-.083,.028,0,.014,.044,3546131,18,"y",24,.784),t(-.083,.076,0,.021,.025,.021,5317397,27,20),i(-.083,.005,0,.02,.01,8592407,7,"y",28)});for(let f=0;f<48;f++)c();for(const f of[-1.464,-.51,.51,1.464])for(let d=0;d<8;d++)i(f,1.106+d*.167,.049,.0063,.022,6049857,3,"z",6);for(let f=0;f<6;f++)e(.878,1.004+f*.004,.286,.36,.002,.241,f%2?6837314:11244664,6);e(.86,1.034,.269,.382,.019,.266,4138786,7,.005),o("ledger",.867,1.045,.278,.355,.24,0,-Ge),i(.655,1.019,.418,.009,.207,1120022,7,"x"),i(.569,1.019,.418,.0095,.023,11375217,3,"x")});for(let f=0;f<3;f++){const d=-4.45-10*f;r(2.18,0,d,-Ge,()=>{for(let u of[-1,1]){e(0,2.302,u*.073,1.737,.061,.068,4540993,3),e(0,.021,u*.079,1.812,.009,.024,6708556,3);for(let g=-8;g<9;g+=2)i(g*.103,2.302,u*.113,.01,.011,7826007,3,"z",6)}for(let u of[1.805,1.952,2.116])i(1.14,u,.201,.039,.016,5723723,3,"z");for(let u of[-1,1])for(let g=0;g<13;g++)i(.942*u,g*.171+.126,.218,.006,.038,6905418,3,"z",7)})}for(let f=0;f<9;f++){const d=4-f*4.03;s.setZone("broken"+f);for(let u=0;u<112;u++){const g=(c()<.5?-1:1)*(1.92-Math.pow(c(),2.66)*1.119),_=.008+.146*Math.pow(c(),4),p=d+l(-2.54,1.49),m=l(.002,.02);r(g,m*.24+.003,p,c()*6,()=>t(0,0,0,_*.701,m,_,c()<.38?4472116:12102545,1,4),l(-.165,.165))}if(f%2===0)for(let u=0;u<4;u++){const g=[];for(let _=0;_<=11;_++){const p=_/11;g.push([1.319-.54*p+.062*Math.sin(9*p+u),3.45-Math.sin(Math.PI*p)*(1.117+.085*u),d+.72-.028*u+p*(1.2+.322*u)])}n(g,u===1?.019:.009,u===3?5646106:2370342,7,26)}if(f===2||f===5||f===8){const u=-7.79-10*(f-2)/3;r(2.086,.857,u,-Ge,()=>{e(0,.337,-.038,1.155,.72,.061,3747625,3);for(let g of[-.023,.696])e(0,g,0,1.182,.063,.093,5850171,3)});for(let g=0;g<7;g++){let _=u+(.486-g*.162);r(2.089,.861,_,-Ge,()=>{e(0,.32,.02,.021,.643,.043,5850171,3),i(0,-.06,-.042,.048,.177,6639940,3,"x"),e(0,.446,.012,.11,.073,.014,11506540,5)})}}}s.setZone("linework");for(let[f,d]of[[-1.54,-1.889],[1.47,-9.794],[-1.41,-19.48],[5.39,-5.219],[3.925,-15.639],[7.711,-26.17]]){const u=[];for(let p=0;p<=64;p++){let m=p/64,x=5.73*m+1.97*Math.sin(6.75*m);u.push([f+.536*Math.cos(x)+m*.172,.013+.024*Math.sin(2.79*m),d+.53*Math.sin(x)-m*.846])}n(u,.009,2696738,7,83,6);let[g,,_]=u.at(-1);e(g,.029,_,.049,.04,.082,7694430,7,.006);for(let p of[-1,1])e(g+p*.009,.03,_+.047,.004,.014,.026,9338996,3)}}function od(s){const{box:e,rod:t,ball:n,hoop:i,group:r,mobile:a,tube:o,panel:c,draw:l}=s,{cream:h,ink:f,green:d,silver:u,iron:g}=Ti,{rubber:_,alloy:p,pearl:m,glass:x,nickel:M}=ce,b=ti(792657),S=2239270,w=10720369;function v(I,G,O,C=.0071){t(I,G,O,C,C*.57,u,M,"z",9),r(I,G,O+C*.31,0,()=>e(0,0,0,C*1.49,C*.324,7e-4,f,_),0,b()*nt)}function y(I,G,O,C,N){r(G,O,C,0,()=>{t(0,0,0,N*1.32,.022,S,_,"z",32),t(0,0,.011,N*1.193,.024,w,p,"z",36),i(0,0,.021,N*1.12,.006,g,"z",M),i(0,0,.024,N*1.014,.004,f,"z",_),t(0,0,.025,N,.014,4262924,x,"z",32),n(0,0,.03,N*.971,N*.971,N*.804,3214091,x,26),a(I,0,0,.032,()=>n(0,0,0,N*.986,N*.986,N*.814,16529697,ce.lens,36));for(let z=0;z<3;z++){const W=z*2*nt/3+.5;v(N*1.223*Math.cos(W),N*1.223*Math.sin(W),.023,.0042)}})}function R(I){r(1.145,1.511,.174,0,()=>{e(0,0,0,.242,.412,.078,5331275,4,.014),e(0,0,.038,.219,.393,.021,10261114,22,.009);for(let G of[-.088,.088])for(let O of[-.173,.173])v(G,O,.051);y("light"+I,0,.049,.054,.071);for(let G=-3;G<=3;G++)e(G*.023,-.147,.051,.009,.039,.003,2432793,20,.001);e(0,-.087,.051,.171,.053,.005,f,20),c("station"+I,0,-.087,.055,.162,.047,0,0,0,ce.ink),o([[0,.188,-.006],[0,.284,-.011],[-.013,.351,-.026],[-.012,.686,-.031]],.011,6906703,M);for(let G of[.358,.556])e(-.014,G,-.022,.055,.017,.018,w,3)})}function E(I){e(0,0,0,.216,.308,.059,7760209,3,.021),e(0,0,.034,.213,.303,.045,13024675,m,.021);for(let G of[-.081,.081])for(let O of[-.129,.129])v(G,O,.056);e(0,.017,.058,.168,.19,.009,6050369,_,.004),e(0,.017,.065,.159,.182,.008,10655612,M,.003);for(let G=-4;G<=4;G++)e(G*.015,.089,.07,.007,.017,.004,f,_,.002);i(0,.013,.07,.061,.006,w,"z",p),t(0,.013,.076,.055,.022,2689026,20,"z",40),t(0,.013,.088,.049,.019,8659739,x,"z",42,.94),a("led"+I,0,.013,.092,()=>{n(0,0,0,.049,.049,.016,16007724,ce.lens,26),i(0,0,.005,.046,.002,11285792,"z",x)}),c("call",0,-.102,.058,.145,.038,0,0,0,ce.ink);for(let G=0;G<4;G++)t(0,-.149-G*.008,0,.015,.006,f,20);o([[0,-.158,0],[.047,-.325,.054],[.022,-.46,.087],[-.091,-.501,.08],[-.162,-.388,.004],[-.161,-.221,-.025]],.007,10917747,20,33),e(-.161,-.241,-.026,.057,.086,.036,h,m,.007)}function T(I,G,O,C,N,z,W,ee=0){const K=new gn(1,1,19,1),$=K.attributes.position;for(let k=0;k<$.count;k++){const V=$.getX(k)*W*2+ee;$.setXYZ(k,N*Math.sin(V),z*$.getY(k),N*Math.cos(V))}K.computeVertexNormals(),l(K,G,O,C,1,1,1,16777215,ce.ink,null,I)}function L(I,G,O,C,N,z,W){const ee=[8799523,3233602,13813415,7816999][z],K=[3744041,13223597,5726041,8464928][z];r(I,G,O,W,()=>{const $=N*.613,k=z===2?.84:.62;if(t(0,$*.5,0,C,$,ee,x,"y",20),t(0,$+.059*N,0,C,.118*N,ee,x,"y",20,k),t(0,N*.779,0,C*k,N*.096,ee,x,"y",20),t(0,N*.91,0,C*(k+.126),N*.18,K,z===1?M:m,"y",22),t(0,N*.842,0,C*(k+.139),.003,w,p,"y",20),t(0,.003,0,C*1.023,.006,S,x,"y",20),T("rx"+z,0,$*.56,0,C+76e-5,N*.367,1.98),z===0||z===2)for(let V=0;V<10;V++)r(0,0,0,.53*V,()=>{t(0,N*.931,C*(k+.114),.00154,N*.104,K,m,"y",5)})})}function H(I,G,O,C,N,z,W,ee=1){r(I,G,O,W,()=>{e(0,z/2,0,C,z,N,12433570,ce.paper,.003),c("rx"+ee,0,z+7e-4,0,C*.953,N*.968,0,-Ge,0,ce.ink),c("rx"+ee,0,z*.5,N*.501,C*.94,z*.947,0,0,0,ce.ink),e(C*.45,z*.5,0,.011,z+.001,N+.001,ee===3?10171169:d,26)})}function D(){o([[.133,1.875,0],[.133,1.923,0],[.169,1.925,0],[.183,1.889,0],[.181,1.878,0]],.0024,14802380,m),e(.16,1.766,0,.133,.238,.029,9213315,26,.013),n(.16,1.75,0,.063,.101,.038,9278337,26,14);for(let I of[-1,1])e(.16+I*.067,1.773,0,.004,.21,.013,7764838,M),c("drip",.16,1.758,.038*I,.095,.127,I>0?0:nt,0,0,ce.ink),t(.16+.019*I,1.634,0,.012,.033,9011047,m);for(let I=0;I<8;I++)e(.109,1.697+I*.016,.021,I%2?.022:.012,.002,.003,f);t(.179,1.563,0,.011,.098,6910557,x,"y",14),t(.179,1.584,0,.012,.021,h,m),o([[.179,1.517,0],[.181,1.44,.033],[.22,1.107,.056],[.143,.624,.111],[.169,.494,.158],[.271,.523,.192],[.347,.812,.193]],.0037,10656627,m,37),e(.22,1.081,.059,.031,.057,.021,4683654,m,.006),t(.231,1.09,.064,.013,.029,h,M,"x",14)}function j(){r(7,0,-22.428,nt,()=>{e(0,.086,0,2.397,.172,.582,S,3),e(0,.554,0,2.491,.887,.621,4278082,4,.014),e(0,1.007,0,2.57,.058,.705,8029300,M,.009);for(const I of[-1,1])e(I*1.226,.555,0,.036,.897,.64,h,4),e(I*1.27,1.033,0,.018,.033,.689,u,22);e(0,1.084,-.34,2.532,.133,.023,u,22,.008),e(0,.971,.332,2.506,.029,.021,11578774,22,.004);for(let I=0;I<4;I++){const G=(I-1.5)*.607;for(let O=0;O<2;O++){const C=O?.829:.443,N=O?.236:.511,z=I===1&&O?.134:0;if(z){e(G,C-.109,.376,.599,.016,.16,g,4);for(let K of[-1,1])e(G+K*.29,C,.369,.013,.201,.154,h,4);for(let K=0;K<4;K++)H(G-.181+.122*K,C-.097,.392,.11,.132,.093,.09,K)}const W=.329+z;e(G,C,W,.592,N,.036,O?10657421:7178627,4,.009);const ee=C+(O?.013:.17);for(let K of[-1,1])t(G+.106*K,ee,W+.047,.011,.055,u,M,"z",16),O||e(G-.289,C+K*.17,W+.021,.019,.077,.009,7828328,3);if(t(G,ee,W+.073,.012,.236,u,p,"x",16),e(G,ee-.077,W+.02,.142,.051,.009,w,M),c("rx"+I,G,ee-.077,W+.025,.126,.036,0,0,0,ce.ink),!O)for(let K=0;K<4;K++)e(G,C-.114-.018*K,W+.02,.254,.008,.004,S,_)}}for(let I=0;I<6;I++)r(-1.031+I*.062,1.193,-.104,0,()=>{e(0,0,0,.053,.308,.323,I%2?d:5908256,6,.004),c("folder",0,0,.164,.043,.267,0,0,0,ce.ink),t(0,-.102,.169,.009,.008,f,M,"z",12)},0,I===5?-.134:-.009);H(.017,1.036,-.092,.34,.22,.087,.089),H(.043,1.123,-.092,.3,.191,.102,-.061,2);for(let I=0;I<3;I++)L(.903+I*.092,1.036,-.085,.039,.194,I,b()-.5)})}return{screw:v,hallLight:R,button:E,vial:L,carton:H,drip:D,consoleCabinet:j,signal:y}}const pc=new J(1.969,1.523,2.41),Rf=new J(-.092,-.888,.451).normalize();function sv(s){const{rod:e,group:t,hoop:n,box:i,tube:r,ball:a,draw:o}=s,c=9994330,l=1382163,h=1788227,f=14926482;function d(u,g,_){const p=new Wl(u.map(([m,x])=>new Pe(m,x)),76);o(p,0,0,0,1,1,1,g,_),p.dispose()}t(-1.267,1.003,.215,0,()=>{e(0,.004,0,.126,.008,l,ce.rubber,"y",54),d([[.124,.006],[.127,.011],[.127,.026],[.123,.035],[.112,.043],[.071,.05],[.047,.06],[.041,.067],[.041,.081],[0,.081]],h,ce.bakelite);for(const[p,m]of[[.017,.126],[.035,.123],[.071,.041]])n(0,p,0,m,.0024,c,"y",ce.alloy);e(0,.089,0,.026,.028,c,ce.alloy,"y",32),e(0,.173,0,.015,.151,5326647,ce.nickel,"y",40),e(0,.255,0,.023,.04,c,ce.alloy,"y",24);for(let p=0;p<4;p++)n(0,.239+p*.008,0,.023,.002,l,"y",ce.rubber);t(-.013,.047,.079,0,()=>{e(0,0,0,.017,.013,c,ce.alloy,"y",24),i(0,.009,0,.017,.014,.022,l,ce.bakelite,.003),i(0,.017,.004,.002,.001,.008,f,ce.pearl)},.129),r([[0,.021,-.115],[-.075,.009,-.136],[-.186,.006,-.101],[-.272,.009,-.142],[-.312,-.178,-.31]],.0045,l,ce.rubber,24);const u=new la([[0,.256,0],[-.005,.439,.019],[.043,.599,.028],[.161,.676,.047],[.201,.612,.046]].map(p=>new J(...p)));o(new fa(u,84,.012,12,!1),0,0,0,1,1,1,4801592,ce.nickel);const g=new ha(.0117,.0019,5,16),_=new J(0,0,1);for(let p=0;p<114;p++){const m=(p+.5)/114,x=u.getPointAt(m),M=new fn().setFromUnitVectors(_,u.getTangentAt(m));o(g,x.x,x.y,x.z,1,1,1,7891791,ce.alloy,M)}g.dispose()}),t(-1.019,1.523,.271,0,()=>{e(0,.101,0,.034,.046,l,ce.bakelite,"y",48);for(let u=0;u<6;u++)n(0,.078+u*.006,0,.033,.00135,c,"y",ce.alloy);i(0,.104,-.005,.02,.036,.118,6837555,ce.alloy,.004),e(0,.104,0,.024,.145,c,ce.alloy,"z",22);for(let u of[-1,1])e(0,.104,u*.076,.016,.018,h,ce.bakelite,"z",8),i(0,.104,u*.091,.042,.008,.009,c,ce.nickel,.003);d([[.147,-.063],[.15,-.058],[.148,-.052],[.141,-.05],[.133,-.033],[.119,.012],[.101,.041],[.076,.057],[.055,.062],[.049,.076],[.033,.078],[0,.079]],h,ce.bakelite),d([[.031,.075],[.046,.07],[.051,.058],[.071,.054],[.096,.038],[.114,.01],[.129,-.035],[.138,-.057],[.145,-.063]],f,32),n(0,-.06,0,.146,.0042,c,"y",ce.alloy),n(0,.062,0,.054,.0026,c,"y",ce.nickel);for(let u=0;u<22;u++){const g=u*2*nt/22;t(.065*Math.sin(g),.061,.065*Math.cos(g),g,()=>i(0,0,0,.009,.003,.003,l,7))}e(0,.043,0,.026,.056,12629658,ce.pearl,"y",28),a(0,-.011,0,.032,.047,.032,16763271,31,32)},-.103,.47)}const cd=.136,rv=[-.695,1.003,.304];function av(s){const{rod:e,box:t,hoop:n,tube:i,group:r,draw:a,ball:o,panel:c,mobile:l}=s,{bakelite:h,alloy:f,rubber:d}=ce,u=1710359,g=2433822,_=592651,p=12168336;function m(b,S,w,v){const y=[],R=[],E=[];b.forEach(([H,D,j,I,G,O=0],C)=>{const N=z=>Math.sign(z)*Math.pow(Math.abs(z),G);for(let z=0;z<72;z++){const W=z*2*nt/72,ee=N(Math.cos(W))*D,K=N(Math.sin(W))*j;if(S==="y"?y.push(ee,H-K*O,I+K):y.push(H,I+ee,K),R.push(z/72,C/(b.length-1)),!C)continue;const $=(C-1)*72+z,k=(C-1)*72+(z+1)%72;S==="y"?E.push($,$+72,k,k,$+72,k+72):E.push($,k,$+72,k,k+72,$+72)}});const L=new Ut;L.setAttribute("position",new mt(y,3)),L.setAttribute("uv",new mt(R,2)),L.setIndex(E),L.computeVertexNormals(),a(L,0,0,0,1,1,1,w,v)}const x=(b,S,w,v,y,R,E=f)=>a(new ha(v,y,10,88),b,S,w,1,1,1,R,E),M=(b,S,w,v,y=f)=>e(0,0,S,b,w,v,y,"z",88);r(...rv,cd,()=>{t(0,.009,0,.31,.018,.36,_,d,.009),t(0,.021,0,.314,.012,.362,3157543,h,.005),t(0,.027,0,.313,.004,.361,_,d,.002),m([[.027,.154,.176,0,.247],[.032,.158,.181,0,.247],[.044,.157,.18,0,.247],[.056,.154,.177,0,.253],[.068,.151,.176,0,.27,.027],[.103,.143,.165,-.002,.285,.177],[.159,.137,.149,-.003,.29,.492],[.167,.133,.146,-.003,.286,.531],[.17,.126,.14,-.003,.294,.545],[.17,.106,.125,-.003,.341,.545],[.17,.001,.001,-.003,.6,.545]],"y",u,h);for(let v of[-1,1]){for(let R=0;R<7;R++)t(v*.15,.052,-.118+R*.016,.007,.023,.007,_,d,.003);const y=v*.103;for(let R of[-.156,-.081])t(y,.239,R,.033,.089,.029,u,h,.012),t(y,.279,R,.032,.016,.032,g,h,.008);e(y,.259,-.118,.011,.054,p,f,"y",24),e(y,.278,-.118,.014,.012,_,d,"y",26)}r(0,.1465,.052,0,()=>{M(.118,0,.018,_,h),x(0,0,.007,.114,.0045,g,h),M(.109,.01,.008,p),x(0,0,.014,.108,.00195,11972002),M(.106,.015,.003,15127989,ce.paper);const v=new Pu;v.absarc(0,0,.106,0,nt*2,!1);const y=[];for(let E=0;E<10;E++){const T=(34+E*29.53)*nt/180,L=.0812*Math.cos(T),H=.0812*Math.sin(T),D=new al;D.absarc(L,H,.01791,0,nt*2,!0),v.holes.push(D),y.push([L,H,E]),c("dial"+(E+1)%10,L,H,.0168,.029,.029,0,0,0,ce.ink)}const R=new Vl(v,{depth:.005,bevelSegments:3,bevelThickness:.001,bevelSize:.001,curveSegments:24,steps:1});a(R,0,0,.019,1,1,1,7695191,f);for(const[E,T]of y)x(E,T,.024,.0189,96e-5,14143673);x(0,0,.024,.103,.00168,p),M(.059,.024,.011,g,h),x(0,0,.03,.055,.00165,p),x(0,0,.032,.047,.0024,8288360),M(.044,.03,.004,15721676,ce.paper),c("extension",0,0,.0324,.068,.055,0,0,0,ce.ink),x(0,0,.034,.043,.00145,14209211),r(.103,-.028,.028,-.088,()=>{t(0,0,0,.053,.009,.018,14077362,f,.0024),t(.022,0,-.012,.011,.012,.036,p,f,.002);for(let E of[-.018,.011])e(E,0,.0096,.0025,.002,13616804,f,"z",12)},.139,-.27)},-1.045),l("phone",0,.292,-.118,()=>{const v=[[0,.028,.033,.01,.597],[.051,.029,.034,.008,.603],[.103,.031,.035,-.003,.653],[.139,.034,.043,-.017,.823],[.161,.031,.041,-.024,.876],[.183,.025,.035,-.035,.939],[.195,.002,.004,-.047,1]];m([...v.slice(1).reverse().map(([y,...R])=>[-y,...R]),...v],"x",u,h);for(const y of[-1,1])r(y*.167,-.047,0,0,()=>{m([[-.048,.045,.045,0,1],[-.021,.061,.061,0,1],[.006,.059,.059,0,1],[.023,.054,.054,0,1],[.039,.043,.043,0,1],[.051,.026,.026,0,1],[.055,.001,.001,0,1]],"y",u,h),e(0,-.027,0,.062,.018,g,h,"y",64,.989);for(const[R,E,T]of[[-.017,.061,.0016],[-.024,.061,.0023],[-.033,.061,.0016],[-.04,.055,.0024]])n(0,R,0,E,T,R===-.017?_:u,"y",h);for(let R=0;R<42;R++){const E=R*2*nt/42;e(.0617*Math.cos(E),-.027,.0617*Math.sin(E),93e-5,.009,g,h,"y",6)}e(0,-.043,0,.055,.014,u,h,"y",48,.98);for(let R=-3;R<=3;R++)for(let E=-3;E<=3;E++)E*E+R*R<=10&&e(E*.011,-.0504,R*.011,.0028,.001,_,d,"y",8)},0,y*.219);e(-.225,-.052,0,.012,.044,_,d,"x",20);for(let y=0;y<7;y++)n(-.214-.005*y,-.052,0,.012,.002,u,"x",d)});const b=[],S=new la([[-.27,.227,.008],[-.277,.133,.086],[-.253,.027,.159],[-.258,.005,.268],[-.268,-.184,.304],[-.238,-.377,.298],[-.157,-.411,.294],[-.128,-.217,.283],[-.141,-.021,.251],[-.185,.019,.189],[-.186,.035,.127]].map(([v,y,R])=>new J(v,y,R))),w=S.computeFrenetFrames(588,!1);for(let v=0;v<=588;v++){const y=v/588,R=y*82*2*nt,E=S.getPointAt(y),T=.0115*Math.min(1,y*29,(1-y)*29);E.addScaledVector(w.normals[v],T*Math.cos(R)).addScaledVector(w.binormals[v],T*Math.sin(R)),b.push(E.toArray())}i(b,.0038,1841689,h,916,8),i([[-.246,.24,-.118],[-.269,.235,-.082],[-.27,.227,.008]],.006,u,d),e(-.166,.035,.127,.009,.042,u,d,"x",16),i([[.1,.047,-.175],[.134,.026,-.243],[.289,.012,-.295],[.42,.012,-.245],[.472,.011,-.377],[.479,-.21,-.459]],.0048,3157028,d,31)})}const Wr=[-1,-11,-31.2],ir=[-4.45,-14.45,-24.45,-4.3,-11,-19,-28.8],Ro=["処置室","四〇二号室","レントゲン室","ナースステーション","カルテ庫","談話室","水治療室"],ls=[1.8,-6.7,-16.6,-24.6,-32.4],ld=[[20.38,-6.7],[16.1,-24.6]],hd=[20.4,-32.4];function ov(s,e){return s>14.2&&e<=ls[0]&&e>ls[4]?3+ls.findIndex((t,n)=>e<=t&&e>ls[n+1]):s>2.29&&s<10.62?[-6,-16,-26].findIndex(t=>Math.abs(e-t)<4.001):-1}function Jl(s,e,t){return e<-32.4?"非常階段":t>=0?Ro[t]:s>10.6?"職員回廊":s>2.29?["南渡り廊下","中央渡り廊下","北渡り廊下"][Wr.findIndex(n=>Math.abs(e-n)<2.9)]||"渡り廊下":e>1.7?"夜間受付":"東病棟　４階"}const Un=[{id:"note0",room:0,name:"引継ぎ",hint:"薬瓶の並ぶ机"},{id:"note1",room:1,name:"入院記録",hint:"入口のワゴン"},{id:"note2",room:2,name:"再撮影の所見",hint:"操作卓"},{id:"find0",room:0,name:"曇った鏡",hint:"洗面台の鏡",photo:0,date:"11月2日　21時16分",text:"髪をとかすあいだ、鏡越しにずっと廊下を見ていた。",changed:"私の立っている場所から、鏡のほうへ髪が伸びている。"},{id:"find1",room:1,name:"右端の空床",hint:"窓側のベッド",photo:1,date:"11月4日　消灯前",text:"右のベッドは使っていません。今夜も、真ん中の方おひとりです。",changed:"空いているはずのベッドに、うつ伏せの人がいる。"},{id:"find2",room:2,name:"撮影の合間",hint:"撮影台の奥の壁",photo:2,date:"11月5日　00時13分",text:"一枚撮るたび、扉の向こうで誰かが「もう一枚」と言う。",changed:"写真の奥から、撮った人のすぐ前まで来ている。"},{id:"find3",room:3,name:"交換台の伝言",hint:"電話の横の伝言票",date:"11月5日　午前零時",text:`四〇二から内線。
「面会の方、もうお見えですか」

受付に確かめた。一人なら、さっき帰ったという。

電話を切ると、私の椅子の下で、受話器を置く音がした。`,changed:"二人目の方。まだこちらにいらっしゃいます。"},{id:"find4",room:4,name:"退院届の控え",hint:"書架の奥の引き出し",date:"11月5日　提出先　医事課",text:`退院を許可する。
本人は迎えが来るまで、東病棟四階にて待機。

付き添い人　＿＿＿＿＿＿

何度消しても、濡れた字が浮かんでくる。`,changed:"付き添い人の欄に、私の筆跡で「いま、となりに」。"},{id:"find5",room:5,name:"消えた放送",hint:"テレビの前のテーブル",photo:3,date:"11月4日　23時59分",text:"放送が終わったら、椅子を窓に向けてください。誰も待っていないと思えるように。",changed:"画面に人が映っている。写真の右端にも、同じ人が。"},{id:"find6",room:6,name:"排水のあと",hint:"奥の浴槽の縁",photo:4,date:"11月5日　04時02分",text:"空の浴槽の中から、「手を貸してください」と言われた。",changed:"水の中から、あの人がこちらを見ている。手を引いたのは、私のほうだ。"}],qi=new Map(Un.map((s,e)=>[s.id,e])),us=Un.length,cv=s=>"わたしもつれていって。".slice(0,s);function lv(s){const e=s.found,t=5e3+e*500;return{n:e,score:t,grade:e===us?"特別退院":e>=8?"身元判明":e>=5?"記憶復元":e>=2?"記録照合":"退館確認",photos:Un.filter((n,i)=>n.photo!=null&&s.collected(i)).length,seen:s.encounters.size,seconds:Math.floor(s.t)}}function hv(s,e){const{box:t,ball:n,rod:i,hoop:r,tube:a,block:o,group:c,mobile:l,panel:h,rand:f,r:d,pick:u,setZone:g}=s,{silver:_,iron:p,cream:m,blue:x,red:M,green:b,black:S,ink:w}=Ti,{target:v,flyer:y,paper:R,sign:E,cabinet:T,chair:L,chairs:H,iv:D,trolley:j,bottle:I}=e,G=11503445,O=9395250;function C(k,V,q,te,fe=0,se=!1,xe=.064){const qe=Un[k+3];l("find"+k,V,q,te,()=>{c(0,0,0,0,()=>{if(qe.photo!=null){t(0,0,0,.27,.313,.005,15852742,24),h("print"+qe.photo,0,.015,.0032,.239,.228,0,0,0,10);for(let oe=0;oe<6;oe++)t(-.089+oe*.018,-.126,.0034,.011,.01,.001,oe===2?M:w,24)}else t(0,0,0,.296,.393,.013,9331509,24),h("log",0,0,.008,.28,.37),t(0,.166,.011,.087,.034,.018,_,ce.nickel),t(.132,.105,.009,.068,.028,.008,M,7);se||t(.022,.165,.009,.111,.039,.002,11241059,24)},se?-Ge:0,xe)},fe),v("find"+k,V,q,te,se?2.193:2.395)}C(0,8.919,1.334,-9.703,0,!1,-.083),C(1,8.943,.845,-17.436,0,!1,.095),C(2,10.486,1.448,-27.382,-Ge,!1,-.123),E("admit",6.525,1.179,-17.467,0,.737,.217,!0);function N(k,V,q,te,fe=.803){t(k,fe-.043,V,q,.086,te,O,ce.varnish,.014);for(let se of[-1,1])t(k+se*(q/2-.122),fe*.5,V,.091,fe,te-.095,6312771,5),t(k+se*(q/2-.122),.07,V,.094,.14,te-.088,p,3);o(k,V,q,te)}function z(k,V,q){i(k,V+.049,q,.143,.096,b,4,"y",36,.76),a([[k,V+.043,q],[k,V+.354,q],[k-.129,V+.526,q],[k-.296,V+.529,q]],.016,_,ce.nickel,24),i(k-.304,V+.472,q,.179,.161,2905675,4,"y",44,.41),r(k-.304,V+.391,q,.179,.007,G,"y",ce.alloy),n(k-.304,V+.384,q,.148,.042,.148,16768402,41,24)}function W(k,V,q,te=.56){t(k,V,q,te,.229,.053,5399649,4,.008),t(k,V+.045,q+.033,.147,.055,.019,G,3),t(k,V+.045,q+.044,.125,.041,.004,15458495,24);for(let fe=0;fe<4;fe++)t(k-.038+fe*.026,V+.045,q+.047,.014,.019,.002,w,24);for(let fe of[-1,1])i(k+.091*fe,V-.049,q+.064,.008,.058,_,3,"z");i(k,V-.049,q+.09,.011,.193,_,ce.nickel,"x")}function ee(k,V,q,te,fe){const se=u([9864527,8937801,5527629,3961199,10305844,11967849,4744560]);c(k,V,q,te,()=>{t(0,.153,0,fe,.306,.232,se,24),t(0,.313,0,fe*.74,.006,.214,m,24),t(0,.19,.117,fe*.613,.155,.004,m,24),t(0,.083,.117,fe*.85,.036,.005,d()<.26?M:w,24);for(let xe=0;xe<4;xe++)t(0,.239-.029*xe,.12,fe*.37,.016,.002,w,24);i(0,.046,.118,.011,.008,w,3,"z")},0,f(-.038,.038))}g("suiteDetail0"),N(18.07,-.622,4.176,.984,.925),N(19.816,-2.315,.722,2.381,.925),z(19.498,.926,-.895),L(18.434,.437,nt-.274);for(let k=0;k<4;k++)T(14.926+k*1.122,1.428,nt);for(let k=0;k<2;k++){t(17.262+k*1.968,1.805,1.572,1.855,1.16,.206,5655863,5),t(15.24+k*2.08,1.748,-6.448,1.96,1.26,.19,4802104,5),t(15.24+k*2.08,1.748,-6.33,1.831,1.141,.087,2372919,3);for(let V=0;V<7;V++)for(let q=0;q<5;q++){const te=14.486+k*2.08+.249*V,fe=1.361+q*.199;t(te,fe,-6.262,.199,.158,.071,8875080,3),t(te,fe+.029,-6.219,.154,.072,.018,13549214,24),i(te,fe-.038,-6.208,.029,.038,p,ce.nickel,"z"),d()<.25&&(r(te,fe-.073,-6.18,.029,.003,_),t(te,fe-.14,-6.165,.018,.104,.014,G,3))}}t(17.221,1.177,-.66,1.353,.494,.328,2306353,18,.053);for(let k=0;k<10;k++){const V=16.672+k*.123;for(let q=0;q<3;q++)i(V,1.063+q*.136,-.484,.036,.034,G,ce.alloy,"z",20),i(V,1.063+q*.136,-.46,.022,.02,q===2&&k%4===0?14234393:w,q===2&&k%4===0?17:7,"z");k%2===0&&a([[V,1.06,-.482],[V,1.001,-.148],[V+.092,.654,.046],[V+.196,1.166,-.446]],.009,2695966,ce.rubber)}t(18.64,1.02,-.725,.36,.198,.312,w,18,.052);for(let k of[-1,1])i(18.64+k*.172,1.172,-.73,.077,.091,w,18,"y",20,.72);a([[18.466,1.21,-.73],[18.563,1.229,-.73],[18.776,1.224,-.73],[18.816,1.21,-.73]],.038,w,18,18),i(18.64,1.122,-.66,.113,.025,G,3,"y",32);for(let k=0;k<10;k++)i(18.64+.084*Math.cos(k*.628),1.137,-.66+.084*Math.sin(k*.628),.014,.01,S,7);C(3,18.09,.941,-.451,nt,!0,-.105);for(let k=0;k<7;k++)R(19.83,.939+k*.009,f(-2.966,-1.439),"chart",f(1.28,1.9));E("nurse",16.274,2.608,-6.533,0,2.202,.372,!0),j(14.929,-1.825,Ge),D(21.354,-4.87);for(let k=0;k<6;k++)I(15.015+f(-.126,.126),.992,-1.83+f(-.328,.328));y(14.346,1.774,-2.704,Ge,"aid"),g("suiteDetail1");function K(k,V,q){c(k,0,V,0,()=>{for(let te of[-1,1])t((q-.05)*.5*te,1.182,0,.093,2.367,.61,6512464,3),t(q*.5*te,1.674,0,.007,.23,.279,m,24);t(0,1.18,0,q,2.34,.026,4538941,3);for(let te=0;te<7;te++)if(t(0,.133+.366*te,0,q,.042,.638,7960680,4),te!==6)for(let fe of[-1,1])for(let se=-q/2+.153;se<q/2-.127;se+=.14)d()<.285||ee(se,.157+.366*te,fe*.139,fe>0?0:nt,f(.084,.133))}),o(k,V,q,.636)}K(17.423,-9.174,4.15),K(19.202,-12.542,3.644);for(let k=0;k<6;k++){const V=17.318+k*.694;t(V,1.084,-16.154,.686,2.168,.624,3754053,3);for(let q=0;q<8;q++)W(V,.23+q*.253,-15.814,.641)}o(19.053,-16.112,4.184,.744);for(let k=0;k<3;k++)l("drawer"+k,17.32+.694*(k+1),.989+k*.253,-15.78,()=>{t(0,0,-.298,.608,.194,.579,3818817,3);for(let V=0;V<8;V++)t(0,.079,-.048-V*.059,.573,.106,.041,V%2?m:G,24);W(0,0,0,.645)});C(4,18.717,1.58,-15.706,0,!1,.048),E("records",18.703,2.432,-16.435,0,2.103,.363,!0),L(15.04,-14.902,.56),T(14.675,-8.593,Ge),y(14.376,1.766,-12.963,Ge,"notice"),g("suiteDetail2"),N(18.593,-23.876,2.137,.868,.744),t(18.593,1.287,-23.817,1.455,1.013,.723,7553322,ce.varnish,.076),t(18.593,1.287,-23.427,1.391,.942,.094,w,18,.038),t(18.473,1.287,-23.364,1.055,.808,.137,8753814,39,.064);for(let k=0;k<2;k++)i(19.136,1.569-.191*k,-23.341,.079,.086,p,18,"z",32),t(19.136,1.569-.191*k,-23.292,.019,.124,.014,m,4);for(let k=0;k<10;k++)t(19.132,.936+.032*k,-23.375,.184,.014,.01,_,3);for(let k of[-1,1])c(18.592,1.795,-23.782,0,()=>i(0,.464,0,.009,.93,_,ce.nickel),0,k*.592);a([[19.214,.724,-23.73],[19.43,.076,-23.62],[20.339,.014,-23.811],[21.613,.029,-24.359],[21.852,.43,-24.434]],.013,w,7),N(18.482,-21.43,1.903,.827,.539),C(5,18.652,.554,-21.344,0,!0,.069),R(17.911,.546,-21.428,"poster",-.44,-Ge,.351),H(16.354,-17.135,nt),H(20.096,-17.135,nt);for(const[k,V,q,te]of[[0,16.663,-21.187,Ge],[1,20.369,-21.809,-Ge],[2,19.718,-19.556,-2.847]])L(V,q,te,"watch"+k);E("programme",18.46,2.464,-24.433,0,1.948,.334),j(15.12,-17.423,0),g("suiteDetail3");function $(k,V){c(k,0,V,0,()=>{t(0,.17,0,1.164,.249,2.37,7639697,4,.119),t(0,.274,0,1.064,.103,2.241,11843492,34,.048),t(0,.522,0,1.023,.02,2.196,4021854,42);for(let q of[-1,1])t(.538*q,.478,0,.122,.564,2.35,12698288,34,.058),t(0,.478,1.128*q,1.057,.564,.136,12698288,34,.048),t(.54*q,.76,0,.184,.074,2.48,m,34,.036),t(0,.76,1.172*q,1.021,.074,.137,m,34,.031),a([[.56*q,.776,.382],[.561*q,1.084,.227],[.561*q,1.088,-.498],[.561*q,.784,-.721]],.024,_,ce.nickel,20),i(.542*q,.747,1.176,.024,1.488,p,ce.nickel,"y",20),i(.542*q,3.348,1.176,.084,.148,p,3);for(let q of[-1,1])a([[.233*q,.761,-1.171],[.231*q,1.013,-1.171],[0,1.022,-1.151],[0,1.003,-.853],[0,.936,-.825]],.021,_,ce.nickel,22),r(.232*q,1.043,-1.169,.066,.012,q===1?M:x,"y");i(0,3.23,0,.044,2.76,p,3,"z");for(let q=0;q<12;q++)r(-.448,3.194,q*.163-1,.057,.007,G,"z")}),o(k,V,1.235,2.424)}$(16.781,-30.316),$(18.645,-26.279),C(6,16.783,.813,-29.151,0,!0,.079);for(let k of[15.195,16.82,18.418]){i(k,1.766,-32.164,.024,2.945,p,3),a([[k,2.314,-32.183],[k,2.595,-31.999],[k,2.574,-31.683]],.024,_,ce.nickel,17),i(k,2.524,-31.695,.126,.083,p,ce.nickel,"y",26,.37),i(k,.022,-31.526,.17,.024,p,ce.nickel,"y",28);for(let V=-3;V<4;V++)t(k,.039,-31.526+.028*V,.236,.006,.02,S,7)}for(let k=0;k<9;k++)I(21.68,.019,-25.675+.082*k);E("escapeMark",20.5,2.752,-24.762,nt,1.958,.327,!0)}function fv(s,e){const{group:t,box:n,ball:i,block:r,rod:a,tube:o,mobile:c,panel:l,setZone:h,rand:f}=s,{ceiling:d,pipes:u,wall:g,fluo:_,sign:p,windowBay:m,chairs:x,chair:M,iv:b,paper:S,target:w,trolley:v}=e,{ink:y,iron:R,silver:E,rust:T}=Ti,L=(O,C,N,z,W=10925740)=>{n(O,-.1,C,N,.2,z,W,2),d(O,C,N,z)};function H(O,C,N,z){N<=.04||(g(O,C,N,z),z===0||z===nt?r(O,C,N,.206):r(O,C,.206,N))}function D(O,C,N,z,W,ee){t(O,0,C,N,()=>{n(0,2.963,0,z,1.074,.207,11184537,1);for(let K of[-1,1]){const $=z*.5*K;n($,1.201,0,.122,2.416,.263,4020568,4),n($-.053*K,1.204,0,.044,2.408,.165,R,ce.nickel),n($,.197,0,.146,.394,.276,R,3);for(let k=.275;k<2.344;k+=.56)a($,k,.136,.007,.012,E,3,"z");n(K*(z*.5-.092),.013,0,.039,.01,.243,14005585,4)}n(0,2.415,0,z+.129,.087,.286,3428171,3),n(0,.004,0,z,.008,.314,E,ce.alloy),W&&p(W,0,2.732,.129,0,z*.884,.365,!0),ee&&p(ee,0,2.732,-.129,nt,z*.884,.365,!0)})}const j=(O,C,N,z,W)=>{let ee=C;for(const[K,$,k,V]of z.slice().sort(([q],[te])=>q-te)){const q=K-$/2;H(O,(q+ee)*.5,q-ee,W),D(O,K,W,$,k,V),ee=K+$/2}H(O,(N+ee)*.5,N-ee,W)};h("transepts");for(let O=0;O<Wr.length;O++){const C=Wr[O];D(2.25,C,-Ge,1.656,"link"+O,"backHall");const N=O===0?-.102:C,z=O===0?3.786:O===1?2:2.42;L(6.44,N,8.39,z),O===0&&H(8.23,1.809,4.773,nt),O===2&&H(6.45,-32.403,8.4,0);for(let W of[-1,1]){const ee=O===0?-.1+W*1.9:C+W*z/2;if(!(O===0&&W===1||O===2&&W===-1)){n(6.44,.603,ee,.01+8.39,1.206,.222,8295557,1),n(6.44,1.221,ee,8.398,.039,.236,4281160,3),a(6.43,.844,ee-W*.183,.029,7.87,8999739,5,"x",18);for(let K=0;K<8;K++)a(3.025+K,.834,ee-W*.146,.019,.109,R,3,"z")}}for(let W=0;W<3;W++)a(6.435,3.2-W*.108,N-z*.383,.045,8.42,W===1?T:R,3,"x");for(let W=0;W<2;W++)_(4.51+W*4.25,N,Ge,"auxLink"+O+W,W===0&&O===1?.056:0);for(let W=2.65;W<10.62;W+=.79)n(W,.006,C+.586,.724,.005,.044,5873027,40);p("toStaff",7.12,1.779,O===0?-1.85:C-z/2+.17,0,1.39,.336);for(let W=0;W<11;W++)S(f(2.82,10.13),.009+f(0,.004),C+f(-.64,.61),W%2?"ledger":"chart",f(-2,2),-Ge,.21)}H(10.62,-21,2,Ge),n(5.777,.66,2.18,.22,1.32,.62,5735543,1),r(4.024,1.802,3.566,.26),r(5.77,3.465,.24,3.36),M(6.053,1.01,2.662),v(8.7,1.348,nt),h("eastGallery"),L(12.415,-15.3,3.594,34.2,11643546),u(13.44,-15.3,34.12),H(12.41,1.8,3.59,nt),H(12.41,-32.4,3.59,0);for(let O=0;O<11;O++){const C=.28-3.08*O;if(_(12.39,C,0,"auxEast"+O,O===7?.166:0),n(12.419,3.344,C+1.494,3.573,.275,.196,14143159,1),O>0&&O<10){for(let N of[-1,1])n(12.35+.463*N,.005,C,.033,.009,3.08,6522488,3);t(12.35,.012,C,nt,()=>{for(let N of[-1,1])t(.102*N,0,0,N*-.786,()=>n(0,0,0,.064,.004,.33,7057289,40))})}}for(const[O,C]of[[-2,"toStairs"],[-14.77,"toStairs"],[-25.64,"toHydro"]]){n(12.41,2.577,O,1.782,.396,.088,R,3),l(C,12.41,2.577,O+.046,1.76,.369,0,0,0,ce.film),l("toFront",12.41,2.577,O-.046,1.76,.369,nt,0,0,ce.film);for(let N of[-1,1])a(12.41+.74*N,3.1,O,.013,.746,y)}for(const O of Wr){p("backHall",10.895,2.627,O,Ge,1.592,.345,!0);for(let C of[-1,1])n(10.82,3.06,O+C*.63,.028,.875,.026,R,3)}p("toHydro",12.448,1.68,-32.241,0,2.18,.48,!0),p("toFront",12.441,1.78,1.667,nt,1.846,.361,!0),x(11.112,-6.16,Ge),b(11.12,-7.71),v(11.08,-14.1,Ge),M(13.43,-16.64,-1.72),x(11.122,-21.85,Ge),b(11.19,-25.92),j(14.2,-32.4,1.8,ir.slice(3).map((O,C)=>[O,1.98,"suite"+C,C===3?"toFront":"toStairs"]),-Ge);for(let O=0;O<4;O++){h("suiteShell"+O);const C=ls[O+1],N=ls[O],z=(C+N)/2;L(18.2,z,8,N-C,[12040353,9932404,12031862,10865343][O]);for(const W of[-1,1])m(22.2,z+W*(N-C)*.25,(N-C)*.5,-Ge,O===1?2:0),r(22.2,z+W*(N-C)*.25,.224,(N-C)*.5),_(18.34,z+W*(N-C)*.228,Ge,"auxSuite"+O+W,O===1&&W===1?.11:0);for(const[W,ee]of[[C,ir[O+3]-.99],[ir[O+3]+.99,N]])n(14.31,.61,(W+ee)/2,.039,1.22,ee-W,7504504,1),n(14.327,1.219,(W+ee)/2,.032,.037,ee-W,R,3),n(14.33,.079,(W+ee)/2,.03,.158,ee-W,y,3);for(let W=0;W<27;W++)S(f(14.52,21.81),.009+f(0,.003),f(C+.153,N-.151),W%3===1?"inventory":"log",f(-3,3),-Ge,f(.165,.249))}h("suiteWalls"),H(18.2,1.8,8,nt),H(18.2,-16.6,8,0);for(const[O,C]of ld)H((14.2+O-.91)/2,C,O-.91-14.2,0),H((22.2+O+.91)/2,C,22.2-O-.91,0),D(O,C,0,1.82,C<-20?"suite3":"suite1",C<-20?"suite2":"suite0");h("fireStairs");const[I,G]=hd;H((14.2+I-1)/2,G,I-1-14.2,0),H((22.2+I+1)/2,G,22.2-I-1,0),D(I,G,0,2,"stairs","suite3");for(let O of[-1,1])c("fireGate"+O,I+O*.487,0,G,()=>{n(0,1.186,0,.974,2.372,.082,5599335,4,.015),n(0,.202,.045,.929,.369,.011,E,ce.alloy),n(0,1.658,.054,.533,.702,.064,R,ce.nickel),n(0,1.658,.09,.454,.618,.017,1320492,28);for(let C=0;C<5;C++)n(0,1.436+C*.113,.104,.467,.014,.015,R,3);for(let C of[-1,1])n(.351*C,.954,.089,.083,.14,.142,R,ce.nickel);n(0,.961,.165,.785,.093,.063,12283992,4,.019),n(0,2.128,.052,.506,.037,.031,9498040,40)});r(I,G,1.98,.18,"fireGate"),w("stairs",I,1.321,G+.151,2.411),n(I-1.269,1.369,G+.145,.278,.39,.137,y,4,.018),c("indicator",I-1.269,1.399,G+.215,()=>i(0,0,0,.062,.062,.036,16730142,17)),n(I-1.269,1.399,G+.213,.114,.114,.026,5826713,40),d(20.15,-35.09,4.103,5.38),n(20.15,-.105,-33.19,4.103,.21,1.58,10789773,2),H(18.09,-35.09,5.38,Ge),H(22.2,-35.09,5.38,-Ge),m(20.15,-37.78,4.11,0),r(20.15,-37.78,4.11,.22),p("escapeMark",18.25,1.728,-33.475,Ge,1.46,.471,!0),p("down",20.151,-.395,-37.61,0,1.64,.526,!0),n(20.15,-1.21,-37.78,4.18,2.526,.163,11906961,1);for(let O of[-1,1]){n(20.145+O*2.054,-1.21,-35.09,.162,2.526,5.39,6323833,1);const C=20.152+O*1.47,N=[[C,.893,-33.17],[C,.968,-33.25],[C,.951,-33.82],[C,.842,-34.04],[C,-.709,-36.642],[C,-.785,-36.948],[C,-.798,-37.26],[C,-.928,-37.31]];o(N,.051,7754561,5,59,14);for(let z=0;z<N.length;z++)(z===0||z===N.length-1)&&a(C,N[z][1]-.418,N[z][2],.034,.89,R,3);for(let z=0;z<5;z++){const W=-34.117-z*.54,ee=-.17-.34*z;a(C,ee+.47,W,.027,1.089,R,3),a(C,ee+.029,W,.074,.052,E,ce.alloy)}}for(let O=0;O<10;O++){const C=-34.115-O*.27,N=-.17*(O+1);if(n(20.15,N-.122,C,4.084,.244,.273,9212801,1),n(20.15,N+.003,C+.096,4.042,.008,.075,12232046,4),n(20.15,N+.007,C+.102,4.04,.005,.018,y,4),!(O%3))for(const z of[-1,1])n(20.15+z*1.243,N+.089,C+.137,.231,.051,.018,7983020,40)}n(20.151,.003,-33.934,4.047,.01,.089,13546856,4),n(20.151,-1.809,-37.227,4.091,.217,1.108,10789773,2),_(20.15,-35.96,0,"auxExit"),hv(s,e)}function uv(s){const{group:e,draw:t,rod:n,box:i,ball:r,tube:a,hoop:o,panel:c}=s,{silver:l,ink:h,iron:f}=Ti,{rubber:d,nickel:u,alloy:g}=ce,_=[-1,1],p=10590335,m=10060893;function x(){const S=[[.02,.02,.663,.021],[.194,.104,.674,.026],[.284,.153,.707,.017],[.335,.199,.786,0],[.354,.215,.853,0],[.354,.217,.871,0],[.35,.212,.879,0],[.338,.204,.882,0],[.326,.197,.88,0],[.323,.195,.865,0],[.301,.153,.862,.046],[.282,.139,.855,.046],[.266,.134,.826,.046],[.241,.125,.771,.045],[.198,.104,.736,.042],[.136,.073,.723,.038],[.054,.046,.719,.033],[.02,.02,.719,.033]],w=[],v=[],y=[],R=84;for(const[T,[L,H,D,j]]of S.entries())for(let I=0;I<R;I++){const G=I*2*nt/R,O=Math.cos(G),C=Math.sin(G),N=T<4?.657:T>12?.835:.468;if(w.push(L*Math.sign(O)*Math.abs(O)**N,D,j+H*Math.sign(C)*Math.abs(C)**N),y.push(I/R,T/S.length),T){const z=(T-1)*R+I,W=(T-1)*R+(I+1)%R;v.push(z,z+R,W,W,z+R,W+R)}}const E=new Ut;E.setAttribute("position",new mt(w,3)),E.setAttribute("uv",new mt(y,2)),E.setIndex(v),E.computeVertexNormals(),t(E,0,0,0,1,1,1,14539978,34),n(0,.72,.033,.045,.006,h,d,"y",48),n(0,.724,.033,.038,.006,f,u,"y",48),o(0,.726,.033,.036,.0026,l,"y",u);for(let T=0;T<8;T++){let L=T*2*nt/8;n(.022*Math.cos(L),.728,.033+.022*Math.sin(L),.0054,.003,h,d,"y",12)}a([[0,.696,.032],[0,.325,.032],[0,.266,-.011],[0,.345,-.105],[0,.378,-.285]],.029,p,u,37,14);for(let T of[.645,.613,.36])n(0,T,.032,.039,.03,m,g,"y",8);for(let T of _){const L=.132*T;i(L,.648,-.147,.034,.042,.309,f,u,.007),a([[L,.656,-.005],[L,.602,-.06],[L,.452,-.27]],.012,f,3),a([[L,.763,-.145],[L,.532,-.152],[L,.453,-.231],[L,.45,-.28]],.011,f,u);for(let[H,D,j]of[[.87,.038,.02],[.892,.031,.027],[.918,.021,.036],[.945,.015,.038],[.979,.022,.032]])n(L,H,-.144,D,j,l,u,"y",24);for(let H=0;H<4;H++)e(L,.976,-.144,H*Ge,()=>{n(.026,0,0,.009,.05,p,g,"x",12),r(.049,0,0,.012,.012,.012,l,u)});n(L,.996,-.144,.014,.006,T===1?3294582:9054492,ce.pearl,"y",24)}n(0,.875,-.142,.048,.026,p,u,"y",40),n(0,.928,-.142,.026,.099,p,u,"y",28,.71),a([[0,.963,-.142],[0,1.04,-.134],[0,1.077,-.086],[0,1.07,.01],[0,1.043,.05],[0,1.017,.051]],.014,l,u,36,14),n(0,1.013,.051,.019,.033,m,g,"y",26),n(0,.995,.051,.013,.003,h,d,"y",18),r(0,.986,.051,.004,.008,.004,7841197,ce.glass,9),i(0,1.59,-.205,.692,.923,.032,f,3,.012),i(0,1.59,-.181,.665,.897,.022,7836037,37,.009);for(let T of[-.237,.237])for(let L of[1.148,2.029])i(T,L,-.164,.042,.049,.023,10983801,u,.005),n(T,L,-.15,.006,.007,h,ce.alloy,"z",12);i(0,1.127,-.138,.665,.015,.139,p,u,.006),r(.225,1.152,-.122,.076,.012,.044,8685683,34,18),i(.226,1.173,-.121,.084,.028,.059,11638635,34,.012)}function M(S,w,v=.074){e(S,0,w,0,()=>{n(0,v,0,v*.873,.032,h,d,"x",22),o(0,v,0,v*.824,v*.176,2368551,"x",d),n(0,v,0,v*.587,.048,f,u,"x",20);for(let y of _)i(.027*y,v+.025,-.008,.009,.066,.026,p,3,.002),n(.034*y,v,0,v*.156,.011,9930357,g,"x",6);i(0,v+.065,-.011,.062,.021,.049,l,u,.006),n(0,v+.108,-.009,.018,.084,5262658,u,"y",14),n(0,v+.151,-.009,.022,.021,5721407,3,"y",12)})}function b(){const S=new gn(.502,.414,48,44),w=S.attributes.position;function v(y,R){const E=1-(y/.252)**2,T=.013*Math.sin(R*32+y*9)+.007*Math.sin(R*67-y*12);return[y,R-.036*E,.002-E*(.042+.01*Math.sin(y*18+R*17))+.041*R+T*Math.abs(y)*2.8]}for(let y=0;y<w.count;y++)w.setXYZ(y,...v(w.getX(y),w.getY(y)));S.computeVertexNormals(),e(0,.746,-.176,0,()=>{t(S,0,0,0,1,1,1,3952973,35);const y=(R,E)=>a(Array.from({length:23},(T,L)=>R(L/22)),E,3028531,d,24);for(const R of _){y(E=>v(.5*E-.25,.204*R),.005),y(E=>v(.225*R,.402*E-.201),.003);for(let E=0;E<5;E++){let[T,L,H]=v(.233*R,-.169+E*.081);n(T,L,H+.002,.011,.008,m,g,"z",14),n(T,L,H+.007,.0044,.004,h,d,"z",12)}}i(.011,-.002,-.078,.249,.092,.009,p,u,.003),c("case",.011,-.001,-.084,.234,.081,nt)},-.15);for(let y of _){const R=.32*y;for(let E=0;E<7;E++){const T=2*nt*E/7;e(R,.321,0,0,()=>{n(.023*y,0,.274,.005,.039,m,u,"x",10),n(.047*y,0,.274,.008,.008,f,u,"x",6)},T)}a([[R*.8,.483,.21],[R*.95,.538,.195],[R*.942,.636,.236]],.0085,f,u),e(R*.942,.638,.238,0,()=>i(0,0,0,.029,.066,.026,h,d,.008),.42);for(let E of[-.04,.301])n(.258*y,.677,E,.021,.018,m,u,"y",16),n(.26*y,.697,E,.016,.028,f,3);a([[R*.79,.202,.559],[R*.656,.183,.686],[R*.46,.183,.734],[R*.374,.207,.691]],.0075,h,d,20)}}return{basin:x,wheel:M,wheelchair:b}}function dv(s){const{group:e,draw:t,mobile:n,box:i,tube:r,rod:a,hoop:o,panel:c}=s,{sin:l,cos:h,exp:f,abs:d}=Math,u=ti(1402),g=[-1,1],{silver:_,iron:p,ink:m}=Ti;function x(S){const w=u()*nt,v=new gn(1.256,1.905,96,102),y=v.attributes.position;for(let E=0;E<y.count;E++){const T=y.getX(E),L=y.getY(E),H=d(T),D=Math.sign(T),j=L+.035*l(8*T+w),I=Math.max(0,H-.414),G=Math.max(0,-j-.66),O=H-I+.091*Math.tanh(I*11.79),C=j>.614?.614+.069*Math.tanh((j-.614)*11.5):j+G-.096*Math.tanh(G*10.82),N=I*1.142+G*.784,z=Math.min(.628-H,.9525-d(L)),W=f(-((z-.017)**2)*8971),ee=d(Math.sin((T+.041*l(j*4.5+w))*nt*6)),K=Math.max(0,1.08-(d(L+.12)+.75*H)),$=L*17.3+T*4+l(j*8)+w,k=T*24+L*8.2+l(j*16+T*17),V=1/(1+170*(T+.231*l(L*3.37+.272)+.06)**2),q=.0084*l($+k*1.24)*l(29*T-8*L)+.0031*l(k*3.8+$+w);let te=.768-N+(.009+.016*h(j*10))*l(k)+.013*h(19*T+29*j+w)+.073*K*K;te+=q-.026*V+.009*W-.006*f(-ee*15),te+=.028*f(-((L-.756)**2)*146)-.046*f(-((L-.919)**2)*433);const fe=D*O+.015*l(14*j+2.2*T)+.009*l(j*37+T*16);y.setXYZ(E,fe,te,C+.031*l(T*7.1)+.018*l(18*T+L*6))}v.setIndex(Array.from(v.index.array).reverse()),v.computeVertexNormals();const R=()=>{t(v,0,0,.187,1,1,1,S?12039841:11119265,33);const E=T=>Array.from({length:97},(L,H)=>{let D=T*97+H;return[y.getX(D),y.getY(D)+.002,y.getZ(D)+.187]});for(const T of[0,1,92,101])r(E(T),T===0?.0041:.0026,T===0?Ti.green:10000518,6,84,5)};S?n(S,0,0,0,R):R()}function M(){for(const w of g){const v=new gn(2,2,56,26),y=v.attributes.position;for(let R=0;R<y.count;R++){const E=y.getX(R),T=y.getY(R),L=.378*E*(1-.048*T**6),H=.198*T*(1-.085*E**6),D=Math.max(0,(1-E*E)*(1-T*T)),j=.093*D**.34,I=.011*(.42+d(E)*.59)*l(E*32+T*4.61+1.4*l(19*T)+.8*h(14*E)),G=.047*f(-(L*L*41+H*H*74)),O=.013*E*T+w*(j+.009+(I-G)*D**.24);y.setXYZ(R,L,O,H)}w===1&&v.setIndex(Array.from(v.index.array).reverse()),v.computeVertexNormals(),t(v,0,0,0,1,1,1,14143929,33)}const S=[];for(let w=0;w<=96;w++){let v=2*nt*w/96,y=Math.cos(v),R=Math.sin(v);const E=T=>Math.sign(T)*Math.pow(Math.abs(T),.174);S.push([.373*E(y),.013*E(y)*E(R),.197*E(R)])}r(S,.009,10394498,6,92),r(S.map(([w,v,y])=>[w*1.011,v,y*1.029]),.003,4742742,6,92)}function b(S){for(let w of g){for(let v of[-.903,.903]){let y=w*.445;a(y,.268,v,.027,.062,p,ce.nickel,"y",16);for(const R of[.241,.286,.417])o(y,R,v,.028,.004,Ti.ink,"y",ce.rubber);i(y,.44,v,.087,.063,.118,6315343,3,.013),a(y+w*.048,.437,v,.016,.016,11510145,ce.alloy,"x",6)}i(w*.446,.379,0,.028,.032,1.817,p,3,.004),i(w*.499,.465,0,.024,.047,1.884,11053720,36,.005);for(let v of[-.873,.173]){a(.515*w,.568,v,.035,.062,p,3,"x",22),a(.551*w,.568,v,.018,.014,_,ce.nickel,"x",6);for(let y=0;y<3;y++)o(w*.51,.631+y*.142,v,.018,.004,Ti.ink,"y",ce.rubber)}for(let v of[-1,1])for(let y of[-.367,.377])a(y,.832,v*1.024,.015,.009,7628618,ce.alloy,"z",16),a(y,.832,v*1.03,.009,.005,p,ce.nickel,"z",6)}for(let w of[-.908,.903])a(0,.384,w,.022,.913,_,3,"x");a(0,.367,.512,.037,.872,p,3,"z",16),r([[0,.367,.943],[0,.367,1.037],[-.081,.328,1.074],[-.123,.317,1.075]],.009,_,ce.nickel),a(-.127,.319,1.074,.016,.097,m,ce.bakelite,"x",14),S&&e(-.47,.915,-.46,.037,()=>{o(0,-.011,0,.042,.008,8596514,"z",ce.rubber),i(.015,-.052,.004,.103,.032,.011,9252896,ce.rubber,.005),c("band",.014,-.052,.011,.078,.022,0,0,0,ce.ink)},-.07,-.27)}return{pillow:M,blanket:x,hinges:b}}function pv(s){const{box:e,rod:t,ball:n,hoop:i,group:r,mobile:a,tube:o,panel:c,block:l,rand:h,pick:f,r:d}=s,{cream:u,blue:g,lake:_,ink:p,rust:m,iron:x,silver:M,green:b}=Ti,{vial:S,carton:w,drip:v}=od(s),y=ti(49144),{wheel:R,basin:E,wheelchair:T}=uv(s),{blanket:L,pillow:H,hinges:D}=dv(s);function j($,k){r($,0,k,h(-1,1),()=>{t(0,1.02,0,.016,1.94,M),t(0,.51,0,.023,.84,x);for(let V=0;V<5;V++)r(0,0,0,V*nt*.4,()=>{e(0,.095,.14,.024,.025,.28,x,3),t(0,.052,.27,.043,.04,p,7,"x")});o([[-.204,1.95,0],[-.18,1.9,0],[-.135,2,0],[.135,2,0],[.18,1.9,0],[.204,1.95,0]],.009,x),v(),t(0,1.108,0,.031,.097,5065536,22,"y",17),t(.03,1.1,0,.016,.044,p,20,"x"),t(.056,1.1,0,.029,.014,p,20,"x",14)}),l($,k,.24,.25)}function I($,k,V){r($,0,k,V,E),l($,k,.68,.5)}function G($,k,V=0,q=""){r($,0,k,V,()=>{for(let te of[-.445,.445])for(let fe of[-.9,.9])R(te,fe),t(te,.398,fe,.021,.399,x);e(0,.49,0,1.01,.088,2.08,11250336,36,.021),e(0,.62,0,.96,.18,2,12366747,33,.058),D(q);for(let te of[-1,1]){o([[-.48,.43,te],[-.48,.94,te],[-.43,1.03,te],[.43,1.03,te],[.48,.94,te],[.48,.43,te]],.026,M,3,32);for(let fe=-3;fe<=3;fe++)t(fe*.128,.751,te,.012,.535,x);e(0,.83,te,.88,.185,.042,u,4,.02),c("case",.242,.837,te+.023,.242,.108)}for(let te of[-.51,.51]){for(let fe=0;fe<3;fe++)t(te,.63+fe*.145,-.35,.014,1.06,M,3,"z");for(let fe of[-.88,.18])t(te,.71,fe,.018,.44,x)}r(.02,.76,-.71,.09,H),L(q)}),l($,k,Math.abs(Math.cos(V))*.98+Math.abs(Math.sin(V))*2,Math.abs(Math.sin(V))*.98+Math.abs(Math.cos(V))*2)}function O($,k,V,q){r($,0,k,V,()=>{const te=()=>{for(let fe of[-1,1]){let se=.325*fe;i(se,.321,0,.303,.028,p,"x",7),i(se*1.1,.321,0,.274,.008,M,"x"),i(se,.321,0,.28,.012,M,"x");for(let xe=0;xe<12;xe++)r(se,.321,0,0,()=>t(0,0,0,.0037,.566,x,3,"z",5),xe*nt/12);t(se,.321,0,.049,.134,M,3,"x"),R(se*.79,.477,.088),o([[se*.79,.191,.47],[se*.79,.43,.412],[se*.79,.46,-.166],[se*.79,.93,-.25],[se*.79,1,-.42]],.019,M,3,24),t(se*.79,.995,-.409,.026,.18,p,7,"z"),o([[se*.8,.288,0],[se*.8,.7,.04],[se*.8,.7,.33],[se*.8,.398,.35],[se*.8,.16,.648]],.015,x),e(se*.8,.712,.15,.064,.055,.42,p,7,.018),e(se*.54,.155,.656,.177,.03,.205,3685437,3,.012),o([[se*.74,.2,.38],[-se*.74,.44,.071]],.014,x)}e(0,.49,.12,.496,.071,.49,3622464,35,.026);for(let fe of[-1,1]){const se=fe*.221;o([[se,.52,-.098],[se,.525,.008],[se,.525,.218],[se,.513,.348]],.003,6643533,6,14);for(let xe=0;xe<6;xe++)e(.175*fe,.171,.58+xe*.03,.146,.006,.007,x,22);t(.386*fe,.321,0,.031,.019,x,22,"x",20),t(.398*fe,.321,0,.017,.013,p,3,"x",6);for(let xe=0;xe<5;xe++)t(.257*fe,.995,-.381-.021*xe,.028,.007,p,20,"z",12)}T()};q?a(q,0,0,0,te):te()}),l($,k,.674,.85,q||"")}function C($,k,V,q=""){r($,0,k,V,()=>{for(let te of[-.746,.746])e(te,.264,0,.081,.4,.073,x,3),e(te,.066,0,.079,.077,.58,p,3);e(0,.35,0,2.02,.083,.086,M,3);for(let te=-1;te<=1;te++){const fe=te*.686;r(fe,.66,-.25,0,()=>{e(0,0,0,.665,.43,.088,_,7,.043),e(0,.022,-.052,.562,.09,.025,x,3)},-.163);const se=()=>e(0,0,.224,.66,.113,.495,4025704,35,.04);q?a(q+(te+1),fe,.444,-.194,se):r(fe,.444,-.194,0,se);for(let xe of[-.28,.28])o([[fe+xe,.36,.23],[fe+xe,.36,-.225],[fe+xe,.54,-.301],[fe+xe,.72,-.33]],.021,M)}l(0,0,2.05,.65)})}function N($,k,V){const q=h(.086,.166),te=h(.019,.036),fe=f([5583913,5861466,13881024,5523251]);S($,k,V,te,q,[5583913,5861466,13881024,5523251].indexOf(fe),y()*1.62-.814)}function z($,k,V,q=!1){r($,0,k,V,()=>{for(let fe of[-.344,.344])for(let se of[-.206,.206])R(fe,se,.051),t(fe,.55,se,.014,.83,x);for(let fe of[.214,.54,.89]){e(0,fe,0,.719,.038,.455,M,3);for(let se of[-1,1])e(se*.351,fe+.04,0,.014,.054,.452,x,3),e(0,fe+.04,se*.22,.72,.048,.014,x,3);if(fe>.8){for(let se=0;se<4;se++)S(-.287+se*.073,fe+.02,-.12,.031+se*.001,.119+y()*.072,se,y()-.49);w(-.189,fe+.02,.076,.213,.116,.061,-.19,3),w(-.197,fe+.081,.088,.19,.093,.071,.081,1);for(let se=0;se<5;se++)S(.043+se*.057,fe+.02,-.153,.022,.086+y()*.043,se%2,0)}else{for(let se=0;se<3;se++)S(-.21+se*.083,fe+.02,-.097,.034,.144+y()*.045,se,y()*1.47-.69);w(.161,fe+.02,.063,.219,.144,.092,.072,2),fe<.3&&w(.136,fe+.112,.046,.209,.138,.086,-.147)}}for(let fe of[-1,1]){o([[fe*.334,.844,-.159],[fe*.338,1.017,-.176],[fe*.349,1.047,.003],[fe*.338,1.017,.176],[fe*.334,.844,.16]],.012,M,22,25,10);for(let se of[-.206,.206])for(let xe of[.239,.574,.923])t(fe*.344,xe,se,.021,.039,x,22,"y",14)}const te=()=>{e(0,0,0,.346,.014,.209,11841698,22,.005);for(let se of[-1,1])e(se*.169,.017,0,.009,.044,.203,11841698,22,.004),e(0,.017,se*.101,.348,.044,.009,11841698,22,.004);for(let se=0;se<4;se++)r(-.1+se*.068,.021,.008,se*.28-.43,()=>{t(0,0,0,.012,.127,se%2?6568481:4745049,23,"z",14),t(0,0,.064,.014,.023,u,26,"z",16),t(0,0,-.016,.013,.054,11774859,24,"z",18)})};q?a("tray",.126,.917,.073,te,.071):r(.127,.918,.057,-.074,te),l(0,0,.77,.46)})}function W($,k,V,q=!1){r($,0,k,V,()=>{e(0,1,-.21,1.06,2,.049,g,4);for(let te of[-.51,.51])e(te,1,0,.048,2,.482,11316894,4);for(let te=0;te<7;te++){const fe=.082+te*.316;if(e(0,fe,0,1.02,.035,.474,u,4),te===6)break;if(te<2)r(0,fe+.168,.229+(d()<.3?.13:0),0,()=>{e(0,0,-.173,.974,.285,.352,10398622,4),e(0,.036,.036,.185,.021,.046,x,3)});else if(te%2&&!q)for(let se=0;se<12;se++)r(-.433+se*.077,fe+.143,.02,0,()=>{e(0,0,0,.069,.25,.28,f([b,p,g,u,m]),6),e(0,.021,.143,.045,.087,.006,14670787)},0,h(-.075,.075));else for(let se=0;se<7;se++)N(-.399+.126*se,fe+.021,h(-.08,.135))}l(0,0,1.08,.51)})}let ee=0;function K($,k,V,q,te=2.04){r($,0,k,V,()=>{t(0,2.224,0,.018,te+.16,x,3,"x");for(let xe of[-1,1])t(te/2*xe,1.19,0,.018,2.1,M),t(te/2*xe,.108,0,.02,.46,M,3,"z"),R(te/2*xe,.2,.044),R(te/2*xe,-.2,.044);function fe(){let xe=new gn(te,1.91,120,20),qe=xe.attributes.position;for(let oe=0;oe<qe.count;oe++){let ve=qe.getX(oe)+te/2,Me=qe.getY(oe);qe.setXYZ(oe,ve,Me+1.18+.019*Math.cos(ve*7.2)+.005*Math.sin(19*ve),Math.sin(34*ve+.46*Math.sin(7*ve+Me*2))*(.07+.022*Math.cos(Me*2+ve))+.031*Math.sin(Me*2+ve*5))}xe.computeVertexNormals(),s.draw(xe,0,0,0,1,1,1,10598059,6);for(let oe=0;oe<12;oe++)i((oe+.4)*te/12,2.18,0,.068,.006,M,"x")}const se=a(q||"partition"+ee++,-te/2,0,0,fe);se.userData.fabricWidth=te,l(0,0,te,.12,q||"")})}return{iv:j,basin:I,bed:G,seats:C,chair:O,trolley:z,cabinet:W,curtain:K,bottle:N}}const pn=[-6,-16,-26],Pf=["処置室","四〇二号室","レントゲン室"],mv=[-.92,.43,-.82];function gv(s){const e=nv(s),{box:t,rod:n,ball:i,hoop:r,group:a,mobile:o,tube:c,panel:l,block:h,rand:f,pick:d,r:u,setZone:g}=e,{cream:_,blue:p,lake:m,ink:x,rust:M,iron:b,silver:S,green:w,black:v}=Ti,{iv:y,basin:R,bed:E,seats:T,chair:L,trolley:H,cabinet:D,curtain:j,bottle:I}=pv(e),{button:G,hallLight:O,screw:C,consoleCabinet:N,signal:z}=od(e),W=[-1,1],ee=[],K=[];function $(B,Q,le,re,U=2.25){K.push({id:B,x:Q,y:le,z:re,d:U})}function k(B,Q,le,re,U=0){a(B,U?2.88:3.28,Q,le,()=>{for(let Oe of W)n(.51*Oe,U?.35:.105,0,.006,U?.7:.21,v);a(0,0,0,0,()=>{t(0,0,0,1.37,.101,.254,8947833,4),t(0,-.052,0,1.48,.028,.314,_,3);for(let Ce of W)t(Ce*.684,-.104,0,.059,.093,.24,S,4);const Oe=()=>{for(let Ce of W)n(0,-.112,Ce*.074,.022,1.33,re?15136988:10001038,re?11:4,"x")};re?o(re,0,0,0,Oe):Oe()},0,U)}),re&&!re.startsWith("aux")&&ee.push([B,3.06,Q])}function V(B,Q,le,re=0){a(B,0,Q,re,()=>{if(t(0,1.75,0,le,3.5,.164,15262416,1),t(0,.64,.087,le,1.28,.017,7903637,1),t(0,1.28,.103,le,.037,.028,3755337,4),t(0,.076,.109,le,.152,.061,3425089,4),le>=1.15){n(0,.864,.192,.038,le-.14,8606777,5,"x",26);for(let U of W)i(U*(le/2-.067),.864,.192,.037,.038,.038,5255194,5,13),n(U*(le/2-.079),.864,.192,.04,.021,b,ce.nickel,"x",20);for(let U=-le/2+.18;U<=le/2-.125;U+=.916)n(U,.85,.134,.012,.128,b,3,"z"),n(U,.84,.097,.045,.034,M,3,"z")}})}function q(B,Q){t(B,1.75,Q,.392,3.5,.49,15788761,1),t(B,.63,Q,.405,1.26,.506,8561050,1),t(B,1.27,Q,.416,.049,.518,w,3),t(B,.077,Q,.42,.15,.527,x,4),t(B,3.296,Q,.47,.42,.56,_,1),h(B,Q,.42,.52)}function te(B,Q,le,re,U=0){a(B,0,Q,re,()=>{t(0,.363,0,le,.726,.19,8495772,1),t(0,.736,.02,le,.059,.351,S,4),t(0,.071,.12,le,.142,.039,4474951,3),t(0,3.225,0,le,.55,.24,14933963,1),t(0,2.994,.085,le,.108,.16,6906707,4);for(let Ce of[.823,1.013,2.346,2.44,2.909])t(0,Ce,.03,le,.046,.081,4738629,3);let Oe=(le-.12)/4;for(let Ce=0;Ce<=4;Ce++){let Ze=(Ce-2)*Oe;if(t(Ze,1.844,.032,Ce===2?.076:.038,2.16,.097,5067082,3),t(Ze+.016,1.842,.085,.009,2.12,.012,b,3),Ce<4){let be=Ze+Oe/2;if(u()<.7&&t(be,.94,.084,.162,.025,.05,b,3),u()<.65&&t(be,2.68,.013,Oe-.034,.417,.016,12106919,16),(U||u()<.24)&&t(be,1.67,.001,Oe-.038,1.28,.014,9869713,16),!U&&u()<.3)for(let at=0;at<8;at++){let De=Ze+.03+f(0,Oe-.07),Ve=u()<.5?1.047:2.317,F=f(.032,.185)*(Ve<2?1:-1);const A=new Ut;A.setAttribute("position",new mt([De-.039,Ve,.021,De+.039,Ve,.021,De+f(-.045,.045),Ve+F,.021],3)),A.setAttribute("uv",new mt([0,0,1,0,.5,1],2)),A.computeVertexNormals(),e.draw(A,0,0,0,1,1,1,8621961,7)}}}n(0,1.102,.182,.018,le-.05,b,3,"x");for(let Ce of W)n((le/2-.14)*Ce,1.097,.117,.023,.15,M,3,"z");if(U){const Ce=U===2?21:10;for(let Ze=0;Ze<Ce;Ze++)a(0,2.869-Ze*.092,.194,0,()=>t(0,0,0,le-.12,.081,.021,7501673,4),-.23,.007*Ze);for(let Ze of W)n((le/2-.32)*Ze,2.93-Ce*.055,.223,.005,Ce*.11,5064507)}})}function fe(B,Q,le,re){t(B,3.583,Q,le,.161,re,11184018,1);let U=Math.ceil(le/.79),Oe=Math.ceil(re/.82),Ce=le/U,Ze=re/Oe;for(let be=0;be<=U;be++)t(B-le/2+be*Ce,3.493,Q,.022,.021,re,6776927,4);for(let be=0;be<=Oe;be++)t(B,3.487,Q-re/2+Ze*be,le,.019,.018,6776926,4);for(let be=0;be<U*Oe*.042;be++){let at=B-le/2+Ce*(.5+Math.floor(u()*U)),De=Q-re/2+Ze*(.5+Math.floor(u()*Oe));t(at,3.478,De,Ce-.018,.026,Ze-.018,x);for(let Ve of W)n(at+Ve*.103,3.457,De,.028,Ze,b,3,"z");u()<.7&&a(at,3.309,De,0,()=>t(0,0,0,Ce-.037,.034,Ze-.05,9012854,1),f(-.46,.45),f(-.36,.29)),c([[at-.084,3.5,De],[at+.029,3.2,De+.09],[at-.133,f(2.23,2.97),De-.073],[at+.06,3.18,De-.22],[at+.14,3.5,De]],.008,v,0,22)}}function se(B,Q,le){for(let re=0;re<4;re++){let U=B+.136*re;n(U,3.135,Q,re?.027:.063,le,re===2?8664872:9341559,3,"z");for(let Oe=-le/2+.47;Oe<le/2;Oe+=2.44)n(U,3.135,Q+Oe,re?.044:.078,.082,M,3,"z")}for(let re=-le/2;re<le/2;re+=2.44){t(B+.21,3.033,Q+re,.704,.03,.036,b,3);for(let U of W)n(B+.205+U*.313,3.253,Q+re,.01,.439,x)}}function xe(B,Q,le,re,U,Oe=.82,Ce=.239,Ze=!1){a(Q,le,re,U,()=>{t(0,0,0,Oe+.024,Ce+.023,.045,b,3),l(B,0,0,.026,Oe,Ce,0,0,0,Ze?ce.film:ce.sign)})}function qe(B,Q,le,re,U,Oe,Ce,Ze,be,at){const De=new gn(U,Oe,14,16),Ve=De.attributes.position,F=Q*13.298+re*31.142;for(let A=0;A<Ve.count;A++){const ne=Ve.getX(A)/U,_e=Ve.getY(A)/Oe,pe=.5-_e;let we=at?.003+.018*pe*pe+.006*Math.sin(13*ne+F)*pe+.039*pe**9*(.5+.47*Math.cos(ne*4+F)):6e-4+.011*(2*Math.abs(ne))**6*(.5+_e)**3+.007*(2*Math.abs(_e))**5*(ne+.5);we+=.003*Math.sin(17*ne+F+_e*7)*(.5+_e)*pe,Ve.setZ(A,we)}De.computeVertexNormals(),a(Q,le,re,Ce,()=>e.draw(De,0,0,0,1,1,1,16184035,ce.sign,null,B),Ze,be)}function oe(B,Q,le,re,U,Oe=-Ge,Ce=.257){qe(re,B,Q,le,Ce,Ce*1.406,U,Oe,Oe?0:f(-.08,.08),!1)}function ve(B,Q,le,re,U){a(B,Q,le,re,()=>{const Oe=f(-.073,.067);qe(U,0,0,.006,.469,.653,0,0,Oe,!0);for(let Ce of W)a(Ce*.159,.32+Ce*Oe*.158,.012,0,()=>{t(0,0,0,.106,.043,.002,11771507,24);for(let Ze of W)for(let be=-4;be<5;be++)t(.052*Ze,.0046*be,28e-5,.002+.004*Math.abs(Math.sin(be*3.29+B)),.0047,.0013,11376491,24)},0,.17*Ce)})}function Me(B,Q){a(B,0,Q,-Ge,()=>{t(0,.602,0,.68,1.18,.2,10918784,4),t(0,.602,.104,.62,1.09,.018,5792349,4),n(0,.758,.139,.199,.067,5918010,3,"z",24),r(0,.758,.181,.174,.019,S),l("fire",0,.308,.136,.371,.14),i(0,1.46,.08,.082,.082,.073,16722197,17),n(0,1.46,.035,.129,.072,b,3,"z",16)})}function Fe(B,Q,le,re=2.556,U=1.36){for(let Oe of W)n(B+Oe*U*.384,(re+3.524)/2,Q,.009,3.54-re,x);xe(le,B,re,Q,0,U,.35),l("exit",B,re,Q-.026,U,.34,nt)}function Ae(B,Q){e.setZone("entrance"+Q),a(2.236,0,B,-Ge,()=>{t(0,2.881,0,1.85,1.24,.21,_,1),t(0,2.521,0,1.85,.347,.24,w,4),t(0,2.521,.128,1.664,.254,.022,6124134,7);for(let le of W)t(le*.896,1.169,0,.078,2.34,.292,5397841,3),t(le*.92,1.159,.155,.069,2.32,.062,10063732,4);t(0,2.334,0,1.86,.087,.27,b,3),t(0,.008,0,1.792,.017,.272,7962490,3),o("door"+Q,0,0,.113,()=>{t(0,1.155,0,1.76,2.29,.063,Q===2?6910568:11514522,36,.009),t(0,.16,.039,1.67,.268,.02,b,3),t(0,1.65,.041,.703,.508,.02,x,3),t(0,1.65,.049,.666,.456,.01,3359293,7);for(let re of W){n(.676,1.109,.098*re,.022,.369,S,ce.nickel,"y",24);for(let U of[.951,1.28])n(.676,U,.063*re,.018,.107,b,3,"z")}t(.33,1.08,.036,.356,.149,.006,5327930,ce.nickel,.002),l("slide",.33,1.08,.04,.344,.137);for(let re of W)C(.33+re*.157,1.08,.042,.006);for(let re of W){t(re*.855,1.146,.034,.017,2.227,.009,4603958,ce.rubber,.003);for(let U of[.31,2.066])C(re*.842,U,.042);for(let U of[1.414,1.885])C(re*.346,U,.08,.006)}a(-.633,.504,.037,-.031,()=>{t(0,0,0,.161,.079,.008,5457206,ce.alloy,.003),l("inventory",0,0,.005,.149,.069,0,0,0,ce.ink);for(let re of W)C(re*.071,0,.007,.0037)});for(const re of W){for(let U of[-.82,-.415,0,.415,.82])C(U,.245,.052);for(let U of[-1,1]){t(.35*U,1.65,.064*re,.028,.509,.027,7433565,ce.nickel,.006),t(0,1.65+.246*U,.064*re,.723,.023,.027,7433565,ce.nickel,.006);for(let Oe of[.951,1.28])n(.676,Oe,.047*re,.041,.026,7233869,ce.alloy,"z",20),le(.676,Oe,.061*re)}t(0,1.65,.06*re,.67,.457,.006,4218971,ce.frosted)}function le(re,U,Oe){r(re,U,Oe,.033,.003,S,"z",ce.alloy)}}),h(0,0,1.845,.185,"door"+Q),xe("room"+Q,0,2.528,.16,0,1.29,.288,!0),O(Q),t(1.246,2.235,.424,.102,.303,.719,b,4,.008),t(1.246,2.235,.13,.157,.342,.156,x,ce.nickel,.013);for(let le of W)a(1.246+.055*le,2.235,.424,le*Ge,()=>{l("room"+Q,0,0,0,.706,.284,0,0,0,ce.film);for(let re of W){t(0,re*.144,.001,.721,.014,.011,b,ce.nickel,.003),t(re*.351,0,.001,.014,.293,.011,b,ce.nickel,.003);for(let U of W)C(.342*re,.131*U,.008,.0044)}})}),$("door"+Q,2.22,1.36,B+.12,2.57)}function tt(B,Q,le,re,U=1.221){a(Q,U,le,re,()=>{G(B)}),$(B,Q,U,le,3.04)}g("spine");for(let B=0;B<12;B++){let Q=4.4-B*3.2;te(-2.25,Q,3.2,Ge,B===4||B===10?1:0),q(-2.175,Q+1.6),t(0,3.361,Q+1.6,4.5,.28,.29,11842211,1),B%2===1&&n(-.9,3.424,Q,.068,.096,b),k(0,Q,0,B===0||B===4||B===9?"strip"+B:"auxStrip"+B,B===6?.305:0)}V(0,6,4.5,nt),V(0,-32.4,4.5),t(0,-.094,-13.2,4.62,.188,38.41,16053226,2),h(-2.283,-13,.32,39),h(0,6,4.73,.21),h(0,-32.4,4.74,.21),fe(0,-13.2,4.5,38.4),se(1.518,-13.2,38.4);for(let B of[-1.963,-9.794,-19.62,-29.2])q(2.185,B);Fe(.044,-1.4,"ward"),Fe(-.161,-12.2,"east"),Fe(.164,-22.4,"last");for(let B of[-9.1,-18.527,-29.43])Me(2.041,B);for(let B of[3,-7,-17,-27])for(let Q=0;Q<3;Q++)c([[-1.9,3.425,B],[-1.48,2.939-Q*.093,B-.46],[-.828,3.144-Q*.223,B-2.66],[-.411,3.52,B-3.013]],.008,x,0,26);for(let[B,Q]of[[6,4.928],[1.93,-.172],[-1.828,-3.525],[-5.375,-10.172],[-11.828,-13.525],[-15.375,-23.525],[-25.375,-30.372],[-32.028,-32.4]])V(2.25,(B+Q)*.5,B-Q,-Ge),h(2.25,(B+Q)*.5,.193,B-Q);g("reception"),h(2.25,3.444,.22,3.1),V(4.006,5.117,3.56,nt),V(4.006,1.836,3.56),V(5.777,3.486,3.24,-Ge),t(4,-.1,3.5,3.51,.2,3.4,12958367,2),fe(4,3.5,3.5,3.4),D(5.431,3.102,-Ge),k(3.857,3.33,Ge,"deskbulb"),a(2.24,0,3.429,-Ge,()=>{t(0,.47,0,3.01,.94,.3,m,4),t(0,.957,.066,3.18,.09,.867,10843219,27,.021),t(0,2.96,0,3.15,1.09,.217,_,1);for(let B of[-1.49,-.521,.521,1.49])t(B,1.696,0,.039,1.48,.077,b,3);for(let B of[-1,1])t(B,1.708,0,.92,1.384,.028,5599600,13);o("shutter",0,2.398,0,()=>{t(0,.72,0,1,1.44,.079,7240048,3);for(let B=0;B<16;B++)t(0,.046+B*.09,.049,1,.014,.018,4277823,3)}),xe("night",0,2.644,.138,0,2.2,.386,!0),xe("schedule",1.016,1.694,.057,0,.638,.751),l("poster",-1.353,1.636,.055,.207,.301,0,0,-.085),av(e),sv(e),t(0,1.028,.305,.437,.051,.31,w,6),o("ticket",0,1.056,.305,()=>l("ticket",0,.006,0,.334,.22,-.047,-Ge,0,ce.film));for(let B=0;B<6;B++)oe(.816,1.005+.003*B,.282,"log",f(-.24,.24),-Ge,.229);n(.424,1.099,.186,.06,.193,7044204,3,"y",28),n(.424,1.196,.186,.057,.002,v,7,"y",28),r(.424,1.198,.186,.059,.0035,b,"y",ce.nickel),r(.424,1.014,.186,.059,.004,x,"y",ce.rubber);for(let B=0;B<7;B++)a(.424+f(-.036,.036),1.192,.193+Math.cos(B*1.927)*.026,0,()=>{n(0,0,0,.006,.205,B%3?1651758:11764025,5,"y",6),n(0,.112,0,.006,.019,12887924,5,"y",7,.258),n(0,.123,0,.0018,.006,x,7,"y",7,.04)},f(-.19,.19),f(-.181,.17))}),h(2.045,3.441,.643,3.013),$("desk",1.964,1.197,3.43,2.462),xe("roster",2.05,1.741,.655,-Ge,1.678,.776,!0),a(2.018,0,1.221,-Ge,()=>{for(let B=0;B<3;B++)z("dot"+B,0,1.961-.229*B,0,.046)}),$("roster",2,1.62,.652),xe("map",.03,1.7,5.853,nt,1.64,.924,!0),$("map",.03,1.54,5.81),T(-1.612,3.305,Ge),L(-1.13,-.437,.802,"runner"),y(-1.695,-1.31),H(1.602,-2.22,-.21),E(-1.192,-6.848,-.136),y(-1.541,-8.184),T(1.633,-7.64,-Ge),H(-1.613,-11.25,.183),L(1.24,-11.86,-2.6),T(-1.579,-14.52,Ge),E(1.215,-17.64,.249),y(1.781,-18.78),L(-1.403,-21.057,.752),T(1.643,-21.36,-Ge,"jumpSeat"),H(-1.69,-24.23,nt),L(.866,-27.345,-.707),T(-1.723,-29,Ge);for(let B of[-2.648,-6.133,-8.513,-12.664,-17.401,-21.526,-28.312,-29.671])ve(2.149,1.82,B,-Ge,d(["poster","aid","notice","chart"]));for(let B of[-6.02,-16.006,-26.25])a(2.09,2.625,B,-Ge,()=>{n(0,0,0,.243,.067,6708046,3,"z",52),l("clock",0,0,.042,.457,.457),r(0,0,.041,.224,.013,9600603,"z",ce.alloy),r(0,0,.049,.213,.004,b,"z",ce.nickel),n(0,0,.047,.015,.009,x,ce.bakelite,"z",24),C(0,0,.053)});for(const B of[-.68,.68])t(B,1.177,-32.235,1.34,2.354,.083,6517617,4),t(B,1.691,-32.175,.911,.449,.068,x,7),n(B*.244,1,-32.14,.033,.556,b);xe("toStaff",0,2.636,-32.21,0,1.166,.357,!0),xe("noentry",0,1.389,-32.106,0,1.232,.29),$("endwall",0,1.44,-32);for(let[B,Q]of pn.entries()){const le=Q+1.55;Ae(le,B),g("bay"+B),V(6.46,Q-4,8.48,0),V(6.46,Q+4,8.48,nt);for(let re of W)h(6.46,Q+re*4,8.48,.23);if(h(10.62,Q,.26,8),B===2)V(10.62,Q,8,-Ge);else for(let re of[Q-2,Q+2])te(10.62,re,4,-Ge,B===0?1:2);fe(6.45,Q,8.41,8),t(6.45,-.098,Q,8.41,.196,8,B===0?14477279:B===1?14010543:11186095,2);for(let re=0;re<2;re++)k(4.38+3.66*re,Q,Ge,re===1?"roomlamp"+B:"",re?.03:.196),se(3.019+6.374*re,Q,8);for(let[re,U]of[[Q-4,le-.928],[le+.928,Q+4]]){const Oe=(re+U)/2;t(2.348,.615,Oe,.04,1.23,U-re,8756365,1),t(2.362,1.236,Oe,.05,.056,U-re,w,3),t(2.362,.08,Oe,.06,.16,U-re,x)}xe("exit",2.446,2.622,le,Ge,1.115,.28,!0),ve(2.391,1.786,Q-.463,Ge,"notice"),ve(6.184,1.834,Q+3.895,nt,B===2?"film":"aid");for(let re=0;re<3;re++)l("chart",3.61+re*.34,1.768,Q-3.886,.31,.423,0,0,f(-.083,.075))}g("treatment"),j(6.915,-7.62,0,"drape",2.46),E(6.978,-8.736,Ge),y(8.08,-8.106),tt("call0",6.97,-9.706,0,1.407),$("drape",6.866,1.38,-7.63,2.364),H(5.599,-6.915,.181,!0),D(3.68,-9.495,0,!0),D(4.804,-9.495,0),R(9.735,-9.568,0),R(8.933,-9.568,0),t(9.756,1.793,-6.31,.123,2.043,2.164,4610391,3),t(9.678,1.78,-6.31,.04,1.876,2,10071724,7),h(9.74,-6.322,.188,2.16),t(7.744,.684,-2.845,2.72,.102,.886,12105890,4,.024);for(let B of W)for(let Q of W)n(7.744+B*1.281,.341,-2.845+Q*.351,.027,.685,b);for(let B=0;B<13;B++)I(7.97+f(-.918,.916),.737,-2.766+f(-.191,.168));h(7.744,-2.845,2.72,.886),oe(6.81,.746,-2.972,"note0",.061),$("note0",6.81,.82,-3.013),L(4.897,-3.186,2.69),xe("ward1",6.988,2.51,-9.828,0,1.368,.345,!0),g("beds");for(let B=0;B<3;B++){const Q=4.133+B*2.403;E(Q,-18.506,0,B===1?"sheet":""),B<2&&(j(Q+1.143,-18.46,Ge,"",2.469),y(Q+1.375,-17.459)),xe("no"+B,Q,1.664,-19.813,0,.645,.264,!0),n(Q,1.308,-19.825,.052,.661,b,3,"x"),B!==1&&l("chart",Q,1.072,-17.452,.24,.33)}a(7.011,1.16,-19.774,0,()=>{t(0,0,0,.129,.163,.047,12497562,ce.pearl,.011),n(0,0,.029,.038,.017,b,ce.nickel,"z",28),n(0,0,.047,.026,.031,x,ce.rubber,"z",18);for(let B=0;B<7;B++)n(0,0,.064+.006*B,.017-B*.001,.004,x,ce.rubber,"z",18);for(let B of W)C(0,.065*B,.026,.006)}),c([[7.011,1.16,-19.681],[7.051,1.141,-19.63],[7.147,1.004,-19.392],[7.146,.41,-19.183],[7.092,.081,-19.093],[7.015,.031,-18.861],[6.833,.024,-18.257],[6.53,.033,-18.138],[6.553,.025,-18.005]],.008,3551526,ce.rubber,63),o("cord",6.536,0,-17.462,()=>{c([[.017,.025,-.543],[.012,.023,-.174],[-.052,.023,.096],[0,.051,.18]],.008,3551526,ce.rubber,26);for(let B=0;B<6;B++)n(0,.051,.157+.007*B,.012+B*.001,.005,x,ce.rubber,"z",14);t(0,.055,.289,.128,.09,.197,_,36,.029),t(0,.056,.289,.129,.007,.199,6179389,ce.rubber,.003),n(0,.104,.289,.048,.013,x,ce.nickel,"y",32),r(0,.112,.289,.043,.004,10653288,"y",ce.alloy),i(0,.112,.289,.041,.022,.041,15677475,21,30);for(let B of W)n(B*.042,.099,.349,.005,.004,b,ce.nickel,"y",12)}),$("cord",6.532,.469,-17.184,2.394),tt("call1",6.529,-17.419,0,.836),D(9.711,-12.535,nt),D(8.588,-12.535,nt),H(4.362,-12.848,nt),L(7.501,-13.369,-2.308),oe(4.373,.999,-13.07,"note1",.04),$("note1",4.373,1.06,-13.07),xe("ward2",6.68,2.322,-19.798,0,1.36,.34),g("radiology"),a(7.61,0,-27.32,0,()=>{t(0,.309,0,.807,.638,1.21,p,4,.048),t(0,.773,0,1.003,.267,2.67,6056038,4,.073),t(0,.952,0,.883,.111,2.495,9999488,7,.041),t(.855,1.647,-.439,.323,3.294,.393,9473667,4,.029),t(.46,2.25,-.438,1.386,.274,.253,m,4,.038),n(0,2.05,-.439,.279,.462,S,4,"y",24),n(0,1.821,-.439,.193,.17,x,3,"y",18),t(0,1.719,-.439,.411,.113,.394,_,4,.017);for(let B of W)a(.497*B,.784,.027,B*Ge,()=>{t(0,0,0,2.474,.195,.018,3488566,3,.009),t(0,0,.009,2.09,.087,.019,b,ce.nickel,.009);for(let Q of[-1.139,-.85,0,.85,1.139])C(Q,0,.022,.01);for(let Q=-5;Q<=5;Q++)t(.187*Q,.075,.012,.083,.012,.006,x,ce.rubber)}),n(.854+B*.11,1.691,-.236,.019,3.162,S,ce.nickel,"y",16),t(B*.168,1.621,-.453,.033,.113,.229,b,ce.nickel,.009);for(let[B,Q]of[[2.201,.278],[1.936,.281],[1.865,.28],[1.807,.197]])r(0,B,-.439,Q,.012,x,"y",ce.rubber),r(0,B+.018,-.439,Q,.006,S,"y",ce.nickel);n(0,1.648,-.44,.126,.053,x,ce.rubber,"y",36),n(0,1.613,-.44,.099,.021,3753026,ce.glass,"y",36),t(0,1.721,-.237,.363,.078,.014,3422517,ce.rubber,.004);for(let B of W){const Q=B*.124;n(Q,1.723,-.209,.032,.061,x,ce.bakelite,"z",32),n(Q,1.723,-.177,.022,.005,12825482,ce.alloy,"z",20);for(let le=0;le<14;le++)n(Q+Math.cos(le*.449)*.032,1.723+Math.sin(le*.449)*.032,-.201,.003,.035,3290935,ce.rubber,"z",7);C(Q,1.723,-.172)}for(let B=-8;B<=8;B++)t(.009*B,1.709,-.229,.002,B%4?.012:.027,.003,_,ce.paper);for(let B=-13;B<=13;B++){let Q=B*.084;a(.282*Math.sin(Q),1.899,-.439+.282*Math.cos(Q),Q,()=>t(0,0,0,.004,B%4?.017:.033,.003,x,ce.rubber))}t(.855,1.606,-.185,.359,.534,.129,12235932,4,.027),t(.855,1.624,-.113,.318,.438,.019,5593425,3,.01),t(.855,1.736,-.096,.264,.16,.022,x,ce.bakelite,.01),l("meter",.855,1.736,-.083,.237,.136);for(let B of W){for(let le of[1.421,1.821])C(.855+B*.142,le,-.099);let Q=.855+B*.077;n(Q,1.52,-.084,.052,.056,x,ce.bakelite,"z",32),r(Q,1.52,-.082,.056,.006,b,"z",ce.nickel),a(Q,1.52,-.048,0,()=>t(0,.006,0,.022,.089,.023,_,ce.pearl,.006),0,B*.67),c([[Q,1.344,-.201],[Q,1.193,-.152],[Q+B*.051,.825,-.302],[Q,.62,-.441]],.014,v,ce.rubber,18)}c([[.84,2.469,-.492],[.254,2.813,-.663],[-.383,2.486,-.559],[-.18,2.193,-.527]],.019,2566441,ce.rubber,33),c([[.838,2.464,-.412],[.234,2.95,-.367],[-.316,2.533,-.307],[0,2.199,-.401]],.022,v,7,28),h(0,0,1,2.71),h(.8,-.446,.4,.4)}),a(10.394,0,-24.463,-Ge,()=>{t(0,1.684,0,2.24,1.15,.233,6780017,3);for(let B=-1;B<=1;B++){let Q="film"+(B+1);t(B*.651,1.677,.139,.63,.916,.046,792349,7),o(Q,B*.651,1.677,.165,()=>l("film",0,0,0,.585,.875,0,0,0,ce.film)),B===0&&o("haunted",0,1.677,.17,()=>l("haunt",0,0,0,.585,.875,0,0,0,ce.film))}}),$("film",10.19,1.534,-24.474),tt("call2",10.317,-23.136,-Ge),D(9.487,-29.495,0,!0),D(4.036,-29.518,0),j(5.26,-26.25,0,"",2.667),H(3.33,-26.3,Ge),L(5.633,-29.123,.41),N(),h(7,-22.428,2.516,.661);for(let B=0;B<8;B++)oe(6.36,1.04+B*.004,-22.483,"log",f(-.326,.363));oe(7.601,1.045,-22.546,"note2",.187),$("note2",7.601,1.14,-22.596),xe("ward3",7.232,2.164,-29.818,0,1.594,.32,!0);for(let B=5;B>-32;B-=3){g("floor"+Math.floor(B/9));for(let Q=0;Q<58;Q++){let le=d(W)*(Q<35?f(1.318,2.048):f(.03,1.93)),re=B+f(-1.09,1.66),U=f(.012,.092);a(le,.009,re,f(0,nt),()=>{if(Q%4===0)t(0,0,0,U,f(.008,.035),U*.629,d([9208427,11246980,6575684]),1);else{let Oe=d([8671781,6438952,4601123,13212240,7758385]);i(0,0,0,U*.406,U*.109,U,Oe,15,5)}},f(-.157,.17),f(-.12,.13))}for(let Q=0;Q<6;Q++){let le=f(-1.945,1.942),re=B+f(-.871,.875);oe(le,.008+f(0,.005),re,d(["chart","log","chart","notice"]),f(-nt,nt),-Ge,f(.127,.243))}}for(let B=0;B<3;B++){g("bay"+B);for(let Q=0;Q<36;Q++)oe(f(2.774,10),.011+f(0,.007),pn[B]+f(-3.77,3.686),d(["chart","log","notice","chart"]),f(-nt,nt),-Ge,f(.137,.236))}g("canopy");for(let B=-31;B<=8;B+=4.97){const Q=f(-6.4,-4.1);n(Q,1.82,B,.181,10,4338473,5,"y",10,.49);for(let le=0;le<9;le++){const re=f(-.34,4.366),U=f(-.816,1.398),Oe=f(.616,2.066),Ce=f(-2.243,2.45);c([[Q,re,B],[Q+U*.34,re+Oe*.42,B+Ce*.227],[Q+U,re+Oe,B+Ce]],.024,3878434,5,6,5);for(let Ze=0;Ze<19;Ze++){let be=f(.488,1.041),at=Q+U*be+f(-.447,.39),De=re+Oe*be+f(-.51,.44),Ve=B+Ce*be+f(-.561,.524);a(at,De,Ve,f(0,nt),()=>i(0,0,0,.088,.019,.16,d([10519093,7689009,8863261,7694897,10895637]),15,5),f(-.8,.8))}}}for(let B of[2.96,-3.18,-10.124,-18.655,-26.48])for(let Q=0;Q<6;Q++){let le=f(-2.601,-2.46),re=f(1.66,2.95),U=B+f(-.299,.292),Oe=f(.339,1.797);c([[le,re,U],[le-.036,re-Oe*.3,U+.09],[le,re-Oe*.7,U-.06],[le,re-Oe,U+.11]],.006,4797983,0);for(let Ce=0;Ce<18;Ce++)a(le,re-Oe*Ce/18,U+f(-.115,.191),f(-1,1),()=>i(0,0,0,.033,.052,.015,d([4345888,8418598,7232295]),15,6))}for(let B=0;B<4;B++)a(3,1,-13,B*Ge,()=>l(null,0,0,-32,64.05,29,0,0,0,ce.sky));return iv(e),fv(e,{ceiling:fe,pipes:se,wall:V,fluo:k,sign:xe,windowBay:te,chairs:T,chair:L,iv:y,paper:oe,target:$,trolley:H,flyer:ve,cabinet:D,bottle:I}),e.flush(),{...e,lights:ee,spots:K}}function bv(s,e){const t=new fo,n=new Eo,i=Array.from({length:5},()=>new Pn(1,1,{type:e.texture.type,depthBuffer:!1,minFilter:Jt,magFilter:Jt})),r={img:{value:null},stepUV:{value:new Pe},isFirst:{value:0}},a=new Nn({depthTest:!1,depthWrite:!1,uniforms:r,vertexShader:`varying vec2 v;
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
   }`}),o=new sn(new gn(2,2),a);return o.frustumCulled=!1,t.add(o),{maps:i.map(c=>c.texture),resize(c,l){for(let h of i)c=Math.max(1,Math.ceil(c*.5)),l=Math.max(1,Math.ceil(l*.5)),h.setSize(c,l)},render(){let c=e;for(let l of i)r.img.value=c.texture,r.stepUV.value.set(.891/c.width,.891/c.height),r.isFirst.value=+(c===e),s.setRenderTarget(l),s.render(t,n),c=l}}}function xv(s,e){const t=s.getContext(),n=e.texture.type===ei?t.RGBA16F:t.RGBA8,i=t.getInternalformatParameter(t.RENDERBUFFER,n,t.SAMPLES),r=t.getInternalformatParameter(t.RENDERBUFFER,t.DEPTH_COMPONENT24,t.SAMPLES);return Math.max(0,...Array.from(i).filter(a=>a<=4&&r.includes(a)))}function vv(s,e){const t=ti(56246),n={time:{value:0},weather:e.weather,lit:e.lamp,beam:e.lampDir,light:e.lampPos,sky:e.surge,day:e.sunset},i=new Nn({uniforms:n,transparent:!0,depthWrite:!1,side:mn,vertexShader:`varying vec3 world;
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
   }`}),r=new sn(new gn(38.34,2.116),i);r.position.set(-2.235,1.89,-13.2),r.rotation.y=Math.PI/2,s.add(r);const a=new Ut,o=2160,c=[];for(let f=0;f<o;f++){let d=-2.54-t()*4.2,u=t()*7.8,g=t()*41-33.1;for(let _=0;_<2;_++)c.push(d,u,g)}a.setAttribute("position",new mt(c,3));const l=new xu(a,new Nn({transparent:!0,depthWrite:!1,blending:ro,uniforms:n,vertexShader:`uniform float time,sky;varying float alpha;
    void main(){
       float a=fract(position.z*913.39);float u=float(gl_VertexID%2);
       vec3 p=position;
       p.y=mod(p.y-time*(6.3+2.92*a),7.8)-2.33-u*(.093+.079*a);
       p.z+=.18*p.y+.096*sin(time*.37);
       vec4 v=modelViewMatrix*vec4(p,1.);
       alpha=(.022+.119*a)*(.2+u*.8)*smoothstep(-12.,-2.,v.z)*(1.+2.76*sky);
       gl_Position=projectionMatrix*v;
    }`,fragmentShader:`varying float alpha;
    void main(){gl_FragColor=vec4(.255,.443,.609,alpha);}`}));s.add(l);const h=[];for(const[f,d]of[[-.423,-1.645],[.212,-14.1],[4.692,-6.244],[8.858,-24.809]]){const u=new en;for(let g=0;g<4;g++){let _=new sn(new Ps(.0056,6,4),new cs({color:6455175}));_.position.set(f+t()*.04,0,d+t()*.057),u.add(_)}s.add(u),h.push(u)}return f=>{n.time.value=f.t;for(const[d,u]of h.entries())for(const[g,_]of u.children.entries()){let p=((f.t*.763+d*.35-g*.013)%1+1)%1;_.position.y=3.289-4.9*(p/.763)**2,_.scale.y=(1+p*12)/(1+g*.16),_.visible=_.position.y>.01}}}const fd=s=>Math.min(1,Math.max(0,s)),Yn=s=>(s=fd(s),s*s*(3-2*s)),{sin:qt,cos:_v,PI:Zs,exp:aa}=Math;function Mv(s){const e=[];for(const n of Object.values(s.moving)){if(n.name==="cord"){const g=n.children[0].geometry,_=g.attributes.position,p=_.array.slice();let m=NaN;e.push(()=>{const x=n.userData.origin.z-n.position.z;if(x!==m){m=x;for(let M=0;M<_.count;M++){const b=p[M*3],S=p[M*3+2],w=fd((S+.543)/.677);w>=1||(_.setX(M,b+.348*x*qt(2*Zs*w)*qt(Zs*w)),_.setZ(M,S+x*(1-Yn(w))))}_.needsUpdate=!0,g.computeVertexNormals()}});continue}const i=n.userData.fabricWidth;if(!i&&n.name!=="sheet")continue;const r=n.children[0].geometry,a=r.attributes.position,o=a.array.slice();a.setUsage(ep);const c=new Float32Array(21),l=new Float32Array(21),h=new Float32Array(21),f=new Float32Array(21),d=i||1;n.children[0].frustumCulled=!1;let u=-1;e.push((g,_)=>{let{x:p,z:m,t:x}=g,M=Math.hypot(p-n.position.x,m-n.position.z);const b=n.userData.pull??-1;if(b<u||_===0&&u<0)for(let S of[c,l,h,f])S.fill(0);if(u=b,!(M>12&&b<0)){if(i){const S=b>=0,w=(1-Yn((M-.9)/2.2))*(1.3+.6*qt(x*3)),v=S?Yn((b-.024)/.746):0,y=Math.max(1,Math.ceil(_*144)),R=_/y;for(let T=0;T<y;T++){l[0]=v;for(let L=1;L<=20;L++){let H=L/20;const D=S?Yn((b-.023-H*.254)/.751):0,j=(l[L-1]+l[Math.min(20,L+1)]-2*l[L])*1230;c[L]+=R*((D-l[L])*(274-H*83)+j-c[L]*(19-6*H));const I=(h[L-1]+h[Math.min(20,L+1)]-2*h[L])*931;f[L]+=R*(I-44*h[L]-7.7*f[L]+(c[L]*3.91+w*1.28+qt(x*1.17+H*4)*.453)*H)}for(let L=1;L<=20;L++){l[L]+=c[L]*R,h[L]+=R*f[L];const H=(S?.192:.098)*L/20;Math.abs(h[L])>H&&(h[L]=Math.sign(h[L])*H,f[L]*=-.13)}}for(let T=0;T<2541;T++){const L=T/121|0,H=T%121/120,D=L/20,j=o[T*3],I=o[T*3+1],G=Math.min(1.039,Math.max(0,l[L]));let O=H*Zs*24+.78*qt(I*1.74+j*3.176)+.66*D*qt(x*2.08+j*7.171);const C=D*.017*qt(j*2.14+x*1.34+I),N=Math.sin(D*Zs)*.018*c[L]*H;let z=j*(1-.853*G)+N+.0077*qt(O*2)*G+C,W=I+(.046*c[L]+.026*G)*D*D*H+.006*qt(x*2.3+j)*D*D,ee=o[T*3+2]*(1-G)+G*.113*qt(O)+h[L]*(.36+.64*H)+C+.014*D*qt(9*j+x+I*2);a.setXYZ(T,z,W,ee)}const E=(a.count-2541)/12;for(let T=2541;T<a.count;T++){let L=(Math.floor((T-2541)/E)+.4)/12;a.setX(T,o[T*3]-L*d*.853*v)}}else for(let S=0;S<a.count;S++){let w=o[3*S],v=o[3*S+1],y=o[3*S+2];const R=Math.exp(-((w-.045)**2*12+(y+.217)**2*3.76)),E=b-Math.hypot(w,y+.136)*.23,T=b<0?.022*(.52+.48*qt(x*2.36)):.207*aa(-((E-.504)**2)*41)-.067*Yn((E-.568)*6.65),L=E>.66?Math.sin((E-.66)*24)*aa(-(E-.66)*4.3):0,H=T*R+L*.041*R;a.setXYZ(S,w-.35*H*w,v+H,y-.26*H*(y+.1))}a.needsUpdate=!0,r.computeVertexNormals()}})}let t=0;return n=>{const i=Math.min(.09,Math.max(0,n.t-t));t=n.t;for(const r of e)r(n,i)}}function yv(s,e,t){const n={value:0},i=Array.from({length:8},()=>He()),r=i.map(()=>He()),a=He(),o=He(),c=He(),l=He(),h=He(),f=He(),d=new fn,u=d.clone();let g=-1,_=0,p=!1;e.updateWorldMatrix(!0,!0),e.traverse(M=>{if(!M.isSkinnedMesh)return;const b=M.geometry,S=b.attributes.position,w=new Float32Array(S.count*4),v=new Float32Array(S.count*3),y=M.matrixWorld.clone().invert();for(let E=0;E<S.count;E++){l.fromBufferAttribute(S,E).applyMatrix4(M.matrixWorld);const{x:T,y:L,z:H}=l,D=Math.abs(T),j=Yn((1.09-L)/.54)*Yn((L-.168)/.178),I=Yn((D-.144)/.171)*(1-Yn((D-.484)/.137))*Yn((L-.7)/.19);w.set([j,I,T,H],E*4),v.set([T,L,H],E*3)}b.setAttribute("bindPoint",new nn(v,3)),b.setAttribute("drape",new nn(w,4));const R=M.material;R.side=mn,R.emissive.setRGB(.015,.019,.028),R.roughness=.757,R.normalMap&&R.normalScale.setScalar(.763),R.onBeforeCompile=E=>{E.fragmentShader=`varying vec3 restP;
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
     transformed+=(toLocal*vec4(drift,0.)).xyz;`)}});const m=Sv(s,t),x=wv(s,e);return(M,b)=>{if(n.value=b?.breach?1:0,!b){p=!1;return}const S=Math.min(.082,Math.max(.001,M-g)),w=!p||g>M||M-g>.17||o.distanceTo(s.position)>1.01||Math.abs(d.dot(s.quaternion))<.4;g=M,p=!0,s.updateMatrixWorld(!0),u.copy(s.quaternion).invert(),a.copy(s.position).sub(o).applyQuaternion(u).divideScalar(S),w&&(c.set(0,0,0),a.set(0,0,0),_=b.rush||0,r.forEach(E=>E.set(0,0,0)),i.forEach(E=>E.set(0,0,0))),h.copy(a).sub(c).multiplyScalar(-1/S).clampLength(0,42),c.lerp(a,1-aa(-S*14)),o.copy(s.position),d.copy(s.quaternion);const v=((b.rush||0)-_)/S;_=b.rush||0;const y=Math.ceil(S*144),R=S/y;for(let E=0;E<y;E++){for(let T=1;T<8;T++){let L=T/7;f.copy(h).multiplyScalar(.46*L),f.x+=.52*qt(3.2*M+2.2*L)+(b.walking?3.17*qt((b.distance||0)*4.17):0),f.y+=Math.abs(v)*.94*L+(b.invert?11:0),f.z+=.742*_v(2.86*M-2*L)-v*4.638*L,f.addScaledVector(i[T],-205+79*L).addScaledVector(r[T],-13+5*L),f.addScaledVector(i[T-1],284).addScaledVector(i[T],-568).addScaledVector(i[Math.min(T+1,7)],284),r[T].addScaledVector(f,R)}for(let T=1;T<8;T++)i[T].addScaledVector(r[T],R).clampLength(0,.124)}m(M,S,b,w,h),x(M,S,b,w,h)}}function Sv(s,e){const t=e.Head,n=ti(1761),i=t.matrixWorld.clone().invert(),r=new et,a=He(),o=He(),c=new Ut,l=[],h=[],f=184,d=20,u=d+1,g=new nn(new Float32Array(6*u*f),3),_=new nn(new Float32Array(6*u*f),3);c.setAttribute("position",g),c.setAttribute("color",_),t.getWorldPosition(o);for(let w=0;w<f;w++){const v=w%2?1:-1,y=w%5===0,R=v*(y?.026+n()*.039:.061+n()*.032),E=y?.09:.039+n()*.044,T=y?.133+n()*.238:.313+n()*.205,L=He(R,.063+n()*.043,E).add(o).applyMatrix4(i),H=51e-5+n()**2*.00337,D=Array.from({length:u},()=>({p:He(),last:He()}));h.push({joint:L,segments:D,width:H,length:T,side:v,front:y});const j=.006+n()*.015;for(let I=0;I<u;I++){const G=2*(w*u+I);for(let O=0;O<2;O++)_.setXYZ(G+O,j*.9,j*.81,j*.77);I<d&&l.push(G,G+1,G+2,G+2,G+1,G+3)}}c.setIndex(l);const p=new sn(c,new lr({side:mn,vertexColors:!0,roughness:.636,metalness:.857}));p.material.onBeforeCompile=w=>{w.fragmentShader=w.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight*=.28;
#include <opaque_fragment>`)},p.frustumCulled=!1,s.add(p);const m=He(),x=He(),M=He(),b=He(),S=He();return(w,v,y,R,E)=>{r.copy(s.matrixWorld).invert().multiply(t.matrixWorld),o.setFromMatrixPosition(r);let T=Math.ceil(v*105),L=v/T;for(let H=0;H<f;H++){const{joint:D,segments:j,width:I,length:G,side:O,front:C}=h[H],N=G/d;m.copy(D).applyMatrix4(r);for(let z=0;z<T;z++){j[0].p.lerp(m,R?1:1/(T-z));for(let W=1;W<=d;W++){let{p:ee,last:K}=j[W],$=j[W-1].p,k=W/d;x.copy(ee),M.set(m.x+O*.018*k,m.y-G*k,m.z+.038*qt(k*Zs)+.035*k),R?ee.copy(M):(a.copy(ee).sub(K).multiplyScalar(aa(-L*7.48)),ee.add(a).addScaledVector(E,.68*L*L),ee.y+=(y.invert?12.6:-9.8)*L*L,ee.x+=qt(w*3+k*5+H)*.82*L*L,y.invert||ee.lerp(M,L*(1.7-k))),S.copy(ee).sub(o),S.y*=.711,S.lengthSq()<.0144&&(S.normalize().multiplyScalar(.12),S.y/=.711,ee.copy(o).add(S)),ee.y<1.455&&!y.invert&&Math.abs(ee.x)<.231&&(ee.z=Math.max(ee.z,.118+.027*qt(k*4))),b.copy(ee).sub($).normalize(),ee.copy($).addScaledVector(b,N),K.copy(R?ee:x)}}for(let z=0;z<=d;z++){let W=j[z].p,ee=I*(1-z/(d+.176))*Yn(z*.29),K=2*(u*H+z);g.setXYZ(K,W.x-ee,W.y,W.z-.22*ee),g.setXYZ(K+1,W.x+ee,W.y,W.z+.25*ee)}}g.needsUpdate=!0,c.computeVertexNormals()}}function wv(s,e){const t=[],n=ti(34821),i=new et,r=He();let a=null;if(e.traverse(x=>{x.isSkinnedMesh&&(a=x)}),!a)return()=>{};const o=a.geometry.attributes.position;for(const[x,M,b]of[[-89,1439,71],[-85,1460,68],[-73,1444,56],[-68,1445,63],[-62,1444,71],[-52,1446,89],[117,1481,59],[117,1481,59],[83,1487,62],[95,1456,68],[88,1491,61],[63,1454,72],[77,1449,71],[86,1450,56],[95,1456,68],[99,1443,66],[109,1445,48],[116,1438,58],[126,1451,38],[128,1446,36]]){const S=He(x*.001,M*.001,b*.001);let w=-1,v=1/0;for(let y=0;y<o.count;y++){let R=r.fromBufferAttribute(o,y).applyMatrix4(a.matrixWorld).distanceToSquared(S);R<v&&(v=R,w=y)}v<1e-4&&t.push({index:w,at:S,side:Math.sign(x)})}const c=new Ut,l=12,h=l+1,f=t.length*9,d=[],u=[],g=new nn(new Float32Array(6*h*f),3),_=new nn(new Float32Array(6*h*f),3);c.setAttribute("position",g),c.setAttribute("color",_);for(let x=0;x<f;x++){const M=Math.floor(x/9),b=t[M],S=x%9===0,w=.0031+n()*.011,v=n()*6.28,y=S?.00477:41e-5+.00243*n()**2,R=.108+qt(M*1.21)*.021+n()*(S?.046:.089);u.push({a:b,phase:v,w:y,fall:R,dx:(n()-.5)*.014,dz:-.003+.013*n(),bend:He(),speed:He(),prev:He()});for(let E=0;E<h;E++){let T=2*(h*x+E);for(let L=0;L<=1;L++){const H=w*(1-.37*L);_.setXYZ(T+L,H*.85,H*.773,H*.714)}E<l&&d.push(T,T+1,T+2,T+2,T+1,T+3)}}c.setIndex(d);const p=new sn(c,new lr({side:mn,vertexColors:!0,roughness:.609,metalness:.731}));p.frustumCulled=!1,s.add(p),p.material.onBeforeCompile=x=>{x.fragmentShader=x.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight*=.24;
#include <opaque_fragment>`)};const m=He();return(x,M,b,S,w)=>{i.copy(s.matrixWorld).invert().multiply(a.matrixWorld);for(const R of t)a.getVertexPosition(R.index,R.at).applyMatrix4(i);const v=Math.ceil(120*M),y=M/v;for(let R=0;R<f;R++){const{a:E,phase:T,w:L,fall:H,dx:D,dz:j,bend:I,speed:G,prev:O}=u[R],C=E.at;S&&(I.set(0,0,0),G.set(0,0,0),O.copy(C)),m.copy(O).sub(C).multiplyScalar(9/M).addScaledVector(w,.41).clampLength(0,18),O.copy(C);for(let N=0;N<v;N++)G.addScaledVector(m,y).addScaledVector(I,-151*y).multiplyScalar(aa(-y*13)),I.addScaledVector(G,y).clampLength(0,.061);for(let N=0;N<=l;N++){const z=N/l,W=z*z,ee=b.invert?-1:1,K=2*(R*h+N),$=C.x+D+E.side*z*.008+qt(z*3.023+T+x*1.58)*z*.011+I.x*W,k=C.y-ee*H*z+I.y*W,V=C.z+j+.021*qt(z*Zs*.751)+.016*z+I.z*W,q=L*(1-z**1.84)*(.964+.137*qt(T+z*13))*Yn(z*4.92);g.setXYZ(K,$-q,k,V-q*.241),g.setXYZ(K+1,$+q,k,V+q*.279)}}g.needsUpdate=!0,c.computeVertexNormals()}}const Ev=Math.PI*2,_o=s=>Math.min(1,Math.max(0,s)),Yt=(s,e)=>Math.exp(-(s*s)/(e*e)),ws=(s,e,t)=>{let n=_o((s-e)/(t-e));return n*n*(3-2*n)};function Cf(s){const e=new en;return s.add(e),e}function An(s,e,t,n=0,i=0,r=0){const a=new sn(e,t);return a.castShadow=a.receiveShadow=!0,a.position.set(n,i,r),s.add(a),a}function Ln(s,e={}){return new lr({color:s,roughness:.75,...e})}function oa(s,e,t,n,i=48){const r=[],a=[],o=[],c=[],l=new Ut,h=t.length;for(let d=0;d<h;d++){const[u,g,_,p=0,m=0]=t[d];for(let x=0;x<=i;x++){const M=x/i*Ev,b={x:p+g*Math.sin(M),y:u,z:m+_*Math.cos(M),r:_,w:g,a:M,s:Math.cos(M),d:1,c:new st(1,1,1)};if(n&&n(b,d),r.push(b.x,b.y,b.z),a.push(...b.c.multiplyScalar(b.d).toArray()),c.push(x/i,d/(h-1)),d&&x){const S=d*(i+1)+x;o.push(S-i-2,S-i-1,S-1,S-1,S-i-1,S)}}}l.setAttribute("position",new mt(r,3)),l.setAttribute("color",new mt(a,3)),l.setAttribute("uv",new mt(c,2)),l.setIndex(o),l.computeVertexNormals();const f=l.attributes.normal;for(let d=0;d<h;d++){const u=d*(i+1),g=u+i,_=He().fromBufferAttribute(f,u).add(He().fromBufferAttribute(f,g)).normalize();f.setXYZ(u,..._.toArray()),f.setXYZ(g,..._.toArray())}return An(s,l,e)}function Yl(s,e=.16){const t=[];for(let n=1;n<s.length;n++){const i=s[n-1],r=s[n],a=Math.max(1,Math.ceil((r[0]-i[0])/e));for(let o=0;o<a;o++)t.push(i.map((c,l)=>c+(r[l]-c)*o/a))}return t.push(s.at(-1)),t}function Tv(s){const t=document.createElement("canvas");t.width=t.height=384;const n=t.getContext("2d"),i=ti(s?587048:17664),r=n.createImageData(384,384);for(let o=0;o<384;o++)for(let c=0;c<384;c++){const l=c/384,h=o/384,f=(o*384+c)*4,d=.49*Math.sin(30*l-14*h)*Math.cos(53*h)+.4*Math.sin(173*l+71*h)*Math.cos(108*h-92*l)+.21*Math.cos(316*l+392*h),u=241-14*i()+d*(s?22:10);r.data.set([u,u-d*5,u-2,255],f)}n.putImageData(r,0,0);for(let o=0;o<(s?14:5);o++){let c=32+i()*320,l=8;n.strokeStyle=s?"#40395939":"#25556020",n.lineWidth=.67+i()*1.67,n.beginPath(),n.moveTo(c,l);const h=i()-.5;for(let f=0;f<36;f++)c+=h*13+(i()-.5)*14,l+=i()*13,n.lineTo(c,l),i()<.145&&(n.bezierCurveTo(c-2,l+11,c-12,l+14,c-22,l+22),n.moveTo(c,l));n.stroke()}for(let o=0;o<3600;o++)n.fillStyle=o%4?"#6c45351f":"#73513b36",n.fillRect(i()*384,i()*384,.1+i()*1.16,.1+i()*1.3);const a=new Bl(t);return a.colorSpace=Zt,a}function Av(s,e,t,n,i,r){const a=An(s,new Ps(1,22,11),e,0,n*.698,i);a.scale.set(t,n*(r?.298:.249),.096),a.rotation.x=-.085}function Rv(s,e,t,n,i){const r=e===4,a=[1.002,.999,.936,.802,1.138][e]*(i?.889:1),o=[7.119,7.946,7.424,5.654,6.35][e]*(i?1.121:1),c=Cf(s),l=[-2.934,-.915,1.073,2.911,-3.784][e],h=[8.23,8.524,8.339,7.763,3.285][e];c.position.set(l,h,r?-.358:.14-.081*Math.abs(l));const f=[],d=r?[.294,.37,.336]:[.441,.318,.241],u=r?[1.111,1.021,.906]:[1,.863,.764];let g=c;for(let p=0;p<3;p++){const m=Cf(g);f.push(m),g=m,p&&(m.position.y=o*d[p-1]);const x=d[p]*o,M=u[p]*a,b=M*(r?.918:.821),S=p===2,w=[[-.68,.16,.15],[-.47,.73,.67],[-.17,.997,.978],[0,1,1],[.12,.98,.972],[.18,.955,.926],[.42,.914,.892],[.604,.887,.86],[.715,.907,.866],[.77,.936,.881],[.844,.932,.85],[.91,.899,.844],[.984,.831,.801],[1.027,.771,.744],[1.069,.63,.585],[1.101,.147,.148]];S&&w.splice(5,20,[.212,.943,.939],[.336,.953,.95],[.603,.939,.921],[.786,.867,.859],[.89,.728,.758],[.948,.588,.535],[.981,.419,.341],[1,.02,.018]);const v=w.map(([y,R,E])=>[y<0?y*M:y*x,R*M,E*b,0,S?-.117*ws(y,.25,.85):0]);oa(m,t,Yl(v,.103),y=>{const R=y.y/x,E=(Yt(R-.012,.021)+Yt(R-.102,.015)+Yt(R-.166,.017))*_o(y.s);y.z+=.041*Yt(R,.24)*Math.sin(y.a*7)-.042*E,y.d=(1-.179*E)*(.904+.088*y.s+.073*Math.sin(y.a*8)*Yt(R-.379,.53)),y.c.g*=1-.122*Yt(R-.072,.252),i&&(y.d*=.714+.193*Math.sin(y.a*7+p)*Yt(R-.61,.54),S&&(y.d*=1-.423*ws(R,.27,.706)))},24),S&&Av(m,n,M*.683,x,b*.828-.082,i)}const _=[.166,.023,-.142,-.321,.746][e];return(p,m,x)=>{c.rotation.z=_*x+(r?.253:0),c.rotation.y=r?.648:0;const M=_o(p*(1-.036*e)),b=Math.sin(e*3.72)*.041;f[0].rotation.x=-(r?.217+.403*M:.093+b+m*.27+M*(i?.516:.496)),f[1].rotation.x=-(r?.178+.476*M:.181+m*.64+M*(i?1.212:.86)),f[2].rotation.x=-(r?.047+.506*M:.128+m*.303+M*(i?.756:.58)),r&&(f[1].rotation.z=-.423-.291*M)}}function Pv(s){const e=Ln(13812647),t=Ln(9970456),n=Ln(7156263);oa(s,t,[[-3.86,3.07,2.42],[-3.79,3.221,2.569],[-2.07,3.168,2.489],[-1.98,3.005,2.34]]);for(const o of[-3.67,-2.18])oa(s,n,[[o,3.266,2.583],[o+.059,3.266,2.566]]);const i=An(s,new Xi(3.811,1.143,.091),e,0,-2.899,2.581),r=document.createElement("canvas");r.width=320,r.height=96;const a=r.getContext("2d");a.fillStyle="#fff3db",a.fillRect(0,0,320,96),a.fillStyle="#371811",a.font="bold 45px serif",a.fillText("４０２",11,63);for(let o=166;o<305;o+=7)a.fillRect(o,9,1+Math.abs(Math.sin(o))*4,78);i.material.map=new Bl(r),i.material.map.colorSpace=Zt}function Cv(s,e){const t=Ln(e?10524791:2898242,{roughness:.964,vertexColors:!0}),n=e?-7.6:-5.4,i=Yl([[-51,6.7,6.2],[-34,6.33,5.97],[-18,5.407,4.97],[n-3.656,5.296,4.813],[n-2.664,4.211,3.524],[n-2.497,4.423,3.671],[n-.242,4.25,3.423],[n,4.054,3.312],[n+.038,3.731,3.134],[n-.04,3.19,2.615],[n-.135,2.87,2.217]],.245);oa(s,t,i,r=>{const a=r.y-n;let o=Math.sin(r.a*6+Math.cos(r.a*5)+r.y*.43)*.068;o+=Math.sin(r.a*13+r.y*.7)*.024+Math.sin(a*1.972+1.8*Math.sin(r.a*2+.87))*Yt(a+6,4)*.068,o*=.18+.82*(1-ws(a,-4,-2.6)),r.d=1+o*3.4+.053*Math.cos(r.y*12.53),r.d*=1-.51*Yt(a+2.657,.173)-.32*Yt(a+.321,.084),r.x*=1+o,r.z*=1+o,r.y+=.325*Math.sin(r.a*3+.746)},64)}function Lf(s){const e=new en,t=Tv(s),n=Ln(s?12035999:12228739,{vertexColors:!0,roughness:s?.47:.592,map:t,bumpMap:t,bumpScale:.022}),i=Ln(s?5521474:13740692,{roughness:.39}),r=Yl([[-21,4.621,3.784,-.214,-.258],[-10,3.611,2.81,0,0],[-4,3.088,2.359,0,0],[-1.89,2.941,2.222,0,0],[-1.187,2.99,2.196,.048,0],[-.581,3.121,2.182,.084,0],[.12,3.093,2.1,.057,0],[1.391,3.545,2.18,-.151,.048],[2.915,4.179,2.15,-.439,.032],[3.791,4.398,2.008,-.623,.074],[4.712,4.346,1.897,-.576,.082],[5.564,4.177,1.711,-.306,.067],[6.5,3.988,1.562,-.109,.08],[7.541,4.018,1.409,-.021,.02],[8.169,3.99,1.197,.017,.011],[8.673,3.53,.934,-.167,0],[9.08,3.128,.521,-.229,-.013],[9.364,2.387,.234,-.313,-.025],[9.43,.074,.037,-.702,0]],.128);oa(e,n,r,c=>{const{x:l,y:h,s:f}=c,d=_o(f*1.897),u=ws(h,.8,8.43),g=.78+Math.sin(h*.867+l)*.17,_=[-2.918,-.93,1.103,2.844].reduce((S,w,v)=>{const y=l-w*(.403+.584*u);return S+Yt(y,.291+.139*u)*(Yt(h-4.66,6.1)*.137+Yt(h-8.043,.759)*.211)},0),p=l-(.319*h-1.744+Math.sin(h*1.91)*.137+Math.cos(h*.427)*.398),x=(Yt(p,.134)+Yt(p+.697*(h-3)+.345*Math.sin(h*3.341),.127)*ws(h,2,3.73))*d*Yt(h-3.8,5.176),M=Yt(h+1.667-.152*f,.09)+.61*Yt(h+.993-.088*f,.061);c.z+=d*((s?1.36:1)*_+.086*x-.047*M),c.z-=.083*(1-d)*ws(h,2,5),c.d=1-.16*M-.09*(1-d)-.12*x,c.c.r*=1-.296*x;const b=Yt(h-8,.74)*(s?.203:.094);c.c.g*=1-b,s&&(c.d*=.771+.189*g+.135*Math.sin(h*3.01+l*.93)*Math.cos(h+l*3.12),c.c.g*=1-.083*Math.cos(c.a*3+h*.6),c.c.b*=1+.11*Math.sin(c.a*4-h*.9)),h>7.46&&(c.y-=ws(h,7.46,8.93)*.231*Math.max(0,l))},88),Cv(e,s),s&&Pv(e);const a=Array.from({length:5},(c,l)=>Rv(e,l,n,i,s));function o(c,l,h){for(let f=0;f<5;f++)a[f](c,l,h)}return{arm:e,pose:o}}const Lv=s=>{const e=Math.min(1,Math.max(0,s));return e*e*(3-2*e)},Bn=(s,e,t)=>Lv((s-e)/(t-e)),Dv=(s,e,t)=>s+(e-s)*t;function Nv(s,e,t){const n=new en,i=new en,r=new en;s.add(n,i,r);const a=Ln(13747367),o=Ln(1382683),c=Ln(8941930,{metalness:.784}),l=new la([He(0,3.8,0),He(.03,7,0),He(-1.1,11,0),He(-8,16.7,1.3),He(-10,20,.2),He(-14,32,0),He(-36,56,0)]);An(n,new fa(l,82,.343,16),o);for(let g=0;g<6;g++)An(n,new Qr(.516-g*.02,.57-g*.021,.21,20),o,0,3.81+g*.28);An(n,new nr(5.42,8.02,3.831,5,1.196),a),An(n,new nr(5.447,8.06,.194,3,.076),c);for(const[g,_,p,m]of[[2.104,1.946,.28,o],[1.93,2.088,.11,c],[1.674,2.157,.091,o]]){const x=An(n,new Qr(g,g,p,48),m,0,.643,_);x.rotation.x=Math.PI/2}An(n,new Ps(1,36,16),Ln(10428696,{roughness:.29,emissive:6556931}),0,.649,2.144).scale.set(1.545,1.545,.816);for(const g of[-1.649,1.649])An(n,new Ps(.17,12,8),c,g,-2.78,1.83);const f=Ln(15196625);An(i,new nr(9.42,10.27,.101,2,.035),f);const d=[];for(let g=0;g<5;g++){const _=new gn(8.66,7.94),p=_.attributes.uv,m=t.get("print"+g);for(let M=0;M<p.count;M++)p.setXY(M,(m%10+.01+p.getX(M)*.98)/10,1-(Math.floor(m/10)+.99-p.getY(M)*.98)/10);const x=An(i,_,Ln(5852999,{map:e,roughness:.866}),0,.57,.062);d.push(x)}An(r,new Xi(12.6,15.57,.12),f);const u=Ln(6441785);for(let g=0;g<13;g++)An(r,new gn(g%5===0?5.64:10.5,g?.053:.533),u,g%5===0?-2.39:0,6.11-g*.853,.076);return An(r,new gn(1.83,1.22),Ln(9183771),3.866,-5.936,.079),g=>{const _=Un[qi.get(g)];i.visible=_?.photo!=null,r.visible=!!_&&!i.visible,n.visible=!_;for(let p=0;p<5;p++)d[p].visible=_?.photo===p}}function Iv(s,e,t){const n=new fo,i=new $t(48,1,.113,95),r=new en,a=new en,o=new en;n.add(r),r.add(a,o),r.scale.setScalar(.01);const c=Lf(!1),l=Lf(!0);a.add(c.arm,l.arm);const h=Nv(o,e,t),f=new ll(16249310,2.882),d=new zu(10668761,5848119,.609),u=new ll(11658215,1.396);f.position.set(-.162,.286,.382),u.position.set(.4,-.062,-.337);const g=new xo(16716808,0,.32,2);return n.add(f,d,u,g),f.castShadow=!0,Object.assign(f.shadow.camera,{left:-.325,right:.325,top:.325,bottom:-.325,near:.025,far:1.26}),f.shadow.camera.updateProjectionMatrix(),f.shadow.mapSize.set(1024,1024),f.shadow.bias=-271e-6,f.shadow.normalBias=.00138,f.shadow.radius=2.4,(p,m)=>{const{sec:x,held:M,id:b,amount:S,full:w}=m;if(S<1e-4)return;i.aspect=p,i.position.z=.44*Math.max(1,.807/p),i.updateProjectionMatrix();const v=M?Bn(x,.429,.682)*(1-Bn(x,1.39,1.846)):0,y=M?Bn(x,.573,.767)*(1-Bn(x,1.342,1.681)):0,R=M?Bn(x,.677,1.122)*(1-Bn(x,1.286,1.754)):0,E=w?Bn(x,1.222,1.62):M?Bn(x,1.417,1.817):Bn(x,.481,.838),T=M?Bn(x,.661,.814)*(1-Bn(x,1.296,1.641)):0,L=Bn(x,M?1.706:.746,M?2.116:1.18),H=Math.sin(x*87.1)*R*.218;a.position.set(4.1+(1-S)*23+H-T*2.43,-5.78-(1-S)*33-1.87*T+Math.cos(x*61.16)*R*.136,2.17+1.1*T+3.846*L),a.rotation.set(-.143+.079*T-.156*E,-.267-.039*T,.635+.077*T-.041*E,"ZXY"),c.pose(.089+E*.47+.121*y,R*.144+.081,1.218-.81*R-.816*E),l.arm.visible=M&&v>1e-4,l.arm.position.set(-7.164-(1-v)*36+H,.772+(1-v)*11-.84*T,4.388+4.11*(1-y)-.461*R),l.arm.rotation.set(-.051*y,.092+.036*T,Dv(-2.11,-1.782,v),"ZXY"),l.pose(y,.025+.019*R,1.718-1.579*y),h(b),w&&(l.arm.position.y+=1.48*Bn(x,1.119,1.612),l.pose(y*.742,.019,1.388-1.25*y)),o.position.set(-8.153+(1-S)*-14-T*2.5+E*3.126,7.934-(1-S)*31-T*1.93-(b?2.597:4.743)*E,-6.423+1.04*E),o.rotation.set(-.178-.126*E,-.079-.227*E,b?.203-.351*E:.374),f.intensity=2.287-.632*y-.247*R,g.position.set(-.086,.093,-.008),g.intensity=b?0:.00173*S;const D=s.autoClear;s.autoClear=!1,s.shadowMap.needsUpdate=!0,s.render(n,i),s.autoClear=D}}const{sin:oi,cos:Fv,PI:Ar,abs:Uv}=Math,Ms=(s=0,e=0,t=0)=>new J(s,e,t),Df=s=>yo.smoothstep(s,0,1);function kv(s,e,t){const n=new et,i=Ms(),r=Ms(),a=Ms(),o=Ms(),c=Ms();function l(p){return e[p].getWorldPosition(i),i.applyMatrix4(n)}const h={};for(const p of["Left","Right"])for(const m of["Leg","Foot","ForeArm","Hand"]){const x=e[p+m];h[p+m]=x.getWorldPosition(Ms()).distanceTo(x.parent.getWorldPosition(Ms()))}function f(p,m,x,M,b,S){const w=p+(m?"Arm":"UpLeg"),v=p+(m?"ForeArm":"Leg"),y=p+(m?"Hand":"Foot"),R=h[v],E=h[y];c.set(x,M,b).sub(l(w));const T=yo.clamp(c.length(),Uv(R-E)+1e-4,R+E-3e-4);r.copy(c).normalize(),m?o.set(S*.82,.1,-1):o.set(.57*S,-1,.65),o.addScaledVector(r,-o.dot(r)).normalize();const L=(R*R-E*E+T*T)/(2*T);a.copy(r).multiplyScalar(L).addScaledVector(o,Math.sqrt(Math.max(0,R*R-L*L))),t(w,v,a.x,a.y,a.z),c.copy(r).multiplyScalar(T).sub(a),t(v,y,c.x,c.y,c.z)}function d(p,m,x,M){for(const[b,S]of["Index","Middle","Ring","Pinky"].entries())for(let w=1;w<=3;w++){const v=e[p+"Hand"+S+w];v&&(v.quaternion.copy(v.userData.rest),v.rotateZ(m*x*(1+.061*b)*(w===1?.82:1)),w===1&&v.rotateY(m*(b-1.37)*M))}}function u(){s.updateMatrixWorld(!0),n.copy(s.matrixWorld).invert()}function g(p,m){const x=m.distance||0,M=.762,b=x/M,S=oi(2*Ar*b),w=Fv(4*Ar*b),v=m.grab||0,y=m.dip||0,R=.018*oi(p*3.46),E=.494+.026*w-.09*y+.147*v+R,T=.985-E;s.position.y+=m.invert?T:-T,u(),t("Hips","Spine",.157*S,.354,1),t("Spine","Spine1",-.237*S,-.295+.42*v,1),t("Spine1","Spine2",-.121*S,-.276+.38*v,1),t("Spine2","Neck",.051*S,-.088+.746*v-.25*y,1),t("Neck","Head",.15*S,.631+v,1);const L=oi(38*p)*Math.pow(Math.max(0,oi(2.255*p)),17);t("Head","HeadTop_End",-.274+.136*S+.135*L+(m.tilt||0),1,-.497+.191*y+.219*L+.16*oi(p*1.523));for(const[H,D]of[["Left",1],["Right",-1]]){const j=(b+(D>0?.5:0))%1,I=Math.max(0,(j-.552)/.448),G=oi(Ar*I),O=M*(.276-j+Df(I)),C=D<0?v:0;f(H,!0,D*(.234+.086*G+.04*C),T+.057+.112*G+.639*C,.463+O+.33*C,D),t(H+"Hand",H+"HandMiddle1",.235*D,-.282-.454*G+.74*C,1),d(H,D,.069+.271*G+.489*C,.116);const N=(j+.48)%1,z=Math.max(0,(N-.626)/.374),W=M*(.313-N+Df(z));f(H,!1,D*(.159+.051*oi(Ar*z)),T+.094+.095*oi(Ar*z),-.424+W,D),t(H+"Foot",H+"ToeBase",D*.2,-.53,-1)}return E}function _(p,m){u();const x=m.breach,M=m.rush||0;t("Hips","Spine",-.051,.87,.56),t("Spine","Spine1",.03,.87,.732),t("Spine1","Spine2",.07,1,.961+.479*x),t("Spine2","Neck",.014,.522,1),t("Neck","Head",-.127,.79,1),t("Head","HeadTop_End",-.34+.36*M+.086*oi(p*3.72),1,-.044+.173*oi(5*p));for(const[b,S]of[["Left",1],["Right",-1]]){const w=S===1?1:0,v=Math.min(1,x*(w?2.37:1.28));f(b,!0,S*(.21+.124*v-.115*M),1.314-.113*v-.211*w*v+.29*M,.367+.174*w+.205*v+.167*M,S),t(b+"Hand",b+"HandMiddle1",-.26*S,-.64+M*.58,.355+.641*M),d(b,S,.288+.239*M+.127*oi(p*7+S),.151)}}return{crawl:g,emerge:_}}const ud=s=>Math.max(0,Math.min(1,s)),hn=s=>{const e=ud(s);return e*e*(3-2*e)},qs=(s,e,t)=>s+(e-s)*t,mc=(s,e,t)=>s+t*Math.atan2(Math.sin(e-s),Math.cos(e-s)),ts=(s,e,t,n,i)=>hn((s-e)/(t-e))*(1-hn((s-n)/(i-n)));class Ov{constructor(e){this.g=e,this.mirrorSpot=e.world.spots.find(t=>t.id==="find0"),this.outage=null,this.crawler=null,this.watcher=null,this.shot=null,this.relay=0,this.shadows=0,this.nextSound=15,this.huntAfter=0}turnOff(e,t,n){const i=this.g,r=e===0?4.4:.28,a=e===0?3.2:3.08,o=e===0?12:11;this.outage={at:i.t,axis:e,dir:t,z:t>0?r-(o-1)*a:r,step:a,count:o,final:n},this.relay=0,i.noise("switch",.26,.64,[e,this.outage.z]),i.noise("fuse",-.1,.76),i.encounters.add("追い消し")}cut(){if(!this.outage)return[0,1,-10,0];const{g:e,outage:t}=this,n=e.t-t.at;let i=(n-.53)/.44;n>1.16&&(i=1.43+Math.max(0,n-2.13)/(.322-.105*e.found/us));const r=1-hn((n-(t.final?8.1:6.55))/2.13);return[t.z,t.dir,t.step*i,r]}flow(e){const{g:t,outage:n}=this;if(!n)return;const i=this.cut();if(!i[3]){this.outage=null;return}if(this.relay<n.count&&i[2]>=this.relay*n.step){const r=this.relay++,a=n.z+r*n.step*n.dir,o=Math.max(-.86,Math.min(.86,((n.axis-t.x)*Math.cos(t.yaw)-(a-t.z)*Math.sin(t.yaw))*.12));t.noise("switch",0,.524+Math.min(.64,r*.052),[n.axis,a]),t.noise("relay",o,.16+.5/(1+Math.abs(t.z-a)*.16)),r===1&&t.noise("breath",-.51,.41)}}beginCrawl(e,t,n){const i=this.g,r=t>0?Math.min(10.8,i.z+31.54):Math.min(10.8,(e===0?4.71:1.16)-i.z);r<5.61||(i.stamp(n),this.crawler={axis:e,dir:t,z:i.z-r*t,at:i.t,distance:0,next:0,contact:null,key:n,overhead:n==="overhead"},i.noise("wet",0,.61,[e,i.z-r*t]),i.noise("scrape",-.106,.607))}crawl(e){const{g:t,crawler:n}=this;if(!n)return;if(Math.abs(t.x-n.axis)>1.97||t.room!==-1||t.t-n.at>9.83){this.crawler=null,this.huntAfter=t.t+6,n.contact||t.noise("gown",.771,.32);return}const i=t.t-n.at,r=(t.z-n.z)*n.dir,a=(2.17+t.found*.147+1.65*hn((i-2.16)/.39))*(.84+.16*Math.sin(n.distance*16.49)),o=Math.max(0,Math.min(r-1.374,a*e*hn((i-.523)/.894)));if(n.z+=o*n.dir,n.distance+=o,n.distance>=n.next){const c=Math.round(n.next/.381)%2?1:-1;t.noise(n.overhead?"knock":"palm",0,.261+.36*hn((7-r)/6),[n.axis+c*.273,n.z+n.dir*.63]),n.next+=.381}i>.646&&t.look(n.axis,n.z)>.61&&t.encounters.add(n.overhead?"天井の患者":"床を這う患者"),r<1.49&&!n.contact&&(n.contact=t.t,t.stamp("clutch"),t.hit("濡れた掌・"+n.key,"snare",-.293,.882),t.noise("gown",.481,.629),t.noise("whisper",-.83,.839),t.encounters.add("耳元の息")),n.contact&&t.t-n.contact>.785&&(this.crawler=null,this.huntAfter=t.t+9.7,t.noise("wet",.91,.72))}take(e,t=null){const n=this.g;if(this.shot)return;const i=e==="mirror",r=e==="grip",a=i?3.581:r?2.117:1.182;this.shot={kind:e,id:t,at:n.t,len:a,source:[n.x,n.z,n.yaw,n.pitch]},n.vx=n.vz=n.stride=0,n.muteUntil=n.t+a,n.msg("",0),i?(n.stamp("emerge"),n.encounters.add("鏡の向こう"),n.noise("drop",.243,.93),n.noise("silver",-.12,.684),n.wait(.679,()=>n.noise("cloth",-.26,.583)),n.wait(.889,()=>n.noise("glassTap",-.18,.96)),n.wait(1.48,()=>{n.noise("gown",-.258,.811),n.noise("scrape",.31,.82)}),n.wait(2.321,()=>{n.hit("鏡から伸びる指","snare",.038,.862),n.noise("whisper",-.559,.812)}),n.wait(2.942,()=>n.noise("wet",-.217,.91))):(n.noise("cloth",.351,.57),r&&(n.stamp("gripped"),n.encounters.add("離さない手"),n.wait(.633,()=>{n.hit("手首・"+(t||"cord"),"snare",-.4,.7),n.noise("cloth",.242,.739)}),n.wait(.948,()=>n.noise("beat",0,.346)),n.wait(1.292,()=>n.noise("whisper",.628,.634)),n.wait(1.761,()=>n.noise("gown",-.43,.53))))}tickShot(){const{g:e,shot:t}=this;!t||e.t-t.at<t.len||(this.shot=null,t.id?e.ui.open(t.id):t.kind==="mirror"?e.msg("鏡の内側に、指で書いた跡がある。"):t.kind==="grip"&&e.msg("離れた手が、私の指をボタンに戻した。",2.45))}inspect(e){const t=this.g,n=Un[e];if(t.collected(e))return t.ui.open(n.id);e<3?t.papers[e]=!0:t.finds[e-3]=!0,t.stamp("picked"+e),t.stamp("acquired"),t.sequence.push(e);const i=t.found;this.nextSound=t.t+5.79,(i===2||i===5||i===8||i===10)&&t.stamp("layer"+i),e===3&&!t.has("emerge")?this.take("mirror",n.id):[2,7,10].includes(i)&&(i===10||t.since("gripped")>6)?this.take("grip",n.id):n.photo!=null?this.take("reach",n.id):(t.noise("cloth",-.08,.64),t.ui.open(n.id))}archive(e){const t=this.g;if(t.room!==4||t.found<3||t.has("shelved")){this.watcher=null;return}!this.watcher&&t.x<18.7&&t.z<-9.59&&t.z>-12.06&&t.look(20.482,-10.713)>.741&&(this.watcher={x:20.482,z:-10.713,at:t.t,distance:0,seen:0,catch:0,turned:!1,next:.18},t.noise("breath",-.21,.587),t.encounters.add("書架のあいだ"));const n=this.watcher;if(!n)return;const i=t.look(n.x,n.z),r=t.z>-12.12&&t.z<-9.55,a=Math.hypot(n.x-t.x,n.z-t.z);if(i>.711&&r)n.seen+=e,n.turned&&n.distance>.65&&(t.noise("whisper",.56,.516),n.turned=!1,a<1.978&&!n.catch&&(t.hit("書架から覗く目","snare",.236,.72),n.catch=t.t));else if(n.seen>.243&&i<.22){n.turned=!0;const o=Math.max(15.17,t.x+1.169),c=Math.max(0,Math.min(n.x-o,(1.891+.493*t.found)*e));n.x-=c,n.distance+=c,n.distance>n.next&&(t.noise("other",.349,.674,[n.x,n.z]),n.next+=.612)}(a<1.183||t.z<-12.312||t.z>-9.143)&&!n.catch&&(t.noise("scrape",-.487,.29),n.catch=t.t),n.catch&&t.t-n.catch>.772&&(t.stamp("shelved"),this.watcher=null)}enter(){const e=this.g;e.room<0||(e.room===3&&e.once("exchange",e.x>16.12,()=>{e.noise("line",.66,.62),e.wait(.924,()=>e.noise("whisper",-.66,.522)),e.encounters.add("切れない内線")}),e.room===4&&e.once("drawer",e.z<-12.72&&e.look(18.74,-15.84)>.63,()=>{for(let t=0;t<3;t++)e.wait(.28+t*.234,()=>e.noise("knock",0,.748,[18+t*.694,-15.7]));e.wait(.962,()=>e.noise("scrape",.62,.684)),e.encounters.add("ひとりでに開く棚")}),e.room===5&&e.once("telecast",e.x>15.05&&e.look(18.52,-23.43)>.49,()=>{e.noise("snow",-.13,.68);for(let t=0;t<3;t++)e.wait(.714+t*.316,()=>e.noise("chair",.671-t*.53,.251));e.encounters.add("砂嵐の視線")}),e.room===6&&e.once("waterline",e.look(16.81,-30.24)>.43||e.z<-29.9,()=>{e.noise("silver",-.234,.481),e.wait(.455,()=>e.noise("wet",.516,.627,[16.8,-30.2])),e.wait(1.412,()=>e.noise("other",-.743,.49)),e.encounters.add("空の浴槽")}))}trigger(e){const t=this.g;if(this.flow(e),!t.ticket||t.end||this.shot)return;this.enter();const{x:n,z:i,room:r,found:a}=t,o=Math.abs(n)<1.838?0:Math.abs(n-12.39)<1.65?12.39:null;if(t.room===0&&t.has("basin")&&!t.has("emerge")&&t.since("basin")>1.81&&n>8.18&&n<10.18&&i>-9.09&&i<-6.996&&t.look(n<9.334?8.933:9.735,-9.738)>.755&&t.t>t.muteUntil){this.take("mirror");return}if(!this.outage&&o!==null&&t.t>t.muteUntil&&t.since("breaker")>10.91){const c=Math.cos(t.yaw)<-.763,l=Math.cos(t.yaw)>.749;let h="";t.cleared&&!t.has("flight")&&l&&i>-20?h="flight":!t.has("longHall")&&l&&i<-2.48&&i>-16.1?h="longHall":a>=4&&!t.has("reverse")&&c&&i<-13.87?h="reverse":a>=8&&!t.has("late")&&l&&i>-12&&(h="late"),h&&(t.stamp(h),t.stamp("breaker"),this.turnOff(o,c?-1:1,h==="flight"))}if(this.archive(e),!this.crawler&&o!==null&&t.t>this.huntAfter&&t.t-t.hitAt>1.83&&t.t>t.muteUntil){const c=Math.cos(t.yaw)>.74?1:Math.cos(t.yaw)<-.779?-1:0;if(c&&(c>0?i>-25:i<-6.6)){let l="";a>=7&&t.has("firstCrawl")&&!t.has("overhead")&&t.since("acquired")>1.733?l="overhead":t.cleared&&!t.has("lastCrawl")&&t.since("permit")>2.77?l="lastCrawl":a>=6&&!t.has("stalker")&&t.since("acquired")>2.15?l="stalker":!t.has("firstCrawl")&&(t.since("longHall")>2.041&&i<-5.2||o!==0&&i<-4)&&(l="firstCrawl"),l&&this.beginCrawl(o,c,l)}}if(this.crawl(e),a&&t.t>this.nextSound&&t.t-t.hitAt>2.42&&!this.crawler){const c=this.shadows++%2===0?1:-1;t.noise(a>=7?"whisper":a>=4?"palm":"other",.84*c,.27+.037*a),a>=3&&t.wait(.394,()=>t.noise("other",-.63*c,.369)),this.nextSound=t.t+18.928-a*1.219+2.13*Math.sin(t.travel)}}animate(e,t){const{g:n,shot:i,crawler:r}=this,a=n.found,o=n.z,c=n.world.moving,l=_=>n.since(_),h=n.t,f=a/us;e.haunt=f,e.outage=this.cut(),e.visitor=l("clutch")<1.371?ts(l("clutch"),.337,.514,.77,1.37):0,(l("clutch")<1.36||l("emerge")<3.35||l("gripped")<2.14||this.watcher)&&(e.flash*=.014,e.scare*=.738),e.power*=1-.317*f,e.gateLight=n.cleared?1:0,e.filmed=(.65+.35*f)*ts(l("telecast"),.41,1.05,3.1,4.41),a>=5&&n.room===5&&l("telecast")>5&&(e.filmed=.449+.311*Math.sin(h*2.31)),e.drain=n.has("waterline")?1:0,e.handprint=n.has("emerge")?1:0,e.wetFace=0;for(let _=0;_<7;_++)c["find"+_].visible=!n.finds[_];const d=c.find0,u=n.has("emerge")?hn((l("emerge")-.579)/.496):0;d.position.copy(d.userData.origin),d.position.x-=.139*u,d.position.y-=.425*u*u,d.position.z+=.316*u,d.rotation.x=-1.486*u,d.rotation.z=.195*u,this.mirrorSpot&&(this.mirrorSpot.x=d.position.x,this.mirrorSpot.y=d.position.y,this.mirrorSpot.z=d.position.z);for(let _=0;_<3;_++){const p=c["drawer"+_],m=l("drawer")-.234*_;p.position.z=p.userData.origin.z+(n.has("drawer")?(.354+.085*_)*hn((m-.137)/.276)*(1-.65*hn((m-2.49)/.387)):0);const x=c["watch"+_],M=[Math.PI/2,-Math.PI/2,-2.847][_],b=Math.atan2(n.x-x.position.x,o-x.position.z),S=n.has("telecast")?hn((l("telecast")-.45-_*.297)/.781):0;x.rotation.y=mc(M,b,S)}for(const _ of[-1,1]){const p=c["fireGate"+_];p.position.x=p.userData.origin.x+_*1.023*(n.has("unseal")?hn((l("unseal")-.19)/1.384):0)}if(c.indicator.visible=!n.cleared,n.end)return e;if(n.has("gripped")&&t.motion&&(e.lampPitch+=Math.sin(31.13*h)*(.0032+f*.0041)),n.room===6&&a>=4&&l("waterline")<2.474&&!i){const _=l("waterline");e.ghost={x:16.781,z:-30.22,y:-1.41+.641*ts(_,.323,.996,1.81,2.31),light:.687,rush:.34,tilt:-.34,face:0},e.drain=1.41}if(this.watcher&&!i){const _=this.watcher,p=h-_.at,m=_.catch?hn((h-_.catch-.326)/.446):0;e.ghost={x:_.x,z:_.z,y:-1.98*m,light:.221+.642*hn(p/.62),rush:.322+.62*m,distance:_.distance,walking:_.turned&&n.look(_.x,_.z)<.21,tilt:.56,headTurn:.163*Math.cos(h*1.52)}}if(r&&n.room<0&&!i){const _=h-r.at,p=r.contact?hn((h-r.contact)/.286):0,m=r.z+r.dir*.217*p,x=ud((5-Math.abs(n.z-m))*.238),M=r.axis+Math.sin(r.distance*4.216)*.051+(n.x-r.axis)*x*.816+(r.overhead?.717*(1-.94*x):0),b=Math.atan2(n.x-M,n.z-m),S=n.look(M,m);if(e.ghost={x:M,z:m,face:b,distance:r.distance,crawl:!0,invert:r.overhead,walking:!0,only:_<.544?"water":void 0,grab:p,rush:.112+.75*p,light:.756+.245*f+.23*p,dip:.674*(1-hn((_-.54)*3))},S>.67&&t.motion){const w=hn((S-.67)/.285)*hn((_-.48)/.67),v=Math.atan2(r.overhead?1.276-.118*p:-1.105+.137*p,Math.max(.988,Math.abs(m-n.z)-.239));e.pitch=qs(e.pitch,v,w*.835),e.lampPitch=qs(e.lampPitch,v,w*.869)}}if(e.visitor&&(e.lamp*=1-.831*e.visitor,e.dim*=1-(t.flicker?.672:.37)*e.visitor),!i)return e;const g=h-i.at;if(e.pane=0,e.ghost=null,i.kind==="mirror"){const[_,p,m,x]=i.source,M=i.id||_<9.334?8.933:9.735,b=ts(g,0,.794,2.932,i.len);e.x=qs(_,M,b),e.z=qs(p,-8.469,b),e.yaw=mc(m,0,b),e.pitch=qs(x,-.081,b),e.lampYaw=mc(e.lampYaw,.028,b),e.lampPitch=qs(e.lampPitch,-.083,b);const S=ts(g,.631,2.584,2.727,3.143),w=ts(g,2.206,2.587,2.733,3.131);e.wetFace=ts(g,.351,1.27,2.863,3.385),e.handprint=hn((g-2.68)/.672),e.lamp=(n.lamp?.96:.16)*(1-.563*S),g>.695&&g<3.232&&(e.ghost={x:M-.046+.039*Math.cos(g*5.671),z:-10.39+.512*S+.194*w,y:.023+.174*S+.057*w,face:0,breach:Math.max(.001,S),rush:.125+.857*w,light:.74+.303*S}),e.dim*=1-.15*e.wetFace}else{const _=i.kind==="grip",p=ts(g,0,.481,i.len-.375,i.len);e.reach={sec:g,held:_,amount:p,full:a===10,id:i.id},t.motion&&(e.pitch-=.08*p,e.roll+=.019*Math.sin(9*g)*p),e.dim*=1-.337*p}return e}}const ns=Math.PI,ml=[["処置室　／　引継ぎ","十一月二日",`点滴台を戻すと、カーテンの向こうで返事がした。
四〇二の人。今朝、もう搬送されたはず。

呼出器が切れない時は、三つのランプが光った順に同じボタンを押すこと。`,"紙の裏に、青い字で「帰りたい」。"],["四〇二号室　／　入院記録","入院日　十一月四日",`右手に赤い識別帯。面会者欄は、今日も空白。

廊下から足音がすると、必ず片手を上げていた。あの人はあれで、私たちを呼んでいたのかもしれない。`,"呼出器の暗証は入院月日。月と日を二桁ずつ。"],["放射線科　／　再撮影","十一月五日",`同じフィルムに、どうしても二人写る。
破れた胸部写真をつないでも、もう一人の顔だけ消せない。

面会票を返す時に、私が一人だと言ったからだ。`,"この三枚を受付に出せば、あの人も退院できる。"]],Bi=s=>Math.max(0,Math.min(1,s)),vt=s=>(s=Bi(s),s*s*(3-2*s)),gc=s=>Math.min(1.7,Math.max(0,(-s-33.935)*(.17/.27))),bc=(s,e,t)=>Math.hypot(s.x-e,s.z-t),zv=["カーテンを開く","ベッド下のコードを引く","フィルムをつなぐ"];class Nf{constructor(e,t,n){this.world=e,this.audio=t,this.ui=n,this.x=.444,this.z=4.019,this.yaw=-1.041,this.pitch=-.219,this.t=0,this.walk=0,this.stride=0,this.vx=this.vz=0,this.travel=0,this.lastStep=0,this.lamp=!0,this.fatigue=0,this.running=!1,this.lung=0,this.nextIn=1.67,this.heel=0,this.slam=null,this.handYaw=this.yaw,this.handPitch=this.pitch,this.ticket=!1,this.rooms=[!1,!1,!1],this.off=[!1,!1,!1],this.papers=[!1,!1,!1],this.used=[!1,!1,!1],this.events={},this.jobs=[],this.order=[],this.hits=[],this.hitAt=-100,this.muteUntil=0,this.count=0,this.end="",this.dark=0,this.room=-1,this.combo=0,this.touched=0,this.finds=Array(7).fill(!1),this.sequence=[],this.encounters=new Set,this.director=new Ov(this),this.cleared=!1,this.paired=!1,this.maps=0,this.ping=2,this.surprise=0,this.intro=!0,this.ripple=0,this.cueAt=0}get found(){return this.papers.filter(Boolean).length+this.finds.filter(Boolean).length}collected(e){return e<3?this.papers[e]:this.finds[e-3]}get busy(){return!!this.director.shot}has(e){return e in this.events}since(e){return e in this.events?this.t-this.events[e]:1e4}stamp(e){this.events[e]=this.t}once(e,t,n){t&&!this.has(e)&&(this.stamp(e),n())}wait(e,t){this.jobs.push([this.t+e,t])}msg(e,t=2.8){this.ui.message(e,t),this.cueAt=this.t+t}noise(e,t=0,n=1,i=null){if(e==="ring"){if(this.since("bell")<2.955||this.since("lift")<3.24)return;i=[1.924,2.695],this.stamp("bell")}(e==="lift"||e==="cradle")&&(i=[1.924,2.695]),e.startsWith("call")&&(i=[2.18,pn[+e.slice(-1)]+1.55]),this.audio.play(e,t,n,i)}armPhone(){this.nextBell=this.t+.866}answerPhone(e){const t=this.since("bell"),n=t<2.962;!n&&e&&this.noise("ring");const i=e?0:n?Math.max(.81,1.38-t):.987;if(!e){const a=n?Math.max(.578,1.157-t):.583;this.wait(Math.max(.01,a-.139),()=>this.stamp("shutter")),this.wait(a,()=>this.hit("受付の小窓","slam",.18,.846)),n||this.wait(i,()=>this.noise("ring"))}const r=n?Math.max(e?.28:i+.29,1.19-t):i+1.163;this.wait(r,()=>{this.stamp("lift"),this.noise("lift")}),this.wait(r+.178,()=>{this.audio.voice(e?"last":"welcome"),this.msg(e?"「お連れの方は、もうお帰りですか」":"「おひとりさま、ですね」",e?3.27:2.52)}),this.wait(r+(e?3.145:2.485),()=>{this.stamp("cradle"),this.noise("cradle")})}breathe(e,t){const n=t/e>2.09;this.fatigue=Bi(this.fatigue+(n?e*.34:-e*(.066+.047*this.fatigue)));const i=this.fatigue;if(n&&!this.running&&(this.nextIn=Math.min(this.nextIn,Math.max((this.lastIn??-4)+1.34,this.t+.39))),n&&this.lastIn!==void 0&&(this.nextIn=Math.min(this.nextIn,this.lastIn+1.504+.67*(1-i))),!n&&this.running&&i>.161&&(this.nextIn=Math.min(this.nextIn,Math.max((this.lastIn??-4)+1.35,this.t+.143))),this.running=n,this.t>=this.nextIn){const a=this.since("blackout")<4||this.t-this.hitAt<3,o=Math.min(1,i+(a?.297:0)),c=.045+.586*Math.sqrt(o);this.lastIn=this.t,this.nextIn=this.t+1.463+Math.pow(1-o,2)*2.785+.097*Math.sin(this.t*1.27),this.noise("breath",-.068,c*.83),this.wait(.621+.36*(1-o),()=>{this.end||this.noise("exhale",.061,c)}),o>.66&&this.wait(.32,()=>this.noise("beat",0,.122*o))}const r=this.t-(this.lastIn??-10);this.lung=(.006+.026*i)*(vt(r/.55)-vt((r-.66)/(.93+.63*(1-i))))}slide(e,t){const n="door"+e;this.rooms[e]=t,this.stamp(n),this.noise(t?"door":"shut",0,1,[2.17,pn[e]+1.55]),t||(this.slam=[e,this.t+.932])}gate(e){let t="door"+e;if(!this.has(t))return 0;const n=this.rooms[e],i=this.since(t),r=n?1.245:.932,a=Bi((i-.123)/(r-.123)),o=a*a*(2.4-1.4*a),c=i<r?0:Math.exp(-17*(i-r))*Math.sin(41*(i-r))*.019;return n?o-c:1-o+c}look(e,t){return(-Math.sin(this.yaw)*(e-this.x)-Math.cos(this.yaw)*(t-this.z))/Math.max(.01,bc(this,e,t))}hit(e,t="shock",n=0,i=1){this.noise(t,n,i),this.hitAt=this.t,this.surprise=i,this.hits.push(e),this.muteUntil=Math.max(this.muteUntil,this.t+.74)}move(e,t,n){let i=Math.hypot(e,t),r=.208;i>1&&(e/=i,t/=i);let a=Math.sin(this.yaw),o=Math.cos(this.yaw),c=this.speed||1.78;this.vx+=((e*o-t*a)*c-this.vx)*(1-Math.exp(-n*12)),this.vz+=((-t*o-e*a)*c-this.vz)*(1-Math.exp(-n*12));let l=this.x,h=this.z,f=Math.ceil(n*c/.054);for(let u=0;u<f;u++){this.x+=n*this.vx/f,this.z+=n*this.vz/f;for(let g of this.world.blockers){if(g.name==="fireGate"&&this.has("unseal")&&this.since("unseal")>1.33||g.name==="drape"&&this.used[0]&&this.since("drape")>.789)continue;let _=0,p=0;g.name==="runner"&&this.has("dash")?(_=.39*Math.sin(ns*vt(this.since("dash"))),p=-2.117*vt(this.since("dash")*.93)):g.name.startsWith("door")&&(p=-1.705*this.gate(+g.name.slice(-1)));const m=this.x-Math.min(g.x1+_,Math.max(g.x0+_,this.x)),x=this.z-Math.min(g.z1+p,Math.max(g.z0+p,this.z)),M=m*m+x*x;if(M<r*r&&M>1e-9){let b=r/Math.sqrt(M)-1;this.x+=m*b,this.z+=x*b}}}let d=bc(this,l,h);if(this.breathe(n,d),this.travel+=d,this.walk+=d*4.49,this.stride+=(Math.min(1,d/(n+1e-6)*.68)-this.stride)*(1-Math.exp(-n*9)),this.travel-this.lastStep>(this.running?.851:.687)){this.lastStep=this.travel,this.heel=1-this.heel;const u=this.x<2&&(Math.abs(this.z+1.57)<1.6||Math.abs(this.z+14)<1);if(this.noise(u?"wet":this.running?"run":"step",this.heel?.158:-.158,this.running?1:.849),this.running&&this.heel&&this.noise("cloth",-.156,.163),this.ticket&&(this.count||this.z<-.67)&&this.t>this.muteUntil&&(!this.running||!this.heel)&&Math.sin(this.travel*1.31)>.03){let g=this.x;this.wait(.269,()=>{this.end||this.noise("other",g>0?-.68:.674,.437+.061*this.count)})}}this.room=ov(this.x,this.z);for(let u=0;u<3;u++)!this.rooms[u]||this.since("door"+u)<1.34||(this.room===u&&this.x>4.708||this.room!==u&&this.x>2.46||this.room<0&&this.x<.79&&Math.abs(this.z-pn[u]-1.55)>2.89)&&this.slide(u,!1);if(this.slam&&this.t>=this.slam[1]){const[u]=this.slam;this.slam=null,this.room===u&&this.once("slam"+u,!0,()=>{this.cueAt<this.t&&this.msg("背後で、扉が閉まった。",1.56),this.wait(.55,()=>this.noise("knock",0,.59,[2.16,pn[u]+1.46]))})}}label(e){const t=+e.slice(-1);if(e==="desk")return this.ticket?this.cleared?"退館の手続きを見直す":this.count===3?"面会票を返す":"面会票を確かめる":"面会票を取る";if(e==="stairs")return this.room!==6||this.has("unseal")?"":this.cleared?"通用口を開錠する":"通用口を調べる";if(e.startsWith("find")){const i=qi.get(e),r=Un[i];return!this.ticket||!r||this.room!==r.room||this.collected(i)?"":r.photo!=null?"古い写真を拾う":"記録を持ち帰る"}if(e==="map"||e==="roster")return e==="map"?"院内図を見る":"呼出盤を見る";if(e==="endwall")return"扉に耳を当てる";if(e.startsWith("door"))return this.x>10.62||this.room>=0&&this.room!==t||this.since(e)<1.31?"":this.rooms[t]?Math.abs(this.x-2.22)<.61?"":"引き戸を閉める":this.x>2.22?"廊下への扉を開ける":Pf[t]+"を開ける";if(this.room===-1||this.room>=3||!this.ticket||/^(call|note)/.test(e)&&this.room!==t)return"";if(e.startsWith("note"))return this.papers[t]?"記録を読み返す":"記録を読む";if(e.startsWith("call"))return this.used[t]&&!this.off[t]?"呼出を止める":"";const n=["drape","cord","film"].indexOf(e);return this.room!==n||this.used[n]?"":zv[n]}target(){let e=null,t=-100;if(this.end||this.busy||this.t<this.muteUntil)return null;for(let n of this.world.spots){const{x:i,y:r,z:a,id:o,d:c}=n;if(bc(this,i,a)>c||Math.abs(this.z-a)>3.05||["desk","map","roster","endwall"].includes(o)&&this.x>2.35)continue;const l=this.label(o);if(!l)continue;const h=i-this.x,f=a-this.z,d=r-1.56,u=Math.hypot(h,d,f),g=(-(Math.sin(this.yaw)*h+Math.cos(this.yaw)*f)*Math.cos(this.pitch)+Math.sin(this.pitch)*d)/u;let _=g-.062*u;(g>.766||g>.47&&u<1.42||o==="cord"&&g>.524)&&_>t&&(t=_,e={...n,label:l})}return e}objective(){if(!this.ticket)return"夜間受付で面会票を取る";if(this.end)return"";if(this.cleared)return this.has("unseal")?"水治療室の非常口を抜ける":this.room===6?"緑の非常口を開ける":this.room===5?"テレビの左の戸口から水治療室へ":this.room>=3?"職員回廊へ出て水治療室へ":this.x>10.62?"回廊の奥、緑の矢印をたどり水治療室へ":this.x>2.29?this.room<0?"職員回廊を通り、水治療室へ":"東病棟の廊下に戻り、渡り廊下へ":"渡り廊下を通り、水治療室の非常口へ";if(this.count===3)return this.x>10.62?"渡り廊下を通り夜間受付へ戻る":"夜間受付に面会票を返す";if(this.room>=3)return"遺留品を探すか、渡り廊下から東病棟へ";if(this.x>2.29&&this.room<0)return"渡り廊下から東病棟の赤い呼出灯へ";if(this.room!==-1){const e=this.room;return this.off[e]?"廊下に戻り、赤い呼出灯を探す":this.used[e]?e===1&&!this.papers[1]?"ベッドの札にある入院日で呼出を止める":["ベッドの向こうの呼出を止める","中央のベッドの呼出を止める","フィルム右の呼出を止める"][e]:["奥のカーテンを開く","中央のベッドの足元を調べる","壁のフィルムを調べる"][e]}return"赤い呼出灯の部屋を調べる"}action(){let e=this.target();if(!e)return;let{id:t}=e,n=+t.slice(-1);if(this.touched++,this.muteUntil=this.t+.285,this.noise("click",0,.47),t==="stairs")this.cleared?(this.noise("done"),this.stamp("unseal"),this.noise("door",0,.94,hd),this.msg("解錠。扉の向こうへ。",2.19),this.wait(1.07,()=>this.noise("other",-.714,.69))):(this.noise("knock"),this.msg(this.count===3?"面会票を夜間受付に返さなければ。":"閉まっている。三つの呼出を止め、面会票を返す。",3.74));else if(qi.has(t))this.director.inspect(qi.get(t));else if(t==="desk")this.ticket?this.count<3?this.ui.open("map"):this.cleared?(this.end="await",this.ui.open("choice")):this.finish():(this.ticket=!0,this.stamp("ticket"),this.noise("cloth"),this.msg("面会票　　四〇二号室　　一名",2.88),this.answerPhone(!1),this.ping=this.t+5.136,this.wait(5,()=>this.msg("誰もいない病棟で、ナースコールが三つ鳴った。",3.44)));else if(t==="roster"||t==="map")this.ui.open("map");else if(t.startsWith("door")){if(!this.ticket){this.msg("夜間受付で面会票をもらってください。"),this.noise("knock",.14);return}this.slide(n,!this.rooms[n]),this.rooms[n]&&!this.off[n]&&this.wait(1.64,()=>this.noise("call"+n,.14,.48))}else t==="drape"?(this.used[0]=!0,this.stamp(t),this.noise("cloth",-.23),this.wait(.241,()=>this.noise("gown",-.463,.729)),this.wait(.73,()=>{this.hit("落下するトレー","tray",-.67,1),this.noise("whisper",.79)}),this.wait(1.48,()=>this.msg("今、布の下から足が見えた。"))):t==="cord"?(this.stamp("cord"),this.used[1]=!0,this.noise("cloth",.23),this.director.take("grip"),this.wait(.692,()=>{this.noise("slam",0,.697),this.noise("bow",-.16,.44)})):t==="film"?this.ui.open("film"):t==="call0"?this.ui.open("pulse"):t==="call1"?this.ui.open("code"):t==="call2"?this.stop(2):t==="endwall"&&(this.noise("knock",0,1,[0,-32.12]),this.msg("「非常階段は、右手の渡り廊下の先です」"),this.once("behind",!0,()=>this.wait(1,()=>this.noise("whisper",.91))))}solveFilm(){this.used[2]=!0,this.stamp("film"),this.noise("light"),this.wait(.541,()=>{this.hit("四枚目の写真","shock",0,.76),this.msg("撮ったのは、胸のはずだ。")})}stop(e){this.off[e]||(this.encounters.add(["すりガラス","枕元の顔","暗室の閃光"][e]),this.off[e]=!0,this.order.push(e),this.count++,this.stamp("off"+e),this.noise("done"),this.msg(Pf[e]+"　　呼出停止　"+this.count+" / 3",2.47),this.muteUntil=this.t+1.89,this.wait([.93,1.17,1.42][e],()=>{this.stamp("lunge"+e),this.hit(["すりガラス","枕元の顔","暗室の閃光"][e],e===1?"scream":"shock",e===0?.79:-.27,1),e===0&&this.noise("slam",.859)}),this.wait(2.423,()=>{this.count===3?(this.noise("ring",.64,1.26),this.msg("呼出元　　夜間受付",3.675)):this.count===1&&(this.noise("whisper",-.809,.74),this.msg("廊下で、またひとつ灯りが消えた。"))}))}finish(){this.end="await",this.stamp("last"),this.answerPhone(!0),this.muteUntil=this.t+5,this.wait(4.72,()=>this.ui.open("choice"))}authorise(e){this.end="",this.cleared=!0,this.paired=!!e,this.stamp("permit"),this.muteUntil=this.t+.43,this.noise("done"),this.noise("switch",-.43,.71),this.msg("非常階段の錠が外れた。水治療室まで、緑の矢印をたどろう。",4.32)}ending(e){this.end=e?"release":"stay",this.stamp("choice"),this.vx=this.vz=0,this.stride=0;for(let t=0;t<(e?6:4);t++)this.wait(.418+t*.568,()=>this.noise("step",t%2?.175:-.175,.574-t*.047));if(this.found>=8){this.encounters.add("もう一人の下りる音");for(let t=0;t<5;t++)this.wait(.624+t*.484,()=>this.noise("other",t%2?-.456:.662,.635-t*.07))}e?(this.noise("cloth"),this.wait(.71,()=>{this.audio.voice("leave"),this.msg("「ありがとう」",3.4),this.noise("piano")})):(this.noise("whisper",.94),this.wait(.85,()=>{this.audio.voice("answer",-.77),this.msg("「まだです」",1.1)}),this.wait(2.135,()=>{this.stamp("close"),this.hit("お連れの方","scream",0,1.09)})),this.wait(e?5.74:4.568,()=>{this.ui.open("end"),this.noise(e?"done":"beat")})}trigger(e){if(this.t>=this.nextBell&&!this.ticket&&this.z>-.4&&this.x<2.3&&(this.noise("ring"),this.nextBell=this.t+3),!this.ticket||this.end)return;const{x:t,z:n,count:i,room:r}=this;if(this.director.trigger(e),!this.busy){if(this.has("unseal")&&n<-33.24&&t>18.13){this.ending(this.paired);return}if(!(t>10.62||this.cleared||r===-1&&t>2.29)){if(this.once("dash",t<2&&n<1.123,()=>{this.hit("車椅子","chair",.29,.8),this.wait(.937,()=>this.noise("slam",-.72,.67))}),this.once("pool",t<2&&n<.18,()=>{this.noise("other",.36),this.wait(.72,()=>this.msg("足音が、一人ぶん多い。"))}),this.once("storm",n<-3.029&&r===-1,()=>this.wait(1.82,()=>this.noise("thunder",-.48,.76))),r===-1&&t<1.825&&!this.has("pane")){const a=pn.findIndex(o=>Math.abs(o+1.55-n)<1.12&&this.look(2.18,o+1.55)>.887);a>=0&&!this.rooms[a]&&!this.off[a]&&!this.has("door"+a)&&(this.pane=a,this.stamp("pane"),this.noise("glassTap",0,1,[2.18,pn[a]+1.55]),this.wait(.648,()=>{this.noise("gown",-.22,.298),this.noise("whisper",.154,.538)}))}if(this.once("tap",n<-7.98&&r===-1,()=>{this.noise("knock",-.776,1,[-1.99,-9.84]),this.wait(.727,()=>this.noise("whisper",-.99))}),this.once("cross",!this.director.crawler&&n<-10.116&&n>-13&&this.look(.34,-16.87)>.72,()=>{this.noise("bow",.21);for(let a=0;a<8;a++)this.wait(.029+a*.267,()=>this.noise("other",0,.281+a*.049,[-1.89+a*.473,-15.983]))}),this.once("blackout",!this.director.outage&&n<-17.952&&r===-1,()=>{this.noise("light"),this.wait(.91,()=>this.noise("ring",.59,.869))}),this.once("chairs",n<-19.2&&r===-1,()=>{this.hit("待合椅子","slam",.717,.91),this.wait(.281,()=>this.noise("tray",.69,.41))}),this.once("window",r===0&&t>4.712,()=>this.noise("whisper",-.74)),this.once("basin",r===0&&t>7.83&&t<10.21&&n<-6.92&&n>-9.08&&this.look(t<9.334?8.933:9.735,-9.738)>.798,()=>{const a=t<9.334?8.933:9.735;this.mirrorAt=t+(a-t)*(2+.765/(n+9.738)),this.behind=n+.771,this.noise("drop",-.1,.683),this.wait(.467,()=>this.noise("gown",.79,.7)),this.wait(1.112,()=>this.noise("whisper",-.692,.69))}),this.once("ward",r===1&&t>3.945,()=>{this.noise("beat"),this.wait(.81,()=>this.noise("beat"))}),this.once("xray",r===2&&t>5.213,()=>{this.noise("light"),this.noise("bow",-.76)}),i>0&&r===-1&&t<2.19){const a=this.order[i-1];this.once("exit"+a,this.since("off"+a)>2.4,()=>{this.noise(["cloth","other","light"][a],-.887,1),this.wait(.74,()=>this.noise("other",.767,.62)),i===3&&(this.stamp("chase"),this.msg("走る足音が、近づいてくる。"))})}if(i===3&&this.has("chase")&&r===-1&&n<1.64&&!this.has("caughtUp")&&this.since("lost")>2.143){this.pursuit||(this.pursuit={z:Math.max(-31.43,n-5.731),speed:1.31,distance:0,contact:0});const a=this.pursuit,o=n-a.z,c=3.62*vt((o-1.304)/4.85);a.speed+=(c-a.speed)*(1-Math.exp(-e*6.14));const l=Math.max(0,Math.min(o-1.135,a.speed*e));a.z+=l,a.distance+=l,a.distance>=a.contact&&(this.noise("other",0,.724,[-.08,a.z]),a.contact+=.473),o<1.39&&this.since("chase")>4.25&&!this.director.crawler?(this.stamp("caughtUp"),this.stamp("clutch"),this.encounters.add("重なる足音"),this.noise("whisper",-.694,.817),this.pursuit=null):o<.915&&(this.noise("whisper",-.83,.812),this.stamp("lost"),this.pursuit=null);const h=Math.floor((n+32.126+3.4)/.615);this.foot!==void 0&&h>this.foot&&this.noise("wet",h%2?.29:-.29,.37),this.foot=Math.max(this.foot||0,h),this.once("trail",this.since("chase")>3.63&&n<-3.78&&this.look(0,3)>.55,()=>this.msg("足跡が、私を追い越した。"))}if(this.once("return",i===3&&n>-.46,()=>{this.noise("ring",-.5),this.ping=this.t+3,this.wait(1.319,()=>{this.end||this.noise("light")}),this.msg("受付のガラスに、誰かがいる。")}),this.once("reflection",this.has("return")&&n>1.63&&this.look(2.2,3.38)>.81,()=>this.noise("whisper",.86)),this.once("turn",this.has("reflection")&&this.since("reflection")>.68&&this.look(2,2.76)<-.32,()=>this.noise("other",.46)),this.once("near",this.has("turn")&&this.look(2,2.76)>.37,()=>this.hit("窓の手前","shock",-.48,.79)),this.t>=this.ping&&this.t>this.muteUntil)if(this.ping=this.t+4.2+Math.random()*3.45,i===3)n<-.67?this.noise("beat"):(this.noise("ring",.46,1),this.ping=this.t+3);else{let o=pn.map((c,l)=>l).filter(c=>!this.off[c]).sort((c,l)=>Math.abs(n-pn[c])-Math.abs(n-pn[l]))[0];this.noise("call"+o,Math.cos(this.yaw)*.68,r===o?.618:.318)}}}}step(e,t){this.t+=e;const n=this.jobs;this.jobs=[];for(let[i,r]of n)i<=this.t?r():this.jobs.push([i,r]);if(this.busy)this.director.tickShot();else if(!this.end)this.speed=t.sprint?3.317:1.645,this.move(t.right,t.forward,e),this.trigger(e);else if(this.end!=="await"){const i=-this.yaw;this.yaw+=Math.atan2(Math.sin(i),Math.cos(i))*Bi(e*3.87),this.pitch+=(-.342-this.pitch)*Bi(e*3.05),this.z=Math.max(-36.241,this.z-e*(this.paired?.798:.701)),this.x+=(20.4-this.x)*Bi(e*1.321)}else{const i=Math.atan2(this.x-1.974,this.z-3.4)-this.yaw;this.yaw+=Math.atan2(Math.sin(i),Math.cos(i))*Bi(e*3.6),this.pitch*=1-Bi(e*3.6)}this.t>this.cueAt&&this.ui.message("",0),this.handYaw+=Math.atan2(Math.sin(this.yaw-this.handYaw),Math.cos(this.yaw-this.handYaw))*(1-Math.exp(-e*13.5)),this.handPitch+=(this.pitch-this.handPitch)*(1-Math.exp(-e*12)),this.t>this.ripple&&(this.ripple=this.t+1.7+Math.random()*5,this.noise("drop",Math.sin(this.t),.396)),this.audio.tick(this.dark,.37*this.count/3+.63*this.found/10,this.x,this)}frame(e){const{world:{moving:t},t:n,x:i,z:r,yaw:a,pitch:o,walk:c,stride:l}=this,h=V=>this.since(V),f=V=>this.has(V),d=n-this.hitAt,u=Math.max(0,1-d/1.23)**2*this.surprise;let g=0,_=0,p=u,m=e.flicker?Math.max(0,1-d/.155)*this.surprise:0,x=null,M=1,b=1,S=1,w=this.lamp?1:0,v=this.dark;const y=e.motion?1:0,R=1.56-gc(r)+y*(this.lung+(.026+.018*this.fatigue)*l*Math.sin(2*c)),E=(V,q=0)=>({x:i-Math.sin(a)*V+q*Math.cos(a),z:r-Math.cos(a)*V-q*Math.sin(a)}),T=(V,q=2.17,te=.74,fe=0,se=.662)=>{const xe=vt((V-.022)/(te*.557)),qe=q+(se-q)*xe+.054*Math.sin(V*28)*Math.exp(-2.64*V),oe=Math.max(-.88,Math.min(.84,o)),ve=qe*Math.cos(oe);return{...E(ve,fe*(1.1-xe)),rush:xe,y:Math.sin(oe)*qe+.057*xe,light:1.13}};t.ticket.visible=!this.ticket,t.shutter.position.y=2.398-1.36*(f("shutter")?vt(h("shutter")*6.82):0)+1.36*(f("return")?vt(h("return")):0);const L=h("bell"),H=h("lift"),D=h("cradle"),j=Bi((1.058-L)*22)*(1-.28*Math.cos(31*L)),I=H<D?vt(H*5.6):1-vt(D*9.3),G=D<.48?Math.sin(D*63)*Math.exp(-D*14):0;t.phone.rotation.order="YXZ",t.phone.rotation.y=-ns/2+cd,t.phone.rotation.z=j*(Math.sin(L*100.53)*.014+Math.cos(L*142)*.0048)+I*.092+G*.043,t.phone.position.y=t.phone.userData.origin.y+.0022*j*Math.abs(Math.sin(L*100.53))+I*.032+G*.008,t.runner.position.z=-.437-2.117*(f("dash")?vt(h("dash")*.93):0),t.runner.position.x=-1.13+.39*Math.sin(ns*vt(h("dash"))),t.runner.rotation.y=.802+.866*(f("dash")?vt(h("dash")):0),t.drape.userData.pull=this.used[0]?h("drape"):-1;const O=this.used[0]?Math.max(0,h("drape")-.292):0;t.tray.position.y=.918-Math.min(.875,4.91*O*O)+Math.max(0,.095-(O-.49)**2*18)*(O>.425?1:0),t.tray.position.x=t.tray.userData.origin.x+vt(O*1.832)*.351,t.tray.position.z=t.tray.userData.origin.z+(this.used[0]?.59*vt((h("drape")-.204)*1.985):0),t.tray.rotation.x=this.used[0]?3.126*vt((h("drape")-.288)*2.12):0,t.cord.position.z=-17.462-(this.used[1]?.401*vt(h("cord")*3):0),t.sheet.userData.pull=this.used[1]?h("cord"):-1,t.haunted.visible=this.used[2]&&h("film")>.46&&!this.off[2];for(let V=0;V<3;V++)t["door"+V].position.z=pn[V]+1.55-1.705*this.gate(V),t["light"+V].visible=t["dot"+V].visible=t["ledcall"+V].visible=!this.off[V],t["jumpSeat"+V].rotation.order="YXZ",t["jumpSeat"+V].rotation.y=-ns/2,t["jumpSeat"+V].rotation.x=f("chairs")?-1.482*vt((h("chairs")-.07*V)*6):0,t["film"+V].visible=!this.off[2]||h("off2")<.43,V===1&&t.haunted.visible&&(t.film1.visible=!1);if(!this.count&&this.ticket&&i<2.11&&r<2.11&&r>-2.07&&(x={x:-.092,z:-3.23,only:"water",light:2.38,tilt:-.24}),this.room===0&&(!this.used[0]||h("drape")<.194)&&(x={x:6.92,z:-7.918,light:.28,tilt:.164}),this.room===1&&!this.used[1]&&h("ward")<1.82&&(x={x:8.775,z:-17.968,light:.36,tilt:.4}),h("cross")<2.18){const V=h("cross"),q=V*1.773;x={x:-1.94+q,z:-15.983,face:ns*.5,walking:!0,distance:q,headTurn:-1.236*vt((V-.69)*2.99),light:.485,tilt:.174}}if(h("basin")<2.74&&this.room===0&&this.z>-9.27&&h("drape")>.24){const V=h("basin"),q=vt((V-.364)*1.443),te=vt((V-1.647)*1.871);x={only:"basin",x:this.mirrorAt+.954*(1-q)-1.215*te,z:this.behind+.96*(1-q),face:ns,tilt:-.55+.37*te,headTurn:-.37*q,light:1.69*(1-te),rush:.314*q}}const C=h("pane"),N=this.pane,z=h("pane")<1.673?vt(C*5.7)*(1-vt((C-1.013)*1.75))*(1-vt(this.gate(N)*2.77)):0;if(z>1e-4&&this.room<0&&!this.end&&this.count<3){const V=vt((C-.458)*5.36)*(1-vt((C-1.02)*1.99)),q=1-vt((C-.861)*3.181);x={only:"wire",x:3.164-.689*V,z:pn[N]+1.55+.32*(1-V)-.069*q,y:.071*V,face:-ns/2,headTurn:.447*(1-V),light:.81+.72*V,tilt:.156-.457*V,rush:.21*V};let te=0;for(let se of[0,.151,.674,.833]){const xe=C-se;xe>=0&&(te+=Math.sin(xe*78)*Math.exp(-xe*21))}const fe=t["door"+N];fe.position.z+=te*.013,w*=1-.53*V}if((h("blackout")<1.873||h("xray")<1.218)&&(M=.018,b=.369,w*=.59),this.count===3&&this.has("chase")&&!f("return")&&!f("caughtUp")&&i<2.29&&!this.cleared){M=.139;let V=h("chase");if((V<1.95||this.order[2]===2)&&(M=.12+.32*(.5+.5*Math.sin(n*3.6))),this.room===-1&&this.pursuit){const q=this.pursuit,te=Math.atan2(i+.08,Math.max(.71,r-q.z));x={x:-.08,z:q.z,face:0,walking:!0,distance:q.distance,headTurn:te*.86,rush:.34+.126*Math.cos(8*V),light:.388,tilt:-.36}}h("lost")<.159&&(w=0,b=.119)}if(f("return")&&!f("turn")&&!this.cleared&&i<2.29&&r>.16){const V=f("reflection")?vt(h("reflection")*.589):0,q=Math.max(.39,2.21-i),te=i-.714+.527*V,fe=1.286,se=(4.42-i-te)/q,xe=1.852+.027*Math.sin(2.36*n)-.088*vt((i-.66)*1.23);x={x:te,y:1.56+(xe-1.56)*se-1.589*fe,z:r+(2.544-r)*se,only:"glass",light:3.637+.914*V,tilt:.27-.46*V,headTurn:.157-.18*V,size:fe}}h("near")<.63&&(x=T(h("near"),1.51,.51,-.76),x.tilt=-.73,w=0);for(let V=0;V<3;V++){let q=h("lunge"+V);q<.91?(M=.03,b=.934,w*=.13,g=V+1,_=q,V===0?(x=T(q,1.93,.89,.69,.78),x.tilt=-.36-.094*Math.sin(q*21),x.light=.74):V===1?(x=T(q,1.49,.668,-.16,.738),x.y+=.145+.91*(1-vt(q*2.78)),x.invert=!0,x.tilt=.23*Math.sin(q*8),x.light=1.38):(x=T(q,2.22,.88,-.42,.61),x.tilt=.37*Math.cos(q*14),x.light=.63)):q<1.064&&(b=.063,M=.07)}if(this.end){if(this.end==="stay")x=null,h("close")<.91&&(w=0,M=.031,v=0,x=T(h("close"),1.325,.53,0,.59),x.y-=gc(r),x.light=.534,x.tilt=-.12,p=Math.max(p,.44)),f("close")&&(S=1-vt((h("close")-.724)*3.97));else if(this.end==="release"){let V=h("choice");v=vt(V*.51),M=v;const q=-35.364-.571*V;x=V<3.16?{x:19.836+.19*Math.sin(V*1.43),z:q,y:-gc(q)-1.87*vt((V-2.386)/.76),face:ns+.97*vt((V-.94)*.751),light:.384+.146*v,tilt:.14,walking:!0,distance:.571*V,headTurn:1.069*vt((V-.551)*1.31)}:null,S=1-vt((V-3.249)*.511)}}const W=this.foot===void 0?-66:this.foot*.615-32.126,ee=e.flicker?.043*Math.sin(n*27.13)+.043*Math.sin(n*31.62):0;h("light")<.267&&(w*=.762),e.flicker||(M=.42+.58*M,b=.59+.41*b,p*=.39,g===3&&(g=0));const K=a+y*(Math.max(-.21,Math.min(.21,Math.atan2(Math.sin(this.handYaw-a),Math.cos(this.handYaw-a))))+.027*l*Math.sin(c)+.006*Math.sin(n*1.74)),$=o+y*(Math.max(-.177,Math.min(.177,this.handPitch-o))+this.lung*.81+.023*l*Math.cos(c*2)),k=e.flicker?Math.max(0,1-h("storm")*1.269)**2:0;return this.director.animate({x:i,z:r,t:n,y:R,storm:k,pane:x?.only==="wire"?z:0,trail:W,lampYaw:K,lampPitch:$,yaw:a+y*(Math.sin(n*51)*u*.037+.006*Math.sin(c)*l),pitch:o+y*(u*.054*Math.cos(n*45)+.005*Math.sin(n*1.62)),roll:y*(Math.sin(c)*.013*l+u*.036*Math.sin(n*28)),effect:g,shockPhase:_,off:this.off,ghost:x,lamp:w,power:M*(1+ee),sunset:v,dim:b,fade:S,scare:p,flash:m,glow:e.flicker?.694+.306*Math.sin(n*4):.853},e)}}const If={down:"↓　３ 階　正 面 玄 関",link0:"職員回廊　南渡り廊下",link1:"職員回廊　中央渡り廊下",link2:"職員回廊　北渡り廊下",backHall:"東 病 棟　・　病 室",toStaff:"職 員 回 廊　→",toFront:"夜間受付　↑",toHydro:"水治療室　非常階段 →",toStairs:"非常階段　↑",stairs:"非 常 階 段　▴",escapeMark:"非常階段　４ 階",suite0:"ナースステーション",suite1:"カ ル テ 庫",suite2:"談 話 室",suite3:"水 治 療 室",nurse:"夜 間　交 換 台",records:"退 院 届　04-02",programme:"消灯時刻　午後九時",admit:"４０２　入院　１１／０４",room0:"処 置 室",room1:"四〇二号室",room2:"レントゲン室",night:"夜 間 受 付",exit:"夜 間 受 付　↑",ward:"東病棟    ４階   ↑",east:"病 室   401 – 403   ↑",last:"Ｘ線撮影室   →",ward1:"点 滴 処 置",ward2:"安 静 病 棟",ward3:"放射線管理区域",fire:"消 火 栓",call:"呼 出 停 止",noentry:"立 入 禁 止",slide:"◀  引く",case:"市立 夕凪病院",no0:"４０１",no1:"４０２",no2:"４０３"};async function Bv(s){const[e,...t]=await Promise.all(["films",...Array.from({length:5},(x,M)=>"evidence-"+M+"a")].map(async x=>{const M=new Image;return M.src="./"+x+".webp",await M.decode(),M})),n=document.createElement("canvas");if(s.size>100)throw Error("Atlas capacity exceeded");n.width=n.height=4096;const i=n.getContext("2d"),r=ti(712);i.scale(4096/3840,4096/3840);const a="#192825",o="#102424",c="#145549",l="#ece5d1",h="#9c2018",f="#d9f6e4";function d(x,M,b,S,w){i.fillStyle=w,i.fillRect(x,M,b,S)}function u(x,M,b,S,w=a,v=356,y="sans-serif"){i.fillStyle=w,i.font="bold "+S+'px "Yu Gothic", "Hiragino Sans", '+y,i.textAlign="center",i.textBaseline="middle",i.fillText(x,M,b,v)}function g(x,M,b,S,w){i.fillStyle=w,i.beginPath(),i.ellipse(x,M,b,S,0,0,7),i.fill()}function _(x){d(18,x,348,2,"#786c5c")}function p(x,M,b){d(0,0,384,384,M),i.strokeStyle=b,i.lineWidth=3,i.strokeRect(12,22,360,340),i.save(),i.scale(1,2.8),u(x,192,72,74,b,332),i.restore()}for(let[x,M]of s){if(i.save(),i.translate(M%10*384,Math.floor(M/10)*384),i.beginPath(),i.rect(0,0,384,384),i.clip(),d(0,0,384,384,l),x.startsWith("rx")){const b=+x.slice(2),S=["#7b2324","#1c4748","#2e4c75","#742120"][b];d(0,0,384,384,["#d1ba8e","#dad5bd","#d9d7cb","#e6d6b8"][b]),d(0,12,384,36,S),d(0,326,384,47,S),u(["外用","滅菌済","処置用","院内用"][b],192,30,22,l),u(["消毒液","ガーゼ","脱脂綿","包帯"][b],192,111,77,S,286),d(28,163,328,4,S),u(["遮光保存","医療用","清潔保管","伸縮性"][b],192,202,34,a);for(let w=0;w<4;w++)d(51,246+w*14,198-w%2*51,4,a);d(275,229,61,72,S),u("＋",305,268,43,l),u("市立夕凪病院　　No. 0"+(359+b*37),192,348,20,l)}else if(x.startsWith("print"))i.drawImage(t[+x.slice(-1)],0,0,384,384);else if(x.startsWith("station")){const b=+x.slice(-1);d(0,0,384,384,"#dfd7bf"),i.save(),i.scale(1,2.56),u(["処 置 室","４０２","Ｘ 線 室"][b],192,82,81,a,335),i.restore()}else if(x==="folder"){d(0,0,384,384,"#cfc1a5"),d(0,21,384,22,c);for(const[b,S]of[..."撮影記録"].entries())u(S,192,85+b*53,41,a);_(290),u("Ｘ",192,338,54,h)}else if(x==="drip"){d(0,0,384,384,"#dfdbbb"),d(12,16,360,56,"#446886"),u("輸 液 用",192,43,39,l),u("生理食塩液",192,123,52),_(173),u("500 mL",192,223,54,h);for(let b=0;b<5;b++)d(36,283+b*13,276-b%3*28,4,a)}else if(x.startsWith("dial"))d(0,0,384,384,"#eee4c8"),u(x.slice(-1),192,204,288,"#1c1611",307,"serif");else if(x==="extension")d(0,0,384,384,"#efe4cc"),d(17,96,350,6,h),d(17,294,350,6,h),u("夕 凪 病 院",192,59,42,"#372d20"),u("４０２",192,209,138,"#1b1512",321),u("夜 間 直 通",192,343,37,h);else if(If[x]){let b=["ward","exit","night","east","last","noentry","fire","case","stairs","escapeMark","toStairs","toHydro","backHall","toStaff","toFront","link0","link1","link2"].includes(x);const S=["noentry","fire","call","ward3"].includes(x)?h:c;p(If[x],b?S:l,b?l:S)}else if(x==="line")d(4,4,376,376,"#dad8cc"),u("内 線",192,92,67),_(152),u("402",192,241,122,h);else if(x==="visitor")d(0,0,384,384,"#decfae"),i.strokeStyle=c,i.lineWidth=4,i.strokeRect(15,26,354,337),d(16,27,352,77,c),u("面　会　証",192,69,45,l),u("東病棟　　号室",147,145,28,a),d(33,173,290,2,c),u("４０２",287,143,32,a),u("第 ０４ 番",115,230,36),d(36,278,301,3,a),u("市立夕凪病院",171,320,32,a),i.save(),i.translate(294,239),i.rotate(-.184),i.scale(1,1.44),i.strokeStyle=h,i.lineWidth=5,i.beginPath(),i.arc(0,0,55,0,7),i.stroke(),u("退 館",0,3,34,h,97),i.restore();else if(x==="inventory"){d(0,0,384,384,"#bfb499"),d(13,18,358,7,a),d(13,361,358,7,a),i.save(),i.scale(1,2.11),u("市立夕凪病院",192,43,38,a),u("管財課   49-113",192,101,31,a);for(let b=0;b<52;b++)d(60+b*5,125,1+3*r(),39,a);i.restore()}else if(x==="band")d(0,0,384,384,"#ede3c5"),i.save(),i.scale(1,2.875),u("東病棟　402",192,72,56,a),i.restore();else if(x==="meter"){d(0,0,384,384,"#d6caab"),i.save(),i.translate(192,343),i.scale(1,1.55);for(let b=0;b<=40;b++)i.save(),i.rotate(-.991+b*.04955),d(-1.65,-191,b%5===0?4:2,b%5===0?32:17,b>31?h:a),b%5===0&&u(b*4,0,-136,19,a,46),i.restore();u("kV",0,-76,28),i.rotate(-.875),d(-2,-180,4,188,h),i.restore(),g(192,343,23,31,a),d(0,359,384,25,o)}else if(x==="ledger")d(0,0,384,384,"#442625"),d(86,61,212,113,l),u("夜 間 受 付",192,95,29,a,186),u("患者台帳",192,138,26,h),u("市立夕凪病院",192,341,22,"#ae8e5c");else if(x==="clock"){d(0,0,384,384,a),g(192,192,183,183,l);for(let b=0;b<60;b++)i.save(),i.translate(192,192),i.rotate(b*Math.PI/30),d(-1.35,-181,b%5?2:4,b%5?7:13,a),i.restore();u("夕凪病院",192,116,13,a);for(let b=1;b<=12;b++)u(b,192+144*Math.sin(b*.524),192-144*Math.cos(b*.524),37);for(let[b,S]of[[2.9,101],[4.18,136],[-.369,149]])i.save(),i.translate(192,192),i.rotate(b),d(-4,-S,8,S+21,S>140?h:a),i.restore()}else if(x==="film"||x==="haunt")i.drawImage(e,x==="haunt"?e.width/2:0,0,e.width/2,e.height,0,0,384,384),u("YUNAGI   X-RAY      11   04   L",165,23,15,f);else if(x==="roster"){d(0,0,384,384,o);for(let b=0;b<3;b++)d(8,23+b*111,368,99,"#25443b"),u(["処 置 室","四〇二号室","Ｘ 線 室"][b],151,80+b*111,51,l,211)}else if(x==="map"){u("東 病 棟　四 階",192,36,32);for(let b=0;b<4;b++)d(17+b*89,67,83,84,a),u(["浴室","談話","書庫","看護"][b],59+b*89,109,23,l,80);d(17,154,350,27,c),d(17,263,350,27,c);for(let b of[0,2,3])d(17+b*85,170,13,120,c);for(let b=0;b<3;b++)d(35+b*86,186,74,72,h),u(["Ｘ線","402","処置"][b],72+b*86,222,26,l,64);u("夜間受付　▲　現在地",192,336,24)}else if(x==="schedule")u("面会時間",192,58,48,h),_(102),u("14:00 ～ 17:00",192,158,35),u("受付にて記帳のうえ",192,225,23),u("面会票をお持ちください",192,268,23),u("夕凪病院　看護部",192,338,24,c);else if(x==="ticket")u("面　会　票",192,67,52),_(120),u("一  名",192,201,84,h),_(273),u("夕凪病院    ０４０２",192,326,31);else if(x==="poster"||x==="aid"){const b=x==="poster"?c:"#435873";if(d(0,0,384,384,b),d(17,18,350,348,l),u(x==="poster"?"手を洗おう":"院内は禁煙です",192,74,45,b),x==="poster"){g(195,202,122,92,"#a0bbac"),g(195,202,71,49,b);for(let S=0;S<5;S++)g(108+S*40,167,15,53,b);for(let S=0;S<16;S++)g(78+220*r(),143+110*r(),8,6,f)}else g(192,201,109,89,h),g(192,201,89,70,l),d(113,203,141,14,a),i.save(),i.translate(192,201),i.rotate(.7),d(-114,-9,228,18,h),i.restore();u("市立 夕凪病院   予防衛生課",192,329,22,b)}else if(x==="notice"){d(0,0,384,384,"#e4d9bd"),d(24,25,336,5,c),u("閉院のお知らせ",192,62,37,a),_(94),u("患者様とご家族の皆様へ",147,121,19,c,235);for(const[b,S]of["市立夕凪病院は、十一月三十日をもちまして","すべての診療を終了いたします。","長きにわたり当院にお寄せいただきました","ご厚情に、心より御礼申し上げます。"].entries())u(S,192,153+22*b,15,a,319);d(31,242,322,47,"#bfad88"),u("東病棟の面会は十一月四日まで",192,266,19,h),u("市立夕凪病院　病院長",217,329,21),i.save(),i.translate(326,327),i.rotate(-.121),i.strokeStyle=h,i.lineWidth=3,i.strokeRect(-24,-24,48,48),u("夕 凪",0,-9,14,h),u("院 印",0,10,14,h),i.restore()}else if(x.startsWith("note")){const[b,S,w,v]=ml[+x.slice(-1)];d(0,0,384,384,"#e1dcc1"),d(18,26,348,51,c),u(b,192,53,26,l,315),u(S,104,98,18);for(let R=0;R<8;R++)d(23,117+25*R,338,1,"#93a5a1");let y=0;for(let R of w.split(/(?<=。)/u))for(let E=0;E<R.length;E+=19)u(R.slice(E,E+19),191+r()*7,132+25*y++,16,"#243d54",316,"serif");i.save(),i.translate(192,336),i.rotate(-.041),u(v,0,0,17,h,337,"serif"),i.restore()}else if(x==="chart"){d(0,0,384,384,"#dbd9c4"),u("経過記録　／　体温表",192,35,25,a),_(58),u("市立夕凪病院　  東病棟 402号室",192,77,15,c);for(let b=0;b<=24;b++)d(54+b*12,102,1,194,b%4?"#a6adaa":c);for(let b=0;b<=20;b++)d(53,102+b*9.7,290,1,b%5?"#b8afa0":c),b%5===0&&u(String(40-b/5),34,102+b*9.7,13,a);for(let b=0;b<6;b++)u("11 / "+(1+b),79+b*48,94,10,c);for(let b of[h,"#304878"]){i.beginPath(),i.strokeStyle=b,i.lineWidth=2.5;for(let S=0;S<16;S++){let w=b===h?244+17*Math.sin(S*2.23)-11*S:186+21*Math.cos(S*3.45)+5*S;i.lineTo(60+S*12,w)}i.stroke()}u("記録者　　　　　　　　　 看護師長",192,333,17,a),_(352)}else{d(0,0,384,384,"#dfd6b6"),u("夜間面会者名簿",192,39,34,a),_(64),u("月 日　　お 名 前　　　  病 室　　 時 刻",192,82,14,c);for(let b of[22,89,213,273,362])d(b,69,1,265,c);for(let b=0;b<13;b++)d(22,94+b*20,340,1,"#7b857d");for(let b=0;b<7;b++){u("11 / "+(b<3?"02":"04"),55,105+b*20,13),u(b%3?"401":"402",241,105+b*20,13),u(18+Math.floor(b*.5)+" : "+(14+b*4),317,105+b*20,13),i.beginPath(),i.strokeStyle="#304356",i.lineWidth=1.4;for(let S=0;S<24;S++)i.lineTo(112+S*3.04+8*r(),106+b*20-6*r()+8*r());i.stroke()}i.save(),i.translate(285,273),i.rotate(-.198),i.strokeStyle=h,i.lineWidth=3,i.strokeRect(-65,-24,130,48),u("一 名 未 退 館",0,0,17,h),i.restore()}for(let b=0;b<951;b++)d(r()*384,r()*384,r()*4,r()*3,"#3117022d");i.restore()}const m=new Bl(n);return m.anisotropy=12,m}const Gv=`varying vec3 P,N,localPoint,localNormal;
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
`,Hv=`varying vec2 tex;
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
`,Vv=`attribute vec4 surface;
varying vec3 P,N,localPoint,localNormal;varying vec4 S;varying vec2 U;
void main(){
 vec4 world=modelMatrix*vec4(position,1.);
 P=world.xyz;localPoint=position;localNormal=normal;N=mat3(modelMatrix)*normal;S=surface;U=uv;
 gl_Position=projectionMatrix*viewMatrix*world;
}`,Tt=s=>({value:s}),xc=(s,e)=>new et().multiplyMatrices(s,e),Rr=yo.clamp;async function Wv(s,e){const t=new tx({canvas:s,powerPreference:"high-performance",antialias:!1,alpha:!1});t.outputColorSpace=Fn;const n=t.extensions.has("EXT_color_buffer_float"),i=new fo,r=new $t(69,1,.04,95),a={outage:new Pt(0,1,-10,0),wetFace:0,handprint:0,drain:0,visitor:0,haunt:0,filmed:0,contact:new Pt(0,0,0,0),gateLight:0,knock:0,objects:null,finish:null,surge:0,surfaces:null,slope:null,age:null,ageG:null,tile:null,tileG:null,weather:null,court:null,signs:null,bounce:null,sun:He(...mv).normalize(),sunVP:new et,refVP:new et,mirrorVP:new et,lampPos:He(),lampDir:He(),sunset:1,power:1,glow:1,detail:1,worldTime:0,passId:0,shade:1,mirrorOn:0,waterGhost:He(0,-999,0),lamp:0,trail:-66,redLamps:pn.map(de=>He(1.961,1.538,de+2.689))},o=new Ou;let c=0;const l=["plaster","plaster-g","floor","floor-g","weather","court","surfaces","slope","objects","finish"].map(async(de,Ue)=>{let it=await o.loadAsync("./"+de+".webp");it.wrapS=it.wrapT=Ts,it.anisotropy=Ue===4||Ue===5?2:8,Ue>=6&&(it.flipY=!1),a[["age","ageG","tile","tileG","weather","court","surfaces","slope","objects","finish"][Ue]]=it,e(++c)}),h=fetch("./ward.gi?v=200").then(de=>de.arrayBuffer()).then(de=>{const Ue=gx(new Uint8Array(de));if(Ue.length!==268*44*460*4)throw Error("照明データを取得できません");const it=new fu(Ue,268,44,460);it.format=$n,it.minFilter=it.magFilter=Jt,it.needsUpdate=!0,a.bounce=it,e(++c)}),f=new _x().setMeshoptDecoder(tv).loadAsync("./patient.glb"),d=new Nn({side:mn,vertexShader:Vv,fragmentShader:Gv,uniforms:{}}),u=gv(d);i.add(u.root),e(++c),a.cold=u.lights.map(de=>He(...de)),a.signs=await Bv(u.labels);const g=Iv(t,a.signs,u.labels),_=(de,Ue,it=!1)=>{const Ye=new Pn(de,Ue,{type:n?ei:Dn,depthBuffer:!0});return it&&(Ye.depthTexture=new Wi(de,Ue)),Ye},p=_(1,1,!0),m=_(1,1),x=_(1,1),M=bv(t,p),b=xv(t,p),S=new Pn(4096,4096);S.depthTexture=new Wi(4096,4096);const w=new ra(-25.5,25.5,13.2,-13.2,.2,86),v=He(9.92,1.34,-15.55);w.position.copy(v).addScaledVector(a.sun,32),w.lookAt(v),w.updateMatrixWorld(),a.sunVP=xc(w.projectionMatrix,w.matrixWorldInverse);const y=He(1,.342,-.283).normalize(),R=He(6.59,1.654,-11.124),E=new ra(-11,11,5,-5,.2,48);E.position.copy(R).addScaledVector(y,22),E.lookAt(R),E.updateMatrixWorld(!0);const T=new $t(118,1,.081,3.7);T.position.copy(pc),T.lookAt(pc.clone().add(Rf)),T.updateMatrixWorld(!0),Object.assign(a,{eastSun:y,bulb:pc,axis:Rf,eastVP:xc(E.projectionMatrix,E.matrixWorldInverse),deskVP:xc(T.projectionMatrix,T.matrixWorldInverse)});const L=[u.root.getObjectByName("sky"),...Object.values(u.moving)],H=new cs({side:mn,colorWrite:!1});function D(){const de=L.map(Ye=>Ye.visible);L.forEach(Ye=>Ye.visible=!1);const Ue=new Nn({colorWrite:!1,side:mn,vertexShader:`attribute vec4 surface; varying float kind;
       void main(){kind=surface.w;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying float kind;
       void main(){int k=int(kind+.5);if(k==13||k==14||k==16||k==31||k==32)discard;gl_FragColor=vec4(1.);}`});i.overrideMaterial=Ue,S.scissorTest=!0;const it=(Ye,Mt,yt,_t,Ct)=>{S.scissor.set(Mt,yt,_t,Ct),S.viewport.set(Mt,yt,_t,Ct),t.setRenderTarget(S),t.render(i,Ye)};it(w,0,0,4096,2048);for(const Ye of L)(Ye.name.startsWith("partition")||Ye.name==="sheet")&&(Ye.visible=!0);it(E,0,2048,2560,2048);for(const Ye of L)Ye.visible=Ye.name==="phone"||Ye.name==="ticket";it(T,2560,2048,1536,1536),Ue.dispose(),t.setRenderTarget(null),i.overrideMaterial=null,L.forEach((Ye,Mt)=>Ye.visible=de[Mt])}D(),a.shadowMapA=S.depthTexture,a.lake=m.texture,a.mirror=x.texture;const{scene:j}=await f;e(++c),await Promise.all([...l,h]);for(let[de,Ue]of Object.entries(a))d.uniforms[de]=Tt(Ue);const I=d.uniforms,G=new $t(82,1,.052,24),O=new fn,C=new Pn(2304,2304);C.depthTexture=new Wi(2304,2304,fi),I.spotMap=Tt(C.depthTexture),I.spotVP=Tt(new et),I.spotShadow=Tt(0);const N=new en;N.add(j),i.add(N),j.rotation.y=-Math.PI/2,j.updateMatrixWorld(!0);const z={};j.traverse(de=>{de.isSkinnedMesh&&(de.frustumCulled=!1,de.material.roughness=.813,de.material.metalness=.04,de.material.emissiveMap=de.material.map,de.material.emissive.setRGB(.015,.019,.028)),de.isBone&&(z[de.name.replace(/mixamorig:?/,"")]=de,de.userData.rest=de.quaternion.clone())});const W=new di().setFromObject(j,!0),ee=1.762/(W.max.y-W.min.y);j.scale.multiplyScalar(ee),j.position.set(-(W.max.x+W.min.x)*.5*ee,-W.min.y*ee,-(W.max.z+W.min.z)*.5*ee),j.updateMatrixWorld(!0),N.visible=!1;const K=new xo(16574925,1.85,5),$=new zu(9812955,5717826,.171),k=new xo(10997214,.68,3.4);t.shadowMap.enabled=!0,t.shadowMap.type=Ur,t.shadowMap.autoUpdate=!1,k.castShadow=!0,k.shadow.mapSize.set(512,512),k.shadow.camera.near=.082,k.shadow.camera.far=3.4,k.shadow.normalBias=.0034,k.shadow.bias=-36e-5,k.shadow.radius=1.64,k.shadow.camera.updateProjectionMatrix();const V=new Bu(16773848,0,12,.472,.78,1.84);i.add(K,$,k,V,V.target);const q=new $t;q.layers.set(3);for(const de of[K,$,k,V])de.layers.enable(3);const te=vv(i,I),fe=Mv(u),se=yv(N,j,z);N.traverse(de=>{de.layers.enable(3),de.isMesh&&(de.castShadow=!0,de.receiveShadow=!0)});const xe=He(),qe=He(),oe=He(),ve=He(),Me=He(),Fe=new et;function Ae(de,Ue,it,Ye,Mt,yt){z[de+"UpLeg"].getWorldPosition(xe).applyMatrix4(Fe);const Ct=.946,Gt=((it/Ct+(Ue<0?.5:0))%1+1)%1,on=Gt>.553?tt((Gt-.553)/.447):0,kt=Ye?Ct*(.2765-Gt+on):Ue*.061,Cn=Ye&&Gt>.553?Math.sin((Gt-.553)*Math.PI/.447):0;qe.set(.119*Ue,.084+yt+Cn*(Ue<0?.062:.118),kt-.013-.066*Mt),Me.copy(qe).sub(xe);const ft=Math.min(.866,Me.length()),bn=.44,Li=.43;Me.normalize();const gi=(bn*bn-Li*Li+ft*ft)/(2*ft);ve.set(.142*Ue,0,1),ve.addScaledVector(Me,-ve.dot(Me)).normalize(),oe.copy(Me).multiplyScalar(gi).addScaledVector(ve,Math.sqrt(Math.max(1e-4,bn*bn-gi*gi))),re(de+"UpLeg",de+"Leg",oe.x,oe.y,oe.z),qe.sub(xe).sub(oe),re(de+"Leg",de+"Foot",qe.x,qe.y,qe.z),re(de+"Foot",de+"ToeBase",Ue*.057,-.364-Cn*.42,1)}function tt(de){return de*de*(3-2*de)}let B=new fn,Q=new J,le=new J;function re(de,Ue,it,Ye,Mt,yt=1){const _t=z[de],Ct=z[Ue];if(!_t||!Ct)return;_t.quaternion.copy(_t.userData.rest),_t.updateWorldMatrix(!0,!1),Q.copy(Ct.position).normalize().applyQuaternion(_t.getWorldQuaternion(B)),le.set(it,Ye,Mt).normalize().applyQuaternion(N.quaternion);const Gt=new fn().setFromUnitVectors(Q,le),on=_t.parent.getWorldQuaternion(B);Gt.premultiply(on.clone().invert()).multiply(on),_t.quaternion.premultiply(new fn().slerp(Gt,yt))}const U=kv(N,z,re);function Oe(de,Ue){if(!Ue){N.visible=!1,se(de,null);return}N.position.set(Ue.x,Ue.y||0,Ue.z);const it=Ue.only==="glass"?4.42-r.position.x:r.position.x;N.rotation.set(0,Ue.face??Math.atan2(it-Ue.x,r.position.z-Ue.z)+(Ue.yaw||0),Ue.invert?Math.PI:0,"YXZ"),Ue.invert&&(N.position.y+=Ue.crawl?3.244:3.117),N.scale.setScalar(Ue.size||1),N.visible=!0;const Ye=Ue.rush||0,Mt=!!Ue.walking,yt=Ue.distance||0;z.Hips.quaternion.copy(z.Hips.userData.rest);let _t=1.652;if(Ue.crawl)_t=U.crawl(de,Ue)+.238;else if(Ue.breach)U.emerge(de,Ue);else{const Ct=yt*2*Math.PI/.946,Gt=Mt?Math.cos(Ct):0,on=Mt?.072+.02*Math.cos(2*Ct):Ue.only?.006:.022;N.position.y-=(Ue.invert?-1:1)*on,N.updateMatrixWorld(!0),Fe.copy(N.matrixWorld).invert();const kt=.71*Math.sin(de*2.3)+.29*Math.sin(de*3.42),Cn=Math.pow(Math.max(0,Math.sin(de*2.32+.84)),21)*Math.sin(de*37),ft=Math.sin(de*36)*Ye+Cn*.63,bn=Mt?.246:.082;re("Spine","Spine1",.052*kt-.145*Gt,1,.107+.183*Ye+bn),re("Spine1","Spine2",-.033*kt+.136*Gt,1,.031+.214*Ye+.41*bn),re("Spine2","Neck",-.038*Gt,1,.111+.154*Ye,.39),re("Neck","Head",.081+.06*ft,1,.11+.23*Ye+bn),re("Head","HeadTop_End",.145*kt+.046+ft*.151+(Ue.tilt||0),1,.265-.51*Ye+.167*Cn);const Li=z.Neck,gi=(Ue.headTurn||0)+.081*kt+.21*ft,ds=Li.parent.getWorldQuaternion(B),mr=new fn().setFromAxisAngle(He(0,1,0),gi);Li.quaternion.premultiply(mr.premultiply(ds.clone().invert()).multiply(ds));for(let[Wn,kn]of[["Left",1],["Right",-1]]){const un=kn===1?Math.pow(Ye,.73):Math.pow(Ye,1.58)*.791,P=Mt?-.69*kn*Gt:.067*Math.sin(de*2.63+kn);re(Wn+"Arm",Wn+"ForeArm",kn*(.213+.53*un),-1+.942*un+.121*kt*kn,-.193+1.22*un+P),re(Wn+"ForeArm",Wn+"Hand",kn*(.038-.27*un),-.895+un*1.265,.292+.628*un+.074*kt+P*.81),re(Wn+"Hand",Wn+"HandMiddle1",kn*(.188-.24*un),-.945+1.14*un,.153+un*.965,.76),Ae(Wn,kn,yt,Mt,Ye,on);for(let Y of["Index","Middle","Ring","Pinky"])for(let ae=1;ae<4;ae++){const Z=z[Wn+"Hand"+Y+ae];Z&&(Z.quaternion.copy(Z.userData.rest),Z.rotateZ(kn*(.157+.188*Ye+.064*Math.sin(de*5.42+ae*2.79)+.065*Cn)))}}}se(de,Ue),K.position.copy(N.position).add(He(.457,Ue.crawl?_t+1.02:_t,Ue.crawl||Ue.breach?1.329:.729).multiplyScalar(Ue.size||1).applyQuaternion(N.quaternion)),K.intensity=(Ue.light??1)*(.206+.467*Ye),k.position.copy(N.position).add(He(-.524,Ue.crawl?1.647:1.986,-.613).multiplyScalar(Ue.size||1).applyQuaternion(N.quaternion)),k.intensity=(Ue.light??1)*(.834+.73*Ye)}const Ce=new Ut,Ze=ti(334),be=new Float32Array(3900*3);for(let de=0;de<be.length;de+=3)be[de]=Ze()*12.71-2.15,be[de+1]=Ze()*3.349,be[de+2]=Ze()*38-32;Ce.setAttribute("position",new nn(be,3));const at=new _u(Ce,new Nn({uniforms:{time:Tt(0),sunset:Tt(1),beam:I.lampDir,torch:I.lamp,sunVP:Tt(a.sunVP),sm:Tt(S.depthTexture)},transparent:!0,blending:ro,depthWrite:!1,vertexShader:`uniform float time,sunset,torch;uniform vec3 beam;uniform mat4 sunVP;uniform sampler2D sm;varying float a;
  void main(){
    vec3 p=position+vec3(.14*sin(position.z+time*.35),.104*cos(time*.67+position.x*2.),.11*cos(time*.35+position.y));
    vec3 q=(sunVP*vec4(p,1.)).xyz*.5+.5;float sun=step(q.z,texture2D(sm,q.xy*vec2(1.,.5)).r);
    vec4 cp=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*cp;gl_PointSize=clamp(3.1/-cp.z,1.,3.5);
    a=((.009+.053*sun)+sun*sunset*.68+.29*torch*smoothstep(.938,.998,dot(beam,normalize(p-cameraPosition))))*(1.-smoothstep(1.,12.,-cp.z))*smoothstep(.32,.958,-cp.z);
  }`,fragmentShader:"varying float a;void main(){gl_FragColor=vec4(1.,.83,.57,a*(1.-smoothstep(.11,.51,length(gl_PointCoord-.5))));}"}));i.add(at);const De=new $t,Ve=He(),F=He(),A=u.root.getObjectByName("ground"),ne=Array.from({length:4},()=>He());function _e(de){let Ue=1,it=-1,Ye=1,Mt=-1;for(let on=0;on<4;on++){const kt=ne[on].set(on%2?10.127:8.527,on<2?.986:2.352,-9.738).applyMatrix4(r.matrixWorldInverse);if(kt.z>-.035)return!0;kt.applyMatrix4(r.projectionMatrix),Ue=Math.min(Ue,kt.x),it=Math.max(it,kt.x),Ye=Math.min(Ye,kt.y),Mt=Math.max(Mt,kt.y)}const yt=Math.floor(Rr(.5*Ue+.405,0,1)*de.width),_t=Math.ceil(Rr(.5*it+.595,0,1)*de.width),Ct=Math.floor(Rr(.5*Ye+.405,0,1)*de.height),Gt=Math.ceil(Rr(.5*Mt+.595,0,1)*de.height);return _t<=yt||Gt<=Ct?!1:(de.scissor.set(yt,Ct,_t-yt,Gt-Ct),de.scissorTest=!0,!0)}function pe(de,Ue,it,Ye,Mt){if(Ue.scissorTest=!1,de===3&&!_e(Ue))return;De.projectionMatrix.copy(r.projectionMatrix),De.position.copy(r.position).addScaledVector(it,2*(Ye-r.position.dot(it))),r.getWorldDirection(F).reflect(it),Ve.set(0,1,0).applyQuaternion(r.quaternion).reflect(it),De.up.copy(Ve),De.lookAt(F.add(De.position)),De.updateMatrixWorld();const yt=de===1?"lake":"mirror";I[de===1?"refVP":"mirrorVP"].value.multiplyMatrices(De.projectionMatrix,De.matrixWorldInverse),Mt&&(t.shadowMap.needsUpdate=!0);const _t=I[yt].value;I[yt].value=null,I.passId.value=de,N.visible=Mt,A.visible=de!==1,t.setRenderTarget(Ue),t.render(i,De),Ue.scissorTest=!1,I[yt].value=_t,A.visible=!0,I.passId.value=0}const we=new Nn({uniforms:{halos:Tt(M.maps),frame:Tt(p.texture),zbuf:Tt(p.depthTexture),shadowMapA:Tt(S.depthTexture),eastVP:Tt(a.eastVP),sunVP:Tt(a.sunVP),sun:Tt(a.sun),eye:Tt(r.position),visitor:I.visitor,haunt:I.haunt,touch:Tt(0),torch:Tt(0),beam:Tt(I.lampDir.value),unproject:Tt(new et),pixel:Tt(new Pe),t:Tt(0),sunset:Tt(1),scare:Tt(0),effect:Tt(0),shockPhase:Tt(0),flash:Tt(0),fade:Tt(1),dim:Tt(1),detail:Tt(1),contrast:Tt(1.07)},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 tex; void main(){tex=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Hv}),Le=new sn(new gn(2,2),we),ue=new fo;Le.frustumCulled=!1,ue.add(Le);const me=new Eo,Se=we.uniforms;let X=1,ge=1;function he(de=X){X=de;const Ue=s.clientWidth||innerWidth,it=s.clientHeight||innerHeight,Ye=Math.min(de===2?Math.max(devicePixelRatio,1.19):devicePixelRatio,Math.sqrt([638e3,21e5,61e5][de]/(Ue*it)))*ge,Mt=Math.max(32,Math.round(Ue*Ye)),yt=Math.max(32,Math.round(it*Ye));r.aspect=Ue/it,r.fov=r.aspect<1?78:67,r.updateProjectionMatrix();const _t=de===2&&Mt*yt<45e5?b:0;_t!==p.samples&&(p.dispose(),p.samples=_t),t.setSize(Mt,yt,!1),p.setSize(Mt,yt),M.resize(Mt,yt);const Ct=[.26,.58,.872][de];m.setSize(Math.ceil(Mt*Ct),Math.ceil(yt*Ct)),x.setSize(Math.ceil(Mt*Ct),Math.ceil(yt*Ct)),Se.pixel.value.set(1/Mt,1/yt),Se.detail.value=de,I.detail.value=de}window.addEventListener("resize",()=>he()),he();const Re=He(0,1,0),Ee=He(1,0,0),Te=He(0,0,1),Je=["treatment","beds","radiology"].map(de=>u.root.getObjectByName(de)),ht=[0,1,2,3].map(de=>u.root.getObjectByName("suiteDetail"+de)),ye=de=>u.root.getObjectByName(de),Qe=ye("reception"),lt=[0,1,2].map(de=>ye("bay"+de)),ke=["transepts","eastGallery","suiteWalls","fireStairs",...Array.from({length:4},(de,Ue)=>"suiteShell"+Ue)].map(ye);function wt(de,Ue=null){let{x:it,z:Ye,y:Mt=1.56,yaw:yt,pitch:_t,roll:Ct=0,sunset:Gt=0,power:on=1,lamp:kt=1,t:Cn,ghost:ft,glow:bn=1,dim:Li=1,scare:gi=0,effect:ds=0,shockPhase:mr=0,flash:Wn=0,fade:kn=1}=de;r.position.set(it,Mt,Ye),r.rotation.set(_t,yt,Ct,"YXZ"),r.updateMatrixWorld();for(let Z=0;Z<3;Z++){const ie=u.moving["door"+Z];Je[Z].visible=ie.position.z<ie.userData.origin.z-.001||it>2.06&&Math.abs(Ye-pn[Z])<6.5}const un=it>2.495&&it<10.55?pn.findIndex(Z=>Math.abs(Ye-Z)<4):-1,P=un>=0&&Math.abs(u.moving["door"+un].position.z-(pn[un]+1.55))<.001;Qe.visible=!P;for(let Z=0;Z<3;Z++)lt[Z].visible=!P||Z===un;for(const Z of ke)Z.visible=!P;for(let Z=0;Z<4;Z++)ht[Z].visible=!P&&(it>2.09||Ye>-3.2||Math.abs(Ye+11)<2.3||Ye<-29.4)&&Math.abs(Ye+2.5+8.7*Z)<(it>14?17:21);O.setFromEuler(new Ri(de.lampPitch??_t,de.lampYaw??yt,Ct,"YXZ")),I.lampDir.value.set(0,0,-1).applyQuaternion(O),I.lampPos.value.copy(r.position).add(He(.153,-.177,-.063).applyQuaternion(O));for(const[Z,ie]of Object.entries({sunset:Gt,power:on,glow:bn,lamp:kt,trail:de.trail??-66,worldTime:Cn,shade:de.shade??1}))I[Z].value=ie;I.outage.value.fromArray(de.outage||[0,1,-10,0]);for(const Z of["wetFace","handprint","drain","visitor","haunt","filmed","gateLight"])I[Z].value=de[Z]||0;I.contact.value.set(ft?.x||0,ft?.z||0,ft?.face||0,ft?.crawl&&!ft.only&&!ft.invert?1:0);for(let Z=0;Z<3;Z++)I.redLamps.value[Z].y=de.off?.[Z]?-20:1.538;at.material.uniforms.time.value=Cn,at.material.uniforms.sunset.value=Gt,I.surge.value=de.storm||0,te(de),fe(de),Oe(Cn,ft),I.knock.value=de.pane||0,V.position.copy(I.lampPos.value),V.target.position.copy(V.position).add(I.lampDir.value),V.intensity=ft?kt*(ft.only==="wire"?.12:1.548)*Math.min(1,.216+.17*r.position.distanceTo(N.position)**2):0,I.waterGhost.value.set(ft?.x||0,ft?.only==="water"?1:-999,ft?.z||0),I.spotShadow.value=0,kt>.12&&X>0&&(G.position.copy(I.lampPos.value),G.quaternion.copy(O),G.updateMatrixWorld(),I.spotVP.value.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),at.visible=!1,N.visible=!!ft&&!ft.only&&!ft.breach,i.overrideMaterial=H,t.setRenderTarget(C),t.render(i,G),i.overrideMaterial=null,at.visible=!0,I.spotShadow.value=1);const Y=it>4.64&&it<10.7&&Ye>-9.737&&Ye<-2.2&&Math.cos(yt)>-.12;I.mirrorOn.value=Y?2:it<2.17&&Ye>.11&&I.lampDir.value.x>-.35?1:0,ft?.only==="wire"?(q.projectionMatrix.copy(r.projectionMatrix),q.position.copy(r.position),q.quaternion.copy(r.quaternion),q.updateMatrixWorld(),I.mirrorVP.value.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),N.visible=!0,I.mirrorOn.value=0,t.setClearAlpha(0),t.shadowMap.needsUpdate=!0,t.setRenderTarget(x),t.render(i,q),t.setClearAlpha(1)):Y?pe(3,x,Te,-9.738,!!ft&&!ft.breach&&(!ft.only||ft.only==="basin")):I.mirrorOn.value&&pe(2,x,Ee,2.21,!!ft&&ft.only!=="water"),Y&&Ye<-8.283&&Math.cos(yt)>.967&&_t>-.125&&r.aspect>1&&r.aspect<2.15?ft&&!ft.only&&(t.shadowMap.needsUpdate=!0):pe(1,m,Re,0,!!ft&&(!ft.only||ft.only==="water")),N.visible=!!ft&&!ft.only,N.visible&&k.shadow.map===null&&(t.shadowMap.needsUpdate=!0),t.setRenderTarget(p),t.render(i,r),de.reach&&g(r.aspect,de.reach),M.render(),Se.touch.value=de.reach?.amount||0,Se.torch.value=kt,Se.unproject.value.multiplyMatrices(r.matrixWorld,r.projectionMatrixInverse);for(let[Z,ie]of Object.entries({t:Cn,sunset:Gt,scare:gi,effect:ds,shockPhase:mr,flash:Wn,fade:kn,dim:Li}))Se[Z].value=ie;t.setRenderTarget(Ue),t.render(ue,me)}function Xt(){const de=new Pn(16,9);wt({x:8.92,z:-8.39,yaw:0,pitch:-.08,t:0,wetFace:.64,ghost:{x:8.93,z:-9.858,y:.19,breach:.77,rush:.51,light:.73},reach:{amount:1,sec:1,held:!0,id:"find0"}},de),t.setRenderTarget(null),de.dispose()}return{renderer:t,eye:r,world:u,draw:wt,prepare:Xt,resize:he,ghost:N,bones:z,scene:i,postU:Se,u:I,canvas:s,adapt(de){ge=Rr(de,.58,1),he()}}}const qv=[0,.61],Xv=[.655,.61],jv=[1.31,.61],Kv=[1.965,.63],Jv=[2.64,.61],Yv=[3.295,.61],Zv=[3.95,.61],$v=[4.605,.63],Qv=[5.28,.61],e3=[5.935,.61],t3=[6.59,.61],n3=[7.245,.63],i3=[7.92,.61],s3=[8.575,.61],r3=[9.23,.61],a3=[9.885,.63],o3=[10.56,.61],c3=[11.215,.61],l3=[11.87,.61],h3=[12.525,.63],f3=[13.2,1.7],u3=[14.945,1.7],d3=[16.69,1.7],p3=[18.435,2.02],m3=[20.5,2.02],g3=[22.565,2.02],b3=[24.63,2.02],x3=[26.695,2.705],v3=[29.445,2.705],_3=[32.195,2.705],M3=[34.945,2.705],y3=[37.695,.62],S3=[38.36,.62],w3=[39.025,2.56025],E3=[41.63025,3.1578125],T3=[44.8330625,2.0528125],A3=[46.930875,1.40571875],R3=[48.38159375,1.47],P3=[49.89659375,1.47],C3=[51.41159375,1.47],L3=[52.92659375,.68975],D3=[53.66134375,.63003125],N3=[54.93865625,1.29],I3=[56.27365625,1.29],F3=[57.60865625,1.29],U3=[58.94365625,.606],k3=[59.59465625,.744],O3=[60.38365625,.645],z3=[61.07365625,.75],B3=[61.86865625,.63796875],G3=[62.551625,.753],H3=[63.349625,.658],V3=[64.052625,.72496875],W3=[64.82259375,.706],q3=[65.57359375,.69896875],X3=[66.3175625,.67996875],j3=[67.04253125,.665],K3=[67.75253125,.60596875],J3=[68.4035,.686],Y3=[69.1345,.65496875],Z3=[69.83446875,.72],$3={step0:qv,wet0:Xv,other0:jv,hit0:Kv,step1:Jv,wet1:Yv,other1:Zv,hit1:$v,step2:Qv,wet2:e3,other2:t3,hit2:n3,step3:i3,wet3:s3,other3:r3,hit3:a3,step4:o3,wet4:c3,other4:l3,hit4:h3,knock0:f3,knock1:u3,knock2:d3,door0:p3,door1:m3,shut0:g3,shut1:b3,ring0:x3,ring1:v3,ring2:_3,ring3:M3,lift:y3,cradle:S3,welcome:w3,last:E3,answer:T3,leave:A3,call0:R3,call1:P3,call2:C3,cloth:L3,gown:D3,switch:[54.336375,.55728125],tray0:N3,tray1:I3,tray2:F3,breath0:U3,exhale0:k3,breath1:O3,exhale1:z3,breath2:B3,exhale2:G3,breath3:H3,exhale3:V3,breath4:W3,exhale4:q3,breath5:X3,exhale5:j3,breath6:K3,exhale6:J3,breath7:Y3,exhale7:Z3},Gn=ti(459073);class Q3{async load(){const e=await fetch("./ward.flac?v=12");if(!e.ok)throw Error("音響ファイルが見つかりません");const t=new OfflineAudioContext(1,1024,32e3);this.bank=await t.decodeAudioData(await e.arrayBuffer()),this.last={},this.placed=new Set}start(e){if(this.ctx){this.volume(e),this.ctx.resume();return}const t=this.ctx=new AudioContext;t.resume(),this.out=t.createGain();const n=t.createDynamicsCompressor();n.threshold.value=-9.6,n.knee.value=9,n.ratio.value=8,n.attack.value=.003,n.release.value=.195;const i=this.master=t.createWaveShaper();i.curve=Float32Array.from({length:4097},(d,u)=>{const g=u/2048-1,_=Math.abs(g);return _<.57?g:Math.sign(g)*(.57+.316*Math.tanh((_-.57)*3.165))}),this.out.connect(n).connect(i).connect(t.destination),this.volume(e);const r=(d,u)=>{const g=t.createBuffer(2,Math.floor(t.sampleRate*d),t.sampleRate);for(let m=0;m<2;m++){let x=g.getChannelData(m),M=0,b=0;for(let S=0;S<x.length;S++){const w=S/t.sampleRate,v=Gn()*2-1;M+=.063*(v-M),b+=.37*(v-b),x[S]=Math.min(1,Math.max(0,w-.009)*55)*(.58*M*Math.exp(-6.92*w/d)+b*.23*Math.exp(-9.1*w/d)+.147*v*Math.exp(-13.3*w/d))}for(let S=0;S<u.length;S++)x[Math.floor((u[S]+m*.003*(S%2?1:-1))*t.sampleRate)]+=(S%2?-1:1)*4.4/(1+S*.42)}const _=t.createConvolver(),p=t.createGain();return _.buffer=g,_.connect(p).connect(this.out),[_,p]},[a,o]=r(3.82,[.016,.023,.048,.069,.101,.149,.213,.247,.366]),[c,l]=r(1.48,[.009,.018,.027,.039,.045,.063,.117]);this.reverb=t.createGain(),this.reverb.connect(a),this.reverb.connect(c),this.send=o,this.roomSend=l,o.gain.value=.5,l.gain.value=.144;const h=this.static=t.createBuffer(1,t.sampleRate*4,t.sampleRate),f=h.getChannelData(0);for(let d=0;d<h.length;d++)f[d]=2*Gn()-1;this.air=t.createGain(),this.air.gain.value=.069,this.air.connect(this.out);for(let d=0;d<4;d++){const u=t.createBufferSource();u.buffer=h,u.loop=!0,u.playbackRate.value=.183+Gn()*.86;const g=t.createBiquadFilter();g.type="bandpass",g.frequency.value=[130,381,890,2882][d],g.Q.value=1.73;const _=t.createGain();_.gain.value=[1.3,.62,.11,.057][d],u.connect(g).connect(_).connect(this.air),u.start(0,d*.97)}this.rain=t.createGain(),this.rain.gain.value=.012,this.rain.connect(this.out);for(let d=0;d<3;d++){const u=t.createBufferSource(),g=t.createBiquadFilter(),_=t.createStereoPanner();u.buffer=h,u.loop=!0,u.playbackRate.value=.81+d*.077,g.type="bandpass",g.frequency.value=[970,2890,5232][d],g.Q.value=.68,_.pan.value=[-.46,.33,-.69][d],u.connect(g).connect(_).connect(this.rain),u.start(0,d*1.24)}this.hum=t.createGain(),this.hum.gain.value=.003,this.hum.connect(this.out);for(let d of[45.96,46.36,69.32,91.98,92.38,140.05,184.52,246.88]){const u=t.createOscillator();u.frequency.value=d,u.connect(this.hum),u.start()}this.sources=[]}setPaused(e){this.ctx&&(e?this.ctx.suspend():this.ctx.resume())}volume(e){this.ctx&&this.out.gain.setTargetAtTime(.84*e,this.ctx.currentTime,.045)}tick(e,t,n,i){if(!this.ctx)return;const r=this.ctx.currentTime,a=n<2.29||n>10.62&&n<14.2,o=i.room===6,c=i.director?.outage?Math.min(1,Math.max(0,(i.t-i.director.outage.at-2)*.53)):0;this.hum.gain.setTargetAtTime((.003+.0042*t)*(1-c*.94),r,.55),this.air.gain.setTargetAtTime((a?.058:.022)*(1-c*.83),r,.38),this.send.gain.setTargetAtTime(a?.6:o?.46:.145,r,.15),this.roomSend.gain.setTargetAtTime(a?.105:o?.693:.476,r,.15),this.rain.gain.setTargetAtTime(n<2?.012-.003*n:.004+Math.max(0,(n-16)*.0018),r,.56),this.ear=i;for(const l of this.placed)this.spatial(l)}spatial(e){if(!this.ear)return;const{x:t,z:n,yaw:i}=this.ear,r=e.x-t,a=e.z-n,o=Math.hypot(r,a),c=this.ctx.currentTime,l=Math.max(0,(Math.sin(i)*r+Math.cos(i)*a)/Math.max(.05,o)),h=e.x>2.42!=t>2.42,f=h?this.ear.rooms?.[this.ear.room]?.896:.464:1,d=(g,_)=>{e.live?g.setTargetAtTime(_,c,.056):g.setValueAtTime(_,c)};d(e.pan.pan,.86*(r*Math.cos(i)-a*Math.sin(i))/Math.max(1,o)),d(e.lp.frequency,(16400-6550*l)*f/(1+.124*o));const u=Math.min(1.09,(e.bell?2.48:2.8)/(o*.57+1));d(e.direct.gain,u*f),d(e.wet.gain,e.send*Math.min(1,Math.sqrt(u*f))*(h?.89:1)),e.echo&&(d(e.echo.delayTime,.019+Math.min(.066,o/342)),d(e.wall.gain,.165*u*f)),e.live=!0}foley(e,t,n,i){if(!this.bank)return!1;const r=this.ctx,a=r.currentTime;let o=e,c=1,l=.974+Gn()*.046,h=.5,f=0;const d=(w,v)=>{let y=Math.floor(Gn()*(v-1));return this.last[w]===void 0?y=Math.floor(Gn()*v):y>=this.last[w]&&y++,this.last[w]=y,w+y};switch(e){case"step":case"other":case"wet":case"run":o=d(e==="run"?"step":e,5),l*=e==="run"?1.043:e==="other"?.787:.936,c=e==="run"?.87:e==="other"?.77:.741,h=e==="other"?1.61:.71;break;case"ring":o=d("ring",4),l=.998+Gn()*.004,c=1.94,h=.919;break;case"lift":case"cradle":c=e==="lift"?.57:.796,l=.937,h=.708;break;case"welcome":case"last":c=.438,l=1,h=.74;break;case"answer":case"leave":c=.573,l=1,h=.395;break;case"glassTap":o="knock0",l=1,c=.978,h=1.362;break;case"knock":o=d("knock",3),c=1.04,h=1.43;break;case"door":case"shut":o=d(e,2),c=e==="door"?.879:1.14,l=1,h=e==="door"?.861:1.331;break;case"slam":o=d("hit",5),c=1.04,h=1.62;break;case"breath":case"exhale":o=d(e,8),c=e==="breath"?.362:.467,h=.138,l*=.899+n*.217;break;case"palm":o=d("wet",5),l=.662+Gn()*.175,c=.937,h=1.21;break;case"switch":o="switch",l=.79+Gn()*.193,c=.881,h=1.221;break;case"click":o="switch",c=.49;break;case"cloth":case"gown":c=.57;break;case"call":o="call0",c=.46,h=1.25;break;case"call0":case"call1":case"call2":c=.47,h=1.54;break;case"tray":o=d("tray",3),c=.91,h=1.29;break;default:return!1}const[u,g]=$3[o],_=r.createBufferSource(),p=r.createGain(),m=r.createStereoPanner();_.buffer=this.bank,_.playbackRate.value=l,p.gain.value=c*n,m.pan.value=Math.min(1,Math.max(-1,t));const x=r.createGain(),M=r.createGain(),b=r.createBiquadFilter();x.gain.value=h,b.type="lowpass",b.frequency.value=13900,b.Q.value=-3,_.connect(p).connect(b).connect(m).connect(M).connect(this.out),m.connect(x).connect(this.reverb);let S;if(i){if(S={x:i[0],z:i[1],pan:m,direct:M,lp:b,wet:x,send:h,bell:e==="ring"},S.bell){S.echo=r.createDelay(.16),S.wall=r.createGain();const w=r.createStereoPanner(),v=r.createBiquadFilter();v.type="lowpass",v.frequency.value=4450,w.pan.value=-.52,b.connect(S.echo).connect(v).connect(S.wall).connect(w).connect(this.out)}this.placed.add(S),this.spatial(S)}return _.start(a+f,u,g),this.sources.push(_),_.onended=()=>{this.placed.delete(S),this.sources=this.sources.filter(w=>w!==_)},!0}emit(e,t,n,i,r,a=0,o=0,c=.008,l="sine",h=1){if(!this.ctx)return;const f=this.ctx,d=f.currentTime+a,u=e?f.createBufferSource():f.createOscillator(),g=f.createGain(),_=f.createStereoPanner();let p;if(e){u.buffer=this.static,u.loop=!0;const m=f.createBiquadFilter();m.type="bandpass",m.Q.value=h,u.connect(m).connect(g),p=m.frequency}else u.type=l,u.connect(g),p=u.frequency;p.setValueAtTime(t,d),p.exponentialRampToValueAtTime(n,d+i),g.gain.setValueAtTime(1e-5,d),g.gain.linearRampToValueAtTime(r,d+c),g.gain.exponentialRampToValueAtTime(1e-5,d+i+c),_.pan.value=Math.max(-1,Math.min(o,1)),g.connect(_),_.connect(this.out),_.connect(this.reverb),e?u.start(d,Gn()*3):u.start(d),u.stop(d+i+c+.03),this.sources.push(u),u.onended=()=>{this.sources=this.sources.filter(m=>m!==u)}}stop(){for(let e of this.sources||[])try{e.stop()}catch{}this.ear=null,this.placed?.clear()}tone(...e){this.emit(!1,...e)}hiss(...e){this.emit(!0,...e)}play(e,t=0,n=1,i){if(!this.ctx||this.foley(e,t,n,i))return;const r=(o,c,l,h,f=0,d=t,u,g)=>this.hiss(o,c,l,h*n,f,d,u,"",g),a=(o,c,l,h,f=0,d=t,u,g)=>this.tone(o,c,l,h*n,f,d,u,g);switch(e){case"relay":r(727,111,.189,.51),a(207,88,.164,.103,0,t,.007,"triangle"),r(5258,1941,.092,.32,.039,t,.002,2);break;case"snare":this.foley("palm",t,.61*n),this.foley("cloth",-t,.56*n),a(127,33,1.047,.535),r(1541,227,.746,.64,.011),r(463,190,1.17,.39,.099,-t,.027),a(208,47,.383,.186,.041,t,.006,"triangle");break;case"scrape":for(let o=0;o<4;o++)r(2301+o*321,667+o*69,.564,.159,.078*o,t-.04*o,.044,6),a(533+o*87,358+o*19,.557,.029,.091*o,t,.098,"triangle");break;case"silver":for(let o=0;o<4;o++)a(2386+o*1.42,1137+o*3.17,2.27,.015,.047*o,t+o*.08,.53),r(379+o*542,2620+o*44,1.513,.152,.23*o,t-o*.147,.386,5);a(72,100,2.694,.147,.117,t,.718);break;case"fuse":r(8022,528,1.256,.196),a(103,44,1.739,.177,0,t,.016,"triangle"),a(61.2,40,1.149,.162,.109);break;case"snow":r(6494,944,2.576,.276,.087,-.183,.226,.38),r(5494,4471,1.357,.139,1.014,.142,.37,.7),a(59.96,57,2.885,.12,.214,t,.161,"triangle");for(let o=0;o<8;o++)r(4768,1094,.091,.128,.948+.062*o,t);break;case"line":for(let o=0;o<2;o++){const c=.408*o;a(400,400,.434,.083,c),a(455,455,.467,.068,c+.016),r(1174,884,.42,.121,c+.035,t,.011)}r(2496,1784,1.276,.177,.933,-t,.039);break;case"chair":for(let o=0;o<16;o++)r(431,217,.164,.341,.068*o,t-o*.054),o%4===0&&a(991,1503,.276,.024,.062*o,t,.03,"triangle");break;case"shock":a(131,24,2.17,.613),r(899,92,1.903,.97);for(let o=0;o<8;o++)a(212+o*41,97+o*11,1.9,.06,.01*o,t,.008,"sawtooth");r(3919,1466,1.229,.195,.036);break;case"scream":this.play("shock",t,n);for(let o=0;o<7;o++)a(463+o*38,981+9*o,.993,.062,.056,t,.11,"triangle");r(2688,918,1.7,.729,.028,t,.124,3.06),r(700,1461,2,.715,.034,t,.13,4);break;case"light":a(75,36,1.538,.316),r(434,163,1.236,.369);for(let o=0;o<5;o++)r(3187,406,.066,.176,.073*o);break;case"thunder":for(let o=0;o<13;o++)r(81+Gn()*122,42,2.8+Gn(),.51-o*.027,o*.193,t+.031*o,.16),r(420+Gn()*211,123,1.42,.076,o*.274,t,.18);break;case"drop":a(816,1590,.18,.071),a(921,1198,.48,.032,.015);break;case"whisper":r(843,2255,1.47,.229,0,t,.31),r(3588,1062,.876,.145,.25,t,.08);break;case"bow":for(let o=0;o<7;o++)a(130+o*1.8,288-o*13,4.4,.034,o*.02,t,.73,"triangle");break;case"beat":a(69,34,.362,.22),a(56,37,.426,.169,.173);break;case"done":a(739,739,1.279,.067),a(493,493,1.668,.061,.248);break;case"piano":for(let o=0;o<4;o++)for(let c of[1,2,3.001]){let l=[246.93,369.99,349.23,164.82][o]*c;a(l,l-.97,3.818,.093/c,.56*o)}break}}voice(e,t=0){this.play(e,t,1,["welcome","last"].includes(e)?[1.924,2.695]:null)}}const Wa=s=>40+14*s,zi=s=>350+10*s,ca=s=>String(s).padStart(2,"0"),vc=s=>s.toLocaleString("ja-JP");function e_(s){const e=r=>{const a=r<3?2.22:14.2,o=r<3?10.62:22.2,c=r<3?-2-10*r:ls[r-3],l=r<3?c-8:ls[r-2],h=Wa(a),f=(o-a)*14,d=zi(l),u=zi((l+c)/2),g=r<3&&!s.off[r],_=Un.flatMap((m,x)=>m.room===r?[s.collected(x)]:[]),p=r===3?"ナース|ステーション":r===1?"４０２号室":Ro[r];return`<g class="${s.room===r?"is-here":""}">
    <rect x="${h}" y="${d}" width="${f}" height="${(c-l)*10}" class="cell"/>
    <path d="M${h},${zi(ir[r])-8.4}v16.8" class="gap"/>
    <path d="M${h},${zi(ir[r])-8.4}h7m-7 16.8h7" class="jamb"/>
    <text x="${h+f*.53}" y="${u-(r===3?8:0)}">${p.replace("|",'<tspan x="'+(h+f*.53)+'" dy="15">')}</text>
    ${r<3?`<circle class="${g?"alert":"quiet"}" cx="${h+14}" cy="${zi(ir[r])}" r="5"/>`:""}
    ${_.map((m,x)=>`<path transform="translate(${h+f-14-x*10} ${d+11})" d="M-3 -3H3V3H-3Z" class="${m?"filed":"missing"}"/>`).join("")}
   </g>`.replace("</text>",r===3?"</tspan></text>":"</text>")},t=Wa(s.x),n=zi(s.z);let i="";if(s.found>=2){const r=Math.max(.83,10.9-s.found*.957-Math.min(6,s.maps)*.415);let a=s.x+Math.sin(s.yaw)*r,o=s.z+Math.cos(s.yaw)*r;r>3.4&&(a=s.x>10.62?12.39:0,o=s.z+(s.z<-15?1:-1)*r),a=Math.max(-1.39,Math.min(21.27,a)),o=Math.max(-31.58,Math.min(5,o));const c=Wa(a),l=zi(o),h=5.84;i=`<g class="echo" transform="translate(${c} ${l}) rotate(${90+Math.atan2(10*(s.z-o),14*(s.x-a))*57.296})">
      <path d="M0 -10L6 6 0 3 -6 7Z M1 -8L7 7 -1 4 -6 6Z"/>
      <circle r="${h+5.5}" stroke-dasharray="23 6 34 6" stroke-width="1.6"/>
      <circle r="${h+4.6}" stroke-width=".65" cx=".6" cy="1.1"/>
    </g>`}return`<svg class="plan" viewBox="0 0 365 424" role="img" aria-label="東病棟四階の案内図。現在地は${Jl(s.x,s.z,s.room)}">
  <defs><pattern id="rule" width="14" height="10" patternUnits="userSpaceOnUse"><path d="M14 0H0V10" stroke="#385653" opacity=".14" stroke-width=".85" fill="none"/></pattern></defs>
  <rect width="365" height="424" fill="url(#rule)"/>
  <g class="walls">
    <rect x="9" y="26" width="62" height="382" class="path"/>
    <rect x="189" y="26" width="50" height="342" class="path"/>
    ${Wr.map(r=>`<path class="passage" d="M66 ${zi(r)}h129"/>`).join("")}
    ${[0,1,2,3,4,5,6].map(e).join("")}
    ${ld.map(([r,a])=>`<path d="M${Wa(r)-12} ${zi(a)}h24" class="gap"/>`).join("")}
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
 </svg>`}function t_(s){const e=s.found,t=[0,3,1,4,2,5,6,7,8,9].map(n=>{const i=Un[n],r=s.collected(n),a=["処置室","４０２","Ｘ線室","詰所","カルテ庫","談話室","水治療室"][i.room];return`<button class="entry ${r?"collected":""} ${s.room===i.room?"present":""}" ${r?'data-do="'+i.id+'"':"disabled"}>
    <b>${ca(n+1)}</b><span>${a}</span><em>${i.photo!=null?"写":"録"}</em>
    <span>${r?i.name:i.hint}</span><i>${r?"›":"　"}</i></button>`}).join("");return`<small>市立夕凪病院　／　東病棟　　　４Ｆ</small>
 <h2 id="h">四階案内図<span>${Jl(s.x,s.z,s.room)}</span></h2>
 <div class="folio">
   <div class="plot">${e_(s)}
     <div class="legend"><span>▲ 現在地</span><span>● 呼出中</span><span>■ 回収済み</span></div>
   </div>
   <div class="index">
    <div class="direction">${s.objective()}</div>
    <div class="tally">遺留品　<output>${ca(e)} / ${us}</output>　<small>任意</small><b>１点につき ＋500</b></div>
    ${t}
    <div class="undertext">${e>=2?"「 "+cv(e).split("").join("　")+" 」":s.ticket?"写真と記録は、ここで読み返せます。":"受付にて面会票をお受け取りください。"}</div>
   </div>
 </div>
 <div class="footnote"><span>呼出３件を止め、面会票を受付に返すと、水治療室の非常口から脱出できます。<br>遺留品は集めるほど怪異が強まり、退館時の評価が上がります。</span>
 <button class="affirm" data-do="close">院内図を閉じる</button></div>`}function n_({mask:s,count:e,altered:t}){const n=Un.map((i,r)=>{const a=s&1<<r,o=a&&i.photo!=null&&t&1<<r?"二重露光":"";return'<button class="entry '+(a?"collected":"")+'" '+(a?'data-do="'+i.id+'"':"disabled")+"><b>"+ca(r+1)+"</b><em>"+(i.photo!=null?"写":"録")+"</em><span>"+(a?i.name:"未回収")+"</span><span>"+(o||Ro[i.room])+"</span><i>"+(a?"›":"")+"</i></button>"}).join("");return'<small>市立夕凪病院　／　保管台帳</small><h2 id="h">持ち帰った遺留品　'+e+" / "+us+"</h2>"+n+'<div class="instruction">脱出したときに持ち帰った品です。<br>記録はこのブラウザに残ります。次の探索で回収した分だけが、その回の成績に加算されます。</div><div class="line"><button data-do="close" class="affirm">タイトルへ</button></div>'}function i_(s,e,t,n){const i=Un.indexOf(e),r=e.photo!=null,a=t==="collection"?!!(n.altered&1<<i):s.found>=5&&(s.found>=8||s.sequence.indexOf(i)<s.found-1),o=`<small>遺留品　№ ${ca(i+1)}　／　${Ro[e.room]}</small><h2 id="h">${e.name}</h2>`,c=`<div class="line">${r?'<button data-do="flip">裏を見る</button>':""}${r&&a?'<button data-do="examine">元の写真</button>':""}<button class="affirm" data-do="close">${t==="collection"?"台帳に戻る":t==="map"?"院内図に戻る":r?"写真をしまう":"記録をしまう"}</button></div>`,l=a?`<p class="new-ink">${e.changed}</p>`:"";if(!r)return o+`<div class="stamp">${e.date}</div><p>${e.text}</p>`+l+c;const h="./evidence-"+e.photo+"a.webp",f="./evidence-"+e.photo+"b.webp";return o+`<div class="instant">
   <div class="exposure">
    <img src="${h}" width="896" height="794" alt="${e.name}">
    ${a?`<img class="intruder" src="${f}" width="896" height="794" alt="${e.changed}">`:""}
   </div>
   <div class="reverse" hidden><p>${e.text}</p>${l}</div>
   <div class="caption">${e.date}</div>
 </div>`+c}function s_(s,e){const t=lv(s),n=s.end==="release",i=e.logEnding(s.end,t.score),r=n?"門を出るまで、右手に重みがあった。<br>朝日に透かすと、赤い識別帯は空っぽだった。":"非常階段を駆け下り、雨の中へ飛び出した。<br>家に着くと、留守番電話のランプが点いていた。",a=n?t.n===us?"「ぜんぶ、覚えていてくれたんですね」":"帰り道の足音は、私の分だけ。":"「四〇二です。いま、玄関にいます」";return`<small>市立夕凪病院　東病棟　／　面会票（控え）</small>
 <h2 id="h">脱出　<span>結末　${n?"弐　退院":"壱　退館"}</span></h2>
 <p class="epilogue">${r}</p><p class="new-ink">${a}</p>
 <section class="result">
  <div class="score"><small>調査成績</small><output>${vc(t.score)}</output><small> 点</small><em>${t.grade}</em></div>
  <dl>
   <dt>呼出停止　${s.count}／3　・　脱出</dt><dd>5,000 点</dd>
   <dt>遺留品　${t.n}／10　×　500 点</dt><dd>＋${vc(500*t.n)} 点</dd>
   <dt>写真　${t.photos}／5　　記録　${t.n-t.photos}／5</dt><dd>怪異　${t.seen} 種</dd>
  </dl>
  <div class="time"><span>滞在時間　${Math.floor(t.seconds/60)}分${ca(t.seconds%60)}秒</span>自己最高　${vc(i)} 点</div>
 </section>
 <div class="line"><button data-do="title">タイトルへ</button><button data-do="again" class="affirm">もう一度</button></div>`}const En=s=>document.querySelector(s),ys=(s,e)=>"<small>"+s+'</small><h2 id="h">'+e+"</h2>",jn=(s,e,t="")=>'<button type="button" data-do="'+s+'" class="'+t+'">'+e+"</button>",Xs=(...s)=>'<div class="line">'+s.join("")+"</div>",qa=(s="閉じる")=>jn("close",s,"affirm"),r_='<button class="x" aria-label="閉じる" data-do="close">×</button>';class a_{constructor(e){this.host=e,this.panel=En("#panel"),this.panel.addEventListener("click",t=>{const n=t.target.closest("button");n&&!n.disabled&&this.press(n.dataset.do)}),this.panel.addEventListener("input",t=>{const n=t.target;n.name&&(e.opts[n.name]=n.type==="checkbox"?n.checked:+n.value,e.configure(n.name))}),this.timers=[]}clean(){this.timers.forEach(clearTimeout),this.timers.length=0}later(e,t){this.timers.push(setTimeout(t,e))}set(e,t="",n=!0){this.panel.className=t,this.panel.innerHTML=(n?r_:"")+e,this.panel.focus({preventScroll:!0}),En("#shade").scrollTop=0}show(e,t){this.clean(),this.busy=!1,this.id=e,this.back=t;const n=this.host.game;if(e==="pause"||e==="settings"){const{vol:i,sens:r,q:a,motion:o,flicker:c}=this.host.opts,l=(d,u)=>'<label class="opt">'+d+u+"</label>",h=(d,u,g,_)=>'<input type="range" name="'+d+'" min="'+g+'" max="'+_+'" value="'+u+'">',f=(d,u)=>'<input type="checkbox" name="'+d+'" '+(u?"checked":"")+">";this.set(ys("夕凪病院　／　東病棟　４階",e==="pause"?"一時停止":"操作・設定")+'<p class="info">'+(this.host.touch?"左でスライドして歩く。大きく倒すと走ります。右をなぞって視点を動かし、丸いボタンで調べます。":"WASD で移動、Shift で走る。マウスまたは矢印キーで視点を動かす。E またはクリックで調べる。<br>F  懐中電灯　 M  院内図　 Esc  一時停止")+"</p>"+l("音量",h("vol",i,0,100))+l("視点の感度",h("sens",r,24,175))+l("画質",'<select name="q">'+["軽量","標準","高精細"].map((d,u)=>'<option value="'+u+'" '+(u===a?"selected":"")+">"+d+"</option>").join("")+"</select>")+l("光の点滅",f("flicker",c))+l("カメラの揺れ",f("motion",o))+(e==="pause"?Xs(jn("quit","最初に戻る"),qa("再開する")):Xs(qa("決定")))+'<div class="credits">XenithONE　/　Three.js　/　Ghost · Tripo Studio MCP<br>Voice · HTS Voice Mei (MMDAgent)　<a href="./LICENSES.txt" target="_blank" rel="noopener">ライセンス</a>　　 v2.0</div>')}else if(e==="quit")this.set(ys("夜間受付","面会を中断しますか")+"<p>今回の探索の進行状況は失われます。</p>"+Xs(jn("title","タイトルへ"),qa("続ける")));else if(e==="collection")this.set(n_(this.host.collection),"sheet collection");else if(e==="map")t==="play"&&n.found>=2&&(n.maps++,(n.maps===1||n.found>=8)&&(n.noise("cloth",.38,.471),n.noise("other",-.697,.427)),n.encounters.add("もう一つの現在地")),this.set(t_(n),"sheet atlas");else if(e.startsWith("find")){const i=Un[qi.get(e)];this.set(i_(n,i,t,this.host.collection),"sheet "+(i.photo!=null?"photograph":"slip")),t!=="collection"&&this.panel.querySelector(".intruder")&&(n.encounters.add("写り込む患者"),this.later(1043,()=>n.noise("glassTap",.623,.367)))}else if(e.startsWith("note")){const i=ml[+e.slice(-1)];this.set(ys("市立夕凪病院　医事課　　№ 04-0"+(+e.slice(-1)+1),i[0])+'<div class="stamp">'+i[1]+"</div><p>"+i[2]+'</p><p class="pen">'+i[3]+"</p>"+Xs(qa(t==="collection"?"台帳に戻る":t==="map"?"院内図に戻る":"記録をしまう")),"sheet")}else if(e==="pulse")this.set(ys("処置室　　親機 01","呼出停止　／　点灯試験")+'<p>ランプが光った順に、四回押してください。</p><div class="pads" id="tones">'+["Ⅰ","Ⅱ","Ⅲ"].map((i,r)=>jn("k"+r,i)).join("")+'</div><div id="readout">· · · ·</div><p role="status" id="notice"></p>'+Xs(jn("play","もう一度見る"),jn("help","ヒント"))),this.pattern=[2,0,1,0],this.playPattern();else if(e==="code")this.code="",this.set(ys("四〇二号室　　親機 02","呼出停止　／　暗証照合")+'<p>入院月日を四桁で入力してください。</p><div id="readout">_ _ _ _</div><div class="pads">'+"123456789C0⌫".split("").map(i=>jn("k"+i,i)).join("")+'</div><p role="status" id="notice">'+(n.papers[1]?ml[1][1]+"　／　月と日を二桁ずつ":"中央のベッドの札に、入院月日がある。")+"</p>","code");else if(e==="film")this.tiles=[2,4,0,5,1,3],this.choice=-1,this.help=!1,this.set(ys("放射線科　　撮影 № 03","胸部写真を復元する")+'<p>二枚選ぶと入れ替わる。肩が上、横隔膜が下。</p><div id="tiles">'+this.tiles.map((i,r)=>jn("k"+r,"")).join("")+'</div><p id="notice" role="status"></p>'+Xs(jn("help","裏番号を見る")),"film"),this.paint();else if(e==="choice"){const i=n.papers.filter(Boolean).length;this.set(ys("四〇二号室　／　夜間受付","面会票の返却")+'<div class="stamp">面会者　　二 名</div><p>「お連れの方は、もうお帰りですか」</p><div class="instruction">非常口は水治療室にあります。今からでも脱出できます。<br>呼出３室の記録　'+i+" / 3　　遺留品　"+n.found+" / 10</div>"+jn("alone","一人で帰る","full "+(i<3?"affirm":""))+(i===3?jn("both","３室の記録を渡し、二人で帰る","full affirm"):"")+jn("back","もう少し探索する","full"),"sheet choice",!1)}else e==="end"&&this.set(s_(n,this.host),"sheet discharge",!1)}playPattern(){this.clean(),this.answer=[],this.busy=!0;const e=[...En("#tones").children];En("#readout").textContent="· · · ·",En("#notice").textContent="点灯中…",e.forEach(t=>{t.disabled=!0,t.classList.remove("lit")}),this.pattern.forEach((t,n)=>{this.later(340+n*610,()=>{e[t].classList.add("lit"),this.tone(t)}),this.later(765+n*610,()=>e[t].classList.remove("lit"))}),this.later(2720,()=>{this.busy=!1,e.forEach(t=>t.disabled=!1),En("#notice").textContent="光った順に押す。"})}tone(e){const t=[330,440,659][e];this.host.sound.tone(t,t,.33,.13,0,(e-1)*.4)}paint(){let e=0;this.tiles.forEach((t,n)=>{let i=En("#tiles").children[n];i.style.backgroundPosition=t%2*33.3333+"% "+Math.floor(t/2)*50+"%",i.setAttribute("aria-label","位置 "+(n+1)+"　裏番号 "+(t+1)),i.classList.toggle("chosen",this.choice===n),i.innerHTML=this.help?"<i>"+(t+1)+"</i>":"",t===n&&e++}),En("#notice").textContent=this.help?"左上から横に 1、2、次の段が 3、4、下が 5、6。":"合っている断片　"+e+" / 6",e===6&&(this.busy=!0,En("#notice").textContent="復元完了",this.later(510,()=>this.host.solve("film")))}press(e){const t=this.host,n=t.game,i=this.id;if(!(this.busy&&["pulse","film"].includes(i)&&e.startsWith("k"))){if(e==="close"){if(i==="choice"||i==="end")return;i==="quit"?t.open("pause"):["map","collection"].includes(this.back)&&qi.has(i)?t.open(this.back):t.close()}else if(e==="title")t.title();else if(e==="again")t.begin();else if(e==="quit"||qi.has(e))t.open(e);else if(e==="flip"&&i.startsWith("find")){const r=this.panel.querySelector(".exposure"),a=this.panel.querySelector(".reverse");r.hidden=!r.hidden,a.hidden=!r.hidden,this.panel.querySelector("[data-do=flip]").textContent=r.hidden?"表を見る":"裏を見る";const o=this.panel.querySelector("[data-do=examine]");o&&(o.disabled=r.hidden),this.back!=="collection"&&n.noise("cloth",-.19,.523)}else if(e==="examine"){const r=this.panel.querySelector(".intruder");r.style.animation="none",r.hidden=!r.hidden,this.panel.querySelector("[data-do=examine]").textContent=r.hidden?"今の写真":"元の写真"}else if(e==="back")n.end="",t.close(),n.msg(n.cleared?"非常口へは、水治療室から。":"面会票を返せば、水治療室の非常口から出られる。");else if(e==="both"||e==="alone")n.authorise(e==="both"),t.close();else if(i==="pulse"){if(e==="play"&&this.playPattern(),e==="help"&&(En("#notice").textContent="点灯順　Ⅲ　Ⅰ　Ⅱ　Ⅰ"),!e.startsWith("k"))return;let r=+e[1];this.answer.push(r),this.tone(r),En("#readout").textContent=this.answer.map(a=>["Ⅰ","Ⅱ","Ⅲ"][a]).join(" "),this.answer.length===4&&(this.answer.join("")===this.pattern.join("")?t.solve(i):(this.answer=[],En("#notice").textContent="応答なし。もう一度、最初から。",n.noise("click")))}else if(i==="code"){const r=e.slice(1);if(r==="C")this.code="";else if(r==="⌫")this.code=this.code.slice(0,-1);else if(/^\d$/.test(r))this.code+=r;else return;n.noise("click"),En("#readout").textContent=this.code.padEnd(4,"_").split("").join(" "),this.code.length===4&&(this.code==="1104"?t.solve(i):(this.code="",En("#notice").textContent="照合失敗。"+(n.papers[1]?"入院日　十一月四日　　MM DD":"ベッドの札は十一月四日。月と日を二桁ずつ。"),n.noise("knock",0,.41)))}else if(i==="film"){if(e==="help")this.help=!this.help,En("#panel .line button").textContent=this.help?"番号を隠す":"裏番号を見る";else{let r=+e.slice(1),a=this.choice;if(n.noise("cloth",0,.3),a===-1)this.choice=r;else{let o=this.tiles;[o[a],o[r]]=[o[r],o[a]],this.choice=-1}}this.paint()}}}}const It=s=>document.querySelector(s),yi=It("#game"),o_=It("#front"),dd=It("#hud"),c_=It("#shade"),to=(s,e)=>{s.textContent!==e&&(s.textContent=e)},pd=(s,e,t)=>Math.min(t,Math.max(e,s)),Ff=matchMedia("(prefers-reduced-motion:reduce)").matches,md=matchMedia("(pointer:coarse)").matches,Rn={vol:48,sens:76,q:md?1:2,motion:!Ff,flicker:!Ff},gd="visitor-settings-1",Xa="visitor-history-1";function Uf(s,e){try{localStorage.setItem(s,JSON.stringify(e))}catch{}}function no(s){try{return JSON.parse(localStorage.getItem(s))||{}}catch{return{}}}for(const[s,e]of Object.entries(no(gd)))typeof Rn[s]==typeof e&&(Rn[s]=e);const Es=new Set,Hn=new Q3,Ss=new J;let Qn,Nt,Dt="loading",Si,bd=0,gl=0,Ks=0,bl=0,Fr=1,kf=0,ja=0,io=0,Kn=null,yn=null,rs=!1,xl="",vl=0;function xd(){Es.clear(),Kn=null,yn=null;const s=It("#pad");s.style.cssText="",s.firstChild.style.transform=""}function Ka(s){xd(),Dt=s,document.body.dataset.mode=s,o_.hidden=s!=="title",dd.hidden=s!=="play",c_.hidden=s==="play"||s==="title"||s==="loading"||s==="lab",s!=="play"&&(rs=!1,document.pointerLockElement&&document.exitPointerLock()),gl=performance.now()}function _l(){if(!(zt.touch||!yi.requestPointerLock||document.pointerLockElement||Dt!=="play"))try{yi.requestPointerLock()?.catch(()=>{})}catch{}}function so(){Qn.draw(Nt.frame(Rn))}const zt={sound:Hn,opts:Rn,touch:md,get game(){return Nt},configure(s){Uf(gd,Rn),s==="vol"&&Hn.volume(Rn.vol*.01),s==="q"&&(Fr=1,Qn.adapt(1),Qn.resize(Rn.q),io=0,so())},get collection(){const s=no(Xa),e=s.archive|0;return{mask:e,altered:s.altered|0,count:Un.filter((t,n)=>e&1<<n).length}},logEnding(s,e){const t=no(Xa),n=Math.max(Number(t.best)||0,e),i=Un.reduce((o,c,l)=>Nt.collected(l)?o|1<<l:o,0),r=t.archive|0|i,a=t.altered|0|(Nt.found>=5?i:0);return Uf(Xa,{...t,[s]:!0,best:n,archive:r,altered:a}),n},title(){Hn.stop(),Hn.setPaused(!0),Si.clean(),Nt=new Nf(Qn.world,Hn,zt),Ks=0,bl=0;let s=no(Xa);It("#archive").hidden=zt.collection.count===0,It("#archive").textContent="持ち帰った遺留品　"+zt.collection.count+" / "+us+"　›",It("#seen").textContent=[s.stay?"壱　退館":"",s.release?"弐　退院":"",s.best?"最高 "+Number(s.best).toLocaleString("ja-JP")+" 点":""].filter(Boolean).join("　　 "),Ka("title")},begin(){Si.clean(),Hn.stop();try{Hn.start(Rn.vol*.01)}catch(s){console.warn("音声の初期化に失敗",s)}Nt=new Nf(Qn.world,Hn,zt),zt.message(""),Ka("play"),document.activeElement.blur(),_l(),Nt.noise("cloth",.095,.586),Nt.noise("drop",-.4,.71),Nt.armPhone(),Nt.msg("閉院から十五年。今夜だけ、面会を許された。",4.15),vl=performance.now(),xl="*",so(),yl()},open(s){const e=Dt;Ka(s),Si.show(s,e),Hn.setPaused(e==="collection"||["pause","quit","settings","collection"].includes(s))},close(){if(Si.clean(),Dt==="settings"||Dt==="collection")return zt.title();Ka("play"),Hn.setPaused(!1),_l(),vl=performance.now(),so(),yl()},solve(s){zt.close(),s==="film"?Nt.solveFilm():Nt.stop(s==="pulse"?0:1)},message(s){to(It("#say"),s)}};function vi(s){if(Dt==="play"){if(s==="pause"){zt.open("pause");return}Nt.end||Nt.busy||(s==="map"&&zt.open("map"),s==="lamp"&&(Nt.lamp=!Nt.lamp,Nt.noise("click"),Nt.stamp("light")),s==="use"&&Nt.action())}}function Ml(s,e,t){Nt.end||Nt.busy||Dt!=="play"||(Nt.yaw-=s*t,Nt.pitch=pd(Nt.pitch-e*t,-1.29,1.26))}function l_(){document.body.classList.toggle("touch",zt.touch),It("#start").onclick=zt.begin,It("#config").onclick=()=>zt.open("settings"),It("#archive").onclick=()=>zt.open("collection"),dd.addEventListener("click",e=>{let t=e.target.closest("button");t&&vi(t.dataset.act)}),addEventListener("keydown",e=>{const t=e.code;if(!(e.ctrlKey||e.metaKey||e.altKey)){if(Dt==="title"&&t==="Enter"&&!e.target.closest("button")){e.preventDefault(),e.repeat||zt.begin();return}if(!(Dt==="title"||Dt==="loading"||Dt==="lab")){if(Dt!=="play"){if(e.repeat)return;if(t==="Tab"){let n=[...It("#panel").querySelectorAll("a,button:not(:disabled),input,select")],i=n.at(0),r=n.at(-1);e.shiftKey&&[i,It("#panel")].includes(document.activeElement)?(e.preventDefault(),r?.focus()):!e.shiftKey&&document.activeElement===r&&(e.preventDefault(),i?.focus())}(t==="Escape"||t==="KeyM"&&Dt==="map"||t==="KeyE"&&qi.has(Dt))&&(e.preventDefault(),Si.press("close")),Dt==="code"&&/^[0-9]$/.test(e.key)&&Si.press("k"+e.key),Dt==="code"&&t==="Backspace"&&(e.preventDefault(),Si.press("k⌫")),Dt==="pulse"&&/^[123]$/.test(e.key)&&Si.press("k"+(+e.key-1));return}(t==="Tab"||t.startsWith("Arrow")||t==="Space")&&e.preventDefault(),Es.add(t),!e.repeat&&((t==="Escape"||t==="KeyP")&&vi("pause"),t==="KeyM"&&vi("map"),t==="KeyF"&&vi("lamp"),(t==="KeyE"||t==="Space"||t==="Enter")&&vi("use"))}}}),addEventListener("keyup",e=>Es.delete(e.code)),document.addEventListener("pointerlockchange",()=>{const e=rs;rs=document.pointerLockElement===yi,e&&!rs&&Dt==="play"&&vi("pause")}),document.addEventListener("mousemove",e=>{rs&&Dt==="play"&&Math.abs(e.movementX)<700&&Math.abs(e.movementY)<700&&Ml(e.movementX,e.movementY,29e-6*Rn.sens)}),yi.addEventListener("pointerdown",e=>{if(Dt!=="play"||e.button!==0)return;if(e.pointerType==="touch"&&!zt.touch&&(zt.touch=!0,document.body.classList.add("touch")),rs){vi("use");return}yi.setPointerCapture(e.pointerId);let t={id:e.pointerId,x:e.clientX,y:e.clientY,run:0,dx:0,dy:0};if(zt.touch&&e.clientX<innerWidth*.44&&!yn){yn=t;const n=It("#pad");n.style.left=e.clientX-46+"px",n.style.top=e.clientY-46+"px"}else Kn||(Kn=t)}),yi.addEventListener("pointermove",e=>{if(!(Dt!=="play"||rs)){if(yn?.id===e.pointerId){let t=e.clientX-yn.x,n=e.clientY-yn.y,i=Math.max(48,Math.hypot(t,n));yn.dx=t/i,yn.dy=n/i,yn.run=Math.hypot(t,n)>59,It("#pad i").style.transform="translate("+yn.dx*33+"px,"+yn.dy*33+"px)"}else if(Kn?.id===e.pointerId){const t=e.clientX-Kn.x,n=e.clientY-Kn.y;Kn.x+=t,Kn.y+=n,Kn.run+=Math.abs(t)+Math.abs(n),Ml(t,n,Rn.sens*(zt.touch?75e-6:41e-6))}}});const s=e=>{e.pointerId===yn?.id&&(yn=null,It("#pad").style.cssText="",It("#pad i").style.transform=""),e.pointerId===Kn?.id&&(e.type==="pointerup"&&Kn.run<6&&(vi("use"),_l()),Kn=null)};yi.addEventListener("pointerup",s),yi.addEventListener("pointercancel",s),addEventListener("blur",()=>{Dt==="play"&&vi("pause"),xd()}),document.addEventListener("visibilitychange",()=>{document.hidden?(Dt==="play"&&vi("pause"),Hn.setPaused(!0)):Si.back!=="collection"&&!["pause","settings","title","quit","collection"].includes(Dt)&&Hn.setPaused(!1)})}const h_=s=>/^(note|find|cord|film|call|drape|stairs)/.test(s);let Pr=[];const f_=["zone","task","label","guide","interact","obj","topbar","tools","dot","markers"].reduce((s,e)=>({...s,[e]:It("#"+e)}),{});function yl(){const s=f_,e=Nt,t=!!e.end||e.busy||e.t-e.hitAt<.96;for(let l of["obj","topbar","tools","dot","markers"])s[l].hidden=t;const n=e.target(),i=e.room;let r=n?.label||"";r!==xl&&(s.label.innerHTML=r?(zt.touch?"":"<kbd>E</kbd>")+r:"",s.interact.classList.toggle("ready",!!r),xl=r),to(s.zone,Jl(e.x,e.z,i)+(e.ticket?"　　呼出停止 "+e.count+"/3　　遺留品 "+e.found+"/"+us:"")),to(s.task,e.objective());let a="";e.ticket&&e.t>12&&e.room<0&&e.count<3&&e.z>1.8&&e.look(0,-4)<.31&&(a="受付の左手に廊下が続いている。"),e.ticket&&!e.lamp&&(a=zt.touch?"右下のライトで懐中電灯を点灯":"F で懐中電灯を点灯"),(e.t<10||!e.ticket)&&(a=zt.touch?"左で移動　　右で視点　　タップで調べる":(rs?"マウスで視点":"ドラッグか矢印キーで視点")+"　　WASD 移動　　Shift 走る　　E 調べる　　M 院内図　　F 灯り"),e.ticket&&e.since("ticket")>6.7&&e.since("ticket")<13&&(a="写真・記録の回収は任意。院内図で確認できます。"),to(s.guide,t?"":a);const o=It("[data-act=lamp]");o.getAttribute("aria-pressed")!==String(e.lamp)&&o.setAttribute("aria-pressed",e.lamp);let c=0;if(!t)for(let l of Qn.world.spots){let{id:h,x:f,y:d,z:u}=l;if(!h.startsWith("door")&&h_(h)!==(i!==-1)||!e.label(h)||!e.ticket&&h!=="desk"||e.count===3&&h==="roster"||h.startsWith("note")&&e.papers[+h.slice(-1)]&&n?.id!==h)continue;let g=Math.hypot(e.x-f,e.z-u);if(g>(i>=0?7.92:5.1)||(Ss.set(f,d,u).project(Qn.eye),Ss.z>1||Ss.z<0||Math.abs(Ss.x)>.97||Math.abs(Ss.y)>.95))continue;Pr[c]||(Pr[c]=s.markers.appendChild(document.createElement("i")));const _=Pr[c++];_.className=(n?.id===h?"here ":"")+(qi.has(h)?"keepsake":""),_.style.cssText="left:"+50*(1+Ss.x)+"%;top:"+50*(1-Ss.y)+"%;opacity:"+(n?.id===h?1:.89-g*.045)}for(;c<Pr.length;c++)Pr[c].style.display="none"}function vd(s){const e=s-gl,t=pd(e*.001,.001,.084);if(gl=s,Dt==="title"&&s>=bl){bl=s+40,Ks+=Rn.motion?.046:0;let n=Nt.frame(Rn);Qn.draw({...n,x:.328+.067*Math.sin(Ks*.31),z:1.626+.218*Math.sin(Ks*.24),yaw:(innerWidth<innerHeight?.378:.021)+.012*Math.cos(Ks*.27),pitch:(innerWidth<innerHeight?-.166:-.072)+.009*Math.sin(Ks*.38),y:1.473,lampYaw:.026,lampPitch:-.103,lamp:.846,title:1,t:s*.001,glow:.768+.232*Math.sin(s*.0038)})}else if(Dt==="play"){let n=(i,r)=>Number(Es.has(i))-Number(Es.has(r));Ml(n("ArrowRight","ArrowLeft"),n("ArrowDown","ArrowUp"),t*.021*Rn.sens),Nt.step(t,{right:n("KeyD","KeyA")+(yn?.dx||0),forward:n("KeyW","KeyS")-(yn?.dy||0),sprint:Es.has("ShiftLeft")||Es.has("ShiftRight")||yn?.run}),Dt==="play"&&(so(),yl()),s-vl>1500&&e>0&&e<240&&(ja+=e,io++,ja>2600&&(kf=ja/io,Rn.q<2&&kf>41&&Fr>.62&&(Fr=Math.max(.61,Fr*.84),Qn.adapt(Fr)),io=ja=0))}bd=requestAnimationFrame(vd)}function Of(s){console.error(s),cancelAnimationFrame(bd),It("#load").hidden=!1,It("#load").style.zIndex=10,It("#status").innerHTML="読み込めませんでした。WebGL 2 が有効なブラウザでご利用ください。<br><button>再読み込み</button>",It("#status button").onclick=()=>location.reload()}try{[Qn]=await Promise.all([Wv(yi,s=>It("#bar i").style.width=s/13*100+"%"),Hn.load()]),Qn.resize(Rn.q),It("#status").textContent="東病棟の照明を調整中",await new Promise(requestAnimationFrame),Qn.prepare(),Si=new a_(zt),l_(),zt.title(),vd(performance.now()),It("#load").hidden=!0,yi.addEventListener("webglcontextlost",s=>{s.preventDefault(),Of(new Error("WebGL context lost"))})}catch(s){Of(s)}
