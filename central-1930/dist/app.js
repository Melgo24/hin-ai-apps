(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ga="170";var nh=0,oc=1,ih=2;var _l=1,Wa=2,Cn=3,Qn=0,Be=1,Rn=2,$n=0,ki=1,ac=2,cc=3,lc=4,sh=5,li=100,rh=101,oh=102,ah=103,ch=104,lh=200,hh=201,uh=202,fh=203,yo=204,Mo=205,dh=206,ph=207,mh=208,gh=209,_h=210,vh=211,xh=212,yh=213,Mh=214,So=0,bo=1,To=2,Wi=3,Eo=4,wo=5,Ao=6,Co=7,vl=0,Sh=1,bh=2,Kn=0,Th=1,Eh=2,wh=3,Ah=4,Ch=5,Rh=6,Ih=7;var xl=300,Xi=301,qi=302,Ro=303,Io=304,Fr=306,Dn=1e3,fi=1001,Po=1002,en=1003,Ph=1004;var Rs=1005;var tn=1006,Vr=1007;var In=1008,yl=1008,Un=1009,Ml=1010,Sl=1011,xs=1012,Xa=1013,Nn=1014,xn=1015,As=1016,qa=1017,Ya=1018,Yi=1020,bl=35902,Tl=1021,El=1022,dn=1023,wl=1024,Al=1025,Vi=1026,Zi=1027,Za=1028,Ja=1029,Cl=1030,$a=1031;var Ka=1033,er=33776,nr=33777,ir=33778,sr=33779,Lo=35840,Do=35841,Uo=35842,No=35843,Fo=36196,Oo=37492,Bo=37496,zo=37808,ko=37809,Vo=37810,Ho=37811,Go=37812,Wo=37813,Xo=37814,qo=37815,Yo=37816,Zo=37817,Jo=37818,$o=37819,Ko=37820,jo=37821,rr=36492,Qo=36494,ta=36495,Rl=36283,ea=36284,na=36285,ia=36286;var or=2300,sa=2301,Hr=2302,hc=2400,uc=2401,fc=2402;var Lh=3200,Dh=3201;var Il=0,Uh=1,Zn="",Oe="srgb",ns="srgb-linear",Or="linear",_e="srgb";var Si=7680;var dc=519,Nh=512,Fh=513,Oh=514,Pl=515,Bh=516,zh=517,kh=518,Vh=519,pc=35044;var mc="300 es",Pn=2e3,ar=2001,ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gc=1234567,ps=Math.PI/180,ys=180/Math.PI;function xi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ne[i&255]+Ne[i>>8&255]+Ne[i>>16&255]+Ne[i>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]).toLowerCase()}function De(i,t,e){return Math.max(t,Math.min(e,i))}function ja(i,t){return(i%t+t)%t}function Hh(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Gh(i,t,e){return i!==t?(e-i)/(t-i):0}function ms(i,t,e){return(1-e)*i+e*t}function Wh(i,t,e,n){return ms(i,t,1-Math.exp(-e*n))}function Xh(i,t=1){return t-Math.abs(ja(i,t*2)-t)}function qh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Yh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Zh(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Jh(i,t){return i+Math.random()*(t-i)}function $h(i){return i*(.5-Math.random())}function Kh(i){i!==void 0&&(gc=i);let t=gc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function jh(i){return i*ps}function Qh(i){return i*ys}function tu(i){return(i&i-1)===0&&i!==0}function eu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function nu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function iu(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),u=o((t+n)/2),d=r((t-n)/2),m=o((t-n)/2),h=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*u,c*d,c*m,a*l);break;case"YZY":i.set(c*m,a*u,c*d,a*l);break;case"ZXZ":i.set(c*d,c*m,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*h,a*l);break;case"YXY":i.set(c*h,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*h,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Oi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ve(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Bn={DEG2RAD:ps,RAD2DEG:ys,generateUUID:xi,clamp:De,euclideanModulo:ja,mapLinear:Hh,inverseLerp:Gh,lerp:ms,damp:Wh,pingpong:Xh,smoothstep:qh,smootherstep:Yh,randInt:Zh,randFloat:Jh,randFloatSpread:$h,seededRandom:Kh,degToRad:jh,radToDeg:Qh,isPowerOfTwo:tu,ceilPowerOfTwo:eu,floorPowerOfTwo:nu,setQuaternionFromProperEuler:iu,normalize:Ve,denormalize:Oi},At=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(De(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},se=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],d=n[7],m=n[2],h=n[5],g=n[8],_=s[0],p=s[3],f=s[6],y=s[1],S=s[4],M=s[7],k=s[2],L=s[5],R=s[8];return r[0]=o*_+a*y+c*k,r[3]=o*p+a*S+c*L,r[6]=o*f+a*M+c*R,r[1]=l*_+u*y+d*k,r[4]=l*p+u*S+d*L,r[7]=l*f+u*M+d*R,r[2]=m*_+h*y+g*k,r[5]=m*p+h*S+g*L,r[8]=m*f+h*M+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],d=u*o-a*l,m=a*c-u*r,h=l*r-o*c,g=e*d+n*m+s*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=d*_,t[1]=(s*l-u*n)*_,t[2]=(a*n-s*o)*_,t[3]=m*_,t[4]=(u*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=h*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Gr.makeScale(t,e)),this}rotate(t){return this.premultiply(Gr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Gr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Gr=new se;function Ll(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function cr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function su(){let i=cr("canvas");return i.style.display="block",i}var _c={};function fs(i){i in _c||(_c[i]=!0,console.warn(i))}function ru(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function ou(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function au(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ue={enabled:!0,workingColorSpace:ns,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===_e&&(i.r=Ln(i.r),i.g=Ln(i.g),i.b=Ln(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===_e&&(i.r=Hi(i.r),i.g=Hi(i.g),i.b=Hi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Zn?Or:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ln(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vc=[.64,.33,.3,.6,.15,.06],xc=[.2126,.7152,.0722],yc=[.3127,.329],Mc=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sc=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ue.define({[ns]:{primaries:vc,whitePoint:yc,transfer:Or,toXYZ:Mc,fromXYZ:Sc,luminanceCoefficients:xc,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:vc,whitePoint:yc,transfer:_e,toXYZ:Mc,fromXYZ:Sc,luminanceCoefficients:xc,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}});var bi,ra=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{bi===void 0&&(bi=cr("canvas")),bi.width=t.width,bi.height=t.height;let n=bi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=bi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=cr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ln(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ln(e[n]/255)*255):e[n]=Ln(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},cu=0,lr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cu++}),this.uuid=xi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wr(s[o].image)):r.push(Wr(s[o]))}else r=Wr(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Wr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ra.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var lu=0,Ye=class i extends ti{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=fi,s=fi,r=tn,o=In,a=dn,c=Un,l=i.DEFAULT_ANISOTROPY,u=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=xi(),this.name="",this.source=new lr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Dn:t.x=t.x-Math.floor(t.x);break;case fi:t.x=t.x<0?0:1;break;case Po:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Dn:t.y=t.y-Math.floor(t.y);break;case fi:t.y=t.y<0?0:1;break;case Po:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=xl;Ye.DEFAULT_ANISOTROPY=1;var we=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],d=c[8],m=c[1],h=c[5],g=c[9],_=c[2],p=c[6],f=c[10];if(Math.abs(u-m)<.01&&Math.abs(d-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+m)<.1&&Math.abs(d+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+h+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,M=(h+1)/2,k=(f+1)/2,L=(u+m)/4,R=(d+_)/4,z=(g+p)/4;return S>M&&S>k?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=L/n,r=R/n):M>k?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=L/s,r=z/s):k<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(k),n=R/r,s=z/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(d-_)*(d-_)+(m-u)*(m-u));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(d-_)/y,this.z=(m-u)/y,this.w=Math.acos((l+h+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oa=class extends ti{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ye(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new lr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends oa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},hr=class extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var aa=class extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ue=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],m=r[o+0],h=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d;return}if(a===1){t[e+0]=m,t[e+1]=h,t[e+2]=g,t[e+3]=_;return}if(d!==_||c!==m||l!==h||u!==g){let p=1-a,f=c*m+l*h+u*g+d*_,y=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){let k=Math.sqrt(S),L=Math.atan2(k,f*y);p=Math.sin(p*L)/k,a=Math.sin(a*L)/k}let M=a*y;if(c=c*p+m*M,l=l*p+h*M,u=u*p+g*M,d=d*p+_*M,p===1-a){let k=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=k,l*=k,u*=k,d*=k}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[o],m=r[o+1],h=r[o+2],g=r[o+3];return t[e]=a*g+u*d+c*h-l*m,t[e+1]=c*g+u*m+l*d-a*h,t[e+2]=l*g+u*h+a*m-c*d,t[e+3]=u*g-a*d-c*m-l*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),d=a(r/2),m=c(n/2),h=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=m*u*d+l*h*g,this._y=l*h*d-m*u*g,this._z=l*u*g+m*h*d,this._w=l*u*d-m*h*g;break;case"YXZ":this._x=m*u*d+l*h*g,this._y=l*h*d-m*u*g,this._z=l*u*g-m*h*d,this._w=l*u*d+m*h*g;break;case"ZXY":this._x=m*u*d-l*h*g,this._y=l*h*d+m*u*g,this._z=l*u*g+m*h*d,this._w=l*u*d-m*h*g;break;case"ZYX":this._x=m*u*d-l*h*g,this._y=l*h*d+m*u*g,this._z=l*u*g-m*h*d,this._w=l*u*d+m*h*g;break;case"YZX":this._x=m*u*d+l*h*g,this._y=l*h*d+m*u*g,this._z=l*u*g-m*h*d,this._w=l*u*d-m*h*g;break;case"XZY":this._x=m*u*d-l*h*g,this._y=l*h*d-m*u*g,this._z=l*u*g+m*h*d,this._w=l*u*d+m*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],d=e[10],m=n+a+d;if(m>0){let h=.5/Math.sqrt(m+1);this._w=.25/h,this._x=(u-c)*h,this._y=(r-l)*h,this._z=(o-s)*h}else if(n>a&&n>d){let h=2*Math.sqrt(1+n-a-d);this._w=(u-c)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+l)/h}else if(a>d){let h=2*Math.sqrt(1+a-n-d);this._w=(r-l)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(c+u)/h}else{let h=2*Math.sqrt(1+d-n-a);this._w=(o-s)/h,this._x=(r+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(De(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let h=1-e;return this._w=h*o+e*this._w,this._x=h*n+e*this._x,this._y=h*s+e*this._y,this._z=h*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-e)*u)/l,m=Math.sin(e*u)/l;return this._w=o*d+this._w*m,this._x=n*d+this._x*m,this._y=s*d+this._y*m,this._z=r*d+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*u,this.y=n+c*u+a*l-r*d,this.z=s+c*d+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xr.copy(this).projectOnVector(t),this.sub(Xr)}reflect(t){return this.sub(Xr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(De(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xr=new H,bc=new Ue,Fn=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ln):ln.fromBufferAttribute(r,o),ln.applyMatrix4(t.matrixWorld),this.expandByPoint(ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Is.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Is.copy(n.boundingBox)),Is.applyMatrix4(t.matrixWorld),this.union(Is)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ln),ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(os),Ps.subVectors(this.max,os),Ti.subVectors(t.a,os),Ei.subVectors(t.b,os),wi.subVectors(t.c,os),Hn.subVectors(Ei,Ti),Gn.subVectors(wi,Ei),ni.subVectors(Ti,wi);let e=[0,-Hn.z,Hn.y,0,-Gn.z,Gn.y,0,-ni.z,ni.y,Hn.z,0,-Hn.x,Gn.z,0,-Gn.x,ni.z,0,-ni.x,-Hn.y,Hn.x,0,-Gn.y,Gn.x,0,-ni.y,ni.x,0];return!qr(e,Ti,Ei,wi,Ps)||(e=[1,0,0,0,1,0,0,0,1],!qr(e,Ti,Ei,wi,Ps))?!1:(Ls.crossVectors(Hn,Gn),e=[Ls.x,Ls.y,Ls.z],qr(e,Ti,Ei,wi,Ps))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},bn=[new H,new H,new H,new H,new H,new H,new H,new H],ln=new H,Is=new Fn,Ti=new H,Ei=new H,wi=new H,Hn=new H,Gn=new H,ni=new H,os=new H,Ps=new H,Ls=new H,ii=new H;function qr(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ii.fromArray(i,r);let a=s.x*Math.abs(ii.x)+s.y*Math.abs(ii.y)+s.z*Math.abs(ii.z),c=t.dot(ii),l=e.dot(ii),u=n.dot(ii);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var hu=new Fn,as=new H,Yr=new H,di=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):hu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;as.subVectors(t,this.center);let e=as.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(as,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(as.copy(t.center).add(Yr)),this.expandByPoint(as.copy(t.center).sub(Yr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Tn=new H,Zr=new H,Ds=new H,Wn=new H,Jr=new H,Us=new H,$r=new H,ur=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Tn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Tn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Tn.copy(this.origin).addScaledVector(this.direction,e),Tn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Zr.copy(t).add(e).multiplyScalar(.5),Ds.copy(e).sub(t).normalize(),Wn.copy(this.origin).sub(Zr);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ds),a=Wn.dot(this.direction),c=-Wn.dot(Ds),l=Wn.lengthSq(),u=Math.abs(1-o*o),d,m,h,g;if(u>0)if(d=o*c-a,m=o*a-c,g=r*u,d>=0)if(m>=-g)if(m<=g){let _=1/u;d*=_,m*=_,h=d*(d+o*m+2*a)+m*(o*d+m+2*c)+l}else m=r,d=Math.max(0,-(o*m+a)),h=-d*d+m*(m+2*c)+l;else m=-r,d=Math.max(0,-(o*m+a)),h=-d*d+m*(m+2*c)+l;else m<=-g?(d=Math.max(0,-(-o*r+a)),m=d>0?-r:Math.min(Math.max(-r,-c),r),h=-d*d+m*(m+2*c)+l):m<=g?(d=0,m=Math.min(Math.max(-r,-c),r),h=m*(m+2*c)+l):(d=Math.max(0,-(o*r+a)),m=d>0?r:Math.min(Math.max(-r,-c),r),h=-d*d+m*(m+2*c)+l);else m=o>0?-r:r,d=Math.max(0,-(o*m+a)),h=-d*d+m*(m+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Zr).addScaledVector(Ds,m),h}intersectSphere(t,e){Tn.subVectors(t.center,this.origin);let n=Tn.dot(this.direction),s=Tn.dot(Tn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,m=this.origin;return l>=0?(n=(t.min.x-m.x)*l,s=(t.max.x-m.x)*l):(n=(t.max.x-m.x)*l,s=(t.min.x-m.x)*l),u>=0?(r=(t.min.y-m.y)*u,o=(t.max.y-m.y)*u):(r=(t.max.y-m.y)*u,o=(t.min.y-m.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-m.z)*d,c=(t.max.z-m.z)*d):(a=(t.max.z-m.z)*d,c=(t.min.z-m.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Tn)!==null}intersectTriangle(t,e,n,s,r){Jr.subVectors(e,t),Us.subVectors(n,t),$r.crossVectors(Jr,Us);let o=this.direction.dot($r),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wn.subVectors(this.origin,t);let c=a*this.direction.dot(Us.crossVectors(Wn,Us));if(c<0)return null;let l=a*this.direction.dot(Jr.cross(Wn));if(l<0||c+l>o)return null;let u=-a*Wn.dot($r);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ge=class i{constructor(t,e,n,s,r,o,a,c,l,u,d,m,h,g,_,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,d,m,h,g,_,p)}set(t,e,n,s,r,o,a,c,l,u,d,m,h,g,_,p){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=u,f[10]=d,f[14]=m,f[3]=h,f[7]=g,f[11]=_,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ai.setFromMatrixColumn(t,0).length(),r=1/Ai.setFromMatrixColumn(t,1).length(),o=1/Ai.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let m=o*u,h=o*d,g=a*u,_=a*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=h+g*l,e[5]=m-_*l,e[9]=-a*c,e[2]=_-m*l,e[6]=g+h*l,e[10]=o*c}else if(t.order==="YXZ"){let m=c*u,h=c*d,g=l*u,_=l*d;e[0]=m+_*a,e[4]=g*a-h,e[8]=o*l,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=h*a-g,e[6]=_+m*a,e[10]=o*c}else if(t.order==="ZXY"){let m=c*u,h=c*d,g=l*u,_=l*d;e[0]=m-_*a,e[4]=-o*d,e[8]=g+h*a,e[1]=h+g*a,e[5]=o*u,e[9]=_-m*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let m=o*u,h=o*d,g=a*u,_=a*d;e[0]=c*u,e[4]=g*l-h,e[8]=m*l+_,e[1]=c*d,e[5]=_*l+m,e[9]=h*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let m=o*c,h=o*l,g=a*c,_=a*l;e[0]=c*u,e[4]=_-m*d,e[8]=g*d+h,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=h*d+g,e[10]=m-_*d}else if(t.order==="XZY"){let m=o*c,h=o*l,g=a*c,_=a*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=m*d+_,e[5]=o*u,e[9]=h*d-g,e[2]=g*d-h,e[6]=a*u,e[10]=_*d+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(uu,t,fu)}lookAt(t,e,n){let s=this.elements;return je.subVectors(t,e),je.lengthSq()===0&&(je.z=1),je.normalize(),Xn.crossVectors(n,je),Xn.lengthSq()===0&&(Math.abs(n.z)===1?je.x+=1e-4:je.z+=1e-4,je.normalize(),Xn.crossVectors(n,je)),Xn.normalize(),Ns.crossVectors(je,Xn),s[0]=Xn.x,s[4]=Ns.x,s[8]=je.x,s[1]=Xn.y,s[5]=Ns.y,s[9]=je.y,s[2]=Xn.z,s[6]=Ns.z,s[10]=je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],d=n[5],m=n[9],h=n[13],g=n[2],_=n[6],p=n[10],f=n[14],y=n[3],S=n[7],M=n[11],k=n[15],L=s[0],R=s[4],z=s[8],w=s[12],b=s[1],D=s[5],G=s[9],et=s[13],at=s[2],$=s[6],U=s[10],W=s[14],O=s[3],it=s[7],tt=s[11],ut=s[15];return r[0]=o*L+a*b+c*at+l*O,r[4]=o*R+a*D+c*$+l*it,r[8]=o*z+a*G+c*U+l*tt,r[12]=o*w+a*et+c*W+l*ut,r[1]=u*L+d*b+m*at+h*O,r[5]=u*R+d*D+m*$+h*it,r[9]=u*z+d*G+m*U+h*tt,r[13]=u*w+d*et+m*W+h*ut,r[2]=g*L+_*b+p*at+f*O,r[6]=g*R+_*D+p*$+f*it,r[10]=g*z+_*G+p*U+f*tt,r[14]=g*w+_*et+p*W+f*ut,r[3]=y*L+S*b+M*at+k*O,r[7]=y*R+S*D+M*$+k*it,r[11]=y*z+S*G+M*U+k*tt,r[15]=y*w+S*et+M*W+k*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],d=t[6],m=t[10],h=t[14],g=t[3],_=t[7],p=t[11],f=t[15];return g*(+r*c*d-s*l*d-r*a*m+n*l*m+s*a*h-n*c*h)+_*(+e*c*h-e*l*m+r*o*m-s*o*h+s*l*u-r*c*u)+p*(+e*l*d-e*a*h-r*o*d+n*o*h+r*a*u-n*l*u)+f*(-s*a*u-e*c*d+e*a*m+s*o*d-n*o*m+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],d=t[9],m=t[10],h=t[11],g=t[12],_=t[13],p=t[14],f=t[15],y=d*p*l-_*m*l+_*c*h-a*p*h-d*c*f+a*m*f,S=g*m*l-u*p*l-g*c*h+o*p*h+u*c*f-o*m*f,M=u*_*l-g*d*l+g*a*h-o*_*h-u*a*f+o*d*f,k=g*d*c-u*_*c-g*a*m+o*_*m+u*a*p-o*d*p,L=e*y+n*S+s*M+r*k;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/L;return t[0]=y*R,t[1]=(_*m*r-d*p*r-_*s*h+n*p*h+d*s*f-n*m*f)*R,t[2]=(a*p*r-_*c*r+_*s*l-n*p*l-a*s*f+n*c*f)*R,t[3]=(d*c*r-a*m*r-d*s*l+n*m*l+a*s*h-n*c*h)*R,t[4]=S*R,t[5]=(u*p*r-g*m*r+g*s*h-e*p*h-u*s*f+e*m*f)*R,t[6]=(g*c*r-o*p*r-g*s*l+e*p*l+o*s*f-e*c*f)*R,t[7]=(o*m*r-u*c*r+u*s*l-e*m*l-o*s*h+e*c*h)*R,t[8]=M*R,t[9]=(g*d*r-u*_*r-g*n*h+e*_*h+u*n*f-e*d*f)*R,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*f+e*a*f)*R,t[11]=(u*a*r-o*d*r-u*n*l+e*d*l+o*n*h-e*a*h)*R,t[12]=k*R,t[13]=(u*_*s-g*d*s+g*n*m-e*_*m-u*n*p+e*d*p)*R,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*p-e*a*p)*R,t[15]=(o*d*s-u*a*s+u*n*c-e*d*c-o*n*m+e*a*m)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,d=a+a,m=r*l,h=r*u,g=r*d,_=o*u,p=o*d,f=a*d,y=c*l,S=c*u,M=c*d,k=n.x,L=n.y,R=n.z;return s[0]=(1-(_+f))*k,s[1]=(h+M)*k,s[2]=(g-S)*k,s[3]=0,s[4]=(h-M)*L,s[5]=(1-(m+f))*L,s[6]=(p+y)*L,s[7]=0,s[8]=(g+S)*R,s[9]=(p-y)*R,s[10]=(1-(m+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ai.set(s[0],s[1],s[2]).length(),o=Ai.set(s[4],s[5],s[6]).length(),a=Ai.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],hn.copy(this);let l=1/r,u=1/o,d=1/a;return hn.elements[0]*=l,hn.elements[1]*=l,hn.elements[2]*=l,hn.elements[4]*=u,hn.elements[5]*=u,hn.elements[6]*=u,hn.elements[8]*=d,hn.elements[9]*=d,hn.elements[10]*=d,e.setFromRotationMatrix(hn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Pn){let c=this.elements,l=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),m=(n+s)/(n-s),h,g;if(a===Pn)h=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ar)h=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Pn){let c=this.elements,l=1/(e-t),u=1/(n-s),d=1/(o-r),m=(e+t)*l,h=(n+s)*u,g,_;if(a===Pn)g=(o+r)*d,_=-2*d;else if(a===ar)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-m,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-h,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ai=new H,hn=new ge,uu=new H(0,0,0),fu=new H(1,1,1),Xn=new H,Ns=new H,je=new H,Tc=new ge,Ec=new Ue,Ze=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],d=s[2],m=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(De(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,l),this._z=0);break;case"YXZ":this._x=Math.asin(-De(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(De(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-De(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(m,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(De(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-De(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Tc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Tc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ec.setFromEuler(this),this.setFromQuaternion(Ec,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ze.DEFAULT_ORDER="XYZ";var Ms=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},du=0,wc=new H,Ci=new Ue,En=new ge,Fs=new H,cs=new H,pu=new H,mu=new Ue,Ac=new H(1,0,0),Cc=new H(0,1,0),Rc=new H(0,0,1),Ic={type:"added"},gu={type:"removed"},Ri={type:"childadded",child:null},Kr={type:"childremoved",child:null},We=class i extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new Ze,n=new Ue,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new se}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ms,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ci.setFromAxisAngle(t,e),this.quaternion.multiply(Ci),this}rotateOnWorldAxis(t,e){return Ci.setFromAxisAngle(t,e),this.quaternion.premultiply(Ci),this}rotateX(t){return this.rotateOnAxis(Ac,t)}rotateY(t){return this.rotateOnAxis(Cc,t)}rotateZ(t){return this.rotateOnAxis(Rc,t)}translateOnAxis(t,e){return wc.copy(t).applyQuaternion(this.quaternion),this.position.add(wc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ac,t)}translateY(t){return this.translateOnAxis(Cc,t)}translateZ(t){return this.translateOnAxis(Rc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fs.copy(t):Fs.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(cs,Fs,this.up):En.lookAt(Fs,cs,this.up),this.quaternion.setFromRotationMatrix(En),s&&(En.extractRotation(s.matrixWorld),Ci.setFromRotationMatrix(En),this.quaternion.premultiply(Ci.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ic),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gu),Kr.child=t,this.dispatchEvent(Kr),Kr.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),En.multiply(t.parent.matrixWorld)),t.applyMatrix4(En),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ic),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,t,pu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,mu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),d=o(t.shapes),m=o(t.skeletons),h=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),m.length>0&&(n.skeletons=m),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};We.DEFAULT_UP=new H(0,1,0);We.DEFAULT_MATRIX_AUTO_UPDATE=!0;We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var un=new H,wn=new H,jr=new H,An=new H,Ii=new H,Pi=new H,Pc=new H,Qr=new H,to=new H,eo=new H,no=new we,io=new we,so=new we,hi=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),un.subVectors(t,e),s.cross(un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){un.subVectors(s,e),wn.subVectors(n,e),jr.subVectors(t,e);let o=un.dot(un),a=un.dot(wn),c=un.dot(jr),l=wn.dot(wn),u=wn.dot(jr),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let m=1/d,h=(l*c-a*u)*m,g=(o*u-a*c)*m;return r.set(1-h-g,g,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,An)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,An.x),c.addScaledVector(o,An.y),c.addScaledVector(a,An.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return no.setScalar(0),io.setScalar(0),so.setScalar(0),no.fromBufferAttribute(t,e),io.fromBufferAttribute(t,n),so.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(no,r.x),o.addScaledVector(io,r.y),o.addScaledVector(so,r.z),o}static isFrontFacing(t,e,n,s){return un.subVectors(n,e),wn.subVectors(t,e),un.cross(wn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return un.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),un.cross(wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ii.subVectors(s,n),Pi.subVectors(r,n),Qr.subVectors(t,n);let c=Ii.dot(Qr),l=Pi.dot(Qr);if(c<=0&&l<=0)return e.copy(n);to.subVectors(t,s);let u=Ii.dot(to),d=Pi.dot(to);if(u>=0&&d<=u)return e.copy(s);let m=c*d-u*l;if(m<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Ii,o);eo.subVectors(t,r);let h=Ii.dot(eo),g=Pi.dot(eo);if(g>=0&&h<=g)return e.copy(r);let _=h*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Pi,a);let p=u*g-h*d;if(p<=0&&d-u>=0&&h-g>=0)return Pc.subVectors(r,s),a=(d-u)/(d-u+(h-g)),e.copy(s).addScaledVector(Pc,a);let f=1/(p+_+m);return o=_*f,a=m*f,e.copy(n).addScaledVector(Ii,o).addScaledVector(Pi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Dl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},Os={h:0,s:0,l:0};function ro(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var re=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=ja(t,1),e=De(e,0,1),n=De(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ro(o,r,t+1/3),this.g=ro(o,r,t),this.b=ro(o,r,t-1/3)}return ue.toWorkingColorSpace(this,s),this}setStyle(t,e=Oe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let n=Dl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ln(t.r),this.g=Ln(t.g),this.b=Ln(t.b),this}copyLinearToSRGB(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return ue.fromWorkingColorSpace(Fe.copy(this),t),Math.round(De(Fe.r*255,0,255))*65536+Math.round(De(Fe.g*255,0,255))*256+Math.round(De(Fe.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.fromWorkingColorSpace(Fe.copy(this),e);let n=Fe.r,s=Fe.g,r=Fe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ue.workingColorSpace){return ue.fromWorkingColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=Oe){ue.fromWorkingColorSpace(Fe.copy(this),t);let e=Fe.r,n=Fe.g,s=Fe.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(qn),this.setHSL(qn.h+t,qn.s+e,qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qn),t.getHSL(Os);let n=ms(qn.h,Os.h,e),s=ms(qn.s,Os.s,e),r=ms(qn.l,Os.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fe=new re;re.NAMES=Dl;var _u=0,pi=class extends ti{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=xi(),this.name="",this.blending=ki,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yo,this.blendDst=Mo,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=Wi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Si,this.stencilZFail=Si,this.stencilZPass=Si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ki&&(n.blending=this.blending),this.side!==Qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==yo&&(n.blendSrc=this.blendSrc),this.blendDst!==Mo&&(n.blendDst=this.blendDst),this.blendEquation!==li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Wi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Si&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Si&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Si&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},On=class extends pi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.combine=vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Re=new H,Bs=new At,nn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=pc,this.updateRanges=[],this.gpuType=xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Bs.fromBufferAttribute(this,e),Bs.applyMatrix3(t),this.setXY(e,Bs.x,Bs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Oi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ve(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Oi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Oi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Oi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Oi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),s=Ve(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),s=Ve(s,this.array),r=Ve(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==pc&&(t.usage=this.usage),t}};var fr=class extends nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var dr=class extends nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var oe=class extends nn{constructor(t,e,n){super(new Float32Array(t),e,n)}},vu=0,rn=new ge,oo=new We,Li=new H,Qe=new Fn,ls=new Fn,Le=new H,Ae=class i extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vu++}),this.uuid=xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ll(t)?dr:fr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return rn.makeRotationFromQuaternion(t),this.applyMatrix4(rn),this}rotateX(t){return rn.makeRotationX(t),this.applyMatrix4(rn),this}rotateY(t){return rn.makeRotationY(t),this.applyMatrix4(rn),this}rotateZ(t){return rn.makeRotationZ(t),this.applyMatrix4(rn),this}translate(t,e,n){return rn.makeTranslation(t,e,n),this.applyMatrix4(rn),this}scale(t,e,n){return rn.makeScale(t,e,n),this.applyMatrix4(rn),this}lookAt(t){return oo.lookAt(t),oo.updateMatrix(),this.applyMatrix4(oo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Li).negate(),this.translate(Li.x,Li.y,Li.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new oe(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,Qe.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ls.setFromBufferAttribute(a),this.morphTargetsRelative?(Le.addVectors(Qe.min,ls.min),Qe.expandByPoint(Le),Le.addVectors(Qe.max,ls.max),Qe.expandByPoint(Le)):(Qe.expandByPoint(ls.min),Qe.expandByPoint(ls.max))}Qe.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Le.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Le));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Le.fromBufferAttribute(a,l),c&&(Li.fromBufferAttribute(t,l),Le.add(Li)),s=Math.max(s,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let z=0;z<n.count;z++)a[z]=new H,c[z]=new H;let l=new H,u=new H,d=new H,m=new At,h=new At,g=new At,_=new H,p=new H;function f(z,w,b){l.fromBufferAttribute(n,z),u.fromBufferAttribute(n,w),d.fromBufferAttribute(n,b),m.fromBufferAttribute(r,z),h.fromBufferAttribute(r,w),g.fromBufferAttribute(r,b),u.sub(l),d.sub(l),h.sub(m),g.sub(m);let D=1/(h.x*g.y-g.x*h.y);isFinite(D)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(d,-h.y).multiplyScalar(D),p.copy(d).multiplyScalar(h.x).addScaledVector(u,-g.x).multiplyScalar(D),a[z].add(_),a[w].add(_),a[b].add(_),c[z].add(p),c[w].add(p),c[b].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let z=0,w=y.length;z<w;++z){let b=y[z],D=b.start,G=b.count;for(let et=D,at=D+G;et<at;et+=3)f(t.getX(et+0),t.getX(et+1),t.getX(et+2))}let S=new H,M=new H,k=new H,L=new H;function R(z){k.fromBufferAttribute(s,z),L.copy(k);let w=a[z];S.copy(w),S.sub(k.multiplyScalar(k.dot(w))).normalize(),M.crossVectors(L,w);let D=M.dot(c[z])<0?-1:1;o.setXYZW(z,S.x,S.y,S.z,D)}for(let z=0,w=y.length;z<w;++z){let b=y[z],D=b.start,G=b.count;for(let et=D,at=D+G;et<at;et+=3)R(t.getX(et+0)),R(t.getX(et+1)),R(t.getX(et+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,h=n.count;m<h;m++)n.setXYZ(m,0,0,0);let s=new H,r=new H,o=new H,a=new H,c=new H,l=new H,u=new H,d=new H;if(t)for(let m=0,h=t.count;m<h;m+=3){let g=t.getX(m+0),_=t.getX(m+1),p=t.getX(m+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let m=0,h=e.count;m<h;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),o.fromBufferAttribute(e,m+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(m+0,u.x,u.y,u.z),n.setXYZ(m+1,u.x,u.y,u.z),n.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,d=a.normalized,m=new l.constructor(c.length*u),h=0,g=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?h=c[_]*a.data.stride+a.offset:h=c[_]*u;for(let f=0;f<u;f++)m[g++]=l[h++]}return new nn(m,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,d=l.length;u<d;u++){let m=l[u],h=t(m,n);c.push(h)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,m=l.length;d<m;d++){let h=l[d];u.push(h.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],d=r[l];for(let m=0,h=d.length;m<h;m++)u.push(d[m].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lc=new ge,si=new ur,zs=new di,Dc=new H,ks=new H,Vs=new H,Hs=new H,ao=new H,Gs=new H,Uc=new H,Ws=new H,be=class extends We{constructor(t=new Ae,e=new On){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Gs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],d=r[c];u!==0&&(ao.fromBufferAttribute(d,t),o?Gs.addScaledVector(ao,u):Gs.addScaledVector(ao.sub(e),u))}e.add(Gs)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zs.copy(n.boundingSphere),zs.applyMatrix4(r),si.copy(t.ray).recast(t.near),!(zs.containsPoint(si.origin)===!1&&(si.intersectSphere(zs,Dc)===null||si.origin.distanceToSquared(Dc)>(t.far-t.near)**2))&&(Lc.copy(r).invert(),si.copy(t.ray).applyMatrix4(Lc),!(n.boundingBox!==null&&si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,si)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,m=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=m.length;g<_;g++){let p=m[g],f=o[p.materialIndex],y=Math.max(p.start,h.start),S=Math.min(a.count,Math.min(p.start+p.count,h.start+h.count));for(let M=y,k=S;M<k;M+=3){let L=a.getX(M),R=a.getX(M+1),z=a.getX(M+2);s=Xs(this,f,t,n,l,u,d,L,R,z),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,h.start),_=Math.min(a.count,h.start+h.count);for(let p=g,f=_;p<f;p+=3){let y=a.getX(p),S=a.getX(p+1),M=a.getX(p+2);s=Xs(this,o,t,n,l,u,d,y,S,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=m.length;g<_;g++){let p=m[g],f=o[p.materialIndex],y=Math.max(p.start,h.start),S=Math.min(c.count,Math.min(p.start+p.count,h.start+h.count));for(let M=y,k=S;M<k;M+=3){let L=M,R=M+1,z=M+2;s=Xs(this,f,t,n,l,u,d,L,R,z),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,h.start),_=Math.min(c.count,h.start+h.count);for(let p=g,f=_;p<f;p+=3){let y=p,S=p+1,M=p+2;s=Xs(this,o,t,n,l,u,d,y,S,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function xu(i,t,e,n,s,r,o,a){let c;if(t.side===Be?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Qn,a),c===null)return null;Ws.copy(a),Ws.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ws);return l<e.near||l>e.far?null:{distance:l,point:Ws.clone(),object:i}}function Xs(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,ks),i.getVertexPosition(c,Vs),i.getVertexPosition(l,Hs);let u=xu(i,t,e,n,ks,Vs,Hs,Uc);if(u){let d=new H;hi.getBarycoord(Uc,ks,Vs,Hs,d),s&&(u.uv=hi.getInterpolatedAttribute(s,a,c,l,d,new At)),r&&(u.uv1=hi.getInterpolatedAttribute(r,a,c,l,d,new At)),o&&(u.normal=hi.getInterpolatedAttribute(o,a,c,l,d,new H),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let m={a,b:c,c:l,normal:new H,materialIndex:0};hi.getNormal(ks,Vs,Hs,m.normal),u.face=m,u.barycoord=d}return u}var mi=class i extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],d=[],m=0,h=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(u,3)),this.setAttribute("uv",new oe(d,2));function g(_,p,f,y,S,M,k,L,R,z,w){let b=M/R,D=k/z,G=M/2,et=k/2,at=L/2,$=R+1,U=z+1,W=0,O=0,it=new H;for(let tt=0;tt<U;tt++){let ut=tt*D-et;for(let ct=0;ct<$;ct++){let Ct=ct*b-G;it[_]=Ct*y,it[p]=ut*S,it[f]=at,l.push(it.x,it.y,it.z),it[_]=0,it[p]=0,it[f]=L>0?1:-1,u.push(it.x,it.y,it.z),d.push(ct/R),d.push(1-tt/z),W+=1}}for(let tt=0;tt<z;tt++)for(let ut=0;ut<R;ut++){let ct=m+ut+$*tt,Ct=m+ut+$*(tt+1),ht=m+(ut+1)+$*(tt+1),yt=m+(ut+1)+$*tt;c.push(ct,Ct,yt),c.push(Ct,ht,yt),O+=6}a.addGroup(h,O,w),h+=O,m+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ji(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function He(i){let t={};for(let e=0;e<i.length;e++){let n=Ji(i[e]);for(let s in n)t[s]=n[s]}return t}function yu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ul(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var Mu={clone:Ji,merge:He},Su=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Je=class extends pi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Su,this.fragmentShader=bu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ji(t.uniforms),this.uniformsGroups=yu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},pr=class extends We{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Pn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yn=new H,Nc=new At,Fc=new At,Ge=class extends pr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ys*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ps*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ys*2*Math.atan(Math.tan(ps*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z),Yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z)}getViewSize(t,e){return this.getViewBounds(t,Nc,Fc),e.subVectors(Fc,Nc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ps*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Di=-90,Ui=1,ca=class extends We{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ge(Di,Ui,t,e);s.layers=this.layers,this.add(s);let r=new Ge(Di,Ui,t,e);r.layers=this.layers,this.add(r);let o=new Ge(Di,Ui,t,e);o.layers=this.layers,this.add(o);let a=new Ge(Di,Ui,t,e);a.layers=this.layers,this.add(a);let c=new Ge(Di,Ui,t,e);c.layers=this.layers,this.add(c);let l=new Ge(Di,Ui,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,d=t.getRenderTarget(),m=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(d,m,h),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},mr=class extends Ye{constructor(t,e,n,s,r,o,a,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:Xi,super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},la=class extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new mr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:tn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mi(5,5,5),r=new Je({name:"CubemapFromEquirect",uniforms:Ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Be,blending:$n});r.uniforms.tEquirect.value=e;let o=new be(s,r),a=e.minFilter;return e.minFilter===In&&(e.minFilter=tn),new ca(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},co=new H,Tu=new H,Eu=new se,fn=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=co.subVectors(n,e).cross(Tu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(co),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Eu.getNormalMatrix(t),s=this.coplanarPoint(co).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ri=new di,qs=new H,Ss=class{constructor(t=new fn,e=new fn,n=new fn,s=new fn,r=new fn,o=new fn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],d=s[6],m=s[7],h=s[8],g=s[9],_=s[10],p=s[11],f=s[12],y=s[13],S=s[14],M=s[15];if(n[0].setComponents(c-r,m-l,p-h,M-f).normalize(),n[1].setComponents(c+r,m+l,p+h,M+f).normalize(),n[2].setComponents(c+o,m+u,p+g,M+y).normalize(),n[3].setComponents(c-o,m-u,p-g,M-y).normalize(),n[4].setComponents(c-a,m-d,p-_,M-S).normalize(),e===Pn)n[5].setComponents(c+a,m+d,p+_,M+S).normalize();else if(e===ar)n[5].setComponents(a,d,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ri)}intersectsSprite(t){return ri.center.set(0,0,0),ri.radius=.7071067811865476,ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(ri)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(qs.x=s.normal.x>0?t.max.x:t.min.x,qs.y=s.normal.y>0?t.max.y:t.min.y,qs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(qs)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Nl(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function wu(i){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,d=l.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,l,u),a.onUploadCallback();let h;if(l instanceof Float32Array)h=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=i.SHORT;else if(l instanceof Uint32Array)h=i.UNSIGNED_INT;else if(l instanceof Int32Array)h=i.INT;else if(l instanceof Int8Array)h=i.BYTE;else if(l instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:m,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let u=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,u);else{d.sort((h,g)=>h.start-g.start);let m=0;for(let h=1;h<d.length;h++){let g=d[m],_=d[h];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++m,d[m]=_)}d.length=m+1;for(let h=0,g=d.length;h<g;h++){let _=d[h];i.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var yn=class i extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,d=t/a,m=e/c,h=[],g=[],_=[],p=[];for(let f=0;f<u;f++){let y=f*m-o;for(let S=0;S<l;S++){let M=S*d-r;g.push(M,-y,0),_.push(0,0,1),p.push(S/a),p.push(1-f/c)}}for(let f=0;f<c;f++)for(let y=0;y<a;y++){let S=y+l*f,M=y+l*(f+1),k=y+1+l*(f+1),L=y+1+l*f;h.push(S,M,L),h.push(M,k,L)}this.setIndex(h),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Au=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cu=`#ifdef USE_ALPHAHASH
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
#endif`,Ru=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Iu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Du=`#ifdef USE_AOMAP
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
#endif`,Uu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nu=`#ifdef USE_BATCHING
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
#endif`,Fu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ou=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ku=`#ifdef USE_IRIDESCENCE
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
#endif`,Vu=`#ifdef USE_BUMPMAP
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
#endif`,Hu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ju=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$u=`#define PI 3.141592653589793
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
} // validated`,Ku=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ju=`vec3 transformedNormal = objectNormal;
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
#endif`,Qu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ef=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sf="gl_FragColor = linearToOutputTexel( gl_FragColor );",rf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,of=`#ifdef USE_ENVMAP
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
#endif`,af=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cf=`#ifdef USE_ENVMAP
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
#endif`,lf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hf=`#ifdef USE_ENVMAP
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
#endif`,uf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ff=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,df=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mf=`#ifdef USE_GRADIENTMAP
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
}`,gf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_f=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xf=`uniform bool receiveShadow;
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
#endif`,yf=`#ifdef USE_ENVMAP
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
#endif`,Mf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ef=`PhysicalMaterial material;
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
#endif`,wf=`struct PhysicalMaterial {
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
}`,Af=`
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
#endif`,Cf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,If=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Df=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Uf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ff=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Of=`#if defined( USE_POINTS_UV )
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
#endif`,Bf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gf=`#ifdef USE_MORPHTARGETS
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
#endif`,Wf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$f=`#ifdef USE_NORMALMAP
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
#endif`,Kf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,td=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ed=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,id=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,od=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ad=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ld=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ud=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fd=`float getShadowMask() {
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
}`,dd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pd=`#ifdef USE_SKINNING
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
#endif`,md=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gd=`#ifdef USE_SKINNING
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
#endif`,_d=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Md=`#ifdef USE_TRANSMISSION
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
#endif`,Sd=`#ifdef USE_TRANSMISSION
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
#endif`,bd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Td=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ed=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ad=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cd=`uniform sampler2D t2D;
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
}`,Rd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Id=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Pd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ld=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dd=`#include <common>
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
}`,Ud=`#if DEPTH_PACKING == 3200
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
}`,Nd=`#define DISTANCE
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
}`,Fd=`#define DISTANCE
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
}`,Od=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zd=`uniform float scale;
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
}`,kd=`uniform vec3 diffuse;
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
}`,Vd=`#include <common>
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
}`,Hd=`uniform vec3 diffuse;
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
}`,Gd=`#define LAMBERT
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
}`,Wd=`#define LAMBERT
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
}`,Xd=`#define MATCAP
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
}`,qd=`#define MATCAP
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
}`,Yd=`#define NORMAL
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
}`,Zd=`#define NORMAL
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
}`,Jd=`#define PHONG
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
}`,$d=`#define PHONG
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
}`,Kd=`#define STANDARD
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
}`,jd=`#define STANDARD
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
}`,Qd=`#define TOON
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
}`,tp=`#define TOON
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
}`,ep=`uniform float size;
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
}`,np=`uniform vec3 diffuse;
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
}`,ip=`#include <common>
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
}`,sp=`uniform vec3 color;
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
}`,rp=`uniform float rotation;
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
}`,op=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:Au,alphahash_pars_fragment:Cu,alphamap_fragment:Ru,alphamap_pars_fragment:Iu,alphatest_fragment:Pu,alphatest_pars_fragment:Lu,aomap_fragment:Du,aomap_pars_fragment:Uu,batching_pars_vertex:Nu,batching_vertex:Fu,begin_vertex:Ou,beginnormal_vertex:Bu,bsdfs:zu,iridescence_fragment:ku,bumpmap_pars_fragment:Vu,clipping_planes_fragment:Hu,clipping_planes_pars_fragment:Gu,clipping_planes_pars_vertex:Wu,clipping_planes_vertex:Xu,color_fragment:qu,color_pars_fragment:Yu,color_pars_vertex:Zu,color_vertex:Ju,common:$u,cube_uv_reflection_fragment:Ku,defaultnormal_vertex:ju,displacementmap_pars_vertex:Qu,displacementmap_vertex:tf,emissivemap_fragment:ef,emissivemap_pars_fragment:nf,colorspace_fragment:sf,colorspace_pars_fragment:rf,envmap_fragment:of,envmap_common_pars_fragment:af,envmap_pars_fragment:cf,envmap_pars_vertex:lf,envmap_physical_pars_fragment:yf,envmap_vertex:hf,fog_vertex:uf,fog_pars_vertex:ff,fog_fragment:df,fog_pars_fragment:pf,gradientmap_pars_fragment:mf,lightmap_pars_fragment:gf,lights_lambert_fragment:_f,lights_lambert_pars_fragment:vf,lights_pars_begin:xf,lights_toon_fragment:Mf,lights_toon_pars_fragment:Sf,lights_phong_fragment:bf,lights_phong_pars_fragment:Tf,lights_physical_fragment:Ef,lights_physical_pars_fragment:wf,lights_fragment_begin:Af,lights_fragment_maps:Cf,lights_fragment_end:Rf,logdepthbuf_fragment:If,logdepthbuf_pars_fragment:Pf,logdepthbuf_pars_vertex:Lf,logdepthbuf_vertex:Df,map_fragment:Uf,map_pars_fragment:Nf,map_particle_fragment:Ff,map_particle_pars_fragment:Of,metalnessmap_fragment:Bf,metalnessmap_pars_fragment:zf,morphinstance_vertex:kf,morphcolor_vertex:Vf,morphnormal_vertex:Hf,morphtarget_pars_vertex:Gf,morphtarget_vertex:Wf,normal_fragment_begin:Xf,normal_fragment_maps:qf,normal_pars_fragment:Yf,normal_pars_vertex:Zf,normal_vertex:Jf,normalmap_pars_fragment:$f,clearcoat_normal_fragment_begin:Kf,clearcoat_normal_fragment_maps:jf,clearcoat_pars_fragment:Qf,iridescence_pars_fragment:td,opaque_fragment:ed,packing:nd,premultiplied_alpha_fragment:id,project_vertex:sd,dithering_fragment:rd,dithering_pars_fragment:od,roughnessmap_fragment:ad,roughnessmap_pars_fragment:cd,shadowmap_pars_fragment:ld,shadowmap_pars_vertex:hd,shadowmap_vertex:ud,shadowmask_pars_fragment:fd,skinbase_vertex:dd,skinning_pars_vertex:pd,skinning_vertex:md,skinnormal_vertex:gd,specularmap_fragment:_d,specularmap_pars_fragment:vd,tonemapping_fragment:xd,tonemapping_pars_fragment:yd,transmission_fragment:Md,transmission_pars_fragment:Sd,uv_pars_fragment:bd,uv_pars_vertex:Td,uv_vertex:Ed,worldpos_vertex:wd,background_vert:Ad,background_frag:Cd,backgroundCube_vert:Rd,backgroundCube_frag:Id,cube_vert:Pd,cube_frag:Ld,depth_vert:Dd,depth_frag:Ud,distanceRGBA_vert:Nd,distanceRGBA_frag:Fd,equirect_vert:Od,equirect_frag:Bd,linedashed_vert:zd,linedashed_frag:kd,meshbasic_vert:Vd,meshbasic_frag:Hd,meshlambert_vert:Gd,meshlambert_frag:Wd,meshmatcap_vert:Xd,meshmatcap_frag:qd,meshnormal_vert:Yd,meshnormal_frag:Zd,meshphong_vert:Jd,meshphong_frag:$d,meshphysical_vert:Kd,meshphysical_frag:jd,meshtoon_vert:Qd,meshtoon_frag:tp,points_vert:ep,points_frag:np,shadow_vert:ip,shadow_frag:sp,sprite_vert:rp,sprite_frag:op},kt={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},vn={basic:{uniforms:He([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:He([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new re(0)}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:He([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:He([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:He([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new re(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:He([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:He([kt.points,kt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:He([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:He([kt.common,kt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:He([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:He([kt.sprite,kt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distanceRGBA:{uniforms:He([kt.common,kt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distanceRGBA_vert,fragmentShader:ae.distanceRGBA_frag},shadow:{uniforms:He([kt.lights,kt.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};vn.physical={uniforms:He([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var Ys={r:0,b:0,g:0},oi=new Ze,ap=new ge;function cp(i,t,e,n,s,r,o){let a=new re(0),c=r===!0?0:1,l,u,d=null,m=0,h=null;function g(y){let S=y.isScene===!0?y.background:null;return S&&S.isTexture&&(S=(y.backgroundBlurriness>0?e:t).get(S)),S}function _(y){let S=!1,M=g(y);M===null?f(a,c):M&&M.isColor&&(f(M,1),S=!0);let k=i.xr.getEnvironmentBlendMode();k==="additive"?n.buffers.color.setClear(0,0,0,1,o):k==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(y,S){let M=g(S);M&&(M.isCubeTexture||M.mapping===Fr)?(u===void 0&&(u=new be(new mi(1,1,1),new Je({name:"BackgroundCubeMaterial",uniforms:Ji(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(k,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),oi.copy(S.backgroundRotation),oi.x*=-1,oi.y*=-1,oi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ap.makeRotationFromEuler(oi)),u.material.toneMapped=ue.getTransfer(M.colorSpace)!==_e,(d!==M||m!==M.version||h!==i.toneMapping)&&(u.material.needsUpdate=!0,d=M,m=M.version,h=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new be(new yn(2,2),new Je({name:"BackgroundMaterial",uniforms:Ji(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ue.getTransfer(M.colorSpace)!==_e,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||m!==M.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,d=M,m=M.version,h=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function f(y,S){y.getRGB(Ys,Ul(i)),n.buffers.color.setClear(Ys.r,Ys.g,Ys.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(y,S=1){a.set(y),c=S,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,f(a,c)},render:_,addToRenderList:p}}function lp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,o=!1;function a(b,D,G,et,at){let $=!1,U=d(et,G,D);r!==U&&(r=U,l(r.object)),$=h(b,et,G,at),$&&g(b,et,G,at),at!==null&&t.update(at,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,M(b,D,G,et),at!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(at).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function d(b,D,G){let et=G.wireframe===!0,at=n[b.id];at===void 0&&(at={},n[b.id]=at);let $=at[D.id];$===void 0&&($={},at[D.id]=$);let U=$[et];return U===void 0&&(U=m(c()),$[et]=U),U}function m(b){let D=[],G=[],et=[];for(let at=0;at<e;at++)D[at]=0,G[at]=0,et[at]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:G,attributeDivisors:et,object:b,attributes:{},index:null}}function h(b,D,G,et){let at=r.attributes,$=D.attributes,U=0,W=G.getAttributes();for(let O in W)if(W[O].location>=0){let tt=at[O],ut=$[O];if(ut===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(ut=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(ut=b.instanceColor)),tt===void 0||tt.attribute!==ut||ut&&tt.data!==ut.data)return!0;U++}return r.attributesNum!==U||r.index!==et}function g(b,D,G,et){let at={},$=D.attributes,U=0,W=G.getAttributes();for(let O in W)if(W[O].location>=0){let tt=$[O];tt===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(tt=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(tt=b.instanceColor));let ut={};ut.attribute=tt,tt&&tt.data&&(ut.data=tt.data),at[O]=ut,U++}r.attributes=at,r.attributesNum=U,r.index=et}function _(){let b=r.newAttributes;for(let D=0,G=b.length;D<G;D++)b[D]=0}function p(b){f(b,0)}function f(b,D){let G=r.newAttributes,et=r.enabledAttributes,at=r.attributeDivisors;G[b]=1,et[b]===0&&(i.enableVertexAttribArray(b),et[b]=1),at[b]!==D&&(i.vertexAttribDivisor(b,D),at[b]=D)}function y(){let b=r.newAttributes,D=r.enabledAttributes;for(let G=0,et=D.length;G<et;G++)D[G]!==b[G]&&(i.disableVertexAttribArray(G),D[G]=0)}function S(b,D,G,et,at,$,U){U===!0?i.vertexAttribIPointer(b,D,G,at,$):i.vertexAttribPointer(b,D,G,et,at,$)}function M(b,D,G,et){_();let at=et.attributes,$=G.getAttributes(),U=D.defaultAttributeValues;for(let W in $){let O=$[W];if(O.location>=0){let it=at[W];if(it===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(it=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(it=b.instanceColor)),it!==void 0){let tt=it.normalized,ut=it.itemSize,ct=t.get(it);if(ct===void 0)continue;let Ct=ct.buffer,ht=ct.type,yt=ct.bytesPerElement,It=ht===i.INT||ht===i.UNSIGNED_INT||it.gpuType===Xa;if(it.isInterleavedBufferAttribute){let dt=it.data,Tt=dt.stride,Et=it.offset;if(dt.isInstancedInterleavedBuffer){for(let wt=0;wt<O.locationSize;wt++)f(O.location+wt,dt.meshPerAttribute);b.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let wt=0;wt<O.locationSize;wt++)p(O.location+wt);i.bindBuffer(i.ARRAY_BUFFER,Ct);for(let wt=0;wt<O.locationSize;wt++)S(O.location+wt,ut/O.locationSize,ht,tt,Tt*yt,(Et+ut/O.locationSize*wt)*yt,It)}else{if(it.isInstancedBufferAttribute){for(let dt=0;dt<O.locationSize;dt++)f(O.location+dt,it.meshPerAttribute);b.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let dt=0;dt<O.locationSize;dt++)p(O.location+dt);i.bindBuffer(i.ARRAY_BUFFER,Ct);for(let dt=0;dt<O.locationSize;dt++)S(O.location+dt,ut/O.locationSize,ht,tt,ut*yt,ut/O.locationSize*dt*yt,It)}}else if(U!==void 0){let tt=U[W];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(O.location,tt);break;case 3:i.vertexAttrib3fv(O.location,tt);break;case 4:i.vertexAttrib4fv(O.location,tt);break;default:i.vertexAttrib1fv(O.location,tt)}}}}y()}function k(){z();for(let b in n){let D=n[b];for(let G in D){let et=D[G];for(let at in et)u(et[at].object),delete et[at];delete D[G]}delete n[b]}}function L(b){if(n[b.id]===void 0)return;let D=n[b.id];for(let G in D){let et=D[G];for(let at in et)u(et[at].object),delete et[at];delete D[G]}delete n[b.id]}function R(b){for(let D in n){let G=n[D];if(G[b.id]===void 0)continue;let et=G[b.id];for(let at in et)u(et[at].object),delete et[at];delete G[b.id]}}function z(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:z,resetDefaultState:w,dispose:k,releaseStatesOfGeometry:L,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function hp(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,d){d!==0&&(i.drawArraysInstanced(n,l,u,d),e.update(u,n,d))}function a(l,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let h=0;for(let g=0;g<d;g++)h+=u[g];e.update(h,n,1)}function c(l,u,d,m){if(d===0)return;let h=t.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<l.length;g++)o(l[g],u[g],m[g]);else{h.multiDrawArraysInstancedWEBGL(n,l,0,u,0,m,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_]*m[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function up(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==dn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let z=R===As&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Un&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==xn&&!z)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=e.logarithmicDepthBuffer===!0,m=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),k=g>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:m,maxTextures:h,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:k,maxSamples:L}}function fp(i){let t=this,e=null,n=0,s=!1,r=!1,o=new fn,a=new se,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,m){let h=d.length!==0||m||n!==0||s;return s=m,n=d.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,m){e=u(d,m,0)},this.setState=function(d,m,h){let g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,f=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?u(null):l();else{let y=r?0:n,S=y*4,M=f.clippingState||null;c.value=M,M=u(g,m,S,h);for(let k=0;k!==S;++k)M[k]=e[k];f.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,m,h,g){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=c.value,g!==!0||p===null){let f=h+_*4,y=m.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<f)&&(p=new Float32Array(f));for(let S=0,M=h;S!==_;++S,M+=4)o.copy(d[S]).applyMatrix4(y,a),o.normal.toArray(p,M),p[M+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function dp(i){let t=new WeakMap;function e(o,a){return a===Ro?o.mapping=Xi:a===Io&&(o.mapping=qi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ro||a===Io)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new la(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var $i=class extends pr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Bi=4,Oc=[.125,.215,.35,.446,.526,.582],ui=20,lo=new $i,Bc=new re,ho=null,uo=0,fo=0,po=!1,ci=(1+Math.sqrt(5))/2,Ni=1/ci,zc=[new H(-ci,Ni,0),new H(ci,Ni,0),new H(-Ni,0,ci),new H(Ni,0,ci),new H(0,ci,-Ni),new H(0,ci,Ni),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],gr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ho=this._renderer.getRenderTarget(),uo=this._renderer.getActiveCubeFace(),fo=this._renderer.getActiveMipmapLevel(),po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ho,uo,fo),this._renderer.xr.enabled=po,t.scissorTest=!1,Zs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Xi||t.mapping===qi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ho=this._renderer.getRenderTarget(),uo=this._renderer.getActiveCubeFace(),fo=this._renderer.getActiveMipmapLevel(),po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:tn,minFilter:tn,generateMipmaps:!1,type:As,format:dn,colorSpace:ns,depthBuffer:!1},s=kc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=pp(r)),this._blurMaterial=mp(r,t,e)}return s}_compileMaterial(t){let e=new be(this._lodPlanes[0],t);this._renderer.compile(e,lo)}_sceneToCubeUV(t,e,n,s){let a=new Ge(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,m=u.toneMapping;u.getClearColor(Bc),u.toneMapping=Kn,u.autoClear=!1;let h=new On({name:"PMREM.Background",side:Be,depthWrite:!1,depthTest:!1}),g=new be(new mi,h),_=!1,p=t.background;p?p.isColor&&(h.color.copy(p),t.background=null,_=!0):(h.color.copy(Bc),_=!0);for(let f=0;f<6;f++){let y=f%3;y===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):y===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));let S=this._cubeSize;Zs(s,y*S,f>2?S:0,S,S),u.setRenderTarget(s),_&&u.render(g,a),u.render(t,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=m,u.autoClear=d,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Xi||t.mapping===qi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vc());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new be(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Zs(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,lo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=zc[(s-r-1)%zc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new be(this._lodPlanes[s],l),m=l.uniforms,h=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*ui-1),_=r/g,p=isFinite(r)?1+Math.floor(u*_):ui;p>ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ui}`);let f=[],y=0;for(let R=0;R<ui;++R){let z=R/_,w=Math.exp(-z*z/2);f.push(w),R===0?y+=w:R<p&&(y+=2*w)}for(let R=0;R<f.length;R++)f[R]=f[R]/y;m.envMap.value=t.texture,m.samples.value=p,m.weights.value=f,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:S}=this;m.dTheta.value=g,m.mipInt.value=S-n;let M=this._sizeLods[s],k=3*M*(s>S-Bi?s-S+Bi:0),L=4*(this._cubeSize-M);Zs(e,k,L,3*M,2*M),c.setRenderTarget(e),c.render(d,lo)}};function pp(i){let t=[],e=[],n=[],s=i,r=i-Bi+1+Oc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Bi?c=Oc[o-i+Bi-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,d=1+l,m=[u,u,d,u,d,d,u,u,d,d,u,d],h=6,g=6,_=3,p=2,f=1,y=new Float32Array(_*g*h),S=new Float32Array(p*g*h),M=new Float32Array(f*g*h);for(let L=0;L<h;L++){let R=L%3*2/3-1,z=L>2?0:-1,w=[R,z,0,R+2/3,z,0,R+2/3,z+1,0,R,z,0,R+2/3,z+1,0,R,z+1,0];y.set(w,_*g*L),S.set(m,p*g*L);let b=[L,L,L,L,L,L];M.set(b,f*g*L)}let k=new Ae;k.setAttribute("position",new nn(y,_)),k.setAttribute("uv",new nn(S,p)),k.setAttribute("faceIndex",new nn(M,f)),t.push(k),s>Bi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function kc(i,t,e){let n=new pn(i,t,e);return n.texture.mapping=Fr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zs(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function mp(i,t,e){let n=new Float32Array(ui),s=new H(0,1,0);return new Je({name:"SphericalGaussianBlur",defines:{n:ui,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qa(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Vc(){return new Je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qa(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Hc(){return new Je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Qa(){return`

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
	`}function gp(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ro||c===Io,u=c===Xi||c===qi;if(l||u){let d=t.get(a),m=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return e===null&&(e=new gr(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let h=a.image;return l&&h&&h.height>0||u&&h&&s(h)?(e===null&&(e=new gr(i)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function _p(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&fs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function vp(i,t,e,n){let s={},r=new WeakMap;function o(d){let m=d.target;m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);for(let g in m.morphAttributes){let _=m.morphAttributes[g];for(let p=0,f=_.length;p<f;p++)t.remove(_[p])}m.removeEventListener("dispose",o),delete s[m.id];let h=r.get(m);h&&(t.remove(h),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function a(d,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,e.memory.geometries++),m}function c(d){let m=d.attributes;for(let g in m)t.update(m[g],i.ARRAY_BUFFER);let h=d.morphAttributes;for(let g in h){let _=h[g];for(let p=0,f=_.length;p<f;p++)t.update(_[p],i.ARRAY_BUFFER)}}function l(d){let m=[],h=d.index,g=d.attributes.position,_=0;if(h!==null){let y=h.array;_=h.version;for(let S=0,M=y.length;S<M;S+=3){let k=y[S+0],L=y[S+1],R=y[S+2];m.push(k,L,L,R,R,k)}}else if(g!==void 0){let y=g.array;_=g.version;for(let S=0,M=y.length/3-1;S<M;S+=3){let k=S+0,L=S+1,R=S+2;m.push(k,L,L,R,R,k)}}else return;let p=new(Ll(m)?dr:fr)(m,1);p.version=_;let f=r.get(d);f&&t.remove(f),r.set(d,p)}function u(d){let m=r.get(d);if(m){let h=d.index;h!==null&&m.version<h.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function xp(i,t,e){let n;function s(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function c(m,h){i.drawElements(n,h,r,m*o),e.update(h,n,1)}function l(m,h,g){g!==0&&(i.drawElementsInstanced(n,h,r,m*o,g),e.update(h,n,g))}function u(m,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,m,0,g);let p=0;for(let f=0;f<g;f++)p+=h[f];e.update(p,n,1)}function d(m,h,g,_){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<m.length;f++)l(m[f]/o,h[f],_[f]);else{p.multiDrawElementsInstancedWEBGL(n,h,0,r,m,0,_,0,g);let f=0;for(let y=0;y<g;y++)f+=h[y]*_[y];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function yp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Mp(i,t,e){let n=new WeakMap,s=new we;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,m=n.get(a);if(m===void 0||m.count!==d){let w=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",w)};m!==void 0&&m.texture.dispose();let h=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],S=0;h===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let M=a.attributes.position.count*S,k=1;M>t.maxTextureSize&&(k=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let L=new Float32Array(M*k*4*d),R=new hr(L,M,k,d);R.type=xn,R.needsUpdate=!0;let z=S*4;for(let b=0;b<d;b++){let D=p[b],G=f[b],et=y[b],at=M*k*4*b;for(let $=0;$<D.count;$++){let U=$*z;h===!0&&(s.fromBufferAttribute(D,$),L[at+U+0]=s.x,L[at+U+1]=s.y,L[at+U+2]=s.z,L[at+U+3]=0),g===!0&&(s.fromBufferAttribute(G,$),L[at+U+4]=s.x,L[at+U+5]=s.y,L[at+U+6]=s.z,L[at+U+7]=0),_===!0&&(s.fromBufferAttribute(et,$),L[at+U+8]=s.x,L[at+U+9]=s.y,L[at+U+10]=s.z,L[at+U+11]=et.itemSize===4?s.w:1)}}m={count:d,texture:R,size:new At(M,k)},n.set(a,m),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let h=0;for(let _=0;_<l.length;_++)h+=l[_];let g=a.morphTargetsRelative?1:1-h;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function Sp(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,d=t.get(c,u);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let m=c.skeleton;s.get(m)!==l&&(m.update(),s.set(m,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Ki=class extends Ye{constructor(t,e,n,s,r,o,a,c,l,u=Vi){if(u!==Vi&&u!==Zi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Vi&&(n=Nn),n===void 0&&u===Zi&&(n=Yi),super(null,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:en,this.minFilter=c!==void 0?c:en,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Fl=new Ye,Gc=new Ki(1,1),Ol=new hr,Bl=new aa,zl=new mr,Wc=[],Xc=[],qc=new Float32Array(16),Yc=new Float32Array(9),Zc=new Float32Array(4);function is(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Wc[s];if(r===void 0&&(r=new Float32Array(s),Wc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ie(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Br(i,t){let e=Xc[t];e===void 0&&(e=new Int32Array(t),Xc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function bp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Tp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2fv(this.addr,t),Pe(e,t)}}function Ep(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;i.uniform3fv(this.addr,t),Pe(e,t)}}function wp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4fv(this.addr,t),Pe(e,t)}}function Ap(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;Zc.set(n),i.uniformMatrix2fv(this.addr,!1,Zc),Pe(e,n)}}function Cp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;Yc.set(n),i.uniformMatrix3fv(this.addr,!1,Yc),Pe(e,n)}}function Rp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;qc.set(n),i.uniformMatrix4fv(this.addr,!1,qc),Pe(e,n)}}function Ip(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Pp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2iv(this.addr,t),Pe(e,t)}}function Lp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3iv(this.addr,t),Pe(e,t)}}function Dp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4iv(this.addr,t),Pe(e,t)}}function Up(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Np(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2uiv(this.addr,t),Pe(e,t)}}function Fp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3uiv(this.addr,t),Pe(e,t)}}function Op(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4uiv(this.addr,t),Pe(e,t)}}function Bp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Gc.compareFunction=Pl,r=Gc):r=Fl,e.setTexture2D(t||r,s)}function zp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Bl,s)}function kp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||zl,s)}function Vp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ol,s)}function Hp(i){switch(i){case 5126:return bp;case 35664:return Tp;case 35665:return Ep;case 35666:return wp;case 35674:return Ap;case 35675:return Cp;case 35676:return Rp;case 5124:case 35670:return Ip;case 35667:case 35671:return Pp;case 35668:case 35672:return Lp;case 35669:case 35673:return Dp;case 5125:return Up;case 36294:return Np;case 36295:return Fp;case 36296:return Op;case 35678:case 36198:case 36298:case 36306:case 35682:return Bp;case 35679:case 36299:case 36307:return zp;case 35680:case 36300:case 36308:case 36293:return kp;case 36289:case 36303:case 36311:case 36292:return Vp}}function Gp(i,t){i.uniform1fv(this.addr,t)}function Wp(i,t){let e=is(t,this.size,2);i.uniform2fv(this.addr,e)}function Xp(i,t){let e=is(t,this.size,3);i.uniform3fv(this.addr,e)}function qp(i,t){let e=is(t,this.size,4);i.uniform4fv(this.addr,e)}function Yp(i,t){let e=is(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Zp(i,t){let e=is(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Jp(i,t){let e=is(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function $p(i,t){i.uniform1iv(this.addr,t)}function Kp(i,t){i.uniform2iv(this.addr,t)}function jp(i,t){i.uniform3iv(this.addr,t)}function Qp(i,t){i.uniform4iv(this.addr,t)}function tm(i,t){i.uniform1uiv(this.addr,t)}function em(i,t){i.uniform2uiv(this.addr,t)}function nm(i,t){i.uniform3uiv(this.addr,t)}function im(i,t){i.uniform4uiv(this.addr,t)}function sm(i,t,e){let n=this.cache,s=t.length,r=Br(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Fl,r[o])}function rm(i,t,e){let n=this.cache,s=t.length,r=Br(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Bl,r[o])}function om(i,t,e){let n=this.cache,s=t.length,r=Br(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||zl,r[o])}function am(i,t,e){let n=this.cache,s=t.length,r=Br(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ol,r[o])}function cm(i){switch(i){case 5126:return Gp;case 35664:return Wp;case 35665:return Xp;case 35666:return qp;case 35674:return Yp;case 35675:return Zp;case 35676:return Jp;case 5124:case 35670:return $p;case 35667:case 35671:return Kp;case 35668:case 35672:return jp;case 35669:case 35673:return Qp;case 5125:return tm;case 36294:return em;case 36295:return nm;case 36296:return im;case 35678:case 36198:case 36298:case 36306:case 35682:return sm;case 35679:case 36299:case 36307:return rm;case 35680:case 36300:case 36308:case 36293:return om;case 36289:case 36303:case 36311:case 36292:return am}}var ha=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Hp(e.type)}},ua=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cm(e.type)}},fa=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},mo=/(\w+)(\])?(\[|\.)?/g;function Jc(i,t){i.seq.push(t),i.map[t.id]=t}function lm(i,t,e){let n=i.name,s=n.length;for(mo.lastIndex=0;;){let r=mo.exec(n),o=mo.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Jc(e,l===void 0?new ha(a,i,t):new ua(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new fa(a),Jc(e,d)),e=d}}}var Gi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);lm(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function $c(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var hm=37297,um=0;function fm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Kc=new se;function dm(i){ue._getMatrix(Kc,ue.workingColorSpace,i);let t=`mat3( ${Kc.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case Or:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function jc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+fm(i.getShaderSource(t),o)}else return s}function pm(i,t){let e=dm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function mm(i,t){let e;switch(t){case Th:e="Linear";break;case Eh:e="Reinhard";break;case wh:e="Cineon";break;case Ah:e="ACESFilmic";break;case Rh:e="AgX";break;case Ih:e="Neutral";break;case Ch:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Js=new H;function gm(){ue.getLuminanceCoefficients(Js);let i=Js.x.toFixed(4),t=Js.y.toFixed(4),e=Js.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _m(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ds).join(`
`)}function vm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function xm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ds(i){return i!==""}function Qc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function tl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ym=/^[ \t]*#include +<([\w\d./]+)>/gm;function da(i){return i.replace(ym,Sm)}var Mm=new Map;function Sm(i,t){let e=ae[t];if(e===void 0){let n=Mm.get(t);if(n!==void 0)e=ae[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return da(e)}var bm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function el(i){return i.replace(bm,Tm)}function Tm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Em(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_l?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Wa?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Cn&&(t="SHADOWMAP_TYPE_VSM"),t}function wm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Xi:case qi:t="ENVMAP_TYPE_CUBE";break;case Fr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Am(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case qi:t="ENVMAP_MODE_REFRACTION";break}return t}function Cm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case vl:t="ENVMAP_BLENDING_MULTIPLY";break;case Sh:t="ENVMAP_BLENDING_MIX";break;case bh:t="ENVMAP_BLENDING_ADD";break}return t}function Rm(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Im(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Em(e),l=wm(e),u=Am(e),d=Cm(e),m=Rm(e),h=_m(e),g=vm(r),_=s.createProgram(),p,f,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ds).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ds).join(`
`),f.length>0&&(f+=`
`)):(p=[nl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ds).join(`
`),f=[nl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Kn?"#define TONE_MAPPING":"",e.toneMapping!==Kn?ae.tonemapping_pars_fragment:"",e.toneMapping!==Kn?mm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,pm("linearToOutputTexel",e.outputColorSpace),gm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ds).join(`
`)),o=da(o),o=Qc(o,e),o=tl(o,e),a=da(a),a=Qc(a,e),a=tl(a,e),o=el(o),a=el(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",e.glslVersion===mc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let S=y+p+o,M=y+f+a,k=$c(s,s.VERTEX_SHADER,S),L=$c(s,s.FRAGMENT_SHADER,M);s.attachShader(_,k),s.attachShader(_,L),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(D){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(_).trim(),et=s.getShaderInfoLog(k).trim(),at=s.getShaderInfoLog(L).trim(),$=!0,U=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,k,L);else{let W=jc(s,k,"vertex"),O=jc(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+G+`
`+W+`
`+O)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(et===""||at==="")&&(U=!1);U&&(D.diagnostics={runnable:$,programLog:G,vertexShader:{log:et,prefix:p},fragmentShader:{log:at,prefix:f}})}s.deleteShader(k),s.deleteShader(L),z=new Gi(s,_),w=xm(s,_)}let z;this.getUniforms=function(){return z===void 0&&R(this),z};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,hm)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=um++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=k,this.fragmentShader=L,this}var Pm=0,pa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ma(t),e.set(t,n)),n}},ma=class{constructor(t){this.id=Pm++,this.code=t,this.usedTimes=0}};function Lm(i,t,e,n,s,r,o){let a=new Ms,c=new pa,l=new Set,u=[],d=s.logarithmicDepthBuffer,m=s.vertexTextures,h=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return l.add(w),w===0?"uv":`uv${w}`}function p(w,b,D,G,et){let at=G.fog,$=et.geometry,U=w.isMeshStandardMaterial?G.environment:null,W=(w.isMeshStandardMaterial?e:t).get(w.envMap||U),O=W&&W.mapping===Fr?W.image.height:null,it=g[w.type];w.precision!==null&&(h=s.getMaxPrecision(w.precision),h!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",h,"instead."));let tt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ut=tt!==void 0?tt.length:0,ct=0;$.morphAttributes.position!==void 0&&(ct=1),$.morphAttributes.normal!==void 0&&(ct=2),$.morphAttributes.color!==void 0&&(ct=3);let Ct,ht,yt,It;if(it){let le=vn[it];Ct=le.vertexShader,ht=le.fragmentShader}else Ct=w.vertexShader,ht=w.fragmentShader,c.update(w),yt=c.getVertexShaderID(w),It=c.getFragmentShaderID(w);let dt=i.getRenderTarget(),Tt=i.state.buffers.depth.getReversed(),Et=et.isInstancedMesh===!0,wt=et.isBatchedMesh===!0,V=!!w.map,N=!!w.matcap,j=!!W,T=!!w.aoMap,Z=!!w.lightMap,K=!!w.bumpMap,C=!!w.normalMap,A=!!w.displacementMap,F=!!w.emissiveMap,B=!!w.metalnessMap,x=!!w.roughnessMap,v=w.anisotropy>0,I=w.clearcoat>0,Y=w.dispersion>0,ot=w.iridescence>0,Q=w.sheen>0,Dt=w.transmission>0,st=v&&!!w.anisotropyMap,vt=I&&!!w.clearcoatMap,Ot=I&&!!w.clearcoatNormalMap,St=I&&!!w.clearcoatRoughnessMap,Nt=ot&&!!w.iridescenceMap,Wt=ot&&!!w.iridescenceThicknessMap,Kt=Q&&!!w.sheenColorMap,Xt=Q&&!!w.sheenRoughnessMap,ne=!!w.specularMap,Qt=!!w.specularColorMap,ce=!!w.specularIntensityMap,X=Dt&&!!w.transmissionMap,Bt=Dt&&!!w.thicknessMap,mt=!!w.gradientMap,Mt=!!w.alphaMap,Vt=w.alphaTest>0,Ft=!!w.alphaHash,jt=!!w.extensions,de=Kn;w.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(de=i.toneMapping);let Me={shaderID:it,shaderType:w.type,shaderName:w.name,vertexShader:Ct,fragmentShader:ht,defines:w.defines,customVertexShaderID:yt,customFragmentShaderID:It,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:h,batching:wt,batchingColor:wt&&et._colorsTexture!==null,instancing:Et,instancingColor:Et&&et.instanceColor!==null,instancingMorph:Et&&et.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:dt===null?i.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:ns,alphaToCoverage:!!w.alphaToCoverage,map:V,matcap:N,envMap:j,envMapMode:j&&W.mapping,envMapCubeUVHeight:O,aoMap:T,lightMap:Z,bumpMap:K,normalMap:C,displacementMap:m&&A,emissiveMap:F,normalMapObjectSpace:C&&w.normalMapType===Uh,normalMapTangentSpace:C&&w.normalMapType===Il,metalnessMap:B,roughnessMap:x,anisotropy:v,anisotropyMap:st,clearcoat:I,clearcoatMap:vt,clearcoatNormalMap:Ot,clearcoatRoughnessMap:St,dispersion:Y,iridescence:ot,iridescenceMap:Nt,iridescenceThicknessMap:Wt,sheen:Q,sheenColorMap:Kt,sheenRoughnessMap:Xt,specularMap:ne,specularColorMap:Qt,specularIntensityMap:ce,transmission:Dt,transmissionMap:X,thicknessMap:Bt,gradientMap:mt,opaque:w.transparent===!1&&w.blending===ki&&w.alphaToCoverage===!1,alphaMap:Mt,alphaTest:Vt,alphaHash:Ft,combine:w.combine,mapUv:V&&_(w.map.channel),aoMapUv:T&&_(w.aoMap.channel),lightMapUv:Z&&_(w.lightMap.channel),bumpMapUv:K&&_(w.bumpMap.channel),normalMapUv:C&&_(w.normalMap.channel),displacementMapUv:A&&_(w.displacementMap.channel),emissiveMapUv:F&&_(w.emissiveMap.channel),metalnessMapUv:B&&_(w.metalnessMap.channel),roughnessMapUv:x&&_(w.roughnessMap.channel),anisotropyMapUv:st&&_(w.anisotropyMap.channel),clearcoatMapUv:vt&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:Ot&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Wt&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:Kt&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&_(w.sheenRoughnessMap.channel),specularMapUv:ne&&_(w.specularMap.channel),specularColorMapUv:Qt&&_(w.specularColorMap.channel),specularIntensityMapUv:ce&&_(w.specularIntensityMap.channel),transmissionMapUv:X&&_(w.transmissionMap.channel),thicknessMapUv:Bt&&_(w.thicknessMap.channel),alphaMapUv:Mt&&_(w.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(C||v),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:et.isPoints===!0&&!!$.attributes.uv&&(V||Mt),fog:!!at,useFog:w.fog===!0,fogExp2:!!at&&at.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Tt,skinning:et.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:ct,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:V&&w.map.isVideoTexture===!0&&ue.getTransfer(w.map.colorSpace)===_e,decodeVideoTextureEmissive:F&&w.emissiveMap.isVideoTexture===!0&&ue.getTransfer(w.emissiveMap.colorSpace)===_e,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Rn,flipSided:w.side===Be,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:jt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&w.extensions.multiDraw===!0||wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function f(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let D in w.defines)b.push(D),b.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(y(b,w),S(b,w),b.push(i.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function y(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function S(w,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),w.push(a.mask)}function M(w){let b=g[w.type],D;if(b){let G=vn[b];D=Mu.clone(G.uniforms)}else D=w.uniforms;return D}function k(w,b){let D;for(let G=0,et=u.length;G<et;G++){let at=u[G];if(at.cacheKey===b){D=at,++D.usedTimes;break}}return D===void 0&&(D=new Im(i,b,w,r),u.push(D)),D}function L(w){if(--w.usedTimes===0){let b=u.indexOf(w);u[b]=u[u.length-1],u.pop(),w.destroy()}}function R(w){c.remove(w)}function z(){c.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:M,acquireProgram:k,releaseProgram:L,releaseShaderCache:R,programs:u,dispose:z}}function Dm(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Um(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function il(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function sl(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,m,h,g,_,p){let f=i[t];return f===void 0?(f={id:d.id,object:d,geometry:m,material:h,groupOrder:g,renderOrder:d.renderOrder,z:_,group:p},i[t]=f):(f.id=d.id,f.object=d,f.geometry=m,f.material=h,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=_,f.group=p),t++,f}function a(d,m,h,g,_,p){let f=o(d,m,h,g,_,p);h.transmission>0?n.push(f):h.transparent===!0?s.push(f):e.push(f)}function c(d,m,h,g,_,p){let f=o(d,m,h,g,_,p);h.transmission>0?n.unshift(f):h.transparent===!0?s.unshift(f):e.unshift(f)}function l(d,m){e.length>1&&e.sort(d||Um),n.length>1&&n.sort(m||il),s.length>1&&s.sort(m||il)}function u(){for(let d=t,m=i.length;d<m;d++){let h=i[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function Nm(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new sl,i.set(n,[o])):s>=r.length?(o=new sl,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Fm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new re};break;case"SpotLight":e={position:new H,direction:new H,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function Om(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Bm=0;function zm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function km(i){let t=new Fm,e=Om(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new H);let s=new H,r=new ge,o=new ge;function a(l){let u=0,d=0,m=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let h=0,g=0,_=0,p=0,f=0,y=0,S=0,M=0,k=0,L=0,R=0;l.sort(zm);for(let w=0,b=l.length;w<b;w++){let D=l[w],G=D.color,et=D.intensity,at=D.distance,$=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=G.r*et,d+=G.g*et,m+=G.b*et;else if(D.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(D.sh.coefficients[U],et);R++}else if(D.isDirectionalLight){let U=t.get(D);if(U.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,O=e.get(D);O.shadowIntensity=W.intensity,O.shadowBias=W.bias,O.shadowNormalBias=W.normalBias,O.shadowRadius=W.radius,O.shadowMapSize=W.mapSize,n.directionalShadow[h]=O,n.directionalShadowMap[h]=$,n.directionalShadowMatrix[h]=D.shadow.matrix,y++}n.directional[h]=U,h++}else if(D.isSpotLight){let U=t.get(D);U.position.setFromMatrixPosition(D.matrixWorld),U.color.copy(G).multiplyScalar(et),U.distance=at,U.coneCos=Math.cos(D.angle),U.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),U.decay=D.decay,n.spot[_]=U;let W=D.shadow;if(D.map&&(n.spotLightMap[k]=D.map,k++,W.updateMatrices(D),D.castShadow&&L++),n.spotLightMatrix[_]=W.matrix,D.castShadow){let O=e.get(D);O.shadowIntensity=W.intensity,O.shadowBias=W.bias,O.shadowNormalBias=W.normalBias,O.shadowRadius=W.radius,O.shadowMapSize=W.mapSize,n.spotShadow[_]=O,n.spotShadowMap[_]=$,M++}_++}else if(D.isRectAreaLight){let U=t.get(D);U.color.copy(G).multiplyScalar(et),U.halfWidth.set(D.width*.5,0,0),U.halfHeight.set(0,D.height*.5,0),n.rectArea[p]=U,p++}else if(D.isPointLight){let U=t.get(D);if(U.color.copy(D.color).multiplyScalar(D.intensity),U.distance=D.distance,U.decay=D.decay,D.castShadow){let W=D.shadow,O=e.get(D);O.shadowIntensity=W.intensity,O.shadowBias=W.bias,O.shadowNormalBias=W.normalBias,O.shadowRadius=W.radius,O.shadowMapSize=W.mapSize,O.shadowCameraNear=W.camera.near,O.shadowCameraFar=W.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=D.shadow.matrix,S++}n.point[g]=U,g++}else if(D.isHemisphereLight){let U=t.get(D);U.skyColor.copy(D.color).multiplyScalar(et),U.groundColor.copy(D.groundColor).multiplyScalar(et),n.hemi[f]=U,f++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=m;let z=n.hash;(z.directionalLength!==h||z.pointLength!==g||z.spotLength!==_||z.rectAreaLength!==p||z.hemiLength!==f||z.numDirectionalShadows!==y||z.numPointShadows!==S||z.numSpotShadows!==M||z.numSpotMaps!==k||z.numLightProbes!==R)&&(n.directional.length=h,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=M+k-L,n.spotLightMap.length=k,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=R,z.directionalLength=h,z.pointLength=g,z.spotLength=_,z.rectAreaLength=p,z.hemiLength=f,z.numDirectionalShadows=y,z.numPointShadows=S,z.numSpotShadows=M,z.numSpotMaps=k,z.numLightProbes=R,n.version=Bm++)}function c(l,u){let d=0,m=0,h=0,g=0,_=0,p=u.matrixWorldInverse;for(let f=0,y=l.length;f<y;f++){let S=l[f];if(S.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),d++}else if(S.isSpotLight){let M=n.spot[h];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),h++}else if(S.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),o.identity(),r.copy(S.matrixWorld),r.premultiply(p),o.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let M=n.point[m];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),m++}else if(S.isHemisphereLight){let M=n.hemi[_];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(p),_++}}}return{setup:a,setupView:c,state:n}}function rl(i){let t=new km(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Vm(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new rl(i),t.set(s,[a])):r>=o.length?(a=new rl(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var ga=class extends pi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Lh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},_a=class extends pi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Hm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gm=`uniform sampler2D shadow_pass;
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
}`;function Wm(i,t,e){let n=new Ss,s=new At,r=new At,o=new we,a=new ga({depthPacking:Dh}),c=new _a,l={},u=e.maxTextureSize,d={[Qn]:Be,[Be]:Qn,[Rn]:Rn},m=new Je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:Hm,fragmentShader:Gm}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let g=new Ae;g.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new be(g,m),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_l;let f=this.type;this.render=function(L,R,z){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||L.length===0)return;let w=i.getRenderTarget(),b=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),G=i.state;G.setBlending($n),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let et=f!==Cn&&this.type===Cn,at=f===Cn&&this.type!==Cn;for(let $=0,U=L.length;$<U;$++){let W=L[$],O=W.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let it=O.getFrameExtents();if(s.multiply(it),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/it.x),s.x=r.x*it.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/it.y),s.y=r.y*it.y,O.mapSize.y=r.y)),O.map===null||et===!0||at===!0){let ut=this.type!==Cn?{minFilter:en,magFilter:en}:{};O.map!==null&&O.map.dispose(),O.map=new pn(s.x,s.y,ut),O.map.texture.name=W.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let tt=O.getViewportCount();for(let ut=0;ut<tt;ut++){let ct=O.getViewport(ut);o.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),G.viewport(o),O.updateMatrices(W,ut),n=O.getFrustum(),M(R,z,O.camera,W,this.type)}O.isPointLightShadow!==!0&&this.type===Cn&&y(O,z),O.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(w,b,D)};function y(L,R){let z=t.update(_);m.defines.VSM_SAMPLES!==L.blurSamples&&(m.defines.VSM_SAMPLES=L.blurSamples,h.defines.VSM_SAMPLES=L.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new pn(s.x,s.y)),m.uniforms.shadow_pass.value=L.map.texture,m.uniforms.resolution.value=L.mapSize,m.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(R,null,z,m,_,null),h.uniforms.shadow_pass.value=L.mapPass.texture,h.uniforms.resolution.value=L.mapSize,h.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(R,null,z,h,_,null)}function S(L,R,z,w){let b=null,D=z.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(D!==void 0)b=D;else if(b=z.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let G=b.uuid,et=R.uuid,at=l[G];at===void 0&&(at={},l[G]=at);let $=at[et];$===void 0&&($=b.clone(),at[et]=$,R.addEventListener("dispose",k)),b=$}if(b.visible=R.visible,b.wireframe=R.wireframe,w===Cn?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:d[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,z.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let G=i.properties.get(b);G.light=z}return b}function M(L,R,z,w,b){if(L.visible===!1)return;if(L.layers.test(R.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&b===Cn)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,L.matrixWorld);let et=t.update(L),at=L.material;if(Array.isArray(at)){let $=et.groups;for(let U=0,W=$.length;U<W;U++){let O=$[U],it=at[O.materialIndex];if(it&&it.visible){let tt=S(L,it,w,b);L.onBeforeShadow(i,L,R,z,et,tt,O),i.renderBufferDirect(z,null,et,tt,L,O),L.onAfterShadow(i,L,R,z,et,tt,O)}}}else if(at.visible){let $=S(L,at,w,b);L.onBeforeShadow(i,L,R,z,et,$,null),i.renderBufferDirect(z,null,et,$,L,null),L.onAfterShadow(i,L,R,z,et,$,null)}}let G=L.children;for(let et=0,at=G.length;et<at;et++)M(G[et],R,z,w,b)}function k(L){L.target.removeEventListener("dispose",k);for(let z in l){let w=l[z],b=L.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}var Xm={[So]:bo,[To]:Ao,[Eo]:Co,[Wi]:wo,[bo]:So,[Ao]:To,[Co]:Eo,[wo]:Wi};function qm(i,t){function e(){let X=!1,Bt=new we,mt=null,Mt=new we(0,0,0,0);return{setMask:function(Vt){mt!==Vt&&!X&&(i.colorMask(Vt,Vt,Vt,Vt),mt=Vt)},setLocked:function(Vt){X=Vt},setClear:function(Vt,Ft,jt,de,Me){Me===!0&&(Vt*=de,Ft*=de,jt*=de),Bt.set(Vt,Ft,jt,de),Mt.equals(Bt)===!1&&(i.clearColor(Vt,Ft,jt,de),Mt.copy(Bt))},reset:function(){X=!1,mt=null,Mt.set(-1,0,0,0)}}}function n(){let X=!1,Bt=!1,mt=null,Mt=null,Vt=null;return{setReversed:function(Ft){if(Bt!==Ft){let jt=t.get("EXT_clip_control");Bt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT);let de=Vt;Vt=null,this.setClear(de)}Bt=Ft},getReversed:function(){return Bt},setTest:function(Ft){Ft?dt(i.DEPTH_TEST):Tt(i.DEPTH_TEST)},setMask:function(Ft){mt!==Ft&&!X&&(i.depthMask(Ft),mt=Ft)},setFunc:function(Ft){if(Bt&&(Ft=Xm[Ft]),Mt!==Ft){switch(Ft){case So:i.depthFunc(i.NEVER);break;case bo:i.depthFunc(i.ALWAYS);break;case To:i.depthFunc(i.LESS);break;case Wi:i.depthFunc(i.LEQUAL);break;case Eo:i.depthFunc(i.EQUAL);break;case wo:i.depthFunc(i.GEQUAL);break;case Ao:i.depthFunc(i.GREATER);break;case Co:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=Ft}},setLocked:function(Ft){X=Ft},setClear:function(Ft){Vt!==Ft&&(Bt&&(Ft=1-Ft),i.clearDepth(Ft),Vt=Ft)},reset:function(){X=!1,mt=null,Mt=null,Vt=null,Bt=!1}}}function s(){let X=!1,Bt=null,mt=null,Mt=null,Vt=null,Ft=null,jt=null,de=null,Me=null;return{setTest:function(le){X||(le?dt(i.STENCIL_TEST):Tt(i.STENCIL_TEST))},setMask:function(le){Bt!==le&&!X&&(i.stencilMask(le),Bt=le)},setFunc:function(le,Ee,_t){(mt!==le||Mt!==Ee||Vt!==_t)&&(i.stencilFunc(le,Ee,_t),mt=le,Mt=Ee,Vt=_t)},setOp:function(le,Ee,_t){(Ft!==le||jt!==Ee||de!==_t)&&(i.stencilOp(le,Ee,_t),Ft=le,jt=Ee,de=_t)},setLocked:function(le){X=le},setClear:function(le){Me!==le&&(i.clearStencil(le),Me=le)},reset:function(){X=!1,Bt=null,mt=null,Mt=null,Vt=null,Ft=null,jt=null,de=null,Me=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},d={},m=new WeakMap,h=[],g=null,_=!1,p=null,f=null,y=null,S=null,M=null,k=null,L=null,R=new re(0,0,0),z=0,w=!1,b=null,D=null,G=null,et=null,at=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,W=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(O)[1]),U=W>=1):O.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),U=W>=2);let it=null,tt={},ut=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),Ct=new we().fromArray(ut),ht=new we().fromArray(ct);function yt(X,Bt,mt,Mt){let Vt=new Uint8Array(4),Ft=i.createTexture();i.bindTexture(X,Ft),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let jt=0;jt<mt;jt++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(Bt,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,Vt):i.texImage2D(Bt+jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Vt);return Ft}let It={};It[i.TEXTURE_2D]=yt(i.TEXTURE_2D,i.TEXTURE_2D,1),It[i.TEXTURE_CUBE_MAP]=yt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[i.TEXTURE_2D_ARRAY]=yt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),It[i.TEXTURE_3D]=yt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),dt(i.DEPTH_TEST),o.setFunc(Wi),K(!1),C(oc),dt(i.CULL_FACE),T($n);function dt(X){u[X]!==!0&&(i.enable(X),u[X]=!0)}function Tt(X){u[X]!==!1&&(i.disable(X),u[X]=!1)}function Et(X,Bt){return d[X]!==Bt?(i.bindFramebuffer(X,Bt),d[X]=Bt,X===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Bt),X===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Bt),!0):!1}function wt(X,Bt){let mt=h,Mt=!1;if(X){mt=m.get(Bt),mt===void 0&&(mt=[],m.set(Bt,mt));let Vt=X.textures;if(mt.length!==Vt.length||mt[0]!==i.COLOR_ATTACHMENT0){for(let Ft=0,jt=Vt.length;Ft<jt;Ft++)mt[Ft]=i.COLOR_ATTACHMENT0+Ft;mt.length=Vt.length,Mt=!0}}else mt[0]!==i.BACK&&(mt[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(mt)}function V(X){return g!==X?(i.useProgram(X),g=X,!0):!1}let N={[li]:i.FUNC_ADD,[rh]:i.FUNC_SUBTRACT,[oh]:i.FUNC_REVERSE_SUBTRACT};N[ah]=i.MIN,N[ch]=i.MAX;let j={[lh]:i.ZERO,[hh]:i.ONE,[uh]:i.SRC_COLOR,[yo]:i.SRC_ALPHA,[_h]:i.SRC_ALPHA_SATURATE,[mh]:i.DST_COLOR,[dh]:i.DST_ALPHA,[fh]:i.ONE_MINUS_SRC_COLOR,[Mo]:i.ONE_MINUS_SRC_ALPHA,[gh]:i.ONE_MINUS_DST_COLOR,[ph]:i.ONE_MINUS_DST_ALPHA,[vh]:i.CONSTANT_COLOR,[xh]:i.ONE_MINUS_CONSTANT_COLOR,[yh]:i.CONSTANT_ALPHA,[Mh]:i.ONE_MINUS_CONSTANT_ALPHA};function T(X,Bt,mt,Mt,Vt,Ft,jt,de,Me,le){if(X===$n){_===!0&&(Tt(i.BLEND),_=!1);return}if(_===!1&&(dt(i.BLEND),_=!0),X!==sh){if(X!==p||le!==w){if((f!==li||M!==li)&&(i.blendEquation(i.FUNC_ADD),f=li,M=li),le)switch(X){case ki:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ac:i.blendFunc(i.ONE,i.ONE);break;case cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ac:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}y=null,S=null,k=null,L=null,R.set(0,0,0),z=0,p=X,w=le}return}Vt=Vt||Bt,Ft=Ft||mt,jt=jt||Mt,(Bt!==f||Vt!==M)&&(i.blendEquationSeparate(N[Bt],N[Vt]),f=Bt,M=Vt),(mt!==y||Mt!==S||Ft!==k||jt!==L)&&(i.blendFuncSeparate(j[mt],j[Mt],j[Ft],j[jt]),y=mt,S=Mt,k=Ft,L=jt),(de.equals(R)===!1||Me!==z)&&(i.blendColor(de.r,de.g,de.b,Me),R.copy(de),z=Me),p=X,w=!1}function Z(X,Bt){X.side===Rn?Tt(i.CULL_FACE):dt(i.CULL_FACE);let mt=X.side===Be;Bt&&(mt=!mt),K(mt),X.blending===ki&&X.transparent===!1?T($n):T(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let Mt=X.stencilWrite;a.setTest(Mt),Mt&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),F(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):Tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function K(X){b!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),b=X)}function C(X){X!==nh?(dt(i.CULL_FACE),X!==D&&(X===oc?i.cullFace(i.BACK):X===ih?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Tt(i.CULL_FACE),D=X}function A(X){X!==G&&(U&&i.lineWidth(X),G=X)}function F(X,Bt,mt){X?(dt(i.POLYGON_OFFSET_FILL),(et!==Bt||at!==mt)&&(i.polygonOffset(Bt,mt),et=Bt,at=mt)):Tt(i.POLYGON_OFFSET_FILL)}function B(X){X?dt(i.SCISSOR_TEST):Tt(i.SCISSOR_TEST)}function x(X){X===void 0&&(X=i.TEXTURE0+$-1),it!==X&&(i.activeTexture(X),it=X)}function v(X,Bt,mt){mt===void 0&&(it===null?mt=i.TEXTURE0+$-1:mt=it);let Mt=tt[mt];Mt===void 0&&(Mt={type:void 0,texture:void 0},tt[mt]=Mt),(Mt.type!==X||Mt.texture!==Bt)&&(it!==mt&&(i.activeTexture(mt),it=mt),i.bindTexture(X,Bt||It[X]),Mt.type=X,Mt.texture=Bt)}function I(){let X=tt[it];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function Y(){try{i.compressedTexImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ot(){try{i.compressedTexImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Dt(){try{i.texSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function st(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function vt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ot(){try{i.texStorage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function St(){try{i.texStorage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Nt(){try{i.texImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Wt(){try{i.texImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Kt(X){Ct.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),Ct.copy(X))}function Xt(X){ht.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),ht.copy(X))}function ne(X,Bt){let mt=l.get(Bt);mt===void 0&&(mt=new WeakMap,l.set(Bt,mt));let Mt=mt.get(X);Mt===void 0&&(Mt=i.getUniformBlockIndex(Bt,X.name),mt.set(X,Mt))}function Qt(X,Bt){let Mt=l.get(Bt).get(X);c.get(Bt)!==Mt&&(i.uniformBlockBinding(Bt,Mt,X.__bindingPointIndex),c.set(Bt,Mt))}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},it=null,tt={},d={},m=new WeakMap,h=[],g=null,_=!1,p=null,f=null,y=null,S=null,M=null,k=null,L=null,R=new re(0,0,0),z=0,w=!1,b=null,D=null,G=null,et=null,at=null,Ct.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:dt,disable:Tt,bindFramebuffer:Et,drawBuffers:wt,useProgram:V,setBlending:T,setMaterial:Z,setFlipSided:K,setCullFace:C,setLineWidth:A,setPolygonOffset:F,setScissorTest:B,activeTexture:x,bindTexture:v,unbindTexture:I,compressedTexImage2D:Y,compressedTexImage3D:ot,texImage2D:Nt,texImage3D:Wt,updateUBOMapping:ne,uniformBlockBinding:Qt,texStorage2D:Ot,texStorage3D:St,texSubImage2D:Q,texSubImage3D:Dt,compressedTexSubImage2D:st,compressedTexSubImage3D:vt,scissor:Kt,viewport:Xt,reset:ce}}function ol(i,t,e,n){let s=Ym(n);switch(e){case Tl:return i*t;case wl:return i*t;case Al:return i*t*2;case Za:return i*t/s.components*s.byteLength;case Ja:return i*t/s.components*s.byteLength;case Cl:return i*t*2/s.components*s.byteLength;case $a:return i*t*2/s.components*s.byteLength;case El:return i*t*3/s.components*s.byteLength;case dn:return i*t*4/s.components*s.byteLength;case Ka:return i*t*4/s.components*s.byteLength;case er:case nr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ir:case sr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Do:case No:return Math.max(i,16)*Math.max(t,8)/4;case Lo:case Uo:return Math.max(i,8)*Math.max(t,8)/2;case Fo:case Oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ko:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Vo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ho:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Go:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Wo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Xo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case qo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Jo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case $o:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ko:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case jo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case rr:case Qo:case ta:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Rl:case ea:return Math.ceil(i/4)*Math.ceil(t/4)*8;case na:case ia:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ym(i){switch(i){case Un:case Ml:return{byteLength:1,components:1};case xs:case Sl:case As:return{byteLength:2,components:1};case qa:case Ya:return{byteLength:2,components:4};case Nn:case Xa:case xn:return{byteLength:4,components:1};case bl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Zm(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new At,u=new WeakMap,d,m=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(x,v){return h?new OffscreenCanvas(x,v):cr("canvas")}function _(x,v,I){let Y=1,ot=B(x);if((ot.width>I||ot.height>I)&&(Y=I/Math.max(ot.width,ot.height)),Y<1)if(typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&x instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&x instanceof ImageBitmap||typeof VideoFrame<"u"&&x instanceof VideoFrame){let Q=Math.floor(Y*ot.width),Dt=Math.floor(Y*ot.height);d===void 0&&(d=g(Q,Dt));let st=v?g(Q,Dt):d;return st.width=Q,st.height=Dt,st.getContext("2d").drawImage(x,0,0,Q,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+Q+"x"+Dt+")."),st}else return"data"in x&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),x;return x}function p(x){return x.generateMipmaps}function f(x){i.generateMipmap(x)}function y(x){return x.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:x.isWebGL3DRenderTarget?i.TEXTURE_3D:x.isWebGLArrayRenderTarget||x.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(x,v,I,Y,ot=!1){if(x!==null){if(i[x]!==void 0)return i[x];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+x+"'")}let Q=v;if(v===i.RED&&(I===i.FLOAT&&(Q=i.R32F),I===i.HALF_FLOAT&&(Q=i.R16F),I===i.UNSIGNED_BYTE&&(Q=i.R8)),v===i.RED_INTEGER&&(I===i.UNSIGNED_BYTE&&(Q=i.R8UI),I===i.UNSIGNED_SHORT&&(Q=i.R16UI),I===i.UNSIGNED_INT&&(Q=i.R32UI),I===i.BYTE&&(Q=i.R8I),I===i.SHORT&&(Q=i.R16I),I===i.INT&&(Q=i.R32I)),v===i.RG&&(I===i.FLOAT&&(Q=i.RG32F),I===i.HALF_FLOAT&&(Q=i.RG16F),I===i.UNSIGNED_BYTE&&(Q=i.RG8)),v===i.RG_INTEGER&&(I===i.UNSIGNED_BYTE&&(Q=i.RG8UI),I===i.UNSIGNED_SHORT&&(Q=i.RG16UI),I===i.UNSIGNED_INT&&(Q=i.RG32UI),I===i.BYTE&&(Q=i.RG8I),I===i.SHORT&&(Q=i.RG16I),I===i.INT&&(Q=i.RG32I)),v===i.RGB_INTEGER&&(I===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),I===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),I===i.UNSIGNED_INT&&(Q=i.RGB32UI),I===i.BYTE&&(Q=i.RGB8I),I===i.SHORT&&(Q=i.RGB16I),I===i.INT&&(Q=i.RGB32I)),v===i.RGBA_INTEGER&&(I===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),I===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),I===i.UNSIGNED_INT&&(Q=i.RGBA32UI),I===i.BYTE&&(Q=i.RGBA8I),I===i.SHORT&&(Q=i.RGBA16I),I===i.INT&&(Q=i.RGBA32I)),v===i.RGB&&I===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),v===i.RGBA){let Dt=ot?Or:ue.getTransfer(Y);I===i.FLOAT&&(Q=i.RGBA32F),I===i.HALF_FLOAT&&(Q=i.RGBA16F),I===i.UNSIGNED_BYTE&&(Q=Dt===_e?i.SRGB8_ALPHA8:i.RGBA8),I===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),I===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function M(x,v){let I;return x?v===null||v===Nn||v===Yi?I=i.DEPTH24_STENCIL8:v===xn?I=i.DEPTH32F_STENCIL8:v===xs&&(I=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Nn||v===Yi?I=i.DEPTH_COMPONENT24:v===xn?I=i.DEPTH_COMPONENT32F:v===xs&&(I=i.DEPTH_COMPONENT16),I}function k(x,v){return p(x)===!0||x.isFramebufferTexture&&x.minFilter!==en&&x.minFilter!==tn?Math.log2(Math.max(v.width,v.height))+1:x.mipmaps!==void 0&&x.mipmaps.length>0?x.mipmaps.length:x.isCompressedTexture&&Array.isArray(x.image)?v.mipmaps.length:1}function L(x){let v=x.target;v.removeEventListener("dispose",L),z(v),v.isVideoTexture&&u.delete(v)}function R(x){let v=x.target;v.removeEventListener("dispose",R),b(v)}function z(x){let v=n.get(x);if(v.__webglInit===void 0)return;let I=x.source,Y=m.get(I);if(Y){let ot=Y[v.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&w(x),Object.keys(Y).length===0&&m.delete(I)}n.remove(x)}function w(x){let v=n.get(x);i.deleteTexture(v.__webglTexture);let I=x.source,Y=m.get(I);delete Y[v.__cacheKey],o.memory.textures--}function b(x){let v=n.get(x);if(x.depthTexture&&(x.depthTexture.dispose(),n.remove(x.depthTexture)),x.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(v.__webglFramebuffer[Y]))for(let ot=0;ot<v.__webglFramebuffer[Y].length;ot++)i.deleteFramebuffer(v.__webglFramebuffer[Y][ot]);else i.deleteFramebuffer(v.__webglFramebuffer[Y]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Y])}else{if(Array.isArray(v.__webglFramebuffer))for(let Y=0;Y<v.__webglFramebuffer.length;Y++)i.deleteFramebuffer(v.__webglFramebuffer[Y]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Y=0;Y<v.__webglColorRenderbuffer.length;Y++)v.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Y]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let I=x.textures;for(let Y=0,ot=I.length;Y<ot;Y++){let Q=n.get(I[Y]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(I[Y])}n.remove(x)}let D=0;function G(){D=0}function et(){let x=D;return x>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+x+" texture units while this GPU supports only "+s.maxTextures),D+=1,x}function at(x){let v=[];return v.push(x.wrapS),v.push(x.wrapT),v.push(x.wrapR||0),v.push(x.magFilter),v.push(x.minFilter),v.push(x.anisotropy),v.push(x.internalFormat),v.push(x.format),v.push(x.type),v.push(x.generateMipmaps),v.push(x.premultiplyAlpha),v.push(x.flipY),v.push(x.unpackAlignment),v.push(x.colorSpace),v.join()}function $(x,v){let I=n.get(x);if(x.isVideoTexture&&A(x),x.isRenderTargetTexture===!1&&x.version>0&&I.__version!==x.version){let Y=x.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ht(I,x,v);return}}e.bindTexture(i.TEXTURE_2D,I.__webglTexture,i.TEXTURE0+v)}function U(x,v){let I=n.get(x);if(x.version>0&&I.__version!==x.version){ht(I,x,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,I.__webglTexture,i.TEXTURE0+v)}function W(x,v){let I=n.get(x);if(x.version>0&&I.__version!==x.version){ht(I,x,v);return}e.bindTexture(i.TEXTURE_3D,I.__webglTexture,i.TEXTURE0+v)}function O(x,v){let I=n.get(x);if(x.version>0&&I.__version!==x.version){yt(I,x,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+v)}let it={[Dn]:i.REPEAT,[fi]:i.CLAMP_TO_EDGE,[Po]:i.MIRRORED_REPEAT},tt={[en]:i.NEAREST,[Ph]:i.NEAREST_MIPMAP_NEAREST,[Rs]:i.NEAREST_MIPMAP_LINEAR,[tn]:i.LINEAR,[Vr]:i.LINEAR_MIPMAP_NEAREST,[In]:i.LINEAR_MIPMAP_LINEAR},ut={[Nh]:i.NEVER,[Vh]:i.ALWAYS,[Fh]:i.LESS,[Pl]:i.LEQUAL,[Oh]:i.EQUAL,[kh]:i.GEQUAL,[Bh]:i.GREATER,[zh]:i.NOTEQUAL};function ct(x,v){if(v.type===xn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===tn||v.magFilter===Vr||v.magFilter===Rs||v.magFilter===In||v.minFilter===tn||v.minFilter===Vr||v.minFilter===Rs||v.minFilter===In)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(x,i.TEXTURE_WRAP_S,it[v.wrapS]),i.texParameteri(x,i.TEXTURE_WRAP_T,it[v.wrapT]),(x===i.TEXTURE_3D||x===i.TEXTURE_2D_ARRAY)&&i.texParameteri(x,i.TEXTURE_WRAP_R,it[v.wrapR]),i.texParameteri(x,i.TEXTURE_MAG_FILTER,tt[v.magFilter]),i.texParameteri(x,i.TEXTURE_MIN_FILTER,tt[v.minFilter]),v.compareFunction&&(i.texParameteri(x,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(x,i.TEXTURE_COMPARE_FUNC,ut[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===en||v.minFilter!==Rs&&v.minFilter!==In||v.type===xn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let I=t.get("EXT_texture_filter_anisotropic");i.texParameterf(x,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Ct(x,v){let I=!1;x.__webglInit===void 0&&(x.__webglInit=!0,v.addEventListener("dispose",L));let Y=v.source,ot=m.get(Y);ot===void 0&&(ot={},m.set(Y,ot));let Q=at(v);if(Q!==x.__cacheKey){ot[Q]===void 0&&(ot[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,I=!0),ot[Q].usedTimes++;let Dt=ot[x.__cacheKey];Dt!==void 0&&(ot[x.__cacheKey].usedTimes--,Dt.usedTimes===0&&w(v)),x.__cacheKey=Q,x.__webglTexture=ot[Q].texture}return I}function ht(x,v,I){let Y=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Y=i.TEXTURE_3D);let ot=Ct(x,v),Q=v.source;e.bindTexture(Y,x.__webglTexture,i.TEXTURE0+I);let Dt=n.get(Q);if(Q.version!==Dt.__version||ot===!0){e.activeTexture(i.TEXTURE0+I);let st=ue.getPrimaries(ue.workingColorSpace),vt=v.colorSpace===Zn?null:ue.getPrimaries(v.colorSpace),Ot=v.colorSpace===Zn||st===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let St=_(v.image,!1,s.maxTextureSize);St=F(v,St);let Nt=r.convert(v.format,v.colorSpace),Wt=r.convert(v.type),Kt=S(v.internalFormat,Nt,Wt,v.colorSpace,v.isVideoTexture);ct(Y,v);let Xt,ne=v.mipmaps,Qt=v.isVideoTexture!==!0,ce=Dt.__version===void 0||ot===!0,X=Q.dataReady,Bt=k(v,St);if(v.isDepthTexture)Kt=M(v.format===Zi,v.type),ce&&(Qt?e.texStorage2D(i.TEXTURE_2D,1,Kt,St.width,St.height):e.texImage2D(i.TEXTURE_2D,0,Kt,St.width,St.height,0,Nt,Wt,null));else if(v.isDataTexture)if(ne.length>0){Qt&&ce&&e.texStorage2D(i.TEXTURE_2D,Bt,Kt,ne[0].width,ne[0].height);for(let mt=0,Mt=ne.length;mt<Mt;mt++)Xt=ne[mt],Qt?X&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,Xt.width,Xt.height,Nt,Wt,Xt.data):e.texImage2D(i.TEXTURE_2D,mt,Kt,Xt.width,Xt.height,0,Nt,Wt,Xt.data);v.generateMipmaps=!1}else Qt?(ce&&e.texStorage2D(i.TEXTURE_2D,Bt,Kt,St.width,St.height),X&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St.width,St.height,Nt,Wt,St.data)):e.texImage2D(i.TEXTURE_2D,0,Kt,St.width,St.height,0,Nt,Wt,St.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Qt&&ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,Kt,ne[0].width,ne[0].height,St.depth);for(let mt=0,Mt=ne.length;mt<Mt;mt++)if(Xt=ne[mt],v.format!==dn)if(Nt!==null)if(Qt){if(X)if(v.layerUpdates.size>0){let Vt=ol(Xt.width,Xt.height,v.format,v.type);for(let Ft of v.layerUpdates){let jt=Xt.data.subarray(Ft*Vt/Xt.data.BYTES_PER_ELEMENT,(Ft+1)*Vt/Xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,Ft,Xt.width,Xt.height,1,Nt,jt)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,Xt.width,Xt.height,St.depth,Nt,Xt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,Kt,Xt.width,Xt.height,St.depth,0,Xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qt?X&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,Xt.width,Xt.height,St.depth,Nt,Wt,Xt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,Kt,Xt.width,Xt.height,St.depth,0,Nt,Wt,Xt.data)}else{Qt&&ce&&e.texStorage2D(i.TEXTURE_2D,Bt,Kt,ne[0].width,ne[0].height);for(let mt=0,Mt=ne.length;mt<Mt;mt++)Xt=ne[mt],v.format!==dn?Nt!==null?Qt?X&&e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,Xt.width,Xt.height,Nt,Xt.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,Kt,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?X&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,Xt.width,Xt.height,Nt,Wt,Xt.data):e.texImage2D(i.TEXTURE_2D,mt,Kt,Xt.width,Xt.height,0,Nt,Wt,Xt.data)}else if(v.isDataArrayTexture)if(Qt){if(ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,Kt,St.width,St.height,St.depth),X)if(v.layerUpdates.size>0){let mt=ol(St.width,St.height,v.format,v.type);for(let Mt of v.layerUpdates){let Vt=St.data.subarray(Mt*mt/St.data.BYTES_PER_ELEMENT,(Mt+1)*mt/St.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Mt,St.width,St.height,1,Nt,Wt,Vt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,Nt,Wt,St.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Kt,St.width,St.height,St.depth,0,Nt,Wt,St.data);else if(v.isData3DTexture)Qt?(ce&&e.texStorage3D(i.TEXTURE_3D,Bt,Kt,St.width,St.height,St.depth),X&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,Nt,Wt,St.data)):e.texImage3D(i.TEXTURE_3D,0,Kt,St.width,St.height,St.depth,0,Nt,Wt,St.data);else if(v.isFramebufferTexture){if(ce)if(Qt)e.texStorage2D(i.TEXTURE_2D,Bt,Kt,St.width,St.height);else{let mt=St.width,Mt=St.height;for(let Vt=0;Vt<Bt;Vt++)e.texImage2D(i.TEXTURE_2D,Vt,Kt,mt,Mt,0,Nt,Wt,null),mt>>=1,Mt>>=1}}else if(ne.length>0){if(Qt&&ce){let mt=B(ne[0]);e.texStorage2D(i.TEXTURE_2D,Bt,Kt,mt.width,mt.height)}for(let mt=0,Mt=ne.length;mt<Mt;mt++)Xt=ne[mt],Qt?X&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,Nt,Wt,Xt):e.texImage2D(i.TEXTURE_2D,mt,Kt,Nt,Wt,Xt);v.generateMipmaps=!1}else if(Qt){if(ce){let mt=B(St);e.texStorage2D(i.TEXTURE_2D,Bt,Kt,mt.width,mt.height)}X&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Nt,Wt,St)}else e.texImage2D(i.TEXTURE_2D,0,Kt,Nt,Wt,St);p(v)&&f(Y),Dt.__version=Q.version,v.onUpdate&&v.onUpdate(v)}x.__version=v.version}function yt(x,v,I){if(v.image.length!==6)return;let Y=Ct(x,v),ot=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,x.__webglTexture,i.TEXTURE0+I);let Q=n.get(ot);if(ot.version!==Q.__version||Y===!0){e.activeTexture(i.TEXTURE0+I);let Dt=ue.getPrimaries(ue.workingColorSpace),st=v.colorSpace===Zn?null:ue.getPrimaries(v.colorSpace),vt=v.colorSpace===Zn||Dt===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let Ot=v.isCompressedTexture||v.image[0].isCompressedTexture,St=v.image[0]&&v.image[0].isDataTexture,Nt=[];for(let Mt=0;Mt<6;Mt++)!Ot&&!St?Nt[Mt]=_(v.image[Mt],!0,s.maxCubemapSize):Nt[Mt]=St?v.image[Mt].image:v.image[Mt],Nt[Mt]=F(v,Nt[Mt]);let Wt=Nt[0],Kt=r.convert(v.format,v.colorSpace),Xt=r.convert(v.type),ne=S(v.internalFormat,Kt,Xt,v.colorSpace),Qt=v.isVideoTexture!==!0,ce=Q.__version===void 0||Y===!0,X=ot.dataReady,Bt=k(v,Wt);ct(i.TEXTURE_CUBE_MAP,v);let mt;if(Ot){Qt&&ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,ne,Wt.width,Wt.height);for(let Mt=0;Mt<6;Mt++){mt=Nt[Mt].mipmaps;for(let Vt=0;Vt<mt.length;Vt++){let Ft=mt[Vt];v.format!==dn?Kt!==null?Qt?X&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Vt,0,0,Ft.width,Ft.height,Kt,Ft.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Vt,ne,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Vt,0,0,Ft.width,Ft.height,Kt,Xt,Ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Vt,ne,Ft.width,Ft.height,0,Kt,Xt,Ft.data)}}}else{if(mt=v.mipmaps,Qt&&ce){mt.length>0&&Bt++;let Mt=B(Nt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,ne,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(St){Qt?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,Nt[Mt].width,Nt[Mt].height,Kt,Xt,Nt[Mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,ne,Nt[Mt].width,Nt[Mt].height,0,Kt,Xt,Nt[Mt].data);for(let Vt=0;Vt<mt.length;Vt++){let jt=mt[Vt].image[Mt].image;Qt?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Vt+1,0,0,jt.width,jt.height,Kt,Xt,jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Vt+1,ne,jt.width,jt.height,0,Kt,Xt,jt.data)}}else{Qt?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,Kt,Xt,Nt[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,ne,Kt,Xt,Nt[Mt]);for(let Vt=0;Vt<mt.length;Vt++){let Ft=mt[Vt];Qt?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Vt+1,0,0,Kt,Xt,Ft.image[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Vt+1,ne,Kt,Xt,Ft.image[Mt])}}}p(v)&&f(i.TEXTURE_CUBE_MAP),Q.__version=ot.version,v.onUpdate&&v.onUpdate(v)}x.__version=v.version}function It(x,v,I,Y,ot,Q){let Dt=r.convert(I.format,I.colorSpace),st=r.convert(I.type),vt=S(I.internalFormat,Dt,st,I.colorSpace),Ot=n.get(v),St=n.get(I);if(St.__renderTarget=v,!Ot.__hasExternalTextures){let Nt=Math.max(1,v.width>>Q),Wt=Math.max(1,v.height>>Q);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,Q,vt,Nt,Wt,v.depth,0,Dt,st,null):e.texImage2D(ot,Q,vt,Nt,Wt,0,Dt,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,x),C(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,ot,St.__webglTexture,0,K(v)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,ot,St.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(x,v,I){if(i.bindRenderbuffer(i.RENDERBUFFER,x),v.depthBuffer){let Y=v.depthTexture,ot=Y&&Y.isDepthTexture?Y.type:null,Q=M(v.stencilBuffer,ot),Dt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=K(v);C(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,Q,v.width,v.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,st,Q,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Q,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,x)}else{let Y=v.textures;for(let ot=0;ot<Y.length;ot++){let Q=Y[ot],Dt=r.convert(Q.format,Q.colorSpace),st=r.convert(Q.type),vt=S(Q.internalFormat,Dt,st,Q.colorSpace),Ot=K(v);I&&C(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,vt,v.width,v.height):C(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ot,vt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,vt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Tt(x,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,x),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(v.depthTexture);Y.__renderTarget=v,(!Y.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),$(v.depthTexture,0);let ot=Y.__webglTexture,Q=K(v);if(v.depthTexture.format===Vi)C(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0);else if(v.depthTexture.format===Zi)C(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function Et(x){let v=n.get(x),I=x.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==x.depthTexture){let Y=x.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Y){let ot=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Y.removeEventListener("dispose",ot)};Y.addEventListener("dispose",ot),v.__depthDisposeCallback=ot}v.__boundDepthTexture=Y}if(x.depthTexture&&!v.__autoAllocateDepthBuffer){if(I)throw new Error("target.depthTexture not supported in Cube render targets");Tt(v.__webglFramebuffer,x)}else if(I){v.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[Y]),v.__webglDepthbuffer[Y]===void 0)v.__webglDepthbuffer[Y]=i.createRenderbuffer(),dt(v.__webglDepthbuffer[Y],x,!1);else{let ot=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=v.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),dt(v.__webglDepthbuffer,x,!1);else{let Y=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(x,v,I){let Y=n.get(x);v!==void 0&&It(Y.__webglFramebuffer,x,x.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),I!==void 0&&Et(x)}function V(x){let v=x.texture,I=n.get(x),Y=n.get(v);x.addEventListener("dispose",R);let ot=x.textures,Q=x.isWebGLCubeRenderTarget===!0,Dt=ot.length>1;if(Dt||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=v.version,o.memory.textures++),Q){I.__webglFramebuffer=[];for(let st=0;st<6;st++)if(v.mipmaps&&v.mipmaps.length>0){I.__webglFramebuffer[st]=[];for(let vt=0;vt<v.mipmaps.length;vt++)I.__webglFramebuffer[st][vt]=i.createFramebuffer()}else I.__webglFramebuffer[st]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){I.__webglFramebuffer=[];for(let st=0;st<v.mipmaps.length;st++)I.__webglFramebuffer[st]=i.createFramebuffer()}else I.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let st=0,vt=ot.length;st<vt;st++){let Ot=n.get(ot[st]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=i.createTexture(),o.memory.textures++)}if(x.samples>0&&C(x)===!1){I.__webglMultisampledFramebuffer=i.createFramebuffer(),I.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let st=0;st<ot.length;st++){let vt=ot[st];I.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,I.__webglColorRenderbuffer[st]);let Ot=r.convert(vt.format,vt.colorSpace),St=r.convert(vt.type),Nt=S(vt.internalFormat,Ot,St,vt.colorSpace,x.isXRRenderTarget===!0),Wt=K(x);i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt,Nt,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,I.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),x.depthBuffer&&(I.__webglDepthRenderbuffer=i.createRenderbuffer(),dt(I.__webglDepthRenderbuffer,x,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),ct(i.TEXTURE_CUBE_MAP,v);for(let st=0;st<6;st++)if(v.mipmaps&&v.mipmaps.length>0)for(let vt=0;vt<v.mipmaps.length;vt++)It(I.__webglFramebuffer[st][vt],x,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,vt);else It(I.__webglFramebuffer[st],x,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);p(v)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let st=0,vt=ot.length;st<vt;st++){let Ot=ot[st],St=n.get(Ot);e.bindTexture(i.TEXTURE_2D,St.__webglTexture),ct(i.TEXTURE_2D,Ot),It(I.__webglFramebuffer,x,Ot,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,0),p(Ot)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(st=x.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,Y.__webglTexture),ct(st,v),v.mipmaps&&v.mipmaps.length>0)for(let vt=0;vt<v.mipmaps.length;vt++)It(I.__webglFramebuffer[vt],x,v,i.COLOR_ATTACHMENT0,st,vt);else It(I.__webglFramebuffer,x,v,i.COLOR_ATTACHMENT0,st,0);p(v)&&f(st),e.unbindTexture()}x.depthBuffer&&Et(x)}function N(x){let v=x.textures;for(let I=0,Y=v.length;I<Y;I++){let ot=v[I];if(p(ot)){let Q=y(x),Dt=n.get(ot).__webglTexture;e.bindTexture(Q,Dt),f(Q),e.unbindTexture()}}}let j=[],T=[];function Z(x){if(x.samples>0){if(C(x)===!1){let v=x.textures,I=x.width,Y=x.height,ot=i.COLOR_BUFFER_BIT,Q=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(x),st=v.length>1;if(st)for(let vt=0;vt<v.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let vt=0;vt<v.length;vt++){if(x.resolveDepthBuffer&&(x.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),x.stencilBuffer&&x.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[vt]);let Ot=n.get(v[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ot,0)}i.blitFramebuffer(0,0,I,Y,0,0,I,Y,ot,i.NEAREST),c===!0&&(j.length=0,T.length=0,j.push(i.COLOR_ATTACHMENT0+vt),x.depthBuffer&&x.resolveDepthBuffer===!1&&(j.push(Q),T.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,T)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,j))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let vt=0;vt<v.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[vt]);let Ot=n.get(v[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,Ot,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(x.depthBuffer&&x.resolveDepthBuffer===!1&&c){let v=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function K(x){return Math.min(s.maxSamples,x.samples)}function C(x){let v=n.get(x);return x.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function A(x){let v=o.render.frame;u.get(x)!==v&&(u.set(x,v),x.update())}function F(x,v){let I=x.colorSpace,Y=x.format,ot=x.type;return x.isCompressedTexture===!0||x.isVideoTexture===!0||I!==ns&&I!==Zn&&(ue.getTransfer(I)===_e?(Y!==dn||ot!==Un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",I)),v}function B(x){return typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement?(l.width=x.naturalWidth||x.width,l.height=x.naturalHeight||x.height):typeof VideoFrame<"u"&&x instanceof VideoFrame?(l.width=x.displayWidth,l.height=x.displayHeight):(l.width=x.width,l.height=x.height),l}this.allocateTextureUnit=et,this.resetTextureUnits=G,this.setTexture2D=$,this.setTexture2DArray=U,this.setTexture3D=W,this.setTextureCube=O,this.rebindTextures=wt,this.setupRenderTarget=V,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=It,this.useMultisampledRTT=C}function Jm(i,t){function e(n,s=Zn){let r,o=ue.getTransfer(s);if(n===Un)return i.UNSIGNED_BYTE;if(n===qa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ya)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ml)return i.BYTE;if(n===Sl)return i.SHORT;if(n===xs)return i.UNSIGNED_SHORT;if(n===Xa)return i.INT;if(n===Nn)return i.UNSIGNED_INT;if(n===xn)return i.FLOAT;if(n===As)return i.HALF_FLOAT;if(n===Tl)return i.ALPHA;if(n===El)return i.RGB;if(n===dn)return i.RGBA;if(n===wl)return i.LUMINANCE;if(n===Al)return i.LUMINANCE_ALPHA;if(n===Vi)return i.DEPTH_COMPONENT;if(n===Zi)return i.DEPTH_STENCIL;if(n===Za)return i.RED;if(n===Ja)return i.RED_INTEGER;if(n===Cl)return i.RG;if(n===$a)return i.RG_INTEGER;if(n===Ka)return i.RGBA_INTEGER;if(n===er||n===nr||n===ir||n===sr)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===er)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===er)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ir)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lo||n===Do||n===Uo||n===No)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Lo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Do)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Uo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===No)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fo||n===Oo||n===Bo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fo||n===Oo)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bo)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===zo||n===ko||n===Vo||n===Ho||n===Go||n===Wo||n===Xo||n===qo||n===Yo||n===Zo||n===Jo||n===$o||n===Ko||n===jo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zo)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ko)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vo)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ho)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Go)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wo)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xo)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qo)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yo)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zo)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jo)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$o)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ko)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jo)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rr||n===Qo||n===ta)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===rr)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ta)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rl||n===ea||n===na||n===ia)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===rr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ea)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ia)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var va=class extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Jn=class extends We{constructor(){super(),this.isGroup=!0,this.type="Group"}},$m={type:"move"},gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),f=this._getHandJoint(l,_);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],m=u.position.distanceTo(d.position),h=.02,g=.005;l.inputState.pinching&&m>h+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&m<=h-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($m)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Jn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Km=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jm=`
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

}`,xa=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Ye,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Je({vertexShader:Km,fragmentShader:jm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ya=class extends ti{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,m=null,h=null,g=null,_=new xa,p=e.getContextAttributes(),f=null,y=null,S=[],M=[],k=new At,L=null,R=new Ge;R.viewport=new we;let z=new Ge;z.viewport=new we;let w=[R,z],b=new va,D=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ht){let yt=S[ht];return yt===void 0&&(yt=new gs,S[ht]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(ht){let yt=S[ht];return yt===void 0&&(yt=new gs,S[ht]=yt),yt.getGripSpace()},this.getHand=function(ht){let yt=S[ht];return yt===void 0&&(yt=new gs,S[ht]=yt),yt.getHandSpace()};function et(ht){let yt=M.indexOf(ht.inputSource);if(yt===-1)return;let It=S[yt];It!==void 0&&(It.update(ht.inputSource,ht.frame,l||o),It.dispatchEvent({type:ht.type,data:ht.inputSource}))}function at(){s.removeEventListener("select",et),s.removeEventListener("selectstart",et),s.removeEventListener("selectend",et),s.removeEventListener("squeeze",et),s.removeEventListener("squeezestart",et),s.removeEventListener("squeezeend",et),s.removeEventListener("end",at),s.removeEventListener("inputsourceschange",$);for(let ht=0;ht<S.length;ht++){let yt=M[ht];yt!==null&&(M[ht]=null,S[ht].disconnect(yt))}D=null,G=null,_.reset(),t.setRenderTarget(f),h=null,m=null,d=null,s=null,y=null,Ct.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(k.width,k.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ht){r=ht,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ht){a=ht,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ht){l=ht},this.getBaseLayer=function(){return m!==null?m:h},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ht){if(s=ht,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",et),s.addEventListener("selectstart",et),s.addEventListener("selectend",et),s.addEventListener("squeeze",et),s.addEventListener("squeezestart",et),s.addEventListener("squeezeend",et),s.addEventListener("end",at),s.addEventListener("inputsourceschange",$),p.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(k),s.renderState.layers===void 0){let yt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new pn(h.framebufferWidth,h.framebufferHeight,{format:dn,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let yt=null,It=null,dt=null;p.depth&&(dt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=p.stencil?Zi:Vi,It=p.stencil?Yi:Nn);let Tt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};d=new XRWebGLBinding(s,e),m=d.createProjectionLayer(Tt),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),y=new pn(m.textureWidth,m.textureHeight,{format:dn,type:Un,depthTexture:new Ki(m.textureWidth,m.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ct.setContext(s),Ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function $(ht){for(let yt=0;yt<ht.removed.length;yt++){let It=ht.removed[yt],dt=M.indexOf(It);dt>=0&&(M[dt]=null,S[dt].disconnect(It))}for(let yt=0;yt<ht.added.length;yt++){let It=ht.added[yt],dt=M.indexOf(It);if(dt===-1){for(let Et=0;Et<S.length;Et++)if(Et>=M.length){M.push(It),dt=Et;break}else if(M[Et]===null){M[Et]=It,dt=Et;break}if(dt===-1)break}let Tt=S[dt];Tt&&Tt.connect(It)}}let U=new H,W=new H;function O(ht,yt,It){U.setFromMatrixPosition(yt.matrixWorld),W.setFromMatrixPosition(It.matrixWorld);let dt=U.distanceTo(W),Tt=yt.projectionMatrix.elements,Et=It.projectionMatrix.elements,wt=Tt[14]/(Tt[10]-1),V=Tt[14]/(Tt[10]+1),N=(Tt[9]+1)/Tt[5],j=(Tt[9]-1)/Tt[5],T=(Tt[8]-1)/Tt[0],Z=(Et[8]+1)/Et[0],K=wt*T,C=wt*Z,A=dt/(-T+Z),F=A*-T;if(yt.matrixWorld.decompose(ht.position,ht.quaternion,ht.scale),ht.translateX(F),ht.translateZ(A),ht.matrixWorld.compose(ht.position,ht.quaternion,ht.scale),ht.matrixWorldInverse.copy(ht.matrixWorld).invert(),Tt[10]===-1)ht.projectionMatrix.copy(yt.projectionMatrix),ht.projectionMatrixInverse.copy(yt.projectionMatrixInverse);else{let B=wt+A,x=V+A,v=K-F,I=C+(dt-F),Y=N*V/x*B,ot=j*V/x*B;ht.projectionMatrix.makePerspective(v,I,Y,ot,B,x),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert()}}function it(ht,yt){yt===null?ht.matrixWorld.copy(ht.matrix):ht.matrixWorld.multiplyMatrices(yt.matrixWorld,ht.matrix),ht.matrixWorldInverse.copy(ht.matrixWorld).invert()}this.updateCamera=function(ht){if(s===null)return;let yt=ht.near,It=ht.far;_.texture!==null&&(_.depthNear>0&&(yt=_.depthNear),_.depthFar>0&&(It=_.depthFar)),b.near=z.near=R.near=yt,b.far=z.far=R.far=It,(D!==b.near||G!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),D=b.near,G=b.far),R.layers.mask=ht.layers.mask|2,z.layers.mask=ht.layers.mask|4,b.layers.mask=R.layers.mask|z.layers.mask;let dt=ht.parent,Tt=b.cameras;it(b,dt);for(let Et=0;Et<Tt.length;Et++)it(Tt[Et],dt);Tt.length===2?O(b,R,z):b.projectionMatrix.copy(R.projectionMatrix),tt(ht,b,dt)};function tt(ht,yt,It){It===null?ht.matrix.copy(yt.matrixWorld):(ht.matrix.copy(It.matrixWorld),ht.matrix.invert(),ht.matrix.multiply(yt.matrixWorld)),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.updateMatrixWorld(!0),ht.projectionMatrix.copy(yt.projectionMatrix),ht.projectionMatrixInverse.copy(yt.projectionMatrixInverse),ht.isPerspectiveCamera&&(ht.fov=ys*2*Math.atan(1/ht.projectionMatrix.elements[5]),ht.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(m===null&&h===null))return c},this.setFoveation=function(ht){c=ht,m!==null&&(m.fixedFoveation=ht),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=ht)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let ut=null;function ct(ht,yt){if(u=yt.getViewerPose(l||o),g=yt,u!==null){let It=u.views;h!==null&&(t.setRenderTargetFramebuffer(y,h.framebuffer),t.setRenderTarget(y));let dt=!1;It.length!==b.cameras.length&&(b.cameras.length=0,dt=!0);for(let Et=0;Et<It.length;Et++){let wt=It[Et],V=null;if(h!==null)V=h.getViewport(wt);else{let j=d.getViewSubImage(m,wt);V=j.viewport,Et===0&&(t.setRenderTargetTextures(y,j.colorTexture,m.ignoreDepthValues?void 0:j.depthStencilTexture),t.setRenderTarget(y))}let N=w[Et];N===void 0&&(N=new Ge,N.layers.enable(Et),N.viewport=new we,w[Et]=N),N.matrix.fromArray(wt.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(wt.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(V.x,V.y,V.width,V.height),Et===0&&(b.matrix.copy(N.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),dt===!0&&b.cameras.push(N)}let Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")){let Et=d.getDepthInformation(It[0]);Et&&Et.isValid&&Et.texture&&_.init(t,Et,s.renderState)}}for(let It=0;It<S.length;It++){let dt=M[It],Tt=S[It];dt!==null&&Tt!==void 0&&Tt.update(dt,yt,l||o)}ut&&ut(ht,yt),yt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:yt}),g=null}let Ct=new Nl;Ct.setAnimationLoop(ct),this.setAnimationLoop=function(ht){ut=ht},this.dispose=function(){}}},ai=new Ze,Qm=new ge;function t0(i,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,Ul(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,y,S,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),d(p,f)):f.isMeshPhongMaterial?(r(p,f),u(p,f)):f.isMeshStandardMaterial?(r(p,f),m(p,f),f.isMeshPhysicalMaterial&&h(p,f,M)):f.isMeshMatcapMaterial?(r(p,f),g(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),_(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?c(p,f,y,S):f.isSpriteMaterial?l(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Be&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Be&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let y=t.get(f),S=y.envMap,M=y.envMapRotation;S&&(p.envMap.value=S,ai.copy(M),ai.x*=-1,ai.y*=-1,ai.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ai.y*=-1,ai.z*=-1),p.envMapRotation.value.setFromMatrix4(Qm.makeRotationFromEuler(ai)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function c(p,f,y,S){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*y,p.scale.value=S*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function l(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function u(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function d(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function m(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function h(p,f,y){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Be&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,f){f.matcap&&(p.matcap.value=f.matcap)}function _(p,f){let y=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function e0(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,S){let M=S.program;n.uniformBlockBinding(y,M)}function l(y,S){let M=s[y.id];M===void 0&&(g(y),M=u(y),s[y.id]=M,y.addEventListener("dispose",p));let k=S.program;n.updateUBOMapping(y,k);let L=t.render.frame;r[y.id]!==L&&(m(y),r[y.id]=L)}function u(y){let S=d();y.__bindingPointIndex=S;let M=i.createBuffer(),k=y.__size,L=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,k,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,M),M}function d(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(y){let S=s[y.id],M=y.uniforms,k=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let L=0,R=M.length;L<R;L++){let z=Array.isArray(M[L])?M[L]:[M[L]];for(let w=0,b=z.length;w<b;w++){let D=z[w];if(h(D,L,w,k)===!0){let G=D.__offset,et=Array.isArray(D.value)?D.value:[D.value],at=0;for(let $=0;$<et.length;$++){let U=et[$],W=_(U);typeof U=="number"||typeof U=="boolean"?(D.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,G+at,D.__data)):U.isMatrix3?(D.__data[0]=U.elements[0],D.__data[1]=U.elements[1],D.__data[2]=U.elements[2],D.__data[3]=0,D.__data[4]=U.elements[3],D.__data[5]=U.elements[4],D.__data[6]=U.elements[5],D.__data[7]=0,D.__data[8]=U.elements[6],D.__data[9]=U.elements[7],D.__data[10]=U.elements[8],D.__data[11]=0):(U.toArray(D.__data,at),at+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,S,M,k){let L=y.value,R=S+"_"+M;if(k[R]===void 0)return typeof L=="number"||typeof L=="boolean"?k[R]=L:k[R]=L.clone(),!0;{let z=k[R];if(typeof L=="number"||typeof L=="boolean"){if(z!==L)return k[R]=L,!0}else if(z.equals(L)===!1)return z.copy(L),!0}return!1}function g(y){let S=y.uniforms,M=0,k=16;for(let R=0,z=S.length;R<z;R++){let w=Array.isArray(S[R])?S[R]:[S[R]];for(let b=0,D=w.length;b<D;b++){let G=w[b],et=Array.isArray(G.value)?G.value:[G.value];for(let at=0,$=et.length;at<$;at++){let U=et[at],W=_(U),O=M%k,it=O%W.boundary,tt=O+it;M+=it,tt!==0&&k-tt<W.storage&&(M+=k-tt),G.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=M,M+=W.storage}}}let L=M%k;return L>0&&(M+=k-L),y.__size=M,y.__cache={},this}function _(y){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=48,S.storage=48):y.isMatrix4?(S.boundary=64,S.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),S}function p(y){let S=y.target;S.removeEventListener("dispose",p);let M=o.indexOf(S.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var _r=class{constructor(t={}){let{canvas:e=su(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;let g=new Uint32Array(4),_=new Int32Array(4),p=null,f=null,y=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Oe,this.toneMapping=Kn,this.toneMappingExposure=1;let M=this,k=!1,L=0,R=0,z=null,w=-1,b=null,D=new we,G=new we,et=null,at=new re(0),$=0,U=e.width,W=e.height,O=1,it=null,tt=null,ut=new we(0,0,U,W),ct=new we(0,0,U,W),Ct=!1,ht=new Ss,yt=!1,It=!1,dt=new ge,Tt=new ge,Et=new H,wt=new we,V={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},N=!1;function j(){return z===null?O:1}let T=n;function Z(E,q){return e.getContext(E,q)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ga}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),T===null){let q="webgl2";if(T=Z(q,E),T===null)throw Z(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let K,C,A,F,B,x,v,I,Y,ot,Q,Dt,st,vt,Ot,St,Nt,Wt,Kt,Xt,ne,Qt,ce,X;function Bt(){K=new _p(T),K.init(),Qt=new Jm(T,K),C=new up(T,K,t,Qt),A=new qm(T,K),C.reverseDepthBuffer&&m&&A.buffers.depth.setReversed(!0),F=new yp(T),B=new Dm,x=new Zm(T,K,A,B,C,Qt,F),v=new dp(M),I=new gp(M),Y=new wu(T),ce=new lp(T,Y),ot=new vp(T,Y,F,ce),Q=new Sp(T,ot,Y,F),Kt=new Mp(T,C,x),St=new fp(B),Dt=new Lm(M,v,I,K,C,ce,St),st=new t0(M,B),vt=new Nm,Ot=new Vm(K),Wt=new cp(M,v,I,A,Q,h,c),Nt=new Wm(M,Q,C),X=new e0(T,F,C,A),Xt=new hp(T,K,F),ne=new xp(T,K,F),F.programs=Dt.programs,M.capabilities=C,M.extensions=K,M.properties=B,M.renderLists=vt,M.shadowMap=Nt,M.state=A,M.info=F}Bt();let mt=new ya(M,T);this.xr=mt,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let E=K.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=K.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(E){E!==void 0&&(O=E,this.setSize(U,W,!1))},this.getSize=function(E){return E.set(U,W)},this.setSize=function(E,q,rt=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=E,W=q,e.width=Math.floor(E*O),e.height=Math.floor(q*O),rt===!0&&(e.style.width=E+"px",e.style.height=q+"px"),this.setViewport(0,0,E,q)},this.getDrawingBufferSize=function(E){return E.set(U*O,W*O).floor()},this.setDrawingBufferSize=function(E,q,rt){U=E,W=q,O=rt,e.width=Math.floor(E*rt),e.height=Math.floor(q*rt),this.setViewport(0,0,E,q)},this.getCurrentViewport=function(E){return E.copy(D)},this.getViewport=function(E){return E.copy(ut)},this.setViewport=function(E,q,rt,lt){E.isVector4?ut.set(E.x,E.y,E.z,E.w):ut.set(E,q,rt,lt),A.viewport(D.copy(ut).multiplyScalar(O).round())},this.getScissor=function(E){return E.copy(ct)},this.setScissor=function(E,q,rt,lt){E.isVector4?ct.set(E.x,E.y,E.z,E.w):ct.set(E,q,rt,lt),A.scissor(G.copy(ct).multiplyScalar(O).round())},this.getScissorTest=function(){return Ct},this.setScissorTest=function(E){A.setScissorTest(Ct=E)},this.setOpaqueSort=function(E){it=E},this.setTransparentSort=function(E){tt=E},this.getClearColor=function(E){return E.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor.apply(Wt,arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha.apply(Wt,arguments)},this.clear=function(E=!0,q=!0,rt=!0){let lt=0;if(E){let J=!1;if(z!==null){let Lt=z.texture.format;J=Lt===Ka||Lt===$a||Lt===Ja}if(J){let Lt=z.texture.type,Gt=Lt===Un||Lt===Nn||Lt===xs||Lt===Yi||Lt===qa||Lt===Ya,qt=Wt.getClearColor(),Yt=Wt.getClearAlpha(),te=qt.r,ie=qt.g,Zt=qt.b;Gt?(g[0]=te,g[1]=ie,g[2]=Zt,g[3]=Yt,T.clearBufferuiv(T.COLOR,0,g)):(_[0]=te,_[1]=ie,_[2]=Zt,_[3]=Yt,T.clearBufferiv(T.COLOR,0,_))}else lt|=T.COLOR_BUFFER_BIT}q&&(lt|=T.DEPTH_BUFFER_BIT),rt&&(lt|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),vt.dispose(),Ot.dispose(),B.dispose(),v.dispose(),I.dispose(),Q.dispose(),ce.dispose(),X.dispose(),Dt.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",bt),mt.removeEventListener("sessionend",Rt),pt.stop()};function Mt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),k=!0}function Vt(){console.log("THREE.WebGLRenderer: Context Restored."),k=!1;let E=F.autoReset,q=Nt.enabled,rt=Nt.autoUpdate,lt=Nt.needsUpdate,J=Nt.type;Bt(),F.autoReset=E,Nt.enabled=q,Nt.autoUpdate=rt,Nt.needsUpdate=lt,Nt.type=J}function Ft(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function jt(E){let q=E.target;q.removeEventListener("dispose",jt),de(q)}function de(E){Me(E),B.remove(E)}function Me(E){let q=B.get(E).programs;q!==void 0&&(q.forEach(function(rt){Dt.releaseProgram(rt)}),E.isShaderMaterial&&Dt.releaseShaderCache(E))}this.renderBufferDirect=function(E,q,rt,lt,J,Lt){q===null&&(q=V);let Gt=J.isMesh&&J.matrixWorld.determinant()<0,qt=zt(E,q,rt,lt,J);A.setMaterial(lt,Gt);let Yt=rt.index,te=1;if(lt.wireframe===!0){if(Yt=ot.getWireframeAttribute(rt),Yt===void 0)return;te=2}let ie=rt.drawRange,Zt=rt.attributes.position,fe=ie.start*te,ve=(ie.start+ie.count)*te;Lt!==null&&(fe=Math.max(fe,Lt.start*te),ve=Math.min(ve,(Lt.start+Lt.count)*te)),Yt!==null?(fe=Math.max(fe,0),ve=Math.min(ve,Yt.count)):Zt!=null&&(fe=Math.max(fe,0),ve=Math.min(ve,Zt.count));let xe=ve-fe;if(xe<0||xe===1/0)return;ce.setup(J,lt,qt,rt,Yt);let qe,pe=Xt;if(Yt!==null&&(qe=Y.get(Yt),pe=ne,pe.setIndex(qe)),J.isMesh)lt.wireframe===!0?(A.setLineWidth(lt.wireframeLinewidth*j()),pe.setMode(T.LINES)):pe.setMode(T.TRIANGLES);else if(J.isLine){let Jt=lt.linewidth;Jt===void 0&&(Jt=1),A.setLineWidth(Jt*j()),J.isLineSegments?pe.setMode(T.LINES):J.isLineLoop?pe.setMode(T.LINE_LOOP):pe.setMode(T.LINE_STRIP)}else J.isPoints?pe.setMode(T.POINTS):J.isSprite&&pe.setMode(T.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)pe.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(K.get("WEBGL_multi_draw"))pe.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Jt=J._multiDrawStarts,Sn=J._multiDrawCounts,me=J._multiDrawCount,cn=Yt?Y.get(Yt).bytesPerElement:1,Mi=B.get(lt).currentProgram.getUniforms();for(let Ke=0;Ke<me;Ke++)Mi.setValue(T,"_gl_DrawID",Ke),pe.render(Jt[Ke]/cn,Sn[Ke])}else if(J.isInstancedMesh)pe.renderInstances(fe,xe,J.count);else if(rt.isInstancedBufferGeometry){let Jt=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Sn=Math.min(rt.instanceCount,Jt);pe.renderInstances(fe,xe,Sn)}else pe.render(fe,xe)};function le(E,q,rt){E.transparent===!0&&E.side===Rn&&E.forceSinglePass===!1?(E.side=Be,E.needsUpdate=!0,ft(E,q,rt),E.side=Qn,E.needsUpdate=!0,ft(E,q,rt),E.side=Rn):ft(E,q,rt)}this.compile=function(E,q,rt=null){rt===null&&(rt=E),f=Ot.get(rt),f.init(q),S.push(f),rt.traverseVisible(function(J){J.isLight&&J.layers.test(q.layers)&&(f.pushLight(J),J.castShadow&&f.pushShadow(J))}),E!==rt&&E.traverseVisible(function(J){J.isLight&&J.layers.test(q.layers)&&(f.pushLight(J),J.castShadow&&f.pushShadow(J))}),f.setupLights();let lt=new Set;return E.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Lt=J.material;if(Lt)if(Array.isArray(Lt))for(let Gt=0;Gt<Lt.length;Gt++){let qt=Lt[Gt];le(qt,rt,J),lt.add(qt)}else le(Lt,rt,J),lt.add(Lt)}),S.pop(),f=null,lt},this.compileAsync=function(E,q,rt=null){let lt=this.compile(E,q,rt);return new Promise(J=>{function Lt(){if(lt.forEach(function(Gt){B.get(Gt).currentProgram.isReady()&&lt.delete(Gt)}),lt.size===0){J(E);return}setTimeout(Lt,10)}K.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let Ee=null;function _t(E){Ee&&Ee(E)}function bt(){pt.stop()}function Rt(){pt.start()}let pt=new Nl;pt.setAnimationLoop(_t),typeof self<"u"&&pt.setContext(self),this.setAnimationLoop=function(E){Ee=E,mt.setAnimationLoop(E),E===null?pt.stop():pt.start()},mt.addEventListener("sessionstart",bt),mt.addEventListener("sessionend",Rt),this.render=function(E,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(q),q=mt.getCamera()),E.isScene===!0&&E.onBeforeRender(M,E,q,z),f=Ot.get(E,S.length),f.init(q),S.push(f),Tt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),ht.setFromProjectionMatrix(Tt),It=this.localClippingEnabled,yt=St.init(this.clippingPlanes,It),p=vt.get(E,y.length),p.init(),y.push(p),mt.enabled===!0&&mt.isPresenting===!0){let Lt=M.xr.getDepthSensingMesh();Lt!==null&&nt(Lt,q,-1/0,M.sortObjects)}nt(E,q,0,M.sortObjects),p.finish(),M.sortObjects===!0&&p.sort(it,tt),N=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,N&&Wt.addToRenderList(p,E),this.info.render.frame++,yt===!0&&St.beginShadows();let rt=f.state.shadowsArray;Nt.render(rt,E,q),yt===!0&&St.endShadows(),this.info.autoReset===!0&&this.info.reset();let lt=p.opaque,J=p.transmissive;if(f.setupLights(),q.isArrayCamera){let Lt=q.cameras;if(J.length>0)for(let Gt=0,qt=Lt.length;Gt<qt;Gt++){let Yt=Lt[Gt];Ut(lt,J,E,Yt)}N&&Wt.render(E);for(let Gt=0,qt=Lt.length;Gt<qt;Gt++){let Yt=Lt[Gt];gt(p,E,Yt,Yt.viewport)}}else J.length>0&&Ut(lt,J,E,q),N&&Wt.render(E),gt(p,E,q);z!==null&&(x.updateMultisampleRenderTarget(z),x.updateRenderTargetMipmap(z)),E.isScene===!0&&E.onAfterRender(M,E,q),ce.resetDefaultState(),w=-1,b=null,S.pop(),S.length>0?(f=S[S.length-1],yt===!0&&St.setGlobalState(M.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function nt(E,q,rt,lt){if(E.visible===!1)return;if(E.layers.test(q.layers)){if(E.isGroup)rt=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(q);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ht.intersectsSprite(E)){lt&&wt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Tt);let Gt=Q.update(E),qt=E.material;qt.visible&&p.push(E,Gt,qt,rt,wt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ht.intersectsObject(E))){let Gt=Q.update(E),qt=E.material;if(lt&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),wt.copy(E.boundingSphere.center)):(Gt.boundingSphere===null&&Gt.computeBoundingSphere(),wt.copy(Gt.boundingSphere.center)),wt.applyMatrix4(E.matrixWorld).applyMatrix4(Tt)),Array.isArray(qt)){let Yt=Gt.groups;for(let te=0,ie=Yt.length;te<ie;te++){let Zt=Yt[te],fe=qt[Zt.materialIndex];fe&&fe.visible&&p.push(E,Gt,fe,rt,wt.z,Zt)}}else qt.visible&&p.push(E,Gt,qt,rt,wt.z,null)}}let Lt=E.children;for(let Gt=0,qt=Lt.length;Gt<qt;Gt++)nt(Lt[Gt],q,rt,lt)}function gt(E,q,rt,lt){let J=E.opaque,Lt=E.transmissive,Gt=E.transparent;f.setupLightsView(rt),yt===!0&&St.setGlobalState(M.clippingPlanes,rt),lt&&A.viewport(D.copy(lt)),J.length>0&&Ht(J,q,rt),Lt.length>0&&Ht(Lt,q,rt),Gt.length>0&&Ht(Gt,q,rt),A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),A.setPolygonOffset(!1)}function Ut(E,q,rt,lt){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[lt.id]===void 0&&(f.state.transmissionRenderTarget[lt.id]=new pn(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float")?As:Un,minFilter:In,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));let Lt=f.state.transmissionRenderTarget[lt.id],Gt=lt.viewport||D;Lt.setSize(Gt.z,Gt.w);let qt=M.getRenderTarget();M.setRenderTarget(Lt),M.getClearColor(at),$=M.getClearAlpha(),$<1&&M.setClearColor(16777215,.5),M.clear(),N&&Wt.render(rt);let Yt=M.toneMapping;M.toneMapping=Kn;let te=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),f.setupLightsView(lt),yt===!0&&St.setGlobalState(M.clippingPlanes,lt),Ht(E,rt,lt),x.updateMultisampleRenderTarget(Lt),x.updateRenderTargetMipmap(Lt),K.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let Zt=0,fe=q.length;Zt<fe;Zt++){let ve=q[Zt],xe=ve.object,qe=ve.geometry,pe=ve.material,Jt=ve.group;if(pe.side===Rn&&xe.layers.test(lt.layers)){let Sn=pe.side;pe.side=Be,pe.needsUpdate=!0,P(xe,rt,lt,qe,pe,Jt),pe.side=Sn,pe.needsUpdate=!0,ie=!0}}ie===!0&&(x.updateMultisampleRenderTarget(Lt),x.updateRenderTargetMipmap(Lt))}M.setRenderTarget(qt),M.setClearColor(at,$),te!==void 0&&(lt.viewport=te),M.toneMapping=Yt}function Ht(E,q,rt){let lt=q.isScene===!0?q.overrideMaterial:null;for(let J=0,Lt=E.length;J<Lt;J++){let Gt=E[J],qt=Gt.object,Yt=Gt.geometry,te=lt===null?Gt.material:lt,ie=Gt.group;qt.layers.test(rt.layers)&&P(qt,q,rt,Yt,te,ie)}}function P(E,q,rt,lt,J,Lt){E.onBeforeRender(M,q,rt,lt,J,Lt),E.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),J.onBeforeRender(M,q,rt,lt,E,Lt),J.transparent===!0&&J.side===Rn&&J.forceSinglePass===!1?(J.side=Be,J.needsUpdate=!0,M.renderBufferDirect(rt,q,lt,J,E,Lt),J.side=Qn,J.needsUpdate=!0,M.renderBufferDirect(rt,q,lt,J,E,Lt),J.side=Rn):M.renderBufferDirect(rt,q,lt,J,E,Lt),E.onAfterRender(M,q,rt,lt,J,Lt)}function ft(E,q,rt){q.isScene!==!0&&(q=V);let lt=B.get(E),J=f.state.lights,Lt=f.state.shadowsArray,Gt=J.state.version,qt=Dt.getParameters(E,J.state,Lt,q,rt),Yt=Dt.getProgramCacheKey(qt),te=lt.programs;lt.environment=E.isMeshStandardMaterial?q.environment:null,lt.fog=q.fog,lt.envMap=(E.isMeshStandardMaterial?I:v).get(E.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&E.envMap===null?q.environmentRotation:E.envMapRotation,te===void 0&&(E.addEventListener("dispose",jt),te=new Map,lt.programs=te);let ie=te.get(Yt);if(ie!==void 0){if(lt.currentProgram===ie&&lt.lightsStateVersion===Gt)return Pt(E,qt),ie}else qt.uniforms=Dt.getUniforms(E),E.onBeforeCompile(qt,M),ie=Dt.acquireProgram(qt,Yt),te.set(Yt,ie),lt.uniforms=qt.uniforms;let Zt=lt.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Zt.clippingPlanes=St.uniform),Pt(E,qt),lt.needsLights=he(E),lt.lightsStateVersion=Gt,lt.needsLights&&(Zt.ambientLightColor.value=J.state.ambient,Zt.lightProbe.value=J.state.probe,Zt.directionalLights.value=J.state.directional,Zt.directionalLightShadows.value=J.state.directionalShadow,Zt.spotLights.value=J.state.spot,Zt.spotLightShadows.value=J.state.spotShadow,Zt.rectAreaLights.value=J.state.rectArea,Zt.ltc_1.value=J.state.rectAreaLTC1,Zt.ltc_2.value=J.state.rectAreaLTC2,Zt.pointLights.value=J.state.point,Zt.pointLightShadows.value=J.state.pointShadow,Zt.hemisphereLights.value=J.state.hemi,Zt.directionalShadowMap.value=J.state.directionalShadowMap,Zt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Zt.spotShadowMap.value=J.state.spotShadowMap,Zt.spotLightMatrix.value=J.state.spotLightMatrix,Zt.spotLightMap.value=J.state.spotLightMap,Zt.pointShadowMap.value=J.state.pointShadowMap,Zt.pointShadowMatrix.value=J.state.pointShadowMatrix),lt.currentProgram=ie,lt.uniformsList=null,ie}function xt(E){if(E.uniformsList===null){let q=E.currentProgram.getUniforms();E.uniformsList=Gi.seqWithValue(q.seq,E.uniforms)}return E.uniformsList}function Pt(E,q){let rt=B.get(E);rt.outputColorSpace=q.outputColorSpace,rt.batching=q.batching,rt.batchingColor=q.batchingColor,rt.instancing=q.instancing,rt.instancingColor=q.instancingColor,rt.instancingMorph=q.instancingMorph,rt.skinning=q.skinning,rt.morphTargets=q.morphTargets,rt.morphNormals=q.morphNormals,rt.morphColors=q.morphColors,rt.morphTargetsCount=q.morphTargetsCount,rt.numClippingPlanes=q.numClippingPlanes,rt.numIntersection=q.numClipIntersection,rt.vertexAlphas=q.vertexAlphas,rt.vertexTangents=q.vertexTangents,rt.toneMapping=q.toneMapping}function zt(E,q,rt,lt,J){q.isScene!==!0&&(q=V),x.resetTextureUnits();let Lt=q.fog,Gt=lt.isMeshStandardMaterial?q.environment:null,qt=z===null?M.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ns,Yt=(lt.isMeshStandardMaterial?I:v).get(lt.envMap||Gt),te=lt.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,ie=!!rt.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Zt=!!rt.morphAttributes.position,fe=!!rt.morphAttributes.normal,ve=!!rt.morphAttributes.color,xe=Kn;lt.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(xe=M.toneMapping);let qe=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,pe=qe!==void 0?qe.length:0,Jt=B.get(lt),Sn=f.state.lights;if(yt===!0&&(It===!0||E!==b)){let sn=E===b&&lt.id===w;St.setState(lt,E,sn)}let me=!1;lt.version===Jt.__version?(Jt.needsLights&&Jt.lightsStateVersion!==Sn.state.version||Jt.outputColorSpace!==qt||J.isBatchedMesh&&Jt.batching===!1||!J.isBatchedMesh&&Jt.batching===!0||J.isBatchedMesh&&Jt.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Jt.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Jt.instancing===!1||!J.isInstancedMesh&&Jt.instancing===!0||J.isSkinnedMesh&&Jt.skinning===!1||!J.isSkinnedMesh&&Jt.skinning===!0||J.isInstancedMesh&&Jt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Jt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Jt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Jt.instancingMorph===!1&&J.morphTexture!==null||Jt.envMap!==Yt||lt.fog===!0&&Jt.fog!==Lt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==St.numPlanes||Jt.numIntersection!==St.numIntersection)||Jt.vertexAlphas!==te||Jt.vertexTangents!==ie||Jt.morphTargets!==Zt||Jt.morphNormals!==fe||Jt.morphColors!==ve||Jt.toneMapping!==xe||Jt.morphTargetsCount!==pe)&&(me=!0):(me=!0,Jt.__version=lt.version);let cn=Jt.currentProgram;me===!0&&(cn=ft(lt,q,J));let Mi=!1,Ke=!1,ss=!1,ye=cn.getUniforms(),_n=Jt.uniforms;if(A.useProgram(cn.program)&&(Mi=!0,Ke=!0,ss=!0),lt.id!==w&&(w=lt.id,Ke=!0),Mi||b!==E){A.buffers.depth.getReversed()?(dt.copy(E.projectionMatrix),ou(dt),au(dt),ye.setValue(T,"projectionMatrix",dt)):ye.setValue(T,"projectionMatrix",E.projectionMatrix),ye.setValue(T,"viewMatrix",E.matrixWorldInverse);let kn=ye.map.cameraPosition;kn!==void 0&&kn.setValue(T,Et.setFromMatrixPosition(E.matrixWorld)),C.logarithmicDepthBuffer&&ye.setValue(T,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&ye.setValue(T,"isOrthographic",E.isOrthographicCamera===!0),b!==E&&(b=E,Ke=!0,ss=!0)}if(J.isSkinnedMesh){ye.setOptional(T,J,"bindMatrix"),ye.setOptional(T,J,"bindMatrixInverse");let sn=J.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),ye.setValue(T,"boneTexture",sn.boneTexture,x))}J.isBatchedMesh&&(ye.setOptional(T,J,"batchingTexture"),ye.setValue(T,"batchingTexture",J._matricesTexture,x),ye.setOptional(T,J,"batchingIdTexture"),ye.setValue(T,"batchingIdTexture",J._indirectTexture,x),ye.setOptional(T,J,"batchingColorTexture"),J._colorsTexture!==null&&ye.setValue(T,"batchingColorTexture",J._colorsTexture,x));let rs=rt.morphAttributes;if((rs.position!==void 0||rs.normal!==void 0||rs.color!==void 0)&&Kt.update(J,rt,cn),(Ke||Jt.receiveShadow!==J.receiveShadow)&&(Jt.receiveShadow=J.receiveShadow,ye.setValue(T,"receiveShadow",J.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(_n.envMap.value=Yt,_n.flipEnvMap.value=Yt.isCubeTexture&&Yt.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&q.environment!==null&&(_n.envMapIntensity.value=q.environmentIntensity),Ke&&(ye.setValue(T,"toneMappingExposure",M.toneMappingExposure),Jt.needsLights&&ee(_n,ss),Lt&&lt.fog===!0&&st.refreshFogUniforms(_n,Lt),st.refreshMaterialUniforms(_n,lt,O,W,f.state.transmissionRenderTarget[E.id]),Gi.upload(T,xt(Jt),_n,x)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(Gi.upload(T,xt(Jt),_n,x),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&ye.setValue(T,"center",J.center),ye.setValue(T,"modelViewMatrix",J.modelViewMatrix),ye.setValue(T,"normalMatrix",J.normalMatrix),ye.setValue(T,"modelMatrix",J.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){let sn=lt.uniformsGroups;for(let kn=0,Vn=sn.length;kn<Vn;kn++){let rc=sn[kn];X.update(rc,cn),X.bind(rc,cn)}}return cn}function ee(E,q){E.ambientLightColor.needsUpdate=q,E.lightProbe.needsUpdate=q,E.directionalLights.needsUpdate=q,E.directionalLightShadows.needsUpdate=q,E.pointLights.needsUpdate=q,E.pointLightShadows.needsUpdate=q,E.spotLights.needsUpdate=q,E.spotLightShadows.needsUpdate=q,E.rectAreaLights.needsUpdate=q,E.hemisphereLights.needsUpdate=q}function he(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(E,q,rt){B.get(E.texture).__webglTexture=q,B.get(E.depthTexture).__webglTexture=rt;let lt=B.get(E);lt.__hasExternalTextures=!0,lt.__autoAllocateDepthBuffer=rt===void 0,lt.__autoAllocateDepthBuffer||K.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),lt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,q){let rt=B.get(E);rt.__webglFramebuffer=q,rt.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(E,q=0,rt=0){z=E,L=q,R=rt;let lt=!0,J=null,Lt=!1,Gt=!1;if(E){let Yt=B.get(E);if(Yt.__useDefaultFramebuffer!==void 0)A.bindFramebuffer(T.FRAMEBUFFER,null),lt=!1;else if(Yt.__webglFramebuffer===void 0)x.setupRenderTarget(E);else if(Yt.__hasExternalTextures)x.rebindTextures(E,B.get(E.texture).__webglTexture,B.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Zt=E.depthTexture;if(Yt.__boundDepthTexture!==Zt){if(Zt!==null&&B.has(Zt)&&(E.width!==Zt.image.width||E.height!==Zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");x.setupDepthRenderbuffer(E)}}let te=E.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Gt=!0);let ie=B.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ie[q])?J=ie[q][rt]:J=ie[q],Lt=!0):E.samples>0&&x.useMultisampledRTT(E)===!1?J=B.get(E).__webglMultisampledFramebuffer:Array.isArray(ie)?J=ie[rt]:J=ie,D.copy(E.viewport),G.copy(E.scissor),et=E.scissorTest}else D.copy(ut).multiplyScalar(O).floor(),G.copy(ct).multiplyScalar(O).floor(),et=Ct;if(A.bindFramebuffer(T.FRAMEBUFFER,J)&&lt&&A.drawBuffers(E,J),A.viewport(D),A.scissor(G),A.setScissorTest(et),Lt){let Yt=B.get(E.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+q,Yt.__webglTexture,rt)}else if(Gt){let Yt=B.get(E.texture),te=q||0;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,Yt.__webglTexture,rt||0,te)}w=-1},this.readRenderTargetPixels=function(E,q,rt,lt,J,Lt,Gt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=B.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Gt!==void 0&&(qt=qt[Gt]),qt){A.bindFramebuffer(T.FRAMEBUFFER,qt);try{let Yt=E.texture,te=Yt.format,ie=Yt.type;if(!C.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!C.textureTypeReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=E.width-lt&&rt>=0&&rt<=E.height-J&&T.readPixels(q,rt,lt,J,Qt.convert(te),Qt.convert(ie),Lt)}finally{let Yt=z!==null?B.get(z).__webglFramebuffer:null;A.bindFramebuffer(T.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(E,q,rt,lt,J,Lt,Gt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=B.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Gt!==void 0&&(qt=qt[Gt]),qt){let Yt=E.texture,te=Yt.format,ie=Yt.type;if(!C.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!C.textureTypeReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=E.width-lt&&rt>=0&&rt<=E.height-J){A.bindFramebuffer(T.FRAMEBUFFER,qt);let Zt=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Zt),T.bufferData(T.PIXEL_PACK_BUFFER,Lt.byteLength,T.STREAM_READ),T.readPixels(q,rt,lt,J,Qt.convert(te),Qt.convert(ie),0);let fe=z!==null?B.get(z).__webglFramebuffer:null;A.bindFramebuffer(T.FRAMEBUFFER,fe);let ve=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await ru(T,ve,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Zt),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,Lt),T.deleteBuffer(Zt),T.deleteSync(ve),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,q=null,rt=0){E.isTexture!==!0&&(fs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,E=arguments[1]);let lt=Math.pow(2,-rt),J=Math.floor(E.image.width*lt),Lt=Math.floor(E.image.height*lt),Gt=q!==null?q.x:0,qt=q!==null?q.y:0;x.setTexture2D(E,0),T.copyTexSubImage2D(T.TEXTURE_2D,rt,0,0,Gt,qt,J,Lt),A.unbindTexture()},this.copyTextureToTexture=function(E,q,rt=null,lt=null,J=0){E.isTexture!==!0&&(fs("WebGLRenderer: copyTextureToTexture function signature has changed."),lt=arguments[0]||null,E=arguments[1],q=arguments[2],J=arguments[3]||0,rt=null);let Lt,Gt,qt,Yt,te,ie,Zt,fe,ve,xe=E.isCompressedTexture?E.mipmaps[J]:E.image;rt!==null?(Lt=rt.max.x-rt.min.x,Gt=rt.max.y-rt.min.y,qt=rt.isBox3?rt.max.z-rt.min.z:1,Yt=rt.min.x,te=rt.min.y,ie=rt.isBox3?rt.min.z:0):(Lt=xe.width,Gt=xe.height,qt=xe.depth||1,Yt=0,te=0,ie=0),lt!==null?(Zt=lt.x,fe=lt.y,ve=lt.z):(Zt=0,fe=0,ve=0);let qe=Qt.convert(q.format),pe=Qt.convert(q.type),Jt;q.isData3DTexture?(x.setTexture3D(q,0),Jt=T.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(x.setTexture2DArray(q,0),Jt=T.TEXTURE_2D_ARRAY):(x.setTexture2D(q,0),Jt=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,q.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,q.unpackAlignment);let Sn=T.getParameter(T.UNPACK_ROW_LENGTH),me=T.getParameter(T.UNPACK_IMAGE_HEIGHT),cn=T.getParameter(T.UNPACK_SKIP_PIXELS),Mi=T.getParameter(T.UNPACK_SKIP_ROWS),Ke=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,xe.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,xe.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Yt),T.pixelStorei(T.UNPACK_SKIP_ROWS,te),T.pixelStorei(T.UNPACK_SKIP_IMAGES,ie);let ss=E.isDataArrayTexture||E.isData3DTexture,ye=q.isDataArrayTexture||q.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let _n=B.get(E),rs=B.get(q),sn=B.get(_n.__renderTarget),kn=B.get(rs.__renderTarget);A.bindFramebuffer(T.READ_FRAMEBUFFER,sn.__webglFramebuffer),A.bindFramebuffer(T.DRAW_FRAMEBUFFER,kn.__webglFramebuffer);for(let Vn=0;Vn<qt;Vn++)ss&&T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,B.get(E).__webglTexture,J,ie+Vn),E.isDepthTexture?(ye&&T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,B.get(q).__webglTexture,J,ve+Vn),T.blitFramebuffer(Yt,te,Lt,Gt,Zt,fe,Lt,Gt,T.DEPTH_BUFFER_BIT,T.NEAREST)):ye?T.copyTexSubImage3D(Jt,J,Zt,fe,ve+Vn,Yt,te,Lt,Gt):T.copyTexSubImage2D(Jt,J,Zt,fe,ve+Vn,Yt,te,Lt,Gt);A.bindFramebuffer(T.READ_FRAMEBUFFER,null),A.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else ye?E.isDataTexture||E.isData3DTexture?T.texSubImage3D(Jt,J,Zt,fe,ve,Lt,Gt,qt,qe,pe,xe.data):q.isCompressedArrayTexture?T.compressedTexSubImage3D(Jt,J,Zt,fe,ve,Lt,Gt,qt,qe,xe.data):T.texSubImage3D(Jt,J,Zt,fe,ve,Lt,Gt,qt,qe,pe,xe):E.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,J,Zt,fe,Lt,Gt,qe,pe,xe.data):E.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,J,Zt,fe,xe.width,xe.height,qe,xe.data):T.texSubImage2D(T.TEXTURE_2D,J,Zt,fe,Lt,Gt,qe,pe,xe);T.pixelStorei(T.UNPACK_ROW_LENGTH,Sn),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,me),T.pixelStorei(T.UNPACK_SKIP_PIXELS,cn),T.pixelStorei(T.UNPACK_SKIP_ROWS,Mi),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Ke),J===0&&q.generateMipmaps&&T.generateMipmap(Jt),A.unbindTexture()},this.copyTextureToTexture3D=function(E,q,rt=null,lt=null,J=0){return E.isTexture!==!0&&(fs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),rt=arguments[0]||null,lt=arguments[1]||null,E=arguments[2],q=arguments[3],J=arguments[4]||0),fs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,q,rt,lt,J)},this.initRenderTarget=function(E){B.get(E).__webglFramebuffer===void 0&&x.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?x.setTextureCube(E,0):E.isData3DTexture?x.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?x.setTexture2DArray(E,0):x.setTexture2D(E,0),A.unbindTexture()},this.resetState=function(){L=0,R=0,z=null,A.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}},vr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new re(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ji=class extends We{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ze,this.environmentIntensity=1,this.environmentRotation=new Ze,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Qi=class extends Ye{constructor(t=null,e=1,n=1,s,r,o,a,c,l=en,u=en,d,m){super(null,o,a,c,l,u,s,r,d,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xr=class extends nn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Fi=new ge,al=new ge,$s=[],cl=new Fn,n0=new ge,hs=new be,us=new di,yr=class extends be{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,n0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fi),cl.copy(t.boundingBox).applyMatrix4(Fi),this.boundingBox.union(cl)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fi),us.copy(t.boundingSphere).applyMatrix4(Fi),this.boundingSphere.union(us)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(hs.geometry=this.geometry,hs.material=this.material,hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),us.copy(this.boundingSphere),us.applyMatrix4(n),t.ray.intersectsSphere(us)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fi),al.multiplyMatrices(n,Fi),hs.matrixWorld=al,hs.raycast(t,$s);for(let o=0,a=$s.length;o<a;o++){let c=$s[o];c.instanceId=r,c.object=this,e.push(c)}$s.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new xr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qi(new Float32Array(s*this.count),s,this.count,Za,xn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Mr=class extends Ye{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},on=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],m=n[s+1]-u,h=(o-u)/m;return(s+h)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new At:new H);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new H,s=[],r=[],o=[],a=new H,c=new ge;for(let h=0;h<=t;h++){let g=h/t;s[h]=this.getTangentAt(g,new H)}r[0]=new H,o[0]=new H;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),m=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),m<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(De(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(c.makeRotationAxis(a,g))}o[h].crossVectors(s[h],r[h])}if(e===!0){let h=Math.acos(De(r[0].dot(r[t]),-1,1));h/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(h=-h);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],h*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},bs=class extends on{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new At){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),m=c-this.aX,h=l-this.aY;c=m*u-h*d+this.aX,l=m*d+h*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ma=class extends bs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function tc(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,d){let m=(o-r)/l-(a-r)/(l+u)+(a-o)/u,h=(a-o)/u-(c-o)/(u+d)+(c-a)/d;m*=u,h*=u,s(o,a,m,h)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ks=new H,go=new tc,_o=new tc,vo=new tc,Sa=class extends on{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Ks.subVectors(s[0],s[1]).add(s[0]),l=Ks);let d=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Ks.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ks),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),h),_=Math.pow(d.distanceToSquared(m),h),p=Math.pow(m.distanceToSquared(u),h);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),go.initNonuniformCatmullRom(l.x,d.x,m.x,u.x,g,_,p),_o.initNonuniformCatmullRom(l.y,d.y,m.y,u.y,g,_,p),vo.initNonuniformCatmullRom(l.z,d.z,m.z,u.z,g,_,p)}else this.curveType==="catmullrom"&&(go.initCatmullRom(l.x,d.x,m.x,u.x,this.tension),_o.initCatmullRom(l.y,d.y,m.y,u.y,this.tension),vo.initCatmullRom(l.z,d.z,m.z,u.z,this.tension));return n.set(go.calc(c),_o.calc(c),vo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ll(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function i0(i,t){let e=1-i;return e*e*t}function s0(i,t){return 2*(1-i)*i*t}function r0(i,t){return i*i*t}function _s(i,t,e,n){return i0(i,t)+s0(i,e)+r0(i,n)}function o0(i,t){let e=1-i;return e*e*e*t}function a0(i,t){let e=1-i;return 3*e*e*i*t}function c0(i,t){return 3*(1-i)*i*i*t}function l0(i,t){return i*i*i*t}function vs(i,t,e,n,s){return o0(i,t)+a0(i,e)+c0(i,n)+l0(i,s)}var Sr=class extends on{constructor(t=new At,e=new At,n=new At,s=new At){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new At){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vs(t,s.x,r.x,o.x,a.x),vs(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ba=class extends on{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vs(t,s.x,r.x,o.x,a.x),vs(t,s.y,r.y,o.y,a.y),vs(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},br=class extends on{constructor(t=new At,e=new At){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new At){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new At){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ta=class extends on{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Tr=class extends on{constructor(t=new At,e=new At,n=new At){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new At){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(_s(t,s.x,r.x,o.x),_s(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ea=class extends on{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(_s(t,s.x,r.x,o.x),_s(t,s.y,r.y,o.y),_s(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Er=class extends on{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new At){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(ll(a,c.x,l.x,u.x,d.x),ll(a,c.y,l.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new At().fromArray(s))}return this}},wa=Object.freeze({__proto__:null,ArcCurve:Ma,CatmullRomCurve3:Sa,CubicBezierCurve:Sr,CubicBezierCurve3:ba,EllipseCurve:bs,LineCurve:br,LineCurve3:Ta,QuadraticBezierCurve:Tr,QuadraticBezierCurve3:Ea,SplineCurve:Er}),Aa=class extends on{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new wa[s.type]().fromJSON(s))}return this}},wr=class extends Aa{constructor(t){super(),this.type="Path",this.currentPoint=new At,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new br(this.currentPoint.clone(),new At(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Tr(this.currentPoint.clone(),new At(t,e),new At(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Sr(this.currentPoint.clone(),new At(t,e),new At(n,s),new At(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Er(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new bs(t,e,n,s,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Mn=class i extends Ae{constructor(t=[new At(0,-.5),new At(.5,0),new At(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=De(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/e,d=new H,m=new At,h=new H,g=new H,_=new H,p=0,f=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,h.x=f*1,h.y=-p,h.z=f*0,_.copy(h),h.normalize(),c.push(h.x,h.y,h.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:p=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,h.x=f*1,h.y=-p,h.z=f*0,g.copy(h),h.x+=_.x,h.y+=_.y,h.z+=_.z,h.normalize(),c.push(h.x,h.y,h.z),_.copy(g)}for(let y=0;y<=e;y++){let S=n+y*u*s,M=Math.sin(S),k=Math.cos(S);for(let L=0;L<=t.length-1;L++){d.x=t[L].x*M,d.y=t[L].y,d.z=t[L].x*k,o.push(d.x,d.y,d.z),m.x=y/e,m.y=L/(t.length-1),a.push(m.x,m.y);let R=c[3*L+0]*M,z=c[3*L+1],w=c[3*L+0]*k;l.push(R,z,w)}}for(let y=0;y<e;y++)for(let S=0;S<t.length-1;S++){let M=S+y*t.length,k=M,L=M+t.length,R=M+t.length+1,z=M+1;r.push(k,L,z),r.push(R,z,L)}this.setIndex(r),this.setAttribute("position",new oe(o,3)),this.setAttribute("uv",new oe(a,2)),this.setAttribute("normal",new oe(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ts=class i extends Ae{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new H,u=new At;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,m=3;d<=e;d++,m+=3){let h=n+d/e*s;l.x=t*Math.cos(h),l.y=t*Math.sin(h),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[m]/t+1)/2,u.y=(o[m+1]/t+1)/2,c.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(a,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ze=class i extends Ae{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],m=[],h=[],g=0,_=[],p=n/2,f=0;y(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new oe(d,3)),this.setAttribute("normal",new oe(m,3)),this.setAttribute("uv",new oe(h,2));function y(){let M=new H,k=new H,L=0,R=(e-t)/n;for(let z=0;z<=r;z++){let w=[],b=z/r,D=b*(e-t)+t;for(let G=0;G<=s;G++){let et=G/s,at=et*c+a,$=Math.sin(at),U=Math.cos(at);k.x=D*$,k.y=-b*n+p,k.z=D*U,d.push(k.x,k.y,k.z),M.set($,R,U).normalize(),m.push(M.x,M.y,M.z),h.push(et,1-b),w.push(g++)}_.push(w)}for(let z=0;z<s;z++)for(let w=0;w<r;w++){let b=_[w][z],D=_[w+1][z],G=_[w+1][z+1],et=_[w][z+1];(t>0||w!==0)&&(u.push(b,D,et),L+=3),(e>0||w!==r-1)&&(u.push(D,G,et),L+=3)}l.addGroup(f,L,0),f+=L}function S(M){let k=g,L=new At,R=new H,z=0,w=M===!0?t:e,b=M===!0?1:-1;for(let G=1;G<=s;G++)d.push(0,p*b,0),m.push(0,b,0),h.push(.5,.5),g++;let D=g;for(let G=0;G<=s;G++){let at=G/s*c+a,$=Math.cos(at),U=Math.sin(at);R.x=w*U,R.y=p*b,R.z=w*$,d.push(R.x,R.y,R.z),m.push(0,b,0),L.x=$*.5+.5,L.y=U*.5*b+.5,h.push(L.x,L.y),g++}for(let G=0;G<s;G++){let et=k+G,at=D+G;M===!0?u.push(at,at+1,et):u.push(at+1,at,et),z+=3}l.addGroup(f,z,M===!0?1:2),f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ar=class i extends ze{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var $e=class extends wr{constructor(t){super(t),this.uuid=xi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new wr().fromJSON(s))}return this}},h0={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=kl(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,d,m,h;if(n&&(r=m0(i,t,r,e)),i.length>80*e){a=l=i[0],c=u=i[1];for(let g=e;g<s;g+=e)d=i[g],m=i[g+1],d<a&&(a=d),m<c&&(c=m),d>l&&(l=d),m>u&&(u=m);h=Math.max(l-a,u-c),h=h!==0?32767/h:0}return Ts(r,o,e,a,c,h,0),o}};function kl(i,t,e,n,s){let r,o;if(s===w0(i,t,e,n)>0)for(r=t;r<e;r+=n)o=hl(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=hl(r,i[r],i[r+1],o);return o&&zr(o,o.next)&&(ws(o),o=o.next),o}function gi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(zr(e,e.next)||Te(e.prev,e,e.next)===0)){if(ws(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ts(i,t,e,n,s,r,o){if(!i)return;!o&&r&&y0(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?f0(i,n,s,r):u0(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),ws(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=d0(gi(i),t,e),Ts(i,t,e,n,s,r,2)):o===2&&p0(i,t,e,n,s,r):Ts(gi(i),t,e,n,s,r,1);break}}}function u0(i){let t=i.prev,e=i,n=i.next;if(Te(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=s<r?s<o?s:o:r<o?r:o,d=a<c?a<l?a:l:c<l?c:l,m=s>r?s>o?s:o:r>o?r:o,h=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=m&&g.y>=d&&g.y<=h&&zi(s,a,r,c,o,l,g.x,g.y)&&Te(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function f0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Te(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,d=r.y,m=o.y,h=a<c?a<l?a:l:c<l?c:l,g=u<d?u<m?u:m:d<m?d:m,_=a>c?a>l?a:l:c>l?c:l,p=u>d?u>m?u:m:d>m?d:m,f=Ca(h,g,t,e,n),y=Ca(_,p,t,e,n),S=i.prevZ,M=i.nextZ;for(;S&&S.z>=f&&M&&M.z<=y;){if(S.x>=h&&S.x<=_&&S.y>=g&&S.y<=p&&S!==s&&S!==o&&zi(a,u,c,d,l,m,S.x,S.y)&&Te(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=h&&M.x<=_&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&zi(a,u,c,d,l,m,M.x,M.y)&&Te(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=f;){if(S.x>=h&&S.x<=_&&S.y>=g&&S.y<=p&&S!==s&&S!==o&&zi(a,u,c,d,l,m,S.x,S.y)&&Te(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=y;){if(M.x>=h&&M.x<=_&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&zi(a,u,c,d,l,m,M.x,M.y)&&Te(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function d0(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!zr(s,r)&&Vl(s,n,n.next,r)&&Es(s,r)&&Es(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ws(n),ws(n.next),n=i=r),n=n.next}while(n!==i);return gi(n)}function p0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&b0(o,a)){let c=Hl(o,a);o=gi(o,o.next),c=gi(c,c.next),Ts(o,t,e,n,s,r,0),Ts(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function m0(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=kl(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(S0(l));for(s.sort(g0),r=0;r<s.length;r++)e=_0(s[r],e);return e}function g0(i,t){return i.x-t.x}function _0(i,t){let e=v0(i,t);if(!e)return t;let n=Hl(e,i);return gi(n,n.next),gi(e,e.next)}function v0(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let m=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=r&&m>n&&(n=m,s=e.x<e.next.x?e:e.next,m===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,u=1/0,d;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&zi(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),Es(e,i)&&(d<u||d===u&&(e.x>s.x||e.x===s.x&&x0(s,e)))&&(s=e,u=d)),e=e.next;while(e!==a);return s}function x0(i,t){return Te(i.prev,i,t.prev)<0&&Te(t.next,i,i.next)<0}function y0(i,t,e,n){let s=i;do s.z===0&&(s.z=Ca(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,M0(s)}function M0(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function Ca(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function S0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function zi(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function b0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!T0(i,t)&&(Es(i,t)&&Es(t,i)&&E0(i,t)&&(Te(i.prev,i,t.prev)||Te(i,t.prev,t))||zr(i,t)&&Te(i.prev,i,i.next)>0&&Te(t.prev,t,t.next)>0)}function Te(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function zr(i,t){return i.x===t.x&&i.y===t.y}function Vl(i,t,e,n){let s=Qs(Te(i,t,e)),r=Qs(Te(i,t,n)),o=Qs(Te(e,n,i)),a=Qs(Te(e,n,t));return!!(s!==r&&o!==a||s===0&&js(i,e,t)||r===0&&js(i,n,t)||o===0&&js(e,i,n)||a===0&&js(e,t,n))}function js(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Qs(i){return i>0?1:i<0?-1:0}function T0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Vl(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Es(i,t){return Te(i.prev,i,i.next)<0?Te(i,t,i.next)>=0&&Te(i,i.prev,t)>=0:Te(i,t,i.prev)<0||Te(i,i.next,t)<0}function E0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Hl(i,t){let e=new Ra(i.i,i.x,i.y),n=new Ra(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function hl(i,t,e,n){let s=new Ra(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ws(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ra(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function w0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var jn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ul(t),fl(n,t);let o=t.length;e.forEach(ul);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,fl(n,e[c]);let a=h0.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function ul(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function fl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var mn=class i extends Ae{constructor(t=new $e([new At(.5,.5),new At(-.5,.5),new At(-.5,-.5),new At(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new oe(s,3)),this.setAttribute("uv",new oe(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,m=e.bevelEnabled!==void 0?e.bevelEnabled:!0,h=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:h-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:A0,S,M=!1,k,L,R,z;f&&(S=f.getSpacedPoints(u),M=!0,m=!1,k=f.computeFrenetFrames(u,!1),L=new H,R=new H,z=new H),m||(p=0,h=0,g=0,_=0);let w=a.extractPoints(l),b=w.shape,D=w.holes;if(!jn.isClockWise(b)){b=b.reverse();for(let N=0,j=D.length;N<j;N++){let T=D[N];jn.isClockWise(T)&&(D[N]=T.reverse())}}let et=jn.triangulateShape(b,D),at=b;for(let N=0,j=D.length;N<j;N++){let T=D[N];b=b.concat(T)}function $(N,j,T){return j||console.error("THREE.ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(j,T)}let U=b.length,W=et.length;function O(N,j,T){let Z,K,C,A=N.x-j.x,F=N.y-j.y,B=T.x-N.x,x=T.y-N.y,v=A*A+F*F,I=A*x-F*B;if(Math.abs(I)>Number.EPSILON){let Y=Math.sqrt(v),ot=Math.sqrt(B*B+x*x),Q=j.x-F/Y,Dt=j.y+A/Y,st=T.x-x/ot,vt=T.y+B/ot,Ot=((st-Q)*x-(vt-Dt)*B)/(A*x-F*B);Z=Q+A*Ot-N.x,K=Dt+F*Ot-N.y;let St=Z*Z+K*K;if(St<=2)return new At(Z,K);C=Math.sqrt(St/2)}else{let Y=!1;A>Number.EPSILON?B>Number.EPSILON&&(Y=!0):A<-Number.EPSILON?B<-Number.EPSILON&&(Y=!0):Math.sign(F)===Math.sign(x)&&(Y=!0),Y?(Z=-F,K=A,C=Math.sqrt(v)):(Z=A,K=F,C=Math.sqrt(v/2))}return new At(Z/C,K/C)}let it=[];for(let N=0,j=at.length,T=j-1,Z=N+1;N<j;N++,T++,Z++)T===j&&(T=0),Z===j&&(Z=0),it[N]=O(at[N],at[T],at[Z]);let tt=[],ut,ct=it.concat();for(let N=0,j=D.length;N<j;N++){let T=D[N];ut=[];for(let Z=0,K=T.length,C=K-1,A=Z+1;Z<K;Z++,C++,A++)C===K&&(C=0),A===K&&(A=0),ut[Z]=O(T[Z],T[C],T[A]);tt.push(ut),ct=ct.concat(ut)}for(let N=0;N<p;N++){let j=N/p,T=h*Math.cos(j*Math.PI/2),Z=g*Math.sin(j*Math.PI/2)+_;for(let K=0,C=at.length;K<C;K++){let A=$(at[K],it[K],Z);dt(A.x,A.y,-T)}for(let K=0,C=D.length;K<C;K++){let A=D[K];ut=tt[K];for(let F=0,B=A.length;F<B;F++){let x=$(A[F],ut[F],Z);dt(x.x,x.y,-T)}}}let Ct=g+_;for(let N=0;N<U;N++){let j=m?$(b[N],ct[N],Ct):b[N];M?(R.copy(k.normals[0]).multiplyScalar(j.x),L.copy(k.binormals[0]).multiplyScalar(j.y),z.copy(S[0]).add(R).add(L),dt(z.x,z.y,z.z)):dt(j.x,j.y,0)}for(let N=1;N<=u;N++)for(let j=0;j<U;j++){let T=m?$(b[j],ct[j],Ct):b[j];M?(R.copy(k.normals[N]).multiplyScalar(T.x),L.copy(k.binormals[N]).multiplyScalar(T.y),z.copy(S[N]).add(R).add(L),dt(z.x,z.y,z.z)):dt(T.x,T.y,d/u*N)}for(let N=p-1;N>=0;N--){let j=N/p,T=h*Math.cos(j*Math.PI/2),Z=g*Math.sin(j*Math.PI/2)+_;for(let K=0,C=at.length;K<C;K++){let A=$(at[K],it[K],Z);dt(A.x,A.y,d+T)}for(let K=0,C=D.length;K<C;K++){let A=D[K];ut=tt[K];for(let F=0,B=A.length;F<B;F++){let x=$(A[F],ut[F],Z);M?dt(x.x,x.y+S[u-1].y,S[u-1].x+T):dt(x.x,x.y,d+T)}}}ht(),yt();function ht(){let N=s.length/3;if(m){let j=0,T=U*j;for(let Z=0;Z<W;Z++){let K=et[Z];Tt(K[2]+T,K[1]+T,K[0]+T)}j=u+p*2,T=U*j;for(let Z=0;Z<W;Z++){let K=et[Z];Tt(K[0]+T,K[1]+T,K[2]+T)}}else{for(let j=0;j<W;j++){let T=et[j];Tt(T[2],T[1],T[0])}for(let j=0;j<W;j++){let T=et[j];Tt(T[0]+U*u,T[1]+U*u,T[2]+U*u)}}n.addGroup(N,s.length/3-N,0)}function yt(){let N=s.length/3,j=0;It(at,j),j+=at.length;for(let T=0,Z=D.length;T<Z;T++){let K=D[T];It(K,j),j+=K.length}n.addGroup(N,s.length/3-N,1)}function It(N,j){let T=N.length;for(;--T>=0;){let Z=T,K=T-1;K<0&&(K=N.length-1);for(let C=0,A=u+p*2;C<A;C++){let F=U*C,B=U*(C+1),x=j+Z+F,v=j+K+F,I=j+K+B,Y=j+Z+B;Et(x,v,I,Y)}}}function dt(N,j,T){c.push(N),c.push(j),c.push(T)}function Tt(N,j,T){wt(N),wt(j),wt(T);let Z=s.length/3,K=y.generateTopUV(n,s,Z-3,Z-2,Z-1);V(K[0]),V(K[1]),V(K[2])}function Et(N,j,T,Z){wt(N),wt(j),wt(Z),wt(j),wt(T),wt(Z);let K=s.length/3,C=y.generateSideWallUV(n,s,K-6,K-3,K-2,K-1);V(C[0]),V(C[1]),V(C[3]),V(C[1]),V(C[2]),V(C[3])}function wt(N){s.push(c[N*3+0]),s.push(c[N*3+1]),s.push(c[N*3+2])}function V(N){r.push(N.x),r.push(N.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return C0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new wa[s.type]().fromJSON(s)),new i(n,t.options)}},A0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],u=t[s*3+1];return[new At(r,o),new At(a,c),new At(l,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],d=t[n*3+2],m=t[s*3],h=t[s*3+1],g=t[s*3+2],_=t[r*3],p=t[r*3+1],f=t[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new At(o,1-c),new At(l,1-d),new At(m,1-g),new At(_,1-f)]:[new At(a,1-c),new At(u,1-d),new At(h,1-g),new At(p,1-f)]}};function C0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Cr=class i extends Ae{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],d=t,m=(e-t)/s,h=new H,g=new At;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){let f=r+p/n*o;h.x=d*Math.cos(f),h.y=d*Math.sin(f),c.push(h.x,h.y,h.z),l.push(0,0,1),g.x=(h.x/e+1)/2,g.y=(h.y/e+1)/2,u.push(g.x,g.y)}d+=m}for(let _=0;_<s;_++){let p=_*(n+1);for(let f=0;f<n;f++){let y=f+p,S=y,M=y+n+1,k=y+n+2,L=y+1;a.push(S,M,L),a.push(M,k,L)}}this.setIndex(a),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Rr=class i extends Ae{constructor(t=new $e([new At(0,.5),new At(-.5,-.5),new At(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new oe(s,3)),this.setAttribute("normal",new oe(r,3)),this.setAttribute("uv",new oe(o,2));function l(u){let d=s.length/3,m=u.extractPoints(e),h=m.shape,g=m.holes;jn.isClockWise(h)===!1&&(h=h.reverse());for(let p=0,f=g.length;p<f;p++){let y=g[p];jn.isClockWise(y)===!0&&(g[p]=y.reverse())}let _=jn.triangulateShape(h,g);for(let p=0,f=g.length;p<f;p++){let y=g[p];h=h.concat(y)}for(let p=0,f=h.length;p<f;p++){let y=h[p];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let p=0,f=_.length;p<f;p++){let y=_[p],S=y[0]+d,M=y[1]+d,k=y[2]+d;n.push(S,M,k),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return R0(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function R0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ei=class i extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new H,m=new H,h=[],g=[],_=[],p=[];for(let f=0;f<=n;f++){let y=[],S=f/n,M=0;f===0&&o===0?M=.5/e:f===n&&c===Math.PI&&(M=-.5/e);for(let k=0;k<=e;k++){let L=k/e;d.x=-t*Math.cos(s+L*r)*Math.sin(o+S*a),d.y=t*Math.cos(o+S*a),d.z=t*Math.sin(s+L*r)*Math.sin(o+S*a),g.push(d.x,d.y,d.z),m.copy(d).normalize(),_.push(m.x,m.y,m.z),p.push(L+M,1-S),y.push(l++)}u.push(y)}for(let f=0;f<n;f++)for(let y=0;y<e;y++){let S=u[f][y+1],M=u[f][y],k=u[f+1][y],L=u[f+1][y+1];(f!==0||o>0)&&h.push(S,M,L),(f!==n-1||c<Math.PI)&&h.push(M,k,L)}this.setIndex(h),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ke=class i extends Ae{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new H,d=new H,m=new H;for(let h=0;h<=n;h++)for(let g=0;g<=s;g++){let _=g/s*r,p=h/n*Math.PI*2;d.x=(t+e*Math.cos(p))*Math.cos(_),d.y=(t+e*Math.cos(p))*Math.sin(_),d.z=e*Math.sin(p),a.push(d.x,d.y,d.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),m.subVectors(d,u).normalize(),c.push(m.x,m.y,m.z),l.push(g/s),l.push(h/n)}for(let h=1;h<=n;h++)for(let g=1;g<=s;g++){let _=(s+1)*h+g-1,p=(s+1)*(h-1)+g-1,f=(s+1)*(h-1)+g,y=(s+1)*h+g;o.push(_,p,y),o.push(p,f,y)}this.setIndex(o),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ir=class extends pi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Il,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function tr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function I0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var es=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ia=class extends es{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hc,endingEnd:hc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case uc:r=t,a=2*e-n;break;case fc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case uc:o=t,c=2*n-e;break;case fc:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,m=this._weightPrev,h=this._weightNext,g=(n-e)/(s-e),_=g*g,p=_*g,f=-m*p+2*m*_-m*g,y=(1+m)*p+(-1.5-2*m)*_+(-.5+m)*g+1,S=(-1-h)*p+(1.5+h)*_+.5*g,M=h*p-h*_;for(let k=0;k!==a;++k)r[k]=f*o[u+k]+y*o[l+k]+S*o[c+k]+M*o[d+k];return r}},Pa=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),d=1-u;for(let m=0;m!==a;++m)r[m]=o[l+m]*d+o[c+m]*u;return r}},La=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},gn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=tr(e,this.TimeBufferType),this.values=tr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:tr(t.times,Array),values:tr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new La(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ia(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case or:e=this.InterpolantFactoryMethodDiscrete;break;case sa:e=this.InterpolantFactoryMethodLinear;break;case Hr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return or;case this.InterpolantFactoryMethodLinear:return sa;case this.InterpolantFactoryMethodSmooth:return Hr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&I0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Hr,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*n,m=d-n,h=d+n;for(let g=0;g!==n;++g){let _=e[d+g];if(_!==e[m+g]||_!==e[h+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,m=o*n;for(let h=0;h!==n;++h)e[m+h]=e[d+h]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=sa;var _i=class extends gn{constructor(t,e,n){super(t,e,n)}};_i.prototype.ValueTypeName="bool";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=or;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends gn{};Da.prototype.ValueTypeName="color";var Ua=class extends gn{};Ua.prototype.ValueTypeName="number";var Na=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)Ue.slerpFlat(r,0,o,l-a,o,l,c);return r}},Pr=class extends gn{InterpolantFactoryMethodLinear(t){return new Na(this.times,this.values,this.getValueSize(),t)}};Pr.prototype.ValueTypeName="quaternion";Pr.prototype.InterpolantFactoryMethodSmooth=void 0;var vi=class extends gn{constructor(t,e,n){super(t,e,n)}};vi.prototype.ValueTypeName="string";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=or;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends gn{};Fa.prototype.ValueTypeName="vector";var Oa=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,m=l.length;d<m;d+=2){let h=l[d],g=l[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null}}},P0=new Oa,Ba=class{constructor(t){this.manager=t!==void 0?t:P0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ba.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lr=class extends We{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Dr=class extends Lr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},xo=new ge,dl=new H,pl=new H,za=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ss,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;dl.setFromMatrixPosition(t.matrixWorld),e.position.copy(dl),pl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pl),e.updateMatrixWorld(),xo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ka=class extends za{constructor(){super(new $i(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ur=class extends Lr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.shadow=new ka}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ec="\\[\\]\\.:\\/",L0=new RegExp("["+ec+"]","g"),nc="[^"+ec+"]",D0="[^"+ec.replace("\\.","")+"]",U0=/((?:WC+[\/:])*)/.source.replace("WC",nc),N0=/(WCOD+)?/.source.replace("WCOD",D0),F0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nc),O0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nc),B0=new RegExp("^"+U0+N0+F0+O0+"$"),z0=["material","materials","bones","map"],Va=class{constructor(t,e,n){let s=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(L0,"")}static parseTrackName(t){let e=B0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);z0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=Va;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Y0=new Float32Array(1);var ml=new ge,Nr=class{constructor(t,e,n=0,s=1/0){this.ray=new ur(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ms,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ml.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ml),this}intersectObject(t,e=!0,n=[]){return Ha(t,this,n,e),n.sort(gl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ha(t[s],this,n,e);return n.sort(gl),n}};function gl(i,t){return i.distance-t.distance}function Ha(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Ha(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ga}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ga);var kr=Object.freeze({low:{name:"\u4F4E",maxPixels:85e4,dpr:1,shadow:1024,samples:0,ao:0,detail:18},medium:{name:"\u4E2D",maxPixels:165e4,dpr:1.35,shadow:2048,samples:0,ao:3,detail:36},high:{name:"\u9AD8",maxPixels:31e5,dpr:1.75,shadow:3072,samples:2,ao:6,detail:62}});function ic(i,t,e){let n=Object.hasOwn(kr,i)?i:t?"medium":"high";return e<3072?"low":n}function Gl(i,t,e,n,s){return Math.min(n,i.dpr,Math.sqrt(i.maxPixels/(t*e)),s/Math.max(t,e))}function Wl(i,t,e){let n=e?30:60;return t<n*.79?Math.max(.6,i-.14):t>n*.95?Math.min(1,i+.07):i}function Xl(i){let t={alpha:!1,antialias:!1,depth:!0,stencil:!1,powerPreference:"high-performance"};try{let e=i.getContext("webgl2",t);if(e&&!e.isContextLost())return e}catch{}try{return i.getContext("webgl2")}catch{return null}}function Cs(i){document.body.classList.remove("clean","compare","bird","locked"),document.body.classList.add("fallback");let t=document.getElementById("guide");t.open&&t.close(),document.getElementById("loading").hidden=!0;let e=document.getElementById("offline");e.hidden=!1,document.getElementById("reason").textContent=i;let n=[["\u90F5\u653F\u7E3D\u5C40","start"],["\u906E\u6253\u9053\u53E3","chater"],["\u535C\u516C\u78BC\u982D","pier"]],s=document.getElementById("still"),r=document.getElementById("stillViews");r.replaceChildren();for(let[o,a]of n){let c=document.createElement("button");c.textContent=o,c.onclick=()=>{s.src="./dist/"+a+".webp",s.alt=o+"\u8857\u666F\u6A21\u578B\u622A\u5716";for(let l of r.children)l.setAttribute("aria-pressed",String(l===c))},r.append(c)}r.firstChild.click(),document.getElementById("retry").onclick=()=>{let o=new URL(location.href);o.searchParams.set("quality","low"),location.replace(o.href)}}function k0(){let t=new Uint8Array(1048576),e=487231,n=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,s=new Float32Array(512*512);for(let a=0;a<s.length;a++)s[a]=n()-.5;function r(a,c,l,u=1){let d=a-1,m=a/u-1;for(let h=0;h<512;h++){let g=h*a/(512*u),_=Math.floor(g),p=g-_,f=(_&m)*512,y=(_+1&m)*512;for(let S=0;S<512;S++){let M=S*a/512,k=Math.floor(M),L=M-k,R=k&d,z=k+1&d,w=(s[f+R]*(1-L)+s[f+z]*L)*(1-p)+(s[y+R]*(1-L)+s[y+z]*L)*p,b=4*(h*512+S)+l;t[b]=Math.min(255,Math.max(0,t[b]+Math.round(c*w)))}}}t.fill(128);for(let a=0;a<7;a++)r(8<<a,100*Math.pow(.81,a),0),r(8<<a,89*Math.pow(.86,a),1,8);r(512,205,2),r(128,98,2),r(32,160,3),r(64,111,3);let o=new Qi(t,512,512);return o.wrapS=o.wrapT=Dn,o.magFilter=tn,o.minFilter=yl,o.generateMipmaps=!0,o.needsUpdate=!0,o}var Yl=k0();function V0({data:i,width:t}){let e=new Uint8Array(i.length),n=o=>i[o]*.55+i[o+2]*.26+i[o+3]*.19,s=(o,a)=>4*((a+t)%t*t+(o+t)%t);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let c=s(a,o),l=n(c),u=n(s(a-1,o)),d=n(s(a+1,o)),m=n(s(a,o-1)),h=n(s(a,o+1));e[c]=Math.min(255,Math.max(0,128+(u-d)*.6)),e[c+1]=Math.min(255,Math.max(0,128+(m-h)*.6)),e[c+2]=Math.min(255,111+.58*i[c]+.23*i[c+1]),e[c+3]=255-Math.min(90,Math.max(0,(u+d+m+h)*.25-l)*1.6)}let r=new Qi(e,t,t);return r.wrapS=r.wrapT=Dn,r.magFilter=tn,r.minFilter=In,r.generateMipmaps=!0,r.needsUpdate=!0,r}var H0=V0(Yl.image),ql=`
varying vec3 surface;
varying vec3 facing;
varying vec2 edgeUV;
varying float variation;
`,G0=`
vec3 windows(vec3 pos, vec3 ray, vec2 wobble) {

  // Estimate the opposite side of the street from the facade normal.
  vec2 normal=abs(normalize(cross(dFdx(pos),dFdy(pos)))).xz;
  float across=smoothstep(-.25,.25,normal.x-normal.y);
  float width=mix(17.5,21.4,across);
  float travel=min(85.,width/max(.1,mix(abs(ray.z),abs(ray.x),across)));
  vec3 hit=pos+travel*ray;
  vec2 st=vec2(mix(hit.x,hit.z,across),hit.y)+wobble*vec2(.27,.49);
  vec2 cell=fract(st/vec2(4.1,3.55)+vec2(.24,.56));
  float light=.28+.64*smoothstep(.31,.42,abs(cell.x-.5));
  light*=.75+.25*fract(sin(dot(floor(st/vec2(4.1,3.55)),vec2(15.2,31.9)))*137.);
  light*=.57+.43*smoothstep(.09,.20,cell.y);
  light+=.18*smoothstep(.88,1.,cell.y);
  float wallHeight=16.3+5.51*step(.5,fract(st.x*.034));
  float sky=smoothstep(wallHeight-.3,wallHeight+.3,st.y);
  float haze=smoothstep(32.,100.,travel);
  float lit=mix(.14,.47,smoothstep(-.6,.63,ray.x+ray.z*.39));
  vec3 reflection=mix(vec3(.97,.92,.86)*light*lit,vec3(.39,.44,.48),haze);
  reflection=mix(reflection,vec3(.92,1.,1.06),sky);
  return mix(vec3(.05,.045,.04),reflection,smoothstep(-.6,2.1,hit.y));
}
`,W0=`
  vec3 n=normalize(facing);
  vec3 ray=normalize(surface-cameraPosition);
  vec3 spec=reflect(ray,n);
  vec3 weights=abs(n);
  vec2 coord=weights.y>.72?surface.xz:vec2(weights.x>weights.z?surface.z:surface.x,surface.y);
  vec4 stain=texture2D(patina,coord*.197);
  vec4 pores=texture2D(patina,coord*.693+vec2(.32,.22));
  vec4 dust=texture2D(patina,coord*.067+vec2(.22,.116));
  vec4 materialSample=texture2D(relief,coord*.79);
  float jointDepth=0.;
  float glossPatch=0.;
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
  float shine=pow(clamp(1.-abs(dot(ray,n)),0.,1.),3.);
  #ifdef ROAD
    vec2 road=surface.xz;
    float seam=abs(abs(road.y-9.66)-1.48);
    float nearRail=1.-smoothstep(.08,.28,abs(seam-.54));
    float cobbles=1.-smoothstep(.72,.97,seam+.075*stain.r);
    float sideDist=min(abs(road.x-5.5),abs(road.x-20.5));
    float curb=(1.-smoothstep(.08,.61,sideDist))*(smoothstep(18.,20.,road.y)-smoothstep(90.,92.,road.y));
    curb=max(curb,(1.-smoothstep(.09,.58,min(abs(road.y-4.5),abs(road.y-17.5))))*smoothstep(8.,11.,street));
    float run=abs(fract((road.x+stain.r*.06-1.)/3.6)-.5);
    float wheel=(1.-smoothstep(.02,.15,abs(run-.205)))*(1.-smoothstep(6.,8.,street));
    float band=texture2D(patina,road*vec2(.16,.037)).g;
    float patches=stain.r*.33+pores.a*.18+dust.r*.34+band*.15;
    float puddle=smoothstep(.56,.67,patches+.09*curb);
    vec3 asphalt=vec3(.264,.258,.249)*(.99-.09*wheel);
    glossPatch=clamp(.48*puddle+curb*.36+.16*wheel,0.,.82);
    jointDepth=cobbles*(1.-smoothstep(.11,.32,diffuseColor.g))*.46;
    diffuseColor.rgb=mix(asphalt,diffuseColor.rgb,cobbles*.58);
    diffuseColor.rgb*=clamp(1.+.41*(patches-.5)+.55*(stain.b-.5)+.19*(pores.a-.5)+.18*(band-.5)-nearRail*.17-.29*curb-.08*puddle,.19,1.7);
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
    jointDepth=lime;
    float shade=fract(sin(dot(floor(coursing),vec2(33.1,11.7)))*2178.443);
    diffuseColor.rgb=mix(diffuseColor.rgb*(.93+.32*(shade-.5)*visible),vec3(.503,.413,.322),.58*lime);
    float lip=(smoothstep(.85,.954,fract(coursing.y))-smoothstep(.955,1.,fract(coursing.y)))*visible;
    diffuseColor.rgb*=bayLight*clamp(1.-.57*dirt+.83*wear-.19*lip,.54,1.22);
  #elif defined(WALK)
    jointDepth=(1.-smoothstep(.1,.42,diffuseColor.g))*.78;
    diffuseColor.rgb*=clamp(.96-dirt*.52-underArcade*.26+wear*.8,.52,1.29);
  #elif defined(PANE)
    vec3 refl=windows(surface,spec,vec2(stain.r-.5,pores.r-.5));
    float amount=.16+shine*.42+.15*variation;
    vec2 skylight=vec2(smoothstep(.05,.61,spec.y),smoothstep(-.17,.29,spec.y));
    refl=mix(refl,vec3(.56,.76,.96)*(.92+.15*stain.r),skylight.x);
    float curtain=step(.77,variation)*smoothstep(.18,.25,min(rim.x,rim.y)+.09*stain.g);
    diffuseColor.rgb+=vec3(.175,.14,.091)*curtain*(.68+.32*sin(coord.x*54.));
    float shadeLine=smoothstep(.12,.71,edgeUV.y);
    float glassPane=step(.07,min(rim.x,rim.y));
    refl*=mix(.49,1.04,shadeLine)*mix(.7,1.,glassPane);
    diffuseColor.rgb*=(.34+.48*variation)*bayLight;
    totalEmissiveRadiance+=refl*bayLight*amount*(.64+.66*stain.r)*(1.-.65*edge);
    diffuseColor.rgb+=.014*bayLight*(stain.a+.5*pores.g);
  #elif defined(SEA)
    float ripple=texture2D(patina,coord*vec2(.084,.67)).r;
    vec3 rn=normalize(n+vec3(.19*(pores.g-.5),0.,.31*(ripple-.5)));
    vec3 reflected=reflect(ray,rn);
    diffuseColor.rgb=mix(vec3(.011,.052,.062),vec3(.046,.162,.152),ripple);
    totalEmissiveRadiance=vec3(.094,.145,.221)*shine*(.27+1.24*stain.r)+
      vec3(.95,.86,.66)*pow(max(0.,dot(reflected,normalize(vec3(-.31,.17,-1.)))),90.)*2.2;
  #elif defined(TIMBER)
    vec4 fibres=texture2D(patina,coord*vec2(2.05,.197));
    diffuseColor.rgb*=clamp(.96+.57*(fibres.g-.5)+.24*(fibres.b-.5)-.25*groundLevel-.15*dirt,.46,1.35)*bayLight;
  #elif defined(LAMP)
    totalEmissiveRadiance=vec3(.85,.72,.51);
  #elif defined(LETTERING)
    diffuseColor.rgb*=clamp(.91-dirt*.65+wear*1.3-edge*.15,.31,1.12);
  #else
    float stone=smoothstep(.24,.58,diffuseColor.g)*smoothstep(7.45,7.96,street);
    float streak=clamp((.46-stain.g)*1.24+(.48-dust.r)*.96,0.,.39);
    float aged=clamp(1.-dirt*.34+wear*.64+(.5-variation)*.065-groundLevel*.114-edge*.05-streak*stone*.42,.53,1.17);
    float accumulated=underArcade*.29;
    float wash=smoothstep(.54,.76,stain.g+.11*dust.r)*(.18+.82*groundLevel);
    aged*=1.-stone*(.22*wash+.084*groundLevel);
    diffuseColor.rgb*=mix(vec3(1.),vec3(.94,.91,.85),stone*groundLevel);
    float soot=1.-smoothstep(0.,.88,mod(4.99-surface.y,3.55));
    aged*=1.-stone*(.03*soot+.054*edge);
    float fleck=texture2D(patina,coord*1.06).b;
    float drips=clamp((.44-texture2D(patina,coord*vec2(.956,.35)).g)*1.32,0.,.32);
    float minerals=1.+.24*(fleck-.5)+.18*(pores.a-.5)-.32*drips;
    aged*=mix(1.,minerals,stone);
    diffuseColor.rgb*=aged*(1.-accumulated)*bayLight;
    float hard=1.-stone;
    float highlight=pow(max(0.,dot(spec,normalize(vec3(-.37,.87,-.56)))),23.);
    totalEmissiveRadiance+=hard*(.002+.016*shine+.048*highlight)*(.48+pores.a);
    #ifdef RAIL
      totalEmissiveRadiance+=vec3(.19+.54*shine)*clamp(1.-dirt,.15,1.);
    #endif
  #endif
`,X0=`
  #if !defined(PANE) && !defined(LAMP) && !defined(LETTERING)
    // \u4EE5\u7ACB\u9762\u5BE6\u969B\u65B9\u5411\u89E3\u8B80\u4E16\u754C\u5EA7\u6A19\u7D0B\u7406\uFF0C\u907F\u514D\u5927\u7246\u3001\u7A97\u6846\u7528\u76F8\u540C\u7684\u62C9\u4F38 UV\u3002
    vec3 uAxis=weights.y>.72?vec3(1,0,0):(weights.x>weights.z?vec3(0,0,1):vec3(1,0,0));
    vec3 vAxis=weights.y>.72?vec3(0,0,1):vec3(0,1,0);
    vec2 dp=materialSample.rg*2.-1.;
    vec3 bump=(uAxis*dp.x+vAxis*dp.y)*.41;
    vec3 du=dFdx(surface),dv=dFdy(surface);
    vec3 c1=cross(dv,n),c2=cross(n,du);
    float det=dot(du,c1);
    float strength=.003*(1.-smoothstep(.015,.056,length(du)+length(dv)));
    bump+=strength*(c1*dFdx(jointDepth)+c2*dFdy(jointDepth))*sign(det)/max(.000001,abs(det));
    normal=normalize(normal+mat3(viewMatrix)*(bump-n*dot(n,bump)));
  #endif
`;function yi(i="STONE",t=null){let e=i==="RAIL"||i==="METAL",n=i==="PANE"?.16:i==="SEA"?.29:e?.46:i==="TIMBER"?.68:.86,s=new Ir({map:t,roughness:n,metalness:e?.54:0});return s.defines={...s.defines,[i]:1},s.onBeforeCompile=r=>{r.uniforms.patina={value:Yl},r.uniforms.relief={value:H0},r.vertexShader=ql+r.vertexShader.replace("#include <project_vertex>",`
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
    `),r.fragmentShader=ql+`uniform sampler2D patina,relief;
`+G0+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+W0).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+X0).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor=clamp(roughnessFactor*(.55+.58*materialSample.b)-glossPatch*.59,.09,1.);
      `).replace("#include <aomap_fragment>",`
        #include <aomap_fragment>
        reflectedLight.indirectDiffuse*=mix(.58,1.,materialSample.a)*(1.-.18*jointDepth);
      `)},s}function sc(i,t){let e=new Ki(1,1,Nn),n=new pn(1,1,{depthTexture:e,samples:Math.min(t.samples,i.capabilities.maxSamples)});n.texture.colorSpace=Oe;let s={film:{value:1},picture:{value:n.texture},depth:{value:e},pixel:{value:new At},range:{value:new At},aerial:{value:0}},r=new ji,o=new $i(-1,1,1,-1,0,1);r.add(new be(new yn(2,2),new Je({defines:{AO_SAMPLES:t.ao},uniforms:s,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
        #if AO_SAMPLES > 0
        for(int i=0;i<AO_SAMPLES;i++){
          float t=(float(i)+.35)/float(AO_SAMPLES);
          float radius=1.45+t*t*limit;
          ao+=occlusion(dir*radius*pixel,z,max(.05,z*pixel.y*radius*2.75));
          dir=mat2(.362,-.932,.932,.362)*dir;
        }
        #endif
        vec3 glow=vec3(0.);
        vec3 adjacent=vec3(0.);
        #if AO_SAMPLES > 0
        for(int i=0;i<4;i++){
          dir=vec2(-dir.y,dir.x);
          adjacent+=texture2D(picture,v+dir*pixel*.86).rgb;
          glow+=texture2D(picture,v+dir*pixel*3.8).rgb;
        }
        adjacent*=.25;glow*=.25;
        color=mix(color,adjacent,.125);
        #endif
        color*=1.-min(.52,.124*ao)*(1.-smoothstep(35.,105.,z)*(1.-aerial));
        color+=.079*max(vec3(0.),glow-.44);
        vec2 centered=v-.5;
        float falloff=dot(centered,centered);
        color*=1.02-.12*falloff;
        // Photographic toe, midtone contrast and shoulder, then light warm toning.
        float luma=gray(color);
        float density=pow(max(.00001,luma),.502);
        float tone=.028+.948*smoothstep(.036,.901,density);
        vec3 silver=vec3(tone)*vec3(1.003,1.002,.995)+vec3(.001,.001,0.);
        vec3 dye=mix(vec3(luma),color,.94);
        dye=pow(max(dye,vec3(.0001)),vec3(.476));
        dye=.014+.977*smoothstep(vec3(-.09),vec3(1.115),dye);
        float grain=(seed+hash(p*1.64+11.)+hash(p*.84+1.56)-1.5);
        vec3 result=mix(dye,silver,film);
        result+=grain*mix(.008,.019,film)*(.62+.44*sin(tone*3.14159));
        if(aerial>.5 && color.r>.61 && color.g<.75 && color.b<.22)result=mix(result,vec3(1.,.8,.36),.9);
        gl_FragColor=vec4(result,1.);
      }`})));let a=new At,c=(l,u,d,m)=>{i.getDrawingBufferSize(a),n.setSize(a.x,a.y),s.film.value=d?1:0,s.aerial.value=m?1:0,s.pixel.value.set(1/a.x,1/a.y),s.range.value.set(u.near,u.far),i.setRenderTarget(n),i.render(l,u),i.setRenderTarget(null),i.render(r,o)};return c.dispose=()=>{n.dispose(),e.dispose(),r.children[0].geometry.dispose(),r.children[0].material.dispose()},c}function Zl({box:i,rod:t,panel:e,texture:n}){let s=3521,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,o=n(1536,1024,c=>{let l=["#563831","#5c613c","#725543","#274542","#783d29","#95724a","#c2ab80","#624937"];for(let u=0;u<6;u++){c.save(),c.translate(u%3*512,Math.floor(u/3)*512),c.fillStyle="#221e1c",c.fillRect(0,0,512,512);for(let d=0;d<9;d++)c.fillStyle=d%2?"#3c2e25":"#312820",c.fillRect(24+d*52,16,50,480);for(let d=135;d<500;d+=108){for(let m=30;m<445;){let h=16+r()*37,g=30+r()*52;c.fillStyle=l[Math.floor(r()*8)],c.fillRect(m,d-g,h,g),(u===0||u===2)&&(c.fillRect(m+h*.28,d-g-14,h*.44,19),c.fillStyle="#997549",c.fillRect(m+h*.23,d-g-17,h*.54,7)),c.fillStyle="#e1cf9c",c.fillRect(m+3,d-g*.72,h-6,g*.4),c.fillStyle="#523322",c.fillRect(m+5,d-g*.58,h-10,2),c.fillStyle="#ffedc54d",c.fillRect(m+1,d-g,3,g),m+=h+4+r()*6}c.fillStyle="#281e18",c.fillRect(12,d,488,17),c.fillStyle="#9b6f48",c.fillRect(12,d,488,5)}if(u===1||u===3||u===4){c.save(),c.translate(107+r()*42,76),c.rotate((r()-.5)*.044),c.fillStyle="#eee0b9",c.fillRect(0,0,255,321),c.fillStyle=u===1?"#709295":"#ae7556",c.fillRect(9,9,237,238),c.fillStyle="#ecd89d",c.beginPath(),c.arc(158,93,48,0,Math.PI*2),c.fill(),c.fillStyle="#2a5c5d",c.fillRect(9,201,237,46),c.fillStyle="#263237",c.beginPath(),c.moveTo(24,161),c.lineTo(227,187),c.lineTo(207,207),c.lineTo(60,211),c.fill(),c.fillStyle="#ede2be",c.fillRect(66,139,117,23);for(let d=0;d<3;d++)c.fillStyle="#973e2a",c.fillRect(88+d*28,109,16,30),c.fillStyle="#2d2920",c.fillRect(88+d*28,109,16,8);c.textAlign="center",c.fillStyle="#352d27",c.font="bold 28px Georgia",c.fillText("HONG KONG",127,283,221),c.fillRect(35,296,185,3),c.restore()}c.fillStyle="#8cabb01b",c.fillRect(4,4,504,504),c.restore()}}),a=yi("LETTERING",o);return function(l,u,d,m=0){let _=d*.79,y=e(l,1.72,u,_,1.65,a).geometry.attributes.uv;for(let S=0;S<y.count;S++)y.setXY(S,(m%3+.01+y.getX(S)*.98)/3,(1-Math.floor(m/3)+.01+y.getY(S)*.98)/2);for(let S of[-1,1])i(l+S*_*.5,1.75,u+.047,.088,1.91,.123,5782829),i(l,1.74+S*.874,u+.035,_+.15,.105,.164,9598033),i(l+S*_*.244,1.75,u+.042,.038,1.71,.069,5782829);i(l,.79,u+.08,_+.165,.129,.335,5782829),i(l,1.76,u+.036,.048,1.783,.099,9598033);for(let S=0;S<5;S++)i(l+_*(S-2)*.18,2.98,u+.036,.021,.71,.099,9598033);t(l-_*.5,2.624,u+.12,l+_*.5,2.624,u+.12,.024,9598033)}}function Jl({frame:i,add:t,box:e,rod:n,post:s,label:r,solid:o,ball:a}){i(4.82,-4.22,.93),o(0,0,.54,.54);let d=[[0,.289],[.12,.289],[.16,.263],[.25,.25],[1.25,.25],[1.28,.285],[1.34,.285],[1.35,.32],[1.407,.297],[1.45,.161],[1.46,0]];t(new Mn(d.map(([m,h])=>new At(h,m)),28),10038562,0,.132,0,1,1,1),s(0,.288,0,.29,.32,3158833);for(let[m,h,g]of[[.448,.277,.048],[1.383,.263,.041],[1.508,.32,.029]])s(0,m,0,h,g,10038562);e(0,1.263,.241,.386,.082,.057,2761761),e(0,1.331,.262,.438,.044,.135,10038562,.26),e(0,1.051,.252,.182,.244,.025,9598033),r(0,1.052,.27,.167,.201,"POST",15063747,3158833),r(0,.761,.267,.283,.072,"POST OFFICE",10038562,15187319,0,!1,!1);for(let m of[-1,1]){n(.156*m,.502,.19,.156*m,1.169,.19,.015,7416091);for(let h of[.623,1.095])a(.152*m,h,.214,.024,.024,.022,9598033)}for(let[m,h,g]of[[5.86,22,0],[20.13,24.63,0],[5.84,42.6,0],[20.14,63.2,0],[5.85,81.4,0],[18.65,-2.31,0],[5.86,-6,0],[-5.98,4.85,1.57],[28.29,17.14,1.57],[36.07,17.14,1.57]]){i(m,h,g),e(0,.009,0,.424,.02,.727,2630689);for(let _ of[-1,1])e(_*.21,.019,0,.043,.024,.799,3158833);for(let _=-5;_<=5;_++)e(0,.018,_*.069,.407,.019,.033,6577490)}i();for(let[m,h]of[[7.73,17.14],[22.77,13.47],[9.52,48.1],[16.75,4.61],[15.91,-35.4],[16.95,83.1]]){s(m,.009,h,.376,.019,3158833),s(m,.018,h,.34,.01,6314576);for(let g=-5;g<=5;g++)e(m,.026,h+g*.054,2*Math.sqrt(.104-(g*.054)**2),.009,.021,3158833)}for(let m=0;m<23;m++)for(let h of[14.12,16.82])e(6.16+m*.614,.012,h,.118,.021,.096,13616043);for(let m of[-34,-15,5.04,21,41,61])for(let h of[8.18,11.14]){let g=m===21?18.9+(h-6.55)*2.1/11.381:m;s(g,6.057,h,.046,.167,3158833);for(let _ of[-1,1])n(g,6.118,h,g+_*.281,5.998,h,.012,3158833);for(let _=0;_<3;_++)s(g,6.106+_*.035,h,.068,.018,12563871)}for(let m of[5.04,21])for(let h of[17.93])s(m,4.94,h,.11,.111,9598033),n(m,6.27,h,m,5.66,h-1.03,.023,3158833),a(m,5.57,h-1.03,.29,.317,.29,16773573),s(m,5.735,h-1.03,.218,.053,3158833);i()}function $l({frame:i,display:t,box:e,ball:n,post:s,rod:r,solid:o,label:a,arch:c,windowBay:l,add:u,railing:d,prism:m,sectionName:h}){let{PI:g,sin:_,cos:p}=Math,f=g/2,y=15063748,S=15722712,M=11708307,k=11903367,L=9598033,R=4340276,z=5848108,w=2372401,b=2704201,D=6577751,G=new ts(1,24,0,g),et=new Cr(.86,1,24,1,0,g);function at(C,A,F,B,x=1){e(C,A-.16*x,F,B,.22*x,.47*x,M),e(C,A-.03*x,F+.052*x,B+.04,.114*x,.61*x,S),e(C,A+.106*x,F+.071*x,B+.088,.17*x,.77*x,y)}function $(C,A,F,B,x,v=0,I=y){e(C,v+B/2,A-.154,F-.055,B,.38,8747366);for(let Y=0;Y<x;Y++)e(C,v+(Y+.5)*B/x,A,F,B/x-.024,.312,Y%4===2?I:14076857)}function U(C,A,F,B,x,v=2){e(C,A,F,B+.233,x+.284,.194,M),e(C,A,F+.101,B,x,.147,R),e(C,A,F+.184,B-.139,x-.134,.025,b);for(let I=1;I<v;I++)e(C+B*(I/v-.5),A,F+.219,.046,x,.065,z);for(let I of[-.073,.23])e(C,A+x*I,F+.231,B,.053,.085,R);e(C,A-x*.5-.074,F+.127,B+.363,.158,.37,y)}function W(C,A,F,B,x=.81){for(let I of[.087,.7,.99])e(C,A+x*I,F,B,.047,.065,w);let v=Math.round(B/.19);for(let I=0;I<=v;I++)e(C+B*(I/v-.5),A+.49*x,F,I%5?.023:.046,x,.034,w)}function O(C,A,F,B,x,v=!1){if(v&&u(G,b,C,A,F-.053,B,B,1),u(et,x,C,A,F+.051,B*1.146,B*1.146,1),e(C,A+B*1.081,F+.093,.243,.402,.147,S),v)for(let I=1;I<6;I++)r(C,A,F,C+B*p(g*I/6),A+B*_(g*I/6),F,.019,R)}function it(C,A,F,B=4.37){e(C,B*.5,A,F,B,.2,z);for(let x of[-1,1]){let v=C+x*F*.247;e(v,B*.525,A+.106,F*.456,B*.844,.052,b),e(v,.52,A+.127,F*.465,.674,.135,5782829),e(v,B*.765,A+.171,F*.47,.091,.092,L),e(v,B*.86,A+.172,.048,B*.196,.09,L),r(C+x*.11,1.016,A+.228,C+x*.11,1.56,A+.228,.021,L)}for(let x of[-1,0,1])e(C+x*F*.487,B*.498,A+.103,.098,B,.211,z);e(C,.169,A+.167,F+.087,.205,.388,M),Math.abs(C)>1.6&&Math.round(Math.abs(C)*5)%3!==1&&t(C,A+.271,F,Math.floor(Math.abs(C)*3)%6);for(let x=-2;x<=2;x++)e(C+x*F*.171,B*.918,A+.18,.037,B*.14,.063,z)}function tt(C,A,F,B,x){c(C,A,F-.201,B,.558,x),O(C,A,F+.065,B,M);for(let v of[-1,1])e(C+v*B,A-.087,F,.481,.192,.766,S),e(C+v*B,A-.257,F,.419,.11,.62,M)}function ut(C,A,F,B,x,v){e(C,A,F+x*.5,B,.126,x,v,.077),e(C,A-.216,F+x,B,.292,.066,v);for(let I of[-1,1])r(C+I*B*.423,A+1.425,F,C+I*B*.423,A-.085,F+x,.019,w)}function ct(C,A,F,B,x,v){i(),e(C,B*.5,A,F,B,x,v),o(C,A,F,x),e(C,B+.067,A,F+.045,.14,x+.05,D);for(let I=0;I<Math.floor(F/1.6);I++)e(C-F/2+.48+1.6*I,B+.148,A,.043,.038,x-.333,k);for(let I of[-1,1]){let Y=C+I*F*.257;e(Y,B+.533,A,3.39,.868,x*.478,k);for(let ot of[-1,1]){e(Y+ot*.88,B+1.169,A,1.92,.105,x*.502,7827556,0,0,-.322*ot);for(let Q=-1;Q<=1;Q++)e(Y+ot*1.69,B+.556,A+Q*x*.141,.044,.482,x*.093,b)}e(Y+.669,B+1.014,A-.367*x,.903,1.776,1.28,M),e(Y+.669,B+1.957,A-.367*x,1.136,.105,1.421,y)}for(let I of[-1,1])e(C+I*(F/2-.088),B+.332,A,.202,.636,x,M),e(C,B+.332,A+I*(x/2-.089),F,.635,.207,M)}function Ct(C,A,F,B,x,v){i(C,A);let I=[[.998,0],[1,.069],[.99,.195],[.947,.338],[.878,.481],[.72,.69],[.55,.818],[.321,.924],[.099,.993],[0,1]];u(new Mn(I.map(([Y,ot])=>new At(Y*B,ot*x)),32),v,0,F,0,1,1,1);for(let Y=0;Y<12;Y++)for(let ot=0;ot<8;ot++){let Q=Y*g/6,[Dt,st]=I[ot],[vt,Ot]=I[ot+1];r(Dt*B*_(Q),F+x*st,Dt*B*p(Q),vt*B*_(Q),F+x*Ot,vt*B*p(Q),.038,M)}s(0,F+x+.087,0,.213,.191,L),s(0,F+x+.438,0,.041,.738,w),n(0,F+x+.797,0,.23,.26,.23,L)}h("alexandra");let ht=.49,yt=52.5,It=.5,dt=3.8,Tt=It-dt*p(ht),Et=yt-dt*_(ht),wt=100,V=Tt-(wt-Et)*Math.tan(ht);m([[Et,Tt+1.57],[wt,V+1.57],[wt,2.74],[yt,2.74],[yt-2.42,.65]],0,21.74,12826274);function N(C,A,F,B){let x=A*.406;if(e(C,10.995,-1.832,A+.052,21.83,.443,8879213),it(C,-1.512,A-.27,4.657),F&&B!==1&&t(C,-1.248,A-.45,0),!F&&B%3===1){s(C-A/2,10.976,.336,.061,21.884,4799795);for(let v=1.2;v<22;v+=2.62)s(C-A/2,v,.336,.094,.103,L)}$(C-A/2,-.084,A-2*x,3.5,9),tt(C,3.414,0,x,y),e(C,4.871,-.195,A+.032,.887,.502,y);for(let v=0;v<4;v++){let I=5.18+v*4.177;if(e(C,I-.064,-.821,A+.044,.188,2.154,y),at(C,I,0,A,.812),e(C-A*.5,I+2.021,-.098,.487,4.189,.58,y),e(C-A*.5,I+.486,-.076,.628,.883,.662,M),e(C-A*.5,I+3.146,.038,.592,.226,.693,S),v>=2){let Y=v===3?2:1;for(let ot=0;ot<Y;ot++){let Q=C+((ot+.5)/Y-.5)*A;c(Q,I+2.827,-.16,A/(2*Y),.51,y,Y===2?1:.598),Y===2&&O(Q,I+2.827,.116,A/(2*Y),S)}Y===2&&s(C,I+1.46,0,.102,2.93,y)}else e(C,I+3.696,-.125,A,.823,.536,y);U(C,I+1.847,-1.586,A*.712,2.806,3);for(let Y of[-1,1]){let ot=C+Y*(A*.5-.356);(v===1||v===2)&&s(ot,I+1.652,.177,.11,3.161,S),s(ot,I+2.982,.172,.156,.162,y)}v===0||v===2?W(C,I+.048,.098,A-.407):e(C,I+.326,-.063,A,.596,.394,y)}at(C,21.88,.065,A,1.25),e(C,22.444,-.121,A+.028,.939,.3,y),e(C,22.46,.037,A*.816,.516,.058,M);for(let v=-2;v<=2;v++)e(C+v*A*.154,22.476,.076,.092,.543,.077,S);e(C,22.973,-.112,A+.128,.138,.569,S),!F&&B%4===1&&(ut(C,3.672,.057,A*.92,1.31,11772804),e(C,23.648,-1.851,.991,3.693,1.023,10451298),e(C,25.59,-1.851,1.226,.212,1.246,M))}let j=(g-ht)/3;for(let C=0;C<3;C++){let A=-(C+.5)*j,F=2*dt*_(j/2),B=dt*p(j/2);i(yt+_(A)*B,It+p(A)*B,A),N(0,F,!0,C),a(0,4.79,.264,F+.264,.543,"A. S. WATSON  &  Co.   CHEMISTS",4670779,S,0,!1,!1,[2-C,3]),a(0,9.052,.367,F+.335,.48,"ALEXANDRA    BUILDING",y,R,0,!1,!1,[2-C,3]),C===1&&a(0,3.395,-1.217,1.96,.422,"CHEMISTS",w,y)}for(let[C,A,F,B,x]of[[yt,4.3,0,1,12],[Et,Tt,g+ht,-1,14]]){i(C,A,F);let v=(wt-C)/(x*Math.abs(p(F)));for(let I=0;I<x;I++)N(B*(I+.5)*v,v,!1,I);a(B*3.974,4.738,.241,7.64,.713,"A. S. WATSON & Co.   CHEMISTS",w,S)}i(yt,It),u(new ze(1.456,3.687,3.249,16),7759962,0,24.124,0,1,1,1);for(let[C,A,F,B]of[[22.481,3.64,.318,y],[25.704,1.627,.38,y],[26.072,1.378,.446,M],[26.392,1.51,.214,S],[28.733,1.269,.309,y],[28.941,1.387,.174,S]])s(0,C,0,A,F,B);for(let C=0;C<8;C++){let A=C*g/4;s(1.053*_(A),27.565,1.053*p(A),.132,2.28,y);for(let F of[26.55,28.499])s(1.053*_(A),F,1.053*p(A),.183,.208,S);r(3.568*_(A),22.55,3.568*p(A),1.44*_(A),25.742,1.44*p(A),.053,L)}Ct(yt,It,29,1.211,1.16,5793895),h("pedder"),ct(-16.4,60.5,35.04,35.4,14.99,12497816),i(3,60.5,f),o(0,-.749,15,1.986),e(0,19.922,-1.307,14.965,30.91,1.615,14208699);for(let C=-1;C<=1;C++){let A=4.807*C,F=C?3.19:4.049,B=C?1.39:1.964;it(A,-1.524,F+.51),tt(A,3.657,0,B,14274237);for(let x=0;x<13;x++){let v=(x+.5)*g/13;e(A+p(v)*(B+.137),3.657+_(v)*(B+.137),.165,.215,(B+.112)*.219,.199,x===6?S:y,0,0,v)}for(let x of[-1,1]){e(A+x*(B-.115),1.956,-.202,.174,3.429,.413,M);for(let v=0;v<9;v++)e(A+x*(B-.115),.446+v*.367,.014,.193,.336,.193,y)}e(A,5.623,-.116,4.829,C?1.239:.654,.587,y);for(let x=0;x<7;x++){let v=6.021+x*3.862;U(A,v+1.751,-.435,F,2.774,C?3:4),(x===0||x===1||x===5)&&W(A,v+.237,-.109,F,.754),x===5&&O(A,v+2.473,-.15,F*.452,y,!0),x>0&&x<5&&e(A,v-.009,-.236,F+.278,.662,.582,13483946)}for(let x of[-1,1]){let v=A+x*(F*.5+.334);$(v,0,.628,9.85,22),e(v,20.166,-.119,.616,20.553,.764,y);for(let I=-2;I<=2;I++)e(v+I*.109,21.86,.28,.046,14.36,.066,S);e(v,29.256,-.013,.898,.309,.923,S),e(v,29.012,-.023,.76,.16,.798,k)}}for(let C of[-1,1]){$(C*7.123,0,.806,9.815,22),$(C*2.401,.019,.964,5.744,13),e(C*7.073,19.933,-.15,.823,20.24,.759,y),s(C*2.287,11.958,.496,.279,4.158,S),s(C*2.287,9.988,.496,.416,.382,M);for(let A=0;A<3;A++)s(C*2.287,13.716+.139*A,.496,.285+.056*A,.146,y);e(C*2.257,9.323,.281,.72,1.274,.846,M)}for(let C of[5.973,9.819,29.873,33.394,35.455])at(0,C,.104,15,1.28);at(0,14.077,.436,5.626,1.094);let T=new $e;T.moveTo(-2.967,0),T.lineTo(0,1.16),T.lineTo(2.967,0),T.closePath(),u(new mn(T,{depth:.36,bevelEnabled:!1}),M,0,14.236,.157,1,1,1);for(let C of[-1,1])e(1.501*C,14.818,.495,3.348,.203,.698,S,0,0,-C*.373);for(let C=-8;C<=8;C++)e(C*.839,29.542,.374,.291,.394,.69,M),n(C*.839,29.323,.594,.212,.219,.202,y),e(C*.839,9.542,.324,.168,.21,.315,S);for(let C of[-1,1]){for(let A=0;A<8;A++){let F=A*g/4;s(C*2.287+.273*p(F),11.987,.496+.273*_(F),.031,3.453,y),n(C*2.287+.314*p(F),13.684,.496+.314*_(F),.126,.182,.119,S)}s(C*7.28,16.71,.374,.058,32.978,5392441)}for(let C=-2;C<=2;C++)U(C*2.686,34.43,-.443,1.516,1.202);a(0,5.868,.682,4.606,.469,"PEDDER  BUILDING",y,w),ct(-13.416,48.5,29.148,21.25,8.976,k),i(2.968,48.5,f),o(0,-.898,9,2.086);for(let C of[-3,0,3]){it(C,-1.594,2.866),tt(C,3.262,0,1.25,M),$(C-1.5,0,.545,3.346,8);for(let A=0;A<4;A++){let F=4.77+A*4.118;e(C-1.5,F+2.057,-.141,.414,4.148,.669,y),c(C,F+2.593,-.31,1.5,.506,M,.846),l(C,F+1.691,-1.88,1.39,2.57,z,M,!0),W(C,F,.038,2.873),e(C,F-.139,-.863,3,.219,2.363,y)}}i(2.968,48.5,f),at(0,21.264,0,9.03,1.18),e(0,21.033,-.805,9.016,.31,2.049,y),$(4.43,0,.533,3.338,8),h("queen"),ct(-17.51,78.188,37.028,29.74,20.31,12300966),ct(41.54,76.41,32.92,24.66,24.78,12098691);function Z(C,A,F,B,x,v){i(C,A,F);let I=x/B;o(0,-1.14,x,2.61);let Y=v?24.66:29.74;e(0,Y/2+2.5,-.539,x-.576,Y-5,.543,v?10450269:13089700);for(let ot=0;ot<B;ot++){let Q=I*(ot+.5-B/2),Dt=ot===0&&(v&&F===0||!v&&F!==0)||ot===B-1&&(!v&&F===0||v&&F!==0);if(it(Q,Dt?-.498:-1.521,I-(Dt?.958:.169),5.07),$(Q-I/2,-.048,.72,v?5.529:10.227,v?13:22),v){tt(Q,3.872,-.032,I*.405,y);for(let st of[-1,1]){let vt=Q+st*I*.403;s(vt,2.047,.134,.162,3.69,M),s(vt,3.763,.134,.233,.27,y)}!Dt&&ot%2===0&&ut(Q,3.656,.226,I*.971,1.782,7425088)}else{e(Q,5.644,-.285,I,1.236,.541,y),d(Q,5.977,.213,I-.48,S,!0);for(let st of[-1,1]){let vt=Q+st*(I/2-.522);e(vt,2.873,.16,.304,5.437,.286,M);for(let Ot=0;Ot<12;Ot++)e(vt,.353+.437*Ot,.269,.341,.409,.107,y)}if(ot%2){for(let st of[-1,1])r(Q+st*.426,4.875,.164,Q+st*.426,4.875,1.172,.031,w);a(Q,4.192,1.162,1.572,.658,"\u884C  \u4EBA  \u83EF",3945517,S)}}for(let st=0;st<(v?4:6);st++){let vt=v?5.702+4.713*st:6.26+3.866*st;if(v){U(Q,vt+1.916,-.242,I*.671,2.899,3),$(Q-I/2,-.058,.636,4.7,11,vt,k),st===0||st===3?O(Q,vt+2.737,.047,I*.357,y,!0):e(Q,vt+3.427,.032,I*.779,.319,.505,y);for(let Ot of[-1,1]){let St=Q+Ot*I*.393;for(let Nt=0;Nt<9;Nt++)e(St,vt+.353+Nt*.453,.107,.291,.438,.247,k);e(St,vt+3.827,.148,.376,.176,.478,y)}e(Q,vt-.116,.186,I,.211,.775,y),W(Q,vt,.434,I-.305)}else if(U(Q,vt+1.84,-.19,I*.686,2.634,3),e(Q-I*.5,vt+1.965,-.093,.611,3.925,.582,M),e(Q-I*.5,vt+1.967,.198,.421,3.915,.122,y),(st===4||st===0)&&W(Q,vt+.026,.229,I-.477),e(Q,vt+3.214,.113,I*.797,.14,.569,S),(st*5+ot)%7<2){let Ot=ot%3*.235+.745;e(Q,vt+3.155-Ot/2,.272,I*.69,Ot,.057,13022873,.08),e(Q,vt+3.155-Ot,.311,I*.712,.065,.073,z)}}ot%3===1&&!v&&ut(Q,3.798,.056,I*.945,1.421,v?6701366:7042663)}for(let ot of v?[5.541,15.066,24.607]:[6.113,10.198,25.67,29.74])at(0,ot,.069,x,1.223);d(0,Y+.127,0,x,y,!0)}Z(3,79,f,5,22,!1),Z(-16.55,90,0,9,39.1,!1),Z(23,77,-f,6,26,!0),Z(40.5,90,0,8,35,!0),i(3,90),$(0,0,.882,6.12,14),a(-4.12,5.426,.315,7.104,.852,"QUEEN'S  CAFETERIA",5452331,y),a(-3.582,4.603,.358,4.314,.658,"\u5E97 \u8336 \u540E \u7687",14931907,w),a(.352,5.312,-6.514,7.211,.823,"CHINA  BUILDING",w,y,f),i(23,90),$(0,0,.861,5.844,13),a(-.577,4.15,-6.236,9.27,.869,"HONGKONG  HOTEL",4928299,S,-f),ut(4.196,3.677,.224,7.772,1.967,6509893),ct(13,117,27.72,32.625,21.83,13616819),i(13,105,g),e(0,18.842,-.816,27.63,27.45,1.064,y);for(let C=-3;C<3;C++){let A=(C+.5)*4.216;it(A,-.824,3.794,5.134),$(A-2.09,-.053,.657,5.559,11);for(let F=0;F<5;F++){let B=7.121+F*3.788;U(A,B,-.222,1.913,2.613);let x=.204+(C+F*3+7)%5*.14;e(A,B+1.221-x/2,.134,1.998,x,.051,12498336,.093);for(let v of[-1,1])e(A+v*1.091,B,.07,.124,2.836,.24,S);e(A,B-1.441,.184,2.426,.165,.54,y),e(A-2.09,B,-.129,.471,3.806,.376,14207927),F===4&&e(A,B+1.586,.016,2.512,.195,.693,M)}}for(let C of[5.192,9.176,20.391,24.42,29.119,32.668])at(0,C,.063,27.956,1.262);for(let C of[-1,1]){$(C*13.176,0,1.301,24.409,52),U(C*7.346,26.68,-.105,5.418,2.612,5),U(C*8.375,30.761,-.175,4.12,1.893,4);for(let A of[4.056,10.732,12.72])s(C*A,26.722,.013,.247,4.389,y);for(let A=0;A<5;A++)e(C*(.9+A*2.416),23.86,.297,.363,.896,.681,M)}e(0,24.386,.202,25.978,.252,1.844,M),W(0,24.485,1.126,25.883),U(0,25.606,-.157,3.608,2.109,3),O(0,26.497,.093,1.798,M,!0),U(0,30.948,-.113,3.24,2.171,3),i(13,108.58);for(let[C,A,F,B]of[[32.742,3.963,.495,M],[34.564,3.54,3.394,y],[36.34,3.918,.442,S],[37.35,3.084,1.62,7628633],[38.283,3.314,.359,y]])s(0,C,0,A,F,B);for(let C=0;C<10;C++){i(13,108.58,C*g/5),e(0,34.59,3.555,.648,2.058,.183,b);for(let A of[-1,1])e(.463*A,34.59,3.556,.194,2.509,.276,S);e(0,35.72,3.56,1.272,.186,.364,S),s(0,37.428,3.064,.154,1.69,y);for(let A=0;A<6;A++)e(0,36.88+A*.204,3.124,.967,.135,.165,5327681,-.397)}Ct(13,108.58,38.391,3.138,2.576,8556682);for(let C of[-1,1]){ct(13+C*33.5,117,38.5,21.5,22.6,M),i(13+C*33.5,105.56,g);for(let A=-4;A<=4;A++){it(A*4.166,-.085,3.812);for(let F=0;F<4;F++)U(A*4.166,6.671+4.197*F,-.276,2.003,2.78)}for(let A of[4.629,12.948,21.459])at(0,A,-.02,38.534)}i(14.91,21.76),o(0,0,.904,.939),s(0,.079,0,.756,.174,M);for(let C=0;C<9;C++)s(0,.269+C*.269,0,C<4?.18:.096,.271,C%2?w:y);let K=new ke(.116,.017,5,18);e(0,2.888,0,.503,1.129,.503,w);for(let C=0;C<4;C++){i(14.91,21.76,C*f);for(let A=0;A<3;A++){let F=3.222-A*.33;u(K,3222564,0,F,.316,1,1,1),r(0,F,.24,0,F,.296,.126,1580572),r(0,F,.295,0,F,.307,.097,[10305843,11302978,3037766][A]),e(0,F+.123,.359,.283,.038,.269,w,.157)}}s(0,3.486,0,.346,.123,w),n(0,3.626,0,.337,.26,.337,w),i(15.51,94.458),o(0,0,1.96,1.96),e(0,.143,0,2.082,.286,2.082,M),s(0,1.547,0,.107,2.651,w),u(new ze(.159,1.445,.793,8),5658441,0,3.111,0,1,1,1);for(let C=0;C<8;C++)r(0,2.034,0,1.179*_(g*C/4),2.746,1.179*p(g*C/4),.033,w);n(0,3.584,0,.226,.31,.226,L),h("street"),i()}function Kl({add:i,rod:t,ball:e,post:n,box:s,frame:r,solid:o,shadeGround:a,sidewalk:c}){let l=w=>new Mn(w.map(([b,D])=>new At(D,b)),14),u=l([[0,.03],[.018,.064],[.07,.081],[.135,.091],[.181,.079],[.208,.057],[.234,0]]),d=l([[0,.09],[.04,.094],[.079,.085],[.11,.066],[.13,.018],[.132,0]]),m=l([[0,.187],[.065,.194],[.169,.162],[.31,.189],[.408,.207],[.443,.18],[.491,.082],[.523,.082],[.525,.061]]),h=l([[0,.26],[.016,.26],[.465,.206],[.75,.183],[.79,.166],[.79,0]]),g=l([[0,.078],[.012,.089],[.06,.083],[.084,.09],[.21,.079],[.38,.088],[.48,.081],[.49,.073]]),_=l([[0,.122],[.015,.13],[.165,.157],[.17,.163],[.184,.161],[.185,.141],[.008,.114],[.008,0]]),p=l([[0,.57],[.016,.574],[.11,.386],[.174,.2],[.213,.055],[.25,0]]),f=[15129804,2107441,16183775,4408387,14077369,3749938,15591379,10131598,16183258],y=[2565415,4342847,4799796,2368290],S=2432538,M=2170139,k=11835497,L=new H(0,1,0);function R(w,b,D,G){r(w,b,D);let et=[12091224,13013616,11829598,11302228,13869434][G%5],at=c(w,b),$=b<-65?.065:at?.154:.014;o(0,0,.46,.46),a(w,b,1.14,1.54,$+.009);let U=G%3===1,W=U&&G%2===1,O=U?.93:1+G%4*.014,it=G%4===0?.035:.103+.024*(G%4),tt=f[G%f.length],ut=y[G%4],ct=O*1.44+$;i(m,tt,0,$+.872*O,0,1,O,.68);for(let Ct of[-1,1])s(Ct*.055,ct-.103,.078,.072,.09,.027,tt,-.188,0,Ct*.432);n(0,ct-.047,.012,.061,.145,et),s(.014,$+1.137*O,.122,.017,.4,.016,tt);for(let Ct=0;Ct<4;Ct++)e(.018,$+(1.07+Ct*.075)*O,.13,.014,.014,.009,M);U?i(h,tt,0,$+.17,0,1,O,.73):(i(g,ut,0,$+.808*O,0,2.01,.214,1.28),n(0,$+.912*O,0,.145,.027,3615780));for(let Ct of[-1,1]){let ht=.097*Ct,yt=new H(ht,$+.073,it*Ct),It=new H(ht,$+.466*O,.051+it*Ct*.52),dt=new H(ht,$+.91*O,0);e(ht,$+.054,it*Ct+.054,.117,.101,.267,S),e(ht,$+.086,it*Ct-.016,.121,.112,.15,S);for(let[T,Z]of[[yt,It],[It,dt]]){let K=Z.clone().sub(T);i(g,U?M:ut,T.x,T.y,T.z,U?.75:1,K.length()/.48,1.11,new Ue().setFromUnitVectors(L,K.normalize()))}let Tt=W&&Ct===1,Et=-Ct*it*.57,wt=$+1.255*O,V=wt-.278,N=Tt?wt-.112:V-.256,j=Tt?.22:Et+.074-Ct*it*.42;if(t(Ct*.174,wt,0,Ct*.243,V,Et,.068,tt),e(Ct*.174,wt,0,.139,.137,.143,tt),e(Ct*.242,V,Et,.123,.128,.127,tt),t(Ct*.243,V,Et,Ct*.251,N+.032,j,.052,tt),e(Ct*.25,N,j,.066,.122,.085,et),Tt){t(.25,N-.11,.219,.35,ct+.456,-.014,.012,5060384),i(p,G%4===1?13741431:7419173,.35,ct+.421,-.015,1,1,1);for(let T=0;T<14;T++){let Z=T*Math.PI/7;t(.35,ct+.61,-.015,.35+.56*Math.sin(Z),ct+.423,-.015+.56*Math.cos(Z),.006,7558451)}}if(Ct<0&&G%4===2){i(_,k,-.314,N-.37,j,.78,1,1.26);for(let T=0;T<2;T++)t(-.257,N,j,-.32,N-.19,j+(T-.5)*.308,.009,5718316)}}!U&&G%4===0&&(s(0,ct-.113,.133,.047,.082,.025,6897708),s(0,ct-.277,.14,.055,.27,.015,5518129,-.023)),!U&&G%4===3&&(s(-.17,ct-.471,.09,.06,.63,.057,6768946,-.08,0,-.28),s(-.214,ct-.645,.103,.282,.21,.11,5782829),s(-.214,ct-.595,.171,.292,.109,.027,9598033)),i(u,et,0,ct,.017,1,1,1.14),i(d,M,0,ct+.14,-.004,1.012,.886,1.254);for(let Ct of[-1,1])e(Ct*.078,ct+.131,.012,.033,.071,.108,M);e(0,ct+.096,-.062,.158,.175,.089,M),e(0,ct+.096,.118,.028,.055,.038,et),e(0,ct+.077,.124,.031,.022,.026,et);for(let Ct of[-1,1])e(Ct*.089,ct+.095,.009,.03,.057,.038,et),e(Ct*.033,ct+.119,.111,.029,.011,.008,6769211),e(Ct*.033,ct+.117,.113,.021,.006,.006,13676437),e(Ct*.033,ct+.118,.116,.009,.008,.007,M),e(Ct*.034,ct+.135,.112,.037,.006,.008,4666666);if(e(0,ct+.051,.103,.044,.009,.008,8671555),e(0,ct+.048,.106,.031,.003,.006,6504498),U)e(0,ct+.123,-.119,.15,.147,.132,M);else if(G%5!==0){let Ct=G%4===0?3683377:13878174;n(0,ct+.177,0,.181,.016,Ct),n(0,ct+.219,0,.112,.081,Ct),e(0,ct+.248,0,.224,.083,.224,Ct),n(0,ct+.2,0,.114,.03,3813674)}}let z=[[4.01,1.66,1.18],[2.53,3.13,.33],[3.3,3.41,-.43],[-1.226,3.86,1.336],[-3.484,3.58,-1.671],[-4.278,3.741,-1.39],[-6.44,3.66,.12],[-10.33,3.4,2.483],[-12.568,3.804,.58],[3.59,-2.77,1.09],[4.622,-5.26,3.05],[4.26,-6.11,.43],[3.55,-7.769,2.899],[4.932,-17.81,.36],[6.854,-20.348,2.864],[5.091,-26.489,3.543],[16.29,2.56,2.19],[17.64,2.24,-2.32],[18.843,1.34,-1.25],[18.923,-.06,3.263],[20.369,-3.328,2.842],[20.731,-5.48,2.63],[17.896,-15.36,.215],[18.95,-15.437,-.393],[2.13,11.684,.062],[1.67,10.857,.04],[-.092,11.87,2.91],[-2.15,10.44,.175],[5.143,7.119,-1.811],[8.961,-22,-.511],[15.65,-36,.041],[18.68,29.95,3.602],[18.06,30.03,3.16],[6.02,23.86,2.446],[5.42,26.16,2.91],[16.31,22.89,1.123],[15.95,20.28,.806],[12.336,34.296,1.664],[33.139,1.052,1.685],[32.375,1.649,1.611],[-16.22,6.52,1.45],[9.07,10.75,-.16],[9.05,11.82,-.4],[10.07,11.55,-.88],[10.86,10.77,.12],[5.05,-13.727,1.091],[4.38,-12.94,2.05],[3.81,-9.8,.684],[-7.278,3.46,1.36],[-7.668,4.036,2.77],[-14.193,3.303,.118],[26.2,5.13,-1.07],[26.63,4.39,-1.92],[28.353,3.483,1.502],[44.641,18.601,-1.765],[45.393,19.103,-1.611],[4.699,43.331,.44],[4.066,44.187,2.826],[4.604,51.501,.896],[4.072,54.17,1.302],[4.775,54.66,-.526],[4.551,63.62,.138],[4.5,64.591,2.634],[4.098,71.217,3.12],[21.541,57.853,-.6],[21.43,56.936,.347],[21.221,66.257,-2.796],[22.14,71.319,3.02],[17.481,77.428,-1.28],[16.459,77.333,-1.197],[14.194,77.247,1.157],[8.356,90.606,1.42],[9.516,90.689,1.601],[1.153,91.37,-1.736],[-4.81,91.19,1.339],[21.566,90.69,2.514],[22.411,90.964,-1.072],[23.643,91.545,1.899],[10.178,103.736,2.019],[9.31,103.576,2.681],[7.74,103.77,-1.851],[17.228,103.523,-1.68],[45.42,5.091,-1.202],[45.37,4.287,-1.181],[48.965,4.208,1.26],[51.17,5.17,.28],[54.22,5.039,1.322],[54.785,5.32,-1.774],[50.12,-3.64,-1.417],[41.293,-3.628,2.08],[39.262,-2.469,1.77],[57.294,-11.636,-1.09]];z.push([6.138,-55.7,.21],[5.394,-56.12,1.231],[17.21,-58.96,3.21],[13.63,-65.59,.688],[10.92,-67.18,.043],[10.13,-67.5,-1.04],[15.16,-69.57,-.426],[21.914,-69.69,1.323],[22.623,-70.49,2.13]),z.forEach(([w,b,D],G)=>R(w,b,D,G)),r()}function jl({frame:i,box:t,add:e,post:n,ball:s,rod:r,arch:o,label:a,solid:c,cone:l,sectionName:u}){let d=Math.PI,m=d/180,h=13221805,g=14998474,_=10392193,p=15524557,f=10048318,y=7762026,S=3157544,M=3687236,k=[.14,6.37,10.62,14.77,19.62],L=new ke(1,.123,6,28),R=new Mn([[.054,0],[.031,.095],[.061,.25],[.025,.388],[.026,.47],[.053,.55]].map(V=>new At(...V)),5),z=(V,N,j)=>new ze(V,N,j,8,1,!1,d/8),w=(V,N,j,T,Z)=>e(L,Z,V,N,j,T,T,T);function b(V,N,j,T){t(V,N+.063,j,T,.126,.206,h),t(V,N+.694,j,T,.092,.24,g),t(V,N+.77,j,T+.02,.049,.266,h);let Z=Math.floor(T/.177);for(let K=0;K<Z;K++)e(R,g,V+((K+.5)/Z-.5)*T,N+.12,j,1,1,1);for(let K of[-1,1])t(V+K*(T-.132)/2,N+.378,j,.195,.76,.197,h)}let D=new Map;function G(V,N,j,T,Z,K=g,C=15){let A=[T.toFixed(3),Z,C].join(":");if(!D.has(A)){let F=[],B=[],x=[];for(let I=0;I<C;I++){let Y=I*d/C+.0025,ot=(I+1)*d/C-.0025,Q=T+Z*(I===(C-1)/2?1.43:1),Dt=F.length/3;for(let st of[0,.105])for(let[vt,Ot]of[[T,Y],[Q,Y],[Q,ot],[T,ot]]){F.push(vt*Math.cos(Ot),vt*Math.sin(Ot),st);let St=.99-I*7%11*.016;x.push(St,St,St)}B.push(Dt+4,Dt+5,Dt+6,Dt+4,Dt+6,Dt+7);for(let st=0;st<4;st++){let vt=Dt+st,Ot=Dt+(st+1)%4;B.push(vt,Ot,Ot+4,vt,Ot+4,vt+4)}}let v=new Ae;v.setAttribute("position",new oe(F,3)),v.setAttribute("color",new oe(x,3)),v.setAttribute("uv",new oe(new Float32Array(F.length/3*2).fill(.5),2)),v.setIndex(B),v.computeVertexNormals(),D.set(A,v)}e(D.get(A),K,V,N,j,1,1,1)}function et(V,N,j,T,Z,K=M){t(V,N+Z*.5,j,T,Z,.17,S);for(let C of[-1,1]){t(V+C*T*.245,N+Z*.53,j+.095,T*.432,Z*.864,.086,K);for(let A of[.28,.63,.8])t(V+C*T*.245,N+A*Z,j+.15,T*.441,.049,.061,S);t(V+C*T*.245,N+.116*Z,j+.153,T*.42,Z*.207,.069,5325107)}t(V,N+Z+.075,j,T+.246,.15,.29,_)}function at(V,N,j,T){for(let[Z,K,C]of[[-.185,1.06,.074],[-.105,1.18,.092],[0,1.39,.12],[.092,1.52,.076]])n(V,N+Z,j,T*K,C,g);if(t(V,N+.167,j,T*3.04,.106,T*3,h),T>.19)for(let Z=0;Z<12;Z++){let K=Z*d/6;s(V+1.18*T*Math.sin(K),N-.064,j+1.18*T*Math.cos(K),.082,.152,.08,h)}}function $(V,N,j,T,Z,K){t(V,N+Z/2,j,T,Z,K,f);for(let C=.23;C<Z-.1;C+=.598)t(V,N+C,j,T+.03,.103,K+.032,g);t(V,N+.122,j,T+.09,.225,K+.08,h),t(V,N+Z-.055,j,T+.1,.107,K+.088,g)}function U(V,N,j,T){let Z=T*.752,K=Math.atan(Z/(T/2)),C=new $e;C.moveTo(-T/2,0),C.lineTo(T/2,0),C.lineTo(0,Z),C.closePath(),e(new mn(C,{depth:.5,bevelEnabled:!1}),f,V,N,j-.5,1,1,1);for(let A of[-1,1])t(V+A*T*.25,N+Z*.5,j,T*.92,.135,.22,h,0,0,-A*K),t(V+A*T*.455,N+.61,j,.219,1.3,.31,g),n(V+A*T*.455,N+1.47,j,.17,.37,h),s(V+A*T*.455,N+1.78,j,.264,.42,.264,h);t(V,N+1.71,j+.052,1.52,3.44,.395,g);for(let A of[-1,1])t(V+A*.771,N+1.62,j+.23,.176,3.24,.217,h),t(V+A*.75,N+2.85,j+.27,.31,.136,.26,p),t(V+A*.273,N+1.464,j+.268,.43,2.025,.087,S),s(V+A*.273,N+2.451,j+.27,.425,.498,.088,S),G(V+A*.273,N+2.464,j+.295,.221,.088,p,9),t(V+A*.545,N+1.41,j+.32,.088,2.31,.091,h),t(V+A*.406,N+3.713,j+.18,1.13,.154,.481,g,0,0,-A*.54);w(V,N+2.89,j+.297,.178,h),s(V,N+2.89,j+.288,.279,.279,.053,S),t(V,N+3.29,j+.15,1.916,.184,.618,h),t(V,N+3.422,j+.184,2.091,.089,.7,p),n(V,N+4.03,j+.153,.071,.468,g),s(V,N+4.29,j+.153,.18,.22,.18,h)}function W(V){t(0,2.433,-.695,V*.81,4.524,.106,5322791),t(0,1.869,-.597,1.818,3.239,.116,3485224);for(let Z of[-1,1]){let K=Z*.432;t(K,1.829,-.523,.843,3.069,.095,6768946);for(let C=0;C<2;C++){let A=.708+.682*C;t(K,A,-.463,.694,.566,.067,4534309),t(K,A,-.422,.61,.488,.057,9860440),t(K,A,-.391,.549,.415,.029,6768946)}t(K,2.504,-.461,.681,1.423,.035,3687236);for(let C=-1;C<=1;C++)t(K,2.504+C*.363,-.426,.701,.038,.068,6768946);t(K,2.504,-.426,.036,1.435,.078,6768946),t(Z*.909,1.878,-.487,.122,3.369,.246,6768946),t(Z*.87,1.878,-.349,.033,3.369,.052,9860440),t(Z*.105,1.427,-.451,.096,.437,.037,12293472),r(Z*.105,1.29,-.378,Z*.105,1.56,-.378,.021,12293472);for(let C of[1.29,1.56])r(Z*.105,C,-.438,Z*.105,C,-.369,.019,12293472)}for(let Z of[3.469,3.572])t(0,Z,-.461,2.013,.112,.259,9860440);o(0,3.59,-.558,.899,.154,6768946),s(0,3.606,-.536,1.761,1.758,.06,2704201),t(0,3.187,-.492,1.817,.749,.029,6768946),t(0,3.24,-.383,1.813,.216,.154,6768946);for(let Z=0;Z<=8;Z++){let K=Z*d/8;r(0,3.598,-.433,.901*Math.cos(K),3.598+.901*Math.sin(K),-.433,.022,9860440)}G(0,3.597,-.466,.901,.101,6768946,13),s(0,3.61,-.406,.302,.285,.084,12293472),t(0,.195,-.42,2.033,.141,.99,_),t(0,.288,-.529,1.977,.089,.704,h)}function O(V,N){let T=6.044*Math.tan(d/8);i(V,N),e(z(2.48,2.48,21.38),3156515,0,10.73,0,1,1,1),c(0,0,5.75,5.75);for(let Z=0;Z<8;Z++){let K=Z*d/4;if(i(V+Math.sin(K)*3.022,N+Math.cos(K)*3.022,K),Z<=2){W(T);for(let A=1;A<=3;A++){let F=k[A],B=k[A+1]-F;for(let x of[-1,1])t(x*.557,F+B*.446,-.674,.081,B*.809,.129,4667949),A===3&&t(x*.302,F+2.831,-.669,.502,3.83,.119,2566178);t(0,F+1.427,-.674,1.22,.049,.127,4734003)}}let C=-T/2;n(C,2.327,.011,.257,3.42,h);for(let[A,F,B]of[[.334,.401,.5],[.687,.338,.231],[.87,.284,.086],[3.873,.312,.085]])n(C,A,.011,F,B,g);at(C,3.989,.011,.246),o(0,4.114,-.196,T/2,.484,h,1.07),G(0,4.116,.026,T/2,.23,h);for(let A=0;A<3;A++)t(0,5.51+A*.185,-.153,T,.176,.398,A===2?g:h);w(0,5.516,.112,.265,_),s(0,5.516,.086,.449,.449,.14,g),Ct(0,5.516,.178,.217);for(let[A,F]of[[.053,.297],[.079,.284],[.117,.279],[.162,.266]])n(C,.89+A,.011,F,.032,_),n(C,3.655+A,.011,F,.029,g);for(let A=0;A<4;A++)t(0,5.673+A*.157,.101,T-.013,.026,.024,_);e(ct,_,0,4.114,.135,T/2,T/2,.83);for(let A of[-1,1])t(A*(T/2-.161),6.038,.149,.067,.469,.095,h);t(0,6.034,-.1,T,.478,.38,h);for(let A=0;A<6;A++)t((A-2.5)*T/6,20.984,.202,.154,.222,.325,g);t(0,21.77,.17,T-.242,.582,.081,_),t(0,21.77,.222,T-.367,.479,.074,h);for(let A of[-1,1])t(A*(T/2-.089),21.761,.194,.157,.739,.123,g);a(0,6.025,.105,T*.953,.393,Z===1?"POST OFFICE":Z===2?"PEDDER  STREET":" ",3025187,16247505);for(let A of[1,2,3]){let F=k[A],B=(A===3?21.14:k[A+1])-F,x=F+B-(A===3?1.722:1.485),v=A===3?.822:.618;if(t(0,F-.06,-.083,T,.202,.617,g),t(0,F-.21,-.05,T,.076,.474,h),A===1)b(0,F,.019,T);else{t(0,F-.04,.156,1.58,.178,.947,g);for(let I of[-1,1])t(I*.521,F-.331,.178,.198,.678,.606,_,.49),s(I*.521,F-.524,.289,.175,.259,.21,h);b(0,F,.54,1.525);for(let I of[-1,1])for(let Y=0;Y<3;Y++)e(R,h,I*.715,F+.12,.061+Y*.16,1,1,1);for(let I=-3;I<=3;I++)t(I*.217,F-.197,.596,.097,.174,.144,g);for(let I of[-1,1])e(tt,h,I*.501+.095,F-.157,.084,.646,.537,.689,ut);for(let I of[-1,1])t(I*.722,F+.67,.196,.105,.101,.686,g)}for(let I of[-1,1]){let Y=v+(T/2-v)*.5;$(I*Y,F,-.149,T/2-v,B-.05,.408),n(I*v,(F+x)*.5,.08,.054,x-F,g),at(I*v,x-.127,.079,.079)}o(0,x,-.154,v,.391,f),G(0,x,.057,v,.135,g),e(ct,_,0,x,.16,v+.025,v+.025,.88);for(let I of[-1,1])n(I*(v+.073),(F+x)*.5,.097,.032,x-F,_);if(t(0,x+v+.32,-.14,v*2,.339,.392,f),A===3){n(0,F+2.468,.063,.056,3.7,h),at(0,x-.119,.066,.063);for(let I of[-1,1])G(I*.369,x,.093,.325,.079,h,9);s(0,x+.431,.145,.343,.343,.063,S),w(0,x+.431,.205,.181,p);for(let I=0;I<5;I++)t(I*.485-.97,21.057,.086,.158,.287,.355,h)}else t(0,x+v+.213,.046,.208,.39,.116,h)}for(let[A,F,B]of[[21.19,.66,.219],[21.36,.807,.113],[21.775,.45,.784],[22.198,.644,.091]])t(0,A,-.073,T+.1,B,F,A===21.775?h:g)}i(V,N),e(z(.956,3.13,4.58),y,0,24.42,0,1,1,1);for(let Z=0;Z<8;Z++){let K=d/8+Z*d/4;r(Math.sin(K)*3.13,22.15,Math.cos(K)*3.13,Math.sin(K)*.985,26.78,Math.cos(K)*.985,.056,_)}for(let Z of[0,2,4,6]){let K=Z*d/4;i(V+2.79*Math.sin(K),N+2.79*Math.cos(K),K),t(0,23.53,-.46,1.49,3.02,1.17,h),t(0,23.435,.142,.908,2.137,.112,_),t(0,23.456,.203,.814,1.924,.044,7695970);for(let C=0;C<10;C++)t(0,22.57+C*.193,.238,.77,.123,.076,9142898,-.33);s(0,24.455,.14,.89,.777,.116,_),G(0,24.372,.18,.464,.119,g);for(let C of[-1,1])n(C*.744,23.664,.179,.118,3.062,g),at(C*.744,24.981,.17,.135),t(C*.787,22.386,.203,.372,.41,.433,g),s(C*.799,25.48,.148,.225,.316,.225,g);t(0,25.093,.083,1.96,.107,.518,g),G(0,25.129,.147,.686,.182,p),s(0,25.08,-.011,1.404,1.375,.38,h),t(0,25.46,.192,.136,.737,.24,p),s(0,26.023,.192,.219,.28,.219,g)}i(V,N);for(let[Z,K,C,A,F]of[[26.66,.439,1.32,.911,_],[26.97,.187,1.36,1.36,h],[27.179,.223,1.08,1.16,g],[29.058,.241,1.084,.932,g],[29.22,.11,1.139,1.139,_],[29.729,.939,.065,1.13,y]])e(z(C,A,K),F,0,Z,0,1,1,1);for(let Z=0;Z<8;Z++){i(V,N);let K=Z*d/4,C=Math.sin(K),A=Math.cos(K),F=Math.sin(K+d/4),B=Math.cos(K+d/4);n(.815*C,28.071,.815*A,.098,1.756,g),n(1.244*C,27.514,1.244*A,.025,.923,S),r(1.244*C,27.946,1.244*A,1.244*F,27.946,1.244*B,.035,S),i(V,N,K+d/8),o(0,28.59,.752,.321,.154,h)}i(V,N),n(0,30.54,0,.055,.982,S),s(0,30.453,0,.345,.296,.345,S)}let it=new $e;it.moveTo(0,0),it.lineTo(1.069,0),it.lineTo(1.069,-.17),it.bezierCurveTo(1.084,-.68,.247,-.542,.295,-1.464),it.lineTo(.11,-1.574),it.lineTo(0,-1.574),it.closePath();let tt=new mn(it,{depth:.276,bevelThickness:.024,bevelSize:.024,bevelSegments:2,curveSegments:9}),ut=new Ue().setFromAxisAngle(new H(0,1,0),-d/2),ct=new ke(1,.047,5,20,d);function Ct(V,N,j,T){s(V,N,j,T*.682,T*.682,T*.591,g);for(let Z=0;Z<8;Z++){let K=Z*d/4;s(V+T*.573*Math.sin(K),N+T*.573*Math.cos(K),j,T*.38,T*.38,.061,p)}}function ht(V,N,j,T,Z){let K=j==="pedder",C=12169635,A=N*.376;for(let B=0;B<4;B++){let x=k[B],v=k[B+1]-x,I=B>0&&!K&&Z?.816:0,Y=x+(B===0?3.985:B===3?3.05:2.59),ot=B===0?A:(N-.61)*.5,Q=B>0&&K&&Z&&B<3,Dt=Q?1.206:I+.032;if(t(V,x+v*.5,-2.45,N+.009,v,.327,B===0?_:f),et(V,x,-2.254,N*.621,v*.765),t(V,x-.095,-1.238+Dt/2,N+.01,.196,2.75+Dt,h),t(V,x-.116,Dt+.116,N+.017,.185,.29,g),t(V,x-.311,Dt+.03,N+.008,.092,.268,_),B>0){if(b(V,x,Dt,N),Q||I)for(let st of[-1,1]){let vt=V+st*(N/2-.089);n(vt,x+.52,Dt,.124,1.03,h),n(vt,x+1.053,Dt,.155,.077,g),s(vt,x+1.195,Dt,.231,.266,.231,h)}if(j!=="north"&&(B+T)%3!==0)for(let st of[-1,1]){let vt=V+st*N*.38;t(vt,x+1.84,-1.998,.404,2.72,.096,5782829);for(let Ot=0;Ot<12;Ot++)t(vt,x+.629+Ot*.214,-1.929,.328,.115,.066,4077611,-.37)}if(Q){for(let st of[-1,1])e(tt,h,V+st*N*.368+.138,x-.192,.154,1.109,1,1,ut),t(V+st*N*.368,x-.323,1.188,.378,.208,.394,g),s(V+st*N*.368,x-1.741,.385,.204,.236,.177,h);for(let st=-4;st<=4;st++)t(V+st*.303,x-.239,Dt+.163,.163,.203,.176,h)}}if(B===0){for(let st=0;st<12;st++)t(V-N/2,.326+.317*st,-.138,N-2*ot,.305,.754,st%3===0?h:C);t(V-N/2,.479,-.119,N-2*ot+.117,.623,.951,_);for(let st of[.79,3.859,4.011])t(V-N/2,st,-.064,N-2*ot+.119,.119,.915,g);if(o(V,Y,-.163,ot,.75,h),j!=="north"){t(V,1.053,-2.049,N*.691,.103,.176,h);for(let st=-2;st<=2;st++)t(V+st*N*.106,3.86,-2.067,.043,1.264,.051,5782829);for(let st of[-1,1])n(V+st*(ot+.056),2.41,.266,.088,3.02,h);(T===3||T===9)&&a(V,3.19,-1.896,1.434,.25,"POST  OFFICE",3157544,g)}e(ct,_,V,Y,.353,ot+.013,ot+.013,1);for(let st=1;st<=11;st++)t(V-N*.5,.167+st*.317,.235,N-2*ot-.049,.018,.025,_);if(T%4===2&&j!=="north"){let st=V-N*.5;n(st,9.484,.496,.061,18.73,5458493);for(let vt=.623;vt<19;vt+=2.17)n(st,vt,.496,.09,.133,7496275),t(st,vt,.359,.264,.062,.308,_);r(st,18.79,.491,st,19.211,.055,.069,5654839),r(st,.43,.495,st,.221,.731,.075,5458493),n(st,18.789,.495,.146,.226,5458493)}if(j!=="north"){t(V,4.933,-1.37,N*.814,.138,1.803,_),n(V,4.47,-1.054,.024,.921,S),n(V,4.024,-1.054,.163,.057,S),s(V,3.913,-1.054,.269,.327,.269,p);for(let st of[-1,1])for(let vt=0;vt<4;vt++)t(V+st*N*.151,1.42+vt*.388,-2.061,N*.242,.041,.072,S)}t(V,Y+ot+.376,-.113,N,.64,.653,h);for(let st=0;st<6;st++)t(V-N/2,Y+.154+st*.306,-.109,N-ot*2,.295,.686,h);G(V,Y,.232,ot,.284,12102808),t(V,Y+ot+.227,.331,.24,.576,.19,h),j!=="north"&&(w(V,Y+ot+.315,.438,.193,_),Ct(V,Y+ot+.315,.463,.166));for(let st=0;st<3;st++)t(V,5.82+.182*st,.036,N,.071,.541,g)}else{let st=V-N/2;$(st,x,I-.07,.558,v,.632);for(let vt of[.844,2.44,2.626,4.03])t(st,x+vt,I-.04,.724,.132,.787,h);if(B===3&&Z){for(let vt of[-1,1]){let Ot=V+ot*.5*vt;o(Ot,Y+.071,I-.138,ot*.5,.456,f),G(Ot,Y+.071,I+.105,ot*.5,.128,h),t(Ot,Y+ot*.5+.54,I-.115,ot,.946,.421,f)}n(V,x+1.563,I,.098,3.131,g),at(V,Y-.09,I,.137)}else B===3&&K?(t(V,x+3.994,I-.12,N,1.44,.512,f),t(V,x+3.29,I-.03,N,.181,.651,h),n(V,x+1.668,I,.112,3.212,h),at(V,x+3.146,I,.112)):(o(V,Y,I-.148,ot,.563,f),G(V,Y,I+.135,ot,.149,h),t(V,Y+ot+.318,I-.107,N-.592,.388,.51,f),t(V,Y+ot+.081,I+.234,.154,.373,.133,g));if(!K&&Z&&B===1)for(let vt of[-1,1]){let Ot=V+vt*N*.39;e(tt,h,Ot+.204,6.117,.058,.978,1.332,1.46,ut),t(Ot,5.845,.642,.572,.442,1.06,g),n(Ot,3.909,-.016,.231,.41,h)}}}let F=Z&&!K?.809:0;t(V,19.42,-1+F*.5,N+.073,.231,2.731+F,g),t(V,19.215,F,N+.02,.11,.637,h);for(let B=0;B<6;B++)t(V-N*.5+(B+.5)*N/6,19.084,F+.15,.142,.26,.292,h);if(Z&&T%3===0?U(V+(K?0:N*.5),19.529,F+.061,N*1.856):b(V,19.53,F-.121,N-.085),T%4===1){t(V,20.934,-2.81,.876,3.19,.861,f);for(let B of[21.56,22.304,22.49])t(V,B,-2.81,1.04,.123,1.022,h);for(let B of[-1,1])n(V+B*.247,22.727,-2.81,.135,.41,_)}}u("post");let yt=13,It=2.96,dt=yt*It,Tt=2.48+dt+2.48;i();let Et=-Tt/2,wt=Tt-.61;t(Et,3.139,Et,wt,6.278,wt,f),t(Et,6.297,Et,18.34,.076,15.34,_);for(let V of[-1,1]){let N=(wt-18.288)/2,j=(wt-15.24)/2,T=Et+V*(9.144+N/2),Z=Et+V*(7.62+j/2);t(T,12.79,Et,N,13.07,wt,f),t(Et,12.79,Z,18.288,13.07,j,f),t(T,19.339,Et,N+.082,.19,wt+.062,y),t(Et,19.339,Z,18.288,.19,j,y);for(let K of[0,1]){i(Et+(K?9.144*V:0),Et+(K?0:7.62*V),K?-V*d/2:V>0?d:0);for(let C=1;C<=3;C++){t(0,k[C],0,K?15.24:18.288,.219,.249,h);for(let A=-2;A<=2;A++)et(A*(K?2.89:3.51),k[C]+.31,0,1.746,2.914)}}i()}c(Et,Et,wt,wt);for(let[V,N,j,T]of[[2.016,-Tt/2,d/2,"pedder"],[-Tt/2,2.016,0,"desvoeux"],[-Tt/2,-Tt-2.016,d,"north"]]){i(V,N,j);for(let Z=0;Z<yt;Z++){let K=(yt/2-Z-.5)*It,C=Z<2||Z>=yt-2||Z===6||Z===7;ht(T==="pedder"?-K:K,It,T,Z,C)}c(0,-.233,dt,.761);for(let Z=1;Z<=3;Z++)$(dt*.5,k[Z],-.041,.586,k[Z+1]-k[Z],.654);for(let Z=0;Z<12;Z++)t(dt*.5,.326+.317*Z,-.138,.708,.305,.754,h);t(0,19.456,-3.09,dt,.58,6.04,y);for(let Z of[-1,1])t(0,20.49,-3.236+Z*1.584,dt,.19,3.783,y,Z*.546);t(0,21.427,-3.236,dt,.203,.274,_);for(let Z=0;Z<126;Z++){let K=dt*((Z+.5)/126-.5);for(let C of[-1,1])r(K,21.495,-3.236,K,19.629,-3.236+C*3.081,.043,6512216)}}O(0,0),O(0,-dt-4.96);for(let[V,N,j]of[[-dt-4.96,2.016,0],[-dt-4.96,-Tt-2.016,d]]){i(V,N,j);for(let T of[-1,1])ht(T*1.24,2.48,"end",2,!1);c(0,-.38,4.96,1.169)}i(),t(-dt-4.96,9.794,-dt/2-2.48,5.211,19.58,dt+.29,f),t(-dt-4.96,19.647,-dt/2-2.48,5.304,.149,dt+.3,y),t(-dt-7.55,19.867,-dt/2-2.48,.167,.551,dt+.3,h),c(-dt-4.96,-dt/2-2.48,5.211,dt+.29),u("street")}function Ql({frame:i,add:t,box:e,post:n,ball:s,rod:r}){i(),e(0,-.627,-189,510,.179,248,7837336),e(13,-.571,-70.95,38.405,1.234,12.192,11379607),e(13,-.122,-107.46,12.192,.473,60.96,9867136);for(let h=-17;h<=17;h++)e(13+h*1.089,.062,-65.59,1.069,.066,.554,11379607);for(let h=0;h<109;h++)e(13,.116,-77.31-h*.556,12.105,.025,.54,h%3?11181963:11247243);for(let h of[-1,1]){let g=13+h*4.35;for(let _=0;_<14;_++){let p=-78.6-4.315*_;n(13+h*5.465,-.676,p,.216,1.591,3162944),n(g,1.921,p,.104,3.69,3162944);for(let[f,y,S]of[[.373,.185,.49],[.647,.134,.11],[2.85,.156,.145],[3.604,.217,.209]])n(g,f,p,y,S,3162944);for(let f of[-1,1])r(g,2.533,p,g,3.769,p+f*1.656,.053,3162944),r(g,3.103,p,g,3.769,p+f*.708,.039,3162944);r(g,3.762,p,13,5.619,p,.081,3162944),r(g,3.746,p,13,3.746,p,.063,3162944),r(g,2.651,p,13+h*3.031,3.759,p,.059,3162944);for(let f=1;f<5;f++)r(g-h*f,3.775,p,g-h*f,3.752+f*.422,p,.027,3162944);if(_%3===1)for(let f=0;f<5;f++)e(13+h*6.51,.081-f*.178,p+.535*f,1.09,.165,.57,11379607);else{let f=13+h*5.776;if(n(f,.526,p,.056,.817,3162944),_!==13)for(let y of[.52,.929])r(f,y,p,f,y,p-4.314,.035,3162944)}}e(g,3.754,-106.792,.209,.258,58.842,3162944),e(13+h*2.544,4.662,-106.792,5.536,.133,55.99,5857625,0,0,-h*.391);for(let _=0;_<=90;_++){let p=-78.91-_*.616;r(13,5.76,p,13+h*5.094,3.684,p,.027,8356989)}for(let _ of[-1,1]){let p=-106.792+_*27.89;for(let f=0;f<14;f++){let y=(f+.5)/14;e(13+h*2.543,3.562-y*.675,p+_*(.414+y*3.37),5.144,.112,.271,5857625,.191*_)}n(g,1.552,p+_*3.549,.126,2.989,3162944),r(g,2.874,p+_*3.549,g,3.715,p,.093,3162944),r(g,2.875,p+_*3.549,13,2.875,p+_*3.549,.073,3162944),r(g,1.941,p+_*3.549,g-h*1.147,2.879,p+_*3.549,.056,3162944);for(let f=0;f<4;f++)r(13+h*f*1.31,3.53,p+_*.42,13+h*f*1.31,2.875,p+_*3.789,.038,3162944)}for(let _=0;_<2;_++){let p=13+h*(6.76+_*10.566);n(p,1.731,-75.645,.073,3.362,3162944),n(p,.496,-75.645,.201,.876,3162944),n(p,3.287,-75.645,.265,.174,3162944),s(p,3.597,-75.645,.472,.596,.472,16773573),n(p,3.915,-75.645,.26,.085,3162944)}}e(13,5.723,-106.792,.287,.201,56.133,3162944);let u=new Ae,d=[],m=[];for(let h=0;h<=16;h++){let g=h/8-1,_=Math.pow(1-g*g,.63),p=g*5.96;for(let f of[-1,1])d.push(f*1.49*_,.31*g*g,p,f*1.17*_,-.682,p);if(h)for(let f of[0,2]){let y=4*h+f;f?m.push(y-4,y,y-3,y-3,y,y+1):m.push(y-4,y-3,y,y-3,y+1,y)}}u.setAttribute("position",new oe(d,3)),u.setIndex(m),u.computeVertexNormals();for(let[h,g,_,p]of[[-13,-91,.76,.97],[32,-89,1.1,.88],[-4,-114,-1.29,.76],[45,-125,.31,.8],[4,-153,.83,.87],[-37,-143,.64,1.14]]){i(h,g,_),t(u,5782829,0,.047,0,p,p,p),e(0,.046,-.516,2.48*p,.146,6.527*p,7427902);for(let f of[-1,1])for(let y=-2;y<=2;y++)n(f*1.03*p,.681*p,y*p,.056*p,1.303*p,5782829);e(0,1.359*p,0,2.493*p,.116,5.344*p,12891536),n(0,2.346*p,2.371*p,.056,4.763*p,5782829),r(0,4.677*p,2.371*p,0,.164,5.39*p,.017,5782829)}for(let[h,g,_]of[[-28,-175,.234],[52,-185,-.071]]){i(h,g,_),e(0,.314,0,35,2.457,7.246,3159865),e(1,2.454,0,21,1.906,6.484,13286046),e(4,4.153,0,7,1.625,5.732,11379607);for(let p=0;p<12;p++)e(p*1.682-8,2.685,3.25,.86,.724,.094,3162944);n(-2,5.665,0,.861,4.777,7356466),n(-2,7.711,0,.895,.788,3162944);for(let p of[-1,1])n(12*p,6.205,0,.095,10.991,5782829),r(12*p,11.578,0,p*5,3.572,0,.042,3162944)}i();for(let h=0;h<3;h++){let g=[],_=[];for(let f=0;f<=440;f++){let y=f-220,S=-193-h*25,M=12+h*9+5*Math.sin(y*.081+h)+8*Math.cos(y*.031-h)+2.435*Math.sin(y*.232)+Math.cos(f*14.931)*.619;g.push(y,-2,S,y,M,S-12);let k=f*2;f&&_.push(k-2,k,k-1,k-1,k,k+1)}let p=new Ae;p.setAttribute("position",new oe(g,3)),p.setIndex(_),p.computeVertexNormals(),t(p,[6649958,6782843,7835543][h],0,0,0,1,1,1)}for(let h=-21;h<=21;h++){let g=1.246+Math.sin(h*46.561)*.958+(h+28)%5*.685;e(h*5.601,g*.5,-191,5.547,g,4.1,h%4?10131849:7964808)}}function th({frame:i,display:t,prism:e,box:n,post:s,arch:r,windowBay:o,railing:a,label:c,solid:l,ball:u,add:d,rod:m,sectionName:h}){let g=Math.PI,_=14998730,p=15656917,f=13617076,y=9932155,S=2701628,M=5783088,k=4084561,L=2*g;function R(U,W,O,it,tt,ut,ct){i(U,W,O);let Ct=it*tt,ht=ct===1?3.77:4.18,yt=ct===2?11968129:_,It=5+ut*ht;n(0,It/2,-4.36,Ct,It,5.4,yt),O!==.49&&l(0,-1.41,Ct,3.19);for(let dt=0;dt<it;dt++){let Tt=(dt+.5)*tt-Ct/2,Et=Tt-tt/2;n(Tt,2.24,-1.58,tt-.37,4.36,.22,M);for(let wt of[-1,0,1])n(Tt+wt*tt*.285,2.036,-1.427,tt*.261,3.72,.106,k);if(ct===1||ct===0){(dt%3!==0||ct===1)&&Math.abs(U)<69&&t(Tt,-1.338,tt-.28,(dt+ct)%6),n(Tt,3.772,-1.291,tt-.201,.106,.195,M);for(let wt=-3;wt<=3;wt++)n(Tt+wt*tt*.12,4.054,-1.301,.039,.509,.077,M)}if(ct===1){n(Et,It*.5,-.112,.613,It,.52,f);for(let wt=0;wt<12;wt++)n(Et,.29+wt*.378,.035,.855,.359,.684,wt%4?_:f);n(Et,.416,.044,.904,.613,.783,y),n(Et,4.492,.03,.974,.236,.835,p);for(let wt=0;wt<ut;wt++){let V=5+wt*ht;n(Tt,V+1.75,-.48,tt-.4,ht,.53,11774615);for(let N of[-1,0,1]){let j=Tt+N*tt*.255;n(j,V+1.914,-.18,tt*.227,2.565,.141,S),n(j,V+2.51,-.072,tt*.199,1.17,.079,k),n(j,V+1.933,-.01,.034,2.475,.124,f),n(j,V+1.55,-.01,tt*.213,.063,.089,f),n(j,V+.152,-.177,tt*.221,.637,.347,8615777)}n(Tt,V+.582,-.074,tt-.61,.112,.441,p),n(Et,V+.872,.147,.149,ht,.137,p)}}else{s(Et,2.488,0,.274,4.962,_),s(Et,.66,0,.369,1.322,y),s(Et,4.61,0,.416,.267,_);for(let wt=0;wt<ut;wt++){let V=5+wt*ht;if(o(Tt,V+1.82,-1.591,1.92,2.86,M,f,!1),s(Et,V+ht*.5,0,.198,ht,p),s(Et,V+.49,0,.297,.979,yt),s(Et,V+2.611,0,.316,.176,yt),ct===0){if((ut===5?wt===2:wt===1)?n(Tt,V+3.791,-.146,tt,.78,.642,yt):r(Tt,V+2.669,-.145,tt*.5,.648,yt,.706),dt%3===1&&wt<2){let j=1.06+.38*((dt+wt)%3);n(Tt,V+3.37-j/2,-.428,tt-.65,j,.048,11968897),n(Tt,V+3.37-j,-.425,tt-.62,.073,.1,M)}(wt<2||dt%2===0)&&n(Et,V+2.527,.01,.566,.079,.585,y),(wt===0||wt===3)&&s(Et,V+.905,.057,.237,.157,p)}if(ct===2){for(let N of[-1,1])n(Et+N*.302,V+3.356,0,.092,1.296,.135,p,0,0,-N*.48);(dt+2*wt)%5===2&&n(Tt,V+3.326,.123,tt-.433,1.344,.078,12627340,.114)}a(Tt,V,.101,tt,yt,!0)}}}for(let dt=0;dt<=ut;dt++){if(ct===1&&dt>0&&dt!==ut&&dt!==ut-2)continue;let Tt=5+dt*ht;n(0,Tt-.149,-.706,Ct+.212,.288,2.296,p),n(0,Tt-.393,-.572,Ct+.129,.138,1.741,y),ct===1&&n(0,Tt+.067,-.602,Ct+.47,.115,2.785,_)}if(n(0,It+.422,-.167,Ct+.208,.93,.38,yt),n(0,It+.927,-.167,Ct+.319,.147,.66,p),ct===2)for(let dt=0;dt<it;dt++){let Tt=(dt+.5)*tt-Ct/2;n(Tt,It+.478,.054,2.65,.438,.049,y);for(let Et=-2;Et<=2;Et++)n(Tt+Et*.523,It+.474,.105,.096,.538,.18,_)}}let z=.49,w=43.56;e([[23.2,-44.4],[64,-44.4],[64,-18.8],[25.81,1.4],[23.2,-.92]],0,25.92,f),R(21.41,-22.62,-g/2,11,3.96,5,0),R(25.81+Math.cos(z)*w/2,3.42-Math.sin(z)*w/2,z,11,3.96,5,0),R(25.81+Math.cos(z)*(w+18),3.42-Math.sin(z)*(w+18),z,9,4,4,2),e([[63,-44.4],[94,-44.4],[94,-36.02],[63,-19.52]],0,21.58,f),i(42,-44.22,g);for(let U=-4;U<=4;U++)for(let W=0;W<6;W++)o(U*4.12,2.226+W*4.261,.365,1.973,2.702,M,_,!1);let b=4.4;for(let U=0;U<3;U++){let W=-(U+.5)*g/6,O=b*Math.cos(g/12),it=2*b*Math.sin(g/12);i(25.81+Math.sin(W)*O,-.98+Math.cos(W)*O,W),l(0,-.553,it,1.46),n(0,12.941,-2.386,it,25.91,1.36,f),n(0,2.31,-1.528,it-.032,4.62,.282,k),t(0,-1.346,it-.08,1);for(let tt=0;tt<6;tt++){let ut=tt===0?.063:5+4.18*(tt-1);if(n(0,ut-.115,-.654,it+.187,.31,2.24,p),tt>0){if(n(0,ut-.365,-.543,it+.128,.19,1.68,f),a(0,ut,.155,it,p,!0),tt===3)n(0,ut+3.731,-.093,it,.88,.429,p);else if(tt>=4){for(let ct of[-1,1])r(ct*it*.25,ut+2.705,-.097,it/4,.429,p,1.53);s(0,ut+1.336,0,.094,2.683,p),s(0,ut+2.648,0,.151,.131,_),s(0,ut+.517,0,.125,.854,f)}else r(0,ut+2.562,-.097,it/2,.429,p,1.125);n(0,ut+3.897,-.144,it+.05,.526,.43,_),o(0,ut+1.92,-1.638,1.376,2.81,M,y,!1);for(let ct of[-1,1]){n(ct*.866,ut+1.921,-1.468,.283,2.772,.127,3428425);for(let Ct=0;Ct<14;Ct++)n(ct*.866,ut+.684+Ct*.19,-1.396,.244,.101,.066,2439476,-.48)}}s(-it/2,ut+(tt?1.414:2.42),0,tt?.136:.173,tt?2.85:4.84,p),s(-it/2,ut+.222,0,.217,.448,f),s(-it/2,ut+(tt?2.719:4.004),0,.224,.18,f)}for(let tt of[.251,.433,3.848,4.034,4.891,5.014,17.413,25.87])s(-it/2,tt,0,.283,.126,p);n(0,4.37,.031,it+.087,.943,.42,5523768),c(0,4.369,.265,it+.087,.861,"CANADIAN  PACIFIC",4800307,p,0,!1,!1,[2-U,3]);for(let tt of[4.894,17.466,25.899])n(0,tt,-.51,it+.24,.218,2.109,p);a(0,25.948,0,it,_,!0)}i(25.81,3.42,.49);for(let U of[0,11.88,27.72]){s(U,12.972,.344,.068,25.875,4868416);for(let W=.8;W<25;W+=3.15)s(U,W,.344,.096,.148,6773577)}n(4.467,4.37,-.12,8.96,.91,.217,4800307),c(4.467,4.37,.013,8.801,.79,"CANADIAN  PACIFIC",4800307,p);for(let U=1;U<9;U++)l(3.96*U,-1.21,3.74,1.65);i(),n(-19,8.74,33.42,40.431,17.5,21.11,_),l(-19,33.42,40.431,21.11),R(-21,20,g,10,4,3,0),R(3,34,g/2,5,4,3,0);for(let[U,W,O,it]of[[3,34,g/2,5],[-21,20,g,10]]){i(U,W,O);for(let tt=0;tt<it;tt++){let ut=(tt+.5-it/2)*4;r(ut,3.247,-.208,1.759,.697,f,.927);for(let ct=0;ct<9;ct++)n(ut-2,.271+.357*ct,0,.752,.345,.71,_);n(ut-2,3.203,.067,.961,.191,.923,14866373);for(let ct of[-1,1])s(ut+ct*1.703,6.323,.133,.115,2.62,p);n(ut,9.077,.125,4.04,.195,.856,p);for(let ct of[9.388,13.578])n(ut-2,ct+2.051,.139,.492,4.134,.619,f)}}i(1,22,3*g/4),l(0,-.65,5.66,1.4),n(0,8.64,-2.12,5.74,17.28,1.71,f);for(let U of[0,5,9.18,13.36]){o(0,U+2.09,-1.253,2.68,3.49,M,f,!1);let W=U+(U===0?3.11:2.55);U!==9.18?r(0,W,-.18,1.72,.68,_,.91):n(0,U+3.76,-.222,3.62,.866,.59,_);for(let O of[-1,1])n(O*2.24,U+2.12,-.146,1.132,4.387,.767,_),s(O*1.69,U+1.53,.177,.17,3.09,p),s(O*1.69,W-.072,.177,.262,.197,p),U>0&&s(O*1.43,U+1.78,.107,.117,3.584,p);U>0&&a(0,U,.107,3.42,p,!0)}for(let U of[4.93,9.13,13.33,17.46])n(0,U,-.653,5.99,.301,2.493,p);n(0,19.12,-1.615,5.37,3.448,4.197,_);for(let U of[-1,1]){o(1.12*U,19.115,.538,1.455,1.78,S,f,!1);for(let W=0;W<3;W++)n((.69+W*.756)*U,20.678,.643,.241,.516,.807,f)}for(let[U,W,O]of[[20.97,6.1,.33],[21.47,4.87,.81],[21.997,4.95,.22],[22.55,3.54,1],[23.156,3.75,.21]])n(0,U,-1.636,W,O,W*.87,p);s(0,24.8,-1.66,.047,3.354,S),i(),n(48,17.631,44,44,35.27,42,12366497),l(48,44,44,42),R(23,44,-g/2,10,4,8,1),R(47,20,g,10,4,8,1),i(25,22,-3*g/4),l(0,-.58,5.66,1.49),n(0,17.58,-2.019,5.715,35.16,1.101,f);for(let U=0;U<9;U++){let W=U?5+3.77*(U-1):.132;if(o(0,W+1.71,-1.372,3.94,2.961,S,y,!1),n(0,W-.119,-.671,5.96,.252,2.439,p),U&&(n(0,W+.35,.214,5.754,.725,.239,_),n(0,W+.753,.214,5.863,.106,.341,p),U===1||U===7))for(let O=-11;O<=11;O++)n(O*.22,W+.37,.336,.126,.126,.03,y,0,0,g/4);for(let O of[-1,1])if(n(O*2.702,W+1.909,-.37,.514,3.975,.877,f),!U)for(let it=0;it<11;it++)n(O*2.65,.319+it*.405,-.13,.694,.39,.713,_)}n(0,35.35,-.443,6.03,.332,2.458,p),i(23,20),c(9.9,4.069,-.377,11.481,.9,"GLOUCESTER  BUILDING",S,p,g),c(-.396,4.069,10,11.013,.9,"GLOUCESTER  HOTEL",S,p,-g/2),c(-.42,3.124,4.26,2.62,.5,"PEDDER  STREET",p,S,-g/2),c(4.55,3.124,-.42,3.257,.5,"DES VOEUX ROAD C.",p,S,g);let D=30.25,G=27.25;i(D,G);for(let[U,W,O,it]of[[36,9,4,f],[40,7.86,6.2,_],[43.31,8.22,.51,f],[43.91,6.89,.75,y]])n(0,U,0,W,O,W,it);d(new ze(3.05,4.567,2.652,4,1,!1,g/4),8550502,0,45.536,0,1,1,1),s(0,47.282,0,.079,1.22,S);let et=new ke(1.524,.069,6,48),at=new ts(1.522,48),$=["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"];for(let U=0;U<4;U++){i(D,G,U*g/2);for(let W of[-1,1]){n(W*3.722,40.413,3.939,.226,5.397,.163,p);for(let O=0;O<3;O++)n(W*(.623+O*.421),45.635,2.653,.152,1.761,.141,S,-.386)}d(et,S,0,40.26,4.078,1,1,1),d(at,p,0,40.26,4.036,1,1,1);for(let W=0;W<12;W++){let O=W*g/6;c(1.216*Math.sin(O),40.26+1.216*Math.cos(O),4.06,.419,.369,$[W],p,S,0,!1,!1)}m(0,40.26,4.148,-.562,40.708,4.148,.069,S),m(0,40.26,4.148,.861,39.551,4.148,.049,S),u(0,40.26,4.15,.19,.19,.19,S)}for(let[U,W,O,it,tt]of[[-19,33.42,17.55,40.42,21.11],[48,44,35.31,43.96,41.87]]){i(U,W),n(0,O+.027,0,it,.069,tt,9537141);for(let ut of[-1,1])n(ut*(it/2-.115),O+.43,0,.245,.83,tt,f),n(0,O+.43,ut*(tt/2-.115),it,.83,.245,f);for(let ut=-Math.floor(it/4.74);ut<=Math.floor(it/4.74);ut++)n(ut*2.37,O+.071,0,.028,.03,tt-.43,y);for(let ut of[-1,1]){n(ut*10.44,O+.768,3.21,5.65,1.49,9.95,f);for(let ct of[-1,1])n(ut*10.44+ct*1.46,O+1.827,3.21,3.116,.096,10.21,7760733,0,0,-ct*.22);for(let ct=0;ct<4;ct++)n(ut*10.44+2.829,O+.894,.203+ct*1.956,.058,.68,1.44,S);n(ut*12.46,O+1.155,-8.91,1.423,2.266,1.164,y),n(ut*12.46,O+2.26,-8.91,1.638,.184,1.371,_)}}Ql({frame:i,add:d,box:n,post:s,ball:u,rod:m}),h("backdrop");for(let U of[-1,1]){let W=U<0?-76:93;for(let O of[-22,42])U>0&&O<0||(i(),n(W,10.81,O,44,21.62,41,f),R(W,O<0?1:20,O<0?0:g,11,4,4,2))}i();for(let U=0;U<2;U++){let W=[],O=[];for(let tt=0;tt<=400;tt++){let ut=(tt-200)*1.05,ct=199+42*U+6*Math.cos(ut*.087),Ct=66+27*U+8*Math.sin(ut*.038+U)+6*Math.cos(ut*.086)+2.24*Math.sin(ut*.25)+.572*Math.sin(tt*18.137)+.794*Math.cos(tt*34.19);if(W.push(ut,-3,ct-21,ut,Ct,ct),tt){let ht=tt*2;O.push(ht-2,ht-1,ht,ht-1,ht+1,ht)}}let it=new Ae;it.setAttribute("position",new oe(W,3)),it.setIndex(O),it.computeVertexNormals(),d(it,U?5929851:7111026,0,0,0,1,1,1)}for(let U of[-1,1])for(let W=0;W<4;W++){let O=14+3.4*(W%3);for(let it of[-19,39])n(U*(123+W*19),O/2,it,18.91,O,38,9997955),n(U*(123+W*19),O,it,19.51,.7,38.74,_)}for(let U of[-1,1])i(),n(13+U*71,11.11,77,39,22.22,24,f),R(13+U*71,90,0,10,4,4,2);i(),n(114,11.44,-35,17,22.88,54,12498597);for(let U of[-1,1]){for(let W=0;W<7;W++){i(13+U*(80+W*17.8),0);for(let O of[72.76,117.83]){let it=13+(W*7+Math.floor(O)+3*U)%6*2.537;n(0,it/2,O,17.81,it,26.206,W%2?f:y),n(0,it,O,18.14,.62,26.75,p);let tt=O>100?-1:1;for(let ut=5.15;ut<it-1;ut+=3.56)for(let ct=-6;ct<=6;ct+=3)n(ct,ut,O+tt*13.142,1.68,2.45,.186,k)}}i();for(let W=0;W<9;W++){let O=U*(127.3+8.73*W),it=11+2.618*((W+3)%5);n(O,it/2,-29,8.74,it,50.22,f),n(O,it,-29,8.995,.49,50.46,_);for(let tt=4.556;tt<it;tt+=3.742)for(let ut of[-2.39,0,2.39])n(O+ut,tt,-3.78,1.21,2.33,.246,k)}}i();for(let U of[-1,1])for(let W=-3;W<=5;W++){let O=18+4.36*((W+4)%3),it=35+19.612*W,tt=U*(214+Math.sin(W*2.4)*9);n(tt,O/2,it,25,O,20.14,11050378);for(let ut=5.5;ut<O;ut+=3.46)for(let ct=-8;ct<=8;ct+=3.46)n(tt-U*12.51,ut,it+ct,.184,2.177,1.92,y)}h("street"),i()}function eh(i){let t=Math.PI,e=2*t,n=1936,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,r=[],o=new Map,a=new Map,c="street",l=[],u=new mi,d=new ze(.5,.5,1,10),m=new ei(.5,16,10),h=new ze(.08,.5,1,6,1,!0),g=new ei(.5,8,5),_=new ge,p=new ge,f=new Ue,y=new H(0,1,0);function S(_t=0,bt=0,Rt=0){_.makeRotationY(Rt).setPosition(_t,0,bt)}let M=new Set([5716007,5783088,5848108,6768946,5325107,5322791,5782829]),k=new Set([11769177,12170148,10783064,9598033,12293472]);function L(_t,bt,Rt,pt,nt,gt,Ut,Ht,P=null){let ft=_t.attributes.color?"STONE_RING":bt===10048318?"BRICK":bt===16773573?"LAMP":Ct.has(bt)?"PANE":bt===11643552?"RAIL":bt===7837336?"SEA":M.has(bt)?"TIMBER":k.has(bt)?"METAL":"STONE";p.compose(new H(Rt,pt,nt),P||f.identity(),new H(gt,Ut,Ht)).premultiply(_);let xt=Math.max(gt,Ut,Ht),Pt=_t===g||_t===u&&xt<.26||_t===d&&gt<.05&&xt<1.1,zt=Pt?24:48,ee=_t===u||_t===d||_t===g||c==="people"?Math.floor((p.elements[12]+8)/zt)+","+Math.floor((p.elements[14]+6)/zt):"",he=[ft,_t.id,c==="people"?"p":"c",ee,Pt].join("/");o.has(he)||o.set(he,{shape:_t,kind:ft,section:c,small:Pt,matrices:[],colors:[]});let{matrices:E,colors:q}=o.get(he);E.push(p.clone()),q.push(new re(bt))}function R(_t,bt,Rt,pt,nt,gt,Ut,Ht=0,P=0,ft=0){L(u,Ut,_t,bt,Rt,pt,nt,gt,Ht||P||ft?f.setFromEuler(new Ze(Ht,P,ft)):null)}let z=new ze(.5,.5,1,20);function w(_t,bt,Rt,pt,nt,gt){L(pt>.18&&nt>1.05?z:d,gt,_t,bt,Rt,pt*2,nt,pt*2)}function b(_t,bt,Rt,pt,nt,gt,Ut){L(Math.max(pt,nt,gt)<.31?g:m,Ut,_t,bt,Rt,pt,nt,gt)}function D(_t,bt,Rt,pt,nt,gt,Ut,Ht){let P=new H(pt-_t,nt-bt,gt-Rt),ft=P.length();ft>1e-4&&L(d,Ht,(_t+pt)/2,(bt+nt)/2,(Rt+gt)/2,Ut*2,ft,Ut*2,f.setFromUnitVectors(y,P.normalize()))}function G(_t,bt,Rt,pt){S();let nt=new $e(_t.map(([Ut,Ht])=>new At(Ut,-Ht)));nt.closePath();let gt=new mn(nt,{depth:Rt,bevelEnabled:!1});L(gt,pt,0,bt,0,1,1,1,new Ue().setFromAxisAngle(new H(1,0,0),-t/2))}function et(_t,bt,Rt,pt){let nt=_.elements,gt=nt[0]*_t+nt[8]*bt+nt[12],Ut=nt[2]*_t+nt[10]*bt+nt[14],Ht=(Math.abs(nt[0])*Rt+Math.abs(nt[8])*pt)/2,P=(Math.abs(nt[2])*Rt+Math.abs(nt[10])*pt)/2;r.push([gt-Ht,Ut-P,gt+Ht,Ut+P])}function at(_t,bt,Rt){let pt=document.createElement("canvas");pt.width=_t,pt.height=bt,Rt(pt.getContext("2d"),_t,bt);let nt=new Mr(pt);return nt.colorSpace=Oe,nt.anisotropy=4,nt}let $=2307636,U=11769177,W=5716007,O=1856329,it=10694689,tt=16771255,ut=16774359,ct=2704201,Ct=new Set([ct,3687236,4809066,4084561,2111030,5731189,2307896,5006953]);function ht(_t){return yi("LETTERING",_t)}function yt(_t,bt,Rt,pt,nt,gt,Ut=0){let Ht=new be(new yn(pt,nt),gt.isMaterial?gt:ht(gt));return Ht.position.set(_t,bt,Rt),Ht.rotation.y=Ut,Ht.applyMatrix4(_),Ht.receiveShadow=!0,i.add(Ht),Ht}function It(_t,bt,Rt,pt,nt,gt,Ut,Ht,P=0,ft=!1,xt=!0,Pt=null){if(!gt.trim())return;let zt=ft?128:Pt?1024:512,ee=Math.min(1024,Math.max(72,Math.round(zt*nt/(pt*(Pt?Pt[1]:1))))),he=rt=>"#"+rt.toString(16).padStart(6,"0"),E=[zt,ee,gt,Ut,Ht,xt].join("/");a.has(E)||a.set(E,ht(at(zt,ee,(rt,lt,J)=>{rt.fillStyle=he(Ut),rt.fillRect(0,0,lt,J),rt.strokeStyle=rt.fillStyle=he(Ht);let Lt=Math.min(lt,J)*.07;xt&&(rt.lineWidth=Lt*.24,rt.strokeRect(Lt,Lt,lt-2*Lt,J-2*Lt)),rt.textAlign="center",rt.textBaseline="middle",rt.font="bold "+Math.round(ft?Math.min(lt*.76,J*.82/gt.length):J*.69)+'px Georgia,"Noto Serif CJK HK","PMingLiU",serif',ft?Array.from(gt).forEach((Gt,qt)=>rt.fillText(Gt,lt/2,J*(.09+.82*(qt+.5)/gt.length),lt*.8)):rt.fillText(gt,lt/2,J*.54,lt*.9)})));let q=yt(_t,bt,Rt,pt,nt,a.get(E),P);if(Pt){let rt=q.geometry.attributes.uv;for(let lt=0;lt<rt.count;lt++)rt.setX(lt,(rt.getX(lt)+Pt[0])/Pt[1])}}function dt(_t,bt,Rt,pt){return at(1024,1024,(nt,gt,Ut)=>{nt.fillStyle="#645e53",nt.fillRect(0,0,gt,Ut);let Ht=gt/_t,P=Ut/bt;for(let xt=0;xt<bt;xt++)for(let Pt=-1;Pt<_t;Pt++){let zt=(Pt+.5*(xt%2))*Ht,ee=xt*P,he=Math.round(Rt+(s()-.5)*pt);nt.fillStyle="rgb("+he+","+(he-6)+","+(he-14)+")",nt.fillRect(zt+1,ee+1,Ht-1.8,P-1.8),nt.fillStyle="#ffffff33",nt.fillRect(zt+1,ee+1,Ht-2,1.3),nt.fillStyle="#191a172f",nt.fillRect(zt+1,ee+P-2,Ht-2,1.5)}let ft=nt.getImageData(0,0,gt,Ut);for(let xt=0;xt<ft.data.length;xt+=4){let Pt=(s()-.5)*27;for(let zt=0;zt<3;zt++)ft.data[xt+zt]+=Pt}nt.putImageData(ft,0,0)})}function Tt(_t,bt,Rt,pt,nt,gt,Ut,Ht){gt.wrapS=gt.wrapT=Dn,gt.repeat.set(Ut,Ht);let P=new be(new yn(Rt,pt),yi(nt===0?"ROAD":"WALK",gt));P.rotation.x=-t/2,P.position.set(_t,nt,bt),P.receiveShadow=!0,i.add(P)}let Et=dt(39,68,142,26),wt=dt(8,10,181,24);Tt(0,60,488,250,0,Et,46.768,24.017),S();let V=Math.tan(.49),N=_t=>5.5-V*(_t-25.81),j=_t=>-4.41-V*(_t-50.7),T=[[[-122,-52.5],[5.5,-52.5],[5.5,3.92],[4.8,4.5],[-122,4.5]],[[19,-52.5],[112,-52.5],[112,N(112)],[25.81,5.5],[20.6,5.5],[19,3.89]],[[47.04,-1.77],[50.7,-4.41],[108,j(108)],[108,5.68],[50.6,5.68],[47.04,3.397]],[[-122,17.5],[4.96,17.5],[5.5,18.15],[5.5,91.21],[4.51,92.11],[-122,92.11]],[[20.5,18.15],[21.13,17.5],[122,17.5],[122,92.11],[21.56,92.11],[20.5,91.21]],[[-122,102.825],[122,102.825],[122,130],[-122,130]]];for(let _t of T){let bt=new $e(_t.map(([gt,Ut])=>new At(gt,-Ut)));bt.closePath();let Rt=new Rr(bt),pt=Rt.attributes.position;for(let gt=0;gt<pt.count;gt++)Rt.attributes.uv.setXY(gt,pt.getX(gt)/6,pt.getY(gt)/6);wt.wrapS=wt.wrapT=Dn;let nt=new be(Rt,yi("WALK",wt));nt.rotation.x=-t/2,nt.position.y=.132,nt.receiveShadow=!0,i.add(nt);for(let gt=0;gt<_t.length;gt++){let[Ut,Ht]=_t[gt],[P,ft]=_t[(gt+1)%_t.length],xt=Math.hypot(P-Ut,ft-Ht),Pt=Math.ceil(xt/1.357);if(!(Math.min(Math.abs(Ut),Math.abs(P))>110)){S(Ut,Ht,Math.atan2(Ht-ft,P-Ut));for(let zt=0;zt<Pt;zt++)R(xt*(zt+.5)/Pt,.072,0,xt/Pt-.014,.153,.168,11905945)}}}S();for(let _t of[8.18,11.14])for(let bt of[-.54,.54])R(0,.008,_t+bt,218,.013,.148,6051152),R(0,.014,_t+bt-.042,218,.01,.035,3159343),R(0,.017,_t+bt+.017,218,.014,.071,11643552);let Z=new Map;function K(_t,bt,Rt,pt,nt,gt,Ut=1){if(!Z.has(pt)){let Ht=new $e;Ht.moveTo(-pt,0);for(let P=0;P<=20;P++){let ft=t*P/20;Ht.lineTo(-pt*Math.cos(ft),pt*Math.sin(ft))}Ht.lineTo(pt,pt+.28),Ht.lineTo(-pt,pt+.28),Ht.closePath(),Z.set(pt,new mn(Ht,{depth:1,bevelEnabled:!1}))}L(Z.get(pt),gt,_t,bt,Rt-nt/2,1,Ut,nt)}function C(_t,bt,Rt,pt,nt,gt,Ut,Ht){R(_t,bt,Rt,pt+.29,nt+.32,.16,Ut),R(_t,bt,Rt+.095,pt+.08,nt+.09,.12,W),R(_t,bt,Rt+.167,pt,nt,.03,ct),R(_t,bt+nt*.21,Rt+.187,pt-.06,nt*.53,.01,4809066),R(_t,bt,Rt+.203,.065,nt,.065,gt);for(let P of[-.19,.24])R(_t,bt+nt*P,Rt+.2,pt,.052,.06,gt);if(R(_t,bt-nt*.5-.105,Rt+.16,pt+.48,.15,.46,Ut),R(_t,bt+nt*.5+.14,Rt+.12,pt+.38,.14,.36,Ut),Ht)for(let P of[-1,1]){let ft=_t+P*pt*.714;R(ft,bt,Rt+.13,pt*.38,nt,.15,gt);for(let xt=-5;xt<=5;xt++)R(ft,bt+nt*xt/12,Rt+.214,pt*.325,.042,.043,1650219)}}function A(_t,bt,Rt,pt,nt,gt){R(_t,bt+.88,Rt,pt,.1,.15,nt),R(_t,bt+.12,Rt,pt,.13,.15,nt);let Ut=Math.round(pt/(gt?.29:.21));for(let Ht=0;Ht<Ut;Ht++){let P=_t+pt*((Ht+.5)/Ut-.5);R(P,bt+.5,Rt,gt?.098:.036,.75,gt?.12:.04,nt),gt&&L(h,nt,P,bt+.45,Rt,.22,.43,.22)}}let F=Zl({box:R,rod:D,panel:yt,texture:at}),B={frame:S,display:F,prism:G,box:R,add:L,post:w,ball:b,rod:D,arch:K,label:It,solid:et,cone:h,windowBay:C,railing:A,sectionName:_t=>c=_t};jl(B),th(B),$l(B),Jl(B);let x=new ke(.166,.013,8,36),v=new ze(1.13,1.13,8.32,32,1,!1,-t/2,t),I=10783064;function Y(_t,bt,Rt,pt,nt){S(_t,bt,t/2),et(0,0,2.18,8.65);let gt=1648674,Ut=15120742,Ht=15850676;R(0,.36,0,1.78,.43,6.94,gt);for(let P of[-1,1])for(let ft=-2;ft<=2;ft++)R(P*.91,.29,ft*.88,.103,.217,.76,3091489);for(let P of[-2.2,2.2])for(let ft of[-1,1])D(ft*.45,.34,P,ft*.63,.34,P,.33,1843229),R(ft*.86,.33,P,.12,.18,1.65,$);for(let P of[-1,1])for(let ft=0;ft<10;ft++){let xt=(ft-4.5)*.787;if(R(P*1.065,3.981,xt,.058,.094,.698,5782829),ft===1||ft===5||ft===6){let Pt=.11+ft%3*.112;R(P*1.08,3.97-Pt/2,xt,.03,Pt,.653,13809804),R(P*1.085,3.97-Pt,xt,.045,.033,.674,6768946)}}R(0,.85,0,2.09,.81,7.95,pt),R(0,1.72,0,1.94,1.12,7.85,ct),R(0,2.61,0,2.12,.99,7.98,pt),R(0,3.62,0,1.99,1.08,7.96,ct),R(0,4.22,0,2.21,.17,8.31,W),L(v,12889992,0,4.295,0,1,1,.188,f.setFromAxisAngle(new H(1,0,0),-t/2));for(let P=-4;P<=4;P++)R(.226*P,4.31+.211*Math.sqrt(1-(P*.2)**2),0,.026,.014,8.308,8612170);R(0,4.538,0,.61,.059,5.7,7695701);for(let P=-2;P<=2;P++)R(0,4.615,P*1.12,.472,.134,.39,5719344);for(let P of[.53,1.13,2.23,2.36,3.06,4.12])R(0,P,0,2.16,P===2.23?.11:.051,8.09,P===2.23?gt:Ut);for(let P of[-1,1]){for(let xt=0;xt<10;xt++){let Pt=(xt-4.5)*.787;for(let zt of[1.66,3.61])R(P*1.008,zt,Pt,.058,1,.74,Ht),R(P*1.042,zt,Pt,.024,.89,.654,2307896),R(P*1.057,zt+.22,Pt,.016,.39,.65,5006953),R(P*1.07,zt+.01,Pt,.034,.049,.72,W),R(P*1.064,zt,Pt+.36,.075,1.04,.063,pt);R(P*1.057,.84,Pt,.023,.47,.7,xt%2?pt:1723964),R(P*1.067,2.7,Pt,.02,.62,.017,gt);for(let zt of[-.307,.307]){R(P*1.079,.84,Pt+zt,.028,.478,.02,7953465);for(let ee of[.64,1.03,2.418,3.019])b(P*1.078,ee,Pt+zt,.024,.028,.028,I)}if(xt===0||xt===9){R(P*1.086,1.4,Pt,.053,1.664,.69,1516318);for(let zt of[-1,1])R(P*1.12,1.402,Pt+zt*.31,.045,1.69,.045,Ht),w(P*1.153,1.28,Pt+zt*.268,.019,1.44,U);for(let zt=0;zt<3;zt++)R(P*(1.151-.021*zt),.38+.178*zt,Pt,.115,.053,.719,8480843);for(let zt=0;zt<6;zt++)R(P*1.12,.976+.067*zt,Pt,.035,.033,.65,11174737)}}for(let xt of[-1,1])R(P*1.025,2.33,xt*3.935,.12,3.75,.138,pt),w(P*1.116,1.28,xt*3.69,.027,1.88,U);It(P*1.083,2.695,0,6.6,.59,"\u9999 \u6E2F \u96FB \u8ECA    HONG KONG TRAMWAYS",pt,tt,P*t/2,!1,!1);let ft=P<0?t:0;for(let xt of[1.67,3.62]){for(let Pt=-1;Pt<=1;Pt++)R(Pt*.66,xt,P*4,.65,1,.096,Ht),R(Pt*.66,xt,P*4.06,.56,.86,.05,2111030),R(Pt*.66,xt+.21,P*4.094,.55,.36,.026,5731189),R(Pt*.66,xt+.02,P*4.116,.59,.05,.038,W),R(Pt*.66+.31,xt,P*4.08,.052,1.04,.08,pt);R(0,xt-.48,P*4,2.18,.066,.32,Ht)}for(let xt=-8;xt<=8;xt++)R(xt*.117,.832,P*3.98,.012,.52,.04,gt);R(0,2.7,P*4.04,2.04,.647,.158,pt),It(0,2.71,P*4.135,1.89,.53,nt,1386019,ut,ft),R(0,4.739,P*3.99,.7,.478,.13,W),It(0,4.739,P*4.065,.67,.439,""+Rt,tt,gt,ft),It(P*.63,.85,P*4.007,.48,.32,""+Rt,pt,tt,ft,!1,!1),D(0,.834,P*4,0,.834,P*4.16,.199,U),D(0,.834,P*4.16,0,.834,P*4.196,.155,16773573),L(x,U,0,.834,P*4.195,1,1,1);for(let xt=-2;xt<=2;xt++)D(.049*xt,.733,P*4.201,.049*xt,.943,P*4.201,.004,12229216);for(let xt of[-1,1]){w(xt*.985,1.84,P*4.086,.036,2.567,pt),D(xt*.955,2.167,P*4,xt*1.281,2.067,P*4.264,.016,$),b(xt*1.281,2.021,P*4.28,.134,.229,.056,$);for(let Pt=0;Pt<4;Pt++)R(xt*.703,2.24+.037*Pt,P*4.079,.473,.015,.051,4931373);for(let Pt of[.562,1.1,2.373,3.054])for(let zt=0;zt<7;zt++)b(xt*(.1+.134*zt),Pt,P*4.057,.023,.023,.026,I)}R(0,.441,P*4.06,2.21,.134,.26,gt);for(let xt=-6;xt<=6;xt++)D(xt*.144,.334,P*4.01,xt*.144,.127,P*4.43,.021,$);R(0,.13,P*4.434,1.94,.07,.09,$);for(let xt of[1.36,1.5])R(0,xt,P*4.145,2.02,.027,.03,U)}R(0,4.56,.7,.54,.23,1.1,$),D(0,4.66,1,0,6.03,-2.92,.041,$),D(0,6.03,-2.92,0,4.39,-4.086,.01,$),D(0,4.7,.32,0,5.36,-1.01,.029,$),D(-.13,6,-2.92,.13,6,-2.92,.084,$)}Y(-17.3,8.18,28,1985340,"\u4E2D \u74B0  CENTRAL"),Y(54,11.14,16,3163193,"\u897F \u74B0  WESTERN"),S();for(let _t of[8.18,11.14])D(-99,5.984,_t,97,5.984,_t,.007,6316123);for(let _t of[-76,-56,-34,-15,5.04,21,41,61,81]){for(let Rt of[-1,1]){let pt=_t===21&&Rt<0,nt=pt?18.9:_t,gt=pt?6.55:Rt===-1?nt>50?5.117:4.078:17.931;if(!(nt===5.04&&Rt<0||nt===41&&Rt<0)){et(nt,gt,.341,.341),w(nt,3.945,gt,.074,7.83,$);for(let[Ut,Ht,P]of[[.27,.262,.48],[.812,.18,.746],[1.24,.206,.114],[1.364,.141,.196],[5.721,.12,.23],[6.105,.115,.255],[7.498,.136,.15]])w(nt,Ut,gt,Ht,P,$);if(b(nt,7.846,gt,.176,.299,.176,$),pt){w(nt,.053,gt,.548,.119,11905945);for(let Ut=0;Ut<4;Ut++)w(nt,.174+Ut*.113,gt,.305-Ut*.015,.114,$);w(nt,7.981,gt,.055,3.96,$);for(let Ut of[-1,1])D(nt,9.694,gt,nt+.319*Ut,9.573,gt+.153,.048,$),D(nt+.337*Ut,9.602,gt+.152,nt+.604*Ut,9.469,gt+.25,.166,8550761),b(nt+.603*Ut,9.395,gt+.237,.33,.249,.33,ut)}else D(nt,7.513,gt,nt,6.694,gt-Rt*1.188,.03,$),D(nt,6.657,gt,nt,6.657,gt-Rt*1.242,.051,$),L(h,$,nt,6.575,gt-Rt*1.21,.56,.218,.56),b(nt,6.35,gt-Rt*1.21,.324,.366,.324,ut)}}let bt=Rt=>_t===21?18.9+(Rt-6.55)*2.1/(17.931-6.55):_t;for(let[Rt,pt,nt,gt]of[[_t===21?6.55:_t===41?3.12:_t>50?5.117:4.078,8.18,6.242,6.01],[8.18,11.14,6.01,6.01],[11.14,17.931,6.01,6.242]])D(bt(Rt),nt,Rt,bt(pt),gt,pt,.01,$)}S(),w(41,3.097,3.12,.062,6.23,$),w(41,.546,3.12,.141,1.091,$),et(41,3.12,.29,.29);let ot=new ke(.45,.027,6,32),Q=new ze(.543,.543,1.1,22,1,!0,0,Math.PI*.65),Dt=new ke(.535,.016,6,22,Math.PI*.65);function st(_t,bt,Rt){S(_t,bt,Rt),et(0,.49,1.4,2.94);for(let pt of[-1,1]){let nt=pt*.62;L(ot,$,nt,.48,0,1,1,1,f.setFromAxisAngle(y,t/2));for(let gt=0;gt<14;gt++)D(nt,.48,0,nt,.48+.44*Math.sin(gt*e/14),.44*Math.cos(gt*e/14),.009,$);D(nt,.48,0,nt*.63,.19,1.99,.036,W),D(nt*.77,.661,.54,nt*.76,1.87,-.29,.025,U),R(nt*.77,.975,.074,.065,.23,.87,it)}D(-.69,.48,0,.69,.48,0,.052,$),R(0,.67,0,1,.28,1.01,W),R(0,.856,0,.92,.18,.8,it),R(0,1.17,-.41,.98,.78,.1,7483173,-.1);for(let pt of[-1,1])R(.443*pt,1.17,-.474,.04,.71,.043,11173969,-.1),D(pt*.63,.49,0,pt*.535,1.53,-.46,.023,U),D(pt*.496,1.03,-.39,pt*.509,1.91,.38,.016,$),D(pt*.499,.99,-.41,pt*.52,1.856,.051,.016,$);for(let pt of[.87,1.42])R(0,pt,-.47+(1.22-pt)*.115,.914,.044,.058,U);for(let pt of[-1,1]){D(pt*.642,.48,0,pt*.705,.48,0,.083,U);for(let nt=0;nt<5;nt++)D(pt*.49,1.02,.34-nt*.137,pt*.5,1.28,.34-nt*.137,.014,W);R(pt*.491,1.291,.06,.079,.069,.782,W)}for(let pt=-3;pt<=3;pt++)R(.121*pt,.948,.012,.022,.018,.65,7679522);It(0,1.15,-.49,.49,.202,"H.K.  "+(271+Math.round(Math.abs(_t*7+bt))),3680800,tt,t),L(Q,3156259,0,1.408,.036,1,1,1,f.setFromEuler(new Ze(t,0,-t/2)));for(let pt=-2;pt<=2;pt++)L(Dt,6509116,pt*.259,1.408,.036,1,1,1,f.setFromEuler(new Ze(0,t/2,0)));R(0,1.816,.476,1.12,.083,.15,3945776);for(let pt=-7;pt<=7;pt++)b(.07*pt,1.767,.52,.075,.095,.038,4601129);R(0,.43,.77,.92,.073,.49,W)}st(6.65,-9.24,t-.17),st(17.85,-10.764,.117),st(-9.47,5.803,1.44),st(6.634,32.468,t-.16),S();let vt=at(128,128,_t=>{let bt=_t.createRadialGradient(64,64,1,64,64,64);bt.addColorStop(0,"#1d1005db"),bt.addColorStop(.56,"#1d100568"),bt.addColorStop(1,"#1d100500"),_t.fillStyle=bt,_t.fillRect(0,0,128,128)}),Ot=new On({map:vt,transparent:!0,opacity:.78,depthWrite:!1});function St(_t,bt,Rt,pt,nt){let gt=new be(new yn(Rt,pt),Ot);gt.rotation.x=-t/2,gt.position.set(_t,nt,bt),i.add(gt)}St(-17.3,8.18,13,4.3,.032),St(54,11.14,13,4.3,.032);for(let[_t,bt]of[[6.65,-9.24],[17.85,-10.764],[-9.47,5.803],[6.634,32.468]])St(_t,bt,2.78,3.4,.033);St(2,-20,5,79,.151),St(-20,2,79,5,.151);for(let[_t,bt,Rt]of[[6.34,48.7,3.19],[19.62,68.2,-.07],[7.23,88.21,2.17],[35.75,5.329,1.76],[46.23,-6.051,2.14],[19.52,86.171,.31]])st(_t,bt,Rt),St(_t,bt,2.636,3.19,.033);c="traffic";let Nt=1973531,Wt=12170148,Kt=2040866,Xt=new ke(.316,.081,10,28),ne=new ke(.229,.016,6,28),Qt=new ke(.45,.047,7,30,Math.PI*.988),ce=new Ue().setFromAxisAngle(y,t/2),X=new $e;X.moveTo(-1.904,.97),X.lineTo(-1.864,1.465),X.quadraticCurveTo(-1.815,1.771,-1.582,1.787),X.lineTo(.177,1.787),X.quadraticCurveTo(.37,1.787,.439,1.633),X.lineTo(.609,.968),X.closePath();let Bt=new mn(X,{depth:1.216,bevelEnabled:!0,bevelSize:.073,bevelThickness:.08,bevelSegments:3});function mt(_t,bt,Rt,pt){S(_t,bt,Rt),et(0,0,1.86,4.77),R(0,.454,0,1.17,.166,4.162,Kt),R(0,.747,-.652,1.412,.634,2.721,pt),L(Bt,Kt,.608,0,0,1,1,1,new Ue().setFromAxisAngle(y,-t/2)),R(0,1.39,.503,1.219,.501,.037,ct,-.258),R(0,1.39,.533,.028,.512,.03,Wt,-.258),R(0,1.382,-1.926,.97,.314,.077,ct,.082),R(0,.811,1.367,1.058,.646,1.44,pt),b(0,1.104,1.357,1.075,.232,1.456,pt),R(0,.827,2.096,.895,.808,.12,Wt),R(0,.825,2.166,.781,.733,.045,Nt);for(let nt=-10;nt<=10;nt++)R(nt*.035,.827,2.194,.011,.714,.019,Wt);b(0,1.266,2.083,.108,.118,.157,Wt),R(0,.519,2.22,.52,.155,.039,Nt),It(0,.519,2.25,.51,.143,String(1e3+Math.floor(Math.abs(54*_t+bt*17))),Nt,ut);for(let nt of[-1,1])D(nt*.515,1.63,.491,nt*.22,1.375,.559,.012,$),D(nt*.22,1.375,.559,nt*.425,1.379,.559,.017,$),R(nt*.372,.974,-2.077,.13,.069,.137,it);R(0,.714,-2.096,1.156,.562,.325,Kt);for(let nt of[-1,1]){R(0,.381,nt*2.313,1.713,.099,.11,Wt),R(nt*.473,.399,2.31,.061,.245,.123,Wt),R(.72*nt,.404,-.098,.389,.082,1.978,Nt),R(.916*nt,.417,-.098,.038,.044,1.986,Wt),R(.712*nt,1.089,-.635,.026,.034,2.556,Wt),R(.715*nt,.767,-.731,.014,.604,.012,Nt);for(let gt of[-1.52,-.971,-.147]){let Ut=gt>-.3?.857:.432;R(nt*.699,1.39,gt,.031,.492,Ut,Wt),R(nt*.717,1.39,gt,.024,.454,Ut-.049,ct)}for(let gt of[-1.397,-.495])R(nt*.737,1.008,gt,.042,.032,.159,Wt);for(let gt=0;gt<12;gt++)R(nt*.531,.957,.943+.049*gt,.014,.249,.021,Nt,.18);D(nt*.633,.954,1.91,nt*.633,.954,2.095,.156,Wt),D(nt*.633,.954,2.094,nt*.633,.954,2.119,.133,16773573),D(nt*.47,.951,1.961,nt*.774,.951,1.961,.026,Kt),b(nt*.672,.859,-2.012,.105,.147,.114,it);for(let gt of[-1.488,1.432]){L(Xt,Nt,nt*.706,.397,gt,1,1,1,ce),D(nt*.644,.397,gt,nt*.778,.397,gt,.244,pt),L(ne,Wt,nt*.782,.397,gt,1,1,1,ce);for(let Ut=0;Ut<13;Ut++){let Ht=e*Ut/13;D(nt*.796,.397,gt,nt*.795,.397+.225*Math.sin(Ht),gt+.225*Math.cos(Ht),.008,Wt)}b(nt*.806,.397,gt,.132,.208,.208,Wt),L(Qt,Kt,nt*.73,.407,gt,1,1,3.887,ce)}}St(_t,bt,Math.abs(Math.cos(Rt))>.5?3.39:6.84,Math.abs(Math.cos(Rt))>.5?6.81:3.42,.024)}mt(6.774,76.612,Math.PI-.044,4536113),mt(19.203,49.184,.013,3094835),mt(-12.712,93.482,Math.PI/2+.014,2635069),mt(74.58,15.734,-Math.PI/2-.036,4470583),mt(-37.18,15.286,-Math.PI/2+.018,2700856),c="street",S();let Mt=r.length,Vt=i.children.length;c="people",Kl({add:L,rod:D,ball:b,post:w,box:R,frame:S,solid:et,shadeGround:St,sidewalk:Me});let Ft=r.splice(Mt);l.push(...i.children.slice(Vt));let jt=new Map,de=[];for(let{shape:_t,kind:bt,section:Rt,small:pt,matrices:nt,colors:gt}of o.values()){jt.has(bt)||jt.set(bt,yi(bt)),_t.attributes.color&&(jt.get(bt).vertexColors=!0);let Ut=new yr(_t,jt.get(bt),nt.length);nt.forEach((Ht,P)=>{Ut.setMatrixAt(P,Ht),Ut.setColorAt(P,gt[P])}),Ut.castShadow=!pt&&bt!=="SEA"&&bt!=="PANE",Ut.receiveShadow=!0,Ut.computeBoundingSphere(),Ut.matrixAutoUpdate=!1,i.add(Ut),pt&&de.push({mesh:Ut,pedestrian:Rt==="people"}),Rt==="people"&&l.push(Ut)}r.push(...Ft);function Me(_t,bt){return T.some(Rt=>{let pt=!1;for(let nt=0,gt=Rt.length-1;nt<Rt.length;gt=nt++){let[Ut,Ht]=Rt[nt],[P,ft]=Rt[gt];Ht>bt!=ft>bt&&_t<(P-Ut)*(bt-Ht)/(ft-Ht)+Ut&&(pt=!pt)}return pt})}let le=!0;function Ee(_t,bt,Rt){for(let{mesh:pt,pedestrian:nt}of de)pt.visible=(!nt||le)&&!Rt&&pt.boundingSphere.distanceToPoint(_t.position)<bt}return{blockers:r,sidewalk:Me,updateDetail:Ee,setPeople(_t){le=_t,l.forEach(bt=>bt.visible=_t),r.length=Mt,_t&&r.push(...Ft)}}}var $t=i=>document.getElementById(i),Ce=$t("view"),Xe=$t("guide"),an=Math.PI;function q0(){let i=Xl(Ce);if(!i||i.isContextLost())return Cs("\u700F\u89BD\u5668\u672A\u80FD\u555F\u52D5 WebGL 2\u3002\u53EF\u5148\u7747\u8857\u666F\u622A\u5716\uFF0C\u958B\u555F\u786C\u4EF6\u52A0\u901F\u5F8C\u518D\u8A66\u3002");let t=new _r({canvas:Ce,context:i,antialias:!1}),e=matchMedia("(pointer: coarse)").matches,n=Math.min(i.getParameter(i.MAX_TEXTURE_SIZE),i.getParameter(i.MAX_RENDERBUFFER_SIZE)),r=new URLSearchParams(location.search).get("quality");try{r=r||localStorage.getItem("central1930.quality")}catch{}let o=ic(r,e,n),a=kr[o],c=sc(t,a),l=!1,u=!1;t.shadowMap.enabled=!0,t.shadowMap.type=Wa,t.shadowMap.autoUpdate=!1,t.shadowMap.needsUpdate=!0;let d=new ji,m=new Ge(58,1,.065,390);d.background=new re(16378578),d.fog=new vr(12571103,.0039);let h=new be(new ei(295,40,24),new Je({side:Be,depthWrite:!1,vertexShader:`varying vec3 dir;
      void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 dir;
      float random(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.54);}
      float noise(vec2 p){vec2 a=floor(p),b=fract(p);b=b*b*(3.-2.*b);
        return mix(mix(random(a),random(a+vec2(1,0)),b.x),mix(random(a+vec2(0,1)),random(a+vec2(1,1)),b.x),b.y);}
      void main(){vec3 d=normalize(dir);
        float v=smoothstep(0.,.72,max(d.y,0.));
        vec3 color=mix(vec3(.94,.958,.952),vec3(.34,.596,.846),sqrt(v));
        vec2 uv=d.xz/max(.06,d.y)*2.8;
        float n=.5*noise(uv)+.28*noise(uv*2.4)+.14*noise(uv*5.)+.08*noise(uv*11.);
        n+=.042*noise(uv*23.3)+.021*noise(uv*47.);
        color=mix(color,mix(vec3(.786,.82,.85),vec3(1.,.995,.97),smoothstep(.545,.72,n)),smoothstep(.53,.71,n)*.86*smoothstep(.02,.23,d.y));
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`}));d.add(h),d.add(new Dr(15069439,16177850,1.43));let g=new Ur(16773593,3.49);g.position.set(51,99,63),g.castShadow=!0,d.add(g);let _=g.shadow;_.mapSize.set(a.shadow,a.shadow),Object.assign(_.camera,{left:-102,right:102,bottom:-105,top:107,near:1,far:315}),_.camera.updateProjectionMatrix(),_.bias=-12e-5,_.normalBias=.027;let{blockers:p,setPeople:f,sidewalk:y,updateDetail:S}=eh(d),M=[["chater",13.48,10.37,-1.251,.288,1.059,"\u906E\u6253\u9053\u53E3","CHATER ROAD","\u65BC\u4EC1\u884C\u8207\u4E9E\u6B77\u5C71\u5927\u884C"],["south",12.32,7.178,an+.004,.195,1.45,"\u7562\u6253\u8857\u5357\u671B","PEDDER STREET","\u7687\u540E\u5927\u9053\u4E2D\u65B9\u5411 \xB7 \u4E9E\u7D30\u4E9E\u884C\u5713\u9802"],["pedder",21.77,48.781,2.103,.526,.81,"\u7562\u6253\u884C","PEDDER BUILDING","\u7562\u6253\u8857 12 \u865F \xB7 \u4E09\u958B\u9593\u7ACB\u9762"],["queens",11.51,59.741,-3.107,.321,1,"\u7687\u540E\u5927\u9053\u4E2D","QUEEN\u2019S ROAD CENTRAL","\u83EF\u4EBA\u884C\u3001\u9999\u6E2F\u5927\u9152\u5E97\u5357\u7FFC\u8207\u4E9E\u7D30\u4E9E\u884C"],["china",27.51,100.12,1.013,.398,1.03,"\u83EF\u4EBA\u884C","CHINA BUILDING","\u8857\u89D2\u5546\u8216\u8207\u9A0E\u6A13"],["hotel",4.946,99.61,-.962,.403,.924,"\u9999\u6E2F\u5927\u9152\u5E97","HONGKONG HOTEL","\u5357\u7FFC \xB7 \u5411\u5317\u671B\u7562\u6253\u8857"],["union",10.9,42.3,0,.239,1,"\u7562\u6253\u8857\u5317\u671B","PEDDER STREET","\u5411\u5317\u671B\u90F5\u653F\u7E3D\u5C40\u3001\u65BC\u4EC1\u884C\u53CA\u535C\u516C\u78BC\u982D"],["gloucester",13.6,-25.25,an,.332,1,"\u5FB7\u8F14\u9053\u4E2D","DES VOEUX ROAD","\u544A\u7F85\u58EB\u6253\u884C\u9418\u6A13\u53CA\u6021\u548C\u5927\u5EC8"],["jardine",21.432,11.65,2.279,.303,1.1,"\u6021\u548C\u5927\u5EC8","JARDINE HOUSE","\u5411\u897F\u5357\u671B\u82B1\u5D17\u77F3\u62F1\u5ECA"],["pier",12.57,-38.36,0,.084,1.54,"\u535C\u516C\u78BC\u982D","BLAKE PIER","\u6614\u65E5\u6D77\u5CB8\u7DDA"],["detail",17.8,14.72,.807,.483,1,"\u90F5\u653F\u7E3D\u5C40","GENERAL POST OFFICE","\u6771\u5357\u89D2\u6A13 \xB7 \u53EF\u653E\u5927\u7D30\u770B\u77F3\u62F1"],["start",36.955,15.307,3*an/8,0,1,"\u7562\u6253\u8857","PEDDER STREET","\u90F5\u653F\u7E3D\u5C40\u539F\u76F8\u53D6\u666F\u9EDE"]],k=["clock",3.935,-35.8,-2.739,.512,1.92,"\u544A\u7F85\u58EB\u6253\u884C\u9418\u6A13","GLOUCESTER BUILDING","\u5341\u544E\u9418\u9762 \xB7 \u659C\u9802\u9418\u6A13"],L=[["\u7B2C\u4E09\u4EE3\u90F5\u653F\u7E3D\u5C40",-16,23,-18,"detail"],["\u4E9E\u6B77\u5C71\u5927\u884C",61,25,-1,"chater"],["\u7562\u6253\u884C",-4,36,60.5,"pedder"],["\u4E9E\u7D30\u4E9E\u884C",13,42,108,"queens"],["\u65BC\u4EC1\u884C",40,28,-21,"union"],["\u544A\u7F85\u58EB\u6253\u884C",30.25,45,27.25,"clock"],["\u6021\u548C\u5927\u5EC8",-14,20,31,"jardine"],["\u83EF\u4EBA\u884C",-13,31,84,"china"],["\u9999\u6E2F\u5927\u9152\u5E97\u5357\u7FFC",38,26,78,"hotel"],["\u535C\u516C\u78BC\u982D",13,7,-75,"pier"]].map(([P,ft,xt,Pt,zt])=>{let ee=document.createElement("button");return ee.textContent=P,ee.className="landmark",ee.title="\u524D\u5F80"+P,ee.onclick=()=>Me(zt),$t("atlas").appendChild(ee),[ee,new H(ft,xt,Pt)]});function R(){m.updateMatrixWorld();let P=[];for(let[ft,xt]of L){let Pt=xt.clone().project(m),zt=(1+Pt.x)*innerWidth*.5,ee=(1-Pt.y)*innerHeight*.5,he=ft.textContent.length*(innerWidth<610?6.5:7.6)+12;ft.hidden=Pt.z>1||Pt.z<-1||ee<105||ee>innerHeight-132||zt<he+5||zt>innerWidth-he-5||P.some(([E,q,rt])=>Math.abs(zt-E)<he+rt+5&&Math.abs(ee-q)<44),ft.hidden||(P.push([zt,ee,he]),ft.style.left=zt+"px",ft.style.top=ee+"px")}}let z=new Jn;z.renderOrder=3;let w=new be(new Ar(.96,3.4,16),new On({color:16036680,depthTest:!1}));w.rotation.z=an,w.position.y=3.55,z.add(w);let b=new be(new ei(1.13,18,12),new On({color:16764532,depthTest:!1}));b.position.y=5.27,b.renderOrder=4,z.add(b),d.add(z);let D=new re(2837067),G=new H,et=new H(36.955,1.65,15.307),at=3*an/8,$=1,U=null,W=1,O=$t("archive");function it(){let P=innerWidth/innerHeight;m.aspect=P;let ft=u?Math.min(innerHeight*.85/1155,innerWidth*.98/889):Math.min(innerHeight*.86/1155,innerWidth*1.55/889),xt=ft*1264,Pt=innerHeight/(2*Math.tan((P<1?70:56)*an/360)),zt=ct?0:$;if(m.fov=Math.atan(innerHeight/(2*(ct?1:W)*(Pt+(xt-Pt)*zt)))*360/an,m.updateProjectionMatrix(),zt>0){let ee=u?-35*ft:-(P>1?.117:.035)*innerWidth,he=378.5*ft;m.projectionMatrix.elements[8]=-2*ee*zt/innerWidth,m.projectionMatrix.elements[9]=2*he*zt/innerHeight,m.projectionMatrixInverse.copy(m.projectionMatrix).invert()}u&&(O.style.width=ft*889+"px",O.style.height=ft*1155+"px")}let tt=0,ut=0,ct=!1,Ct=0,ht=0,yt=0,It=1,dt=new Set,Tt=new At,Et=new Map,wt=new H(13,5,26.5),V=!0,N=1,j=1,T=1,Z=!1,K=!1,C,A=0,F=0,B=0,x=0;function v(P,ft=!1,xt=!1){if(o=ic(P,e,n),a=kr[o],$t("quality").value=o,Ce.dataset.quality=o,ft)try{localStorage.setItem("central1930.quality",o)}catch{}xt||c.dispose(),c=sc(t,a),_.map&&!xt&&_.map.dispose(),_.map=null,_.mapSize.set(a.shadow,a.shadow),t.shadowMap.needsUpdate=!0,A=F=0,j=T=1,ot()}$t("quality").value=Ce.dataset.quality=o,$t("quality").onchange=P=>v(P.target.value,!0),$t("metrics").onchange=P=>document.body.classList.toggle("metrics",P.target.checked);function I(){Math.abs(t.getPixelRatio()-N*T)>1e-6&&t.setPixelRatio(N*T),$t("resolution").textContent=Ce.width+" \xD7 "+Ce.height+"\u3000\u9670\u5F71 "+a.shadow+"\u3000WebGL 2",V=!0}let Y=()=>document.pointerLockElement===Ce;function ot(){ct?Q():it(),N=Gl(a,innerWidth,innerHeight,devicePixelRatio,n),t.setDrawingBufferSize(innerWidth,innerHeight,N*T),I()}window.addEventListener("resize",ot),ot();function Q(){if(V=!0,it(),ct){let P=Bn.degToRad(m.fov/2);yt=It*Math.max(72,48/Math.tan(P),Math.min(120,36/(Math.tan(P)*m.aspect))),m.position.setFromSphericalCoords(Math.min(286,Math.max(28,24/Math.sin(ht),yt)),an/2-ht,Ct).add(wt),m.lookAt(wt),R(),d.fog.density=.0023}else m.position.copy(G),m.rotation.set(ut,tt,0,"YXZ"),d.fog.density=.0039;h.position.copy(m.position),$t("dial").style.transform="rotate("+(ct?Ct:tt)+"rad)"}let Dt;function st(P){let ft=$t("toast");ft.textContent=P,ft.style.opacity="1",clearTimeout(Dt),Dt=setTimeout(()=>ft.style.opacity="0",1900)}function vt(){$t("tips").innerHTML=ct?'<span class="key">\u62D6\u66F3\u65CB\u8F49</span>\u6EFE\u8F2A\u7E2E\u653E<span class="key">\u9EDE\u5730\u6A19\u6216\u8DEF\u9762\u843D\u8857</span>':'<span class="key"><kbd>W A S D</kbd> \u884C\u8D70</span><span class="key"><svg viewBox="0 0 24 24"><rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 2v7M5 10h14"/></svg>'+(Y()?"\u79FB\u52D5\u74B0\u8996":"\u62D6\u66F3\u74B0\u8996")+"</span>"+(Y()?'<span class="key"><kbd>Esc</kbd> \u89E3\u9664</span>':'<span class="key">\u6EFE\u8F2A\u653E\u5927</span>'),$t("mobileTips").textContent=ct?"\u62D6\u66F3\u65CB\u8F49 \xB7 \u96D9\u6307\u7E2E\u653E \xB7 \u9EDE\u5730\u6A19\u6216\u8DEF\u9762\u843D\u8857":"\u5DE6\u624B\u884C\u8D70 \xB7 \u53F3\u624B\u8F49\u5411 \xB7 \u96D9\u6307\u7E2E\u653E"}function Ot(P){Y()&&document.exitPointerLock(),ce(),ct=P,h.visible=!ct,d.background=ct?D:new re(16378578),z.visible=ct,z.position.set(G.x,0,G.z),document.body.classList.toggle("bird",ct),$t("air").setAttribute("aria-pressed",ct),$t("walk").setAttribute("aria-pressed",!ct),ct&&(Ct=.183,ht=1.137,It=innerWidth>innerHeight?2.61:2.69),Q(),vt()}function St(){de=0,G.copy(et),tt=at,ut=0,$=1,W=1,Ft("\u7562\u6253\u8857","PEDDER STREET"),Ot(!1)}let Nt=.32;function Wt(P,ft){let xt=Math.tan(.49),Pt=P>2.06&&P<23&&ft>-62&&ft<104.25,zt=P>-32&&P<53&&ft>90.61&&ft<104.27,ee=P>-50&&P<85&&ft>2.09&&ft<19.37,he=P>25.8&&P<81&&ft>4.04-xt*(P-25.81)&&ft<9.04-xt*(P-25.81);return!(Pt||zt||ee||he)||P>=25.81&&ft<4.04-xt*(P-25.81)||P>=48.02&&ft<4.99&&ft>-3.51-xt*Math.max(0,P-50.7)?!1:!p.some(([E,q,rt,lt])=>P>E-Nt&&P<rt+Nt&&ft>q-Nt&&ft<lt+Nt)}function Kt(P,ft){Wt(G.x+P,G.z)&&(G.x+=P),Wt(G.x,G.z+ft)&&(G.z+=ft)}function Xt(P,ft){let xt=new Nr;xt.setFromCamera(new At(P/innerWidth*2-1,1-ft/innerHeight*2),m);let Pt=xt.ray.intersectPlane(new fn(new H(0,1,0),0),new H);if(Pt)for(let zt=0;zt<=2.5;zt+=.15)for(let ee=0;ee<18;ee++){let he=Pt.x+zt*Math.cos(ee*an/9),E=Pt.z+zt*Math.sin(ee*an/9);if(Wt(he,E)){G.set(he,1.65,E),tt=Math.atan2(he,E),$=0,ut=.16,W=1,Ft(...jt(he,E)),Ot(!1);return}}st("\u8ACB\u9EDE\u9078\u7562\u6253\u8857\u6216\u5FB7\u8F14\u9053\u4E2D\u7684\u8DEF\u9762")}function ne(P,ft,xt){ct?(Ct-=P*xt,ht=Bn.clamp(ht+ft*xt,.22,1.54)):(tt-=P*xt,ut=Bn.clamp(ut-ft*xt,-1.31,1.43)),Q()}function Qt(P){if(!ct){W=Bn.clamp(W/P,.78,3.25),Q();return}It=Bn.clamp(It*P,.3,3.12),Q()}function ce(){dt.clear(),Et.clear(),Tt.set(0,0),$t("stick").firstElementChild.style.transform=""}function X(){if(Xe.open){Xe.close();return}Y()&&document.exitPointerLock(),ce(),Xe.showModal()}function Bt(){(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>st("\u700F\u89BD\u5668\u672A\u80FD\u9032\u5165\u5168\u87A2\u5E55"))}document.fullscreenEnabled||($t("full").style.display="none");function mt(){l=!l,$t("film").setAttribute("aria-pressed",String(l)),$t("filmLabel").textContent=l?"\u9ED1\u767D":"\u5F69\u8272",$t("film").title=l?"\u5207\u63DB\u81F3\u5F69\u8272 (C)":"\u5207\u63DB\u81F3\u9ED1\u767D (C)",V=!0}function Mt(){if(u)return;U={clean:document.body.classList.contains("clean"),eye:G.clone(),heading:tt,pitch:ut,shift:$,air:ct,azimuth:Ct,elevation:ht,zoom:It,mono:l,lens:W,nextPoint:de,cn:$t("here").textContent,en:$t("hereEn").textContent},u=!0,l=!0,document.body.classList.remove("clean"),document.body.classList.add("compare");let P=O.querySelector("img");P.hasAttribute("src")||(P.src="./dist/pedder-reference.webp"),St(),$t("split").focus()}function Vt(){u&&(u=!1,document.body.classList.remove("compare"),document.body.classList.toggle("clean",U.clean),G.copy(U.eye),{heading:tt,pitch:ut,shift:$,mono:l,lens:W,nextPoint:de}=U,Ft(U.cn,U.en),Ot(U.air),{azimuth:Ct,elevation:ht,zoom:It}=U,Q(),Ce.focus())}$t("people").onchange=()=>{let P=$t("people").checked;if(f(P),P&&!Wt(G.x,G.z))t:for(let ft=.1;ft<=2;ft+=.1)for(let xt=0;xt<24;xt++){let Pt=G.x+ft*Math.cos(xt*an/12),zt=G.z+ft*Math.sin(xt*an/12);if(Wt(Pt,zt)){G.x=Pt,G.z=zt;break t}}t.shadowMap.needsUpdate=!0,Q(),Xe.open||st(P?"\u5DF2\u986F\u793A\u884C\u4EBA":"\u5DF2\u96B1\u85CF\u884C\u4EBA")},$t("compare").onclick=Mt,$t("return").onclick=Vt,$t("split").oninput=P=>O.style.setProperty("--cut",P.target.value+"%"),$t("film").onclick=mt,$t("clean").onclick=()=>document.body.classList.toggle("clean"),$t("full").onclick=Bt,document.addEventListener("fullscreenchange",()=>{$t("full").title=document.fullscreenElement?"\u9000\u51FA\u5168\u87A2\u5E55 (F)":"\u5168\u87A2\u5E55 (F)"}),$t("reset").onclick=()=>{St(),st("\u5DF2\u8FD4\u56DE\u8D77\u9EDE")},$t("help").onclick=$t("close").onclick=$t("go").onclick=X,Xe.addEventListener("click",P=>{let ft=Xe.getBoundingClientRect();P.target===Xe&&(P.clientX<ft.left||P.clientX>ft.right||P.clientY<ft.top||P.clientY>ft.bottom)&&Xe.close()}),$t("walk").onclick=()=>{Ot(!1),Ce.focus()};function Ft(P,ft){$t("here").textContent=P,$t("hereEn").textContent=ft}function jt(P,ft){return ft>91.45?["\u7687\u540E\u5927\u9053\u4E2D","QUEEN\u2019S ROAD CENTRAL"]:P>29&&ft<5.6?["\u906E\u6253\u9053","CHATER ROAD"]:(P<4||P>22)&&ft>4.2&&ft<19.92?["\u5FB7\u8F14\u9053\u4E2D","DES VOEUX ROAD"]:["\u7562\u6253\u8857","PEDDER STREET"]}let de=0;function Me(P,ft=!0){let xt=M.findIndex(J=>J[0]===P);if(xt<0&&P!=="clock")return;let[,Pt,zt,ee,he,E,q,rt,lt]=xt<0?k:M[xt];Xe.open&&Xe.close(),P==="start"?St():($=0,G.set(Pt,y(Pt,zt)?1.782:1.65,zt),tt=ee,ut=he,W=E,Ft(q,rt),Ot(!1)),de=(xt+1)%M.length,ft&&st(lt),Ce.focus()}for(let[P,,,,,,ft]of[...M,k]){let xt=document.createElement("button");xt.textContent=ft,xt.onclick=()=>Me(P),$t("scenes").appendChild(xt)}$t("stops").onclick=()=>Me(M[de][0]),$t("air").onclick=()=>{Ot(!0),Ce.focus()},$t("compass").onclick=()=>{Ct=tt=$=0,ut=.09,Q(),st("\u5DF2\u9762\u5411\u5834\u666F\u5317\u65B9")},window.addEventListener("blur",ce),document.addEventListener("visibilitychange",ce),document.addEventListener("keydown",P=>{if(!(K||Z||P.metaKey||P.ctrlKey||P.altKey)&&P.target.tagName!=="SELECT"){if(!u&&P.code==="KeyH"&&!P.repeat&&X(),u){!P.repeat&&(P.code==="Escape"||P.code==="KeyB")&&Vt();return}if(!Xe.open){if(P.code==="KeyB"&&!P.repeat){Mt();return}["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Space"].includes(P.code)&&P.target.tagName!=="BUTTON"&&P.preventDefault(),dt.add(P.code),!P.repeat&&(P.code==="KeyC"&&mt(),P.code==="KeyP"&&$t("clean").click(),P.code==="KeyR"&&$t("reset").click(),P.code==="KeyJ"&&$t("people").click(),P.code==="KeyT"&&$t("stops").click(),P.code==="KeyV"&&Ot(!ct),P.code==="KeyF"&&document.fullscreenEnabled&&Bt())}}}),document.addEventListener("keyup",P=>dt.delete(P.code)),document.addEventListener("pointerlockchange",()=>{document.body.classList.toggle("locked",Y()),ce(),vt()}),document.addEventListener("mousemove",P=>{Y()&&ne(P.movementX,P.movementY,.00235)});let le=()=>{let[P,ft]=[...Et.values()];return Math.hypot(P.x-ft.x,P.y-ft.y)};Ce.addEventListener("pointerdown",P=>{u||Y()||P.button!==0||(Ce.setPointerCapture(P.pointerId),Et.set(P.pointerId,{x:P.clientX,y:P.clientY,delta:0}),Et.size>1&&Et.forEach(ft=>ft.delta=10))}),Ce.addEventListener("pointermove",P=>{let ft=Et.get(P.pointerId);if(!ft||Y())return;let xt=Et.size>1,Pt=xt?le():0,zt=P.clientX-ft.x,ee=P.clientY-ft.y;if(ft.delta+=Math.hypot(zt,ee),ft.x=P.clientX,ft.y=P.clientY,xt){Pt>1&&Qt(Pt/Math.max(1,le()));return}ne(zt,ee,P.pointerType==="mouse"?.004:.005)}),Ce.addEventListener("pointerup",P=>{let ft=Et.get(P.pointerId);if(Et.delete(P.pointerId),!(!ft||ft.delta>5)){if(ct)Xt(P.clientX,P.clientY);else if(P.pointerType==="mouse"&&Ce.requestPointerLock)try{Ce.requestPointerLock()?.catch(()=>st("\u6309\u4F4F\u6ED1\u9F20\u62D6\u66F3\u5373\u53EF\u74B0\u8996"))}catch{st("\u6309\u4F4F\u6ED1\u9F20\u62D6\u66F3\u5373\u53EF\u74B0\u8996")}}}),Ce.addEventListener("pointercancel",P=>Et.delete(P.pointerId)),Ce.addEventListener("wheel",P=>{!u&&!Xe.open&&(P.preventDefault(),Qt(Math.exp(P.deltaY*.001)))},{passive:!1});let Ee=$t("stick");function _t(P){let ft=Ee.getBoundingClientRect(),xt=ft.width*.34;Tt.set(P.clientX-ft.left-ft.width/2,P.clientY-ft.top-ft.height/2).divideScalar(xt).clampLength(0,1),Ee.firstElementChild.style.transform="translate("+Tt.x*xt+"px,"+Tt.y*xt+"px)"}Ee.onpointerdown=P=>{Ee.setPointerCapture(P.pointerId),_t(P)},Ee.onpointermove=P=>{Ee.hasPointerCapture(P.pointerId)&&_t(P)},Ee.onlostpointercapture=()=>{Tt.set(0,0),Ee.firstElementChild.style.transform=""},St();let bt=new URLSearchParams(window.location.search).get("view");bt==="photo"?Mt():bt==="map"?Ot(!0):bt&&Me(bt,!1);let Rt=P=>Number(dt.has(P)),pt=new H;function nt(P){V&&(x=P);let ft=P-x<240,xt=ft?j:1;if(T!==xt&&(T=xt,I()),!V&&!ft){A=F=0;return}if(S(m,a.detail,ct),c(d,m,l,ct),V=!1,!F){F=P;return}if(A++,P-F>=800){let Pt=A*1e3/(P-F);$t("rate").textContent=Math.round(Pt),j=Wl(j,Pt,e),A=0,F=P}}function gt(P){if(Z||K)return;let ft=Math.max(0,Math.min(.075,(P-B)/1e3));if(B=P,!Xe.open&&!u){let xt=Rt("KeyD")-Rt("KeyA")+Tt.x,Pt=Rt("KeyW")-Rt("KeyS")-Tt.y,zt=Rt("ArrowRight")-Rt("ArrowLeft"),ee=Rt("ArrowDown")-Rt("ArrowUp");if((zt||ee)&&ne(zt,ee,ft*1.4),pt.copy(G),ct)(xt||Pt)&&ne(xt,-Pt,ft);else{let he=ft*(dt.has("ShiftLeft")||dt.has("ShiftRight")?3.9:1.52)/Math.max(1,Math.hypot(xt,Pt));if(Kt((xt*Math.cos(tt)-Pt*Math.sin(tt))*he,(-xt*Math.sin(tt)-Pt*Math.cos(tt))*he),G.y=Bn.damp(G.y,1.65+(y(G.x,G.z)?.132:0),16,ft),xt||Pt){let E=jt(G.x,G.z);$t("here").textContent!==E[0]&&Ft(...E)}}if(!ct&&$>0){let he=G.distanceTo(et),E=Math.abs(tt-at)+Math.abs(ut),q=Math.min($,1-Bn.smoothstep(he,0,8),1-Bn.smoothstep(E,.12,1.1));q!==$&&(ut+=($-q)*.208,$=q,Q())}G.distanceToSquared(pt)>1e-10&&Q()}try{nt(P)}catch(xt){return i.isContextLost()?void 0:Ut(xt)}Ht=requestAnimationFrame(gt)}function Ut(P){console.error(P),K=!0,Z=!0,clearTimeout(C),ce(),Y()&&document.exitPointerLock(),Cs("\u672A\u80FD\u7E7C\u7E8C\u7E6A\u88FD 3D \u8857\u666F\u3002\u8ACB\u95DC\u9589\u5176\u4ED6\u4F54\u7528\u5716\u50CF\u8A18\u61B6\u9AD4\u5605\u5206\u9801\uFF0C\u518D\u8A66\u4F4E\u756B\u8CEA\u3002")}Ce.addEventListener("webglcontextlost",P=>{P.preventDefault(),!K&&(Z=!0,ce(),cancelAnimationFrame(Ht),Y()&&document.exitPointerLock(),Xe.open&&Xe.close(),$t("loading").textContent="\u5716\u50CF\u9023\u7DDA\u4E2D\u65B7\uFF0C\u6B63\u5617\u8A66\u7528\u4F4E\u756B\u8CEA\u6062\u5FA9\u2026",$t("loading").hidden=!1,clearTimeout(C),C=setTimeout(()=>{Z&&Cs("\u5716\u50CF\u9023\u7DDA\u4ECD\u672A\u6062\u5FA9\uFF0C\u4F60\u53EF\u4EE5\u5148\u7747\u8857\u666F\u622A\u5716\u3002")},8e3))}),Ce.addEventListener("webglcontextrestored",()=>{if(!(!Z||K)){clearTimeout(C);try{document.body.classList.remove("fallback"),$t("offline").hidden=!0,u&&document.body.classList.add("compare"),ct&&document.body.classList.add("bird"),v("low",!1,!0),Q(),Z=!1,B=performance.now(),nt(B),$t("loading").hidden=!0,Ht=requestAnimationFrame(gt),st("\u5DF2\u7528\u4F4E\u756B\u8CEA\u6062\u5FA9\u8857\u666F\uFF0C\u53EF\u65BC\u5C0E\u89BD\u5167\u66F4\u6539\u756B\u8CEA")}catch(P){Ut(P)}}});let Ht=0;try{if(B=performance.now(),nt(B),i.isContextLost())return;$t("loading").hidden=!0,Ht=requestAnimationFrame(gt)}catch(P){i.isContextLost()||Ut(P)}}try{q0()}catch(i){Cs("\u5EFA\u7ACB\u8857\u666F\u6642\u767C\u751F\u932F\u8AA4\uFF0C\u53EF\u5148\u7747\u8857\u666F\u622A\u5716\u3002"),console.error(i)}})();
