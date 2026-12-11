var Cl=Object.defineProperty;var Rl=(r,t,e)=>t in r?Cl(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var _=(r,t,e)=>Rl(r,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const so="170",Pl=0,Ao=1,Ll=2,Gc=1,Dl=2,Gn=3,qn=0,$e=1,He=2,si=0,Ji=1,ca=2,Co=3,Ro=4,Il=5,Ei=100,Ul=101,Fl=102,Nl=103,kl=104,zl=200,Ol=201,Bl=202,Hl=203,la=204,ha=205,Gl=206,Vl=207,Wl=208,Xl=209,ql=210,Yl=211,Zl=212,Kl=213,jl=214,ua=0,da=1,fa=2,es=3,pa=4,ma=5,ga=6,xa=7,Vc=0,$l=1,Jl=2,ri=0,Ql=1,th=2,eh=3,nh=4,ih=5,sh=6,rh=7,Wc=300,ns=301,is=302,_a=303,va=304,br=306,Ma=1e3,Ti=1001,Sa=1002,Pe=1003,ah=1004,Us=1005,Dn=1006,Rr=1007,Ai=1008,Yn=1009,Xc=1010,qc=1011,As=1012,ro=1013,Ci=1014,In=1015,Cs=1016,ao=1017,oo=1018,ss=1020,Yc=35902,Zc=1021,Kc=1022,wn=1023,jc=1024,$c=1025,Qi=1026,rs=1027,co=1028,lo=1029,Jc=1030,ho=1031,uo=1033,dr=33776,fr=33777,pr=33778,mr=33779,ya=35840,ba=35841,Ea=35842,wa=35843,Ta=36196,Aa=37492,Ca=37496,Ra=37808,Pa=37809,La=37810,Da=37811,Ia=37812,Ua=37813,Fa=37814,Na=37815,ka=37816,za=37817,Oa=37818,Ba=37819,Ha=37820,Ga=37821,gr=36492,Va=36494,Wa=36495,Qc=36283,Xa=36284,qa=36285,Ya=36286,oh=3200,ch=3201,lh=0,hh=1,Ln="",un="srgb",Ri="srgb-linear",Er="linear",ue="srgb",Ii=7680,Po=519,uh=512,dh=513,fh=514,tl=515,ph=516,mh=517,gh=518,xh=519,Lo=35044,Xe=35048,Do="300 es",Vn=2e3,_r=2001;class cs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}const ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pr=Math.PI/180,Za=180/Math.PI;function Rs(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ke[r&255]+ke[r>>8&255]+ke[r>>16&255]+ke[r>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]).toLowerCase()}function Ke(r,t,e){return Math.max(t,Math.min(e,r))}function _h(r,t){return(r%t+t)%t}function Lr(r,t,e){return(1-e)*r+e*t}function ds(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ye(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class fe{constructor(t=0,e=0){fe.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ot{constructor(t,e,n,i,s,a,o,c,l){Ot.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,c,l)}set(t,e,n,i,s,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=i[0],g=i[3],m=i[6],M=i[1],S=i[4],v=i[7],R=i[2],C=i[5],L=i[8];return s[0]=a*x+o*M+c*R,s[3]=a*g+o*S+c*C,s[6]=a*m+o*v+c*L,s[1]=l*x+h*M+u*R,s[4]=l*g+h*S+u*C,s[7]=l*m+h*v+u*L,s[2]=d*x+f*M+p*R,s[5]=d*g+f*S+p*C,s[8]=d*m+f*v+p*L,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*s*h+n*o*c+i*s*l-i*a*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*s,f=l*s-a*c,p=e*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return t[0]=u*x,t[1]=(i*l-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=d*x,t[4]=(h*e-i*c)*x,t[5]=(i*s-o*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-i*l,i*c,-i*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Dr.makeScale(t,e)),this}rotate(t){return this.premultiply(Dr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Dr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Dr=new Ot;function el(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function vr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function vh(){const r=vr("canvas");return r.style.display="block",r}const Io={};function vs(r){r in Io||(Io[r]=!0,console.warn(r))}function Mh(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Sh(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function yh(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Jt={enabled:!0,workingColorSpace:Ri,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ue&&(r.r=Wn(r.r),r.g=Wn(r.g),r.b=Wn(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ue&&(r.r=ts(r.r),r.g=ts(r.g),r.b=ts(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ln?Er:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Wn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ts(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const Uo=[.64,.33,.3,.6,.15,.06],Fo=[.2126,.7152,.0722],No=[.3127,.329],ko=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zo=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Jt.define({[Ri]:{primaries:Uo,whitePoint:No,transfer:Er,toXYZ:ko,fromXYZ:zo,luminanceCoefficients:Fo,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:Uo,whitePoint:No,transfer:ue,toXYZ:ko,fromXYZ:zo,luminanceCoefficients:Fo,outputColorSpaceConfig:{drawingBufferColorSpace:un}}});let Ui;class bh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ui===void 0&&(Ui=vr("canvas")),Ui.width=t.width,Ui.height=t.height;const n=Ui.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ui}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=vr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Wn(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wn(e[n]/255)*255):e[n]=Wn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Eh=0;class nl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Eh++}),this.uuid=Rs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Ir(i[a].image)):s.push(Ir(i[a]))}else s=Ir(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function Ir(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?bh.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let wh=0;class Ge extends cs{constructor(t=Ge.DEFAULT_IMAGE,e=Ge.DEFAULT_MAPPING,n=Ti,i=Ti,s=Dn,a=Ai,o=wn,c=Yn,l=Ge.DEFAULT_ANISOTROPY,h=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wh++}),this.uuid=Rs(),this.name="",this.source=new nl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ma:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case Sa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ma:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case Sa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=Wc;Ge.DEFAULT_ANISOTROPY=1;class we{constructor(t=0,e=0,n=0,i=1){we.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(l+1)/2,v=(f+1)/2,R=(m+1)/2,C=(h+d)/4,L=(u+x)/4,I=(p+g)/4;return S>v&&S>R?S<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(S),i=C/n,s=L/n):v>R?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=C/i,s=I/i):R<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(R),n=L/s,i=I/s),this.set(n,i,s,e),this}let M=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(u-x)/M,this.z=(d-h)/M,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Th extends cs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Ge(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new nl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ai extends Th{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class il extends Ge{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ah extends Ge{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class oi{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const d=s[a+0],f=s[a+1],p=s[a+2],x=s[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=x;return}if(u!==x||c!==d||l!==f||h!==p){let g=1-o;const m=c*d+l*f+h*p+u*x,M=m>=0?1:-1,S=1-m*m;if(S>Number.EPSILON){const R=Math.sqrt(S),C=Math.atan2(R,m*M);g=Math.sin(g*C)/R,o=Math.sin(o*C)/R}const v=o*M;if(c=c*g+d*v,l=l*g+f*v,h=h*g+p*v,u=u*g+x*v,g===1-o){const R=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=R,l*=R,h*=R,u*=R}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,a){const o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[a],d=s[a+1],f=s[a+2],p=s[a+3];return t[e]=o*p+h*u+c*f-l*d,t[e+1]=c*p+h*d+l*u-o*f,t[e+2]=l*p+h*f+o*d-c*u,t[e+3]=h*p-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(s/2),d=c(n/2),f=c(i/2),p=c(s/2);switch(a){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(a-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+l)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(s-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ke(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+i*l-s*c,this._y=i*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(t=0,e=0,n=0){B.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Oo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Oo.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*i-o*n),h=2*(o*e-s*i),u=2*(s*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-s*u,this.z=i+c*u+s*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-s*o,this.y=s*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ur.copy(this).projectOnVector(t),this.sub(Ur)}reflect(t){return this.sub(Ur.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ur=new B,Oo=new oi;class Pi{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,mn):mn.fromBufferAttribute(s,a),mn.applyMatrix4(t.matrixWorld),this.expandByPoint(mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fs.copy(n.boundingBox)),Fs.applyMatrix4(t.matrixWorld),this.union(Fs)}const i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,mn),mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fs),Ns.subVectors(this.max,fs),Fi.subVectors(t.a,fs),Ni.subVectors(t.b,fs),ki.subVectors(t.c,fs),$n.subVectors(Ni,Fi),Jn.subVectors(ki,Ni),ui.subVectors(Fi,ki);let e=[0,-$n.z,$n.y,0,-Jn.z,Jn.y,0,-ui.z,ui.y,$n.z,0,-$n.x,Jn.z,0,-Jn.x,ui.z,0,-ui.x,-$n.y,$n.x,0,-Jn.y,Jn.x,0,-ui.y,ui.x,0];return!Fr(e,Fi,Ni,ki,Ns)||(e=[1,0,0,0,1,0,0,0,1],!Fr(e,Fi,Ni,ki,Ns))?!1:(ks.crossVectors($n,Jn),e=[ks.x,ks.y,ks.z],Fr(e,Fi,Ni,ki,Ns))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const kn=[new B,new B,new B,new B,new B,new B,new B,new B],mn=new B,Fs=new Pi,Fi=new B,Ni=new B,ki=new B,$n=new B,Jn=new B,ui=new B,fs=new B,Ns=new B,ks=new B,di=new B;function Fr(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){di.fromArray(r,s);const o=i.x*Math.abs(di.x)+i.y*Math.abs(di.y)+i.z*Math.abs(di.z),c=t.dot(di),l=e.dot(di),h=n.dot(di);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Ch=new Pi,ps=new B,Nr=new B;class Ps{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Ch.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ps.subVectors(t,this.center);const e=ps.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ps,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ps.copy(t.center).add(Nr)),this.expandByPoint(ps.copy(t.center).sub(Nr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const zn=new B,kr=new B,zs=new B,Qn=new B,zr=new B,Os=new B,Or=new B;class Rh{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zn.copy(this.origin).addScaledVector(this.direction,e),zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){kr.copy(t).add(e).multiplyScalar(.5),zs.copy(e).sub(t).normalize(),Qn.copy(this.origin).sub(kr);const s=t.distanceTo(e)*.5,a=-this.direction.dot(zs),o=Qn.dot(this.direction),c=-Qn.dot(zs),l=Qn.lengthSq(),h=Math.abs(1-a*a);let u,d,f,p;if(h>0)if(u=a*c-o,d=a*o-c,p=s*h,u>=0)if(d>=-p)if(d<=p){const x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(kr).addScaledVector(zs,d),f}intersectSphere(t,e){zn.subVectors(t.center,this.origin);const n=zn.dot(this.direction),i=zn.dot(zn)-n*n,s=t.radius*t.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(s=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,zn)!==null}intersectTriangle(t,e,n,i,s){zr.subVectors(e,t),Os.subVectors(n,t),Or.crossVectors(zr,Os);let a=this.direction.dot(Or),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Qn.subVectors(this.origin,t);const c=o*this.direction.dot(Os.crossVectors(Qn,Os));if(c<0)return null;const l=o*this.direction.dot(zr.cross(Qn));if(l<0||c+l>a)return null;const h=-o*Qn.dot(Or);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pe{constructor(t,e,n,i,s,a,o,c,l,h,u,d,f,p,x,g){pe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,c,l,h,u,d,f,p,x,g)}set(t,e,n,i,s,a,o,c,l,h,u,d,f,p,x,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/zi.setFromMatrixColumn(t,0).length(),s=1/zi.setFromMatrixColumn(t,1).length(),a=1/zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=a*h,f=a*u,p=o*h,x=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+p*l,e[5]=d-x*l,e[9]=-o*c,e[2]=x-d*l,e[6]=p+f*l,e[10]=a*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,p=l*h,x=l*u;e[0]=d+x*o,e[4]=p*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=x+d*o,e[10]=a*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,p=l*h,x=l*u;e[0]=d-x*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const d=a*h,f=a*u,p=o*h,x=o*u;e[0]=c*h,e[4]=p*l-f,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=f*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const d=a*c,f=a*l,p=o*c,x=o*l;e[0]=c*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){const d=a*c,f=a*l,p=o*c,x=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ph,t,Lh)}lookAt(t,e,n){const i=this.elements;return Qe.subVectors(t,e),Qe.lengthSq()===0&&(Qe.z=1),Qe.normalize(),ti.crossVectors(n,Qe),ti.lengthSq()===0&&(Math.abs(n.z)===1?Qe.x+=1e-4:Qe.z+=1e-4,Qe.normalize(),ti.crossVectors(n,Qe)),ti.normalize(),Bs.crossVectors(Qe,ti),i[0]=ti.x,i[4]=Bs.x,i[8]=Qe.x,i[1]=ti.y,i[5]=Bs.y,i[9]=Qe.y,i[2]=ti.z,i[6]=Bs.z,i[10]=Qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],M=n[3],S=n[7],v=n[11],R=n[15],C=i[0],L=i[4],I=i[8],T=i[12],E=i[1],P=i[5],k=i[9],F=i[13],Z=i[2],X=i[6],Y=i[10],J=i[14],W=i[3],at=i[7],ut=i[11],At=i[15];return s[0]=a*C+o*E+c*Z+l*W,s[4]=a*L+o*P+c*X+l*at,s[8]=a*I+o*k+c*Y+l*ut,s[12]=a*T+o*F+c*J+l*At,s[1]=h*C+u*E+d*Z+f*W,s[5]=h*L+u*P+d*X+f*at,s[9]=h*I+u*k+d*Y+f*ut,s[13]=h*T+u*F+d*J+f*At,s[2]=p*C+x*E+g*Z+m*W,s[6]=p*L+x*P+g*X+m*at,s[10]=p*I+x*k+g*Y+m*ut,s[14]=p*T+x*F+g*J+m*At,s[3]=M*C+S*E+v*Z+R*W,s[7]=M*L+S*P+v*X+R*at,s[11]=M*I+S*k+v*Y+R*ut,s[15]=M*T+S*F+v*J+R*At,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+s*c*u-i*l*u-s*o*d+n*l*d+i*o*f-n*c*f)+x*(+e*c*f-e*l*d+s*a*d-i*a*f+i*l*h-s*c*h)+g*(+e*l*u-e*o*f-s*a*u+n*a*f+s*o*h-n*l*h)+m*(-i*o*h-e*c*u+e*o*d+i*a*u-n*a*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],M=u*g*l-x*d*l+x*c*f-o*g*f-u*c*m+o*d*m,S=p*d*l-h*g*l-p*c*f+a*g*f+h*c*m-a*d*m,v=h*x*l-p*u*l+p*o*f-a*x*f-h*o*m+a*u*m,R=p*u*c-h*x*c-p*o*d+a*x*d+h*o*g-a*u*g,C=e*M+n*S+i*v+s*R;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/C;return t[0]=M*L,t[1]=(x*d*s-u*g*s-x*i*f+n*g*f+u*i*m-n*d*m)*L,t[2]=(o*g*s-x*c*s+x*i*l-n*g*l-o*i*m+n*c*m)*L,t[3]=(u*c*s-o*d*s-u*i*l+n*d*l+o*i*f-n*c*f)*L,t[4]=S*L,t[5]=(h*g*s-p*d*s+p*i*f-e*g*f-h*i*m+e*d*m)*L,t[6]=(p*c*s-a*g*s-p*i*l+e*g*l+a*i*m-e*c*m)*L,t[7]=(a*d*s-h*c*s+h*i*l-e*d*l-a*i*f+e*c*f)*L,t[8]=v*L,t[9]=(p*u*s-h*x*s-p*n*f+e*x*f+h*n*m-e*u*m)*L,t[10]=(a*x*s-p*o*s+p*n*l-e*x*l-a*n*m+e*o*m)*L,t[11]=(h*o*s-a*u*s-h*n*l+e*u*l+a*n*f-e*o*f)*L,t[12]=R*L,t[13]=(h*x*i-p*u*i+p*n*d-e*x*d-h*n*g+e*u*g)*L,t[14]=(p*o*i-a*x*i-p*n*c+e*x*c+a*n*g-e*o*g)*L,t[15]=(a*u*i-h*o*i+h*n*c-e*u*c-a*n*d+e*o*d)*L,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,c=t.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,a=e._y,o=e._z,c=e._w,l=s+s,h=a+a,u=o+o,d=s*l,f=s*h,p=s*u,x=a*h,g=a*u,m=o*u,M=c*l,S=c*h,v=c*u,R=n.x,C=n.y,L=n.z;return i[0]=(1-(x+m))*R,i[1]=(f+v)*R,i[2]=(p-S)*R,i[3]=0,i[4]=(f-v)*C,i[5]=(1-(d+m))*C,i[6]=(g+M)*C,i[7]=0,i[8]=(p+S)*L,i[9]=(g-M)*L,i[10]=(1-(d+x))*L,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=zi.set(i[0],i[1],i[2]).length();const a=zi.set(i[4],i[5],i[6]).length(),o=zi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],gn.copy(this);const l=1/s,h=1/a,u=1/o;return gn.elements[0]*=l,gn.elements[1]*=l,gn.elements[2]*=l,gn.elements[4]*=h,gn.elements[5]*=h,gn.elements[6]*=h,gn.elements[8]*=u,gn.elements[9]*=u,gn.elements[10]*=u,e.setFromRotationMatrix(gn),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,a,o=Vn){const c=this.elements,l=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let f,p;if(o===Vn)f=-(a+s)/(a-s),p=-2*a*s/(a-s);else if(o===_r)f=-a/(a-s),p=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=Vn){const c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(a-s),d=(e+t)*l,f=(n+i)*h;let p,x;if(o===Vn)p=(a+s)*u,x=-2*u;else if(o===_r)p=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const zi=new B,gn=new pe,Ph=new B(0,0,0),Lh=new B(1,1,1),ti=new B,Bs=new B,Qe=new B,Bo=new pe,Ho=new oi;class An{constructor(t=0,e=0,n=0,i=An.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ho.setFromEuler(this),this.setFromQuaternion(Ho,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}An.DEFAULT_ORDER="XYZ";class sl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Dh=0;const Go=new B,Oi=new oi,On=new pe,Hs=new B,ms=new B,Ih=new B,Uh=new oi,Vo=new B(1,0,0),Wo=new B(0,1,0),Xo=new B(0,0,1),qo={type:"added"},Fh={type:"removed"},Bi={type:"childadded",child:null},Br={type:"childremoved",child:null};class rn extends cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dh++}),this.uuid=Rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=rn.DEFAULT_UP.clone();const t=new B,e=new An,n=new oi,i=new B(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pe},normalMatrix:{value:new Ot}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=rn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Oi.setFromAxisAngle(t,e),this.quaternion.multiply(Oi),this}rotateOnWorldAxis(t,e){return Oi.setFromAxisAngle(t,e),this.quaternion.premultiply(Oi),this}rotateX(t){return this.rotateOnAxis(Vo,t)}rotateY(t){return this.rotateOnAxis(Wo,t)}rotateZ(t){return this.rotateOnAxis(Xo,t)}translateOnAxis(t,e){return Go.copy(t).applyQuaternion(this.quaternion),this.position.add(Go.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vo,t)}translateY(t){return this.translateOnAxis(Wo,t)}translateZ(t){return this.translateOnAxis(Xo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Hs.copy(t):Hs.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(ms,Hs,this.up):On.lookAt(Hs,ms,this.up),this.quaternion.setFromRotationMatrix(On),i&&(On.extractRotation(i.matrixWorld),Oi.setFromRotationMatrix(On),this.quaternion.premultiply(Oi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qo),Bi.child=t,this.dispatchEvent(Bi),Bi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fh),Br.child=t,this.dispatchEvent(Br),Br.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),On.multiply(t.parent.matrixWorld)),t.applyMatrix4(On),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qo),Bi.child=t,this.dispatchEvent(Bi),Bi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,t,Ih),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,Uh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(t.materials,this.material[c]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(s(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}rn.DEFAULT_UP=new B(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const xn=new B,Bn=new B,Hr=new B,Hn=new B,Hi=new B,Gi=new B,Yo=new B,Gr=new B,Vr=new B,Wr=new B,Xr=new we,qr=new we,Yr=new we;class En{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),xn.subVectors(t,e),i.cross(xn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){xn.subVectors(i,e),Bn.subVectors(n,e),Hr.subVectors(t,e);const a=xn.dot(xn),o=xn.dot(Bn),c=xn.dot(Hr),l=Bn.dot(Bn),h=Bn.dot(Hr),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(l*c-o*h)*d,p=(a*h-o*c)*d;return s.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(t,e,n,i,s,a,o,c){return this.getBarycoord(t,e,n,i,Hn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Hn.x),c.addScaledVector(a,Hn.y),c.addScaledVector(o,Hn.z),c)}static getInterpolatedAttribute(t,e,n,i,s,a){return Xr.setScalar(0),qr.setScalar(0),Yr.setScalar(0),Xr.fromBufferAttribute(t,e),qr.fromBufferAttribute(t,n),Yr.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Xr,s.x),a.addScaledVector(qr,s.y),a.addScaledVector(Yr,s.z),a}static isFrontFacing(t,e,n,i){return xn.subVectors(n,e),Bn.subVectors(t,e),xn.cross(Bn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),xn.cross(Bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return En.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return En.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return En.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return En.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return En.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let a,o;Hi.subVectors(i,n),Gi.subVectors(s,n),Gr.subVectors(t,n);const c=Hi.dot(Gr),l=Gi.dot(Gr);if(c<=0&&l<=0)return e.copy(n);Vr.subVectors(t,i);const h=Hi.dot(Vr),u=Gi.dot(Vr);if(h>=0&&u<=h)return e.copy(i);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Hi,a);Wr.subVectors(t,s);const f=Hi.dot(Wr),p=Gi.dot(Wr);if(p>=0&&f<=p)return e.copy(s);const x=f*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(n).addScaledVector(Gi,o);const g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Yo.subVectors(s,i),o=(u-h)/(u-h+(f-p)),e.copy(i).addScaledVector(Yo,o);const m=1/(g+x+d);return a=x*m,o=d*m,e.copy(n).addScaledVector(Hi,a).addScaledVector(Gi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const rl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},Gs={h:0,s:0,l:0};function Zr(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class de{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Jt.workingColorSpace){if(t=_h(t,1),e=Ke(e,0,1),n=Ke(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Zr(a,s,t+1/3),this.g=Zr(a,s,t),this.b=Zr(a,s,t-1/3)}return Jt.toWorkingColorSpace(this,i),this}setStyle(t,e=un){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=un){const n=rl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wn(t.r),this.g=Wn(t.g),this.b=Wn(t.b),this}copyLinearToSRGB(t){return this.r=ts(t.r),this.g=ts(t.g),this.b=ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=un){return Jt.fromWorkingColorSpace(ze.copy(this),t),Math.round(Ke(ze.r*255,0,255))*65536+Math.round(Ke(ze.g*255,0,255))*256+Math.round(Ke(ze.b*255,0,255))}getHexString(t=un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.fromWorkingColorSpace(ze.copy(this),e);const n=ze.r,i=ze.g,s=ze.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.fromWorkingColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=un){Jt.fromWorkingColorSpace(ze.copy(this),t);const e=ze.r,n=ze.g,i=ze.b;return t!==un?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ei),this.setHSL(ei.h+t,ei.s+e,ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ei),t.getHSL(Gs);const n=Lr(ei.h,Gs.h,e),i=Lr(ei.s,Gs.s,e),s=Lr(ei.l,Gs.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ze=new de;de.NAMES=rl;let Nh=0;class wr extends cs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nh++}),this.uuid=Rs(),this.name="",this.blending=Ji,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=la,this.blendDst=ha,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Po,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ii,this.stencilZFail=Ii,this.stencilZPass=Ii,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ji&&(n.blending=this.blending),this.side!==qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==la&&(n.blendSrc=this.blendSrc),this.blendDst!==ha&&(n.blendDst=this.blendDst),this.blendEquation!==Ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Po&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ii&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ii&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ii&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(e){const s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class al extends wr{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Te=new B,Vs=new fe;class Tn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Lo,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Vs.fromBufferAttribute(this,e),Vs.applyMatrix3(t),this.setXY(e,Vs.x,Vs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ds(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ye(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ds(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ds(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ds(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ds(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),i=Ye(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),i=Ye(i,this.array),s=Ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Lo&&(t.usage=this.usage),t}}class ol extends Tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class fo extends Tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class nn extends Tn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let kh=0;const ln=new pe,Kr=new rn,Vi=new B,tn=new Pi,gs=new Pi,Ie=new B;class ci extends cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kh++}),this.uuid=Rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(el(t)?fo:ol)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ot().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ln.makeRotationFromQuaternion(t),this.applyMatrix4(ln),this}rotateX(t){return ln.makeRotationX(t),this.applyMatrix4(ln),this}rotateY(t){return ln.makeRotationY(t),this.applyMatrix4(ln),this}rotateZ(t){return ln.makeRotationZ(t),this.applyMatrix4(ln),this}translate(t,e,n){return ln.makeTranslation(t,e,n),this.applyMatrix4(ln),this}scale(t,e,n){return ln.makeScale(t,e,n),this.applyMatrix4(ln),this}lookAt(t){return Kr.lookAt(t),Kr.updateMatrix(),this.applyMatrix4(Kr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nn(n,3))}else{for(let n=0,i=e.count;n<i;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];tn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ps);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const n=this.boundingSphere.center;if(tn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];gs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ie.addVectors(tn.min,gs.min),tn.expandByPoint(Ie),Ie.addVectors(tn.max,gs.max),tn.expandByPoint(Ie)):(tn.expandByPoint(gs.min),tn.expandByPoint(gs.max))}tn.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)Ie.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ie));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ie.fromBufferAttribute(o,l),c&&(Vi.fromBufferAttribute(t,l),Ie.add(Vi)),i=Math.max(i,n.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let I=0;I<n.count;I++)o[I]=new B,c[I]=new B;const l=new B,h=new B,u=new B,d=new fe,f=new fe,p=new fe,x=new B,g=new B;function m(I,T,E){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,E),d.fromBufferAttribute(s,I),f.fromBufferAttribute(s,T),p.fromBufferAttribute(s,E),h.sub(l),u.sub(l),f.sub(d),p.sub(d);const P=1/(f.x*p.y-p.x*f.y);isFinite(P)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(P),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(P),o[I].add(x),o[T].add(x),o[E].add(x),c[I].add(g),c[T].add(g),c[E].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,T=M.length;I<T;++I){const E=M[I],P=E.start,k=E.count;for(let F=P,Z=P+k;F<Z;F+=3)m(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const S=new B,v=new B,R=new B,C=new B;function L(I){R.fromBufferAttribute(i,I),C.copy(R);const T=o[I];S.copy(T),S.sub(R.multiplyScalar(R.dot(T))).normalize(),v.crossVectors(C,T);const P=v.dot(c[I])<0?-1:1;a.setXYZW(I,S.x,S.y,S.z,P)}for(let I=0,T=M.length;I<T;++I){const E=M[I],P=E.start,k=E.count;for(let F=P,Z=P+k;F<Z;F+=3)L(t.getX(F+0)),L(t.getX(F+1)),L(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new B,s=new B,a=new B,o=new B,c=new B,l=new B,h=new B,u=new B;if(t)for(let d=0,f=t.count;d<f;d+=3){const p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h);let f=0,p=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*h;for(let m=0;m<h;m++)d[p++]=l[f++]}return new Tn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ci,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=t(c,n);e.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const s=t.morphAttributes;for(const l in s){const h=[],u=s[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Zo=new pe,fi=new Rh,Ws=new Ps,Ko=new B,Xs=new B,qs=new B,Ys=new B,jr=new B,Zs=new B,jo=new B,Ks=new B;class je extends rn{constructor(t=new ci,e=new al){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(s&&o){Zs.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=o[c],u=s[c];h!==0&&(jr.fromBufferAttribute(u,t),a?Zs.addScaledVector(jr,h):Zs.addScaledVector(jr.sub(e),h))}e.add(Zs)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ws.copy(n.boundingSphere),Ws.applyMatrix4(s),fi.copy(t.ray).recast(t.near),!(Ws.containsPoint(fi.origin)===!1&&(fi.intersectSphere(Ws,Ko)===null||fi.origin.distanceToSquared(Ko)>(t.far-t.near)**2))&&(Zo.copy(s).invert(),fi.copy(t.ray).applyMatrix4(Zo),!(n.boundingBox!==null&&fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fi)))}_computeIntersections(t,e,n){let i;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){const g=d[p],m=a[g.materialIndex],M=Math.max(g.start,f.start),S=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=M,R=S;v<R;v+=3){const C=o.getX(v),L=o.getX(v+1),I=o.getX(v+2);i=js(this,m,t,n,l,h,u,C,L,I),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){const M=o.getX(g),S=o.getX(g+1),v=o.getX(g+2);i=js(this,a,t,n,l,h,u,M,S,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){const g=d[p],m=a[g.materialIndex],M=Math.max(g.start,f.start),S=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let v=M,R=S;v<R;v+=3){const C=v,L=v+1,I=v+2;i=js(this,m,t,n,l,h,u,C,L,I),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){const M=g,S=g+1,v=g+2;i=js(this,a,t,n,l,h,u,M,S,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function zh(r,t,e,n,i,s,a,o){let c;if(t.side===$e?c=n.intersectTriangle(a,s,i,!0,o):c=n.intersectTriangle(i,s,a,t.side===qn,o),c===null)return null;Ks.copy(o),Ks.applyMatrix4(r.matrixWorld);const l=e.ray.origin.distanceTo(Ks);return l<e.near||l>e.far?null:{distance:l,point:Ks.clone(),object:r}}function js(r,t,e,n,i,s,a,o,c,l){r.getVertexPosition(o,Xs),r.getVertexPosition(c,qs),r.getVertexPosition(l,Ys);const h=zh(r,t,e,n,Xs,qs,Ys,jo);if(h){const u=new B;En.getBarycoord(jo,Xs,qs,Ys,u),i&&(h.uv=En.getInterpolatedAttribute(i,o,c,l,u,new fe)),s&&(h.uv1=En.getInterpolatedAttribute(s,o,c,l,u,new fe)),a&&(h.normal=En.getInterpolatedAttribute(a,o,c,l,u,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new B,materialIndex:0};En.getNormal(Xs,qs,Ys,d.normal),h.face=d,h.barycoord=u}return h}class Li extends ci{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],h=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,n,e,t,a,s,0),p("z","y","x",1,-1,n,e,-t,a,s,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new nn(l,3)),this.setAttribute("normal",new nn(h,3)),this.setAttribute("uv",new nn(u,2));function p(x,g,m,M,S,v,R,C,L,I,T){const E=v/L,P=R/I,k=v/2,F=R/2,Z=C/2,X=L+1,Y=I+1;let J=0,W=0;const at=new B;for(let ut=0;ut<Y;ut++){const At=ut*P-F;for(let Nt=0;Nt<X;Nt++){const le=Nt*E-k;at[x]=le*M,at[g]=At*S,at[m]=Z,l.push(at.x,at.y,at.z),at[x]=0,at[g]=0,at[m]=C>0?1:-1,h.push(at.x,at.y,at.z),u.push(Nt/L),u.push(1-ut/I),J+=1}}for(let ut=0;ut<I;ut++)for(let At=0;At<L;At++){const Nt=d+At+X*ut,le=d+At+X*(ut+1),j=d+(At+1)+X*(ut+1),q=d+(At+1)+X*ut;c.push(Nt,le,q),c.push(le,j,q),W+=6}o.addGroup(f,W,T),f+=W,d+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Li(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function as(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ve(r){const t={};for(let e=0;e<r.length;e++){const n=as(r[e]);for(const i in n)t[i]=n[i]}return t}function Oh(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function cl(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}const Bh={clone:as,merge:Ve};var Hh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Fe extends wr{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hh,this.fragmentShader=Gh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=as(t.uniforms),this.uniformsGroups=Oh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ll extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Vn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ni=new B,$o=new fe,Jo=new fe;class bn extends ll{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Za*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Pr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Za*2*Math.atan(Math.tan(Pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ni.x,ni.y).multiplyScalar(-t/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-t/ni.z)}getViewSize(t,e){return this.getViewBounds(t,$o,Jo),e.subVectors(Jo,$o)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Pr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Wi=-90,Xi=1;class Vh extends rn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new bn(Wi,Xi,t,e);i.layers=this.layers,this.add(i);const s=new bn(Wi,Xi,t,e);s.layers=this.layers,this.add(s);const a=new bn(Wi,Xi,t,e);a.layers=this.layers,this.add(a);const o=new bn(Wi,Xi,t,e);o.layers=this.layers,this.add(o);const c=new bn(Wi,Xi,t,e);c.layers=this.layers,this.add(c);const l=new bn(Wi,Xi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,c]=e;for(const l of e)this.remove(l);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===_r)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class hl extends Ge{constructor(t,e,n,i,s,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:ns,super(t,e,n,i,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Wh extends ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new hl(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Dn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Li(5,5,5),s=new Fe({name:"CubemapFromEquirect",uniforms:as(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:si});s.uniforms.tEquirect.value=e;const a=new je(i,s),o=e.minFilter;return e.minFilter===Ai&&(e.minFilter=Dn),new Vh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}const $r=new B,Xh=new B,qh=new Ot;class Mi{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=$r.subVectors(n,e).cross(Xh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta($r),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||qh.getNormalMatrix(t),i=this.coplanarPoint($r).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const pi=new Ps,$s=new B;class ul{constructor(t=new Mi,e=new Mi,n=new Mi,i=new Mi,s=new Mi,a=new Mi){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn){const n=this.planes,i=t.elements,s=i[0],a=i[1],o=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],p=i[9],x=i[10],g=i[11],m=i[12],M=i[13],S=i[14],v=i[15];if(n[0].setComponents(c-s,d-l,g-f,v-m).normalize(),n[1].setComponents(c+s,d+l,g+f,v+m).normalize(),n[2].setComponents(c+a,d+h,g+p,v+M).normalize(),n[3].setComponents(c-a,d-h,g-p,v-M).normalize(),n[4].setComponents(c-o,d-u,g-x,v-S).normalize(),e===Vn)n[5].setComponents(c+o,d+u,g+x,v+S).normalize();else if(e===_r)n[5].setComponents(o,u,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(t){return pi.center.set(0,0,0),pi.radius=.7071067811865476,pi.applyMatrix4(t.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if($s.x=i.normal.x>0?t.max.x:t.min.x,$s.y=i.normal.y>0?t.max.y:t.min.y,$s.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint($s)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function dl(){let r=null,t=!1,e=null,n=null;function i(s,a){e(s,a),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Yh(r){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,d=r.createBuffer();r.bindBuffer(c,d),r.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=r.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=r.SHORT;else if(l instanceof Uint32Array)f=r.UNSIGNED_INT;else if(l instanceof Int32Array)f=r.INT;else if(l instanceof Int8Array)f=r.BYTE;else if(l instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(r.bindBuffer(l,o),u.length===0)r.bufferSubData(l,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){const p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){const x=u[f];r.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(r.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:s,update:a}}class Zn extends ci{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=t/o,d=e/c,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){const M=m*d-a;for(let S=0;S<l;S++){const v=S*u-s;p.push(v,-M,0),x.push(0,0,1),g.push(S/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<o;M++){const S=M+l*m,v=M+l*(m+1),R=M+1+l*(m+1),C=M+1+l*m;f.push(S,v,C),f.push(v,R,C)}this.setIndex(f),this.setAttribute("position",new nn(p,3)),this.setAttribute("normal",new nn(x,3)),this.setAttribute("uv",new nn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zn(t.width,t.height,t.widthSegments,t.heightSegments)}}var Zh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kh=`#ifdef USE_ALPHAHASH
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
#endif`,jh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$h=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tu=`#ifdef USE_AOMAP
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
#endif`,eu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nu=`#ifdef USE_BATCHING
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
#endif`,iu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,su=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ru=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,au=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ou=`#ifdef USE_IRIDESCENCE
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
#endif`,cu=`#ifdef USE_BUMPMAP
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
#endif`,lu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,uu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,du=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xu=`#define PI 3.141592653589793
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
} // validated`,_u=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vu=`vec3 transformedNormal = objectNormal;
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
#endif`,Mu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Su=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Eu="gl_FragColor = linearToOutputTexel( gl_FragColor );",wu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tu=`#ifdef USE_ENVMAP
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
#endif`,Au=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cu=`#ifdef USE_ENVMAP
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
#endif`,Ru=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pu=`#ifdef USE_ENVMAP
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
#endif`,Lu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Du=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Iu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Uu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fu=`#ifdef USE_GRADIENTMAP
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
}`,Nu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ku=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ou=`uniform bool receiveShadow;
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
#endif`,Bu=`#ifdef USE_ENVMAP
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
#endif`,Hu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xu=`PhysicalMaterial material;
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
#endif`,qu=`struct PhysicalMaterial {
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
}`,Yu=`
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
#endif`,Zu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ku=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ju=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$u=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ju=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qu=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,td=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ed=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,id=`#if defined( USE_POINTS_UV )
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
#endif`,sd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ad=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,od=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ld=`#ifdef USE_MORPHTARGETS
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
#endif`,hd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ud=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,md=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gd=`#ifdef USE_NORMALMAP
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
#endif`,xd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_d=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Md=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ed=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Td=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ad=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Pd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ld=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dd=`float getShadowMask() {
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
}`,Id=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ud=`#ifdef USE_SKINNING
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
#endif`,Fd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nd=`#ifdef USE_SKINNING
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
#endif`,kd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Od=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hd=`#ifdef USE_TRANSMISSION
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
#endif`,Gd=`#ifdef USE_TRANSMISSION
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
#endif`,Vd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Yd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zd=`uniform sampler2D t2D;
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
}`,Kd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$d=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qd=`#include <common>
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
}`,tf=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ef=`#define DISTANCE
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
}`,nf=`#define DISTANCE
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
}`,sf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,af=`uniform float scale;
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
}`,of=`uniform vec3 diffuse;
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
}`,cf=`#include <common>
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
}`,lf=`uniform vec3 diffuse;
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
}`,hf=`#define LAMBERT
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
}`,uf=`#define LAMBERT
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
}`,df=`#define MATCAP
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
}`,ff=`#define MATCAP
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
}`,pf=`#define NORMAL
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
}`,mf=`#define NORMAL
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
}`,gf=`#define PHONG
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
}`,xf=`#define PHONG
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
}`,_f=`#define STANDARD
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
}`,vf=`#define STANDARD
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
}`,Mf=`#define TOON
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
}`,Sf=`#define TOON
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
}`,yf=`uniform float size;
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
}`,bf=`uniform vec3 diffuse;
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
}`,Ef=`#include <common>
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
}`,wf=`uniform vec3 color;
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
}`,Tf=`uniform float rotation;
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
}`,Af=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:Zh,alphahash_pars_fragment:Kh,alphamap_fragment:jh,alphamap_pars_fragment:$h,alphatest_fragment:Jh,alphatest_pars_fragment:Qh,aomap_fragment:tu,aomap_pars_fragment:eu,batching_pars_vertex:nu,batching_vertex:iu,begin_vertex:su,beginnormal_vertex:ru,bsdfs:au,iridescence_fragment:ou,bumpmap_pars_fragment:cu,clipping_planes_fragment:lu,clipping_planes_pars_fragment:hu,clipping_planes_pars_vertex:uu,clipping_planes_vertex:du,color_fragment:fu,color_pars_fragment:pu,color_pars_vertex:mu,color_vertex:gu,common:xu,cube_uv_reflection_fragment:_u,defaultnormal_vertex:vu,displacementmap_pars_vertex:Mu,displacementmap_vertex:Su,emissivemap_fragment:yu,emissivemap_pars_fragment:bu,colorspace_fragment:Eu,colorspace_pars_fragment:wu,envmap_fragment:Tu,envmap_common_pars_fragment:Au,envmap_pars_fragment:Cu,envmap_pars_vertex:Ru,envmap_physical_pars_fragment:Bu,envmap_vertex:Pu,fog_vertex:Lu,fog_pars_vertex:Du,fog_fragment:Iu,fog_pars_fragment:Uu,gradientmap_pars_fragment:Fu,lightmap_pars_fragment:Nu,lights_lambert_fragment:ku,lights_lambert_pars_fragment:zu,lights_pars_begin:Ou,lights_toon_fragment:Hu,lights_toon_pars_fragment:Gu,lights_phong_fragment:Vu,lights_phong_pars_fragment:Wu,lights_physical_fragment:Xu,lights_physical_pars_fragment:qu,lights_fragment_begin:Yu,lights_fragment_maps:Zu,lights_fragment_end:Ku,logdepthbuf_fragment:ju,logdepthbuf_pars_fragment:$u,logdepthbuf_pars_vertex:Ju,logdepthbuf_vertex:Qu,map_fragment:td,map_pars_fragment:ed,map_particle_fragment:nd,map_particle_pars_fragment:id,metalnessmap_fragment:sd,metalnessmap_pars_fragment:rd,morphinstance_vertex:ad,morphcolor_vertex:od,morphnormal_vertex:cd,morphtarget_pars_vertex:ld,morphtarget_vertex:hd,normal_fragment_begin:ud,normal_fragment_maps:dd,normal_pars_fragment:fd,normal_pars_vertex:pd,normal_vertex:md,normalmap_pars_fragment:gd,clearcoat_normal_fragment_begin:xd,clearcoat_normal_fragment_maps:_d,clearcoat_pars_fragment:vd,iridescence_pars_fragment:Md,opaque_fragment:Sd,packing:yd,premultiplied_alpha_fragment:bd,project_vertex:Ed,dithering_fragment:wd,dithering_pars_fragment:Td,roughnessmap_fragment:Ad,roughnessmap_pars_fragment:Cd,shadowmap_pars_fragment:Rd,shadowmap_pars_vertex:Pd,shadowmap_vertex:Ld,shadowmask_pars_fragment:Dd,skinbase_vertex:Id,skinning_pars_vertex:Ud,skinning_vertex:Fd,skinnormal_vertex:Nd,specularmap_fragment:kd,specularmap_pars_fragment:zd,tonemapping_fragment:Od,tonemapping_pars_fragment:Bd,transmission_fragment:Hd,transmission_pars_fragment:Gd,uv_pars_fragment:Vd,uv_pars_vertex:Wd,uv_vertex:Xd,worldpos_vertex:qd,background_vert:Yd,background_frag:Zd,backgroundCube_vert:Kd,backgroundCube_frag:jd,cube_vert:$d,cube_frag:Jd,depth_vert:Qd,depth_frag:tf,distanceRGBA_vert:ef,distanceRGBA_frag:nf,equirect_vert:sf,equirect_frag:rf,linedashed_vert:af,linedashed_frag:of,meshbasic_vert:cf,meshbasic_frag:lf,meshlambert_vert:hf,meshlambert_frag:uf,meshmatcap_vert:df,meshmatcap_frag:ff,meshnormal_vert:pf,meshnormal_frag:mf,meshphong_vert:gf,meshphong_frag:xf,meshphysical_vert:_f,meshphysical_frag:vf,meshtoon_vert:Mf,meshtoon_frag:Sf,points_vert:yf,points_frag:bf,shadow_vert:Ef,shadow_frag:wf,sprite_vert:Tf,sprite_frag:Af},ot={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},Pn={basic:{uniforms:Ve([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:Ve([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new de(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:Ve([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:Ve([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:Ve([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new de(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:Ve([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:Ve([ot.points,ot.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:Ve([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:Ve([ot.common,ot.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:Ve([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:Ve([ot.sprite,ot.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:Ve([ot.common,ot.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:Ve([ot.lights,ot.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};Pn.physical={uniforms:Ve([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};const Js={r:0,b:0,g:0},mi=new An,Cf=new pe;function Rf(r,t,e,n,i,s,a){const o=new de(0);let c=s===!0?0:1,l,h,u=null,d=0,f=null;function p(M){let S=M.isScene===!0?M.background:null;return S&&S.isTexture&&(S=(M.backgroundBlurriness>0?e:t).get(S)),S}function x(M){let S=!1;const v=p(M);v===null?m(o,c):v&&v.isColor&&(m(v,1),S=!0);const R=r.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(M,S){const v=p(S);v&&(v.isCubeTexture||v.mapping===br)?(h===void 0&&(h=new je(new Li(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:as(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),mi.copy(S.backgroundRotation),mi.x*=-1,mi.y*=-1,mi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Cf.makeRotationFromEuler(mi)),h.material.toneMapped=Jt.getTransfer(v.colorSpace)!==ue,(u!==v||d!==v.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=r.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new je(new Zn(2,2),new Fe({name:"BackgroundMaterial",uniforms:as(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(v.colorSpace)!==ue,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,f=r.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,S){M.getRGB(Js,cl(r)),n.buffers.color.setClear(Js.r,Js.g,Js.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(M,S=1){o.set(M),c=S,m(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,m(o,c)},render:x,addToRenderList:g}}function Pf(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,a=!1;function o(E,P,k,F,Z){let X=!1;const Y=u(F,k,P);s!==Y&&(s=Y,l(s.object)),X=f(E,F,k,Z),X&&p(E,F,k,Z),Z!==null&&t.update(Z,r.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,v(E,P,k,F),Z!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function c(){return r.createVertexArray()}function l(E){return r.bindVertexArray(E)}function h(E){return r.deleteVertexArray(E)}function u(E,P,k){const F=k.wireframe===!0;let Z=n[E.id];Z===void 0&&(Z={},n[E.id]=Z);let X=Z[P.id];X===void 0&&(X={},Z[P.id]=X);let Y=X[F];return Y===void 0&&(Y=d(c()),X[F]=Y),Y}function d(E){const P=[],k=[],F=[];for(let Z=0;Z<e;Z++)P[Z]=0,k[Z]=0,F[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:k,attributeDivisors:F,object:E,attributes:{},index:null}}function f(E,P,k,F){const Z=s.attributes,X=P.attributes;let Y=0;const J=k.getAttributes();for(const W in J)if(J[W].location>=0){const ut=Z[W];let At=X[W];if(At===void 0&&(W==="instanceMatrix"&&E.instanceMatrix&&(At=E.instanceMatrix),W==="instanceColor"&&E.instanceColor&&(At=E.instanceColor)),ut===void 0||ut.attribute!==At||At&&ut.data!==At.data)return!0;Y++}return s.attributesNum!==Y||s.index!==F}function p(E,P,k,F){const Z={},X=P.attributes;let Y=0;const J=k.getAttributes();for(const W in J)if(J[W].location>=0){let ut=X[W];ut===void 0&&(W==="instanceMatrix"&&E.instanceMatrix&&(ut=E.instanceMatrix),W==="instanceColor"&&E.instanceColor&&(ut=E.instanceColor));const At={};At.attribute=ut,ut&&ut.data&&(At.data=ut.data),Z[W]=At,Y++}s.attributes=Z,s.attributesNum=Y,s.index=F}function x(){const E=s.newAttributes;for(let P=0,k=E.length;P<k;P++)E[P]=0}function g(E){m(E,0)}function m(E,P){const k=s.newAttributes,F=s.enabledAttributes,Z=s.attributeDivisors;k[E]=1,F[E]===0&&(r.enableVertexAttribArray(E),F[E]=1),Z[E]!==P&&(r.vertexAttribDivisor(E,P),Z[E]=P)}function M(){const E=s.newAttributes,P=s.enabledAttributes;for(let k=0,F=P.length;k<F;k++)P[k]!==E[k]&&(r.disableVertexAttribArray(k),P[k]=0)}function S(E,P,k,F,Z,X,Y){Y===!0?r.vertexAttribIPointer(E,P,k,Z,X):r.vertexAttribPointer(E,P,k,F,Z,X)}function v(E,P,k,F){x();const Z=F.attributes,X=k.getAttributes(),Y=P.defaultAttributeValues;for(const J in X){const W=X[J];if(W.location>=0){let at=Z[J];if(at===void 0&&(J==="instanceMatrix"&&E.instanceMatrix&&(at=E.instanceMatrix),J==="instanceColor"&&E.instanceColor&&(at=E.instanceColor)),at!==void 0){const ut=at.normalized,At=at.itemSize,Nt=t.get(at);if(Nt===void 0)continue;const le=Nt.buffer,j=Nt.type,q=Nt.bytesPerElement,nt=j===r.INT||j===r.UNSIGNED_INT||at.gpuType===ro;if(at.isInterleavedBufferAttribute){const it=at.data,Et=it.stride,Ut=at.offset;if(it.isInstancedInterleavedBuffer){for(let Xt=0;Xt<W.locationSize;Xt++)m(W.location+Xt,it.meshPerAttribute);E.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Xt=0;Xt<W.locationSize;Xt++)g(W.location+Xt);r.bindBuffer(r.ARRAY_BUFFER,le);for(let Xt=0;Xt<W.locationSize;Xt++)S(W.location+Xt,At/W.locationSize,j,ut,Et*q,(Ut+At/W.locationSize*Xt)*q,nt)}else{if(at.isInstancedBufferAttribute){for(let it=0;it<W.locationSize;it++)m(W.location+it,at.meshPerAttribute);E.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let it=0;it<W.locationSize;it++)g(W.location+it);r.bindBuffer(r.ARRAY_BUFFER,le);for(let it=0;it<W.locationSize;it++)S(W.location+it,At/W.locationSize,j,ut,At*q,At/W.locationSize*it*q,nt)}}else if(Y!==void 0){const ut=Y[J];if(ut!==void 0)switch(ut.length){case 2:r.vertexAttrib2fv(W.location,ut);break;case 3:r.vertexAttrib3fv(W.location,ut);break;case 4:r.vertexAttrib4fv(W.location,ut);break;default:r.vertexAttrib1fv(W.location,ut)}}}}M()}function R(){I();for(const E in n){const P=n[E];for(const k in P){const F=P[k];for(const Z in F)h(F[Z].object),delete F[Z];delete P[k]}delete n[E]}}function C(E){if(n[E.id]===void 0)return;const P=n[E.id];for(const k in P){const F=P[k];for(const Z in F)h(F[Z].object),delete F[Z];delete P[k]}delete n[E.id]}function L(E){for(const P in n){const k=n[P];if(k[E.id]===void 0)continue;const F=k[E.id];for(const Z in F)h(F[Z].object),delete F[Z];delete k[E.id]}}function I(){T(),a=!0,s!==i&&(s=i,l(s.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:T,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfProgram:L,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function Lf(r,t,e){let n;function i(l){n=l}function s(l,h){r.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(r.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<l.length;p++)a(l[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*d[x];e.update(p,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Df(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const L=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(L){return!(L!==wn&&n.convert(L)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){const I=L===Cs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==Yn&&n.convert(L)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==In&&!I)}function c(L){if(L==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),M=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),S=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),R=p>0,C=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:R,maxSamples:C}}function If(r){const t=this;let e=null,n=0,i=!1,s=!1;const a=new Mi,o=new Ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=r.get(u);if(!i||p===null||p.length===0||s&&!g)s?h(null):l();else{const M=s?0:n,S=M*4;let v=m.clippingState||null;c.value=v,v=h(p,d,S,f);for(let R=0;R!==S;++R)v[R]=e[R];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=c.value,p!==!0||g===null){const m=f+x*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,v=f;S!==x;++S,v+=4)a.copy(u[S]).applyMatrix4(M,o),a.normal.toArray(g,v),g[v+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Uf(r){let t=new WeakMap;function e(a,o){return o===_a?a.mapping=ns:o===va&&(a.mapping=is),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===_a||o===va)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Wh(c.height);return l.fromEquirectangularTexture(r,a),t.set(a,l),a.addEventListener("dispose",i),e(l.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class Ka extends ll{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const $i=4,Qo=[.125,.215,.35,.446,.526,.582],wi=20,Jr=new Ka,tc=new de;let Qr=null,ta=0,ea=0,na=!1;const Si=(1+Math.sqrt(5))/2,qi=1/Si,ec=[new B(-Si,qi,0),new B(Si,qi,0),new B(-qi,0,Si),new B(qi,0,Si),new B(0,Si,-qi),new B(0,Si,qi),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)];class nc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Qr=this._renderer.getRenderTarget(),ta=this._renderer.getActiveCubeFace(),ea=this._renderer.getActiveMipmapLevel(),na=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Qr,ta,ea),this._renderer.xr.enabled=na,t.scissorTest=!1,Qs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ns||t.mapping===is?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qr=this._renderer.getRenderTarget(),ta=this._renderer.getActiveCubeFace(),ea=this._renderer.getActiveMipmapLevel(),na=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:Cs,format:wn,colorSpace:Ri,depthBuffer:!1},i=ic(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ic(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ff(s)),this._blurMaterial=Nf(s,t,e)}return i}_compileMaterial(t){const e=new je(this._lodPlanes[0],t);this._renderer.compile(e,Jr)}_sceneToCubeUV(t,e,n,i){const o=new bn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(tc),h.toneMapping=ri,h.autoClear=!1;const f=new al({name:"PMREM.Background",side:$e,depthWrite:!1,depthTest:!1}),p=new je(new Li,f);let x=!1;const g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,x=!0):(f.color.copy(tc),x=!0);for(let m=0;m<6;m++){const M=m%3;M===0?(o.up.set(0,c[m],0),o.lookAt(l[m],0,0)):M===1?(o.up.set(0,0,c[m]),o.lookAt(0,l[m],0)):(o.up.set(0,c[m],0),o.lookAt(0,0,l[m]));const S=this._cubeSize;Qs(i,M*S,m>2?S:0,S,S),h.setRenderTarget(i),x&&h.render(p,o),h.render(t,o)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===ns||t.mapping===is;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=rc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sc());const s=i?this._cubemapMaterial:this._equirectMaterial,a=new je(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const c=this._cubeSize;Qs(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Jr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ec[(i-s-1)%ec.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",s),this._halfBlur(a,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new je(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*wi-1),x=s/p,g=isFinite(s)?1+Math.floor(h*x):wi;g>wi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${wi}`);const m=[];let M=0;for(let L=0;L<wi;++L){const I=L/x,T=Math.exp(-I*I/2);m.push(T),L===0?M+=T:L<g&&(M+=2*T)}for(let L=0;L<m.length;L++)m[L]=m[L]/M;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:S}=this;d.dTheta.value=p,d.mipInt.value=S-n;const v=this._sizeLods[i],R=3*v*(i>S-$i?i-S+$i:0),C=4*(this._cubeSize-v);Qs(e,R,C,3*v,2*v),c.setRenderTarget(e),c.render(u,Jr)}}function Ff(r){const t=[],e=[],n=[];let i=r;const s=r-$i+1+Qo.length;for(let a=0;a<s;a++){const o=Math.pow(2,i);e.push(o);let c=1/o;a>r-$i?c=Qo[a-r+$i-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,x=3,g=2,m=1,M=new Float32Array(x*p*f),S=new Float32Array(g*p*f),v=new Float32Array(m*p*f);for(let C=0;C<f;C++){const L=C%3*2/3-1,I=C>2?0:-1,T=[L,I,0,L+2/3,I,0,L+2/3,I+1,0,L,I,0,L+2/3,I+1,0,L,I+1,0];M.set(T,x*p*C),S.set(d,g*p*C);const E=[C,C,C,C,C,C];v.set(E,m*p*C)}const R=new ci;R.setAttribute("position",new Tn(M,x)),R.setAttribute("uv",new Tn(S,g)),R.setAttribute("faceIndex",new Tn(v,m)),t.push(R),i>$i&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ic(r,t,e){const n=new ai(r,t,e);return n.texture.mapping=br,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qs(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function Nf(r,t,e){const n=new Float32Array(wi),i=new B(0,1,0);return new Fe({name:"SphericalGaussianBlur",defines:{n:wi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:po(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function sc(){return new Fe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:po(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function rc(){return new Fe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:po(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function po(){return`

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
	`}function kf(r){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===_a||c===va,h=c===ns||c===is;if(l||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new nc(r)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return l&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new nc(r)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function i(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function s(o){const c=o.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function zf(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&vs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Of(r,t,e,n){const i={},s=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const p in d.attributes)t.remove(d.attributes[p]);for(const p in d.morphAttributes){const x=d.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}d.removeEventListener("dispose",a),delete i[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const p in d)t.update(d[p],r.ARRAY_BUFFER);const f=u.morphAttributes;for(const p in f){const x=f[p];for(let g=0,m=x.length;g<m;g++)t.update(x[g],r.ARRAY_BUFFER)}}function l(u){const d=[],f=u.index,p=u.attributes.position;let x=0;if(f!==null){const M=f.array;x=f.version;for(let S=0,v=M.length;S<v;S+=3){const R=M[S+0],C=M[S+1],L=M[S+2];d.push(R,C,C,L,L,R)}}else if(p!==void 0){const M=p.array;x=p.version;for(let S=0,v=M.length/3-1;S<v;S+=3){const R=S+0,C=S+1,L=S+2;d.push(R,C,C,L,L,R)}}else return;const g=new(el(d)?fo:ol)(d,1);g.version=x;const m=s.get(u);m&&t.remove(m),s.set(u,g)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return s.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Bf(r,t,e){let n;function i(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function c(d,f){r.drawElements(n,f,s,d*a),e.update(f,n,1)}function l(d,f,p){p!==0&&(r.drawElementsInstanced(n,f,s,d*a,p),e.update(f,n,p))}function h(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];e.update(g,n,1)}function u(d,f,p,x){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)l(d[m]/a,f[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,x,0,p);let m=0;for(let M=0;M<p;M++)m+=f[M]*x[M];e.update(m,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Hf(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Gf(r,t,e){const n=new WeakMap,i=new we;function s(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let E=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",E)};var f=E;d!==void 0&&d.texture.dispose();const p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let v=0;p===!0&&(v=1),x===!0&&(v=2),g===!0&&(v=3);let R=o.attributes.position.count*v,C=1;R>t.maxTextureSize&&(C=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const L=new Float32Array(R*C*4*u),I=new il(L,R,C,u);I.type=In,I.needsUpdate=!0;const T=v*4;for(let P=0;P<u;P++){const k=m[P],F=M[P],Z=S[P],X=R*C*4*P;for(let Y=0;Y<k.count;Y++){const J=Y*T;p===!0&&(i.fromBufferAttribute(k,Y),L[X+J+0]=i.x,L[X+J+1]=i.y,L[X+J+2]=i.z,L[X+J+3]=0),x===!0&&(i.fromBufferAttribute(F,Y),L[X+J+4]=i.x,L[X+J+5]=i.y,L[X+J+6]=i.z,L[X+J+7]=0),g===!0&&(i.fromBufferAttribute(Z,Y),L[X+J+8]=i.x,L[X+J+9]=i.y,L[X+J+10]=i.z,L[X+J+11]=Z.itemSize===4?i.w:1)}}d={count:u,texture:I,size:new fe(R,C)},n.set(o,d),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];const x=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(r,"morphTargetBaseInfluence",x),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function Vf(r,t,e,n){let i=new WeakMap;function s(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function a(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:a}}class mo extends Ge{constructor(t,e,n,i,s,a,o,c,l,h=Qi){if(h!==Qi&&h!==rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Qi&&(n=Ci),n===void 0&&h===rs&&(n=ss),super(null,i,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Pe,this.minFilter=c!==void 0?c:Pe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const fl=new Ge,ac=new mo(1,1),pl=new il,ml=new Ah,gl=new hl,oc=[],cc=[],lc=new Float32Array(16),hc=new Float32Array(9),uc=new Float32Array(4);function ls(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=oc[i];if(s===void 0&&(s=new Float32Array(i),oc[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function Le(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function De(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Tr(r,t){let e=cc[t];e===void 0&&(e=new Int32Array(t),cc[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function Wf(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Xf(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;r.uniform2fv(this.addr,t),De(e,t)}}function qf(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;r.uniform3fv(this.addr,t),De(e,t)}}function Yf(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;r.uniform4fv(this.addr,t),De(e,t)}}function Zf(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;uc.set(n),r.uniformMatrix2fv(this.addr,!1,uc),De(e,n)}}function Kf(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;hc.set(n),r.uniformMatrix3fv(this.addr,!1,hc),De(e,n)}}function jf(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;lc.set(n),r.uniformMatrix4fv(this.addr,!1,lc),De(e,n)}}function $f(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Jf(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;r.uniform2iv(this.addr,t),De(e,t)}}function Qf(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;r.uniform3iv(this.addr,t),De(e,t)}}function tp(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;r.uniform4iv(this.addr,t),De(e,t)}}function ep(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function np(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;r.uniform2uiv(this.addr,t),De(e,t)}}function ip(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;r.uniform3uiv(this.addr,t),De(e,t)}}function sp(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;r.uniform4uiv(this.addr,t),De(e,t)}}function rp(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(ac.compareFunction=tl,s=ac):s=fl,e.setTexture2D(t||s,i)}function ap(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||ml,i)}function op(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||gl,i)}function cp(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||pl,i)}function lp(r){switch(r){case 5126:return Wf;case 35664:return Xf;case 35665:return qf;case 35666:return Yf;case 35674:return Zf;case 35675:return Kf;case 35676:return jf;case 5124:case 35670:return $f;case 35667:case 35671:return Jf;case 35668:case 35672:return Qf;case 35669:case 35673:return tp;case 5125:return ep;case 36294:return np;case 36295:return ip;case 36296:return sp;case 35678:case 36198:case 36298:case 36306:case 35682:return rp;case 35679:case 36299:case 36307:return ap;case 35680:case 36300:case 36308:case 36293:return op;case 36289:case 36303:case 36311:case 36292:return cp}}function hp(r,t){r.uniform1fv(this.addr,t)}function up(r,t){const e=ls(t,this.size,2);r.uniform2fv(this.addr,e)}function dp(r,t){const e=ls(t,this.size,3);r.uniform3fv(this.addr,e)}function fp(r,t){const e=ls(t,this.size,4);r.uniform4fv(this.addr,e)}function pp(r,t){const e=ls(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function mp(r,t){const e=ls(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function gp(r,t){const e=ls(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function xp(r,t){r.uniform1iv(this.addr,t)}function _p(r,t){r.uniform2iv(this.addr,t)}function vp(r,t){r.uniform3iv(this.addr,t)}function Mp(r,t){r.uniform4iv(this.addr,t)}function Sp(r,t){r.uniform1uiv(this.addr,t)}function yp(r,t){r.uniform2uiv(this.addr,t)}function bp(r,t){r.uniform3uiv(this.addr,t)}function Ep(r,t){r.uniform4uiv(this.addr,t)}function wp(r,t,e){const n=this.cache,i=t.length,s=Tr(e,i);Le(n,s)||(r.uniform1iv(this.addr,s),De(n,s));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||fl,s[a])}function Tp(r,t,e){const n=this.cache,i=t.length,s=Tr(e,i);Le(n,s)||(r.uniform1iv(this.addr,s),De(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||ml,s[a])}function Ap(r,t,e){const n=this.cache,i=t.length,s=Tr(e,i);Le(n,s)||(r.uniform1iv(this.addr,s),De(n,s));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||gl,s[a])}function Cp(r,t,e){const n=this.cache,i=t.length,s=Tr(e,i);Le(n,s)||(r.uniform1iv(this.addr,s),De(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||pl,s[a])}function Rp(r){switch(r){case 5126:return hp;case 35664:return up;case 35665:return dp;case 35666:return fp;case 35674:return pp;case 35675:return mp;case 35676:return gp;case 5124:case 35670:return xp;case 35667:case 35671:return _p;case 35668:case 35672:return vp;case 35669:case 35673:return Mp;case 5125:return Sp;case 36294:return yp;case 36295:return bp;case 36296:return Ep;case 35678:case 36198:case 36298:case 36306:case 35682:return wp;case 35679:case 36299:case 36307:return Tp;case 35680:case 36300:case 36308:case 36293:return Ap;case 36289:case 36303:case 36311:case 36292:return Cp}}class Pp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=lp(e.type)}}class Lp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Rp(e.type)}}class Dp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(t,e[o.id],n)}}}const ia=/(\w+)(\])?(\[|\.)?/g;function dc(r,t){r.seq.push(t),r.map[t.id]=t}function Ip(r,t,e){const n=r.name,i=n.length;for(ia.lastIndex=0;;){const s=ia.exec(n),a=ia.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){dc(e,l===void 0?new Pp(o,r,t):new Lp(o,r,t));break}else{let u=e.map[o];u===void 0&&(u=new Dp(o),dc(e,u)),e=u}}}class xr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),a=t.getUniformLocation(e,s.name);Ip(s,a,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){const o=e[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function fc(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const Up=37297;let Fp=0;function Np(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const pc=new Ot;function kp(r){Jt._getMatrix(pc,Jt.workingColorSpace,r);const t=`mat3( ${pc.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(r)){case Er:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function mc(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const a=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+Np(r.getShaderSource(t),a)}else return i}function zp(r,t){const e=kp(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Op(r,t){let e;switch(t){case Ql:e="Linear";break;case th:e="Reinhard";break;case eh:e="Cineon";break;case nh:e="ACESFilmic";break;case sh:e="AgX";break;case rh:e="Neutral";break;case ih:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const tr=new B;function Bp(){Jt.getLuminanceCoefficients(tr);const r=tr.x.toFixed(4),t=tr.y.toFixed(4),e=tr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hp(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ms).join(`
`)}function Gp(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Vp(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function Ms(r){return r!==""}function gc(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xc(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Wp=/^[ \t]*#include +<([\w\d./]+)>/gm;function ja(r){return r.replace(Wp,qp)}const Xp=new Map;function qp(r,t){let e=Ht[t];if(e===void 0){const n=Xp.get(t);if(n!==void 0)e=Ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ja(e)}const Yp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _c(r){return r.replace(Yp,Zp)}function Zp(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function vc(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Kp(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Gc?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Dl?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Gn&&(t="SHADOWMAP_TYPE_VSM"),t}function jp(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case ns:case is:t="ENVMAP_TYPE_CUBE";break;case br:t="ENVMAP_TYPE_CUBE_UV";break}return t}function $p(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case is:t="ENVMAP_MODE_REFRACTION";break}return t}function Jp(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Vc:t="ENVMAP_BLENDING_MULTIPLY";break;case $l:t="ENVMAP_BLENDING_MIX";break;case Jl:t="ENVMAP_BLENDING_ADD";break}return t}function Qp(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function t0(r,t,e,n){const i=r.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=Kp(e),l=jp(e),h=$p(e),u=Jp(e),d=Qp(e),f=Hp(e),p=Gp(s),x=i.createProgram();let g,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ms).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ms).join(`
`),m.length>0&&(m+=`
`)):(g=[vc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ms).join(`
`),m=[vc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?Ht.tonemapping_pars_fragment:"",e.toneMapping!==ri?Op("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,zp("linearToOutputTexel",e.outputColorSpace),Bp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ms).join(`
`)),a=ja(a),a=gc(a,e),a=xc(a,e),o=ja(o),o=gc(o,e),o=xc(o,e),a=_c(a),o=_c(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Do?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Do?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=M+g+a,v=M+m+o,R=fc(i,i.VERTEX_SHADER,S),C=fc(i,i.FRAGMENT_SHADER,v);i.attachShader(x,R),i.attachShader(x,C),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function L(P){if(r.debug.checkShaderErrors){const k=i.getProgramInfoLog(x).trim(),F=i.getShaderInfoLog(R).trim(),Z=i.getShaderInfoLog(C).trim();let X=!0,Y=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(X=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,R,C);else{const J=mc(i,R,"vertex"),W=mc(i,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+k+`
`+J+`
`+W)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(F===""||Z==="")&&(Y=!1);Y&&(P.diagnostics={runnable:X,programLog:k,vertexShader:{log:F,prefix:g},fragmentShader:{log:Z,prefix:m}})}i.deleteShader(R),i.deleteShader(C),I=new xr(i,x),T=Vp(i,x)}let I;this.getUniforms=function(){return I===void 0&&L(this),I};let T;this.getAttributes=function(){return T===void 0&&L(this),T};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(x,Up)),E},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Fp++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=C,this}let e0=0;class n0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new i0(t),e.set(t,n)),n}}class i0{constructor(t){this.id=e0++,this.code=t,this.usedTimes=0}}function s0(r,t,e,n,i,s,a){const o=new sl,c=new n0,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return l.add(T),T===0?"uv":`uv${T}`}function g(T,E,P,k,F){const Z=k.fog,X=F.geometry,Y=T.isMeshStandardMaterial?k.environment:null,J=(T.isMeshStandardMaterial?e:t).get(T.envMap||Y),W=J&&J.mapping===br?J.image.height:null,at=p[T.type];T.precision!==null&&(f=i.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));const ut=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,At=ut!==void 0?ut.length:0;let Nt=0;X.morphAttributes.position!==void 0&&(Nt=1),X.morphAttributes.normal!==void 0&&(Nt=2),X.morphAttributes.color!==void 0&&(Nt=3);let le,j,q,nt;if(at){const he=Pn[at];le=he.vertexShader,j=he.fragmentShader}else le=T.vertexShader,j=T.fragmentShader,c.update(T),q=c.getVertexShaderID(T),nt=c.getFragmentShaderID(T);const it=r.getRenderTarget(),Et=r.state.buffers.depth.getReversed(),Ut=F.isInstancedMesh===!0,Xt=F.isBatchedMesh===!0,ye=!!T.map,te=!!T.matcap,Ee=!!J,O=!!T.aoMap,on=!!T.lightMap,Kt=!!T.bumpMap,jt=!!T.normalMap,Rt=!!T.displacementMap,ve=!!T.emissiveMap,Ct=!!T.metalnessMap,A=!!T.roughnessMap,y=T.anisotropy>0,H=T.clearcoat>0,Q=T.dispersion>0,et=T.iridescence>0,$=T.sheen>0,wt=T.transmission>0,dt=y&&!!T.anisotropyMap,_t=H&&!!T.clearcoatMap,ee=H&&!!T.clearcoatNormalMap,st=H&&!!T.clearcoatRoughnessMap,vt=et&&!!T.iridescenceMap,Lt=et&&!!T.iridescenceThicknessMap,Dt=$&&!!T.sheenColorMap,Mt=$&&!!T.sheenRoughnessMap,$t=!!T.specularMap,Bt=!!T.specularColorMap,me=!!T.specularIntensityMap,U=wt&&!!T.transmissionMap,lt=wt&&!!T.thicknessMap,K=!!T.gradientMap,tt=!!T.alphaMap,mt=T.alphaTest>0,ft=!!T.alphaHash,kt=!!T.extensions;let be=ri;T.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(be=r.toneMapping);const Ne={shaderID:at,shaderType:T.type,shaderName:T.name,vertexShader:le,fragmentShader:j,defines:T.defines,customVertexShaderID:q,customFragmentShaderID:nt,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:Xt,batchingColor:Xt&&F._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&F.instanceColor!==null,instancingMorph:Ut&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:it===null?r.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Ri,alphaToCoverage:!!T.alphaToCoverage,map:ye,matcap:te,envMap:Ee,envMapMode:Ee&&J.mapping,envMapCubeUVHeight:W,aoMap:O,lightMap:on,bumpMap:Kt,normalMap:jt,displacementMap:d&&Rt,emissiveMap:ve,normalMapObjectSpace:jt&&T.normalMapType===hh,normalMapTangentSpace:jt&&T.normalMapType===lh,metalnessMap:Ct,roughnessMap:A,anisotropy:y,anisotropyMap:dt,clearcoat:H,clearcoatMap:_t,clearcoatNormalMap:ee,clearcoatRoughnessMap:st,dispersion:Q,iridescence:et,iridescenceMap:vt,iridescenceThicknessMap:Lt,sheen:$,sheenColorMap:Dt,sheenRoughnessMap:Mt,specularMap:$t,specularColorMap:Bt,specularIntensityMap:me,transmission:wt,transmissionMap:U,thicknessMap:lt,gradientMap:K,opaque:T.transparent===!1&&T.blending===Ji&&T.alphaToCoverage===!1,alphaMap:tt,alphaTest:mt,alphaHash:ft,combine:T.combine,mapUv:ye&&x(T.map.channel),aoMapUv:O&&x(T.aoMap.channel),lightMapUv:on&&x(T.lightMap.channel),bumpMapUv:Kt&&x(T.bumpMap.channel),normalMapUv:jt&&x(T.normalMap.channel),displacementMapUv:Rt&&x(T.displacementMap.channel),emissiveMapUv:ve&&x(T.emissiveMap.channel),metalnessMapUv:Ct&&x(T.metalnessMap.channel),roughnessMapUv:A&&x(T.roughnessMap.channel),anisotropyMapUv:dt&&x(T.anisotropyMap.channel),clearcoatMapUv:_t&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:ee&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&x(T.sheenRoughnessMap.channel),specularMapUv:$t&&x(T.specularMap.channel),specularColorMapUv:Bt&&x(T.specularColorMap.channel),specularIntensityMapUv:me&&x(T.specularIntensityMap.channel),transmissionMapUv:U&&x(T.transmissionMap.channel),thicknessMapUv:lt&&x(T.thicknessMap.channel),alphaMapUv:tt&&x(T.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(jt||y),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!X.attributes.uv&&(ye||tt),fog:!!Z,useFog:T.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Et,skinning:F.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:Nt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:be,decodeVideoTexture:ye&&T.map.isVideoTexture===!0&&Jt.getTransfer(T.map.colorSpace)===ue,decodeVideoTextureEmissive:ve&&T.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(T.emissiveMap.colorSpace)===ue,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===He,flipSided:T.side===$e,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:kt&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&T.extensions.multiDraw===!0||Xt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne}function m(T){const E=[];if(T.shaderID?E.push(T.shaderID):(E.push(T.customVertexShaderID),E.push(T.customFragmentShaderID)),T.defines!==void 0)for(const P in T.defines)E.push(P),E.push(T.defines[P]);return T.isRawShaderMaterial===!1&&(M(E,T),S(E,T),E.push(r.outputColorSpace)),E.push(T.customProgramCacheKey),E.join()}function M(T,E){T.push(E.precision),T.push(E.outputColorSpace),T.push(E.envMapMode),T.push(E.envMapCubeUVHeight),T.push(E.mapUv),T.push(E.alphaMapUv),T.push(E.lightMapUv),T.push(E.aoMapUv),T.push(E.bumpMapUv),T.push(E.normalMapUv),T.push(E.displacementMapUv),T.push(E.emissiveMapUv),T.push(E.metalnessMapUv),T.push(E.roughnessMapUv),T.push(E.anisotropyMapUv),T.push(E.clearcoatMapUv),T.push(E.clearcoatNormalMapUv),T.push(E.clearcoatRoughnessMapUv),T.push(E.iridescenceMapUv),T.push(E.iridescenceThicknessMapUv),T.push(E.sheenColorMapUv),T.push(E.sheenRoughnessMapUv),T.push(E.specularMapUv),T.push(E.specularColorMapUv),T.push(E.specularIntensityMapUv),T.push(E.transmissionMapUv),T.push(E.thicknessMapUv),T.push(E.combine),T.push(E.fogExp2),T.push(E.sizeAttenuation),T.push(E.morphTargetsCount),T.push(E.morphAttributeCount),T.push(E.numDirLights),T.push(E.numPointLights),T.push(E.numSpotLights),T.push(E.numSpotLightMaps),T.push(E.numHemiLights),T.push(E.numRectAreaLights),T.push(E.numDirLightShadows),T.push(E.numPointLightShadows),T.push(E.numSpotLightShadows),T.push(E.numSpotLightShadowsWithMaps),T.push(E.numLightProbes),T.push(E.shadowMapType),T.push(E.toneMapping),T.push(E.numClippingPlanes),T.push(E.numClipIntersection),T.push(E.depthPacking)}function S(T,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),T.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reverseDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),T.push(o.mask)}function v(T){const E=p[T.type];let P;if(E){const k=Pn[E];P=Bh.clone(k.uniforms)}else P=T.uniforms;return P}function R(T,E){let P;for(let k=0,F=h.length;k<F;k++){const Z=h[k];if(Z.cacheKey===E){P=Z,++P.usedTimes;break}}return P===void 0&&(P=new t0(r,E,T,s),h.push(P)),P}function C(T){if(--T.usedTimes===0){const E=h.indexOf(T);h[E]=h[h.length-1],h.pop(),T.destroy()}}function L(T){c.remove(T)}function I(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:R,releaseProgram:C,releaseShaderCache:L,programs:h,dispose:I}}function r0(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,c){r.get(a)[o]=c}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function a0(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Mc(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Sc(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(u,d,f,p,x,g){let m=r[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},r[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),t++,m}function o(u,d,f,p,x,g){const m=a(u,d,f,p,x,g);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):e.push(m)}function c(u,d,f,p,x,g){const m=a(u,d,f,p,x,g);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):e.unshift(m)}function l(u,d){e.length>1&&e.sort(u||a0),n.length>1&&n.sort(d||Mc),i.length>1&&i.sort(d||Mc)}function h(){for(let u=t,d=r.length;u<d;u++){const f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:o,unshift:c,finish:h,sort:l}}function o0(){let r=new WeakMap;function t(n,i){const s=r.get(n);let a;return s===void 0?(a=new Sc,r.set(n,[a])):i>=s.length?(a=new Sc,s.push(a)):a=s[i],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function c0(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new de};break;case"SpotLight":e={position:new B,direction:new B,color:new de,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new de,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new de,groundColor:new de};break;case"RectAreaLight":e={color:new de,position:new B,halfWidth:new B,halfHeight:new B};break}return r[t.id]=e,e}}}function l0(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let h0=0;function u0(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function d0(r){const t=new c0,e=l0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new B);const i=new B,s=new pe,a=new pe;function o(l){let h=0,u=0,d=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,M=0,S=0,v=0,R=0,C=0,L=0;l.sort(u0);for(let T=0,E=l.length;T<E;T++){const P=l[T],k=P.color,F=P.intensity,Z=P.distance,X=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=k.r*F,u+=k.g*F,d+=k.b*F;else if(P.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(P.sh.coefficients[Y],F);L++}else if(P.isDirectionalLight){const Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const J=P.shadow,W=e.get(P);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=P.shadow.matrix,M++}n.directional[f]=Y,f++}else if(P.isSpotLight){const Y=t.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy(k).multiplyScalar(F),Y.distance=Z,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,n.spot[x]=Y;const J=P.shadow;if(P.map&&(n.spotLightMap[R]=P.map,R++,J.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[x]=J.matrix,P.castShadow){const W=e.get(P);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=X,v++}x++}else if(P.isRectAreaLight){const Y=t.get(P);Y.color.copy(k).multiplyScalar(F),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=Y,g++}else if(P.isPointLight){const Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){const J=P.shadow,W=e.get(P);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,W.shadowCameraNear=J.camera.near,W.shadowCameraFar=J.camera.far,n.pointShadow[p]=W,n.pointShadowMap[p]=X,n.pointShadowMatrix[p]=P.shadow.matrix,S++}n.point[p]=Y,p++}else if(P.isHemisphereLight){const Y=t.get(P);Y.skyColor.copy(P.color).multiplyScalar(F),Y.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[m]=Y,m++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ot.LTC_FLOAT_1,n.rectAreaLTC2=ot.LTC_FLOAT_2):(n.rectAreaLTC1=ot.LTC_HALF_1,n.rectAreaLTC2=ot.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const I=n.hash;(I.directionalLength!==f||I.pointLength!==p||I.spotLength!==x||I.rectAreaLength!==g||I.hemiLength!==m||I.numDirectionalShadows!==M||I.numPointShadows!==S||I.numSpotShadows!==v||I.numSpotMaps!==R||I.numLightProbes!==L)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=v+R-C,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=L,I.directionalLength=f,I.pointLength=p,I.spotLength=x,I.rectAreaLength=g,I.hemiLength=m,I.numDirectionalShadows=M,I.numPointShadows=S,I.numSpotShadows=v,I.numSpotMaps=R,I.numLightProbes=L,n.version=h0++)}function c(l,h){let u=0,d=0,f=0,p=0,x=0;const g=h.matrixWorldInverse;for(let m=0,M=l.length;m<M;m++){const S=l[m];if(S.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),u++}else if(S.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),f++}else if(S.isRectAreaLight){const v=n.rectArea[p];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),a.identity(),s.copy(S.matrixWorld),s.premultiply(g),a.extractRotation(s),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),p++}else if(S.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:o,setupView:c,state:n}}function yc(r){const t=new d0(r),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function f0(r){let t=new WeakMap;function e(i,s=0){const a=t.get(i);let o;return a===void 0?(o=new yc(r),t.set(i,[o])):s>=a.length?(o=new yc(r),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class p0 extends wr{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=oh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class m0 extends wr{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const g0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x0=`uniform sampler2D shadow_pass;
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
}`;function _0(r,t,e){let n=new ul;const i=new fe,s=new fe,a=new we,o=new p0({depthPacking:ch}),c=new m0,l={},h=e.maxTextureSize,u={[qn]:$e,[$e]:qn,[He]:He},d=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:g0,fragmentShader:x0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new ci;p.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new je(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gc;let m=this.type;this.render=function(C,L,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;const T=r.getRenderTarget(),E=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),k=r.state;k.setBlending(si),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const F=m!==Gn&&this.type===Gn,Z=m===Gn&&this.type!==Gn;for(let X=0,Y=C.length;X<Y;X++){const J=C[X],W=J.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const at=W.getFrameExtents();if(i.multiply(at),s.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/at.x),i.x=s.x*at.x,W.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/at.y),i.y=s.y*at.y,W.mapSize.y=s.y)),W.map===null||F===!0||Z===!0){const At=this.type!==Gn?{minFilter:Pe,magFilter:Pe}:{};W.map!==null&&W.map.dispose(),W.map=new ai(i.x,i.y,At),W.map.texture.name=J.name+".shadowMap",W.camera.updateProjectionMatrix()}r.setRenderTarget(W.map),r.clear();const ut=W.getViewportCount();for(let At=0;At<ut;At++){const Nt=W.getViewport(At);a.set(s.x*Nt.x,s.y*Nt.y,s.x*Nt.z,s.y*Nt.w),k.viewport(a),W.updateMatrices(J,At),n=W.getFrustum(),v(L,I,W.camera,J,this.type)}W.isPointLightShadow!==!0&&this.type===Gn&&M(W,I),W.needsUpdate=!1}m=this.type,g.needsUpdate=!1,r.setRenderTarget(T,E,P)};function M(C,L){const I=t.update(x);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new ai(i.x,i.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,r.setRenderTarget(C.mapPass),r.clear(),r.renderBufferDirect(L,null,I,d,x,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,r.setRenderTarget(C.map),r.clear(),r.renderBufferDirect(L,null,I,f,x,null)}function S(C,L,I,T){let E=null;const P=I.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(P!==void 0)E=P;else if(E=I.isPointLight===!0?c:o,r.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){const k=E.uuid,F=L.uuid;let Z=l[k];Z===void 0&&(Z={},l[k]=Z);let X=Z[F];X===void 0&&(X=E.clone(),Z[F]=X,L.addEventListener("dispose",R)),E=X}if(E.visible=L.visible,E.wireframe=L.wireframe,T===Gn?E.side=L.shadowSide!==null?L.shadowSide:L.side:E.side=L.shadowSide!==null?L.shadowSide:u[L.side],E.alphaMap=L.alphaMap,E.alphaTest=L.alphaTest,E.map=L.map,E.clipShadows=L.clipShadows,E.clippingPlanes=L.clippingPlanes,E.clipIntersection=L.clipIntersection,E.displacementMap=L.displacementMap,E.displacementScale=L.displacementScale,E.displacementBias=L.displacementBias,E.wireframeLinewidth=L.wireframeLinewidth,E.linewidth=L.linewidth,I.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const k=r.properties.get(E);k.light=I}return E}function v(C,L,I,T,E){if(C.visible===!1)return;if(C.layers.test(L.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&E===Gn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,C.matrixWorld);const F=t.update(C),Z=C.material;if(Array.isArray(Z)){const X=F.groups;for(let Y=0,J=X.length;Y<J;Y++){const W=X[Y],at=Z[W.materialIndex];if(at&&at.visible){const ut=S(C,at,T,E);C.onBeforeShadow(r,C,L,I,F,ut,W),r.renderBufferDirect(I,null,F,ut,C,W),C.onAfterShadow(r,C,L,I,F,ut,W)}}}else if(Z.visible){const X=S(C,Z,T,E);C.onBeforeShadow(r,C,L,I,F,X,null),r.renderBufferDirect(I,null,F,X,C,null),C.onAfterShadow(r,C,L,I,F,X,null)}}const k=C.children;for(let F=0,Z=k.length;F<Z;F++)v(k[F],L,I,T,E)}function R(C){C.target.removeEventListener("dispose",R);for(const I in l){const T=l[I],E=C.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}const v0={[ua]:da,[fa]:ga,[pa]:xa,[es]:ma,[da]:ua,[ga]:fa,[xa]:pa,[ma]:es};function M0(r,t){function e(){let U=!1;const lt=new we;let K=null;const tt=new we(0,0,0,0);return{setMask:function(mt){K!==mt&&!U&&(r.colorMask(mt,mt,mt,mt),K=mt)},setLocked:function(mt){U=mt},setClear:function(mt,ft,kt,be,Ne){Ne===!0&&(mt*=be,ft*=be,kt*=be),lt.set(mt,ft,kt,be),tt.equals(lt)===!1&&(r.clearColor(mt,ft,kt,be),tt.copy(lt))},reset:function(){U=!1,K=null,tt.set(-1,0,0,0)}}}function n(){let U=!1,lt=!1,K=null,tt=null,mt=null;return{setReversed:function(ft){if(lt!==ft){const kt=t.get("EXT_clip_control");lt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT);const be=mt;mt=null,this.setClear(be)}lt=ft},getReversed:function(){return lt},setTest:function(ft){ft?it(r.DEPTH_TEST):Et(r.DEPTH_TEST)},setMask:function(ft){K!==ft&&!U&&(r.depthMask(ft),K=ft)},setFunc:function(ft){if(lt&&(ft=v0[ft]),tt!==ft){switch(ft){case ua:r.depthFunc(r.NEVER);break;case da:r.depthFunc(r.ALWAYS);break;case fa:r.depthFunc(r.LESS);break;case es:r.depthFunc(r.LEQUAL);break;case pa:r.depthFunc(r.EQUAL);break;case ma:r.depthFunc(r.GEQUAL);break;case ga:r.depthFunc(r.GREATER);break;case xa:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}tt=ft}},setLocked:function(ft){U=ft},setClear:function(ft){mt!==ft&&(lt&&(ft=1-ft),r.clearDepth(ft),mt=ft)},reset:function(){U=!1,K=null,tt=null,mt=null,lt=!1}}}function i(){let U=!1,lt=null,K=null,tt=null,mt=null,ft=null,kt=null,be=null,Ne=null;return{setTest:function(he){U||(he?it(r.STENCIL_TEST):Et(r.STENCIL_TEST))},setMask:function(he){lt!==he&&!U&&(r.stencilMask(he),lt=he)},setFunc:function(he,fn,Fn){(K!==he||tt!==fn||mt!==Fn)&&(r.stencilFunc(he,fn,Fn),K=he,tt=fn,mt=Fn)},setOp:function(he,fn,Fn){(ft!==he||kt!==fn||be!==Fn)&&(r.stencilOp(he,fn,Fn),ft=he,kt=fn,be=Fn)},setLocked:function(he){U=he},setClear:function(he){Ne!==he&&(r.clearStencil(he),Ne=he)},reset:function(){U=!1,lt=null,K=null,tt=null,mt=null,ft=null,kt=null,be=null,Ne=null}}}const s=new e,a=new n,o=new i,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,M=null,S=null,v=null,R=null,C=null,L=new de(0,0,0),I=0,T=!1,E=null,P=null,k=null,F=null,Z=null;const X=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,J=0;const W=r.getParameter(r.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),Y=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),Y=J>=2);let at=null,ut={};const At=r.getParameter(r.SCISSOR_BOX),Nt=r.getParameter(r.VIEWPORT),le=new we().fromArray(At),j=new we().fromArray(Nt);function q(U,lt,K,tt){const mt=new Uint8Array(4),ft=r.createTexture();r.bindTexture(U,ft),r.texParameteri(U,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(U,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let kt=0;kt<K;kt++)U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY?r.texImage3D(lt,0,r.RGBA,1,1,tt,0,r.RGBA,r.UNSIGNED_BYTE,mt):r.texImage2D(lt+kt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,mt);return ft}const nt={};nt[r.TEXTURE_2D]=q(r.TEXTURE_2D,r.TEXTURE_2D,1),nt[r.TEXTURE_CUBE_MAP]=q(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[r.TEXTURE_2D_ARRAY]=q(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),nt[r.TEXTURE_3D]=q(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),it(r.DEPTH_TEST),a.setFunc(es),Kt(!1),jt(Ao),it(r.CULL_FACE),O(si);function it(U){h[U]!==!0&&(r.enable(U),h[U]=!0)}function Et(U){h[U]!==!1&&(r.disable(U),h[U]=!1)}function Ut(U,lt){return u[U]!==lt?(r.bindFramebuffer(U,lt),u[U]=lt,U===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=lt),U===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=lt),!0):!1}function Xt(U,lt){let K=f,tt=!1;if(U){K=d.get(lt),K===void 0&&(K=[],d.set(lt,K));const mt=U.textures;if(K.length!==mt.length||K[0]!==r.COLOR_ATTACHMENT0){for(let ft=0,kt=mt.length;ft<kt;ft++)K[ft]=r.COLOR_ATTACHMENT0+ft;K.length=mt.length,tt=!0}}else K[0]!==r.BACK&&(K[0]=r.BACK,tt=!0);tt&&r.drawBuffers(K)}function ye(U){return p!==U?(r.useProgram(U),p=U,!0):!1}const te={[Ei]:r.FUNC_ADD,[Ul]:r.FUNC_SUBTRACT,[Fl]:r.FUNC_REVERSE_SUBTRACT};te[Nl]=r.MIN,te[kl]=r.MAX;const Ee={[zl]:r.ZERO,[Ol]:r.ONE,[Bl]:r.SRC_COLOR,[la]:r.SRC_ALPHA,[ql]:r.SRC_ALPHA_SATURATE,[Wl]:r.DST_COLOR,[Gl]:r.DST_ALPHA,[Hl]:r.ONE_MINUS_SRC_COLOR,[ha]:r.ONE_MINUS_SRC_ALPHA,[Xl]:r.ONE_MINUS_DST_COLOR,[Vl]:r.ONE_MINUS_DST_ALPHA,[Yl]:r.CONSTANT_COLOR,[Zl]:r.ONE_MINUS_CONSTANT_COLOR,[Kl]:r.CONSTANT_ALPHA,[jl]:r.ONE_MINUS_CONSTANT_ALPHA};function O(U,lt,K,tt,mt,ft,kt,be,Ne,he){if(U===si){x===!0&&(Et(r.BLEND),x=!1);return}if(x===!1&&(it(r.BLEND),x=!0),U!==Il){if(U!==g||he!==T){if((m!==Ei||v!==Ei)&&(r.blendEquation(r.FUNC_ADD),m=Ei,v=Ei),he)switch(U){case Ji:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ca:r.blendFunc(r.ONE,r.ONE);break;case Co:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Ro:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ji:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ca:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Co:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Ro:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,S=null,R=null,C=null,L.set(0,0,0),I=0,g=U,T=he}return}mt=mt||lt,ft=ft||K,kt=kt||tt,(lt!==m||mt!==v)&&(r.blendEquationSeparate(te[lt],te[mt]),m=lt,v=mt),(K!==M||tt!==S||ft!==R||kt!==C)&&(r.blendFuncSeparate(Ee[K],Ee[tt],Ee[ft],Ee[kt]),M=K,S=tt,R=ft,C=kt),(be.equals(L)===!1||Ne!==I)&&(r.blendColor(be.r,be.g,be.b,Ne),L.copy(be),I=Ne),g=U,T=!1}function on(U,lt){U.side===He?Et(r.CULL_FACE):it(r.CULL_FACE);let K=U.side===$e;lt&&(K=!K),Kt(K),U.blending===Ji&&U.transparent===!1?O(si):O(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);const tt=U.stencilWrite;o.setTest(tt),tt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ve(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?it(r.SAMPLE_ALPHA_TO_COVERAGE):Et(r.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(U){E!==U&&(U?r.frontFace(r.CW):r.frontFace(r.CCW),E=U)}function jt(U){U!==Pl?(it(r.CULL_FACE),U!==P&&(U===Ao?r.cullFace(r.BACK):U===Ll?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Et(r.CULL_FACE),P=U}function Rt(U){U!==k&&(Y&&r.lineWidth(U),k=U)}function ve(U,lt,K){U?(it(r.POLYGON_OFFSET_FILL),(F!==lt||Z!==K)&&(r.polygonOffset(lt,K),F=lt,Z=K)):Et(r.POLYGON_OFFSET_FILL)}function Ct(U){U?it(r.SCISSOR_TEST):Et(r.SCISSOR_TEST)}function A(U){U===void 0&&(U=r.TEXTURE0+X-1),at!==U&&(r.activeTexture(U),at=U)}function y(U,lt,K){K===void 0&&(at===null?K=r.TEXTURE0+X-1:K=at);let tt=ut[K];tt===void 0&&(tt={type:void 0,texture:void 0},ut[K]=tt),(tt.type!==U||tt.texture!==lt)&&(at!==K&&(r.activeTexture(K),at=K),r.bindTexture(U,lt||nt[U]),tt.type=U,tt.texture=lt)}function H(){const U=ut[at];U!==void 0&&U.type!==void 0&&(r.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Q(){try{r.compressedTexImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{r.compressedTexImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{r.texSubImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{r.texSubImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function dt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _t(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{r.texStorage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function st(){try{r.texStorage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function vt(){try{r.texImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(){try{r.texImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Dt(U){le.equals(U)===!1&&(r.scissor(U.x,U.y,U.z,U.w),le.copy(U))}function Mt(U){j.equals(U)===!1&&(r.viewport(U.x,U.y,U.z,U.w),j.copy(U))}function $t(U,lt){let K=l.get(lt);K===void 0&&(K=new WeakMap,l.set(lt,K));let tt=K.get(U);tt===void 0&&(tt=r.getUniformBlockIndex(lt,U.name),K.set(U,tt))}function Bt(U,lt){const tt=l.get(lt).get(U);c.get(lt)!==tt&&(r.uniformBlockBinding(lt,tt,U.__bindingPointIndex),c.set(lt,tt))}function me(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},at=null,ut={},u={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,M=null,S=null,v=null,R=null,C=null,L=new de(0,0,0),I=0,T=!1,E=null,P=null,k=null,F=null,Z=null,le.set(0,0,r.canvas.width,r.canvas.height),j.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:it,disable:Et,bindFramebuffer:Ut,drawBuffers:Xt,useProgram:ye,setBlending:O,setMaterial:on,setFlipSided:Kt,setCullFace:jt,setLineWidth:Rt,setPolygonOffset:ve,setScissorTest:Ct,activeTexture:A,bindTexture:y,unbindTexture:H,compressedTexImage2D:Q,compressedTexImage3D:et,texImage2D:vt,texImage3D:Lt,updateUBOMapping:$t,uniformBlockBinding:Bt,texStorage2D:ee,texStorage3D:st,texSubImage2D:$,texSubImage3D:wt,compressedTexSubImage2D:dt,compressedTexSubImage3D:_t,scissor:Dt,viewport:Mt,reset:me}}function bc(r,t,e,n){const i=S0(n);switch(e){case Zc:return r*t;case jc:return r*t;case $c:return r*t*2;case co:return r*t/i.components*i.byteLength;case lo:return r*t/i.components*i.byteLength;case Jc:return r*t*2/i.components*i.byteLength;case ho:return r*t*2/i.components*i.byteLength;case Kc:return r*t*3/i.components*i.byteLength;case wn:return r*t*4/i.components*i.byteLength;case uo:return r*t*4/i.components*i.byteLength;case dr:case fr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case pr:case mr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ba:case wa:return Math.max(r,16)*Math.max(t,8)/4;case ya:case Ea:return Math.max(r,8)*Math.max(t,8)/2;case Ta:case Aa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Ca:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ra:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Pa:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case La:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Da:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Ia:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Ua:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Na:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case ka:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case za:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Oa:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Ba:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Ha:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Ga:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case gr:case Va:case Wa:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Qc:case Xa:return Math.ceil(r/4)*Math.ceil(t/4)*8;case qa:case Ya:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function S0(r){switch(r){case Yn:case Xc:return{byteLength:1,components:1};case As:case qc:case Cs:return{byteLength:2,components:1};case ao:case oo:return{byteLength:2,components:4};case Ci:case ro:case In:return{byteLength:4,components:1};case Yc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function y0(r,t,e,n,i,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new fe,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,y){return f?new OffscreenCanvas(A,y):vr("canvas")}function x(A,y,H){let Q=1;const et=Ct(A);if((et.width>H||et.height>H)&&(Q=H/Math.max(et.width,et.height)),Q<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const $=Math.floor(Q*et.width),wt=Math.floor(Q*et.height);u===void 0&&(u=p($,wt));const dt=y?p($,wt):u;return dt.width=$,dt.height=wt,dt.getContext("2d").drawImage(A,0,0,$,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+$+"x"+wt+")."),dt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),A;return A}function g(A){return A.generateMipmaps}function m(A){r.generateMipmap(A)}function M(A){return A.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?r.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function S(A,y,H,Q,et=!1){if(A!==null){if(r[A]!==void 0)return r[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let $=y;if(y===r.RED&&(H===r.FLOAT&&($=r.R32F),H===r.HALF_FLOAT&&($=r.R16F),H===r.UNSIGNED_BYTE&&($=r.R8)),y===r.RED_INTEGER&&(H===r.UNSIGNED_BYTE&&($=r.R8UI),H===r.UNSIGNED_SHORT&&($=r.R16UI),H===r.UNSIGNED_INT&&($=r.R32UI),H===r.BYTE&&($=r.R8I),H===r.SHORT&&($=r.R16I),H===r.INT&&($=r.R32I)),y===r.RG&&(H===r.FLOAT&&($=r.RG32F),H===r.HALF_FLOAT&&($=r.RG16F),H===r.UNSIGNED_BYTE&&($=r.RG8)),y===r.RG_INTEGER&&(H===r.UNSIGNED_BYTE&&($=r.RG8UI),H===r.UNSIGNED_SHORT&&($=r.RG16UI),H===r.UNSIGNED_INT&&($=r.RG32UI),H===r.BYTE&&($=r.RG8I),H===r.SHORT&&($=r.RG16I),H===r.INT&&($=r.RG32I)),y===r.RGB_INTEGER&&(H===r.UNSIGNED_BYTE&&($=r.RGB8UI),H===r.UNSIGNED_SHORT&&($=r.RGB16UI),H===r.UNSIGNED_INT&&($=r.RGB32UI),H===r.BYTE&&($=r.RGB8I),H===r.SHORT&&($=r.RGB16I),H===r.INT&&($=r.RGB32I)),y===r.RGBA_INTEGER&&(H===r.UNSIGNED_BYTE&&($=r.RGBA8UI),H===r.UNSIGNED_SHORT&&($=r.RGBA16UI),H===r.UNSIGNED_INT&&($=r.RGBA32UI),H===r.BYTE&&($=r.RGBA8I),H===r.SHORT&&($=r.RGBA16I),H===r.INT&&($=r.RGBA32I)),y===r.RGB&&H===r.UNSIGNED_INT_5_9_9_9_REV&&($=r.RGB9_E5),y===r.RGBA){const wt=et?Er:Jt.getTransfer(Q);H===r.FLOAT&&($=r.RGBA32F),H===r.HALF_FLOAT&&($=r.RGBA16F),H===r.UNSIGNED_BYTE&&($=wt===ue?r.SRGB8_ALPHA8:r.RGBA8),H===r.UNSIGNED_SHORT_4_4_4_4&&($=r.RGBA4),H===r.UNSIGNED_SHORT_5_5_5_1&&($=r.RGB5_A1)}return($===r.R16F||$===r.R32F||$===r.RG16F||$===r.RG32F||$===r.RGBA16F||$===r.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function v(A,y){let H;return A?y===null||y===Ci||y===ss?H=r.DEPTH24_STENCIL8:y===In?H=r.DEPTH32F_STENCIL8:y===As&&(H=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ci||y===ss?H=r.DEPTH_COMPONENT24:y===In?H=r.DEPTH_COMPONENT32F:y===As&&(H=r.DEPTH_COMPONENT16),H}function R(A,y){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==Pe&&A.minFilter!==Dn?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function C(A){const y=A.target;y.removeEventListener("dispose",C),I(y),y.isVideoTexture&&h.delete(y)}function L(A){const y=A.target;y.removeEventListener("dispose",L),E(y)}function I(A){const y=n.get(A);if(y.__webglInit===void 0)return;const H=A.source,Q=d.get(H);if(Q){const et=Q[y.__cacheKey];et.usedTimes--,et.usedTimes===0&&T(A),Object.keys(Q).length===0&&d.delete(H)}n.remove(A)}function T(A){const y=n.get(A);r.deleteTexture(y.__webglTexture);const H=A.source,Q=d.get(H);delete Q[y.__cacheKey],a.memory.textures--}function E(A){const y=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(y.__webglFramebuffer[Q]))for(let et=0;et<y.__webglFramebuffer[Q].length;et++)r.deleteFramebuffer(y.__webglFramebuffer[Q][et]);else r.deleteFramebuffer(y.__webglFramebuffer[Q]);y.__webglDepthbuffer&&r.deleteRenderbuffer(y.__webglDepthbuffer[Q])}else{if(Array.isArray(y.__webglFramebuffer))for(let Q=0;Q<y.__webglFramebuffer.length;Q++)r.deleteFramebuffer(y.__webglFramebuffer[Q]);else r.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&r.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&r.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Q=0;Q<y.__webglColorRenderbuffer.length;Q++)y.__webglColorRenderbuffer[Q]&&r.deleteRenderbuffer(y.__webglColorRenderbuffer[Q]);y.__webglDepthRenderbuffer&&r.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const H=A.textures;for(let Q=0,et=H.length;Q<et;Q++){const $=n.get(H[Q]);$.__webglTexture&&(r.deleteTexture($.__webglTexture),a.memory.textures--),n.remove(H[Q])}n.remove(A)}let P=0;function k(){P=0}function F(){const A=P;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),P+=1,A}function Z(A){const y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function X(A,y){const H=n.get(A);if(A.isVideoTexture&&Rt(A),A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){const Q=A.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(H,A,y);return}}e.bindTexture(r.TEXTURE_2D,H.__webglTexture,r.TEXTURE0+y)}function Y(A,y){const H=n.get(A);if(A.version>0&&H.__version!==A.version){j(H,A,y);return}e.bindTexture(r.TEXTURE_2D_ARRAY,H.__webglTexture,r.TEXTURE0+y)}function J(A,y){const H=n.get(A);if(A.version>0&&H.__version!==A.version){j(H,A,y);return}e.bindTexture(r.TEXTURE_3D,H.__webglTexture,r.TEXTURE0+y)}function W(A,y){const H=n.get(A);if(A.version>0&&H.__version!==A.version){q(H,A,y);return}e.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture,r.TEXTURE0+y)}const at={[Ma]:r.REPEAT,[Ti]:r.CLAMP_TO_EDGE,[Sa]:r.MIRRORED_REPEAT},ut={[Pe]:r.NEAREST,[ah]:r.NEAREST_MIPMAP_NEAREST,[Us]:r.NEAREST_MIPMAP_LINEAR,[Dn]:r.LINEAR,[Rr]:r.LINEAR_MIPMAP_NEAREST,[Ai]:r.LINEAR_MIPMAP_LINEAR},At={[uh]:r.NEVER,[xh]:r.ALWAYS,[dh]:r.LESS,[tl]:r.LEQUAL,[fh]:r.EQUAL,[gh]:r.GEQUAL,[ph]:r.GREATER,[mh]:r.NOTEQUAL};function Nt(A,y){if(y.type===In&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Dn||y.magFilter===Rr||y.magFilter===Us||y.magFilter===Ai||y.minFilter===Dn||y.minFilter===Rr||y.minFilter===Us||y.minFilter===Ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(A,r.TEXTURE_WRAP_S,at[y.wrapS]),r.texParameteri(A,r.TEXTURE_WRAP_T,at[y.wrapT]),(A===r.TEXTURE_3D||A===r.TEXTURE_2D_ARRAY)&&r.texParameteri(A,r.TEXTURE_WRAP_R,at[y.wrapR]),r.texParameteri(A,r.TEXTURE_MAG_FILTER,ut[y.magFilter]),r.texParameteri(A,r.TEXTURE_MIN_FILTER,ut[y.minFilter]),y.compareFunction&&(r.texParameteri(A,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(A,r.TEXTURE_COMPARE_FUNC,At[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Pe||y.minFilter!==Us&&y.minFilter!==Ai||y.type===In&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");r.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function le(A,y){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",C));const Q=y.source;let et=d.get(Q);et===void 0&&(et={},d.set(Q,et));const $=Z(y);if($!==A.__cacheKey){et[$]===void 0&&(et[$]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,H=!0),et[$].usedTimes++;const wt=et[A.__cacheKey];wt!==void 0&&(et[A.__cacheKey].usedTimes--,wt.usedTimes===0&&T(y)),A.__cacheKey=$,A.__webglTexture=et[$].texture}return H}function j(A,y,H){let Q=r.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Q=r.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Q=r.TEXTURE_3D);const et=le(A,y),$=y.source;e.bindTexture(Q,A.__webglTexture,r.TEXTURE0+H);const wt=n.get($);if($.version!==wt.__version||et===!0){e.activeTexture(r.TEXTURE0+H);const dt=Jt.getPrimaries(Jt.workingColorSpace),_t=y.colorSpace===Ln?null:Jt.getPrimaries(y.colorSpace),ee=y.colorSpace===Ln||dt===_t?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let st=x(y.image,!1,i.maxTextureSize);st=ve(y,st);const vt=s.convert(y.format,y.colorSpace),Lt=s.convert(y.type);let Dt=S(y.internalFormat,vt,Lt,y.colorSpace,y.isVideoTexture);Nt(Q,y);let Mt;const $t=y.mipmaps,Bt=y.isVideoTexture!==!0,me=wt.__version===void 0||et===!0,U=$.dataReady,lt=R(y,st);if(y.isDepthTexture)Dt=v(y.format===rs,y.type),me&&(Bt?e.texStorage2D(r.TEXTURE_2D,1,Dt,st.width,st.height):e.texImage2D(r.TEXTURE_2D,0,Dt,st.width,st.height,0,vt,Lt,null));else if(y.isDataTexture)if($t.length>0){Bt&&me&&e.texStorage2D(r.TEXTURE_2D,lt,Dt,$t[0].width,$t[0].height);for(let K=0,tt=$t.length;K<tt;K++)Mt=$t[K],Bt?U&&e.texSubImage2D(r.TEXTURE_2D,K,0,0,Mt.width,Mt.height,vt,Lt,Mt.data):e.texImage2D(r.TEXTURE_2D,K,Dt,Mt.width,Mt.height,0,vt,Lt,Mt.data);y.generateMipmaps=!1}else Bt?(me&&e.texStorage2D(r.TEXTURE_2D,lt,Dt,st.width,st.height),U&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,st.width,st.height,vt,Lt,st.data)):e.texImage2D(r.TEXTURE_2D,0,Dt,st.width,st.height,0,vt,Lt,st.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Bt&&me&&e.texStorage3D(r.TEXTURE_2D_ARRAY,lt,Dt,$t[0].width,$t[0].height,st.depth);for(let K=0,tt=$t.length;K<tt;K++)if(Mt=$t[K],y.format!==wn)if(vt!==null)if(Bt){if(U)if(y.layerUpdates.size>0){const mt=bc(Mt.width,Mt.height,y.format,y.type);for(const ft of y.layerUpdates){const kt=Mt.data.subarray(ft*mt/Mt.data.BYTES_PER_ELEMENT,(ft+1)*mt/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,K,0,0,ft,Mt.width,Mt.height,1,vt,kt)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,K,0,0,0,Mt.width,Mt.height,st.depth,vt,Mt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,K,Dt,Mt.width,Mt.height,st.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?U&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,K,0,0,0,Mt.width,Mt.height,st.depth,vt,Lt,Mt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,K,Dt,Mt.width,Mt.height,st.depth,0,vt,Lt,Mt.data)}else{Bt&&me&&e.texStorage2D(r.TEXTURE_2D,lt,Dt,$t[0].width,$t[0].height);for(let K=0,tt=$t.length;K<tt;K++)Mt=$t[K],y.format!==wn?vt!==null?Bt?U&&e.compressedTexSubImage2D(r.TEXTURE_2D,K,0,0,Mt.width,Mt.height,vt,Mt.data):e.compressedTexImage2D(r.TEXTURE_2D,K,Dt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?U&&e.texSubImage2D(r.TEXTURE_2D,K,0,0,Mt.width,Mt.height,vt,Lt,Mt.data):e.texImage2D(r.TEXTURE_2D,K,Dt,Mt.width,Mt.height,0,vt,Lt,Mt.data)}else if(y.isDataArrayTexture)if(Bt){if(me&&e.texStorage3D(r.TEXTURE_2D_ARRAY,lt,Dt,st.width,st.height,st.depth),U)if(y.layerUpdates.size>0){const K=bc(st.width,st.height,y.format,y.type);for(const tt of y.layerUpdates){const mt=st.data.subarray(tt*K/st.data.BYTES_PER_ELEMENT,(tt+1)*K/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,tt,st.width,st.height,1,vt,Lt,mt)}y.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,vt,Lt,st.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Dt,st.width,st.height,st.depth,0,vt,Lt,st.data);else if(y.isData3DTexture)Bt?(me&&e.texStorage3D(r.TEXTURE_3D,lt,Dt,st.width,st.height,st.depth),U&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,vt,Lt,st.data)):e.texImage3D(r.TEXTURE_3D,0,Dt,st.width,st.height,st.depth,0,vt,Lt,st.data);else if(y.isFramebufferTexture){if(me)if(Bt)e.texStorage2D(r.TEXTURE_2D,lt,Dt,st.width,st.height);else{let K=st.width,tt=st.height;for(let mt=0;mt<lt;mt++)e.texImage2D(r.TEXTURE_2D,mt,Dt,K,tt,0,vt,Lt,null),K>>=1,tt>>=1}}else if($t.length>0){if(Bt&&me){const K=Ct($t[0]);e.texStorage2D(r.TEXTURE_2D,lt,Dt,K.width,K.height)}for(let K=0,tt=$t.length;K<tt;K++)Mt=$t[K],Bt?U&&e.texSubImage2D(r.TEXTURE_2D,K,0,0,vt,Lt,Mt):e.texImage2D(r.TEXTURE_2D,K,Dt,vt,Lt,Mt);y.generateMipmaps=!1}else if(Bt){if(me){const K=Ct(st);e.texStorage2D(r.TEXTURE_2D,lt,Dt,K.width,K.height)}U&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,vt,Lt,st)}else e.texImage2D(r.TEXTURE_2D,0,Dt,vt,Lt,st);g(y)&&m(Q),wt.__version=$.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function q(A,y,H){if(y.image.length!==6)return;const Q=le(A,y),et=y.source;e.bindTexture(r.TEXTURE_CUBE_MAP,A.__webglTexture,r.TEXTURE0+H);const $=n.get(et);if(et.version!==$.__version||Q===!0){e.activeTexture(r.TEXTURE0+H);const wt=Jt.getPrimaries(Jt.workingColorSpace),dt=y.colorSpace===Ln?null:Jt.getPrimaries(y.colorSpace),_t=y.colorSpace===Ln||wt===dt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);const ee=y.isCompressedTexture||y.image[0].isCompressedTexture,st=y.image[0]&&y.image[0].isDataTexture,vt=[];for(let tt=0;tt<6;tt++)!ee&&!st?vt[tt]=x(y.image[tt],!0,i.maxCubemapSize):vt[tt]=st?y.image[tt].image:y.image[tt],vt[tt]=ve(y,vt[tt]);const Lt=vt[0],Dt=s.convert(y.format,y.colorSpace),Mt=s.convert(y.type),$t=S(y.internalFormat,Dt,Mt,y.colorSpace),Bt=y.isVideoTexture!==!0,me=$.__version===void 0||Q===!0,U=et.dataReady;let lt=R(y,Lt);Nt(r.TEXTURE_CUBE_MAP,y);let K;if(ee){Bt&&me&&e.texStorage2D(r.TEXTURE_CUBE_MAP,lt,$t,Lt.width,Lt.height);for(let tt=0;tt<6;tt++){K=vt[tt].mipmaps;for(let mt=0;mt<K.length;mt++){const ft=K[mt];y.format!==wn?Dt!==null?Bt?U&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt,0,0,ft.width,ft.height,Dt,ft.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt,$t,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt,0,0,ft.width,ft.height,Dt,Mt,ft.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt,$t,ft.width,ft.height,0,Dt,Mt,ft.data)}}}else{if(K=y.mipmaps,Bt&&me){K.length>0&&lt++;const tt=Ct(vt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,lt,$t,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(st){Bt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,vt[tt].width,vt[tt].height,Dt,Mt,vt[tt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,$t,vt[tt].width,vt[tt].height,0,Dt,Mt,vt[tt].data);for(let mt=0;mt<K.length;mt++){const kt=K[mt].image[tt].image;Bt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt+1,0,0,kt.width,kt.height,Dt,Mt,kt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt+1,$t,kt.width,kt.height,0,Dt,Mt,kt.data)}}else{Bt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Dt,Mt,vt[tt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,$t,Dt,Mt,vt[tt]);for(let mt=0;mt<K.length;mt++){const ft=K[mt];Bt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt+1,0,0,Dt,Mt,ft.image[tt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt+1,$t,Dt,Mt,ft.image[tt])}}}g(y)&&m(r.TEXTURE_CUBE_MAP),$.__version=et.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function nt(A,y,H,Q,et,$){const wt=s.convert(H.format,H.colorSpace),dt=s.convert(H.type),_t=S(H.internalFormat,wt,dt,H.colorSpace),ee=n.get(y),st=n.get(H);if(st.__renderTarget=y,!ee.__hasExternalTextures){const vt=Math.max(1,y.width>>$),Lt=Math.max(1,y.height>>$);et===r.TEXTURE_3D||et===r.TEXTURE_2D_ARRAY?e.texImage3D(et,$,_t,vt,Lt,y.depth,0,wt,dt,null):e.texImage2D(et,$,_t,vt,Lt,0,wt,dt,null)}e.bindFramebuffer(r.FRAMEBUFFER,A),jt(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Q,et,st.__webglTexture,0,Kt(y)):(et===r.TEXTURE_2D||et>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Q,et,st.__webglTexture,$),e.bindFramebuffer(r.FRAMEBUFFER,null)}function it(A,y,H){if(r.bindRenderbuffer(r.RENDERBUFFER,A),y.depthBuffer){const Q=y.depthTexture,et=Q&&Q.isDepthTexture?Q.type:null,$=v(y.stencilBuffer,et),wt=y.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,dt=Kt(y);jt(y)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,dt,$,y.width,y.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,dt,$,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,$,y.width,y.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,wt,r.RENDERBUFFER,A)}else{const Q=y.textures;for(let et=0;et<Q.length;et++){const $=Q[et],wt=s.convert($.format,$.colorSpace),dt=s.convert($.type),_t=S($.internalFormat,wt,dt,$.colorSpace),ee=Kt(y);H&&jt(y)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ee,_t,y.width,y.height):jt(y)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ee,_t,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,_t,y.width,y.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Et(A,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(y.depthTexture);Q.__renderTarget=y,(!Q.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),X(y.depthTexture,0);const et=Q.__webglTexture,$=Kt(y);if(y.depthTexture.format===Qi)jt(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,et,0,$):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,et,0);else if(y.depthTexture.format===rs)jt(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,et,0,$):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Ut(A){const y=n.get(A),H=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){const Q=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Q){const et=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Q.removeEventListener("dispose",et)};Q.addEventListener("dispose",et),y.__depthDisposeCallback=et}y.__boundDepthTexture=Q}if(A.depthTexture&&!y.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Et(y.__webglFramebuffer,A)}else if(H){y.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer[Q]),y.__webglDepthbuffer[Q]===void 0)y.__webglDepthbuffer[Q]=r.createRenderbuffer(),it(y.__webglDepthbuffer[Q],A,!1);else{const et=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,$=y.__webglDepthbuffer[Q];r.bindRenderbuffer(r.RENDERBUFFER,$),r.framebufferRenderbuffer(r.FRAMEBUFFER,et,r.RENDERBUFFER,$)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=r.createRenderbuffer(),it(y.__webglDepthbuffer,A,!1);else{const Q=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,et=y.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,et),r.framebufferRenderbuffer(r.FRAMEBUFFER,Q,r.RENDERBUFFER,et)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Xt(A,y,H){const Q=n.get(A);y!==void 0&&nt(Q.__webglFramebuffer,A,A.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),H!==void 0&&Ut(A)}function ye(A){const y=A.texture,H=n.get(A),Q=n.get(y);A.addEventListener("dispose",L);const et=A.textures,$=A.isWebGLCubeRenderTarget===!0,wt=et.length>1;if(wt||(Q.__webglTexture===void 0&&(Q.__webglTexture=r.createTexture()),Q.__version=y.version,a.memory.textures++),$){H.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer[dt]=[];for(let _t=0;_t<y.mipmaps.length;_t++)H.__webglFramebuffer[dt][_t]=r.createFramebuffer()}else H.__webglFramebuffer[dt]=r.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer=[];for(let dt=0;dt<y.mipmaps.length;dt++)H.__webglFramebuffer[dt]=r.createFramebuffer()}else H.__webglFramebuffer=r.createFramebuffer();if(wt)for(let dt=0,_t=et.length;dt<_t;dt++){const ee=n.get(et[dt]);ee.__webglTexture===void 0&&(ee.__webglTexture=r.createTexture(),a.memory.textures++)}if(A.samples>0&&jt(A)===!1){H.__webglMultisampledFramebuffer=r.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let dt=0;dt<et.length;dt++){const _t=et[dt];H.__webglColorRenderbuffer[dt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,H.__webglColorRenderbuffer[dt]);const ee=s.convert(_t.format,_t.colorSpace),st=s.convert(_t.type),vt=S(_t.internalFormat,ee,st,_t.colorSpace,A.isXRRenderTarget===!0),Lt=Kt(A);r.renderbufferStorageMultisample(r.RENDERBUFFER,Lt,vt,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+dt,r.RENDERBUFFER,H.__webglColorRenderbuffer[dt])}r.bindRenderbuffer(r.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=r.createRenderbuffer(),it(H.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if($){e.bindTexture(r.TEXTURE_CUBE_MAP,Q.__webglTexture),Nt(r.TEXTURE_CUBE_MAP,y);for(let dt=0;dt<6;dt++)if(y.mipmaps&&y.mipmaps.length>0)for(let _t=0;_t<y.mipmaps.length;_t++)nt(H.__webglFramebuffer[dt][_t],A,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+dt,_t);else nt(H.__webglFramebuffer[dt],A,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);g(y)&&m(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let dt=0,_t=et.length;dt<_t;dt++){const ee=et[dt],st=n.get(ee);e.bindTexture(r.TEXTURE_2D,st.__webglTexture),Nt(r.TEXTURE_2D,ee),nt(H.__webglFramebuffer,A,ee,r.COLOR_ATTACHMENT0+dt,r.TEXTURE_2D,0),g(ee)&&m(r.TEXTURE_2D)}e.unbindTexture()}else{let dt=r.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(dt=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(dt,Q.__webglTexture),Nt(dt,y),y.mipmaps&&y.mipmaps.length>0)for(let _t=0;_t<y.mipmaps.length;_t++)nt(H.__webglFramebuffer[_t],A,y,r.COLOR_ATTACHMENT0,dt,_t);else nt(H.__webglFramebuffer,A,y,r.COLOR_ATTACHMENT0,dt,0);g(y)&&m(dt),e.unbindTexture()}A.depthBuffer&&Ut(A)}function te(A){const y=A.textures;for(let H=0,Q=y.length;H<Q;H++){const et=y[H];if(g(et)){const $=M(A),wt=n.get(et).__webglTexture;e.bindTexture($,wt),m($),e.unbindTexture()}}}const Ee=[],O=[];function on(A){if(A.samples>0){if(jt(A)===!1){const y=A.textures,H=A.width,Q=A.height;let et=r.COLOR_BUFFER_BIT;const $=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,wt=n.get(A),dt=y.length>1;if(dt)for(let _t=0;_t<y.length;_t++)e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let _t=0;_t<y.length;_t++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(et|=r.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(et|=r.STENCIL_BUFFER_BIT)),dt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,wt.__webglColorRenderbuffer[_t]);const ee=n.get(y[_t]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ee,0)}r.blitFramebuffer(0,0,H,Q,0,0,H,Q,et,r.NEAREST),c===!0&&(Ee.length=0,O.length=0,Ee.push(r.COLOR_ATTACHMENT0+_t),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Ee.push($),O.push($),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,O)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ee))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),dt)for(let _t=0;_t<y.length;_t++){e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.RENDERBUFFER,wt.__webglColorRenderbuffer[_t]);const ee=n.get(y[_t]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.TEXTURE_2D,ee,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const y=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[y])}}}function Kt(A){return Math.min(i.maxSamples,A.samples)}function jt(A){const y=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Rt(A){const y=a.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function ve(A,y){const H=A.colorSpace,Q=A.format,et=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==Ri&&H!==Ln&&(Jt.getTransfer(H)===ue?(Q!==wn||et!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),y}function Ct(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=k,this.setTexture2D=X,this.setTexture2DArray=Y,this.setTexture3D=J,this.setTextureCube=W,this.rebindTextures=Xt,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=on,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=jt}function b0(r,t){function e(n,i=Ln){let s;const a=Jt.getTransfer(i);if(n===Yn)return r.UNSIGNED_BYTE;if(n===ao)return r.UNSIGNED_SHORT_4_4_4_4;if(n===oo)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Yc)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Xc)return r.BYTE;if(n===qc)return r.SHORT;if(n===As)return r.UNSIGNED_SHORT;if(n===ro)return r.INT;if(n===Ci)return r.UNSIGNED_INT;if(n===In)return r.FLOAT;if(n===Cs)return r.HALF_FLOAT;if(n===Zc)return r.ALPHA;if(n===Kc)return r.RGB;if(n===wn)return r.RGBA;if(n===jc)return r.LUMINANCE;if(n===$c)return r.LUMINANCE_ALPHA;if(n===Qi)return r.DEPTH_COMPONENT;if(n===rs)return r.DEPTH_STENCIL;if(n===co)return r.RED;if(n===lo)return r.RED_INTEGER;if(n===Jc)return r.RG;if(n===ho)return r.RG_INTEGER;if(n===uo)return r.RGBA_INTEGER;if(n===dr||n===fr||n===pr||n===mr)if(a===ue)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===dr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===dr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ya||n===ba||n===Ea||n===wa)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ya)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ba)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ea)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ta||n===Aa||n===Ca)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ta||n===Aa)return a===ue?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ca)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ra||n===Pa||n===La||n===Da||n===Ia||n===Ua||n===Fa||n===Na||n===ka||n===za||n===Oa||n===Ba||n===Ha||n===Ga)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ra)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pa)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===La)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Da)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ia)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ua)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fa)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Na)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ka)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===za)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oa)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ba)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ha)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ga)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gr||n===Va||n===Wa)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===gr)return a===ue?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Va)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qc||n===Xa||n===qa||n===Ya)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===gr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Xa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ya)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ss?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}class E0 extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ss extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const w0={type:"move"};class sa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ss,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ss,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ss,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,n),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(w0)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ss;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const T0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A0=`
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

}`;class C0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ge,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Fe({vertexShader:T0,fragmentShader:A0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new je(new Zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class R0 extends cs{constructor(t,e){super();const n=this;let i=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,p=null;const x=new C0,g=e.getContextAttributes();let m=null,M=null;const S=[],v=[],R=new fe;let C=null;const L=new bn;L.viewport=new we;const I=new bn;I.viewport=new we;const T=[L,I],E=new E0;let P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let q=S[j];return q===void 0&&(q=new sa,S[j]=q),q.getTargetRaySpace()},this.getControllerGrip=function(j){let q=S[j];return q===void 0&&(q=new sa,S[j]=q),q.getGripSpace()},this.getHand=function(j){let q=S[j];return q===void 0&&(q=new sa,S[j]=q),q.getHandSpace()};function F(j){const q=v.indexOf(j.inputSource);if(q===-1)return;const nt=S[q];nt!==void 0&&(nt.update(j.inputSource,j.frame,l||a),nt.dispatchEvent({type:j.type,data:j.inputSource}))}function Z(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",Z),i.removeEventListener("inputsourceschange",X);for(let j=0;j<S.length;j++){const q=v[j];q!==null&&(v[j]=null,S[j].disconnect(q))}P=null,k=null,x.reset(),t.setRenderTarget(m),f=null,d=null,u=null,i=null,M=null,le.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",Z),i.addEventListener("inputsourceschange",X),g.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(R),i.renderState.layers===void 0){const q={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,q),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new ai(f.framebufferWidth,f.framebufferHeight,{format:wn,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let q=null,nt=null,it=null;g.depth&&(it=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,q=g.stencil?rs:Qi,nt=g.stencil?ss:Ci);const Et={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:s};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(Et),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new ai(d.textureWidth,d.textureHeight,{format:wn,type:Yn,depthTexture:new mo(d.textureWidth,d.textureHeight,nt,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),le.setContext(i),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function X(j){for(let q=0;q<j.removed.length;q++){const nt=j.removed[q],it=v.indexOf(nt);it>=0&&(v[it]=null,S[it].disconnect(nt))}for(let q=0;q<j.added.length;q++){const nt=j.added[q];let it=v.indexOf(nt);if(it===-1){for(let Ut=0;Ut<S.length;Ut++)if(Ut>=v.length){v.push(nt),it=Ut;break}else if(v[Ut]===null){v[Ut]=nt,it=Ut;break}if(it===-1)break}const Et=S[it];Et&&Et.connect(nt)}}const Y=new B,J=new B;function W(j,q,nt){Y.setFromMatrixPosition(q.matrixWorld),J.setFromMatrixPosition(nt.matrixWorld);const it=Y.distanceTo(J),Et=q.projectionMatrix.elements,Ut=nt.projectionMatrix.elements,Xt=Et[14]/(Et[10]-1),ye=Et[14]/(Et[10]+1),te=(Et[9]+1)/Et[5],Ee=(Et[9]-1)/Et[5],O=(Et[8]-1)/Et[0],on=(Ut[8]+1)/Ut[0],Kt=Xt*O,jt=Xt*on,Rt=it/(-O+on),ve=Rt*-O;if(q.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(ve),j.translateZ(Rt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Et[10]===-1)j.projectionMatrix.copy(q.projectionMatrix),j.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{const Ct=Xt+Rt,A=ye+Rt,y=Kt-ve,H=jt+(it-ve),Q=te*ye/A*Ct,et=Ee*ye/A*Ct;j.projectionMatrix.makePerspective(y,H,Q,et,Ct,A),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function at(j,q){q===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(q.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let q=j.near,nt=j.far;x.texture!==null&&(x.depthNear>0&&(q=x.depthNear),x.depthFar>0&&(nt=x.depthFar)),E.near=I.near=L.near=q,E.far=I.far=L.far=nt,(P!==E.near||k!==E.far)&&(i.updateRenderState({depthNear:E.near,depthFar:E.far}),P=E.near,k=E.far),L.layers.mask=j.layers.mask|2,I.layers.mask=j.layers.mask|4,E.layers.mask=L.layers.mask|I.layers.mask;const it=j.parent,Et=E.cameras;at(E,it);for(let Ut=0;Ut<Et.length;Ut++)at(Et[Ut],it);Et.length===2?W(E,L,I):E.projectionMatrix.copy(L.projectionMatrix),ut(j,E,it)};function ut(j,q,nt){nt===null?j.matrix.copy(q.matrixWorld):(j.matrix.copy(nt.matrixWorld),j.matrix.invert(),j.matrix.multiply(q.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(q.projectionMatrix),j.projectionMatrixInverse.copy(q.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Za*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(j){c=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(E)};let At=null;function Nt(j,q){if(h=q.getViewerPose(l||a),p=q,h!==null){const nt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let it=!1;nt.length!==E.cameras.length&&(E.cameras.length=0,it=!0);for(let Ut=0;Ut<nt.length;Ut++){const Xt=nt[Ut];let ye=null;if(f!==null)ye=f.getViewport(Xt);else{const Ee=u.getViewSubImage(d,Xt);ye=Ee.viewport,Ut===0&&(t.setRenderTargetTextures(M,Ee.colorTexture,d.ignoreDepthValues?void 0:Ee.depthStencilTexture),t.setRenderTarget(M))}let te=T[Ut];te===void 0&&(te=new bn,te.layers.enable(Ut),te.viewport=new we,T[Ut]=te),te.matrix.fromArray(Xt.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(Xt.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(ye.x,ye.y,ye.width,ye.height),Ut===0&&(E.matrix.copy(te.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),it===!0&&E.cameras.push(te)}const Et=i.enabledFeatures;if(Et&&Et.includes("depth-sensing")){const Ut=u.getDepthInformation(nt[0]);Ut&&Ut.isValid&&Ut.texture&&x.init(t,Ut,i.renderState)}}for(let nt=0;nt<S.length;nt++){const it=v[nt],Et=S[nt];it!==null&&Et!==void 0&&Et.update(it,q,l||a)}At&&At(j,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),p=null}const le=new dl;le.setAnimationLoop(Nt),this.setAnimationLoop=function(j){At=j},this.dispose=function(){}}}const gi=new An,P0=new pe;function L0(r,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,cl(r)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,M,S,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(g,m):m.isMeshToonMaterial?(s(g,m),u(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m)):m.isMeshStandardMaterial?(s(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),x(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,M,S):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===$e&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===$e&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const M=t.get(m),S=M.envMap,v=M.envMapRotation;S&&(g.envMap.value=S,gi.copy(v),gi.x*=-1,gi.y*=-1,gi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),g.envMapRotation.value.setFromMatrix4(P0.makeRotationFromEuler(gi)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,M,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=S*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,M){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$e&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){const M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function D0(r,t,e,n){let i={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,S){const v=S.program;n.uniformBlockBinding(M,v)}function l(M,S){let v=i[M.id];v===void 0&&(p(M),v=h(M),i[M.id]=v,M.addEventListener("dispose",g));const R=S.program;n.updateUBOMapping(M,R);const C=t.render.frame;s[M.id]!==C&&(d(M),s[M.id]=C)}function h(M){const S=u();M.__bindingPointIndex=S;const v=r.createBuffer(),R=M.__size,C=M.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,R,C),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,S,v),v}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const S=i[M.id],v=M.uniforms,R=M.__cache;r.bindBuffer(r.UNIFORM_BUFFER,S);for(let C=0,L=v.length;C<L;C++){const I=Array.isArray(v[C])?v[C]:[v[C]];for(let T=0,E=I.length;T<E;T++){const P=I[T];if(f(P,C,T,R)===!0){const k=P.__offset,F=Array.isArray(P.value)?P.value:[P.value];let Z=0;for(let X=0;X<F.length;X++){const Y=F[X],J=x(Y);typeof Y=="number"||typeof Y=="boolean"?(P.__data[0]=Y,r.bufferSubData(r.UNIFORM_BUFFER,k+Z,P.__data)):Y.isMatrix3?(P.__data[0]=Y.elements[0],P.__data[1]=Y.elements[1],P.__data[2]=Y.elements[2],P.__data[3]=0,P.__data[4]=Y.elements[3],P.__data[5]=Y.elements[4],P.__data[6]=Y.elements[5],P.__data[7]=0,P.__data[8]=Y.elements[6],P.__data[9]=Y.elements[7],P.__data[10]=Y.elements[8],P.__data[11]=0):(Y.toArray(P.__data,Z),Z+=J.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,k,P.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(M,S,v,R){const C=M.value,L=S+"_"+v;if(R[L]===void 0)return typeof C=="number"||typeof C=="boolean"?R[L]=C:R[L]=C.clone(),!0;{const I=R[L];if(typeof C=="number"||typeof C=="boolean"){if(I!==C)return R[L]=C,!0}else if(I.equals(C)===!1)return I.copy(C),!0}return!1}function p(M){const S=M.uniforms;let v=0;const R=16;for(let L=0,I=S.length;L<I;L++){const T=Array.isArray(S[L])?S[L]:[S[L]];for(let E=0,P=T.length;E<P;E++){const k=T[E],F=Array.isArray(k.value)?k.value:[k.value];for(let Z=0,X=F.length;Z<X;Z++){const Y=F[Z],J=x(Y),W=v%R,at=W%J.boundary,ut=W+at;v+=at,ut!==0&&R-ut<J.storage&&(v+=R-ut),k.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=J.storage}}}const C=v%R;return C>0&&(v+=R-C),M.__size=v,M.__cache={},this}function x(M){const S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function g(M){const S=M.target;S.removeEventListener("dispose",g);const v=a.indexOf(S.__bindingPointIndex);a.splice(v,1),r.deleteBuffer(i[S.id]),delete i[S.id],delete s[S.id]}function m(){for(const M in i)r.deleteBuffer(i[M]);a=[],i={},s={}}return{bind:c,update:l,dispose:m}}class I0{constructor(t={}){const{canvas:e=vh(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const p=new Uint32Array(4),x=new Int32Array(4);let g=null,m=null;const M=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=un,this.toneMapping=ri,this.toneMappingExposure=1;const v=this;let R=!1,C=0,L=0,I=null,T=-1,E=null;const P=new we,k=new we;let F=null;const Z=new de(0);let X=0,Y=e.width,J=e.height,W=1,at=null,ut=null;const At=new we(0,0,Y,J),Nt=new we(0,0,Y,J);let le=!1;const j=new ul;let q=!1,nt=!1;const it=new pe,Et=new pe,Ut=new B,Xt=new we,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let te=!1;function Ee(){return I===null?W:1}let O=n;function on(b,N){return e.getContext(b,N)}try{const b={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${so}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),O===null){const N="webgl2";if(O=on(N,b),O===null)throw on(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Kt,jt,Rt,ve,Ct,A,y,H,Q,et,$,wt,dt,_t,ee,st,vt,Lt,Dt,Mt,$t,Bt,me,U;function lt(){Kt=new zf(O),Kt.init(),Bt=new b0(O,Kt),jt=new Df(O,Kt,t,Bt),Rt=new M0(O,Kt),jt.reverseDepthBuffer&&d&&Rt.buffers.depth.setReversed(!0),ve=new Hf(O),Ct=new r0,A=new y0(O,Kt,Rt,Ct,jt,Bt,ve),y=new Uf(v),H=new kf(v),Q=new Yh(O),me=new Pf(O,Q),et=new Of(O,Q,ve,me),$=new Vf(O,et,Q,ve),Dt=new Gf(O,jt,A),st=new If(Ct),wt=new s0(v,y,H,Kt,jt,me,st),dt=new L0(v,Ct),_t=new o0,ee=new f0(Kt),Lt=new Rf(v,y,H,Rt,$,f,c),vt=new _0(v,$,jt),U=new D0(O,ve,jt,Rt),Mt=new Lf(O,Kt,ve),$t=new Bf(O,Kt,ve),ve.programs=wt.programs,v.capabilities=jt,v.extensions=Kt,v.properties=Ct,v.renderLists=_t,v.shadowMap=vt,v.state=Rt,v.info=ve}lt();const K=new R0(v,O);this.xr=K,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const b=Kt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Kt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(b){b!==void 0&&(W=b,this.setSize(Y,J,!1))},this.getSize=function(b){return b.set(Y,J)},this.setSize=function(b,N,G=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=b,J=N,e.width=Math.floor(b*W),e.height=Math.floor(N*W),G===!0&&(e.style.width=b+"px",e.style.height=N+"px"),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(Y*W,J*W).floor()},this.setDrawingBufferSize=function(b,N,G){Y=b,J=N,W=G,e.width=Math.floor(b*G),e.height=Math.floor(N*G),this.setViewport(0,0,b,N)},this.getCurrentViewport=function(b){return b.copy(P)},this.getViewport=function(b){return b.copy(At)},this.setViewport=function(b,N,G,V){b.isVector4?At.set(b.x,b.y,b.z,b.w):At.set(b,N,G,V),Rt.viewport(P.copy(At).multiplyScalar(W).round())},this.getScissor=function(b){return b.copy(Nt)},this.setScissor=function(b,N,G,V){b.isVector4?Nt.set(b.x,b.y,b.z,b.w):Nt.set(b,N,G,V),Rt.scissor(k.copy(Nt).multiplyScalar(W).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(b){Rt.setScissorTest(le=b)},this.setOpaqueSort=function(b){at=b},this.setTransparentSort=function(b){ut=b},this.getClearColor=function(b){return b.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor.apply(Lt,arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha.apply(Lt,arguments)},this.clear=function(b=!0,N=!0,G=!0){let V=0;if(b){let z=!1;if(I!==null){const rt=I.texture.format;z=rt===uo||rt===ho||rt===lo}if(z){const rt=I.texture.type,pt=rt===Yn||rt===Ci||rt===As||rt===ss||rt===ao||rt===oo,St=Lt.getClearColor(),yt=Lt.getClearAlpha(),It=St.r,zt=St.g,bt=St.b;pt?(p[0]=It,p[1]=zt,p[2]=bt,p[3]=yt,O.clearBufferuiv(O.COLOR,0,p)):(x[0]=It,x[1]=zt,x[2]=bt,x[3]=yt,O.clearBufferiv(O.COLOR,0,x))}else V|=O.COLOR_BUFFER_BIT}N&&(V|=O.DEPTH_BUFFER_BIT),G&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),_t.dispose(),ee.dispose(),Ct.dispose(),y.dispose(),H.dispose(),$.dispose(),me.dispose(),U.dispose(),wt.dispose(),K.dispose(),K.removeEventListener("sessionstart",vo),K.removeEventListener("sessionend",Mo),hi.stop()};function tt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const b=ve.autoReset,N=vt.enabled,G=vt.autoUpdate,V=vt.needsUpdate,z=vt.type;lt(),ve.autoReset=b,vt.enabled=N,vt.autoUpdate=G,vt.needsUpdate=V,vt.type=z}function ft(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function kt(b){const N=b.target;N.removeEventListener("dispose",kt),be(N)}function be(b){Ne(b),Ct.remove(b)}function Ne(b){const N=Ct.get(b).programs;N!==void 0&&(N.forEach(function(G){wt.releaseProgram(G)}),b.isShaderMaterial&&wt.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,G,V,z,rt){N===null&&(N=ye);const pt=z.isMesh&&z.matrixWorld.determinant()<0,St=wl(b,N,G,V,z);Rt.setMaterial(V,pt);let yt=G.index,It=1;if(V.wireframe===!0){if(yt=et.getWireframeAttribute(G),yt===void 0)return;It=2}const zt=G.drawRange,bt=G.attributes.position;let ie=zt.start*It,ge=(zt.start+zt.count)*It;rt!==null&&(ie=Math.max(ie,rt.start*It),ge=Math.min(ge,(rt.start+rt.count)*It)),yt!==null?(ie=Math.max(ie,0),ge=Math.min(ge,yt.count)):bt!=null&&(ie=Math.max(ie,0),ge=Math.min(ge,bt.count));const Me=ge-ie;if(Me<0||Me===1/0)return;me.setup(z,V,St,G,yt);let qe,ae=Mt;if(yt!==null&&(qe=Q.get(yt),ae=$t,ae.setIndex(qe)),z.isMesh)V.wireframe===!0?(Rt.setLineWidth(V.wireframeLinewidth*Ee()),ae.setMode(O.LINES)):ae.setMode(O.TRIANGLES);else if(z.isLine){let Tt=V.linewidth;Tt===void 0&&(Tt=1),Rt.setLineWidth(Tt*Ee()),z.isLineSegments?ae.setMode(O.LINES):z.isLineLoop?ae.setMode(O.LINE_LOOP):ae.setMode(O.LINE_STRIP)}else z.isPoints?ae.setMode(O.POINTS):z.isSprite&&ae.setMode(O.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)ae.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Kt.get("WEBGL_multi_draw"))ae.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Tt=z._multiDrawStarts,Nn=z._multiDrawCounts,oe=z._multiDrawCount,pn=yt?Q.get(yt).bytesPerElement:1,Di=Ct.get(V).currentProgram.getUniforms();for(let Je=0;Je<oe;Je++)Di.setValue(O,"_gl_DrawID",Je),ae.render(Tt[Je]/pn,Nn[Je])}else if(z.isInstancedMesh)ae.renderInstances(ie,Me,z.count);else if(G.isInstancedBufferGeometry){const Tt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Nn=Math.min(G.instanceCount,Tt);ae.renderInstances(ie,Me,Nn)}else ae.render(ie,Me)};function he(b,N,G){b.transparent===!0&&b.side===He&&b.forceSinglePass===!1?(b.side=$e,b.needsUpdate=!0,Is(b,N,G),b.side=qn,b.needsUpdate=!0,Is(b,N,G),b.side=He):Is(b,N,G)}this.compile=function(b,N,G=null){G===null&&(G=b),m=ee.get(G),m.init(N),S.push(m),G.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),b!==G&&b.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),m.setupLights();const V=new Set;return b.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const rt=z.material;if(rt)if(Array.isArray(rt))for(let pt=0;pt<rt.length;pt++){const St=rt[pt];he(St,G,z),V.add(St)}else he(rt,G,z),V.add(rt)}),S.pop(),m=null,V},this.compileAsync=function(b,N,G=null){const V=this.compile(b,N,G);return new Promise(z=>{function rt(){if(V.forEach(function(pt){Ct.get(pt).currentProgram.isReady()&&V.delete(pt)}),V.size===0){z(b);return}setTimeout(rt,10)}Kt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let fn=null;function Fn(b){fn&&fn(b)}function vo(){hi.stop()}function Mo(){hi.start()}const hi=new dl;hi.setAnimationLoop(Fn),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(b){fn=b,K.setAnimationLoop(b),b===null?hi.stop():hi.start()},K.addEventListener("sessionstart",vo),K.addEventListener("sessionend",Mo),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(N),N=K.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,N,I),m=ee.get(b,S.length),m.init(N),S.push(m),Et.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),j.setFromProjectionMatrix(Et),nt=this.localClippingEnabled,q=st.init(this.clippingPlanes,nt),g=_t.get(b,M.length),g.init(),M.push(g),K.enabled===!0&&K.isPresenting===!0){const rt=v.xr.getDepthSensingMesh();rt!==null&&Cr(rt,N,-1/0,v.sortObjects)}Cr(b,N,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(at,ut),te=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,te&&Lt.addToRenderList(g,b),this.info.render.frame++,q===!0&&st.beginShadows();const G=m.state.shadowsArray;vt.render(G,b,N),q===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=g.opaque,z=g.transmissive;if(m.setupLights(),N.isArrayCamera){const rt=N.cameras;if(z.length>0)for(let pt=0,St=rt.length;pt<St;pt++){const yt=rt[pt];yo(V,z,b,yt)}te&&Lt.render(b);for(let pt=0,St=rt.length;pt<St;pt++){const yt=rt[pt];So(g,b,yt,yt.viewport)}}else z.length>0&&yo(V,z,b,N),te&&Lt.render(b),So(g,b,N);I!==null&&(A.updateMultisampleRenderTarget(I),A.updateRenderTargetMipmap(I)),b.isScene===!0&&b.onAfterRender(v,b,N),me.resetDefaultState(),T=-1,E=null,S.pop(),S.length>0?(m=S[S.length-1],q===!0&&st.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Cr(b,N,G,V){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)G=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)m.pushLight(b),b.castShadow&&m.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||j.intersectsSprite(b)){V&&Xt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Et);const pt=$.update(b),St=b.material;St.visible&&g.push(b,pt,St,G,Xt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||j.intersectsObject(b))){const pt=$.update(b),St=b.material;if(V&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Xt.copy(b.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Xt.copy(pt.boundingSphere.center)),Xt.applyMatrix4(b.matrixWorld).applyMatrix4(Et)),Array.isArray(St)){const yt=pt.groups;for(let It=0,zt=yt.length;It<zt;It++){const bt=yt[It],ie=St[bt.materialIndex];ie&&ie.visible&&g.push(b,pt,ie,G,Xt.z,bt)}}else St.visible&&g.push(b,pt,St,G,Xt.z,null)}}const rt=b.children;for(let pt=0,St=rt.length;pt<St;pt++)Cr(rt[pt],N,G,V)}function So(b,N,G,V){const z=b.opaque,rt=b.transmissive,pt=b.transparent;m.setupLightsView(G),q===!0&&st.setGlobalState(v.clippingPlanes,G),V&&Rt.viewport(P.copy(V)),z.length>0&&Ds(z,N,G),rt.length>0&&Ds(rt,N,G),pt.length>0&&Ds(pt,N,G),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function yo(b,N,G,V){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[V.id]===void 0&&(m.state.transmissionRenderTarget[V.id]=new ai(1,1,{generateMipmaps:!0,type:Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float")?Cs:Yn,minFilter:Ai,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));const rt=m.state.transmissionRenderTarget[V.id],pt=V.viewport||P;rt.setSize(pt.z,pt.w);const St=v.getRenderTarget();v.setRenderTarget(rt),v.getClearColor(Z),X=v.getClearAlpha(),X<1&&v.setClearColor(16777215,.5),v.clear(),te&&Lt.render(G);const yt=v.toneMapping;v.toneMapping=ri;const It=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),m.setupLightsView(V),q===!0&&st.setGlobalState(v.clippingPlanes,V),Ds(b,G,V),A.updateMultisampleRenderTarget(rt),A.updateRenderTargetMipmap(rt),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let bt=0,ie=N.length;bt<ie;bt++){const ge=N[bt],Me=ge.object,qe=ge.geometry,ae=ge.material,Tt=ge.group;if(ae.side===He&&Me.layers.test(V.layers)){const Nn=ae.side;ae.side=$e,ae.needsUpdate=!0,bo(Me,G,V,qe,ae,Tt),ae.side=Nn,ae.needsUpdate=!0,zt=!0}}zt===!0&&(A.updateMultisampleRenderTarget(rt),A.updateRenderTargetMipmap(rt))}v.setRenderTarget(St),v.setClearColor(Z,X),It!==void 0&&(V.viewport=It),v.toneMapping=yt}function Ds(b,N,G){const V=N.isScene===!0?N.overrideMaterial:null;for(let z=0,rt=b.length;z<rt;z++){const pt=b[z],St=pt.object,yt=pt.geometry,It=V===null?pt.material:V,zt=pt.group;St.layers.test(G.layers)&&bo(St,N,G,yt,It,zt)}}function bo(b,N,G,V,z,rt){b.onBeforeRender(v,N,G,V,z,rt),b.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),z.onBeforeRender(v,N,G,V,b,rt),z.transparent===!0&&z.side===He&&z.forceSinglePass===!1?(z.side=$e,z.needsUpdate=!0,v.renderBufferDirect(G,N,V,z,b,rt),z.side=qn,z.needsUpdate=!0,v.renderBufferDirect(G,N,V,z,b,rt),z.side=He):v.renderBufferDirect(G,N,V,z,b,rt),b.onAfterRender(v,N,G,V,z,rt)}function Is(b,N,G){N.isScene!==!0&&(N=ye);const V=Ct.get(b),z=m.state.lights,rt=m.state.shadowsArray,pt=z.state.version,St=wt.getParameters(b,z.state,rt,N,G),yt=wt.getProgramCacheKey(St);let It=V.programs;V.environment=b.isMeshStandardMaterial?N.environment:null,V.fog=N.fog,V.envMap=(b.isMeshStandardMaterial?H:y).get(b.envMap||V.environment),V.envMapRotation=V.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,It===void 0&&(b.addEventListener("dispose",kt),It=new Map,V.programs=It);let zt=It.get(yt);if(zt!==void 0){if(V.currentProgram===zt&&V.lightsStateVersion===pt)return wo(b,St),zt}else St.uniforms=wt.getUniforms(b),b.onBeforeCompile(St,v),zt=wt.acquireProgram(St,yt),It.set(yt,zt),V.uniforms=St.uniforms;const bt=V.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(bt.clippingPlanes=st.uniform),wo(b,St),V.needsLights=Al(b),V.lightsStateVersion=pt,V.needsLights&&(bt.ambientLightColor.value=z.state.ambient,bt.lightProbe.value=z.state.probe,bt.directionalLights.value=z.state.directional,bt.directionalLightShadows.value=z.state.directionalShadow,bt.spotLights.value=z.state.spot,bt.spotLightShadows.value=z.state.spotShadow,bt.rectAreaLights.value=z.state.rectArea,bt.ltc_1.value=z.state.rectAreaLTC1,bt.ltc_2.value=z.state.rectAreaLTC2,bt.pointLights.value=z.state.point,bt.pointLightShadows.value=z.state.pointShadow,bt.hemisphereLights.value=z.state.hemi,bt.directionalShadowMap.value=z.state.directionalShadowMap,bt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,bt.spotShadowMap.value=z.state.spotShadowMap,bt.spotLightMatrix.value=z.state.spotLightMatrix,bt.spotLightMap.value=z.state.spotLightMap,bt.pointShadowMap.value=z.state.pointShadowMap,bt.pointShadowMatrix.value=z.state.pointShadowMatrix),V.currentProgram=zt,V.uniformsList=null,zt}function Eo(b){if(b.uniformsList===null){const N=b.currentProgram.getUniforms();b.uniformsList=xr.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function wo(b,N){const G=Ct.get(b);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function wl(b,N,G,V,z){N.isScene!==!0&&(N=ye),A.resetTextureUnits();const rt=N.fog,pt=V.isMeshStandardMaterial?N.environment:null,St=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ri,yt=(V.isMeshStandardMaterial?H:y).get(V.envMap||pt),It=V.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,zt=!!G.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),bt=!!G.morphAttributes.position,ie=!!G.morphAttributes.normal,ge=!!G.morphAttributes.color;let Me=ri;V.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Me=v.toneMapping);const qe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ae=qe!==void 0?qe.length:0,Tt=Ct.get(V),Nn=m.state.lights;if(q===!0&&(nt===!0||b!==E)){const cn=b===E&&V.id===T;st.setState(V,b,cn)}let oe=!1;V.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==Nn.state.version||Tt.outputColorSpace!==St||z.isBatchedMesh&&Tt.batching===!1||!z.isBatchedMesh&&Tt.batching===!0||z.isBatchedMesh&&Tt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Tt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Tt.instancing===!1||!z.isInstancedMesh&&Tt.instancing===!0||z.isSkinnedMesh&&Tt.skinning===!1||!z.isSkinnedMesh&&Tt.skinning===!0||z.isInstancedMesh&&Tt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Tt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Tt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Tt.instancingMorph===!1&&z.morphTexture!==null||Tt.envMap!==yt||V.fog===!0&&Tt.fog!==rt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==st.numPlanes||Tt.numIntersection!==st.numIntersection)||Tt.vertexAlphas!==It||Tt.vertexTangents!==zt||Tt.morphTargets!==bt||Tt.morphNormals!==ie||Tt.morphColors!==ge||Tt.toneMapping!==Me||Tt.morphTargetsCount!==ae)&&(oe=!0):(oe=!0,Tt.__version=V.version);let pn=Tt.currentProgram;oe===!0&&(pn=Is(V,N,z));let Di=!1,Je=!1,hs=!1;const Se=pn.getUniforms(),Cn=Tt.uniforms;if(Rt.useProgram(pn.program)&&(Di=!0,Je=!0,hs=!0),V.id!==T&&(T=V.id,Je=!0),Di||E!==b){Rt.buffers.depth.getReversed()?(it.copy(b.projectionMatrix),Sh(it),yh(it),Se.setValue(O,"projectionMatrix",it)):Se.setValue(O,"projectionMatrix",b.projectionMatrix),Se.setValue(O,"viewMatrix",b.matrixWorldInverse);const Kn=Se.map.cameraPosition;Kn!==void 0&&Kn.setValue(O,Ut.setFromMatrixPosition(b.matrixWorld)),jt.logarithmicDepthBuffer&&Se.setValue(O,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Se.setValue(O,"isOrthographic",b.isOrthographicCamera===!0),E!==b&&(E=b,Je=!0,hs=!0)}if(z.isSkinnedMesh){Se.setOptional(O,z,"bindMatrix"),Se.setOptional(O,z,"bindMatrixInverse");const cn=z.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),Se.setValue(O,"boneTexture",cn.boneTexture,A))}z.isBatchedMesh&&(Se.setOptional(O,z,"batchingTexture"),Se.setValue(O,"batchingTexture",z._matricesTexture,A),Se.setOptional(O,z,"batchingIdTexture"),Se.setValue(O,"batchingIdTexture",z._indirectTexture,A),Se.setOptional(O,z,"batchingColorTexture"),z._colorsTexture!==null&&Se.setValue(O,"batchingColorTexture",z._colorsTexture,A));const us=G.morphAttributes;if((us.position!==void 0||us.normal!==void 0||us.color!==void 0)&&Dt.update(z,G,pn),(Je||Tt.receiveShadow!==z.receiveShadow)&&(Tt.receiveShadow=z.receiveShadow,Se.setValue(O,"receiveShadow",z.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Cn.envMap.value=yt,Cn.flipEnvMap.value=yt.isCubeTexture&&yt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&N.environment!==null&&(Cn.envMapIntensity.value=N.environmentIntensity),Je&&(Se.setValue(O,"toneMappingExposure",v.toneMappingExposure),Tt.needsLights&&Tl(Cn,hs),rt&&V.fog===!0&&dt.refreshFogUniforms(Cn,rt),dt.refreshMaterialUniforms(Cn,V,W,J,m.state.transmissionRenderTarget[b.id]),xr.upload(O,Eo(Tt),Cn,A)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(xr.upload(O,Eo(Tt),Cn,A),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Se.setValue(O,"center",z.center),Se.setValue(O,"modelViewMatrix",z.modelViewMatrix),Se.setValue(O,"normalMatrix",z.normalMatrix),Se.setValue(O,"modelMatrix",z.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const cn=V.uniformsGroups;for(let Kn=0,jn=cn.length;Kn<jn;Kn++){const To=cn[Kn];U.update(To,pn),U.bind(To,pn)}}return pn}function Tl(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function Al(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(b,N,G){Ct.get(b.texture).__webglTexture=N,Ct.get(b.depthTexture).__webglTexture=G;const V=Ct.get(b);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=G===void 0,V.__autoAllocateDepthBuffer||Kt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,N){const G=Ct.get(b);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,G=0){I=b,C=N,L=G;let V=!0,z=null,rt=!1,pt=!1;if(b){const yt=Ct.get(b);if(yt.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(O.FRAMEBUFFER,null),V=!1;else if(yt.__webglFramebuffer===void 0)A.setupRenderTarget(b);else if(yt.__hasExternalTextures)A.rebindTextures(b,Ct.get(b.texture).__webglTexture,Ct.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const bt=b.depthTexture;if(yt.__boundDepthTexture!==bt){if(bt!==null&&Ct.has(bt)&&(b.width!==bt.image.width||b.height!==bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(b)}}const It=b.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(pt=!0);const zt=Ct.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(zt[N])?z=zt[N][G]:z=zt[N],rt=!0):b.samples>0&&A.useMultisampledRTT(b)===!1?z=Ct.get(b).__webglMultisampledFramebuffer:Array.isArray(zt)?z=zt[G]:z=zt,P.copy(b.viewport),k.copy(b.scissor),F=b.scissorTest}else P.copy(At).multiplyScalar(W).floor(),k.copy(Nt).multiplyScalar(W).floor(),F=le;if(Rt.bindFramebuffer(O.FRAMEBUFFER,z)&&V&&Rt.drawBuffers(b,z),Rt.viewport(P),Rt.scissor(k),Rt.setScissorTest(F),rt){const yt=Ct.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,yt.__webglTexture,G)}else if(pt){const yt=Ct.get(b.texture),It=N||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,yt.__webglTexture,G||0,It)}T=-1},this.readRenderTargetPixels=function(b,N,G,V,z,rt,pt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Ct.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&pt!==void 0&&(St=St[pt]),St){Rt.bindFramebuffer(O.FRAMEBUFFER,St);try{const yt=b.texture,It=yt.format,zt=yt.type;if(!jt.textureFormatReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!jt.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-V&&G>=0&&G<=b.height-z&&O.readPixels(N,G,V,z,Bt.convert(It),Bt.convert(zt),rt)}finally{const yt=I!==null?Ct.get(I).__webglFramebuffer:null;Rt.bindFramebuffer(O.FRAMEBUFFER,yt)}}},this.readRenderTargetPixelsAsync=async function(b,N,G,V,z,rt,pt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Ct.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&pt!==void 0&&(St=St[pt]),St){const yt=b.texture,It=yt.format,zt=yt.type;if(!jt.textureFormatReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!jt.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=b.width-V&&G>=0&&G<=b.height-z){Rt.bindFramebuffer(O.FRAMEBUFFER,St);const bt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,bt),O.bufferData(O.PIXEL_PACK_BUFFER,rt.byteLength,O.STREAM_READ),O.readPixels(N,G,V,z,Bt.convert(It),Bt.convert(zt),0);const ie=I!==null?Ct.get(I).__webglFramebuffer:null;Rt.bindFramebuffer(O.FRAMEBUFFER,ie);const ge=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Mh(O,ge,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,bt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,rt),O.deleteBuffer(bt),O.deleteSync(ge),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,N=null,G=0){b.isTexture!==!0&&(vs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,b=arguments[1]);const V=Math.pow(2,-G),z=Math.floor(b.image.width*V),rt=Math.floor(b.image.height*V),pt=N!==null?N.x:0,St=N!==null?N.y:0;A.setTexture2D(b,0),O.copyTexSubImage2D(O.TEXTURE_2D,G,0,0,pt,St,z,rt),Rt.unbindTexture()},this.copyTextureToTexture=function(b,N,G=null,V=null,z=0){b.isTexture!==!0&&(vs("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,b=arguments[1],N=arguments[2],z=arguments[3]||0,G=null);let rt,pt,St,yt,It,zt,bt,ie,ge;const Me=b.isCompressedTexture?b.mipmaps[z]:b.image;G!==null?(rt=G.max.x-G.min.x,pt=G.max.y-G.min.y,St=G.isBox3?G.max.z-G.min.z:1,yt=G.min.x,It=G.min.y,zt=G.isBox3?G.min.z:0):(rt=Me.width,pt=Me.height,St=Me.depth||1,yt=0,It=0,zt=0),V!==null?(bt=V.x,ie=V.y,ge=V.z):(bt=0,ie=0,ge=0);const qe=Bt.convert(N.format),ae=Bt.convert(N.type);let Tt;N.isData3DTexture?(A.setTexture3D(N,0),Tt=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(A.setTexture2DArray(N,0),Tt=O.TEXTURE_2D_ARRAY):(A.setTexture2D(N,0),Tt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);const Nn=O.getParameter(O.UNPACK_ROW_LENGTH),oe=O.getParameter(O.UNPACK_IMAGE_HEIGHT),pn=O.getParameter(O.UNPACK_SKIP_PIXELS),Di=O.getParameter(O.UNPACK_SKIP_ROWS),Je=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Me.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Me.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,yt),O.pixelStorei(O.UNPACK_SKIP_ROWS,It),O.pixelStorei(O.UNPACK_SKIP_IMAGES,zt);const hs=b.isDataArrayTexture||b.isData3DTexture,Se=N.isDataArrayTexture||N.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const Cn=Ct.get(b),us=Ct.get(N),cn=Ct.get(Cn.__renderTarget),Kn=Ct.get(us.__renderTarget);Rt.bindFramebuffer(O.READ_FRAMEBUFFER,cn.__webglFramebuffer),Rt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Kn.__webglFramebuffer);for(let jn=0;jn<St;jn++)hs&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ct.get(b).__webglTexture,z,zt+jn),b.isDepthTexture?(Se&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ct.get(N).__webglTexture,z,ge+jn),O.blitFramebuffer(yt,It,rt,pt,bt,ie,rt,pt,O.DEPTH_BUFFER_BIT,O.NEAREST)):Se?O.copyTexSubImage3D(Tt,z,bt,ie,ge+jn,yt,It,rt,pt):O.copyTexSubImage2D(Tt,z,bt,ie,ge+jn,yt,It,rt,pt);Rt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Se?b.isDataTexture||b.isData3DTexture?O.texSubImage3D(Tt,z,bt,ie,ge,rt,pt,St,qe,ae,Me.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(Tt,z,bt,ie,ge,rt,pt,St,qe,Me.data):O.texSubImage3D(Tt,z,bt,ie,ge,rt,pt,St,qe,ae,Me):b.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,z,bt,ie,rt,pt,qe,ae,Me.data):b.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,z,bt,ie,Me.width,Me.height,qe,Me.data):O.texSubImage2D(O.TEXTURE_2D,z,bt,ie,rt,pt,qe,ae,Me);O.pixelStorei(O.UNPACK_ROW_LENGTH,Nn),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,oe),O.pixelStorei(O.UNPACK_SKIP_PIXELS,pn),O.pixelStorei(O.UNPACK_SKIP_ROWS,Di),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Je),z===0&&N.generateMipmaps&&O.generateMipmap(Tt),Rt.unbindTexture()},this.copyTextureToTexture3D=function(b,N,G=null,V=null,z=0){return b.isTexture!==!0&&(vs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,V=arguments[1]||null,b=arguments[2],N=arguments[3],z=arguments[4]||0),vs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,N,G,V,z)},this.initRenderTarget=function(b){Ct.get(b).__webglFramebuffer===void 0&&A.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?A.setTextureCube(b,0):b.isData3DTexture?A.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?A.setTexture2DArray(b,0):A.setTexture2D(b,0),Rt.unbindTexture()},this.resetState=function(){C=0,L=0,I=null,Rt.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}}class Ec extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class U0 extends Ge{constructor(t=null,e=1,n=1,i,s,a,o,c,l=Pe,h=Pe,u,d){super(null,a,o,c,l,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class an extends Tn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Yi=new pe,wc=new pe,er=[],Tc=new Pi,F0=new pe,xs=new je,_s=new Ps;class Un extends je{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new an(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,F0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Yi),Tc.copy(t.boundingBox).applyMatrix4(Yi),this.boundingBox.union(Tc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ps),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Yi),_s.copy(t.boundingSphere).applyMatrix4(Yi),this.boundingSphere.union(_s)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(xs.geometry=this.geometry,xs.material=this.material,xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_s.copy(this.boundingSphere),_s.applyMatrix4(n),t.ray.intersectsSphere(_s)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Yi),wc.multiplyMatrices(n,Yi),xs.matrixWorld=wc,xs.raycast(t,er);for(let a=0,o=er.length;a<o;a++){const c=er[a];c.instanceId=s,c.object=this,e.push(c)}er.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new an(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new U0(new Float32Array(i*this.count),i,this.count,co,In));const s=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=i*t;s[c]=o,s.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class N0 extends Ge{constructor(t,e,n,i,s,a,o,c,l){super(t,e,n,i,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:so}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=so);const ne=12,D=46,k0=12,xt=k0/2,yn=2.7,ra=4.95,Vt=.4,dn=ne*D,ct=ne+1,nr=8,Mr=.1,Ce=.42,yi=.95,xl=typeof matchMedia<"u"&&(matchMedia("(pointer:coarse)").matches||(navigator.hardwareConcurrency||8)<=4),_l=xl?250:340,ys=340/_l,ir=[.72*ys,.88*ys,1.25*ys],z0=.6*ys,O0=1.7*ys,Ac=Math.PI*2,se=(r,t,e)=>r<t?t:r>e?e:r,sr=(r,t,e)=>{const n=se((e-r)/(t-r),0,1);return n*n*(3-2*n)};function Cc(r){for(;r>Math.PI;)r-=Ac;for(;r<-Math.PI;)r+=Ac;return r}const Ft=(r,t)=>r+Math.random()*(t-r);class B0{constructor(t){_(this,"s");this.s=t>>>0}next(){this.s=this.s+1831565813>>>0;let t=this.s;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}range(t,e){return t+this.next()*(e-t)}int(t){return Math.floor(this.next()*t)}chance(t){return this.next()<t}pick(t){return t[this.int(t.length)]}}class H0{constructor(){_(this,"moveX",0);_(this,"moveY",0);_(this,"gas",0);_(this,"brakeBtn",0);_(this,"fire",!1);_(this,"handbrake",!1);_(this,"pinch",1);_(this,"enterEdge",!1);_(this,"swapEdge",!1);_(this,"zoomEdge",!1);_(this,"skipEdge",!1);_(this,"keys",new Set);_(this,"stickX",0);_(this,"stickY",0);_(this,"touchFire",!1);_(this,"touchGas",!1);_(this,"touchBrake",!1);_(this,"mouseFire",!1);window.addEventListener("keydown",e=>{if(e.repeat){this.maybePrevent(e);return}switch(this.keys.add(e.code),e.code){case"KeyE":case"Enter":this.enterEdge=!0;break;case"KeyZ":case"KeyC":this.zoomEdge=!0;break;case"KeyN":this.skipEdge=!0;break}this.maybePrevent(e)}),window.addEventListener("keyup",e=>{this.keys.delete(e.code)}),window.addEventListener("blur",()=>{this.keys.clear(),this.mouseFire=!1}),window.addEventListener("wheel",e=>{this.pinch*=e.deltaY>0?1.1:1/1.1,e.preventDefault()},{passive:!1}),document.getElementById("game").addEventListener("mousedown",e=>{e.button===0&&(this.mouseFire=!0)}),window.addEventListener("mouseup",()=>this.mouseFire=!1)}maybePrevent(t){(t.code==="Space"||t.code==="Tab"||t.code.startsWith("Arrow"))&&t.preventDefault()}triggerEnter(){this.enterEdge=!0}triggerSwap(){this.swapEdge=!0}triggerZoom(){this.zoomEdge=!0}takeEnter(){const t=this.enterEdge;return this.enterEdge=!1,t}takeSwap(){const t=this.swapEdge;return this.swapEdge=!1,t}takeZoom(){const t=this.zoomEdge;return this.zoomEdge=!1,t}takeSkip(){const t=this.skipEdge;return this.skipEdge=!1,t}takePinch(){const t=this.pinch;return this.pinch=1,t}poll(){const t=this.keys;let e=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),n=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0);e!==0&&n!==0&&(e*=.7071,n*=.7071),(this.stickX!==0||this.stickY!==0)&&(e=this.stickX,n=this.stickY),this.moveX=se(e,-1,1),this.moveY=se(n,-1,1),this.gas=this.touchGas?1:0,this.brakeBtn=this.touchBrake||t.has("ShiftLeft")||t.has("ShiftRight")?1:0,this.handbrake=t.has("Space"),this.fire=this.touchFire||this.mouseFire||t.has("KeyJ")||t.has("KeyF")||t.has("ControlLeft")}}class G0{constructor(t){_(this,"base",document.getElementById("stick-base"));_(this,"knob",document.getElementById("stick-knob"));_(this,"zone",document.getElementById("stick-zone"));_(this,"pinchZone",document.getElementById("pinch-zone"));_(this,"stickId",-1);_(this,"ox",0);_(this,"oy",0);_(this,"R",54);_(this,"pts",new Map);_(this,"lastDist",0);this.input=t,("ontouchstart"in window||navigator.maxTouchPoints>0||matchMedia("(pointer:coarse)").matches)&&document.body.classList.add("touch"),window.addEventListener("pointerdown",i=>{i.pointerType==="touch"&&document.body.classList.add("touch")},{passive:!0}),this.resetBase(),window.addEventListener("resize",()=>this.stickId<0&&this.resetBase());const n=i=>i.preventDefault();document.addEventListener("touchmove",n,{passive:!1}),document.addEventListener("touchstart",i=>{i.touches.length>1&&i.preventDefault()},{passive:!1}),document.addEventListener("gesturestart",n),document.addEventListener("gesturechange",n),document.addEventListener("contextmenu",n),document.addEventListener("dblclick",n),this.zone.addEventListener("pointerdown",i=>this.stickDown(i)),this.zone.addEventListener("pointermove",i=>this.stickMove(i)),this.zone.addEventListener("pointerup",i=>this.stickUp(i)),this.zone.addEventListener("pointercancel",i=>this.stickUp(i)),this.pinchZone.addEventListener("pointerdown",i=>this.pinchDown(i)),this.pinchZone.addEventListener("pointermove",i=>this.pinchMove(i)),this.pinchZone.addEventListener("pointerup",i=>this.pinchUp(i)),this.pinchZone.addEventListener("pointercancel",i=>this.pinchUp(i)),this.hold("btn-fire",i=>t.touchFire=i),this.hold("btn-gas",i=>t.touchGas=i),this.hold("btn-brake",i=>t.touchBrake=i),this.tap("btn-enter",()=>t.triggerEnter()),this.tap("btn-zoom",()=>t.triggerZoom())}hold(t,e){const n=document.getElementById(t),i=a=>{a.preventDefault(),n.setPointerCapture(a.pointerId),n.classList.add("down"),e(!0)},s=a=>{a.preventDefault(),n.classList.remove("down"),e(!1)};n.addEventListener("pointerdown",i),n.addEventListener("pointerup",s),n.addEventListener("pointercancel",s),n.addEventListener("lostpointercapture",s)}tap(t,e){const n=document.getElementById(t);n.addEventListener("pointerdown",s=>{s.preventDefault(),n.classList.add("down"),e()});const i=()=>n.classList.remove("down");n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i),n.addEventListener("pointerleave",i)}resetBase(){const t=window.innerHeight;this.setBase(96,t-Math.max(110,t*.18)),this.base.classList.remove("active"),this.knob.style.transform="translate(0px,0px)"}setBase(t,e){this.base.style.left=`${t}px`,this.base.style.top=`${e}px`,this.base.style.bottom="auto",this.base.style.transform="none"}stickDown(t){this.stickId>=0||(t.preventDefault(),this.stickId=t.pointerId,this.zone.setPointerCapture(t.pointerId),this.ox=t.clientX,this.oy=t.clientY,this.setBase(this.ox,this.oy),this.base.classList.add("active"),this.stickMove(t))}stickMove(t){if(t.pointerId!==this.stickId)return;t.preventDefault();let e=t.clientX-this.ox,n=t.clientY-this.oy;const i=Math.hypot(e,n);i>this.R&&(e=e/i*this.R,n=n/i*this.R),this.knob.style.transform=`translate(${e}px,${n}px)`;let s=e/this.R,a=-n/this.R;const o=Math.hypot(s,a);if(o<.14)s=0,a=0;else{const c=(o-.14)/.86/o;s*=c,a*=c}this.input.stickX=s,this.input.stickY=a}stickUp(t){t.pointerId===this.stickId&&(this.stickId=-1,this.input.stickX=0,this.input.stickY=0,this.resetBase())}pinchDown(t){this.pinchZone.setPointerCapture(t.pointerId),this.pts.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.lastDist=0}pinchMove(t){const e=this.pts.get(t.pointerId);if(e&&(e.x=t.clientX,e.y=t.clientY,this.pts.size===2)){const n=this.pts.values(),i=n.next().value,s=n.next().value,a=Math.hypot(i.x-s.x,i.y-s.y);this.lastDist>0&&a>0&&(this.input.pinch*=this.lastDist/a),this.lastDist=a}}pinchUp(t){this.pts.delete(t.pointerId),this.lastDist=0}}const V0=r=>(r>>16&255)/255,W0=r=>(r>>8&255)/255,X0=r=>(r&255)/255;class os{constructor(){_(this,"p",[]);_(this,"n",[]);_(this,"c",[]);_(this,"uv",[]);_(this,"fx",[]);_(this,"cutA",[]);_(this,"cutF",0);_(this,"idx",[]);_(this,"vc",0)}vertex(t,e,n,i,s,a,o,c,l,h,u,d){return this.p.push(t,e,n),this.n.push(i,s,a),this.c.push(V0(o),W0(o),X0(o)),this.uv.push(c,l),this.fx.push(h,u,d),this.cutA.push(this.cutF),this.vc++}face(t,e,n,i,s,a,o=0,c=0,l=0){const h=this.vc;for(let u=0;u<4;u++)this.vertex(t[u*3],t[u*3+1],t[u*3+2],e,n,i,s,a?a[u*2]:0,a?a[u*2+1]:0,o,c,l);this.idx.push(h,h+1,h+2,h,h+2,h+3)}tri(t,e,n,i,s,a,o,c,l,h,u,d,f,p=0,x=0,g=0){const m=this.vertex(t,e,n,h,u,d,f,0,0,p,x,g),M=this.vertex(i,s,a,h,u,d,f,0,0,p,x,g),S=this.vertex(o,c,l,h,u,d,f,0,0,p,x,g);this.idx.push(m,M,S)}flat(t,e,n,i,s,a,o=0){this.face([t,s,e,t,s,i,n,s,i,n,s,e],0,1,0,a,null,0,o,0)}box(t,e,n,i,s,a,o,c,l={}){const h=l.win?1:0,u=l.emit??0,d=l.paint??0,f=l.seed??0,p=l.vBase??0,x=this.cutF;this.cutF=l.cut!==void 0?l.cut:s-e>=3&&(i-t)*(a-n)>=24?1:0,this.boxFaces(t,e,n,i,s,a,o,c,l,h,u,d,f,p),this.cutF=x}boxFaces(t,e,n,i,s,a,o,c,l,h,u,d,f,p){if(l.noTop||this.face([t,s,n,t,s,a,i,s,a,i,s,n],0,1,0,o,null,0,u,d),l.bottom&&this.face([t,e,n,i,e,n,i,e,a,t,e,a],0,-1,0,c,null,0,u,d),l.noSides)return;const x=Math.max(1,Math.round((s-p)/3.2)),g=(s-p)/x,m=S=>(S-p)/g;let M=null;if(h){const S=i-t,v=S/Math.max(1,Math.round(S/2.6));M=[0,m(e),S/v,m(e),S/v,m(s),0,m(s)].map((R,C)=>C%2===0?R+f*13:R)}if(this.face([t,e,a,i,e,a,i,s,a,t,s,a],0,0,1,c,M,h,u,d),this.face([i,e,n,t,e,n,t,s,n,i,s,n],0,0,-1,c,M,h,u,d),h){const S=a-n,v=S/Math.max(1,Math.round(S/2.6));M=[0,m(e),S/v,m(e),S/v,m(s),0,m(s)].map((R,C)=>C%2===0?R+f*13+5:R)}this.face([i,e,a,i,e,n,i,s,n,i,s,a],1,0,0,c,M,h,u,d),this.face([t,e,n,t,e,a,t,s,a,t,s,n],-1,0,0,c,M,h,u,d)}ramp(t,e,n,i,s,a,o,c,l,h,u){const d=s!==0,f=d?s>0?t:n:a>0?e:i,p=d?s>0?n:t:a>0?i:e,x=Math.abs(p-f),g=o/x,m=-s*g,M=-a*g,S=Math.hypot(m,1,M),v=(P,k,F)=>d?[P,c+F,k]:[k,c+F,P],R=d?e:t,C=d?i:n,L=6;for(let P=0;P<L;P++){const k=f+(p-f)*P/L,F=f+(p-f)*(P+1)/L,Z=o*P/L,X=o*(P+1)/L,Y=P%2===0?l:u;this.face([...v(k,R,Z),...v(k,C,Z),...v(F,C,X),...v(F,R,X)],m/S,1/S,M/S,Y,null)}const I=d?s:0,T=d?0:a;this.face([...v(p,R,0),...v(p,C,0),...v(p,C,o),...v(p,R,o)],I,0,T,h,null);const E=(P,k)=>{const F=v(f,P,0),Z=v(p,P,0),X=v(p,P,o);d?this.tri(F[0],F[1],F[2],Z[0],Z[1],Z[2],X[0],X[1],X[2],0,0,k,h):this.tri(F[0],F[1],F[2],Z[0],Z[1],Z[2],X[0],X[1],X[2],k,0,0,h)};E(R,-1),E(C,1)}gable(t,e,n,i,s,a,o,c,l,h=.5){const u=s+a,d=this.cutF;this.cutF=(n-t)*(i-e)>=24?1:0,this.gableFaces(t,e,n,i,s,a,o,c,l,h,u),this.cutF=d}gableFaces(t,e,n,i,s,a,o,c,l,h,u){if(o){const d=(e+i)/2,f=(i-e)/2+h,p=t-h,x=n+h,g=Math.hypot(f,a);this.face([p,u,d,p,s,d+f,x,s,d+f,x,u,d],0,f/g,a/g,c,null),this.face([p,u,d,x,u,d,x,s,d-f,p,s,d-f],0,f/g,-a/g,c,null),this.tri(n,s,i,n,s,e,n,u,d,1,0,0,l),this.tri(t,s,e,t,s,i,t,u,d,-1,0,0,l)}else{const d=(t+n)/2,f=(n-t)/2+h,p=e-h,x=i+h,g=Math.hypot(f,a);this.face([d,u,x,d+f,s,x,d+f,s,p,d,u,p],a/g,f/g,0,c,null),this.face([d,u,p,d-f,s,p,d-f,s,x,d,u,x],-a/g,f/g,0,c,null),this.tri(t,s,i,n,s,i,d,u,i,0,0,1,l),this.tri(n,s,e,t,s,e,d,u,e,0,0,-1,l)}}sailZ(t,e,n,i,s,a,o,c){this.tri(t,e,o,n,i,o,s,a,o,0,0,1,c),this.tri(t,e,o,s,a,o,n,i,o,0,0,-1,c)}cylX(t,e,n,i,s,a,o,c,l=0){for(let h=0;h<a;h++){const u=h/a*Math.PI*2,d=(h+1)/a*Math.PI*2,f=e+Math.sin(u)*i,p=n+Math.cos(u)*i,x=e+Math.sin(d)*i,g=n+Math.cos(d)*i,m=(u+d)/2;this.face([t-s,f,p,t+s,f,p,t+s,x,g,t-s,x,g],0,Math.sin(m),Math.cos(m),h%2===0?o:(o&16711422)>>1|1052688,null,0,l,0),this.tri(t+s,e,n,t+s,f,p,t+s,x,g,1,0,0,h%2===0?c:o),this.tri(t-s,e,n,t-s,x,g,t-s,f,p,-1,0,0,h%2===0?c:o)}}build(){const t=new ci;return t.setAttribute("position",new nn(this.p,3)),t.setAttribute("normal",new nn(this.n,3)),t.setAttribute("color",new nn(this.c,3)),t.setAttribute("uv",new nn(this.uv,2)),t.setAttribute("aFx",new nn(this.fx,3)),t.setAttribute("aCut",new nn(this.cutA,1)),t.setIndex(new fo(this.idx,1)),t.computeBoundingSphere(),t}get vertexCount(){return this.vc}}var Pt=(r=>(r[r.Sedan=0]="Sedan",r[r.Sport=1]="Sport",r[r.Van=2]="Van",r[r.Police=3]="Police",r[r.Taxi=4]="Taxi",r[r.Pickup=5]="Pickup",r[r.Bus=6]="Bus",r[r.Garbage=7]="Garbage",r))(Pt||{});const bs=[{name:"Sedan",len:4.4,wid:1.9,maxSpeed:25,accel:16,brake:26,steer:2.9,grip:8.5,mass:1,hp:100,wheelX:.85,wheelZ:1.4,smokeY:1},{name:"Sport",len:4.2,wid:1.85,maxSpeed:35,accel:25,brake:31,steer:3.2,grip:6.2,mass:.85,hp:85,wheelX:.82,wheelZ:1.35,smokeY:.8},{name:"Van",len:5,wid:2,maxSpeed:20,accel:9,brake:20,steer:2.1,grip:10.5,mass:1.8,hp:140,wheelX:.9,wheelZ:1.6,smokeY:1.9},{name:"Police",len:4.5,wid:1.95,maxSpeed:32,accel:22,brake:29,steer:3,grip:7.2,mass:1.15,hp:115,wheelX:.87,wheelZ:1.45,smokeY:1},{name:"Taxi",len:4.4,wid:1.9,maxSpeed:25,accel:16,brake:26,steer:2.9,grip:8.5,mass:1,hp:100,wheelX:.85,wheelZ:1.4,smokeY:1},{name:"Pickup",len:5,wid:2,maxSpeed:27,accel:15,brake:24,steer:2.6,grip:8.2,mass:1.35,hp:125,wheelX:.88,wheelZ:1.6,smokeY:1},{name:"Bus",len:8.6,wid:2.4,maxSpeed:17,accel:7,brake:17,steer:1.5,grip:11.5,mass:3.2,hp:260,wheelX:1.05,wheelZ:2.9,smokeY:2.8},{name:"Garbage Truck",len:6.6,wid:2.3,maxSpeed:18,accel:8,brake:18,steer:1.8,grip:11,mass:2.6,hp:210,wheelX:1,wheelZ:2.2,smokeY:2.4}],Ae=1779778,hn=1841958,rr=16773304,ar=16722474,xe=16777215;function xi(r,t,e,n){const i=e/2,s=t/2;r.box(-s+.1,n,i,-s+.52,n+.2,i+.04,rr,rr,{emit:1}),r.box(s-.52,n,i,s-.1,n+.2,i+.04,rr,rr,{emit:1}),r.box(-s+.1,n,-i-.04,-s+.5,n+.2,-i,ar,ar,{emit:1}),r.box(s-.5,n,-i-.04,s-.1,n+.2,-i,ar,ar,{emit:1})}function _i(r,t,e){const n=t/2+.03,i=e/2;r.box(-n,.28,i-.1,n,.52,i+.12,hn,hn),r.box(-n,.28,-i-.12,n,.52,-i+.1,hn,hn)}function q0(r){const t=new os,{len:e,wid:n}=bs[r],i=n/2,s=e/2,a={paint:1};switch(r){case 0:case 4:{t.box(-i,.3,-s,i,.95,s,xe,xe,a),t.box(-i+.8,.95,s-.9,i-.8,1,s-.2,xe,xe,a),t.box(-.8,.95,-1.4,.8,1.42,.95,Ae,Ae),t.box(-.84,1.4,-1.46,.84,1.52,1,xe,xe,a),_i(t,n,e),xi(t,n,e,.62),r===4&&(t.box(-.35,1.52,-.3,.35,1.74,.3,16773280,16773280,{emit:1}),t.box(-i-.01,.55,-.9,i+.01,.7,.9,2236979,2236979));break}case 1:{t.box(-i,.3,-s,i,.82,s,xe,xe,a),t.box(-.78,.82,-1.1,.78,1.22,.5,Ae,Ae),t.box(-.8,1.2,-1.15,.8,1.3,.55,xe,xe,a),t.box(-.18,.83,.55,.18,.86,s,15658751,15658751),t.box(-i+.1,.9,-s,i-.1,.98,-s+.45,hn,hn),t.box(-i+.3,.82,-s+.1,-i+.4,.92,-s+.3,hn,hn),t.box(i-.4,.82,-s+.1,i-.3,.92,-s+.3,hn,hn),_i(t,n,e),xi(t,n,e,.55);break}case 2:{t.box(-i,.35,-s,i,1.95,s,xe,xe,a),t.box(-i+.1,1.15,s-.02,i-.1,1.75,s+.03,Ae,Ae),t.box(i-.02,1.2,.5,i+.03,1.75,s-.4,Ae,Ae),t.box(-i-.03,1.2,.5,-i+.02,1.75,s-.4,Ae,Ae),_i(t,n,e),xi(t,n,e,.7);break}case 3:{t.box(-i,.3,-s,i,.98,s,1778256,1778256),t.box(-i-.01,.4,-.95,i+.01,.95,.95,15658746,15658746),t.box(-.82,.98,-1.4,.82,1.42,.95,Ae,Ae),t.box(-.86,1.4,-1.46,.86,1.5,1,1778256,1778256),t.box(-.6,1.5,-.25,.6,1.64,.35,16719904,16719904,{emit:2}),_i(t,n,e),xi(t,n,e,.62);break}case 5:{t.box(-i,.35,-s,i,1,s,xe,xe,a),t.box(-i+.04,1,.2,i-.04,1.75,s-.4,xe,xe,a),t.box(-i+.14,1.12,.3,i-.14,1.62,s-.34,Ae,Ae),t.box(-i,1,-s,-i+.12,1.45,.1,xe,xe,a),t.box(i-.12,1,-s,i,1.45,.1,xe,xe,a),t.box(-i,1,-s,i,1.45,-s+.12,xe,xe,a),t.box(-i+.12,.98,-s+.12,i-.12,1.04,.1,hn,hn),_i(t,n,e),xi(t,n,e,.7);break}case 6:{t.box(-i,.45,-s,i,2.9,s,xe,xe,a),t.box(-i-.02,1.5,-s+.5,i+.02,2.5,s-1.2,Ae,Ae);for(let o=-s+1.9;o<s-1.6;o+=1.9)t.box(-i-.03,1.5,o,i+.03,2.5,o+.14,xe,xe,a);t.box(-i+.1,1.55,s-.02,i-.1,2.6,s+.03,Ae,Ae),t.box(-i-.02,.9,-s,i+.02,1.1,s,2076826,2076826),t.box(-i+.5,2.9,-s+1,i-.5,3.15,-1,14474472,14474472),_i(t,n,e),xi(t,n,e,.8);break}case 7:{t.box(-i,.4,-s,i,.95,s,3050060,3050060),t.box(-i+.05,.95,s-2.1,i-.05,2.3,s-.2,3050060,3050060),t.box(-i+.15,1.5,s-.22,i-.15,2.15,s-.1,Ae,Ae),t.box(-i,.95,-s,i,2.75,s-2.4,10134704,10134704),t.box(-i+.1,2.75,-s,i-.1,2.95,s-2.5,6976640,6976640),t.box(-i+.4,.95,-s-.3,i-.4,1.9,-s,3817544,3817544),_i(t,n,e),xi(t,n,e,.7);break}}return t.build()}function Y0(){const r=new os;return r.cylX(0,0,0,.38,.15,8,2236716,10526392),r.build()}var Yt=(r=>(r[r.None=0]="None",r[r.Ai=1]="Ai",r[r.Player=2]="Player",r[r.Police=3]="Police",r))(Yt||{});class Z0{constructor(){_(this,"id",0);_(this,"active",!1);_(this,"type",0);_(this,"drv",0);_(this,"x",0);_(this,"y",0);_(this,"z",0);_(this,"yaw",0);_(this,"pitch",0);_(this,"roll",0);_(this,"vx",0);_(this,"vz",0);_(this,"vy",0);_(this,"vF",0);_(this,"steer",0);_(this,"throttle",0);_(this,"brake",0);_(this,"handbrake",!1);_(this,"grounded",!0);_(this,"airTime",0);_(this,"lastAir",0);_(this,"lastVy",0);_(this,"hp",100);_(this,"maxHp",100);_(this,"burning",!1);_(this,"burnT",0);_(this,"wreck",!1);_(this,"wreckT",0);_(this,"smokeT",0);_(this,"hitCool",0);_(this,"lastHitPlayer",-99);_(this,"cr",1);_(this,"cg",1);_(this,"cb",1);_(this,"wheelSpin",0);_(this,"wheelSteer",0);_(this,"fi",0);_(this,"fj",0);_(this,"ti",0);_(this,"tj",0);_(this,"ni",0);_(this,"nj",0);_(this,"hasNext",!1);_(this,"cruise",12);_(this,"stuckT",0);_(this,"revT",0);_(this,"panic",0);_(this,"deployed",!1);_(this,"isTarget",!1);_(this,"parked",!1);_(this,"seen",!1);_(this,"flip",0);_(this,"slip",0);_(this,"skidX",0);_(this,"skidZ",0);_(this,"fxT",0)}get t(){return bs[this.type]}get speed(){return Math.hypot(this.vx,this.vz)}reset(t,e,n,i,s){this.active=!0,this.type=t,this.drv=0,this.x=e,this.z=n,this.y=s,this.yaw=i,this.pitch=0,this.roll=0,this.vx=0,this.vz=0,this.vy=0,this.vF=0,this.steer=0,this.throttle=0,this.brake=0,this.handbrake=!1,this.grounded=!0,this.airTime=0,this.lastAir=0,this.lastVy=0,this.maxHp=bs[t].hp,this.hp=this.maxHp,this.burning=!1,this.burnT=0,this.wreck=!1,this.wreckT=0,this.smokeT=0,this.hitCool=0,this.lastHitPlayer=-99,this.wheelSpin=0,this.wheelSteer=0,this.hasNext=!1,this.stuckT=0,this.revT=0,this.panic=0,this.deployed=!1,this.isTarget=!1,this.parked=!1,this.seen=!1,this.cruise=11+Math.random()*5}drive(t){const e=bs[this.type],n=Math.sin(this.yaw),i=Math.cos(this.yaw);let s=this.vx*n+this.vz*i,a=this.vx*i-this.vz*n;if(this.grounded)if(this.wreck)s*=Math.exp(-2.2*t),a*=Math.exp(-4*t);else{const l=this.throttle;if(l>0?s+=e.accel*l*(1-se(s/e.maxSpeed,0,1))*t:l<0&&(s+=e.accel*.8*l*(1-se(-s/(e.maxSpeed*.4),0,1))*t),this.brake>0&&(s>.4?s=Math.max(0,s-e.brake*this.brake*t):l===0&&(s-=e.accel*.7*this.brake*(1-se(-s/(e.maxSpeed*.4),0,1))*t)),l===0&&this.brake===0){const g=(this.drv===0?7:2.4)*t;s=Math.abs(s)<g?0:s-Math.sign(s)*g}s-=s*.035*t,this.slip=Math.abs(a);const h=se(Math.abs(s)/e.maxSpeed,0,1),u=this.handbrake?1.3:e.grip*(1-.42*h),d=a*(1-Math.exp(-u*t));a-=d,s+=Math.abs(d)*.35*Math.sign(s||1);const f=se(Math.abs(s)/3.2,0,1),p=1/(1+Math.abs(s)*.024),x=this.steer*e.steer*f*p*(this.handbrake?1.65:1)*(s>=0?1:-1);this.yaw+=x*t,this.handbrake&&(s*=Math.exp(-.5*t))}else a*=Math.exp(-.5*t);const o=Math.sin(this.yaw),c=Math.cos(this.yaw);this.vx=s*o+a*c,this.vz=s*c-a*o,this.vF=s,this.x+=this.vx*t,this.z+=this.vz*t,this.wheelSpin+=s*t/.38,this.wheelSteer+=(this.steer*.5-this.wheelSteer)*Math.min(1,t*12)}}const sn={uSunDir:{value:new B(.4,.8,.3)},uSunCol:{value:new B(1.05,1,.9)},uShadowCol:{value:new B(.45,.4,.72)},uGlow:{value:0},uTime:{value:0},uCamRight:{value:new B(1,0,0)},uCamUp:{value:new B(0,1,0)},uCamFwd:{value:new B(0,0,-1)},uPlayer:{value:new B},uAtlas:{value:null},uShadowTint:{value:new B(.18,.1,.4)},uShadowAlpha:{value:.42}},Ls=`
float bayer4(vec2 p){
  vec2 q = mod(floor(p), 4.0);
  float a = mod(q.x, 2.0), b = mod(q.y, 2.0);
  float c = floor(q.x * 0.5), d = floor(q.y * 0.5);
  float v = abs(a - b) * 8.0 + b * 4.0 + abs(c - d) * 2.0 + d;
  return (v + 0.5) / 16.0;
}`,K0=`
attribute vec3 aFx; attribute float aCut;
varying float vCut;
varying vec3 vN; varying vec3 vCol; varying vec2 vUv; varying vec3 vFx; varying vec3 vW; varying vec3 vL; varying vec3 vInst;
void main(){
  vec4 p = vec4(position, 1.0);
  vec3 n = normal;
  vL = position;
  #ifdef USE_INSTANCING
    p = instanceMatrix * p;
    n = mat3(instanceMatrix) * n;
  #endif
  vec4 w = modelMatrix * p;
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * n);
  vCol = color;
  vUv = uv;
  vFx = aFx; vCut = aCut;
  #ifdef USE_INSTANCING_COLOR
    vInst = instanceColor;
  #else
    vInst = vec3(1.0);
  #endif
  gl_Position = projectionMatrix * viewMatrix * w;
}`,j0=`
uniform vec3 uSunDir; uniform vec3 uSunCol; uniform vec3 uShadowCol;
uniform float uGlow; uniform float uTime;
uniform vec3 uCamRight; uniform vec3 uCamUp; uniform vec3 uCamFwd; uniform vec3 uPlayer;
varying float vCut;
varying vec3 vN; varying vec3 vCol; varying vec2 vUv; varying vec3 vFx; varying vec3 vW; varying vec3 vL; varying vec3 vInst;
${Ls}
float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void main(){
  #ifdef CUTAWAY
    // see-through only for surfaces that truly sit between camera and player, above head height
    if (vCut > 0.5 && vW.y > uPlayer.y + 1.3) {
      vec3 d = vW - uPlayer;
      float sx = dot(d, uCamRight);
      float sy = dot(d, uCamUp) - 0.9;
      float sd = -dot(d, uCamFwd);
      // tight ellipse around the character's screen position, soft dither falloff
      float r = length(vec2(sx / 2.5, sy / 3.0));
      float near = smoothstep(0.6, 2.4, sd);
      float k = (1.0 - smoothstep(0.35, 1.0, r)) * near;
      if (k > 0.0) {
        if (!gl_FrontFacing) discard;
        if (k > bayer4(gl_FragCoord.xy) * 0.92 + 0.04) discard;
      }
    }
  #endif
  vec3 n = normalize(vN);
  vec3 base = mix(vCol, vInst, clamp(vFx.z, 0.0, 1.0));
  vec3 emis = vec3(0.0);
  if (vFx.x > 0.5) {
    vec2 c = floor(vUv);
    vec2 f = fract(vUv);
    float win = step(0.2, f.x) * step(f.x, 0.8) * step(0.22, f.y) * step(f.y, 0.78);
    if (win > 0.5) {
      float r = h21(c);
      vec3 glass = mix(vec3(0.20, 0.28, 0.5), vec3(0.42, 0.62, 0.86), r);
      float lit = step(0.52, h21(c + 7.3));
      vec3 warm = mix(vec3(1.0, 0.84, 0.42), vec3(1.0, 0.58, 0.3), h21(c + 3.1));
      base = glass * (1.0 - 0.35 * uGlow * (1.0 - lit));
      emis = warm * lit * uGlow;
    }
  }
  if (vFx.y > 0.5) {
    if (vFx.y > 1.5) {
      float ph = step(0.5, fract(uTime * 3.2));
      float side = step(0.0, vL.x);
      base = mix(vec3(1.0, 0.12, 0.12), vec3(0.25, 0.45, 1.0), abs(side - ph));
      emis = base * 1.1;
    } else {
      emis = base * (0.28 + 0.9 * uGlow);
    }
  }
  float ndl = dot(n, uSunDir);
  float band = ndl > 0.5 ? 1.0 : (ndl > 0.12 ? 0.7 : (ndl > -0.3 ? 0.46 : 0.32));
  vec3 light = mix(uShadowCol, uSunCol, band);
  float ao = (abs(n.y) < 0.5 && vW.y < 1.0) ? 0.78 : 1.0;
  vec3 col = base * light * ao + emis;
  gl_FragColor = vec4(col, 1.0);
}`,$0=`
varying vec3 vCol; varying vec3 vW;
void main(){
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vCol = color;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,J0=`
uniform vec3 uSunCol; uniform vec3 uShadowCol; uniform float uGlow; uniform float uTime; uniform vec3 uSunDir;
varying vec3 vCol; varying vec3 vW;
float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void main(){
  vec2 p = vW.xz;
  float t = uTime;
  // two crossing stepped swells, domain-warped so the bands wobble like the reference's pixel water
  float w1 = sin(p.x * 0.42 + t * 0.9 + sin(p.y * 0.23 + t * 0.4) * 1.6);
  float w2 = sin(p.y * 0.55 - t * 0.7 + p.x * 0.11 + sin(p.x * 0.17 - t * 0.3) * 1.3);
  float w = (w1 + w2) * 0.5;
  vec3 col = vCol;
  col *= 1.0 + 0.13 * step(0.55, w);          // light crest bands
  col *= 1.0 - 0.14 * step(w, -0.62);         // darker troughs
  col = mix(col, vec3(0.85, 1.0, 1.0), 0.28 * step(0.93, w)); // thin foam-white crest lines
  // sun glitter: low sun => strong sparkles, high sun => sparse
  float low = clamp(1.0 - uSunDir.y * 1.25, 0.0, 1.0);
  vec2 cell = floor(p * 2.4);
  float tick = floor(t * 2.5 + h21(cell) * 6.0);
  float sp = h21(cell + tick * 1.7);
  float thr = 0.992 - 0.03 * low;
  float spark = step(thr, sp);
  vec3 light = mix(uShadowCol, uSunCol, 0.72) + 0.1 * uGlow;
  col = col * light;
  col += spark * mix(vec3(0.9, 0.97, 1.0), vec3(1.0, 0.78, 0.55), low) * (0.55 + 0.6 * low);
  // reflected warm tint toward sunset
  col += vec3(0.16, 0.05, 0.1) * low * step(0.2, w) * 0.5;
  gl_FragColor = vec4(col, 1.0);
}`,Q0=`
attribute vec4 aFrame; attribute vec4 aTint;
uniform vec3 uCamRight;
varying vec2 vUv; varying vec4 vTint;
void main(){
  vec3 c = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
  float sx = instanceMatrix[0][0];
  float sy = instanceMatrix[1][1];
  vec3 w = c + uCamRight * (position.x * sx) + vec3(0.0, 1.0, 0.0) * (position.y * sy);
  vUv = aFrame.xy + uv * aFrame.zw;
  vTint = aTint;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
}`,tm=`
uniform sampler2D uAtlas; uniform vec3 uSunCol; uniform vec3 uShadowCol; uniform float uGlow;
varying vec2 vUv; varying vec4 vTint;
void main(){
  vec4 t = texture2D(uAtlas, vUv);
  if (t.a < 0.5) discard;
  vec3 col = mix(t.rgb, vTint.rgb, vTint.a);
  vec3 light = mix(uShadowCol, uSunCol, 0.72) + 0.12 * uGlow;
  gl_FragColor = vec4(col * light, 1.0);
}`,em=`
attribute vec2 aP;
uniform vec3 uCamRight; uniform vec3 uCamUp;
varying vec3 vC; varying vec2 vP;
void main(){
  vec3 c = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
  float s = instanceMatrix[0][0];
  vec3 w = c + (uCamRight * position.x + uCamUp * position.y) * s;
  vC = instanceColor; vP = aP;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
}`,nm=`
uniform vec3 uSunCol; uniform vec3 uShadowCol;
varying vec3 vC; varying vec2 vP;
${Ls}
void main(){
  if (vP.x < bayer4(gl_FragCoord.xy)) discard;
  vec3 light = mix(uShadowCol, uSunCol, 0.7);
  vec3 col = mix(vC * light, vC, vP.y);
  gl_FragColor = vec4(col, 1.0);
}`,im=`
void main(){ gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0); }`,sm=`
uniform vec3 uShadowTint; uniform float uShadowAlpha;
void main(){ gl_FragColor = vec4(uShadowTint, uShadowAlpha); }`,rm=`
attribute float aShape;
varying vec2 vUv; varying vec3 vC; varying float vS;
void main(){ vUv = uv; vC = instanceColor; vS = aShape; gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0); }`,am=`
uniform float uGlow;
varying vec2 vUv; varying vec3 vC; varying float vS;
${Ls}
void main(){
  float v;
  float x = vUv.x * 2.0 - 1.0;
  if (vS > 0.5) {
    // headlight cone: apex at uv.y = 1, widening and fading away from the car
    float t = 1.0 - vUv.y;
    float half_ = mix(0.10, 1.0, pow(t, 0.8));
    float side = 1.0 - smoothstep(0.35, 1.0, abs(x) / half_);
    float along = pow(1.0 - t, 1.5) * smoothstep(0.0, 0.06, t);
    v = side * along * 0.95;
  } else {
    // soft lamp pool: smooth falloff, tight core
    float d = length(vec2(x, vUv.y * 2.0 - 1.0));
    v = pow(clamp(1.0 - d, 0.0, 1.0), 1.7);
  }
  // 6-level ordered dither instead of hard bands
  float q = floor(v * 6.0 + bayer4(gl_FragCoord.xy)) / 6.0;
  if (q <= 0.0) discard;
  gl_FragColor = vec4(vC * q * uGlow, 1.0);
}`,om=`
varying float vY; varying vec3 vC;
void main(){ vY = position.y; vC = instanceColor; gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0); }`,cm=`
uniform float uTime;
varying float vY; varying vec3 vC;
${Ls}
void main(){
  float stripe = step(0.5, fract(vY * 7.0 - uTime * 1.6));
  float a = (1.0 - vY) * (0.55 + 0.45 * stripe);
  if (a < bayer4(gl_FragCoord.xy)) discard;
  gl_FragColor = vec4(vC, 1.0);
}`,lm=`
void main(){ gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0); }`,hm=`
uniform vec3 uShadowTint;
void main(){ gl_FragColor = vec4(uShadowTint * 0.35, 0.62); }`;function um(){return new Fe({vertexShader:lm,fragmentShader:hm,transparent:!0,depthWrite:!1,side:He,uniforms:li("uShadowTint")})}const dm=`
void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }`,fm=`
uniform sampler2D tColor; uniform sampler2D tDepth;
uniform vec2 uRes; uniform float uScale; uniform float uEdge; uniform float uEdgeSoft; uniform float uLevels;
${Ls}
void main(){
  vec2 px = floor(gl_FragCoord.xy / uScale);
  vec2 t = 1.0 / uRes;
  vec2 u0 = (px + 0.5) * t;
  vec3 c = texture2D(tColor, u0).rgb;
  float d = texture2D(tDepth, u0).r;
  float dn = min(min(texture2D(tDepth, u0 + vec2(t.x, 0.0)).r, texture2D(tDepth, u0 - vec2(t.x, 0.0)).r),
                 min(texture2D(tDepth, u0 + vec2(0.0, t.y)).r, texture2D(tDepth, u0 - vec2(0.0, t.y)).r));
  float dd = d - dn;
  float edge = step(uEdge, dd);
  // soft outline: low steps such as curbs and road edges, so the street grid reads clearly
  float soft = step(uEdgeSoft, dd) * (1.0 - edge);
  c = mix(c, c * vec3(0.30, 0.22, 0.50), edge * 0.94);
  c = mix(c, c * vec3(0.55, 0.45, 0.72), soft * 0.85);
  // gentle grade: slightly richer colour, soft vignette; much lighter dither so flat areas stay clean
  float lum = dot(c, vec3(0.299, 0.587, 0.114));
  c = mix(vec3(lum), c, 1.14);
  vec2 q = (gl_FragCoord.xy / (uRes * uScale)) - 0.5;
  c *= 1.0 - 0.22 * dot(q, q) * 1.6;
  c += (bayer4(px) - 0.5) / uLevels * 0.4;
  c = floor(c * uLevels + 0.5) / uLevels;
  gl_FragColor = vec4(c, 1.0);
}`,li=(...r)=>{const t={};for(const e of r)t[e]=sn[e];return t},aa={};function Ar(r){const t=r?"cut":"plain";return aa[t]??(aa[t]=pm(r))}function pm(r){return new Fe({vertexShader:K0,fragmentShader:j0,vertexColors:!0,side:He,defines:r?{CUTAWAY:1}:{},uniforms:li("uSunDir","uSunCol","uShadowCol","uGlow","uTime","uCamRight","uCamUp","uCamFwd","uPlayer")})}function mm(){return new Fe({vertexShader:$0,fragmentShader:J0,vertexColors:!0,side:He,uniforms:li("uSunCol","uShadowCol","uGlow","uTime","uSunDir")})}function gm(){return new Fe({vertexShader:Q0,fragmentShader:tm,side:He,uniforms:li("uCamRight","uAtlas","uSunCol","uShadowCol","uGlow")})}function xm(){return new Fe({vertexShader:em,fragmentShader:nm,side:He,uniforms:li("uCamRight","uCamUp","uSunCol","uShadowCol")})}function _m(){return new Fe({vertexShader:im,fragmentShader:sm,transparent:!0,depthWrite:!1,side:qn,uniforms:li("uShadowTint","uShadowAlpha")})}function vm(){return new Fe({vertexShader:rm,fragmentShader:am,transparent:!0,depthWrite:!1,blending:ca,side:He,uniforms:li("uGlow")})}function Mm(){return new Fe({vertexShader:om,fragmentShader:cm,side:He,uniforms:li("uTime")})}var _e=(r=>(r[r.Smoke=0]="Smoke",r[r.Fire=1]="Fire",r[r.Debris=2]="Debris",r[r.Spark=3]="Spark",r[r.Blood=4]="Blood",r))(_e||{});function Sm(r,t){t[0]=(r>>16&255)/255,t[1]=(r>>8&255)/255,t[2]=(r&255)/255}class ym{constructor(t=480){_(this,"mesh");_(this,"cap");_(this,"px");_(this,"py");_(this,"pz");_(this,"vx");_(this,"vy");_(this,"vz");_(this,"life");_(this,"max");_(this,"s0");_(this,"s1");_(this,"kind");_(this,"col");_(this,"aP");_(this,"mat");_(this,"colAttr");_(this,"pAttr");_(this,"head",0);_(this,"tmp",[0,0,0]);this.cap=t,this.px=new Float32Array(t),this.py=new Float32Array(t),this.pz=new Float32Array(t),this.vx=new Float32Array(t),this.vy=new Float32Array(t),this.vz=new Float32Array(t),this.life=new Float32Array(t),this.max=new Float32Array(t).fill(1),this.s0=new Float32Array(t),this.s1=new Float32Array(t),this.kind=new Uint8Array(t),this.col=new Float32Array(t*3),this.aP=new Float32Array(t*2);const e=new Zn(1,1);this.mesh=new Un(e,xm(),t),this.mesh.frustumCulled=!1,this.mat=this.mesh.instanceMatrix.array,this.mesh.instanceMatrix.setUsage(Xe),this.colAttr=new an(this.col,3),this.colAttr.setUsage(Xe),this.mesh.instanceColor=this.colAttr,this.pAttr=new an(this.aP,2),this.pAttr.setUsage(Xe),e.setAttribute("aP",this.pAttr);for(let n=0;n<t;n++){const i=n*16;this.mat[i]=0,this.mat[i+5]=0,this.mat[i+10]=0,this.mat[i+15]=1}}spawn(t,e,n,i,s,a,o,c,l,h,u){const d=this.head;this.head=(this.head+1)%this.cap,this.px[d]=e,this.py[d]=n,this.pz[d]=i,this.vx[d]=s,this.vy[d]=a,this.vz[d]=o,this.life[d]=c,this.max[d]=c,this.s0[d]=l,this.s1[d]=h,this.kind[d]=t,Sm(u,this.tmp),this.col[d*3]=this.tmp[0],this.col[d*3+1]=this.tmp[1],this.col[d*3+2]=this.tmp[2]}burst(t,e,n,i,s,a,o,c,l,h,u){for(let d=0;d<e;d++){const f=Math.random()*Math.PI*2,p=a*(.35+Math.random()*.65);this.spawn(t,n,i,s,Math.cos(f)*p,o*(.4+Math.random()*.8),Math.sin(f)*p,c*(.6+Math.random()*.6),l,h,u)}}update(t){for(let e=0;e<this.cap;e++){const n=e*16;if(this.life[e]<=0){this.mat[n]=0,this.mat[n+5]=0,this.mat[n+10]=0;continue}this.life[e]-=t;const i=Math.max(0,this.life[e]/this.max[e]),s=this.kind[e];if(s===2||s===4)this.vy[e]-=22*t;else if(s===0){this.vy[e]+=1.2*t;const l=Math.exp(-1.4*t);this.vx[e]*=l,this.vz[e]*=l}else if(s===1){this.vy[e]+=3*t;const l=Math.exp(-2.2*t);this.vx[e]*=l,this.vz[e]*=l}else this.vy[e]-=4*t;this.px[e]+=this.vx[e]*t,this.py[e]+=this.vy[e]*t,this.pz[e]+=this.vz[e]*t,this.py[e]<.12&&(s===2||s===4)&&(this.py[e]=.12,this.vy[e]=0,this.vx[e]*=.6,this.vz[e]*=.6);const a=this.s1[e]+(this.s0[e]-this.s1[e])*i;this.mat[n]=a,this.mat[n+5]=a,this.mat[n+10]=a,this.mat[n+12]=this.px[e],this.mat[n+13]=this.py[e],this.mat[n+14]=this.pz[e];let o=1,c=0;if(s===0)o=Math.min(1,i*1.5)*.9;else if(s===1){o=Math.min(1,i*2.2),c=1;const l=this.col;l[e*3]=1,l[e*3+1]=.25+.75*i,l[e*3+2]=.05+.25*i*i}else s===3?(o=Math.min(1,i*3),c=1):o=i<.2?i*5:1;this.aP[e*2]=o,this.aP[e*2+1]=c}this.mesh.instanceMatrix.needsUpdate=!0,this.colAttr.needsUpdate=!0,this.pAttr.needsUpdate=!0}}class bm{constructor(t=360){_(this,"mesh");_(this,"count",0);_(this,"arr");_(this,"shx",.6);_(this,"shz",.5);this.cap=t;const e=new Li(1,1,1);e.translate(0,.5,0),this.mesh=new Un(e,_m(),t),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.mesh.instanceMatrix.setUsage(Xe),this.arr=this.mesh.instanceMatrix.array,this.mesh.count=0}begin(){this.count=0}add(t,e,n,i,s,a,o){if(this.count>=this.cap)return;const c=this.arr,l=this.count++*16,h=Math.cos(o),u=Math.sin(o);c[l]=i*h,c[l+1]=0,c[l+2]=-i*u,c[l+3]=0,c[l+4]=a*this.shx,c[l+5]=0,c[l+6]=a*this.shz,c[l+7]=0,c[l+8]=s*u,c[l+9]=0,c[l+10]=s*h,c[l+11]=0,c[l+12]=t,c[l+13]=e,c[l+14]=n,c[l+15]=1}end(){this.mesh.count=this.count,this.mesh.instanceMatrix.needsUpdate=!0}}class Em{constructor(t=640){_(this,"mesh");_(this,"arr");_(this,"col");_(this,"colAttr");_(this,"nStatic",0);_(this,"n",0);_(this,"shape");_(this,"shapeAttr");_(this,"curShape",0);this.cap=t;const e=new Zn(1,1);e.rotateX(-Math.PI/2),this.mesh=new Un(e,vm(),t),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,this.mesh.instanceMatrix.setUsage(Xe),this.arr=this.mesh.instanceMatrix.array,this.col=new Float32Array(t*3),this.colAttr=new an(this.col,3),this.colAttr.setUsage(Xe),this.mesh.instanceColor=this.colAttr,this.shape=new Float32Array(t),this.shapeAttr=new an(this.shape,1),this.shapeAttr.setUsage(Xe),e.setAttribute("aShape",this.shapeAttr),this.mesh.count=0}put(t,e,n,i,s,a,o,c,l,h){const u=this.arr,d=t*16,f=Math.cos(o),p=Math.sin(o);u[d]=f*s,u[d+1]=0,u[d+2]=-p*s,u[d+3]=0,u[d+4]=0,u[d+5]=1,u[d+6]=0,u[d+7]=0,u[d+8]=p*a,u[d+9]=0,u[d+10]=f*a,u[d+11]=0,u[d+12]=e,u[d+13]=n,u[d+14]=i,u[d+15]=1,this.col[t*3]=c,this.col[t*3+1]=l,this.col[t*3+2]=h,this.shape[t]=this.curShape}addStatic(t,e,n,i,s,a,o,c){this.curShape=0,this.put(this.nStatic++,t,e,n,i,s,0,a,o,c),this.shapeAttr.needsUpdate=!0,this.n=this.nStatic}begin(){this.n=this.nStatic}add(t,e,n,i,s,a,o,c,l,h=0){this.n>=this.cap||(this.curShape=h,this.put(this.n++,t,e,n,i,s,a,o,c,l))}end(){this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0,this.colAttr.needsUpdate=!0,this.shapeAttr.needsUpdate=!0}}class wm{constructor(t=900){_(this,"mesh");_(this,"arr");_(this,"head",0);_(this,"n",0);this.cap=t;const e=new Zn(1,1);e.rotateX(-Math.PI/2),this.mesh=new Un(e,um(),t),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.mesh.instanceMatrix.setUsage(Xe),this.arr=this.mesh.instanceMatrix.array,this.mesh.count=0}add(t,e,n,i,s,a){const o=this.arr,c=this.head*16,l=Math.cos(a),h=Math.sin(a);o[c]=l*i,o[c+1]=0,o[c+2]=-h*i,o[c+3]=0,o[c+4]=0,o[c+5]=1,o[c+6]=0,o[c+7]=0,o[c+8]=h*s,o[c+9]=0,o[c+10]=l*s,o[c+11]=0,o[c+12]=t,o[c+13]=e,o[c+14]=n,o[c+15]=1,this.head=(this.head+1)%this.cap,this.n<this.cap&&this.n++,this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0}}class Tm{constructor(t=12){_(this,"mesh");_(this,"arr");_(this,"col");_(this,"colAttr");_(this,"n",0);this.cap=t;const e=new Li(1,1,1);e.translate(0,.5,0),this.mesh=new Un(e,Mm(),t),this.mesh.frustumCulled=!1,this.arr=this.mesh.instanceMatrix.array,this.col=new Float32Array(t*3),this.colAttr=new an(this.col,3),this.mesh.instanceColor=this.colAttr,this.mesh.count=0}begin(){this.n=0}add(t,e,n,i,s,a){if(this.n>=this.cap)return;const o=this.n*16,c=this.arr;c.fill(0,o,o+16),c[o]=i,c[o+5]=s,c[o+10]=i,c[o+12]=t,c[o+13]=e,c[o+14]=n,c[o+15]=1,this.col[this.n*3]=(a>>16&255)/255,this.col[this.n*3+1]=(a>>8&255)/255,this.col[this.n*3+2]=(a&255)/255,this.n++}end(){this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0,this.colAttr.needsUpdate=!0}}class Am{constructor(t){_(this,"mesh");_(this,"col");_(this,"colAttr");_(this,"last");_(this,"mat",new pe);this.city=t;const e=new os;e.box(-.5,-.5,-.5,.5,.5,.5,16777215,16777215,{emit:1,paint:1,cut:0});const n=t.tlights.length;this.mesh=new Un(e.build(),Ar(!1),n),this.mesh.frustumCulled=!1,this.col=new Float32Array(n*3),this.colAttr=new an(this.col,3),this.mesh.instanceColor=this.colAttr,this.last=new Int8Array(n).fill(-1)}update(t){let e=!1;const n=this.city.tlights;for(let i=0;i<n.length;i++){const s=n[i],a=this.city.light(s.i,s.j,s.axis,t);if(a===this.last[i])continue;this.last[i]=a,e=!0;const o=Vt+(a===2?4.45:a===1?4.2:3.95),c=this.mat.elements;this.mat.identity(),c[0]=s.axis===0?.56:.34,c[5]=.2,c[10]=s.axis===0?.34:.56,c[12]=s.hx,c[13]=o,c[14]=s.hz,this.mesh.setMatrixAt(i,this.mat),this.col[i*3]=a===0?.2:1,this.col[i*3+1]=a===0?1:a===1?.8:.15,this.col[i*3+2]=a===0?.4:.1}e&&(this.colAttr.needsUpdate=!0,this.mesh.instanceMatrix.needsUpdate=!0)}}class Cm{constructor(t){_(this,"renderer");_(this,"scene",new Ec);_(this,"camera",new Ka(-1,1,1,-1,5,420));_(this,"rt",null);_(this,"blitScene",new Ec);_(this,"blitCam",new Ka(-1,1,1,-1,0,1));_(this,"blitMat");_(this,"targetShort",_l);_(this,"zoomF",1);_(this,"scale",3);_(this,"rtW",2);_(this,"rtH",2);_(this,"pw",Mr);_(this,"snapped",new B);_(this,"right",new B(Math.cos(Ce),0,-Math.sin(Ce)));_(this,"up",new B(-Math.sin(Ce)*Math.sin(yi),Math.cos(yi),-Math.cos(Ce)*Math.sin(yi)));_(this,"offset",new B(Math.sin(Ce)*Math.cos(yi),Math.sin(yi),Math.cos(Ce)*Math.cos(yi)));_(this,"tmp",new B);Jt.enabled=!1,this.renderer=new I0({antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1}),this.renderer.outputColorSpace=Ri,this.renderer.setClearColor(2958664,1),this.renderer.info.autoReset=!1,this.renderer.domElement.style.imageRendering="pixelated",t.appendChild(this.renderer.domElement),this.blitMat=new Fe({vertexShader:dm,fragmentShader:fm,depthTest:!1,depthWrite:!1,uniforms:{tColor:{value:null},tDepth:{value:null},uRes:{value:new fe(2,2)},uScale:{value:3},uEdge:{value:.002},uEdgeSoft:{value:.001},uLevels:{value:22}}});const e=new je(new Zn(2,2),this.blitMat);e.frustumCulled=!1,this.blitScene.add(e),this.camera.position.copy(this.offset).multiplyScalar(150),this.camera.lookAt(0,0,0),this.camera.updateMatrixWorld(!0),sn.uCamRight.value.copy(this.right),sn.uCamUp.value.copy(this.up),sn.uCamFwd.value.copy(this.offset).multiplyScalar(-1)}get canvas(){return this.renderer.domElement}resize(t,e){const n=Math.min(window.devicePixelRatio||1,3);this.renderer.setPixelRatio(n),this.renderer.setSize(t,e,!1);const i=this.renderer.domElement.width,s=this.renderer.domElement.height,a=Math.min(i,s);this.scale=Math.max(1,Math.round(a/this.targetShort)),this.rtW=Math.max(2,Math.ceil(i/this.scale)),this.rtH=Math.max(2,Math.ceil(s/this.scale)),this.rt&&(this.rt.depthTexture?.dispose(),this.rt.dispose());const o=new mo(this.rtW,this.rtH);o.minFilter=Pe,o.magFilter=Pe,this.rt=new ai(this.rtW,this.rtH,{minFilter:Pe,magFilter:Pe,depthBuffer:!0,depthTexture:o,generateMipmaps:!1}),this.rt.texture.colorSpace=Ln;const c=this.blitMat.uniforms;c.tColor.value=this.rt.texture,c.tDepth.value=o,c.uRes.value.set(this.rtW,this.rtH),c.uScale.value=this.scale,this.updateProjection()}setZoom(t){this.zoomF=t,this.updateProjection()}updateProjection(){this.pw=Mr*this.zoomF;const t=this.rtW*this.pw/2,e=this.rtH*this.pw/2,n=this.camera;n.left=-t,n.right=t,n.top=e,n.bottom=-e,n.updateProjectionMatrix();const i=n.far-n.near,s=this.blitMat.uniforms;s.uEdge.value=.6/i,s.uEdgeSoft.value=(.12+this.pw*1)/i}updateCamera(t,e,n,i,s){const a=this.pw,o=this.tmp.set(t,e,n);let c=o.dot(this.right)+Math.round(i)*a,l=o.dot(this.up)+Math.round(s)*a;const h=o.dot(this.right),u=o.dot(this.up);c=Math.round(c/a)*a,l=Math.round(l/a)*a,this.snapped.set(t,e,n).addScaledVector(this.right,c-h).addScaledVector(this.up,l-u),this.camera.position.copy(this.snapped).addScaledVector(this.offset,150),this.camera.updateMatrixWorld(!0)}render(){if(!this.rt)return;const t=this.renderer;t.info.reset(),t.setRenderTarget(this.rt),t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(null),t.render(this.blitScene,this.blitCam)}}const Rc=7,Rm=0,Pm=2,Lm=4,Dm=6,Pc=["#f4d0b0","#e8b48a","#d9a07a","#b8855a","#8a5a3a","#6a4028"],Lc=["#161018","#2a1a12","#5a3a22","#7a2e1c","#c84a2a","#d8b25a","#e8e8ee","#9a9aa8"],or=["#ff5aa8","#2fd0c0","#ffffff","#ffd23a","#6ae86a","#a06ad8","#e0303a","#5ad0ff","#ff8a5a","#4caf6a","#e0475b","#8a5ad8"],Dc=["#2a4aa0","#3b3b55","#e0e0ea","#f0e6c8","#2a2a40","#55402e","#3a6ab8","#2e6a8a","#d8a850"],Ic=["#1c1c28","#f4f4f4","#222222","#e0475b","#c8a060"],Uc=["tee","tee","tank","jacket","hoodie","dress","suit","tee"],Fc=["short","long","bald","cap","bun","afro","mohawk","short","long"];function Im(r){let t=r*2654435761+12345;const e=a=>(t=t*1664525+1013904223>>>0,(t>>>8)%a),n=Uc[e(Uc.length)],i=n==="dress"?["skirt"]:["long","shorts","long","skirt"],s=[void 0,void 0,"sun","beard","glasses","hat"];return{skin:Pc[e(Pc.length)],hair:Lc[e(Lc.length)],hs:Fc[e(Fc.length)],top:n,shirt:or[e(or.length)],trim:or[e(or.length)],pants:Dc[e(Dc.length)],bottom:i[e(i.length)],shoes:Ic[e(Ic.length)],acc:s[e(s.length)]}}const Sr=[{skin:"#e8b48a",hair:"#1a1210",hs:"short",top:"jacket",shirt:"#ff8a2a",trim:"#f4f0e0",pants:"#2a4aa0",bottom:"long",shoes:"#f4f4f4",acc:"sun"},{skin:"#f1c9a5",hair:"#6a3b1f",hs:"short",top:"tee",shirt:"#4caf6a",trim:"#4caf6a",pants:"#3b3b55",bottom:"long",shoes:"#222222"},{skin:"#e8b48a",hair:"#3a2418",hs:"cap",top:"tee",shirt:"#d8453a",trim:"#f4f0e0",pants:"#e8e8f0",bottom:"long",shoes:"#222222",acc:"beard"},{skin:"#8a5a3a",hair:"#e8e8ee",hs:"bun",top:"dress",shirt:"#2fa8a0",trim:"#f4f0e0",pants:"#2fa8a0",bottom:"skirt",shoes:"#f4f4f4",acc:"glasses"},{skin:"#d9a07a",hair:"#9a9aa8",hs:"short",top:"tee",shirt:"#f4f0e0",trim:"#3a7ad8",pants:"#3a5a8a",bottom:"long",shoes:"#222222",acc:"beard"},{skin:"#b8855a",hair:"#161018",hs:"mohawk",top:"hoodie",shirt:"#6a50d0",trim:"#2a2a40",pants:"#2a2a40",bottom:"long",shoes:"#f4f4f4"},{skin:"#f4d0b0",hair:"#161018",hs:"bald",top:"suit",shirt:"#2a2a38",trim:"#d8453a",pants:"#2a2a38",bottom:"long",shoes:"#111111",acc:"sun"},{skin:"#a46f48",hair:"#2a1a12",hs:"long",top:"dress",shirt:"#3aa86a",trim:"#f8e4e8",pants:"#3aa86a",bottom:"skirt",shoes:"#e0475b"},{skin:"#e2ae88",hair:"#2a1a12",hs:"cap",top:"tee",shirt:"#ffd23a",trim:"#1a1a22",pants:"#1a1a22",bottom:"long",shoes:"#222222"}];for(let r=Sr.length;r<26;r++)Sr.push(Im(r+3));const vl=[{skin:"#e8b48a",hair:"#1c2a6a",hs:"cap",top:"uniform",shirt:"#2f46a8",trim:"#ffd84a",pants:"#1c2450",bottom:"long",shoes:"#0c0c12",badge:!0},{skin:"#c89070",hair:"#1a1a22",hs:"cap",top:"uniform",shirt:"#33383f",trim:"#c8ccd4",pants:"#22252c",bottom:"long",shoes:"#0c0c12",acc:"sun",badge:!0}],$a=Sr.length,Um=vl.length,vi=512;class Fm{constructor(){_(this,"canvas",document.createElement("canvas"));_(this,"texture");_(this,"frames",[]);_(this,"treeFrames",[]);_(this,"bushFrame",0);_(this,"ctx");_(this,"cx",1);_(this,"cy",1);_(this,"rowH",0);this.canvas.width=vi,this.canvas.height=vi,this.ctx=this.canvas.getContext("2d",{willReadFrequently:!1}),this.ctx.imageSmoothingEnabled=!1;for(const t of Sr)this.addHuman(t);for(const t of vl)this.addHuman(t);this.treeFrames.push(this.addTree(0),this.addTree(1),this.addPalm(0),this.addPalm(1),this.addTree(3)),this.bushFrame=this.addBush(),this.texture=new N0(this.canvas),this.texture.magFilter=Pe,this.texture.minFilter=Pe,this.texture.generateMipmaps=!1,this.texture.colorSpace=Ln,this.texture.needsUpdate=!0,sn.uAtlas.value=this.texture}humanBase(t){return t*Rc}copBase(t){return($a+t)*Rc}cell(t,e,n){this.cx+t+1>vi&&(this.cx=1,this.cy+=this.rowH+1,this.rowH=0);const i=this.cx,s=this.cy;return this.cx+=t+1,this.rowH=Math.max(this.rowH,e),n(this.ctx,i,s),this.frames.push({u0:i/vi,v0:1-(s+e)/vi,du:t/vi,dv:e/vi,w:t,h:e}),this.frames.length-1}addHuman(t){const e=(c,l=.72)=>{const h=parseInt(c.slice(1),16);return`rgb(${(h>>16&255)*l|0},${(h>>8&255)*l|0},${((h&255)*l|0)+6})`},n=c=>{const l=parseInt(c.slice(1),16);return`rgb(${Math.min(255,(l>>16&255)*1.18+10)|0},${Math.min(255,(l>>8&255)*1.18+10)|0},${Math.min(255,(l&255)*1.18+10)|0})`},a=t.top==="jacket"||t.top==="hoodie"||t.top==="suit"||t.top==="uniform",o=(c,l,h,u,d)=>{const f=(X,Y,J,W,at)=>{c.fillStyle=at,c.fillRect(l+X,h+Y,J,W)},p=u===1,x=u===2,g=d===0?1:0,m=d===0?0:1,M=t.bottom==="skirt"||t.top==="dress",S=t.bottom==="shorts",v=16,R=22;if(x){const X=d===0?2:-2;f(6-X/2|0,v,3,6,e(t.pants)),f(6+X/2|0,v,3,6,t.pants),M&&f(5,v+1,5,5,t.skin),f(6-X/2|0,R,4,2,t.shoes),f(6+X/2|0,R,4,2,t.shoes)}else{const X=R-v-g,Y=R-v-m,J=(M||S)&&!(t.top==="dress"&&!1)?t.skin:t.pants,W=M?5:S?2:0;for(const[at,ut]of[[4,X],[8,Y]])f(at,v,3,ut,t.pants),f(at+2,v+1,1,ut-1,e(t.pants)),W&&f(at,v+(M?1:3),3,ut-(M?1:3),J),f(at,R-(at===4?g:m),3,2,t.shoes),f(at,R+1-(at===4?g:m),3,1,e(t.shoes,.6))}const C=x?4:3,L=x?6:8,I=(t.top==="tee"||t.top==="tank"||t.top==="dress"||t.top==="suit",t.shirt);f(C,9,L,8,I),f(C,15,L,1,e(I)),f(C+L-1,10,1,6,e(I,.84)),t.top==="dress"&&(f(C-1,15,L+2,5,t.shirt),f(C-1,19,L+2,1,e(t.shirt))),a&&!x&&(p?t.top==="hoodie"&&f(4,8,6,2,e(t.shirt,.85)):(f(6,9,2,7,t.top==="suit"?"#f4f4f8":t.trim),t.top==="suit"&&f(7,10,1,5,t.trim),t.top==="uniform"&&(f(6,9,2,7,e(t.shirt,.9)),f(C,14,L,1,"#15151c"),f(7,14,1,1,t.trim),f(C+1,11,2,2,t.trim)),t.top==="hoodie"&&(f(5,9,4,1,e(t.shirt,.8)),f(4,13,6,2,e(t.shirt,.82))))),t.top==="tank"&&!x&&(f(C,9,2,2,t.skin),f(C+L-2,9,2,2,t.skin));const T=a||t.top==="tee"||t.top==="dress"?t.shirt:t.skin,E=d===0?1:0,P=d===0?0:1;if(!x)f(1,9+E,2,6,T),f(11,9+P,2,6,T),a||(f(1,12+E,2,3,t.skin),f(11,12+P,2,3,t.skin)),f(1,15+E,2,1,t.skin),f(11,15+P,2,1,t.skin);else{const X=d===0?3:7;f(X,9,3,6,a||t.top==="tee"?e(t.shirt,.88):e(t.skin,.9)),f(X,15,3,1,t.skin)}const k=4;f(k+1,8,4,1,e(t.skin,.85)),f(k,2,6,6,t.skin),f(k,7,6,1,e(t.skin,.88)),p||(x?(f(8,4,1,1,"#1a1020"),f(9,5,1,1,e(t.skin,.85)),t.acc==="sun"&&f(7,4,3,1,"#0c0c14"),t.acc==="glasses"&&f(7,4,3,1,"#e8e8f0"),t.acc==="beard"&&f(7,6,3,2,t.hair)):(f(5,4,1,1,"#1a1020"),f(8,4,1,1,"#1a1020"),f(6,6,2,1,e(t.skin,.65)),t.acc==="sun"&&f(4,4,6,1,"#0c0c14"),t.acc==="glasses"&&(f(5,4,2,1,"#e8e8f0"),f(7,4,2,1,"#e8e8f0")),t.acc==="beard"&&(f(4,6,6,2,t.hair),f(6,6,2,1,e(t.skin,.65)))));const F=t.hair,Z=t.top==="uniform"?t.shirt:t.trim===t.shirt?"#3a3a50":t.trim;switch(t.hs){case"bald":f(k+1,2,4,1,n(t.skin));break;case"short":f(k,1,6,2,F),f(k-0,3,1,p||x?3:2,F),x||f(k+5,3,1,p?3:2,F),p&&f(k,3,6,3,F);break;case"long":f(k-1,1,8,2,F),f(k-1,3,1,7,F),f(k+6,3,1,7,F),p&&f(k-1,3,8,7,F);break;case"bun":f(k,1,6,2,F),f(k+2,0,2,1,F),f(k,3,1,2,F),f(k+5,3,1,2,F),p&&f(k,3,6,3,F);break;case"afro":f(k-1,0,8,4,F),f(k-1,4,1,2,F),f(k+6,4,1,2,F),p&&f(k-1,4,8,3,F);break;case"mohawk":f(k+2,0,2,3,F),f(k+2,3,2,p?3:0,F),f(k,2,6,1,e(F,.6));break;case"cap":f(k,1,6,2,Z),f(k-1,2,8,1,e(Z,.78)),!p&&!x&&f(k,3,6,1,e(Z,.6)),x&&f(k+5,2,3,1,e(Z,.7)),p&&f(k,3,6,2,F),t.top==="uniform"&&!p&&!x&&f(6,1,2,1,t.trim);break}t.acc==="hat"&&t.hs!=="cap"&&(f(k-1,2,8,1,"#e8d8a0"),f(k+1,0,4,2,"#e8d8a0"),f(k+1,1,4,1,"#c8602a")),t.badge&&!p&&!x&&f(C+5,11,1,1,"#ffd84a"),x||f(C+1,10,1,3,n(I))};for(const c of[0,1])for(let l=0;l<2;l++)this.cell(14,24,(h,u,d)=>o(h,u,d,c,l));for(let c=0;c<2;c++)this.cell(14,24,(l,h,u)=>o(l,h,u,2,c));this.cell(24,10,(c,l,h)=>{const u=(d,f,p,x,g)=>{c.fillStyle=g,c.fillRect(l+d,h+f,p,x)};u(3,6,15,3,"#7a0f1f"),u(6,8,11,1,"#4a0612"),u(0,2,6,5,t.skin),u(0,2,6,2,t.hair),u(6,3,8,5,t.shirt),u(14,3,7,5,t.pants),u(21,3,3,5,t.shoes)})}hash(t,e,n){const i=Math.sin(t*127.1+e*311.7+n*74.7)*43758.5453;return i-Math.floor(i)}addTree(t){const e=[["#2f7a3c","#3f9a4a","#58b85a","#1f5a34"],["#3a8a44","#52a850","#74c862","#26683a"],["#b8741e","#d8942c","#f0b848","#8a4c1a"],["#b83030","#e04a3c","#f87a56","#7a1e2e"]][t];return this.cell(46,60,(n,i,s)=>{n.fillStyle="#4a2f1c",n.fillRect(i+20,s+38,6,22),n.fillStyle="#6a4326",n.fillRect(i+20,s+38,2,22);const a=23,o=21;for(let c=0;c<44;c++)for(let l=0;l<46;l++){const h=(l-a)/22.5,u=(c-o)/20.5,d=(this.hash(Math.floor(l/5),Math.floor(c/5),t)-.5)*.3,f=h*h+u*u+d;if(f>1)continue;const p=-(h*.55+u*.85)+(this.hash(l>>1,c>>1,9+t)-.5)*.6;let x=e[1];p>.45?x=e[2]:p<-.35||f>.82?x=e[3]:p<.05&&(x=e[0]),n.fillStyle=x,n.fillRect(i+l,s+c,1,1)}})}addPalm(t){return this.cell(52,66,(e,n,i)=>{const s=t===0?-3:5;for(let h=0;h<44;h++){const u=h/43,d=26+Math.round(s*u*u*2.2),f=64-h,p=h<6?4:3;e.fillStyle=h%5===0?"#6a4a2c":"#9a7048",e.fillRect(n+d-(p>>1),i+f,p,1),e.fillStyle="#c29a64",e.fillRect(n+d-(p>>1),i+f,1,1)}const a=26+Math.round(s*2.2),o=21,c=["#1f6a34","#2f8f44","#4cb85a","#7ad870"],l=9;for(let h=0;h<l;h++){const u=h/l*Math.PI*2+t*.35,d=Math.cos(u),f=Math.sin(u),p=17+h%3*2;for(let x=0;x<=p;x++){const g=x/p,m=a+Math.round(d*x*1.05),M=o+Math.round(f*x*.5+g*g*13),S=c[f<-.2?3:f<.35?2:1];e.fillStyle=g>.82?c[0]:S,e.fillRect(n+m,i+M,2,g<.55?2:1),x%3===0&&g>.25&&(e.fillStyle=c[0],e.fillRect(n+m,i+M+2,1,2))}}t===1&&(e.fillStyle="#6a4224",e.fillRect(n+a-2,i+o+2,3,3),e.fillRect(n+a+1,i+o+3,3,3))})}addBush(){return this.cell(22,14,(t,e,n)=>{for(let i=0;i<14;i++)for(let s=0;s<22;s++){const a=(s-11)/11,o=(i-8)/7;if(a*a+o*o>1)continue;const c=-(a*.5+o*.8)+(this.hash(s,i,5)-.5)*.7;t.fillStyle=c>.35?"#5ac060":c<-.3?"#1f5a34":"#34904a",t.fillRect(e+s,n+i,1,1)}})}}const Nm=1/Math.cos(yi),km=(r,t=1)=>r.w*Mr*t,zm=(r,t=1)=>r.h*Mr*Nm*t;class Nc{constructor(t,e){_(this,"mesh");_(this,"count",0);_(this,"arr");_(this,"fr");_(this,"tn");_(this,"frAttr");_(this,"tnAttr");this.cap=t;const n=new Zn(1,1);n.translate(0,.5,0),this.mesh=new Un(n,e,t),this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(Xe),this.arr=this.mesh.instanceMatrix.array,this.fr=new Float32Array(t*4),this.tn=new Float32Array(t*4),this.frAttr=new an(this.fr,4),this.tnAttr=new an(this.tn,4),this.frAttr.setUsage(Xe),this.tnAttr.setUsage(Xe),n.setAttribute("aFrame",this.frAttr),n.setAttribute("aTint",this.tnAttr),this.mesh.count=0}begin(){this.count=0}add(t,e,n,i,s,a,o=0,c=0,l=0,h=0){if(this.count>=this.cap)return;const u=this.count++,d=this.arr,f=u*16;d[f]=km(t,s),d[f+1]=0,d[f+2]=0,d[f+3]=0,d[f+4]=0,d[f+5]=zm(t,s),d[f+6]=0,d[f+7]=0,d[f+8]=0,d[f+9]=0,d[f+10]=1,d[f+11]=0,d[f+12]=e,d[f+13]=n,d[f+14]=i,d[f+15]=1;const p=u*4;this.fr[p]=a?t.u0+t.du:t.u0,this.fr[p+1]=t.v0,this.fr[p+2]=a?-t.du:t.du,this.fr[p+3]=t.dv,this.tn[p]=o,this.tn[p+1]=c,this.tn[p+2]=l,this.tn[p+3]=h}end(){this.mesh.count=this.count,this.mesh.instanceMatrix.needsUpdate=!0,this.frAttr.needsUpdate=!0,this.tnAttr.needsUpdate=!0}}function Om(){return gm()}const w=Vt,Qt=w+.02,gt={lawn:5945422,lawn2:5154372,drive:12433350,walk:14998728,gravel:13482382,asphalt:4078930,stall:15132402,sand:15127194,wet:13218424,wood:10119738,woodD:6964774,white:16052974,pole:6973058,pool:5818600,poolEdge:15262936},go=[16051408,15780032,12574936,15261864,13621484,16052456,15251600,14215352],Ml=[10111544,3111514,6969976,9067072,3828362,11034684],Bm=[15773888,13162728,16052448,12376256,15259808],Ja=[14173498,3832536,3123306,14725168,11029200],Sl=[16053496,14173498,3832536,15777840],oa=[16734810,16765498,3854568,16747224,7006314];function Wt(r,t){const e=Math.min(255,(r>>16&255)*t|0),n=Math.min(255,(r>>8&255)*t|0),i=Math.min(255,(r&255)*t+14|0);return e<<16|n<<8|i}function Hm(r,t,e,n){return t>r.x0-n&&t<r.x1+n&&e>r.z0-n&&e<r.z1+n}function Gm(r,t){const e=(t.x0+t.x1)/2,n=(t.z0+t.z1)/2;r.m.flat(t.x0,t.z0,t.x1,t.z1,Qt,gt.lawn);const i=.5;cr(r,t.x0,t.z0,e-i,n-i,-1),cr(r,e+i,t.z0,t.x1,n-i,-1),cr(r,t.x0,n+i,e-i,t.z1,1),cr(r,e+i,n+i,t.x1,t.z1,1)}function cr(r,t,e,n,i,s){const{m:a,rng:o}=r;a.flat(t+.5,e+.5,n-.5,i-.5,Qt+.005,gt.lawn2);const c=o.range(7,8.6),l=o.range(4.8,6),h=t+o.range(1.2,Math.max(1.3,n-t-c-3.4)),u=h+c,d=s<0?e+3.4:i-3.4-l,f=d+l,p=o.range(3.3,3.9),x=o.pick(go),g=o.pick(Ml),m=o.range(1.9,2.6),M={x0:h,z0:d,x1:u,z1:f},S=s<0?e:i,v=h+.6,R=Math.min(S,s<0?d:f),C=Math.max(S,s<0?d:f);a.flat(v,R,v+3,C,Qt+.012,gt.drive),a.flat(u-2.2,R,u-1.4,C,Qt+.012,gt.walk),o.chance(.62)&&r.park(v+1.5,S+(s<0?2.8:-2.8),s<0?Math.PI:0);const L=o.int(5);let I=p+m,T=g;const E=c>l;if(L===0)a.box(h,w,d,u,w+p,f,x,x,{win:!0,seed:o.int(40),vBase:w,noTop:!0}),a.gable(h,d,u,f,w+p,m,E,g,Wt(x,.92),.55);else if(L===1){T=5920880;const q=p+.8;a.box(h,w,d,u,w+q,f,16184558,14736854,{win:!0,seed:o.int(40),vBase:w}),a.box(h-.4,w+q,d-.4,u+.4,w+q+.35,f+.4,4868706,3684426);const nt=h+.8;a.box(nt,w+q+.35,d+.8,nt+2.8,w+q+1.5,d+3.2,x,Wt(x,.85),{win:!0,seed:3,vBase:w+q+.35}),I=q+1.5}else if(L===2){T=13131834;const q=o.pick([15917760,15783088,16051416]);a.box(h,w,d,u,w+p,f,q,Wt(q,.9),{win:!0,seed:o.int(40),vBase:w,noTop:!0}),a.box(h-.3,w+p,d-.3,u+.3,w+p+.5,f+.3,T,Wt(T,.8)),a.box(h+.9,w+p+.5,d+.9,u-.9,w+p+1,f-.9,Wt(T,1.08),Wt(T,.85)),a.box(h+1.9,w+p+1,d+1.7,u-1.9,w+p+1.4,f-1.7,Wt(T,1.15),Wt(T,.9)),a.box(h-.1,w,f-2.2,h+2.2,w+p+1.8,f+.1,q,Wt(q,.9),{win:!0,seed:5,vBase:w,noTop:!0}),a.box(h-.3,w+p+1.8,f-2.4,h+2.4,w+p+2.3,f+.3,T,Wt(T,.8)),I=p+2.3}else if(L===3){const q=o.pick([12576480,16171212,16773288,13162744]),nt=p*1.75;a.box(h,w,d,u,w+nt,f,q,Wt(q,.88),{win:!0,seed:o.int(40),vBase:w}),a.box(h-.25,w+nt,d-.25,u+.25,w+nt+.4,f+.25,16777215,14211300),a.box(h-.5,w+p+.1,s<0?d-.9:f,u+.5,w+p+.35,s<0?d:f+.9,16777215,13684956);const it=h+.3;a.box(it,w+nt+.4,d+.5,it+1.8,w+nt+1.5,d+2.3,Wt(q,1.05),Wt(q,.8)),T=16777215,I=nt+1.5}else{for(const[nt,it]of[[h+.3,d+.3],[u-.6,d+.3],[h+.3,f-.6],[u-.6,f-.6]])a.box(nt,w,it,nt+.3,w+1.5,it+.3,gt.woodD,gt.woodD);a.box(h,w+1.5,d,u,w+1.5+p,f,x,x,{win:!0,seed:o.int(40),vBase:w+1.5,noTop:!0}),a.gable(h-.3,d-.3,u+.3,f+.3,w+1.5+p,m+.6,!E,Wt(g,1.1),Wt(x,.92),.55),a.box(h+.5,w+1.5-.05,s<0?d-1.6:f,h+3.5,w+1.5+.1,s<0?d:f+1.6,gt.wood,gt.woodD),I=1.5+p+m+.6}const P=s<0?d:f,k=u-1.8,F=s<0?P-1.5:P,Z=s<0?P:P+1.5;a.box(k-1.4,w,F,k+1.4,w+.18,Z,gt.walk,gt.walk),a.box(k-.5,w+.18,s<0?P-.12:P,k+.5,w+2.3,s<0?P:P+.12,6961706,6961706);const X=s<0?P-1.6:P,Y=s<0?P:P+1.6;L<2&&a.box(k-1.5,w+2.7,X,k+1.5,w+2.9,Y,g,Wt(g,.8)),o.chance(.45)&&a.box(t+.4,w,S+(s<0?.2:-1),v-.3,w+.7,S+(s<0?1:-.2),3115584,2387506),r.building(h,d,u,f,I),r.collide(h,d,u,f,w+I),r.caster((h+u)/2,(d+f)/2,c,l,I*.7);const J=u+.8,W=S+(s<0?.9:-.9);if(a.box(J-.07,w,W-.07,J+.07,w+.9,W+.07,gt.woodD,gt.woodD),a.box(J-.25,w+.9,W-.18,J+.25,w+1.25,W+.18,3824336,2770088),o.chance(.4)){const q=S+(s<0?.35:-.35),nt=[[t+.3,v-.3],[v+3.3,n-.3]];for(const[it,Et]of nt)Et-it<1||(a.box(it,w,q-.06,Et,w+.85,q+.06,gt.white,gt.white),r.collide(it,q-.1,Et,q+.1,w+.9))}const at=s<0?f+.8:e+.8,ut=s<0?i-.8:d-.8,At=ut-at;let Nt=!1;if(At>=3.6&&o.chance(.3)){const q=h+.5,nt=s<0?at:ut-3.2;a.flat(q-.4,nt-.4,q+5.4,nt+3.6,Qt+.012,gt.poolEdge),a.flat(q,nt,q+5,nt+3.2,Qt+.03,gt.pool),r.collide(q-.4,nt-.4,q+5.4,nt+3.6,w+.3),Nt=!0}else if(n-u>=3&&o.chance(.4)){const q=u+(n-u)/2+.1,nt=(d+f)/2,it=o.pick(Sl);a.box(q-.55,w+.1,nt-2.2,q+.55,w+.3,nt+2.2,3816006,3816006),a.box(q-.85,w+.3,nt-2.1,q+.85,w+1,nt+1.6,it,Wt(it,.82)),a.box(q-.5,w+1,nt-.4,q+.5,w+1.5,nt+.6,2779816,2779816),r.collide(q-.9,nt-2.2,q+.9,nt+2.2,w+1.5),Nt=!0}const le=1+o.int(3);for(let q=0;q<le;q++)for(let nt=0;nt<8;nt++){const it=o.range(t+1.2,n-1.2),Et=o.range(e+1.2,i-1.2);if(!Hm(M,it,Et,1.4)&&!(it>v-.8&&it<v+3.8&&Math.abs(Et-S)<Math.abs(S-(s<0?d:f)))&&!(Nt&&Math.abs(Et-(d+f)/2)<4&&it>u)){r.tree(it,Et,.5);break}}const j=2+o.int(4);for(let q=0;q<j;q++){const nt=o.range(h-.4,u+.4),it=(s<0?f+.6:d-.6)+o.range(-.3,.3);r.bush(nt,it)}}function Vm(r,t){const{m:e,rng:n}=r,i=(t.x0+t.x1)/2,s=(t.z0+t.z1)/2;e.flat(t.x0,t.z0,t.x1,t.z1,Qt,gt.gravel),e.flat(t.x0,t.z0,t.x1,t.z0+.8,Qt+.01,gt.lawn),e.flat(t.x0,t.z1-.8,t.x1,t.z1,Qt+.01,gt.lawn);const a=[s-9.6,s,s+9.6];for(let c=0;c<a.length;c++){const l=a[c];for(let h=0;h<2;h++){const u=h===0?t.x0+.9:i+.8,d=n.range(11,12.6),f=4.4;if(n.chance(.1)){r.lot(u+d/2,l,n.chance(.5)?Math.PI/2:-Math.PI/2);continue}const p=l-f/2,x=l+f/2,g=u+d,m=n.pick(Bm),M=Wt(n.pick([14212328,12107984,13150352]),1);e.box(u,w,p,g,w+2.9,x,m,m,{win:!0,seed:n.int(40),vBase:w,noTop:!0}),e.gable(u,p,g,x,w+2.9,.65,!0,M,Wt(m,.9),.3),e.box(u,w,x,g,w+.5,x+.05,Wt(m,.7),Wt(m,.7));const S=u+d*.28;e.box(S-.45,w+.18,x,S+.45,w+2.2,x+.12,5916214,5916214),e.box(S-1,w,x,S+1,w+.35,x+1.3,gt.wood,gt.wood);const v=n.pick(Ja);e.box(S+1.5,w+2.5,x,S+5,w+2.7,x+1.6,v,Wt(v,.78)),e.box(g-2.4,w,p-.7,g-1.2,w+.9,p,13159636,10527920),r.building(u,p,g,x,3.6),r.collide(u,p,g,x,w+3.5),r.caster((u+g)/2,(p+x)/2,d,f,3.2),n.chance(.55)&&r.lot(S+3,x+3.2,n.chance(.5)?Math.PI/2:-Math.PI/2),n.chance(.4)&&r.bush(g+.8,l+n.range(-1,1))}}const o=3+n.int(3);for(let c=0;c<o;c++)r.tree(n.range(t.x0+1,t.x1-1),a[n.int(3)]+(n.chance(.5)?4.8:-4.8),.6)}function Wm(r,t){const{m:e,rng:n}=r,i=n.chance(.5);e.flat(t.x0,t.z0,t.x1,t.z1,Qt,gt.asphalt);const s=9,a=i?t.z0:t.z1-s,o=a+s;e.flat(t.x0,a,t.x1,o,Qt+.004,gt.lawn);const c=i?o:a-2.2;e.flat(t.x0,c,t.x1,c+2.2,Qt+.012,gt.walk);const l=n.range(12,14),h=t.x0+.5,u=h+l,d=n.pick([16051408,12574936,15780032]),f=n.pick([10111544,3111514]);e.box(h,w,a,u,w+4.2,o,d,d,{win:!0,seed:n.int(40),vBase:w,noTop:!0}),e.gable(h,a,u,o,w+4.2,2.3,!0,f,Wt(d,.92),.6);const p=n.pick(Ja),x=i?o:a-1.8;e.box(h+1,w+3.2,x,u-1,w+3.5,x+1.8,p,Wt(p,.78)),e.box(h+2,w,i?o:a-.1,h+4.4,w+2.5,i?o+.1:a,2767440,2767440),r.building(h,a,u,o,6.5),r.collide(h,a,u,o,w+6.5),r.caster((h+u)/2,(a+o)/2,l,s,5.4);const g=u+1,m=t.x1-.5,M=n.pick(go);e.box(g,w,a,m,w+4.2,o,M,M,{win:!0,seed:n.int(40),vBase:w,noTop:!0}),e.gable(g,a,m,o,w+4.2,1.6,!0,n.pick(Ml),Wt(M,.92),.5);const S=n.pick(Ja);e.box(g+.5,w+3.2,x,m-.5,w+3.5,x+1.8,S,Wt(S,.78)),r.building(g,a,m,o,5.8),r.collide(g,a,m,o,w+5.8),r.caster((g+m)/2,(a+o)/2,m-g,s,4.8);const v=i?o+2.2:t.z0+.8,R=i?t.z1-.8:a-2.2,C=[v,R-5.2],L=3.1,I=Math.floor((t.x1-t.x0-1)/L);for(let F=0;F<2;F++){const Z=C[F];for(let X=0;X<=I;X++){const Y=t.x0+.5+X*L;e.flat(Y-.07,Z,Y+.07,Z+5.2,Qt+.012,gt.stall),X<I&&r.lot(Y+L/2,Z+2.6,F===0?0:Math.PI)}}const T=t.x1-2.2,E=i?R-.5:v+.5;e.box(T-.15,w,E-.15,T+.15,w+7,E+.15,gt.pole,gt.pole),e.box(T-1.6,w+6.2,E-.12,T+1.6,w+7.2,E+.12,14692410,14692410,{emit:1}),e.box(T-1.6,w+5,E-.12,T+1.6,w+6,E+.12,3123306,3123306,{emit:1}),r.circle(T,E,.3);const P=t.x0+6,k=i?t.z1-1.2:t.z0+1.2;e.box(P-1.6,w+2.3,k-.7,P+1.6,w+2.5,k+.7,10146016,6987960),e.box(P-1.6,w,k-.7,P-1.45,w+2.3,k-.55,gt.pole,gt.pole),e.box(P+1.45,w,k-.7,P+1.6,w+2.3,k-.55,gt.pole,gt.pole),e.box(P-1.2,w,k+.3,P+1.2,w+.5,k+.65,gt.wood,gt.woodD),e.box(t.x1-5,w,i?a+.4:o-2.4,t.x1-2.5,w+1.3,i?a+2.4:o-.4,2783818,2054712);for(let F=0;F<4;F++)r.tree(t.x0+2+F*8.5,i?t.z1-.6:t.z0+.6,.85)}function Xm(r,t){const{m:e,rng:n}=r,i=(t.x0+t.x1)/2,s=(t.z0+t.z1)/2;e.flat(t.x0,t.z0,t.x1,t.z1,Qt,gt.asphalt),e.flat(t.x0,t.z0,t.x1,t.z0+1,Qt+.004,gt.lawn);const a=t.x0+2,o=t.x1-2,c=t.z0+1.5,l=c+7,h=n.pick(go);e.box(a,w,c,o,w+4,l,h,h,{win:!0,seed:n.int(40),vBase:w,noTop:!0}),e.box(a-.3,w+4,c-.3,o+.3,w+4.4,l+.3,14692410,11542576),e.box(a+1,w+3.3,l,o-1,w+3.6,l+1.4,16765498,13148192),r.building(a,c,o,l,4.4),r.collide(a,c,o,l,w+4.4),r.caster((a+o)/2,(c+l)/2,o-a,7,4.2);const u=i-8,d=i+8,f=s+1,p=s+9;e.box(u,w+4.6,f,d,w+5.1,p,16052974,14692410),e.box(u,w+4.6,p-.2,d,w+5.1,p,14692410,14692410,{emit:.5});for(const[x,g]of[[u+.6,f+.6],[d-.6,f+.6],[u+.6,p-.6],[d-.6,p-.6]])e.box(x-.25,w,g-.25,x+.25,w+4.6,g+.25,14211300,11579584),r.circle(x,g,.4);for(const x of[i-4,i+4])e.box(x-.4,w,s+4.2,x+.4,w+1.6,s+5.8,14737644,14692410),e.box(x-.3,w+1.6,s+4.3,x+.3,w+1.75,s+5.7,2763316,2763316),r.collide(x-.6,s+4.1,x+.6,s+5.9,w+1.6),e.flat(x-1.1,s+3.6,x+1.1,s+6.4,Qt+.012,6973566);r.caster(i,(f+p)/2,16,8,5),e.box(t.x1-2.4,w,t.z1-2.4,t.x1-2.1,w+6,t.z1-2.1,gt.pole,gt.pole),e.box(t.x1-3.4,w+5.2,t.z1-2.5,t.x1-1.1,w+6.6,t.z1-2,14692410,14692410,{emit:1}),r.circle(t.x1-2.25,t.z1-2.25,.3);for(let x=0;x<3;x++)r.lot(t.x0+4+x*3.4,t.z1-3.4,Math.PI);r.tree(t.x0+1.4,t.z1-1,.8)}function qm(r,t){const{m:e,w:n,rng:i}=r;e.flat(t.x0,t.z0,t.x1,t.z1,Qt,gt.sand);const s=t.x0+2.2,a=t.x1-2.2,o=t.z0+2.2,c=t.z1-2.2;e.flat(s,o,a,c,w+.05,1933196);const l=[[s-1.6,o-1.6,a+1.6,o],[s-1.6,c,a+1.6,c+1.6],[s-1.6,o,s,c],[a,o,a+1.6,c]];for(const[f,p,x,g]of l)e.box(f,w,p,x,w+.5,g,12158544,8015912);n.flat(s,o,a,c,w+.3,3127488);const h=(s+a)/2;e.box(h-1.5,w+.1,o,h+1.5,w+.5,c,gt.wood,12158544);for(let f=o+1.5;f<c;f+=4)e.box(h-1.6,w,f-.15,h-1.35,w+.9,f+.15,gt.woodD,gt.woodD),e.box(h+1.35,w,f-.15,h+1.6,w+.9,f+.15,gt.woodD,gt.woodD);r.collide(s,o,h-1.5,c,w+1.2),r.collide(h+1.5,o,a,c,w+1.2);for(let f=0;f<2;f++){const p=f===0?(s+h-1.5)/2:(h+1.5+a)/2;for(let x=o+3.2;x<c-3;x+=6.4){if(i.chance(.2))continue;const g=i.pick(Sl),m=i.range(3.8,5),M=1.9;e.box(p-M/2,w+.3,x-m/2,p+M/2,w+1,x+m/2,g,Wt(g,.82)),e.box(p-.65,w+1,x-.8,p+.65,w+1.7,x+1.1,2775696,2775696),e.box(p-.75,w+1.7,x-.9,p+.75,w+1.82,x+1.2,gt.white,gt.white),i.chance(.4)&&(e.box(p-.05,w+1,x-m/2+.9,p+.05,w+5.2,x-m/2+1,15263984,15263984),e.sailZ(p,w+1.4,p,w+5,p+1.5,w+1.5,x-m/2+.95,16774368))}}const u=t.x0+3,d=t.z1-5.4;e.box(u,w,d,u+4.4,w+2.8,d+3.2,15780032,15780032,{win:!0,seed:3,vBase:w,noTop:!0}),e.gable(u,d,u+4.4,d+3.2,w+2.8,1.5,!0,3111514,15251632,.4),r.door("marina",u+2.2,d+3.2+1.3,1),r.building(u,d,u+4.4,d+3.2,4.3),r.collide(u,d,u+4.4,d+3.2,w+4.3),r.caster(u+2.2,d+1.6,4.4,3.2,3.6);for(let f=0;f<5;f++)r.tree(t.x0+1.8+f*6.4,i.chance(.5)?t.z0+1:t.z1-.9,.95)}function Ym(r,t){const{m:e,rng:n}=r,i=(t.x0+t.x1)/2,s=(t.z0+t.z1)/2;e.flat(t.x0,t.z0,t.x1,t.z1,Qt,gt.sand);const a=n.chance(.5)?t.z1-3:t.z0;e.flat(t.x0,a,t.x1,a+3,Qt+.006,gt.wet);const o=5+n.int(3);for(let c=0;c<o;c++){const l=n.range(t.x0+2,t.x1-3),h=n.range(t.z0+2,t.z1-3);if(Math.hypot(l-i,h-s)<4.5)continue;const u=n.pick(oa);e.box(l-.07,w,h-.07,l+.07,w+2.4,h+.07,15263984,15263984),e.box(l-1.3,w+2.3,h-1.3,l+1.3,w+2.55,h+1.3,u,Wt(u,.8)),e.box(l-.7,w+2.2,h-.7,l+.7,w+2.3,h+.7,Wt(u,.9),Wt(u,.9));const d=n.pick(oa);e.flat(l+.6,h+.9,l+1.6,h+3,Qt+.012,d),e.flat(l-1.6,h+1.2,l-.6,h+3.2,Qt+.012,n.pick(oa)),r.circle(l,h,.25)}e.box(i-1.4,w,s-1.4,i-1.1,w+1.8,s-1.1,gt.woodD,gt.woodD),e.box(i+1.1,w,s-1.4,i+1.4,w+1.8,s-1.1,gt.woodD,gt.woodD),e.box(i-1.4,w,s+1.1,i-1.1,w+1.8,s+1.4,gt.woodD,gt.woodD),e.box(i+1.1,w,s+1.1,i+1.4,w+1.8,s+1.4,gt.woodD,gt.woodD),e.box(i-1.7,w+1.8,s-1.7,i+1.7,w+2,s+1.7,gt.wood,gt.wood),e.box(i-1.3,w+2,s-1.3,i+1.3,w+3.5,s+1.3,16738906,14699066,{win:!0,seed:9,vBase:w+2}),e.box(i-1.9,w+3.5,s-1.9,i+1.9,w+3.75,s+1.9,16777215,15263984),e.box(i+1.2,w+3.75,s+1.2,i+1.3,w+5.2,s+1.3,15263984,15263984),e.box(i+.3,w+4.6,s+1.22,i+1.2,w+5.2,s+1.28,16726586,16726586),r.collide(i-1.8,s-1.8,i+1.8,s+1.8,w+3.8),r.caster(i,s,3.8,3.8,3.7);for(let c=0;c<7;c++){const l=n.range(t.x0+1.5,t.x1-1.5),h=n.range(t.z0+1.5,t.z1-1.5);Math.hypot(l-i,h-s)<4||r.tree(l,h,1)}}function Zm(r,t){const{m:e,w:n,rng:i}=r;e.flat(t.x0,t.z0,t.x1,t.z1,Qt,4880956);for(let c=0;c<16;c++){const l=i.range(t.x0,t.x1-5),h=i.range(t.z0,t.z1-5);e.flat(l,h,l+i.range(2,6),h+i.range(2,6),Qt+.004,i.pick([4090420,5670975,6974010]))}const s=[];for(let c=0;c<5;c++){const l=i.range(6,11),h=i.range(5,9),u=i.range(t.x0+2,t.x1-l-2),d=i.range(t.z0+2,t.z1-h-2);s.some(f=>u<f.x1+3&&u+l>f.x0-3&&d<f.z1+3&&d+h>f.z0-3)||(s.push({x0:u,z0:d,x1:u+l,z1:d+h}),e.flat(u-.8,d-.8,u+l+.8,d+h+.8,Qt+.01,6969912),e.flat(u,d,u+l,d+h,Qt+.02,2775624),n.flat(u,d,u+l,d+h,w+.12,3832416),r.collide(u,d,u+l,h+d,w+.3))}const a=(t.z0+t.z1)/2;e.box(t.x0+1,w,a-.9,t.x1-1,w+.25,a+.9,gt.wood,12158544);for(let c=t.x0+2;c<t.x1-1;c+=4)e.box(c,w,a-1,c+.3,w+.7,a-.7,gt.woodD,gt.woodD);const o=t.x1-10;e.box(o,w+.25,a+1,o+6.5,w+3.2,a+5.5,9085040,6979672,{win:!0,seed:7,vBase:w}),e.gable(o-.3,a+.7,o+6.8,a+5.8,w+3.2,1.4,!0,6969920,9085040,.5),r.building(o,a+1,o+6.5,a+5.5,4.6),r.collide(o,a+1,o+6.5,a+5.5,w+4.6);for(let c=0;c<18;c++){const l=i.range(t.x0+1.5,t.x1-1.5),h=i.range(t.z0+1.5,t.z1-1.5);s.some(u=>l>u.x0-1&&l<u.x1+1&&h>u.z0-1&&h<u.z1+1)||Math.abs(h-a)<2.5||l>o-1.5&&h>a||r.tree(l,h,.1)}for(let c=0;c<10;c++)r.bush(i.range(t.x0+1,t.x1-1),i.range(t.z0+1,t.z1-1))}function Km(r,t){const{m:e,rng:n}=r;e.flat(t.x0,t.z0,t.x1,t.z1,Qt,9087050);const i=(t.x0+t.x1)/2,s=[{x0:t.x0+1.5,z0:t.z0+1.5,x1:i-1,z1:(t.z0+t.z1)/2-1},{x0:i+1,z0:t.z0+1.5,x1:t.x1-1.5,z1:(t.z0+t.z1)/2-1},{x0:t.x0+1.5,z0:(t.z0+t.z1)/2+12,x1:i-1,z1:t.z1-1.5}],a=[[6201402,4885040],[14202442,12753464],[8042568,6463546],[10123846,8413752]];s.forEach((d,f)=>{const[p,x]=a[(f+n.int(2))%a.length],g=f%2===0;e.flat(d.x0-.4,d.z0-.4,d.x1+.4,d.z1+.4,Qt+.004,6965802);for(let m=0;;m++)if(g){const M=d.z0+m*1.6;if(M+1>d.z1)break;e.flat(d.x0,M,d.x1,M+1,Qt+.012,m%2?p:x)}else{const M=d.x0+m*1.6;if(M+1>d.x1)break;e.flat(M,d.z0,M+1,d.z1,Qt+.012,m%2?p:x)}for(const[m,M,S,v]of[[d.x0-.5,d.z0-.5,d.x1+.5,d.z0-.4],[d.x0-.5,d.z1+.4,d.x1+.5,d.z1+.5]])e.box(m,w+.5,M,S,w+.65,v,gt.wood,gt.woodD),r.collide(m,M,S,v,w+.8)});const o=i+3,c=(t.z0+t.z1)/2+10;e.box(o,w,c,o+14,w+5,c+9,11811376,9054756,{win:!0,seed:11,vBase:w,noTop:!0}),e.gable(o-.4,c-.4,o+14.4,c+9.4,w+5,3.2,!0,5921384,11811376,.5),e.box(o+5.2,w,c-.12,o+8.8,w+3.4,c,16051416,16051416),r.building(o,c,o+14,c+9,8.2),r.collide(o,c,o+14,c+9,w+8.2),r.caster(o+7,c+4.5,14,9,6);const l=o+17;e.box(l,w,c+2,l+4,w+9,c+6,13159640,10133168),e.box(l-.3,w+9,c+1.7,l+4.3,w+10,c+6.3,9080480,7369866),r.collide(l,c+2,l+4,c+6,w+10),r.caster(l+2,c+4,4,4,9);for(let d=0;d<6;d++){const f=o+n.range(0,12),p=c+11+n.range(0,2);e.box(f,w,p,f+1.8,w+1.2,p+1.2,14729312,12623936),r.collide(f,p,f+1.8,p+1.2,w+1.2)}const h=t.x0+4,u=(t.z0+t.z1)/2+2;e.box(h,w,u,h+7,w+3.4,u+5,16183520,14472384,{win:!0,seed:4,vBase:w,noTop:!0}),e.gable(h,u,h+7,u+5,w+3.4,2,!0,8014394,16183520,.5),r.building(h,u,h+7,u+5,5.4),r.collide(h,u,h+7,u+5,w+5.4);for(let d=0;d<4;d++)r.tree(n.range(t.x0+2,t.x1-2),n.range(t.z1-6,t.z1-1.5),.2)}function jm(r,t){const{m:e,rng:n}=r;e.flat(t.x0,t.z0,t.x1,t.z1,Qt,9078936),e.flat(t.x0+.5,t.z0+.5,t.x1-.5,t.z1-.5,Qt+.004,10131624);const i=[14173498,3828440,14721072,3840602,11579584,9063120];for(let l=0;l<3;l++)for(let h=0;h<3;h++){const u=t.x0+3+l*11,d=t.z0+3+h*6.8;if(u+8.5>t.x1-2||d+3.2>t.z1-14)continue;const f=1+n.int(3),p=n.pick(i);for(let x=0;x<f;x++){const g=n.chance(.6)?p:n.pick(i);e.box(u,w+x*2.5,d,u+8.5,w+(x+1)*2.5,d+3.2,g,Wt(g,.78),{win:!1,cut:0}),e.box(u+8.5,w+x*2.5+.1,d+.2,u+8.58,w+(x+1)*2.5-.1,d+3,Wt(g,.6),Wt(g,.6),{cut:0})}r.collide(u,d,u+8.5,d+3.2,w+f*2.5),r.caster(u+4.25,d+1.6,8.5,3.2,f*2.5)}const s=t.x0+6,a=t.z1-9;for(const l of[s,s+18])e.box(l,w,a,l+.8,w+11,a+.8,14196784,11567136,{cut:0}),e.box(l,w,a+4,l+.8,w+11,a+4.8,14196784,11567136,{cut:0}),r.collide(l,a,l+.8,a+.8,w+11),r.collide(l,a+4,l+.8,a+4.8,w+11);e.box(s-1,w+11,a-.5,s+19.8,w+12.2,a+5.3,14196784,11567136,{cut:0}),e.box(s+8,w+9.4,a+1.6,s+11,w+11,a+3.2,3816010,2763322,{cut:0});const o=t.x1-24,c=t.z0+3;e.box(o,w,c,o+20,w+5,c+10,12106956,9343656,{win:!0,seed:2,vBase:w,noTop:!0}),e.gable(o-.3,c-.3,o+20.3,c+10.3,w+5,1.4,!0,6975108,12106956,.5),r.building(o,c,o+20,c+10,6.4),r.collide(o,c,o+20,c+10,w+6.4),r.caster(o+10,c+5,20,10,5);for(let l=t.x0+2;l<t.x1-1;l+=7)e.box(l,w,t.z1-1,l+.5,w+.6,t.z1-.5,2763320,2763320,{cut:0})}function $m(r,t){const{m:e,rng:n}=r;e.flat(t.x0,t.z0,t.x1,t.z1,Qt,15127194),e.flat(t.x0+4,t.z0+4,t.x1-4,t.z1-4,Qt+.004,7911512);const i=[16165048,10148072,16310410,12117664,13676784],s=(t.x0+t.x1)/2,a=(t.z0+t.z1)/2,o=[[s-12,a-12],[s+4,a-12],[s-12,a+4],[s+4,a+4]];for(const[c,l]of o){if(!n.chance(.85))continue;const h=n.pick(i),u=8,d=6.5;for(const[f,p]of[[c,l],[c+u-.4,l],[c,l+d-.4],[c+u-.4,l+d-.4]])e.box(f,w,p,f+.4,w+1.2,p+.4,gt.woodD,gt.woodD);e.box(c-.5,w+1.2,l-.5,c+u+.5,w+1.4,l+d+.5,gt.wood,12158544),e.box(c,w+1.4,l,c+u,w+4.8,l+d,h,Wt(h,.85),{win:!0,seed:n.int(40),vBase:w+1.4,noTop:!0}),e.gable(c-.5,l-.5,c+u+.5,l+d+.5,w+4.8,2,!0,n.pick([15263984,6986424,13131834]),h,.55),e.box(c+3,w+1.4,l-2,c+7,w+1.5,l-.5,gt.wood,12158544),r.building(c,l,c+u,l+d,6.8+1.4),r.collide(c-.5,l-.5,c+u+.5,l+d+.5,w+6.8),r.caster(c+u/2,l+d/2,u,d,5)}for(let c=0;c<9;c++){const l=n.range(t.x0+2,t.x1-2),h=n.range(t.z0+2,t.z1-2);o.some(([u,d])=>l>u-2&&l<u+10&&h>d-3&&h<d+8.5)||r.tree(l,h,1)}}function Jm(r,t,e,n){const{m:i,rng:s}=r,a=15,o=9,c=t.x0+4+s.range(0,Math.max(1,t.x1-t.x0-a-8)),l=c+a,h=n?t.z0+2.4:t.z1-2.4-o,u=h+o,d=n?h:u,f=n?-1:1;i.flat(t.x0,n?t.z0:t.z1-11.4,t.x1,n?t.z0+11.4:t.z1,Qt,gt.walk);const p=e.kind==="garage"?4.6:5.2;i.box(c,w,h,l,w+p,u,e.wall,Wt(e.wall,.85),{win:e.kind!=="garage",seed:s.int(40),vBase:w,noTop:e.kind!=="garage"}),e.kind!=="garage"&&i.gable(c,h,l,u,w+p,1.8,!0,e.roof,Wt(e.wall,.9),.55);const x=c+a*.5,g=n?d-.1:d,m=n?d:d+.1;i.box(c+1.2,w+.5,g,l-1.2,w+2.7,m,8050928,4892872),i.box(x-.9,w+.1,g-(n?.04:0),x+.9,w+2.5,m+(n?0:.04),3816014,3816014);const M=n?d-2:d;i.box(c+.6,w+3,M,l-.6,w+3.25,M+2,e.awn,Wt(e.awn,.75));for(let R=c+1.4;R<l-1;R+=2.4)i.box(R,w+3,M,R+1.2,w+3.26,M+2,16184558,14079182);const S=(c+l)/2,v=(h+u)/2;if(e.kind==="pizza")for(let R=0;R<4;R++)i.box(S-2.2+R*.5,w+p+1.6+R*.55,v-1,S+2.2-R*.5,w+p+2.15+R*.55,v+1,R===3?14173498:15908912,13146144,{emit:1});else if(e.kind==="diner")i.box(l-2,w,d-f*.8-.15,l-1.7,w+7.5,d-f*.8+.15,gt.pole,gt.pole),i.box(l-3.6,w+6.2,d-f*.8-.2,l-.1,w+7.6,d-f*.8+.2,14692410,14692410,{emit:1});else if(e.kind==="garage")i.box(c+1.5,w,g-(n?.05:0),c+6.5,w+3.2,m+(n?0:.05),5591914,3815500),i.box(l-6.5,w,g-(n?.05:0),l-1.5,w+3.2,m+(n?0:.05),5591914,3815500),i.box(c,w+p,h,l,w+p+.6,u,3815500,2762808);else if(e.kind==="realty")i.box(c+1,w+p,h+1,c+1.25,w+p+6,h+1.25,15263984,15263984),i.box(c+1.25,w+p+4,h+1,c+3.4,w+p+5.6,h+1.1,3832536,3832536,{emit:1});else if(e.kind==="taxi"){for(let R=0;R<10;R++)i.box(c+.5+R*1.4,w+p-.5,d-f*.02-.06,c+1.2+R*1.4,w+p-.1,d-f*.02+.06,R%2?1710626:16765498,16765498);i.box(S-2,w+p+1.6,v-.5,S+2,w+p+2.6,v+.5,16765498,14725152,{emit:1})}return i.box(c+.6,w+3.5,d-f*.05-.1,l-.6,w+4.4,d-f*.05+.1,e.glow,Wt(e.glow,.8),{emit:1}),r.building(c,h,l,u,p+2),r.collide(c,h,l,u,w+p+2),r.caster(S,v,a,o,p),r.door(e.tag,x,d+f*1.2,f),n?{x0:t.x0,z0:t.z0+o+4.8,x1:t.x1,z1:t.z1}:{x0:t.x0,z0:t.z0,x1:t.x1,z1:t.z1-o-4.8}}const Qm=["..FFFF..XX..",".FFFFHM.XXX.","WWFFHHCDDXB.","WWWHHCDDDDB.","WWHTHCDDDGB.","WWHHHCPDDHB.",".WWTHHCLHHB.","..WHHHHSHHB.","...HHHHHBMB.","....KHH.....",".K..K.K..K..","............"];var Gt=(r=>(r[r.Buildings=0]="Buildings",r[r.Park=1]="Park",r[r.Stunt=2]="Stunt",r[r.Lot=3]="Lot",r[r.Houses=4]="Houses",r[r.Trailer=5]="Trailer",r[r.Commercial=6]="Commercial",r[r.Gas=7]="Gas",r[r.Marina=8]="Marina",r[r.Beach=9]="Beach",r[r.Swamp=10]="Swamp",r[r.Farm=11]="Farm",r[r.Port=12]="Port",r[r.Key=13]="Key",r[r.Sea=14]="Sea",r))(Gt||{});const tg={D:0,P:1,S:2,L:3,H:4,T:5,C:6,G:7,M:8,B:9,W:10,F:11,X:12,K:13,".":14},xo=new Array(ne*ne);for(let r=0;r<ne;r++)for(let t=0;t<ne;t++)xo[r*ne+t]=tg[Qm[r][t]];function ce(r,t){return r>=0&&t>=0&&r<ne&&t<ne&&xo[t*ne+r]!==14}const yl=[[7,1]];for(let r=1;r<=9;r++)yl.push([r,10]);const eg=[],bl=new Set(yl.map(([r,t])=>t*ct+r)),ng=new Set(eg.map(([r,t])=>t*ct+r));function en(r,t){return r<0||r>=ne||t<0||t>=ct?!1:ce(r,t-1)||ce(r,t)||bl.has(t*ct+r)}function Rn(r,t){return t<0||t>=ne||r<0||r>=ct?!1:ce(r-1,t)||ce(r,t)||ng.has(t*ct+r)}function Qa(r,t){return bl.has(t*ct+r)&&!ce(r,t-1)&&!ce(r,t)}function Re(r,t,e,n){return r<0||t<0||e<0||n<0||r>=ct||e>=ct||t>=ct||n>=ct?!1:t===n?Math.abs(r-e)===1&&en(Math.min(r,e),t):r===e?Math.abs(t-n)===1&&Rn(r,Math.min(t,n)):!1}function Es(r,t){return(Re(r,t,r-1,t)?1:0)+(Re(r,t,r+1,t)?1:0)+(Re(r,t,r,t-1)?1:0)+(Re(r,t,r,t+1)?1:0)}function ws(r,t){return Es(r,t)>0}const ht=Vt,Xn=4868192,We=3420746,ig=13617338,sg=11051152,Zt={cut:0};function rg(r,t,e,n,i){r.box(t-.24,ht,e-.24,t+.24,ht+.45,e+.24,ig,sg,Zt),r.box(t-.12,ht+.45,e-.12,t+.12,ht+5,e+.12,Xn,We,Zt),r.box(t-.17,ht+1.2,e-.17,t+.17,ht+1.35,e+.17,We,We,Zt);const s=t+n*.6,a=e+i*.6;r.box(Math.min(t,s)-.08,ht+4.8,Math.min(e,a)-.08,Math.max(t,s)+.08,ht+5.2,Math.max(e,a)+.08,Xn,We,Zt);const o=t+n*1.7,c=e+i*1.7;r.box(Math.min(s,o)-.07,ht+5.1,Math.min(a,c)-.07,Math.max(s,o)+.07,ht+5.25,Math.max(a,c)+.07,Xn,We,Zt),r.box(o-.38,ht+4.98,c-.38,o+.38,ht+5.2,c+.38,9078946,6973570,Zt),r.box(o-.28,ht+4.93,c-.28,o+.28,ht+4.99,c+.28,16773312,16773312,{emit:1,cut:0})}function ag(r,t,e,n,i,s){r.box(t-.14,ht,e-.14,t+.14,ht+5.3,e+.14,Xn,We,Zt),r.box(t-.2,ht,e-.2,t+.2,ht+.35,e+.2,We,We,Zt),r.box(Math.min(t,n)-.07,ht+4.85,Math.min(e,i)-.07,Math.max(t,n)+.07,ht+5,Math.max(e,i)+.07,Xn,We,Zt);const a=s===0?.2:.32,o=s===0?.32:.2;r.box(n-a,ht+3.55,i-o,n+a,ht+4.85,i+o,2302255,2302255,Zt);const c=[[4.45,4854808],[4.2,4864528],[3.95,997922]];for(const[l,h]of c)s===0?r.box(n-a-.03,ht+l-.11,i-.17,n+a+.03,ht+l+.11,i+.17,h,h,Zt):r.box(n-.17,ht+l-.11,i-o-.03,n+.17,ht+l+.11,i+o+.03,h,h,Zt)}function og(r,t,e){r.box(t-.2,ht,e-.2,t+.2,ht+.12,e+.2,We,We,Zt),r.box(t-.14,ht+.12,e-.14,t+.14,ht+.7,e+.14,14170156,11020834,Zt),r.box(t-.18,ht+.7,e-.18,t+.18,ht+.82,e+.18,15245360,12615712,Zt),r.box(t-.3,ht+.38,e-.07,t+.3,ht+.5,e+.07,14170156,11020834,Zt)}function cg(r,t,e,n=3836506){r.box(t-.28,ht,e-.28,t+.28,ht+.85,e+.28,n,n,Zt),r.box(t-.32,ht+.85,e-.32,t+.32,ht+.95,e+.32,Xn,We,Zt)}function El(r,t,e,n){const[a,o]=n?[1,.35]:[.35,1];r.box(t-a,ht+.38,e-o,t+a,ht+.48,e+o,10119738,8015912,Zt),n?r.box(t-a,ht+.5,e-o-.08,t+a,ht+1,e-o,10119738,8015912,Zt):r.box(t-a-.08,ht+.5,e-o,t-a,ht+1,e+o,10119738,8015912,Zt);for(const c of[-1,1]){const l=n?t+c*.85:t,h=n?e:e+c*(1-.15);r.box(l-.07,ht,h-.07,l+.07,ht+.4,h+.07,Xn,We,Zt)}}function lg(r,t,e,n){const[a,o]=n?[2.4,1]:[1,2.4];for(const[h,u]of[[-1,-1],[1,-1],[1,1],[-1,1]])r.box(t+h*(a-.08)-.06,ht,e+u*(o-.08)-.06,t+h*(a-.08)+.06,ht+2.5,e+u*(o-.08)+.06,Xn,We,Zt);r.box(t-a,ht+2.5,e-o,t+a,ht+2.68,e+o,3836600,2779792,Zt),n?r.box(t-a+.1,ht+.3,e-o,t+a-.1,ht+2.4,e-o+.05,10148072,8042696,Zt):r.box(t-a,ht+.3,e-o+.1,t-a+.05,ht+2.4,e+o-.1,10148072,8042696,Zt),n?r.box(t+a-1.2,ht+.7,e-o+.06,t+a-.2,ht+1.9,e-o+.12,16771488,16771488,{emit:1,cut:0}):r.box(t-a+.06,ht+.7,e+o-1.2,t-a+.12,ht+1.9,e+o-.2,16771488,16771488,{emit:1,cut:0});const[c,l]=n?[t-.4,e-o+.45]:[t-a+.45,e-.4];El(r,c,l,n)}function hg(r,t,e,n){r.box(t-.25,ht,e-.22,t+.25,ht+.95,e+.22,n,n,Zt),r.box(t-.2,ht+.55,e-.23,t+.2,ht+.85,e+.23,13625584,10139848,Zt)}function ug(r,t,e){r.box(t-.05,ht,e-.05,t+.05,ht+1.1,e+.05,Xn,We,Zt),r.box(t-.14,ht+1.1,e-.1,t+.14,ht+1.4,e+.1,9079464,6974088,Zt)}function dg(r,t,e,n){r.box(t-.14,ht,e-.14,t+.14,ht+7.4,e+.14,6965808,4862496,Zt);const[i,s]=[1,.07];r.box(t-i,ht+6.8,e-s,t+i,ht+6.95,e+s,6965808,4862496,Zt),r.box(t-.35,ht+6.2,e-.2,t+.35,ht+6.8,e+.2,8026762,5921386,Zt)}function fg(r,t,e,n,i,s,a){let c=t,l=e,h=n;for(let u=1;u<=4;u++){const d=u/4,f=Math.sin(d*Math.PI)*.35,p=t+(i-t)*d,x=e+(s-e)*d-f,g=n+(a-n)*d;r.box(Math.min(c,p)-.025,Math.min(l,x)-.025,Math.min(h,g)-.025,Math.max(c,p)+.025,Math.max(l,x)+.025,Math.max(h,g)+.025,1973292,1973292,Zt),c=p,l=x,h=g}}function ii(r,t,e,n,i){r.box(t,0,e,n,.95,i,14998728,12235160,Zt),r.box(t-.05,.95,e-.05,n+.05,1.1,i+.05,16051416,13682864,Zt)}const pg=[{bi:6,bj:2,north:!0,spec:{tag:"pizza",kind:"pizza",wall:16179376,awn:14173498,roof:11029048,glow:16767050}},{bi:5,bj:4,north:!0,spec:{tag:"diner",kind:"diner",wall:12576480,awn:3123360,roof:3111546,glow:16742986}},{bi:6,bj:6,north:!1,spec:{tag:"garage",kind:"garage",wall:10130624,awn:6967504,roof:4868712,glow:10124031}},{bi:5,bj:5,north:!1,spec:{tag:"lot",kind:"lot",wall:14209248,awn:13122136,roof:6961736,glow:16732013}},{bi:4,bj:3,north:!0,spec:{tag:"realty",kind:"realty",wall:16311528,awn:3844202,roof:8034906,glow:8257434}},{bi:9,bj:4,north:!0,spec:{tag:"taxi",kind:"taxi",wall:16052432,awn:14725152,roof:6974074,glow:16777215}}];class _o{constructor(){_(this,"x",0);_(this,"z",0);_(this,"r",.5);_(this,"y",0);_(this,"hit",!1);_(this,"nx",0);_(this,"nz",0)}}const Mn=16,Sn=48,_n=Math.ceil((dn+Sn*2)/Mn),re={grass:5945422,grassFar:2860966,sand:15127194,wetSand:13218424,foam:15268852,road:3684169,gutter:2499893,white:14343142,sidewalk:14207394,curb:15919304,lot:8024200,asphalt:3815760,path:12893350,water:4159688,hazard:15777840,bridge:4868192},mg=[15765628,16049332,8179650,15774924,10274030,15780968,15129804,10014596,15245408,13148384],kc=[16732072,5236991,16769359,8257386,16742970,11569919],gg=[14173498,3832536,3123306,14725168,11029200];function lr(r,t,e=.08){const n=Math.min(255,(r>>16&255)*t|0),i=Math.min(255,(r>>8&255)*t|0),s=Math.min(255,(r&255)*t+255*e|0);return n<<16|i<<8|s}class xg{constructor(){_(this,"rng",new B0(20250611));_(this,"blockType",[]);_(this,"buildings",[]);_(this,"ramps",[]);_(this,"casters",[]);_(this,"lamps",[]);_(this,"trees",[]);_(this,"bushes",[]);_(this,"tlights",[]);_(this,"parkSpots",[]);_(this,"lotSpots",[]);_(this,"waterGeo",null);_(this,"wm",new os);_(this,"pm");_(this,"doors",{});_(this,"spawn",{x:0,z:0});_(this,"startCar",{x:0,z:0,yaw:0});_(this,"spray",{x:0,z:0});_(this,"stunt",{launchX:0,launchZ:0,landX0:0,landZ0:0,landX1:0,landZ1:0});_(this,"bMinX",[]);_(this,"bMinZ",[]);_(this,"bMaxX",[]);_(this,"bMaxZ",[]);_(this,"bTop",[]);_(this,"cX",[]);_(this,"cZ",[]);_(this,"cR",[]);_(this,"bGrid",[]);_(this,"cGrid",[]);_(this,"pedX",new Float32Array(0));_(this,"pedZ",new Float32Array(0));_(this,"pedOk",new Uint8Array(0));_(this,"pedAdj",[]);_(this,"pedNodeCount",0);this.blockType=xo.slice();for(let t=0;t<_n*_n;t++)this.bGrid.push([]),this.cGrid.push([])}nx(t){return t*D}corner(t,e,n,i){return{x:t*D+n*nr,z:e*D+i*nr}}block(t,e){return this.blockType[e*ne+t]}cell(t,e){const n=Math.min(_n-1,Math.max(0,Math.floor((t+Sn)/Mn)));return Math.min(_n-1,Math.max(0,Math.floor((e+Sn)/Mn)))*_n+n}addBox(t,e,n,i,s){const a=this.bMinX.length;this.bMinX.push(t),this.bMinZ.push(e),this.bMaxX.push(n),this.bMaxZ.push(i),this.bTop.push(s);const o=2.5,c=Math.floor((t-o+Sn)/Mn),l=Math.floor((n+o+Sn)/Mn),h=Math.floor((e-o+Sn)/Mn),u=Math.floor((i+o+Sn)/Mn);for(let d=Math.max(0,h);d<=Math.min(_n-1,u);d++)for(let f=Math.max(0,c);f<=Math.min(_n-1,l);f++)this.bGrid[d*_n+f].push(a)}addCircle(t,e,n){const i=this.cX.length;this.cX.push(t),this.cZ.push(e),this.cR.push(n);const s=Math.floor((t-n-2.5+Sn)/Mn),a=Math.floor((t+n+2.5+Sn)/Mn),o=Math.floor((e-n-2.5+Sn)/Mn),c=Math.floor((e+n+2.5+Sn)/Mn);for(let l=Math.max(0,o);l<=Math.min(_n-1,c);l++)for(let h=Math.max(0,s);h<=Math.min(_n-1,a);h++)this.cGrid[l*_n+h].push(i)}groundY(t,e){let n=0;if(t>0&&t<dn&&e>0&&e<dn){const i=t%D,s=e%D;i>xt&&i<D-xt&&s>xt&&s<D-xt&&(n=Vt)}for(let i=0;i<this.ramps.length;i++){const s=this.ramps[i];if(t>=s.x0&&t<=s.x1&&e>=s.z0&&e<=s.z1){const a=((s.dx!==0?t:e)-s.lo)*(s.dx!==0?s.dx:s.dz),o=Math.max(0,Math.min(1,a/s.len));n=Vt+s.h*o}}return n}collide(t){t.hit=!1;const e=this.cell(t.x,t.z),n=this.bGrid[e];for(let s=0;s<n.length;s++){const a=n[s];if(t.y>this.bTop[a]-.4)continue;const o=Math.max(this.bMinX[a],Math.min(t.x,this.bMaxX[a])),c=Math.max(this.bMinZ[a],Math.min(t.z,this.bMaxZ[a]));let l=t.x-o,h=t.z-c;const u=l*l+h*h;if(u>=t.r*t.r)continue;if(u<1e-8){const p=t.x-this.bMinX[a],x=this.bMaxX[a]-t.x,g=t.z-this.bMinZ[a],m=this.bMaxZ[a]-t.z,M=Math.min(p,x,g,m);M===p?(l=-1,h=0,t.x=this.bMinX[a]-t.r):M===x?(l=1,h=0,t.x=this.bMaxX[a]+t.r):M===g?(l=0,h=-1,t.z=this.bMinZ[a]-t.r):(l=0,h=1,t.z=this.bMaxZ[a]+t.r),t.nx=l,t.nz=h,t.hit=!0;continue}const d=Math.sqrt(u),f=t.r-d;t.nx=l/d,t.nz=h/d,t.x+=t.nx*f,t.z+=t.nz*f,t.hit=!0}const i=this.cGrid[e];for(let s=0;s<i.length;s++){const a=i[s],o=t.x-this.cX[a],c=t.z-this.cZ[a],l=t.r+this.cR[a],h=o*o+c*c;if(h>=l*l||h<1e-8)continue;const u=Math.sqrt(h);t.nx=o/u,t.nz=c/u,t.x+=t.nx*(l-u),t.z+=t.nz*(l-u),t.hit=!0}}solidAt(t,e,n){const i=this.bGrid[this.cell(t,e)];for(let s=0;s<i.length;s++){const a=i[s];if(n<this.bTop[a]&&t>this.bMinX[a]&&t<this.bMaxX[a]&&e>this.bMinZ[a]&&e<this.bMaxZ[a])return!0}return!1}rayBlocked(t,e,n,i){const s=n-t,a=i-e,o=Math.hypot(s,a),c=Math.ceil(o/2.2);for(let l=1;l<c;l++){const h=l/c;if(this.solidAt(t+s*h,e+a*h,5))return!0}return!1}light(t,e,n,i){if(Es(t,e)<3)return 0;const s=(i+(t*7+e*13)%6*3)%18;let a;s<7?a=0:s<9?a=1:a=2;let o;return s<9?o=2:s<16?o=0:o=1,n===0?a:o}build(){const t=new os;this.pm=t;const e=this.rng,n=420;this.wm.flat(-n,-n,dn+n,dn+n,-.02,re.grassFar),this.coast(t,e);for(let i=0;i<ct;i++)for(let s=0;s<ct;s++)ws(s,i)&&t.flat(s*D-xt,i*D-xt,s*D+xt,i*D+xt,.03,re.road),en(s,i)&&t.flat(s*D+xt,i*D-xt,(s+1)*D-xt,i*D+xt,.03,Qa(s,i)?re.bridge:re.road),Rn(s,i)&&t.flat(s*D-xt,i*D+xt,s*D+xt,(i+1)*D-xt,.03,re.road);this.roadMarkings(t);for(let i=0;i<ct;i++)for(let s=0;s<ct;s++){if(en(s,i)){const a=s*D+xt,o=(s+1)*D-xt;ce(s,i-1)&&t.flat(a,i*D-xt+0,o,i*D-xt+.7,.045,re.gutter),ce(s,i)&&t.flat(a,i*D+xt-.7,o,i*D+xt,.045,re.gutter)}if(Rn(s,i)){const a=i*D+xt,o=(i+1)*D-xt;ce(s-1,i)&&t.flat(s*D-xt,a,s*D-xt+.7,o,.046,re.gutter),ce(s,i)&&t.flat(s*D+xt-.7,a,s*D+xt,o,.046,re.gutter)}}for(let i=0;i<ne;i++)for(let s=0;s<ne;s++)ce(s,i)&&this.buildBlock(t,s,i,e);return this.seaEdges(t),this.streetFurniture(t),this.perimeter(),this.buildPedGraph(),this.makeSpots(e),this.spawn.x=6.5*D,this.spawn.z=6*D-7.4,this.startCar.x=6.5*D+6,this.startCar.z=6*D-ra,this.startCar.yaw=Math.PI/2,this.waterGeo=this.wm.build(),t.build()}coast(t,e){const n=[[0,-1],[0,1],[-1,0],[1,0]];for(let i=-1;i<=ne;i++)for(let s=-1;s<=ne;s++){if(ce(s,i))continue;const a=s*D+xt,o=i*D+xt,c=(s+1)*D-xt,l=(i+1)*D-xt;for(const[h,u]of n){if(!ce(s+h,i+u))continue;const d=Math.floor(D/4.5);for(let f=0;f<d;f++){const p=2+f*4.5+e.range(-.6,.6),x=e.range(2.5,13)*(f%5===0?.4:1),g=e.range(3.4,5.6);let m,M,S,v;if(h!==0){const R=h>0?c:a,C=o+p;m=h>0?R-x:R,S=h>0?R:R+x,M=C,v=C+g}else{const R=u>0?l:o,C=a+p;M=u>0?R-x:R,v=u>0?R:R+x,m=C,S=C+g}t.flat(m-.5,M-.5,S+.5,v+.5,-.016,re.foam),t.flat(m,M,S,v,-.012,re.wetSand),x>6&&t.flat(m+(h<0?0:x*.35),M+(u<0?0:x*.35),S-(h>0?0:x*.35),v-(u>0?0:x*.35),-.008,re.sand)}}}}seaEdges(t){const e=xt,n=40;for(let i=0;i<ne;i++)for(let s=0;s<ne;s++)ce(s,i)||this.addBox(s*D+e,i*D+e,(s+1)*D-e,(i+1)*D-e,n);for(let i=0;i<ct;i++)for(let s=0;s<ct;s++)ws(s,i)||this.addBox(s*D-e,i*D-e,s*D+e,i*D+e,n),s<ne&&!en(s,i)&&this.addBox(s*D+e,i*D-e,(s+1)*D-e,i*D+e,n),i<ne&&!Rn(s,i)&&this.addBox(s*D-e,i*D+e,s*D+e,(i+1)*D-e,n);for(let i=0;i<ct;i++)for(let s=0;s<ct;s++){if(en(s,i)){const a=s*D+e,o=(s+1)*D-e;ce(s,i-1)||ii(t,a,i*D-e,o,i*D-e+.5),ce(s,i)||ii(t,a,i*D+e-.5,o,i*D+e)}if(Rn(s,i)){const a=i*D+e,o=(i+1)*D-e;ce(s-1,i)||ii(t,s*D-e,a,s*D-e+.5,o),ce(s,i)||ii(t,s*D+e-.5,a,s*D+e,o)}ws(s,i)&&(Re(s,i,s+1,i)||ii(t,s*D+e-.5,i*D-e,s*D+e,i*D+e),Re(s,i,s-1,i)||ii(t,s*D-e,i*D-e,s*D-e+.5,i*D+e),Re(s,i,s,i+1)||ii(t,s*D-e,i*D+e-.5,s*D+e,i*D+e),Re(s,i,s,i-1)||ii(t,s*D-e,i*D-e,s*D+e,i*D-e+.5))}}roadMarkings(t){for(let n=0;n<ct;n++)for(let i=0;i<ct;i++){if(Es(n,i)<3)continue;const s=n*D,a=i*D,o=[];Re(n,i,n-1,i)&&o.push([-1,0]),Re(n,i,n+1,i)&&o.push([1,0]),Re(n,i,n,i-1)&&o.push([0,-1]),Re(n,i,n,i+1)&&o.push([0,1]);for(const[c,l]of o){const h=-l,u=c;for(let g=-4;g<=4;g++){const m=g*1.25,M=s+c*8+h*m,S=a+l*8+u*m,v=1.25,R=.38;c!==0?t.flat(M-v,S-R,M+v,S+R,.05,re.white):t.flat(M-R,S-v,M+R,S+v,.05,re.white)}const d=-l,f=c,p=s+c*10.2+d*3,x=a+l*10.2+f*3;c!==0?t.flat(p-.3,x-3,p+.3,x+3,.05,re.white):t.flat(p-3,x-.3,p+3,x+.3,.05,re.white)}}for(let n=0;n<ct;n++)for(let i=0;i<ne;i++){const s=i*D+12,a=(i+1)*D-12;if(en(i,n)){for(let o=s+.5;o+2.4<a;o+=5)t.flat(o,n*D-.14,o+2.4,n*D+.14,.05,re.white);for(const o of[-1,1]){const c=n*D+o*(xt-1.1);t.flat(s,c-.1,a,c+.1,.05,re.white)}}if(Rn(n,i)){for(let o=s+.5;o+2.4<a;o+=5)t.flat(n*D-.14,o,n*D+.14,o+2.4,.05,re.white);for(const o of[-1,1]){const c=n*D+o*(xt-1.1);t.flat(c-.1,s,c+.1,a,.05,re.white)}}}}buildBlock(t,e,n,i){const s=this.block(e,n),a=e*D+xt,o=n*D+xt,c=(e+1)*D-xt,l=(n+1)*D-xt;t.box(a,0,o,c,Vt,l,re.sidewalk,re.curb);const h=a+3,u=o+3,d=c-3,f=l-3,p=(a+c)/2,x=(o+l)/2,g=Vt+.02;if(s===Gt.Buildings){t.flat(h,u,d,f,g,re.lot),this.genBuildings(t,i,e,n,h,u,d,f);for(let m=a+10;m<c-8;m+=8.5)for(const M of[o+1.4,l-1.4])i.chance(.6)&&(this.trees.push({x:m,z:M,f:i.chance(.65)?2+i.int(2):i.int(2)}),this.addCircle(m,M,.5),this.casters.push({x:m,z:M,w:2,d:2,h:7}))}else if(s===Gt.Park){t.flat(h,u,d,f,g,re.grass),t.flat(p-1.5,u,p+1.5,f,g+.01,re.path),t.flat(h,x-1.5,d,x+1.5,g+.01,re.path);const m=p+4,M=x-11;t.box(m-.5,Vt,M-.5,m+9.5,Vt+.35,M+7.5,9210528,9210528),this.wm.flat(m,M,m+9,M+7,Vt+.37,re.water),this.addBox(m-.5,M-.5,m+9.5,M+7.5,1.1);for(const[v,R]of[[p-4,x-3],[p+4,x+3],[p-4,x+3.4]])t.box(v-1.1,Vt,R-.4,v+1.1,Vt+.45,R+.4,8014378,5913124),t.box(v-1.1,Vt+.45,R-.5,v+1.1,Vt+.95,R-.35,8014378,5913124),this.addBox(v-1.1,R-.5,v+1.1,R+.5,1);const S=15;for(let v=0;v<S;v++){const R=i.range(h+2,d-2),C=i.range(u+2,f-2);Math.abs(R-p)<3.3||Math.abs(C-x)<3.3||R>m-2&&R<m+11&&C>M-2&&C<M+9||this.addTree(R,C,i)}for(let v=0;v<6;v++){const R=i.range(h+1,d-1),C=i.range(u+1,f-1);Math.abs(R-p)<2.5||Math.abs(C-x)<2.5||this.bushes.push({x:R,z:C})}}else if(s===Gt.Stunt){t.flat(h,u,d,f,g,5591916);for(let M=0;M<14;M++){const S=M%2===0?re.hazard:2763316;t.flat(h+M*2,u,h+M*2+2,u+.6,g+.01,S),t.flat(h+M*2,f-.6,h+M*2+2,f,g+.01,S)}const m=2.2;this.addRamp(t,p-13,x-3.5,p-5,x+3.5,1,0,m),this.addRamp(t,p+3,x-3.5,p+11,x+3.5,-1,0,m),this.stunt.launchX=p-9,this.stunt.launchZ=x,this.stunt.landX0=p+1,this.stunt.landZ0=x-7,this.stunt.landX1=p+17,this.stunt.landZ1=x+7,this.addRamp(t,p-12,x+7,p-6,x+12,0,-1,1.3),this.addRamp(t,p+4,x-12,p+10,x-7,0,1,1.3);for(const[M,S]of[[p+11,x+10],[p+8.5,x+11],[p-12,x-11]])t.box(M-1,Vt,S-1,M+1,Vt+2,S+1,11897418,10121272),this.addBox(M-1,S-1,M+1,S+1,2.3),this.casters.push({x:M,z:S,w:2,d:2,h:2})}else if(s>=Gt.Houses)this.district(t,s,e,n,h,u,d,f,i);else{t.flat(h,u,d,f,g,re.asphalt);for(let R=0;R<7;R++){const C=h+2+R*3.9;t.flat(C-.1,u+1,C+.1,u+6.5,g+.01,re.white),t.flat(C-.1,f-6.5,C+.1,f-1,g+.01,re.white),R<6&&(this.lotSpots.push({x:C+1.95,z:u+3.8,yaw:Math.PI}),this.lotSpots.push({x:C+1.95,z:f-3.8,yaw:0}))}const m=p-6,M=p+6,S=x-4,v=x+4;t.box(m,Vt+4.6,S,M,Vt+5.1,v,14696586,11545194);for(const[R,C]of[[m+.3,S+.3],[M-.3,S+.3],[m+.3,v-.3],[M-.3,v-.3]])t.box(R-.25,Vt,C-.25,R+.25,Vt+4.6,C+.25,12104904,10131116),this.addCircle(R,C,.4);t.box(m+1,Vt+3.7,v,M-1,Vt+4.5,v+.3,16732072,16732072,{emit:1}),t.flat(m+1,S+1,M-1,v-1,g+.01,6965914),this.casters.push({x:p,z:x,w:12,d:8,h:5.1}),this.spray.x=p,this.spray.z=x}}district(t,e,n,i,s,a,o,c,l){const h={m:t,w:this.wm,rng:l,collide:(f,p,x,g,m)=>this.addBox(f,p,x,g,m),circle:(f,p,x)=>this.addCircle(f,p,x),tree:(f,p,x)=>{const g=l.next(),m=g<x?2+(l.chance(.5)?0:1):g<.85?l.chance(.5)?0:1:4;this.trees.push({x:f,z:p,f:m}),this.addCircle(f,p,.8),this.casters.push({x:f,z:p,w:2.4,d:2.4,h:7})},bush:(f,p)=>this.bushes.push({x:f,z:p}),caster:(f,p,x,g,m)=>this.casters.push({x:f,z:p,w:x,d:g,h:m}),building:(f,p,x,g,m)=>this.buildings.push({x0:f,z0:p,x1:x,z1:g,h:m}),park:(f,p,x)=>this.lotSpots.push({x:f,z:p,yaw:x}),lot:(f,p,x)=>this.lotSpots.push({x:f,z:p,yaw:x}),door:(f,p,x,g)=>void(this.doors[f]={x:p,z:x,faceZ:g})};let u={x0:s,z0:a,x1:o,z1:c};const d=pg.find(f=>f.bi===n&&f.bj===i);d&&(u=Jm(h,u,d.spec,d.north)),e===Gt.Houses?Gm(h,u):e===Gt.Trailer?Vm(h,u):e===Gt.Commercial?Wm(h,u):e===Gt.Gas?Xm(h,u):e===Gt.Marina?qm(h,u):e===Gt.Swamp?Zm(h,u):e===Gt.Farm?Km(h,u):e===Gt.Port?jm(h,u):e===Gt.Key?$m(h,u):Ym(h,u)}addTree(t,e,n){this.trees.push({x:t,z:e,f:this.treeKind(n,!1)}),this.addCircle(t,e,.8),this.casters.push({x:t,z:e,w:2.4,d:2.4,h:7})}addRamp(t,e,n,i,s,a,o,c){const l=a!==0?a>0?e:i:o>0?n:s,h=a!==0?i-e:s-n;this.ramps.push({x0:e,z0:n,x1:i,z1:s,dx:a,dz:o,h:c,lo:l,len:h}),t.ramp(e,n,i,s,a,o,c,Vt,9078440,6973064,15777840);const u=Vt+c*.62;a!==0?(this.addBox(e,n-.3,i,n+.1,u),this.addBox(e,s-.1,i,s+.3,u),a>0?this.addBox(i-.1,n,i+.3,s,u):this.addBox(e-.3,n,e+.1,s,u)):(this.addBox(e-.3,n,e+.1,s,u),this.addBox(i-.1,n,i+.3,s,u),o>0?this.addBox(e,s-.1,i,s+.3,u):this.addBox(e,n-.3,i,n+.1,u))}genBuildings(t,e,n,i,s,a,o,c){const l=Math.max(Math.abs(n-5),Math.abs(i-3.5))*.9,h=6+Math.max(0,3-l)*1.7,u=e.int(4),d=[];if(u===0)d.push([s,a,o,c]);else if(u===1){const f=e.range(11,17);d.push([s,a,s+f,c],[s+f+2,a,o,c])}else if(u===2){const f=e.range(11,17);d.push([s,a,o,a+f],[s,a+f+2,o,c])}else{const f=e.range(11,16),p=e.range(11,16);d.push([s,a,s+f,a+p],[s+f+2,a,o,a+p],[s,a+p+2,s+f,c],[s+f+2,a+p+2,o,c])}for(const[f,p,x,g]of d){const m=h+e.range(-1.2,3.6)+(u===0?1.6:0);this.building(t,e,f,p,x,g,m)}}building(t,e,n,i,s,a,o){const c=e.pick(mg),l=lr(c,.62,.12),h=Vt+o,u=e.int(40);t.box(n,Vt,i,s,h,a,l,c,{win:!0,seed:u,vBase:Vt});let d=h;if(o>15&&s-n>9&&a-i>9){const m=e.range(3.5,6);t.box(n+2.5,h,i+2.5,s-2.5,h+m,a-2.5,l,lr(c,.92),{win:!0,seed:u+3,vBase:h-4}),d=h+m,this.casters.push({x:(n+s)/2,z:(i+a)/2,w:s-n-5,d:a-i-5,h:o+m})}const f=lr(c,.75,.1);t.box(n,h,i,s,h+.6,i+.45,f,f),t.box(n,h,a-.45,s,h+.6,a,f,f),t.box(n,h,i,n+.45,h+.6,a,f,f),t.box(s-.45,h,i,s,h+.6,a,f,f);const p=e.int(3);for(let m=0;m<p;m++){const M=e.range(n+1.5,s-4),S=e.range(i+1.5,a-4);d>h&&M>n+2&&M<s-5&&S>i+2&&S<a-5||t.box(M,h,S,M+e.range(1.5,3),h+e.range(.8,1.6),S+e.range(1.5,3),11841732,9210020)}if(e.chance(.35)){const m=n+1.2,M=i+1.2;t.box(m,d,M,m+.18,d+e.range(3,6),M+.18,6973058,6973058),t.box(m-.15,d+2.4,M-.15,m+.33,d+2.55,M+.33,16726586,16726586,{emit:1})}if(s-n>8){const m=e.pick(gg),M=n+e.range(1,3),S=Math.min(s-1,M+e.range(6,11));t.box(M,Vt+3.1,a,S,Vt+3.55,a+1.5,m,lr(m,.78)),t.box(M+1.2,Vt,a,M+3.2,Vt+2.5,a+.14,2761784,2761784);const v=e.pick(kc),R=e.range(n+1.5,Math.max(n+1.6,s-6));t.box(R,Vt+4.2,a,Math.min(s-.5,R+e.range(3,5.5)),Vt+5.3,a+.3,v,v,{emit:1})}if(a-i>8&&e.chance(.7)){const m=e.pick(kc),M=e.range(i+1.5,Math.max(i+1.6,a-6));t.box(s,Vt+4.2,M,s+.3,Vt+5.3,Math.min(a-.5,M+e.range(3,5)),m,m,{emit:1})}this.buildings.push({x0:n,z0:i,x1:s,z1:a,h:d-Vt}),this.casters.push({x:(n+s)/2,z:(i+a)/2,w:s-n,d:a-i,h:o}),this.addBox(n,i,s,a,h+(d-h))}streetFurniture(t){const e=xt+1,n=(c,l,h,u)=>h?ce(c,u<0?l-1:l):ce(u<0?c-1:c,l),i=(c,l,h,u)=>{rg(t,c,l,h,u),this.addCircle(c,l,.3),this.lamps.push({x:c,z:l,gx:c+h*3.4,gz:l+u*3.4})};for(let c=0;c<ct;c++)for(let l=0;l<ne;l++){for(const h of[-1,1]){const u=l*D+D*(h<0?.27:.73);en(l,c)&&n(l,c,!0,h)&&i(u,c*D+h*e,0,-h),Rn(c,l)&&n(c,l,!1,h)&&i(c*D+h*e,u,-h,0)}en(l,c)&&Qa(l,c)&&(i(l*D+D*.3,c*D-e+.4,0,1),i(l*D+D*.7,c*D+e-.4,0,-1))}const s=this.rng;for(let c=0;c<ct;c++)for(let l=0;l<ne;l++)for(const h of[-1,1])for(const u of[!0,!1]){if((u?!en(l,c):!Rn(c,l))||!n(u?l:c,u?c:l,u,h))continue;const d=u?l:h<0?c-1:c,f=u?h<0?c-1:c:l,p=this.block(d,f),x=p===Gt.Buildings||p===Gt.Commercial||p===Gt.Gas,g=l*D,m=c*D+h*(xt+.9+1.4),M=(S,v=0)=>u?[g+S,m+v*-h]:[m+v*-h,g+S];if(s.chance(.55)){const[S,v]=M(11+s.range(0,6));og(this.pm,S,v),this.addCircle(S,v,.3)}if(s.chance(x?.7:.35)){const[S,v]=M(26+s.range(-3,3));cg(this.pm,S,v,s.pick([3836506,3828424,9079456])),this.addCircle(S,v,.35)}if(x&&s.chance(.5)){const[S,v]=M(18);lg(this.pm,S,v,u),this.addBox(S-(u?2.4:1),v-(u?1:2.4),S+(u?2.4:1),v+(u?1:2.4),Vt+2.6)}else if(s.chance(.4)){const[S,v]=M(21);El(this.pm,S,v,u),this.addBox(S-(u?1:.4),v-(u?.4:1),S+(u?1:.4),v+(u?.4:1),Vt+.9)}if(p===Gt.Commercial||p===Gt.Buildings){for(let S=0;S<3;S++){const[v,R]=M(31+S*3.2);ug(this.pm,v,R)}if(s.chance(.5)){const[S,v]=M(9);hg(this.pm,S,v,s.pick([14173498,3832536,14725168]))}}}const a=new Set([Gt.Houses,Gt.Trailer,Gt.Farm,Gt.Swamp,Gt.Key]),o=Vt+6.9;for(let c=0;c<ct;c++)for(let l=0;l<ne;l++)if(en(l,c)&&(a.has(this.blockAt(l,c))||a.has(this.blockAt(l,c-1)))){const h=c*D+(ce(l,c)?1:-1)*(xt+.7);if(dg(this.pm,l*D+D/2,h),this.addCircle(l*D+D/2,h,.25),en(l+1,c)&&(a.has(this.blockAt(l+1,c))||a.has(this.blockAt(l+1,c-1)))){const u=c*D+(ce(l+1,c)?1:-1)*(xt+.7);for(const d of[-.9,0,.9])fg(this.pm,l*D+D/2,o,h+d*0,(l+1)*D+D/2,o,u+d*0)}}for(let c=0;c<ct;c++)for(let l=0;l<ct;l++)if(!(Es(c,l)<3))for(const[h,u]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const d=h<0?c-1:c,f=u<0?l-1:l;if(!ce(d,f))continue;const p=c*D+h*6.8,x=l*D+u*6.8,g=h*u<0?0:1,m=g===0?p:p-h*4.1,M=g===0?x-u*4.1:x;ag(this.pm,p,x,m,M,g),this.addCircle(p,x,.3),this.tlights.push({x:p,z:x,i:c,j:l,axis:g,hx:m,hz:M})}}blockAt(t,e){return ce(t,e)?this.blockType[e*ne+t]:Gt.Sea}perimeter(){const t=-xt,e=dn+xt,n=80;this.addBox(t-n,t-n,e+n,t,60),this.addBox(t-n,e,e+n,e+n,60),this.addBox(t-n,t,t,e,60),this.addBox(e,t,e+n,e,60)}treeKind(t,e){const n=t.next();return e?n<.8?2+(n<.4?0:1):4:n<.34?2+(n<.17?0:1):n<.82?n<.58?0:1:4}buildPedGraph(){const t=ct*ct*4;this.pedNodeCount=t,this.pedX=new Float32Array(t),this.pedZ=new Float32Array(t),this.pedOk=new Uint8Array(t),this.pedAdj=Array.from({length:t},()=>[]);const e=(a,o,c)=>(a*ct+o)*4+c,n=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let a=0;a<ct;a++)for(let o=0;o<ct;o++)for(let c=0;c<4;c++){const l=e(a,o,c);this.pedX[l]=a*D+n[c][0]*nr,this.pedZ[l]=o*D+n[c][1]*nr;const h=n[c][0]<0?a-1:a,u=n[c][1]<0?o-1:o;this.pedOk[l]=ce(h,u)&&this.block(h,u)!==Gt.Swamp?1:0}const i=(a,o,c)=>{this.pedAdj[a].push(o,c),this.pedAdj[o].push(a,c)};for(let a=0;a<ne;a++)for(let o=0;o<ne;o++){if(!this.pedOk[e(o,a,2)])continue;const c=e(o,a,2),l=e(o+1,a,3),h=e(o+1,a+1,0),u=e(o,a+1,1);i(c,l,0),i(l,h,0),i(h,u,0),i(u,c,0)}const s=(a,o)=>ce(a,o)&&this.block(a,o)!==Gt.Swamp;for(let a=0;a<ct;a++)for(let o=0;o<ct;o++)s(a-1,o-1)&&s(a,o-1)&&i(e(a,o,0),e(a,o,1),2),s(a,o-1)&&s(a,o)&&i(e(a,o,1),e(a,o,2),1),s(a,o)&&s(a-1,o)&&i(e(a,o,2),e(a,o,3),2),s(a-1,o)&&s(a-1,o-1)&&i(e(a,o,3),e(a,o,0),1)}nearestPedNode(t,e){const n=Math.max(0,Math.min(ct-1,Math.round(t/D))),i=Math.max(0,Math.min(ct-1,Math.round(e/D)));let s=-1,a=1e9;for(let o=-1;o<=1;o++)for(let c=-1;c<=1;c++){const l=n+o,h=i+c;if(!(l<0||h<0||l>=ct||h>=ct))for(let u=0;u<4;u++){const d=(l*ct+h)*4+u;if(!this.pedOk[d])continue;const f=(this.pedX[d]-t)**2+(this.pedZ[d]-e)**2;f<a&&(a=f,s=d)}}return s}makeSpots(t){for(let e=0;e<ct;e++)for(let n=0;n<ne;n++)for(const i of[1,-1])for(const s of[15,31]){if(!t.chance(.14))continue;const a=i>0?n*D+s:(n+1)*D-s;en(n,e)&&ce(n,i>0?e:e-1)&&this.parkSpots.push({x:a,z:e*D+i*ra,yaw:i>0?Math.PI/2:-Math.PI/2}),Rn(e,n)&&ce(i>0?e-1:e,n)&&this.parkSpots.push({x:e*D-i*ra,z:a,yaw:i>0?0:Math.PI})}}}var Ts=(r=>(r[r.Walk=0]="Walk",r[r.Wait=1]="Wait",r[r.Flee=2]="Flee",r[r.Dead=3]="Dead",r[r.Chase=4]="Chase",r))(Ts||{});class _g{constructor(){_(this,"active",!1);_(this,"kind",0);_(this,"variant",1);_(this,"x",0);_(this,"y",0);_(this,"z",0);_(this,"dx",0);_(this,"dz",1);_(this,"hp",30);_(this,"state",0);_(this,"node",0);_(this,"prev",-1);_(this,"tx",0);_(this,"tz",0);_(this,"code",0);_(this,"waitT",0);_(this,"anim",0);_(this,"panicT",0);_(this,"deadT",0);_(this,"checkT",0);_(this,"shootT",0);_(this,"meleeT",0);_(this,"los",!1);_(this,"losT",0);_(this,"speed",1.8);_(this,"moving",!1);_(this,"fx",0);_(this,"fz",0)}}const vg=Math.cos(Ce),Mg=-Math.sin(Ce),Sg=-Math.sin(Ce),yg=-Math.cos(Ce);function to(r,t,e,n,i,s,a,o,c,l,h=0){const u=a*vg+o*Mg,d=a*Sg+o*yg;let f,p=!1;const x=l&1;c&&Math.abs(u)>Math.abs(d)*.85?(f=Lm+x,p=u<0):d>.05?f=Pm+(c?x:0):f=Rm+(c?x:0),r.add(t.frames[e+f],n,i,s,1,p,1,1,1,h)}class bg{constructor(t,e=90){_(this,"list",[]);_(this,"probe",new _o);_(this,"maintainT",0);_(this,"count",0);this.game=t;for(let n=0;n<e;n++)this.list.push(new _g)}free(){for(let t=0;t<this.list.length;t++)if(!this.list[t].active)return this.list[t];return null}spawnCivilian(t){const e=this.free();if(!e)return null;const n=this.game.city;return e.active=!0,e.kind=0,e.variant=1+Math.floor(Math.random()*($a-1)),e.x=n.pedX[t]+Ft(-1,1),e.z=n.pedZ[t]+Ft(-1,1),e.y=n.groundY(e.x,e.z),e.hp=30,e.state=0,e.node=t,e.prev=-1,e.speed=Ft(1.5,2.3),e.anim=Math.floor(Math.random()*4),e.checkT=Math.random()*.3,e.moving=!0,this.pickNext(e),e}spawnCop(t,e){const n=this.free();return n?(n.active=!0,n.kind=1,n.variant=this.game.police.stars>=4?1:0,n.x=t,n.z=e,n.y=this.game.city.groundY(t,e),n.hp=60,n.state=4,n.node=this.game.city.nearestPedNode(t,e),n.speed=4.9,n.shootT=Ft(.4,1.2),n.checkT=Math.random()*.3,n.moving=!0,n):null}spawnFleeing(t,e,n,i){const s=this.free();s&&(s.active=!0,s.kind=0,s.variant=1+Math.floor(Math.random()*($a-1)),s.x=t,s.z=e,s.y=this.game.city.groundY(t,e),s.hp=30,s.node=this.game.city.nearestPedNode(t,e),this.flee(s,n,i,4))}pickNext(t){const e=this.game.city,n=e.pedAdj[t.node];if(n.length===0){t.active=!1;return}let i=n.length/2,s=Math.floor(Math.random()*i)*2;i>1&&n[s]===t.prev&&(s=(s/2+1)%i*2);const a=n[s];t.code=n[s+1],t.prev=t.node,t.node=a,t.tx=e.pedX[a]+(t.code===0?Ft(-.7,.7):0),t.tz=e.pedZ[a]+(t.code===0?Ft(-.7,.7):0),i=0,t.code!==0?(t.state=1,t.waitT=0):t.state=0}flee(t,e,n,i){if(t.state===3)return;let s=t.x-e,a=t.z-n;const o=Math.hypot(s,a)||1;s/=o,a/=o,t.fx=s,t.fz=a,t.state=2,t.panicT=i+Math.random()*1.5}scare(t,e,n){const i=n*n;for(let s=0;s<this.list.length;s++){const a=this.list[s];!a.active||a.kind!==0||a.state===3||(a.x-t)**2+(a.z-e)**2<i&&this.flee(a,t,e,3.5)}}hurt(t,e,n,i,s){if(t.state===3)return;t.hp-=e;const a=this.game;a.particles.burst(_e.Blood,4,t.x,t.y+1.2,t.z,2.5,3,.7,.2,.12,11538480),t.hp<=0?this.kill(t,n):t.kind===0&&this.flee(t,i,s,4),n&&a.police.crime(t.kind===1?.5:.25,t.x,t.z)}kill(t,e){if(t.state===3)return;const n=this.game;t.state=3,t.deadT=16,t.moving=!1,n.particles.burst(_e.Blood,10,t.x,t.y+1,t.z,3.5,4.5,.8,.22,.14,10489896),e&&(t.kind===1?n.police.crime(1,t.x,t.z):(n.police.crime(.4,t.x,t.z),n.addCash(Math.floor(Ft(8,45))))),this.scare(t.x,t.z,14)}update(t){const e=this.game,n=e.city,i=e.police;this.maintainT-=t,this.maintainT<=0&&(this.maintainT=.5,this.maintain());let s=0;for(let a=0;a<this.list.length;a++){const o=this.list[a];if(!o.active)continue;if(s++,o.anim+=0,o.state===3){o.deadT-=t,o.deadT<=0&&(o.active=!1);continue}o.kind===1&&(i.stars>0&&o.state!==4?o.state=4:i.stars===0&&o.state===4&&(o.state=0,o.node=n.nearestPedNode(o.x,o.z),o.prev=-1,o.speed=2,this.pickNext(o)));let c=0,l=0,h=0;switch(o.state){case 0:{const d=o.tx-o.x,f=o.tz-o.z,p=Math.hypot(d,f);p<.5?this.pickNext(o):(c=d/p,l=f/p,h=o.speed);break}case 1:{o.waitT+=t;const d=Math.floor(o.node/4/ct),f=Math.floor(o.node/4)%ct,p=o.code===1?0:1;(n.light(d,f,p,e.time)===2||o.waitT>16)&&(o.state=0);break}case 2:{o.panicT-=t,c=o.fx,l=o.fz,h=5.4,o.panicT<=0&&(o.state=0,o.node=n.nearestPedNode(o.x,o.z),o.prev=-1,this.pickNext(o));break}case 4:{const d=i.lastX,f=i.lastZ,p=d-o.x,x=f-o.z,g=Math.hypot(p,x)||1;o.losT-=t,o.losT<=0&&(o.losT=.3,o.los=g<55&&!n.rayBlocked(o.x,o.z,e.px,e.pz),o.los&&i.sighted(e.px,e.pz));const m=i.stars>=2,M=m&&o.los?11:1.2;if(g>M?(c=p/g,l=x/g,h=o.speed):(o.dx=p/g,o.dz=x/g),o.shootT-=t,o.meleeT-=t,m&&o.los&&g<26&&o.shootT<=0){o.shootT=Ft(.7,1.5)*(i.stars>=4?.65:1);const S=Math.atan2(e.px-o.x,e.pz-o.z)+Ft(-.12,.12);e.bullets.fire(1,o.x,o.y+1.1,o.z,Math.sin(S),Math.cos(S),36,7),e.muzzleFlash(o.x+Math.sin(S)*.8,o.y+1.2,o.z+Math.cos(S)*.8,Math.sin(S),Math.cos(S))}g<1.6&&o.meleeT<=0&&e.player.onFoot&&(o.meleeT=.75,e.hurtPlayer(i.stars>=2?4:7));break}}o.moving=h>0,o.moving&&(o.x+=c*h*t,o.z+=l*h*t,o.dx=c,o.dz=l,o.anim+=t*(h>3?9:5));const u=this.probe;if(u.x=o.x,u.z=o.z,u.r=.45,u.y=o.y+.3,n.collide(u),u.hit&&(o.x=u.x,o.z=u.z,o.state===2)){const d=o.fx*u.nx+o.fz*u.nz;o.fx-=u.nx*d,o.fz-=u.nz*d,Math.abs(o.fx)+Math.abs(o.fz)<.2&&(o.fx=u.nx,o.fz=u.nz)}o.y=n.groundY(o.x,o.z),this.vehicleChecks(o,t)}this.count=s}vehicleChecks(t,e){const n=this.game,i=n.vehicles.list;t.checkT-=e;const s=t.checkT<=0&&t.kind===0;s&&(t.checkT=.2);for(let a=0;a<i.length;a++){const o=i[a];if(!o.active)continue;const c=t.x-o.x,l=t.z-o.z,h=o.t.len*.5+6;if(c*c+l*l>h*h)continue;const u=Math.sin(o.yaw),d=Math.cos(o.yaw),f=Math.abs(o.vF),p=c*u+l*d,x=c*d-l*u;if(s&&f>6&&p>-1&&p<5+f*.5&&Math.abs(x)<3){const g=x>=0?1:-1;t.fx=d*g,t.fz=-u*g,t.state=2,t.panicT=2.5}if(f>3.5&&!o.wreck&&Math.abs(p)<o.t.len*.5+.5&&Math.abs(x)<o.t.wid*.5+.55&&Math.abs(o.y-t.y)<1.5){const g=o===n.playerVeh;n.particles.burst(_e.Blood,6,t.x,t.y+1,t.z,3,3,.6,.22,.12,11538480),t.hp=0,this.kill(t,g),g&&n.shake(.25);break}}}maintain(){const t=this.game,e=t.city;let n=0;for(let s=0;s<this.list.length;s++){const a=this.list[s];if(!a.active)continue;const o=(a.x-t.px)**2+(a.z-t.pz)**2;a.kind===0&&a.state!==3?(n++,o>140*140&&(a.active=!1)):a.kind===1&&t.police.stars===0&&o>70*70&&(a.active=!1)}const i=Math.round(56*t.density);for(let s=0;s<3&&n<i;s++){const a=Math.floor(Math.random()*e.pedNodeCount);if(!e.pedOk[a])continue;const o=Math.hypot(e.pedX[a]-t.px,e.pedZ[a]-t.pz);o<32||o>120||this.spawnCivilian(a)&&n++}}populate(){const t=this.game,e=t.city;let n=0;for(let i=0;i<400&&n<Math.round(52*t.density);i++){const s=Math.floor(Math.random()*e.pedNodeCount);e.pedOk[s]&&(Math.hypot(e.pedX[s]-t.px,e.pedZ[s]-t.pz)<14||this.spawnCivilian(s)&&n++)}}render(t,e){const n=this.game,i=n.missions.contacts;for(let s=0;s<i.length;s++){const a=i[s];if(Math.abs(a.hub.x-n.px)>90||Math.abs(a.hub.z-n.pz)>90)continue;const o=Math.atan2(n.px-a.hub.x,n.pz-a.hub.z),c=Math.hypot(n.px-a.hub.x,n.pz-a.hub.z)<7,l=c?Math.sin(o):0,h=c?Math.cos(o):a.faceZ,u=n.city.groundY(a.hub.x,a.hub.z);to(t,e,e.humanBase(a.variant),a.hub.x,u,a.hub.z,l,h,!1,0),n.shadows.add(a.hub.x,u+.04,a.hub.z,.8,.8,1.9,0)}for(let s=0;s<this.list.length;s++){const a=this.list[s];if(!a.active)continue;const o=a.kind===1?e.copBase(a.variant%Um):e.humanBase(a.variant);if(a.state===3){t.add(e.frames[o+Dm],a.x,a.y+.05,a.z,1,!1);continue}to(t,e,o,a.x,a.y,a.z,a.dx,a.dz,a.moving,Math.floor(a.anim)),n.shadows.add(a.x,a.y+.04,a.z,.8,.8,1.9,0)}}}const Ze=96;class Eg{constructor(t){_(this,"mesh");_(this,"x",new Float32Array(Ze));_(this,"y",new Float32Array(Ze));_(this,"z",new Float32Array(Ze));_(this,"dx",new Float32Array(Ze));_(this,"dz",new Float32Array(Ze));_(this,"spd",new Float32Array(Ze));_(this,"life",new Float32Array(Ze));_(this,"dmg",new Float32Array(Ze));_(this,"owner",new Uint8Array(Ze));_(this,"rocket",new Uint8Array(Ze));_(this,"col");_(this,"tmpM",new pe);_(this,"qy",new oi);_(this,"ax",new B(0,1,0));_(this,"pos",new B);_(this,"scl",new B);this.game=t;const e=new os;e.box(-.07,-.07,-.5,.07,.07,.5,16777215,16777215,{emit:1,paint:1}),this.mesh=new Un(e.build(),Ar(!1),Ze),this.col=new Float32Array(Ze*3),this.mesh.instanceColor=new an(this.col,3),this.mesh.frustumCulled=!1,this.mesh.count=0,this.mesh.instanceMatrix.setUsage(Xe)}fire(t,e,n,i,s,a,o,c,l=!1){let h=-1;for(let u=0;u<Ze;u++)if(this.life[u]<=0){h=u;break}h<0||(this.x[h]=e,this.y[h]=n,this.z[h]=i,this.dx[h]=s,this.dz[h]=a,this.spd[h]=o,this.life[h]=l?2.2:1.1,this.dmg[h]=c,this.owner[h]=t,this.rocket[h]=l?1:0)}update(t){const e=this.game;let n=0;for(let i=0;i<Ze;i++){if(this.life[i]<=0)continue;this.life[i]-=t;const s=Math.max(1,Math.ceil(this.spd[i]*t/.9)),a=t/s;let o=!1;for(let h=0;h<s&&!o;h++)this.x[i]+=this.dx[i]*this.spd[i]*a,this.z[i]+=this.dz[i]*this.spd[i]*a,o=this.hit(i);if(this.rocket[i]&&!o&&(e.particles.spawn(_e.Smoke,this.x[i],this.y[i],this.z[i],0,.5,0,.5,.3,.8,9078944),e.particles.spawn(_e.Fire,this.x[i],this.y[i],this.z[i],0,0,0,.18,.3,.1,16760896)),o||this.life[i]<=0){this.life[i]=0;continue}this.qy.setFromAxisAngle(this.ax,Math.atan2(this.dx[i],this.dz[i])),this.pos.set(this.x[i],this.y[i],this.z[i]);const c=this.rocket[i]?2.4:1;this.scl.set(this.rocket[i]?2.4:1,this.rocket[i]?2.4:1,c*(this.rocket[i]?1.6:1.5)),this.tmpM.compose(this.pos,this.qy,this.scl),this.tmpM.toArray(this.mesh.instanceMatrix.array,n*16);const l=this.rocket[i]===1;this.col[n*3]=1,this.col[n*3+1]=l||this.owner[i]===1?.6:.95,this.col[n*3+2]=l?.2:this.owner[i]===1?.4:.5,n++}this.mesh.count=n,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}hit(t){const e=this.game,n=this.x[t],i=this.z[t],s=this.y[t],a=this.rocket[t]===1;if(e.city.solidAt(n,i,s+.3))return e.particles.burst(_e.Spark,4,n,s,i,3,2,.25,.22,.04,16769162),a&&e.explosion(n-this.dx[t]*.6,i-this.dz[t]*.6,6,!0),!0;if(this.owner[t]===0){const c=e.peds.list;for(let l=0;l<c.length;l++){const h=c[l];if(!h.active||h.state===Ts.Dead)continue;const u=h.x-n,d=h.z-i;if(u*u+d*d<.5)return a?e.explosion(n,i,6,!0):e.peds.hurt(h,this.dmg[t],!0,n-this.dx[t],i-this.dz[t]),!0}}else if(e.player.onFoot&&!e.player.dead){const c=e.px-n,l=e.pz-i;if(c*c+l*l<.55)return e.hurtPlayer(this.dmg[t]),!0}const o=e.vehicles.list;for(let c=0;c<o.length;c++){const l=o[c];if(!l.active)continue;const h=n-l.x,u=i-l.z,d=l.t.len*.5+.3;if(h*h+u*u>d*d)continue;const f=Math.sin(l.yaw),p=Math.cos(l.yaw),x=h*f+u*p,g=h*p-u*f;if(Math.abs(x)<l.t.len*.5&&Math.abs(g)<l.t.wid*.5+.1&&s-l.y<1.9){if(l===e.playerVeh&&this.owner[t]===0)continue;return e.particles.burst(_e.Spark,3,n,s,i,3,2,.2,.2,.04,16769162),a?e.explosion(n,i,6,!0):(e.vehicles.damage(l,this.dmg[t]*.55,this.owner[t]===0),l===e.playerVeh&&this.owner[t]===1&&e.hurtPlayer(this.dmg[t]*.4),this.owner[t]===0&&l.drv===1&&(l.panic=4)),!0}}return!1}}const Be=class Be{constructor(){_(this,"hour",8);_(this,"secPerHour",14);_(this,"night",0);_(this,"elev",1)}update(t){this.hour=(this.hour+t/this.secPerHour)%24,this.apply()}skip(t){this.hour=(this.hour+t)%24,this.apply()}apply(){const t=(this.hour-6)/24*Math.PI*2,e=Math.sin(t);this.elev=e;const n=sr(-.1,.32,e),i=(1-sr(.06,.5,e))*sr(-.25,.04,e);this.night=1-sr(-.14,.16,e);const s=sn.uSunCol.value,a=sn.uShadowCol.value;for(let C=0;C<3;C++){let L=Be.NIGHT_SUN[C]+(Be.DAY_SUN[C]-Be.NIGHT_SUN[C])*n,I=Be.NIGHT_SHADOW[C]+(Be.DAY_SHADOW[C]-Be.NIGHT_SHADOW[C])*n;L+=(Be.GOLD_SUN[C]-L)*i*.85,I+=(Be.GOLD_SHADOW[C]-I)*i*.8,C===0?(s.x=L,a.x=I):C===1?(s.y=L,a.y=I):(s.z=L,a.z=I)}sn.uGlow.value=this.night;const o=(this.hour-6)/12*Math.PI,c=Math.max(.12,e)*.95+.05,l=Math.cos(o),h=-.45,u=Math.hypot(l,h),d=l/u*Math.sqrt(Math.max(.01,1-c*c)),f=h/u*Math.sqrt(Math.max(.01,1-c*c)),p=-.35,x=.78,g=.52,m=n,M=p+(d-p)*m,S=x+(c-x)*m,v=g+(f-g)*m,R=Math.hypot(M,S,v);sn.uSunDir.value.set(M/R,S/R,v/R),sn.uShadowAlpha.value=.1+.34*n}shear(t){const e=sn.uSunDir.value,n=Math.max(.22,e.y);t.x=se(-e.x/n,-2.6,2.6),t.z=se(-e.z/n,-2.6,2.6)}clock(){const t=Math.floor(this.hour),e=Math.floor((this.hour-t)*60);return`${t.toString().padStart(2,"0")}:${e.toString().padStart(2,"0")}`}};_(Be,"DAY_SUN",[1.08,1.04,.9]),_(Be,"DAY_SHADOW",[.5,.45,.8]),_(Be,"GOLD_SUN",[1.26,.72,.6]),_(Be,"GOLD_SHADOW",[.55,.34,.7]),_(Be,"NIGHT_SUN",[.3,.36,.64]),_(Be,"NIGHT_SHADOW",[.15,.12,.32]);let eo=Be;const no=[1,-1,0,0],io=[0,0,1,-1];function yr(r,t,e=!1){let n=-1,i=1e12;for(let s=0;s<ct;s++)for(let a=0;a<ct;a++){if(e?Es(a,s)<3:!ws(a,s))continue;const o=(a*D-r)**2+(s*D-t)**2;o<i&&(i=o,n=s*ct+a)}return n}function wg(r,t){const e=yr(r,t),n=e%ct,i=e/ct|0;for(let s=0;s<4;s++){if(!Re(n,i,n+no[s],i+io[s]))continue;const a=no[s],o=io[s];return{x:n*D+a*17-o*yn,z:i*D+o*17+a*yn,yaw:Math.atan2(a,o)}}return{x:n*D,z:i*D,yaw:0}}class Tg{constructor(){_(this,"pts",[]);_(this,"from",-2);_(this,"to",-2);_(this,"prev",new Int16Array(ct*ct));_(this,"queue",new Int16Array(ct*ct));_(this,"length",0)}clear(){this.pts.length=0,this.from=this.to=-2,this.length=0}update(t,e,n,i){const s=yr(t,e),a=yr(n,i);if(s<0||a<0){this.clear();return}(s!==this.from||a!==this.to)&&(this.from=s,this.to=a,this.solve(s,a));const o=this.pts;o.length>=4&&(o[0]=t,o[1]=e,o[o.length-2]=n,o[o.length-1]=i)}solve(t,e){const n=this.prev;n.fill(-2),n[t]=-1;let i=0,s=0;for(this.queue[s++]=t;i<s&&n[e]===-2;){const c=this.queue[i++],l=c%ct,h=c/ct|0;for(let u=0;u<4;u++){const d=l+no[u],f=h+io[u];if(!Re(l,h,d,f))continue;const p=f*ct+d;n[p]===-2&&(n[p]=c,this.queue[s++]=p)}}const a=[0,0];if(n[e]!==-2){const c=[];for(let l=e;l!==-1;l=n[l])c.push(l);for(let l=c.length-1;l>=0;l--)a.push(c[l]%ct*D,(c[l]/ct|0)*D)}else a.push(t%ct*D,(t/ct|0)*D);a.push(0,0),this.pts=a;let o=0;for(let c=4;c<a.length-2;c+=2)o+=Math.hypot(a[c]-a[c-2],a[c+1]-a[c-1]);this.length=o}}const Ag=16723827,Cg=15921910,zc=3123306,qt=(r,t)=>{const e=yr(r*D,t*D,!0);return{x:e%ct*D,z:(e/ct|0)*D}};class Rg{constructor(t){_(this,"contacts",[]);_(this,"list",[]);_(this,"done",new Set);_(this,"blips",[]);_(this,"nBlips",0);_(this,"pool",[]);_(this,"cur",null);_(this,"step",0);_(this,"timer",0);_(this,"timed",!1);_(this,"surv",0);_(this,"car",null);_(this,"targets",[]);_(this,"lockT",0);_(this,"sprayT",0);_(this,"sprayCool",0);_(this,"stepT",0);_(this,"waypoint",null);_(this,"talk",null);_(this,"near",-1);_(this,"objective",null);_(this,"contactMet",new Set);_(this,"blipCount",0);this.game=t;const e=t.city,n=(c,l,h,u,d,f,p)=>{const x=e.doors[c]??{x:e.spawn.x,z:e.spawn.z,faceZ:1};this.contacts.push({name:l,color:u,tag:c,title:h,hub:{x:x.x,z:x.z},faceZ:x.faceZ,variant:d,greet:f,idle:p})};n("pizza","Brian","Brian's Pizza",16767050,2,"Hey, you must be the new kid. Brian. This is my place. Best slice in the Keys, and the best cover for a little side work.","Nothing right now. Grab a slice, come back later."),n("diner","Dot","Dot's Diner",16742986,3,"Sit down, hon. Brian says you can drive. People owe me and I pay in cash, not pie.","Kitchen's quiet. Come back when you've done something for Brian."),n("marina","Mike","Harbour Office",5236991,4,"You're the one Dot talks about. I run the harbour. Boats, crates, no questions. That's how it works.","Nothing floating my way yet. Dot's the one to impress."),n("garage","Jimmy","Jimmy's Stunt Garage",10124031,5,"Hey! Finally, someone who's not scared of the ramp. Wanna fly?","Come back with a clean landing and I will have more."),n("lot","Vince","Vince's Auto",16732013,6,"I do not deal with just anyone. Brian says you're solid. Prove it.","Not yet. Do some real work for Brian first."),n("realty","Rosa","Rosa Realty",8257434,7,"Darling! Keys, listings, a little muscle when the squatters get comfortable. Interested?","Nothing on the market for you today."),n("taxi","Dispatch","Keys Cab Co.",16777215,8,"Keys Cab dispatch. You drive, we pay. Simple. Take a shift?","Shift board is empty. Check back soon.");for(let c=0;c<16;c++)this.pool.push({x:0,z:0,color:0,hub:!1});const i=this.list,s=c=>void i.push(c),a=e.stunt,o={x:(a.landX0+a.landX1)/2,z:(a.landZ0+a.landZ1)/2};e.spray.x,e.spray.z,s({id:1,who:0,title:"Pizza Rush",blurb:"Deliver a hot pie across town.",req:[],reward:400,intro:"Welcome to the Keys. Hot pizza, cold customers. Take the sedan and floor it.",outro:"Not bad, kid. Tips are good down here.",steps:[{k:"enter",text:"Get in the sedan",veh:Pt.Sedan,spawn:!0},{k:"goto",text:"Deliver the pizza to the green beacon",loc:qt(10,3),r:7,car:!0,t:-1}]}),s({id:2,who:0,title:"Cold Delivery",blurb:"Two stops, one van, no time.",req:[1],reward:600,intro:"Dot needs a van load of fish run across town. Two stops. Try not to dent it.",outro:"Smells awful. Pays great.",keepHp:.35,steps:[{k:"enter",text:"Get in the van",veh:Pt.Van,spawn:!0},{k:"goto",text:"Collect the crates at the diner",loc:qt(6,4),r:7,car:!0,t:-1},{k:"goto",text:"Drop them at the trailer park",loc:qt(3,5),r:7,car:!0,t:-1}]}),s({id:3,who:0,title:"Pink Slip",blurb:"A pink sports car owes Brian money.",req:[2],reward:800,intro:"Pink sports car. Owes me money. Wreck it and the debt is settled.",outro:"Ha! Vince is going to love you.",steps:[{k:"wreck",text:"Wreck the pink sports car",targets:[{type:Pt.Sport,color:Ag}],t:100}]}),s({id:4,who:1,title:"Order Up",blurb:"Supply run to the marina and back.",req:[1],reward:500,intro:"Brian says you can drive. Take my pickup down to Mike at the marina, then bring the ice back.",outro:"Ice is cold, tip is hot. Keep it up.",steps:[{k:"enter",text:"Get in Dot's pickup",veh:Pt.Pickup,spawn:!0},{k:"goto",text:"Take the supplies to the marina",loc:qt(7,2),r:7,car:!0,t:-1},{k:"goto",text:"Bring the ice back to the diner",loc:qt(6,4),r:7,car:!0,t:-1}]}),s({id:5,who:1,title:"Health Inspector",blurb:"An inspector is about to shut Dot down.",req:[4],reward:650,intro:"A white sedan, county plates. Inspector. If he reaches the main road I am done. Take him out.",outro:"Nobody saw anything. Right?",steps:[{k:"wreck",text:"Wreck the inspector's white sedan",targets:[{type:Pt.Sedan,color:Cg}],t:95}]}),s({id:6,who:1,title:"Protection Racket",blurb:"Rival delivery vans are stealing customers.",req:[5],reward:900,intro:"Two green vans from Gus Burgers keep taking my customers. Send them a message.",outro:"Gus Burgers is out of the van business.",steps:[{k:"wreck",text:"Wreck both green Gus Burgers vans",targets:[{type:Pt.Van,color:zc},{type:Pt.Van,color:zc}],t:140}]}),s({id:7,who:2,title:"Boat Parts",blurb:"Pick up parts at the trailer park.",req:[4],reward:700,intro:"Dot says you are solid. I need engine parts from the trailer park. Do not ask what they were for.",outro:"Good. The boat floats. For now.",keepHp:.3,steps:[{k:"enter",text:"Get in the pickup",veh:Pt.Pickup,spawn:!0},{k:"goto",text:"Collect the parts at the trailer park",loc:qt(3,5),r:7,car:!0,t:-1},{k:"goto",text:"Deliver them to the marina",loc:qt(7,2),r:7,car:!0,t:-1}]}),s({id:8,who:2,title:"Night Shipment",blurb:"Hot cargo, cops on your tail.",req:[7],reward:1e3,intro:"This crate is hot. Cops will show up. Run it to the south marina and do not stop.",outro:"Never seen you. Never will.",keepHp:.2,steps:[{k:"enter",text:"Get in the pickup",veh:Pt.Pickup,spawn:!0},{k:"stars",text:"Grab the crate",n:2},{k:"goto",text:"Run the crate to the south marina",loc:qt(10,8),r:8,car:!0,t:-1}]}),s({id:9,who:2,title:"Dock Dash",blurb:"Checkpoint time trial around the harbour.",req:[7],reward:900,intro:"Ten grand rides on a race I cannot lose. Show me your lap through the harbour checkpoints.",outro:"Fast. Very fast. I like that.",steps:[{k:"enter",text:"Get in the sport car",veh:Pt.Sport,spawn:!0},{k:"goto",text:"Checkpoint 1",loc:qt(6,2),r:8,car:!0,t:30},{k:"goto",text:"Checkpoint 2",loc:qt(8,2),r:8,car:!0,t:22},{k:"goto",text:"Checkpoint 3",loc:qt(8,4),r:8,car:!0,t:22},{k:"goto",text:"Checkpoint 4",loc:qt(6,4),r:8,car:!0,t:22},{k:"goto",text:"Finish at the marina",loc:qt(7,2),r:8,car:!0,t:30}]}),s({id:10,who:2,title:"Sink the Competition",blurb:"Three rival crews, three wrecks.",req:[8,9],reward:1300,intro:"A taxi, a pickup and a van, all rival crews. Wreck every one before they warn the others.",outro:"The harbour is mine. Thank you.",steps:[{k:"wreck",text:"Wreck all three rival vehicles",targets:[{type:Pt.Taxi,color:16765498},{type:Pt.Pickup,color:3832536},{type:Pt.Van,color:9063120}],t:200}]}),s({id:11,who:3,title:"Big Air",blurb:"Hit the ramp, stick the landing.",req:[],reward:650,intro:"You see that ramp? Take the sport car and clear the gap. Hit it fast.",outro:"Sweet air! Do it again, but higher.",steps:[{k:"enter",text:"Get in the sport car",veh:Pt.Sport,spawn:!0},{k:"jump",text:"Jump the gap and land on the green pad",loc:o,air:.4,t:110}]}),s({id:12,who:3,title:"Double Down",blurb:"A longer flight this time.",req:[11],reward:900,intro:"Easy mode is over. I want a full second of air. Hit it faster.",outro:"That is the one for the highlight reel.",steps:[{k:"enter",text:"Get in the sport car",veh:Pt.Sport,spawn:!0},{k:"jump",text:"Land after at least one second of air",loc:o,air:.95,t:150}]}),s({id:13,who:3,title:"Beach Run",blurb:"Time trial along the north shore road.",req:[11],reward:1e3,intro:"North shore road, end to end. Beat the clock in the sport car. Tourists will be in the way.",outro:"You are the fastest thing on this coast.",steps:[{k:"enter",text:"Get in the sport car",veh:Pt.Sport,spawn:!0},{k:"goto",text:"Race to the north road",loc:qt(3,1),r:9,car:!0,t:-1},{k:"goto",text:"Run east along the beach",loc:qt(5,1),r:9,car:!0,t:20},{k:"goto",text:"Keep going",loc:qt(8,2),r:9,car:!0,t:20},{k:"goto",text:"Finish at the corner",loc:qt(10,2),r:9,car:!0,t:18}]}),s({id:14,who:4,title:"Hot Wheels",blurb:"Steal a sports car for Vince.",req:[3],reward:800,intro:"Brian vouches for you. Good. There is a sport car out by the stunt yard. Borrow it for me.",outro:"Clean work. The buyer is happy.",steps:[{k:"enter",text:"Steal the sport car by the stunt yard",veh:Pt.Sport,spawn:!0,at:{x:e.doors.garage?.x??0,z:e.doors.garage?.z??0}},{k:"stars",text:"Cops noticed",n:1},{k:"goto",text:"Bring it to Vince's lot",loc:qt(5,6),r:8,car:!0,t:-1}]}),s({id:15,who:4,title:"Chop Shop",blurb:"Deliver an undamaged car.",req:[14],reward:900,intro:"Buyers pay for clean metal. Bring me this sedan, and do not scratch it.",outro:"Not a scratch. You have a future.",keepHp:.7,steps:[{k:"enter",text:"Get in the sedan",veh:Pt.Sedan,spawn:!0},{k:"goto",text:"Deliver the sedan to the south side garage",loc:qt(8,7),r:8,car:!0,t:-1}]}),s({id:16,who:4,title:"Clean Getaway",blurb:"Lose a three star chase.",req:[14],reward:1100,intro:"I need to see you can shake a tail. Three stars. Lose them. Pay n Spray is your friend.",outro:"I owe you a drink.",steps:[{k:"enter",text:"Get in the sport car",veh:Pt.Sport,spawn:!0},{k:"stars",text:"Make some noise",n:3},{k:"evade",text:"Lose the cops, or hit the respray shop"}]}),s({id:17,who:4,title:"Gas Station Job",blurb:"Rob the station, flee to the marina.",req:[15,16],reward:1800,intro:"Easy cash at the gas station. Get in, take it, run for the south marina.",outro:"That was loud. That was beautiful.",keepHp:.15,steps:[{k:"enter",text:"Get in the pickup",veh:Pt.Pickup,spawn:!0},{k:"goto",text:"Pull up at the gas station",loc:qt(10,5),r:8,car:!0,t:-1},{k:"stars",text:"Hold the place up",n:4},{k:"goto",text:"Run for the south marina",loc:qt(10,8),r:8,car:!0,t:-1}]}),s({id:18,who:4,title:"Final Score",blurb:"The big one. Needs everybody.",req:[17,10,6,13],reward:5e3,intro:"Dot, Mike and Jimmy all vouch for you. Downtown bank, five stars, then the marina. Everything we built is for this.",outro:"That is it. You are the Keys now. Kingpin.",keepHp:.1,steps:[{k:"enter",text:"Get in the van",veh:Pt.Van,spawn:!0},{k:"goto",text:"Drive to the downtown bank",loc:qt(7,3),r:8,car:!0,t:-1},{k:"stars",text:"Crack the vault",n:5},{k:"survive",text:"Hold out until the getaway boat arrives",n:20},{k:"goto",text:"Make for the south marina",loc:qt(10,8),r:8,car:!0,t:-1}]}),s({id:19,who:5,title:"Open House",blurb:"Deliver keys to three houses.",req:[],reward:600,intro:"I sell houses, you drive. Three sets of keys, three open houses. Be quick.",outro:"Sold, sold, and sold!",steps:[{k:"enter",text:"Get in the sedan",veh:Pt.Sedan,spawn:!0},{k:"goto",text:"Keys for the west bungalow",loc:qt(4,3),r:8,car:!0,t:-1},{k:"goto",text:"Keys for the east villa",loc:qt(9,7),r:8,car:!0,t:-1},{k:"goto",text:"Keys for the beach house",loc:qt(10,7),r:8,car:!0,t:-1}]}),s({id:20,who:5,title:"Squatters",blurb:"Clear two pickups out of a listing.",req:[19],reward:900,intro:"Squatters in my listings, running a pickup each. Wreck them so they leave.",outro:"Property values are up already.",steps:[{k:"wreck",text:"Wreck both squatter pickups",targets:[{type:Pt.Pickup,color:9067066},{type:Pt.Pickup,color:6978186}],t:150}]}),s({id:21,who:6,title:"Taxi Fare",blurb:"Pick up and drop off a passenger.",req:[],reward:600,intro:"Taxi 14 is yours tonight. Pick up on the west side, drop at the east end.",outro:"Five stars from the passenger.",steps:[{k:"enter",text:"Get in the taxi",veh:Pt.Taxi,spawn:!0},{k:"goto",text:"Pick up the passenger",loc:qt(3,5),r:8,car:!0,t:-1},{k:"goto",text:"Drop the passenger at the east end",loc:qt(10,3),r:8,car:!0,t:-1}]}),s({id:22,who:6,title:"Garbage Day",blurb:"Make the three-stop route.",req:[21],reward:700,intro:"You did taxis fine. Bin lorry now. Three stops.",outro:"It smells but it pays.",steps:[{k:"enter",text:"Get in the garbage truck",veh:Pt.Garbage,spawn:!0},{k:"goto",text:"Stop 1 on the trailer street",loc:qt(3,6),r:8,car:!0,t:-1},{k:"goto",text:"Stop 2 downtown",loc:qt(7,4),r:8,car:!0,t:-1},{k:"goto",text:"Stop 3 by the beach",loc:qt(10,7),r:8,car:!0,t:-1}]}),s({id:23,who:6,title:"Bus Route",blurb:"Hit every stop on the loop.",req:[22],reward:900,intro:"Last job on the list. City bus, five stops, mind the passengers.",outro:"Dispatch employee of the month.",steps:[{k:"enter",text:"Get in the bus",veh:Pt.Bus,spawn:!0},{k:"goto",text:"Stop 1",loc:qt(7,6),r:8,car:!0,t:-1},{k:"goto",text:"Stop 2",loc:qt(5,7),r:8,car:!0,t:-1},{k:"goto",text:"Stop 3",loc:qt(3,7),r:8,car:!0,t:-1},{k:"goto",text:"Stop 4",loc:qt(3,5),r:8,car:!0,t:-1},{k:"goto",text:"Back to the depot",loc:qt(9,5),r:8,car:!0,t:-1}]});try{const c=localStorage.getItem("retro2d.done");if(c)for(const l of JSON.parse(c))this.done.add(l)}catch{}}status(t){if(this.done.has(t.id))return 2;for(const e of t.req)if(!this.done.has(e))return 0;return 1}nextFor(t){for(const e of this.list)if(e.who===t&&this.status(e)===1)return e;return null}get active(){return this.cur?this.cur.id:-1}reqText(t){const e=t.req.filter(n=>!this.done.has(n)).map(n=>this.list.find(i=>i.id===n).title);return e.length?"Needs: "+e.join(", "):""}reset(){this.cur&&(this.game.toast("MISSION FAILED"),this.finish())}finish(){for(const t of this.targets)t.isTarget=!1;this.targets.length=0,this.cur=null,this.car=null,this.timed=!1,this.lockT=6}fail(t){this.game.toast(`MISSION FAILED - ${t}`),this.finish()}pass(){const t=this.game,e=this.cur,n=!this.done.has(e.id);this.done.add(e.id);try{localStorage.setItem("retro2d.done",JSON.stringify([...this.done]))}catch{}const i=n?e.reward:Math.floor(e.reward*.5);t.addCash(i),t.player.refillAmmo(),t.toast(`MISSION PASSED  +$${i}`),t.say(this.contacts[e.who].name,e.outro),this.finish(),this.lockT=4,this.done.size===this.list.length&&setTimeout(()=>t.toast("100% - KING OF THE KEYS!"),3500)}startTalk(){const t=this.near;if(t<0||this.cur||this.talk)return!1;const e=this.contacts[t],n=this.nextFor(t),i=!this.contactMet.has(t);this.contactMet.add(t);const s=[];return n?(i&&s.push(e.greet),s.push(n.intro),s.push(`${n.title}: ${n.blurb} Pays $${n.reward}. Take it?  [E] Accept   [Esc] Not now`),this.talk={ci:t,lines:s,idx:0,offer:n}):(s.push(i?e.greet:e.idle),i&&s.push(e.idle),this.talk={ci:t,lines:s,idx:0,offer:null}),this.showTalk(),!0}showTalk(){const t=this.talk;this.game.hud.say(this.contacts[t.ci].name,t.lines[t.idx],9999)}advanceTalk(){const t=this.talk;if(t){if(t.idx<t.lines.length-1){t.idx++,this.showTalk();return}this.talk=null,this.game.hud.hideSay(),t.offer&&this.begin(t.offer)}}cancelTalk(){this.talk&&(this.talk=null,this.game.hud.hideSay())}begin(t){this.cur=t,this.step=-1,this.car=null,this.game.toast(t.title.toUpperCase()),this.nextStep()}nextStep(){const t=this.game,e=this.cur;if(this.step++,this.stepT=0,this.targets.length=0,this.step>=e.steps.length){this.pass();return}const n=e.steps[this.step];if(this.timed=!1,n.k==="enter"&&n.spawn){const i=this.contacts[e.who],s=wg(n.at?n.at.x:i.hub.x,n.at?n.at.z:i.hub.z),a=t.vehicles.spawn(n.veh??Pt.Sedan,s.x,s.z,s.yaw);a&&(a.hp=a.maxHp,this.car=a,a.isTarget=!1)}if(n.k==="goto")if(n.t===-1){const i=Math.hypot(n.loc.x-t.px,n.loc.z-t.pz);this.timer=i/11+22,this.timed=!0}else n.t&&n.t>0&&(this.timer=n.t,this.timed=!0);else if(n.k==="wreck"){let i=!1;for(const s of n.targets){const a=t.vehicles.spawnTraffic(55,150,!1,s.type);a&&(i=!0,a.isTarget=!0,a.cr=(s.color>>16&255)/255,a.cg=(s.color>>8&255)/255,a.cb=(s.color&255)/255,a.hp=a.maxHp=150,a.cruise=22,this.targets.push(a))}if(!i){this.fail("no target found");return}this.timer=n.t??120,this.timed=!0}else if(n.k==="jump")this.timer=n.t??120,this.timed=!0;else if(n.k==="stars"){const i=n.n??1;t.police.heat<i-.2&&t.police.crime(i-.2-t.police.heat,t.px,t.pz)}else n.k==="evade"||n.k==="survive"&&(this.surv=n.n??15)}onLanded(t){const e=this.cur;if(!e||t!==this.game.playerVeh)return;const n=e.steps[this.step];if(n.k!=="jump")return;const i=this.game.city.stunt;t.lastAir>=(n.air??.4)&&t.x>i.landX0&&t.x<i.landX1&&t.z>i.landZ0&&t.z<i.landZ1?this.nextStep():t.lastAir>.3&&this.game.toast(t.lastAir<(n.air??.4)?"MORE AIR!":"MISSED THE PAD")}update(t){const e=this.game;if(this.lockT>0&&(this.lockT-=t),this.sprayCool>0&&(this.sprayCool-=t),this.updateSpray(t),this.waypoint&&Math.hypot(this.waypoint.x-this.game.px,this.waypoint.z-this.game.pz)<9&&(this.waypoint=null),e.player.dead){this.updateBlips();return}const n=e.px,i=e.pz,s=!e.player.onFoot&&!!e.playerVeh;if(this.near=-1,!this.cur){if(!s&&!this.talk)for(let c=0;c<this.contacts.length;c++){const l=this.contacts[c];Math.hypot(l.hub.x-n,l.hub.z-i)<3.4&&(this.near=c)}this.updateBlips();return}const a=this.cur,o=a.steps[this.step];if(this.stepT+=t,this.timed&&(this.timer-=t,this.timer<=0)){this.fail("out of time"),this.updateBlips();return}if(this.car&&(this.car.wreck||!this.car.active)&&o.k!=="wreck"&&o.k!=="enter"){this.fail(this.car.wreck?"vehicle destroyed":"vehicle lost"),this.updateBlips();return}if(a.keepHp&&this.car&&this.step>0&&this.car.hp<this.car.maxHp*a.keepHp){this.fail("vehicle too damaged"),this.updateBlips();return}switch(o.k){case"enter":{if(s){const c=e.playerVeh;(o.veh===void 0||o.veh<0||c.type===o.veh||c===this.car)&&(this.car=c,this.nextStep())}break}case"goto":{(!o.car||s&&e.playerVeh===this.car)&&Math.hypot(o.loc.x-n,o.loc.z-i)<(o.r??5)&&this.nextStep();break}case"wreck":{let c=0;for(const l of this.targets)if(!l.wreck&&(c++,!l.active||Math.hypot(l.x-n,l.z-i)>260)){this.fail("target got away"),this.updateBlips();return}c===0&&(e.police.crime(.5,n,i),this.nextStep());break}case"stars":this.stepT>1.2&&this.nextStep();break;case"evade":e.police.stars===0&&this.nextStep();break;case"survive":{this.surv-=t,e.police.heat<3.5&&this.stepT>2&&e.police.crime(.3,n,i),this.surv<=0&&this.nextStep();break}}this.updateBlips()}updateSpray(t){const e=this.game,n=e.city.spray;if(Math.hypot(n.x-e.px,n.z-e.pz)<4.5&&!e.player.onFoot&&e.playerVeh&&this.sprayCool<=0){if(this.sprayT+=t,this.sprayT>1.3)if(this.sprayT=0,e.cash<80)e.toast("NEED $80 FOR A RESPRAY"),this.sprayCool=4;else{e.addCash(-80);const s=e.playerVeh,a=[14173498,3832536,15263984,2763320,3123306,14725168,9063120],o=a[Math.floor(Math.random()*a.length)];s.cr=(o>>16&255)/255,s.cg=(o>>8&255)/255,s.cb=(o&255)/255,s.hp=s.maxHp,s.burning=!1,e.police.reset(),e.toast("FRESH PAINT - HEAT CLEARED"),this.sprayCool=8}}else this.sprayT=0}objKey(){return this.cur?this.cur.id*1e5+this.step*1e3+(this.timed?Math.max(0,Math.ceil(this.timer)):0)+(this.cur.steps[this.step]?.k==="survive"?Math.ceil(this.surv):0):-1}objectiveText(){const t=this.cur;if(!t)return"";const e=t.steps[this.step];if(!e)return"";let n=`<em>${t.title.toUpperCase()}</em> ${e.text}`;return t.steps.length>1&&(n+=` (${this.step+1}/${t.steps.length})`),e.k==="survive"?n+=` · ${Math.max(0,Math.ceil(this.surv))}s`:this.timed&&(n+=` · ${Math.max(0,Math.ceil(this.timer))}s`),n}addBlip(t,e,n,i){if(this.nBlips>=this.pool.length)return;const s=this.pool[this.nBlips++];s.x=t,s.z=e,s.color=n,s.hub=i}updateBlips(){this.nBlips=0,this.objective=null;const t=this.cur;if(t){const n=t.steps[this.step];if(n){if(n.k==="goto")this.addBlip(n.loc.x,n.loc.z,8257434,!1),this.objective=n.loc;else if(n.k==="enter"&&this.car&&!this.car.wreck)this.addBlip(this.car.x,this.car.z,16767050,!1),this.objective=this.car;else if(n.k==="wreck")for(const i of this.targets)i.wreck||!i.active||(this.addBlip(i.x,i.z,16732013,!1),this.objective||(this.objective=i));else if(n.k==="jump"){const i=this.game.city.stunt;this.addBlip(i.launchX,i.launchZ,5236991,!1),this.objective={x:i.launchX,z:i.launchZ},this.addBlip((i.landX0+i.landX1)/2,(i.landZ0+i.landZ1)/2,8257434,!1)}}}else for(let n=0;n<this.contacts.length;n++)this.nextFor(n)&&this.addBlip(this.contacts[n].hub.x,this.contacts[n].hub.z,this.contacts[n].color,!0);const e=this.game.city.spray;this.addBlip(e.x,e.z,16732072,!0),this.waypoint&&this.addBlip(this.waypoint.x,this.waypoint.z,16777215,!1),this.blipCount=this.nBlips}fillBeams(t){const e=this.game;for(let n=0;n<this.nBlips;n++){const i=this.pool[n];if(i===void 0)continue;const s=Math.sin(t*4)*.15;e.beams.add(i.x,.3,i.z,1.6+s,i.hub?14:17,i.color),e.glow.add(i.x,.32,i.z,5,5,0,(i.color>>16&255)/700,(i.color>>8&255)/700,(i.color&255)/700)}if(this.cur&&this.cur.steps[this.step]?.k==="wreck")for(const i of this.targets)i.active&&!i.wreck&&e.beams.add(i.x,i.y,i.z,1.2,14,16732013)}getBlip(t){return this.pool[t]}setWaypoint(t,e){this.waypoint={x:t,z:e}}clearWaypoint(){this.waypoint=null}}const Pg=[0,1,2,3,4,6],Lg=[0,1,2,3,4,6];class Dg{constructor(t){_(this,"heat",0);_(this,"stars",0);_(this,"lastX",0);_(this,"lastZ",0);_(this,"hiddenT",0);_(this,"searching",!1);_(this,"spawnT",0);_(this,"sightT",0);_(this,"sightedFlag",!1);this.game=t}reset(){this.heat=0,this.stars=0,this.hiddenT=0,this.searching=!1;for(const t of this.game.peds.list)t.active&&t.kind===1&&(t.active=!1);for(const t of this.game.vehicles.list)t.active&&t.drv===Yt.Police&&(t.drv=Yt.Ai)}crime(t,e,n){const i=this.game,s=this.stars;this.heat=se(this.heat+t,0,5),this.stars=this.heat<=.001?0:Math.min(5,Math.ceil(this.heat-.001)),this.lastX=i.px,this.lastZ=i.pz,this.hiddenT=0,this.stars>s&&i.toast(this.stars===1?"WANTED!":`WANTED LEVEL ${this.stars}`)}sighted(t,e){this.lastX=t,this.lastZ=e,this.hiddenT=0,this.sightedFlag=!0}deploy(t){const e=Math.sin(t.yaw),n=Math.cos(t.yaw),i=this.stars>=3?2:1;for(let s=0;s<i;s++)this.game.peds.spawnCop(t.x+n*2.2*(s?-1:1),t.z-e*2.2*(s?-1:1))}update(t){const e=this.game;if(this.stars===0){this.searching=!1,this.sightedFlag=!1;return}if(this.sightT-=t,this.sightT<=0){this.sightT=.3;const n=e.vehicles.list;for(let i=0;i<n.length;i++){const s=n[i];if(!s.active||s.drv!==Yt.Police||s.wreck)continue;Math.hypot(s.x-e.px,s.z-e.pz)<50&&!e.city.rayBlocked(s.x,s.z,e.px,e.pz)&&this.sighted(e.px,e.pz)}}if(this.sightedFlag)this.sightedFlag=!1,this.hiddenT=0,this.searching=!1;else if(this.hiddenT+=t,this.searching=this.hiddenT>1.5,this.hiddenT>5){if(this.heat-=t*.1,this.heat<=0){this.heat=0,this.stars=0,this.searching=!1,e.toast("WANTED LEVEL LOST");for(const n of e.vehicles.list)n.active&&n.drv===Yt.Police&&(n.drv=Yt.Ai);return}this.stars=Math.min(5,Math.ceil(this.heat-.001))}if(this.spawnT-=t,this.spawnT<=0){this.spawnT=1.8;let n=0;for(const s of e.vehicles.list)s.active&&s.drv===Yt.Police&&!s.wreck&&n++;if(n<Pg[this.stars]){const s=e.vehicles.spawnTraffic(65,130,!0);s&&(s.cruise=20)}let i=0;for(const s of e.peds.list)s.active&&s.kind===1&&s.state!==3&&i++;if(e.player.onFoot&&i<Lg[this.stars]&&this.stars>=1){const s=e.city;for(let a=0;a<8;a++){const o=Math.floor(Ft(0,s.pedNodeCount));if(!s.pedOk[o])continue;const c=Math.hypot(s.pedX[o]-e.px,s.pedZ[o]-e.pz);if(!(c<36||c>80)){e.peds.spawnCop(s.pedX[o],s.pedZ[o]);break}}}}if(this.stars>=3){const n=e.vehicles.list;for(let i=0;i<n.length;i++){const s=n[i];if(!s.active||s.drv!==Yt.Police||s.wreck||(s.flip-=t,s.flip>0))continue;const a=Math.hypot(s.x-e.px,s.z-e.pz);if(a<24&&a>4&&!e.city.rayBlocked(s.x,s.z,e.px,e.pz)){s.flip=Ft(.8,1.6);const o=Math.atan2(e.px-s.x,e.pz-s.z)+Ft(-.14,.14);e.bullets.fire(1,s.x,s.y+1.1,s.z,Math.sin(o),Math.cos(o),36,6),e.muzzleFlash(s.x+Math.sin(o)*1.5,s.y+1.2,s.z+Math.cos(o)*1.5,Math.sin(o),Math.cos(o))}}}}}const Oe=96,Zi=[1,-1,0,0],Ki=[0,0,1,-1],Oc=[14173498,3832536,15263984,2763320,3123306,14725168,9063120,14711338,8030880,14174874];function Ig(r){return(r>>16&255)/255}function Ug(r){return(r>>8&255)/255}function Fg(r){return(r&255)/255}class Ng{constructor(t){_(this,"list",[]);_(this,"group",new Ss);_(this,"bodies",[]);_(this,"bodyCount",[]);_(this,"wheels");_(this,"probe",new _o);_(this,"maintainT",0);_(this,"e",new An);_(this,"q",new oi);_(this,"qw",new oi);_(this,"ew",new An);_(this,"pos",new B);_(this,"scl",new B(1,1,1));_(this,"one",new B(1,1,1));_(this,"mB",new pe);_(this,"mL",new pe);_(this,"mW",new pe);_(this,"edge",{fi:0,fj:0,ti:0,tj:0});this.game=t;for(let n=0;n<Oe;n++){const i=new Z0;i.id=n,this.list.push(i)}const e=Ar(!1);for(let n=0;n<bs.length;n++){const i=new Un(q0(n),e,Oe);i.instanceColor=new an(new Float32Array(Oe*3),3),i.instanceMatrix.setUsage(Xe),i.instanceColor.setUsage(Xe),i.frustumCulled=!1,i.count=0,this.bodies.push(i),this.bodyCount.push(0),this.group.add(i)}this.wheels=new Un(Y0(),e,Oe*4),this.wheels.instanceColor=new an(new Float32Array(Oe*4*3).fill(1),3),this.wheels.instanceMatrix.setUsage(Xe),this.wheels.frustumCulled=!1,this.wheels.count=0,this.group.add(this.wheels)}free(){for(let i=0;i<Oe;i++)if(!this.list[i].active)return this.list[i];const t=this.game;let e=null,n=70*70;for(let i=0;i<Oe;i++){const s=this.list[i];if(s===t.playerVeh||s.isTarget)continue;const a=(s.x-t.px)**2+(s.z-t.pz)**2;a>n&&(n=a,e=s)}return e}spawn(t,e,n,i,s=-1){const a=this.free();if(!a)return null;a.reset(t,e,n,i,this.game.city.groundY(e,n));const o=s>=0?s:Oc[Math.floor(Math.random()*Oc.length)];return a.cr=Ig(o),a.cg=Ug(o),a.cb=Fg(o),t===Pt.Bus&&(a.cr=.96,a.cg=.96,a.cb=.98),t===Pt.Garbage&&(a.cr=1,a.cg=1,a.cb=1),t===Pt.Taxi&&(a.cr=1,a.cg=.82,a.cb=.15),t===Pt.Police&&(a.cr=1,a.cg=1,a.cb=1),a}placeOnLane(t,e,n,i,s,a){const o=Math.sign(i-e),c=Math.sign(s-n);t.fi=e,t.fj=n,t.ti=i,t.tj=s,t.hasNext=!1,t.x=e*D+o*a-c*yn,t.z=n*D+c*a+o*yn,t.yaw=Math.atan2(o,c),t.y=this.game.city.groundY(t.x,t.z),t.vx=Math.sin(t.yaw)*8,t.vz=Math.cos(t.yaw)*8}randomEdge(t){for(let e=0;e<40;e++){const n=Math.random()<.5,i=Math.floor(Math.random()*ct),s=Math.floor(Math.random()*(ct-1)),a=Math.random()<.5?1:-1,o=a>0?s:s+1,c=a>0?s+1:s,l=n?o:i,h=n?i:o,u=n?c:i,d=n?i:c;if(Re(l,h,u,d)){t.fi=l,t.fj=h,t.ti=u,t.tj=d;return}}t.fi=5,t.fj=6,t.ti=6,t.tj=6}spawnTraffic(t,e,n=!1,i=-1){const s=this.game;for(let a=0;a<28;a++){this.randomEdge(this.edge);const o=this.edge,c=14+Math.random()*(D-30),l=Math.sign(o.ti-o.fi),h=Math.sign(o.tj-o.fj),u=o.fi*D+l*c-h*yn,d=o.fj*D+h*c+l*yn,f=Math.hypot(u-s.px,d-s.pz);if(f<t||f>e||this.crowded(u,d,7))continue;const p=Math.random(),x=i>=0?i:n?Pt.Police:p<.36?Pt.Sedan:p<.5?Pt.Sport:p<.6?Pt.Van:p<.74?Pt.Taxi:p<.86?Pt.Pickup:p<.94?Pt.Bus:Pt.Garbage,g=this.spawn(x,u,d,0);return g?(this.placeOnLane(g,o.fi,o.fj,o.ti,o.tj,c),g.drv=n?Yt.Police:Yt.Ai,g.cruise=10+Math.random()*6,g):null}return null}crowded(t,e,n){const i=n*n;for(let s=0;s<Oe;s++){const a=this.list[s];if(a.active&&(a.x-t)**2+(a.z-e)**2<i)return!0}return!1}nearest(t,e,n){let i=null,s=n*n;for(let a=0;a<Oe;a++){const o=this.list[a];if(!o.active)continue;const c=(o.x-t)**2+(o.z-e)**2;c<s&&(s=c,i=o)}return i}populate(){const t=this.game,e=t.city;let n=0;for(const s of e.parkSpots){if(n>=Math.round(46*t.density))break;if(Math.hypot(s.x-e.startCar.x,s.z-e.startCar.z)<11)continue;const a=Math.random(),o=this.spawn(a<.4?Pt.Sedan:a<.55?Pt.Sport:a<.68?Pt.Van:a<.78?Pt.Taxi:Pt.Pickup,s.x,s.z,s.yaw+(Math.random()<.04?Math.PI:0));o&&(o.parked=!0,n++)}for(const s of e.lotSpots){if(Math.random()<.55)continue;const a=this.spawn(Math.random()<.6?Pt.Sedan:Pt.Sport,s.x,s.z,s.yaw);a&&(a.parked=!0)}const i=e.startCar;this.spawn(Pt.Sport,i.x,i.z,i.yaw,14725168);for(let s=0,a=Math.round(26*t.density);s<a;s++)this.spawnTraffic(35,400)}update(t){const e=this.game;this.maintainT-=t,this.maintainT<=0&&(this.maintainT=.6,this.maintain());for(let n=0;n<Oe;n++){const i=this.list[n];if(i.active){switch(i.hitCool-=t,i.drv){case Yt.Ai:this.aiTraffic(i,t);break;case Yt.Police:this.aiPolice(i,t);break;case Yt.None:i.throttle=0,i.brake=0,i.steer=0;break}i.drive(t),this.vertical(i,t),this.collideStatic(i),this.wheelFx(i,t),(i.burning||i.hp<i.maxHp*.6)&&this.emitSmoke(i,t),i.burning&&!i.wreck&&(i.burnT-=t,i.hp-=4*t,(i.burnT<=0||i.hp<=0)&&this.explode(i)),i.wreck&&(i.wreckT+=t,i.wreckT>18&&(i.burning=!1))}}for(let n=0;n<Oe;n++){const i=this.list[n];if(i.active)for(let s=n+1;s<Oe;s++){const a=this.list[s];if(!a.active)continue;const o=a.x-i.x,c=a.z-i.z,l=(i.t.len+a.t.len)*.5+.6;o*o+c*c>l*l||Math.abs(i.y-a.y)>1.6||this.collidePair(i,a)}}for(let n=0;n<Oe;n++){const i=this.list[n];if(!i.active||i===e.playerVeh)continue;const s=(i.x-e.px)**2+(i.z-e.pz)**2;i.isTarget||(s>190*190||i.wreck&&s>110*110||i.drv===Yt.Ai&&s>150*150)&&(i.active=!1)}}wheelFx(t,e){const n=this.game,i=t.x-n.px,s=t.z-n.pz;if(i*i+s*s>1600||t.wreck)return;const a=t.t,o=Math.sin(t.yaw),c=Math.cos(t.yaw),l=Math.abs(t.vF);if(t.grounded&&l>3.5&&(t.slip>2.6||t.handbrake&&l>5||t.brake>.7&&t.vF>10)){t===n.playerVeh&&(n.skid=Math.min(1,.4+t.slip*.12));const u=t.x-o*a.wheelZ,d=t.z-c*a.wheelZ,f=(u-t.skidX)**2+(d-t.skidZ)**2;if(f>.4){if(f<9){const x=Math.sqrt(f)+.25,g=Math.atan2(t.vx,t.vz);for(let m=-1;m<=1;m+=2){const M=u+c*a.wheelX*m,S=d-o*a.wheelX*m;n.skids.add((M+(t.skidX+c*a.wheelX*m))*.5,t.y+.07,(S+(t.skidZ-o*a.wheelX*m))*.5,.3,x,g)}}t.skidX=u,t.skidZ=d}t.fxT-=e,t.fxT<=0&&(t.fxT=.06,n.particles.spawn(_e.Smoke,t.x-o*a.wheelZ+Ft(-.5,.5),t.y+.25,t.z-c*a.wheelZ+Ft(-.5,.5),Ft(-.4,.4),Ft(.5,1.2),Ft(-.4,.4),.55,.3,.95,13618656))}else t.skidX=t.x-o*a.wheelZ,t.skidZ=t.z-c*a.wheelZ,t.drv!==Yt.None&&t.throttle>.4&&t.grounded&&l<a.maxSpeed*.9&&(t.fxT-=e,t.fxT<=0&&(t.fxT=.16,n.particles.spawn(_e.Smoke,t.x-o*(a.len*.5+.1)+c*.5,t.y+.35,t.z-c*(a.len*.5+.1)-o*.5,-o*.8+Ft(-.2,.2),Ft(.4,.8),-c*.8+Ft(-.2,.2),.45,.18,.5,10197421)))}maintain(){const t=this.game;let e=0;for(let i=0;i<Oe;i++){const s=this.list[i];s.active&&s.drv===Yt.Ai&&!s.wreck&&e++}const n=Math.round(26*t.density);if(e<n){const i=t.police.stars===0&&Math.random()<.07,s=this.spawnTraffic(55,140,i);s&&i&&(s.drv=Yt.Ai)}}vertical(t,e){const n=this.game.city,i=n.groundY(t.x,t.z);if(t.grounded){const l=i-t.y;l<-.55?(t.grounded=!1,t.vy=se(t.lastVy,-6,14)):(t.lastVy=se(t.lastVy*.5+l/Math.max(e,.004)*.5,-15,14),t.y=i)}if(!t.grounded&&(t.vy-=24*e,t.y+=t.vy*e,t.airTime+=e,t.y<=i)){const l=-t.vy;t.y=i,t.vy=0,t.grounded=!0,t.lastAir=t.airTime,t.airTime=0,l>12&&!t.wreck&&(this.damage(t,(l-12)*3,!1),this.game.particles.burst(_e.Spark,6,t.x,t.y+.3,t.z,5,4,.35,.22,.05,16769162),t===this.game.playerVeh&&this.game.shake(.5)),this.game.onVehicleLanded(t)}const s=Math.sin(t.yaw),a=Math.cos(t.yaw);let o;if(t.grounded){const l=n.groundY(t.x+s*1.6,t.z+a*1.6),h=n.groundY(t.x-s*1.6,t.z-a*1.6);o=se(Math.atan2(l-h,3.2),-.5,.5),Math.abs(l-h)<.4&&(o=0)}else o=se(Math.atan2(t.vy,Math.max(3,Math.abs(t.vF)))*.9,-.5,.5);t.pitch+=(o-t.pitch)*Math.min(1,e*9);const c=t.grounded?se(-t.steer*t.vF*.0045,-.12,.12):0;t.roll+=(c-t.roll)*Math.min(1,e*6)}collideStatic(t){const e=this.game.city,n=this.probe,i=Math.sin(t.yaw),s=Math.cos(t.yaw),a=t.t.len;for(let o=-1;o<=1;o++){const c=o*a*.32,l=t.x+i*c,h=t.z+s*c;if(n.x=l,n.z=h,n.y=t.y,n.r=t.t.wid*.5+.05,e.collide(n),!n.hit)continue;t.x+=n.x-l,t.z+=n.z-h;const u=t.vx*n.nx+t.vz*n.nz;if(u<0){const d=-u;t.vx-=1.2*u*n.nx,t.vz-=1.2*u*n.nz,d>5&&t.hitCool<=0&&(t.hitCool=.3,this.damage(t,(d-5)*1.5,!1),this.game.particles.burst(_e.Spark,5,l,t.y+.7,h,4,3,.3,.2,.04,16769162),t===this.game.playerVeh&&(this.game.shake(Math.min(1,d/16)),d>9&&this.game.hitStop(.035+Math.min(.07,d*.003))),t.drv===Yt.Ai&&d>6&&(t.panic=3))}}}collidePair(t,e){const n=Math.sin(t.yaw),i=Math.cos(t.yaw),s=Math.sin(e.yaw),a=Math.cos(e.yaw),o=t.t.len*.27,c=e.t.len*.27,l=t.t.wid*.5+.1,h=e.t.wid*.5+.1,u=t.t.mass*(t.drv===Yt.None&&!t.wreck?1.3:1),d=e.t.mass*(e.drv===Yt.None&&!e.wreck?1.3:1);for(let f=-1;f<=1;f+=2)for(let p=-1;p<=1;p+=2){const x=t.x+n*o*f,g=t.z+i*o*f,m=e.x+s*c*p,M=e.z+a*c*p;let S=x-m,v=g-M;const R=l+h,C=S*S+v*v;if(C>=R*R)continue;let L=Math.sqrt(C);L<1e-4&&(S=1,v=0,L=1e-4);const I=S/L,T=v/L,E=R-L,P=1/u,k=1/d,F=P+k;t.x+=I*E*(P/F),t.z+=T*E*(P/F),e.x-=I*E*(k/F),e.z-=T*E*(k/F);const Z=(t.vx-e.vx)*I+(t.vz-e.vz)*T;if(Z<0){const X=-1.25*Z/F;t.vx+=I*X*P,t.vz+=T*X*P,e.vx-=I*X*k,e.vz-=T*X*k;const Y=-Z;if(Y>4&&t.hitCool<=0&&e.hitCool<=0){t.hitCool=.3,e.hitCool=.3;const J=t===this.game.playerVeh||e===this.game.playerVeh;if(this.damage(t,(Y-4)*1.4*(d/u),e===this.game.playerVeh),this.damage(e,(Y-4)*1.4*(u/d),t===this.game.playerVeh),this.game.particles.burst(_e.Spark,6,(x+m)/2,t.y+.8,(g+M)/2,5,4,.3,.22,.04,16769162),J){this.game.shake(Math.min(1,Y/14)),Y>9&&this.game.hitStop(.04+Math.min(.07,Y*.003));const W=t===this.game.playerVeh?e:t;W.drv===Yt.Police&&Y>5&&this.game.police.crime(.3,W.x,W.z)}t.drv===Yt.Ai&&(t.panic=3),e.drv===Yt.Ai&&(e.panic=3)}}}}damage(t,e,n){t.wreck||e<=0||(t.hp-=e,n&&(t.lastHitPlayer=this.game.time),!t.burning&&t.hp<t.maxHp*.25&&(t.burning=!0,t.burnT=4.5+Math.random()*2.5),t.hp<=0&&this.explode(t))}explode(t){t.wreck||(t.wreck=!0,t.hp=0,t.burning=!0,t.vy=7,t.grounded=!1,t.vx*=.6,t.vz*=.6,t.drv===Yt.Player&&this.game.ejectPlayer(t,30),t.drv=Yt.None,this.game.explosion(t.x,t.z,7.5,t.lastHitPlayer>this.game.time-12))}emitSmoke(t,e){if(t.smokeT-=e,t.smokeT>0)return;const n=t.hp/t.maxHp,i=this.game.particles,s=Math.sin(t.yaw),a=Math.cos(t.yaw),o=t.x+s*t.t.len*.3,c=t.z+a*t.t.len*.3;if(t.burning&&(!t.wreck||t.wreckT<18))t.smokeT=.05,i.spawn(_e.Fire,o+Ft(-.4,.4),t.y+t.t.smokeY,c+Ft(-.4,.4),Ft(-.6,.6),Ft(1,2.4),Ft(-.6,.6),.55,.4,1.1,16760896),i.spawn(_e.Smoke,o+Ft(-.3,.3),t.y+t.t.smokeY+.5,c+Ft(-.3,.3),Ft(-.5,.5),Ft(1.5,2.8),Ft(-.5,.5),1.5,.5,1.9,2763316);else if(n<.6){t.smokeT=n<.4?.1:.2;const l=n<.4?3816006:10131626;i.spawn(_e.Smoke,o,t.y+t.t.smokeY,c,Ft(-.3,.3),Ft(1.2,2),Ft(-.3,.3),1.2,.35,1.3,l)}}chooseNext(t,e,n,i){const s=t.ti-t.fi,a=t.tj-t.fj;let o=-1,c=-1;if(i){const l=e-t.ti,h=n-t.tj;for(let u=0;u<2;u++){let d,f;if(u===0){if(l===0)continue;d=t.ti+Math.sign(l),f=t.tj}else{if(h===0)continue;d=t.ti,f=t.tj+Math.sign(h)}d===t.fi&&f===t.fj||!Re(t.ti,t.tj,d,f)||(o<0||d-t.ti===s&&f-t.tj===a)&&(o=d,c=f)}}if(o<0){let l=0;for(let h=0;h<4;h++){const u=t.ti+Zi[h],d=t.tj+Ki[h];u<0||d<0||u>=ct||d>=ct||u===t.fi&&d===t.fj||!Re(t.ti,t.tj,u,d)||(l+=Zi[h]===s&&Ki[h]===a?5:2)}if(l===0)o=t.fi,c=t.fj;else{let h=Math.random()*l;for(let u=0;u<4;u++){const d=t.ti+Zi[u],f=t.tj+Ki[u];if(!(d<0||f<0||d>=ct||f>=ct||d===t.fi&&f===t.fj||!Re(t.ti,t.tj,d,f))&&(h-=Zi[u]===s&&Ki[u]===a?5:2,o=d,c=f,h<=0))break}}}t.ni=o,t.nj=c,t.hasNext=!0}snap(t,e,n,i){const s=se(Math.round(t.x/D),0,ct-1),a=se(Math.round(t.z/D),0,ct-1);let o=1e9,c=s,l=a;const h=Math.sin(t.yaw),u=Math.cos(t.yaw);for(let d=0;d<4;d++){const f=s+Zi[d],p=a+Ki[d];if(!Re(s,a,f,p))continue;let x=-(Zi[d]*h+Ki[d]*u)*20;i&&(x+=Math.abs(f-e)+Math.abs(p-n)),x<o&&(o=x,c=f,l=p)}t.fi=s,t.fj=a,t.ti=c,t.tj=l,t.hasNext=!1}followLimit(t,e,n,i,s){const a=this.game,o=n,c=-e;for(let h=0;h<Oe;h++){const u=this.list[h];if(!u.active||u===t)continue;const d=u.x-t.x,f=u.z-t.z,p=d*e+f*n;if(p<.5||p>18||Math.abs(d*o+f*c)>1.7)continue;const g=p-(t.t.len+u.t.len)*.5,m=Math.max(0,g-2.2)*1.5+Math.max(0,u.vF*.9);m<i&&(i=m)}const l=a.peds.list;for(let h=0;h<l.length;h++){const u=l[h];if(!u.active||u.state===3)continue;const d=u.x-t.x,f=u.z-t.z,p=d*e+f*n;if(p<.5||p>13||Math.abs(d*o+f*c)>1.6)continue;const g=Math.max(0,p-3.2)*1.4;g<i&&!s&&(i=g)}if(a.player.onFoot&&!s){const h=a.px-t.x,u=a.pz-t.z,d=h*e+u*n;d>.5&&d<13&&Math.abs(h*o+u*c)<1.6&&(i=Math.min(i,Math.max(0,d-3.2)*1.4))}return i}aiTraffic(t,e){if(t.wreck){t.throttle=0,t.brake=0;return}if(t.revT>0){t.revT-=e,t.throttle=-.8,t.brake=0,t.steer=.5;return}t.panic>0&&(t.panic-=e);for(let n=0;n<2;n++){const i=t.fi*D,s=t.fj*D,a=Math.sign(t.ti-t.fi),o=Math.sign(t.tj-t.fj);if(a===0&&o===0){this.snap(t,0,0,!1);continue}const c=t.ti*D,l=t.tj*D,h=(t.x-i)*a+(t.z-s)*o,u=D-h,d=(t.x-i)*-o+(t.z-s)*a-yn;if(Math.abs(d)>9&&t.grounded){this.snap(t,0,0,!1);continue}if(!t.hasNext&&u<30&&this.chooseNext(t,0,0,!1),u<3&&t.hasNext){t.fi=t.ti,t.fj=t.tj,t.ti=t.ni,t.tj=t.nj,t.hasNext=!1;continue}this.pursue(t,e,i,s,c,l,a,o,h,u,t.panic>0);return}}pursue(t,e,n,i,s,a,o,c,l,h,u){const d=se(3.8+t.vF*.32,4.5,11);let f,p,x=!1;if(t.hasNext&&h<d+2){const S=Math.sign(t.ni-t.ti),v=Math.sign(t.nj-t.tj);x=S!==o||v!==c;const R=Math.max(3,d-h);f=s+S*R-v*yn,p=a+v*R+S*yn}else f=n+o*(l+d)-c*yn,p=i+c*(l+d)+o*yn;const g=Math.atan2(f-t.x,p-t.z),m=Cc(g-t.yaw);t.steer=se(m*2.2,-1,1);let M=t.cruise*(u?1.35:1);if(t.isTarget&&(M=t.t.maxSpeed*.82),t.hasNext&&h<26&&x&&(M=Math.min(M,7.5)),M=Math.min(M,12-Math.abs(m)*7+4),M<3.5&&(M=3.5),!u&&!t.isTarget&&h>9.5&&h<34){const S=o!==0?0:1,v=this.game.city.light(t.ti,t.tj,S,this.game.time);if(v===2||v===1&&h>17){const R=Math.sqrt(Math.max(0,16*(h-12.2)));M=Math.min(M,R)}}M=this.followLimit(t,Math.sin(t.yaw),Math.cos(t.yaw),M,!1),this.applySpeed(t,M,e)}applySpeed(t,e,n){const i=e-t.vF;i>0?(t.throttle=se(i*.7,0,1),t.brake=0):(t.throttle=0,t.brake=se(-i*.35,0,1)),e>2&&Math.abs(t.vF)<.4&&t.grounded?(t.stuckT+=n,t.stuckT>4.5&&(t.stuckT=0,t.revT=1.3)):t.stuckT=Math.max(0,t.stuckT-n)}aiPolice(t,e){const n=this.game,i=n.police;if(t.wreck){t.throttle=0,t.brake=0;return}if(t.revT>0){t.revT-=e,t.throttle=-.9,t.brake=0,t.steer=-.6;return}if(i.stars===0){t.drv=Yt.Ai,t.cruise=11,this.snap(t,0,0,!1);return}const s=i.lastX,a=i.lastZ,o=Math.hypot(s-t.x,a-t.z),c=!n.city.rayBlocked(t.x,t.z,s,a);if(n.player.onFoot&&o<15&&c){t.throttle=0,t.brake=1,t.steer=0,!t.deployed&&Math.abs(t.vF)<2&&(t.deployed=!0,n.police.deploy(t));return}if(c&&o<36){const u=n.player.onFoot?0:.25,d=s+n.pvx*u,f=a+n.pvz*u,p=Math.atan2(d-t.x,f-t.z),x=Cc(p-t.yaw);t.steer=se(x*2.6,-1,1);let g=Math.min(t.t.maxSpeed*.95,7+o*1.1);Math.abs(x)>.9&&(g=Math.min(g,9)),g=this.followLimit(t,Math.sin(t.yaw),Math.cos(t.yaw),g,!0),this.applySpeed(t,Math.max(g,o<4?0:5),e),t.fi=se(Math.round(t.x/D),0,ct-1),t.fj=se(Math.round(t.z/D),0,ct-1),t.hasNext=!1,t.seen=!0;return}const l=se(Math.round(s/D),0,ct-1),h=se(Math.round(a/D),0,ct-1);for(let u=0;u<2;u++){const d=t.fi*D,f=t.fj*D,p=Math.sign(t.ti-t.fi),x=Math.sign(t.tj-t.fj);if(p===0&&x===0){this.snap(t,l,h,!0);continue}const g=t.ti*D,m=t.tj*D,M=(t.x-d)*p+(t.z-f)*x,S=D-M,v=(t.x-d)*-x+(t.z-f)*p;if(Math.abs(v)>9||M<-10||M>D+10){this.snap(t,l,h,!0);continue}if(!t.hasNext&&S<30&&this.chooseNext(t,l,h,!0),S<3&&t.hasNext){t.fi=t.ti,t.fj=t.tj,t.ti=t.ni,t.tj=t.nj,t.hasNext=!1;continue}const R=t.cruise;t.cruise=Math.min(t.t.maxSpeed*.8,22),this.pursue(t,e,d,f,g,m,p,x,M,S,!0),t.cruise=R;return}}render(){const t=this.game;for(let i=0;i<this.bodies.length;i++)this.bodyCount[i]=0;let e=0;const n=this.wheels.instanceMatrix.array;for(let i=0;i<Oe;i++){const s=this.list[i];if(!s.active)continue;const a=this.bodies[s.type],o=this.bodyCount[s.type]++,c=s.t;this.e.set(-s.pitch,s.yaw,s.roll,"YXZ"),this.q.setFromEuler(this.e),this.pos.set(s.x,s.y,s.z),this.scl.set(1,s.wreck?.82:1,1),this.mB.compose(this.pos,this.q,this.scl),this.mB.toArray(a.instanceMatrix.array,o*16);const l=s.wreck?1:1-s.hp/s.maxHp,h=Math.min(1,l*.7+(s.wreck?.3:0)),u=a.instanceColor.array;u[o*3]=s.cr+(.1-s.cr)*h,u[o*3+1]=s.cg+(.09-s.cg)*h,u[o*3+2]=s.cb+(.12-s.cb)*h;for(let d=0;d<4;d++){const f=d&1?1:-1,p=d&2?-1:1;this.pos.set(f*c.wheelX,.38,p*c.wheelZ),this.ew.set(s.wheelSpin,p>0?s.wheelSteer:0,0,"YXZ"),this.qw.setFromEuler(this.ew),this.mL.compose(this.pos,this.qw,this.one),this.mW.multiplyMatrices(this.mB,this.mL),this.mW.toArray(n,e*16),e++}if(t.shadows.add(s.x,s.y+.04,s.z,c.wid*.95,c.len*.95,1.4,s.yaw),t.dayNight.night>.35&&!s.wreck&&s.drv!==Yt.None&&t.lightBudget>0&&(s.x-t.px)**2+(s.z-t.pz)**2<2e3){t.lightBudget--;const f=Math.sin(s.yaw),p=Math.cos(s.yaw),x=c.len*.5-.1;for(const g of[-.62,.62])t.glow.add(s.x+f*(x+4.6)+p*g,s.y+.3,s.z+p*(x+4.6)-f*g,2.6,9.2,s.yaw,.62,.6,.46,1)}}for(let i=0;i<this.bodies.length;i++){const s=this.bodies[i];s.count=this.bodyCount[i],s.instanceMatrix.needsUpdate=!0,s.instanceColor.needsUpdate=!0}this.wheels.count=e,this.wheels.instanceMatrix.needsUpdate=!0}}class kg{constructor(){_(this,"clock",document.getElementById("clock"));_(this,"stars",document.getElementById("stars"));_(this,"cash",document.getElementById("cash"));_(this,"weapon",document.getElementById("weapon"));_(this,"hp",document.querySelector("#hp-bar i"));_(this,"carBar",document.getElementById("car-bar"));_(this,"carFill",document.querySelector("#car-bar i"));_(this,"objective",document.getElementById("objective"));_(this,"toastEl",document.getElementById("toast"));_(this,"wasted",document.getElementById("wasted"));_(this,"hint",document.getElementById("hint"));_(this,"dialog",document.getElementById("dialog"));_(this,"dlgName",document.getElementById("dlg-name"));_(this,"dlgText",document.getElementById("dlg-text"));_(this,"dlgT",0);_(this,"last",{clock:-1,wkey:-1,okey:-1,stars:-1,cash:-1,weapon:"",hp:-1,car:-2,search:!1,driving:!1});_(this,"toastT",0);_(this,"hintT",14);_(this,"promptEl",null);_(this,"promptTxt","");for(let t=0;t<5;t++){const e=document.createElement("b");e.textContent="★",this.stars.appendChild(e)}document.body.classList.contains("touch")||(this.hint.textContent="WASD move/drive · E enter/exit · SPACE handbrake · J/click fire · Q weapon · Z/wheel zoom · M map · K mute")}toast(t,e=2.4){this.toastEl.textContent=t,this.toastEl.classList.add("on"),this.toastT=e}hideSay(){this.dlgT=0,this.dialog.classList.remove("on")}setPrompt(t){const e=t??"";e!==this.promptTxt&&(this.promptTxt=e,this.promptEl||(this.promptEl=document.createElement("div"),this.promptEl.id="prompt",document.getElementById("app").appendChild(this.promptEl)),this.promptEl.textContent=e,this.promptEl.classList.toggle("on",!!t))}say(t,e,n=4.2){this.dlgName.textContent=t,this.dlgText.textContent=e,this.dialog.classList.add("on"),this.dlgT=n;const s=document.getElementById("portrait").getContext("2d"),a=["..SSSSSSSS..",".SSSSSSSSSS.",".SHHHHHHHHS.",".HHHHHHHHHH.",".HKKKKKKKKH.",".HKEKKKKEKH.",".HKKKKKKKKH.",".HKKKNNKKKH.","..KKKMMKKK..","..GKKKKKKG..",".GGGGKKGGGG.","GGGGGGGGGGGG"],o={S:"#2a2a36",H:"#8a8a8a",K:"#e0a878",E:"#1a1420",N:"#c98a5e",M:"#a83a3a",G:"#2f8f6a"};s.clearRect(0,0,12,12);for(let c=0;c<12;c++)for(let l=0;l<12;l++){const h=o[a[c][l]];h&&(s.fillStyle=h,s.fillRect(l,c,1,1))}}update(t,e){const n=this.last,i=t.dayNight.hour*60|0;if(i!==n.clock&&(n.clock=i,this.clock.textContent=t.dayNight.clock()),t.police.stars!==n.stars){n.stars=t.police.stars;const l=this.stars.children;for(let h=0;h<5;h++)l[h].classList.toggle("on",h<n.stars)}t.police.searching!==n.search&&(n.search=t.police.searching,this.stars.classList.toggle("search",n.search)),t.cash!==n.cash&&(n.cash=t.cash,this.cash.textContent="$"+t.cash.toLocaleString("en-US"));const s=t.player.weapon*1e5+(Number.isFinite(t.player.ammo[t.player.weapon])?t.player.ammo[t.player.weapon]:99999);s!==n.wkey&&(n.wkey=s,this.weapon.textContent=t.player.weaponLabel());const a=Math.round(t.player.hp/t.player.maxHp*20);a!==n.hp&&(n.hp=a,this.hp.style.width=`${a/20*100}%`);const o=!t.player.onFoot;if(o!==n.driving&&(n.driving=o,document.body.classList.toggle("driving",o),this.carBar.classList.toggle("on",o)),o&&t.playerVeh){const l=Math.round(t.playerVeh.hp/t.playerVeh.maxHp*20);l!==n.car&&(n.car=l,this.carFill.style.width=`${Math.max(0,l/20*100)}%`)}const c=t.missions.objKey();if(c!==n.okey){n.okey=c;const l=t.missions.objectiveText();this.objective.innerHTML=l,this.objective.classList.toggle("on",l!=="")}this.dlgT>0&&(this.dlgT-=e,this.dlgT<=0&&this.dialog.classList.remove("on")),this.toastT>0&&(this.toastT-=e,this.toastT<=0&&this.toastEl.classList.remove("on")),this.hintT>0&&(this.hintT-=e,this.hintT<=0&&(this.hint.textContent=""))}setWasted(t){this.wasted.classList.toggle("on",t)}}const ji=24,Ue=ji,vn=112;class zg{constructor(t,e){_(this,"ctx");_(this,"map");_(this,"frame",0);this.ctx=t.getContext("2d"),this.ctx.imageSmoothingEnabled=!1,this.map=this.bake(e)}bake(t){const e=document.createElement("canvas");e.width=dn+Ue*2,e.height=dn+Ue*2;const n=e.getContext("2d");n.fillStyle="#2ba7a6",n.fillRect(0,0,e.width,e.height),n.fillStyle="#4cc4bc";for(let s=-1;s<=ne;s++)for(let a=-1;a<=ne;a++)ce(a,s)&&n.fillRect(Ue+a*D-6,Ue+s*D-6,D+12,D+12);const i=s=>s===Gt.Park?"#3c8a4e":s===Gt.Houses?"#7ec26a":s===Gt.Trailer?"#cdb98e":s===Gt.Commercial||s===Gt.Gas?"#6a687e":s===Gt.Marina?"#2fb8c0":s===Gt.Beach||s===Gt.Key?"#e6d29a":s===Gt.Stunt?"#7a6a3a":s===Gt.Lot?"#5a5870":s===Gt.Swamp?"#4a7a52":s===Gt.Farm?"#b8b04a":s===Gt.Port?"#8a8898":"#d8c9a2";for(let s=0;s<ne;s++)for(let a=0;a<ne;a++)ce(a,s)&&(n.fillStyle="#e6d29a",n.fillRect(Ue+a*D+xt-3,Ue+s*D+xt-3,D-xt*2+6,D-xt*2+6),n.fillStyle=i(t.block(a,s)),n.fillRect(Ue+a*D+xt,Ue+s*D+xt,D-xt*2,D-xt*2));for(let s=0;s<ct;s++)for(let a=0;a<ct;a++)ws(a,s)&&(n.fillStyle="#4f4e66",n.fillRect(Ue+a*D-xt,Ue+s*D-xt,xt*2,xt*2)),en(a,s)&&(n.fillStyle=Qa(a,s)?"#8a86a8":"#4f4e66",n.fillRect(Ue+a*D+xt,Ue+s*D-xt,D-xt*2,xt*2)),Rn(a,s)&&(n.fillStyle="#4f4e66",n.fillRect(Ue+a*D-xt,Ue+s*D+xt,xt*2,D-xt*2));for(const s of t.buildings)n.fillStyle=s.h>18?"#c0b4dc":"#a79ac2",n.fillRect(Ue+s.x0,Ue+s.z0,s.x1-s.x0,s.z1-s.z0);return e}draw(t){if(this.frame++,this.frame&1)return;const e=this.ctx,n=t.px,i=t.pz;e.clearRect(0,0,vn,vn),e.save(),e.beginPath(),e.rect(0,0,vn,vn),e.clip(),e.fillStyle="#1b1536",e.fillRect(0,0,vn,vn),e.translate(vn/2,vn/2),e.rotate(Ce),e.drawImage(this.map,-Math.round(n+Ue),-Math.round(i+Ue));const s=t.nav.pts;if(s.length>=6){e.strokeStyle="#ffffff",e.lineWidth=3,e.lineJoin="round",e.beginPath(),e.moveTo(Math.round(s[0]-n),Math.round(s[1]-i));for(let h=2;h<s.length;h+=2)e.lineTo(Math.round(s[h]-n),Math.round(s[h+1]-i));e.stroke(),e.strokeStyle="#ff2f9a",e.lineWidth=1.5,e.stroke()}const a=t.time*4&1,o=t.vehicles.list;for(let h=0;h<o.length;h++){const u=o[h];if(!u.active||u===t.playerVeh)continue;const d=u.x-n,f=u.z-i;d*d+f*f>3600||(u.drv===Yt.Police?e.fillStyle=a?"#ff4040":"#4f7bff":u.isTarget?e.fillStyle="#ff4f6d":u.wreck?e.fillStyle="#2a2a34":e.fillStyle=u.drv===Yt.None?"#8a88a0":"#d8d6e8",e.fillRect(Math.round(d)-1,Math.round(f)-1,3,3))}if(t.police.stars>0){const h=t.peds.list;e.fillStyle=a?"#4f7bff":"#9ab4ff";for(let u=0;u<h.length;u++){const d=h[u];!d.active||d.kind!==1||d.state===3||e.fillRect(Math.round(d.x-n)-1,Math.round(d.z-i)-1,2,2)}}const c=t.missions;for(let h=0;h<c.blipCount;h++){const u=c.getBlip(h);this.blip(e,u.x-n,u.z-i,u.color)}e.restore();const l=t.headingScreen();e.save(),e.translate(vn/2,vn/2),e.rotate(l),e.fillStyle="#ffffff",e.beginPath(),e.moveTo(0,-6),e.lineTo(4.5,5),e.lineTo(0,2.5),e.lineTo(-4.5,5),e.closePath(),e.fill(),e.strokeStyle="#1b1536",e.lineWidth=1,e.stroke(),e.restore()}blip(t,e,n,i){const s=vn/2-6,a=Math.hypot(e,n);let o=e,c=n;a>s&&(o=e/a*s,c=n/a*s),t.fillStyle=Og(i),t.fillRect(Math.round(o)-3,Math.round(c)-3,6,6),t.strokeStyle="#1b1536",t.lineWidth=1,t.strokeRect(Math.round(o)-3.5,Math.round(c)-3.5,7,7)}}const Bc=new Map;function Og(r){let t=Bc.get(r);return t||(t="#"+r.toString(16).padStart(6,"0"),Bc.set(r,t)),t}const hr=r=>"#"+r.toString(16).padStart(6,"0");class Bg{constructor(t,e){_(this,"open",!1);_(this,"root");_(this,"cv");_(this,"log");_(this,"count");_(this,"ctx");_(this,"size",0);_(this,"lastDraw",0);this.game=t;const n=this.root=document.createElement("div");n.id="bigmap",n.innerHTML='<div class="bm-main"><canvas id="bm-cv"></canvas><div class="bm-hint">Tap the map to set a waypoint</div></div><div class="bm-side"><div class="bm-head"><span>MISSIONS <b id="bm-count"></b></span><button id="bm-x" aria-label="Close map">✕</button></div><div id="bm-log"></div></div>',document.getElementById("app").appendChild(n),this.cv=n.querySelector("#bm-cv"),this.log=n.querySelector("#bm-log"),this.count=n.querySelector("#bm-count"),this.ctx=this.cv.getContext("2d"),n.querySelector("#bm-x").addEventListener("click",()=>this.toggle(!1)),e.style.cursor="pointer",e.addEventListener("click",()=>this.toggle(!0)),window.addEventListener("keydown",i=>{i.repeat||(i.code==="KeyM"?this.toggle(!this.open):i.code==="Escape"&&this.open?this.toggle(!1):i.code==="Escape"&&t.missions.cancelTalk())}),this.cv.addEventListener("click",i=>{const s=this.cv.getBoundingClientRect(),a=(dn+ji*2)/s.width,o=(i.clientX-s.left)*a-ji,c=(i.clientY-s.top)*a-ji;if(o<0||c<0||o>dn||c>dn)return;const l=t.missions;l.waypoint&&Math.hypot(l.waypoint.x-o,l.waypoint.z-c)<14?l.clearWaypoint():l.setWaypoint(o,c),this.draw()})}toggle(t){t!==this.open&&(this.open=t,this.root.classList.toggle("on",t),t&&(this.buildLog(),this.layout(),this.draw()))}layout(){const t=this.cv.parentElement.getBoundingClientRect(),e=Math.max(160,Math.floor(Math.min(t.width,t.height)-8));this.size=e,this.cv.style.width=this.cv.style.height=`${e}px`;const n=Math.min(2,window.devicePixelRatio||1);this.cv.width=this.cv.height=Math.round(e*n)}buildLog(){const t=this.game.missions;let e="",n=0;for(let i=0;i<t.contacts.length;i++){const s=t.list.filter(a=>a.who===i);e+=`<div class="bm-who" style="color:${hr(t.contacts[i].color)}">${t.contacts[i].name}</div>`;for(const a of s){const o=t.status(a);o===2&&n++;const c=o===2?"✔":o===1?"●":"🔒",l=t.cur===a?" cur":"";e+=`<div class="bm-m s${o}${l}"><i>${c}</i><span>${a.title}<small>${o===0?t.reqText(a):o===1?a.blurb:"$"+a.reward}</small></span></div>`}}this.log.innerHTML=e,this.count.textContent=`${n}/${t.list.length}`}tick(){!this.open||performance.now()-this.lastDraw<100||this.draw()}draw(){const t=this.game;this.lastDraw=performance.now();const e=this.ctx,n=this.cv.width,i=dn+ji*2,s=n/i;e.imageSmoothingEnabled=!1,e.clearRect(0,0,n,n),e.drawImage(t.minimap.map,0,0,n,n),e.font=`bold ${Math.max(10,Math.round(n/48))}px "Courier New",monospace`,e.textAlign="center";const a=d=>(d+ji)*s,o=Math.floor(performance.now()/250)&1,c=t.missions;for(let d=0;d<c.contacts.length;d++){const f=c.contacts[d],p=c.nextFor(d)!==null,x=a(f.hub.x),g=a(f.hub.z);e.globalAlpha=p?1:.45,e.fillStyle=hr(f.color),e.strokeStyle="#1b1536",e.lineWidth=Math.max(2,n/250),e.beginPath(),e.arc(x,g,n/90,0,7),e.fill(),e.stroke(),e.fillStyle="#fff",e.strokeText(f.name,x,g-n/60),e.fillText(f.name,x,g-n/60),e.globalAlpha=1}for(let d=0;d<c.blipCount;d++){const f=c.getBlip(d);f.hub&&c.cur===null&&f.color!==16732072||(e.fillStyle=hr(f.color),e.fillRect(a(f.x)-n/120,a(f.z)-n/120,n/60,n/60),f.hub||(e.strokeStyle=hr(f.color),e.lineWidth=2,e.beginPath(),e.arc(a(f.x),a(f.z),n/50+o*3,0,7),e.stroke()))}const l=t.nav.pts;if(l.length>=6){e.lineJoin="round",e.lineCap="round",e.strokeStyle="#ffffff",e.lineWidth=Math.max(4,n/150),e.beginPath(),e.moveTo(a(l[0]),a(l[1]));for(let d=2;d<l.length;d+=2)e.lineTo(a(l[d]),a(l[d+1]));e.stroke(),e.strokeStyle="#ff2f9a",e.lineWidth=Math.max(2,n/300),e.stroke()}const h=t.vehicles.list;for(let d=0;d<h.length;d++){const f=h[d];!f.active||f.drv!==Yt.Police||t.police.stars===0||(e.fillStyle=o?"#ff4040":"#4f7bff",e.fillRect(a(f.x)-3,a(f.z)-3,6,6))}c.waypoint&&(e.fillStyle="#fff",e.strokeStyle="#1b1536",e.lineWidth=2,e.beginPath(),e.arc(a(c.waypoint.x),a(c.waypoint.z),n/100,0,7),e.fill(),e.stroke()),e.save(),e.translate(a(t.px),a(t.pz)),e.rotate(t.headingScreen()+Ce);const u=n/55;e.fillStyle="#fff",e.strokeStyle="#1b1536",e.lineWidth=2,e.beginPath(),e.moveTo(0,-u),e.lineTo(u*.75,u*.9),e.lineTo(0,u*.4),e.lineTo(-u*.75,u*.9),e.closePath(),e.fill(),e.stroke(),e.restore(),this.size}}const Hg=220,ur=[[-1,0],[0,-1],[1,0],[0,1]],Gg=[[[4,4,9,6,"#f1c9a5"],[13,5,3,4,"#f1c9a5"],[3,6,2,3,"#d9a07a"],[5,10,7,2,"#d9a07a"]],[[3,3,14,3,"#c8ccd8"],[3,6,5,6,"#8a8fa0"],[5,6,3,1,"#2a2a34"],[15,3,2,1,"#e8eaf2"]],[[2,4,17,3,"#c8ccd8"],[6,7,3,6,"#8a8fa0"],[12,7,2,4,"#6a6e80"],[18,5,3,1,"#e8eaf2"],[1,5,2,4,"#7a4a2a"]],[[1,3,19,4,"#6a8a4a"],[0,2,3,6,"#8aaa5a"],[8,7,3,5,"#5a7a3a"],[19,4,3,2,"#e0303a"],[2,8,2,2,"#2a2a34"]]];class Vg{constructor(t,e,n,i){_(this,"open",!1);_(this,"root",document.createElement("div"));_(this,"slots",[]);_(this,"labels",[]);_(this,"sel",1);_(this,"current",1);_(this,"t0",0);_(this,"active",!1);_(this,"ox",0);_(this,"oy",0);_(this,"vx",0);_(this,"vy",0);_(this,"src","");this.info=t,this.getCurrent=e,this.pick=n,this.cycle=i,this.root.id="wheel";const s=document.createElement("div");s.className="hub",this.root.appendChild(s);for(let o=0;o<4;o++){const c=document.createElement("div");c.className="slot",c.style.setProperty("--dx",String(ur[o][0])),c.style.setProperty("--dy",String(ur[o][1]));const l=document.createElement("canvas");l.width=24,l.height=14;const h=l.getContext("2d");for(const[d,f,p,x,g]of Gg[o])h.fillStyle=g,h.fillRect(d,f,p,x);c.appendChild(l);const u=document.createElement("span");c.appendChild(u),this.labels.push(u),this.root.appendChild(c),this.slots.push(c)}document.getElementById("hud")?.appendChild(this.root)??document.body.appendChild(this.root),window.addEventListener("keydown",o=>{if(o.code==="KeyQ"||o.code==="Tab")o.preventDefault(),!o.repeat&&!this.active&&this.begin("key",0,0);else if(o.code>="Digit1"&&o.code<="Digit4"){const c=Number(o.code.slice(5))-1;this.info()[c]&&this.info()[c].ammo>0&&this.pick(c)}}),window.addEventListener("keyup",o=>{(o.code==="KeyQ"||o.code==="Tab")&&this.src==="key"&&this.end()}),window.addEventListener("mousemove",o=>{if(this.src!=="key")return;this.vx+=o.movementX,this.vy+=o.movementY;const c=Math.hypot(this.vx,this.vy);c>90&&(this.vx*=90/c,this.vy*=90/c),this.aim()}),window.addEventListener("blur",()=>this.cancel());const a=document.getElementById("btn-swap");if(a){a.addEventListener("pointerdown",c=>{c.preventDefault(),a.setPointerCapture(c.pointerId),a.classList.add("down"),this.begin("touch",c.clientX,c.clientY)}),a.addEventListener("pointermove",c=>{this.src==="touch"&&(this.vx=c.clientX-this.ox,this.vy=c.clientY-this.oy,this.aim())});const o=c=>{c.preventDefault(),a.classList.remove("down"),this.src==="touch"&&this.end()};a.addEventListener("pointerup",o),a.addEventListener("pointercancel",c=>{a.classList.remove("down"),this.src==="touch"&&this.cancel(),c.preventDefault()})}}begin(t,e,n){this.active=!0,this.src=t,this.t0=performance.now(),this.ox=e,this.oy=n,this.vx=0,this.vy=0,this.current=this.getCurrent(),this.sel=this.current}update(){this.active&&!this.open&&performance.now()-this.t0>Hg&&(this.open=!0,this.refresh(),this.root.classList.add("on"))}aim(){if(!this.open)return;const t=Math.hypot(this.vx,this.vy);if(t<14)return;let e=this.sel,n=-2;for(let i=0;i<4;i++){const s=(ur[i][0]*this.vx+ur[i][1]*this.vy)/t;s>n&&(n=s,e=i)}e!==this.sel&&(this.sel=e,this.refresh())}refresh(){const t=this.info();for(let e=0;e<4;e++){const n=this.slots[e],i=t[e].ammo;n.classList.toggle("sel",e===this.sel),n.classList.toggle("cur",e===this.current),n.classList.toggle("empty",i<=0),this.labels[e].textContent=t[e].name+(e===0?"":" "+(i===1/0?"∞":i))}}end(){const t=this.open;this.close(),t?this.sel!==this.current&&this.info()[this.sel].ammo>0&&this.pick(this.sel):this.cycle()}cancel(){this.close()}close(){this.open=!1,this.active=!1,this.src="",this.root.classList.remove("on")}}class Wg{constructor(){_(this,"ctx",null);_(this,"master");_(this,"noise");_(this,"engGain");_(this,"engA");_(this,"engB");_(this,"engLp");_(this,"skidGain");_(this,"sirenGain");_(this,"sirenOsc");_(this,"seaGain");_(this,"muted",!1);_(this,"lastShot",0);_(this,"lastThud",0);const t=()=>{this.init(),this.ctx?.resume()};for(const e of["pointerdown","keydown","touchstart"])window.addEventListener(e,t,{passive:!0});window.addEventListener("keydown",e=>{e.code==="KeyK"&&!e.repeat&&this.setMuted(!this.muted)}),document.addEventListener("visibilitychange",()=>{this.ctx&&(document.hidden?this.ctx.suspend():this.ctx.resume())})}setMuted(t){this.muted=t,this.master&&(this.master.gain.value=t?0:.55)}init(){if(this.ctx)return;const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e,this.master=e.createGain(),this.master.gain.value=this.muted?0:.55;const n=e.createDynamicsCompressor();this.master.connect(n).connect(e.destination);const i=e.sampleRate;this.noise=e.createBuffer(1,i,e.sampleRate);const s=this.noise.getChannelData(0);for(let f=0;f<i;f++)s[f]=Math.random()*2-1;this.engGain=e.createGain(),this.engGain.gain.value=0,this.engLp=e.createBiquadFilter(),this.engLp.type="lowpass",this.engLp.frequency.value=500,this.engA=e.createOscillator(),this.engB=e.createOscillator(),this.engA.type="sawtooth",this.engB.type="square",this.engA.connect(this.engLp),this.engB.connect(this.engLp),this.engLp.connect(this.engGain).connect(this.master),this.engA.start(),this.engB.start(),this.skidGain=e.createGain(),this.skidGain.gain.value=0;const a=e.createBufferSource();a.buffer=this.noise,a.loop=!0;const o=e.createBiquadFilter();o.type="bandpass",o.frequency.value=1900,o.Q.value=6,a.connect(o).connect(this.skidGain).connect(this.master),a.start(),this.sirenGain=e.createGain(),this.sirenGain.gain.value=0,this.sirenOsc=e.createOscillator(),this.sirenOsc.type="square";const c=e.createBiquadFilter();c.type="lowpass",c.frequency.value=1400,this.sirenOsc.connect(c).connect(this.sirenGain).connect(this.master),this.sirenOsc.start(),this.seaGain=e.createGain(),this.seaGain.gain.value=.05;const l=e.createBufferSource();l.buffer=this.noise,l.loop=!0;const h=e.createBiquadFilter();h.type="lowpass",h.frequency.value=420;const u=e.createOscillator();u.frequency.value=.11;const d=e.createGain();d.gain.value=.035,u.connect(d).connect(this.seaGain.gain),u.start(),l.connect(h).connect(this.seaGain).connect(this.master),l.start()}update(t,e,n,i,s,a){const o=this.ctx;if(!o||o.state!=="running")return;const c=o.currentTime,l=Math.min(1,Math.abs(e)/42),h=34+l*95+n*14;this.engA.frequency.setTargetAtTime(h,c,.06),this.engB.frequency.setTargetAtTime(h*.5,c,.06),this.engLp.frequency.setTargetAtTime(260+l*900+n*380,c,.08),this.engGain.gain.setTargetAtTime(t?.07+.07*n+.05*l:0,c,.1),this.skidGain.gain.setTargetAtTime(t?Math.min(.16,i*.16):0,c,.04),this.sirenGain.gain.setTargetAtTime(s>0?.018+s*.004:0,c,.3),this.sirenOsc.frequency.setTargetAtTime(Math.floor(a*2.2)%2?960:720,c,.05)}burst(t,e,n,i,s="lowpass",a=.7){const o=this.ctx;if(!o||o.state!=="running")return;const c=o.currentTime,l=o.createBufferSource();l.buffer=this.noise,l.loop=!0;const h=o.createBiquadFilter();h.type=s,h.Q.value=a,h.frequency.setValueAtTime(e,c),h.frequency.exponentialRampToValueAtTime(Math.max(30,n),c+t);const u=o.createGain();u.gain.setValueAtTime(i,c),u.gain.exponentialRampToValueAtTime(8e-4,c+t),l.connect(h).connect(u).connect(this.master),l.start(c,Math.random()*.5),l.stop(c+t+.05)}tone(t,e,n,i,s="sine"){const a=this.ctx;if(!a||a.state!=="running")return;const o=a.currentTime,c=a.createOscillator();c.type=s,c.frequency.setValueAtTime(t,o),c.frequency.exponentialRampToValueAtTime(Math.max(20,e),o+n);const l=a.createGain();l.gain.setValueAtTime(i,o),l.gain.exponentialRampToValueAtTime(8e-4,o+n),c.connect(l).connect(this.master),c.start(o),c.stop(o+n+.05)}shot(t){const e=performance.now();e-this.lastShot<40||(this.lastShot=e,t===3?(this.burst(.5,1800,120,.5),this.tone(160,40,.35,.4,"triangle")):t===2?(this.burst(.09,5200,900,.32,"bandpass",1.2),this.tone(220,70,.06,.22,"square")):t===1?(this.burst(.16,4200,500,.45,"bandpass",.9),this.tone(300,60,.1,.28,"square")):this.burst(.07,900,300,.25))}explosion(){this.burst(1.3,2200,60,.9),this.tone(110,28,.9,.7,"sine")}thud(t){const e=performance.now();e-this.lastThud<90||(this.lastThud=e,this.burst(.18+t*.2,1500+t*1500,120,.25+t*.5),this.tone(140,45,.16,.2+t*.35,"triangle"))}hurt(){this.tone(260,110,.14,.22,"square")}cash(){this.tone(880,880,.07,.12,"square"),setTimeout(()=>this.tone(1320,1320,.12,.12,"square"),70)}ui(){this.tone(600,900,.06,.1,"square")}}const bi=[{name:"FISTS",rate:.38,dmg:30,speed:0,spread:0},{name:"PISTOL",rate:.26,dmg:26,speed:58,spread:.03},{name:"SMG",rate:.085,dmg:13,speed:62,spread:.1},{name:"ROCKET",rate:1.1,dmg:0,speed:30,spread:0}];class Xg{constructor(){_(this,"onFoot",!0);_(this,"dead",!1);_(this,"hp",100);_(this,"maxHp",100);_(this,"weapon",1);_(this,"ammo",[1/0,1/0,300,8]);_(this,"dx",0);_(this,"dz",1);_(this,"vx",0);_(this,"vz",0);_(this,"anim",0);_(this,"moving",!1);_(this,"fireCd",0);_(this,"deadT",0);_(this,"hitT",0);_(this,"regenT",0)}weaponLabel(){const t=this.ammo[this.weapon];return bi[this.weapon].name+(this.weapon===0?"":" "+(t===1/0?"∞":t))}refillAmmo(){this.ammo[2]=300,this.ammo[3]=8}}class qg{constructor(t){_(this,"renderer");_(this,"city",new xg);_(this,"input",new H0);_(this,"audio",new Wg);_(this,"skid",0);_(this,"player",new Xg);_(this,"dayNight",new eo);_(this,"atlas");_(this,"sprites");_(this,"shadows",new bm(620));_(this,"glow",new Em(1500));_(this,"skids",new wm(900));_(this,"beams",new Tm(12));_(this,"particles",new ym(480));_(this,"tlights");_(this,"hud");_(this,"minimap");_(this,"bigmap");_(this,"vehicles");_(this,"peds");_(this,"police");_(this,"bullets");_(this,"missions");_(this,"nav",new Tg);_(this,"navT",0);_(this,"time",0);_(this,"cash",0);_(this,"px",0);_(this,"py",0);_(this,"pz",0);_(this,"pvx",0);_(this,"pvz",0);_(this,"playerVeh",null);_(this,"lightBudget",0);_(this,"density",xl?.7:1);_(this,"touch");_(this,"probe",new _o);_(this,"hitStopT",0);_(this,"flashT",0);_(this,"flashX",0);_(this,"flashZ",0);_(this,"zoomIdx",1);_(this,"zoomBase",ir[1]);_(this,"zoomCur",ir[1]);_(this,"camX",0);_(this,"camZ",0);_(this,"shakeMag",0);_(this,"casterY",[]);_(this,"shear",{x:0,z:0});_(this,"wheel");this.renderer=new Cm(t);const e=this.renderer.scene,n=this.city.build(),i=new je(n,Ar(!0));i.frustumCulled=!1,e.add(i);const s=new je(this.city.waterGeo,mm());s.frustumCulled=!1,e.add(s),this.atlas=new Fm;const a=Om(),o=new Nc(this.city.trees.length+this.city.bushes.length+8,a);o.begin();for(const h of this.city.trees){const u=this.atlas.frames[this.atlas.treeFrames[h.f]];o.add(u,h.x,this.city.groundY(h.x,h.z),h.z,1,(h.x*7+h.z*3)%2>1)}for(const h of this.city.bushes)o.add(this.atlas.frames[this.atlas.bushFrame],h.x,this.city.groundY(h.x,h.z),h.z,1,!1);o.end(),e.add(o.mesh),this.sprites=new Nc(220,a),e.add(this.sprites.mesh),e.add(this.skids.mesh),e.add(this.shadows.mesh),e.add(this.glow.mesh),e.add(this.beams.mesh),e.add(this.particles.mesh),this.tlights=new Am(this.city),e.add(this.tlights.mesh);for(const h of this.city.lamps)this.glow.addStatic(h.gx,.1,h.gz,10.5,10.5,.8,.66,.36);for(const h of this.city.casters)this.casterY.push(this.city.groundY(h.x,h.z)+.03);this.px=this.city.spawn.x,this.pz=this.city.spawn.z,this.py=this.city.groundY(this.px,this.pz),this.camX=this.px,this.camZ=this.pz,this.police=new Dg(this),this.vehicles=new Ng(this),e.add(this.vehicles.group),this.peds=new bg(this),this.bullets=new Eg(this),e.add(this.bullets.mesh),this.missions=new Rg(this),this.touch=new G0(this.input),this.hud=new kg,this.wheel=new Vg(()=>bi.map((h,u)=>({name:h.name,ammo:this.player.ammo[u]})),()=>this.player.weapon,h=>this.selectWeapon(h),()=>this.input.triggerSwap()),this.minimap=new zg(document.getElementById("minimap"),this.city),this.bigmap=new Bg(this,document.getElementById("minimap"));const l=new URLSearchParams(location.search).get("time");this.dayNight.hour=l?parseFloat(l):8,this.dayNight.apply(),this.vehicles.populate(),this.peds.populate(),this.touch}say(t,e){this.hud.say(t,e)}selectWeapon(t){this.player.ammo[t]<=0||(this.player.weapon=t,this.toast(bi[t].name))}toast(t){this.hud.toast(t)}addCash(t){this.cash=Math.max(0,this.cash+t),t>0&&this.audio.cash()}shake(t){this.shakeMag=Math.max(this.shakeMag,t),t>=.3&&this.audio.thud(Math.min(1,t))}onVehicleLanded(t){this.missions.onLanded(t)}headingScreen(){let t,e;this.playerVeh&&!this.player.onFoot?(t=Math.sin(this.playerVeh.yaw),e=Math.cos(this.playerVeh.yaw)):(t=this.player.dx,e=this.player.dz);const n=t*Math.cos(Ce)-e*Math.sin(Ce),i=-t*Math.sin(Ce)-e*Math.cos(Ce);return Math.atan2(n,i)}hitStop(t){this.hitStopT=Math.max(this.hitStopT,t)}muzzleFlash(t,e,n,i,s){const a=this.particles;a.spawn(_e.Fire,t,e,n,i*2,.2,s*2,.07,.95,.35,16774320),a.spawn(_e.Spark,t+i*.3,e,n+s*.3,i*9,Ft(-.5,1),s*9,.09,.32,.05,16777215),a.spawn(_e.Spark,t,e,n,i*6+s*2.5,Ft(0,1),s*6-i*2.5,.08,.25,.04,16769162),a.spawn(_e.Spark,t,e,n,i*6-s*2.5,Ft(0,1),s*6+i*2.5,.08,.25,.04,16769162),this.flashT=.07,this.flashX=t,this.flashZ=n}update(t){this.wheel.update();{const a=this.playerVeh&&!this.player.onFoot?this.playerVeh:null;this.audio.update(!!a&&!this.player.dead,a?a.vF:0,a?Math.max(0,a.throttle??0):0,this.skid,this.police.stars,this.time),this.skid=0}let e=this.bigmap.open||this.missions.talk?0:this.wheel.open?t*.18:t;this.hitStopT>0&&(this.hitStopT-=e,e*=.08),this.time+=e;const n=this.input;n.poll();const i=this.player;n.takeZoom()&&(this.zoomIdx=(this.zoomIdx+1)%ir.length,this.zoomBase=ir[this.zoomIdx]);const s=n.takePinch();if(s!==1&&(this.zoomBase=se(this.zoomBase*s,z0,O0)),n.takeSkip()&&this.dayNight.skip(3),i.dead?(i.deadT-=e,i.deadT<=0&&this.respawn()):this.updatePlayer(e),this.dayNight.update(e),this.tlights.update(this.time),this.vehicles.update(e),this.playerVeh&&!i.onFoot){const a=this.playerVeh;this.px=a.x,this.pz=a.z,this.py=a.y,this.pvx=a.vx,this.pvz=a.vz}else this.pvx=i.vx,this.pvz=i.vz;this.peds.update(e),this.police.update(e),this.bullets.update(e),this.particles.update(e),this.missions.update(e);{const a=this.missions,o=a.near>=0?a.contacts[a.near]:null;if(this.hud.setPrompt(a.talk||!o?null:document.body.classList.contains("touch")?`ENTER: talk to ${o.name}`:`E  Talk to ${o.name}`),this.navT-=t,this.navT<=0){this.navT=.25;const c=a.waypoint??a.objective;c&&!this.player.dead?this.nav.update(this.px,this.pz,c.x,c.z):this.nav.clear()}}i.hitT>0&&(i.hitT-=e),i.dead||(i.regenT+=e,i.regenT>6&&i.hp<i.maxHp&&(i.hp=Math.min(i.maxHp,i.hp+3*e))),this.hud.update(this,e),this.shakeMag*=Math.exp(-5*e),this.updateCamera(e)}updatePlayer(t){const e=this.input,n=this.player;if(n.fireCd-=t,e.takeSwap()){let i=n.weapon;for(let s=0;s<bi.length&&(i=(i+1)%bi.length,!(n.ammo[i]>0));s++);n.weapon=i,this.toast(bi[i].name)}if(e.takeEnter()&&(this.missions.talk?this.missions.advanceTalk():n.onFoot&&this.missions.near>=0&&this.missions.startTalk()||(n.onFoot?this.tryEnter():this.exitVehicle())),n.onFoot){const i=e.moveX,s=e.moveY,a=i*Math.cos(Ce)+s*-Math.sin(Ce),o=i*-Math.sin(Ce)+s*-Math.cos(Ce),c=Math.min(1,Math.hypot(i,s)),l=4.6*(c>.85?1.15:.6+c*.5),h=c>.01?a/Math.hypot(a,o)*l*(c>.01?1:0):0,u=c>.01?o/Math.hypot(a,o)*l:0,d=Math.min(1,t*14);n.vx+=(h-n.vx)*d,n.vz+=(u-n.vz)*d,n.moving=Math.hypot(n.vx,n.vz)>.6,c>.12&&(n.dx=a/Math.hypot(a,o),n.dz=o/Math.hypot(a,o)),this.px+=n.vx*t,this.pz+=n.vz*t,n.moving&&(n.anim+=t*(Math.hypot(n.vx,n.vz)>4?9:6));const f=this.probe;f.x=this.px,f.z=this.pz,f.r=.45,f.y=this.py+.3,this.city.collide(f),this.px=f.x,this.pz=f.z,this.py=this.city.groundY(this.px,this.pz),this.pushOutOfVehicles(t)}else if(this.playerVeh){const i=this.playerVeh,s=-e.moveX,a=Math.abs(s)>Math.abs(i.steer)||s*i.steer<0?11:16;i.steer+=(s-i.steer)*Math.min(1,t*a);const o=se(Math.max(e.moveY,0)+e.gas,0,1),c=se(Math.max(-e.moveY,0)+e.brakeBtn,0,1);c>0&&i.vF<.7&&o===0?(i.throttle=-c,i.brake=0):(i.throttle=o,i.brake=c),i.handbrake=e.handbrake,n.dx=Math.sin(i.yaw),n.dz=Math.cos(i.yaw),n.moving=!1}e.fire&&this.fire()}pushOutOfVehicles(t){const e=this.player,n=this.vehicles.list;for(let i=0;i<n.length;i++){const s=n[i];if(!s.active)continue;const a=this.px-s.x,o=this.pz-s.z,c=s.t.len*.5+2;if(a*a+o*o>c*c||Math.abs(s.y-this.py)>1.8)continue;const l=Math.sin(s.yaw),h=Math.cos(s.yaw);for(let u=-1;u<=1;u+=2){const d=s.x+l*s.t.len*.27*u,f=s.z+h*s.t.len*.27*u,p=this.px-d,x=this.pz-f,g=s.t.wid*.5+.55,m=p*p+x*x;if(m>=g*g)continue;const M=Math.sqrt(m)||.001;this.px+=p/M*(g-M),this.pz+=x/M*(g-M);const S=Math.hypot(s.vx,s.vz);S>5&&!s.wreck&&-(p*s.vx+x*s.vz)/M>3&&e.hitT<=0&&(this.hurtPlayer(Math.min(60,S*2.4)),e.vx+=p/M*6,e.vz+=x/M*6)}}}tryEnter(){const t=this.vehicles.nearest(this.px,this.pz,3.6);if(!t||t.wreck){this.toast("NO VEHICLE NEARBY");return}const e=t.drv===Yt.Police;if(t.drv===Yt.Ai||t.drv===Yt.Police){const n=Math.sin(t.yaw),i=Math.cos(t.yaw);this.peds.spawnFleeing(t.x+i*1.8,t.z-n*1.8,i,-n),this.police.crime(e?.9:.35,t.x,t.z),this.peds.scare(t.x,t.z,14)}t.drv=Yt.Player,t.parked=!1,t.deployed=!1,t.panic=0,this.playerVeh=t,this.player.onFoot=!1,this.player.vx=0,this.player.vz=0,this.px=t.x,this.pz=t.z}exitVehicle(){const t=this.playerVeh;if(!t)return;const e=Math.sin(t.yaw),n=Math.cos(t.yaw),i=this.probe,s=t.t.wid*.5+1,a=[[n*s,-e*s],[-n*s,e*s],[-e*(t.t.len*.5+1),-n*(t.t.len*.5+1)],[e*(t.t.len*.5+1),n*(t.t.len*.5+1)]];let o=t.x+a[0][0],c=t.z+a[0][1];for(const[h,u]of a)if(i.x=t.x+h,i.z=t.z+u,i.r=.5,i.y=t.y+.3,this.city.collide(i),!i.hit){o=i.x,c=i.z;break}t.drv=Yt.None,t.throttle=0,t.brake=.4,t.steer=0,this.playerVeh=null;const l=this.player;l.onFoot=!0,this.px=o,this.pz=c,this.py=this.city.groundY(o,c),l.vx=0,l.vz=0}ejectPlayer(t,e){if(this.playerVeh!==t)return;this.playerVeh=null;const n=this.player;n.onFoot=!0,this.px=t.x+2.2,this.pz=t.z+1.2,n.vx=3,n.vz=2,this.hurtPlayer(e)}hurtPlayer(t){const e=this.player;if(e.dead)return;const n=e.onFoot?t:t*.45;this.audio.hurt(),e.hp-=n,e.hitT=.3,e.regenT=0,this.shake(Math.min(.7,n/30)),e.onFoot&&this.particles.burst(_e.Blood,3,this.px,this.py+1.2,this.pz,2,3,.5,.2,.1,11538480),e.hp<=0&&this.die()}die(){const t=this.player;t.dead=!0,t.deadT=3.4,t.hp=0,this.hud.setWasted(!0),this.playerVeh&&(this.playerVeh.drv=Yt.None,this.playerVeh=null),t.onFoot=!0,this.addCash(-Math.floor(this.cash*.1)),this.missions.reset()}respawn(){const t=this.player;t.dead=!1,t.hp=t.maxHp,t.vx=0,t.vz=0,this.px=this.city.spawn.x+Ft(-1,1),this.pz=this.city.spawn.z,this.py=this.city.groundY(this.px,this.pz),this.police.reset(),t.refillAmmo(),this.hud.setWasted(!1),this.toast("PATCHED UP AT THE CLINIC")}fire(){const t=this.player;if(t.fireCd>0||t.dead)return;const e=bi[t.weapon];if(t.ammo[t.weapon]<=0){t.weapon=1;return}t.fireCd=e.rate;let n=t.dx,i=t.dz;const s=this.px,a=this.pz;if(t.weapon!==0&&t.onFoot){let d=.55,f=26;const p=this.peds.list;for(let x=0;x<p.length;x++){const g=p[x];if(!g.active||g.state===Ts.Dead)continue;const m=g.x-s,M=g.z-a,S=Math.hypot(m,M);if(S>f||S<.5)continue;const v=(m*n+M*i)/S,R=Math.acos(se(v,-1,1));if(R<d){d=R,f=S;const C=S;n=m/C,i=M/C}}d<.55&&(t.dx=n,t.dz=i)}if(t.weapon===0){if(!t.onFoot)return;const d=this.peds.list;for(let f=0;f<d.length;f++){const p=d[f];if(!p.active||p.state===Ts.Dead)continue;const x=p.x-s,g=p.z-a,m=Math.hypot(x,g);m<1.9&&(x*n+g*i)/(m||1)>.3&&(this.peds.hurt(p,e.dmg,!0,s,a),this.particles.burst(_e.Spark,3,p.x,p.y+1.2,p.z,2,2,.2,.2,.04,16777215))}return}t.ammo[t.weapon]-=t.ammo[t.weapon]===1/0?0:1;const o=Math.atan2(n,i)+Ft(-e.spread,e.spread),c=Math.sin(o),l=Math.cos(o),h=s+c*(t.onFoot?.9:2.4),u=a+l*(t.onFoot?.9:2.4);this.bullets.fire(0,h,this.py+(t.onFoot?1.1:1.3),u,c,l,e.speed,e.dmg,t.weapon===3),this.muzzleFlash(h,this.py+(t.onFoot?1.2:1.35),u,c,l),this.audio.shot(t.weapon),this.shake(t.weapon===3?.4:t.weapon===2?.05:.09),this.peds.scare(s,a,16),this.police.stars===0&&this.police.crime(0,s,a),t.weapon===3&&this.police.crime(.25,s,a)}explosion(t,e,n,i){this.audio.explosion();const s=this.particles,a=this.city.groundY(t,e)+.8;for(let u=0;u<26;u++){const d=Math.random()*Math.PI*2,f=Ft(1,n*1.3);s.spawn(_e.Fire,t,a,e,Math.cos(d)*f,Ft(1,6),Math.sin(d)*f,Ft(.4,.9),Ft(.8,1.6),2.6,16760896)}s.burst(_e.Smoke,16,t,a+.5,e,n*.7,3,1.8,1,3.4,3420735),s.burst(_e.Debris,16,t,a,e,n*1.3,10,1.2,.34,.2,3815492),s.burst(_e.Spark,12,t,a,e,n*1.6,8,.6,.3,.06,16769162);const o=Math.max(0,1-Math.hypot(t-this.px,e-this.pz)/55);this.shake(Math.max(.2,o)),o>.4&&this.hitStop(.09*o);const c=this.vehicles.list;for(let u=0;u<c.length;u++){const d=c[u];if(!d.active||d.wreck)continue;const f=Math.hypot(d.x-t,d.z-e);if(f>n+2)continue;const p=1-f/(n+2);d.vx+=(d.x-t)/(f+.1)*9*p,d.vz+=(d.z-e)/(f+.1)*9*p,d.grounded&&p>.4&&(d.vy=5*p,d.grounded=!1),this.vehicles.damage(d,90*p,i)}const l=this.peds.list;for(let u=0;u<l.length;u++){const d=l[u];!d.active||d.state===Ts.Dead||Math.hypot(d.x-t,d.z-e)<n&&(d.hp=0,this.peds.kill(d,i))}const h=Math.hypot(this.px-t,this.pz-e);!this.player.dead&&h<n&&this.hurtPlayer(70*(1-h/n)),this.peds.scare(t,e,30),i&&h<60&&this.police.crime(.3,t,e)}updateCamera(t){const e=this.playerVeh&&!this.player.onFoot?this.playerVeh:null,n=this.px+(e?e.vx*.38:this.player.vx*.2),i=this.pz+(e?e.vz*.38:this.player.vz*.2),s=1-Math.exp(-6.5*t);this.camX+=(n-this.camX)*s,this.camZ+=(i-this.camZ)*s;const a=e?se(Math.abs(e.vF)/40,0,1)*.22:0,o=this.zoomBase*(1+a);this.zoomCur+=(o-this.zoomCur)*(1-Math.exp(-4*t))}render(){const t=this.renderer;t.setZoom(this.zoomCur);const e=this.shakeMag*7;t.updateCamera(this.camX,0,this.camZ,(Math.random()-.5)*e,(Math.random()-.5)*e),Yg(this.px,this.py+1,this.pz),this.dayNight.shear(this.shear),this.shadows.shx=this.shear.x,this.shadows.shz=this.shear.z,this.lightBudget=42,this.shadows.begin(),this.glow.begin(),this.beams.begin(),this.sprites.begin();const n=this.city.casters,i=46*this.zoomCur+24;for(let a=0;a<n.length;a++){const o=n[a];Math.abs(o.x-this.camX)>i+o.w||Math.abs(o.z-this.camZ)>i+o.d||this.shadows.add(o.x,this.casterY[a],o.z,o.w,o.d,o.h,0)}this.vehicles.render(),this.peds.render(this.sprites,this.atlas);const s=this.player;s.onFoot&&!s.dead&&(to(this.sprites,this.atlas,this.atlas.humanBase(0),this.px,this.py,this.pz,s.dx,s.dz,s.moving,Math.floor(s.anim),s.hitT>0?.6:0),this.shadows.add(this.px,this.py+.04,this.pz,.8,.8,1.9,0)),this.flashT>0&&(this.flashT-=1/60,this.glow.add(this.flashX,this.py+.5,this.flashZ,6,6,0,1.1,.9,.5)),this.missions.fillBeams(this.time),this.shadows.end(),this.glow.end(),this.beams.end(),this.sprites.end(),this.minimap.draw(this),this.bigmap.tick(),t.render()}}function Yg(r,t,e){sn.uPlayer.value.set(r,t,e),sn.uTime.value=performance.now()/1e3}const Zg=document.getElementById("game"),Hc=document.getElementById("loading");function Kg(){let r;try{r=new qg(Zg)}catch(h){Hc.textContent="WebGL2 is required to run this game.",console.error(h);return}const t=()=>r.renderer.resize(window.innerWidth,window.innerHeight);t(),window.addEventListener("resize",t),window.addEventListener("orientationchange",()=>setTimeout(t,120)),window.__game=r;let e=null;new URLSearchParams(location.search).has("debug")&&(e=document.createElement("pre"),e.style.cssText="position:fixed;left:6px;bottom:6px;z-index:20;margin:0;padding:4px 6px;font:11px monospace;color:#9f9;background:#000a;pointer-events:none",document.body.appendChild(e));let n=0,i=0,s=0,a=performance.now(),o=0,c=0;const l=h=>{requestAnimationFrame(l);const u=(h-a)/1e3;a=h;const d=Math.min(Math.max(u,1/240),1/20),f=d>.022?2:1;for(let p=0;p<f;p++)r.update(d/f);if(r.render(),e&&(i+=u,s++,n+=u,n>.5)){const p=r.renderer.renderer.info;e.textContent=`${Math.round(s/i)} fps  rt ${r.renderer.rtW}x${r.renderer.rtH} x${r.renderer.scale}
calls ${p.render.calls}  tris ${p.render.triangles}
geo ${p.memory.geometries}  tex ${p.memory.textures}  prog ${p.programs?.length??0}
veh ${r.vehicles.list.filter(x=>x.active).length}  peds ${r.peds.count}  dens ${r.density.toFixed(2)}`,n=0,i=0,s=0}c++,c>60&&(u>.026?o++:o=Math.max(0,o-1),o>70&&r.renderer.targetShort>150&&(r.renderer.targetShort-=30,r.density=Math.max(.5,r.density*.85),o=0,t()))};requestAnimationFrame(h=>{a=h,Hc.classList.add("off"),requestAnimationFrame(l)})}Kg();
