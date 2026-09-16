(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Ba="180",Ss={ROTATE:0,DOLLY:1,PAN:2},bs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},r0=0,bl=1,o0=2,Uc=1,Nc=2,oi=3,Ei=0,sn=1,De=2,Mi=0,ws=1,Ml=2,Sl=3,wl=4,a0=5,zi=100,l0=101,c0=102,h0=103,u0=104,f0=200,d0=201,p0=202,m0=203,Zo=204,jo=205,g0=206,x0=207,_0=208,v0=209,y0=210,b0=211,M0=212,S0=213,w0=214,Ko=0,Jo=1,$o=2,As=3,Qo=4,ta=5,ea=6,na=7,ka=0,E0=1,T0=2,Si=0,A0=1,R0=2,C0=3,P0=4,L0=5,I0=6,Oc=7,Fc=300,Rs=301,Cs=302,ia=303,sa=304,no=306,ra=1e3,Hi=1001,oa=1002,mn=1003,D0=1004,mr=1005,Hn=1006,ho=1007,Vi=1008,Zn=1009,zc=1010,Bc=1011,tr=1012,Ha=1013,Wi=1014,Vn=1015,ur=1016,Va=1017,Ga=1018,er=1020,kc=35902,Hc=35899,Vc=1021,Gc=1022,Dn=1023,nr=1026,ir=1027,Wa=1028,Xa=1029,Wc=1030,Ya=1031,Za=1033,Gr=33776,Wr=33777,Xr=33778,Yr=33779,aa=35840,la=35841,ca=35842,ha=35843,ua=36196,fa=37492,da=37496,pa=37808,ma=37809,ga=37810,xa=37811,_a=37812,va=37813,ya=37814,ba=37815,Ma=37816,Sa=37817,wa=37818,Ea=37819,Ta=37820,Aa=37821,Ra=36492,Ca=36494,Pa=36495,La=36283,Ia=36284,Da=36285,qa=36286,q0=3200,U0=3201,ja=0,N0=1,bi="",ze="srgb",Ps="srgb-linear",Kr="linear",Se="srgb",Qi=7680,El=519,O0=512,F0=513,z0=514,Xc=515,B0=516,k0=517,H0=518,V0=519,Ua=35044,Tl="300 es",Gn=2e3,Jr=2001;class Zi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Al=1234567;const js=Math.PI/180,sr=180/Math.PI;function Xn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function Ka(i,t){return(i%t+t)%t}function G0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function W0(i,t,e){return i!==t?(e-i)/(t-i):0}function Ks(i,t,e){return(1-e)*i+e*t}function X0(i,t,e,n){return Ks(i,t,1-Math.exp(-e*n))}function Y0(i,t=1){return t-Math.abs(Ka(i,t*2)-t)}function Z0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function j0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function K0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function J0(i,t){return i+Math.random()*(t-i)}function $0(i){return i*(.5-Math.random())}function Q0(i){i!==void 0&&(Al=i);let t=Al+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function tu(i){return i*js}function eu(i){return i*sr}function nu(i){return(i&i-1)===0&&i!==0}function iu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function su(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ru(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),p=o((t-n)/2),d=r((n-t)/2),x=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*f,c*p,a*l);break;case"YZY":i.set(c*p,a*h,c*f,a*l);break;case"ZXZ":i.set(c*f,c*p,a*h,a*l);break;case"XZX":i.set(a*h,c*x,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*x,a*l);break;case"ZYZ":i.set(c*x,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function In(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function be(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const qn={DEG2RAD:js,RAD2DEG:sr,generateUUID:Xn,clamp:le,euclideanModulo:Ka,mapLinear:G0,inverseLerp:W0,lerp:Ks,damp:X0,pingpong:Y0,smoothstep:Z0,smootherstep:j0,randInt:K0,randFloat:J0,randFloatSpread:$0,seededRandom:Q0,degToRad:tu,radToDeg:eu,isPowerOfTwo:nu,ceilPowerOfTwo:iu,floorPowerOfTwo:su,setQuaternionFromProperEuler:ru,normalize:be,denormalize:In};class Et{constructor(t=0,e=0){Et.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Tn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3];const p=r[o+0],d=r[o+1],x=r[o+2],g=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=p,t[e+1]=d,t[e+2]=x,t[e+3]=g;return}if(f!==g||c!==p||l!==d||h!==x){let m=1-a;const u=c*p+l*d+h*x+f*g,E=u>=0?1:-1,M=1-u*u;if(M>Number.EPSILON){const L=Math.sqrt(M),S=Math.atan2(L,u*E);m=Math.sin(m*S)/L,a=Math.sin(a*S)/L}const y=a*E;if(c=c*m+p*y,l=l*m+d*y,h=h*m+x*y,f=f*m+g*y,m===1-a){const L=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=L,l*=L,h*=L,f*=L}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],p=r[o+1],d=r[o+2],x=r[o+3];return t[e]=a*x+h*f+c*d-l*p,t[e+1]=c*x+h*p+l*f-a*d,t[e+2]=l*x+h*d+a*p-c*f,t[e+3]=h*x-a*f-c*p-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),p=c(n/2),d=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=p*h*f+l*d*x,this._y=l*d*f-p*h*x,this._z=l*h*x+p*d*f,this._w=l*h*f-p*d*x;break;case"YXZ":this._x=p*h*f+l*d*x,this._y=l*d*f-p*h*x,this._z=l*h*x-p*d*f,this._w=l*h*f+p*d*x;break;case"ZXY":this._x=p*h*f-l*d*x,this._y=l*d*f+p*h*x,this._z=l*h*x+p*d*f,this._w=l*h*f-p*d*x;break;case"ZYX":this._x=p*h*f-l*d*x,this._y=l*d*f+p*h*x,this._z=l*h*x-p*d*f,this._w=l*h*f+p*d*x;break;case"YZX":this._x=p*h*f+l*d*x,this._y=l*d*f+p*h*x,this._z=l*h*x-p*d*f,this._w=l*h*f-p*d*x;break;case"XZY":this._x=p*h*f-l*d*x,this._y=l*d*f-p*h*x,this._z=l*h*x+p*d*f,this._w=l*h*f+p*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],p=n+a+f;if(p>0){const d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>f){const d=2*Math.sqrt(1+n-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){const d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,p=Math.sin(e*h)/l;return this._w=o*f+this._w*p,this._x=n*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class V{constructor(t=0,e=0,n=0){V.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return uo.copy(this).projectOnVector(t),this.sub(uo)}reflect(t){return this.sub(uo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const uo=new V,Rl=new Tn;class ce{constructor(t,e,n,s,r,o,a,c,l){ce.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],p=n[2],d=n[5],x=n[8],g=s[0],m=s[3],u=s[6],E=s[1],M=s[4],y=s[7],L=s[2],S=s[5],R=s[8];return r[0]=o*g+a*E+c*L,r[3]=o*m+a*M+c*S,r[6]=o*u+a*y+c*R,r[1]=l*g+h*E+f*L,r[4]=l*m+h*M+f*S,r[7]=l*u+h*y+f*R,r[2]=p*g+d*E+x*L,r[5]=p*m+d*M+x*S,r[8]=p*u+d*y+x*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,p=a*c-h*r,d=l*r-o*c,x=e*f+n*p+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/x;return t[0]=f*g,t[1]=(s*l-h*n)*g,t[2]=(a*n-s*o)*g,t[3]=p*g,t[4]=(h*e-s*c)*g,t[5]=(s*r-a*e)*g,t[6]=d*g,t[7]=(n*c-l*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(fo.makeScale(t,e)),this}rotate(t){return this.premultiply(fo.makeRotation(-t)),this}translate(t,e){return this.premultiply(fo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const fo=new ce;function Yc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function $r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ou(){const i=$r("canvas");return i.style.display="block",i}const Cl={};function rr(i){i in Cl||(Cl[i]=!0,console.warn(i))}function au(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Pl=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ll=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lu(){const i={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Se&&(s.r=ci(s.r),s.g=ci(s.g),s.b=ci(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Se&&(s.r=Es(s.r),s.g=Es(s.g),s.b=Es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?Kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return rr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return rr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ps]:{primaries:t,whitePoint:n,transfer:Kr,toXYZ:Pl,fromXYZ:Ll,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:Pl,fromXYZ:Ll,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),i}const _e=lu();function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ts;class cu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ts===void 0&&(ts=$r("canvas")),ts.width=t.width,ts.height=t.height;const s=ts.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ts}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=$r("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ci(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ci(e[n]/255)*255):e[n]=ci(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let hu=0;class Ja{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hu++}),this.uuid=Xn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(po(s[o].image)):r.push(po(s[o]))}else r=po(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function po(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?cu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let uu=0;const mo=new V;class Je extends Zi{constructor(t=Je.DEFAULT_IMAGE,e=Je.DEFAULT_MAPPING,n=Hi,s=Hi,r=Hn,o=Vi,a=Dn,c=Zn,l=Je.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uu++}),this.uuid=Xn(),this.name="",this.source=new Ja(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(mo).x}get height(){return this.source.getSize(mo).y}get depth(){return this.source.getSize(mo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ra:t.x=t.x-Math.floor(t.x);break;case Hi:t.x=t.x<0?0:1;break;case oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ra:t.y=t.y-Math.floor(t.y);break;case Hi:t.y=t.y<0?0:1;break;case oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=Fc;Je.DEFAULT_ANISOTROPY=1;class Te{constructor(t=0,e=0,n=0,s=1){Te.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],f=c[8],p=c[1],d=c[5],x=c[9],g=c[2],m=c[6],u=c[10];if(Math.abs(h-p)<.01&&Math.abs(f-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+g)<.1&&Math.abs(x+m)<.1&&Math.abs(l+d+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,y=(d+1)/2,L=(u+1)/2,S=(h+p)/4,R=(f+g)/4,P=(x+m)/4;return M>y&&M>L?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=R/n):y>L?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=P/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=R/r,s=P/r),this.set(n,s,r,e),this}let E=Math.sqrt((m-x)*(m-x)+(f-g)*(f-g)+(p-h)*(p-h));return Math.abs(E)<.001&&(E=1),this.x=(m-x)/E,this.y=(f-g)/E,this.z=(p-h)/E,this.w=Math.acos((l+d+u-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class fu extends Zi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new Je(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Hn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ja(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xi extends fu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Zc extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class du extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ji{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Cn):Cn.fromBufferAttribute(r,o),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),gr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),gr.copy(n.boundingBox)),gr.applyMatrix4(t.matrixWorld),this.union(gr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ns),xr.subVectors(this.max,Ns),es.subVectors(t.a,Ns),ns.subVectors(t.b,Ns),is.subVectors(t.c,Ns),fi.subVectors(ns,es),di.subVectors(is,ns),Li.subVectors(es,is);let e=[0,-fi.z,fi.y,0,-di.z,di.y,0,-Li.z,Li.y,fi.z,0,-fi.x,di.z,0,-di.x,Li.z,0,-Li.x,-fi.y,fi.x,0,-di.y,di.x,0,-Li.y,Li.x,0];return!go(e,es,ns,is,xr)||(e=[1,0,0,0,1,0,0,0,1],!go(e,es,ns,is,xr))?!1:(_r.crossVectors(fi,di),e=[_r.x,_r.y,_r.z],go(e,es,ns,is,xr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Qn=[new V,new V,new V,new V,new V,new V,new V,new V],Cn=new V,gr=new ji,es=new V,ns=new V,is=new V,fi=new V,di=new V,Li=new V,Ns=new V,xr=new V,_r=new V,Ii=new V;function go(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ii.fromArray(i,r);const a=s.x*Math.abs(Ii.x)+s.y*Math.abs(Ii.y)+s.z*Math.abs(Ii.z),c=t.dot(Ii),l=e.dot(Ii),h=n.dot(Ii);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const pu=new ji,Os=new V,xo=new V;class fr{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):pu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Os.subVectors(t,this.center);const e=Os.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Os,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Os.copy(t.center).add(xo)),this.expandByPoint(Os.copy(t.center).sub(xo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ti=new V,_o=new V,vr=new V,pi=new V,vo=new V,yr=new V,yo=new V;class jc{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ti.copy(this.origin).addScaledVector(this.direction,e),ti.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){_o.copy(t).add(e).multiplyScalar(.5),vr.copy(e).sub(t).normalize(),pi.copy(this.origin).sub(_o);const r=t.distanceTo(e)*.5,o=-this.direction.dot(vr),a=pi.dot(this.direction),c=-pi.dot(vr),l=pi.lengthSq(),h=Math.abs(1-o*o);let f,p,d,x;if(h>0)if(f=o*c-a,p=o*a-c,x=r*h,f>=0)if(p>=-x)if(p<=x){const g=1/h;f*=g,p*=g,d=f*(f+o*p+2*a)+p*(o*f+p+2*c)+l}else p=r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*c)+l;else p=-r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*c)+l;else p<=-x?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+p*(p+2*c)+l):p<=x?(f=0,p=Math.min(Math.max(-r,-c),r),d=p*(p+2*c)+l):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+p*(p+2*c)+l);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(_o).addScaledVector(vr,p),d}intersectSphere(t,e){ti.subVectors(t.center,this.origin);const n=ti.dot(this.direction),s=ti.dot(ti)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-p.z)*f,c=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,c=(t.min.z-p.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ti)!==null}intersectTriangle(t,e,n,s,r){vo.subVectors(e,t),yr.subVectors(n,t),yo.crossVectors(vo,yr);let o=this.direction.dot(yo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;pi.subVectors(this.origin,t);const c=a*this.direction.dot(yr.crossVectors(pi,yr));if(c<0)return null;const l=a*this.direction.dot(vo.cross(pi));if(l<0||c+l>o)return null;const h=-a*pi.dot(yo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ge{constructor(t,e,n,s,r,o,a,c,l,h,f,p,d,x,g,m){ge.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,f,p,d,x,g,m)}set(t,e,n,s,r,o,a,c,l,h,f,p,d,x,g,m){const u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=h,u[10]=f,u[14]=p,u[3]=d,u[7]=x,u[11]=g,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ge().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ss.setFromMatrixColumn(t,0).length(),r=1/ss.setFromMatrixColumn(t,1).length(),o=1/ss.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const p=o*h,d=o*f,x=a*h,g=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+x*l,e[5]=p-g*l,e[9]=-a*c,e[2]=g-p*l,e[6]=x+d*l,e[10]=o*c}else if(t.order==="YXZ"){const p=c*h,d=c*f,x=l*h,g=l*f;e[0]=p+g*a,e[4]=x*a-d,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-x,e[6]=g+p*a,e[10]=o*c}else if(t.order==="ZXY"){const p=c*h,d=c*f,x=l*h,g=l*f;e[0]=p-g*a,e[4]=-o*f,e[8]=x+d*a,e[1]=d+x*a,e[5]=o*h,e[9]=g-p*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const p=o*h,d=o*f,x=a*h,g=a*f;e[0]=c*h,e[4]=x*l-d,e[8]=p*l+g,e[1]=c*f,e[5]=g*l+p,e[9]=d*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const p=o*c,d=o*l,x=a*c,g=a*l;e[0]=c*h,e[4]=g-p*f,e[8]=x*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*f+x,e[10]=p-g*f}else if(t.order==="XZY"){const p=o*c,d=o*l,x=a*c,g=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=p*f+g,e[5]=o*h,e[9]=d*f-x,e[2]=x*f-d,e[6]=a*h,e[10]=g*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mu,t,gu)}lookAt(t,e,n){const s=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),mi.crossVectors(n,un),mi.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),mi.crossVectors(n,un)),mi.normalize(),br.crossVectors(un,mi),s[0]=mi.x,s[4]=br.x,s[8]=un.x,s[1]=mi.y,s[5]=br.y,s[9]=un.y,s[2]=mi.z,s[6]=br.z,s[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],p=n[9],d=n[13],x=n[2],g=n[6],m=n[10],u=n[14],E=n[3],M=n[7],y=n[11],L=n[15],S=s[0],R=s[4],P=s[8],v=s[12],b=s[1],N=s[5],k=s[9],H=s[13],rt=s[2],$=s[6],ot=s[10],dt=s[14],it=s[3],Mt=s[7],At=s[11],z=s[15];return r[0]=o*S+a*b+c*rt+l*it,r[4]=o*R+a*N+c*$+l*Mt,r[8]=o*P+a*k+c*ot+l*At,r[12]=o*v+a*H+c*dt+l*z,r[1]=h*S+f*b+p*rt+d*it,r[5]=h*R+f*N+p*$+d*Mt,r[9]=h*P+f*k+p*ot+d*At,r[13]=h*v+f*H+p*dt+d*z,r[2]=x*S+g*b+m*rt+u*it,r[6]=x*R+g*N+m*$+u*Mt,r[10]=x*P+g*k+m*ot+u*At,r[14]=x*v+g*H+m*dt+u*z,r[3]=E*S+M*b+y*rt+L*it,r[7]=E*R+M*N+y*$+L*Mt,r[11]=E*P+M*k+y*ot+L*At,r[15]=E*v+M*H+y*dt+L*z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],p=t[10],d=t[14],x=t[3],g=t[7],m=t[11],u=t[15];return x*(+r*c*f-s*l*f-r*a*p+n*l*p+s*a*d-n*c*d)+g*(+e*c*d-e*l*p+r*o*p-s*o*d+s*l*h-r*c*h)+m*(+e*l*f-e*a*d-r*o*f+n*o*d+r*a*h-n*l*h)+u*(-s*a*h-e*c*f+e*a*p+s*o*f-n*o*p+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],p=t[10],d=t[11],x=t[12],g=t[13],m=t[14],u=t[15],E=f*m*l-g*p*l+g*c*d-a*m*d-f*c*u+a*p*u,M=x*p*l-h*m*l-x*c*d+o*m*d+h*c*u-o*p*u,y=h*g*l-x*f*l+x*a*d-o*g*d-h*a*u+o*f*u,L=x*f*c-h*g*c-x*a*p+o*g*p+h*a*m-o*f*m,S=e*E+n*M+s*y+r*L;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/S;return t[0]=E*R,t[1]=(g*p*r-f*m*r-g*s*d+n*m*d+f*s*u-n*p*u)*R,t[2]=(a*m*r-g*c*r+g*s*l-n*m*l-a*s*u+n*c*u)*R,t[3]=(f*c*r-a*p*r-f*s*l+n*p*l+a*s*d-n*c*d)*R,t[4]=M*R,t[5]=(h*m*r-x*p*r+x*s*d-e*m*d-h*s*u+e*p*u)*R,t[6]=(x*c*r-o*m*r-x*s*l+e*m*l+o*s*u-e*c*u)*R,t[7]=(o*p*r-h*c*r+h*s*l-e*p*l-o*s*d+e*c*d)*R,t[8]=y*R,t[9]=(x*f*r-h*g*r-x*n*d+e*g*d+h*n*u-e*f*u)*R,t[10]=(o*g*r-x*a*r+x*n*l-e*g*l-o*n*u+e*a*u)*R,t[11]=(h*a*r-o*f*r-h*n*l+e*f*l+o*n*d-e*a*d)*R,t[12]=L*R,t[13]=(h*g*s-x*f*s+x*n*p-e*g*p-h*n*m+e*f*m)*R,t[14]=(x*a*s-o*g*s-x*n*c+e*g*c+o*n*m-e*a*m)*R,t[15]=(o*f*s-h*a*s+h*n*c-e*f*c-o*n*p+e*a*p)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,p=r*l,d=r*h,x=r*f,g=o*h,m=o*f,u=a*f,E=c*l,M=c*h,y=c*f,L=n.x,S=n.y,R=n.z;return s[0]=(1-(g+u))*L,s[1]=(d+y)*L,s[2]=(x-M)*L,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(p+u))*S,s[6]=(m+E)*S,s[7]=0,s[8]=(x+M)*R,s[9]=(m-E)*R,s[10]=(1-(p+g))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=ss.set(s[0],s[1],s[2]).length();const o=ss.set(s[4],s[5],s[6]).length(),a=ss.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Pn.copy(this);const l=1/r,h=1/o,f=1/a;return Pn.elements[0]*=l,Pn.elements[1]*=l,Pn.elements[2]*=l,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=f,Pn.elements[9]*=f,Pn.elements[10]*=f,e.setFromRotationMatrix(Pn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Gn,c=!1){const l=this.elements,h=2*r/(e-t),f=2*r/(n-s),p=(e+t)/(e-t),d=(n+s)/(n-s);let x,g;if(c)x=r/(o-r),g=o*r/(o-r);else if(a===Gn)x=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Jr)x=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Gn,c=!1){const l=this.elements,h=2/(e-t),f=2/(n-s),p=-(e+t)/(e-t),d=-(n+s)/(n-s);let x,g;if(c)x=1/(o-r),g=o/(o-r);else if(a===Gn)x=-2/(o-r),g=-(o+r)/(o-r);else if(a===Jr)x=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ss=new V,Pn=new ge,mu=new V(0,0,0),gu=new V(1,1,1),mi=new V,br=new V,un=new V,Il=new ge,Dl=new Tn;class Rn{constructor(t=0,e=0,n=0,s=Rn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],p=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-le(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(le(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Il.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Il,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dl.setFromEuler(this),this.setFromQuaternion(Dl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Rn.DEFAULT_ORDER="XYZ";class Kc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let xu=0;const ql=new V,rs=new Tn,ei=new ge,Mr=new V,Fs=new V,_u=new V,vu=new Tn,Ul=new V(1,0,0),Nl=new V(0,1,0),Ol=new V(0,0,1),Fl={type:"added"},yu={type:"removed"},os={type:"childadded",child:null},bo={type:"childremoved",child:null};class ke extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ke.DEFAULT_UP.clone();const t=new V,e=new Rn,n=new Tn,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new ce}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=ke.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.multiply(rs),this}rotateOnWorldAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.premultiply(rs),this}rotateX(t){return this.rotateOnAxis(Ul,t)}rotateY(t){return this.rotateOnAxis(Nl,t)}rotateZ(t){return this.rotateOnAxis(Ol,t)}translateOnAxis(t,e){return ql.copy(t).applyQuaternion(this.quaternion),this.position.add(ql.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ul,t)}translateY(t){return this.translateOnAxis(Nl,t)}translateZ(t){return this.translateOnAxis(Ol,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Mr.copy(t):Mr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(Fs,Mr,this.up):ei.lookAt(Mr,Fs,this.up),this.quaternion.setFromRotationMatrix(ei),s&&(ei.extractRotation(s.matrixWorld),rs.setFromRotationMatrix(ei),this.quaternion.premultiply(rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fl),os.child=t,this.dispatchEvent(os),os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yu),bo.child=t,this.dispatchEvent(bo),bo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fl),os.child=t,this.dispatchEvent(os),os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,t,_u),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,vu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),p=o(t.skeletons),d=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ke.DEFAULT_UP=new V(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ln=new V,ni=new V,Mo=new V,ii=new V,as=new V,ls=new V,zl=new V,So=new V,wo=new V,Eo=new V,To=new Te,Ao=new Te,Ro=new Te;class wn{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ln.subVectors(t,e),s.cross(Ln);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ln.subVectors(s,e),ni.subVectors(n,e),Mo.subVectors(t,e);const o=Ln.dot(Ln),a=Ln.dot(ni),c=Ln.dot(Mo),l=ni.dot(ni),h=ni.dot(Mo),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;const p=1/f,d=(l*c-a*h)*p,x=(o*h-a*c)*p;return r.set(1-d-x,x,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ii.x),c.addScaledVector(o,ii.y),c.addScaledVector(a,ii.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return To.setScalar(0),Ao.setScalar(0),Ro.setScalar(0),To.fromBufferAttribute(t,e),Ao.fromBufferAttribute(t,n),Ro.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(To,r.x),o.addScaledVector(Ao,r.y),o.addScaledVector(Ro,r.z),o}static isFrontFacing(t,e,n,s){return Ln.subVectors(n,e),ni.subVectors(t,e),Ln.cross(ni).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Ln.cross(ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return wn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return wn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return wn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return wn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return wn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;as.subVectors(s,n),ls.subVectors(r,n),So.subVectors(t,n);const c=as.dot(So),l=ls.dot(So);if(c<=0&&l<=0)return e.copy(n);wo.subVectors(t,s);const h=as.dot(wo),f=ls.dot(wo);if(h>=0&&f<=h)return e.copy(s);const p=c*f-h*l;if(p<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(as,o);Eo.subVectors(t,r);const d=as.dot(Eo),x=ls.dot(Eo);if(x>=0&&d<=x)return e.copy(r);const g=d*l-c*x;if(g<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(ls,a);const m=h*x-d*f;if(m<=0&&f-h>=0&&d-x>=0)return zl.subVectors(r,s),a=(f-h)/(f-h+(d-x)),e.copy(s).addScaledVector(zl,a);const u=1/(m+g+p);return o=g*u,a=p*u,e.copy(n).addScaledVector(as,o).addScaledVector(ls,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Jc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Sr={h:0,s:0,l:0};function Co(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class he{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=_e.workingColorSpace){if(t=Ka(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Co(o,r,t+1/3),this.g=Co(o,r,t),this.b=Co(o,r,t-1/3)}return _e.colorSpaceToWorking(this,s),this}setStyle(t,e=ze){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){const n=Jc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ci(t.r),this.g=ci(t.g),this.b=ci(t.b),this}copyLinearToSRGB(t){return this.r=Es(t.r),this.g=Es(t.g),this.b=Es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return _e.workingToColorSpace(je.copy(this),t),Math.round(le(je.r*255,0,255))*65536+Math.round(le(je.g*255,0,255))*256+Math.round(le(je.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(je.copy(this),e);const n=je.r,s=je.g,r=je.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=ze){_e.workingToColorSpace(je.copy(this),t);const e=je.r,n=je.g,s=je.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(gi),this.setHSL(gi.h+t,gi.s+e,gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gi),t.getHSL(Sr);const n=Ks(gi.h,Sr.h,e),s=Ks(gi.s,Sr.s,e),r=Ks(gi.l,Sr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const je=new he;he.NAMES=Jc;let bu=0;class Ki extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=Xn(),this.name="",this.type="Material",this.blending=ws,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zo,this.blendDst=jo,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=El,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qi,this.stencilZFail=Qi,this.stencilZPass=Qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ws&&(n.blending=this.blending),this.side!==Ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Zo&&(n.blendSrc=this.blendSrc),this.blendDst!==jo&&(n.blendDst=this.blendDst),this.blendEquation!==zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==As&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==El&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class gn extends Ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Fe=new V,wr=new Et;let Mu=0;class An{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ua,this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)wr.fromBufferAttribute(this,e),wr.applyMatrix3(t),this.setXY(e,wr.x,wr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=In(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=be(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=In(e,this.array)),e}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=In(e,this.array)),e}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=In(e,this.array)),e}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=In(e,this.array)),e}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array),r=be(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ua&&(t.usage=this.usage),t}}class $c extends An{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Qc extends An{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class re extends An{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Su=0;const bn=new ge,Po=new ke,cs=new V,fn=new ji,zs=new ji,Ge=new V;class Ce extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Su++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yc(t)?Qc:$c)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ce().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,n){return bn.makeTranslation(t,e,n),this.applyMatrix4(bn),this}scale(t,e,n){return bn.makeScale(t,e,n),this.applyMatrix4(bn),this}lookAt(t){return Po.lookAt(t),Po.updateMatrix(),this.applyMatrix4(Po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new re(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){const n=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];zs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(fn.min,zs.min),fn.expandByPoint(Ge),Ge.addVectors(fn.max,zs.max),fn.expandByPoint(Ge)):(fn.expandByPoint(zs.min),fn.expandByPoint(zs.max))}fn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ge.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ge));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ge.fromBufferAttribute(a,l),c&&(cs.fromBufferAttribute(t,l),Ge.add(cs)),s=Math.max(s,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new An(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new V,c[P]=new V;const l=new V,h=new V,f=new V,p=new Et,d=new Et,x=new Et,g=new V,m=new V;function u(P,v,b){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,v),f.fromBufferAttribute(n,b),p.fromBufferAttribute(r,P),d.fromBufferAttribute(r,v),x.fromBufferAttribute(r,b),h.sub(l),f.sub(l),d.sub(p),x.sub(p);const N=1/(d.x*x.y-x.x*d.y);isFinite(N)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(f,-d.y).multiplyScalar(N),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-x.x).multiplyScalar(N),a[P].add(g),a[v].add(g),a[b].add(g),c[P].add(m),c[v].add(m),c[b].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let P=0,v=E.length;P<v;++P){const b=E[P],N=b.start,k=b.count;for(let H=N,rt=N+k;H<rt;H+=3)u(t.getX(H+0),t.getX(H+1),t.getX(H+2))}const M=new V,y=new V,L=new V,S=new V;function R(P){L.fromBufferAttribute(s,P),S.copy(L);const v=a[P];M.copy(v),M.sub(L.multiplyScalar(L.dot(v))).normalize(),y.crossVectors(S,v);const N=y.dot(c[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,N)}for(let P=0,v=E.length;P<v;++P){const b=E[P],N=b.start,k=b.count;for(let H=N,rt=N+k;H<rt;H+=3)R(t.getX(H+0)),R(t.getX(H+1)),R(t.getX(H+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new An(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);const s=new V,r=new V,o=new V,a=new V,c=new V,l=new V,h=new V,f=new V;if(t)for(let p=0,d=t.count;p<d;p+=3){const x=t.getX(p+0),g=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,d=e.count;p<d;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,f=a.normalized,p=new l.constructor(c.length*h);let d=0,x=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?d=c[g]*a.data.stride+a.offset:d=c[g]*h;for(let u=0;u<h;u++)p[x++]=l[d++]}return new An(p,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ce,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){const p=l[h],d=t(p,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,p=l.length;f<p;f++){const d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],f=r[l];for(let p=0,d=f.length;p<d;p++)h.push(f[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Bl=new ge,Di=new jc,Er=new fr,kl=new V,Tr=new V,Ar=new V,Rr=new V,Lo=new V,Cr=new V,Hl=new V,Pr=new V;class fe extends ke{constructor(t=new Ce,e=new gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Cr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],f=r[c];h!==0&&(Lo.fromBufferAttribute(f,t),o?Cr.addScaledVector(Lo,h):Cr.addScaledVector(Lo.sub(e),h))}e.add(Cr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Er.copy(n.boundingSphere),Er.applyMatrix4(r),Di.copy(t.ray).recast(t.near),!(Er.containsPoint(Di.origin)===!1&&(Di.intersectSphere(Er,kl)===null||Di.origin.distanceToSquared(kl)>(t.far-t.near)**2))&&(Bl.copy(r).invert(),Di.copy(t.ray).applyMatrix4(Bl),!(n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Di)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=p.length;x<g;x++){const m=p[x],u=o[m.materialIndex],E=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=E,L=M;y<L;y+=3){const S=a.getX(y),R=a.getX(y+1),P=a.getX(y+2);s=Lr(this,u,t,n,l,h,f,S,R,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const x=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let m=x,u=g;m<u;m+=3){const E=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);s=Lr(this,o,t,n,l,h,f,E,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,g=p.length;x<g;x++){const m=p[x],u=o[m.materialIndex],E=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=E,L=M;y<L;y+=3){const S=y,R=y+1,P=y+2;s=Lr(this,u,t,n,l,h,f,S,R,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const x=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let m=x,u=g;m<u;m+=3){const E=m,M=m+1,y=m+2;s=Lr(this,o,t,n,l,h,f,E,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function wu(i,t,e,n,s,r,o,a){let c;if(t.side===sn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Ei,a),c===null)return null;Pr.copy(a),Pr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Pr);return l<e.near||l>e.far?null:{distance:l,point:Pr.clone(),object:i}}function Lr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Tr),i.getVertexPosition(c,Ar),i.getVertexPosition(l,Rr);const h=wu(i,t,e,n,Tr,Ar,Rr,Hl);if(h){const f=new V;wn.getBarycoord(Hl,Tr,Ar,Rr,f),s&&(h.uv=wn.getInterpolatedAttribute(s,a,c,l,f,new Et)),r&&(h.uv1=wn.getInterpolatedAttribute(r,a,c,l,f,new Et)),o&&(h.normal=wn.getInterpolatedAttribute(o,a,c,l,f,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const p={a,b:c,c:l,normal:new V,materialIndex:0};wn.getNormal(Tr,Ar,Rr,p.normal),h.face=p,h.barycoord=f}return h}class Jn extends Ce{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],f=[];let p=0,d=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(f,2));function x(g,m,u,E,M,y,L,S,R,P,v){const b=y/R,N=L/P,k=y/2,H=L/2,rt=S/2,$=R+1,ot=P+1;let dt=0,it=0;const Mt=new V;for(let At=0;At<ot;At++){const z=At*N-H;for(let W=0;W<$;W++){const C=W*b-k;Mt[g]=C*E,Mt[m]=z*M,Mt[u]=rt,l.push(Mt.x,Mt.y,Mt.z),Mt[g]=0,Mt[m]=0,Mt[u]=S>0?1:-1,h.push(Mt.x,Mt.y,Mt.z),f.push(W/R),f.push(1-At/P),dt+=1}}for(let At=0;At<P;At++)for(let z=0;z<R;z++){const W=p+z+$*At,C=p+z+$*(At+1),K=p+(z+1)+$*(At+1),F=p+(z+1)+$*At;c.push(W,C,F),c.push(C,K,F),it+=6}a.addGroup(d,it,v),d+=it,p+=dt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ls(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function tn(i){const t={};for(let e=0;e<i.length;e++){const n=Ls(i[e]);for(const s in n)t[s]=n[s]}return t}function Eu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function th(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}const Tu={clone:Ls,merge:tn};var Au=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ru=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ti extends Ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Au,this.fragmentShader=Ru,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ls(t.uniforms),this.uniformsGroups=Eu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class eh extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const xi=new V,Vl=new Et,Gl=new Et;class pn extends eh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=sr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(js*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sr*2*Math.atan(Math.tan(js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xi.x,xi.y).multiplyScalar(-t/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-t/xi.z)}getViewSize(t,e){return this.getViewBounds(t,Vl,Gl),e.subVectors(Gl,Vl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(js*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const hs=-90,us=1;class Cu extends ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new pn(hs,us,t,e);s.layers=this.layers,this.add(s);const r=new pn(hs,us,t,e);r.layers=this.layers,this.add(r);const o=new pn(hs,us,t,e);o.layers=this.layers,this.add(o);const a=new pn(hs,us,t,e);a.layers=this.layers,this.add(a);const c=new pn(hs,us,t,e);c.layers=this.layers,this.add(c);const l=new pn(hs,us,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,p,d),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class nh extends Je{constructor(t=[],e=Rs,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Pu extends Xi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new nh(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Jn(5,5,5),r=new Ti({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:Mi});r.uniforms.tEquirect.value=e;const o=new fe(s,r),a=e.minFilter;return e.minFilter===Vi&&(e.minFilter=Hn),new Cu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class ee extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Lu={type:"move"};class Io{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,n),u=this._getHandJoint(l,g);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],p=h.position.distanceTo(f.position),d=.02,x=.005;l.inputState.pinching&&p>d+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=d-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Lu)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ee;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class $a{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new he(t),this.near=e,this.far=n}clone(){return new $a(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ih extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Iu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ua,this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Qe=new V;class Qr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=In(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=be(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=In(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=In(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=In(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=In(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array),r=be(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new An(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Qr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Qa extends Ki{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new he(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let fs;const Bs=new V,ds=new V,ps=new V,ms=new Et,ks=new Et,sh=new ge,Ir=new V,Hs=new V,Dr=new V,Wl=new Et,Do=new Et,Xl=new Et;class rh extends ke{constructor(t=new Qa){if(super(),this.isSprite=!0,this.type="Sprite",fs===void 0){fs=new Ce;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Iu(e,5);fs.setIndex([0,1,2,0,2,3]),fs.setAttribute("position",new Qr(n,3,0,!1)),fs.setAttribute("uv",new Qr(n,2,3,!1))}this.geometry=fs,this.material=t,this.center=new Et(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ds.setFromMatrixScale(this.matrixWorld),sh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ps.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ds.multiplyScalar(-ps.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;qr(Ir.set(-.5,-.5,0),ps,o,ds,s,r),qr(Hs.set(.5,-.5,0),ps,o,ds,s,r),qr(Dr.set(.5,.5,0),ps,o,ds,s,r),Wl.set(0,0),Do.set(1,0),Xl.set(1,1);let a=t.ray.intersectTriangle(Ir,Hs,Dr,!1,Bs);if(a===null&&(qr(Hs.set(-.5,.5,0),ps,o,ds,s,r),Do.set(0,1),a=t.ray.intersectTriangle(Ir,Dr,Hs,!1,Bs),a===null))return;const c=t.ray.origin.distanceTo(Bs);c<t.near||c>t.far||e.push({distance:c,point:Bs.clone(),uv:wn.getInterpolation(Bs,Ir,Hs,Dr,Wl,Do,Xl,new Et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function qr(i,t,e,n,s,r){ms.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ks.x=r*ms.x-s*ms.y,ks.y=s*ms.x+r*ms.y):ks.copy(ms),i.copy(t),i.x+=ks.x,i.y+=ks.y,i.applyMatrix4(sh)}class Du extends Je{constructor(t=null,e=1,n=1,s,r,o,a,c,l=mn,h=mn,f,p){super(null,o,a,c,l,h,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yl extends An{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const gs=new ge,Zl=new ge,Ur=[],jl=new ji,qu=new ge,Vs=new fe,Gs=new fr;class io extends fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Yl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,qu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ji),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),jl.copy(t.boundingBox).applyMatrix4(gs),this.boundingBox.union(jl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),Gs.copy(t.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(Gs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Vs.geometry=this.geometry,Vs.material=this.material,Vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gs.copy(this.boundingSphere),Gs.applyMatrix4(n),t.ray.intersectsSphere(Gs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gs),Zl.multiplyMatrices(n,gs),Vs.matrixWorld=Zl,Vs.raycast(t,Ur);for(let o=0,a=Ur.length;o<a;o++){const c=Ur[o];c.instanceId=r,c.object=this,e.push(c)}Ur.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Yl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Du(new Float32Array(s*this.count),s,this.count,Wa,Vn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const qo=new V,Uu=new V,Nu=new ce;class yi{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=qo.subVectors(n,e).cross(Uu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(qo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Nu.getNormalMatrix(t),s=this.coplanarPoint(qo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const qi=new fr,Ou=new Et(.5,.5),Nr=new V;class tl{constructor(t=new yi,e=new yi,n=new yi,s=new yi,r=new yi,o=new yi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Gn,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],p=r[6],d=r[7],x=r[8],g=r[9],m=r[10],u=r[11],E=r[12],M=r[13],y=r[14],L=r[15];if(s[0].setComponents(l-o,d-h,u-x,L-E).normalize(),s[1].setComponents(l+o,d+h,u+x,L+E).normalize(),s[2].setComponents(l+a,d+f,u+g,L+M).normalize(),s[3].setComponents(l-a,d-f,u-g,L-M).normalize(),n)s[4].setComponents(c,p,m,y).normalize(),s[5].setComponents(l-c,d-p,u-m,L-y).normalize();else if(s[4].setComponents(l-c,d-p,u-m,L-y).normalize(),e===Gn)s[5].setComponents(l+c,d+p,u+m,L+y).normalize();else if(e===Jr)s[5].setComponents(c,p,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(t){qi.center.set(0,0,0);const e=Ou.distanceTo(t.center);return qi.radius=.7071067811865476+e,qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Nr.x=s.normal.x>0?t.max.x:t.min.x,Nr.y=s.normal.y>0?t.max.y:t.min.y,Nr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Nr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ai extends Je{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class oh extends Je{constructor(t,e,n=Wi,s,r,o,a=mn,c=mn,l,h=nr,f=1){if(h!==nr&&h!==ir)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:t,height:e,depth:f};super(p,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ja(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class ah extends Je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Gi extends Ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new V,h=new Et;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){const d=n+f/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(a,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gi(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class we extends Ce{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],p=[],d=[];let x=0;const g=[],m=n/2;let u=0;E(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new re(f,3)),this.setAttribute("normal",new re(p,3)),this.setAttribute("uv",new re(d,2));function E(){const y=new V,L=new V;let S=0;const R=(e-t)/n;for(let P=0;P<=r;P++){const v=[],b=P/r,N=b*(e-t)+t;for(let k=0;k<=s;k++){const H=k/s,rt=H*c+a,$=Math.sin(rt),ot=Math.cos(rt);L.x=N*$,L.y=-b*n+m,L.z=N*ot,f.push(L.x,L.y,L.z),y.set($,R,ot).normalize(),p.push(y.x,y.y,y.z),d.push(H,1-b),v.push(x++)}g.push(v)}for(let P=0;P<s;P++)for(let v=0;v<r;v++){const b=g[v][P],N=g[v+1][P],k=g[v+1][P+1],H=g[v][P+1];(t>0||v!==0)&&(h.push(b,N,H),S+=3),(e>0||v!==r-1)&&(h.push(N,k,H),S+=3)}l.addGroup(u,S,0),u+=S}function M(y){const L=x,S=new Et,R=new V;let P=0;const v=y===!0?t:e,b=y===!0?1:-1;for(let k=1;k<=s;k++)f.push(0,m*b,0),p.push(0,b,0),d.push(.5,.5),x++;const N=x;for(let k=0;k<=s;k++){const rt=k/s*c+a,$=Math.cos(rt),ot=Math.sin(rt);R.x=v*ot,R.y=m*b,R.z=v*$,f.push(R.x,R.y,R.z),p.push(0,b,0),S.x=$*.5+.5,S.y=ot*.5*b+.5,d.push(S.x,S.y),x++}for(let k=0;k<s;k++){const H=L+k,rt=N+k;y===!0?h.push(rt,rt+1,H):h.push(rt+1,rt,H),P+=3}l.addGroup(u,P,y===!0?1:2),u+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new we(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class nn extends we{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new nn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class el extends Ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){const M=new V,y=new V,L=new V;for(let S=0;S<e.length;S+=3)d(e[S+0],M),d(e[S+1],y),d(e[S+2],L),c(M,y,L,E)}function c(E,M,y,L){const S=L+1,R=[];for(let P=0;P<=S;P++){R[P]=[];const v=E.clone().lerp(y,P/S),b=M.clone().lerp(y,P/S),N=S-P;for(let k=0;k<=N;k++)k===0&&P===S?R[P][k]=v:R[P][k]=v.clone().lerp(b,k/N)}for(let P=0;P<S;P++)for(let v=0;v<2*(S-P)-1;v++){const b=Math.floor(v/2);v%2===0?(p(R[P][b+1]),p(R[P+1][b]),p(R[P][b])):(p(R[P][b+1]),p(R[P+1][b+1]),p(R[P+1][b]))}}function l(E){const M=new V;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(E),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){const E=new V;for(let M=0;M<r.length;M+=3){E.x=r[M+0],E.y=r[M+1],E.z=r[M+2];const y=m(E)/2/Math.PI+.5,L=u(E)/Math.PI+.5;o.push(y,1-L)}x(),f()}function f(){for(let E=0;E<o.length;E+=6){const M=o[E+0],y=o[E+2],L=o[E+4],S=Math.max(M,y,L),R=Math.min(M,y,L);S>.9&&R<.1&&(M<.2&&(o[E+0]+=1),y<.2&&(o[E+2]+=1),L<.2&&(o[E+4]+=1))}}function p(E){r.push(E.x,E.y,E.z)}function d(E,M){const y=E*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function x(){const E=new V,M=new V,y=new V,L=new V,S=new Et,R=new Et,P=new Et;for(let v=0,b=0;v<r.length;v+=9,b+=6){E.set(r[v+0],r[v+1],r[v+2]),M.set(r[v+3],r[v+4],r[v+5]),y.set(r[v+6],r[v+7],r[v+8]),S.set(o[b+0],o[b+1]),R.set(o[b+2],o[b+3]),P.set(o[b+4],o[b+5]),L.copy(E).add(M).add(y).divideScalar(3);const N=m(L);g(S,b+0,E,N),g(R,b+2,M,N),g(P,b+4,y,N)}}function g(E,M,y,L){L<0&&E.x===1&&(o[M]=E.x-1),y.x===0&&y.z===0&&(o[M]=L/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function u(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new el(t.vertices,t.indices,t.radius,t.details)}}class $n{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],p=n[s+1]-h,d=(o-h)/p;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Et:new V);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new V,s=[],r=[],o=[],a=new V,c=new ge;for(let d=0;d<=t;d++){const x=d/t;s[d]=this.getTangentAt(x,new V)}r[0]=new V,o[0]=new V;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const x=Math.acos(le(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,x))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(le(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],d*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class nl extends $n{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Et){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=c-this.aX,d=l-this.aY;c=p*h-d*f+this.aX,l=p*f+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Fu extends nl{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function il(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let p=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+f)+(c-a)/f;p*=h,d*=h,s(o,a,p,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Or=new V,Uo=new il,No=new il,Oo=new il;class ye extends $n{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new V){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Or.subVectors(s[0],s[1]).add(s[0]),l=Or);const f=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Or.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Or),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let x=Math.pow(l.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(p),d),m=Math.pow(p.distanceToSquared(h),d);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),Uo.initNonuniformCatmullRom(l.x,f.x,p.x,h.x,x,g,m),No.initNonuniformCatmullRom(l.y,f.y,p.y,h.y,x,g,m),Oo.initNonuniformCatmullRom(l.z,f.z,p.z,h.z,x,g,m)}else this.curveType==="catmullrom"&&(Uo.initCatmullRom(l.x,f.x,p.x,h.x,this.tension),No.initCatmullRom(l.y,f.y,p.y,h.y,this.tension),Oo.initCatmullRom(l.z,f.z,p.z,h.z,this.tension));return n.set(Uo.calc(c),No.calc(c),Oo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Kl(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function zu(i,t){const e=1-i;return e*e*t}function Bu(i,t){return 2*(1-i)*i*t}function ku(i,t){return i*i*t}function Js(i,t,e,n){return zu(i,t)+Bu(i,e)+ku(i,n)}function Hu(i,t){const e=1-i;return e*e*e*t}function Vu(i,t){const e=1-i;return 3*e*e*i*t}function Gu(i,t){return 3*(1-i)*i*i*t}function Wu(i,t){return i*i*i*t}function $s(i,t,e,n,s){return Hu(i,t)+Vu(i,e)+Gu(i,n)+Wu(i,s)}class lh extends $n{constructor(t=new Et,e=new Et,n=new Et,s=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Et){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set($s(t,s.x,r.x,o.x,a.x),$s(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Xu extends $n{constructor(t=new V,e=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new V){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set($s(t,s.x,r.x,o.x,a.x),$s(t,s.y,r.y,o.y,a.y),$s(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ch extends $n{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Yu extends $n{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hh extends $n{constructor(t=new Et,e=new Et,n=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Et){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Js(t,s.x,r.x,o.x),Js(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class sl extends $n{constructor(t=new V,e=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new V){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Js(t,s.x,r.x,o.x),Js(t,s.y,r.y,o.y),Js(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class uh extends $n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Kl(a,c.x,l.x,h.x,f.x),Kl(a,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Et().fromArray(s))}return this}}var to=Object.freeze({__proto__:null,ArcCurve:Fu,CatmullRomCurve3:ye,CubicBezierCurve:lh,CubicBezierCurve3:Xu,EllipseCurve:nl,LineCurve:ch,LineCurve3:Yu,QuadraticBezierCurve:hh,QuadraticBezierCurve3:sl,SplineCurve:uh});class Zu extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new to[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new to[s.type]().fromJSON(s))}return this}}class or extends Zu{constructor(t){super(),this.type="Path",this.currentPoint=new Et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new ch(this.currentPoint.clone(),new Et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new hh(this.currentPoint.clone(),new Et(t,e),new Et(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new lh(this.currentPoint.clone(),new Et(t,e),new Et(n,s),new Et(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new uh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new nl(t,e,n,s,r,o,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class qe extends or{constructor(t){super(t),this.uuid=Xn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new or().fromJSON(s))}return this}}function ju(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=fh(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=tf(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let h=-1/0,f=-1/0;for(let p=e;p<s;p+=e){const d=i[p],x=i[p+1];d<a&&(a=d),x<c&&(c=x),d>h&&(h=d),x>f&&(f=x)}l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return ar(r,o,e,a,c,l,0),o}function fh(i,t,e,n,s){let r;if(s===ff(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Jl(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Jl(o/n|0,i[o],i[o+1],r);return r&&Is(r,r.next)&&(cr(r),r=r.next),r}function Yi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Is(e,e.next)||Ue(e.prev,e,e.next)===0)){if(cr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ar(i,t,e,n,s,r,o){if(!i)return;!o&&r&&of(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?Ju(i,n,s,r):Ku(i)){t.push(c.i,i.i,l.i),cr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=$u(Yi(i),t),ar(i,t,e,n,s,r,2)):o===2&&Qu(i,t,e,n,s,r):ar(Yi(i),t,e,n,s,r,1);break}}}function Ku(i){const t=i.prev,e=i,n=i.next;if(Ue(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),f=Math.min(a,c,l),p=Math.max(s,r,o),d=Math.max(a,c,l);let x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=p&&x.y>=f&&x.y<=d&&Ys(s,a,r,c,o,l,x.x,x.y)&&Ue(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Ju(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Ue(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,p=o.y,d=Math.min(a,c,l),x=Math.min(h,f,p),g=Math.max(a,c,l),m=Math.max(h,f,p),u=Na(d,x,t,e,n),E=Na(g,m,t,e,n);let M=i.prevZ,y=i.nextZ;for(;M&&M.z>=u&&y&&y.z<=E;){if(M.x>=d&&M.x<=g&&M.y>=x&&M.y<=m&&M!==s&&M!==o&&Ys(a,h,c,f,l,p,M.x,M.y)&&Ue(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=g&&y.y>=x&&y.y<=m&&y!==s&&y!==o&&Ys(a,h,c,f,l,p,y.x,y.y)&&Ue(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=u;){if(M.x>=d&&M.x<=g&&M.y>=x&&M.y<=m&&M!==s&&M!==o&&Ys(a,h,c,f,l,p,M.x,M.y)&&Ue(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=E;){if(y.x>=d&&y.x<=g&&y.y>=x&&y.y<=m&&y!==s&&y!==o&&Ys(a,h,c,f,l,p,y.x,y.y)&&Ue(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function $u(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Is(n,s)&&ph(n,e,e.next,s)&&lr(n,s)&&lr(s,n)&&(t.push(n.i,e.i,s.i),cr(e),cr(e.next),e=i=s),e=e.next}while(e!==i);return Yi(e)}function Qu(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&cf(o,a)){let c=mh(o,a);o=Yi(o,o.next),c=Yi(c,c.next),ar(o,t,e,n,s,r,0),ar(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function tf(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=fh(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(lf(l))}s.sort(ef);for(let r=0;r<s.length;r++)e=nf(s[r],e);return e}function ef(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function nf(i,t){const e=sf(i,t);if(!e)return t;const n=mh(e,i);return Yi(n,n.next),Yi(e,e.next)}function sf(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(Is(i,e))return e;do{if(Is(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&dh(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){const f=Math.abs(s-e.y)/(n-e.x);lr(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&rf(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function rf(i,t){return Ue(i.prev,i,t.prev)<0&&Ue(t.next,i,i.next)<0}function of(i,t,e,n){let s=i;do s.z===0&&(s.z=Na(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,af(s)}function af(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Na(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function lf(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function dh(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ys(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&dh(i,t,e,n,s,r,o,a)}function cf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!hf(i,t)&&(lr(i,t)&&lr(t,i)&&uf(i,t)&&(Ue(i.prev,i,t.prev)||Ue(i,t.prev,t))||Is(i,t)&&Ue(i.prev,i,i.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Is(i,t){return i.x===t.x&&i.y===t.y}function ph(i,t,e,n){const s=zr(Ue(i,t,e)),r=zr(Ue(i,t,n)),o=zr(Ue(e,n,i)),a=zr(Ue(e,n,t));return!!(s!==r&&o!==a||s===0&&Fr(i,e,t)||r===0&&Fr(i,n,t)||o===0&&Fr(e,i,n)||a===0&&Fr(e,t,n))}function Fr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function zr(i){return i>0?1:i<0?-1:0}function hf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ph(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function lr(i,t){return Ue(i.prev,i,i.next)<0?Ue(i,t,i.next)>=0&&Ue(i,i.prev,t)>=0:Ue(i,t,i.prev)<0||Ue(i,i.next,t)<0}function uf(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function mh(i,t){const e=Oa(i.i,i.x,i.y),n=Oa(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Jl(i,t,e,n){const s=Oa(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function cr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Oa(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ff(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class df{static triangulate(t,e,n=2){return ju(t,e,n)}}class Wn{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Wn.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];$l(t),Ql(n,t);let o=t.length;e.forEach($l);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Ql(n,e[c]);const a=df.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function $l(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ql(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class We extends Ce{constructor(t=new qe([new Et(.5,.5),new Et(-.5,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new re(s,3)),this.setAttribute("uv",new re(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const u=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:pf;let M,y=!1,L,S,R,P;u&&(M=u.getSpacedPoints(h),y=!0,p=!1,L=u.computeFrenetFrames(h,!1),S=new V,R=new V,P=new V),p||(m=0,d=0,x=0,g=0);const v=a.extractPoints(l);let b=v.shape;const N=v.holes;if(!Wn.isClockWise(b)){b=b.reverse();for(let G=0,X=N.length;G<X;G++){const Y=N[G];Wn.isClockWise(Y)&&(N[G]=Y.reverse())}}function H(G){const Y=10000000000000001e-36;let Q=G[0];for(let ct=1;ct<=G.length;ct++){const ft=ct%G.length,_t=G[ft],Ft=_t.x-Q.x,Ut=_t.y-Q.y,D=Ft*Ft+Ut*Ut,A=Math.max(Math.abs(_t.x),Math.abs(_t.y),Math.abs(Q.x),Math.abs(Q.y)),nt=Y*A*A;if(D<=nt){G.splice(ft,1),ct--;continue}Q=_t}}H(b),N.forEach(H);const rt=N.length,$=b;for(let G=0;G<rt;G++){const X=N[G];b=b.concat(X)}function ot(G,X,Y){return X||console.error("THREE.ExtrudeGeometry: vec does not exist"),G.clone().addScaledVector(X,Y)}const dt=b.length;function it(G,X,Y){let Q,ct,ft;const _t=G.x-X.x,Ft=G.y-X.y,Ut=Y.x-G.x,D=Y.y-G.y,A=_t*_t+Ft*Ft,nt=_t*D-Ft*Ut;if(Math.abs(nt)>Number.EPSILON){const mt=Math.sqrt(A),wt=Math.sqrt(Ut*Ut+D*D),vt=X.x-Ft/mt,Ht=X.y+_t/mt,It=Y.x-D/wt,Wt=Y.y+Ut/wt,Gt=((It-vt)*D-(Wt-Ht)*Ut)/(_t*D-Ft*Ut);Q=vt+_t*Gt-G.x,ct=Ht+Ft*Gt-G.y;const Ct=Q*Q+ct*ct;if(Ct<=2)return new Et(Q,ct);ft=Math.sqrt(Ct/2)}else{let mt=!1;_t>Number.EPSILON?Ut>Number.EPSILON&&(mt=!0):_t<-Number.EPSILON?Ut<-Number.EPSILON&&(mt=!0):Math.sign(Ft)===Math.sign(D)&&(mt=!0),mt?(Q=-Ft,ct=_t,ft=Math.sqrt(A)):(Q=_t,ct=Ft,ft=Math.sqrt(A/2))}return new Et(Q/ft,ct/ft)}const Mt=[];for(let G=0,X=$.length,Y=X-1,Q=G+1;G<X;G++,Y++,Q++)Y===X&&(Y=0),Q===X&&(Q=0),Mt[G]=it($[G],$[Y],$[Q]);const At=[];let z,W=Mt.concat();for(let G=0,X=rt;G<X;G++){const Y=N[G];z=[];for(let Q=0,ct=Y.length,ft=ct-1,_t=Q+1;Q<ct;Q++,ft++,_t++)ft===ct&&(ft=0),_t===ct&&(_t=0),z[Q]=it(Y[Q],Y[ft],Y[_t]);At.push(z),W=W.concat(z)}let C;if(m===0)C=Wn.triangulateShape($,N);else{const G=[],X=[];for(let Y=0;Y<m;Y++){const Q=Y/m,ct=d*Math.cos(Q*Math.PI/2),ft=x*Math.sin(Q*Math.PI/2)+g;for(let _t=0,Ft=$.length;_t<Ft;_t++){const Ut=ot($[_t],Mt[_t],ft);j(Ut.x,Ut.y,-ct),Q===0&&G.push(Ut)}for(let _t=0,Ft=rt;_t<Ft;_t++){const Ut=N[_t];z=At[_t];const D=[];for(let A=0,nt=Ut.length;A<nt;A++){const mt=ot(Ut[A],z[A],ft);j(mt.x,mt.y,-ct),Q===0&&D.push(mt)}Q===0&&X.push(D)}}C=Wn.triangulateShape(G,X)}const K=C.length,F=x+g;for(let G=0;G<dt;G++){const X=p?ot(b[G],W[G],F):b[G];y?(R.copy(L.normals[0]).multiplyScalar(X.x),S.copy(L.binormals[0]).multiplyScalar(X.y),P.copy(M[0]).add(R).add(S),j(P.x,P.y,P.z)):j(X.x,X.y,0)}for(let G=1;G<=h;G++)for(let X=0;X<dt;X++){const Y=p?ot(b[X],W[X],F):b[X];y?(R.copy(L.normals[G]).multiplyScalar(Y.x),S.copy(L.binormals[G]).multiplyScalar(Y.y),P.copy(M[G]).add(R).add(S),j(P.x,P.y,P.z)):j(Y.x,Y.y,f/h*G)}for(let G=m-1;G>=0;G--){const X=G/m,Y=d*Math.cos(X*Math.PI/2),Q=x*Math.sin(X*Math.PI/2)+g;for(let ct=0,ft=$.length;ct<ft;ct++){const _t=ot($[ct],Mt[ct],Q);j(_t.x,_t.y,f+Y)}for(let ct=0,ft=N.length;ct<ft;ct++){const _t=N[ct];z=At[ct];for(let Ft=0,Ut=_t.length;Ft<Ut;Ft++){const D=ot(_t[Ft],z[Ft],Q);y?j(D.x,D.y+M[h-1].y,M[h-1].x+Y):j(D.x,D.y,f+Y)}}}q(),w();function q(){const G=s.length/3;if(p){let X=0,Y=dt*X;for(let Q=0;Q<K;Q++){const ct=C[Q];ut(ct[2]+Y,ct[1]+Y,ct[0]+Y)}X=h+m*2,Y=dt*X;for(let Q=0;Q<K;Q++){const ct=C[Q];ut(ct[0]+Y,ct[1]+Y,ct[2]+Y)}}else{for(let X=0;X<K;X++){const Y=C[X];ut(Y[2],Y[1],Y[0])}for(let X=0;X<K;X++){const Y=C[X];ut(Y[0]+dt*h,Y[1]+dt*h,Y[2]+dt*h)}}n.addGroup(G,s.length/3-G,0)}function w(){const G=s.length/3;let X=0;U($,X),X+=$.length;for(let Y=0,Q=N.length;Y<Q;Y++){const ct=N[Y];U(ct,X),X+=ct.length}n.addGroup(G,s.length/3-G,1)}function U(G,X){let Y=G.length;for(;--Y>=0;){const Q=Y;let ct=Y-1;ct<0&&(ct=G.length-1);for(let ft=0,_t=h+m*2;ft<_t;ft++){const Ft=dt*ft,Ut=dt*(ft+1),D=X+Q+Ft,A=X+ct+Ft,nt=X+ct+Ut,mt=X+Q+Ut;St(D,A,nt,mt)}}}function j(G,X,Y){c.push(G),c.push(X),c.push(Y)}function ut(G,X,Y){O(G),O(X),O(Y);const Q=s.length/3,ct=E.generateTopUV(n,s,Q-3,Q-2,Q-1);T(ct[0]),T(ct[1]),T(ct[2])}function St(G,X,Y,Q){O(G),O(X),O(Q),O(X),O(Y),O(Q);const ct=s.length/3,ft=E.generateSideWallUV(n,s,ct-6,ct-3,ct-2,ct-1);T(ft[0]),T(ft[1]),T(ft[3]),T(ft[1]),T(ft[2]),T(ft[3])}function O(G){s.push(c[G*3+0]),s.push(c[G*3+1]),s.push(c[G*3+2])}function T(G){r.push(G.x),r.push(G.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return mf(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new to[s.type]().fromJSON(s)),new We(n,t.options)}}const pf={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new Et(r,o),new Et(a,c),new Et(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],p=t[s*3],d=t[s*3+1],x=t[s*3+2],g=t[r*3],m=t[r*3+1],u=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Et(o,1-c),new Et(l,1-f),new Et(p,1-x),new Et(g,1-u)]:[new Et(a,1-c),new Et(h,1-f),new Et(d,1-x),new Et(m,1-u)]}};function mf(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class jn extends el{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new jn(t.radius,t.detail)}}class rl extends Ce{constructor(t=[new Et(0,-.5),new Et(.5,0),new Et(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=le(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,f=new V,p=new Et,d=new V,x=new V,g=new V;let m=0,u=0;for(let E=0;E<=t.length-1;E++)switch(E){case 0:m=t[E+1].x-t[E].x,u=t[E+1].y-t[E].y,d.x=u*1,d.y=-m,d.z=u*0,g.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(g.x,g.y,g.z);break;default:m=t[E+1].x-t[E].x,u=t[E+1].y-t[E].y,d.x=u*1,d.y=-m,d.z=u*0,x.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),c.push(d.x,d.y,d.z),g.copy(x)}for(let E=0;E<=e;E++){const M=n+E*h*s,y=Math.sin(M),L=Math.cos(M);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*y,f.y=t[S].y,f.z=t[S].x*L,o.push(f.x,f.y,f.z),p.x=E/e,p.y=S/(t.length-1),a.push(p.x,p.y);const R=c[3*S+0]*y,P=c[3*S+1],v=c[3*S+0]*L;l.push(R,P,v)}}for(let E=0;E<e;E++)for(let M=0;M<t.length-1;M++){const y=M+E*t.length,L=y,S=y+t.length,R=y+t.length+1,P=y+1;r.push(L,S,P),r.push(R,P,S)}this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("uv",new re(a,2)),this.setAttribute("normal",new re(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rl(t.points,t.segments,t.phiStart,t.phiLength)}}class On extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=t/a,p=e/c,d=[],x=[],g=[],m=[];for(let u=0;u<h;u++){const E=u*p-o;for(let M=0;M<l;M++){const y=M*f-r;x.push(y,-E,0),g.push(0,0,1),m.push(M/a),m.push(1-u/c)}}for(let u=0;u<c;u++)for(let E=0;E<a;E++){const M=E+l*u,y=E+l*(u+1),L=E+1+l*(u+1),S=E+1+l*u;d.push(M,y,S),d.push(y,L,S)}this.setIndex(d),this.setAttribute("position",new re(x,3)),this.setAttribute("normal",new re(g,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new On(t.width,t.height,t.widthSegments,t.heightSegments)}}class ol extends Ce{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let f=t;const p=(e-t)/s,d=new V,x=new Et;for(let g=0;g<=s;g++){for(let m=0;m<=n;m++){const u=r+m/n*o;d.x=f*Math.cos(u),d.y=f*Math.sin(u),c.push(d.x,d.y,d.z),l.push(0,0,1),x.x=(d.x/e+1)/2,x.y=(d.y/e+1)/2,h.push(x.x,x.y)}f+=p}for(let g=0;g<s;g++){const m=g*(n+1);for(let u=0;u<n;u++){const E=u+m,M=E,y=E+n+1,L=E+n+2,S=E+1;a.push(M,y,S),a.push(y,L,S)}}this.setIndex(a),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ol(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ri extends Ce{constructor(t=new qe([new Et(0,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new re(s,3)),this.setAttribute("normal",new re(r,3)),this.setAttribute("uv",new re(o,2));function l(h){const f=s.length/3,p=h.extractPoints(e);let d=p.shape;const x=p.holes;Wn.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,u=x.length;m<u;m++){const E=x[m];Wn.isClockWise(E)===!0&&(x[m]=E.reverse())}const g=Wn.triangulateShape(d,x);for(let m=0,u=x.length;m<u;m++){const E=x[m];d=d.concat(E)}for(let m=0,u=d.length;m<u;m++){const E=d[m];s.push(E.x,E.y,0),r.push(0,0,1),o.push(E.x,E.y)}for(let m=0,u=g.length;m<u;m++){const E=g[m],M=E[0]+f,y=E[1]+f,L=E[2]+f;n.push(M,y,L),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return gf(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new Ri(n,t.curveSegments)}}function gf(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Ke extends Ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],f=new V,p=new V,d=[],x=[],g=[],m=[];for(let u=0;u<=n;u++){const E=[],M=u/n;let y=0;u===0&&o===0?y=.5/e:u===n&&c===Math.PI&&(y=-.5/e);for(let L=0;L<=e;L++){const S=L/e;f.x=-t*Math.cos(s+S*r)*Math.sin(o+M*a),f.y=t*Math.cos(o+M*a),f.z=t*Math.sin(s+S*r)*Math.sin(o+M*a),x.push(f.x,f.y,f.z),p.copy(f).normalize(),g.push(p.x,p.y,p.z),m.push(S+y,1-M),E.push(l++)}h.push(E)}for(let u=0;u<n;u++)for(let E=0;E<e;E++){const M=h[u][E+1],y=h[u][E],L=h[u+1][E],S=h[u+1][E+1];(u!==0||o>0)&&d.push(M,y,S),(u!==n-1||c<Math.PI)&&d.push(y,L,S)}this.setIndex(d),this.setAttribute("position",new re(x,3)),this.setAttribute("normal",new re(g,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ke(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Yn extends Ce{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new V,f=new V,p=new V;for(let d=0;d<=n;d++)for(let x=0;x<=s;x++){const g=x/s*r,m=d/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(g),f.y=(t+e*Math.cos(m))*Math.sin(g),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),p.subVectors(f,h).normalize(),c.push(p.x,p.y,p.z),l.push(x/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let x=1;x<=s;x++){const g=(s+1)*d+x-1,m=(s+1)*(d-1)+x-1,u=(s+1)*(d-1)+x,E=(s+1)*d+x;o.push(g,m,E),o.push(m,u,E)}this.setIndex(o),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class En extends Ce{constructor(t=new sl(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new V,c=new V,l=new Et;let h=new V;const f=[],p=[],d=[],x=[];g(),this.setIndex(x),this.setAttribute("position",new re(f,3)),this.setAttribute("normal",new re(p,3)),this.setAttribute("uv",new re(d,2));function g(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),E(),u()}function m(M){h=t.getPointAt(M/e,h);const y=o.normals[M],L=o.binormals[M];for(let S=0;S<=s;S++){const R=S/s*Math.PI*2,P=Math.sin(R),v=-Math.cos(R);c.x=v*y.x+P*L.x,c.y=v*y.y+P*L.y,c.z=v*y.z+P*L.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,f.push(a.x,a.y,a.z)}}function u(){for(let M=1;M<=e;M++)for(let y=1;y<=s;y++){const L=(s+1)*(M-1)+(y-1),S=(s+1)*M+(y-1),R=(s+1)*M+y,P=(s+1)*(M-1)+y;x.push(L,S,P),x.push(S,R,P)}}function E(){for(let M=0;M<=e;M++)for(let y=0;y<=s;y++)l.x=M/e,l.y=y/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new En(new to[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class _n extends Ki{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new he(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ja,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class so extends _n{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Et(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return le(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new he(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new he(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new he(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class xf extends Ki{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ja,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class _f extends Ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=q0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class vf extends Ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const tc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class yf{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){const f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=l.length;f<p;f+=2){const d=l[f],x=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const bf=new yf;class al{constructor(t){this.manager=t!==void 0?t:bf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}al.DEFAULT_MATERIAL_NAME="__DEFAULT";const si={};class Mf extends Error{constructor(t,e){super(t),this.response=e}}class Sf extends al{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=tc.get(`file:${t}`);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(si[t]!==void 0){si[t].push({onLoad:e,onProgress:n,onError:s});return}si[t]=[],si[t].push({onLoad:e,onProgress:n,onError:s});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=si[t],f=l.body.getReader(),p=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=p?parseInt(p):0,x=d!==0;let g=0;const m=new ReadableStream({start(u){E();function E(){f.read().then(({done:M,value:y})=>{if(M)u.close();else{g+=y.byteLength;const L=new ProgressEvent("progress",{lengthComputable:x,loaded:g,total:d});for(let S=0,R=h.length;S<R;S++){const P=h[S];P.onProgress&&P.onProgress(L)}u.enqueue(y),E()}},M=>{u.error(M)})}}});return new Response(m)}else throw new Mf(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{const f=/charset="?([^;"\s]*)"?/i.exec(a),p=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(p);return l.arrayBuffer().then(x=>d.decode(x))}}}).then(l=>{tc.add(`file:${t}`,l);const h=si[t];delete si[t];for(let f=0,p=h.length;f<p;f++){const d=h[f];d.onLoad&&d.onLoad(l)}}).catch(l=>{const h=si[t];if(h===void 0)throw this.manager.itemError(t),l;delete si[t];for(let f=0,p=h.length;f<p;f++){const d=h[f];d.onError&&d.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class ll extends ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new he(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class wf extends ll{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new he(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Fo=new ge,ec=new V,nc=new V;class gh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tl,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ec.setFromMatrixPosition(t.matrixWorld),e.position.copy(ec),nc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nc),e.updateMatrixWorld(),Fo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fo,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Fo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const ic=new ge,Ws=new V,zo=new V;class Ef extends gh{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Et(4,2),this._viewportCount=6,this._viewports=[new Te(2,1,1,1),new Te(0,1,1,1),new Te(3,1,1,1),new Te(1,1,1,1),new Te(3,0,1,1),new Te(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ws.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ws),zo.copy(n.position),zo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(zo),n.updateMatrixWorld(),s.makeTranslation(-Ws.x,-Ws.y,-Ws.z),ic.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ic,n.coordinateSystem,n.reversedDepth)}}class Tf extends ll{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ef}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class xh extends eh{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Af extends gh{constructor(){super(new xh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Rf extends ll{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new Af}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Cf extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Pf{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}class sc{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=le(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(le(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Lf{constructor(){this.type="ShapePath",this.color=new he,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new or,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,s){return this.currentPath.quadraticCurveTo(t,e,n,s),this}bezierCurveTo(t,e,n,s,r,o){return this.currentPath.bezierCurveTo(t,e,n,s,r,o),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t){function e(u){const E=[];for(let M=0,y=u.length;M<y;M++){const L=u[M],S=new qe;S.curves=L.curves,E.push(S)}return E}function n(u,E){const M=E.length;let y=!1;for(let L=M-1,S=0;S<M;L=S++){let R=E[L],P=E[S],v=P.x-R.x,b=P.y-R.y;if(Math.abs(b)>Number.EPSILON){if(b<0&&(R=E[S],v=-v,P=E[L],b=-b),u.y<R.y||u.y>P.y)continue;if(u.y===R.y){if(u.x===R.x)return!0}else{const N=b*(u.x-R.x)-v*(u.y-R.y);if(N===0)return!0;if(N<0)continue;y=!y}}else{if(u.y!==R.y)continue;if(P.x<=u.x&&u.x<=R.x||R.x<=u.x&&u.x<=P.x)return!0}}return y}const s=Wn.isClockWise,r=this.subPaths;if(r.length===0)return[];let o,a,c;const l=[];if(r.length===1)return a=r[0],c=new qe,c.curves=a.curves,l.push(c),l;let h=!s(r[0].getPoints());h=t?!h:h;const f=[],p=[];let d=[],x=0,g;p[x]=void 0,d[x]=[];for(let u=0,E=r.length;u<E;u++)a=r[u],g=a.getPoints(),o=s(g),o=t?!o:o,o?(!h&&p[x]&&x++,p[x]={s:new qe,p:g},p[x].s.curves=a.curves,h&&x++,d[x]=[]):d[x].push({h:a,p:g[0]});if(!p[0])return e(r);if(p.length>1){let u=!1,E=0;for(let M=0,y=p.length;M<y;M++)f[M]=[];for(let M=0,y=p.length;M<y;M++){const L=d[M];for(let S=0;S<L.length;S++){const R=L[S];let P=!0;for(let v=0;v<p.length;v++)n(R.p,p[v].p)&&(M!==v&&E++,P?(P=!1,f[v].push(R)):u=!0);P&&f[M].push(R)}}E>0&&u===!1&&(d=f)}let m;for(let u=0,E=p.length;u<E;u++){c=p[u].s,l.push(c),m=d[u];for(let M=0,y=m.length;M<y;M++)c.holes.push(m[M].h)}return l}}class _h extends Zi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function rc(i,t,e,n){const s=If(n);switch(e){case Vc:return i*t;case Wa:return i*t/s.components*s.byteLength;case Xa:return i*t/s.components*s.byteLength;case Wc:return i*t*2/s.components*s.byteLength;case Ya:return i*t*2/s.components*s.byteLength;case Gc:return i*t*3/s.components*s.byteLength;case Dn:return i*t*4/s.components*s.byteLength;case Za:return i*t*4/s.components*s.byteLength;case Gr:case Wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xr:case Yr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case la:case ha:return Math.max(i,16)*Math.max(t,8)/4;case aa:case ca:return Math.max(i,8)*Math.max(t,8)/2;case ua:case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ma:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ga:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case xa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case _a:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case va:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ya:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ba:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ma:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Sa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case wa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ea:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ta:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Aa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ra:case Ca:case Pa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case La:case Ia:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Da:case qa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function If(i){switch(i){case Zn:case zc:return{byteLength:1,components:1};case tr:case Bc:case ur:return{byteLength:2,components:1};case Va:case Ga:return{byteLength:2,components:4};case Wi:case Ha:case Vn:return{byteLength:4,components:1};case kc:case Hc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ba}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ba);function vh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Df(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,f=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){const h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((d,x)=>d.start-x.start);let p=0;for(let d=1;d<f.length;d++){const x=f[p],g=f[d];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++p,f[p]=g)}f.length=p+1;for(let d=0,x=f.length;d<x;d++){const g=f[d];i.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var qf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Uf=`#ifdef USE_ALPHAHASH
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
#endif`,Nf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Of=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ff=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bf=`#ifdef USE_AOMAP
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
#endif`,kf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hf=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Vf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yf=`#ifdef USE_IRIDESCENCE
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
#endif`,Zf=`#ifdef USE_BUMPMAP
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
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,td=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ed=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,nd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,id=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,sd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,rd=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,od=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ad=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ld=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hd="gl_FragColor = linearToOutputTexel( gl_FragColor );",ud=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,dd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pd=`#ifdef USE_ENVMAP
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
#endif`,md=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,xd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_d=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bd=`#ifdef USE_GRADIENTMAP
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
}`,Md=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ed=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Td=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ad=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ld=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Id=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Dd=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,qd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ud=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Od=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vd=`#if defined( USE_POINTS_UV )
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
#endif`,Gd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jd=`#ifdef USE_MORPHTARGETS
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
#endif`,Kd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,$d=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Qd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,n1=`#ifdef USE_NORMALMAP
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
#endif`,i1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,s1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,r1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,l1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,c1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,u1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,d1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,p1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,m1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,g1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,x1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,_1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,v1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y1=`#ifdef USE_SKINNING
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
#endif`,b1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M1=`#ifdef USE_SKINNING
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
#endif`,S1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,E1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,T1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,A1=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,R1=`#ifdef USE_TRANSMISSION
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
#endif`,C1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const D1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,q1=`uniform sampler2D t2D;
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
}`,U1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z1=`#include <common>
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
}`,B1=`#if DEPTH_PACKING == 3200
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
}`,k1=`#define DISTANCE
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
}`,H1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,V1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W1=`uniform float scale;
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
}`,X1=`uniform vec3 diffuse;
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
}`,Y1=`#include <common>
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
}`,Z1=`uniform vec3 diffuse;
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
}`,j1=`#define LAMBERT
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
}`,K1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,J1=`#define MATCAP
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
}`,$1=`#define MATCAP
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
}`,Q1=`#define NORMAL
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
}`,tp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ep=`#define PHONG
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
}`,np=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ip=`#define STANDARD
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
}`,sp=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,rp=`#define TOON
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
}`,op=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ap=`uniform float size;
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
}`,lp=`uniform vec3 diffuse;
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
}`,cp=`#include <common>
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
}`,hp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,up=`uniform float rotation;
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
}`,fp=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:qf,alphahash_pars_fragment:Uf,alphamap_fragment:Nf,alphamap_pars_fragment:Of,alphatest_fragment:Ff,alphatest_pars_fragment:zf,aomap_fragment:Bf,aomap_pars_fragment:kf,batching_pars_vertex:Hf,batching_vertex:Vf,begin_vertex:Gf,beginnormal_vertex:Wf,bsdfs:Xf,iridescence_fragment:Yf,bumpmap_pars_fragment:Zf,clipping_planes_fragment:jf,clipping_planes_pars_fragment:Kf,clipping_planes_pars_vertex:Jf,clipping_planes_vertex:$f,color_fragment:Qf,color_pars_fragment:td,color_pars_vertex:ed,color_vertex:nd,common:id,cube_uv_reflection_fragment:sd,defaultnormal_vertex:rd,displacementmap_pars_vertex:od,displacementmap_vertex:ad,emissivemap_fragment:ld,emissivemap_pars_fragment:cd,colorspace_fragment:hd,colorspace_pars_fragment:ud,envmap_fragment:fd,envmap_common_pars_fragment:dd,envmap_pars_fragment:pd,envmap_pars_vertex:md,envmap_physical_pars_fragment:Td,envmap_vertex:gd,fog_vertex:xd,fog_pars_vertex:_d,fog_fragment:vd,fog_pars_fragment:yd,gradientmap_pars_fragment:bd,lightmap_pars_fragment:Md,lights_lambert_fragment:Sd,lights_lambert_pars_fragment:wd,lights_pars_begin:Ed,lights_toon_fragment:Ad,lights_toon_pars_fragment:Rd,lights_phong_fragment:Cd,lights_phong_pars_fragment:Pd,lights_physical_fragment:Ld,lights_physical_pars_fragment:Id,lights_fragment_begin:Dd,lights_fragment_maps:qd,lights_fragment_end:Ud,logdepthbuf_fragment:Nd,logdepthbuf_pars_fragment:Od,logdepthbuf_pars_vertex:Fd,logdepthbuf_vertex:zd,map_fragment:Bd,map_pars_fragment:kd,map_particle_fragment:Hd,map_particle_pars_fragment:Vd,metalnessmap_fragment:Gd,metalnessmap_pars_fragment:Wd,morphinstance_vertex:Xd,morphcolor_vertex:Yd,morphnormal_vertex:Zd,morphtarget_pars_vertex:jd,morphtarget_vertex:Kd,normal_fragment_begin:Jd,normal_fragment_maps:$d,normal_pars_fragment:Qd,normal_pars_vertex:t1,normal_vertex:e1,normalmap_pars_fragment:n1,clearcoat_normal_fragment_begin:i1,clearcoat_normal_fragment_maps:s1,clearcoat_pars_fragment:r1,iridescence_pars_fragment:o1,opaque_fragment:a1,packing:l1,premultiplied_alpha_fragment:c1,project_vertex:h1,dithering_fragment:u1,dithering_pars_fragment:f1,roughnessmap_fragment:d1,roughnessmap_pars_fragment:p1,shadowmap_pars_fragment:m1,shadowmap_pars_vertex:g1,shadowmap_vertex:x1,shadowmask_pars_fragment:_1,skinbase_vertex:v1,skinning_pars_vertex:y1,skinning_vertex:b1,skinnormal_vertex:M1,specularmap_fragment:S1,specularmap_pars_fragment:w1,tonemapping_fragment:E1,tonemapping_pars_fragment:T1,transmission_fragment:A1,transmission_pars_fragment:R1,uv_pars_fragment:C1,uv_pars_vertex:P1,uv_vertex:L1,worldpos_vertex:I1,background_vert:D1,background_frag:q1,backgroundCube_vert:U1,backgroundCube_frag:N1,cube_vert:O1,cube_frag:F1,depth_vert:z1,depth_frag:B1,distanceRGBA_vert:k1,distanceRGBA_frag:H1,equirect_vert:V1,equirect_frag:G1,linedashed_vert:W1,linedashed_frag:X1,meshbasic_vert:Y1,meshbasic_frag:Z1,meshlambert_vert:j1,meshlambert_frag:K1,meshmatcap_vert:J1,meshmatcap_frag:$1,meshnormal_vert:Q1,meshnormal_frag:tp,meshphong_vert:ep,meshphong_frag:np,meshphysical_vert:ip,meshphysical_frag:sp,meshtoon_vert:rp,meshtoon_frag:op,points_vert:ap,points_frag:lp,shadow_vert:cp,shadow_frag:hp,sprite_vert:up,sprite_frag:fp},zt={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},Bn={basic:{uniforms:tn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:tn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new he(0)}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:tn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:tn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:tn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new he(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:tn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:tn([zt.points,zt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:tn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:tn([zt.common,zt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:tn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:tn([zt.sprite,zt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distanceRGBA:{uniforms:tn([zt.common,zt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distanceRGBA_vert,fragmentShader:ue.distanceRGBA_frag},shadow:{uniforms:tn([zt.lights,zt.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Bn.physical={uniforms:tn([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};const Br={r:0,b:0,g:0},Ui=new Rn,dp=new ge;function pp(i,t,e,n,s,r,o){const a=new he(0);let c=r===!0?0:1,l,h,f=null,p=0,d=null;function x(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?e:t).get(y)),y}function g(M){let y=!1;const L=x(M);L===null?u(a,c):L&&L.isColor&&(u(L,1),y=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,y){const L=x(y);L&&(L.isCubeTexture||L.mapping===no)?(h===void 0&&(h=new fe(new Jn(1,1,1),new Ti({name:"BackgroundCubeMaterial",uniforms:Ls(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ui.copy(y.backgroundRotation),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),h.material.uniforms.envMap.value=L,h.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(dp.makeRotationFromEuler(Ui)),h.material.toneMapped=_e.getTransfer(L.colorSpace)!==Se,(f!==L||p!==L.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=L,p=L.version,d=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):L&&L.isTexture&&(l===void 0&&(l=new fe(new On(2,2),new Ti({name:"BackgroundMaterial",uniforms:Ls(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=L,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=_e.getTransfer(L.colorSpace)!==Se,L.matrixAutoUpdate===!0&&L.updateMatrix(),l.material.uniforms.uvTransform.value.copy(L.matrix),(f!==L||p!==L.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=L,p=L.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function u(M,y){M.getRGB(Br,th(i)),n.buffers.color.setClear(Br.r,Br.g,Br.b,y,o)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),c=y,u(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,u(a,c)},render:g,addToRenderList:m,dispose:E}}function mp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null);let r=s,o=!1;function a(b,N,k,H,rt){let $=!1;const ot=f(H,k,N);r!==ot&&(r=ot,l(r.object)),$=d(b,H,k,rt),$&&x(b,H,k,rt),rt!==null&&t.update(rt,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,y(b,N,k,H),rt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(rt).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function f(b,N,k){const H=k.wireframe===!0;let rt=n[b.id];rt===void 0&&(rt={},n[b.id]=rt);let $=rt[N.id];$===void 0&&($={},rt[N.id]=$);let ot=$[H];return ot===void 0&&(ot=p(c()),$[H]=ot),ot}function p(b){const N=[],k=[],H=[];for(let rt=0;rt<e;rt++)N[rt]=0,k[rt]=0,H[rt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:k,attributeDivisors:H,object:b,attributes:{},index:null}}function d(b,N,k,H){const rt=r.attributes,$=N.attributes;let ot=0;const dt=k.getAttributes();for(const it in dt)if(dt[it].location>=0){const At=rt[it];let z=$[it];if(z===void 0&&(it==="instanceMatrix"&&b.instanceMatrix&&(z=b.instanceMatrix),it==="instanceColor"&&b.instanceColor&&(z=b.instanceColor)),At===void 0||At.attribute!==z||z&&At.data!==z.data)return!0;ot++}return r.attributesNum!==ot||r.index!==H}function x(b,N,k,H){const rt={},$=N.attributes;let ot=0;const dt=k.getAttributes();for(const it in dt)if(dt[it].location>=0){let At=$[it];At===void 0&&(it==="instanceMatrix"&&b.instanceMatrix&&(At=b.instanceMatrix),it==="instanceColor"&&b.instanceColor&&(At=b.instanceColor));const z={};z.attribute=At,At&&At.data&&(z.data=At.data),rt[it]=z,ot++}r.attributes=rt,r.attributesNum=ot,r.index=H}function g(){const b=r.newAttributes;for(let N=0,k=b.length;N<k;N++)b[N]=0}function m(b){u(b,0)}function u(b,N){const k=r.newAttributes,H=r.enabledAttributes,rt=r.attributeDivisors;k[b]=1,H[b]===0&&(i.enableVertexAttribArray(b),H[b]=1),rt[b]!==N&&(i.vertexAttribDivisor(b,N),rt[b]=N)}function E(){const b=r.newAttributes,N=r.enabledAttributes;for(let k=0,H=N.length;k<H;k++)N[k]!==b[k]&&(i.disableVertexAttribArray(k),N[k]=0)}function M(b,N,k,H,rt,$,ot){ot===!0?i.vertexAttribIPointer(b,N,k,rt,$):i.vertexAttribPointer(b,N,k,H,rt,$)}function y(b,N,k,H){g();const rt=H.attributes,$=k.getAttributes(),ot=N.defaultAttributeValues;for(const dt in $){const it=$[dt];if(it.location>=0){let Mt=rt[dt];if(Mt===void 0&&(dt==="instanceMatrix"&&b.instanceMatrix&&(Mt=b.instanceMatrix),dt==="instanceColor"&&b.instanceColor&&(Mt=b.instanceColor)),Mt!==void 0){const At=Mt.normalized,z=Mt.itemSize,W=t.get(Mt);if(W===void 0)continue;const C=W.buffer,K=W.type,F=W.bytesPerElement,q=K===i.INT||K===i.UNSIGNED_INT||Mt.gpuType===Ha;if(Mt.isInterleavedBufferAttribute){const w=Mt.data,U=w.stride,j=Mt.offset;if(w.isInstancedInterleavedBuffer){for(let ut=0;ut<it.locationSize;ut++)u(it.location+ut,w.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=w.meshPerAttribute*w.count)}else for(let ut=0;ut<it.locationSize;ut++)m(it.location+ut);i.bindBuffer(i.ARRAY_BUFFER,C);for(let ut=0;ut<it.locationSize;ut++)M(it.location+ut,z/it.locationSize,K,At,U*F,(j+z/it.locationSize*ut)*F,q)}else{if(Mt.isInstancedBufferAttribute){for(let w=0;w<it.locationSize;w++)u(it.location+w,Mt.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let w=0;w<it.locationSize;w++)m(it.location+w);i.bindBuffer(i.ARRAY_BUFFER,C);for(let w=0;w<it.locationSize;w++)M(it.location+w,z/it.locationSize,K,At,z*F,z/it.locationSize*w*F,q)}}else if(ot!==void 0){const At=ot[dt];if(At!==void 0)switch(At.length){case 2:i.vertexAttrib2fv(it.location,At);break;case 3:i.vertexAttrib3fv(it.location,At);break;case 4:i.vertexAttrib4fv(it.location,At);break;default:i.vertexAttrib1fv(it.location,At)}}}}E()}function L(){P();for(const b in n){const N=n[b];for(const k in N){const H=N[k];for(const rt in H)h(H[rt].object),delete H[rt];delete N[k]}delete n[b]}}function S(b){if(n[b.id]===void 0)return;const N=n[b.id];for(const k in N){const H=N[k];for(const rt in H)h(H[rt].object),delete H[rt];delete N[k]}delete n[b.id]}function R(b){for(const N in n){const k=n[N];if(k[b.id]===void 0)continue;const H=k[b.id];for(const rt in H)h(H[rt].object),delete H[rt];delete k[b.id]}}function P(){v(),o=!0,r!==s&&(r=s,l(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:v,dispose:L,releaseStatesOfGeometry:S,releaseStatesOfProgram:R,initAttributes:g,enableAttribute:m,disableUnusedAttributes:E}}function gp(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let d=0;for(let x=0;x<f;x++)d+=h[x];e.update(d,n,1)}function c(l,h,f,p){if(f===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<l.length;x++)o(l[x],h[x],p[x]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,p,0,f);let x=0;for(let g=0;g<f;g++)x+=h[g]*p[g];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function xp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Dn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const P=R===ur&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Zn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Vn&&!P)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=x>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:E,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:L,maxSamples:S}}function _p(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new yi,a=new ce,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){const d=f.length!==0||p||n!==0||s;return s=p,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,d){const x=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,u=i.get(f);if(!s||x===null||x.length===0||r&&!m)r?h(null):l();else{const E=r?0:n,M=E*4;let y=u.clippingState||null;c.value=y,y=h(x,p,M,d);for(let L=0;L!==M;++L)y[L]=e[L];u.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,p,d,x){const g=f!==null?f.length:0;let m=null;if(g!==0){if(m=c.value,x!==!0||m===null){const u=d+g*4,E=p.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<u)&&(m=new Float32Array(u));for(let M=0,y=d;M!==g;++M,y+=4)o.copy(f[M]).applyMatrix4(E,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function vp(i){let t=new WeakMap;function e(o,a){return a===ia?o.mapping=Rs:a===sa&&(o.mapping=Cs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ia||a===sa)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Pu(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Ms=4,oc=[.125,.215,.35,.446,.526,.582],Bi=20,Bo=new xh,ac=new he;let ko=null,Ho=0,Vo=0,Go=!1;const Fi=(1+Math.sqrt(5))/2,xs=1/Fi,lc=[new V(-Fi,xs,0),new V(Fi,xs,0),new V(-xs,0,Fi),new V(xs,0,Fi),new V(0,Fi,-xs),new V(0,Fi,xs),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],yp=new V;class Fa{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=yp}=r;ko=this._renderer.getRenderTarget(),Ho=this._renderer.getActiveCubeFace(),Vo=this._renderer.getActiveMipmapLevel(),Go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ko,Ho,Vo),this._renderer.xr.enabled=Go,t.scissorTest=!1,kr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Rs||t.mapping===Cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ko=this._renderer.getRenderTarget(),Ho=this._renderer.getActiveCubeFace(),Vo=this._renderer.getActiveMipmapLevel(),Go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Hn,minFilter:Hn,generateMipmaps:!1,type:ur,format:Dn,colorSpace:Ps,depthBuffer:!1},s=cc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bp(r)),this._blurMaterial=Mp(r,t,e)}return s}_compileMaterial(t){const e=new fe(this._lodPlanes[0],t);this._renderer.compile(e,Bo)}_sceneToCubeUV(t,e,n,s,r){const c=new pn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,d=f.toneMapping;f.getClearColor(ac),f.toneMapping=Si,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const g=new gn({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),m=new fe(new Jn,g);let u=!1;const E=t.background;E?E.isColor&&(g.color.copy(E),t.background=null,u=!0):(g.color.copy(ac),u=!0);for(let M=0;M<6;M++){const y=M%3;y===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[M],r.y,r.z)):y===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[M]));const L=this._cubeSize;kr(s,y*L,M>2?L:0,L,L),f.setRenderTarget(s),u&&f.render(m,c),f.render(t,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=d,f.autoClear=p,t.background=E}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Rs||t.mapping===Cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=uc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new fe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;kr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Bo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=lc[(s-r-1)%lc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new fe(this._lodPlanes[s],l),p=l.uniforms,d=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Bi-1),g=r/x,m=isFinite(r)?1+Math.floor(h*g):Bi;m>Bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Bi}`);const u=[];let E=0;for(let R=0;R<Bi;++R){const P=R/g,v=Math.exp(-P*P/2);u.push(v),R===0?E+=v:R<m&&(E+=2*v)}for(let R=0;R<u.length;R++)u[R]=u[R]/E;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=u,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:M}=this;p.dTheta.value=x,p.mipInt.value=M-n;const y=this._sizeLods[s],L=3*y*(s>M-Ms?s-M+Ms:0),S=4*(this._cubeSize-y);kr(e,L,S,3*y,2*y),c.setRenderTarget(e),c.render(f,Bo)}}function bp(i){const t=[],e=[],n=[];let s=i;const r=i-Ms+1+oc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Ms?c=oc[o-i+Ms-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,f=1+l,p=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,x=6,g=3,m=2,u=1,E=new Float32Array(g*x*d),M=new Float32Array(m*x*d),y=new Float32Array(u*x*d);for(let S=0;S<d;S++){const R=S%3*2/3-1,P=S>2?0:-1,v=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];E.set(v,g*x*S),M.set(p,m*x*S);const b=[S,S,S,S,S,S];y.set(b,u*x*S)}const L=new Ce;L.setAttribute("position",new An(E,g)),L.setAttribute("uv",new An(M,m)),L.setAttribute("faceIndex",new An(y,u)),t.push(L),s>Ms&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function cc(i,t,e){const n=new Xi(i,t,e);return n.texture.mapping=no,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function kr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Mp(i,t,e){const n=new Float32Array(Bi),s=new V(0,1,0);return new Ti({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function hc(){return new Ti({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function uc(){return new Ti({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function cl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Sp(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===ia||c===sa,h=c===Rs||c===Cs;if(l||h){let f=t.get(a);const p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Fa(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Fa(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function wp(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&rr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ep(i,t,e,n){const s={},r=new WeakMap;function o(f){const p=f.target;p.index!==null&&t.remove(p.index);for(const x in p.attributes)t.remove(p.attributes[x]);p.removeEventListener("dispose",o),delete s[p.id];const d=r.get(p);d&&(t.remove(d),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(f,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function c(f){const p=f.attributes;for(const d in p)t.update(p[d],i.ARRAY_BUFFER)}function l(f){const p=[],d=f.index,x=f.attributes.position;let g=0;if(d!==null){const E=d.array;g=d.version;for(let M=0,y=E.length;M<y;M+=3){const L=E[M+0],S=E[M+1],R=E[M+2];p.push(L,S,S,R,R,L)}}else if(x!==void 0){const E=x.array;g=x.version;for(let M=0,y=E.length/3-1;M<y;M+=3){const L=M+0,S=M+1,R=M+2;p.push(L,S,S,R,R,L)}}else return;const m=new(Yc(p)?Qc:$c)(p,1);m.version=g;const u=r.get(f);u&&t.remove(u),r.set(f,m)}function h(f){const p=r.get(f);if(p){const d=f.index;d!==null&&p.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function Tp(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,d){i.drawElements(n,d,r,p*o),e.update(d,n,1)}function l(p,d,x){x!==0&&(i.drawElementsInstanced(n,d,r,p*o,x),e.update(d,n,x))}function h(p,d,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,x);let m=0;for(let u=0;u<x;u++)m+=d[u];e.update(m,n,1)}function f(p,d,x,g){if(x===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<p.length;u++)l(p[u]/o,d[u],g[u]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,p,0,g,0,x);let u=0;for(let E=0;E<x;E++)u+=d[E]*g[E];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Ap(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Rp(i,t,e){const n=new WeakMap,s=new Te;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let p=n.get(a);if(p===void 0||p.count!==f){let b=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",b)};var d=b;p!==void 0&&p.texture.dispose();const x=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],E=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let y=0;x===!0&&(y=1),g===!0&&(y=2),m===!0&&(y=3);let L=a.attributes.position.count*y,S=1;L>t.maxTextureSize&&(S=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const R=new Float32Array(L*S*4*f),P=new Zc(R,L,S,f);P.type=Vn,P.needsUpdate=!0;const v=y*4;for(let N=0;N<f;N++){const k=u[N],H=E[N],rt=M[N],$=L*S*4*N;for(let ot=0;ot<k.count;ot++){const dt=ot*v;x===!0&&(s.fromBufferAttribute(k,ot),R[$+dt+0]=s.x,R[$+dt+1]=s.y,R[$+dt+2]=s.z,R[$+dt+3]=0),g===!0&&(s.fromBufferAttribute(H,ot),R[$+dt+4]=s.x,R[$+dt+5]=s.y,R[$+dt+6]=s.z,R[$+dt+7]=0),m===!0&&(s.fromBufferAttribute(rt,ot),R[$+dt+8]=s.x,R[$+dt+9]=s.y,R[$+dt+10]=s.z,R[$+dt+11]=rt.itemSize===4?s.w:1)}}p={count:f,texture:P,size:new Et(L,S)},n.set(a,p),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let x=0;for(let m=0;m<l.length;m++)x+=l[m];const g=a.morphTargetsRelative?1:1-x;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Cp(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return f}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const yh=new Je,fc=new oh(1,1),bh=new Zc,Mh=new du,Sh=new nh,dc=[],pc=[],mc=new Float32Array(16),gc=new Float32Array(9),xc=new Float32Array(4);function Ds(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=dc[s];if(r===void 0&&(r=new Float32Array(s),dc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function He(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ro(i,t){let e=pc[t];e===void 0&&(e=new Int32Array(t),pc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Pp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Lp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2fv(this.addr,t),Ve(e,t)}}function Ip(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;i.uniform3fv(this.addr,t),Ve(e,t)}}function Dp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4fv(this.addr,t),Ve(e,t)}}function qp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;xc.set(n),i.uniformMatrix2fv(this.addr,!1,xc),Ve(e,n)}}function Up(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;gc.set(n),i.uniformMatrix3fv(this.addr,!1,gc),Ve(e,n)}}function Np(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;mc.set(n),i.uniformMatrix4fv(this.addr,!1,mc),Ve(e,n)}}function Op(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Fp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2iv(this.addr,t),Ve(e,t)}}function zp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3iv(this.addr,t),Ve(e,t)}}function Bp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4iv(this.addr,t),Ve(e,t)}}function kp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Hp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2uiv(this.addr,t),Ve(e,t)}}function Vp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3uiv(this.addr,t),Ve(e,t)}}function Gp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4uiv(this.addr,t),Ve(e,t)}}function Wp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(fc.compareFunction=Xc,r=fc):r=yh,e.setTexture2D(t||r,s)}function Xp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Mh,s)}function Yp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Sh,s)}function Zp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||bh,s)}function jp(i){switch(i){case 5126:return Pp;case 35664:return Lp;case 35665:return Ip;case 35666:return Dp;case 35674:return qp;case 35675:return Up;case 35676:return Np;case 5124:case 35670:return Op;case 35667:case 35671:return Fp;case 35668:case 35672:return zp;case 35669:case 35673:return Bp;case 5125:return kp;case 36294:return Hp;case 36295:return Vp;case 36296:return Gp;case 35678:case 36198:case 36298:case 36306:case 35682:return Wp;case 35679:case 36299:case 36307:return Xp;case 35680:case 36300:case 36308:case 36293:return Yp;case 36289:case 36303:case 36311:case 36292:return Zp}}function Kp(i,t){i.uniform1fv(this.addr,t)}function Jp(i,t){const e=Ds(t,this.size,2);i.uniform2fv(this.addr,e)}function $p(i,t){const e=Ds(t,this.size,3);i.uniform3fv(this.addr,e)}function Qp(i,t){const e=Ds(t,this.size,4);i.uniform4fv(this.addr,e)}function t2(i,t){const e=Ds(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function e2(i,t){const e=Ds(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function n2(i,t){const e=Ds(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function i2(i,t){i.uniform1iv(this.addr,t)}function s2(i,t){i.uniform2iv(this.addr,t)}function r2(i,t){i.uniform3iv(this.addr,t)}function o2(i,t){i.uniform4iv(this.addr,t)}function a2(i,t){i.uniform1uiv(this.addr,t)}function l2(i,t){i.uniform2uiv(this.addr,t)}function c2(i,t){i.uniform3uiv(this.addr,t)}function h2(i,t){i.uniform4uiv(this.addr,t)}function u2(i,t,e){const n=this.cache,s=t.length,r=ro(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||yh,r[o])}function f2(i,t,e){const n=this.cache,s=t.length,r=ro(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Mh,r[o])}function d2(i,t,e){const n=this.cache,s=t.length,r=ro(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Sh,r[o])}function p2(i,t,e){const n=this.cache,s=t.length,r=ro(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||bh,r[o])}function m2(i){switch(i){case 5126:return Kp;case 35664:return Jp;case 35665:return $p;case 35666:return Qp;case 35674:return t2;case 35675:return e2;case 35676:return n2;case 5124:case 35670:return i2;case 35667:case 35671:return s2;case 35668:case 35672:return r2;case 35669:case 35673:return o2;case 5125:return a2;case 36294:return l2;case 36295:return c2;case 36296:return h2;case 35678:case 36198:case 36298:case 36306:case 35682:return u2;case 35679:case 36299:case 36307:return f2;case 35680:case 36300:case 36308:case 36293:return d2;case 36289:case 36303:case 36311:case 36292:return p2}}class g2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=jp(e.type)}}class x2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=m2(e.type)}}class _2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Wo=/(\w+)(\])?(\[|\.)?/g;function _c(i,t){i.seq.push(t),i.map[t.id]=t}function v2(i,t,e){const n=i.name,s=n.length;for(Wo.lastIndex=0;;){const r=Wo.exec(n),o=Wo.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){_c(e,l===void 0?new g2(a,i,t):new x2(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new _2(a),_c(e,f)),e=f}}}class Zr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);v2(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function vc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const y2=37297;let b2=0;function M2(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const yc=new ce;function S2(i){_e._getMatrix(yc,_e.workingColorSpace,i);const t=`mat3( ${yc.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(i)){case Kr:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function bc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+M2(i.getShaderSource(t),a)}else return r}function w2(i,t){const e=S2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function E2(i,t){let e;switch(t){case A0:e="Linear";break;case R0:e="Reinhard";break;case C0:e="Cineon";break;case P0:e="ACESFilmic";break;case I0:e="AgX";break;case Oc:e="Neutral";break;case L0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Hr=new V;function T2(){_e.getLuminanceCoefficients(Hr);const i=Hr.x.toFixed(4),t=Hr.y.toFixed(4),e=Hr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zs).join(`
`)}function R2(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function C2(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Zs(i){return i!==""}function Mc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Sc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const P2=/^[ \t]*#include +<([\w\d./]+)>/gm;function za(i){return i.replace(P2,I2)}const L2=new Map;function I2(i,t){let e=ue[t];if(e===void 0){const n=L2.get(t);if(n!==void 0)e=ue[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return za(e)}const D2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wc(i){return i.replace(D2,q2)}function q2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ec(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function U2(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Uc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Nc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===oi&&(t="SHADOWMAP_TYPE_VSM"),t}function N2(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Rs:case Cs:t="ENVMAP_TYPE_CUBE";break;case no:t="ENVMAP_TYPE_CUBE_UV";break}return t}function O2(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Cs&&(t="ENVMAP_MODE_REFRACTION"),t}function F2(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ka:t="ENVMAP_BLENDING_MULTIPLY";break;case E0:t="ENVMAP_BLENDING_MIX";break;case T0:t="ENVMAP_BLENDING_ADD";break}return t}function z2(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function B2(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=U2(e),l=N2(e),h=O2(e),f=F2(e),p=z2(e),d=A2(e),x=R2(r),g=s.createProgram();let m,u,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Zs).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Zs).join(`
`),u.length>0&&(u+=`
`)):(m=[Ec(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zs).join(`
`),u=[Ec(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Si?"#define TONE_MAPPING":"",e.toneMapping!==Si?ue.tonemapping_pars_fragment:"",e.toneMapping!==Si?E2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,w2("linearToOutputTexel",e.outputColorSpace),T2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zs).join(`
`)),o=za(o),o=Mc(o,e),o=Sc(o,e),a=za(a),a=Mc(a,e),a=Sc(a,e),o=wc(o),a=wc(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===Tl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Tl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const M=E+m+o,y=E+u+a,L=vc(s,s.VERTEX_SHADER,M),S=vc(s,s.FRAGMENT_SHADER,y);s.attachShader(g,L),s.attachShader(g,S),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function R(N){if(i.debug.checkShaderErrors){const k=s.getProgramInfoLog(g)||"",H=s.getShaderInfoLog(L)||"",rt=s.getShaderInfoLog(S)||"",$=k.trim(),ot=H.trim(),dt=rt.trim();let it=!0,Mt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(it=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,L,S);else{const At=bc(s,L,"vertex"),z=bc(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+$+`
`+At+`
`+z)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(ot===""||dt==="")&&(Mt=!1);Mt&&(N.diagnostics={runnable:it,programLog:$,vertexShader:{log:ot,prefix:m},fragmentShader:{log:dt,prefix:u}})}s.deleteShader(L),s.deleteShader(S),P=new Zr(s,g),v=C2(s,g)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let v;this.getAttributes=function(){return v===void 0&&R(this),v};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(g,y2)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=b2++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=L,this.fragmentShader=S,this}let k2=0;class H2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new V2(t),e.set(t,n)),n}}class V2{constructor(t){this.id=k2++,this.code=t,this.usedTimes=0}}function G2(i,t,e,n,s,r,o){const a=new Kc,c=new H2,l=new Set,h=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures;let d=s.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,b,N,k,H){const rt=k.fog,$=H.geometry,ot=v.isMeshStandardMaterial?k.environment:null,dt=(v.isMeshStandardMaterial?e:t).get(v.envMap||ot),it=dt&&dt.mapping===no?dt.image.height:null,Mt=x[v.type];v.precision!==null&&(d=s.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));const At=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,z=At!==void 0?At.length:0;let W=0;$.morphAttributes.position!==void 0&&(W=1),$.morphAttributes.normal!==void 0&&(W=2),$.morphAttributes.color!==void 0&&(W=3);let C,K,F,q;if(Mt){const jt=Bn[Mt];C=jt.vertexShader,K=jt.fragmentShader}else C=v.vertexShader,K=v.fragmentShader,c.update(v),F=c.getVertexShaderID(v),q=c.getFragmentShaderID(v);const w=i.getRenderTarget(),U=i.state.buffers.depth.getReversed(),j=H.isInstancedMesh===!0,ut=H.isBatchedMesh===!0,St=!!v.map,O=!!v.matcap,T=!!dt,G=!!v.aoMap,X=!!v.lightMap,Y=!!v.bumpMap,Q=!!v.normalMap,ct=!!v.displacementMap,ft=!!v.emissiveMap,_t=!!v.metalnessMap,Ft=!!v.roughnessMap,Ut=v.anisotropy>0,D=v.clearcoat>0,A=v.dispersion>0,nt=v.iridescence>0,mt=v.sheen>0,wt=v.transmission>0,vt=Ut&&!!v.anisotropyMap,Ht=D&&!!v.clearcoatMap,It=D&&!!v.clearcoatNormalMap,Wt=D&&!!v.clearcoatRoughnessMap,Gt=nt&&!!v.iridescenceMap,Ct=nt&&!!v.iridescenceThicknessMap,Bt=mt&&!!v.sheenColorMap,Qt=mt&&!!v.sheenRoughnessMap,Zt=!!v.specularMap,Ot=!!v.specularColorMap,oe=!!v.specularIntensityMap,_=wt&&!!v.transmissionMap,B=wt&&!!v.thicknessMap,J=!!v.gradientMap,ht=!!v.alphaMap,et=v.alphaTest>0,at=!!v.alphaHash,Tt=!!v.extensions;let Pt=Si;v.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Pt=i.toneMapping);const qt={shaderID:Mt,shaderType:v.type,shaderName:v.name,vertexShader:C,fragmentShader:K,defines:v.defines,customVertexShaderID:F,customFragmentShaderID:q,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:ut,batchingColor:ut&&H._colorsTexture!==null,instancing:j,instancingColor:j&&H.instanceColor!==null,instancingMorph:j&&H.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:w===null?i.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Ps,alphaToCoverage:!!v.alphaToCoverage,map:St,matcap:O,envMap:T,envMapMode:T&&dt.mapping,envMapCubeUVHeight:it,aoMap:G,lightMap:X,bumpMap:Y,normalMap:Q,displacementMap:p&&ct,emissiveMap:ft,normalMapObjectSpace:Q&&v.normalMapType===N0,normalMapTangentSpace:Q&&v.normalMapType===ja,metalnessMap:_t,roughnessMap:Ft,anisotropy:Ut,anisotropyMap:vt,clearcoat:D,clearcoatMap:Ht,clearcoatNormalMap:It,clearcoatRoughnessMap:Wt,dispersion:A,iridescence:nt,iridescenceMap:Gt,iridescenceThicknessMap:Ct,sheen:mt,sheenColorMap:Bt,sheenRoughnessMap:Qt,specularMap:Zt,specularColorMap:Ot,specularIntensityMap:oe,transmission:wt,transmissionMap:_,thicknessMap:B,gradientMap:J,opaque:v.transparent===!1&&v.blending===ws&&v.alphaToCoverage===!1,alphaMap:ht,alphaTest:et,alphaHash:at,combine:v.combine,mapUv:St&&g(v.map.channel),aoMapUv:G&&g(v.aoMap.channel),lightMapUv:X&&g(v.lightMap.channel),bumpMapUv:Y&&g(v.bumpMap.channel),normalMapUv:Q&&g(v.normalMap.channel),displacementMapUv:ct&&g(v.displacementMap.channel),emissiveMapUv:ft&&g(v.emissiveMap.channel),metalnessMapUv:_t&&g(v.metalnessMap.channel),roughnessMapUv:Ft&&g(v.roughnessMap.channel),anisotropyMapUv:vt&&g(v.anisotropyMap.channel),clearcoatMapUv:Ht&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:It&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Wt&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Gt&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:Qt&&g(v.sheenRoughnessMap.channel),specularMapUv:Zt&&g(v.specularMap.channel),specularColorMapUv:Ot&&g(v.specularColorMap.channel),specularIntensityMapUv:oe&&g(v.specularIntensityMap.channel),transmissionMapUv:_&&g(v.transmissionMap.channel),thicknessMapUv:B&&g(v.thicknessMap.channel),alphaMapUv:ht&&g(v.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Q||Ut),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!$.attributes.uv&&(St||ht),fog:!!rt,useFog:v.fog===!0,fogExp2:!!rt&&rt.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:U,skinning:H.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:W,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:Pt,decodeVideoTexture:St&&v.map.isVideoTexture===!0&&_e.getTransfer(v.map.colorSpace)===Se,decodeVideoTextureEmissive:ft&&v.emissiveMap.isVideoTexture===!0&&_e.getTransfer(v.emissiveMap.colorSpace)===Se,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===De,flipSided:v.side===sn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Tt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&v.extensions.multiDraw===!0||ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return qt.vertexUv1s=l.has(1),qt.vertexUv2s=l.has(2),qt.vertexUv3s=l.has(3),l.clear(),qt}function u(v){const b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(const N in v.defines)b.push(N),b.push(v.defines[N]);return v.isRawShaderMaterial===!1&&(E(b,v),M(b,v),b.push(i.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function E(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function M(v,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),v.push(a.mask)}function y(v){const b=x[v.type];let N;if(b){const k=Bn[b];N=Tu.clone(k.uniforms)}else N=v.uniforms;return N}function L(v,b){let N;for(let k=0,H=h.length;k<H;k++){const rt=h[k];if(rt.cacheKey===b){N=rt,++N.usedTimes;break}}return N===void 0&&(N=new B2(i,b,v,r),h.push(N)),N}function S(v){if(--v.usedTimes===0){const b=h.indexOf(v);h[b]=h[h.length-1],h.pop(),v.destroy()}}function R(v){c.remove(v)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:y,acquireProgram:L,releaseProgram:S,releaseShaderCache:R,programs:h,dispose:P}}function W2(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function X2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Tc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ac(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,p,d,x,g,m){let u=i[t];return u===void 0?(u={id:f.id,object:f,geometry:p,material:d,groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},i[t]=u):(u.id=f.id,u.object=f,u.geometry=p,u.material=d,u.groupOrder=x,u.renderOrder=f.renderOrder,u.z=g,u.group=m),t++,u}function a(f,p,d,x,g,m){const u=o(f,p,d,x,g,m);d.transmission>0?n.push(u):d.transparent===!0?s.push(u):e.push(u)}function c(f,p,d,x,g,m){const u=o(f,p,d,x,g,m);d.transmission>0?n.unshift(u):d.transparent===!0?s.unshift(u):e.unshift(u)}function l(f,p){e.length>1&&e.sort(f||X2),n.length>1&&n.sort(p||Tc),s.length>1&&s.sort(p||Tc)}function h(){for(let f=t,p=i.length;f<p;f++){const d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Y2(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Ac,i.set(n,[o])):s>=r.length?(o=new Ac,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Z2(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new he};break;case"SpotLight":e={position:new V,direction:new V,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new he,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new he,groundColor:new he};break;case"RectAreaLight":e={color:new he,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function j2(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let K2=0;function J2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function $2(i){const t=new Z2,e=j2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new V);const s=new V,r=new ge,o=new ge;function a(l){let h=0,f=0,p=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let d=0,x=0,g=0,m=0,u=0,E=0,M=0,y=0,L=0,S=0,R=0;l.sort(J2);for(let v=0,b=l.length;v<b;v++){const N=l[v],k=N.color,H=N.intensity,rt=N.distance,$=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)h+=k.r*H,f+=k.g*H,p+=k.b*H;else if(N.isLightProbe){for(let ot=0;ot<9;ot++)n.probe[ot].addScaledVector(N.sh.coefficients[ot],H);R++}else if(N.isDirectionalLight){const ot=t.get(N);if(ot.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const dt=N.shadow,it=e.get(N);it.shadowIntensity=dt.intensity,it.shadowBias=dt.bias,it.shadowNormalBias=dt.normalBias,it.shadowRadius=dt.radius,it.shadowMapSize=dt.mapSize,n.directionalShadow[d]=it,n.directionalShadowMap[d]=$,n.directionalShadowMatrix[d]=N.shadow.matrix,E++}n.directional[d]=ot,d++}else if(N.isSpotLight){const ot=t.get(N);ot.position.setFromMatrixPosition(N.matrixWorld),ot.color.copy(k).multiplyScalar(H),ot.distance=rt,ot.coneCos=Math.cos(N.angle),ot.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),ot.decay=N.decay,n.spot[g]=ot;const dt=N.shadow;if(N.map&&(n.spotLightMap[L]=N.map,L++,dt.updateMatrices(N),N.castShadow&&S++),n.spotLightMatrix[g]=dt.matrix,N.castShadow){const it=e.get(N);it.shadowIntensity=dt.intensity,it.shadowBias=dt.bias,it.shadowNormalBias=dt.normalBias,it.shadowRadius=dt.radius,it.shadowMapSize=dt.mapSize,n.spotShadow[g]=it,n.spotShadowMap[g]=$,y++}g++}else if(N.isRectAreaLight){const ot=t.get(N);ot.color.copy(k).multiplyScalar(H),ot.halfWidth.set(N.width*.5,0,0),ot.halfHeight.set(0,N.height*.5,0),n.rectArea[m]=ot,m++}else if(N.isPointLight){const ot=t.get(N);if(ot.color.copy(N.color).multiplyScalar(N.intensity),ot.distance=N.distance,ot.decay=N.decay,N.castShadow){const dt=N.shadow,it=e.get(N);it.shadowIntensity=dt.intensity,it.shadowBias=dt.bias,it.shadowNormalBias=dt.normalBias,it.shadowRadius=dt.radius,it.shadowMapSize=dt.mapSize,it.shadowCameraNear=dt.camera.near,it.shadowCameraFar=dt.camera.far,n.pointShadow[x]=it,n.pointShadowMap[x]=$,n.pointShadowMatrix[x]=N.shadow.matrix,M++}n.point[x]=ot,x++}else if(N.isHemisphereLight){const ot=t.get(N);ot.skyColor.copy(N.color).multiplyScalar(H),ot.groundColor.copy(N.groundColor).multiplyScalar(H),n.hemi[u]=ot,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=zt.LTC_FLOAT_1,n.rectAreaLTC2=zt.LTC_FLOAT_2):(n.rectAreaLTC1=zt.LTC_HALF_1,n.rectAreaLTC2=zt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=p;const P=n.hash;(P.directionalLength!==d||P.pointLength!==x||P.spotLength!==g||P.rectAreaLength!==m||P.hemiLength!==u||P.numDirectionalShadows!==E||P.numPointShadows!==M||P.numSpotShadows!==y||P.numSpotMaps!==L||P.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=u,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+L-S,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=R,P.directionalLength=d,P.pointLength=x,P.spotLength=g,P.rectAreaLength=m,P.hemiLength=u,P.numDirectionalShadows=E,P.numPointShadows=M,P.numSpotShadows=y,P.numSpotMaps=L,P.numLightProbes=R,n.version=K2++)}function c(l,h){let f=0,p=0,d=0,x=0,g=0;const m=h.matrixWorldInverse;for(let u=0,E=l.length;u<E;u++){const M=l[u];if(M.isDirectionalLight){const y=n.directional[f];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(M.isSpotLight){const y=n.spot[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(M.isRectAreaLight){const y=n.rectArea[x];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){const y=n.point[p];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){const y=n.hemi[g];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:n}}function Rc(i){const t=new $2(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Q2(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Rc(i),t.set(s,[a])):r>=o.length?(a=new Rc(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const tm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,em=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function nm(i,t,e){let n=new tl;const s=new Et,r=new Et,o=new Te,a=new _f({depthPacking:U0}),c=new vf,l={},h=e.maxTextureSize,f={[Ei]:sn,[sn]:Ei,[De]:De},p=new Ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:tm,fragmentShader:em}),d=p.clone();d.defines.HORIZONTAL_PASS=1;const x=new Ce;x.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new fe(x,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uc;let u=this.type;this.render=function(S,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;const v=i.getRenderTarget(),b=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Mi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const H=u!==oi&&this.type===oi,rt=u===oi&&this.type!==oi;for(let $=0,ot=S.length;$<ot;$++){const dt=S[$],it=dt.shadow;if(it===void 0){console.warn("THREE.WebGLShadowMap:",dt,"has no shadow.");continue}if(it.autoUpdate===!1&&it.needsUpdate===!1)continue;s.copy(it.mapSize);const Mt=it.getFrameExtents();if(s.multiply(Mt),r.copy(it.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Mt.x),s.x=r.x*Mt.x,it.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Mt.y),s.y=r.y*Mt.y,it.mapSize.y=r.y)),it.map===null||H===!0||rt===!0){const z=this.type!==oi?{minFilter:mn,magFilter:mn}:{};it.map!==null&&it.map.dispose(),it.map=new Xi(s.x,s.y,z),it.map.texture.name=dt.name+".shadowMap",it.camera.updateProjectionMatrix()}i.setRenderTarget(it.map),i.clear();const At=it.getViewportCount();for(let z=0;z<At;z++){const W=it.getViewport(z);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),k.viewport(o),it.updateMatrices(dt,z),n=it.getFrustum(),y(R,P,it.camera,dt,this.type)}it.isPointLightShadow!==!0&&this.type===oi&&E(it,P),it.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(v,b,N)};function E(S,R){const P=t.update(g);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Xi(s.x,s.y)),p.uniforms.shadow_pass.value=S.map.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(R,null,P,p,g,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(R,null,P,d,g,null)}function M(S,R,P,v){let b=null;const N=P.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)b=N;else if(b=P.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const k=b.uuid,H=R.uuid;let rt=l[k];rt===void 0&&(rt={},l[k]=rt);let $=rt[H];$===void 0&&($=b.clone(),rt[H]=$,R.addEventListener("dispose",L)),b=$}if(b.visible=R.visible,b.wireframe=R.wireframe,v===oi?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:f[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const k=i.properties.get(b);k.light=P}return b}function y(S,R,P,v,b){if(S.visible===!1)return;if(S.layers.test(R.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===oi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,S.matrixWorld);const H=t.update(S),rt=S.material;if(Array.isArray(rt)){const $=H.groups;for(let ot=0,dt=$.length;ot<dt;ot++){const it=$[ot],Mt=rt[it.materialIndex];if(Mt&&Mt.visible){const At=M(S,Mt,v,b);S.onBeforeShadow(i,S,R,P,H,At,it),i.renderBufferDirect(P,null,H,At,S,it),S.onAfterShadow(i,S,R,P,H,At,it)}}}else if(rt.visible){const $=M(S,rt,v,b);S.onBeforeShadow(i,S,R,P,H,$,null),i.renderBufferDirect(P,null,H,$,S,null),S.onAfterShadow(i,S,R,P,H,$,null)}}const k=S.children;for(let H=0,rt=k.length;H<rt;H++)y(k[H],R,P,v,b)}function L(S){S.target.removeEventListener("dispose",L);for(const P in l){const v=l[P],b=S.target.uuid;b in v&&(v[b].dispose(),delete v[b])}}}const im={[Ko]:Jo,[$o]:ea,[Qo]:na,[As]:ta,[Jo]:Ko,[ea]:$o,[na]:Qo,[ta]:As};function sm(i,t){function e(){let _=!1;const B=new Te;let J=null;const ht=new Te(0,0,0,0);return{setMask:function(et){J!==et&&!_&&(i.colorMask(et,et,et,et),J=et)},setLocked:function(et){_=et},setClear:function(et,at,Tt,Pt,qt){qt===!0&&(et*=Pt,at*=Pt,Tt*=Pt),B.set(et,at,Tt,Pt),ht.equals(B)===!1&&(i.clearColor(et,at,Tt,Pt),ht.copy(B))},reset:function(){_=!1,J=null,ht.set(-1,0,0,0)}}}function n(){let _=!1,B=!1,J=null,ht=null,et=null;return{setReversed:function(at){if(B!==at){const Tt=t.get("EXT_clip_control");at?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT),B=at;const Pt=et;et=null,this.setClear(Pt)}},getReversed:function(){return B},setTest:function(at){at?w(i.DEPTH_TEST):U(i.DEPTH_TEST)},setMask:function(at){J!==at&&!_&&(i.depthMask(at),J=at)},setFunc:function(at){if(B&&(at=im[at]),ht!==at){switch(at){case Ko:i.depthFunc(i.NEVER);break;case Jo:i.depthFunc(i.ALWAYS);break;case $o:i.depthFunc(i.LESS);break;case As:i.depthFunc(i.LEQUAL);break;case Qo:i.depthFunc(i.EQUAL);break;case ta:i.depthFunc(i.GEQUAL);break;case ea:i.depthFunc(i.GREATER);break;case na:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=at}},setLocked:function(at){_=at},setClear:function(at){et!==at&&(B&&(at=1-at),i.clearDepth(at),et=at)},reset:function(){_=!1,J=null,ht=null,et=null,B=!1}}}function s(){let _=!1,B=null,J=null,ht=null,et=null,at=null,Tt=null,Pt=null,qt=null;return{setTest:function(jt){_||(jt?w(i.STENCIL_TEST):U(i.STENCIL_TEST))},setMask:function(jt){B!==jt&&!_&&(i.stencilMask(jt),B=jt)},setFunc:function(jt,se,ve){(J!==jt||ht!==se||et!==ve)&&(i.stencilFunc(jt,se,ve),J=jt,ht=se,et=ve)},setOp:function(jt,se,ve){(at!==jt||Tt!==se||Pt!==ve)&&(i.stencilOp(jt,se,ve),at=jt,Tt=se,Pt=ve)},setLocked:function(jt){_=jt},setClear:function(jt){qt!==jt&&(i.clearStencil(jt),qt=jt)},reset:function(){_=!1,B=null,J=null,ht=null,et=null,at=null,Tt=null,Pt=null,qt=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},f={},p=new WeakMap,d=[],x=null,g=!1,m=null,u=null,E=null,M=null,y=null,L=null,S=null,R=new he(0,0,0),P=0,v=!1,b=null,N=null,k=null,H=null,rt=null;const $=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ot=!1,dt=0;const it=i.getParameter(i.VERSION);it.indexOf("WebGL")!==-1?(dt=parseFloat(/^WebGL (\d)/.exec(it)[1]),ot=dt>=1):it.indexOf("OpenGL ES")!==-1&&(dt=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),ot=dt>=2);let Mt=null,At={};const z=i.getParameter(i.SCISSOR_BOX),W=i.getParameter(i.VIEWPORT),C=new Te().fromArray(z),K=new Te().fromArray(W);function F(_,B,J,ht){const et=new Uint8Array(4),at=i.createTexture();i.bindTexture(_,at),i.texParameteri(_,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(_,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Tt=0;Tt<J;Tt++)_===i.TEXTURE_3D||_===i.TEXTURE_2D_ARRAY?i.texImage3D(B,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,et):i.texImage2D(B+Tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,et);return at}const q={};q[i.TEXTURE_2D]=F(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=F(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=F(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=F(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),w(i.DEPTH_TEST),o.setFunc(As),Y(!1),Q(bl),w(i.CULL_FACE),G(Mi);function w(_){h[_]!==!0&&(i.enable(_),h[_]=!0)}function U(_){h[_]!==!1&&(i.disable(_),h[_]=!1)}function j(_,B){return f[_]!==B?(i.bindFramebuffer(_,B),f[_]=B,_===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=B),_===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=B),!0):!1}function ut(_,B){let J=d,ht=!1;if(_){J=p.get(B),J===void 0&&(J=[],p.set(B,J));const et=_.textures;if(J.length!==et.length||J[0]!==i.COLOR_ATTACHMENT0){for(let at=0,Tt=et.length;at<Tt;at++)J[at]=i.COLOR_ATTACHMENT0+at;J.length=et.length,ht=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,ht=!0);ht&&i.drawBuffers(J)}function St(_){return x!==_?(i.useProgram(_),x=_,!0):!1}const O={[zi]:i.FUNC_ADD,[l0]:i.FUNC_SUBTRACT,[c0]:i.FUNC_REVERSE_SUBTRACT};O[h0]=i.MIN,O[u0]=i.MAX;const T={[f0]:i.ZERO,[d0]:i.ONE,[p0]:i.SRC_COLOR,[Zo]:i.SRC_ALPHA,[y0]:i.SRC_ALPHA_SATURATE,[_0]:i.DST_COLOR,[g0]:i.DST_ALPHA,[m0]:i.ONE_MINUS_SRC_COLOR,[jo]:i.ONE_MINUS_SRC_ALPHA,[v0]:i.ONE_MINUS_DST_COLOR,[x0]:i.ONE_MINUS_DST_ALPHA,[b0]:i.CONSTANT_COLOR,[M0]:i.ONE_MINUS_CONSTANT_COLOR,[S0]:i.CONSTANT_ALPHA,[w0]:i.ONE_MINUS_CONSTANT_ALPHA};function G(_,B,J,ht,et,at,Tt,Pt,qt,jt){if(_===Mi){g===!0&&(U(i.BLEND),g=!1);return}if(g===!1&&(w(i.BLEND),g=!0),_!==a0){if(_!==m||jt!==v){if((u!==zi||y!==zi)&&(i.blendEquation(i.FUNC_ADD),u=zi,y=zi),jt)switch(_){case ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ml:i.blendFunc(i.ONE,i.ONE);break;case Sl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",_);break}else switch(_){case ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ml:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Sl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",_);break}E=null,M=null,L=null,S=null,R.set(0,0,0),P=0,m=_,v=jt}return}et=et||B,at=at||J,Tt=Tt||ht,(B!==u||et!==y)&&(i.blendEquationSeparate(O[B],O[et]),u=B,y=et),(J!==E||ht!==M||at!==L||Tt!==S)&&(i.blendFuncSeparate(T[J],T[ht],T[at],T[Tt]),E=J,M=ht,L=at,S=Tt),(Pt.equals(R)===!1||qt!==P)&&(i.blendColor(Pt.r,Pt.g,Pt.b,qt),R.copy(Pt),P=qt),m=_,v=!1}function X(_,B){_.side===De?U(i.CULL_FACE):w(i.CULL_FACE);let J=_.side===sn;B&&(J=!J),Y(J),_.blending===ws&&_.transparent===!1?G(Mi):G(_.blending,_.blendEquation,_.blendSrc,_.blendDst,_.blendEquationAlpha,_.blendSrcAlpha,_.blendDstAlpha,_.blendColor,_.blendAlpha,_.premultipliedAlpha),o.setFunc(_.depthFunc),o.setTest(_.depthTest),o.setMask(_.depthWrite),r.setMask(_.colorWrite);const ht=_.stencilWrite;a.setTest(ht),ht&&(a.setMask(_.stencilWriteMask),a.setFunc(_.stencilFunc,_.stencilRef,_.stencilFuncMask),a.setOp(_.stencilFail,_.stencilZFail,_.stencilZPass)),ft(_.polygonOffset,_.polygonOffsetFactor,_.polygonOffsetUnits),_.alphaToCoverage===!0?w(i.SAMPLE_ALPHA_TO_COVERAGE):U(i.SAMPLE_ALPHA_TO_COVERAGE)}function Y(_){b!==_&&(_?i.frontFace(i.CW):i.frontFace(i.CCW),b=_)}function Q(_){_!==r0?(w(i.CULL_FACE),_!==N&&(_===bl?i.cullFace(i.BACK):_===o0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):U(i.CULL_FACE),N=_}function ct(_){_!==k&&(ot&&i.lineWidth(_),k=_)}function ft(_,B,J){_?(w(i.POLYGON_OFFSET_FILL),(H!==B||rt!==J)&&(i.polygonOffset(B,J),H=B,rt=J)):U(i.POLYGON_OFFSET_FILL)}function _t(_){_?w(i.SCISSOR_TEST):U(i.SCISSOR_TEST)}function Ft(_){_===void 0&&(_=i.TEXTURE0+$-1),Mt!==_&&(i.activeTexture(_),Mt=_)}function Ut(_,B,J){J===void 0&&(Mt===null?J=i.TEXTURE0+$-1:J=Mt);let ht=At[J];ht===void 0&&(ht={type:void 0,texture:void 0},At[J]=ht),(ht.type!==_||ht.texture!==B)&&(Mt!==J&&(i.activeTexture(J),Mt=J),i.bindTexture(_,B||q[_]),ht.type=_,ht.texture=B)}function D(){const _=At[Mt];_!==void 0&&_.type!==void 0&&(i.bindTexture(_.type,null),_.type=void 0,_.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function nt(){try{i.compressedTexImage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function mt(){try{i.texSubImage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function wt(){try{i.texSubImage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function vt(){try{i.compressedTexSubImage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function Ht(){try{i.compressedTexSubImage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function It(){try{i.texStorage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function Wt(){try{i.texStorage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function Gt(){try{i.texImage2D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function Ct(){try{i.texImage3D(...arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function Bt(_){C.equals(_)===!1&&(i.scissor(_.x,_.y,_.z,_.w),C.copy(_))}function Qt(_){K.equals(_)===!1&&(i.viewport(_.x,_.y,_.z,_.w),K.copy(_))}function Zt(_,B){let J=l.get(B);J===void 0&&(J=new WeakMap,l.set(B,J));let ht=J.get(_);ht===void 0&&(ht=i.getUniformBlockIndex(B,_.name),J.set(_,ht))}function Ot(_,B){const ht=l.get(B).get(_);c.get(B)!==ht&&(i.uniformBlockBinding(B,ht,_.__bindingPointIndex),c.set(B,ht))}function oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Mt=null,At={},f={},p=new WeakMap,d=[],x=null,g=!1,m=null,u=null,E=null,M=null,y=null,L=null,S=null,R=new he(0,0,0),P=0,v=!1,b=null,N=null,k=null,H=null,rt=null,C.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:w,disable:U,bindFramebuffer:j,drawBuffers:ut,useProgram:St,setBlending:G,setMaterial:X,setFlipSided:Y,setCullFace:Q,setLineWidth:ct,setPolygonOffset:ft,setScissorTest:_t,activeTexture:Ft,bindTexture:Ut,unbindTexture:D,compressedTexImage2D:A,compressedTexImage3D:nt,texImage2D:Gt,texImage3D:Ct,updateUBOMapping:Zt,uniformBlockBinding:Ot,texStorage2D:It,texStorage3D:Wt,texSubImage2D:mt,texSubImage3D:wt,compressedTexSubImage2D:vt,compressedTexSubImage3D:Ht,scissor:Bt,viewport:Qt,reset:oe}}function rm(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Et,h=new WeakMap;let f;const p=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(D,A){return d?new OffscreenCanvas(D,A):$r("canvas")}function g(D,A,nt){let mt=1;const wt=Ut(D);if((wt.width>nt||wt.height>nt)&&(mt=nt/Math.max(wt.width,wt.height)),mt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const vt=Math.floor(mt*wt.width),Ht=Math.floor(mt*wt.height);f===void 0&&(f=x(vt,Ht));const It=A?x(vt,Ht):f;return It.width=vt,It.height=Ht,It.getContext("2d").drawImage(D,0,0,vt,Ht),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+wt.width+"x"+wt.height+") to ("+vt+"x"+Ht+")."),It}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+wt.width+"x"+wt.height+")."),D;return D}function m(D){return D.generateMipmaps}function u(D){i.generateMipmap(D)}function E(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(D,A,nt,mt,wt=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let vt=A;if(A===i.RED&&(nt===i.FLOAT&&(vt=i.R32F),nt===i.HALF_FLOAT&&(vt=i.R16F),nt===i.UNSIGNED_BYTE&&(vt=i.R8)),A===i.RED_INTEGER&&(nt===i.UNSIGNED_BYTE&&(vt=i.R8UI),nt===i.UNSIGNED_SHORT&&(vt=i.R16UI),nt===i.UNSIGNED_INT&&(vt=i.R32UI),nt===i.BYTE&&(vt=i.R8I),nt===i.SHORT&&(vt=i.R16I),nt===i.INT&&(vt=i.R32I)),A===i.RG&&(nt===i.FLOAT&&(vt=i.RG32F),nt===i.HALF_FLOAT&&(vt=i.RG16F),nt===i.UNSIGNED_BYTE&&(vt=i.RG8)),A===i.RG_INTEGER&&(nt===i.UNSIGNED_BYTE&&(vt=i.RG8UI),nt===i.UNSIGNED_SHORT&&(vt=i.RG16UI),nt===i.UNSIGNED_INT&&(vt=i.RG32UI),nt===i.BYTE&&(vt=i.RG8I),nt===i.SHORT&&(vt=i.RG16I),nt===i.INT&&(vt=i.RG32I)),A===i.RGB_INTEGER&&(nt===i.UNSIGNED_BYTE&&(vt=i.RGB8UI),nt===i.UNSIGNED_SHORT&&(vt=i.RGB16UI),nt===i.UNSIGNED_INT&&(vt=i.RGB32UI),nt===i.BYTE&&(vt=i.RGB8I),nt===i.SHORT&&(vt=i.RGB16I),nt===i.INT&&(vt=i.RGB32I)),A===i.RGBA_INTEGER&&(nt===i.UNSIGNED_BYTE&&(vt=i.RGBA8UI),nt===i.UNSIGNED_SHORT&&(vt=i.RGBA16UI),nt===i.UNSIGNED_INT&&(vt=i.RGBA32UI),nt===i.BYTE&&(vt=i.RGBA8I),nt===i.SHORT&&(vt=i.RGBA16I),nt===i.INT&&(vt=i.RGBA32I)),A===i.RGB&&(nt===i.UNSIGNED_INT_5_9_9_9_REV&&(vt=i.RGB9_E5),nt===i.UNSIGNED_INT_10F_11F_11F_REV&&(vt=i.R11F_G11F_B10F)),A===i.RGBA){const Ht=wt?Kr:_e.getTransfer(mt);nt===i.FLOAT&&(vt=i.RGBA32F),nt===i.HALF_FLOAT&&(vt=i.RGBA16F),nt===i.UNSIGNED_BYTE&&(vt=Ht===Se?i.SRGB8_ALPHA8:i.RGBA8),nt===i.UNSIGNED_SHORT_4_4_4_4&&(vt=i.RGBA4),nt===i.UNSIGNED_SHORT_5_5_5_1&&(vt=i.RGB5_A1)}return(vt===i.R16F||vt===i.R32F||vt===i.RG16F||vt===i.RG32F||vt===i.RGBA16F||vt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),vt}function y(D,A){let nt;return D?A===null||A===Wi||A===er?nt=i.DEPTH24_STENCIL8:A===Vn?nt=i.DEPTH32F_STENCIL8:A===tr&&(nt=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Wi||A===er?nt=i.DEPTH_COMPONENT24:A===Vn?nt=i.DEPTH_COMPONENT32F:A===tr&&(nt=i.DEPTH_COMPONENT16),nt}function L(D,A){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==mn&&D.minFilter!==Hn?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function S(D){const A=D.target;A.removeEventListener("dispose",S),P(A),A.isVideoTexture&&h.delete(A)}function R(D){const A=D.target;A.removeEventListener("dispose",R),b(A)}function P(D){const A=n.get(D);if(A.__webglInit===void 0)return;const nt=D.source,mt=p.get(nt);if(mt){const wt=mt[A.__cacheKey];wt.usedTimes--,wt.usedTimes===0&&v(D),Object.keys(mt).length===0&&p.delete(nt)}n.remove(D)}function v(D){const A=n.get(D);i.deleteTexture(A.__webglTexture);const nt=D.source,mt=p.get(nt);delete mt[A.__cacheKey],o.memory.textures--}function b(D){const A=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(A.__webglFramebuffer[mt]))for(let wt=0;wt<A.__webglFramebuffer[mt].length;wt++)i.deleteFramebuffer(A.__webglFramebuffer[mt][wt]);else i.deleteFramebuffer(A.__webglFramebuffer[mt]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[mt])}else{if(Array.isArray(A.__webglFramebuffer))for(let mt=0;mt<A.__webglFramebuffer.length;mt++)i.deleteFramebuffer(A.__webglFramebuffer[mt]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let mt=0;mt<A.__webglColorRenderbuffer.length;mt++)A.__webglColorRenderbuffer[mt]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[mt]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const nt=D.textures;for(let mt=0,wt=nt.length;mt<wt;mt++){const vt=n.get(nt[mt]);vt.__webglTexture&&(i.deleteTexture(vt.__webglTexture),o.memory.textures--),n.remove(nt[mt])}n.remove(D)}let N=0;function k(){N=0}function H(){const D=N;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),N+=1,D}function rt(D){const A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function $(D,A){const nt=n.get(D);if(D.isVideoTexture&&_t(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&nt.__version!==D.version){const mt=D.image;if(mt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(nt,D,A);return}}else D.isExternalTexture&&(nt.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture,i.TEXTURE0+A)}function ot(D,A){const nt=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&nt.__version!==D.version){q(nt,D,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,nt.__webglTexture,i.TEXTURE0+A)}function dt(D,A){const nt=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&nt.__version!==D.version){q(nt,D,A);return}e.bindTexture(i.TEXTURE_3D,nt.__webglTexture,i.TEXTURE0+A)}function it(D,A){const nt=n.get(D);if(D.version>0&&nt.__version!==D.version){w(nt,D,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture,i.TEXTURE0+A)}const Mt={[ra]:i.REPEAT,[Hi]:i.CLAMP_TO_EDGE,[oa]:i.MIRRORED_REPEAT},At={[mn]:i.NEAREST,[D0]:i.NEAREST_MIPMAP_NEAREST,[mr]:i.NEAREST_MIPMAP_LINEAR,[Hn]:i.LINEAR,[ho]:i.LINEAR_MIPMAP_NEAREST,[Vi]:i.LINEAR_MIPMAP_LINEAR},z={[O0]:i.NEVER,[V0]:i.ALWAYS,[F0]:i.LESS,[Xc]:i.LEQUAL,[z0]:i.EQUAL,[H0]:i.GEQUAL,[B0]:i.GREATER,[k0]:i.NOTEQUAL};function W(D,A){if(A.type===Vn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Hn||A.magFilter===ho||A.magFilter===mr||A.magFilter===Vi||A.minFilter===Hn||A.minFilter===ho||A.minFilter===mr||A.minFilter===Vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,Mt[A.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Mt[A.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Mt[A.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,At[A.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,At[A.minFilter]),A.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,z[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===mn||A.minFilter!==mr&&A.minFilter!==Vi||A.type===Vn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function C(D,A){let nt=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",S));const mt=A.source;let wt=p.get(mt);wt===void 0&&(wt={},p.set(mt,wt));const vt=rt(A);if(vt!==D.__cacheKey){wt[vt]===void 0&&(wt[vt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,nt=!0),wt[vt].usedTimes++;const Ht=wt[D.__cacheKey];Ht!==void 0&&(wt[D.__cacheKey].usedTimes--,Ht.usedTimes===0&&v(A)),D.__cacheKey=vt,D.__webglTexture=wt[vt].texture}return nt}function K(D,A,nt){return Math.floor(Math.floor(D/nt)/A)}function F(D,A,nt,mt){const vt=D.updateRanges;if(vt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,nt,mt,A.data);else{vt.sort((Ct,Bt)=>Ct.start-Bt.start);let Ht=0;for(let Ct=1;Ct<vt.length;Ct++){const Bt=vt[Ht],Qt=vt[Ct],Zt=Bt.start+Bt.count,Ot=K(Qt.start,A.width,4),oe=K(Bt.start,A.width,4);Qt.start<=Zt+1&&Ot===oe&&K(Qt.start+Qt.count-1,A.width,4)===Ot?Bt.count=Math.max(Bt.count,Qt.start+Qt.count-Bt.start):(++Ht,vt[Ht]=Qt)}vt.length=Ht+1;const It=i.getParameter(i.UNPACK_ROW_LENGTH),Wt=i.getParameter(i.UNPACK_SKIP_PIXELS),Gt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Ct=0,Bt=vt.length;Ct<Bt;Ct++){const Qt=vt[Ct],Zt=Math.floor(Qt.start/4),Ot=Math.ceil(Qt.count/4),oe=Zt%A.width,_=Math.floor(Zt/A.width),B=Ot,J=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),i.pixelStorei(i.UNPACK_SKIP_ROWS,_),e.texSubImage2D(i.TEXTURE_2D,0,oe,_,B,J,nt,mt,A.data)}D.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,It),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Wt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Gt)}}function q(D,A,nt){let mt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(mt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(mt=i.TEXTURE_3D);const wt=C(D,A),vt=A.source;e.bindTexture(mt,D.__webglTexture,i.TEXTURE0+nt);const Ht=n.get(vt);if(vt.version!==Ht.__version||wt===!0){e.activeTexture(i.TEXTURE0+nt);const It=_e.getPrimaries(_e.workingColorSpace),Wt=A.colorSpace===bi?null:_e.getPrimaries(A.colorSpace),Gt=A.colorSpace===bi||It===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);let Ct=g(A.image,!1,s.maxTextureSize);Ct=Ft(A,Ct);const Bt=r.convert(A.format,A.colorSpace),Qt=r.convert(A.type);let Zt=M(A.internalFormat,Bt,Qt,A.colorSpace,A.isVideoTexture);W(mt,A);let Ot;const oe=A.mipmaps,_=A.isVideoTexture!==!0,B=Ht.__version===void 0||wt===!0,J=vt.dataReady,ht=L(A,Ct);if(A.isDepthTexture)Zt=y(A.format===ir,A.type),B&&(_?e.texStorage2D(i.TEXTURE_2D,1,Zt,Ct.width,Ct.height):e.texImage2D(i.TEXTURE_2D,0,Zt,Ct.width,Ct.height,0,Bt,Qt,null));else if(A.isDataTexture)if(oe.length>0){_&&B&&e.texStorage2D(i.TEXTURE_2D,ht,Zt,oe[0].width,oe[0].height);for(let et=0,at=oe.length;et<at;et++)Ot=oe[et],_?J&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Ot.width,Ot.height,Bt,Qt,Ot.data):e.texImage2D(i.TEXTURE_2D,et,Zt,Ot.width,Ot.height,0,Bt,Qt,Ot.data);A.generateMipmaps=!1}else _?(B&&e.texStorage2D(i.TEXTURE_2D,ht,Zt,Ct.width,Ct.height),J&&F(A,Ct,Bt,Qt)):e.texImage2D(i.TEXTURE_2D,0,Zt,Ct.width,Ct.height,0,Bt,Qt,Ct.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){_&&B&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ht,Zt,oe[0].width,oe[0].height,Ct.depth);for(let et=0,at=oe.length;et<at;et++)if(Ot=oe[et],A.format!==Dn)if(Bt!==null)if(_){if(J)if(A.layerUpdates.size>0){const Tt=rc(Ot.width,Ot.height,A.format,A.type);for(const Pt of A.layerUpdates){const qt=Ot.data.subarray(Pt*Tt/Ot.data.BYTES_PER_ELEMENT,(Pt+1)*Tt/Ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,Pt,Ot.width,Ot.height,1,Bt,qt)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,Ot.width,Ot.height,Ct.depth,Bt,Ot.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,Zt,Ot.width,Ot.height,Ct.depth,0,Ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _?J&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,Ot.width,Ot.height,Ct.depth,Bt,Qt,Ot.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,Zt,Ot.width,Ot.height,Ct.depth,0,Bt,Qt,Ot.data)}else{_&&B&&e.texStorage2D(i.TEXTURE_2D,ht,Zt,oe[0].width,oe[0].height);for(let et=0,at=oe.length;et<at;et++)Ot=oe[et],A.format!==Dn?Bt!==null?_?J&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,Ot.width,Ot.height,Bt,Ot.data):e.compressedTexImage2D(i.TEXTURE_2D,et,Zt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_?J&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Ot.width,Ot.height,Bt,Qt,Ot.data):e.texImage2D(i.TEXTURE_2D,et,Zt,Ot.width,Ot.height,0,Bt,Qt,Ot.data)}else if(A.isDataArrayTexture)if(_){if(B&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ht,Zt,Ct.width,Ct.height,Ct.depth),J)if(A.layerUpdates.size>0){const et=rc(Ct.width,Ct.height,A.format,A.type);for(const at of A.layerUpdates){const Tt=Ct.data.subarray(at*et/Ct.data.BYTES_PER_ELEMENT,(at+1)*et/Ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,at,Ct.width,Ct.height,1,Bt,Qt,Tt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ct.width,Ct.height,Ct.depth,Bt,Qt,Ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Zt,Ct.width,Ct.height,Ct.depth,0,Bt,Qt,Ct.data);else if(A.isData3DTexture)_?(B&&e.texStorage3D(i.TEXTURE_3D,ht,Zt,Ct.width,Ct.height,Ct.depth),J&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ct.width,Ct.height,Ct.depth,Bt,Qt,Ct.data)):e.texImage3D(i.TEXTURE_3D,0,Zt,Ct.width,Ct.height,Ct.depth,0,Bt,Qt,Ct.data);else if(A.isFramebufferTexture){if(B)if(_)e.texStorage2D(i.TEXTURE_2D,ht,Zt,Ct.width,Ct.height);else{let et=Ct.width,at=Ct.height;for(let Tt=0;Tt<ht;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,Zt,et,at,0,Bt,Qt,null),et>>=1,at>>=1}}else if(oe.length>0){if(_&&B){const et=Ut(oe[0]);e.texStorage2D(i.TEXTURE_2D,ht,Zt,et.width,et.height)}for(let et=0,at=oe.length;et<at;et++)Ot=oe[et],_?J&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Bt,Qt,Ot):e.texImage2D(i.TEXTURE_2D,et,Zt,Bt,Qt,Ot);A.generateMipmaps=!1}else if(_){if(B){const et=Ut(Ct);e.texStorage2D(i.TEXTURE_2D,ht,Zt,et.width,et.height)}J&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Bt,Qt,Ct)}else e.texImage2D(i.TEXTURE_2D,0,Zt,Bt,Qt,Ct);m(A)&&u(mt),Ht.__version=vt.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function w(D,A,nt){if(A.image.length!==6)return;const mt=C(D,A),wt=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+nt);const vt=n.get(wt);if(wt.version!==vt.__version||mt===!0){e.activeTexture(i.TEXTURE0+nt);const Ht=_e.getPrimaries(_e.workingColorSpace),It=A.colorSpace===bi?null:_e.getPrimaries(A.colorSpace),Wt=A.colorSpace===bi||Ht===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);const Gt=A.isCompressedTexture||A.image[0].isCompressedTexture,Ct=A.image[0]&&A.image[0].isDataTexture,Bt=[];for(let at=0;at<6;at++)!Gt&&!Ct?Bt[at]=g(A.image[at],!0,s.maxCubemapSize):Bt[at]=Ct?A.image[at].image:A.image[at],Bt[at]=Ft(A,Bt[at]);const Qt=Bt[0],Zt=r.convert(A.format,A.colorSpace),Ot=r.convert(A.type),oe=M(A.internalFormat,Zt,Ot,A.colorSpace),_=A.isVideoTexture!==!0,B=vt.__version===void 0||mt===!0,J=wt.dataReady;let ht=L(A,Qt);W(i.TEXTURE_CUBE_MAP,A);let et;if(Gt){_&&B&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ht,oe,Qt.width,Qt.height);for(let at=0;at<6;at++){et=Bt[at].mipmaps;for(let Tt=0;Tt<et.length;Tt++){const Pt=et[Tt];A.format!==Dn?Zt!==null?_?J&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Tt,0,0,Pt.width,Pt.height,Zt,Pt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Tt,oe,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Tt,0,0,Pt.width,Pt.height,Zt,Ot,Pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Tt,oe,Pt.width,Pt.height,0,Zt,Ot,Pt.data)}}}else{if(et=A.mipmaps,_&&B){et.length>0&&ht++;const at=Ut(Bt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ht,oe,at.width,at.height)}for(let at=0;at<6;at++)if(Ct){_?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Bt[at].width,Bt[at].height,Zt,Ot,Bt[at].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,oe,Bt[at].width,Bt[at].height,0,Zt,Ot,Bt[at].data);for(let Tt=0;Tt<et.length;Tt++){const qt=et[Tt].image[at].image;_?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Tt+1,0,0,qt.width,qt.height,Zt,Ot,qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Tt+1,oe,qt.width,qt.height,0,Zt,Ot,qt.data)}}else{_?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Zt,Ot,Bt[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,oe,Zt,Ot,Bt[at]);for(let Tt=0;Tt<et.length;Tt++){const Pt=et[Tt];_?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Tt+1,0,0,Zt,Ot,Pt.image[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Tt+1,oe,Zt,Ot,Pt.image[at])}}}m(A)&&u(i.TEXTURE_CUBE_MAP),vt.__version=wt.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function U(D,A,nt,mt,wt,vt){const Ht=r.convert(nt.format,nt.colorSpace),It=r.convert(nt.type),Wt=M(nt.internalFormat,Ht,It,nt.colorSpace),Gt=n.get(A),Ct=n.get(nt);if(Ct.__renderTarget=A,!Gt.__hasExternalTextures){const Bt=Math.max(1,A.width>>vt),Qt=Math.max(1,A.height>>vt);wt===i.TEXTURE_3D||wt===i.TEXTURE_2D_ARRAY?e.texImage3D(wt,vt,Wt,Bt,Qt,A.depth,0,Ht,It,null):e.texImage2D(wt,vt,Wt,Bt,Qt,0,Ht,It,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),ft(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,wt,Ct.__webglTexture,0,ct(A)):(wt===i.TEXTURE_2D||wt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&wt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,mt,wt,Ct.__webglTexture,vt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function j(D,A,nt){if(i.bindRenderbuffer(i.RENDERBUFFER,D),A.depthBuffer){const mt=A.depthTexture,wt=mt&&mt.isDepthTexture?mt.type:null,vt=y(A.stencilBuffer,wt),Ht=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=ct(A);ft(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It,vt,A.width,A.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,It,vt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,vt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ht,i.RENDERBUFFER,D)}else{const mt=A.textures;for(let wt=0;wt<mt.length;wt++){const vt=mt[wt],Ht=r.convert(vt.format,vt.colorSpace),It=r.convert(vt.type),Wt=M(vt.internalFormat,Ht,It,vt.colorSpace),Gt=ct(A);nt&&ft(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,Wt,A.width,A.height):ft(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt,Wt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Wt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ut(D,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const mt=n.get(A.depthTexture);mt.__renderTarget=A,(!mt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),$(A.depthTexture,0);const wt=mt.__webglTexture,vt=ct(A);if(A.depthTexture.format===nr)ft(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,wt,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,wt,0);else if(A.depthTexture.format===ir)ft(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,wt,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,wt,0);else throw new Error("Unknown depthTexture format")}function St(D){const A=n.get(D),nt=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){const mt=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),mt){const wt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,mt.removeEventListener("dispose",wt)};mt.addEventListener("dispose",wt),A.__depthDisposeCallback=wt}A.__boundDepthTexture=mt}if(D.depthTexture&&!A.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");const mt=D.texture.mipmaps;mt&&mt.length>0?ut(A.__webglFramebuffer[0],D):ut(A.__webglFramebuffer,D)}else if(nt){A.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[mt]),A.__webglDepthbuffer[mt]===void 0)A.__webglDepthbuffer[mt]=i.createRenderbuffer(),j(A.__webglDepthbuffer[mt],D,!1);else{const wt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=A.__webglDepthbuffer[mt];i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,vt)}}else{const mt=D.texture.mipmaps;if(mt&&mt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),j(A.__webglDepthbuffer,D,!1);else{const wt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,vt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function O(D,A,nt){const mt=n.get(D);A!==void 0&&U(mt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),nt!==void 0&&St(D)}function T(D){const A=D.texture,nt=n.get(D),mt=n.get(A);D.addEventListener("dispose",R);const wt=D.textures,vt=D.isWebGLCubeRenderTarget===!0,Ht=wt.length>1;if(Ht||(mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture()),mt.__version=A.version,o.memory.textures++),vt){nt.__webglFramebuffer=[];for(let It=0;It<6;It++)if(A.mipmaps&&A.mipmaps.length>0){nt.__webglFramebuffer[It]=[];for(let Wt=0;Wt<A.mipmaps.length;Wt++)nt.__webglFramebuffer[It][Wt]=i.createFramebuffer()}else nt.__webglFramebuffer[It]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){nt.__webglFramebuffer=[];for(let It=0;It<A.mipmaps.length;It++)nt.__webglFramebuffer[It]=i.createFramebuffer()}else nt.__webglFramebuffer=i.createFramebuffer();if(Ht)for(let It=0,Wt=wt.length;It<Wt;It++){const Gt=n.get(wt[It]);Gt.__webglTexture===void 0&&(Gt.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&ft(D)===!1){nt.__webglMultisampledFramebuffer=i.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let It=0;It<wt.length;It++){const Wt=wt[It];nt.__webglColorRenderbuffer[It]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,nt.__webglColorRenderbuffer[It]);const Gt=r.convert(Wt.format,Wt.colorSpace),Ct=r.convert(Wt.type),Bt=M(Wt.internalFormat,Gt,Ct,Wt.colorSpace,D.isXRRenderTarget===!0),Qt=ct(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt,Bt,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,nt.__webglColorRenderbuffer[It])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(nt.__webglDepthRenderbuffer=i.createRenderbuffer(),j(nt.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(vt){e.bindTexture(i.TEXTURE_CUBE_MAP,mt.__webglTexture),W(i.TEXTURE_CUBE_MAP,A);for(let It=0;It<6;It++)if(A.mipmaps&&A.mipmaps.length>0)for(let Wt=0;Wt<A.mipmaps.length;Wt++)U(nt.__webglFramebuffer[It][Wt],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Wt);else U(nt.__webglFramebuffer[It],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0);m(A)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ht){for(let It=0,Wt=wt.length;It<Wt;It++){const Gt=wt[It],Ct=n.get(Gt);let Bt=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Bt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Bt,Ct.__webglTexture),W(Bt,Gt),U(nt.__webglFramebuffer,D,Gt,i.COLOR_ATTACHMENT0+It,Bt,0),m(Gt)&&u(Bt)}e.unbindTexture()}else{let It=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(It=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(It,mt.__webglTexture),W(It,A),A.mipmaps&&A.mipmaps.length>0)for(let Wt=0;Wt<A.mipmaps.length;Wt++)U(nt.__webglFramebuffer[Wt],D,A,i.COLOR_ATTACHMENT0,It,Wt);else U(nt.__webglFramebuffer,D,A,i.COLOR_ATTACHMENT0,It,0);m(A)&&u(It),e.unbindTexture()}D.depthBuffer&&St(D)}function G(D){const A=D.textures;for(let nt=0,mt=A.length;nt<mt;nt++){const wt=A[nt];if(m(wt)){const vt=E(D),Ht=n.get(wt).__webglTexture;e.bindTexture(vt,Ht),u(vt),e.unbindTexture()}}}const X=[],Y=[];function Q(D){if(D.samples>0){if(ft(D)===!1){const A=D.textures,nt=D.width,mt=D.height;let wt=i.COLOR_BUFFER_BIT;const vt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ht=n.get(D),It=A.length>1;if(It)for(let Gt=0;Gt<A.length;Gt++)e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer);const Wt=D.texture.mipmaps;Wt&&Wt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let Gt=0;Gt<A.length;Gt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(wt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(wt|=i.STENCIL_BUFFER_BIT)),It){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ht.__webglColorRenderbuffer[Gt]);const Ct=n.get(A[Gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ct,0)}i.blitFramebuffer(0,0,nt,mt,0,0,nt,mt,wt,i.NEAREST),c===!0&&(X.length=0,Y.length=0,X.push(i.COLOR_ATTACHMENT0+Gt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(X.push(vt),Y.push(vt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Y)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,X))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),It)for(let Gt=0;Gt<A.length;Gt++){e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Gt,i.RENDERBUFFER,Ht.__webglColorRenderbuffer[Gt]);const Ct=n.get(A[Gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Gt,i.TEXTURE_2D,Ct,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const A=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function ct(D){return Math.min(s.maxSamples,D.samples)}function ft(D){const A=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function _t(D){const A=o.render.frame;h.get(D)!==A&&(h.set(D,A),D.update())}function Ft(D,A){const nt=D.colorSpace,mt=D.format,wt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||nt!==Ps&&nt!==bi&&(_e.getTransfer(nt)===Se?(mt!==Dn||wt!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),A}function Ut(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=k,this.setTexture2D=$,this.setTexture2DArray=ot,this.setTexture3D=dt,this.setTextureCube=it,this.rebindTextures=O,this.setupRenderTarget=T,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=U,this.useMultisampledRTT=ft}function om(i,t){function e(n,s=bi){let r;const o=_e.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===Va)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ga)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===zc)return i.BYTE;if(n===Bc)return i.SHORT;if(n===tr)return i.UNSIGNED_SHORT;if(n===Ha)return i.INT;if(n===Wi)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===ur)return i.HALF_FLOAT;if(n===Vc)return i.ALPHA;if(n===Gc)return i.RGB;if(n===Dn)return i.RGBA;if(n===nr)return i.DEPTH_COMPONENT;if(n===ir)return i.DEPTH_STENCIL;if(n===Wa)return i.RED;if(n===Xa)return i.RED_INTEGER;if(n===Wc)return i.RG;if(n===Ya)return i.RG_INTEGER;if(n===Za)return i.RGBA_INTEGER;if(n===Gr||n===Wr||n===Xr||n===Yr)if(o===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Gr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Gr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===aa||n===la||n===ca||n===ha)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===aa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===la)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ca)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ha)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ua||n===fa||n===da)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ua||n===fa)return o===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===da)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===pa||n===ma||n===ga||n===xa||n===_a||n===va||n===ya||n===ba||n===Ma||n===Sa||n===wa||n===Ea||n===Ta||n===Aa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pa)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ma)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ga)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xa)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_a)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===va)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ya)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ba)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ma)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sa)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wa)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ea)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ta)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Aa)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ra||n===Ca||n===Pa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ra)return o===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ca)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===La||n===Ia||n===Da||n===qa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===La)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ia)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const am=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lm=`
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

}`;class cm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new ah(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ti({vertexShader:am,fragmentShader:lm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new On(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class hm extends Zi{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,p=null,d=null,x=null;const g=typeof XRWebGLBinding<"u",m=new cm,u={},E=e.getContextAttributes();let M=null,y=null;const L=[],S=[],R=new Et;let P=null;const v=new pn;v.viewport=new Te;const b=new pn;b.viewport=new Te;const N=[v,b],k=new Cf;let H=null,rt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let w=L[q];return w===void 0&&(w=new Io,L[q]=w),w.getTargetRaySpace()},this.getControllerGrip=function(q){let w=L[q];return w===void 0&&(w=new Io,L[q]=w),w.getGripSpace()},this.getHand=function(q){let w=L[q];return w===void 0&&(w=new Io,L[q]=w),w.getHandSpace()};function $(q){const w=S.indexOf(q.inputSource);if(w===-1)return;const U=L[w];U!==void 0&&(U.update(q.inputSource,q.frame,l||o),U.dispatchEvent({type:q.type,data:q.inputSource}))}function ot(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",ot),s.removeEventListener("inputsourceschange",dt);for(let q=0;q<L.length;q++){const w=S[q];w!==null&&(S[q]=null,L[q].disconnect(w))}H=null,rt=null,m.reset();for(const q in u)delete u[q];t.setRenderTarget(M),d=null,p=null,f=null,s=null,y=null,F.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",ot),s.addEventListener("inputsourceschange",dt),E.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(R),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let U=null,j=null,ut=null;E.depth&&(ut=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,U=E.stencil?ir:nr,j=E.stencil?er:Wi);const St={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(St),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),y=new Xi(p.textureWidth,p.textureHeight,{format:Dn,type:Zn,depthTexture:new oh(p.textureWidth,p.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,U),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const U={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,U),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Xi(d.framebufferWidth,d.framebufferHeight,{format:Dn,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),F.setContext(s),F.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function dt(q){for(let w=0;w<q.removed.length;w++){const U=q.removed[w],j=S.indexOf(U);j>=0&&(S[j]=null,L[j].disconnect(U))}for(let w=0;w<q.added.length;w++){const U=q.added[w];let j=S.indexOf(U);if(j===-1){for(let St=0;St<L.length;St++)if(St>=S.length){S.push(U),j=St;break}else if(S[St]===null){S[St]=U,j=St;break}if(j===-1)break}const ut=L[j];ut&&ut.connect(U)}}const it=new V,Mt=new V;function At(q,w,U){it.setFromMatrixPosition(w.matrixWorld),Mt.setFromMatrixPosition(U.matrixWorld);const j=it.distanceTo(Mt),ut=w.projectionMatrix.elements,St=U.projectionMatrix.elements,O=ut[14]/(ut[10]-1),T=ut[14]/(ut[10]+1),G=(ut[9]+1)/ut[5],X=(ut[9]-1)/ut[5],Y=(ut[8]-1)/ut[0],Q=(St[8]+1)/St[0],ct=O*Y,ft=O*Q,_t=j/(-Y+Q),Ft=_t*-Y;if(w.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ft),q.translateZ(_t),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),ut[10]===-1)q.projectionMatrix.copy(w.projectionMatrix),q.projectionMatrixInverse.copy(w.projectionMatrixInverse);else{const Ut=O+_t,D=T+_t,A=ct-Ft,nt=ft+(j-Ft),mt=G*T/D*Ut,wt=X*T/D*Ut;q.projectionMatrix.makePerspective(A,nt,mt,wt,Ut,D),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function z(q,w){w===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(w.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let w=q.near,U=q.far;m.texture!==null&&(m.depthNear>0&&(w=m.depthNear),m.depthFar>0&&(U=m.depthFar)),k.near=b.near=v.near=w,k.far=b.far=v.far=U,(H!==k.near||rt!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),H=k.near,rt=k.far),k.layers.mask=q.layers.mask|6,v.layers.mask=k.layers.mask&3,b.layers.mask=k.layers.mask&5;const j=q.parent,ut=k.cameras;z(k,j);for(let St=0;St<ut.length;St++)z(ut[St],j);ut.length===2?At(k,v,b):k.projectionMatrix.copy(v.projectionMatrix),W(q,k,j)};function W(q,w,U){U===null?q.matrix.copy(w.matrixWorld):(q.matrix.copy(U.matrixWorld),q.matrix.invert(),q.matrix.multiply(w.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(w.projectionMatrix),q.projectionMatrixInverse.copy(w.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=sr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(p===null&&d===null))return c},this.setFoveation=function(q){c=q,p!==null&&(p.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(q){return u[q]};let C=null;function K(q,w){if(h=w.getViewerPose(l||o),x=w,h!==null){const U=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let j=!1;U.length!==k.cameras.length&&(k.cameras.length=0,j=!0);for(let T=0;T<U.length;T++){const G=U[T];let X=null;if(d!==null)X=d.getViewport(G);else{const Q=f.getViewSubImage(p,G);X=Q.viewport,T===0&&(t.setRenderTargetTextures(y,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(y))}let Y=N[T];Y===void 0&&(Y=new pn,Y.layers.enable(T),Y.viewport=new Te,N[T]=Y),Y.matrix.fromArray(G.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(G.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(X.x,X.y,X.width,X.height),T===0&&(k.matrix.copy(Y.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),j===!0&&k.cameras.push(Y)}const ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){f=n.getBinding();const T=f.getDepthInformation(U[0]);T&&T.isValid&&T.texture&&m.init(T,s.renderState)}if(ut&&ut.includes("camera-access")&&g){t.state.unbindTexture(),f=n.getBinding();for(let T=0;T<U.length;T++){const G=U[T].camera;if(G){let X=u[G];X||(X=new ah,u[G]=X);const Y=f.getCameraImage(G);X.sourceTexture=Y}}}}for(let U=0;U<L.length;U++){const j=S[U],ut=L[U];j!==null&&ut!==void 0&&ut.update(j,w,l||o)}C&&C(q,w),w.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:w}),x=null}const F=new vh;F.setAnimationLoop(K),this.setAnimationLoop=function(q){C=q},this.dispose=function(){}}}const Ni=new Rn,um=new ge;function fm(i,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,th(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,E,M,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),f(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),p(m,u),u.isMeshPhysicalMaterial&&d(m,u,y)):u.isMeshMatcapMaterial?(r(m,u),x(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),g(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?c(m,u,E,M):u.isSpriteMaterial?l(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===sn&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===sn&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);const E=t.get(u),M=E.envMap,y=E.envMapRotation;M&&(m.envMap.value=M,Ni.copy(y),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),m.envMapRotation.value.setFromMatrix4(um.makeRotationFromEuler(Ni)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function c(m,u,E,M){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*E,m.scale.value=M*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function l(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function f(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function p(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function d(m,u,E){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===sn&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,u){u.matcap&&(m.matcap.value=u.matcap)}function g(m,u){const E=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function dm(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,M){const y=M.program;n.uniformBlockBinding(E,y)}function l(E,M){let y=s[E.id];y===void 0&&(x(E),y=h(E),s[E.id]=y,E.addEventListener("dispose",m));const L=M.program;n.updateUBOMapping(E,L);const S=t.render.frame;r[E.id]!==S&&(p(E),r[E.id]=S)}function h(E){const M=f();E.__bindingPointIndex=M;const y=i.createBuffer(),L=E.__size,S=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,L,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function f(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(E){const M=s[E.id],y=E.uniforms,L=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,R=y.length;S<R;S++){const P=Array.isArray(y[S])?y[S]:[y[S]];for(let v=0,b=P.length;v<b;v++){const N=P[v];if(d(N,S,v,L)===!0){const k=N.__offset,H=Array.isArray(N.value)?N.value:[N.value];let rt=0;for(let $=0;$<H.length;$++){const ot=H[$],dt=g(ot);typeof ot=="number"||typeof ot=="boolean"?(N.__data[0]=ot,i.bufferSubData(i.UNIFORM_BUFFER,k+rt,N.__data)):ot.isMatrix3?(N.__data[0]=ot.elements[0],N.__data[1]=ot.elements[1],N.__data[2]=ot.elements[2],N.__data[3]=0,N.__data[4]=ot.elements[3],N.__data[5]=ot.elements[4],N.__data[6]=ot.elements[5],N.__data[7]=0,N.__data[8]=ot.elements[6],N.__data[9]=ot.elements[7],N.__data[10]=ot.elements[8],N.__data[11]=0):(ot.toArray(N.__data,rt),rt+=dt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(E,M,y,L){const S=E.value,R=M+"_"+y;if(L[R]===void 0)return typeof S=="number"||typeof S=="boolean"?L[R]=S:L[R]=S.clone(),!0;{const P=L[R];if(typeof S=="number"||typeof S=="boolean"){if(P!==S)return L[R]=S,!0}else if(P.equals(S)===!1)return P.copy(S),!0}return!1}function x(E){const M=E.uniforms;let y=0;const L=16;for(let R=0,P=M.length;R<P;R++){const v=Array.isArray(M[R])?M[R]:[M[R]];for(let b=0,N=v.length;b<N;b++){const k=v[b],H=Array.isArray(k.value)?k.value:[k.value];for(let rt=0,$=H.length;rt<$;rt++){const ot=H[rt],dt=g(ot),it=y%L,Mt=it%dt.boundary,At=it+Mt;y+=Mt,At!==0&&L-At<dt.storage&&(y+=L-At),k.__data=new Float32Array(dt.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=y,y+=dt.storage}}}const S=y%L;return S>0&&(y+=L-S),E.__size=y,E.__cache={},this}function g(E){const M={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(M.boundary=4,M.storage=4):E.isVector2?(M.boundary=8,M.storage=8):E.isVector3||E.isColor?(M.boundary=16,M.storage=12):E.isVector4?(M.boundary=16,M.storage=16):E.isMatrix3?(M.boundary=48,M.storage=48):E.isMatrix4?(M.boundary=64,M.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),M}function m(E){const M=E.target;M.removeEventListener("dispose",m);const y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function u(){for(const E in s)i.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:c,update:l,dispose:u}}class pm{constructor(t={}){const{canvas:e=ou(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const x=new Uint32Array(4),g=new Int32Array(4);let m=null,u=null;const E=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let L=!1;this._outputColorSpace=ze;let S=0,R=0,P=null,v=-1,b=null;const N=new Te,k=new Te;let H=null;const rt=new he(0);let $=0,ot=e.width,dt=e.height,it=1,Mt=null,At=null;const z=new Te(0,0,ot,dt),W=new Te(0,0,ot,dt);let C=!1;const K=new tl;let F=!1,q=!1;const w=new ge,U=new V,j=new Te,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let St=!1;function O(){return P===null?it:1}let T=n;function G(I,st){return e.getContext(I,st)}try{const I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ba}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",ht,!1),e.addEventListener("webglcontextcreationerror",et,!1),T===null){const st="webgl2";if(T=G(st,I),T===null)throw G(st)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let X,Y,Q,ct,ft,_t,Ft,Ut,D,A,nt,mt,wt,vt,Ht,It,Wt,Gt,Ct,Bt,Qt,Zt,Ot,oe;function _(){X=new wp(T),X.init(),Zt=new om(T,X),Y=new xp(T,X,t,Zt),Q=new sm(T,X),Y.reversedDepthBuffer&&p&&Q.buffers.depth.setReversed(!0),ct=new Ap(T),ft=new W2,_t=new rm(T,X,Q,ft,Y,Zt,ct),Ft=new vp(y),Ut=new Sp(y),D=new Df(T),Ot=new mp(T,D),A=new Ep(T,D,ct,Ot),nt=new Cp(T,A,D,ct),Ct=new Rp(T,Y,_t),It=new _p(ft),mt=new G2(y,Ft,Ut,X,Y,Ot,It),wt=new fm(y,ft),vt=new Y2,Ht=new Q2(X),Gt=new pp(y,Ft,Ut,Q,nt,d,c),Wt=new nm(y,nt,Y),oe=new dm(T,ct,Y,Q),Bt=new gp(T,X,ct),Qt=new Tp(T,X,ct),ct.programs=mt.programs,y.capabilities=Y,y.extensions=X,y.properties=ft,y.renderLists=vt,y.shadowMap=Wt,y.state=Q,y.info=ct}_();const B=new hm(y,T);this.xr=B,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){const I=X.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=X.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(I){I!==void 0&&(it=I,this.setSize(ot,dt,!1))},this.getSize=function(I){return I.set(ot,dt)},this.setSize=function(I,st,gt=!0){if(B.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ot=I,dt=st,e.width=Math.floor(I*it),e.height=Math.floor(st*it),gt===!0&&(e.style.width=I+"px",e.style.height=st+"px"),this.setViewport(0,0,I,st)},this.getDrawingBufferSize=function(I){return I.set(ot*it,dt*it).floor()},this.setDrawingBufferSize=function(I,st,gt){ot=I,dt=st,it=gt,e.width=Math.floor(I*gt),e.height=Math.floor(st*gt),this.setViewport(0,0,I,st)},this.getCurrentViewport=function(I){return I.copy(N)},this.getViewport=function(I){return I.copy(z)},this.setViewport=function(I,st,gt,xt){I.isVector4?z.set(I.x,I.y,I.z,I.w):z.set(I,st,gt,xt),Q.viewport(N.copy(z).multiplyScalar(it).round())},this.getScissor=function(I){return I.copy(W)},this.setScissor=function(I,st,gt,xt){I.isVector4?W.set(I.x,I.y,I.z,I.w):W.set(I,st,gt,xt),Q.scissor(k.copy(W).multiplyScalar(it).round())},this.getScissorTest=function(){return C},this.setScissorTest=function(I){Q.setScissorTest(C=I)},this.setOpaqueSort=function(I){Mt=I},this.setTransparentSort=function(I){At=I},this.getClearColor=function(I){return I.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor(...arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha(...arguments)},this.clear=function(I=!0,st=!0,gt=!0){let xt=0;if(I){let lt=!1;if(P!==null){const Lt=P.texture.format;lt=Lt===Za||Lt===Ya||Lt===Xa}if(lt){const Lt=P.texture.type,kt=Lt===Zn||Lt===Wi||Lt===tr||Lt===er||Lt===Va||Lt===Ga,Yt=Gt.getClearColor(),Vt=Gt.getClearAlpha(),ne=Yt.r,ie=Yt.g,$t=Yt.b;kt?(x[0]=ne,x[1]=ie,x[2]=$t,x[3]=Vt,T.clearBufferuiv(T.COLOR,0,x)):(g[0]=ne,g[1]=ie,g[2]=$t,g[3]=Vt,T.clearBufferiv(T.COLOR,0,g))}else xt|=T.COLOR_BUFFER_BIT}st&&(xt|=T.DEPTH_BUFFER_BIT),gt&&(xt|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(xt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",ht,!1),e.removeEventListener("webglcontextcreationerror",et,!1),Gt.dispose(),vt.dispose(),Ht.dispose(),ft.dispose(),Ft.dispose(),Ut.dispose(),nt.dispose(),Ot.dispose(),oe.dispose(),mt.dispose(),B.dispose(),B.removeEventListener("sessionstart",ve),B.removeEventListener("sessionend",Xe),Ae.stop()};function J(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function ht(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const I=ct.autoReset,st=Wt.enabled,gt=Wt.autoUpdate,xt=Wt.needsUpdate,lt=Wt.type;_(),ct.autoReset=I,Wt.enabled=st,Wt.autoUpdate=gt,Wt.needsUpdate=xt,Wt.type=lt}function et(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function at(I){const st=I.target;st.removeEventListener("dispose",at),Tt(st)}function Tt(I){Pt(I),ft.remove(I)}function Pt(I){const st=ft.get(I).programs;st!==void 0&&(st.forEach(function(gt){mt.releaseProgram(gt)}),I.isShaderMaterial&&mt.releaseShaderCache(I))}this.renderBufferDirect=function(I,st,gt,xt,lt,Lt){st===null&&(st=ut);const kt=lt.isMesh&&lt.matrixWorld.determinant()<0,Yt=Qh(I,st,gt,xt,lt);Q.setMaterial(xt,kt);let Vt=gt.index,ne=1;if(xt.wireframe===!0){if(Vt=A.getWireframeAttribute(gt),Vt===void 0)return;ne=2}const ie=gt.drawRange,$t=gt.attributes.position;let de=ie.start*ne,Me=(ie.start+ie.count)*ne;Lt!==null&&(de=Math.max(de,Lt.start*ne),Me=Math.min(Me,(Lt.start+Lt.count)*ne)),Vt!==null?(de=Math.max(de,0),Me=Math.min(Me,Vt.count)):$t!=null&&(de=Math.max(de,0),Me=Math.min(Me,$t.count));const Ne=Me-de;if(Ne<0||Ne===1/0)return;Ot.setup(lt,xt,Yt,gt,Vt);let Pe,Re=Bt;if(Vt!==null&&(Pe=D.get(Vt),Re=Qt,Re.setIndex(Pe)),lt.isMesh)xt.wireframe===!0?(Q.setLineWidth(xt.wireframeLinewidth*O()),Re.setMode(T.LINES)):Re.setMode(T.TRIANGLES);else if(lt.isLine){let te=xt.linewidth;te===void 0&&(te=1),Q.setLineWidth(te*O()),lt.isLineSegments?Re.setMode(T.LINES):lt.isLineLoop?Re.setMode(T.LINE_LOOP):Re.setMode(T.LINE_STRIP)}else lt.isPoints?Re.setMode(T.POINTS):lt.isSprite&&Re.setMode(T.TRIANGLES);if(lt.isBatchedMesh)if(lt._multiDrawInstances!==null)rr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Re.renderMultiDrawInstances(lt._multiDrawStarts,lt._multiDrawCounts,lt._multiDrawCount,lt._multiDrawInstances);else if(X.get("WEBGL_multi_draw"))Re.renderMultiDraw(lt._multiDrawStarts,lt._multiDrawCounts,lt._multiDrawCount);else{const te=lt._multiDrawStarts,Le=lt._multiDrawCounts,xe=lt._multiDrawCount,cn=Vt?D.get(Vt).bytesPerElement:1,$i=ft.get(xt).currentProgram.getUniforms();for(let hn=0;hn<xe;hn++)$i.setValue(T,"_gl_DrawID",hn),Re.render(te[hn]/cn,Le[hn])}else if(lt.isInstancedMesh)Re.renderInstances(de,Ne,lt.count);else if(gt.isInstancedBufferGeometry){const te=gt._maxInstanceCount!==void 0?gt._maxInstanceCount:1/0,Le=Math.min(gt.instanceCount,te);Re.renderInstances(de,Ne,Le)}else Re.render(de,Ne)};function qt(I,st,gt){I.transparent===!0&&I.side===De&&I.forceSinglePass===!1?(I.side=sn,I.needsUpdate=!0,pr(I,st,gt),I.side=Ei,I.needsUpdate=!0,pr(I,st,gt),I.side=De):pr(I,st,gt)}this.compile=function(I,st,gt=null){gt===null&&(gt=I),u=Ht.get(gt),u.init(st),M.push(u),gt.traverseVisible(function(lt){lt.isLight&&lt.layers.test(st.layers)&&(u.pushLight(lt),lt.castShadow&&u.pushShadow(lt))}),I!==gt&&I.traverseVisible(function(lt){lt.isLight&&lt.layers.test(st.layers)&&(u.pushLight(lt),lt.castShadow&&u.pushShadow(lt))}),u.setupLights();const xt=new Set;return I.traverse(function(lt){if(!(lt.isMesh||lt.isPoints||lt.isLine||lt.isSprite))return;const Lt=lt.material;if(Lt)if(Array.isArray(Lt))for(let kt=0;kt<Lt.length;kt++){const Yt=Lt[kt];qt(Yt,gt,lt),xt.add(Yt)}else qt(Lt,gt,lt),xt.add(Lt)}),u=M.pop(),xt},this.compileAsync=function(I,st,gt=null){const xt=this.compile(I,st,gt);return new Promise(lt=>{function Lt(){if(xt.forEach(function(kt){ft.get(kt).currentProgram.isReady()&&xt.delete(kt)}),xt.size===0){lt(I);return}setTimeout(Lt,10)}X.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let jt=null;function se(I){jt&&jt(I)}function ve(){Ae.stop()}function Xe(){Ae.start()}const Ae=new vh;Ae.setAnimationLoop(se),typeof self<"u"&&Ae.setContext(self),this.setAnimationLoop=function(I){jt=I,B.setAnimationLoop(I),I===null?Ae.stop():Ae.start()},B.addEventListener("sessionstart",ve),B.addEventListener("sessionend",Xe),this.render=function(I,st){if(st!==void 0&&st.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),st.parent===null&&st.matrixWorldAutoUpdate===!0&&st.updateMatrixWorld(),B.enabled===!0&&B.isPresenting===!0&&(B.cameraAutoUpdate===!0&&B.updateCamera(st),st=B.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,st,P),u=Ht.get(I,M.length),u.init(st),M.push(u),w.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),K.setFromProjectionMatrix(w,Gn,st.reversedDepth),q=this.localClippingEnabled,F=It.init(this.clippingPlanes,q),m=vt.get(I,E.length),m.init(),E.push(m),B.enabled===!0&&B.isPresenting===!0){const Lt=y.xr.getDepthSensingMesh();Lt!==null&&Ci(Lt,st,-1/0,y.sortObjects)}Ci(I,st,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(Mt,At),St=B.enabled===!1||B.isPresenting===!1||B.hasDepthSensing()===!1,St&&Gt.addToRenderList(m,I),this.info.render.frame++,F===!0&&It.beginShadows();const gt=u.state.shadowsArray;Wt.render(gt,I,st),F===!0&&It.endShadows(),this.info.autoReset===!0&&this.info.reset();const xt=m.opaque,lt=m.transmissive;if(u.setupLights(),st.isArrayCamera){const Lt=st.cameras;if(lt.length>0)for(let kt=0,Yt=Lt.length;kt<Yt;kt++){const Vt=Lt[kt];Ji(xt,lt,I,Vt)}St&&Gt.render(I);for(let kt=0,Yt=Lt.length;kt<Yt;kt++){const Vt=Lt[kt];Fn(m,I,Vt,Vt.viewport)}}else lt.length>0&&Ji(xt,lt,I,st),St&&Gt.render(I),Fn(m,I,st);P!==null&&R===0&&(_t.updateMultisampleRenderTarget(P),_t.updateRenderTargetMipmap(P)),I.isScene===!0&&I.onAfterRender(y,I,st),Ot.resetDefaultState(),v=-1,b=null,M.pop(),M.length>0?(u=M[M.length-1],F===!0&&It.setGlobalState(y.clippingPlanes,u.state.camera)):u=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function Ci(I,st,gt,xt){if(I.visible===!1)return;if(I.layers.test(st.layers)){if(I.isGroup)gt=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(st);else if(I.isLight)u.pushLight(I),I.castShadow&&u.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||K.intersectsSprite(I)){xt&&j.setFromMatrixPosition(I.matrixWorld).applyMatrix4(w);const kt=nt.update(I),Yt=I.material;Yt.visible&&m.push(I,kt,Yt,gt,j.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||K.intersectsObject(I))){const kt=nt.update(I),Yt=I.material;if(xt&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),j.copy(I.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),j.copy(kt.boundingSphere.center)),j.applyMatrix4(I.matrixWorld).applyMatrix4(w)),Array.isArray(Yt)){const Vt=kt.groups;for(let ne=0,ie=Vt.length;ne<ie;ne++){const $t=Vt[ne],de=Yt[$t.materialIndex];de&&de.visible&&m.push(I,kt,de,gt,j.z,$t)}}else Yt.visible&&m.push(I,kt,Yt,gt,j.z,null)}}const Lt=I.children;for(let kt=0,Yt=Lt.length;kt<Yt;kt++)Ci(Lt[kt],st,gt,xt)}function Fn(I,st,gt,xt){const lt=I.opaque,Lt=I.transmissive,kt=I.transparent;u.setupLightsView(gt),F===!0&&It.setGlobalState(y.clippingPlanes,gt),xt&&Q.viewport(N.copy(xt)),lt.length>0&&dr(lt,st,gt),Lt.length>0&&dr(Lt,st,gt),kt.length>0&&dr(kt,st,gt),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function Ji(I,st,gt,xt){if((gt.isScene===!0?gt.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[xt.id]===void 0&&(u.state.transmissionRenderTarget[xt.id]=new Xi(1,1,{generateMipmaps:!0,type:X.has("EXT_color_buffer_half_float")||X.has("EXT_color_buffer_float")?ur:Zn,minFilter:Vi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_e.workingColorSpace}));const Lt=u.state.transmissionRenderTarget[xt.id],kt=xt.viewport||N;Lt.setSize(kt.z*y.transmissionResolutionScale,kt.w*y.transmissionResolutionScale);const Yt=y.getRenderTarget(),Vt=y.getActiveCubeFace(),ne=y.getActiveMipmapLevel();y.setRenderTarget(Lt),y.getClearColor(rt),$=y.getClearAlpha(),$<1&&y.setClearColor(16777215,.5),y.clear(),St&&Gt.render(gt);const ie=y.toneMapping;y.toneMapping=Si;const $t=xt.viewport;if(xt.viewport!==void 0&&(xt.viewport=void 0),u.setupLightsView(xt),F===!0&&It.setGlobalState(y.clippingPlanes,xt),dr(I,gt,xt),_t.updateMultisampleRenderTarget(Lt),_t.updateRenderTargetMipmap(Lt),X.has("WEBGL_multisampled_render_to_texture")===!1){let de=!1;for(let Me=0,Ne=st.length;Me<Ne;Me++){const Pe=st[Me],Re=Pe.object,te=Pe.geometry,Le=Pe.material,xe=Pe.group;if(Le.side===De&&Re.layers.test(xt.layers)){const cn=Le.side;Le.side=sn,Le.needsUpdate=!0,_l(Re,gt,xt,te,Le,xe),Le.side=cn,Le.needsUpdate=!0,de=!0}}de===!0&&(_t.updateMultisampleRenderTarget(Lt),_t.updateRenderTargetMipmap(Lt))}y.setRenderTarget(Yt,Vt,ne),y.setClearColor(rt,$),$t!==void 0&&(xt.viewport=$t),y.toneMapping=ie}function dr(I,st,gt){const xt=st.isScene===!0?st.overrideMaterial:null;for(let lt=0,Lt=I.length;lt<Lt;lt++){const kt=I[lt],Yt=kt.object,Vt=kt.geometry,ne=kt.group;let ie=kt.material;ie.allowOverride===!0&&xt!==null&&(ie=xt),Yt.layers.test(gt.layers)&&_l(Yt,st,gt,Vt,ie,ne)}}function _l(I,st,gt,xt,lt,Lt){I.onBeforeRender(y,st,gt,xt,lt,Lt),I.modelViewMatrix.multiplyMatrices(gt.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),lt.onBeforeRender(y,st,gt,xt,I,Lt),lt.transparent===!0&&lt.side===De&&lt.forceSinglePass===!1?(lt.side=sn,lt.needsUpdate=!0,y.renderBufferDirect(gt,st,xt,lt,I,Lt),lt.side=Ei,lt.needsUpdate=!0,y.renderBufferDirect(gt,st,xt,lt,I,Lt),lt.side=De):y.renderBufferDirect(gt,st,xt,lt,I,Lt),I.onAfterRender(y,st,gt,xt,lt,Lt)}function pr(I,st,gt){st.isScene!==!0&&(st=ut);const xt=ft.get(I),lt=u.state.lights,Lt=u.state.shadowsArray,kt=lt.state.version,Yt=mt.getParameters(I,lt.state,Lt,st,gt),Vt=mt.getProgramCacheKey(Yt);let ne=xt.programs;xt.environment=I.isMeshStandardMaterial?st.environment:null,xt.fog=st.fog,xt.envMap=(I.isMeshStandardMaterial?Ut:Ft).get(I.envMap||xt.environment),xt.envMapRotation=xt.environment!==null&&I.envMap===null?st.environmentRotation:I.envMapRotation,ne===void 0&&(I.addEventListener("dispose",at),ne=new Map,xt.programs=ne);let ie=ne.get(Vt);if(ie!==void 0){if(xt.currentProgram===ie&&xt.lightsStateVersion===kt)return yl(I,Yt),ie}else Yt.uniforms=mt.getUniforms(I),I.onBeforeCompile(Yt,y),ie=mt.acquireProgram(Yt,Vt),ne.set(Vt,ie),xt.uniforms=Yt.uniforms;const $t=xt.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&($t.clippingPlanes=It.uniform),yl(I,Yt),xt.needsLights=e0(I),xt.lightsStateVersion=kt,xt.needsLights&&($t.ambientLightColor.value=lt.state.ambient,$t.lightProbe.value=lt.state.probe,$t.directionalLights.value=lt.state.directional,$t.directionalLightShadows.value=lt.state.directionalShadow,$t.spotLights.value=lt.state.spot,$t.spotLightShadows.value=lt.state.spotShadow,$t.rectAreaLights.value=lt.state.rectArea,$t.ltc_1.value=lt.state.rectAreaLTC1,$t.ltc_2.value=lt.state.rectAreaLTC2,$t.pointLights.value=lt.state.point,$t.pointLightShadows.value=lt.state.pointShadow,$t.hemisphereLights.value=lt.state.hemi,$t.directionalShadowMap.value=lt.state.directionalShadowMap,$t.directionalShadowMatrix.value=lt.state.directionalShadowMatrix,$t.spotShadowMap.value=lt.state.spotShadowMap,$t.spotLightMatrix.value=lt.state.spotLightMatrix,$t.spotLightMap.value=lt.state.spotLightMap,$t.pointShadowMap.value=lt.state.pointShadowMap,$t.pointShadowMatrix.value=lt.state.pointShadowMatrix),xt.currentProgram=ie,xt.uniformsList=null,ie}function vl(I){if(I.uniformsList===null){const st=I.currentProgram.getUniforms();I.uniformsList=Zr.seqWithValue(st.seq,I.uniforms)}return I.uniformsList}function yl(I,st){const gt=ft.get(I);gt.outputColorSpace=st.outputColorSpace,gt.batching=st.batching,gt.batchingColor=st.batchingColor,gt.instancing=st.instancing,gt.instancingColor=st.instancingColor,gt.instancingMorph=st.instancingMorph,gt.skinning=st.skinning,gt.morphTargets=st.morphTargets,gt.morphNormals=st.morphNormals,gt.morphColors=st.morphColors,gt.morphTargetsCount=st.morphTargetsCount,gt.numClippingPlanes=st.numClippingPlanes,gt.numIntersection=st.numClipIntersection,gt.vertexAlphas=st.vertexAlphas,gt.vertexTangents=st.vertexTangents,gt.toneMapping=st.toneMapping}function Qh(I,st,gt,xt,lt){st.isScene!==!0&&(st=ut),_t.resetTextureUnits();const Lt=st.fog,kt=xt.isMeshStandardMaterial?st.environment:null,Yt=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ps,Vt=(xt.isMeshStandardMaterial?Ut:Ft).get(xt.envMap||kt),ne=xt.vertexColors===!0&&!!gt.attributes.color&&gt.attributes.color.itemSize===4,ie=!!gt.attributes.tangent&&(!!xt.normalMap||xt.anisotropy>0),$t=!!gt.morphAttributes.position,de=!!gt.morphAttributes.normal,Me=!!gt.morphAttributes.color;let Ne=Si;xt.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ne=y.toneMapping);const Pe=gt.morphAttributes.position||gt.morphAttributes.normal||gt.morphAttributes.color,Re=Pe!==void 0?Pe.length:0,te=ft.get(xt),Le=u.state.lights;if(F===!0&&(q===!0||I!==b)){const $e=I===b&&xt.id===v;It.setState(xt,I,$e)}let xe=!1;xt.version===te.__version?(te.needsLights&&te.lightsStateVersion!==Le.state.version||te.outputColorSpace!==Yt||lt.isBatchedMesh&&te.batching===!1||!lt.isBatchedMesh&&te.batching===!0||lt.isBatchedMesh&&te.batchingColor===!0&&lt.colorTexture===null||lt.isBatchedMesh&&te.batchingColor===!1&&lt.colorTexture!==null||lt.isInstancedMesh&&te.instancing===!1||!lt.isInstancedMesh&&te.instancing===!0||lt.isSkinnedMesh&&te.skinning===!1||!lt.isSkinnedMesh&&te.skinning===!0||lt.isInstancedMesh&&te.instancingColor===!0&&lt.instanceColor===null||lt.isInstancedMesh&&te.instancingColor===!1&&lt.instanceColor!==null||lt.isInstancedMesh&&te.instancingMorph===!0&&lt.morphTexture===null||lt.isInstancedMesh&&te.instancingMorph===!1&&lt.morphTexture!==null||te.envMap!==Vt||xt.fog===!0&&te.fog!==Lt||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==It.numPlanes||te.numIntersection!==It.numIntersection)||te.vertexAlphas!==ne||te.vertexTangents!==ie||te.morphTargets!==$t||te.morphNormals!==de||te.morphColors!==Me||te.toneMapping!==Ne||te.morphTargetsCount!==Re)&&(xe=!0):(xe=!0,te.__version=xt.version);let cn=te.currentProgram;xe===!0&&(cn=pr(xt,st,lt));let $i=!1,hn=!1,Us=!1;const Ie=cn.getUniforms(),vn=te.uniforms;if(Q.useProgram(cn.program)&&($i=!0,hn=!0,Us=!0),xt.id!==v&&(v=xt.id,hn=!0),$i||b!==I){Q.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Ie.setValue(T,"projectionMatrix",I.projectionMatrix),Ie.setValue(T,"viewMatrix",I.matrixWorldInverse);const on=Ie.map.cameraPosition;on!==void 0&&on.setValue(T,U.setFromMatrixPosition(I.matrixWorld)),Y.logarithmicDepthBuffer&&Ie.setValue(T,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(xt.isMeshPhongMaterial||xt.isMeshToonMaterial||xt.isMeshLambertMaterial||xt.isMeshBasicMaterial||xt.isMeshStandardMaterial||xt.isShaderMaterial)&&Ie.setValue(T,"isOrthographic",I.isOrthographicCamera===!0),b!==I&&(b=I,hn=!0,Us=!0)}if(lt.isSkinnedMesh){Ie.setOptional(T,lt,"bindMatrix"),Ie.setOptional(T,lt,"bindMatrixInverse");const $e=lt.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),Ie.setValue(T,"boneTexture",$e.boneTexture,_t))}lt.isBatchedMesh&&(Ie.setOptional(T,lt,"batchingTexture"),Ie.setValue(T,"batchingTexture",lt._matricesTexture,_t),Ie.setOptional(T,lt,"batchingIdTexture"),Ie.setValue(T,"batchingIdTexture",lt._indirectTexture,_t),Ie.setOptional(T,lt,"batchingColorTexture"),lt._colorsTexture!==null&&Ie.setValue(T,"batchingColorTexture",lt._colorsTexture,_t));const yn=gt.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&Ct.update(lt,gt,cn),(hn||te.receiveShadow!==lt.receiveShadow)&&(te.receiveShadow=lt.receiveShadow,Ie.setValue(T,"receiveShadow",lt.receiveShadow)),xt.isMeshGouraudMaterial&&xt.envMap!==null&&(vn.envMap.value=Vt,vn.flipEnvMap.value=Vt.isCubeTexture&&Vt.isRenderTargetTexture===!1?-1:1),xt.isMeshStandardMaterial&&xt.envMap===null&&st.environment!==null&&(vn.envMapIntensity.value=st.environmentIntensity),hn&&(Ie.setValue(T,"toneMappingExposure",y.toneMappingExposure),te.needsLights&&t0(vn,Us),Lt&&xt.fog===!0&&wt.refreshFogUniforms(vn,Lt),wt.refreshMaterialUniforms(vn,xt,it,dt,u.state.transmissionRenderTarget[I.id]),Zr.upload(T,vl(te),vn,_t)),xt.isShaderMaterial&&xt.uniformsNeedUpdate===!0&&(Zr.upload(T,vl(te),vn,_t),xt.uniformsNeedUpdate=!1),xt.isSpriteMaterial&&Ie.setValue(T,"center",lt.center),Ie.setValue(T,"modelViewMatrix",lt.modelViewMatrix),Ie.setValue(T,"normalMatrix",lt.normalMatrix),Ie.setValue(T,"modelMatrix",lt.matrixWorld),xt.isShaderMaterial||xt.isRawShaderMaterial){const $e=xt.uniformsGroups;for(let on=0,co=$e.length;on<co;on++){const Pi=$e[on];oe.update(Pi,cn),oe.bind(Pi,cn)}}return cn}function t0(I,st){I.ambientLightColor.needsUpdate=st,I.lightProbe.needsUpdate=st,I.directionalLights.needsUpdate=st,I.directionalLightShadows.needsUpdate=st,I.pointLights.needsUpdate=st,I.pointLightShadows.needsUpdate=st,I.spotLights.needsUpdate=st,I.spotLightShadows.needsUpdate=st,I.rectAreaLights.needsUpdate=st,I.hemisphereLights.needsUpdate=st}function e0(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(I,st,gt){const xt=ft.get(I);xt.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,xt.__autoAllocateDepthBuffer===!1&&(xt.__useRenderToTexture=!1),ft.get(I.texture).__webglTexture=st,ft.get(I.depthTexture).__webglTexture=xt.__autoAllocateDepthBuffer?void 0:gt,xt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,st){const gt=ft.get(I);gt.__webglFramebuffer=st,gt.__useDefaultFramebuffer=st===void 0};const n0=T.createFramebuffer();this.setRenderTarget=function(I,st=0,gt=0){P=I,S=st,R=gt;let xt=!0,lt=null,Lt=!1,kt=!1;if(I){const Vt=ft.get(I);if(Vt.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(T.FRAMEBUFFER,null),xt=!1;else if(Vt.__webglFramebuffer===void 0)_t.setupRenderTarget(I);else if(Vt.__hasExternalTextures)_t.rebindTextures(I,ft.get(I.texture).__webglTexture,ft.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const $t=I.depthTexture;if(Vt.__boundDepthTexture!==$t){if($t!==null&&ft.has($t)&&(I.width!==$t.image.width||I.height!==$t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_t.setupDepthRenderbuffer(I)}}const ne=I.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(kt=!0);const ie=ft.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(ie[st])?lt=ie[st][gt]:lt=ie[st],Lt=!0):I.samples>0&&_t.useMultisampledRTT(I)===!1?lt=ft.get(I).__webglMultisampledFramebuffer:Array.isArray(ie)?lt=ie[gt]:lt=ie,N.copy(I.viewport),k.copy(I.scissor),H=I.scissorTest}else N.copy(z).multiplyScalar(it).floor(),k.copy(W).multiplyScalar(it).floor(),H=C;if(gt!==0&&(lt=n0),Q.bindFramebuffer(T.FRAMEBUFFER,lt)&&xt&&Q.drawBuffers(I,lt),Q.viewport(N),Q.scissor(k),Q.setScissorTest(H),Lt){const Vt=ft.get(I.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+st,Vt.__webglTexture,gt)}else if(kt){const Vt=st;for(let ne=0;ne<I.textures.length;ne++){const ie=ft.get(I.textures[ne]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+ne,ie.__webglTexture,gt,Vt)}}else if(I!==null&&gt!==0){const Vt=ft.get(I.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Vt.__webglTexture,gt)}v=-1},this.readRenderTargetPixels=function(I,st,gt,xt,lt,Lt,kt,Yt=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=ft.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&kt!==void 0&&(Vt=Vt[kt]),Vt){Q.bindFramebuffer(T.FRAMEBUFFER,Vt);try{const ne=I.textures[Yt],ie=ne.format,$t=ne.type;if(!Y.textureFormatReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Y.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}st>=0&&st<=I.width-xt&&gt>=0&&gt<=I.height-lt&&(I.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Yt),T.readPixels(st,gt,xt,lt,Zt.convert(ie),Zt.convert($t),Lt))}finally{const ne=P!==null?ft.get(P).__webglFramebuffer:null;Q.bindFramebuffer(T.FRAMEBUFFER,ne)}}},this.readRenderTargetPixelsAsync=async function(I,st,gt,xt,lt,Lt,kt,Yt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=ft.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&kt!==void 0&&(Vt=Vt[kt]),Vt)if(st>=0&&st<=I.width-xt&&gt>=0&&gt<=I.height-lt){Q.bindFramebuffer(T.FRAMEBUFFER,Vt);const ne=I.textures[Yt],ie=ne.format,$t=ne.type;if(!Y.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Y.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const de=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,de),T.bufferData(T.PIXEL_PACK_BUFFER,Lt.byteLength,T.STREAM_READ),I.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Yt),T.readPixels(st,gt,xt,lt,Zt.convert(ie),Zt.convert($t),0);const Me=P!==null?ft.get(P).__webglFramebuffer:null;Q.bindFramebuffer(T.FRAMEBUFFER,Me);const Ne=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await au(T,Ne,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,de),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,Lt),T.deleteBuffer(de),T.deleteSync(Ne),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,st=null,gt=0){const xt=Math.pow(2,-gt),lt=Math.floor(I.image.width*xt),Lt=Math.floor(I.image.height*xt),kt=st!==null?st.x:0,Yt=st!==null?st.y:0;_t.setTexture2D(I,0),T.copyTexSubImage2D(T.TEXTURE_2D,gt,0,0,kt,Yt,lt,Lt),Q.unbindTexture()};const i0=T.createFramebuffer(),s0=T.createFramebuffer();this.copyTextureToTexture=function(I,st,gt=null,xt=null,lt=0,Lt=null){Lt===null&&(lt!==0?(rr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Lt=lt,lt=0):Lt=0);let kt,Yt,Vt,ne,ie,$t,de,Me,Ne;const Pe=I.isCompressedTexture?I.mipmaps[Lt]:I.image;if(gt!==null)kt=gt.max.x-gt.min.x,Yt=gt.max.y-gt.min.y,Vt=gt.isBox3?gt.max.z-gt.min.z:1,ne=gt.min.x,ie=gt.min.y,$t=gt.isBox3?gt.min.z:0;else{const yn=Math.pow(2,-lt);kt=Math.floor(Pe.width*yn),Yt=Math.floor(Pe.height*yn),I.isDataArrayTexture?Vt=Pe.depth:I.isData3DTexture?Vt=Math.floor(Pe.depth*yn):Vt=1,ne=0,ie=0,$t=0}xt!==null?(de=xt.x,Me=xt.y,Ne=xt.z):(de=0,Me=0,Ne=0);const Re=Zt.convert(st.format),te=Zt.convert(st.type);let Le;st.isData3DTexture?(_t.setTexture3D(st,0),Le=T.TEXTURE_3D):st.isDataArrayTexture||st.isCompressedArrayTexture?(_t.setTexture2DArray(st,0),Le=T.TEXTURE_2D_ARRAY):(_t.setTexture2D(st,0),Le=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,st.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,st.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,st.unpackAlignment);const xe=T.getParameter(T.UNPACK_ROW_LENGTH),cn=T.getParameter(T.UNPACK_IMAGE_HEIGHT),$i=T.getParameter(T.UNPACK_SKIP_PIXELS),hn=T.getParameter(T.UNPACK_SKIP_ROWS),Us=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,Pe.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Pe.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,ne),T.pixelStorei(T.UNPACK_SKIP_ROWS,ie),T.pixelStorei(T.UNPACK_SKIP_IMAGES,$t);const Ie=I.isDataArrayTexture||I.isData3DTexture,vn=st.isDataArrayTexture||st.isData3DTexture;if(I.isDepthTexture){const yn=ft.get(I),$e=ft.get(st),on=ft.get(yn.__renderTarget),co=ft.get($e.__renderTarget);Q.bindFramebuffer(T.READ_FRAMEBUFFER,on.__webglFramebuffer),Q.bindFramebuffer(T.DRAW_FRAMEBUFFER,co.__webglFramebuffer);for(let Pi=0;Pi<Vt;Pi++)Ie&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ft.get(I).__webglTexture,lt,$t+Pi),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ft.get(st).__webglTexture,Lt,Ne+Pi)),T.blitFramebuffer(ne,ie,kt,Yt,de,Me,kt,Yt,T.DEPTH_BUFFER_BIT,T.NEAREST);Q.bindFramebuffer(T.READ_FRAMEBUFFER,null),Q.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(lt!==0||I.isRenderTargetTexture||ft.has(I)){const yn=ft.get(I),$e=ft.get(st);Q.bindFramebuffer(T.READ_FRAMEBUFFER,i0),Q.bindFramebuffer(T.DRAW_FRAMEBUFFER,s0);for(let on=0;on<Vt;on++)Ie?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,yn.__webglTexture,lt,$t+on):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,yn.__webglTexture,lt),vn?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,$e.__webglTexture,Lt,Ne+on):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,$e.__webglTexture,Lt),lt!==0?T.blitFramebuffer(ne,ie,kt,Yt,de,Me,kt,Yt,T.COLOR_BUFFER_BIT,T.NEAREST):vn?T.copyTexSubImage3D(Le,Lt,de,Me,Ne+on,ne,ie,kt,Yt):T.copyTexSubImage2D(Le,Lt,de,Me,ne,ie,kt,Yt);Q.bindFramebuffer(T.READ_FRAMEBUFFER,null),Q.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else vn?I.isDataTexture||I.isData3DTexture?T.texSubImage3D(Le,Lt,de,Me,Ne,kt,Yt,Vt,Re,te,Pe.data):st.isCompressedArrayTexture?T.compressedTexSubImage3D(Le,Lt,de,Me,Ne,kt,Yt,Vt,Re,Pe.data):T.texSubImage3D(Le,Lt,de,Me,Ne,kt,Yt,Vt,Re,te,Pe):I.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,Lt,de,Me,kt,Yt,Re,te,Pe.data):I.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,Lt,de,Me,Pe.width,Pe.height,Re,Pe.data):T.texSubImage2D(T.TEXTURE_2D,Lt,de,Me,kt,Yt,Re,te,Pe);T.pixelStorei(T.UNPACK_ROW_LENGTH,xe),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,cn),T.pixelStorei(T.UNPACK_SKIP_PIXELS,$i),T.pixelStorei(T.UNPACK_SKIP_ROWS,hn),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Us),Lt===0&&st.generateMipmaps&&T.generateMipmap(Le),Q.unbindTexture()},this.initRenderTarget=function(I){ft.get(I).__webglFramebuffer===void 0&&_t.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?_t.setTextureCube(I,0):I.isData3DTexture?_t.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?_t.setTexture2DArray(I,0):_t.setTexture2D(I,0),Q.unbindTexture()},this.resetState=function(){S=0,R=0,P=null,Q.reset(),Ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}}const Cc={type:"change"},hl={type:"start"},wh={type:"end"},Vr=new jc,Pc=new yi,mm=Math.cos(70*qn.DEG2RAD),Be=new V,an=2*Math.PI,Ee={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Xo=1e-6;class gm extends _h{constructor(t,e=null){super(t,e),this.state=Ee.NONE,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ss.ROTATE,MIDDLE:Ss.DOLLY,RIGHT:Ss.PAN},this.touches={ONE:bs.ROTATE,TWO:bs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new Tn,this._lastTargetPosition=new V,this._quat=new Tn().setFromUnitVectors(t.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new sc,this._sphericalDelta=new sc,this._scale=1,this._panOffset=new V,this._rotateStart=new Et,this._rotateEnd=new Et,this._rotateDelta=new Et,this._panStart=new Et,this._panEnd=new Et,this._panDelta=new Et,this._dollyStart=new Et,this._dollyEnd=new Et,this._dollyDelta=new Et,this._dollyDirection=new V,this._mouse=new Et,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=_m.bind(this),this._onPointerDown=xm.bind(this),this._onPointerUp=vm.bind(this),this._onContextMenu=Tm.bind(this),this._onMouseWheel=Mm.bind(this),this._onKeyDown=Sm.bind(this),this._onTouchStart=wm.bind(this),this._onTouchMove=Em.bind(this),this._onMouseDown=ym.bind(this),this._onMouseMove=bm.bind(this),this._interceptControlDown=Am.bind(this),this._interceptControlUp=Rm.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Cc),this.update(),this.state=Ee.NONE}update(t=null){const e=this.object.position;Be.copy(e).sub(this.target),Be.applyQuaternion(this._quat),this._spherical.setFromVector3(Be),this.autoRotate&&this.state===Ee.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=an:n>Math.PI&&(n-=an),s<-Math.PI?s+=an:s>Math.PI&&(s-=an),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Be.setFromSpherical(this._spherical),Be.applyQuaternion(this._quatInverse),e.copy(this.target).add(Be),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Be.length();o=this._clampDistance(a*this._scale);const c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const a=new V(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const l=new V(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Be.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Vr.origin.copy(this.object.position),Vr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Vr.direction))<mm?this.object.lookAt(this.target):(Pc.setFromNormalAndCoplanarPoint(this.object.up,this.target),Vr.intersectPlane(Pc,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Xo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Xo||this._lastTargetPosition.distanceToSquared(this.target)>Xo?(this.dispatchEvent(Cc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?an/60*this.autoRotateSpeed*t:an/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Be.setFromMatrixColumn(e,0),Be.multiplyScalar(-t),this._panOffset.add(Be)}_panUp(t,e){this.screenSpacePanning===!0?Be.setFromMatrixColumn(e,1):(Be.setFromMatrixColumn(e,0),Be.crossVectors(this.object.up,Be)),Be.multiplyScalar(t),this._panOffset.add(Be)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Be.copy(s).sub(this.target);let r=Be.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(an*this._rotateDelta.x/e.clientHeight),this._rotateUp(an*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(an*this._rotateDelta.x/e.clientHeight),this._rotateUp(an*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Et,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function xm(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function _m(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function vm(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(wh),this.state=Ee.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function ym(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ss.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ee.DOLLY;break;case Ss.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ee.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ee.ROTATE}break;case Ss.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ee.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ee.PAN}break;default:this.state=Ee.NONE}this.state!==Ee.NONE&&this.dispatchEvent(hl)}function bm(i){switch(this.state){case Ee.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ee.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ee.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Mm(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ee.NONE||(i.preventDefault(),this.dispatchEvent(hl),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(wh))}function Sm(i){this.enabled!==!1&&this._handleKeyDown(i)}function wm(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case bs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Ee.TOUCH_ROTATE;break;case bs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Ee.TOUCH_PAN;break;default:this.state=Ee.NONE}break;case 2:switch(this.touches.TWO){case bs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ee.TOUCH_DOLLY_PAN;break;case bs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ee.TOUCH_DOLLY_ROTATE;break;default:this.state=Ee.NONE}break;default:this.state=Ee.NONE}this.state!==Ee.NONE&&this.dispatchEvent(hl)}function Em(i){switch(this._trackPointer(i),this.state){case Ee.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ee.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ee.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ee.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ee.NONE}}function Tm(i){this.enabled!==!1&&i.preventDefault()}function Am(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Rm(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const _s=new Rn(0,0,0,"YXZ"),vs=new V,Cm={type:"change"},Pm={type:"lock"},Lm={type:"unlock"},Lc=.002,Ic=Math.PI/2;class Im extends _h{constructor(t,e=null){super(t,e),this.isLocked=!1,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.pointerSpeed=1,this._onMouseMove=Dm.bind(this),this._onPointerlockChange=qm.bind(this),this._onPointerlockError=Um.bind(this),this.domElement!==null&&this.connect(this.domElement)}connect(t){super.connect(t),this.domElement.ownerDocument.addEventListener("mousemove",this._onMouseMove),this.domElement.ownerDocument.addEventListener("pointerlockchange",this._onPointerlockChange),this.domElement.ownerDocument.addEventListener("pointerlockerror",this._onPointerlockError)}disconnect(){this.domElement.ownerDocument.removeEventListener("mousemove",this._onMouseMove),this.domElement.ownerDocument.removeEventListener("pointerlockchange",this._onPointerlockChange),this.domElement.ownerDocument.removeEventListener("pointerlockerror",this._onPointerlockError)}dispose(){this.disconnect()}getDirection(t){return t.set(0,0,-1).applyQuaternion(this.object.quaternion)}moveForward(t){if(this.enabled===!1)return;const e=this.object;vs.setFromMatrixColumn(e.matrix,0),vs.crossVectors(e.up,vs),e.position.addScaledVector(vs,t)}moveRight(t){if(this.enabled===!1)return;const e=this.object;vs.setFromMatrixColumn(e.matrix,0),e.position.addScaledVector(vs,t)}lock(t=!1){this.domElement.requestPointerLock({unadjustedMovement:t})}unlock(){this.domElement.ownerDocument.exitPointerLock()}}function Dm(i){if(this.enabled===!1||this.isLocked===!1)return;const t=this.object;_s.setFromQuaternion(t.quaternion),_s.y-=i.movementX*Lc*this.pointerSpeed,_s.x-=i.movementY*Lc*this.pointerSpeed,_s.x=Math.max(Ic-this.maxPolarAngle,Math.min(Ic-this.minPolarAngle,_s.x)),t.quaternion.setFromEuler(_s),this.dispatchEvent(Cm)}function qm(){this.domElement.ownerDocument.pointerLockElement===this.domElement?(this.dispatchEvent(Pm),this.isLocked=!0):(this.dispatchEvent(Lm),this.isLocked=!1)}function Um(){console.error("THREE.PointerLockControls: Unable to use Pointer Lock API")}class Nm extends ih{constructor(){super();const t=new Jn;t.deleteAttribute("uv");const e=new _n({side:sn}),n=new _n,s=new Tf(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new fe(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new io(t,n,6),a=new ke;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const c=new fe(t,ys(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const l=new fe(t,ys(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const h=new fe(t,ys(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const f=new fe(t,ys(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);const p=new fe(t,ys(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);const d=new fe(t,ys(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function ys(i){return new xf({color:0,emissive:16777215,emissiveIntensity:i})}const Eh=(i,t,e=[])=>{const n=document.createElementNS("http://www.w3.org/2000/svg",i);return Object.keys(t).forEach(s=>{n.setAttribute(s,String(t[s]))}),e.length&&e.forEach(s=>{const r=Eh(...s);n.appendChild(r)}),n};var Om=([i,t,e])=>Eh(i,t,e);const Fm=i=>Array.from(i.attributes).reduce((t,e)=>(t[e.name]=e.value,t),{}),zm=i=>typeof i=="string"?i:!i||!i.class?"":i.class&&typeof i.class=="string"?i.class.split(" "):i.class&&Array.isArray(i.class)?i.class:"",Bm=i=>i.flatMap(zm).map(e=>e.trim()).filter(Boolean).filter((e,n,s)=>s.indexOf(e)===n).join(" "),km=i=>i.replace(/(\w)(\w*)(_|-|\s*)/g,(t,e,n)=>e.toUpperCase()+n.toLowerCase()),Dc=(i,{nameAttr:t,icons:e,attrs:n})=>{const s=i.getAttribute(t);if(s==null)return;const r=km(s),o=e[r];if(!o)return console.warn(`${i.outerHTML} icon name was not found in the provided icons object.`);const a=Fm(i),[c,l,h]=o,f={...l,"data-lucide":s,...n,...a},p=Bm(["lucide",`lucide-${s}`,a,n]);p&&Object.assign(f,{class:p});const d=Om([c,f,h]);return i.parentNode?.replaceChild(d,i)};const qs={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};const Hm=["svg",qs,[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]]];const Vm=["svg",qs,[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]]];const Gm=["svg",qs,[["path",{d:"M5 3v16h16"}],["path",{d:"m5 19 6-6"}],["path",{d:"m2 6 3-3 3 3"}],["path",{d:"m18 16 3 3-3 3"}]]];const Wm=["svg",qs,[["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}],["path",{d:"M10.4 21.9a10 10 0 0 0 9.941-15.416"}],["path",{d:"M13.5 2.1a10 10 0 0 0-9.841 15.416"}]]];const Xm=["svg",qs,[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]]];const Ym=["svg",qs,[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]];const Zm=({icons:i={},nameAttr:t="data-lucide",attrs:e={}}={})=>{if(!Object.values(i).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof document>"u")throw new Error("`createIcons()` only works in a browser environment.");const n=document.querySelectorAll(`[${t}]`);if(Array.from(n).forEach(s=>Dc(s,{nameAttr:t,icons:i,attrs:e})),t==="data-lucide"){const s=document.querySelectorAll("[icon-name]");s.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(s).forEach(r=>Dc(r,{nameAttr:"icon-name",icons:i,attrs:e})))}},Xs=new V;function Mn(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Xs.copy(t),Xs[n]=0,Xs.normalize();const l=.5*o/(o+a),h=1-Xs.angleTo(i)/c;return Math.sign(Xs[e])===1?h*l:a/(o+a)+l+l*(1-h)}class wi extends Jn{constructor(t=1,e=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new V,l=new V,h=new V(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,p=this.attributes.normal.array,d=this.attributes.uv.array,x=f.length/6,g=new V,m=.5/o;for(let u=0,E=0;u<f.length;u+=3,E+=2)switch(c.fromArray(f,u),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),f[u+0]=h.x*Math.sign(c.x)+l.x*r,f[u+1]=h.y*Math.sign(c.y)+l.y*r,f[u+2]=h.z*Math.sign(c.z)+l.z*r,p[u+0]=l.x,p[u+1]=l.y,p[u+2]=l.z,Math.floor(u/x)){case 0:g.set(1,0,0),d[E+0]=Mn(g,l,"z","y",r,n),d[E+1]=1-Mn(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),d[E+0]=1-Mn(g,l,"z","y",r,n),d[E+1]=1-Mn(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),d[E+0]=1-Mn(g,l,"x","z",r,t),d[E+1]=Mn(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),d[E+0]=1-Mn(g,l,"x","z",r,t),d[E+1]=1-Mn(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),d[E+0]=1-Mn(g,l,"x","y",r,t),d[E+1]=1-Mn(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),d[E+0]=Mn(g,l,"x","y",r,t),d[E+1]=1-Mn(g,l,"y","x",r,e);break}}static fromJSON(t){return new wi(t.width,t.height,t.depth,t.segments,t.radius)}}const Oi=2,Ts=2.4,Rt={red:"#db221e",yellow:"#ffd500",blue:"#0063bd",azure:"#00a2d9",green:"#24963d",lime:"#83bc24",forest:"#16713c",white:"#f4f4ec",black:"#202b33",gray:"#a8b3ba",stone:"#cbd1d3",purple:"#7045ad",pink:"#ec75b7",orange:"#f88713",sand:"#eacb8b",brown:"#75452d",water:"#12b8df",navy:"#164e8f"},jm={box:new wi(1,1,1,2,.022),stud:new rl([new Et(0,0),new Et(.56,0),new Et(.6,.045),new Et(.6,.3),new Et(.57,.36),new Et(0,.36)],16),cylinder:new we(1,1,1,20)},qc=new V(0,1,0);class Xt{constructor(t,e,n=new ge){this.root=t,this.batch=e??{buckets:new Map,materials:new Map},this.transform=n}root;batch;transform;at(t,e,n,s=0,r=1){const o=new ge().compose(new V(t,e,n),new Tn().setFromAxisAngle(qc,s),new V(r,r,r));return new Xt(this.root,this.batch,this.transform.clone().multiply(o))}add(t,e,n,s,r=new Tn){const o=`${t}:${e}`;let a=this.batch.buckets.get(o);a||(a={shape:t,color:e,matrices:[]},this.batch.buckets.set(o,a)),a.matrices.push(this.transform.clone().multiply(new ge().compose(n,r,s)))}box(t,e,n,s,r,o,a){this.add("box",a,new V(t,e+r/2,n),new V(s,r,o))}cylinder(t,e,n,s,r,o){this.add("cylinder",o,new V(t,e+r/2,n),new V(s,r,s))}stud(t,e,n,s){this.add("stud",s,new V(t,e,n),new V(1,1,1))}brick(t,e,n,s,r,o,a=Ts,c=!0){if(this.box(t,e+.035,n,s*Oi-.08,a-.07,r*Oi-.08,o),c)for(let l=0;l<s;l++)for(let h=0;h<r;h++)this.stud(t+(l-(s-1)/2)*Oi,e+a-.035,n+(h-(r-1)/2)*Oi,o)}beam(t,e,n,s,r){const o=e.clone().sub(t);this.add("box",r,t.clone().add(e).multiplyScalar(.5),new V(n,o.length(),s),new Tn().setFromUnitVectors(qc,o.normalize()))}wall(t,e,n,s,r,o,a=0){const c=this.at(t,e,n,a);for(let l=0;l<r;l++){let h=0;for(;h<s;){const f=Math.min(s-h,l%2&&h===0?2:4);c.brick((h+f/2-s/2)*Oi,l*Ts,0,f,1,o[l%o.length],Ts,l===r-1),h+=f}}}building(t,e,n,s){this.wall(0,0,-(e-1),t,n,s),this.wall(0,0,e-1,t,n,s),this.wall(-(t-1),0,0,e-2,n,s,Math.PI/2),this.wall(t-1,0,0,e-2,n,s,Math.PI/2)}roof(t,e,n,s){for(let r=0;r<Math.ceil(Math.min(t,e)/2);r++){const o=t-r*2,a=e-r*2;for(let c=0;c<a;c++)for(let l=0;l<o;l+=2){const h=Math.min(2,o-l);this.brick((l+h/2-o/2)*Oi,n+r*.8,(c-(a-1)/2)*Oi,h,1,s,.8)}}}finish(){for(const{shape:t,color:e,matrices:n}of this.batch.buckets.values()){let s=this.batch.materials.get(e);s||(s=new so({color:e,roughness:.28,metalness:0,clearcoat:.32,clearcoatRoughness:.23,envMapIntensity:.6}),this.batch.materials.set(e,s));const r=new io(jm[t],s,n.length);n.forEach((o,a)=>r.setMatrixAt(a,o)),r.instanceMatrix.needsUpdate=!0,r.castShadow=!0,r.receiveShadow=!0,r.name=`lego-${t}`,this.root.add(r)}}}class ul extends al{constructor(t){super(t)}load(t,e,n,s){const r=this,o=new Sf(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(a){const c=r.parse(JSON.parse(a));e&&e(c)},n,s)}parse(t){return new Km(t)}}class Km{constructor(t){this.isFont=!0,this.type="Font",this.data=t}generateShapes(t,e=100){const n=[],s=Jm(t,e,this.data);for(let r=0,o=s.length;r<o;r++)n.push(...s[r].toShapes());return n}}function Jm(i,t,e){const n=Array.from(i),s=t/e.resolution,r=(e.boundingBox.yMax-e.boundingBox.yMin+e.underlineThickness)*s,o=[];let a=0,c=0;for(let l=0;l<n.length;l++){const h=n[l];if(h===`
`)a=0,c-=r;else{const f=$m(h,s,a,c,e);a+=f.offsetX,o.push(f.path)}}return o}function $m(i,t,e,n,s){const r=s.glyphs[i]||s.glyphs["?"];if(!r){console.error('THREE.Font: character "'+i+'" does not exists in font family '+s.familyName+".");return}const o=new Lf;let a,c,l,h,f,p,d,x;if(r.o){const g=r._cachedOutline||(r._cachedOutline=r.o.split(" "));for(let m=0,u=g.length;m<u;)switch(g[m++]){case"m":a=g[m++]*t+e,c=g[m++]*t+n,o.moveTo(a,c);break;case"l":a=g[m++]*t+e,c=g[m++]*t+n,o.lineTo(a,c);break;case"q":l=g[m++]*t+e,h=g[m++]*t+n,f=g[m++]*t+e,p=g[m++]*t+n,o.quadraticCurveTo(f,p,l,h);break;case"b":l=g[m++]*t+e,h=g[m++]*t+n,f=g[m++]*t+e,p=g[m++]*t+n,d=g[m++]*t+e,x=g[m++]*t+n,o.bezierCurveTo(f,p,d,x,l,h);break}}return{offsetX:r.ha*t,path:o}}class fl extends We{constructor(t,e={}){const n=e.font;if(n===void 0)super();else{const s=n.generateShapes(t,e.size);e.depth===void 0&&(e.depth=50),e.bevelThickness===void 0&&(e.bevelThickness=10),e.bevelSize===void 0&&(e.bevelSize=8),e.bevelEnabled===void 0&&(e.bevelEnabled=!1),super(s,e)}this.type="TextGeometry"}}const Qm=JSON.parse('{"0":{"x_min":51,"x_max":779,"ha":828,"o":"m 415 -26 q 142 129 242 -26 q 51 476 51 271 q 141 825 51 683 q 415 984 242 984 q 687 825 585 984 q 779 476 779 682 q 688 131 779 271 q 415 -26 587 -26 m 415 137 q 529 242 485 137 q 568 477 568 338 q 530 713 568 619 q 415 821 488 821 q 303 718 344 821 q 262 477 262 616 q 301 237 262 337 q 415 137 341 137 "},"1":{"x_min":197.609375,"x_max":628,"ha":828,"o":"m 628 0 l 434 0 l 434 674 l 197 674 l 197 810 q 373 837 318 810 q 468 984 450 876 l 628 984 l 628 0 "},"2":{"x_min":64,"x_max":764,"ha":828,"o":"m 764 685 q 675 452 764 541 q 484 325 637 415 q 307 168 357 250 l 754 168 l 754 0 l 64 0 q 193 301 64 175 q 433 480 202 311 q 564 673 564 576 q 519 780 564 737 q 416 824 475 824 q 318 780 358 824 q 262 633 270 730 l 80 633 q 184 903 80 807 q 415 988 276 988 q 654 907 552 988 q 764 685 764 819 "},"3":{"x_min":61,"x_max":767,"ha":828,"o":"m 767 290 q 653 51 767 143 q 402 -32 548 -32 q 168 48 262 -32 q 61 300 61 140 l 250 300 q 298 173 250 219 q 405 132 343 132 q 514 169 471 132 q 563 282 563 211 q 491 405 563 369 q 343 432 439 432 l 343 568 q 472 592 425 568 q 534 701 534 626 q 493 793 534 758 q 398 829 453 829 q 306 789 344 829 q 268 669 268 749 l 80 669 q 182 909 80 823 q 410 986 274 986 q 633 916 540 986 q 735 719 735 840 q 703 608 735 656 q 615 522 672 561 q 727 427 687 486 q 767 290 767 369 "},"4":{"x_min":53,"x_max":775.21875,"ha":828,"o":"m 775 213 l 660 213 l 660 0 l 470 0 l 470 213 l 53 213 l 53 384 l 416 958 l 660 958 l 660 370 l 775 370 l 775 213 m 474 364 l 474 786 l 204 363 l 474 364 "},"5":{"x_min":59,"x_max":767,"ha":828,"o":"m 767 319 q 644 59 767 158 q 382 -29 533 -29 q 158 43 247 -29 q 59 264 59 123 l 252 264 q 295 165 252 201 q 400 129 339 129 q 512 172 466 129 q 564 308 564 220 q 514 437 564 387 q 398 488 464 488 q 329 472 361 488 q 271 420 297 456 l 93 428 l 157 958 l 722 958 l 722 790 l 295 790 l 271 593 q 348 635 306 621 q 431 649 389 649 q 663 551 560 649 q 767 319 767 453 "},"6":{"x_min":57,"x_max":771,"ha":828,"o":"m 744 734 l 544 734 q 500 802 533 776 q 425 828 466 828 q 315 769 359 828 q 264 571 264 701 q 451 638 343 638 q 691 537 602 638 q 771 315 771 449 q 683 79 771 176 q 420 -29 586 -29 q 134 123 227 -29 q 57 455 57 250 q 184 865 57 721 q 452 988 293 988 q 657 916 570 988 q 744 734 744 845 m 426 128 q 538 178 498 128 q 578 300 578 229 q 538 422 578 372 q 415 479 493 479 q 303 430 342 479 q 264 313 264 381 q 308 184 264 240 q 426 128 352 128 "},"7":{"x_min":65.28125,"x_max":762.5,"ha":828,"o":"m 762 808 q 521 435 604 626 q 409 0 438 244 l 205 0 q 313 422 227 234 q 548 789 387 583 l 65 789 l 65 958 l 762 958 l 762 808 "},"8":{"x_min":57,"x_max":770,"ha":828,"o":"m 625 516 q 733 416 697 477 q 770 284 770 355 q 675 69 770 161 q 415 -29 574 -29 q 145 65 244 -29 q 57 273 57 150 q 93 413 57 350 q 204 516 130 477 q 112 609 142 556 q 83 718 83 662 q 177 905 83 824 q 414 986 272 986 q 650 904 555 986 q 745 715 745 822 q 716 608 745 658 q 625 516 688 558 m 414 590 q 516 624 479 590 q 553 706 553 659 q 516 791 553 755 q 414 828 480 828 q 311 792 348 828 q 275 706 275 757 q 310 624 275 658 q 414 590 345 590 m 413 135 q 527 179 487 135 q 564 279 564 218 q 525 386 564 341 q 411 436 482 436 q 298 387 341 436 q 261 282 261 344 q 300 178 261 222 q 413 135 340 135 "},"9":{"x_min":58,"x_max":769,"ha":828,"o":"m 769 492 q 646 90 769 232 q 384 -33 539 -33 q 187 35 271 -33 q 83 224 98 107 l 282 224 q 323 154 286 182 q 404 127 359 127 q 513 182 471 127 q 563 384 563 248 q 475 335 532 355 q 372 315 418 315 q 137 416 224 315 q 58 642 58 507 q 144 877 58 781 q 407 984 239 984 q 694 827 602 984 q 769 492 769 699 m 416 476 q 525 521 488 476 q 563 632 563 566 q 521 764 563 709 q 403 826 474 826 q 297 773 337 826 q 258 649 258 720 q 295 530 258 577 q 416 476 339 476 "},"ο":{"x_min":0,"x_max":764,"ha":863,"o":"m 380 -25 q 105 87 211 -25 q 0 372 0 200 q 104 660 0 545 q 380 775 209 775 q 658 659 552 775 q 764 372 764 544 q 658 87 764 200 q 380 -25 552 -25 m 379 142 q 515 216 466 142 q 557 373 557 280 q 515 530 557 465 q 379 607 466 607 q 245 530 294 607 q 204 373 204 465 q 245 218 204 283 q 379 142 294 142 "},"S":{"x_min":0,"x_max":826,"ha":915,"o":"m 826 306 q 701 55 826 148 q 423 -29 587 -29 q 138 60 255 -29 q 0 318 13 154 l 208 318 q 288 192 216 238 q 437 152 352 152 q 559 181 506 152 q 623 282 623 217 q 466 411 623 372 q 176 487 197 478 q 18 719 18 557 q 136 958 18 869 q 399 1040 244 1040 q 670 956 561 1040 q 791 713 791 864 l 591 713 q 526 826 583 786 q 393 866 469 866 q 277 838 326 866 q 218 742 218 804 q 374 617 218 655 q 667 542 646 552 q 826 306 826 471 "},"¦":{"x_min":0,"x_max":143,"ha":240,"o":"m 143 462 l 0 462 l 0 984 l 143 984 l 143 462 m 143 -242 l 0 -242 l 0 280 l 143 280 l 143 -242 "},"/":{"x_min":196.109375,"x_max":632.5625,"ha":828,"o":"m 632 1040 l 289 -128 l 196 -128 l 538 1040 l 632 1040 "},"Τ":{"x_min":-0.609375,"x_max":808,"ha":878,"o":"m 808 831 l 508 831 l 508 0 l 298 0 l 298 831 l 0 831 l 0 1013 l 808 1013 l 808 831 "},"y":{"x_min":0,"x_max":738.890625,"ha":828,"o":"m 738 749 l 444 -107 q 361 -238 413 -199 q 213 -277 308 -277 q 156 -275 176 -277 q 120 -271 131 -271 l 120 -110 q 147 -113 134 -111 q 179 -116 161 -116 q 247 -91 226 -116 q 269 -17 269 -67 q 206 173 269 -4 q 84 515 162 301 q 0 749 41 632 l 218 749 l 376 207 l 529 749 l 738 749 "},"Π":{"x_min":0,"x_max":809,"ha":922,"o":"m 809 0 l 598 0 l 598 836 l 208 836 l 208 0 l 0 0 l 0 1012 l 809 1012 l 809 0 "},"ΐ":{"x_min":-162,"x_max":364,"ha":364,"o":"m 364 810 l 235 810 l 235 952 l 364 952 l 364 810 m 301 1064 l 86 810 l -12 810 l 123 1064 l 301 1064 m -33 810 l -162 810 l -162 952 l -33 952 l -33 810 m 200 0 l 0 0 l 0 748 l 200 748 l 200 0 "},"g":{"x_min":0,"x_max":724,"ha":839,"o":"m 724 48 q 637 -223 724 -142 q 357 -304 551 -304 q 140 -253 226 -304 q 23 -72 36 -192 l 243 -72 q 290 -127 255 -110 q 368 -144 324 -144 q 504 -82 470 -144 q 530 71 530 -38 l 530 105 q 441 25 496 51 q 319 0 386 0 q 79 115 166 0 q 0 377 0 219 q 77 647 0 534 q 317 775 166 775 q 534 656 456 775 l 534 748 l 724 748 l 724 48 m 368 167 q 492 237 447 167 q 530 382 530 297 q 490 529 530 466 q 364 603 444 603 q 240 532 284 603 q 201 386 201 471 q 240 239 201 300 q 368 167 286 167 "},"²":{"x_min":0,"x_max":463,"ha":560,"o":"m 463 791 q 365 627 463 706 q 151 483 258 555 l 455 483 l 455 382 l 0 382 q 84 565 0 488 q 244 672 97 576 q 331 784 331 727 q 299 850 331 824 q 228 876 268 876 q 159 848 187 876 q 132 762 132 820 l 10 762 q 78 924 10 866 q 228 976 137 976 q 392 925 322 976 q 463 791 463 874 "},"–":{"x_min":0,"x_max":704.171875,"ha":801,"o":"m 704 297 l 0 297 l 0 450 l 704 450 l 704 297 "},"Κ":{"x_min":0,"x_max":899.671875,"ha":969,"o":"m 899 0 l 646 0 l 316 462 l 208 355 l 208 0 l 0 0 l 0 1013 l 208 1013 l 208 596 l 603 1013 l 863 1013 l 460 603 l 899 0 "},"ƒ":{"x_min":-46,"x_max":440,"ha":525,"o":"m 440 609 l 316 609 l 149 -277 l -46 -277 l 121 609 l 14 609 l 14 749 l 121 749 q 159 949 121 894 q 344 1019 208 1019 l 440 1015 l 440 855 l 377 855 q 326 841 338 855 q 314 797 314 827 q 314 773 314 786 q 314 749 314 761 l 440 749 l 440 609 "},"e":{"x_min":0,"x_max":708,"ha":808,"o":"m 708 321 l 207 321 q 254 186 207 236 q 362 141 298 141 q 501 227 453 141 l 700 227 q 566 36 662 104 q 362 -26 477 -26 q 112 72 213 -26 q 0 369 0 182 q 95 683 0 573 q 358 793 191 793 q 619 677 531 793 q 708 321 708 561 m 501 453 q 460 571 501 531 q 353 612 420 612 q 247 570 287 612 q 207 453 207 529 l 501 453 "},"ό":{"x_min":0,"x_max":764,"ha":863,"o":"m 380 -25 q 105 87 211 -25 q 0 372 0 200 q 104 660 0 545 q 380 775 209 775 q 658 659 552 775 q 764 372 764 544 q 658 87 764 200 q 380 -25 552 -25 m 379 142 q 515 216 466 142 q 557 373 557 280 q 515 530 557 465 q 379 607 466 607 q 245 530 294 607 q 204 373 204 465 q 245 218 204 283 q 379 142 294 142 m 593 1039 l 391 823 l 293 823 l 415 1039 l 593 1039 "},"J":{"x_min":0,"x_max":649,"ha":760,"o":"m 649 294 q 573 48 649 125 q 327 -29 497 -29 q 61 82 136 -29 q 0 375 0 173 l 200 375 l 199 309 q 219 194 199 230 q 321 145 249 145 q 418 193 390 145 q 441 307 441 232 l 441 1013 l 649 1013 l 649 294 "},"»":{"x_min":-0.234375,"x_max":526,"ha":624,"o":"m 526 286 l 297 87 l 296 250 l 437 373 l 297 495 l 297 660 l 526 461 l 526 286 m 229 286 l 0 87 l 0 250 l 140 373 l 0 495 l 0 660 l 229 461 l 229 286 "},"©":{"x_min":3,"x_max":1007,"ha":1104,"o":"m 507 -6 q 129 153 269 -6 q 3 506 3 298 q 127 857 3 713 q 502 1017 266 1017 q 880 855 740 1017 q 1007 502 1007 711 q 882 152 1007 295 q 507 -6 743 -6 m 502 934 q 184 800 302 934 q 79 505 79 680 q 184 210 79 331 q 501 76 302 76 q 819 210 701 76 q 925 507 925 331 q 820 800 925 682 q 502 934 704 934 m 758 410 q 676 255 748 313 q 506 197 605 197 q 298 291 374 197 q 229 499 229 377 q 297 713 229 624 q 494 811 372 811 q 666 760 593 811 q 752 616 739 710 l 621 616 q 587 688 621 658 q 509 719 554 719 q 404 658 441 719 q 368 511 368 598 q 403 362 368 427 q 498 298 438 298 q 624 410 606 298 l 758 410 "},"ώ":{"x_min":0,"x_max":945,"ha":1051,"o":"m 566 528 l 372 528 l 372 323 q 372 298 372 311 q 373 271 372 285 q 360 183 373 211 q 292 142 342 142 q 219 222 243 142 q 203 365 203 279 q 241 565 203 461 q 334 748 273 650 l 130 748 q 36 552 68 650 q 0 337 0 444 q 69 96 0 204 q 276 -29 149 -29 q 390 0 337 -29 q 470 78 444 28 q 551 0 495 30 q 668 -29 608 -29 q 874 96 793 -29 q 945 337 945 205 q 910 547 945 444 q 814 748 876 650 l 610 748 q 703 565 671 650 q 742 365 742 462 q 718 189 742 237 q 651 142 694 142 q 577 190 597 142 q 565 289 565 221 l 565 323 l 566 528 m 718 1039 l 516 823 l 417 823 l 540 1039 l 718 1039 "},"^":{"x_min":197.21875,"x_max":630.5625,"ha":828,"o":"m 630 836 l 536 836 l 413 987 l 294 836 l 197 836 l 331 1090 l 493 1090 l 630 836 "},"«":{"x_min":0,"x_max":526.546875,"ha":624,"o":"m 526 87 l 297 286 l 297 461 l 526 660 l 526 495 l 385 373 l 526 250 l 526 87 m 229 87 l 0 286 l 0 461 l 229 660 l 229 495 l 88 373 l 229 250 l 229 87 "},"D":{"x_min":0,"x_max":864,"ha":968,"o":"m 400 1013 q 736 874 608 1013 q 864 523 864 735 q 717 146 864 293 q 340 0 570 0 l 0 0 l 0 1013 l 400 1013 m 398 837 l 206 837 l 206 182 l 372 182 q 584 276 507 182 q 657 504 657 365 q 594 727 657 632 q 398 837 522 837 "},"∙":{"x_min":0,"x_max":207,"ha":304,"o":"m 207 528 l 0 528 l 0 735 l 207 735 l 207 528 "},"ÿ":{"x_min":0,"x_max":47,"ha":125,"o":"m 47 3 q 37 -7 47 -7 q 28 0 30 -7 q 39 -4 32 -4 q 45 3 45 -1 l 37 0 q 28 9 28 0 q 39 19 28 19 l 47 16 l 47 19 l 47 3 m 37 1 q 44 8 44 1 q 37 16 44 16 q 30 8 30 16 q 37 1 30 1 m 26 1 l 23 22 l 14 0 l 3 22 l 3 3 l 0 25 l 13 1 l 22 25 l 26 1 "},"w":{"x_min":0,"x_max":1056.953125,"ha":1150,"o":"m 1056 749 l 848 0 l 647 0 l 527 536 l 412 0 l 211 0 l 0 749 l 202 749 l 325 226 l 429 748 l 633 748 l 740 229 l 864 749 l 1056 749 "},"$":{"x_min":0,"x_max":704,"ha":800,"o":"m 682 693 l 495 693 q 468 782 491 749 q 391 831 441 824 l 391 579 q 633 462 562 534 q 704 259 704 389 q 616 57 704 136 q 391 -22 528 -22 l 391 -156 l 308 -156 l 308 -22 q 76 69 152 -7 q 0 300 0 147 l 183 300 q 215 191 190 230 q 308 128 245 143 l 308 414 q 84 505 157 432 q 12 700 12 578 q 89 902 12 824 q 308 981 166 981 l 308 1069 l 391 1069 l 391 981 q 595 905 521 981 q 682 693 670 829 m 308 599 l 308 831 q 228 796 256 831 q 200 712 200 762 q 225 642 200 668 q 308 599 251 617 m 391 128 q 476 174 449 140 q 504 258 504 207 q 391 388 504 354 l 391 128 "},"\\\\":{"x_min":-0.03125,"x_max":434.765625,"ha":532,"o":"m 434 -128 l 341 -128 l 0 1039 l 91 1040 l 434 -128 "},"µ":{"x_min":0,"x_max":647,"ha":754,"o":"m 647 0 l 478 0 l 478 68 q 412 9 448 30 q 330 -11 375 -11 q 261 3 296 -11 q 199 43 226 18 l 199 -277 l 0 -277 l 0 749 l 199 749 l 199 358 q 216 221 199 267 q 322 151 244 151 q 435 240 410 151 q 448 401 448 283 l 448 749 l 647 749 l 647 0 "},"Ι":{"x_min":42,"x_max":250,"ha":413,"o":"m 250 0 l 42 0 l 42 1013 l 250 1013 l 250 0 "},"Ύ":{"x_min":0,"x_max":1211.15625,"ha":1289,"o":"m 1211 1012 l 907 376 l 907 0 l 697 0 l 697 376 l 374 1012 l 583 1012 l 802 576 l 1001 1012 l 1211 1012 m 313 1035 l 98 780 l 0 780 l 136 1035 l 313 1035 "},"’":{"x_min":0,"x_max":192,"ha":289,"o":"m 192 834 q 137 692 192 751 q 0 626 83 634 l 0 697 q 101 831 101 723 l 0 831 l 0 1013 l 192 1013 l 192 834 "},"Ν":{"x_min":0,"x_max":833,"ha":946,"o":"m 833 0 l 617 0 l 206 696 l 206 0 l 0 0 l 0 1013 l 216 1013 l 629 315 l 629 1013 l 833 1013 l 833 0 "},"-":{"x_min":27.78125,"x_max":413.890625,"ha":525,"o":"m 413 279 l 27 279 l 27 468 l 413 468 l 413 279 "},"Q":{"x_min":0,"x_max":995.59375,"ha":1096,"o":"m 995 49 l 885 -70 l 762 42 q 641 -12 709 4 q 497 -29 572 -29 q 135 123 271 -29 q 0 504 0 276 q 131 881 0 731 q 497 1040 270 1040 q 859 883 719 1040 q 994 506 994 731 q 966 321 994 413 q 884 152 938 229 l 995 49 m 730 299 q 767 395 755 344 q 779 504 779 446 q 713 743 779 644 q 505 857 638 857 q 284 745 366 857 q 210 501 210 644 q 279 265 210 361 q 492 157 357 157 q 615 181 557 157 l 508 287 l 620 405 l 730 299 "},"ς":{"x_min":0,"x_max":731.78125,"ha":768,"o":"m 731 448 l 547 448 q 485 571 531 533 q 369 610 440 610 q 245 537 292 610 q 204 394 204 473 q 322 186 204 238 q 540 133 430 159 q 659 -15 659 98 q 643 -141 659 -80 q 595 -278 627 -202 l 423 -278 q 458 -186 448 -215 q 474 -88 474 -133 q 352 0 474 -27 q 123 80 181 38 q 0 382 0 170 q 98 660 0 549 q 367 777 202 777 q 622 683 513 777 q 731 448 731 589 "},"M":{"x_min":0,"x_max":1019,"ha":1135,"o":"m 1019 0 l 823 0 l 823 819 l 618 0 l 402 0 l 194 818 l 194 0 l 0 0 l 0 1013 l 309 1012 l 510 241 l 707 1013 l 1019 1013 l 1019 0 "},"Ψ":{"x_min":0,"x_max":995,"ha":1085,"o":"m 995 698 q 924 340 995 437 q 590 200 841 227 l 590 0 l 404 0 l 404 200 q 70 340 152 227 q 0 698 0 437 l 0 1013 l 188 1013 l 188 694 q 212 472 188 525 q 404 383 254 383 l 404 1013 l 590 1013 l 590 383 q 781 472 740 383 q 807 694 807 525 l 807 1013 l 995 1013 l 995 698 "},"C":{"x_min":0,"x_max":970.828125,"ha":1043,"o":"m 970 345 q 802 70 933 169 q 490 -29 672 -29 q 130 130 268 -29 q 0 506 0 281 q 134 885 0 737 q 502 1040 275 1040 q 802 939 668 1040 q 965 679 936 838 l 745 679 q 649 809 716 761 q 495 857 582 857 q 283 747 361 857 q 214 508 214 648 q 282 267 214 367 q 493 154 359 154 q 651 204 584 154 q 752 345 718 255 l 970 345 "},"!":{"x_min":0,"x_max":204,"ha":307,"o":"m 204 739 q 182 515 204 686 q 152 282 167 398 l 52 282 q 13 589 27 473 q 0 739 0 704 l 0 1013 l 204 1013 l 204 739 m 204 0 l 0 0 l 0 203 l 204 203 l 204 0 "},"{":{"x_min":0,"x_max":501.390625,"ha":599,"o":"m 501 -285 q 229 -209 301 -285 q 176 -35 176 -155 q 182 47 176 -8 q 189 126 189 103 q 156 245 189 209 q 0 294 112 294 l 0 438 q 154 485 111 438 q 189 603 189 522 q 186 666 189 636 q 176 783 176 772 q 231 945 176 894 q 501 1015 306 1015 l 501 872 q 370 833 408 872 q 340 737 340 801 q 342 677 340 705 q 353 569 353 579 q 326 451 353 496 q 207 366 291 393 q 327 289 294 346 q 353 164 353 246 q 348 79 353 132 q 344 17 344 26 q 372 -95 344 -58 q 501 -141 408 -141 l 501 -285 "},"X":{"x_min":0,"x_max":894.453125,"ha":999,"o":"m 894 0 l 654 0 l 445 351 l 238 0 l 0 0 l 316 516 l 0 1013 l 238 1013 l 445 659 l 652 1013 l 894 1013 l 577 519 l 894 0 "},"#":{"x_min":0,"x_max":1019.453125,"ha":1117,"o":"m 1019 722 l 969 582 l 776 581 l 717 417 l 919 417 l 868 279 l 668 278 l 566 -6 l 413 -5 l 516 279 l 348 279 l 247 -6 l 94 -6 l 196 278 l 0 279 l 49 417 l 245 417 l 304 581 l 98 582 l 150 722 l 354 721 l 455 1006 l 606 1006 l 507 721 l 673 722 l 776 1006 l 927 1006 l 826 721 l 1019 722 m 627 581 l 454 581 l 394 417 l 567 417 l 627 581 "},"ι":{"x_min":42,"x_max":242,"ha":389,"o":"m 242 0 l 42 0 l 42 749 l 242 749 l 242 0 "},"Ά":{"x_min":0,"x_max":995.828125,"ha":1072,"o":"m 313 1035 l 98 780 l 0 780 l 136 1035 l 313 1035 m 995 0 l 776 0 l 708 208 l 315 208 l 247 0 l 29 0 l 390 1012 l 629 1012 l 995 0 m 652 376 l 509 809 l 369 376 l 652 376 "},")":{"x_min":0,"x_max":389,"ha":486,"o":"m 389 357 q 319 14 389 187 q 145 -293 259 -134 l 0 -293 q 139 22 90 -142 q 189 358 189 187 q 139 689 189 525 q 0 1013 90 853 l 145 1013 q 319 703 258 857 q 389 357 389 528 "},"ε":{"x_min":16.671875,"x_max":652.78125,"ha":742,"o":"m 652 259 q 565 49 652 123 q 340 -25 479 -25 q 102 39 188 -25 q 16 197 16 104 q 45 299 16 249 q 134 390 75 348 q 58 456 86 419 q 25 552 25 502 q 120 717 25 653 q 322 776 208 776 q 537 710 456 776 q 625 508 625 639 l 445 508 q 415 585 445 563 q 327 608 386 608 q 254 590 293 608 q 215 544 215 573 q 252 469 215 490 q 336 453 280 453 q 369 455 347 453 q 400 456 391 456 l 400 308 l 329 308 q 247 291 280 308 q 204 223 204 269 q 255 154 204 172 q 345 143 286 143 q 426 174 398 143 q 454 259 454 206 l 652 259 "},"Δ":{"x_min":0,"x_max":981.953125,"ha":1057,"o":"m 981 0 l 0 0 l 386 1013 l 594 1013 l 981 0 m 715 175 l 490 765 l 266 175 l 715 175 "},"}":{"x_min":0,"x_max":500,"ha":597,"o":"m 500 294 q 348 246 390 294 q 315 128 315 209 q 320 42 315 101 q 326 -48 326 -17 q 270 -214 326 -161 q 0 -285 196 -285 l 0 -141 q 126 -97 90 -141 q 154 8 154 -64 q 150 91 154 37 q 146 157 146 145 q 172 281 146 235 q 294 366 206 339 q 173 451 208 390 q 146 576 146 500 q 150 655 146 603 q 154 731 154 708 q 126 831 154 799 q 0 872 90 872 l 0 1015 q 270 944 196 1015 q 326 777 326 891 q 322 707 326 747 q 313 593 313 612 q 347 482 313 518 q 500 438 390 438 l 500 294 "},"‰":{"x_min":0,"x_max":1681,"ha":1775,"o":"m 861 484 q 1048 404 979 484 q 1111 228 1111 332 q 1048 51 1111 123 q 859 -29 979 -29 q 672 50 740 -29 q 610 227 610 122 q 672 403 610 331 q 861 484 741 484 m 861 120 q 939 151 911 120 q 967 226 967 183 q 942 299 967 270 q 861 333 912 333 q 783 301 811 333 q 756 226 756 269 q 783 151 756 182 q 861 120 810 120 m 904 984 l 316 -28 l 205 -29 l 793 983 l 904 984 m 250 984 q 436 904 366 984 q 499 730 499 832 q 436 552 499 626 q 248 472 366 472 q 62 552 132 472 q 0 728 0 624 q 62 903 0 831 q 250 984 132 984 m 249 835 q 169 801 198 835 q 140 725 140 768 q 167 652 140 683 q 247 621 195 621 q 327 654 298 621 q 357 730 357 687 q 329 803 357 772 q 249 835 301 835 m 1430 484 q 1618 404 1548 484 q 1681 228 1681 332 q 1618 51 1681 123 q 1429 -29 1548 -29 q 1241 50 1309 -29 q 1179 227 1179 122 q 1241 403 1179 331 q 1430 484 1311 484 m 1431 120 q 1509 151 1481 120 q 1537 226 1537 183 q 1511 299 1537 270 q 1431 333 1482 333 q 1352 301 1380 333 q 1325 226 1325 269 q 1352 151 1325 182 q 1431 120 1379 120 "},"a":{"x_min":0,"x_max":700,"ha":786,"o":"m 700 0 l 488 0 q 465 93 469 45 q 365 5 427 37 q 233 -26 303 -26 q 65 37 130 -26 q 0 205 0 101 q 120 409 0 355 q 343 452 168 431 q 465 522 465 468 q 424 588 465 565 q 337 611 384 611 q 250 581 285 611 q 215 503 215 552 l 26 503 q 113 707 26 633 q 328 775 194 775 q 538 723 444 775 q 657 554 657 659 l 657 137 q 666 73 657 101 q 700 33 675 45 l 700 0 m 465 297 l 465 367 q 299 322 358 340 q 193 217 193 287 q 223 150 193 174 q 298 127 254 127 q 417 175 370 127 q 465 297 465 224 "},"—":{"x_min":0,"x_max":941.671875,"ha":1039,"o":"m 941 297 l 0 297 l 0 450 l 941 450 l 941 297 "},"=":{"x_min":29.171875,"x_max":798.609375,"ha":828,"o":"m 798 502 l 29 502 l 29 635 l 798 635 l 798 502 m 798 204 l 29 204 l 29 339 l 798 339 l 798 204 "},"N":{"x_min":0,"x_max":833,"ha":949,"o":"m 833 0 l 617 0 l 206 695 l 206 0 l 0 0 l 0 1013 l 216 1013 l 629 315 l 629 1013 l 833 1013 l 833 0 "},"ρ":{"x_min":0,"x_max":722,"ha":810,"o":"m 364 -17 q 271 0 313 -17 q 194 48 230 16 l 194 -278 l 0 -278 l 0 370 q 87 656 0 548 q 358 775 183 775 q 626 655 524 775 q 722 372 722 541 q 621 95 722 208 q 364 -17 520 -17 m 360 607 q 237 529 280 607 q 201 377 201 463 q 234 229 201 292 q 355 147 277 147 q 467 210 419 147 q 515 374 515 273 q 471 537 515 468 q 360 607 428 607 "},"¯":{"x_min":0,"x_max":775,"ha":771,"o":"m 775 958 l 0 958 l 0 1111 l 775 1111 l 775 958 "},"Z":{"x_min":0,"x_max":804.171875,"ha":906,"o":"m 804 836 l 251 182 l 793 182 l 793 0 l 0 0 l 0 176 l 551 830 l 11 830 l 11 1013 l 804 1013 l 804 836 "},"u":{"x_min":0,"x_max":668,"ha":782,"o":"m 668 0 l 474 0 l 474 89 q 363 9 425 37 q 233 -19 301 -19 q 61 53 123 -19 q 0 239 0 126 l 0 749 l 199 749 l 199 296 q 225 193 199 233 q 316 146 257 146 q 424 193 380 146 q 469 304 469 240 l 469 749 l 668 749 l 668 0 "},"k":{"x_min":0,"x_max":688.890625,"ha":771,"o":"m 688 0 l 450 0 l 270 316 l 196 237 l 196 0 l 0 0 l 0 1013 l 196 1013 l 196 483 l 433 748 l 675 748 l 413 469 l 688 0 "},"Η":{"x_min":0,"x_max":837,"ha":950,"o":"m 837 0 l 627 0 l 627 450 l 210 450 l 210 0 l 0 0 l 0 1013 l 210 1013 l 210 635 l 627 635 l 627 1013 l 837 1013 l 837 0 "},"Α":{"x_min":0,"x_max":966.671875,"ha":1043,"o":"m 966 0 l 747 0 l 679 208 l 286 208 l 218 0 l 0 0 l 361 1013 l 600 1013 l 966 0 m 623 376 l 480 809 l 340 376 l 623 376 "},"s":{"x_min":0,"x_max":681,"ha":775,"o":"m 681 229 q 568 33 681 105 q 340 -29 471 -29 q 107 39 202 -29 q 0 245 0 114 l 201 245 q 252 155 201 189 q 358 128 295 128 q 436 144 401 128 q 482 205 482 166 q 363 284 482 255 q 143 348 181 329 q 25 533 25 408 q 129 716 25 647 q 340 778 220 778 q 554 710 465 778 q 658 522 643 643 l 463 522 q 419 596 458 570 q 327 622 380 622 q 255 606 290 622 q 221 556 221 590 q 339 473 221 506 q 561 404 528 420 q 681 229 681 344 "},"B":{"x_min":0,"x_max":835,"ha":938,"o":"m 674 547 q 791 450 747 518 q 835 304 835 383 q 718 75 835 158 q 461 0 612 0 l 0 0 l 0 1013 l 477 1013 q 697 951 609 1013 q 797 754 797 880 q 765 630 797 686 q 674 547 734 575 m 438 621 q 538 646 495 621 q 590 730 590 676 q 537 814 590 785 q 436 838 494 838 l 199 838 l 199 621 l 438 621 m 445 182 q 561 211 513 182 q 618 311 618 247 q 565 410 618 375 q 444 446 512 446 l 199 446 l 199 182 l 445 182 "},"…":{"x_min":0,"x_max":819,"ha":963,"o":"m 206 0 l 0 0 l 0 207 l 206 207 l 206 0 m 512 0 l 306 0 l 306 207 l 512 207 l 512 0 m 819 0 l 613 0 l 613 207 l 819 207 l 819 0 "},"?":{"x_min":1,"x_max":687,"ha":785,"o":"m 687 734 q 621 563 687 634 q 501 454 560 508 q 436 293 436 386 l 251 293 l 251 391 q 363 557 251 462 q 476 724 476 653 q 432 827 476 788 q 332 866 389 866 q 238 827 275 866 q 195 699 195 781 l 1 699 q 110 955 1 861 q 352 1040 210 1040 q 582 963 489 1040 q 687 734 687 878 m 446 0 l 243 0 l 243 203 l 446 203 l 446 0 "},"H":{"x_min":0,"x_max":838,"ha":953,"o":"m 838 0 l 628 0 l 628 450 l 210 450 l 210 0 l 0 0 l 0 1013 l 210 1013 l 210 635 l 628 635 l 628 1013 l 838 1013 l 838 0 "},"ν":{"x_min":0,"x_max":740.28125,"ha":828,"o":"m 740 749 l 473 0 l 266 0 l 0 749 l 222 749 l 373 211 l 529 749 l 740 749 "},"c":{"x_min":0,"x_max":751.390625,"ha":828,"o":"m 751 282 q 625 58 725 142 q 384 -26 526 -26 q 107 84 215 -26 q 0 366 0 195 q 98 651 0 536 q 370 774 204 774 q 616 700 518 774 q 751 486 715 626 l 536 486 q 477 570 516 538 q 380 607 434 607 q 248 533 298 607 q 204 378 204 466 q 242 219 204 285 q 377 139 290 139 q 483 179 438 139 q 543 282 527 220 l 751 282 "},"¶":{"x_min":0,"x_max":566.671875,"ha":678,"o":"m 21 892 l 52 892 l 98 761 l 145 892 l 176 892 l 178 741 l 157 741 l 157 867 l 108 741 l 88 741 l 40 871 l 40 741 l 21 741 l 21 892 m 308 854 l 308 731 q 252 691 308 691 q 227 691 240 691 q 207 696 213 695 l 207 712 l 253 706 q 288 733 288 706 l 288 763 q 244 741 279 741 q 193 797 193 741 q 261 860 193 860 q 287 860 273 860 q 308 854 302 855 m 288 842 l 263 843 q 213 796 213 843 q 248 756 213 756 q 288 796 288 756 l 288 842 m 566 988 l 502 988 l 502 -1 l 439 -1 l 439 988 l 317 988 l 317 -1 l 252 -1 l 252 602 q 81 653 155 602 q 0 805 0 711 q 101 989 0 918 q 309 1053 194 1053 l 566 1053 l 566 988 "},"β":{"x_min":0,"x_max":703,"ha":789,"o":"m 510 539 q 651 429 600 501 q 703 262 703 357 q 617 53 703 136 q 404 -29 532 -29 q 199 51 279 -29 l 199 -278 l 0 -278 l 0 627 q 77 911 0 812 q 343 1021 163 1021 q 551 957 464 1021 q 649 769 649 886 q 613 638 649 697 q 510 539 577 579 m 344 136 q 452 181 408 136 q 497 291 497 227 q 435 409 497 369 q 299 444 381 444 l 299 600 q 407 634 363 600 q 452 731 452 669 q 417 820 452 784 q 329 857 382 857 q 217 775 246 857 q 199 622 199 725 l 199 393 q 221 226 199 284 q 344 136 254 136 "},"Μ":{"x_min":0,"x_max":1019,"ha":1132,"o":"m 1019 0 l 823 0 l 823 818 l 617 0 l 402 0 l 194 818 l 194 0 l 0 0 l 0 1013 l 309 1013 l 509 241 l 708 1013 l 1019 1013 l 1019 0 "},"Ό":{"x_min":0.15625,"x_max":1174,"ha":1271,"o":"m 676 -29 q 312 127 451 -29 q 179 505 179 277 q 311 883 179 733 q 676 1040 449 1040 q 1040 883 901 1040 q 1174 505 1174 733 q 1041 127 1174 277 q 676 -29 903 -29 m 676 154 q 890 266 811 154 q 961 506 961 366 q 891 745 961 648 q 676 857 812 857 q 462 747 541 857 q 392 506 392 648 q 461 266 392 365 q 676 154 540 154 m 314 1034 l 98 779 l 0 779 l 136 1034 l 314 1034 "},"Ή":{"x_min":0,"x_max":1248,"ha":1361,"o":"m 1248 0 l 1038 0 l 1038 450 l 621 450 l 621 0 l 411 0 l 411 1012 l 621 1012 l 621 635 l 1038 635 l 1038 1012 l 1248 1012 l 1248 0 m 313 1035 l 98 780 l 0 780 l 136 1035 l 313 1035 "},"•":{"x_min":-27.78125,"x_max":691.671875,"ha":775,"o":"m 691 508 q 588 252 691 358 q 331 147 486 147 q 77 251 183 147 q -27 508 -27 355 q 75 761 -27 655 q 331 868 179 868 q 585 763 479 868 q 691 508 691 658 "},"¥":{"x_min":0,"x_max":836,"ha":931,"o":"m 195 625 l 0 1013 l 208 1013 l 427 576 l 626 1013 l 836 1013 l 650 625 l 777 625 l 777 472 l 578 472 l 538 389 l 777 389 l 777 236 l 532 236 l 532 0 l 322 0 l 322 236 l 79 236 l 79 389 l 315 389 l 273 472 l 79 472 l 79 625 l 195 625 "},"(":{"x_min":0,"x_max":388.890625,"ha":486,"o":"m 388 -293 l 243 -293 q 70 14 130 -134 q 0 357 0 189 q 69 703 0 526 q 243 1013 129 856 l 388 1013 q 248 695 297 860 q 200 358 200 530 q 248 24 200 187 q 388 -293 297 -138 "},"U":{"x_min":0,"x_max":813,"ha":926,"o":"m 813 362 q 697 79 813 187 q 405 -29 582 -29 q 114 78 229 -29 q 0 362 0 186 l 0 1013 l 210 1013 l 210 387 q 260 226 210 291 q 408 154 315 154 q 554 226 500 154 q 603 387 603 291 l 603 1013 l 813 1013 l 813 362 "},"γ":{"x_min":0.0625,"x_max":729.234375,"ha":815,"o":"m 729 749 l 457 37 l 457 -278 l 257 -278 l 257 37 q 218 155 243 95 q 170 275 194 215 l 0 749 l 207 749 l 363 284 l 522 749 l 729 749 "},"α":{"x_min":-1,"x_max":722,"ha":835,"o":"m 722 0 l 531 0 l 530 101 q 433 8 491 41 q 304 -25 375 -25 q 72 104 157 -25 q -1 372 -1 216 q 72 643 -1 530 q 308 775 158 775 q 433 744 375 775 q 528 656 491 713 l 528 749 l 722 749 l 722 0 m 361 601 q 233 527 277 601 q 196 375 196 464 q 232 224 196 288 q 358 144 277 144 q 487 217 441 144 q 528 370 528 281 q 489 523 528 457 q 361 601 443 601 "},"F":{"x_min":0,"x_max":706.953125,"ha":778,"o":"m 706 837 l 206 837 l 206 606 l 645 606 l 645 431 l 206 431 l 206 0 l 0 0 l 0 1013 l 706 1013 l 706 837 "},"­":{"x_min":0,"x_max":704.171875,"ha":801,"o":"m 704 297 l 0 297 l 0 450 l 704 450 l 704 297 "},":":{"x_min":0,"x_max":207,"ha":304,"o":"m 207 528 l 0 528 l 0 735 l 207 735 l 207 528 m 207 0 l 0 0 l 0 207 l 207 207 l 207 0 "},"Χ":{"x_min":0,"x_max":894.453125,"ha":978,"o":"m 894 0 l 654 0 l 445 351 l 238 0 l 0 0 l 316 516 l 0 1013 l 238 1013 l 445 660 l 652 1013 l 894 1013 l 577 519 l 894 0 "},"*":{"x_min":115,"x_max":713,"ha":828,"o":"m 713 740 l 518 688 l 651 525 l 531 438 l 412 612 l 290 439 l 173 523 l 308 688 l 115 741 l 159 880 l 342 816 l 343 1013 l 482 1013 l 481 816 l 664 880 l 713 740 "},"†":{"x_min":0,"x_max":809,"ha":894,"o":"m 509 804 l 809 804 l 809 621 l 509 621 l 509 0 l 299 0 l 299 621 l 0 621 l 0 804 l 299 804 l 299 1011 l 509 1011 l 509 804 "},"°":{"x_min":-1,"x_max":363,"ha":460,"o":"m 181 808 q 46 862 94 808 q -1 992 -1 917 q 44 1118 -1 1066 q 181 1175 96 1175 q 317 1118 265 1175 q 363 991 363 1066 q 315 862 363 917 q 181 808 267 808 m 181 908 q 240 933 218 908 q 263 992 263 958 q 242 1051 263 1027 q 181 1075 221 1075 q 120 1050 142 1075 q 99 991 99 1026 q 120 933 99 958 q 181 908 142 908 "},"V":{"x_min":0,"x_max":895.828125,"ha":997,"o":"m 895 1013 l 550 0 l 347 0 l 0 1013 l 231 1013 l 447 256 l 666 1013 l 895 1013 "},"Ξ":{"x_min":0,"x_max":751.390625,"ha":800,"o":"m 733 826 l 5 826 l 5 1012 l 733 1012 l 733 826 m 681 432 l 65 432 l 65 617 l 681 617 l 681 432 m 751 0 l 0 0 l 0 183 l 751 183 l 751 0 "}," ":{"x_min":0,"x_max":0,"ha":853},"Ϋ":{"x_min":-0.21875,"x_max":836.171875,"ha":914,"o":"m 610 1046 l 454 1046 l 454 1215 l 610 1215 l 610 1046 m 369 1046 l 212 1046 l 212 1215 l 369 1215 l 369 1046 m 836 1012 l 532 376 l 532 0 l 322 0 l 322 376 l 0 1012 l 208 1012 l 427 576 l 626 1012 l 836 1012 "},"”":{"x_min":0,"x_max":469,"ha":567,"o":"m 192 834 q 137 692 192 751 q 0 626 83 634 l 0 697 q 101 831 101 723 l 0 831 l 0 1013 l 192 1013 l 192 834 m 469 834 q 414 692 469 751 q 277 626 360 634 l 277 697 q 379 831 379 723 l 277 831 l 277 1013 l 469 1013 l 469 834 "},"@":{"x_min":0,"x_max":1276,"ha":1374,"o":"m 1115 -52 q 895 -170 1015 -130 q 647 -211 776 -211 q 158 -34 334 -211 q 0 360 0 123 q 179 810 0 621 q 698 1019 377 1019 q 1138 859 981 1019 q 1276 514 1276 720 q 1173 210 1276 335 q 884 75 1062 75 q 784 90 810 75 q 737 186 749 112 q 647 104 698 133 q 532 75 596 75 q 360 144 420 75 q 308 308 308 205 q 398 568 308 451 q 638 696 497 696 q 731 671 690 696 q 805 604 772 647 l 840 673 l 964 673 q 886 373 915 490 q 856 239 856 257 q 876 201 856 214 q 920 188 895 188 q 1084 284 1019 188 q 1150 511 1150 380 q 1051 779 1150 672 q 715 905 934 905 q 272 734 439 905 q 121 363 121 580 q 250 41 121 170 q 647 -103 394 -103 q 863 -67 751 -103 q 1061 26 975 -32 l 1115 -52 m 769 483 q 770 500 770 489 q 733 567 770 539 q 651 596 695 596 q 508 504 566 596 q 457 322 457 422 q 483 215 457 256 q 561 175 509 175 q 671 221 625 175 q 733 333 718 268 l 769 483 "},"Ί":{"x_min":0,"x_max":619,"ha":732,"o":"m 313 1035 l 98 780 l 0 780 l 136 1035 l 313 1035 m 619 0 l 411 0 l 411 1012 l 619 1012 l 619 0 "},"i":{"x_min":14,"x_max":214,"ha":326,"o":"m 214 830 l 14 830 l 14 1013 l 214 1013 l 214 830 m 214 0 l 14 0 l 14 748 l 214 748 l 214 0 "},"Β":{"x_min":0,"x_max":835,"ha":961,"o":"m 675 547 q 791 450 747 518 q 835 304 835 383 q 718 75 835 158 q 461 0 612 0 l 0 0 l 0 1013 l 477 1013 q 697 951 609 1013 q 797 754 797 880 q 766 630 797 686 q 675 547 734 575 m 439 621 q 539 646 496 621 q 590 730 590 676 q 537 814 590 785 q 436 838 494 838 l 199 838 l 199 621 l 439 621 m 445 182 q 561 211 513 182 q 618 311 618 247 q 565 410 618 375 q 444 446 512 446 l 199 446 l 199 182 l 445 182 "},"υ":{"x_min":0,"x_max":656,"ha":767,"o":"m 656 416 q 568 55 656 145 q 326 -25 490 -25 q 59 97 137 -25 q 0 369 0 191 l 0 749 l 200 749 l 200 369 q 216 222 200 268 q 326 142 245 142 q 440 247 411 142 q 456 422 456 304 l 456 749 l 656 749 l 656 416 "},"]":{"x_min":0,"x_max":349,"ha":446,"o":"m 349 -300 l 0 -300 l 0 -154 l 163 -154 l 163 866 l 0 866 l 0 1013 l 349 1013 l 349 -300 "},"m":{"x_min":0,"x_max":1065,"ha":1174,"o":"m 1065 0 l 866 0 l 866 483 q 836 564 866 532 q 759 596 807 596 q 663 555 700 596 q 627 454 627 514 l 627 0 l 433 0 l 433 481 q 403 563 433 531 q 323 596 374 596 q 231 554 265 596 q 197 453 197 513 l 197 0 l 0 0 l 0 748 l 189 748 l 189 665 q 279 745 226 715 q 392 775 333 775 q 509 744 455 775 q 606 659 563 713 q 695 744 640 713 q 814 775 749 775 q 992 702 920 775 q 1065 523 1065 630 l 1065 0 "},"χ":{"x_min":0,"x_max":759.71875,"ha":847,"o":"m 759 -299 l 548 -299 l 379 66 l 215 -299 l 0 -299 l 261 233 l 13 749 l 230 749 l 379 400 l 527 749 l 738 749 l 500 238 l 759 -299 "},"ί":{"x_min":42,"x_max":371.171875,"ha":389,"o":"m 242 0 l 42 0 l 42 748 l 242 748 l 242 0 m 371 1039 l 169 823 l 71 823 l 193 1039 l 371 1039 "},"Ζ":{"x_min":0,"x_max":804.171875,"ha":886,"o":"m 804 835 l 251 182 l 793 182 l 793 0 l 0 0 l 0 176 l 551 829 l 11 829 l 11 1012 l 804 1012 l 804 835 "},"R":{"x_min":0,"x_max":836.109375,"ha":947,"o":"m 836 0 l 608 0 q 588 53 596 20 q 581 144 581 86 q 581 179 581 162 q 581 215 581 197 q 553 345 581 306 q 428 393 518 393 l 208 393 l 208 0 l 0 0 l 0 1013 l 491 1013 q 720 944 630 1013 q 819 734 819 869 q 778 584 819 654 q 664 485 738 513 q 757 415 727 463 q 794 231 794 358 l 794 170 q 800 84 794 116 q 836 31 806 51 l 836 0 m 462 838 l 208 838 l 208 572 l 452 572 q 562 604 517 572 q 612 704 612 640 q 568 801 612 765 q 462 838 525 838 "},"o":{"x_min":0,"x_max":764,"ha":871,"o":"m 380 -26 q 105 86 211 -26 q 0 371 0 199 q 104 660 0 545 q 380 775 209 775 q 658 659 552 775 q 764 371 764 544 q 658 86 764 199 q 380 -26 552 -26 m 379 141 q 515 216 466 141 q 557 373 557 280 q 515 530 557 465 q 379 607 466 607 q 245 530 294 607 q 204 373 204 465 q 245 217 204 282 q 379 141 294 141 "},"K":{"x_min":0,"x_max":900,"ha":996,"o":"m 900 0 l 647 0 l 316 462 l 208 355 l 208 0 l 0 0 l 0 1013 l 208 1013 l 208 595 l 604 1013 l 863 1013 l 461 603 l 900 0 "},",":{"x_min":0,"x_max":206,"ha":303,"o":"m 206 5 q 150 -151 206 -88 q 0 -238 94 -213 l 0 -159 q 84 -100 56 -137 q 111 -2 111 -62 l 0 -2 l 0 205 l 206 205 l 206 5 "},"d":{"x_min":0,"x_max":722,"ha":836,"o":"m 722 0 l 530 0 l 530 101 q 303 -26 449 -26 q 72 103 155 -26 q 0 373 0 214 q 72 642 0 528 q 305 775 156 775 q 433 743 373 775 q 530 656 492 712 l 530 1013 l 722 1013 l 722 0 m 361 600 q 234 523 280 600 q 196 372 196 458 q 233 220 196 286 q 358 143 278 143 q 489 216 442 143 q 530 369 530 280 q 491 522 530 456 q 361 600 443 600 "},"¨":{"x_min":212,"x_max":609,"ha":933,"o":"m 609 1046 l 453 1046 l 453 1216 l 609 1216 l 609 1046 m 369 1046 l 212 1046 l 212 1216 l 369 1216 l 369 1046 "},"E":{"x_min":0,"x_max":761.109375,"ha":824,"o":"m 761 0 l 0 0 l 0 1013 l 734 1013 l 734 837 l 206 837 l 206 621 l 690 621 l 690 446 l 206 446 l 206 186 l 761 186 l 761 0 "},"Y":{"x_min":0,"x_max":836,"ha":931,"o":"m 836 1013 l 532 376 l 532 0 l 322 0 l 322 376 l 0 1013 l 208 1013 l 427 576 l 626 1013 l 836 1013 "},"\\"":{"x_min":0,"x_max":357,"ha":454,"o":"m 357 604 l 225 604 l 225 988 l 357 988 l 357 604 m 132 604 l 0 604 l 0 988 l 132 988 l 132 604 "},"‹":{"x_min":35.984375,"x_max":791.671875,"ha":828,"o":"m 791 17 l 36 352 l 35 487 l 791 823 l 791 672 l 229 421 l 791 168 l 791 17 "},"„":{"x_min":0,"x_max":483,"ha":588,"o":"m 206 5 q 150 -151 206 -88 q 0 -238 94 -213 l 0 -159 q 84 -100 56 -137 q 111 -2 111 -62 l 0 -2 l 0 205 l 206 205 l 206 5 m 483 5 q 427 -151 483 -88 q 277 -238 371 -213 l 277 -159 q 361 -100 334 -137 q 388 -2 388 -62 l 277 -2 l 277 205 l 483 205 l 483 5 "},"δ":{"x_min":6,"x_max":732,"ha":835,"o":"m 732 352 q 630 76 732 177 q 354 -25 529 -25 q 101 74 197 -25 q 6 333 6 174 q 89 581 6 480 q 323 690 178 690 q 66 864 201 787 l 66 1013 l 669 1013 l 669 856 l 348 856 q 532 729 461 789 q 673 566 625 651 q 732 352 732 465 m 419 551 q 259 496 321 551 q 198 344 198 441 q 238 208 198 267 q 357 140 283 140 q 484 203 437 140 q 526 344 526 260 q 499 466 526 410 q 419 551 473 521 "},"έ":{"x_min":16.671875,"x_max":652.78125,"ha":742,"o":"m 652 259 q 565 49 652 123 q 340 -25 479 -25 q 102 39 188 -25 q 16 197 16 104 q 45 299 16 250 q 134 390 75 348 q 58 456 86 419 q 25 552 25 502 q 120 717 25 653 q 322 776 208 776 q 537 710 456 776 q 625 508 625 639 l 445 508 q 415 585 445 563 q 327 608 386 608 q 254 590 293 608 q 215 544 215 573 q 252 469 215 490 q 336 453 280 453 q 369 455 347 453 q 400 456 391 456 l 400 308 l 329 308 q 247 291 280 308 q 204 223 204 269 q 255 154 204 172 q 345 143 286 143 q 426 174 398 143 q 454 259 454 206 l 652 259 m 579 1039 l 377 823 l 279 823 l 401 1039 l 579 1039 "},"ω":{"x_min":0,"x_max":945,"ha":1051,"o":"m 565 323 l 565 289 q 577 190 565 221 q 651 142 597 142 q 718 189 694 142 q 742 365 742 237 q 703 565 742 462 q 610 749 671 650 l 814 749 q 910 547 876 650 q 945 337 945 444 q 874 96 945 205 q 668 -29 793 -29 q 551 0 608 -29 q 470 78 495 30 q 390 0 444 28 q 276 -29 337 -29 q 69 96 149 -29 q 0 337 0 204 q 36 553 0 444 q 130 749 68 650 l 334 749 q 241 565 273 650 q 203 365 203 461 q 219 222 203 279 q 292 142 243 142 q 360 183 342 142 q 373 271 373 211 q 372 298 372 285 q 372 323 372 311 l 372 528 l 566 528 l 565 323 "},"´":{"x_min":0,"x_max":132,"ha":299,"o":"m 132 604 l 0 604 l 0 988 l 132 988 l 132 604 "},"±":{"x_min":29,"x_max":798,"ha":828,"o":"m 798 480 l 484 480 l 484 254 l 344 254 l 344 480 l 29 480 l 29 615 l 344 615 l 344 842 l 484 842 l 484 615 l 798 615 l 798 480 m 798 0 l 29 0 l 29 136 l 798 136 l 798 0 "},"|":{"x_min":0,"x_max":143,"ha":240,"o":"m 143 462 l 0 462 l 0 984 l 143 984 l 143 462 m 143 -242 l 0 -242 l 0 280 l 143 280 l 143 -242 "},"ϋ":{"x_min":0,"x_max":656,"ha":767,"o":"m 535 810 l 406 810 l 406 952 l 535 952 l 535 810 m 271 810 l 142 810 l 142 952 l 271 952 l 271 810 m 656 417 q 568 55 656 146 q 326 -25 490 -25 q 59 97 137 -25 q 0 369 0 192 l 0 748 l 200 748 l 200 369 q 216 222 200 268 q 326 142 245 142 q 440 247 411 142 q 456 422 456 304 l 456 748 l 656 748 l 656 417 "},"§":{"x_min":0,"x_max":633,"ha":731,"o":"m 633 469 q 601 356 633 406 q 512 274 569 305 q 570 197 548 242 q 593 105 593 152 q 501 -76 593 -5 q 301 -142 416 -142 q 122 -82 193 -142 q 43 108 43 -15 l 212 108 q 251 27 220 53 q 321 1 283 1 q 389 23 360 1 q 419 83 419 46 q 310 194 419 139 q 108 297 111 295 q 0 476 0 372 q 33 584 0 537 q 120 659 62 626 q 72 720 91 686 q 53 790 53 755 q 133 978 53 908 q 312 1042 207 1042 q 483 984 412 1042 q 574 807 562 921 l 409 807 q 379 875 409 851 q 307 900 349 900 q 244 881 270 900 q 218 829 218 862 q 324 731 218 781 q 524 636 506 647 q 633 469 633 565 m 419 334 q 473 411 473 372 q 451 459 473 436 q 390 502 430 481 l 209 595 q 167 557 182 577 q 153 520 153 537 q 187 461 153 491 q 263 413 212 440 l 419 334 "},"b":{"x_min":0,"x_max":722,"ha":822,"o":"m 416 -26 q 289 6 346 -26 q 192 101 232 39 l 192 0 l 0 0 l 0 1013 l 192 1013 l 192 656 q 286 743 226 712 q 415 775 346 775 q 649 644 564 775 q 722 374 722 533 q 649 106 722 218 q 416 -26 565 -26 m 361 600 q 232 524 279 600 q 192 371 192 459 q 229 221 192 284 q 357 145 275 145 q 487 221 441 145 q 526 374 526 285 q 488 523 526 460 q 361 600 442 600 "},"q":{"x_min":0,"x_max":722,"ha":833,"o":"m 722 -298 l 530 -298 l 530 97 q 306 -25 449 -25 q 73 104 159 -25 q 0 372 0 216 q 72 643 0 529 q 305 775 156 775 q 430 742 371 775 q 530 654 488 709 l 530 750 l 722 750 l 722 -298 m 360 601 q 234 527 278 601 q 197 378 197 466 q 233 225 197 291 q 357 144 277 144 q 488 217 441 144 q 530 370 530 282 q 491 523 530 459 q 360 601 443 601 "},"Ω":{"x_min":-0.03125,"x_max":1008.53125,"ha":1108,"o":"m 1008 0 l 589 0 l 589 199 q 717 368 670 265 q 764 580 764 471 q 698 778 764 706 q 504 855 629 855 q 311 773 380 855 q 243 563 243 691 q 289 360 243 458 q 419 199 336 262 l 419 0 l 0 0 l 0 176 l 202 176 q 77 355 123 251 q 32 569 32 459 q 165 908 32 776 q 505 1040 298 1040 q 844 912 711 1040 q 977 578 977 785 q 931 362 977 467 q 805 176 886 256 l 1008 176 l 1008 0 "},"ύ":{"x_min":0,"x_max":656,"ha":767,"o":"m 656 417 q 568 55 656 146 q 326 -25 490 -25 q 59 97 137 -25 q 0 369 0 192 l 0 748 l 200 748 l 201 369 q 218 222 201 269 q 326 142 245 142 q 440 247 411 142 q 456 422 456 304 l 456 748 l 656 748 l 656 417 m 579 1039 l 378 823 l 279 823 l 401 1039 l 579 1039 "},"z":{"x_min":0,"x_max":663.890625,"ha":753,"o":"m 663 0 l 0 0 l 0 154 l 411 591 l 25 591 l 25 749 l 650 749 l 650 584 l 245 165 l 663 165 l 663 0 "},"™":{"x_min":0,"x_max":951,"ha":1063,"o":"m 405 921 l 255 921 l 255 506 l 149 506 l 149 921 l 0 921 l 0 1013 l 405 1013 l 405 921 m 951 506 l 852 506 l 852 916 l 750 506 l 643 506 l 539 915 l 539 506 l 442 506 l 442 1013 l 595 1012 l 695 625 l 794 1013 l 951 1013 l 951 506 "},"ή":{"x_min":0,"x_max":669,"ha":779,"o":"m 669 -278 l 469 -278 l 469 390 q 448 526 469 473 q 348 606 417 606 q 244 553 288 606 q 201 441 201 501 l 201 0 l 0 0 l 0 749 l 201 749 l 201 665 q 301 744 244 715 q 423 774 359 774 q 606 685 538 774 q 669 484 669 603 l 669 -278 m 495 1039 l 293 823 l 195 823 l 317 1039 l 495 1039 "},"Θ":{"x_min":0,"x_max":993,"ha":1092,"o":"m 497 -29 q 133 127 272 -29 q 0 505 0 277 q 133 883 0 733 q 497 1040 272 1040 q 861 883 722 1040 q 993 505 993 733 q 861 127 993 277 q 497 -29 722 -29 m 497 154 q 711 266 631 154 q 782 506 782 367 q 712 746 782 648 q 497 858 634 858 q 281 746 361 858 q 211 506 211 648 q 280 266 211 365 q 497 154 359 154 m 676 430 l 316 430 l 316 593 l 676 593 l 676 430 "},"®":{"x_min":3,"x_max":1007,"ha":1104,"o":"m 507 -6 q 129 153 269 -6 q 3 506 3 298 q 127 857 3 713 q 502 1017 266 1017 q 880 855 740 1017 q 1007 502 1007 711 q 882 152 1007 295 q 507 -6 743 -6 m 502 934 q 184 800 302 934 q 79 505 79 680 q 184 210 79 331 q 501 76 302 76 q 819 210 701 76 q 925 507 925 331 q 820 800 925 682 q 502 934 704 934 m 782 190 l 639 190 q 627 225 632 202 q 623 285 623 248 l 623 326 q 603 411 623 384 q 527 439 584 439 l 388 439 l 388 190 l 257 190 l 257 829 l 566 829 q 709 787 654 829 q 772 654 772 740 q 746 559 772 604 q 675 497 720 514 q 735 451 714 483 q 756 341 756 419 l 756 299 q 760 244 756 265 q 782 212 764 223 l 782 190 m 546 718 l 388 718 l 388 552 l 541 552 q 612 572 584 552 q 641 635 641 593 q 614 695 641 672 q 546 718 587 718 "},"~":{"x_min":0,"x_max":851,"ha":949,"o":"m 851 968 q 795 750 851 831 q 599 656 730 656 q 406 744 506 656 q 259 832 305 832 q 162 775 193 832 q 139 656 139 730 l 0 656 q 58 871 0 787 q 251 968 124 968 q 442 879 341 968 q 596 791 544 791 q 691 849 663 791 q 712 968 712 892 l 851 968 "},"Ε":{"x_min":0,"x_max":761.546875,"ha":824,"o":"m 761 0 l 0 0 l 0 1012 l 735 1012 l 735 836 l 206 836 l 206 621 l 690 621 l 690 446 l 206 446 l 206 186 l 761 186 l 761 0 "},"³":{"x_min":0,"x_max":467,"ha":564,"o":"m 467 555 q 393 413 467 466 q 229 365 325 365 q 70 413 134 365 q 0 565 0 467 l 123 565 q 163 484 131 512 q 229 461 190 461 q 299 486 269 461 q 329 553 329 512 q 281 627 329 607 q 187 641 248 641 l 187 722 q 268 737 237 722 q 312 804 312 758 q 285 859 312 837 q 224 882 259 882 q 165 858 189 882 q 135 783 140 834 l 12 783 q 86 930 20 878 q 230 976 145 976 q 379 931 314 976 q 444 813 444 887 q 423 744 444 773 q 365 695 402 716 q 439 640 412 676 q 467 555 467 605 "},"[":{"x_min":0,"x_max":347.21875,"ha":444,"o":"m 347 -300 l 0 -300 l 0 1013 l 347 1013 l 347 866 l 188 866 l 188 -154 l 347 -154 l 347 -300 "},"L":{"x_min":0,"x_max":704.171875,"ha":763,"o":"m 704 0 l 0 0 l 0 1013 l 208 1013 l 208 186 l 704 186 l 704 0 "},"σ":{"x_min":0,"x_max":851.3125,"ha":940,"o":"m 851 594 l 712 594 q 761 369 761 485 q 658 83 761 191 q 379 -25 555 -25 q 104 87 208 -25 q 0 372 0 200 q 103 659 0 544 q 378 775 207 775 q 464 762 407 775 q 549 750 521 750 l 851 750 l 851 594 m 379 142 q 515 216 466 142 q 557 373 557 280 q 515 530 557 465 q 379 608 465 608 q 244 530 293 608 q 203 373 203 465 q 244 218 203 283 q 379 142 293 142 "},"ζ":{"x_min":0,"x_max":622,"ha":701,"o":"m 622 -32 q 604 -158 622 -98 q 551 -278 587 -218 l 373 -278 q 426 -180 406 -229 q 446 -80 446 -131 q 421 -22 446 -37 q 354 -8 397 -8 q 316 -9 341 -8 q 280 -11 291 -11 q 75 69 150 -11 q 0 283 0 150 q 87 596 0 437 q 291 856 162 730 l 47 856 l 47 1013 l 592 1013 l 592 904 q 317 660 422 800 q 197 318 197 497 q 306 141 197 169 q 510 123 408 131 q 622 -32 622 102 "},"θ":{"x_min":0,"x_max":714,"ha":817,"o":"m 357 1022 q 633 833 534 1022 q 714 486 714 679 q 634 148 714 288 q 354 -25 536 -25 q 79 147 175 -25 q 0 481 0 288 q 79 831 0 679 q 357 1022 177 1022 m 510 590 q 475 763 510 687 q 351 862 430 862 q 233 763 272 862 q 204 590 204 689 l 510 590 m 510 440 l 204 440 q 233 251 204 337 q 355 131 274 131 q 478 248 434 131 q 510 440 510 337 "},"Ο":{"x_min":0,"x_max":995,"ha":1092,"o":"m 497 -29 q 133 127 272 -29 q 0 505 0 277 q 132 883 0 733 q 497 1040 270 1040 q 861 883 722 1040 q 995 505 995 733 q 862 127 995 277 q 497 -29 724 -29 m 497 154 q 711 266 632 154 q 781 506 781 365 q 711 745 781 647 q 497 857 632 857 q 283 747 361 857 q 213 506 213 647 q 282 266 213 365 q 497 154 361 154 "},"Γ":{"x_min":0,"x_max":703.84375,"ha":742,"o":"m 703 836 l 208 836 l 208 0 l 0 0 l 0 1012 l 703 1012 l 703 836 "}," ":{"x_min":0,"x_max":0,"ha":375},"%":{"x_min":0,"x_max":1111,"ha":1213,"o":"m 861 484 q 1048 404 979 484 q 1111 228 1111 332 q 1048 51 1111 123 q 859 -29 979 -29 q 672 50 740 -29 q 610 227 610 122 q 672 403 610 331 q 861 484 741 484 m 861 120 q 939 151 911 120 q 967 226 967 183 q 942 299 967 270 q 861 333 912 333 q 783 301 811 333 q 756 226 756 269 q 783 151 756 182 q 861 120 810 120 m 904 984 l 316 -28 l 205 -29 l 793 983 l 904 984 m 250 984 q 436 904 366 984 q 499 730 499 832 q 436 552 499 626 q 248 472 366 472 q 62 552 132 472 q 0 728 0 624 q 62 903 0 831 q 250 984 132 984 m 249 835 q 169 801 198 835 q 140 725 140 768 q 167 652 140 683 q 247 621 195 621 q 327 654 298 621 q 357 730 357 687 q 329 803 357 772 q 249 835 301 835 "},"P":{"x_min":0,"x_max":771,"ha":838,"o":"m 208 361 l 208 0 l 0 0 l 0 1013 l 450 1013 q 682 919 593 1013 q 771 682 771 826 q 687 452 771 544 q 466 361 604 361 l 208 361 m 421 837 l 208 837 l 208 544 l 410 544 q 525 579 480 544 q 571 683 571 615 q 527 792 571 747 q 421 837 484 837 "},"Έ":{"x_min":0,"x_max":1172.546875,"ha":1235,"o":"m 1172 0 l 411 0 l 411 1012 l 1146 1012 l 1146 836 l 617 836 l 617 621 l 1101 621 l 1101 446 l 617 446 l 617 186 l 1172 186 l 1172 0 m 313 1035 l 98 780 l 0 780 l 136 1035 l 313 1035 "},"Ώ":{"x_min":0.4375,"x_max":1189.546875,"ha":1289,"o":"m 1189 0 l 770 0 l 770 199 q 897 369 849 263 q 945 580 945 474 q 879 778 945 706 q 685 855 810 855 q 492 773 561 855 q 424 563 424 691 q 470 360 424 458 q 600 199 517 262 l 600 0 l 180 0 l 180 176 l 383 176 q 258 355 304 251 q 213 569 213 459 q 346 908 213 776 q 686 1040 479 1040 q 1025 912 892 1040 q 1158 578 1158 785 q 1112 362 1158 467 q 986 176 1067 256 l 1189 176 l 1189 0 m 314 1092 l 99 837 l 0 837 l 136 1092 l 314 1092 "},"_":{"x_min":61.109375,"x_max":766.671875,"ha":828,"o":"m 766 -333 l 61 -333 l 61 -190 l 766 -190 l 766 -333 "},"Ϊ":{"x_min":-56,"x_max":342,"ha":503,"o":"m 342 1046 l 186 1046 l 186 1215 l 342 1215 l 342 1046 m 101 1046 l -56 1046 l -56 1215 l 101 1215 l 101 1046 m 249 0 l 41 0 l 41 1012 l 249 1012 l 249 0 "},"+":{"x_min":43,"x_max":784,"ha":828,"o":"m 784 353 l 483 353 l 483 0 l 343 0 l 343 353 l 43 353 l 43 489 l 343 489 l 343 840 l 483 840 l 483 489 l 784 489 l 784 353 "},"½":{"x_min":0,"x_max":1090,"ha":1188,"o":"m 1090 380 q 992 230 1090 301 q 779 101 886 165 q 822 94 784 95 q 924 93 859 93 l 951 93 l 973 93 l 992 93 l 1009 93 q 1046 93 1027 93 q 1085 93 1066 93 l 1085 0 l 650 0 l 654 38 q 815 233 665 137 q 965 376 965 330 q 936 436 965 412 q 869 461 908 461 q 806 435 831 461 q 774 354 780 409 l 659 354 q 724 505 659 451 q 870 554 783 554 q 1024 506 958 554 q 1090 380 1090 459 m 868 998 l 268 -28 l 154 -27 l 757 999 l 868 998 m 272 422 l 147 422 l 147 799 l 0 799 l 0 875 q 126 900 91 875 q 170 973 162 926 l 272 973 l 272 422 "},"Ρ":{"x_min":0,"x_max":771,"ha":838,"o":"m 208 361 l 208 0 l 0 0 l 0 1012 l 450 1012 q 682 919 593 1012 q 771 681 771 826 q 687 452 771 544 q 466 361 604 361 l 208 361 m 422 836 l 209 836 l 209 544 l 410 544 q 525 579 480 544 q 571 683 571 614 q 527 791 571 747 q 422 836 484 836 "},"\'":{"x_min":0,"x_max":192,"ha":289,"o":"m 192 834 q 137 692 192 751 q 0 626 82 632 l 0 697 q 101 830 101 726 l 0 830 l 0 1013 l 192 1013 l 192 834 "},"ª":{"x_min":0,"x_max":350,"ha":393,"o":"m 350 625 l 245 625 q 237 648 241 636 q 233 672 233 661 q 117 611 192 611 q 33 643 66 611 q 0 727 0 675 q 116 846 0 828 q 233 886 233 864 q 211 919 233 907 q 168 931 190 931 q 108 877 108 931 l 14 877 q 56 977 14 942 q 165 1013 98 1013 q 270 987 224 1013 q 329 903 329 955 l 329 694 q 332 661 329 675 q 350 641 336 648 l 350 625 m 233 774 l 233 809 q 151 786 180 796 q 97 733 97 768 q 111 700 97 712 q 149 689 126 689 q 210 713 187 689 q 233 774 233 737 "},"΅":{"x_min":57,"x_max":584,"ha":753,"o":"m 584 810 l 455 810 l 455 952 l 584 952 l 584 810 m 521 1064 l 305 810 l 207 810 l 343 1064 l 521 1064 m 186 810 l 57 810 l 57 952 l 186 952 l 186 810 "},"T":{"x_min":0,"x_max":809,"ha":894,"o":"m 809 831 l 509 831 l 509 0 l 299 0 l 299 831 l 0 831 l 0 1013 l 809 1013 l 809 831 "},"Φ":{"x_min":0,"x_max":949,"ha":1032,"o":"m 566 0 l 385 0 l 385 121 q 111 230 222 121 q 0 508 0 340 q 112 775 0 669 q 385 892 219 875 l 385 1013 l 566 1013 l 566 892 q 836 776 732 875 q 949 507 949 671 q 838 231 949 341 q 566 121 728 121 l 566 0 m 566 285 q 701 352 650 285 q 753 508 753 419 q 703 658 753 597 q 566 729 653 720 l 566 285 m 385 285 l 385 729 q 245 661 297 717 q 193 516 193 604 q 246 356 193 427 q 385 285 300 285 "},"j":{"x_min":-45.828125,"x_max":242,"ha":361,"o":"m 242 830 l 42 830 l 42 1013 l 242 1013 l 242 830 m 242 -119 q 180 -267 242 -221 q 20 -308 127 -308 l -45 -308 l -45 -140 l -24 -140 q 25 -130 8 -140 q 42 -88 42 -120 l 42 748 l 242 748 l 242 -119 "},"Σ":{"x_min":0,"x_max":772.21875,"ha":849,"o":"m 772 0 l 0 0 l 0 140 l 368 526 l 18 862 l 18 1012 l 740 1012 l 740 836 l 315 836 l 619 523 l 298 175 l 772 175 l 772 0 "},"›":{"x_min":36.109375,"x_max":792,"ha":828,"o":"m 792 352 l 36 17 l 36 168 l 594 420 l 36 672 l 36 823 l 792 487 l 792 352 "},"<":{"x_min":35.984375,"x_max":791.671875,"ha":828,"o":"m 791 17 l 36 352 l 35 487 l 791 823 l 791 672 l 229 421 l 791 168 l 791 17 "},"£":{"x_min":0,"x_max":716.546875,"ha":814,"o":"m 716 38 q 603 -9 658 5 q 502 -24 548 -24 q 398 -10 451 -24 q 239 25 266 25 q 161 12 200 25 q 77 -29 122 0 l 0 113 q 110 211 81 174 q 151 315 151 259 q 117 440 151 365 l 0 440 l 0 515 l 73 515 q 35 610 52 560 q 15 710 15 671 q 119 910 15 831 q 349 984 216 984 q 570 910 480 984 q 693 668 674 826 l 501 668 q 455 791 501 746 q 353 830 414 830 q 256 795 298 830 q 215 705 215 760 q 249 583 215 655 q 283 515 266 548 l 479 515 l 479 440 l 309 440 q 316 394 313 413 q 319 355 319 374 q 287 241 319 291 q 188 135 263 205 q 262 160 225 152 q 332 168 298 168 q 455 151 368 168 q 523 143 500 143 q 588 152 558 143 q 654 189 617 162 l 716 38 "},"t":{"x_min":0,"x_max":412,"ha":511,"o":"m 412 -6 q 349 -8 391 -6 q 287 -11 307 -11 q 137 38 177 -11 q 97 203 97 87 l 97 609 l 0 609 l 0 749 l 97 749 l 97 951 l 297 951 l 297 749 l 412 749 l 412 609 l 297 609 l 297 191 q 315 152 297 162 q 366 143 334 143 q 389 143 378 143 q 412 143 400 143 l 412 -6 "},"¬":{"x_min":0,"x_max":704,"ha":801,"o":"m 704 93 l 551 93 l 551 297 l 0 297 l 0 450 l 704 450 l 704 93 "},"λ":{"x_min":0,"x_max":701.390625,"ha":775,"o":"m 701 0 l 491 0 l 345 444 l 195 0 l 0 0 l 238 697 l 131 1013 l 334 1013 l 701 0 "},"W":{"x_min":0,"x_max":1291.671875,"ha":1399,"o":"m 1291 1013 l 1002 0 l 802 0 l 645 777 l 490 0 l 288 0 l 0 1013 l 215 1013 l 388 298 l 534 1012 l 757 1013 l 904 299 l 1076 1013 l 1291 1013 "},">":{"x_min":36.109375,"x_max":792,"ha":828,"o":"m 792 352 l 36 17 l 36 168 l 594 420 l 36 672 l 36 823 l 792 487 l 792 352 "},"v":{"x_min":0,"x_max":740.28125,"ha":828,"o":"m 740 749 l 473 0 l 266 0 l 0 749 l 222 749 l 373 211 l 529 749 l 740 749 "},"τ":{"x_min":0.28125,"x_max":618.734375,"ha":699,"o":"m 618 593 l 409 593 l 409 0 l 210 0 l 210 593 l 0 593 l 0 749 l 618 749 l 618 593 "},"ξ":{"x_min":0,"x_max":640,"ha":715,"o":"m 640 -14 q 619 -157 640 -84 q 563 -299 599 -230 l 399 -299 q 442 -194 433 -223 q 468 -85 468 -126 q 440 -25 468 -41 q 368 -10 412 -10 q 333 -11 355 -10 q 302 -13 311 -13 q 91 60 179 -13 q 0 259 0 138 q 56 426 0 354 q 201 530 109 493 q 106 594 144 553 q 65 699 65 642 q 94 787 65 747 q 169 856 123 828 l 22 856 l 22 1013 l 597 1013 l 597 856 l 497 857 q 345 840 398 857 q 257 736 257 812 q 366 614 257 642 q 552 602 416 602 l 552 446 l 513 446 q 313 425 379 446 q 199 284 199 389 q 312 162 199 184 q 524 136 418 148 q 640 -14 640 105 "},"&":{"x_min":-1,"x_max":910.109375,"ha":1007,"o":"m 910 -1 l 676 -1 l 607 83 q 291 -47 439 -47 q 50 100 135 -47 q -1 273 -1 190 q 51 431 -1 357 q 218 568 104 505 q 151 661 169 629 q 120 769 120 717 q 201 951 120 885 q 382 1013 276 1013 q 555 957 485 1013 q 635 789 635 894 q 584 644 635 709 q 468 539 548 597 l 615 359 q 664 527 654 440 l 844 527 q 725 223 824 359 l 910 -1 m 461 787 q 436 848 461 826 q 381 870 412 870 q 325 849 349 870 q 301 792 301 829 q 324 719 301 757 q 372 660 335 703 q 430 714 405 680 q 461 787 461 753 m 500 214 l 318 441 q 198 286 198 363 q 225 204 198 248 q 347 135 268 135 q 425 153 388 135 q 500 214 462 172 "},"Λ":{"x_min":0,"x_max":894.453125,"ha":974,"o":"m 894 0 l 666 0 l 447 757 l 225 0 l 0 0 l 344 1013 l 547 1013 l 894 0 "},"I":{"x_min":41,"x_max":249,"ha":365,"o":"m 249 0 l 41 0 l 41 1013 l 249 1013 l 249 0 "},"G":{"x_min":0,"x_max":971,"ha":1057,"o":"m 971 -1 l 829 -1 l 805 118 q 479 -29 670 -29 q 126 133 261 -29 q 0 509 0 286 q 130 884 0 737 q 493 1040 268 1040 q 790 948 659 1040 q 961 698 920 857 l 736 698 q 643 813 709 769 q 500 857 578 857 q 285 746 364 857 q 213 504 213 644 q 285 263 213 361 q 505 154 365 154 q 667 217 598 154 q 761 374 736 280 l 548 374 l 548 548 l 971 548 l 971 -1 "},"ΰ":{"x_min":0,"x_max":655,"ha":767,"o":"m 583 810 l 454 810 l 454 952 l 583 952 l 583 810 m 186 810 l 57 809 l 57 952 l 186 952 l 186 810 m 516 1039 l 315 823 l 216 823 l 338 1039 l 516 1039 m 655 417 q 567 55 655 146 q 326 -25 489 -25 q 59 97 137 -25 q 0 369 0 192 l 0 748 l 200 748 l 201 369 q 218 222 201 269 q 326 142 245 142 q 439 247 410 142 q 455 422 455 304 l 455 748 l 655 748 l 655 417 "},"`":{"x_min":0,"x_max":190,"ha":288,"o":"m 190 654 l 0 654 l 0 830 q 55 970 0 909 q 190 1040 110 1031 l 190 969 q 111 922 134 952 q 88 836 88 892 l 190 836 l 190 654 "},"·":{"x_min":0,"x_max":207,"ha":304,"o":"m 207 528 l 0 528 l 0 735 l 207 735 l 207 528 "},"Υ":{"x_min":-0.21875,"x_max":836.171875,"ha":914,"o":"m 836 1013 l 532 376 l 532 0 l 322 0 l 322 376 l 0 1013 l 208 1013 l 427 576 l 626 1013 l 836 1013 "},"r":{"x_min":0,"x_max":431.9375,"ha":513,"o":"m 431 564 q 269 536 320 564 q 200 395 200 498 l 200 0 l 0 0 l 0 748 l 183 748 l 183 618 q 285 731 224 694 q 431 768 345 768 l 431 564 "},"x":{"x_min":0,"x_max":738.890625,"ha":826,"o":"m 738 0 l 504 0 l 366 238 l 230 0 l 0 0 l 252 382 l 11 749 l 238 749 l 372 522 l 502 749 l 725 749 l 488 384 l 738 0 "},"μ":{"x_min":0,"x_max":647,"ha":754,"o":"m 647 0 l 477 0 l 477 68 q 411 9 448 30 q 330 -11 374 -11 q 261 3 295 -11 q 199 43 226 18 l 199 -278 l 0 -278 l 0 749 l 199 749 l 199 358 q 216 222 199 268 q 322 152 244 152 q 435 240 410 152 q 448 401 448 283 l 448 749 l 647 749 l 647 0 "},"h":{"x_min":0,"x_max":669,"ha":782,"o":"m 669 0 l 469 0 l 469 390 q 449 526 469 472 q 353 607 420 607 q 248 554 295 607 q 201 441 201 501 l 201 0 l 0 0 l 0 1013 l 201 1013 l 201 665 q 303 743 245 715 q 425 772 362 772 q 609 684 542 772 q 669 484 669 605 l 669 0 "},".":{"x_min":0,"x_max":206,"ha":303,"o":"m 206 0 l 0 0 l 0 207 l 206 207 l 206 0 "},"φ":{"x_min":-1,"x_max":921,"ha":990,"o":"m 542 -278 l 367 -278 l 367 -22 q 99 92 200 -22 q -1 376 -1 206 q 72 627 -1 520 q 288 769 151 742 l 288 581 q 222 495 243 550 q 202 378 202 439 q 240 228 202 291 q 367 145 285 157 l 367 776 l 515 776 q 807 667 694 776 q 921 379 921 558 q 815 93 921 209 q 542 -22 709 -22 l 542 -278 m 542 145 q 672 225 625 145 q 713 381 713 291 q 671 536 713 470 q 542 611 624 611 l 542 145 "},";":{"x_min":0,"x_max":208,"ha":306,"o":"m 208 528 l 0 528 l 0 735 l 208 735 l 208 528 m 208 6 q 152 -151 208 -89 q 0 -238 96 -212 l 0 -158 q 87 -100 61 -136 q 113 0 113 -65 l 0 0 l 0 207 l 208 207 l 208 6 "},"f":{"x_min":0,"x_max":424,"ha":525,"o":"m 424 609 l 300 609 l 300 0 l 107 0 l 107 609 l 0 609 l 0 749 l 107 749 q 145 949 107 894 q 328 1019 193 1019 l 424 1015 l 424 855 l 362 855 q 312 841 324 855 q 300 797 300 827 q 300 773 300 786 q 300 749 300 761 l 424 749 l 424 609 "},"“":{"x_min":0,"x_max":468,"ha":567,"o":"m 190 631 l 0 631 l 0 807 q 55 947 0 885 q 190 1017 110 1010 l 190 947 q 88 813 88 921 l 190 813 l 190 631 m 468 631 l 278 631 l 278 807 q 333 947 278 885 q 468 1017 388 1010 l 468 947 q 366 813 366 921 l 468 813 l 468 631 "},"A":{"x_min":0,"x_max":966.671875,"ha":1069,"o":"m 966 0 l 747 0 l 679 208 l 286 208 l 218 0 l 0 0 l 361 1013 l 600 1013 l 966 0 m 623 376 l 480 810 l 340 376 l 623 376 "},"‘":{"x_min":0,"x_max":190,"ha":289,"o":"m 190 631 l 0 631 l 0 807 q 55 947 0 885 q 190 1017 110 1010 l 190 947 q 88 813 88 921 l 190 813 l 190 631 "},"ϊ":{"x_min":-55,"x_max":337,"ha":389,"o":"m 337 810 l 208 810 l 208 952 l 337 952 l 337 810 m 74 810 l -55 810 l -55 952 l 74 952 l 74 810 m 242 0 l 42 0 l 42 748 l 242 748 l 242 0 "},"π":{"x_min":0.5,"x_max":838.890625,"ha":938,"o":"m 838 593 l 750 593 l 750 0 l 549 0 l 549 593 l 287 593 l 287 0 l 88 0 l 88 593 l 0 593 l 0 749 l 838 749 l 838 593 "},"ά":{"x_min":-1,"x_max":722,"ha":835,"o":"m 722 0 l 531 0 l 530 101 q 433 8 491 41 q 304 -25 375 -25 q 72 104 157 -25 q -1 372 -1 216 q 72 643 -1 530 q 308 775 158 775 q 433 744 375 775 q 528 656 491 713 l 528 749 l 722 749 l 722 0 m 361 601 q 233 527 277 601 q 196 375 196 464 q 232 224 196 288 q 358 144 277 144 q 487 217 441 144 q 528 370 528 281 q 489 523 528 457 q 361 601 443 601 m 579 1039 l 377 823 l 279 823 l 401 1039 l 579 1039 "},"O":{"x_min":0,"x_max":994,"ha":1094,"o":"m 497 -29 q 133 127 272 -29 q 0 505 0 277 q 131 883 0 733 q 497 1040 270 1040 q 860 883 721 1040 q 994 505 994 733 q 862 127 994 277 q 497 -29 723 -29 m 497 154 q 710 266 631 154 q 780 506 780 365 q 710 745 780 647 q 497 857 631 857 q 283 747 361 857 q 213 506 213 647 q 282 266 213 365 q 497 154 361 154 "},"n":{"x_min":0,"x_max":669,"ha":782,"o":"m 669 0 l 469 0 l 469 452 q 442 553 469 513 q 352 601 412 601 q 245 553 290 601 q 200 441 200 505 l 200 0 l 0 0 l 0 748 l 194 748 l 194 659 q 289 744 230 713 q 416 775 349 775 q 600 700 531 775 q 669 509 669 626 l 669 0 "},"l":{"x_min":41,"x_max":240,"ha":363,"o":"m 240 0 l 41 0 l 41 1013 l 240 1013 l 240 0 "},"¤":{"x_min":40.265625,"x_max":727.203125,"ha":825,"o":"m 727 792 l 594 659 q 620 552 620 609 q 598 459 620 504 l 725 331 l 620 224 l 491 352 q 382 331 443 331 q 273 352 322 331 l 144 224 l 40 330 l 167 459 q 147 552 147 501 q 172 658 147 608 l 40 794 l 147 898 l 283 759 q 383 776 330 776 q 482 759 434 776 l 620 898 l 727 792 m 383 644 q 308 617 334 644 q 283 551 283 590 q 309 489 283 517 q 381 462 335 462 q 456 488 430 462 q 482 554 482 515 q 455 616 482 588 q 383 644 429 644 "},"κ":{"x_min":0,"x_max":691.84375,"ha":779,"o":"m 691 0 l 479 0 l 284 343 l 196 252 l 196 0 l 0 0 l 0 749 l 196 749 l 196 490 l 440 749 l 677 749 l 416 479 l 691 0 "},"p":{"x_min":0,"x_max":722,"ha":824,"o":"m 415 -26 q 287 4 346 -26 q 192 92 228 34 l 192 -298 l 0 -298 l 0 750 l 192 750 l 192 647 q 289 740 230 706 q 416 775 347 775 q 649 645 566 775 q 722 375 722 534 q 649 106 722 218 q 415 -26 564 -26 m 363 603 q 232 529 278 603 q 192 375 192 465 q 230 222 192 286 q 360 146 276 146 q 487 221 441 146 q 526 371 526 285 q 488 523 526 458 q 363 603 443 603 "},"‡":{"x_min":0,"x_max":809,"ha":894,"o":"m 299 621 l 0 621 l 0 804 l 299 804 l 299 1011 l 509 1011 l 509 804 l 809 804 l 809 621 l 509 621 l 509 387 l 809 387 l 809 205 l 509 205 l 509 0 l 299 0 l 299 205 l 0 205 l 0 387 l 299 387 l 299 621 "},"ψ":{"x_min":0,"x_max":875,"ha":979,"o":"m 522 142 q 657 274 620 163 q 671 352 671 316 l 671 748 l 875 748 l 875 402 q 806 134 875 240 q 525 -22 719 -1 l 525 -278 l 349 -278 l 349 -22 q 65 135 152 -1 q 0 402 0 238 l 0 748 l 204 748 l 204 352 q 231 240 204 295 q 353 142 272 159 l 353 922 l 524 922 l 522 142 "},"η":{"x_min":0,"x_max":669,"ha":779,"o":"m 669 -278 l 469 -278 l 469 390 q 448 526 469 473 q 348 606 417 606 q 244 553 288 606 q 201 441 201 501 l 201 0 l 0 0 l 0 749 l 201 749 l 201 665 q 301 744 244 715 q 423 774 359 774 q 606 685 538 774 q 669 484 669 603 l 669 -278 "}}'),t3="bold",e3=1216,n3=-100,i3="normal",s3={yMin:-333,xMin:-162,yMax:1216,xMax:1681},r3=1e3,o3={postscript_name:"Helvetiker-Bold",version_string:"Version 1.00 2004 initial release",vendor_url:"http://www.magenta.gr",full_font_name:"Helvetiker Bold",font_family_name:"Helvetiker",copyright:"Copyright (c) Magenta ltd, 2004.",description:"",trademark:"",designer:"",designer_url:"",unique_font_identifier:"Magenta ltd:Helvetiker Bold:22-10-104",license_url:"http://www.ellak.gr/fonts/MgOpen/license.html",license_description:`Copyright (c) 2004 by MAGENTA Ltd. All Rights Reserved.\r
\r
Permission is hereby granted, free of charge, to any person obtaining a copy of the fonts accompanying this license ("Fonts") and associated documentation files (the "Font Software"), to reproduce and distribute the Font Software, including without limitation the rights to use, copy, merge, publish, distribute, and/or sell copies of the Font Software, and to permit persons to whom the Font Software is furnished to do so, subject to the following conditions: \r
\r
The above copyright and this permission notice shall be included in all copies of one or more of the Font Software typefaces.\r
\r
The Font Software may be modified, altered, or added to, and in particular the designs of glyphs or characters in the Fonts may be modified and additional glyphs or characters may be added to the Fonts, only if the fonts are renamed to names not containing the word "MgOpen", or if the modifications are accepted for inclusion in the Font Software itself by the each appointed Administrator.\r
\r
This License becomes null and void to the extent applicable to Fonts or Font Software that has been modified and is distributed under the "MgOpen" name.\r
\r
The Font Software may be sold as part of a larger software package but no copy of one or more of the Font Software typefaces may be sold by itself. \r
\r
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL MAGENTA OR PERSONS OR BODIES IN CHARGE OF ADMINISTRATION AND MAINTENANCE OF THE FONT SOFTWARE BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM OTHER DEALINGS IN THE FONT SOFTWARE.`,manufacturer_name:"Magenta ltd",font_sub_family_name:"Bold"},a3=-334,l3="Helvetiker",c3=1549,h3=50,dl={glyphs:Qm,cssFontWeight:t3,ascender:e3,underlinePosition:n3,cssFontStyle:i3,boundingBox:s3,resolution:r3,original_font_information:o3,descender:a3,familyName:l3,lineHeight:c3,underlineThickness:h3},ai={axisX:-19.5,gateZ:48,streetFrontZ:32,streetRearZ:18,passageWidth:11},Sn={x:-43,z:-25,yaw:Math.PI*.76,scale:.9};function jr(i,t,e=0){const n=i-Sn.x,s=t-Sn.z,r=Math.cos(Sn.yaw),o=Math.sin(Sn.yaw),a=(r*n-o*s)/Sn.scale,c=(o*n+r*s)/Sn.scale;return Math.abs(a)<17+e&&c>-13-e&&c<17+e}const Ye=(i,t,e)=>new V(i,t,e),Jt={blue:"#0084cb",teal:"#34c9b0",tealDark:"#139f94",red:"#d82428",redDark:"#ad1420",white:"#fffdf1",glass:"#8be4ed",gray:"#adb9b6",stone:"#9aafb9",stoneLight:"#c4d0ca",yellow:"#f5cc39",cream:"#f8e5a8",brown:"#673e23",black:"#202a31",green:"#43c32c"};function u3(){const i=new ee;i.name="Shanghai LEGOLAND entrance",i.position.set(ai.axisX,.55,ai.gateZ);const t=new Xt(i),e=new Map;function n(F){return e.has(F)||e.set(F,new _n({color:F,roughness:.38,metalness:0})),e.get(F)}function s(F,q,w,U=0,j=0,ut=0){const St=new fe(q,n(w));return St.name=F,St.position.set(U,j,ut),St.castShadow=!0,St.receiveShadow=!0,i.add(St),St}function r(F){const q=new qe;return F.forEach(([w,U],j)=>j?q.lineTo(w,U):q.moveTo(w,U)),q.closePath(),q}function o(F,q,w,U,j,ut,St){return s(F,new We(r(q),{depth:w,bevelEnabled:!0,bevelSegments:2,steps:1,bevelSize:.045,bevelThickness:.045}),U,j,ut,St)}function a(F,q,w,U){return s(F,new En(new ye(q),Math.max(32,q.length*6),w,10,!1),U)}function c(F,q,w,U,j,ut){return s(F,new Ke(j,20,14),ut,q,w,U)}function l(F){const q=new Ri(F,48),w=q.getIndex(),U=q.getAttribute("normal");for(let j=0;j<w.count;j+=3){const ut=w.getX(j+1);w.setX(j+1,w.getX(j+2)),w.setX(j+2,ut)}for(let j=0;j<U.count;j++)U.setZ(j,-1);return q.rotateX(Math.PI/2),q}const h=new qe;h.moveTo(-31,14),h.bezierCurveTo(-26,7,-24,0,-23,-12),h.lineTo(23,-12),h.bezierCurveTo(24,0,26,7,31,14),h.closePath(),s("Cream entrance forecourt",l(h),"#fff3cc",0,.06,0);const f=new qe;f.moveTo(-8,14),f.bezierCurveTo(-8.5,8,-4,3,-4,-4),f.lineTo(-4,-12),f.lineTo(4,-12),f.lineTo(4,-4),f.bezierCurveTo(4,3,6,10,6,14),f.closePath(),s("Peach approach path",l(f),"#f6cdb4",0,.12,0);const p=t.at(-18,.1,0);p.box(0,0,0,6.2,.32,5.5,Jt.gray),p.box(0,.32,-.4,5.9,3.2,4.6,Jt.gray);for(const F of[-2.5,2.5])p.box(F,.25,2.45,.68,3.45,1,Jt.stoneLight);p.box(0,.34,2.56,3.25,2.96,.18,"#459ba8");for(const F of[-.81,.81])p.box(F,.4,2.72,1.51,2.85,.16,Jt.glass),p.box(F-.45,.55,2.82,.13,2.5,.03,"#c3f7f5");p.box(0,.4,2.84,.11,2.86,.1,Jt.white),p.box(0,3.36,0,6.75,.42,5.9,Jt.cream),p.box(0,3.78,0,6.15,2.3,5.15,Jt.white);for(const F of[-2.25,0,2.25])p.box(F,3.84,2.65,.9,2.14,.25,Jt.red);for(const F of[-1.65,.25,2.05])p.box(-3.12,3.84,F,.18,2.14,.83,Jt.red);p.box(3.12,3.84,0,.18,2.14,5.1,Jt.cream),p.box(0,6.08,0,6.85,.48,5.9,Jt.blue);for(let F=-2.7;F<=2.7;F+=1.35)for(let q=-2.2;q<=2.2;q+=1.45)p.cylinder(F,6.56,q,.37,.27,Jt.blue);const d=t.at(-19.1,6.6,-.5);d.box(0,0,0,2.7,.6,2.4,Jt.redDark),d.box(.2,.6,0,1.9,.75,1.9,Jt.red),d.box(-.1,1.35,0,1.4,1.15,1.5,Jt.redDark),d.box(.18,2.5,0,1.85,.65,1.6,Jt.red);for(const[F,q,w]of[[-1,.65,.9],[.55,1.8,.72],[-.5,2.9,.7]])d.cylinder(F,q,w,.42,.28,Jt.red);s("Turquoise platform bowl",new we(2.45,1.8,1.2,48),Jt.teal,-19.1,10.35,-.5),t.cylinder(-19.1,10.85,-.5,2.65,.35,Jt.tealDark),t.cylinder(-19.1,11.2,-.5,2.68,.24,Jt.teal);for(let F=0;F<9;F++){const q=F/8*Math.PI-Math.PI/2,w=-19.1+Math.sin(q)*2.18,U=-.5+Math.cos(q)*2.18,j=s("Platform window",new Jn(.45,.3,.075),"#267f83",w,10.34,U);j.rotation.y=q}const x=[];for(let F=0;F<=100;F++){const q=F/100,w=.8+q*Math.PI*1.55,U=2.55+q*1.45;x.push(Ye(-19.1+Math.sin(w)*U,10.9-q*7.7,-.5+Math.cos(w)*U))}const g=[[-.62,.32],[-.62,-.12],[.62,-.12],[.62,.32],[.48,.32],[.48,0],[-.48,0],[-.48,.32]],m=[],u=[];x.forEach((F,q)=>{const w=Ye(F.x+19.1,0,F.z+.5).normalize();for(const[U,j]of g)m.push(F.x+w.x*U,F.y+j,F.z+w.z*U);if(q!==0)for(let U=0;U<g.length;U++){const j=(q-1)*g.length+U,ut=(q-1)*g.length+(U+1)%g.length;u.push(j,ut,ut+g.length,j,ut+g.length,j+g.length)}});const E=new Ce;E.setAttribute("position",new re(m,3)),E.setIndex(u),E.computeVertexNormals(),s("Spiral slide with open channel",E,Jt.teal).material.side=De;const M=t.at(-19.1,11.44,-.45);for(const F of[-.23,.23])M.box(F,0,0,.38,.75,.54,F<0?Jt.red:Jt.blue);M.box(0,.75,0,1.02,.94,.62,"#40b940"),M.cylinder(0,1.69,0,.44,.63,"#fbd232"),M.box(0,2.31,-.06,1.03,.18,.8,Jt.red),M.box(.14,2.49,-.13,.62,.2,.57,Jt.red);for(const F of[-.16,.16])M.box(F,2.03,.425,.1,.12,.04,Jt.black);M.beam(Ye(.5,1.48,0),Ye(.89,1.07,.06),.3,.32,"#40b940"),M.cylinder(.98,1.03,.06,.17,3.08,"#8c683b"),M.box(1.55,3.29,.06,1.2,.66,.09,Jt.red),M.box(1.95,3.16,.06,.58,.36,.09,Jt.red);const y=t.at(18,.1,.25);y.box(-2.1,0,.35,1.65,.45,2.4,Jt.black),y.box(-2.02,.45,0,1.21,2.05,1.8,Jt.redDark),y.box(-2.2,2.5,0,1.44,2.7,2.4,Jt.red),y.box(-1.9,5.2,-.1,1.9,1.25,2.7,Jt.red),y.box(-.25,2.6,.5,4.32,3.45,3.4,Jt.redDark),y.box(-.25,2.83,2.25,4.23,3.1,.25,Jt.red),o("Left white tooth panel",[[-1.85,2.99],[-.24,2.99],[-.24,5.62],[-1.64,5.62]],.17,Jt.white,18,.1,2.64),o("Right white tooth panel",[[.08,2.99],[1.48,2.99],[1.84,5.62],[.2,5.62]],.17,Jt.white,18,.1,2.64),y.box(2.24,.35,.23,1.12,2.5,2.5,Jt.cream),y.box(5.25,.35,.23,1.08,2.5,2.5,Jt.cream),y.box(3.73,2.45,.23,4.12,1.02,2.7,Jt.cream),y.box(4.86,.35,-.1,.8,1.6,.5,Jt.black),y.box(3.77,3.25,.3,4.2,1.83,2.8,"#238f28");for(let F=0;F<12;F++)y.box(1.85+F*.35,3.25,1.77,.23,1.84,.18,Jt.green);o("Brown character face",[[-3.02,6.1],[2.35,6.1],[2.57,7.06],[1.66,7.94],[-2.67,8.2]],3.1,Jt.brown,18,.1,-.2),o("Sweeping yellow eyebrow roof",[[-3.75,8.23],[-3.58,8.82],[-2.2,8.9],[.3,8.32],[2.7,7.28],[3.05,6.64],[2.48,6.76],[.25,7.77],[-2.2,8.21]],3.45,Jt.yellow,18,.1,-.4);for(const[F,q,w]of[[16.08,7.96,.68],[17.24,7.2,.58]])c("White cartoon eye",F,q,3.11,w,Jt.white).scale.z=.48,c("Blue iris",F+.04,q-.04,3.4,w*.5,"#355bc2").scale.z=.42,c("Black pupil",F+.06,q-.04,3.51,w*.26,"#172248").scale.z=.4,c("Eye highlight",F-.045,q+.13,3.57,w*.11,"#ffffff");const L=t.at(20,.1,-2.15);L.box(0,0,0,4.65,9.2,3.6,Jt.stone),L.box(0,8.9,0,5.1,.58,3.98,Jt.stoneLight);const S=r([[-2.1,9.48],[2.1,9.48],[2.1,12.65],[1.5,13.55],[-1.5,13.55],[-2.1,12.65]]),R=new or;R.moveTo(-.88,9.76),R.lineTo(-.88,11.25),R.quadraticCurveTo(-.88,12.05,0,12.55),R.quadraticCurveTo(.88,12.05,.88,11.25),R.lineTo(.88,9.76),R.closePath(),S.holes.push(R),s("Castle tower with open arch",new We(S,{depth:2.9,bevelEnabled:!1}),Jt.stone,20,.1,-3.6);for(const F of[-2.13,2.13])L.box(F,11.65,0,.82,1.12,3.4,Jt.stoneLight);L.box(0,13.52,0,4.22,.48,3.6,Jt.stoneLight),L.box(0,14,0,2.33,.65,2.4,"#d9654c");const P=s("Blue castle spire",new nn(1.8,3,4),Jt.blue,20,16.05,-2.15);P.rotation.y=Math.PI/4;for(let F=0;F<4;F++)L.box(F%2?-.65:.75,5.4+F*1.45,1.82,1.25,.46,.12,F%2?Jt.stoneLight:"#859aa6");a("Climbing plant stem",[Ye(22.6,4.8,1),Ye(21.5,7.25,1.55),Ye(19.35,9.2,1.8),Ye(19.5,11.4,1.6)],.25,"#49b82e"),a("Flower stem",[Ye(19.5,9.15,1.8),Ye(18.3,9.7,1.72),Ye(17.1,10.75,1.72)],.22,"#3cb326");for(const[F,q,w,U]of[[19.6,10.8,1.6,-.5],[20.2,8.7,1.95,-1],[21.5,7.1,1.8,.7],[23,5.4,1.2,-.7],[24.2,5.7,1.1,.7]]){const j=o("Pointed green leaf",[[0,0],[-.2,.75],[.28,1.57],[.9,1.22],[.75,.45]],.22,"#67d62b",F,q,w);j.rotation.z=U}const v=t.at(16.65,10.33,1.5,-.18);v.box(0,0,0,2.04,1.5,1.54,"#d71527"),v.box(0,1.5,0,1.26,.48,1.2,Jt.red),v.box(-1.25,.33,.06,.65,.9,1.12,Jt.red),v.box(1.17,.42,.03,.65,.94,1.06,"#b91926"),v.box(-.18,1.98,0,.57,.24,.6,"#ec4255");for(const F of[21.1,22.4,23.7])a("Planter sprout",[Ye(F,4.65,.4),Ye(F+.3,5.3,.5),Ye(F-.35,5.95,.5)],.16,Jt.green);for(const[F,q,w]of[[-15.52,2.85,-.7],[-15.05,3.15,.55],[-15.8,3.5,-.15]]){const U=o("Left pillar greenery",[[0,0],[-.36,.58],[0,1.1],[.42,.48]],.17,"#8cd735",F,q,2.98);U.rotation.z=w}t.box(-.2,8.25,-.4,32.7,3.05,1.15,"#ced5bc"),t.box(-.2,11.3,-.4,32.7,.18,1.24,"#e5e6c8");const b=new ul().parse(dl),N=new fl("LEGOLAND",{font:b,size:2.5,depth:.24,curveSegments:6,bevelEnabled:!0,bevelThickness:.025,bevelSize:.022,bevelSegments:2});N.computeBoundingBox();const k=N.boundingBox,H=k.max.x-k.min.x;s("LEGOLAND raised black letters",N,"#111918",-7.7,11.57,.46).scale.set(17.2/H,1,1);const $=Array.from({length:57},(F,q)=>{const w=qn.degToRad(56+q/56*164);return Ye(-6.53+Math.cos(w)*3.58,12.48+Math.sin(w)*3.58,.52)});a("Yellow sun arc",$,.13,"#f8d946");for(const[F,q,w,U]of[[-10.62,14.67,-11.35,15.16],[-10.7,12.08,-11.84,12.02],[-10.3,9.85,-11.09,9.33]])a("Sun ray",[Ye(F,q,.52),Ye(w,U,.52)],.13,"#f8d946");const ot=document.createElement("canvas");ot.width=1800,ot.height=280;const dt=new Ai(ot);dt.colorSpace=ze,dt.anisotropy=8;const it=new fe(new On(18.4,2.86),new gn({map:dt,transparent:!0,depthWrite:!1,toneMapped:!1}));it.name="Bilingual Shanghai Resort inscription",it.position.set(1.05,9.86,.196),i.add(it);function Mt(F,q,w,U){const j=[...q].map(St=>F.measureText(St).width);let ut=(ot.width-j.reduce((St,O)=>St+O,0)-(q.length-1)*U)/2;[...q].forEach((St,O)=>{F.fillText(St,ut,w),ut+=j[O]+U})}function At(){const F=ot.getContext("2d");F.clearRect(0,0,ot.width,ot.height),F.textBaseline="middle",F.fillStyle="#bf302b",F.font="900 100px Arial, sans-serif",Mt(F,"SHANGHAI RESORT",72,19),F.fillStyle="#1c2725",F.font='800 120px "Noto Sans SC", "PingFang SC", sans-serif',Mt(F,"上海乐高乐园度假区",207,20),dt.needsUpdate=!0}At(),document.fonts.load('800 120px "Noto Sans SC"').then(At,()=>{});const z=document.createElement("canvas");z.width=256,z.height=256;const W=z.getContext("2d");W.fillStyle="#fff8dc",W.fillRect(0,0,256,256),W.fillStyle="#df171e",W.fillRect(9,9,238,238),W.font="italic 900 71px Arial, sans-serif",W.textAlign="center",W.textBaseline="middle",W.lineJoin="round",W.strokeStyle="#141414",W.lineWidth=22,W.strokeText("LEGO",128,139,207),W.strokeStyle="#ffd629",W.lineWidth=14,W.strokeText("LEGO",128,139,207),W.strokeStyle="#171717",W.lineWidth=7,W.strokeText("LEGO",128,139,207),W.fillStyle="#ffffff",W.fillText("LEGO",128,139,207);const C=new Ai(z);C.colorSpace=ze,t.box(5.2,13.94,.4,2.62,2.76,.36,Jt.white);const K=new fe(new On(2.57,2.7),new gn({map:C,toneMapped:!1}));return K.name="Red LEGO logo above wordmark",K.position.set(5.2,15.32,.595),i.add(K),t.finish(),i}const zn=(i,t,e)=>new V(i,t,e),tt={white:"#f3f1ea",mortar:"#d2d9d4",window:"#bdccce",blue:"#1557cb",azure:"#188be0",navy:"#153f78",aqua:"#50ddc9",mint:"#86e8c7",teal:"#3fcdb2",tealDark:"#28989d",lime:"#aff220",green:"#64c825",yellow:"#f4da2d",lemon:"#e9ed93",cream:"#e7dfa0",red:"#da1924",orange:"#eaa122",purple:"#9543cf",lilac:"#c286e5",pink:"#e4bee9",violet:"#662497",black:"#243136",sand:"#fff0cd"};function f3(){const i=new ee;i.name="Brick Street and LEGOLAND Hotel",i.position.y=.55;const t=new Xt(i),e=new Map;function n(w,U,j,ut=0,St=0,O=0,T=i){e.has(j)||e.set(j,new _n({color:j,roughness:.38}));const G=new fe(U,e.get(j));return G.name=w,G.position.set(ut,St,O),G.castShadow=!0,G.receiveShadow=!0,T.add(G),G}function s(w){const U=new qe;return w.forEach(([j,ut],St)=>St?U.lineTo(j,ut):U.moveTo(j,ut)),U.closePath(),U}function r(w,U,j,ut,St,O,T,G=i){return n(w,new We(s(U),{depth:j,bevelEnabled:!0,bevelSize:.055,bevelThickness:.055,bevelSegments:2}),ut,St,O,T,G)}function o(w,U,j,ut,St,O,T,G,X=.42,Y,Q){const ct=[zn(-St/2,0,-O/2),zn(St/2,0,-O/2),zn(St/2,0,O/2),zn(-St/2,0,O/2),zn(-St*X/2,T,0),zn(St*X/2,T,0)];[[0,4,5,1],[1,5,2],[2,5,4,3],[3,4,0]].forEach((_t,Ft)=>{const Ut=Ft===2&&Y?[{points:[ct[2],ct[5],zn(0,T,0),zn(0,0,O/2)],color:G[2%G.length]},{points:[zn(0,0,O/2),zn(0,T,0),ct[4],ct[3]],color:Y}]:[{points:_t.map(D=>ct[D]),color:G[Ft%G.length]}];for(const D of Ut){const A=[];for(let mt=1;mt<D.points.length-1;mt++)for(const wt of[D.points[0],D.points[mt],D.points[mt+1]])A.push(...wt.toArray());const nt=new Ce;nt.setAttribute("position",new re(A,3)),nt.computeVertexNormals(),n(w,nt,D.color,U,j,ut,Q?.root)}}),(Q?.bricks??t).box(U,j-.28,ut,St,.3,O,G[0])}function a(w,U,j,ut,St,O,T,G=1.55){w.box(U,j,ut,St,.42,O,T);for(let X=-St/2+G/2;X<St/2;X+=G)for(let Y=-O/2+G/2;Y<O/2;Y+=G)w.cylinder(U+X,j+.42,ut+Y,.38,.22,T)}function c(w,U,j,ut,St,O=1.77,T=1.53){w.box(U,j,ut,O,T,.18,St),w.box(U,j+T*.4,ut+.12,O*.48,T*.34,.065,St===tt.white?tt.mortar:tt.white),w.box(U,j+T*.43,ut+.16,O*.35,T*.23,.04,St===tt.white?tt.window:"#d9edf0")}function l(w,U,j,ut,St,O,T="#ffffff",G="#ffffff"){const X=document.createElement("canvas");X.width=1024,X.height=192;const Y=new Ai(X);Y.colorSpace=ze;function Q(){const ft=X.getContext("2d");ft.clearRect(0,0,1024,192),ft.fillStyle=G,ft.beginPath(),ft.roundRect(3,3,1018,186,90),ft.fill(),ft.fillStyle=O,ft.beginPath(),ft.roundRect(13,13,998,166,80),ft.fill(),ft.fillStyle=T,ft.font='800 106px "Noto Sans SC", "PingFang SC", sans-serif',ft.textAlign="center",ft.textBaseline="middle",ft.fillText(w,512,100,920),Y.needsUpdate=!0}Q(),document.fonts.load('800 106px "Noto Sans SC"').then(Q,()=>{});const ct=new rh(new Qa({map:Y,transparent:!0,toneMapped:!1,depthWrite:!1,depthTest:!1}));ct.name=w,ct.position.set(U,j,ut),ct.scale.set(St,St*192/1024,1),ct.renderOrder=3,i.add(ct)}t.box(-1,-.015,26,107,.13,34,tt.sand);const h=t.at(0,0,0),{axisX:f,passageWidth:p,streetFrontZ:d,streetRearZ:x}=ai,g=f-p/2,m=f+p/2,u=(d+x)/2,E=d-x;h.box((-51+g)/2,.13,u,g+51,12.35,E,tt.mortar),h.box((m+4)/2,.13,u,4-m,12.35,E,tt.mortar),h.box(f,4.55,u,p,7.93,E,tt.mortar);for(const w of[g-.1,m+.1])h.box(w,.13,d-.35,.8,4.42,.9,tt.yellow),h.box(w,.13,d-.25,.9,1.05,1.05,tt.black);h.box(f,4.4,d+.13,p+.6,.45,.48,tt.blue),h.box(-23.5,12.42,25,55.3,.4,14.55,tt.white);for(let w=0;w<7;w++)for(let U=0;U<29;U++){const j=-50.15+U*1.86,ut=.35+w*1.68;if(j+.885>g&&j-.885<m&&ut<4.55)continue;let St=tt.white;(U===0&&w<6||U===6&&w>1&&w<6||w===3&&U<16||w===1&&U>=7&&U<=14||U===13&&w<5)&&(St=tt.blue),(U>=17&&U<=21&&w>=2&&w<=5||U>=26&&w>=1&&w<=5)&&(St=tt.mint),(U===9&&w===3||U===18&&w===5)&&(St=tt.aqua),c(h,j,ut,32.1,St)}const M=h.at(-51.1,0,25,-Math.PI/2);for(let w=0;w<7;w++)for(let U=0;U<7;U++)c(M,-5.58+U*1.86,.35+w*1.68,0,U===2||w===2?tt.blue:tt.white);const y=h.at(-23.5,0,17.88,Math.PI);for(let w=0;w<7;w++)for(let U=0;U<29;U++){const j=-26.65+U*1.86,ut=-23.5-j;ut+.885>g&&ut-.885<m&&w<3||c(y,j,.35+w*1.68,0,w===3?tt.blue:tt.white)}h.box(-42.3,12.85,24.4,16.5,.3,13.1,tt.lime),h.box(-17.5,12.85,24.4,31.9,.3,13.1,tt.lime),h.box(-24.7,12.98,18.4,45.9,.35,.55,tt.navy),h.box(-40,12.98,31.3,22,.34,.55,tt.navy),h.box(-19,12.98,31.3,8.5,.34,.55,tt.navy),o("Broad turquoise rear roof",-31,17.1,23,24,12,3.4,[tt.aqua,tt.teal,tt.teal,tt.tealDark],.22),o("Lower mint and lime roof",-28.5,13.25,28.1,17,9.2,5,[tt.aqua,tt.teal,tt.aqua,tt.lime],.35,tt.lime);for(const[w,U,j]of[[-32,20.5,23],[-29.5,20.5,23],[-30.8,18.25,27.2],[-27.5,18.25,27.2],[-25,18.25,27.2]])h.cylinder(w,U,j,.43,.22,tt.teal);h.box(-32.2,18.7,25.1,2.2,.5,1.8,tt.tealDark),h.box(-32.2,19.2,25.1,1.6,.55,1.25,tt.tealDark),h.box(-32.2,19.75,25.1,.9,.6,.7,tt.tealDark),h.cylinder(-32.2,20.35,25.1,.16,1.1,tt.tealDark);const L=n("Tapered teal corner tower",new we(.3,1,7.5,4),tt.tealDark,-47.6,17.05,25.4);L.geometry.rotateY(Math.PI/4),L.scale.set(6.5/Math.SQRT2,1,8.9/Math.SQRT2),h.box(-47.6,13.02,25.4,6.8,.3,9.2,tt.blue),h.cylinder(-48,20.7,25.3,.7,4,tt.blue),h.cylinder(-48,24.7,25.3,1.05,.4,tt.azure),h.box(-50.9,0,29,.5,11.7,5.8,tt.yellow),l("积木街道",-29,10.25,33.4,18.7,"#ef8724");const S=t.at(0,0,0);S.box(17.5,.13,25,27,13.9,14,tt.white),S.box(24,.13,13.5,18,13.9,9,tt.white),S.box(18,14.03,25,28,.4,14.4,tt.cream),S.box(24,14.03,13.5,18.4,.4,9.4,tt.cream);for(let w=0;w<7;w++)for(let U=0;U<14;U++)c(S,5.2+U*1.84,1.45+w*1.69,32.11,tt.white,1.74);const R=S.at(17.5,0,17.88,Math.PI),P=S.at(24,0,8.88,Math.PI),v=S.at(14.88,0,13.5,-Math.PI/2);for(let w=0;w<7;w++){for(let U=0;U<14;U++){const j=-12.3+U*1.84;17.5-j<14.8&&c(R,j,1.45+w*1.69,0,w===3?tt.mint:tt.white,1.74)}for(let U=0;U<9;U++)c(P,-7.36+U*1.84,1.45+w*1.69,0,U<2?tt.lilac:U===5&&w>1&&w<6?tt.mint:tt.white,1.74);for(let U=0;U<5;U++)c(v,-3.48+U*1.74,1.45+w*1.69,0,w===3?tt.mint:tt.white,1.64)}S.box(24,.15,8.8,17.5,1.16,.2,tt.lemon),S.box(24,13.32,8.78,18.1,.42,.25,tt.mint);for(let w=0;w<10;w++)S.box(5.5+w*2.54,.2,32.15,2.45,2.3,.3,[tt.yellow,tt.orange,tt.red,tt.lime,tt.white][w%5]);S.box(17.5,3,32.26,26.9,.55,.4,tt.mint);const b=[[20.3,4.95,4.8,7.1,tt.red],[26.2,4.95,2.2,7.1,tt.lilac],[29,6.8,1.8,5.15,tt.purple]];for(const[w,U,j,ut,St]of b){S.box(w,U,32.35,j+.45,ut+.4,.35,tt.white),S.box(w,U+.2,32.57,j,ut,.2,St);for(let O=0;O<4;O++)S.box(w+(O%2?-.5:.45)*j/3,U+.6+O*1.6,32.7,j*.57,.84,.12,O===1?tt.yellow:"#d3cddd"),S.box(w+j*.28,U+.77+O*1.6,32.8,j*.18,.45,.08,St===tt.red?"#9c2226":tt.lemon)}S.box(7.2,2.85,32.48,5.75,11.1,.44,tt.white);for(let w=0;w<12;w++)S.box(7.2,3+w*.88,32.74,5.75,.37,.18,tt.black);for(const w of[4.1,10.3])S.box(w,3,32.76,.49,11,.35,tt.lemon);for(let w=0;w<9;w++)S.box(7.2,3.15+w*1.15,33.05,1.6,1.14,.68,w%2?tt.red:tt.yellow);S.box(3.8,5.9,31.8,2.2,9.1,2.2,tt.lemon),S.box(3.8,15,31.8,2.45,2,2.4,tt.yellow),n("Lime hotel roof crayon",new nn(1.18,4.7,12),tt.green,3.8,19.35,31.8),S.cylinder(3.8,17.05,31.8,1.18,.3,tt.lime),r("Cream folded hotel roof",[[-4.5,0],[4.5,0],[3,2.35],[-3.5,2.6]],6.8,tt.lemon,6,14.45,20.7);for(const w of[3.6,6.2])S.cylinder(w,17.02,23.8,.55,.24,tt.cream);const N=[tt.yellow,tt.orange,tt.red,tt.yellow,tt.red,tt.orange,tt.red,tt.yellow];for(let w=0;w<N.length;w++){const U=2.9+w*2.08;S.box(13.8,U,30.7,5.5,2.04,5.9,N[w]);for(const j of[12.45,15.05]){const ut=n("Tower face stud",new we(.42,.42,.12,16),N[w],j,U+1.05,33.72);ut.rotation.x=Math.PI/2}}S.box(13.8,19.54,30.7,5.5,3.4,5.9,tt.orange),o("Golden studded hotel tower cap",13.8,22.9,29.2,10.6,9.2,2.9,[tt.yellow,"#d49722",tt.orange,"#f1b82c"],.48);for(const w of[12.2,15.4])S.cylinder(w,25.78,29.2,.62,.26,w<14?tt.orange:tt.yellow);S.box(13.8,.14,33,7.2,.38,6.2,tt.orange),S.box(13.8,.54,32.3,4.8,2.25,.5,"#245a24"),S.box(13.8,2.78,33.8,7.4,.44,3.5,tt.green);for(const w of[10.8,16.8])for(let U=0;U<6;U++)S.box(w,.4+U*.38,35,.24,.38,.27,U%2?tt.red:tt.yellow);for(const[w,U,j,ut]of[[20,4.3,tt.orange,2.3],[23.4,2.5,tt.yellow,2.8],[25.65,2,tt.lime,2.8],[28.35,3.4,tt.red,2.7]])r("Color block on hotel roof",[[-U/2,0],[U/2,0],[U/2,ut*.55],[U*.16,ut],[-U/2,ut]],5.3,j,w,14.45,27.3),S.cylinder(w-.3,14.45+ut,29.3,.48,.22,j);for(let w=0;w<6;w++)S.box(32.4,2.9+w*2.63,31.75,4.5,2.6,4.1,[tt.purple,tt.lilac,tt.pink,tt.lilac,tt.pink,tt.lilac][w]);a(S,32.4,18.7,31.75,3.25,3.4,tt.aqua),S.box(32.4,17.8,31.75,3.25,.9,3.4,tt.aqua);const k=new ee;k.name="Diagonal purple hotel wing",k.position.set(32.4,0,31.75),k.rotation.y=-Math.PI*35/180,i.add(k);const H=new Xt(k),rt={root:k,bricks:H},$=38;H.box(-5.5,-.015,-18,20,.13,45,tt.sand),H.box(-5.5,.13,-$/2,10.2,2.97,$,tt.navy),H.box(-5.5,3.1,-$/2,11,13.5,$,tt.white),H.box(-5.5,3.13,-$/2,11.5,.62,$+.5,tt.blue),H.box(-5.5,16.58,-$/2,11.5,.35,$+.5,tt.cream);const ot=H.at(.08,0,-$/2,Math.PI/2);for(let w=0;w<7;w++)for(let U=0;U<21;U++){let j=tt.white;(U>=3&&U<=6||U>=12&&U<=15)&&(j=tt.pink),(U===0||U===10||U===20)&&w<4&&(j=tt.purple),(U===9||U===19)&&w>1&&w<6&&(j=U===19?tt.red:tt.blue),c(ot,-18.1+U*1.81,4.1+w*1.7,0,j,1.72,1.57)}for(let w=0;w<7;w++){const U=-1.2-w*5.9;H.box(.28,.15,U,2.1,4.65,2.15,w%2?tt.purple:tt.violet),H.box(-.02,4.8,U,1.55,1.1,2.15,tt.lilac),w<6&&H.box(-.1,.5,U-2.9,.36,2.15,3.4,[tt.orange,tt.blue,tt.white,tt.red][w%4])}const dt=H.at(-11.08,0,-$/2,-Math.PI/2);for(let w=0;w<5;w++)for(let U=0;U<21;U++)c(dt,-18.1+U*1.81,6.7+w*1.8,0,U%5===0?tt.lilac:tt.white);const it=H.at(-5.5,0,-$-.11,Math.PI),Mt=H.at(-5.5,0,.11);for(let w=0;w<7;w++)for(let U=0;U<6;U++)c(it,-4.55+U*1.82,4.1+w*1.7,0,U===0||U===5?tt.lilac:tt.white),c(Mt,-4.55+U*1.82,4.1+w*1.7,0,tt.lilac);for(let w=0;w<6;w++){const U=-3.4-w*6.25;o("Lilac folded roof block",-2.6,16.95,U,5.8,6,w%2?3.9:2.7,[tt.pink,tt.purple,tt.lilac,tt.pink],.6,void 0,rt),H.cylinder(-2.6,16.95+(w%2?3.9:2.7),U,.57,.23,tt.lilac),r("Inside purple roof parapet",[[-1.6,0],[1.6,0],[1.6,1.65],[.8,2.8],[-1.6,2.8]],2.6,w%2?tt.purple:tt.pink,-9.4,16.95,U-1.4,k)}n("Red roof crayon",new we(.85,2.9,7.5,6),tt.red,27.8,18.2,20.4),n("Blue roof crayon",new we(.85,3.1,6.8,4),"#243ede",-2.6,23,-33.5,k).rotation.y=Math.PI/4,r("Tall pink roof finial",[[-2.3,0],[2.3,0],[1.25,5.6],[-.6,6.6]],3.2,tt.lilac,-9.2,19.1,-37.5,k),H.cylinder(-9.2,25.7,-35.9,.36,2.2,tt.yellow);const At=n("Yellow curled roof ornament",new Yn(.8,.3,10,24,Math.PI*1.7),tt.yellow,-8.92,28.02,-35.9,k);At.rotation.z=-.45,H.finish();const z=S.at(6.8,17.15,23.4,0,.85);for(const w of[-.32,.32])z.box(w,0,0,.54,1.25,.7,"#bd771c");z.box(0,1.25,0,1.35,1.5,.9,"#ce891e"),z.cylinder(0,2.75,0,.52,.85,"#ca8120"),z.cylinder(0,3.6,0,.3,.18,tt.orange);for(const w of[-.9,.9])z.box(w,1.3,0,.42,1.35,.58,"#bd771c");l("乐高乐园酒店",15,22.15,35,21.5,"#f3d431","#151f1e","#344931");const W=t.at(-38,0,39.4);W.box(0,.14,0,12.9,.3,6.65,tt.lemon),W.box(0,.44,0,11.8,4.5,5.6,tt.mint);for(const w of[-5.65,5.65])W.box(w,.44,2.9,.65,4.5,.65,tt.lime);W.box(0,.44,2.86,2.8,3.15,.18,"#3e634c"),W.box(0,3.6,3,3.2,.65,.25,tt.yellow);for(const w of[-3.65,3.65])W.box(w,1.35,2.95,2.2,2.2,.25,tt.yellow),W.box(w,1.58,3.12,1.62,1.74,.14,w<0?tt.azure:tt.aqua),W.box(w,1.58,3.24,.18,1.74,.09,tt.white);a(W,0,4.97,0,13.6,7.2,tt.blue,1.1),W.box(0,4.35,3.35,14.1,.32,1.4,tt.azure);for(let w=0;w<16;w++)W.box(-6.5+w*.85,4.63,3.63,.1,.55,.07,tt.aqua);a(W,-3,5.39,-.7,2.7,3.7,tt.red),W.box(-3,5.81,-.7,2.7,1.55,3.7,tt.red),a(W,-3,7.36,-.7,2.7,3.7,tt.red),W.box(.65,5.4,-1.15,2.8,2.5,2.6,tt.lime),W.cylinder(.65,7.9,-1.15,.65,.3,tt.lime),a(W,3.1,5.4,1.25,3.5,1.8,tt.red,1.1);for(const[w,U,j]of[[-7.2,tt.lilac,tt.purple],[-1.1,tt.aqua,tt.mint]]){const ut=t.at(w,.13,37.9);ut.box(0,0,0,5.4,3.9,4.6,U),ut.box(0,.2,2.38,3.75,2.45,.16,tt.white),ut.box(0,.5,2.51,3.12,1.85,.12,"#607b96"),ut.box(0,.5,2.64,.22,1.85,.08,U),ut.box(0,1.05,2.67,3.45,.2,.52,j),a(ut,0,3.9,0,6,5.1,j,1.15);for(let St=0;St<6;St++)ut.box(-2.5+St,3.23,2.78,.93,.6,.38,St%2?tt.white:U)}const C=t.at(30.8,.13,40.6),K=[tt.blue,tt.mint,tt.yellow,tt.black,tt.red,tt.orange,tt.aqua];for(const w of[-1.5,1.5])for(let U=0;U<K.length;U++)C.box(w,U*.62,0,1.25,.62,1.8,K[U]);C.box(0,4.34,0,5.15,1.25,2.4,tt.blue),C.box(0,4.64,1.24,1.7,1.28,.16,tt.black),C.box(0,4.83,1.34,.99,.87,.1,tt.white);const F=n("Pavilion gateway eye",new we(.27,.27,.08,20),tt.black,30.8,5.38,42.02);F.rotation.x=Math.PI/2,n("Rounded red pavilion rim",new wi(9.3,.68,7.5,4,.75),tt.red,30.8,6.04,40.6),n("Green pavilion terrace",new wi(8.1,.32,6.3,4,.6),tt.green,30.8,6.53,40.6),C.box(0,6.74,0,3.9,.23,3.8,tt.white);for(const w of[-1.45,1.45])for(const U of[-1.2,1.2])C.box(w,6.97,U,.23,1.75,.23,tt.yellow);o("Blue miniature pavilion roof",30.8,8.84,40.6,5.5,4.7,2.3,[tt.blue,tt.azure,tt.blue,tt.azure],.1);for(const w of[28.45,33.15])t.box(w,8.65,42.6,.27,.65,.28,tt.white),t.box(w,9.3,42.6,.55,.24,.3,tt.white);C.cylinder(0,11.14,0,.2,.5,tt.yellow);function q(w,U,j=1){t.at(w,.14,U,0,j).cylinder(0,0,0,.25,2.2,"#87a64a"),n("Street tree crown",new jn(1.9*j,1),"#79cb36",w,3.35*j,U).scale.set(.8,1.25,.85)}for(const[w,U,j]of[[8.7,40,.8],[12.2,42.3,.8],[39.8,41.5,.95],[47,24,.85],[-51.7,37.2,1.1],[10,16,1.1]])q(w,U,j);for(const[w,U]of[[-51.5,25],[43,28],[53,12]]){t.box(w,.14,U,2.2,.45,6.7,tt.green);for(const j of[-2.2,0,2.2])n("Low courtyard shrub",new jn(1.05,1),tt.lime,w,1.3,U+j)}return t.finish(),i}const _i=(i,t,e)=>new V(i,t,e),Th=-200;function d3(){const i=new ee;i.name="Outer park attractions",i.position.z=Th;const t=new Xt(i),e=[];function n(u,E,M,y,L){const S=document.createElement("canvas");S.width=512,S.height=100;const R=S.getContext("2d");R.fillStyle="#ffffff",R.beginPath(),R.roundRect(2,2,508,94,18),R.fill(),R.fillStyle=L,R.beginPath(),R.roundRect(8,8,496,82,12),R.fill(),R.fillStyle="#ffffff",R.font='700 38px "Noto Sans SC", Arial',R.textAlign="center",R.textBaseline="middle",R.fillText(u,256,50);const P=new Ai(S);P.colorSpace=ze;const v=new rh(new Qa({map:P,transparent:!0,depthWrite:!1,toneMapped:!1}));v.position.set(E,M,y),v.scale.set(13,2.54,1),i.add(v)}function s(u,E,M,y,L){u.cylinder(E,M,y,.16,4.2,Rt.white),u.box(E+1.3,M+2.4,y,2.7,1.65,.16,L)}const r=t.at(54,.55,-32);r.brick(0,0,0,13,12,Rt.stone,.8);const o=r.at(0,.8,-2);o.building(7,6,5,[Rt.stone,Rt.gray,Rt.stone,Rt.stone,Rt.gray]),o.roof(8,7,12,Rt.purple);for(const u of[-9,9])for(const E of[-8,8]){const M=r.at(u,.8,E);M.building(3,3,6,[Rt.stone,Rt.gray,Rt.stone]),M.brick(0,14.4,0,4,4,Rt.white,.8),M.roof(5,5,15.2,Rt.purple),s(M,0,18,0,Rt.yellow),M.box(0,8,3,1.3,3.1,.15,Rt.navy)}r.wall(-5,.8,9,2,3,[Rt.gray,Rt.stone]),r.wall(5,.8,9,2,3,[Rt.gray,Rt.stone]),r.wall(0,8,9,7,1,[Rt.stone]);for(const u of[-6,-2,2,6])r.brick(u,10.4,9,1,1,Rt.stone,1.6);r.brick(0,.8,12,3,3,Rt.brown,.4,!1),n("积木城堡",54,25,-32,Rt.purple);const a=-51,c=-30,l=13,h=t.at(a,.55,c);h.brick(0,0,0,10,6,Rt.yellow,.8);for(const u of[-2,2])h.beam(_i(-8,.8,u),_i(0,17,u),1.5,1.5,Rt.blue),h.beam(_i(8,.8,u),_i(0,17,u),1.5,1.5,Rt.blue);const f=new ee;f.position.set(a,17.55,c+2.6),i.add(f);const p=new Xt(f);for(let u=0;u<24;u++){const E=u/24*Math.PI*2,M=(u+1)/24*Math.PI*2;p.beam(_i(Math.sin(E)*l,Math.cos(E)*l,0),_i(Math.sin(M)*l,Math.cos(M)*l,0),.8,1.15,Rt.red)}const d=[];for(let u=0;u<8;u++){const E=u/8*Math.PI*2,M=_i(Math.sin(E)*l,Math.cos(E)*l,0);p.beam(_i(0,0,0),M,.55,.65,Rt.white);const y=new ee;y.position.copy(M),f.add(y),d.push(y);const L=new Xt(y),S=[Rt.yellow,Rt.azure,Rt.red,Rt.orange][u%4];L.brick(0,-2,0,2,2,S,1.1),L.box(0,-1,-1.5,3.8,1.4,.6,S);for(const R of[-1.65,1.65])L.box(R,-1,0,.4,2.6,.4,Rt.white);L.brick(0,1.5,0,2,2,S,.65),L.finish()}p.brick(0,-.8,.8,2,1,Rt.yellow,1.6),p.finish(),e.push(u=>{f.rotation.z=u*9e-5,d.forEach(E=>{E.rotation.z=-f.rotation.z})}),n("欢乐摩天轮",a,34,c,Rt.red);const x=t.at(24,.55,-32);x.brick(0,0,0,14,11,Rt.white,.8);for(let u=-11;u<=11;u+=2)for(let E=-8;E<=8;E+=2)x.brick(u,.8,E,1,1,(u+E)%6?Rt.water:Rt.azure,.4,!1);for(let u=-12;u<=12;u+=4)for(const E of[-10,10])x.brick(u,.8,E,2,1,Rt.yellow,.8);for(let u=-8;u<=8;u+=4)for(const E of[-13,13])x.brick(E,.8,u,1,2,Rt.yellow,.8);const g=x.at(-5,1.2,-3);for(const u of[-2,2])for(const E of[-2,2])for(let M=0;M<4;M++)g.brick(u,M*Ts,E,1,1,M%2?Rt.red:Rt.yellow);g.brick(0,9.6,0,4,4,Rt.blue,.8),g.roof(5,5,10.4,Rt.red);for(let u=0;u<8;u++){const E=10.2-u*1.1,M=1+u*1.35;x.brick(-5,E,M-3,2,1,Rt.azure,.55,!1),x.brick(-7.2,E,M-3,1,1,Rt.yellow,.9),x.brick(-2.8,E,M-3,1,1,Rt.yellow,.9)}for(const[u,E]of[[7,-5],[7,5]])x.brick(u,1.2,E,2,3,Rt.red,.5),x.brick(u,1.7,E-1,2,1,Rt.white,.8);n("水上乐园",24,19,-32,Rt.azure);const m=t.at(78,.55,-8);m.brick(0,0,0,10,9,Rt.sand,.8),m.at(0,.8,0).building(7,6,4,[Rt.sand,Rt.brown,Rt.sand,Rt.sand]),m.roof(8,7,10.4,Rt.green);for(const u of[-7,7]){const E=m.at(u,.8,-5);E.building(2,3,5,[Rt.orange,Rt.sand]),E.roof(4,4,12,Rt.red)}return m.box(0,.8,6.1,3.5,5.8,.2,Rt.brown),n("冒险岛",78,19,-8,Rt.forest),t.finish(),{world:i,update:u=>e.forEach(E=>E(u))}}const ri=(i,t,e)=>new V(i,t,e),pt={cream:"#fff0ce",white:"#f4f3de",teal:"#299e91",green:"#52b85a",grass:"#93ce4b",lime:"#bbdb46",yellow:"#fbd851",blue:"#208ec5",navy:"#246aa3",purple:"#8053af",violet:"#65418a",lilac:"#b9a0d8",pink:"#dc7cbe",blush:"#efbeda",red:"#ed514d",aqua:"#91dcd5"},pl={center:[-7,4,-19],theater:[Sn.x,5,Sn.z],carousel:[22,7,-20]};function p3(){const i=new ee;i.name="Bricktopia rear plaza",i.position.y=.55;const t=new Xt(i),e=new Map,n=new ul().parse(dl);function s(z,W,C,K=0,F=0,q=0,w=i){e.has(C)||e.set(C,new _n({color:C,roughness:.43}));const U=new fe(W,e.get(C));return U.name=z,U.position.set(K,F,q),U.castShadow=!0,U.receiveShadow=!0,w.add(U),U}function r(z){const W=new qe;return z.forEach(([C,K],F)=>F?W.lineTo(C,-K):W.moveTo(C,-K)),W.closePath(),W}function o(z,W,C,K,F,q=i){const w=new We(r(W),{depth:K,bevelEnabled:!1});return w.rotateX(-Math.PI/2),s(z,w,F,0,C,0,q)}function a(z,W,C,K,F,q,w=i){const U=s(z,new Ri(W,48),C,K,F,q,w);return U.rotation.x=-Math.PI/2,U}function c(z,W,C,K,F,q,w){const U=new fl(z,{font:n,size:2,depth:.22,curveSegments:3,bevelEnabled:!0,bevelThickness:.025,bevelSize:.025,bevelSegments:1});U.computeBoundingBox();const j=U.boundingBox.max.x-U.boundingBox.min.x;U.translate(-j/2,0,0);const ut=s(`${z} raised lettering`,U,C,K,F,q,w);ut.scale.x=W/j}function l(z,W,C,K,F,q=0,w=!1){const U=z.at(W,C,K,q,.38);for(const j of[-.35,.35])U.box(j,0,w?.5:0,.58,w?.65:1.2,w?1.4:.7,pt.navy),U.box(j,0,.4,.58,.25,.8,pt.navy);U.box(0,w?.65:1.2,0,1.4,1.25,.85,F),U.cylinder(0,w?1.9:2.45,0,.51,.83,pt.yellow),U.cylinder(0,w?2.73:3.28,0,.28,.17,pt.yellow);for(const j of[-.9,.9])U.box(j,w?.75:1.3,.12,.38,1.05,.48,F)}function h(z,W,C=1,K=!1){if(t.at(z,.2,W,0,C).cylinder(0,0,0,.25,2.6,"#a49652"),K)for(let q=0;q<3;q++)s("Tapered garden tree",new nn((1.7-q*.35)*C,3.3*C,7),q%2?pt.green:"#61b350",z,(3.2+q*1.05)*C,W);else s("Rounded garden tree",new jn(1.95*C,1),"#75bb46",z,3.8*C,W).scale.set(.95,1.3,.9),s("Upper foliage",new jn(1.25*C,1),"#83c747",z+.4*C,5.1*C,W-.25)}function f(z,W,C=1){t.cylinder(z,.2,W,.2*C,4.4*C,"#a5a267");for(let K=0;K<7;K++){const F=K*Math.PI*2/7,q=[ri(z,4.6*C,W),ri(z+Math.sin(F)*1.4*C,5.4*C,W+Math.cos(F)*1.4*C),ri(z+Math.sin(F)*2.6*C,4.2*C,W+Math.cos(F)*2.6*C)],w=s("Palm frond",new En(new ye(q),8,.22*C,4,!1),"#63b675");w.castShadow=!1}}function p(z,W,C,K=!1){const F=t.at(z,.16,W,C);for(const q of[-3.6,3.6])for(const w of[-1.1,1.1])F.box(q,0,w,.16,2.85,.16,pt.white);F.box(0,2.85,0,8,.17,3,pt.white);for(let q=0;q<4;q++)F.box(-2.94+q*1.96,3.02,0,1.85,.11,2.7,K?q%2?pt.navy:"#7faecf":[pt.aqua,pt.blush,pt.lilac,pt.white][q]);F.box(0,.25,-.6,6.8,.55,.7,K?pt.navy:pt.lilac)}o("Rear pedestrian plaza",[[-68,-49],[-36,-68],[30,-72],[62,-59],[67,-17],[58,5],[34,10],[16,8],[-20,18],[-28,5],[-59,6]],-.02,.14,pt.cream);const d=[pt.aqua,"#d9eb9b",pt.blush,"#c8dfdd","#eae6af"];for(let z=0;z<34;z++)for(let W=0;W<24;W++){const C=-64+z*3.7,K=-66+W*3.4;(z*13+W*7)%11>2||C>60||K>-5&&C<-27||t.box(C,.125,K,1.15,.035,1.1,d[(z+W)%d.length])}const x=new ee;x.name="Open theatre",x.position.set(Sn.x,0,Sn.z),x.rotation.y=Sn.yaw,x.scale.setScalar(Sn.scale),i.add(x);const g=new Xt(x),m=[[-17,-13],[17,-13],[17,7],[11,14],[-11,14],[-17,7]];o("Theatre foundation",m,.13,.55,pt.lilac,x),o("Purple auditorium floor",m.map(([z,W])=>[z*.95,W*.95]),.68,.18,"#b9a2d0",x),g.box(0,.68,-12.65,34,10.8,.8,pt.teal),g.box(0,1.3,-12.16,31.5,9.7,.15,"#e3ded0"),g.box(0,.8,-13.09,33.2,8.1,.12,pt.violet);for(let z=0;z<5;z++)for(let W=0;W<18;W++)(z*7+W*3)%5>1||g.box(-15.5+W*1.82,1.1+z*1.5,-13.17,1.05,.4,.06,(z+W)%4?pt.lilac:pt.pink);for(const z of[-16.65,16.65])g.box(z,.68,-3,.8,9.4,19.5,pt.teal),g.box(z-Math.sign(z)*.46,1.3,-3,.16,8.5,18.8,"#e5decf"),g.box(z,10.08,-3,1,.25,20,pt.aqua);g.box(0,11.48,-12.65,34.4,.3,1.1,pt.aqua);for(const z of[-1,1]){const W=g.at(z*13.85,.68,10.2,Math.atan2(-7,-z*5.7));W.box(0,0,0,9.05,7.8,.8,pt.teal),W.box(0,7.8,0,9.15,.3,1,pt.aqua)}for(const z of[-1,1]){const W=g.at(z*17.09,0,-3,z*Math.PI/2);W.box(0,.72,0,19.3,5.8,.12,z<0?pt.violet:pt.teal);for(let C=0;C<4;C++)for(let K=0;K<12;K++){const F=(K+C*2)%8<4?pt.purple:pt.teal;W.box(-8.8+K*1.58,.8+C*1.36,.09,1.56,1.34,.08,F),(K*7+C*3)%5<2&&W.box(-8.8+K*1.58,1.12+C*1.36,.15,.95,.38,.06,K%3?pt.lilac:pt.yellow)}}for(const z of[-7.7,7.7])g.box(z,.68,13.65,6.6,6.5,.8,pt.teal);g.box(0,5,13.65,22,2.2,.8,pt.teal);const u=new qe;u.moveTo(-8,5),u.lineTo(8,5),u.lineTo(8,0),u.absarc(0,0,8,0,Math.PI,!0),u.closePath();const E=s("Semicircular purple stage",new We(u,{depth:.6,bevelEnabled:!1}),pt.purple,0,1.2,-6,x);E.rotation.x=-Math.PI/2,g.box(0,1.8,-10.8,17.2,8.6,.3,pt.lilac);for(const z of[-8.1,8.1])g.box(z,1.8,-10.55,2.1,8.6,.3,pt.purple);for(const z of[-5.5,0,5.5]){g.box(z,9.9,-9.9,.7,.38,.9,pt.violet);const W=new fe(new nn(2.1,7.6,24,1,!0),new gn({color:"#fff4c3",transparent:!0,opacity:.14,depthWrite:!1,side:De}));W.name="Theatre spotlight",W.position.set(z,5.85,-6.8),W.rotation.x=-.29,x.add(W);const C=s("Stage light pool",new Gi(2.05,32),"#dcd0b9",z,1.815,-5.8,x);C.rotation.x=-Math.PI/2}for(let z=0;z<5;z++){const W=.86+z*1.03,C=4+z*1.65;g.box(0,.86,C,19.5,z*1.03+.75,1.65,"#ddd9cc");for(const K of[-5.5,5.5])g.box(K,W+.75,C,8.3,.24,1,pt.yellow),g.box(K,W+.99,C+.4,8.3,.55,.14,"#f2cb51");for(const K of[-1,1]){const F=K*(9.7+z*1.35);g.box(F,.86,-3.3,1.35,z*1.1+.75,13,"#ddd9cc")}}for(const z of[-1,1])for(let W=0;W<5;W++){const C=z*(9.7+W*1.35),K=1.61+W*1.1;g.box(C,K,-3.3,.95,.24,12.8,pt.yellow),g.box(C+z*.44,K+.24,-3.3,.14,.55,12.8,"#f2cb51")}for(let z=0;z<17;z++){const W=z%5,C=z%2?-1:1;z<9?l(g,C*(3.3+z%3*2.1),1.85+W*1.03,4+W*1.65,[pt.red,pt.blue,pt.white][z%3],Math.PI,!0):l(g,C*(9.7+W*1.35),1.85+W*1.1,-7+z%4*3,[pt.pink,pt.white,pt.blue][z%3],-C*Math.PI/2,!0)}for(let z=0;z<25;z++){const W=-10+z%11*1.9,C=1.2+Math.floor(z/11)*1.4;Math.abs(W)<3.6||g.box(W,C,14.1,1.6,.65,.1,[pt.purple,pt.lilac,pt.yellow][z%3])}g.box(0,6.45,14.7,20.5,.28,3.2,pt.white),g.box(0,6.73,14.7,19.8,.22,2.65,pt.aqua),g.box(0,7.1,13.8,21.7,3.15,.45,pt.purple),g.box(0,10.25,13.8,22,.3,.75,pt.aqua),c("THEATER",18,pt.white,0,7.65,14.1,x);const M=new ee;M.name="Theatre auditorium-facing sign",M.position.set(0,7.65,13.5),M.rotation.y=Math.PI,x.add(M),c("THEATER",18,pt.white,0,0,0,M);for(const z of[-9.8,9.8])g.box(z,.68,15.1,.22,5.8,.22,pt.purple);g.finish();const y=new ee;y.name="Rotating Brick Party",y.position.set(22,0,-20),i.add(y);const L=new Xt(y);s("Carousel lawn island",new we(16.3,16.8,.25,64),pt.grass,0,.2,0,y),s("Carousel cream perimeter walk",new ol(14.4,15.35,64),pt.cream,0,.34,0,y).rotation.x=-Math.PI/2;const S=Array.from({length:8},(z,W)=>[Math.sin(W*Math.PI/4+Math.PI/8)*13.6,Math.cos(W*Math.PI/4+Math.PI/8)*13.6]);o("Lime carousel podium",S,.35,3.2,"#c0d66d",y),o("Carousel podium cornice",S.map(([z,W])=>[z*1.05,W*1.05]),3.55,.7,pt.lime,y);for(let z=0;z<8;z++){const W=z*Math.PI/4,C=L.at(Math.sin(W)*12.5,.4,Math.cos(W)*12.5,W);for(let K=0;K<5;K++)C.box(0,K*.57,0,.8,.55,.45,[pt.blue,pt.aqua,pt.pink,pt.yellow,pt.white][K]);for(const K of[-2.6,2.6])C.box(K,.5,.04,1.55,1.75,.16,"#d7e4ba")}for(let z=0;z<7;z++)L.box(0,.17+z*.59,15-z*.54,5.4,.59,1.1,z%2?pt.lime:"#d3e780");s("Raised carousel deck",new we(9.8,10,.3,64),pt.yellow,0,4.43,0,y),s("Carousel blue rim",new Yn(9.6,.17,8,80),pt.blue,0,4.65,0,y).rotation.x=Math.PI/2,L.cylinder(0,4.58,0,1.15,8.1,pt.white);for(let z=0;z<9;z++)L.cylinder(0,4.65+z*.83,0,1.19,.38,z%2?pt.yellow:pt.blue);for(let z=0;z<12;z++){const W=z*Math.PI/6,C=Math.sin(W)*9.2,K=Math.cos(W)*9.2;if(L.cylinder(C,4.58,K,.16,7.25,pt.navy),L.cylinder(C,4.58,K,.26,.45,pt.yellow),L.cylinder(C,11.35,K,.26,.45,pt.yellow),z===0||z===11)continue;for(let q=0;q<5;q++){const w=W+q/5*Math.PI/6;L.cylinder(Math.sin(w)*9.55,4.6,Math.cos(w)*9.55,.055,1.5,pt.blue)}const F=W+Math.PI/6;L.beam(ri(Math.sin(W)*9.55,6.1,Math.cos(W)*9.55),ri(Math.sin(F)*9.55,6.1,Math.cos(F)*9.55),.12,.12,pt.yellow)}for(let z=0;z<16;z++){const W=z*Math.PI/8,C=(z+1)*Math.PI/8,K=[0,17.05,0,Math.sin(W)*10.45,12.15,Math.cos(W)*10.45,Math.sin(C)*10.45,12.15,Math.cos(C)*10.45],F=new Ce;F.setAttribute("position",new re(K,3)),F.computeVertexNormals();const q=s("Blue and yellow carousel canopy",F,z%2?pt.yellow:pt.blue,0,0,0,y);q.material.side=De}for(const[z,W,C]of[[12.1,10.4,pt.navy],[11.85,10.3,pt.aqua],[11.62,10.1,pt.yellow]])s("Carousel canopy rim",new Yn(W,.14,8,80),C,0,z,0,y).rotation.x=Math.PI/2;for(let z=0;z<32;z++){const W=z*Math.PI/16;s("Canopy scalloped valance",new Ke(.36,10,6),z%2?pt.yellow:pt.blue,Math.sin(W)*10.25,11.62,Math.cos(W)*10.25,y).scale.set(1,.75,.5)}L.cylinder(0,17.05,0,.4,.45,pt.yellow),L.cylinder(0,17.5,0,.1,2,pt.white);const R=new qe;R.moveTo(0,0),R.lineTo(1.8,-.2),R.lineTo(1.35,-.6),R.lineTo(0,-.55),R.closePath(),s("Carousel red pennant",new Ri(R),pt.red,.1,19.25,0,y).material.side=De,L.finish();const P=new ee;P.name="Carousel moving platform",P.position.y=4.59,y.add(P),s("Carousel rotating floor",new we(8.9,8.9,.14,64),"#f4eabf",0,0,0,P);const v=[],b=new Xt(P);for(let z=0;z<8;z++){const W=z*Math.PI/4,C=Math.sin(W)*6.6,K=Math.cos(W)*6.6;b.cylinder(C,.1,K,.09,7.3,pt.yellow);const F=new ee;F.name="Carousel horse",F.position.set(C,1.1,K),F.rotation.y=W+Math.PI/2,P.add(F),v.push(F);const q=new Xt(F),w=[pt.pink,pt.blue,pt.red,pt.purple][z%4];q.box(0,.85,0,1,.9,2.5,pt.white),q.box(0,1.4,.85,.82,1.5,.74,pt.white),q.box(0,2.25,1.25,.78,.55,1.1,pt.white),q.box(0,1.74,.44,.8,1.1,.24,pt.yellow);for(const U of[-.24,.24])q.box(U,2.8,.9,.2,.42,.24,pt.white);for(const U of[-.58,.58])for(const j of[-.7,.8])q.box(U,.1,j,.24,1.15,.3,pt.white);q.box(0,1.72,-.18,1.14,.22,1,w),q.box(0,.8,-1.3,.38,1.1,.35,pt.yellow),q.box(.41,2.54,1.3,.05,.12,.12,"#2d3742"),z%2===0&&l(q,0,1.95,-.2,w,0,!0),q.finish()}b.finish();const N=new ee;N.name="Pink pavilion",N.position.set(51,0,-38),N.rotation.y=-.16,i.add(N);const k=new Xt(N);k.box(0,.15,0,12,.45,15,pt.blush),k.box(0,.6,0,10.8,6.5,13.5,pt.white),k.box(0,1.3,6.82,4.3,4.6,.18,pt.pink),k.box(0,1.55,6.95,3.6,4.1,.1,"#ac70af"),k.box(0,1.55,7.02,.13,4.1,.07,pt.white);for(const z of[-3.8,3.8])k.box(z,2.3,6.83,1.6,2.4,.15,pt.blush);for(const z of[-5.35,5.35])for(const W of[-6.65,6.65]){for(let C=0;C<12;C++)k.cylinder(z,.6+C*.62,W,.35,.61,C%2?pt.white:pt.pink);s("Pink tower pearl",new Ke(.56,16,10),pt.blush,z,8.7,W,N),k.cylinder(z,9.2,W,.11,.65,pt.white)}const H=new qe;H.moveTo(-5.85,0),H.lineTo(0,3.3),H.lineTo(5.85,0),H.closePath(),s("Pink gabled roof",new We(H,{depth:14.2,bevelEnabled:!1}),pt.pink,0,7.13,-7.1,N),k.box(0,10.42,0,.24,.24,14.4,pt.white);for(const z of[-5.82,5.82])k.box(z,7.08,0,.25,.2,14.5,pt.blush);for(const z of[-7.13,7.13])for(const W of[-5.8,5.8])k.beam(ri(0,10.5,z),ri(W,7.2,z),.2,.2,pt.white);k.box(0,6.1,6.97,6.5,.28,.32,pt.blush),k.finish();const rt=new ee;rt.name="The Big Shop rear building",rt.position.set(-38,0,7),i.add(rt);const $=new Xt(rt);$.box(0,.14,0,23,8.7,21,pt.white);for(const z of[-11.5,11.5])$.box(z,.14,0,.35,8.7,21.2,pt.yellow);$.box(0,8.84,0,24,.5,21.8,"#b9c2ae"),$.box(0,9.34,0,22.4,.12,20.2,"#cedf88"),o("Shop green roof graphic",[[-9,-8],[-2,-8],[7,8],[0,8]],9.48,.035,pt.green,rt),o("Shop light roof graphic",[[1,-8],[8,-8],[10,-3],[10,7]],9.48,.035,"#97c762",rt),$.box(-10.9,9.49,0,.35,.5,20.2,pt.lime);const ot=$.at(0,0,-10.64,Math.PI);for(let z=0;z<11;z++)ot.box(-10+z*2,.4,0,1.8,3.6,.14,z%3?"#67b4be":pt.blue),ot.box(-10+z*2,4.2,0,1.8,2.6,.14,z%3?pt.aqua:pt.yellow),ot.box(-10.9+z*2,.4,.13,.15,6.45,.15,pt.white);ot.box(0,.14,.28,4.5,3.6,.23,"#397c8a"),ot.box(0,.14,.42,.13,3.6,.1,pt.white),ot.box(0,3.8,1.1,23.4,.28,2.4,pt.yellow),ot.box(0,4.08,1.1,23,.24,2.1,pt.blue);for(const z of[-1,1]){const W=$.at(z*11.7,0,0,z*Math.PI/2);for(let C=0;C<3;C++)for(let K=0;K<10;K++)W.box(-9+K*2,.8+C*2.2,0,1.8,2,.13,K%4?pt.white:pt.blue),W.box(-9+K*2,1.4+C*2.2,.1,.9,.85,.08,K%4?pt.aqua:pt.yellow)}const dt=new ee;dt.position.set(0,9.6,-2),dt.rotation.y=Math.PI,rt.add(dt),c("THE",3.2,pt.blue,-3.7,3.1,0,dt),c("B",2.8,"#e33b32",-3.7,.4,0,dt),c("I",.85,pt.blue,-.9,.4,0,dt),c("G",3.2,pt.green,1.9,.4,0,dt),c("SHOP",5.4,"#e33b32",3.2,-.85,.15,dt),$.finish();const it=t.at(10,.15,2);it.box(0,0,0,16,.35,10.5,"#afd283"),it.box(0,.35,0,13.8,.04,8.3,pt.cream),it.box(0,.4,0,3.3,.025,8.3,"#dddbb7");for(const z of[-7.8,7.8])it.box(z,.35,0,.45,.8,10.5,pt.green);for(const z of[-5,5])it.box(0,.35,z,16,.8,.45,pt.pink);for(const z of[-5.3,5.3])for(const W of[-2.7,2.7])it.box(z,.4,W,3.2,.3,2.2,pt.grass),it.cylinder(z,.7,W,.22,1.5,"#a4ae67"),s("Hotel garden clipped tree",new Ke(1.15,12,8),pt.green,z+10,2.8,W+2);for(const[z,W,C]of[[3,8,6.1],[18,8,4.4]]){t.box(z,.15,W,3.3,C,3.5,"#8ecd45");for(const K of[-.8,.8])t.cylinder(z+K,C+.15,W,.58,.4,pt.lime)}p(10,8.3,0);for(const[z,W]of[[2,-1],[18,-2],[28,-8],[40,-6],[30,7],[20,5]])f(z,W,.8);const Mt=new qe;Mt.moveTo(-3,-4),Mt.bezierCurveTo(-4.7,-7.7,4.7,-7.7,3,-4),Mt.bezierCurveTo(2.2,-1,4.5,1.8,3.5,4.4),Mt.bezierCurveTo(2,7,-4.5,6.7,-3.5,2.9),Mt.bezierCurveTo(-2.5,0,-2.1,-1.5,-3,-4),Mt.closePath(),a("Hotel courtyard pool coping",Mt,"#e2e7ba",33,.21,.2).scale.set(1.18,1.12,1),a("Hotel courtyard swimming pool",Mt,"#88ded7",33,.24,.2);for(const[z,W]of[[32,-3],[34,1],[32.3,4]]){const C=s("Hotel pool ripple",new Yn(1.2,.055,5,32,Math.PI*1.5),"#c9f0df",z,.28,W);C.rotation.x=Math.PI/2}p(26.5,-.8,Math.PI/2,!0),p(39,-3.2,Math.PI/2,!0);for(const z of[28,30])t.box(z,.18,-7.6,1.1,.24,2,pt.white),t.box(z,.42,-8.3,1.1,.7,.35,pt.aqua);const At=t.at(-10.5,.14,7,-.1);At.cylinder(0,0,0,2.45,.22,pt.blue);for(const z of[-1.2,1.2])for(const W of[-.6,.6])At.box(z,.22,W,.5,1.55,.48,pt.red);At.box(0,1.55,0,3.6,.95,1.6,pt.red),At.box(-1.5,2,0,.9,1.2,1.35,pt.red),At.box(-2.35,2.4,0,1.5,.7,1.2,pt.red),At.box(0,2.5,0,1.9,.3,1.85,pt.blue),At.cylinder(.6,2.8,0,.45,.35,pt.yellow),At.box(-2.35,2.9,.64,.18,.2,.1,"#303b38"),At.beam(ri(1.7,2.1,0),ri(2.6,3.1,0),.35,.35,pt.green),At.cylinder(2.6,3,0,.44,.3,pt.yellow);for(const[z,W,C]of[[-64,-39,1.1],[-66,-26,1.25],[-66,-12,1],[-55,-47,1.15],[-43,-47,1.1],[-30,-45,.9],[-19,-43,.9],[-14,-40,.85],[-9,-38,.8],[1,-38,.9],[35,-42,.95],[40,-48,1.1],[57,-50,1.1],[61,-37,1.2],[60,-24,1.15],[52,-14,1],[49,-4,.9],[8,-11,.8],[22,-5,.8],[35,-11,.8],[-26,-5,.85],[-23,6,.75],[-3,6,.75],[-8,-15,.65],[-58,-5,.85],[-53,1,.75],[-61,-48,1],[-57,-52,1.15],[-51,-50,.9],[-13,-45,.8],[-8,-41,.9],[38,-44,.9],[60,-46,.8]])z<-60&&W<-20||z<-42&&W<-43||jr(z,W,1.8)||W<-31&&z>-35&&z<42||h(z,W,C,Math.round(z+W)%3===0);for(const[z,W,C]of[[-20,-22,Math.PI/2],[-7,-9,0],[-55,-7,.5]])jr(z,W,2)||p(z,W,C);for(const[z,W,C]of[[0,-19,8],[1,-17,2],[2,-20,-6],[3,-12,-13],[4,-1,-15],[5,6,-25],[6,13,-7],[7,19,-3],[8,26,-3],[9,37,-35],[10,45,-11],[11,53,-29],[12,-27,-11],[13,-44,-8],[14,-31,-7],[15,-21,-33],[16,-17,-54],[17,35,-58],[18,-3,-42],[19,4,-74],[20,-58,-43],[21,59,-16],[22,23,7],[23,28,-7],[24,-16,14]])C<-31&&W>-35&&W<42||jr(W,C,.5)||l(t,W,.17,C,[pt.red,pt.blue,pt.white,pt.pink,pt.yellow][z%5],z*1.7);return t.finish(),{world:i,update:z=>{P.rotation.y=z*75e-6,v.forEach((W,C)=>{W.position.y=1.1+Math.sin(z*.0014+C*Math.PI/2)*.28})}}}const Oe=(i=0,t=0,e=0)=>new V(i,t,e),Kt={cream:"#fff0d1",white:"#f7f4e6",stone:"#d8d7b7",grass:"#8ab54b",leaf:"#66a844",lime:"#89bc4a",blue:"#309ccc",aqua:"#99d8d3",yellow:"#f2d645",red:"#dd4538",pink:"#eab4d5",purple:"#ba91c8",green:"#348b43"},m3={center:[0,4,-57]},Ah=[{name:"Left bridge to lakeside plaza",ax:-13,az:-74,bx:-40,bz:-52.5},{name:"Right bridge to lakeside plaza",ax:13,az:-74,bx:40,bz:-52.5}];function g3(i,t,e=0){return Ah.some(({ax:n,az:s,bx:r,bz:o})=>{const a=r-n,c=o-s,l=qn.clamp(((i-n)*a+(t-s)*c)/(a*a+c*c),0,1);return Math.hypot(i-n-l*a,t-s-l*c)<2.45+e})}function Rh(i,t){if(t<35)return 0;const e=[[0,18],[9,18],[17,15],[24,12],[32,7],[42,0]],n=Math.abs(i);for(let s=1;s<e.length;s++){const[r,o]=e[s],[a,c]=e[s-1];if(n<=r)return qn.lerp(c,o,(n-a)/(r-a))*Math.min(1,(t-35)/6)}return 0}function x3(){const i=new ee;i.name="Creative World lakefront garden",i.position.y=.55;const t=new Xt(i),e=new Map;function n(S,R,P,v=0,b=0,N=0,k=i){e.has(P)||e.set(P,new _n({color:P,roughness:.48}));const H=new fe(R,e.get(P));return H.name=S,H.position.set(v,b,N),H.castShadow=!0,H.receiveShadow=!0,k.add(H),H}function s(S,R,P,v,b,N=i){const k=new qe;R.forEach(([rt,$],ot)=>ot?k.lineTo(rt,-$):k.moveTo(rt,-$)),k.closePath();const H=new We(k,{depth:v,bevelEnabled:!1});return H.rotateX(-Math.PI/2),n(S,H,b,0,P,0,N)}function r(S,R,P,v,b,N,k){const H=[];for(let rt=0;rt<=60;rt++){const $=qn.lerp(v,b,rt/60);H.push([-5+Math.cos($)*P,-27-Math.sin($)*P])}for(let rt=60;rt>=0;rt--){const $=qn.lerp(v,b,rt/60);H.push([-5+Math.cos($)*R,-27-Math.sin($)*R])}return s(S,H,N,.06,k)}function o(S,R,P,v,b,N=0){const k=S.at(R,P,v,N,.38);for(const H of[-.34,.34])k.box(H,0,0,.56,1.1,.7,"#365c94");k.box(0,1.1,0,1.35,1.3,.85,b),k.cylinder(0,2.4,0,.5,.8,Kt.yellow);for(const H of[-.86,.86])k.box(H,1.24,.1,.38,1,.46,b)}function a(S,R,P=1,v=!1){if(jr(S,R,1.5*P))return;const b=new ee;b.name=v?"Lakefront cypress":"Lakefront broadleaf tree",b.position.set(S,.32,R),b.scale.setScalar(P),i.add(b);const N=new Xt(b);if(N.cylinder(0,0,0,.16,2.6,"#a59560"),v)for(let k=0;k<4;k++)n("Layered cypress foliage",new nn(1.55-k*.29,3.7,10),k%2?Kt.leaf:Kt.lime,0,2.9+k*.86,0,b);else for(const[k,H,rt,$]of[[0,3.8,0,1.85],[-1,3.4,.35,1.15],[.8,4.3,.15,1.3],[.1,5,-.3,1.2]]){const ot=n("Clustered lakefront foliage",new jn($,2),H>4?Kt.lime:Kt.leaf,k,H,rt,b);ot.scale.y=1.13}N.finish()}function c(S,R,P,v,b=8){const N=new ee;N.name=S,N.position.set(R,.34,P),N.rotation.y=v,i.add(N);const k=new Xt(N);for(const H of[-b/2+.3,b/2-.3])for(const rt of[-1.05,1.05])k.box(H,0,rt,.16,3.3,.16,Kt.white);k.box(0,3.3,0,b,.18,3.15,Kt.white);for(let H=0;H<4;H++)k.box((H-1.5)*b/4,3.48,0,b/4-.12,.07,2.8,[Kt.aqua,Kt.pink,Kt.purple,Kt.aqua][H]);k.box(0,.26,.62,b-.8,.45,.65,Kt.stone),k.finish()}for(let S=0;S<5;S++){const R=-69.8-S*.8,P=13.2-S*.16;s("Entrance waterfront step",[[-P,-79.2],[P,-79.2],[P,R-1.55],[P-2.2,R],[-P+2.2,R],[-P,R-1.55]],.2+S*.24,.24,S%2?Kt.cream:Kt.white);const v=[Oe(-P,.454+S*.24,R-1.55),Oe(-P+2.2,.454+S*.24,R),Oe(P-2.2,.454+S*.24,R),Oe(P,.454+S*.24,R-1.55)];for(let b=0;b<v.length-1;b++)t.beam(v[b],v[b+1],.055,.055,"#c6cbbb")}s("Entrance forecourt landing",[[-12.55,-79.2],[12.55,-79.2],[12.55,-74.6],[10.35,-73],[-10.35,-73],[-12.55,-74.6]],1.4,.045,Kt.cream);function l({name:S,ax:R,az:P,bx:v,bz:b}){const N=Math.hypot(v-R,b-P),k=new ee;k.name=S,k.position.set((R+v)/2,0,(P+b)/2),k.rotation.y=Math.atan2(-(b-P),v-R),i.add(k);const H=new Xt(k),rt=36,$=dt=>dt<.22?qn.lerp(1.42,4.4,dt/.22):dt>.78?qn.lerp(4.4,.48,(dt-.78)/.22):4.4;for(let dt=0;dt<rt;dt++){const it=dt/rt,Mt=(dt+1)/rt,At=(it-.5)*N,z=(Mt-.5)*N;H.beam(Oe(At,$(it)-.16,0),Oe(z,$(Mt)-.16,0),.32,4.9,Kt.white),H.beam(Oe(At,$(it)+.015,0),Oe(z,$(Mt)+.015,0),.05,4.45,Kt.cream);for(const W of[-2.32,2.32])H.beam(Oe(At,$(it)+1.28,W),Oe(z,$(Mt)+1.28,W),.13,.17,"#bdd8d8"),H.beam(Oe(At,$(it)+.41,W),Oe(z,$(Mt)+.41,W),.1,.12,Kt.white),H.box(At,$(it),W,.14,1.32,.14,Kt.white)}for(const dt of[-2.32,2.32])H.box(N/2,$(1),dt,.14,1.32,.14,Kt.white);const ot=N*.56/5;for(let dt=0;dt<5;dt++)for(const it of[-2.36,2.1]){const Mt=new qe;Mt.moveTo(-ot/2,0),Mt.lineTo(ot/2,0),Mt.lineTo(ot/2,-.85),Mt.quadraticCurveTo(0,.48,-ot/2,-.85),Mt.closePath(),n("White bridge arch",new We(Mt,{depth:.26,bevelEnabled:!1}),Kt.white,(dt-2)*ot,4.06,it,k)}H.finish()}Ah.forEach(l),r("Lakefront garden crescent",9.8,18.3,Math.PI*.09,Math.PI*.91,.22,Kt.grass),r("Curved garden promenade",12.1,14.1,Math.PI*.09,Math.PI*.91,.3,Kt.cream);for(const[S,R]of[[.14,.32],[.37,.62],[.67,.86]])r("Inset crescent planting bed",10.2,11.8,Math.PI*S,Math.PI*R,.31,"#5f994a");s("Left lakefront planting strip",[[-42,-53],[-36,-57],[-28,-52],[-24,-47],[-20,-46],[-20,-39],[-27,-36],[-31,-44]],.2,.12,Kt.grass),s("Right lakefront planting strip",[[23,-53],[33,-54],[40,-49],[40,-37],[31,-35],[25,-39],[21,-44]],.2,.12,Kt.grass);for(const[S,R,P,v]of[[-19,-33,1.05,1],[-20,-39,.95,0],[-15,-40,1.1,1],[-9,-43,1,0],[-3,-43,1.05,1],[3,-40,.95,0],[9,-38,1.1,1],[12,-33,1.05,0],[-34,-53,.9,0],[-28,-50,1.05,1],[-26,-45,.88,0],[-24,-39,.96,0],[24,-50,.9,1],[32,-52,.85,0],[38,-49,.92,0],[39,-38,1,1]])a(S,R,P,!!v);t.cylinder(-5,.23,-27,10.2,.08,Kt.cream),t.cylinder(-5,.31,-27,8.6,.045,"#ee5058"),t.cylinder(-5,.355,-27,6.4,.022,"#f3a09b");const h=document.createElement("canvas");h.width=768,h.height=384;const f=h.getContext("2d");f.font="italic 700 225px Arial",f.textAlign="center",f.textBaseline="middle",f.fillStyle="#d85b60",f.fillText("LEGO",384,210,700);const p=new Ai(h);p.colorSpace=ze;const d=new fe(new On(11,5.5),new gn({map:p,transparent:!0,depthWrite:!1,toneMapped:!1}));d.name="LEGO plaza roundel",d.position.set(-5,.389,-27),d.rotation.x=-Math.PI/2,i.add(d),c("West lakeside pastel canopy",-34,-50,.53),c("Southwest lakeside pastel canopy",-22,-39,.58);const x=new ee;x.name="Lakeside colorful activity court",x.position.set(30,.33,-43),x.rotation.y=-.18,i.add(x);const g=new Xt(x);g.box(0,0,0,7,.16,13.4,"#9bcfd6"),g.box(0,.16,0,5.2,.04,11.8,Kt.cream);for(const S of[-1,1]){for(let R=0;R<8;R++)g.box(S*3.1,.16,-5.6+R*1.6,.16,1.15,.16,R%2?Kt.white:Kt.yellow);g.box(S*3.1,1.31,0,.14,.1,12.2,Kt.white);for(let R=0;R<5;R++)g.box(S*1.9,.23,-5+R*2.4,.7,.56,.7,[Kt.red,Kt.blue,Kt.yellow,Kt.purple,Kt.green][R]),g.cylinder(S*1.9,.79,-5+R*2.4,.2,.15,Kt.yellow)}g.box(0,.22,0,1.2,.22,11.2,Kt.aqua),g.cylinder(0,.44,-3.6,.62,3.3,Kt.purple);for(let S=0;S<8;S++){const R=S*Math.PI/4;g.beam(Oe(0,3.1,-3.6),Oe(Math.sin(R)*1.55,2.55,-3.6+Math.cos(R)*1.55),.17,.17,S%2?Kt.blue:Kt.pink)}g.cylinder(0,.44,1.5,.7,1.6,Kt.yellow),g.box(0,2.04,1.5,1.8,.23,1.8,Kt.blue),g.finish(),c("Activity court west shelter",24.4,-43.4,Math.PI/2-.18,9.4),c("Activity court east shelter",35.6,-42.6,Math.PI/2-.18,9.4);const m=new gn({color:"#e4fbff",transparent:!0,opacity:.7,depthWrite:!1}),u=new gn({color:"#a5e5f2",transparent:!0,opacity:.65,depthWrite:!1}),E=[],M=new Ke(.075,5,4);function y(S,R,P,v,b=i){const N=new fe(new En(R,28,P,5,!1),v%2?m:u);N.name=S,b.add(N);for(let k=0;k<2;k++){const H=new fe(M,m);H.name="Animated fountain droplet",b.add(H),E.push({object:H,curve:R,phase:v*.071+k*.5})}}for(const[S,R]of[[-10,-52],[7,-52]]){const P=new ee;P.name="Lake fan fountain",P.position.set(S,.2,R),i.add(P);for(let v=0;v<32;v++){const b=v/32*Math.PI*2,N=4.1+v%3*.25,k=Array.from({length:17},(H,rt)=>{const $=rt/16;return Oe(Math.cos(b)*N*$,.05+Math.sin(Math.PI*$)*(2.25+v%4*.15),Math.sin(b)*N*$)});y("Fan fountain water arc",new ye(k),v%3?.025:.04,v,P)}for(const v of[3.9,4.6]){const b=n("Lake fan fountain ripple",new Yn(v,.025,4,80),"#a1e0ec",0,.025,0,P);b.rotation.x=-Math.PI/2,b.castShadow=!1}}for(const S of[-8,0,8])for(let R=0;R<5;R++){const P=R*Math.PI*2/5;y("Entrance fountain curtain",new ye([Oe(S,.22,-69.15),Oe(S+Math.sin(P)*.14,4.8+R%2*.4,-69.15),Oe(S+Math.sin(P)*.35,.25,-69.15+Math.cos(P)*.35)]),.045,R)}for(let S=0;S<42;S++){const R=-21+S*13%43,P=-63+S*7%13,v=.8+S%3,b=new ye([Oe(R,.213,P),Oe(R+v*.5,.213,P+.22),Oe(R+v,.213,P-.03)]),N=n("Lake surface glint",new En(b,8,.021,4,!1),"#87d5e9");N.castShadow=!1}const L=[];for(let S=0;S<2;S++){const R=new ee;R.name="Lake excursion boat",i.add(R),L.push(R);const P=new Xt(R),v=S?Kt.green:Kt.red,b=[[-1.65,-3.7],[-1.2,-4.4],[0,-4.9],[1.2,-4.4],[1.65,-3.7],[1.65,3.7],[1.2,4.4],[0,4.9],[-1.2,4.4],[-1.65,3.7]];s("Lake boat yellow hull",b,-.06,.7,Kt.yellow,R),s("Lake boat gunwale",b.map(([k,H])=>[k*.98,H*.97]),.64,.15,v,R);for(const k of[-1,1])for(let H=0;H<7;H++)P.box(k*1.66,.1,-3+H,.035,.4,.7,H%2?v:Kt.yellow);P.box(0,.57,0,2.9,.2,7.6,v);for(const k of[-1.35,1.35]){P.box(k,.75,0,.18,.58,7.2,v);for(const H of[-2.8,0,2.8])P.box(k,.9,H,.14,1.84,.14,Kt.yellow)}for(const k of[-2.4,-.8,.8,2.4]){P.box(0,.76,k,2.5,.56,.4,Kt.yellow);for(const H of[-.64,.64])o(P,H,.89,k,[Kt.white,Kt.blue,Kt.pink][Math.abs(Math.round(k))%3])}const N=new qe;N.moveTo(-1.9,2.95),N.quadraticCurveTo(0,3.75,1.9,2.95),N.lineTo(1.9,2.73),N.quadraticCurveTo(0,3.53,-1.9,2.73),N.closePath(),n("Lake boat canopy",new We(N,{depth:8.7,bevelEnabled:!0,bevelSize:.04,bevelThickness:.04,bevelSegments:2}),v,0,0,-4.35,R);for(const k of[-3.8,3.8])P.box(0,2.8,k,3.7,.13,.18,Kt.yellow);P.finish()}for(const[S,R,P]of[[-39,-51,0],[-29,-37,.2],[-18,-26,.5],[-15,-21,0],[6,-25,1],[9,-30,0],[19,-39,1],[28,-35,2],[32,-36,0],[38,-44,1],[-17,-77,0],[17,-77,2]])o(t,S,.36,R,[Kt.red,Kt.blue,Kt.white][Math.abs(Math.round(S))%3],P),o(t,S+1.2,.36,R+.8,Kt.yellow,P+.3);for(const[S,R]of[[-5,-77],[5,-76],[-3,-75]])o(t,S,1.46,R,Kt.red);return t.finish(),{world:i,update:S=>{E.forEach(({object:R,curve:P,phase:v})=>R.position.copy(P.getPoint((S*42e-5+v)%1))),L.forEach((R,P)=>{const v=S*12e-5+P*2.3;R.position.set((P?11:-11)+Math.sin(v)*2,.22+Math.sin(v*2)*.035,-59.6+Math.cos(v)*.65),R.rotation.set(0,(P?-.5:.5)*Math.PI+Math.sin(v)*.06,Math.sin(v*1.7)*.012)})}}}const Nt=(i=0,t=0,e=0)=>new V(i,t,e),yt={white:"#f3f1de",gray:"#bac4bb",green:"#4cc33e",lime:"#9fd549",roof:"#79c84a",yellow:"#f8d522",orange:"#f49924",red:"#e53227",pink:"#df71b1",purple:"#9c4a95",blue:"#1388cf",navy:"#1664ac",aqua:"#64c8da",cream:"#fff0ce",water:"#32a9d3",grass:"#86bc52"},li={x:0,z:-111},eo={x:64,z:23};function Ch(){const i=new ye([Nt(-69,0,32),Nt(-73,0,4),Nt(-68,0,-32),Nt(-53,0,-70),Nt(-22,0,-78),Nt(25,0,-76),Nt(64,0,-58),Nt(74,0,-29),Nt(80,0,3),Nt(81,0,30),Nt(49,0,47),Nt(0,0,44),Nt(-34,0,44)],!0,"catmullrom",.45);return i.arcLengthDivisions=900,i}function _3(){const i=new ee;i.name="LEGOLAND Creative World",i.position.set(li.x,.55,li.z);const t=new Xt(i),e=new Map,n=new ul().parse(dl);function s(O,T,G,X=0,Y=0,Q=0,ct=i){e.has(G)||e.set(G,new _n({color:G,roughness:.37}));const ft=new fe(T,e.get(G));return ft.name=O,ft.position.set(X,Y,Q),ft.castShadow=!0,ft.receiveShadow=!0,ct.add(ft),ft}function r(O){const T=new qe;return O.forEach(([G,X],Y)=>Y?T.lineTo(G,X):T.moveTo(G,X)),T.closePath(),T}function o(O,T,G,X,Y){const Q=new We(r(T.map(([ct,ft])=>[ct,-ft])),{depth:X,bevelEnabled:!1});return Q.rotateX(-Math.PI/2),s(O,Q,Y,0,G,0)}function a(O,T=1024,G=512){const X=document.createElement("canvas");X.width=T,X.height=G,O(X.getContext("2d"));const Y=new Ai(X);return Y.colorSpace=ze,Y.anisotropy=8,Y}function c(O,T,G,X,Y,Q,ct,ft=i){const _t=new fe(new On(G,X),new gn({map:T,transparent:!0,depthWrite:!1,toneMapped:!1}));return _t.name=O,_t.position.set(Y,Q,ct),ft.add(_t),_t}function l(O,T,G,X,Y,Q,ct=i){const ft=new fl(O,{font:n,size:1.6,depth:.15,curveSegments:4,bevelEnabled:!0,bevelSize:.018,bevelThickness:.018,bevelSegments:1});ft.computeBoundingBox();const _t=ft.boundingBox.max.x-ft.boundingBox.min.x;ft.translate(-_t/2,0,0);const Ft=s(`${O} raised lettering`,ft,G,X,Y,Q,ct);Ft.scale.x=T/_t}function h(O,T,G,X,Y,Q,ct,ft,_t=3.1){O.box(T,G,X,Y,ct,Q,ft);for(let Ft=-Y/2+_t/2;Ft<Y/2-.2;Ft+=_t)for(let Ut=-Q/2+_t/2;Ut<Q/2-.2;Ut+=_t)O.cylinder(T+Ft,G+ct,X+Ut,_t*.29,.48,ft)}function f(O,T,G,X,Y,Q,ct,ft,_t=2,Ft=3){T.box(G,X,Y,Q,ct,1.05,ft);for(let Ut=0;Ut<_t;Ut++)for(let D=0;D<Ft;D++){const A=s("Giant facade stud",new we(Math.min(Q/_t,ct/Ft)*.29,Math.min(Q/_t,ct/Ft)*.29,.5,24),ft,G+(Ut+.5-_t/2)*Q/_t,X+(D+.5)*ct/Ft,Y+.78,O);A.rotation.x=Math.PI/2}}function p(O,T,G,X,Y,Q=0){const ct=O.at(T,G,X,Q,.38);for(const ft of[-.36,.36])ct.box(ft,0,.1,.58,1.2,.8,yt.navy);ct.box(0,1.2,0,1.45,1.3,.86,Y),ct.cylinder(0,2.5,0,.51,.82,yt.yellow),ct.cylinder(0,3.32,0,.27,.16,yt.yellow);for(const ft of[-.91,.91])ct.box(ft,1.35,0,.4,1.05,.52,Y)}const d=Ch(),x=Array.from({length:240},(O,T)=>{const G=T/240,X=d.getPointAt(G),Y=Nt().crossVectors(d.getTangentAt(G),Nt(0,1,0)).normalize();return X.addScaledVector(Y,4.8),[X.x,X.z]});o("Creative World lawn island",x,.04,.16,yt.grass),o("Exhibit hall promenade",[[-58,30],[-60,-21],[-51,-60],[-30,-67],[28,-65],[50,-53],[56,-24],[56,22],[42,34],[11,38],[-16,38]],.2,.12,yt.cream);const g=new ee;g.name="Creative World exhibition hall",i.add(g);const m=new Xt(g);m.box(0,.32,-2,66,.45,56,yt.gray),m.box(-19.25,.77,-2,27.5,17.2,56,yt.white),m.box(19.25,.77,-2,27.5,17.2,56,yt.white),m.box(0,.77,-10,11,17.2,40,yt.white),m.box(0,7,18,11,10.97,16,yt.white);const u=s("Broad green hall roof",new Jn(66.5,.65,56.5),yt.roof,0,18.3,-2,g);u.receiveShadow=!0,m.box(0,18.64,-2,61.5,.045,51.5,"#83ca4e");for(const O of[-33.05,33.05])m.box(O,17.8,-2,.45,1,56.3,yt.green);for(const O of[-30.05,26.05])m.box(0,17.8,O,66,1,.45,yt.green);[m.at(0,0,26.1),m.at(33.1,0,-2,Math.PI/2),m.at(0,0,-30.1,Math.PI),m.at(-33.1,0,-2,-Math.PI/2)].forEach((O,T)=>{const G=T%2?18:22;for(let X=0;X<7;X++)for(let Y=0;Y<G;Y++){const Q=(Y-(G-1)/2)*3;if(T===0&&Math.abs(Q)<6&&X<3)continue;const ct=(Y*11+X*7+T*3)%17;O.box(Q,.85+X*2.38,0,2.95,2.33,.12,ct<4?"#94cb43":ct===5?yt.orange:yt.white)}T&&(O.box(-6,.8,.13,4.4,4.9,.16,"#a8c3be"),O.box(-6,.9,.25,.14,4.7,.09,yt.white))});const M=[yt.pink,yt.orange,yt.red,yt.green,yt.navy,yt.orange,yt.pink,yt.red,yt.gray];let y=-32;for(let O=0;O<9;O++){const T=[6,8,8,5,5,12,5,6,9][O];h(m,y+T/2,18.65,-28,T-.12,4.1,O%4===0?3.2:2.2,M[O]),y+=T}for(const O of[-1,1])for(let T=0;T<9;T++){const G=-23+T*5.4;h(m,O*31,18.65,G,4.2,5.28,2+T%3*.65,M[(T+(O>0?3:0))%M.length],2.6)}for(const[O,T,G,X]of[[-27,10,yt.green,3.2],[-17.5,8.6,yt.pink,2.6],[-9.6,6.8,yt.blue,2.2],[12.6,8.4,yt.green,3.1],[22,10,yt.orange,2.5],[30,5.7,yt.yellow,4.1]])h(m,O,18.65,24,T,4.1,X,G);f(g,m,-23,7.5,26.65,12,11,yt.red,2,2),f(g,m,-27,1,26.7,6,6,yt.navy,1,2),f(g,m,-13.5,4.1,26.7,7,4.2,yt.orange,2,1),f(g,m,17,7.9,26.65,16,9.5,yt.navy,3,2),f(g,m,26.5,.9,26.7,11.2,8.1,yt.yellow,2,2),f(g,m,12.5,1,26.7,7.3,5.7,yt.pink,2,2),f(g,m,-19,18.6,26.65,7,3,yt.pink,2,1);for(const O of[-1,1]){const T=new ee;T.name="Giant side facade bricks",T.position.set(O*33.55,0,-2),T.rotation.y=O*Math.PI/2,g.add(T);const G=new Xt(T);f(T,G,-12,.8,0,8.4,18.7,O>0?yt.blue:yt.yellow,2,4),f(T,G,17,.8,0,6.6,18.7,O>0?yt.yellow:yt.pink,1,4),f(T,G,4.2,1,0,13,3.8,yt.orange,4,1),G.box(3.3,5.1,0,9.1,2.1,1,yt.purple),G.box(3.3,7.3,0,9.1,2.8,1,yt.gray),G.finish()}m.box(0,.75,28.8,13,.35,10.4,yt.gray);for(const O of[-3.2,3.2])m.box(O,1.1,29.5,6.15,5.6,5.1,"#228d31"),m.box(O,1.4,32.12,4.95,4.65,.12,"#167f2c"),m.box(O,1.75,32.21,3.9,3.65,.08,"#216f42");m.box(0,6.7,30,13.7,.45,6.4,yt.white),m.box(0,7.15,30.6,13.3,1.5,4.8,yt.white),l("LEGOLAND",12.2,"#1d2723",0,7.35,33.05,g),m.finish();const L=new ee;L.name="Red cap entrance minifigure",L.position.set(0,0,29.4),i.add(L);const S=new Xt(L),R=r([[-6.1,9.2],[6.1,9.2],[4.65,20.5],[-4.65,20.5]]);s("White tapered minifigure shirt",new We(R,{depth:5.5,bevelEnabled:!0,bevelSize:.28,bevelThickness:.25,bevelSegments:3}),yt.white,0,0,-2.6,L),S.cylinder(0,20.6,0,1.95,1.2,yt.yellow),s("Yellow minifigure head",new we(3.8,3.8,6.2,64),yt.yellow,0,24.7,0,L),S.cylinder(0,27.8,0,1.8,.55,yt.yellow);const P=a(O=>{O.fillStyle="#29282b";for(const T of[305,719])O.beginPath(),O.ellipse(T,205,46,57,0,0,Math.PI*2),O.fill(),O.fillStyle="#fffce5",O.beginPath(),O.arc(T-13,186,12,0,Math.PI*2),O.fill(),O.fillStyle="#29282b";O.lineWidth=21,O.lineCap="round",O.beginPath(),O.moveTo(231,114),O.quadraticCurveTo(300,72,372,117),O.moveTo(650,114),O.quadraticCurveTo(722,68,786,114),O.stroke(),O.beginPath(),O.moveTo(267,304),O.quadraticCurveTo(510,373,762,304),O.quadraticCurveTo(681,477,512,478),O.quadraticCurveTo(357,477,267,304),O.fill(),O.fillStyle="#fff7db",O.beginPath(),O.moveTo(306,325),O.quadraticCurveTo(512,376,723,325),O.lineTo(691,370),O.quadraticCurveTo(512,410,341,370),O.closePath(),O.fill(),O.fillStyle="#ab5336",O.beginPath(),O.ellipse(512,445,75,19,0,0,Math.PI*2),O.fill()}),v=new fe(new we(3.825,3.825,5.6,64,1,!0,-1.15,2.3),new gn({map:P,transparent:!0,depthWrite:!1}));v.name="Smiling minifigure face",v.position.set(0,24.55,0),L.add(v);const b=s("Red baseball cap dome",new Ke(4.15,48,24,0,Math.PI*2,0,Math.PI/2),yt.red,0,27.35,-.15,L);b.scale.y=.91,S.cylinder(0,27.2,-.15,4.15,.55,yt.red),s("Red baseball cap brim",new wi(8.9,.45,4.8,3,.2),yt.red,0,27.25,2.6,L),s("Cap top button",new Ke(.43,16,10),"#d52224",0,31.2,-.15,L);for(const O of[-1,1]){const T=Nt(O*5.2,18.8,.1),G=Nt(O*6.8,14,1.2),X=Nt(O*7.6,10.2,2.1);for(const[Q,ct,ft]of[[T,G,1.58],[G,X,1.4]]){const _t=s("Light blue minifigure arm",new we(ft,ft,ct.distanceTo(Q),24),yt.aqua,0,0,0,L);_t.position.copy(Q).add(ct).multiplyScalar(.5),_t.quaternion.setFromUnitVectors(Nt(0,1,0),ct.clone().sub(Q).normalize())}const Y=s("Yellow minifigure C hand",new Yn(1.05,.52,12,28,Math.PI*1.6),yt.yellow,O*7.7,9.9,2.4,L);Y.rotation.z=O<0?-.8:.8}const N=a(O=>{O.lineJoin="round",O.lineWidth=21,O.strokeStyle="#2b252a",O.fillStyle="#ea453c",O.beginPath(),O.moveTo(574,441),O.bezierCurveTo(438,355,351,254,403,166),O.bezierCurveTo(450,87,551,128,574,180),O.bezierCurveTo(634,84,743,116,761,208),O.bezierCurveTo(780,294,659,388,574,441),O.closePath(),O.stroke(),O.fill();for(const[T,G]of[[459,203],[534,248],[647,208],[701,256],[593,327]])O.fillStyle="#ba292b",O.beginPath(),O.ellipse(T,G,19,23,-.4,0,Math.PI*2),O.fill(),O.strokeStyle="#2b252a",O.lineWidth=7,O.stroke();O.font='900 165px "PingFang SC",sans-serif',O.textAlign="center",O.fillStyle="#f9da24",O.lineWidth=13,O.strokeText("我",309,367),O.fillText("我",309,367)});c("Heart graphic on white shirt",N,10.6,7.8,0,15.8,3.18,L),S.finish();const k=[[-31,-40],[-23,-40],[-23,-36],[-12,-36],[-12,-40],[7,-40],[7,-37],[23,-37],[23,-45],[30,-45],[30,-60],[19,-60],[19,-65],[-10,-65],[-10,-61],[-31,-61]];o("Rear exhibit annex",k,.33,8.2,yt.white),o("Pale green annex roof",k,8.53,.32,"#b9dea5");for(let O=0;O<k.length;O++){const[T,G]=k[O],[X,Y]=k[(O+1)%k.length];t.at((T+X)/2,8.85,(G+Y)/2,Math.atan2(-(Y-G),X-T)).box(0,0,0,Math.hypot(X-T,Y-G),.65,.38,yt.white)}h(t,-4,8.88,-53,12,7,3.7,yt.blue,3.5),h(t,-25,8.88,-49,4,9,2.5,yt.yellow),h(t,21,8.88,-54,4,9,2.2,yt.orange),t.box(-20,8.88,-61,13,2.3,1.5,yt.navy),f(i,t,17,1,-36.25,9.5,8.8,yt.purple,2,2);for(let O=0;O<14;O++){const T=-29+O*3.4;t.box(T,.7,-39.55,2.5,2.5,.16,O%3?yt.white:yt.lime),O%4===0&&t.box(T,4.6,-39.55,2.5,1.2,.18,yt.orange)}const H=new ye([Nt(0,9.8,36),Nt(19,8.4,42),Nt(34,7.6,40),Nt(44,7.9,39),Nt(49,7.1,34),Nt(44,8.4,28),Nt(37,9.7,31),Nt(40,11,38),Nt(49,13,40),Nt(55,21,24),Nt(54,30,7),Nt(44,28,1),Nt(40,19,13),Nt(43,13,23),Nt(39,7,-7),Nt(39,6,-32),Nt(26,6.3,-35),Nt(1,7,-34),Nt(-27,7,-34),Nt(-38,10,-31),Nt(-48,24,-31),Nt(-55,34,-18),Nt(-53,29,-1),Nt(-49,16,15),Nt(-47,6.4,28),Nt(-39,4.5,33),Nt(-36,4.8,22),Nt(-43,5.8,13),Nt(-46,8,2),Nt(-43,10,-8),Nt(-49,12,-13),Nt(-55,13.5,-7),Nt(-50,15,0),Nt(-40,16,0),Nt(-39,11,17),Nt(-38,9,28),Nt(-31,7.8,36),Nt(-20,8,41),Nt(-9,9.1,39)],!0,"catmullrom",.38);H.arcLengthDivisions=1400;const rt=O=>Nt().crossVectors(Nt(0,1,0),H.getTangentAt(O)).normalize(),$=new ee;$.name="Creative World red roller coaster",i.add($);const ot=new Xt($);for(const O of[-1,1]){const T=Array.from({length:601},(X,Y)=>H.getPointAt(Y/600).addScaledVector(rt(Y/600),O*.64)),G=new ye(T,!0);s("Red coaster running rail",new En(G,900,.17,7,!0),yt.red,0,0,0,$)}for(let O=0;O<310;O++){const T=O/310,G=H.getPointAt(T),X=rt(T);ot.beam(G.clone().addScaledVector(X,-.83),G.clone().addScaledVector(X,.83),.15,.17,"#d92321"),O%8===0&&!g3(G.x+li.x,G.z+li.z,2.8)&&(ot.box(G.x,.33,G.z,1.35,.35,1.35,yt.gray),ot.cylinder(G.x,.68,G.z,.16,Math.max(.1,G.y-.84),"#b96545"),G.y>18&&ot.beam(Nt(G.x-2,.68,G.z+1.5),G.clone().add(Nt(0,-.6,0)),.17,.17,yt.red))}ot.finish();const dt=[];for(let O=0;O<5;O++){const T=new ee;T.name="Creative coaster train car",$.add(T),dt.push(T);const G=new Xt(T),X=[yt.red,yt.blue,yt.purple,yt.green,yt.orange][O];G.box(0,.2,0,1.7,.45,2.3,X);for(const Y of[-.78,.78]){G.box(Y,.65,0,.24,.75,2.2,X);for(const Q of[-.72,.72])G.cylinder(Y,.05,Q,.25,.2,"#343e3e")}G.box(0,.68,-.83,1.4,1,.25,X),G.box(0,.66,.8,1.4,.45,.3,yt.yellow),G.box(0,.65,0,.9,.65,.55,yt.blue),G.cylinder(0,1.3,0,.35,.54,yt.yellow),G.box(0,1.05,.32,1.25,.14,.15,"#343e3e"),G.finish()}const it=new ee;it.name="Creative World observation tower",it.position.set(eo.x,0,eo.z),i.add(it);const Mt=new Xt(it);s("Observation tower circular base",new we(7.2,7.4,.55,64),yt.white,0,.55,0,it),s("Blue tower entrance ring",new we(6.4,6.4,.18,64,1,!1,Math.PI*.2,Math.PI*1.6),yt.blue,0,.91,0,it);for(let O=0;O<58;O++){const T=1.02+O*.95;for(let G=0;G<4;G++)Mt.at(0,0,0,G*Math.PI/2).box(0,T,.62,1.25,.93,.16,[yt.red,yt.yellow,yt.blue,yt.green][(O+G)%4])}Mt.cylinder(0,56.12,0,2.3,2.8,yt.blue),Mt.cylinder(0,58.92,0,2.4,.5,yt.lime),Mt.cylinder(0,59.42,0,.11,3.9,yt.gray);const At=a(O=>{O.fillStyle="#fff6da",O.fillRect(0,0,512,512),O.fillStyle="#d91f24",O.fillRect(12,12,488,488),O.font="italic 900 138px Arial",O.textAlign="center",O.textBaseline="middle",O.lineJoin="round",O.strokeStyle="#181b20",O.lineWidth=26,O.strokeText("LEGO",256,275,441),O.strokeStyle="#ffdd28",O.lineWidth=15,O.strokeText("LEGO",256,275,441),O.fillStyle="#ffffff",O.fillText("LEGO",256,275,441)},512,512),z=c("LEGO flag atop observation tower",At,3.7,3.7,1.65,61.75,0,it);z.material.side=De,Mt.box(0,1,4.5,4.5,.2,3.1,yt.lime),Mt.finish();const W=new ee;W.name="Observation tower moving gondola",W.position.y=37,it.add(W);const C=new Xt(W);s("Gondola blue lower rim",new we(6,6,.45,64),yt.blue,0,0,0,W),s("Gondola cabin floor",new we(5.8,5.8,.25,64),yt.white,0,.28,0,W);for(let O=0;O<24;O++){const T=O*Math.PI/12,G=s("Observation cabin window",new we(5.75,5.75,2.65,4,1,!0,T+.012,Math.PI/12-.024),"#a7d6d8",0,1.65,0,W);O%3===0&&(G.material=e.get(yt.white)??G.material),C.cylinder(Math.sin(T)*5.82,.38,Math.cos(T)*5.82,.085,2.7,yt.white);const X=C.at(Math.sin(T)*5,0,Math.cos(T)*5,T);O%2===0&&(X.box(0,.45,0,.45,.8,.45,[yt.orange,yt.red,yt.blue][O%3]),X.cylinder(0,1.25,0,.25,.45,yt.yellow))}s("Gondola lime roof",new we(6.2,6.2,.32,64),yt.lime,0,3.22,0,W),s("Gondola blue roof lip",new Yn(6.15,.14,8,64),yt.blue,0,3.38,0,W).rotation.x=Math.PI/2,C.finish();function K(O,T,G,X){const Y=[],Q=[];for(let _t=0;_t<=500;_t++){const Ft=_t/500,Ut=d.getPointAt(Ft),D=Nt().crossVectors(d.getTangentAt(Ft),Nt(0,1,0)).normalize();for(const A of[-T-Rh(Ut.x,Ut.z),T])Y.push(Ut.x+D.x*A,G,Ut.z+D.z*A);_t<500&&Q.push(_t*2,_t*2+1,_t*2+2,_t*2+1,_t*2+3,_t*2+2)}const ct=new Ce;ct.setAttribute("position",new re(Y,3)),ct.setIndex(Q),ct.computeVertexNormals();const ft=s(O,ct,X);return ft.material.side=De,ft}K("Green riverbank",5.7,.11,"#83b763");const F=K("Creative World river",4.4,.185,yt.water);F.material=new so({color:yt.water,roughness:.25,metalness:.08,clearcoat:.4,side:De}),F.userData.connectedFrontLake=!0;for(let O=0;O<95;O++){const T=O/95,G=d.getPointAt(T),X=d.getTangentAt(T),Y=G.clone().addScaledVector(X,-1),Q=G.clone().addScaledVector(X,1.4);Y.y=Q.y=.21,t.beam(Y,Q,.025,.065,O%3?"#7fd3e7":"#ace8f1")}function q(O,T,G,X,Y){const Q=new ee;Q.name=O,Q.position.set((T+X)/2,0,(G+Y)/2),Q.rotation.y=Math.atan2(-(Y-G),X-T),i.add(Q);const ct=new Xt(Q),ft=Math.hypot(X-T,Y-G),_t=Ut=>.62+3.2*Math.min(1,Ut/.22,(1-Ut)/.22),Ft=Math.ceil(ft/1.15);for(let Ut=0;Ut<Ft;Ut++){const D=Ut/Ft,A=(Ut+1)/Ft,nt=(D-.5)*ft,mt=(A-.5)*ft;ct.beam(Nt(nt,_t(D)-.19,0),Nt(mt,_t(A)-.19,0),.38,4.5,yt.white),ct.beam(Nt(nt,_t(D)-.04,0),Nt(mt,_t(A)-.04,0),.08,3.9,"#f5e9c7");for(const wt of[-2.12,2.12])ct.beam(Nt(nt,_t(D)+1.5,wt),Nt(mt,_t(A)+1.5,wt),.17,.22,yt.white),ct.beam(Nt(nt,_t(D)+.48,wt),Nt(mt,_t(A)+.48,wt),.1,.17,yt.white)}for(const Ut of[-2.12,2.12])for(let D=0;D<=Ft;D++)ct.box((D/Ft-.5)*ft,_t(D/Ft),Ut,.16,1.5,.16,yt.white);for(const Ut of[.015,.985])ct.box((Ut-.5)*ft,.19,0,.8,_t(Ut)-.19,4.5,yt.gray);ct.finish()}q("Eastern island bridge",65,-22,94,-31),q("Northern island bridge",29,-67,35,-88);const w=new gn({color:"#d9f8ff",transparent:!0,opacity:.65,depthWrite:!1});for(const O of[-54,-44,-34,-24,24,34,44,54]){let T=1/0,G=0;for(let Q=0;Q<1200;Q++){const ct=d.getPointAt(Q/1200),ft=Math.abs(ct.x-O);ct.z>30&&ft<T&&(T=ft,G=Q/1200)}const X=d.getPointAt(G),Y=Nt().crossVectors(d.getTangentAt(G),Nt(0,1,0)).normalize();X.addScaledVector(Y,2.7);for(let Q=0;Q<5;Q++){const ct=Q*Math.PI*2/5,ft=new ye([Nt(X.x,.22,X.z),Nt(X.x+Math.sin(ct)*.12,4.2+Q%2*.6,X.z),Nt(X.x+Math.sin(ct)*.35,.24,X.z+Math.cos(ct)*.35)]),_t=new fe(new En(ft,28,.045,5,!1),w);_t.name="Riverbank fountain jet",i.add(_t)}}const U=[];for(let O=0;O<4;O++){const T=new ee;T.name="Creative river excursion boat",i.add(T),U.push(T);const G=new Xt(T);s("Boat rounded hull",new wi(2.4,.65,5.7,3,.45),yt.yellow,0,.3,0,T),G.box(0,.57,0,2,.18,4.9,yt.orange);for(const X of[-1.6,0,1.6])G.box(0,.75,X,1.65,.55,.42,O%2?yt.green:yt.red);for(const X of[-.9,.9])for(const Y of[-1.9,1.9])G.box(X,.75,Y,.12,1.65,.12,yt.yellow);s("Boat canopy",new wi(2.55,.23,5.5,2,.1),O%2?yt.green:yt.red,0,2.51,0,T);for(let X=0;X<4;X++)p(G,X%2?-.4:.4,.85,-1.2+Math.floor(X/2)*1.6,[yt.white,yt.red,yt.blue,yt.orange][X]);G.finish()}function j(O,T,G=1){const X=new ee;X.name="Miniature city skyline",X.position.set(O,.32,T),X.scale.setScalar(G),i.add(X);const Y=new Xt(X);Y.box(0,0,0,10,.2,8,"#bbd998");for(const[Q,ct,ft,_t,Ft,Ut]of[[-3,0,1.25,1.25,9,yt.blue],[0,-1,1.4,1.4,14,"#75d0de"],[3,1,1.1,1.5,11,"#4cb8d8"],[1.9,-2,1.1,1.1,17,"#84d9df"],[-1,2.5,1.4,1.4,7,"#b6a6b6"]]){Y.box(Q,.2,ct,ft,Ft,_t,Ut);for(let D=0;D<Ft/.6;D++)Y.box(Q,.4+D*.6,ct+_t/2+.03,ft,.05,.04,"#d8e7db");for(const D of[-ft/2,ft/2])Y.box(Q+D,.2,ct+_t/2+.05,.07,Ft,.07,yt.white);Y.cylinder(Q,Ft+.2,ct,.08,1.8,yt.white)}Y.cylinder(-3.3,.2,-2.4,.2,10,"#c4a8a7");for(const[Q,ct]of[[3.2,.85],[7.4,.65]])s("Miniature pearl sphere",new Ke(ct,16,10),yt.pink,-3.3,Q,-2.4,X);Y.finish()}j(49,-17,.83),j(-46,-61,.62);const ut=t.at(60,.33,4);ut.box(0,0,0,4.3,2.7,3.4,yt.blue),ut.box(0,2.7,0,4.8,.25,3.8,yt.navy);for(const O of[-1.2,1.2])ut.box(O,.6,1.74,1.45,1.4,.12,"#b3decb");function St(O,T,G,X=!1){if(t.at(O,.21,T,0,G).cylinder(0,0,0,.2,2.2,"#9b9e5c"),X)for(let Q=0;Q<3;Q++)s("Creative island conifer",new nn((1.55-Q*.3)*G,3*G,7),"#68a64d",O,(2.6+Q*.9)*G,T);else{const Q=s("Creative island rounded tree",new jn(1.7*G,1),"#7dbd4e",O,3.3*G,T);Q.scale.y=1.4}}for(const[O,T,G]of[[-62,29,1],[-63,20,1.1],[-64,9,.8],[-62,-6,1],[-61,-24,.9],[-58,-41,1.1],[-46,-71,.9],[-32,-72,1.1],[-14,-72,1],[9,-70,.9],[36,-63,1.1],[49,-53,.8],[59,-41,1.1],[65,-27,1],[64,-9,.8],[63,4,.9],[58,34,.9],[45,37,.75],[29,37,.9],[-28,38,.9],[-42,36,1],[-38,-45,.9],[36,-46,.9],[-61,-50,1.1],[54,-67,1],[12,-68,.8]])St(O,T,G,(O+T)%3===0);for(let O=0;O<27;O++){const T=O%2?-1:1,G=T*(37.6+O%3*2.6),X=-30+O*7%58;T>0&&X>10||p(t,G,.33,X,[yt.red,yt.blue,yt.white,yt.pink][O%4],O*1.7)}for(const[O,T]of[[16,34],[-18,32],[48,-30],[-18,-35],[18,-34]])p(t,O,.35,T,yt.orange);return t.finish(),{world:i,update:O=>{dt.forEach((T,G)=>{const X=((O*24e-6-G*.0055)%1+1)%1;T.position.copy(H.getPointAt(X));const Y=H.getTangentAt(X),Q=rt(X),ct=Nt().crossVectors(Y,Q).normalize();T.quaternion.setFromRotationMatrix(new ge().makeBasis(Q,ct,Y))}),W.position.y=29+Math.sin(O*15e-5)*12,W.rotation.y=O*8e-5,U.forEach((T,G)=>{const X=(O*6e-6+G/4+.08)%1,Y=d.getPointAt(X),Q=d.getTangentAt(X);T.position.set(Y.x,.21,Y.z),T.rotation.y=Math.atan2(Q.x,Q.z)})}}}const ae=(i=0,t=0,e=0)=>new V(i,t,e),bt={green:"#299b47",darkGreen:"#17753c",lime:"#67c844",red:"#e44935",roof:"#f3df9b",cream:"#fff1d4",white:"#f6f4e8",gray:"#b9bfba",blue:"#187dbb",sky:"#9dcfdc",orange:"#ef9828",yellow:"#f6d652",grass:"#84b84a",pink:"#e9b4d2",aqua:"#a6dcd5",purple:"#b79acf"},ki={restaurant:[-82,0,-34.8],restaurantScale:[.95,1,.62],wharf:[-59,0,-60.5],wharfScale:[.95,1,.68],wharfYaw:-.18,restaurantTarget:[-46,8,-45],wharfTarget:[-60,3,-59]};function v3(){const i=new ee;i.name="Restaurant and river wharf",i.position.y=.55;const t=new Xt(i),e=new Map;function n(C,K,F,q=0,w=0,U=0,j=i){e.has(F)||e.set(F,new _n({color:F,roughness:.45}));const ut=new fe(K,e.get(F));return ut.name=C,ut.position.set(q,w,U),ut.castShadow=!0,ut.receiveShadow=!0,j.add(ut),ut}function s(C,K,F,q,w,U=i){const j=new qe;K.forEach(([St,O],T)=>T?j.lineTo(St,-O):j.moveTo(St,-O)),j.closePath();const ut=new We(j,{depth:q,bevelEnabled:!1});return ut.rotateX(-Math.PI/2),n(C,ut,w,0,F,0,U)}function r(C,K,F,q,w,U,j,ut=i,St="#267b9e"){const O=document.createElement("canvas");O.width=K.length===1?256:1024,O.height=Math.round(O.width*q/F);const T=new Ai(O);T.colorSpace=ze;const G=()=>{const Y=O.getContext("2d");Y.clearRect(0,0,O.width,O.height),Y.fillStyle=St,Y.font=`900 ${O.height*.77}px "PingFang SC", sans-serif`,Y.textAlign="center",Y.textBaseline="middle",Y.fillText(K,O.width/2,O.height*.53,O.width*.96),T.needsUpdate=!0};G(),document.fonts.load('900 130px "PingFang SC"').then(G,()=>{});const X=new fe(new On(F,q),new gn({map:T,transparent:!0,side:De,toneMapped:!1}));return X.name=C,X.position.set(w,U,j),ut.add(X),X}function o(C,K,F,q,w,U=0){const j=C.at(K,F,q,U,.38);for(const ut of[-.35,.35])j.box(ut,0,0,.58,1.15,.75,bt.blue);j.box(0,1.15,0,1.4,1.3,.85,w),j.cylinder(0,2.45,0,.5,.83,bt.yellow);for(const ut of[-.9,.9])j.box(ut,1.25,.15,.4,1,.5,w)}const a=Ch(),c=[];for(let C=0;C<1800;C++){const K=C/1800,F=a.getPointAt(K);if(F.x>-40)continue;const q=ae().crossVectors(a.getTangentAt(K),ae(0,1,0)).normalize().negate();F.addScaledVector(q,4.72+Rh(F.x,F.z)),F.z+=li.z,F.z>=-78.5&&F.z<-59&&c.push({point:F,outward:q})}c.sort((C,K)=>C.point.z-K.point.z);const l=c.map(({point:C})=>[C.x,C.z]),h=new ye([ae(-72,0,-88),ae(-88,0,-79),ae(-104,0,-64),ae(-113,0,-42),ae(-121,0,-16),ae(-133,0,1),ae(-140,0,7)]),f=new ye([ae(-72,0,-88),ae(-88,0,-79),ae(-101,0,-69),ae(-108,0,-66.5)]),p=[];for(let C=0;C<=180;C++){const K=C/180,F=h.getPointAt(K),q=h.getTangentAt(K);if(F.x>-83)continue;const w=ae(q.z,0,-q.x).normalize();F.addScaledVector(w,4.85),p.push([F.x,F.z])}function d(C,K,F,q){const w=[],U=[];for(let St=0;St<=240;St++){const O=St/240,T=f.getPointAt(O),G=f.getTangentAt(O),X=ae(G.z,0,-G.x).normalize();for(const Y of[-1,1])w.push(T.x+X.x*K*Y,F,T.z+X.z*K*Y);St<240&&U.push(St*2,St*2+1,St*2+2,St*2+1,St*2+3,St*2+2)}const j=new Ce;j.setAttribute("position",new re(w,3)),j.setIndex(U),j.computeVertexNormals();const ut=n(C,j,q);return ut.material.side=De,ut}d("West riverbank",5.35,.11,"#83b763");const x=d("Restaurant western river branch",4.4,.185,"#32a9d3");x.material=new so({color:"#32a9d3",roughness:.25,metalness:.08,clearcoat:.4,side:De});for(let C=1;C<50;C++){const K=f.getPointAt(C/50),F=f.getTangentAt(C/50),q=K.clone().addScaledVector(F,-.7),w=K.clone().addScaledVector(F,.9);q.y=w.y=.22,t.beam(q,w,.025,.065,"#9cdeec")}s("Restaurant woodland lawn",[...l,[-40,-50],[-58,-39],[-59,2],[-107,9],[-133,10],...p.slice().reverse()],-.1,.18,bt.grass),s("Restaurant and wharf pedestrian plaza",[...l,[-39,-52],[-41,-43],[-60,-40],[-62,-17],[-72,-17],[-75,-22],[-103,-22],[-108,-36],[-99,-57],[-87,-68],...p.slice(0,26).reverse()],.09,.17,bt.cream),s("Theatre restaurant connecting walk",[[-77,-29],[-62,-36],[-57,-35],[-57,-19],[-66,-14],[-76,-19]],.1,.17,bt.cream);const g=new ee;g.name="Green crocodile restaurant",g.position.set(...ki.restaurant),g.scale.set(...ki.restaurantScale),i.add(g);const m=new Xt(g);m.box(0,.27,0,36.8,.35,38.8,"#c7c3a1"),m.box(0,.62,0,35.4,.06,37.4,"#d7d1b2"),m.box(0,.62,-18.7,36,7.9,.6,bt.green);for(const C of[-17.7,17.7])m.box(C,.62,0,.6,7.9,38,bt.green);m.box(-3.4,.62,18.7,29.2,7.9,.6,bt.green),m.box(16.6,.62,18.7,2.8,7.9,.6,bt.green),m.box(13.2,4.2,18.7,4,4.32,.6,bt.green);for(const C of[-10,0,10])for(const K of[-10,0,10]){m.cylinder(C,.68,K,.13,1.35,bt.gray),m.cylinder(C,2.03,K,1.2,.16,bt.roof);for(const F of[-1.65,1.65])m.box(C+F,.68,K,.6,.85,.6,bt.red),m.box(C+F,1.53,K-.3,.6,.6,.12,bt.red)}m.box(0,.63,-19.06,36,.72,.18,bt.red),m.box(-3.4,.63,19.06,29.2,.72,.18,bt.red),m.box(16.6,.63,19.06,2.8,.72,.18,bt.red);for(const C of[-18.06,18.06]){m.box(C,.63,0,.18,.72,38,bt.red);for(const K of[-18.7,-9.5,0,9.5,18.7])m.box(C,1.35,K,.2,7.15,.28,bt.darkGreen)}for(const C of[-17.7,-8.8,0,8.8,17.7])m.box(C,1.35,19.08,.28,7.15,.2,bt.darkGreen);n("Restaurant pale flat roof",new Jn(36.7,.42,38.7),bt.roof,0,8.64,0,g);for(const C of[-19.4,19.4])m.box(0,8.6,C,37.5,.95,.65,bt.red);for(const C of[-18.4,18.4])m.box(C,8.6,0,.65,.95,38.8,bt.red);m.box(0,8.87,0,35.7,.04,37.65,"#f5e4aa");function u(C,K,F){const q=new ee;q.name="Restaurant pointed arch window",q.position.set(C,2.45,K),q.rotation.y=F,g.add(q);const w=new qe;w.moveTo(-1.5,0),w.lineTo(1.5,0),w.quadraticCurveTo(1.05,1.6,0,2.8),w.quadraticCurveTo(-1.05,1.6,-1.5,0),n("Pale yellow pointed window surround",new We(w,{depth:.16,bevelEnabled:!1}),bt.roof,0,0,0,q),n("White pointed window glazing",new Ri(w),"#e3f1e5",0,.19,.17,q).scale.set(.76,.78,1);const j=new Xt(q);j.box(0,-.04,.05,3.3,.2,.38,bt.roof),j.finish()}for(const C of[-13.2,-5.8,1.6])u(C,19.13,0);for(const C of[-13,-5,3,11])u(18.13,C,Math.PI/2);for(const C of[-12,0,12])u(-18.13,C,-Math.PI/2);const E=new ee;E.name="Restaurant stepped green parapet",E.position.set(0,8.95,-18.8),g.add(E);const M=new Xt(E);for(let C=0;C<15;C++){const K=(C-7)*2.35,F=1.15+(7-Math.abs(C-7))*.38;M.box(K,0,0,2.38,F,.78,bt.green),M.box(K,F,0,2.42,.24,1,bt.red),C%2===0&&(n("Red parapet spike",new nn(.43,.92,4),bt.red,K,F+.68,0,E).rotation.y=Math.PI/4)}M.finish(),m.finish();const y=new ee;y.name="Crocodile chef entrance",y.position.set(13.2,.28,21.15),g.add(y);const L=new Xt(y);L.box(0,0,.4,8.2,.27,6.9,bt.white);for(let C=0;C<3;C++)L.box(0,.1+C*.18,3.8-C*.55,5.9,.18,1.2,bt.white);for(const C of[-2.72,2.72])L.box(C,.27,0,1.45,3.4,3.1,bt.white),L.box(C,3.67,0,1.65,1.6,3.3,bt.green);L.box(0,3.65,0,6.9,1.05,3.3,bt.white),L.box(0,4.7,-.3,6.45,3.4,3.2,bt.green),L.box(0,5.15,2,7.7,1.6,4.6,bt.darkGreen),L.box(0,5.72,2.1,7.9,1.4,4.8,bt.green),L.box(0,7.12,1.9,6.95,.52,4.35,bt.lime);for(const C of[-2.45,2.45])L.box(C,7.45,3.12,1.2,.62,1.1,bt.green),L.box(C,7.91,3.26,.39,.18,.35,bt.darkGreen),L.box(C*.88,7.8,-.15,2.35,2.95,2.6,bt.green),n("Chef white eye",new Ke(1.12,24,16),bt.white,C*.7,9.07,1.3,y).scale.set(.85,1.05,.5),n("Chef eye pupil",new Ke(.48,16,10),"#233a2d",C*.7+.1,9.12,1.82,y).scale.set(.7,1,.32),n("Chef eye highlight",new Ke(.14,10,8),bt.white,C*.7+.19,9.29,1.97,y);L.box(0,5.5,4.43,6.6,.17,.12,"#255d36");for(const C of[-2.8,2.8])L.box(C,5.25,4.4,.35,.47,.25,bt.white);for(const C of[-3.9,3.9])L.beam(ae(C*.7,5.65,-.2),ae(C*1.24,4.7,1.15),1.2,1.2,bt.green),L.box(C*1.24,3.85,1.15,1.7,1.45,1.6,bt.green);L.box(0,4.9,1.5,1.35,.5,.2,bt.red),L.box(-.75,4.82,1.5,.35,.9,.2,bt.red),L.box(.75,4.82,1.5,.35,.9,.2,bt.red),L.cylinder(0,10.15,-.38,2.9,.55,bt.white),L.cylinder(0,10.7,-.38,3,3.35,"#e1e4da");for(let C=0;C<18;C++){const K=C*Math.PI/9;L.cylinder(Math.sin(K)*2.86,10.85,-.38+Math.cos(K)*2.86,.25,3.15,bt.white)}L.cylinder(0,13.92,-.38,3.12,.46,bt.white),L.cylinder(0,14.38,-.38,2.86,.18,bt.white);for(const C of[-1,1]){const K=L.at(C*5.25,0,1.55,C*.12);if(K.box(0,.27,0,1.8,1.05,1.8,bt.green),K.cylinder(0,1.32,0,.31,5.45,"#a67b3d"),K.box(0,6.77,0,.43,1.45,.32,"#d7ddd7"),C<0){K.box(0,8.05,0,2.45,.8,.35,bt.white);for(const F of[-1,-.33,.33,1])K.beam(ae(F,8.4,0),ae(F*1.2,10.5,0),.29,.35,bt.white)}else{K.box(0,8.05,0,2.35,3.55,.35,bt.white);for(const F of[-.65,0,.65])K.box(F,8.75,.181,.24,2.1,.025,"#abb8af")}}L.finish(),r("Restaurant entrance lettering","餐 厅",3.5,.9,0,4.17,1.72,y,bt.darkGreen);const S=new ee;S.name="Three canopy river boat station",S.position.set(...ki.wharf),S.rotation.y=ki.wharfYaw,S.scale.set(...ki.wharfScale),i.add(S);const R=new Xt(S);R.box(0,.27,0,22.5,.2,19.6,"#d5d8bb"),R.box(0,.47,0,21.9,.04,19,bt.cream);const P=[{name:"Green wharf canopy",x:1.8,z:-4.6,width:20,depth:9.7,y:6.2,edge:bt.green,fill:"#b9dc9c"},{name:"Orange wharf canopy",x:-1.3,z:-.7,width:22,depth:10.8,y:6.7,edge:bt.orange,fill:"#f5d39d"},{name:"Blue wharf canopy",x:2,z:4.2,width:19.5,depth:9.7,y:7.2,edge:bt.blue,fill:bt.sky}];for(const C of P){const K=new ee;K.name=C.name,K.position.set(C.x,0,C.z),S.add(K);const F=new Xt(K);for(const q of[-C.width/2+.55,C.width/2-.55])for(const w of[-C.depth/2+.55,C.depth/2-.55])F.box(q,.51,w,.31,C.y-.51,.31,"#d3d8c9"),F.box(q,.51,w,.58,.25,.58,bt.gray);F.box(0,C.y,0,C.width,.32,C.depth,C.edge),F.box(0,C.y+.32,0,C.width-.48,.07,C.depth-.48,C.fill);for(const q of[-C.width/2+.1,C.width/2-.1])F.box(q,C.y+.32,0,.2,.26,C.depth,C.edge);for(const q of[-C.depth/2+.1,C.depth/2-.1])F.box(0,C.y+.32,q,C.width,.26,.2,C.edge);if(C.edge===bt.blue){for(let q=0;q<19;q++)for(const w of[-C.depth/2,C.depth/2])F.cylinder(-9+q,7.52,w,.28,.22,bt.blue);for(let q=1;q<9;q++)for(const w of[-C.width/2,C.width/2])F.cylinder(w,7.52,-4.85+q,.28,.22,bt.blue)}F.finish()}const v=R.at(0,0,-1.2);for(const C of[-4.1,4.1])v.box(C,.51,10.7,.78,7.7,.78,bt.red);v.box(0,7.68,10.7,10.2,.57,1.2,bt.orange),v.box(0,8.25,10.25,10.8,.23,3.4,bt.orange);for(let C=0;C<15;C++)v.box(-4.95+C*.71,8.48,10.25,.36,.21,3.4,"#f8bb50");v.box(0,6.34,10.75,7.5,1.12,.14,bt.white),r("River boat station sign","乐高乐园游船",7.1,.83,0,6.9,9.65,S);for(let C=0;C<4;C++){const K=6.5-C*3;for(let F=0;F<7;F++){const q=-7+F*2.2;R.cylinder(q,.51,K,.07,1.36,bt.blue)}for(const F of[1.17,1.86])R.beam(ae(-7,F,K),ae(6.2,F,K),.09,.09,bt.blue);if(C<3){const F=C%2?-7:6.2;for(const q of[1.17,1.86])R.beam(ae(F,q,K),ae(F,q,K-3),.09,.09,bt.blue)}}R.box(0,.4,-10.4,19,.19,2.4,"#c0af83");for(let C=0;C<30;C++)R.box(-9+C*.62,.6,-10.4,.065,.035,2.4,"#e1d4b0");for(const C of[-8.7,8.7])R.cylinder(C,.15,-11.35,.18,1.6,bt.white),R.cylinder(C,1.75,-11.35,.24,.17,bt.blue);for(const[C,K]of[[-4,4],[-2,4],[2,1],[3,-2],[-4,-4],[1,-4]])o(R,C,.52,K,[bt.red,bt.orange,bt.white][Math.abs(C)%3]);R.finish();const b=new ee;b.name="Colorful wharf sculpture",b.position.set(-77,.27,-70.5),b.rotation.y=-.08,b.scale.setScalar(.82),i.add(b);const N=new Xt(b);N.box(0,0,0,5.2,.28,4.3,bt.green);for(const[C,K,F,q,w,U]of[[0,.28,0,2,1,bt.blue],[-1,1.3,0,1,1,bt.pink],[1,2,0,1,1,bt.yellow],[0,3.2,0,1,1,bt.lime],[.4,4.4,0,1,1,bt.orange]])N.brick(C,K,F,q,w,U,1.15);N.cylinder(0,5.55,0,.7,.6,bt.yellow),N.cylinder(0,6.15,0,.5,.45,bt.red);for(const C of[-1,1])N.beam(ae(C,3.7,0),ae(C*3.3,4.9,0),.42,.48,C<0?bt.blue:bt.green),N.box(C*3.3,4.75,0,.5,2,.5,C<0?bt.red:bt.orange),N.cylinder(C*3.3,6.75,0,.43,.35,bt.yellow);const k=n("Sculpture toy wheel",new Yn(.94,.22,8,24),bt.blue,0,1.75,1.16,b);k.rotation.z=.3;const H=new qe;H.moveTo(-4.8,0),H.lineTo(4.8,0),H.lineTo(4.8,2),H.quadraticCurveTo(0,3.65,-4.8,2),H.closePath(),n("Curved riverside sign",new We(H,{depth:.2,bevelEnabled:!1}),bt.white,0,7.3,-.5,b),["奇","趣","积","木","城"].forEach((C,K)=>r("Colorful park sign letter",C,1.4,1.8,(K-2)*1.65,8.65,-.27,b,[bt.green,bt.purple,bt.blue,bt.red,bt.aqua][K]));for(const C of[-3.5,3.5])N.box(C,0,-.55,.19,7.8,.19,bt.gray);N.finish();const $=new ye([ae(-124,0,5),ae(-109,0,-14),ae(-103.5,0,-36),ae(-99,0,-53),ae(-87,0,-64),ae(-77,0,-63),ae(-78,0,-55.5),ae(-73,0,-51.4),ae(-67,0,-51.4),ae(-60,0,-49),ae(-53,0,-46)]);function ot(C,K,F,q){const w=[];for(const j of[-1,1])for(let ut=0;ut<=120;ut++){const St=j<0?ut/120:1-ut/120,O=$.getPointAt(St),T=$.getTangentAt(St);w.push([O.x+T.z*K/2*j,O.z-T.x*K/2*j])}const U=s(C,w,F,.055,q);U.userData.width=K,U.userData.centerline=Array.from({length:121},(j,ut)=>$.getPointAt(ut/120).toArray())}ot("Restaurant road sidewalks",10.5,.19,bt.cream),ot("Curving road behind restaurant",8,.25,"#bdbba8");const dt=Math.ceil($.getLength()/2.4);for(let C=0;C<dt;C++){const K=C/dt,F=$.getPointAt(K),q=$.getPointAt(Math.min(1,K+.4/dt));F.y=q.y=.312,t.beam(F,q,.04,.12,bt.white)}function it(C,K,F){const q=new ee;q.name="Orange garden gateway pillar",q.position.set(C,.27,K),q.rotation.y=F,i.add(q);const w=new Xt(q);w.box(0,0,0,3.8,.38,3.8,"#aaa5ad"),w.box(0,.38,0,3.3,.5,3.3,"#b9b3bd"),w.box(0,.88,0,2.55,8.8,2.55,bt.orange),w.box(0,9.68,0,2.9,.34,2.9,bt.green),n("Green gateway pyramid cap",new nn(2.2,1.05,4),bt.green,0,10.48,0,q).rotation.y=Math.PI/4,w.cylinder(0,11,0,.43,.46,bt.green);for(const U of[0,Math.PI/2,Math.PI]){const j=w.at(0,0,0,U);j.box(0,5.7,1.295,.7,1.2,.06,"#273a28"),j.box(0,7,1.295,.72,.7,.06,"#273a28"),j.beam(ae(-.36,6.5,1.3),ae(-.83,7.02,1.3),.23,.07,"#273a28"),j.beam(ae(.36,6.5,1.3),ae(.8,6.1,1.3),.23,.07,"#273a28"),j.box(-.28,4.55,1.3,.27,1.15,.07,"#273a28"),j.box(.28,4.55,1.3,.27,1.15,.07,"#273a28");for(const[ut,St]of[[-.65,2.6],[.72,3.1],[-.8,8.3]])j.box(ut,St,1.3,.33,.42,.07,bt.darkGreen)}w.finish()}it(-87,-70,-.08),it(-87,-58,-.08);for(const C of[-70,-58]){t.box(-91.2,.27,C,5.2,.55,2.3,"#afaab5"),t.box(-91.2,1.8,C,4.8,2.3,.18,bt.white);for(const F of[-1.8,1.8])t.box(-91.2+F,.82,C,.14,1,.14,bt.gray);r("Gateway welcome board","LEGOLAND",4.4,1.5,-91.2,3,C+.12)}function Mt(C,K,F=0){const q=t.at(C,.28,K,F);for(const w of[-3.7,3.7])for(const U of[-1,1])q.box(w,0,U,.15,3.1,.15,bt.white);q.box(0,3.1,0,8.1,.17,2.9,bt.white);for(let w=0;w<4;w++)q.box((w-1.5)*1.95,3.27,0,1.84,.07,2.6,[bt.aqua,bt.pink,bt.purple,bt.aqua][w]);q.box(0,.25,.7,6.8,.5,.65,"#c9cbb5")}Mt(-60,-37,Math.PI/2),Mt(-42,-57,-.18),Mt(-72,-16,Math.PI/2-.15);for(let C=0;C<c.length;C+=8){const{point:K,outward:F}=c[C];if(K.z<-67||K.x<-43)continue;const q=K.clone().addScaledVector(F,3);for(let w=0;w<3;w++)(C+w)%4!==0&&t.box(q.x+F.x*w*1.1,.27,q.z+F.z*w*1.1,1.04,.025,1.04,[bt.aqua,"#dce599",bt.pink,bt.purple][(C+w)%4])}for(let C=0;C<17;C++){const K=-73+C*2.1,F=-48+C%3*1.1;if(!(K<-48))for(let q=0;q<3;q++)(C+q)%4&&t.box(K,.28,F+q*1.05,1,.025,1,[bt.aqua,bt.pink,"#e4e8a6"][C%3])}for(const[C,K]of[[-65,-20],[-61.5,-30],[-74,-47],[-41,-50],[-47,-43],[-83,-55.5],[-97,-48],[-101,-26],[-94,-19],[-111,-30],[-121,-10]])t.cylinder(C,.28,K,.12,5.7,bt.white),t.cylinder(C,5.98,K,.37,.2,bt.white),n("White garden globe lamp",new Ke(.4,12,8),"#fff8c9",C,6.37,K);const At=[];function z(C,K,F=1,q=!1){if(t.at(C,.12,K,0,F).cylinder(0,0,0,.17,2.7,"#aaa070"),q)for(let U=0;U<3;U++)n("Restaurant garden cypress",new nn((1.45-U*.28)*F,3.6*F,9),U%2?"#68a945":"#78b84a",C,(3+U*.9)*F,K);else for(const[U,j,ut,St]of[[0,3.7,0,1.9],[-1,3.6,.2,1.25],[.8,4.5,.1,1.3],[.1,5,-.2,1.25]])At.push({matrix:new ge().compose(ae(C+U*F,j*F,K+ut*F),new Tn,ae(St*F,St*F*1.12,St*F)),color:j>4?"#81b94a":"#67a544"})}for(let C=0;C<4;C++)for(let K=0;K<8;K++){const F=-103+K*4.5+C%2*1.1,q=-14+C*4.7;F>-73&&q<-4||z(F,q,.85+(K*7+C*3)%5*.1,(K+C)%5===0)}for(const[C,K,F,q]of[[-101,-20,.9,1],[-96,-19,1.05,0],[-87,-18,1.1,0],[-79,-17,.8,1],[-69,-13,.85,0],[-69,-71,.7,1],[-81,-74,.8,1],[-84,-73,.8,0],[-111,-19,.8,1],[-108,-6,1,0],[-119,1,1,0]])z(C,K,F,!!q);const W=new jn(1,1);for(const C of["#81b94a","#67a544"]){const K=At.filter(q=>q.color===C),F=new io(W,new _n({color:C,roughness:.8}),K.length);K.forEach((q,w)=>F.setMatrixAt(w,q.matrix)),F.name="Restaurant woodland foliage",F.castShadow=!0,F.receiveShadow=!0,i.add(F)}for(const[C,K,F]of[[0,-69,-18],[1,-67,-19],[2,-64,-39],[3,-68,-48],[4,-56,-47],[5,-58,-51],[6,-55,-50],[7,-48,-48],[8,-88,-64],[9,-90,-64],[10,-100,-42],[11,-43,-46],[12,-79,-23],[13,-78,-22],[14,-74,-62],[15,-45,-57]])o(t,K,.28,F,[bt.red,bt.white,bt.blue,bt.orange][C%4],C*.8);return t.finish(),{world:i,update:C=>{}}}const Dt=(i=0,t=0,e=0)=>new V(i,t,e),Z={cream:"#fff0d2",white:"#f5f4e7",red:"#dc4330",roof:"#cf3625",blue:"#167dbb",navy:"#205689",aqua:"#90d1d7",yellow:"#f5d04d",orange:"#eeb342",green:"#70aa4a",grass:"#9dc352",gray:"#c6c5b4",road:"#bdbbad",asphalt:"#42474b",black:"#253039",pink:"#d67dbd"},en={origin:[-143,.55,-59],yaw:Math.PI/2,scale:.86,center:[-129,4,-57],coast:[-138,3,-44],driving:[-143,3,-89],rescue:[-188,5,-32]};function y3(){const i=new ee;i.name="LEGO City district",i.position.set(...en.origin),i.rotation.y=en.yaw,i.scale.set(en.scale,1,en.scale);const t=new Xt(i),e=new Map,n=[];function s(_,B,J,ht=0,et=0,at=0,Tt=i){e.has(J)||e.set(J,new _n({color:J,roughness:.43}));const Pt=new fe(B,e.get(J));return Pt.name=_,Pt.position.set(ht,et,at),Pt.castShadow=!0,Pt.receiveShadow=!0,Tt.add(Pt),Pt}function r(_,B,J,ht,et,at=i,Tt=[]){const Pt=new qe;B.forEach(([jt,se],ve)=>ve?Pt.lineTo(jt,-se):Pt.moveTo(jt,-se)),Pt.closePath();for(const jt of Tt){const se=new or;jt.forEach(([ve,Xe],Ae)=>Ae?se.lineTo(ve,-Xe):se.moveTo(ve,-Xe)),se.closePath(),Pt.holes.push(se)}const qt=new We(Pt,{depth:ht,bevelEnabled:!1});return qt.rotateX(-Math.PI/2),s(_,qt,et,0,J,0,at)}function o(_,B,J,ht=0){const et=new ee;return et.name=_,et.position.set(B,0,J),et.rotation.y=ht,i.add(et),et}function a(_,B,J,ht,et,at,Tt,Pt=i,qt=Z.navy,jt="transparent"){const se=document.createElement("canvas");se.width=1024,se.height=Math.round(1024*ht/J);const ve=se.getContext("2d");jt!=="transparent"&&(ve.fillStyle=jt,ve.fillRect(0,0,se.width,se.height)),ve.fillStyle=qt,ve.textAlign="center",ve.textBaseline="middle",ve.font=`900 ${se.height*.75}px "PingFang SC", Arial, sans-serif`,ve.fillText(B,512,se.height*.53,980);const Xe=new Ai(se);Xe.colorSpace=ze;const Ae=new fe(new On(J,ht),new gn({map:Xe,transparent:!0,side:De,toneMapped:!1}));return Ae.name=_,Ae.position.set(et,at,Tt),Pt.add(Ae),Ae}function c(_,B,J,ht,et,at=i,Tt=200){const Pt=[];for(const qt of[-1,1])for(let jt=0;jt<=Tt;jt++){const se=qt<0?jt/Tt:1-jt/Tt,ve=B.getPointAt(se),Xe=B.getTangentAt(se);Pt.push([ve.x+Xe.z*J/2*qt,ve.z-Xe.x*J/2*qt])}return r(_,Pt,ht,.045,et,at)}function l(_,B,J,ht,et,at=0,Tt=.38){const Pt=_.at(B,J,ht,at,Tt);for(const qt of[-.34,.34])Pt.box(qt,0,0,.58,1.15,.75,Z.navy);Pt.box(0,1.15,0,1.4,1.3,.85,et),Pt.cylinder(0,2.45,0,.5,.85,Z.yellow);for(const qt of[-.9,.9])Pt.box(qt,1.25,.1,.4,1,.48,et)}function h(_,B,J,ht,et=1.8,at=2.25){_.box(B,J,ht,et+.3,at+.3,.18,Z.white),_.box(B,J+.14,ht+.105,et,at,.045,"#80b6c5"),_.box(B,J+.14,ht+.14,.1,at,.035,Z.white),_.box(B,J+at*.55,ht+.14,et,.1,.04,Z.white)}function f(_,B,J=0){const ht=t.at(_,.3,B,J);for(const et of[-1.9,1.9])for(const at of[-.85,.85])ht.box(et,0,at,.13,2.45,.13,Z.white);ht.box(0,2.45,0,4.4,.16,2.2,Z.white),ht.box(0,2.61,0,4,.07,1.9,"#666e73"),ht.box(0,.2,.45,3.7,.5,.6,Z.gray)}function p(_,B){t.cylinder(_,.28,B,.1,5.1,Z.white),s("City globe lamp",new Ke(.33,10,8),"#fff7c7",_,5.65,B)}const d=[];function x(_,B,J=1,ht=!1,et=.2){if(t.at(_,et,B,0,J).cylinder(0,0,0,.17,2.65,"#a59564"),ht)for(let at=0;at<3;at++)s("City cypress",new nn((1.4-at*.3)*J,3.5*J,8),Z.green,_,et+(2.8+at*.9)*J,B);else for(const[at,Tt,Pt,qt]of[[0,3.8,0,1.85],[-.8,3.7,.3,1.2],[.8,4.1,0,1.2],[.1,5,-.1,1.2]])d.push({matrix:new ge().compose(Dt(_+at*J,et+Tt*J,B+Pt*J),new Tn,Dt(qt*J,qt*J*1.12,qt*J)),color:Tt>4?"#8cbd50":"#71a943"})}function g(_,B){const J=t.at(_,.3,B);J.cylinder(0,0,0,.32,1.35,Z.red),J.cylinder(0,1.35,0,.42,.22,Z.red),J.box(0,.65,0,1.2,.4,.35,Z.red)}function m(_,B,J,ht=1,et=!1){const at=new ee;at.name=_,at.scale.setScalar(ht),J.add(at);const Tt=new Xt(at);Tt.box(0,.3,0,1.8,.35,3.1,Z.black),Tt.box(0,.65,0,1.95,.65,3.25,B),Tt.box(0,1.3,1,1.9,.25,1.2,B),Tt.box(0,1.32,-.4,1.8,.62,.24,B),Tt.box(0,1.3,-1.3,1.9,.3,.5,B);for(const Pt of[-.99,.99])for(const qt of[-.95,1.05]){const jt=s("City vehicle wheel",new we(.37,.37,.22,12),Z.black,Pt,.47,qt,at);jt.rotation.z=Math.PI/2;const se=s("City wheel hub",new we(.18,.18,.235,12),Z.gray,Pt,.47,qt,at);se.rotation.z=Math.PI/2}if(Tt.box(0,.92,1.65,1.7,.22,.09,Z.white),Tt.box(0,1.2,.7,1.6,.75,.08,Z.aqua),l(Tt,0,.85,-.35,Z.blue,0,.37),et){Tt.box(0,1.9,-.25,1.65,.2,2.3,Z.white);for(const Pt of[-.7,.7])Tt.box(Pt,2.1,-.25,.12,.17,2.8,Z.gray);for(let Pt=0;Pt<7;Pt++)Tt.box(0,2.12,-1.4+Pt*.4,1.4,.12,.11,Z.gray);Tt.box(0,2.18,1.1,1.4,.25,.4,Z.blue)}return Tt.finish(),at}const u=[[-45,-29],[-27,-29],[-17,-22],[-8,-24],[2,-31],[13,-28],[18,-18],[17,-4],[18,12],[19,30],[10,36],[-31,36],[-45,29],[-49,12],[-49,-13]];r("City district lawn",[[-94,-83],[57,-85],[100,-65],[100,0],[86,41],[58,44],[45,36],[14,39],[-10,48],[-53,50],[-88,30],[-98,-7]],-.08,.18,Z.grass),r("City pedestrian precinct",[[-88,-73],[-50,-77],[55,-76],[94,-55],[93,-7],[80,35],[55,38],[49,19],[26,26],[12,33],[5,40],[-34,47],[-82,30],[-90,-3]],.11,.16,Z.cream,i,[u]);const E=new ye([Dt(-63,0,35),Dt(-58,0,19),Dt(-57,0,-10),Dt(-51.5,0,-24),Dt(-43,0,-34),Dt(-21,0,-34),Dt(9,0,-35),Dt(23,0,-43),Dt(40,0,-46),Dt(58,0,-45)]);c("City broad boulevard",E,9.3,.285,Z.road);const M=new ye([Dt(-63,0,35),Dt(-50,0,42),Dt(-26,0,44),Dt(-12,0,44),Dt(-4,0,43)],!1,"catmullrom",.15);c("Coast guard south boulevard",M,9.3,.285,Z.road);for(const _ of[E,M]){const B=Math.ceil(_.getLength()/2.5);for(let J=0;J<B;J++){const ht=_.getPointAt(J/B),et=_.getPointAt(Math.min(1,(J+.42)/B));ht.y=et.y=.342,t.beam(ht,et,.035,.1,Z.white)}}r("Coast guard lagoon coping",u.map(([_,B])=>[_*1.025,B*1.025]),.27,.15,Z.white,i,[u]);const y=r("Coast guard academy lagoon",u,.29,.035,"#33b6de");y.material=new so({color:"#33b6de",roughness:.24,clearcoat:.4});const L=new ye([Dt(8,0,33),Dt(10,0,39),Dt(10,0,45),Dt(9,0,49)]),S=_=>.325-.14*qn.smoothstep(_,.6,1);function R(_,B,J,ht){const et=[],at=[];for(let qt=0;qt<=100;qt++){const jt=qt/100,se=L.getPointAt(jt),ve=L.getTangentAt(jt);for(const Xe of[-1,1])et.push(se.x+ve.z*B/2*Xe,S(jt)+J,se.z-ve.x*B/2*Xe);qt<100&&at.push(qt*2,qt*2+2,qt*2+1,qt*2+1,qt*2+2,qt*2+3)}const Tt=new Ce;Tt.setAttribute("position",new re(et,3)),Tt.setIndex(at),Tt.computeVertexNormals();const Pt=s(_,Tt,ht);return Pt.material.side=De,Pt}R("City connecting riverbank",11,-.07,Z.green);const P=R("City lagoon outlet",9,0,"#33b6de");P.material=y.material;for(let _=0;_<3;_++){const B=.68+_*.055,J=L.getPointAt(B),ht=L.getTangentAt(B),et=Dt(ht.z,0,-ht.x),at=J.clone().addScaledVector(et,-3.8),Tt=J.clone().addScaledVector(et,3.8);at.y=Tt.y=S(B)+.035,t.beam(at,Tt,.085,.25,Z.white);for(let Pt=0;Pt<12;Pt++){const qt=J.clone().addScaledVector(et,-3.65+Pt*.66).addScaledVector(ht,.55),jt=s("City cascade foam",new Ke(.23,8,6),"#daf8f4",qt.x,S(B)+.02,qt.z);jt.scale.set(1,.2,1.7),jt.castShadow=!1}}const v=(_,B)=>Dt((en.origin[2]-B)/en.scale,.31,(_-en.origin[0])/en.scale),b=new ye([v(-106.02,-55.56),v(-101,-54),v(-99,-53)],!1,"catmullrom",.12),N=[],k=[];for(let _=0;_<=80;_++){const B=_/80,J=b.getPointAt(B),ht=b.getTangentAt(B),et=Dt(ht.z,0,-ht.x).normalize();for(const at of[-1,1]){const Tt=J.clone().addScaledVector(et,4/en.scale*at);N.push(Tt.x,Tt.y,Tt.z)}if(_<80&&k.push(_*2,_*2+2,_*2+1,_*2+1,_*2+2,_*2+3),_<80){const at=b.getPointAt((_+1)/80),Tt=b.getTangentAt((_+1)/80),Pt=Dt(Tt.z,0,-Tt.x).normalize();for(const qt of[-1,1]){const jt=J.clone().addScaledVector(et,4.15/en.scale*qt),se=at.clone().addScaledVector(Pt,4.15/en.scale*qt);t.beam(jt,se,.18,.34,Z.white)}}if(_%5===0&&_<79){const at=J.clone(),Tt=b.getPointAt((_+2)/80);at.y+=.018,Tt.y+=.018,t.beam(at,Tt,.035,.1,Z.white)}}const H=new Ce;H.setAttribute("position",new re(N,3)),H.setIndex(k),H.computeVertexNormals();const rt=s("City gateway connecting road",H,Z.road);rt.material.side=De,rt.userData.width=8,rt.userData.centerline=Array.from({length:81},(_,B)=>b.getPointAt(B/80).toArray());const $=o("Coast guard academy station",-17,6),ot=new Xt($);ot.box(0,.4,0,22,.3,9.8,Z.orange);for(const _ of[-9.6,-3.2,3.2,9.6])for(const B of[-4.1,4.1])ot.box(_,.7,B,.25,5.1,.25,Z.orange);for(let _=0;_<3;_++){const B=(_-1)*3.3;ot.box(0,5.9+Math.abs(_-1)*.3,B,23,.26,3.1,Z.orange),ot.box(0,6.16+Math.abs(_-1)*.3,B,22.5,.08,2.65,"#eaf0d3"),ot.box(0,5.6,B,22,.15,.15,Z.blue)}for(const _ of[-3.9,3.9]){ot.box(0,.75,_,20,.15,.18,Z.blue);for(let B=0;B<12;B++)ot.box(-9+B*1.65,.9,_,.08,1,.08,Z.blue);ot.box(0,1.9,_,20,.08,.08,Z.blue)}a("Coast guard academy sign","海岸警卫学院",14,1.15,0,4.45,4.3,$,Z.navy,Z.white),ot.finish();for(const _ of[-1,1]){const B=6+_*18;r("Orange branching lagoon jetty",[[-33,B-1.8],[-25,B-1.8],[-23,B-6],[-20,B-6],[-19,B-1.8],[-7,B-1.8],[-5,B-5],[-2,B-5],[-1,B+1],[-5,B+3],[-18,B+2.7],[-20,B+7],[-23,B+7],[-25,B+2.7],[-33,B+2.7],[-36,B+6],[-38,B+5],[-37,B-4],[-34,B-4]],.35,.5,Z.orange);for(const J of[-34,-22,-5])t.cylinder(J,.05,B,.18,.65,"#b48d4d"),x(J,B,.78,!1,.9);t.box(-17,.4,6+_*10,2.1,.18,12,Z.white)}t.box(-39,.34,6,22,.13,2.4,Z.white);const dt=o("Coast guard red boathouse",-20,-27),it=new Xt(dt);it.box(0,.36,0,7.5,3.9,4.6,Z.red),it.box(0,4.26,0,8.1,.35,5.2,Z.black),it.box(0,4.61,0,.6,1.1,.6,Z.gray);for(const _ of[-3.4,3.4])it.box(_,4.61,0,.18,.8,.18,Z.red);for(let _=0;_<14;_++)it.box(-3.5+_*.52,.4,2.34,.27,.45,.1,_%2?Z.white:Z.black);it.finish(),r("Marine training peninsula",[[8,-31],[17,-29],[19,-19],[18,0],[19,19],[10,22],[5,10],[8,0],[4,-7]],.24,.28,Z.white),r("Marine training blue apron",[[9,-29],[15,-27],[17,-18],[16,0],[17,17],[11,19],[8,10],[11,0],[7,-7]],.52,.04,"#a1d9e9");const Mt=o("Coast guard red white lighthouse",-27,-26),At=new Xt(Mt);At.cylinder(0,.28,0,1.55,.18,Z.white);for(let _=0;_<5;_++)At.cylinder(0,.45+_*1.1,0,1.15,1.1,_%2?Z.white:Z.red);At.cylinder(0,5.95,0,1.35,.25,Z.white),At.cylinder(0,6.2,0,.8,1.15,Z.yellow),At.cylinder(0,7.35,0,1.15,.23,Z.white),At.cylinder(0,7.58,0,.12,1,Z.white),At.finish();const z=o("Coast guard lookout and slide",13.5,15,-Math.PI/2),W=new Xt(z);for(const _ of[-2,2])for(const B of[-1.8,1.8])W.box(_,.56,B,.22,4.7,.22,Z.navy);W.box(0,5.15,0,5,.25,4.6,Z.white),W.box(0,5.4,0,3.6,2.3,3.4,Z.white);for(const _ of[-1.4,0,1.4])W.box(_,5.75,1.75,1.1,1.3,.08,Z.aqua);W.box(0,7.7,0,4.3,.23,4,Z.blue),W.cylinder(0,7.93,0,.11,1.4,Z.gray),W.box(.6,8.75,0,1.2,.5,.08,Z.yellow);for(let _=0;_<8;_++)W.box(-2.6,.7+_*.55,-2.7+_*.56,1.25,.18,.8,Z.gray);const C=new ye([Dt(2.1,5.3,0),Dt(3.5,4.5,1),Dt(3.9,2,3.3),Dt(2,1,4.6)]);s("Blue coast guard slide",new En(C,24,.5,12,!1),Z.blue,0,0,0,z),W.beam(Dt(-2,6,0),Dt(-4.3,6.6,1.2),.4,.4,Z.yellow),W.finish();function K(_,B){const J=o("Coast guard training ship",_,B),ht=new Xt(J);r("Training ship white hull",[[-2.8,-4],[2.8,-4],[3,2.5],[0,5],[-3,2.5]],.65,1.1,Z.white,J),r("Training ship blue hull stripe",[[-2.85,-4],[2.85,-4],[3.05,2.5],[0,5],[-3.05,2.5]],1.25,.25,Z.blue,J),ht.box(0,1.75,-.8,4.8,.22,5.3,Z.white),ht.box(0,1.97,-1,3.2,2.3,2.6,Z.white),ht.box(0,2.5,.34,2.8,1.15,.08,Z.aqua),ht.box(0,4.27,-1,3.7,.2,3.1,Z.blue);for(const at of[-1,1])ht.box(at*2.5,1.9,-2,.1,1.1,3,Z.white);ht.box(1.7,2,-2.4,.3,4.5,.3,Z.red),ht.beam(Dt(1.7,6.5,-2.4),Dt(-1.8,6.5,1),.25,.25,Z.gray),ht.box(-1.8,4.6,1,.1,1.9,.1,Z.gray);const et=new ye([Dt(2,3.3,1),Dt(4,2.8,2),Dt(3.5,1,3.5)]);s("Yellow rescue ship tube",new En(et,16,.4,10,!1),Z.yellow,0,0,0,J),ht.finish()}K(13,-3);const F=o("Yellow coast guard pump house",11,-22,-Math.PI/2),q=new Xt(F);q.box(0,.56,0,4.5,4,4.5,Z.white),q.box(0,4.56,0,5,.3,4.8,Z.yellow);for(const _ of[-1.3,1.3])q.box(_,1,2.3,.65,3.4,.1,Z.blue);for(const _ of[-1.2,1.2])q.cylinder(_,4.86,0,.45,1.15,Z.gray);for(const _ of[-1,1]){const B=new ye([Dt(_*1.2,3.8,2.3),Dt(_*1.5,2.2,3),Dt(_*2.4,1,4)]);s("Yellow pump tube",new En(B,12,.38,10,!1),Z.yellow,0,0,0,F)}q.finish();const w=[[-39,-23,.65],[-8,-21,-.25],[-31,33,2.5],[5,29,-1.1]],U=[];for(let _=0;_<4;_++){const B=o("City lagoon motorboat",0,0);U.push(B);const J=new Xt(B),ht=_%2?Z.yellow:Z.red;r("City motorboat hull",[[-1.25,-1.8],[1.25,-1.8],[1.5,.7],[.8,2],[0,2.6],[-.8,2],[-1.5,.7]],0,.42,Z.white,B),r("City motorboat colored deck",[[-1.2,-1.7],[1.2,-1.7],[1.42,.7],[0,2.45],[-1.42,.7]],.42,.4,ht,B),J.box(0,.82,-.35,1.8,.18,1.4,Z.navy);for(const et of[-.47,.47])l(J,et,.84,-.35,et>0?Z.blue:Z.red,0,.3);J.box(0,.84,.75,1.8,.65,.07,Z.aqua),J.finish()}n.push(_=>U.forEach((B,J)=>{const[ht,et,at]=w[J];B.position.set(ht+Math.sin(_*3e-4+J)*.25,.34+Math.sin(_*.002+J)*.025,et+Math.cos(_*3e-4+J)*.2),B.rotation.y=at+Math.sin(_*4e-4+J)*.04}));const j=o("LEGO City driving school",35,0),ut=new Xt(j);r("Driving school green island",[[-17,-30],[10,-31],[17,-25],[18,24],[12,32],[-13,31],[-19,23],[-18,-22]],.29,.2,Z.grass,j);const St=new ye([Dt(-13,0,-25),Dt(8,0,-25),Dt(12,0,-21),Dt(12,0,24),Dt(7,0,27),Dt(-12,0,25),Dt(-14,0,18),Dt(-14,0,-20)],!0,"catmullrom",.12);c("Driving school outer road",St,4.2,.5,Z.asphalt,j);const O=[new ye([Dt(-13,0,-6),Dt(0,0,-6),Dt(12,0,-6)]),new ye([Dt(-13,0,11),Dt(0,0,11),Dt(12,0,11)]),new ye([Dt(-5,0,-25),Dt(-5,0,-18),Dt(2,0,-15),Dt(3,0,-6)]),new ye([Dt(3,0,-6),Dt(2,0,0),Dt(0,0,6)]),new ye([Dt(0,0,16),Dt(0,0,27)])];O.forEach(_=>c("Driving school cross street",_,4.2,.501,Z.asphalt,j)),s("Driving school roundabout",new we(6.1,6.1,.07,64),Z.asphalt,0,.56,11,j),s("Driving school roundabout grass",new we(3,3,.1,48),Z.grass,0,.66,11,j);for(const _ of[St,...O]){const B=Math.ceil(_.getLength()/.95);for(let J=0;J<B;J++){const ht=_.getPointAt(J/B);if(Math.hypot(ht.x,ht.z-11)<6.3)continue;const et=_.getPointAt(Math.min(1,(J+.43)/B));ht.y=et.y=.565,ut.beam(ht,et,.025,.07,"#e7d68d")}}for(let _=0;_<32;_++){const B=_*Math.PI/16,J=B+.12;ut.beam(Dt(Math.sin(B)*4.55,.605,11+Math.cos(B)*4.55),Dt(Math.sin(J)*4.55,.605,11+Math.cos(J)*4.55),.02,.065,Z.yellow)}for(const[_,B,J]of[[12,-13,0],[-14,-10,0],[12,19,0],[-7,-6,Math.PI/2]]){const ht=ut.at(_,.57,B,J);for(let et=0;et<6;et++)ht.box(0,.01,(et-2.5)*.45,3.8,.025,.22,Z.white)}for(const[_,B]of[[-10,-16],[7,-20],[-8,1],[7,2],[-7,21],[7,20]])ut.box(_,.56,B,5.5,.02,6.8,"#b4cf68");function T(_,B,J){if(ut.cylinder(_,.58,B,.055,2.1,Z.gray),J==="stop"){const ht=s("STOP sign",new we(.58,.58,.08,8),Z.red,_,2.75,B,j);ht.rotation.x=Math.PI/2,a("Stop sign lettering","STOP",.9,.37,_,2.75,B+.06,j,Z.white)}else if(J==="yield"){const ht=new qe;ht.moveTo(-.65,.5),ht.lineTo(.65,.5),ht.lineTo(0,-.65),ht.closePath(),s("Give way triangle",new Ri(ht),Z.red,_,2.75,B,j),s("Give way white inset",new Ri(ht),Z.white,_,2.76,B+.02,j).scale.setScalar(.73)}else s("Blue direction sign",new Gi(.5,20),Z.blue,_,2.75,B,j),a("Direction arrow","↱",.7,.7,_,2.75,B+.03,j,Z.white)}T(-2,-9,"stop"),T(0,11,"yield"),T(8,6,"turn"),T(-15,17,"turn"),T(11,-24,"yield");for(const[_,B]of[[-3,-7],[15,10],[-10,8],[15,-13]]){ut.cylinder(_,.56,B,.06,2.2,Z.gray),ut.box(_,2.15,B,.35,.9,.25,Z.black);for(let J=0;J<3;J++)s("Traffic signal",new Gi(.09,8),[Z.red,Z.yellow,Z.green][J],_,2.9-J*.25,B+.14,j)}ut.box(20,.5,-17,3,.08,14,Z.asphalt),ut.finish();const G=[];for(let _=0;_<5;_++)G.push(m("Driving school moving car",[Z.red,Z.yellow,Z.blue,Z.white,Z.yellow][_],j,.88));n.push(_=>G.forEach((B,J)=>{const ht=(_*21e-6+J/5)%1,et=St.getPointAt(ht),at=St.getTangentAt(ht);B.position.set(et.x,.59,et.z),B.rotation.y=Math.atan2(at.x,at.z)}));for(const[_,B]of[[25,-17],[43,-20],[26,1],[42,2],[26,22],[42,20]])x(_,B,.8,!1,.51);const X=o("Rescue Academy",-31,-52),Y=new Xt(X);Y.box(0,.27,0,27,.25,23,Z.gray),Y.box(0,.52,-.5,25,.06,20,Z.asphalt);for(const _ of[-13,13])Y.box(_,.52,0,.6,5.5,23,Z.red),Y.box(_,6.02,0,.8,.22,23.3,Z.white);Y.box(0,.52,-11.2,26,6,.6,Z.red);for(let _=0;_<4;_++){const B=-13+_*6.5;Y.box(B,.54,11.1,.55,4.35,.6,Z.white),Y.box(B+3.25,.54,11.1,5.7,.12,.6,Z.gray),Y.box(B+3.25,4.66,11.1,5.9,1.3,.65,Z.red),Y.box(B+3.25,4.36,11.46,5.7,.3,.14,Z.green),Y.box(B+3.25,.59,0,.1,.025,19,"#a6a9a8");const J=m("Rescue Academy fire engine",Z.red,X,1.05,!0);J.position.set(B+3.25,.6,-3+_%2*5),J.rotation.y=Math.PI}Y.box(13,.54,11.1,.55,5.4,.6,Z.white),Y.box(0,5.96,11.1,27,.23,1,Z.white);for(let _=0;_<9;_++){const B=-11.4+_*2.85;Y.box(B,1.1,-10.81,2.7,3.8,.18,[Z.blue,Z.yellow,Z.orange,Z.aqua][_%4]),h(Y,B,2.2,-10.66,1.25,1.65),Y.box(B,4.9,-10.8,2.75,.45,.3,[Z.red,Z.yellow,Z.blue][_%3])}Y.box(-12.2,.55,9.8,1.4,8.8,2,Z.red),Y.box(-11.8,9.35,9.8,2.4,.25,2.4,Z.white);for(let _=0;_<7;_++)Y.box(-11.8,1+_*1.15,10.86,1.9,.45,.1,Z.white);a("Rescue academy fascia","RESCUE ACADEMY",17,1.05,1,5.25,11.5,X,Z.white),Y.finish(),g(-38,-33),g(-19,-34);const Q=o("LEGO City police station",0,-52,-Math.PI/2),ct=new Xt(Q);ct.box(0,.3,0,17.5,6.8,14.5,Z.white),ct.box(0,.3,5.9,5.7,9.8,3.6,Z.white),ct.box(0,7.1,-.5,18,.25,14,Z.blue),ct.box(0,7.35,-.5,17.5,.15,13.5,Z.white),ct.box(0,10.1,5.9,6.1,.25,4,Z.blue),ct.box(0,10.35,5.9,5.7,.15,3.6,Z.white);for(const _ of[-8.6,8.6,-2.7,2.7])ct.box(_,.35,7.3,.26,6.7,.16,Z.blue);for(const _ of[-6.7,-4.3,4.3,6.7])for(const B of[1.1,3.8])h(ct,_,B,7.32,1.65,2),ct.box(_,B+.25,7.48,.6,1.6,.03,"#76bb52");ct.box(0,.31,7.76,3,3.1,.12,Z.blue);for(const _ of[-.75,.75])ct.box(_,.6,7.84,1.1,2.4,.035,Z.aqua);for(const _ of[-1.8,0,1.8])ct.box(_,4.1,7.78,1.3,1.8,.15,Z.blue),ct.box(_,4.3,7.87,.95,1.4,.05,"#75bd4d");ct.box(0,6.4,8,4.6,.26,1.1,Z.blue),a("POLICE station sign","POLICE",5,1.35,0,8.7,7.99,Q,Z.white,Z.blue),ct.finish();const ft=m("Police patrol car",Z.white,i,.8);ft.position.set(-5,.31,-38),ft.rotation.y=-.6;const _t=new Xt(ft);_t.box(0,1.88,-.2,1.3,.2,.4,Z.blue),_t.finish(),g(4,-37);function Ft(_,B,J,ht,et,at=0,Tt=!1){const Pt=o(_,B,J,at),qt=new Xt(Pt);qt.box(0,.28,0,ht,8.6,et,"#e7d7a8"),qt.box(0,.28,et/2+.08,ht,.65,.24,"#c9ad74");for(const Ae of[-1,1]){const Ci=qt.at(0,0,Ae*et/2,Ae<0?Math.PI:0);for(let Fn=0;Fn<Math.floor(ht/3.3);Fn++)for(const Ji of[1.1,4.8])h(Ci,(Fn-(Math.floor(ht/3.3)-1)/2)*3.3,Ji,.1,1.6,2.5)}for(const Ae of[-1,1]){const Ci=qt.at(Ae*ht/2,0,0,Ae*Math.PI/2);for(let Fn=0;Fn<Math.floor(et/3.4);Fn++)for(const Ji of[1.1,4.8])h(Ci,(Fn-(Math.floor(et/3.4)-1)/2)*3.4,Ji,.12,1.7,2.5)}const jt=[-ht/2-1,8.9,-et/2-1,ht/2+1,8.9,-et/2-1,ht/2-2,12.2,-et/2+2,-ht/2+2,12.2,-et/2+2,-ht/2-1,8.9,et/2+1,ht/2+1,8.9,et/2+1,ht/2-2,12.2,et/2-2,-ht/2+2,12.2,et/2-2],se=new Ce;se.setAttribute("position",new re(jt,3)),se.setIndex([0,1,2,0,2,3,1,5,6,1,6,2,5,4,7,5,7,6,4,0,3,4,3,7,3,2,6,3,6,7]),se.computeVertexNormals();const ve=s("Broad red hipped roof",se,Z.roof,0,0,0,Pt);ve.material.side=De;for(const Ae of[-et/2-1,et/2+1])qt.box(0,8.75,Ae,ht+2,.35,.4,Z.red);const Xe=qt.at(0,0,et/2+.3);Xe.box(0,.28,0,6.5,4.7,1,Z.cream);for(const Ae of[-1.8,0,1.8])Xe.box(Ae,.6,.56,1.3,3,.12,Z.aqua);if(Tt){qt.box(0,4.9,et/2,5.4,8.8,4.5,"#edd8a3"),qt.box(0,13.7,et/2,5.8,.4,4.9,Z.gray),s("City clock tower spire",new nn(4.1,7,4),"#606d62",0,17.6,et/2,Pt).rotation.y=Math.PI/4,s("City clock face",new Gi(1.13,40),Z.white,0,11.65,et/2+2.28,Pt);const Ae=qt.at(0,11.65,et/2+2.31);Ae.beam(Dt(0,0,0),Dt(0,.8,0),.08,.05,Z.black),Ae.beam(Dt(0,0,0),Dt(.57,-.3,0),.08,.05,Z.black),qt.cylinder(0,21.1,et/2,.08,1.7,Z.gray),qt.box(.5,22,et/2,1,.5,.04,Z.red)}return qt.finish(),Pt}const Ut=Ft("City west red roof hall",-66,-56,25,29,-.05),D=new Xt(Ut);D.box(16,.3,10,8,6.5,16,"#e7d7a8"),D.box(16,6.8,10,9,.5,17,Z.red),D.box(16,7.3,10,7,.8,14,Z.roof);for(let _=0;_<5;_++)h(D,12+_*1.6,1.2,18.1,1.1,2.5);D.box(14,7.5,8,5.4,4.4,5.4,Z.cream),D.box(14,11.9,8,5.8,.3,5.8,"#b39c61"),s("West hall red turret",new nn(4.2,5.2,4),Z.roof,14,14.8,8,Ut).rotation.y=Math.PI/4,D.box(14,8,10.75,2.4,2.5,.1,Z.aqua),D.box(14,8,10.82,.16,2.5,.04,Z.white),D.finish();const A=Ft("LEGO City clock tower hall",37,-67,40,24,0,!0),nt=new Xt(A);nt.box(-13,4.5,14,14,.35,5,Z.red);for(const _ of[-19,-16,-13,-10,-7])nt.box(_,.28,16,.18,4.2,.18,Z.gray);for(let _=0;_<20;_++)nt.cylinder(-19.5+_*.67,4.86,16.3,.065,.05,Z.white);for(let _=0;_<10;_++)nt.box(-17.5+_*3.85,.7,12.2,2.9,3.6,.08,[Z.blue,Z.aqua,"#88b979"][_%3]);nt.finish(),t.cylinder(36,.3,-35,5.8,.22,Z.blue),t.cylinder(36,.52,-35,4.7,.16,Z.white),t.cylinder(36,.68,-35,4.25,.05,"#78cbdc");for(let _=0;_<6;_++){const B=_*Math.PI/3,J=36+Math.sin(B)*3.5,ht=-35+Math.cos(B)*3.5,et=new sl(Dt(J,.8,ht),Dt((J+36)/2,5,(ht-35)/2),Dt(36,1,-35)),at=s("City fountain water arc",new En(et,20,.035,5,!1),"#d3f5f4");at.castShadow=!1}t.cylinder(36,.72,-35,1.25,1,Z.gray);for(const _ of[35.2,36.8])l(t,_,1.72,-35,Z.green,0,.55);r("City triangular garden island",[[41,-28],[51,-30],[57,-22],[50,-14],[43,-15]],.3,.16,Z.green),x(48,-23,1.2),x(52,-18,.85,!0);const mt=o("City Diner",-77,-4,-Math.PI/2),wt=new Xt(mt);wt.box(0,.3,0,17.4,5.2,12.8,"#67b5a6"),wt.box(0,5.5,0,18,.3,13.5,Z.white),wt.box(0,5.8,0,17.4,.18,12.9,"#88c9ae");for(let _=0;_<2;_++)for(let B=0;B<24;B++)wt.box(-8.4+B*.73,.4+_*.45,6.46,.72,.44,.09,(_+B)%2?Z.white:Z.black);for(const _ of[-6,-3,0,3,6])h(wt,_,1.7,6.48,2.15,2.5);for(const _ of[-8.4,8.4])wt.box(_,5.8,0,.25,.4,13,Z.white);wt.box(0,5.8,5.9,3.6,2.6,.45,"#84c8a7"),s("City Diner arched sign",new Gi(1.8,24),"#84c8a7",0,8.4,5.9,mt),wt.box(0,6.1,6.16,1.85,2.4,.1,Z.roof),a("City Diner pink sign","CITY DINER",14,1.5,0,6.85,6.25,mt,Z.pink),wt.finish();const vt=o("Junior driving school pavilion",66,22,-Math.PI/2);vt.scale.set(1.25,1,.75);const Ht=new Xt(vt);Ht.box(0,.3,0,17.2,.22,25.5,Z.gray);for(const _ of[-8,8])for(const B of[-11,0,11])Ht.box(_,.52,B,.4,5.2,.4,Z.orange);Ht.box(0,5.72,5.5,18,.3,15,Z.orange),Ht.box(0,6.02,5.5,17.3,.09,14.3,Z.white),Ht.box(0,.52,12,16,3.5,.5,"#dec8a0");for(const _ of[-5.8,-2,2,5.8])h(Ht,_,1,12.3,2.6,2.4);for(const _ of[-12,-8,-4]){Ht.box(0,5.72,_,18,.3,.4,Z.orange);for(const B of[-5,0,5])Ht.box(B,5.72,-8,.2,.2,8,Z.white)}a("Driving school pavilion sign","驾驶学校",12,1.2,0,4.15,12.32,vt,Z.navy,Z.white),Ht.finish();const It=new ye([Dt(-5,0,-10),Dt(5,0,-10),Dt(5,0,-4),Dt(-5,0,-4)],!0,"catmullrom",.1);c("Junior driving loop",It,1.5,.57,Z.asphalt,vt);const Wt=m("Junior driving car",Z.yellow,vt,.6);n.push(_=>{const B=_*3e-5%1,J=It.getPointAt(B),ht=It.getTangentAt(B);Wt.position.set(J.x,.63,J.z),Wt.rotation.y=Math.atan2(ht.x,ht.z)});const Gt=o("LEGO City railway station",83,-24,-Math.PI/2),Ct=new Xt(Gt);Ct.box(0,.3,0,28,.3,13,Z.gray),Ct.box(0,.6,0,27,4.6,11,Z.navy),Ct.box(0,5.2,0,29,.4,13,Z.navy);for(const _ of[-9,0,9])Ct.box(_,5.6,0,8.4,.2,12,Z.yellow),Ct.box(_,.6,5.6,6,2.6,.12,"#9ab9ae");const Bt=new nn(4.2,4.5,4);s("Rail station tower roof",Bt,"#59615f",0,9.15,0,Gt).rotation.y=Math.PI/4,Ct.box(0,5.8,0,4,1.2,4,"#d8c998"),a("City station sign","LEGO CITY STATION",22,1,0,4.2,5.7,Gt,Z.yellow),Ct.finish();const Qt=new ye([Dt(95,0,-77),Dt(94,0,-43),Dt(94,0,-9),Dt(94,0,20),Dt(87,0,38),Dt(73,0,42)]);for(let _=0;_<100;_++){const B=_/100,J=(_+1)/100,ht=Qt.getPointAt(B),et=Qt.getPointAt(J),at=Qt.getTangentAt(B),Tt=Dt(at.z,0,-at.x);for(const qt of[-1,1]){const jt=ht.clone().addScaledVector(Tt,qt*.66),se=et.clone().addScaledVector(Tt,qt*.66);jt.y=se.y=.6,t.beam(jt,se,.09,.09,Z.navy)}t.at(ht.x,.45,ht.z,Math.atan2(at.x,at.z)).box(0,0,0,1.7,.13,.2,Z.green)}const Zt=o("LEGO City striped street gateway",2,-35,-Math.PI/2),Ot=new Xt(Zt);for(const _ of[-6,6]){const B=Ot.at(_,.3,0);B.box(0,0,0,1.7,.4,1.7,Z.gray);for(let J=0;J<9;J++)B.cylinder(0,.4+J*.6,0,.28,.6,J%2?Z.white:Z.red);B.cylinder(0,5.8,0,.4,.25,Z.yellow)}a("LEGO City entrance banner","乐高城市",11.5,1.65,0,5.4,.3,Zt,Z.white,Z.aqua),Ot.finish();for(const[_,B]of[[-52,-15],[-51,7],[-43,34],[-28,37],[-6,38],[9,36],[26,-32],[51,-34],[-48,-31],[-7,-35]])f(_,B,_<-50?Math.PI/2:0);for(const[_,B]of[[-54,-22],[-55,0],[-51,27],[-37,40],[-17,41],[5,41],[25,35],[-40,-34],[-15,-35],[11,-35],[30,-43],[53,-39],[60,20]])p(_,B);for(let _=0;_<3;_++)for(let B=0;B<31;B++){const J=-87+B*5.6,ht=-79-_*3.5;_===0&&J>13&&J<61||x(J,ht,.85+(B*3+_)%4*.12,(B+_)%5===0)}for(const[_,B]of[[-85,-37],[-88,-22],[-86,13],[-75,28],[-66,41],[-55,48],[-34,49],[-15,49],[27,25],[56,39],[82,36],[62,-57],[5,-76],[-24,-74],[-61,-2],[-60,36]])x(_,B,.9,(_+B)%3===0);const oe=new jn(1,1);for(const _ of["#8cbd50","#71a943"]){const B=d.filter(ht=>ht.color===_),J=new io(oe,new _n({color:_,roughness:.8}),B.length);B.forEach((ht,et)=>J.setMatrixAt(et,ht.matrix)),J.name="City woodland foliage",J.castShadow=!0,J.receiveShadow=!0,i.add(J)}for(const[_,B,J]of[[0,-52,-26],[1,-48,-34],[2,-23,-34],[3,6,-38],[4,13,-35],[5,-54,14],[6,-48,32],[7,-4,40],[8,6,40],[9,48,-30],[10,50,-42],[11,21,-47],[12,40,-46],[13,61,16],[14,56,22],[15,-55,38],[16,-7,-30],[17,-10,-30],[18,-5,39],[19,-59,-3]])l(t,B,.35,J,[Z.red,Z.blue,Z.white,Z.orange][_%4],_*1.1);return t.finish(),{world:i,update:_=>n.forEach(B=>B(_))}}const Yo=(i,t,e)=>new V(i,t,e),Un={minX:-254,maxX:122,minZ:-266,maxZ:62};function b3(){const i=new ee;i.name="Lego amusement park";const t=new Xt(i),e=[],{minX:n,maxX:s,minZ:r,maxZ:o}=Un;t.box((n+s)/2,-2.6,(r+o)/2,s-n,1.3,o-r,Rt.forest);for(let P=n+8;P<=s-8;P+=12)for(let v=r+8;v<=o-8;v+=12)t.brick(P,-1.3,v,6,6,Rt.green,1.3);for(let P=n+5;P<=s-5;P+=6)t.brick(P,-2.4,o-1,3,1,(P-n-5)%12?Rt.yellow:Rt.blue,.8);const a=new Set;function c(P,v=3,b=Rt.sand){const N=new ye(P.map(([H,rt])=>Yo(H,0,rt))),k=Math.ceil(N.getLength()*1.5);for(let H=0;H<=k;H++){const rt=N.getPointAt(H/k),$=Math.round(rt.x/2),ot=Math.round(rt.z/2);for(let dt=-Math.floor(v/2);dt<=Math.floor(v/2);dt++)for(let it=-Math.floor(v/2);it<=Math.floor(v/2);it++){const Mt=`${$+dt}:${ot+it}`;a.has(Mt)||(a.add(Mt),t.brick(($+dt)*2,.12,(ot+it)*2,1,1,b,.42,!1))}}}const{axisX:l,gateZ:h,streetFrontZ:f,streetRearZ:p}=ai,d=t.at(l,0,0);for(let P=p;P<=h+12;P+=2)for(let v=-4;v<=4;v+=2)d.brick(v,.12,P,1,1,Rt.sand,.42,!1);c([[l,p],[l,10]],5),t.box(l,.64,(f+h-12)/2,8,.035,h-12-f,"#f6cdb4"),c([[60,24],[69,2],[67,-38],[96,-78],[96,-144],[80,-185],[78,-199]]),c([[-69,18],[-64,4],[-65,-12]]),c([[-69,18],[-87,11],[-108,8],[-124,5]]),c([[-88,-164],[-83,-179],[-70,-199],[-48,-245],[-9,-253],[38,-248],[77,-227],[82,-204],[54,-192],[24,-201],[0,-189]]),c([[-65,-197],[-24,-194],[0,-189],[35,-198],[67,-189]]),i.add(u3()),i.add(f3());const x=d3(),g=p3(),m=_3(),u=x3(),E=v3(),M=y3();i.add(M.world,x.world,g.world,m.world,u.world,E.world),e.push(M.update,x.update,g.update,m.update,u.update,E.update);function y(P,v,b=1,N=!1){const k=t.at(P,.35,v,0,b);if(k.brick(0,0,0,2,2,Rt.lime,.5),k.brick(0,.5,0,1,1,Rt.brown,Ts,!1),k.brick(0,2.9,0,1,1,Rt.brown,Ts,!1),N)for(let H=0;H<4;H++)k.brick(0,3.5+H*1.3,0,5-H,5-H,H%2?Rt.green:Rt.forest,1.3);else k.brick(0,4.2,0,3,3,Rt.forest,1.6),k.brick(-1,5.8,0,4,3,Rt.green,1.6),k.brick(0,7.4,0,3,2,Rt.lime,1.6),k.brick(0,9,0,2,1,Rt.green,.8)}[[-64,20],[-59,40],[-54,51],[-40,-53],[-25,-53],[-9,-53],[10,-54],[28,-54],[46,-51],[65,-44],[69,-22],[93,0],[68,21],[67,43],[59,53],[43,52],[41,45],[34,56],[-58,27],[16,57],[8,12],[62,9],[17,-16],[38,-48],[-8,-34],[-51,49],[32,49],[38,58],[-54,59]].filter(([P,v])=>v>=20||P<-64||P>70).forEach(([P,v],b)=>y(P,v,.7+b%3*.15,b%3===0));function S(P,v,b,N,k=1){const H=t.at(P,.56,v,N,k);for(const rt of[-.43,.43])H.box(rt,0,.15,.72,1.4,1.05,Rt.blue),H.box(rt,0,.48,.72,.42,.9,Rt.blue);H.box(0,1.4,0,1.65,1.45,1,b),H.cylinder(0,2.85,0,.35,.2,Rt.yellow),H.cylinder(0,3.05,0,.65,1.05,Rt.yellow),H.cylinder(0,4.1,0,.32,.22,Rt.yellow);for(const rt of[-1,1])H.beam(Yo(rt*.9,2.6,0),Yo(rt*1.25,1.65,.18),.6,.6,b),H.cylinder(rt*1.25,1.28,.18,.31,.42,Rt.yellow);for(const rt of[-.23,.23])H.box(rt,3.63,.606,.13,.18,.08,Rt.black);H.box(0,3.3,.637,.32,.08,.07,Rt.black)}[[-4,41],[5,35],[-20,21],[8,16],[-18,28],[-18,25],[-22,23],[-47,16],[-49,9],[-55,-8],[-55,-19],[0,-22],[4,-33],[18,-44],[39.5,-40],[69,-31],[59,4],[49,18],[50,26],[24,34],[l+4,52],[l-4,56],[l-3,44],[l+9,45],[l+7,55],[l-6,55],[-31,35],[-29,37],[18,37],[22,38],[39,35],[40,37],[-17,37],[-14,39],[-46,41],[-47,39]].filter(([P,v])=>v>=18||P<-65||P>70).forEach(([P,v],b)=>S(P,v,[Rt.red,Rt.orange,Rt.white,Rt.pink,Rt.green][b%5],b*2.4,v>=20?.36:b%5===0?.65:.8));for(const[P,v]of[[-64,2],[72,-18],[-29,44],[49,44]]){const b=t.at(P,.55,v,Math.PI/2);b.brick(0,0,0,2,1,Rt.black,.8,!1),b.brick(0,.8,0,3,1,Rt.orange,.6),b.brick(0,1.4,-.7,3,1,Rt.orange,.8)}for(const[P,v]of[[-27,44],[39,37],[70,-43],[-54,22],[60,17],[91,-86]])t.brick(P,.4,v,1,1,Rt.gray,.8),t.cylinder(P,1.2,v,.18,5.6,Rt.black),t.brick(P,6.8,v,1,1,Rt.yellow,.8),t.brick(P,7.6,v,2,2,Rt.red,.4);for(const[P,v]of[[20,40],[12,51],[72,4],[-58,31],[88,-110]]){const b=t.at(P,.35,v);b.brick(0,0,0,3,2,Rt.lime,.8);for(const N of[-2,0,2])b.cylinder(N,.8,0,.16,1.1,Rt.forest),b.brick(N,1.9,0,1,1,N?Rt.red:Rt.yellow,.35)}return t.at(42,.25,57,.2).brick(0,0,0,4,2,Rt.red),t.at(-59,.25,56,-.3).brick(0,0,0,4,2,Rt.yellow),t.finish(),{world:i,update:P=>e.forEach(v=>v(P))}}const pe=(i,t,e)=>new V(i,t,e),M3=document.querySelector("#app");M3.innerHTML=`
  <main class="experience">
    <div id="scene" aria-label="乐高积木搭建的三维游乐园"></div>
    <header class="topbar">
      <div class="brand"><div class="brick-logo"></div><div class="brand-copy"><strong>BRICK WORLD</strong><span>一砖一瓦，拼出想象</span></div></div>
      <div class="top-actions"><button class="icon-button" id="mapBtn" aria-label="打开园区地图"><i data-lucide="map"></i></button></div>
    </header>
    <section class="intro" id="intro">
      <p class="eyebrow">A world built brick by brick</p>
      <h1>一块积木，<br>一个奇妙世界。</h1>
      <p class="intro-text">从彩色砖块到欢笑的小人，每一处惊喜都由积木搭建。走进乐高乐园，开启你的想象之旅。</p>
      <div class="brick-swatches" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
    </section>
    <nav class="view-switch" aria-label="查看模式"><button class="mode active" data-mode="overview" aria-pressed="true" aria-label="全景预览"><i data-lucide="orbit"></i><span>全景预览</span></button><button class="mode" data-mode="walk" aria-pressed="false" aria-label="第一人称"><i data-lucide="move-3d"></i><span>第一人称</span></button></nav>
    <section class="panel" id="placePanel"><div class="panel-top"><div><p class="panel-label">NOW EXPLORING</p><p class="place-name">乐高乐园</p></div><span class="place-number">01</span></div><p class="place-desc"></p><div class="meter"><div class="track"><i></i></div><span></span></div></section>
    <div class="places" id="places" aria-label="园区地标"></div>
    <div class="hint" id="hint"><i class="mouse"></i>拖动旋转视角 · 滚动缩放</div>
    <div class="controls"><button class="control" id="resetBtn" aria-label="重置镜头"><i data-lucide="rotate-ccw"></i><span>重置视角</span></button><button class="control primary" id="tourBtn"><i data-lucide="footprints"></i><span>开始游览</span></button></div>
    <div class="exit-guide" id="exitGuide">W A S D / 方向键移动 · 鼠标环顾四周 · ESC 释放鼠标</div>
    <div class="map-modal" id="mapModal" role="dialog" aria-modal="true" aria-label="园区地图" aria-hidden="true"><div class="map-card"><img src="/park-reference.webp" alt="上海乐高乐园度假区参考地图" /><button class="round-button" id="closeMap" aria-label="关闭地图"><i data-lucide="x"></i></button></div></div>
  </main>`;Zm({icons:{Map:Vm,Orbit:Wm,Move3d:Gm,RotateCcw:Xm,Footprints:Hm,X:Ym}});const ui=new ih;ui.background=new he("#d9e8ef");ui.fog=new $a("#d9e8ef",1600,2800);const me=new pn(42,innerWidth/innerHeight,.15,3e3),ln=new pm({antialias:!0,powerPreference:"high-performance"});ln.setPixelRatio(Math.min(devicePixelRatio,2));ln.setSize(innerWidth,innerHeight);ln.shadowMap.enabled=!0;ln.shadowMap.type=Nc;ln.toneMapping=Oc;ln.toneMappingExposure=1;document.querySelector("#scene").append(ln.domElement);const Ph=new Fa(ln),Lh=new Nm,S3=Ph.fromScene(Lh,.04);ui.environment=S3.texture;ui.environmentIntensity=.55;Lh.dispose();Ph.dispose();ui.add(new wf("#ffffff","#b2bbd0",1.1));const Kn=new Rf("#fff9ee",2.4);Kn.position.set(-105,220,130);Kn.target.position.set(0,0,(Un.minZ+Un.maxZ)/2);Kn.castShadow=!0;Kn.shadow.mapSize.set(4096,4096);Object.assign(Kn.shadow.camera,{left:-310,right:310,top:310,bottom:-310,near:1,far:780});Kn.shadow.bias=-15e-5;Kn.shadow.normalBias=.04;Kn.shadow.camera.updateProjectionMatrix();ui.add(Kn,Kn.target);const oo=new fe(new On(4e3,4e3),new _n({color:"#d9e8ef",roughness:.9}));oo.rotation.x=-Math.PI/2;oo.position.y=-2.65;oo.receiveShadow=!0;ui.add(oo);const Ih=b3();ui.add(Ih.world);const rn=new gm(me,ln.domElement);rn.enableDamping=!0;rn.dampingFactor=.065;rn.minDistance=18;rn.maxDistance=1400;rn.maxPolarAngle=Math.PI*.47;const Nn=new Im(me,ln.domElement),w3=new Pf,dn=new Set;let xn=!1,Qs=0,kn=null;const Dh=pe((Un.minX+Un.maxX)/2,3,(Un.minZ+Un.maxZ)/2),E3=()=>Dh.clone().add(pe(176,208,235).multiplyScalar(Math.max(1.85,2.1/me.aspect))),qh=pe(ai.axisX,5,40),T3=()=>qh.clone().add(pe(0,49,64).multiplyScalar(Math.max(.72,1.65/me.aspect))),Uh=pe(0,9,23),A3=()=>Uh.clone().add(pe(10,60,85).multiplyScalar(Math.max(.8,1.7/me.aspect))),Nh=pe(29,11,20),R3=()=>Nh.clone().add(pe(12,43,74).multiplyScalar(Math.max(.85,1.45/me.aspect))),Oh=pe(...pl.center),C3=()=>Oh.clone().add(pe(45,100,90).multiplyScalar(Math.max(1,1.7/me.aspect))),Fh=pe(...pl.theater),P3=()=>Fh.clone().add(pe(32,39,33).multiplyScalar(Math.max(.9,1.4/me.aspect))),zh=pe(...pl.carousel),L3=()=>zh.clone().add(pe(38,34,14).multiplyScalar(Math.max(.95,1.18/me.aspect))),Bh=pe(...m3.center),I3=()=>Bh.clone().add(pe(6,63,76).multiplyScalar(Math.max(1.12,1.1/me.aspect))),kh=pe(...ki.restaurantTarget),D3=()=>kh.clone().add(pe(11,60,84).multiplyScalar(Math.max(1.1,1.4/me.aspect))),Hh=pe(...ki.wharfTarget),q3=()=>Hh.clone().add(pe(-13,36,47).multiplyScalar(Math.max(1,1.1/me.aspect))),vi=(i,t,e)=>pe(i,t,e+Th),Vh=pe(li.x,11,li.z),U3=()=>Vh.clone().add(pe(26,94,126).multiplyScalar(Math.max(1.1,1.35/me.aspect))),Gh=pe(-38,15,li.z-4),N3=()=>Gh.clone().add(pe(-43,48,67).multiplyScalar(Math.max(.9,1.45/me.aspect))),Wh=pe(eo.x,31,li.z+eo.z),O3=()=>Wh.clone().add(pe(55,34,73).multiplyScalar(Math.max(1.45,.9/me.aspect))),Xh=pe(...en.center),F3=()=>Xh.clone().add(pe(37,134,163).multiplyScalar(Math.max(.98,1.42/me.aspect))),Yh=pe(...en.coast),z3=()=>Yh.clone().add(pe(18,66,79).multiplyScalar(Math.max(1.05,1.3/me.aspect))),Zh=pe(...en.driving),B3=()=>Zh.clone().add(pe(24,68,65).multiplyScalar(Math.max(.95,1.1/me.aspect))),jh=pe(...en.rescue),k3=()=>jh.clone().add(pe(20,43,54).multiplyScalar(Math.max(.95,1.2/me.aspect))),hi=[{id:"overview",name:"乐高乐园",text:"在满是凸点的绿色底板上，发现由缤纷砖块拼搭的奇妙角落。",position:E3,lookAt:Dh},{id:"entrance",name:"乐园大门",text:"青绿滑道绕过蓝顶小楼，城堡与俏皮的卡通门柱守在另一侧。穿过乐高标识下的入口，开启乐园之旅。",position:T3,lookAt:qh},{id:"street",name:"积木街道",text:"青绿屋顶下，蓝白窗格连成一整条积木街道。穿过底层通道，看看彩色小屋与一旁的乐高乐园酒店。",position:A3,lookAt:Uh},{id:"hotel",name:"乐高乐园酒店",text:"红黄条纹塔柱连着斜向延伸的紫白客房长廊，后方庭院里有水池、棕榈树和蓝色遮阳棚。",position:R3,lookAt:Nh},{id:"plaza",name:"奇趣积木城",text:"穿过积木街道，剧场、旋转木马和粉色小楼围绕广场展开。沿着彩色铺地，走到湖畔的喷泉旁。",position:C3,lookAt:Oh},{id:"theater",name:"积木剧场",text:"青绿外墙围起紫色舞台，三面黄色阶梯座席朝向舞台中央，灯光下的小人们正等待演出开始。",position:P3,lookAt:Fh},{id:"carousel",name:"旋转积木派对",text:"蓝黄条纹顶下，彩色木马缓缓旋转。登上浅绿色台阶，开启一场轻快的积木派对。",position:L3,lookAt:zh},{id:"lake",name:"湖畔广场",text:"白色拱桥从创想世界入口斜跨湖湾，红绿游船停留在扇形喷泉前。沿着彩色遮阳棚和弧形林荫步道，走到红色 LEGO 圆形广场。",position:I3,lookAt:Bh},{id:"restaurant",name:"鳄鱼厨师餐厅",text:"白帽鳄鱼举着餐具迎接来客，尖拱小窗围绕绿色餐厅。浅色平顶嵌在红边之中，彩砖步道连接剧场、树林与河畔码头。",position:D3,lookAt:kh},{id:"wharf",name:"乐高乐园游船",text:"蓝、橙、绿三层棚顶沿河展开，穿过红色门架，沿栏杆走向登船处。彩色积木雕塑与橙色门柱守在林荫路旁。",position:q3,lookAt:Hh},{id:"city",name:"乐高城市",text:"红顶街区、警察局与救援学院环绕海岸水湾，薄荷绿餐厅守在林荫路边。穿过城市门架，沿着街道走向驾驶学校和小火车站。",position:F3,lookAt:Xh},{id:"coast",name:"海岸警卫学院",text:"三条浅色棚顶下，红黄小艇驶向蓝色训练水湾。分叉码头、灯塔、救援船和瞭望台沿着岸边展开。",position:z3,lookAt:Yh},{id:"driving",name:"驾驶学校",text:"驾驶彩色小车，经过环岛、斑马线与红绿灯。橙色门柱围起一旁的初级驾驶学校，后方广场上喷泉轻轻跃动。",position:B3,lookAt:Zh},{id:"rescue",name:"救援学院",text:"四辆红色消防车停在开敞训练场内，彩色立面与车库门沿街排列，蓝白警察局就在旁边。",position:k3,lookAt:jh},{id:"creative",name:"创想世界",text:"红帽小人守在展馆入口，巨型彩色积木围起宽阔的绿色屋顶。红色飞车轨道绕过两侧，白色步桥连接湖畔广场。",position:U3,lookAt:Vh},{id:"coaster",name:"乐高大飞车",text:"红色双轨绕着创想世界起伏盘旋，彩色列车穿过高弯与回环，沿河岸驶向下一段旅程。",position:N3,lookAt:Gh},{id:"observation",name:"乐高乐园观光塔",text:"彩色积木拼成细长塔身，环形观景舱缓缓升降、旋转，从高处俯瞰展馆、河道与整个乐园。",position:O3,lookAt:Wh},{id:"castle",name:"积木城堡",text:"错缝砌起城墙，紫色阶梯屋顶与黄色旗帜，组成属于你的骑士王国。",position:vi(84,30,-1),lookAt:vi(54,8,-32)},{id:"wheel",name:"欢乐摩天轮",text:"彩色积木座舱缓缓升起，从最高点看一看砖块搭建的整个世界。",position:vi(-28,27,5),lookAt:vi(-51,16,-30)},{id:"water",name:"水上乐园",text:"蓝色光面砖拼成水池，彩色积木滑梯带来清凉的想象。",position:vi(46,29,-5),lookAt:vi(24,5,-32)},{id:"adventure",name:"冒险岛",text:"穿过积木树林，探索沙色城墙和绿屋顶下的新故事。",position:vi(106,25,16),lookAt:vi(78,6,-8)}];function ml(i){const t=hi[i].position;return typeof t=="function"?t():t.clone()}const H3=new URLSearchParams(location.search).get("view")??"entrance",gl=Math.max(0,hi.findIndex(i=>i.id===H3));me.position.copy(ml(gl));rn.target.copy(hi[gl].lookAt);rn.update();const xl=document.querySelector("#places");hi.slice(1).forEach((i,t)=>{const e=document.createElement("button");e.className="place-chip",e.dataset.index=String(t+1),e.innerHTML=`<small>${String(t+2).padStart(2,"0")}</small>${i.name}`,xl.append(e)});function ao(i){Qs=i;const t=hi[i],e=String(i+1).padStart(2,"0");document.querySelector("#intro").classList.toggle("hidden",xn||i!==0),document.querySelector(".place-name").textContent=t.name,document.querySelector(".place-number").textContent=e,document.querySelector(".place-desc").textContent=t.text,document.querySelector(".meter span").textContent=`${e} / ${String(hi.length).padStart(2,"0")}`,document.querySelector(".track i").style.width=`${(i+1)/hi.length*100}%`,document.querySelectorAll(".place-chip").forEach(n=>n.classList.toggle("active",Number(n.dataset.index)===i)),xl.querySelector(".place-chip.active")?.scrollIntoView({block:"nearest"}),xn||(kn={pos:ml(i),at:t.lookAt.clone()})}xl.addEventListener("click",i=>{const t=i.target.closest(".place-chip");t&&ao(Number(t.dataset.index))});rn.addEventListener("start",()=>{kn=null});function Kh(){document.querySelectorAll(".mode").forEach(i=>{const t=i.dataset.mode===(xn?"walk":"overview");i.classList.toggle("active",t),i.setAttribute("aria-pressed",String(t))}),document.querySelector("#intro").classList.toggle("hidden",xn||Qs!==0),document.querySelector("#exitGuide").style.display=xn?"block":"none"}function Jh(){xn=!1,dn.clear(),Nn.unlock(),rn.enabled=!0,Kh(),document.querySelector("#hint").innerHTML='<i class="mouse"></i>拖动旋转视角 · 滚动缩放',ao(0)}function $h(){kn=null,rn.enabled=!1,xn||(me.position.set(ai.axisX,4.3,ai.gateZ+10),me.lookAt(ai.axisX,4.3,ai.streetRearZ)),xn=!0,Kh(),ao(0),document.querySelector("#hint").textContent="点击画面进入游览",Nn.lock()}document.querySelectorAll(".mode").forEach(i=>i.addEventListener("click",()=>i.dataset.mode==="walk"?$h():Jh()));document.querySelector("#tourBtn").addEventListener("click",$h);document.querySelector("#resetBtn").addEventListener("click",Jh);Nn.addEventListener("unlock",()=>{dn.clear(),xn&&(document.querySelector("#hint").textContent="点击画面继续游览 · 或选择全景预览")});Nn.addEventListener("lock",()=>{document.querySelector("#hint").textContent="W A S D / 方向键移动"});ln.domElement.addEventListener("click",()=>{xn&&!Nn.isLocked&&Nn.lock()});const hr=document.querySelector("#mapModal");function lo(i){i&&Nn.isLocked&&Nn.unlock(),hr.classList.toggle("show",i),hr.setAttribute("aria-hidden",String(!i)),document.querySelector(i?"#closeMap":"#mapBtn").focus()}document.querySelector("#mapBtn").addEventListener("click",()=>lo(!0));document.querySelector("#closeMap").addEventListener("click",()=>lo(!1));hr.addEventListener("click",i=>{i.target===hr&&lo(!1)});addEventListener("keydown",i=>{xn&&["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&i.preventDefault(),dn.add(i.code),i.code==="Escape"&&hr.classList.contains("show")&&lo(!1)});addEventListener("keyup",i=>dn.delete(i.code));addEventListener("blur",()=>dn.clear());function V3(i){if(!Nn.isLocked)return;const t=Number(dn.has("KeyW")||dn.has("ArrowUp"))-Number(dn.has("KeyS")||dn.has("ArrowDown")),e=Number(dn.has("KeyD")||dn.has("ArrowRight"))-Number(dn.has("KeyA")||dn.has("ArrowLeft")),n=11*i/(Math.hypot(t,e)||1);Nn.moveForward(t*n),Nn.moveRight(e*n),me.position.x=qn.clamp(me.position.x,Un.minX+4,Un.maxX-4),me.position.z=qn.clamp(me.position.z,Un.minZ+4,Un.maxZ-4),me.position.y=4.3}function G3(i=0){const t=w3.getDelta(),e=Math.min(t,.05);if(Ih.update(i),xn)V3(e);else{if(kn){const n=1-Math.exp(-4*Math.min(t,.25));me.position.lerp(kn.pos,n),rn.target.lerp(kn.at,n),me.position.distanceTo(kn.pos)<.05&&rn.target.distanceTo(kn.at)<.05&&(kn=null)}rn.update()}ln.render(ui,me)}ln.setAnimationLoop(G3);addEventListener("resize",()=>{me.aspect=innerWidth/innerHeight,me.updateProjectionMatrix(),ln.setSize(innerWidth,innerHeight),!xn&&typeof hi[Qs].position=="function"&&(kn=null,me.position.copy(ml(Qs)),rn.target.copy(hi[Qs].lookAt),rn.update())});ao(gl);
