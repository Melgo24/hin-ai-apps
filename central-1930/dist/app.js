(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Va="170";var ql=0,ic=1,Yl=2;var pl=1,Ha=2,bn=3,Xn=0,Ie=1,Tn=2,Hn=0,Bi=1,sc=2,rc=3,oc=4,Zl=5,si=100,Jl=101,$l=102,Kl=103,jl=104,Ql=200,th=201,eh=202,nh=203,vo=204,xo=205,ih=206,sh=207,rh=208,oh=209,ah=210,ch=211,lh=212,hh=213,uh=214,yo=0,Mo=1,So=2,Hi=3,bo=4,To=5,Eo=6,wo=7,Ga=0,fh=1,dh=2,Gn=0,ph=1,mh=2,gh=3,_h=4,vh=5,xh=6,yh=7;var ml=300,Gi=301,Wi=302,Ao=303,Co=304,Ur=306,qn=1e3,ai=1001,Ro=1002,We=1003,Mh=1004;var ws=1005;var $e=1006,zr=1007;var ci=1008,gl=1008,An=1009,_l=1010,vl=1011,ms=1012,Wa=1013,Cn=1014,pn=1015,Ts=1016,Xa=1017,qa=1018,Xi=1020,xl=35902,yl=1021,Ml=1022,cn=1023,Sl=1024,bl=1025,zi=1026,qi=1027,Ya=1028,Za=1029,Tl=1030,Ja=1031;var $a=1033,js=33776,Qs=33777,tr=33778,er=33779,Io=35840,Po=35841,Lo=35842,Do=35843,Uo=36196,No=37492,Fo=37496,Oo=37808,Bo=37809,zo=37810,ko=37811,Vo=37812,Ho=37813,Go=37814,Wo=37815,Xo=37816,qo=37817,Yo=37818,Zo=37819,Jo=37820,$o=37821,nr=36492,Ko=36494,jo=36495,El=36283,Qo=36284,ta=36285,ea=36286;var ir=2300,na=2301,kr=2302,ac=2400,cc=2401,lc=2402;var Sh=3200,bh=3201;var wl=0,Th=1,kn="",Re="srgb",ji="srgb-linear",Nr="linear",he="srgb";var yi=7680;var hc=519,Eh=512,wh=513,Ah=514,Al=515,Ch=516,Rh=517,Ih=518,Ph=519,uc=35044;var fc="300 es",En=2e3,sr=2001,Yn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ae=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dc=1234567,hs=Math.PI/180,gs=180/Math.PI;function mi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ae[i&255]+Ae[i>>8&255]+Ae[i>>16&255]+Ae[i>>24&255]+"-"+Ae[t&255]+Ae[t>>8&255]+"-"+Ae[t>>16&15|64]+Ae[t>>24&255]+"-"+Ae[e&63|128]+Ae[e>>8&255]+"-"+Ae[e>>16&255]+Ae[e>>24&255]+Ae[n&255]+Ae[n>>8&255]+Ae[n>>16&255]+Ae[n>>24&255]).toLowerCase()}function Te(i,t,e){return Math.max(t,Math.min(e,i))}function Ka(i,t){return(i%t+t)%t}function Lh(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Dh(i,t,e){return i!==t?(e-i)/(t-i):0}function us(i,t,e){return(1-e)*i+e*t}function Uh(i,t,e,n){return us(i,t,1-Math.exp(-e*n))}function Nh(i,t=1){return t-Math.abs(Ka(i,t*2)-t)}function Fh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Oh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Bh(i,t){return i+Math.floor(Math.random()*(t-i+1))}function zh(i,t){return i+Math.random()*(t-i)}function kh(i){return i*(.5-Math.random())}function Vh(i){i!==void 0&&(dc=i);let t=dc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Hh(i){return i*hs}function Gh(i){return i*gs}function Wh(i){return(i&i-1)===0&&i!==0}function Xh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function qh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Yh(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),f=o((t+n)/2),d=r((t-n)/2),p=o((t-n)/2),h=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*f,c*d,c*p,a*l);break;case"YZY":i.set(c*p,a*f,c*d,a*l);break;case"ZXZ":i.set(c*d,c*p,a*f,a*l);break;case"XZX":i.set(a*f,c*g,c*h,a*l);break;case"YXY":i.set(c*h,a*f,c*g,a*l);break;case"ZYZ":i.set(c*g,c*h,a*f,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ni(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Pe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Pn={DEG2RAD:hs,RAD2DEG:gs,generateUUID:mi,clamp:Te,euclideanModulo:Ka,mapLinear:Lh,inverseLerp:Dh,lerp:us,damp:Uh,pingpong:Nh,smoothstep:Fh,smootherstep:Oh,randInt:Bh,randFloat:zh,randFloatSpread:kh,seededRandom:Vh,degToRad:Hh,radToDeg:Gh,isPowerOfTwo:Wh,ceilPowerOfTwo:Xh,floorPowerOfTwo:qh,setQuaternionFromProperEuler:Yh,normalize:Pe,denormalize:Ni},wt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=c,f[6]=n,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],f=n[4],d=n[7],p=n[2],h=n[5],g=n[8],_=s[0],m=s[3],u=s[6],E=s[1],y=s[4],M=s[7],I=s[2],L=s[5],F=s[8];return r[0]=o*_+a*E+c*I,r[3]=o*m+a*y+c*L,r[6]=o*u+a*M+c*F,r[1]=l*_+f*E+d*I,r[4]=l*m+f*y+d*L,r[7]=l*u+f*M+d*F,r[2]=p*_+h*E+g*I,r[5]=p*m+h*y+g*L,r[8]=p*u+h*M+g*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8];return e*o*f-e*a*l-n*r*f+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],d=f*o-a*l,p=a*c-f*r,h=l*r-o*c,g=e*d+n*p+s*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=d*_,t[1]=(s*l-f*n)*_,t[2]=(a*n-s*o)*_,t[3]=p*_,t[4]=(f*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=h*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Vr.makeScale(t,e)),this}rotate(t){return this.premultiply(Vr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Vr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Vr=new Qt;function Cl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zh(){let i=rr("canvas");return i.style.display="block",i}var pc={};function cs(i){i in pc||(pc[i]=!0,console.warn(i))}function Jh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function $h(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Kh(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var re={enabled:!0,workingColorSpace:ji,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===he&&(i.r=wn(i.r),i.g=wn(i.g),i.b=wn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===he&&(i.r=ki(i.r),i.g=ki(i.g),i.b=ki(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===kn?Nr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ki(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var mc=[.64,.33,.3,.6,.15,.06],gc=[.2126,.7152,.0722],_c=[.3127,.329],vc=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xc=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);re.define({[ji]:{primaries:mc,whitePoint:_c,transfer:Nr,toXYZ:vc,fromXYZ:xc,luminanceCoefficients:gc,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:mc,whitePoint:_c,transfer:he,toXYZ:vc,fromXYZ:xc,luminanceCoefficients:gc,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}});var Mi,ia=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Mi===void 0&&(Mi=rr("canvas")),Mi.width=t.width,Mi.height=t.height;let n=Mi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Mi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=rr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=wn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(wn(e[n]/255)*255):e[n]=wn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},jh=0,or=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jh++}),this.uuid=mi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Hr(s[o].image)):r.push(Hr(s[o]))}else r=Hr(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Hr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ia.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Qh=0,Oe=class i extends Yn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ai,s=ai,r=$e,o=ci,a=cn,c=An,l=i.DEFAULT_ANISOTROPY,f=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qh++}),this.uuid=mi(),this.name="",this.source=new or(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ml)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qn:t.x=t.x-Math.floor(t.x);break;case ai:t.x=t.x<0?0:1;break;case Ro:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qn:t.y=t.y-Math.floor(t.y);break;case ai:t.y=t.y<0?0:1;break;case Ro:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=ml;Oe.DEFAULT_ANISOTROPY=1;var _e=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],f=c[4],d=c[8],p=c[1],h=c[5],g=c[9],_=c[2],m=c[6],u=c[10];if(Math.abs(f-p)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+p)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+h+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,M=(h+1)/2,I=(u+1)/2,L=(f+p)/4,F=(d+_)/4,U=(g+m)/4;return y>M&&y>I?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=L/n,r=F/n):M>I?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=L/s,r=U/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=F/r,s=U/r),this.set(n,s,r,e),this}let E=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(p-f)*(p-f));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(d-_)/E,this.z=(p-f)/E,this.w=Math.acos((l+h+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sa=class extends Yn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Oe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new or(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends sa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ar=class extends Oe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ra=class extends Oe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ee=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],f=n[s+2],d=n[s+3],p=r[o+0],h=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=f,t[e+3]=d;return}if(a===1){t[e+0]=p,t[e+1]=h,t[e+2]=g,t[e+3]=_;return}if(d!==_||c!==p||l!==h||f!==g){let m=1-a,u=c*p+l*h+f*g+d*_,E=u>=0?1:-1,y=1-u*u;if(y>Number.EPSILON){let I=Math.sqrt(y),L=Math.atan2(I,u*E);m=Math.sin(m*L)/I,a=Math.sin(a*L)/I}let M=a*E;if(c=c*m+p*M,l=l*m+h*M,f=f*m+g*M,d=d*m+_*M,m===1-a){let I=1/Math.sqrt(c*c+l*l+f*f+d*d);c*=I,l*=I,f*=I,d*=I}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],f=n[s+3],d=r[o],p=r[o+1],h=r[o+2],g=r[o+3];return t[e]=a*g+f*d+c*h-l*p,t[e+1]=c*g+f*p+l*d-a*h,t[e+2]=l*g+f*h+a*p-c*d,t[e+3]=f*g-a*d-c*p-l*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),f=a(s/2),d=a(r/2),p=c(n/2),h=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=p*f*d+l*h*g,this._y=l*h*d-p*f*g,this._z=l*f*g+p*h*d,this._w=l*f*d-p*h*g;break;case"YXZ":this._x=p*f*d+l*h*g,this._y=l*h*d-p*f*g,this._z=l*f*g-p*h*d,this._w=l*f*d+p*h*g;break;case"ZXY":this._x=p*f*d-l*h*g,this._y=l*h*d+p*f*g,this._z=l*f*g+p*h*d,this._w=l*f*d-p*h*g;break;case"ZYX":this._x=p*f*d-l*h*g,this._y=l*h*d+p*f*g,this._z=l*f*g-p*h*d,this._w=l*f*d+p*h*g;break;case"YZX":this._x=p*f*d+l*h*g,this._y=l*h*d+p*f*g,this._z=l*f*g-p*h*d,this._w=l*f*d-p*h*g;break;case"XZY":this._x=p*f*d-l*h*g,this._y=l*h*d-p*f*g,this._z=l*f*g+p*h*d,this._w=l*f*d+p*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],f=e[6],d=e[10],p=n+a+d;if(p>0){let h=.5/Math.sqrt(p+1);this._w=.25/h,this._x=(f-c)*h,this._y=(r-l)*h,this._z=(o-s)*h}else if(n>a&&n>d){let h=2*Math.sqrt(1+n-a-d);this._w=(f-c)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+l)/h}else if(a>d){let h=2*Math.sqrt(1+a-n-d);this._w=(r-l)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(c+f)/h}else{let h=2*Math.sqrt(1+d-n-a);this._w=(o-s)/h,this._x=(r+l)/h,this._y=(c+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,f=e._w;return this._x=n*f+o*a+s*l-r*c,this._y=s*f+o*c+r*a-n*l,this._z=r*f+o*l+n*c-s*a,this._w=o*f-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let h=1-e;return this._w=h*o+e*this._w,this._x=h*n+e*this._x,this._y=h*s+e*this._y,this._z=h*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),f=Math.atan2(l,a),d=Math.sin((1-e)*f)/l,p=Math.sin(e*f)/l;return this._w=o*d+this._w*p,this._x=n*d+this._x*p,this._y=s*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),f=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*f,this.y=n+c*f+a*l-r*d,this.z=s+c*d+r*f-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Gr.copy(this).projectOnVector(t),this.sub(Gr)}reflect(t){return this.sub(Gr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gr=new X,yc=new Ee,Rn=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,sn):sn.fromBufferAttribute(r,o),sn.applyMatrix4(t.matrixWorld),this.expandByPoint(sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),As.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),As.copy(n.boundingBox)),As.applyMatrix4(t.matrixWorld),this.union(As)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,sn),sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ns),Cs.subVectors(this.max,ns),Si.subVectors(t.a,ns),bi.subVectors(t.b,ns),Ti.subVectors(t.c,ns),Un.subVectors(bi,Si),Nn.subVectors(Ti,bi),Kn.subVectors(Si,Ti);let e=[0,-Un.z,Un.y,0,-Nn.z,Nn.y,0,-Kn.z,Kn.y,Un.z,0,-Un.x,Nn.z,0,-Nn.x,Kn.z,0,-Kn.x,-Un.y,Un.x,0,-Nn.y,Nn.x,0,-Kn.y,Kn.x,0];return!Wr(e,Si,bi,Ti,Cs)||(e=[1,0,0,0,1,0,0,0,1],!Wr(e,Si,bi,Ti,Cs))?!1:(Rs.crossVectors(Un,Nn),e=[Rs.x,Rs.y,Rs.z],Wr(e,Si,bi,Ti,Cs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},vn=[new X,new X,new X,new X,new X,new X,new X,new X],sn=new X,As=new Rn,Si=new X,bi=new X,Ti=new X,Un=new X,Nn=new X,Kn=new X,ns=new X,Cs=new X,Rs=new X,jn=new X;function Wr(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){jn.fromArray(i,r);let a=s.x*Math.abs(jn.x)+s.y*Math.abs(jn.y)+s.z*Math.abs(jn.z),c=t.dot(jn),l=e.dot(jn),f=n.dot(jn);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}var tu=new Rn,is=new X,Xr=new X,li=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):tu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;is.subVectors(t,this.center);let e=is.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(is,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(is.copy(t.center).add(Xr)),this.expandByPoint(is.copy(t.center).sub(Xr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},xn=new X,qr=new X,Is=new X,Fn=new X,Yr=new X,Ps=new X,Zr=new X,cr=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xn.copy(this.origin).addScaledVector(this.direction,e),xn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){qr.copy(t).add(e).multiplyScalar(.5),Is.copy(e).sub(t).normalize(),Fn.copy(this.origin).sub(qr);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Is),a=Fn.dot(this.direction),c=-Fn.dot(Is),l=Fn.lengthSq(),f=Math.abs(1-o*o),d,p,h,g;if(f>0)if(d=o*c-a,p=o*a-c,g=r*f,d>=0)if(p>=-g)if(p<=g){let _=1/f;d*=_,p*=_,h=d*(d+o*p+2*a)+p*(o*d+p+2*c)+l}else p=r,d=Math.max(0,-(o*p+a)),h=-d*d+p*(p+2*c)+l;else p=-r,d=Math.max(0,-(o*p+a)),h=-d*d+p*(p+2*c)+l;else p<=-g?(d=Math.max(0,-(-o*r+a)),p=d>0?-r:Math.min(Math.max(-r,-c),r),h=-d*d+p*(p+2*c)+l):p<=g?(d=0,p=Math.min(Math.max(-r,-c),r),h=p*(p+2*c)+l):(d=Math.max(0,-(o*r+a)),p=d>0?r:Math.min(Math.max(-r,-c),r),h=-d*d+p*(p+2*c)+l);else p=o>0?-r:r,d=Math.max(0,-(o*p+a)),h=-d*d+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(qr).addScaledVector(Is,p),h}intersectSphere(t,e){xn.subVectors(t.center,this.origin);let n=xn.dot(this.direction),s=xn.dot(xn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),f>=0?(r=(t.min.y-p.y)*f,o=(t.max.y-p.y)*f):(r=(t.max.y-p.y)*f,o=(t.min.y-p.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-p.z)*d,c=(t.max.z-p.z)*d):(a=(t.max.z-p.z)*d,c=(t.min.z-p.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,xn)!==null}intersectTriangle(t,e,n,s,r){Yr.subVectors(e,t),Ps.subVectors(n,t),Zr.crossVectors(Yr,Ps);let o=this.direction.dot(Zr),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Fn.subVectors(this.origin,t);let c=a*this.direction.dot(Ps.crossVectors(Fn,Ps));if(c<0)return null;let l=a*this.direction.dot(Yr.cross(Fn));if(l<0||c+l>o)return null;let f=-a*Fn.dot(Zr);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class i{constructor(t,e,n,s,r,o,a,c,l,f,d,p,h,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,f,d,p,h,g,_,m)}set(t,e,n,s,r,o,a,c,l,f,d,p,h,g,_,m){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=f,u[10]=d,u[14]=p,u[3]=h,u[7]=g,u[11]=_,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ei.setFromMatrixColumn(t,0).length(),r=1/Ei.setFromMatrixColumn(t,1).length(),o=1/Ei.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let p=o*f,h=o*d,g=a*f,_=a*d;e[0]=c*f,e[4]=-c*d,e[8]=l,e[1]=h+g*l,e[5]=p-_*l,e[9]=-a*c,e[2]=_-p*l,e[6]=g+h*l,e[10]=o*c}else if(t.order==="YXZ"){let p=c*f,h=c*d,g=l*f,_=l*d;e[0]=p+_*a,e[4]=g*a-h,e[8]=o*l,e[1]=o*d,e[5]=o*f,e[9]=-a,e[2]=h*a-g,e[6]=_+p*a,e[10]=o*c}else if(t.order==="ZXY"){let p=c*f,h=c*d,g=l*f,_=l*d;e[0]=p-_*a,e[4]=-o*d,e[8]=g+h*a,e[1]=h+g*a,e[5]=o*f,e[9]=_-p*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let p=o*f,h=o*d,g=a*f,_=a*d;e[0]=c*f,e[4]=g*l-h,e[8]=p*l+_,e[1]=c*d,e[5]=_*l+p,e[9]=h*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let p=o*c,h=o*l,g=a*c,_=a*l;e[0]=c*f,e[4]=_-p*d,e[8]=g*d+h,e[1]=d,e[5]=o*f,e[9]=-a*f,e[2]=-l*f,e[6]=h*d+g,e[10]=p-_*d}else if(t.order==="XZY"){let p=o*c,h=o*l,g=a*c,_=a*l;e[0]=c*f,e[4]=-d,e[8]=l*f,e[1]=p*d+_,e[5]=o*f,e[9]=h*d-g,e[2]=g*d-h,e[6]=a*f,e[10]=_*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(eu,t,nu)}lookAt(t,e,n){let s=this.elements;return He.subVectors(t,e),He.lengthSq()===0&&(He.z=1),He.normalize(),On.crossVectors(n,He),On.lengthSq()===0&&(Math.abs(n.z)===1?He.x+=1e-4:He.z+=1e-4,He.normalize(),On.crossVectors(n,He)),On.normalize(),Ls.crossVectors(He,On),s[0]=On.x,s[4]=Ls.x,s[8]=He.x,s[1]=On.y,s[5]=Ls.y,s[9]=He.y,s[2]=On.z,s[6]=Ls.z,s[10]=He.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],f=n[1],d=n[5],p=n[9],h=n[13],g=n[2],_=n[6],m=n[10],u=n[14],E=n[3],y=n[7],M=n[11],I=n[15],L=s[0],F=s[4],U=s[8],C=s[12],S=s[1],O=s[5],q=s[9],P=s[13],B=s[2],G=s[6],H=s[10],rt=s[14],W=s[3],lt=s[7],xt=s[11],Tt=s[15];return r[0]=o*L+a*S+c*B+l*W,r[4]=o*F+a*O+c*G+l*lt,r[8]=o*U+a*q+c*H+l*xt,r[12]=o*C+a*P+c*rt+l*Tt,r[1]=f*L+d*S+p*B+h*W,r[5]=f*F+d*O+p*G+h*lt,r[9]=f*U+d*q+p*H+h*xt,r[13]=f*C+d*P+p*rt+h*Tt,r[2]=g*L+_*S+m*B+u*W,r[6]=g*F+_*O+m*G+u*lt,r[10]=g*U+_*q+m*H+u*xt,r[14]=g*C+_*P+m*rt+u*Tt,r[3]=E*L+y*S+M*B+I*W,r[7]=E*F+y*O+M*G+I*lt,r[11]=E*U+y*q+M*H+I*xt,r[15]=E*C+y*P+M*rt+I*Tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],f=t[2],d=t[6],p=t[10],h=t[14],g=t[3],_=t[7],m=t[11],u=t[15];return g*(+r*c*d-s*l*d-r*a*p+n*l*p+s*a*h-n*c*h)+_*(+e*c*h-e*l*p+r*o*p-s*o*h+s*l*f-r*c*f)+m*(+e*l*d-e*a*h-r*o*d+n*o*h+r*a*f-n*l*f)+u*(-s*a*f-e*c*d+e*a*p+s*o*d-n*o*p+n*c*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],d=t[9],p=t[10],h=t[11],g=t[12],_=t[13],m=t[14],u=t[15],E=d*m*l-_*p*l+_*c*h-a*m*h-d*c*u+a*p*u,y=g*p*l-f*m*l-g*c*h+o*m*h+f*c*u-o*p*u,M=f*_*l-g*d*l+g*a*h-o*_*h-f*a*u+o*d*u,I=g*d*c-f*_*c-g*a*p+o*_*p+f*a*m-o*d*m,L=e*E+n*y+s*M+r*I;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/L;return t[0]=E*F,t[1]=(_*p*r-d*m*r-_*s*h+n*m*h+d*s*u-n*p*u)*F,t[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*u+n*c*u)*F,t[3]=(d*c*r-a*p*r-d*s*l+n*p*l+a*s*h-n*c*h)*F,t[4]=y*F,t[5]=(f*m*r-g*p*r+g*s*h-e*m*h-f*s*u+e*p*u)*F,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*u-e*c*u)*F,t[7]=(o*p*r-f*c*r+f*s*l-e*p*l-o*s*h+e*c*h)*F,t[8]=M*F,t[9]=(g*d*r-f*_*r-g*n*h+e*_*h+f*n*u-e*d*u)*F,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*u+e*a*u)*F,t[11]=(f*a*r-o*d*r-f*n*l+e*d*l+o*n*h-e*a*h)*F,t[12]=I*F,t[13]=(f*_*s-g*d*s+g*n*p-e*_*p-f*n*m+e*d*m)*F,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*m-e*a*m)*F,t[15]=(o*d*s-f*a*s+f*n*c-e*d*c-o*n*p+e*a*p)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,f=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,f*a+n,f*c-s*o,0,l*c-s*a,f*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,f=o+o,d=a+a,p=r*l,h=r*f,g=r*d,_=o*f,m=o*d,u=a*d,E=c*l,y=c*f,M=c*d,I=n.x,L=n.y,F=n.z;return s[0]=(1-(_+u))*I,s[1]=(h+M)*I,s[2]=(g-y)*I,s[3]=0,s[4]=(h-M)*L,s[5]=(1-(p+u))*L,s[6]=(m+E)*L,s[7]=0,s[8]=(g+y)*F,s[9]=(m-E)*F,s[10]=(1-(p+_))*F,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ei.set(s[0],s[1],s[2]).length(),o=Ei.set(s[4],s[5],s[6]).length(),a=Ei.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],rn.copy(this);let l=1/r,f=1/o,d=1/a;return rn.elements[0]*=l,rn.elements[1]*=l,rn.elements[2]*=l,rn.elements[4]*=f,rn.elements[5]*=f,rn.elements[6]*=f,rn.elements[8]*=d,rn.elements[9]*=d,rn.elements[10]*=d,e.setFromRotationMatrix(rn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=En){let c=this.elements,l=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),h,g;if(a===En)h=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===sr)h=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=En){let c=this.elements,l=1/(e-t),f=1/(n-s),d=1/(o-r),p=(e+t)*l,h=(n+s)*f,g,_;if(a===En)g=(o+r)*d,_=-2*d;else if(a===sr)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*f,c[9]=0,c[13]=-h,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ei=new X,rn=new le,eu=new X(0,0,0),nu=new X(1,1,1),On=new X,Ls=new X,He=new X,Mc=new le,Sc=new Ee,Be=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],f=s[9],d=s[2],p=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Te(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Te(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Te(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Mc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sc.setFromEuler(this),this.setFromQuaternion(Sc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Be.DEFAULT_ORDER="XYZ";var _s=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},iu=0,bc=new X,wi=new Ee,yn=new le,Ds=new X,ss=new X,su=new X,ru=new Ee,Tc=new X(1,0,0),Ec=new X(0,1,0),wc=new X(0,0,1),Ac={type:"added"},ou={type:"removed"},Ai={type:"childadded",child:null},Jr={type:"childremoved",child:null},Ue=class i extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:iu++}),this.uuid=mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new Be,n=new Ee,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Qt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _s,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return wi.setFromAxisAngle(t,e),this.quaternion.multiply(wi),this}rotateOnWorldAxis(t,e){return wi.setFromAxisAngle(t,e),this.quaternion.premultiply(wi),this}rotateX(t){return this.rotateOnAxis(Tc,t)}rotateY(t){return this.rotateOnAxis(Ec,t)}rotateZ(t){return this.rotateOnAxis(wc,t)}translateOnAxis(t,e){return bc.copy(t).applyQuaternion(this.quaternion),this.position.add(bc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tc,t)}translateY(t){return this.translateOnAxis(Ec,t)}translateZ(t){return this.translateOnAxis(wc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ds.copy(t):Ds.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yn.lookAt(ss,Ds,this.up):yn.lookAt(Ds,ss,this.up),this.quaternion.setFromRotationMatrix(yn),s&&(yn.extractRotation(s.matrixWorld),wi.setFromRotationMatrix(yn),this.quaternion.premultiply(wi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ac),Ai.child=t,this.dispatchEvent(Ai),Ai.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ou),Jr.child=t,this.dispatchEvent(Jr),Jr.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ac),Ai.child=t,this.dispatchEvent(Ai),Ai.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,t,su),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,ru,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),f=o(t.images),d=o(t.shapes),p=o(t.skeletons),h=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let f=a[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ue.DEFAULT_UP=new X(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var on=new X,Mn=new X,$r=new X,Sn=new X,Ci=new X,Ri=new X,Cc=new X,Kr=new X,jr=new X,Qr=new X,to=new _e,eo=new _e,no=new _e,ri=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),on.subVectors(t,e),s.cross(on);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){on.subVectors(s,e),Mn.subVectors(n,e),$r.subVectors(t,e);let o=on.dot(on),a=on.dot(Mn),c=on.dot($r),l=Mn.dot(Mn),f=Mn.dot($r),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let p=1/d,h=(l*c-a*f)*p,g=(o*f-a*c)*p;return r.set(1-h-g,g,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Sn)===null?!1:Sn.x>=0&&Sn.y>=0&&Sn.x+Sn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Sn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Sn.x),c.addScaledVector(o,Sn.y),c.addScaledVector(a,Sn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return to.setScalar(0),eo.setScalar(0),no.setScalar(0),to.fromBufferAttribute(t,e),eo.fromBufferAttribute(t,n),no.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(to,r.x),o.addScaledVector(eo,r.y),o.addScaledVector(no,r.z),o}static isFrontFacing(t,e,n,s){return on.subVectors(n,e),Mn.subVectors(t,e),on.cross(Mn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return on.subVectors(this.c,this.b),Mn.subVectors(this.a,this.b),on.cross(Mn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ci.subVectors(s,n),Ri.subVectors(r,n),Kr.subVectors(t,n);let c=Ci.dot(Kr),l=Ri.dot(Kr);if(c<=0&&l<=0)return e.copy(n);jr.subVectors(t,s);let f=Ci.dot(jr),d=Ri.dot(jr);if(f>=0&&d<=f)return e.copy(s);let p=c*d-f*l;if(p<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(n).addScaledVector(Ci,o);Qr.subVectors(t,r);let h=Ci.dot(Qr),g=Ri.dot(Qr);if(g>=0&&h<=g)return e.copy(r);let _=h*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Ri,a);let m=f*g-h*d;if(m<=0&&d-f>=0&&h-g>=0)return Cc.subVectors(r,s),a=(d-f)/(d-f+(h-g)),e.copy(s).addScaledVector(Cc,a);let u=1/(m+_+p);return o=_*u,a=p*u,e.copy(n).addScaledVector(Ci,o).addScaledVector(Ri,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Rl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},Us={h:0,s:0,l:0};function io(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var te=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=re.workingColorSpace){if(t=Ka(t,1),e=Te(e,0,1),n=Te(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=io(o,r,t+1/3),this.g=io(o,r,t),this.b=io(o,r,t-1/3)}return re.toWorkingColorSpace(this,s),this}setStyle(t,e=Re){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Re){let n=Rl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wn(t.r),this.g=wn(t.g),this.b=wn(t.b),this}copyLinearToSRGB(t){return this.r=ki(t.r),this.g=ki(t.g),this.b=ki(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Re){return re.fromWorkingColorSpace(Ce.copy(this),t),Math.round(Te(Ce.r*255,0,255))*65536+Math.round(Te(Ce.g*255,0,255))*256+Math.round(Te(Ce.b*255,0,255))}getHexString(t=Re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.fromWorkingColorSpace(Ce.copy(this),e);let n=Ce.r,s=Ce.g,r=Ce.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,f=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=f<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=re.workingColorSpace){return re.fromWorkingColorSpace(Ce.copy(this),e),t.r=Ce.r,t.g=Ce.g,t.b=Ce.b,t}getStyle(t=Re){re.fromWorkingColorSpace(Ce.copy(this),t);let e=Ce.r,n=Ce.g,s=Ce.b;return t!==Re?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Bn),this.setHSL(Bn.h+t,Bn.s+e,Bn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Bn),t.getHSL(Us);let n=us(Bn.h,Us.h,e),s=us(Bn.s,Us.s,e),r=us(Bn.l,Us.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ce=new te;te.NAMES=Rl;var au=0,hi=class extends Yn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:au++}),this.uuid=mi(),this.name="",this.blending=Bi,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vo,this.blendDst=xo,this.blendEquation=si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Hi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yi,this.stencilZFail=yi,this.stencilZPass=yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bi&&(n.blending=this.blending),this.side!==Xn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==vo&&(n.blendSrc=this.blendSrc),this.blendDst!==xo&&(n.blendDst=this.blendDst),this.blendEquation!==si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},In=class extends hi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Be,this.combine=Ga,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var xe=new X,Ns=new wt,Xe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=uc,this.updateRanges=[],this.gpuType=pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ns.fromBufferAttribute(this,e),Ns.applyMatrix3(t),this.setXY(e,Ns.x,Ns.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix3(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix4(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyNormalMatrix(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.transformDirection(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ni(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ni(e,this.array)),e}setX(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ni(e,this.array)),e}setY(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ni(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ni(e,this.array)),e}setW(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array),r=Pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==uc&&(t.usage=this.usage),t}};var lr=class extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var hr=class extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ie=class extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},cu=0,Je=new le,so=new Ue,Ii=new X,Ge=new Rn,rs=new Rn,be=new X,ye=class i extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cu++}),this.uuid=mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cl(t)?hr:lr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Je.makeRotationFromQuaternion(t),this.applyMatrix4(Je),this}rotateX(t){return Je.makeRotationX(t),this.applyMatrix4(Je),this}rotateY(t){return Je.makeRotationY(t),this.applyMatrix4(Je),this}rotateZ(t){return Je.makeRotationZ(t),this.applyMatrix4(Je),this}translate(t,e,n){return Je.makeTranslation(t,e,n),this.applyMatrix4(Je),this}scale(t,e,n){return Je.makeScale(t,e,n),this.applyMatrix4(Je),this}lookAt(t){return so.lookAt(t),so.updateMatrix(),this.applyMatrix4(so.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ii).negate(),this.translate(Ii.x,Ii.y,Ii.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ie(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ge.setFromBufferAttribute(r),this.morphTargetsRelative?(be.addVectors(this.boundingBox.min,Ge.min),this.boundingBox.expandByPoint(be),be.addVectors(this.boundingBox.max,Ge.max),this.boundingBox.expandByPoint(be)):(this.boundingBox.expandByPoint(Ge.min),this.boundingBox.expandByPoint(Ge.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(Ge.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];rs.setFromBufferAttribute(a),this.morphTargetsRelative?(be.addVectors(Ge.min,rs.min),Ge.expandByPoint(be),be.addVectors(Ge.max,rs.max),Ge.expandByPoint(be)):(Ge.expandByPoint(rs.min),Ge.expandByPoint(rs.max))}Ge.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(be));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)be.fromBufferAttribute(a,l),c&&(Ii.fromBufferAttribute(t,l),be.add(Ii)),s=Math.max(s,n.distanceToSquared(be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let U=0;U<n.count;U++)a[U]=new X,c[U]=new X;let l=new X,f=new X,d=new X,p=new wt,h=new wt,g=new wt,_=new X,m=new X;function u(U,C,S){l.fromBufferAttribute(n,U),f.fromBufferAttribute(n,C),d.fromBufferAttribute(n,S),p.fromBufferAttribute(r,U),h.fromBufferAttribute(r,C),g.fromBufferAttribute(r,S),f.sub(l),d.sub(l),h.sub(p),g.sub(p);let O=1/(h.x*g.y-g.x*h.y);isFinite(O)&&(_.copy(f).multiplyScalar(g.y).addScaledVector(d,-h.y).multiplyScalar(O),m.copy(d).multiplyScalar(h.x).addScaledVector(f,-g.x).multiplyScalar(O),a[U].add(_),a[C].add(_),a[S].add(_),c[U].add(m),c[C].add(m),c[S].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let U=0,C=E.length;U<C;++U){let S=E[U],O=S.start,q=S.count;for(let P=O,B=O+q;P<B;P+=3)u(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let y=new X,M=new X,I=new X,L=new X;function F(U){I.fromBufferAttribute(s,U),L.copy(I);let C=a[U];y.copy(C),y.sub(I.multiplyScalar(I.dot(C))).normalize(),M.crossVectors(L,C);let O=M.dot(c[U])<0?-1:1;o.setXYZW(U,y.x,y.y,y.z,O)}for(let U=0,C=E.length;U<C;++U){let S=E[U],O=S.start,q=S.count;for(let P=O,B=O+q;P<B;P+=3)F(t.getX(P+0)),F(t.getX(P+1)),F(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,h=n.count;p<h;p++)n.setXYZ(p,0,0,0);let s=new X,r=new X,o=new X,a=new X,c=new X,l=new X,f=new X,d=new X;if(t)for(let p=0,h=t.count;p<h;p+=3){let g=t.getX(p+0),_=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),f.subVectors(o,r),d.subVectors(s,r),f.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(f),c.add(f),l.add(f),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,h=e.count;p<h;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),f.subVectors(o,r),d.subVectors(s,r),f.cross(d),n.setXYZ(p+0,f.x,f.y,f.z),n.setXYZ(p+1,f.x,f.y,f.z),n.setXYZ(p+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)be.fromBufferAttribute(t,e),be.normalize(),t.setXYZ(e,be.x,be.y,be.z)}toNonIndexed(){function t(a,c){let l=a.array,f=a.itemSize,d=a.normalized,p=new l.constructor(c.length*f),h=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?h=c[_]*a.data.stride+a.offset:h=c[_]*f;for(let u=0;u<f;u++)p[g++]=l[h++]}return new Xe(p,f,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let f=0,d=l.length;f<d;f++){let p=l[f],h=t(p,n);c.push(h)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let d=0,p=l.length;d<p;d++){let h=l[d];f.push(h.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(e))}let r=t.morphAttributes;for(let l in r){let f=[],d=r[l];for(let p=0,h=d.length;p<h;p++)f.push(d[p].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,f=o.length;l<f;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rc=new le,Qn=new cr,Fs=new li,Ic=new X,Os=new X,Bs=new X,zs=new X,ro=new X,ks=new X,Pc=new X,Vs=new X,me=class extends Ue{constructor(t=new ye,e=new In){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ks.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let f=a[c],d=r[c];f!==0&&(ro.fromBufferAttribute(d,t),o?ks.addScaledVector(ro,f):ks.addScaledVector(ro.sub(e),f))}e.add(ks)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fs.copy(n.boundingSphere),Fs.applyMatrix4(r),Qn.copy(t.ray).recast(t.near),!(Fs.containsPoint(Qn.origin)===!1&&(Qn.intersectSphere(Fs,Ic)===null||Qn.origin.distanceToSquared(Ic)>(t.far-t.near)**2))&&(Rc.copy(r).invert(),Qn.copy(t.ray).applyMatrix4(Rc),!(n.boundingBox!==null&&Qn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Qn)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,p=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=p.length;g<_;g++){let m=p[g],u=o[m.materialIndex],E=Math.max(m.start,h.start),y=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let M=E,I=y;M<I;M+=3){let L=a.getX(M),F=a.getX(M+1),U=a.getX(M+2);s=Hs(this,u,t,n,l,f,d,L,F,U),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,h.start),_=Math.min(a.count,h.start+h.count);for(let m=g,u=_;m<u;m+=3){let E=a.getX(m),y=a.getX(m+1),M=a.getX(m+2);s=Hs(this,o,t,n,l,f,d,E,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=p.length;g<_;g++){let m=p[g],u=o[m.materialIndex],E=Math.max(m.start,h.start),y=Math.min(c.count,Math.min(m.start+m.count,h.start+h.count));for(let M=E,I=y;M<I;M+=3){let L=M,F=M+1,U=M+2;s=Hs(this,u,t,n,l,f,d,L,F,U),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,h.start),_=Math.min(c.count,h.start+h.count);for(let m=g,u=_;m<u;m+=3){let E=m,y=m+1,M=m+2;s=Hs(this,o,t,n,l,f,d,E,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function lu(i,t,e,n,s,r,o,a){let c;if(t.side===Ie?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Xn,a),c===null)return null;Vs.copy(a),Vs.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Vs);return l<e.near||l>e.far?null:{distance:l,point:Vs.clone(),object:i}}function Hs(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Os),i.getVertexPosition(c,Bs),i.getVertexPosition(l,zs);let f=lu(i,t,e,n,Os,Bs,zs,Pc);if(f){let d=new X;ri.getBarycoord(Pc,Os,Bs,zs,d),s&&(f.uv=ri.getInterpolatedAttribute(s,a,c,l,d,new wt)),r&&(f.uv1=ri.getInterpolatedAttribute(r,a,c,l,d,new wt)),o&&(f.normal=ri.getInterpolatedAttribute(o,a,c,l,d,new X),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new X,materialIndex:0};ri.getNormal(Os,Bs,zs,p.normal),f.face=p,f.barycoord=d}return f}var ui=class i extends ye{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],f=[],d=[],p=0,h=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(f,3)),this.setAttribute("uv",new ie(d,2));function g(_,m,u,E,y,M,I,L,F,U,C){let S=M/F,O=I/U,q=M/2,P=I/2,B=L/2,G=F+1,H=U+1,rt=0,W=0,lt=new X;for(let xt=0;xt<H;xt++){let Tt=xt*O-P;for(let Ct=0;Ct<G;Ct++){let At=Ct*S-q;lt[_]=At*E,lt[m]=Tt*y,lt[u]=B,l.push(lt.x,lt.y,lt.z),lt[_]=0,lt[m]=0,lt[u]=L>0?1:-1,f.push(lt.x,lt.y,lt.z),d.push(Ct/F),d.push(1-xt/U),rt+=1}}for(let xt=0;xt<U;xt++)for(let Tt=0;Tt<F;Tt++){let Ct=p+Tt+G*xt,At=p+Tt+G*(xt+1),ot=p+(Tt+1)+G*(xt+1),gt=p+(Tt+1)+G*xt;c.push(Ct,At,gt),c.push(At,ot,gt),W+=6}a.addGroup(h,W,C),h+=W,p+=rt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Yi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Le(i){let t={};for(let e=0;e<i.length;e++){let n=Yi(i[e]);for(let s in n)t[s]=n[s]}return t}function hu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Il(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var uu={clone:Yi,merge:Le},fu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,du=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ze=class extends hi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fu,this.fragmentShader=du,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Yi(t.uniforms),this.uniformsGroups=hu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ur=class extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=En}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zn=new X,Lc=new wt,Dc=new wt,De=class extends ur{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=gs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(hs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gs*2*Math.atan(Math.tan(hs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zn.x,zn.y).multiplyScalar(-t/zn.z),zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zn.x,zn.y).multiplyScalar(-t/zn.z)}getViewSize(t,e){return this.getViewBounds(t,Lc,Dc),e.subVectors(Dc,Lc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(hs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Pi=-90,Li=1,oa=class extends Ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new De(Pi,Li,t,e);s.layers=this.layers,this.add(s);let r=new De(Pi,Li,t,e);r.layers=this.layers,this.add(r);let o=new De(Pi,Li,t,e);o.layers=this.layers,this.add(o);let a=new De(Pi,Li,t,e);a.layers=this.layers,this.add(a);let c=new De(Pi,Li,t,e);c.layers=this.layers,this.add(c);let l=new De(Pi,Li,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===En)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,f]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,f),t.setRenderTarget(d,p,h),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},fr=class extends Oe{constructor(t,e,n,s,r,o,a,c,l,f){t=t!==void 0?t:[],e=e!==void 0?e:Gi,super(t,e,n,s,r,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},aa=class extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new fr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:$e}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ui(5,5,5),r=new ze({name:"CubemapFromEquirect",uniforms:Yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ie,blending:Hn});r.uniforms.tEquirect.value=e;let o=new me(s,r),a=e.minFilter;return e.minFilter===ci&&(e.minFilter=$e),new oa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},oo=new X,pu=new X,mu=new Qt,an=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=oo.subVectors(n,e).cross(pu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(oo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||mu.getNormalMatrix(t),s=this.coplanarPoint(oo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ti=new li,Gs=new X,vs=class{constructor(t=new an,e=new an,n=new an,s=new an,r=new an,o=new an){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=En){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],f=s[5],d=s[6],p=s[7],h=s[8],g=s[9],_=s[10],m=s[11],u=s[12],E=s[13],y=s[14],M=s[15];if(n[0].setComponents(c-r,p-l,m-h,M-u).normalize(),n[1].setComponents(c+r,p+l,m+h,M+u).normalize(),n[2].setComponents(c+o,p+f,m+g,M+E).normalize(),n[3].setComponents(c-o,p-f,m-g,M-E).normalize(),n[4].setComponents(c-a,p-d,m-_,M-y).normalize(),e===En)n[5].setComponents(c+a,p+d,m+_,M+y).normalize();else if(e===sr)n[5].setComponents(a,d,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ti.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ti.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ti)}intersectsSprite(t){return ti.center.set(0,0,0),ti.radius=.7071067811865476,ti.applyMatrix4(t.matrixWorld),this.intersectsSphere(ti)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Gs.x=s.normal.x>0?t.max.x:t.min.x,Gs.y=s.normal.y>0?t.max.y:t.min.y,Gs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Gs)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Pl(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function gu(i){let t=new WeakMap;function e(a,c){let l=a.array,f=a.usage,d=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,f),a.onUploadCallback();let h;if(l instanceof Float32Array)h=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=i.SHORT;else if(l instanceof Uint32Array)h=i.UNSIGNED_INT;else if(l instanceof Int32Array)h=i.INT;else if(l instanceof Int8Array)h=i.BYTE;else if(l instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let f=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,f);else{d.sort((h,g)=>h.start-g.start);let p=0;for(let h=1;h<d.length;h++){let g=d[p],_=d[h];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++p,d[p]=_)}d.length=p+1;for(let h=0,g=d.length;h<g;h++){let _=d[h];i.bufferSubData(l,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var mn=class i extends ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,f=c+1,d=t/a,p=e/c,h=[],g=[],_=[],m=[];for(let u=0;u<f;u++){let E=u*p-o;for(let y=0;y<l;y++){let M=y*d-r;g.push(M,-E,0),_.push(0,0,1),m.push(y/a),m.push(1-u/c)}}for(let u=0;u<c;u++)for(let E=0;E<a;E++){let y=E+l*u,M=E+l*(u+1),I=E+1+l*(u+1),L=E+1+l*u;h.push(y,M,L),h.push(M,I,L)}this.setIndex(h),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(_,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},_u=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vu=`#ifdef USE_ALPHAHASH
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
#endif`,xu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Su=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bu=`#ifdef USE_AOMAP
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
#endif`,Tu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Eu=`#ifdef USE_BATCHING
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
#endif`,wu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Au=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ru=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Iu=`#ifdef USE_IRIDESCENCE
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
#endif`,Pu=`#ifdef USE_BUMPMAP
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
#endif`,Lu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Du=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Uu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ou=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ku=`#define PI 3.141592653589793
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
} // validated`,Vu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hu=`vec3 transformedNormal = objectNormal;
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
#endif`,Gu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ju=`#ifdef USE_ENVMAP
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
#endif`,$u=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ku=`#ifdef USE_ENVMAP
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
#endif`,ju=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qu=`#ifdef USE_ENVMAP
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
#endif`,tf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ef=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rf=`#ifdef USE_GRADIENTMAP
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
}`,of=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,af=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lf=`uniform bool receiveShadow;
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
#endif`,hf=`#ifdef USE_ENVMAP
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
#endif`,uf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,df=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mf=`PhysicalMaterial material;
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
#endif`,gf=`struct PhysicalMaterial {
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
}`,_f=`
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
#endif`,vf=`#if defined( RE_IndirectDiffuse )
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
#endif`,xf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ef=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Af=`#if defined( USE_POINTS_UV )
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
#endif`,Cf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,If=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Df=`#ifdef USE_MORPHTARGETS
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
#endif`,Uf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ff=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Of=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,kf=`#ifdef USE_NORMALMAP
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
#endif`,Vf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$f=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,td=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ed=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nd=`float getShadowMask() {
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
}`,id=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sd=`#ifdef USE_SKINNING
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
#endif`,rd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,od=`#ifdef USE_SKINNING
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
#endif`,ad=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ld=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ud=`#ifdef USE_TRANSMISSION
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
#endif`,fd=`#ifdef USE_TRANSMISSION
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
#endif`,dd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,md=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_d=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vd=`uniform sampler2D t2D;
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
}`,xd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Md=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bd=`#include <common>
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
}`,Td=`#if DEPTH_PACKING == 3200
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
}`,Ed=`#define DISTANCE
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
}`,wd=`#define DISTANCE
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
}`,Ad=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rd=`uniform float scale;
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
}`,Pd=`#include <common>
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
}`,Ld=`uniform vec3 diffuse;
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
}`,Dd=`#define LAMBERT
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
}`,Ud=`#define LAMBERT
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
}`,Nd=`#define MATCAP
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
}`,Fd=`#define MATCAP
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
}`,Od=`#define NORMAL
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
}`,Bd=`#define NORMAL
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
}`,zd=`#define PHONG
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
}`,kd=`#define PHONG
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
}`,Vd=`#define STANDARD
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
}`,Hd=`#define STANDARD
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
}`,Gd=`#define TOON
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
}`,Wd=`#define TOON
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
}`,Xd=`uniform float size;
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
}`,qd=`uniform vec3 diffuse;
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
}`,Yd=`#include <common>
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
}`,Zd=`uniform vec3 color;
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
}`,Jd=`uniform float rotation;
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
}`,$d=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:_u,alphahash_pars_fragment:vu,alphamap_fragment:xu,alphamap_pars_fragment:yu,alphatest_fragment:Mu,alphatest_pars_fragment:Su,aomap_fragment:bu,aomap_pars_fragment:Tu,batching_pars_vertex:Eu,batching_vertex:wu,begin_vertex:Au,beginnormal_vertex:Cu,bsdfs:Ru,iridescence_fragment:Iu,bumpmap_pars_fragment:Pu,clipping_planes_fragment:Lu,clipping_planes_pars_fragment:Du,clipping_planes_pars_vertex:Uu,clipping_planes_vertex:Nu,color_fragment:Fu,color_pars_fragment:Ou,color_pars_vertex:Bu,color_vertex:zu,common:ku,cube_uv_reflection_fragment:Vu,defaultnormal_vertex:Hu,displacementmap_pars_vertex:Gu,displacementmap_vertex:Wu,emissivemap_fragment:Xu,emissivemap_pars_fragment:qu,colorspace_fragment:Yu,colorspace_pars_fragment:Zu,envmap_fragment:Ju,envmap_common_pars_fragment:$u,envmap_pars_fragment:Ku,envmap_pars_vertex:ju,envmap_physical_pars_fragment:hf,envmap_vertex:Qu,fog_vertex:tf,fog_pars_vertex:ef,fog_fragment:nf,fog_pars_fragment:sf,gradientmap_pars_fragment:rf,lightmap_pars_fragment:of,lights_lambert_fragment:af,lights_lambert_pars_fragment:cf,lights_pars_begin:lf,lights_toon_fragment:uf,lights_toon_pars_fragment:ff,lights_phong_fragment:df,lights_phong_pars_fragment:pf,lights_physical_fragment:mf,lights_physical_pars_fragment:gf,lights_fragment_begin:_f,lights_fragment_maps:vf,lights_fragment_end:xf,logdepthbuf_fragment:yf,logdepthbuf_pars_fragment:Mf,logdepthbuf_pars_vertex:Sf,logdepthbuf_vertex:bf,map_fragment:Tf,map_pars_fragment:Ef,map_particle_fragment:wf,map_particle_pars_fragment:Af,metalnessmap_fragment:Cf,metalnessmap_pars_fragment:Rf,morphinstance_vertex:If,morphcolor_vertex:Pf,morphnormal_vertex:Lf,morphtarget_pars_vertex:Df,morphtarget_vertex:Uf,normal_fragment_begin:Nf,normal_fragment_maps:Ff,normal_pars_fragment:Of,normal_pars_vertex:Bf,normal_vertex:zf,normalmap_pars_fragment:kf,clearcoat_normal_fragment_begin:Vf,clearcoat_normal_fragment_maps:Hf,clearcoat_pars_fragment:Gf,iridescence_pars_fragment:Wf,opaque_fragment:Xf,packing:qf,premultiplied_alpha_fragment:Yf,project_vertex:Zf,dithering_fragment:Jf,dithering_pars_fragment:$f,roughnessmap_fragment:Kf,roughnessmap_pars_fragment:jf,shadowmap_pars_fragment:Qf,shadowmap_pars_vertex:td,shadowmap_vertex:ed,shadowmask_pars_fragment:nd,skinbase_vertex:id,skinning_pars_vertex:sd,skinning_vertex:rd,skinnormal_vertex:od,specularmap_fragment:ad,specularmap_pars_fragment:cd,tonemapping_fragment:ld,tonemapping_pars_fragment:hd,transmission_fragment:ud,transmission_pars_fragment:fd,uv_pars_fragment:dd,uv_pars_vertex:pd,uv_vertex:md,worldpos_vertex:gd,background_vert:_d,background_frag:vd,backgroundCube_vert:xd,backgroundCube_frag:yd,cube_vert:Md,cube_frag:Sd,depth_vert:bd,depth_frag:Td,distanceRGBA_vert:Ed,distanceRGBA_frag:wd,equirect_vert:Ad,equirect_frag:Cd,linedashed_vert:Rd,linedashed_frag:Id,meshbasic_vert:Pd,meshbasic_frag:Ld,meshlambert_vert:Dd,meshlambert_frag:Ud,meshmatcap_vert:Nd,meshmatcap_frag:Fd,meshnormal_vert:Od,meshnormal_frag:Bd,meshphong_vert:zd,meshphong_frag:kd,meshphysical_vert:Vd,meshphysical_frag:Hd,meshtoon_vert:Gd,meshtoon_frag:Wd,points_vert:Xd,points_frag:qd,shadow_vert:Yd,shadow_frag:Zd,sprite_vert:Jd,sprite_frag:$d},Ft={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},dn={basic:{uniforms:Le([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:Le([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new te(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:Le([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:Le([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:Le([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new te(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:Le([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:Le([Ft.points,Ft.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:Le([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:Le([Ft.common,Ft.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:Le([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:Le([Ft.sprite,Ft.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:Le([Ft.common,Ft.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:Le([Ft.lights,Ft.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};dn.physical={uniforms:Le([dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var Ws={r:0,b:0,g:0},ei=new Be,Kd=new le;function jd(i,t,e,n,s,r,o){let a=new te(0),c=r===!0?0:1,l,f,d=null,p=0,h=null;function g(E){let y=E.isScene===!0?E.background:null;return y&&y.isTexture&&(y=(E.backgroundBlurriness>0?e:t).get(y)),y}function _(E){let y=!1,M=g(E);M===null?u(a,c):M&&M.isColor&&(u(M,1),y=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,y){let M=g(y);M&&(M.isCubeTexture||M.mapping===Ur)?(f===void 0&&(f=new me(new ui(1,1,1),new ze({name:"BackgroundCubeMaterial",uniforms:Yi(dn.backgroundCube.uniforms),vertexShader:dn.backgroundCube.vertexShader,fragmentShader:dn.backgroundCube.fragmentShader,side:Ie,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(I,L,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),ei.copy(y.backgroundRotation),ei.x*=-1,ei.y*=-1,ei.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ei.y*=-1,ei.z*=-1),f.material.uniforms.envMap.value=M,f.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Kd.makeRotationFromEuler(ei)),f.material.toneMapped=re.getTransfer(M.colorSpace)!==he,(d!==M||p!==M.version||h!==i.toneMapping)&&(f.material.needsUpdate=!0,d=M,p=M.version,h=i.toneMapping),f.layers.enableAll(),E.unshift(f,f.geometry,f.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new me(new mn(2,2),new ze({name:"BackgroundMaterial",uniforms:Yi(dn.background.uniforms),vertexShader:dn.background.vertexShader,fragmentShader:dn.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=re.getTransfer(M.colorSpace)!==he,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||p!==M.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,d=M,p=M.version,h=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function u(E,y){E.getRGB(Ws,Il(i)),n.buffers.color.setClear(Ws.r,Ws.g,Ws.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(E,y=1){a.set(E),c=y,u(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,u(a,c)},render:_,addToRenderList:m}}function Qd(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(S,O,q,P,B){let G=!1,H=d(P,q,O);r!==H&&(r=H,l(r.object)),G=h(S,P,q,B),G&&g(S,P,q,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,M(S,O,q,P),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function f(S){return i.deleteVertexArray(S)}function d(S,O,q){let P=q.wireframe===!0,B=n[S.id];B===void 0&&(B={},n[S.id]=B);let G=B[O.id];G===void 0&&(G={},B[O.id]=G);let H=G[P];return H===void 0&&(H=p(c()),G[P]=H),H}function p(S){let O=[],q=[],P=[];for(let B=0;B<e;B++)O[B]=0,q[B]=0,P[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:q,attributeDivisors:P,object:S,attributes:{},index:null}}function h(S,O,q,P){let B=r.attributes,G=O.attributes,H=0,rt=q.getAttributes();for(let W in rt)if(rt[W].location>=0){let xt=B[W],Tt=G[W];if(Tt===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(Tt=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(Tt=S.instanceColor)),xt===void 0||xt.attribute!==Tt||Tt&&xt.data!==Tt.data)return!0;H++}return r.attributesNum!==H||r.index!==P}function g(S,O,q,P){let B={},G=O.attributes,H=0,rt=q.getAttributes();for(let W in rt)if(rt[W].location>=0){let xt=G[W];xt===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(xt=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(xt=S.instanceColor));let Tt={};Tt.attribute=xt,xt&&xt.data&&(Tt.data=xt.data),B[W]=Tt,H++}r.attributes=B,r.attributesNum=H,r.index=P}function _(){let S=r.newAttributes;for(let O=0,q=S.length;O<q;O++)S[O]=0}function m(S){u(S,0)}function u(S,O){let q=r.newAttributes,P=r.enabledAttributes,B=r.attributeDivisors;q[S]=1,P[S]===0&&(i.enableVertexAttribArray(S),P[S]=1),B[S]!==O&&(i.vertexAttribDivisor(S,O),B[S]=O)}function E(){let S=r.newAttributes,O=r.enabledAttributes;for(let q=0,P=O.length;q<P;q++)O[q]!==S[q]&&(i.disableVertexAttribArray(q),O[q]=0)}function y(S,O,q,P,B,G,H){H===!0?i.vertexAttribIPointer(S,O,q,B,G):i.vertexAttribPointer(S,O,q,P,B,G)}function M(S,O,q,P){_();let B=P.attributes,G=q.getAttributes(),H=O.defaultAttributeValues;for(let rt in G){let W=G[rt];if(W.location>=0){let lt=B[rt];if(lt===void 0&&(rt==="instanceMatrix"&&S.instanceMatrix&&(lt=S.instanceMatrix),rt==="instanceColor"&&S.instanceColor&&(lt=S.instanceColor)),lt!==void 0){let xt=lt.normalized,Tt=lt.itemSize,Ct=t.get(lt);if(Ct===void 0)continue;let At=Ct.buffer,ot=Ct.type,gt=Ct.bytesPerElement,Mt=ot===i.INT||ot===i.UNSIGNED_INT||lt.gpuType===Wa;if(lt.isInterleavedBufferAttribute){let pt=lt.data,Et=pt.stride,Lt=lt.offset;if(pt.isInstancedInterleavedBuffer){for(let Pt=0;Pt<W.locationSize;Pt++)u(W.location+Pt,pt.meshPerAttribute);S.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Pt=0;Pt<W.locationSize;Pt++)m(W.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,At);for(let Pt=0;Pt<W.locationSize;Pt++)y(W.location+Pt,Tt/W.locationSize,ot,xt,Et*gt,(Lt+Tt/W.locationSize*Pt)*gt,Mt)}else{if(lt.isInstancedBufferAttribute){for(let pt=0;pt<W.locationSize;pt++)u(W.location+pt,lt.meshPerAttribute);S.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let pt=0;pt<W.locationSize;pt++)m(W.location+pt);i.bindBuffer(i.ARRAY_BUFFER,At);for(let pt=0;pt<W.locationSize;pt++)y(W.location+pt,Tt/W.locationSize,ot,xt,Tt*gt,Tt/W.locationSize*pt*gt,Mt)}}else if(H!==void 0){let xt=H[rt];if(xt!==void 0)switch(xt.length){case 2:i.vertexAttrib2fv(W.location,xt);break;case 3:i.vertexAttrib3fv(W.location,xt);break;case 4:i.vertexAttrib4fv(W.location,xt);break;default:i.vertexAttrib1fv(W.location,xt)}}}}E()}function I(){U();for(let S in n){let O=n[S];for(let q in O){let P=O[q];for(let B in P)f(P[B].object),delete P[B];delete O[q]}delete n[S]}}function L(S){if(n[S.id]===void 0)return;let O=n[S.id];for(let q in O){let P=O[q];for(let B in P)f(P[B].object),delete P[B];delete O[q]}delete n[S.id]}function F(S){for(let O in n){let q=n[O];if(q[S.id]===void 0)continue;let P=q[S.id];for(let B in P)f(P[B].object),delete P[B];delete q[S.id]}}function U(){C(),o=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:C,dispose:I,releaseStatesOfGeometry:L,releaseStatesOfProgram:F,initAttributes:_,enableAttribute:m,disableUnusedAttributes:E}}function tp(i,t,e){let n;function s(l){n=l}function r(l,f){i.drawArrays(n,l,f),e.update(f,n,1)}function o(l,f,d){d!==0&&(i.drawArraysInstanced(n,l,f,d),e.update(f,n,d))}function a(l,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,f,0,d);let h=0;for(let g=0;g<d;g++)h+=f[g];e.update(h,n,1)}function c(l,f,d,p){if(d===0)return;let h=t.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<l.length;g++)o(l[g],f[g],p[g]);else{h.multiDrawArraysInstancedWEBGL(n,l,0,f,0,p,0,d);let g=0;for(let _=0;_<d;_++)g+=f[_]*p[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ep(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let F=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(F){return!(F!==cn&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(F){let U=F===Ts&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(F!==An&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==pn&&!U)}function c(F){if(F==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let d=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:p,maxTextures:h,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:E,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:I,maxSamples:L}}function np(i){let t=this,e=null,n=0,s=!1,r=!1,o=new an,a=new Qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let h=d.length!==0||p||n!==0||s;return s=p,n=d.length,h},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=f(d,p,0)},this.setState=function(d,p,h){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,u=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?f(null):l();else{let E=r?0:n,y=E*4,M=u.clippingState||null;c.value=M,M=f(g,p,y,h);for(let I=0;I!==y;++I)M[I]=e[I];u.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(d,p,h,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let u=h+_*4,E=p.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<u)&&(m=new Float32Array(u));for(let y=0,M=h;y!==_;++y,M+=4)o.copy(d[y]).applyMatrix4(E,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function ip(i){let t=new WeakMap;function e(o,a){return a===Ao?o.mapping=Gi:a===Co&&(o.mapping=Wi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ao||a===Co)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new aa(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Zi=class extends ur{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fi=4,Uc=[.125,.215,.35,.446,.526,.582],oi=20,ao=new Zi,Nc=new te,co=null,lo=0,ho=0,uo=!1,ii=(1+Math.sqrt(5))/2,Di=1/ii,Fc=[new X(-ii,Di,0),new X(ii,Di,0),new X(-Di,0,ii),new X(Di,0,ii),new X(0,ii,-Di),new X(0,ii,Di),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],dr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){co=this._renderer.getRenderTarget(),lo=this._renderer.getActiveCubeFace(),ho=this._renderer.getActiveMipmapLevel(),uo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(co,lo,ho),this._renderer.xr.enabled=uo,t.scissorTest=!1,Xs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Gi||t.mapping===Wi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),co=this._renderer.getRenderTarget(),lo=this._renderer.getActiveCubeFace(),ho=this._renderer.getActiveMipmapLevel(),uo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:$e,minFilter:$e,generateMipmaps:!1,type:Ts,format:cn,colorSpace:ji,depthBuffer:!1},s=Oc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Oc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sp(r)),this._blurMaterial=rp(r,t,e)}return s}_compileMaterial(t){let e=new me(this._lodPlanes[0],t);this._renderer.compile(e,ao)}_sceneToCubeUV(t,e,n,s){let a=new De(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,p=f.toneMapping;f.getClearColor(Nc),f.toneMapping=Gn,f.autoClear=!1;let h=new In({name:"PMREM.Background",side:Ie,depthWrite:!1,depthTest:!1}),g=new me(new ui,h),_=!1,m=t.background;m?m.isColor&&(h.color.copy(m),t.background=null,_=!0):(h.color.copy(Nc),_=!0);for(let u=0;u<6;u++){let E=u%3;E===0?(a.up.set(0,c[u],0),a.lookAt(l[u],0,0)):E===1?(a.up.set(0,0,c[u]),a.lookAt(0,l[u],0)):(a.up.set(0,c[u],0),a.lookAt(0,0,l[u]));let y=this._cubeSize;Xs(s,E*y,u>2?y:0,y,y),f.setRenderTarget(s),_&&f.render(g,a),f.render(t,a)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=p,f.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Gi||t.mapping===Wi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=zc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bc());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new me(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Xs(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,ao)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Fc[(s-r-1)%Fc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,d=new me(this._lodPlanes[s],l),p=l.uniforms,h=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*oi-1),_=r/g,m=isFinite(r)?1+Math.floor(f*_):oi;m>oi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${oi}`);let u=[],E=0;for(let F=0;F<oi;++F){let U=F/_,C=Math.exp(-U*U/2);u.push(C),F===0?E+=C:F<m&&(E+=2*C)}for(let F=0;F<u.length;F++)u[F]=u[F]/E;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=u,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:y}=this;p.dTheta.value=g,p.mipInt.value=y-n;let M=this._sizeLods[s],I=3*M*(s>y-Fi?s-y+Fi:0),L=4*(this._cubeSize-M);Xs(e,I,L,3*M,2*M),c.setRenderTarget(e),c.render(d,ao)}};function sp(i){let t=[],e=[],n=[],s=i,r=i-Fi+1+Uc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Fi?c=Uc[o-i+Fi-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),f=-l,d=1+l,p=[f,f,d,f,d,d,f,f,d,d,f,d],h=6,g=6,_=3,m=2,u=1,E=new Float32Array(_*g*h),y=new Float32Array(m*g*h),M=new Float32Array(u*g*h);for(let L=0;L<h;L++){let F=L%3*2/3-1,U=L>2?0:-1,C=[F,U,0,F+2/3,U,0,F+2/3,U+1,0,F,U,0,F+2/3,U+1,0,F,U+1,0];E.set(C,_*g*L),y.set(p,m*g*L);let S=[L,L,L,L,L,L];M.set(S,u*g*L)}let I=new ye;I.setAttribute("position",new Xe(E,_)),I.setAttribute("uv",new Xe(y,m)),I.setAttribute("faceIndex",new Xe(M,u)),t.push(I),s>Fi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Oc(i,t,e){let n=new ln(i,t,e);return n.texture.mapping=Ur,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xs(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function rp(i,t,e){let n=new Float32Array(oi),s=new X(0,1,0);return new ze({name:"SphericalGaussianBlur",defines:{n:oi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ja(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Bc(){return new ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ja(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function zc(){return new ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ja(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function ja(){return`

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
	`}function op(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ao||c===Co,f=c===Gi||c===Wi;if(l||f){let d=t.get(a),p=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new dr(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let h=a.image;return l&&h&&h.height>0||f&&h&&s(h)?(e===null&&(e=new dr(i)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function ap(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&cs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function cp(i,t,e,n){let s={},r=new WeakMap;function o(d){let p=d.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);for(let g in p.morphAttributes){let _=p.morphAttributes[g];for(let m=0,u=_.length;m<u;m++)t.remove(_[m])}p.removeEventListener("dispose",o),delete s[p.id];let h=r.get(p);h&&(t.remove(h),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(d,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function c(d){let p=d.attributes;for(let g in p)t.update(p[g],i.ARRAY_BUFFER);let h=d.morphAttributes;for(let g in h){let _=h[g];for(let m=0,u=_.length;m<u;m++)t.update(_[m],i.ARRAY_BUFFER)}}function l(d){let p=[],h=d.index,g=d.attributes.position,_=0;if(h!==null){let E=h.array;_=h.version;for(let y=0,M=E.length;y<M;y+=3){let I=E[y+0],L=E[y+1],F=E[y+2];p.push(I,L,L,F,F,I)}}else if(g!==void 0){let E=g.array;_=g.version;for(let y=0,M=E.length/3-1;y<M;y+=3){let I=y+0,L=y+1,F=y+2;p.push(I,L,L,F,F,I)}}else return;let m=new(Cl(p)?hr:lr)(p,1);m.version=_;let u=r.get(d);u&&t.remove(u),r.set(d,m)}function f(d){let p=r.get(d);if(p){let h=d.index;h!==null&&p.version<h.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:f}}function lp(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,h){i.drawElements(n,h,r,p*o),e.update(h,n,1)}function l(p,h,g){g!==0&&(i.drawElementsInstanced(n,h,r,p*o,g),e.update(h,n,g))}function f(p,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,p,0,g);let m=0;for(let u=0;u<g;u++)m+=h[u];e.update(m,n,1)}function d(p,h,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<p.length;u++)l(p[u]/o,h[u],_[u]);else{m.multiDrawElementsInstancedWEBGL(n,h,0,r,p,0,_,0,g);let u=0;for(let E=0;E<g;E++)u+=h[E]*_[E];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function hp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function up(i,t,e){let n=new WeakMap,s=new _e;function r(o,a,c){let l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=f!==void 0?f.length:0,p=n.get(a);if(p===void 0||p.count!==d){let C=function(){F.dispose(),n.delete(a),a.removeEventListener("dispose",C)};p!==void 0&&p.texture.dispose();let h=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],y=0;h===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let M=a.attributes.position.count*y,I=1;M>t.maxTextureSize&&(I=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let L=new Float32Array(M*I*4*d),F=new ar(L,M,I,d);F.type=pn,F.needsUpdate=!0;let U=y*4;for(let S=0;S<d;S++){let O=m[S],q=u[S],P=E[S],B=M*I*4*S;for(let G=0;G<O.count;G++){let H=G*U;h===!0&&(s.fromBufferAttribute(O,G),L[B+H+0]=s.x,L[B+H+1]=s.y,L[B+H+2]=s.z,L[B+H+3]=0),g===!0&&(s.fromBufferAttribute(q,G),L[B+H+4]=s.x,L[B+H+5]=s.y,L[B+H+6]=s.z,L[B+H+7]=0),_===!0&&(s.fromBufferAttribute(P,G),L[B+H+8]=s.x,L[B+H+9]=s.y,L[B+H+10]=s.z,L[B+H+11]=P.itemSize===4?s.w:1)}}p={count:d,texture:F,size:new wt(M,I)},n.set(a,p),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let h=0;for(let _=0;_<l.length;_++)h+=l[_];let g=a.morphTargetsRelative?1:1-h;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function fp(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,f=c.geometry,d=t.get(c,f);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Ji=class extends Oe{constructor(t,e,n,s,r,o,a,c,l,f=zi){if(f!==zi&&f!==qi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===zi&&(n=Cn),n===void 0&&f===qi&&(n=Xi),super(null,s,r,o,a,c,f,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:We,this.minFilter=c!==void 0?c:We,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ll=new Oe,kc=new Ji(1,1),Dl=new ar,Ul=new ra,Nl=new fr,Vc=[],Hc=[],Gc=new Float32Array(16),Wc=new Float32Array(9),Xc=new Float32Array(4);function Qi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Vc[s];if(r===void 0&&(r=new Float32Array(s),Vc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Me(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Se(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Fr(i,t){let e=Hc[t];e===void 0&&(e=new Int32Array(t),Hc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function dp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function pp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2fv(this.addr,t),Se(e,t)}}function mp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;i.uniform3fv(this.addr,t),Se(e,t)}}function gp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4fv(this.addr,t),Se(e,t)}}function _p(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;Xc.set(n),i.uniformMatrix2fv(this.addr,!1,Xc),Se(e,n)}}function vp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;Wc.set(n),i.uniformMatrix3fv(this.addr,!1,Wc),Se(e,n)}}function xp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;Gc.set(n),i.uniformMatrix4fv(this.addr,!1,Gc),Se(e,n)}}function yp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Mp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2iv(this.addr,t),Se(e,t)}}function Sp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3iv(this.addr,t),Se(e,t)}}function bp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4iv(this.addr,t),Se(e,t)}}function Tp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ep(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2uiv(this.addr,t),Se(e,t)}}function wp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3uiv(this.addr,t),Se(e,t)}}function Ap(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4uiv(this.addr,t),Se(e,t)}}function Cp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(kc.compareFunction=Al,r=kc):r=Ll,e.setTexture2D(t||r,s)}function Rp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ul,s)}function Ip(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Nl,s)}function Pp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Dl,s)}function Lp(i){switch(i){case 5126:return dp;case 35664:return pp;case 35665:return mp;case 35666:return gp;case 35674:return _p;case 35675:return vp;case 35676:return xp;case 5124:case 35670:return yp;case 35667:case 35671:return Mp;case 35668:case 35672:return Sp;case 35669:case 35673:return bp;case 5125:return Tp;case 36294:return Ep;case 36295:return wp;case 36296:return Ap;case 35678:case 36198:case 36298:case 36306:case 35682:return Cp;case 35679:case 36299:case 36307:return Rp;case 35680:case 36300:case 36308:case 36293:return Ip;case 36289:case 36303:case 36311:case 36292:return Pp}}function Dp(i,t){i.uniform1fv(this.addr,t)}function Up(i,t){let e=Qi(t,this.size,2);i.uniform2fv(this.addr,e)}function Np(i,t){let e=Qi(t,this.size,3);i.uniform3fv(this.addr,e)}function Fp(i,t){let e=Qi(t,this.size,4);i.uniform4fv(this.addr,e)}function Op(i,t){let e=Qi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Bp(i,t){let e=Qi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function zp(i,t){let e=Qi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function kp(i,t){i.uniform1iv(this.addr,t)}function Vp(i,t){i.uniform2iv(this.addr,t)}function Hp(i,t){i.uniform3iv(this.addr,t)}function Gp(i,t){i.uniform4iv(this.addr,t)}function Wp(i,t){i.uniform1uiv(this.addr,t)}function Xp(i,t){i.uniform2uiv(this.addr,t)}function qp(i,t){i.uniform3uiv(this.addr,t)}function Yp(i,t){i.uniform4uiv(this.addr,t)}function Zp(i,t,e){let n=this.cache,s=t.length,r=Fr(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Ll,r[o])}function Jp(i,t,e){let n=this.cache,s=t.length,r=Fr(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ul,r[o])}function $p(i,t,e){let n=this.cache,s=t.length,r=Fr(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Nl,r[o])}function Kp(i,t,e){let n=this.cache,s=t.length,r=Fr(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Dl,r[o])}function jp(i){switch(i){case 5126:return Dp;case 35664:return Up;case 35665:return Np;case 35666:return Fp;case 35674:return Op;case 35675:return Bp;case 35676:return zp;case 5124:case 35670:return kp;case 35667:case 35671:return Vp;case 35668:case 35672:return Hp;case 35669:case 35673:return Gp;case 5125:return Wp;case 36294:return Xp;case 36295:return qp;case 36296:return Yp;case 35678:case 36198:case 36298:case 36306:case 35682:return Zp;case 35679:case 36299:case 36307:return Jp;case 35680:case 36300:case 36308:case 36293:return $p;case 36289:case 36303:case 36311:case 36292:return Kp}}var ca=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Lp(e.type)}},la=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jp(e.type)}},ha=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},fo=/(\w+)(\])?(\[|\.)?/g;function qc(i,t){i.seq.push(t),i.map[t.id]=t}function Qp(i,t,e){let n=i.name,s=n.length;for(fo.lastIndex=0;;){let r=fo.exec(n),o=fo.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){qc(e,l===void 0?new ca(a,i,t):new la(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new ha(a),qc(e,d)),e=d}}}var Vi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Qp(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Yc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var tm=37297,em=0;function nm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Zc=new Qt;function im(i){re._getMatrix(Zc,re.workingColorSpace,i);let t=`mat3( ${Zc.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(i)){case Nr:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Jc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+nm(i.getShaderSource(t),o)}else return s}function sm(i,t){let e=im(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function rm(i,t){let e;switch(t){case ph:e="Linear";break;case mh:e="Reinhard";break;case gh:e="Cineon";break;case _h:e="ACESFilmic";break;case xh:e="AgX";break;case yh:e="Neutral";break;case vh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var qs=new X;function om(){re.getLuminanceCoefficients(qs);let i=qs.x.toFixed(4),t=qs.y.toFixed(4),e=qs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function am(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ls).join(`
`)}function cm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function lm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ls(i){return i!==""}function $c(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Kc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hm=/^[ \t]*#include +<([\w\d./]+)>/gm;function ua(i){return i.replace(hm,fm)}var um=new Map;function fm(i,t){let e=ee[t];if(e===void 0){let n=um.get(t);if(n!==void 0)e=ee[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ua(e)}var dm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jc(i){return i.replace(dm,pm)}function pm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function mm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===pl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ha?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bn&&(t="SHADOWMAP_TYPE_VSM"),t}function gm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Gi:case Wi:t="ENVMAP_TYPE_CUBE";break;case Ur:t="ENVMAP_TYPE_CUBE_UV";break}return t}function _m(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Wi:t="ENVMAP_MODE_REFRACTION";break}return t}function vm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ga:t="ENVMAP_BLENDING_MULTIPLY";break;case fh:t="ENVMAP_BLENDING_MIX";break;case dh:t="ENVMAP_BLENDING_ADD";break}return t}function xm(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function ym(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=mm(e),l=gm(e),f=_m(e),d=vm(e),p=xm(e),h=am(e),g=cm(r),_=s.createProgram(),m,u,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ls).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ls).join(`
`),u.length>0&&(u+=`
`)):(m=[Qc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ls).join(`
`),u=[Qc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Gn?"#define TONE_MAPPING":"",e.toneMapping!==Gn?ee.tonemapping_pars_fragment:"",e.toneMapping!==Gn?rm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,sm("linearToOutputTexel",e.outputColorSpace),om(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ls).join(`
`)),o=ua(o),o=$c(o,e),o=Kc(o,e),a=ua(a),a=$c(a,e),a=Kc(a,e),o=jc(o),a=jc(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let y=E+m+o,M=E+u+a,I=Yc(s,s.VERTEX_SHADER,y),L=Yc(s,s.FRAGMENT_SHADER,M);s.attachShader(_,I),s.attachShader(_,L),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function F(O){if(i.debug.checkShaderErrors){let q=s.getProgramInfoLog(_).trim(),P=s.getShaderInfoLog(I).trim(),B=s.getShaderInfoLog(L).trim(),G=!0,H=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,I,L);else{let rt=Jc(s,I,"vertex"),W=Jc(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+q+`
`+rt+`
`+W)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(P===""||B==="")&&(H=!1);H&&(O.diagnostics={runnable:G,programLog:q,vertexShader:{log:P,prefix:m},fragmentShader:{log:B,prefix:u}})}s.deleteShader(I),s.deleteShader(L),U=new Vi(s,_),C=lm(s,_)}let U;this.getUniforms=function(){return U===void 0&&F(this),U};let C;this.getAttributes=function(){return C===void 0&&F(this),C};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,tm)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=em++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=I,this.fragmentShader=L,this}var Mm=0,fa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new da(t),e.set(t,n)),n}},da=class{constructor(t){this.id=Mm++,this.code=t,this.usedTimes=0}};function Sm(i,t,e,n,s,r,o){let a=new _s,c=new fa,l=new Set,f=[],d=s.logarithmicDepthBuffer,p=s.vertexTextures,h=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(C){return l.add(C),C===0?"uv":`uv${C}`}function m(C,S,O,q,P){let B=q.fog,G=P.geometry,H=C.isMeshStandardMaterial?q.environment:null,rt=(C.isMeshStandardMaterial?e:t).get(C.envMap||H),W=rt&&rt.mapping===Ur?rt.image.height:null,lt=g[C.type];C.precision!==null&&(h=s.getMaxPrecision(C.precision),h!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",h,"instead."));let xt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Tt=xt!==void 0?xt.length:0,Ct=0;G.morphAttributes.position!==void 0&&(Ct=1),G.morphAttributes.normal!==void 0&&(Ct=2),G.morphAttributes.color!==void 0&&(Ct=3);let At,ot,gt,Mt;if(lt){let $=dn[lt];At=$.vertexShader,ot=$.fragmentShader}else At=C.vertexShader,ot=C.fragmentShader,c.update(C),gt=c.getVertexShaderID(C),Mt=c.getFragmentShaderID(C);let pt=i.getRenderTarget(),Et=i.state.buffers.depth.getReversed(),Lt=P.isInstancedMesh===!0,Pt=P.isBatchedMesh===!0,it=!!C.map,k=!!C.matcap,st=!!rt,b=!!C.aoMap,T=!!C.lightMap,R=!!C.bumpMap,z=!!C.normalMap,N=!!C.displacementMap,Z=!!C.emissiveMap,K=!!C.metalnessMap,x=!!C.roughnessMap,v=C.anisotropy>0,V=C.clearcoat>0,j=C.dispersion>0,ht=C.iridescence>0,ut=C.sheen>0,yt=C.transmission>0,dt=v&&!!C.anisotropyMap,_t=V&&!!C.clearcoatMap,zt=V&&!!C.clearcoatNormalMap,St=V&&!!C.clearcoatRoughnessMap,Ot=ht&&!!C.iridescenceMap,Gt=ht&&!!C.iridescenceThicknessMap,Wt=ut&&!!C.sheenColorMap,Dt=ut&&!!C.sheenRoughnessMap,ne=!!C.specularMap,Yt=!!C.specularColorMap,se=!!C.specularIntensityMap,J=yt&&!!C.transmissionMap,Ut=yt&&!!C.thicknessMap,ft=!!C.gradientMap,vt=!!C.alphaMap,A=C.alphaTest>0,D=!!C.alphaHash,tt=!!C.extensions,nt=Gn;C.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(nt=i.toneMapping);let Y={shaderID:lt,shaderType:C.type,shaderName:C.name,vertexShader:At,fragmentShader:ot,defines:C.defines,customVertexShaderID:gt,customFragmentShaderID:Mt,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:h,batching:Pt,batchingColor:Pt&&P._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&P.instanceColor!==null,instancingMorph:Lt&&P.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:pt===null?i.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:ji,alphaToCoverage:!!C.alphaToCoverage,map:it,matcap:k,envMap:st,envMapMode:st&&rt.mapping,envMapCubeUVHeight:W,aoMap:b,lightMap:T,bumpMap:R,normalMap:z,displacementMap:p&&N,emissiveMap:Z,normalMapObjectSpace:z&&C.normalMapType===Th,normalMapTangentSpace:z&&C.normalMapType===wl,metalnessMap:K,roughnessMap:x,anisotropy:v,anisotropyMap:dt,clearcoat:V,clearcoatMap:_t,clearcoatNormalMap:zt,clearcoatRoughnessMap:St,dispersion:j,iridescence:ht,iridescenceMap:Ot,iridescenceThicknessMap:Gt,sheen:ut,sheenColorMap:Wt,sheenRoughnessMap:Dt,specularMap:ne,specularColorMap:Yt,specularIntensityMap:se,transmission:yt,transmissionMap:J,thicknessMap:Ut,gradientMap:ft,opaque:C.transparent===!1&&C.blending===Bi&&C.alphaToCoverage===!1,alphaMap:vt,alphaTest:A,alphaHash:D,combine:C.combine,mapUv:it&&_(C.map.channel),aoMapUv:b&&_(C.aoMap.channel),lightMapUv:T&&_(C.lightMap.channel),bumpMapUv:R&&_(C.bumpMap.channel),normalMapUv:z&&_(C.normalMap.channel),displacementMapUv:N&&_(C.displacementMap.channel),emissiveMapUv:Z&&_(C.emissiveMap.channel),metalnessMapUv:K&&_(C.metalnessMap.channel),roughnessMapUv:x&&_(C.roughnessMap.channel),anisotropyMapUv:dt&&_(C.anisotropyMap.channel),clearcoatMapUv:_t&&_(C.clearcoatMap.channel),clearcoatNormalMapUv:zt&&_(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&_(C.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&_(C.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&_(C.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&_(C.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&_(C.sheenRoughnessMap.channel),specularMapUv:ne&&_(C.specularMap.channel),specularColorMapUv:Yt&&_(C.specularColorMap.channel),specularIntensityMapUv:se&&_(C.specularIntensityMap.channel),transmissionMapUv:J&&_(C.transmissionMap.channel),thicknessMapUv:Ut&&_(C.thicknessMap.channel),alphaMapUv:vt&&_(C.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(z||v),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!G.attributes.uv&&(it||vt),fog:!!B,useFog:C.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:C.flatShading===!0,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Et,skinning:P.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:Ct,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:C.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:it&&C.map.isVideoTexture===!0&&re.getTransfer(C.map.colorSpace)===he,decodeVideoTextureEmissive:Z&&C.emissiveMap.isVideoTexture===!0&&re.getTransfer(C.emissiveMap.colorSpace)===he,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===Tn,flipSided:C.side===Ie,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:tt&&C.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&C.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return Y.vertexUv1s=l.has(1),Y.vertexUv2s=l.has(2),Y.vertexUv3s=l.has(3),l.clear(),Y}function u(C){let S=[];if(C.shaderID?S.push(C.shaderID):(S.push(C.customVertexShaderID),S.push(C.customFragmentShaderID)),C.defines!==void 0)for(let O in C.defines)S.push(O),S.push(C.defines[O]);return C.isRawShaderMaterial===!1&&(E(S,C),y(S,C),S.push(i.outputColorSpace)),S.push(C.customProgramCacheKey),S.join()}function E(C,S){C.push(S.precision),C.push(S.outputColorSpace),C.push(S.envMapMode),C.push(S.envMapCubeUVHeight),C.push(S.mapUv),C.push(S.alphaMapUv),C.push(S.lightMapUv),C.push(S.aoMapUv),C.push(S.bumpMapUv),C.push(S.normalMapUv),C.push(S.displacementMapUv),C.push(S.emissiveMapUv),C.push(S.metalnessMapUv),C.push(S.roughnessMapUv),C.push(S.anisotropyMapUv),C.push(S.clearcoatMapUv),C.push(S.clearcoatNormalMapUv),C.push(S.clearcoatRoughnessMapUv),C.push(S.iridescenceMapUv),C.push(S.iridescenceThicknessMapUv),C.push(S.sheenColorMapUv),C.push(S.sheenRoughnessMapUv),C.push(S.specularMapUv),C.push(S.specularColorMapUv),C.push(S.specularIntensityMapUv),C.push(S.transmissionMapUv),C.push(S.thicknessMapUv),C.push(S.combine),C.push(S.fogExp2),C.push(S.sizeAttenuation),C.push(S.morphTargetsCount),C.push(S.morphAttributeCount),C.push(S.numDirLights),C.push(S.numPointLights),C.push(S.numSpotLights),C.push(S.numSpotLightMaps),C.push(S.numHemiLights),C.push(S.numRectAreaLights),C.push(S.numDirLightShadows),C.push(S.numPointLightShadows),C.push(S.numSpotLightShadows),C.push(S.numSpotLightShadowsWithMaps),C.push(S.numLightProbes),C.push(S.shadowMapType),C.push(S.toneMapping),C.push(S.numClippingPlanes),C.push(S.numClipIntersection),C.push(S.depthPacking)}function y(C,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),C.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),C.push(a.mask)}function M(C){let S=g[C.type],O;if(S){let q=dn[S];O=uu.clone(q.uniforms)}else O=C.uniforms;return O}function I(C,S){let O;for(let q=0,P=f.length;q<P;q++){let B=f[q];if(B.cacheKey===S){O=B,++O.usedTimes;break}}return O===void 0&&(O=new ym(i,S,C,r),f.push(O)),O}function L(C){if(--C.usedTimes===0){let S=f.indexOf(C);f[S]=f[f.length-1],f.pop(),C.destroy()}}function F(C){c.remove(C)}function U(){c.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:M,acquireProgram:I,releaseProgram:L,releaseShaderCache:F,programs:f,dispose:U}}function bm(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Tm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function tl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function el(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,p,h,g,_,m){let u=i[t];return u===void 0?(u={id:d.id,object:d,geometry:p,material:h,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},i[t]=u):(u.id=d.id,u.object=d,u.geometry=p,u.material=h,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=_,u.group=m),t++,u}function a(d,p,h,g,_,m){let u=o(d,p,h,g,_,m);h.transmission>0?n.push(u):h.transparent===!0?s.push(u):e.push(u)}function c(d,p,h,g,_,m){let u=o(d,p,h,g,_,m);h.transmission>0?n.unshift(u):h.transparent===!0?s.unshift(u):e.unshift(u)}function l(d,p){e.length>1&&e.sort(d||Tm),n.length>1&&n.sort(p||tl),s.length>1&&s.sort(p||tl)}function f(){for(let d=t,p=i.length;d<p;d++){let h=i[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:f,sort:l}}function Em(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new el,i.set(n,[o])):s>=r.length?(o=new el,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function wm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new X,color:new te};break;case"SpotLight":e={position:new X,direction:new X,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function Am(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Cm=0;function Rm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Im(i){let t=new wm,e=Am(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new X);let s=new X,r=new le,o=new le;function a(l){let f=0,d=0,p=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let h=0,g=0,_=0,m=0,u=0,E=0,y=0,M=0,I=0,L=0,F=0;l.sort(Rm);for(let C=0,S=l.length;C<S;C++){let O=l[C],q=O.color,P=O.intensity,B=O.distance,G=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)f+=q.r*P,d+=q.g*P,p+=q.b*P;else if(O.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(O.sh.coefficients[H],P);F++}else if(O.isDirectionalLight){let H=t.get(O);if(H.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let rt=O.shadow,W=e.get(O);W.shadowIntensity=rt.intensity,W.shadowBias=rt.bias,W.shadowNormalBias=rt.normalBias,W.shadowRadius=rt.radius,W.shadowMapSize=rt.mapSize,n.directionalShadow[h]=W,n.directionalShadowMap[h]=G,n.directionalShadowMatrix[h]=O.shadow.matrix,E++}n.directional[h]=H,h++}else if(O.isSpotLight){let H=t.get(O);H.position.setFromMatrixPosition(O.matrixWorld),H.color.copy(q).multiplyScalar(P),H.distance=B,H.coneCos=Math.cos(O.angle),H.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),H.decay=O.decay,n.spot[_]=H;let rt=O.shadow;if(O.map&&(n.spotLightMap[I]=O.map,I++,rt.updateMatrices(O),O.castShadow&&L++),n.spotLightMatrix[_]=rt.matrix,O.castShadow){let W=e.get(O);W.shadowIntensity=rt.intensity,W.shadowBias=rt.bias,W.shadowNormalBias=rt.normalBias,W.shadowRadius=rt.radius,W.shadowMapSize=rt.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=G,M++}_++}else if(O.isRectAreaLight){let H=t.get(O);H.color.copy(q).multiplyScalar(P),H.halfWidth.set(O.width*.5,0,0),H.halfHeight.set(0,O.height*.5,0),n.rectArea[m]=H,m++}else if(O.isPointLight){let H=t.get(O);if(H.color.copy(O.color).multiplyScalar(O.intensity),H.distance=O.distance,H.decay=O.decay,O.castShadow){let rt=O.shadow,W=e.get(O);W.shadowIntensity=rt.intensity,W.shadowBias=rt.bias,W.shadowNormalBias=rt.normalBias,W.shadowRadius=rt.radius,W.shadowMapSize=rt.mapSize,W.shadowCameraNear=rt.camera.near,W.shadowCameraFar=rt.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=O.shadow.matrix,y++}n.point[g]=H,g++}else if(O.isHemisphereLight){let H=t.get(O);H.skyColor.copy(O.color).multiplyScalar(P),H.groundColor.copy(O.groundColor).multiplyScalar(P),n.hemi[u]=H,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=p;let U=n.hash;(U.directionalLength!==h||U.pointLength!==g||U.spotLength!==_||U.rectAreaLength!==m||U.hemiLength!==u||U.numDirectionalShadows!==E||U.numPointShadows!==y||U.numSpotShadows!==M||U.numSpotMaps!==I||U.numLightProbes!==F)&&(n.directional.length=h,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=M+I-L,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=F,U.directionalLength=h,U.pointLength=g,U.spotLength=_,U.rectAreaLength=m,U.hemiLength=u,U.numDirectionalShadows=E,U.numPointShadows=y,U.numSpotShadows=M,U.numSpotMaps=I,U.numLightProbes=F,n.version=Cm++)}function c(l,f){let d=0,p=0,h=0,g=0,_=0,m=f.matrixWorldInverse;for(let u=0,E=l.length;u<E;u++){let y=l[u];if(y.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(y.isSpotLight){let M=n.spot[h];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),h++}else if(y.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let M=n.point[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),p++}else if(y.isHemisphereLight){let M=n.hemi[_];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function nl(i){let t=new Im(i),e=[],n=[];function s(f){l.camera=f,e.length=0,n.length=0}function r(f){e.push(f)}function o(f){n.push(f)}function a(){t.setup(e)}function c(f){t.setupView(e,f)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Pm(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new nl(i),t.set(s,[a])):r>=o.length?(a=new nl(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var pa=class extends hi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Sh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ma=class extends hi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Lm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dm=`uniform sampler2D shadow_pass;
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
}`;function Um(i,t,e){let n=new vs,s=new wt,r=new wt,o=new _e,a=new pa({depthPacking:bh}),c=new ma,l={},f=e.maxTextureSize,d={[Xn]:Ie,[Ie]:Xn,[Tn]:Tn},p=new ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:Lm,fragmentShader:Dm}),h=p.clone();h.defines.HORIZONTAL_PASS=1;let g=new ye;g.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new me(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pl;let u=this.type;this.render=function(L,F,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||L.length===0)return;let C=i.getRenderTarget(),S=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),q=i.state;q.setBlending(Hn),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let P=u!==bn&&this.type===bn,B=u===bn&&this.type!==bn;for(let G=0,H=L.length;G<H;G++){let rt=L[G],W=rt.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let lt=W.getFrameExtents();if(s.multiply(lt),r.copy(W.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/lt.x),s.x=r.x*lt.x,W.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/lt.y),s.y=r.y*lt.y,W.mapSize.y=r.y)),W.map===null||P===!0||B===!0){let Tt=this.type!==bn?{minFilter:We,magFilter:We}:{};W.map!==null&&W.map.dispose(),W.map=new ln(s.x,s.y,Tt),W.map.texture.name=rt.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let xt=W.getViewportCount();for(let Tt=0;Tt<xt;Tt++){let Ct=W.getViewport(Tt);o.set(r.x*Ct.x,r.y*Ct.y,r.x*Ct.z,r.y*Ct.w),q.viewport(o),W.updateMatrices(rt,Tt),n=W.getFrustum(),M(F,U,W.camera,rt,this.type)}W.isPointLightShadow!==!0&&this.type===bn&&E(W,U),W.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(C,S,O)};function E(L,F){let U=t.update(_);p.defines.VSM_SAMPLES!==L.blurSamples&&(p.defines.VSM_SAMPLES=L.blurSamples,h.defines.VSM_SAMPLES=L.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new ln(s.x,s.y)),p.uniforms.shadow_pass.value=L.map.texture,p.uniforms.resolution.value=L.mapSize,p.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(F,null,U,p,_,null),h.uniforms.shadow_pass.value=L.mapPass.texture,h.uniforms.resolution.value=L.mapSize,h.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(F,null,U,h,_,null)}function y(L,F,U,C){let S=null,O=U.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(O!==void 0)S=O;else if(S=U.isPointLight===!0?c:a,i.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0){let q=S.uuid,P=F.uuid,B=l[q];B===void 0&&(B={},l[q]=B);let G=B[P];G===void 0&&(G=S.clone(),B[P]=G,F.addEventListener("dispose",I)),S=G}if(S.visible=F.visible,S.wireframe=F.wireframe,C===bn?S.side=F.shadowSide!==null?F.shadowSide:F.side:S.side=F.shadowSide!==null?F.shadowSide:d[F.side],S.alphaMap=F.alphaMap,S.alphaTest=F.alphaTest,S.map=F.map,S.clipShadows=F.clipShadows,S.clippingPlanes=F.clippingPlanes,S.clipIntersection=F.clipIntersection,S.displacementMap=F.displacementMap,S.displacementScale=F.displacementScale,S.displacementBias=F.displacementBias,S.wireframeLinewidth=F.wireframeLinewidth,S.linewidth=F.linewidth,U.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let q=i.properties.get(S);q.light=U}return S}function M(L,F,U,C,S){if(L.visible===!1)return;if(L.layers.test(F.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&S===bn)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,L.matrixWorld);let P=t.update(L),B=L.material;if(Array.isArray(B)){let G=P.groups;for(let H=0,rt=G.length;H<rt;H++){let W=G[H],lt=B[W.materialIndex];if(lt&&lt.visible){let xt=y(L,lt,C,S);L.onBeforeShadow(i,L,F,U,P,xt,W),i.renderBufferDirect(U,null,P,xt,L,W),L.onAfterShadow(i,L,F,U,P,xt,W)}}}else if(B.visible){let G=y(L,B,C,S);L.onBeforeShadow(i,L,F,U,P,G,null),i.renderBufferDirect(U,null,P,G,L,null),L.onAfterShadow(i,L,F,U,P,G,null)}}let q=L.children;for(let P=0,B=q.length;P<B;P++)M(q[P],F,U,C,S)}function I(L){L.target.removeEventListener("dispose",I);for(let U in l){let C=l[U],S=L.target.uuid;S in C&&(C[S].dispose(),delete C[S])}}}var Nm={[yo]:Mo,[So]:Eo,[bo]:wo,[Hi]:To,[Mo]:yo,[Eo]:So,[wo]:bo,[To]:Hi};function Fm(i,t){function e(){let J=!1,Ut=new _e,ft=null,vt=new _e(0,0,0,0);return{setMask:function(A){ft!==A&&!J&&(i.colorMask(A,A,A,A),ft=A)},setLocked:function(A){J=A},setClear:function(A,D,tt,nt,Y){Y===!0&&(A*=nt,D*=nt,tt*=nt),Ut.set(A,D,tt,nt),vt.equals(Ut)===!1&&(i.clearColor(A,D,tt,nt),vt.copy(Ut))},reset:function(){J=!1,ft=null,vt.set(-1,0,0,0)}}}function n(){let J=!1,Ut=!1,ft=null,vt=null,A=null;return{setReversed:function(D){if(Ut!==D){let tt=t.get("EXT_clip_control");Ut?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT);let nt=A;A=null,this.setClear(nt)}Ut=D},getReversed:function(){return Ut},setTest:function(D){D?pt(i.DEPTH_TEST):Et(i.DEPTH_TEST)},setMask:function(D){ft!==D&&!J&&(i.depthMask(D),ft=D)},setFunc:function(D){if(Ut&&(D=Nm[D]),vt!==D){switch(D){case yo:i.depthFunc(i.NEVER);break;case Mo:i.depthFunc(i.ALWAYS);break;case So:i.depthFunc(i.LESS);break;case Hi:i.depthFunc(i.LEQUAL);break;case bo:i.depthFunc(i.EQUAL);break;case To:i.depthFunc(i.GEQUAL);break;case Eo:i.depthFunc(i.GREATER);break;case wo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=D}},setLocked:function(D){J=D},setClear:function(D){A!==D&&(Ut&&(D=1-D),i.clearDepth(D),A=D)},reset:function(){J=!1,ft=null,vt=null,A=null,Ut=!1}}}function s(){let J=!1,Ut=null,ft=null,vt=null,A=null,D=null,tt=null,nt=null,Y=null;return{setTest:function($){J||($?pt(i.STENCIL_TEST):Et(i.STENCIL_TEST))},setMask:function($){Ut!==$&&!J&&(i.stencilMask($),Ut=$)},setFunc:function($,bt,Rt){(ft!==$||vt!==bt||A!==Rt)&&(i.stencilFunc($,bt,Rt),ft=$,vt=bt,A=Rt)},setOp:function($,bt,Rt){(D!==$||tt!==bt||nt!==Rt)&&(i.stencilOp($,bt,Rt),D=$,tt=bt,nt=Rt)},setLocked:function($){J=$},setClear:function($){Y!==$&&(i.clearStencil($),Y=$)},reset:function(){J=!1,Ut=null,ft=null,vt=null,A=null,D=null,tt=null,nt=null,Y=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,f={},d={},p=new WeakMap,h=[],g=null,_=!1,m=null,u=null,E=null,y=null,M=null,I=null,L=null,F=new te(0,0,0),U=0,C=!1,S=null,O=null,q=null,P=null,B=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,rt=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(W)[1]),H=rt>=1):W.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),H=rt>=2);let lt=null,xt={},Tt=i.getParameter(i.SCISSOR_BOX),Ct=i.getParameter(i.VIEWPORT),At=new _e().fromArray(Tt),ot=new _e().fromArray(Ct);function gt(J,Ut,ft,vt){let A=new Uint8Array(4),D=i.createTexture();i.bindTexture(J,D),i.texParameteri(J,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(J,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let tt=0;tt<ft;tt++)J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?i.texImage3D(Ut,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,A):i.texImage2D(Ut+tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,A);return D}let Mt={};Mt[i.TEXTURE_2D]=gt(i.TEXTURE_2D,i.TEXTURE_2D,1),Mt[i.TEXTURE_CUBE_MAP]=gt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[i.TEXTURE_2D_ARRAY]=gt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Mt[i.TEXTURE_3D]=gt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(i.DEPTH_TEST),o.setFunc(Hi),R(!1),z(ic),pt(i.CULL_FACE),b(Hn);function pt(J){f[J]!==!0&&(i.enable(J),f[J]=!0)}function Et(J){f[J]!==!1&&(i.disable(J),f[J]=!1)}function Lt(J,Ut){return d[J]!==Ut?(i.bindFramebuffer(J,Ut),d[J]=Ut,J===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Ut),J===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Ut),!0):!1}function Pt(J,Ut){let ft=h,vt=!1;if(J){ft=p.get(Ut),ft===void 0&&(ft=[],p.set(Ut,ft));let A=J.textures;if(ft.length!==A.length||ft[0]!==i.COLOR_ATTACHMENT0){for(let D=0,tt=A.length;D<tt;D++)ft[D]=i.COLOR_ATTACHMENT0+D;ft.length=A.length,vt=!0}}else ft[0]!==i.BACK&&(ft[0]=i.BACK,vt=!0);vt&&i.drawBuffers(ft)}function it(J){return g!==J?(i.useProgram(J),g=J,!0):!1}let k={[si]:i.FUNC_ADD,[Jl]:i.FUNC_SUBTRACT,[$l]:i.FUNC_REVERSE_SUBTRACT};k[Kl]=i.MIN,k[jl]=i.MAX;let st={[Ql]:i.ZERO,[th]:i.ONE,[eh]:i.SRC_COLOR,[vo]:i.SRC_ALPHA,[ah]:i.SRC_ALPHA_SATURATE,[rh]:i.DST_COLOR,[ih]:i.DST_ALPHA,[nh]:i.ONE_MINUS_SRC_COLOR,[xo]:i.ONE_MINUS_SRC_ALPHA,[oh]:i.ONE_MINUS_DST_COLOR,[sh]:i.ONE_MINUS_DST_ALPHA,[ch]:i.CONSTANT_COLOR,[lh]:i.ONE_MINUS_CONSTANT_COLOR,[hh]:i.CONSTANT_ALPHA,[uh]:i.ONE_MINUS_CONSTANT_ALPHA};function b(J,Ut,ft,vt,A,D,tt,nt,Y,$){if(J===Hn){_===!0&&(Et(i.BLEND),_=!1);return}if(_===!1&&(pt(i.BLEND),_=!0),J!==Zl){if(J!==m||$!==C){if((u!==si||M!==si)&&(i.blendEquation(i.FUNC_ADD),u=si,M=si),$)switch(J){case Bi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sc:i.blendFunc(i.ONE,i.ONE);break;case rc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}else switch(J){case Bi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case rc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}E=null,y=null,I=null,L=null,F.set(0,0,0),U=0,m=J,C=$}return}A=A||Ut,D=D||ft,tt=tt||vt,(Ut!==u||A!==M)&&(i.blendEquationSeparate(k[Ut],k[A]),u=Ut,M=A),(ft!==E||vt!==y||D!==I||tt!==L)&&(i.blendFuncSeparate(st[ft],st[vt],st[D],st[tt]),E=ft,y=vt,I=D,L=tt),(nt.equals(F)===!1||Y!==U)&&(i.blendColor(nt.r,nt.g,nt.b,Y),F.copy(nt),U=Y),m=J,C=!1}function T(J,Ut){J.side===Tn?Et(i.CULL_FACE):pt(i.CULL_FACE);let ft=J.side===Ie;Ut&&(ft=!ft),R(ft),J.blending===Bi&&J.transparent===!1?b(Hn):b(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),o.setFunc(J.depthFunc),o.setTest(J.depthTest),o.setMask(J.depthWrite),r.setMask(J.colorWrite);let vt=J.stencilWrite;a.setTest(vt),vt&&(a.setMask(J.stencilWriteMask),a.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),a.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),Z(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Et(i.SAMPLE_ALPHA_TO_COVERAGE)}function R(J){S!==J&&(J?i.frontFace(i.CW):i.frontFace(i.CCW),S=J)}function z(J){J!==ql?(pt(i.CULL_FACE),J!==O&&(J===ic?i.cullFace(i.BACK):J===Yl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Et(i.CULL_FACE),O=J}function N(J){J!==q&&(H&&i.lineWidth(J),q=J)}function Z(J,Ut,ft){J?(pt(i.POLYGON_OFFSET_FILL),(P!==Ut||B!==ft)&&(i.polygonOffset(Ut,ft),P=Ut,B=ft)):Et(i.POLYGON_OFFSET_FILL)}function K(J){J?pt(i.SCISSOR_TEST):Et(i.SCISSOR_TEST)}function x(J){J===void 0&&(J=i.TEXTURE0+G-1),lt!==J&&(i.activeTexture(J),lt=J)}function v(J,Ut,ft){ft===void 0&&(lt===null?ft=i.TEXTURE0+G-1:ft=lt);let vt=xt[ft];vt===void 0&&(vt={type:void 0,texture:void 0},xt[ft]=vt),(vt.type!==J||vt.texture!==Ut)&&(lt!==ft&&(i.activeTexture(ft),lt=ft),i.bindTexture(J,Ut||Mt[J]),vt.type=J,vt.texture=Ut)}function V(){let J=xt[lt];J!==void 0&&J.type!==void 0&&(i.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function j(){try{i.compressedTexImage2D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ht(){try{i.compressedTexImage3D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ut(){try{i.texSubImage2D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function yt(){try{i.texSubImage3D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function dt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function _t(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function zt(){try{i.texStorage2D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function St(){try{i.texStorage3D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Ot(){try{i.texImage2D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Gt(){try{i.texImage3D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Wt(J){At.equals(J)===!1&&(i.scissor(J.x,J.y,J.z,J.w),At.copy(J))}function Dt(J){ot.equals(J)===!1&&(i.viewport(J.x,J.y,J.z,J.w),ot.copy(J))}function ne(J,Ut){let ft=l.get(Ut);ft===void 0&&(ft=new WeakMap,l.set(Ut,ft));let vt=ft.get(J);vt===void 0&&(vt=i.getUniformBlockIndex(Ut,J.name),ft.set(J,vt))}function Yt(J,Ut){let vt=l.get(Ut).get(J);c.get(Ut)!==vt&&(i.uniformBlockBinding(Ut,vt,J.__bindingPointIndex),c.set(Ut,vt))}function se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},lt=null,xt={},d={},p=new WeakMap,h=[],g=null,_=!1,m=null,u=null,E=null,y=null,M=null,I=null,L=null,F=new te(0,0,0),U=0,C=!1,S=null,O=null,q=null,P=null,B=null,At.set(0,0,i.canvas.width,i.canvas.height),ot.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pt,disable:Et,bindFramebuffer:Lt,drawBuffers:Pt,useProgram:it,setBlending:b,setMaterial:T,setFlipSided:R,setCullFace:z,setLineWidth:N,setPolygonOffset:Z,setScissorTest:K,activeTexture:x,bindTexture:v,unbindTexture:V,compressedTexImage2D:j,compressedTexImage3D:ht,texImage2D:Ot,texImage3D:Gt,updateUBOMapping:ne,uniformBlockBinding:Yt,texStorage2D:zt,texStorage3D:St,texSubImage2D:ut,texSubImage3D:yt,compressedTexSubImage2D:dt,compressedTexSubImage3D:_t,scissor:Wt,viewport:Dt,reset:se}}function il(i,t,e,n){let s=Om(n);switch(e){case yl:return i*t;case Sl:return i*t;case bl:return i*t*2;case Ya:return i*t/s.components*s.byteLength;case Za:return i*t/s.components*s.byteLength;case Tl:return i*t*2/s.components*s.byteLength;case Ja:return i*t*2/s.components*s.byteLength;case Ml:return i*t*3/s.components*s.byteLength;case cn:return i*t*4/s.components*s.byteLength;case $a:return i*t*4/s.components*s.byteLength;case js:case Qs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case tr:case er:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Po:case Do:return Math.max(i,16)*Math.max(t,8)/4;case Io:case Lo:return Math.max(i,8)*Math.max(t,8)/2;case Uo:case No:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case zo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ko:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ho:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Go:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Wo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case qo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Jo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case $o:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case nr:case Ko:case jo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case El:case Qo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ta:case ea:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Om(i){switch(i){case An:case _l:return{byteLength:1,components:1};case ms:case vl:case Ts:return{byteLength:2,components:1};case Xa:case qa:return{byteLength:2,components:4};case Cn:case Wa:case pn:return{byteLength:4,components:1};case xl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Bm(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new wt,f=new WeakMap,d,p=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(x,v){return h?new OffscreenCanvas(x,v):rr("canvas")}function _(x,v,V){let j=1,ht=K(x);if((ht.width>V||ht.height>V)&&(j=V/Math.max(ht.width,ht.height)),j<1)if(typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&x instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&x instanceof ImageBitmap||typeof VideoFrame<"u"&&x instanceof VideoFrame){let ut=Math.floor(j*ht.width),yt=Math.floor(j*ht.height);d===void 0&&(d=g(ut,yt));let dt=v?g(ut,yt):d;return dt.width=ut,dt.height=yt,dt.getContext("2d").drawImage(x,0,0,ut,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+ut+"x"+yt+")."),dt}else return"data"in x&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),x;return x}function m(x){return x.generateMipmaps}function u(x){i.generateMipmap(x)}function E(x){return x.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:x.isWebGL3DRenderTarget?i.TEXTURE_3D:x.isWebGLArrayRenderTarget||x.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(x,v,V,j,ht=!1){if(x!==null){if(i[x]!==void 0)return i[x];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+x+"'")}let ut=v;if(v===i.RED&&(V===i.FLOAT&&(ut=i.R32F),V===i.HALF_FLOAT&&(ut=i.R16F),V===i.UNSIGNED_BYTE&&(ut=i.R8)),v===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(ut=i.R8UI),V===i.UNSIGNED_SHORT&&(ut=i.R16UI),V===i.UNSIGNED_INT&&(ut=i.R32UI),V===i.BYTE&&(ut=i.R8I),V===i.SHORT&&(ut=i.R16I),V===i.INT&&(ut=i.R32I)),v===i.RG&&(V===i.FLOAT&&(ut=i.RG32F),V===i.HALF_FLOAT&&(ut=i.RG16F),V===i.UNSIGNED_BYTE&&(ut=i.RG8)),v===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(ut=i.RG8UI),V===i.UNSIGNED_SHORT&&(ut=i.RG16UI),V===i.UNSIGNED_INT&&(ut=i.RG32UI),V===i.BYTE&&(ut=i.RG8I),V===i.SHORT&&(ut=i.RG16I),V===i.INT&&(ut=i.RG32I)),v===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(ut=i.RGB8UI),V===i.UNSIGNED_SHORT&&(ut=i.RGB16UI),V===i.UNSIGNED_INT&&(ut=i.RGB32UI),V===i.BYTE&&(ut=i.RGB8I),V===i.SHORT&&(ut=i.RGB16I),V===i.INT&&(ut=i.RGB32I)),v===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(ut=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(ut=i.RGBA16UI),V===i.UNSIGNED_INT&&(ut=i.RGBA32UI),V===i.BYTE&&(ut=i.RGBA8I),V===i.SHORT&&(ut=i.RGBA16I),V===i.INT&&(ut=i.RGBA32I)),v===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(ut=i.RGB9_E5),v===i.RGBA){let yt=ht?Nr:re.getTransfer(j);V===i.FLOAT&&(ut=i.RGBA32F),V===i.HALF_FLOAT&&(ut=i.RGBA16F),V===i.UNSIGNED_BYTE&&(ut=yt===he?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(ut=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(ut=i.RGB5_A1)}return(ut===i.R16F||ut===i.R32F||ut===i.RG16F||ut===i.RG32F||ut===i.RGBA16F||ut===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function M(x,v){let V;return x?v===null||v===Cn||v===Xi?V=i.DEPTH24_STENCIL8:v===pn?V=i.DEPTH32F_STENCIL8:v===ms&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Cn||v===Xi?V=i.DEPTH_COMPONENT24:v===pn?V=i.DEPTH_COMPONENT32F:v===ms&&(V=i.DEPTH_COMPONENT16),V}function I(x,v){return m(x)===!0||x.isFramebufferTexture&&x.minFilter!==We&&x.minFilter!==$e?Math.log2(Math.max(v.width,v.height))+1:x.mipmaps!==void 0&&x.mipmaps.length>0?x.mipmaps.length:x.isCompressedTexture&&Array.isArray(x.image)?v.mipmaps.length:1}function L(x){let v=x.target;v.removeEventListener("dispose",L),U(v),v.isVideoTexture&&f.delete(v)}function F(x){let v=x.target;v.removeEventListener("dispose",F),S(v)}function U(x){let v=n.get(x);if(v.__webglInit===void 0)return;let V=x.source,j=p.get(V);if(j){let ht=j[v.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&C(x),Object.keys(j).length===0&&p.delete(V)}n.remove(x)}function C(x){let v=n.get(x);i.deleteTexture(v.__webglTexture);let V=x.source,j=p.get(V);delete j[v.__cacheKey],o.memory.textures--}function S(x){let v=n.get(x);if(x.depthTexture&&(x.depthTexture.dispose(),n.remove(x.depthTexture)),x.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let ht=0;ht<v.__webglFramebuffer[j].length;ht++)i.deleteFramebuffer(v.__webglFramebuffer[j][ht]);else i.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)i.deleteFramebuffer(v.__webglFramebuffer[j]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let V=x.textures;for(let j=0,ht=V.length;j<ht;j++){let ut=n.get(V[j]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),o.memory.textures--),n.remove(V[j])}n.remove(x)}let O=0;function q(){O=0}function P(){let x=O;return x>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+x+" texture units while this GPU supports only "+s.maxTextures),O+=1,x}function B(x){let v=[];return v.push(x.wrapS),v.push(x.wrapT),v.push(x.wrapR||0),v.push(x.magFilter),v.push(x.minFilter),v.push(x.anisotropy),v.push(x.internalFormat),v.push(x.format),v.push(x.type),v.push(x.generateMipmaps),v.push(x.premultiplyAlpha),v.push(x.flipY),v.push(x.unpackAlignment),v.push(x.colorSpace),v.join()}function G(x,v){let V=n.get(x);if(x.isVideoTexture&&N(x),x.isRenderTargetTexture===!1&&x.version>0&&V.__version!==x.version){let j=x.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ot(V,x,v);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+v)}function H(x,v){let V=n.get(x);if(x.version>0&&V.__version!==x.version){ot(V,x,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+v)}function rt(x,v){let V=n.get(x);if(x.version>0&&V.__version!==x.version){ot(V,x,v);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+v)}function W(x,v){let V=n.get(x);if(x.version>0&&V.__version!==x.version){gt(V,x,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+v)}let lt={[qn]:i.REPEAT,[ai]:i.CLAMP_TO_EDGE,[Ro]:i.MIRRORED_REPEAT},xt={[We]:i.NEAREST,[Mh]:i.NEAREST_MIPMAP_NEAREST,[ws]:i.NEAREST_MIPMAP_LINEAR,[$e]:i.LINEAR,[zr]:i.LINEAR_MIPMAP_NEAREST,[ci]:i.LINEAR_MIPMAP_LINEAR},Tt={[Eh]:i.NEVER,[Ph]:i.ALWAYS,[wh]:i.LESS,[Al]:i.LEQUAL,[Ah]:i.EQUAL,[Ih]:i.GEQUAL,[Ch]:i.GREATER,[Rh]:i.NOTEQUAL};function Ct(x,v){if(v.type===pn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===$e||v.magFilter===zr||v.magFilter===ws||v.magFilter===ci||v.minFilter===$e||v.minFilter===zr||v.minFilter===ws||v.minFilter===ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(x,i.TEXTURE_WRAP_S,lt[v.wrapS]),i.texParameteri(x,i.TEXTURE_WRAP_T,lt[v.wrapT]),(x===i.TEXTURE_3D||x===i.TEXTURE_2D_ARRAY)&&i.texParameteri(x,i.TEXTURE_WRAP_R,lt[v.wrapR]),i.texParameteri(x,i.TEXTURE_MAG_FILTER,xt[v.magFilter]),i.texParameteri(x,i.TEXTURE_MIN_FILTER,xt[v.minFilter]),v.compareFunction&&(i.texParameteri(x,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(x,i.TEXTURE_COMPARE_FUNC,Tt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===We||v.minFilter!==ws&&v.minFilter!==ci||v.type===pn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(x,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function At(x,v){let V=!1;x.__webglInit===void 0&&(x.__webglInit=!0,v.addEventListener("dispose",L));let j=v.source,ht=p.get(j);ht===void 0&&(ht={},p.set(j,ht));let ut=B(v);if(ut!==x.__cacheKey){ht[ut]===void 0&&(ht[ut]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),ht[ut].usedTimes++;let yt=ht[x.__cacheKey];yt!==void 0&&(ht[x.__cacheKey].usedTimes--,yt.usedTimes===0&&C(v)),x.__cacheKey=ut,x.__webglTexture=ht[ut].texture}return V}function ot(x,v,V){let j=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(j=i.TEXTURE_3D);let ht=At(x,v),ut=v.source;e.bindTexture(j,x.__webglTexture,i.TEXTURE0+V);let yt=n.get(ut);if(ut.version!==yt.__version||ht===!0){e.activeTexture(i.TEXTURE0+V);let dt=re.getPrimaries(re.workingColorSpace),_t=v.colorSpace===kn?null:re.getPrimaries(v.colorSpace),zt=v.colorSpace===kn||dt===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let St=_(v.image,!1,s.maxTextureSize);St=Z(v,St);let Ot=r.convert(v.format,v.colorSpace),Gt=r.convert(v.type),Wt=y(v.internalFormat,Ot,Gt,v.colorSpace,v.isVideoTexture);Ct(j,v);let Dt,ne=v.mipmaps,Yt=v.isVideoTexture!==!0,se=yt.__version===void 0||ht===!0,J=ut.dataReady,Ut=I(v,St);if(v.isDepthTexture)Wt=M(v.format===qi,v.type),se&&(Yt?e.texStorage2D(i.TEXTURE_2D,1,Wt,St.width,St.height):e.texImage2D(i.TEXTURE_2D,0,Wt,St.width,St.height,0,Ot,Gt,null));else if(v.isDataTexture)if(ne.length>0){Yt&&se&&e.texStorage2D(i.TEXTURE_2D,Ut,Wt,ne[0].width,ne[0].height);for(let ft=0,vt=ne.length;ft<vt;ft++)Dt=ne[ft],Yt?J&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,Dt.width,Dt.height,Ot,Gt,Dt.data):e.texImage2D(i.TEXTURE_2D,ft,Wt,Dt.width,Dt.height,0,Ot,Gt,Dt.data);v.generateMipmaps=!1}else Yt?(se&&e.texStorage2D(i.TEXTURE_2D,Ut,Wt,St.width,St.height),J&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St.width,St.height,Ot,Gt,St.data)):e.texImage2D(i.TEXTURE_2D,0,Wt,St.width,St.height,0,Ot,Gt,St.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Yt&&se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,Wt,ne[0].width,ne[0].height,St.depth);for(let ft=0,vt=ne.length;ft<vt;ft++)if(Dt=ne[ft],v.format!==cn)if(Ot!==null)if(Yt){if(J)if(v.layerUpdates.size>0){let A=il(Dt.width,Dt.height,v.format,v.type);for(let D of v.layerUpdates){let tt=Dt.data.subarray(D*A/Dt.data.BYTES_PER_ELEMENT,(D+1)*A/Dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,D,Dt.width,Dt.height,1,Ot,tt)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,Dt.width,Dt.height,St.depth,Ot,Dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,Wt,Dt.width,Dt.height,St.depth,0,Dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?J&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,Dt.width,Dt.height,St.depth,Ot,Gt,Dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,Wt,Dt.width,Dt.height,St.depth,0,Ot,Gt,Dt.data)}else{Yt&&se&&e.texStorage2D(i.TEXTURE_2D,Ut,Wt,ne[0].width,ne[0].height);for(let ft=0,vt=ne.length;ft<vt;ft++)Dt=ne[ft],v.format!==cn?Ot!==null?Yt?J&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,Dt.width,Dt.height,Ot,Dt.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,Wt,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?J&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,Dt.width,Dt.height,Ot,Gt,Dt.data):e.texImage2D(i.TEXTURE_2D,ft,Wt,Dt.width,Dt.height,0,Ot,Gt,Dt.data)}else if(v.isDataArrayTexture)if(Yt){if(se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,Wt,St.width,St.height,St.depth),J)if(v.layerUpdates.size>0){let ft=il(St.width,St.height,v.format,v.type);for(let vt of v.layerUpdates){let A=St.data.subarray(vt*ft/St.data.BYTES_PER_ELEMENT,(vt+1)*ft/St.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,vt,St.width,St.height,1,Ot,Gt,A)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,Ot,Gt,St.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Wt,St.width,St.height,St.depth,0,Ot,Gt,St.data);else if(v.isData3DTexture)Yt?(se&&e.texStorage3D(i.TEXTURE_3D,Ut,Wt,St.width,St.height,St.depth),J&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,Ot,Gt,St.data)):e.texImage3D(i.TEXTURE_3D,0,Wt,St.width,St.height,St.depth,0,Ot,Gt,St.data);else if(v.isFramebufferTexture){if(se)if(Yt)e.texStorage2D(i.TEXTURE_2D,Ut,Wt,St.width,St.height);else{let ft=St.width,vt=St.height;for(let A=0;A<Ut;A++)e.texImage2D(i.TEXTURE_2D,A,Wt,ft,vt,0,Ot,Gt,null),ft>>=1,vt>>=1}}else if(ne.length>0){if(Yt&&se){let ft=K(ne[0]);e.texStorage2D(i.TEXTURE_2D,Ut,Wt,ft.width,ft.height)}for(let ft=0,vt=ne.length;ft<vt;ft++)Dt=ne[ft],Yt?J&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,Ot,Gt,Dt):e.texImage2D(i.TEXTURE_2D,ft,Wt,Ot,Gt,Dt);v.generateMipmaps=!1}else if(Yt){if(se){let ft=K(St);e.texStorage2D(i.TEXTURE_2D,Ut,Wt,ft.width,ft.height)}J&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ot,Gt,St)}else e.texImage2D(i.TEXTURE_2D,0,Wt,Ot,Gt,St);m(v)&&u(j),yt.__version=ut.version,v.onUpdate&&v.onUpdate(v)}x.__version=v.version}function gt(x,v,V){if(v.image.length!==6)return;let j=At(x,v),ht=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,x.__webglTexture,i.TEXTURE0+V);let ut=n.get(ht);if(ht.version!==ut.__version||j===!0){e.activeTexture(i.TEXTURE0+V);let yt=re.getPrimaries(re.workingColorSpace),dt=v.colorSpace===kn?null:re.getPrimaries(v.colorSpace),_t=v.colorSpace===kn||yt===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let zt=v.isCompressedTexture||v.image[0].isCompressedTexture,St=v.image[0]&&v.image[0].isDataTexture,Ot=[];for(let vt=0;vt<6;vt++)!zt&&!St?Ot[vt]=_(v.image[vt],!0,s.maxCubemapSize):Ot[vt]=St?v.image[vt].image:v.image[vt],Ot[vt]=Z(v,Ot[vt]);let Gt=Ot[0],Wt=r.convert(v.format,v.colorSpace),Dt=r.convert(v.type),ne=y(v.internalFormat,Wt,Dt,v.colorSpace),Yt=v.isVideoTexture!==!0,se=ut.__version===void 0||j===!0,J=ht.dataReady,Ut=I(v,Gt);Ct(i.TEXTURE_CUBE_MAP,v);let ft;if(zt){Yt&&se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,ne,Gt.width,Gt.height);for(let vt=0;vt<6;vt++){ft=Ot[vt].mipmaps;for(let A=0;A<ft.length;A++){let D=ft[A];v.format!==cn?Wt!==null?Yt?J&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,A,0,0,D.width,D.height,Wt,D.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,A,ne,D.width,D.height,0,D.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,A,0,0,D.width,D.height,Wt,Dt,D.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,A,ne,D.width,D.height,0,Wt,Dt,D.data)}}}else{if(ft=v.mipmaps,Yt&&se){ft.length>0&&Ut++;let vt=K(Ot[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,ne,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(St){Yt?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Ot[vt].width,Ot[vt].height,Wt,Dt,Ot[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ne,Ot[vt].width,Ot[vt].height,0,Wt,Dt,Ot[vt].data);for(let A=0;A<ft.length;A++){let tt=ft[A].image[vt].image;Yt?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,A+1,0,0,tt.width,tt.height,Wt,Dt,tt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,A+1,ne,tt.width,tt.height,0,Wt,Dt,tt.data)}}else{Yt?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Wt,Dt,Ot[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ne,Wt,Dt,Ot[vt]);for(let A=0;A<ft.length;A++){let D=ft[A];Yt?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,A+1,0,0,Wt,Dt,D.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,A+1,ne,Wt,Dt,D.image[vt])}}}m(v)&&u(i.TEXTURE_CUBE_MAP),ut.__version=ht.version,v.onUpdate&&v.onUpdate(v)}x.__version=v.version}function Mt(x,v,V,j,ht,ut){let yt=r.convert(V.format,V.colorSpace),dt=r.convert(V.type),_t=y(V.internalFormat,yt,dt,V.colorSpace),zt=n.get(v),St=n.get(V);if(St.__renderTarget=v,!zt.__hasExternalTextures){let Ot=Math.max(1,v.width>>ut),Gt=Math.max(1,v.height>>ut);ht===i.TEXTURE_3D||ht===i.TEXTURE_2D_ARRAY?e.texImage3D(ht,ut,_t,Ot,Gt,v.depth,0,yt,dt,null):e.texImage2D(ht,ut,_t,Ot,Gt,0,yt,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,x),z(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,ht,St.__webglTexture,0,R(v)):(ht===i.TEXTURE_2D||ht>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,ht,St.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(x,v,V){if(i.bindRenderbuffer(i.RENDERBUFFER,x),v.depthBuffer){let j=v.depthTexture,ht=j&&j.isDepthTexture?j.type:null,ut=M(v.stencilBuffer,ht),yt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=R(v);z(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,ut,v.width,v.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,ut,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ut,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,x)}else{let j=v.textures;for(let ht=0;ht<j.length;ht++){let ut=j[ht],yt=r.convert(ut.format,ut.colorSpace),dt=r.convert(ut.type),_t=y(ut.internalFormat,yt,dt,ut.colorSpace),zt=R(v);V&&z(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,_t,v.width,v.height):z(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt,_t,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,_t,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(x,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,x),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(v.depthTexture);j.__renderTarget=v,(!j.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),G(v.depthTexture,0);let ht=j.__webglTexture,ut=R(v);if(v.depthTexture.format===zi)z(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ht,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ht,0);else if(v.depthTexture.format===qi)z(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ht,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function Lt(x){let v=n.get(x),V=x.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==x.depthTexture){let j=x.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),j){let ht=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,j.removeEventListener("dispose",ht)};j.addEventListener("dispose",ht),v.__depthDisposeCallback=ht}v.__boundDepthTexture=j}if(x.depthTexture&&!v.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Et(v.__webglFramebuffer,x)}else if(V){v.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[j]),v.__webglDepthbuffer[j]===void 0)v.__webglDepthbuffer[j]=i.createRenderbuffer(),pt(v.__webglDepthbuffer[j],x,!1);else{let ht=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=v.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,ut)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),pt(v.__webglDepthbuffer,x,!1);else{let j=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ht)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(x,v,V){let j=n.get(x);v!==void 0&&Mt(j.__webglFramebuffer,x,x.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Lt(x)}function it(x){let v=x.texture,V=n.get(x),j=n.get(v);x.addEventListener("dispose",F);let ht=x.textures,ut=x.isWebGLCubeRenderTarget===!0,yt=ht.length>1;if(yt||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=v.version,o.memory.textures++),ut){V.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(v.mipmaps&&v.mipmaps.length>0){V.__webglFramebuffer[dt]=[];for(let _t=0;_t<v.mipmaps.length;_t++)V.__webglFramebuffer[dt][_t]=i.createFramebuffer()}else V.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){V.__webglFramebuffer=[];for(let dt=0;dt<v.mipmaps.length;dt++)V.__webglFramebuffer[dt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(yt)for(let dt=0,_t=ht.length;dt<_t;dt++){let zt=n.get(ht[dt]);zt.__webglTexture===void 0&&(zt.__webglTexture=i.createTexture(),o.memory.textures++)}if(x.samples>0&&z(x)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let dt=0;dt<ht.length;dt++){let _t=ht[dt];V.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[dt]);let zt=r.convert(_t.format,_t.colorSpace),St=r.convert(_t.type),Ot=y(_t.internalFormat,zt,St,_t.colorSpace,x.isXRRenderTarget===!0),Gt=R(x);i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,Ot,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,V.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),x.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),pt(V.__webglDepthRenderbuffer,x,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Ct(i.TEXTURE_CUBE_MAP,v);for(let dt=0;dt<6;dt++)if(v.mipmaps&&v.mipmaps.length>0)for(let _t=0;_t<v.mipmaps.length;_t++)Mt(V.__webglFramebuffer[dt][_t],x,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,_t);else Mt(V.__webglFramebuffer[dt],x,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(v)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let dt=0,_t=ht.length;dt<_t;dt++){let zt=ht[dt],St=n.get(zt);e.bindTexture(i.TEXTURE_2D,St.__webglTexture),Ct(i.TEXTURE_2D,zt),Mt(V.__webglFramebuffer,x,zt,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,0),m(zt)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(dt=x.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,j.__webglTexture),Ct(dt,v),v.mipmaps&&v.mipmaps.length>0)for(let _t=0;_t<v.mipmaps.length;_t++)Mt(V.__webglFramebuffer[_t],x,v,i.COLOR_ATTACHMENT0,dt,_t);else Mt(V.__webglFramebuffer,x,v,i.COLOR_ATTACHMENT0,dt,0);m(v)&&u(dt),e.unbindTexture()}x.depthBuffer&&Lt(x)}function k(x){let v=x.textures;for(let V=0,j=v.length;V<j;V++){let ht=v[V];if(m(ht)){let ut=E(x),yt=n.get(ht).__webglTexture;e.bindTexture(ut,yt),u(ut),e.unbindTexture()}}}let st=[],b=[];function T(x){if(x.samples>0){if(z(x)===!1){let v=x.textures,V=x.width,j=x.height,ht=i.COLOR_BUFFER_BIT,ut=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(x),dt=v.length>1;if(dt)for(let _t=0;_t<v.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let _t=0;_t<v.length;_t++){if(x.resolveDepthBuffer&&(x.depthBuffer&&(ht|=i.DEPTH_BUFFER_BIT),x.stencilBuffer&&x.resolveStencilBuffer&&(ht|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[_t]);let zt=n.get(v[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,zt,0)}i.blitFramebuffer(0,0,V,j,0,0,V,j,ht,i.NEAREST),c===!0&&(st.length=0,b.length=0,st.push(i.COLOR_ATTACHMENT0+_t),x.depthBuffer&&x.resolveDepthBuffer===!1&&(st.push(ut),b.push(ut),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,b)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let _t=0;_t<v.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,yt.__webglColorRenderbuffer[_t]);let zt=n.get(v[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(x.depthBuffer&&x.resolveDepthBuffer===!1&&c){let v=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function R(x){return Math.min(s.maxSamples,x.samples)}function z(x){let v=n.get(x);return x.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function N(x){let v=o.render.frame;f.get(x)!==v&&(f.set(x,v),x.update())}function Z(x,v){let V=x.colorSpace,j=x.format,ht=x.type;return x.isCompressedTexture===!0||x.isVideoTexture===!0||V!==ji&&V!==kn&&(re.getTransfer(V)===he?(j!==cn||ht!==An)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),v}function K(x){return typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement?(l.width=x.naturalWidth||x.width,l.height=x.naturalHeight||x.height):typeof VideoFrame<"u"&&x instanceof VideoFrame?(l.width=x.displayWidth,l.height=x.displayHeight):(l.width=x.width,l.height=x.height),l}this.allocateTextureUnit=P,this.resetTextureUnits=q,this.setTexture2D=G,this.setTexture2DArray=H,this.setTexture3D=rt,this.setTextureCube=W,this.rebindTextures=Pt,this.setupRenderTarget=it,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=T,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=z}function zm(i,t){function e(n,s=kn){let r,o=re.getTransfer(s);if(n===An)return i.UNSIGNED_BYTE;if(n===Xa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===qa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_l)return i.BYTE;if(n===vl)return i.SHORT;if(n===ms)return i.UNSIGNED_SHORT;if(n===Wa)return i.INT;if(n===Cn)return i.UNSIGNED_INT;if(n===pn)return i.FLOAT;if(n===Ts)return i.HALF_FLOAT;if(n===yl)return i.ALPHA;if(n===Ml)return i.RGB;if(n===cn)return i.RGBA;if(n===Sl)return i.LUMINANCE;if(n===bl)return i.LUMINANCE_ALPHA;if(n===zi)return i.DEPTH_COMPONENT;if(n===qi)return i.DEPTH_STENCIL;if(n===Ya)return i.RED;if(n===Za)return i.RED_INTEGER;if(n===Tl)return i.RG;if(n===Ja)return i.RG_INTEGER;if(n===$a)return i.RGBA_INTEGER;if(n===js||n===Qs||n===tr||n===er)if(o===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===js)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===js)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===er)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Io||n===Po||n===Lo||n===Do)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Io)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Po)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Lo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Do)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Uo||n===No||n===Fo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Uo||n===No)return o===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fo)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Oo||n===Bo||n===zo||n===ko||n===Vo||n===Ho||n===Go||n===Wo||n===Xo||n===qo||n===Yo||n===Zo||n===Jo||n===$o)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Oo)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bo)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zo)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ko)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vo)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ho)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Go)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wo)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xo)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qo)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yo)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zo)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jo)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$o)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nr||n===Ko||n===jo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===nr)return o===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ko)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===El||n===Qo||n===ta||n===ea)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===nr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ta)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ea)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ga=class extends De{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Vn=class extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}},km={type:"move"},fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),u=this._getHandJoint(l,_);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let f=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],p=f.position.distanceTo(d.position),h=.02,g=.005;l.inputState.pinching&&p>h+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=h-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(km)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Vn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Vm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hm=`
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

}`,_a=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Oe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ze({vertexShader:Vm,fragmentShader:Hm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},va=class extends Yn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,f=null,d=null,p=null,h=null,g=null,_=new _a,m=e.getContextAttributes(),u=null,E=null,y=[],M=[],I=new wt,L=null,F=new De;F.viewport=new _e;let U=new De;U.viewport=new _e;let C=[F,U],S=new ga,O=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ot){let gt=y[ot];return gt===void 0&&(gt=new fs,y[ot]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(ot){let gt=y[ot];return gt===void 0&&(gt=new fs,y[ot]=gt),gt.getGripSpace()},this.getHand=function(ot){let gt=y[ot];return gt===void 0&&(gt=new fs,y[ot]=gt),gt.getHandSpace()};function P(ot){let gt=M.indexOf(ot.inputSource);if(gt===-1)return;let Mt=y[gt];Mt!==void 0&&(Mt.update(ot.inputSource,ot.frame,l||o),Mt.dispatchEvent({type:ot.type,data:ot.inputSource}))}function B(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",G);for(let ot=0;ot<y.length;ot++){let gt=M[ot];gt!==null&&(M[ot]=null,y[ot].disconnect(gt))}O=null,q=null,_.reset(),t.setRenderTarget(u),h=null,p=null,d=null,s=null,E=null,At.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ot){r=ot,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ot){a=ot,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ot){l=ot},this.getBaseLayer=function(){return p!==null?p:h},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ot){if(s=ot,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",B),s.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let gt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),E=new ln(h.framebufferWidth,h.framebufferHeight,{format:cn,type:An,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let gt=null,Mt=null,pt=null;m.depth&&(pt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=m.stencil?qi:zi,Mt=m.stencil?Xi:Cn);let Et={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};d=new XRWebGLBinding(s,e),p=d.createProjectionLayer(Et),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),E=new ln(p.textureWidth,p.textureHeight,{format:cn,type:An,depthTexture:new Ji(p.textureWidth,p.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),At.setContext(s),At.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function G(ot){for(let gt=0;gt<ot.removed.length;gt++){let Mt=ot.removed[gt],pt=M.indexOf(Mt);pt>=0&&(M[pt]=null,y[pt].disconnect(Mt))}for(let gt=0;gt<ot.added.length;gt++){let Mt=ot.added[gt],pt=M.indexOf(Mt);if(pt===-1){for(let Lt=0;Lt<y.length;Lt++)if(Lt>=M.length){M.push(Mt),pt=Lt;break}else if(M[Lt]===null){M[Lt]=Mt,pt=Lt;break}if(pt===-1)break}let Et=y[pt];Et&&Et.connect(Mt)}}let H=new X,rt=new X;function W(ot,gt,Mt){H.setFromMatrixPosition(gt.matrixWorld),rt.setFromMatrixPosition(Mt.matrixWorld);let pt=H.distanceTo(rt),Et=gt.projectionMatrix.elements,Lt=Mt.projectionMatrix.elements,Pt=Et[14]/(Et[10]-1),it=Et[14]/(Et[10]+1),k=(Et[9]+1)/Et[5],st=(Et[9]-1)/Et[5],b=(Et[8]-1)/Et[0],T=(Lt[8]+1)/Lt[0],R=Pt*b,z=Pt*T,N=pt/(-b+T),Z=N*-b;if(gt.matrixWorld.decompose(ot.position,ot.quaternion,ot.scale),ot.translateX(Z),ot.translateZ(N),ot.matrixWorld.compose(ot.position,ot.quaternion,ot.scale),ot.matrixWorldInverse.copy(ot.matrixWorld).invert(),Et[10]===-1)ot.projectionMatrix.copy(gt.projectionMatrix),ot.projectionMatrixInverse.copy(gt.projectionMatrixInverse);else{let K=Pt+N,x=it+N,v=R-Z,V=z+(pt-Z),j=k*it/x*K,ht=st*it/x*K;ot.projectionMatrix.makePerspective(v,V,j,ht,K,x),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert()}}function lt(ot,gt){gt===null?ot.matrixWorld.copy(ot.matrix):ot.matrixWorld.multiplyMatrices(gt.matrixWorld,ot.matrix),ot.matrixWorldInverse.copy(ot.matrixWorld).invert()}this.updateCamera=function(ot){if(s===null)return;let gt=ot.near,Mt=ot.far;_.texture!==null&&(_.depthNear>0&&(gt=_.depthNear),_.depthFar>0&&(Mt=_.depthFar)),S.near=U.near=F.near=gt,S.far=U.far=F.far=Mt,(O!==S.near||q!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),O=S.near,q=S.far),F.layers.mask=ot.layers.mask|2,U.layers.mask=ot.layers.mask|4,S.layers.mask=F.layers.mask|U.layers.mask;let pt=ot.parent,Et=S.cameras;lt(S,pt);for(let Lt=0;Lt<Et.length;Lt++)lt(Et[Lt],pt);Et.length===2?W(S,F,U):S.projectionMatrix.copy(F.projectionMatrix),xt(ot,S,pt)};function xt(ot,gt,Mt){Mt===null?ot.matrix.copy(gt.matrixWorld):(ot.matrix.copy(Mt.matrixWorld),ot.matrix.invert(),ot.matrix.multiply(gt.matrixWorld)),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.updateMatrixWorld(!0),ot.projectionMatrix.copy(gt.projectionMatrix),ot.projectionMatrixInverse.copy(gt.projectionMatrixInverse),ot.isPerspectiveCamera&&(ot.fov=gs*2*Math.atan(1/ot.projectionMatrix.elements[5]),ot.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(p===null&&h===null))return c},this.setFoveation=function(ot){c=ot,p!==null&&(p.fixedFoveation=ot),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=ot)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let Tt=null;function Ct(ot,gt){if(f=gt.getViewerPose(l||o),g=gt,f!==null){let Mt=f.views;h!==null&&(t.setRenderTargetFramebuffer(E,h.framebuffer),t.setRenderTarget(E));let pt=!1;Mt.length!==S.cameras.length&&(S.cameras.length=0,pt=!0);for(let Lt=0;Lt<Mt.length;Lt++){let Pt=Mt[Lt],it=null;if(h!==null)it=h.getViewport(Pt);else{let st=d.getViewSubImage(p,Pt);it=st.viewport,Lt===0&&(t.setRenderTargetTextures(E,st.colorTexture,p.ignoreDepthValues?void 0:st.depthStencilTexture),t.setRenderTarget(E))}let k=C[Lt];k===void 0&&(k=new De,k.layers.enable(Lt),k.viewport=new _e,C[Lt]=k),k.matrix.fromArray(Pt.transform.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale),k.projectionMatrix.fromArray(Pt.projectionMatrix),k.projectionMatrixInverse.copy(k.projectionMatrix).invert(),k.viewport.set(it.x,it.y,it.width,it.height),Lt===0&&(S.matrix.copy(k.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),pt===!0&&S.cameras.push(k)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")){let Lt=d.getDepthInformation(Mt[0]);Lt&&Lt.isValid&&Lt.texture&&_.init(t,Lt,s.renderState)}}for(let Mt=0;Mt<y.length;Mt++){let pt=M[Mt],Et=y[Mt];pt!==null&&Et!==void 0&&Et.update(pt,gt,l||o)}Tt&&Tt(ot,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),g=null}let At=new Pl;At.setAnimationLoop(Ct),this.setAnimationLoop=function(ot){Tt=ot},this.dispose=function(){}}},ni=new Be,Gm=new le;function Wm(i,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,Il(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,E,y,M){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),d(m,u)):u.isMeshPhongMaterial?(r(m,u),f(m,u)):u.isMeshStandardMaterial?(r(m,u),p(m,u),u.isMeshPhysicalMaterial&&h(m,u,M)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),_(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?c(m,u,E,y):u.isSpriteMaterial?l(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Ie&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Ie&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let E=t.get(u),y=E.envMap,M=E.envMapRotation;y&&(m.envMap.value=y,ni.copy(M),ni.x*=-1,ni.y*=-1,ni.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ni.y*=-1,ni.z*=-1),m.envMapRotation.value.setFromMatrix4(Gm.makeRotationFromEuler(ni)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function c(m,u,E,y){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*E,m.scale.value=y*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function l(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function f(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function p(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function h(m,u,E){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ie&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function _(m,u){let E=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Xm(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,y){let M=y.program;n.uniformBlockBinding(E,M)}function l(E,y){let M=s[E.id];M===void 0&&(g(E),M=f(E),s[E.id]=M,E.addEventListener("dispose",m));let I=y.program;n.updateUBOMapping(E,I);let L=t.render.frame;r[E.id]!==L&&(p(E),r[E.id]=L)}function f(E){let y=d();E.__bindingPointIndex=y;let M=i.createBuffer(),I=E.__size,L=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,I,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,M),M}function d(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(E){let y=s[E.id],M=E.uniforms,I=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let L=0,F=M.length;L<F;L++){let U=Array.isArray(M[L])?M[L]:[M[L]];for(let C=0,S=U.length;C<S;C++){let O=U[C];if(h(O,L,C,I)===!0){let q=O.__offset,P=Array.isArray(O.value)?O.value:[O.value],B=0;for(let G=0;G<P.length;G++){let H=P[G],rt=_(H);typeof H=="number"||typeof H=="boolean"?(O.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,q+B,O.__data)):H.isMatrix3?(O.__data[0]=H.elements[0],O.__data[1]=H.elements[1],O.__data[2]=H.elements[2],O.__data[3]=0,O.__data[4]=H.elements[3],O.__data[5]=H.elements[4],O.__data[6]=H.elements[5],O.__data[7]=0,O.__data[8]=H.elements[6],O.__data[9]=H.elements[7],O.__data[10]=H.elements[8],O.__data[11]=0):(H.toArray(O.__data,B),B+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,q,O.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(E,y,M,I){let L=E.value,F=y+"_"+M;if(I[F]===void 0)return typeof L=="number"||typeof L=="boolean"?I[F]=L:I[F]=L.clone(),!0;{let U=I[F];if(typeof L=="number"||typeof L=="boolean"){if(U!==L)return I[F]=L,!0}else if(U.equals(L)===!1)return U.copy(L),!0}return!1}function g(E){let y=E.uniforms,M=0,I=16;for(let F=0,U=y.length;F<U;F++){let C=Array.isArray(y[F])?y[F]:[y[F]];for(let S=0,O=C.length;S<O;S++){let q=C[S],P=Array.isArray(q.value)?q.value:[q.value];for(let B=0,G=P.length;B<G;B++){let H=P[B],rt=_(H),W=M%I,lt=W%rt.boundary,xt=W+lt;M+=lt,xt!==0&&I-xt<rt.storage&&(M+=I-xt),q.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=M,M+=rt.storage}}}let L=M%I;return L>0&&(M+=I-L),E.__size=M,E.__cache={},this}function _(E){let y={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(y.boundary=4,y.storage=4):E.isVector2?(y.boundary=8,y.storage=8):E.isVector3||E.isColor?(y.boundary=16,y.storage=12):E.isVector4?(y.boundary=16,y.storage=16):E.isMatrix3?(y.boundary=48,y.storage=48):E.isMatrix4?(y.boundary=64,y.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),y}function m(E){let y=E.target;y.removeEventListener("dispose",m);let M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function u(){for(let E in s)i.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:c,update:l,dispose:u}}var pr=class{constructor(t={}){let{canvas:e=Zh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,u=null,E=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Re,this.toneMapping=Gn,this.toneMappingExposure=1;let M=this,I=!1,L=0,F=0,U=null,C=-1,S=null,O=new _e,q=new _e,P=null,B=new te(0),G=0,H=e.width,rt=e.height,W=1,lt=null,xt=null,Tt=new _e(0,0,H,rt),Ct=new _e(0,0,H,rt),At=!1,ot=new vs,gt=!1,Mt=!1,pt=new le,Et=new le,Lt=new X,Pt=new _e,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},k=!1;function st(){return U===null?W:1}let b=n;function T(w,Q){return e.getContext(w,Q)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Va}`),e.addEventListener("webglcontextlost",vt,!1),e.addEventListener("webglcontextrestored",A,!1),e.addEventListener("webglcontextcreationerror",D,!1),b===null){let Q="webgl2";if(b=T(Q,w),b===null)throw T(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let R,z,N,Z,K,x,v,V,j,ht,ut,yt,dt,_t,zt,St,Ot,Gt,Wt,Dt,ne,Yt,se,J;function Ut(){R=new ap(b),R.init(),Yt=new zm(b,R),z=new ep(b,R,t,Yt),N=new Fm(b,R),z.reverseDepthBuffer&&p&&N.buffers.depth.setReversed(!0),Z=new hp(b),K=new bm,x=new Bm(b,R,N,K,z,Yt,Z),v=new ip(M),V=new op(M),j=new gu(b),se=new Qd(b,j),ht=new cp(b,j,Z,se),ut=new fp(b,ht,j,Z),Wt=new up(b,z,x),St=new np(K),yt=new Sm(M,v,V,R,z,se,St),dt=new Wm(M,K),_t=new Em,zt=new Pm(R),Gt=new jd(M,v,V,N,ut,h,c),Ot=new Um(M,ut,z),J=new Xm(b,Z,z,N),Dt=new tp(b,R,Z),ne=new lp(b,R,Z),Z.programs=yt.programs,M.capabilities=z,M.extensions=R,M.properties=K,M.renderLists=_t,M.shadowMap=Ot,M.state=N,M.info=Z}Ut();let ft=new va(M,b);this.xr=ft,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){let w=R.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=R.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(w){w!==void 0&&(W=w,this.setSize(H,rt,!1))},this.getSize=function(w){return w.set(H,rt)},this.setSize=function(w,Q,at=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=w,rt=Q,e.width=Math.floor(w*W),e.height=Math.floor(Q*W),at===!0&&(e.style.width=w+"px",e.style.height=Q+"px"),this.setViewport(0,0,w,Q)},this.getDrawingBufferSize=function(w){return w.set(H*W,rt*W).floor()},this.setDrawingBufferSize=function(w,Q,at){H=w,rt=Q,W=at,e.width=Math.floor(w*at),e.height=Math.floor(Q*at),this.setViewport(0,0,w,Q)},this.getCurrentViewport=function(w){return w.copy(O)},this.getViewport=function(w){return w.copy(Tt)},this.setViewport=function(w,Q,at,ct){w.isVector4?Tt.set(w.x,w.y,w.z,w.w):Tt.set(w,Q,at,ct),N.viewport(O.copy(Tt).multiplyScalar(W).round())},this.getScissor=function(w){return w.copy(Ct)},this.setScissor=function(w,Q,at,ct){w.isVector4?Ct.set(w.x,w.y,w.z,w.w):Ct.set(w,Q,at,ct),N.scissor(q.copy(Ct).multiplyScalar(W).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(w){N.setScissorTest(At=w)},this.setOpaqueSort=function(w){lt=w},this.setTransparentSort=function(w){xt=w},this.getClearColor=function(w){return w.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor.apply(Gt,arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha.apply(Gt,arguments)},this.clear=function(w=!0,Q=!0,at=!0){let ct=0;if(w){let et=!1;if(U!==null){let It=U.texture.format;et=It===$a||It===Ja||It===Za}if(et){let It=U.texture.type,Bt=It===An||It===Cn||It===ms||It===Xi||It===Xa||It===qa,kt=Gt.getClearColor(),Vt=Gt.getClearAlpha(),Kt=kt.r,jt=kt.g,Ht=kt.b;Bt?(g[0]=Kt,g[1]=jt,g[2]=Ht,g[3]=Vt,b.clearBufferuiv(b.COLOR,0,g)):(_[0]=Kt,_[1]=jt,_[2]=Ht,_[3]=Vt,b.clearBufferiv(b.COLOR,0,_))}else ct|=b.COLOR_BUFFER_BIT}Q&&(ct|=b.DEPTH_BUFFER_BIT),at&&(ct|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),b.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",vt,!1),e.removeEventListener("webglcontextrestored",A,!1),e.removeEventListener("webglcontextcreationerror",D,!1),_t.dispose(),zt.dispose(),K.dispose(),v.dispose(),V.dispose(),ut.dispose(),se.dispose(),J.dispose(),yt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",mt),ft.removeEventListener("sessionend",Zt),Nt.stop()};function vt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function A(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let w=Z.autoReset,Q=Ot.enabled,at=Ot.autoUpdate,ct=Ot.needsUpdate,et=Ot.type;Ut(),Z.autoReset=w,Ot.enabled=Q,Ot.autoUpdate=at,Ot.needsUpdate=ct,Ot.type=et}function D(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function tt(w){let Q=w.target;Q.removeEventListener("dispose",tt),nt(Q)}function nt(w){Y(w),K.remove(w)}function Y(w){let Q=K.get(w).programs;Q!==void 0&&(Q.forEach(function(at){yt.releaseProgram(at)}),w.isShaderMaterial&&yt.releaseShaderCache(w))}this.renderBufferDirect=function(w,Q,at,ct,et,It){Q===null&&(Q=it);let Bt=et.isMesh&&et.matrixWorld.determinant()<0,kt=gn(w,Q,at,ct,et);N.setMaterial(ct,Bt);let Vt=at.index,Kt=1;if(ct.wireframe===!0){if(Vt=ht.getWireframeAttribute(at),Vt===void 0)return;Kt=2}let jt=at.drawRange,Ht=at.attributes.position,oe=jt.start*Kt,ue=(jt.start+jt.count)*Kt;It!==null&&(oe=Math.max(oe,It.start*Kt),ue=Math.min(ue,(It.start+It.count)*Kt)),Vt!==null?(oe=Math.max(oe,0),ue=Math.min(ue,Vt.count)):Ht!=null&&(oe=Math.max(oe,0),ue=Math.min(ue,Ht.count));let fe=ue-oe;if(fe<0||fe===1/0)return;se.setup(et,ct,kt,at,Vt);let Fe,ae=Dt;if(Vt!==null&&(Fe=j.get(Vt),ae=ne,ae.setIndex(Fe)),et.isMesh)ct.wireframe===!0?(N.setLineWidth(ct.wireframeLinewidth*st()),ae.setMode(b.LINES)):ae.setMode(b.TRIANGLES);else if(et.isLine){let Xt=ct.linewidth;Xt===void 0&&(Xt=1),N.setLineWidth(Xt*st()),et.isLineSegments?ae.setMode(b.LINES):et.isLineLoop?ae.setMode(b.LINE_LOOP):ae.setMode(b.LINE_STRIP)}else et.isPoints?ae.setMode(b.POINTS):et.isSprite&&ae.setMode(b.TRIANGLES);if(et.isBatchedMesh)if(et._multiDrawInstances!==null)ae.renderMultiDrawInstances(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount,et._multiDrawInstances);else if(R.get("WEBGL_multi_draw"))ae.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let Xt=et._multiDrawStarts,_n=et._multiDrawCounts,ce=et._multiDrawCount,nn=Vt?j.get(Vt).bytesPerElement:1,xi=K.get(ct).currentProgram.getUniforms();for(let Ve=0;Ve<ce;Ve++)xi.setValue(b,"_gl_DrawID",Ve),ae.render(Xt[Ve]/nn,_n[Ve])}else if(et.isInstancedMesh)ae.renderInstances(oe,fe,et.count);else if(at.isInstancedBufferGeometry){let Xt=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,_n=Math.min(at.instanceCount,Xt);ae.renderInstances(oe,fe,_n)}else ae.render(oe,fe)};function $(w,Q,at){w.transparent===!0&&w.side===Tn&&w.forceSinglePass===!1?(w.side=Ie,w.needsUpdate=!0,vi(w,Q,at),w.side=Xn,w.needsUpdate=!0,vi(w,Q,at),w.side=Tn):vi(w,Q,at)}this.compile=function(w,Q,at=null){at===null&&(at=w),u=zt.get(at),u.init(Q),y.push(u),at.traverseVisible(function(et){et.isLight&&et.layers.test(Q.layers)&&(u.pushLight(et),et.castShadow&&u.pushShadow(et))}),w!==at&&w.traverseVisible(function(et){et.isLight&&et.layers.test(Q.layers)&&(u.pushLight(et),et.castShadow&&u.pushShadow(et))}),u.setupLights();let ct=new Set;return w.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let It=et.material;if(It)if(Array.isArray(It))for(let Bt=0;Bt<It.length;Bt++){let kt=It[Bt];$(kt,at,et),ct.add(kt)}else $(It,at,et),ct.add(It)}),y.pop(),u=null,ct},this.compileAsync=function(w,Q,at=null){let ct=this.compile(w,Q,at);return new Promise(et=>{function It(){if(ct.forEach(function(Bt){K.get(Bt).currentProgram.isReady()&&ct.delete(Bt)}),ct.size===0){et(w);return}setTimeout(It,10)}R.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let bt=null;function Rt(w){bt&&bt(w)}function mt(){Nt.stop()}function Zt(){Nt.start()}let Nt=new Pl;Nt.setAnimationLoop(Rt),typeof self<"u"&&Nt.setContext(self),this.setAnimationLoop=function(w){bt=w,ft.setAnimationLoop(w),w===null?Nt.stop():Nt.start()},ft.addEventListener("sessionstart",mt),ft.addEventListener("sessionend",Zt),this.render=function(w,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(Q),Q=ft.getCamera()),w.isScene===!0&&w.onBeforeRender(M,w,Q,U),u=zt.get(w,y.length),u.init(Q),y.push(u),Et.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),ot.setFromProjectionMatrix(Et),Mt=this.localClippingEnabled,gt=St.init(this.clippingPlanes,Mt),m=_t.get(w,E.length),m.init(),E.push(m),ft.enabled===!0&&ft.isPresenting===!0){let It=M.xr.getDepthSensingMesh();It!==null&&qt(It,Q,-1/0,M.sortObjects)}qt(w,Q,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(lt,xt),k=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,k&&Gt.addToRenderList(m,w),this.info.render.frame++,gt===!0&&St.beginShadows();let at=u.state.shadowsArray;Ot.render(at,w,Q),gt===!0&&St.endShadows(),this.info.autoReset===!0&&this.info.reset();let ct=m.opaque,et=m.transmissive;if(u.setupLights(),Q.isArrayCamera){let It=Q.cameras;if(et.length>0)for(let Bt=0,kt=It.length;Bt<kt;Bt++){let Vt=It[Bt];tn(ct,et,w,Vt)}k&&Gt.render(w);for(let Bt=0,kt=It.length;Bt<kt;Bt++){let Vt=It[Bt];$t(m,w,Vt,Vt.viewport)}}else et.length>0&&tn(ct,et,w,Q),k&&Gt.render(w),$t(m,w,Q);U!==null&&(x.updateMultisampleRenderTarget(U),x.updateRenderTargetMipmap(U)),w.isScene===!0&&w.onAfterRender(M,w,Q),se.resetDefaultState(),C=-1,S=null,y.pop(),y.length>0?(u=y[y.length-1],gt===!0&&St.setGlobalState(M.clippingPlanes,u.state.camera)):u=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function qt(w,Q,at,ct){if(w.visible===!1)return;if(w.layers.test(Q.layers)){if(w.isGroup)at=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(Q);else if(w.isLight)u.pushLight(w),w.castShadow&&u.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||ot.intersectsSprite(w)){ct&&Pt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Et);let Bt=ut.update(w),kt=w.material;kt.visible&&m.push(w,Bt,kt,at,Pt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||ot.intersectsObject(w))){let Bt=ut.update(w),kt=w.material;if(ct&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Pt.copy(w.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),Pt.copy(Bt.boundingSphere.center)),Pt.applyMatrix4(w.matrixWorld).applyMatrix4(Et)),Array.isArray(kt)){let Vt=Bt.groups;for(let Kt=0,jt=Vt.length;Kt<jt;Kt++){let Ht=Vt[Kt],oe=kt[Ht.materialIndex];oe&&oe.visible&&m.push(w,Bt,oe,at,Pt.z,Ht)}}else kt.visible&&m.push(w,Bt,kt,at,Pt.z,null)}}let It=w.children;for(let Bt=0,kt=It.length;Bt<kt;Bt++)qt(It[Bt],Q,at,ct)}function $t(w,Q,at,ct){let et=w.opaque,It=w.transmissive,Bt=w.transparent;u.setupLightsView(at),gt===!0&&St.setGlobalState(M.clippingPlanes,at),ct&&N.viewport(O.copy(ct)),et.length>0&&en(et,Q,at),It.length>0&&en(It,Q,at),Bt.length>0&&en(Bt,Q,at),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function tn(w,Q,at,ct){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[ct.id]===void 0&&(u.state.transmissionRenderTarget[ct.id]=new ln(1,1,{generateMipmaps:!0,type:R.has("EXT_color_buffer_half_float")||R.has("EXT_color_buffer_float")?Ts:An,minFilter:ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));let It=u.state.transmissionRenderTarget[ct.id],Bt=ct.viewport||O;It.setSize(Bt.z,Bt.w);let kt=M.getRenderTarget();M.setRenderTarget(It),M.getClearColor(B),G=M.getClearAlpha(),G<1&&M.setClearColor(16777215,.5),M.clear(),k&&Gt.render(at);let Vt=M.toneMapping;M.toneMapping=Gn;let Kt=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),u.setupLightsView(ct),gt===!0&&St.setGlobalState(M.clippingPlanes,ct),en(w,at,ct),x.updateMultisampleRenderTarget(It),x.updateRenderTargetMipmap(It),R.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let Ht=0,oe=Q.length;Ht<oe;Ht++){let ue=Q[Ht],fe=ue.object,Fe=ue.geometry,ae=ue.material,Xt=ue.group;if(ae.side===Tn&&fe.layers.test(ct.layers)){let _n=ae.side;ae.side=Ie,ae.needsUpdate=!0,_i(fe,at,ct,Fe,ae,Xt),ae.side=_n,ae.needsUpdate=!0,jt=!0}}jt===!0&&(x.updateMultisampleRenderTarget(It),x.updateRenderTargetMipmap(It))}M.setRenderTarget(kt),M.setClearColor(B,G),Kt!==void 0&&(ct.viewport=Kt),M.toneMapping=Vt}function en(w,Q,at){let ct=Q.isScene===!0?Q.overrideMaterial:null;for(let et=0,It=w.length;et<It;et++){let Bt=w[et],kt=Bt.object,Vt=Bt.geometry,Kt=ct===null?Bt.material:ct,jt=Bt.group;kt.layers.test(at.layers)&&_i(kt,Q,at,Vt,Kt,jt)}}function _i(w,Q,at,ct,et,It){w.onBeforeRender(M,Q,at,ct,et,It),w.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),et.onBeforeRender(M,Q,at,ct,w,It),et.transparent===!0&&et.side===Tn&&et.forceSinglePass===!1?(et.side=Ie,et.needsUpdate=!0,M.renderBufferDirect(at,Q,ct,et,w,It),et.side=Xn,et.needsUpdate=!0,M.renderBufferDirect(at,Q,ct,et,w,It),et.side=Tn):M.renderBufferDirect(at,Q,ct,et,w,It),w.onAfterRender(M,Q,at,ct,et,It)}function vi(w,Q,at){Q.isScene!==!0&&(Q=it);let ct=K.get(w),et=u.state.lights,It=u.state.shadowsArray,Bt=et.state.version,kt=yt.getParameters(w,et.state,It,Q,at),Vt=yt.getProgramCacheKey(kt),Kt=ct.programs;ct.environment=w.isMeshStandardMaterial?Q.environment:null,ct.fog=Q.fog,ct.envMap=(w.isMeshStandardMaterial?V:v).get(w.envMap||ct.environment),ct.envMapRotation=ct.environment!==null&&w.envMap===null?Q.environmentRotation:w.envMapRotation,Kt===void 0&&(w.addEventListener("dispose",tt),Kt=new Map,ct.programs=Kt);let jt=Kt.get(Vt);if(jt!==void 0){if(ct.currentProgram===jt&&ct.lightsStateVersion===Bt)return we(w,kt),jt}else kt.uniforms=yt.getUniforms(w),w.onBeforeCompile(kt,M),jt=yt.acquireProgram(kt,Vt),Kt.set(Vt,jt),ct.uniforms=kt.uniforms;let Ht=ct.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ht.clippingPlanes=St.uniform),we(w,kt),ct.needsLights=Br(w),ct.lightsStateVersion=Bt,ct.needsLights&&(Ht.ambientLightColor.value=et.state.ambient,Ht.lightProbe.value=et.state.probe,Ht.directionalLights.value=et.state.directional,Ht.directionalLightShadows.value=et.state.directionalShadow,Ht.spotLights.value=et.state.spot,Ht.spotLightShadows.value=et.state.spotShadow,Ht.rectAreaLights.value=et.state.rectArea,Ht.ltc_1.value=et.state.rectAreaLTC1,Ht.ltc_2.value=et.state.rectAreaLTC2,Ht.pointLights.value=et.state.point,Ht.pointLightShadows.value=et.state.pointShadow,Ht.hemisphereLights.value=et.state.hemi,Ht.directionalShadowMap.value=et.state.directionalShadowMap,Ht.directionalShadowMatrix.value=et.state.directionalShadowMatrix,Ht.spotShadowMap.value=et.state.spotShadowMap,Ht.spotLightMatrix.value=et.state.spotLightMatrix,Ht.spotLightMap.value=et.state.spotLightMap,Ht.pointShadowMap.value=et.state.pointShadowMap,Ht.pointShadowMatrix.value=et.state.pointShadowMatrix),ct.currentProgram=jt,ct.uniformsList=null,jt}function ve(w){if(w.uniformsList===null){let Q=w.currentProgram.getUniforms();w.uniformsList=Vi.seqWithValue(Q.seq,w.uniforms)}return w.uniformsList}function we(w,Q){let at=K.get(w);at.outputColorSpace=Q.outputColorSpace,at.batching=Q.batching,at.batchingColor=Q.batchingColor,at.instancing=Q.instancing,at.instancingColor=Q.instancingColor,at.instancingMorph=Q.instancingMorph,at.skinning=Q.skinning,at.morphTargets=Q.morphTargets,at.morphNormals=Q.morphNormals,at.morphColors=Q.morphColors,at.morphTargetsCount=Q.morphTargetsCount,at.numClippingPlanes=Q.numClippingPlanes,at.numIntersection=Q.numClipIntersection,at.vertexAlphas=Q.vertexAlphas,at.vertexTangents=Q.vertexTangents,at.toneMapping=Q.toneMapping}function gn(w,Q,at,ct,et){Q.isScene!==!0&&(Q=it),x.resetTextureUnits();let It=Q.fog,Bt=ct.isMeshStandardMaterial?Q.environment:null,kt=U===null?M.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:ji,Vt=(ct.isMeshStandardMaterial?V:v).get(ct.envMap||Bt),Kt=ct.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,jt=!!at.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),Ht=!!at.morphAttributes.position,oe=!!at.morphAttributes.normal,ue=!!at.morphAttributes.color,fe=Gn;ct.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(fe=M.toneMapping);let Fe=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,ae=Fe!==void 0?Fe.length:0,Xt=K.get(ct),_n=u.state.lights;if(gt===!0&&(Mt===!0||w!==S)){let Ze=w===S&&ct.id===C;St.setState(ct,w,Ze)}let ce=!1;ct.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==_n.state.version||Xt.outputColorSpace!==kt||et.isBatchedMesh&&Xt.batching===!1||!et.isBatchedMesh&&Xt.batching===!0||et.isBatchedMesh&&Xt.batchingColor===!0&&et.colorTexture===null||et.isBatchedMesh&&Xt.batchingColor===!1&&et.colorTexture!==null||et.isInstancedMesh&&Xt.instancing===!1||!et.isInstancedMesh&&Xt.instancing===!0||et.isSkinnedMesh&&Xt.skinning===!1||!et.isSkinnedMesh&&Xt.skinning===!0||et.isInstancedMesh&&Xt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Xt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Xt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Xt.instancingMorph===!1&&et.morphTexture!==null||Xt.envMap!==Vt||ct.fog===!0&&Xt.fog!==It||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==St.numPlanes||Xt.numIntersection!==St.numIntersection)||Xt.vertexAlphas!==Kt||Xt.vertexTangents!==jt||Xt.morphTargets!==Ht||Xt.morphNormals!==oe||Xt.morphColors!==ue||Xt.toneMapping!==fe||Xt.morphTargetsCount!==ae)&&(ce=!0):(ce=!0,Xt.__version=ct.version);let nn=Xt.currentProgram;ce===!0&&(nn=vi(ct,Q,et));let xi=!1,Ve=!1,ts=!1,de=nn.getUniforms(),fn=Xt.uniforms;if(N.useProgram(nn.program)&&(xi=!0,Ve=!0,ts=!0),ct.id!==C&&(C=ct.id,Ve=!0),xi||S!==w){N.buffers.depth.getReversed()?(pt.copy(w.projectionMatrix),$h(pt),Kh(pt),de.setValue(b,"projectionMatrix",pt)):de.setValue(b,"projectionMatrix",w.projectionMatrix),de.setValue(b,"viewMatrix",w.matrixWorldInverse);let Ln=de.map.cameraPosition;Ln!==void 0&&Ln.setValue(b,Lt.setFromMatrixPosition(w.matrixWorld)),z.logarithmicDepthBuffer&&de.setValue(b,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&de.setValue(b,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,Ve=!0,ts=!0)}if(et.isSkinnedMesh){de.setOptional(b,et,"bindMatrix"),de.setOptional(b,et,"bindMatrixInverse");let Ze=et.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),de.setValue(b,"boneTexture",Ze.boneTexture,x))}et.isBatchedMesh&&(de.setOptional(b,et,"batchingTexture"),de.setValue(b,"batchingTexture",et._matricesTexture,x),de.setOptional(b,et,"batchingIdTexture"),de.setValue(b,"batchingIdTexture",et._indirectTexture,x),de.setOptional(b,et,"batchingColorTexture"),et._colorsTexture!==null&&de.setValue(b,"batchingColorTexture",et._colorsTexture,x));let es=at.morphAttributes;if((es.position!==void 0||es.normal!==void 0||es.color!==void 0)&&Wt.update(et,at,nn),(Ve||Xt.receiveShadow!==et.receiveShadow)&&(Xt.receiveShadow=et.receiveShadow,de.setValue(b,"receiveShadow",et.receiveShadow)),ct.isMeshGouraudMaterial&&ct.envMap!==null&&(fn.envMap.value=Vt,fn.flipEnvMap.value=Vt.isCubeTexture&&Vt.isRenderTargetTexture===!1?-1:1),ct.isMeshStandardMaterial&&ct.envMap===null&&Q.environment!==null&&(fn.envMapIntensity.value=Q.environmentIntensity),Ve&&(de.setValue(b,"toneMappingExposure",M.toneMappingExposure),Xt.needsLights&&$n(fn,ts),It&&ct.fog===!0&&dt.refreshFogUniforms(fn,It),dt.refreshMaterialUniforms(fn,ct,W,rt,u.state.transmissionRenderTarget[w.id]),Vi.upload(b,ve(Xt),fn,x)),ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(Vi.upload(b,ve(Xt),fn,x),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&de.setValue(b,"center",et.center),de.setValue(b,"modelViewMatrix",et.modelViewMatrix),de.setValue(b,"normalMatrix",et.normalMatrix),de.setValue(b,"modelMatrix",et.matrixWorld),ct.isShaderMaterial||ct.isRawShaderMaterial){let Ze=ct.uniformsGroups;for(let Ln=0,Dn=Ze.length;Ln<Dn;Ln++){let nc=Ze[Ln];J.update(nc,nn),J.bind(nc,nn)}}return nn}function $n(w,Q){w.ambientLightColor.needsUpdate=Q,w.lightProbe.needsUpdate=Q,w.directionalLights.needsUpdate=Q,w.directionalLightShadows.needsUpdate=Q,w.pointLights.needsUpdate=Q,w.pointLightShadows.needsUpdate=Q,w.spotLights.needsUpdate=Q,w.spotLightShadows.needsUpdate=Q,w.rectAreaLights.needsUpdate=Q,w.hemisphereLights.needsUpdate=Q}function Br(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(w,Q,at){K.get(w.texture).__webglTexture=Q,K.get(w.depthTexture).__webglTexture=at;let ct=K.get(w);ct.__hasExternalTextures=!0,ct.__autoAllocateDepthBuffer=at===void 0,ct.__autoAllocateDepthBuffer||R.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ct.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,Q){let at=K.get(w);at.__webglFramebuffer=Q,at.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(w,Q=0,at=0){U=w,L=Q,F=at;let ct=!0,et=null,It=!1,Bt=!1;if(w){let Vt=K.get(w);if(Vt.__useDefaultFramebuffer!==void 0)N.bindFramebuffer(b.FRAMEBUFFER,null),ct=!1;else if(Vt.__webglFramebuffer===void 0)x.setupRenderTarget(w);else if(Vt.__hasExternalTextures)x.rebindTextures(w,K.get(w.texture).__webglTexture,K.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ht=w.depthTexture;if(Vt.__boundDepthTexture!==Ht){if(Ht!==null&&K.has(Ht)&&(w.width!==Ht.image.width||w.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");x.setupDepthRenderbuffer(w)}}let Kt=w.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Bt=!0);let jt=K.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(jt[Q])?et=jt[Q][at]:et=jt[Q],It=!0):w.samples>0&&x.useMultisampledRTT(w)===!1?et=K.get(w).__webglMultisampledFramebuffer:Array.isArray(jt)?et=jt[at]:et=jt,O.copy(w.viewport),q.copy(w.scissor),P=w.scissorTest}else O.copy(Tt).multiplyScalar(W).floor(),q.copy(Ct).multiplyScalar(W).floor(),P=At;if(N.bindFramebuffer(b.FRAMEBUFFER,et)&&ct&&N.drawBuffers(w,et),N.viewport(O),N.scissor(q),N.setScissorTest(P),It){let Vt=K.get(w.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Vt.__webglTexture,at)}else if(Bt){let Vt=K.get(w.texture),Kt=Q||0;b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,Vt.__webglTexture,at||0,Kt)}C=-1},this.readRenderTargetPixels=function(w,Q,at,ct,et,It,Bt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=K.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Bt!==void 0&&(kt=kt[Bt]),kt){N.bindFramebuffer(b.FRAMEBUFFER,kt);try{let Vt=w.texture,Kt=Vt.format,jt=Vt.type;if(!z.textureFormatReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!z.textureTypeReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=w.width-ct&&at>=0&&at<=w.height-et&&b.readPixels(Q,at,ct,et,Yt.convert(Kt),Yt.convert(jt),It)}finally{let Vt=U!==null?K.get(U).__webglFramebuffer:null;N.bindFramebuffer(b.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(w,Q,at,ct,et,It,Bt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=K.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Bt!==void 0&&(kt=kt[Bt]),kt){let Vt=w.texture,Kt=Vt.format,jt=Vt.type;if(!z.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!z.textureTypeReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Q>=0&&Q<=w.width-ct&&at>=0&&at<=w.height-et){N.bindFramebuffer(b.FRAMEBUFFER,kt);let Ht=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,Ht),b.bufferData(b.PIXEL_PACK_BUFFER,It.byteLength,b.STREAM_READ),b.readPixels(Q,at,ct,et,Yt.convert(Kt),Yt.convert(jt),0);let oe=U!==null?K.get(U).__webglFramebuffer:null;N.bindFramebuffer(b.FRAMEBUFFER,oe);let ue=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await Jh(b,ue,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,Ht),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,It),b.deleteBuffer(Ht),b.deleteSync(ue),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,Q=null,at=0){w.isTexture!==!0&&(cs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Q=arguments[0]||null,w=arguments[1]);let ct=Math.pow(2,-at),et=Math.floor(w.image.width*ct),It=Math.floor(w.image.height*ct),Bt=Q!==null?Q.x:0,kt=Q!==null?Q.y:0;x.setTexture2D(w,0),b.copyTexSubImage2D(b.TEXTURE_2D,at,0,0,Bt,kt,et,It),N.unbindTexture()},this.copyTextureToTexture=function(w,Q,at=null,ct=null,et=0){w.isTexture!==!0&&(cs("WebGLRenderer: copyTextureToTexture function signature has changed."),ct=arguments[0]||null,w=arguments[1],Q=arguments[2],et=arguments[3]||0,at=null);let It,Bt,kt,Vt,Kt,jt,Ht,oe,ue,fe=w.isCompressedTexture?w.mipmaps[et]:w.image;at!==null?(It=at.max.x-at.min.x,Bt=at.max.y-at.min.y,kt=at.isBox3?at.max.z-at.min.z:1,Vt=at.min.x,Kt=at.min.y,jt=at.isBox3?at.min.z:0):(It=fe.width,Bt=fe.height,kt=fe.depth||1,Vt=0,Kt=0,jt=0),ct!==null?(Ht=ct.x,oe=ct.y,ue=ct.z):(Ht=0,oe=0,ue=0);let Fe=Yt.convert(Q.format),ae=Yt.convert(Q.type),Xt;Q.isData3DTexture?(x.setTexture3D(Q,0),Xt=b.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(x.setTexture2DArray(Q,0),Xt=b.TEXTURE_2D_ARRAY):(x.setTexture2D(Q,0),Xt=b.TEXTURE_2D),b.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,Q.flipY),b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),b.pixelStorei(b.UNPACK_ALIGNMENT,Q.unpackAlignment);let _n=b.getParameter(b.UNPACK_ROW_LENGTH),ce=b.getParameter(b.UNPACK_IMAGE_HEIGHT),nn=b.getParameter(b.UNPACK_SKIP_PIXELS),xi=b.getParameter(b.UNPACK_SKIP_ROWS),Ve=b.getParameter(b.UNPACK_SKIP_IMAGES);b.pixelStorei(b.UNPACK_ROW_LENGTH,fe.width),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,fe.height),b.pixelStorei(b.UNPACK_SKIP_PIXELS,Vt),b.pixelStorei(b.UNPACK_SKIP_ROWS,Kt),b.pixelStorei(b.UNPACK_SKIP_IMAGES,jt);let ts=w.isDataArrayTexture||w.isData3DTexture,de=Q.isDataArrayTexture||Q.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let fn=K.get(w),es=K.get(Q),Ze=K.get(fn.__renderTarget),Ln=K.get(es.__renderTarget);N.bindFramebuffer(b.READ_FRAMEBUFFER,Ze.__webglFramebuffer),N.bindFramebuffer(b.DRAW_FRAMEBUFFER,Ln.__webglFramebuffer);for(let Dn=0;Dn<kt;Dn++)ts&&b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,K.get(w).__webglTexture,et,jt+Dn),w.isDepthTexture?(de&&b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,K.get(Q).__webglTexture,et,ue+Dn),b.blitFramebuffer(Vt,Kt,It,Bt,Ht,oe,It,Bt,b.DEPTH_BUFFER_BIT,b.NEAREST)):de?b.copyTexSubImage3D(Xt,et,Ht,oe,ue+Dn,Vt,Kt,It,Bt):b.copyTexSubImage2D(Xt,et,Ht,oe,ue+Dn,Vt,Kt,It,Bt);N.bindFramebuffer(b.READ_FRAMEBUFFER,null),N.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else de?w.isDataTexture||w.isData3DTexture?b.texSubImage3D(Xt,et,Ht,oe,ue,It,Bt,kt,Fe,ae,fe.data):Q.isCompressedArrayTexture?b.compressedTexSubImage3D(Xt,et,Ht,oe,ue,It,Bt,kt,Fe,fe.data):b.texSubImage3D(Xt,et,Ht,oe,ue,It,Bt,kt,Fe,ae,fe):w.isDataTexture?b.texSubImage2D(b.TEXTURE_2D,et,Ht,oe,It,Bt,Fe,ae,fe.data):w.isCompressedTexture?b.compressedTexSubImage2D(b.TEXTURE_2D,et,Ht,oe,fe.width,fe.height,Fe,fe.data):b.texSubImage2D(b.TEXTURE_2D,et,Ht,oe,It,Bt,Fe,ae,fe);b.pixelStorei(b.UNPACK_ROW_LENGTH,_n),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,ce),b.pixelStorei(b.UNPACK_SKIP_PIXELS,nn),b.pixelStorei(b.UNPACK_SKIP_ROWS,xi),b.pixelStorei(b.UNPACK_SKIP_IMAGES,Ve),et===0&&Q.generateMipmaps&&b.generateMipmap(Xt),N.unbindTexture()},this.copyTextureToTexture3D=function(w,Q,at=null,ct=null,et=0){return w.isTexture!==!0&&(cs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),at=arguments[0]||null,ct=arguments[1]||null,w=arguments[2],Q=arguments[3],et=arguments[4]||0),cs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,Q,at,ct,et)},this.initRenderTarget=function(w){K.get(w).__webglFramebuffer===void 0&&x.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?x.setTextureCube(w,0):w.isData3DTexture?x.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?x.setTexture2DArray(w,0):x.setTexture2D(w,0),N.unbindTexture()},this.resetState=function(){L=0,F=0,U=null,N.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}},mr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new te(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var $i=class extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Be,this.environmentIntensity=1,this.environmentRotation=new Be,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var xs=class extends Oe{constructor(t=null,e=1,n=1,s,r,o,a,c,l=We,f=We,d,p){super(null,o,a,c,l,f,s,r,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gr=class extends Xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ui=new le,sl=new le,Ys=[],rl=new Rn,qm=new le,os=new me,as=new li,_r=class extends me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new gr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,qm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ui),rl.copy(t.boundingBox).applyMatrix4(Ui),this.boundingBox.union(rl)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ui),as.copy(t.boundingSphere).applyMatrix4(Ui),this.boundingSphere.union(as)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(os.geometry=this.geometry,os.material=this.material,os.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),as.copy(this.boundingSphere),as.applyMatrix4(n),t.ray.intersectsSphere(as)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ui),sl.multiplyMatrices(n,Ui),os.matrixWorld=sl,os.raycast(t,Ys);for(let o=0,a=Ys.length;o<a;o++){let c=Ys[o];c.instanceId=r,c.object=this,e.push(c)}Ys.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new xs(new Float32Array(s*this.count),s,this.count,Ya,pn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var vr=class extends Oe{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ke=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let f=n[s],p=n[s+1]-f,h=(o-f)/p;return(s+h)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new wt:new X);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new X,s=[],r=[],o=[],a=new X,c=new le;for(let h=0;h<=t;h++){let g=h/t;s[h]=this.getTangentAt(g,new X)}r[0]=new X,o[0]=new X;let l=Number.MAX_VALUE,f=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);f<=l&&(l=f,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Te(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(c.makeRotationAxis(a,g))}o[h].crossVectors(s[h],r[h])}if(e===!0){let h=Math.acos(Te(r[0].dot(r[t]),-1,1));h/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(h=-h);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],h*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ys=class extends Ke{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new wt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=c-this.aX,h=l-this.aY;c=p*f-h*d+this.aX,l=p*d+h*f+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},xa=class extends ys{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Qa(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,f,d){let p=(o-r)/l-(a-r)/(l+f)+(a-o)/f,h=(a-o)/f-(c-o)/(f+d)+(c-a)/d;p*=f,h*=f,s(o,a,p,h)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Zs=new X,po=new Qa,mo=new Qa,go=new Qa,ya=class extends Ke{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new X){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,f;this.closed||a>0?l=s[(a-1)%r]:(Zs.subVectors(s[0],s[1]).add(s[0]),l=Zs);let d=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(Zs.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Zs),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),h),_=Math.pow(d.distanceToSquared(p),h),m=Math.pow(p.distanceToSquared(f),h);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),po.initNonuniformCatmullRom(l.x,d.x,p.x,f.x,g,_,m),mo.initNonuniformCatmullRom(l.y,d.y,p.y,f.y,g,_,m),go.initNonuniformCatmullRom(l.z,d.z,p.z,f.z,g,_,m)}else this.curveType==="catmullrom"&&(po.initCatmullRom(l.x,d.x,p.x,f.x,this.tension),mo.initCatmullRom(l.y,d.y,p.y,f.y,this.tension),go.initCatmullRom(l.z,d.z,p.z,f.z,this.tension));return n.set(po.calc(c),mo.calc(c),go.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ol(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Ym(i,t){let e=1-i;return e*e*t}function Zm(i,t){return 2*(1-i)*i*t}function Jm(i,t){return i*i*t}function ds(i,t,e,n){return Ym(i,t)+Zm(i,e)+Jm(i,n)}function $m(i,t){let e=1-i;return e*e*e*t}function Km(i,t){let e=1-i;return 3*e*e*i*t}function jm(i,t){return 3*(1-i)*i*i*t}function Qm(i,t){return i*i*i*t}function ps(i,t,e,n,s){return $m(i,t)+Km(i,e)+jm(i,n)+Qm(i,s)}var xr=class extends Ke{constructor(t=new wt,e=new wt,n=new wt,s=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new wt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ps(t,s.x,r.x,o.x,a.x),ps(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ma=class extends Ke{constructor(t=new X,e=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ps(t,s.x,r.x,o.x,a.x),ps(t,s.y,r.y,o.y,a.y),ps(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yr=class extends Ke{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sa=class extends Ke{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mr=class extends Ke{constructor(t=new wt,e=new wt,n=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new wt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ds(t,s.x,r.x,o.x),ds(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ba=class extends Ke{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ds(t,s.x,r.x,o.x),ds(t,s.y,r.y,o.y),ds(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sr=class extends Ke{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],f=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(ol(a,c.x,l.x,f.x,d.x),ol(a,c.y,l.y,f.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new wt().fromArray(s))}return this}},Ta=Object.freeze({__proto__:null,ArcCurve:xa,CatmullRomCurve3:ya,CubicBezierCurve:xr,CubicBezierCurve3:Ma,EllipseCurve:ys,LineCurve:yr,LineCurve3:Sa,QuadraticBezierCurve:Mr,QuadraticBezierCurve3:ba,SplineCurve:Sr}),Ea=class extends Ke{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ta[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let f=c[l];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ta[s.type]().fromJSON(s))}return this}},br=class extends Ea{constructor(t){super(),this.type="Path",this.currentPoint=new wt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new yr(this.currentPoint.clone(),new wt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Mr(this.currentPoint.clone(),new wt(t,e),new wt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new xr(this.currentPoint.clone(),new wt(t,e),new wt(n,s),new wt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Sr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+l,e+f,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new ys(t,e,n,s,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Zn=class i extends ye{constructor(t=[new wt(0,-.5),new wt(.5,0),new wt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Te(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],f=1/e,d=new X,p=new wt,h=new X,g=new X,_=new X,m=0,u=0;for(let E=0;E<=t.length-1;E++)switch(E){case 0:m=t[E+1].x-t[E].x,u=t[E+1].y-t[E].y,h.x=u*1,h.y=-m,h.z=u*0,_.copy(h),h.normalize(),c.push(h.x,h.y,h.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:m=t[E+1].x-t[E].x,u=t[E+1].y-t[E].y,h.x=u*1,h.y=-m,h.z=u*0,g.copy(h),h.x+=_.x,h.y+=_.y,h.z+=_.z,h.normalize(),c.push(h.x,h.y,h.z),_.copy(g)}for(let E=0;E<=e;E++){let y=n+E*f*s,M=Math.sin(y),I=Math.cos(y);for(let L=0;L<=t.length-1;L++){d.x=t[L].x*M,d.y=t[L].y,d.z=t[L].x*I,o.push(d.x,d.y,d.z),p.x=E/e,p.y=L/(t.length-1),a.push(p.x,p.y);let F=c[3*L+0]*M,U=c[3*L+1],C=c[3*L+0]*I;l.push(F,U,C)}}for(let E=0;E<e;E++)for(let y=0;y<t.length-1;y++){let M=y+E*t.length,I=M,L=M+t.length,F=M+t.length+1,U=M+1;r.push(I,L,U),r.push(F,U,L)}this.setIndex(r),this.setAttribute("position",new ie(o,3)),this.setAttribute("uv",new ie(a,2)),this.setAttribute("normal",new ie(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Tr=class i extends ye{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new X,f=new wt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,p=3;d<=e;d++,p+=3){let h=n+d/e*s;l.x=t*Math.cos(h),l.y=t*Math.sin(h),o.push(l.x,l.y,l.z),a.push(0,0,1),f.x=(o[p]/t+1)/2,f.y=(o[p+1]/t+1)/2,c.push(f.x,f.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(a,3)),this.setAttribute("uv",new ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},qe=class i extends ye{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let f=[],d=[],p=[],h=[],g=0,_=[],m=n/2,u=0;E(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(f),this.setAttribute("position",new ie(d,3)),this.setAttribute("normal",new ie(p,3)),this.setAttribute("uv",new ie(h,2));function E(){let M=new X,I=new X,L=0,F=(e-t)/n;for(let U=0;U<=r;U++){let C=[],S=U/r,O=S*(e-t)+t;for(let q=0;q<=s;q++){let P=q/s,B=P*c+a,G=Math.sin(B),H=Math.cos(B);I.x=O*G,I.y=-S*n+m,I.z=O*H,d.push(I.x,I.y,I.z),M.set(G,F,H).normalize(),p.push(M.x,M.y,M.z),h.push(P,1-S),C.push(g++)}_.push(C)}for(let U=0;U<s;U++)for(let C=0;C<r;C++){let S=_[C][U],O=_[C+1][U],q=_[C+1][U+1],P=_[C][U+1];(t>0||C!==0)&&(f.push(S,O,P),L+=3),(e>0||C!==r-1)&&(f.push(O,q,P),L+=3)}l.addGroup(u,L,0),u+=L}function y(M){let I=g,L=new wt,F=new X,U=0,C=M===!0?t:e,S=M===!0?1:-1;for(let q=1;q<=s;q++)d.push(0,m*S,0),p.push(0,S,0),h.push(.5,.5),g++;let O=g;for(let q=0;q<=s;q++){let B=q/s*c+a,G=Math.cos(B),H=Math.sin(B);F.x=C*H,F.y=m*S,F.z=C*G,d.push(F.x,F.y,F.z),p.push(0,S,0),L.x=G*.5+.5,L.y=H*.5*S+.5,h.push(L.x,L.y),g++}for(let q=0;q<s;q++){let P=I+q,B=O+q;M===!0?f.push(B,B+1,P):f.push(B+1,B,P),U+=3}l.addGroup(u,U,M===!0?1:2),u+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Er=class i extends qe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ke=class extends br{constructor(t){super(t),this.uuid=mi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new br().fromJSON(s))}return this}},t0={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Fl(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,f,d,p,h;if(n&&(r=r0(i,t,r,e)),i.length>80*e){a=l=i[0],c=f=i[1];for(let g=e;g<s;g+=e)d=i[g],p=i[g+1],d<a&&(a=d),p<c&&(c=p),d>l&&(l=d),p>f&&(f=p);h=Math.max(l-a,f-c),h=h!==0?32767/h:0}return Ms(r,o,e,a,c,h,0),o}};function Fl(i,t,e,n,s){let r,o;if(s===g0(i,t,e,n)>0)for(r=t;r<e;r+=n)o=al(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=al(r,i[r],i[r+1],o);return o&&Or(o,o.next)&&(bs(o),o=o.next),o}function fi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Or(e,e.next)||ge(e.prev,e,e.next)===0)){if(bs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ms(i,t,e,n,s,r,o){if(!i)return;!o&&r&&h0(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?n0(i,n,s,r):e0(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),bs(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=i0(fi(i),t,e),Ms(i,t,e,n,s,r,2)):o===2&&s0(i,t,e,n,s,r):Ms(fi(i),t,e,n,s,r,1);break}}}function e0(i){let t=i.prev,e=i,n=i.next;if(ge(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,f=s<r?s<o?s:o:r<o?r:o,d=a<c?a<l?a:l:c<l?c:l,p=s>r?s>o?s:o:r>o?r:o,h=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=f&&g.x<=p&&g.y>=d&&g.y<=h&&Oi(s,a,r,c,o,l,g.x,g.y)&&ge(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function n0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(ge(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,f=s.y,d=r.y,p=o.y,h=a<c?a<l?a:l:c<l?c:l,g=f<d?f<p?f:p:d<p?d:p,_=a>c?a>l?a:l:c>l?c:l,m=f>d?f>p?f:p:d>p?d:p,u=wa(h,g,t,e,n),E=wa(_,m,t,e,n),y=i.prevZ,M=i.nextZ;for(;y&&y.z>=u&&M&&M.z<=E;){if(y.x>=h&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Oi(a,f,c,d,l,p,y.x,y.y)&&ge(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=h&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Oi(a,f,c,d,l,p,M.x,M.y)&&ge(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=u;){if(y.x>=h&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Oi(a,f,c,d,l,p,y.x,y.y)&&ge(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=E;){if(M.x>=h&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Oi(a,f,c,d,l,p,M.x,M.y)&&ge(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function i0(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Or(s,r)&&Ol(s,n,n.next,r)&&Ss(s,r)&&Ss(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),bs(n),bs(n.next),n=i=r),n=n.next}while(n!==i);return fi(n)}function s0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&d0(o,a)){let c=Bl(o,a);o=fi(o,o.next),c=fi(c,c.next),Ms(o,t,e,n,s,r,0),Ms(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function r0(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Fl(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(f0(l));for(s.sort(o0),r=0;r<s.length;r++)e=a0(s[r],e);return e}function o0(i,t){return i.x-t.x}function a0(i,t){let e=c0(i,t);if(!e)return t;let n=Bl(e,i);return fi(n,n.next),fi(e,e.next)}function c0(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let p=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=r&&p>n&&(n=p,s=e.x<e.next.x?e:e.next,p===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,f=1/0,d;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Oi(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),Ss(e,i)&&(d<f||d===f&&(e.x>s.x||e.x===s.x&&l0(s,e)))&&(s=e,f=d)),e=e.next;while(e!==a);return s}function l0(i,t){return ge(i.prev,i,t.prev)<0&&ge(t.next,i,i.next)<0}function h0(i,t,e,n){let s=i;do s.z===0&&(s.z=wa(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,u0(s)}function u0(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function wa(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function f0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Oi(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function d0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!p0(i,t)&&(Ss(i,t)&&Ss(t,i)&&m0(i,t)&&(ge(i.prev,i,t.prev)||ge(i,t.prev,t))||Or(i,t)&&ge(i.prev,i,i.next)>0&&ge(t.prev,t,t.next)>0)}function ge(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Or(i,t){return i.x===t.x&&i.y===t.y}function Ol(i,t,e,n){let s=$s(ge(i,t,e)),r=$s(ge(i,t,n)),o=$s(ge(e,n,i)),a=$s(ge(e,n,t));return!!(s!==r&&o!==a||s===0&&Js(i,e,t)||r===0&&Js(i,n,t)||o===0&&Js(e,i,n)||a===0&&Js(e,t,n))}function Js(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function $s(i){return i>0?1:i<0?-1:0}function p0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ol(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ss(i,t){return ge(i.prev,i,i.next)<0?ge(i,t,i.next)>=0&&ge(i,i.prev,t)>=0:ge(i,t,i.prev)<0||ge(i,i.next,t)<0}function m0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Bl(i,t){let e=new Aa(i.i,i.x,i.y),n=new Aa(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function al(i,t,e,n){let s=new Aa(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function bs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Aa(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function g0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Wn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];cl(t),ll(n,t);let o=t.length;e.forEach(cl);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,ll(n,e[c]);let a=t0.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function cl(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ll(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var hn=class i extends ye{constructor(t=new ke([new wt(.5,.5),new wt(-.5,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new ie(s,3)),this.setAttribute("uv",new ie(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,h=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:h-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,u=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:_0,y,M=!1,I,L,F,U;u&&(y=u.getSpacedPoints(f),M=!0,p=!1,I=u.computeFrenetFrames(f,!1),L=new X,F=new X,U=new X),p||(m=0,h=0,g=0,_=0);let C=a.extractPoints(l),S=C.shape,O=C.holes;if(!Wn.isClockWise(S)){S=S.reverse();for(let k=0,st=O.length;k<st;k++){let b=O[k];Wn.isClockWise(b)&&(O[k]=b.reverse())}}let P=Wn.triangulateShape(S,O),B=S;for(let k=0,st=O.length;k<st;k++){let b=O[k];S=S.concat(b)}function G(k,st,b){return st||console.error("THREE.ExtrudeGeometry: vec does not exist"),k.clone().addScaledVector(st,b)}let H=S.length,rt=P.length;function W(k,st,b){let T,R,z,N=k.x-st.x,Z=k.y-st.y,K=b.x-k.x,x=b.y-k.y,v=N*N+Z*Z,V=N*x-Z*K;if(Math.abs(V)>Number.EPSILON){let j=Math.sqrt(v),ht=Math.sqrt(K*K+x*x),ut=st.x-Z/j,yt=st.y+N/j,dt=b.x-x/ht,_t=b.y+K/ht,zt=((dt-ut)*x-(_t-yt)*K)/(N*x-Z*K);T=ut+N*zt-k.x,R=yt+Z*zt-k.y;let St=T*T+R*R;if(St<=2)return new wt(T,R);z=Math.sqrt(St/2)}else{let j=!1;N>Number.EPSILON?K>Number.EPSILON&&(j=!0):N<-Number.EPSILON?K<-Number.EPSILON&&(j=!0):Math.sign(Z)===Math.sign(x)&&(j=!0),j?(T=-Z,R=N,z=Math.sqrt(v)):(T=N,R=Z,z=Math.sqrt(v/2))}return new wt(T/z,R/z)}let lt=[];for(let k=0,st=B.length,b=st-1,T=k+1;k<st;k++,b++,T++)b===st&&(b=0),T===st&&(T=0),lt[k]=W(B[k],B[b],B[T]);let xt=[],Tt,Ct=lt.concat();for(let k=0,st=O.length;k<st;k++){let b=O[k];Tt=[];for(let T=0,R=b.length,z=R-1,N=T+1;T<R;T++,z++,N++)z===R&&(z=0),N===R&&(N=0),Tt[T]=W(b[T],b[z],b[N]);xt.push(Tt),Ct=Ct.concat(Tt)}for(let k=0;k<m;k++){let st=k/m,b=h*Math.cos(st*Math.PI/2),T=g*Math.sin(st*Math.PI/2)+_;for(let R=0,z=B.length;R<z;R++){let N=G(B[R],lt[R],T);pt(N.x,N.y,-b)}for(let R=0,z=O.length;R<z;R++){let N=O[R];Tt=xt[R];for(let Z=0,K=N.length;Z<K;Z++){let x=G(N[Z],Tt[Z],T);pt(x.x,x.y,-b)}}}let At=g+_;for(let k=0;k<H;k++){let st=p?G(S[k],Ct[k],At):S[k];M?(F.copy(I.normals[0]).multiplyScalar(st.x),L.copy(I.binormals[0]).multiplyScalar(st.y),U.copy(y[0]).add(F).add(L),pt(U.x,U.y,U.z)):pt(st.x,st.y,0)}for(let k=1;k<=f;k++)for(let st=0;st<H;st++){let b=p?G(S[st],Ct[st],At):S[st];M?(F.copy(I.normals[k]).multiplyScalar(b.x),L.copy(I.binormals[k]).multiplyScalar(b.y),U.copy(y[k]).add(F).add(L),pt(U.x,U.y,U.z)):pt(b.x,b.y,d/f*k)}for(let k=m-1;k>=0;k--){let st=k/m,b=h*Math.cos(st*Math.PI/2),T=g*Math.sin(st*Math.PI/2)+_;for(let R=0,z=B.length;R<z;R++){let N=G(B[R],lt[R],T);pt(N.x,N.y,d+b)}for(let R=0,z=O.length;R<z;R++){let N=O[R];Tt=xt[R];for(let Z=0,K=N.length;Z<K;Z++){let x=G(N[Z],Tt[Z],T);M?pt(x.x,x.y+y[f-1].y,y[f-1].x+b):pt(x.x,x.y,d+b)}}}ot(),gt();function ot(){let k=s.length/3;if(p){let st=0,b=H*st;for(let T=0;T<rt;T++){let R=P[T];Et(R[2]+b,R[1]+b,R[0]+b)}st=f+m*2,b=H*st;for(let T=0;T<rt;T++){let R=P[T];Et(R[0]+b,R[1]+b,R[2]+b)}}else{for(let st=0;st<rt;st++){let b=P[st];Et(b[2],b[1],b[0])}for(let st=0;st<rt;st++){let b=P[st];Et(b[0]+H*f,b[1]+H*f,b[2]+H*f)}}n.addGroup(k,s.length/3-k,0)}function gt(){let k=s.length/3,st=0;Mt(B,st),st+=B.length;for(let b=0,T=O.length;b<T;b++){let R=O[b];Mt(R,st),st+=R.length}n.addGroup(k,s.length/3-k,1)}function Mt(k,st){let b=k.length;for(;--b>=0;){let T=b,R=b-1;R<0&&(R=k.length-1);for(let z=0,N=f+m*2;z<N;z++){let Z=H*z,K=H*(z+1),x=st+T+Z,v=st+R+Z,V=st+R+K,j=st+T+K;Lt(x,v,V,j)}}}function pt(k,st,b){c.push(k),c.push(st),c.push(b)}function Et(k,st,b){Pt(k),Pt(st),Pt(b);let T=s.length/3,R=E.generateTopUV(n,s,T-3,T-2,T-1);it(R[0]),it(R[1]),it(R[2])}function Lt(k,st,b,T){Pt(k),Pt(st),Pt(T),Pt(st),Pt(b),Pt(T);let R=s.length/3,z=E.generateSideWallUV(n,s,R-6,R-3,R-2,R-1);it(z[0]),it(z[1]),it(z[3]),it(z[1]),it(z[2]),it(z[3])}function Pt(k){s.push(c[k*3+0]),s.push(c[k*3+1]),s.push(c[k*3+2])}function it(k){r.push(k.x),r.push(k.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return v0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ta[s.type]().fromJSON(s)),new i(n,t.options)}},_0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],f=t[s*3+1];return[new wt(r,o),new wt(a,c),new wt(l,f)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],f=t[n*3+1],d=t[n*3+2],p=t[s*3],h=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],u=t[r*3+2];return Math.abs(a-f)<Math.abs(o-l)?[new wt(o,1-c),new wt(l,1-d),new wt(p,1-g),new wt(_,1-u)]:[new wt(a,1-c),new wt(f,1-d),new wt(h,1-g),new wt(m,1-u)]}};function v0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var wr=class i extends ye{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],f=[],d=t,p=(e-t)/s,h=new X,g=new wt;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let u=r+m/n*o;h.x=d*Math.cos(u),h.y=d*Math.sin(u),c.push(h.x,h.y,h.z),l.push(0,0,1),g.x=(h.x/e+1)/2,g.y=(h.y/e+1)/2,f.push(g.x,g.y)}d+=p}for(let _=0;_<s;_++){let m=_*(n+1);for(let u=0;u<n;u++){let E=u+m,y=E,M=E+n+1,I=E+n+2,L=E+1;a.push(y,M,L),a.push(M,I,L)}}this.setIndex(a),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ar=class i extends ye{constructor(t=new ke([new wt(0,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let f=0;f<t.length;f++)l(t[f]),this.addGroup(a,c,f),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new ie(s,3)),this.setAttribute("normal",new ie(r,3)),this.setAttribute("uv",new ie(o,2));function l(f){let d=s.length/3,p=f.extractPoints(e),h=p.shape,g=p.holes;Wn.isClockWise(h)===!1&&(h=h.reverse());for(let m=0,u=g.length;m<u;m++){let E=g[m];Wn.isClockWise(E)===!0&&(g[m]=E.reverse())}let _=Wn.triangulateShape(h,g);for(let m=0,u=g.length;m<u;m++){let E=g[m];h=h.concat(E)}for(let m=0,u=h.length;m<u;m++){let E=h[m];s.push(E.x,E.y,0),r.push(0,0,1),o.push(E.x,E.y)}for(let m=0,u=_.length;m<u;m++){let E=_[m],y=E[0]+d,M=E[1]+d,I=E[2]+d;n.push(y,M,I),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return x0(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function x0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Jn=class i extends ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,f=[],d=new X,p=new X,h=[],g=[],_=[],m=[];for(let u=0;u<=n;u++){let E=[],y=u/n,M=0;u===0&&o===0?M=.5/e:u===n&&c===Math.PI&&(M=-.5/e);for(let I=0;I<=e;I++){let L=I/e;d.x=-t*Math.cos(s+L*r)*Math.sin(o+y*a),d.y=t*Math.cos(o+y*a),d.z=t*Math.sin(s+L*r)*Math.sin(o+y*a),g.push(d.x,d.y,d.z),p.copy(d).normalize(),_.push(p.x,p.y,p.z),m.push(L+M,1-y),E.push(l++)}f.push(E)}for(let u=0;u<n;u++)for(let E=0;E<e;E++){let y=f[u][E+1],M=f[u][E],I=f[u+1][E],L=f[u+1][E+1];(u!==0||o>0)&&h.push(y,M,L),(u!==n-1||c<Math.PI)&&h.push(M,I,L)}this.setIndex(h),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(_,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var je=class i extends ye{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],f=new X,d=new X,p=new X;for(let h=0;h<=n;h++)for(let g=0;g<=s;g++){let _=g/s*r,m=h/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),p.subVectors(d,f).normalize(),c.push(p.x,p.y,p.z),l.push(g/s),l.push(h/n)}for(let h=1;h<=n;h++)for(let g=1;g<=s;g++){let _=(s+1)*h+g-1,m=(s+1)*(h-1)+g-1,u=(s+1)*(h-1)+g,E=(s+1)*h+g;o.push(_,m,E),o.push(m,u,E)}this.setIndex(o),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(c,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Cr=class extends hi{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wl,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Be,this.combine=Ga,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ks(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function y0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ki=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ca=class extends Ki{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ac,endingEnd:ac}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case cc:r=t,a=2*e-n;break;case lc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case cc:o=t,c=2*n-e;break;case lc:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,f=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,h=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,u=-p*m+2*p*_-p*g,E=(1+p)*m+(-1.5-2*p)*_+(-.5+p)*g+1,y=(-1-h)*m+(1.5+h)*_+.5*g,M=h*m-h*_;for(let I=0;I!==a;++I)r[I]=u*o[f+I]+E*o[l+I]+y*o[c+I]+M*o[d+I];return r}},Ra=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=(n-e)/(s-e),d=1-f;for(let p=0;p!==a;++p)r[p]=o[l+p]*d+o[c+p]*f;return r}},Ia=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},un=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ks(e,this.TimeBufferType),this.values=Ks(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ks(t.times,Array),values:Ks(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ra(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ca(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ir:e=this.InterpolantFactoryMethodDiscrete;break;case na:e=this.InterpolantFactoryMethodLinear;break;case kr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ir;case this.InterpolantFactoryMethodLinear:return na;case this.InterpolantFactoryMethodSmooth:return kr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&y0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===kr,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],f=t[a+1];if(l!==f&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*n,p=d-n,h=d+n;for(let g=0;g!==n;++g){let _=e[d+g];if(_!==e[p+g]||_!==e[h+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,p=o*n;for(let h=0;h!==n;++h)e[p+h]=e[d+h]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};un.prototype.TimeBufferType=Float32Array;un.prototype.ValueBufferType=Float32Array;un.prototype.DefaultInterpolation=na;var di=class extends un{constructor(t,e,n){super(t,e,n)}};di.prototype.ValueTypeName="bool";di.prototype.ValueBufferType=Array;di.prototype.DefaultInterpolation=ir;di.prototype.InterpolantFactoryMethodLinear=void 0;di.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends un{};Pa.prototype.ValueTypeName="color";var La=class extends un{};La.prototype.ValueTypeName="number";var Da=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let f=l+a;l!==f;l+=4)Ee.slerpFlat(r,0,o,l-a,o,l,c);return r}},Rr=class extends un{InterpolantFactoryMethodLinear(t){return new Da(this.times,this.values,this.getValueSize(),t)}};Rr.prototype.ValueTypeName="quaternion";Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var pi=class extends un{constructor(t,e,n){super(t,e,n)}};pi.prototype.ValueTypeName="string";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=ir;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends un{};Ua.prototype.ValueTypeName="vector";var Na=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,d){return l.push(f,d),this},this.removeHandler=function(f){let d=l.indexOf(f);return d!==-1&&l.splice(d,2),this},this.getHandler=function(f){for(let d=0,p=l.length;d<p;d+=2){let h=l[d],g=l[d+1];if(h.global&&(h.lastIndex=0),h.test(f))return g}return null}}},M0=new Na,Fa=class{constructor(t){this.manager=t!==void 0?t:M0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Fa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ir=class extends Ue{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Pr=class extends Ir{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},_o=new le,hl=new X,ul=new X,Oa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vs,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;hl.setFromMatrixPosition(t.matrixWorld),e.position.copy(hl),ul.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ul),e.updateMatrixWorld(),_o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_o),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_o)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ba=class extends Oa{constructor(){super(new Zi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Lr=class extends Ir{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new Ba}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var tc="\\[\\]\\.:\\/",S0=new RegExp("["+tc+"]","g"),ec="[^"+tc+"]",b0="[^"+tc.replace("\\.","")+"]",T0=/((?:WC+[\/:])*)/.source.replace("WC",ec),E0=/(WCOD+)?/.source.replace("WCOD",b0),w0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ec),A0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ec),C0=new RegExp("^"+T0+E0+w0+A0+"$"),R0=["material","materials","bones","map"],za=class{constructor(t,e,n){let s=n||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(S0,"")}static parseTrackName(t){let e=C0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);R0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===l){l=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=za;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var N0=new Float32Array(1);var fl=new le,Dr=class{constructor(t,e,n=0,s=1/0){this.ray=new cr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new _s,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return fl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fl),this}intersectObject(t,e=!0,n=[]){return ka(t,this,n,e),n.sort(dl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)ka(t[s],this,n,e);return n.sort(dl),n}};function dl(i,t){return i.distance-t.distance}function ka(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)ka(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Va}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Va);function I0(){let t=new Uint8Array(1048576),e=487231,n=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,s=new Float32Array(512*512);for(let a=0;a<s.length;a++)s[a]=n()-.5;function r(a,c,l,f=1){let d=a-1,p=a/f-1;for(let h=0;h<512;h++){let g=h*a/(512*f),_=Math.floor(g),m=g-_,u=(_&p)*512,E=(_+1&p)*512;for(let y=0;y<512;y++){let M=y*a/512,I=Math.floor(M),L=M-I,F=I&d,U=I+1&d,C=(s[u+F]*(1-L)+s[u+U]*L)*(1-m)+(s[E+F]*(1-L)+s[E+U]*L)*m,S=4*(h*512+y)+l;t[S]=Math.min(255,Math.max(0,t[S]+Math.round(c*C)))}}}t.fill(128);for(let a=0;a<7;a++)r(8<<a,100*Math.pow(.81,a),0),r(8<<a,89*Math.pow(.86,a),1,8);r(512,205,2),r(128,98,2),r(32,160,3),r(64,111,3);let o=new xs(t,512,512);return o.wrapS=o.wrapT=qn,o.magFilter=$e,o.minFilter=gl,o.generateMipmaps=!0,o.needsUpdate=!0,o}var P0=I0(),zl=`
varying vec3 surface;
varying vec3 facing;
varying vec2 edgeUV;
varying float variation;
`,L0=`
vec3 windows(vec3 pos, vec3 ray, vec2 wobble) {

  // Estimate the opposite side of the street from the facade normal.
  vec2 normal=abs(normalize(cross(dFdx(pos),dFdy(pos)))).xz;
  float across=smoothstep(-.25,.25,normal.x-normal.y);
  float width=mix(17.5,21.4,across);
  float travel=min(85.,width/max(.1,mix(abs(ray.z),abs(ray.x),across)));
  vec3 hit=pos+travel*ray;
  vec2 st=vec2(mix(hit.x,hit.z,across),hit.y)+wobble*vec2(.27,.49);
  vec2 cell=fract(st/vec2(4.1,3.55)+vec2(.24,.56));
  float light=.35+.65*step(.36,abs(cell.x-.5));
  light*=.35+.65*step(.17,cell.y);
  light+=.5*step(.95,cell.y);
  float wallHeight=16.3+5.51*step(.5,fract(st.x*.034));
  float sky=smoothstep(wallHeight-.3,wallHeight+.3,st.y);
  float haze=smoothstep(32.,100.,travel);
  float lit=mix(.14,.47,smoothstep(-.6,.63,ray.x+ray.z*.39));
  vec3 reflection=mix(vec3(.97,.92,.86)*light*lit,vec3(.39,.44,.48),haze);
  reflection=mix(reflection,vec3(.92,1.,1.06),sky);
  return mix(vec3(.05,.045,.04),reflection,smoothstep(-.6,2.1,hit.y));
}
`,D0=`
  vec3 n=normalize(facing);
  vec3 ray=normalize(surface-cameraPosition);
  vec3 spec=reflect(ray,n);
  vec3 weights=abs(n);
  vec2 coord=weights.y>.72?surface.xz:vec2(weights.x>weights.z?surface.z:surface.x,surface.y);
  vec4 stain=texture2D(patina,coord*.197);
  vec4 pores=texture2D(patina,coord*.693+vec2(.32,.22));
  vec4 dust=texture2D(patina,coord*.067+vec2(.22,.116));
  vec2 rim=min(edgeUV,1.-edgeUV);
  float edge=1.-smoothstep(.003,.082,min(rim.x,rim.y));
  float dirt=clamp((.53-stain.r)*1.1+(.51-stain.g)*.66+(.5-pores.r)*.6+(.5-dust.r)*.7,-.24,.67);
  float groundLevel=1.-smoothstep(.06,1.17,surface.y+.6*(stain.r-.5));
  float street=abs(surface.x-13.);
  float underArcade=smoothstep(9.7,13.,street)*(1.-smoothstep(3.4,6.,surface.y))*(1.-smoothstep(5.,8.,surface.z));
  // Attenuate indirect light inside the postal verandahs and under each gallery.
  vec2 corner=max(surface.xz,vec2(-43.));
  float setback=2.1-max(corner.x,corner.y);
  float inPost=step(-45.7,min(surface.x,surface.z))*step(max(surface.x,surface.z),3.55);
  float bayLight=1.-inPost*.901*smoothstep(.17,2.26,setback)*(1.-smoothstep(18.76,19.36,surface.y));
  float wear=(pores.b-.5)*.3+(pores.a-.5)*.17;
  float shine=pow(1.-abs(dot(ray,n)),3.);
  #ifdef ROAD
    vec2 road=surface.xz;
    float seam=abs(abs(road.y-9.66)-1.48);
    float nearRail=1.-smoothstep(.08,.28,abs(seam-.54));
    float cobbles=1.-smoothstep(.72,.97,seam+.075*stain.r);
    float curb=0.;
    float band=texture2D(patina,road*vec2(.16,.037)).g;
    float patches=stain.r*.33+pores.a*.18+dust.r*.34+band*.15;
    float puddle=smoothstep(.56,.67,patches+.09*curb);
    vec3 asphalt=vec3(.368,.352,.337);
    diffuseColor.rgb=mix(asphalt,diffuseColor.rgb,cobbles*.29);
    diffuseColor.rgb*=clamp(1.+.41*(patches-.5)+.55*(stain.b-.5)+.19*(pores.a-.5)+.18*(band-.5)-nearRail*.17-.1*curb-.08*puddle,.19,1.7);
    vec3 flatRay=reflect(ray,normalize(n+vec3(stain.r-.5,0.,stain.a-.5)*.145));
    vec3 glint=windows(surface,flatRay,pores.ga-.5);
    float trackWear=exp(-pow(abs(seam-.54)*7.,2.));
    totalEmissiveRadiance+=glint*(.02+.04*puddle+.02*trackWear)*shine;
  #elif defined(BRICK)
    vec2 coursing=(coord+.0018*vec2(stain.r,pores.r))/vec2(.231,.078);
    coursing.x+=.5*mod(floor(coursing.y),2.);
    vec2 joints=min(fract(coursing),1.-fract(coursing));
    float visible=1.-smoothstep(.5,2.5,fwidth(coursing.y));
    float lime=(1.-smoothstep(.024,.098,min(joints.x*2.8,joints.y)))*visible;
    float shade=fract(sin(dot(floor(coursing),vec2(33.1,11.7)))*2178.443);
    diffuseColor.rgb=mix(diffuseColor.rgb*(.93+.32*(shade-.5)*visible),vec3(.585,.527,.465),.62*lime);
    float lip=(smoothstep(.85,.954,fract(coursing.y))-smoothstep(.955,1.,fract(coursing.y)))*visible;
    diffuseColor.rgb*=bayLight*clamp(1.-.57*dirt+.83*wear-.19*lip,.54,1.22);
  #elif defined(WALK)
    diffuseColor.rgb*=clamp(1.-dirt*.45-underArcade*.26+wear*.9,.52,1.29);
  #elif defined(PANE)
    vec3 refl=windows(surface,spec,vec2(stain.r-.5,pores.r-.5));
    float amount=.123+shine*.229+.125*variation;
    float shadeLine=smoothstep(.12,.71,edgeUV.y);
    float glassPane=step(.07,min(rim.x,rim.y));
    refl*=mix(.49,1.04,shadeLine)*mix(.7,1.,glassPane);
    diffuseColor.rgb*=(.34+.48*variation)*bayLight;
    totalEmissiveRadiance+=refl*bayLight*amount*(.64+.66*stain.r)*(1.-.65*edge);
    diffuseColor.rgb+=.014*bayLight*(stain.a+.5*pores.g);
  #elif defined(LAMP)
    totalEmissiveRadiance=vec3(.85,.72,.51);
  #elif defined(LETTERING)
    diffuseColor.rgb*=clamp(.91-dirt*.65+wear*1.3-edge*.15,.31,1.12);
  #else
    float stone=smoothstep(.24,.58,diffuseColor.g)*smoothstep(7.45,7.96,street);
    float streak=clamp((.46-stain.g)*1.24+(.48-dust.r)*.96,0.,.39);
    float aged=clamp(1.-dirt*.34+wear*.64+(.5-variation)*.065-groundLevel*.114-edge*.05-streak*stone*.42,.53,1.17);
    float accumulated=underArcade*.32;
    float soot=1.-smoothstep(0.,.88,mod(4.99-surface.y,3.55));
    aged*=1.-stone*(.03*soot+.054*edge);
    float fleck=texture2D(patina,coord*1.06).b;
    float drips=clamp((.44-texture2D(patina,coord*vec2(.956,.35)).g)*1.32,0.,.32);
    float minerals=1.+.4*(fleck-.5)+.23*(pores.a-.5)-.28*drips;
    aged*=mix(1.,minerals,stone);
    diffuseColor.rgb*=aged*(1.-accumulated)*bayLight;
    float hard=1.-stone;
    float highlight=pow(max(0.,dot(spec,normalize(vec3(-.37,.87,-.56)))),23.);
    totalEmissiveRadiance+=hard*(.002+.016*shine+.048*highlight)*(.48+pores.a);
    #ifdef RAIL
      totalEmissiveRadiance+=vec3(.19+.54*shine)*clamp(1.-dirt,.15,1.);
    #endif
  #endif
`;function Es(i="STONE",t=null){let e=new Cr({map:t});return e.defines={[i]:1},e.onBeforeCompile=n=>{n.uniforms.patina={value:P0},n.vertexShader=zl+n.vertexShader.replace("#include <project_vertex>",`
      #include <project_vertex>
      edgeUV=uv;
      facing=inverseTransformDirection(transformedNormal,viewMatrix);
      surface=transformed;
      variation=.5;
      #ifdef USE_INSTANCING
        surface=(instanceMatrix*vec4(surface,1.)).xyz;
        variation=fract(dot(instanceMatrix[3].xyz,vec3(12.891,8.734,3.347)));
      #endif
      surface=(modelMatrix*vec4(surface,1.)).xyz;
    `),n.fragmentShader=zl+`uniform sampler2D patina;
`+L0+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+D0)},e}function kl(i){let t=new Ji(1,1,Cn),e=new ln(1,1,{depthTexture:t,samples:Math.min(2,i.capabilities.maxSamples)});e.texture.colorSpace=Re;let n={film:{value:1},picture:{value:e.texture},depth:{value:t},pixel:{value:new wt},range:{value:new wt},aerial:{value:0}},s=new $i,r=new Zi(-1,1,1,-1,0,1);s.add(new me(new mn(2,2),new ze({uniforms:n,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
      uniform sampler2D picture,depth;
      uniform vec2 pixel,range;
      uniform float film,aerial;
      varying vec2 v;
      float gray(vec3 c){return dot(c,vec3(.305,.585,.11));}
      float hash(vec2 p){
        vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
        p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);
      }
      float distanceAt(vec2 at){
        float z=texture2D(depth,at).r;
        return range.x/(1.-z*(1.-range.x/range.y));
      }
      float occlusion(vec2 off,float z,float radius){
        float a=z-distanceAt(v+off);
        float b=z-distanceAt(v-off);
        // Opposite pairs cancel flat oblique surfaces.
        vec2 delta=vec2(a,b)/radius;
        vec2 horizon=clamp(delta*2.4,-1.,1.)*(1.-smoothstep(vec2(1.2),vec2(2.7),abs(delta)));
        return max(0.,horizon.x+horizon.y-.06);
      }
      void main(){
        vec2 p=gl_FragCoord.xy;
        float seed=hash(p);
        vec3 color=texture2D(picture,v).rgb;
        float z=distanceAt(v);
        float ao=0.;
        vec2 dir=vec2(cos(seed*3.14159),sin(seed*3.14159));
        float limit=clamp(.5/(z*pixel.y),4.,44.);
        for(int i=0;i<6;i++){
          float t=(float(i)+.35)/6.;
          float radius=1.45+t*t*limit;
          ao+=occlusion(dir*radius*pixel,z,max(.05,z*pixel.y*radius*2.75));
          dir=mat2(.362,-.932,.932,.362)*dir;
        }
        vec3 glow=vec3(0.);
        vec3 adjacent=vec3(0.);
        for(int i=0;i<4;i++){
          dir=vec2(-dir.y,dir.x);
          adjacent+=texture2D(picture,v+dir*pixel*.86).rgb;
          glow+=texture2D(picture,v+dir*pixel*3.8).rgb;
        }
        adjacent*=.25;glow*=.25;
        color=mix(color,adjacent,.22);
        color*=1.-min(.39,.096*ao)*(1.-smoothstep(35.,105.,z)*(1.-aerial));
        color+=.079*max(vec3(0.),glow-.44);
        vec2 centered=v-.5;
        float falloff=dot(centered,centered);
        color*=1.065-.075*falloff;
        // Photographic toe, midtone contrast and shoulder, then light warm toning.
        float luma=gray(color);
        float density=pow(max(.00001,luma),.502);
        float tone=.028+.948*smoothstep(.036,.901,density);
        vec3 silver=vec3(tone)*vec3(1.003,1.002,.995)+vec3(.001,.001,0.);
        vec3 dye=mix(vec3(luma),color,.82);
        dye=pow(max(dye,vec3(.0001)),vec3(.476));
        dye=.026+.967*smoothstep(vec3(-.13),vec3(1.13),dye);
        float grain=(seed+hash(p*1.64+11.)+hash(p*.84+1.56)-1.5);
        vec3 result=mix(dye,silver,film);
        result+=grain*mix(.008,.019,film)*(.62+.44*sin(tone*3.14159));
        if(aerial>.5 && color.r>.61 && color.g<.75 && color.b<.22)result=mix(result,vec3(1.,.8,.36),.9);
        gl_FragColor=vec4(result,1.);
      }`})));let o=new wt;return(a,c,l,f)=>{i.getDrawingBufferSize(o),e.setSize(o.x,o.y),n.film.value=l?1:0,n.aerial.value=f?1:0,n.pixel.value.set(1/o.x,1/o.y),n.range.value.set(c.near,c.far),i.setRenderTarget(e),i.render(a,c),i.setRenderTarget(null),i.render(s,r)}}function Vl({frame:i,box:t,ball:e,post:n,rod:s,solid:r,label:o,arch:a,windowBay:c,add:l,railing:f,prism:d,sectionName:p}){let{PI:h,sin:g,cos:_}=Math,m=h/2,u=15063748,E=15722712,y=11708307,M=11903367,I=9598033,L=4340276,F=5848108,U=2372401,C=2704201,S=6577751,O=new Tr(1,24,0,h),q=new wr(.86,1,24,1,0,h);function P(T,R,z,N,Z=1){t(T,R-.16*Z,z,N,.22*Z,.47*Z,y),t(T,R-.03*Z,z+.052*Z,N+.04,.114*Z,.61*Z,E),t(T,R+.106*Z,z+.071*Z,N+.088,.17*Z,.77*Z,u)}function B(T,R,z,N,Z,K=0,x=u){t(T,K+N/2,R-.154,z-.055,N,.38,8747366);for(let v=0;v<Z;v++)t(T,K+(v+.5)*N/Z,R,z,N/Z-.024,.312,v%4===2?x:14076857)}function G(T,R,z,N,Z,K=2){t(T,R,z,N+.233,Z+.284,.194,y),t(T,R,z+.101,N,Z,.147,L),t(T,R,z+.184,N-.139,Z-.134,.025,C);for(let x=1;x<K;x++)t(T+N*(x/K-.5),R,z+.219,.046,Z,.065,F);for(let x of[-.073,.23])t(T,R+Z*x,z+.231,N,.053,.085,L);t(T,R-Z*.5-.074,z+.127,N+.363,.158,.37,u)}function H(T,R,z,N,Z=.81){for(let x of[.087,.7,.99])t(T,R+Z*x,z,N,.047,.065,U);let K=Math.round(N/.19);for(let x=0;x<=K;x++)t(T+N*(x/K-.5),R+.49*Z,z,x%5?.023:.046,Z,.034,U)}function rt(T,R,z,N,Z,K=!1){if(K&&l(O,C,T,R,z-.053,N,N,1),l(q,Z,T,R,z+.051,N*1.146,N*1.146,1),t(T,R+N*1.081,z+.093,.243,.402,.147,E),K)for(let x=1;x<6;x++)s(T,R,z,T+N*_(h*x/6),R+N*g(h*x/6),z,.019,L)}function W(T,R,z,N=4.37){t(T,N*.5,R,z,N,.2,F);for(let Z of[-1,1]){let K=T+Z*z*.247;t(K,N*.525,R+.106,z*.456,N*.844,.052,C),t(K,.52,R+.127,z*.465,.674,.135,5782829),t(K,N*.765,R+.171,z*.47,.091,.092,I),t(K,N*.86,R+.172,.048,N*.196,.09,I),s(T+Z*.11,1.016,R+.228,T+Z*.11,1.56,R+.228,.021,I)}for(let Z of[-1,0,1])t(T+Z*z*.487,N*.498,R+.103,.098,N,.211,F);t(T,.169,R+.167,z+.087,.205,.388,y)}function lt(T,R,z,N,Z){a(T,R,z-.201,N,.558,Z),rt(T,R,z+.065,N,y);for(let K of[-1,1])t(T+K*N,R-.087,z,.481,.192,.766,E),t(T+K*N,R-.257,z,.419,.11,.62,y)}function xt(T,R,z,N,Z,K){t(T,R,z+Z*.5,N,.126,Z,K,.077),t(T,R-.216,z+Z,N,.292,.066,K);for(let x of[-1,1])s(T+x*N*.423,R+1.425,z,T+x*N*.423,R-.085,z+Z,.019,U)}function Tt(T,R,z,N,Z,K){i(),t(T,N*.5,R,z,N,Z,K),r(T,R,z,Z),t(T,N+.067,R,z+.045,.14,Z+.05,S);for(let x=0;x<Math.floor(z/1.6);x++)t(T-z/2+.48+1.6*x,N+.148,R,.043,.038,Z-.333,M);for(let x of[-1,1]){let v=T+x*z*.257;t(v,N+.533,R,3.39,.868,Z*.478,M);for(let V of[-1,1]){t(v+V*.88,N+1.169,R,1.92,.105,Z*.502,7827556,0,0,-.322*V);for(let j=-1;j<=1;j++)t(v+V*1.69,N+.556,R+j*Z*.141,.044,.482,Z*.093,C)}t(v+.669,N+1.014,R-.367*Z,.903,1.776,1.28,y),t(v+.669,N+1.957,R-.367*Z,1.136,.105,1.421,u)}for(let x of[-1,1])t(T+x*(z/2-.088),N+.332,R,.202,.636,Z,y),t(T,N+.332,R+x*(Z/2-.089),z,.635,.207,y)}function Ct(T,R,z,N,Z,K){i(T,R);let x=[[.998,0],[1,.069],[.99,.195],[.947,.338],[.878,.481],[.72,.69],[.55,.818],[.321,.924],[.099,.993],[0,1]];l(new Zn(x.map(([v,V])=>new wt(v*N,V*Z)),32),K,0,z,0,1,1,1);for(let v=0;v<12;v++)for(let V=0;V<8;V++){let j=v*h/6,[ht,ut]=x[V],[yt,dt]=x[V+1];s(ht*N*g(j),z+Z*ut,ht*N*_(j),yt*N*g(j),z+Z*dt,yt*N*_(j),.038,y)}n(0,z+Z+.087,0,.213,.191,I),n(0,z+Z+.438,0,.041,.738,U),e(0,z+Z+.797,0,.23,.26,.23,I)}p("alexandra");let At=.49,ot=52.5,gt=.5,Mt=3.8,pt=gt-Mt*_(At),Et=ot-Mt*g(At),Lt=100,Pt=pt-(Lt-Et)*Math.tan(At);d([[Et,pt+1.57],[Lt,Pt+1.57],[Lt,2.74],[ot,2.74],[ot-2.42,.65]],0,21.74,12826274);function it(T,R,z,N){let Z=R*.406;t(T,10.995,-1.832,R+.052,21.83,.443,8879213),W(T,-1.512,R-.27,4.657),B(T-R/2,-.084,R-2*Z,3.5,9),lt(T,3.414,0,Z,u),t(T,4.871,-.195,R+.032,.887,.502,u);for(let K=0;K<4;K++){let x=5.18+K*4.177;if(t(T,x-.064,-.821,R+.044,.188,2.154,u),P(T,x,0,R,.812),t(T-R*.5,x+2.021,-.098,.487,4.189,.58,u),t(T-R*.5,x+.486,-.076,.628,.883,.662,y),t(T-R*.5,x+3.146,.038,.592,.226,.693,E),K>=2){let v=K===3?2:1;for(let V=0;V<v;V++){let j=T+((V+.5)/v-.5)*R;a(j,x+2.827,-.16,R/(2*v),.51,u,v===2?1:.598),v===2&&rt(j,x+2.827,.116,R/(2*v),E)}v===2&&n(T,x+1.46,0,.102,2.93,u)}else t(T,x+3.696,-.125,R,.823,.536,u);G(T,x+1.847,-1.586,R*.712,2.806,3),K===0||K===2?H(T,x+.048,.098,R-.407):t(T,x+.326,-.063,R,.596,.394,u)}P(T,21.88,.065,R,1.25),t(T,22.444,-.121,R+.028,.939,.3,u),t(T,22.46,.037,R*.816,.516,.058,y);for(let K=-2;K<=2;K++)t(T+K*R*.154,22.476,.076,.092,.543,.077,E);t(T,22.973,-.112,R+.128,.138,.569,E),!z&&N%4===1&&(xt(T,3.672,.057,R*.92,1.31,11772804),t(T,23.648,-1.851,.991,3.693,1.023,10451298),t(T,25.59,-1.851,1.226,.212,1.246,y))}let k=(h-At)/3;for(let T=0;T<3;T++){let R=-(T+.5)*k,z=2*Mt*g(k/2),N=Mt*_(k/2);i(ot+g(R)*N,gt+_(R)*N,R),it(0,z,!0,T),o(0,4.79,.264,z+.264,.543,"A. S. WATSON  &  Co.   CHEMISTS",4670779,E,0,!1,!1,[2-T,3]),o(0,9.052,.367,z+.335,.48,"ALEXANDRA    BUILDING",u,L,0,!1,!1,[2-T,3]),T===1&&o(0,3.395,-1.217,1.96,.422,"GRAYS  SHOPS",U,u)}for(let[T,R,z,N,Z]of[[ot,4.3,0,1,12],[Et,pt,h+At,-1,14]]){i(T,R,z);let K=(Lt-T)/(Z*Math.abs(_(z)));for(let x=0;x<Z;x++)it(N*(x+.5)*K,K,!1,x);o(N*3.974,4.738,.241,7.64,.713,"A. S. WATSON & Co.   CHEMISTS",U,E)}i(ot,gt),l(new qe(1.456,3.687,3.249,16),7759962,0,24.124,0,1,1,1);for(let[T,R,z,N]of[[22.481,3.64,.318,u],[25.704,1.627,.38,u],[26.072,1.378,.446,y],[26.392,1.51,.214,E],[28.733,1.269,.309,u],[28.941,1.387,.174,E]])n(0,T,0,R,z,N);for(let T=0;T<8;T++)n(1.053*g(T*h/4),27.565,1.053*_(T*h/4),.132,2.28,u);Ct(ot,gt,29,1.211,1.16,5793895),p("pedder"),Tt(-16.4,60.5,35.04,35.4,14.99,12497816),i(3,60.5,m),r(0,-.749,15,1.986),t(0,19.922,-1.307,14.965,30.91,1.615,14208699);for(let T=-1;T<=1;T++){let R=4.807*T,z=T?3.19:4.049,N=T?1.39:1.964;W(R,-1.524,z+.51),lt(R,3.657,0,N,14274237),t(R,5.623,-.116,4.829,T?1.239:.654,.587,u);for(let Z=0;Z<7;Z++){let K=6.021+Z*3.862;G(R,K+1.751,-.435,z,2.774,T?3:4),(Z===0||Z===1||Z===5)&&H(R,K+.237,-.109,z,.754),Z===5&&rt(R,K+2.473,-.15,z*.452,u,!0),Z>0&&Z<5&&t(R,K-.009,-.236,z+.278,.662,.582,13483946)}for(let Z of[-1,1]){let K=R+Z*(z*.5+.334);B(K,0,.628,9.85,22),t(K,20.166,-.119,.616,20.553,.764,u);for(let x=-2;x<=2;x++)t(K+x*.109,21.86,.28,.046,14.36,.066,E);t(K,29.256,-.013,.898,.309,.923,E),t(K,29.012,-.023,.76,.16,.798,M)}}for(let T of[-1,1]){B(T*7.123,0,.806,9.815,22),B(T*2.401,.019,.964,5.744,13),t(T*7.073,19.933,-.15,.823,20.24,.759,u),n(T*2.287,11.958,.496,.279,4.158,E),n(T*2.287,9.988,.496,.416,.382,y);for(let R=0;R<3;R++)n(T*2.287,13.716+.139*R,.496,.285+.056*R,.146,u);t(T*2.257,9.323,.281,.72,1.274,.846,y)}for(let T of[5.973,9.819,29.873,33.394,35.455])P(0,T,.104,15,1.28);P(0,14.077,.436,5.626,1.094);let st=new ke;st.moveTo(-2.967,0),st.lineTo(0,1.16),st.lineTo(2.967,0),st.closePath(),l(new hn(st,{depth:.36,bevelEnabled:!1}),y,0,14.236,.157,1,1,1);for(let T of[-1,1])t(1.501*T,14.818,.495,3.348,.203,.698,E,0,0,-T*.373);for(let T=-8;T<=8;T++)t(T*.839,29.542,.374,.291,.394,.69,y);for(let T=-2;T<=2;T++)G(T*2.686,34.43,-.443,1.516,1.202);o(0,5.868,.682,4.606,.469,"PEDDER  BUILDING",u,U),Tt(-13.416,48.5,29.148,21.25,8.976,M),i(2.968,48.5,m),r(0,-.898,9,2.086);for(let T of[-3,0,3]){W(T,-1.594,2.866),lt(T,3.262,0,1.25,y),B(T-1.5,0,.545,3.346,8);for(let R=0;R<4;R++){let z=4.77+R*4.118;t(T-1.5,z+2.057,-.141,.414,4.148,.669,u),a(T,z+2.593,-.31,1.5,.506,y,.846),c(T,z+1.691,-1.88,1.39,2.57,F,y,!0),H(T,z,.038,2.873),t(T,z-.139,-.863,3,.219,2.363,u)}}i(2.968,48.5,m),P(0,21.264,0,9.03,1.18),t(0,21.033,-.805,9.016,.31,2.049,u),B(4.43,0,.533,3.338,8),p("queen"),Tt(-17.51,78.188,37.028,29.74,20.31,12300966),Tt(41.54,76.41,32.92,24.66,24.78,12098691);function b(T,R,z,N,Z,K){i(T,R,z);let x=Z/N;r(0,-1.14,Z,2.61);let v=K?24.66:29.74;t(0,v/2+2.5,-.539,Z-.576,v-5,.543,K?10450269:13089700);for(let V=0;V<N;V++){let j=x*(V+.5-N/2),ht=V===0&&(K&&z===0||!K&&z!==0)||V===N-1&&(!K&&z===0||K&&z!==0);W(j,ht?-.498:-1.521,x-(ht?.958:.169),5.07),B(j-x/2,-.048,.72,K?5.529:10.227,K?13:22),K?lt(j,3.872,-.032,x*.405,u):(t(j,5.644,-.285,x,1.236,.541,u),H(j,5.977,.146,x-.614));for(let ut=0;ut<(K?4:6);ut++){let yt=K?5.702+4.713*ut:6.26+3.866*ut;K?(G(j,yt+1.916,-.242,x*.671,2.899,3),B(j-x/2,-.058,.636,4.7,11,yt,M),rt(j,yt+2.737,.047,x*.357,u,!0),t(j,yt-.116,.186,x,.211,.775,u),H(j,yt,.434,x-.305)):(G(j,yt+1.84,-.19,x*.686,2.634,3),t(j-x*.5,yt+1.965,-.093,.611,3.925,.582,y),t(j-x*.5,yt+1.967,.198,.421,3.915,.122,u),ut===4&&H(j,yt+.026,.229,x-.477))}V%3===1&&xt(j,3.798,.056,x*.945,1.421,K?6701366:7042663)}for(let V of K?[5.541,15.066,24.607]:[6.113,10.198,25.67,29.74])P(0,V,.069,Z,1.223);f(0,v+.127,0,Z,u,!0)}b(3,79,m,5,22,!1),b(-16.55,90,0,9,39.1,!1),b(23,77,-m,6,26,!0),b(40.5,90,0,8,35,!0),i(3,90),B(0,0,.882,6.12,14),o(-4.12,5.426,.315,7.104,.852,"QUEEN'S  CAFETERIA",5452331,u),o(-10.64,5.419,.331,5.453,.879,"JIMMY'S  KITCHEN",3487538,u),o(.352,5.312,-6.514,7.211,.823,"CHINA  BUILDING",U,u,m),i(23,90),B(0,0,.861,5.844,13),o(-.577,4.15,-6.236,9.27,.869,"HONGKONG  HOTEL",4928299,E,-m),xt(4.196,3.677,.224,7.772,1.967,6509893),Tt(13,117,27.72,32.625,21.83,13616819),i(13,105,h),t(0,18.842,-.816,27.63,27.45,1.064,u);for(let T=-3;T<3;T++){let R=(T+.5)*4.216;W(R,-.824,3.794,5.134),B(R-2.09,-.053,.657,5.559,11);for(let z=0;z<5;z++){let N=7.121+z*3.788;G(R,N,-.222,1.913,2.613),t(R-2.09,N,-.129,.471,3.806,.376,14207927),z===4&&t(R,N+1.586,.016,2.512,.195,.693,y)}}for(let T of[5.192,9.176,20.391,24.42,29.119,32.668])P(0,T,.063,27.956,1.262);for(let T of[-1,1]){B(T*13.176,0,1.301,24.409,52),G(T*7.346,26.68,-.105,5.418,2.612,5),G(T*8.375,30.761,-.175,4.12,1.893,4);for(let R of[4.056,10.732,12.72])n(T*R,26.722,.013,.247,4.389,u);for(let R=0;R<5;R++)t(T*(.9+R*2.416),23.86,.297,.363,.896,.681,y)}t(0,24.386,.202,25.978,.252,1.844,y),H(0,24.485,1.126,25.883),G(0,25.606,-.157,3.608,2.109,3),rt(0,26.497,.093,1.798,y,!0),G(0,30.948,-.113,3.24,2.171,3),i(13,108.58);for(let[T,R,z,N]of[[32.742,3.963,.495,y],[34.564,3.54,3.394,u],[36.34,3.918,.442,E],[37.35,3.084,1.62,7628633],[38.283,3.314,.359,u]])n(0,T,0,R,z,N);for(let T=0;T<10;T++){i(13,108.58,T*h/5),t(0,34.59,3.555,.648,2.058,.183,C);for(let R of[-1,1])t(.463*R,34.59,3.556,.194,2.509,.276,E);t(0,35.72,3.56,1.272,.186,.364,E),n(0,37.428,3.064,.154,1.69,u)}Ct(13,108.58,38.391,3.138,2.576,8556682);for(let T of[-1,1]){Tt(13+T*33.5,117,38.5,21.5,22.6,y),i(13+T*33.5,105.56,h);for(let R=-4;R<=4;R++){W(R*4.166,-.085,3.812);for(let z=0;z<4;z++)G(R*4.166,6.671+4.197*z,-.276,2.003,2.78)}for(let R of[4.629,12.948,21.459])P(0,R,-.02,38.534)}i(14.91,21.76),r(0,0,.904,.939),n(0,.079,0,.756,.174,y);for(let T=0;T<9;T++)n(0,.269+T*.269,0,T<4?.18:.096,.271,T%2?U:u);t(0,2.888,0,.503,1.129,.503,U);for(let T=0;T<4;T++){i(14.91,21.76,T*m);for(let R=0;R<3;R++){let z=3.222-R*.33;s(0,z,.24,0,z,.296,.126,1580572),s(0,z,.295,0,z,.307,.097,[10305843,11302978,3037766][R]),t(0,z+.123,.359,.283,.038,.269,U,.157)}}n(0,3.486,0,.346,.123,U),e(0,3.626,0,.337,.26,.337,U),i(15.51,94.458),r(0,0,1.96,1.96),n(0,.143,0,1.202,.286,y),n(0,1.547,0,.107,2.651,U),l(new qe(.159,1.445,.793,8),5658441,0,3.111,0,1,1,1);for(let T=0;T<8;T++)s(0,2.034,0,1.179*g(h*T/4),2.746,1.179*_(h*T/4),.033,U);e(0,3.584,0,.226,.31,.226,I),p("street"),i()}function Hl({add:i,rod:t,ball:e,post:n,box:s,frame:r,solid:o,shadeGround:a,sidewalk:c}){let l=C=>new Zn(C.map(([S,O])=>new wt(O,S)),14),f=l([[0,.03],[.018,.064],[.07,.081],[.135,.091],[.181,.079],[.208,.057],[.234,0]]),d=l([[0,.09],[.04,.094],[.079,.085],[.11,.066],[.13,.018],[.132,0]]),p=l([[0,.187],[.065,.194],[.169,.162],[.31,.189],[.408,.207],[.443,.18],[.491,.082],[.523,.082],[.525,.061]]),h=l([[0,.26],[.016,.26],[.465,.206],[.75,.183],[.79,.166],[.79,0]]),g=l([[0,.078],[.012,.089],[.06,.083],[.084,.09],[.21,.079],[.38,.088],[.48,.081],[.49,.073]]),_=l([[0,.122],[.015,.13],[.165,.157],[.17,.163],[.184,.161],[.185,.141],[.008,.114],[.008,0]]),m=l([[0,.57],[.016,.574],[.11,.386],[.174,.2],[.213,.055],[.25,0]]),u=[15129804,2107441,16183775,4408387,14077369,3749938,15591379,10131598,16183258],E=[2565415,4342847,4799796,2368290],y=2432538,M=2170139,I=11835497,L=new X(0,1,0);function F(C,S,O,q){r(C,S,O);let P=[12091224,13013616,11829598,11302228,13869434][q%5],B=c(C,S),G=B?.154:.014;o(0,0,.46,.46),a(C,S,1.14,1.54,G+.009);let H=q%3===1,rt=H&&q%2===1,W=H?.93:1+q%4*.014,lt=q%4===0?.035:.176,xt=u[q%u.length],Tt=E[q%4],Ct=W*1.44+G;i(p,xt,0,G+.872*W,0,1,W,.68);for(let At of[-1,1])s(At*.055,Ct-.103,.078,.072,.09,.027,xt,-.188,0,At*.432);n(0,Ct-.047,.012,.061,.145,P),s(.014,G+1.137*W,.122,.017,.4,.016,xt);for(let At=0;At<4;At++)e(.018,G+(1.07+At*.075)*W,.13,.014,.014,.009,M);H?i(h,xt,0,G+.17,0,1,W,.73):(i(g,Tt,0,G+.808*W,0,2.01,.214,1.28),n(0,G+.912*W,0,.145,.027,3615780));for(let At of[-1,1]){let ot=.097*At,gt=new X(ot,G+.073,lt*At),Mt=new X(ot,G+.466*W,.051+lt*At*.52),pt=new X(ot,G+.91*W,0);e(ot,G+.054,lt*At+.054,.117,.101,.267,y),e(ot,G+.086,lt*At-.016,.121,.112,.15,y);for(let[b,T]of[[gt,Mt],[Mt,pt]]){let R=T.clone().sub(b);i(g,H?M:Tt,b.x,b.y,b.z,H?.75:1,R.length()/.48,1.11,new Ee().setFromUnitVectors(L,R.normalize()))}let Et=rt&&At===1,Lt=-At*lt*.57,Pt=G+1.255*W,it=Pt-.278,k=Et?Pt-.112:it-.256,st=Et?.22:Lt+.074-At*lt*.42;if(t(At*.174,Pt,0,At*.243,it,Lt,.068,xt),e(At*.174,Pt,0,.139,.137,.143,xt),e(At*.242,it,Lt,.123,.128,.127,xt),t(At*.243,it,Lt,At*.251,k+.032,st,.052,xt),e(At*.25,k,st,.066,.122,.085,P),Et){t(.25,k-.11,.219,.35,Ct+.456,-.014,.012,5060384),i(m,q%4===1?13741431:7419173,.35,Ct+.421,-.015,1,1,1);for(let b=0;b<14;b++){let T=b*Math.PI/7;t(.35,Ct+.61,-.015,.35+.56*Math.sin(T),Ct+.423,-.015+.56*Math.cos(T),.006,7558451)}}if(At<0&&q%4===2){i(_,I,-.314,k-.37,st,.78,1,1.26);for(let b=0;b<2;b++)t(-.257,k,st,-.32,k-.19,st+(b-.5)*.308,.009,5718316)}}i(f,P,0,Ct,.017,1,1,1.14),i(d,M,0,Ct+.14,-.004,1.012,.886,1.254);for(let At of[-1,1])e(At*.078,Ct+.131,.012,.033,.071,.108,M);e(0,Ct+.096,-.062,.158,.175,.089,M),e(0,Ct+.096,.118,.028,.055,.038,P),e(0,Ct+.077,.124,.031,.022,.026,P);for(let At of[-1,1])e(At*.089,Ct+.095,.009,.03,.057,.038,P),e(At*.033,Ct+.119,.111,.029,.011,.008,6769211),e(At*.033,Ct+.117,.113,.021,.006,.006,13676437),e(At*.033,Ct+.118,.116,.009,.008,.007,M),e(At*.034,Ct+.135,.112,.037,.006,.008,4666666);if(e(0,Ct+.051,.103,.044,.009,.008,8671555),e(0,Ct+.048,.106,.031,.003,.006,6504498),H)e(0,Ct+.123,-.119,.15,.147,.132,M);else if(q%5!==0){let At=q%4===0?3683377:13878174;n(0,Ct+.177,0,.181,.016,At),n(0,Ct+.219,0,.112,.081,At),e(0,Ct+.248,0,.224,.083,.224,At),n(0,Ct+.2,0,.114,.03,3813674)}}[[4.01,1.66,1.18],[2.53,3.13,.33],[3.3,3.41,-.43],[-1.226,3.86,1.336],[-3.484,3.58,-1.671],[-4.278,3.741,-1.39],[-6.44,3.66,.12],[-10.33,3.4,2.483],[-12.568,3.804,.58],[3.59,-2.77,1.09],[4.622,-5.26,3.05],[4.26,-6.11,.43],[3.55,-7.769,2.899],[4.932,-17.81,.36],[6.854,-20.348,2.864],[5.091,-26.489,3.543],[16.29,2.56,2.19],[17.64,2.24,-2.32],[18.843,1.34,-1.25],[18.923,-.06,3.263],[20.369,-3.328,2.842],[20.731,-5.48,2.63],[17.896,-15.36,.215],[18.95,-15.437,-.393],[2.13,11.684,.062],[1.67,10.857,.04],[-.092,11.87,2.91],[-2.15,10.44,.175],[5.143,7.119,-1.811],[8.961,-22,-.511],[15.65,-36,.041],[18.68,29.95,3.602],[18.06,30.03,3.16],[6.02,23.86,2.446],[5.42,26.16,2.91],[14.805,21.59,1.123],[14.279,20.781,.806],[12.336,34.296,1.664],[33.139,1.052,1.685],[32.375,1.649,1.611],[-16.22,6.52,1.45],[9.07,10.75,-.16],[9.05,11.82,-.4],[10.07,11.55,-.88],[10.86,10.77,.12],[5.05,-13.727,1.091],[4.38,-12.94,2.05],[3.81,-9.8,.684],[-7.278,3.46,1.36],[-7.668,4.036,2.77],[-14.193,3.303,.118],[26.2,5.13,-1.07],[26.63,4.39,-1.92],[28.353,3.483,1.502],[44.641,18.601,-1.765],[45.393,19.103,-1.611],[4.699,43.331,.44],[4.066,44.187,2.826],[4.604,51.501,.896],[4.072,54.17,1.302],[4.775,54.66,-.526],[4.551,63.62,.138],[4.5,64.591,2.634],[4.098,71.217,3.12],[21.541,57.853,-.6],[21.43,56.936,.347],[21.221,66.257,-2.796],[22.14,71.319,3.02],[17.481,77.428,-1.28],[16.459,77.333,-1.197],[14.194,77.247,1.157],[8.356,90.606,1.42],[9.516,90.689,1.601],[1.153,91.37,-1.736],[-4.81,91.19,1.339],[21.566,90.69,2.514],[22.411,90.964,-1.072],[23.643,91.545,1.899],[10.178,103.736,2.019],[9.31,103.576,2.681],[7.74,103.77,-1.851],[17.228,103.523,-1.68],[45.42,5.091,-1.202],[45.37,4.287,-1.181],[48.965,4.208,1.26],[51.17,5.17,.28],[54.22,5.039,1.322],[54.785,5.32,-1.774],[50.12,-3.64,-1.417],[41.293,-3.628,2.08],[39.262,-2.469,1.77],[57.294,-11.636,-1.09]].forEach(([C,S,O],q)=>F(C,S,O,q)),r()}function Gl({frame:i,box:t,add:e,post:n,ball:s,rod:r,arch:o,label:a,solid:c,cone:l,sectionName:f}){let d=Math.PI,p=d/180,h=13221805,g=14998474,_=10392193,m=15524557,u=10048318,E=9406846,y=3157544,M=3687236,I=[.14,6.37,10.62,14.77,19.62],L=new je(1,.123,6,28),F=new Zn([[.054,0],[.031,.095],[.061,.25],[.025,.388],[.026,.47],[.053,.55]].map(it=>new wt(...it)),5),U=(it,k,st)=>new qe(it,k,st,8,1,!1,d/8),C=(it,k,st,b,T)=>e(L,T,it,k,st,b,b,b);function S(it,k,st,b){t(it,k+.063,st,b,.126,.206,h),t(it,k+.694,st,b,.092,.24,g),t(it,k+.77,st,b+.02,.049,.266,h);let T=Math.floor(b/.177);for(let R=0;R<T;R++)e(F,g,it+((R+.5)/T-.5)*b,k+.12,st,1,1,1);for(let R of[-1,1])t(it+R*(b-.132)/2,k+.378,st,.195,.76,.197,h)}let O=new Map;function q(it,k,st,b,T,R=g,z=15){let N=[b.toFixed(3),T,z].join(":");if(!O.has(N)){let Z=[],K=[],x=[];for(let V=0;V<z;V++){let j=V*d/z+.0025,ht=(V+1)*d/z-.0025,ut=b+T*(V===(z-1)/2?1.43:1),yt=Z.length/3;for(let dt of[0,.105])for(let[_t,zt]of[[b,j],[ut,j],[ut,ht],[b,ht]]){Z.push(_t*Math.cos(zt),_t*Math.sin(zt),dt);let St=.99-V*7%11*.016;x.push(St,St,St)}K.push(yt+4,yt+5,yt+6,yt+4,yt+6,yt+7);for(let dt=0;dt<4;dt++){let _t=yt+dt,zt=yt+(dt+1)%4;K.push(_t,zt,zt+4,_t,zt+4,_t+4)}}let v=new ye;v.setAttribute("position",new ie(Z,3)),v.setAttribute("color",new ie(x,3)),v.setAttribute("uv",new ie(new Float32Array(Z.length/3*2).fill(.5),2)),v.setIndex(K),v.computeVertexNormals(),O.set(N,v)}e(O.get(N),R,it,k,st,1,1,1)}function P(it,k,st,b,T,R=M){t(it,k+T*.5,st,b,T,.17,y);for(let z of[-1,1]){t(it+z*b*.245,k+T*.53,st+.095,b*.432,T*.864,.086,R);for(let N of[.28,.63,.8])t(it+z*b*.245,k+N*T,st+.15,b*.441,.049,.061,y);t(it+z*b*.245,k+.116*T,st+.153,b*.42,T*.207,.069,5325107)}t(it,k+T+.075,st,b+.246,.15,.29,_)}function B(it,k,st,b){for(let[T,R,z]of[[-.185,1.06,.074],[-.105,1.18,.092],[0,1.39,.12],[.092,1.52,.076]])n(it,k+T,st,b*R,z,g);t(it,k+.167,st,b*3.04,.106,b*3,h)}function G(it,k,st,b,T,R){t(it,k+T/2,st,b,T,R,u);for(let z=.23;z<T-.1;z+=.598)t(it,k+z,st,b+.03,.103,R+.032,g);t(it,k+.122,st,b+.09,.225,R+.08,h),t(it,k+T-.055,st,b+.1,.107,R+.088,g)}function H(it,k,st,b){let T=b*.752,R=Math.atan(T/(b/2)),z=new ke;z.moveTo(-b/2,0),z.lineTo(b/2,0),z.lineTo(0,T),z.closePath(),e(new hn(z,{depth:.5,bevelEnabled:!1}),u,it,k,st-.5,1,1,1);for(let N of[-1,1])t(it+N*b*.25,k+T*.5,st,b*.92,.135,.22,h,0,0,-N*R),t(it+N*b*.455,k+.61,st,.219,1.3,.31,g),n(it+N*b*.455,k+1.47,st,.17,.37,h),s(it+N*b*.455,k+1.78,st,.264,.42,.264,h);t(it,k+1.71,st+.052,1.52,3.44,.395,g);for(let N of[-1,1])t(it+N*.771,k+1.62,st+.23,.176,3.24,.217,h),t(it+N*.75,k+2.85,st+.27,.31,.136,.26,m),t(it+N*.273,k+1.464,st+.268,.43,2.025,.087,y),s(it+N*.273,k+2.451,st+.27,.425,.498,.088,y),q(it+N*.273,k+2.464,st+.295,.221,.088,m,9),t(it+N*.545,k+1.41,st+.32,.088,2.31,.091,h),t(it+N*.406,k+3.713,st+.18,1.13,.154,.481,g,0,0,-N*.54);C(it,k+2.89,st+.297,.178,h),s(it,k+2.89,st+.288,.279,.279,.053,y),t(it,k+3.29,st+.15,1.916,.184,.618,h),t(it,k+3.422,st+.184,2.091,.089,.7,m),n(it,k+4.03,st+.153,.071,.468,g),s(it,k+4.29,st+.153,.18,.22,.18,h)}function rt(it){t(0,2.433,-.695,it*.81,4.524,.106,5322791),t(0,1.869,-.597,1.818,3.239,.116,3485224);for(let T of[-1,1]){let R=T*.432;t(R,1.829,-.523,.843,3.069,.095,6768946);for(let z=0;z<2;z++){let N=.708+.682*z;t(R,N,-.463,.694,.566,.067,4534309),t(R,N,-.422,.61,.488,.057,9860440),t(R,N,-.391,.549,.415,.029,6768946)}t(R,2.504,-.461,.681,1.423,.035,3687236);for(let z=-1;z<=1;z++)t(R,2.504+z*.363,-.426,.701,.038,.068,6768946);t(R,2.504,-.426,.036,1.435,.078,6768946),t(T*.909,1.878,-.487,.122,3.369,.246,6768946),t(T*.87,1.878,-.349,.033,3.369,.052,9860440),t(T*.105,1.427,-.451,.096,.437,.037,12293472),r(T*.105,1.29,-.378,T*.105,1.56,-.378,.021,12293472);for(let z of[1.29,1.56])r(T*.105,z,-.438,T*.105,z,-.369,.019,12293472)}for(let T of[3.469,3.572])t(0,T,-.461,2.013,.112,.259,9860440);o(0,3.59,-.558,.899,.154,6768946),s(0,3.606,-.536,1.761,1.758,.06,2704201),t(0,3.187,-.492,1.817,.749,.029,6768946),t(0,3.24,-.383,1.813,.216,.154,6768946);for(let T=0;T<=8;T++){let R=T*d/8;r(0,3.598,-.433,.901*Math.cos(R),3.598+.901*Math.sin(R),-.433,.022,9860440)}q(0,3.597,-.466,.901,.101,6768946,13),s(0,3.61,-.406,.302,.285,.084,12293472),t(0,.195,-.42,2.033,.141,.99,_),t(0,.288,-.529,1.977,.089,.704,h)}function W(it,k){let b=6.044*Math.tan(d/8);i(it,k),e(U(2.48,2.48,21.38),3156515,0,10.73,0,1,1,1),c(0,0,5.75,5.75);for(let T=0;T<8;T++){let R=T*d/4;if(i(it+Math.sin(R)*3.022,k+Math.cos(R)*3.022,R),T<=2){rt(b);for(let N=1;N<=3;N++){let Z=I[N],K=I[N+1]-Z;for(let x of[-1,1])t(x*.557,Z+K*.446,-.674,.081,K*.809,.129,4667949),N===3&&t(x*.302,Z+2.831,-.669,.502,3.83,.119,2566178);t(0,Z+1.427,-.674,1.22,.049,.127,4734003)}}let z=-b/2;n(z,2.327,.011,.257,3.42,h);for(let[N,Z,K]of[[.334,.401,.5],[.687,.338,.231],[.87,.284,.086],[3.873,.312,.085]])n(z,N,.011,Z,K,g);B(z,3.989,.011,.246),o(0,4.114,-.196,b/2,.484,h,1.07),q(0,4.116,.026,b/2,.23,h);for(let N=0;N<3;N++)t(0,5.51+N*.185,-.153,b,.176,.398,N===2?g:h);C(0,5.516,.112,.265,_),s(0,5.516,.086,.449,.449,.14,g),At(0,5.516,.178,.217);for(let[N,Z]of[[.053,.297],[.079,.284],[.117,.279],[.162,.266]])n(z,.89+N,.011,Z,.032,_),n(z,3.655+N,.011,Z,.029,g);for(let N=0;N<4;N++)t(0,5.673+N*.157,.101,b-.013,.026,.024,_);e(Ct,_,0,4.114,.135,b/2,b/2,.83);for(let N of[-1,1])t(N*(b/2-.161),6.038,.149,.067,.469,.095,h);t(0,6.034,-.1,b,.478,.38,h),a(0,6.025,.105,b*.953,.393,T===1?"POST OFFICE":T===2?"PEDDER  STREET":" ",3025187,16247505);for(let N of[1,2,3]){let Z=I[N],K=(N===3?21.14:I[N+1])-Z,x=Z+K-(N===3?1.722:1.485),v=N===3?.822:.618;if(t(0,Z-.06,-.083,b,.202,.617,g),t(0,Z-.21,-.05,b,.076,.474,h),N===1)S(0,Z,.019,b);else{t(0,Z-.04,.156,1.58,.178,.947,g);for(let V of[-1,1])t(V*.521,Z-.331,.178,.198,.678,.606,_,.49),s(V*.521,Z-.524,.289,.175,.259,.21,h);S(0,Z,.54,1.525);for(let V=-3;V<=3;V++)t(V*.217,Z-.197,.596,.097,.174,.144,g);for(let V of[-1,1])e(xt,h,V*.501+.095,Z-.157,.084,.646,.537,.689,Tt);for(let V of[-1,1])t(V*.722,Z+.67,.196,.105,.101,.686,g)}for(let V of[-1,1]){let j=v+(b/2-v)*.5;G(V*j,Z,-.149,b/2-v,K-.05,.408),n(V*v,(Z+x)*.5,.08,.054,x-Z,g),B(V*v,x-.127,.079,.079)}o(0,x,-.154,v,.391,u),q(0,x,.057,v,.135,g),e(Ct,_,0,x,.16,v+.025,v+.025,.88);for(let V of[-1,1])n(V*(v+.073),(Z+x)*.5,.097,.032,x-Z,_);if(t(0,x+v+.32,-.14,v*2,.339,.392,u),N===3){n(0,Z+2.468,.063,.056,3.7,h),B(0,x-.119,.066,.063);for(let V of[-1,1])q(V*.369,x,.093,.325,.079,h,9);C(0,x+.431,.171,.181,m);for(let V=0;V<5;V++)t(V*.485-.97,21.057,.086,.158,.287,.355,h)}else t(0,x+v+.213,.046,.208,.39,.116,h)}for(let[N,Z,K]of[[21.19,.66,.219],[21.36,.807,.113],[21.775,.45,.784],[22.198,.644,.091]])t(0,N,-.073,b+.1,K,Z,N===21.775?h:g)}i(it,k),e(U(.956,3.13,4.58),E,0,24.42,0,1,1,1);for(let T=0;T<8;T++){let R=d/8+T*d/4;r(Math.sin(R)*3.13,22.15,Math.cos(R)*3.13,Math.sin(R)*.985,26.78,Math.cos(R)*.985,.056,_)}for(let T of[0,2,4,6]){let R=T*d/4;i(it+2.79*Math.sin(R),k+2.79*Math.cos(R),R),t(0,23.53,-.46,1.49,3.02,1.17,h),t(0,23.435,.142,.908,2.137,.112,_),s(0,24.455,.14,.89,.777,.116,_),q(0,24.372,.18,.464,.119,g);for(let z of[-1,1])n(z*.744,23.664,.179,.118,3.062,g),B(z*.744,24.981,.17,.135),t(z*.787,22.386,.203,.372,.41,.433,g),s(z*.799,25.48,.148,.225,.316,.225,g);t(0,25.093,.083,1.96,.107,.518,g),q(0,25.129,.147,.686,.182,m),s(0,25.08,-.011,1.404,1.375,.38,h),t(0,25.46,.192,.136,.737,.24,m),s(0,26.023,.192,.219,.28,.219,g)}i(it,k);for(let[T,R,z,N,Z]of[[26.66,.439,1.32,.911,_],[26.97,.187,1.36,1.36,h],[27.179,.223,1.08,1.16,g],[29.058,.241,1.084,.932,g],[29.22,.11,1.139,1.139,_],[29.729,.939,.065,1.13,E]])e(U(z,N,R),Z,0,T,0,1,1,1);for(let T=0;T<8;T++){i(it,k);let R=T*d/4,z=Math.sin(R),N=Math.cos(R),Z=Math.sin(R+d/4),K=Math.cos(R+d/4);n(.815*z,28.071,.815*N,.098,1.756,g),n(1.244*z,27.514,1.244*N,.025,.923,y),r(1.244*z,27.946,1.244*N,1.244*Z,27.946,1.244*K,.035,y),i(it,k,R+d/8),o(0,28.59,.752,.321,.154,h)}i(it,k),n(0,30.54,0,.055,.982,y),s(0,30.453,0,.345,.296,.345,y)}let lt=new ke;lt.moveTo(0,0),lt.lineTo(1.069,0),lt.lineTo(1.069,-.17),lt.bezierCurveTo(1.084,-.68,.247,-.542,.295,-1.464),lt.lineTo(.11,-1.574),lt.lineTo(0,-1.574),lt.closePath();let xt=new hn(lt,{depth:.276,bevelThickness:.024,bevelSize:.024,bevelSegments:2,curveSegments:9}),Tt=new Ee().setFromAxisAngle(new X(0,1,0),-d/2),Ct=new je(1,.047,5,20,d);function At(it,k,st,b){s(it,k,st,b*.682,b*.682,b*.591,g);for(let T=0;T<8;T++){let R=T*d/4;s(it+b*.573*Math.sin(R),k+b*.573*Math.cos(R),st,b*.38,b*.38,.061,m)}}function ot(it,k,st,b,T){let R=st==="pedder",z=12169635,N=k*.376;for(let K=0;K<4;K++){let x=I[K],v=I[K+1]-x,V=K>0&&!R&&T?.816:0,j=x+(K===0?3.985:K===3?3.05:2.59),ht=K===0?N:(k-.61)*.5,ut=K>0&&R&&T&&K<3,yt=ut?1.206:V+.032;if(t(it,x+v*.5,-2.45,k+.009,v,.327,K===0?_:u),P(it,x,-2.254,k*.621,v*.765),t(it,x-.095,-1.238+yt/2,k+.01,.196,2.75+yt,h),t(it,x-.116,yt+.116,k+.017,.185,.29,g),t(it,x-.311,yt+.03,k+.008,.092,.268,_),K>0&&(S(it,x,yt,k),ut)){for(let dt of[-1,1])e(xt,h,it+dt*k*.368+.138,x-.192,.154,1.109,1,1,Tt),t(it+dt*k*.368,x-.323,1.188,.378,.208,.394,g),s(it+dt*k*.368,x-1.741,.385,.204,.236,.177,h);for(let dt=-4;dt<=4;dt++)t(it+dt*.303,x-.239,yt+.163,.163,.203,.176,h)}if(K===0){for(let dt=0;dt<12;dt++)t(it-k/2,.326+.317*dt,-.138,k-2*ht,.305,.754,dt%3===0?h:z);t(it-k/2,.479,-.119,k-2*ht+.117,.623,.951,_);for(let dt of[.79,3.859,4.011])t(it-k/2,dt,-.064,k-2*ht+.119,.119,.915,g);o(it,j,-.163,ht,.75,h),e(Ct,_,it,j,.353,ht+.013,ht+.013,1);for(let dt=1;dt<=11;dt++)t(it-k*.5,.167+dt*.317,.235,k-2*ht-.049,.018,.025,_);if(b%4===2&&st!=="north"){let dt=it-k*.5;n(dt,9.484,.496,.061,18.73,5458493);for(let _t=.623;_t<19;_t+=2.17)n(dt,_t,.496,.09,.133,7496275),t(dt,_t,.359,.264,.062,.308,_);r(dt,18.79,.491,dt,19.211,.055,.069,5654839)}if(st!=="north"){t(it,4.933,-1.37,k*.814,.138,1.803,_),n(it,4.47,-1.054,.024,.921,y),n(it,4.024,-1.054,.163,.057,y),s(it,3.913,-1.054,.269,.327,.269,m);for(let dt of[-1,1])for(let _t=0;_t<4;_t++)t(it+dt*k*.151,1.42+_t*.388,-2.061,k*.242,.041,.072,y)}t(it,j+ht+.376,-.113,k,.64,.653,h);for(let dt=0;dt<6;dt++)t(it-k/2,j+.154+dt*.306,-.109,k-ht*2,.295,.686,h);q(it,j,.232,ht,.284,12102808),t(it,j+ht+.227,.331,.24,.576,.19,h),st!=="north"&&(C(it,j+ht+.315,.438,.193,_),At(it,j+ht+.315,.463,.166));for(let dt=0;dt<3;dt++)t(it,5.82+.182*dt,.036,k,.071,.541,g)}else{let dt=it-k/2;G(dt,x,V-.07,.558,v,.632);for(let _t of[.844,2.44,2.626,4.03])t(dt,x+_t,V-.04,.724,.132,.787,h);if(K===3&&T){for(let _t of[-1,1]){let zt=it+ht*.5*_t;o(zt,j+.071,V-.138,ht*.5,.456,u),q(zt,j+.071,V+.105,ht*.5,.128,h),t(zt,j+ht*.5+.54,V-.115,ht,.946,.421,u)}n(it,x+1.563,V,.098,3.131,g),B(it,j-.09,V,.137)}else K===3&&R?(t(it,x+3.994,V-.12,k,1.44,.512,u),t(it,x+3.29,V-.03,k,.181,.651,h),n(it,x+1.668,V,.112,3.212,h),B(it,x+3.146,V,.112)):(o(it,j,V-.148,ht,.563,u),q(it,j,V+.135,ht,.149,h),t(it,j+ht+.318,V-.107,k-.592,.388,.51,u),t(it,j+ht+.081,V+.234,.154,.373,.133,g));if(!R&&T&&K===1)for(let _t of[-1,1]){let zt=it+_t*k*.39;e(xt,h,zt+.204,6.117,.058,.978,1.332,1.46,Tt),t(zt,5.845,.642,.572,.442,1.06,g),n(zt,3.909,-.016,.231,.41,h)}}}let Z=T&&!R?.809:0;t(it,19.42,-1+Z*.5,k+.073,.231,2.731+Z,g),t(it,19.215,Z,k+.02,.11,.637,h);for(let K=0;K<6;K++)t(it-k*.5+(K+.5)*k/6,19.084,Z+.15,.142,.26,.292,h);if(T&&b%3===0?H(it+(R?0:k*.5),19.529,Z+.061,k*1.856):S(it,19.53,Z-.121,k-.085),b%4===1){t(it,20.934,-2.81,.876,3.19,.861,u);for(let K of[21.56,22.304,22.49])t(it,K,-2.81,1.04,.123,1.022,h);for(let K of[-1,1])n(it+K*.247,22.727,-2.81,.135,.41,_)}}f("post");let gt=13,Mt=2.96,pt=gt*Mt,Et=2.48+pt+2.48;i();let Lt=-Et/2,Pt=Et-.61;t(Lt,3.139,Lt,Pt,6.278,Pt,u),t(Lt,6.297,Lt,18.34,.076,15.34,_);for(let it of[-1,1]){let k=(Pt-18.288)/2,st=(Pt-15.24)/2,b=Lt+it*(9.144+k/2),T=Lt+it*(7.62+st/2);t(b,12.79,Lt,k,13.07,Pt,u),t(Lt,12.79,T,18.288,13.07,st,u),t(b,19.339,Lt,k+.082,.19,Pt+.062,E),t(Lt,19.339,T,18.288,.19,st,E);for(let R of[0,1]){i(Lt+(R?9.144*it:0),Lt+(R?0:7.62*it),R?-it*d/2:it>0?d:0);for(let z=1;z<=3;z++){t(0,I[z],0,R?15.24:18.288,.219,.249,h);for(let N=-2;N<=2;N++)P(N*(R?2.89:3.51),I[z]+.31,0,1.746,2.914)}}i()}c(Lt,Lt,Pt,Pt);for(let[it,k,st,b]of[[2.016,-Et/2,d/2,"pedder"],[-Et/2,2.016,0,"desvoeux"],[-Et/2,-Et-2.016,d,"north"]]){i(it,k,st);for(let T=0;T<gt;T++){let R=(gt/2-T-.5)*Mt,z=T<2||T>=gt-2||T===6||T===7;ot(b==="pedder"?-R:R,Mt,b,T,z)}c(0,-.233,pt,.761);for(let T=1;T<=3;T++)G(pt*.5,I[T],-.041,.586,I[T+1]-I[T],.654);for(let T=0;T<12;T++)t(pt*.5,.326+.317*T,-.138,.708,.305,.754,h);t(0,19.456,-3.09,pt,.58,6.04,E);for(let T of[-1,1])t(0,20.49,-3.236+T*1.584,pt,.19,3.783,E,T*.546);t(0,21.427,-3.236,pt,.203,.274,_)}W(0,0),W(0,-pt-4.96);for(let[it,k,st]of[[-pt-4.96,2.016,0],[-pt-4.96,-Et-2.016,d]]){i(it,k,st);for(let b of[-1,1])ot(b*1.24,2.48,"end",2,!1);c(0,-.38,4.96,1.169)}i(),t(-pt-4.96,9.794,-pt/2-2.48,5.211,19.58,pt+.29,u),t(-pt-4.96,19.647,-pt/2-2.48,5.304,.149,pt+.3,E),t(-pt-7.55,19.867,-pt/2-2.48,.167,.551,pt+.3,h),c(-pt-4.96,-pt/2-2.48,5.211,pt+.29),f("street")}function Wl({frame:i,prism:t,box:e,post:n,arch:s,windowBay:r,railing:o,label:a,solid:c,ball:l,add:f,rod:d,sectionName:p}){let h=Math.PI,g=14998730,_=15656917,m=13617076,u=9932155,E=2701628,y=5783088,M=4084561,I=2*h;function L(P,B,G,H,rt,W,lt){i(P,B,G);let xt=H*rt,Tt=lt===1?3.77:4.18,Ct=lt===2?11968129:g,At=5+W*Tt;e(0,At/2,-4.36,xt,At,5.4,Ct),G!==.49&&c(0,-1.41,xt,3.19);for(let ot=0;ot<H;ot++){let gt=(ot+.5)*rt-xt/2,Mt=gt-rt/2;e(gt,2.24,-1.58,rt-.37,4.36,.22,y);for(let pt of[-1,0,1])e(gt+pt*rt*.285,2.036,-1.427,rt*.261,3.72,.106,M);if(lt===1){e(Mt,At*.5,-.112,.613,At,.52,m),e(Mt,2.32,.035,.83,4.67,.62,u);for(let pt=0;pt<W;pt++){let Et=5+pt*Tt;e(gt,Et+1.75,-.48,rt-.4,Tt,.53,11774615);for(let Lt of[-1,0,1]){let Pt=gt+Lt*rt*.255;e(Pt,Et+1.914,-.18,rt*.227,2.565,.141,E),e(Pt,Et+2.51,-.072,rt*.199,1.17,.079,M),e(Pt,Et+1.933,-.01,.034,2.475,.124,m),e(Pt,Et+1.55,-.01,rt*.213,.063,.089,m),e(Pt,Et+.152,-.177,rt*.221,.637,.347,8615777)}e(gt,Et+.582,-.074,rt-.61,.112,.441,_),e(Mt,Et+.872,.147,.149,Tt,.137,_)}}else{n(Mt,2.488,0,.274,4.962,g),n(Mt,.66,0,.369,1.322,u),n(Mt,4.61,0,.416,.267,g);for(let pt=0;pt<W;pt++){let Et=5+pt*Tt;if(r(gt,Et+1.82,-1.591,1.92,2.86,y,m,!1),n(Mt,Et+Tt*.5,0,.198,Tt,_),n(Mt,Et+.49,0,.297,.979,Ct),n(Mt,Et+2.611,0,.316,.176,Ct),lt===0&&s(gt,Et+2.669,-.145,rt*.5,.648,Ct,.706),lt===2){for(let Lt of[-1,1])e(Mt+Lt*.302,Et+3.356,0,.092,1.296,.135,_,0,0,-Lt*.48);(ot+2*pt)%5===2&&e(gt,Et+3.326,.123,rt-.433,1.344,.078,12627340,.114)}o(gt,Et,.101,rt,Ct,!0)}}}for(let ot=0;ot<=W;ot++){if(lt===1&&ot>0&&ot!==W&&ot!==W-2)continue;let gt=5+ot*Tt;e(0,gt-.149,-.706,xt+.212,.288,2.296,_),e(0,gt-.393,-.572,xt+.129,.138,1.741,u),lt===1&&e(0,gt+.067,-.602,xt+.47,.115,2.785,g)}if(e(0,At+.422,-.167,xt+.208,.93,.38,Ct),e(0,At+.927,-.167,xt+.319,.147,.66,_),lt===2)for(let ot=0;ot<H;ot++){let gt=(ot+.5)*rt-xt/2;e(gt,At+.478,.054,2.65,.438,.049,u);for(let Mt=-2;Mt<=2;Mt++)e(gt+Mt*.523,At+.474,.105,.096,.538,.18,g)}}let F=.49,U=43.56;t([[23.2,-44.4],[64,-44.4],[64,-18.8],[25.81,1.4],[23.2,-.92]],0,25.92,m),L(21.41,-22.62,-h/2,11,3.96,5,0),L(25.81+Math.cos(F)*U/2,3.42-Math.sin(F)*U/2,F,11,3.96,5,0),L(25.81+Math.cos(F)*(U+18),3.42-Math.sin(F)*(U+18),F,9,4,4,2),t([[63,-44.4],[94,-44.4],[94,-36.02],[63,-19.52]],0,21.58,m),i(42,-44.22,h);for(let P=-4;P<=4;P++)for(let B=0;B<6;B++)r(P*4.12,2.226+B*4.261,.365,1.973,2.702,y,g,!1);let C=4.4;for(let P=0;P<5;P++){let B=-(P+.5)*h/10,G=C*Math.cos(h/20),H=2*C*Math.sin(h/20);i(25.81+Math.sin(B)*G,-.98+Math.cos(B)*G,B),c(0,-.553,H,1.46),e(0,12.941,-2.386,H,25.91,1.36,m),e(0,2.31,-1.528,H-.032,4.62,.282,M);for(let rt=0;rt<6;rt++){let W=rt===0?.063:5+4.18*(rt-1);e(0,W-.115,-.654,H+.187,.31,2.24,_),rt>0&&(e(0,W-.365,-.543,H+.128,.19,1.68,m),o(0,W,.155,H,_,!0),s(0,W+2.734,-.097,H/2,.429,_,.834),e(0,W+3.897,-.144,H+.05,.526,.43,g),e(0,W+1.821,-1.658,H*.827,2.98,.095,S(P))),n(-H/2,W+(rt?1.414:2.42),0,rt?.136:.173,rt?2.85:4.84,_),n(-H/2,W+.222,0,.217,.448,m),n(-H/2,W+(rt?2.719:4.004),0,.224,.18,m)}e(0,4.37,.031,H+.087,.943,.42,5523768),a(0,4.369,.265,H+.087,.861,"CANADIAN  PACIFIC",4800307,_,0,!1,!1,[4-P,5]);for(let rt of[4.894,17.466,25.899])e(0,rt,-.51,H+.24,.218,2.109,_);o(0,25.948,0,H,g,!0)}function S(P){return P%2?M:E}i(25.81,3.42,.49),e(4.467,4.37,-.12,8.96,.91,.217,4800307),a(4.467,4.37,.013,8.801,.79,"CANADIAN  PACIFIC",4800307,_);for(let P=1;P<9;P++)c(3.96*P,-1.21,3.74,1.65);i(),e(-19,8.74,33.42,40.431,17.5,21.11,g),c(-19,33.42,40.431,21.11),L(-19,20,h,11,4,3,2),L(3,32,h/2,6,4,3,0),i(3,32,h/2);for(let P=0;P<6;P++){let B=(P-2.5)*4;s(B,3.247,-.208,1.759,.697,m,.927);for(let G=0;G<9;G++)e(B-2,.271+.357*G,0,.752,.345,.71,g);e(B-2,3.203,.067,.961,.191,.923,14866373);for(let G of[-1,1])n(B+G*1.703,6.323,.133,.115,2.62,_);e(B,9.077,.125,4.04,.195,.856,_);for(let G of[9.388,13.578])e(B-2,G+2.051,.139,.492,4.134,.619,m)}i(3,20,h/2);for(let P=0;P<4;P++)n(0,2.16+P*4.22,0,.248,4.7,_);e(0,8.6,-1.3,3.1,17.3,2.8,g);for(let P of[4.845,9.006,13.165,17.342])e(0,P,-.872,2.531,.331,2.685,_);i(),e(48,17.631,44,44,35.27,42,12366497),c(48,44,44,42),L(23,42,-h/2,11,4,8,1),L(45,20,h,11,4,8,1),i(23,20),e(2.196,17.544,2.211,4.116,35.085,4.164,g),a(8.921,4.069,-.377,12.397,.9,"GLOUCESTER  BUILDING",E,_,h),a(-.396,4.069,9,12.397,.9,"GLOUCESTER  HOTEL",E,_,-h/2),a(-.42,3.884,1.78,2.62,.5,"PEDDER  STREET",_,E,-h/2),a(1.84,3.884,-.42,3.257,.5,"DES VOEUX ROAD C.",_,E,h);let O=30.25,q=27.25;i(O,q);for(let[P,B,G,H]of[[36,9,4,m],[40,7.86,6.2,g],[43.31,8.22,.51,m],[43.91,6.89,.75,u],[44.921,5.26,1.28,m],[45.91,3.84,.83,_]])e(0,P,0,B,G,B,H);for(let P=0;P<4;P++){i(O,q,P*h/2);for(let B of[-1,1])for(let G=0;G<3;G++)e(B*(2.696+.359*G),40.413,4,.191,5.397,.272,_);d(0,40.26,3.905,0,40.26,4.06,2.066,E),d(0,40.26,4.06,0,40.26,4.136,1.906,_);for(let B=0;B<12;B++)e(1.55*Math.sin(B*h/6),40.26+1.55*Math.cos(B*h/6),4.157,.11,.35,.06,E,0,0,-B*h/6);d(0,40.26,4.192,-.74,40.826,4.192,.085,E),d(0,40.26,4.202,1.103,40.93,4.202,.058,E)}for(let[P,B,G,H,rt]of[[-19,33.42,17.55,40.42,21.11],[48,44,35.31,43.96,41.87]]){i(P,B),e(0,G+.027,0,H,.069,rt,9537141);for(let W of[-1,1])e(W*(H/2-.115),G+.43,0,.245,.83,rt,m),e(0,G+.43,W*(rt/2-.115),H,.83,.245,m);for(let W=-Math.floor(H/4.74);W<=Math.floor(H/4.74);W++)e(W*2.37,G+.071,0,.028,.03,rt-.43,u);for(let W of[-1,1]){e(W*10.44,G+.768,3.21,5.65,1.49,9.95,m);for(let lt of[-1,1])e(W*10.44+lt*1.46,G+1.827,3.21,3.116,.096,10.21,7760733,0,0,-lt*.22);for(let lt=0;lt<4;lt++)e(W*10.44+2.829,G+.894,.203+lt*1.956,.058,.68,1.44,E);e(W*12.46,G+1.155,-8.91,1.423,2.266,1.164,u),e(W*12.46,G+2.26,-8.91,1.638,.184,1.371,g)}}i(),e(0,-.627,-189,466,.179,248,7837336),e(13,-.038,-80,10.1,.389,31.166,u);for(let P of[-1,1]){for(let B=0;B<7;B++){let G=-68-B*4.31;n(13+P*3.816,2.02,G,.111,4.112,E),d(13+P*3.816,3.948,G,13,5.614,G,.086,E),d(13+P*3.816,3.92,G,13,3.92,G,.069,E),d(13+P*3.816,2.656,G,13+P*2.452,3.924,G,.053,E)}e(13+P*2.05,4.864,-80.96,4.666,.137,27.178,7499368,0,0,-P*.416)}for(let[P,B,G,H]of[[-9,-86,.76,.97],[27,-80,1.1,.88],[5,-113,-1.29,.56],[45,-125,.31,.8]]){i(P,B,G),l(0,-.453,0,3.15*H,1.927*H,12.21*H,y),e(0,.424,-.65,2.51*H,.163,6.31*H,u);for(let rt of[-1,1])for(let W=-2;W<=2;W++)n(rt*1.164*H,1.05,W*H-.67,.049,1.27,y);e(0,1.671,-.65,2.78*H,.121,5.173*H,m),n(0,2.548,2.191*H,.049,4.692,y),d(0,4.721,2.191*H,0,.12,5.47*H,.016,y)}i();for(let P=-115;P<140;P+=11)l(P,-4,-208,68,26+15*Math.sin(P*.035)+5*Math.cos(P*.119),41,7901833);p("backdrop");for(let P of[-1,1]){let B=P<0?-76:93;for(let G of[-22,42])P>0&&G<0||(i(),e(B,10.81,G,44,21.62,41,m),L(B,G<0?1:20,G<0?0:h,11,4,4,2))}i();for(let P=0;P<2;P++){let B=[],G=[];for(let rt=0;rt<=400;rt++){let W=(rt-200)*1.05,lt=199+42*P+6*Math.cos(W*.087),xt=66+27*P+8*Math.sin(W*.038+P)+6*Math.cos(W*.086)+2.24*Math.sin(W*.25)+.572*Math.sin(rt*18.137)+.794*Math.cos(rt*34.19);if(B.push(W,-3,lt-21,W,xt,lt),rt){let Tt=rt*2;G.push(Tt-2,Tt-1,Tt,Tt-1,Tt+1,Tt)}}let H=new ye;H.setAttribute("position",new ie(B,3)),H.setIndex(G),H.computeVertexNormals(),f(H,P?5929851:7111026,0,0,0,1,1,1)}for(let P of[-1,1])for(let B=0;B<4;B++){let G=14+3.4*(B%3);for(let H of[-19,39])e(P*(123+B*19),G/2,H,18.91,G,38,9997955),e(P*(123+B*19),G,H,19.51,.7,38.74,g)}for(let P of[-1,1])i(),e(13+P*71,11.11,77,39,22.22,24,m),L(13+P*71,90,0,10,4,4,2);i(),e(114,11.44,-35,17,22.88,54,12498597);for(let P of[-1,1]){for(let B=0;B<7;B++){i(13+P*(80+B*17.8),0);for(let G of[72.76,117.83]){let H=13+(B*7+Math.floor(G)+3*P)%6*2.537;e(0,H/2,G,17.81,H,26.206,B%2?m:u),e(0,H,G,18.14,.62,26.75,_);let rt=G>100?-1:1;for(let W=5.15;W<H-1;W+=3.56)for(let lt=-6;lt<=6;lt+=3)e(lt,W,G+rt*13.142,1.68,2.45,.186,M)}}i();for(let B=0;B<9;B++){let G=P*(127.3+8.73*B),H=11+2.618*((B+3)%5);e(G,H/2,-29,8.74,H,50.22,m),e(G,H,-29,8.995,.49,50.46,g);for(let rt=4.556;rt<H;rt+=3.742)for(let W of[-2.39,0,2.39])e(G+W,rt,-3.78,1.21,2.33,.246,M)}}i();for(let P of[-1,1])for(let B=-3;B<=5;B++){let G=18+4.36*((B+4)%3),H=35+19.612*B,rt=P*(214+Math.sin(B*2.4)*9);e(rt,G/2,H,25,G,20.14,11050378);for(let W=5.5;W<G;W+=3.46)for(let lt=-8;lt<=8;lt+=3.46)e(rt-P*12.51,W,H+lt,.184,2.177,1.92,u)}p("street"),i()}function Xl(i){let t=Math.PI,e=2*t,n=1936,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,r=[],o=new Map,a=new Map,c="street",l=[],f=new ui,d=new qe(.5,.5,1,10),p=new Jn(.5,16,10),h=new qe(.08,.5,1,6,1,!0),g=new Jn(.5,8,5),_=new le,m=new le,u=new Ee,E=new X(0,1,0);function y(A=0,D=0,tt=0){_.makeRotationY(tt).setPosition(A,0,D)}function M(A,D,tt,nt,Y,$,bt,Rt,mt=null){let Zt=A.attributes.color?"STONE_RING":D===10048318?"BRICK":D===16773573?"LAMP":xt.has(D)?"PANE":D===11643552?"RAIL":"STONE",Nt=Zt+"-"+A.id+"-"+c+"-"+Math.floor((_.elements[14]+8)/22)+"-"+Math.sign(_.elements[12]);o.has(Nt)||o.set(Nt,{shape:A,kind:Zt,section:c,matrices:[],colors:[]});let{matrices:qt,colors:$t}=o.get(Nt);m.compose(new X(tt,nt,Y),mt||u.identity(),new X($,bt,Rt)).premultiply(_),qt.push(m.clone()),$t.push(new te(D))}function I(A,D,tt,nt,Y,$,bt,Rt=0,mt=0,Zt=0){M(f,bt,A,D,tt,nt,Y,$,Rt||mt||Zt?u.setFromEuler(new Be(Rt,mt,Zt)):null)}function L(A,D,tt,nt,Y,$){M(d,$,A,D,tt,nt*2,Y,nt*2)}function F(A,D,tt,nt,Y,$,bt){M(Math.max(nt,Y,$)<.31?g:p,bt,A,D,tt,nt,Y,$)}function U(A,D,tt,nt,Y,$,bt,Rt){let mt=new X(nt-A,Y-D,$-tt),Zt=mt.length();Zt>1e-4&&M(d,Rt,(A+nt)/2,(D+Y)/2,(tt+$)/2,bt*2,Zt,bt*2,u.setFromUnitVectors(E,mt.normalize()))}function C(A,D,tt,nt){y();let Y=new ke(A.map(([bt,Rt])=>new wt(bt,-Rt)));Y.closePath();let $=new hn(Y,{depth:tt,bevelEnabled:!1});M($,nt,0,D,0,1,1,1,new Ee().setFromAxisAngle(new X(1,0,0),-t/2))}function S(A,D,tt,nt){let Y=_.elements,$=Y[0]*A+Y[8]*D+Y[12],bt=Y[2]*A+Y[10]*D+Y[14],Rt=(Math.abs(Y[0])*tt+Math.abs(Y[8])*nt)/2,mt=(Math.abs(Y[2])*tt+Math.abs(Y[10])*nt)/2;r.push([$-Rt,bt-mt,$+Rt,bt+mt])}function O(A,D,tt){let nt=document.createElement("canvas");nt.width=A,nt.height=D,tt(nt.getContext("2d"),A,D);let Y=new vr(nt);return Y.colorSpace=Re,Y.anisotropy=4,Y}let q=2307636,P=11769177,B=5716007,G=1856329,H=10694689,rt=16771255,W=16774359,lt=2704201,xt=new Set([lt,3687236,4809066,4084561,2111030,5731189,2307896,5006953]);function Tt(A){return Es("LETTERING",A)}function Ct(A,D,tt,nt,Y,$,bt=0){let Rt=new me(new mn(nt,Y),$.isMaterial?$:Tt($));return Rt.position.set(A,D,tt),Rt.rotation.y=bt,Rt.applyMatrix4(_),Rt.receiveShadow=!0,i.add(Rt),Rt}function At(A,D,tt,nt,Y,$,bt,Rt,mt=0,Zt=!1,Nt=!0,qt=null){let $t=Zt?160:qt?1024:512,tn=Math.max(72,Math.round($t*Y/(nt*(qt?qt[1]:1)))),en=ve=>"#"+ve.toString(16).padStart(6,"0"),_i=[$t,tn,$,bt,Rt,Nt].join("/");a.has(_i)||a.set(_i,Tt(O($t,tn,(ve,we,gn)=>{ve.fillStyle=en(bt),ve.fillRect(0,0,we,gn),ve.strokeStyle=ve.fillStyle=en(Rt);let $n=Math.min(we,gn)*.07;Nt&&(ve.lineWidth=$n*.24,ve.strokeRect($n,$n,we-2*$n,gn-2*$n)),ve.textAlign="center",ve.textBaseline="middle",ve.font="bold "+Math.round(Zt?Math.min(we*.76,gn*.82/$.length):gn*.69)+'px Georgia,"Noto Serif CJK HK","PMingLiU",serif',Zt?Array.from($).forEach((Br,w)=>ve.fillText(Br,we/2,gn*(.09+.82*(w+.5)/$.length),we*.8)):ve.fillText($,we/2,gn*.54,we*.9)})));let vi=Ct(A,D,tt,nt,Y,a.get(_i),mt);if(qt){let ve=vi.geometry.attributes.uv;for(let we=0;we<ve.count;we++)ve.setX(we,(ve.getX(we)+qt[0])/qt[1])}}function ot(A,D,tt,nt){return O(1024,1024,(Y,$,bt)=>{Y.fillStyle="#645e53",Y.fillRect(0,0,$,bt);let Rt=$/A,mt=bt/D;for(let Nt=0;Nt<D;Nt++)for(let qt=-1;qt<A;qt++){let $t=(qt+.5*(Nt%2))*Rt,tn=Nt*mt,en=Math.round(tt+(s()-.5)*nt);Y.fillStyle="rgb("+en+","+(en-6)+","+(en-14)+")",Y.fillRect($t+1,tn+1,Rt-1.8,mt-1.8),Y.fillStyle="#ffffff33",Y.fillRect($t+1,tn+1,Rt-2,1.3),Y.fillStyle="#191a172f",Y.fillRect($t+1,tn+mt-2,Rt-2,1.5)}let Zt=Y.getImageData(0,0,$,bt);for(let Nt=0;Nt<Zt.data.length;Nt+=4){let qt=(s()-.5)*27;for(let $t=0;$t<3;$t++)Zt.data[Nt+$t]+=qt}Y.putImageData(Zt,0,0)})}function gt(A,D,tt,nt,Y,$,bt,Rt){$.wrapS=$.wrapT=qn,$.repeat.set(bt,Rt);let mt=new me(new mn(tt,nt),Es(Y===0?"ROAD":"WALK",$));mt.rotation.x=-t/2,mt.position.set(A,Y,D),mt.receiveShadow=!0,i.add(mt)}let Mt=ot(39,68,161,12),pt=ot(8,10,196,12);gt(0,60,488,250,0,Mt,46.768,24.017),y();let Et=Math.tan(.49),Lt=A=>5.5-Et*(A-25.81),Pt=A=>-4.41-Et*(A-50.7),it=[[[-122,-52.5],[5.5,-52.5],[5.5,3.92],[4.8,4.5],[-122,4.5]],[[19,-52.5],[112,-52.5],[112,Lt(112)],[25.81,5.5],[20.6,5.5],[19,3.89]],[[47.04,-1.77],[50.7,-4.41],[108,Pt(108)],[108,5.68],[50.6,5.68],[47.04,3.397]],[[-122,17.5],[4.96,17.5],[5.5,18.15],[5.5,91.21],[4.51,92.11],[-122,92.11]],[[20.5,18.15],[21.13,17.5],[122,17.5],[122,92.11],[21.56,92.11],[20.5,91.21]],[[-122,102.825],[122,102.825],[122,130],[-122,130]]];for(let A of it){let D=new ke(A.map(([$,bt])=>new wt($,-bt)));D.closePath();let tt=new Ar(D),nt=tt.attributes.position;for(let $=0;$<nt.count;$++)tt.attributes.uv.setXY($,nt.getX($)/6,nt.getY($)/6);pt.wrapS=pt.wrapT=qn;let Y=new me(tt,Es("WALK",pt));Y.rotation.x=-t/2,Y.position.y=.132,Y.receiveShadow=!0,i.add(Y);for(let $=0;$<A.length;$++){let[bt,Rt]=A[$],[mt,Zt]=A[($+1)%A.length],Nt=Math.hypot(mt-bt,Zt-Rt),qt=Math.ceil(Nt/1.357);if(!(Math.min(Math.abs(bt),Math.abs(mt))>110)){y(bt,Rt,Math.atan2(Rt-Zt,mt-bt));for(let $t=0;$t<qt;$t++)I(Nt*($t+.5)/qt,.072,0,Nt/qt-.014,.153,.168,11905945)}}}y();for(let A of[8.18,11.14])for(let D of[-.54,.54])I(0,.008,A+D,218,.013,.148,6051152),I(0,.021,A+D,.1,.014,.089,11643552),I(0,.017,A+D+.017,218,.014,.071,11643552);let k=new Map;function st(A,D,tt,nt,Y,$,bt=1){if(!k.has(nt)){let Rt=new ke;Rt.moveTo(-nt,0);for(let mt=0;mt<=20;mt++){let Zt=t*mt/20;Rt.lineTo(-nt*Math.cos(Zt),nt*Math.sin(Zt))}Rt.lineTo(nt,nt+.28),Rt.lineTo(-nt,nt+.28),Rt.closePath(),k.set(nt,new hn(Rt,{depth:1,bevelEnabled:!1}))}M(k.get(nt),$,A,D,tt-Y/2,1,bt,Y)}function b(A,D,tt,nt,Y,$,bt,Rt){I(A,D,tt,nt+.29,Y+.32,.16,bt),I(A,D,tt+.095,nt+.08,Y+.09,.12,B),I(A,D,tt+.167,nt,Y,.03,lt),I(A,D+Y*.21,tt+.187,nt-.06,Y*.53,.01,4809066),I(A,D,tt+.203,.065,Y,.065,$);for(let mt of[-.19,.24])I(A,D+Y*mt,tt+.2,nt,.052,.06,$);if(I(A,D-Y*.5-.105,tt+.16,nt+.48,.15,.46,bt),I(A,D+Y*.5+.14,tt+.12,nt+.38,.14,.36,bt),Rt)for(let mt of[-1,1]){let Zt=A+mt*nt*.714;I(Zt,D,tt+.13,nt*.38,Y,.15,$);for(let Nt=-5;Nt<=5;Nt++)I(Zt,D+Y*Nt/12,tt+.214,nt*.325,.042,.043,1650219)}}function T(A,D,tt,nt,Y,$){I(A,D+.88,tt,nt,.1,.15,Y),I(A,D+.12,tt,nt,.13,.15,Y);let bt=Math.round(nt/($?.29:.21));for(let Rt=0;Rt<bt;Rt++){let mt=A+nt*((Rt+.5)/bt-.5);I(mt,D+.5,tt,$?.098:.036,.75,$?.12:.04,Y),$&&M(h,Y,mt,D+.45,tt,.22,.43,.22)}}let R={frame:y,prism:C,box:I,add:M,post:L,ball:F,rod:U,arch:st,label:At,solid:S,cone:h,windowBay:b,railing:T,sectionName:A=>c=A};Gl(R),Wl(R),Vl(R);let z=new je(.166,.013,8,36),N=new qe(1.13,1.13,8.32,32,1,!1,-t/2,t),Z=10783064;function K(A,D,tt,nt,Y){y(A,D,t/2),S(0,0,2.18,8.65);let $=1648674,bt=15120742,Rt=15850676;I(0,.36,0,1.78,.43,6.94,$);for(let mt of[-1,1])for(let Zt=-2;Zt<=2;Zt++)I(mt*.91,.29,Zt*.88,.103,.217,.76,3091489);for(let mt of[-2.2,2.2])for(let Zt of[-1,1])U(Zt*.45,.34,mt,Zt*.63,.34,mt,.33,1843229),I(Zt*.86,.33,mt,.12,.18,1.65,q);I(0,.85,0,2.09,.81,7.95,nt),I(0,1.72,0,1.94,1.12,7.85,lt),I(0,2.61,0,2.12,.99,7.98,nt),I(0,3.62,0,1.99,1.08,7.96,lt),I(0,4.22,0,2.21,.17,8.31,B),M(N,12889992,0,4.295,0,1,1,.188,u.setFromAxisAngle(new X(1,0,0),-t/2));for(let mt=-4;mt<=4;mt++)I(.226*mt,4.31+.211*Math.sqrt(1-(mt*.2)**2),0,.026,.014,8.308,8612170);I(0,4.538,0,.61,.059,5.7,7695701);for(let mt=-2;mt<=2;mt++)I(0,4.615,mt*1.12,.472,.134,.39,5719344);for(let mt of[.53,1.13,2.23,2.36,3.06,4.12])I(0,mt,0,2.16,mt===2.23?.11:.051,8.09,mt===2.23?$:bt);for(let mt of[-1,1]){for(let Nt=0;Nt<10;Nt++){let qt=(Nt-4.5)*.787;for(let $t of[1.66,3.61])I(mt*1.008,$t,qt,.058,1,.74,Rt),I(mt*1.042,$t,qt,.024,.89,.654,2307896),I(mt*1.057,$t+.22,qt,.016,.39,.65,5006953),I(mt*1.07,$t+.01,qt,.034,.049,.72,B),I(mt*1.064,$t,qt+.36,.075,1.04,.063,nt);I(mt*1.057,.84,qt,.023,.47,.7,Nt%2?nt:1723964),I(mt*1.067,2.7,qt,.02,.62,.017,$);for(let $t of[-.307,.307]){I(mt*1.079,.84,qt+$t,.028,.478,.02,7953465);for(let tn of[.64,1.03,2.418,3.019])F(mt*1.078,tn,qt+$t,.024,.028,.028,Z)}if(Nt===0||Nt===9){I(mt*1.086,1.4,qt,.053,1.664,.69,1516318);for(let $t of[-1,1])I(mt*1.12,1.402,qt+$t*.31,.045,1.69,.045,Rt),L(mt*1.153,1.28,qt+$t*.268,.019,1.44,P);for(let $t=0;$t<3;$t++)I(mt*(1.151-.021*$t),.38+.178*$t,qt,.115,.053,.719,8480843);for(let $t=0;$t<6;$t++)I(mt*1.12,.976+.067*$t,qt,.035,.033,.65,11174737)}}for(let Nt of[-1,1])I(mt*1.025,2.33,Nt*3.935,.12,3.75,.138,nt),L(mt*1.116,1.28,Nt*3.69,.027,1.88,P);At(mt*1.083,2.695,0,6.6,.59,"\u9999 \u6E2F \u96FB \u8ECA  \xB7  HONG KONG TRAMWAYS",nt,rt,mt*t/2,!1,!1);let Zt=mt<0?t:0;for(let Nt of[1.67,3.62]){for(let qt=-1;qt<=1;qt++)I(qt*.66,Nt,mt*4,.65,1,.096,Rt),I(qt*.66,Nt,mt*4.06,.56,.86,.05,2111030),I(qt*.66,Nt+.21,mt*4.094,.55,.36,.026,5731189),I(qt*.66,Nt+.02,mt*4.116,.59,.05,.038,B),I(qt*.66+.31,Nt,mt*4.08,.052,1.04,.08,nt);I(0,Nt-.48,mt*4,2.18,.066,.32,Rt)}for(let Nt=-8;Nt<=8;Nt++)I(Nt*.117,.832,mt*3.98,.012,.52,.04,$);I(0,2.7,mt*4.04,2.04,.647,.158,nt),At(0,2.71,mt*4.135,1.89,.53,Y,1386019,W,Zt),I(0,4.739,mt*3.99,.7,.478,.13,B),At(0,4.739,mt*4.065,.67,.439,""+tt,rt,$,Zt),At(mt*.63,.85,mt*4.007,.48,.32,""+tt,nt,rt,Zt,!1,!1),U(0,.834,mt*4,0,.834,mt*4.16,.199,P),U(0,.834,mt*4.16,0,.834,mt*4.196,.155,16773573),M(z,P,0,.834,mt*4.195,1,1,1);for(let Nt=-2;Nt<=2;Nt++)U(.049*Nt,.733,mt*4.201,.049*Nt,.943,mt*4.201,.004,12229216);for(let Nt of[-1,1]){L(Nt*.985,1.84,mt*4.086,.036,2.567,nt),U(Nt*.955,2.167,mt*4,Nt*1.281,2.067,mt*4.264,.016,q),F(Nt*1.281,2.021,mt*4.28,.134,.229,.056,q);for(let qt=0;qt<4;qt++)I(Nt*.703,2.24+.037*qt,mt*4.079,.473,.015,.051,4931373);for(let qt of[.562,1.1,2.373,3.054])for(let $t=0;$t<7;$t++)F(Nt*(.1+.134*$t),qt,mt*4.057,.023,.023,.026,Z)}I(0,.441,mt*4.06,2.21,.134,.26,$);for(let Nt=-6;Nt<=6;Nt++)U(Nt*.144,.334,mt*4.01,Nt*.144,.127,mt*4.43,.021,q);I(0,.13,mt*4.434,1.94,.07,.09,q);for(let Nt of[1.36,1.5])I(0,Nt,mt*4.145,2.02,.027,.03,P)}I(0,4.56,.7,.54,.23,1.1,q),U(0,4.66,1,0,6.03,-2.92,.041,q),U(0,6.03,-2.92,0,4.39,-4.086,.01,q),U(0,4.7,.32,0,5.36,-1.01,.029,q),U(-.13,6,-2.92,.13,6,-2.92,.084,q)}K(-17.3,8.18,28,1985340,"\u4E2D \u74B0  CENTRAL"),K(54,11.14,16,3163193,"\u897F \u74B0  WESTERN"),y();for(let A of[8.18,11.14])U(-99,5.984,A,97,5.984,A,.007,6316123);for(let A of[-76,-56,-34,-15,5.04,21,41,61,81]){for(let tt of[-1,1]){let nt=A===21&&tt<0,Y=nt?18.9:A,$=nt?6.55:tt===-1?Y>50?5.117:4.078:17.931;if(!(Y===5.04&&tt<0||Y===41&&tt<0)){S(Y,$,.341,.341),L(Y,3.945,$,.074,7.83,q);for(let[bt,Rt,mt]of[[.27,.262,.48],[.812,.18,.746],[1.24,.206,.114],[1.364,.141,.196],[5.721,.12,.23],[6.105,.115,.255],[7.498,.136,.15]])L(Y,bt,$,Rt,mt,q);if(F(Y,7.846,$,.176,.299,.176,q),nt){L(Y,.053,$,.548,.119,11905945);for(let bt=0;bt<4;bt++)L(Y,.174+bt*.113,$,.305-bt*.015,.114,q);L(Y,7.981,$,.055,3.96,q);for(let bt of[-1,1])U(Y,9.694,$,Y+.319*bt,9.573,$+.153,.048,q),U(Y+.337*bt,9.602,$+.152,Y+.604*bt,9.469,$+.25,.166,8550761),F(Y+.603*bt,9.395,$+.237,.33,.249,.33,W)}else U(Y,7.513,$,Y,6.694,$-tt*1.188,.03,q),U(Y,6.657,$,Y,6.657,$-tt*1.242,.051,q),M(h,q,Y,6.575,$-tt*1.21,.56,.218,.56),F(Y,6.35,$-tt*1.21,.324,.366,.324,W)}}let D=tt=>A===21?18.9+(tt-6.55)*2.1/(17.931-6.55):A;for(let[tt,nt,Y,$]of[[A===21?6.55:A===41?3.12:A>50?5.117:4.078,8.18,6.242,6.01],[8.18,11.14,6.01,6.01],[11.14,17.931,6.01,6.242]])U(D(tt),Y,tt,D(nt),$,nt,.01,q)}y(),L(41,3.097,3.12,.062,6.23,q),L(41,.546,3.12,.141,1.091,q),S(41,3.12,.29,.29);let x=new je(.45,.027,6,32),v=new qe(.543,.543,1.1,22,1,!0,0,Math.PI*.65),V=new je(.535,.016,6,22,Math.PI*.65);function j(A,D,tt){y(A,D,tt),S(0,.49,1.4,2.94);for(let nt of[-1,1]){let Y=nt*.62;M(x,q,Y,.48,0,1,1,1,u.setFromAxisAngle(E,t/2));for(let $=0;$<14;$++)U(Y,.48,0,Y,.48+.44*Math.sin($*e/14),.44*Math.cos($*e/14),.009,q);U(Y,.48,0,Y*.63,.19,1.99,.036,B),U(Y*.77,.661,.54,Y*.76,1.87,-.29,.025,P),I(Y*.77,.975,.074,.065,.23,.87,H)}U(-.69,.48,0,.69,.48,0,.052,q),I(0,.67,0,1,.28,1.01,B),I(0,.856,0,.92,.18,.8,H),I(0,1.17,-.41,.98,.78,.1,7483173,-.1);for(let nt of[-1,1])I(.443*nt,1.17,-.474,.04,.71,.043,11173969,-.1),U(nt*.63,.49,0,nt*.535,1.53,-.46,.023,P),U(nt*.496,1.03,-.39,nt*.509,1.91,.38,.016,q),U(nt*.499,.99,-.41,nt*.52,1.856,.051,.016,q);for(let nt of[.87,1.42])I(0,nt,-.47+(1.22-nt)*.115,.914,.044,.058,P);At(0,1.15,-.49,.49,.202,"H.K.  317",3680800,rt,t),M(v,3156259,0,1.408,.036,1,1,1,u.setFromEuler(new Be(t,0,-t/2)));for(let nt=-2;nt<=2;nt++)M(V,6509116,nt*.259,1.408,.036,1,1,1,u.setFromEuler(new Be(0,t/2,0)));I(0,1.816,.476,1.12,.083,.15,3945776);for(let nt=-7;nt<=7;nt++)F(.07*nt,1.767,.52,.075,.095,.038,4601129);I(0,.43,.77,.92,.073,.49,B)}j(6.65,-9.24,t-.17),j(17.85,-10.764,.117),j(-9.47,5.803,1.44),j(6.634,32.468,t-.16),y();let ht=O(128,128,A=>{let D=A.createRadialGradient(64,64,1,64,64,64);D.addColorStop(0,"#1d1005db"),D.addColorStop(.56,"#1d100568"),D.addColorStop(1,"#1d100500"),A.fillStyle=D,A.fillRect(0,0,128,128)}),ut=new In({map:ht,transparent:!0,opacity:.78,depthWrite:!1});function yt(A,D,tt,nt,Y){let $=new me(new mn(tt,nt),ut);$.rotation.x=-t/2,$.position.set(A,Y,D),i.add($)}yt(-17.3,8.18,13,4.3,.032),yt(54,11.14,13,4.3,.032);for(let[A,D]of[[6.65,-9.24],[17.85,-10.764],[-9.47,5.803],[6.634,32.468]])yt(A,D,2.78,3.4,.033);yt(2,-20,5,79,.151),yt(-20,2,79,5,.151);for(let[A,D,tt]of[[6.34,48.7,3.19],[19.62,68.2,-.07],[7.23,88.21,2.17],[35.75,5.329,1.76],[46.23,-6.051,2.14],[19.52,86.171,.31]])j(A,D,tt),yt(A,D,2.636,3.19,.033);c="traffic";let dt=1973531,_t=12170148,zt=2040866,St=new je(.316,.081,10,28),Ot=new je(.229,.016,6,28),Gt=new je(.45,.047,7,30,Math.PI*.988),Wt=new Ee().setFromAxisAngle(E,t/2),Dt=new ke;Dt.moveTo(-1.904,.97),Dt.lineTo(-1.864,1.465),Dt.quadraticCurveTo(-1.815,1.771,-1.582,1.787),Dt.lineTo(.177,1.787),Dt.quadraticCurveTo(.37,1.787,.439,1.633),Dt.lineTo(.609,.968),Dt.closePath();let ne=new hn(Dt,{depth:1.216,bevelEnabled:!0,bevelSize:.073,bevelThickness:.08,bevelSegments:3});function Yt(A,D,tt,nt){y(A,D,tt),S(0,0,1.86,4.77),I(0,.454,0,1.17,.166,4.162,zt),I(0,.747,-.652,1.412,.634,2.721,nt),M(ne,zt,.608,0,0,1,1,1,new Ee().setFromAxisAngle(E,-t/2)),I(0,1.39,.503,1.219,.501,.037,lt,-.258),I(0,1.39,.533,.028,.512,.03,_t,-.258),I(0,1.382,-1.926,.97,.314,.077,lt,.082),I(0,.811,1.367,1.058,.646,1.44,nt),F(0,1.104,1.357,1.075,.232,1.456,nt),I(0,.827,2.096,.895,.808,.12,_t),I(0,.825,2.166,.781,.733,.045,dt);for(let Y=-10;Y<=10;Y++)I(Y*.035,.827,2.194,.011,.714,.019,_t);F(0,1.266,2.083,.108,.118,.157,_t),I(0,.714,-2.096,1.156,.562,.325,zt);for(let Y of[-1,1]){I(0,.381,Y*2.313,1.713,.099,.11,_t),I(Y*.473,.399,2.31,.061,.245,.123,_t),I(.72*Y,.404,-.098,.389,.082,1.978,dt),I(.916*Y,.417,-.098,.038,.044,1.986,_t),I(.712*Y,1.089,-.635,.026,.034,2.556,_t),I(.715*Y,.767,-.731,.014,.604,.012,dt);for(let $ of[-1.52,-.971,-.147]){let bt=$>-.3?.857:.432;I(Y*.699,1.39,$,.031,.492,bt,_t),I(Y*.717,1.39,$,.024,.454,bt-.049,lt)}for(let $ of[-1.397,-.495])I(Y*.737,1.008,$,.042,.032,.159,_t);for(let $=0;$<12;$++)I(Y*.531,.957,.943+.049*$,.014,.249,.021,dt,.18);U(Y*.633,.954,1.91,Y*.633,.954,2.095,.156,_t),U(Y*.633,.954,2.094,Y*.633,.954,2.119,.133,16773573),U(Y*.47,.951,1.961,Y*.774,.951,1.961,.026,zt),F(Y*.672,.859,-2.012,.105,.147,.114,H);for(let $ of[-1.488,1.432]){M(St,dt,Y*.706,.397,$,1,1,1,Wt),U(Y*.644,.397,$,Y*.778,.397,$,.244,nt),M(Ot,_t,Y*.782,.397,$,1,1,1,Wt);for(let bt=0;bt<13;bt++){let Rt=e*bt/13;U(Y*.796,.397,$,Y*.795,.397+.225*Math.sin(Rt),$+.225*Math.cos(Rt),.008,_t)}F(Y*.806,.397,$,.132,.208,.208,_t),M(Gt,zt,Y*.73,.407,$,1,1,3.887,Wt)}}yt(A,D,Math.abs(Math.cos(tt))>.5?3.39:6.84,Math.abs(Math.cos(tt))>.5?6.81:3.42,.024)}Yt(6.774,76.612,Math.PI-.044,4536113),Yt(19.203,49.184,.013,3094835),Yt(-12.712,93.482,Math.PI/2+.014,2635069),Yt(74.58,15.734,-Math.PI/2-.036,4470583),Yt(-37.18,15.286,-Math.PI/2+.018,2700856),c="street",y();let se=r.length,J=i.children.length;c="people",Hl({add:M,rod:U,ball:F,post:L,box:I,frame:y,solid:S,shadeGround:yt,sidewalk:vt});let Ut=r.splice(se);l.push(...i.children.slice(J));let ft=new Map;for(let{shape:A,kind:D,section:tt,matrices:nt,colors:Y}of o.values()){ft.has(D)||ft.set(D,Es(D)),A.attributes.color&&(ft.get(D).vertexColors=!0);let $=new _r(A,ft.get(D),nt.length);nt.forEach((bt,Rt)=>{$.setMatrixAt(Rt,bt),$.setColorAt(Rt,Y[Rt])}),$.castShadow=A!==g,$.receiveShadow=!0,$.computeBoundingSphere(),i.add($),tt==="people"&&l.push($)}r.push(...Ut);function vt(A,D){return it.some(tt=>{let nt=!1;for(let Y=0,$=tt.length-1;Y<tt.length;$=Y++){let[bt,Rt]=tt[Y],[mt,Zt]=tt[$];Rt>D!=Zt>D&&A<(mt-bt)*(D-Rt)/(Zt-Rt)+bt&&(nt=!nt)}return nt})}return{blockers:r,sidewalk:vt,setPeople(A){l.forEach(D=>D.visible=A),r.length=se,A&&r.push(...Ut)}}}var Jt=i=>document.getElementById(i),Ne=Jt("view"),Ye=Jt("guide"),Qe=Math.PI;function U0(){let i;try{i=new pr({canvas:Ne,antialias:!1,powerPreference:"high-performance"})}catch{Jt("loading").textContent="\u672A\u80FD\u958B\u555F WebGL 2\u3002\u8ACB\u5728 Chrome \u6216 Edge \u958B\u555F\u5716\u50CF\u52A0\u901F\uFF0C\u518D\u91CD\u65B0\u8F09\u5165\u3002";return}let t=kl(i),e=!1,n=!1;i.shadowMap.enabled=!0,i.shadowMap.type=Ha,i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!0;let s=new $i,r=new De(58,1,.065,390);s.background=new te(16378578),s.fog=new mr(14015715,.0059);let o=new me(new Jn(295,40,24),new ze({side:Ie,depthWrite:!1,vertexShader:`varying vec3 dir;
      void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 dir;
      float random(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.54);}
      float noise(vec2 p){vec2 a=floor(p),b=fract(p);b=b*b*(3.-2.*b);
        return mix(mix(random(a),random(a+vec2(1,0)),b.x),mix(random(a+vec2(0,1)),random(a+vec2(1,1)),b.x),b.y);}
      void main(){vec3 d=normalize(dir);
        float v=smoothstep(0.,.72,max(d.y,0.));
        vec3 color=mix(vec3(1.,.99,.93),vec3(.51,.715,.893),sqrt(v));
        vec2 uv=d.xz/max(.06,d.y)*2.8;
        float n=.5*noise(uv)+.28*noise(uv*2.4)+.14*noise(uv*5.)+.08*noise(uv*11.);
        color=mix(color,vec3(1.,.995,.97),smoothstep(.52,.73,n)*.86*smoothstep(.02,.23,d.y));
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`}));s.add(o),s.add(new Pr(15726335,16312010,1.71));let a=new Lr(16773855,3.72);a.position.set(-29,100,69),a.castShadow=!0,s.add(a);let c=a.shadow;c.mapSize.set(3072,3072),Object.assign(c.camera,{left:-113,right:113,bottom:-125,top:125,near:2,far:298}),c.camera.updateProjectionMatrix(),c.bias=-16e-5,c.normalBias=.031;let{blockers:l,setPeople:f,sidewalk:d}=Xl(s),p=[["chater",13.48,10.37,-1.251,.288,1.059,"\u906E\u6253\u9053\u53E3","CHATER ROAD","\u65BC\u4EC1\u884C\u8207\u4E9E\u6B77\u5C71\u5927\u884C"],["south",12.32,7.178,Qe+.004,.195,1.45,"\u7562\u6253\u8857\u5357\u671B","PEDDER STREET","\u7687\u540E\u5927\u9053\u4E2D\u65B9\u5411 \xB7 \u4E9E\u7D30\u4E9E\u884C\u5713\u9802"],["pedder",21.77,48.781,2.103,.526,.81,"\u7562\u6253\u884C","PEDDER BUILDING","\u7562\u6253\u8857 12 \u865F \xB7 \u4E09\u958B\u9593\u7ACB\u9762"],["queens",11.51,59.741,-3.107,.321,1,"\u7687\u540E\u5927\u9053\u4E2D","QUEEN\u2019S ROAD CENTRAL","\u83EF\u4EBA\u884C\u3001\u9999\u6E2F\u5927\u9152\u5E97\u5357\u7FFC\u8207\u4E9E\u7D30\u4E9E\u884C"],["china",27.51,100.12,1.013,.398,1.03,"\u83EF\u4EBA\u884C","CHINA BUILDING","\u8857\u89D2\u5546\u8216\u8207\u9A0E\u6A13"],["hotel",4.946,99.61,-.962,.403,.924,"\u9999\u6E2F\u5927\u9152\u5E97","HONGKONG HOTEL","\u5357\u7FFC \xB7 \u5411\u5317\u671B\u7562\u6253\u8857"],["union",10.9,42.3,0,.239,1,"\u7562\u6253\u8857\u5317\u671B","PEDDER STREET","\u5411\u5317\u671B\u90F5\u653F\u7E3D\u5C40\u3001\u65BC\u4EC1\u884C\u53CA\u535C\u516C\u78BC\u982D"],["gloucester",13.6,-25.25,Qe,.332,1,"\u5FB7\u8F14\u9053\u4E2D","DES VOEUX ROAD","\u544A\u7F85\u58EB\u6253\u884C\u9418\u6A13\u53CA\u6021\u548C\u5927\u5EC8"],["jardine",21.432,11.65,2.279,.303,1.1,"\u6021\u548C\u5927\u5EC8","JARDINE HOUSE","\u5411\u897F\u5357\u671B\u82B1\u5D17\u77F3\u62F1\u5ECA"],["pier",12.57,-38.36,0,.084,1.54,"\u535C\u516C\u78BC\u982D","BLAKE PIER","\u6614\u65E5\u6D77\u5CB8\u7DDA"],["detail",17.8,14.72,.807,.483,1,"\u90F5\u653F\u7E3D\u5C40","GENERAL POST OFFICE","\u6771\u5357\u89D2\u6A13 \xB7 \u53EF\u653E\u5927\u7D30\u770B\u77F3\u62F1"],["start",36.955,15.307,3*Qe/8,0,1,"\u7562\u6253\u8857","PEDDER STREET","\u90F5\u653F\u7E3D\u5C40\u539F\u76F8\u53D6\u666F\u9EDE"]],h=[["\u7B2C\u4E09\u4EE3\u90F5\u653F\u7E3D\u5C40",-16,23,-18,"detail"],["\u4E9E\u6B77\u5C71\u5927\u884C",61,25,-1,"chater"],["\u7562\u6253\u884C",-4,36,60.5,"pedder"],["\u4E9E\u7D30\u4E9E\u884C",13,42,108,"queens"],["\u65BC\u4EC1\u884C",40,28,-21,"union"],["\u544A\u7F85\u58EB\u6253\u884C",40,37,34,"gloucester"],["\u6021\u548C\u5927\u5EC8",-14,20,31,"jardine"],["\u83EF\u4EBA\u884C",-13,31,84,"china"],["\u9999\u6E2F\u5927\u9152\u5E97\u5357\u7FFC",38,26,78,"hotel"],["\u535C\u516C\u78BC\u982D",13,7,-75,"pier"]].map(([A,D,tt,nt,Y])=>{let $=document.createElement("button");return $.textContent=A,$.className="landmark",$.title="\u524D\u5F80"+A,$.onclick=()=>yt(Y),Jt("atlas").appendChild($),[$,new X(D,tt,nt)]});function g(){r.updateMatrixWorld();let A=[];for(let[D,tt]of h){let nt=tt.clone().project(r),Y=(1+nt.x)*innerWidth*.5,$=(1-nt.y)*innerHeight*.5,bt=D.textContent.length*(innerWidth<610?6.5:7.6)+12;D.hidden=nt.z>1||nt.z<-1||$<105||$>innerHeight-132||Y<bt+5||Y>innerWidth-bt-5||A.some(([Rt,mt,Zt])=>Math.abs(Y-Rt)<bt+Zt+5&&Math.abs($-mt)<44),D.hidden||(A.push([Y,$,bt]),D.style.left=Y+"px",D.style.top=$+"px")}}let _=new Vn;_.renderOrder=3;let m=new me(new Er(.96,3.4,16),new In({color:16036680,depthTest:!1}));m.rotation.z=Qe,m.position.y=3.55,_.add(m);let u=new me(new Jn(1.13,18,12),new In({color:16764532,depthTest:!1}));u.position.y=5.27,u.renderOrder=4,_.add(u),s.add(_);let E=new te(2837067),y=new X,M=new X(36.955,1.65,15.307),I=3*Qe/8,L=1,F=null,U=1,C=Jt("archive");function S(){let A=innerWidth/innerHeight;r.aspect=A;let D=n?Math.min(innerHeight*.85/1155,innerWidth*.98/889):Math.min(innerHeight*.86/1155,innerWidth*1.55/889),tt=D*1264,nt=innerHeight/(2*Math.tan((A<1?70:56)*Qe/360)),Y=P?0:L;if(r.fov=Math.atan(innerHeight/(2*(P?1:U)*(nt+(tt-nt)*Y)))*360/Qe,r.updateProjectionMatrix(),Y>0){let $=n?-35*D:-(A>1?.117:.035)*innerWidth,bt=378.5*D;r.projectionMatrix.elements[8]=-2*$*Y/innerWidth,r.projectionMatrix.elements[9]=2*bt*Y/innerHeight,r.projectionMatrixInverse.copy(r.projectionMatrix).invert()}n&&(C.style.width=D*889+"px",C.style.height=D*1155+"px")}let O=0,q=0,P=!1,B=0,G=0,H=0,rt=1,W=new Set,lt=new wt,xt=new Map,Tt=new X(13,5,26.5),Ct=!0,At=1,ot=()=>document.pointerLockElement===Ne;function gt(){P?Mt():S(),At=Math.min(devicePixelRatio,1.6,Math.sqrt(25e5/(innerWidth*innerHeight))),i.setPixelRatio(At),Ct=!0,i.setSize(innerWidth,innerHeight,!1)}window.addEventListener("resize",gt),gt();function Mt(){if(Ct=!0,S(),P){let A=Pn.degToRad(r.fov/2);H=rt*Math.max(72,48/Math.tan(A),Math.min(120,36/(Math.tan(A)*r.aspect))),r.position.setFromSphericalCoords(Math.min(286,Math.max(28,24/Math.sin(G),H)),Qe/2-G,B).add(Tt),r.lookAt(Tt),g(),s.fog.density=.0023}else r.position.copy(y),r.rotation.set(q,O,0,"YXZ"),s.fog.density=.0059;o.position.copy(r.position),Jt("dial").style.transform="rotate("+(P?B:O)+"rad)"}let pt;function Et(A){let D=Jt("toast");D.textContent=A,D.style.opacity="1",clearTimeout(pt),pt=setTimeout(()=>D.style.opacity="0",1900)}function Lt(){Jt("tips").innerHTML=P?'<span class="key">\u62D6\u66F3\u65CB\u8F49</span>\u6EFE\u8F2A\u7E2E\u653E<span class="key">\u9EDE\u5730\u6A19\u6216\u8DEF\u9762\u843D\u8857</span>':'<span class="key"><kbd>W A S D</kbd> \u884C\u8D70</span><span class="key"><svg viewBox="0 0 24 24"><rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 2v7M5 10h14"/></svg>'+(ot()?"\u79FB\u52D5\u74B0\u8996":"\u62D6\u66F3\u74B0\u8996")+"</span>"+(ot()?'<span class="key"><kbd>Esc</kbd> \u89E3\u9664</span>':'<span class="key">\u6EFE\u8F2A\u653E\u5927</span>'),Jt("mobileTips").textContent=P?"\u62D6\u66F3\u65CB\u8F49 \xB7 \u96D9\u6307\u7E2E\u653E \xB7 \u9EDE\u5730\u6A19\u6216\u8DEF\u9762\u843D\u8857":"\u5DE6\u624B\u884C\u8D70 \xB7 \u53F3\u624B\u8F49\u5411 \xB7 \u96D9\u6307\u7E2E\u653E"}function Pt(A){ot()&&document.exitPointerLock(),N(),P=A,o.visible=!P,s.background=P?E:new te(16378578),_.visible=P,_.position.set(y.x,0,y.z),document.body.classList.toggle("bird",P),Jt("air").setAttribute("aria-pressed",P),Jt("walk").setAttribute("aria-pressed",!P),P&&(B=.183,G=1.137,rt=innerWidth>innerHeight?2.61:2.69),Mt(),Lt()}function it(){y.copy(M),O=I,q=0,L=1,U=1,j("\u7562\u6253\u8857","PEDDER STREET"),Pt(!1)}let k=.32;function st(A,D){let tt=Math.tan(.49),nt=A>2.06&&A<23&&D>-62&&D<104.25,Y=A>-32&&A<53&&D>90.61&&D<104.27,$=A>-50&&A<85&&D>2.09&&D<19.37,bt=A>25.8&&A<81&&D>4.04-tt*(A-25.81)&&D<9.04-tt*(A-25.81);return!(nt||Y||$||bt)||A>=25.81&&D<4.04-tt*(A-25.81)||A>=48.02&&D<4.99&&D>-3.51-tt*Math.max(0,A-50.7)?!1:!l.some(([Rt,mt,Zt,Nt])=>A>Rt-k&&A<Zt+k&&D>mt-k&&D<Nt+k)}function b(A,D){st(y.x+A,y.z)&&(y.x+=A),st(y.x,y.z+D)&&(y.z+=D)}function T(A,D){let tt=new Dr;tt.setFromCamera(new wt(A/innerWidth*2-1,1-D/innerHeight*2),r);let nt=tt.ray.intersectPlane(new an(new X(0,1,0),0),new X);if(nt)for(let Y=0;Y<=2.5;Y+=.15)for(let $=0;$<18;$++){let bt=nt.x+Y*Math.cos($*Qe/9),Rt=nt.z+Y*Math.sin($*Qe/9);if(st(bt,Rt)){y.set(bt,1.65,Rt),O=Math.atan2(bt,Rt),L=0,q=.16,U=1,j(...ht(bt,Rt)),Pt(!1);return}}Et("\u8ACB\u9EDE\u9078\u7562\u6253\u8857\u6216\u5FB7\u8F14\u9053\u4E2D\u7684\u8DEF\u9762")}function R(A,D,tt){P?(B-=A*tt,G=Pn.clamp(G+D*tt,.22,1.54)):(O-=A*tt,q=Pn.clamp(q-D*tt,-1.31,1.43)),Mt()}function z(A){if(!P){U=Pn.clamp(U/A,.78,3.25),Mt();return}rt=Pn.clamp(rt*A,.3,3.12),Mt()}function N(){W.clear(),xt.clear(),lt.set(0,0),Jt("stick").firstElementChild.style.transform=""}function Z(){if(Ye.open){Ye.close();return}ot()&&document.exitPointerLock(),N(),Ye.showModal()}function K(){(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>Et("\u700F\u89BD\u5668\u672A\u80FD\u9032\u5165\u5168\u87A2\u5E55"))}document.fullscreenEnabled||(Jt("full").style.display="none");function x(){e=!e,Jt("film").setAttribute("aria-pressed",String(e)),Jt("filmLabel").textContent=e?"\u9ED1\u767D":"\u5F69\u8272",Jt("film").title=e?"\u5207\u63DB\u81F3\u5F69\u8272 (C)":"\u5207\u63DB\u81F3\u9ED1\u767D (C)",Ct=!0}function v(){n||(F={eye:y.clone(),heading:O,pitch:q,shift:L,air:P,azimuth:B,elevation:G,zoom:rt,mono:e,lens:U,cn:Jt("here").textContent,en:Jt("hereEn").textContent},n=!0,e=!0,document.body.classList.remove("clean"),document.body.classList.add("compare"),it(),Jt("split").focus())}function V(){n&&(n=!1,document.body.classList.remove("compare"),y.copy(F.eye),{heading:O,pitch:q,shift:L,mono:e,lens:U}=F,j(F.cn,F.en),Pt(F.air),{azimuth:B,elevation:G,zoom:rt}=F,Mt(),Ne.focus())}Jt("people").onchange=()=>{let A=Jt("people").checked;if(f(A),A&&!st(y.x,y.z))t:for(let D=.1;D<=2;D+=.1)for(let tt=0;tt<24;tt++){let nt=y.x+D*Math.cos(tt*Qe/12),Y=y.z+D*Math.sin(tt*Qe/12);if(st(nt,Y)){y.x=nt,y.z=Y;break t}}i.shadowMap.needsUpdate=!0,Mt(),Ye.open||Et(A?"\u5DF2\u986F\u793A\u884C\u4EBA":"\u5DF2\u96B1\u85CF\u884C\u4EBA")},Jt("compare").onclick=v,Jt("return").onclick=V,Jt("split").oninput=A=>C.style.setProperty("--cut",A.target.value+"%"),Jt("film").onclick=x,Jt("clean").onclick=()=>document.body.classList.toggle("clean"),Jt("full").onclick=K,document.addEventListener("fullscreenchange",()=>{Jt("full").title=document.fullscreenElement?"\u9000\u51FA\u5168\u87A2\u5E55 (F)":"\u5168\u87A2\u5E55 (F)"}),Jt("reset").onclick=()=>{it(),Et("\u5DF2\u8FD4\u56DE\u8D77\u9EDE")},Jt("help").onclick=Jt("close").onclick=Jt("go").onclick=Z,Ye.addEventListener("click",A=>{let D=Ye.getBoundingClientRect();A.target===Ye&&(A.clientX<D.left||A.clientX>D.right||A.clientY<D.top||A.clientY>D.bottom)&&Ye.close()}),Jt("walk").onclick=()=>{Pt(!1),Ne.focus()};function j(A,D){Jt("here").textContent=A,Jt("hereEn").textContent=D}function ht(A,D){return D>91.45?["\u7687\u540E\u5927\u9053\u4E2D","QUEEN\u2019S ROAD CENTRAL"]:A>29&&D<5.6?["\u906E\u6253\u9053","CHATER ROAD"]:(A<4||A>22)&&D>4.2&&D<19.92?["\u5FB7\u8F14\u9053\u4E2D","DES VOEUX ROAD"]:["\u7562\u6253\u8857","PEDDER STREET"]}let ut=0;function yt(A,D=!0){let tt=p.findIndex(qt=>qt[0]===A);if(tt<0)return;let[,nt,Y,$,bt,Rt,mt,Zt,Nt]=p[tt];Ye.open&&Ye.close(),A==="start"?it():(L=0,y.set(nt,d(nt,Y)?1.782:1.65,Y),O=$,q=bt,U=Rt,j(mt,Zt),Pt(!1)),ut=(tt+1)%p.length,D&&Et(Nt),Ne.focus()}for(let[A,,,,,,D]of p){let tt=document.createElement("button");tt.textContent=D,tt.onclick=()=>yt(A),Jt("scenes").appendChild(tt)}Jt("stops").onclick=()=>yt(p[ut][0]),Jt("air").onclick=()=>{Pt(!0),Ne.focus()},Jt("compass").onclick=()=>{B=O=L=0,q=.09,Mt(),Et("\u5DF2\u9762\u5411\u5834\u666F\u5317\u65B9")},window.addEventListener("blur",N),document.addEventListener("visibilitychange",N),document.addEventListener("keydown",A=>{if(!(A.metaKey||A.ctrlKey||A.altKey)){if(!n&&A.code==="KeyH"&&!A.repeat&&Z(),n){!A.repeat&&(A.code==="Escape"||A.code==="KeyB")&&V();return}if(!Ye.open){if(A.code==="KeyB"&&!A.repeat){v();return}["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Space"].includes(A.code)&&A.target.tagName!=="BUTTON"&&A.preventDefault(),W.add(A.code),!A.repeat&&(A.code==="KeyC"&&x(),A.code==="KeyP"&&Jt("clean").click(),A.code==="KeyR"&&Jt("reset").click(),A.code==="KeyJ"&&Jt("people").click(),A.code==="KeyT"&&Jt("stops").click(),A.code==="KeyV"&&Pt(!P),A.code==="KeyF"&&document.fullscreenEnabled&&K())}}}),document.addEventListener("keyup",A=>W.delete(A.code)),document.addEventListener("pointerlockchange",()=>{document.body.classList.toggle("locked",ot()),N(),Lt()}),document.addEventListener("mousemove",A=>{ot()&&R(A.movementX,A.movementY,.00235)});let dt=()=>{let[A,D]=[...xt.values()];return Math.hypot(A.x-D.x,A.y-D.y)};Ne.addEventListener("pointerdown",A=>{n||ot()||A.button!==0||(Ne.setPointerCapture(A.pointerId),xt.set(A.pointerId,{x:A.clientX,y:A.clientY,delta:0}),xt.size>1&&xt.forEach(D=>D.delta=10))}),Ne.addEventListener("pointermove",A=>{let D=xt.get(A.pointerId);if(!D||ot())return;let tt=xt.size>1,nt=tt?dt():0,Y=A.clientX-D.x,$=A.clientY-D.y;if(D.delta+=Math.hypot(Y,$),D.x=A.clientX,D.y=A.clientY,tt){nt>1&&z(nt/Math.max(1,dt()));return}R(Y,$,A.pointerType==="mouse"?.004:.005)}),Ne.addEventListener("pointerup",A=>{let D=xt.get(A.pointerId);if(xt.delete(A.pointerId),!(!D||D.delta>5)){if(P)T(A.clientX,A.clientY);else if(A.pointerType==="mouse"&&Ne.requestPointerLock)try{Ne.requestPointerLock()?.catch(()=>Et("\u6309\u4F4F\u6ED1\u9F20\u62D6\u66F3\u5373\u53EF\u74B0\u8996"))}catch{Et("\u6309\u4F4F\u6ED1\u9F20\u62D6\u66F3\u5373\u53EF\u74B0\u8996")}}}),Ne.addEventListener("pointercancel",A=>xt.delete(A.pointerId)),Ne.addEventListener("wheel",A=>{!n&&!Ye.open&&(A.preventDefault(),z(Math.exp(A.deltaY*.001)))},{passive:!1});let _t=Jt("stick");function zt(A){let D=_t.getBoundingClientRect(),tt=D.width*.34;lt.set(A.clientX-D.left-D.width/2,A.clientY-D.top-D.height/2).divideScalar(tt).clampLength(0,1),_t.firstElementChild.style.transform="translate("+lt.x*tt+"px,"+lt.y*tt+"px)"}_t.onpointerdown=A=>{_t.setPointerCapture(A.pointerId),zt(A)},_t.onpointermove=A=>{_t.hasPointerCapture(A.pointerId)&&zt(A)},_t.onlostpointercapture=()=>{lt.set(0,0),_t.firstElementChild.style.transform=""},it();let St=new URLSearchParams(window.location.search).get("view");St==="photo"?v():St==="map"?Pt(!0):St&&yt(St,!1);let Ot=A=>Number(W.has(A)),Gt=performance.now(),Wt=0,Dt=Gt,ne=Gt,Yt=!0,se=!1,J=!1,Ut=new X;function ft(A){Ct&&(ne=A);let D=A-ne<240,tt=J&&D&&!Yt;if(tt!==se&&(i.setPixelRatio(At*(tt?.64:1)),se=tt,Ct=!0),Ct||Yt||D){if(t(s,r,e,P),Ct=!1,Wt++,A-Dt>750&&Wt>=2||!D&&Yt&&Wt>=25){let nt=Math.max(1,Math.round(Wt*1e3/Math.max(1,A-Dt)));Jt("rate").textContent=nt,(!se||nt>42)&&(J=nt<23),Wt=0,Dt=A,Yt=!1}}else Wt=0,Dt=A}function vt(A){let D=Math.min(.09,(A-Gt)/1e3);if(Gt=A,!Ye.open&&!n){let tt=Ot("KeyD")-Ot("KeyA")+lt.x,nt=Ot("KeyW")-Ot("KeyS")-lt.y,Y=Ot("ArrowRight")-Ot("ArrowLeft"),$=Ot("ArrowDown")-Ot("ArrowUp");if((Y||$)&&R(Y,$,D*1.4),Ut.copy(y),P)(tt||nt)&&R(tt,-nt,D);else{let bt=D*(W.has("ShiftLeft")||W.has("ShiftRight")?5.4:2.45)/Math.max(1,Math.hypot(tt,nt));if(b((tt*Math.cos(O)-nt*Math.sin(O))*bt,(-tt*Math.sin(O)-nt*Math.cos(O))*bt),y.y=Pn.damp(y.y,1.65+(d(y.x,y.z)?.132:0),16,D),tt||nt){let Rt=ht(y.x,y.z);Jt("here").textContent!==Rt[0]&&j(...Rt)}}if(!P&&L>0){let bt=y.distanceTo(M),Rt=Math.abs(O-I)+Math.abs(q),mt=Math.min(L,1-Pn.smoothstep(bt,0,8),1-Pn.smoothstep(Rt,.12,1.1));mt!==L&&(q+=(L-mt)*.208,L=mt,Mt())}y.distanceToSquared(Ut)>1e-10&&Mt()}ft(A),requestAnimationFrame(vt)}Ne.addEventListener("webglcontextrestored",()=>{i.shadowMap.needsUpdate=!0,Ct=!0}),t(s,r,e,P),Jt("loading").remove(),Dt=Gt=performance.now(),requestAnimationFrame(vt)}try{U0()}catch(i){Jt("loading").textContent="\u672A\u80FD\u5EFA\u7ACB\u8857\u666F\uFF0C\u8ACB\u91CD\u8F09\u9801\u9762\u3002",console.error(i)}})();
