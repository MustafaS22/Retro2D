var nl=Object.defineProperty;var il=(r,t,e)=>t in r?nl(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var x=(r,t,e)=>il(r,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ka="170",sl=0,oo=1,rl=2,_c=1,al=2,Nn=3,zn=0,We=1,Ne=2,Kn=0,Gi=1,Zr=2,co=3,lo=4,ol=5,mi=100,cl=101,ll=102,hl=103,ul=104,dl=200,fl=201,pl=202,ml=203,Kr=204,jr=205,gl=206,_l=207,xl=208,vl=209,Ml=210,Sl=211,yl=212,El=213,bl=214,$r=0,Jr=1,Qr=2,Xi=3,ta=4,ea=5,na=6,ia=7,xc=0,Tl=1,wl=2,jn=0,Al=1,Cl=2,Rl=3,Pl=4,Ll=5,Dl=6,Ul=7,vc=300,qi=301,Yi=302,sa=303,ra=304,cr=306,aa=1e3,_i=1001,oa=1002,be=1003,Il=1004,Ss=1005,bn=1006,mr=1007,xi=1008,Bn=1009,Mc=1010,Sc=1011,ms=1012,Ha=1013,vi=1014,Tn=1015,gs=1016,Ga=1017,Va=1018,Zi=1020,yc=35902,Ec=1021,bc=1022,gn=1023,Tc=1024,wc=1025,Vi=1026,Ki=1027,Wa=1028,Xa=1029,Ac=1030,qa=1031,Ya=1033,Qs=33776,tr=33777,er=33778,nr=33779,ca=35840,la=35841,ha=35842,ua=35843,da=36196,fa=37492,pa=37496,ma=37808,ga=37809,_a=37810,xa=37811,va=37812,Ma=37813,Sa=37814,ya=37815,Ea=37816,ba=37817,Ta=37818,wa=37819,Aa=37820,Ca=37821,ir=36492,Ra=36494,Pa=36495,Cc=36283,La=36284,Da=36285,Ua=36286,Nl=3200,Fl=3201,Ol=0,zl=1,En="",en="srgb",Mi="srgb-linear",lr="linear",ie="srgb",bi=7680,ho=519,Bl=512,kl=513,Hl=514,Rc=515,Gl=516,Vl=517,Wl=518,Xl=519,uo=35044,Xe=35048,fo="300 es",Fn=2e3,rr=2001;class Ji{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}const Pe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gr=Math.PI/180,Ia=180/Math.PI;function _s(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pe[r&255]+Pe[r>>8&255]+Pe[r>>16&255]+Pe[r>>24&255]+"-"+Pe[t&255]+Pe[t>>8&255]+"-"+Pe[t>>16&15|64]+Pe[t>>24&255]+"-"+Pe[e&63|128]+Pe[e>>8&255]+"-"+Pe[e>>16&255]+Pe[e>>24&255]+Pe[n&255]+Pe[n>>8&255]+Pe[n>>16&255]+Pe[n>>24&255]).toLowerCase()}function Ge(r,t,e){return Math.max(t,Math.min(e,r))}function ql(r,t){return(r%t+t)%t}function _r(r,t,e){return(1-e)*r+e*t}function ns(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ke(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class re{constructor(t=0,e=0){re.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ft{constructor(t,e,n,i,s,a,o,c,l){Ft.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,c,l)}set(t,e,n,i,s,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],S=i[1],y=i[4],M=i[7],P=i[2],A=i[5],R=i[8];return s[0]=a*_+o*S+c*P,s[3]=a*m+o*y+c*A,s[6]=a*p+o*M+c*R,s[1]=l*_+h*S+u*P,s[4]=l*m+h*y+u*A,s[7]=l*p+h*M+u*R,s[2]=d*_+f*S+g*P,s[5]=d*m+f*y+g*A,s[8]=d*p+f*M+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*s*h+n*o*c+i*s*l-i*a*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*s,f=l*s-a*c,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(i*l-h*n)*_,t[2]=(o*n-i*a)*_,t[3]=d*_,t[4]=(h*e-i*c)*_,t[5]=(i*s-o*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-i*l,i*c,-i*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(xr.makeScale(t,e)),this}rotate(t){return this.premultiply(xr.makeRotation(-t)),this}translate(t,e){return this.premultiply(xr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const xr=new Ft;function Pc(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function ar(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Yl(){const r=ar("canvas");return r.style.display="block",r}const po={};function ls(r){r in po||(po[r]=!0,console.warn(r))}function Zl(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Kl(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function jl(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const qt={enabled:!0,workingColorSpace:Mi,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ie&&(r.r=On(r.r),r.g=On(r.g),r.b=On(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ie&&(r.r=Wi(r.r),r.g=Wi(r.g),r.b=Wi(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===En?lr:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function On(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Wi(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const mo=[.64,.33,.3,.6,.15,.06],go=[.2126,.7152,.0722],_o=[.3127,.329],xo=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vo=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);qt.define({[Mi]:{primaries:mo,whitePoint:_o,transfer:lr,toXYZ:xo,fromXYZ:vo,luminanceCoefficients:go,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:mo,whitePoint:_o,transfer:ie,toXYZ:xo,fromXYZ:vo,luminanceCoefficients:go,outputColorSpaceConfig:{drawingBufferColorSpace:en}}});let Ti;class $l{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ti===void 0&&(Ti=ar("canvas")),Ti.width=t.width,Ti.height=t.height;const n=Ti.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ti}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ar("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=On(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(On(e[n]/255)*255):e[n]=On(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Jl=0;class Lc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jl++}),this.uuid=_s(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(vr(i[a].image)):s.push(vr(i[a]))}else s=vr(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function vr(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?$l.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ql=0;class Oe extends Ji{constructor(t=Oe.DEFAULT_IMAGE,e=Oe.DEFAULT_MAPPING,n=_i,i=_i,s=bn,a=xi,o=gn,c=Bn,l=Oe.DEFAULT_ANISOTROPY,h=En){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ql++}),this.uuid=_s(),this.name="",this.source=new Lc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case aa:t.x=t.x-Math.floor(t.x);break;case _i:t.x=t.x<0?0:1;break;case oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case aa:t.y=t.y-Math.floor(t.y);break;case _i:t.y=t.y<0?0:1;break;case oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=vc;Oe.DEFAULT_ANISOTROPY=1;class ve{constructor(t=0,e=0,n=0,i=1){ve.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,M=(f+1)/2,P=(p+1)/2,A=(h+d)/4,R=(u+_)/4,I=(g+m)/4;return y>M&&y>P?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=A/n,s=R/n):M>P?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=A/i,s=I/i):P<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(P),n=R/s,i=I/s),this.set(n,i,s,e),this}let S=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-_)/S,this.z=(d-h)/S,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class th extends Ji{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Oe(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Lc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $n extends th{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Dc extends Oe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=be,this.minFilter=be,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class eh extends Oe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=be,this.minFilter=be,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Jn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const d=s[a+0],f=s[a+1],g=s[a+2],_=s[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==d||l!==f||h!==g){let m=1-o;const p=c*d+l*f+h*g+u*_,S=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const P=Math.sqrt(y),A=Math.atan2(P,p*S);m=Math.sin(m*A)/P,o=Math.sin(o*A)/P}const M=o*S;if(c=c*m+d*M,l=l*m+f*M,h=h*m+g*M,u=u*m+_*M,m===1-o){const P=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=P,l*=P,h*=P,u*=P}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,a){const o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[a],d=s[a+1],f=s[a+2],g=s[a+3];return t[e]=o*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-o*f,t[e+2]=l*g+h*f+o*d-c*u,t[e+3]=h*g-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(s/2),d=c(n/2),f=c(i/2),g=c(s/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(a-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+l)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(s-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ge(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+i*l-s*c,this._y=i*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(t=0,e=0,n=0){O.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mo.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*i-o*n),h=2*(o*e-s*i),u=2*(s*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-s*u,this.z=i+c*u+s*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-s*o,this.y=s*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Mr.copy(this).projectOnVector(t),this.sub(Mr)}reflect(t){return this.sub(Mr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Mr=new O,Mo=new Jn;class Si{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(on.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(on.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=on.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,on):on.fromBufferAttribute(s,a),on.applyMatrix4(t.matrixWorld),this.expandByPoint(on);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ys.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ys.copy(n.boundingBox)),ys.applyMatrix4(t.matrixWorld),this.union(ys)}const i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,on),on.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(is),Es.subVectors(this.max,is),wi.subVectors(t.a,is),Ai.subVectors(t.b,is),Ci.subVectors(t.c,is),Vn.subVectors(Ai,wi),Wn.subVectors(Ci,Ai),ni.subVectors(wi,Ci);let e=[0,-Vn.z,Vn.y,0,-Wn.z,Wn.y,0,-ni.z,ni.y,Vn.z,0,-Vn.x,Wn.z,0,-Wn.x,ni.z,0,-ni.x,-Vn.y,Vn.x,0,-Wn.y,Wn.x,0,-ni.y,ni.x,0];return!Sr(e,wi,Ai,Ci,Es)||(e=[1,0,0,0,1,0,0,0,1],!Sr(e,wi,Ai,Ci,Es))?!1:(bs.crossVectors(Vn,Wn),e=[bs.x,bs.y,bs.z],Sr(e,wi,Ai,Ci,Es))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,on).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(on).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Rn=[new O,new O,new O,new O,new O,new O,new O,new O],on=new O,ys=new Si,wi=new O,Ai=new O,Ci=new O,Vn=new O,Wn=new O,ni=new O,is=new O,Es=new O,bs=new O,ii=new O;function Sr(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){ii.fromArray(r,s);const o=i.x*Math.abs(ii.x)+i.y*Math.abs(ii.y)+i.z*Math.abs(ii.z),c=t.dot(ii),l=e.dot(ii),h=n.dot(ii);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const nh=new Si,ss=new O,yr=new O;class xs{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):nh.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ss.subVectors(t,this.center);const e=ss.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ss,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ss.copy(t.center).add(yr)),this.expandByPoint(ss.copy(t.center).sub(yr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Pn=new O,Er=new O,Ts=new O,Xn=new O,br=new O,ws=new O,Tr=new O;class ih{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pn.copy(this.origin).addScaledVector(this.direction,e),Pn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Er.copy(t).add(e).multiplyScalar(.5),Ts.copy(e).sub(t).normalize(),Xn.copy(this.origin).sub(Er);const s=t.distanceTo(e)*.5,a=-this.direction.dot(Ts),o=Xn.dot(this.direction),c=-Xn.dot(Ts),l=Xn.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=s*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Er).addScaledVector(Ts,d),f}intersectSphere(t,e){Pn.subVectors(t.center,this.origin);const n=Pn.dot(this.direction),i=Pn.dot(Pn)-n*n,s=t.radius*t.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(s=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Pn)!==null}intersectTriangle(t,e,n,i,s){br.subVectors(e,t),ws.subVectors(n,t),Tr.crossVectors(br,ws);let a=this.direction.dot(Tr),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Xn.subVectors(this.origin,t);const c=o*this.direction.dot(ws.crossVectors(Xn,ws));if(c<0)return null;const l=o*this.direction.dot(br.cross(Xn));if(l<0||c+l>a)return null;const h=-o*Xn.dot(Tr);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ae{constructor(t,e,n,i,s,a,o,c,l,h,u,d,f,g,_,m){ae.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,c,l,h,u,d,f,g,_,m)}set(t,e,n,i,s,a,o,c,l,h,u,d,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ae().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ri.setFromMatrixColumn(t,0).length(),s=1/Ri.setFromMatrixColumn(t,1).length(),a=1/Ri.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=a*h,f=a*u,g=o*h,_=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-_*l,e[9]=-o*c,e[2]=_-d*l,e[6]=g+f*l,e[10]=a*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d+_*o,e[4]=g*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=_+d*o,e[10]=a*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d-_*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const d=a*h,f=a*u,g=o*h,_=o*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=f*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const d=a*c,f=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=a*c,f=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sh,t,rh)}lookAt(t,e,n){const i=this.elements;return Ye.subVectors(t,e),Ye.lengthSq()===0&&(Ye.z=1),Ye.normalize(),qn.crossVectors(n,Ye),qn.lengthSq()===0&&(Math.abs(n.z)===1?Ye.x+=1e-4:Ye.z+=1e-4,Ye.normalize(),qn.crossVectors(n,Ye)),qn.normalize(),As.crossVectors(Ye,qn),i[0]=qn.x,i[4]=As.x,i[8]=Ye.x,i[1]=qn.y,i[5]=As.y,i[9]=Ye.y,i[2]=qn.z,i[6]=As.z,i[10]=Ye.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],S=n[3],y=n[7],M=n[11],P=n[15],A=i[0],R=i[4],I=i[8],T=i[12],E=i[1],C=i[5],V=i[9],F=i[13],Y=i[2],Z=i[6],X=i[10],Q=i[14],W=i[3],at=i[7],ft=i[11],Mt=i[15];return s[0]=a*A+o*E+c*Y+l*W,s[4]=a*R+o*C+c*Z+l*at,s[8]=a*I+o*V+c*X+l*ft,s[12]=a*T+o*F+c*Q+l*Mt,s[1]=h*A+u*E+d*Y+f*W,s[5]=h*R+u*C+d*Z+f*at,s[9]=h*I+u*V+d*X+f*ft,s[13]=h*T+u*F+d*Q+f*Mt,s[2]=g*A+_*E+m*Y+p*W,s[6]=g*R+_*C+m*Z+p*at,s[10]=g*I+_*V+m*X+p*ft,s[14]=g*T+_*F+m*Q+p*Mt,s[3]=S*A+y*E+M*Y+P*W,s[7]=S*R+y*C+M*Z+P*at,s[11]=S*I+y*V+M*X+P*ft,s[15]=S*T+y*F+M*Q+P*Mt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+s*c*u-i*l*u-s*o*d+n*l*d+i*o*f-n*c*f)+_*(+e*c*f-e*l*d+s*a*d-i*a*f+i*l*h-s*c*h)+m*(+e*l*u-e*o*f-s*a*u+n*a*f+s*o*h-n*l*h)+p*(-i*o*h-e*c*u+e*o*d+i*a*u-n*a*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],S=u*m*l-_*d*l+_*c*f-o*m*f-u*c*p+o*d*p,y=g*d*l-h*m*l-g*c*f+a*m*f+h*c*p-a*d*p,M=h*_*l-g*u*l+g*o*f-a*_*f-h*o*p+a*u*p,P=g*u*c-h*_*c-g*o*d+a*_*d+h*o*m-a*u*m,A=e*S+n*y+i*M+s*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return t[0]=S*R,t[1]=(_*d*s-u*m*s-_*i*f+n*m*f+u*i*p-n*d*p)*R,t[2]=(o*m*s-_*c*s+_*i*l-n*m*l-o*i*p+n*c*p)*R,t[3]=(u*c*s-o*d*s-u*i*l+n*d*l+o*i*f-n*c*f)*R,t[4]=y*R,t[5]=(h*m*s-g*d*s+g*i*f-e*m*f-h*i*p+e*d*p)*R,t[6]=(g*c*s-a*m*s-g*i*l+e*m*l+a*i*p-e*c*p)*R,t[7]=(a*d*s-h*c*s+h*i*l-e*d*l-a*i*f+e*c*f)*R,t[8]=M*R,t[9]=(g*u*s-h*_*s-g*n*f+e*_*f+h*n*p-e*u*p)*R,t[10]=(a*_*s-g*o*s+g*n*l-e*_*l-a*n*p+e*o*p)*R,t[11]=(h*o*s-a*u*s-h*n*l+e*u*l+a*n*f-e*o*f)*R,t[12]=P*R,t[13]=(h*_*i-g*u*i+g*n*d-e*_*d-h*n*m+e*u*m)*R,t[14]=(g*o*i-a*_*i-g*n*c+e*_*c+a*n*m-e*o*m)*R,t[15]=(a*u*i-h*o*i+h*n*c-e*u*c-a*n*d+e*o*d)*R,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,c=t.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,a=e._y,o=e._z,c=e._w,l=s+s,h=a+a,u=o+o,d=s*l,f=s*h,g=s*u,_=a*h,m=a*u,p=o*u,S=c*l,y=c*h,M=c*u,P=n.x,A=n.y,R=n.z;return i[0]=(1-(_+p))*P,i[1]=(f+M)*P,i[2]=(g-y)*P,i[3]=0,i[4]=(f-M)*A,i[5]=(1-(d+p))*A,i[6]=(m+S)*A,i[7]=0,i[8]=(g+y)*R,i[9]=(m-S)*R,i[10]=(1-(d+_))*R,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=Ri.set(i[0],i[1],i[2]).length();const a=Ri.set(i[4],i[5],i[6]).length(),o=Ri.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],cn.copy(this);const l=1/s,h=1/a,u=1/o;return cn.elements[0]*=l,cn.elements[1]*=l,cn.elements[2]*=l,cn.elements[4]*=h,cn.elements[5]*=h,cn.elements[6]*=h,cn.elements[8]*=u,cn.elements[9]*=u,cn.elements[10]*=u,e.setFromRotationMatrix(cn),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,a,o=Fn){const c=this.elements,l=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let f,g;if(o===Fn)f=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===rr)f=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=Fn){const c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(a-s),d=(e+t)*l,f=(n+i)*h;let g,_;if(o===Fn)g=(a+s)*u,_=-2*u;else if(o===rr)g=s*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ri=new O,cn=new ae,sh=new O(0,0,0),rh=new O(1,1,1),qn=new O,As=new O,Ye=new O,So=new ae,yo=new Jn;class xn{constructor(t=0,e=0,n=0,i=xn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ge(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return So.makeRotationFromQuaternion(t),this.setFromRotationMatrix(So,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yo.setFromEuler(this),this.setFromQuaternion(yo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xn.DEFAULT_ORDER="XYZ";class Uc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ah=0;const Eo=new O,Pi=new Jn,Ln=new ae,Cs=new O,rs=new O,oh=new O,ch=new Jn,bo=new O(1,0,0),To=new O(0,1,0),wo=new O(0,0,1),Ao={type:"added"},lh={type:"removed"},Li={type:"childadded",child:null},wr={type:"childremoved",child:null};class je extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ah++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=je.DEFAULT_UP.clone();const t=new O,e=new xn,n=new Jn,i=new O(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ae},normalMatrix:{value:new Ft}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=je.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Uc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Pi.setFromAxisAngle(t,e),this.quaternion.multiply(Pi),this}rotateOnWorldAxis(t,e){return Pi.setFromAxisAngle(t,e),this.quaternion.premultiply(Pi),this}rotateX(t){return this.rotateOnAxis(bo,t)}rotateY(t){return this.rotateOnAxis(To,t)}rotateZ(t){return this.rotateOnAxis(wo,t)}translateOnAxis(t,e){return Eo.copy(t).applyQuaternion(this.quaternion),this.position.add(Eo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bo,t)}translateY(t){return this.translateOnAxis(To,t)}translateZ(t){return this.translateOnAxis(wo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Cs.copy(t):Cs.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(rs,Cs,this.up):Ln.lookAt(Cs,rs,this.up),this.quaternion.setFromRotationMatrix(Ln),i&&(Ln.extractRotation(i.matrixWorld),Pi.setFromRotationMatrix(Ln),this.quaternion.premultiply(Pi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ao),Li.child=t,this.dispatchEvent(Li),Li.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lh),wr.child=t,this.dispatchEvent(wr),wr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ln),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ao),Li.child=t,this.dispatchEvent(Li),Li.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,t,oh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,ch,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(t.materials,this.material[c]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(s(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}je.DEFAULT_UP=new O(0,1,0);je.DEFAULT_MATRIX_AUTO_UPDATE=!0;je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ln=new O,Dn=new O,Ar=new O,Un=new O,Di=new O,Ui=new O,Co=new O,Cr=new O,Rr=new O,Pr=new O,Lr=new ve,Dr=new ve,Ur=new ve;class mn{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ln.subVectors(t,e),i.cross(ln);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){ln.subVectors(i,e),Dn.subVectors(n,e),Ar.subVectors(t,e);const a=ln.dot(ln),o=ln.dot(Dn),c=ln.dot(Ar),l=Dn.dot(Dn),h=Dn.dot(Ar),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(t,e,n,i,s,a,o,c){return this.getBarycoord(t,e,n,i,Un)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Un.x),c.addScaledVector(a,Un.y),c.addScaledVector(o,Un.z),c)}static getInterpolatedAttribute(t,e,n,i,s,a){return Lr.setScalar(0),Dr.setScalar(0),Ur.setScalar(0),Lr.fromBufferAttribute(t,e),Dr.fromBufferAttribute(t,n),Ur.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Lr,s.x),a.addScaledVector(Dr,s.y),a.addScaledVector(Ur,s.z),a}static isFrontFacing(t,e,n,i){return ln.subVectors(n,e),Dn.subVectors(t,e),ln.cross(Dn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ln.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),ln.cross(Dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return mn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return mn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return mn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return mn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return mn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let a,o;Di.subVectors(i,n),Ui.subVectors(s,n),Cr.subVectors(t,n);const c=Di.dot(Cr),l=Ui.dot(Cr);if(c<=0&&l<=0)return e.copy(n);Rr.subVectors(t,i);const h=Di.dot(Rr),u=Ui.dot(Rr);if(h>=0&&u<=h)return e.copy(i);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Di,a);Pr.subVectors(t,s);const f=Di.dot(Pr),g=Ui.dot(Pr);if(g>=0&&f<=g)return e.copy(s);const _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Ui,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Co.subVectors(s,i),o=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(Co,o);const p=1/(m+_+d);return a=_*p,o=d*p,e.copy(n).addScaledVector(Di,a).addScaledVector(Ui,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ic={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},Rs={h:0,s:0,l:0};function Ir(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class se{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,qt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=qt.workingColorSpace){if(t=ql(t,1),e=Ge(e,0,1),n=Ge(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Ir(a,s,t+1/3),this.g=Ir(a,s,t),this.b=Ir(a,s,t-1/3)}return qt.toWorkingColorSpace(this,i),this}setStyle(t,e=en){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){const n=Ic[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=On(t.r),this.g=On(t.g),this.b=On(t.b),this}copyLinearToSRGB(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return qt.fromWorkingColorSpace(Le.copy(this),t),Math.round(Ge(Le.r*255,0,255))*65536+Math.round(Ge(Le.g*255,0,255))*256+Math.round(Ge(Le.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qt.workingColorSpace){qt.fromWorkingColorSpace(Le.copy(this),e);const n=Le.r,i=Le.g,s=Le.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=qt.workingColorSpace){return qt.fromWorkingColorSpace(Le.copy(this),e),t.r=Le.r,t.g=Le.g,t.b=Le.b,t}getStyle(t=en){qt.fromWorkingColorSpace(Le.copy(this),t);const e=Le.r,n=Le.g,i=Le.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Yn),this.setHSL(Yn.h+t,Yn.s+e,Yn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Yn),t.getHSL(Rs);const n=_r(Yn.h,Rs.h,e),i=_r(Yn.s,Rs.s,e),s=_r(Yn.l,Rs.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Le=new se;se.NAMES=Ic;let hh=0;class hr extends Ji{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hh++}),this.uuid=_s(),this.name="",this.blending=Gi,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kr,this.blendDst=jr,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=Xi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ho,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bi,this.stencilZFail=bi,this.stencilZPass=bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Gi&&(n.blending=this.blending),this.side!==zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Kr&&(n.blendSrc=this.blendSrc),this.blendDst!==jr&&(n.blendDst=this.blendDst),this.blendEquation!==mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ho&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(e){const s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Nc extends hr{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Se=new O,Ps=new re;class _n{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=uo,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ps.fromBufferAttribute(this,e),Ps.applyMatrix3(t),this.setXY(e,Ps.x,Ps.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ns(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ke(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ns(e,this.array)),e}setX(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ns(e,this.array)),e}setY(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ns(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ns(e,this.array)),e}setW(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array),i=ke(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array),i=ke(i,this.array),s=ke(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==uo&&(t.usage=this.usage),t}}class Fc extends _n{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Za extends _n{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class nn extends _n{constructor(t,e,n){super(new Float32Array(t),e,n)}}let uh=0;const Qe=new ae,Nr=new je,Ii=new O,Ze=new Si,as=new Si,Ae=new O;class Qn extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uh++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pc(t)?Za:Fc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ft().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Qe.makeRotationFromQuaternion(t),this.applyMatrix4(Qe),this}rotateX(t){return Qe.makeRotationX(t),this.applyMatrix4(Qe),this}rotateY(t){return Qe.makeRotationY(t),this.applyMatrix4(Qe),this}rotateZ(t){return Qe.makeRotationZ(t),this.applyMatrix4(Qe),this}translate(t,e,n){return Qe.makeTranslation(t,e,n),this.applyMatrix4(Qe),this}scale(t,e,n){return Qe.makeScale(t,e,n),this.applyMatrix4(Qe),this}lookAt(t){return Nr.lookAt(t),Nr.updateMatrix(),this.applyMatrix4(Nr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ii).negate(),this.translate(Ii.x,Ii.y,Ii.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nn(n,3))}else{for(let n=0,i=e.count;n<i;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];Ze.setFromBufferAttribute(s),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,Ze.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,Ze.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(Ze.min),this.boundingBox.expandByPoint(Ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){const n=this.boundingSphere.center;if(Ze.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];as.setFromBufferAttribute(o),this.morphTargetsRelative?(Ae.addVectors(Ze.min,as.min),Ze.expandByPoint(Ae),Ae.addVectors(Ze.max,as.max),Ze.expandByPoint(Ae)):(Ze.expandByPoint(as.min),Ze.expandByPoint(as.max))}Ze.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)Ae.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ae));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ae.fromBufferAttribute(o,l),c&&(Ii.fromBufferAttribute(t,l),Ae.add(Ii)),i=Math.max(i,n.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _n(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let I=0;I<n.count;I++)o[I]=new O,c[I]=new O;const l=new O,h=new O,u=new O,d=new re,f=new re,g=new re,_=new O,m=new O;function p(I,T,E){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,E),d.fromBufferAttribute(s,I),f.fromBufferAttribute(s,T),g.fromBufferAttribute(s,E),h.sub(l),u.sub(l),f.sub(d),g.sub(d);const C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(C),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),o[I].add(_),o[T].add(_),o[E].add(_),c[I].add(m),c[T].add(m),c[E].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let I=0,T=S.length;I<T;++I){const E=S[I],C=E.start,V=E.count;for(let F=C,Y=C+V;F<Y;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const y=new O,M=new O,P=new O,A=new O;function R(I){P.fromBufferAttribute(i,I),A.copy(P);const T=o[I];y.copy(T),y.sub(P.multiplyScalar(P.dot(T))).normalize(),M.crossVectors(A,T);const C=M.dot(c[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,C)}for(let I=0,T=S.length;I<T;++I){const E=S[I],C=E.start,V=E.count;for(let F=C,Y=C+V;F<Y;F+=3)R(t.getX(F+0)),R(t.getX(F+1)),R(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _n(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new O,s=new O,a=new O,o=new O,c=new O,l=new O,h=new O,u=new O;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h);let f=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new _n(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Qn,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=t(c,n);e.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const s=t.morphAttributes;for(const l in s){const h=[],u=s[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ro=new ae,si=new ih,Ls=new xs,Po=new O,Ds=new O,Us=new O,Is=new O,Fr=new O,Ns=new O,Lo=new O,Fs=new O;class Ve extends je{constructor(t=new Qn,e=new Nc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(s&&o){Ns.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=o[c],u=s[c];h!==0&&(Fr.fromBufferAttribute(u,t),a?Ns.addScaledVector(Fr,h):Ns.addScaledVector(Fr.sub(e),h))}e.add(Ns)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ls.copy(n.boundingSphere),Ls.applyMatrix4(s),si.copy(t.ray).recast(t.near),!(Ls.containsPoint(si.origin)===!1&&(si.intersectSphere(Ls,Po)===null||si.origin.distanceToSquared(Po)>(t.far-t.near)**2))&&(Ro.copy(s).invert(),si.copy(t.ray).applyMatrix4(Ro),!(n.boundingBox!==null&&si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,si)))}_computeIntersections(t,e,n){let i;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],S=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=S,P=y;M<P;M+=3){const A=o.getX(M),R=o.getX(M+1),I=o.getX(M+2);i=Os(this,p,t,n,l,h,u,A,R,I),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const S=o.getX(m),y=o.getX(m+1),M=o.getX(m+2);i=Os(this,a,t,n,l,h,u,S,y,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],S=Math.max(m.start,f.start),y=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let M=S,P=y;M<P;M+=3){const A=M,R=M+1,I=M+2;i=Os(this,p,t,n,l,h,u,A,R,I),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const S=m,y=m+1,M=m+2;i=Os(this,a,t,n,l,h,u,S,y,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function dh(r,t,e,n,i,s,a,o){let c;if(t.side===We?c=n.intersectTriangle(a,s,i,!0,o):c=n.intersectTriangle(i,s,a,t.side===zn,o),c===null)return null;Fs.copy(o),Fs.applyMatrix4(r.matrixWorld);const l=e.ray.origin.distanceTo(Fs);return l<e.near||l>e.far?null:{distance:l,point:Fs.clone(),object:r}}function Os(r,t,e,n,i,s,a,o,c,l){r.getVertexPosition(o,Ds),r.getVertexPosition(c,Us),r.getVertexPosition(l,Is);const h=dh(r,t,e,n,Ds,Us,Is,Lo);if(h){const u=new O;mn.getBarycoord(Lo,Ds,Us,Is,u),i&&(h.uv=mn.getInterpolatedAttribute(i,o,c,l,u,new re)),s&&(h.uv1=mn.getInterpolatedAttribute(s,o,c,l,u,new re)),a&&(h.normal=mn.getInterpolatedAttribute(a,o,c,l,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new O,materialIndex:0};mn.getNormal(Ds,Us,Is,d.normal),h.face=d,h.barycoord=u}return h}class yi extends Qn{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new nn(l,3)),this.setAttribute("normal",new nn(h,3)),this.setAttribute("uv",new nn(u,2));function g(_,m,p,S,y,M,P,A,R,I,T){const E=M/R,C=P/I,V=M/2,F=P/2,Y=A/2,Z=R+1,X=I+1;let Q=0,W=0;const at=new O;for(let ft=0;ft<X;ft++){const Mt=ft*C-F;for(let Bt=0;Bt<Z;Bt++){const Qt=Bt*E-V;at[_]=Qt*S,at[m]=Mt*y,at[p]=Y,l.push(at.x,at.y,at.z),at[_]=0,at[m]=0,at[p]=A>0?1:-1,h.push(at.x,at.y,at.z),u.push(Bt/R),u.push(1-ft/I),Q+=1}}for(let ft=0;ft<I;ft++)for(let Mt=0;Mt<R;Mt++){const Bt=d+Mt+Z*ft,Qt=d+Mt+Z*(ft+1),G=d+(Mt+1)+Z*(ft+1),j=d+(Mt+1)+Z*ft;c.push(Bt,Qt,j),c.push(Qt,G,j),W+=6}o.addGroup(f,W,T),f+=W,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ji(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function ze(r){const t={};for(let e=0;e<r.length;e++){const n=ji(r[e]);for(const i in n)t[i]=n[i]}return t}function fh(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Oc(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qt.workingColorSpace}const ph={clone:ji,merge:ze};var mh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ce extends hr{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mh,this.fragmentShader=gh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ji(t.uniforms),this.uniformsGroups=fh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class zc extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=Fn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Zn=new O,Do=new re,Uo=new re;class pn extends zc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ia*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(gr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ia*2*Math.atan(Math.tan(gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z),Zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z)}getViewSize(t,e){return this.getViewBounds(t,Do,Uo),e.subVectors(Uo,Do)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(gr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ni=-90,Fi=1;class _h extends je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new pn(Ni,Fi,t,e);i.layers=this.layers,this.add(i);const s=new pn(Ni,Fi,t,e);s.layers=this.layers,this.add(s);const a=new pn(Ni,Fi,t,e);a.layers=this.layers,this.add(a);const o=new pn(Ni,Fi,t,e);o.layers=this.layers,this.add(o);const c=new pn(Ni,Fi,t,e);c.layers=this.layers,this.add(c);const l=new pn(Ni,Fi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,c]=e;for(const l of e)this.remove(l);if(t===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Bc extends Oe{constructor(t,e,n,i,s,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:qi,super(t,e,n,i,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class xh extends $n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Bc(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:bn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new yi(5,5,5),s=new Ce({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:Kn});s.uniforms.tEquirect.value=e;const a=new Ve(i,s),o=e.minFilter;return e.minFilter===xi&&(e.minFilter=bn),new _h(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}const Or=new O,vh=new O,Mh=new Ft;class ui{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Or.subVectors(n,e).cross(vh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Or),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Mh.getNormalMatrix(t),i=this.coplanarPoint(Or).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ri=new xs,zs=new O;class kc{constructor(t=new ui,e=new ui,n=new ui,i=new ui,s=new ui,a=new ui){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fn){const n=this.planes,i=t.elements,s=i[0],a=i[1],o=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],S=i[13],y=i[14],M=i[15];if(n[0].setComponents(c-s,d-l,m-f,M-p).normalize(),n[1].setComponents(c+s,d+l,m+f,M+p).normalize(),n[2].setComponents(c+a,d+h,m+g,M+S).normalize(),n[3].setComponents(c-a,d-h,m-g,M-S).normalize(),n[4].setComponents(c-o,d-u,m-_,M-y).normalize(),e===Fn)n[5].setComponents(c+o,d+u,m+_,M+y).normalize();else if(e===rr)n[5].setComponents(o,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ri)}intersectsSprite(t){return ri.center.set(0,0,0),ri.radius=.7071067811865476,ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(ri)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(zs.x=i.normal.x>0?t.max.x:t.min.x,zs.y=i.normal.y>0?t.max.y:t.min.y,zs.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(zs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Hc(){let r=null,t=!1,e=null,n=null;function i(s,a){e(s,a),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Sh(r){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,d=r.createBuffer();r.bindBuffer(c,d),r.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=r.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=r.SHORT;else if(l instanceof Uint32Array)f=r.UNSIGNED_INT;else if(l instanceof Int32Array)f=r.INT;else if(l instanceof Int8Array)f=r.BYTE;else if(l instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(r.bindBuffer(l,o),u.length===0)r.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];r.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(r.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:s,update:a}}class kn extends Qn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=t/o,d=e/c,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const S=p*d-a;for(let y=0;y<l;y++){const M=y*u-s;g.push(M,-S,0),_.push(0,0,1),m.push(y/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<o;S++){const y=S+l*p,M=S+l*(p+1),P=S+1+l*(p+1),A=S+1+l*p;f.push(y,M,A),f.push(M,P,A)}this.setIndex(f),this.setAttribute("position",new nn(g,3)),this.setAttribute("normal",new nn(_,3)),this.setAttribute("uv",new nn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kn(t.width,t.height,t.widthSegments,t.heightSegments)}}var yh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Eh=`#ifdef USE_ALPHAHASH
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
#endif`,bh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Th=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ah=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ch=`#ifdef USE_AOMAP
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
#endif`,Rh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ph=`#ifdef USE_BATCHING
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
#endif`,Lh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Uh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ih=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nh=`#ifdef USE_IRIDESCENCE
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
#endif`,Fh=`#ifdef USE_BUMPMAP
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
#endif`,Oh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Xh=`#define PI 3.141592653589793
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
} // validated`,qh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Yh=`vec3 transformedNormal = objectNormal;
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
#endif`,Zh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$h=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tu=`#ifdef USE_ENVMAP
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
#endif`,eu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,nu=`#ifdef USE_ENVMAP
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
#endif`,iu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,su=`#ifdef USE_ENVMAP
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
#endif`,ru=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,au=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ou=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lu=`#ifdef USE_GRADIENTMAP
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
}`,hu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,du=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fu=`uniform bool receiveShadow;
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
#endif`,pu=`#ifdef USE_ENVMAP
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
#endif`,mu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_u=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vu=`PhysicalMaterial material;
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
#endif`,Mu=`struct PhysicalMaterial {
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
}`,Su=`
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
#endif`,yu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Eu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bu=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tu=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Au=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ru=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lu=`#if defined( USE_POINTS_UV )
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
#endif`,Du=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Uu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Iu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ou=`#ifdef USE_MORPHTARGETS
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
#endif`,zu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ku=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wu=`#ifdef USE_NORMALMAP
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
#endif`,Xu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ku=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ju=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$u=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ju=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,td=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ed=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,id=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ad=`float getShadowMask() {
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
}`,od=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cd=`#ifdef USE_SKINNING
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
#endif`,ld=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hd=`#ifdef USE_SKINNING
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
#endif`,ud=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,md=`#ifdef USE_TRANSMISSION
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
#endif`,gd=`#ifdef USE_TRANSMISSION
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
#endif`,_d=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Md=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Sd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yd=`uniform sampler2D t2D;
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
}`,Ed=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Td=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ad=`#include <common>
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
}`,Cd=`#if DEPTH_PACKING == 3200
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
}`,Rd=`#define DISTANCE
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
}`,Pd=`#define DISTANCE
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
}`,Ld=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ud=`uniform float scale;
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
}`,Id=`uniform vec3 diffuse;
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
}`,Nd=`#include <common>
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
}`,Fd=`uniform vec3 diffuse;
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
}`,Od=`#define LAMBERT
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
}`,zd=`#define LAMBERT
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
}`,Bd=`#define MATCAP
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
}`,kd=`#define MATCAP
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
}`,Hd=`#define NORMAL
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
}`,Gd=`#define NORMAL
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
}`,Vd=`#define PHONG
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
}`,Wd=`#define PHONG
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
}`,Xd=`#define STANDARD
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
}`,qd=`#define STANDARD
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
}`,Yd=`#define TOON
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
}`,Zd=`#define TOON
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
}`,Kd=`uniform float size;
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
}`,jd=`uniform vec3 diffuse;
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
}`,$d=`#include <common>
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
}`,Jd=`uniform vec3 color;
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
}`,Qd=`uniform float rotation;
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
}`,tf=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:yh,alphahash_pars_fragment:Eh,alphamap_fragment:bh,alphamap_pars_fragment:Th,alphatest_fragment:wh,alphatest_pars_fragment:Ah,aomap_fragment:Ch,aomap_pars_fragment:Rh,batching_pars_vertex:Ph,batching_vertex:Lh,begin_vertex:Dh,beginnormal_vertex:Uh,bsdfs:Ih,iridescence_fragment:Nh,bumpmap_pars_fragment:Fh,clipping_planes_fragment:Oh,clipping_planes_pars_fragment:zh,clipping_planes_pars_vertex:Bh,clipping_planes_vertex:kh,color_fragment:Hh,color_pars_fragment:Gh,color_pars_vertex:Vh,color_vertex:Wh,common:Xh,cube_uv_reflection_fragment:qh,defaultnormal_vertex:Yh,displacementmap_pars_vertex:Zh,displacementmap_vertex:Kh,emissivemap_fragment:jh,emissivemap_pars_fragment:$h,colorspace_fragment:Jh,colorspace_pars_fragment:Qh,envmap_fragment:tu,envmap_common_pars_fragment:eu,envmap_pars_fragment:nu,envmap_pars_vertex:iu,envmap_physical_pars_fragment:pu,envmap_vertex:su,fog_vertex:ru,fog_pars_vertex:au,fog_fragment:ou,fog_pars_fragment:cu,gradientmap_pars_fragment:lu,lightmap_pars_fragment:hu,lights_lambert_fragment:uu,lights_lambert_pars_fragment:du,lights_pars_begin:fu,lights_toon_fragment:mu,lights_toon_pars_fragment:gu,lights_phong_fragment:_u,lights_phong_pars_fragment:xu,lights_physical_fragment:vu,lights_physical_pars_fragment:Mu,lights_fragment_begin:Su,lights_fragment_maps:yu,lights_fragment_end:Eu,logdepthbuf_fragment:bu,logdepthbuf_pars_fragment:Tu,logdepthbuf_pars_vertex:wu,logdepthbuf_vertex:Au,map_fragment:Cu,map_pars_fragment:Ru,map_particle_fragment:Pu,map_particle_pars_fragment:Lu,metalnessmap_fragment:Du,metalnessmap_pars_fragment:Uu,morphinstance_vertex:Iu,morphcolor_vertex:Nu,morphnormal_vertex:Fu,morphtarget_pars_vertex:Ou,morphtarget_vertex:zu,normal_fragment_begin:Bu,normal_fragment_maps:ku,normal_pars_fragment:Hu,normal_pars_vertex:Gu,normal_vertex:Vu,normalmap_pars_fragment:Wu,clearcoat_normal_fragment_begin:Xu,clearcoat_normal_fragment_maps:qu,clearcoat_pars_fragment:Yu,iridescence_pars_fragment:Zu,opaque_fragment:Ku,packing:ju,premultiplied_alpha_fragment:$u,project_vertex:Ju,dithering_fragment:Qu,dithering_pars_fragment:td,roughnessmap_fragment:ed,roughnessmap_pars_fragment:nd,shadowmap_pars_fragment:id,shadowmap_pars_vertex:sd,shadowmap_vertex:rd,shadowmask_pars_fragment:ad,skinbase_vertex:od,skinning_pars_vertex:cd,skinning_vertex:ld,skinnormal_vertex:hd,specularmap_fragment:ud,specularmap_pars_fragment:dd,tonemapping_fragment:fd,tonemapping_pars_fragment:pd,transmission_fragment:md,transmission_pars_fragment:gd,uv_pars_fragment:_d,uv_pars_vertex:xd,uv_vertex:vd,worldpos_vertex:Md,background_vert:Sd,background_frag:yd,backgroundCube_vert:Ed,backgroundCube_frag:bd,cube_vert:Td,cube_frag:wd,depth_vert:Ad,depth_frag:Cd,distanceRGBA_vert:Rd,distanceRGBA_frag:Pd,equirect_vert:Ld,equirect_frag:Dd,linedashed_vert:Ud,linedashed_frag:Id,meshbasic_vert:Nd,meshbasic_frag:Fd,meshlambert_vert:Od,meshlambert_frag:zd,meshmatcap_vert:Bd,meshmatcap_frag:kd,meshnormal_vert:Hd,meshnormal_frag:Gd,meshphong_vert:Vd,meshphong_frag:Wd,meshphysical_vert:Xd,meshphysical_frag:qd,meshtoon_vert:Yd,meshtoon_frag:Zd,points_vert:Kd,points_frag:jd,shadow_vert:$d,shadow_frag:Jd,sprite_vert:Qd,sprite_frag:tf},rt={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},yn={basic:{uniforms:ze([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:ze([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new se(0)}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:ze([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:ze([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:ze([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new se(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:ze([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:ze([rt.points,rt.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:ze([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:ze([rt.common,rt.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:ze([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:ze([rt.sprite,rt.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distanceRGBA:{uniforms:ze([rt.common,rt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distanceRGBA_vert,fragmentShader:zt.distanceRGBA_frag},shadow:{uniforms:ze([rt.lights,rt.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};yn.physical={uniforms:ze([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};const Bs={r:0,b:0,g:0},ai=new xn,ef=new ae;function nf(r,t,e,n,i,s,a){const o=new se(0);let c=s===!0?0:1,l,h,u=null,d=0,f=null;function g(S){let y=S.isScene===!0?S.background:null;return y&&y.isTexture&&(y=(S.backgroundBlurriness>0?e:t).get(y)),y}function _(S){let y=!1;const M=g(S);M===null?p(o,c):M&&M.isColor&&(p(M,1),y=!0);const P=r.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(S,y){const M=g(y);M&&(M.isCubeTexture||M.mapping===cr)?(h===void 0&&(h=new Ve(new yi(1,1,1),new Ce({name:"BackgroundCubeMaterial",uniforms:ji(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ai.copy(y.backgroundRotation),ai.x*=-1,ai.y*=-1,ai.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ai.y*=-1,ai.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ef.makeRotationFromEuler(ai)),h.material.toneMapped=qt.getTransfer(M.colorSpace)!==ie,(u!==M||d!==M.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,f=r.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ve(new kn(2,2),new Ce({name:"BackgroundMaterial",uniforms:ji(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=qt.getTransfer(M.colorSpace)!==ie,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,u=M,d=M.version,f=r.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,y){S.getRGB(Bs,Oc(r)),n.buffers.color.setClear(Bs.r,Bs.g,Bs.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(S,y=1){o.set(S),c=y,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(o,c)},render:_,addToRenderList:m}}function sf(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,a=!1;function o(E,C,V,F,Y){let Z=!1;const X=u(F,V,C);s!==X&&(s=X,l(s.object)),Z=f(E,F,V,Y),Z&&g(E,F,V,Y),Y!==null&&t.update(Y,r.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,M(E,C,V,F),Y!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function c(){return r.createVertexArray()}function l(E){return r.bindVertexArray(E)}function h(E){return r.deleteVertexArray(E)}function u(E,C,V){const F=V.wireframe===!0;let Y=n[E.id];Y===void 0&&(Y={},n[E.id]=Y);let Z=Y[C.id];Z===void 0&&(Z={},Y[C.id]=Z);let X=Z[F];return X===void 0&&(X=d(c()),Z[F]=X),X}function d(E){const C=[],V=[],F=[];for(let Y=0;Y<e;Y++)C[Y]=0,V[Y]=0,F[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:V,attributeDivisors:F,object:E,attributes:{},index:null}}function f(E,C,V,F){const Y=s.attributes,Z=C.attributes;let X=0;const Q=V.getAttributes();for(const W in Q)if(Q[W].location>=0){const ft=Y[W];let Mt=Z[W];if(Mt===void 0&&(W==="instanceMatrix"&&E.instanceMatrix&&(Mt=E.instanceMatrix),W==="instanceColor"&&E.instanceColor&&(Mt=E.instanceColor)),ft===void 0||ft.attribute!==Mt||Mt&&ft.data!==Mt.data)return!0;X++}return s.attributesNum!==X||s.index!==F}function g(E,C,V,F){const Y={},Z=C.attributes;let X=0;const Q=V.getAttributes();for(const W in Q)if(Q[W].location>=0){let ft=Z[W];ft===void 0&&(W==="instanceMatrix"&&E.instanceMatrix&&(ft=E.instanceMatrix),W==="instanceColor"&&E.instanceColor&&(ft=E.instanceColor));const Mt={};Mt.attribute=ft,ft&&ft.data&&(Mt.data=ft.data),Y[W]=Mt,X++}s.attributes=Y,s.attributesNum=X,s.index=F}function _(){const E=s.newAttributes;for(let C=0,V=E.length;C<V;C++)E[C]=0}function m(E){p(E,0)}function p(E,C){const V=s.newAttributes,F=s.enabledAttributes,Y=s.attributeDivisors;V[E]=1,F[E]===0&&(r.enableVertexAttribArray(E),F[E]=1),Y[E]!==C&&(r.vertexAttribDivisor(E,C),Y[E]=C)}function S(){const E=s.newAttributes,C=s.enabledAttributes;for(let V=0,F=C.length;V<F;V++)C[V]!==E[V]&&(r.disableVertexAttribArray(V),C[V]=0)}function y(E,C,V,F,Y,Z,X){X===!0?r.vertexAttribIPointer(E,C,V,Y,Z):r.vertexAttribPointer(E,C,V,F,Y,Z)}function M(E,C,V,F){_();const Y=F.attributes,Z=V.getAttributes(),X=C.defaultAttributeValues;for(const Q in Z){const W=Z[Q];if(W.location>=0){let at=Y[Q];if(at===void 0&&(Q==="instanceMatrix"&&E.instanceMatrix&&(at=E.instanceMatrix),Q==="instanceColor"&&E.instanceColor&&(at=E.instanceColor)),at!==void 0){const ft=at.normalized,Mt=at.itemSize,Bt=t.get(at);if(Bt===void 0)continue;const Qt=Bt.buffer,G=Bt.type,j=Bt.bytesPerElement,ot=G===r.INT||G===r.UNSIGNED_INT||at.gpuType===Ha;if(at.isInterleavedBufferAttribute){const st=at.data,At=st.stride,Dt=at.offset;if(st.isInstancedInterleavedBuffer){for(let Ht=0;Ht<W.locationSize;Ht++)p(W.location+Ht,st.meshPerAttribute);E.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Ht=0;Ht<W.locationSize;Ht++)m(W.location+Ht);r.bindBuffer(r.ARRAY_BUFFER,Qt);for(let Ht=0;Ht<W.locationSize;Ht++)y(W.location+Ht,Mt/W.locationSize,G,ft,At*j,(Dt+Mt/W.locationSize*Ht)*j,ot)}else{if(at.isInstancedBufferAttribute){for(let st=0;st<W.locationSize;st++)p(W.location+st,at.meshPerAttribute);E.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let st=0;st<W.locationSize;st++)m(W.location+st);r.bindBuffer(r.ARRAY_BUFFER,Qt);for(let st=0;st<W.locationSize;st++)y(W.location+st,Mt/W.locationSize,G,ft,Mt*j,Mt/W.locationSize*st*j,ot)}}else if(X!==void 0){const ft=X[Q];if(ft!==void 0)switch(ft.length){case 2:r.vertexAttrib2fv(W.location,ft);break;case 3:r.vertexAttrib3fv(W.location,ft);break;case 4:r.vertexAttrib4fv(W.location,ft);break;default:r.vertexAttrib1fv(W.location,ft)}}}}S()}function P(){I();for(const E in n){const C=n[E];for(const V in C){const F=C[V];for(const Y in F)h(F[Y].object),delete F[Y];delete C[V]}delete n[E]}}function A(E){if(n[E.id]===void 0)return;const C=n[E.id];for(const V in C){const F=C[V];for(const Y in F)h(F[Y].object),delete F[Y];delete C[V]}delete n[E.id]}function R(E){for(const C in n){const V=n[C];if(V[E.id]===void 0)continue;const F=V[E.id];for(const Y in F)h(F[Y].object),delete F[Y];delete V[E.id]}}function I(){T(),a=!0,s!==i&&(s=i,l(s.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:T,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function rf(r,t,e){let n;function i(l){n=l}function s(l,h){r.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(r.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)a(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function af(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(R){return!(R!==gn&&n.convert(R)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const I=R===gs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Bn&&n.convert(R)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Tn&&!I)}function c(R){if(R==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),S=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),M=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,A=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:P,maxSamples:A}}function of(r){const t=this;let e=null,n=0,i=!1,s=!1;const a=new ui,o=new Ft,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):l();else{const S=s?0:n,y=S*4;let M=p.clippingState||null;c.value=M,M=h(g,d,y,f);for(let P=0;P!==y;++P)M[P]=e[P];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=f+_*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,M=f;y!==_;++y,M+=4)a.copy(u[y]).applyMatrix4(S,o),a.normal.toArray(m,M),m[M+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function cf(r){let t=new WeakMap;function e(a,o){return o===sa?a.mapping=qi:o===ra&&(a.mapping=Yi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===sa||o===ra)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new xh(c.height);return l.fromEquirectangularTexture(r,a),t.set(a,l),a.addEventListener("dispose",i),e(l.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class Na extends zc{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Hi=4,Io=[.125,.215,.35,.446,.526,.582],gi=20,zr=new Na,No=new se;let Br=null,kr=0,Hr=0,Gr=!1;const di=(1+Math.sqrt(5))/2,Oi=1/di,Fo=[new O(-di,Oi,0),new O(di,Oi,0),new O(-Oi,0,di),new O(Oi,0,di),new O(0,di,-Oi),new O(0,di,Oi),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)];class Oo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Br=this._renderer.getRenderTarget(),kr=this._renderer.getActiveCubeFace(),Hr=this._renderer.getActiveMipmapLevel(),Gr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ko(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Br,kr,Hr),this._renderer.xr.enabled=Gr,t.scissorTest=!1,ks(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qi||t.mapping===Yi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Br=this._renderer.getRenderTarget(),kr=this._renderer.getActiveCubeFace(),Hr=this._renderer.getActiveMipmapLevel(),Gr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:gs,format:gn,colorSpace:Mi,depthBuffer:!1},i=zo(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zo(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lf(s)),this._blurMaterial=hf(s,t,e)}return i}_compileMaterial(t){const e=new Ve(this._lodPlanes[0],t);this._renderer.compile(e,zr)}_sceneToCubeUV(t,e,n,i){const o=new pn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(No),h.toneMapping=jn,h.autoClear=!1;const f=new Nc({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1}),g=new Ve(new yi,f);let _=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(No),_=!0);for(let p=0;p<6;p++){const S=p%3;S===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):S===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));const y=this._cubeSize;ks(i,S*y,p>2?y:0,y,y),h.setRenderTarget(i),_&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===qi||t.mapping===Yi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ko()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bo());const s=i?this._cubemapMaterial:this._equirectMaterial,a=new Ve(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const c=this._cubeSize;ks(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,zr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Fo[(i-s-1)%Fo.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",s),this._halfBlur(a,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ve(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*gi-1),_=s/g,m=isFinite(s)?1+Math.floor(h*_):gi;m>gi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${gi}`);const p=[];let S=0;for(let R=0;R<gi;++R){const I=R/_,T=Math.exp(-I*I/2);p.push(T),R===0?S+=T:R<m&&(S+=2*T)}for(let R=0;R<p.length;R++)p[R]=p[R]/S;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;const M=this._sizeLods[i],P=3*M*(i>y-Hi?i-y+Hi:0),A=4*(this._cubeSize-M);ks(e,P,A,3*M,2*M),c.setRenderTarget(e),c.render(u,zr)}}function lf(r){const t=[],e=[],n=[];let i=r;const s=r-Hi+1+Io.length;for(let a=0;a<s;a++){const o=Math.pow(2,i);e.push(o);let c=1/o;a>r-Hi?c=Io[a-r+Hi-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,S=new Float32Array(_*g*f),y=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let A=0;A<f;A++){const R=A%3*2/3-1,I=A>2?0:-1,T=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];S.set(T,_*g*A),y.set(d,m*g*A);const E=[A,A,A,A,A,A];M.set(E,p*g*A)}const P=new Qn;P.setAttribute("position",new _n(S,_)),P.setAttribute("uv",new _n(y,m)),P.setAttribute("faceIndex",new _n(M,p)),t.push(P),i>Hi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function zo(r,t,e){const n=new $n(r,t,e);return n.texture.mapping=cr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ks(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function hf(r,t,e){const n=new Float32Array(gi),i=new O(0,1,0);return new Ce({name:"SphericalGaussianBlur",defines:{n:gi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ka(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Bo(){return new Ce({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ka(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function ko(){return new Ce({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ka(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Ka(){return`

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
	`}function uf(r){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===sa||c===ra,h=c===qi||c===Yi;if(l||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Oo(r)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return l&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Oo(r)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function i(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function s(o){const c=o.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function df(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&ls("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function ff(r,t,e,n){const i={},s=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const _=d.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}d.removeEventListener("dispose",a),delete i[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const g in d)t.update(d[g],r.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const _=f[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],r.ARRAY_BUFFER)}}function l(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const S=f.array;_=f.version;for(let y=0,M=S.length;y<M;y+=3){const P=S[y+0],A=S[y+1],R=S[y+2];d.push(P,A,A,R,R,P)}}else if(g!==void 0){const S=g.array;_=g.version;for(let y=0,M=S.length/3-1;y<M;y+=3){const P=y+0,A=y+1,R=y+2;d.push(P,A,A,R,R,P)}}else return;const m=new(Pc(d)?Za:Fc)(d,1);m.version=_;const p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return s.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function pf(r,t,e){let n;function i(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function c(d,f){r.drawElements(n,f,s,d*a),e.update(f,n,1)}function l(d,f,g){g!==0&&(r.drawElementsInstanced(n,f,s,d*a,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,_,0,g);let p=0;for(let S=0;S<g;S++)p+=f[S]*_[S];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function mf(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function gf(r,t,e){const n=new WeakMap,i=new ve;function s(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let E=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",E)};var f=E;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let M=0;g===!0&&(M=1),_===!0&&(M=2),m===!0&&(M=3);let P=o.attributes.position.count*M,A=1;P>t.maxTextureSize&&(A=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const R=new Float32Array(P*A*4*u),I=new Dc(R,P,A,u);I.type=Tn,I.needsUpdate=!0;const T=M*4;for(let C=0;C<u;C++){const V=p[C],F=S[C],Y=y[C],Z=P*A*4*C;for(let X=0;X<V.count;X++){const Q=X*T;g===!0&&(i.fromBufferAttribute(V,X),R[Z+Q+0]=i.x,R[Z+Q+1]=i.y,R[Z+Q+2]=i.z,R[Z+Q+3]=0),_===!0&&(i.fromBufferAttribute(F,X),R[Z+Q+4]=i.x,R[Z+Q+5]=i.y,R[Z+Q+6]=i.z,R[Z+Q+7]=0),m===!0&&(i.fromBufferAttribute(Y,X),R[Z+Q+8]=i.x,R[Z+Q+9]=i.y,R[Z+Q+10]=i.z,R[Z+Q+11]=Y.itemSize===4?i.w:1)}}d={count:u,texture:I,size:new re(P,A)},n.set(o,d),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(r,"morphTargetBaseInfluence",_),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function _f(r,t,e,n){let i=new WeakMap;function s(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function a(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:a}}class ja extends Oe{constructor(t,e,n,i,s,a,o,c,l,h=Vi){if(h!==Vi&&h!==Ki)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Vi&&(n=vi),n===void 0&&h===Ki&&(n=Zi),super(null,i,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:be,this.minFilter=c!==void 0?c:be,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Gc=new Oe,Ho=new ja(1,1),Vc=new Dc,Wc=new eh,Xc=new Bc,Go=[],Vo=[],Wo=new Float32Array(16),Xo=new Float32Array(9),qo=new Float32Array(4);function Qi(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=Go[i];if(s===void 0&&(s=new Float32Array(i),Go[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function Te(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function we(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function ur(r,t){let e=Vo[t];e===void 0&&(e=new Int32Array(t),Vo[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function xf(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function vf(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;r.uniform2fv(this.addr,t),we(e,t)}}function Mf(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;r.uniform3fv(this.addr,t),we(e,t)}}function Sf(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;r.uniform4fv(this.addr,t),we(e,t)}}function yf(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),we(e,t)}else{if(Te(e,n))return;qo.set(n),r.uniformMatrix2fv(this.addr,!1,qo),we(e,n)}}function Ef(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),we(e,t)}else{if(Te(e,n))return;Xo.set(n),r.uniformMatrix3fv(this.addr,!1,Xo),we(e,n)}}function bf(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),we(e,t)}else{if(Te(e,n))return;Wo.set(n),r.uniformMatrix4fv(this.addr,!1,Wo),we(e,n)}}function Tf(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function wf(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;r.uniform2iv(this.addr,t),we(e,t)}}function Af(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;r.uniform3iv(this.addr,t),we(e,t)}}function Cf(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;r.uniform4iv(this.addr,t),we(e,t)}}function Rf(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Pf(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;r.uniform2uiv(this.addr,t),we(e,t)}}function Lf(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;r.uniform3uiv(this.addr,t),we(e,t)}}function Df(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;r.uniform4uiv(this.addr,t),we(e,t)}}function Uf(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Ho.compareFunction=Rc,s=Ho):s=Gc,e.setTexture2D(t||s,i)}function If(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Wc,i)}function Nf(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Xc,i)}function Ff(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Vc,i)}function Of(r){switch(r){case 5126:return xf;case 35664:return vf;case 35665:return Mf;case 35666:return Sf;case 35674:return yf;case 35675:return Ef;case 35676:return bf;case 5124:case 35670:return Tf;case 35667:case 35671:return wf;case 35668:case 35672:return Af;case 35669:case 35673:return Cf;case 5125:return Rf;case 36294:return Pf;case 36295:return Lf;case 36296:return Df;case 35678:case 36198:case 36298:case 36306:case 35682:return Uf;case 35679:case 36299:case 36307:return If;case 35680:case 36300:case 36308:case 36293:return Nf;case 36289:case 36303:case 36311:case 36292:return Ff}}function zf(r,t){r.uniform1fv(this.addr,t)}function Bf(r,t){const e=Qi(t,this.size,2);r.uniform2fv(this.addr,e)}function kf(r,t){const e=Qi(t,this.size,3);r.uniform3fv(this.addr,e)}function Hf(r,t){const e=Qi(t,this.size,4);r.uniform4fv(this.addr,e)}function Gf(r,t){const e=Qi(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Vf(r,t){const e=Qi(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Wf(r,t){const e=Qi(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Xf(r,t){r.uniform1iv(this.addr,t)}function qf(r,t){r.uniform2iv(this.addr,t)}function Yf(r,t){r.uniform3iv(this.addr,t)}function Zf(r,t){r.uniform4iv(this.addr,t)}function Kf(r,t){r.uniform1uiv(this.addr,t)}function jf(r,t){r.uniform2uiv(this.addr,t)}function $f(r,t){r.uniform3uiv(this.addr,t)}function Jf(r,t){r.uniform4uiv(this.addr,t)}function Qf(r,t,e){const n=this.cache,i=t.length,s=ur(e,i);Te(n,s)||(r.uniform1iv(this.addr,s),we(n,s));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||Gc,s[a])}function tp(r,t,e){const n=this.cache,i=t.length,s=ur(e,i);Te(n,s)||(r.uniform1iv(this.addr,s),we(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Wc,s[a])}function ep(r,t,e){const n=this.cache,i=t.length,s=ur(e,i);Te(n,s)||(r.uniform1iv(this.addr,s),we(n,s));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Xc,s[a])}function np(r,t,e){const n=this.cache,i=t.length,s=ur(e,i);Te(n,s)||(r.uniform1iv(this.addr,s),we(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Vc,s[a])}function ip(r){switch(r){case 5126:return zf;case 35664:return Bf;case 35665:return kf;case 35666:return Hf;case 35674:return Gf;case 35675:return Vf;case 35676:return Wf;case 5124:case 35670:return Xf;case 35667:case 35671:return qf;case 35668:case 35672:return Yf;case 35669:case 35673:return Zf;case 5125:return Kf;case 36294:return jf;case 36295:return $f;case 36296:return Jf;case 35678:case 36198:case 36298:case 36306:case 35682:return Qf;case 35679:case 36299:case 36307:return tp;case 35680:case 36300:case 36308:case 36293:return ep;case 36289:case 36303:case 36311:case 36292:return np}}class sp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Of(e.type)}}class rp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ip(e.type)}}class ap{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(t,e[o.id],n)}}}const Vr=/(\w+)(\])?(\[|\.)?/g;function Yo(r,t){r.seq.push(t),r.map[t.id]=t}function op(r,t,e){const n=r.name,i=n.length;for(Vr.lastIndex=0;;){const s=Vr.exec(n),a=Vr.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){Yo(e,l===void 0?new sp(o,r,t):new rp(o,r,t));break}else{let u=e.map[o];u===void 0&&(u=new ap(o),Yo(e,u)),e=u}}}class sr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),a=t.getUniformLocation(e,s.name);op(s,a,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){const o=e[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function Zo(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const cp=37297;let lp=0;function hp(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Ko=new Ft;function up(r){qt._getMatrix(Ko,qt.workingColorSpace,r);const t=`mat3( ${Ko.elements.map(e=>e.toFixed(4))} )`;switch(qt.getTransfer(r)){case lr:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function jo(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const a=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+hp(r.getShaderSource(t),a)}else return i}function dp(r,t){const e=up(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function fp(r,t){let e;switch(t){case Al:e="Linear";break;case Cl:e="Reinhard";break;case Rl:e="Cineon";break;case Pl:e="ACESFilmic";break;case Dl:e="AgX";break;case Ul:e="Neutral";break;case Ll:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Hs=new O;function pp(){qt.getLuminanceCoefficients(Hs);const r=Hs.x.toFixed(4),t=Hs.y.toFixed(4),e=Hs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mp(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hs).join(`
`)}function gp(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _p(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function hs(r){return r!==""}function $o(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Jo(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const xp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fa(r){return r.replace(xp,Mp)}const vp=new Map;function Mp(r,t){let e=zt[t];if(e===void 0){const n=vp.get(t);if(n!==void 0)e=zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Fa(e)}const Sp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qo(r){return r.replace(Sp,yp)}function yp(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function tc(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function Ep(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===_c?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===al?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Nn&&(t="SHADOWMAP_TYPE_VSM"),t}function bp(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case qi:case Yi:t="ENVMAP_TYPE_CUBE";break;case cr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Tp(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Yi:t="ENVMAP_MODE_REFRACTION";break}return t}function wp(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case xc:t="ENVMAP_BLENDING_MULTIPLY";break;case Tl:t="ENVMAP_BLENDING_MIX";break;case wl:t="ENVMAP_BLENDING_ADD";break}return t}function Ap(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Cp(r,t,e,n){const i=r.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=Ep(e),l=bp(e),h=Tp(e),u=wp(e),d=Ap(e),f=mp(e),g=gp(s),_=i.createProgram();let m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(hs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(hs).join(`
`),p.length>0&&(p+=`
`)):(m=[tc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hs).join(`
`),p=[tc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==jn?"#define TONE_MAPPING":"",e.toneMapping!==jn?zt.tonemapping_pars_fragment:"",e.toneMapping!==jn?fp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,dp("linearToOutputTexel",e.outputColorSpace),pp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(hs).join(`
`)),a=Fa(a),a=$o(a,e),a=Jo(a,e),o=Fa(o),o=$o(o,e),o=Jo(o,e),a=Qo(a),o=Qo(o),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===fo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=S+m+a,M=S+p+o,P=Zo(i,i.VERTEX_SHADER,y),A=Zo(i,i.FRAGMENT_SHADER,M);i.attachShader(_,P),i.attachShader(_,A),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function R(C){if(r.debug.checkShaderErrors){const V=i.getProgramInfoLog(_).trim(),F=i.getShaderInfoLog(P).trim(),Y=i.getShaderInfoLog(A).trim();let Z=!0,X=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(Z=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,P,A);else{const Q=jo(i,P,"vertex"),W=jo(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+V+`
`+Q+`
`+W)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(F===""||Y==="")&&(X=!1);X&&(C.diagnostics={runnable:Z,programLog:V,vertexShader:{log:F,prefix:m},fragmentShader:{log:Y,prefix:p}})}i.deleteShader(P),i.deleteShader(A),I=new sr(i,_),T=_p(i,_)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(_,cp)),E},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lp++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=A,this}let Rp=0;class Pp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Lp(t),e.set(t,n)),n}}class Lp{constructor(t){this.id=Rp++,this.code=t,this.usedTimes=0}}function Dp(r,t,e,n,i,s,a){const o=new Uc,c=new Pp,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return l.add(T),T===0?"uv":`uv${T}`}function m(T,E,C,V,F){const Y=V.fog,Z=F.geometry,X=T.isMeshStandardMaterial?V.environment:null,Q=(T.isMeshStandardMaterial?e:t).get(T.envMap||X),W=Q&&Q.mapping===cr?Q.image.height:null,at=g[T.type];T.precision!==null&&(f=i.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));const ft=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Mt=ft!==void 0?ft.length:0;let Bt=0;Z.morphAttributes.position!==void 0&&(Bt=1),Z.morphAttributes.normal!==void 0&&(Bt=2),Z.morphAttributes.color!==void 0&&(Bt=3);let Qt,G,j,ot;if(at){const te=yn[at];Qt=te.vertexShader,G=te.fragmentShader}else Qt=T.vertexShader,G=T.fragmentShader,c.update(T),j=c.getVertexShaderID(T),ot=c.getFragmentShaderID(T);const st=r.getRenderTarget(),At=r.state.buffers.depth.getReversed(),Dt=F.isInstancedMesh===!0,Ht=F.isBatchedMesh===!0,me=!!T.map,Yt=!!T.matcap,xe=!!Q,N=!!T.aoMap,$e=!!T.lightMap,Vt=!!T.bumpMap,Wt=!!T.normalMap,Tt=!!T.displacementMap,ue=!!T.emissiveMap,bt=!!T.metalnessMap,w=!!T.roughnessMap,v=T.anisotropy>0,B=T.clearcoat>0,$=T.dispersion>0,tt=T.iridescence>0,K=T.sheen>0,St=T.transmission>0,lt=v&&!!T.anisotropyMap,pt=B&&!!T.clearcoatMap,Zt=B&&!!T.clearcoatNormalMap,et=B&&!!T.clearcoatRoughnessMap,mt=tt&&!!T.iridescenceMap,wt=tt&&!!T.iridescenceThicknessMap,Ct=K&&!!T.sheenColorMap,gt=K&&!!T.sheenRoughnessMap,Xt=!!T.specularMap,Ot=!!T.specularColorMap,oe=!!T.specularIntensityMap,L=St&&!!T.transmissionMap,ct=St&&!!T.thicknessMap,q=!!T.gradientMap,J=!!T.alphaMap,dt=T.alphaTest>0,ht=!!T.alphaHash,It=!!T.extensions;let ge=jn;T.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(ge=r.toneMapping);const Re={shaderID:at,shaderType:T.type,shaderName:T.name,vertexShader:Qt,fragmentShader:G,defines:T.defines,customVertexShaderID:j,customFragmentShaderID:ot,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:Ht,batchingColor:Ht&&F._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&F.instanceColor!==null,instancingMorph:Dt&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:st===null?r.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Mi,alphaToCoverage:!!T.alphaToCoverage,map:me,matcap:Yt,envMap:xe,envMapMode:xe&&Q.mapping,envMapCubeUVHeight:W,aoMap:N,lightMap:$e,bumpMap:Vt,normalMap:Wt,displacementMap:d&&Tt,emissiveMap:ue,normalMapObjectSpace:Wt&&T.normalMapType===zl,normalMapTangentSpace:Wt&&T.normalMapType===Ol,metalnessMap:bt,roughnessMap:w,anisotropy:v,anisotropyMap:lt,clearcoat:B,clearcoatMap:pt,clearcoatNormalMap:Zt,clearcoatRoughnessMap:et,dispersion:$,iridescence:tt,iridescenceMap:mt,iridescenceThicknessMap:wt,sheen:K,sheenColorMap:Ct,sheenRoughnessMap:gt,specularMap:Xt,specularColorMap:Ot,specularIntensityMap:oe,transmission:St,transmissionMap:L,thicknessMap:ct,gradientMap:q,opaque:T.transparent===!1&&T.blending===Gi&&T.alphaToCoverage===!1,alphaMap:J,alphaTest:dt,alphaHash:ht,combine:T.combine,mapUv:me&&_(T.map.channel),aoMapUv:N&&_(T.aoMap.channel),lightMapUv:$e&&_(T.lightMap.channel),bumpMapUv:Vt&&_(T.bumpMap.channel),normalMapUv:Wt&&_(T.normalMap.channel),displacementMapUv:Tt&&_(T.displacementMap.channel),emissiveMapUv:ue&&_(T.emissiveMap.channel),metalnessMapUv:bt&&_(T.metalnessMap.channel),roughnessMapUv:w&&_(T.roughnessMap.channel),anisotropyMapUv:lt&&_(T.anisotropyMap.channel),clearcoatMapUv:pt&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:Zt&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:gt&&_(T.sheenRoughnessMap.channel),specularMapUv:Xt&&_(T.specularMap.channel),specularColorMapUv:Ot&&_(T.specularColorMap.channel),specularIntensityMapUv:oe&&_(T.specularIntensityMap.channel),transmissionMapUv:L&&_(T.transmissionMap.channel),thicknessMapUv:ct&&_(T.thicknessMap.channel),alphaMapUv:J&&_(T.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Wt||v),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!Z.attributes.uv&&(me||J),fog:!!Y,useFog:T.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:At,skinning:F.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:Bt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:ge,decodeVideoTexture:me&&T.map.isVideoTexture===!0&&qt.getTransfer(T.map.colorSpace)===ie,decodeVideoTextureEmissive:ue&&T.emissiveMap.isVideoTexture===!0&&qt.getTransfer(T.emissiveMap.colorSpace)===ie,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Ne,flipSided:T.side===We,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:It&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&T.extensions.multiDraw===!0||Ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function p(T){const E=[];if(T.shaderID?E.push(T.shaderID):(E.push(T.customVertexShaderID),E.push(T.customFragmentShaderID)),T.defines!==void 0)for(const C in T.defines)E.push(C),E.push(T.defines[C]);return T.isRawShaderMaterial===!1&&(S(E,T),y(E,T),E.push(r.outputColorSpace)),E.push(T.customProgramCacheKey),E.join()}function S(T,E){T.push(E.precision),T.push(E.outputColorSpace),T.push(E.envMapMode),T.push(E.envMapCubeUVHeight),T.push(E.mapUv),T.push(E.alphaMapUv),T.push(E.lightMapUv),T.push(E.aoMapUv),T.push(E.bumpMapUv),T.push(E.normalMapUv),T.push(E.displacementMapUv),T.push(E.emissiveMapUv),T.push(E.metalnessMapUv),T.push(E.roughnessMapUv),T.push(E.anisotropyMapUv),T.push(E.clearcoatMapUv),T.push(E.clearcoatNormalMapUv),T.push(E.clearcoatRoughnessMapUv),T.push(E.iridescenceMapUv),T.push(E.iridescenceThicknessMapUv),T.push(E.sheenColorMapUv),T.push(E.sheenRoughnessMapUv),T.push(E.specularMapUv),T.push(E.specularColorMapUv),T.push(E.specularIntensityMapUv),T.push(E.transmissionMapUv),T.push(E.thicknessMapUv),T.push(E.combine),T.push(E.fogExp2),T.push(E.sizeAttenuation),T.push(E.morphTargetsCount),T.push(E.morphAttributeCount),T.push(E.numDirLights),T.push(E.numPointLights),T.push(E.numSpotLights),T.push(E.numSpotLightMaps),T.push(E.numHemiLights),T.push(E.numRectAreaLights),T.push(E.numDirLightShadows),T.push(E.numPointLightShadows),T.push(E.numSpotLightShadows),T.push(E.numSpotLightShadowsWithMaps),T.push(E.numLightProbes),T.push(E.shadowMapType),T.push(E.toneMapping),T.push(E.numClippingPlanes),T.push(E.numClipIntersection),T.push(E.depthPacking)}function y(T,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),T.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reverseDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),T.push(o.mask)}function M(T){const E=g[T.type];let C;if(E){const V=yn[E];C=ph.clone(V.uniforms)}else C=T.uniforms;return C}function P(T,E){let C;for(let V=0,F=h.length;V<F;V++){const Y=h[V];if(Y.cacheKey===E){C=Y,++C.usedTimes;break}}return C===void 0&&(C=new Cp(r,E,T,s),h.push(C)),C}function A(T){if(--T.usedTimes===0){const E=h.indexOf(T);h[E]=h[h.length-1],h.pop(),T.destroy()}}function R(T){c.remove(T)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:P,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:I}}function Up(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,c){r.get(a)[o]=c}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function Ip(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function ec(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function nc(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(u,d,f,g,_,m){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},r[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function o(u,d,f,g,_,m){const p=a(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function c(u,d,f,g,_,m){const p=a(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||Ip),n.length>1&&n.sort(d||ec),i.length>1&&i.sort(d||ec)}function h(){for(let u=t,d=r.length;u<d;u++){const f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:o,unshift:c,finish:h,sort:l}}function Np(){let r=new WeakMap;function t(n,i){const s=r.get(n);let a;return s===void 0?(a=new nc,r.set(n,[a])):i>=s.length?(a=new nc,s.push(a)):a=s[i],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function Fp(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new se};break;case"SpotLight":e={position:new O,direction:new O,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new O,halfWidth:new O,halfHeight:new O};break}return r[t.id]=e,e}}}function Op(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let zp=0;function Bp(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function kp(r){const t=new Fp,e=Op(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);const i=new O,s=new ae,a=new ae;function o(l){let h=0,u=0,d=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,S=0,y=0,M=0,P=0,A=0,R=0;l.sort(Bp);for(let T=0,E=l.length;T<E;T++){const C=l[T],V=C.color,F=C.intensity,Y=C.distance,Z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=V.r*F,u+=V.g*F,d+=V.b*F;else if(C.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(C.sh.coefficients[X],F);R++}else if(C.isDirectionalLight){const X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const Q=C.shadow,W=e.get(C);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=Z,n.directionalShadowMatrix[f]=C.shadow.matrix,S++}n.directional[f]=X,f++}else if(C.isSpotLight){const X=t.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(V).multiplyScalar(F),X.distance=Y,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,n.spot[_]=X;const Q=C.shadow;if(C.map&&(n.spotLightMap[P]=C.map,P++,Q.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[_]=Q.matrix,C.castShadow){const W=e.get(C);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=Z,M++}_++}else if(C.isRectAreaLight){const X=t.get(C);X.color.copy(V).multiplyScalar(F),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=X,m++}else if(C.isPointLight){const X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){const Q=C.shadow,W=e.get(C);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,W.shadowCameraNear=Q.camera.near,W.shadowCameraFar=Q.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=C.shadow.matrix,y++}n.point[g]=X,g++}else if(C.isHemisphereLight){const X=t.get(C);X.skyColor.copy(C.color).multiplyScalar(F),X.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[p]=X,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=rt.LTC_FLOAT_1,n.rectAreaLTC2=rt.LTC_FLOAT_2):(n.rectAreaLTC1=rt.LTC_HALF_1,n.rectAreaLTC2=rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const I=n.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==S||I.numPointShadows!==y||I.numSpotShadows!==M||I.numSpotMaps!==P||I.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=M+P-A,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,I.directionalLength=f,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=S,I.numPointShadows=y,I.numSpotShadows=M,I.numSpotMaps=P,I.numLightProbes=R,n.version=zp++)}function c(l,h){let u=0,d=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){const y=l[p];if(y.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),u++}else if(y.isSpotLight){const M=n.spot[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),a.identity(),s.copy(y.matrixWorld),s.premultiply(m),a.extractRotation(s),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const M=n.point[d];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const M=n.hemi[_];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:o,setupView:c,state:n}}function ic(r){const t=new kp(r),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function Hp(r){let t=new WeakMap;function e(i,s=0){const a=t.get(i);let o;return a===void 0?(o=new ic(r),t.set(i,[o])):s>=a.length?(o=new ic(r),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class Gp extends hr{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Nl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Vp extends hr{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Wp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xp=`uniform sampler2D shadow_pass;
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
}`;function qp(r,t,e){let n=new kc;const i=new re,s=new re,a=new ve,o=new Gp({depthPacking:Fl}),c=new Vp,l={},h=e.maxTextureSize,u={[zn]:We,[We]:zn,[Ne]:Ne},d=new Ce({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:Wp,fragmentShader:Xp}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Qn;g.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ve(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_c;let p=this.type;this.render=function(A,R,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const T=r.getRenderTarget(),E=r.getActiveCubeFace(),C=r.getActiveMipmapLevel(),V=r.state;V.setBlending(Kn),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const F=p!==Nn&&this.type===Nn,Y=p===Nn&&this.type!==Nn;for(let Z=0,X=A.length;Z<X;Z++){const Q=A[Z],W=Q.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const at=W.getFrameExtents();if(i.multiply(at),s.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/at.x),i.x=s.x*at.x,W.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/at.y),i.y=s.y*at.y,W.mapSize.y=s.y)),W.map===null||F===!0||Y===!0){const Mt=this.type!==Nn?{minFilter:be,magFilter:be}:{};W.map!==null&&W.map.dispose(),W.map=new $n(i.x,i.y,Mt),W.map.texture.name=Q.name+".shadowMap",W.camera.updateProjectionMatrix()}r.setRenderTarget(W.map),r.clear();const ft=W.getViewportCount();for(let Mt=0;Mt<ft;Mt++){const Bt=W.getViewport(Mt);a.set(s.x*Bt.x,s.y*Bt.y,s.x*Bt.z,s.y*Bt.w),V.viewport(a),W.updateMatrices(Q,Mt),n=W.getFrustum(),M(R,I,W.camera,Q,this.type)}W.isPointLightShadow!==!0&&this.type===Nn&&S(W,I),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(T,E,C)};function S(A,R){const I=t.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new $n(i.x,i.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,r.setRenderTarget(A.mapPass),r.clear(),r.renderBufferDirect(R,null,I,d,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,r.setRenderTarget(A.map),r.clear(),r.renderBufferDirect(R,null,I,f,_,null)}function y(A,R,I,T){let E=null;const C=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)E=C;else if(E=I.isPointLight===!0?c:o,r.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const V=E.uuid,F=R.uuid;let Y=l[V];Y===void 0&&(Y={},l[V]=Y);let Z=Y[F];Z===void 0&&(Z=E.clone(),Y[F]=Z,R.addEventListener("dispose",P)),E=Z}if(E.visible=R.visible,E.wireframe=R.wireframe,T===Nn?E.side=R.shadowSide!==null?R.shadowSide:R.side:E.side=R.shadowSide!==null?R.shadowSide:u[R.side],E.alphaMap=R.alphaMap,E.alphaTest=R.alphaTest,E.map=R.map,E.clipShadows=R.clipShadows,E.clippingPlanes=R.clippingPlanes,E.clipIntersection=R.clipIntersection,E.displacementMap=R.displacementMap,E.displacementScale=R.displacementScale,E.displacementBias=R.displacementBias,E.wireframeLinewidth=R.wireframeLinewidth,E.linewidth=R.linewidth,I.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const V=r.properties.get(E);V.light=I}return E}function M(A,R,I,T,E){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&E===Nn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);const F=t.update(A),Y=A.material;if(Array.isArray(Y)){const Z=F.groups;for(let X=0,Q=Z.length;X<Q;X++){const W=Z[X],at=Y[W.materialIndex];if(at&&at.visible){const ft=y(A,at,T,E);A.onBeforeShadow(r,A,R,I,F,ft,W),r.renderBufferDirect(I,null,F,ft,A,W),A.onAfterShadow(r,A,R,I,F,ft,W)}}}else if(Y.visible){const Z=y(A,Y,T,E);A.onBeforeShadow(r,A,R,I,F,Z,null),r.renderBufferDirect(I,null,F,Z,A,null),A.onAfterShadow(r,A,R,I,F,Z,null)}}const V=A.children;for(let F=0,Y=V.length;F<Y;F++)M(V[F],R,I,T,E)}function P(A){A.target.removeEventListener("dispose",P);for(const I in l){const T=l[I],E=A.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}const Yp={[$r]:Jr,[Qr]:na,[ta]:ia,[Xi]:ea,[Jr]:$r,[na]:Qr,[ia]:ta,[ea]:Xi};function Zp(r,t){function e(){let L=!1;const ct=new ve;let q=null;const J=new ve(0,0,0,0);return{setMask:function(dt){q!==dt&&!L&&(r.colorMask(dt,dt,dt,dt),q=dt)},setLocked:function(dt){L=dt},setClear:function(dt,ht,It,ge,Re){Re===!0&&(dt*=ge,ht*=ge,It*=ge),ct.set(dt,ht,It,ge),J.equals(ct)===!1&&(r.clearColor(dt,ht,It,ge),J.copy(ct))},reset:function(){L=!1,q=null,J.set(-1,0,0,0)}}}function n(){let L=!1,ct=!1,q=null,J=null,dt=null;return{setReversed:function(ht){if(ct!==ht){const It=t.get("EXT_clip_control");ct?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT);const ge=dt;dt=null,this.setClear(ge)}ct=ht},getReversed:function(){return ct},setTest:function(ht){ht?st(r.DEPTH_TEST):At(r.DEPTH_TEST)},setMask:function(ht){q!==ht&&!L&&(r.depthMask(ht),q=ht)},setFunc:function(ht){if(ct&&(ht=Yp[ht]),J!==ht){switch(ht){case $r:r.depthFunc(r.NEVER);break;case Jr:r.depthFunc(r.ALWAYS);break;case Qr:r.depthFunc(r.LESS);break;case Xi:r.depthFunc(r.LEQUAL);break;case ta:r.depthFunc(r.EQUAL);break;case ea:r.depthFunc(r.GEQUAL);break;case na:r.depthFunc(r.GREATER);break;case ia:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}J=ht}},setLocked:function(ht){L=ht},setClear:function(ht){dt!==ht&&(ct&&(ht=1-ht),r.clearDepth(ht),dt=ht)},reset:function(){L=!1,q=null,J=null,dt=null,ct=!1}}}function i(){let L=!1,ct=null,q=null,J=null,dt=null,ht=null,It=null,ge=null,Re=null;return{setTest:function(te){L||(te?st(r.STENCIL_TEST):At(r.STENCIL_TEST))},setMask:function(te){ct!==te&&!L&&(r.stencilMask(te),ct=te)},setFunc:function(te,rn,An){(q!==te||J!==rn||dt!==An)&&(r.stencilFunc(te,rn,An),q=te,J=rn,dt=An)},setOp:function(te,rn,An){(ht!==te||It!==rn||ge!==An)&&(r.stencilOp(te,rn,An),ht=te,It=rn,ge=An)},setLocked:function(te){L=te},setClear:function(te){Re!==te&&(r.clearStencil(te),Re=te)},reset:function(){L=!1,ct=null,q=null,J=null,dt=null,ht=null,It=null,ge=null,Re=null}}}const s=new e,a=new n,o=new i,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,S=null,y=null,M=null,P=null,A=null,R=new se(0,0,0),I=0,T=!1,E=null,C=null,V=null,F=null,Y=null;const Z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,Q=0;const W=r.getParameter(r.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),X=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),X=Q>=2);let at=null,ft={};const Mt=r.getParameter(r.SCISSOR_BOX),Bt=r.getParameter(r.VIEWPORT),Qt=new ve().fromArray(Mt),G=new ve().fromArray(Bt);function j(L,ct,q,J){const dt=new Uint8Array(4),ht=r.createTexture();r.bindTexture(L,ht),r.texParameteri(L,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(L,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let It=0;It<q;It++)L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY?r.texImage3D(ct,0,r.RGBA,1,1,J,0,r.RGBA,r.UNSIGNED_BYTE,dt):r.texImage2D(ct+It,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,dt);return ht}const ot={};ot[r.TEXTURE_2D]=j(r.TEXTURE_2D,r.TEXTURE_2D,1),ot[r.TEXTURE_CUBE_MAP]=j(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[r.TEXTURE_2D_ARRAY]=j(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ot[r.TEXTURE_3D]=j(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(r.DEPTH_TEST),a.setFunc(Xi),Vt(!1),Wt(oo),st(r.CULL_FACE),N(Kn);function st(L){h[L]!==!0&&(r.enable(L),h[L]=!0)}function At(L){h[L]!==!1&&(r.disable(L),h[L]=!1)}function Dt(L,ct){return u[L]!==ct?(r.bindFramebuffer(L,ct),u[L]=ct,L===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=ct),L===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=ct),!0):!1}function Ht(L,ct){let q=f,J=!1;if(L){q=d.get(ct),q===void 0&&(q=[],d.set(ct,q));const dt=L.textures;if(q.length!==dt.length||q[0]!==r.COLOR_ATTACHMENT0){for(let ht=0,It=dt.length;ht<It;ht++)q[ht]=r.COLOR_ATTACHMENT0+ht;q.length=dt.length,J=!0}}else q[0]!==r.BACK&&(q[0]=r.BACK,J=!0);J&&r.drawBuffers(q)}function me(L){return g!==L?(r.useProgram(L),g=L,!0):!1}const Yt={[mi]:r.FUNC_ADD,[cl]:r.FUNC_SUBTRACT,[ll]:r.FUNC_REVERSE_SUBTRACT};Yt[hl]=r.MIN,Yt[ul]=r.MAX;const xe={[dl]:r.ZERO,[fl]:r.ONE,[pl]:r.SRC_COLOR,[Kr]:r.SRC_ALPHA,[Ml]:r.SRC_ALPHA_SATURATE,[xl]:r.DST_COLOR,[gl]:r.DST_ALPHA,[ml]:r.ONE_MINUS_SRC_COLOR,[jr]:r.ONE_MINUS_SRC_ALPHA,[vl]:r.ONE_MINUS_DST_COLOR,[_l]:r.ONE_MINUS_DST_ALPHA,[Sl]:r.CONSTANT_COLOR,[yl]:r.ONE_MINUS_CONSTANT_COLOR,[El]:r.CONSTANT_ALPHA,[bl]:r.ONE_MINUS_CONSTANT_ALPHA};function N(L,ct,q,J,dt,ht,It,ge,Re,te){if(L===Kn){_===!0&&(At(r.BLEND),_=!1);return}if(_===!1&&(st(r.BLEND),_=!0),L!==ol){if(L!==m||te!==T){if((p!==mi||M!==mi)&&(r.blendEquation(r.FUNC_ADD),p=mi,M=mi),te)switch(L){case Gi:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Zr:r.blendFunc(r.ONE,r.ONE);break;case co:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case lo:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Gi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Zr:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case co:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case lo:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}S=null,y=null,P=null,A=null,R.set(0,0,0),I=0,m=L,T=te}return}dt=dt||ct,ht=ht||q,It=It||J,(ct!==p||dt!==M)&&(r.blendEquationSeparate(Yt[ct],Yt[dt]),p=ct,M=dt),(q!==S||J!==y||ht!==P||It!==A)&&(r.blendFuncSeparate(xe[q],xe[J],xe[ht],xe[It]),S=q,y=J,P=ht,A=It),(ge.equals(R)===!1||Re!==I)&&(r.blendColor(ge.r,ge.g,ge.b,Re),R.copy(ge),I=Re),m=L,T=!1}function $e(L,ct){L.side===Ne?At(r.CULL_FACE):st(r.CULL_FACE);let q=L.side===We;ct&&(q=!q),Vt(q),L.blending===Gi&&L.transparent===!1?N(Kn):N(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),s.setMask(L.colorWrite);const J=L.stencilWrite;o.setTest(J),J&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ue(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?st(r.SAMPLE_ALPHA_TO_COVERAGE):At(r.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(L){E!==L&&(L?r.frontFace(r.CW):r.frontFace(r.CCW),E=L)}function Wt(L){L!==sl?(st(r.CULL_FACE),L!==C&&(L===oo?r.cullFace(r.BACK):L===rl?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):At(r.CULL_FACE),C=L}function Tt(L){L!==V&&(X&&r.lineWidth(L),V=L)}function ue(L,ct,q){L?(st(r.POLYGON_OFFSET_FILL),(F!==ct||Y!==q)&&(r.polygonOffset(ct,q),F=ct,Y=q)):At(r.POLYGON_OFFSET_FILL)}function bt(L){L?st(r.SCISSOR_TEST):At(r.SCISSOR_TEST)}function w(L){L===void 0&&(L=r.TEXTURE0+Z-1),at!==L&&(r.activeTexture(L),at=L)}function v(L,ct,q){q===void 0&&(at===null?q=r.TEXTURE0+Z-1:q=at);let J=ft[q];J===void 0&&(J={type:void 0,texture:void 0},ft[q]=J),(J.type!==L||J.texture!==ct)&&(at!==q&&(r.activeTexture(q),at=q),r.bindTexture(L,ct||ot[L]),J.type=L,J.texture=ct)}function B(){const L=ft[at];L!==void 0&&L.type!==void 0&&(r.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function $(){try{r.compressedTexImage2D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function tt(){try{r.compressedTexImage3D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function K(){try{r.texSubImage2D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function St(){try{r.texSubImage3D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function lt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function pt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Zt(){try{r.texStorage2D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function et(){try{r.texStorage3D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function mt(){try{r.texImage2D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function wt(){try{r.texImage3D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ct(L){Qt.equals(L)===!1&&(r.scissor(L.x,L.y,L.z,L.w),Qt.copy(L))}function gt(L){G.equals(L)===!1&&(r.viewport(L.x,L.y,L.z,L.w),G.copy(L))}function Xt(L,ct){let q=l.get(ct);q===void 0&&(q=new WeakMap,l.set(ct,q));let J=q.get(L);J===void 0&&(J=r.getUniformBlockIndex(ct,L.name),q.set(L,J))}function Ot(L,ct){const J=l.get(ct).get(L);c.get(ct)!==J&&(r.uniformBlockBinding(ct,J,L.__bindingPointIndex),c.set(ct,J))}function oe(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},at=null,ft={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,S=null,y=null,M=null,P=null,A=null,R=new se(0,0,0),I=0,T=!1,E=null,C=null,V=null,F=null,Y=null,Qt.set(0,0,r.canvas.width,r.canvas.height),G.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:st,disable:At,bindFramebuffer:Dt,drawBuffers:Ht,useProgram:me,setBlending:N,setMaterial:$e,setFlipSided:Vt,setCullFace:Wt,setLineWidth:Tt,setPolygonOffset:ue,setScissorTest:bt,activeTexture:w,bindTexture:v,unbindTexture:B,compressedTexImage2D:$,compressedTexImage3D:tt,texImage2D:mt,texImage3D:wt,updateUBOMapping:Xt,uniformBlockBinding:Ot,texStorage2D:Zt,texStorage3D:et,texSubImage2D:K,texSubImage3D:St,compressedTexSubImage2D:lt,compressedTexSubImage3D:pt,scissor:Ct,viewport:gt,reset:oe}}function sc(r,t,e,n){const i=Kp(n);switch(e){case Ec:return r*t;case Tc:return r*t;case wc:return r*t*2;case Wa:return r*t/i.components*i.byteLength;case Xa:return r*t/i.components*i.byteLength;case Ac:return r*t*2/i.components*i.byteLength;case qa:return r*t*2/i.components*i.byteLength;case bc:return r*t*3/i.components*i.byteLength;case gn:return r*t*4/i.components*i.byteLength;case Ya:return r*t*4/i.components*i.byteLength;case Qs:case tr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case er:case nr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case la:case ua:return Math.max(r,16)*Math.max(t,8)/4;case ca:case ha:return Math.max(r,8)*Math.max(t,8)/2;case da:case fa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case pa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ma:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ga:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case _a:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case xa:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case va:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Ma:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Sa:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case ya:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Ea:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case ba:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Ta:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case wa:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Aa:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Ca:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case ir:case Ra:case Pa:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Cc:case La:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Da:case Ua:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Kp(r){switch(r){case Bn:case Mc:return{byteLength:1,components:1};case ms:case Sc:case gs:return{byteLength:2,components:1};case Ga:case Va:return{byteLength:2,components:4};case vi:case Ha:case Tn:return{byteLength:4,components:1};case yc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function jp(r,t,e,n,i,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new re,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,v){return f?new OffscreenCanvas(w,v):ar("canvas")}function _(w,v,B){let $=1;const tt=bt(w);if((tt.width>B||tt.height>B)&&($=B/Math.max(tt.width,tt.height)),$<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const K=Math.floor($*tt.width),St=Math.floor($*tt.height);u===void 0&&(u=g(K,St));const lt=v?g(K,St):u;return lt.width=K,lt.height=St,lt.getContext("2d").drawImage(w,0,0,K,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+K+"x"+St+")."),lt}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){r.generateMipmap(w)}function S(w){return w.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?r.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(w,v,B,$,tt=!1){if(w!==null){if(r[w]!==void 0)return r[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let K=v;if(v===r.RED&&(B===r.FLOAT&&(K=r.R32F),B===r.HALF_FLOAT&&(K=r.R16F),B===r.UNSIGNED_BYTE&&(K=r.R8)),v===r.RED_INTEGER&&(B===r.UNSIGNED_BYTE&&(K=r.R8UI),B===r.UNSIGNED_SHORT&&(K=r.R16UI),B===r.UNSIGNED_INT&&(K=r.R32UI),B===r.BYTE&&(K=r.R8I),B===r.SHORT&&(K=r.R16I),B===r.INT&&(K=r.R32I)),v===r.RG&&(B===r.FLOAT&&(K=r.RG32F),B===r.HALF_FLOAT&&(K=r.RG16F),B===r.UNSIGNED_BYTE&&(K=r.RG8)),v===r.RG_INTEGER&&(B===r.UNSIGNED_BYTE&&(K=r.RG8UI),B===r.UNSIGNED_SHORT&&(K=r.RG16UI),B===r.UNSIGNED_INT&&(K=r.RG32UI),B===r.BYTE&&(K=r.RG8I),B===r.SHORT&&(K=r.RG16I),B===r.INT&&(K=r.RG32I)),v===r.RGB_INTEGER&&(B===r.UNSIGNED_BYTE&&(K=r.RGB8UI),B===r.UNSIGNED_SHORT&&(K=r.RGB16UI),B===r.UNSIGNED_INT&&(K=r.RGB32UI),B===r.BYTE&&(K=r.RGB8I),B===r.SHORT&&(K=r.RGB16I),B===r.INT&&(K=r.RGB32I)),v===r.RGBA_INTEGER&&(B===r.UNSIGNED_BYTE&&(K=r.RGBA8UI),B===r.UNSIGNED_SHORT&&(K=r.RGBA16UI),B===r.UNSIGNED_INT&&(K=r.RGBA32UI),B===r.BYTE&&(K=r.RGBA8I),B===r.SHORT&&(K=r.RGBA16I),B===r.INT&&(K=r.RGBA32I)),v===r.RGB&&B===r.UNSIGNED_INT_5_9_9_9_REV&&(K=r.RGB9_E5),v===r.RGBA){const St=tt?lr:qt.getTransfer($);B===r.FLOAT&&(K=r.RGBA32F),B===r.HALF_FLOAT&&(K=r.RGBA16F),B===r.UNSIGNED_BYTE&&(K=St===ie?r.SRGB8_ALPHA8:r.RGBA8),B===r.UNSIGNED_SHORT_4_4_4_4&&(K=r.RGBA4),B===r.UNSIGNED_SHORT_5_5_5_1&&(K=r.RGB5_A1)}return(K===r.R16F||K===r.R32F||K===r.RG16F||K===r.RG32F||K===r.RGBA16F||K===r.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function M(w,v){let B;return w?v===null||v===vi||v===Zi?B=r.DEPTH24_STENCIL8:v===Tn?B=r.DEPTH32F_STENCIL8:v===ms&&(B=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===vi||v===Zi?B=r.DEPTH_COMPONENT24:v===Tn?B=r.DEPTH_COMPONENT32F:v===ms&&(B=r.DEPTH_COMPONENT16),B}function P(w,v){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==be&&w.minFilter!==bn?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function A(w){const v=w.target;v.removeEventListener("dispose",A),I(v),v.isVideoTexture&&h.delete(v)}function R(w){const v=w.target;v.removeEventListener("dispose",R),E(v)}function I(w){const v=n.get(w);if(v.__webglInit===void 0)return;const B=w.source,$=d.get(B);if($){const tt=$[v.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&T(w),Object.keys($).length===0&&d.delete(B)}n.remove(w)}function T(w){const v=n.get(w);r.deleteTexture(v.__webglTexture);const B=w.source,$=d.get(B);delete $[v.__cacheKey],a.memory.textures--}function E(w){const v=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(v.__webglFramebuffer[$]))for(let tt=0;tt<v.__webglFramebuffer[$].length;tt++)r.deleteFramebuffer(v.__webglFramebuffer[$][tt]);else r.deleteFramebuffer(v.__webglFramebuffer[$]);v.__webglDepthbuffer&&r.deleteRenderbuffer(v.__webglDepthbuffer[$])}else{if(Array.isArray(v.__webglFramebuffer))for(let $=0;$<v.__webglFramebuffer.length;$++)r.deleteFramebuffer(v.__webglFramebuffer[$]);else r.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&r.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&r.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let $=0;$<v.__webglColorRenderbuffer.length;$++)v.__webglColorRenderbuffer[$]&&r.deleteRenderbuffer(v.__webglColorRenderbuffer[$]);v.__webglDepthRenderbuffer&&r.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const B=w.textures;for(let $=0,tt=B.length;$<tt;$++){const K=n.get(B[$]);K.__webglTexture&&(r.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(B[$])}n.remove(w)}let C=0;function V(){C=0}function F(){const w=C;return w>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+i.maxTextures),C+=1,w}function Y(w){const v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function Z(w,v){const B=n.get(w);if(w.isVideoTexture&&Tt(w),w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){const $=w.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(B,w,v);return}}e.bindTexture(r.TEXTURE_2D,B.__webglTexture,r.TEXTURE0+v)}function X(w,v){const B=n.get(w);if(w.version>0&&B.__version!==w.version){G(B,w,v);return}e.bindTexture(r.TEXTURE_2D_ARRAY,B.__webglTexture,r.TEXTURE0+v)}function Q(w,v){const B=n.get(w);if(w.version>0&&B.__version!==w.version){G(B,w,v);return}e.bindTexture(r.TEXTURE_3D,B.__webglTexture,r.TEXTURE0+v)}function W(w,v){const B=n.get(w);if(w.version>0&&B.__version!==w.version){j(B,w,v);return}e.bindTexture(r.TEXTURE_CUBE_MAP,B.__webglTexture,r.TEXTURE0+v)}const at={[aa]:r.REPEAT,[_i]:r.CLAMP_TO_EDGE,[oa]:r.MIRRORED_REPEAT},ft={[be]:r.NEAREST,[Il]:r.NEAREST_MIPMAP_NEAREST,[Ss]:r.NEAREST_MIPMAP_LINEAR,[bn]:r.LINEAR,[mr]:r.LINEAR_MIPMAP_NEAREST,[xi]:r.LINEAR_MIPMAP_LINEAR},Mt={[Bl]:r.NEVER,[Xl]:r.ALWAYS,[kl]:r.LESS,[Rc]:r.LEQUAL,[Hl]:r.EQUAL,[Wl]:r.GEQUAL,[Gl]:r.GREATER,[Vl]:r.NOTEQUAL};function Bt(w,v){if(v.type===Tn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===bn||v.magFilter===mr||v.magFilter===Ss||v.magFilter===xi||v.minFilter===bn||v.minFilter===mr||v.minFilter===Ss||v.minFilter===xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(w,r.TEXTURE_WRAP_S,at[v.wrapS]),r.texParameteri(w,r.TEXTURE_WRAP_T,at[v.wrapT]),(w===r.TEXTURE_3D||w===r.TEXTURE_2D_ARRAY)&&r.texParameteri(w,r.TEXTURE_WRAP_R,at[v.wrapR]),r.texParameteri(w,r.TEXTURE_MAG_FILTER,ft[v.magFilter]),r.texParameteri(w,r.TEXTURE_MIN_FILTER,ft[v.minFilter]),v.compareFunction&&(r.texParameteri(w,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(w,r.TEXTURE_COMPARE_FUNC,Mt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===be||v.minFilter!==Ss&&v.minFilter!==xi||v.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");r.texParameterf(w,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Qt(w,v){let B=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",A));const $=v.source;let tt=d.get($);tt===void 0&&(tt={},d.set($,tt));const K=Y(v);if(K!==w.__cacheKey){tt[K]===void 0&&(tt[K]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,B=!0),tt[K].usedTimes++;const St=tt[w.__cacheKey];St!==void 0&&(tt[w.__cacheKey].usedTimes--,St.usedTimes===0&&T(v)),w.__cacheKey=K,w.__webglTexture=tt[K].texture}return B}function G(w,v,B){let $=r.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&($=r.TEXTURE_2D_ARRAY),v.isData3DTexture&&($=r.TEXTURE_3D);const tt=Qt(w,v),K=v.source;e.bindTexture($,w.__webglTexture,r.TEXTURE0+B);const St=n.get(K);if(K.version!==St.__version||tt===!0){e.activeTexture(r.TEXTURE0+B);const lt=qt.getPrimaries(qt.workingColorSpace),pt=v.colorSpace===En?null:qt.getPrimaries(v.colorSpace),Zt=v.colorSpace===En||lt===pt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,v.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,v.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let et=_(v.image,!1,i.maxTextureSize);et=ue(v,et);const mt=s.convert(v.format,v.colorSpace),wt=s.convert(v.type);let Ct=y(v.internalFormat,mt,wt,v.colorSpace,v.isVideoTexture);Bt($,v);let gt;const Xt=v.mipmaps,Ot=v.isVideoTexture!==!0,oe=St.__version===void 0||tt===!0,L=K.dataReady,ct=P(v,et);if(v.isDepthTexture)Ct=M(v.format===Ki,v.type),oe&&(Ot?e.texStorage2D(r.TEXTURE_2D,1,Ct,et.width,et.height):e.texImage2D(r.TEXTURE_2D,0,Ct,et.width,et.height,0,mt,wt,null));else if(v.isDataTexture)if(Xt.length>0){Ot&&oe&&e.texStorage2D(r.TEXTURE_2D,ct,Ct,Xt[0].width,Xt[0].height);for(let q=0,J=Xt.length;q<J;q++)gt=Xt[q],Ot?L&&e.texSubImage2D(r.TEXTURE_2D,q,0,0,gt.width,gt.height,mt,wt,gt.data):e.texImage2D(r.TEXTURE_2D,q,Ct,gt.width,gt.height,0,mt,wt,gt.data);v.generateMipmaps=!1}else Ot?(oe&&e.texStorage2D(r.TEXTURE_2D,ct,Ct,et.width,et.height),L&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,et.width,et.height,mt,wt,et.data)):e.texImage2D(r.TEXTURE_2D,0,Ct,et.width,et.height,0,mt,wt,et.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Ot&&oe&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ct,Ct,Xt[0].width,Xt[0].height,et.depth);for(let q=0,J=Xt.length;q<J;q++)if(gt=Xt[q],v.format!==gn)if(mt!==null)if(Ot){if(L)if(v.layerUpdates.size>0){const dt=sc(gt.width,gt.height,v.format,v.type);for(const ht of v.layerUpdates){const It=gt.data.subarray(ht*dt/gt.data.BYTES_PER_ELEMENT,(ht+1)*dt/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,q,0,0,ht,gt.width,gt.height,1,mt,It)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,q,0,0,0,gt.width,gt.height,et.depth,mt,gt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,q,Ct,gt.width,gt.height,et.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?L&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,q,0,0,0,gt.width,gt.height,et.depth,mt,wt,gt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,q,Ct,gt.width,gt.height,et.depth,0,mt,wt,gt.data)}else{Ot&&oe&&e.texStorage2D(r.TEXTURE_2D,ct,Ct,Xt[0].width,Xt[0].height);for(let q=0,J=Xt.length;q<J;q++)gt=Xt[q],v.format!==gn?mt!==null?Ot?L&&e.compressedTexSubImage2D(r.TEXTURE_2D,q,0,0,gt.width,gt.height,mt,gt.data):e.compressedTexImage2D(r.TEXTURE_2D,q,Ct,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?L&&e.texSubImage2D(r.TEXTURE_2D,q,0,0,gt.width,gt.height,mt,wt,gt.data):e.texImage2D(r.TEXTURE_2D,q,Ct,gt.width,gt.height,0,mt,wt,gt.data)}else if(v.isDataArrayTexture)if(Ot){if(oe&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ct,Ct,et.width,et.height,et.depth),L)if(v.layerUpdates.size>0){const q=sc(et.width,et.height,v.format,v.type);for(const J of v.layerUpdates){const dt=et.data.subarray(J*q/et.data.BYTES_PER_ELEMENT,(J+1)*q/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,J,et.width,et.height,1,mt,wt,dt)}v.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,mt,wt,et.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Ct,et.width,et.height,et.depth,0,mt,wt,et.data);else if(v.isData3DTexture)Ot?(oe&&e.texStorage3D(r.TEXTURE_3D,ct,Ct,et.width,et.height,et.depth),L&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,mt,wt,et.data)):e.texImage3D(r.TEXTURE_3D,0,Ct,et.width,et.height,et.depth,0,mt,wt,et.data);else if(v.isFramebufferTexture){if(oe)if(Ot)e.texStorage2D(r.TEXTURE_2D,ct,Ct,et.width,et.height);else{let q=et.width,J=et.height;for(let dt=0;dt<ct;dt++)e.texImage2D(r.TEXTURE_2D,dt,Ct,q,J,0,mt,wt,null),q>>=1,J>>=1}}else if(Xt.length>0){if(Ot&&oe){const q=bt(Xt[0]);e.texStorage2D(r.TEXTURE_2D,ct,Ct,q.width,q.height)}for(let q=0,J=Xt.length;q<J;q++)gt=Xt[q],Ot?L&&e.texSubImage2D(r.TEXTURE_2D,q,0,0,mt,wt,gt):e.texImage2D(r.TEXTURE_2D,q,Ct,mt,wt,gt);v.generateMipmaps=!1}else if(Ot){if(oe){const q=bt(et);e.texStorage2D(r.TEXTURE_2D,ct,Ct,q.width,q.height)}L&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,mt,wt,et)}else e.texImage2D(r.TEXTURE_2D,0,Ct,mt,wt,et);m(v)&&p($),St.__version=K.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function j(w,v,B){if(v.image.length!==6)return;const $=Qt(w,v),tt=v.source;e.bindTexture(r.TEXTURE_CUBE_MAP,w.__webglTexture,r.TEXTURE0+B);const K=n.get(tt);if(tt.version!==K.__version||$===!0){e.activeTexture(r.TEXTURE0+B);const St=qt.getPrimaries(qt.workingColorSpace),lt=v.colorSpace===En?null:qt.getPrimaries(v.colorSpace),pt=v.colorSpace===En||St===lt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,v.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,v.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);const Zt=v.isCompressedTexture||v.image[0].isCompressedTexture,et=v.image[0]&&v.image[0].isDataTexture,mt=[];for(let J=0;J<6;J++)!Zt&&!et?mt[J]=_(v.image[J],!0,i.maxCubemapSize):mt[J]=et?v.image[J].image:v.image[J],mt[J]=ue(v,mt[J]);const wt=mt[0],Ct=s.convert(v.format,v.colorSpace),gt=s.convert(v.type),Xt=y(v.internalFormat,Ct,gt,v.colorSpace),Ot=v.isVideoTexture!==!0,oe=K.__version===void 0||$===!0,L=tt.dataReady;let ct=P(v,wt);Bt(r.TEXTURE_CUBE_MAP,v);let q;if(Zt){Ot&&oe&&e.texStorage2D(r.TEXTURE_CUBE_MAP,ct,Xt,wt.width,wt.height);for(let J=0;J<6;J++){q=mt[J].mipmaps;for(let dt=0;dt<q.length;dt++){const ht=q[dt];v.format!==gn?Ct!==null?Ot?L&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt,0,0,ht.width,ht.height,Ct,ht.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt,Xt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?L&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt,0,0,ht.width,ht.height,Ct,gt,ht.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt,Xt,ht.width,ht.height,0,Ct,gt,ht.data)}}}else{if(q=v.mipmaps,Ot&&oe){q.length>0&&ct++;const J=bt(mt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,ct,Xt,J.width,J.height)}for(let J=0;J<6;J++)if(et){Ot?L&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,mt[J].width,mt[J].height,Ct,gt,mt[J].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Xt,mt[J].width,mt[J].height,0,Ct,gt,mt[J].data);for(let dt=0;dt<q.length;dt++){const It=q[dt].image[J].image;Ot?L&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt+1,0,0,It.width,It.height,Ct,gt,It.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt+1,Xt,It.width,It.height,0,Ct,gt,It.data)}}else{Ot?L&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ct,gt,mt[J]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Xt,Ct,gt,mt[J]);for(let dt=0;dt<q.length;dt++){const ht=q[dt];Ot?L&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt+1,0,0,Ct,gt,ht.image[J]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt+1,Xt,Ct,gt,ht.image[J])}}}m(v)&&p(r.TEXTURE_CUBE_MAP),K.__version=tt.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function ot(w,v,B,$,tt,K){const St=s.convert(B.format,B.colorSpace),lt=s.convert(B.type),pt=y(B.internalFormat,St,lt,B.colorSpace),Zt=n.get(v),et=n.get(B);if(et.__renderTarget=v,!Zt.__hasExternalTextures){const mt=Math.max(1,v.width>>K),wt=Math.max(1,v.height>>K);tt===r.TEXTURE_3D||tt===r.TEXTURE_2D_ARRAY?e.texImage3D(tt,K,pt,mt,wt,v.depth,0,St,lt,null):e.texImage2D(tt,K,pt,mt,wt,0,St,lt,null)}e.bindFramebuffer(r.FRAMEBUFFER,w),Wt(v)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,$,tt,et.__webglTexture,0,Vt(v)):(tt===r.TEXTURE_2D||tt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,$,tt,et.__webglTexture,K),e.bindFramebuffer(r.FRAMEBUFFER,null)}function st(w,v,B){if(r.bindRenderbuffer(r.RENDERBUFFER,w),v.depthBuffer){const $=v.depthTexture,tt=$&&$.isDepthTexture?$.type:null,K=M(v.stencilBuffer,tt),St=v.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,lt=Vt(v);Wt(v)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,lt,K,v.width,v.height):B?r.renderbufferStorageMultisample(r.RENDERBUFFER,lt,K,v.width,v.height):r.renderbufferStorage(r.RENDERBUFFER,K,v.width,v.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,St,r.RENDERBUFFER,w)}else{const $=v.textures;for(let tt=0;tt<$.length;tt++){const K=$[tt],St=s.convert(K.format,K.colorSpace),lt=s.convert(K.type),pt=y(K.internalFormat,St,lt,K.colorSpace),Zt=Vt(v);B&&Wt(v)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Zt,pt,v.width,v.height):Wt(v)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Zt,pt,v.width,v.height):r.renderbufferStorage(r.RENDERBUFFER,pt,v.width,v.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function At(w,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(v.depthTexture);$.__renderTarget=v,(!$.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Z(v.depthTexture,0);const tt=$.__webglTexture,K=Vt(v);if(v.depthTexture.format===Vi)Wt(v)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,tt,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,tt,0);else if(v.depthTexture.format===Ki)Wt(v)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,tt,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Dt(w){const v=n.get(w),B=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){const $=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),$){const tt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,$.removeEventListener("dispose",tt)};$.addEventListener("dispose",tt),v.__depthDisposeCallback=tt}v.__boundDepthTexture=$}if(w.depthTexture&&!v.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");At(v.__webglFramebuffer,w)}else if(B){v.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(r.FRAMEBUFFER,v.__webglFramebuffer[$]),v.__webglDepthbuffer[$]===void 0)v.__webglDepthbuffer[$]=r.createRenderbuffer(),st(v.__webglDepthbuffer[$],w,!1);else{const tt=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,K=v.__webglDepthbuffer[$];r.bindRenderbuffer(r.RENDERBUFFER,K),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,K)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=r.createRenderbuffer(),st(v.__webglDepthbuffer,w,!1);else{const $=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,tt=v.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,tt),r.framebufferRenderbuffer(r.FRAMEBUFFER,$,r.RENDERBUFFER,tt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Ht(w,v,B){const $=n.get(w);v!==void 0&&ot($.__webglFramebuffer,w,w.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),B!==void 0&&Dt(w)}function me(w){const v=w.texture,B=n.get(w),$=n.get(v);w.addEventListener("dispose",R);const tt=w.textures,K=w.isWebGLCubeRenderTarget===!0,St=tt.length>1;if(St||($.__webglTexture===void 0&&($.__webglTexture=r.createTexture()),$.__version=v.version,a.memory.textures++),K){B.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(v.mipmaps&&v.mipmaps.length>0){B.__webglFramebuffer[lt]=[];for(let pt=0;pt<v.mipmaps.length;pt++)B.__webglFramebuffer[lt][pt]=r.createFramebuffer()}else B.__webglFramebuffer[lt]=r.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){B.__webglFramebuffer=[];for(let lt=0;lt<v.mipmaps.length;lt++)B.__webglFramebuffer[lt]=r.createFramebuffer()}else B.__webglFramebuffer=r.createFramebuffer();if(St)for(let lt=0,pt=tt.length;lt<pt;lt++){const Zt=n.get(tt[lt]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=r.createTexture(),a.memory.textures++)}if(w.samples>0&&Wt(w)===!1){B.__webglMultisampledFramebuffer=r.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let lt=0;lt<tt.length;lt++){const pt=tt[lt];B.__webglColorRenderbuffer[lt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,B.__webglColorRenderbuffer[lt]);const Zt=s.convert(pt.format,pt.colorSpace),et=s.convert(pt.type),mt=y(pt.internalFormat,Zt,et,pt.colorSpace,w.isXRRenderTarget===!0),wt=Vt(w);r.renderbufferStorageMultisample(r.RENDERBUFFER,wt,mt,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+lt,r.RENDERBUFFER,B.__webglColorRenderbuffer[lt])}r.bindRenderbuffer(r.RENDERBUFFER,null),w.depthBuffer&&(B.__webglDepthRenderbuffer=r.createRenderbuffer(),st(B.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(K){e.bindTexture(r.TEXTURE_CUBE_MAP,$.__webglTexture),Bt(r.TEXTURE_CUBE_MAP,v);for(let lt=0;lt<6;lt++)if(v.mipmaps&&v.mipmaps.length>0)for(let pt=0;pt<v.mipmaps.length;pt++)ot(B.__webglFramebuffer[lt][pt],w,v,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,pt);else ot(B.__webglFramebuffer[lt],w,v,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(v)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let lt=0,pt=tt.length;lt<pt;lt++){const Zt=tt[lt],et=n.get(Zt);e.bindTexture(r.TEXTURE_2D,et.__webglTexture),Bt(r.TEXTURE_2D,Zt),ot(B.__webglFramebuffer,w,Zt,r.COLOR_ATTACHMENT0+lt,r.TEXTURE_2D,0),m(Zt)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let lt=r.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(lt=w.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(lt,$.__webglTexture),Bt(lt,v),v.mipmaps&&v.mipmaps.length>0)for(let pt=0;pt<v.mipmaps.length;pt++)ot(B.__webglFramebuffer[pt],w,v,r.COLOR_ATTACHMENT0,lt,pt);else ot(B.__webglFramebuffer,w,v,r.COLOR_ATTACHMENT0,lt,0);m(v)&&p(lt),e.unbindTexture()}w.depthBuffer&&Dt(w)}function Yt(w){const v=w.textures;for(let B=0,$=v.length;B<$;B++){const tt=v[B];if(m(tt)){const K=S(w),St=n.get(tt).__webglTexture;e.bindTexture(K,St),p(K),e.unbindTexture()}}}const xe=[],N=[];function $e(w){if(w.samples>0){if(Wt(w)===!1){const v=w.textures,B=w.width,$=w.height;let tt=r.COLOR_BUFFER_BIT;const K=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,St=n.get(w),lt=v.length>1;if(lt)for(let pt=0;pt<v.length;pt++)e.bindFramebuffer(r.FRAMEBUFFER,St.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,St.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+pt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let pt=0;pt<v.length;pt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(tt|=r.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(tt|=r.STENCIL_BUFFER_BIT)),lt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,St.__webglColorRenderbuffer[pt]);const Zt=n.get(v[pt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Zt,0)}r.blitFramebuffer(0,0,B,$,0,0,B,$,tt,r.NEAREST),c===!0&&(xe.length=0,N.length=0,xe.push(r.COLOR_ATTACHMENT0+pt),w.depthBuffer&&w.resolveDepthBuffer===!1&&(xe.push(K),N.push(K),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,N)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,xe))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),lt)for(let pt=0;pt<v.length;pt++){e.bindFramebuffer(r.FRAMEBUFFER,St.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pt,r.RENDERBUFFER,St.__webglColorRenderbuffer[pt]);const Zt=n.get(v[pt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,St.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+pt,r.TEXTURE_2D,Zt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){const v=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[v])}}}function Vt(w){return Math.min(i.maxSamples,w.samples)}function Wt(w){const v=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Tt(w){const v=a.render.frame;h.get(w)!==v&&(h.set(w,v),w.update())}function ue(w,v){const B=w.colorSpace,$=w.format,tt=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||B!==Mi&&B!==En&&(qt.getTransfer(B)===ie?($!==gn||tt!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),v}function bt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=V,this.setTexture2D=Z,this.setTexture2DArray=X,this.setTexture3D=Q,this.setTextureCube=W,this.rebindTextures=Ht,this.setupRenderTarget=me,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=Wt}function $p(r,t){function e(n,i=En){let s;const a=qt.getTransfer(i);if(n===Bn)return r.UNSIGNED_BYTE;if(n===Ga)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Va)return r.UNSIGNED_SHORT_5_5_5_1;if(n===yc)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Mc)return r.BYTE;if(n===Sc)return r.SHORT;if(n===ms)return r.UNSIGNED_SHORT;if(n===Ha)return r.INT;if(n===vi)return r.UNSIGNED_INT;if(n===Tn)return r.FLOAT;if(n===gs)return r.HALF_FLOAT;if(n===Ec)return r.ALPHA;if(n===bc)return r.RGB;if(n===gn)return r.RGBA;if(n===Tc)return r.LUMINANCE;if(n===wc)return r.LUMINANCE_ALPHA;if(n===Vi)return r.DEPTH_COMPONENT;if(n===Ki)return r.DEPTH_STENCIL;if(n===Wa)return r.RED;if(n===Xa)return r.RED_INTEGER;if(n===Ac)return r.RG;if(n===qa)return r.RG_INTEGER;if(n===Ya)return r.RGBA_INTEGER;if(n===Qs||n===tr||n===er||n===nr)if(a===ie)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Qs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===tr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===er)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===nr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Qs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===tr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===er)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===nr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ca||n===la||n===ha||n===ua)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ca)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===la)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ha)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ua)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===da||n===fa||n===pa)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===da||n===fa)return a===ie?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===pa)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ma||n===ga||n===_a||n===xa||n===va||n===Ma||n===Sa||n===ya||n===Ea||n===ba||n===Ta||n===wa||n===Aa||n===Ca)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ma)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ga)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_a)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xa)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===va)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ma)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sa)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ya)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ea)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ba)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ta)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wa)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Aa)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ca)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ir||n===Ra||n===Pa)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===ir)return a===ie?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ra)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cc||n===La||n===Da||n===Ua)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===ir)return s.COMPRESSED_RED_RGTC1_EXT;if(n===La)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Da)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ua)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zi?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}class Jp extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class us extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Qp={type:"move"};class Wr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new us,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new us,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new us,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qp)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new us;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const tm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,em=`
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

}`;class nm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Oe,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ce({vertexShader:tm,fragmentShader:em,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ve(new kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class im extends Ji{constructor(t,e){super();const n=this;let i=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null;const _=new nm,m=e.getContextAttributes();let p=null,S=null;const y=[],M=[],P=new re;let A=null;const R=new pn;R.viewport=new ve;const I=new pn;I.viewport=new ve;const T=[R,I],E=new Jp;let C=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let j=y[G];return j===void 0&&(j=new Wr,y[G]=j),j.getTargetRaySpace()},this.getControllerGrip=function(G){let j=y[G];return j===void 0&&(j=new Wr,y[G]=j),j.getGripSpace()},this.getHand=function(G){let j=y[G];return j===void 0&&(j=new Wr,y[G]=j),j.getHandSpace()};function F(G){const j=M.indexOf(G.inputSource);if(j===-1)return;const ot=y[j];ot!==void 0&&(ot.update(G.inputSource,G.frame,l||a),ot.dispatchEvent({type:G.type,data:G.inputSource}))}function Y(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",Z);for(let G=0;G<y.length;G++){const j=M[G];j!==null&&(M[G]=null,y[G].disconnect(j))}C=null,V=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,i=null,S=null,Qt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(P),i.renderState.layers===void 0){const j={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,j),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new $n(f.framebufferWidth,f.framebufferHeight,{format:gn,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let j=null,ot=null,st=null;m.depth&&(st=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=m.stencil?Ki:Vi,ot=m.stencil?Zi:vi);const At={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:s};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(At),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new $n(d.textureWidth,d.textureHeight,{format:gn,type:Bn,depthTexture:new ja(d.textureWidth,d.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Qt.setContext(i),Qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Z(G){for(let j=0;j<G.removed.length;j++){const ot=G.removed[j],st=M.indexOf(ot);st>=0&&(M[st]=null,y[st].disconnect(ot))}for(let j=0;j<G.added.length;j++){const ot=G.added[j];let st=M.indexOf(ot);if(st===-1){for(let Dt=0;Dt<y.length;Dt++)if(Dt>=M.length){M.push(ot),st=Dt;break}else if(M[Dt]===null){M[Dt]=ot,st=Dt;break}if(st===-1)break}const At=y[st];At&&At.connect(ot)}}const X=new O,Q=new O;function W(G,j,ot){X.setFromMatrixPosition(j.matrixWorld),Q.setFromMatrixPosition(ot.matrixWorld);const st=X.distanceTo(Q),At=j.projectionMatrix.elements,Dt=ot.projectionMatrix.elements,Ht=At[14]/(At[10]-1),me=At[14]/(At[10]+1),Yt=(At[9]+1)/At[5],xe=(At[9]-1)/At[5],N=(At[8]-1)/At[0],$e=(Dt[8]+1)/Dt[0],Vt=Ht*N,Wt=Ht*$e,Tt=st/(-N+$e),ue=Tt*-N;if(j.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(ue),G.translateZ(Tt),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),At[10]===-1)G.projectionMatrix.copy(j.projectionMatrix),G.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const bt=Ht+Tt,w=me+Tt,v=Vt-ue,B=Wt+(st-ue),$=Yt*me/w*bt,tt=xe*me/w*bt;G.projectionMatrix.makePerspective(v,B,$,tt,bt,w),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function at(G,j){j===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(j.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;let j=G.near,ot=G.far;_.texture!==null&&(_.depthNear>0&&(j=_.depthNear),_.depthFar>0&&(ot=_.depthFar)),E.near=I.near=R.near=j,E.far=I.far=R.far=ot,(C!==E.near||V!==E.far)&&(i.updateRenderState({depthNear:E.near,depthFar:E.far}),C=E.near,V=E.far),R.layers.mask=G.layers.mask|2,I.layers.mask=G.layers.mask|4,E.layers.mask=R.layers.mask|I.layers.mask;const st=G.parent,At=E.cameras;at(E,st);for(let Dt=0;Dt<At.length;Dt++)at(At[Dt],st);At.length===2?W(E,R,I):E.projectionMatrix.copy(R.projectionMatrix),ft(G,E,st)};function ft(G,j,ot){ot===null?G.matrix.copy(j.matrixWorld):(G.matrix.copy(ot.matrixWorld),G.matrix.invert(),G.matrix.multiply(j.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(j.projectionMatrix),G.projectionMatrixInverse.copy(j.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Ia*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(G){c=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(E)};let Mt=null;function Bt(G,j){if(h=j.getViewerPose(l||a),g=j,h!==null){const ot=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let st=!1;ot.length!==E.cameras.length&&(E.cameras.length=0,st=!0);for(let Dt=0;Dt<ot.length;Dt++){const Ht=ot[Dt];let me=null;if(f!==null)me=f.getViewport(Ht);else{const xe=u.getViewSubImage(d,Ht);me=xe.viewport,Dt===0&&(t.setRenderTargetTextures(S,xe.colorTexture,d.ignoreDepthValues?void 0:xe.depthStencilTexture),t.setRenderTarget(S))}let Yt=T[Dt];Yt===void 0&&(Yt=new pn,Yt.layers.enable(Dt),Yt.viewport=new ve,T[Dt]=Yt),Yt.matrix.fromArray(Ht.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(Ht.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(me.x,me.y,me.width,me.height),Dt===0&&(E.matrix.copy(Yt.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),st===!0&&E.cameras.push(Yt)}const At=i.enabledFeatures;if(At&&At.includes("depth-sensing")){const Dt=u.getDepthInformation(ot[0]);Dt&&Dt.isValid&&Dt.texture&&_.init(t,Dt,i.renderState)}}for(let ot=0;ot<y.length;ot++){const st=M[ot],At=y[ot];st!==null&&At!==void 0&&At.update(st,j,l||a)}Mt&&Mt(G,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}const Qt=new Hc;Qt.setAnimationLoop(Bt),this.setAnimationLoop=function(G){Mt=G},this.dispose=function(){}}}const oi=new xn,sm=new ae;function rm(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Oc(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,S,y,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,S,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===We&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===We&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=t.get(p),y=S.envMap,M=S.envMapRotation;y&&(m.envMap.value=y,oi.copy(M),oi.x*=-1,oi.y*=-1,oi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),m.envMapRotation.value.setFromMatrix4(sm.makeRotationFromEuler(oi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,S,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===We&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function am(r,t,e,n){let i={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,y){const M=y.program;n.uniformBlockBinding(S,M)}function l(S,y){let M=i[S.id];M===void 0&&(g(S),M=h(S),i[S.id]=M,S.addEventListener("dispose",m));const P=y.program;n.updateUBOMapping(S,P);const A=t.render.frame;s[S.id]!==A&&(d(S),s[S.id]=A)}function h(S){const y=u();S.__bindingPointIndex=y;const M=r.createBuffer(),P=S.__size,A=S.usage;return r.bindBuffer(r.UNIFORM_BUFFER,M),r.bufferData(r.UNIFORM_BUFFER,P,A),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,M),M}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const y=i[S.id],M=S.uniforms,P=S.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let A=0,R=M.length;A<R;A++){const I=Array.isArray(M[A])?M[A]:[M[A]];for(let T=0,E=I.length;T<E;T++){const C=I[T];if(f(C,A,T,P)===!0){const V=C.__offset,F=Array.isArray(C.value)?C.value:[C.value];let Y=0;for(let Z=0;Z<F.length;Z++){const X=F[Z],Q=_(X);typeof X=="number"||typeof X=="boolean"?(C.__data[0]=X,r.bufferSubData(r.UNIFORM_BUFFER,V+Y,C.__data)):X.isMatrix3?(C.__data[0]=X.elements[0],C.__data[1]=X.elements[1],C.__data[2]=X.elements[2],C.__data[3]=0,C.__data[4]=X.elements[3],C.__data[5]=X.elements[4],C.__data[6]=X.elements[5],C.__data[7]=0,C.__data[8]=X.elements[6],C.__data[9]=X.elements[7],C.__data[10]=X.elements[8],C.__data[11]=0):(X.toArray(C.__data,Y),Y+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,V,C.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(S,y,M,P){const A=S.value,R=y+"_"+M;if(P[R]===void 0)return typeof A=="number"||typeof A=="boolean"?P[R]=A:P[R]=A.clone(),!0;{const I=P[R];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return P[R]=A,!0}else if(I.equals(A)===!1)return I.copy(A),!0}return!1}function g(S){const y=S.uniforms;let M=0;const P=16;for(let R=0,I=y.length;R<I;R++){const T=Array.isArray(y[R])?y[R]:[y[R]];for(let E=0,C=T.length;E<C;E++){const V=T[E],F=Array.isArray(V.value)?V.value:[V.value];for(let Y=0,Z=F.length;Y<Z;Y++){const X=F[Y],Q=_(X),W=M%P,at=W%Q.boundary,ft=W+at;M+=at,ft!==0&&P-ft<Q.storage&&(M+=P-ft),V.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=M,M+=Q.storage}}}const A=M%P;return A>0&&(M+=P-A),S.__size=M,S.__cache={},this}function _(S){const y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function m(S){const y=S.target;y.removeEventListener("dispose",m);const M=a.indexOf(y.__bindingPointIndex);a.splice(M,1),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function p(){for(const S in i)r.deleteBuffer(i[S]);a=[],i={},s={}}return{bind:c,update:l,dispose:p}}class om{constructor(t={}){const{canvas:e=Yl(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const S=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=en,this.toneMapping=jn,this.toneMappingExposure=1;const M=this;let P=!1,A=0,R=0,I=null,T=-1,E=null;const C=new ve,V=new ve;let F=null;const Y=new se(0);let Z=0,X=e.width,Q=e.height,W=1,at=null,ft=null;const Mt=new ve(0,0,X,Q),Bt=new ve(0,0,X,Q);let Qt=!1;const G=new kc;let j=!1,ot=!1;const st=new ae,At=new ae,Dt=new O,Ht=new ve,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Yt=!1;function xe(){return I===null?W:1}let N=n;function $e(b,D){return e.getContext(b,D)}try{const b={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ka}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",ht,!1),N===null){const D="webgl2";if(N=$e(D,b),N===null)throw $e(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Vt,Wt,Tt,ue,bt,w,v,B,$,tt,K,St,lt,pt,Zt,et,mt,wt,Ct,gt,Xt,Ot,oe,L;function ct(){Vt=new df(N),Vt.init(),Ot=new $p(N,Vt),Wt=new af(N,Vt,t,Ot),Tt=new Zp(N,Vt),Wt.reverseDepthBuffer&&d&&Tt.buffers.depth.setReversed(!0),ue=new mf(N),bt=new Up,w=new jp(N,Vt,Tt,bt,Wt,Ot,ue),v=new cf(M),B=new uf(M),$=new Sh(N),oe=new sf(N,$),tt=new ff(N,$,ue,oe),K=new _f(N,tt,$,ue),Ct=new gf(N,Wt,w),et=new of(bt),St=new Dp(M,v,B,Vt,Wt,oe,et),lt=new rm(M,bt),pt=new Np,Zt=new Hp(Vt),wt=new nf(M,v,B,Tt,K,f,c),mt=new qp(M,K,Wt),L=new am(N,ue,Wt,Tt),gt=new rf(N,Vt,ue),Xt=new pf(N,Vt,ue),ue.programs=St.programs,M.capabilities=Wt,M.extensions=Vt,M.properties=bt,M.renderLists=pt,M.shadowMap=mt,M.state=Tt,M.info=ue}ct();const q=new im(M,N);this.xr=q,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const b=Vt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Vt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(b){b!==void 0&&(W=b,this.setSize(X,Q,!1))},this.getSize=function(b){return b.set(X,Q)},this.setSize=function(b,D,k=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=b,Q=D,e.width=Math.floor(b*W),e.height=Math.floor(D*W),k===!0&&(e.style.width=b+"px",e.style.height=D+"px"),this.setViewport(0,0,b,D)},this.getDrawingBufferSize=function(b){return b.set(X*W,Q*W).floor()},this.setDrawingBufferSize=function(b,D,k){X=b,Q=D,W=k,e.width=Math.floor(b*k),e.height=Math.floor(D*k),this.setViewport(0,0,b,D)},this.getCurrentViewport=function(b){return b.copy(C)},this.getViewport=function(b){return b.copy(Mt)},this.setViewport=function(b,D,k,H){b.isVector4?Mt.set(b.x,b.y,b.z,b.w):Mt.set(b,D,k,H),Tt.viewport(C.copy(Mt).multiplyScalar(W).round())},this.getScissor=function(b){return b.copy(Bt)},this.setScissor=function(b,D,k,H){b.isVector4?Bt.set(b.x,b.y,b.z,b.w):Bt.set(b,D,k,H),Tt.scissor(V.copy(Bt).multiplyScalar(W).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(b){Tt.setScissorTest(Qt=b)},this.setOpaqueSort=function(b){at=b},this.setTransparentSort=function(b){ft=b},this.getClearColor=function(b){return b.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor.apply(wt,arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha.apply(wt,arguments)},this.clear=function(b=!0,D=!0,k=!0){let H=0;if(b){let U=!1;if(I!==null){const nt=I.texture.format;U=nt===Ya||nt===qa||nt===Xa}if(U){const nt=I.texture.type,ut=nt===Bn||nt===vi||nt===ms||nt===Zi||nt===Ga||nt===Va,_t=wt.getClearColor(),xt=wt.getClearAlpha(),Rt=_t.r,Nt=_t.g,vt=_t.b;ut?(g[0]=Rt,g[1]=Nt,g[2]=vt,g[3]=xt,N.clearBufferuiv(N.COLOR,0,g)):(_[0]=Rt,_[1]=Nt,_[2]=vt,_[3]=xt,N.clearBufferiv(N.COLOR,0,_))}else H|=N.COLOR_BUFFER_BIT}D&&(H|=N.DEPTH_BUFFER_BIT),k&&(H|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),pt.dispose(),Zt.dispose(),bt.dispose(),v.dispose(),B.dispose(),K.dispose(),oe.dispose(),L.dispose(),St.dispose(),q.dispose(),q.removeEventListener("sessionstart",Qa),q.removeEventListener("sessionend",to),ei.stop()};function J(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const b=ue.autoReset,D=mt.enabled,k=mt.autoUpdate,H=mt.needsUpdate,U=mt.type;ct(),ue.autoReset=b,mt.enabled=D,mt.autoUpdate=k,mt.needsUpdate=H,mt.type=U}function ht(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function It(b){const D=b.target;D.removeEventListener("dispose",It),ge(D)}function ge(b){Re(b),bt.remove(b)}function Re(b){const D=bt.get(b).programs;D!==void 0&&(D.forEach(function(k){St.releaseProgram(k)}),b.isShaderMaterial&&St.releaseShaderCache(b))}this.renderBufferDirect=function(b,D,k,H,U,nt){D===null&&(D=me);const ut=U.isMesh&&U.matrixWorld.determinant()<0,_t=Qc(b,D,k,H,U);Tt.setMaterial(H,ut);let xt=k.index,Rt=1;if(H.wireframe===!0){if(xt=tt.getWireframeAttribute(k),xt===void 0)return;Rt=2}const Nt=k.drawRange,vt=k.attributes.position;let Kt=Nt.start*Rt,ce=(Nt.start+Nt.count)*Rt;nt!==null&&(Kt=Math.max(Kt,nt.start*Rt),ce=Math.min(ce,(nt.start+nt.count)*Rt)),xt!==null?(Kt=Math.max(Kt,0),ce=Math.min(ce,xt.count)):vt!=null&&(Kt=Math.max(Kt,0),ce=Math.min(ce,vt.count));const de=ce-Kt;if(de<0||de===1/0)return;oe.setup(U,H,_t,k,xt);let Be,$t=gt;if(xt!==null&&(Be=$.get(xt),$t=Xt,$t.setIndex(Be)),U.isMesh)H.wireframe===!0?(Tt.setLineWidth(H.wireframeLinewidth*xe()),$t.setMode(N.LINES)):$t.setMode(N.TRIANGLES);else if(U.isLine){let yt=H.linewidth;yt===void 0&&(yt=1),Tt.setLineWidth(yt*xe()),U.isLineSegments?$t.setMode(N.LINES):U.isLineLoop?$t.setMode(N.LINE_LOOP):$t.setMode(N.LINE_STRIP)}else U.isPoints?$t.setMode(N.POINTS):U.isSprite&&$t.setMode(N.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)$t.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Vt.get("WEBGL_multi_draw"))$t.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const yt=U._multiDrawStarts,Cn=U._multiDrawCounts,Jt=U._multiDrawCount,an=xt?$.get(xt).bytesPerElement:1,Ei=bt.get(H).currentProgram.getUniforms();for(let qe=0;qe<Jt;qe++)Ei.setValue(N,"_gl_DrawID",qe),$t.render(yt[qe]/an,Cn[qe])}else if(U.isInstancedMesh)$t.renderInstances(Kt,de,U.count);else if(k.isInstancedBufferGeometry){const yt=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Cn=Math.min(k.instanceCount,yt);$t.renderInstances(Kt,de,Cn)}else $t.render(Kt,de)};function te(b,D,k){b.transparent===!0&&b.side===Ne&&b.forceSinglePass===!1?(b.side=We,b.needsUpdate=!0,Ms(b,D,k),b.side=zn,b.needsUpdate=!0,Ms(b,D,k),b.side=Ne):Ms(b,D,k)}this.compile=function(b,D,k=null){k===null&&(k=b),p=Zt.get(k),p.init(D),y.push(p),k.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),b!==k&&b.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights();const H=new Set;return b.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const nt=U.material;if(nt)if(Array.isArray(nt))for(let ut=0;ut<nt.length;ut++){const _t=nt[ut];te(_t,k,U),H.add(_t)}else te(nt,k,U),H.add(nt)}),y.pop(),p=null,H},this.compileAsync=function(b,D,k=null){const H=this.compile(b,D,k);return new Promise(U=>{function nt(){if(H.forEach(function(ut){bt.get(ut).currentProgram.isReady()&&H.delete(ut)}),H.size===0){U(b);return}setTimeout(nt,10)}Vt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let rn=null;function An(b){rn&&rn(b)}function Qa(){ei.stop()}function to(){ei.start()}const ei=new Hc;ei.setAnimationLoop(An),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(b){rn=b,q.setAnimationLoop(b),b===null?ei.stop():ei.start()},q.addEventListener("sessionstart",Qa),q.addEventListener("sessionend",to),this.render=function(b,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(D),D=q.getCamera()),b.isScene===!0&&b.onBeforeRender(M,b,D,I),p=Zt.get(b,y.length),p.init(D),y.push(p),At.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),G.setFromProjectionMatrix(At),ot=this.localClippingEnabled,j=et.init(this.clippingPlanes,ot),m=pt.get(b,S.length),m.init(),S.push(m),q.enabled===!0&&q.isPresenting===!0){const nt=M.xr.getDepthSensingMesh();nt!==null&&pr(nt,D,-1/0,M.sortObjects)}pr(b,D,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(at,ft),Yt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Yt&&wt.addToRenderList(m,b),this.info.render.frame++,j===!0&&et.beginShadows();const k=p.state.shadowsArray;mt.render(k,b,D),j===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,U=m.transmissive;if(p.setupLights(),D.isArrayCamera){const nt=D.cameras;if(U.length>0)for(let ut=0,_t=nt.length;ut<_t;ut++){const xt=nt[ut];no(H,U,b,xt)}Yt&&wt.render(b);for(let ut=0,_t=nt.length;ut<_t;ut++){const xt=nt[ut];eo(m,b,xt,xt.viewport)}}else U.length>0&&no(H,U,b,D),Yt&&wt.render(b),eo(m,b,D);I!==null&&(w.updateMultisampleRenderTarget(I),w.updateRenderTargetMipmap(I)),b.isScene===!0&&b.onAfterRender(M,b,D),oe.resetDefaultState(),T=-1,E=null,y.pop(),y.length>0?(p=y[y.length-1],j===!0&&et.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function pr(b,D,k,H){if(b.visible===!1)return;if(b.layers.test(D.layers)){if(b.isGroup)k=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(D);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||G.intersectsSprite(b)){H&&Ht.setFromMatrixPosition(b.matrixWorld).applyMatrix4(At);const ut=K.update(b),_t=b.material;_t.visible&&m.push(b,ut,_t,k,Ht.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||G.intersectsObject(b))){const ut=K.update(b),_t=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ht.copy(b.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Ht.copy(ut.boundingSphere.center)),Ht.applyMatrix4(b.matrixWorld).applyMatrix4(At)),Array.isArray(_t)){const xt=ut.groups;for(let Rt=0,Nt=xt.length;Rt<Nt;Rt++){const vt=xt[Rt],Kt=_t[vt.materialIndex];Kt&&Kt.visible&&m.push(b,ut,Kt,k,Ht.z,vt)}}else _t.visible&&m.push(b,ut,_t,k,Ht.z,null)}}const nt=b.children;for(let ut=0,_t=nt.length;ut<_t;ut++)pr(nt[ut],D,k,H)}function eo(b,D,k,H){const U=b.opaque,nt=b.transmissive,ut=b.transparent;p.setupLightsView(k),j===!0&&et.setGlobalState(M.clippingPlanes,k),H&&Tt.viewport(C.copy(H)),U.length>0&&vs(U,D,k),nt.length>0&&vs(nt,D,k),ut.length>0&&vs(ut,D,k),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function no(b,D,k,H){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new $n(1,1,{generateMipmaps:!0,type:Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float")?gs:Bn,minFilter:xi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qt.workingColorSpace}));const nt=p.state.transmissionRenderTarget[H.id],ut=H.viewport||C;nt.setSize(ut.z,ut.w);const _t=M.getRenderTarget();M.setRenderTarget(nt),M.getClearColor(Y),Z=M.getClearAlpha(),Z<1&&M.setClearColor(16777215,.5),M.clear(),Yt&&wt.render(k);const xt=M.toneMapping;M.toneMapping=jn;const Rt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),j===!0&&et.setGlobalState(M.clippingPlanes,H),vs(b,k,H),w.updateMultisampleRenderTarget(nt),w.updateRenderTargetMipmap(nt),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let vt=0,Kt=D.length;vt<Kt;vt++){const ce=D[vt],de=ce.object,Be=ce.geometry,$t=ce.material,yt=ce.group;if($t.side===Ne&&de.layers.test(H.layers)){const Cn=$t.side;$t.side=We,$t.needsUpdate=!0,io(de,k,H,Be,$t,yt),$t.side=Cn,$t.needsUpdate=!0,Nt=!0}}Nt===!0&&(w.updateMultisampleRenderTarget(nt),w.updateRenderTargetMipmap(nt))}M.setRenderTarget(_t),M.setClearColor(Y,Z),Rt!==void 0&&(H.viewport=Rt),M.toneMapping=xt}function vs(b,D,k){const H=D.isScene===!0?D.overrideMaterial:null;for(let U=0,nt=b.length;U<nt;U++){const ut=b[U],_t=ut.object,xt=ut.geometry,Rt=H===null?ut.material:H,Nt=ut.group;_t.layers.test(k.layers)&&io(_t,D,k,xt,Rt,Nt)}}function io(b,D,k,H,U,nt){b.onBeforeRender(M,D,k,H,U,nt),b.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),U.onBeforeRender(M,D,k,H,b,nt),U.transparent===!0&&U.side===Ne&&U.forceSinglePass===!1?(U.side=We,U.needsUpdate=!0,M.renderBufferDirect(k,D,H,U,b,nt),U.side=zn,U.needsUpdate=!0,M.renderBufferDirect(k,D,H,U,b,nt),U.side=Ne):M.renderBufferDirect(k,D,H,U,b,nt),b.onAfterRender(M,D,k,H,U,nt)}function Ms(b,D,k){D.isScene!==!0&&(D=me);const H=bt.get(b),U=p.state.lights,nt=p.state.shadowsArray,ut=U.state.version,_t=St.getParameters(b,U.state,nt,D,k),xt=St.getProgramCacheKey(_t);let Rt=H.programs;H.environment=b.isMeshStandardMaterial?D.environment:null,H.fog=D.fog,H.envMap=(b.isMeshStandardMaterial?B:v).get(b.envMap||H.environment),H.envMapRotation=H.environment!==null&&b.envMap===null?D.environmentRotation:b.envMapRotation,Rt===void 0&&(b.addEventListener("dispose",It),Rt=new Map,H.programs=Rt);let Nt=Rt.get(xt);if(Nt!==void 0){if(H.currentProgram===Nt&&H.lightsStateVersion===ut)return ro(b,_t),Nt}else _t.uniforms=St.getUniforms(b),b.onBeforeCompile(_t,M),Nt=St.acquireProgram(_t,xt),Rt.set(xt,Nt),H.uniforms=_t.uniforms;const vt=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(vt.clippingPlanes=et.uniform),ro(b,_t),H.needsLights=el(b),H.lightsStateVersion=ut,H.needsLights&&(vt.ambientLightColor.value=U.state.ambient,vt.lightProbe.value=U.state.probe,vt.directionalLights.value=U.state.directional,vt.directionalLightShadows.value=U.state.directionalShadow,vt.spotLights.value=U.state.spot,vt.spotLightShadows.value=U.state.spotShadow,vt.rectAreaLights.value=U.state.rectArea,vt.ltc_1.value=U.state.rectAreaLTC1,vt.ltc_2.value=U.state.rectAreaLTC2,vt.pointLights.value=U.state.point,vt.pointLightShadows.value=U.state.pointShadow,vt.hemisphereLights.value=U.state.hemi,vt.directionalShadowMap.value=U.state.directionalShadowMap,vt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,vt.spotShadowMap.value=U.state.spotShadowMap,vt.spotLightMatrix.value=U.state.spotLightMatrix,vt.spotLightMap.value=U.state.spotLightMap,vt.pointShadowMap.value=U.state.pointShadowMap,vt.pointShadowMatrix.value=U.state.pointShadowMatrix),H.currentProgram=Nt,H.uniformsList=null,Nt}function so(b){if(b.uniformsList===null){const D=b.currentProgram.getUniforms();b.uniformsList=sr.seqWithValue(D.seq,b.uniforms)}return b.uniformsList}function ro(b,D){const k=bt.get(b);k.outputColorSpace=D.outputColorSpace,k.batching=D.batching,k.batchingColor=D.batchingColor,k.instancing=D.instancing,k.instancingColor=D.instancingColor,k.instancingMorph=D.instancingMorph,k.skinning=D.skinning,k.morphTargets=D.morphTargets,k.morphNormals=D.morphNormals,k.morphColors=D.morphColors,k.morphTargetsCount=D.morphTargetsCount,k.numClippingPlanes=D.numClippingPlanes,k.numIntersection=D.numClipIntersection,k.vertexAlphas=D.vertexAlphas,k.vertexTangents=D.vertexTangents,k.toneMapping=D.toneMapping}function Qc(b,D,k,H,U){D.isScene!==!0&&(D=me),w.resetTextureUnits();const nt=D.fog,ut=H.isMeshStandardMaterial?D.environment:null,_t=I===null?M.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Mi,xt=(H.isMeshStandardMaterial?B:v).get(H.envMap||ut),Rt=H.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Nt=!!k.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),vt=!!k.morphAttributes.position,Kt=!!k.morphAttributes.normal,ce=!!k.morphAttributes.color;let de=jn;H.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(de=M.toneMapping);const Be=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,$t=Be!==void 0?Be.length:0,yt=bt.get(H),Cn=p.state.lights;if(j===!0&&(ot===!0||b!==E)){const Je=b===E&&H.id===T;et.setState(H,b,Je)}let Jt=!1;H.version===yt.__version?(yt.needsLights&&yt.lightsStateVersion!==Cn.state.version||yt.outputColorSpace!==_t||U.isBatchedMesh&&yt.batching===!1||!U.isBatchedMesh&&yt.batching===!0||U.isBatchedMesh&&yt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&yt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&yt.instancing===!1||!U.isInstancedMesh&&yt.instancing===!0||U.isSkinnedMesh&&yt.skinning===!1||!U.isSkinnedMesh&&yt.skinning===!0||U.isInstancedMesh&&yt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&yt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&yt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&yt.instancingMorph===!1&&U.morphTexture!==null||yt.envMap!==xt||H.fog===!0&&yt.fog!==nt||yt.numClippingPlanes!==void 0&&(yt.numClippingPlanes!==et.numPlanes||yt.numIntersection!==et.numIntersection)||yt.vertexAlphas!==Rt||yt.vertexTangents!==Nt||yt.morphTargets!==vt||yt.morphNormals!==Kt||yt.morphColors!==ce||yt.toneMapping!==de||yt.morphTargetsCount!==$t)&&(Jt=!0):(Jt=!0,yt.__version=H.version);let an=yt.currentProgram;Jt===!0&&(an=Ms(H,D,U));let Ei=!1,qe=!1,ts=!1;const fe=an.getUniforms(),vn=yt.uniforms;if(Tt.useProgram(an.program)&&(Ei=!0,qe=!0,ts=!0),H.id!==T&&(T=H.id,qe=!0),Ei||E!==b){Tt.buffers.depth.getReversed()?(st.copy(b.projectionMatrix),Kl(st),jl(st),fe.setValue(N,"projectionMatrix",st)):fe.setValue(N,"projectionMatrix",b.projectionMatrix),fe.setValue(N,"viewMatrix",b.matrixWorldInverse);const Hn=fe.map.cameraPosition;Hn!==void 0&&Hn.setValue(N,Dt.setFromMatrixPosition(b.matrixWorld)),Wt.logarithmicDepthBuffer&&fe.setValue(N,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&fe.setValue(N,"isOrthographic",b.isOrthographicCamera===!0),E!==b&&(E=b,qe=!0,ts=!0)}if(U.isSkinnedMesh){fe.setOptional(N,U,"bindMatrix"),fe.setOptional(N,U,"bindMatrixInverse");const Je=U.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),fe.setValue(N,"boneTexture",Je.boneTexture,w))}U.isBatchedMesh&&(fe.setOptional(N,U,"batchingTexture"),fe.setValue(N,"batchingTexture",U._matricesTexture,w),fe.setOptional(N,U,"batchingIdTexture"),fe.setValue(N,"batchingIdTexture",U._indirectTexture,w),fe.setOptional(N,U,"batchingColorTexture"),U._colorsTexture!==null&&fe.setValue(N,"batchingColorTexture",U._colorsTexture,w));const es=k.morphAttributes;if((es.position!==void 0||es.normal!==void 0||es.color!==void 0)&&Ct.update(U,k,an),(qe||yt.receiveShadow!==U.receiveShadow)&&(yt.receiveShadow=U.receiveShadow,fe.setValue(N,"receiveShadow",U.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(vn.envMap.value=xt,vn.flipEnvMap.value=xt.isCubeTexture&&xt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&D.environment!==null&&(vn.envMapIntensity.value=D.environmentIntensity),qe&&(fe.setValue(N,"toneMappingExposure",M.toneMappingExposure),yt.needsLights&&tl(vn,ts),nt&&H.fog===!0&&lt.refreshFogUniforms(vn,nt),lt.refreshMaterialUniforms(vn,H,W,Q,p.state.transmissionRenderTarget[b.id]),sr.upload(N,so(yt),vn,w)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(sr.upload(N,so(yt),vn,w),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&fe.setValue(N,"center",U.center),fe.setValue(N,"modelViewMatrix",U.modelViewMatrix),fe.setValue(N,"normalMatrix",U.normalMatrix),fe.setValue(N,"modelMatrix",U.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const Je=H.uniformsGroups;for(let Hn=0,Gn=Je.length;Hn<Gn;Hn++){const ao=Je[Hn];L.update(ao,an),L.bind(ao,an)}}return an}function tl(b,D){b.ambientLightColor.needsUpdate=D,b.lightProbe.needsUpdate=D,b.directionalLights.needsUpdate=D,b.directionalLightShadows.needsUpdate=D,b.pointLights.needsUpdate=D,b.pointLightShadows.needsUpdate=D,b.spotLights.needsUpdate=D,b.spotLightShadows.needsUpdate=D,b.rectAreaLights.needsUpdate=D,b.hemisphereLights.needsUpdate=D}function el(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(b,D,k){bt.get(b.texture).__webglTexture=D,bt.get(b.depthTexture).__webglTexture=k;const H=bt.get(b);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=k===void 0,H.__autoAllocateDepthBuffer||Vt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,D){const k=bt.get(b);k.__webglFramebuffer=D,k.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(b,D=0,k=0){I=b,A=D,R=k;let H=!0,U=null,nt=!1,ut=!1;if(b){const xt=bt.get(b);if(xt.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(N.FRAMEBUFFER,null),H=!1;else if(xt.__webglFramebuffer===void 0)w.setupRenderTarget(b);else if(xt.__hasExternalTextures)w.rebindTextures(b,bt.get(b.texture).__webglTexture,bt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const vt=b.depthTexture;if(xt.__boundDepthTexture!==vt){if(vt!==null&&bt.has(vt)&&(b.width!==vt.image.width||b.height!==vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(b)}}const Rt=b.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(ut=!0);const Nt=bt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Nt[D])?U=Nt[D][k]:U=Nt[D],nt=!0):b.samples>0&&w.useMultisampledRTT(b)===!1?U=bt.get(b).__webglMultisampledFramebuffer:Array.isArray(Nt)?U=Nt[k]:U=Nt,C.copy(b.viewport),V.copy(b.scissor),F=b.scissorTest}else C.copy(Mt).multiplyScalar(W).floor(),V.copy(Bt).multiplyScalar(W).floor(),F=Qt;if(Tt.bindFramebuffer(N.FRAMEBUFFER,U)&&H&&Tt.drawBuffers(b,U),Tt.viewport(C),Tt.scissor(V),Tt.setScissorTest(F),nt){const xt=bt.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+D,xt.__webglTexture,k)}else if(ut){const xt=bt.get(b.texture),Rt=D||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,xt.__webglTexture,k||0,Rt)}T=-1},this.readRenderTargetPixels=function(b,D,k,H,U,nt,ut){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=bt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ut!==void 0&&(_t=_t[ut]),_t){Tt.bindFramebuffer(N.FRAMEBUFFER,_t);try{const xt=b.texture,Rt=xt.format,Nt=xt.type;if(!Wt.textureFormatReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Wt.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=b.width-H&&k>=0&&k<=b.height-U&&N.readPixels(D,k,H,U,Ot.convert(Rt),Ot.convert(Nt),nt)}finally{const xt=I!==null?bt.get(I).__webglFramebuffer:null;Tt.bindFramebuffer(N.FRAMEBUFFER,xt)}}},this.readRenderTargetPixelsAsync=async function(b,D,k,H,U,nt,ut){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=bt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ut!==void 0&&(_t=_t[ut]),_t){const xt=b.texture,Rt=xt.format,Nt=xt.type;if(!Wt.textureFormatReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Wt.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=b.width-H&&k>=0&&k<=b.height-U){Tt.bindFramebuffer(N.FRAMEBUFFER,_t);const vt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,vt),N.bufferData(N.PIXEL_PACK_BUFFER,nt.byteLength,N.STREAM_READ),N.readPixels(D,k,H,U,Ot.convert(Rt),Ot.convert(Nt),0);const Kt=I!==null?bt.get(I).__webglFramebuffer:null;Tt.bindFramebuffer(N.FRAMEBUFFER,Kt);const ce=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Zl(N,ce,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,vt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,nt),N.deleteBuffer(vt),N.deleteSync(ce),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,D=null,k=0){b.isTexture!==!0&&(ls("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,b=arguments[1]);const H=Math.pow(2,-k),U=Math.floor(b.image.width*H),nt=Math.floor(b.image.height*H),ut=D!==null?D.x:0,_t=D!==null?D.y:0;w.setTexture2D(b,0),N.copyTexSubImage2D(N.TEXTURE_2D,k,0,0,ut,_t,U,nt),Tt.unbindTexture()},this.copyTextureToTexture=function(b,D,k=null,H=null,U=0){b.isTexture!==!0&&(ls("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,b=arguments[1],D=arguments[2],U=arguments[3]||0,k=null);let nt,ut,_t,xt,Rt,Nt,vt,Kt,ce;const de=b.isCompressedTexture?b.mipmaps[U]:b.image;k!==null?(nt=k.max.x-k.min.x,ut=k.max.y-k.min.y,_t=k.isBox3?k.max.z-k.min.z:1,xt=k.min.x,Rt=k.min.y,Nt=k.isBox3?k.min.z:0):(nt=de.width,ut=de.height,_t=de.depth||1,xt=0,Rt=0,Nt=0),H!==null?(vt=H.x,Kt=H.y,ce=H.z):(vt=0,Kt=0,ce=0);const Be=Ot.convert(D.format),$t=Ot.convert(D.type);let yt;D.isData3DTexture?(w.setTexture3D(D,0),yt=N.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(w.setTexture2DArray(D,0),yt=N.TEXTURE_2D_ARRAY):(w.setTexture2D(D,0),yt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,D.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,D.unpackAlignment);const Cn=N.getParameter(N.UNPACK_ROW_LENGTH),Jt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),an=N.getParameter(N.UNPACK_SKIP_PIXELS),Ei=N.getParameter(N.UNPACK_SKIP_ROWS),qe=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,de.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,de.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,xt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Rt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Nt);const ts=b.isDataArrayTexture||b.isData3DTexture,fe=D.isDataArrayTexture||D.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const vn=bt.get(b),es=bt.get(D),Je=bt.get(vn.__renderTarget),Hn=bt.get(es.__renderTarget);Tt.bindFramebuffer(N.READ_FRAMEBUFFER,Je.__webglFramebuffer),Tt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Hn.__webglFramebuffer);for(let Gn=0;Gn<_t;Gn++)ts&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,bt.get(b).__webglTexture,U,Nt+Gn),b.isDepthTexture?(fe&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,bt.get(D).__webglTexture,U,ce+Gn),N.blitFramebuffer(xt,Rt,nt,ut,vt,Kt,nt,ut,N.DEPTH_BUFFER_BIT,N.NEAREST)):fe?N.copyTexSubImage3D(yt,U,vt,Kt,ce+Gn,xt,Rt,nt,ut):N.copyTexSubImage2D(yt,U,vt,Kt,ce+Gn,xt,Rt,nt,ut);Tt.bindFramebuffer(N.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else fe?b.isDataTexture||b.isData3DTexture?N.texSubImage3D(yt,U,vt,Kt,ce,nt,ut,_t,Be,$t,de.data):D.isCompressedArrayTexture?N.compressedTexSubImage3D(yt,U,vt,Kt,ce,nt,ut,_t,Be,de.data):N.texSubImage3D(yt,U,vt,Kt,ce,nt,ut,_t,Be,$t,de):b.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,U,vt,Kt,nt,ut,Be,$t,de.data):b.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,U,vt,Kt,de.width,de.height,Be,de.data):N.texSubImage2D(N.TEXTURE_2D,U,vt,Kt,nt,ut,Be,$t,de);N.pixelStorei(N.UNPACK_ROW_LENGTH,Cn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Jt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,an),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ei),N.pixelStorei(N.UNPACK_SKIP_IMAGES,qe),U===0&&D.generateMipmaps&&N.generateMipmap(yt),Tt.unbindTexture()},this.copyTextureToTexture3D=function(b,D,k=null,H=null,U=0){return b.isTexture!==!0&&(ls("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,H=arguments[1]||null,b=arguments[2],D=arguments[3],U=arguments[4]||0),ls('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,D,k,H,U)},this.initRenderTarget=function(b){bt.get(b).__webglFramebuffer===void 0&&w.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?w.setTextureCube(b,0):b.isData3DTexture?w.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?w.setTexture2DArray(b,0):w.setTexture2D(b,0),Tt.unbindTexture()},this.resetState=function(){A=0,R=0,I=null,Tt.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=qt._getUnpackColorSpace()}}class rc extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class cm extends Oe{constructor(t=null,e=1,n=1,i,s,a,o,c,l=be,h=be,u,d){super(null,a,o,c,l,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class sn extends _n{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const zi=new ae,ac=new ae,Gs=[],oc=new Si,lm=new ae,os=new Ve,cs=new xs;class wn extends Ve{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new sn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,lm)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zi),oc.copy(t.boundingBox).applyMatrix4(zi),this.boundingBox.union(oc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zi),cs.copy(t.boundingSphere).applyMatrix4(zi),this.boundingSphere.union(cs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(os.geometry=this.geometry,os.material=this.material,os.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cs.copy(this.boundingSphere),cs.applyMatrix4(n),t.ray.intersectsSphere(cs)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,zi),ac.multiplyMatrices(n,zi),os.matrixWorld=ac,os.raycast(t,Gs);for(let a=0,o=Gs.length;a<o;a++){const c=Gs[a];c.instanceId=s,c.object=this,e.push(c)}Gs.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new sn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new cm(new Float32Array(i*this.count),i,this.count,Wa,Tn));const s=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=i*t;s[c]=o,s.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class hm extends Oe{constructor(t,e,n,i,s,a,o,c,l){super(t,e,n,i,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ka}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ka);const pe=9,it=46,um=12,kt=um/2,In=2.7,Xr=4.95,Pt=.4,ne=pe*it,Lt=pe+1,Mn=20,Vs=8,or=.1,Ee=.42,fi=.95,qc=typeof matchMedia<"u"&&(matchMedia("(pointer:coarse)").matches||(navigator.hardwareConcurrency||8)<=4),Yc=qc?250:340,ds=340/Yc,Ws=[.72*ds,.88*ds,1.25*ds],dm=.6*ds,fm=1.7*ds,cc=Math.PI*2,jt=(r,t,e)=>r<t?t:r>e?e:r,Xs=(r,t,e)=>{const n=jt((e-r)/(t-r),0,1);return n*n*(3-2*n)};function lc(r){for(;r>Math.PI;)r-=cc;for(;r<-Math.PI;)r+=cc;return r}const Ut=(r,t)=>r+Math.random()*(t-r);class pm{constructor(t){x(this,"s");this.s=t>>>0}next(){this.s=this.s+1831565813>>>0;let t=this.s;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}range(t,e){return t+this.next()*(e-t)}int(t){return Math.floor(this.next()*t)}chance(t){return this.next()<t}pick(t){return t[this.int(t.length)]}}class mm{constructor(){x(this,"moveX",0);x(this,"moveY",0);x(this,"gas",0);x(this,"brakeBtn",0);x(this,"fire",!1);x(this,"handbrake",!1);x(this,"pinch",1);x(this,"enterEdge",!1);x(this,"swapEdge",!1);x(this,"zoomEdge",!1);x(this,"skipEdge",!1);x(this,"keys",new Set);x(this,"stickX",0);x(this,"stickY",0);x(this,"touchFire",!1);x(this,"touchGas",!1);x(this,"touchBrake",!1);x(this,"mouseFire",!1);window.addEventListener("keydown",e=>{if(e.repeat){this.maybePrevent(e);return}switch(this.keys.add(e.code),e.code){case"KeyE":case"Enter":this.enterEdge=!0;break;case"KeyZ":case"KeyC":this.zoomEdge=!0;break;case"KeyN":this.skipEdge=!0;break}this.maybePrevent(e)}),window.addEventListener("keyup",e=>{this.keys.delete(e.code)}),window.addEventListener("blur",()=>{this.keys.clear(),this.mouseFire=!1}),window.addEventListener("wheel",e=>{this.pinch*=e.deltaY>0?1.1:1/1.1,e.preventDefault()},{passive:!1}),document.getElementById("game").addEventListener("mousedown",e=>{e.button===0&&(this.mouseFire=!0)}),window.addEventListener("mouseup",()=>this.mouseFire=!1)}maybePrevent(t){(t.code==="Space"||t.code==="Tab"||t.code.startsWith("Arrow"))&&t.preventDefault()}triggerEnter(){this.enterEdge=!0}triggerSwap(){this.swapEdge=!0}triggerZoom(){this.zoomEdge=!0}takeEnter(){const t=this.enterEdge;return this.enterEdge=!1,t}takeSwap(){const t=this.swapEdge;return this.swapEdge=!1,t}takeZoom(){const t=this.zoomEdge;return this.zoomEdge=!1,t}takeSkip(){const t=this.skipEdge;return this.skipEdge=!1,t}takePinch(){const t=this.pinch;return this.pinch=1,t}poll(){const t=this.keys;let e=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),n=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0);e!==0&&n!==0&&(e*=.7071,n*=.7071),(this.stickX!==0||this.stickY!==0)&&(e=this.stickX,n=this.stickY),this.moveX=jt(e,-1,1),this.moveY=jt(n,-1,1),this.gas=this.touchGas?1:0,this.brakeBtn=this.touchBrake||t.has("ShiftLeft")||t.has("ShiftRight")?1:0,this.handbrake=t.has("Space"),this.fire=this.touchFire||this.mouseFire||t.has("KeyJ")||t.has("KeyF")||t.has("ControlLeft")}}class gm{constructor(t){x(this,"base",document.getElementById("stick-base"));x(this,"knob",document.getElementById("stick-knob"));x(this,"zone",document.getElementById("stick-zone"));x(this,"pinchZone",document.getElementById("pinch-zone"));x(this,"stickId",-1);x(this,"ox",0);x(this,"oy",0);x(this,"R",54);x(this,"pts",new Map);x(this,"lastDist",0);this.input=t,("ontouchstart"in window||navigator.maxTouchPoints>0||matchMedia("(pointer:coarse)").matches)&&document.body.classList.add("touch"),window.addEventListener("pointerdown",i=>{i.pointerType==="touch"&&document.body.classList.add("touch")},{passive:!0}),this.resetBase(),window.addEventListener("resize",()=>this.stickId<0&&this.resetBase());const n=i=>i.preventDefault();document.addEventListener("touchmove",n,{passive:!1}),document.addEventListener("touchstart",i=>{i.touches.length>1&&i.preventDefault()},{passive:!1}),document.addEventListener("gesturestart",n),document.addEventListener("gesturechange",n),document.addEventListener("contextmenu",n),document.addEventListener("dblclick",n),this.zone.addEventListener("pointerdown",i=>this.stickDown(i)),this.zone.addEventListener("pointermove",i=>this.stickMove(i)),this.zone.addEventListener("pointerup",i=>this.stickUp(i)),this.zone.addEventListener("pointercancel",i=>this.stickUp(i)),this.pinchZone.addEventListener("pointerdown",i=>this.pinchDown(i)),this.pinchZone.addEventListener("pointermove",i=>this.pinchMove(i)),this.pinchZone.addEventListener("pointerup",i=>this.pinchUp(i)),this.pinchZone.addEventListener("pointercancel",i=>this.pinchUp(i)),this.hold("btn-fire",i=>t.touchFire=i),this.hold("btn-gas",i=>t.touchGas=i),this.hold("btn-brake",i=>t.touchBrake=i),this.tap("btn-enter",()=>t.triggerEnter()),this.tap("btn-zoom",()=>t.triggerZoom())}hold(t,e){const n=document.getElementById(t),i=a=>{a.preventDefault(),n.setPointerCapture(a.pointerId),n.classList.add("down"),e(!0)},s=a=>{a.preventDefault(),n.classList.remove("down"),e(!1)};n.addEventListener("pointerdown",i),n.addEventListener("pointerup",s),n.addEventListener("pointercancel",s),n.addEventListener("lostpointercapture",s)}tap(t,e){const n=document.getElementById(t);n.addEventListener("pointerdown",s=>{s.preventDefault(),n.classList.add("down"),e()});const i=()=>n.classList.remove("down");n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i),n.addEventListener("pointerleave",i)}resetBase(){const t=window.innerHeight;this.setBase(96,t-Math.max(110,t*.18)),this.base.classList.remove("active"),this.knob.style.transform="translate(0px,0px)"}setBase(t,e){this.base.style.left=`${t}px`,this.base.style.top=`${e}px`,this.base.style.bottom="auto",this.base.style.transform="none"}stickDown(t){this.stickId>=0||(t.preventDefault(),this.stickId=t.pointerId,this.zone.setPointerCapture(t.pointerId),this.ox=t.clientX,this.oy=t.clientY,this.setBase(this.ox,this.oy),this.base.classList.add("active"),this.stickMove(t))}stickMove(t){if(t.pointerId!==this.stickId)return;t.preventDefault();let e=t.clientX-this.ox,n=t.clientY-this.oy;const i=Math.hypot(e,n);i>this.R&&(e=e/i*this.R,n=n/i*this.R),this.knob.style.transform=`translate(${e}px,${n}px)`;let s=e/this.R,a=-n/this.R;const o=Math.hypot(s,a);if(o<.14)s=0,a=0;else{const c=(o-.14)/.86/o;s*=c,a*=c}this.input.stickX=s,this.input.stickY=a}stickUp(t){t.pointerId===this.stickId&&(this.stickId=-1,this.input.stickX=0,this.input.stickY=0,this.resetBase())}pinchDown(t){this.pinchZone.setPointerCapture(t.pointerId),this.pts.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.lastDist=0}pinchMove(t){const e=this.pts.get(t.pointerId);if(e&&(e.x=t.clientX,e.y=t.clientY,this.pts.size===2)){const n=this.pts.values(),i=n.next().value,s=n.next().value,a=Math.hypot(i.x-s.x,i.y-s.y);this.lastDist>0&&a>0&&(this.input.pinch*=this.lastDist/a),this.lastDist=a}}pinchUp(t){this.pts.delete(t.pointerId),this.lastDist=0}}const _m=r=>(r>>16&255)/255,xm=r=>(r>>8&255)/255,vm=r=>(r&255)/255;class $i{constructor(){x(this,"p",[]);x(this,"n",[]);x(this,"c",[]);x(this,"uv",[]);x(this,"fx",[]);x(this,"idx",[]);x(this,"vc",0)}vertex(t,e,n,i,s,a,o,c,l,h,u,d){return this.p.push(t,e,n),this.n.push(i,s,a),this.c.push(_m(o),xm(o),vm(o)),this.uv.push(c,l),this.fx.push(h,u,d),this.vc++}face(t,e,n,i,s,a,o=0,c=0,l=0){const h=this.vc;for(let u=0;u<4;u++)this.vertex(t[u*3],t[u*3+1],t[u*3+2],e,n,i,s,a?a[u*2]:0,a?a[u*2+1]:0,o,c,l);this.idx.push(h,h+1,h+2,h,h+2,h+3)}tri(t,e,n,i,s,a,o,c,l,h,u,d,f,g=0,_=0,m=0){const p=this.vertex(t,e,n,h,u,d,f,0,0,g,_,m),S=this.vertex(i,s,a,h,u,d,f,0,0,g,_,m),y=this.vertex(o,c,l,h,u,d,f,0,0,g,_,m);this.idx.push(p,S,y)}flat(t,e,n,i,s,a,o=0){this.face([t,s,e,t,s,i,n,s,i,n,s,e],0,1,0,a,null,0,o,0)}box(t,e,n,i,s,a,o,c,l={}){const h=l.win?1:0,u=l.emit??0,d=l.paint??0,f=l.seed??0,g=l.vBase??0;if(l.noTop||this.face([t,s,n,t,s,a,i,s,a,i,s,n],0,1,0,o,null,0,u,d),l.bottom&&this.face([t,e,n,i,e,n,i,e,a,t,e,a],0,-1,0,c,null,0,u,d),l.noSides)return;const _=Math.max(1,Math.round((s-g)/3.2)),m=(s-g)/_,p=y=>(y-g)/m;let S=null;if(h){const y=i-t,M=y/Math.max(1,Math.round(y/2.6));S=[0,p(e),y/M,p(e),y/M,p(s),0,p(s)].map((P,A)=>A%2===0?P+f*13:P)}if(this.face([t,e,a,i,e,a,i,s,a,t,s,a],0,0,1,c,S,h,u,d),this.face([i,e,n,t,e,n,t,s,n,i,s,n],0,0,-1,c,S,h,u,d),h){const y=a-n,M=y/Math.max(1,Math.round(y/2.6));S=[0,p(e),y/M,p(e),y/M,p(s),0,p(s)].map((P,A)=>A%2===0?P+f*13+5:P)}this.face([i,e,a,i,e,n,i,s,n,i,s,a],1,0,0,c,S,h,u,d),this.face([t,e,n,t,e,a,t,s,a,t,s,n],-1,0,0,c,S,h,u,d)}ramp(t,e,n,i,s,a,o,c,l,h,u){const d=s!==0,f=d?s>0?t:n:a>0?e:i,g=d?s>0?n:t:a>0?i:e,_=Math.abs(g-f),m=o/_,p=-s*m,S=-a*m,y=Math.hypot(p,1,S),M=(C,V,F)=>d?[C,c+F,V]:[V,c+F,C],P=d?e:t,A=d?i:n,R=6;for(let C=0;C<R;C++){const V=f+(g-f)*C/R,F=f+(g-f)*(C+1)/R,Y=o*C/R,Z=o*(C+1)/R,X=C%2===0?l:u;this.face([...M(V,P,Y),...M(V,A,Y),...M(F,A,Z),...M(F,P,Z)],p/y,1/y,S/y,X,null)}const I=d?s:0,T=d?0:a;this.face([...M(g,P,0),...M(g,A,0),...M(g,A,o),...M(g,P,o)],I,0,T,h,null);const E=(C,V)=>{const F=M(f,C,0),Y=M(g,C,0),Z=M(g,C,o);d?this.tri(F[0],F[1],F[2],Y[0],Y[1],Y[2],Z[0],Z[1],Z[2],0,0,V,h):this.tri(F[0],F[1],F[2],Y[0],Y[1],Y[2],Z[0],Z[1],Z[2],V,0,0,h)};E(P,-1),E(A,1)}gable(t,e,n,i,s,a,o,c,l,h=.5){const u=s+a;if(o){const d=(e+i)/2,f=(i-e)/2+h,g=t-h,_=n+h,m=Math.hypot(f,a);this.face([g,u,d,g,s,d+f,_,s,d+f,_,u,d],0,f/m,a/m,c,null),this.face([g,u,d,_,u,d,_,s,d-f,g,s,d-f],0,f/m,-a/m,c,null),this.tri(n,s,i,n,s,e,n,u,d,1,0,0,l),this.tri(t,s,e,t,s,i,t,u,d,-1,0,0,l)}else{const d=(t+n)/2,f=(n-t)/2+h,g=e-h,_=i+h,m=Math.hypot(f,a);this.face([d,u,_,d+f,s,_,d+f,s,g,d,u,g],a/m,f/m,0,c,null),this.face([d,u,g,d-f,s,g,d-f,s,_,d,u,_],-a/m,f/m,0,c,null),this.tri(t,s,i,n,s,i,d,u,i,0,0,1,l),this.tri(n,s,e,t,s,e,d,u,e,0,0,-1,l)}}sailZ(t,e,n,i,s,a,o,c){this.tri(t,e,o,n,i,o,s,a,o,0,0,1,c),this.tri(t,e,o,s,a,o,n,i,o,0,0,-1,c)}cylX(t,e,n,i,s,a,o,c,l=0){for(let h=0;h<a;h++){const u=h/a*Math.PI*2,d=(h+1)/a*Math.PI*2,f=e+Math.sin(u)*i,g=n+Math.cos(u)*i,_=e+Math.sin(d)*i,m=n+Math.cos(d)*i,p=(u+d)/2;this.face([t-s,f,g,t+s,f,g,t+s,_,m,t-s,_,m],0,Math.sin(p),Math.cos(p),h%2===0?o:(o&16711422)>>1|1052688,null,0,l,0),this.tri(t+s,e,n,t+s,f,g,t+s,_,m,1,0,0,h%2===0?c:o),this.tri(t-s,e,n,t-s,_,m,t-s,f,g,-1,0,0,h%2===0?c:o)}}build(){const t=new Qn;return t.setAttribute("position",new nn(this.p,3)),t.setAttribute("normal",new nn(this.n,3)),t.setAttribute("color",new nn(this.c,3)),t.setAttribute("uv",new nn(this.uv,2)),t.setAttribute("aFx",new nn(this.fx,3)),t.setIndex(new Za(this.idx,1)),t.computeBoundingSphere(),t}get vertexCount(){return this.vc}}var _e=(r=>(r[r.Sedan=0]="Sedan",r[r.Sport=1]="Sport",r[r.Van=2]="Van",r[r.Police=3]="Police",r[r.Taxi=4]="Taxi",r[r.Pickup=5]="Pickup",r[r.Bus=6]="Bus",r[r.Garbage=7]="Garbage",r))(_e||{});const fs=[{name:"Sedan",len:4.4,wid:1.9,maxSpeed:25,accel:16,brake:26,steer:2.9,grip:8.5,mass:1,hp:100,wheelX:.85,wheelZ:1.4,smokeY:1},{name:"Sport",len:4.2,wid:1.85,maxSpeed:35,accel:25,brake:31,steer:3.2,grip:6.2,mass:.85,hp:85,wheelX:.82,wheelZ:1.35,smokeY:.8},{name:"Van",len:5,wid:2,maxSpeed:20,accel:9,brake:20,steer:2.1,grip:10.5,mass:1.8,hp:140,wheelX:.9,wheelZ:1.6,smokeY:1.9},{name:"Police",len:4.5,wid:1.95,maxSpeed:32,accel:22,brake:29,steer:3,grip:7.2,mass:1.15,hp:115,wheelX:.87,wheelZ:1.45,smokeY:1},{name:"Taxi",len:4.4,wid:1.9,maxSpeed:25,accel:16,brake:26,steer:2.9,grip:8.5,mass:1,hp:100,wheelX:.85,wheelZ:1.4,smokeY:1},{name:"Pickup",len:5,wid:2,maxSpeed:27,accel:15,brake:24,steer:2.6,grip:8.2,mass:1.35,hp:125,wheelX:.88,wheelZ:1.6,smokeY:1},{name:"Bus",len:8.6,wid:2.4,maxSpeed:17,accel:7,brake:17,steer:1.5,grip:11.5,mass:3.2,hp:260,wheelX:1.05,wheelZ:2.9,smokeY:2.8},{name:"Garbage Truck",len:6.6,wid:2.3,maxSpeed:18,accel:8,brake:18,steer:1.8,grip:11,mass:2.6,hp:210,wheelX:1,wheelZ:2.2,smokeY:2.4}],ye=1779778,tn=1841958,qs=16773304,Ys=16722474,le=16777215;function ci(r,t,e,n){const i=e/2,s=t/2;r.box(-s+.1,n,i,-s+.52,n+.2,i+.04,qs,qs,{emit:1}),r.box(s-.52,n,i,s-.1,n+.2,i+.04,qs,qs,{emit:1}),r.box(-s+.1,n,-i-.04,-s+.5,n+.2,-i,Ys,Ys,{emit:1}),r.box(s-.5,n,-i-.04,s-.1,n+.2,-i,Ys,Ys,{emit:1})}function li(r,t,e){const n=t/2+.03,i=e/2;r.box(-n,.28,i-.1,n,.52,i+.12,tn,tn),r.box(-n,.28,-i-.12,n,.52,-i+.1,tn,tn)}function Mm(r){const t=new $i,{len:e,wid:n}=fs[r],i=n/2,s=e/2,a={paint:1};switch(r){case 0:case 4:{t.box(-i,.3,-s,i,.95,s,le,le,a),t.box(-i+.8,.95,s-.9,i-.8,1,s-.2,le,le,a),t.box(-.8,.95,-1.4,.8,1.42,.95,ye,ye),t.box(-.84,1.4,-1.46,.84,1.52,1,le,le,a),li(t,n,e),ci(t,n,e,.62),r===4&&(t.box(-.35,1.52,-.3,.35,1.74,.3,16773280,16773280,{emit:1}),t.box(-i-.01,.55,-.9,i+.01,.7,.9,2236979,2236979));break}case 1:{t.box(-i,.3,-s,i,.82,s,le,le,a),t.box(-.78,.82,-1.1,.78,1.22,.5,ye,ye),t.box(-.8,1.2,-1.15,.8,1.3,.55,le,le,a),t.box(-.18,.83,.55,.18,.86,s,15658751,15658751),t.box(-i+.1,.9,-s,i-.1,.98,-s+.45,tn,tn),t.box(-i+.3,.82,-s+.1,-i+.4,.92,-s+.3,tn,tn),t.box(i-.4,.82,-s+.1,i-.3,.92,-s+.3,tn,tn),li(t,n,e),ci(t,n,e,.55);break}case 2:{t.box(-i,.35,-s,i,1.95,s,le,le,a),t.box(-i+.1,1.15,s-.02,i-.1,1.75,s+.03,ye,ye),t.box(i-.02,1.2,.5,i+.03,1.75,s-.4,ye,ye),t.box(-i-.03,1.2,.5,-i+.02,1.75,s-.4,ye,ye),li(t,n,e),ci(t,n,e,.7);break}case 3:{t.box(-i,.3,-s,i,.98,s,1778256,1778256),t.box(-i-.01,.4,-.95,i+.01,.95,.95,15658746,15658746),t.box(-.82,.98,-1.4,.82,1.42,.95,ye,ye),t.box(-.86,1.4,-1.46,.86,1.5,1,1778256,1778256),t.box(-.6,1.5,-.25,.6,1.64,.35,16719904,16719904,{emit:2}),li(t,n,e),ci(t,n,e,.62);break}case 5:{t.box(-i,.35,-s,i,1,s,le,le,a),t.box(-i+.04,1,.2,i-.04,1.75,s-.4,le,le,a),t.box(-i+.14,1.12,.3,i-.14,1.62,s-.34,ye,ye),t.box(-i,1,-s,-i+.12,1.45,.1,le,le,a),t.box(i-.12,1,-s,i,1.45,.1,le,le,a),t.box(-i,1,-s,i,1.45,-s+.12,le,le,a),t.box(-i+.12,.98,-s+.12,i-.12,1.04,.1,tn,tn),li(t,n,e),ci(t,n,e,.7);break}case 6:{t.box(-i,.45,-s,i,2.9,s,le,le,a),t.box(-i-.02,1.5,-s+.5,i+.02,2.5,s-1.2,ye,ye);for(let o=-s+1.9;o<s-1.6;o+=1.9)t.box(-i-.03,1.5,o,i+.03,2.5,o+.14,le,le,a);t.box(-i+.1,1.55,s-.02,i-.1,2.6,s+.03,ye,ye),t.box(-i-.02,.9,-s,i+.02,1.1,s,2076826,2076826),t.box(-i+.5,2.9,-s+1,i-.5,3.15,-1,14474472,14474472),li(t,n,e),ci(t,n,e,.8);break}case 7:{t.box(-i,.4,-s,i,.95,s,3050060,3050060),t.box(-i+.05,.95,s-2.1,i-.05,2.3,s-.2,3050060,3050060),t.box(-i+.15,1.5,s-.22,i-.15,2.15,s-.1,ye,ye),t.box(-i,.95,-s,i,2.75,s-2.4,10134704,10134704),t.box(-i+.1,2.75,-s,i-.1,2.95,s-2.5,6976640,6976640),t.box(-i+.4,.95,-s-.3,i-.4,1.9,-s,3817544,3817544),li(t,n,e),ci(t,n,e,.7);break}}return t.build()}function Sm(){const r=new $i;return r.cylX(0,0,0,.38,.15,8,2236716,10526392),r.build()}var Gt=(r=>(r[r.None=0]="None",r[r.Ai=1]="Ai",r[r.Player=2]="Player",r[r.Police=3]="Police",r))(Gt||{});class ym{constructor(){x(this,"id",0);x(this,"active",!1);x(this,"type",0);x(this,"drv",0);x(this,"x",0);x(this,"y",0);x(this,"z",0);x(this,"yaw",0);x(this,"pitch",0);x(this,"roll",0);x(this,"vx",0);x(this,"vz",0);x(this,"vy",0);x(this,"vF",0);x(this,"steer",0);x(this,"throttle",0);x(this,"brake",0);x(this,"handbrake",!1);x(this,"grounded",!0);x(this,"airTime",0);x(this,"lastAir",0);x(this,"lastVy",0);x(this,"hp",100);x(this,"maxHp",100);x(this,"burning",!1);x(this,"burnT",0);x(this,"wreck",!1);x(this,"wreckT",0);x(this,"smokeT",0);x(this,"hitCool",0);x(this,"lastHitPlayer",-99);x(this,"cr",1);x(this,"cg",1);x(this,"cb",1);x(this,"wheelSpin",0);x(this,"wheelSteer",0);x(this,"fi",0);x(this,"fj",0);x(this,"ti",0);x(this,"tj",0);x(this,"ni",0);x(this,"nj",0);x(this,"hasNext",!1);x(this,"cruise",12);x(this,"stuckT",0);x(this,"revT",0);x(this,"panic",0);x(this,"deployed",!1);x(this,"isTarget",!1);x(this,"parked",!1);x(this,"seen",!1);x(this,"flip",0);x(this,"slip",0);x(this,"skidX",0);x(this,"skidZ",0);x(this,"fxT",0)}get t(){return fs[this.type]}get speed(){return Math.hypot(this.vx,this.vz)}reset(t,e,n,i,s){this.active=!0,this.type=t,this.drv=0,this.x=e,this.z=n,this.y=s,this.yaw=i,this.pitch=0,this.roll=0,this.vx=0,this.vz=0,this.vy=0,this.vF=0,this.steer=0,this.throttle=0,this.brake=0,this.handbrake=!1,this.grounded=!0,this.airTime=0,this.lastAir=0,this.lastVy=0,this.maxHp=fs[t].hp,this.hp=this.maxHp,this.burning=!1,this.burnT=0,this.wreck=!1,this.wreckT=0,this.smokeT=0,this.hitCool=0,this.lastHitPlayer=-99,this.wheelSpin=0,this.wheelSteer=0,this.hasNext=!1,this.stuckT=0,this.revT=0,this.panic=0,this.deployed=!1,this.isTarget=!1,this.parked=!1,this.seen=!1,this.cruise=11+Math.random()*5}drive(t){const e=fs[this.type],n=Math.sin(this.yaw),i=Math.cos(this.yaw);let s=this.vx*n+this.vz*i,a=this.vx*i-this.vz*n;if(this.grounded)if(this.wreck)s*=Math.exp(-2.2*t),a*=Math.exp(-4*t);else{const l=this.throttle;if(l>0?s+=e.accel*l*(1-jt(s/e.maxSpeed,0,1))*t:l<0&&(s+=e.accel*.8*l*(1-jt(-s/(e.maxSpeed*.4),0,1))*t),this.brake>0&&(s>.4?s=Math.max(0,s-e.brake*this.brake*t):l===0&&(s-=e.accel*.7*this.brake*(1-jt(-s/(e.maxSpeed*.4),0,1))*t)),l===0&&this.brake===0){const m=(this.drv===0?7:2.4)*t;s=Math.abs(s)<m?0:s-Math.sign(s)*m}s-=s*.035*t,this.slip=Math.abs(a);const h=jt(Math.abs(s)/e.maxSpeed,0,1),u=this.handbrake?1.3:e.grip*(1-.42*h),d=a*(1-Math.exp(-u*t));a-=d,s+=Math.abs(d)*.35*Math.sign(s||1);const f=jt(Math.abs(s)/3.2,0,1),g=1/(1+Math.abs(s)*.024),_=this.steer*e.steer*f*g*(this.handbrake?1.65:1)*(s>=0?1:-1);this.yaw+=_*t,this.handbrake&&(s*=Math.exp(-.5*t))}else a*=Math.exp(-.5*t);const o=Math.sin(this.yaw),c=Math.cos(this.yaw);this.vx=s*o+a*c,this.vz=s*c-a*o,this.vF=s,this.x+=this.vx*t,this.z+=this.vz*t,this.wheelSpin+=s*t/.38,this.wheelSteer+=(this.steer*.5-this.wheelSteer)*Math.min(1,t*12)}}const Ke={uSunDir:{value:new O(.4,.8,.3)},uSunCol:{value:new O(1.05,1,.9)},uShadowCol:{value:new O(.45,.4,.72)},uGlow:{value:0},uTime:{value:0},uCamRight:{value:new O(1,0,0)},uCamUp:{value:new O(0,1,0)},uCamFwd:{value:new O(0,0,-1)},uPlayer:{value:new O},uAtlas:{value:null},uShadowTint:{value:new O(.18,.1,.4)},uShadowAlpha:{value:.42}},dr=`
float bayer4(vec2 p){
  vec2 q = mod(floor(p), 4.0);
  float a = mod(q.x, 2.0), b = mod(q.y, 2.0);
  float c = floor(q.x * 0.5), d = floor(q.y * 0.5);
  float v = abs(a - b) * 8.0 + b * 4.0 + abs(c - d) * 2.0 + d;
  return (v + 0.5) / 16.0;
}`,Em=`
attribute vec3 aFx;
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
  vFx = aFx;
  #ifdef USE_INSTANCING_COLOR
    vInst = instanceColor;
  #else
    vInst = vec3(1.0);
  #endif
  gl_Position = projectionMatrix * viewMatrix * w;
}`,bm=`
uniform vec3 uSunDir; uniform vec3 uSunCol; uniform vec3 uShadowCol;
uniform float uGlow; uniform float uTime;
uniform vec3 uCamRight; uniform vec3 uCamUp; uniform vec3 uCamFwd; uniform vec3 uPlayer;
varying vec3 vN; varying vec3 vCol; varying vec2 vUv; varying vec3 vFx; varying vec3 vW; varying vec3 vL; varying vec3 vInst;
${dr}
float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void main(){
  #ifdef CUTAWAY
    // see-through only for surfaces that truly sit between camera and player, above head height
    if (vW.y > uPlayer.y + 1.3) {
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
}`,Tm=`
varying vec3 vCol; varying vec3 vW;
void main(){
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vCol = color;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,wm=`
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
}`,Am=`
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
}`,Cm=`
uniform sampler2D uAtlas; uniform vec3 uSunCol; uniform vec3 uShadowCol; uniform float uGlow;
varying vec2 vUv; varying vec4 vTint;
void main(){
  vec4 t = texture2D(uAtlas, vUv);
  if (t.a < 0.5) discard;
  vec3 col = mix(t.rgb, vTint.rgb, vTint.a);
  vec3 light = mix(uShadowCol, uSunCol, 0.72) + 0.12 * uGlow;
  gl_FragColor = vec4(col * light, 1.0);
}`,Rm=`
attribute vec2 aP;
uniform vec3 uCamRight; uniform vec3 uCamUp;
varying vec3 vC; varying vec2 vP;
void main(){
  vec3 c = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
  float s = instanceMatrix[0][0];
  vec3 w = c + (uCamRight * position.x + uCamUp * position.y) * s;
  vC = instanceColor; vP = aP;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
}`,Pm=`
uniform vec3 uSunCol; uniform vec3 uShadowCol;
varying vec3 vC; varying vec2 vP;
${dr}
void main(){
  if (vP.x < bayer4(gl_FragCoord.xy)) discard;
  vec3 light = mix(uShadowCol, uSunCol, 0.7);
  vec3 col = mix(vC * light, vC, vP.y);
  gl_FragColor = vec4(col, 1.0);
}`,Lm=`
void main(){ gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0); }`,Dm=`
uniform vec3 uShadowTint; uniform float uShadowAlpha;
void main(){ gl_FragColor = vec4(uShadowTint, uShadowAlpha); }`,Um=`
varying vec2 vUv; varying vec3 vC;
void main(){ vUv = uv; vC = instanceColor; gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0); }`,Im=`
uniform float uGlow;
varying vec2 vUv; varying vec3 vC;
void main(){
  float v = 1.0 - length(vUv * 2.0 - 1.0);
  v = floor(clamp(v, 0.0, 1.0) * 4.0) / 4.0;
  gl_FragColor = vec4(vC * v * uGlow, 1.0);
}`,Nm=`
varying float vY; varying vec3 vC;
void main(){ vY = position.y; vC = instanceColor; gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0); }`,Fm=`
uniform float uTime;
varying float vY; varying vec3 vC;
${dr}
void main(){
  float stripe = step(0.5, fract(vY * 7.0 - uTime * 1.6));
  float a = (1.0 - vY) * (0.55 + 0.45 * stripe);
  if (a < bayer4(gl_FragCoord.xy)) discard;
  gl_FragColor = vec4(vC, 1.0);
}`,Om=`
void main(){ gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0); }`,zm=`
uniform vec3 uShadowTint;
void main(){ gl_FragColor = vec4(uShadowTint * 0.35, 0.62); }`;function Bm(){return new Ce({vertexShader:Om,fragmentShader:zm,transparent:!0,depthWrite:!1,side:Ne,uniforms:ti("uShadowTint")})}const km=`
void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }`,Hm=`
uniform sampler2D tColor; uniform sampler2D tDepth;
uniform vec2 uRes; uniform float uScale; uniform float uEdge; uniform float uEdgeSoft; uniform float uLevels;
${dr}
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
}`,ti=(...r)=>{const t={};for(const e of r)t[e]=Ke[e];return t},qr={};function fr(r){const t=r?"cut":"plain";return qr[t]??(qr[t]=Gm(r))}function Gm(r){return new Ce({vertexShader:Em,fragmentShader:bm,vertexColors:!0,side:Ne,defines:r?{CUTAWAY:1}:{},uniforms:ti("uSunDir","uSunCol","uShadowCol","uGlow","uTime","uCamRight","uCamUp","uCamFwd","uPlayer")})}function Vm(){return new Ce({vertexShader:Tm,fragmentShader:wm,vertexColors:!0,side:Ne,uniforms:ti("uSunCol","uShadowCol","uGlow","uTime","uSunDir")})}function Wm(){return new Ce({vertexShader:Am,fragmentShader:Cm,side:Ne,uniforms:ti("uCamRight","uAtlas","uSunCol","uShadowCol","uGlow")})}function Xm(){return new Ce({vertexShader:Rm,fragmentShader:Pm,side:Ne,uniforms:ti("uCamRight","uCamUp","uSunCol","uShadowCol")})}function qm(){return new Ce({vertexShader:Lm,fragmentShader:Dm,transparent:!0,depthWrite:!1,side:zn,uniforms:ti("uShadowTint","uShadowAlpha")})}function Ym(){return new Ce({vertexShader:Um,fragmentShader:Im,transparent:!0,depthWrite:!1,blending:Zr,side:Ne,uniforms:ti("uGlow")})}function Zm(){return new Ce({vertexShader:Nm,fragmentShader:Fm,side:Ne,uniforms:ti("uTime")})}var he=(r=>(r[r.Smoke=0]="Smoke",r[r.Fire=1]="Fire",r[r.Debris=2]="Debris",r[r.Spark=3]="Spark",r[r.Blood=4]="Blood",r))(he||{});function Km(r,t){t[0]=(r>>16&255)/255,t[1]=(r>>8&255)/255,t[2]=(r&255)/255}class jm{constructor(t=480){x(this,"mesh");x(this,"cap");x(this,"px");x(this,"py");x(this,"pz");x(this,"vx");x(this,"vy");x(this,"vz");x(this,"life");x(this,"max");x(this,"s0");x(this,"s1");x(this,"kind");x(this,"col");x(this,"aP");x(this,"mat");x(this,"colAttr");x(this,"pAttr");x(this,"head",0);x(this,"tmp",[0,0,0]);this.cap=t,this.px=new Float32Array(t),this.py=new Float32Array(t),this.pz=new Float32Array(t),this.vx=new Float32Array(t),this.vy=new Float32Array(t),this.vz=new Float32Array(t),this.life=new Float32Array(t),this.max=new Float32Array(t).fill(1),this.s0=new Float32Array(t),this.s1=new Float32Array(t),this.kind=new Uint8Array(t),this.col=new Float32Array(t*3),this.aP=new Float32Array(t*2);const e=new kn(1,1);this.mesh=new wn(e,Xm(),t),this.mesh.frustumCulled=!1,this.mat=this.mesh.instanceMatrix.array,this.mesh.instanceMatrix.setUsage(Xe),this.colAttr=new sn(this.col,3),this.colAttr.setUsage(Xe),this.mesh.instanceColor=this.colAttr,this.pAttr=new sn(this.aP,2),this.pAttr.setUsage(Xe),e.setAttribute("aP",this.pAttr);for(let n=0;n<t;n++){const i=n*16;this.mat[i]=0,this.mat[i+5]=0,this.mat[i+10]=0,this.mat[i+15]=1}}spawn(t,e,n,i,s,a,o,c,l,h,u){const d=this.head;this.head=(this.head+1)%this.cap,this.px[d]=e,this.py[d]=n,this.pz[d]=i,this.vx[d]=s,this.vy[d]=a,this.vz[d]=o,this.life[d]=c,this.max[d]=c,this.s0[d]=l,this.s1[d]=h,this.kind[d]=t,Km(u,this.tmp),this.col[d*3]=this.tmp[0],this.col[d*3+1]=this.tmp[1],this.col[d*3+2]=this.tmp[2]}burst(t,e,n,i,s,a,o,c,l,h,u){for(let d=0;d<e;d++){const f=Math.random()*Math.PI*2,g=a*(.35+Math.random()*.65);this.spawn(t,n,i,s,Math.cos(f)*g,o*(.4+Math.random()*.8),Math.sin(f)*g,c*(.6+Math.random()*.6),l,h,u)}}update(t){for(let e=0;e<this.cap;e++){const n=e*16;if(this.life[e]<=0){this.mat[n]=0,this.mat[n+5]=0,this.mat[n+10]=0;continue}this.life[e]-=t;const i=Math.max(0,this.life[e]/this.max[e]),s=this.kind[e];if(s===2||s===4)this.vy[e]-=22*t;else if(s===0){this.vy[e]+=1.2*t;const l=Math.exp(-1.4*t);this.vx[e]*=l,this.vz[e]*=l}else if(s===1){this.vy[e]+=3*t;const l=Math.exp(-2.2*t);this.vx[e]*=l,this.vz[e]*=l}else this.vy[e]-=4*t;this.px[e]+=this.vx[e]*t,this.py[e]+=this.vy[e]*t,this.pz[e]+=this.vz[e]*t,this.py[e]<.12&&(s===2||s===4)&&(this.py[e]=.12,this.vy[e]=0,this.vx[e]*=.6,this.vz[e]*=.6);const a=this.s1[e]+(this.s0[e]-this.s1[e])*i;this.mat[n]=a,this.mat[n+5]=a,this.mat[n+10]=a,this.mat[n+12]=this.px[e],this.mat[n+13]=this.py[e],this.mat[n+14]=this.pz[e];let o=1,c=0;if(s===0)o=Math.min(1,i*1.5)*.9;else if(s===1){o=Math.min(1,i*2.2),c=1;const l=this.col;l[e*3]=1,l[e*3+1]=.25+.75*i,l[e*3+2]=.05+.25*i*i}else s===3?(o=Math.min(1,i*3),c=1):o=i<.2?i*5:1;this.aP[e*2]=o,this.aP[e*2+1]=c}this.mesh.instanceMatrix.needsUpdate=!0,this.colAttr.needsUpdate=!0,this.pAttr.needsUpdate=!0}}class $m{constructor(t=360){x(this,"mesh");x(this,"count",0);x(this,"arr");x(this,"shx",.6);x(this,"shz",.5);this.cap=t;const e=new yi(1,1,1);e.translate(0,.5,0),this.mesh=new wn(e,qm(),t),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.mesh.instanceMatrix.setUsage(Xe),this.arr=this.mesh.instanceMatrix.array,this.mesh.count=0}begin(){this.count=0}add(t,e,n,i,s,a,o){if(this.count>=this.cap)return;const c=this.arr,l=this.count++*16,h=Math.cos(o),u=Math.sin(o);c[l]=i*h,c[l+1]=0,c[l+2]=-i*u,c[l+3]=0,c[l+4]=a*this.shx,c[l+5]=0,c[l+6]=a*this.shz,c[l+7]=0,c[l+8]=s*u,c[l+9]=0,c[l+10]=s*h,c[l+11]=0,c[l+12]=t,c[l+13]=e,c[l+14]=n,c[l+15]=1}end(){this.mesh.count=this.count,this.mesh.instanceMatrix.needsUpdate=!0}}class Jm{constructor(t=640){x(this,"mesh");x(this,"arr");x(this,"col");x(this,"colAttr");x(this,"nStatic",0);x(this,"n",0);this.cap=t;const e=new kn(1,1);e.rotateX(-Math.PI/2),this.mesh=new wn(e,Ym(),t),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,this.mesh.instanceMatrix.setUsage(Xe),this.arr=this.mesh.instanceMatrix.array,this.col=new Float32Array(t*3),this.colAttr=new sn(this.col,3),this.colAttr.setUsage(Xe),this.mesh.instanceColor=this.colAttr,this.mesh.count=0}put(t,e,n,i,s,a,o,c,l,h){const u=this.arr,d=t*16,f=Math.cos(o),g=Math.sin(o);u[d]=f*s,u[d+1]=0,u[d+2]=-g*s,u[d+3]=0,u[d+4]=0,u[d+5]=1,u[d+6]=0,u[d+7]=0,u[d+8]=g*a,u[d+9]=0,u[d+10]=f*a,u[d+11]=0,u[d+12]=e,u[d+13]=n,u[d+14]=i,u[d+15]=1,this.col[t*3]=c,this.col[t*3+1]=l,this.col[t*3+2]=h}addStatic(t,e,n,i,s,a,o,c){this.put(this.nStatic++,t,e,n,i,s,0,a,o,c),this.n=this.nStatic}begin(){this.n=this.nStatic}add(t,e,n,i,s,a,o,c,l){this.n>=this.cap||this.put(this.n++,t,e,n,i,s,a,o,c,l)}end(){this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0,this.colAttr.needsUpdate=!0}}class Qm{constructor(t=900){x(this,"mesh");x(this,"arr");x(this,"head",0);x(this,"n",0);this.cap=t;const e=new kn(1,1);e.rotateX(-Math.PI/2),this.mesh=new wn(e,Bm(),t),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.mesh.instanceMatrix.setUsage(Xe),this.arr=this.mesh.instanceMatrix.array,this.mesh.count=0}add(t,e,n,i,s,a){const o=this.arr,c=this.head*16,l=Math.cos(a),h=Math.sin(a);o[c]=l*i,o[c+1]=0,o[c+2]=-h*i,o[c+3]=0,o[c+4]=0,o[c+5]=1,o[c+6]=0,o[c+7]=0,o[c+8]=h*s,o[c+9]=0,o[c+10]=l*s,o[c+11]=0,o[c+12]=t,o[c+13]=e,o[c+14]=n,o[c+15]=1,this.head=(this.head+1)%this.cap,this.n<this.cap&&this.n++,this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0}}class t0{constructor(t=12){x(this,"mesh");x(this,"arr");x(this,"col");x(this,"colAttr");x(this,"n",0);this.cap=t;const e=new yi(1,1,1);e.translate(0,.5,0),this.mesh=new wn(e,Zm(),t),this.mesh.frustumCulled=!1,this.arr=this.mesh.instanceMatrix.array,this.col=new Float32Array(t*3),this.colAttr=new sn(this.col,3),this.mesh.instanceColor=this.colAttr,this.mesh.count=0}begin(){this.n=0}add(t,e,n,i,s,a){if(this.n>=this.cap)return;const o=this.n*16,c=this.arr;c.fill(0,o,o+16),c[o]=i,c[o+5]=s,c[o+10]=i,c[o+12]=t,c[o+13]=e,c[o+14]=n,c[o+15]=1,this.col[this.n*3]=(a>>16&255)/255,this.col[this.n*3+1]=(a>>8&255)/255,this.col[this.n*3+2]=(a&255)/255,this.n++}end(){this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0,this.colAttr.needsUpdate=!0}}class e0{constructor(t){x(this,"mesh");x(this,"col");x(this,"colAttr");x(this,"last");this.city=t;const e=new $i;e.box(-.28,0,-.28,.28,.6,.28,16777215,16777215,{emit:1,paint:1});const n=t.tlights.length;this.mesh=new wn(e.build(),fr(!1),n),this.mesh.frustumCulled=!1,this.col=new Float32Array(n*3),this.colAttr=new sn(this.col,3),this.mesh.instanceColor=this.colAttr,this.last=new Int8Array(n).fill(-1);const i=new ae;for(let s=0;s<n;s++){const a=t.tlights[s];i.makeTranslation(a.x,Pt+4.2,a.z),this.mesh.setMatrixAt(s,i)}this.mesh.instanceMatrix.needsUpdate=!0}update(t){let e=!1;const n=this.city.tlights;for(let i=0;i<n.length;i++){const s=n[i],a=this.city.light(s.i,s.j,s.axis,t);a!==this.last[i]&&(this.last[i]=a,e=!0,this.col[i*3]=a===0?.2:1,this.col[i*3+1]=a===0?1:a===1?.8:.15,this.col[i*3+2]=a===0?.4:.1)}e&&(this.colAttr.needsUpdate=!0)}}class n0{constructor(t){x(this,"renderer");x(this,"scene",new rc);x(this,"camera",new Na(-1,1,1,-1,5,420));x(this,"rt",null);x(this,"blitScene",new rc);x(this,"blitCam",new Na(-1,1,1,-1,0,1));x(this,"blitMat");x(this,"targetShort",Yc);x(this,"zoomF",1);x(this,"scale",3);x(this,"rtW",2);x(this,"rtH",2);x(this,"pw",or);x(this,"snapped",new O);x(this,"right",new O(Math.cos(Ee),0,-Math.sin(Ee)));x(this,"up",new O(-Math.sin(Ee)*Math.sin(fi),Math.cos(fi),-Math.cos(Ee)*Math.sin(fi)));x(this,"offset",new O(Math.sin(Ee)*Math.cos(fi),Math.sin(fi),Math.cos(Ee)*Math.cos(fi)));x(this,"tmp",new O);qt.enabled=!1,this.renderer=new om({antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1}),this.renderer.outputColorSpace=Mi,this.renderer.setClearColor(2958664,1),this.renderer.info.autoReset=!1,this.renderer.domElement.style.imageRendering="pixelated",t.appendChild(this.renderer.domElement),this.blitMat=new Ce({vertexShader:km,fragmentShader:Hm,depthTest:!1,depthWrite:!1,uniforms:{tColor:{value:null},tDepth:{value:null},uRes:{value:new re(2,2)},uScale:{value:3},uEdge:{value:.002},uEdgeSoft:{value:.001},uLevels:{value:22}}});const e=new Ve(new kn(2,2),this.blitMat);e.frustumCulled=!1,this.blitScene.add(e),this.camera.position.copy(this.offset).multiplyScalar(150),this.camera.lookAt(0,0,0),this.camera.updateMatrixWorld(!0),Ke.uCamRight.value.copy(this.right),Ke.uCamUp.value.copy(this.up),Ke.uCamFwd.value.copy(this.offset).multiplyScalar(-1)}get canvas(){return this.renderer.domElement}resize(t,e){const n=Math.min(window.devicePixelRatio||1,3);this.renderer.setPixelRatio(n),this.renderer.setSize(t,e,!1);const i=this.renderer.domElement.width,s=this.renderer.domElement.height,a=Math.min(i,s);this.scale=Math.max(1,Math.round(a/this.targetShort)),this.rtW=Math.max(2,Math.ceil(i/this.scale)),this.rtH=Math.max(2,Math.ceil(s/this.scale)),this.rt&&(this.rt.depthTexture?.dispose(),this.rt.dispose());const o=new ja(this.rtW,this.rtH);o.minFilter=be,o.magFilter=be,this.rt=new $n(this.rtW,this.rtH,{minFilter:be,magFilter:be,depthBuffer:!0,depthTexture:o,generateMipmaps:!1}),this.rt.texture.colorSpace=En;const c=this.blitMat.uniforms;c.tColor.value=this.rt.texture,c.tDepth.value=o,c.uRes.value.set(this.rtW,this.rtH),c.uScale.value=this.scale,this.updateProjection()}setZoom(t){this.zoomF=t,this.updateProjection()}updateProjection(){this.pw=or*this.zoomF;const t=this.rtW*this.pw/2,e=this.rtH*this.pw/2,n=this.camera;n.left=-t,n.right=t,n.top=e,n.bottom=-e,n.updateProjectionMatrix();const i=n.far-n.near,s=this.blitMat.uniforms;s.uEdge.value=.6/i,s.uEdgeSoft.value=(.12+this.pw*1)/i}updateCamera(t,e,n,i,s){const a=this.pw,o=this.tmp.set(t,e,n);let c=o.dot(this.right)+Math.round(i)*a,l=o.dot(this.up)+Math.round(s)*a;const h=o.dot(this.right),u=o.dot(this.up);c=Math.round(c/a)*a,l=Math.round(l/a)*a,this.snapped.set(t,e,n).addScaledVector(this.right,c-h).addScaledVector(this.up,l-u),this.camera.position.copy(this.snapped).addScaledVector(this.offset,150),this.camera.updateMatrixWorld(!0)}render(){if(!this.rt)return;const t=this.renderer;t.info.reset(),t.setRenderTarget(this.rt),t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(null),t.render(this.blitScene,this.blitCam)}}const hc=7,i0=0,s0=2,r0=4,a0=6,Zc=[{skin:"#e8b48a",hair:"#3a2418",shirt:"#ff8a2a",pants:"#2a4aa0",shoes:"#1c1c28"},{skin:"#f1c9a5",hair:"#6a3b1f",shirt:"#4caf6a",pants:"#3b3b55",shoes:"#222"},{skin:"#b8855a",hair:"#161018",shirt:"#e0475b",pants:"#4a4f7a",shoes:"#222"},{skin:"#8a5a3a",hair:"#0e0a10",shirt:"#f2d44a",pants:"#2e6a8a",shoes:"#333"},{skin:"#f4d0b0",hair:"#d8b25a",shirt:"#8a5ad8",pants:"#e0e0ea",shoes:"#444"},{skin:"#d9a07a",hair:"#7a2e1c",shirt:"#4ab4d8",pants:"#55402e",shoes:"#222"},{skin:"#a46f48",hair:"#1a1018",shirt:"#e8e8f0",pants:"#6a3a5a",shoes:"#222"},{skin:"#f0c4a0",hair:"#9a9aa8",shirt:"#7a8a3a",pants:"#3a3a3a",shoes:"#111"},{skin:"#e2ae88",hair:"#2a1a12",shirt:"#d86a2a",pants:"#2a2a50",shoes:"#222"},{skin:"#f1c9a5",hair:"#e8c860",shirt:"#ff5aa8",pants:"#f0e6c8",shoes:"#e8e8f0"},{skin:"#d9a07a",hair:"#1a1018",shirt:"#2fd0c0",pants:"#3a6ab8",shoes:"#f0f0f0"},{skin:"#8a5a3a",hair:"#0e0a10",shirt:"#ffffff",pants:"#d8a850",shoes:"#333"},{skin:"#f4d0b0",hair:"#c84a2a",shirt:"#ffd23a",pants:"#2fa86a",shoes:"#222"},{skin:"#b8855a",hair:"#161018",shirt:"#6ae86a",pants:"#e8e8f0",shoes:"#e0475b"},{skin:"#e8b48a",hair:"#e8e8ee",shirt:"#a06ad8",pants:"#8a7a6a",shoes:"#222"},{skin:"#f0c4a0",hair:"#5a3a22",shirt:"#ff8a5a",pants:"#f4f0e0",shoes:"#c8a060"},{skin:"#a46f48",hair:"#1a1018",shirt:"#e0303a",pants:"#2a2a40",shoes:"#f4f4f4"},{skin:"#e2ae88",hair:"#e8c860",shirt:"#5ad0ff",pants:"#e8d8a0",shoes:"#f0f0f0"},{skin:"#f4d0b0",hair:"#2a1a12",shirt:"#ff7ac8",pants:"#58c8e8",shoes:"#f0f0f0"}],Kc=[{skin:"#e8b48a",hair:"#1c2a6a",shirt:"#2f46a8",pants:"#1c2450",shoes:"#0c0c12",cap:!0,badge:!0},{skin:"#c89070",hair:"#1a1a22",shirt:"#33383f",pants:"#22252c",shoes:"#0c0c12",cap:!0}],Oa=Zc.length,o0=Kc.length,hi=512;class c0{constructor(){x(this,"canvas",document.createElement("canvas"));x(this,"texture");x(this,"frames",[]);x(this,"treeFrames",[]);x(this,"bushFrame",0);x(this,"ctx");x(this,"cx",1);x(this,"cy",1);x(this,"rowH",0);this.canvas.width=hi,this.canvas.height=hi,this.ctx=this.canvas.getContext("2d",{willReadFrequently:!1}),this.ctx.imageSmoothingEnabled=!1;for(const t of Zc)this.addHuman(t);for(const t of Kc)this.addHuman(t);this.treeFrames.push(this.addTree(0),this.addTree(1),this.addPalm(0),this.addPalm(1),this.addTree(3)),this.bushFrame=this.addBush(),this.texture=new hm(this.canvas),this.texture.magFilter=be,this.texture.minFilter=be,this.texture.generateMipmaps=!1,this.texture.colorSpace=En,this.texture.needsUpdate=!0,Ke.uAtlas.value=this.texture}humanBase(t){return t*hc}copBase(t){return(Oa+t)*hc}cell(t,e,n){this.cx+t+1>hi&&(this.cx=1,this.cy+=this.rowH+1,this.rowH=0);const i=this.cx,s=this.cy;return this.cx+=t+1,this.rowH=Math.max(this.rowH,e),n(this.ctx,i,s),this.frames.push({u0:i/hi,v0:1-(s+e)/hi,du:t/hi,dv:e/hi,w:t,h:e}),this.frames.length-1}addHuman(t){const e=(s,a,o,c,l,h,u,d)=>{s.fillStyle=d,s.fillRect(a+c,o+l,h,u)},n=s=>{const a=parseInt(s.slice(1),16),o=(a>>16&255)*.72,c=(a>>8&255)*.72,l=(a&255)*.78;return`rgb(${o|0},${c|0},${l|0})`};for(let s=0;s<2;s++)for(let a=0;a<2;a++)this.cell(12,20,(o,c,l)=>{const h=s===1,u=a===0?1:0,d=a===0?0:1;e(o,c,l,3,12,3,7-u,t.pants),e(o,c,l,6,12,3,7-d,t.pants),e(o,c,l,5,15,1,4,n(t.pants)),e(o,c,l,3,19-u,3,1,t.shoes),e(o,c,l,6,19-d,3,1,t.shoes),e(o,c,l,3,6,6,6,t.shirt),e(o,c,l,3,11,6,1,n(t.shirt)),e(o,c,l,2,6+u,1,5,n(t.shirt)),e(o,c,l,9,6+d,1,5,n(t.shirt)),e(o,c,l,2,11+u,1,1,t.skin),e(o,c,l,9,11+d,1,1,t.skin),t.badge&&!h&&e(o,c,l,7,7,1,1,"#ffd84a"),h?e(o,c,l,4,1,4,5,t.hair):(e(o,c,l,4,3,4,3,t.skin),e(o,c,l,4,1,4,2,t.hair),e(o,c,l,5,4,1,1,"#1a1020"),e(o,c,l,7,4,1,1,"#1a1020")),t.cap&&(e(o,c,l,4,1,4,2,t.hair),h||e(o,c,l,3,3,6,1,n(t.hair)))});for(let s=0;s<2;s++)this.cell(12,20,(a,o,c)=>{s===0?(e(a,o,c,3,12,3,7,n(t.pants)),e(a,o,c,6,12,3,6,t.pants),e(a,o,c,3,19,3,1,t.shoes),e(a,o,c,7,18,3,1,t.shoes)):(e(a,o,c,4,12,4,7,t.pants),e(a,o,c,4,19,5,1,t.shoes)),e(a,o,c,4,6,4,6,t.shirt),e(a,o,c,s===0?3:5,6,2,5,n(t.shirt)),e(a,o,c,s===0?3:5,11,2,1,t.skin),e(a,o,c,4,1,4,5,t.skin),e(a,o,c,4,1,4,2,t.hair),e(a,o,c,4,3,1,2,t.hair),e(a,o,c,7,4,1,1,"#1a1020"),t.cap&&e(a,o,c,4,1,5,2,t.hair)});this.cell(20,9,(s,a,o)=>{e(s,a,o,3,5,12,3,"#7a0f1f"),e(s,a,o,5,7,9,1,"#4a0612"),e(s,a,o,0,2,4,4,t.skin),e(s,a,o,0,2,4,1,t.hair),e(s,a,o,4,2,6,4,t.shirt),e(s,a,o,10,2,6,4,t.pants),e(s,a,o,16,2,3,4,t.shoes)})}hash(t,e,n){const i=Math.sin(t*127.1+e*311.7+n*74.7)*43758.5453;return i-Math.floor(i)}addTree(t){const e=[["#2f7a3c","#3f9a4a","#58b85a","#1f5a34"],["#3a8a44","#52a850","#74c862","#26683a"],["#b8741e","#d8942c","#f0b848","#8a4c1a"],["#b83030","#e04a3c","#f87a56","#7a1e2e"]][t];return this.cell(46,60,(n,i,s)=>{n.fillStyle="#4a2f1c",n.fillRect(i+20,s+38,6,22),n.fillStyle="#6a4326",n.fillRect(i+20,s+38,2,22);const a=23,o=21;for(let c=0;c<44;c++)for(let l=0;l<46;l++){const h=(l-a)/22.5,u=(c-o)/20.5,d=(this.hash(Math.floor(l/5),Math.floor(c/5),t)-.5)*.3,f=h*h+u*u+d;if(f>1)continue;const g=-(h*.55+u*.85)+(this.hash(l>>1,c>>1,9+t)-.5)*.6;let _=e[1];g>.45?_=e[2]:g<-.35||f>.82?_=e[3]:g<.05&&(_=e[0]),n.fillStyle=_,n.fillRect(i+l,s+c,1,1)}})}addPalm(t){return this.cell(52,66,(e,n,i)=>{const s=t===0?-3:5;for(let h=0;h<44;h++){const u=h/43,d=26+Math.round(s*u*u*2.2),f=64-h,g=h<6?4:3;e.fillStyle=h%5===0?"#6a4a2c":"#9a7048",e.fillRect(n+d-(g>>1),i+f,g,1),e.fillStyle="#c29a64",e.fillRect(n+d-(g>>1),i+f,1,1)}const a=26+Math.round(s*2.2),o=21,c=["#1f6a34","#2f8f44","#4cb85a","#7ad870"],l=9;for(let h=0;h<l;h++){const u=h/l*Math.PI*2+t*.35,d=Math.cos(u),f=Math.sin(u),g=17+h%3*2;for(let _=0;_<=g;_++){const m=_/g,p=a+Math.round(d*_*1.05),S=o+Math.round(f*_*.5+m*m*13),y=c[f<-.2?3:f<.35?2:1];e.fillStyle=m>.82?c[0]:y,e.fillRect(n+p,i+S,2,m<.55?2:1),_%3===0&&m>.25&&(e.fillStyle=c[0],e.fillRect(n+p,i+S+2,1,2))}}t===1&&(e.fillStyle="#6a4224",e.fillRect(n+a-2,i+o+2,3,3),e.fillRect(n+a+1,i+o+3,3,3))})}addBush(){return this.cell(22,14,(t,e,n)=>{for(let i=0;i<14;i++)for(let s=0;s<22;s++){const a=(s-11)/11,o=(i-8)/7;if(a*a+o*o>1)continue;const c=-(a*.5+o*.8)+(this.hash(s,i,5)-.5)*.7;t.fillStyle=c>.35?"#5ac060":c<-.3?"#1f5a34":"#34904a",t.fillRect(e+s,n+i,1,1)}})}}const l0=1/Math.cos(fi),h0=(r,t=1)=>r.w*or*t,u0=(r,t=1)=>r.h*or*l0*t;class uc{constructor(t,e){x(this,"mesh");x(this,"count",0);x(this,"arr");x(this,"fr");x(this,"tn");x(this,"frAttr");x(this,"tnAttr");this.cap=t;const n=new kn(1,1);n.translate(0,.5,0),this.mesh=new wn(n,e,t),this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(Xe),this.arr=this.mesh.instanceMatrix.array,this.fr=new Float32Array(t*4),this.tn=new Float32Array(t*4),this.frAttr=new sn(this.fr,4),this.tnAttr=new sn(this.tn,4),this.frAttr.setUsage(Xe),this.tnAttr.setUsage(Xe),n.setAttribute("aFrame",this.frAttr),n.setAttribute("aTint",this.tnAttr),this.mesh.count=0}begin(){this.count=0}add(t,e,n,i,s,a,o=0,c=0,l=0,h=0){if(this.count>=this.cap)return;const u=this.count++,d=this.arr,f=u*16;d[f]=h0(t,s),d[f+1]=0,d[f+2]=0,d[f+3]=0,d[f+4]=0,d[f+5]=u0(t,s),d[f+6]=0,d[f+7]=0,d[f+8]=0,d[f+9]=0,d[f+10]=1,d[f+11]=0,d[f+12]=e,d[f+13]=n,d[f+14]=i,d[f+15]=1;const g=u*4;this.fr[g]=a?t.u0+t.du:t.u0,this.fr[g+1]=t.v0,this.fr[g+2]=a?-t.du:t.du,this.fr[g+3]=t.dv,this.tn[g]=o,this.tn[g+1]=c,this.tn[g+2]=l,this.tn[g+3]=h}end(){this.mesh.count=this.count,this.mesh.instanceMatrix.needsUpdate=!0,this.frAttr.needsUpdate=!0,this.tnAttr.needsUpdate=!0}}function d0(){return Wm()}const z=Pt,Me=z+.02,Et={lawn:5945422,lawn2:5154372,drive:12433350,walk:14998728,gravel:13482382,asphalt:4078930,stall:15132402,sand:15127194,wet:13218424,wood:10119738,woodD:6964774,brick:11030588,white:16052974,pole:6973058,pool:5818600,poolEdge:15262936},$a=[16051408,15780032,12574936,15261864,13621484,16052456,15251600,14215352],jc=[10111544,3111514,6969976,9067072,3828362,11034684],f0=[15773888,13162728,16052448,12376256,15259808],za=[14173498,3832536,3123306,14725168,11029200],$c=[16053496,14173498,3832536,15777840],Yr=[16734810,16765498,3854568,16747224,7006314];function Fe(r,t){const e=Math.min(255,(r>>16&255)*t|0),n=Math.min(255,(r>>8&255)*t|0),i=Math.min(255,(r&255)*t+14|0);return e<<16|n<<8|i}function p0(r,t,e,n){return t>r.x0-n&&t<r.x1+n&&e>r.z0-n&&e<r.z1+n}function m0(r,t){const e=(t.x0+t.x1)/2,n=(t.z0+t.z1)/2;r.m.flat(t.x0,t.z0,t.x1,t.z1,Me,Et.lawn);const i=.5;Zs(r,t.x0,t.z0,e-i,n-i,-1),Zs(r,e+i,t.z0,t.x1,n-i,-1),Zs(r,t.x0,n+i,e-i,t.z1,1),Zs(r,e+i,n+i,t.x1,t.z1,1)}function Zs(r,t,e,n,i,s){const{m:a,rng:o}=r;a.flat(t+.5,e+.5,n-.5,i-.5,Me+.005,Et.lawn2);const c=o.range(7,8.6),l=o.range(4.8,6),h=t+o.range(1.2,Math.max(1.3,n-t-c-3.4)),u=h+c,d=s<0?e+3.4:i-3.4-l,f=d+l,g=o.range(3.3,3.9),_=o.pick($a),m=o.pick(jc),p=o.range(1.9,2.6),S={x0:h,z0:d,x1:u,z1:f},y=s<0?e:i,M=h+.6,P=Math.min(y,s<0?d:f),A=Math.max(y,s<0?d:f);a.flat(M,P,M+3,A,Me+.012,Et.drive),a.flat(u-2.2,P,u-1.4,A,Me+.012,Et.walk),o.chance(.62)&&r.park(M+1.5,y+(s<0?2.8:-2.8),s<0?Math.PI:0),a.box(h,z,d,u,z+g,f,_,_,{win:!0,seed:o.int(40),vBase:z,noTop:!0});const R=c>l;a.gable(h,d,u,f,z+g,p,R,m,Fe(_,.92),.55);const I=h+c*.7,T=(d+f)/2+0;a.box(I-.4,z+g,T-.4,I+.4,z+g+p+.9,T+.4,Et.brick,Et.brick);const E=s<0?d:f,C=u-1.8,V=s<0?E-1.5:E,F=s<0?E:E+1.5;a.box(C-1.4,z,V,C+1.4,z+.18,F,Et.walk,Et.walk),a.box(C-.5,z+.18,s<0?E-.12:E,C+.5,z+2.3,s<0?E:E+.12,6961706,6961706);const Y=s<0?E-1.6:E,Z=s<0?E:E+1.6;a.box(C-1.5,z+2.7,Y,C+1.5,z+2.9,Z,m,Fe(m,.8)),r.building(h,d,u,f,g+p),r.collide(h,d,u,f,z+g+p),r.caster((h+u)/2,(d+f)/2,c,l,g+p*.6);const X=u+.8,Q=y+(s<0?.9:-.9);if(a.box(X-.07,z,Q-.07,X+.07,z+.9,Q+.07,Et.woodD,Et.woodD),a.box(X-.25,z+.9,Q-.18,X+.25,z+1.25,Q+.18,3824336,2770088),o.chance(.4)){const G=y+(s<0?.35:-.35),j=[[t+.3,M-.3],[M+3.3,n-.3]];for(const[ot,st]of j)st-ot<1||(a.box(ot,z,G-.06,st,z+.85,G+.06,Et.white,Et.white),r.collide(ot,G-.1,st,G+.1,z+.9))}const W=s<0?f+.8:e+.8,at=s<0?i-.8:d-.8,ft=at-W;let Mt=!1;if(ft>=3.6&&o.chance(.3)){const G=h+.5,j=s<0?W:at-3.2;a.flat(G-.4,j-.4,G+5.4,j+3.6,Me+.012,Et.poolEdge),a.flat(G,j,G+5,j+3.2,Me+.03,Et.pool),r.collide(G-.4,j-.4,G+5.4,j+3.6,z+.3),Mt=!0}else if(n-u>=3&&o.chance(.4)){const G=u+(n-u)/2+.1,j=(d+f)/2,ot=o.pick($c);a.box(G-.55,z+.1,j-2.2,G+.55,z+.3,j+2.2,3816006,3816006),a.box(G-.85,z+.3,j-2.1,G+.85,z+1,j+1.6,ot,Fe(ot,.82)),a.box(G-.5,z+1,j-.4,G+.5,z+1.5,j+.6,2779816,2779816),r.collide(G-.9,j-2.2,G+.9,j+2.2,z+1.5),Mt=!0}const Bt=1+o.int(3);for(let G=0;G<Bt;G++)for(let j=0;j<8;j++){const ot=o.range(t+1.2,n-1.2),st=o.range(e+1.2,i-1.2);if(!p0(S,ot,st,1.4)&&!(ot>M-.8&&ot<M+3.8&&Math.abs(st-y)<Math.abs(y-(s<0?d:f)))&&!(Mt&&Math.abs(st-(d+f)/2)<4&&ot>u)){r.tree(ot,st,.5);break}}const Qt=2+o.int(4);for(let G=0;G<Qt;G++){const j=o.range(h-.4,u+.4),ot=(s<0?f+.6:d-.6)+o.range(-.3,.3);r.bush(j,ot)}}function g0(r,t){const{m:e,rng:n}=r,i=(t.x0+t.x1)/2,s=(t.z0+t.z1)/2;e.flat(t.x0,t.z0,t.x1,t.z1,Me,Et.gravel),e.flat(t.x0,t.z0,t.x1,t.z0+.8,Me+.01,Et.lawn),e.flat(t.x0,t.z1-.8,t.x1,t.z1,Me+.01,Et.lawn);const a=[s-9.6,s,s+9.6];for(let c=0;c<a.length;c++){const l=a[c];for(let h=0;h<2;h++){const u=h===0?t.x0+.9:i+.8,d=n.range(11,12.6),f=4.4;if(n.chance(.1)){r.lot(u+d/2,l,n.chance(.5)?Math.PI/2:-Math.PI/2);continue}const g=l-f/2,_=l+f/2,m=u+d,p=n.pick(f0),S=Fe(n.pick([14212328,12107984,13150352]),1);e.box(u,z,g,m,z+2.9,_,p,p,{win:!0,seed:n.int(40),vBase:z,noTop:!0}),e.gable(u,g,m,_,z+2.9,.65,!0,S,Fe(p,.9),.3),e.box(u,z,_,m,z+.5,_+.05,Fe(p,.7),Fe(p,.7));const y=u+d*.28;e.box(y-.45,z+.18,_,y+.45,z+2.2,_+.12,5916214,5916214),e.box(y-1,z,_,y+1,z+.35,_+1.3,Et.wood,Et.wood);const M=n.pick(za);e.box(y+1.5,z+2.5,_,y+5,z+2.7,_+1.6,M,Fe(M,.78)),e.box(m-2.4,z,g-.7,m-1.2,z+.9,g,13159636,10527920),r.building(u,g,m,_,3.6),r.collide(u,g,m,_,z+3.5),r.caster((u+m)/2,(g+_)/2,d,f,3.2),n.chance(.55)&&r.lot(y+3,_+3.2,n.chance(.5)?Math.PI/2:-Math.PI/2),n.chance(.4)&&r.bush(m+.8,l+n.range(-1,1))}}const o=3+n.int(3);for(let c=0;c<o;c++)r.tree(n.range(t.x0+1,t.x1-1),a[n.int(3)]+(n.chance(.5)?4.8:-4.8),.6)}function _0(r,t){const{m:e,rng:n}=r,i=n.chance(.5);e.flat(t.x0,t.z0,t.x1,t.z1,Me,Et.asphalt);const s=9,a=i?t.z0:t.z1-s,o=a+s;e.flat(t.x0,a,t.x1,o,Me+.004,Et.lawn);const c=i?o:a-2.2;e.flat(t.x0,c,t.x1,c+2.2,Me+.012,Et.walk);const l=n.range(12,14),h=t.x0+.5,u=h+l,d=n.pick([16051408,12574936,15780032]),f=n.pick([10111544,3111514]);e.box(h,z,a,u,z+4.2,o,d,d,{win:!0,seed:n.int(40),vBase:z,noTop:!0}),e.gable(h,a,u,o,z+4.2,2.3,!0,f,Fe(d,.92),.6);const g=n.pick(za),_=i?o:a-1.8;e.box(h+1,z+3.2,_,u-1,z+3.5,_+1.8,g,Fe(g,.78)),e.box(h+2,z,i?o:a-.1,h+4.4,z+2.5,i?o+.1:a,2767440,2767440),r.building(h,a,u,o,6.5),r.collide(h,a,u,o,z+6.5),r.caster((h+u)/2,(a+o)/2,l,s,5.4);const m=u+1,p=t.x1-.5,S=n.pick($a);e.box(m,z,a,p,z+4.2,o,S,S,{win:!0,seed:n.int(40),vBase:z,noTop:!0}),e.gable(m,a,p,o,z+4.2,1.6,!0,n.pick(jc),Fe(S,.92),.5);const y=n.pick(za);e.box(m+.5,z+3.2,_,p-.5,z+3.5,_+1.8,y,Fe(y,.78)),r.building(m,a,p,o,5.8),r.collide(m,a,p,o,z+5.8),r.caster((m+p)/2,(a+o)/2,p-m,s,4.8);const M=i?o+2.2:t.z0+.8,P=i?t.z1-.8:a-2.2,A=[M,P-5.2],R=3.1,I=Math.floor((t.x1-t.x0-1)/R);for(let F=0;F<2;F++){const Y=A[F];for(let Z=0;Z<=I;Z++){const X=t.x0+.5+Z*R;e.flat(X-.07,Y,X+.07,Y+5.2,Me+.012,Et.stall),Z<I&&r.lot(X+R/2,Y+2.6,F===0?0:Math.PI)}}const T=t.x1-2.2,E=i?P-.5:M+.5;e.box(T-.15,z,E-.15,T+.15,z+7,E+.15,Et.pole,Et.pole),e.box(T-1.6,z+6.2,E-.12,T+1.6,z+7.2,E+.12,14692410,14692410,{emit:1}),e.box(T-1.6,z+5,E-.12,T+1.6,z+6,E+.12,3123306,3123306,{emit:1}),r.circle(T,E,.3);const C=t.x0+6,V=i?t.z1-1.2:t.z0+1.2;e.box(C-1.6,z+2.3,V-.7,C+1.6,z+2.5,V+.7,10146016,6987960),e.box(C-1.6,z,V-.7,C-1.45,z+2.3,V-.55,Et.pole,Et.pole),e.box(C+1.45,z,V-.7,C+1.6,z+2.3,V-.55,Et.pole,Et.pole),e.box(C-1.2,z,V+.3,C+1.2,z+.5,V+.65,Et.wood,Et.woodD),e.box(t.x1-5,z,i?a+.4:o-2.4,t.x1-2.5,z+1.3,i?a+2.4:o-.4,2783818,2054712);for(let F=0;F<4;F++)r.tree(t.x0+2+F*8.5,i?t.z1-.6:t.z0+.6,.85)}function x0(r,t){const{m:e,rng:n}=r,i=(t.x0+t.x1)/2,s=(t.z0+t.z1)/2;e.flat(t.x0,t.z0,t.x1,t.z1,Me,Et.asphalt),e.flat(t.x0,t.z0,t.x1,t.z0+1,Me+.004,Et.lawn);const a=t.x0+2,o=t.x1-2,c=t.z0+1.5,l=c+7,h=n.pick($a);e.box(a,z,c,o,z+4,l,h,h,{win:!0,seed:n.int(40),vBase:z,noTop:!0}),e.box(a-.3,z+4,c-.3,o+.3,z+4.4,l+.3,14692410,11542576),e.box(a+1,z+3.3,l,o-1,z+3.6,l+1.4,16765498,13148192),r.building(a,c,o,l,4.4),r.collide(a,c,o,l,z+4.4),r.caster((a+o)/2,(c+l)/2,o-a,7,4.2);const u=i-8,d=i+8,f=s+1,g=s+9;e.box(u,z+4.6,f,d,z+5.1,g,16052974,14692410),e.box(u,z+4.6,g-.2,d,z+5.1,g,14692410,14692410,{emit:.5});for(const[_,m]of[[u+.6,f+.6],[d-.6,f+.6],[u+.6,g-.6],[d-.6,g-.6]])e.box(_-.25,z,m-.25,_+.25,z+4.6,m+.25,14211300,11579584),r.circle(_,m,.4);for(const _ of[i-4,i+4])e.box(_-.4,z,s+4.2,_+.4,z+1.6,s+5.8,14737644,14692410),e.box(_-.3,z+1.6,s+4.3,_+.3,z+1.75,s+5.7,2763316,2763316),r.collide(_-.6,s+4.1,_+.6,s+5.9,z+1.6),e.flat(_-1.1,s+3.6,_+1.1,s+6.4,Me+.012,6973566);r.caster(i,(f+g)/2,16,8,5),e.box(t.x1-2.4,z,t.z1-2.4,t.x1-2.1,z+6,t.z1-2.1,Et.pole,Et.pole),e.box(t.x1-3.4,z+5.2,t.z1-2.5,t.x1-1.1,z+6.6,t.z1-2,14692410,14692410,{emit:1}),r.circle(t.x1-2.25,t.z1-2.25,.3);for(let _=0;_<3;_++)r.lot(t.x0+4+_*3.4,t.z1-3.4,Math.PI);r.tree(t.x0+1.4,t.z1-1,.8)}function v0(r,t){const{m:e,w:n,rng:i}=r;e.flat(t.x0,t.z0,t.x1,t.z1,Me,Et.sand);const s=t.x0+2.2,a=t.x1-2.2,o=t.z0+2.2,c=t.z1-2.2;e.flat(s,o,a,c,z+.05,1933196);const l=[[s-1.6,o-1.6,a+1.6,o],[s-1.6,c,a+1.6,c+1.6],[s-1.6,o,s,c],[a,o,a+1.6,c]];for(const[f,g,_,m]of l)e.box(f,z,g,_,z+.5,m,12158544,8015912);n.flat(s,o,a,c,z+.3,3127488);const h=(s+a)/2;e.box(h-1.5,z+.1,o,h+1.5,z+.5,c,Et.wood,12158544);for(let f=o+1.5;f<c;f+=4)e.box(h-1.6,z,f-.15,h-1.35,z+.9,f+.15,Et.woodD,Et.woodD),e.box(h+1.35,z,f-.15,h+1.6,z+.9,f+.15,Et.woodD,Et.woodD);r.collide(s,o,h-1.5,c,z+1.2),r.collide(h+1.5,o,a,c,z+1.2);for(let f=0;f<2;f++){const g=f===0?(s+h-1.5)/2:(h+1.5+a)/2;for(let _=o+3.2;_<c-3;_+=6.4){if(i.chance(.2))continue;const m=i.pick($c),p=i.range(3.8,5),S=1.9;e.box(g-S/2,z+.3,_-p/2,g+S/2,z+1,_+p/2,m,Fe(m,.82)),e.box(g-.65,z+1,_-.8,g+.65,z+1.7,_+1.1,2775696,2775696),e.box(g-.75,z+1.7,_-.9,g+.75,z+1.82,_+1.2,Et.white,Et.white),i.chance(.4)&&(e.box(g-.05,z+1,_-p/2+.9,g+.05,z+5.2,_-p/2+1,15263984,15263984),e.sailZ(g,z+1.4,g,z+5,g+1.5,z+1.5,_-p/2+.95,16774368))}}const u=t.x0+3,d=t.z1-5.4;e.box(u,z,d,u+4.4,z+2.8,d+3.2,15780032,15780032,{win:!0,seed:3,vBase:z,noTop:!0}),e.gable(u,d,u+4.4,d+3.2,z+2.8,1.5,!0,3111514,15251632,.4),r.building(u,d,u+4.4,d+3.2,4.3),r.collide(u,d,u+4.4,d+3.2,z+4.3),r.caster(u+2.2,d+1.6,4.4,3.2,3.6);for(let f=0;f<5;f++)r.tree(t.x0+1.8+f*6.4,i.chance(.5)?t.z0+1:t.z1-.9,.95)}function M0(r,t){const{m:e,rng:n}=r,i=(t.x0+t.x1)/2,s=(t.z0+t.z1)/2;e.flat(t.x0,t.z0,t.x1,t.z1,Me,Et.sand);const a=n.chance(.5)?t.z1-3:t.z0;e.flat(t.x0,a,t.x1,a+3,Me+.006,Et.wet);const o=5+n.int(3);for(let c=0;c<o;c++){const l=n.range(t.x0+2,t.x1-3),h=n.range(t.z0+2,t.z1-3);if(Math.hypot(l-i,h-s)<4.5)continue;const u=n.pick(Yr);e.box(l-.07,z,h-.07,l+.07,z+2.4,h+.07,15263984,15263984),e.box(l-1.3,z+2.3,h-1.3,l+1.3,z+2.55,h+1.3,u,Fe(u,.8)),e.box(l-.7,z+2.2,h-.7,l+.7,z+2.3,h+.7,Fe(u,.9),Fe(u,.9));const d=n.pick(Yr);e.flat(l+.6,h+.9,l+1.6,h+3,Me+.012,d),e.flat(l-1.6,h+1.2,l-.6,h+3.2,Me+.012,n.pick(Yr)),r.circle(l,h,.25)}e.box(i-1.4,z,s-1.4,i-1.1,z+1.8,s-1.1,Et.woodD,Et.woodD),e.box(i+1.1,z,s-1.4,i+1.4,z+1.8,s-1.1,Et.woodD,Et.woodD),e.box(i-1.4,z,s+1.1,i-1.1,z+1.8,s+1.4,Et.woodD,Et.woodD),e.box(i+1.1,z,s+1.1,i+1.4,z+1.8,s+1.4,Et.woodD,Et.woodD),e.box(i-1.7,z+1.8,s-1.7,i+1.7,z+2,s+1.7,Et.wood,Et.wood),e.box(i-1.3,z+2,s-1.3,i+1.3,z+3.5,s+1.3,16738906,14699066,{win:!0,seed:9,vBase:z+2}),e.box(i-1.9,z+3.5,s-1.9,i+1.9,z+3.75,s+1.9,16777215,15263984),e.box(i+1.2,z+3.75,s+1.2,i+1.3,z+5.2,s+1.3,15263984,15263984),e.box(i+.3,z+4.6,s+1.22,i+1.2,z+5.2,s+1.28,16726586,16726586),r.collide(i-1.8,s-1.8,i+1.8,s+1.8,z+3.8),r.caster(i,s,3.8,3.8,3.7);for(let c=0;c<7;c++){const l=n.range(t.x0+1.5,t.x1-1.5),h=n.range(t.z0+1.5,t.z1-1.5);Math.hypot(l-i,h-s)<4||r.tree(l,h,1)}}var Sn=(r=>(r[r.Buildings=0]="Buildings",r[r.Park=1]="Park",r[r.Stunt=2]="Stunt",r[r.Lot=3]="Lot",r[r.Houses=4]="Houses",r[r.Trailer=5]="Trailer",r[r.Commercial=6]="Commercial",r[r.Gas=7]="Gas",r[r.Marina=8]="Marina",r[r.Beach=9]="Beach",r))(Sn||{});const S0=["BBMMBBBBB","BHHCCLHHB","HHTHCDDHH","HHHCDDGHH","THHCPDDHT","HSHHCDHHH","HTHHCHHTH","BHHHHHHHB","BBMBBBMBB"],y0={B:9,M:8,H:4,T:5,C:6,G:7,D:0,P:1,S:2,L:3};class Ja{constructor(){x(this,"x",0);x(this,"z",0);x(this,"r",.5);x(this,"y",0);x(this,"hit",!1);x(this,"nx",0);x(this,"nz",0)}}const dn=16,fn=48,hn=Math.ceil((ne+fn*2)/dn),ee={grass:5945422,grassFar:2860966,sand:15127194,wetSand:13218424,foam:15268852,wood:10119738,road:3684169,gutter:2499893,white:14343142,sidewalk:14207394,curb:15919304,lot:8024200,asphalt:3815760,path:12893350,water:4159688,hazard:15777840},E0=[15765628,16049332,8179650,15774924,10274030,15780968,15129804,10014596,15245408,13148384],dc=[16732072,5236991,16769359,8257386,16742970,11569919],b0=[14173498,3832536,3123306,14725168,11029200];function Ks(r,t,e=.08){const n=Math.min(255,(r>>16&255)*t|0),i=Math.min(255,(r>>8&255)*t|0),s=Math.min(255,(r&255)*t+255*e|0);return n<<16|i<<8|s}class T0{constructor(){x(this,"rng",new pm(20250611));x(this,"blockType",[]);x(this,"buildings",[]);x(this,"ramps",[]);x(this,"casters",[]);x(this,"lamps",[]);x(this,"trees",[]);x(this,"bushes",[]);x(this,"tlights",[]);x(this,"parkSpots",[]);x(this,"lotSpots",[]);x(this,"waterGeo",null);x(this,"wm",new $i);x(this,"spawn",{x:0,z:0});x(this,"startCar",{x:0,z:0,yaw:0});x(this,"spray",{x:0,z:0});x(this,"stunt",{launchX:0,launchZ:0,landX0:0,landZ0:0,landX1:0,landZ1:0});x(this,"bMinX",[]);x(this,"bMinZ",[]);x(this,"bMaxX",[]);x(this,"bMaxZ",[]);x(this,"bTop",[]);x(this,"cX",[]);x(this,"cZ",[]);x(this,"cR",[]);x(this,"bGrid",[]);x(this,"cGrid",[]);x(this,"pedX",new Float32Array(0));x(this,"pedZ",new Float32Array(0));x(this,"pedOk",new Uint8Array(0));x(this,"pedAdj",[]);x(this,"pedNodeCount",0);this.blockType=new Array(pe*pe).fill(0);for(let t=0;t<pe;t++)for(let e=0;e<pe;e++)this.blockType[t*pe+e]=y0[S0[t][e]];for(let t=0;t<hn*hn;t++)this.bGrid.push([]),this.cGrid.push([])}nx(t){return t*it}corner(t,e,n,i){return{x:t*it+n*Vs,z:e*it+i*Vs}}block(t,e){return this.blockType[e*pe+t]}cell(t,e){const n=Math.min(hn-1,Math.max(0,Math.floor((t+fn)/dn)));return Math.min(hn-1,Math.max(0,Math.floor((e+fn)/dn)))*hn+n}addBox(t,e,n,i,s){const a=this.bMinX.length;this.bMinX.push(t),this.bMinZ.push(e),this.bMaxX.push(n),this.bMaxZ.push(i),this.bTop.push(s);const o=2.5,c=Math.floor((t-o+fn)/dn),l=Math.floor((n+o+fn)/dn),h=Math.floor((e-o+fn)/dn),u=Math.floor((i+o+fn)/dn);for(let d=Math.max(0,h);d<=Math.min(hn-1,u);d++)for(let f=Math.max(0,c);f<=Math.min(hn-1,l);f++)this.bGrid[d*hn+f].push(a)}addCircle(t,e,n){const i=this.cX.length;this.cX.push(t),this.cZ.push(e),this.cR.push(n);const s=Math.floor((t-n-2.5+fn)/dn),a=Math.floor((t+n+2.5+fn)/dn),o=Math.floor((e-n-2.5+fn)/dn),c=Math.floor((e+n+2.5+fn)/dn);for(let l=Math.max(0,o);l<=Math.min(hn-1,c);l++)for(let h=Math.max(0,s);h<=Math.min(hn-1,a);h++)this.cGrid[l*hn+h].push(i)}groundY(t,e){let n=0;if(t>0&&t<ne&&e>0&&e<ne){const i=t%it,s=e%it;i>kt&&i<it-kt&&s>kt&&s<it-kt&&(n=Pt)}for(let i=0;i<this.ramps.length;i++){const s=this.ramps[i];if(t>=s.x0&&t<=s.x1&&e>=s.z0&&e<=s.z1){const a=((s.dx!==0?t:e)-s.lo)*(s.dx!==0?s.dx:s.dz),o=Math.max(0,Math.min(1,a/s.len));n=Pt+s.h*o}}return n}collide(t){t.hit=!1;const e=this.cell(t.x,t.z),n=this.bGrid[e];for(let s=0;s<n.length;s++){const a=n[s];if(t.y>this.bTop[a]-.4)continue;const o=Math.max(this.bMinX[a],Math.min(t.x,this.bMaxX[a])),c=Math.max(this.bMinZ[a],Math.min(t.z,this.bMaxZ[a]));let l=t.x-o,h=t.z-c;const u=l*l+h*h;if(u>=t.r*t.r)continue;if(u<1e-8){const g=t.x-this.bMinX[a],_=this.bMaxX[a]-t.x,m=t.z-this.bMinZ[a],p=this.bMaxZ[a]-t.z,S=Math.min(g,_,m,p);S===g?(l=-1,h=0,t.x=this.bMinX[a]-t.r):S===_?(l=1,h=0,t.x=this.bMaxX[a]+t.r):S===m?(l=0,h=-1,t.z=this.bMinZ[a]-t.r):(l=0,h=1,t.z=this.bMaxZ[a]+t.r),t.nx=l,t.nz=h,t.hit=!0;continue}const d=Math.sqrt(u),f=t.r-d;t.nx=l/d,t.nz=h/d,t.x+=t.nx*f,t.z+=t.nz*f,t.hit=!0}const i=this.cGrid[e];for(let s=0;s<i.length;s++){const a=i[s],o=t.x-this.cX[a],c=t.z-this.cZ[a],l=t.r+this.cR[a],h=o*o+c*c;if(h>=l*l||h<1e-8)continue;const u=Math.sqrt(h);t.nx=o/u,t.nz=c/u,t.x+=t.nx*(l-u),t.z+=t.nz*(l-u),t.hit=!0}}solidAt(t,e,n){const i=this.bGrid[this.cell(t,e)];for(let s=0;s<i.length;s++){const a=i[s];if(n<this.bTop[a]&&t>this.bMinX[a]&&t<this.bMaxX[a]&&e>this.bMinZ[a]&&e<this.bMaxZ[a])return!0}return!1}rayBlocked(t,e,n,i){const s=n-t,a=i-e,o=Math.hypot(s,a),c=Math.ceil(o/2.2);for(let l=1;l<c;l++){const h=l/c;if(this.solidAt(t+s*h,e+a*h,5))return!0}return!1}light(t,e,n,i){const s=(i+(t*7+e*13)%6*3)%18;let a;s<7?a=0:s<9?a=1:a=2;let o;return s<9?o=2:s<16?o=0:o=1,n===0?a:o}build(){const t=new $i,e=this.rng,n=420;this.wm.flat(-n,-n,ne+n,ne+n,-.02,ee.grassFar);for(const[a,o,c]of[[Mn+9,ee.foam,-.012],[Mn+5,ee.wetSand,-.006]])t.flat(-a,-a,ne+a,ne+a,c,o);t.flat(-Mn,-Mn,ne+Mn,ne+Mn,0,ee.sand);const i=-kt-1;t.flat(i,i,ne-i,ne-i,.004,ee.grass);for(let a=0;a<Lt;a++)t.flat(-kt,a*it-kt,ne+kt,a*it+kt,.03,ee.road),t.flat(a*it-kt,-kt,a*it+kt,ne+kt,.031,ee.road);this.roadMarkings(t);for(let a=0;a<Lt;a++)for(let o=0;o<pe;o++){const c=o*it+kt,l=(o+1)*it-kt;for(const h of[-1,1]){const u=a*it+h*(kt-.35);t.flat(c,u-.35,l,u+.35,.045,ee.gutter),t.flat(u-.35,c,u+.35,l,.046,ee.gutter)}}for(let a=0;a<pe;a++)for(let o=0;o<pe;o++)this.buildBlock(t,o,a,e);this.streetFurniture(t),this.perimeter(t,e),this.buildPedGraph(),this.makeSpots(e);const s=(pe>>1)+.5;return this.spawn.x=s*it,this.spawn.z=((pe>>1)+1)*it-7.4,this.startCar.x=s*it+6,this.startCar.z=((pe>>1)+1)*it-Xr,this.startCar.yaw=Math.PI/2,this.waterGeo=this.wm.build(),t.build()}roadMarkings(t){for(let n=0;n<Lt;n++)for(let i=0;i<Lt;i++){const s=n*it,a=i*it,o=[];n>0&&o.push([-1,0]),n<Lt-1&&o.push([1,0]),i>0&&o.push([0,-1]),i<Lt-1&&o.push([0,1]);for(const[c,l]of o){const h=-l,u=c;for(let m=-4;m<=4;m++){const p=m*1.25,S=s+c*8+h*p,y=a+l*8+u*p,M=1.25,P=.38;c!==0?t.flat(S-M,y-P,S+M,y+P,.05,ee.white):t.flat(S-P,y-M,S+P,y+M,.05,ee.white)}const d=-l,f=c,g=s+c*10.2+d*3,_=a+l*10.2+f*3;c!==0?t.flat(g-.3,_-3,g+.3,_+3,.05,ee.white):t.flat(g-3,_-.3,g+3,_+.3,.05,ee.white)}}for(let n=0;n<Lt;n++)for(let i=0;i<Lt-1;i++){const s=i*it+12,a=(i+1)*it-12;for(let o=s+.5;o+2.4<a;o+=5)t.flat(o,n*it-.14,o+2.4,n*it+.14,.05,ee.white),t.flat(n*it-.14,o,n*it+.14,o+2.4,.05,ee.white);for(const o of[-1,1]){const c=n*it+o*(kt-1.1);t.flat(s,c-.1,a,c+.1,.05,ee.white),t.flat(c-.1,s,c+.1,a,.05,ee.white)}}}buildBlock(t,e,n,i){const s=this.block(e,n),a=e*it+kt,o=n*it+kt,c=(e+1)*it-kt,l=(n+1)*it-kt;t.box(a,0,o,c,Pt,l,ee.sidewalk,ee.curb);const h=a+3,u=o+3,d=c-3,f=l-3,g=(a+c)/2,_=(o+l)/2,m=Pt+.02;if(s===0){t.flat(h,u,d,f,m,ee.lot),this.genBuildings(t,i,e,n,h,u,d,f);for(let p=a+10;p<c-8;p+=8.5)for(const S of[o+1.4,l-1.4])i.chance(.6)&&(this.trees.push({x:p,z:S,f:i.chance(.65)?2+i.int(2):i.int(2)}),this.addCircle(p,S,.5),this.casters.push({x:p,z:S,w:2,d:2,h:7}))}else if(s===1){t.flat(h,u,d,f,m,ee.grass),t.flat(g-1.5,u,g+1.5,f,m+.01,ee.path),t.flat(h,_-1.5,d,_+1.5,m+.01,ee.path);const p=g+4,S=_-11;t.box(p-.5,Pt,S-.5,p+9.5,Pt+.35,S+7.5,9210528,9210528),this.wm.flat(p,S,p+9,S+7,Pt+.37,ee.water),this.addBox(p-.5,S-.5,p+9.5,S+7.5,1.1);for(const[M,P]of[[g-4,_-3],[g+4,_+3],[g-4,_+3.4]])t.box(M-1.1,Pt,P-.4,M+1.1,Pt+.45,P+.4,8014378,5913124),t.box(M-1.1,Pt+.45,P-.5,M+1.1,Pt+.95,P-.35,8014378,5913124),this.addBox(M-1.1,P-.5,M+1.1,P+.5,1);const y=15;for(let M=0;M<y;M++){const P=i.range(h+2,d-2),A=i.range(u+2,f-2);Math.abs(P-g)<3.3||Math.abs(A-_)<3.3||P>p-2&&P<p+11&&A>S-2&&A<S+9||this.addTree(P,A,i)}for(let M=0;M<6;M++){const P=i.range(h+1,d-1),A=i.range(u+1,f-1);Math.abs(P-g)<2.5||Math.abs(A-_)<2.5||this.bushes.push({x:P,z:A})}}else if(s===2){t.flat(h,u,d,f,m,5591916);for(let S=0;S<14;S++){const y=S%2===0?ee.hazard:2763316;t.flat(h+S*2,u,h+S*2+2,u+.6,m+.01,y),t.flat(h+S*2,f-.6,h+S*2+2,f,m+.01,y)}const p=2.2;this.addRamp(t,g-13,_-3.5,g-5,_+3.5,1,0,p),this.addRamp(t,g+3,_-3.5,g+11,_+3.5,-1,0,p),this.stunt.launchX=g-9,this.stunt.launchZ=_,this.stunt.landX0=g+1,this.stunt.landZ0=_-7,this.stunt.landX1=g+17,this.stunt.landZ1=_+7,this.addRamp(t,g-12,_+7,g-6,_+12,0,-1,1.3),this.addRamp(t,g+4,_-12,g+10,_-7,0,1,1.3);for(const[S,y]of[[g+11,_+10],[g+8.5,_+11],[g-12,_-11]])t.box(S-1,Pt,y-1,S+1,Pt+2,y+1,11897418,10121272),this.addBox(S-1,y-1,S+1,y+1,2.3),this.casters.push({x:S,z:y,w:2,d:2,h:2})}else if(s>=4)this.district(t,s,e,n,h,u,d,f,i);else{t.flat(h,u,d,f,m,ee.asphalt);for(let P=0;P<7;P++){const A=h+2+P*3.9;t.flat(A-.1,u+1,A+.1,u+6.5,m+.01,ee.white),t.flat(A-.1,f-6.5,A+.1,f-1,m+.01,ee.white),P<6&&(this.lotSpots.push({x:A+1.95,z:u+3.8,yaw:Math.PI}),this.lotSpots.push({x:A+1.95,z:f-3.8,yaw:0}))}const p=g-6,S=g+6,y=_-4,M=_+4;t.box(p,Pt+4.6,y,S,Pt+5.1,M,14696586,11545194);for(const[P,A]of[[p+.3,y+.3],[S-.3,y+.3],[p+.3,M-.3],[S-.3,M-.3]])t.box(P-.25,Pt,A-.25,P+.25,Pt+4.6,A+.25,12104904,10131116),this.addCircle(P,A,.4);t.box(p+1,Pt+3.7,M,S-1,Pt+4.5,M+.3,16732072,16732072,{emit:1}),t.flat(p+1,y+1,S-1,M-1,m+.01,6965914),this.casters.push({x:g,z:_,w:12,d:8,h:5.1}),this.spray.x=g,this.spray.z=_}}district(t,e,n,i,s,a,o,c,l){const h={m:t,w:this.wm,rng:l,collide:(d,f,g,_,m)=>this.addBox(d,f,g,_,m),circle:(d,f,g)=>this.addCircle(d,f,g),tree:(d,f,g)=>{const _=l.next(),m=_<g?2+(l.chance(.5)?0:1):_<.85?l.chance(.5)?0:1:4;this.trees.push({x:d,z:f,f:m}),this.addCircle(d,f,.8),this.casters.push({x:d,z:f,w:2.4,d:2.4,h:7})},bush:(d,f)=>this.bushes.push({x:d,z:f}),caster:(d,f,g,_,m)=>this.casters.push({x:d,z:f,w:g,d:_,h:m}),building:(d,f,g,_,m)=>this.buildings.push({x0:d,z0:f,x1:g,z1:_,h:m}),park:(d,f,g)=>this.lotSpots.push({x:d,z:f,yaw:g}),lot:(d,f,g)=>this.lotSpots.push({x:d,z:f,yaw:g})},u={x0:s,z0:a,x1:o,z1:c};e===4?m0(h,u):e===5?g0(h,u):e===6?_0(h,u):e===7?x0(h,u):e===8?v0(h,u):M0(h,u)}addTree(t,e,n){this.trees.push({x:t,z:e,f:this.treeKind(n,!1)}),this.addCircle(t,e,.8),this.casters.push({x:t,z:e,w:2.4,d:2.4,h:7})}addRamp(t,e,n,i,s,a,o,c){const l=a!==0?a>0?e:i:o>0?n:s,h=a!==0?i-e:s-n;this.ramps.push({x0:e,z0:n,x1:i,z1:s,dx:a,dz:o,h:c,lo:l,len:h}),t.ramp(e,n,i,s,a,o,c,Pt,9078440,6973064,15777840);const u=Pt+c*.62;a!==0?(this.addBox(e,n-.3,i,n+.1,u),this.addBox(e,s-.1,i,s+.3,u),a>0?this.addBox(i-.1,n,i+.3,s,u):this.addBox(e-.3,n,e+.1,s,u)):(this.addBox(e-.3,n,e+.1,s,u),this.addBox(i-.1,n,i+.3,s,u),o>0?this.addBox(e,s-.1,i,s+.3,u):this.addBox(e,n-.3,i,n+.1,u))}genBuildings(t,e,n,i,s,a,o,c){const l=Math.max(Math.abs(n-5),Math.abs(i-3.5))*.9,h=6+Math.max(0,3-l)*1.7,u=e.int(4),d=[];if(u===0)d.push([s,a,o,c]);else if(u===1){const f=e.range(11,17);d.push([s,a,s+f,c],[s+f+2,a,o,c])}else if(u===2){const f=e.range(11,17);d.push([s,a,o,a+f],[s,a+f+2,o,c])}else{const f=e.range(11,16),g=e.range(11,16);d.push([s,a,s+f,a+g],[s+f+2,a,o,a+g],[s,a+g+2,s+f,c],[s+f+2,a+g+2,o,c])}for(const[f,g,_,m]of d){const p=h+e.range(-1.2,3.6)+(u===0?1.6:0);this.building(t,e,f,g,_,m,p)}}building(t,e,n,i,s,a,o){const c=e.pick(E0),l=Ks(c,.62,.12),h=Pt+o,u=e.int(40);t.box(n,Pt,i,s,h,a,l,c,{win:!0,seed:u,vBase:Pt});let d=h;if(o>15&&s-n>9&&a-i>9){const p=e.range(3.5,6);t.box(n+2.5,h,i+2.5,s-2.5,h+p,a-2.5,l,Ks(c,.92),{win:!0,seed:u+3,vBase:h-4}),d=h+p,this.casters.push({x:(n+s)/2,z:(i+a)/2,w:s-n-5,d:a-i-5,h:o+p})}const f=Ks(c,.75,.1);t.box(n,h,i,s,h+.6,i+.45,f,f),t.box(n,h,a-.45,s,h+.6,a,f,f),t.box(n,h,i,n+.45,h+.6,a,f,f),t.box(s-.45,h,i,s,h+.6,a,f,f);const g=e.int(3);for(let p=0;p<g;p++){const S=e.range(n+1.5,s-4),y=e.range(i+1.5,a-4);d>h&&S>n+2&&S<s-5&&y>i+2&&y<a-5||t.box(S,h,y,S+e.range(1.5,3),h+e.range(.8,1.6),y+e.range(1.5,3),11841732,9210020)}if(e.chance(.35)){const p=n+1.2,S=i+1.2;t.box(p,d,S,p+.18,d+e.range(3,6),S+.18,6973058,6973058),t.box(p-.15,d+2.4,S-.15,p+.33,d+2.55,S+.33,16726586,16726586,{emit:1})}if(s-n>8){const p=e.pick(b0),S=n+e.range(1,3),y=Math.min(s-1,S+e.range(6,11));t.box(S,Pt+3.1,a,y,Pt+3.55,a+1.5,p,Ks(p,.78)),t.box(S+1.2,Pt,a,S+3.2,Pt+2.5,a+.14,2761784,2761784);const M=e.pick(dc),P=e.range(n+1.5,Math.max(n+1.6,s-6));t.box(P,Pt+4.2,a,Math.min(s-.5,P+e.range(3,5.5)),Pt+5.3,a+.3,M,M,{emit:1})}if(a-i>8&&e.chance(.7)){const p=e.pick(dc),S=e.range(i+1.5,Math.max(i+1.6,a-6));t.box(s,Pt+4.2,S,s+.3,Pt+5.3,Math.min(a-.5,S+e.range(3,5)),p,p,{emit:1})}this.buildings.push({x0:n,z0:i,x1:s,z1:a,h:d-Pt}),this.casters.push({x:(n+s)/2,z:(i+a)/2,w:s-n,d:a-i,h:o}),this.addBox(n,i,s,a,h+(d-h))}streetFurniture(t){const n=(s,a,o,c)=>{t.box(s-.11,Pt,a-.11,s+.11,Pt+4.8,a+.11,6973058,6973058);const l=s+o*1.3,h=a+c*1.3;t.box(Math.min(s,l)-.07,Pt+4.7,Math.min(a,h)-.07,Math.max(s,l)+.07,Pt+4.85,Math.max(a,h)+.07,6973058,6973058),t.box(l-.3,Pt+4.55,h-.3,l+.3,Pt+4.7,h+.3,16771488,16771488,{emit:1}),this.addCircle(s,a,.3),this.lamps.push({x:s,z:a,gx:s+o*3.2,gz:a+c*3.2})};for(let s=0;s<Lt;s++)for(let a=0;a<Lt-1;a++){const o=a*it+it/2,c=kt+.9;n(o,s*it-c,0,1),n(o,s*it+c,0,-1),n(s*it-c,o,1,0),n(s*it+c,o,-1,0)}const i=Pt+4.95;for(let s=0;s<Lt;s++)for(let a=0;a<Lt-2;a++){const o=a*it+it/2,c=(a+1)*it+it/2,l=kt+.9;for(const h of[0,.35])t.box(o,i+h*.4,s*it-l+h-.03,c,i+h*.4+.06,s*it-l+h+.03,2762296,2762296),t.box(s*it-l+h-.03,i+h*.4,o,s*it-l+h+.03,i+h*.4+.06,c,2762296,2762296)}for(let s=0;s<Lt;s++)for(let a=0;a<Lt;a++)for(const[o,c]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const l=o<0?s-1:s,h=c<0?a-1:a;if(l<0||h<0||l>=pe||h>=pe)continue;const u=s*it+o*6.8,d=a*it+c*6.8;t.box(u-.13,Pt,d-.13,u+.13,Pt+4.2,d+.13,6973058,6973058),this.addCircle(u,d,.3);const f=o*c<0?0:1;this.tlights.push({x:u,z:d,i:s,j:a,axis:f})}}perimeter(t,e){const n=-Mn,i=ne+Mn,s=1.6,a=3.2,o=1;t.box(n-s,0,n-s,i+s,o,n,15919304,13219984),t.box(n-s,0,i,i+s,o,i+s,15919304,13219984),t.box(n-s,0,n,n,o,i,15919304,13219984),t.box(i,0,n,i+s,o,i,15919304,13219984),this.piers(t),this.addBox(n-s,n-s,i+s,n,a+3),this.addBox(n-s,i,i+s,i+s,a+3),this.addBox(n-s,n,n,i,a+3),this.addBox(i,n,i+s,i,a+3);for(let c=-4;c<=ne+4;c+=13){const l=e.range(-2,2);for(const[h,u]of[[c,-12+l],[c,ne+12+l],[-12+l,c],[ne+12+l,c]])this.trees.push({x:h,z:u,f:this.treeKind(e,!0)}),this.casters.push({x:h,z:u,w:2.4,d:2.4,h:7})}}treeKind(t,e){const n=t.next();return e?n<.8?2+(n<.4?0:1):4:n<.34?2+(n<.17?0:1):n<.82?n<.58?0:1:4}piers(t){const e=ne+Mn,n=[[ne*.28,1],[ne*.7,1],[ne*.45,-1]];for(const[i,s]of n){const a=s>0?e+1.6:-Mn-1.6,o=s,c=26,l=a+o*c;t.box(i-1.4,.2,Math.min(a,l),i+1.4,.5,Math.max(a,l),ee.wood,12158544);for(let d=2;d<c;d+=5){const f=a+o*d;t.box(i-1.5,-.4,f-.15,i-1.3,1,f+.15,5913634,5913634),t.box(i+1.3,-.4,f-.15,i+1.5,1,f+.15,5913634,5913634)}const h=a+o*(c*.6),u=s>0?15790324:14173498;t.box(i+2.2,.05,h-2.8,i+4.6,.7,h+2.8,u,12105928),t.box(i+2.6,.7,h-.8,i+4.2,1.5,h+1.4,2779816,2779816),t.box(i+2.5,1.5,h-1,i+4.3,1.62,h+1.6,15790324,15790324)}}buildPedGraph(){const t=Lt*Lt*4;this.pedNodeCount=t,this.pedX=new Float32Array(t),this.pedZ=new Float32Array(t),this.pedOk=new Uint8Array(t),this.pedAdj=Array.from({length:t},()=>[]);const e=(a,o,c)=>(a*Lt+o)*4+c,n=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let a=0;a<Lt;a++)for(let o=0;o<Lt;o++)for(let c=0;c<4;c++){const l=e(a,o,c);this.pedX[l]=a*it+n[c][0]*Vs,this.pedZ[l]=o*it+n[c][1]*Vs;const h=n[c][0]<0?a-1:a,u=n[c][1]<0?o-1:o;this.pedOk[l]=h>=0&&u>=0&&h<pe&&u<pe?1:0}const i=(a,o,c)=>{this.pedAdj[a].push(o,c),this.pedAdj[o].push(a,c)};for(let a=0;a<pe;a++)for(let o=0;o<pe;o++){const c=e(o,a,2),l=e(o+1,a,3),h=e(o+1,a+1,0),u=e(o,a+1,1);i(c,l,0),i(l,h,0),i(h,u,0),i(u,c,0)}const s=(a,o)=>a>=0&&o>=0&&a<pe&&o<pe;for(let a=0;a<Lt;a++)for(let o=0;o<Lt;o++)s(a-1,o-1)&&s(a,o-1)&&i(e(a,o,0),e(a,o,1),2),s(a,o-1)&&s(a,o)&&i(e(a,o,1),e(a,o,2),1),s(a,o)&&s(a-1,o)&&i(e(a,o,2),e(a,o,3),2),s(a-1,o)&&s(a-1,o-1)&&i(e(a,o,3),e(a,o,0),1)}nearestPedNode(t,e){const n=Math.max(0,Math.min(Lt-1,Math.round(t/it))),i=Math.max(0,Math.min(Lt-1,Math.round(e/it)));let s=-1,a=1e9;for(let o=-1;o<=1;o++)for(let c=-1;c<=1;c++){const l=n+o,h=i+c;if(!(l<0||h<0||l>=Lt||h>=Lt))for(let u=0;u<4;u++){const d=(l*Lt+h)*4+u;if(!this.pedOk[d])continue;const f=(this.pedX[d]-t)**2+(this.pedZ[d]-e)**2;f<a&&(a=f,s=d)}}return s}makeSpots(t){for(let e=0;e<Lt;e++)for(let n=0;n<Lt-1;n++)for(const i of[1,-1])for(const s of[15,31]){if(!t.chance(.14))continue;const a=i>0?n*it+s:(n+1)*it-s;this.parkSpots.push({x:a,z:e*it+i*Xr,yaw:i>0?Math.PI/2:-Math.PI/2}),this.parkSpots.push({x:e*it-i*Xr,z:a,yaw:i>0?0:Math.PI})}}}var ps=(r=>(r[r.Walk=0]="Walk",r[r.Wait=1]="Wait",r[r.Flee=2]="Flee",r[r.Dead=3]="Dead",r[r.Chase=4]="Chase",r))(ps||{});class w0{constructor(){x(this,"active",!1);x(this,"kind",0);x(this,"variant",1);x(this,"x",0);x(this,"y",0);x(this,"z",0);x(this,"dx",0);x(this,"dz",1);x(this,"hp",30);x(this,"state",0);x(this,"node",0);x(this,"prev",-1);x(this,"tx",0);x(this,"tz",0);x(this,"code",0);x(this,"waitT",0);x(this,"anim",0);x(this,"panicT",0);x(this,"deadT",0);x(this,"checkT",0);x(this,"shootT",0);x(this,"meleeT",0);x(this,"los",!1);x(this,"losT",0);x(this,"speed",1.8);x(this,"moving",!1);x(this,"fx",0);x(this,"fz",0)}}const A0=Math.cos(Ee),C0=-Math.sin(Ee),R0=-Math.sin(Ee),P0=-Math.cos(Ee);function Jc(r,t,e,n,i,s,a,o,c,l,h=0){const u=a*A0+o*C0,d=a*R0+o*P0;let f,g=!1;const _=l&1;c&&Math.abs(u)>Math.abs(d)*.85?(f=r0+_,g=u<0):d>.05?f=s0+(c?_:0):f=i0+(c?_:0),r.add(t.frames[e+f],n,i,s,1,g,1,1,1,h)}class L0{constructor(t,e=90){x(this,"list",[]);x(this,"probe",new Ja);x(this,"maintainT",0);x(this,"count",0);this.game=t;for(let n=0;n<e;n++)this.list.push(new w0)}free(){for(let t=0;t<this.list.length;t++)if(!this.list[t].active)return this.list[t];return null}spawnCivilian(t){const e=this.free();if(!e)return null;const n=this.game.city;return e.active=!0,e.kind=0,e.variant=1+Math.floor(Math.random()*(Oa-1)),e.x=n.pedX[t]+Ut(-1,1),e.z=n.pedZ[t]+Ut(-1,1),e.y=n.groundY(e.x,e.z),e.hp=30,e.state=0,e.node=t,e.prev=-1,e.speed=Ut(1.5,2.3),e.anim=Math.floor(Math.random()*4),e.checkT=Math.random()*.3,e.moving=!0,this.pickNext(e),e}spawnCop(t,e){const n=this.free();return n?(n.active=!0,n.kind=1,n.variant=this.game.police.stars>=4?1:0,n.x=t,n.z=e,n.y=this.game.city.groundY(t,e),n.hp=60,n.state=4,n.node=this.game.city.nearestPedNode(t,e),n.speed=4.9,n.shootT=Ut(.4,1.2),n.checkT=Math.random()*.3,n.moving=!0,n):null}spawnFleeing(t,e,n,i){const s=this.free();s&&(s.active=!0,s.kind=0,s.variant=1+Math.floor(Math.random()*(Oa-1)),s.x=t,s.z=e,s.y=this.game.city.groundY(t,e),s.hp=30,s.node=this.game.city.nearestPedNode(t,e),this.flee(s,n,i,4))}pickNext(t){const e=this.game.city,n=e.pedAdj[t.node];if(n.length===0){t.active=!1;return}let i=n.length/2,s=Math.floor(Math.random()*i)*2;i>1&&n[s]===t.prev&&(s=(s/2+1)%i*2);const a=n[s];t.code=n[s+1],t.prev=t.node,t.node=a,t.tx=e.pedX[a]+(t.code===0?Ut(-.7,.7):0),t.tz=e.pedZ[a]+(t.code===0?Ut(-.7,.7):0),i=0,t.code!==0?(t.state=1,t.waitT=0):t.state=0}flee(t,e,n,i){if(t.state===3)return;let s=t.x-e,a=t.z-n;const o=Math.hypot(s,a)||1;s/=o,a/=o,t.fx=s,t.fz=a,t.state=2,t.panicT=i+Math.random()*1.5}scare(t,e,n){const i=n*n;for(let s=0;s<this.list.length;s++){const a=this.list[s];!a.active||a.kind!==0||a.state===3||(a.x-t)**2+(a.z-e)**2<i&&this.flee(a,t,e,3.5)}}hurt(t,e,n,i,s){if(t.state===3)return;t.hp-=e;const a=this.game;a.particles.burst(he.Blood,4,t.x,t.y+1.2,t.z,2.5,3,.7,.2,.12,11538480),t.hp<=0?this.kill(t,n):t.kind===0&&this.flee(t,i,s,4),n&&a.police.crime(t.kind===1?.5:.25,t.x,t.z)}kill(t,e){if(t.state===3)return;const n=this.game;t.state=3,t.deadT=16,t.moving=!1,n.particles.burst(he.Blood,10,t.x,t.y+1,t.z,3.5,4.5,.8,.22,.14,10489896),e&&(t.kind===1?n.police.crime(1,t.x,t.z):(n.police.crime(.4,t.x,t.z),n.addCash(Math.floor(Ut(8,45))))),this.scare(t.x,t.z,14)}update(t){const e=this.game,n=e.city,i=e.police;this.maintainT-=t,this.maintainT<=0&&(this.maintainT=.5,this.maintain());let s=0;for(let a=0;a<this.list.length;a++){const o=this.list[a];if(!o.active)continue;if(s++,o.anim+=0,o.state===3){o.deadT-=t,o.deadT<=0&&(o.active=!1);continue}o.kind===1&&(i.stars>0&&o.state!==4?o.state=4:i.stars===0&&o.state===4&&(o.state=0,o.node=n.nearestPedNode(o.x,o.z),o.prev=-1,o.speed=2,this.pickNext(o)));let c=0,l=0,h=0;switch(o.state){case 0:{const d=o.tx-o.x,f=o.tz-o.z,g=Math.hypot(d,f);g<.5?this.pickNext(o):(c=d/g,l=f/g,h=o.speed);break}case 1:{o.waitT+=t;const d=Math.floor(o.node/4/Lt),f=Math.floor(o.node/4)%Lt,g=o.code===1?0:1;(n.light(d,f,g,e.time)===2||o.waitT>16)&&(o.state=0);break}case 2:{o.panicT-=t,c=o.fx,l=o.fz,h=5.4,o.panicT<=0&&(o.state=0,o.node=n.nearestPedNode(o.x,o.z),o.prev=-1,this.pickNext(o));break}case 4:{const d=i.lastX,f=i.lastZ,g=d-o.x,_=f-o.z,m=Math.hypot(g,_)||1;o.losT-=t,o.losT<=0&&(o.losT=.3,o.los=m<55&&!n.rayBlocked(o.x,o.z,e.px,e.pz),o.los&&i.sighted(e.px,e.pz));const p=i.stars>=2,S=p&&o.los?11:1.2;if(m>S?(c=g/m,l=_/m,h=o.speed):(o.dx=g/m,o.dz=_/m),o.shootT-=t,o.meleeT-=t,p&&o.los&&m<26&&o.shootT<=0){o.shootT=Ut(.7,1.5)*(i.stars>=4?.65:1);const y=Math.atan2(e.px-o.x,e.pz-o.z)+Ut(-.12,.12);e.bullets.fire(1,o.x,o.y+1.1,o.z,Math.sin(y),Math.cos(y),36,7),e.muzzleFlash(o.x+Math.sin(y)*.8,o.y+1.2,o.z+Math.cos(y)*.8,Math.sin(y),Math.cos(y))}m<1.6&&o.meleeT<=0&&e.player.onFoot&&(o.meleeT=.75,e.hurtPlayer(i.stars>=2?4:7));break}}o.moving=h>0,o.moving&&(o.x+=c*h*t,o.z+=l*h*t,o.dx=c,o.dz=l,o.anim+=t*(h>3?9:5));const u=this.probe;if(u.x=o.x,u.z=o.z,u.r=.45,u.y=o.y+.3,n.collide(u),u.hit&&(o.x=u.x,o.z=u.z,o.state===2)){const d=o.fx*u.nx+o.fz*u.nz;o.fx-=u.nx*d,o.fz-=u.nz*d,Math.abs(o.fx)+Math.abs(o.fz)<.2&&(o.fx=u.nx,o.fz=u.nz)}o.y=n.groundY(o.x,o.z),this.vehicleChecks(o,t)}this.count=s}vehicleChecks(t,e){const n=this.game,i=n.vehicles.list;t.checkT-=e;const s=t.checkT<=0&&t.kind===0;s&&(t.checkT=.2);for(let a=0;a<i.length;a++){const o=i[a];if(!o.active)continue;const c=t.x-o.x,l=t.z-o.z,h=o.t.len*.5+6;if(c*c+l*l>h*h)continue;const u=Math.sin(o.yaw),d=Math.cos(o.yaw),f=Math.abs(o.vF),g=c*u+l*d,_=c*d-l*u;if(s&&f>6&&g>-1&&g<5+f*.5&&Math.abs(_)<3){const m=_>=0?1:-1;t.fx=d*m,t.fz=-u*m,t.state=2,t.panicT=2.5}if(f>3.5&&!o.wreck&&Math.abs(g)<o.t.len*.5+.5&&Math.abs(_)<o.t.wid*.5+.55&&Math.abs(o.y-t.y)<1.5){const m=o===n.playerVeh;n.particles.burst(he.Blood,6,t.x,t.y+1,t.z,3,3,.6,.22,.12,11538480),t.hp=0,this.kill(t,m),m&&n.shake(.25);break}}}maintain(){const t=this.game,e=t.city;let n=0;for(let s=0;s<this.list.length;s++){const a=this.list[s];if(!a.active)continue;const o=(a.x-t.px)**2+(a.z-t.pz)**2;a.kind===0&&a.state!==3?(n++,o>140*140&&(a.active=!1)):a.kind===1&&t.police.stars===0&&o>70*70&&(a.active=!1)}const i=Math.round(56*t.density);for(let s=0;s<3&&n<i;s++){const a=Math.floor(Math.random()*e.pedNodeCount);if(!e.pedOk[a])continue;const o=Math.hypot(e.pedX[a]-t.px,e.pedZ[a]-t.pz);o<32||o>120||this.spawnCivilian(a)&&n++}}populate(){const t=this.game,e=t.city;let n=0;for(let i=0;i<400&&n<Math.round(52*t.density);i++){const s=Math.floor(Math.random()*e.pedNodeCount);e.pedOk[s]&&(Math.hypot(e.pedX[s]-t.px,e.pedZ[s]-t.pz)<14||this.spawnCivilian(s)&&n++)}}render(t,e){const n=this.game;for(let i=0;i<this.list.length;i++){const s=this.list[i];if(!s.active)continue;const a=s.kind===1?e.copBase(s.variant%o0):e.humanBase(s.variant);if(s.state===3){t.add(e.frames[a+a0],s.x,s.y+.05,s.z,1,!1);continue}Jc(t,e,a,s.x,s.y,s.z,s.dx,s.dz,s.moving,Math.floor(s.anim)),n.shadows.add(s.x,s.y+.04,s.z,.8,.8,1.9,0)}}}const He=96;class D0{constructor(t){x(this,"mesh");x(this,"x",new Float32Array(He));x(this,"y",new Float32Array(He));x(this,"z",new Float32Array(He));x(this,"dx",new Float32Array(He));x(this,"dz",new Float32Array(He));x(this,"spd",new Float32Array(He));x(this,"life",new Float32Array(He));x(this,"dmg",new Float32Array(He));x(this,"owner",new Uint8Array(He));x(this,"rocket",new Uint8Array(He));x(this,"col");x(this,"tmpM",new ae);x(this,"qy",new Jn);x(this,"ax",new O(0,1,0));x(this,"pos",new O);x(this,"scl",new O);this.game=t;const e=new $i;e.box(-.07,-.07,-.5,.07,.07,.5,16777215,16777215,{emit:1,paint:1}),this.mesh=new wn(e.build(),fr(!1),He),this.col=new Float32Array(He*3),this.mesh.instanceColor=new sn(this.col,3),this.mesh.frustumCulled=!1,this.mesh.count=0,this.mesh.instanceMatrix.setUsage(Xe)}fire(t,e,n,i,s,a,o,c,l=!1){let h=-1;for(let u=0;u<He;u++)if(this.life[u]<=0){h=u;break}h<0||(this.x[h]=e,this.y[h]=n,this.z[h]=i,this.dx[h]=s,this.dz[h]=a,this.spd[h]=o,this.life[h]=l?2.2:1.1,this.dmg[h]=c,this.owner[h]=t,this.rocket[h]=l?1:0)}update(t){const e=this.game;let n=0;for(let i=0;i<He;i++){if(this.life[i]<=0)continue;this.life[i]-=t;const s=Math.max(1,Math.ceil(this.spd[i]*t/.9)),a=t/s;let o=!1;for(let h=0;h<s&&!o;h++)this.x[i]+=this.dx[i]*this.spd[i]*a,this.z[i]+=this.dz[i]*this.spd[i]*a,o=this.hit(i);if(this.rocket[i]&&!o&&(e.particles.spawn(he.Smoke,this.x[i],this.y[i],this.z[i],0,.5,0,.5,.3,.8,9078944),e.particles.spawn(he.Fire,this.x[i],this.y[i],this.z[i],0,0,0,.18,.3,.1,16760896)),o||this.life[i]<=0){this.life[i]=0;continue}this.qy.setFromAxisAngle(this.ax,Math.atan2(this.dx[i],this.dz[i])),this.pos.set(this.x[i],this.y[i],this.z[i]);const c=this.rocket[i]?2.4:1;this.scl.set(this.rocket[i]?2.4:1,this.rocket[i]?2.4:1,c*(this.rocket[i]?1.6:1.5)),this.tmpM.compose(this.pos,this.qy,this.scl),this.tmpM.toArray(this.mesh.instanceMatrix.array,n*16);const l=this.rocket[i]===1;this.col[n*3]=1,this.col[n*3+1]=l||this.owner[i]===1?.6:.95,this.col[n*3+2]=l?.2:this.owner[i]===1?.4:.5,n++}this.mesh.count=n,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}hit(t){const e=this.game,n=this.x[t],i=this.z[t],s=this.y[t],a=this.rocket[t]===1;if(e.city.solidAt(n,i,s+.3))return e.particles.burst(he.Spark,4,n,s,i,3,2,.25,.22,.04,16769162),a&&e.explosion(n-this.dx[t]*.6,i-this.dz[t]*.6,6,!0),!0;if(this.owner[t]===0){const c=e.peds.list;for(let l=0;l<c.length;l++){const h=c[l];if(!h.active||h.state===ps.Dead)continue;const u=h.x-n,d=h.z-i;if(u*u+d*d<.5)return a?e.explosion(n,i,6,!0):e.peds.hurt(h,this.dmg[t],!0,n-this.dx[t],i-this.dz[t]),!0}}else if(e.player.onFoot&&!e.player.dead){const c=e.px-n,l=e.pz-i;if(c*c+l*l<.55)return e.hurtPlayer(this.dmg[t]),!0}const o=e.vehicles.list;for(let c=0;c<o.length;c++){const l=o[c];if(!l.active)continue;const h=n-l.x,u=i-l.z,d=l.t.len*.5+.3;if(h*h+u*u>d*d)continue;const f=Math.sin(l.yaw),g=Math.cos(l.yaw),_=h*f+u*g,m=h*g-u*f;if(Math.abs(_)<l.t.len*.5&&Math.abs(m)<l.t.wid*.5+.1&&s-l.y<1.9){if(l===e.playerVeh&&this.owner[t]===0)continue;return e.particles.burst(he.Spark,3,n,s,i,3,2,.2,.2,.04,16769162),a?e.explosion(n,i,6,!0):(e.vehicles.damage(l,this.dmg[t]*.55,this.owner[t]===0),l===e.playerVeh&&this.owner[t]===1&&e.hurtPlayer(this.dmg[t]*.4),this.owner[t]===0&&l.drv===1&&(l.panic=4)),!0}}return!1}}const Ie=class Ie{constructor(){x(this,"hour",8);x(this,"secPerHour",14);x(this,"night",0);x(this,"elev",1)}update(t){this.hour=(this.hour+t/this.secPerHour)%24,this.apply()}skip(t){this.hour=(this.hour+t)%24,this.apply()}apply(){const t=(this.hour-6)/24*Math.PI*2,e=Math.sin(t);this.elev=e;const n=Xs(-.1,.32,e),i=(1-Xs(.06,.5,e))*Xs(-.25,.04,e);this.night=1-Xs(-.14,.16,e);const s=Ke.uSunCol.value,a=Ke.uShadowCol.value;for(let A=0;A<3;A++){let R=Ie.NIGHT_SUN[A]+(Ie.DAY_SUN[A]-Ie.NIGHT_SUN[A])*n,I=Ie.NIGHT_SHADOW[A]+(Ie.DAY_SHADOW[A]-Ie.NIGHT_SHADOW[A])*n;R+=(Ie.GOLD_SUN[A]-R)*i*.85,I+=(Ie.GOLD_SHADOW[A]-I)*i*.8,A===0?(s.x=R,a.x=I):A===1?(s.y=R,a.y=I):(s.z=R,a.z=I)}Ke.uGlow.value=this.night;const o=(this.hour-6)/12*Math.PI,c=Math.max(.12,e)*.95+.05,l=Math.cos(o),h=-.45,u=Math.hypot(l,h),d=l/u*Math.sqrt(Math.max(.01,1-c*c)),f=h/u*Math.sqrt(Math.max(.01,1-c*c)),g=-.35,_=.78,m=.52,p=n,S=g+(d-g)*p,y=_+(c-_)*p,M=m+(f-m)*p,P=Math.hypot(S,y,M);Ke.uSunDir.value.set(S/P,y/P,M/P),Ke.uShadowAlpha.value=.1+.34*n}shear(t){const e=Ke.uSunDir.value,n=Math.max(.22,e.y);t.x=jt(-e.x/n,-2.6,2.6),t.z=jt(-e.z/n,-2.6,2.6)}clock(){const t=Math.floor(this.hour),e=Math.floor((this.hour-t)*60);return`${t.toString().padStart(2,"0")}:${e.toString().padStart(2,"0")}`}};x(Ie,"DAY_SUN",[1.08,1.04,.9]),x(Ie,"DAY_SHADOW",[.5,.45,.8]),x(Ie,"GOLD_SUN",[1.26,.72,.6]),x(Ie,"GOLD_SHADOW",[.55,.34,.7]),x(Ie,"NIGHT_SUN",[.3,.36,.64]),x(Ie,"NIGHT_SHADOW",[.15,.12,.32]);let Ba=Ie;const js=[16767050,5236991,16732013,16732072],$s=["PIZZA RUSH","BIG AIR","TAKEDOWN","PAY N SPRAY"];class U0{constructor(t){x(this,"markers",[]);x(this,"active",-1);x(this,"timer",0);x(this,"destX",0);x(this,"destZ",0);x(this,"target",null);x(this,"sprayT",0);x(this,"reward",0);this.game=t;const e=t.city,n=e.corner(1,2,1,1),i=e.corner(2,5,-1,1),s=e.corner(5,3,1,-1);this.markers.push({x:n.x,z:n.z,kind:0,color:js[0],cooldown:0,label:$s[0]},{x:i.x,z:i.z,kind:1,color:js[1],cooldown:0,label:$s[1]},{x:s.x,z:s.z,kind:2,color:js[2],cooldown:0,label:$s[2]},{x:e.spray.x,z:e.spray.z,kind:3,color:js[3],cooldown:0,label:$s[3]})}reset(){this.active=-1,this.target=null}start(t){const e=this.game;if(t===1&&e.player.onFoot){e.toast("GET A CAR FIRST"),this.markers[1].cooldown=2;return}if(this.active=t,t===0){const n=this.markers[0],i=[e.city.corner(6,5,1,1),e.city.corner(1,6,-1,1),e.city.corner(6,1,1,-1),e.city.corner(4,0,1,1)];let s=i[0],a=0;for(const o of i){const c=Math.hypot(o.x-n.x,o.z-n.z);c>a&&(a=c,s=o)}this.destX=s.x,this.destZ=s.z,this.timer=a/8.5+28,this.reward=400,e.toast("DELIVER THE PIZZA!"),e.say("Brian","Hot pizza, cold customers. Floor it before it gets soggy.")}else if(t===1)this.timer=110,this.reward=650,e.toast("JUMP THE GAP!"),e.say("Brian","Ramp is out past the keys. Hit it fast and stick the landing.");else if(t===2){const n=e.vehicles.spawnTraffic(55,150,!1,_e.Sport);if(!n){this.active=-1,this.markers[2].cooldown=3,e.toast("NO TARGET FOUND");return}n.isTarget=!0,n.cr=1,n.cg=.1,n.cb=.45,n.hp=n.maxHp=150,n.cruise=25,this.target=n,this.timer=90,this.reward=800,e.toast("DESTROY THE PINK SPORTS CAR!"),e.say("Brian","Pink sports car. Owes me money. Make it a wreck.")}}end(t){const e=this.game,n=this.active;if(t){const i=n===0?Math.floor(this.timer*6):0;e.addCash(this.reward+i),e.toast(`MISSION PASSED  +$${this.reward+i}`),e.player.refillAmmo()}else e.toast("MISSION FAILED");n>=0&&(this.markers[n].cooldown=t?25:8),this.target&&(this.target.isTarget=!1),this.target=null,this.active=-1}onLanded(t){if(this.active!==1||t!==this.game.playerVeh)return;const e=this.game.city.stunt;t.lastAir>.4&&t.x>e.landX0&&t.x<e.landX1&&t.z>e.landZ0&&t.z<e.landZ1&&(this.reward=650+Math.floor(t.lastAir*400),this.end(!0))}update(t){const e=this.game;for(let s=0;s<this.markers.length;s++)this.markers[s].cooldown>0&&(this.markers[s].cooldown-=t);const n=e.px,i=e.pz;if(this.active<0){for(let s=0;s<this.markers.length;s++){const a=this.markers[s];if(a.cooldown>0)continue;const o=Math.hypot(a.x-n,a.z-i);if(a.kind===3)if(o<4.5&&!e.player.onFoot&&e.playerVeh){if(this.sprayT+=t,this.sprayT>1.3)if(this.sprayT=0,e.cash<80)e.toast("NEED $80 FOR A RESPRAY"),a.cooldown=4;else{e.addCash(-80);const c=e.playerVeh,l=[14173498,3832536,15263984,2763320,3123306,14725168,9063120],h=l[Math.floor(Math.random()*l.length)];c.cr=(h>>16&255)/255,c.cg=(h>>8&255)/255,c.cb=(h&255)/255,c.hp=c.maxHp,c.burning=!1,e.police.reset(),e.toast("FRESH PAINT - HEAT CLEARED"),a.cooldown=8}}else this.sprayT=0;else o<3.4&&this.start(a.kind)}return}if(this.timer-=t,this.timer<=0){this.end(!1);return}if(this.active===0)Math.hypot(this.destX-n,this.destZ-i)<4.2&&this.end(!0);else if(this.active===2){const s=this.target;!s||!s.active?this.end(!1):s.wreck?(e.police.crime(.5,s.x,s.z),this.end(!0)):Math.hypot(s.x-n,s.z-i)>230&&this.end(!1)}}objectiveText(){if(this.active<0)return"";const t=Math.max(0,Math.ceil(this.timer));switch(this.active){case 0:return`<em>PIZZA RUSH</em> deliver to the green beacon · ${t}s`;case 1:return`<em>BIG AIR</em> hit the ramp fast and land on the far pad · ${t}s`;default:return`<em>TAKEDOWN</em> wreck the pink sports car · ${t}s`}}fillBeams(t){const e=this.game;for(let n=0;n<this.markers.length;n++){const i=this.markers[n];i.cooldown>0||this.active>=0&&i.kind!==3||(e.beams.add(i.x,.3,i.z,1.6+Math.sin(t*4)*.15,15,i.color),e.glow.add(i.x,.32,i.z,5,5,0,(i.color>>16&255)/700,(i.color>>8&255)/700,(i.color&255)/700))}if(this.active===0&&e.beams.add(this.destX,.3,this.destZ,1.8,17,8257434),this.active===1){const n=e.city.stunt;e.beams.add(n.launchX,.3,n.launchZ,1.6,12,5236991),e.beams.add((n.landX0+n.landX1)/2,.3,(n.landZ0+n.landZ1)/2,1.8,15,8257434)}this.active===2&&this.target&&this.target.active&&e.beams.add(this.target.x,this.target.y,this.target.z,1.2,14,16732013)}}const I0=[0,1,2,3,4,6],N0=[0,1,2,3,4,6];class F0{constructor(t){x(this,"heat",0);x(this,"stars",0);x(this,"lastX",0);x(this,"lastZ",0);x(this,"hiddenT",0);x(this,"searching",!1);x(this,"spawnT",0);x(this,"sightT",0);x(this,"sightedFlag",!1);this.game=t}reset(){this.heat=0,this.stars=0,this.hiddenT=0,this.searching=!1;for(const t of this.game.peds.list)t.active&&t.kind===1&&(t.active=!1);for(const t of this.game.vehicles.list)t.active&&t.drv===Gt.Police&&(t.drv=Gt.Ai)}crime(t,e,n){const i=this.game,s=this.stars;this.heat=jt(this.heat+t,0,5),this.stars=this.heat<=.001?0:Math.min(5,Math.ceil(this.heat-.001)),this.lastX=i.px,this.lastZ=i.pz,this.hiddenT=0,this.stars>s&&i.toast(this.stars===1?"WANTED!":`WANTED LEVEL ${this.stars}`)}sighted(t,e){this.lastX=t,this.lastZ=e,this.hiddenT=0,this.sightedFlag=!0}deploy(t){const e=Math.sin(t.yaw),n=Math.cos(t.yaw),i=this.stars>=3?2:1;for(let s=0;s<i;s++)this.game.peds.spawnCop(t.x+n*2.2*(s?-1:1),t.z-e*2.2*(s?-1:1))}update(t){const e=this.game;if(this.stars===0){this.searching=!1,this.sightedFlag=!1;return}if(this.sightT-=t,this.sightT<=0){this.sightT=.3;const n=e.vehicles.list;for(let i=0;i<n.length;i++){const s=n[i];if(!s.active||s.drv!==Gt.Police||s.wreck)continue;Math.hypot(s.x-e.px,s.z-e.pz)<50&&!e.city.rayBlocked(s.x,s.z,e.px,e.pz)&&this.sighted(e.px,e.pz)}}if(this.sightedFlag)this.sightedFlag=!1,this.hiddenT=0,this.searching=!1;else if(this.hiddenT+=t,this.searching=this.hiddenT>1.5,this.hiddenT>5){if(this.heat-=t*.1,this.heat<=0){this.heat=0,this.stars=0,this.searching=!1,e.toast("WANTED LEVEL LOST");for(const n of e.vehicles.list)n.active&&n.drv===Gt.Police&&(n.drv=Gt.Ai);return}this.stars=Math.min(5,Math.ceil(this.heat-.001))}if(this.spawnT-=t,this.spawnT<=0){this.spawnT=1.8;let n=0;for(const s of e.vehicles.list)s.active&&s.drv===Gt.Police&&!s.wreck&&n++;if(n<I0[this.stars]){const s=e.vehicles.spawnTraffic(65,130,!0);s&&(s.cruise=20)}let i=0;for(const s of e.peds.list)s.active&&s.kind===1&&s.state!==3&&i++;if(e.player.onFoot&&i<N0[this.stars]&&this.stars>=1){const s=e.city;for(let a=0;a<8;a++){const o=Math.floor(Ut(0,s.pedNodeCount));if(!s.pedOk[o])continue;const c=Math.hypot(s.pedX[o]-e.px,s.pedZ[o]-e.pz);if(!(c<36||c>80)){e.peds.spawnCop(s.pedX[o],s.pedZ[o]);break}}}}if(this.stars>=3){const n=e.vehicles.list;for(let i=0;i<n.length;i++){const s=n[i];if(!s.active||s.drv!==Gt.Police||s.wreck||(s.flip-=t,s.flip>0))continue;const a=Math.hypot(s.x-e.px,s.z-e.pz);if(a<24&&a>4&&!e.city.rayBlocked(s.x,s.z,e.px,e.pz)){s.flip=Ut(.8,1.6);const o=Math.atan2(e.px-s.x,e.pz-s.z)+Ut(-.14,.14);e.bullets.fire(1,s.x,s.y+1.1,s.z,Math.sin(o),Math.cos(o),36,6),e.muzzleFlash(s.x+Math.sin(o)*1.5,s.y+1.2,s.z+Math.cos(o)*1.5,Math.sin(o),Math.cos(o))}}}}}const De=96,Bi=[1,-1,0,0],ki=[0,0,1,-1],fc=[14173498,3832536,15263984,2763320,3123306,14725168,9063120,14711338,8030880,14174874];function O0(r){return(r>>16&255)/255}function z0(r){return(r>>8&255)/255}function B0(r){return(r&255)/255}class k0{constructor(t){x(this,"list",[]);x(this,"group",new us);x(this,"bodies",[]);x(this,"bodyCount",[]);x(this,"wheels");x(this,"probe",new Ja);x(this,"maintainT",0);x(this,"e",new xn);x(this,"q",new Jn);x(this,"qw",new Jn);x(this,"ew",new xn);x(this,"pos",new O);x(this,"scl",new O(1,1,1));x(this,"one",new O(1,1,1));x(this,"mB",new ae);x(this,"mL",new ae);x(this,"mW",new ae);x(this,"edge",{fi:0,fj:0,ti:0,tj:0});this.game=t;for(let n=0;n<De;n++){const i=new ym;i.id=n,this.list.push(i)}const e=fr(!1);for(let n=0;n<fs.length;n++){const i=new wn(Mm(n),e,De);i.instanceColor=new sn(new Float32Array(De*3),3),i.instanceMatrix.setUsage(Xe),i.instanceColor.setUsage(Xe),i.frustumCulled=!1,i.count=0,this.bodies.push(i),this.bodyCount.push(0),this.group.add(i)}this.wheels=new wn(Sm(),e,De*4),this.wheels.instanceColor=new sn(new Float32Array(De*4*3).fill(1),3),this.wheels.instanceMatrix.setUsage(Xe),this.wheels.frustumCulled=!1,this.wheels.count=0,this.group.add(this.wheels)}free(){for(let i=0;i<De;i++)if(!this.list[i].active)return this.list[i];const t=this.game;let e=null,n=70*70;for(let i=0;i<De;i++){const s=this.list[i];if(s===t.playerVeh||s.isTarget)continue;const a=(s.x-t.px)**2+(s.z-t.pz)**2;a>n&&(n=a,e=s)}return e}spawn(t,e,n,i,s=-1){const a=this.free();if(!a)return null;a.reset(t,e,n,i,this.game.city.groundY(e,n));const o=s>=0?s:fc[Math.floor(Math.random()*fc.length)];return a.cr=O0(o),a.cg=z0(o),a.cb=B0(o),t===_e.Bus&&(a.cr=.96,a.cg=.96,a.cb=.98),t===_e.Garbage&&(a.cr=1,a.cg=1,a.cb=1),t===_e.Taxi&&(a.cr=1,a.cg=.82,a.cb=.15),t===_e.Police&&(a.cr=1,a.cg=1,a.cb=1),a}placeOnLane(t,e,n,i,s,a){const o=Math.sign(i-e),c=Math.sign(s-n);t.fi=e,t.fj=n,t.ti=i,t.tj=s,t.hasNext=!1,t.x=e*it+o*a-c*In,t.z=n*it+c*a+o*In,t.yaw=Math.atan2(o,c),t.y=this.game.city.groundY(t.x,t.z),t.vx=Math.sin(t.yaw)*8,t.vz=Math.cos(t.yaw)*8}randomEdge(t){const e=Math.random()<.5,n=Math.floor(Math.random()*Lt),i=Math.floor(Math.random()*(Lt-1)),s=Math.random()<.5?1:-1,a=s>0?i:i+1,o=s>0?i+1:i;e?(t.fi=a,t.fj=n,t.ti=o,t.tj=n):(t.fi=n,t.fj=a,t.ti=n,t.tj=o)}spawnTraffic(t,e,n=!1,i=-1){const s=this.game;for(let a=0;a<28;a++){this.randomEdge(this.edge);const o=this.edge,c=14+Math.random()*(it-30),l=Math.sign(o.ti-o.fi),h=Math.sign(o.tj-o.fj),u=o.fi*it+l*c-h*In,d=o.fj*it+h*c+l*In,f=Math.hypot(u-s.px,d-s.pz);if(f<t||f>e||this.crowded(u,d,7))continue;const g=Math.random(),_=i>=0?i:n?_e.Police:g<.36?_e.Sedan:g<.5?_e.Sport:g<.6?_e.Van:g<.74?_e.Taxi:g<.86?_e.Pickup:g<.94?_e.Bus:_e.Garbage,m=this.spawn(_,u,d,0);return m?(this.placeOnLane(m,o.fi,o.fj,o.ti,o.tj,c),m.drv=n?Gt.Police:Gt.Ai,m.cruise=10+Math.random()*6,m):null}return null}crowded(t,e,n){const i=n*n;for(let s=0;s<De;s++){const a=this.list[s];if(a.active&&(a.x-t)**2+(a.z-e)**2<i)return!0}return!1}nearest(t,e,n){let i=null,s=n*n;for(let a=0;a<De;a++){const o=this.list[a];if(!o.active)continue;const c=(o.x-t)**2+(o.z-e)**2;c<s&&(s=c,i=o)}return i}populate(){const t=this.game,e=t.city;let n=0;for(const s of e.parkSpots){if(n>=Math.round(46*t.density))break;if(Math.hypot(s.x-e.startCar.x,s.z-e.startCar.z)<11)continue;const a=Math.random(),o=this.spawn(a<.4?_e.Sedan:a<.55?_e.Sport:a<.68?_e.Van:a<.78?_e.Taxi:_e.Pickup,s.x,s.z,s.yaw+(Math.random()<.04?Math.PI:0));o&&(o.parked=!0,n++)}for(const s of e.lotSpots){if(Math.random()<.55)continue;const a=this.spawn(Math.random()<.6?_e.Sedan:_e.Sport,s.x,s.z,s.yaw);a&&(a.parked=!0)}const i=e.startCar;this.spawn(_e.Sport,i.x,i.z,i.yaw,14725168);for(let s=0,a=Math.round(26*t.density);s<a;s++)this.spawnTraffic(35,400)}update(t){const e=this.game;this.maintainT-=t,this.maintainT<=0&&(this.maintainT=.6,this.maintain());for(let n=0;n<De;n++){const i=this.list[n];if(i.active){switch(i.hitCool-=t,i.drv){case Gt.Ai:this.aiTraffic(i,t);break;case Gt.Police:this.aiPolice(i,t);break;case Gt.None:i.throttle=0,i.brake=0,i.steer=0;break}i.drive(t),this.vertical(i,t),this.collideStatic(i),this.wheelFx(i,t),(i.burning||i.hp<i.maxHp*.6)&&this.emitSmoke(i,t),i.burning&&!i.wreck&&(i.burnT-=t,i.hp-=4*t,(i.burnT<=0||i.hp<=0)&&this.explode(i)),i.wreck&&(i.wreckT+=t,i.wreckT>18&&(i.burning=!1))}}for(let n=0;n<De;n++){const i=this.list[n];if(i.active)for(let s=n+1;s<De;s++){const a=this.list[s];if(!a.active)continue;const o=a.x-i.x,c=a.z-i.z,l=(i.t.len+a.t.len)*.5+.6;o*o+c*c>l*l||Math.abs(i.y-a.y)>1.6||this.collidePair(i,a)}}for(let n=0;n<De;n++){const i=this.list[n];if(!i.active||i===e.playerVeh)continue;const s=(i.x-e.px)**2+(i.z-e.pz)**2;i.isTarget||(s>190*190||i.wreck&&s>110*110||i.drv===Gt.Ai&&s>150*150)&&(i.active=!1)}}wheelFx(t,e){const n=this.game,i=t.x-n.px,s=t.z-n.pz;if(i*i+s*s>1600||t.wreck)return;const a=t.t,o=Math.sin(t.yaw),c=Math.cos(t.yaw),l=Math.abs(t.vF);if(t.grounded&&l>3.5&&(t.slip>2.6||t.handbrake&&l>5||t.brake>.7&&t.vF>10)){t===n.playerVeh&&(n.skid=Math.min(1,.4+t.slip*.12));const u=t.x-o*a.wheelZ,d=t.z-c*a.wheelZ,f=(u-t.skidX)**2+(d-t.skidZ)**2;if(f>.4){if(f<9){const _=Math.sqrt(f)+.25,m=Math.atan2(t.vx,t.vz);for(let p=-1;p<=1;p+=2){const S=u+c*a.wheelX*p,y=d-o*a.wheelX*p;n.skids.add((S+(t.skidX+c*a.wheelX*p))*.5,t.y+.07,(y+(t.skidZ-o*a.wheelX*p))*.5,.3,_,m)}}t.skidX=u,t.skidZ=d}t.fxT-=e,t.fxT<=0&&(t.fxT=.06,n.particles.spawn(he.Smoke,t.x-o*a.wheelZ+Ut(-.5,.5),t.y+.25,t.z-c*a.wheelZ+Ut(-.5,.5),Ut(-.4,.4),Ut(.5,1.2),Ut(-.4,.4),.55,.3,.95,13618656))}else t.skidX=t.x-o*a.wheelZ,t.skidZ=t.z-c*a.wheelZ,t.drv!==Gt.None&&t.throttle>.4&&t.grounded&&l<a.maxSpeed*.9&&(t.fxT-=e,t.fxT<=0&&(t.fxT=.16,n.particles.spawn(he.Smoke,t.x-o*(a.len*.5+.1)+c*.5,t.y+.35,t.z-c*(a.len*.5+.1)-o*.5,-o*.8+Ut(-.2,.2),Ut(.4,.8),-c*.8+Ut(-.2,.2),.45,.18,.5,10197421)))}maintain(){const t=this.game;let e=0;for(let i=0;i<De;i++){const s=this.list[i];s.active&&s.drv===Gt.Ai&&!s.wreck&&e++}const n=Math.round(26*t.density);if(e<n){const i=t.police.stars===0&&Math.random()<.07,s=this.spawnTraffic(55,140,i);s&&i&&(s.drv=Gt.Ai)}}vertical(t,e){const n=this.game.city,i=n.groundY(t.x,t.z);if(t.grounded){const l=i-t.y;l<-.55?(t.grounded=!1,t.vy=jt(t.lastVy,-6,14)):(t.lastVy=jt(t.lastVy*.5+l/Math.max(e,.004)*.5,-15,14),t.y=i)}if(!t.grounded&&(t.vy-=24*e,t.y+=t.vy*e,t.airTime+=e,t.y<=i)){const l=-t.vy;t.y=i,t.vy=0,t.grounded=!0,t.lastAir=t.airTime,t.airTime=0,l>12&&!t.wreck&&(this.damage(t,(l-12)*3,!1),this.game.particles.burst(he.Spark,6,t.x,t.y+.3,t.z,5,4,.35,.22,.05,16769162),t===this.game.playerVeh&&this.game.shake(.5)),this.game.onVehicleLanded(t)}const s=Math.sin(t.yaw),a=Math.cos(t.yaw);let o;if(t.grounded){const l=n.groundY(t.x+s*1.6,t.z+a*1.6),h=n.groundY(t.x-s*1.6,t.z-a*1.6);o=jt(Math.atan2(l-h,3.2),-.5,.5),Math.abs(l-h)<.4&&(o=0)}else o=jt(Math.atan2(t.vy,Math.max(3,Math.abs(t.vF)))*.9,-.5,.5);t.pitch+=(o-t.pitch)*Math.min(1,e*9);const c=t.grounded?jt(-t.steer*t.vF*.0045,-.12,.12):0;t.roll+=(c-t.roll)*Math.min(1,e*6)}collideStatic(t){const e=this.game.city,n=this.probe,i=Math.sin(t.yaw),s=Math.cos(t.yaw),a=t.t.len;for(let o=-1;o<=1;o++){const c=o*a*.32,l=t.x+i*c,h=t.z+s*c;if(n.x=l,n.z=h,n.y=t.y,n.r=t.t.wid*.5+.05,e.collide(n),!n.hit)continue;t.x+=n.x-l,t.z+=n.z-h;const u=t.vx*n.nx+t.vz*n.nz;if(u<0){const d=-u;t.vx-=1.2*u*n.nx,t.vz-=1.2*u*n.nz,d>5&&t.hitCool<=0&&(t.hitCool=.3,this.damage(t,(d-5)*1.5,!1),this.game.particles.burst(he.Spark,5,l,t.y+.7,h,4,3,.3,.2,.04,16769162),t===this.game.playerVeh&&(this.game.shake(Math.min(1,d/16)),d>9&&this.game.hitStop(.035+Math.min(.07,d*.003))),t.drv===Gt.Ai&&d>6&&(t.panic=3))}}}collidePair(t,e){const n=Math.sin(t.yaw),i=Math.cos(t.yaw),s=Math.sin(e.yaw),a=Math.cos(e.yaw),o=t.t.len*.27,c=e.t.len*.27,l=t.t.wid*.5+.1,h=e.t.wid*.5+.1,u=t.t.mass*(t.drv===Gt.None&&!t.wreck?1.3:1),d=e.t.mass*(e.drv===Gt.None&&!e.wreck?1.3:1);for(let f=-1;f<=1;f+=2)for(let g=-1;g<=1;g+=2){const _=t.x+n*o*f,m=t.z+i*o*f,p=e.x+s*c*g,S=e.z+a*c*g;let y=_-p,M=m-S;const P=l+h,A=y*y+M*M;if(A>=P*P)continue;let R=Math.sqrt(A);R<1e-4&&(y=1,M=0,R=1e-4);const I=y/R,T=M/R,E=P-R,C=1/u,V=1/d,F=C+V;t.x+=I*E*(C/F),t.z+=T*E*(C/F),e.x-=I*E*(V/F),e.z-=T*E*(V/F);const Y=(t.vx-e.vx)*I+(t.vz-e.vz)*T;if(Y<0){const Z=-1.25*Y/F;t.vx+=I*Z*C,t.vz+=T*Z*C,e.vx-=I*Z*V,e.vz-=T*Z*V;const X=-Y;if(X>4&&t.hitCool<=0&&e.hitCool<=0){t.hitCool=.3,e.hitCool=.3;const Q=t===this.game.playerVeh||e===this.game.playerVeh;if(this.damage(t,(X-4)*1.4*(d/u),e===this.game.playerVeh),this.damage(e,(X-4)*1.4*(u/d),t===this.game.playerVeh),this.game.particles.burst(he.Spark,6,(_+p)/2,t.y+.8,(m+S)/2,5,4,.3,.22,.04,16769162),Q){this.game.shake(Math.min(1,X/14)),X>9&&this.game.hitStop(.04+Math.min(.07,X*.003));const W=t===this.game.playerVeh?e:t;W.drv===Gt.Police&&X>5&&this.game.police.crime(.3,W.x,W.z)}t.drv===Gt.Ai&&(t.panic=3),e.drv===Gt.Ai&&(e.panic=3)}}}}damage(t,e,n){t.wreck||e<=0||(t.hp-=e,n&&(t.lastHitPlayer=this.game.time),!t.burning&&t.hp<t.maxHp*.25&&(t.burning=!0,t.burnT=4.5+Math.random()*2.5),t.hp<=0&&this.explode(t))}explode(t){t.wreck||(t.wreck=!0,t.hp=0,t.burning=!0,t.vy=7,t.grounded=!1,t.vx*=.6,t.vz*=.6,t.drv===Gt.Player&&this.game.ejectPlayer(t,30),t.drv=Gt.None,this.game.explosion(t.x,t.z,7.5,t.lastHitPlayer>this.game.time-12))}emitSmoke(t,e){if(t.smokeT-=e,t.smokeT>0)return;const n=t.hp/t.maxHp,i=this.game.particles,s=Math.sin(t.yaw),a=Math.cos(t.yaw),o=t.x+s*t.t.len*.3,c=t.z+a*t.t.len*.3;if(t.burning&&(!t.wreck||t.wreckT<18))t.smokeT=.05,i.spawn(he.Fire,o+Ut(-.4,.4),t.y+t.t.smokeY,c+Ut(-.4,.4),Ut(-.6,.6),Ut(1,2.4),Ut(-.6,.6),.55,.4,1.1,16760896),i.spawn(he.Smoke,o+Ut(-.3,.3),t.y+t.t.smokeY+.5,c+Ut(-.3,.3),Ut(-.5,.5),Ut(1.5,2.8),Ut(-.5,.5),1.5,.5,1.9,2763316);else if(n<.6){t.smokeT=n<.4?.1:.2;const l=n<.4?3816006:10131626;i.spawn(he.Smoke,o,t.y+t.t.smokeY,c,Ut(-.3,.3),Ut(1.2,2),Ut(-.3,.3),1.2,.35,1.3,l)}}chooseNext(t,e,n,i){const s=t.ti-t.fi,a=t.tj-t.fj;let o=-1,c=-1;if(i){const l=e-t.ti,h=n-t.tj;for(let u=0;u<2;u++){let d,f;if(u===0){if(l===0)continue;d=t.ti+Math.sign(l),f=t.tj}else{if(h===0)continue;d=t.ti,f=t.tj+Math.sign(h)}d===t.fi&&f===t.fj||(o<0||d-t.ti===s&&f-t.tj===a)&&(o=d,c=f)}}if(o<0){let l=0;for(let h=0;h<4;h++){const u=t.ti+Bi[h],d=t.tj+ki[h];u<0||d<0||u>=Lt||d>=Lt||u===t.fi&&d===t.fj||(l+=Bi[h]===s&&ki[h]===a?5:2)}if(l===0)o=t.fi,c=t.fj;else{let h=Math.random()*l;for(let u=0;u<4;u++){const d=t.ti+Bi[u],f=t.tj+ki[u];if(!(d<0||f<0||d>=Lt||f>=Lt||d===t.fi&&f===t.fj)&&(h-=Bi[u]===s&&ki[u]===a?5:2,o=d,c=f,h<=0))break}}}t.ni=o,t.nj=c,t.hasNext=!0}snap(t,e,n,i){const s=jt(Math.round(t.x/it),0,Lt-1),a=jt(Math.round(t.z/it),0,Lt-1);let o=1e9,c=s,l=a;const h=Math.sin(t.yaw),u=Math.cos(t.yaw);for(let d=0;d<4;d++){const f=s+Bi[d],g=a+ki[d];if(f<0||g<0||f>=Lt||g>=Lt)continue;let _=-(Bi[d]*h+ki[d]*u)*20;i&&(_+=Math.abs(f-e)+Math.abs(g-n)),_<o&&(o=_,c=f,l=g)}t.fi=s,t.fj=a,t.ti=c,t.tj=l,t.hasNext=!1}followLimit(t,e,n,i,s){const a=this.game,o=n,c=-e;for(let h=0;h<De;h++){const u=this.list[h];if(!u.active||u===t)continue;const d=u.x-t.x,f=u.z-t.z,g=d*e+f*n;if(g<.5||g>18||Math.abs(d*o+f*c)>1.7)continue;const m=g-(t.t.len+u.t.len)*.5,p=Math.max(0,m-2.2)*1.5+Math.max(0,u.vF*.9);p<i&&(i=p)}const l=a.peds.list;for(let h=0;h<l.length;h++){const u=l[h];if(!u.active||u.state===3)continue;const d=u.x-t.x,f=u.z-t.z,g=d*e+f*n;if(g<.5||g>13||Math.abs(d*o+f*c)>1.6)continue;const m=Math.max(0,g-3.2)*1.4;m<i&&!s&&(i=m)}if(a.player.onFoot&&!s){const h=a.px-t.x,u=a.pz-t.z,d=h*e+u*n;d>.5&&d<13&&Math.abs(h*o+u*c)<1.6&&(i=Math.min(i,Math.max(0,d-3.2)*1.4))}return i}aiTraffic(t,e){if(t.wreck){t.throttle=0,t.brake=0;return}if(t.revT>0){t.revT-=e,t.throttle=-.8,t.brake=0,t.steer=.5;return}t.panic>0&&(t.panic-=e);for(let n=0;n<2;n++){const i=t.fi*it,s=t.fj*it,a=Math.sign(t.ti-t.fi),o=Math.sign(t.tj-t.fj);if(a===0&&o===0){this.snap(t,0,0,!1);continue}const c=t.ti*it,l=t.tj*it,h=(t.x-i)*a+(t.z-s)*o,u=it-h,d=(t.x-i)*-o+(t.z-s)*a-In;if(Math.abs(d)>9&&t.grounded){this.snap(t,0,0,!1);continue}if(!t.hasNext&&u<30&&this.chooseNext(t,0,0,!1),u<3&&t.hasNext){t.fi=t.ti,t.fj=t.tj,t.ti=t.ni,t.tj=t.nj,t.hasNext=!1;continue}this.pursue(t,e,i,s,c,l,a,o,h,u,t.panic>0);return}}pursue(t,e,n,i,s,a,o,c,l,h,u){const d=jt(3.8+t.vF*.32,4.5,11);let f,g,_=!1;if(t.hasNext&&h<d+2){const y=Math.sign(t.ni-t.ti),M=Math.sign(t.nj-t.tj);_=y!==o||M!==c;const P=Math.max(3,d-h);f=s+y*P-M*In,g=a+M*P+y*In}else f=n+o*(l+d)-c*In,g=i+c*(l+d)+o*In;const m=Math.atan2(f-t.x,g-t.z),p=lc(m-t.yaw);t.steer=jt(p*2.2,-1,1);let S=t.cruise*(u?1.35:1);if(t.isTarget&&(S=t.t.maxSpeed*.82),t.hasNext&&h<26&&_&&(S=Math.min(S,7.5)),S=Math.min(S,12-Math.abs(p)*7+4),S<3.5&&(S=3.5),!u&&!t.isTarget&&h>9.5&&h<34){const y=o!==0?0:1,M=this.game.city.light(t.ti,t.tj,y,this.game.time);if(M===2||M===1&&h>17){const P=Math.sqrt(Math.max(0,16*(h-12.2)));S=Math.min(S,P)}}S=this.followLimit(t,Math.sin(t.yaw),Math.cos(t.yaw),S,!1),this.applySpeed(t,S,e)}applySpeed(t,e,n){const i=e-t.vF;i>0?(t.throttle=jt(i*.7,0,1),t.brake=0):(t.throttle=0,t.brake=jt(-i*.35,0,1)),e>2&&Math.abs(t.vF)<.4&&t.grounded?(t.stuckT+=n,t.stuckT>4.5&&(t.stuckT=0,t.revT=1.3)):t.stuckT=Math.max(0,t.stuckT-n)}aiPolice(t,e){const n=this.game,i=n.police;if(t.wreck){t.throttle=0,t.brake=0;return}if(t.revT>0){t.revT-=e,t.throttle=-.9,t.brake=0,t.steer=-.6;return}if(i.stars===0){t.drv=Gt.Ai,t.cruise=11,this.snap(t,0,0,!1);return}const s=i.lastX,a=i.lastZ,o=Math.hypot(s-t.x,a-t.z),c=!n.city.rayBlocked(t.x,t.z,s,a);if(n.player.onFoot&&o<15&&c){t.throttle=0,t.brake=1,t.steer=0,!t.deployed&&Math.abs(t.vF)<2&&(t.deployed=!0,n.police.deploy(t));return}if(c&&o<36){const u=n.player.onFoot?0:.25,d=s+n.pvx*u,f=a+n.pvz*u,g=Math.atan2(d-t.x,f-t.z),_=lc(g-t.yaw);t.steer=jt(_*2.6,-1,1);let m=Math.min(t.t.maxSpeed*.95,7+o*1.1);Math.abs(_)>.9&&(m=Math.min(m,9)),m=this.followLimit(t,Math.sin(t.yaw),Math.cos(t.yaw),m,!0),this.applySpeed(t,Math.max(m,o<4?0:5),e),t.fi=jt(Math.round(t.x/it),0,Lt-1),t.fj=jt(Math.round(t.z/it),0,Lt-1),t.hasNext=!1,t.seen=!0;return}const l=jt(Math.round(s/it),0,Lt-1),h=jt(Math.round(a/it),0,Lt-1);for(let u=0;u<2;u++){const d=t.fi*it,f=t.fj*it,g=Math.sign(t.ti-t.fi),_=Math.sign(t.tj-t.fj);if(g===0&&_===0){this.snap(t,l,h,!0);continue}const m=t.ti*it,p=t.tj*it,S=(t.x-d)*g+(t.z-f)*_,y=it-S,M=(t.x-d)*-_+(t.z-f)*g;if(Math.abs(M)>9||S<-10||S>it+10){this.snap(t,l,h,!0);continue}if(!t.hasNext&&y<30&&this.chooseNext(t,l,h,!0),y<3&&t.hasNext){t.fi=t.ti,t.fj=t.tj,t.ti=t.ni,t.tj=t.nj,t.hasNext=!1;continue}const P=t.cruise;t.cruise=Math.min(t.t.maxSpeed*.8,22),this.pursue(t,e,d,f,m,p,g,_,S,y,!0),t.cruise=P;return}}render(){const t=this.game;for(let i=0;i<this.bodies.length;i++)this.bodyCount[i]=0;let e=0;const n=this.wheels.instanceMatrix.array;for(let i=0;i<De;i++){const s=this.list[i];if(!s.active)continue;const a=this.bodies[s.type],o=this.bodyCount[s.type]++,c=s.t;this.e.set(-s.pitch,s.yaw,s.roll,"YXZ"),this.q.setFromEuler(this.e),this.pos.set(s.x,s.y,s.z),this.scl.set(1,s.wreck?.82:1,1),this.mB.compose(this.pos,this.q,this.scl),this.mB.toArray(a.instanceMatrix.array,o*16);const l=s.wreck?1:1-s.hp/s.maxHp,h=Math.min(1,l*.7+(s.wreck?.3:0)),u=a.instanceColor.array;u[o*3]=s.cr+(.1-s.cr)*h,u[o*3+1]=s.cg+(.09-s.cg)*h,u[o*3+2]=s.cb+(.12-s.cb)*h;for(let d=0;d<4;d++){const f=d&1?1:-1,g=d&2?-1:1;this.pos.set(f*c.wheelX,.38,g*c.wheelZ),this.ew.set(s.wheelSpin,g>0?s.wheelSteer:0,0,"YXZ"),this.qw.setFromEuler(this.ew),this.mL.compose(this.pos,this.qw,this.one),this.mW.multiplyMatrices(this.mB,this.mL),this.mW.toArray(n,e*16),e++}if(t.shadows.add(s.x,s.y+.04,s.z,c.wid*.95,c.len*.95,1.4,s.yaw),t.dayNight.night>.35&&!s.wreck&&s.drv!==Gt.None&&t.lightBudget>0&&(s.x-t.px)**2+(s.z-t.pz)**2<2e3){t.lightBudget--;const f=Math.sin(s.yaw),g=Math.cos(s.yaw);t.glow.add(s.x+f*5.6,s.y+.35,s.z+g*5.8,4.2,10,s.yaw,.8,.76,.5)}}for(let i=0;i<this.bodies.length;i++){const s=this.bodies[i];s.count=this.bodyCount[i],s.instanceMatrix.needsUpdate=!0,s.instanceColor.needsUpdate=!0}this.wheels.count=e,this.wheels.instanceMatrix.needsUpdate=!0}}class H0{constructor(){x(this,"clock",document.getElementById("clock"));x(this,"stars",document.getElementById("stars"));x(this,"cash",document.getElementById("cash"));x(this,"weapon",document.getElementById("weapon"));x(this,"hp",document.querySelector("#hp-bar i"));x(this,"carBar",document.getElementById("car-bar"));x(this,"carFill",document.querySelector("#car-bar i"));x(this,"objective",document.getElementById("objective"));x(this,"toastEl",document.getElementById("toast"));x(this,"wasted",document.getElementById("wasted"));x(this,"hint",document.getElementById("hint"));x(this,"dialog",document.getElementById("dialog"));x(this,"dlgName",document.getElementById("dlg-name"));x(this,"dlgText",document.getElementById("dlg-text"));x(this,"dlgT",0);x(this,"last",{clock:-1,wkey:-1,okey:-1,stars:-1,cash:-1,weapon:"",hp:-1,car:-2,search:!1,driving:!1});x(this,"toastT",0);x(this,"hintT",14);for(let t=0;t<5;t++){const e=document.createElement("b");e.textContent="★",this.stars.appendChild(e)}document.body.classList.contains("touch")||(this.hint.textContent="WASD move/drive · E enter/exit · SPACE handbrake · J/click fire · Q weapon · Z/wheel zoom · M mute")}toast(t,e=2.4){this.toastEl.textContent=t,this.toastEl.classList.add("on"),this.toastT=e}say(t,e,n=4.2){this.dlgName.textContent=t,this.dlgText.textContent=e,this.dialog.classList.add("on"),this.dlgT=n;const s=document.getElementById("portrait").getContext("2d"),a=["..SSSSSSSS..",".SSSSSSSSSS.",".SHHHHHHHHS.",".HHHHHHHHHH.",".HKKKKKKKKH.",".HKEKKKKEKH.",".HKKKKKKKKH.",".HKKKNNKKKH.","..KKKMMKKK..","..GKKKKKKG..",".GGGGKKGGGG.","GGGGGGGGGGGG"],o={S:"#2a2a36",H:"#8a8a8a",K:"#e0a878",E:"#1a1420",N:"#c98a5e",M:"#a83a3a",G:"#2f8f6a"};s.clearRect(0,0,12,12);for(let c=0;c<12;c++)for(let l=0;l<12;l++){const h=o[a[c][l]];h&&(s.fillStyle=h,s.fillRect(l,c,1,1))}}update(t,e){const n=this.last,i=t.dayNight.hour*60|0;if(i!==n.clock&&(n.clock=i,this.clock.textContent=t.dayNight.clock()),t.police.stars!==n.stars){n.stars=t.police.stars;const l=this.stars.children;for(let h=0;h<5;h++)l[h].classList.toggle("on",h<n.stars)}t.police.searching!==n.search&&(n.search=t.police.searching,this.stars.classList.toggle("search",n.search)),t.cash!==n.cash&&(n.cash=t.cash,this.cash.textContent="$"+t.cash.toLocaleString("en-US"));const s=t.player.weapon*1e5+(Number.isFinite(t.player.ammo[t.player.weapon])?t.player.ammo[t.player.weapon]:99999);s!==n.wkey&&(n.wkey=s,this.weapon.textContent=t.player.weaponLabel());const a=Math.round(t.player.hp/t.player.maxHp*20);a!==n.hp&&(n.hp=a,this.hp.style.width=`${a/20*100}%`);const o=!t.player.onFoot;if(o!==n.driving&&(n.driving=o,document.body.classList.toggle("driving",o),this.carBar.classList.toggle("on",o)),o&&t.playerVeh){const l=Math.round(t.playerVeh.hp/t.playerVeh.maxHp*20);l!==n.car&&(n.car=l,this.carFill.style.width=`${Math.max(0,l/20*100)}%`)}const c=t.missions.active<0?-1:t.missions.active*1e3+Math.ceil(t.missions.timer);if(c!==n.okey){n.okey=c;const l=t.missions.objectiveText();this.objective.innerHTML=l,this.objective.classList.toggle("on",l!=="")}this.dlgT>0&&(this.dlgT-=e,this.dlgT<=0&&this.dialog.classList.remove("on")),this.toastT>0&&(this.toastT-=e,this.toastT<=0&&this.toastEl.classList.remove("on")),this.hintT>0&&(this.hintT-=e,this.hintT<=0&&(this.hint.textContent=""))}setWasted(t){this.wasted.classList.toggle("on",t)}}const Ue=24,un=112;class G0{constructor(t,e){x(this,"ctx");x(this,"map");x(this,"frame",0);this.ctx=t.getContext("2d"),this.ctx.imageSmoothingEnabled=!1,this.map=this.bake(e)}bake(t){const e=document.createElement("canvas");e.width=ne+Ue*2,e.height=ne+Ue*2;const n=e.getContext("2d");n.fillStyle="#2ba7a6",n.fillRect(0,0,e.width,e.height),n.fillStyle="#e6d29a",n.fillRect(Ue-20,Ue-20,ne+40,ne+40),n.fillStyle="#5ab84e",n.fillRect(Ue-kt-1,Ue-kt-1,ne+kt*2+2,ne+kt*2+2),n.fillStyle="#4f4e66";for(let i=0;i<=pe;i++)n.fillRect(Ue-kt,Ue+i*it-kt,ne+kt*2,kt*2),n.fillRect(Ue+i*it-kt,Ue-kt,kt*2,ne+kt*2);for(let i=0;i<pe;i++)for(let s=0;s<pe;s++){const a=t.block(s,i);n.fillStyle=a===Sn.Park?"#3c8a4e":a===Sn.Houses?"#7ec26a":a===Sn.Trailer?"#cdb98e":a===Sn.Commercial||a===Sn.Gas?"#6a687e":a===Sn.Marina?"#2fb8c0":a===Sn.Beach?"#e6d29a":a===Sn.Stunt?"#7a6a3a":a===Sn.Lot?"#5a5870":"#d8c9a2",n.fillRect(Ue+s*it+kt,Ue+i*it+kt,it-mc(),it-mc())}for(const i of t.buildings)n.fillStyle=i.h>18?"#c0b4dc":"#a79ac2",n.fillRect(Ue+i.x0,Ue+i.z0,i.x1-i.x0,i.z1-i.z0);return e}draw(t){if(this.frame++,this.frame&1)return;const e=this.ctx,n=t.px,i=t.pz;e.clearRect(0,0,un,un),e.save(),e.beginPath(),e.rect(0,0,un,un),e.clip(),e.fillStyle="#1b1536",e.fillRect(0,0,un,un),e.translate(un/2,un/2),e.rotate(Ee),e.drawImage(this.map,-Math.round(n+Ue),-Math.round(i+Ue));const s=t.time*4&1,a=t.vehicles.list;for(let l=0;l<a.length;l++){const h=a[l];if(!h.active||h===t.playerVeh)continue;const u=h.x-n,d=h.z-i;u*u+d*d>3600||(h.drv===Gt.Police?e.fillStyle=s?"#ff4040":"#4f7bff":h.isTarget?e.fillStyle="#ff4f6d":h.wreck?e.fillStyle="#2a2a34":e.fillStyle=h.drv===Gt.None?"#8a88a0":"#d8d6e8",e.fillRect(Math.round(u)-1,Math.round(d)-1,3,3))}if(t.police.stars>0){const l=t.peds.list;e.fillStyle=s?"#4f7bff":"#9ab4ff";for(let h=0;h<l.length;h++){const u=l[h];!u.active||u.kind!==1||u.state===3||e.fillRect(Math.round(u.x-n)-1,Math.round(u.z-i)-1,2,2)}}const o=t.missions;for(let l=0;l<o.markers.length;l++){const h=o.markers[l];h.cooldown>0||o.active>=0&&h.kind!==3||this.blip(e,h.x-n,h.z-i,h.color)}if(o.active===0&&this.blip(e,o.destX-n,o.destZ-i,8257434),o.active===1){const l=t.city.stunt;this.blip(e,l.launchX-n,l.launchZ-i,5236991)}o.active===2&&o.target&&this.blip(e,o.target.x-n,o.target.z-i,16732013),e.restore();const c=t.headingScreen();e.save(),e.translate(un/2,un/2),e.rotate(c),e.fillStyle="#ffffff",e.beginPath(),e.moveTo(0,-6),e.lineTo(4.5,5),e.lineTo(0,2.5),e.lineTo(-4.5,5),e.closePath(),e.fill(),e.strokeStyle="#1b1536",e.lineWidth=1,e.stroke(),e.restore()}blip(t,e,n,i){const s=un/2-6,a=Math.hypot(e,n);let o=e,c=n;a>s&&(o=e/a*s,c=n/a*s),t.fillStyle=V0(i),t.fillRect(Math.round(o)-3,Math.round(c)-3,6,6),t.strokeStyle="#1b1536",t.lineWidth=1,t.strokeRect(Math.round(o)-3.5,Math.round(c)-3.5,7,7)}}const pc=new Map;function V0(r){let t=pc.get(r);return t||(t="#"+r.toString(16).padStart(6,"0"),pc.set(r,t)),t}function mc(){return kt*2}const W0=220,Js=[[-1,0],[0,-1],[1,0],[0,1]],X0=[[[4,4,9,6,"#f1c9a5"],[13,5,3,4,"#f1c9a5"],[3,6,2,3,"#d9a07a"],[5,10,7,2,"#d9a07a"]],[[3,3,14,3,"#c8ccd8"],[3,6,5,6,"#8a8fa0"],[5,6,3,1,"#2a2a34"],[15,3,2,1,"#e8eaf2"]],[[2,4,17,3,"#c8ccd8"],[6,7,3,6,"#8a8fa0"],[12,7,2,4,"#6a6e80"],[18,5,3,1,"#e8eaf2"],[1,5,2,4,"#7a4a2a"]],[[1,3,19,4,"#6a8a4a"],[0,2,3,6,"#8aaa5a"],[8,7,3,5,"#5a7a3a"],[19,4,3,2,"#e0303a"],[2,8,2,2,"#2a2a34"]]];class q0{constructor(t,e,n,i){x(this,"open",!1);x(this,"root",document.createElement("div"));x(this,"slots",[]);x(this,"labels",[]);x(this,"sel",1);x(this,"current",1);x(this,"t0",0);x(this,"active",!1);x(this,"ox",0);x(this,"oy",0);x(this,"vx",0);x(this,"vy",0);x(this,"src","");this.info=t,this.getCurrent=e,this.pick=n,this.cycle=i,this.root.id="wheel";const s=document.createElement("div");s.className="hub",this.root.appendChild(s);for(let o=0;o<4;o++){const c=document.createElement("div");c.className="slot",c.style.setProperty("--dx",String(Js[o][0])),c.style.setProperty("--dy",String(Js[o][1]));const l=document.createElement("canvas");l.width=24,l.height=14;const h=l.getContext("2d");for(const[d,f,g,_,m]of X0[o])h.fillStyle=m,h.fillRect(d,f,g,_);c.appendChild(l);const u=document.createElement("span");c.appendChild(u),this.labels.push(u),this.root.appendChild(c),this.slots.push(c)}document.getElementById("hud")?.appendChild(this.root)??document.body.appendChild(this.root),window.addEventListener("keydown",o=>{if(o.code==="KeyQ"||o.code==="Tab")o.preventDefault(),!o.repeat&&!this.active&&this.begin("key",0,0);else if(o.code>="Digit1"&&o.code<="Digit4"){const c=Number(o.code.slice(5))-1;this.info()[c]&&this.info()[c].ammo>0&&this.pick(c)}}),window.addEventListener("keyup",o=>{(o.code==="KeyQ"||o.code==="Tab")&&this.src==="key"&&this.end()}),window.addEventListener("mousemove",o=>{if(this.src!=="key")return;this.vx+=o.movementX,this.vy+=o.movementY;const c=Math.hypot(this.vx,this.vy);c>90&&(this.vx*=90/c,this.vy*=90/c),this.aim()}),window.addEventListener("blur",()=>this.cancel());const a=document.getElementById("btn-swap");if(a){a.addEventListener("pointerdown",c=>{c.preventDefault(),a.setPointerCapture(c.pointerId),a.classList.add("down"),this.begin("touch",c.clientX,c.clientY)}),a.addEventListener("pointermove",c=>{this.src==="touch"&&(this.vx=c.clientX-this.ox,this.vy=c.clientY-this.oy,this.aim())});const o=c=>{c.preventDefault(),a.classList.remove("down"),this.src==="touch"&&this.end()};a.addEventListener("pointerup",o),a.addEventListener("pointercancel",c=>{a.classList.remove("down"),this.src==="touch"&&this.cancel(),c.preventDefault()})}}begin(t,e,n){this.active=!0,this.src=t,this.t0=performance.now(),this.ox=e,this.oy=n,this.vx=0,this.vy=0,this.current=this.getCurrent(),this.sel=this.current}update(){this.active&&!this.open&&performance.now()-this.t0>W0&&(this.open=!0,this.refresh(),this.root.classList.add("on"))}aim(){if(!this.open)return;const t=Math.hypot(this.vx,this.vy);if(t<14)return;let e=this.sel,n=-2;for(let i=0;i<4;i++){const s=(Js[i][0]*this.vx+Js[i][1]*this.vy)/t;s>n&&(n=s,e=i)}e!==this.sel&&(this.sel=e,this.refresh())}refresh(){const t=this.info();for(let e=0;e<4;e++){const n=this.slots[e],i=t[e].ammo;n.classList.toggle("sel",e===this.sel),n.classList.toggle("cur",e===this.current),n.classList.toggle("empty",i<=0),this.labels[e].textContent=t[e].name+(e===0?"":" "+(i===1/0?"∞":i))}}end(){const t=this.open;this.close(),t?this.sel!==this.current&&this.info()[this.sel].ammo>0&&this.pick(this.sel):this.cycle()}cancel(){this.close()}close(){this.open=!1,this.active=!1,this.src="",this.root.classList.remove("on")}}class Y0{constructor(){x(this,"ctx",null);x(this,"master");x(this,"noise");x(this,"engGain");x(this,"engA");x(this,"engB");x(this,"engLp");x(this,"skidGain");x(this,"sirenGain");x(this,"sirenOsc");x(this,"seaGain");x(this,"muted",!1);x(this,"lastShot",0);x(this,"lastThud",0);const t=()=>{this.init(),this.ctx?.resume()};for(const e of["pointerdown","keydown","touchstart"])window.addEventListener(e,t,{passive:!0});window.addEventListener("keydown",e=>{e.code==="KeyM"&&!e.repeat&&this.setMuted(!this.muted)}),document.addEventListener("visibilitychange",()=>{this.ctx&&(document.hidden?this.ctx.suspend():this.ctx.resume())})}setMuted(t){this.muted=t,this.master&&(this.master.gain.value=t?0:.55)}init(){if(this.ctx)return;const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e,this.master=e.createGain(),this.master.gain.value=this.muted?0:.55;const n=e.createDynamicsCompressor();this.master.connect(n).connect(e.destination);const i=e.sampleRate;this.noise=e.createBuffer(1,i,e.sampleRate);const s=this.noise.getChannelData(0);for(let f=0;f<i;f++)s[f]=Math.random()*2-1;this.engGain=e.createGain(),this.engGain.gain.value=0,this.engLp=e.createBiquadFilter(),this.engLp.type="lowpass",this.engLp.frequency.value=500,this.engA=e.createOscillator(),this.engB=e.createOscillator(),this.engA.type="sawtooth",this.engB.type="square",this.engA.connect(this.engLp),this.engB.connect(this.engLp),this.engLp.connect(this.engGain).connect(this.master),this.engA.start(),this.engB.start(),this.skidGain=e.createGain(),this.skidGain.gain.value=0;const a=e.createBufferSource();a.buffer=this.noise,a.loop=!0;const o=e.createBiquadFilter();o.type="bandpass",o.frequency.value=1900,o.Q.value=6,a.connect(o).connect(this.skidGain).connect(this.master),a.start(),this.sirenGain=e.createGain(),this.sirenGain.gain.value=0,this.sirenOsc=e.createOscillator(),this.sirenOsc.type="square";const c=e.createBiquadFilter();c.type="lowpass",c.frequency.value=1400,this.sirenOsc.connect(c).connect(this.sirenGain).connect(this.master),this.sirenOsc.start(),this.seaGain=e.createGain(),this.seaGain.gain.value=.05;const l=e.createBufferSource();l.buffer=this.noise,l.loop=!0;const h=e.createBiquadFilter();h.type="lowpass",h.frequency.value=420;const u=e.createOscillator();u.frequency.value=.11;const d=e.createGain();d.gain.value=.035,u.connect(d).connect(this.seaGain.gain),u.start(),l.connect(h).connect(this.seaGain).connect(this.master),l.start()}update(t,e,n,i,s,a){const o=this.ctx;if(!o||o.state!=="running")return;const c=o.currentTime,l=Math.min(1,Math.abs(e)/42),h=34+l*95+n*14;this.engA.frequency.setTargetAtTime(h,c,.06),this.engB.frequency.setTargetAtTime(h*.5,c,.06),this.engLp.frequency.setTargetAtTime(260+l*900+n*380,c,.08),this.engGain.gain.setTargetAtTime(t?.07+.07*n+.05*l:0,c,.1),this.skidGain.gain.setTargetAtTime(t?Math.min(.16,i*.16):0,c,.04),this.sirenGain.gain.setTargetAtTime(s>0?.018+s*.004:0,c,.3),this.sirenOsc.frequency.setTargetAtTime(Math.floor(a*2.2)%2?960:720,c,.05)}burst(t,e,n,i,s="lowpass",a=.7){const o=this.ctx;if(!o||o.state!=="running")return;const c=o.currentTime,l=o.createBufferSource();l.buffer=this.noise,l.loop=!0;const h=o.createBiquadFilter();h.type=s,h.Q.value=a,h.frequency.setValueAtTime(e,c),h.frequency.exponentialRampToValueAtTime(Math.max(30,n),c+t);const u=o.createGain();u.gain.setValueAtTime(i,c),u.gain.exponentialRampToValueAtTime(8e-4,c+t),l.connect(h).connect(u).connect(this.master),l.start(c,Math.random()*.5),l.stop(c+t+.05)}tone(t,e,n,i,s="sine"){const a=this.ctx;if(!a||a.state!=="running")return;const o=a.currentTime,c=a.createOscillator();c.type=s,c.frequency.setValueAtTime(t,o),c.frequency.exponentialRampToValueAtTime(Math.max(20,e),o+n);const l=a.createGain();l.gain.setValueAtTime(i,o),l.gain.exponentialRampToValueAtTime(8e-4,o+n),c.connect(l).connect(this.master),c.start(o),c.stop(o+n+.05)}shot(t){const e=performance.now();e-this.lastShot<40||(this.lastShot=e,t===3?(this.burst(.5,1800,120,.5),this.tone(160,40,.35,.4,"triangle")):t===2?(this.burst(.09,5200,900,.32,"bandpass",1.2),this.tone(220,70,.06,.22,"square")):t===1?(this.burst(.16,4200,500,.45,"bandpass",.9),this.tone(300,60,.1,.28,"square")):this.burst(.07,900,300,.25))}explosion(){this.burst(1.3,2200,60,.9),this.tone(110,28,.9,.7,"sine")}thud(t){const e=performance.now();e-this.lastThud<90||(this.lastThud=e,this.burst(.18+t*.2,1500+t*1500,120,.25+t*.5),this.tone(140,45,.16,.2+t*.35,"triangle"))}hurt(){this.tone(260,110,.14,.22,"square")}cash(){this.tone(880,880,.07,.12,"square"),setTimeout(()=>this.tone(1320,1320,.12,.12,"square"),70)}ui(){this.tone(600,900,.06,.1,"square")}}const pi=[{name:"FISTS",rate:.38,dmg:30,speed:0,spread:0},{name:"PISTOL",rate:.26,dmg:26,speed:58,spread:.03},{name:"SMG",rate:.085,dmg:13,speed:62,spread:.1},{name:"ROCKET",rate:1.1,dmg:0,speed:30,spread:0}];class Z0{constructor(){x(this,"onFoot",!0);x(this,"dead",!1);x(this,"hp",100);x(this,"maxHp",100);x(this,"weapon",1);x(this,"ammo",[1/0,1/0,300,8]);x(this,"dx",0);x(this,"dz",1);x(this,"vx",0);x(this,"vz",0);x(this,"anim",0);x(this,"moving",!1);x(this,"fireCd",0);x(this,"deadT",0);x(this,"hitT",0);x(this,"regenT",0)}weaponLabel(){const t=this.ammo[this.weapon];return pi[this.weapon].name+(this.weapon===0?"":" "+(t===1/0?"∞":t))}refillAmmo(){this.ammo[2]=300,this.ammo[3]=8}}class K0{constructor(t){x(this,"renderer");x(this,"city",new T0);x(this,"input",new mm);x(this,"audio",new Y0);x(this,"skid",0);x(this,"player",new Z0);x(this,"dayNight",new Ba);x(this,"atlas");x(this,"sprites");x(this,"shadows",new $m(620));x(this,"glow",new Jm(760));x(this,"skids",new Qm(900));x(this,"beams",new t0(12));x(this,"particles",new jm(480));x(this,"tlights");x(this,"hud");x(this,"minimap");x(this,"vehicles");x(this,"peds");x(this,"police");x(this,"bullets");x(this,"missions");x(this,"time",0);x(this,"cash",0);x(this,"px",0);x(this,"py",0);x(this,"pz",0);x(this,"pvx",0);x(this,"pvz",0);x(this,"playerVeh",null);x(this,"lightBudget",0);x(this,"density",qc?.7:1);x(this,"touch");x(this,"probe",new Ja);x(this,"hitStopT",0);x(this,"flashT",0);x(this,"flashX",0);x(this,"flashZ",0);x(this,"zoomIdx",1);x(this,"zoomBase",Ws[1]);x(this,"zoomCur",Ws[1]);x(this,"camX",0);x(this,"camZ",0);x(this,"shakeMag",0);x(this,"casterY",[]);x(this,"shear",{x:0,z:0});x(this,"wheel");this.renderer=new n0(t);const e=this.renderer.scene,n=this.city.build(),i=new Ve(n,fr(!0));i.frustumCulled=!1,e.add(i);const s=new Ve(this.city.waterGeo,Vm());s.frustumCulled=!1,e.add(s),this.atlas=new c0;const a=d0(),o=new uc(this.city.trees.length+this.city.bushes.length+8,a);o.begin();for(const h of this.city.trees){const u=this.atlas.frames[this.atlas.treeFrames[h.f]];o.add(u,h.x,this.city.groundY(h.x,h.z),h.z,1,(h.x*7+h.z*3)%2>1)}for(const h of this.city.bushes)o.add(this.atlas.frames[this.atlas.bushFrame],h.x,this.city.groundY(h.x,h.z),h.z,1,!1);o.end(),e.add(o.mesh),this.sprites=new uc(220,a),e.add(this.sprites.mesh),e.add(this.skids.mesh),e.add(this.shadows.mesh),e.add(this.glow.mesh),e.add(this.beams.mesh),e.add(this.particles.mesh),this.tlights=new e0(this.city),e.add(this.tlights.mesh);for(const h of this.city.lamps)this.glow.addStatic(h.gx,.1,h.gz,13,13,.85,.66,.3);for(const h of this.city.casters)this.casterY.push(this.city.groundY(h.x,h.z)+.03);this.px=this.city.spawn.x,this.pz=this.city.spawn.z,this.py=this.city.groundY(this.px,this.pz),this.camX=this.px,this.camZ=this.pz,this.police=new F0(this),this.vehicles=new k0(this),e.add(this.vehicles.group),this.peds=new L0(this),this.bullets=new D0(this),e.add(this.bullets.mesh),this.missions=new U0(this),this.touch=new gm(this.input),this.hud=new H0,this.wheel=new q0(()=>pi.map((h,u)=>({name:h.name,ammo:this.player.ammo[u]})),()=>this.player.weapon,h=>this.selectWeapon(h),()=>this.input.triggerSwap()),this.minimap=new G0(document.getElementById("minimap"),this.city);const l=new URLSearchParams(location.search).get("time");this.dayNight.hour=l?parseFloat(l):8,this.dayNight.apply(),this.vehicles.populate(),this.peds.populate(),this.touch}say(t,e){this.hud.say(t,e)}selectWeapon(t){this.player.ammo[t]<=0||(this.player.weapon=t,this.toast(pi[t].name))}toast(t){this.hud.toast(t)}addCash(t){this.cash=Math.max(0,this.cash+t),t>0&&this.audio.cash()}shake(t){this.shakeMag=Math.max(this.shakeMag,t),t>=.3&&this.audio.thud(Math.min(1,t))}onVehicleLanded(t){this.missions.onLanded(t)}headingScreen(){let t,e;this.playerVeh&&!this.player.onFoot?(t=Math.sin(this.playerVeh.yaw),e=Math.cos(this.playerVeh.yaw)):(t=this.player.dx,e=this.player.dz);const n=t*Math.cos(Ee)-e*Math.sin(Ee),i=-t*Math.sin(Ee)-e*Math.cos(Ee);return Math.atan2(n,i)}hitStop(t){this.hitStopT=Math.max(this.hitStopT,t)}muzzleFlash(t,e,n,i,s){const a=this.particles;a.spawn(he.Fire,t,e,n,i*2,.2,s*2,.07,.95,.35,16774320),a.spawn(he.Spark,t+i*.3,e,n+s*.3,i*9,Ut(-.5,1),s*9,.09,.32,.05,16777215),a.spawn(he.Spark,t,e,n,i*6+s*2.5,Ut(0,1),s*6-i*2.5,.08,.25,.04,16769162),a.spawn(he.Spark,t,e,n,i*6-s*2.5,Ut(0,1),s*6+i*2.5,.08,.25,.04,16769162),this.flashT=.07,this.flashX=t,this.flashZ=n}update(t){this.wheel.update();{const a=this.playerVeh&&!this.player.onFoot?this.playerVeh:null;this.audio.update(!!a&&!this.player.dead,a?a.vF:0,a?Math.max(0,a.throttle??0):0,this.skid,this.police.stars,this.time),this.skid=0}let e=this.wheel.open?t*.18:t;this.hitStopT>0&&(this.hitStopT-=e,e*=.08),this.time+=e;const n=this.input;n.poll();const i=this.player;n.takeZoom()&&(this.zoomIdx=(this.zoomIdx+1)%Ws.length,this.zoomBase=Ws[this.zoomIdx]);const s=n.takePinch();if(s!==1&&(this.zoomBase=jt(this.zoomBase*s,dm,fm)),n.takeSkip()&&this.dayNight.skip(3),i.dead?(i.deadT-=e,i.deadT<=0&&this.respawn()):this.updatePlayer(e),this.dayNight.update(e),this.tlights.update(this.time),this.vehicles.update(e),this.playerVeh&&!i.onFoot){const a=this.playerVeh;this.px=a.x,this.pz=a.z,this.py=a.y,this.pvx=a.vx,this.pvz=a.vz}else this.pvx=i.vx,this.pvz=i.vz;this.peds.update(e),this.police.update(e),this.bullets.update(e),this.particles.update(e),this.missions.update(e),i.hitT>0&&(i.hitT-=e),i.dead||(i.regenT+=e,i.regenT>6&&i.hp<i.maxHp&&(i.hp=Math.min(i.maxHp,i.hp+3*e))),this.hud.update(this,e),this.shakeMag*=Math.exp(-5*e),this.updateCamera(e)}updatePlayer(t){const e=this.input,n=this.player;if(n.fireCd-=t,e.takeSwap()){let i=n.weapon;for(let s=0;s<pi.length&&(i=(i+1)%pi.length,!(n.ammo[i]>0));s++);n.weapon=i,this.toast(pi[i].name)}if(e.takeEnter()&&(n.onFoot?this.tryEnter():this.exitVehicle()),n.onFoot){const i=e.moveX,s=e.moveY,a=i*Math.cos(Ee)+s*-Math.sin(Ee),o=i*-Math.sin(Ee)+s*-Math.cos(Ee),c=Math.min(1,Math.hypot(i,s)),l=4.6*(c>.85?1.15:.6+c*.5),h=c>.01?a/Math.hypot(a,o)*l*(c>.01?1:0):0,u=c>.01?o/Math.hypot(a,o)*l:0,d=Math.min(1,t*14);n.vx+=(h-n.vx)*d,n.vz+=(u-n.vz)*d,n.moving=Math.hypot(n.vx,n.vz)>.6,c>.12&&(n.dx=a/Math.hypot(a,o),n.dz=o/Math.hypot(a,o)),this.px+=n.vx*t,this.pz+=n.vz*t,n.moving&&(n.anim+=t*(Math.hypot(n.vx,n.vz)>4?9:6));const f=this.probe;f.x=this.px,f.z=this.pz,f.r=.45,f.y=this.py+.3,this.city.collide(f),this.px=f.x,this.pz=f.z,this.py=this.city.groundY(this.px,this.pz),this.pushOutOfVehicles(t)}else if(this.playerVeh){const i=this.playerVeh,s=-e.moveX,a=Math.abs(s)>Math.abs(i.steer)||s*i.steer<0?11:16;i.steer+=(s-i.steer)*Math.min(1,t*a);const o=jt(Math.max(e.moveY,0)+e.gas,0,1),c=jt(Math.max(-e.moveY,0)+e.brakeBtn,0,1);c>0&&i.vF<.7&&o===0?(i.throttle=-c,i.brake=0):(i.throttle=o,i.brake=c),i.handbrake=e.handbrake,n.dx=Math.sin(i.yaw),n.dz=Math.cos(i.yaw),n.moving=!1}e.fire&&this.fire()}pushOutOfVehicles(t){const e=this.player,n=this.vehicles.list;for(let i=0;i<n.length;i++){const s=n[i];if(!s.active)continue;const a=this.px-s.x,o=this.pz-s.z,c=s.t.len*.5+2;if(a*a+o*o>c*c||Math.abs(s.y-this.py)>1.8)continue;const l=Math.sin(s.yaw),h=Math.cos(s.yaw);for(let u=-1;u<=1;u+=2){const d=s.x+l*s.t.len*.27*u,f=s.z+h*s.t.len*.27*u,g=this.px-d,_=this.pz-f,m=s.t.wid*.5+.55,p=g*g+_*_;if(p>=m*m)continue;const S=Math.sqrt(p)||.001;this.px+=g/S*(m-S),this.pz+=_/S*(m-S);const y=Math.hypot(s.vx,s.vz);y>5&&!s.wreck&&-(g*s.vx+_*s.vz)/S>3&&e.hitT<=0&&(this.hurtPlayer(Math.min(60,y*2.4)),e.vx+=g/S*6,e.vz+=_/S*6)}}}tryEnter(){const t=this.vehicles.nearest(this.px,this.pz,3.6);if(!t||t.wreck){this.toast("NO VEHICLE NEARBY");return}const e=t.drv===Gt.Police;if(t.drv===Gt.Ai||t.drv===Gt.Police){const n=Math.sin(t.yaw),i=Math.cos(t.yaw);this.peds.spawnFleeing(t.x+i*1.8,t.z-n*1.8,i,-n),this.police.crime(e?.9:.35,t.x,t.z),this.peds.scare(t.x,t.z,14)}t.drv=Gt.Player,t.parked=!1,t.deployed=!1,t.panic=0,this.playerVeh=t,this.player.onFoot=!1,this.player.vx=0,this.player.vz=0,this.px=t.x,this.pz=t.z}exitVehicle(){const t=this.playerVeh;if(!t)return;const e=Math.sin(t.yaw),n=Math.cos(t.yaw),i=this.probe,s=t.t.wid*.5+1,a=[[n*s,-e*s],[-n*s,e*s],[-e*(t.t.len*.5+1),-n*(t.t.len*.5+1)],[e*(t.t.len*.5+1),n*(t.t.len*.5+1)]];let o=t.x+a[0][0],c=t.z+a[0][1];for(const[h,u]of a)if(i.x=t.x+h,i.z=t.z+u,i.r=.5,i.y=t.y+.3,this.city.collide(i),!i.hit){o=i.x,c=i.z;break}t.drv=Gt.None,t.throttle=0,t.brake=.4,t.steer=0,this.playerVeh=null;const l=this.player;l.onFoot=!0,this.px=o,this.pz=c,this.py=this.city.groundY(o,c),l.vx=0,l.vz=0}ejectPlayer(t,e){if(this.playerVeh!==t)return;this.playerVeh=null;const n=this.player;n.onFoot=!0,this.px=t.x+2.2,this.pz=t.z+1.2,n.vx=3,n.vz=2,this.hurtPlayer(e)}hurtPlayer(t){const e=this.player;if(e.dead)return;const n=e.onFoot?t:t*.45;this.audio.hurt(),e.hp-=n,e.hitT=.3,e.regenT=0,this.shake(Math.min(.7,n/30)),e.onFoot&&this.particles.burst(he.Blood,3,this.px,this.py+1.2,this.pz,2,3,.5,.2,.1,11538480),e.hp<=0&&this.die()}die(){const t=this.player;t.dead=!0,t.deadT=3.4,t.hp=0,this.hud.setWasted(!0),this.playerVeh&&(this.playerVeh.drv=Gt.None,this.playerVeh=null),t.onFoot=!0,this.addCash(-Math.floor(this.cash*.1)),this.missions.reset()}respawn(){const t=this.player;t.dead=!1,t.hp=t.maxHp,t.vx=0,t.vz=0,this.px=this.city.spawn.x+Ut(-1,1),this.pz=this.city.spawn.z,this.py=this.city.groundY(this.px,this.pz),this.police.reset(),t.refillAmmo(),this.hud.setWasted(!1),this.toast("PATCHED UP AT THE CLINIC")}fire(){const t=this.player;if(t.fireCd>0||t.dead)return;const e=pi[t.weapon];if(t.ammo[t.weapon]<=0){t.weapon=1;return}t.fireCd=e.rate;let n=t.dx,i=t.dz;const s=this.px,a=this.pz;if(t.weapon!==0&&t.onFoot){let d=.55,f=26;const g=this.peds.list;for(let _=0;_<g.length;_++){const m=g[_];if(!m.active||m.state===ps.Dead)continue;const p=m.x-s,S=m.z-a,y=Math.hypot(p,S);if(y>f||y<.5)continue;const M=(p*n+S*i)/y,P=Math.acos(jt(M,-1,1));if(P<d){d=P,f=y;const A=y;n=p/A,i=S/A}}d<.55&&(t.dx=n,t.dz=i)}if(t.weapon===0){if(!t.onFoot)return;const d=this.peds.list;for(let f=0;f<d.length;f++){const g=d[f];if(!g.active||g.state===ps.Dead)continue;const _=g.x-s,m=g.z-a,p=Math.hypot(_,m);p<1.9&&(_*n+m*i)/(p||1)>.3&&(this.peds.hurt(g,e.dmg,!0,s,a),this.particles.burst(he.Spark,3,g.x,g.y+1.2,g.z,2,2,.2,.2,.04,16777215))}return}t.ammo[t.weapon]-=t.ammo[t.weapon]===1/0?0:1;const o=Math.atan2(n,i)+Ut(-e.spread,e.spread),c=Math.sin(o),l=Math.cos(o),h=s+c*(t.onFoot?.9:2.4),u=a+l*(t.onFoot?.9:2.4);this.bullets.fire(0,h,this.py+(t.onFoot?1.1:1.3),u,c,l,e.speed,e.dmg,t.weapon===3),this.muzzleFlash(h,this.py+(t.onFoot?1.2:1.35),u,c,l),this.audio.shot(t.weapon),this.shake(t.weapon===3?.4:t.weapon===2?.05:.09),this.peds.scare(s,a,16),this.police.stars===0&&this.police.crime(0,s,a),t.weapon===3&&this.police.crime(.25,s,a)}explosion(t,e,n,i){this.audio.explosion();const s=this.particles,a=this.city.groundY(t,e)+.8;for(let u=0;u<26;u++){const d=Math.random()*Math.PI*2,f=Ut(1,n*1.3);s.spawn(he.Fire,t,a,e,Math.cos(d)*f,Ut(1,6),Math.sin(d)*f,Ut(.4,.9),Ut(.8,1.6),2.6,16760896)}s.burst(he.Smoke,16,t,a+.5,e,n*.7,3,1.8,1,3.4,3420735),s.burst(he.Debris,16,t,a,e,n*1.3,10,1.2,.34,.2,3815492),s.burst(he.Spark,12,t,a,e,n*1.6,8,.6,.3,.06,16769162);const o=Math.max(0,1-Math.hypot(t-this.px,e-this.pz)/55);this.shake(Math.max(.2,o)),o>.4&&this.hitStop(.09*o);const c=this.vehicles.list;for(let u=0;u<c.length;u++){const d=c[u];if(!d.active||d.wreck)continue;const f=Math.hypot(d.x-t,d.z-e);if(f>n+2)continue;const g=1-f/(n+2);d.vx+=(d.x-t)/(f+.1)*9*g,d.vz+=(d.z-e)/(f+.1)*9*g,d.grounded&&g>.4&&(d.vy=5*g,d.grounded=!1),this.vehicles.damage(d,90*g,i)}const l=this.peds.list;for(let u=0;u<l.length;u++){const d=l[u];!d.active||d.state===ps.Dead||Math.hypot(d.x-t,d.z-e)<n&&(d.hp=0,this.peds.kill(d,i))}const h=Math.hypot(this.px-t,this.pz-e);!this.player.dead&&h<n&&this.hurtPlayer(70*(1-h/n)),this.peds.scare(t,e,30),i&&h<60&&this.police.crime(.3,t,e)}updateCamera(t){const e=this.playerVeh&&!this.player.onFoot?this.playerVeh:null,n=this.px+(e?e.vx*.38:this.player.vx*.2),i=this.pz+(e?e.vz*.38:this.player.vz*.2),s=1-Math.exp(-6.5*t);this.camX+=(n-this.camX)*s,this.camZ+=(i-this.camZ)*s;const a=e?jt(Math.abs(e.vF)/40,0,1)*.22:0,o=this.zoomBase*(1+a);this.zoomCur+=(o-this.zoomCur)*(1-Math.exp(-4*t))}render(){const t=this.renderer;t.setZoom(this.zoomCur);const e=this.shakeMag*7;t.updateCamera(this.camX,0,this.camZ,(Math.random()-.5)*e,(Math.random()-.5)*e),j0(this.px,this.py+1,this.pz),this.dayNight.shear(this.shear),this.shadows.shx=this.shear.x,this.shadows.shz=this.shear.z,this.lightBudget=42,this.shadows.begin(),this.glow.begin(),this.beams.begin(),this.sprites.begin();const n=this.city.casters,i=46*this.zoomCur+24;for(let a=0;a<n.length;a++){const o=n[a];Math.abs(o.x-this.camX)>i+o.w||Math.abs(o.z-this.camZ)>i+o.d||this.shadows.add(o.x,this.casterY[a],o.z,o.w,o.d,o.h,0)}this.vehicles.render(),this.peds.render(this.sprites,this.atlas);const s=this.player;s.onFoot&&!s.dead&&(Jc(this.sprites,this.atlas,this.atlas.humanBase(0),this.px,this.py,this.pz,s.dx,s.dz,s.moving,Math.floor(s.anim),s.hitT>0?.6:0),this.shadows.add(this.px,this.py+.04,this.pz,.8,.8,1.9,0)),this.flashT>0&&(this.flashT-=1/60,this.glow.add(this.flashX,this.py+.5,this.flashZ,6,6,0,1.1,.9,.5)),this.missions.fillBeams(this.time),this.shadows.end(),this.glow.end(),this.beams.end(),this.sprites.end(),this.minimap.draw(this),t.render()}}function j0(r,t,e){Ke.uPlayer.value.set(r,t,e),Ke.uTime.value=performance.now()/1e3}const $0=document.getElementById("game"),gc=document.getElementById("loading");function J0(){let r;try{r=new K0($0)}catch(h){gc.textContent="WebGL2 is required to run this game.",console.error(h);return}const t=()=>r.renderer.resize(window.innerWidth,window.innerHeight);t(),window.addEventListener("resize",t),window.addEventListener("orientationchange",()=>setTimeout(t,120)),window.__game=r;let e=null;new URLSearchParams(location.search).has("debug")&&(e=document.createElement("pre"),e.style.cssText="position:fixed;left:6px;bottom:6px;z-index:20;margin:0;padding:4px 6px;font:11px monospace;color:#9f9;background:#000a;pointer-events:none",document.body.appendChild(e));let n=0,i=0,s=0,a=performance.now(),o=0,c=0;const l=h=>{requestAnimationFrame(l);const u=(h-a)/1e3;a=h;const d=Math.min(Math.max(u,1/240),1/20),f=d>.022?2:1;for(let g=0;g<f;g++)r.update(d/f);if(r.render(),e&&(i+=u,s++,n+=u,n>.5)){const g=r.renderer.renderer.info;e.textContent=`${Math.round(s/i)} fps  rt ${r.renderer.rtW}x${r.renderer.rtH} x${r.renderer.scale}
calls ${g.render.calls}  tris ${g.render.triangles}
geo ${g.memory.geometries}  tex ${g.memory.textures}  prog ${g.programs?.length??0}
veh ${r.vehicles.list.filter(_=>_.active).length}  peds ${r.peds.count}  dens ${r.density.toFixed(2)}`,n=0,i=0,s=0}c++,c>60&&(u>.026?o++:o=Math.max(0,o-1),o>70&&r.renderer.targetShort>150&&(r.renderer.targetShort-=30,r.density=Math.max(.5,r.density*.85),o=0,t()))};requestAnimationFrame(h=>{a=h,gc.classList.add("off"),requestAnimationFrame(l)})}J0();
