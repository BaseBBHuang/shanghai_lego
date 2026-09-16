(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Qa="180",Ps={ROTATE:0,DOLLY:1,PAN:2},Rs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},g0=0,Pl=1,x0=2,Zc=1,jc=2,pi=3,Di=0,hn=1,ze=2,Pi=0,Ls=1,Ll=2,Il=3,Dl=4,_0=5,Yi=100,v0=101,y0=102,b0=103,M0=104,S0=200,w0=201,E0=202,T0=203,aa=204,la=205,A0=206,R0=207,C0=208,P0=209,L0=210,I0=211,D0=212,q0=213,U0=214,ca=0,ha=1,ua=2,Us=3,fa=4,da=5,pa=6,ma=7,tl=0,N0=1,O0=2,Li=0,F0=1,z0=2,B0=3,k0=4,H0=5,V0=6,Kc=7,Jc=300,Ns=301,Os=302,ga=303,xa=304,mo=306,_a=1e3,Ki=1001,va=1002,wn=1003,G0=1004,Sr=1005,Kn=1006,So=1007,Ji=1008,ni=1009,$c=1010,Qc=1011,cr=1012,el=1013,Qi=1014,Jn=1015,br=1016,nl=1017,il=1018,hr=1020,th=35902,eh=35899,nh=1021,ih=1022,Hn=1023,ur=1026,fr=1027,sl=1028,rl=1029,sh=1030,ol=1031,al=1033,to=33776,eo=33777,no=33778,io=33779,ya=35840,ba=35841,Ma=35842,Sa=35843,wa=36196,Ea=37492,Ta=37496,Aa=37808,Ra=37809,Ca=37810,Pa=37811,La=37812,Ia=37813,Da=37814,qa=37815,Ua=37816,Na=37817,Oa=37818,Fa=37819,za=37820,Ba=37821,ka=36492,Ha=36494,Va=36495,Ga=36283,Wa=36284,Xa=36285,Ya=36286,W0=3200,X0=3201,ll=0,Y0=1,Ci="",Xe="srgb",Fs="srgb-linear",oo="linear",Ce="srgb",os=7680,ql=519,Z0=512,j0=513,K0=514,rh=515,J0=516,$0=517,Q0=518,tu=519,Za=35044,Ul="300 es",$n=2e3,ao=2001;class ns{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Nl=1234567;const rr=Math.PI/180,dr=180/Math.PI;function ti(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function de(i,t,e){return Math.max(t,Math.min(e,i))}function cl(i,t){return(i%t+t)%t}function eu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function nu(i,t,e){return i!==t?(e-i)/(t-i):0}function or(i,t,e){return(1-e)*i+e*t}function iu(i,t,e,n){return or(i,t,1-Math.exp(-e*n))}function su(i,t=1){return t-Math.abs(cl(i,t*2)-t)}function ru(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function ou(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function au(i,t){return i+Math.floor(Math.random()*(t-i+1))}function lu(i,t){return i+Math.random()*(t-i)}function cu(i){return i*(.5-Math.random())}function hu(i){i!==void 0&&(Nl=i);let t=Nl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function uu(i){return i*rr}function fu(i){return i*dr}function du(i){return(i&i-1)===0&&i!==0}function pu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function mu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function gu(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),p=o((t-n)/2),d=r((n-t)/2),x=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*f,c*p,a*l);break;case"YZY":i.set(c*p,a*h,c*f,a*l);break;case"ZXZ":i.set(c*f,c*p,a*h,a*l);break;case"XZX":i.set(a*h,c*x,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*x,a*l);break;case"ZYZ":i.set(c*x,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function kn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ae(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const qn={DEG2RAD:rr,RAD2DEG:dr,generateUUID:ti,clamp:de,euclideanModulo:cl,mapLinear:eu,inverseLerp:nu,lerp:or,damp:iu,pingpong:su,smoothstep:ru,smootherstep:ou,randInt:au,randFloat:lu,randFloatSpread:cu,seededRandom:hu,degToRad:uu,radToDeg:fu,isPowerOfTwo:du,ceilPowerOfTwo:pu,floorPowerOfTwo:mu,setQuaternionFromProperEuler:gu,normalize:Ae,denormalize:kn};class St{constructor(t=0,e=0){St.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class En{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3];const p=r[o+0],d=r[o+1],x=r[o+2],g=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=p,t[e+1]=d,t[e+2]=x,t[e+3]=g;return}if(f!==g||c!==p||l!==d||h!==x){let m=1-a;const u=c*p+l*d+h*x+f*g,M=u>=0?1:-1,b=1-u*u;if(b>Number.EPSILON){const I=Math.sqrt(b),S=Math.atan2(I,u*M);m=Math.sin(m*S)/I,a=Math.sin(a*S)/I}const v=a*M;if(c=c*m+p*v,l=l*m+d*v,h=h*m+x*v,f=f*m+g*v,m===1-a){const I=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=I,l*=I,h*=I,f*=I}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],p=r[o+1],d=r[o+2],x=r[o+3];return t[e]=a*x+h*f+c*d-l*p,t[e+1]=c*x+h*p+l*f-a*d,t[e+2]=l*x+h*d+a*p-c*f,t[e+3]=h*x-a*f-c*p-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),p=c(n/2),d=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=p*h*f+l*d*x,this._y=l*d*f-p*h*x,this._z=l*h*x+p*d*f,this._w=l*h*f-p*d*x;break;case"YXZ":this._x=p*h*f+l*d*x,this._y=l*d*f-p*h*x,this._z=l*h*x-p*d*f,this._w=l*h*f+p*d*x;break;case"ZXY":this._x=p*h*f-l*d*x,this._y=l*d*f+p*h*x,this._z=l*h*x+p*d*f,this._w=l*h*f-p*d*x;break;case"ZYX":this._x=p*h*f-l*d*x,this._y=l*d*f+p*h*x,this._z=l*h*x-p*d*f,this._w=l*h*f+p*d*x;break;case"YZX":this._x=p*h*f+l*d*x,this._y=l*d*f+p*h*x,this._z=l*h*x-p*d*f,this._w=l*h*f-p*d*x;break;case"XZY":this._x=p*h*f-l*d*x,this._y=l*d*f-p*h*x,this._z=l*h*x+p*d*f,this._w=l*h*f+p*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],p=n+a+f;if(p>0){const d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>f){const d=2*Math.sqrt(1+n-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){const d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,p=Math.sin(e*h)/l;return this._w=o*f+this._w*p,this._x=n*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(t=0,e=0,n=0){k.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ol.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ol.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wo.copy(this).projectOnVector(t),this.sub(wo)}reflect(t){return this.sub(wo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wo=new k,Ol=new En;class me{constructor(t,e,n,s,r,o,a,c,l){me.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],p=n[2],d=n[5],x=n[8],g=s[0],m=s[3],u=s[6],M=s[1],b=s[4],v=s[7],I=s[2],S=s[5],A=s[8];return r[0]=o*g+a*M+c*I,r[3]=o*m+a*b+c*S,r[6]=o*u+a*v+c*A,r[1]=l*g+h*M+f*I,r[4]=l*m+h*b+f*S,r[7]=l*u+h*v+f*A,r[2]=p*g+d*M+x*I,r[5]=p*m+d*b+x*S,r[8]=p*u+d*v+x*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,p=a*c-h*r,d=l*r-o*c,x=e*f+n*p+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/x;return t[0]=f*g,t[1]=(s*l-h*n)*g,t[2]=(a*n-s*o)*g,t[3]=p*g,t[4]=(h*e-s*c)*g,t[5]=(s*r-a*e)*g,t[6]=d*g,t[7]=(n*c-l*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Eo.makeScale(t,e)),this}rotate(t){return this.premultiply(Eo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Eo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Eo=new me;function oh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function lo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xu(){const i=lo("canvas");return i.style.display="block",i}const Fl={};function pr(i){i in Fl||(Fl[i]=!0,console.warn(i))}function _u(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const zl=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bl=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vu(){const i={enabled:!0,workingColorSpace:Fs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ce&&(s.r=xi(s.r),s.g=xi(s.g),s.b=xi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ce&&(s.r=Is(s.r),s.g=Is(s.g),s.b=Is(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ci?oo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return pr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return pr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fs]:{primaries:t,whitePoint:n,transfer:oo,toXYZ:zl,fromXYZ:Bl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:n,transfer:Ce,toXYZ:zl,fromXYZ:Bl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),i}const we=vu();function xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let as;class yu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{as===void 0&&(as=lo("canvas")),as.width=t.width,as.height=t.height;const s=as.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=as}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=lo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=xi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(xi(e[n]/255)*255):e[n]=xi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let bu=0;class hl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=ti(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(To(s[o].image)):r.push(To(s[o]))}else r=To(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function To(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Mu=0;const Ao=new k;class rn extends ns{constructor(t=rn.DEFAULT_IMAGE,e=rn.DEFAULT_MAPPING,n=Ki,s=Ki,r=Kn,o=Ji,a=Hn,c=ni,l=rn.DEFAULT_ANISOTROPY,h=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mu++}),this.uuid=ti(),this.name="",this.source=new hl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ao).x}get height(){return this.source.getSize(Ao).y}get depth(){return this.source.getSize(Ao).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _a:t.x=t.x-Math.floor(t.x);break;case Ki:t.x=t.x<0?0:1;break;case va:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _a:t.y=t.y-Math.floor(t.y);break;case Ki:t.y=t.y<0?0:1;break;case va:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Jc;rn.DEFAULT_ANISOTROPY=1;class Ie{constructor(t=0,e=0,n=0,s=1){Ie.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],f=c[8],p=c[1],d=c[5],x=c[9],g=c[2],m=c[6],u=c[10];if(Math.abs(h-p)<.01&&Math.abs(f-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+g)<.1&&Math.abs(x+m)<.1&&Math.abs(l+d+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(l+1)/2,v=(d+1)/2,I=(u+1)/2,S=(h+p)/4,A=(f+g)/4,C=(x+m)/4;return b>v&&b>I?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=S/n,r=A/n):v>I?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=C/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=A/r,s=C/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-x)*(m-x)+(f-g)*(f-g)+(p-h)*(p-h));return Math.abs(M)<.001&&(M=1),this.x=(m-x)/M,this.y=(f-g)/M,this.z=(p-h)/M,this.w=Math.acos((l+d+u-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Su extends ns{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new rn(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Kn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new hl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ts extends Su{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ah extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class wu extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class is{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Fn):Fn.fromBufferAttribute(r,o),Fn.applyMatrix4(t.matrixWorld),this.expandByPoint(Fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wr.copy(n.boundingBox)),wr.applyMatrix4(t.matrixWorld),this.union(wr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fn),Fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ws),Er.subVectors(this.max,Ws),ls.subVectors(t.a,Ws),cs.subVectors(t.b,Ws),hs.subVectors(t.c,Ws),yi.subVectors(cs,ls),bi.subVectors(hs,cs),zi.subVectors(ls,hs);let e=[0,-yi.z,yi.y,0,-bi.z,bi.y,0,-zi.z,zi.y,yi.z,0,-yi.x,bi.z,0,-bi.x,zi.z,0,-zi.x,-yi.y,yi.x,0,-bi.y,bi.x,0,-zi.y,zi.x,0];return!Ro(e,ls,cs,hs,Er)||(e=[1,0,0,0,1,0,0,0,1],!Ro(e,ls,cs,hs,Er))?!1:(Tr.crossVectors(yi,bi),e=[Tr.x,Tr.y,Tr.z],Ro(e,ls,cs,hs,Er))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ai=[new k,new k,new k,new k,new k,new k,new k,new k],Fn=new k,wr=new is,ls=new k,cs=new k,hs=new k,yi=new k,bi=new k,zi=new k,Ws=new k,Er=new k,Tr=new k,Bi=new k;function Ro(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Bi.fromArray(i,r);const a=s.x*Math.abs(Bi.x)+s.y*Math.abs(Bi.y)+s.z*Math.abs(Bi.z),c=t.dot(Bi),l=e.dot(Bi),h=n.dot(Bi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Eu=new is,Xs=new k,Co=new k;class ks{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Eu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xs.subVectors(t,this.center);const e=Xs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Xs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Co.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xs.copy(t.center).add(Co)),this.expandByPoint(Xs.copy(t.center).sub(Co))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const li=new k,Po=new k,Ar=new k,Mi=new k,Lo=new k,Rr=new k,Io=new k;class ul{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Po.copy(t).add(e).multiplyScalar(.5),Ar.copy(e).sub(t).normalize(),Mi.copy(this.origin).sub(Po);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Ar),a=Mi.dot(this.direction),c=-Mi.dot(Ar),l=Mi.lengthSq(),h=Math.abs(1-o*o);let f,p,d,x;if(h>0)if(f=o*c-a,p=o*a-c,x=r*h,f>=0)if(p>=-x)if(p<=x){const g=1/h;f*=g,p*=g,d=f*(f+o*p+2*a)+p*(o*f+p+2*c)+l}else p=r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*c)+l;else p=-r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*c)+l;else p<=-x?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+p*(p+2*c)+l):p<=x?(f=0,p=Math.min(Math.max(-r,-c),r),d=p*(p+2*c)+l):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+p*(p+2*c)+l);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Po).addScaledVector(Ar,p),d}intersectSphere(t,e){li.subVectors(t.center,this.origin);const n=li.dot(this.direction),s=li.dot(li)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-p.z)*f,c=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,c=(t.min.z-p.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,n,s,r){Lo.subVectors(e,t),Rr.subVectors(n,t),Io.crossVectors(Lo,Rr);let o=this.direction.dot(Io),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Mi.subVectors(this.origin,t);const c=a*this.direction.dot(Rr.crossVectors(Mi,Rr));if(c<0)return null;const l=a*this.direction.dot(Lo.cross(Mi));if(l<0||c+l>o)return null;const h=-a*Mi.dot(Io);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class be{constructor(t,e,n,s,r,o,a,c,l,h,f,p,d,x,g,m){be.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,f,p,d,x,g,m)}set(t,e,n,s,r,o,a,c,l,h,f,p,d,x,g,m){const u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=h,u[10]=f,u[14]=p,u[3]=d,u[7]=x,u[11]=g,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new be().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/us.setFromMatrixColumn(t,0).length(),r=1/us.setFromMatrixColumn(t,1).length(),o=1/us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const p=o*h,d=o*f,x=a*h,g=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+x*l,e[5]=p-g*l,e[9]=-a*c,e[2]=g-p*l,e[6]=x+d*l,e[10]=o*c}else if(t.order==="YXZ"){const p=c*h,d=c*f,x=l*h,g=l*f;e[0]=p+g*a,e[4]=x*a-d,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-x,e[6]=g+p*a,e[10]=o*c}else if(t.order==="ZXY"){const p=c*h,d=c*f,x=l*h,g=l*f;e[0]=p-g*a,e[4]=-o*f,e[8]=x+d*a,e[1]=d+x*a,e[5]=o*h,e[9]=g-p*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const p=o*h,d=o*f,x=a*h,g=a*f;e[0]=c*h,e[4]=x*l-d,e[8]=p*l+g,e[1]=c*f,e[5]=g*l+p,e[9]=d*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const p=o*c,d=o*l,x=a*c,g=a*l;e[0]=c*h,e[4]=g-p*f,e[8]=x*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*f+x,e[10]=p-g*f}else if(t.order==="XZY"){const p=o*c,d=o*l,x=a*c,g=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=p*f+g,e[5]=o*h,e[9]=d*f-x,e[2]=x*f-d,e[6]=a*h,e[10]=g*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Tu,t,Au)}lookAt(t,e,n){const s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Si.crossVectors(n,vn),Si.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Si.crossVectors(n,vn)),Si.normalize(),Cr.crossVectors(vn,Si),s[0]=Si.x,s[4]=Cr.x,s[8]=vn.x,s[1]=Si.y,s[5]=Cr.y,s[9]=vn.y,s[2]=Si.z,s[6]=Cr.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],p=n[9],d=n[13],x=n[2],g=n[6],m=n[10],u=n[14],M=n[3],b=n[7],v=n[11],I=n[15],S=s[0],A=s[4],C=s[8],_=s[12],y=s[1],N=s[5],B=s[9],H=s[13],st=s[2],$=s[6],at=s[10],ut=s[14],nt=s[3],bt=s[7],Rt=s[11],z=s[15];return r[0]=o*S+a*y+c*st+l*nt,r[4]=o*A+a*N+c*$+l*bt,r[8]=o*C+a*B+c*at+l*Rt,r[12]=o*_+a*H+c*ut+l*z,r[1]=h*S+f*y+p*st+d*nt,r[5]=h*A+f*N+p*$+d*bt,r[9]=h*C+f*B+p*at+d*Rt,r[13]=h*_+f*H+p*ut+d*z,r[2]=x*S+g*y+m*st+u*nt,r[6]=x*A+g*N+m*$+u*bt,r[10]=x*C+g*B+m*at+u*Rt,r[14]=x*_+g*H+m*ut+u*z,r[3]=M*S+b*y+v*st+I*nt,r[7]=M*A+b*N+v*$+I*bt,r[11]=M*C+b*B+v*at+I*Rt,r[15]=M*_+b*H+v*ut+I*z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],p=t[10],d=t[14],x=t[3],g=t[7],m=t[11],u=t[15];return x*(+r*c*f-s*l*f-r*a*p+n*l*p+s*a*d-n*c*d)+g*(+e*c*d-e*l*p+r*o*p-s*o*d+s*l*h-r*c*h)+m*(+e*l*f-e*a*d-r*o*f+n*o*d+r*a*h-n*l*h)+u*(-s*a*h-e*c*f+e*a*p+s*o*f-n*o*p+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],p=t[10],d=t[11],x=t[12],g=t[13],m=t[14],u=t[15],M=f*m*l-g*p*l+g*c*d-a*m*d-f*c*u+a*p*u,b=x*p*l-h*m*l-x*c*d+o*m*d+h*c*u-o*p*u,v=h*g*l-x*f*l+x*a*d-o*g*d-h*a*u+o*f*u,I=x*f*c-h*g*c-x*a*p+o*g*p+h*a*m-o*f*m,S=e*M+n*b+s*v+r*I;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/S;return t[0]=M*A,t[1]=(g*p*r-f*m*r-g*s*d+n*m*d+f*s*u-n*p*u)*A,t[2]=(a*m*r-g*c*r+g*s*l-n*m*l-a*s*u+n*c*u)*A,t[3]=(f*c*r-a*p*r-f*s*l+n*p*l+a*s*d-n*c*d)*A,t[4]=b*A,t[5]=(h*m*r-x*p*r+x*s*d-e*m*d-h*s*u+e*p*u)*A,t[6]=(x*c*r-o*m*r-x*s*l+e*m*l+o*s*u-e*c*u)*A,t[7]=(o*p*r-h*c*r+h*s*l-e*p*l-o*s*d+e*c*d)*A,t[8]=v*A,t[9]=(x*f*r-h*g*r-x*n*d+e*g*d+h*n*u-e*f*u)*A,t[10]=(o*g*r-x*a*r+x*n*l-e*g*l-o*n*u+e*a*u)*A,t[11]=(h*a*r-o*f*r-h*n*l+e*f*l+o*n*d-e*a*d)*A,t[12]=I*A,t[13]=(h*g*s-x*f*s+x*n*p-e*g*p-h*n*m+e*f*m)*A,t[14]=(x*a*s-o*g*s-x*n*c+e*g*c+o*n*m-e*a*m)*A,t[15]=(o*f*s-h*a*s+h*n*c-e*f*c-o*n*p+e*a*p)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,p=r*l,d=r*h,x=r*f,g=o*h,m=o*f,u=a*f,M=c*l,b=c*h,v=c*f,I=n.x,S=n.y,A=n.z;return s[0]=(1-(g+u))*I,s[1]=(d+v)*I,s[2]=(x-b)*I,s[3]=0,s[4]=(d-v)*S,s[5]=(1-(p+u))*S,s[6]=(m+M)*S,s[7]=0,s[8]=(x+b)*A,s[9]=(m-M)*A,s[10]=(1-(p+g))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=us.set(s[0],s[1],s[2]).length();const o=us.set(s[4],s[5],s[6]).length(),a=us.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],zn.copy(this);const l=1/r,h=1/o,f=1/a;return zn.elements[0]*=l,zn.elements[1]*=l,zn.elements[2]*=l,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=f,zn.elements[9]*=f,zn.elements[10]*=f,e.setFromRotationMatrix(zn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=$n,c=!1){const l=this.elements,h=2*r/(e-t),f=2*r/(n-s),p=(e+t)/(e-t),d=(n+s)/(n-s);let x,g;if(c)x=r/(o-r),g=o*r/(o-r);else if(a===$n)x=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ao)x=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=$n,c=!1){const l=this.elements,h=2/(e-t),f=2/(n-s),p=-(e+t)/(e-t),d=-(n+s)/(n-s);let x,g;if(c)x=1/(o-r),g=o/(o-r);else if(a===$n)x=-2/(o-r),g=-(o+r)/(o-r);else if(a===ao)x=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const us=new k,zn=new be,Tu=new k(0,0,0),Au=new k(1,1,1),Si=new k,Cr=new k,vn=new k,kl=new be,Hl=new En;class On{constructor(t=0,e=0,n=0,s=On.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],p=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-de(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(de(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return kl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hl.setFromEuler(this),this.setFromQuaternion(Hl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}On.DEFAULT_ORDER="XYZ";class lh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ru=0;const Vl=new k,fs=new En,ci=new be,Pr=new k,Ys=new k,Cu=new k,Pu=new En,Gl=new k(1,0,0),Wl=new k(0,1,0),Xl=new k(0,0,1),Yl={type:"added"},Lu={type:"removed"},ds={type:"childadded",child:null},Do={type:"childremoved",child:null};class Ye extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ye.DEFAULT_UP.clone();const t=new k,e=new On,n=new En,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new me}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=Ye.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.multiply(fs),this}rotateOnWorldAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.premultiply(fs),this}rotateX(t){return this.rotateOnAxis(Gl,t)}rotateY(t){return this.rotateOnAxis(Wl,t)}rotateZ(t){return this.rotateOnAxis(Xl,t)}translateOnAxis(t,e){return Vl.copy(t).applyQuaternion(this.quaternion),this.position.add(Vl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gl,t)}translateY(t){return this.translateOnAxis(Wl,t)}translateZ(t){return this.translateOnAxis(Xl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Pr.copy(t):Pr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(Ys,Pr,this.up):ci.lookAt(Pr,Ys,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),fs.setFromRotationMatrix(ci),this.quaternion.premultiply(fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yl),ds.child=t,this.dispatchEvent(ds),ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lu),Do.child=t,this.dispatchEvent(Do),Do.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yl),ds.child=t,this.dispatchEvent(ds),ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,t,Cu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,Pu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),p=o(t.skeletons),d=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ye.DEFAULT_UP=new k(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Bn=new k,hi=new k,qo=new k,ui=new k,ps=new k,ms=new k,Zl=new k,Uo=new k,No=new k,Oo=new k,Fo=new Ie,zo=new Ie,Bo=new Ie;class Dn{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Bn.subVectors(t,e),s.cross(Bn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Bn.subVectors(s,e),hi.subVectors(n,e),qo.subVectors(t,e);const o=Bn.dot(Bn),a=Bn.dot(hi),c=Bn.dot(qo),l=hi.dot(hi),h=hi.dot(qo),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;const p=1/f,d=(l*c-a*h)*p,x=(o*h-a*c)*p;return r.set(1-d-x,x,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ui)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ui.x),c.addScaledVector(o,ui.y),c.addScaledVector(a,ui.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Fo.setScalar(0),zo.setScalar(0),Bo.setScalar(0),Fo.fromBufferAttribute(t,e),zo.fromBufferAttribute(t,n),Bo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Fo,r.x),o.addScaledVector(zo,r.y),o.addScaledVector(Bo,r.z),o}static isFrontFacing(t,e,n,s){return Bn.subVectors(n,e),hi.subVectors(t,e),Bn.cross(hi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Bn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Dn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Dn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Dn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Dn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Dn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;ps.subVectors(s,n),ms.subVectors(r,n),Uo.subVectors(t,n);const c=ps.dot(Uo),l=ms.dot(Uo);if(c<=0&&l<=0)return e.copy(n);No.subVectors(t,s);const h=ps.dot(No),f=ms.dot(No);if(h>=0&&f<=h)return e.copy(s);const p=c*f-h*l;if(p<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(ps,o);Oo.subVectors(t,r);const d=ps.dot(Oo),x=ms.dot(Oo);if(x>=0&&d<=x)return e.copy(r);const g=d*l-c*x;if(g<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(ms,a);const m=h*x-d*f;if(m<=0&&f-h>=0&&d-x>=0)return Zl.subVectors(r,s),a=(f-h)/(f-h+(d-x)),e.copy(s).addScaledVector(Zl,a);const u=1/(m+g+p);return o=g*u,a=p*u,e.copy(n).addScaledVector(ps,o).addScaledVector(ms,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ch={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},Lr={h:0,s:0,l:0};function ko(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class pe{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=we.workingColorSpace){if(t=cl(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ko(o,r,t+1/3),this.g=ko(o,r,t),this.b=ko(o,r,t-1/3)}return we.colorSpaceToWorking(this,s),this}setStyle(t,e=Xe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){const n=ch[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xi(t.r),this.g=xi(t.g),this.b=xi(t.b),this}copyLinearToSRGB(t){return this.r=Is(t.r),this.g=Is(t.g),this.b=Is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return we.workingToColorSpace(nn.copy(this),t),Math.round(de(nn.r*255,0,255))*65536+Math.round(de(nn.g*255,0,255))*256+Math.round(de(nn.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(nn.copy(this),e);const n=nn.r,s=nn.g,r=nn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=Xe){we.workingToColorSpace(nn.copy(this),t);const e=nn.r,n=nn.g,s=nn.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(wi),this.setHSL(wi.h+t,wi.s+e,wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(wi),t.getHSL(Lr);const n=or(wi.h,Lr.h,e),s=or(wi.s,Lr.s,e),r=or(wi.l,Lr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const nn=new pe;pe.NAMES=ch;let Iu=0;class Oi extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=ti(),this.name="",this.type="Material",this.blending=Ls,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=aa,this.blendDst=la,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ql,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ls&&(n.blending=this.blending),this.side!==Di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==aa&&(n.blendSrc=this.blendSrc),this.blendDst!==la&&(n.blendDst=this.blendDst),this.blendEquation!==Yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Us&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ql&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Tn extends Oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const We=new k,Ir=new St;let Du=0;class Nn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Du++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Za,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ir.fromBufferAttribute(this,e),Ir.applyMatrix3(t),this.setXY(e,Ir.x,Ir.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=kn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=kn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=kn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=kn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=kn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),s=Ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),s=Ae(s,this.array),r=Ae(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Za&&(t.usage=this.usage),t}}class hh extends Nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class uh extends Nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class he extends Nn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let qu=0;const Pn=new be,Ho=new Ye,gs=new k,yn=new is,Zs=new is,$e=new k;class De extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(oh(t)?uh:hh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new me().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,n){return Pn.makeTranslation(t,e,n),this.applyMatrix4(Pn),this}scale(t,e,n){return Pn.makeScale(t,e,n),this.applyMatrix4(Pn),this}lookAt(t){return Ho.lookAt(t),Ho.updateMatrix(),this.applyMatrix4(Ho.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new he(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ks);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){const n=this.boundingSphere.center;if(yn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Zs.setFromBufferAttribute(a),this.morphTargetsRelative?($e.addVectors(yn.min,Zs.min),yn.expandByPoint($e),$e.addVectors(yn.max,Zs.max),yn.expandByPoint($e)):(yn.expandByPoint(Zs.min),yn.expandByPoint(Zs.max))}yn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)$e.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared($e));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)$e.fromBufferAttribute(a,l),c&&(gs.fromBufferAttribute(t,l),$e.add(gs)),s=Math.max(s,n.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new k,c[C]=new k;const l=new k,h=new k,f=new k,p=new St,d=new St,x=new St,g=new k,m=new k;function u(C,_,y){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,_),f.fromBufferAttribute(n,y),p.fromBufferAttribute(r,C),d.fromBufferAttribute(r,_),x.fromBufferAttribute(r,y),h.sub(l),f.sub(l),d.sub(p),x.sub(p);const N=1/(d.x*x.y-x.x*d.y);isFinite(N)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(f,-d.y).multiplyScalar(N),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-x.x).multiplyScalar(N),a[C].add(g),a[_].add(g),a[y].add(g),c[C].add(m),c[_].add(m),c[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,_=M.length;C<_;++C){const y=M[C],N=y.start,B=y.count;for(let H=N,st=N+B;H<st;H+=3)u(t.getX(H+0),t.getX(H+1),t.getX(H+2))}const b=new k,v=new k,I=new k,S=new k;function A(C){I.fromBufferAttribute(s,C),S.copy(I);const _=a[C];b.copy(_),b.sub(I.multiplyScalar(I.dot(_))).normalize(),v.crossVectors(S,_);const N=v.dot(c[C])<0?-1:1;o.setXYZW(C,b.x,b.y,b.z,N)}for(let C=0,_=M.length;C<_;++C){const y=M[C],N=y.start,B=y.count;for(let H=N,st=N+B;H<st;H+=3)A(t.getX(H+0)),A(t.getX(H+1)),A(t.getX(H+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);const s=new k,r=new k,o=new k,a=new k,c=new k,l=new k,h=new k,f=new k;if(t)for(let p=0,d=t.count;p<d;p+=3){const x=t.getX(p+0),g=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,d=e.count;p<d;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,f=a.normalized,p=new l.constructor(c.length*h);let d=0,x=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?d=c[g]*a.data.stride+a.offset:d=c[g]*h;for(let u=0;u<h;u++)p[x++]=l[d++]}return new Nn(p,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new De,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){const p=l[h],d=t(p,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,p=l.length;f<p;f++){const d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],f=r[l];for(let p=0,d=f.length;p<d;p++)h.push(f[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const jl=new be,ki=new ul,Dr=new ks,Kl=new k,qr=new k,Ur=new k,Nr=new k,Vo=new k,Or=new k,Jl=new k,Fr=new k;class _e extends Ye{constructor(t=new De,e=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Or.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],f=r[c];h!==0&&(Vo.fromBufferAttribute(f,t),o?Or.addScaledVector(Vo,h):Or.addScaledVector(Vo.sub(e),h))}e.add(Or)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Dr.copy(n.boundingSphere),Dr.applyMatrix4(r),ki.copy(t.ray).recast(t.near),!(Dr.containsPoint(ki.origin)===!1&&(ki.intersectSphere(Dr,Kl)===null||ki.origin.distanceToSquared(Kl)>(t.far-t.near)**2))&&(jl.copy(r).invert(),ki.copy(t.ray).applyMatrix4(jl),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ki)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=p.length;x<g;x++){const m=p[x],u=o[m.materialIndex],M=Math.max(m.start,d.start),b=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=M,I=b;v<I;v+=3){const S=a.getX(v),A=a.getX(v+1),C=a.getX(v+2);s=zr(this,u,t,n,l,h,f,S,A,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const x=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let m=x,u=g;m<u;m+=3){const M=a.getX(m),b=a.getX(m+1),v=a.getX(m+2);s=zr(this,o,t,n,l,h,f,M,b,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,g=p.length;x<g;x++){const m=p[x],u=o[m.materialIndex],M=Math.max(m.start,d.start),b=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=M,I=b;v<I;v+=3){const S=v,A=v+1,C=v+2;s=zr(this,u,t,n,l,h,f,S,A,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const x=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let m=x,u=g;m<u;m+=3){const M=m,b=m+1,v=m+2;s=zr(this,o,t,n,l,h,f,M,b,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Uu(i,t,e,n,s,r,o,a){let c;if(t.side===hn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Di,a),c===null)return null;Fr.copy(a),Fr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Fr);return l<e.near||l>e.far?null:{distance:l,point:Fr.clone(),object:i}}function zr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,qr),i.getVertexPosition(c,Ur),i.getVertexPosition(l,Nr);const h=Uu(i,t,e,n,qr,Ur,Nr,Jl);if(h){const f=new k;Dn.getBarycoord(Jl,qr,Ur,Nr,f),s&&(h.uv=Dn.getInterpolatedAttribute(s,a,c,l,f,new St)),r&&(h.uv1=Dn.getInterpolatedAttribute(r,a,c,l,f,new St)),o&&(h.normal=Dn.getInterpolatedAttribute(o,a,c,l,f,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const p={a,b:c,c:l,normal:new k,materialIndex:0};Dn.getNormal(qr,Ur,Nr,p.normal),h.face=p,h.barycoord=f}return h}class Xn extends De{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],f=[];let p=0,d=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(f,2));function x(g,m,u,M,b,v,I,S,A,C,_){const y=v/A,N=I/C,B=v/2,H=I/2,st=S/2,$=A+1,at=C+1;let ut=0,nt=0;const bt=new k;for(let Rt=0;Rt<at;Rt++){const z=Rt*N-H;for(let G=0;G<$;G++){const R=G*y-B;bt[g]=R*M,bt[m]=z*b,bt[u]=st,l.push(bt.x,bt.y,bt.z),bt[g]=0,bt[m]=0,bt[u]=S>0?1:-1,h.push(bt.x,bt.y,bt.z),f.push(G/A),f.push(1-Rt/C),ut+=1}}for(let Rt=0;Rt<C;Rt++)for(let z=0;z<A;z++){const G=p+z+$*Rt,R=p+z+$*(Rt+1),j=p+(z+1)+$*(Rt+1),F=p+(z+1)+$*Rt;c.push(G,R,F),c.push(R,j,F),nt+=6}a.addGroup(d,nt,_),d+=nt,p+=ut}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function zs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ln(i){const t={};for(let e=0;e<i.length;e++){const n=zs(i[e]);for(const s in n)t[s]=n[s]}return t}function Nu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function fh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}const Ou={clone:zs,merge:ln};var Fu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qi extends Oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fu,this.fragmentShader=zu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zs(t.uniforms),this.uniformsGroups=Nu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class dh extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ei=new k,$l=new St,Ql=new St;class Mn extends dh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=dr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(rr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return dr*2*Math.atan(Math.tan(rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,$l,Ql),e.subVectors(Ql,$l)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(rr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const xs=-90,_s=1;class Bu extends Ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Mn(xs,_s,t,e);s.layers=this.layers,this.add(s);const r=new Mn(xs,_s,t,e);r.layers=this.layers,this.add(r);const o=new Mn(xs,_s,t,e);o.layers=this.layers,this.add(o);const a=new Mn(xs,_s,t,e);a.layers=this.layers,this.add(a);const c=new Mn(xs,_s,t,e);c.layers=this.layers,this.add(c);const l=new Mn(xs,_s,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===$n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ao)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,p,d),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class ph extends rn{constructor(t=[],e=Ns,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ku extends ts{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ph(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xn(5,5,5),r=new qi({name:"CubemapFromEquirect",uniforms:zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:Pi});r.uniforms.tEquirect.value=e;const o=new _e(s,r),a=e.minFilter;return e.minFilter===Ji&&(e.minFilter=Kn),new Bu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class ae extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Hu={type:"move"};class Go{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,n),u=this._getHandJoint(l,g);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],p=h.position.distanceTo(f.position),d=.02,x=.005;l.inputState.pinching&&p>d+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=d-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hu)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class fl{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new pe(t),this.near=e,this.far=n}clone(){return new fl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class mh extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Vu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Za,this.updateRanges=[],this.version=0,this.uuid=ti()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const an=new k;class co{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=kn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ae(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=kn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=kn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=kn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=kn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),s=Ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),s=Ae(s,this.array),r=Ae(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Nn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new co(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class dl extends Oi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let vs;const js=new k,ys=new k,bs=new k,Ms=new St,Ks=new St,gh=new be,Br=new k,Js=new k,kr=new k,tc=new St,Wo=new St,ec=new St;class xh extends Ye{constructor(t=new dl){if(super(),this.isSprite=!0,this.type="Sprite",vs===void 0){vs=new De;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Vu(e,5);vs.setIndex([0,1,2,0,2,3]),vs.setAttribute("position",new co(n,3,0,!1)),vs.setAttribute("uv",new co(n,2,3,!1))}this.geometry=vs,this.material=t,this.center=new St(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ys.setFromMatrixScale(this.matrixWorld),gh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),bs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ys.multiplyScalar(-bs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Hr(Br.set(-.5,-.5,0),bs,o,ys,s,r),Hr(Js.set(.5,-.5,0),bs,o,ys,s,r),Hr(kr.set(.5,.5,0),bs,o,ys,s,r),tc.set(0,0),Wo.set(1,0),ec.set(1,1);let a=t.ray.intersectTriangle(Br,Js,kr,!1,js);if(a===null&&(Hr(Js.set(-.5,.5,0),bs,o,ys,s,r),Wo.set(0,1),a=t.ray.intersectTriangle(Br,kr,Js,!1,js),a===null))return;const c=t.ray.origin.distanceTo(js);c<t.near||c>t.far||e.push({distance:c,point:js.clone(),uv:Dn.getInterpolation(js,Br,Js,kr,tc,Wo,ec,new St),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Hr(i,t,e,n,s,r){Ms.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ks.x=r*Ms.x-s*Ms.y,Ks.y=s*Ms.x+r*Ms.y):Ks.copy(Ms),i.copy(t),i.x+=Ks.x,i.y+=Ks.y,i.applyMatrix4(gh)}class Gu extends rn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=wn,h=wn,f,p){super(null,o,a,c,l,h,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class nc extends Nn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ss=new be,ic=new be,Vr=[],sc=new is,Wu=new be,$s=new _e,Qs=new ks;class go extends _e{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new nc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new is),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ss),sc.copy(t.boundingBox).applyMatrix4(Ss),this.boundingBox.union(sc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ks),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ss),Qs.copy(t.boundingSphere).applyMatrix4(Ss),this.boundingSphere.union(Qs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if($s.geometry=this.geometry,$s.material=this.material,$s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qs.copy(this.boundingSphere),Qs.applyMatrix4(n),t.ray.intersectsSphere(Qs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ss),ic.multiplyMatrices(n,Ss),$s.matrixWorld=ic,$s.raycast(t,Vr);for(let o=0,a=Vr.length;o<a;o++){const c=Vr[o];c.instanceId=r,c.object=this,e.push(c)}Vr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new nc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gu(new Float32Array(s*this.count),s,this.count,sl,Jn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Xo=new k,Xu=new k,Yu=new me;class Ri{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Xo.subVectors(n,e).cross(Xu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Xo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Yu.getNormalMatrix(t),s=this.coplanarPoint(Xo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Hi=new ks,Zu=new St(.5,.5),Gr=new k;class pl{constructor(t=new Ri,e=new Ri,n=new Ri,s=new Ri,r=new Ri,o=new Ri){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$n,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],p=r[6],d=r[7],x=r[8],g=r[9],m=r[10],u=r[11],M=r[12],b=r[13],v=r[14],I=r[15];if(s[0].setComponents(l-o,d-h,u-x,I-M).normalize(),s[1].setComponents(l+o,d+h,u+x,I+M).normalize(),s[2].setComponents(l+a,d+f,u+g,I+b).normalize(),s[3].setComponents(l-a,d-f,u-g,I-b).normalize(),n)s[4].setComponents(c,p,m,v).normalize(),s[5].setComponents(l-c,d-p,u-m,I-v).normalize();else if(s[4].setComponents(l-c,d-p,u-m,I-v).normalize(),e===$n)s[5].setComponents(l+c,d+p,u+m,I+v).normalize();else if(e===ao)s[5].setComponents(c,p,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(t){Hi.center.set(0,0,0);const e=Zu.distanceTo(t.center);return Hi.radius=.7071067811865476+e,Hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Gr.x=s.normal.x>0?t.max.x:t.min.x,Gr.y=s.normal.y>0?t.max.y:t.min.y,Gr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Gr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class _h extends Oi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ho=new k,uo=new k,rc=new be,tr=new ul,Wr=new ks,Yo=new k,oc=new k;class ju extends Ye{constructor(t=new De,e=new _h){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ho.fromBufferAttribute(e,s-1),uo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ho.distanceTo(uo);t.setAttribute("lineDistance",new he(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(s),Wr.radius+=r,t.ray.intersectsSphere(Wr)===!1)return;rc.copy(s).invert(),tr.copy(t.ray).applyMatrix4(rc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let g=d,m=x-1;g<m;g+=l){const u=h.getX(g),M=h.getX(g+1),b=Xr(this,t,tr,c,u,M,g);b&&e.push(b)}if(this.isLineLoop){const g=h.getX(x-1),m=h.getX(d),u=Xr(this,t,tr,c,g,m,x-1);u&&e.push(u)}}else{const d=Math.max(0,o.start),x=Math.min(p.count,o.start+o.count);for(let g=d,m=x-1;g<m;g+=l){const u=Xr(this,t,tr,c,g,g+1,g);u&&e.push(u)}if(this.isLineLoop){const g=Xr(this,t,tr,c,x-1,d,x-1);g&&e.push(g)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Xr(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(ho.fromBufferAttribute(a,s),uo.fromBufferAttribute(a,r),e.distanceSqToSegment(ho,uo,Yo,oc)>n)return;Yo.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Yo);if(!(l<t.near||l>t.far))return{distance:l,point:oc.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const ac=new k,lc=new k;class Ku extends ju{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)ac.fromBufferAttribute(e,s),lc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ac.distanceTo(lc);t.setAttribute("lineDistance",new he(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ui extends rn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class vh extends rn{constructor(t,e,n=Qi,s,r,o,a=wn,c=wn,l,h=ur,f=1){if(h!==ur&&h!==fr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:t,height:e,depth:f};super(p,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new hl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class yh extends rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class $i extends De{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new k,h=new St;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){const d=n+f/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(a,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $i(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Pe extends De{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],p=[],d=[];let x=0;const g=[],m=n/2;let u=0;M(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new he(f,3)),this.setAttribute("normal",new he(p,3)),this.setAttribute("uv",new he(d,2));function M(){const v=new k,I=new k;let S=0;const A=(e-t)/n;for(let C=0;C<=r;C++){const _=[],y=C/r,N=y*(e-t)+t;for(let B=0;B<=s;B++){const H=B/s,st=H*c+a,$=Math.sin(st),at=Math.cos(st);I.x=N*$,I.y=-y*n+m,I.z=N*at,f.push(I.x,I.y,I.z),v.set($,A,at).normalize(),p.push(v.x,v.y,v.z),d.push(H,1-y),_.push(x++)}g.push(_)}for(let C=0;C<s;C++)for(let _=0;_<r;_++){const y=g[_][C],N=g[_+1][C],B=g[_+1][C+1],H=g[_][C+1];(t>0||_!==0)&&(h.push(y,N,H),S+=3),(e>0||_!==r-1)&&(h.push(N,B,H),S+=3)}l.addGroup(u,S,0),u+=S}function b(v){const I=x,S=new St,A=new k;let C=0;const _=v===!0?t:e,y=v===!0?1:-1;for(let B=1;B<=s;B++)f.push(0,m*y,0),p.push(0,y,0),d.push(.5,.5),x++;const N=x;for(let B=0;B<=s;B++){const st=B/s*c+a,$=Math.cos(st),at=Math.sin(st);A.x=_*at,A.y=m*y,A.z=_*$,f.push(A.x,A.y,A.z),p.push(0,y,0),S.x=$*.5+.5,S.y=at*.5*y+.5,d.push(S.x,S.y),x++}for(let B=0;B<s;B++){const H=I+B,st=N+B;v===!0?h.push(st,st+1,H):h.push(st+1,st,H),C+=3}l.addGroup(u,C,v===!0?1:2),u+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class pn extends Pe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new pn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ml extends De{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(r.slice(),3)),this.setAttribute("uv",new he(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const b=new k,v=new k,I=new k;for(let S=0;S<e.length;S+=3)d(e[S+0],b),d(e[S+1],v),d(e[S+2],I),c(b,v,I,M)}function c(M,b,v,I){const S=I+1,A=[];for(let C=0;C<=S;C++){A[C]=[];const _=M.clone().lerp(v,C/S),y=b.clone().lerp(v,C/S),N=S-C;for(let B=0;B<=N;B++)B===0&&C===S?A[C][B]=_:A[C][B]=_.clone().lerp(y,B/N)}for(let C=0;C<S;C++)for(let _=0;_<2*(S-C)-1;_++){const y=Math.floor(_/2);_%2===0?(p(A[C][y+1]),p(A[C+1][y]),p(A[C][y])):(p(A[C][y+1]),p(A[C+1][y+1]),p(A[C+1][y]))}}function l(M){const b=new k;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(M),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function h(){const M=new k;for(let b=0;b<r.length;b+=3){M.x=r[b+0],M.y=r[b+1],M.z=r[b+2];const v=m(M)/2/Math.PI+.5,I=u(M)/Math.PI+.5;o.push(v,1-I)}x(),f()}function f(){for(let M=0;M<o.length;M+=6){const b=o[M+0],v=o[M+2],I=o[M+4],S=Math.max(b,v,I),A=Math.min(b,v,I);S>.9&&A<.1&&(b<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),I<.2&&(o[M+4]+=1))}}function p(M){r.push(M.x,M.y,M.z)}function d(M,b){const v=M*3;b.x=t[v+0],b.y=t[v+1],b.z=t[v+2]}function x(){const M=new k,b=new k,v=new k,I=new k,S=new St,A=new St,C=new St;for(let _=0,y=0;_<r.length;_+=9,y+=6){M.set(r[_+0],r[_+1],r[_+2]),b.set(r[_+3],r[_+4],r[_+5]),v.set(r[_+6],r[_+7],r[_+8]),S.set(o[y+0],o[y+1]),A.set(o[y+2],o[y+3]),C.set(o[y+4],o[y+5]),I.copy(M).add(b).add(v).divideScalar(3);const N=m(I);g(S,y+0,M,N),g(A,y+2,b,N),g(C,y+4,v,N)}}function g(M,b,v,I){I<0&&M.x===1&&(o[b]=M.x-1),v.x===0&&v.z===0&&(o[b]=I/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function u(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ml(t.vertices,t.indices,t.radius,t.details)}}class ri{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],p=n[s+1]-h,d=(o-h)/p;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new St:new k);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new k,s=[],r=[],o=[],a=new k,c=new be;for(let d=0;d<=t;d++){const x=d/t;s[d]=this.getTangentAt(x,new k)}r[0]=new k,o[0]=new k;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const x=Math.acos(de(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,x))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(de(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],d*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class gl extends ri{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new St){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=c-this.aX,d=l-this.aY;c=p*h-d*f+this.aX,l=p*f+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ju extends gl{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function xl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let p=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+f)+(c-a)/f;p*=h,d*=h,s(o,a,p,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Yr=new k,Zo=new xl,jo=new xl,Ko=new xl;class Te extends ri{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Yr.subVectors(s[0],s[1]).add(s[0]),l=Yr);const f=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Yr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Yr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let x=Math.pow(l.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(p),d),m=Math.pow(p.distanceToSquared(h),d);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),Zo.initNonuniformCatmullRom(l.x,f.x,p.x,h.x,x,g,m),jo.initNonuniformCatmullRom(l.y,f.y,p.y,h.y,x,g,m),Ko.initNonuniformCatmullRom(l.z,f.z,p.z,h.z,x,g,m)}else this.curveType==="catmullrom"&&(Zo.initCatmullRom(l.x,f.x,p.x,h.x,this.tension),jo.initCatmullRom(l.y,f.y,p.y,h.y,this.tension),Ko.initCatmullRom(l.z,f.z,p.z,h.z,this.tension));return n.set(Zo.calc(c),jo.calc(c),Ko.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function cc(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function $u(i,t){const e=1-i;return e*e*t}function Qu(i,t){return 2*(1-i)*i*t}function tf(i,t){return i*i*t}function ar(i,t,e,n){return $u(i,t)+Qu(i,e)+tf(i,n)}function ef(i,t){const e=1-i;return e*e*e*t}function nf(i,t){const e=1-i;return 3*e*e*i*t}function sf(i,t){return 3*(1-i)*i*i*t}function rf(i,t){return i*i*i*t}function lr(i,t,e,n,s){return ef(i,t)+nf(i,e)+sf(i,n)+rf(i,s)}class bh extends ri{constructor(t=new St,e=new St,n=new St,s=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new St){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(lr(t,s.x,r.x,o.x,a.x),lr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class of extends ri{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(lr(t,s.x,r.x,o.x,a.x),lr(t,s.y,r.y,o.y,a.y),lr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Mh extends ri{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class af extends ri{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sh extends ri{constructor(t=new St,e=new St,n=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new St){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ar(t,s.x,r.x,o.x),ar(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _l extends ri{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ar(t,s.x,r.x,o.x),ar(t,s.y,r.y,o.y),ar(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wh extends ri{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(cc(a,c.x,l.x,h.x,f.x),cc(a,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new St().fromArray(s))}return this}}var fo=Object.freeze({__proto__:null,ArcCurve:Ju,CatmullRomCurve3:Te,CubicBezierCurve:bh,CubicBezierCurve3:of,EllipseCurve:gl,LineCurve:Mh,LineCurve3:af,QuadraticBezierCurve:Sh,QuadraticBezierCurve3:_l,SplineCurve:wh});class lf extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new fo[s.type]().fromJSON(s))}return this}}class mr extends lf{constructor(t){super(),this.type="Path",this.currentPoint=new St,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Mh(this.currentPoint.clone(),new St(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Sh(this.currentPoint.clone(),new St(t,e),new St(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new bh(this.currentPoint.clone(),new St(t,e),new St(n,s),new St(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new wh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new gl(t,e,n,s,r,o,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Be extends mr{constructor(t){super(t),this.uuid=ti(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new mr().fromJSON(s))}return this}}function cf(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Eh(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=pf(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let h=-1/0,f=-1/0;for(let p=e;p<s;p+=e){const d=i[p],x=i[p+1];d<a&&(a=d),x<c&&(c=x),d>h&&(h=d),x>f&&(f=x)}l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return gr(r,o,e,a,c,l,0),o}function Eh(i,t,e,n,s){let r;if(s===Ef(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=hc(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=hc(o/n|0,i[o],i[o+1],r);return r&&Bs(r,r.next)&&(_r(r),r=r.next),r}function es(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Bs(e,e.next)||ke(e.prev,e,e.next)===0)){if(_r(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function gr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&vf(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?uf(i,n,s,r):hf(i)){t.push(c.i,i.i,l.i),_r(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=ff(es(i),t),gr(i,t,e,n,s,r,2)):o===2&&df(i,t,e,n,s,r):gr(es(i),t,e,n,s,r,1);break}}}function hf(i){const t=i.prev,e=i,n=i.next;if(ke(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),f=Math.min(a,c,l),p=Math.max(s,r,o),d=Math.max(a,c,l);let x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=p&&x.y>=f&&x.y<=d&&ir(s,a,r,c,o,l,x.x,x.y)&&ke(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function uf(i,t,e,n){const s=i.prev,r=i,o=i.next;if(ke(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,p=o.y,d=Math.min(a,c,l),x=Math.min(h,f,p),g=Math.max(a,c,l),m=Math.max(h,f,p),u=ja(d,x,t,e,n),M=ja(g,m,t,e,n);let b=i.prevZ,v=i.nextZ;for(;b&&b.z>=u&&v&&v.z<=M;){if(b.x>=d&&b.x<=g&&b.y>=x&&b.y<=m&&b!==s&&b!==o&&ir(a,h,c,f,l,p,b.x,b.y)&&ke(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=d&&v.x<=g&&v.y>=x&&v.y<=m&&v!==s&&v!==o&&ir(a,h,c,f,l,p,v.x,v.y)&&ke(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=u;){if(b.x>=d&&b.x<=g&&b.y>=x&&b.y<=m&&b!==s&&b!==o&&ir(a,h,c,f,l,p,b.x,b.y)&&ke(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=M;){if(v.x>=d&&v.x<=g&&v.y>=x&&v.y<=m&&v!==s&&v!==o&&ir(a,h,c,f,l,p,v.x,v.y)&&ke(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function ff(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Bs(n,s)&&Ah(n,e,e.next,s)&&xr(n,s)&&xr(s,n)&&(t.push(n.i,e.i,s.i),_r(e),_r(e.next),e=i=s),e=e.next}while(e!==i);return es(e)}function df(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Mf(o,a)){let c=Rh(o,a);o=es(o,o.next),c=es(c,c.next),gr(o,t,e,n,s,r,0),gr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function pf(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Eh(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(bf(l))}s.sort(mf);for(let r=0;r<s.length;r++)e=gf(s[r],e);return e}function mf(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function gf(i,t){const e=xf(i,t);if(!e)return t;const n=Rh(e,i);return es(n,n.next),es(e,e.next)}function xf(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(Bs(i,e))return e;do{if(Bs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Th(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){const f=Math.abs(s-e.y)/(n-e.x);xr(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&_f(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function _f(i,t){return ke(i.prev,i,t.prev)<0&&ke(t.next,i,i.next)<0}function vf(i,t,e,n){let s=i;do s.z===0&&(s.z=ja(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,yf(s)}function yf(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function ja(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function bf(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Th(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function ir(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Th(i,t,e,n,s,r,o,a)}function Mf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Sf(i,t)&&(xr(i,t)&&xr(t,i)&&wf(i,t)&&(ke(i.prev,i,t.prev)||ke(i,t.prev,t))||Bs(i,t)&&ke(i.prev,i,i.next)>0&&ke(t.prev,t,t.next)>0)}function ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Bs(i,t){return i.x===t.x&&i.y===t.y}function Ah(i,t,e,n){const s=jr(ke(i,t,e)),r=jr(ke(i,t,n)),o=jr(ke(e,n,i)),a=jr(ke(e,n,t));return!!(s!==r&&o!==a||s===0&&Zr(i,e,t)||r===0&&Zr(i,n,t)||o===0&&Zr(e,i,n)||a===0&&Zr(e,t,n))}function Zr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function jr(i){return i>0?1:i<0?-1:0}function Sf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ah(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function xr(i,t){return ke(i.prev,i,i.next)<0?ke(i,t,i.next)>=0&&ke(i,i.prev,t)>=0:ke(i,t,i.prev)<0||ke(i,i.next,t)<0}function wf(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Rh(i,t){const e=Ka(i.i,i.x,i.y),n=Ka(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function hc(i,t,e,n){const s=Ka(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function _r(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ka(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ef(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Tf{static triangulate(t,e,n=2){return cf(t,e,n)}}class Qn{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Qn.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];uc(t),fc(n,t);let o=t.length;e.forEach(uc);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,fc(n,e[c]);const a=Tf.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function uc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function fc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Qe extends De{constructor(t=new Be([new St(.5,.5),new St(-.5,.5),new St(-.5,-.5),new St(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new he(s,3)),this.setAttribute("uv",new he(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const u=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Af;let b,v=!1,I,S,A,C;u&&(b=u.getSpacedPoints(h),v=!0,p=!1,I=u.computeFrenetFrames(h,!1),S=new k,A=new k,C=new k),p||(m=0,d=0,x=0,g=0);const _=a.extractPoints(l);let y=_.shape;const N=_.holes;if(!Qn.isClockWise(y)){y=y.reverse();for(let V=0,W=N.length;V<W;V++){const Y=N[V];Qn.isClockWise(Y)&&(N[V]=Y.reverse())}}function H(V){const Y=10000000000000001e-36;let J=V[0];for(let ht=1;ht<=V.length;ht++){const lt=ht%V.length,pt=V[lt],Bt=pt.x-J.x,Ot=pt.y-J.y,P=Bt*Bt+Ot*Ot,T=Math.max(Math.abs(pt.x),Math.abs(pt.y),Math.abs(J.x),Math.abs(J.y)),et=Y*T*T;if(P<=et){V.splice(lt,1),ht--;continue}J=pt}}H(y),N.forEach(H);const st=N.length,$=y;for(let V=0;V<st;V++){const W=N[V];y=y.concat(W)}function at(V,W,Y){return W||console.error("THREE.ExtrudeGeometry: vec does not exist"),V.clone().addScaledVector(W,Y)}const ut=y.length;function nt(V,W,Y){let J,ht,lt;const pt=V.x-W.x,Bt=V.y-W.y,Ot=Y.x-V.x,P=Y.y-V.y,T=pt*pt+Bt*Bt,et=pt*P-Bt*Ot;if(Math.abs(et)>Number.EPSILON){const dt=Math.sqrt(T),wt=Math.sqrt(Ot*Ot+P*P),xt=W.x-Bt/dt,Kt=W.y+pt/dt,Lt=Y.x-P/wt,Jt=Y.y+Ot/wt,Yt=((Lt-xt)*P-(Jt-Kt)*Ot)/(pt*P-Bt*Ot);J=xt+pt*Yt-V.x,ht=Kt+Bt*Yt-V.y;const Pt=J*J+ht*ht;if(Pt<=2)return new St(J,ht);lt=Math.sqrt(Pt/2)}else{let dt=!1;pt>Number.EPSILON?Ot>Number.EPSILON&&(dt=!0):pt<-Number.EPSILON?Ot<-Number.EPSILON&&(dt=!0):Math.sign(Bt)===Math.sign(P)&&(dt=!0),dt?(J=-Bt,ht=pt,lt=Math.sqrt(T)):(J=pt,ht=Bt,lt=Math.sqrt(T/2))}return new St(J/lt,ht/lt)}const bt=[];for(let V=0,W=$.length,Y=W-1,J=V+1;V<W;V++,Y++,J++)Y===W&&(Y=0),J===W&&(J=0),bt[V]=nt($[V],$[Y],$[J]);const Rt=[];let z,G=bt.concat();for(let V=0,W=st;V<W;V++){const Y=N[V];z=[];for(let J=0,ht=Y.length,lt=ht-1,pt=J+1;J<ht;J++,lt++,pt++)lt===ht&&(lt=0),pt===ht&&(pt=0),z[J]=nt(Y[J],Y[lt],Y[pt]);Rt.push(z),G=G.concat(z)}let R;if(m===0)R=Qn.triangulateShape($,N);else{const V=[],W=[];for(let Y=0;Y<m;Y++){const J=Y/m,ht=d*Math.cos(J*Math.PI/2),lt=x*Math.sin(J*Math.PI/2)+g;for(let pt=0,Bt=$.length;pt<Bt;pt++){const Ot=at($[pt],bt[pt],lt);K(Ot.x,Ot.y,-ht),J===0&&V.push(Ot)}for(let pt=0,Bt=st;pt<Bt;pt++){const Ot=N[pt];z=Rt[pt];const P=[];for(let T=0,et=Ot.length;T<et;T++){const dt=at(Ot[T],z[T],lt);K(dt.x,dt.y,-ht),J===0&&P.push(dt)}J===0&&W.push(P)}}R=Qn.triangulateShape(V,W)}const j=R.length,F=x+g;for(let V=0;V<ut;V++){const W=p?at(y[V],G[V],F):y[V];v?(A.copy(I.normals[0]).multiplyScalar(W.x),S.copy(I.binormals[0]).multiplyScalar(W.y),C.copy(b[0]).add(A).add(S),K(C.x,C.y,C.z)):K(W.x,W.y,0)}for(let V=1;V<=h;V++)for(let W=0;W<ut;W++){const Y=p?at(y[W],G[W],F):y[W];v?(A.copy(I.normals[V]).multiplyScalar(Y.x),S.copy(I.binormals[V]).multiplyScalar(Y.y),C.copy(b[V]).add(A).add(S),K(C.x,C.y,C.z)):K(Y.x,Y.y,f/h*V)}for(let V=m-1;V>=0;V--){const W=V/m,Y=d*Math.cos(W*Math.PI/2),J=x*Math.sin(W*Math.PI/2)+g;for(let ht=0,lt=$.length;ht<lt;ht++){const pt=at($[ht],bt[ht],J);K(pt.x,pt.y,f+Y)}for(let ht=0,lt=N.length;ht<lt;ht++){const pt=N[ht];z=Rt[ht];for(let Bt=0,Ot=pt.length;Bt<Ot;Bt++){const P=at(pt[Bt],z[Bt],J);v?K(P.x,P.y+b[h-1].y,b[h-1].x+Y):K(P.x,P.y,f+Y)}}}q(),w();function q(){const V=s.length/3;if(p){let W=0,Y=ut*W;for(let J=0;J<j;J++){const ht=R[J];ct(ht[2]+Y,ht[1]+Y,ht[0]+Y)}W=h+m*2,Y=ut*W;for(let J=0;J<j;J++){const ht=R[J];ct(ht[0]+Y,ht[1]+Y,ht[2]+Y)}}else{for(let W=0;W<j;W++){const Y=R[W];ct(Y[2],Y[1],Y[0])}for(let W=0;W<j;W++){const Y=R[W];ct(Y[0]+ut*h,Y[1]+ut*h,Y[2]+ut*h)}}n.addGroup(V,s.length/3-V,0)}function w(){const V=s.length/3;let W=0;U($,W),W+=$.length;for(let Y=0,J=N.length;Y<J;Y++){const ht=N[Y];U(ht,W),W+=ht.length}n.addGroup(V,s.length/3-V,1)}function U(V,W){let Y=V.length;for(;--Y>=0;){const J=Y;let ht=Y-1;ht<0&&(ht=V.length-1);for(let lt=0,pt=h+m*2;lt<pt;lt++){const Bt=ut*lt,Ot=ut*(lt+1),P=W+J+Bt,T=W+ht+Bt,et=W+ht+Ot,dt=W+J+Ot;Mt(P,T,et,dt)}}}function K(V,W,Y){c.push(V),c.push(W),c.push(Y)}function ct(V,W,Y){O(V),O(W),O(Y);const J=s.length/3,ht=M.generateTopUV(n,s,J-3,J-2,J-1);E(ht[0]),E(ht[1]),E(ht[2])}function Mt(V,W,Y,J){O(V),O(W),O(J),O(W),O(Y),O(J);const ht=s.length/3,lt=M.generateSideWallUV(n,s,ht-6,ht-3,ht-2,ht-1);E(lt[0]),E(lt[1]),E(lt[3]),E(lt[1]),E(lt[2]),E(lt[3])}function O(V){s.push(c[V*3+0]),s.push(c[V*3+1]),s.push(c[V*3+2])}function E(V){r.push(V.x),r.push(V.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Rf(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new fo[s.type]().fromJSON(s)),new Qe(n,t.options)}}const Af={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new St(r,o),new St(a,c),new St(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],p=t[s*3],d=t[s*3+1],x=t[s*3+2],g=t[r*3],m=t[r*3+1],u=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new St(o,1-c),new St(l,1-f),new St(p,1-x),new St(g,1-u)]:[new St(a,1-c),new St(h,1-f),new St(d,1-x),new St(m,1-u)]}};function Rf(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ii extends ml{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ii(t.radius,t.detail)}}class vl extends De{constructor(t=[new St(0,-.5),new St(.5,0),new St(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=de(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,f=new k,p=new St,d=new k,x=new k,g=new k;let m=0,u=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,u=t[M+1].y-t[M].y,d.x=u*1,d.y=-m,d.z=u*0,g.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(g.x,g.y,g.z);break;default:m=t[M+1].x-t[M].x,u=t[M+1].y-t[M].y,d.x=u*1,d.y=-m,d.z=u*0,x.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),c.push(d.x,d.y,d.z),g.copy(x)}for(let M=0;M<=e;M++){const b=n+M*h*s,v=Math.sin(b),I=Math.cos(b);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*v,f.y=t[S].y,f.z=t[S].x*I,o.push(f.x,f.y,f.z),p.x=M/e,p.y=S/(t.length-1),a.push(p.x,p.y);const A=c[3*S+0]*v,C=c[3*S+1],_=c[3*S+0]*I;l.push(A,C,_)}}for(let M=0;M<e;M++)for(let b=0;b<t.length-1;b++){const v=b+M*t.length,I=v,S=v+t.length,A=v+t.length+1,C=v+1;r.push(I,S,C),r.push(A,C,S)}this.setIndex(r),this.setAttribute("position",new he(o,3)),this.setAttribute("uv",new he(a,2)),this.setAttribute("normal",new he(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vl(t.points,t.segments,t.phiStart,t.phiLength)}}class Wn extends De{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=t/a,p=e/c,d=[],x=[],g=[],m=[];for(let u=0;u<h;u++){const M=u*p-o;for(let b=0;b<l;b++){const v=b*f-r;x.push(v,-M,0),g.push(0,0,1),m.push(b/a),m.push(1-u/c)}}for(let u=0;u<c;u++)for(let M=0;M<a;M++){const b=M+l*u,v=M+l*(u+1),I=M+1+l*(u+1),S=M+1+l*u;d.push(b,v,S),d.push(v,I,S)}this.setIndex(d),this.setAttribute("position",new he(x,3)),this.setAttribute("normal",new he(g,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wn(t.width,t.height,t.widthSegments,t.heightSegments)}}class xo extends De{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let f=t;const p=(e-t)/s,d=new k,x=new St;for(let g=0;g<=s;g++){for(let m=0;m<=n;m++){const u=r+m/n*o;d.x=f*Math.cos(u),d.y=f*Math.sin(u),c.push(d.x,d.y,d.z),l.push(0,0,1),x.x=(d.x/e+1)/2,x.y=(d.y/e+1)/2,h.push(x.x,x.y)}f+=p}for(let g=0;g<s;g++){const m=g*(n+1);for(let u=0;u<n;u++){const M=u+m,b=M,v=M+n+1,I=M+n+2,S=M+1;a.push(b,v,S),a.push(v,I,S)}}this.setIndex(a),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(l,3)),this.setAttribute("uv",new he(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xo(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ni extends De{constructor(t=new Be([new St(0,.5),new St(-.5,-.5),new St(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new he(s,3)),this.setAttribute("normal",new he(r,3)),this.setAttribute("uv",new he(o,2));function l(h){const f=s.length/3,p=h.extractPoints(e);let d=p.shape;const x=p.holes;Qn.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,u=x.length;m<u;m++){const M=x[m];Qn.isClockWise(M)===!0&&(x[m]=M.reverse())}const g=Qn.triangulateShape(d,x);for(let m=0,u=x.length;m<u;m++){const M=x[m];d=d.concat(M)}for(let m=0,u=d.length;m<u;m++){const M=d[m];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,u=g.length;m<u;m++){const M=g[m],b=M[0]+f,v=M[1]+f,I=M[2]+f;n.push(b,v,I),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Cf(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new Ni(n,t.curveSegments)}}function Cf(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class sn extends De{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],f=new k,p=new k,d=[],x=[],g=[],m=[];for(let u=0;u<=n;u++){const M=[],b=u/n;let v=0;u===0&&o===0?v=.5/e:u===n&&c===Math.PI&&(v=-.5/e);for(let I=0;I<=e;I++){const S=I/e;f.x=-t*Math.cos(s+S*r)*Math.sin(o+b*a),f.y=t*Math.cos(o+b*a),f.z=t*Math.sin(s+S*r)*Math.sin(o+b*a),x.push(f.x,f.y,f.z),p.copy(f).normalize(),g.push(p.x,p.y,p.z),m.push(S+v,1-b),M.push(l++)}h.push(M)}for(let u=0;u<n;u++)for(let M=0;M<e;M++){const b=h[u][M+1],v=h[u][M],I=h[u+1][M],S=h[u+1][M+1];(u!==0||o>0)&&d.push(b,v,S),(u!==n-1||c<Math.PI)&&d.push(v,I,S)}this.setIndex(d),this.setAttribute("position",new he(x,3)),this.setAttribute("normal",new he(g,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ei extends De{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new k,f=new k,p=new k;for(let d=0;d<=n;d++)for(let x=0;x<=s;x++){const g=x/s*r,m=d/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(g),f.y=(t+e*Math.cos(m))*Math.sin(g),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),p.subVectors(f,h).normalize(),c.push(p.x,p.y,p.z),l.push(x/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let x=1;x<=s;x++){const g=(s+1)*d+x-1,m=(s+1)*(d-1)+x-1,u=(s+1)*(d-1)+x,M=(s+1)*d+x;o.push(g,m,M),o.push(m,u,M)}this.setIndex(o),this.setAttribute("position",new he(a,3)),this.setAttribute("normal",new he(c,3)),this.setAttribute("uv",new he(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ei(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Sn extends De{constructor(t=new _l(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new k,c=new k,l=new St;let h=new k;const f=[],p=[],d=[],x=[];g(),this.setIndex(x),this.setAttribute("position",new he(f,3)),this.setAttribute("normal",new he(p,3)),this.setAttribute("uv",new he(d,2));function g(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),M(),u()}function m(b){h=t.getPointAt(b/e,h);const v=o.normals[b],I=o.binormals[b];for(let S=0;S<=s;S++){const A=S/s*Math.PI*2,C=Math.sin(A),_=-Math.cos(A);c.x=_*v.x+C*I.x,c.y=_*v.y+C*I.y,c.z=_*v.z+C*I.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,f.push(a.x,a.y,a.z)}}function u(){for(let b=1;b<=e;b++)for(let v=1;v<=s;v++){const I=(s+1)*(b-1)+(v-1),S=(s+1)*b+(v-1),A=(s+1)*b+v,C=(s+1)*(b-1)+v;x.push(I,S,C),x.push(S,A,C)}}function M(){for(let b=0;b<=e;b++)for(let v=0;v<=s;v++)l.x=b/e,l.y=v/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Sn(new fo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class An extends Oi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ll,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class _o extends An{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new St(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return de(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Pf extends Oi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ll,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Lf extends Oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=W0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class If extends Oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const dc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Df{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){const f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=l.length;f<p;f+=2){const d=l[f],x=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const qf=new Df;class yl{constructor(t){this.manager=t!==void 0?t:qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}yl.DEFAULT_MATERIAL_NAME="__DEFAULT";const fi={};class Uf extends Error{constructor(t,e){super(t),this.response=e}}class Nf extends yl{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=dc.get(`file:${t}`);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(fi[t]!==void 0){fi[t].push({onLoad:e,onProgress:n,onError:s});return}fi[t]=[],fi[t].push({onLoad:e,onProgress:n,onError:s});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=fi[t],f=l.body.getReader(),p=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=p?parseInt(p):0,x=d!==0;let g=0;const m=new ReadableStream({start(u){M();function M(){f.read().then(({done:b,value:v})=>{if(b)u.close();else{g+=v.byteLength;const I=new ProgressEvent("progress",{lengthComputable:x,loaded:g,total:d});for(let S=0,A=h.length;S<A;S++){const C=h[S];C.onProgress&&C.onProgress(I)}u.enqueue(v),M()}},b=>{u.error(b)})}}});return new Response(m)}else throw new Uf(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{const f=/charset="?([^;"\s]*)"?/i.exec(a),p=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(p);return l.arrayBuffer().then(x=>d.decode(x))}}}).then(l=>{dc.add(`file:${t}`,l);const h=fi[t];delete fi[t];for(let f=0,p=h.length;f<p;f++){const d=h[f];d.onLoad&&d.onLoad(l)}}).catch(l=>{const h=fi[t];if(h===void 0)throw this.manager.itemError(t),l;delete fi[t];for(let f=0,p=h.length;f<p;f++){const d=h[f];d.onError&&d.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class bl extends Ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Of extends bl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Jo=new be,pc=new k,mc=new k;class Ch{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pl,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;pc.setFromMatrixPosition(t.matrixWorld),e.position.copy(pc),mc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(mc),e.updateMatrixWorld(),Jo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jo,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const gc=new be,er=new k,$o=new k;class Ff extends Ch{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new St(4,2),this._viewportCount=6,this._viewports=[new Ie(2,1,1,1),new Ie(0,1,1,1),new Ie(3,1,1,1),new Ie(1,1,1,1),new Ie(3,0,1,1),new Ie(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),er.setFromMatrixPosition(t.matrixWorld),n.position.copy(er),$o.copy(n.position),$o.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt($o),n.updateMatrixWorld(),s.makeTranslation(-er.x,-er.y,-er.z),gc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gc,n.coordinateSystem,n.reversedDepth)}}class zf extends bl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ff}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ph extends dh{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Bf extends Ch{constructor(){super(new Ph(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class kf extends bl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new Bf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Hf extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Vf{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}class xc{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=de(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(de(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Gf{constructor(){this.type="ShapePath",this.color=new pe,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new mr,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,s){return this.currentPath.quadraticCurveTo(t,e,n,s),this}bezierCurveTo(t,e,n,s,r,o){return this.currentPath.bezierCurveTo(t,e,n,s,r,o),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t){function e(u){const M=[];for(let b=0,v=u.length;b<v;b++){const I=u[b],S=new Be;S.curves=I.curves,M.push(S)}return M}function n(u,M){const b=M.length;let v=!1;for(let I=b-1,S=0;S<b;I=S++){let A=M[I],C=M[S],_=C.x-A.x,y=C.y-A.y;if(Math.abs(y)>Number.EPSILON){if(y<0&&(A=M[S],_=-_,C=M[I],y=-y),u.y<A.y||u.y>C.y)continue;if(u.y===A.y){if(u.x===A.x)return!0}else{const N=y*(u.x-A.x)-_*(u.y-A.y);if(N===0)return!0;if(N<0)continue;v=!v}}else{if(u.y!==A.y)continue;if(C.x<=u.x&&u.x<=A.x||A.x<=u.x&&u.x<=C.x)return!0}}return v}const s=Qn.isClockWise,r=this.subPaths;if(r.length===0)return[];let o,a,c;const l=[];if(r.length===1)return a=r[0],c=new Be,c.curves=a.curves,l.push(c),l;let h=!s(r[0].getPoints());h=t?!h:h;const f=[],p=[];let d=[],x=0,g;p[x]=void 0,d[x]=[];for(let u=0,M=r.length;u<M;u++)a=r[u],g=a.getPoints(),o=s(g),o=t?!o:o,o?(!h&&p[x]&&x++,p[x]={s:new Be,p:g},p[x].s.curves=a.curves,h&&x++,d[x]=[]):d[x].push({h:a,p:g[0]});if(!p[0])return e(r);if(p.length>1){let u=!1,M=0;for(let b=0,v=p.length;b<v;b++)f[b]=[];for(let b=0,v=p.length;b<v;b++){const I=d[b];for(let S=0;S<I.length;S++){const A=I[S];let C=!0;for(let _=0;_<p.length;_++)n(A.p,p[_].p)&&(b!==_&&M++,C?(C=!1,f[_].push(A)):u=!0);C&&f[b].push(A)}}M>0&&u===!1&&(d=f)}let m;for(let u=0,M=p.length;u<M;u++){c=p[u].s,l.push(c),m=d[u];for(let b=0,v=m.length;b<v;b++)c.holes.push(m[b].h)}return l}}class Lh extends ns{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function _c(i,t,e,n){const s=Wf(n);switch(e){case nh:return i*t;case sl:return i*t/s.components*s.byteLength;case rl:return i*t/s.components*s.byteLength;case sh:return i*t*2/s.components*s.byteLength;case ol:return i*t*2/s.components*s.byteLength;case ih:return i*t*3/s.components*s.byteLength;case Hn:return i*t*4/s.components*s.byteLength;case al:return i*t*4/s.components*s.byteLength;case to:case eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case no:case io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ba:case Sa:return Math.max(i,16)*Math.max(t,8)/4;case ya:case Ma:return Math.max(i,8)*Math.max(t,8)/2;case wa:case Ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ra:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ca:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case La:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ia:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Da:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case qa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ua:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Na:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Oa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Fa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case za:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ba:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ka:case Ha:case Va:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ga:case Wa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Xa:case Ya:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Wf(i){switch(i){case ni:case $c:return{byteLength:1,components:1};case cr:case Qc:case br:return{byteLength:2,components:1};case nl:case il:return{byteLength:2,components:4};case Qi:case el:case Jn:return{byteLength:4,components:1};case th:case eh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qa);function Ih(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Xf(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,f=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){const h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((d,x)=>d.start-x.start);let p=0;for(let d=1;d<f.length;d++){const x=f[p],g=f[d];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++p,f[p]=g)}f.length=p+1;for(let d=0,x=f.length;d<x;d++){const g=f[d];i.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Yf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zf=`#ifdef USE_ALPHAHASH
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
#endif`,jf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$f=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qf=`#ifdef USE_AOMAP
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
#endif`,td=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ed=`#ifdef USE_BATCHING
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
#endif`,nd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,id=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,od=`#ifdef USE_IRIDESCENCE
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
#endif`,ad=`#ifdef USE_BUMPMAP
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
#endif`,ld=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ud=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,pd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,md=`#if defined( USE_COLOR_ALPHA )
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
#endif`,gd=`#define PI 3.141592653589793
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
} // validated`,xd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_d=`vec3 transformedNormal = objectNormal;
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
#endif`,vd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Md=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sd="gl_FragColor = linearToOutputTexel( gl_FragColor );",wd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ed=`#ifdef USE_ENVMAP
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
#endif`,Td=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ad=`#ifdef USE_ENVMAP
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
#endif`,Rd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cd=`#ifdef USE_ENVMAP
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
#endif`,Pd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ld=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Id=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qd=`#ifdef USE_GRADIENTMAP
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
}`,Ud=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Od=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fd=`uniform bool receiveShadow;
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
#endif`,zd=`#ifdef USE_ENVMAP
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
#endif`,Bd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gd=`PhysicalMaterial material;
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
#endif`,Wd=`struct PhysicalMaterial {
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
}`,Xd=`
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
#endif`,Yd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$d=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,t1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,e1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,n1=`#if defined( USE_POINTS_UV )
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
#endif`,i1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,s1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,r1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,o1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,a1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l1=`#ifdef USE_MORPHTARGETS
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
#endif`,c1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,u1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,f1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,m1=`#ifdef USE_NORMALMAP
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
#endif`,g1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,x1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,v1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,y1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,M1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,S1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,E1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,T1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,A1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,R1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,L1=`float getShadowMask() {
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
}`,I1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,D1=`#ifdef USE_SKINNING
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
#endif`,q1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,U1=`#ifdef USE_SKINNING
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
#endif`,N1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,O1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,z1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,B1=`#ifdef USE_TRANSMISSION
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
#endif`,k1=`#ifdef USE_TRANSMISSION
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
#endif`,H1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const X1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Y1=`uniform sampler2D t2D;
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
}`,Z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,K1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$1=`#include <common>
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
}`,Q1=`#if DEPTH_PACKING == 3200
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
}`,tp=`#define DISTANCE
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
}`,ep=`#define DISTANCE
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
}`,np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ip=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sp=`uniform float scale;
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
}`,rp=`uniform vec3 diffuse;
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
}`,op=`#include <common>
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
}`,ap=`uniform vec3 diffuse;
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
}`,lp=`#define LAMBERT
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
}`,cp=`#define LAMBERT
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
}`,hp=`#define MATCAP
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
}`,up=`#define MATCAP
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
}`,fp=`#define NORMAL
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
}`,dp=`#define NORMAL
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
}`,pp=`#define PHONG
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
}`,mp=`#define PHONG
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
}`,gp=`#define STANDARD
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
}`,xp=`#define STANDARD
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
}`,_p=`#define TOON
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
}`,vp=`#define TOON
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
}`,yp=`uniform float size;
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
}`,bp=`uniform vec3 diffuse;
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
}`,Mp=`#include <common>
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
}`,Sp=`uniform vec3 color;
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
}`,wp=`uniform float rotation;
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
}`,Ep=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:Yf,alphahash_pars_fragment:Zf,alphamap_fragment:jf,alphamap_pars_fragment:Kf,alphatest_fragment:Jf,alphatest_pars_fragment:$f,aomap_fragment:Qf,aomap_pars_fragment:td,batching_pars_vertex:ed,batching_vertex:nd,begin_vertex:id,beginnormal_vertex:sd,bsdfs:rd,iridescence_fragment:od,bumpmap_pars_fragment:ad,clipping_planes_fragment:ld,clipping_planes_pars_fragment:cd,clipping_planes_pars_vertex:hd,clipping_planes_vertex:ud,color_fragment:fd,color_pars_fragment:dd,color_pars_vertex:pd,color_vertex:md,common:gd,cube_uv_reflection_fragment:xd,defaultnormal_vertex:_d,displacementmap_pars_vertex:vd,displacementmap_vertex:yd,emissivemap_fragment:bd,emissivemap_pars_fragment:Md,colorspace_fragment:Sd,colorspace_pars_fragment:wd,envmap_fragment:Ed,envmap_common_pars_fragment:Td,envmap_pars_fragment:Ad,envmap_pars_vertex:Rd,envmap_physical_pars_fragment:zd,envmap_vertex:Cd,fog_vertex:Pd,fog_pars_vertex:Ld,fog_fragment:Id,fog_pars_fragment:Dd,gradientmap_pars_fragment:qd,lightmap_pars_fragment:Ud,lights_lambert_fragment:Nd,lights_lambert_pars_fragment:Od,lights_pars_begin:Fd,lights_toon_fragment:Bd,lights_toon_pars_fragment:kd,lights_phong_fragment:Hd,lights_phong_pars_fragment:Vd,lights_physical_fragment:Gd,lights_physical_pars_fragment:Wd,lights_fragment_begin:Xd,lights_fragment_maps:Yd,lights_fragment_end:Zd,logdepthbuf_fragment:jd,logdepthbuf_pars_fragment:Kd,logdepthbuf_pars_vertex:Jd,logdepthbuf_vertex:$d,map_fragment:Qd,map_pars_fragment:t1,map_particle_fragment:e1,map_particle_pars_fragment:n1,metalnessmap_fragment:i1,metalnessmap_pars_fragment:s1,morphinstance_vertex:r1,morphcolor_vertex:o1,morphnormal_vertex:a1,morphtarget_pars_vertex:l1,morphtarget_vertex:c1,normal_fragment_begin:h1,normal_fragment_maps:u1,normal_pars_fragment:f1,normal_pars_vertex:d1,normal_vertex:p1,normalmap_pars_fragment:m1,clearcoat_normal_fragment_begin:g1,clearcoat_normal_fragment_maps:x1,clearcoat_pars_fragment:_1,iridescence_pars_fragment:v1,opaque_fragment:y1,packing:b1,premultiplied_alpha_fragment:M1,project_vertex:S1,dithering_fragment:w1,dithering_pars_fragment:E1,roughnessmap_fragment:T1,roughnessmap_pars_fragment:A1,shadowmap_pars_fragment:R1,shadowmap_pars_vertex:C1,shadowmap_vertex:P1,shadowmask_pars_fragment:L1,skinbase_vertex:I1,skinning_pars_vertex:D1,skinning_vertex:q1,skinnormal_vertex:U1,specularmap_fragment:N1,specularmap_pars_fragment:O1,tonemapping_fragment:F1,tonemapping_pars_fragment:z1,transmission_fragment:B1,transmission_pars_fragment:k1,uv_pars_fragment:H1,uv_pars_vertex:V1,uv_vertex:G1,worldpos_vertex:W1,background_vert:X1,background_frag:Y1,backgroundCube_vert:Z1,backgroundCube_frag:j1,cube_vert:K1,cube_frag:J1,depth_vert:$1,depth_frag:Q1,distanceRGBA_vert:tp,distanceRGBA_frag:ep,equirect_vert:np,equirect_frag:ip,linedashed_vert:sp,linedashed_frag:rp,meshbasic_vert:op,meshbasic_frag:ap,meshlambert_vert:lp,meshlambert_frag:cp,meshmatcap_vert:hp,meshmatcap_frag:up,meshnormal_vert:fp,meshnormal_frag:dp,meshphong_vert:pp,meshphong_frag:mp,meshphysical_vert:gp,meshphysical_frag:xp,meshtoon_vert:_p,meshtoon_frag:vp,points_vert:yp,points_frag:bp,shadow_vert:Mp,shadow_frag:Sp,sprite_vert:wp,sprite_frag:Ep},kt={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},Zn={basic:{uniforms:ln([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:ln([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new pe(0)}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:ln([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:ln([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:ln([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new pe(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:ln([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:ln([kt.points,kt.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:ln([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:ln([kt.common,kt.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:ln([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:ln([kt.sprite,kt.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distanceRGBA:{uniforms:ln([kt.common,kt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distanceRGBA_vert,fragmentShader:ge.distanceRGBA_frag},shadow:{uniforms:ln([kt.lights,kt.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};Zn.physical={uniforms:ln([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};const Kr={r:0,b:0,g:0},Vi=new On,Tp=new be;function Ap(i,t,e,n,s,r,o){const a=new pe(0);let c=r===!0?0:1,l,h,f=null,p=0,d=null;function x(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?e:t).get(v)),v}function g(b){let v=!1;const I=x(b);I===null?u(a,c):I&&I.isColor&&(u(I,1),v=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,v){const I=x(v);I&&(I.isCubeTexture||I.mapping===mo)?(h===void 0&&(h=new _e(new Xn(1,1,1),new qi({name:"BackgroundCubeMaterial",uniforms:zs(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Vi.copy(v.backgroundRotation),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),h.material.uniforms.envMap.value=I,h.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Tp.makeRotationFromEuler(Vi)),h.material.toneMapped=we.getTransfer(I.colorSpace)!==Ce,(f!==I||p!==I.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=I,p=I.version,d=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):I&&I.isTexture&&(l===void 0&&(l=new _e(new Wn(2,2),new qi({name:"BackgroundMaterial",uniforms:zs(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=I,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=we.getTransfer(I.colorSpace)!==Ce,I.matrixAutoUpdate===!0&&I.updateMatrix(),l.material.uniforms.uvTransform.value.copy(I.matrix),(f!==I||p!==I.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=I,p=I.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function u(b,v){b.getRGB(Kr,fh(i)),n.buffers.color.setClear(Kr.r,Kr.g,Kr.b,v,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),c=v,u(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,u(a,c)},render:g,addToRenderList:m,dispose:M}}function Rp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null);let r=s,o=!1;function a(y,N,B,H,st){let $=!1;const at=f(H,B,N);r!==at&&(r=at,l(r.object)),$=d(y,H,B,st),$&&x(y,H,B,st),st!==null&&t.update(st,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,v(y,N,B,H),st!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(st).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function f(y,N,B){const H=B.wireframe===!0;let st=n[y.id];st===void 0&&(st={},n[y.id]=st);let $=st[N.id];$===void 0&&($={},st[N.id]=$);let at=$[H];return at===void 0&&(at=p(c()),$[H]=at),at}function p(y){const N=[],B=[],H=[];for(let st=0;st<e;st++)N[st]=0,B[st]=0,H[st]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:B,attributeDivisors:H,object:y,attributes:{},index:null}}function d(y,N,B,H){const st=r.attributes,$=N.attributes;let at=0;const ut=B.getAttributes();for(const nt in ut)if(ut[nt].location>=0){const Rt=st[nt];let z=$[nt];if(z===void 0&&(nt==="instanceMatrix"&&y.instanceMatrix&&(z=y.instanceMatrix),nt==="instanceColor"&&y.instanceColor&&(z=y.instanceColor)),Rt===void 0||Rt.attribute!==z||z&&Rt.data!==z.data)return!0;at++}return r.attributesNum!==at||r.index!==H}function x(y,N,B,H){const st={},$=N.attributes;let at=0;const ut=B.getAttributes();for(const nt in ut)if(ut[nt].location>=0){let Rt=$[nt];Rt===void 0&&(nt==="instanceMatrix"&&y.instanceMatrix&&(Rt=y.instanceMatrix),nt==="instanceColor"&&y.instanceColor&&(Rt=y.instanceColor));const z={};z.attribute=Rt,Rt&&Rt.data&&(z.data=Rt.data),st[nt]=z,at++}r.attributes=st,r.attributesNum=at,r.index=H}function g(){const y=r.newAttributes;for(let N=0,B=y.length;N<B;N++)y[N]=0}function m(y){u(y,0)}function u(y,N){const B=r.newAttributes,H=r.enabledAttributes,st=r.attributeDivisors;B[y]=1,H[y]===0&&(i.enableVertexAttribArray(y),H[y]=1),st[y]!==N&&(i.vertexAttribDivisor(y,N),st[y]=N)}function M(){const y=r.newAttributes,N=r.enabledAttributes;for(let B=0,H=N.length;B<H;B++)N[B]!==y[B]&&(i.disableVertexAttribArray(B),N[B]=0)}function b(y,N,B,H,st,$,at){at===!0?i.vertexAttribIPointer(y,N,B,st,$):i.vertexAttribPointer(y,N,B,H,st,$)}function v(y,N,B,H){g();const st=H.attributes,$=B.getAttributes(),at=N.defaultAttributeValues;for(const ut in $){const nt=$[ut];if(nt.location>=0){let bt=st[ut];if(bt===void 0&&(ut==="instanceMatrix"&&y.instanceMatrix&&(bt=y.instanceMatrix),ut==="instanceColor"&&y.instanceColor&&(bt=y.instanceColor)),bt!==void 0){const Rt=bt.normalized,z=bt.itemSize,G=t.get(bt);if(G===void 0)continue;const R=G.buffer,j=G.type,F=G.bytesPerElement,q=j===i.INT||j===i.UNSIGNED_INT||bt.gpuType===el;if(bt.isInterleavedBufferAttribute){const w=bt.data,U=w.stride,K=bt.offset;if(w.isInstancedInterleavedBuffer){for(let ct=0;ct<nt.locationSize;ct++)u(nt.location+ct,w.meshPerAttribute);y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=w.meshPerAttribute*w.count)}else for(let ct=0;ct<nt.locationSize;ct++)m(nt.location+ct);i.bindBuffer(i.ARRAY_BUFFER,R);for(let ct=0;ct<nt.locationSize;ct++)b(nt.location+ct,z/nt.locationSize,j,Rt,U*F,(K+z/nt.locationSize*ct)*F,q)}else{if(bt.isInstancedBufferAttribute){for(let w=0;w<nt.locationSize;w++)u(nt.location+w,bt.meshPerAttribute);y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let w=0;w<nt.locationSize;w++)m(nt.location+w);i.bindBuffer(i.ARRAY_BUFFER,R);for(let w=0;w<nt.locationSize;w++)b(nt.location+w,z/nt.locationSize,j,Rt,z*F,z/nt.locationSize*w*F,q)}}else if(at!==void 0){const Rt=at[ut];if(Rt!==void 0)switch(Rt.length){case 2:i.vertexAttrib2fv(nt.location,Rt);break;case 3:i.vertexAttrib3fv(nt.location,Rt);break;case 4:i.vertexAttrib4fv(nt.location,Rt);break;default:i.vertexAttrib1fv(nt.location,Rt)}}}}M()}function I(){C();for(const y in n){const N=n[y];for(const B in N){const H=N[B];for(const st in H)h(H[st].object),delete H[st];delete N[B]}delete n[y]}}function S(y){if(n[y.id]===void 0)return;const N=n[y.id];for(const B in N){const H=N[B];for(const st in H)h(H[st].object),delete H[st];delete N[B]}delete n[y.id]}function A(y){for(const N in n){const B=n[N];if(B[y.id]===void 0)continue;const H=B[y.id];for(const st in H)h(H[st].object),delete H[st];delete B[y.id]}}function C(){_(),o=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:_,dispose:I,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:m,disableUnusedAttributes:M}}function Cp(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let d=0;for(let x=0;x<f;x++)d+=h[x];e.update(d,n,1)}function c(l,h,f,p){if(f===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<l.length;x++)o(l[x],h[x],p[x]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,p,0,f);let x=0;for(let g=0;g<f;g++)x+=h[g]*p[g];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Pp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Hn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const C=A===br&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==ni&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Jn&&!C)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=x>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:I,maxSamples:S}}function Lp(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Ri,a=new me,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){const d=f.length!==0||p||n!==0||s;return s=p,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,d){const x=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,u=i.get(f);if(!s||x===null||x.length===0||r&&!m)r?h(null):l();else{const M=r?0:n,b=M*4;let v=u.clippingState||null;c.value=v,v=h(x,p,b,d);for(let I=0;I!==b;++I)v[I]=e[I];u.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,p,d,x){const g=f!==null?f.length:0;let m=null;if(g!==0){if(m=c.value,x!==!0||m===null){const u=d+g*4,M=p.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<u)&&(m=new Float32Array(u));for(let b=0,v=d;b!==g;++b,v+=4)o.copy(f[b]).applyMatrix4(M,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function Ip(i){let t=new WeakMap;function e(o,a){return a===ga?o.mapping=Ns:a===xa&&(o.mapping=Os),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ga||a===xa)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new ku(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Cs=4,vc=[.125,.215,.35,.446,.526,.582],Zi=20,Qo=new Ph,yc=new pe;let ta=null,ea=0,na=0,ia=!1;const Xi=(1+Math.sqrt(5))/2,ws=1/Xi,bc=[new k(-Xi,ws,0),new k(Xi,ws,0),new k(-ws,0,Xi),new k(ws,0,Xi),new k(0,Xi,-ws),new k(0,Xi,ws),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],Dp=new k;class Ja{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=Dp}=r;ta=this._renderer.getRenderTarget(),ea=this._renderer.getActiveCubeFace(),na=this._renderer.getActiveMipmapLevel(),ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ta,ea,na),this._renderer.xr.enabled=ia,t.scissorTest=!1,Jr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ns||t.mapping===Os?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ta=this._renderer.getRenderTarget(),ea=this._renderer.getActiveCubeFace(),na=this._renderer.getActiveMipmapLevel(),ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Kn,minFilter:Kn,generateMipmaps:!1,type:br,format:Hn,colorSpace:Fs,depthBuffer:!1},s=Mc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qp(r)),this._blurMaterial=Up(r,t,e)}return s}_compileMaterial(t){const e=new _e(this._lodPlanes[0],t);this._renderer.compile(e,Qo)}_sceneToCubeUV(t,e,n,s,r){const c=new Mn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,d=f.toneMapping;f.getClearColor(yc),f.toneMapping=Li,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const g=new Tn({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),m=new _e(new Xn,g);let u=!1;const M=t.background;M?M.isColor&&(g.color.copy(M),t.background=null,u=!0):(g.color.copy(yc),u=!0);for(let b=0;b<6;b++){const v=b%3;v===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[b],r.y,r.z)):v===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[b]));const I=this._cubeSize;Jr(s,v*I,b>2?I:0,I,I),f.setRenderTarget(s),u&&f.render(m,c),f.render(t,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=d,f.autoClear=p,t.background=M}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ns||t.mapping===Os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new _e(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Jr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Qo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=bc[(s-r-1)%bc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new _e(this._lodPlanes[s],l),p=l.uniforms,d=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Zi-1),g=r/x,m=isFinite(r)?1+Math.floor(h*g):Zi;m>Zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Zi}`);const u=[];let M=0;for(let A=0;A<Zi;++A){const C=A/g,_=Math.exp(-C*C/2);u.push(_),A===0?M+=_:A<m&&(M+=2*_)}for(let A=0;A<u.length;A++)u[A]=u[A]/M;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=u,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:b}=this;p.dTheta.value=x,p.mipInt.value=b-n;const v=this._sizeLods[s],I=3*v*(s>b-Cs?s-b+Cs:0),S=4*(this._cubeSize-v);Jr(e,I,S,3*v,2*v),c.setRenderTarget(e),c.render(f,Qo)}}function qp(i){const t=[],e=[],n=[];let s=i;const r=i-Cs+1+vc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Cs?c=vc[o-i+Cs-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,f=1+l,p=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,x=6,g=3,m=2,u=1,M=new Float32Array(g*x*d),b=new Float32Array(m*x*d),v=new Float32Array(u*x*d);for(let S=0;S<d;S++){const A=S%3*2/3-1,C=S>2?0:-1,_=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];M.set(_,g*x*S),b.set(p,m*x*S);const y=[S,S,S,S,S,S];v.set(y,u*x*S)}const I=new De;I.setAttribute("position",new Nn(M,g)),I.setAttribute("uv",new Nn(b,m)),I.setAttribute("faceIndex",new Nn(v,u)),t.push(I),s>Cs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Mc(i,t,e){const n=new ts(i,t,e);return n.texture.mapping=mo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Jr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Up(i,t,e){const n=new Float32Array(Zi),s=new k(0,1,0);return new qi({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ml(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Sc(){return new qi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ml(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function wc(){return new qi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Ml(){return`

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
	`}function Np(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===ga||c===xa,h=c===Ns||c===Os;if(l||h){let f=t.get(a);const p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Ja(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Ja(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Op(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&pr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Fp(i,t,e,n){const s={},r=new WeakMap;function o(f){const p=f.target;p.index!==null&&t.remove(p.index);for(const x in p.attributes)t.remove(p.attributes[x]);p.removeEventListener("dispose",o),delete s[p.id];const d=r.get(p);d&&(t.remove(d),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(f,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function c(f){const p=f.attributes;for(const d in p)t.update(p[d],i.ARRAY_BUFFER)}function l(f){const p=[],d=f.index,x=f.attributes.position;let g=0;if(d!==null){const M=d.array;g=d.version;for(let b=0,v=M.length;b<v;b+=3){const I=M[b+0],S=M[b+1],A=M[b+2];p.push(I,S,S,A,A,I)}}else if(x!==void 0){const M=x.array;g=x.version;for(let b=0,v=M.length/3-1;b<v;b+=3){const I=b+0,S=b+1,A=b+2;p.push(I,S,S,A,A,I)}}else return;const m=new(oh(p)?uh:hh)(p,1);m.version=g;const u=r.get(f);u&&t.remove(u),r.set(f,m)}function h(f){const p=r.get(f);if(p){const d=f.index;d!==null&&p.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function zp(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,d){i.drawElements(n,d,r,p*o),e.update(d,n,1)}function l(p,d,x){x!==0&&(i.drawElementsInstanced(n,d,r,p*o,x),e.update(d,n,x))}function h(p,d,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,x);let m=0;for(let u=0;u<x;u++)m+=d[u];e.update(m,n,1)}function f(p,d,x,g){if(x===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<p.length;u++)l(p[u]/o,d[u],g[u]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,p,0,g,0,x);let u=0;for(let M=0;M<x;M++)u+=d[M]*g[M];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Bp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function kp(i,t,e){const n=new WeakMap,s=new Ie;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let p=n.get(a);if(p===void 0||p.count!==f){let y=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var d=y;p!==void 0&&p.texture.dispose();const x=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let v=0;x===!0&&(v=1),g===!0&&(v=2),m===!0&&(v=3);let I=a.attributes.position.count*v,S=1;I>t.maxTextureSize&&(S=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);const A=new Float32Array(I*S*4*f),C=new ah(A,I,S,f);C.type=Jn,C.needsUpdate=!0;const _=v*4;for(let N=0;N<f;N++){const B=u[N],H=M[N],st=b[N],$=I*S*4*N;for(let at=0;at<B.count;at++){const ut=at*_;x===!0&&(s.fromBufferAttribute(B,at),A[$+ut+0]=s.x,A[$+ut+1]=s.y,A[$+ut+2]=s.z,A[$+ut+3]=0),g===!0&&(s.fromBufferAttribute(H,at),A[$+ut+4]=s.x,A[$+ut+5]=s.y,A[$+ut+6]=s.z,A[$+ut+7]=0),m===!0&&(s.fromBufferAttribute(st,at),A[$+ut+8]=s.x,A[$+ut+9]=s.y,A[$+ut+10]=s.z,A[$+ut+11]=st.itemSize===4?s.w:1)}}p={count:f,texture:C,size:new St(I,S)},n.set(a,p),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let x=0;for(let m=0;m<l.length;m++)x+=l[m];const g=a.morphTargetsRelative?1:1-x;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Hp(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return f}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const Dh=new rn,Ec=new vh(1,1),qh=new ah,Uh=new wu,Nh=new ph,Tc=[],Ac=[],Rc=new Float32Array(16),Cc=new Float32Array(9),Pc=new Float32Array(4);function Hs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Tc[s];if(r===void 0&&(r=new Float32Array(s),Tc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function vo(i,t){let e=Ac[t];e===void 0&&(e=new Int32Array(t),Ac[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Vp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Gp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),Je(e,t)}}function Wp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),Je(e,t)}}function Xp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),Je(e,t)}}function Yp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,n))return;Pc.set(n),i.uniformMatrix2fv(this.addr,!1,Pc),Je(e,n)}}function Zp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,n))return;Cc.set(n),i.uniformMatrix3fv(this.addr,!1,Cc),Je(e,n)}}function jp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,n))return;Rc.set(n),i.uniformMatrix4fv(this.addr,!1,Rc),Je(e,n)}}function Kp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Jp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),Je(e,t)}}function $p(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),Je(e,t)}}function Qp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),Je(e,t)}}function t2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function e2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),Je(e,t)}}function n2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),Je(e,t)}}function i2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),Je(e,t)}}function s2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ec.compareFunction=rh,r=Ec):r=Dh,e.setTexture2D(t||r,s)}function r2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Uh,s)}function o2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Nh,s)}function a2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||qh,s)}function l2(i){switch(i){case 5126:return Vp;case 35664:return Gp;case 35665:return Wp;case 35666:return Xp;case 35674:return Yp;case 35675:return Zp;case 35676:return jp;case 5124:case 35670:return Kp;case 35667:case 35671:return Jp;case 35668:case 35672:return $p;case 35669:case 35673:return Qp;case 5125:return t2;case 36294:return e2;case 36295:return n2;case 36296:return i2;case 35678:case 36198:case 36298:case 36306:case 35682:return s2;case 35679:case 36299:case 36307:return r2;case 35680:case 36300:case 36308:case 36293:return o2;case 36289:case 36303:case 36311:case 36292:return a2}}function c2(i,t){i.uniform1fv(this.addr,t)}function h2(i,t){const e=Hs(t,this.size,2);i.uniform2fv(this.addr,e)}function u2(i,t){const e=Hs(t,this.size,3);i.uniform3fv(this.addr,e)}function f2(i,t){const e=Hs(t,this.size,4);i.uniform4fv(this.addr,e)}function d2(i,t){const e=Hs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function p2(i,t){const e=Hs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function m2(i,t){const e=Hs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function g2(i,t){i.uniform1iv(this.addr,t)}function x2(i,t){i.uniform2iv(this.addr,t)}function _2(i,t){i.uniform3iv(this.addr,t)}function v2(i,t){i.uniform4iv(this.addr,t)}function y2(i,t){i.uniform1uiv(this.addr,t)}function b2(i,t){i.uniform2uiv(this.addr,t)}function M2(i,t){i.uniform3uiv(this.addr,t)}function S2(i,t){i.uniform4uiv(this.addr,t)}function w2(i,t,e){const n=this.cache,s=t.length,r=vo(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Dh,r[o])}function E2(i,t,e){const n=this.cache,s=t.length,r=vo(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Uh,r[o])}function T2(i,t,e){const n=this.cache,s=t.length,r=vo(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Nh,r[o])}function A2(i,t,e){const n=this.cache,s=t.length,r=vo(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||qh,r[o])}function R2(i){switch(i){case 5126:return c2;case 35664:return h2;case 35665:return u2;case 35666:return f2;case 35674:return d2;case 35675:return p2;case 35676:return m2;case 5124:case 35670:return g2;case 35667:case 35671:return x2;case 35668:case 35672:return _2;case 35669:case 35673:return v2;case 5125:return y2;case 36294:return b2;case 36295:return M2;case 36296:return S2;case 35678:case 36198:case 36298:case 36306:case 35682:return w2;case 35679:case 36299:case 36307:return E2;case 35680:case 36300:case 36308:case 36293:return T2;case 36289:case 36303:case 36311:case 36292:return A2}}class C2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=l2(e.type)}}class P2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=R2(e.type)}}class L2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const sa=/(\w+)(\])?(\[|\.)?/g;function Lc(i,t){i.seq.push(t),i.map[t.id]=t}function I2(i,t,e){const n=i.name,s=n.length;for(sa.lastIndex=0;;){const r=sa.exec(n),o=sa.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Lc(e,l===void 0?new C2(a,i,t):new P2(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new L2(a),Lc(e,f)),e=f}}}class so{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);I2(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Ic(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const D2=37297;let q2=0;function U2(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Dc=new me;function N2(i){we._getMatrix(Dc,we.workingColorSpace,i);const t=`mat3( ${Dc.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(i)){case oo:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function qc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+U2(i.getShaderSource(t),a)}else return r}function O2(i,t){const e=N2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function F2(i,t){let e;switch(t){case F0:e="Linear";break;case z0:e="Reinhard";break;case B0:e="Cineon";break;case k0:e="ACESFilmic";break;case V0:e="AgX";break;case Kc:e="Neutral";break;case H0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const $r=new k;function z2(){we.getLuminanceCoefficients($r);const i=$r.x.toFixed(4),t=$r.y.toFixed(4),e=$r.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sr).join(`
`)}function k2(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function H2(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function sr(i){return i!==""}function Uc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Nc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const V2=/^[ \t]*#include +<([\w\d./]+)>/gm;function $a(i){return i.replace(V2,W2)}const G2=new Map;function W2(i,t){let e=ge[t];if(e===void 0){const n=G2.get(t);if(n!==void 0)e=ge[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return $a(e)}const X2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Oc(i){return i.replace(X2,Y2)}function Y2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Z2(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Zc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===jc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===pi&&(t="SHADOWMAP_TYPE_VSM"),t}function j2(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ns:case Os:t="ENVMAP_TYPE_CUBE";break;case mo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function K2(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Os&&(t="ENVMAP_MODE_REFRACTION"),t}function J2(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case tl:t="ENVMAP_BLENDING_MULTIPLY";break;case N0:t="ENVMAP_BLENDING_MIX";break;case O0:t="ENVMAP_BLENDING_ADD";break}return t}function $2(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Q2(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Z2(e),l=j2(e),h=K2(e),f=J2(e),p=$2(e),d=B2(e),x=k2(r),g=s.createProgram();let m,u,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(sr).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(sr).join(`
`),u.length>0&&(u+=`
`)):(m=[Fc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sr).join(`
`),u=[Fc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Li?"#define TONE_MAPPING":"",e.toneMapping!==Li?ge.tonemapping_pars_fragment:"",e.toneMapping!==Li?F2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,O2("linearToOutputTexel",e.outputColorSpace),z2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(sr).join(`
`)),o=$a(o),o=Uc(o,e),o=Nc(o,e),a=$a(a),a=Uc(a,e),a=Nc(a,e),o=Oc(o),a=Oc(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===Ul?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ul?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const b=M+m+o,v=M+u+a,I=Ic(s,s.VERTEX_SHADER,b),S=Ic(s,s.FRAGMENT_SHADER,v);s.attachShader(g,I),s.attachShader(g,S),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(N){if(i.debug.checkShaderErrors){const B=s.getProgramInfoLog(g)||"",H=s.getShaderInfoLog(I)||"",st=s.getShaderInfoLog(S)||"",$=B.trim(),at=H.trim(),ut=st.trim();let nt=!0,bt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(nt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,I,S);else{const Rt=qc(s,I,"vertex"),z=qc(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+$+`
`+Rt+`
`+z)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(at===""||ut==="")&&(bt=!1);bt&&(N.diagnostics={runnable:nt,programLog:$,vertexShader:{log:at,prefix:m},fragmentShader:{log:ut,prefix:u}})}s.deleteShader(I),s.deleteShader(S),C=new so(s,g),_=H2(s,g)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let _;this.getAttributes=function(){return _===void 0&&A(this),_};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(g,D2)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=q2++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=I,this.fragmentShader=S,this}let tm=0;class em{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new nm(t),e.set(t,n)),n}}class nm{constructor(t){this.id=tm++,this.code=t,this.usedTimes=0}}function im(i,t,e,n,s,r,o){const a=new lh,c=new em,l=new Set,h=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures;let d=s.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,y,N,B,H){const st=B.fog,$=H.geometry,at=_.isMeshStandardMaterial?B.environment:null,ut=(_.isMeshStandardMaterial?e:t).get(_.envMap||at),nt=ut&&ut.mapping===mo?ut.image.height:null,bt=x[_.type];_.precision!==null&&(d=s.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));const Rt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,z=Rt!==void 0?Rt.length:0;let G=0;$.morphAttributes.position!==void 0&&(G=1),$.morphAttributes.normal!==void 0&&(G=2),$.morphAttributes.color!==void 0&&(G=3);let R,j,F,q;if(bt){const ot=Zn[bt];R=ot.vertexShader,j=ot.fragmentShader}else R=_.vertexShader,j=_.fragmentShader,c.update(_),F=c.getVertexShaderID(_),q=c.getFragmentShaderID(_);const w=i.getRenderTarget(),U=i.state.buffers.depth.getReversed(),K=H.isInstancedMesh===!0,ct=H.isBatchedMesh===!0,Mt=!!_.map,O=!!_.matcap,E=!!ut,V=!!_.aoMap,W=!!_.lightMap,Y=!!_.bumpMap,J=!!_.normalMap,ht=!!_.displacementMap,lt=!!_.emissiveMap,pt=!!_.metalnessMap,Bt=!!_.roughnessMap,Ot=_.anisotropy>0,P=_.clearcoat>0,T=_.dispersion>0,et=_.iridescence>0,dt=_.sheen>0,wt=_.transmission>0,xt=Ot&&!!_.anisotropyMap,Kt=P&&!!_.clearcoatMap,Lt=P&&!!_.clearcoatNormalMap,Jt=P&&!!_.clearcoatRoughnessMap,Yt=et&&!!_.iridescenceMap,Pt=et&&!!_.iridescenceThicknessMap,Ut=dt&&!!_.sheenColorMap,se=dt&&!!_.sheenRoughnessMap,Wt=!!_.specularMap,zt=!!_.specularColorMap,ue=!!_.specularIntensityMap,Q=wt&&!!_.transmissionMap,Ct=wt&&!!_.thicknessMap,Nt=!!_.gradientMap,Xt=!!_.alphaMap,It=_.alphaTest>0,Et=!!_.alphaHash,$t=!!_.extensions;let L=Li;_.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(L=i.toneMapping);const Z={shaderID:bt,shaderType:_.type,shaderName:_.name,vertexShader:R,fragmentShader:j,defines:_.defines,customVertexShaderID:F,customFragmentShaderID:q,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:ct,batchingColor:ct&&H._colorsTexture!==null,instancing:K,instancingColor:K&&H.instanceColor!==null,instancingMorph:K&&H.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:w===null?i.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Fs,alphaToCoverage:!!_.alphaToCoverage,map:Mt,matcap:O,envMap:E,envMapMode:E&&ut.mapping,envMapCubeUVHeight:nt,aoMap:V,lightMap:W,bumpMap:Y,normalMap:J,displacementMap:p&&ht,emissiveMap:lt,normalMapObjectSpace:J&&_.normalMapType===Y0,normalMapTangentSpace:J&&_.normalMapType===ll,metalnessMap:pt,roughnessMap:Bt,anisotropy:Ot,anisotropyMap:xt,clearcoat:P,clearcoatMap:Kt,clearcoatNormalMap:Lt,clearcoatRoughnessMap:Jt,dispersion:T,iridescence:et,iridescenceMap:Yt,iridescenceThicknessMap:Pt,sheen:dt,sheenColorMap:Ut,sheenRoughnessMap:se,specularMap:Wt,specularColorMap:zt,specularIntensityMap:ue,transmission:wt,transmissionMap:Q,thicknessMap:Ct,gradientMap:Nt,opaque:_.transparent===!1&&_.blending===Ls&&_.alphaToCoverage===!1,alphaMap:Xt,alphaTest:It,alphaHash:Et,combine:_.combine,mapUv:Mt&&g(_.map.channel),aoMapUv:V&&g(_.aoMap.channel),lightMapUv:W&&g(_.lightMap.channel),bumpMapUv:Y&&g(_.bumpMap.channel),normalMapUv:J&&g(_.normalMap.channel),displacementMapUv:ht&&g(_.displacementMap.channel),emissiveMapUv:lt&&g(_.emissiveMap.channel),metalnessMapUv:pt&&g(_.metalnessMap.channel),roughnessMapUv:Bt&&g(_.roughnessMap.channel),anisotropyMapUv:xt&&g(_.anisotropyMap.channel),clearcoatMapUv:Kt&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:Lt&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Jt&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Yt&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:se&&g(_.sheenRoughnessMap.channel),specularMapUv:Wt&&g(_.specularMap.channel),specularColorMapUv:zt&&g(_.specularColorMap.channel),specularIntensityMapUv:ue&&g(_.specularIntensityMap.channel),transmissionMapUv:Q&&g(_.transmissionMap.channel),thicknessMapUv:Ct&&g(_.thicknessMap.channel),alphaMapUv:Xt&&g(_.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(J||Ot),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!$.attributes.uv&&(Mt||Xt),fog:!!st,useFog:_.fog===!0,fogExp2:!!st&&st.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:U,skinning:H.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:G,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:L,decodeVideoTexture:Mt&&_.map.isVideoTexture===!0&&we.getTransfer(_.map.colorSpace)===Ce,decodeVideoTextureEmissive:lt&&_.emissiveMap.isVideoTexture===!0&&we.getTransfer(_.emissiveMap.colorSpace)===Ce,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ze,flipSided:_.side===hn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:$t&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&_.extensions.multiDraw===!0||ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Z.vertexUv1s=l.has(1),Z.vertexUv2s=l.has(2),Z.vertexUv3s=l.has(3),l.clear(),Z}function u(_){const y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(const N in _.defines)y.push(N),y.push(_.defines[N]);return _.isRawShaderMaterial===!1&&(M(y,_),b(y,_),y.push(i.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function M(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function b(_,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),_.push(a.mask)}function v(_){const y=x[_.type];let N;if(y){const B=Zn[y];N=Ou.clone(B.uniforms)}else N=_.uniforms;return N}function I(_,y){let N;for(let B=0,H=h.length;B<H;B++){const st=h[B];if(st.cacheKey===y){N=st,++N.usedTimes;break}}return N===void 0&&(N=new Q2(i,y,_,r),h.push(N)),N}function S(_){if(--_.usedTimes===0){const y=h.indexOf(_);h[y]=h[h.length-1],h.pop(),_.destroy()}}function A(_){c.remove(_)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:v,acquireProgram:I,releaseProgram:S,releaseShaderCache:A,programs:h,dispose:C}}function sm(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function rm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function zc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,p,d,x,g,m){let u=i[t];return u===void 0?(u={id:f.id,object:f,geometry:p,material:d,groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},i[t]=u):(u.id=f.id,u.object=f,u.geometry=p,u.material=d,u.groupOrder=x,u.renderOrder=f.renderOrder,u.z=g,u.group=m),t++,u}function a(f,p,d,x,g,m){const u=o(f,p,d,x,g,m);d.transmission>0?n.push(u):d.transparent===!0?s.push(u):e.push(u)}function c(f,p,d,x,g,m){const u=o(f,p,d,x,g,m);d.transmission>0?n.unshift(u):d.transparent===!0?s.unshift(u):e.unshift(u)}function l(f,p){e.length>1&&e.sort(f||rm),n.length>1&&n.sort(p||zc),s.length>1&&s.sort(p||zc)}function h(){for(let f=t,p=i.length;f<p;f++){const d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function om(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Bc,i.set(n,[o])):s>=r.length?(o=new Bc,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function am(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new pe};break;case"SpotLight":e={position:new k,direction:new k,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new pe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":e={color:new pe,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function lm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let cm=0;function hm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function um(i){const t=new am,e=lm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);const s=new k,r=new be,o=new be;function a(l){let h=0,f=0,p=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let d=0,x=0,g=0,m=0,u=0,M=0,b=0,v=0,I=0,S=0,A=0;l.sort(hm);for(let _=0,y=l.length;_<y;_++){const N=l[_],B=N.color,H=N.intensity,st=N.distance,$=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)h+=B.r*H,f+=B.g*H,p+=B.b*H;else if(N.isLightProbe){for(let at=0;at<9;at++)n.probe[at].addScaledVector(N.sh.coefficients[at],H);A++}else if(N.isDirectionalLight){const at=t.get(N);if(at.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const ut=N.shadow,nt=e.get(N);nt.shadowIntensity=ut.intensity,nt.shadowBias=ut.bias,nt.shadowNormalBias=ut.normalBias,nt.shadowRadius=ut.radius,nt.shadowMapSize=ut.mapSize,n.directionalShadow[d]=nt,n.directionalShadowMap[d]=$,n.directionalShadowMatrix[d]=N.shadow.matrix,M++}n.directional[d]=at,d++}else if(N.isSpotLight){const at=t.get(N);at.position.setFromMatrixPosition(N.matrixWorld),at.color.copy(B).multiplyScalar(H),at.distance=st,at.coneCos=Math.cos(N.angle),at.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),at.decay=N.decay,n.spot[g]=at;const ut=N.shadow;if(N.map&&(n.spotLightMap[I]=N.map,I++,ut.updateMatrices(N),N.castShadow&&S++),n.spotLightMatrix[g]=ut.matrix,N.castShadow){const nt=e.get(N);nt.shadowIntensity=ut.intensity,nt.shadowBias=ut.bias,nt.shadowNormalBias=ut.normalBias,nt.shadowRadius=ut.radius,nt.shadowMapSize=ut.mapSize,n.spotShadow[g]=nt,n.spotShadowMap[g]=$,v++}g++}else if(N.isRectAreaLight){const at=t.get(N);at.color.copy(B).multiplyScalar(H),at.halfWidth.set(N.width*.5,0,0),at.halfHeight.set(0,N.height*.5,0),n.rectArea[m]=at,m++}else if(N.isPointLight){const at=t.get(N);if(at.color.copy(N.color).multiplyScalar(N.intensity),at.distance=N.distance,at.decay=N.decay,N.castShadow){const ut=N.shadow,nt=e.get(N);nt.shadowIntensity=ut.intensity,nt.shadowBias=ut.bias,nt.shadowNormalBias=ut.normalBias,nt.shadowRadius=ut.radius,nt.shadowMapSize=ut.mapSize,nt.shadowCameraNear=ut.camera.near,nt.shadowCameraFar=ut.camera.far,n.pointShadow[x]=nt,n.pointShadowMap[x]=$,n.pointShadowMatrix[x]=N.shadow.matrix,b++}n.point[x]=at,x++}else if(N.isHemisphereLight){const at=t.get(N);at.skyColor.copy(N.color).multiplyScalar(H),at.groundColor.copy(N.groundColor).multiplyScalar(H),n.hemi[u]=at,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=p;const C=n.hash;(C.directionalLength!==d||C.pointLength!==x||C.spotLength!==g||C.rectAreaLength!==m||C.hemiLength!==u||C.numDirectionalShadows!==M||C.numPointShadows!==b||C.numSpotShadows!==v||C.numSpotMaps!==I||C.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=u,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+I-S,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,C.directionalLength=d,C.pointLength=x,C.spotLength=g,C.rectAreaLength=m,C.hemiLength=u,C.numDirectionalShadows=M,C.numPointShadows=b,C.numSpotShadows=v,C.numSpotMaps=I,C.numLightProbes=A,n.version=cm++)}function c(l,h){let f=0,p=0,d=0,x=0,g=0;const m=h.matrixWorldInverse;for(let u=0,M=l.length;u<M;u++){const b=l[u];if(b.isDirectionalLight){const v=n.directional[f];v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(b.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(b.isRectAreaLight){const v=n.rectArea[x];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){const v=n.point[p];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),p++}else if(b.isHemisphereLight){const v=n.hemi[g];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:n}}function kc(i){const t=new um(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function fm(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new kc(i),t.set(s,[a])):r>=o.length?(a=new kc(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const dm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pm=`uniform sampler2D shadow_pass;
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
}`;function mm(i,t,e){let n=new pl;const s=new St,r=new St,o=new Ie,a=new Lf({depthPacking:X0}),c=new If,l={},h=e.maxTextureSize,f={[Di]:hn,[hn]:Di,[ze]:ze},p=new qi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:dm,fragmentShader:pm}),d=p.clone();d.defines.HORIZONTAL_PASS=1;const x=new De;x.setAttribute("position",new Nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new _e(x,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zc;let u=this.type;this.render=function(S,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;const _=i.getRenderTarget(),y=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Pi),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const H=u!==pi&&this.type===pi,st=u===pi&&this.type!==pi;for(let $=0,at=S.length;$<at;$++){const ut=S[$],nt=ut.shadow;if(nt===void 0){console.warn("THREE.WebGLShadowMap:",ut,"has no shadow.");continue}if(nt.autoUpdate===!1&&nt.needsUpdate===!1)continue;s.copy(nt.mapSize);const bt=nt.getFrameExtents();if(s.multiply(bt),r.copy(nt.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/bt.x),s.x=r.x*bt.x,nt.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/bt.y),s.y=r.y*bt.y,nt.mapSize.y=r.y)),nt.map===null||H===!0||st===!0){const z=this.type!==pi?{minFilter:wn,magFilter:wn}:{};nt.map!==null&&nt.map.dispose(),nt.map=new ts(s.x,s.y,z),nt.map.texture.name=ut.name+".shadowMap",nt.camera.updateProjectionMatrix()}i.setRenderTarget(nt.map),i.clear();const Rt=nt.getViewportCount();for(let z=0;z<Rt;z++){const G=nt.getViewport(z);o.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),B.viewport(o),nt.updateMatrices(ut,z),n=nt.getFrustum(),v(A,C,nt.camera,ut,this.type)}nt.isPointLightShadow!==!0&&this.type===pi&&M(nt,C),nt.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(_,y,N)};function M(S,A){const C=t.update(g);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new ts(s.x,s.y)),p.uniforms.shadow_pass.value=S.map.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(A,null,C,p,g,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(A,null,C,d,g,null)}function b(S,A,C,_){let y=null;const N=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)y=N;else if(y=C.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const B=y.uuid,H=A.uuid;let st=l[B];st===void 0&&(st={},l[B]=st);let $=st[H];$===void 0&&($=y.clone(),st[H]=$,A.addEventListener("dispose",I)),y=$}if(y.visible=A.visible,y.wireframe=A.wireframe,_===pi?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:f[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const B=i.properties.get(y);B.light=C}return y}function v(S,A,C,_,y){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&y===pi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);const H=t.update(S),st=S.material;if(Array.isArray(st)){const $=H.groups;for(let at=0,ut=$.length;at<ut;at++){const nt=$[at],bt=st[nt.materialIndex];if(bt&&bt.visible){const Rt=b(S,bt,_,y);S.onBeforeShadow(i,S,A,C,H,Rt,nt),i.renderBufferDirect(C,null,H,Rt,S,nt),S.onAfterShadow(i,S,A,C,H,Rt,nt)}}}else if(st.visible){const $=b(S,st,_,y);S.onBeforeShadow(i,S,A,C,H,$,null),i.renderBufferDirect(C,null,H,$,S,null),S.onAfterShadow(i,S,A,C,H,$,null)}}const B=S.children;for(let H=0,st=B.length;H<st;H++)v(B[H],A,C,_,y)}function I(S){S.target.removeEventListener("dispose",I);for(const C in l){const _=l[C],y=S.target.uuid;y in _&&(_[y].dispose(),delete _[y])}}}const gm={[ca]:ha,[ua]:pa,[fa]:ma,[Us]:da,[ha]:ca,[pa]:ua,[ma]:fa,[da]:Us};function xm(i,t){function e(){let Q=!1;const Ct=new Ie;let Nt=null;const Xt=new Ie(0,0,0,0);return{setMask:function(It){Nt!==It&&!Q&&(i.colorMask(It,It,It,It),Nt=It)},setLocked:function(It){Q=It},setClear:function(It,Et,$t,L,Z){Z===!0&&(It*=L,Et*=L,$t*=L),Ct.set(It,Et,$t,L),Xt.equals(Ct)===!1&&(i.clearColor(It,Et,$t,L),Xt.copy(Ct))},reset:function(){Q=!1,Nt=null,Xt.set(-1,0,0,0)}}}function n(){let Q=!1,Ct=!1,Nt=null,Xt=null,It=null;return{setReversed:function(Et){if(Ct!==Et){const $t=t.get("EXT_clip_control");Et?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),Ct=Et;const L=It;It=null,this.setClear(L)}},getReversed:function(){return Ct},setTest:function(Et){Et?w(i.DEPTH_TEST):U(i.DEPTH_TEST)},setMask:function(Et){Nt!==Et&&!Q&&(i.depthMask(Et),Nt=Et)},setFunc:function(Et){if(Ct&&(Et=gm[Et]),Xt!==Et){switch(Et){case ca:i.depthFunc(i.NEVER);break;case ha:i.depthFunc(i.ALWAYS);break;case ua:i.depthFunc(i.LESS);break;case Us:i.depthFunc(i.LEQUAL);break;case fa:i.depthFunc(i.EQUAL);break;case da:i.depthFunc(i.GEQUAL);break;case pa:i.depthFunc(i.GREATER);break;case ma:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Xt=Et}},setLocked:function(Et){Q=Et},setClear:function(Et){It!==Et&&(Ct&&(Et=1-Et),i.clearDepth(Et),It=Et)},reset:function(){Q=!1,Nt=null,Xt=null,It=null,Ct=!1}}}function s(){let Q=!1,Ct=null,Nt=null,Xt=null,It=null,Et=null,$t=null,L=null,Z=null;return{setTest:function(ot){Q||(ot?w(i.STENCIL_TEST):U(i.STENCIL_TEST))},setMask:function(ot){Ct!==ot&&!Q&&(i.stencilMask(ot),Ct=ot)},setFunc:function(ot,_t,Tt){(Nt!==ot||Xt!==_t||It!==Tt)&&(i.stencilFunc(ot,_t,Tt),Nt=ot,Xt=_t,It=Tt)},setOp:function(ot,_t,Tt){(Et!==ot||$t!==_t||L!==Tt)&&(i.stencilOp(ot,_t,Tt),Et=ot,$t=_t,L=Tt)},setLocked:function(ot){Q=ot},setClear:function(ot){Z!==ot&&(i.clearStencil(ot),Z=ot)},reset:function(){Q=!1,Ct=null,Nt=null,Xt=null,It=null,Et=null,$t=null,L=null,Z=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},f={},p=new WeakMap,d=[],x=null,g=!1,m=null,u=null,M=null,b=null,v=null,I=null,S=null,A=new pe(0,0,0),C=0,_=!1,y=null,N=null,B=null,H=null,st=null;const $=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let at=!1,ut=0;const nt=i.getParameter(i.VERSION);nt.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(nt)[1]),at=ut>=1):nt.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),at=ut>=2);let bt=null,Rt={};const z=i.getParameter(i.SCISSOR_BOX),G=i.getParameter(i.VIEWPORT),R=new Ie().fromArray(z),j=new Ie().fromArray(G);function F(Q,Ct,Nt,Xt){const It=new Uint8Array(4),Et=i.createTexture();i.bindTexture(Q,Et),i.texParameteri(Q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<Nt;$t++)Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?i.texImage3D(Ct,0,i.RGBA,1,1,Xt,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(Ct+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return Et}const q={};q[i.TEXTURE_2D]=F(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=F(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=F(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=F(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),w(i.DEPTH_TEST),o.setFunc(Us),Y(!1),J(Pl),w(i.CULL_FACE),V(Pi);function w(Q){h[Q]!==!0&&(i.enable(Q),h[Q]=!0)}function U(Q){h[Q]!==!1&&(i.disable(Q),h[Q]=!1)}function K(Q,Ct){return f[Q]!==Ct?(i.bindFramebuffer(Q,Ct),f[Q]=Ct,Q===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Ct),Q===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Ct),!0):!1}function ct(Q,Ct){let Nt=d,Xt=!1;if(Q){Nt=p.get(Ct),Nt===void 0&&(Nt=[],p.set(Ct,Nt));const It=Q.textures;if(Nt.length!==It.length||Nt[0]!==i.COLOR_ATTACHMENT0){for(let Et=0,$t=It.length;Et<$t;Et++)Nt[Et]=i.COLOR_ATTACHMENT0+Et;Nt.length=It.length,Xt=!0}}else Nt[0]!==i.BACK&&(Nt[0]=i.BACK,Xt=!0);Xt&&i.drawBuffers(Nt)}function Mt(Q){return x!==Q?(i.useProgram(Q),x=Q,!0):!1}const O={[Yi]:i.FUNC_ADD,[v0]:i.FUNC_SUBTRACT,[y0]:i.FUNC_REVERSE_SUBTRACT};O[b0]=i.MIN,O[M0]=i.MAX;const E={[S0]:i.ZERO,[w0]:i.ONE,[E0]:i.SRC_COLOR,[aa]:i.SRC_ALPHA,[L0]:i.SRC_ALPHA_SATURATE,[C0]:i.DST_COLOR,[A0]:i.DST_ALPHA,[T0]:i.ONE_MINUS_SRC_COLOR,[la]:i.ONE_MINUS_SRC_ALPHA,[P0]:i.ONE_MINUS_DST_COLOR,[R0]:i.ONE_MINUS_DST_ALPHA,[I0]:i.CONSTANT_COLOR,[D0]:i.ONE_MINUS_CONSTANT_COLOR,[q0]:i.CONSTANT_ALPHA,[U0]:i.ONE_MINUS_CONSTANT_ALPHA};function V(Q,Ct,Nt,Xt,It,Et,$t,L,Z,ot){if(Q===Pi){g===!0&&(U(i.BLEND),g=!1);return}if(g===!1&&(w(i.BLEND),g=!0),Q!==_0){if(Q!==m||ot!==_){if((u!==Yi||v!==Yi)&&(i.blendEquation(i.FUNC_ADD),u=Yi,v=Yi),ot)switch(Q){case Ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ll:i.blendFunc(i.ONE,i.ONE);break;case Il:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}else switch(Q){case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ll:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Il:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}M=null,b=null,I=null,S=null,A.set(0,0,0),C=0,m=Q,_=ot}return}It=It||Ct,Et=Et||Nt,$t=$t||Xt,(Ct!==u||It!==v)&&(i.blendEquationSeparate(O[Ct],O[It]),u=Ct,v=It),(Nt!==M||Xt!==b||Et!==I||$t!==S)&&(i.blendFuncSeparate(E[Nt],E[Xt],E[Et],E[$t]),M=Nt,b=Xt,I=Et,S=$t),(L.equals(A)===!1||Z!==C)&&(i.blendColor(L.r,L.g,L.b,Z),A.copy(L),C=Z),m=Q,_=!1}function W(Q,Ct){Q.side===ze?U(i.CULL_FACE):w(i.CULL_FACE);let Nt=Q.side===hn;Ct&&(Nt=!Nt),Y(Nt),Q.blending===Ls&&Q.transparent===!1?V(Pi):V(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),o.setFunc(Q.depthFunc),o.setTest(Q.depthTest),o.setMask(Q.depthWrite),r.setMask(Q.colorWrite);const Xt=Q.stencilWrite;a.setTest(Xt),Xt&&(a.setMask(Q.stencilWriteMask),a.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),a.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),lt(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?w(i.SAMPLE_ALPHA_TO_COVERAGE):U(i.SAMPLE_ALPHA_TO_COVERAGE)}function Y(Q){y!==Q&&(Q?i.frontFace(i.CW):i.frontFace(i.CCW),y=Q)}function J(Q){Q!==g0?(w(i.CULL_FACE),Q!==N&&(Q===Pl?i.cullFace(i.BACK):Q===x0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):U(i.CULL_FACE),N=Q}function ht(Q){Q!==B&&(at&&i.lineWidth(Q),B=Q)}function lt(Q,Ct,Nt){Q?(w(i.POLYGON_OFFSET_FILL),(H!==Ct||st!==Nt)&&(i.polygonOffset(Ct,Nt),H=Ct,st=Nt)):U(i.POLYGON_OFFSET_FILL)}function pt(Q){Q?w(i.SCISSOR_TEST):U(i.SCISSOR_TEST)}function Bt(Q){Q===void 0&&(Q=i.TEXTURE0+$-1),bt!==Q&&(i.activeTexture(Q),bt=Q)}function Ot(Q,Ct,Nt){Nt===void 0&&(bt===null?Nt=i.TEXTURE0+$-1:Nt=bt);let Xt=Rt[Nt];Xt===void 0&&(Xt={type:void 0,texture:void 0},Rt[Nt]=Xt),(Xt.type!==Q||Xt.texture!==Ct)&&(bt!==Nt&&(i.activeTexture(Nt),bt=Nt),i.bindTexture(Q,Ct||q[Q]),Xt.type=Q,Xt.texture=Ct)}function P(){const Q=Rt[bt];Q!==void 0&&Q.type!==void 0&&(i.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function et(){try{i.compressedTexImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function dt(){try{i.texSubImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function wt(){try{i.texSubImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function xt(){try{i.compressedTexSubImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Kt(){try{i.compressedTexSubImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Lt(){try{i.texStorage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Jt(){try{i.texStorage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Yt(){try{i.texImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Pt(){try{i.texImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ut(Q){R.equals(Q)===!1&&(i.scissor(Q.x,Q.y,Q.z,Q.w),R.copy(Q))}function se(Q){j.equals(Q)===!1&&(i.viewport(Q.x,Q.y,Q.z,Q.w),j.copy(Q))}function Wt(Q,Ct){let Nt=l.get(Ct);Nt===void 0&&(Nt=new WeakMap,l.set(Ct,Nt));let Xt=Nt.get(Q);Xt===void 0&&(Xt=i.getUniformBlockIndex(Ct,Q.name),Nt.set(Q,Xt))}function zt(Q,Ct){const Xt=l.get(Ct).get(Q);c.get(Ct)!==Xt&&(i.uniformBlockBinding(Ct,Xt,Q.__bindingPointIndex),c.set(Ct,Xt))}function ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},bt=null,Rt={},f={},p=new WeakMap,d=[],x=null,g=!1,m=null,u=null,M=null,b=null,v=null,I=null,S=null,A=new pe(0,0,0),C=0,_=!1,y=null,N=null,B=null,H=null,st=null,R.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:w,disable:U,bindFramebuffer:K,drawBuffers:ct,useProgram:Mt,setBlending:V,setMaterial:W,setFlipSided:Y,setCullFace:J,setLineWidth:ht,setPolygonOffset:lt,setScissorTest:pt,activeTexture:Bt,bindTexture:Ot,unbindTexture:P,compressedTexImage2D:T,compressedTexImage3D:et,texImage2D:Yt,texImage3D:Pt,updateUBOMapping:Wt,uniformBlockBinding:zt,texStorage2D:Lt,texStorage3D:Jt,texSubImage2D:dt,texSubImage3D:wt,compressedTexSubImage2D:xt,compressedTexSubImage3D:Kt,scissor:Ut,viewport:se,reset:ue}}function _m(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new St,h=new WeakMap;let f;const p=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,T){return d?new OffscreenCanvas(P,T):lo("canvas")}function g(P,T,et){let dt=1;const wt=Ot(P);if((wt.width>et||wt.height>et)&&(dt=et/Math.max(wt.width,wt.height)),dt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const xt=Math.floor(dt*wt.width),Kt=Math.floor(dt*wt.height);f===void 0&&(f=x(xt,Kt));const Lt=T?x(xt,Kt):f;return Lt.width=xt,Lt.height=Kt,Lt.getContext("2d").drawImage(P,0,0,xt,Kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+wt.width+"x"+wt.height+") to ("+xt+"x"+Kt+")."),Lt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+wt.width+"x"+wt.height+")."),P;return P}function m(P){return P.generateMipmaps}function u(P){i.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(P,T,et,dt,wt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let xt=T;if(T===i.RED&&(et===i.FLOAT&&(xt=i.R32F),et===i.HALF_FLOAT&&(xt=i.R16F),et===i.UNSIGNED_BYTE&&(xt=i.R8)),T===i.RED_INTEGER&&(et===i.UNSIGNED_BYTE&&(xt=i.R8UI),et===i.UNSIGNED_SHORT&&(xt=i.R16UI),et===i.UNSIGNED_INT&&(xt=i.R32UI),et===i.BYTE&&(xt=i.R8I),et===i.SHORT&&(xt=i.R16I),et===i.INT&&(xt=i.R32I)),T===i.RG&&(et===i.FLOAT&&(xt=i.RG32F),et===i.HALF_FLOAT&&(xt=i.RG16F),et===i.UNSIGNED_BYTE&&(xt=i.RG8)),T===i.RG_INTEGER&&(et===i.UNSIGNED_BYTE&&(xt=i.RG8UI),et===i.UNSIGNED_SHORT&&(xt=i.RG16UI),et===i.UNSIGNED_INT&&(xt=i.RG32UI),et===i.BYTE&&(xt=i.RG8I),et===i.SHORT&&(xt=i.RG16I),et===i.INT&&(xt=i.RG32I)),T===i.RGB_INTEGER&&(et===i.UNSIGNED_BYTE&&(xt=i.RGB8UI),et===i.UNSIGNED_SHORT&&(xt=i.RGB16UI),et===i.UNSIGNED_INT&&(xt=i.RGB32UI),et===i.BYTE&&(xt=i.RGB8I),et===i.SHORT&&(xt=i.RGB16I),et===i.INT&&(xt=i.RGB32I)),T===i.RGBA_INTEGER&&(et===i.UNSIGNED_BYTE&&(xt=i.RGBA8UI),et===i.UNSIGNED_SHORT&&(xt=i.RGBA16UI),et===i.UNSIGNED_INT&&(xt=i.RGBA32UI),et===i.BYTE&&(xt=i.RGBA8I),et===i.SHORT&&(xt=i.RGBA16I),et===i.INT&&(xt=i.RGBA32I)),T===i.RGB&&(et===i.UNSIGNED_INT_5_9_9_9_REV&&(xt=i.RGB9_E5),et===i.UNSIGNED_INT_10F_11F_11F_REV&&(xt=i.R11F_G11F_B10F)),T===i.RGBA){const Kt=wt?oo:we.getTransfer(dt);et===i.FLOAT&&(xt=i.RGBA32F),et===i.HALF_FLOAT&&(xt=i.RGBA16F),et===i.UNSIGNED_BYTE&&(xt=Kt===Ce?i.SRGB8_ALPHA8:i.RGBA8),et===i.UNSIGNED_SHORT_4_4_4_4&&(xt=i.RGBA4),et===i.UNSIGNED_SHORT_5_5_5_1&&(xt=i.RGB5_A1)}return(xt===i.R16F||xt===i.R32F||xt===i.RG16F||xt===i.RG32F||xt===i.RGBA16F||xt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),xt}function v(P,T){let et;return P?T===null||T===Qi||T===hr?et=i.DEPTH24_STENCIL8:T===Jn?et=i.DEPTH32F_STENCIL8:T===cr&&(et=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Qi||T===hr?et=i.DEPTH_COMPONENT24:T===Jn?et=i.DEPTH_COMPONENT32F:T===cr&&(et=i.DEPTH_COMPONENT16),et}function I(P,T){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==wn&&P.minFilter!==Kn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function S(P){const T=P.target;T.removeEventListener("dispose",S),C(T),T.isVideoTexture&&h.delete(T)}function A(P){const T=P.target;T.removeEventListener("dispose",A),y(T)}function C(P){const T=n.get(P);if(T.__webglInit===void 0)return;const et=P.source,dt=p.get(et);if(dt){const wt=dt[T.__cacheKey];wt.usedTimes--,wt.usedTimes===0&&_(P),Object.keys(dt).length===0&&p.delete(et)}n.remove(P)}function _(P){const T=n.get(P);i.deleteTexture(T.__webglTexture);const et=P.source,dt=p.get(et);delete dt[T.__cacheKey],o.memory.textures--}function y(P){const T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(T.__webglFramebuffer[dt]))for(let wt=0;wt<T.__webglFramebuffer[dt].length;wt++)i.deleteFramebuffer(T.__webglFramebuffer[dt][wt]);else i.deleteFramebuffer(T.__webglFramebuffer[dt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[dt])}else{if(Array.isArray(T.__webglFramebuffer))for(let dt=0;dt<T.__webglFramebuffer.length;dt++)i.deleteFramebuffer(T.__webglFramebuffer[dt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let dt=0;dt<T.__webglColorRenderbuffer.length;dt++)T.__webglColorRenderbuffer[dt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[dt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const et=P.textures;for(let dt=0,wt=et.length;dt<wt;dt++){const xt=n.get(et[dt]);xt.__webglTexture&&(i.deleteTexture(xt.__webglTexture),o.memory.textures--),n.remove(et[dt])}n.remove(P)}let N=0;function B(){N=0}function H(){const P=N;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),N+=1,P}function st(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function $(P,T){const et=n.get(P);if(P.isVideoTexture&&pt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&et.__version!==P.version){const dt=P.image;if(dt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(et,P,T);return}}else P.isExternalTexture&&(et.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,et.__webglTexture,i.TEXTURE0+T)}function at(P,T){const et=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&et.__version!==P.version){q(et,P,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,et.__webglTexture,i.TEXTURE0+T)}function ut(P,T){const et=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&et.__version!==P.version){q(et,P,T);return}e.bindTexture(i.TEXTURE_3D,et.__webglTexture,i.TEXTURE0+T)}function nt(P,T){const et=n.get(P);if(P.version>0&&et.__version!==P.version){w(et,P,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture,i.TEXTURE0+T)}const bt={[_a]:i.REPEAT,[Ki]:i.CLAMP_TO_EDGE,[va]:i.MIRRORED_REPEAT},Rt={[wn]:i.NEAREST,[G0]:i.NEAREST_MIPMAP_NEAREST,[Sr]:i.NEAREST_MIPMAP_LINEAR,[Kn]:i.LINEAR,[So]:i.LINEAR_MIPMAP_NEAREST,[Ji]:i.LINEAR_MIPMAP_LINEAR},z={[Z0]:i.NEVER,[tu]:i.ALWAYS,[j0]:i.LESS,[rh]:i.LEQUAL,[K0]:i.EQUAL,[Q0]:i.GEQUAL,[J0]:i.GREATER,[$0]:i.NOTEQUAL};function G(P,T){if(T.type===Jn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Kn||T.magFilter===So||T.magFilter===Sr||T.magFilter===Ji||T.minFilter===Kn||T.minFilter===So||T.minFilter===Sr||T.minFilter===Ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,bt[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,bt[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,bt[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Rt[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Rt[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,z[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===wn||T.minFilter!==Sr&&T.minFilter!==Ji||T.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function R(P,T){let et=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",S));const dt=T.source;let wt=p.get(dt);wt===void 0&&(wt={},p.set(dt,wt));const xt=st(T);if(xt!==P.__cacheKey){wt[xt]===void 0&&(wt[xt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,et=!0),wt[xt].usedTimes++;const Kt=wt[P.__cacheKey];Kt!==void 0&&(wt[P.__cacheKey].usedTimes--,Kt.usedTimes===0&&_(T)),P.__cacheKey=xt,P.__webglTexture=wt[xt].texture}return et}function j(P,T,et){return Math.floor(Math.floor(P/et)/T)}function F(P,T,et,dt){const xt=P.updateRanges;if(xt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,et,dt,T.data);else{xt.sort((Pt,Ut)=>Pt.start-Ut.start);let Kt=0;for(let Pt=1;Pt<xt.length;Pt++){const Ut=xt[Kt],se=xt[Pt],Wt=Ut.start+Ut.count,zt=j(se.start,T.width,4),ue=j(Ut.start,T.width,4);se.start<=Wt+1&&zt===ue&&j(se.start+se.count-1,T.width,4)===zt?Ut.count=Math.max(Ut.count,se.start+se.count-Ut.start):(++Kt,xt[Kt]=se)}xt.length=Kt+1;const Lt=i.getParameter(i.UNPACK_ROW_LENGTH),Jt=i.getParameter(i.UNPACK_SKIP_PIXELS),Yt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Pt=0,Ut=xt.length;Pt<Ut;Pt++){const se=xt[Pt],Wt=Math.floor(se.start/4),zt=Math.ceil(se.count/4),ue=Wt%T.width,Q=Math.floor(Wt/T.width),Ct=zt,Nt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),i.pixelStorei(i.UNPACK_SKIP_ROWS,Q),e.texSubImage2D(i.TEXTURE_2D,0,ue,Q,Ct,Nt,et,dt,T.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Lt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Jt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Yt)}}function q(P,T,et){let dt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(dt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(dt=i.TEXTURE_3D);const wt=R(P,T),xt=T.source;e.bindTexture(dt,P.__webglTexture,i.TEXTURE0+et);const Kt=n.get(xt);if(xt.version!==Kt.__version||wt===!0){e.activeTexture(i.TEXTURE0+et);const Lt=we.getPrimaries(we.workingColorSpace),Jt=T.colorSpace===Ci?null:we.getPrimaries(T.colorSpace),Yt=T.colorSpace===Ci||Lt===Jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let Pt=g(T.image,!1,s.maxTextureSize);Pt=Bt(T,Pt);const Ut=r.convert(T.format,T.colorSpace),se=r.convert(T.type);let Wt=b(T.internalFormat,Ut,se,T.colorSpace,T.isVideoTexture);G(dt,T);let zt;const ue=T.mipmaps,Q=T.isVideoTexture!==!0,Ct=Kt.__version===void 0||wt===!0,Nt=xt.dataReady,Xt=I(T,Pt);if(T.isDepthTexture)Wt=v(T.format===fr,T.type),Ct&&(Q?e.texStorage2D(i.TEXTURE_2D,1,Wt,Pt.width,Pt.height):e.texImage2D(i.TEXTURE_2D,0,Wt,Pt.width,Pt.height,0,Ut,se,null));else if(T.isDataTexture)if(ue.length>0){Q&&Ct&&e.texStorage2D(i.TEXTURE_2D,Xt,Wt,ue[0].width,ue[0].height);for(let It=0,Et=ue.length;It<Et;It++)zt=ue[It],Q?Nt&&e.texSubImage2D(i.TEXTURE_2D,It,0,0,zt.width,zt.height,Ut,se,zt.data):e.texImage2D(i.TEXTURE_2D,It,Wt,zt.width,zt.height,0,Ut,se,zt.data);T.generateMipmaps=!1}else Q?(Ct&&e.texStorage2D(i.TEXTURE_2D,Xt,Wt,Pt.width,Pt.height),Nt&&F(T,Pt,Ut,se)):e.texImage2D(i.TEXTURE_2D,0,Wt,Pt.width,Pt.height,0,Ut,se,Pt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Q&&Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,Wt,ue[0].width,ue[0].height,Pt.depth);for(let It=0,Et=ue.length;It<Et;It++)if(zt=ue[It],T.format!==Hn)if(Ut!==null)if(Q){if(Nt)if(T.layerUpdates.size>0){const $t=_c(zt.width,zt.height,T.format,T.type);for(const L of T.layerUpdates){const Z=zt.data.subarray(L*$t/zt.data.BYTES_PER_ELEMENT,(L+1)*$t/zt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,It,0,0,L,zt.width,zt.height,1,Ut,Z)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,It,0,0,0,zt.width,zt.height,Pt.depth,Ut,zt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,It,Wt,zt.width,zt.height,Pt.depth,0,zt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Q?Nt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,It,0,0,0,zt.width,zt.height,Pt.depth,Ut,se,zt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,It,Wt,zt.width,zt.height,Pt.depth,0,Ut,se,zt.data)}else{Q&&Ct&&e.texStorage2D(i.TEXTURE_2D,Xt,Wt,ue[0].width,ue[0].height);for(let It=0,Et=ue.length;It<Et;It++)zt=ue[It],T.format!==Hn?Ut!==null?Q?Nt&&e.compressedTexSubImage2D(i.TEXTURE_2D,It,0,0,zt.width,zt.height,Ut,zt.data):e.compressedTexImage2D(i.TEXTURE_2D,It,Wt,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Q?Nt&&e.texSubImage2D(i.TEXTURE_2D,It,0,0,zt.width,zt.height,Ut,se,zt.data):e.texImage2D(i.TEXTURE_2D,It,Wt,zt.width,zt.height,0,Ut,se,zt.data)}else if(T.isDataArrayTexture)if(Q){if(Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,Wt,Pt.width,Pt.height,Pt.depth),Nt)if(T.layerUpdates.size>0){const It=_c(Pt.width,Pt.height,T.format,T.type);for(const Et of T.layerUpdates){const $t=Pt.data.subarray(Et*It/Pt.data.BYTES_PER_ELEMENT,(Et+1)*It/Pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Et,Pt.width,Pt.height,1,Ut,se,$t)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Pt.width,Pt.height,Pt.depth,Ut,se,Pt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Wt,Pt.width,Pt.height,Pt.depth,0,Ut,se,Pt.data);else if(T.isData3DTexture)Q?(Ct&&e.texStorage3D(i.TEXTURE_3D,Xt,Wt,Pt.width,Pt.height,Pt.depth),Nt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Pt.width,Pt.height,Pt.depth,Ut,se,Pt.data)):e.texImage3D(i.TEXTURE_3D,0,Wt,Pt.width,Pt.height,Pt.depth,0,Ut,se,Pt.data);else if(T.isFramebufferTexture){if(Ct)if(Q)e.texStorage2D(i.TEXTURE_2D,Xt,Wt,Pt.width,Pt.height);else{let It=Pt.width,Et=Pt.height;for(let $t=0;$t<Xt;$t++)e.texImage2D(i.TEXTURE_2D,$t,Wt,It,Et,0,Ut,se,null),It>>=1,Et>>=1}}else if(ue.length>0){if(Q&&Ct){const It=Ot(ue[0]);e.texStorage2D(i.TEXTURE_2D,Xt,Wt,It.width,It.height)}for(let It=0,Et=ue.length;It<Et;It++)zt=ue[It],Q?Nt&&e.texSubImage2D(i.TEXTURE_2D,It,0,0,Ut,se,zt):e.texImage2D(i.TEXTURE_2D,It,Wt,Ut,se,zt);T.generateMipmaps=!1}else if(Q){if(Ct){const It=Ot(Pt);e.texStorage2D(i.TEXTURE_2D,Xt,Wt,It.width,It.height)}Nt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ut,se,Pt)}else e.texImage2D(i.TEXTURE_2D,0,Wt,Ut,se,Pt);m(T)&&u(dt),Kt.__version=xt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function w(P,T,et){if(T.image.length!==6)return;const dt=R(P,T),wt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+et);const xt=n.get(wt);if(wt.version!==xt.__version||dt===!0){e.activeTexture(i.TEXTURE0+et);const Kt=we.getPrimaries(we.workingColorSpace),Lt=T.colorSpace===Ci?null:we.getPrimaries(T.colorSpace),Jt=T.colorSpace===Ci||Kt===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);const Yt=T.isCompressedTexture||T.image[0].isCompressedTexture,Pt=T.image[0]&&T.image[0].isDataTexture,Ut=[];for(let Et=0;Et<6;Et++)!Yt&&!Pt?Ut[Et]=g(T.image[Et],!0,s.maxCubemapSize):Ut[Et]=Pt?T.image[Et].image:T.image[Et],Ut[Et]=Bt(T,Ut[Et]);const se=Ut[0],Wt=r.convert(T.format,T.colorSpace),zt=r.convert(T.type),ue=b(T.internalFormat,Wt,zt,T.colorSpace),Q=T.isVideoTexture!==!0,Ct=xt.__version===void 0||dt===!0,Nt=wt.dataReady;let Xt=I(T,se);G(i.TEXTURE_CUBE_MAP,T);let It;if(Yt){Q&&Ct&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,ue,se.width,se.height);for(let Et=0;Et<6;Et++){It=Ut[Et].mipmaps;for(let $t=0;$t<It.length;$t++){const L=It[$t];T.format!==Hn?Wt!==null?Q?Nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,$t,0,0,L.width,L.height,Wt,L.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,$t,ue,L.width,L.height,0,L.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Q?Nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,$t,0,0,L.width,L.height,Wt,zt,L.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,$t,ue,L.width,L.height,0,Wt,zt,L.data)}}}else{if(It=T.mipmaps,Q&&Ct){It.length>0&&Xt++;const Et=Ot(Ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,ue,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(Pt){Q?Nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,Ut[Et].width,Ut[Et].height,Wt,zt,Ut[Et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,ue,Ut[Et].width,Ut[Et].height,0,Wt,zt,Ut[Et].data);for(let $t=0;$t<It.length;$t++){const Z=It[$t].image[Et].image;Q?Nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,$t+1,0,0,Z.width,Z.height,Wt,zt,Z.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,$t+1,ue,Z.width,Z.height,0,Wt,zt,Z.data)}}else{Q?Nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,Wt,zt,Ut[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,ue,Wt,zt,Ut[Et]);for(let $t=0;$t<It.length;$t++){const L=It[$t];Q?Nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,$t+1,0,0,Wt,zt,L.image[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,$t+1,ue,Wt,zt,L.image[Et])}}}m(T)&&u(i.TEXTURE_CUBE_MAP),xt.__version=wt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function U(P,T,et,dt,wt,xt){const Kt=r.convert(et.format,et.colorSpace),Lt=r.convert(et.type),Jt=b(et.internalFormat,Kt,Lt,et.colorSpace),Yt=n.get(T),Pt=n.get(et);if(Pt.__renderTarget=T,!Yt.__hasExternalTextures){const Ut=Math.max(1,T.width>>xt),se=Math.max(1,T.height>>xt);wt===i.TEXTURE_3D||wt===i.TEXTURE_2D_ARRAY?e.texImage3D(wt,xt,Jt,Ut,se,T.depth,0,Kt,Lt,null):e.texImage2D(wt,xt,Jt,Ut,se,0,Kt,Lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),lt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,wt,Pt.__webglTexture,0,ht(T)):(wt===i.TEXTURE_2D||wt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&wt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,dt,wt,Pt.__webglTexture,xt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function K(P,T,et){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){const dt=T.depthTexture,wt=dt&&dt.isDepthTexture?dt.type:null,xt=v(T.stencilBuffer,wt),Kt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=ht(T);lt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt,xt,T.width,T.height):et?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,xt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,xt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Kt,i.RENDERBUFFER,P)}else{const dt=T.textures;for(let wt=0;wt<dt.length;wt++){const xt=dt[wt],Kt=r.convert(xt.format,xt.colorSpace),Lt=r.convert(xt.type),Jt=b(xt.internalFormat,Kt,Lt,xt.colorSpace),Yt=ht(T);et&&lt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt,Jt,T.width,T.height):lt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Yt,Jt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Jt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ct(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const dt=n.get(T.depthTexture);dt.__renderTarget=T,(!dt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),$(T.depthTexture,0);const wt=dt.__webglTexture,xt=ht(T);if(T.depthTexture.format===ur)lt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,wt,0,xt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,wt,0);else if(T.depthTexture.format===fr)lt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,wt,0,xt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,wt,0);else throw new Error("Unknown depthTexture format")}function Mt(P){const T=n.get(P),et=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const dt=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),dt){const wt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,dt.removeEventListener("dispose",wt)};dt.addEventListener("dispose",wt),T.__depthDisposeCallback=wt}T.__boundDepthTexture=dt}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(et)throw new Error("target.depthTexture not supported in Cube render targets");const dt=P.texture.mipmaps;dt&&dt.length>0?ct(T.__webglFramebuffer[0],P):ct(T.__webglFramebuffer,P)}else if(et){T.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[dt]),T.__webglDepthbuffer[dt]===void 0)T.__webglDepthbuffer[dt]=i.createRenderbuffer(),K(T.__webglDepthbuffer[dt],P,!1);else{const wt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=T.__webglDepthbuffer[dt];i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,xt)}}else{const dt=P.texture.mipmaps;if(dt&&dt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),K(T.__webglDepthbuffer,P,!1);else{const wt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,xt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function O(P,T,et){const dt=n.get(P);T!==void 0&&U(dt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),et!==void 0&&Mt(P)}function E(P){const T=P.texture,et=n.get(P),dt=n.get(T);P.addEventListener("dispose",A);const wt=P.textures,xt=P.isWebGLCubeRenderTarget===!0,Kt=wt.length>1;if(Kt||(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=T.version,o.memory.textures++),xt){et.__webglFramebuffer=[];for(let Lt=0;Lt<6;Lt++)if(T.mipmaps&&T.mipmaps.length>0){et.__webglFramebuffer[Lt]=[];for(let Jt=0;Jt<T.mipmaps.length;Jt++)et.__webglFramebuffer[Lt][Jt]=i.createFramebuffer()}else et.__webglFramebuffer[Lt]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){et.__webglFramebuffer=[];for(let Lt=0;Lt<T.mipmaps.length;Lt++)et.__webglFramebuffer[Lt]=i.createFramebuffer()}else et.__webglFramebuffer=i.createFramebuffer();if(Kt)for(let Lt=0,Jt=wt.length;Lt<Jt;Lt++){const Yt=n.get(wt[Lt]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&lt(P)===!1){et.__webglMultisampledFramebuffer=i.createFramebuffer(),et.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let Lt=0;Lt<wt.length;Lt++){const Jt=wt[Lt];et.__webglColorRenderbuffer[Lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,et.__webglColorRenderbuffer[Lt]);const Yt=r.convert(Jt.format,Jt.colorSpace),Pt=r.convert(Jt.type),Ut=b(Jt.internalFormat,Yt,Pt,Jt.colorSpace,P.isXRRenderTarget===!0),se=ht(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,Ut,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,et.__webglColorRenderbuffer[Lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(et.__webglDepthRenderbuffer=i.createRenderbuffer(),K(et.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xt){e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture),G(i.TEXTURE_CUBE_MAP,T);for(let Lt=0;Lt<6;Lt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Jt=0;Jt<T.mipmaps.length;Jt++)U(et.__webglFramebuffer[Lt][Jt],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Jt);else U(et.__webglFramebuffer[Lt],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0);m(T)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Kt){for(let Lt=0,Jt=wt.length;Lt<Jt;Lt++){const Yt=wt[Lt],Pt=n.get(Yt);let Ut=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Ut=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ut,Pt.__webglTexture),G(Ut,Yt),U(et.__webglFramebuffer,P,Yt,i.COLOR_ATTACHMENT0+Lt,Ut,0),m(Yt)&&u(Ut)}e.unbindTexture()}else{let Lt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Lt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Lt,dt.__webglTexture),G(Lt,T),T.mipmaps&&T.mipmaps.length>0)for(let Jt=0;Jt<T.mipmaps.length;Jt++)U(et.__webglFramebuffer[Jt],P,T,i.COLOR_ATTACHMENT0,Lt,Jt);else U(et.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,Lt,0);m(T)&&u(Lt),e.unbindTexture()}P.depthBuffer&&Mt(P)}function V(P){const T=P.textures;for(let et=0,dt=T.length;et<dt;et++){const wt=T[et];if(m(wt)){const xt=M(P),Kt=n.get(wt).__webglTexture;e.bindTexture(xt,Kt),u(xt),e.unbindTexture()}}}const W=[],Y=[];function J(P){if(P.samples>0){if(lt(P)===!1){const T=P.textures,et=P.width,dt=P.height;let wt=i.COLOR_BUFFER_BIT;const xt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Kt=n.get(P),Lt=T.length>1;if(Lt)for(let Yt=0;Yt<T.length;Yt++)e.bindFramebuffer(i.FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Kt.__webglMultisampledFramebuffer);const Jt=P.texture.mipmaps;Jt&&Jt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let Yt=0;Yt<T.length;Yt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(wt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(wt|=i.STENCIL_BUFFER_BIT)),Lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Kt.__webglColorRenderbuffer[Yt]);const Pt=n.get(T[Yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pt,0)}i.blitFramebuffer(0,0,et,dt,0,0,et,dt,wt,i.NEAREST),c===!0&&(W.length=0,Y.length=0,W.push(i.COLOR_ATTACHMENT0+Yt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(W.push(xt),Y.push(xt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Y)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,W))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Lt)for(let Yt=0;Yt<T.length;Yt++){e.bindFramebuffer(i.FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.RENDERBUFFER,Kt.__webglColorRenderbuffer[Yt]);const Pt=n.get(T[Yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.TEXTURE_2D,Pt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Kt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function ht(P){return Math.min(s.maxSamples,P.samples)}function lt(P){const T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function pt(P){const T=o.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function Bt(P,T){const et=P.colorSpace,dt=P.format,wt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||et!==Fs&&et!==Ci&&(we.getTransfer(et)===Ce?(dt!==Hn||wt!==ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",et)),T}function Ot(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=B,this.setTexture2D=$,this.setTexture2DArray=at,this.setTexture3D=ut,this.setTextureCube=nt,this.rebindTextures=O,this.setupRenderTarget=E,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=U,this.useMultisampledRTT=lt}function vm(i,t){function e(n,s=Ci){let r;const o=we.getTransfer(s);if(n===ni)return i.UNSIGNED_BYTE;if(n===nl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===il)return i.UNSIGNED_SHORT_5_5_5_1;if(n===th)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===eh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$c)return i.BYTE;if(n===Qc)return i.SHORT;if(n===cr)return i.UNSIGNED_SHORT;if(n===el)return i.INT;if(n===Qi)return i.UNSIGNED_INT;if(n===Jn)return i.FLOAT;if(n===br)return i.HALF_FLOAT;if(n===nh)return i.ALPHA;if(n===ih)return i.RGB;if(n===Hn)return i.RGBA;if(n===ur)return i.DEPTH_COMPONENT;if(n===fr)return i.DEPTH_STENCIL;if(n===sl)return i.RED;if(n===rl)return i.RED_INTEGER;if(n===sh)return i.RG;if(n===ol)return i.RG_INTEGER;if(n===al)return i.RGBA_INTEGER;if(n===to||n===eo||n===no||n===io)if(o===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===to)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===to)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ya||n===ba||n===Ma||n===Sa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ya)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ba)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ma)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wa||n===Ea||n===Ta)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wa||n===Ea)return o===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ta)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Aa||n===Ra||n===Ca||n===Pa||n===La||n===Ia||n===Da||n===qa||n===Ua||n===Na||n===Oa||n===Fa||n===za||n===Ba)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Aa)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ra)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ca)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pa)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===La)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ia)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Da)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qa)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ua)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Na)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oa)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fa)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===za)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ba)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ka||n===Ha||n===Va)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ka)return o===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ha)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Va)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ga||n===Wa||n===Xa||n===Ya)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ga)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ya)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const ym=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bm=`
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

}`;class Mm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new yh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new qi({vertexShader:ym,fragmentShader:bm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _e(new Wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Sm extends ns{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,p=null,d=null,x=null;const g=typeof XRWebGLBinding<"u",m=new Mm,u={},M=e.getContextAttributes();let b=null,v=null;const I=[],S=[],A=new St;let C=null;const _=new Mn;_.viewport=new Ie;const y=new Mn;y.viewport=new Ie;const N=[_,y],B=new Hf;let H=null,st=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let w=I[q];return w===void 0&&(w=new Go,I[q]=w),w.getTargetRaySpace()},this.getControllerGrip=function(q){let w=I[q];return w===void 0&&(w=new Go,I[q]=w),w.getGripSpace()},this.getHand=function(q){let w=I[q];return w===void 0&&(w=new Go,I[q]=w),w.getHandSpace()};function $(q){const w=S.indexOf(q.inputSource);if(w===-1)return;const U=I[w];U!==void 0&&(U.update(q.inputSource,q.frame,l||o),U.dispatchEvent({type:q.type,data:q.inputSource}))}function at(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",at),s.removeEventListener("inputsourceschange",ut);for(let q=0;q<I.length;q++){const w=S[q];w!==null&&(S[q]=null,I[q].disconnect(w))}H=null,st=null,m.reset();for(const q in u)delete u[q];t.setRenderTarget(b),d=null,p=null,f=null,s=null,v=null,F.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",at),s.addEventListener("inputsourceschange",ut),M.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(A),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let U=null,K=null,ct=null;M.depth&&(ct=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,U=M.stencil?fr:ur,K=M.stencil?hr:Qi);const Mt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(Mt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),v=new ts(p.textureWidth,p.textureHeight,{format:Hn,type:ni,depthTexture:new vh(p.textureWidth,p.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,U),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const U={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,U),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new ts(d.framebufferWidth,d.framebufferHeight,{format:Hn,type:ni,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),F.setContext(s),F.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ut(q){for(let w=0;w<q.removed.length;w++){const U=q.removed[w],K=S.indexOf(U);K>=0&&(S[K]=null,I[K].disconnect(U))}for(let w=0;w<q.added.length;w++){const U=q.added[w];let K=S.indexOf(U);if(K===-1){for(let Mt=0;Mt<I.length;Mt++)if(Mt>=S.length){S.push(U),K=Mt;break}else if(S[Mt]===null){S[Mt]=U,K=Mt;break}if(K===-1)break}const ct=I[K];ct&&ct.connect(U)}}const nt=new k,bt=new k;function Rt(q,w,U){nt.setFromMatrixPosition(w.matrixWorld),bt.setFromMatrixPosition(U.matrixWorld);const K=nt.distanceTo(bt),ct=w.projectionMatrix.elements,Mt=U.projectionMatrix.elements,O=ct[14]/(ct[10]-1),E=ct[14]/(ct[10]+1),V=(ct[9]+1)/ct[5],W=(ct[9]-1)/ct[5],Y=(ct[8]-1)/ct[0],J=(Mt[8]+1)/Mt[0],ht=O*Y,lt=O*J,pt=K/(-Y+J),Bt=pt*-Y;if(w.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Bt),q.translateZ(pt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),ct[10]===-1)q.projectionMatrix.copy(w.projectionMatrix),q.projectionMatrixInverse.copy(w.projectionMatrixInverse);else{const Ot=O+pt,P=E+pt,T=ht-Bt,et=lt+(K-Bt),dt=V*E/P*Ot,wt=W*E/P*Ot;q.projectionMatrix.makePerspective(T,et,dt,wt,Ot,P),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function z(q,w){w===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(w.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let w=q.near,U=q.far;m.texture!==null&&(m.depthNear>0&&(w=m.depthNear),m.depthFar>0&&(U=m.depthFar)),B.near=y.near=_.near=w,B.far=y.far=_.far=U,(H!==B.near||st!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),H=B.near,st=B.far),B.layers.mask=q.layers.mask|6,_.layers.mask=B.layers.mask&3,y.layers.mask=B.layers.mask&5;const K=q.parent,ct=B.cameras;z(B,K);for(let Mt=0;Mt<ct.length;Mt++)z(ct[Mt],K);ct.length===2?Rt(B,_,y):B.projectionMatrix.copy(_.projectionMatrix),G(q,B,K)};function G(q,w,U){U===null?q.matrix.copy(w.matrixWorld):(q.matrix.copy(U.matrixWorld),q.matrix.invert(),q.matrix.multiply(w.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(w.projectionMatrix),q.projectionMatrixInverse.copy(w.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=dr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(p===null&&d===null))return c},this.setFoveation=function(q){c=q,p!==null&&(p.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(q){return u[q]};let R=null;function j(q,w){if(h=w.getViewerPose(l||o),x=w,h!==null){const U=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let K=!1;U.length!==B.cameras.length&&(B.cameras.length=0,K=!0);for(let E=0;E<U.length;E++){const V=U[E];let W=null;if(d!==null)W=d.getViewport(V);else{const J=f.getViewSubImage(p,V);W=J.viewport,E===0&&(t.setRenderTargetTextures(v,J.colorTexture,J.depthStencilTexture),t.setRenderTarget(v))}let Y=N[E];Y===void 0&&(Y=new Mn,Y.layers.enable(E),Y.viewport=new Ie,N[E]=Y),Y.matrix.fromArray(V.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(V.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(W.x,W.y,W.width,W.height),E===0&&(B.matrix.copy(Y.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),K===!0&&B.cameras.push(Y)}const ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){f=n.getBinding();const E=f.getDepthInformation(U[0]);E&&E.isValid&&E.texture&&m.init(E,s.renderState)}if(ct&&ct.includes("camera-access")&&g){t.state.unbindTexture(),f=n.getBinding();for(let E=0;E<U.length;E++){const V=U[E].camera;if(V){let W=u[V];W||(W=new yh,u[V]=W);const Y=f.getCameraImage(V);W.sourceTexture=Y}}}}for(let U=0;U<I.length;U++){const K=S[U],ct=I[U];K!==null&&ct!==void 0&&ct.update(K,w,l||o)}R&&R(q,w),w.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:w}),x=null}const F=new Ih;F.setAnimationLoop(j),this.setAnimationLoop=function(q){R=q},this.dispose=function(){}}}const Gi=new On,wm=new be;function Em(i,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,fh(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,M,b,v){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),f(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),p(m,u),u.isMeshPhysicalMaterial&&d(m,u,v)):u.isMeshMatcapMaterial?(r(m,u),x(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),g(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?c(m,u,M,b):u.isSpriteMaterial?l(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===hn&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===hn&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);const M=t.get(u),b=M.envMap,v=M.envMapRotation;b&&(m.envMap.value=b,Gi.copy(v),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),m.envMapRotation.value.setFromMatrix4(wm.makeRotationFromEuler(Gi)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function c(m,u,M,b){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*M,m.scale.value=b*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function l(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function f(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function p(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function d(m,u,M){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===hn&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,u){u.matcap&&(m.matcap.value=u.matcap)}function g(m,u){const M=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Tm(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,b){const v=b.program;n.uniformBlockBinding(M,v)}function l(M,b){let v=s[M.id];v===void 0&&(x(M),v=h(M),s[M.id]=v,M.addEventListener("dispose",m));const I=b.program;n.updateUBOMapping(M,I);const S=t.render.frame;r[M.id]!==S&&(p(M),r[M.id]=S)}function h(M){const b=f();M.__bindingPointIndex=b;const v=i.createBuffer(),I=M.__size,S=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,I,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,v),v}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(M){const b=s[M.id],v=M.uniforms,I=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let S=0,A=v.length;S<A;S++){const C=Array.isArray(v[S])?v[S]:[v[S]];for(let _=0,y=C.length;_<y;_++){const N=C[_];if(d(N,S,_,I)===!0){const B=N.__offset,H=Array.isArray(N.value)?N.value:[N.value];let st=0;for(let $=0;$<H.length;$++){const at=H[$],ut=g(at);typeof at=="number"||typeof at=="boolean"?(N.__data[0]=at,i.bufferSubData(i.UNIFORM_BUFFER,B+st,N.__data)):at.isMatrix3?(N.__data[0]=at.elements[0],N.__data[1]=at.elements[1],N.__data[2]=at.elements[2],N.__data[3]=0,N.__data[4]=at.elements[3],N.__data[5]=at.elements[4],N.__data[6]=at.elements[5],N.__data[7]=0,N.__data[8]=at.elements[6],N.__data[9]=at.elements[7],N.__data[10]=at.elements[8],N.__data[11]=0):(at.toArray(N.__data,st),st+=ut.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,b,v,I){const S=M.value,A=b+"_"+v;if(I[A]===void 0)return typeof S=="number"||typeof S=="boolean"?I[A]=S:I[A]=S.clone(),!0;{const C=I[A];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return I[A]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function x(M){const b=M.uniforms;let v=0;const I=16;for(let A=0,C=b.length;A<C;A++){const _=Array.isArray(b[A])?b[A]:[b[A]];for(let y=0,N=_.length;y<N;y++){const B=_[y],H=Array.isArray(B.value)?B.value:[B.value];for(let st=0,$=H.length;st<$;st++){const at=H[st],ut=g(at),nt=v%I,bt=nt%ut.boundary,Rt=nt+bt;v+=bt,Rt!==0&&I-Rt<ut.storage&&(v+=I-Rt),B.__data=new Float32Array(ut.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=v,v+=ut.storage}}}const S=v%I;return S>0&&(v+=I-S),M.__size=v,M.__cache={},this}function g(M){const b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function m(M){const b=M.target;b.removeEventListener("dispose",m);const v=o.indexOf(b.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function u(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:u}}class Am{constructor(t={}){const{canvas:e=xu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const x=new Uint32Array(4),g=new Int32Array(4);let m=null,u=null;const M=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let I=!1;this._outputColorSpace=Xe;let S=0,A=0,C=null,_=-1,y=null;const N=new Ie,B=new Ie;let H=null;const st=new pe(0);let $=0,at=e.width,ut=e.height,nt=1,bt=null,Rt=null;const z=new Ie(0,0,at,ut),G=new Ie(0,0,at,ut);let R=!1;const j=new pl;let F=!1,q=!1;const w=new be,U=new k,K=new Ie,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Mt=!1;function O(){return C===null?nt:1}let E=n;function V(D,it){return e.getContext(D,it)}try{const D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Qa}`),e.addEventListener("webglcontextlost",Nt,!1),e.addEventListener("webglcontextrestored",Xt,!1),e.addEventListener("webglcontextcreationerror",It,!1),E===null){const it="webgl2";if(E=V(it,D),E===null)throw V(it)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let W,Y,J,ht,lt,pt,Bt,Ot,P,T,et,dt,wt,xt,Kt,Lt,Jt,Yt,Pt,Ut,se,Wt,zt,ue;function Q(){W=new Op(E),W.init(),Wt=new vm(E,W),Y=new Pp(E,W,t,Wt),J=new xm(E,W),Y.reversedDepthBuffer&&p&&J.buffers.depth.setReversed(!0),ht=new Bp(E),lt=new sm,pt=new _m(E,W,J,lt,Y,Wt,ht),Bt=new Ip(v),Ot=new Np(v),P=new Xf(E),zt=new Rp(E,P),T=new Fp(E,P,ht,zt),et=new Hp(E,T,P,ht),Pt=new kp(E,Y,pt),Lt=new Lp(lt),dt=new im(v,Bt,Ot,W,Y,zt,Lt),wt=new Em(v,lt),xt=new om,Kt=new fm(W),Yt=new Ap(v,Bt,Ot,J,et,d,c),Jt=new mm(v,et,Y),ue=new Tm(E,ht,Y,J),Ut=new Cp(E,W,ht),se=new zp(E,W,ht),ht.programs=dt.programs,v.capabilities=Y,v.extensions=W,v.properties=lt,v.renderLists=xt,v.shadowMap=Jt,v.state=J,v.info=ht}Q();const Ct=new Sm(v,E);this.xr=Ct,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){const D=W.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=W.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(D){D!==void 0&&(nt=D,this.setSize(at,ut,!1))},this.getSize=function(D){return D.set(at,ut)},this.setSize=function(D,it,mt=!0){if(Ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}at=D,ut=it,e.width=Math.floor(D*nt),e.height=Math.floor(it*nt),mt===!0&&(e.style.width=D+"px",e.style.height=it+"px"),this.setViewport(0,0,D,it)},this.getDrawingBufferSize=function(D){return D.set(at*nt,ut*nt).floor()},this.setDrawingBufferSize=function(D,it,mt){at=D,ut=it,nt=mt,e.width=Math.floor(D*mt),e.height=Math.floor(it*mt),this.setViewport(0,0,D,it)},this.getCurrentViewport=function(D){return D.copy(N)},this.getViewport=function(D){return D.copy(z)},this.setViewport=function(D,it,mt,gt){D.isVector4?z.set(D.x,D.y,D.z,D.w):z.set(D,it,mt,gt),J.viewport(N.copy(z).multiplyScalar(nt).round())},this.getScissor=function(D){return D.copy(G)},this.setScissor=function(D,it,mt,gt){D.isVector4?G.set(D.x,D.y,D.z,D.w):G.set(D,it,mt,gt),J.scissor(B.copy(G).multiplyScalar(nt).round())},this.getScissorTest=function(){return R},this.setScissorTest=function(D){J.setScissorTest(R=D)},this.setOpaqueSort=function(D){bt=D},this.setTransparentSort=function(D){Rt=D},this.getClearColor=function(D){return D.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor(...arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha(...arguments)},this.clear=function(D=!0,it=!0,mt=!0){let gt=0;if(D){let rt=!1;if(C!==null){const Dt=C.texture.format;rt=Dt===al||Dt===ol||Dt===rl}if(rt){const Dt=C.texture.type,Ht=Dt===ni||Dt===Qi||Dt===cr||Dt===hr||Dt===nl||Dt===il,ee=Yt.getClearColor(),Zt=Yt.getClearAlpha(),le=ee.r,ce=ee.g,re=ee.b;Ht?(x[0]=le,x[1]=ce,x[2]=re,x[3]=Zt,E.clearBufferuiv(E.COLOR,0,x)):(g[0]=le,g[1]=ce,g[2]=re,g[3]=Zt,E.clearBufferiv(E.COLOR,0,g))}else gt|=E.COLOR_BUFFER_BIT}it&&(gt|=E.DEPTH_BUFFER_BIT),mt&&(gt|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(gt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Nt,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),Yt.dispose(),xt.dispose(),Kt.dispose(),lt.dispose(),Bt.dispose(),Ot.dispose(),et.dispose(),zt.dispose(),ue.dispose(),dt.dispose(),Ct.dispose(),Ct.removeEventListener("sessionstart",Tt),Ct.removeEventListener("sessionend",Vt),Gt.stop()};function Nt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Xt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const D=ht.autoReset,it=Jt.enabled,mt=Jt.autoUpdate,gt=Jt.needsUpdate,rt=Jt.type;Q(),ht.autoReset=D,Jt.enabled=it,Jt.autoUpdate=mt,Jt.needsUpdate=gt,Jt.type=rt}function It(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Et(D){const it=D.target;it.removeEventListener("dispose",Et),$t(it)}function $t(D){L(D),lt.remove(D)}function L(D){const it=lt.get(D).programs;it!==void 0&&(it.forEach(function(mt){dt.releaseProgram(mt)}),D.isShaderMaterial&&dt.releaseShaderCache(D))}this.renderBufferDirect=function(D,it,mt,gt,rt,Dt){it===null&&(it=ct);const Ht=rt.isMesh&&rt.matrixWorld.determinant()<0,ee=oi(D,it,mt,gt,rt);J.setMaterial(gt,Ht);let Zt=mt.index,le=1;if(gt.wireframe===!0){if(Zt=T.getWireframeAttribute(mt),Zt===void 0)return;le=2}const ce=mt.drawRange,re=mt.attributes.position;let ve=ce.start*le,Re=(ce.start+ce.count)*le;Dt!==null&&(ve=Math.max(ve,Dt.start*le),Re=Math.min(Re,(Dt.start+Dt.count)*le)),Zt!==null?(ve=Math.max(ve,0),Re=Math.min(Re,Zt.count)):re!=null&&(ve=Math.max(ve,0),Re=Math.min(Re,re.count));const Ve=Re-ve;if(Ve<0||Ve===1/0)return;zt.setup(rt,gt,ee,mt,Zt);let Ue,qe=Ut;if(Zt!==null&&(Ue=P.get(Zt),qe=se,qe.setIndex(Ue)),rt.isMesh)gt.wireframe===!0?(J.setLineWidth(gt.wireframeLinewidth*O()),qe.setMode(E.LINES)):qe.setMode(E.TRIANGLES);else if(rt.isLine){let oe=gt.linewidth;oe===void 0&&(oe=1),J.setLineWidth(oe*O()),rt.isLineSegments?qe.setMode(E.LINES):rt.isLineLoop?qe.setMode(E.LINE_LOOP):qe.setMode(E.LINE_STRIP)}else rt.isPoints?qe.setMode(E.POINTS):rt.isSprite&&qe.setMode(E.TRIANGLES);if(rt.isBatchedMesh)if(rt._multiDrawInstances!==null)pr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),qe.renderMultiDrawInstances(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount,rt._multiDrawInstances);else if(W.get("WEBGL_multi_draw"))qe.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{const oe=rt._multiDrawStarts,Oe=rt._multiDrawCounts,Se=rt._multiDrawCount,xn=Zt?P.get(Zt).bytesPerElement:1,rs=lt.get(gt).currentProgram.getUniforms();for(let _n=0;_n<Se;_n++)rs.setValue(E,"_gl_DrawID",_n),qe.render(oe[_n]/xn,Oe[_n])}else if(rt.isInstancedMesh)qe.renderInstances(ve,Ve,rt.count);else if(mt.isInstancedBufferGeometry){const oe=mt._maxInstanceCount!==void 0?mt._maxInstanceCount:1/0,Oe=Math.min(mt.instanceCount,oe);qe.renderInstances(ve,Ve,Oe)}else qe.render(ve,Ve)};function Z(D,it,mt){D.transparent===!0&&D.side===ze&&D.forceSinglePass===!1?(D.side=hn,D.needsUpdate=!0,Ze(D,it,mt),D.side=Di,D.needsUpdate=!0,Ze(D,it,mt),D.side=ze):Ze(D,it,mt)}this.compile=function(D,it,mt=null){mt===null&&(mt=D),u=Kt.get(mt),u.init(it),b.push(u),mt.traverseVisible(function(rt){rt.isLight&&rt.layers.test(it.layers)&&(u.pushLight(rt),rt.castShadow&&u.pushShadow(rt))}),D!==mt&&D.traverseVisible(function(rt){rt.isLight&&rt.layers.test(it.layers)&&(u.pushLight(rt),rt.castShadow&&u.pushShadow(rt))}),u.setupLights();const gt=new Set;return D.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;const Dt=rt.material;if(Dt)if(Array.isArray(Dt))for(let Ht=0;Ht<Dt.length;Ht++){const ee=Dt[Ht];Z(ee,mt,rt),gt.add(ee)}else Z(Dt,mt,rt),gt.add(Dt)}),u=b.pop(),gt},this.compileAsync=function(D,it,mt=null){const gt=this.compile(D,it,mt);return new Promise(rt=>{function Dt(){if(gt.forEach(function(Ht){lt.get(Ht).currentProgram.isReady()&&gt.delete(Ht)}),gt.size===0){rt(D);return}setTimeout(Dt,10)}W.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let ot=null;function _t(D){ot&&ot(D)}function Tt(){Gt.stop()}function Vt(){Gt.start()}const Gt=new Ih;Gt.setAnimationLoop(_t),typeof self<"u"&&Gt.setContext(self),this.setAnimationLoop=function(D){ot=D,Ct.setAnimationLoop(D),D===null?Gt.stop():Gt.start()},Ct.addEventListener("sessionstart",Tt),Ct.addEventListener("sessionend",Vt),this.render=function(D,it){if(it!==void 0&&it.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),it.parent===null&&it.matrixWorldAutoUpdate===!0&&it.updateMatrixWorld(),Ct.enabled===!0&&Ct.isPresenting===!0&&(Ct.cameraAutoUpdate===!0&&Ct.updateCamera(it),it=Ct.getCamera()),D.isScene===!0&&D.onBeforeRender(v,D,it,C),u=Kt.get(D,b.length),u.init(it),b.push(u),w.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),j.setFromProjectionMatrix(w,$n,it.reversedDepth),q=this.localClippingEnabled,F=Lt.init(this.clippingPlanes,q),m=xt.get(D,M.length),m.init(),M.push(m),Ct.enabled===!0&&Ct.isPresenting===!0){const Dt=v.xr.getDepthSensingMesh();Dt!==null&&te(Dt,it,-1/0,v.sortObjects)}te(D,it,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(bt,Rt),Mt=Ct.enabled===!1||Ct.isPresenting===!1||Ct.hasDepthSensing()===!1,Mt&&Yt.addToRenderList(m,D),this.info.render.frame++,F===!0&&Lt.beginShadows();const mt=u.state.shadowsArray;Jt.render(mt,D,it),F===!0&&Lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const gt=m.opaque,rt=m.transmissive;if(u.setupLights(),it.isArrayCamera){const Dt=it.cameras;if(rt.length>0)for(let Ht=0,ee=Dt.length;Ht<ee;Ht++){const Zt=Dt[Ht];Ee(gt,rt,D,Zt)}Mt&&Yt.render(D);for(let Ht=0,ee=Dt.length;Ht<ee;Ht++){const Zt=Dt[Ht];jt(m,D,Zt,Zt.viewport)}}else rt.length>0&&Ee(gt,rt,D,it),Mt&&Yt.render(D),jt(m,D,it);C!==null&&A===0&&(pt.updateMultisampleRenderTarget(C),pt.updateRenderTargetMipmap(C)),D.isScene===!0&&D.onAfterRender(v,D,it),zt.resetDefaultState(),_=-1,y=null,b.pop(),b.length>0?(u=b[b.length-1],F===!0&&Lt.setGlobalState(v.clippingPlanes,u.state.camera)):u=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function te(D,it,mt,gt){if(D.visible===!1)return;if(D.layers.test(it.layers)){if(D.isGroup)mt=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(it);else if(D.isLight)u.pushLight(D),D.castShadow&&u.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||j.intersectsSprite(D)){gt&&K.setFromMatrixPosition(D.matrixWorld).applyMatrix4(w);const Ht=et.update(D),ee=D.material;ee.visible&&m.push(D,Ht,ee,mt,K.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||j.intersectsObject(D))){const Ht=et.update(D),ee=D.material;if(gt&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),K.copy(D.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),K.copy(Ht.boundingSphere.center)),K.applyMatrix4(D.matrixWorld).applyMatrix4(w)),Array.isArray(ee)){const Zt=Ht.groups;for(let le=0,ce=Zt.length;le<ce;le++){const re=Zt[le],ve=ee[re.materialIndex];ve&&ve.visible&&m.push(D,Ht,ve,mt,K.z,re)}}else ee.visible&&m.push(D,Ht,ee,mt,K.z,null)}}const Dt=D.children;for(let Ht=0,ee=Dt.length;Ht<ee;Ht++)te(Dt[Ht],it,mt,gt)}function jt(D,it,mt,gt){const rt=D.opaque,Dt=D.transmissive,Ht=D.transparent;u.setupLightsView(mt),F===!0&&Lt.setGlobalState(v.clippingPlanes,mt),gt&&J.viewport(N.copy(gt)),rt.length>0&&xe(rt,it,mt),Dt.length>0&&xe(Dt,it,mt),Ht.length>0&&xe(Ht,it,mt),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function Ee(D,it,mt,gt){if((mt.isScene===!0?mt.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[gt.id]===void 0&&(u.state.transmissionRenderTarget[gt.id]=new ts(1,1,{generateMipmaps:!0,type:W.has("EXT_color_buffer_half_float")||W.has("EXT_color_buffer_float")?br:ni,minFilter:Ji,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:we.workingColorSpace}));const Dt=u.state.transmissionRenderTarget[gt.id],Ht=gt.viewport||N;Dt.setSize(Ht.z*v.transmissionResolutionScale,Ht.w*v.transmissionResolutionScale);const ee=v.getRenderTarget(),Zt=v.getActiveCubeFace(),le=v.getActiveMipmapLevel();v.setRenderTarget(Dt),v.getClearColor(st),$=v.getClearAlpha(),$<1&&v.setClearColor(16777215,.5),v.clear(),Mt&&Yt.render(mt);const ce=v.toneMapping;v.toneMapping=Li;const re=gt.viewport;if(gt.viewport!==void 0&&(gt.viewport=void 0),u.setupLightsView(gt),F===!0&&Lt.setGlobalState(v.clippingPlanes,gt),xe(D,mt,gt),pt.updateMultisampleRenderTarget(Dt),pt.updateRenderTargetMipmap(Dt),W.has("WEBGL_multisampled_render_to_texture")===!1){let ve=!1;for(let Re=0,Ve=it.length;Re<Ve;Re++){const Ue=it[Re],qe=Ue.object,oe=Ue.geometry,Oe=Ue.material,Se=Ue.group;if(Oe.side===ze&&qe.layers.test(gt.layers)){const xn=Oe.side;Oe.side=hn,Oe.needsUpdate=!0,Ne(qe,mt,gt,oe,Oe,Se),Oe.side=xn,Oe.needsUpdate=!0,ve=!0}}ve===!0&&(pt.updateMultisampleRenderTarget(Dt),pt.updateRenderTargetMipmap(Dt))}v.setRenderTarget(ee,Zt,le),v.setClearColor(st,$),re!==void 0&&(gt.viewport=re),v.toneMapping=ce}function xe(D,it,mt){const gt=it.isScene===!0?it.overrideMaterial:null;for(let rt=0,Dt=D.length;rt<Dt;rt++){const Ht=D[rt],ee=Ht.object,Zt=Ht.geometry,le=Ht.group;let ce=Ht.material;ce.allowOverride===!0&&gt!==null&&(ce=gt),ee.layers.test(mt.layers)&&Ne(ee,it,mt,Zt,ce,le)}}function Ne(D,it,mt,gt,rt,Dt){D.onBeforeRender(v,it,mt,gt,rt,Dt),D.modelViewMatrix.multiplyMatrices(mt.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),rt.onBeforeRender(v,it,mt,gt,D,Dt),rt.transparent===!0&&rt.side===ze&&rt.forceSinglePass===!1?(rt.side=hn,rt.needsUpdate=!0,v.renderBufferDirect(mt,it,gt,rt,D,Dt),rt.side=Di,rt.needsUpdate=!0,v.renderBufferDirect(mt,it,gt,rt,D,Dt),rt.side=ze):v.renderBufferDirect(mt,it,gt,rt,D,Dt),D.onAfterRender(v,it,mt,gt,rt,Dt)}function Ze(D,it,mt){it.isScene!==!0&&(it=ct);const gt=lt.get(D),rt=u.state.lights,Dt=u.state.shadowsArray,Ht=rt.state.version,ee=dt.getParameters(D,rt.state,Dt,it,mt),Zt=dt.getProgramCacheKey(ee);let le=gt.programs;gt.environment=D.isMeshStandardMaterial?it.environment:null,gt.fog=it.fog,gt.envMap=(D.isMeshStandardMaterial?Ot:Bt).get(D.envMap||gt.environment),gt.envMapRotation=gt.environment!==null&&D.envMap===null?it.environmentRotation:D.envMapRotation,le===void 0&&(D.addEventListener("dispose",Et),le=new Map,gt.programs=le);let ce=le.get(Zt);if(ce!==void 0){if(gt.currentProgram===ce&&gt.lightsStateVersion===Ht)return ss(D,ee),ce}else ee.uniforms=dt.getUniforms(D),D.onBeforeCompile(ee,v),ce=dt.acquireProgram(ee,Zt),le.set(Zt,ce),gt.uniforms=ee.uniforms;const re=gt.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(re.clippingPlanes=Lt.uniform),ss(D,ee),gt.needsLights=f0(D),gt.lightsStateVersion=Ht,gt.needsLights&&(re.ambientLightColor.value=rt.state.ambient,re.lightProbe.value=rt.state.probe,re.directionalLights.value=rt.state.directional,re.directionalLightShadows.value=rt.state.directionalShadow,re.spotLights.value=rt.state.spot,re.spotLightShadows.value=rt.state.spotShadow,re.rectAreaLights.value=rt.state.rectArea,re.ltc_1.value=rt.state.rectAreaLTC1,re.ltc_2.value=rt.state.rectAreaLTC2,re.pointLights.value=rt.state.point,re.pointLightShadows.value=rt.state.pointShadow,re.hemisphereLights.value=rt.state.hemi,re.directionalShadowMap.value=rt.state.directionalShadowMap,re.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,re.spotShadowMap.value=rt.state.spotShadowMap,re.spotLightMatrix.value=rt.state.spotLightMatrix,re.spotLightMap.value=rt.state.spotLightMap,re.pointShadowMap.value=rt.state.pointShadowMap,re.pointShadowMatrix.value=rt.state.pointShadowMatrix),gt.currentProgram=ce,gt.uniformsList=null,ce}function He(D){if(D.uniformsList===null){const it=D.currentProgram.getUniforms();D.uniformsList=so.seqWithValue(it.seq,D.uniforms)}return D.uniformsList}function ss(D,it){const mt=lt.get(D);mt.outputColorSpace=it.outputColorSpace,mt.batching=it.batching,mt.batchingColor=it.batchingColor,mt.instancing=it.instancing,mt.instancingColor=it.instancingColor,mt.instancingMorph=it.instancingMorph,mt.skinning=it.skinning,mt.morphTargets=it.morphTargets,mt.morphNormals=it.morphNormals,mt.morphColors=it.morphColors,mt.morphTargetsCount=it.morphTargetsCount,mt.numClippingPlanes=it.numClippingPlanes,mt.numIntersection=it.numClipIntersection,mt.vertexAlphas=it.vertexAlphas,mt.vertexTangents=it.vertexTangents,mt.toneMapping=it.toneMapping}function oi(D,it,mt,gt,rt){it.isScene!==!0&&(it=ct),pt.resetTextureUnits();const Dt=it.fog,Ht=gt.isMeshStandardMaterial?it.environment:null,ee=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Fs,Zt=(gt.isMeshStandardMaterial?Ot:Bt).get(gt.envMap||Ht),le=gt.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,ce=!!mt.attributes.tangent&&(!!gt.normalMap||gt.anisotropy>0),re=!!mt.morphAttributes.position,ve=!!mt.morphAttributes.normal,Re=!!mt.morphAttributes.color;let Ve=Li;gt.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ve=v.toneMapping);const Ue=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,qe=Ue!==void 0?Ue.length:0,oe=lt.get(gt),Oe=u.state.lights;if(F===!0&&(q===!0||D!==y)){const on=D===y&&gt.id===_;Lt.setState(gt,D,on)}let Se=!1;gt.version===oe.__version?(oe.needsLights&&oe.lightsStateVersion!==Oe.state.version||oe.outputColorSpace!==ee||rt.isBatchedMesh&&oe.batching===!1||!rt.isBatchedMesh&&oe.batching===!0||rt.isBatchedMesh&&oe.batchingColor===!0&&rt.colorTexture===null||rt.isBatchedMesh&&oe.batchingColor===!1&&rt.colorTexture!==null||rt.isInstancedMesh&&oe.instancing===!1||!rt.isInstancedMesh&&oe.instancing===!0||rt.isSkinnedMesh&&oe.skinning===!1||!rt.isSkinnedMesh&&oe.skinning===!0||rt.isInstancedMesh&&oe.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&oe.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&oe.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&oe.instancingMorph===!1&&rt.morphTexture!==null||oe.envMap!==Zt||gt.fog===!0&&oe.fog!==Dt||oe.numClippingPlanes!==void 0&&(oe.numClippingPlanes!==Lt.numPlanes||oe.numIntersection!==Lt.numIntersection)||oe.vertexAlphas!==le||oe.vertexTangents!==ce||oe.morphTargets!==re||oe.morphNormals!==ve||oe.morphColors!==Re||oe.toneMapping!==Ve||oe.morphTargetsCount!==qe)&&(Se=!0):(Se=!0,oe.__version=gt.version);let xn=oe.currentProgram;Se===!0&&(xn=Ze(gt,it,rt));let rs=!1,_n=!1,Gs=!1;const Fe=xn.getUniforms(),Rn=oe.uniforms;if(J.useProgram(xn.program)&&(rs=!0,_n=!0,Gs=!0),gt.id!==_&&(_=gt.id,_n=!0),rs||y!==D){J.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Fe.setValue(E,"projectionMatrix",D.projectionMatrix),Fe.setValue(E,"viewMatrix",D.matrixWorldInverse);const fn=Fe.map.cameraPosition;fn!==void 0&&fn.setValue(E,U.setFromMatrixPosition(D.matrixWorld)),Y.logarithmicDepthBuffer&&Fe.setValue(E,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(gt.isMeshPhongMaterial||gt.isMeshToonMaterial||gt.isMeshLambertMaterial||gt.isMeshBasicMaterial||gt.isMeshStandardMaterial||gt.isShaderMaterial)&&Fe.setValue(E,"isOrthographic",D.isOrthographicCamera===!0),y!==D&&(y=D,_n=!0,Gs=!0)}if(rt.isSkinnedMesh){Fe.setOptional(E,rt,"bindMatrix"),Fe.setOptional(E,rt,"bindMatrixInverse");const on=rt.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Fe.setValue(E,"boneTexture",on.boneTexture,pt))}rt.isBatchedMesh&&(Fe.setOptional(E,rt,"batchingTexture"),Fe.setValue(E,"batchingTexture",rt._matricesTexture,pt),Fe.setOptional(E,rt,"batchingIdTexture"),Fe.setValue(E,"batchingIdTexture",rt._indirectTexture,pt),Fe.setOptional(E,rt,"batchingColorTexture"),rt._colorsTexture!==null&&Fe.setValue(E,"batchingColorTexture",rt._colorsTexture,pt));const Cn=mt.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&Pt.update(rt,mt,xn),(_n||oe.receiveShadow!==rt.receiveShadow)&&(oe.receiveShadow=rt.receiveShadow,Fe.setValue(E,"receiveShadow",rt.receiveShadow)),gt.isMeshGouraudMaterial&&gt.envMap!==null&&(Rn.envMap.value=Zt,Rn.flipEnvMap.value=Zt.isCubeTexture&&Zt.isRenderTargetTexture===!1?-1:1),gt.isMeshStandardMaterial&&gt.envMap===null&&it.environment!==null&&(Rn.envMapIntensity.value=it.environmentIntensity),_n&&(Fe.setValue(E,"toneMappingExposure",v.toneMappingExposure),oe.needsLights&&Vs(Rn,Gs),Dt&&gt.fog===!0&&wt.refreshFogUniforms(Rn,Dt),wt.refreshMaterialUniforms(Rn,gt,nt,ut,u.state.transmissionRenderTarget[D.id]),so.upload(E,He(oe),Rn,pt)),gt.isShaderMaterial&&gt.uniformsNeedUpdate===!0&&(so.upload(E,He(oe),Rn,pt),gt.uniformsNeedUpdate=!1),gt.isSpriteMaterial&&Fe.setValue(E,"center",rt.center),Fe.setValue(E,"modelViewMatrix",rt.modelViewMatrix),Fe.setValue(E,"normalMatrix",rt.normalMatrix),Fe.setValue(E,"modelMatrix",rt.matrixWorld),gt.isShaderMaterial||gt.isRawShaderMaterial){const on=gt.uniformsGroups;for(let fn=0,Mo=on.length;fn<Mo;fn++){const Fi=on[fn];ue.update(Fi,xn),ue.bind(Fi,xn)}}return xn}function Vs(D,it){D.ambientLightColor.needsUpdate=it,D.lightProbe.needsUpdate=it,D.directionalLights.needsUpdate=it,D.directionalLightShadows.needsUpdate=it,D.pointLights.needsUpdate=it,D.pointLightShadows.needsUpdate=it,D.spotLights.needsUpdate=it,D.spotLightShadows.needsUpdate=it,D.rectAreaLights.needsUpdate=it,D.hemisphereLights.needsUpdate=it}function f0(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(D,it,mt){const gt=lt.get(D);gt.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,gt.__autoAllocateDepthBuffer===!1&&(gt.__useRenderToTexture=!1),lt.get(D.texture).__webglTexture=it,lt.get(D.depthTexture).__webglTexture=gt.__autoAllocateDepthBuffer?void 0:mt,gt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,it){const mt=lt.get(D);mt.__webglFramebuffer=it,mt.__useDefaultFramebuffer=it===void 0};const d0=E.createFramebuffer();this.setRenderTarget=function(D,it=0,mt=0){C=D,S=it,A=mt;let gt=!0,rt=null,Dt=!1,Ht=!1;if(D){const Zt=lt.get(D);if(Zt.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(E.FRAMEBUFFER,null),gt=!1;else if(Zt.__webglFramebuffer===void 0)pt.setupRenderTarget(D);else if(Zt.__hasExternalTextures)pt.rebindTextures(D,lt.get(D.texture).__webglTexture,lt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const re=D.depthTexture;if(Zt.__boundDepthTexture!==re){if(re!==null&&lt.has(re)&&(D.width!==re.image.width||D.height!==re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pt.setupDepthRenderbuffer(D)}}const le=D.texture;(le.isData3DTexture||le.isDataArrayTexture||le.isCompressedArrayTexture)&&(Ht=!0);const ce=lt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(ce[it])?rt=ce[it][mt]:rt=ce[it],Dt=!0):D.samples>0&&pt.useMultisampledRTT(D)===!1?rt=lt.get(D).__webglMultisampledFramebuffer:Array.isArray(ce)?rt=ce[mt]:rt=ce,N.copy(D.viewport),B.copy(D.scissor),H=D.scissorTest}else N.copy(z).multiplyScalar(nt).floor(),B.copy(G).multiplyScalar(nt).floor(),H=R;if(mt!==0&&(rt=d0),J.bindFramebuffer(E.FRAMEBUFFER,rt)&&gt&&J.drawBuffers(D,rt),J.viewport(N),J.scissor(B),J.setScissorTest(H),Dt){const Zt=lt.get(D.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+it,Zt.__webglTexture,mt)}else if(Ht){const Zt=it;for(let le=0;le<D.textures.length;le++){const ce=lt.get(D.textures[le]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+le,ce.__webglTexture,mt,Zt)}}else if(D!==null&&mt!==0){const Zt=lt.get(D.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Zt.__webglTexture,mt)}_=-1},this.readRenderTargetPixels=function(D,it,mt,gt,rt,Dt,Ht,ee=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Zt=lt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ht!==void 0&&(Zt=Zt[Ht]),Zt){J.bindFramebuffer(E.FRAMEBUFFER,Zt);try{const le=D.textures[ee],ce=le.format,re=le.type;if(!Y.textureFormatReadable(ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Y.textureTypeReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}it>=0&&it<=D.width-gt&&mt>=0&&mt<=D.height-rt&&(D.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+ee),E.readPixels(it,mt,gt,rt,Wt.convert(ce),Wt.convert(re),Dt))}finally{const le=C!==null?lt.get(C).__webglFramebuffer:null;J.bindFramebuffer(E.FRAMEBUFFER,le)}}},this.readRenderTargetPixelsAsync=async function(D,it,mt,gt,rt,Dt,Ht,ee=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Zt=lt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ht!==void 0&&(Zt=Zt[Ht]),Zt)if(it>=0&&it<=D.width-gt&&mt>=0&&mt<=D.height-rt){J.bindFramebuffer(E.FRAMEBUFFER,Zt);const le=D.textures[ee],ce=le.format,re=le.type;if(!Y.textureFormatReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Y.textureTypeReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ve=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,ve),E.bufferData(E.PIXEL_PACK_BUFFER,Dt.byteLength,E.STREAM_READ),D.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+ee),E.readPixels(it,mt,gt,rt,Wt.convert(ce),Wt.convert(re),0);const Re=C!==null?lt.get(C).__webglFramebuffer:null;J.bindFramebuffer(E.FRAMEBUFFER,Re);const Ve=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await _u(E,Ve,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,ve),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,Dt),E.deleteBuffer(ve),E.deleteSync(Ve),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,it=null,mt=0){const gt=Math.pow(2,-mt),rt=Math.floor(D.image.width*gt),Dt=Math.floor(D.image.height*gt),Ht=it!==null?it.x:0,ee=it!==null?it.y:0;pt.setTexture2D(D,0),E.copyTexSubImage2D(E.TEXTURE_2D,mt,0,0,Ht,ee,rt,Dt),J.unbindTexture()};const p0=E.createFramebuffer(),m0=E.createFramebuffer();this.copyTextureToTexture=function(D,it,mt=null,gt=null,rt=0,Dt=null){Dt===null&&(rt!==0?(pr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Dt=rt,rt=0):Dt=0);let Ht,ee,Zt,le,ce,re,ve,Re,Ve;const Ue=D.isCompressedTexture?D.mipmaps[Dt]:D.image;if(mt!==null)Ht=mt.max.x-mt.min.x,ee=mt.max.y-mt.min.y,Zt=mt.isBox3?mt.max.z-mt.min.z:1,le=mt.min.x,ce=mt.min.y,re=mt.isBox3?mt.min.z:0;else{const Cn=Math.pow(2,-rt);Ht=Math.floor(Ue.width*Cn),ee=Math.floor(Ue.height*Cn),D.isDataArrayTexture?Zt=Ue.depth:D.isData3DTexture?Zt=Math.floor(Ue.depth*Cn):Zt=1,le=0,ce=0,re=0}gt!==null?(ve=gt.x,Re=gt.y,Ve=gt.z):(ve=0,Re=0,Ve=0);const qe=Wt.convert(it.format),oe=Wt.convert(it.type);let Oe;it.isData3DTexture?(pt.setTexture3D(it,0),Oe=E.TEXTURE_3D):it.isDataArrayTexture||it.isCompressedArrayTexture?(pt.setTexture2DArray(it,0),Oe=E.TEXTURE_2D_ARRAY):(pt.setTexture2D(it,0),Oe=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,it.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,it.unpackAlignment);const Se=E.getParameter(E.UNPACK_ROW_LENGTH),xn=E.getParameter(E.UNPACK_IMAGE_HEIGHT),rs=E.getParameter(E.UNPACK_SKIP_PIXELS),_n=E.getParameter(E.UNPACK_SKIP_ROWS),Gs=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,Ue.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Ue.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,le),E.pixelStorei(E.UNPACK_SKIP_ROWS,ce),E.pixelStorei(E.UNPACK_SKIP_IMAGES,re);const Fe=D.isDataArrayTexture||D.isData3DTexture,Rn=it.isDataArrayTexture||it.isData3DTexture;if(D.isDepthTexture){const Cn=lt.get(D),on=lt.get(it),fn=lt.get(Cn.__renderTarget),Mo=lt.get(on.__renderTarget);J.bindFramebuffer(E.READ_FRAMEBUFFER,fn.__webglFramebuffer),J.bindFramebuffer(E.DRAW_FRAMEBUFFER,Mo.__webglFramebuffer);for(let Fi=0;Fi<Zt;Fi++)Fe&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,lt.get(D).__webglTexture,rt,re+Fi),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,lt.get(it).__webglTexture,Dt,Ve+Fi)),E.blitFramebuffer(le,ce,Ht,ee,ve,Re,Ht,ee,E.DEPTH_BUFFER_BIT,E.NEAREST);J.bindFramebuffer(E.READ_FRAMEBUFFER,null),J.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(rt!==0||D.isRenderTargetTexture||lt.has(D)){const Cn=lt.get(D),on=lt.get(it);J.bindFramebuffer(E.READ_FRAMEBUFFER,p0),J.bindFramebuffer(E.DRAW_FRAMEBUFFER,m0);for(let fn=0;fn<Zt;fn++)Fe?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Cn.__webglTexture,rt,re+fn):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Cn.__webglTexture,rt),Rn?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,on.__webglTexture,Dt,Ve+fn):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,on.__webglTexture,Dt),rt!==0?E.blitFramebuffer(le,ce,Ht,ee,ve,Re,Ht,ee,E.COLOR_BUFFER_BIT,E.NEAREST):Rn?E.copyTexSubImage3D(Oe,Dt,ve,Re,Ve+fn,le,ce,Ht,ee):E.copyTexSubImage2D(Oe,Dt,ve,Re,le,ce,Ht,ee);J.bindFramebuffer(E.READ_FRAMEBUFFER,null),J.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else Rn?D.isDataTexture||D.isData3DTexture?E.texSubImage3D(Oe,Dt,ve,Re,Ve,Ht,ee,Zt,qe,oe,Ue.data):it.isCompressedArrayTexture?E.compressedTexSubImage3D(Oe,Dt,ve,Re,Ve,Ht,ee,Zt,qe,Ue.data):E.texSubImage3D(Oe,Dt,ve,Re,Ve,Ht,ee,Zt,qe,oe,Ue):D.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,Dt,ve,Re,Ht,ee,qe,oe,Ue.data):D.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,Dt,ve,Re,Ue.width,Ue.height,qe,Ue.data):E.texSubImage2D(E.TEXTURE_2D,Dt,ve,Re,Ht,ee,qe,oe,Ue);E.pixelStorei(E.UNPACK_ROW_LENGTH,Se),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,xn),E.pixelStorei(E.UNPACK_SKIP_PIXELS,rs),E.pixelStorei(E.UNPACK_SKIP_ROWS,_n),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Gs),Dt===0&&it.generateMipmaps&&E.generateMipmap(Oe),J.unbindTexture()},this.initRenderTarget=function(D){lt.get(D).__webglFramebuffer===void 0&&pt.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?pt.setTextureCube(D,0):D.isData3DTexture?pt.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?pt.setTexture2DArray(D,0):pt.setTexture2D(D,0),J.unbindTexture()},this.resetState=function(){S=0,A=0,C=null,J.reset(),zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}}const Hc={type:"change"},Sl={type:"start"},Oh={type:"end"},Qr=new ul,Vc=new Ri,Rm=Math.cos(70*qn.DEG2RAD),je=new k,dn=2*Math.PI,Le={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ra=1e-6;class Cm extends Lh{constructor(t,e=null){super(t,e),this.state=Le.NONE,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ps.ROTATE,MIDDLE:Ps.DOLLY,RIGHT:Ps.PAN},this.touches={ONE:Rs.ROTATE,TWO:Rs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new En,this._lastTargetPosition=new k,this._quat=new En().setFromUnitVectors(t.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new xc,this._sphericalDelta=new xc,this._scale=1,this._panOffset=new k,this._rotateStart=new St,this._rotateEnd=new St,this._rotateDelta=new St,this._panStart=new St,this._panEnd=new St,this._panDelta=new St,this._dollyStart=new St,this._dollyEnd=new St,this._dollyDelta=new St,this._dollyDirection=new k,this._mouse=new St,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Lm.bind(this),this._onPointerDown=Pm.bind(this),this._onPointerUp=Im.bind(this),this._onContextMenu=zm.bind(this),this._onMouseWheel=Um.bind(this),this._onKeyDown=Nm.bind(this),this._onTouchStart=Om.bind(this),this._onTouchMove=Fm.bind(this),this._onMouseDown=Dm.bind(this),this._onMouseMove=qm.bind(this),this._interceptControlDown=Bm.bind(this),this._interceptControlUp=km.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Hc),this.update(),this.state=Le.NONE}update(t=null){const e=this.object.position;je.copy(e).sub(this.target),je.applyQuaternion(this._quat),this._spherical.setFromVector3(je),this.autoRotate&&this.state===Le.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=dn:n>Math.PI&&(n-=dn),s<-Math.PI?s+=dn:s>Math.PI&&(s-=dn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(je.setFromSpherical(this._spherical),je.applyQuaternion(this._quatInverse),e.copy(this.target).add(je),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=je.length();o=this._clampDistance(a*this._scale);const c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const a=new k(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const l=new k(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=je.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Qr.origin.copy(this.object.position),Qr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Qr.direction))<Rm?this.object.lookAt(this.target):(Vc.setFromNormalAndCoplanarPoint(this.object.up,this.target),Qr.intersectPlane(Vc,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ra||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ra||this._lastTargetPosition.distanceToSquared(this.target)>ra?(this.dispatchEvent(Hc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?dn/60*this.autoRotateSpeed*t:dn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){je.setFromMatrixColumn(e,0),je.multiplyScalar(-t),this._panOffset.add(je)}_panUp(t,e){this.screenSpacePanning===!0?je.setFromMatrixColumn(e,1):(je.setFromMatrixColumn(e,0),je.crossVectors(this.object.up,je)),je.multiplyScalar(t),this._panOffset.add(je)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;je.copy(s).sub(this.target);let r=je.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(dn*this._rotateDelta.x/e.clientHeight),this._rotateUp(dn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(dn*this._rotateDelta.x/e.clientHeight),this._rotateUp(dn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new St,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Pm(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Lm(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Im(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Oh),this.state=Le.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Dm(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ps.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Le.DOLLY;break;case Ps.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Le.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Le.ROTATE}break;case Ps.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Le.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Le.PAN}break;default:this.state=Le.NONE}this.state!==Le.NONE&&this.dispatchEvent(Sl)}function qm(i){switch(this.state){case Le.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Le.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Le.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Um(i){this.enabled===!1||this.enableZoom===!1||this.state!==Le.NONE||(i.preventDefault(),this.dispatchEvent(Sl),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Oh))}function Nm(i){this.enabled!==!1&&this._handleKeyDown(i)}function Om(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Rs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Le.TOUCH_ROTATE;break;case Rs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Le.TOUCH_PAN;break;default:this.state=Le.NONE}break;case 2:switch(this.touches.TWO){case Rs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Le.TOUCH_DOLLY_PAN;break;case Rs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Le.TOUCH_DOLLY_ROTATE;break;default:this.state=Le.NONE}break;default:this.state=Le.NONE}this.state!==Le.NONE&&this.dispatchEvent(Sl)}function Fm(i){switch(this._trackPointer(i),this.state){case Le.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Le.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Le.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Le.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Le.NONE}}function zm(i){this.enabled!==!1&&i.preventDefault()}function Bm(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function km(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Es=new On(0,0,0,"YXZ"),Ts=new k,Hm={type:"change"},Vm={type:"lock"},Gm={type:"unlock"},Gc=.002,Wc=Math.PI/2;class Wm extends Lh{constructor(t,e=null){super(t,e),this.isLocked=!1,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.pointerSpeed=1,this._onMouseMove=Xm.bind(this),this._onPointerlockChange=Ym.bind(this),this._onPointerlockError=Zm.bind(this),this.domElement!==null&&this.connect(this.domElement)}connect(t){super.connect(t),this.domElement.ownerDocument.addEventListener("mousemove",this._onMouseMove),this.domElement.ownerDocument.addEventListener("pointerlockchange",this._onPointerlockChange),this.domElement.ownerDocument.addEventListener("pointerlockerror",this._onPointerlockError)}disconnect(){this.domElement.ownerDocument.removeEventListener("mousemove",this._onMouseMove),this.domElement.ownerDocument.removeEventListener("pointerlockchange",this._onPointerlockChange),this.domElement.ownerDocument.removeEventListener("pointerlockerror",this._onPointerlockError)}dispose(){this.disconnect()}getDirection(t){return t.set(0,0,-1).applyQuaternion(this.object.quaternion)}moveForward(t){if(this.enabled===!1)return;const e=this.object;Ts.setFromMatrixColumn(e.matrix,0),Ts.crossVectors(e.up,Ts),e.position.addScaledVector(Ts,t)}moveRight(t){if(this.enabled===!1)return;const e=this.object;Ts.setFromMatrixColumn(e.matrix,0),e.position.addScaledVector(Ts,t)}lock(t=!1){this.domElement.requestPointerLock({unadjustedMovement:t})}unlock(){this.domElement.ownerDocument.exitPointerLock()}}function Xm(i){if(this.enabled===!1||this.isLocked===!1)return;const t=this.object;Es.setFromQuaternion(t.quaternion),Es.y-=i.movementX*Gc*this.pointerSpeed,Es.x-=i.movementY*Gc*this.pointerSpeed,Es.x=Math.max(Wc-this.maxPolarAngle,Math.min(Wc-this.minPolarAngle,Es.x)),t.quaternion.setFromEuler(Es),this.dispatchEvent(Hm)}function Ym(){this.domElement.ownerDocument.pointerLockElement===this.domElement?(this.dispatchEvent(Vm),this.isLocked=!0):(this.dispatchEvent(Gm),this.isLocked=!1)}function Zm(){console.error("THREE.PointerLockControls: Unable to use Pointer Lock API")}class jm extends mh{constructor(){super();const t=new Xn;t.deleteAttribute("uv");const e=new An({side:hn}),n=new An,s=new zf(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new _e(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new go(t,n,6),a=new Ye;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const c=new _e(t,As(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const l=new _e(t,As(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const h=new _e(t,As(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const f=new _e(t,As(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);const p=new _e(t,As(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);const d=new _e(t,As(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function As(i){return new Pf({color:0,emissive:16777215,emissiveIntensity:i})}const Fh=(i,t,e=[])=>{const n=document.createElementNS("http://www.w3.org/2000/svg",i);return Object.keys(t).forEach(s=>{n.setAttribute(s,String(t[s]))}),e.length&&e.forEach(s=>{const r=Fh(...s);n.appendChild(r)}),n};var Km=([i,t,e])=>Fh(i,t,e);const Jm=i=>Array.from(i.attributes).reduce((t,e)=>(t[e.name]=e.value,t),{}),$m=i=>typeof i=="string"?i:!i||!i.class?"":i.class&&typeof i.class=="string"?i.class.split(" "):i.class&&Array.isArray(i.class)?i.class:"",Qm=i=>i.flatMap($m).map(e=>e.trim()).filter(Boolean).filter((e,n,s)=>s.indexOf(e)===n).join(" "),t3=i=>i.replace(/(\w)(\w*)(_|-|\s*)/g,(t,e,n)=>e.toUpperCase()+n.toLowerCase()),Xc=(i,{nameAttr:t,icons:e,attrs:n})=>{const s=i.getAttribute(t);if(s==null)return;const r=t3(s),o=e[r];if(!o)return console.warn(`${i.outerHTML} icon name was not found in the provided icons object.`);const a=Jm(i),[c,l,h]=o,f={...l,"data-lucide":s,...n,...a},p=Qm(["lucide",`lucide-${s}`,a,n]);p&&Object.assign(f,{class:p});const d=Km([c,f,h]);return i.parentNode?.replaceChild(d,i)};const _i={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};const e3=["svg",_i,[["path",{d:"M22 20v-9H2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2Z"}],["path",{d:"M18 11V4H6v7"}],["path",{d:"M15 22v-4a3 3 0 0 0-3-3a3 3 0 0 0-3 3v4"}],["path",{d:"M22 11V9"}],["path",{d:"M2 11V9"}],["path",{d:"M6 4V2"}],["path",{d:"M18 4V2"}],["path",{d:"M10 4V2"}],["path",{d:"M14 4V2"}]]];const n3=["svg",_i,[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]]];const i3=["svg",_i,[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]]];const s3=["svg",_i,[["path",{d:"M5 3v16h16"}],["path",{d:"m5 19 6-6"}],["path",{d:"m2 6 3-3 3 3"}],["path",{d:"m18 16 3 3-3 3"}]]];const r3=["svg",_i,[["polygon",{points:"3 11 22 2 13 21 11 13 3 11"}]]];const o3=["svg",_i,[["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}],["path",{d:"M10.4 21.9a10 10 0 0 0 9.941-15.416"}],["path",{d:"M13.5 2.1a10 10 0 0 0-9.841 15.416"}]]];const a3=["svg",_i,[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]]];const l3=["svg",_i,[["circle",{cx:"11",cy:"11",r:"8"}],["path",{d:"m21 21-4.3-4.3"}]]];const c3=["svg",_i,[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]];const h3=({icons:i={},nameAttr:t="data-lucide",attrs:e={}}={})=>{if(!Object.values(i).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof document>"u")throw new Error("`createIcons()` only works in a browser environment.");const n=document.querySelectorAll(`[${t}]`);if(Array.from(n).forEach(s=>Xc(s,{nameAttr:t,icons:i,attrs:e})),t==="data-lucide"){const s=document.querySelectorAll("[icon-name]");s.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(s).forEach(r=>Xc(r,{nameAttr:"icon-name",icons:i,attrs:e})))}},nr=new k;function Ln(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;nr.copy(t),nr[n]=0,nr.normalize();const l=.5*o/(o+a),h=1-nr.angleTo(i)/c;return Math.sign(nr[e])===1?h*l:a/(o+a)+l+l*(1-h)}class Ii extends Xn{constructor(t=1,e=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new k,l=new k,h=new k(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,p=this.attributes.normal.array,d=this.attributes.uv.array,x=f.length/6,g=new k,m=.5/o;for(let u=0,M=0;u<f.length;u+=3,M+=2)switch(c.fromArray(f,u),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),f[u+0]=h.x*Math.sign(c.x)+l.x*r,f[u+1]=h.y*Math.sign(c.y)+l.y*r,f[u+2]=h.z*Math.sign(c.z)+l.z*r,p[u+0]=l.x,p[u+1]=l.y,p[u+2]=l.z,Math.floor(u/x)){case 0:g.set(1,0,0),d[M+0]=Ln(g,l,"z","y",r,n),d[M+1]=1-Ln(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),d[M+0]=1-Ln(g,l,"z","y",r,n),d[M+1]=1-Ln(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),d[M+0]=1-Ln(g,l,"x","z",r,t),d[M+1]=Ln(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),d[M+0]=1-Ln(g,l,"x","z",r,t),d[M+1]=1-Ln(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),d[M+0]=1-Ln(g,l,"x","y",r,t),d[M+1]=1-Ln(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),d[M+0]=Ln(g,l,"x","y",r,t),d[M+1]=1-Ln(g,l,"y","x",r,e);break}}static fromJSON(t){return new Ii(t.width,t.height,t.depth,t.segments,t.radius)}}const Wi=2,Ds=2.4,At={red:"#db221e",yellow:"#ffd500",blue:"#0063bd",azure:"#00a2d9",green:"#24963d",lime:"#83bc24",forest:"#16713c",white:"#f4f4ec",black:"#202b33",gray:"#a8b3ba",stone:"#cbd1d3",purple:"#7045ad",pink:"#ec75b7",orange:"#f88713",sand:"#eacb8b",brown:"#75452d",water:"#12b8df",navy:"#164e8f"},u3={box:new Ii(1,1,1,2,.022),stud:new vl([new St(0,0),new St(.56,0),new St(.6,.045),new St(.6,.3),new St(.57,.36),new St(0,.36)],16),cylinder:new Pe(1,1,1,20)},Yc=new k(0,1,0);class Qt{constructor(t,e,n=new be){this.root=t,this.batch=e??{buckets:new Map,materials:new Map},this.transform=n}root;batch;transform;at(t,e,n,s=0,r=1){const o=new be().compose(new k(t,e,n),new En().setFromAxisAngle(Yc,s),new k(r,r,r));return new Qt(this.root,this.batch,this.transform.clone().multiply(o))}add(t,e,n,s,r=new En){const o=`${t}:${e}`;let a=this.batch.buckets.get(o);a||(a={shape:t,color:e,matrices:[]},this.batch.buckets.set(o,a)),a.matrices.push(this.transform.clone().multiply(new be().compose(n,r,s)))}box(t,e,n,s,r,o,a){this.add("box",a,new k(t,e+r/2,n),new k(s,r,o))}cylinder(t,e,n,s,r,o){this.add("cylinder",o,new k(t,e+r/2,n),new k(s,r,s))}stud(t,e,n,s){this.add("stud",s,new k(t,e,n),new k(1,1,1))}brick(t,e,n,s,r,o,a=Ds,c=!0){if(this.box(t,e+.035,n,s*Wi-.08,a-.07,r*Wi-.08,o),c)for(let l=0;l<s;l++)for(let h=0;h<r;h++)this.stud(t+(l-(s-1)/2)*Wi,e+a-.035,n+(h-(r-1)/2)*Wi,o)}beam(t,e,n,s,r){const o=e.clone().sub(t);this.add("box",r,t.clone().add(e).multiplyScalar(.5),new k(n,o.length(),s),new En().setFromUnitVectors(Yc,o.normalize()))}wall(t,e,n,s,r,o,a=0){const c=this.at(t,e,n,a);for(let l=0;l<r;l++){let h=0;for(;h<s;){const f=Math.min(s-h,l%2&&h===0?2:4);c.brick((h+f/2-s/2)*Wi,l*Ds,0,f,1,o[l%o.length],Ds,l===r-1),h+=f}}}building(t,e,n,s){this.wall(0,0,-(e-1),t,n,s),this.wall(0,0,e-1,t,n,s),this.wall(-(t-1),0,0,e-2,n,s,Math.PI/2),this.wall(t-1,0,0,e-2,n,s,Math.PI/2)}roof(t,e,n,s){for(let r=0;r<Math.ceil(Math.min(t,e)/2);r++){const o=t-r*2,a=e-r*2;for(let c=0;c<a;c++)for(let l=0;l<o;l+=2){const h=Math.min(2,o-l);this.brick((l+h/2-o/2)*Wi,n+r*.8,(c-(a-1)/2)*Wi,h,1,s,.8)}}}finish(){for(const{shape:t,color:e,matrices:n}of this.batch.buckets.values()){let s=this.batch.materials.get(e);s||(s=new _o({color:e,roughness:.28,metalness:0,clearcoat:.32,clearcoatRoughness:.23,envMapIntensity:.6}),this.batch.materials.set(e,s));const r=new go(u3[t],s,n.length);n.forEach((o,a)=>r.setMatrixAt(a,o)),r.instanceMatrix.needsUpdate=!0,r.castShadow=!0,r.receiveShadow=!0,r.name=`lego-${t}`,this.root.add(r)}}}class wl extends yl{constructor(t){super(t)}load(t,e,n,s){const r=this,o=new Nf(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(a){const c=r.parse(JSON.parse(a));e&&e(c)},n,s)}parse(t){return new f3(t)}}class f3{constructor(t){this.isFont=!0,this.type="Font",this.data=t}generateShapes(t,e=100){const n=[],s=d3(t,e,this.data);for(let r=0,o=s.length;r<o;r++)n.push(...s[r].toShapes());return n}}function d3(i,t,e){const n=Array.from(i),s=t/e.resolution,r=(e.boundingBox.yMax-e.boundingBox.yMin+e.underlineThickness)*s,o=[];let a=0,c=0;for(let l=0;l<n.length;l++){const h=n[l];if(h===`
`)a=0,c-=r;else{const f=p3(h,s,a,c,e);a+=f.offsetX,o.push(f.path)}}return o}function p3(i,t,e,n,s){const r=s.glyphs[i]||s.glyphs["?"];if(!r){console.error('THREE.Font: character "'+i+'" does not exists in font family '+s.familyName+".");return}const o=new Gf;let a,c,l,h,f,p,d,x;if(r.o){const g=r._cachedOutline||(r._cachedOutline=r.o.split(" "));for(let m=0,u=g.length;m<u;)switch(g[m++]){case"m":a=g[m++]*t+e,c=g[m++]*t+n,o.moveTo(a,c);break;case"l":a=g[m++]*t+e,c=g[m++]*t+n,o.lineTo(a,c);break;case"q":l=g[m++]*t+e,h=g[m++]*t+n,f=g[m++]*t+e,p=g[m++]*t+n,o.quadraticCurveTo(f,p,l,h);break;case"b":l=g[m++]*t+e,h=g[m++]*t+n,f=g[m++]*t+e,p=g[m++]*t+n,d=g[m++]*t+e,x=g[m++]*t+n,o.bezierCurveTo(f,p,d,x,l,h);break}}return{offsetX:r.ha*t,path:o}}class El extends Qe{constructor(t,e={}){const n=e.font;if(n===void 0)super();else{const s=n.generateShapes(t,e.size);e.depth===void 0&&(e.depth=50),e.bevelThickness===void 0&&(e.bevelThickness=10),e.bevelSize===void 0&&(e.bevelSize=8),e.bevelEnabled===void 0&&(e.bevelEnabled=!1),super(s,e)}this.type="TextGeometry"}}const m3=JSON.parse('{"0":{"x_min":51,"x_max":779,"ha":828,"o":"m 415 -26 q 142 129 242 -26 q 51 476 51 271 q 141 825 51 683 q 415 984 242 984 q 687 825 585 984 q 779 476 779 682 q 688 131 779 271 q 415 -26 587 -26 m 415 137 q 529 242 485 137 q 568 477 568 338 q 530 713 568 619 q 415 821 488 821 q 303 718 344 821 q 262 477 262 616 q 301 237 262 337 q 415 137 341 137 "},"1":{"x_min":197.609375,"x_max":628,"ha":828,"o":"m 628 0 l 434 0 l 434 674 l 197 674 l 197 810 q 373 837 318 810 q 468 984 450 876 l 628 984 l 628 0 "},"2":{"x_min":64,"x_max":764,"ha":828,"o":"m 764 685 q 675 452 764 541 q 484 325 637 415 q 307 168 357 250 l 754 168 l 754 0 l 64 0 q 193 301 64 175 q 433 480 202 311 q 564 673 564 576 q 519 780 564 737 q 416 824 475 824 q 318 780 358 824 q 262 633 270 730 l 80 633 q 184 903 80 807 q 415 988 276 988 q 654 907 552 988 q 764 685 764 819 "},"3":{"x_min":61,"x_max":767,"ha":828,"o":"m 767 290 q 653 51 767 143 q 402 -32 548 -32 q 168 48 262 -32 q 61 300 61 140 l 250 300 q 298 173 250 219 q 405 132 343 132 q 514 169 471 132 q 563 282 563 211 q 491 405 563 369 q 343 432 439 432 l 343 568 q 472 592 425 568 q 534 701 534 626 q 493 793 534 758 q 398 829 453 829 q 306 789 344 829 q 268 669 268 749 l 80 669 q 182 909 80 823 q 410 986 274 986 q 633 916 540 986 q 735 719 735 840 q 703 608 735 656 q 615 522 672 561 q 727 427 687 486 q 767 290 767 369 "},"4":{"x_min":53,"x_max":775.21875,"ha":828,"o":"m 775 213 l 660 213 l 660 0 l 470 0 l 470 213 l 53 213 l 53 384 l 416 958 l 660 958 l 660 370 l 775 370 l 775 213 m 474 364 l 474 786 l 204 363 l 474 364 "},"5":{"x_min":59,"x_max":767,"ha":828,"o":"m 767 319 q 644 59 767 158 q 382 -29 533 -29 q 158 43 247 -29 q 59 264 59 123 l 252 264 q 295 165 252 201 q 400 129 339 129 q 512 172 466 129 q 564 308 564 220 q 514 437 564 387 q 398 488 464 488 q 329 472 361 488 q 271 420 297 456 l 93 428 l 157 958 l 722 958 l 722 790 l 295 790 l 271 593 q 348 635 306 621 q 431 649 389 649 q 663 551 560 649 q 767 319 767 453 "},"6":{"x_min":57,"x_max":771,"ha":828,"o":"m 744 734 l 544 734 q 500 802 533 776 q 425 828 466 828 q 315 769 359 828 q 264 571 264 701 q 451 638 343 638 q 691 537 602 638 q 771 315 771 449 q 683 79 771 176 q 420 -29 586 -29 q 134 123 227 -29 q 57 455 57 250 q 184 865 57 721 q 452 988 293 988 q 657 916 570 988 q 744 734 744 845 m 426 128 q 538 178 498 128 q 578 300 578 229 q 538 422 578 372 q 415 479 493 479 q 303 430 342 479 q 264 313 264 381 q 308 184 264 240 q 426 128 352 128 "},"7":{"x_min":65.28125,"x_max":762.5,"ha":828,"o":"m 762 808 q 521 435 604 626 q 409 0 438 244 l 205 0 q 313 422 227 234 q 548 789 387 583 l 65 789 l 65 958 l 762 958 l 762 808 "},"8":{"x_min":57,"x_max":770,"ha":828,"o":"m 625 516 q 733 416 697 477 q 770 284 770 355 q 675 69 770 161 q 415 -29 574 -29 q 145 65 244 -29 q 57 273 57 150 q 93 413 57 350 q 204 516 130 477 q 112 609 142 556 q 83 718 83 662 q 177 905 83 824 q 414 986 272 986 q 650 904 555 986 q 745 715 745 822 q 716 608 745 658 q 625 516 688 558 m 414 590 q 516 624 479 590 q 553 706 553 659 q 516 791 553 755 q 414 828 480 828 q 311 792 348 828 q 275 706 275 757 q 310 624 275 658 q 414 590 345 590 m 413 135 q 527 179 487 135 q 564 279 564 218 q 525 386 564 341 q 411 436 482 436 q 298 387 341 436 q 261 282 261 344 q 300 178 261 222 q 413 135 340 135 "},"9":{"x_min":58,"x_max":769,"ha":828,"o":"m 769 492 q 646 90 769 232 q 384 -33 539 -33 q 187 35 271 -33 q 83 224 98 107 l 282 224 q 323 154 286 182 q 404 127 359 127 q 513 182 471 127 q 563 384 563 248 q 475 335 532 355 q 372 315 418 315 q 137 416 224 315 q 58 642 58 507 q 144 877 58 781 q 407 984 239 984 q 694 827 602 984 q 769 492 769 699 m 416 476 q 525 521 488 476 q 563 632 563 566 q 521 764 563 709 q 403 826 474 826 q 297 773 337 826 q 258 649 258 720 q 295 530 258 577 q 416 476 339 476 "},"ο":{"x_min":0,"x_max":764,"ha":863,"o":"m 380 -25 q 105 87 211 -25 q 0 372 0 200 q 104 660 0 545 q 380 775 209 775 q 658 659 552 775 q 764 372 764 544 q 658 87 764 200 q 380 -25 552 -25 m 379 142 q 515 216 466 142 q 557 373 557 280 q 515 530 557 465 q 379 607 466 607 q 245 530 294 607 q 204 373 204 465 q 245 218 204 283 q 379 142 294 142 "},"S":{"x_min":0,"x_max":826,"ha":915,"o":"m 826 306 q 701 55 826 148 q 423 -29 587 -29 q 138 60 255 -29 q 0 318 13 154 l 208 318 q 288 192 216 238 q 437 152 352 152 q 559 181 506 152 q 623 282 623 217 q 466 411 623 372 q 176 487 197 478 q 18 719 18 557 q 136 958 18 869 q 399 1040 244 1040 q 670 956 561 1040 q 791 713 791 864 l 591 713 q 526 826 583 786 q 393 866 469 866 q 277 838 326 866 q 218 742 218 804 q 374 617 218 655 q 667 542 646 552 q 826 306 826 471 "},"¦":{"x_min":0,"x_max":143,"ha":240,"o":"m 143 462 l 0 462 l 0 984 l 143 984 l 143 462 m 143 -242 l 0 -242 l 0 280 l 143 280 l 143 -242 "},"/":{"x_min":196.109375,"x_max":632.5625,"ha":828,"o":"m 632 1040 l 289 -128 l 196 -128 l 538 1040 l 632 1040 "},"Τ":{"x_min":-0.609375,"x_max":808,"ha":878,"o":"m 808 831 l 508 831 l 508 0 l 298 0 l 298 831 l 0 831 l 0 1013 l 808 1013 l 808 831 "},"y":{"x_min":0,"x_max":738.890625,"ha":828,"o":"m 738 749 l 444 -107 q 361 -238 413 -199 q 213 -277 308 -277 q 156 -275 176 -277 q 120 -271 131 -271 l 120 -110 q 147 -113 134 -111 q 179 -116 161 -116 q 247 -91 226 -116 q 269 -17 269 -67 q 206 173 269 -4 q 84 515 162 301 q 0 749 41 632 l 218 749 l 376 207 l 529 749 l 738 749 "},"Π":{"x_min":0,"x_max":809,"ha":922,"o":"m 809 0 l 598 0 l 598 836 l 208 836 l 208 0 l 0 0 l 0 1012 l 809 1012 l 809 0 "},"ΐ":{"x_min":-162,"x_max":364,"ha":364,"o":"m 364 810 l 235 810 l 235 952 l 364 952 l 364 810 m 301 1064 l 86 810 l -12 810 l 123 1064 l 301 1064 m -33 810 l -162 810 l -162 952 l -33 952 l -33 810 m 200 0 l 0 0 l 0 748 l 200 748 l 200 0 "},"g":{"x_min":0,"x_max":724,"ha":839,"o":"m 724 48 q 637 -223 724 -142 q 357 -304 551 -304 q 140 -253 226 -304 q 23 -72 36 -192 l 243 -72 q 290 -127 255 -110 q 368 -144 324 -144 q 504 -82 470 -144 q 530 71 530 -38 l 530 105 q 441 25 496 51 q 319 0 386 0 q 79 115 166 0 q 0 377 0 219 q 77 647 0 534 q 317 775 166 775 q 534 656 456 775 l 534 748 l 724 748 l 724 48 m 368 167 q 492 237 447 167 q 530 382 530 297 q 490 529 530 466 q 364 603 444 603 q 240 532 284 603 q 201 386 201 471 q 240 239 201 300 q 368 167 286 167 "},"²":{"x_min":0,"x_max":463,"ha":560,"o":"m 463 791 q 365 627 463 706 q 151 483 258 555 l 455 483 l 455 382 l 0 382 q 84 565 0 488 q 244 672 97 576 q 331 784 331 727 q 299 850 331 824 q 228 876 268 876 q 159 848 187 876 q 132 762 132 820 l 10 762 q 78 924 10 866 q 228 976 137 976 q 392 925 322 976 q 463 791 463 874 "},"–":{"x_min":0,"x_max":704.171875,"ha":801,"o":"m 704 297 l 0 297 l 0 450 l 704 450 l 704 297 "},"Κ":{"x_min":0,"x_max":899.671875,"ha":969,"o":"m 899 0 l 646 0 l 316 462 l 208 355 l 208 0 l 0 0 l 0 1013 l 208 1013 l 208 596 l 603 1013 l 863 1013 l 460 603 l 899 0 "},"ƒ":{"x_min":-46,"x_max":440,"ha":525,"o":"m 440 609 l 316 609 l 149 -277 l -46 -277 l 121 609 l 14 609 l 14 749 l 121 749 q 159 949 121 894 q 344 1019 208 1019 l 440 1015 l 440 855 l 377 855 q 326 841 338 855 q 314 797 314 827 q 314 773 314 786 q 314 749 314 761 l 440 749 l 440 609 "},"e":{"x_min":0,"x_max":708,"ha":808,"o":"m 708 321 l 207 321 q 254 186 207 236 q 362 141 298 141 q 501 227 453 141 l 700 227 q 566 36 662 104 q 362 -26 477 -26 q 112 72 213 -26 q 0 369 0 182 q 95 683 0 573 q 358 793 191 793 q 619 677 531 793 q 708 321 708 561 m 501 453 q 460 571 501 531 q 353 612 420 612 q 247 570 287 612 q 207 453 207 529 l 501 453 "},"ό":{"x_min":0,"x_max":764,"ha":863,"o":"m 380 -25 q 105 87 211 -25 q 0 372 0 200 q 104 660 0 545 q 380 775 209 775 q 658 659 552 775 q 764 372 764 544 q 658 87 764 200 q 380 -25 552 -25 m 379 142 q 515 216 466 142 q 557 373 557 280 q 515 530 557 465 q 379 607 466 607 q 245 530 294 607 q 204 373 204 465 q 245 218 204 283 q 379 142 294 142 m 593 1039 l 391 823 l 293 823 l 415 1039 l 593 1039 "},"J":{"x_min":0,"x_max":649,"ha":760,"o":"m 649 294 q 573 48 649 125 q 327 -29 497 -29 q 61 82 136 -29 q 0 375 0 173 l 200 375 l 199 309 q 219 194 199 230 q 321 145 249 145 q 418 193 390 145 q 441 307 441 232 l 441 1013 l 649 1013 l 649 294 "},"»":{"x_min":-0.234375,"x_max":526,"ha":624,"o":"m 526 286 l 297 87 l 296 250 l 437 373 l 297 495 l 297 660 l 526 461 l 526 286 m 229 286 l 0 87 l 0 250 l 140 373 l 0 495 l 0 660 l 229 461 l 229 286 "},"©":{"x_min":3,"x_max":1007,"ha":1104,"o":"m 507 -6 q 129 153 269 -6 q 3 506 3 298 q 127 857 3 713 q 502 1017 266 1017 q 880 855 740 1017 q 1007 502 1007 711 q 882 152 1007 295 q 507 -6 743 -6 m 502 934 q 184 800 302 934 q 79 505 79 680 q 184 210 79 331 q 501 76 302 76 q 819 210 701 76 q 925 507 925 331 q 820 800 925 682 q 502 934 704 934 m 758 410 q 676 255 748 313 q 506 197 605 197 q 298 291 374 197 q 229 499 229 377 q 297 713 229 624 q 494 811 372 811 q 666 760 593 811 q 752 616 739 710 l 621 616 q 587 688 621 658 q 509 719 554 719 q 404 658 441 719 q 368 511 368 598 q 403 362 368 427 q 498 298 438 298 q 624 410 606 298 l 758 410 "},"ώ":{"x_min":0,"x_max":945,"ha":1051,"o":"m 566 528 l 372 528 l 372 323 q 372 298 372 311 q 373 271 372 285 q 360 183 373 211 q 292 142 342 142 q 219 222 243 142 q 203 365 203 279 q 241 565 203 461 q 334 748 273 650 l 130 748 q 36 552 68 650 q 0 337 0 444 q 69 96 0 204 q 276 -29 149 -29 q 390 0 337 -29 q 470 78 444 28 q 551 0 495 30 q 668 -29 608 -29 q 874 96 793 -29 q 945 337 945 205 q 910 547 945 444 q 814 748 876 650 l 610 748 q 703 565 671 650 q 742 365 742 462 q 718 189 742 237 q 651 142 694 142 q 577 190 597 142 q 565 289 565 221 l 565 323 l 566 528 m 718 1039 l 516 823 l 417 823 l 540 1039 l 718 1039 "},"^":{"x_min":197.21875,"x_max":630.5625,"ha":828,"o":"m 630 836 l 536 836 l 413 987 l 294 836 l 197 836 l 331 1090 l 493 1090 l 630 836 "},"«":{"x_min":0,"x_max":526.546875,"ha":624,"o":"m 526 87 l 297 286 l 297 461 l 526 660 l 526 495 l 385 373 l 526 250 l 526 87 m 229 87 l 0 286 l 0 461 l 229 660 l 229 495 l 88 373 l 229 250 l 229 87 "},"D":{"x_min":0,"x_max":864,"ha":968,"o":"m 400 1013 q 736 874 608 1013 q 864 523 864 735 q 717 146 864 293 q 340 0 570 0 l 0 0 l 0 1013 l 400 1013 m 398 837 l 206 837 l 206 182 l 372 182 q 584 276 507 182 q 657 504 657 365 q 594 727 657 632 q 398 837 522 837 "},"∙":{"x_min":0,"x_max":207,"ha":304,"o":"m 207 528 l 0 528 l 0 735 l 207 735 l 207 528 "},"ÿ":{"x_min":0,"x_max":47,"ha":125,"o":"m 47 3 q 37 -7 47 -7 q 28 0 30 -7 q 39 -4 32 -4 q 45 3 45 -1 l 37 0 q 28 9 28 0 q 39 19 28 19 l 47 16 l 47 19 l 47 3 m 37 1 q 44 8 44 1 q 37 16 44 16 q 30 8 30 16 q 37 1 30 1 m 26 1 l 23 22 l 14 0 l 3 22 l 3 3 l 0 25 l 13 1 l 22 25 l 26 1 "},"w":{"x_min":0,"x_max":1056.953125,"ha":1150,"o":"m 1056 749 l 848 0 l 647 0 l 527 536 l 412 0 l 211 0 l 0 749 l 202 749 l 325 226 l 429 748 l 633 748 l 740 229 l 864 749 l 1056 749 "},"$":{"x_min":0,"x_max":704,"ha":800,"o":"m 682 693 l 495 693 q 468 782 491 749 q 391 831 441 824 l 391 579 q 633 462 562 534 q 704 259 704 389 q 616 57 704 136 q 391 -22 528 -22 l 391 -156 l 308 -156 l 308 -22 q 76 69 152 -7 q 0 300 0 147 l 183 300 q 215 191 190 230 q 308 128 245 143 l 308 414 q 84 505 157 432 q 12 700 12 578 q 89 902 12 824 q 308 981 166 981 l 308 1069 l 391 1069 l 391 981 q 595 905 521 981 q 682 693 670 829 m 308 599 l 308 831 q 228 796 256 831 q 200 712 200 762 q 225 642 200 668 q 308 599 251 617 m 391 128 q 476 174 449 140 q 504 258 504 207 q 391 388 504 354 l 391 128 "},"\\\\":{"x_min":-0.03125,"x_max":434.765625,"ha":532,"o":"m 434 -128 l 341 -128 l 0 1039 l 91 1040 l 434 -128 "},"µ":{"x_min":0,"x_max":647,"ha":754,"o":"m 647 0 l 478 0 l 478 68 q 412 9 448 30 q 330 -11 375 -11 q 261 3 296 -11 q 199 43 226 18 l 199 -277 l 0 -277 l 0 749 l 199 749 l 199 358 q 216 221 199 267 q 322 151 244 151 q 435 240 410 151 q 448 401 448 283 l 448 749 l 647 749 l 647 0 "},"Ι":{"x_min":42,"x_max":250,"ha":413,"o":"m 250 0 l 42 0 l 42 1013 l 250 1013 l 250 0 "},"Ύ":{"x_min":0,"x_max":1211.15625,"ha":1289,"o":"m 1211 1012 l 907 376 l 907 0 l 697 0 l 697 376 l 374 1012 l 583 1012 l 802 576 l 1001 1012 l 1211 1012 m 313 1035 l 98 780 l 0 780 l 136 1035 l 313 1035 "},"’":{"x_min":0,"x_max":192,"ha":289,"o":"m 192 834 q 137 692 192 751 q 0 626 83 634 l 0 697 q 101 831 101 723 l 0 831 l 0 1013 l 192 1013 l 192 834 "},"Ν":{"x_min":0,"x_max":833,"ha":946,"o":"m 833 0 l 617 0 l 206 696 l 206 0 l 0 0 l 0 1013 l 216 1013 l 629 315 l 629 1013 l 833 1013 l 833 0 "},"-":{"x_min":27.78125,"x_max":413.890625,"ha":525,"o":"m 413 279 l 27 279 l 27 468 l 413 468 l 413 279 "},"Q":{"x_min":0,"x_max":995.59375,"ha":1096,"o":"m 995 49 l 885 -70 l 762 42 q 641 -12 709 4 q 497 -29 572 -29 q 135 123 271 -29 q 0 504 0 276 q 131 881 0 731 q 497 1040 270 1040 q 859 883 719 1040 q 994 506 994 731 q 966 321 994 413 q 884 152 938 229 l 995 49 m 730 299 q 767 395 755 344 q 779 504 779 446 q 713 743 779 644 q 505 857 638 857 q 284 745 366 857 q 210 501 210 644 q 279 265 210 361 q 492 157 357 157 q 615 181 557 157 l 508 287 l 620 405 l 730 299 "},"ς":{"x_min":0,"x_max":731.78125,"ha":768,"o":"m 731 448 l 547 448 q 485 571 531 533 q 369 610 440 610 q 245 537 292 610 q 204 394 204 473 q 322 186 204 238 q 540 133 430 159 q 659 -15 659 98 q 643 -141 659 -80 q 595 -278 627 -202 l 423 -278 q 458 -186 448 -215 q 474 -88 474 -133 q 352 0 474 -27 q 123 80 181 38 q 0 382 0 170 q 98 660 0 549 q 367 777 202 777 q 622 683 513 777 q 731 448 731 589 "},"M":{"x_min":0,"x_max":1019,"ha":1135,"o":"m 1019 0 l 823 0 l 823 819 l 618 0 l 402 0 l 194 818 l 194 0 l 0 0 l 0 1013 l 309 1012 l 510 241 l 707 1013 l 1019 1013 l 1019 0 "},"Ψ":{"x_min":0,"x_max":995,"ha":1085,"o":"m 995 698 q 924 340 995 437 q 590 200 841 227 l 590 0 l 404 0 l 404 200 q 70 340 152 227 q 0 698 0 437 l 0 1013 l 188 1013 l 188 694 q 212 472 188 525 q 404 383 254 383 l 404 1013 l 590 1013 l 590 383 q 781 472 740 383 q 807 694 807 525 l 807 1013 l 995 1013 l 995 698 "},"C":{"x_min":0,"x_max":970.828125,"ha":1043,"o":"m 970 345 q 802 70 933 169 q 490 -29 672 -29 q 130 130 268 -29 q 0 506 0 281 q 134 885 0 737 q 502 1040 275 1040 q 802 939 668 1040 q 965 679 936 838 l 745 679 q 649 809 716 761 q 495 857 582 857 q 283 747 361 857 q 214 508 214 648 q 282 267 214 367 q 493 154 359 154 q 651 204 584 154 q 752 345 718 255 l 970 345 "},"!":{"x_min":0,"x_max":204,"ha":307,"o":"m 204 739 q 182 515 204 686 q 152 282 167 398 l 52 282 q 13 589 27 473 q 0 739 0 704 l 0 1013 l 204 1013 l 204 739 m 204 0 l 0 0 l 0 203 l 204 203 l 204 0 "},"{":{"x_min":0,"x_max":501.390625,"ha":599,"o":"m 501 -285 q 229 -209 301 -285 q 176 -35 176 -155 q 182 47 176 -8 q 189 126 189 103 q 156 245 189 209 q 0 294 112 294 l 0 438 q 154 485 111 438 q 189 603 189 522 q 186 666 189 636 q 176 783 176 772 q 231 945 176 894 q 501 1015 306 1015 l 501 872 q 370 833 408 872 q 340 737 340 801 q 342 677 340 705 q 353 569 353 579 q 326 451 353 496 q 207 366 291 393 q 327 289 294 346 q 353 164 353 246 q 348 79 353 132 q 344 17 344 26 q 372 -95 344 -58 q 501 -141 408 -141 l 501 -285 "},"X":{"x_min":0,"x_max":894.453125,"ha":999,"o":"m 894 0 l 654 0 l 445 351 l 238 0 l 0 0 l 316 516 l 0 1013 l 238 1013 l 445 659 l 652 1013 l 894 1013 l 577 519 l 894 0 "},"#":{"x_min":0,"x_max":1019.453125,"ha":1117,"o":"m 1019 722 l 969 582 l 776 581 l 717 417 l 919 417 l 868 279 l 668 278 l 566 -6 l 413 -5 l 516 279 l 348 279 l 247 -6 l 94 -6 l 196 278 l 0 279 l 49 417 l 245 417 l 304 581 l 98 582 l 150 722 l 354 721 l 455 1006 l 606 1006 l 507 721 l 673 722 l 776 1006 l 927 1006 l 826 721 l 1019 722 m 627 581 l 454 581 l 394 417 l 567 417 l 627 581 "},"ι":{"x_min":42,"x_max":242,"ha":389,"o":"m 242 0 l 42 0 l 42 749 l 242 749 l 242 0 "},"Ά":{"x_min":0,"x_max":995.828125,"ha":1072,"o":"m 313 1035 l 98 780 l 0 780 l 136 1035 l 313 1035 m 995 0 l 776 0 l 708 208 l 315 208 l 247 0 l 29 0 l 390 1012 l 629 1012 l 995 0 m 652 376 l 509 809 l 369 376 l 652 376 "},")":{"x_min":0,"x_max":389,"ha":486,"o":"m 389 357 q 319 14 389 187 q 145 -293 259 -134 l 0 -293 q 139 22 90 -142 q 189 358 189 187 q 139 689 189 525 q 0 1013 90 853 l 145 1013 q 319 703 258 857 q 389 357 389 528 "},"ε":{"x_min":16.671875,"x_max":652.78125,"ha":742,"o":"m 652 259 q 565 49 652 123 q 340 -25 479 -25 q 102 39 188 -25 q 16 197 16 104 q 45 299 16 249 q 134 390 75 348 q 58 456 86 419 q 25 552 25 502 q 120 717 25 653 q 322 776 208 776 q 537 710 456 776 q 625 508 625 639 l 445 508 q 415 585 445 563 q 327 608 386 608 q 254 590 293 608 q 215 544 215 573 q 252 469 215 490 q 336 453 280 453 q 369 455 347 453 q 400 456 391 456 l 400 308 l 329 308 q 247 291 280 308 q 204 223 204 269 q 255 154 204 172 q 345 143 286 143 q 426 174 398 143 q 454 259 454 206 l 652 259 "},"Δ":{"x_min":0,"x_max":981.953125,"ha":1057,"o":"m 981 0 l 0 0 l 386 1013 l 594 1013 l 981 0 m 715 175 l 490 765 l 266 175 l 715 175 "},"}":{"x_min":0,"x_max":500,"ha":597,"o":"m 500 294 q 348 246 390 294 q 315 128 315 209 q 320 42 315 101 q 326 -48 326 -17 q 270 -214 326 -161 q 0 -285 196 -285 l 0 -141 q 126 -97 90 -141 q 154 8 154 -64 q 150 91 154 37 q 146 157 146 145 q 172 281 146 235 q 294 366 206 339 q 173 451 208 390 q 146 576 146 500 q 150 655 146 603 q 154 731 154 708 q 126 831 154 799 q 0 872 90 872 l 0 1015 q 270 944 196 1015 q 326 777 326 891 q 322 707 326 747 q 313 593 313 612 q 347 482 313 518 q 500 438 390 438 l 500 294 "},"‰":{"x_min":0,"x_max":1681,"ha":1775,"o":"m 861 484 q 1048 404 979 484 q 1111 228 1111 332 q 1048 51 1111 123 q 859 -29 979 -29 q 672 50 740 -29 q 610 227 610 122 q 672 403 610 331 q 861 484 741 484 m 861 120 q 939 151 911 120 q 967 226 967 183 q 942 299 967 270 q 861 333 912 333 q 783 301 811 333 q 756 226 756 269 q 783 151 756 182 q 861 120 810 120 m 904 984 l 316 -28 l 205 -29 l 793 983 l 904 984 m 250 984 q 436 904 366 984 q 499 730 499 832 q 436 552 499 626 q 248 472 366 472 q 62 552 132 472 q 0 728 0 624 q 62 903 0 831 q 250 984 132 984 m 249 835 q 169 801 198 835 q 140 725 140 768 q 167 652 140 683 q 247 621 195 621 q 327 654 298 621 q 357 730 357 687 q 329 803 357 772 q 249 835 301 835 m 1430 484 q 1618 404 1548 484 q 1681 228 1681 332 q 1618 51 1681 123 q 1429 -29 1548 -29 q 1241 50 1309 -29 q 1179 227 1179 122 q 1241 403 1179 331 q 1430 484 1311 484 m 1431 120 q 1509 151 1481 120 q 1537 226 1537 183 q 1511 299 1537 270 q 1431 333 1482 333 q 1352 301 1380 333 q 1325 226 1325 269 q 1352 151 1325 182 q 1431 120 1379 120 "},"a":{"x_min":0,"x_max":700,"ha":786,"o":"m 700 0 l 488 0 q 465 93 469 45 q 365 5 427 37 q 233 -26 303 -26 q 65 37 130 -26 q 0 205 0 101 q 120 409 0 355 q 343 452 168 431 q 465 522 465 468 q 424 588 465 565 q 337 611 384 611 q 250 581 285 611 q 215 503 215 552 l 26 503 q 113 707 26 633 q 328 775 194 775 q 538 723 444 775 q 657 554 657 659 l 657 137 q 666 73 657 101 q 700 33 675 45 l 700 0 m 465 297 l 465 367 q 299 322 358 340 q 193 217 193 287 q 223 150 193 174 q 298 127 254 127 q 417 175 370 127 q 465 297 465 224 "},"—":{"x_min":0,"x_max":941.671875,"ha":1039,"o":"m 941 297 l 0 297 l 0 450 l 941 450 l 941 297 "},"=":{"x_min":29.171875,"x_max":798.609375,"ha":828,"o":"m 798 502 l 29 502 l 29 635 l 798 635 l 798 502 m 798 204 l 29 204 l 29 339 l 798 339 l 798 204 "},"N":{"x_min":0,"x_max":833,"ha":949,"o":"m 833 0 l 617 0 l 206 695 l 206 0 l 0 0 l 0 1013 l 216 1013 l 629 315 l 629 1013 l 833 1013 l 833 0 "},"ρ":{"x_min":0,"x_max":722,"ha":810,"o":"m 364 -17 q 271 0 313 -17 q 194 48 230 16 l 194 -278 l 0 -278 l 0 370 q 87 656 0 548 q 358 775 183 775 q 626 655 524 775 q 722 372 722 541 q 621 95 722 208 q 364 -17 520 -17 m 360 607 q 237 529 280 607 q 201 377 201 463 q 234 229 201 292 q 355 147 277 147 q 467 210 419 147 q 515 374 515 273 q 471 537 515 468 q 360 607 428 607 "},"¯":{"x_min":0,"x_max":775,"ha":771,"o":"m 775 958 l 0 958 l 0 1111 l 775 1111 l 775 958 "},"Z":{"x_min":0,"x_max":804.171875,"ha":906,"o":"m 804 836 l 251 182 l 793 182 l 793 0 l 0 0 l 0 176 l 551 830 l 11 830 l 11 1013 l 804 1013 l 804 836 "},"u":{"x_min":0,"x_max":668,"ha":782,"o":"m 668 0 l 474 0 l 474 89 q 363 9 425 37 q 233 -19 301 -19 q 61 53 123 -19 q 0 239 0 126 l 0 749 l 199 749 l 199 296 q 225 193 199 233 q 316 146 257 146 q 424 193 380 146 q 469 304 469 240 l 469 749 l 668 749 l 668 0 "},"k":{"x_min":0,"x_max":688.890625,"ha":771,"o":"m 688 0 l 450 0 l 270 316 l 196 237 l 196 0 l 0 0 l 0 1013 l 196 1013 l 196 483 l 433 748 l 675 748 l 413 469 l 688 0 "},"Η":{"x_min":0,"x_max":837,"ha":950,"o":"m 837 0 l 627 0 l 627 450 l 210 450 l 210 0 l 0 0 l 0 1013 l 210 1013 l 210 635 l 627 635 l 627 1013 l 837 1013 l 837 0 "},"Α":{"x_min":0,"x_max":966.671875,"ha":1043,"o":"m 966 0 l 747 0 l 679 208 l 286 208 l 218 0 l 0 0 l 361 1013 l 600 1013 l 966 0 m 623 376 l 480 809 l 340 376 l 623 376 "},"s":{"x_min":0,"x_max":681,"ha":775,"o":"m 681 229 q 568 33 681 105 q 340 -29 471 -29 q 107 39 202 -29 q 0 245 0 114 l 201 245 q 252 155 201 189 q 358 128 295 128 q 436 144 401 128 q 482 205 482 166 q 363 284 482 255 q 143 348 181 329 q 25 533 25 408 q 129 716 25 647 q 340 778 220 778 q 554 710 465 778 q 658 522 643 643 l 463 522 q 419 596 458 570 q 327 622 380 622 q 255 606 290 622 q 221 556 221 590 q 339 473 221 506 q 561 404 528 420 q 681 229 681 344 "},"B":{"x_min":0,"x_max":835,"ha":938,"o":"m 674 547 q 791 450 747 518 q 835 304 835 383 q 718 75 835 158 q 461 0 612 0 l 0 0 l 0 1013 l 477 1013 q 697 951 609 1013 q 797 754 797 880 q 765 630 797 686 q 674 547 734 575 m 438 621 q 538 646 495 621 q 590 730 590 676 q 537 814 590 785 q 436 838 494 838 l 199 838 l 199 621 l 438 621 m 445 182 q 561 211 513 182 q 618 311 618 247 q 565 410 618 375 q 444 446 512 446 l 199 446 l 199 182 l 445 182 "},"…":{"x_min":0,"x_max":819,"ha":963,"o":"m 206 0 l 0 0 l 0 207 l 206 207 l 206 0 m 512 0 l 306 0 l 306 207 l 512 207 l 512 0 m 819 0 l 613 0 l 613 207 l 819 207 l 819 0 "},"?":{"x_min":1,"x_max":687,"ha":785,"o":"m 687 734 q 621 563 687 634 q 501 454 560 508 q 436 293 436 386 l 251 293 l 251 391 q 363 557 251 462 q 476 724 476 653 q 432 827 476 788 q 332 866 389 866 q 238 827 275 866 q 195 699 195 781 l 1 699 q 110 955 1 861 q 352 1040 210 1040 q 582 963 489 1040 q 687 734 687 878 m 446 0 l 243 0 l 243 203 l 446 203 l 446 0 "},"H":{"x_min":0,"x_max":838,"ha":953,"o":"m 838 0 l 628 0 l 628 450 l 210 450 l 210 0 l 0 0 l 0 1013 l 210 1013 l 210 635 l 628 635 l 628 1013 l 838 1013 l 838 0 "},"ν":{"x_min":0,"x_max":740.28125,"ha":828,"o":"m 740 749 l 473 0 l 266 0 l 0 749 l 222 749 l 373 211 l 529 749 l 740 749 "},"c":{"x_min":0,"x_max":751.390625,"ha":828,"o":"m 751 282 q 625 58 725 142 q 384 -26 526 -26 q 107 84 215 -26 q 0 366 0 195 q 98 651 0 536 q 370 774 204 774 q 616 700 518 774 q 751 486 715 626 l 536 486 q 477 570 516 538 q 380 607 434 607 q 248 533 298 607 q 204 378 204 466 q 242 219 204 285 q 377 139 290 139 q 483 179 438 139 q 543 282 527 220 l 751 282 "},"¶":{"x_min":0,"x_max":566.671875,"ha":678,"o":"m 21 892 l 52 892 l 98 761 l 145 892 l 176 892 l 178 741 l 157 741 l 157 867 l 108 741 l 88 741 l 40 871 l 40 741 l 21 741 l 21 892 m 308 854 l 308 731 q 252 691 308 691 q 227 691 240 691 q 207 696 213 695 l 207 712 l 253 706 q 288 733 288 706 l 288 763 q 244 741 279 741 q 193 797 193 741 q 261 860 193 860 q 287 860 273 860 q 308 854 302 855 m 288 842 l 263 843 q 213 796 213 843 q 248 756 213 756 q 288 796 288 756 l 288 842 m 566 988 l 502 988 l 502 -1 l 439 -1 l 439 988 l 317 988 l 317 -1 l 252 -1 l 252 602 q 81 653 155 602 q 0 805 0 711 q 101 989 0 918 q 309 1053 194 1053 l 566 1053 l 566 988 "},"β":{"x_min":0,"x_max":703,"ha":789,"o":"m 510 539 q 651 429 600 501 q 703 262 703 357 q 617 53 703 136 q 404 -29 532 -29 q 199 51 279 -29 l 199 -278 l 0 -278 l 0 627 q 77 911 0 812 q 343 1021 163 1021 q 551 957 464 1021 q 649 769 649 886 q 613 638 649 697 q 510 539 577 579 m 344 136 q 452 181 408 136 q 497 291 497 227 q 435 409 497 369 q 299 444 381 444 l 299 600 q 407 634 363 600 q 452 731 452 669 q 417 820 452 784 q 329 857 382 857 q 217 775 246 857 q 199 622 199 725 l 199 393 q 221 226 199 284 q 344 136 254 136 "},"Μ":{"x_min":0,"x_max":1019,"ha":1132,"o":"m 1019 0 l 823 0 l 823 818 l 617 0 l 402 0 l 194 818 l 194 0 l 0 0 l 0 1013 l 309 1013 l 509 241 l 708 1013 l 1019 1013 l 1019 0 "},"Ό":{"x_min":0.15625,"x_max":1174,"ha":1271,"o":"m 676 -29 q 312 127 451 -29 q 179 505 179 277 q 311 883 179 733 q 676 1040 449 1040 q 1040 883 901 1040 q 1174 505 1174 733 q 1041 127 1174 277 q 676 -29 903 -29 m 676 154 q 890 266 811 154 q 961 506 961 366 q 891 745 961 648 q 676 857 812 857 q 462 747 541 857 q 392 506 392 648 q 461 266 392 365 q 676 154 540 154 m 314 1034 l 98 779 l 0 779 l 136 1034 l 314 1034 "},"Ή":{"x_min":0,"x_max":1248,"ha":1361,"o":"m 1248 0 l 1038 0 l 1038 450 l 621 450 l 621 0 l 411 0 l 411 1012 l 621 1012 l 621 635 l 1038 635 l 1038 1012 l 1248 1012 l 1248 0 m 313 1035 l 98 780 l 0 780 l 136 1035 l 313 1035 "},"•":{"x_min":-27.78125,"x_max":691.671875,"ha":775,"o":"m 691 508 q 588 252 691 358 q 331 147 486 147 q 77 251 183 147 q -27 508 -27 355 q 75 761 -27 655 q 331 868 179 868 q 585 763 479 868 q 691 508 691 658 "},"¥":{"x_min":0,"x_max":836,"ha":931,"o":"m 195 625 l 0 1013 l 208 1013 l 427 576 l 626 1013 l 836 1013 l 650 625 l 777 625 l 777 472 l 578 472 l 538 389 l 777 389 l 777 236 l 532 236 l 532 0 l 322 0 l 322 236 l 79 236 l 79 389 l 315 389 l 273 472 l 79 472 l 79 625 l 195 625 "},"(":{"x_min":0,"x_max":388.890625,"ha":486,"o":"m 388 -293 l 243 -293 q 70 14 130 -134 q 0 357 0 189 q 69 703 0 526 q 243 1013 129 856 l 388 1013 q 248 695 297 860 q 200 358 200 530 q 248 24 200 187 q 388 -293 297 -138 "},"U":{"x_min":0,"x_max":813,"ha":926,"o":"m 813 362 q 697 79 813 187 q 405 -29 582 -29 q 114 78 229 -29 q 0 362 0 186 l 0 1013 l 210 1013 l 210 387 q 260 226 210 291 q 408 154 315 154 q 554 226 500 154 q 603 387 603 291 l 603 1013 l 813 1013 l 813 362 "},"γ":{"x_min":0.0625,"x_max":729.234375,"ha":815,"o":"m 729 749 l 457 37 l 457 -278 l 257 -278 l 257 37 q 218 155 243 95 q 170 275 194 215 l 0 749 l 207 749 l 363 284 l 522 749 l 729 749 "},"α":{"x_min":-1,"x_max":722,"ha":835,"o":"m 722 0 l 531 0 l 530 101 q 433 8 491 41 q 304 -25 375 -25 q 72 104 157 -25 q -1 372 -1 216 q 72 643 -1 530 q 308 775 158 775 q 433 744 375 775 q 528 656 491 713 l 528 749 l 722 749 l 722 0 m 361 601 q 233 527 277 601 q 196 375 196 464 q 232 224 196 288 q 358 144 277 144 q 487 217 441 144 q 528 370 528 281 q 489 523 528 457 q 361 601 443 601 "},"F":{"x_min":0,"x_max":706.953125,"ha":778,"o":"m 706 837 l 206 837 l 206 606 l 645 606 l 645 431 l 206 431 l 206 0 l 0 0 l 0 1013 l 706 1013 l 706 837 "},"­":{"x_min":0,"x_max":704.171875,"ha":801,"o":"m 704 297 l 0 297 l 0 450 l 704 450 l 704 297 "},":":{"x_min":0,"x_max":207,"ha":304,"o":"m 207 528 l 0 528 l 0 735 l 207 735 l 207 528 m 207 0 l 0 0 l 0 207 l 207 207 l 207 0 "},"Χ":{"x_min":0,"x_max":894.453125,"ha":978,"o":"m 894 0 l 654 0 l 445 351 l 238 0 l 0 0 l 316 516 l 0 1013 l 238 1013 l 445 660 l 652 1013 l 894 1013 l 577 519 l 894 0 "},"*":{"x_min":115,"x_max":713,"ha":828,"o":"m 713 740 l 518 688 l 651 525 l 531 438 l 412 612 l 290 439 l 173 523 l 308 688 l 115 741 l 159 880 l 342 816 l 343 1013 l 482 1013 l 481 816 l 664 880 l 713 740 "},"†":{"x_min":0,"x_max":809,"ha":894,"o":"m 509 804 l 809 804 l 809 621 l 509 621 l 509 0 l 299 0 l 299 621 l 0 621 l 0 804 l 299 804 l 299 1011 l 509 1011 l 509 804 "},"°":{"x_min":-1,"x_max":363,"ha":460,"o":"m 181 808 q 46 862 94 808 q -1 992 -1 917 q 44 1118 -1 1066 q 181 1175 96 1175 q 317 1118 265 1175 q 363 991 363 1066 q 315 862 363 917 q 181 808 267 808 m 181 908 q 240 933 218 908 q 263 992 263 958 q 242 1051 263 1027 q 181 1075 221 1075 q 120 1050 142 1075 q 99 991 99 1026 q 120 933 99 958 q 181 908 142 908 "},"V":{"x_min":0,"x_max":895.828125,"ha":997,"o":"m 895 1013 l 550 0 l 347 0 l 0 1013 l 231 1013 l 447 256 l 666 1013 l 895 1013 "},"Ξ":{"x_min":0,"x_max":751.390625,"ha":800,"o":"m 733 826 l 5 826 l 5 1012 l 733 1012 l 733 826 m 681 432 l 65 432 l 65 617 l 681 617 l 681 432 m 751 0 l 0 0 l 0 183 l 751 183 l 751 0 "}," ":{"x_min":0,"x_max":0,"ha":853},"Ϋ":{"x_min":-0.21875,"x_max":836.171875,"ha":914,"o":"m 610 1046 l 454 1046 l 454 1215 l 610 1215 l 610 1046 m 369 1046 l 212 1046 l 212 1215 l 369 1215 l 369 1046 m 836 1012 l 532 376 l 532 0 l 322 0 l 322 376 l 0 1012 l 208 1012 l 427 576 l 626 1012 l 836 1012 "},"”":{"x_min":0,"x_max":469,"ha":567,"o":"m 192 834 q 137 692 192 751 q 0 626 83 634 l 0 697 q 101 831 101 723 l 0 831 l 0 1013 l 192 1013 l 192 834 m 469 834 q 414 692 469 751 q 277 626 360 634 l 277 697 q 379 831 379 723 l 277 831 l 277 1013 l 469 1013 l 469 834 "},"@":{"x_min":0,"x_max":1276,"ha":1374,"o":"m 1115 -52 q 895 -170 1015 -130 q 647 -211 776 -211 q 158 -34 334 -211 q 0 360 0 123 q 179 810 0 621 q 698 1019 377 1019 q 1138 859 981 1019 q 1276 514 1276 720 q 1173 210 1276 335 q 884 75 1062 75 q 784 90 810 75 q 737 186 749 112 q 647 104 698 133 q 532 75 596 75 q 360 144 420 75 q 308 308 308 205 q 398 568 308 451 q 638 696 497 696 q 731 671 690 696 q 805 604 772 647 l 840 673 l 964 673 q 886 373 915 490 q 856 239 856 257 q 876 201 856 214 q 920 188 895 188 q 1084 284 1019 188 q 1150 511 1150 380 q 1051 779 1150 672 q 715 905 934 905 q 272 734 439 905 q 121 363 121 580 q 250 41 121 170 q 647 -103 394 -103 q 863 -67 751 -103 q 1061 26 975 -32 l 1115 -52 m 769 483 q 770 500 770 489 q 733 567 770 539 q 651 596 695 596 q 508 504 566 596 q 457 322 457 422 q 483 215 457 256 q 561 175 509 175 q 671 221 625 175 q 733 333 718 268 l 769 483 "},"Ί":{"x_min":0,"x_max":619,"ha":732,"o":"m 313 1035 l 98 780 l 0 780 l 136 1035 l 313 1035 m 619 0 l 411 0 l 411 1012 l 619 1012 l 619 0 "},"i":{"x_min":14,"x_max":214,"ha":326,"o":"m 214 830 l 14 830 l 14 1013 l 214 1013 l 214 830 m 214 0 l 14 0 l 14 748 l 214 748 l 214 0 "},"Β":{"x_min":0,"x_max":835,"ha":961,"o":"m 675 547 q 791 450 747 518 q 835 304 835 383 q 718 75 835 158 q 461 0 612 0 l 0 0 l 0 1013 l 477 1013 q 697 951 609 1013 q 797 754 797 880 q 766 630 797 686 q 675 547 734 575 m 439 621 q 539 646 496 621 q 590 730 590 676 q 537 814 590 785 q 436 838 494 838 l 199 838 l 199 621 l 439 621 m 445 182 q 561 211 513 182 q 618 311 618 247 q 565 410 618 375 q 444 446 512 446 l 199 446 l 199 182 l 445 182 "},"υ":{"x_min":0,"x_max":656,"ha":767,"o":"m 656 416 q 568 55 656 145 q 326 -25 490 -25 q 59 97 137 -25 q 0 369 0 191 l 0 749 l 200 749 l 200 369 q 216 222 200 268 q 326 142 245 142 q 440 247 411 142 q 456 422 456 304 l 456 749 l 656 749 l 656 416 "},"]":{"x_min":0,"x_max":349,"ha":446,"o":"m 349 -300 l 0 -300 l 0 -154 l 163 -154 l 163 866 l 0 866 l 0 1013 l 349 1013 l 349 -300 "},"m":{"x_min":0,"x_max":1065,"ha":1174,"o":"m 1065 0 l 866 0 l 866 483 q 836 564 866 532 q 759 596 807 596 q 663 555 700 596 q 627 454 627 514 l 627 0 l 433 0 l 433 481 q 403 563 433 531 q 323 596 374 596 q 231 554 265 596 q 197 453 197 513 l 197 0 l 0 0 l 0 748 l 189 748 l 189 665 q 279 745 226 715 q 392 775 333 775 q 509 744 455 775 q 606 659 563 713 q 695 744 640 713 q 814 775 749 775 q 992 702 920 775 q 1065 523 1065 630 l 1065 0 "},"χ":{"x_min":0,"x_max":759.71875,"ha":847,"o":"m 759 -299 l 548 -299 l 379 66 l 215 -299 l 0 -299 l 261 233 l 13 749 l 230 749 l 379 400 l 527 749 l 738 749 l 500 238 l 759 -299 "},"ί":{"x_min":42,"x_max":371.171875,"ha":389,"o":"m 242 0 l 42 0 l 42 748 l 242 748 l 242 0 m 371 1039 l 169 823 l 71 823 l 193 1039 l 371 1039 "},"Ζ":{"x_min":0,"x_max":804.171875,"ha":886,"o":"m 804 835 l 251 182 l 793 182 l 793 0 l 0 0 l 0 176 l 551 829 l 11 829 l 11 1012 l 804 1012 l 804 835 "},"R":{"x_min":0,"x_max":836.109375,"ha":947,"o":"m 836 0 l 608 0 q 588 53 596 20 q 581 144 581 86 q 581 179 581 162 q 581 215 581 197 q 553 345 581 306 q 428 393 518 393 l 208 393 l 208 0 l 0 0 l 0 1013 l 491 1013 q 720 944 630 1013 q 819 734 819 869 q 778 584 819 654 q 664 485 738 513 q 757 415 727 463 q 794 231 794 358 l 794 170 q 800 84 794 116 q 836 31 806 51 l 836 0 m 462 838 l 208 838 l 208 572 l 452 572 q 562 604 517 572 q 612 704 612 640 q 568 801 612 765 q 462 838 525 838 "},"o":{"x_min":0,"x_max":764,"ha":871,"o":"m 380 -26 q 105 86 211 -26 q 0 371 0 199 q 104 660 0 545 q 380 775 209 775 q 658 659 552 775 q 764 371 764 544 q 658 86 764 199 q 380 -26 552 -26 m 379 141 q 515 216 466 141 q 557 373 557 280 q 515 530 557 465 q 379 607 466 607 q 245 530 294 607 q 204 373 204 465 q 245 217 204 282 q 379 141 294 141 "},"K":{"x_min":0,"x_max":900,"ha":996,"o":"m 900 0 l 647 0 l 316 462 l 208 355 l 208 0 l 0 0 l 0 1013 l 208 1013 l 208 595 l 604 1013 l 863 1013 l 461 603 l 900 0 "},",":{"x_min":0,"x_max":206,"ha":303,"o":"m 206 5 q 150 -151 206 -88 q 0 -238 94 -213 l 0 -159 q 84 -100 56 -137 q 111 -2 111 -62 l 0 -2 l 0 205 l 206 205 l 206 5 "},"d":{"x_min":0,"x_max":722,"ha":836,"o":"m 722 0 l 530 0 l 530 101 q 303 -26 449 -26 q 72 103 155 -26 q 0 373 0 214 q 72 642 0 528 q 305 775 156 775 q 433 743 373 775 q 530 656 492 712 l 530 1013 l 722 1013 l 722 0 m 361 600 q 234 523 280 600 q 196 372 196 458 q 233 220 196 286 q 358 143 278 143 q 489 216 442 143 q 530 369 530 280 q 491 522 530 456 q 361 600 443 600 "},"¨":{"x_min":212,"x_max":609,"ha":933,"o":"m 609 1046 l 453 1046 l 453 1216 l 609 1216 l 609 1046 m 369 1046 l 212 1046 l 212 1216 l 369 1216 l 369 1046 "},"E":{"x_min":0,"x_max":761.109375,"ha":824,"o":"m 761 0 l 0 0 l 0 1013 l 734 1013 l 734 837 l 206 837 l 206 621 l 690 621 l 690 446 l 206 446 l 206 186 l 761 186 l 761 0 "},"Y":{"x_min":0,"x_max":836,"ha":931,"o":"m 836 1013 l 532 376 l 532 0 l 322 0 l 322 376 l 0 1013 l 208 1013 l 427 576 l 626 1013 l 836 1013 "},"\\"":{"x_min":0,"x_max":357,"ha":454,"o":"m 357 604 l 225 604 l 225 988 l 357 988 l 357 604 m 132 604 l 0 604 l 0 988 l 132 988 l 132 604 "},"‹":{"x_min":35.984375,"x_max":791.671875,"ha":828,"o":"m 791 17 l 36 352 l 35 487 l 791 823 l 791 672 l 229 421 l 791 168 l 791 17 "},"„":{"x_min":0,"x_max":483,"ha":588,"o":"m 206 5 q 150 -151 206 -88 q 0 -238 94 -213 l 0 -159 q 84 -100 56 -137 q 111 -2 111 -62 l 0 -2 l 0 205 l 206 205 l 206 5 m 483 5 q 427 -151 483 -88 q 277 -238 371 -213 l 277 -159 q 361 -100 334 -137 q 388 -2 388 -62 l 277 -2 l 277 205 l 483 205 l 483 5 "},"δ":{"x_min":6,"x_max":732,"ha":835,"o":"m 732 352 q 630 76 732 177 q 354 -25 529 -25 q 101 74 197 -25 q 6 333 6 174 q 89 581 6 480 q 323 690 178 690 q 66 864 201 787 l 66 1013 l 669 1013 l 669 856 l 348 856 q 532 729 461 789 q 673 566 625 651 q 732 352 732 465 m 419 551 q 259 496 321 551 q 198 344 198 441 q 238 208 198 267 q 357 140 283 140 q 484 203 437 140 q 526 344 526 260 q 499 466 526 410 q 419 551 473 521 "},"έ":{"x_min":16.671875,"x_max":652.78125,"ha":742,"o":"m 652 259 q 565 49 652 123 q 340 -25 479 -25 q 102 39 188 -25 q 16 197 16 104 q 45 299 16 250 q 134 390 75 348 q 58 456 86 419 q 25 552 25 502 q 120 717 25 653 q 322 776 208 776 q 537 710 456 776 q 625 508 625 639 l 445 508 q 415 585 445 563 q 327 608 386 608 q 254 590 293 608 q 215 544 215 573 q 252 469 215 490 q 336 453 280 453 q 369 455 347 453 q 400 456 391 456 l 400 308 l 329 308 q 247 291 280 308 q 204 223 204 269 q 255 154 204 172 q 345 143 286 143 q 426 174 398 143 q 454 259 454 206 l 652 259 m 579 1039 l 377 823 l 279 823 l 401 1039 l 579 1039 "},"ω":{"x_min":0,"x_max":945,"ha":1051,"o":"m 565 323 l 565 289 q 577 190 565 221 q 651 142 597 142 q 718 189 694 142 q 742 365 742 237 q 703 565 742 462 q 610 749 671 650 l 814 749 q 910 547 876 650 q 945 337 945 444 q 874 96 945 205 q 668 -29 793 -29 q 551 0 608 -29 q 470 78 495 30 q 390 0 444 28 q 276 -29 337 -29 q 69 96 149 -29 q 0 337 0 204 q 36 553 0 444 q 130 749 68 650 l 334 749 q 241 565 273 650 q 203 365 203 461 q 219 222 203 279 q 292 142 243 142 q 360 183 342 142 q 373 271 373 211 q 372 298 372 285 q 372 323 372 311 l 372 528 l 566 528 l 565 323 "},"´":{"x_min":0,"x_max":132,"ha":299,"o":"m 132 604 l 0 604 l 0 988 l 132 988 l 132 604 "},"±":{"x_min":29,"x_max":798,"ha":828,"o":"m 798 480 l 484 480 l 484 254 l 344 254 l 344 480 l 29 480 l 29 615 l 344 615 l 344 842 l 484 842 l 484 615 l 798 615 l 798 480 m 798 0 l 29 0 l 29 136 l 798 136 l 798 0 "},"|":{"x_min":0,"x_max":143,"ha":240,"o":"m 143 462 l 0 462 l 0 984 l 143 984 l 143 462 m 143 -242 l 0 -242 l 0 280 l 143 280 l 143 -242 "},"ϋ":{"x_min":0,"x_max":656,"ha":767,"o":"m 535 810 l 406 810 l 406 952 l 535 952 l 535 810 m 271 810 l 142 810 l 142 952 l 271 952 l 271 810 m 656 417 q 568 55 656 146 q 326 -25 490 -25 q 59 97 137 -25 q 0 369 0 192 l 0 748 l 200 748 l 200 369 q 216 222 200 268 q 326 142 245 142 q 440 247 411 142 q 456 422 456 304 l 456 748 l 656 748 l 656 417 "},"§":{"x_min":0,"x_max":633,"ha":731,"o":"m 633 469 q 601 356 633 406 q 512 274 569 305 q 570 197 548 242 q 593 105 593 152 q 501 -76 593 -5 q 301 -142 416 -142 q 122 -82 193 -142 q 43 108 43 -15 l 212 108 q 251 27 220 53 q 321 1 283 1 q 389 23 360 1 q 419 83 419 46 q 310 194 419 139 q 108 297 111 295 q 0 476 0 372 q 33 584 0 537 q 120 659 62 626 q 72 720 91 686 q 53 790 53 755 q 133 978 53 908 q 312 1042 207 1042 q 483 984 412 1042 q 574 807 562 921 l 409 807 q 379 875 409 851 q 307 900 349 900 q 244 881 270 900 q 218 829 218 862 q 324 731 218 781 q 524 636 506 647 q 633 469 633 565 m 419 334 q 473 411 473 372 q 451 459 473 436 q 390 502 430 481 l 209 595 q 167 557 182 577 q 153 520 153 537 q 187 461 153 491 q 263 413 212 440 l 419 334 "},"b":{"x_min":0,"x_max":722,"ha":822,"o":"m 416 -26 q 289 6 346 -26 q 192 101 232 39 l 192 0 l 0 0 l 0 1013 l 192 1013 l 192 656 q 286 743 226 712 q 415 775 346 775 q 649 644 564 775 q 722 374 722 533 q 649 106 722 218 q 416 -26 565 -26 m 361 600 q 232 524 279 600 q 192 371 192 459 q 229 221 192 284 q 357 145 275 145 q 487 221 441 145 q 526 374 526 285 q 488 523 526 460 q 361 600 442 600 "},"q":{"x_min":0,"x_max":722,"ha":833,"o":"m 722 -298 l 530 -298 l 530 97 q 306 -25 449 -25 q 73 104 159 -25 q 0 372 0 216 q 72 643 0 529 q 305 775 156 775 q 430 742 371 775 q 530 654 488 709 l 530 750 l 722 750 l 722 -298 m 360 601 q 234 527 278 601 q 197 378 197 466 q 233 225 197 291 q 357 144 277 144 q 488 217 441 144 q 530 370 530 282 q 491 523 530 459 q 360 601 443 601 "},"Ω":{"x_min":-0.03125,"x_max":1008.53125,"ha":1108,"o":"m 1008 0 l 589 0 l 589 199 q 717 368 670 265 q 764 580 764 471 q 698 778 764 706 q 504 855 629 855 q 311 773 380 855 q 243 563 243 691 q 289 360 243 458 q 419 199 336 262 l 419 0 l 0 0 l 0 176 l 202 176 q 77 355 123 251 q 32 569 32 459 q 165 908 32 776 q 505 1040 298 1040 q 844 912 711 1040 q 977 578 977 785 q 931 362 977 467 q 805 176 886 256 l 1008 176 l 1008 0 "},"ύ":{"x_min":0,"x_max":656,"ha":767,"o":"m 656 417 q 568 55 656 146 q 326 -25 490 -25 q 59 97 137 -25 q 0 369 0 192 l 0 748 l 200 748 l 201 369 q 218 222 201 269 q 326 142 245 142 q 440 247 411 142 q 456 422 456 304 l 456 748 l 656 748 l 656 417 m 579 1039 l 378 823 l 279 823 l 401 1039 l 579 1039 "},"z":{"x_min":0,"x_max":663.890625,"ha":753,"o":"m 663 0 l 0 0 l 0 154 l 411 591 l 25 591 l 25 749 l 650 749 l 650 584 l 245 165 l 663 165 l 663 0 "},"™":{"x_min":0,"x_max":951,"ha":1063,"o":"m 405 921 l 255 921 l 255 506 l 149 506 l 149 921 l 0 921 l 0 1013 l 405 1013 l 405 921 m 951 506 l 852 506 l 852 916 l 750 506 l 643 506 l 539 915 l 539 506 l 442 506 l 442 1013 l 595 1012 l 695 625 l 794 1013 l 951 1013 l 951 506 "},"ή":{"x_min":0,"x_max":669,"ha":779,"o":"m 669 -278 l 469 -278 l 469 390 q 448 526 469 473 q 348 606 417 606 q 244 553 288 606 q 201 441 201 501 l 201 0 l 0 0 l 0 749 l 201 749 l 201 665 q 301 744 244 715 q 423 774 359 774 q 606 685 538 774 q 669 484 669 603 l 669 -278 m 495 1039 l 293 823 l 195 823 l 317 1039 l 495 1039 "},"Θ":{"x_min":0,"x_max":993,"ha":1092,"o":"m 497 -29 q 133 127 272 -29 q 0 505 0 277 q 133 883 0 733 q 497 1040 272 1040 q 861 883 722 1040 q 993 505 993 733 q 861 127 993 277 q 497 -29 722 -29 m 497 154 q 711 266 631 154 q 782 506 782 367 q 712 746 782 648 q 497 858 634 858 q 281 746 361 858 q 211 506 211 648 q 280 266 211 365 q 497 154 359 154 m 676 430 l 316 430 l 316 593 l 676 593 l 676 430 "},"®":{"x_min":3,"x_max":1007,"ha":1104,"o":"m 507 -6 q 129 153 269 -6 q 3 506 3 298 q 127 857 3 713 q 502 1017 266 1017 q 880 855 740 1017 q 1007 502 1007 711 q 882 152 1007 295 q 507 -6 743 -6 m 502 934 q 184 800 302 934 q 79 505 79 680 q 184 210 79 331 q 501 76 302 76 q 819 210 701 76 q 925 507 925 331 q 820 800 925 682 q 502 934 704 934 m 782 190 l 639 190 q 627 225 632 202 q 623 285 623 248 l 623 326 q 603 411 623 384 q 527 439 584 439 l 388 439 l 388 190 l 257 190 l 257 829 l 566 829 q 709 787 654 829 q 772 654 772 740 q 746 559 772 604 q 675 497 720 514 q 735 451 714 483 q 756 341 756 419 l 756 299 q 760 244 756 265 q 782 212 764 223 l 782 190 m 546 718 l 388 718 l 388 552 l 541 552 q 612 572 584 552 q 641 635 641 593 q 614 695 641 672 q 546 718 587 718 "},"~":{"x_min":0,"x_max":851,"ha":949,"o":"m 851 968 q 795 750 851 831 q 599 656 730 656 q 406 744 506 656 q 259 832 305 832 q 162 775 193 832 q 139 656 139 730 l 0 656 q 58 871 0 787 q 251 968 124 968 q 442 879 341 968 q 596 791 544 791 q 691 849 663 791 q 712 968 712 892 l 851 968 "},"Ε":{"x_min":0,"x_max":761.546875,"ha":824,"o":"m 761 0 l 0 0 l 0 1012 l 735 1012 l 735 836 l 206 836 l 206 621 l 690 621 l 690 446 l 206 446 l 206 186 l 761 186 l 761 0 "},"³":{"x_min":0,"x_max":467,"ha":564,"o":"m 467 555 q 393 413 467 466 q 229 365 325 365 q 70 413 134 365 q 0 565 0 467 l 123 565 q 163 484 131 512 q 229 461 190 461 q 299 486 269 461 q 329 553 329 512 q 281 627 329 607 q 187 641 248 641 l 187 722 q 268 737 237 722 q 312 804 312 758 q 285 859 312 837 q 224 882 259 882 q 165 858 189 882 q 135 783 140 834 l 12 783 q 86 930 20 878 q 230 976 145 976 q 379 931 314 976 q 444 813 444 887 q 423 744 444 773 q 365 695 402 716 q 439 640 412 676 q 467 555 467 605 "},"[":{"x_min":0,"x_max":347.21875,"ha":444,"o":"m 347 -300 l 0 -300 l 0 1013 l 347 1013 l 347 866 l 188 866 l 188 -154 l 347 -154 l 347 -300 "},"L":{"x_min":0,"x_max":704.171875,"ha":763,"o":"m 704 0 l 0 0 l 0 1013 l 208 1013 l 208 186 l 704 186 l 704 0 "},"σ":{"x_min":0,"x_max":851.3125,"ha":940,"o":"m 851 594 l 712 594 q 761 369 761 485 q 658 83 761 191 q 379 -25 555 -25 q 104 87 208 -25 q 0 372 0 200 q 103 659 0 544 q 378 775 207 775 q 464 762 407 775 q 549 750 521 750 l 851 750 l 851 594 m 379 142 q 515 216 466 142 q 557 373 557 280 q 515 530 557 465 q 379 608 465 608 q 244 530 293 608 q 203 373 203 465 q 244 218 203 283 q 379 142 293 142 "},"ζ":{"x_min":0,"x_max":622,"ha":701,"o":"m 622 -32 q 604 -158 622 -98 q 551 -278 587 -218 l 373 -278 q 426 -180 406 -229 q 446 -80 446 -131 q 421 -22 446 -37 q 354 -8 397 -8 q 316 -9 341 -8 q 280 -11 291 -11 q 75 69 150 -11 q 0 283 0 150 q 87 596 0 437 q 291 856 162 730 l 47 856 l 47 1013 l 592 1013 l 592 904 q 317 660 422 800 q 197 318 197 497 q 306 141 197 169 q 510 123 408 131 q 622 -32 622 102 "},"θ":{"x_min":0,"x_max":714,"ha":817,"o":"m 357 1022 q 633 833 534 1022 q 714 486 714 679 q 634 148 714 288 q 354 -25 536 -25 q 79 147 175 -25 q 0 481 0 288 q 79 831 0 679 q 357 1022 177 1022 m 510 590 q 475 763 510 687 q 351 862 430 862 q 233 763 272 862 q 204 590 204 689 l 510 590 m 510 440 l 204 440 q 233 251 204 337 q 355 131 274 131 q 478 248 434 131 q 510 440 510 337 "},"Ο":{"x_min":0,"x_max":995,"ha":1092,"o":"m 497 -29 q 133 127 272 -29 q 0 505 0 277 q 132 883 0 733 q 497 1040 270 1040 q 861 883 722 1040 q 995 505 995 733 q 862 127 995 277 q 497 -29 724 -29 m 497 154 q 711 266 632 154 q 781 506 781 365 q 711 745 781 647 q 497 857 632 857 q 283 747 361 857 q 213 506 213 647 q 282 266 213 365 q 497 154 361 154 "},"Γ":{"x_min":0,"x_max":703.84375,"ha":742,"o":"m 703 836 l 208 836 l 208 0 l 0 0 l 0 1012 l 703 1012 l 703 836 "}," ":{"x_min":0,"x_max":0,"ha":375},"%":{"x_min":0,"x_max":1111,"ha":1213,"o":"m 861 484 q 1048 404 979 484 q 1111 228 1111 332 q 1048 51 1111 123 q 859 -29 979 -29 q 672 50 740 -29 q 610 227 610 122 q 672 403 610 331 q 861 484 741 484 m 861 120 q 939 151 911 120 q 967 226 967 183 q 942 299 967 270 q 861 333 912 333 q 783 301 811 333 q 756 226 756 269 q 783 151 756 182 q 861 120 810 120 m 904 984 l 316 -28 l 205 -29 l 793 983 l 904 984 m 250 984 q 436 904 366 984 q 499 730 499 832 q 436 552 499 626 q 248 472 366 472 q 62 552 132 472 q 0 728 0 624 q 62 903 0 831 q 250 984 132 984 m 249 835 q 169 801 198 835 q 140 725 140 768 q 167 652 140 683 q 247 621 195 621 q 327 654 298 621 q 357 730 357 687 q 329 803 357 772 q 249 835 301 835 "},"P":{"x_min":0,"x_max":771,"ha":838,"o":"m 208 361 l 208 0 l 0 0 l 0 1013 l 450 1013 q 682 919 593 1013 q 771 682 771 826 q 687 452 771 544 q 466 361 604 361 l 208 361 m 421 837 l 208 837 l 208 544 l 410 544 q 525 579 480 544 q 571 683 571 615 q 527 792 571 747 q 421 837 484 837 "},"Έ":{"x_min":0,"x_max":1172.546875,"ha":1235,"o":"m 1172 0 l 411 0 l 411 1012 l 1146 1012 l 1146 836 l 617 836 l 617 621 l 1101 621 l 1101 446 l 617 446 l 617 186 l 1172 186 l 1172 0 m 313 1035 l 98 780 l 0 780 l 136 1035 l 313 1035 "},"Ώ":{"x_min":0.4375,"x_max":1189.546875,"ha":1289,"o":"m 1189 0 l 770 0 l 770 199 q 897 369 849 263 q 945 580 945 474 q 879 778 945 706 q 685 855 810 855 q 492 773 561 855 q 424 563 424 691 q 470 360 424 458 q 600 199 517 262 l 600 0 l 180 0 l 180 176 l 383 176 q 258 355 304 251 q 213 569 213 459 q 346 908 213 776 q 686 1040 479 1040 q 1025 912 892 1040 q 1158 578 1158 785 q 1112 362 1158 467 q 986 176 1067 256 l 1189 176 l 1189 0 m 314 1092 l 99 837 l 0 837 l 136 1092 l 314 1092 "},"_":{"x_min":61.109375,"x_max":766.671875,"ha":828,"o":"m 766 -333 l 61 -333 l 61 -190 l 766 -190 l 766 -333 "},"Ϊ":{"x_min":-56,"x_max":342,"ha":503,"o":"m 342 1046 l 186 1046 l 186 1215 l 342 1215 l 342 1046 m 101 1046 l -56 1046 l -56 1215 l 101 1215 l 101 1046 m 249 0 l 41 0 l 41 1012 l 249 1012 l 249 0 "},"+":{"x_min":43,"x_max":784,"ha":828,"o":"m 784 353 l 483 353 l 483 0 l 343 0 l 343 353 l 43 353 l 43 489 l 343 489 l 343 840 l 483 840 l 483 489 l 784 489 l 784 353 "},"½":{"x_min":0,"x_max":1090,"ha":1188,"o":"m 1090 380 q 992 230 1090 301 q 779 101 886 165 q 822 94 784 95 q 924 93 859 93 l 951 93 l 973 93 l 992 93 l 1009 93 q 1046 93 1027 93 q 1085 93 1066 93 l 1085 0 l 650 0 l 654 38 q 815 233 665 137 q 965 376 965 330 q 936 436 965 412 q 869 461 908 461 q 806 435 831 461 q 774 354 780 409 l 659 354 q 724 505 659 451 q 870 554 783 554 q 1024 506 958 554 q 1090 380 1090 459 m 868 998 l 268 -28 l 154 -27 l 757 999 l 868 998 m 272 422 l 147 422 l 147 799 l 0 799 l 0 875 q 126 900 91 875 q 170 973 162 926 l 272 973 l 272 422 "},"Ρ":{"x_min":0,"x_max":771,"ha":838,"o":"m 208 361 l 208 0 l 0 0 l 0 1012 l 450 1012 q 682 919 593 1012 q 771 681 771 826 q 687 452 771 544 q 466 361 604 361 l 208 361 m 422 836 l 209 836 l 209 544 l 410 544 q 525 579 480 544 q 571 683 571 614 q 527 791 571 747 q 422 836 484 836 "},"\'":{"x_min":0,"x_max":192,"ha":289,"o":"m 192 834 q 137 692 192 751 q 0 626 82 632 l 0 697 q 101 830 101 726 l 0 830 l 0 1013 l 192 1013 l 192 834 "},"ª":{"x_min":0,"x_max":350,"ha":393,"o":"m 350 625 l 245 625 q 237 648 241 636 q 233 672 233 661 q 117 611 192 611 q 33 643 66 611 q 0 727 0 675 q 116 846 0 828 q 233 886 233 864 q 211 919 233 907 q 168 931 190 931 q 108 877 108 931 l 14 877 q 56 977 14 942 q 165 1013 98 1013 q 270 987 224 1013 q 329 903 329 955 l 329 694 q 332 661 329 675 q 350 641 336 648 l 350 625 m 233 774 l 233 809 q 151 786 180 796 q 97 733 97 768 q 111 700 97 712 q 149 689 126 689 q 210 713 187 689 q 233 774 233 737 "},"΅":{"x_min":57,"x_max":584,"ha":753,"o":"m 584 810 l 455 810 l 455 952 l 584 952 l 584 810 m 521 1064 l 305 810 l 207 810 l 343 1064 l 521 1064 m 186 810 l 57 810 l 57 952 l 186 952 l 186 810 "},"T":{"x_min":0,"x_max":809,"ha":894,"o":"m 809 831 l 509 831 l 509 0 l 299 0 l 299 831 l 0 831 l 0 1013 l 809 1013 l 809 831 "},"Φ":{"x_min":0,"x_max":949,"ha":1032,"o":"m 566 0 l 385 0 l 385 121 q 111 230 222 121 q 0 508 0 340 q 112 775 0 669 q 385 892 219 875 l 385 1013 l 566 1013 l 566 892 q 836 776 732 875 q 949 507 949 671 q 838 231 949 341 q 566 121 728 121 l 566 0 m 566 285 q 701 352 650 285 q 753 508 753 419 q 703 658 753 597 q 566 729 653 720 l 566 285 m 385 285 l 385 729 q 245 661 297 717 q 193 516 193 604 q 246 356 193 427 q 385 285 300 285 "},"j":{"x_min":-45.828125,"x_max":242,"ha":361,"o":"m 242 830 l 42 830 l 42 1013 l 242 1013 l 242 830 m 242 -119 q 180 -267 242 -221 q 20 -308 127 -308 l -45 -308 l -45 -140 l -24 -140 q 25 -130 8 -140 q 42 -88 42 -120 l 42 748 l 242 748 l 242 -119 "},"Σ":{"x_min":0,"x_max":772.21875,"ha":849,"o":"m 772 0 l 0 0 l 0 140 l 368 526 l 18 862 l 18 1012 l 740 1012 l 740 836 l 315 836 l 619 523 l 298 175 l 772 175 l 772 0 "},"›":{"x_min":36.109375,"x_max":792,"ha":828,"o":"m 792 352 l 36 17 l 36 168 l 594 420 l 36 672 l 36 823 l 792 487 l 792 352 "},"<":{"x_min":35.984375,"x_max":791.671875,"ha":828,"o":"m 791 17 l 36 352 l 35 487 l 791 823 l 791 672 l 229 421 l 791 168 l 791 17 "},"£":{"x_min":0,"x_max":716.546875,"ha":814,"o":"m 716 38 q 603 -9 658 5 q 502 -24 548 -24 q 398 -10 451 -24 q 239 25 266 25 q 161 12 200 25 q 77 -29 122 0 l 0 113 q 110 211 81 174 q 151 315 151 259 q 117 440 151 365 l 0 440 l 0 515 l 73 515 q 35 610 52 560 q 15 710 15 671 q 119 910 15 831 q 349 984 216 984 q 570 910 480 984 q 693 668 674 826 l 501 668 q 455 791 501 746 q 353 830 414 830 q 256 795 298 830 q 215 705 215 760 q 249 583 215 655 q 283 515 266 548 l 479 515 l 479 440 l 309 440 q 316 394 313 413 q 319 355 319 374 q 287 241 319 291 q 188 135 263 205 q 262 160 225 152 q 332 168 298 168 q 455 151 368 168 q 523 143 500 143 q 588 152 558 143 q 654 189 617 162 l 716 38 "},"t":{"x_min":0,"x_max":412,"ha":511,"o":"m 412 -6 q 349 -8 391 -6 q 287 -11 307 -11 q 137 38 177 -11 q 97 203 97 87 l 97 609 l 0 609 l 0 749 l 97 749 l 97 951 l 297 951 l 297 749 l 412 749 l 412 609 l 297 609 l 297 191 q 315 152 297 162 q 366 143 334 143 q 389 143 378 143 q 412 143 400 143 l 412 -6 "},"¬":{"x_min":0,"x_max":704,"ha":801,"o":"m 704 93 l 551 93 l 551 297 l 0 297 l 0 450 l 704 450 l 704 93 "},"λ":{"x_min":0,"x_max":701.390625,"ha":775,"o":"m 701 0 l 491 0 l 345 444 l 195 0 l 0 0 l 238 697 l 131 1013 l 334 1013 l 701 0 "},"W":{"x_min":0,"x_max":1291.671875,"ha":1399,"o":"m 1291 1013 l 1002 0 l 802 0 l 645 777 l 490 0 l 288 0 l 0 1013 l 215 1013 l 388 298 l 534 1012 l 757 1013 l 904 299 l 1076 1013 l 1291 1013 "},">":{"x_min":36.109375,"x_max":792,"ha":828,"o":"m 792 352 l 36 17 l 36 168 l 594 420 l 36 672 l 36 823 l 792 487 l 792 352 "},"v":{"x_min":0,"x_max":740.28125,"ha":828,"o":"m 740 749 l 473 0 l 266 0 l 0 749 l 222 749 l 373 211 l 529 749 l 740 749 "},"τ":{"x_min":0.28125,"x_max":618.734375,"ha":699,"o":"m 618 593 l 409 593 l 409 0 l 210 0 l 210 593 l 0 593 l 0 749 l 618 749 l 618 593 "},"ξ":{"x_min":0,"x_max":640,"ha":715,"o":"m 640 -14 q 619 -157 640 -84 q 563 -299 599 -230 l 399 -299 q 442 -194 433 -223 q 468 -85 468 -126 q 440 -25 468 -41 q 368 -10 412 -10 q 333 -11 355 -10 q 302 -13 311 -13 q 91 60 179 -13 q 0 259 0 138 q 56 426 0 354 q 201 530 109 493 q 106 594 144 553 q 65 699 65 642 q 94 787 65 747 q 169 856 123 828 l 22 856 l 22 1013 l 597 1013 l 597 856 l 497 857 q 345 840 398 857 q 257 736 257 812 q 366 614 257 642 q 552 602 416 602 l 552 446 l 513 446 q 313 425 379 446 q 199 284 199 389 q 312 162 199 184 q 524 136 418 148 q 640 -14 640 105 "},"&":{"x_min":-1,"x_max":910.109375,"ha":1007,"o":"m 910 -1 l 676 -1 l 607 83 q 291 -47 439 -47 q 50 100 135 -47 q -1 273 -1 190 q 51 431 -1 357 q 218 568 104 505 q 151 661 169 629 q 120 769 120 717 q 201 951 120 885 q 382 1013 276 1013 q 555 957 485 1013 q 635 789 635 894 q 584 644 635 709 q 468 539 548 597 l 615 359 q 664 527 654 440 l 844 527 q 725 223 824 359 l 910 -1 m 461 787 q 436 848 461 826 q 381 870 412 870 q 325 849 349 870 q 301 792 301 829 q 324 719 301 757 q 372 660 335 703 q 430 714 405 680 q 461 787 461 753 m 500 214 l 318 441 q 198 286 198 363 q 225 204 198 248 q 347 135 268 135 q 425 153 388 135 q 500 214 462 172 "},"Λ":{"x_min":0,"x_max":894.453125,"ha":974,"o":"m 894 0 l 666 0 l 447 757 l 225 0 l 0 0 l 344 1013 l 547 1013 l 894 0 "},"I":{"x_min":41,"x_max":249,"ha":365,"o":"m 249 0 l 41 0 l 41 1013 l 249 1013 l 249 0 "},"G":{"x_min":0,"x_max":971,"ha":1057,"o":"m 971 -1 l 829 -1 l 805 118 q 479 -29 670 -29 q 126 133 261 -29 q 0 509 0 286 q 130 884 0 737 q 493 1040 268 1040 q 790 948 659 1040 q 961 698 920 857 l 736 698 q 643 813 709 769 q 500 857 578 857 q 285 746 364 857 q 213 504 213 644 q 285 263 213 361 q 505 154 365 154 q 667 217 598 154 q 761 374 736 280 l 548 374 l 548 548 l 971 548 l 971 -1 "},"ΰ":{"x_min":0,"x_max":655,"ha":767,"o":"m 583 810 l 454 810 l 454 952 l 583 952 l 583 810 m 186 810 l 57 809 l 57 952 l 186 952 l 186 810 m 516 1039 l 315 823 l 216 823 l 338 1039 l 516 1039 m 655 417 q 567 55 655 146 q 326 -25 489 -25 q 59 97 137 -25 q 0 369 0 192 l 0 748 l 200 748 l 201 369 q 218 222 201 269 q 326 142 245 142 q 439 247 410 142 q 455 422 455 304 l 455 748 l 655 748 l 655 417 "},"`":{"x_min":0,"x_max":190,"ha":288,"o":"m 190 654 l 0 654 l 0 830 q 55 970 0 909 q 190 1040 110 1031 l 190 969 q 111 922 134 952 q 88 836 88 892 l 190 836 l 190 654 "},"·":{"x_min":0,"x_max":207,"ha":304,"o":"m 207 528 l 0 528 l 0 735 l 207 735 l 207 528 "},"Υ":{"x_min":-0.21875,"x_max":836.171875,"ha":914,"o":"m 836 1013 l 532 376 l 532 0 l 322 0 l 322 376 l 0 1013 l 208 1013 l 427 576 l 626 1013 l 836 1013 "},"r":{"x_min":0,"x_max":431.9375,"ha":513,"o":"m 431 564 q 269 536 320 564 q 200 395 200 498 l 200 0 l 0 0 l 0 748 l 183 748 l 183 618 q 285 731 224 694 q 431 768 345 768 l 431 564 "},"x":{"x_min":0,"x_max":738.890625,"ha":826,"o":"m 738 0 l 504 0 l 366 238 l 230 0 l 0 0 l 252 382 l 11 749 l 238 749 l 372 522 l 502 749 l 725 749 l 488 384 l 738 0 "},"μ":{"x_min":0,"x_max":647,"ha":754,"o":"m 647 0 l 477 0 l 477 68 q 411 9 448 30 q 330 -11 374 -11 q 261 3 295 -11 q 199 43 226 18 l 199 -278 l 0 -278 l 0 749 l 199 749 l 199 358 q 216 222 199 268 q 322 152 244 152 q 435 240 410 152 q 448 401 448 283 l 448 749 l 647 749 l 647 0 "},"h":{"x_min":0,"x_max":669,"ha":782,"o":"m 669 0 l 469 0 l 469 390 q 449 526 469 472 q 353 607 420 607 q 248 554 295 607 q 201 441 201 501 l 201 0 l 0 0 l 0 1013 l 201 1013 l 201 665 q 303 743 245 715 q 425 772 362 772 q 609 684 542 772 q 669 484 669 605 l 669 0 "},".":{"x_min":0,"x_max":206,"ha":303,"o":"m 206 0 l 0 0 l 0 207 l 206 207 l 206 0 "},"φ":{"x_min":-1,"x_max":921,"ha":990,"o":"m 542 -278 l 367 -278 l 367 -22 q 99 92 200 -22 q -1 376 -1 206 q 72 627 -1 520 q 288 769 151 742 l 288 581 q 222 495 243 550 q 202 378 202 439 q 240 228 202 291 q 367 145 285 157 l 367 776 l 515 776 q 807 667 694 776 q 921 379 921 558 q 815 93 921 209 q 542 -22 709 -22 l 542 -278 m 542 145 q 672 225 625 145 q 713 381 713 291 q 671 536 713 470 q 542 611 624 611 l 542 145 "},";":{"x_min":0,"x_max":208,"ha":306,"o":"m 208 528 l 0 528 l 0 735 l 208 735 l 208 528 m 208 6 q 152 -151 208 -89 q 0 -238 96 -212 l 0 -158 q 87 -100 61 -136 q 113 0 113 -65 l 0 0 l 0 207 l 208 207 l 208 6 "},"f":{"x_min":0,"x_max":424,"ha":525,"o":"m 424 609 l 300 609 l 300 0 l 107 0 l 107 609 l 0 609 l 0 749 l 107 749 q 145 949 107 894 q 328 1019 193 1019 l 424 1015 l 424 855 l 362 855 q 312 841 324 855 q 300 797 300 827 q 300 773 300 786 q 300 749 300 761 l 424 749 l 424 609 "},"“":{"x_min":0,"x_max":468,"ha":567,"o":"m 190 631 l 0 631 l 0 807 q 55 947 0 885 q 190 1017 110 1010 l 190 947 q 88 813 88 921 l 190 813 l 190 631 m 468 631 l 278 631 l 278 807 q 333 947 278 885 q 468 1017 388 1010 l 468 947 q 366 813 366 921 l 468 813 l 468 631 "},"A":{"x_min":0,"x_max":966.671875,"ha":1069,"o":"m 966 0 l 747 0 l 679 208 l 286 208 l 218 0 l 0 0 l 361 1013 l 600 1013 l 966 0 m 623 376 l 480 810 l 340 376 l 623 376 "},"‘":{"x_min":0,"x_max":190,"ha":289,"o":"m 190 631 l 0 631 l 0 807 q 55 947 0 885 q 190 1017 110 1010 l 190 947 q 88 813 88 921 l 190 813 l 190 631 "},"ϊ":{"x_min":-55,"x_max":337,"ha":389,"o":"m 337 810 l 208 810 l 208 952 l 337 952 l 337 810 m 74 810 l -55 810 l -55 952 l 74 952 l 74 810 m 242 0 l 42 0 l 42 748 l 242 748 l 242 0 "},"π":{"x_min":0.5,"x_max":838.890625,"ha":938,"o":"m 838 593 l 750 593 l 750 0 l 549 0 l 549 593 l 287 593 l 287 0 l 88 0 l 88 593 l 0 593 l 0 749 l 838 749 l 838 593 "},"ά":{"x_min":-1,"x_max":722,"ha":835,"o":"m 722 0 l 531 0 l 530 101 q 433 8 491 41 q 304 -25 375 -25 q 72 104 157 -25 q -1 372 -1 216 q 72 643 -1 530 q 308 775 158 775 q 433 744 375 775 q 528 656 491 713 l 528 749 l 722 749 l 722 0 m 361 601 q 233 527 277 601 q 196 375 196 464 q 232 224 196 288 q 358 144 277 144 q 487 217 441 144 q 528 370 528 281 q 489 523 528 457 q 361 601 443 601 m 579 1039 l 377 823 l 279 823 l 401 1039 l 579 1039 "},"O":{"x_min":0,"x_max":994,"ha":1094,"o":"m 497 -29 q 133 127 272 -29 q 0 505 0 277 q 131 883 0 733 q 497 1040 270 1040 q 860 883 721 1040 q 994 505 994 733 q 862 127 994 277 q 497 -29 723 -29 m 497 154 q 710 266 631 154 q 780 506 780 365 q 710 745 780 647 q 497 857 631 857 q 283 747 361 857 q 213 506 213 647 q 282 266 213 365 q 497 154 361 154 "},"n":{"x_min":0,"x_max":669,"ha":782,"o":"m 669 0 l 469 0 l 469 452 q 442 553 469 513 q 352 601 412 601 q 245 553 290 601 q 200 441 200 505 l 200 0 l 0 0 l 0 748 l 194 748 l 194 659 q 289 744 230 713 q 416 775 349 775 q 600 700 531 775 q 669 509 669 626 l 669 0 "},"l":{"x_min":41,"x_max":240,"ha":363,"o":"m 240 0 l 41 0 l 41 1013 l 240 1013 l 240 0 "},"¤":{"x_min":40.265625,"x_max":727.203125,"ha":825,"o":"m 727 792 l 594 659 q 620 552 620 609 q 598 459 620 504 l 725 331 l 620 224 l 491 352 q 382 331 443 331 q 273 352 322 331 l 144 224 l 40 330 l 167 459 q 147 552 147 501 q 172 658 147 608 l 40 794 l 147 898 l 283 759 q 383 776 330 776 q 482 759 434 776 l 620 898 l 727 792 m 383 644 q 308 617 334 644 q 283 551 283 590 q 309 489 283 517 q 381 462 335 462 q 456 488 430 462 q 482 554 482 515 q 455 616 482 588 q 383 644 429 644 "},"κ":{"x_min":0,"x_max":691.84375,"ha":779,"o":"m 691 0 l 479 0 l 284 343 l 196 252 l 196 0 l 0 0 l 0 749 l 196 749 l 196 490 l 440 749 l 677 749 l 416 479 l 691 0 "},"p":{"x_min":0,"x_max":722,"ha":824,"o":"m 415 -26 q 287 4 346 -26 q 192 92 228 34 l 192 -298 l 0 -298 l 0 750 l 192 750 l 192 647 q 289 740 230 706 q 416 775 347 775 q 649 645 566 775 q 722 375 722 534 q 649 106 722 218 q 415 -26 564 -26 m 363 603 q 232 529 278 603 q 192 375 192 465 q 230 222 192 286 q 360 146 276 146 q 487 221 441 146 q 526 371 526 285 q 488 523 526 458 q 363 603 443 603 "},"‡":{"x_min":0,"x_max":809,"ha":894,"o":"m 299 621 l 0 621 l 0 804 l 299 804 l 299 1011 l 509 1011 l 509 804 l 809 804 l 809 621 l 509 621 l 509 387 l 809 387 l 809 205 l 509 205 l 509 0 l 299 0 l 299 205 l 0 205 l 0 387 l 299 387 l 299 621 "},"ψ":{"x_min":0,"x_max":875,"ha":979,"o":"m 522 142 q 657 274 620 163 q 671 352 671 316 l 671 748 l 875 748 l 875 402 q 806 134 875 240 q 525 -22 719 -1 l 525 -278 l 349 -278 l 349 -22 q 65 135 152 -1 q 0 402 0 238 l 0 748 l 204 748 l 204 352 q 231 240 204 295 q 353 142 272 159 l 353 922 l 524 922 l 522 142 "},"η":{"x_min":0,"x_max":669,"ha":779,"o":"m 669 -278 l 469 -278 l 469 390 q 448 526 469 473 q 348 606 417 606 q 244 553 288 606 q 201 441 201 501 l 201 0 l 0 0 l 0 749 l 201 749 l 201 665 q 301 744 244 715 q 423 774 359 774 q 606 685 538 774 q 669 484 669 603 l 669 -278 "}}'),g3="bold",x3=1216,_3=-100,v3="normal",y3={yMin:-333,xMin:-162,yMax:1216,xMax:1681},b3=1e3,M3={postscript_name:"Helvetiker-Bold",version_string:"Version 1.00 2004 initial release",vendor_url:"http://www.magenta.gr",full_font_name:"Helvetiker Bold",font_family_name:"Helvetiker",copyright:"Copyright (c) Magenta ltd, 2004.",description:"",trademark:"",designer:"",designer_url:"",unique_font_identifier:"Magenta ltd:Helvetiker Bold:22-10-104",license_url:"http://www.ellak.gr/fonts/MgOpen/license.html",license_description:`Copyright (c) 2004 by MAGENTA Ltd. All Rights Reserved.\r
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
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL MAGENTA OR PERSONS OR BODIES IN CHARGE OF ADMINISTRATION AND MAINTENANCE OF THE FONT SOFTWARE BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM OTHER DEALINGS IN THE FONT SOFTWARE.`,manufacturer_name:"Magenta ltd",font_sub_family_name:"Bold"},S3=-334,w3="Helvetiker",E3=1549,T3=50,Tl={glyphs:m3,cssFontWeight:g3,ascender:x3,underlinePosition:_3,cssFontStyle:v3,boundingBox:y3,resolution:b3,original_font_information:M3,descender:S3,familyName:w3,lineHeight:E3,underlineThickness:T3},mi={axisX:-19.5,gateZ:48,streetFrontZ:32,streetRearZ:18,passageWidth:11},In={x:-43,z:-25,yaw:Math.PI*.76,scale:.9};function ro(i,t,e=0){const n=i-In.x,s=t-In.z,r=Math.cos(In.yaw),o=Math.sin(In.yaw),a=(r*n-o*s)/In.scale,c=(o*n+r*s)/In.scale;return Math.abs(a)<17+e&&c>-13-e&&c<17+e}const tn=(i,t,e)=>new k(i,t,e),ie={blue:"#0084cb",teal:"#34c9b0",tealDark:"#139f94",red:"#d82428",redDark:"#ad1420",white:"#fffdf1",glass:"#8be4ed",gray:"#adb9b6",stone:"#9aafb9",stoneLight:"#c4d0ca",yellow:"#f5cc39",cream:"#f8e5a8",brown:"#673e23",black:"#202a31",green:"#43c32c"};function A3(){const i=new ae;i.name="Shanghai LEGOLAND entrance",i.position.set(mi.axisX,.55,mi.gateZ);const t=new Qt(i),e=new Map;function n(F){return e.has(F)||e.set(F,new An({color:F,roughness:.38,metalness:0})),e.get(F)}function s(F,q,w,U=0,K=0,ct=0){const Mt=new _e(q,n(w));return Mt.name=F,Mt.position.set(U,K,ct),Mt.castShadow=!0,Mt.receiveShadow=!0,i.add(Mt),Mt}function r(F){const q=new Be;return F.forEach(([w,U],K)=>K?q.lineTo(w,U):q.moveTo(w,U)),q.closePath(),q}function o(F,q,w,U,K,ct,Mt){return s(F,new Qe(r(q),{depth:w,bevelEnabled:!0,bevelSegments:2,steps:1,bevelSize:.045,bevelThickness:.045}),U,K,ct,Mt)}function a(F,q,w,U){return s(F,new Sn(new Te(q),Math.max(32,q.length*6),w,10,!1),U)}function c(F,q,w,U,K,ct){return s(F,new sn(K,20,14),ct,q,w,U)}function l(F){const q=new Ni(F,48),w=q.getIndex(),U=q.getAttribute("normal");for(let K=0;K<w.count;K+=3){const ct=w.getX(K+1);w.setX(K+1,w.getX(K+2)),w.setX(K+2,ct)}for(let K=0;K<U.count;K++)U.setZ(K,-1);return q.rotateX(Math.PI/2),q}const h=new Be;h.moveTo(-31,14),h.bezierCurveTo(-26,7,-24,0,-23,-12),h.lineTo(23,-12),h.bezierCurveTo(24,0,26,7,31,14),h.closePath(),s("Cream entrance forecourt",l(h),"#fff3cc",0,.06,0);const f=new Be;f.moveTo(-8,14),f.bezierCurveTo(-8.5,8,-4,3,-4,-4),f.lineTo(-4,-12),f.lineTo(4,-12),f.lineTo(4,-4),f.bezierCurveTo(4,3,6,10,6,14),f.closePath(),s("Peach approach path",l(f),"#f6cdb4",0,.12,0);const p=t.at(-18,.1,0);p.box(0,0,0,6.2,.32,5.5,ie.gray),p.box(0,.32,-.4,5.9,3.2,4.6,ie.gray);for(const F of[-2.5,2.5])p.box(F,.25,2.45,.68,3.45,1,ie.stoneLight);p.box(0,.34,2.56,3.25,2.96,.18,"#459ba8");for(const F of[-.81,.81])p.box(F,.4,2.72,1.51,2.85,.16,ie.glass),p.box(F-.45,.55,2.82,.13,2.5,.03,"#c3f7f5");p.box(0,.4,2.84,.11,2.86,.1,ie.white),p.box(0,3.36,0,6.75,.42,5.9,ie.cream),p.box(0,3.78,0,6.15,2.3,5.15,ie.white);for(const F of[-2.25,0,2.25])p.box(F,3.84,2.65,.9,2.14,.25,ie.red);for(const F of[-1.65,.25,2.05])p.box(-3.12,3.84,F,.18,2.14,.83,ie.red);p.box(3.12,3.84,0,.18,2.14,5.1,ie.cream),p.box(0,6.08,0,6.85,.48,5.9,ie.blue);for(let F=-2.7;F<=2.7;F+=1.35)for(let q=-2.2;q<=2.2;q+=1.45)p.cylinder(F,6.56,q,.37,.27,ie.blue);const d=t.at(-19.1,6.6,-.5);d.box(0,0,0,2.7,.6,2.4,ie.redDark),d.box(.2,.6,0,1.9,.75,1.9,ie.red),d.box(-.1,1.35,0,1.4,1.15,1.5,ie.redDark),d.box(.18,2.5,0,1.85,.65,1.6,ie.red);for(const[F,q,w]of[[-1,.65,.9],[.55,1.8,.72],[-.5,2.9,.7]])d.cylinder(F,q,w,.42,.28,ie.red);s("Turquoise platform bowl",new Pe(2.45,1.8,1.2,48),ie.teal,-19.1,10.35,-.5),t.cylinder(-19.1,10.85,-.5,2.65,.35,ie.tealDark),t.cylinder(-19.1,11.2,-.5,2.68,.24,ie.teal);for(let F=0;F<9;F++){const q=F/8*Math.PI-Math.PI/2,w=-19.1+Math.sin(q)*2.18,U=-.5+Math.cos(q)*2.18,K=s("Platform window",new Xn(.45,.3,.075),"#267f83",w,10.34,U);K.rotation.y=q}const x=[];for(let F=0;F<=100;F++){const q=F/100,w=.8+q*Math.PI*1.55,U=2.55+q*1.45;x.push(tn(-19.1+Math.sin(w)*U,10.9-q*7.7,-.5+Math.cos(w)*U))}const g=[[-.62,.32],[-.62,-.12],[.62,-.12],[.62,.32],[.48,.32],[.48,0],[-.48,0],[-.48,.32]],m=[],u=[];x.forEach((F,q)=>{const w=tn(F.x+19.1,0,F.z+.5).normalize();for(const[U,K]of g)m.push(F.x+w.x*U,F.y+K,F.z+w.z*U);if(q!==0)for(let U=0;U<g.length;U++){const K=(q-1)*g.length+U,ct=(q-1)*g.length+(U+1)%g.length;u.push(K,ct,ct+g.length,K,ct+g.length,K+g.length)}});const M=new De;M.setAttribute("position",new he(m,3)),M.setIndex(u),M.computeVertexNormals(),s("Spiral slide with open channel",M,ie.teal).material.side=ze;const b=t.at(-19.1,11.44,-.45);for(const F of[-.23,.23])b.box(F,0,0,.38,.75,.54,F<0?ie.red:ie.blue);b.box(0,.75,0,1.02,.94,.62,"#40b940"),b.cylinder(0,1.69,0,.44,.63,"#fbd232"),b.box(0,2.31,-.06,1.03,.18,.8,ie.red),b.box(.14,2.49,-.13,.62,.2,.57,ie.red);for(const F of[-.16,.16])b.box(F,2.03,.425,.1,.12,.04,ie.black);b.beam(tn(.5,1.48,0),tn(.89,1.07,.06),.3,.32,"#40b940"),b.cylinder(.98,1.03,.06,.17,3.08,"#8c683b"),b.box(1.55,3.29,.06,1.2,.66,.09,ie.red),b.box(1.95,3.16,.06,.58,.36,.09,ie.red);const v=t.at(18,.1,.25);v.box(-2.1,0,.35,1.65,.45,2.4,ie.black),v.box(-2.02,.45,0,1.21,2.05,1.8,ie.redDark),v.box(-2.2,2.5,0,1.44,2.7,2.4,ie.red),v.box(-1.9,5.2,-.1,1.9,1.25,2.7,ie.red),v.box(-.25,2.6,.5,4.32,3.45,3.4,ie.redDark),v.box(-.25,2.83,2.25,4.23,3.1,.25,ie.red),o("Left white tooth panel",[[-1.85,2.99],[-.24,2.99],[-.24,5.62],[-1.64,5.62]],.17,ie.white,18,.1,2.64),o("Right white tooth panel",[[.08,2.99],[1.48,2.99],[1.84,5.62],[.2,5.62]],.17,ie.white,18,.1,2.64),v.box(2.24,.35,.23,1.12,2.5,2.5,ie.cream),v.box(5.25,.35,.23,1.08,2.5,2.5,ie.cream),v.box(3.73,2.45,.23,4.12,1.02,2.7,ie.cream),v.box(4.86,.35,-.1,.8,1.6,.5,ie.black),v.box(3.77,3.25,.3,4.2,1.83,2.8,"#238f28");for(let F=0;F<12;F++)v.box(1.85+F*.35,3.25,1.77,.23,1.84,.18,ie.green);o("Brown character face",[[-3.02,6.1],[2.35,6.1],[2.57,7.06],[1.66,7.94],[-2.67,8.2]],3.1,ie.brown,18,.1,-.2),o("Sweeping yellow eyebrow roof",[[-3.75,8.23],[-3.58,8.82],[-2.2,8.9],[.3,8.32],[2.7,7.28],[3.05,6.64],[2.48,6.76],[.25,7.77],[-2.2,8.21]],3.45,ie.yellow,18,.1,-.4);for(const[F,q,w]of[[16.08,7.96,.68],[17.24,7.2,.58]])c("White cartoon eye",F,q,3.11,w,ie.white).scale.z=.48,c("Blue iris",F+.04,q-.04,3.4,w*.5,"#355bc2").scale.z=.42,c("Black pupil",F+.06,q-.04,3.51,w*.26,"#172248").scale.z=.4,c("Eye highlight",F-.045,q+.13,3.57,w*.11,"#ffffff");const I=t.at(20,.1,-2.15);I.box(0,0,0,4.65,9.2,3.6,ie.stone),I.box(0,8.9,0,5.1,.58,3.98,ie.stoneLight);const S=r([[-2.1,9.48],[2.1,9.48],[2.1,12.65],[1.5,13.55],[-1.5,13.55],[-2.1,12.65]]),A=new mr;A.moveTo(-.88,9.76),A.lineTo(-.88,11.25),A.quadraticCurveTo(-.88,12.05,0,12.55),A.quadraticCurveTo(.88,12.05,.88,11.25),A.lineTo(.88,9.76),A.closePath(),S.holes.push(A),s("Castle tower with open arch",new Qe(S,{depth:2.9,bevelEnabled:!1}),ie.stone,20,.1,-3.6);for(const F of[-2.13,2.13])I.box(F,11.65,0,.82,1.12,3.4,ie.stoneLight);I.box(0,13.52,0,4.22,.48,3.6,ie.stoneLight),I.box(0,14,0,2.33,.65,2.4,"#d9654c");const C=s("Blue castle spire",new pn(1.8,3,4),ie.blue,20,16.05,-2.15);C.rotation.y=Math.PI/4;for(let F=0;F<4;F++)I.box(F%2?-.65:.75,5.4+F*1.45,1.82,1.25,.46,.12,F%2?ie.stoneLight:"#859aa6");a("Climbing plant stem",[tn(22.6,4.8,1),tn(21.5,7.25,1.55),tn(19.35,9.2,1.8),tn(19.5,11.4,1.6)],.25,"#49b82e"),a("Flower stem",[tn(19.5,9.15,1.8),tn(18.3,9.7,1.72),tn(17.1,10.75,1.72)],.22,"#3cb326");for(const[F,q,w,U]of[[19.6,10.8,1.6,-.5],[20.2,8.7,1.95,-1],[21.5,7.1,1.8,.7],[23,5.4,1.2,-.7],[24.2,5.7,1.1,.7]]){const K=o("Pointed green leaf",[[0,0],[-.2,.75],[.28,1.57],[.9,1.22],[.75,.45]],.22,"#67d62b",F,q,w);K.rotation.z=U}const _=t.at(16.65,10.33,1.5,-.18);_.box(0,0,0,2.04,1.5,1.54,"#d71527"),_.box(0,1.5,0,1.26,.48,1.2,ie.red),_.box(-1.25,.33,.06,.65,.9,1.12,ie.red),_.box(1.17,.42,.03,.65,.94,1.06,"#b91926"),_.box(-.18,1.98,0,.57,.24,.6,"#ec4255");for(const F of[21.1,22.4,23.7])a("Planter sprout",[tn(F,4.65,.4),tn(F+.3,5.3,.5),tn(F-.35,5.95,.5)],.16,ie.green);for(const[F,q,w]of[[-15.52,2.85,-.7],[-15.05,3.15,.55],[-15.8,3.5,-.15]]){const U=o("Left pillar greenery",[[0,0],[-.36,.58],[0,1.1],[.42,.48]],.17,"#8cd735",F,q,2.98);U.rotation.z=w}t.box(-.2,8.25,-.4,32.7,3.05,1.15,"#ced5bc"),t.box(-.2,11.3,-.4,32.7,.18,1.24,"#e5e6c8");const y=new wl().parse(Tl),N=new El("LEGOLAND",{font:y,size:2.5,depth:.24,curveSegments:6,bevelEnabled:!0,bevelThickness:.025,bevelSize:.022,bevelSegments:2});N.computeBoundingBox();const B=N.boundingBox,H=B.max.x-B.min.x;s("LEGOLAND raised black letters",N,"#111918",-7.7,11.57,.46).scale.set(17.2/H,1,1);const $=Array.from({length:57},(F,q)=>{const w=qn.degToRad(56+q/56*164);return tn(-6.53+Math.cos(w)*3.58,12.48+Math.sin(w)*3.58,.52)});a("Yellow sun arc",$,.13,"#f8d946");for(const[F,q,w,U]of[[-10.62,14.67,-11.35,15.16],[-10.7,12.08,-11.84,12.02],[-10.3,9.85,-11.09,9.33]])a("Sun ray",[tn(F,q,.52),tn(w,U,.52)],.13,"#f8d946");const at=document.createElement("canvas");at.width=1800,at.height=280;const ut=new Ui(at);ut.colorSpace=Xe,ut.anisotropy=8;const nt=new _e(new Wn(18.4,2.86),new Tn({map:ut,transparent:!0,depthWrite:!1,toneMapped:!1}));nt.name="Bilingual Shanghai Resort inscription",nt.position.set(1.05,9.86,.196),i.add(nt);function bt(F,q,w,U){const K=[...q].map(Mt=>F.measureText(Mt).width);let ct=(at.width-K.reduce((Mt,O)=>Mt+O,0)-(q.length-1)*U)/2;[...q].forEach((Mt,O)=>{F.fillText(Mt,ct,w),ct+=K[O]+U})}function Rt(){const F=at.getContext("2d");F.clearRect(0,0,at.width,at.height),F.textBaseline="middle",F.fillStyle="#bf302b",F.font="900 100px Arial, sans-serif",bt(F,"SHANGHAI RESORT",72,19),F.fillStyle="#1c2725",F.font='800 120px "Noto Sans SC", "PingFang SC", sans-serif',bt(F,"上海乐高乐园度假区",207,20),ut.needsUpdate=!0}Rt(),document.fonts.load('800 120px "Noto Sans SC"').then(Rt,()=>{});const z=document.createElement("canvas");z.width=256,z.height=256;const G=z.getContext("2d");G.fillStyle="#fff8dc",G.fillRect(0,0,256,256),G.fillStyle="#df171e",G.fillRect(9,9,238,238),G.font="italic 900 71px Arial, sans-serif",G.textAlign="center",G.textBaseline="middle",G.lineJoin="round",G.strokeStyle="#141414",G.lineWidth=22,G.strokeText("LEGO",128,139,207),G.strokeStyle="#ffd629",G.lineWidth=14,G.strokeText("LEGO",128,139,207),G.strokeStyle="#171717",G.lineWidth=7,G.strokeText("LEGO",128,139,207),G.fillStyle="#ffffff",G.fillText("LEGO",128,139,207);const R=new Ui(z);R.colorSpace=Xe,t.box(5.2,13.94,.4,2.62,2.76,.36,ie.white);const j=new _e(new Wn(2.57,2.7),new Tn({map:R,toneMapped:!1}));return j.name="Red LEGO logo above wordmark",j.position.set(5.2,15.32,.595),i.add(j),t.finish(),i}const Yn=(i,t,e)=>new k(i,t,e),tt={white:"#f3f1ea",mortar:"#d2d9d4",window:"#bdccce",blue:"#1557cb",azure:"#188be0",navy:"#153f78",aqua:"#50ddc9",mint:"#86e8c7",teal:"#3fcdb2",tealDark:"#28989d",lime:"#aff220",green:"#64c825",yellow:"#f4da2d",lemon:"#e9ed93",cream:"#e7dfa0",red:"#da1924",orange:"#eaa122",purple:"#9543cf",lilac:"#c286e5",pink:"#e4bee9",violet:"#662497",black:"#243136",sand:"#fff0cd"};function R3(){const i=new ae;i.name="Brick Street and LEGOLAND Hotel",i.position.y=.55;const t=new Qt(i),e=new Map;function n(w,U,K,ct=0,Mt=0,O=0,E=i){e.has(K)||e.set(K,new An({color:K,roughness:.38}));const V=new _e(U,e.get(K));return V.name=w,V.position.set(ct,Mt,O),V.castShadow=!0,V.receiveShadow=!0,E.add(V),V}function s(w){const U=new Be;return w.forEach(([K,ct],Mt)=>Mt?U.lineTo(K,ct):U.moveTo(K,ct)),U.closePath(),U}function r(w,U,K,ct,Mt,O,E,V=i){return n(w,new Qe(s(U),{depth:K,bevelEnabled:!0,bevelSize:.055,bevelThickness:.055,bevelSegments:2}),ct,Mt,O,E,V)}function o(w,U,K,ct,Mt,O,E,V,W=.42,Y,J){const ht=[Yn(-Mt/2,0,-O/2),Yn(Mt/2,0,-O/2),Yn(Mt/2,0,O/2),Yn(-Mt/2,0,O/2),Yn(-Mt*W/2,E,0),Yn(Mt*W/2,E,0)];[[0,4,5,1],[1,5,2],[2,5,4,3],[3,4,0]].forEach((pt,Bt)=>{const Ot=Bt===2&&Y?[{points:[ht[2],ht[5],Yn(0,E,0),Yn(0,0,O/2)],color:V[2%V.length]},{points:[Yn(0,0,O/2),Yn(0,E,0),ht[4],ht[3]],color:Y}]:[{points:pt.map(P=>ht[P]),color:V[Bt%V.length]}];for(const P of Ot){const T=[];for(let dt=1;dt<P.points.length-1;dt++)for(const wt of[P.points[0],P.points[dt],P.points[dt+1]])T.push(...wt.toArray());const et=new De;et.setAttribute("position",new he(T,3)),et.computeVertexNormals(),n(w,et,P.color,U,K,ct,J?.root)}}),(J?.bricks??t).box(U,K-.28,ct,Mt,.3,O,V[0])}function a(w,U,K,ct,Mt,O,E,V=1.55){w.box(U,K,ct,Mt,.42,O,E);for(let W=-Mt/2+V/2;W<Mt/2;W+=V)for(let Y=-O/2+V/2;Y<O/2;Y+=V)w.cylinder(U+W,K+.42,ct+Y,.38,.22,E)}function c(w,U,K,ct,Mt,O=1.77,E=1.53){w.box(U,K,ct,O,E,.18,Mt),w.box(U,K+E*.4,ct+.12,O*.48,E*.34,.065,Mt===tt.white?tt.mortar:tt.white),w.box(U,K+E*.43,ct+.16,O*.35,E*.23,.04,Mt===tt.white?tt.window:"#d9edf0")}function l(w,U,K,ct,Mt,O,E="#ffffff",V="#ffffff"){const W=document.createElement("canvas");W.width=1024,W.height=192;const Y=new Ui(W);Y.colorSpace=Xe;function J(){const lt=W.getContext("2d");lt.clearRect(0,0,1024,192),lt.fillStyle=V,lt.beginPath(),lt.roundRect(3,3,1018,186,90),lt.fill(),lt.fillStyle=O,lt.beginPath(),lt.roundRect(13,13,998,166,80),lt.fill(),lt.fillStyle=E,lt.font='800 106px "Noto Sans SC", "PingFang SC", sans-serif',lt.textAlign="center",lt.textBaseline="middle",lt.fillText(w,512,100,920),Y.needsUpdate=!0}J(),document.fonts.load('800 106px "Noto Sans SC"').then(J,()=>{});const ht=new xh(new dl({map:Y,transparent:!0,toneMapped:!1,depthWrite:!1,depthTest:!1}));ht.name=w,ht.position.set(U,K,ct),ht.scale.set(Mt,Mt*192/1024,1),ht.renderOrder=3,i.add(ht)}t.box(-1,-.015,26,107,.13,34,tt.sand);const h=t.at(0,0,0),{axisX:f,passageWidth:p,streetFrontZ:d,streetRearZ:x}=mi,g=f-p/2,m=f+p/2,u=(d+x)/2,M=d-x;h.box((-51+g)/2,.13,u,g+51,12.35,M,tt.mortar),h.box((m+4)/2,.13,u,4-m,12.35,M,tt.mortar),h.box(f,4.55,u,p,7.93,M,tt.mortar);for(const w of[g-.1,m+.1])h.box(w,.13,d-.35,.8,4.42,.9,tt.yellow),h.box(w,.13,d-.25,.9,1.05,1.05,tt.black);h.box(f,4.4,d+.13,p+.6,.45,.48,tt.blue),h.box(-23.5,12.42,25,55.3,.4,14.55,tt.white);for(let w=0;w<7;w++)for(let U=0;U<29;U++){const K=-50.15+U*1.86,ct=.35+w*1.68;if(K+.885>g&&K-.885<m&&ct<4.55)continue;let Mt=tt.white;(U===0&&w<6||U===6&&w>1&&w<6||w===3&&U<16||w===1&&U>=7&&U<=14||U===13&&w<5)&&(Mt=tt.blue),(U>=17&&U<=21&&w>=2&&w<=5||U>=26&&w>=1&&w<=5)&&(Mt=tt.mint),(U===9&&w===3||U===18&&w===5)&&(Mt=tt.aqua),c(h,K,ct,32.1,Mt)}const b=h.at(-51.1,0,25,-Math.PI/2);for(let w=0;w<7;w++)for(let U=0;U<7;U++)c(b,-5.58+U*1.86,.35+w*1.68,0,U===2||w===2?tt.blue:tt.white);const v=h.at(-23.5,0,17.88,Math.PI);for(let w=0;w<7;w++)for(let U=0;U<29;U++){const K=-26.65+U*1.86,ct=-23.5-K;ct+.885>g&&ct-.885<m&&w<3||c(v,K,.35+w*1.68,0,w===3?tt.blue:tt.white)}h.box(-42.3,12.85,24.4,16.5,.3,13.1,tt.lime),h.box(-17.5,12.85,24.4,31.9,.3,13.1,tt.lime),h.box(-24.7,12.98,18.4,45.9,.35,.55,tt.navy),h.box(-40,12.98,31.3,22,.34,.55,tt.navy),h.box(-19,12.98,31.3,8.5,.34,.55,tt.navy),o("Broad turquoise rear roof",-31,17.1,23,24,12,3.4,[tt.aqua,tt.teal,tt.teal,tt.tealDark],.22),o("Lower mint and lime roof",-28.5,13.25,28.1,17,9.2,5,[tt.aqua,tt.teal,tt.aqua,tt.lime],.35,tt.lime);for(const[w,U,K]of[[-32,20.5,23],[-29.5,20.5,23],[-30.8,18.25,27.2],[-27.5,18.25,27.2],[-25,18.25,27.2]])h.cylinder(w,U,K,.43,.22,tt.teal);h.box(-32.2,18.7,25.1,2.2,.5,1.8,tt.tealDark),h.box(-32.2,19.2,25.1,1.6,.55,1.25,tt.tealDark),h.box(-32.2,19.75,25.1,.9,.6,.7,tt.tealDark),h.cylinder(-32.2,20.35,25.1,.16,1.1,tt.tealDark);const I=n("Tapered teal corner tower",new Pe(.3,1,7.5,4),tt.tealDark,-47.6,17.05,25.4);I.geometry.rotateY(Math.PI/4),I.scale.set(6.5/Math.SQRT2,1,8.9/Math.SQRT2),h.box(-47.6,13.02,25.4,6.8,.3,9.2,tt.blue),h.cylinder(-48,20.7,25.3,.7,4,tt.blue),h.cylinder(-48,24.7,25.3,1.05,.4,tt.azure),h.box(-50.9,0,29,.5,11.7,5.8,tt.yellow),l("积木街道",-29,10.25,33.4,18.7,"#ef8724");const S=t.at(0,0,0);S.box(17.5,.13,25,27,13.9,14,tt.white),S.box(24,.13,13.5,18,13.9,9,tt.white),S.box(18,14.03,25,28,.4,14.4,tt.cream),S.box(24,14.03,13.5,18.4,.4,9.4,tt.cream);for(let w=0;w<7;w++)for(let U=0;U<14;U++)c(S,5.2+U*1.84,1.45+w*1.69,32.11,tt.white,1.74);const A=S.at(17.5,0,17.88,Math.PI),C=S.at(24,0,8.88,Math.PI),_=S.at(14.88,0,13.5,-Math.PI/2);for(let w=0;w<7;w++){for(let U=0;U<14;U++){const K=-12.3+U*1.84;17.5-K<14.8&&c(A,K,1.45+w*1.69,0,w===3?tt.mint:tt.white,1.74)}for(let U=0;U<9;U++)c(C,-7.36+U*1.84,1.45+w*1.69,0,U<2?tt.lilac:U===5&&w>1&&w<6?tt.mint:tt.white,1.74);for(let U=0;U<5;U++)c(_,-3.48+U*1.74,1.45+w*1.69,0,w===3?tt.mint:tt.white,1.64)}S.box(24,.15,8.8,17.5,1.16,.2,tt.lemon),S.box(24,13.32,8.78,18.1,.42,.25,tt.mint);for(let w=0;w<10;w++)S.box(5.5+w*2.54,.2,32.15,2.45,2.3,.3,[tt.yellow,tt.orange,tt.red,tt.lime,tt.white][w%5]);S.box(17.5,3,32.26,26.9,.55,.4,tt.mint);const y=[[20.3,4.95,4.8,7.1,tt.red],[26.2,4.95,2.2,7.1,tt.lilac],[29,6.8,1.8,5.15,tt.purple]];for(const[w,U,K,ct,Mt]of y){S.box(w,U,32.35,K+.45,ct+.4,.35,tt.white),S.box(w,U+.2,32.57,K,ct,.2,Mt);for(let O=0;O<4;O++)S.box(w+(O%2?-.5:.45)*K/3,U+.6+O*1.6,32.7,K*.57,.84,.12,O===1?tt.yellow:"#d3cddd"),S.box(w+K*.28,U+.77+O*1.6,32.8,K*.18,.45,.08,Mt===tt.red?"#9c2226":tt.lemon)}S.box(7.2,2.85,32.48,5.75,11.1,.44,tt.white);for(let w=0;w<12;w++)S.box(7.2,3+w*.88,32.74,5.75,.37,.18,tt.black);for(const w of[4.1,10.3])S.box(w,3,32.76,.49,11,.35,tt.lemon);for(let w=0;w<9;w++)S.box(7.2,3.15+w*1.15,33.05,1.6,1.14,.68,w%2?tt.red:tt.yellow);S.box(3.8,5.9,31.8,2.2,9.1,2.2,tt.lemon),S.box(3.8,15,31.8,2.45,2,2.4,tt.yellow),n("Lime hotel roof crayon",new pn(1.18,4.7,12),tt.green,3.8,19.35,31.8),S.cylinder(3.8,17.05,31.8,1.18,.3,tt.lime),r("Cream folded hotel roof",[[-4.5,0],[4.5,0],[3,2.35],[-3.5,2.6]],6.8,tt.lemon,6,14.45,20.7);for(const w of[3.6,6.2])S.cylinder(w,17.02,23.8,.55,.24,tt.cream);const N=[tt.yellow,tt.orange,tt.red,tt.yellow,tt.red,tt.orange,tt.red,tt.yellow];for(let w=0;w<N.length;w++){const U=2.9+w*2.08;S.box(13.8,U,30.7,5.5,2.04,5.9,N[w]);for(const K of[12.45,15.05]){const ct=n("Tower face stud",new Pe(.42,.42,.12,16),N[w],K,U+1.05,33.72);ct.rotation.x=Math.PI/2}}S.box(13.8,19.54,30.7,5.5,3.4,5.9,tt.orange),o("Golden studded hotel tower cap",13.8,22.9,29.2,10.6,9.2,2.9,[tt.yellow,"#d49722",tt.orange,"#f1b82c"],.48);for(const w of[12.2,15.4])S.cylinder(w,25.78,29.2,.62,.26,w<14?tt.orange:tt.yellow);S.box(13.8,.14,33,7.2,.38,6.2,tt.orange),S.box(13.8,.54,32.3,4.8,2.25,.5,"#245a24"),S.box(13.8,2.78,33.8,7.4,.44,3.5,tt.green);for(const w of[10.8,16.8])for(let U=0;U<6;U++)S.box(w,.4+U*.38,35,.24,.38,.27,U%2?tt.red:tt.yellow);for(const[w,U,K,ct]of[[20,4.3,tt.orange,2.3],[23.4,2.5,tt.yellow,2.8],[25.65,2,tt.lime,2.8],[28.35,3.4,tt.red,2.7]])r("Color block on hotel roof",[[-U/2,0],[U/2,0],[U/2,ct*.55],[U*.16,ct],[-U/2,ct]],5.3,K,w,14.45,27.3),S.cylinder(w-.3,14.45+ct,29.3,.48,.22,K);for(let w=0;w<6;w++)S.box(32.4,2.9+w*2.63,31.75,4.5,2.6,4.1,[tt.purple,tt.lilac,tt.pink,tt.lilac,tt.pink,tt.lilac][w]);a(S,32.4,18.7,31.75,3.25,3.4,tt.aqua),S.box(32.4,17.8,31.75,3.25,.9,3.4,tt.aqua);const B=new ae;B.name="Diagonal purple hotel wing",B.position.set(32.4,0,31.75),B.rotation.y=-Math.PI*35/180,i.add(B);const H=new Qt(B),st={root:B,bricks:H},$=38;H.box(-5.5,-.015,-18,20,.13,45,tt.sand),H.box(-5.5,.13,-$/2,10.2,2.97,$,tt.navy),H.box(-5.5,3.1,-$/2,11,13.5,$,tt.white),H.box(-5.5,3.13,-$/2,11.5,.62,$+.5,tt.blue),H.box(-5.5,16.58,-$/2,11.5,.35,$+.5,tt.cream);const at=H.at(.08,0,-$/2,Math.PI/2);for(let w=0;w<7;w++)for(let U=0;U<21;U++){let K=tt.white;(U>=3&&U<=6||U>=12&&U<=15)&&(K=tt.pink),(U===0||U===10||U===20)&&w<4&&(K=tt.purple),(U===9||U===19)&&w>1&&w<6&&(K=U===19?tt.red:tt.blue),c(at,-18.1+U*1.81,4.1+w*1.7,0,K,1.72,1.57)}for(let w=0;w<7;w++){const U=-1.2-w*5.9;H.box(.28,.15,U,2.1,4.65,2.15,w%2?tt.purple:tt.violet),H.box(-.02,4.8,U,1.55,1.1,2.15,tt.lilac),w<6&&H.box(-.1,.5,U-2.9,.36,2.15,3.4,[tt.orange,tt.blue,tt.white,tt.red][w%4])}const ut=H.at(-11.08,0,-$/2,-Math.PI/2);for(let w=0;w<5;w++)for(let U=0;U<21;U++)c(ut,-18.1+U*1.81,6.7+w*1.8,0,U%5===0?tt.lilac:tt.white);const nt=H.at(-5.5,0,-$-.11,Math.PI),bt=H.at(-5.5,0,.11);for(let w=0;w<7;w++)for(let U=0;U<6;U++)c(nt,-4.55+U*1.82,4.1+w*1.7,0,U===0||U===5?tt.lilac:tt.white),c(bt,-4.55+U*1.82,4.1+w*1.7,0,tt.lilac);for(let w=0;w<6;w++){const U=-3.4-w*6.25;o("Lilac folded roof block",-2.6,16.95,U,5.8,6,w%2?3.9:2.7,[tt.pink,tt.purple,tt.lilac,tt.pink],.6,void 0,st),H.cylinder(-2.6,16.95+(w%2?3.9:2.7),U,.57,.23,tt.lilac),r("Inside purple roof parapet",[[-1.6,0],[1.6,0],[1.6,1.65],[.8,2.8],[-1.6,2.8]],2.6,w%2?tt.purple:tt.pink,-9.4,16.95,U-1.4,B)}n("Red roof crayon",new Pe(.85,2.9,7.5,6),tt.red,27.8,18.2,20.4),n("Blue roof crayon",new Pe(.85,3.1,6.8,4),"#243ede",-2.6,23,-33.5,B).rotation.y=Math.PI/4,r("Tall pink roof finial",[[-2.3,0],[2.3,0],[1.25,5.6],[-.6,6.6]],3.2,tt.lilac,-9.2,19.1,-37.5,B),H.cylinder(-9.2,25.7,-35.9,.36,2.2,tt.yellow);const Rt=n("Yellow curled roof ornament",new ei(.8,.3,10,24,Math.PI*1.7),tt.yellow,-8.92,28.02,-35.9,B);Rt.rotation.z=-.45,H.finish();const z=S.at(6.8,17.15,23.4,0,.85);for(const w of[-.32,.32])z.box(w,0,0,.54,1.25,.7,"#bd771c");z.box(0,1.25,0,1.35,1.5,.9,"#ce891e"),z.cylinder(0,2.75,0,.52,.85,"#ca8120"),z.cylinder(0,3.6,0,.3,.18,tt.orange);for(const w of[-.9,.9])z.box(w,1.3,0,.42,1.35,.58,"#bd771c");l("乐高乐园酒店",15,22.15,35,21.5,"#f3d431","#151f1e","#344931");const G=t.at(-38,0,39.4);G.box(0,.14,0,12.9,.3,6.65,tt.lemon),G.box(0,.44,0,11.8,4.5,5.6,tt.mint);for(const w of[-5.65,5.65])G.box(w,.44,2.9,.65,4.5,.65,tt.lime);G.box(0,.44,2.86,2.8,3.15,.18,"#3e634c"),G.box(0,3.6,3,3.2,.65,.25,tt.yellow);for(const w of[-3.65,3.65])G.box(w,1.35,2.95,2.2,2.2,.25,tt.yellow),G.box(w,1.58,3.12,1.62,1.74,.14,w<0?tt.azure:tt.aqua),G.box(w,1.58,3.24,.18,1.74,.09,tt.white);a(G,0,4.97,0,13.6,7.2,tt.blue,1.1),G.box(0,4.35,3.35,14.1,.32,1.4,tt.azure);for(let w=0;w<16;w++)G.box(-6.5+w*.85,4.63,3.63,.1,.55,.07,tt.aqua);a(G,-3,5.39,-.7,2.7,3.7,tt.red),G.box(-3,5.81,-.7,2.7,1.55,3.7,tt.red),a(G,-3,7.36,-.7,2.7,3.7,tt.red),G.box(.65,5.4,-1.15,2.8,2.5,2.6,tt.lime),G.cylinder(.65,7.9,-1.15,.65,.3,tt.lime),a(G,3.1,5.4,1.25,3.5,1.8,tt.red,1.1);for(const[w,U,K]of[[-7.2,tt.lilac,tt.purple],[-1.1,tt.aqua,tt.mint]]){const ct=t.at(w,.13,37.9);ct.box(0,0,0,5.4,3.9,4.6,U),ct.box(0,.2,2.38,3.75,2.45,.16,tt.white),ct.box(0,.5,2.51,3.12,1.85,.12,"#607b96"),ct.box(0,.5,2.64,.22,1.85,.08,U),ct.box(0,1.05,2.67,3.45,.2,.52,K),a(ct,0,3.9,0,6,5.1,K,1.15);for(let Mt=0;Mt<6;Mt++)ct.box(-2.5+Mt,3.23,2.78,.93,.6,.38,Mt%2?tt.white:U)}const R=t.at(30.8,.13,40.6),j=[tt.blue,tt.mint,tt.yellow,tt.black,tt.red,tt.orange,tt.aqua];for(const w of[-1.5,1.5])for(let U=0;U<j.length;U++)R.box(w,U*.62,0,1.25,.62,1.8,j[U]);R.box(0,4.34,0,5.15,1.25,2.4,tt.blue),R.box(0,4.64,1.24,1.7,1.28,.16,tt.black),R.box(0,4.83,1.34,.99,.87,.1,tt.white);const F=n("Pavilion gateway eye",new Pe(.27,.27,.08,20),tt.black,30.8,5.38,42.02);F.rotation.x=Math.PI/2,n("Rounded red pavilion rim",new Ii(9.3,.68,7.5,4,.75),tt.red,30.8,6.04,40.6),n("Green pavilion terrace",new Ii(8.1,.32,6.3,4,.6),tt.green,30.8,6.53,40.6),R.box(0,6.74,0,3.9,.23,3.8,tt.white);for(const w of[-1.45,1.45])for(const U of[-1.2,1.2])R.box(w,6.97,U,.23,1.75,.23,tt.yellow);o("Blue miniature pavilion roof",30.8,8.84,40.6,5.5,4.7,2.3,[tt.blue,tt.azure,tt.blue,tt.azure],.1);for(const w of[28.45,33.15])t.box(w,8.65,42.6,.27,.65,.28,tt.white),t.box(w,9.3,42.6,.55,.24,.3,tt.white);R.cylinder(0,11.14,0,.2,.5,tt.yellow);function q(w,U,K=1){t.at(w,.14,U,0,K).cylinder(0,0,0,.25,2.2,"#87a64a"),n("Street tree crown",new ii(1.9*K,1),"#79cb36",w,3.35*K,U).scale.set(.8,1.25,.85)}for(const[w,U,K]of[[8.7,40,.8],[12.2,42.3,.8],[39.8,41.5,.95],[47,24,.85],[-51.7,37.2,1.1],[10,16,1.1]])q(w,U,K);for(const[w,U]of[[-51.5,25],[43,28],[53,12]]){t.box(w,.14,U,2.2,.45,6.7,tt.green);for(const K of[-2.2,0,2.2])n("Low courtyard shrub",new ii(1.05,1),tt.lime,w,1.3,U+K)}return t.finish(),i}const Ti=(i,t,e)=>new k(i,t,e),zh=-200;function C3(){const i=new ae;i.name="Outer park attractions",i.position.z=zh;const t=new Qt(i),e=[];function n(u,M,b,v,I){const S=document.createElement("canvas");S.width=512,S.height=100;const A=S.getContext("2d");A.fillStyle="#ffffff",A.beginPath(),A.roundRect(2,2,508,94,18),A.fill(),A.fillStyle=I,A.beginPath(),A.roundRect(8,8,496,82,12),A.fill(),A.fillStyle="#ffffff",A.font='700 38px "Noto Sans SC", Arial',A.textAlign="center",A.textBaseline="middle",A.fillText(u,256,50);const C=new Ui(S);C.colorSpace=Xe;const _=new xh(new dl({map:C,transparent:!0,depthWrite:!1,toneMapped:!1}));_.position.set(M,b,v),_.scale.set(13,2.54,1),i.add(_)}function s(u,M,b,v,I){u.cylinder(M,b,v,.16,4.2,At.white),u.box(M+1.3,b+2.4,v,2.7,1.65,.16,I)}const r=t.at(54,.55,-32);r.brick(0,0,0,13,12,At.stone,.8);const o=r.at(0,.8,-2);o.building(7,6,5,[At.stone,At.gray,At.stone,At.stone,At.gray]),o.roof(8,7,12,At.purple);for(const u of[-9,9])for(const M of[-8,8]){const b=r.at(u,.8,M);b.building(3,3,6,[At.stone,At.gray,At.stone]),b.brick(0,14.4,0,4,4,At.white,.8),b.roof(5,5,15.2,At.purple),s(b,0,18,0,At.yellow),b.box(0,8,3,1.3,3.1,.15,At.navy)}r.wall(-5,.8,9,2,3,[At.gray,At.stone]),r.wall(5,.8,9,2,3,[At.gray,At.stone]),r.wall(0,8,9,7,1,[At.stone]);for(const u of[-6,-2,2,6])r.brick(u,10.4,9,1,1,At.stone,1.6);r.brick(0,.8,12,3,3,At.brown,.4,!1),n("积木城堡",54,25,-32,At.purple);const a=-51,c=-30,l=13,h=t.at(a,.55,c);h.brick(0,0,0,10,6,At.yellow,.8);for(const u of[-2,2])h.beam(Ti(-8,.8,u),Ti(0,17,u),1.5,1.5,At.blue),h.beam(Ti(8,.8,u),Ti(0,17,u),1.5,1.5,At.blue);const f=new ae;f.position.set(a,17.55,c+2.6),i.add(f);const p=new Qt(f);for(let u=0;u<24;u++){const M=u/24*Math.PI*2,b=(u+1)/24*Math.PI*2;p.beam(Ti(Math.sin(M)*l,Math.cos(M)*l,0),Ti(Math.sin(b)*l,Math.cos(b)*l,0),.8,1.15,At.red)}const d=[];for(let u=0;u<8;u++){const M=u/8*Math.PI*2,b=Ti(Math.sin(M)*l,Math.cos(M)*l,0);p.beam(Ti(0,0,0),b,.55,.65,At.white);const v=new ae;v.position.copy(b),f.add(v),d.push(v);const I=new Qt(v),S=[At.yellow,At.azure,At.red,At.orange][u%4];I.brick(0,-2,0,2,2,S,1.1),I.box(0,-1,-1.5,3.8,1.4,.6,S);for(const A of[-1.65,1.65])I.box(A,-1,0,.4,2.6,.4,At.white);I.brick(0,1.5,0,2,2,S,.65),I.finish()}p.brick(0,-.8,.8,2,1,At.yellow,1.6),p.finish(),e.push(u=>{f.rotation.z=u*9e-5,d.forEach(M=>{M.rotation.z=-f.rotation.z})}),n("欢乐摩天轮",a,34,c,At.red);const x=t.at(24,.55,-32);x.brick(0,0,0,14,11,At.white,.8);for(let u=-11;u<=11;u+=2)for(let M=-8;M<=8;M+=2)x.brick(u,.8,M,1,1,(u+M)%6?At.water:At.azure,.4,!1);for(let u=-12;u<=12;u+=4)for(const M of[-10,10])x.brick(u,.8,M,2,1,At.yellow,.8);for(let u=-8;u<=8;u+=4)for(const M of[-13,13])x.brick(M,.8,u,1,2,At.yellow,.8);const g=x.at(-5,1.2,-3);for(const u of[-2,2])for(const M of[-2,2])for(let b=0;b<4;b++)g.brick(u,b*Ds,M,1,1,b%2?At.red:At.yellow);g.brick(0,9.6,0,4,4,At.blue,.8),g.roof(5,5,10.4,At.red);for(let u=0;u<8;u++){const M=10.2-u*1.1,b=1+u*1.35;x.brick(-5,M,b-3,2,1,At.azure,.55,!1),x.brick(-7.2,M,b-3,1,1,At.yellow,.9),x.brick(-2.8,M,b-3,1,1,At.yellow,.9)}for(const[u,M]of[[7,-5],[7,5]])x.brick(u,1.2,M,2,3,At.red,.5),x.brick(u,1.7,M-1,2,1,At.white,.8);n("水上乐园",24,19,-32,At.azure);const m=t.at(78,.55,-8);m.brick(0,0,0,10,9,At.sand,.8),m.at(0,.8,0).building(7,6,4,[At.sand,At.brown,At.sand,At.sand]),m.roof(8,7,10.4,At.green);for(const u of[-7,7]){const M=m.at(u,.8,-5);M.building(2,3,5,[At.orange,At.sand]),M.roof(4,4,12,At.red)}return m.box(0,.8,6.1,3.5,5.8,.2,At.brown),n("冒险岛",78,19,-8,At.forest),t.finish(),{world:i,update:u=>e.forEach(M=>M(u))}}const di=(i,t,e)=>new k(i,t,e),ft={cream:"#fff0ce",white:"#f4f3de",teal:"#299e91",green:"#52b85a",grass:"#93ce4b",lime:"#bbdb46",yellow:"#fbd851",blue:"#208ec5",navy:"#246aa3",purple:"#8053af",violet:"#65418a",lilac:"#b9a0d8",pink:"#dc7cbe",blush:"#efbeda",red:"#ed514d",aqua:"#91dcd5"},Al={center:[-7,4,-19],theater:[In.x,5,In.z],carousel:[22,7,-20]};function P3(){const i=new ae;i.name="Bricktopia rear plaza",i.position.y=.55;const t=new Qt(i),e=new Map,n=new wl().parse(Tl);function s(z,G,R,j=0,F=0,q=0,w=i){e.has(R)||e.set(R,new An({color:R,roughness:.43}));const U=new _e(G,e.get(R));return U.name=z,U.position.set(j,F,q),U.castShadow=!0,U.receiveShadow=!0,w.add(U),U}function r(z){const G=new Be;return z.forEach(([R,j],F)=>F?G.lineTo(R,-j):G.moveTo(R,-j)),G.closePath(),G}function o(z,G,R,j,F,q=i){const w=new Qe(r(G),{depth:j,bevelEnabled:!1});return w.rotateX(-Math.PI/2),s(z,w,F,0,R,0,q)}function a(z,G,R,j,F,q,w=i){const U=s(z,new Ni(G,48),R,j,F,q,w);return U.rotation.x=-Math.PI/2,U}function c(z,G,R,j,F,q,w){const U=new El(z,{font:n,size:2,depth:.22,curveSegments:3,bevelEnabled:!0,bevelThickness:.025,bevelSize:.025,bevelSegments:1});U.computeBoundingBox();const K=U.boundingBox.max.x-U.boundingBox.min.x;U.translate(-K/2,0,0);const ct=s(`${z} raised lettering`,U,R,j,F,q,w);ct.scale.x=G/K}function l(z,G,R,j,F,q=0,w=!1){const U=z.at(G,R,j,q,.38);for(const K of[-.35,.35])U.box(K,0,w?.5:0,.58,w?.65:1.2,w?1.4:.7,ft.navy),U.box(K,0,.4,.58,.25,.8,ft.navy);U.box(0,w?.65:1.2,0,1.4,1.25,.85,F),U.cylinder(0,w?1.9:2.45,0,.51,.83,ft.yellow),U.cylinder(0,w?2.73:3.28,0,.28,.17,ft.yellow);for(const K of[-.9,.9])U.box(K,w?.75:1.3,.12,.38,1.05,.48,F)}function h(z,G,R=1,j=!1){if(t.at(z,.2,G,0,R).cylinder(0,0,0,.25,2.6,"#a49652"),j)for(let q=0;q<3;q++)s("Tapered garden tree",new pn((1.7-q*.35)*R,3.3*R,7),q%2?ft.green:"#61b350",z,(3.2+q*1.05)*R,G);else s("Rounded garden tree",new ii(1.95*R,1),"#75bb46",z,3.8*R,G).scale.set(.95,1.3,.9),s("Upper foliage",new ii(1.25*R,1),"#83c747",z+.4*R,5.1*R,G-.25)}function f(z,G,R=1){t.cylinder(z,.2,G,.2*R,4.4*R,"#a5a267");for(let j=0;j<7;j++){const F=j*Math.PI*2/7,q=[di(z,4.6*R,G),di(z+Math.sin(F)*1.4*R,5.4*R,G+Math.cos(F)*1.4*R),di(z+Math.sin(F)*2.6*R,4.2*R,G+Math.cos(F)*2.6*R)],w=s("Palm frond",new Sn(new Te(q),8,.22*R,4,!1),"#63b675");w.castShadow=!1}}function p(z,G,R,j=!1){const F=t.at(z,.16,G,R);for(const q of[-3.6,3.6])for(const w of[-1.1,1.1])F.box(q,0,w,.16,2.85,.16,ft.white);F.box(0,2.85,0,8,.17,3,ft.white);for(let q=0;q<4;q++)F.box(-2.94+q*1.96,3.02,0,1.85,.11,2.7,j?q%2?ft.navy:"#7faecf":[ft.aqua,ft.blush,ft.lilac,ft.white][q]);F.box(0,.25,-.6,6.8,.55,.7,j?ft.navy:ft.lilac)}o("Rear pedestrian plaza",[[-68,-49],[-36,-68],[30,-72],[62,-59],[67,-17],[58,5],[34,10],[16,8],[-20,18],[-28,5],[-59,6]],-.02,.14,ft.cream);const d=[ft.aqua,"#d9eb9b",ft.blush,"#c8dfdd","#eae6af"];for(let z=0;z<34;z++)for(let G=0;G<24;G++){const R=-64+z*3.7,j=-66+G*3.4;(z*13+G*7)%11>2||R>60||j>-5&&R<-27||t.box(R,.125,j,1.15,.035,1.1,d[(z+G)%d.length])}const x=new ae;x.name="Open theatre",x.position.set(In.x,0,In.z),x.rotation.y=In.yaw,x.scale.setScalar(In.scale),i.add(x);const g=new Qt(x),m=[[-17,-13],[17,-13],[17,7],[11,14],[-11,14],[-17,7]];o("Theatre foundation",m,.13,.55,ft.lilac,x),o("Purple auditorium floor",m.map(([z,G])=>[z*.95,G*.95]),.68,.18,"#b9a2d0",x),g.box(0,.68,-12.65,34,10.8,.8,ft.teal),g.box(0,1.3,-12.16,31.5,9.7,.15,"#e3ded0"),g.box(0,.8,-13.09,33.2,8.1,.12,ft.violet);for(let z=0;z<5;z++)for(let G=0;G<18;G++)(z*7+G*3)%5>1||g.box(-15.5+G*1.82,1.1+z*1.5,-13.17,1.05,.4,.06,(z+G)%4?ft.lilac:ft.pink);for(const z of[-16.65,16.65])g.box(z,.68,-3,.8,9.4,19.5,ft.teal),g.box(z-Math.sign(z)*.46,1.3,-3,.16,8.5,18.8,"#e5decf"),g.box(z,10.08,-3,1,.25,20,ft.aqua);g.box(0,11.48,-12.65,34.4,.3,1.1,ft.aqua);for(const z of[-1,1]){const G=g.at(z*13.85,.68,10.2,Math.atan2(-7,-z*5.7));G.box(0,0,0,9.05,7.8,.8,ft.teal),G.box(0,7.8,0,9.15,.3,1,ft.aqua)}for(const z of[-1,1]){const G=g.at(z*17.09,0,-3,z*Math.PI/2);G.box(0,.72,0,19.3,5.8,.12,z<0?ft.violet:ft.teal);for(let R=0;R<4;R++)for(let j=0;j<12;j++){const F=(j+R*2)%8<4?ft.purple:ft.teal;G.box(-8.8+j*1.58,.8+R*1.36,.09,1.56,1.34,.08,F),(j*7+R*3)%5<2&&G.box(-8.8+j*1.58,1.12+R*1.36,.15,.95,.38,.06,j%3?ft.lilac:ft.yellow)}}for(const z of[-7.7,7.7])g.box(z,.68,13.65,6.6,6.5,.8,ft.teal);g.box(0,5,13.65,22,2.2,.8,ft.teal);const u=new Be;u.moveTo(-8,5),u.lineTo(8,5),u.lineTo(8,0),u.absarc(0,0,8,0,Math.PI,!0),u.closePath();const M=s("Semicircular purple stage",new Qe(u,{depth:.6,bevelEnabled:!1}),ft.purple,0,1.2,-6,x);M.rotation.x=-Math.PI/2,g.box(0,1.8,-10.8,17.2,8.6,.3,ft.lilac);for(const z of[-8.1,8.1])g.box(z,1.8,-10.55,2.1,8.6,.3,ft.purple);for(const z of[-5.5,0,5.5]){g.box(z,9.9,-9.9,.7,.38,.9,ft.violet);const G=new _e(new pn(2.1,7.6,24,1,!0),new Tn({color:"#fff4c3",transparent:!0,opacity:.14,depthWrite:!1,side:ze}));G.name="Theatre spotlight",G.position.set(z,5.85,-6.8),G.rotation.x=-.29,x.add(G);const R=s("Stage light pool",new $i(2.05,32),"#dcd0b9",z,1.815,-5.8,x);R.rotation.x=-Math.PI/2}for(let z=0;z<5;z++){const G=.86+z*1.03,R=4+z*1.65;g.box(0,.86,R,19.5,z*1.03+.75,1.65,"#ddd9cc");for(const j of[-5.5,5.5])g.box(j,G+.75,R,8.3,.24,1,ft.yellow),g.box(j,G+.99,R+.4,8.3,.55,.14,"#f2cb51");for(const j of[-1,1]){const F=j*(9.7+z*1.35);g.box(F,.86,-3.3,1.35,z*1.1+.75,13,"#ddd9cc")}}for(const z of[-1,1])for(let G=0;G<5;G++){const R=z*(9.7+G*1.35),j=1.61+G*1.1;g.box(R,j,-3.3,.95,.24,12.8,ft.yellow),g.box(R+z*.44,j+.24,-3.3,.14,.55,12.8,"#f2cb51")}for(let z=0;z<17;z++){const G=z%5,R=z%2?-1:1;z<9?l(g,R*(3.3+z%3*2.1),1.85+G*1.03,4+G*1.65,[ft.red,ft.blue,ft.white][z%3],Math.PI,!0):l(g,R*(9.7+G*1.35),1.85+G*1.1,-7+z%4*3,[ft.pink,ft.white,ft.blue][z%3],-R*Math.PI/2,!0)}for(let z=0;z<25;z++){const G=-10+z%11*1.9,R=1.2+Math.floor(z/11)*1.4;Math.abs(G)<3.6||g.box(G,R,14.1,1.6,.65,.1,[ft.purple,ft.lilac,ft.yellow][z%3])}g.box(0,6.45,14.7,20.5,.28,3.2,ft.white),g.box(0,6.73,14.7,19.8,.22,2.65,ft.aqua),g.box(0,7.1,13.8,21.7,3.15,.45,ft.purple),g.box(0,10.25,13.8,22,.3,.75,ft.aqua),c("THEATER",18,ft.white,0,7.65,14.1,x);const b=new ae;b.name="Theatre auditorium-facing sign",b.position.set(0,7.65,13.5),b.rotation.y=Math.PI,x.add(b),c("THEATER",18,ft.white,0,0,0,b);for(const z of[-9.8,9.8])g.box(z,.68,15.1,.22,5.8,.22,ft.purple);g.finish();const v=new ae;v.name="Rotating Brick Party",v.position.set(22,0,-20),i.add(v);const I=new Qt(v);s("Carousel lawn island",new Pe(16.3,16.8,.25,64),ft.grass,0,.2,0,v),s("Carousel cream perimeter walk",new xo(14.4,15.35,64),ft.cream,0,.34,0,v).rotation.x=-Math.PI/2;const S=Array.from({length:8},(z,G)=>[Math.sin(G*Math.PI/4+Math.PI/8)*13.6,Math.cos(G*Math.PI/4+Math.PI/8)*13.6]);o("Lime carousel podium",S,.35,3.2,"#c0d66d",v),o("Carousel podium cornice",S.map(([z,G])=>[z*1.05,G*1.05]),3.55,.7,ft.lime,v);for(let z=0;z<8;z++){const G=z*Math.PI/4,R=I.at(Math.sin(G)*12.5,.4,Math.cos(G)*12.5,G);for(let j=0;j<5;j++)R.box(0,j*.57,0,.8,.55,.45,[ft.blue,ft.aqua,ft.pink,ft.yellow,ft.white][j]);for(const j of[-2.6,2.6])R.box(j,.5,.04,1.55,1.75,.16,"#d7e4ba")}for(let z=0;z<7;z++)I.box(0,.17+z*.59,15-z*.54,5.4,.59,1.1,z%2?ft.lime:"#d3e780");s("Raised carousel deck",new Pe(9.8,10,.3,64),ft.yellow,0,4.43,0,v),s("Carousel blue rim",new ei(9.6,.17,8,80),ft.blue,0,4.65,0,v).rotation.x=Math.PI/2,I.cylinder(0,4.58,0,1.15,8.1,ft.white);for(let z=0;z<9;z++)I.cylinder(0,4.65+z*.83,0,1.19,.38,z%2?ft.yellow:ft.blue);for(let z=0;z<12;z++){const G=z*Math.PI/6,R=Math.sin(G)*9.2,j=Math.cos(G)*9.2;if(I.cylinder(R,4.58,j,.16,7.25,ft.navy),I.cylinder(R,4.58,j,.26,.45,ft.yellow),I.cylinder(R,11.35,j,.26,.45,ft.yellow),z===0||z===11)continue;for(let q=0;q<5;q++){const w=G+q/5*Math.PI/6;I.cylinder(Math.sin(w)*9.55,4.6,Math.cos(w)*9.55,.055,1.5,ft.blue)}const F=G+Math.PI/6;I.beam(di(Math.sin(G)*9.55,6.1,Math.cos(G)*9.55),di(Math.sin(F)*9.55,6.1,Math.cos(F)*9.55),.12,.12,ft.yellow)}for(let z=0;z<16;z++){const G=z*Math.PI/8,R=(z+1)*Math.PI/8,j=[0,17.05,0,Math.sin(G)*10.45,12.15,Math.cos(G)*10.45,Math.sin(R)*10.45,12.15,Math.cos(R)*10.45],F=new De;F.setAttribute("position",new he(j,3)),F.computeVertexNormals();const q=s("Blue and yellow carousel canopy",F,z%2?ft.yellow:ft.blue,0,0,0,v);q.material.side=ze}for(const[z,G,R]of[[12.1,10.4,ft.navy],[11.85,10.3,ft.aqua],[11.62,10.1,ft.yellow]])s("Carousel canopy rim",new ei(G,.14,8,80),R,0,z,0,v).rotation.x=Math.PI/2;for(let z=0;z<32;z++){const G=z*Math.PI/16;s("Canopy scalloped valance",new sn(.36,10,6),z%2?ft.yellow:ft.blue,Math.sin(G)*10.25,11.62,Math.cos(G)*10.25,v).scale.set(1,.75,.5)}I.cylinder(0,17.05,0,.4,.45,ft.yellow),I.cylinder(0,17.5,0,.1,2,ft.white);const A=new Be;A.moveTo(0,0),A.lineTo(1.8,-.2),A.lineTo(1.35,-.6),A.lineTo(0,-.55),A.closePath(),s("Carousel red pennant",new Ni(A),ft.red,.1,19.25,0,v).material.side=ze,I.finish();const C=new ae;C.name="Carousel moving platform",C.position.y=4.59,v.add(C),s("Carousel rotating floor",new Pe(8.9,8.9,.14,64),"#f4eabf",0,0,0,C);const _=[],y=new Qt(C);for(let z=0;z<8;z++){const G=z*Math.PI/4,R=Math.sin(G)*6.6,j=Math.cos(G)*6.6;y.cylinder(R,.1,j,.09,7.3,ft.yellow);const F=new ae;F.name="Carousel horse",F.position.set(R,1.1,j),F.rotation.y=G+Math.PI/2,C.add(F),_.push(F);const q=new Qt(F),w=[ft.pink,ft.blue,ft.red,ft.purple][z%4];q.box(0,.85,0,1,.9,2.5,ft.white),q.box(0,1.4,.85,.82,1.5,.74,ft.white),q.box(0,2.25,1.25,.78,.55,1.1,ft.white),q.box(0,1.74,.44,.8,1.1,.24,ft.yellow);for(const U of[-.24,.24])q.box(U,2.8,.9,.2,.42,.24,ft.white);for(const U of[-.58,.58])for(const K of[-.7,.8])q.box(U,.1,K,.24,1.15,.3,ft.white);q.box(0,1.72,-.18,1.14,.22,1,w),q.box(0,.8,-1.3,.38,1.1,.35,ft.yellow),q.box(.41,2.54,1.3,.05,.12,.12,"#2d3742"),z%2===0&&l(q,0,1.95,-.2,w,0,!0),q.finish()}y.finish();const N=new ae;N.name="Pink pavilion",N.position.set(51,0,-38),N.rotation.y=-.16,i.add(N);const B=new Qt(N);B.box(0,.15,0,12,.45,15,ft.blush),B.box(0,.6,0,10.8,6.5,13.5,ft.white),B.box(0,1.3,6.82,4.3,4.6,.18,ft.pink),B.box(0,1.55,6.95,3.6,4.1,.1,"#ac70af"),B.box(0,1.55,7.02,.13,4.1,.07,ft.white);for(const z of[-3.8,3.8])B.box(z,2.3,6.83,1.6,2.4,.15,ft.blush);for(const z of[-5.35,5.35])for(const G of[-6.65,6.65]){for(let R=0;R<12;R++)B.cylinder(z,.6+R*.62,G,.35,.61,R%2?ft.white:ft.pink);s("Pink tower pearl",new sn(.56,16,10),ft.blush,z,8.7,G,N),B.cylinder(z,9.2,G,.11,.65,ft.white)}const H=new Be;H.moveTo(-5.85,0),H.lineTo(0,3.3),H.lineTo(5.85,0),H.closePath(),s("Pink gabled roof",new Qe(H,{depth:14.2,bevelEnabled:!1}),ft.pink,0,7.13,-7.1,N),B.box(0,10.42,0,.24,.24,14.4,ft.white);for(const z of[-5.82,5.82])B.box(z,7.08,0,.25,.2,14.5,ft.blush);for(const z of[-7.13,7.13])for(const G of[-5.8,5.8])B.beam(di(0,10.5,z),di(G,7.2,z),.2,.2,ft.white);B.box(0,6.1,6.97,6.5,.28,.32,ft.blush),B.finish();const st=new ae;st.name="The Big Shop rear building",st.position.set(-38,0,7),i.add(st);const $=new Qt(st);$.box(0,.14,0,23,8.7,21,ft.white);for(const z of[-11.5,11.5])$.box(z,.14,0,.35,8.7,21.2,ft.yellow);$.box(0,8.84,0,24,.5,21.8,"#b9c2ae"),$.box(0,9.34,0,22.4,.12,20.2,"#cedf88"),o("Shop green roof graphic",[[-9,-8],[-2,-8],[7,8],[0,8]],9.48,.035,ft.green,st),o("Shop light roof graphic",[[1,-8],[8,-8],[10,-3],[10,7]],9.48,.035,"#97c762",st),$.box(-10.9,9.49,0,.35,.5,20.2,ft.lime);const at=$.at(0,0,-10.64,Math.PI);for(let z=0;z<11;z++)at.box(-10+z*2,.4,0,1.8,3.6,.14,z%3?"#67b4be":ft.blue),at.box(-10+z*2,4.2,0,1.8,2.6,.14,z%3?ft.aqua:ft.yellow),at.box(-10.9+z*2,.4,.13,.15,6.45,.15,ft.white);at.box(0,.14,.28,4.5,3.6,.23,"#397c8a"),at.box(0,.14,.42,.13,3.6,.1,ft.white),at.box(0,3.8,1.1,23.4,.28,2.4,ft.yellow),at.box(0,4.08,1.1,23,.24,2.1,ft.blue);for(const z of[-1,1]){const G=$.at(z*11.7,0,0,z*Math.PI/2);for(let R=0;R<3;R++)for(let j=0;j<10;j++)G.box(-9+j*2,.8+R*2.2,0,1.8,2,.13,j%4?ft.white:ft.blue),G.box(-9+j*2,1.4+R*2.2,.1,.9,.85,.08,j%4?ft.aqua:ft.yellow)}const ut=new ae;ut.position.set(0,9.6,-2),ut.rotation.y=Math.PI,st.add(ut),c("THE",3.2,ft.blue,-3.7,3.1,0,ut),c("B",2.8,"#e33b32",-3.7,.4,0,ut),c("I",.85,ft.blue,-.9,.4,0,ut),c("G",3.2,ft.green,1.9,.4,0,ut),c("SHOP",5.4,"#e33b32",3.2,-.85,.15,ut),$.finish();const nt=t.at(10,.15,2);nt.box(0,0,0,16,.35,10.5,"#afd283"),nt.box(0,.35,0,13.8,.04,8.3,ft.cream),nt.box(0,.4,0,3.3,.025,8.3,"#dddbb7");for(const z of[-7.8,7.8])nt.box(z,.35,0,.45,.8,10.5,ft.green);for(const z of[-5,5])nt.box(0,.35,z,16,.8,.45,ft.pink);for(const z of[-5.3,5.3])for(const G of[-2.7,2.7])nt.box(z,.4,G,3.2,.3,2.2,ft.grass),nt.cylinder(z,.7,G,.22,1.5,"#a4ae67"),s("Hotel garden clipped tree",new sn(1.15,12,8),ft.green,z+10,2.8,G+2);for(const[z,G,R]of[[3,8,6.1],[18,8,4.4]]){t.box(z,.15,G,3.3,R,3.5,"#8ecd45");for(const j of[-.8,.8])t.cylinder(z+j,R+.15,G,.58,.4,ft.lime)}p(10,8.3,0);for(const[z,G]of[[2,-1],[18,-2],[28,-8],[40,-6],[30,7],[20,5]])f(z,G,.8);const bt=new Be;bt.moveTo(-3,-4),bt.bezierCurveTo(-4.7,-7.7,4.7,-7.7,3,-4),bt.bezierCurveTo(2.2,-1,4.5,1.8,3.5,4.4),bt.bezierCurveTo(2,7,-4.5,6.7,-3.5,2.9),bt.bezierCurveTo(-2.5,0,-2.1,-1.5,-3,-4),bt.closePath(),a("Hotel courtyard pool coping",bt,"#e2e7ba",33,.21,.2).scale.set(1.18,1.12,1),a("Hotel courtyard swimming pool",bt,"#88ded7",33,.24,.2);for(const[z,G]of[[32,-3],[34,1],[32.3,4]]){const R=s("Hotel pool ripple",new ei(1.2,.055,5,32,Math.PI*1.5),"#c9f0df",z,.28,G);R.rotation.x=Math.PI/2}p(26.5,-.8,Math.PI/2,!0),p(39,-3.2,Math.PI/2,!0);for(const z of[28,30])t.box(z,.18,-7.6,1.1,.24,2,ft.white),t.box(z,.42,-8.3,1.1,.7,.35,ft.aqua);const Rt=t.at(-10.5,.14,7,-.1);Rt.cylinder(0,0,0,2.45,.22,ft.blue);for(const z of[-1.2,1.2])for(const G of[-.6,.6])Rt.box(z,.22,G,.5,1.55,.48,ft.red);Rt.box(0,1.55,0,3.6,.95,1.6,ft.red),Rt.box(-1.5,2,0,.9,1.2,1.35,ft.red),Rt.box(-2.35,2.4,0,1.5,.7,1.2,ft.red),Rt.box(0,2.5,0,1.9,.3,1.85,ft.blue),Rt.cylinder(.6,2.8,0,.45,.35,ft.yellow),Rt.box(-2.35,2.9,.64,.18,.2,.1,"#303b38"),Rt.beam(di(1.7,2.1,0),di(2.6,3.1,0),.35,.35,ft.green),Rt.cylinder(2.6,3,0,.44,.3,ft.yellow);for(const[z,G,R]of[[-64,-39,1.1],[-66,-26,1.25],[-66,-12,1],[-55,-47,1.15],[-43,-47,1.1],[-30,-45,.9],[-19,-43,.9],[-14,-40,.85],[-9,-38,.8],[1,-38,.9],[35,-42,.95],[40,-48,1.1],[57,-50,1.1],[61,-37,1.2],[60,-24,1.15],[52,-14,1],[49,-4,.9],[8,-11,.8],[22,-5,.8],[35,-11,.8],[-26,-5,.85],[-23,6,.75],[-3,6,.75],[-8,-15,.65],[-58,-5,.85],[-53,1,.75],[-61,-48,1],[-57,-52,1.15],[-51,-50,.9],[-13,-45,.8],[-8,-41,.9],[38,-44,.9],[60,-46,.8]])z<-60&&G<-20||z<-42&&G<-43||ro(z,G,1.8)||G<-31&&z>-35&&z<42||h(z,G,R,Math.round(z+G)%3===0);for(const[z,G,R]of[[-20,-22,Math.PI/2],[-7,-9,0],[-55,-7,.5]])ro(z,G,2)||p(z,G,R);for(const[z,G,R]of[[0,-19,8],[1,-17,2],[2,-20,-6],[3,-12,-13],[4,-1,-15],[5,6,-25],[6,13,-7],[7,19,-3],[8,26,-3],[9,37,-35],[10,45,-11],[11,53,-29],[12,-27,-11],[13,-44,-8],[14,-31,-7],[15,-21,-33],[16,-17,-54],[17,35,-58],[18,-3,-42],[19,4,-74],[20,-58,-43],[21,59,-16],[22,23,7],[23,28,-7],[24,-16,14]])R<-31&&G>-35&&G<42||ro(G,R,.5)||l(t,G,.17,R,[ft.red,ft.blue,ft.white,ft.pink,ft.yellow][z%5],z*1.7);return t.finish(),{world:i,update:z=>{C.rotation.y=z*75e-6,_.forEach((G,R)=>{G.position.y=1.1+Math.sin(z*.0014+R*Math.PI/2)*.28})}}}const Ge=(i=0,t=0,e=0)=>new k(i,t,e),ne={cream:"#fff0d1",white:"#f7f4e6",stone:"#d8d7b7",grass:"#8ab54b",leaf:"#66a844",lime:"#89bc4a",blue:"#309ccc",aqua:"#99d8d3",yellow:"#f2d645",red:"#dd4538",pink:"#eab4d5",purple:"#ba91c8",green:"#348b43"},L3={center:[0,4,-57]},Bh=[{name:"Left bridge to lakeside plaza",ax:-13,az:-74,bx:-40,bz:-52.5},{name:"Right bridge to lakeside plaza",ax:13,az:-74,bx:40,bz:-52.5}];function I3(i,t,e=0){return Bh.some(({ax:n,az:s,bx:r,bz:o})=>{const a=r-n,c=o-s,l=qn.clamp(((i-n)*a+(t-s)*c)/(a*a+c*c),0,1);return Math.hypot(i-n-l*a,t-s-l*c)<2.45+e})}function kh(i,t){if(t<35)return 0;const e=[[0,18],[9,18],[17,15],[24,12],[32,7],[42,0]],n=Math.abs(i);for(let s=1;s<e.length;s++){const[r,o]=e[s],[a,c]=e[s-1];if(n<=r)return qn.lerp(c,o,(n-a)/(r-a))*Math.min(1,(t-35)/6)}return 0}function D3(){const i=new ae;i.name="Creative World lakefront garden",i.position.y=.55;const t=new Qt(i),e=new Map;function n(S,A,C,_=0,y=0,N=0,B=i){e.has(C)||e.set(C,new An({color:C,roughness:.48}));const H=new _e(A,e.get(C));return H.name=S,H.position.set(_,y,N),H.castShadow=!0,H.receiveShadow=!0,B.add(H),H}function s(S,A,C,_,y,N=i){const B=new Be;A.forEach(([st,$],at)=>at?B.lineTo(st,-$):B.moveTo(st,-$)),B.closePath();const H=new Qe(B,{depth:_,bevelEnabled:!1});return H.rotateX(-Math.PI/2),n(S,H,y,0,C,0,N)}function r(S,A,C,_,y,N,B){const H=[];for(let st=0;st<=60;st++){const $=qn.lerp(_,y,st/60);H.push([-5+Math.cos($)*C,-27-Math.sin($)*C])}for(let st=60;st>=0;st--){const $=qn.lerp(_,y,st/60);H.push([-5+Math.cos($)*A,-27-Math.sin($)*A])}return s(S,H,N,.06,B)}function o(S,A,C,_,y,N=0){const B=S.at(A,C,_,N,.38);for(const H of[-.34,.34])B.box(H,0,0,.56,1.1,.7,"#365c94");B.box(0,1.1,0,1.35,1.3,.85,y),B.cylinder(0,2.4,0,.5,.8,ne.yellow);for(const H of[-.86,.86])B.box(H,1.24,.1,.38,1,.46,y)}function a(S,A,C=1,_=!1){if(ro(S,A,1.5*C))return;const y=new ae;y.name=_?"Lakefront cypress":"Lakefront broadleaf tree",y.position.set(S,.32,A),y.scale.setScalar(C),i.add(y);const N=new Qt(y);if(N.cylinder(0,0,0,.16,2.6,"#a59560"),_)for(let B=0;B<4;B++)n("Layered cypress foliage",new pn(1.55-B*.29,3.7,10),B%2?ne.leaf:ne.lime,0,2.9+B*.86,0,y);else for(const[B,H,st,$]of[[0,3.8,0,1.85],[-1,3.4,.35,1.15],[.8,4.3,.15,1.3],[.1,5,-.3,1.2]]){const at=n("Clustered lakefront foliage",new ii($,2),H>4?ne.lime:ne.leaf,B,H,st,y);at.scale.y=1.13}N.finish()}function c(S,A,C,_,y=8){const N=new ae;N.name=S,N.position.set(A,.34,C),N.rotation.y=_,i.add(N);const B=new Qt(N);for(const H of[-y/2+.3,y/2-.3])for(const st of[-1.05,1.05])B.box(H,0,st,.16,3.3,.16,ne.white);B.box(0,3.3,0,y,.18,3.15,ne.white);for(let H=0;H<4;H++)B.box((H-1.5)*y/4,3.48,0,y/4-.12,.07,2.8,[ne.aqua,ne.pink,ne.purple,ne.aqua][H]);B.box(0,.26,.62,y-.8,.45,.65,ne.stone),B.finish()}for(let S=0;S<5;S++){const A=-69.8-S*.8,C=13.2-S*.16;s("Entrance waterfront step",[[-C,-79.2],[C,-79.2],[C,A-1.55],[C-2.2,A],[-C+2.2,A],[-C,A-1.55]],.2+S*.24,.24,S%2?ne.cream:ne.white);const _=[Ge(-C,.454+S*.24,A-1.55),Ge(-C+2.2,.454+S*.24,A),Ge(C-2.2,.454+S*.24,A),Ge(C,.454+S*.24,A-1.55)];for(let y=0;y<_.length-1;y++)t.beam(_[y],_[y+1],.055,.055,"#c6cbbb")}s("Entrance forecourt landing",[[-12.55,-79.2],[12.55,-79.2],[12.55,-74.6],[10.35,-73],[-10.35,-73],[-12.55,-74.6]],1.4,.045,ne.cream);function l({name:S,ax:A,az:C,bx:_,bz:y}){const N=Math.hypot(_-A,y-C),B=new ae;B.name=S,B.position.set((A+_)/2,0,(C+y)/2),B.rotation.y=Math.atan2(-(y-C),_-A),i.add(B);const H=new Qt(B),st=36,$=ut=>ut<.22?qn.lerp(1.42,4.4,ut/.22):ut>.78?qn.lerp(4.4,.48,(ut-.78)/.22):4.4;for(let ut=0;ut<st;ut++){const nt=ut/st,bt=(ut+1)/st,Rt=(nt-.5)*N,z=(bt-.5)*N;H.beam(Ge(Rt,$(nt)-.16,0),Ge(z,$(bt)-.16,0),.32,4.9,ne.white),H.beam(Ge(Rt,$(nt)+.015,0),Ge(z,$(bt)+.015,0),.05,4.45,ne.cream);for(const G of[-2.32,2.32])H.beam(Ge(Rt,$(nt)+1.28,G),Ge(z,$(bt)+1.28,G),.13,.17,"#bdd8d8"),H.beam(Ge(Rt,$(nt)+.41,G),Ge(z,$(bt)+.41,G),.1,.12,ne.white),H.box(Rt,$(nt),G,.14,1.32,.14,ne.white)}for(const ut of[-2.32,2.32])H.box(N/2,$(1),ut,.14,1.32,.14,ne.white);const at=N*.56/5;for(let ut=0;ut<5;ut++)for(const nt of[-2.36,2.1]){const bt=new Be;bt.moveTo(-at/2,0),bt.lineTo(at/2,0),bt.lineTo(at/2,-.85),bt.quadraticCurveTo(0,.48,-at/2,-.85),bt.closePath(),n("White bridge arch",new Qe(bt,{depth:.26,bevelEnabled:!1}),ne.white,(ut-2)*at,4.06,nt,B)}H.finish()}Bh.forEach(l),r("Lakefront garden crescent",9.8,18.3,Math.PI*.09,Math.PI*.91,.22,ne.grass),r("Curved garden promenade",12.1,14.1,Math.PI*.09,Math.PI*.91,.3,ne.cream);for(const[S,A]of[[.14,.32],[.37,.62],[.67,.86]])r("Inset crescent planting bed",10.2,11.8,Math.PI*S,Math.PI*A,.31,"#5f994a");s("Left lakefront planting strip",[[-42,-53],[-36,-57],[-28,-52],[-24,-47],[-20,-46],[-20,-39],[-27,-36],[-31,-44]],.2,.12,ne.grass),s("Right lakefront planting strip",[[23,-53],[33,-54],[40,-49],[40,-37],[31,-35],[25,-39],[21,-44]],.2,.12,ne.grass);for(const[S,A,C,_]of[[-19,-33,1.05,1],[-20,-39,.95,0],[-15,-40,1.1,1],[-9,-43,1,0],[-3,-43,1.05,1],[3,-40,.95,0],[9,-38,1.1,1],[12,-33,1.05,0],[-34,-53,.9,0],[-28,-50,1.05,1],[-26,-45,.88,0],[-24,-39,.96,0],[24,-50,.9,1],[32,-52,.85,0],[38,-49,.92,0],[39,-38,1,1]])a(S,A,C,!!_);t.cylinder(-5,.23,-27,10.2,.08,ne.cream),t.cylinder(-5,.31,-27,8.6,.045,"#ee5058"),t.cylinder(-5,.355,-27,6.4,.022,"#f3a09b");const h=document.createElement("canvas");h.width=768,h.height=384;const f=h.getContext("2d");f.font="italic 700 225px Arial",f.textAlign="center",f.textBaseline="middle",f.fillStyle="#d85b60",f.fillText("LEGO",384,210,700);const p=new Ui(h);p.colorSpace=Xe;const d=new _e(new Wn(11,5.5),new Tn({map:p,transparent:!0,depthWrite:!1,toneMapped:!1}));d.name="LEGO plaza roundel",d.position.set(-5,.389,-27),d.rotation.x=-Math.PI/2,i.add(d),c("West lakeside pastel canopy",-34,-50,.53),c("Southwest lakeside pastel canopy",-22,-39,.58);const x=new ae;x.name="Lakeside colorful activity court",x.position.set(30,.33,-43),x.rotation.y=-.18,i.add(x);const g=new Qt(x);g.box(0,0,0,7,.16,13.4,"#9bcfd6"),g.box(0,.16,0,5.2,.04,11.8,ne.cream);for(const S of[-1,1]){for(let A=0;A<8;A++)g.box(S*3.1,.16,-5.6+A*1.6,.16,1.15,.16,A%2?ne.white:ne.yellow);g.box(S*3.1,1.31,0,.14,.1,12.2,ne.white);for(let A=0;A<5;A++)g.box(S*1.9,.23,-5+A*2.4,.7,.56,.7,[ne.red,ne.blue,ne.yellow,ne.purple,ne.green][A]),g.cylinder(S*1.9,.79,-5+A*2.4,.2,.15,ne.yellow)}g.box(0,.22,0,1.2,.22,11.2,ne.aqua),g.cylinder(0,.44,-3.6,.62,3.3,ne.purple);for(let S=0;S<8;S++){const A=S*Math.PI/4;g.beam(Ge(0,3.1,-3.6),Ge(Math.sin(A)*1.55,2.55,-3.6+Math.cos(A)*1.55),.17,.17,S%2?ne.blue:ne.pink)}g.cylinder(0,.44,1.5,.7,1.6,ne.yellow),g.box(0,2.04,1.5,1.8,.23,1.8,ne.blue),g.finish(),c("Activity court west shelter",24.4,-43.4,Math.PI/2-.18,9.4),c("Activity court east shelter",35.6,-42.6,Math.PI/2-.18,9.4);const m=new Tn({color:"#e4fbff",transparent:!0,opacity:.7,depthWrite:!1}),u=new Tn({color:"#a5e5f2",transparent:!0,opacity:.65,depthWrite:!1}),M=[],b=new sn(.075,5,4);function v(S,A,C,_,y=i){const N=new _e(new Sn(A,28,C,5,!1),_%2?m:u);N.name=S,y.add(N);for(let B=0;B<2;B++){const H=new _e(b,m);H.name="Animated fountain droplet",y.add(H),M.push({object:H,curve:A,phase:_*.071+B*.5})}}for(const[S,A]of[[-10,-52],[7,-52]]){const C=new ae;C.name="Lake fan fountain",C.position.set(S,.2,A),i.add(C);for(let _=0;_<32;_++){const y=_/32*Math.PI*2,N=4.1+_%3*.25,B=Array.from({length:17},(H,st)=>{const $=st/16;return Ge(Math.cos(y)*N*$,.05+Math.sin(Math.PI*$)*(2.25+_%4*.15),Math.sin(y)*N*$)});v("Fan fountain water arc",new Te(B),_%3?.025:.04,_,C)}for(const _ of[3.9,4.6]){const y=n("Lake fan fountain ripple",new ei(_,.025,4,80),"#a1e0ec",0,.025,0,C);y.rotation.x=-Math.PI/2,y.castShadow=!1}}for(const S of[-8,0,8])for(let A=0;A<5;A++){const C=A*Math.PI*2/5;v("Entrance fountain curtain",new Te([Ge(S,.22,-69.15),Ge(S+Math.sin(C)*.14,4.8+A%2*.4,-69.15),Ge(S+Math.sin(C)*.35,.25,-69.15+Math.cos(C)*.35)]),.045,A)}for(let S=0;S<42;S++){const A=-21+S*13%43,C=-63+S*7%13,_=.8+S%3,y=new Te([Ge(A,.213,C),Ge(A+_*.5,.213,C+.22),Ge(A+_,.213,C-.03)]),N=n("Lake surface glint",new Sn(y,8,.021,4,!1),"#87d5e9");N.castShadow=!1}const I=[];for(let S=0;S<2;S++){const A=new ae;A.name="Lake excursion boat",i.add(A),I.push(A);const C=new Qt(A),_=S?ne.green:ne.red,y=[[-1.65,-3.7],[-1.2,-4.4],[0,-4.9],[1.2,-4.4],[1.65,-3.7],[1.65,3.7],[1.2,4.4],[0,4.9],[-1.2,4.4],[-1.65,3.7]];s("Lake boat yellow hull",y,-.06,.7,ne.yellow,A),s("Lake boat gunwale",y.map(([B,H])=>[B*.98,H*.97]),.64,.15,_,A);for(const B of[-1,1])for(let H=0;H<7;H++)C.box(B*1.66,.1,-3+H,.035,.4,.7,H%2?_:ne.yellow);C.box(0,.57,0,2.9,.2,7.6,_);for(const B of[-1.35,1.35]){C.box(B,.75,0,.18,.58,7.2,_);for(const H of[-2.8,0,2.8])C.box(B,.9,H,.14,1.84,.14,ne.yellow)}for(const B of[-2.4,-.8,.8,2.4]){C.box(0,.76,B,2.5,.56,.4,ne.yellow);for(const H of[-.64,.64])o(C,H,.89,B,[ne.white,ne.blue,ne.pink][Math.abs(Math.round(B))%3])}const N=new Be;N.moveTo(-1.9,2.95),N.quadraticCurveTo(0,3.75,1.9,2.95),N.lineTo(1.9,2.73),N.quadraticCurveTo(0,3.53,-1.9,2.73),N.closePath(),n("Lake boat canopy",new Qe(N,{depth:8.7,bevelEnabled:!0,bevelSize:.04,bevelThickness:.04,bevelSegments:2}),_,0,0,-4.35,A);for(const B of[-3.8,3.8])C.box(0,2.8,B,3.7,.13,.18,ne.yellow);C.finish()}for(const[S,A,C]of[[-39,-51,0],[-29,-37,.2],[-18,-26,.5],[-15,-21,0],[6,-25,1],[9,-30,0],[19,-39,1],[28,-35,2],[32,-36,0],[38,-44,1],[-17,-77,0],[17,-77,2]])o(t,S,.36,A,[ne.red,ne.blue,ne.white][Math.abs(Math.round(S))%3],C),o(t,S+1.2,.36,A+.8,ne.yellow,C+.3);for(const[S,A]of[[-5,-77],[5,-76],[-3,-75]])o(t,S,1.46,A,ne.red);return t.finish(),{world:i,update:S=>{M.forEach(({object:A,curve:C,phase:_})=>A.position.copy(C.getPoint((S*42e-5+_)%1))),I.forEach((A,C)=>{const _=S*12e-5+C*2.3;A.position.set((C?11:-11)+Math.sin(_)*2,.22+Math.sin(_*2)*.035,-59.6+Math.cos(_)*.65),A.rotation.set(0,(C?-.5:.5)*Math.PI+Math.sin(_)*.06,Math.sin(_*1.7)*.012)})}}}const Ft=(i=0,t=0,e=0)=>new k(i,t,e),vt={white:"#f3f1de",gray:"#bac4bb",green:"#4cc33e",lime:"#9fd549",roof:"#79c84a",yellow:"#f8d522",orange:"#f49924",red:"#e53227",pink:"#df71b1",purple:"#9c4a95",blue:"#1388cf",navy:"#1664ac",aqua:"#64c8da",cream:"#fff0ce",water:"#32a9d3",grass:"#86bc52"},gi={x:0,z:-111},po={x:64,z:23};function Hh(){const i=new Te([Ft(-69,0,32),Ft(-73,0,4),Ft(-68,0,-32),Ft(-53,0,-70),Ft(-22,0,-78),Ft(25,0,-76),Ft(64,0,-58),Ft(74,0,-29),Ft(80,0,3),Ft(81,0,30),Ft(49,0,47),Ft(0,0,44),Ft(-34,0,44)],!0,"catmullrom",.45);return i.arcLengthDivisions=900,i}function q3(){const i=new ae;i.name="LEGOLAND Creative World",i.position.set(gi.x,.55,gi.z);const t=new Qt(i),e=new Map,n=new wl().parse(Tl);function s(O,E,V,W=0,Y=0,J=0,ht=i){e.has(V)||e.set(V,new An({color:V,roughness:.37}));const lt=new _e(E,e.get(V));return lt.name=O,lt.position.set(W,Y,J),lt.castShadow=!0,lt.receiveShadow=!0,ht.add(lt),lt}function r(O){const E=new Be;return O.forEach(([V,W],Y)=>Y?E.lineTo(V,W):E.moveTo(V,W)),E.closePath(),E}function o(O,E,V,W,Y){const J=new Qe(r(E.map(([ht,lt])=>[ht,-lt])),{depth:W,bevelEnabled:!1});return J.rotateX(-Math.PI/2),s(O,J,Y,0,V,0)}function a(O,E=1024,V=512){const W=document.createElement("canvas");W.width=E,W.height=V,O(W.getContext("2d"));const Y=new Ui(W);return Y.colorSpace=Xe,Y.anisotropy=8,Y}function c(O,E,V,W,Y,J,ht,lt=i){const pt=new _e(new Wn(V,W),new Tn({map:E,transparent:!0,depthWrite:!1,toneMapped:!1}));return pt.name=O,pt.position.set(Y,J,ht),lt.add(pt),pt}function l(O,E,V,W,Y,J,ht=i){const lt=new El(O,{font:n,size:1.6,depth:.15,curveSegments:4,bevelEnabled:!0,bevelSize:.018,bevelThickness:.018,bevelSegments:1});lt.computeBoundingBox();const pt=lt.boundingBox.max.x-lt.boundingBox.min.x;lt.translate(-pt/2,0,0);const Bt=s(`${O} raised lettering`,lt,V,W,Y,J,ht);Bt.scale.x=E/pt}function h(O,E,V,W,Y,J,ht,lt,pt=3.1){O.box(E,V,W,Y,ht,J,lt);for(let Bt=-Y/2+pt/2;Bt<Y/2-.2;Bt+=pt)for(let Ot=-J/2+pt/2;Ot<J/2-.2;Ot+=pt)O.cylinder(E+Bt,V+ht,W+Ot,pt*.29,.48,lt)}function f(O,E,V,W,Y,J,ht,lt,pt=2,Bt=3){E.box(V,W,Y,J,ht,1.05,lt);for(let Ot=0;Ot<pt;Ot++)for(let P=0;P<Bt;P++){const T=s("Giant facade stud",new Pe(Math.min(J/pt,ht/Bt)*.29,Math.min(J/pt,ht/Bt)*.29,.5,24),lt,V+(Ot+.5-pt/2)*J/pt,W+(P+.5)*ht/Bt,Y+.78,O);T.rotation.x=Math.PI/2}}function p(O,E,V,W,Y,J=0){const ht=O.at(E,V,W,J,.38);for(const lt of[-.36,.36])ht.box(lt,0,.1,.58,1.2,.8,vt.navy);ht.box(0,1.2,0,1.45,1.3,.86,Y),ht.cylinder(0,2.5,0,.51,.82,vt.yellow),ht.cylinder(0,3.32,0,.27,.16,vt.yellow);for(const lt of[-.91,.91])ht.box(lt,1.35,0,.4,1.05,.52,Y)}const d=Hh(),x=Array.from({length:240},(O,E)=>{const V=E/240,W=d.getPointAt(V),Y=Ft().crossVectors(d.getTangentAt(V),Ft(0,1,0)).normalize();return W.addScaledVector(Y,4.8),[W.x,W.z]});o("Creative World lawn island",x,.04,.16,vt.grass),o("Exhibit hall promenade",[[-58,30],[-60,-21],[-51,-60],[-30,-67],[28,-65],[50,-53],[56,-24],[56,22],[42,34],[11,38],[-16,38]],.2,.12,vt.cream);const g=new ae;g.name="Creative World exhibition hall",i.add(g);const m=new Qt(g);m.box(0,.32,-2,66,.45,56,vt.gray),m.box(-19.25,.77,-2,27.5,17.2,56,vt.white),m.box(19.25,.77,-2,27.5,17.2,56,vt.white),m.box(0,.77,-10,11,17.2,40,vt.white),m.box(0,7,18,11,10.97,16,vt.white);const u=s("Broad green hall roof",new Xn(66.5,.65,56.5),vt.roof,0,18.3,-2,g);u.receiveShadow=!0,m.box(0,18.64,-2,61.5,.045,51.5,"#83ca4e");for(const O of[-33.05,33.05])m.box(O,17.8,-2,.45,1,56.3,vt.green);for(const O of[-30.05,26.05])m.box(0,17.8,O,66,1,.45,vt.green);[m.at(0,0,26.1),m.at(33.1,0,-2,Math.PI/2),m.at(0,0,-30.1,Math.PI),m.at(-33.1,0,-2,-Math.PI/2)].forEach((O,E)=>{const V=E%2?18:22;for(let W=0;W<7;W++)for(let Y=0;Y<V;Y++){const J=(Y-(V-1)/2)*3;if(E===0&&Math.abs(J)<6&&W<3)continue;const ht=(Y*11+W*7+E*3)%17;O.box(J,.85+W*2.38,0,2.95,2.33,.12,ht<4?"#94cb43":ht===5?vt.orange:vt.white)}E&&(O.box(-6,.8,.13,4.4,4.9,.16,"#a8c3be"),O.box(-6,.9,.25,.14,4.7,.09,vt.white))});const b=[vt.pink,vt.orange,vt.red,vt.green,vt.navy,vt.orange,vt.pink,vt.red,vt.gray];let v=-32;for(let O=0;O<9;O++){const E=[6,8,8,5,5,12,5,6,9][O];h(m,v+E/2,18.65,-28,E-.12,4.1,O%4===0?3.2:2.2,b[O]),v+=E}for(const O of[-1,1])for(let E=0;E<9;E++){const V=-23+E*5.4;h(m,O*31,18.65,V,4.2,5.28,2+E%3*.65,b[(E+(O>0?3:0))%b.length],2.6)}for(const[O,E,V,W]of[[-27,10,vt.green,3.2],[-17.5,8.6,vt.pink,2.6],[-9.6,6.8,vt.blue,2.2],[12.6,8.4,vt.green,3.1],[22,10,vt.orange,2.5],[30,5.7,vt.yellow,4.1]])h(m,O,18.65,24,E,4.1,W,V);f(g,m,-23,7.5,26.65,12,11,vt.red,2,2),f(g,m,-27,1,26.7,6,6,vt.navy,1,2),f(g,m,-13.5,4.1,26.7,7,4.2,vt.orange,2,1),f(g,m,17,7.9,26.65,16,9.5,vt.navy,3,2),f(g,m,26.5,.9,26.7,11.2,8.1,vt.yellow,2,2),f(g,m,12.5,1,26.7,7.3,5.7,vt.pink,2,2),f(g,m,-19,18.6,26.65,7,3,vt.pink,2,1);for(const O of[-1,1]){const E=new ae;E.name="Giant side facade bricks",E.position.set(O*33.55,0,-2),E.rotation.y=O*Math.PI/2,g.add(E);const V=new Qt(E);f(E,V,-12,.8,0,8.4,18.7,O>0?vt.blue:vt.yellow,2,4),f(E,V,17,.8,0,6.6,18.7,O>0?vt.yellow:vt.pink,1,4),f(E,V,4.2,1,0,13,3.8,vt.orange,4,1),V.box(3.3,5.1,0,9.1,2.1,1,vt.purple),V.box(3.3,7.3,0,9.1,2.8,1,vt.gray),V.finish()}m.box(0,.75,28.8,13,.35,10.4,vt.gray);for(const O of[-3.2,3.2])m.box(O,1.1,29.5,6.15,5.6,5.1,"#228d31"),m.box(O,1.4,32.12,4.95,4.65,.12,"#167f2c"),m.box(O,1.75,32.21,3.9,3.65,.08,"#216f42");m.box(0,6.7,30,13.7,.45,6.4,vt.white),m.box(0,7.15,30.6,13.3,1.5,4.8,vt.white),l("LEGOLAND",12.2,"#1d2723",0,7.35,33.05,g),m.finish();const I=new ae;I.name="Red cap entrance minifigure",I.position.set(0,0,29.4),i.add(I);const S=new Qt(I),A=r([[-6.1,9.2],[6.1,9.2],[4.65,20.5],[-4.65,20.5]]);s("White tapered minifigure shirt",new Qe(A,{depth:5.5,bevelEnabled:!0,bevelSize:.28,bevelThickness:.25,bevelSegments:3}),vt.white,0,0,-2.6,I),S.cylinder(0,20.6,0,1.95,1.2,vt.yellow),s("Yellow minifigure head",new Pe(3.8,3.8,6.2,64),vt.yellow,0,24.7,0,I),S.cylinder(0,27.8,0,1.8,.55,vt.yellow);const C=a(O=>{O.fillStyle="#29282b";for(const E of[305,719])O.beginPath(),O.ellipse(E,205,46,57,0,0,Math.PI*2),O.fill(),O.fillStyle="#fffce5",O.beginPath(),O.arc(E-13,186,12,0,Math.PI*2),O.fill(),O.fillStyle="#29282b";O.lineWidth=21,O.lineCap="round",O.beginPath(),O.moveTo(231,114),O.quadraticCurveTo(300,72,372,117),O.moveTo(650,114),O.quadraticCurveTo(722,68,786,114),O.stroke(),O.beginPath(),O.moveTo(267,304),O.quadraticCurveTo(510,373,762,304),O.quadraticCurveTo(681,477,512,478),O.quadraticCurveTo(357,477,267,304),O.fill(),O.fillStyle="#fff7db",O.beginPath(),O.moveTo(306,325),O.quadraticCurveTo(512,376,723,325),O.lineTo(691,370),O.quadraticCurveTo(512,410,341,370),O.closePath(),O.fill(),O.fillStyle="#ab5336",O.beginPath(),O.ellipse(512,445,75,19,0,0,Math.PI*2),O.fill()}),_=new _e(new Pe(3.825,3.825,5.6,64,1,!0,-1.15,2.3),new Tn({map:C,transparent:!0,depthWrite:!1}));_.name="Smiling minifigure face",_.position.set(0,24.55,0),I.add(_);const y=s("Red baseball cap dome",new sn(4.15,48,24,0,Math.PI*2,0,Math.PI/2),vt.red,0,27.35,-.15,I);y.scale.y=.91,S.cylinder(0,27.2,-.15,4.15,.55,vt.red),s("Red baseball cap brim",new Ii(8.9,.45,4.8,3,.2),vt.red,0,27.25,2.6,I),s("Cap top button",new sn(.43,16,10),"#d52224",0,31.2,-.15,I);for(const O of[-1,1]){const E=Ft(O*5.2,18.8,.1),V=Ft(O*6.8,14,1.2),W=Ft(O*7.6,10.2,2.1);for(const[J,ht,lt]of[[E,V,1.58],[V,W,1.4]]){const pt=s("Light blue minifigure arm",new Pe(lt,lt,ht.distanceTo(J),24),vt.aqua,0,0,0,I);pt.position.copy(J).add(ht).multiplyScalar(.5),pt.quaternion.setFromUnitVectors(Ft(0,1,0),ht.clone().sub(J).normalize())}const Y=s("Yellow minifigure C hand",new ei(1.05,.52,12,28,Math.PI*1.6),vt.yellow,O*7.7,9.9,2.4,I);Y.rotation.z=O<0?-.8:.8}const N=a(O=>{O.lineJoin="round",O.lineWidth=21,O.strokeStyle="#2b252a",O.fillStyle="#ea453c",O.beginPath(),O.moveTo(574,441),O.bezierCurveTo(438,355,351,254,403,166),O.bezierCurveTo(450,87,551,128,574,180),O.bezierCurveTo(634,84,743,116,761,208),O.bezierCurveTo(780,294,659,388,574,441),O.closePath(),O.stroke(),O.fill();for(const[E,V]of[[459,203],[534,248],[647,208],[701,256],[593,327]])O.fillStyle="#ba292b",O.beginPath(),O.ellipse(E,V,19,23,-.4,0,Math.PI*2),O.fill(),O.strokeStyle="#2b252a",O.lineWidth=7,O.stroke();O.font='900 165px "PingFang SC",sans-serif',O.textAlign="center",O.fillStyle="#f9da24",O.lineWidth=13,O.strokeText("我",309,367),O.fillText("我",309,367)});c("Heart graphic on white shirt",N,10.6,7.8,0,15.8,3.18,I),S.finish();const B=[[-31,-40],[-23,-40],[-23,-36],[-12,-36],[-12,-40],[7,-40],[7,-37],[23,-37],[23,-45],[30,-45],[30,-60],[19,-60],[19,-65],[-10,-65],[-10,-61],[-31,-61]];o("Rear exhibit annex",B,.33,8.2,vt.white),o("Pale green annex roof",B,8.53,.32,"#b9dea5");for(let O=0;O<B.length;O++){const[E,V]=B[O],[W,Y]=B[(O+1)%B.length];t.at((E+W)/2,8.85,(V+Y)/2,Math.atan2(-(Y-V),W-E)).box(0,0,0,Math.hypot(W-E,Y-V),.65,.38,vt.white)}h(t,-4,8.88,-53,12,7,3.7,vt.blue,3.5),h(t,-25,8.88,-49,4,9,2.5,vt.yellow),h(t,21,8.88,-54,4,9,2.2,vt.orange),t.box(-20,8.88,-61,13,2.3,1.5,vt.navy),f(i,t,17,1,-36.25,9.5,8.8,vt.purple,2,2);for(let O=0;O<14;O++){const E=-29+O*3.4;t.box(E,.7,-39.55,2.5,2.5,.16,O%3?vt.white:vt.lime),O%4===0&&t.box(E,4.6,-39.55,2.5,1.2,.18,vt.orange)}const H=new Te([Ft(0,9.8,36),Ft(19,8.4,42),Ft(34,7.6,40),Ft(44,7.9,39),Ft(49,7.1,34),Ft(44,8.4,28),Ft(37,9.7,31),Ft(40,11,38),Ft(49,13,40),Ft(55,21,24),Ft(54,30,7),Ft(44,28,1),Ft(40,19,13),Ft(43,13,23),Ft(39,7,-7),Ft(39,6,-32),Ft(26,6.3,-35),Ft(1,7,-34),Ft(-27,7,-34),Ft(-38,10,-31),Ft(-48,24,-31),Ft(-55,34,-18),Ft(-53,29,-1),Ft(-49,16,15),Ft(-47,6.4,28),Ft(-39,4.5,33),Ft(-36,4.8,22),Ft(-43,5.8,13),Ft(-46,8,2),Ft(-43,10,-8),Ft(-49,12,-13),Ft(-55,13.5,-7),Ft(-50,15,0),Ft(-40,16,0),Ft(-39,11,17),Ft(-38,9,28),Ft(-31,7.8,36),Ft(-20,8,41),Ft(-9,9.1,39)],!0,"catmullrom",.38);H.arcLengthDivisions=1400;const st=O=>Ft().crossVectors(Ft(0,1,0),H.getTangentAt(O)).normalize(),$=new ae;$.name="Creative World red roller coaster",i.add($);const at=new Qt($);for(const O of[-1,1]){const E=Array.from({length:601},(W,Y)=>H.getPointAt(Y/600).addScaledVector(st(Y/600),O*.64)),V=new Te(E,!0);s("Red coaster running rail",new Sn(V,900,.17,7,!0),vt.red,0,0,0,$)}for(let O=0;O<310;O++){const E=O/310,V=H.getPointAt(E),W=st(E);at.beam(V.clone().addScaledVector(W,-.83),V.clone().addScaledVector(W,.83),.15,.17,"#d92321"),O%8===0&&!I3(V.x+gi.x,V.z+gi.z,2.8)&&(at.box(V.x,.33,V.z,1.35,.35,1.35,vt.gray),at.cylinder(V.x,.68,V.z,.16,Math.max(.1,V.y-.84),"#b96545"),V.y>18&&at.beam(Ft(V.x-2,.68,V.z+1.5),V.clone().add(Ft(0,-.6,0)),.17,.17,vt.red))}at.finish();const ut=[];for(let O=0;O<5;O++){const E=new ae;E.name="Creative coaster train car",$.add(E),ut.push(E);const V=new Qt(E),W=[vt.red,vt.blue,vt.purple,vt.green,vt.orange][O];V.box(0,.2,0,1.7,.45,2.3,W);for(const Y of[-.78,.78]){V.box(Y,.65,0,.24,.75,2.2,W);for(const J of[-.72,.72])V.cylinder(Y,.05,J,.25,.2,"#343e3e")}V.box(0,.68,-.83,1.4,1,.25,W),V.box(0,.66,.8,1.4,.45,.3,vt.yellow),V.box(0,.65,0,.9,.65,.55,vt.blue),V.cylinder(0,1.3,0,.35,.54,vt.yellow),V.box(0,1.05,.32,1.25,.14,.15,"#343e3e"),V.finish()}const nt=new ae;nt.name="Creative World observation tower",nt.position.set(po.x,0,po.z),i.add(nt);const bt=new Qt(nt);s("Observation tower circular base",new Pe(7.2,7.4,.55,64),vt.white,0,.55,0,nt),s("Blue tower entrance ring",new Pe(6.4,6.4,.18,64,1,!1,Math.PI*.2,Math.PI*1.6),vt.blue,0,.91,0,nt);for(let O=0;O<58;O++){const E=1.02+O*.95;for(let V=0;V<4;V++)bt.at(0,0,0,V*Math.PI/2).box(0,E,.62,1.25,.93,.16,[vt.red,vt.yellow,vt.blue,vt.green][(O+V)%4])}bt.cylinder(0,56.12,0,2.3,2.8,vt.blue),bt.cylinder(0,58.92,0,2.4,.5,vt.lime),bt.cylinder(0,59.42,0,.11,3.9,vt.gray);const Rt=a(O=>{O.fillStyle="#fff6da",O.fillRect(0,0,512,512),O.fillStyle="#d91f24",O.fillRect(12,12,488,488),O.font="italic 900 138px Arial",O.textAlign="center",O.textBaseline="middle",O.lineJoin="round",O.strokeStyle="#181b20",O.lineWidth=26,O.strokeText("LEGO",256,275,441),O.strokeStyle="#ffdd28",O.lineWidth=15,O.strokeText("LEGO",256,275,441),O.fillStyle="#ffffff",O.fillText("LEGO",256,275,441)},512,512),z=c("LEGO flag atop observation tower",Rt,3.7,3.7,1.65,61.75,0,nt);z.material.side=ze,bt.box(0,1,4.5,4.5,.2,3.1,vt.lime),bt.finish();const G=new ae;G.name="Observation tower moving gondola",G.position.y=37,nt.add(G);const R=new Qt(G);s("Gondola blue lower rim",new Pe(6,6,.45,64),vt.blue,0,0,0,G),s("Gondola cabin floor",new Pe(5.8,5.8,.25,64),vt.white,0,.28,0,G);for(let O=0;O<24;O++){const E=O*Math.PI/12,V=s("Observation cabin window",new Pe(5.75,5.75,2.65,4,1,!0,E+.012,Math.PI/12-.024),"#a7d6d8",0,1.65,0,G);O%3===0&&(V.material=e.get(vt.white)??V.material),R.cylinder(Math.sin(E)*5.82,.38,Math.cos(E)*5.82,.085,2.7,vt.white);const W=R.at(Math.sin(E)*5,0,Math.cos(E)*5,E);O%2===0&&(W.box(0,.45,0,.45,.8,.45,[vt.orange,vt.red,vt.blue][O%3]),W.cylinder(0,1.25,0,.25,.45,vt.yellow))}s("Gondola lime roof",new Pe(6.2,6.2,.32,64),vt.lime,0,3.22,0,G),s("Gondola blue roof lip",new ei(6.15,.14,8,64),vt.blue,0,3.38,0,G).rotation.x=Math.PI/2,R.finish();function j(O,E,V,W){const Y=[],J=[];for(let pt=0;pt<=500;pt++){const Bt=pt/500,Ot=d.getPointAt(Bt),P=Ft().crossVectors(d.getTangentAt(Bt),Ft(0,1,0)).normalize();for(const T of[-E-kh(Ot.x,Ot.z),E])Y.push(Ot.x+P.x*T,V,Ot.z+P.z*T);pt<500&&J.push(pt*2,pt*2+1,pt*2+2,pt*2+1,pt*2+3,pt*2+2)}const ht=new De;ht.setAttribute("position",new he(Y,3)),ht.setIndex(J),ht.computeVertexNormals();const lt=s(O,ht,W);return lt.material.side=ze,lt}j("Green riverbank",5.7,.11,"#83b763");const F=j("Creative World river",4.4,.185,vt.water);F.material=new _o({color:vt.water,roughness:.25,metalness:.08,clearcoat:.4,side:ze}),F.userData.connectedFrontLake=!0;for(let O=0;O<95;O++){const E=O/95,V=d.getPointAt(E),W=d.getTangentAt(E),Y=V.clone().addScaledVector(W,-1),J=V.clone().addScaledVector(W,1.4);Y.y=J.y=.21,t.beam(Y,J,.025,.065,O%3?"#7fd3e7":"#ace8f1")}function q(O,E,V,W,Y){const J=new ae;J.name=O,J.position.set((E+W)/2,0,(V+Y)/2),J.rotation.y=Math.atan2(-(Y-V),W-E),i.add(J);const ht=new Qt(J),lt=Math.hypot(W-E,Y-V),pt=Ot=>.62+3.2*Math.min(1,Ot/.22,(1-Ot)/.22),Bt=Math.ceil(lt/1.15);for(let Ot=0;Ot<Bt;Ot++){const P=Ot/Bt,T=(Ot+1)/Bt,et=(P-.5)*lt,dt=(T-.5)*lt;ht.beam(Ft(et,pt(P)-.19,0),Ft(dt,pt(T)-.19,0),.38,4.5,vt.white),ht.beam(Ft(et,pt(P)-.04,0),Ft(dt,pt(T)-.04,0),.08,3.9,"#f5e9c7");for(const wt of[-2.12,2.12])ht.beam(Ft(et,pt(P)+1.5,wt),Ft(dt,pt(T)+1.5,wt),.17,.22,vt.white),ht.beam(Ft(et,pt(P)+.48,wt),Ft(dt,pt(T)+.48,wt),.1,.17,vt.white)}for(const Ot of[-2.12,2.12])for(let P=0;P<=Bt;P++)ht.box((P/Bt-.5)*lt,pt(P/Bt),Ot,.16,1.5,.16,vt.white);for(const Ot of[.015,.985])ht.box((Ot-.5)*lt,.19,0,.8,pt(Ot)-.19,4.5,vt.gray);ht.finish()}q("Eastern island bridge",65,-22,94,-31),q("Northern island bridge",29,-67,35,-88);const w=new Tn({color:"#d9f8ff",transparent:!0,opacity:.65,depthWrite:!1});for(const O of[-54,-44,-34,-24,24,34,44,54]){let E=1/0,V=0;for(let J=0;J<1200;J++){const ht=d.getPointAt(J/1200),lt=Math.abs(ht.x-O);ht.z>30&&lt<E&&(E=lt,V=J/1200)}const W=d.getPointAt(V),Y=Ft().crossVectors(d.getTangentAt(V),Ft(0,1,0)).normalize();W.addScaledVector(Y,2.7);for(let J=0;J<5;J++){const ht=J*Math.PI*2/5,lt=new Te([Ft(W.x,.22,W.z),Ft(W.x+Math.sin(ht)*.12,4.2+J%2*.6,W.z),Ft(W.x+Math.sin(ht)*.35,.24,W.z+Math.cos(ht)*.35)]),pt=new _e(new Sn(lt,28,.045,5,!1),w);pt.name="Riverbank fountain jet",i.add(pt)}}const U=[];for(let O=0;O<4;O++){const E=new ae;E.name="Creative river excursion boat",i.add(E),U.push(E);const V=new Qt(E);s("Boat rounded hull",new Ii(2.4,.65,5.7,3,.45),vt.yellow,0,.3,0,E),V.box(0,.57,0,2,.18,4.9,vt.orange);for(const W of[-1.6,0,1.6])V.box(0,.75,W,1.65,.55,.42,O%2?vt.green:vt.red);for(const W of[-.9,.9])for(const Y of[-1.9,1.9])V.box(W,.75,Y,.12,1.65,.12,vt.yellow);s("Boat canopy",new Ii(2.55,.23,5.5,2,.1),O%2?vt.green:vt.red,0,2.51,0,E);for(let W=0;W<4;W++)p(V,W%2?-.4:.4,.85,-1.2+Math.floor(W/2)*1.6,[vt.white,vt.red,vt.blue,vt.orange][W]);V.finish()}function K(O,E,V=1){const W=new ae;W.name="Miniature city skyline",W.position.set(O,.32,E),W.scale.setScalar(V),i.add(W);const Y=new Qt(W);Y.box(0,0,0,10,.2,8,"#bbd998");for(const[J,ht,lt,pt,Bt,Ot]of[[-3,0,1.25,1.25,9,vt.blue],[0,-1,1.4,1.4,14,"#75d0de"],[3,1,1.1,1.5,11,"#4cb8d8"],[1.9,-2,1.1,1.1,17,"#84d9df"],[-1,2.5,1.4,1.4,7,"#b6a6b6"]]){Y.box(J,.2,ht,lt,Bt,pt,Ot);for(let P=0;P<Bt/.6;P++)Y.box(J,.4+P*.6,ht+pt/2+.03,lt,.05,.04,"#d8e7db");for(const P of[-lt/2,lt/2])Y.box(J+P,.2,ht+pt/2+.05,.07,Bt,.07,vt.white);Y.cylinder(J,Bt+.2,ht,.08,1.8,vt.white)}Y.cylinder(-3.3,.2,-2.4,.2,10,"#c4a8a7");for(const[J,ht]of[[3.2,.85],[7.4,.65]])s("Miniature pearl sphere",new sn(ht,16,10),vt.pink,-3.3,J,-2.4,W);Y.finish()}K(49,-17,.83),K(-46,-61,.62);const ct=t.at(60,.33,4);ct.box(0,0,0,4.3,2.7,3.4,vt.blue),ct.box(0,2.7,0,4.8,.25,3.8,vt.navy);for(const O of[-1.2,1.2])ct.box(O,.6,1.74,1.45,1.4,.12,"#b3decb");function Mt(O,E,V,W=!1){if(t.at(O,.21,E,0,V).cylinder(0,0,0,.2,2.2,"#9b9e5c"),W)for(let J=0;J<3;J++)s("Creative island conifer",new pn((1.55-J*.3)*V,3*V,7),"#68a64d",O,(2.6+J*.9)*V,E);else{const J=s("Creative island rounded tree",new ii(1.7*V,1),"#7dbd4e",O,3.3*V,E);J.scale.y=1.4}}for(const[O,E,V]of[[-62,29,1],[-63,20,1.1],[-64,9,.8],[-62,-6,1],[-61,-24,.9],[-58,-41,1.1],[-46,-71,.9],[-32,-72,1.1],[-14,-72,1],[9,-70,.9],[36,-63,1.1],[49,-53,.8],[59,-41,1.1],[65,-27,1],[64,-9,.8],[63,4,.9],[58,34,.9],[45,37,.75],[29,37,.9],[-28,38,.9],[-42,36,1],[-38,-45,.9],[36,-46,.9],[-61,-50,1.1],[54,-67,1],[12,-68,.8]])Mt(O,E,V,(O+E)%3===0);for(let O=0;O<27;O++){const E=O%2?-1:1,V=E*(37.6+O%3*2.6),W=-30+O*7%58;E>0&&W>10||p(t,V,.33,W,[vt.red,vt.blue,vt.white,vt.pink][O%4],O*1.7)}for(const[O,E]of[[16,34],[-18,32],[48,-30],[-18,-35],[18,-34]])p(t,O,.35,E,vt.orange);return t.finish(),{world:i,update:O=>{ut.forEach((E,V)=>{const W=((O*24e-6-V*.0055)%1+1)%1;E.position.copy(H.getPointAt(W));const Y=H.getTangentAt(W),J=st(W),ht=Ft().crossVectors(Y,J).normalize();E.quaternion.setFromRotationMatrix(new be().makeBasis(J,ht,Y))}),G.position.y=29+Math.sin(O*15e-5)*12,G.rotation.y=O*8e-5,U.forEach((E,V)=>{const W=(O*6e-6+V/4+.08)%1,Y=d.getPointAt(W),J=d.getTangentAt(W);E.position.set(Y.x,.21,Y.z),E.rotation.y=Math.atan2(J.x,J.z)})}}}const fe=(i=0,t=0,e=0)=>new k(i,t,e),yt={green:"#299b47",darkGreen:"#17753c",lime:"#67c844",red:"#e44935",roof:"#f3df9b",cream:"#fff1d4",white:"#f6f4e8",gray:"#b9bfba",blue:"#187dbb",sky:"#9dcfdc",orange:"#ef9828",yellow:"#f6d652",grass:"#84b84a",pink:"#e9b4d2",aqua:"#a6dcd5",purple:"#b79acf"},ji={restaurant:[-82,0,-34.8],restaurantScale:[.95,1,.62],wharf:[-59,0,-60.5],wharfScale:[.95,1,.68],wharfYaw:-.18,restaurantTarget:[-46,8,-45],wharfTarget:[-60,3,-59]};function U3(){const i=new ae;i.name="Restaurant and river wharf",i.position.y=.55;const t=new Qt(i),e=new Map;function n(R,j,F,q=0,w=0,U=0,K=i){e.has(F)||e.set(F,new An({color:F,roughness:.45}));const ct=new _e(j,e.get(F));return ct.name=R,ct.position.set(q,w,U),ct.castShadow=!0,ct.receiveShadow=!0,K.add(ct),ct}function s(R,j,F,q,w,U=i){const K=new Be;j.forEach(([Mt,O],E)=>E?K.lineTo(Mt,-O):K.moveTo(Mt,-O)),K.closePath();const ct=new Qe(K,{depth:q,bevelEnabled:!1});return ct.rotateX(-Math.PI/2),n(R,ct,w,0,F,0,U)}function r(R,j,F,q,w,U,K,ct=i,Mt="#267b9e"){const O=document.createElement("canvas");O.width=j.length===1?256:1024,O.height=Math.round(O.width*q/F);const E=new Ui(O);E.colorSpace=Xe;const V=()=>{const Y=O.getContext("2d");Y.clearRect(0,0,O.width,O.height),Y.fillStyle=Mt,Y.font=`900 ${O.height*.77}px "PingFang SC", sans-serif`,Y.textAlign="center",Y.textBaseline="middle",Y.fillText(j,O.width/2,O.height*.53,O.width*.96),E.needsUpdate=!0};V(),document.fonts.load('900 130px "PingFang SC"').then(V,()=>{});const W=new _e(new Wn(F,q),new Tn({map:E,transparent:!0,side:ze,toneMapped:!1}));return W.name=R,W.position.set(w,U,K),ct.add(W),W}function o(R,j,F,q,w,U=0){const K=R.at(j,F,q,U,.38);for(const ct of[-.35,.35])K.box(ct,0,0,.58,1.15,.75,yt.blue);K.box(0,1.15,0,1.4,1.3,.85,w),K.cylinder(0,2.45,0,.5,.83,yt.yellow);for(const ct of[-.9,.9])K.box(ct,1.25,.15,.4,1,.5,w)}const a=Hh(),c=[];for(let R=0;R<1800;R++){const j=R/1800,F=a.getPointAt(j);if(F.x>-40)continue;const q=fe().crossVectors(a.getTangentAt(j),fe(0,1,0)).normalize().negate();F.addScaledVector(q,4.72+kh(F.x,F.z)),F.z+=gi.z,F.z>=-78.5&&F.z<-59&&c.push({point:F,outward:q})}c.sort((R,j)=>R.point.z-j.point.z);const l=c.map(({point:R})=>[R.x,R.z]),h=new Te([fe(-72,0,-88),fe(-88,0,-79),fe(-104,0,-64),fe(-113,0,-42),fe(-121,0,-16),fe(-133,0,1),fe(-140,0,7)]),f=new Te([fe(-72,0,-88),fe(-88,0,-79),fe(-101,0,-69),fe(-108,0,-66.5)]),p=[];for(let R=0;R<=180;R++){const j=R/180,F=h.getPointAt(j),q=h.getTangentAt(j);if(F.x>-83)continue;const w=fe(q.z,0,-q.x).normalize();F.addScaledVector(w,4.85),p.push([F.x,F.z])}function d(R,j,F,q){const w=[],U=[];for(let Mt=0;Mt<=240;Mt++){const O=Mt/240,E=f.getPointAt(O),V=f.getTangentAt(O),W=fe(V.z,0,-V.x).normalize();for(const Y of[-1,1])w.push(E.x+W.x*j*Y,F,E.z+W.z*j*Y);Mt<240&&U.push(Mt*2,Mt*2+1,Mt*2+2,Mt*2+1,Mt*2+3,Mt*2+2)}const K=new De;K.setAttribute("position",new he(w,3)),K.setIndex(U),K.computeVertexNormals();const ct=n(R,K,q);return ct.material.side=ze,ct}d("West riverbank",5.35,.11,"#83b763");const x=d("Restaurant western river branch",4.4,.185,"#32a9d3");x.material=new _o({color:"#32a9d3",roughness:.25,metalness:.08,clearcoat:.4,side:ze});for(let R=1;R<50;R++){const j=f.getPointAt(R/50),F=f.getTangentAt(R/50),q=j.clone().addScaledVector(F,-.7),w=j.clone().addScaledVector(F,.9);q.y=w.y=.22,t.beam(q,w,.025,.065,"#9cdeec")}s("Restaurant woodland lawn",[...l,[-40,-50],[-58,-39],[-59,2],[-107,9],[-133,10],...p.slice().reverse()],-.1,.18,yt.grass),s("Restaurant and wharf pedestrian plaza",[...l,[-39,-52],[-41,-43],[-60,-40],[-62,-17],[-72,-17],[-75,-22],[-103,-22],[-108,-36],[-99,-57],[-87,-68],...p.slice(0,26).reverse()],.09,.17,yt.cream),s("Theatre restaurant connecting walk",[[-77,-29],[-62,-36],[-57,-35],[-57,-19],[-66,-14],[-76,-19]],.1,.17,yt.cream);const g=new ae;g.name="Green crocodile restaurant",g.position.set(...ji.restaurant),g.scale.set(...ji.restaurantScale),i.add(g);const m=new Qt(g);m.box(0,.27,0,36.8,.35,38.8,"#c7c3a1"),m.box(0,.62,0,35.4,.06,37.4,"#d7d1b2"),m.box(0,.62,-18.7,36,7.9,.6,yt.green);for(const R of[-17.7,17.7])m.box(R,.62,0,.6,7.9,38,yt.green);m.box(-3.4,.62,18.7,29.2,7.9,.6,yt.green),m.box(16.6,.62,18.7,2.8,7.9,.6,yt.green),m.box(13.2,4.2,18.7,4,4.32,.6,yt.green);for(const R of[-10,0,10])for(const j of[-10,0,10]){m.cylinder(R,.68,j,.13,1.35,yt.gray),m.cylinder(R,2.03,j,1.2,.16,yt.roof);for(const F of[-1.65,1.65])m.box(R+F,.68,j,.6,.85,.6,yt.red),m.box(R+F,1.53,j-.3,.6,.6,.12,yt.red)}m.box(0,.63,-19.06,36,.72,.18,yt.red),m.box(-3.4,.63,19.06,29.2,.72,.18,yt.red),m.box(16.6,.63,19.06,2.8,.72,.18,yt.red);for(const R of[-18.06,18.06]){m.box(R,.63,0,.18,.72,38,yt.red);for(const j of[-18.7,-9.5,0,9.5,18.7])m.box(R,1.35,j,.2,7.15,.28,yt.darkGreen)}for(const R of[-17.7,-8.8,0,8.8,17.7])m.box(R,1.35,19.08,.28,7.15,.2,yt.darkGreen);n("Restaurant pale flat roof",new Xn(36.7,.42,38.7),yt.roof,0,8.64,0,g);for(const R of[-19.4,19.4])m.box(0,8.6,R,37.5,.95,.65,yt.red);for(const R of[-18.4,18.4])m.box(R,8.6,0,.65,.95,38.8,yt.red);m.box(0,8.87,0,35.7,.04,37.65,"#f5e4aa");function u(R,j,F){const q=new ae;q.name="Restaurant pointed arch window",q.position.set(R,2.45,j),q.rotation.y=F,g.add(q);const w=new Be;w.moveTo(-1.5,0),w.lineTo(1.5,0),w.quadraticCurveTo(1.05,1.6,0,2.8),w.quadraticCurveTo(-1.05,1.6,-1.5,0),n("Pale yellow pointed window surround",new Qe(w,{depth:.16,bevelEnabled:!1}),yt.roof,0,0,0,q),n("White pointed window glazing",new Ni(w),"#e3f1e5",0,.19,.17,q).scale.set(.76,.78,1);const K=new Qt(q);K.box(0,-.04,.05,3.3,.2,.38,yt.roof),K.finish()}for(const R of[-13.2,-5.8,1.6])u(R,19.13,0);for(const R of[-13,-5,3,11])u(18.13,R,Math.PI/2);for(const R of[-12,0,12])u(-18.13,R,-Math.PI/2);const M=new ae;M.name="Restaurant stepped green parapet",M.position.set(0,8.95,-18.8),g.add(M);const b=new Qt(M);for(let R=0;R<15;R++){const j=(R-7)*2.35,F=1.15+(7-Math.abs(R-7))*.38;b.box(j,0,0,2.38,F,.78,yt.green),b.box(j,F,0,2.42,.24,1,yt.red),R%2===0&&(n("Red parapet spike",new pn(.43,.92,4),yt.red,j,F+.68,0,M).rotation.y=Math.PI/4)}b.finish(),m.finish();const v=new ae;v.name="Crocodile chef entrance",v.position.set(13.2,.28,21.15),g.add(v);const I=new Qt(v);I.box(0,0,.4,8.2,.27,6.9,yt.white);for(let R=0;R<3;R++)I.box(0,.1+R*.18,3.8-R*.55,5.9,.18,1.2,yt.white);for(const R of[-2.72,2.72])I.box(R,.27,0,1.45,3.4,3.1,yt.white),I.box(R,3.67,0,1.65,1.6,3.3,yt.green);I.box(0,3.65,0,6.9,1.05,3.3,yt.white),I.box(0,4.7,-.3,6.45,3.4,3.2,yt.green),I.box(0,5.15,2,7.7,1.6,4.6,yt.darkGreen),I.box(0,5.72,2.1,7.9,1.4,4.8,yt.green),I.box(0,7.12,1.9,6.95,.52,4.35,yt.lime);for(const R of[-2.45,2.45])I.box(R,7.45,3.12,1.2,.62,1.1,yt.green),I.box(R,7.91,3.26,.39,.18,.35,yt.darkGreen),I.box(R*.88,7.8,-.15,2.35,2.95,2.6,yt.green),n("Chef white eye",new sn(1.12,24,16),yt.white,R*.7,9.07,1.3,v).scale.set(.85,1.05,.5),n("Chef eye pupil",new sn(.48,16,10),"#233a2d",R*.7+.1,9.12,1.82,v).scale.set(.7,1,.32),n("Chef eye highlight",new sn(.14,10,8),yt.white,R*.7+.19,9.29,1.97,v);I.box(0,5.5,4.43,6.6,.17,.12,"#255d36");for(const R of[-2.8,2.8])I.box(R,5.25,4.4,.35,.47,.25,yt.white);for(const R of[-3.9,3.9])I.beam(fe(R*.7,5.65,-.2),fe(R*1.24,4.7,1.15),1.2,1.2,yt.green),I.box(R*1.24,3.85,1.15,1.7,1.45,1.6,yt.green);I.box(0,4.9,1.5,1.35,.5,.2,yt.red),I.box(-.75,4.82,1.5,.35,.9,.2,yt.red),I.box(.75,4.82,1.5,.35,.9,.2,yt.red),I.cylinder(0,10.15,-.38,2.9,.55,yt.white),I.cylinder(0,10.7,-.38,3,3.35,"#e1e4da");for(let R=0;R<18;R++){const j=R*Math.PI/9;I.cylinder(Math.sin(j)*2.86,10.85,-.38+Math.cos(j)*2.86,.25,3.15,yt.white)}I.cylinder(0,13.92,-.38,3.12,.46,yt.white),I.cylinder(0,14.38,-.38,2.86,.18,yt.white);for(const R of[-1,1]){const j=I.at(R*5.25,0,1.55,R*.12);if(j.box(0,.27,0,1.8,1.05,1.8,yt.green),j.cylinder(0,1.32,0,.31,5.45,"#a67b3d"),j.box(0,6.77,0,.43,1.45,.32,"#d7ddd7"),R<0){j.box(0,8.05,0,2.45,.8,.35,yt.white);for(const F of[-1,-.33,.33,1])j.beam(fe(F,8.4,0),fe(F*1.2,10.5,0),.29,.35,yt.white)}else{j.box(0,8.05,0,2.35,3.55,.35,yt.white);for(const F of[-.65,0,.65])j.box(F,8.75,.181,.24,2.1,.025,"#abb8af")}}I.finish(),r("Restaurant entrance lettering","餐 厅",3.5,.9,0,4.17,1.72,v,yt.darkGreen);const S=new ae;S.name="Three canopy river boat station",S.position.set(...ji.wharf),S.rotation.y=ji.wharfYaw,S.scale.set(...ji.wharfScale),i.add(S);const A=new Qt(S);A.box(0,.27,0,22.5,.2,19.6,"#d5d8bb"),A.box(0,.47,0,21.9,.04,19,yt.cream);const C=[{name:"Green wharf canopy",x:1.8,z:-4.6,width:20,depth:9.7,y:6.2,edge:yt.green,fill:"#b9dc9c"},{name:"Orange wharf canopy",x:-1.3,z:-.7,width:22,depth:10.8,y:6.7,edge:yt.orange,fill:"#f5d39d"},{name:"Blue wharf canopy",x:2,z:4.2,width:19.5,depth:9.7,y:7.2,edge:yt.blue,fill:yt.sky}];for(const R of C){const j=new ae;j.name=R.name,j.position.set(R.x,0,R.z),S.add(j);const F=new Qt(j);for(const q of[-R.width/2+.55,R.width/2-.55])for(const w of[-R.depth/2+.55,R.depth/2-.55])F.box(q,.51,w,.31,R.y-.51,.31,"#d3d8c9"),F.box(q,.51,w,.58,.25,.58,yt.gray);F.box(0,R.y,0,R.width,.32,R.depth,R.edge),F.box(0,R.y+.32,0,R.width-.48,.07,R.depth-.48,R.fill);for(const q of[-R.width/2+.1,R.width/2-.1])F.box(q,R.y+.32,0,.2,.26,R.depth,R.edge);for(const q of[-R.depth/2+.1,R.depth/2-.1])F.box(0,R.y+.32,q,R.width,.26,.2,R.edge);if(R.edge===yt.blue){for(let q=0;q<19;q++)for(const w of[-R.depth/2,R.depth/2])F.cylinder(-9+q,7.52,w,.28,.22,yt.blue);for(let q=1;q<9;q++)for(const w of[-R.width/2,R.width/2])F.cylinder(w,7.52,-4.85+q,.28,.22,yt.blue)}F.finish()}const _=A.at(0,0,-1.2);for(const R of[-4.1,4.1])_.box(R,.51,10.7,.78,7.7,.78,yt.red);_.box(0,7.68,10.7,10.2,.57,1.2,yt.orange),_.box(0,8.25,10.25,10.8,.23,3.4,yt.orange);for(let R=0;R<15;R++)_.box(-4.95+R*.71,8.48,10.25,.36,.21,3.4,"#f8bb50");_.box(0,6.34,10.75,7.5,1.12,.14,yt.white),r("River boat station sign","乐高乐园游船",7.1,.83,0,6.9,9.65,S);for(let R=0;R<4;R++){const j=6.5-R*3;for(let F=0;F<7;F++){const q=-7+F*2.2;A.cylinder(q,.51,j,.07,1.36,yt.blue)}for(const F of[1.17,1.86])A.beam(fe(-7,F,j),fe(6.2,F,j),.09,.09,yt.blue);if(R<3){const F=R%2?-7:6.2;for(const q of[1.17,1.86])A.beam(fe(F,q,j),fe(F,q,j-3),.09,.09,yt.blue)}}A.box(0,.4,-10.4,19,.19,2.4,"#c0af83");for(let R=0;R<30;R++)A.box(-9+R*.62,.6,-10.4,.065,.035,2.4,"#e1d4b0");for(const R of[-8.7,8.7])A.cylinder(R,.15,-11.35,.18,1.6,yt.white),A.cylinder(R,1.75,-11.35,.24,.17,yt.blue);for(const[R,j]of[[-4,4],[-2,4],[2,1],[3,-2],[-4,-4],[1,-4]])o(A,R,.52,j,[yt.red,yt.orange,yt.white][Math.abs(R)%3]);A.finish();const y=new ae;y.name="Colorful wharf sculpture",y.position.set(-77,.27,-70.5),y.rotation.y=-.08,y.scale.setScalar(.82),i.add(y);const N=new Qt(y);N.box(0,0,0,5.2,.28,4.3,yt.green);for(const[R,j,F,q,w,U]of[[0,.28,0,2,1,yt.blue],[-1,1.3,0,1,1,yt.pink],[1,2,0,1,1,yt.yellow],[0,3.2,0,1,1,yt.lime],[.4,4.4,0,1,1,yt.orange]])N.brick(R,j,F,q,w,U,1.15);N.cylinder(0,5.55,0,.7,.6,yt.yellow),N.cylinder(0,6.15,0,.5,.45,yt.red);for(const R of[-1,1])N.beam(fe(R,3.7,0),fe(R*3.3,4.9,0),.42,.48,R<0?yt.blue:yt.green),N.box(R*3.3,4.75,0,.5,2,.5,R<0?yt.red:yt.orange),N.cylinder(R*3.3,6.75,0,.43,.35,yt.yellow);const B=n("Sculpture toy wheel",new ei(.94,.22,8,24),yt.blue,0,1.75,1.16,y);B.rotation.z=.3;const H=new Be;H.moveTo(-4.8,0),H.lineTo(4.8,0),H.lineTo(4.8,2),H.quadraticCurveTo(0,3.65,-4.8,2),H.closePath(),n("Curved riverside sign",new Qe(H,{depth:.2,bevelEnabled:!1}),yt.white,0,7.3,-.5,y),["奇","趣","积","木","城"].forEach((R,j)=>r("Colorful park sign letter",R,1.4,1.8,(j-2)*1.65,8.65,-.27,y,[yt.green,yt.purple,yt.blue,yt.red,yt.aqua][j]));for(const R of[-3.5,3.5])N.box(R,0,-.55,.19,7.8,.19,yt.gray);N.finish();const $=new Te([fe(-124,0,5),fe(-109,0,-14),fe(-103.5,0,-36),fe(-99,0,-53),fe(-87,0,-64),fe(-77,0,-63),fe(-78,0,-55.5),fe(-73,0,-51.4),fe(-67,0,-51.4),fe(-60,0,-49),fe(-53,0,-46)]);function at(R,j,F,q){const w=[];for(const K of[-1,1])for(let ct=0;ct<=120;ct++){const Mt=K<0?ct/120:1-ct/120,O=$.getPointAt(Mt),E=$.getTangentAt(Mt);w.push([O.x+E.z*j/2*K,O.z-E.x*j/2*K])}const U=s(R,w,F,.055,q);U.userData.width=j,U.userData.centerline=Array.from({length:121},(K,ct)=>$.getPointAt(ct/120).toArray())}at("Restaurant road sidewalks",10.5,.19,yt.cream),at("Curving road behind restaurant",8,.25,"#bdbba8");const ut=Math.ceil($.getLength()/2.4);for(let R=0;R<ut;R++){const j=R/ut,F=$.getPointAt(j),q=$.getPointAt(Math.min(1,j+.4/ut));F.y=q.y=.312,t.beam(F,q,.04,.12,yt.white)}function nt(R,j,F){const q=new ae;q.name="Orange garden gateway pillar",q.position.set(R,.27,j),q.rotation.y=F,i.add(q);const w=new Qt(q);w.box(0,0,0,3.8,.38,3.8,"#aaa5ad"),w.box(0,.38,0,3.3,.5,3.3,"#b9b3bd"),w.box(0,.88,0,2.55,8.8,2.55,yt.orange),w.box(0,9.68,0,2.9,.34,2.9,yt.green),n("Green gateway pyramid cap",new pn(2.2,1.05,4),yt.green,0,10.48,0,q).rotation.y=Math.PI/4,w.cylinder(0,11,0,.43,.46,yt.green);for(const U of[0,Math.PI/2,Math.PI]){const K=w.at(0,0,0,U);K.box(0,5.7,1.295,.7,1.2,.06,"#273a28"),K.box(0,7,1.295,.72,.7,.06,"#273a28"),K.beam(fe(-.36,6.5,1.3),fe(-.83,7.02,1.3),.23,.07,"#273a28"),K.beam(fe(.36,6.5,1.3),fe(.8,6.1,1.3),.23,.07,"#273a28"),K.box(-.28,4.55,1.3,.27,1.15,.07,"#273a28"),K.box(.28,4.55,1.3,.27,1.15,.07,"#273a28");for(const[ct,Mt]of[[-.65,2.6],[.72,3.1],[-.8,8.3]])K.box(ct,Mt,1.3,.33,.42,.07,yt.darkGreen)}w.finish()}nt(-87,-70,-.08),nt(-87,-58,-.08);for(const R of[-70,-58]){t.box(-91.2,.27,R,5.2,.55,2.3,"#afaab5"),t.box(-91.2,1.8,R,4.8,2.3,.18,yt.white);for(const F of[-1.8,1.8])t.box(-91.2+F,.82,R,.14,1,.14,yt.gray);r("Gateway welcome board","LEGOLAND",4.4,1.5,-91.2,3,R+.12)}function bt(R,j,F=0){const q=t.at(R,.28,j,F);for(const w of[-3.7,3.7])for(const U of[-1,1])q.box(w,0,U,.15,3.1,.15,yt.white);q.box(0,3.1,0,8.1,.17,2.9,yt.white);for(let w=0;w<4;w++)q.box((w-1.5)*1.95,3.27,0,1.84,.07,2.6,[yt.aqua,yt.pink,yt.purple,yt.aqua][w]);q.box(0,.25,.7,6.8,.5,.65,"#c9cbb5")}bt(-60,-37,Math.PI/2),bt(-42,-57,-.18),bt(-72,-16,Math.PI/2-.15);for(let R=0;R<c.length;R+=8){const{point:j,outward:F}=c[R];if(j.z<-67||j.x<-43)continue;const q=j.clone().addScaledVector(F,3);for(let w=0;w<3;w++)(R+w)%4!==0&&t.box(q.x+F.x*w*1.1,.27,q.z+F.z*w*1.1,1.04,.025,1.04,[yt.aqua,"#dce599",yt.pink,yt.purple][(R+w)%4])}for(let R=0;R<17;R++){const j=-73+R*2.1,F=-48+R%3*1.1;if(!(j<-48))for(let q=0;q<3;q++)(R+q)%4&&t.box(j,.28,F+q*1.05,1,.025,1,[yt.aqua,yt.pink,"#e4e8a6"][R%3])}for(const[R,j]of[[-65,-20],[-61.5,-30],[-74,-47],[-41,-50],[-47,-43],[-83,-55.5],[-97,-48],[-101,-26],[-94,-19],[-111,-30],[-121,-10]])t.cylinder(R,.28,j,.12,5.7,yt.white),t.cylinder(R,5.98,j,.37,.2,yt.white),n("White garden globe lamp",new sn(.4,12,8),"#fff8c9",R,6.37,j);const Rt=[];function z(R,j,F=1,q=!1){if(t.at(R,.12,j,0,F).cylinder(0,0,0,.17,2.7,"#aaa070"),q)for(let U=0;U<3;U++)n("Restaurant garden cypress",new pn((1.45-U*.28)*F,3.6*F,9),U%2?"#68a945":"#78b84a",R,(3+U*.9)*F,j);else for(const[U,K,ct,Mt]of[[0,3.7,0,1.9],[-1,3.6,.2,1.25],[.8,4.5,.1,1.3],[.1,5,-.2,1.25]])Rt.push({matrix:new be().compose(fe(R+U*F,K*F,j+ct*F),new En,fe(Mt*F,Mt*F*1.12,Mt*F)),color:K>4?"#81b94a":"#67a544"})}for(let R=0;R<4;R++)for(let j=0;j<8;j++){const F=-103+j*4.5+R%2*1.1,q=-14+R*4.7;F>-73&&q<-4||z(F,q,.85+(j*7+R*3)%5*.1,(j+R)%5===0)}for(const[R,j,F,q]of[[-101,-20,.9,1],[-96,-19,1.05,0],[-87,-18,1.1,0],[-79,-17,.8,1],[-69,-13,.85,0],[-69,-71,.7,1],[-81,-74,.8,1],[-84,-73,.8,0],[-111,-19,.8,1],[-108,-6,1,0],[-119,1,1,0]])z(R,j,F,!!q);const G=new ii(1,1);for(const R of["#81b94a","#67a544"]){const j=Rt.filter(q=>q.color===R),F=new go(G,new An({color:R,roughness:.8}),j.length);j.forEach((q,w)=>F.setMatrixAt(w,q.matrix)),F.name="Restaurant woodland foliage",F.castShadow=!0,F.receiveShadow=!0,i.add(F)}for(const[R,j,F]of[[0,-69,-18],[1,-67,-19],[2,-64,-39],[3,-68,-48],[4,-56,-47],[5,-58,-51],[6,-55,-50],[7,-48,-48],[8,-88,-64],[9,-90,-64],[10,-100,-42],[11,-43,-46],[12,-79,-23],[13,-78,-22],[14,-74,-62],[15,-45,-57]])o(t,j,.28,F,[yt.red,yt.white,yt.blue,yt.orange][R%4],R*.8);return t.finish(),{world:i,update:R=>{}}}const qt=(i=0,t=0,e=0)=>new k(i,t,e),X={cream:"#fff0d2",white:"#f5f4e7",red:"#dc4330",roof:"#cf3625",blue:"#167dbb",navy:"#205689",aqua:"#90d1d7",yellow:"#f5d04d",orange:"#eeb342",green:"#70aa4a",grass:"#9dc352",gray:"#c6c5b4",road:"#bdbbad",asphalt:"#42474b",black:"#253039",pink:"#d67dbd"},cn={origin:[-143,.55,-59],yaw:Math.PI/2,scale:.86,center:[-129,4,-57],coast:[-134,1,-50],driving:[-143,3,-89],rescue:[-188,5,-32]};function N3(){const i=new ae;i.name="LEGO City district",i.position.set(...cn.origin),i.rotation.y=cn.yaw,i.scale.set(cn.scale,1,cn.scale);const t=new Qt(i),e=new Map,n=[];function s(L,Z,ot,_t=0,Tt=0,Vt=0,Gt=i){e.has(ot)||e.set(ot,new An({color:ot,roughness:.43}));const te=new _e(Z,e.get(ot));return te.name=L,te.position.set(_t,Tt,Vt),te.castShadow=!0,te.receiveShadow=!0,Gt.add(te),te}function r(L,Z,ot,_t,Tt,Vt=i,Gt=[]){const te=new Be;Z.forEach(([Ee,xe],Ne)=>Ne?te.lineTo(Ee,-xe):te.moveTo(Ee,-xe)),te.closePath();for(const Ee of Gt){const xe=new mr;Ee.forEach(([Ne,Ze],He)=>He?xe.lineTo(Ne,-Ze):xe.moveTo(Ne,-Ze)),xe.closePath(),te.holes.push(xe)}const jt=new Qe(te,{depth:_t,bevelEnabled:!1});return jt.rotateX(-Math.PI/2),s(L,jt,Tt,0,ot,0,Vt)}function o(L,Z,ot,_t=0){const Tt=new ae;return Tt.name=L,Tt.position.set(Z,0,ot),Tt.rotation.y=_t,i.add(Tt),Tt}function a(L,Z,ot,_t,Tt,Vt,Gt,te=i,jt=X.navy,Ee="transparent"){const xe=document.createElement("canvas");xe.width=1024,xe.height=Math.round(1024*_t/ot);const Ne=xe.getContext("2d");Ee!=="transparent"&&(Ne.fillStyle=Ee,Ne.fillRect(0,0,xe.width,xe.height)),Ne.fillStyle=jt,Ne.textAlign="center",Ne.textBaseline="middle",Ne.font=`900 ${xe.height*.75}px "PingFang SC", Arial, sans-serif`,Ne.fillText(Z,512,xe.height*.53,980);const Ze=new Ui(xe);Ze.colorSpace=Xe;const He=new _e(new Wn(ot,_t),new Tn({map:Ze,transparent:!0,side:ze,toneMapped:!1}));return He.name=L,He.position.set(Tt,Vt,Gt),te.add(He),He}function c(L,Z,ot,_t,Tt,Vt=i,Gt=200){const te=[];for(const jt of[-1,1])for(let Ee=0;Ee<=Gt;Ee++){const xe=jt<0?Ee/Gt:1-Ee/Gt,Ne=Z.getPointAt(xe),Ze=Z.getTangentAt(xe);te.push([Ne.x+Ze.z*ot/2*jt,Ne.z-Ze.x*ot/2*jt])}return r(L,te,_t,.045,Tt,Vt)}function l(L,Z,ot,_t,Tt,Vt=0,Gt=.38){const te=L.at(Z,ot,_t,Vt,Gt);for(const jt of[-.34,.34])te.box(jt,0,0,.58,1.15,.75,X.navy);te.box(0,1.15,0,1.4,1.3,.85,Tt),te.cylinder(0,2.45,0,.5,.85,X.yellow);for(const jt of[-.9,.9])te.box(jt,1.25,.1,.4,1,.48,Tt)}function h(L,Z,ot,_t,Tt=1.8,Vt=2.25){L.box(Z,ot,_t,Tt+.3,Vt+.3,.18,X.white),L.box(Z,ot+.14,_t+.105,Tt,Vt,.045,"#80b6c5"),L.box(Z,ot+.14,_t+.14,.1,Vt,.035,X.white),L.box(Z,ot+Vt*.55,_t+.14,Tt,.1,.04,X.white)}function f(L,Z,ot=0){const _t=t.at(L,.3,Z,ot);for(const Tt of[-1.9,1.9])for(const Vt of[-.85,.85])_t.box(Tt,0,Vt,.13,2.45,.13,X.white);_t.box(0,2.45,0,4.4,.16,2.2,X.white),_t.box(0,2.61,0,4,.07,1.9,"#666e73"),_t.box(0,.2,.45,3.7,.5,.6,X.gray)}function p(L,Z){t.cylinder(L,.28,Z,.1,5.1,X.white),s("City globe lamp",new sn(.33,10,8),"#fff7c7",L,5.65,Z)}const d=[];function x(L,Z,ot=1,_t=!1,Tt=.2){if(t.at(L,Tt,Z,0,ot).cylinder(0,0,0,.17,2.65,"#a59564"),_t)for(let Vt=0;Vt<5;Vt++)for(let Gt=0;Gt<5;Gt++){const te=Gt*Math.PI*2/5+Vt*.7,jt=(1.05-Vt*.17)*ot;d.push({matrix:new be().compose(qt(L+Math.cos(te)*jt*.5,Tt+(2.3+Vt*.65)*ot,Z+Math.sin(te)*jt*.5),new En,qt(jt,jt*1.15,jt)),color:Vt%2?"#8cbd50":"#71a943"})}else for(const[Vt,Gt,te,jt]of[[0,3.8,0,1.85],[-.8,3.7,.3,1.2],[.8,4.1,0,1.2],[.1,5,-.1,1.2]])d.push({matrix:new be().compose(qt(L+Vt*ot,Tt+Gt*ot,Z+te*ot),new En,qt(jt*ot,jt*ot*1.12,jt*ot)),color:Gt>4?"#8cbd50":"#71a943"})}function g(L,Z){const ot=t.at(L,.3,Z);ot.cylinder(0,0,0,.32,1.35,X.red),ot.cylinder(0,1.35,0,.42,.22,X.red),ot.box(0,.65,0,1.2,.4,.35,X.red)}function m(L,Z,ot,_t=1,Tt=!1){const Vt=new ae;Vt.name=L,Vt.scale.setScalar(_t),ot.add(Vt);const Gt=new Qt(Vt);Gt.box(0,.3,0,1.8,.35,3.1,X.black),Gt.box(0,.65,0,1.95,.65,3.25,Z),Gt.box(0,1.3,1,1.9,.25,1.2,Z),Gt.box(0,1.32,-.4,1.8,.62,.24,Z),Gt.box(0,1.3,-1.3,1.9,.3,.5,Z);for(const te of[-.99,.99])for(const jt of[-.95,1.05]){const Ee=s("City vehicle wheel",new Pe(.37,.37,.22,12),X.black,te,.47,jt,Vt);Ee.rotation.z=Math.PI/2;const xe=s("City wheel hub",new Pe(.18,.18,.235,12),X.gray,te,.47,jt,Vt);xe.rotation.z=Math.PI/2}if(Gt.box(0,.92,1.65,1.7,.22,.09,X.white),Gt.box(0,1.2,.7,1.6,.75,.08,X.aqua),l(Gt,0,.85,-.35,X.blue,0,.37),Tt){Gt.box(0,1.9,-.25,1.65,.2,2.3,X.white);for(const te of[-.7,.7])Gt.box(te,2.1,-.25,.12,.17,2.8,X.gray);for(let te=0;te<7;te++)Gt.box(0,2.12,-1.4+te*.4,1.4,.12,.11,X.gray);Gt.box(0,2.18,1.1,1.4,.25,.4,X.blue)}return Gt.finish(),Vt}const u=[[-45,-29],[-27,-29],[-17,-22],[-8,-24],[2,-31],[13,-28],[18,-18],[17,-4],[18,12],[19,30],[10,36],[-31,36],[-45,29],[-49,12],[-49,-13]];r("City district lawn",[[-94,-83],[57,-85],[100,-65],[100,0],[86,41],[58,44],[45,36],[14,39],[-10,48],[-53,50],[-88,30],[-98,-7]],-.08,.18,X.grass),r("City pedestrian precinct",[[-88,-73],[-50,-77],[55,-76],[94,-55],[93,-7],[80,35],[55,38],[49,19],[26,26],[12,33],[5,40],[-34,47],[-82,30],[-90,-3]],.11,.16,X.cream,i,[u]);const M=new Te([qt(-63,0,35),qt(-58,0,19),qt(-57,0,-10),qt(-51.5,0,-24),qt(-43,0,-34),qt(-21,0,-34),qt(9,0,-35),qt(23,0,-43),qt(40,0,-46),qt(58,0,-45)]);c("City broad boulevard",M,9.3,.285,X.road);const b=new Te([qt(-63,0,35),qt(-50,0,42),qt(-26,0,44),qt(-12,0,44),qt(-4,0,43)],!1,"catmullrom",.15);c("Coast guard south boulevard",b,9.3,.285,X.road);for(const L of[M,b]){const Z=Math.ceil(L.getLength()/2.5);for(let ot=0;ot<Z;ot++){const _t=L.getPointAt(ot/Z),Tt=L.getPointAt(Math.min(1,(ot+.42)/Z));_t.y=Tt.y=.342,t.beam(_t,Tt,.035,.1,X.white)}}r("Coast guard lagoon coping",u.map(([L,Z])=>[L*1.025,Z*1.025]),.27,.15,X.white,i,[u]);const v=r("Coast guard academy lagoon",u,.29,.035,"#21b9ec");v.material=new _o({color:"#21b9ec",roughness:.55,clearcoat:.16});function I(L,Z){let ot=!1;for(let _t=0,Tt=u.length-1;_t<u.length;Tt=_t++){const[Vt,Gt]=u[_t],[te,jt]=u[Tt];Gt>Z!=jt>Z&&L<(te-Vt)*(Z-Gt)/(jt-Gt)+Vt&&(ot=!ot)}return ot}const S=new _h({color:"#8cdef3",transparent:!0,opacity:.22,depthWrite:!1});for(let L=0;L<17;L++){const Z=[];for(let _t=0;_t<210;_t++){const Tt=-48+_t*.33,Vt=-28+L*4+Math.sin(Tt*.21+L*1.7)*1.4,Gt=Tt+.33,te=-28+L*4+Math.sin(Gt*.21+L*1.7)*1.4;I(Tt,Vt)&&I(Gt,te)&&Z.push(qt(Tt,.334,Vt),qt(Gt,.334,te))}const ot=new Ku(new De().setFromPoints(Z),S);ot.name="Lagoon winding surface ripple",i.add(ot)}const A=new Te([qt(8,0,33),qt(10,0,39),qt(10,0,45),qt(9,0,49)]),C=L=>.325-.14*qn.smoothstep(L,.6,1);function _(L,Z,ot,_t){const Tt=[],Vt=[];for(let jt=0;jt<=100;jt++){const Ee=jt/100,xe=A.getPointAt(Ee),Ne=A.getTangentAt(Ee);for(const Ze of[-1,1])Tt.push(xe.x+Ne.z*Z/2*Ze,C(Ee)+ot,xe.z-Ne.x*Z/2*Ze);jt<100&&Vt.push(jt*2,jt*2+2,jt*2+1,jt*2+1,jt*2+2,jt*2+3)}const Gt=new De;Gt.setAttribute("position",new he(Tt,3)),Gt.setIndex(Vt),Gt.computeVertexNormals();const te=s(L,Gt,_t);return te.material.side=ze,te}_("City connecting riverbank",11,-.07,X.green);const y=_("City lagoon outlet",9,0,"#33b6de");y.material=v.material;for(let L=0;L<3;L++){const Z=.68+L*.055,ot=A.getPointAt(Z),_t=A.getTangentAt(Z),Tt=qt(_t.z,0,-_t.x),Vt=ot.clone().addScaledVector(Tt,-3.8),Gt=ot.clone().addScaledVector(Tt,3.8);Vt.y=Gt.y=C(Z)+.035,t.beam(Vt,Gt,.085,.25,X.white);for(let te=0;te<12;te++){const jt=ot.clone().addScaledVector(Tt,-3.65+te*.66).addScaledVector(_t,.55),Ee=s("City cascade foam",new sn(.23,8,6),"#daf8f4",jt.x,C(Z)+.02,jt.z);Ee.scale.set(1,.2,1.7),Ee.castShadow=!1}}const N=(L,Z)=>qt((cn.origin[2]-Z)/cn.scale,.31,(L-cn.origin[0])/cn.scale),B=new Te([N(-106.02,-55.56),N(-101,-54),N(-99,-53)],!1,"catmullrom",.12),H=[],st=[];for(let L=0;L<=80;L++){const Z=L/80,ot=B.getPointAt(Z),_t=B.getTangentAt(Z),Tt=qt(_t.z,0,-_t.x).normalize();for(const Vt of[-1,1]){const Gt=ot.clone().addScaledVector(Tt,4/cn.scale*Vt);H.push(Gt.x,Gt.y,Gt.z)}if(L<80&&st.push(L*2,L*2+2,L*2+1,L*2+1,L*2+2,L*2+3),L<80){const Vt=B.getPointAt((L+1)/80),Gt=B.getTangentAt((L+1)/80),te=qt(Gt.z,0,-Gt.x).normalize();for(const jt of[-1,1]){const Ee=ot.clone().addScaledVector(Tt,4.15/cn.scale*jt),xe=Vt.clone().addScaledVector(te,4.15/cn.scale*jt);t.beam(Ee,xe,.18,.34,X.white)}}if(L%5===0&&L<79){const Vt=ot.clone(),Gt=B.getPointAt((L+2)/80);Vt.y+=.018,Gt.y+=.018,t.beam(Vt,Gt,.035,.1,X.white)}}const $=new De;$.setAttribute("position",new he(H,3)),$.setIndex(st),$.computeVertexNormals();const at=s("City gateway connecting road",$,X.road);at.material.side=ze,at.userData.width=8,at.userData.centerline=Array.from({length:81},(L,Z)=>B.getPointAt(Z/80).toArray());const ut=o("Coast guard academy station",-17,6),nt=new Qt(ut);nt.box(0,.4,0,29,.3,11.8,X.orange);for(const L of[-13.4,-4.5,4.5,13.4])for(const Z of[-5.1,5.1])nt.box(L,.7,Z,.28,5.1,.28,X.orange);for(let L=0;L<3;L++){const Z=(L-1)*3.9,ot=5.9+(L===1?.35:0),_t=L===1?31:28;nt.box(0,ot,Z,_t,.23,3.7,X.orange),nt.box(0,ot+.23,Z,_t-.55,.1,3.12,"#edf3d8");for(const Tt of[-1,1])nt.box(0,ot+.23,Z+Tt*1.74,_t,.26,.18,"#f7b428"),nt.box(Tt*(_t/2-.1),ot+.23,Z,.2,.26,3.6,"#f7b428");nt.box(0,ot-.17,Z+1.8,_t,.14,.12,X.blue)}for(const L of[-3.9,3.9]){nt.box(0,.75,L,20,.15,.18,X.blue);for(let Z=0;Z<12;Z++)nt.box(-9+Z*1.65,.9,L,.08,1,.08,X.blue);nt.box(0,1.9,L,20,.08,.08,X.blue)}a("Coast guard academy sign","海岸警卫学院",14,1.15,0,4.45,4.3,ut,X.navy,X.white),nt.finish();const bt=[{name:"Northern branching training jetty",points:[[-39,-20],[-37,-20],[-37,-12],[-34,-9],[-27,-9],[-23,-14],[-23,-19],[-25,-21],[-25,-24],[-23,-25],[-21,-23],[-21,-19],[-20,-14],[-16,-11],[-15,-7],[-8,-7],[-5,-9],[-5,-18],[-3,-18],[-3,-9],[-1,-6],[-1,-3],[-4,-2],[-7,-4],[-30,-4],[-31,0],[-35,2],[-38,0],[-39,-5]],trees:[[-35,-6],[-20,-7],[-4,-6]]},{name:"Southern branching training jetty",points:[[-37,17],[-33,16],[-31,19],[-10,19],[-5,16],[-2,17],[0,21],[0,29],[4,33],[3,35],[-2,32],[-4,25],[-8,23],[-12,24],[-14,29],[-19,30],[-25,26],[-30,26],[-30,31],[-33,33],[-33,35],[-35,35],[-36,32],[-38,30],[-39,21]],trees:[[-34,22],[-21,22],[-5,20]]}];for(const L of bt){r(L.name,L.points,.35,.5,"#f3b446"),L.trees.forEach(([Z,ot])=>x(Z,ot,.9,!0,.85));for(let Z=0;Z<L.points.length;Z+=3){const[ot,_t]=L.points[Z];t.cylinder(ot,.05,_t,.15,.55,"#bb8e38")}}for(const[L,Z]of[[-23,-23],[-18,33]])r("Lagoon tree island",[[L-1.8,Z-1.8],[L+1.4,Z-2],[L+2,Z],[L+1.4,Z+2],[L-1.5,Z+2],[L-2,Z]],.35,.45,X.orange),x(L,Z,.9,!1,.8);for(const L of[-1,15])t.box(-7,.55,L,2,.17,8,X.white);t.box(-41,.34,6,14,.13,2.4,X.white);const Rt=o("Coast guard red boathouse",-20,-27),z=new Qt(Rt);z.box(0,.36,0,10.5,3.9,5.6,X.red);const G=s("Boathouse sloped charcoal roof",new Xn(11.6,.35,7),"#484546",0,4.9,0,Rt);G.rotation.x=.15,z.box(0,5.05,0,1.8,.7,.7,X.gray);for(const L of[-4.8,0,4.8])z.box(L,5,0,.22,1,.22,X.red);for(let L=0;L<14;L++)z.box(-3.5+L*.52,.4,2.34,.27,.45,.1,L%2?X.white:X.black);z.finish(),r("Marine training peninsula",[[8,-31],[17,-29],[19,-19],[18,0],[19,19],[10,22],[5,10],[8,0],[4,-7]],.24,.28,X.white),r("Marine training blue apron",[[9,-29],[15,-27],[17,-18],[16,0],[17,17],[11,19],[8,10],[11,0],[7,-7]],.52,.04,"#a1d9e9");const R=o("Coast guard red white lighthouse",6,5),j=new Qt(R);j.cylinder(0,.28,0,1.55,.18,X.white);for(let L=0;L<5;L++)j.cylinder(0,.45+L*1.1,0,1.15,1.1,L%2?X.white:X.red);j.cylinder(0,5.95,0,1.35,.25,X.white),j.cylinder(0,6.2,0,.8,1.15,X.yellow),j.cylinder(0,7.35,0,1.15,.23,X.white),j.cylinder(0,7.58,0,.12,1,X.white),j.finish();const F=o("Coast guard lookout and slide",12,-21),q=new Qt(F);for(const L of[-2,2])for(const Z of[-1.8,1.8])q.box(L,.56,Z,.22,4.7,.22,X.navy);q.box(0,5.15,0,5,.25,4.6,X.white),q.box(0,5.4,0,3.6,2.3,3.4,X.white);for(const L of[-1.4,0,1.4])q.box(L,5.75,1.75,1.1,1.3,.08,X.aqua);q.box(0,7.7,0,4.3,.23,4,X.blue),q.cylinder(0,7.93,0,.11,1.4,X.gray),q.box(.6,8.75,0,1.2,.5,.08,X.yellow);for(const L of[-2.3,2.3])for(const Z of[-2.1,2.1])q.box(L,5.4,Z,.12,1.3,.12,X.white),q.cylinder(L,6.7,Z,.16,.16,X.yellow);for(const L of[-2.1,2.1])q.box(0,6.55,L,4.6,.12,.12,X.white);const w=s("Lookout roof roundel",new xo(.8,1.15,32),X.white,0,7.95,0,F);w.rotation.x=-Math.PI/2;const U=new Te([qt(-1,8,-1),qt(-2.7,8.3,-2),qt(-3,7,-.5),qt(-2,6.5,0)]);s("Lookout upper blue tube",new Sn(U,20,.38,10,!1),X.blue,0,0,0,F);for(let L=0;L<8;L++)q.box(-2.6,.7+L*.55,-2.7+L*.56,1.25,.18,.8,X.gray);const K=new Te([qt(2.1,5.3,0),qt(3.5,4.5,1),qt(3.9,2,3.3),qt(2,1,4.6)]);s("Blue coast guard slide",new Sn(K,24,.5,12,!1),X.blue,0,0,0,F),q.beam(qt(-2,6,0),qt(-4.3,6.6,1.2),.4,.4,X.yellow),q.finish();function ct(L,Z){const ot=o("Coast guard training ship",L,Z),_t=new Qt(ot);r("Training ship white hull",[[-2.8,-4],[2.8,-4],[3,2.5],[0,5],[-3,2.5]],.65,1.1,X.white,ot),r("Training ship blue hull stripe",[[-2.85,-4],[2.85,-4],[3.05,2.5],[0,5],[-3.05,2.5]],1.25,.25,X.blue,ot),_t.box(0,1.75,-.8,4.8,.22,5.3,X.white),_t.box(0,1.97,-1,3.2,2.3,2.6,X.white),_t.box(0,2.5,.34,2.8,1.15,.08,X.aqua),_t.box(0,4.27,-1,3.7,.2,3.1,X.blue);for(const Vt of[-1,1])_t.box(Vt*2.5,1.9,-2,.1,1.1,3,X.white);_t.box(1.7,2,-2.4,.3,4.5,.3,X.red),_t.beam(qt(1.7,6.5,-2.4),qt(-1.8,6.5,1),.25,.25,X.gray),_t.box(-1.8,4.6,1,.1,1.9,.1,X.gray);const Tt=new Te([qt(2,3.3,1),qt(4,2.8,2),qt(3.5,1,3.5)]);s("Yellow rescue ship tube",new Sn(Tt,16,.4,10,!1),X.yellow,0,0,0,ot),_t.finish()}ct(13,1);const Mt=t.at(13,0,1);for(const L of[-2.5,2.5])for(const Z of[0,3])Mt.box(L,1.8,Z,.13,2.7,.13,X.white);Mt.box(0,4.5,1.5,5.8,.18,4.5,X.white);const O=o("Yellow coast guard pump house",13,15),E=new Qt(O);E.box(0,.56,0,4.5,4,4.5,X.white),E.box(0,4.56,0,5,.3,4.8,X.yellow);for(const L of[-1.3,1.3])E.box(L,1,2.3,.65,3.4,.1,X.blue);for(const L of[-1.2,1.2])E.cylinder(L,4.86,0,.45,1.15,X.gray);for(const L of[-1,1]){const Z=new Te([qt(L*1.2,3.8,2.3),qt(L*1.5,2.2,3),qt(L*2.4,1,4)]);s("Yellow pump tube",new Sn(Z,12,.38,10,!1),X.yellow,0,0,0,O)}E.finish();const V=[[-39,-23,.65],[-8,-21,-.25],[-31,33,2.5],[5,29,-1.1]],W=[];for(let L=0;L<4;L++){const Z=o("City lagoon motorboat",0,0);W.push(Z);const ot=new Qt(Z),_t=L===0||L===3?X.red:X.yellow;r("City motorboat hull",[[-1.25,-1.8],[1.25,-1.8],[1.5,.7],[.8,2],[0,2.6],[-.8,2],[-1.5,.7]],0,.42,X.white,Z),r("City motorboat colored deck",[[-1.2,-1.7],[1.2,-1.7],[1.42,.7],[0,2.45],[-1.42,.7]],.42,.4,_t,Z),ot.box(0,.82,-.35,1.8,.18,1.4,X.navy);for(const Tt of[-.47,.47])l(ot,Tt,.84,-.35,Tt>0?X.blue:X.red,0,.3);ot.box(0,.84,.75,1.8,.65,.07,X.aqua),ot.finish()}n.push(L=>W.forEach((Z,ot)=>{const[_t,Tt,Vt]=V[ot];Z.position.set(_t+Math.sin(L*3e-4+ot)*.25,.34+Math.sin(L*.002+ot)*.025,Tt+Math.cos(L*3e-4+ot)*.2),Z.rotation.y=Vt+Math.sin(L*4e-4+ot)*.04}));const Y=o("LEGO City driving school",35,0),J=new Qt(Y);r("Driving school green island",[[-17,-30],[10,-31],[17,-25],[18,24],[12,32],[-13,31],[-19,23],[-18,-22]],.29,.2,X.grass,Y);const ht=new Te([qt(-13,0,-25),qt(8,0,-25),qt(12,0,-21),qt(12,0,24),qt(7,0,27),qt(-12,0,25),qt(-14,0,18),qt(-14,0,-20)],!0,"catmullrom",.12);c("Driving school outer road",ht,4.2,.5,X.asphalt,Y);const lt=[new Te([qt(-13,0,-6),qt(0,0,-6),qt(12,0,-6)]),new Te([qt(-13,0,11),qt(0,0,11),qt(12,0,11)]),new Te([qt(-5,0,-25),qt(-5,0,-18),qt(2,0,-15),qt(3,0,-6)]),new Te([qt(3,0,-6),qt(2,0,0),qt(0,0,6)]),new Te([qt(0,0,16),qt(0,0,27)])];lt.forEach(L=>c("Driving school cross street",L,4.2,.501,X.asphalt,Y)),s("Driving school roundabout",new Pe(6.1,6.1,.07,64),X.asphalt,0,.56,11,Y),s("Driving school roundabout grass",new Pe(3,3,.1,48),X.grass,0,.66,11,Y);for(const L of[ht,...lt]){const Z=Math.ceil(L.getLength()/.95);for(let ot=0;ot<Z;ot++){const _t=L.getPointAt(ot/Z);if(Math.hypot(_t.x,_t.z-11)<6.3)continue;const Tt=L.getPointAt(Math.min(1,(ot+.43)/Z));_t.y=Tt.y=.565,J.beam(_t,Tt,.025,.07,"#e7d68d")}}for(let L=0;L<32;L++){const Z=L*Math.PI/16,ot=Z+.12;J.beam(qt(Math.sin(Z)*4.55,.605,11+Math.cos(Z)*4.55),qt(Math.sin(ot)*4.55,.605,11+Math.cos(ot)*4.55),.02,.065,X.yellow)}for(const[L,Z,ot]of[[12,-13,0],[-14,-10,0],[12,19,0],[-7,-6,Math.PI/2]]){const _t=J.at(L,.57,Z,ot);for(let Tt=0;Tt<6;Tt++)_t.box(0,.01,(Tt-2.5)*.45,3.8,.025,.22,X.white)}for(const[L,Z]of[[-10,-16],[7,-20],[-8,1],[7,2],[-7,21],[7,20]])J.box(L,.56,Z,5.5,.02,6.8,"#b4cf68");function pt(L,Z,ot){if(J.cylinder(L,.58,Z,.055,2.1,X.gray),ot==="stop"){const _t=s("STOP sign",new Pe(.58,.58,.08,8),X.red,L,2.75,Z,Y);_t.rotation.x=Math.PI/2,a("Stop sign lettering","STOP",.9,.37,L,2.75,Z+.06,Y,X.white)}else if(ot==="yield"){const _t=new Be;_t.moveTo(-.65,.5),_t.lineTo(.65,.5),_t.lineTo(0,-.65),_t.closePath(),s("Give way triangle",new Ni(_t),X.red,L,2.75,Z,Y),s("Give way white inset",new Ni(_t),X.white,L,2.76,Z+.02,Y).scale.setScalar(.73)}else s("Blue direction sign",new $i(.5,20),X.blue,L,2.75,Z,Y),a("Direction arrow","↱",.7,.7,L,2.75,Z+.03,Y,X.white)}pt(-2,-9,"stop"),pt(0,11,"yield"),pt(8,6,"turn"),pt(-15,17,"turn"),pt(11,-24,"yield");for(const[L,Z]of[[-3,-7],[15,10],[-10,8],[15,-13]]){J.cylinder(L,.56,Z,.06,2.2,X.gray),J.box(L,2.15,Z,.35,.9,.25,X.black);for(let ot=0;ot<3;ot++)s("Traffic signal",new $i(.09,8),[X.red,X.yellow,X.green][ot],L,2.9-ot*.25,Z+.14,Y)}J.box(20,.5,-17,3,.08,14,X.asphalt),J.finish();const Bt=[];for(let L=0;L<5;L++)Bt.push(m("Driving school moving car",[X.red,X.yellow,X.blue,X.white,X.yellow][L],Y,.88));n.push(L=>Bt.forEach((Z,ot)=>{const _t=(L*21e-6+ot/5)%1,Tt=ht.getPointAt(_t),Vt=ht.getTangentAt(_t);Z.position.set(Tt.x,.59,Tt.z),Z.rotation.y=Math.atan2(Vt.x,Vt.z)}));for(const[L,Z]of[[25,-17],[43,-20],[26,1],[42,2],[26,22],[42,20]])x(L,Z,.8,!1,.51);const Ot=o("Rescue Academy",-31,-52),P=new Qt(Ot);P.box(0,.27,0,27,.25,23,X.gray),P.box(0,.52,-.5,25,.06,20,X.asphalt);for(const L of[-13,13])P.box(L,.52,0,.6,5.5,23,X.red),P.box(L,6.02,0,.8,.22,23.3,X.white);P.box(0,.52,-11.2,26,6,.6,X.red);for(let L=0;L<4;L++){const Z=-13+L*6.5;P.box(Z,.54,11.1,.55,4.35,.6,X.white),P.box(Z+3.25,.54,11.1,5.7,.12,.6,X.gray),P.box(Z+3.25,4.66,11.1,5.9,1.3,.65,X.red),P.box(Z+3.25,4.36,11.46,5.7,.3,.14,X.green),P.box(Z+3.25,.59,0,.1,.025,19,"#a6a9a8");const ot=m("Rescue Academy fire engine",X.red,Ot,1.05,!0);ot.position.set(Z+3.25,.6,-3+L%2*5),ot.rotation.y=Math.PI}P.box(13,.54,11.1,.55,5.4,.6,X.white),P.box(0,5.96,11.1,27,.23,1,X.white);for(let L=0;L<9;L++){const Z=-11.4+L*2.85;P.box(Z,1.1,-10.81,2.7,3.8,.18,[X.blue,X.yellow,X.orange,X.aqua][L%4]),h(P,Z,2.2,-10.66,1.25,1.65),P.box(Z,4.9,-10.8,2.75,.45,.3,[X.red,X.yellow,X.blue][L%3])}P.box(-12.2,.55,9.8,1.4,8.8,2,X.red),P.box(-11.8,9.35,9.8,2.4,.25,2.4,X.white);for(let L=0;L<7;L++)P.box(-11.8,1+L*1.15,10.86,1.9,.45,.1,X.white);a("Rescue academy fascia","RESCUE ACADEMY",17,1.05,1,5.25,11.5,Ot,X.white),P.finish(),g(-38,-33),g(-19,-34);const T=o("LEGO City police station",0,-52,-Math.PI/2),et=new Qt(T);et.box(0,.3,0,17.5,6.8,14.5,X.white),et.box(0,.3,5.9,5.7,9.8,3.6,X.white),et.box(0,7.1,-.5,18,.25,14,X.blue),et.box(0,7.35,-.5,17.5,.15,13.5,X.white),et.box(0,10.1,5.9,6.1,.25,4,X.blue),et.box(0,10.35,5.9,5.7,.15,3.6,X.white);for(const L of[-8.6,8.6,-2.7,2.7])et.box(L,.35,7.3,.26,6.7,.16,X.blue);for(const L of[-6.7,-4.3,4.3,6.7])for(const Z of[1.1,3.8])h(et,L,Z,7.32,1.65,2),et.box(L,Z+.25,7.48,.6,1.6,.03,"#76bb52");et.box(0,.31,7.76,3,3.1,.12,X.blue);for(const L of[-.75,.75])et.box(L,.6,7.84,1.1,2.4,.035,X.aqua);for(const L of[-1.8,0,1.8])et.box(L,4.1,7.78,1.3,1.8,.15,X.blue),et.box(L,4.3,7.87,.95,1.4,.05,"#75bd4d");et.box(0,6.4,8,4.6,.26,1.1,X.blue),a("POLICE station sign","POLICE",5,1.35,0,8.7,7.99,T,X.white,X.blue),et.finish();const dt=m("Police patrol car",X.white,i,.8);dt.position.set(-5,.31,-38),dt.rotation.y=-.6;const wt=new Qt(dt);wt.box(0,1.88,-.2,1.3,.2,.4,X.blue),wt.finish(),g(4,-37);function xt(L,Z,ot,_t,Tt,Vt=0,Gt=!1){const te=o(L,Z,ot,Vt),jt=new Qt(te);jt.box(0,.28,0,_t,8.6,Tt,"#e7d7a8"),jt.box(0,.28,Tt/2+.08,_t,.65,.24,"#c9ad74");for(const He of[-1,1]){const ss=jt.at(0,0,He*Tt/2,He<0?Math.PI:0);for(let oi=0;oi<Math.floor(_t/3.3);oi++)for(const Vs of[1.1,4.8])h(ss,(oi-(Math.floor(_t/3.3)-1)/2)*3.3,Vs,.1,1.6,2.5)}for(const He of[-1,1]){const ss=jt.at(He*_t/2,0,0,He*Math.PI/2);for(let oi=0;oi<Math.floor(Tt/3.4);oi++)for(const Vs of[1.1,4.8])h(ss,(oi-(Math.floor(Tt/3.4)-1)/2)*3.4,Vs,.12,1.7,2.5)}const Ee=[-_t/2-1,8.9,-Tt/2-1,_t/2+1,8.9,-Tt/2-1,_t/2-2,12.2,-Tt/2+2,-_t/2+2,12.2,-Tt/2+2,-_t/2-1,8.9,Tt/2+1,_t/2+1,8.9,Tt/2+1,_t/2-2,12.2,Tt/2-2,-_t/2+2,12.2,Tt/2-2],xe=new De;xe.setAttribute("position",new he(Ee,3)),xe.setIndex([0,1,2,0,2,3,1,5,6,1,6,2,5,4,7,5,7,6,4,0,3,4,3,7,3,2,6,3,6,7]),xe.computeVertexNormals();const Ne=s("Broad red hipped roof",xe,X.roof,0,0,0,te);Ne.material.side=ze;for(const He of[-Tt/2-1,Tt/2+1])jt.box(0,8.75,He,_t+2,.35,.4,X.red);const Ze=jt.at(0,0,Tt/2+.3);Ze.box(0,.28,0,6.5,4.7,1,X.cream);for(const He of[-1.8,0,1.8])Ze.box(He,.6,.56,1.3,3,.12,X.aqua);if(Gt){jt.box(0,4.9,Tt/2,5.4,8.8,4.5,"#edd8a3"),jt.box(0,13.7,Tt/2,5.8,.4,4.9,X.gray),s("City clock tower spire",new pn(4.1,7,4),"#606d62",0,17.6,Tt/2,te).rotation.y=Math.PI/4,s("City clock face",new $i(1.13,40),X.white,0,11.65,Tt/2+2.28,te);const He=jt.at(0,11.65,Tt/2+2.31);He.beam(qt(0,0,0),qt(0,.8,0),.08,.05,X.black),He.beam(qt(0,0,0),qt(.57,-.3,0),.08,.05,X.black),jt.cylinder(0,21.1,Tt/2,.08,1.7,X.gray),jt.box(.5,22,Tt/2,1,.5,.04,X.red)}return jt.finish(),te}const Kt=xt("City west red roof hall",-66,-56,25,29,-.05),Lt=new Qt(Kt);Lt.box(16,.3,10,8,6.5,16,"#e7d7a8"),Lt.box(16,6.8,10,9,.5,17,X.red),Lt.box(16,7.3,10,7,.8,14,X.roof);for(let L=0;L<5;L++)h(Lt,12+L*1.6,1.2,18.1,1.1,2.5);Lt.box(14,7.5,8,5.4,4.4,5.4,X.cream),Lt.box(14,11.9,8,5.8,.3,5.8,"#b39c61"),s("West hall red turret",new pn(4.2,5.2,4),X.roof,14,14.8,8,Kt).rotation.y=Math.PI/4,Lt.box(14,8,10.75,2.4,2.5,.1,X.aqua),Lt.box(14,8,10.82,.16,2.5,.04,X.white),Lt.finish();const Jt=xt("LEGO City clock tower hall",37,-67,40,24,0,!0),Yt=new Qt(Jt);Yt.box(-13,4.5,14,14,.35,5,X.red);for(const L of[-19,-16,-13,-10,-7])Yt.box(L,.28,16,.18,4.2,.18,X.gray);for(let L=0;L<20;L++)Yt.cylinder(-19.5+L*.67,4.86,16.3,.065,.05,X.white);for(let L=0;L<10;L++)Yt.box(-17.5+L*3.85,.7,12.2,2.9,3.6,.08,[X.blue,X.aqua,"#88b979"][L%3]);Yt.finish(),t.cylinder(36,.3,-35,5.8,.22,X.blue),t.cylinder(36,.52,-35,4.7,.16,X.white),t.cylinder(36,.68,-35,4.25,.05,"#78cbdc");for(let L=0;L<6;L++){const Z=L*Math.PI/3,ot=36+Math.sin(Z)*3.5,_t=-35+Math.cos(Z)*3.5,Tt=new _l(qt(ot,.8,_t),qt((ot+36)/2,5,(_t-35)/2),qt(36,1,-35)),Vt=s("City fountain water arc",new Sn(Tt,20,.035,5,!1),"#d3f5f4");Vt.castShadow=!1}t.cylinder(36,.72,-35,1.25,1,X.gray);for(const L of[35.2,36.8])l(t,L,1.72,-35,X.green,0,.55);r("City triangular garden island",[[41,-28],[51,-30],[57,-22],[50,-14],[43,-15]],.3,.16,X.green),x(48,-23,1.2),x(52,-18,.85,!0);const Pt=o("City Diner",-77,-4,-Math.PI/2),Ut=new Qt(Pt);Ut.box(0,.3,0,17.4,5.2,12.8,"#67b5a6"),Ut.box(0,5.5,0,18,.3,13.5,X.white),Ut.box(0,5.8,0,17.4,.18,12.9,"#88c9ae");for(let L=0;L<2;L++)for(let Z=0;Z<24;Z++)Ut.box(-8.4+Z*.73,.4+L*.45,6.46,.72,.44,.09,(L+Z)%2?X.white:X.black);for(const L of[-6,-3,0,3,6])h(Ut,L,1.7,6.48,2.15,2.5);for(const L of[-8.4,8.4])Ut.box(L,5.8,0,.25,.4,13,X.white);Ut.box(0,5.8,5.9,3.6,2.6,.45,"#84c8a7"),s("City Diner arched sign",new $i(1.8,24),"#84c8a7",0,8.4,5.9,Pt),Ut.box(0,6.1,6.16,1.85,2.4,.1,X.roof),a("City Diner pink sign","CITY DINER",14,1.5,0,6.85,6.25,Pt,X.pink),Ut.finish();const se=o("Junior driving school pavilion",66,22,-Math.PI/2);se.scale.set(1.25,1,.75);const Wt=new Qt(se);Wt.box(0,.3,0,17.2,.22,25.5,X.gray);for(const L of[-8,8])for(const Z of[-11,0,11])Wt.box(L,.52,Z,.4,5.2,.4,X.orange);Wt.box(0,5.72,5.5,18,.3,15,X.orange),Wt.box(0,6.02,5.5,17.3,.09,14.3,X.white),Wt.box(0,.52,12,16,3.5,.5,"#dec8a0");for(const L of[-5.8,-2,2,5.8])h(Wt,L,1,12.3,2.6,2.4);for(const L of[-12,-8,-4]){Wt.box(0,5.72,L,18,.3,.4,X.orange);for(const Z of[-5,0,5])Wt.box(Z,5.72,-8,.2,.2,8,X.white)}a("Driving school pavilion sign","驾驶学校",12,1.2,0,4.15,12.32,se,X.navy,X.white),Wt.finish();const zt=new Te([qt(-5,0,-10),qt(5,0,-10),qt(5,0,-4),qt(-5,0,-4)],!0,"catmullrom",.1);c("Junior driving loop",zt,1.5,.57,X.asphalt,se);const ue=m("Junior driving car",X.yellow,se,.6);n.push(L=>{const Z=L*3e-5%1,ot=zt.getPointAt(Z),_t=zt.getTangentAt(Z);ue.position.set(ot.x,.63,ot.z),ue.rotation.y=Math.atan2(_t.x,_t.z)});const Q=o("LEGO City railway station",83,-24,-Math.PI/2),Ct=new Qt(Q);Ct.box(0,.3,0,28,.3,13,X.gray),Ct.box(0,.6,0,27,4.6,11,X.navy),Ct.box(0,5.2,0,29,.4,13,X.navy);for(const L of[-9,0,9])Ct.box(L,5.6,0,8.4,.2,12,X.yellow),Ct.box(L,.6,5.6,6,2.6,.12,"#9ab9ae");const Nt=new pn(4.2,4.5,4);s("Rail station tower roof",Nt,"#59615f",0,9.15,0,Q).rotation.y=Math.PI/4,Ct.box(0,5.8,0,4,1.2,4,"#d8c998"),a("City station sign","LEGO CITY STATION",22,1,0,4.2,5.7,Q,X.yellow),Ct.finish();const Xt=new Te([qt(95,0,-77),qt(94,0,-43),qt(94,0,-9),qt(94,0,20),qt(87,0,38),qt(73,0,42)]);for(let L=0;L<100;L++){const Z=L/100,ot=(L+1)/100,_t=Xt.getPointAt(Z),Tt=Xt.getPointAt(ot),Vt=Xt.getTangentAt(Z),Gt=qt(Vt.z,0,-Vt.x);for(const jt of[-1,1]){const Ee=_t.clone().addScaledVector(Gt,jt*.66),xe=Tt.clone().addScaledVector(Gt,jt*.66);Ee.y=xe.y=.6,t.beam(Ee,xe,.09,.09,X.navy)}t.at(_t.x,.45,_t.z,Math.atan2(Vt.x,Vt.z)).box(0,0,0,1.7,.13,.2,X.green)}const It=o("LEGO City striped street gateway",9,-35),Et=new Qt(It);for(const L of[-6,6]){const Z=Et.at(L,.3,0);Z.box(0,0,0,1.7,.4,1.7,X.gray);for(let ot=0;ot<9;ot++)Z.cylinder(0,.4+ot*.6,0,.28,.6,ot%2?X.white:X.red);Z.cylinder(0,5.8,0,.4,.25,X.yellow)}a("LEGO City entrance banner","乐高城市",11.5,1.65,0,5.4,.3,It,X.white,X.aqua),Et.finish();for(const[L,Z]of[[-52,-15],[-51,7],[-43,34],[-28,37],[-6,38],[9,36],[26,-32],[51,-34],[-48,-31],[-7,-35]])f(L,Z,L<-50?Math.PI/2:0);for(const[L,Z]of[[-54,-22],[-55,0],[-51,27],[-37,40],[-17,41],[5,41],[25,35],[-40,-34],[-15,-35],[11,-35],[30,-43],[53,-39],[60,20]])p(L,Z);for(let L=0;L<3;L++)for(let Z=0;Z<31;Z++){const ot=-87+Z*5.6,_t=-79-L*3.5;L===0&&ot>13&&ot<61||x(ot,_t,.85+(Z*3+L)%4*.12,(Z+L)%5===0)}for(const[L,Z]of[[-85,-37],[-88,-22],[-86,13],[-75,28],[-66,41],[-55,48],[-34,49],[-15,49],[27,25],[56,39],[82,36],[62,-57],[5,-76],[-24,-74],[-61,-2],[-60,36]])x(L,Z,.9,(L+Z)%3===0);const $t=new ii(1,1);for(const L of["#8cbd50","#71a943"]){const Z=d.filter(_t=>_t.color===L),ot=new go($t,new An({color:L,roughness:.8}),Z.length);Z.forEach((_t,Tt)=>ot.setMatrixAt(Tt,_t.matrix)),ot.name="City woodland foliage",ot.castShadow=!0,ot.receiveShadow=!0,i.add(ot)}for(const[L,Z,ot]of[[0,-52,-26],[1,-48,-34],[2,-23,-34],[3,6,-38],[4,13,-35],[5,-54,14],[6,-48,32],[7,-4,40],[8,6,40],[9,48,-30],[10,50,-42],[11,21,-47],[12,40,-46],[13,61,16],[14,56,22],[15,-55,38],[16,-7,-30],[17,-10,-30],[18,-5,39],[19,-59,-3]])l(t,Z,.35,ot,[X.red,X.blue,X.white,X.orange][L%4],L*1.1);return t.finish(),{world:i,update:L=>n.forEach(Z=>Z(L))}}const oa=(i,t,e)=>new k(i,t,e),Vn={minX:-254,maxX:122,minZ:-266,maxZ:62};function O3(){const i=new ae;i.name="Lego amusement park";const t=new Qt(i),e=[],{minX:n,maxX:s,minZ:r,maxZ:o}=Vn;t.box((n+s)/2,-2.6,(r+o)/2,s-n,1.3,o-r,At.forest);for(let C=n+8;C<=s-8;C+=12)for(let _=r+8;_<=o-8;_+=12)t.brick(C,-1.3,_,6,6,At.green,1.3);for(let C=n+5;C<=s-5;C+=6)t.brick(C,-2.4,o-1,3,1,(C-n-5)%12?At.yellow:At.blue,.8);const a=new Set;function c(C,_=3,y=At.sand){const N=new Te(C.map(([H,st])=>oa(H,0,st))),B=Math.ceil(N.getLength()*1.5);for(let H=0;H<=B;H++){const st=N.getPointAt(H/B),$=Math.round(st.x/2),at=Math.round(st.z/2);for(let ut=-Math.floor(_/2);ut<=Math.floor(_/2);ut++)for(let nt=-Math.floor(_/2);nt<=Math.floor(_/2);nt++){const bt=`${$+ut}:${at+nt}`;a.has(bt)||(a.add(bt),t.brick(($+ut)*2,.12,(at+nt)*2,1,1,y,.42,!1))}}}const{axisX:l,gateZ:h,streetFrontZ:f,streetRearZ:p}=mi,d=t.at(l,0,0);for(let C=p;C<=h+12;C+=2)for(let _=-4;_<=4;_+=2)d.brick(_,.12,C,1,1,At.sand,.42,!1);c([[l,p],[l,10]],5),t.box(l,.64,(f+h-12)/2,8,.035,h-12-f,"#f6cdb4"),c([[60,24],[69,2],[67,-38],[96,-78],[96,-144],[80,-185],[78,-199]]),c([[-69,18],[-64,4],[-65,-12]]),c([[-69,18],[-87,11],[-108,8],[-124,5]]),c([[-88,-164],[-83,-179],[-70,-199],[-48,-245],[-9,-253],[38,-248],[77,-227],[82,-204],[54,-192],[24,-201],[0,-189]]),c([[-65,-197],[-24,-194],[0,-189],[35,-198],[67,-189]]),i.add(A3()),i.add(R3());const x=C3(),g=P3(),m=q3(),u=D3(),M=U3(),b=N3();i.add(b.world,x.world,g.world,m.world,u.world,M.world),e.push(b.update,x.update,g.update,m.update,u.update,M.update);function v(C,_,y=1,N=!1){const B=t.at(C,.35,_,0,y);if(B.brick(0,0,0,2,2,At.lime,.5),B.brick(0,.5,0,1,1,At.brown,Ds,!1),B.brick(0,2.9,0,1,1,At.brown,Ds,!1),N)for(let H=0;H<4;H++)B.brick(0,3.5+H*1.3,0,5-H,5-H,H%2?At.green:At.forest,1.3);else B.brick(0,4.2,0,3,3,At.forest,1.6),B.brick(-1,5.8,0,4,3,At.green,1.6),B.brick(0,7.4,0,3,2,At.lime,1.6),B.brick(0,9,0,2,1,At.green,.8)}[[-64,20],[-59,40],[-54,51],[-40,-53],[-25,-53],[-9,-53],[10,-54],[28,-54],[46,-51],[65,-44],[69,-22],[93,0],[68,21],[67,43],[59,53],[43,52],[41,45],[34,56],[-58,27],[16,57],[8,12],[62,9],[17,-16],[38,-48],[-8,-34],[-51,49],[32,49],[38,58],[-54,59]].filter(([C,_])=>_>=20||C<-64||C>70).forEach(([C,_],y)=>v(C,_,.7+y%3*.15,y%3===0));function S(C,_,y,N,B=1){const H=t.at(C,.56,_,N,B);for(const st of[-.43,.43])H.box(st,0,.15,.72,1.4,1.05,At.blue),H.box(st,0,.48,.72,.42,.9,At.blue);H.box(0,1.4,0,1.65,1.45,1,y),H.cylinder(0,2.85,0,.35,.2,At.yellow),H.cylinder(0,3.05,0,.65,1.05,At.yellow),H.cylinder(0,4.1,0,.32,.22,At.yellow);for(const st of[-1,1])H.beam(oa(st*.9,2.6,0),oa(st*1.25,1.65,.18),.6,.6,y),H.cylinder(st*1.25,1.28,.18,.31,.42,At.yellow);for(const st of[-.23,.23])H.box(st,3.63,.606,.13,.18,.08,At.black);H.box(0,3.3,.637,.32,.08,.07,At.black)}[[-4,41],[5,35],[-20,21],[8,16],[-18,28],[-18,25],[-22,23],[-47,16],[-49,9],[-55,-8],[-55,-19],[0,-22],[4,-33],[18,-44],[39.5,-40],[69,-31],[59,4],[49,18],[50,26],[24,34],[l+4,52],[l-4,56],[l-3,44],[l+9,45],[l+7,55],[l-6,55],[-31,35],[-29,37],[18,37],[22,38],[39,35],[40,37],[-17,37],[-14,39],[-46,41],[-47,39]].filter(([C,_])=>_>=18||C<-65||C>70).forEach(([C,_],y)=>S(C,_,[At.red,At.orange,At.white,At.pink,At.green][y%5],y*2.4,_>=20?.36:y%5===0?.65:.8));for(const[C,_]of[[-64,2],[72,-18],[-29,44],[49,44]]){const y=t.at(C,.55,_,Math.PI/2);y.brick(0,0,0,2,1,At.black,.8,!1),y.brick(0,.8,0,3,1,At.orange,.6),y.brick(0,1.4,-.7,3,1,At.orange,.8)}for(const[C,_]of[[-27,44],[39,37],[70,-43],[-54,22],[60,17],[91,-86]])t.brick(C,.4,_,1,1,At.gray,.8),t.cylinder(C,1.2,_,.18,5.6,At.black),t.brick(C,6.8,_,1,1,At.yellow,.8),t.brick(C,7.6,_,2,2,At.red,.4);for(const[C,_]of[[20,40],[12,51],[72,4],[-58,31],[88,-110]]){const y=t.at(C,.35,_);y.brick(0,0,0,3,2,At.lime,.8);for(const N of[-2,0,2])y.cylinder(N,.8,0,.16,1.1,At.forest),y.brick(N,1.9,0,1,1,N?At.red:At.yellow,.35)}return t.at(42,.25,57,.2).brick(0,0,0,4,2,At.red),t.at(-59,.25,56,-.3).brick(0,0,0,4,2,At.yellow),t.finish(),{world:i,update:C=>e.forEach(_=>_(C))}}const ye=(i,t,e)=>new k(i,t,e),F3=document.querySelector("#app");F3.innerHTML=`
  <main class="experience">
    <div id="scene" aria-label="乐高积木搭建的三维游乐园"></div>
    <button class="coast-search" id="coastSearch" aria-label="搜索园区地标" aria-expanded="false" title="搜索园区地标"><i data-lucide="search"></i><span>搜索</span></button>
    <div class="coast-marker" id="coastMarker"><span><i data-lucide="castle"></i></span><strong>海岸警卫学院</strong></div>
    <button class="coast-locate" id="coastLocate" aria-label="回到海岸警卫学院" title="回到海岸警卫学院"><i data-lucide="navigation"></i></button>
    <div class="coast-search-field"><input id="coastQuery" type="search" aria-label="地标名称" placeholder="搜索地标" /></div>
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
  </main>`;h3({icons:{Map:i3,Orbit:o3,Move3d:s3,RotateCcw:a3,Footprints:n3,X:c3,Search:l3,Navigation:r3,Castle:e3}});const vi=new mh;vi.background=new pe("#d9e8ef");vi.fog=new fl("#d9e8ef",1600,2800);const Me=new Mn(42,innerWidth/innerHeight,.15,3e3),gn=new Am({antialias:!0,powerPreference:"high-performance"});gn.setPixelRatio(Math.min(devicePixelRatio,2));gn.setSize(innerWidth,innerHeight);gn.shadowMap.enabled=!0;gn.shadowMap.type=jc;gn.toneMapping=Kc;gn.toneMappingExposure=1;document.querySelector("#scene").append(gn.domElement);const Vh=new Ja(gn),Gh=new jm,z3=Vh.fromScene(Gh,.04);vi.environment=z3.texture;vi.environmentIntensity=.55;Gh.dispose();Vh.dispose();vi.add(new Of("#ffffff","#b2bbd0",1.1));const si=new kf("#fff9ee",2.4);si.position.set(-105,220,130);si.target.position.set(0,0,(Vn.minZ+Vn.maxZ)/2);si.castShadow=!0;si.shadow.mapSize.set(4096,4096);Object.assign(si.shadow.camera,{left:-310,right:310,top:310,bottom:-310,near:1,far:780});si.shadow.bias=-15e-5;si.shadow.normalBias=.04;si.shadow.camera.updateProjectionMatrix();vi.add(si,si.target);const yo=new _e(new Wn(4e3,4e3),new An({color:"#d9e8ef",roughness:.9}));yo.rotation.x=-Math.PI/2;yo.position.y=-2.65;yo.receiveShadow=!0;vi.add(yo);const Wh=O3();vi.add(Wh.world);const un=new Cm(Me,gn.domElement);un.enableDamping=!0;un.dampingFactor=.065;un.minDistance=18;un.maxDistance=1400;un.maxPolarAngle=Math.PI*.47;const Gn=new Wm(Me,gn.domElement),B3=new Vf,bn=new Set;let mn=!1,qs=0,jn=null;const Xh=ye((Vn.minX+Vn.maxX)/2,3,(Vn.minZ+Vn.maxZ)/2),k3=()=>Xh.clone().add(ye(176,208,235).multiplyScalar(Math.max(1.85,2.1/Me.aspect))),Yh=ye(mi.axisX,5,40),H3=()=>Yh.clone().add(ye(0,49,64).multiplyScalar(Math.max(.72,1.65/Me.aspect))),Zh=ye(0,9,23),V3=()=>Zh.clone().add(ye(10,60,85).multiplyScalar(Math.max(.8,1.7/Me.aspect))),jh=ye(29,11,20),G3=()=>jh.clone().add(ye(12,43,74).multiplyScalar(Math.max(.85,1.45/Me.aspect))),Kh=ye(...Al.center),W3=()=>Kh.clone().add(ye(45,100,90).multiplyScalar(Math.max(1,1.7/Me.aspect))),Jh=ye(...Al.theater),X3=()=>Jh.clone().add(ye(32,39,33).multiplyScalar(Math.max(.9,1.4/Me.aspect))),$h=ye(...Al.carousel),Y3=()=>$h.clone().add(ye(38,34,14).multiplyScalar(Math.max(.95,1.18/Me.aspect))),Qh=ye(...L3.center),Z3=()=>Qh.clone().add(ye(6,63,76).multiplyScalar(Math.max(1.12,1.1/Me.aspect))),t0=ye(...ji.restaurantTarget),j3=()=>t0.clone().add(ye(11,60,84).multiplyScalar(Math.max(1.1,1.4/Me.aspect))),e0=ye(...ji.wharfTarget),K3=()=>e0.clone().add(ye(-13,36,47).multiplyScalar(Math.max(1,1.1/Me.aspect))),Ai=(i,t,e)=>ye(i,t,e+zh),n0=ye(gi.x,11,gi.z),J3=()=>n0.clone().add(ye(26,94,126).multiplyScalar(Math.max(1.1,1.35/Me.aspect))),i0=ye(-38,15,gi.z-4),$3=()=>i0.clone().add(ye(-43,48,67).multiplyScalar(Math.max(.9,1.45/Me.aspect))),s0=ye(po.x,31,gi.z+po.z),Q3=()=>s0.clone().add(ye(55,34,73).multiplyScalar(Math.max(1.45,.9/Me.aspect))),r0=ye(...cn.center),t5=()=>r0.clone().add(ye(37,134,163).multiplyScalar(Math.max(.98,1.42/Me.aspect))),o0=ye(...cn.coast),e5=()=>o0.clone().add(ye(73,103,8).multiplyScalar(Math.max(.8,.5/Me.aspect))),a0=ye(...cn.driving),n5=()=>a0.clone().add(ye(24,68,65).multiplyScalar(Math.max(.95,1.1/Me.aspect))),l0=ye(...cn.rescue),i5=()=>l0.clone().add(ye(20,43,54).multiplyScalar(Math.max(.95,1.2/Me.aspect))),Un=[{id:"overview",name:"乐高乐园",text:"在满是凸点的绿色底板上，发现由缤纷砖块拼搭的奇妙角落。",position:k3,lookAt:Xh},{id:"entrance",name:"乐园大门",text:"青绿滑道绕过蓝顶小楼，城堡与俏皮的卡通门柱守在另一侧。穿过乐高标识下的入口，开启乐园之旅。",position:H3,lookAt:Yh},{id:"street",name:"积木街道",text:"青绿屋顶下，蓝白窗格连成一整条积木街道。穿过底层通道，看看彩色小屋与一旁的乐高乐园酒店。",position:V3,lookAt:Zh},{id:"hotel",name:"乐高乐园酒店",text:"红黄条纹塔柱连着斜向延伸的紫白客房长廊，后方庭院里有水池、棕榈树和蓝色遮阳棚。",position:G3,lookAt:jh},{id:"plaza",name:"奇趣积木城",text:"穿过积木街道，剧场、旋转木马和粉色小楼围绕广场展开。沿着彩色铺地，走到湖畔的喷泉旁。",position:W3,lookAt:Kh},{id:"theater",name:"积木剧场",text:"青绿外墙围起紫色舞台，三面黄色阶梯座席朝向舞台中央，灯光下的小人们正等待演出开始。",position:X3,lookAt:Jh},{id:"carousel",name:"旋转积木派对",text:"蓝黄条纹顶下，彩色木马缓缓旋转。登上浅绿色台阶，开启一场轻快的积木派对。",position:Y3,lookAt:$h},{id:"lake",name:"湖畔广场",text:"白色拱桥从创想世界入口斜跨湖湾，红绿游船停留在扇形喷泉前。沿着彩色遮阳棚和弧形林荫步道，走到红色 LEGO 圆形广场。",position:Z3,lookAt:Qh},{id:"restaurant",name:"鳄鱼厨师餐厅",text:"白帽鳄鱼举着餐具迎接来客，尖拱小窗围绕绿色餐厅。浅色平顶嵌在红边之中，彩砖步道连接剧场、树林与河畔码头。",position:j3,lookAt:t0},{id:"wharf",name:"乐高乐园游船",text:"蓝、橙、绿三层棚顶沿河展开，穿过红色门架，沿栏杆走向登船处。彩色积木雕塑与橙色门柱守在林荫路旁。",position:K3,lookAt:e0},{id:"city",name:"乐高城市",text:"红顶街区、警察局与救援学院环绕海岸水湾，薄荷绿餐厅守在林荫路边。穿过城市门架，沿着街道走向驾驶学校和小火车站。",position:t5,lookAt:r0},{id:"coast",name:"海岸警卫学院",text:"三条浅色棚顶下，红黄小艇驶向蓝色训练水湾。分叉码头、灯塔、救援船和瞭望台沿着岸边展开。",position:e5,lookAt:o0},{id:"driving",name:"驾驶学校",text:"驾驶彩色小车，经过环岛、斑马线与红绿灯。橙色门柱围起一旁的初级驾驶学校，后方广场上喷泉轻轻跃动。",position:n5,lookAt:a0},{id:"rescue",name:"救援学院",text:"四辆红色消防车停在开敞训练场内，彩色立面与车库门沿街排列，蓝白警察局就在旁边。",position:i5,lookAt:l0},{id:"creative",name:"创想世界",text:"红帽小人守在展馆入口，巨型彩色积木围起宽阔的绿色屋顶。红色飞车轨道绕过两侧，白色步桥连接湖畔广场。",position:J3,lookAt:n0},{id:"coaster",name:"乐高大飞车",text:"红色双轨绕着创想世界起伏盘旋，彩色列车穿过高弯与回环，沿河岸驶向下一段旅程。",position:$3,lookAt:i0},{id:"observation",name:"乐高乐园观光塔",text:"彩色积木拼成细长塔身，环形观景舱缓缓升降、旋转，从高处俯瞰展馆、河道与整个乐园。",position:Q3,lookAt:s0},{id:"castle",name:"积木城堡",text:"错缝砌起城墙，紫色阶梯屋顶与黄色旗帜，组成属于你的骑士王国。",position:Ai(84,30,-1),lookAt:Ai(54,8,-32)},{id:"wheel",name:"欢乐摩天轮",text:"彩色积木座舱缓缓升起，从最高点看一看砖块搭建的整个世界。",position:Ai(-28,27,5),lookAt:Ai(-51,16,-30)},{id:"water",name:"水上乐园",text:"蓝色光面砖拼成水池，彩色积木滑梯带来清凉的想象。",position:Ai(46,29,-5),lookAt:Ai(24,5,-32)},{id:"adventure",name:"冒险岛",text:"穿过积木树林，探索沙色城墙和绿屋顶下的新故事。",position:Ai(106,25,16),lookAt:Ai(78,6,-8)}];function Rl(i){const t=Un[i].position;return typeof t=="function"?t():t.clone()}const s5=new URLSearchParams(location.search).get("view")??"coast",Cl=Math.max(0,Un.findIndex(i=>i.id===s5));Me.position.copy(Rl(Cl));un.target.copy(Un[Cl].lookAt);un.update();const vr=document.querySelector("#places");Un.slice(1).forEach((i,t)=>{const e=document.createElement("button");e.className="place-chip",e.dataset.index=String(t+1),e.innerHTML=`<small>${String(t+2).padStart(2,"0")}</small>${i.name}`,vr.append(e)});function Mr(i){qs=i,document.querySelector(".experience").classList.toggle("coast-view",Un[i].id==="coast"&&!mn),document.querySelector(".experience").classList.remove("search-open"),document.querySelector("#coastSearch").setAttribute("aria-expanded","false"),document.querySelector("#coastQuery").value="",vr.querySelectorAll(".place-chip").forEach(n=>n.hidden=!1);const t=Un[i],e=String(i+1).padStart(2,"0");document.querySelector("#intro").classList.toggle("hidden",mn||i!==0),document.querySelector(".place-name").textContent=t.name,document.querySelector(".place-number").textContent=e,document.querySelector(".place-desc").textContent=t.text,document.querySelector(".meter span").textContent=`${e} / ${String(Un.length).padStart(2,"0")}`,document.querySelector(".track i").style.width=`${(i+1)/Un.length*100}%`,document.querySelectorAll(".place-chip").forEach(n=>n.classList.toggle("active",Number(n.dataset.index)===i)),vr.querySelector(".place-chip.active")?.scrollIntoView({block:"nearest"}),mn||(jn={pos:Rl(i),at:t.lookAt.clone()})}vr.addEventListener("click",i=>{const t=i.target.closest(".place-chip");t&&Mr(Number(t.dataset.index))});un.addEventListener("start",()=>{jn=null});document.querySelector("#coastSearch").addEventListener("click",()=>{const i=document.querySelector(".experience").classList.toggle("search-open");document.querySelector("#coastSearch").setAttribute("aria-expanded",String(i)),i&&document.querySelector("#coastQuery").focus()});document.querySelector("#coastQuery").addEventListener("input",i=>{const t=i.target.value.trim();vr.querySelectorAll(".place-chip").forEach(e=>e.hidden=!e.textContent.includes(t))});document.querySelector("#coastLocate").addEventListener("click",()=>Mr(Un.findIndex(i=>i.id==="coast")));function c0(){document.querySelectorAll(".mode").forEach(i=>{const t=i.dataset.mode===(mn?"walk":"overview");i.classList.toggle("active",t),i.setAttribute("aria-pressed",String(t))}),document.querySelector("#intro").classList.toggle("hidden",mn||qs!==0),document.querySelector("#exitGuide").style.display=mn?"block":"none"}function h0(){mn=!1,bn.clear(),Gn.unlock(),un.enabled=!0,c0(),document.querySelector("#hint").innerHTML='<i class="mouse"></i>拖动旋转视角 · 滚动缩放',Mr(0)}function u0(){jn=null,un.enabled=!1,mn||(Me.position.set(mi.axisX,4.3,mi.gateZ+10),Me.lookAt(mi.axisX,4.3,mi.streetRearZ)),mn=!0,c0(),Mr(0),document.querySelector("#hint").textContent="点击画面进入游览",Gn.lock()}document.querySelectorAll(".mode").forEach(i=>i.addEventListener("click",()=>i.dataset.mode==="walk"?u0():h0()));document.querySelector("#tourBtn").addEventListener("click",u0);document.querySelector("#resetBtn").addEventListener("click",h0);Gn.addEventListener("unlock",()=>{bn.clear(),mn&&(document.querySelector("#hint").textContent="点击画面继续游览 · 或选择全景预览")});Gn.addEventListener("lock",()=>{document.querySelector("#hint").textContent="W A S D / 方向键移动"});gn.domElement.addEventListener("click",()=>{mn&&!Gn.isLocked&&Gn.lock()});const yr=document.querySelector("#mapModal");function bo(i){i&&Gn.isLocked&&Gn.unlock(),yr.classList.toggle("show",i),yr.setAttribute("aria-hidden",String(!i)),document.querySelector(i?"#closeMap":"#mapBtn").focus()}document.querySelector("#mapBtn").addEventListener("click",()=>bo(!0));document.querySelector("#closeMap").addEventListener("click",()=>bo(!1));yr.addEventListener("click",i=>{i.target===yr&&bo(!1)});addEventListener("keydown",i=>{mn&&["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&i.preventDefault(),bn.add(i.code),i.code==="Escape"&&yr.classList.contains("show")&&bo(!1),i.code==="Escape"&&(document.querySelector(".experience").classList.remove("search-open"),document.querySelector("#coastSearch").setAttribute("aria-expanded","false"))});addEventListener("keyup",i=>bn.delete(i.code));addEventListener("blur",()=>bn.clear());function r5(i){if(!Gn.isLocked)return;const t=Number(bn.has("KeyW")||bn.has("ArrowUp"))-Number(bn.has("KeyS")||bn.has("ArrowDown")),e=Number(bn.has("KeyD")||bn.has("ArrowRight"))-Number(bn.has("KeyA")||bn.has("ArrowLeft")),n=11*i/(Math.hypot(t,e)||1);Gn.moveForward(t*n),Gn.moveRight(e*n),Me.position.x=qn.clamp(Me.position.x,Vn.minX+4,Vn.maxX-4),Me.position.z=qn.clamp(Me.position.z,Vn.minZ+4,Vn.maxZ-4),Me.position.y=4.3}function o5(i=0){const t=B3.getDelta(),e=Math.min(t,.05);if(Wh.update(i),mn)r5(e);else{if(jn){const n=1-Math.exp(-4*Math.min(t,.25));Me.position.lerp(jn.pos,n),un.target.lerp(jn.at,n),Me.position.distanceTo(jn.pos)<.05&&un.target.distanceTo(jn.at)<.05&&(jn=null)}un.update()}if(gn.render(vi,Me),Un[qs].id==="coast"){const n=ye(-137,5,-31).project(Me),s=document.querySelector("#coastMarker");s.style.left=`${qn.clamp((n.x*.5+.5)*innerWidth,90,innerWidth-90)}px`,s.style.top=`${(-n.y*.5+.5)*innerHeight}px`,s.style.visibility=n.z>1||n.z<-1?"hidden":"visible"}}gn.setAnimationLoop(o5);addEventListener("resize",()=>{Me.aspect=innerWidth/innerHeight,Me.updateProjectionMatrix(),gn.setSize(innerWidth,innerHeight),!mn&&typeof Un[qs].position=="function"&&(jn=null,Me.position.copy(Rl(qs)),un.target.copy(Un[qs].lookAt),un.update())});Mr(Cl);
