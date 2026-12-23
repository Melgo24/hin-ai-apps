(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ga="170";var eh=0,oc=1,nh=2;var _l=1,Wa=2,Cn=3,jn=0,Be=1,Rn=2,Jn=0,ki=1,ac=2,cc=3,lc=4,ih=5,li=100,sh=101,rh=102,oh=103,ah=104,ch=200,lh=201,hh=202,uh=203,yo=204,Mo=205,fh=206,dh=207,ph=208,mh=209,gh=210,_h=211,vh=212,xh=213,yh=214,So=0,bo=1,To=2,Wi=3,Eo=4,wo=5,Ao=6,Co=7,vl=0,Mh=1,Sh=2,$n=0,bh=1,Th=2,Eh=3,wh=4,Ah=5,Ch=6,Rh=7;var xl=300,Xi=301,qi=302,Ro=303,Io=304,Fr=306,Dn=1e3,fi=1001,Po=1002,en=1003,Ih=1004;var Rs=1005;var tn=1006,Vr=1007;var In=1008,yl=1008,Un=1009,Ml=1010,Sl=1011,xs=1012,Xa=1013,Nn=1014,xn=1015,As=1016,qa=1017,Ya=1018,Yi=1020,bl=35902,Tl=1021,El=1022,dn=1023,wl=1024,Al=1025,Vi=1026,Zi=1027,Za=1028,Ja=1029,Cl=1030,$a=1031;var Ka=1033,er=33776,nr=33777,ir=33778,sr=33779,Lo=35840,Do=35841,Uo=35842,No=35843,Fo=36196,Oo=37492,Bo=37496,zo=37808,ko=37809,Vo=37810,Ho=37811,Go=37812,Wo=37813,Xo=37814,qo=37815,Yo=37816,Zo=37817,Jo=37818,$o=37819,Ko=37820,jo=37821,rr=36492,Qo=36494,ta=36495,Rl=36283,ea=36284,na=36285,ia=36286;var or=2300,sa=2301,Hr=2302,hc=2400,uc=2401,fc=2402;var Ph=3200,Lh=3201;var Il=0,Dh=1,Yn="",Oe="srgb",ns="srgb-linear",Or="linear",_e="srgb";var Si=7680;var dc=519,Uh=512,Nh=513,Fh=514,Pl=515,Oh=516,Bh=517,zh=518,kh=519,pc=35044;var mc="300 es",Pn=2e3,ar=2001,Qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gc=1234567,ps=Math.PI/180,ys=180/Math.PI;function xi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ne[i&255]+Ne[i>>8&255]+Ne[i>>16&255]+Ne[i>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]).toLowerCase()}function Le(i,t,e){return Math.max(t,Math.min(e,i))}function ja(i,t){return(i%t+t)%t}function Vh(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Hh(i,t,e){return i!==t?(e-i)/(t-i):0}function ms(i,t,e){return(1-e)*i+e*t}function Gh(i,t,e,n){return ms(i,t,1-Math.exp(-e*n))}function Wh(i,t=1){return t-Math.abs(ja(i,t*2)-t)}function Xh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function qh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Yh(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Zh(i,t){return i+Math.random()*(t-i)}function Jh(i){return i*(.5-Math.random())}function $h(i){i!==void 0&&(gc=i);let t=gc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Kh(i){return i*ps}function jh(i){return i*ys}function Qh(i){return(i&i-1)===0&&i!==0}function tu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function eu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function nu(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),u=o((t+n)/2),d=r((t-n)/2),p=o((t-n)/2),h=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*u,c*d,c*p,a*l);break;case"YZY":i.set(c*p,a*u,c*d,a*l);break;case"ZXZ":i.set(c*d,c*p,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*h,a*l);break;case"YXY":i.set(c*h,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*h,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Oi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ke(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Bn={DEG2RAD:ps,RAD2DEG:ys,generateUUID:xi,clamp:Le,euclideanModulo:ja,mapLinear:Vh,inverseLerp:Hh,lerp:ms,damp:Gh,pingpong:Wh,smoothstep:Xh,smootherstep:qh,randInt:Yh,randFloat:Zh,randFloatSpread:Jh,seededRandom:$h,degToRad:Kh,radToDeg:jh,isPowerOfTwo:Qh,ceilPowerOfTwo:tu,floorPowerOfTwo:eu,setQuaternionFromProperEuler:nu,normalize:ke,denormalize:Oi},Rt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ie=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],d=n[7],p=n[2],h=n[5],g=n[8],_=s[0],m=s[3],f=s[6],w=s[1],y=s[4],M=s[7],H=s[2],L=s[5],A=s[8];return r[0]=o*_+a*w+c*H,r[3]=o*m+a*y+c*L,r[6]=o*f+a*M+c*A,r[1]=l*_+u*w+d*H,r[4]=l*m+u*y+d*L,r[7]=l*f+u*M+d*A,r[2]=p*_+h*w+g*H,r[5]=p*m+h*y+g*L,r[8]=p*f+h*M+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],d=u*o-a*l,p=a*c-u*r,h=l*r-o*c,g=e*d+n*p+s*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=d*_,t[1]=(s*l-u*n)*_,t[2]=(a*n-s*o)*_,t[3]=p*_,t[4]=(u*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=h*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Gr.makeScale(t,e)),this}rotate(t){return this.premultiply(Gr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Gr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Gr=new ie;function Ll(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function cr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function iu(){let i=cr("canvas");return i.style.display="block",i}var _c={};function fs(i){i in _c||(_c[i]=!0,console.warn(i))}function su(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function ru(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ou(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var he={enabled:!0,workingColorSpace:ns,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===_e&&(i.r=Ln(i.r),i.g=Ln(i.g),i.b=Ln(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===_e&&(i.r=Hi(i.r),i.g=Hi(i.g),i.b=Hi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Yn?Or:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ln(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vc=[.64,.33,.3,.6,.15,.06],xc=[.2126,.7152,.0722],yc=[.3127,.329],Mc=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sc=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);he.define({[ns]:{primaries:vc,whitePoint:yc,transfer:Or,toXYZ:Mc,fromXYZ:Sc,luminanceCoefficients:xc,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:vc,whitePoint:yc,transfer:_e,toXYZ:Mc,fromXYZ:Sc,luminanceCoefficients:xc,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}});var bi,ra=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{bi===void 0&&(bi=cr("canvas")),bi.width=t.width,bi.height=t.height;let n=bi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=bi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=cr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ln(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ln(e[n]/255)*255):e[n]=Ln(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},au=0,lr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:au++}),this.uuid=xi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wr(s[o].image)):r.push(Wr(s[o]))}else r=Wr(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Wr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ra.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var cu=0,qe=class i extends Qn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=fi,s=fi,r=tn,o=In,a=dn,c=Un,l=i.DEFAULT_ANISOTROPY,u=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cu++}),this.uuid=xi(),this.name="",this.source=new lr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Dn:t.x=t.x-Math.floor(t.x);break;case fi:t.x=t.x<0?0:1;break;case Po:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Dn:t.y=t.y-Math.floor(t.y);break;case fi:t.y=t.y<0?0:1;break;case Po:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=xl;qe.DEFAULT_ANISOTROPY=1;var Ee=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],d=c[8],p=c[1],h=c[5],g=c[9],_=c[2],m=c[6],f=c[10];if(Math.abs(u-p)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+h+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,M=(h+1)/2,H=(f+1)/2,L=(u+p)/4,A=(d+_)/4,z=(g+m)/4;return y>M&&y>H?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=L/n,r=A/n):M>H?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=L/s,r=z/s):H<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(H),n=A/r,s=z/r),this.set(n,s,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(p-u)*(p-u));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(d-_)/w,this.z=(p-u)/w,this.w=Math.acos((l+h+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oa=class extends Qn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new qe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new lr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends oa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},hr=class extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var aa=class extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var De=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],p=r[o+0],h=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d;return}if(a===1){t[e+0]=p,t[e+1]=h,t[e+2]=g,t[e+3]=_;return}if(d!==_||c!==p||l!==h||u!==g){let m=1-a,f=c*p+l*h+u*g+d*_,w=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){let H=Math.sqrt(y),L=Math.atan2(H,f*w);m=Math.sin(m*L)/H,a=Math.sin(a*L)/H}let M=a*w;if(c=c*m+p*M,l=l*m+h*M,u=u*m+g*M,d=d*m+_*M,m===1-a){let H=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=H,l*=H,u*=H,d*=H}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[o],p=r[o+1],h=r[o+2],g=r[o+3];return t[e]=a*g+u*d+c*h-l*p,t[e+1]=c*g+u*p+l*d-a*h,t[e+2]=l*g+u*h+a*p-c*d,t[e+3]=u*g-a*d-c*p-l*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),d=a(r/2),p=c(n/2),h=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=p*u*d+l*h*g,this._y=l*h*d-p*u*g,this._z=l*u*g+p*h*d,this._w=l*u*d-p*h*g;break;case"YXZ":this._x=p*u*d+l*h*g,this._y=l*h*d-p*u*g,this._z=l*u*g-p*h*d,this._w=l*u*d+p*h*g;break;case"ZXY":this._x=p*u*d-l*h*g,this._y=l*h*d+p*u*g,this._z=l*u*g+p*h*d,this._w=l*u*d-p*h*g;break;case"ZYX":this._x=p*u*d-l*h*g,this._y=l*h*d+p*u*g,this._z=l*u*g-p*h*d,this._w=l*u*d+p*h*g;break;case"YZX":this._x=p*u*d+l*h*g,this._y=l*h*d+p*u*g,this._z=l*u*g-p*h*d,this._w=l*u*d-p*h*g;break;case"XZY":this._x=p*u*d-l*h*g,this._y=l*h*d-p*u*g,this._z=l*u*g+p*h*d,this._w=l*u*d+p*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],d=e[10],p=n+a+d;if(p>0){let h=.5/Math.sqrt(p+1);this._w=.25/h,this._x=(u-c)*h,this._y=(r-l)*h,this._z=(o-s)*h}else if(n>a&&n>d){let h=2*Math.sqrt(1+n-a-d);this._w=(u-c)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+l)/h}else if(a>d){let h=2*Math.sqrt(1+a-n-d);this._w=(r-l)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(c+u)/h}else{let h=2*Math.sqrt(1+d-n-a);this._w=(o-s)/h,this._x=(r+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let h=1-e;return this._w=h*o+e*this._w,this._x=h*n+e*this._x,this._y=h*s+e*this._y,this._z=h*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-e)*u)/l,p=Math.sin(e*u)/l;return this._w=o*d+this._w*p,this._x=n*d+this._x*p,this._y=s*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*u,this.y=n+c*u+a*l-r*d,this.z=s+c*d+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xr.copy(this).projectOnVector(t),this.sub(Xr)}reflect(t){return this.sub(Xr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xr=new G,bc=new De,Fn=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ln):ln.fromBufferAttribute(r,o),ln.applyMatrix4(t.matrixWorld),this.expandByPoint(ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Is.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Is.copy(n.boundingBox)),Is.applyMatrix4(t.matrixWorld),this.union(Is)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ln),ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(os),Ps.subVectors(this.max,os),Ti.subVectors(t.a,os),Ei.subVectors(t.b,os),wi.subVectors(t.c,os),Vn.subVectors(Ei,Ti),Hn.subVectors(wi,Ei),ni.subVectors(Ti,wi);let e=[0,-Vn.z,Vn.y,0,-Hn.z,Hn.y,0,-ni.z,ni.y,Vn.z,0,-Vn.x,Hn.z,0,-Hn.x,ni.z,0,-ni.x,-Vn.y,Vn.x,0,-Hn.y,Hn.x,0,-ni.y,ni.x,0];return!qr(e,Ti,Ei,wi,Ps)||(e=[1,0,0,0,1,0,0,0,1],!qr(e,Ti,Ei,wi,Ps))?!1:(Ls.crossVectors(Vn,Hn),e=[Ls.x,Ls.y,Ls.z],qr(e,Ti,Ei,wi,Ps))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},bn=[new G,new G,new G,new G,new G,new G,new G,new G],ln=new G,Is=new Fn,Ti=new G,Ei=new G,wi=new G,Vn=new G,Hn=new G,ni=new G,os=new G,Ps=new G,Ls=new G,ii=new G;function qr(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ii.fromArray(i,r);let a=s.x*Math.abs(ii.x)+s.y*Math.abs(ii.y)+s.z*Math.abs(ii.z),c=t.dot(ii),l=e.dot(ii),u=n.dot(ii);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var lu=new Fn,as=new G,Yr=new G,di=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):lu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;as.subVectors(t,this.center);let e=as.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(as,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(as.copy(t.center).add(Yr)),this.expandByPoint(as.copy(t.center).sub(Yr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Tn=new G,Zr=new G,Ds=new G,Gn=new G,Jr=new G,Us=new G,$r=new G,ur=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Tn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Tn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Tn.copy(this.origin).addScaledVector(this.direction,e),Tn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Zr.copy(t).add(e).multiplyScalar(.5),Ds.copy(e).sub(t).normalize(),Gn.copy(this.origin).sub(Zr);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ds),a=Gn.dot(this.direction),c=-Gn.dot(Ds),l=Gn.lengthSq(),u=Math.abs(1-o*o),d,p,h,g;if(u>0)if(d=o*c-a,p=o*a-c,g=r*u,d>=0)if(p>=-g)if(p<=g){let _=1/u;d*=_,p*=_,h=d*(d+o*p+2*a)+p*(o*d+p+2*c)+l}else p=r,d=Math.max(0,-(o*p+a)),h=-d*d+p*(p+2*c)+l;else p=-r,d=Math.max(0,-(o*p+a)),h=-d*d+p*(p+2*c)+l;else p<=-g?(d=Math.max(0,-(-o*r+a)),p=d>0?-r:Math.min(Math.max(-r,-c),r),h=-d*d+p*(p+2*c)+l):p<=g?(d=0,p=Math.min(Math.max(-r,-c),r),h=p*(p+2*c)+l):(d=Math.max(0,-(o*r+a)),p=d>0?r:Math.min(Math.max(-r,-c),r),h=-d*d+p*(p+2*c)+l);else p=o>0?-r:r,d=Math.max(0,-(o*p+a)),h=-d*d+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Zr).addScaledVector(Ds,p),h}intersectSphere(t,e){Tn.subVectors(t.center,this.origin);let n=Tn.dot(this.direction),s=Tn.dot(Tn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),u>=0?(r=(t.min.y-p.y)*u,o=(t.max.y-p.y)*u):(r=(t.max.y-p.y)*u,o=(t.min.y-p.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-p.z)*d,c=(t.max.z-p.z)*d):(a=(t.max.z-p.z)*d,c=(t.min.z-p.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Tn)!==null}intersectTriangle(t,e,n,s,r){Jr.subVectors(e,t),Us.subVectors(n,t),$r.crossVectors(Jr,Us);let o=this.direction.dot($r),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Gn.subVectors(this.origin,t);let c=a*this.direction.dot(Us.crossVectors(Gn,Us));if(c<0)return null;let l=a*this.direction.dot(Jr.cross(Gn));if(l<0||c+l>o)return null;let u=-a*Gn.dot($r);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},me=class i{constructor(t,e,n,s,r,o,a,c,l,u,d,p,h,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,d,p,h,g,_,m)}set(t,e,n,s,r,o,a,c,l,u,d,p,h,g,_,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=u,f[10]=d,f[14]=p,f[3]=h,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ai.setFromMatrixColumn(t,0).length(),r=1/Ai.setFromMatrixColumn(t,1).length(),o=1/Ai.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let p=o*u,h=o*d,g=a*u,_=a*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=h+g*l,e[5]=p-_*l,e[9]=-a*c,e[2]=_-p*l,e[6]=g+h*l,e[10]=o*c}else if(t.order==="YXZ"){let p=c*u,h=c*d,g=l*u,_=l*d;e[0]=p+_*a,e[4]=g*a-h,e[8]=o*l,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=h*a-g,e[6]=_+p*a,e[10]=o*c}else if(t.order==="ZXY"){let p=c*u,h=c*d,g=l*u,_=l*d;e[0]=p-_*a,e[4]=-o*d,e[8]=g+h*a,e[1]=h+g*a,e[5]=o*u,e[9]=_-p*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let p=o*u,h=o*d,g=a*u,_=a*d;e[0]=c*u,e[4]=g*l-h,e[8]=p*l+_,e[1]=c*d,e[5]=_*l+p,e[9]=h*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let p=o*c,h=o*l,g=a*c,_=a*l;e[0]=c*u,e[4]=_-p*d,e[8]=g*d+h,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=h*d+g,e[10]=p-_*d}else if(t.order==="XZY"){let p=o*c,h=o*l,g=a*c,_=a*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=p*d+_,e[5]=o*u,e[9]=h*d-g,e[2]=g*d-h,e[6]=a*u,e[10]=_*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hu,t,uu)}lookAt(t,e,n){let s=this.elements;return je.subVectors(t,e),je.lengthSq()===0&&(je.z=1),je.normalize(),Wn.crossVectors(n,je),Wn.lengthSq()===0&&(Math.abs(n.z)===1?je.x+=1e-4:je.z+=1e-4,je.normalize(),Wn.crossVectors(n,je)),Wn.normalize(),Ns.crossVectors(je,Wn),s[0]=Wn.x,s[4]=Ns.x,s[8]=je.x,s[1]=Wn.y,s[5]=Ns.y,s[9]=je.y,s[2]=Wn.z,s[6]=Ns.z,s[10]=je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],d=n[5],p=n[9],h=n[13],g=n[2],_=n[6],m=n[10],f=n[14],w=n[3],y=n[7],M=n[11],H=n[15],L=s[0],A=s[4],z=s[8],C=s[12],S=s[1],I=s[5],rt=s[9],j=s[13],et=s[2],Q=s[6],P=s[10],W=s[14],B=s[3],q=s[7],it=s[11],nt=s[15];return r[0]=o*L+a*S+c*et+l*B,r[4]=o*A+a*I+c*Q+l*q,r[8]=o*z+a*rt+c*P+l*it,r[12]=o*C+a*j+c*W+l*nt,r[1]=u*L+d*S+p*et+h*B,r[5]=u*A+d*I+p*Q+h*q,r[9]=u*z+d*rt+p*P+h*it,r[13]=u*C+d*j+p*W+h*nt,r[2]=g*L+_*S+m*et+f*B,r[6]=g*A+_*I+m*Q+f*q,r[10]=g*z+_*rt+m*P+f*it,r[14]=g*C+_*j+m*W+f*nt,r[3]=w*L+y*S+M*et+H*B,r[7]=w*A+y*I+M*Q+H*q,r[11]=w*z+y*rt+M*P+H*it,r[15]=w*C+y*j+M*W+H*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],d=t[6],p=t[10],h=t[14],g=t[3],_=t[7],m=t[11],f=t[15];return g*(+r*c*d-s*l*d-r*a*p+n*l*p+s*a*h-n*c*h)+_*(+e*c*h-e*l*p+r*o*p-s*o*h+s*l*u-r*c*u)+m*(+e*l*d-e*a*h-r*o*d+n*o*h+r*a*u-n*l*u)+f*(-s*a*u-e*c*d+e*a*p+s*o*d-n*o*p+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],d=t[9],p=t[10],h=t[11],g=t[12],_=t[13],m=t[14],f=t[15],w=d*m*l-_*p*l+_*c*h-a*m*h-d*c*f+a*p*f,y=g*p*l-u*m*l-g*c*h+o*m*h+u*c*f-o*p*f,M=u*_*l-g*d*l+g*a*h-o*_*h-u*a*f+o*d*f,H=g*d*c-u*_*c-g*a*p+o*_*p+u*a*m-o*d*m,L=e*w+n*y+s*M+r*H;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/L;return t[0]=w*A,t[1]=(_*p*r-d*m*r-_*s*h+n*m*h+d*s*f-n*p*f)*A,t[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*f+n*c*f)*A,t[3]=(d*c*r-a*p*r-d*s*l+n*p*l+a*s*h-n*c*h)*A,t[4]=y*A,t[5]=(u*m*r-g*p*r+g*s*h-e*m*h-u*s*f+e*p*f)*A,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*f-e*c*f)*A,t[7]=(o*p*r-u*c*r+u*s*l-e*p*l-o*s*h+e*c*h)*A,t[8]=M*A,t[9]=(g*d*r-u*_*r-g*n*h+e*_*h+u*n*f-e*d*f)*A,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*f+e*a*f)*A,t[11]=(u*a*r-o*d*r-u*n*l+e*d*l+o*n*h-e*a*h)*A,t[12]=H*A,t[13]=(u*_*s-g*d*s+g*n*p-e*_*p-u*n*m+e*d*m)*A,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*m-e*a*m)*A,t[15]=(o*d*s-u*a*s+u*n*c-e*d*c-o*n*p+e*a*p)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,d=a+a,p=r*l,h=r*u,g=r*d,_=o*u,m=o*d,f=a*d,w=c*l,y=c*u,M=c*d,H=n.x,L=n.y,A=n.z;return s[0]=(1-(_+f))*H,s[1]=(h+M)*H,s[2]=(g-y)*H,s[3]=0,s[4]=(h-M)*L,s[5]=(1-(p+f))*L,s[6]=(m+w)*L,s[7]=0,s[8]=(g+y)*A,s[9]=(m-w)*A,s[10]=(1-(p+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ai.set(s[0],s[1],s[2]).length(),o=Ai.set(s[4],s[5],s[6]).length(),a=Ai.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],hn.copy(this);let l=1/r,u=1/o,d=1/a;return hn.elements[0]*=l,hn.elements[1]*=l,hn.elements[2]*=l,hn.elements[4]*=u,hn.elements[5]*=u,hn.elements[6]*=u,hn.elements[8]*=d,hn.elements[9]*=d,hn.elements[10]*=d,e.setFromRotationMatrix(hn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Pn){let c=this.elements,l=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),h,g;if(a===Pn)h=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ar)h=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Pn){let c=this.elements,l=1/(e-t),u=1/(n-s),d=1/(o-r),p=(e+t)*l,h=(n+s)*u,g,_;if(a===Pn)g=(o+r)*d,_=-2*d;else if(a===ar)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-h,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ai=new G,hn=new me,hu=new G(0,0,0),uu=new G(1,1,1),Wn=new G,Ns=new G,je=new G,Tc=new me,Ec=new De,Ye=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],d=s[2],p=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(Le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Le(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Le(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Le(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Tc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Tc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ec.setFromEuler(this),this.setFromQuaternion(Ec,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ye.DEFAULT_ORDER="XYZ";var Ms=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},fu=0,wc=new G,Ci=new De,En=new me,Fs=new G,cs=new G,du=new G,pu=new De,Ac=new G(1,0,0),Cc=new G(0,1,0),Rc=new G(0,0,1),Ic={type:"added"},mu={type:"removed"},Ri={type:"childadded",child:null},Kr={type:"childremoved",child:null},Ge=class i extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new Ye,n=new De,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new ie}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ms,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ci.setFromAxisAngle(t,e),this.quaternion.multiply(Ci),this}rotateOnWorldAxis(t,e){return Ci.setFromAxisAngle(t,e),this.quaternion.premultiply(Ci),this}rotateX(t){return this.rotateOnAxis(Ac,t)}rotateY(t){return this.rotateOnAxis(Cc,t)}rotateZ(t){return this.rotateOnAxis(Rc,t)}translateOnAxis(t,e){return wc.copy(t).applyQuaternion(this.quaternion),this.position.add(wc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ac,t)}translateY(t){return this.translateOnAxis(Cc,t)}translateZ(t){return this.translateOnAxis(Rc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fs.copy(t):Fs.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(cs,Fs,this.up):En.lookAt(Fs,cs,this.up),this.quaternion.setFromRotationMatrix(En),s&&(En.extractRotation(s.matrixWorld),Ci.setFromRotationMatrix(En),this.quaternion.premultiply(Ci.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ic),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mu),Kr.child=t,this.dispatchEvent(Kr),Kr.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),En.multiply(t.parent.matrixWorld)),t.applyMatrix4(En),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ic),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,t,du),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,pu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),d=o(t.shapes),p=o(t.skeletons),h=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ge.DEFAULT_UP=new G(0,1,0);Ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var un=new G,wn=new G,jr=new G,An=new G,Ii=new G,Pi=new G,Pc=new G,Qr=new G,to=new G,eo=new G,no=new Ee,io=new Ee,so=new Ee,hi=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),un.subVectors(t,e),s.cross(un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){un.subVectors(s,e),wn.subVectors(n,e),jr.subVectors(t,e);let o=un.dot(un),a=un.dot(wn),c=un.dot(jr),l=wn.dot(wn),u=wn.dot(jr),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let p=1/d,h=(l*c-a*u)*p,g=(o*u-a*c)*p;return r.set(1-h-g,g,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,An)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,An.x),c.addScaledVector(o,An.y),c.addScaledVector(a,An.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return no.setScalar(0),io.setScalar(0),so.setScalar(0),no.fromBufferAttribute(t,e),io.fromBufferAttribute(t,n),so.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(no,r.x),o.addScaledVector(io,r.y),o.addScaledVector(so,r.z),o}static isFrontFacing(t,e,n,s){return un.subVectors(n,e),wn.subVectors(t,e),un.cross(wn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return un.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),un.cross(wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ii.subVectors(s,n),Pi.subVectors(r,n),Qr.subVectors(t,n);let c=Ii.dot(Qr),l=Pi.dot(Qr);if(c<=0&&l<=0)return e.copy(n);to.subVectors(t,s);let u=Ii.dot(to),d=Pi.dot(to);if(u>=0&&d<=u)return e.copy(s);let p=c*d-u*l;if(p<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Ii,o);eo.subVectors(t,r);let h=Ii.dot(eo),g=Pi.dot(eo);if(g>=0&&h<=g)return e.copy(r);let _=h*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Pi,a);let m=u*g-h*d;if(m<=0&&d-u>=0&&h-g>=0)return Pc.subVectors(r,s),a=(d-u)/(d-u+(h-g)),e.copy(s).addScaledVector(Pc,a);let f=1/(m+_+p);return o=_*f,a=p*f,e.copy(n).addScaledVector(Ii,o).addScaledVector(Pi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Dl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},Os={h:0,s:0,l:0};function ro(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=he.workingColorSpace){if(t=ja(t,1),e=Le(e,0,1),n=Le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ro(o,r,t+1/3),this.g=ro(o,r,t),this.b=ro(o,r,t-1/3)}return he.toWorkingColorSpace(this,s),this}setStyle(t,e=Oe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let n=Dl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ln(t.r),this.g=Ln(t.g),this.b=Ln(t.b),this}copyLinearToSRGB(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return he.fromWorkingColorSpace(Fe.copy(this),t),Math.round(Le(Fe.r*255,0,255))*65536+Math.round(Le(Fe.g*255,0,255))*256+Math.round(Le(Fe.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.fromWorkingColorSpace(Fe.copy(this),e);let n=Fe.r,s=Fe.g,r=Fe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=he.workingColorSpace){return he.fromWorkingColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=Oe){he.fromWorkingColorSpace(Fe.copy(this),t);let e=Fe.r,n=Fe.g,s=Fe.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Xn),this.setHSL(Xn.h+t,Xn.s+e,Xn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xn),t.getHSL(Os);let n=ms(Xn.h,Os.h,e),s=ms(Xn.s,Os.s,e),r=ms(Xn.l,Os.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fe=new se;se.NAMES=Dl;var gu=0,pi=class extends Qn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=xi(),this.name="",this.blending=ki,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yo,this.blendDst=Mo,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=Wi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Si,this.stencilZFail=Si,this.stencilZPass=Si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ki&&(n.blending=this.blending),this.side!==jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==yo&&(n.blendSrc=this.blendSrc),this.blendDst!==Mo&&(n.blendDst=this.blendDst),this.blendEquation!==li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Wi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Si&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Si&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Si&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},On=class extends pi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.combine=vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ae=new G,Bs=new Rt,nn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=pc,this.updateRanges=[],this.gpuType=xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Bs.fromBufferAttribute(this,e),Bs.applyMatrix3(t),this.setXY(e,Bs.x,Bs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Oi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ke(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Oi(e,this.array)),e}setX(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Oi(e,this.array)),e}setY(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Oi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Oi(e,this.array)),e}setW(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array),s=ke(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array),s=ke(s,this.array),r=ke(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==pc&&(t.usage=this.usage),t}};var fr=class extends nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var dr=class extends nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ae=class extends nn{constructor(t,e,n){super(new Float32Array(t),e,n)}},_u=0,rn=new me,oo=new Ge,Li=new G,Qe=new Fn,ls=new Fn,Pe=new G,Ce=class i extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ll(t)?dr:fr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return rn.makeRotationFromQuaternion(t),this.applyMatrix4(rn),this}rotateX(t){return rn.makeRotationX(t),this.applyMatrix4(rn),this}rotateY(t){return rn.makeRotationY(t),this.applyMatrix4(rn),this}rotateZ(t){return rn.makeRotationZ(t),this.applyMatrix4(rn),this}translate(t,e,n){return rn.makeTranslation(t,e,n),this.applyMatrix4(rn),this}scale(t,e,n){return rn.makeScale(t,e,n),this.applyMatrix4(rn),this}lookAt(t){return oo.lookAt(t),oo.updateMatrix(),this.applyMatrix4(oo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Li).negate(),this.translate(Li.x,Li.y,Li.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ae(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,Qe.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ls.setFromBufferAttribute(a),this.morphTargetsRelative?(Pe.addVectors(Qe.min,ls.min),Qe.expandByPoint(Pe),Pe.addVectors(Qe.max,ls.max),Qe.expandByPoint(Pe)):(Qe.expandByPoint(ls.min),Qe.expandByPoint(ls.max))}Qe.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Pe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Pe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Pe.fromBufferAttribute(a,l),c&&(Li.fromBufferAttribute(t,l),Pe.add(Li)),s=Math.max(s,n.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let z=0;z<n.count;z++)a[z]=new G,c[z]=new G;let l=new G,u=new G,d=new G,p=new Rt,h=new Rt,g=new Rt,_=new G,m=new G;function f(z,C,S){l.fromBufferAttribute(n,z),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,S),p.fromBufferAttribute(r,z),h.fromBufferAttribute(r,C),g.fromBufferAttribute(r,S),u.sub(l),d.sub(l),h.sub(p),g.sub(p);let I=1/(h.x*g.y-g.x*h.y);isFinite(I)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(d,-h.y).multiplyScalar(I),m.copy(d).multiplyScalar(h.x).addScaledVector(u,-g.x).multiplyScalar(I),a[z].add(_),a[C].add(_),a[S].add(_),c[z].add(m),c[C].add(m),c[S].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let z=0,C=w.length;z<C;++z){let S=w[z],I=S.start,rt=S.count;for(let j=I,et=I+rt;j<et;j+=3)f(t.getX(j+0),t.getX(j+1),t.getX(j+2))}let y=new G,M=new G,H=new G,L=new G;function A(z){H.fromBufferAttribute(s,z),L.copy(H);let C=a[z];y.copy(C),y.sub(H.multiplyScalar(H.dot(C))).normalize(),M.crossVectors(L,C);let I=M.dot(c[z])<0?-1:1;o.setXYZW(z,y.x,y.y,y.z,I)}for(let z=0,C=w.length;z<C;++z){let S=w[z],I=S.start,rt=S.count;for(let j=I,et=I+rt;j<et;j+=3)A(t.getX(j+0)),A(t.getX(j+1)),A(t.getX(j+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,h=n.count;p<h;p++)n.setXYZ(p,0,0,0);let s=new G,r=new G,o=new G,a=new G,c=new G,l=new G,u=new G,d=new G;if(t)for(let p=0,h=t.count;p<h;p+=3){let g=t.getX(p+0),_=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,h=e.count;p<h;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,d=a.normalized,p=new l.constructor(c.length*u),h=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?h=c[_]*a.data.stride+a.offset:h=c[_]*u;for(let f=0;f<u;f++)p[g++]=l[h++]}return new nn(p,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,d=l.length;u<d;u++){let p=l[u],h=t(p,n);c.push(h)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,p=l.length;d<p;d++){let h=l[d];u.push(h.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],d=r[l];for(let p=0,h=d.length;p<h;p++)u.push(d[p].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lc=new me,si=new ur,zs=new di,Dc=new G,ks=new G,Vs=new G,Hs=new G,ao=new G,Gs=new G,Uc=new G,Ws=new G,Se=class extends Ge{constructor(t=new Ce,e=new On){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Gs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],d=r[c];u!==0&&(ao.fromBufferAttribute(d,t),o?Gs.addScaledVector(ao,u):Gs.addScaledVector(ao.sub(e),u))}e.add(Gs)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zs.copy(n.boundingSphere),zs.applyMatrix4(r),si.copy(t.ray).recast(t.near),!(zs.containsPoint(si.origin)===!1&&(si.intersectSphere(zs,Dc)===null||si.origin.distanceToSquared(Dc)>(t.far-t.near)**2))&&(Lc.copy(r).invert(),si.copy(t.ray).applyMatrix4(Lc),!(n.boundingBox!==null&&si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,si)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,p=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=p.length;g<_;g++){let m=p[g],f=o[m.materialIndex],w=Math.max(m.start,h.start),y=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let M=w,H=y;M<H;M+=3){let L=a.getX(M),A=a.getX(M+1),z=a.getX(M+2);s=Xs(this,f,t,n,l,u,d,L,A,z),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,h.start),_=Math.min(a.count,h.start+h.count);for(let m=g,f=_;m<f;m+=3){let w=a.getX(m),y=a.getX(m+1),M=a.getX(m+2);s=Xs(this,o,t,n,l,u,d,w,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=p.length;g<_;g++){let m=p[g],f=o[m.materialIndex],w=Math.max(m.start,h.start),y=Math.min(c.count,Math.min(m.start+m.count,h.start+h.count));for(let M=w,H=y;M<H;M+=3){let L=M,A=M+1,z=M+2;s=Xs(this,f,t,n,l,u,d,L,A,z),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,h.start),_=Math.min(c.count,h.start+h.count);for(let m=g,f=_;m<f;m+=3){let w=m,y=m+1,M=m+2;s=Xs(this,o,t,n,l,u,d,w,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function vu(i,t,e,n,s,r,o,a){let c;if(t.side===Be?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===jn,a),c===null)return null;Ws.copy(a),Ws.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ws);return l<e.near||l>e.far?null:{distance:l,point:Ws.clone(),object:i}}function Xs(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,ks),i.getVertexPosition(c,Vs),i.getVertexPosition(l,Hs);let u=vu(i,t,e,n,ks,Vs,Hs,Uc);if(u){let d=new G;hi.getBarycoord(Uc,ks,Vs,Hs,d),s&&(u.uv=hi.getInterpolatedAttribute(s,a,c,l,d,new Rt)),r&&(u.uv1=hi.getInterpolatedAttribute(r,a,c,l,d,new Rt)),o&&(u.normal=hi.getInterpolatedAttribute(o,a,c,l,d,new G),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new G,materialIndex:0};hi.getNormal(ks,Vs,Hs,p.normal),u.face=p,u.barycoord=d}return u}var mi=class i extends Ce{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],d=[],p=0,h=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(u,3)),this.setAttribute("uv",new ae(d,2));function g(_,m,f,w,y,M,H,L,A,z,C){let S=M/A,I=H/z,rt=M/2,j=H/2,et=L/2,Q=A+1,P=z+1,W=0,B=0,q=new G;for(let it=0;it<P;it++){let nt=it*I-j;for(let dt=0;dt<Q;dt++){let At=dt*S-rt;q[_]=At*w,q[m]=nt*y,q[f]=et,l.push(q.x,q.y,q.z),q[_]=0,q[m]=0,q[f]=L>0?1:-1,u.push(q.x,q.y,q.z),d.push(dt/A),d.push(1-it/z),W+=1}}for(let it=0;it<z;it++)for(let nt=0;nt<A;nt++){let dt=p+nt+Q*it,At=p+nt+Q*(it+1),ct=p+(nt+1)+Q*(it+1),vt=p+(nt+1)+Q*it;c.push(dt,At,vt),c.push(At,ct,vt),B+=6}a.addGroup(h,B,C),h+=B,p+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ji(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ve(i){let t={};for(let e=0;e<i.length;e++){let n=Ji(i[e]);for(let s in n)t[s]=n[s]}return t}function xu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ul(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var yu={clone:Ji,merge:Ve},Mu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Su=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ze=class extends pi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mu,this.fragmentShader=Su,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ji(t.uniforms),this.uniformsGroups=xu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},pr=class extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Pn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},qn=new G,Nc=new Rt,Fc=new Rt,He=class extends pr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ys*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ps*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ys*2*Math.atan(Math.tan(ps*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qn.x,qn.y).multiplyScalar(-t/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qn.x,qn.y).multiplyScalar(-t/qn.z)}getViewSize(t,e){return this.getViewBounds(t,Nc,Fc),e.subVectors(Fc,Nc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ps*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Di=-90,Ui=1,ca=class extends Ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new He(Di,Ui,t,e);s.layers=this.layers,this.add(s);let r=new He(Di,Ui,t,e);r.layers=this.layers,this.add(r);let o=new He(Di,Ui,t,e);o.layers=this.layers,this.add(o);let a=new He(Di,Ui,t,e);a.layers=this.layers,this.add(a);let c=new He(Di,Ui,t,e);c.layers=this.layers,this.add(c);let l=new He(Di,Ui,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(d,p,h),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},mr=class extends qe{constructor(t,e,n,s,r,o,a,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:Xi,super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},la=class extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new mr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:tn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mi(5,5,5),r=new Ze({name:"CubemapFromEquirect",uniforms:Ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Be,blending:Jn});r.uniforms.tEquirect.value=e;let o=new Se(s,r),a=e.minFilter;return e.minFilter===In&&(e.minFilter=tn),new ca(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},co=new G,bu=new G,Tu=new ie,fn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=co.subVectors(n,e).cross(bu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(co),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Tu.getNormalMatrix(t),s=this.coplanarPoint(co).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ri=new di,qs=new G,Ss=class{constructor(t=new fn,e=new fn,n=new fn,s=new fn,r=new fn,o=new fn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],d=s[6],p=s[7],h=s[8],g=s[9],_=s[10],m=s[11],f=s[12],w=s[13],y=s[14],M=s[15];if(n[0].setComponents(c-r,p-l,m-h,M-f).normalize(),n[1].setComponents(c+r,p+l,m+h,M+f).normalize(),n[2].setComponents(c+o,p+u,m+g,M+w).normalize(),n[3].setComponents(c-o,p-u,m-g,M-w).normalize(),n[4].setComponents(c-a,p-d,m-_,M-y).normalize(),e===Pn)n[5].setComponents(c+a,p+d,m+_,M+y).normalize();else if(e===ar)n[5].setComponents(a,d,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ri)}intersectsSprite(t){return ri.center.set(0,0,0),ri.radius=.7071067811865476,ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(ri)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(qs.x=s.normal.x>0?t.max.x:t.min.x,qs.y=s.normal.y>0?t.max.y:t.min.y,qs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(qs)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Nl(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Eu(i){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,d=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,u),a.onUploadCallback();let h;if(l instanceof Float32Array)h=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=i.SHORT;else if(l instanceof Uint32Array)h=i.UNSIGNED_INT;else if(l instanceof Int32Array)h=i.INT;else if(l instanceof Int8Array)h=i.BYTE;else if(l instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let u=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,u);else{d.sort((h,g)=>h.start-g.start);let p=0;for(let h=1;h<d.length;h++){let g=d[p],_=d[h];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++p,d[p]=_)}d.length=p+1;for(let h=0,g=d.length;h<g;h++){let _=d[h];i.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var yn=class i extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,d=t/a,p=e/c,h=[],g=[],_=[],m=[];for(let f=0;f<u;f++){let w=f*p-o;for(let y=0;y<l;y++){let M=y*d-r;g.push(M,-w,0),_.push(0,0,1),m.push(y/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let w=0;w<a;w++){let y=w+l*f,M=w+l*(f+1),H=w+1+l*(f+1),L=w+1+l*f;h.push(y,M,L),h.push(M,H,L)}this.setIndex(h),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(_,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},wu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Au=`#ifdef USE_ALPHAHASH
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
#endif`,Cu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ru=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Iu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lu=`#ifdef USE_AOMAP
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
#endif`,Du=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Uu=`#ifdef USE_BATCHING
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
#endif`,Nu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ou=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zu=`#ifdef USE_IRIDESCENCE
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
#endif`,ku=`#ifdef USE_BUMPMAP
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
#endif`,Vu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ju=`#define PI 3.141592653589793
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
} // validated`,$u=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ku=`vec3 transformedNormal = objectNormal;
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
#endif`,ju=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ef=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nf="gl_FragColor = linearToOutputTexel( gl_FragColor );",sf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rf=`#ifdef USE_ENVMAP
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
#endif`,of=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,af=`#ifdef USE_ENVMAP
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
#endif`,cf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lf=`#ifdef USE_ENVMAP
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
#endif`,hf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ff=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,df=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pf=`#ifdef USE_GRADIENTMAP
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
}`,mf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vf=`uniform bool receiveShadow;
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
#endif`,xf=`#ifdef USE_ENVMAP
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
#endif`,yf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tf=`PhysicalMaterial material;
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
#endif`,Ef=`struct PhysicalMaterial {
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
}`,wf=`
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
#endif`,Af=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,If=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Df=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Uf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ff=`#if defined( USE_POINTS_UV )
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
#endif`,Of=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hf=`#ifdef USE_MORPHTARGETS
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
#endif`,Gf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jf=`#ifdef USE_NORMALMAP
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
#endif`,$f=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,td=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ed=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,id=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,od=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ad=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ld=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ud=`float getShadowMask() {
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
}`,fd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dd=`#ifdef USE_SKINNING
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
#endif`,pd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,md=`#ifdef USE_SKINNING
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
#endif`,gd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_d=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yd=`#ifdef USE_TRANSMISSION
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
#endif`,Md=`#ifdef USE_TRANSMISSION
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
#endif`,Sd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Td=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ed=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ad=`uniform sampler2D t2D;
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
}`,Cd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Id=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ld=`#include <common>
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
}`,Dd=`#if DEPTH_PACKING == 3200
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
}`,Ud=`#define DISTANCE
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
}`,Nd=`#define DISTANCE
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
}`,Fd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Od=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bd=`uniform float scale;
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
}`,zd=`uniform vec3 diffuse;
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
}`,kd=`#include <common>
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
}`,Vd=`uniform vec3 diffuse;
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
}`,Hd=`#define LAMBERT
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
}`,Gd=`#define LAMBERT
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
}`,Wd=`#define MATCAP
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
}`,Xd=`#define MATCAP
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
}`,qd=`#define NORMAL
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
}`,Yd=`#define NORMAL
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
}`,Zd=`#define PHONG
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
}`,Jd=`#define PHONG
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
}`,$d=`#define STANDARD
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
}`,Kd=`#define STANDARD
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
}`,jd=`#define TOON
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
}`,Qd=`#define TOON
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
}`,tp=`uniform float size;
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
}`,ep=`uniform vec3 diffuse;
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
}`,np=`#include <common>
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
}`,ip=`uniform vec3 color;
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
}`,sp=`uniform float rotation;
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
}`,rp=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:wu,alphahash_pars_fragment:Au,alphamap_fragment:Cu,alphamap_pars_fragment:Ru,alphatest_fragment:Iu,alphatest_pars_fragment:Pu,aomap_fragment:Lu,aomap_pars_fragment:Du,batching_pars_vertex:Uu,batching_vertex:Nu,begin_vertex:Fu,beginnormal_vertex:Ou,bsdfs:Bu,iridescence_fragment:zu,bumpmap_pars_fragment:ku,clipping_planes_fragment:Vu,clipping_planes_pars_fragment:Hu,clipping_planes_pars_vertex:Gu,clipping_planes_vertex:Wu,color_fragment:Xu,color_pars_fragment:qu,color_pars_vertex:Yu,color_vertex:Zu,common:Ju,cube_uv_reflection_fragment:$u,defaultnormal_vertex:Ku,displacementmap_pars_vertex:ju,displacementmap_vertex:Qu,emissivemap_fragment:tf,emissivemap_pars_fragment:ef,colorspace_fragment:nf,colorspace_pars_fragment:sf,envmap_fragment:rf,envmap_common_pars_fragment:of,envmap_pars_fragment:af,envmap_pars_vertex:cf,envmap_physical_pars_fragment:xf,envmap_vertex:lf,fog_vertex:hf,fog_pars_vertex:uf,fog_fragment:ff,fog_pars_fragment:df,gradientmap_pars_fragment:pf,lightmap_pars_fragment:mf,lights_lambert_fragment:gf,lights_lambert_pars_fragment:_f,lights_pars_begin:vf,lights_toon_fragment:yf,lights_toon_pars_fragment:Mf,lights_phong_fragment:Sf,lights_phong_pars_fragment:bf,lights_physical_fragment:Tf,lights_physical_pars_fragment:Ef,lights_fragment_begin:wf,lights_fragment_maps:Af,lights_fragment_end:Cf,logdepthbuf_fragment:Rf,logdepthbuf_pars_fragment:If,logdepthbuf_pars_vertex:Pf,logdepthbuf_vertex:Lf,map_fragment:Df,map_pars_fragment:Uf,map_particle_fragment:Nf,map_particle_pars_fragment:Ff,metalnessmap_fragment:Of,metalnessmap_pars_fragment:Bf,morphinstance_vertex:zf,morphcolor_vertex:kf,morphnormal_vertex:Vf,morphtarget_pars_vertex:Hf,morphtarget_vertex:Gf,normal_fragment_begin:Wf,normal_fragment_maps:Xf,normal_pars_fragment:qf,normal_pars_vertex:Yf,normal_vertex:Zf,normalmap_pars_fragment:Jf,clearcoat_normal_fragment_begin:$f,clearcoat_normal_fragment_maps:Kf,clearcoat_pars_fragment:jf,iridescence_pars_fragment:Qf,opaque_fragment:td,packing:ed,premultiplied_alpha_fragment:nd,project_vertex:id,dithering_fragment:sd,dithering_pars_fragment:rd,roughnessmap_fragment:od,roughnessmap_pars_fragment:ad,shadowmap_pars_fragment:cd,shadowmap_pars_vertex:ld,shadowmap_vertex:hd,shadowmask_pars_fragment:ud,skinbase_vertex:fd,skinning_pars_vertex:dd,skinning_vertex:pd,skinnormal_vertex:md,specularmap_fragment:gd,specularmap_pars_fragment:_d,tonemapping_fragment:vd,tonemapping_pars_fragment:xd,transmission_fragment:yd,transmission_pars_fragment:Md,uv_pars_fragment:Sd,uv_pars_vertex:bd,uv_vertex:Td,worldpos_vertex:Ed,background_vert:wd,background_frag:Ad,backgroundCube_vert:Cd,backgroundCube_frag:Rd,cube_vert:Id,cube_frag:Pd,depth_vert:Ld,depth_frag:Dd,distanceRGBA_vert:Ud,distanceRGBA_frag:Nd,equirect_vert:Fd,equirect_frag:Od,linedashed_vert:Bd,linedashed_frag:zd,meshbasic_vert:kd,meshbasic_frag:Vd,meshlambert_vert:Hd,meshlambert_frag:Gd,meshmatcap_vert:Wd,meshmatcap_frag:Xd,meshnormal_vert:qd,meshnormal_frag:Yd,meshphong_vert:Zd,meshphong_frag:Jd,meshphysical_vert:$d,meshphysical_frag:Kd,meshtoon_vert:jd,meshtoon_frag:Qd,points_vert:tp,points_frag:ep,shadow_vert:np,shadow_frag:ip,sprite_vert:sp,sprite_frag:rp},Vt={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},vn={basic:{uniforms:Ve([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:Ve([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new se(0)}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:Ve([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:Ve([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:Ve([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new se(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:Ve([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:Ve([Vt.points,Vt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:Ve([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:Ve([Vt.common,Vt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:Ve([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:Ve([Vt.sprite,Vt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distanceRGBA:{uniforms:Ve([Vt.common,Vt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distanceRGBA_vert,fragmentShader:re.distanceRGBA_frag},shadow:{uniforms:Ve([Vt.lights,Vt.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};vn.physical={uniforms:Ve([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var Ys={r:0,b:0,g:0},oi=new Ye,op=new me;function ap(i,t,e,n,s,r,o){let a=new se(0),c=r===!0?0:1,l,u,d=null,p=0,h=null;function g(w){let y=w.isScene===!0?w.background:null;return y&&y.isTexture&&(y=(w.backgroundBlurriness>0?e:t).get(y)),y}function _(w){let y=!1,M=g(w);M===null?f(a,c):M&&M.isColor&&(f(M,1),y=!0);let H=i.xr.getEnvironmentBlendMode();H==="additive"?n.buffers.color.setClear(0,0,0,1,o):H==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,y){let M=g(y);M&&(M.isCubeTexture||M.mapping===Fr)?(u===void 0&&(u=new Se(new mi(1,1,1),new Ze({name:"BackgroundCubeMaterial",uniforms:Ji(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(H,L,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),oi.copy(y.backgroundRotation),oi.x*=-1,oi.y*=-1,oi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(op.makeRotationFromEuler(oi)),u.material.toneMapped=he.getTransfer(M.colorSpace)!==_e,(d!==M||p!==M.version||h!==i.toneMapping)&&(u.material.needsUpdate=!0,d=M,p=M.version,h=i.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Se(new yn(2,2),new Ze({name:"BackgroundMaterial",uniforms:Ji(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=he.getTransfer(M.colorSpace)!==_e,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||p!==M.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,d=M,p=M.version,h=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function f(w,y){w.getRGB(Ys,Ul(i)),n.buffers.color.setClear(Ys.r,Ys.g,Ys.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(w,y=1){a.set(w),c=y,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,f(a,c)},render:_,addToRenderList:m}}function cp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(S,I,rt,j,et){let Q=!1,P=d(j,rt,I);r!==P&&(r=P,l(r.object)),Q=h(S,j,rt,et),Q&&g(S,j,rt,et),et!==null&&t.update(et,i.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,M(S,I,rt,j),et!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(et).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function d(S,I,rt){let j=rt.wireframe===!0,et=n[S.id];et===void 0&&(et={},n[S.id]=et);let Q=et[I.id];Q===void 0&&(Q={},et[I.id]=Q);let P=Q[j];return P===void 0&&(P=p(c()),Q[j]=P),P}function p(S){let I=[],rt=[],j=[];for(let et=0;et<e;et++)I[et]=0,rt[et]=0,j[et]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:rt,attributeDivisors:j,object:S,attributes:{},index:null}}function h(S,I,rt,j){let et=r.attributes,Q=I.attributes,P=0,W=rt.getAttributes();for(let B in W)if(W[B].location>=0){let it=et[B],nt=Q[B];if(nt===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(nt=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(nt=S.instanceColor)),it===void 0||it.attribute!==nt||nt&&it.data!==nt.data)return!0;P++}return r.attributesNum!==P||r.index!==j}function g(S,I,rt,j){let et={},Q=I.attributes,P=0,W=rt.getAttributes();for(let B in W)if(W[B].location>=0){let it=Q[B];it===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(it=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(it=S.instanceColor));let nt={};nt.attribute=it,it&&it.data&&(nt.data=it.data),et[B]=nt,P++}r.attributes=et,r.attributesNum=P,r.index=j}function _(){let S=r.newAttributes;for(let I=0,rt=S.length;I<rt;I++)S[I]=0}function m(S){f(S,0)}function f(S,I){let rt=r.newAttributes,j=r.enabledAttributes,et=r.attributeDivisors;rt[S]=1,j[S]===0&&(i.enableVertexAttribArray(S),j[S]=1),et[S]!==I&&(i.vertexAttribDivisor(S,I),et[S]=I)}function w(){let S=r.newAttributes,I=r.enabledAttributes;for(let rt=0,j=I.length;rt<j;rt++)I[rt]!==S[rt]&&(i.disableVertexAttribArray(rt),I[rt]=0)}function y(S,I,rt,j,et,Q,P){P===!0?i.vertexAttribIPointer(S,I,rt,et,Q):i.vertexAttribPointer(S,I,rt,j,et,Q)}function M(S,I,rt,j){_();let et=j.attributes,Q=rt.getAttributes(),P=I.defaultAttributeValues;for(let W in Q){let B=Q[W];if(B.location>=0){let q=et[W];if(q===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(q=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(q=S.instanceColor)),q!==void 0){let it=q.normalized,nt=q.itemSize,dt=t.get(q);if(dt===void 0)continue;let At=dt.buffer,ct=dt.type,vt=dt.bytesPerElement,It=ct===i.INT||ct===i.UNSIGNED_INT||q.gpuType===Xa;if(q.isInterleavedBufferAttribute){let ht=q.data,bt=ht.stride,Pt=q.offset;if(ht.isInstancedInterleavedBuffer){for(let Ct=0;Ct<B.locationSize;Ct++)f(B.location+Ct,ht.meshPerAttribute);S.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Ct=0;Ct<B.locationSize;Ct++)m(B.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,At);for(let Ct=0;Ct<B.locationSize;Ct++)y(B.location+Ct,nt/B.locationSize,ct,it,bt*vt,(Pt+nt/B.locationSize*Ct)*vt,It)}else{if(q.isInstancedBufferAttribute){for(let ht=0;ht<B.locationSize;ht++)f(B.location+ht,q.meshPerAttribute);S.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ht=0;ht<B.locationSize;ht++)m(B.location+ht);i.bindBuffer(i.ARRAY_BUFFER,At);for(let ht=0;ht<B.locationSize;ht++)y(B.location+ht,nt/B.locationSize,ct,it,nt*vt,nt/B.locationSize*ht*vt,It)}}else if(P!==void 0){let it=P[W];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(B.location,it);break;case 3:i.vertexAttrib3fv(B.location,it);break;case 4:i.vertexAttrib4fv(B.location,it);break;default:i.vertexAttrib1fv(B.location,it)}}}}w()}function H(){z();for(let S in n){let I=n[S];for(let rt in I){let j=I[rt];for(let et in j)u(j[et].object),delete j[et];delete I[rt]}delete n[S]}}function L(S){if(n[S.id]===void 0)return;let I=n[S.id];for(let rt in I){let j=I[rt];for(let et in j)u(j[et].object),delete j[et];delete I[rt]}delete n[S.id]}function A(S){for(let I in n){let rt=n[I];if(rt[S.id]===void 0)continue;let j=rt[S.id];for(let et in j)u(j[et].object),delete j[et];delete rt[S.id]}}function z(){C(),o=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:z,resetDefaultState:C,dispose:H,releaseStatesOfGeometry:L,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function lp(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,d){d!==0&&(i.drawArraysInstanced(n,l,u,d),e.update(u,n,d))}function a(l,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let h=0;for(let g=0;g<d;g++)h+=u[g];e.update(h,n,1)}function c(l,u,d,p){if(d===0)return;let h=t.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<l.length;g++)o(l[g],u[g],p[g]);else{h.multiDrawArraysInstancedWEBGL(n,l,0,u,0,p,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_]*p[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function hp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==dn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let z=A===As&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Un&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==xn&&!z)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),H=g>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:p,maxTextures:h,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:w,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:H,maxSamples:L}}function up(i){let t=this,e=null,n=0,s=!1,r=!1,o=new fn,a=new ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let h=d.length!==0||p||n!==0||s;return s=p,n=d.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=u(d,p,0)},this.setState=function(d,p,h){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,f=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let w=r?0:n,y=w*4,M=f.clippingState||null;c.value=M,M=u(g,p,y,h);for(let H=0;H!==y;++H)M[H]=e[H];f.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,p,h,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let f=h+_*4,w=p.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<f)&&(m=new Float32Array(f));for(let y=0,M=h;y!==_;++y,M+=4)o.copy(d[y]).applyMatrix4(w,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function fp(i){let t=new WeakMap;function e(o,a){return a===Ro?o.mapping=Xi:a===Io&&(o.mapping=qi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ro||a===Io)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new la(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var $i=class extends pr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Bi=4,Oc=[.125,.215,.35,.446,.526,.582],ui=20,lo=new $i,Bc=new se,ho=null,uo=0,fo=0,po=!1,ci=(1+Math.sqrt(5))/2,Ni=1/ci,zc=[new G(-ci,Ni,0),new G(ci,Ni,0),new G(-Ni,0,ci),new G(Ni,0,ci),new G(0,ci,-Ni),new G(0,ci,Ni),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],gr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ho=this._renderer.getRenderTarget(),uo=this._renderer.getActiveCubeFace(),fo=this._renderer.getActiveMipmapLevel(),po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ho,uo,fo),this._renderer.xr.enabled=po,t.scissorTest=!1,Zs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Xi||t.mapping===qi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ho=this._renderer.getRenderTarget(),uo=this._renderer.getActiveCubeFace(),fo=this._renderer.getActiveMipmapLevel(),po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:tn,minFilter:tn,generateMipmaps:!1,type:As,format:dn,colorSpace:ns,depthBuffer:!1},s=kc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dp(r)),this._blurMaterial=pp(r,t,e)}return s}_compileMaterial(t){let e=new Se(this._lodPlanes[0],t);this._renderer.compile(e,lo)}_sceneToCubeUV(t,e,n,s){let a=new He(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(Bc),u.toneMapping=$n,u.autoClear=!1;let h=new On({name:"PMREM.Background",side:Be,depthWrite:!1,depthTest:!1}),g=new Se(new mi,h),_=!1,m=t.background;m?m.isColor&&(h.color.copy(m),t.background=null,_=!0):(h.color.copy(Bc),_=!0);for(let f=0;f<6;f++){let w=f%3;w===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):w===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));let y=this._cubeSize;Zs(s,w*y,f>2?y:0,y,y),u.setRenderTarget(s),_&&u.render(g,a),u.render(t,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Xi||t.mapping===qi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vc());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Se(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Zs(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,lo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=zc[(s-r-1)%zc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Se(this._lodPlanes[s],l),p=l.uniforms,h=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*ui-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):ui;m>ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ui}`);let f=[],w=0;for(let A=0;A<ui;++A){let z=A/_,C=Math.exp(-z*z/2);f.push(C),A===0?w+=C:A<m&&(w+=2*C)}for(let A=0;A<f.length;A++)f[A]=f[A]/w;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=f,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:y}=this;p.dTheta.value=g,p.mipInt.value=y-n;let M=this._sizeLods[s],H=3*M*(s>y-Bi?s-y+Bi:0),L=4*(this._cubeSize-M);Zs(e,H,L,3*M,2*M),c.setRenderTarget(e),c.render(d,lo)}};function dp(i){let t=[],e=[],n=[],s=i,r=i-Bi+1+Oc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Bi?c=Oc[o-i+Bi-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,d=1+l,p=[u,u,d,u,d,d,u,u,d,d,u,d],h=6,g=6,_=3,m=2,f=1,w=new Float32Array(_*g*h),y=new Float32Array(m*g*h),M=new Float32Array(f*g*h);for(let L=0;L<h;L++){let A=L%3*2/3-1,z=L>2?0:-1,C=[A,z,0,A+2/3,z,0,A+2/3,z+1,0,A,z,0,A+2/3,z+1,0,A,z+1,0];w.set(C,_*g*L),y.set(p,m*g*L);let S=[L,L,L,L,L,L];M.set(S,f*g*L)}let H=new Ce;H.setAttribute("position",new nn(w,_)),H.setAttribute("uv",new nn(y,m)),H.setAttribute("faceIndex",new nn(M,f)),t.push(H),s>Bi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function kc(i,t,e){let n=new pn(i,t,e);return n.texture.mapping=Fr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zs(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function pp(i,t,e){let n=new Float32Array(ui),s=new G(0,1,0);return new Ze({name:"SphericalGaussianBlur",defines:{n:ui,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qa(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Vc(){return new Ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qa(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Hc(){return new Ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Qa(){return`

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
	`}function mp(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ro||c===Io,u=c===Xi||c===qi;if(l||u){let d=t.get(a),p=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new gr(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let h=a.image;return l&&h&&h.height>0||u&&h&&s(h)?(e===null&&(e=new gr(i)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function gp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&fs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function _p(i,t,e,n){let s={},r=new WeakMap;function o(d){let p=d.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);for(let g in p.morphAttributes){let _=p.morphAttributes[g];for(let m=0,f=_.length;m<f;m++)t.remove(_[m])}p.removeEventListener("dispose",o),delete s[p.id];let h=r.get(p);h&&(t.remove(h),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(d,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function c(d){let p=d.attributes;for(let g in p)t.update(p[g],i.ARRAY_BUFFER);let h=d.morphAttributes;for(let g in h){let _=h[g];for(let m=0,f=_.length;m<f;m++)t.update(_[m],i.ARRAY_BUFFER)}}function l(d){let p=[],h=d.index,g=d.attributes.position,_=0;if(h!==null){let w=h.array;_=h.version;for(let y=0,M=w.length;y<M;y+=3){let H=w[y+0],L=w[y+1],A=w[y+2];p.push(H,L,L,A,A,H)}}else if(g!==void 0){let w=g.array;_=g.version;for(let y=0,M=w.length/3-1;y<M;y+=3){let H=y+0,L=y+1,A=y+2;p.push(H,L,L,A,A,H)}}else return;let m=new(Ll(p)?dr:fr)(p,1);m.version=_;let f=r.get(d);f&&t.remove(f),r.set(d,m)}function u(d){let p=r.get(d);if(p){let h=d.index;h!==null&&p.version<h.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function vp(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,h){i.drawElements(n,h,r,p*o),e.update(h,n,1)}function l(p,h,g){g!==0&&(i.drawElementsInstanced(n,h,r,p*o,g),e.update(h,n,g))}function u(p,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,p,0,g);let m=0;for(let f=0;f<g;f++)m+=h[f];e.update(m,n,1)}function d(p,h,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<p.length;f++)l(p[f]/o,h[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,h,0,r,p,0,_,0,g);let f=0;for(let w=0;w<g;w++)f+=h[w]*_[w];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function xp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function yp(i,t,e){let n=new WeakMap,s=new Ee;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,p=n.get(a);if(p===void 0||p.count!==d){let C=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",C)};p!==void 0&&p.texture.dispose();let h=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],y=0;h===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let M=a.attributes.position.count*y,H=1;M>t.maxTextureSize&&(H=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let L=new Float32Array(M*H*4*d),A=new hr(L,M,H,d);A.type=xn,A.needsUpdate=!0;let z=y*4;for(let S=0;S<d;S++){let I=m[S],rt=f[S],j=w[S],et=M*H*4*S;for(let Q=0;Q<I.count;Q++){let P=Q*z;h===!0&&(s.fromBufferAttribute(I,Q),L[et+P+0]=s.x,L[et+P+1]=s.y,L[et+P+2]=s.z,L[et+P+3]=0),g===!0&&(s.fromBufferAttribute(rt,Q),L[et+P+4]=s.x,L[et+P+5]=s.y,L[et+P+6]=s.z,L[et+P+7]=0),_===!0&&(s.fromBufferAttribute(j,Q),L[et+P+8]=s.x,L[et+P+9]=s.y,L[et+P+10]=s.z,L[et+P+11]=j.itemSize===4?s.w:1)}}p={count:d,texture:A,size:new Rt(M,H)},n.set(a,p),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let h=0;for(let _=0;_<l.length;_++)h+=l[_];let g=a.morphTargetsRelative?1:1-h;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Mp(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,d=t.get(c,u);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Ki=class extends qe{constructor(t,e,n,s,r,o,a,c,l,u=Vi){if(u!==Vi&&u!==Zi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Vi&&(n=Nn),n===void 0&&u===Zi&&(n=Yi),super(null,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:en,this.minFilter=c!==void 0?c:en,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Fl=new qe,Gc=new Ki(1,1),Ol=new hr,Bl=new aa,zl=new mr,Wc=[],Xc=[],qc=new Float32Array(16),Yc=new Float32Array(9),Zc=new Float32Array(4);function is(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Wc[s];if(r===void 0&&(r=new Float32Array(s),Wc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Re(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ie(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Br(i,t){let e=Xc[t];e===void 0&&(e=new Int32Array(t),Xc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Sp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function bp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2fv(this.addr,t),Ie(e,t)}}function Tp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;i.uniform3fv(this.addr,t),Ie(e,t)}}function Ep(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4fv(this.addr,t),Ie(e,t)}}function wp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Re(e,n))return;Zc.set(n),i.uniformMatrix2fv(this.addr,!1,Zc),Ie(e,n)}}function Ap(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Re(e,n))return;Yc.set(n),i.uniformMatrix3fv(this.addr,!1,Yc),Ie(e,n)}}function Cp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Re(e,n))return;qc.set(n),i.uniformMatrix4fv(this.addr,!1,qc),Ie(e,n)}}function Rp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ip(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2iv(this.addr,t),Ie(e,t)}}function Pp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3iv(this.addr,t),Ie(e,t)}}function Lp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4iv(this.addr,t),Ie(e,t)}}function Dp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Up(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2uiv(this.addr,t),Ie(e,t)}}function Np(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3uiv(this.addr,t),Ie(e,t)}}function Fp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4uiv(this.addr,t),Ie(e,t)}}function Op(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Gc.compareFunction=Pl,r=Gc):r=Fl,e.setTexture2D(t||r,s)}function Bp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Bl,s)}function zp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||zl,s)}function kp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ol,s)}function Vp(i){switch(i){case 5126:return Sp;case 35664:return bp;case 35665:return Tp;case 35666:return Ep;case 35674:return wp;case 35675:return Ap;case 35676:return Cp;case 5124:case 35670:return Rp;case 35667:case 35671:return Ip;case 35668:case 35672:return Pp;case 35669:case 35673:return Lp;case 5125:return Dp;case 36294:return Up;case 36295:return Np;case 36296:return Fp;case 35678:case 36198:case 36298:case 36306:case 35682:return Op;case 35679:case 36299:case 36307:return Bp;case 35680:case 36300:case 36308:case 36293:return zp;case 36289:case 36303:case 36311:case 36292:return kp}}function Hp(i,t){i.uniform1fv(this.addr,t)}function Gp(i,t){let e=is(t,this.size,2);i.uniform2fv(this.addr,e)}function Wp(i,t){let e=is(t,this.size,3);i.uniform3fv(this.addr,e)}function Xp(i,t){let e=is(t,this.size,4);i.uniform4fv(this.addr,e)}function qp(i,t){let e=is(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Yp(i,t){let e=is(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Zp(i,t){let e=is(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Jp(i,t){i.uniform1iv(this.addr,t)}function $p(i,t){i.uniform2iv(this.addr,t)}function Kp(i,t){i.uniform3iv(this.addr,t)}function jp(i,t){i.uniform4iv(this.addr,t)}function Qp(i,t){i.uniform1uiv(this.addr,t)}function tm(i,t){i.uniform2uiv(this.addr,t)}function em(i,t){i.uniform3uiv(this.addr,t)}function nm(i,t){i.uniform4uiv(this.addr,t)}function im(i,t,e){let n=this.cache,s=t.length,r=Br(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Fl,r[o])}function sm(i,t,e){let n=this.cache,s=t.length,r=Br(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Bl,r[o])}function rm(i,t,e){let n=this.cache,s=t.length,r=Br(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||zl,r[o])}function om(i,t,e){let n=this.cache,s=t.length,r=Br(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ol,r[o])}function am(i){switch(i){case 5126:return Hp;case 35664:return Gp;case 35665:return Wp;case 35666:return Xp;case 35674:return qp;case 35675:return Yp;case 35676:return Zp;case 5124:case 35670:return Jp;case 35667:case 35671:return $p;case 35668:case 35672:return Kp;case 35669:case 35673:return jp;case 5125:return Qp;case 36294:return tm;case 36295:return em;case 36296:return nm;case 35678:case 36198:case 36298:case 36306:case 35682:return im;case 35679:case 36299:case 36307:return sm;case 35680:case 36300:case 36308:case 36293:return rm;case 36289:case 36303:case 36311:case 36292:return om}}var ha=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Vp(e.type)}},ua=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=am(e.type)}},fa=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},mo=/(\w+)(\])?(\[|\.)?/g;function Jc(i,t){i.seq.push(t),i.map[t.id]=t}function cm(i,t,e){let n=i.name,s=n.length;for(mo.lastIndex=0;;){let r=mo.exec(n),o=mo.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Jc(e,l===void 0?new ha(a,i,t):new ua(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new fa(a),Jc(e,d)),e=d}}}var Gi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);cm(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function $c(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var lm=37297,hm=0;function um(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Kc=new ie;function fm(i){he._getMatrix(Kc,he.workingColorSpace,i);let t=`mat3( ${Kc.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(i)){case Or:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function jc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+um(i.getShaderSource(t),o)}else return s}function dm(i,t){let e=fm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function pm(i,t){let e;switch(t){case bh:e="Linear";break;case Th:e="Reinhard";break;case Eh:e="Cineon";break;case wh:e="ACESFilmic";break;case Ch:e="AgX";break;case Rh:e="Neutral";break;case Ah:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Js=new G;function mm(){he.getLuminanceCoefficients(Js);let i=Js.x.toFixed(4),t=Js.y.toFixed(4),e=Js.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ds).join(`
`)}function _m(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ds(i){return i!==""}function Qc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function tl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xm=/^[ \t]*#include +<([\w\d./]+)>/gm;function da(i){return i.replace(xm,Mm)}var ym=new Map;function Mm(i,t){let e=re[t];if(e===void 0){let n=ym.get(t);if(n!==void 0)e=re[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return da(e)}var Sm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function el(i){return i.replace(Sm,bm)}function bm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Tm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_l?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Wa?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Cn&&(t="SHADOWMAP_TYPE_VSM"),t}function Em(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Xi:case qi:t="ENVMAP_TYPE_CUBE";break;case Fr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function wm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case qi:t="ENVMAP_MODE_REFRACTION";break}return t}function Am(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case vl:t="ENVMAP_BLENDING_MULTIPLY";break;case Mh:t="ENVMAP_BLENDING_MIX";break;case Sh:t="ENVMAP_BLENDING_ADD";break}return t}function Cm(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Rm(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Tm(e),l=Em(e),u=wm(e),d=Am(e),p=Cm(e),h=gm(e),g=_m(r),_=s.createProgram(),m,f,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ds).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ds).join(`
`),f.length>0&&(f+=`
`)):(m=[nl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ds).join(`
`),f=[nl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$n?"#define TONE_MAPPING":"",e.toneMapping!==$n?re.tonemapping_pars_fragment:"",e.toneMapping!==$n?pm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,dm("linearToOutputTexel",e.outputColorSpace),mm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ds).join(`
`)),o=da(o),o=Qc(o,e),o=tl(o,e),a=da(a),a=Qc(a,e),a=tl(a,e),o=el(o),a=el(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===mc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=w+m+o,M=w+f+a,H=$c(s,s.VERTEX_SHADER,y),L=$c(s,s.FRAGMENT_SHADER,M);s.attachShader(_,H),s.attachShader(_,L),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(I){if(i.debug.checkShaderErrors){let rt=s.getProgramInfoLog(_).trim(),j=s.getShaderInfoLog(H).trim(),et=s.getShaderInfoLog(L).trim(),Q=!0,P=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,H,L);else{let W=jc(s,H,"vertex"),B=jc(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+rt+`
`+W+`
`+B)}else rt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",rt):(j===""||et==="")&&(P=!1);P&&(I.diagnostics={runnable:Q,programLog:rt,vertexShader:{log:j,prefix:m},fragmentShader:{log:et,prefix:f}})}s.deleteShader(H),s.deleteShader(L),z=new Gi(s,_),C=vm(s,_)}let z;this.getUniforms=function(){return z===void 0&&A(this),z};let C;this.getAttributes=function(){return C===void 0&&A(this),C};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,lm)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=H,this.fragmentShader=L,this}var Im=0,pa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ma(t),e.set(t,n)),n}},ma=class{constructor(t){this.id=Im++,this.code=t,this.usedTimes=0}};function Pm(i,t,e,n,s,r,o){let a=new Ms,c=new pa,l=new Set,u=[],d=s.logarithmicDepthBuffer,p=s.vertexTextures,h=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(C){return l.add(C),C===0?"uv":`uv${C}`}function m(C,S,I,rt,j){let et=rt.fog,Q=j.geometry,P=C.isMeshStandardMaterial?rt.environment:null,W=(C.isMeshStandardMaterial?e:t).get(C.envMap||P),B=W&&W.mapping===Fr?W.image.height:null,q=g[C.type];C.precision!==null&&(h=s.getMaxPrecision(C.precision),h!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",h,"instead."));let it=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,nt=it!==void 0?it.length:0,dt=0;Q.morphAttributes.position!==void 0&&(dt=1),Q.morphAttributes.normal!==void 0&&(dt=2),Q.morphAttributes.color!==void 0&&(dt=3);let At,ct,vt,It;if(q){let ee=vn[q];At=ee.vertexShader,ct=ee.fragmentShader}else At=C.vertexShader,ct=C.fragmentShader,c.update(C),vt=c.getVertexShaderID(C),It=c.getFragmentShaderID(C);let ht=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),Pt=j.isInstancedMesh===!0,Ct=j.isBatchedMesh===!0,V=!!C.map,F=!!C.matcap,$=!!W,b=!!C.aoMap,T=!!C.lightMap,R=!!C.bumpMap,U=!!C.normalMap,D=!!C.displacementMap,Y=!!C.emissiveMap,J=!!C.metalnessMap,x=!!C.roughnessMap,v=C.anisotropy>0,N=C.clearcoat>0,tt=C.dispersion>0,lt=C.iridescence>0,mt=C.sheen>0,wt=C.transmission>0,ut=v&&!!C.anisotropyMap,St=N&&!!C.clearcoatMap,Xt=N&&!!C.clearcoatNormalMap,Mt=N&&!!C.clearcoatRoughnessMap,Ft=lt&&!!C.iridescenceMap,Wt=lt&&!!C.iridescenceThicknessMap,Kt=mt&&!!C.sheenColorMap,Gt=mt&&!!C.sheenRoughnessMap,oe=!!C.specularMap,jt=!!C.specularColorMap,ce=!!C.specularIntensityMap,X=wt&&!!C.transmissionMap,Ot=wt&&!!C.thicknessMap,pt=!!C.gradientMap,yt=!!C.alphaMap,Bt=C.alphaTest>0,zt=!!C.alphaHash,Qt=!!C.extensions,fe=$n;C.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(fe=i.toneMapping);let Te={shaderID:q,shaderType:C.type,shaderName:C.name,vertexShader:At,fragmentShader:ct,defines:C.defines,customVertexShaderID:vt,customFragmentShaderID:It,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:h,batching:Ct,batchingColor:Ct&&j._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&j.instanceColor!==null,instancingMorph:Pt&&j.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:ns,alphaToCoverage:!!C.alphaToCoverage,map:V,matcap:F,envMap:$,envMapMode:$&&W.mapping,envMapCubeUVHeight:B,aoMap:b,lightMap:T,bumpMap:R,normalMap:U,displacementMap:p&&D,emissiveMap:Y,normalMapObjectSpace:U&&C.normalMapType===Dh,normalMapTangentSpace:U&&C.normalMapType===Il,metalnessMap:J,roughnessMap:x,anisotropy:v,anisotropyMap:ut,clearcoat:N,clearcoatMap:St,clearcoatNormalMap:Xt,clearcoatRoughnessMap:Mt,dispersion:tt,iridescence:lt,iridescenceMap:Ft,iridescenceThicknessMap:Wt,sheen:mt,sheenColorMap:Kt,sheenRoughnessMap:Gt,specularMap:oe,specularColorMap:jt,specularIntensityMap:ce,transmission:wt,transmissionMap:X,thicknessMap:Ot,gradientMap:pt,opaque:C.transparent===!1&&C.blending===ki&&C.alphaToCoverage===!1,alphaMap:yt,alphaTest:Bt,alphaHash:zt,combine:C.combine,mapUv:V&&_(C.map.channel),aoMapUv:b&&_(C.aoMap.channel),lightMapUv:T&&_(C.lightMap.channel),bumpMapUv:R&&_(C.bumpMap.channel),normalMapUv:U&&_(C.normalMap.channel),displacementMapUv:D&&_(C.displacementMap.channel),emissiveMapUv:Y&&_(C.emissiveMap.channel),metalnessMapUv:J&&_(C.metalnessMap.channel),roughnessMapUv:x&&_(C.roughnessMap.channel),anisotropyMapUv:ut&&_(C.anisotropyMap.channel),clearcoatMapUv:St&&_(C.clearcoatMap.channel),clearcoatNormalMapUv:Xt&&_(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&_(C.clearcoatRoughnessMap.channel),iridescenceMapUv:Ft&&_(C.iridescenceMap.channel),iridescenceThicknessMapUv:Wt&&_(C.iridescenceThicknessMap.channel),sheenColorMapUv:Kt&&_(C.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&_(C.sheenRoughnessMap.channel),specularMapUv:oe&&_(C.specularMap.channel),specularColorMapUv:jt&&_(C.specularColorMap.channel),specularIntensityMapUv:ce&&_(C.specularIntensityMap.channel),transmissionMapUv:X&&_(C.transmissionMap.channel),thicknessMapUv:Ot&&_(C.thicknessMap.channel),alphaMapUv:yt&&_(C.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(U||v),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!Q.attributes.uv&&(V||yt),fog:!!et,useFog:C.fog===!0,fogExp2:!!et&&et.isFogExp2,flatShading:C.flatShading===!0,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:bt,skinning:j.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:dt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:C.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:fe,decodeVideoTexture:V&&C.map.isVideoTexture===!0&&he.getTransfer(C.map.colorSpace)===_e,decodeVideoTextureEmissive:Y&&C.emissiveMap.isVideoTexture===!0&&he.getTransfer(C.emissiveMap.colorSpace)===_e,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===Rn,flipSided:C.side===Be,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:Qt&&C.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&C.extensions.multiDraw===!0||Ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te}function f(C){let S=[];if(C.shaderID?S.push(C.shaderID):(S.push(C.customVertexShaderID),S.push(C.customFragmentShaderID)),C.defines!==void 0)for(let I in C.defines)S.push(I),S.push(C.defines[I]);return C.isRawShaderMaterial===!1&&(w(S,C),y(S,C),S.push(i.outputColorSpace)),S.push(C.customProgramCacheKey),S.join()}function w(C,S){C.push(S.precision),C.push(S.outputColorSpace),C.push(S.envMapMode),C.push(S.envMapCubeUVHeight),C.push(S.mapUv),C.push(S.alphaMapUv),C.push(S.lightMapUv),C.push(S.aoMapUv),C.push(S.bumpMapUv),C.push(S.normalMapUv),C.push(S.displacementMapUv),C.push(S.emissiveMapUv),C.push(S.metalnessMapUv),C.push(S.roughnessMapUv),C.push(S.anisotropyMapUv),C.push(S.clearcoatMapUv),C.push(S.clearcoatNormalMapUv),C.push(S.clearcoatRoughnessMapUv),C.push(S.iridescenceMapUv),C.push(S.iridescenceThicknessMapUv),C.push(S.sheenColorMapUv),C.push(S.sheenRoughnessMapUv),C.push(S.specularMapUv),C.push(S.specularColorMapUv),C.push(S.specularIntensityMapUv),C.push(S.transmissionMapUv),C.push(S.thicknessMapUv),C.push(S.combine),C.push(S.fogExp2),C.push(S.sizeAttenuation),C.push(S.morphTargetsCount),C.push(S.morphAttributeCount),C.push(S.numDirLights),C.push(S.numPointLights),C.push(S.numSpotLights),C.push(S.numSpotLightMaps),C.push(S.numHemiLights),C.push(S.numRectAreaLights),C.push(S.numDirLightShadows),C.push(S.numPointLightShadows),C.push(S.numSpotLightShadows),C.push(S.numSpotLightShadowsWithMaps),C.push(S.numLightProbes),C.push(S.shadowMapType),C.push(S.toneMapping),C.push(S.numClippingPlanes),C.push(S.numClipIntersection),C.push(S.depthPacking)}function y(C,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),C.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),C.push(a.mask)}function M(C){let S=g[C.type],I;if(S){let rt=vn[S];I=yu.clone(rt.uniforms)}else I=C.uniforms;return I}function H(C,S){let I;for(let rt=0,j=u.length;rt<j;rt++){let et=u[rt];if(et.cacheKey===S){I=et,++I.usedTimes;break}}return I===void 0&&(I=new Rm(i,S,C,r),u.push(I)),I}function L(C){if(--C.usedTimes===0){let S=u.indexOf(C);u[S]=u[u.length-1],u.pop(),C.destroy()}}function A(C){c.remove(C)}function z(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:M,acquireProgram:H,releaseProgram:L,releaseShaderCache:A,programs:u,dispose:z}}function Lm(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Dm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function il(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function sl(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,p,h,g,_,m){let f=i[t];return f===void 0?(f={id:d.id,object:d,geometry:p,material:h,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},i[t]=f):(f.id=d.id,f.object=d,f.geometry=p,f.material=h,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=_,f.group=m),t++,f}function a(d,p,h,g,_,m){let f=o(d,p,h,g,_,m);h.transmission>0?n.push(f):h.transparent===!0?s.push(f):e.push(f)}function c(d,p,h,g,_,m){let f=o(d,p,h,g,_,m);h.transmission>0?n.unshift(f):h.transparent===!0?s.unshift(f):e.unshift(f)}function l(d,p){e.length>1&&e.sort(d||Dm),n.length>1&&n.sort(p||il),s.length>1&&s.sort(p||il)}function u(){for(let d=t,p=i.length;d<p;d++){let h=i[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function Um(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new sl,i.set(n,[o])):s>=r.length?(o=new sl,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Nm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new se};break;case"SpotLight":e={position:new G,direction:new G,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function Fm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Om=0;function Bm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function zm(i){let t=new Nm,e=Fm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new G);let s=new G,r=new me,o=new me;function a(l){let u=0,d=0,p=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let h=0,g=0,_=0,m=0,f=0,w=0,y=0,M=0,H=0,L=0,A=0;l.sort(Bm);for(let C=0,S=l.length;C<S;C++){let I=l[C],rt=I.color,j=I.intensity,et=I.distance,Q=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=rt.r*j,d+=rt.g*j,p+=rt.b*j;else if(I.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(I.sh.coefficients[P],j);A++}else if(I.isDirectionalLight){let P=t.get(I);if(P.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,B=e.get(I);B.shadowIntensity=W.intensity,B.shadowBias=W.bias,B.shadowNormalBias=W.normalBias,B.shadowRadius=W.radius,B.shadowMapSize=W.mapSize,n.directionalShadow[h]=B,n.directionalShadowMap[h]=Q,n.directionalShadowMatrix[h]=I.shadow.matrix,w++}n.directional[h]=P,h++}else if(I.isSpotLight){let P=t.get(I);P.position.setFromMatrixPosition(I.matrixWorld),P.color.copy(rt).multiplyScalar(j),P.distance=et,P.coneCos=Math.cos(I.angle),P.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),P.decay=I.decay,n.spot[_]=P;let W=I.shadow;if(I.map&&(n.spotLightMap[H]=I.map,H++,W.updateMatrices(I),I.castShadow&&L++),n.spotLightMatrix[_]=W.matrix,I.castShadow){let B=e.get(I);B.shadowIntensity=W.intensity,B.shadowBias=W.bias,B.shadowNormalBias=W.normalBias,B.shadowRadius=W.radius,B.shadowMapSize=W.mapSize,n.spotShadow[_]=B,n.spotShadowMap[_]=Q,M++}_++}else if(I.isRectAreaLight){let P=t.get(I);P.color.copy(rt).multiplyScalar(j),P.halfWidth.set(I.width*.5,0,0),P.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=P,m++}else if(I.isPointLight){let P=t.get(I);if(P.color.copy(I.color).multiplyScalar(I.intensity),P.distance=I.distance,P.decay=I.decay,I.castShadow){let W=I.shadow,B=e.get(I);B.shadowIntensity=W.intensity,B.shadowBias=W.bias,B.shadowNormalBias=W.normalBias,B.shadowRadius=W.radius,B.shadowMapSize=W.mapSize,B.shadowCameraNear=W.camera.near,B.shadowCameraFar=W.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=Q,n.pointShadowMatrix[g]=I.shadow.matrix,y++}n.point[g]=P,g++}else if(I.isHemisphereLight){let P=t.get(I);P.skyColor.copy(I.color).multiplyScalar(j),P.groundColor.copy(I.groundColor).multiplyScalar(j),n.hemi[f]=P,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Vt.LTC_FLOAT_1,n.rectAreaLTC2=Vt.LTC_FLOAT_2):(n.rectAreaLTC1=Vt.LTC_HALF_1,n.rectAreaLTC2=Vt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=p;let z=n.hash;(z.directionalLength!==h||z.pointLength!==g||z.spotLength!==_||z.rectAreaLength!==m||z.hemiLength!==f||z.numDirectionalShadows!==w||z.numPointShadows!==y||z.numSpotShadows!==M||z.numSpotMaps!==H||z.numLightProbes!==A)&&(n.directional.length=h,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=M+H-L,n.spotLightMap.length=H,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=A,z.directionalLength=h,z.pointLength=g,z.spotLength=_,z.rectAreaLength=m,z.hemiLength=f,z.numDirectionalShadows=w,z.numPointShadows=y,z.numSpotShadows=M,z.numSpotMaps=H,z.numLightProbes=A,n.version=Om++)}function c(l,u){let d=0,p=0,h=0,g=0,_=0,m=u.matrixWorldInverse;for(let f=0,w=l.length;f<w;f++){let y=l[f];if(y.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(y.isSpotLight){let M=n.spot[h];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),h++}else if(y.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let M=n.point[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),p++}else if(y.isHemisphereLight){let M=n.hemi[_];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function rl(i){let t=new zm(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function km(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new rl(i),t.set(s,[a])):r>=o.length?(a=new rl(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var ga=class extends pi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ph,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},_a=class extends pi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Vm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hm=`uniform sampler2D shadow_pass;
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
}`;function Gm(i,t,e){let n=new Ss,s=new Rt,r=new Rt,o=new Ee,a=new ga({depthPacking:Lh}),c=new _a,l={},u=e.maxTextureSize,d={[jn]:Be,[Be]:jn,[Rn]:Rn},p=new Ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:Vm,fragmentShader:Hm}),h=p.clone();h.defines.HORIZONTAL_PASS=1;let g=new Ce;g.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Se(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_l;let f=this.type;this.render=function(L,A,z){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||L.length===0)return;let C=i.getRenderTarget(),S=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),rt=i.state;rt.setBlending(Jn),rt.buffers.color.setClear(1,1,1,1),rt.buffers.depth.setTest(!0),rt.setScissorTest(!1);let j=f!==Cn&&this.type===Cn,et=f===Cn&&this.type!==Cn;for(let Q=0,P=L.length;Q<P;Q++){let W=L[Q],B=W.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let q=B.getFrameExtents();if(s.multiply(q),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/q.x),s.x=r.x*q.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/q.y),s.y=r.y*q.y,B.mapSize.y=r.y)),B.map===null||j===!0||et===!0){let nt=this.type!==Cn?{minFilter:en,magFilter:en}:{};B.map!==null&&B.map.dispose(),B.map=new pn(s.x,s.y,nt),B.map.texture.name=W.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let it=B.getViewportCount();for(let nt=0;nt<it;nt++){let dt=B.getViewport(nt);o.set(r.x*dt.x,r.y*dt.y,r.x*dt.z,r.y*dt.w),rt.viewport(o),B.updateMatrices(W,nt),n=B.getFrustum(),M(A,z,B.camera,W,this.type)}B.isPointLightShadow!==!0&&this.type===Cn&&w(B,z),B.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(C,S,I)};function w(L,A){let z=t.update(_);p.defines.VSM_SAMPLES!==L.blurSamples&&(p.defines.VSM_SAMPLES=L.blurSamples,h.defines.VSM_SAMPLES=L.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new pn(s.x,s.y)),p.uniforms.shadow_pass.value=L.map.texture,p.uniforms.resolution.value=L.mapSize,p.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(A,null,z,p,_,null),h.uniforms.shadow_pass.value=L.mapPass.texture,h.uniforms.resolution.value=L.mapSize,h.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(A,null,z,h,_,null)}function y(L,A,z,C){let S=null,I=z.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(I!==void 0)S=I;else if(S=z.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let rt=S.uuid,j=A.uuid,et=l[rt];et===void 0&&(et={},l[rt]=et);let Q=et[j];Q===void 0&&(Q=S.clone(),et[j]=Q,A.addEventListener("dispose",H)),S=Q}if(S.visible=A.visible,S.wireframe=A.wireframe,C===Cn?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:d[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,z.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let rt=i.properties.get(S);rt.light=z}return S}function M(L,A,z,C,S){if(L.visible===!1)return;if(L.layers.test(A.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&S===Cn)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,L.matrixWorld);let j=t.update(L),et=L.material;if(Array.isArray(et)){let Q=j.groups;for(let P=0,W=Q.length;P<W;P++){let B=Q[P],q=et[B.materialIndex];if(q&&q.visible){let it=y(L,q,C,S);L.onBeforeShadow(i,L,A,z,j,it,B),i.renderBufferDirect(z,null,j,it,L,B),L.onAfterShadow(i,L,A,z,j,it,B)}}}else if(et.visible){let Q=y(L,et,C,S);L.onBeforeShadow(i,L,A,z,j,Q,null),i.renderBufferDirect(z,null,j,Q,L,null),L.onAfterShadow(i,L,A,z,j,Q,null)}}let rt=L.children;for(let j=0,et=rt.length;j<et;j++)M(rt[j],A,z,C,S)}function H(L){L.target.removeEventListener("dispose",H);for(let z in l){let C=l[z],S=L.target.uuid;S in C&&(C[S].dispose(),delete C[S])}}}var Wm={[So]:bo,[To]:Ao,[Eo]:Co,[Wi]:wo,[bo]:So,[Ao]:To,[Co]:Eo,[wo]:Wi};function Xm(i,t){function e(){let X=!1,Ot=new Ee,pt=null,yt=new Ee(0,0,0,0);return{setMask:function(Bt){pt!==Bt&&!X&&(i.colorMask(Bt,Bt,Bt,Bt),pt=Bt)},setLocked:function(Bt){X=Bt},setClear:function(Bt,zt,Qt,fe,Te){Te===!0&&(Bt*=fe,zt*=fe,Qt*=fe),Ot.set(Bt,zt,Qt,fe),yt.equals(Ot)===!1&&(i.clearColor(Bt,zt,Qt,fe),yt.copy(Ot))},reset:function(){X=!1,pt=null,yt.set(-1,0,0,0)}}}function n(){let X=!1,Ot=!1,pt=null,yt=null,Bt=null;return{setReversed:function(zt){if(Ot!==zt){let Qt=t.get("EXT_clip_control");Ot?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT);let fe=Bt;Bt=null,this.setClear(fe)}Ot=zt},getReversed:function(){return Ot},setTest:function(zt){zt?ht(i.DEPTH_TEST):bt(i.DEPTH_TEST)},setMask:function(zt){pt!==zt&&!X&&(i.depthMask(zt),pt=zt)},setFunc:function(zt){if(Ot&&(zt=Wm[zt]),yt!==zt){switch(zt){case So:i.depthFunc(i.NEVER);break;case bo:i.depthFunc(i.ALWAYS);break;case To:i.depthFunc(i.LESS);break;case Wi:i.depthFunc(i.LEQUAL);break;case Eo:i.depthFunc(i.EQUAL);break;case wo:i.depthFunc(i.GEQUAL);break;case Ao:i.depthFunc(i.GREATER);break;case Co:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=zt}},setLocked:function(zt){X=zt},setClear:function(zt){Bt!==zt&&(Ot&&(zt=1-zt),i.clearDepth(zt),Bt=zt)},reset:function(){X=!1,pt=null,yt=null,Bt=null,Ot=!1}}}function s(){let X=!1,Ot=null,pt=null,yt=null,Bt=null,zt=null,Qt=null,fe=null,Te=null;return{setTest:function(ee){X||(ee?ht(i.STENCIL_TEST):bt(i.STENCIL_TEST))},setMask:function(ee){Ot!==ee&&!X&&(i.stencilMask(ee),Ot=ee)},setFunc:function(ee,Ue,_t){(pt!==ee||yt!==Ue||Bt!==_t)&&(i.stencilFunc(ee,Ue,_t),pt=ee,yt=Ue,Bt=_t)},setOp:function(ee,Ue,_t){(zt!==ee||Qt!==Ue||fe!==_t)&&(i.stencilOp(ee,Ue,_t),zt=ee,Qt=Ue,fe=_t)},setLocked:function(ee){X=ee},setClear:function(ee){Te!==ee&&(i.clearStencil(ee),Te=ee)},reset:function(){X=!1,Ot=null,pt=null,yt=null,Bt=null,zt=null,Qt=null,fe=null,Te=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},d={},p=new WeakMap,h=[],g=null,_=!1,m=null,f=null,w=null,y=null,M=null,H=null,L=null,A=new se(0,0,0),z=0,C=!1,S=null,I=null,rt=null,j=null,et=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,W=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(B)[1]),P=W>=1):B.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),P=W>=2);let q=null,it={},nt=i.getParameter(i.SCISSOR_BOX),dt=i.getParameter(i.VIEWPORT),At=new Ee().fromArray(nt),ct=new Ee().fromArray(dt);function vt(X,Ot,pt,yt){let Bt=new Uint8Array(4),zt=i.createTexture();i.bindTexture(X,zt),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qt=0;Qt<pt;Qt++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(Ot,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,Bt):i.texImage2D(Ot+Qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Bt);return zt}let It={};It[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),It[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),It[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(i.DEPTH_TEST),o.setFunc(Wi),R(!1),U(oc),ht(i.CULL_FACE),b(Jn);function ht(X){u[X]!==!0&&(i.enable(X),u[X]=!0)}function bt(X){u[X]!==!1&&(i.disable(X),u[X]=!1)}function Pt(X,Ot){return d[X]!==Ot?(i.bindFramebuffer(X,Ot),d[X]=Ot,X===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Ot),X===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Ot),!0):!1}function Ct(X,Ot){let pt=h,yt=!1;if(X){pt=p.get(Ot),pt===void 0&&(pt=[],p.set(Ot,pt));let Bt=X.textures;if(pt.length!==Bt.length||pt[0]!==i.COLOR_ATTACHMENT0){for(let zt=0,Qt=Bt.length;zt<Qt;zt++)pt[zt]=i.COLOR_ATTACHMENT0+zt;pt.length=Bt.length,yt=!0}}else pt[0]!==i.BACK&&(pt[0]=i.BACK,yt=!0);yt&&i.drawBuffers(pt)}function V(X){return g!==X?(i.useProgram(X),g=X,!0):!1}let F={[li]:i.FUNC_ADD,[sh]:i.FUNC_SUBTRACT,[rh]:i.FUNC_REVERSE_SUBTRACT};F[oh]=i.MIN,F[ah]=i.MAX;let $={[ch]:i.ZERO,[lh]:i.ONE,[hh]:i.SRC_COLOR,[yo]:i.SRC_ALPHA,[gh]:i.SRC_ALPHA_SATURATE,[ph]:i.DST_COLOR,[fh]:i.DST_ALPHA,[uh]:i.ONE_MINUS_SRC_COLOR,[Mo]:i.ONE_MINUS_SRC_ALPHA,[mh]:i.ONE_MINUS_DST_COLOR,[dh]:i.ONE_MINUS_DST_ALPHA,[_h]:i.CONSTANT_COLOR,[vh]:i.ONE_MINUS_CONSTANT_COLOR,[xh]:i.CONSTANT_ALPHA,[yh]:i.ONE_MINUS_CONSTANT_ALPHA};function b(X,Ot,pt,yt,Bt,zt,Qt,fe,Te,ee){if(X===Jn){_===!0&&(bt(i.BLEND),_=!1);return}if(_===!1&&(ht(i.BLEND),_=!0),X!==ih){if(X!==m||ee!==C){if((f!==li||M!==li)&&(i.blendEquation(i.FUNC_ADD),f=li,M=li),ee)switch(X){case ki:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ac:i.blendFunc(i.ONE,i.ONE);break;case cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ac:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}w=null,y=null,H=null,L=null,A.set(0,0,0),z=0,m=X,C=ee}return}Bt=Bt||Ot,zt=zt||pt,Qt=Qt||yt,(Ot!==f||Bt!==M)&&(i.blendEquationSeparate(F[Ot],F[Bt]),f=Ot,M=Bt),(pt!==w||yt!==y||zt!==H||Qt!==L)&&(i.blendFuncSeparate($[pt],$[yt],$[zt],$[Qt]),w=pt,y=yt,H=zt,L=Qt),(fe.equals(A)===!1||Te!==z)&&(i.blendColor(fe.r,fe.g,fe.b,Te),A.copy(fe),z=Te),m=X,C=!1}function T(X,Ot){X.side===Rn?bt(i.CULL_FACE):ht(i.CULL_FACE);let pt=X.side===Be;Ot&&(pt=!pt),R(pt),X.blending===ki&&X.transparent===!1?b(Jn):b(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let yt=X.stencilWrite;a.setTest(yt),yt&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Y(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function R(X){S!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),S=X)}function U(X){X!==eh?(ht(i.CULL_FACE),X!==I&&(X===oc?i.cullFace(i.BACK):X===nh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):bt(i.CULL_FACE),I=X}function D(X){X!==rt&&(P&&i.lineWidth(X),rt=X)}function Y(X,Ot,pt){X?(ht(i.POLYGON_OFFSET_FILL),(j!==Ot||et!==pt)&&(i.polygonOffset(Ot,pt),j=Ot,et=pt)):bt(i.POLYGON_OFFSET_FILL)}function J(X){X?ht(i.SCISSOR_TEST):bt(i.SCISSOR_TEST)}function x(X){X===void 0&&(X=i.TEXTURE0+Q-1),q!==X&&(i.activeTexture(X),q=X)}function v(X,Ot,pt){pt===void 0&&(q===null?pt=i.TEXTURE0+Q-1:pt=q);let yt=it[pt];yt===void 0&&(yt={type:void 0,texture:void 0},it[pt]=yt),(yt.type!==X||yt.texture!==Ot)&&(q!==pt&&(i.activeTexture(pt),q=pt),i.bindTexture(X,Ot||It[X]),yt.type=X,yt.texture=Ot)}function N(){let X=it[q];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function tt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function lt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function mt(){try{i.texSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function wt(){try{i.texSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function St(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Xt(){try{i.texStorage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Mt(){try{i.texStorage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ft(){try{i.texImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Wt(){try{i.texImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Kt(X){At.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),At.copy(X))}function Gt(X){ct.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),ct.copy(X))}function oe(X,Ot){let pt=l.get(Ot);pt===void 0&&(pt=new WeakMap,l.set(Ot,pt));let yt=pt.get(X);yt===void 0&&(yt=i.getUniformBlockIndex(Ot,X.name),pt.set(X,yt))}function jt(X,Ot){let yt=l.get(Ot).get(X);c.get(Ot)!==yt&&(i.uniformBlockBinding(Ot,yt,X.__bindingPointIndex),c.set(Ot,yt))}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},q=null,it={},d={},p=new WeakMap,h=[],g=null,_=!1,m=null,f=null,w=null,y=null,M=null,H=null,L=null,A=new se(0,0,0),z=0,C=!1,S=null,I=null,rt=null,j=null,et=null,At.set(0,0,i.canvas.width,i.canvas.height),ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ht,disable:bt,bindFramebuffer:Pt,drawBuffers:Ct,useProgram:V,setBlending:b,setMaterial:T,setFlipSided:R,setCullFace:U,setLineWidth:D,setPolygonOffset:Y,setScissorTest:J,activeTexture:x,bindTexture:v,unbindTexture:N,compressedTexImage2D:tt,compressedTexImage3D:lt,texImage2D:Ft,texImage3D:Wt,updateUBOMapping:oe,uniformBlockBinding:jt,texStorage2D:Xt,texStorage3D:Mt,texSubImage2D:mt,texSubImage3D:wt,compressedTexSubImage2D:ut,compressedTexSubImage3D:St,scissor:Kt,viewport:Gt,reset:ce}}function ol(i,t,e,n){let s=qm(n);switch(e){case Tl:return i*t;case wl:return i*t;case Al:return i*t*2;case Za:return i*t/s.components*s.byteLength;case Ja:return i*t/s.components*s.byteLength;case Cl:return i*t*2/s.components*s.byteLength;case $a:return i*t*2/s.components*s.byteLength;case El:return i*t*3/s.components*s.byteLength;case dn:return i*t*4/s.components*s.byteLength;case Ka:return i*t*4/s.components*s.byteLength;case er:case nr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ir:case sr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Do:case No:return Math.max(i,16)*Math.max(t,8)/4;case Lo:case Uo:return Math.max(i,8)*Math.max(t,8)/2;case Fo:case Oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ko:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Vo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ho:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Go:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Wo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Xo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case qo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Jo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case $o:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ko:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case jo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case rr:case Qo:case ta:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Rl:case ea:return Math.ceil(i/4)*Math.ceil(t/4)*8;case na:case ia:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qm(i){switch(i){case Un:case Ml:return{byteLength:1,components:1};case xs:case Sl:case As:return{byteLength:2,components:1};case qa:case Ya:return{byteLength:2,components:4};case Nn:case Xa:case xn:return{byteLength:4,components:1};case bl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Ym(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Rt,u=new WeakMap,d,p=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(x,v){return h?new OffscreenCanvas(x,v):cr("canvas")}function _(x,v,N){let tt=1,lt=J(x);if((lt.width>N||lt.height>N)&&(tt=N/Math.max(lt.width,lt.height)),tt<1)if(typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&x instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&x instanceof ImageBitmap||typeof VideoFrame<"u"&&x instanceof VideoFrame){let mt=Math.floor(tt*lt.width),wt=Math.floor(tt*lt.height);d===void 0&&(d=g(mt,wt));let ut=v?g(mt,wt):d;return ut.width=mt,ut.height=wt,ut.getContext("2d").drawImage(x,0,0,mt,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+mt+"x"+wt+")."),ut}else return"data"in x&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),x;return x}function m(x){return x.generateMipmaps}function f(x){i.generateMipmap(x)}function w(x){return x.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:x.isWebGL3DRenderTarget?i.TEXTURE_3D:x.isWebGLArrayRenderTarget||x.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(x,v,N,tt,lt=!1){if(x!==null){if(i[x]!==void 0)return i[x];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+x+"'")}let mt=v;if(v===i.RED&&(N===i.FLOAT&&(mt=i.R32F),N===i.HALF_FLOAT&&(mt=i.R16F),N===i.UNSIGNED_BYTE&&(mt=i.R8)),v===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(mt=i.R8UI),N===i.UNSIGNED_SHORT&&(mt=i.R16UI),N===i.UNSIGNED_INT&&(mt=i.R32UI),N===i.BYTE&&(mt=i.R8I),N===i.SHORT&&(mt=i.R16I),N===i.INT&&(mt=i.R32I)),v===i.RG&&(N===i.FLOAT&&(mt=i.RG32F),N===i.HALF_FLOAT&&(mt=i.RG16F),N===i.UNSIGNED_BYTE&&(mt=i.RG8)),v===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(mt=i.RG8UI),N===i.UNSIGNED_SHORT&&(mt=i.RG16UI),N===i.UNSIGNED_INT&&(mt=i.RG32UI),N===i.BYTE&&(mt=i.RG8I),N===i.SHORT&&(mt=i.RG16I),N===i.INT&&(mt=i.RG32I)),v===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(mt=i.RGB8UI),N===i.UNSIGNED_SHORT&&(mt=i.RGB16UI),N===i.UNSIGNED_INT&&(mt=i.RGB32UI),N===i.BYTE&&(mt=i.RGB8I),N===i.SHORT&&(mt=i.RGB16I),N===i.INT&&(mt=i.RGB32I)),v===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(mt=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(mt=i.RGBA16UI),N===i.UNSIGNED_INT&&(mt=i.RGBA32UI),N===i.BYTE&&(mt=i.RGBA8I),N===i.SHORT&&(mt=i.RGBA16I),N===i.INT&&(mt=i.RGBA32I)),v===i.RGB&&N===i.UNSIGNED_INT_5_9_9_9_REV&&(mt=i.RGB9_E5),v===i.RGBA){let wt=lt?Or:he.getTransfer(tt);N===i.FLOAT&&(mt=i.RGBA32F),N===i.HALF_FLOAT&&(mt=i.RGBA16F),N===i.UNSIGNED_BYTE&&(mt=wt===_e?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(mt=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(mt=i.RGB5_A1)}return(mt===i.R16F||mt===i.R32F||mt===i.RG16F||mt===i.RG32F||mt===i.RGBA16F||mt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),mt}function M(x,v){let N;return x?v===null||v===Nn||v===Yi?N=i.DEPTH24_STENCIL8:v===xn?N=i.DEPTH32F_STENCIL8:v===xs&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Nn||v===Yi?N=i.DEPTH_COMPONENT24:v===xn?N=i.DEPTH_COMPONENT32F:v===xs&&(N=i.DEPTH_COMPONENT16),N}function H(x,v){return m(x)===!0||x.isFramebufferTexture&&x.minFilter!==en&&x.minFilter!==tn?Math.log2(Math.max(v.width,v.height))+1:x.mipmaps!==void 0&&x.mipmaps.length>0?x.mipmaps.length:x.isCompressedTexture&&Array.isArray(x.image)?v.mipmaps.length:1}function L(x){let v=x.target;v.removeEventListener("dispose",L),z(v),v.isVideoTexture&&u.delete(v)}function A(x){let v=x.target;v.removeEventListener("dispose",A),S(v)}function z(x){let v=n.get(x);if(v.__webglInit===void 0)return;let N=x.source,tt=p.get(N);if(tt){let lt=tt[v.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&C(x),Object.keys(tt).length===0&&p.delete(N)}n.remove(x)}function C(x){let v=n.get(x);i.deleteTexture(v.__webglTexture);let N=x.source,tt=p.get(N);delete tt[v.__cacheKey],o.memory.textures--}function S(x){let v=n.get(x);if(x.depthTexture&&(x.depthTexture.dispose(),n.remove(x.depthTexture)),x.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(v.__webglFramebuffer[tt]))for(let lt=0;lt<v.__webglFramebuffer[tt].length;lt++)i.deleteFramebuffer(v.__webglFramebuffer[tt][lt]);else i.deleteFramebuffer(v.__webglFramebuffer[tt]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[tt])}else{if(Array.isArray(v.__webglFramebuffer))for(let tt=0;tt<v.__webglFramebuffer.length;tt++)i.deleteFramebuffer(v.__webglFramebuffer[tt]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let tt=0;tt<v.__webglColorRenderbuffer.length;tt++)v.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[tt]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let N=x.textures;for(let tt=0,lt=N.length;tt<lt;tt++){let mt=n.get(N[tt]);mt.__webglTexture&&(i.deleteTexture(mt.__webglTexture),o.memory.textures--),n.remove(N[tt])}n.remove(x)}let I=0;function rt(){I=0}function j(){let x=I;return x>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+x+" texture units while this GPU supports only "+s.maxTextures),I+=1,x}function et(x){let v=[];return v.push(x.wrapS),v.push(x.wrapT),v.push(x.wrapR||0),v.push(x.magFilter),v.push(x.minFilter),v.push(x.anisotropy),v.push(x.internalFormat),v.push(x.format),v.push(x.type),v.push(x.generateMipmaps),v.push(x.premultiplyAlpha),v.push(x.flipY),v.push(x.unpackAlignment),v.push(x.colorSpace),v.join()}function Q(x,v){let N=n.get(x);if(x.isVideoTexture&&D(x),x.isRenderTargetTexture===!1&&x.version>0&&N.__version!==x.version){let tt=x.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ct(N,x,v);return}}e.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+v)}function P(x,v){let N=n.get(x);if(x.version>0&&N.__version!==x.version){ct(N,x,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+v)}function W(x,v){let N=n.get(x);if(x.version>0&&N.__version!==x.version){ct(N,x,v);return}e.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+v)}function B(x,v){let N=n.get(x);if(x.version>0&&N.__version!==x.version){vt(N,x,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+v)}let q={[Dn]:i.REPEAT,[fi]:i.CLAMP_TO_EDGE,[Po]:i.MIRRORED_REPEAT},it={[en]:i.NEAREST,[Ih]:i.NEAREST_MIPMAP_NEAREST,[Rs]:i.NEAREST_MIPMAP_LINEAR,[tn]:i.LINEAR,[Vr]:i.LINEAR_MIPMAP_NEAREST,[In]:i.LINEAR_MIPMAP_LINEAR},nt={[Uh]:i.NEVER,[kh]:i.ALWAYS,[Nh]:i.LESS,[Pl]:i.LEQUAL,[Fh]:i.EQUAL,[zh]:i.GEQUAL,[Oh]:i.GREATER,[Bh]:i.NOTEQUAL};function dt(x,v){if(v.type===xn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===tn||v.magFilter===Vr||v.magFilter===Rs||v.magFilter===In||v.minFilter===tn||v.minFilter===Vr||v.minFilter===Rs||v.minFilter===In)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(x,i.TEXTURE_WRAP_S,q[v.wrapS]),i.texParameteri(x,i.TEXTURE_WRAP_T,q[v.wrapT]),(x===i.TEXTURE_3D||x===i.TEXTURE_2D_ARRAY)&&i.texParameteri(x,i.TEXTURE_WRAP_R,q[v.wrapR]),i.texParameteri(x,i.TEXTURE_MAG_FILTER,it[v.magFilter]),i.texParameteri(x,i.TEXTURE_MIN_FILTER,it[v.minFilter]),v.compareFunction&&(i.texParameteri(x,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(x,i.TEXTURE_COMPARE_FUNC,nt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===en||v.minFilter!==Rs&&v.minFilter!==In||v.type===xn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let N=t.get("EXT_texture_filter_anisotropic");i.texParameterf(x,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function At(x,v){let N=!1;x.__webglInit===void 0&&(x.__webglInit=!0,v.addEventListener("dispose",L));let tt=v.source,lt=p.get(tt);lt===void 0&&(lt={},p.set(tt,lt));let mt=et(v);if(mt!==x.__cacheKey){lt[mt]===void 0&&(lt[mt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,N=!0),lt[mt].usedTimes++;let wt=lt[x.__cacheKey];wt!==void 0&&(lt[x.__cacheKey].usedTimes--,wt.usedTimes===0&&C(v)),x.__cacheKey=mt,x.__webglTexture=lt[mt].texture}return N}function ct(x,v,N){let tt=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(tt=i.TEXTURE_3D);let lt=At(x,v),mt=v.source;e.bindTexture(tt,x.__webglTexture,i.TEXTURE0+N);let wt=n.get(mt);if(mt.version!==wt.__version||lt===!0){e.activeTexture(i.TEXTURE0+N);let ut=he.getPrimaries(he.workingColorSpace),St=v.colorSpace===Yn?null:he.getPrimaries(v.colorSpace),Xt=v.colorSpace===Yn||ut===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let Mt=_(v.image,!1,s.maxTextureSize);Mt=Y(v,Mt);let Ft=r.convert(v.format,v.colorSpace),Wt=r.convert(v.type),Kt=y(v.internalFormat,Ft,Wt,v.colorSpace,v.isVideoTexture);dt(tt,v);let Gt,oe=v.mipmaps,jt=v.isVideoTexture!==!0,ce=wt.__version===void 0||lt===!0,X=mt.dataReady,Ot=H(v,Mt);if(v.isDepthTexture)Kt=M(v.format===Zi,v.type),ce&&(jt?e.texStorage2D(i.TEXTURE_2D,1,Kt,Mt.width,Mt.height):e.texImage2D(i.TEXTURE_2D,0,Kt,Mt.width,Mt.height,0,Ft,Wt,null));else if(v.isDataTexture)if(oe.length>0){jt&&ce&&e.texStorage2D(i.TEXTURE_2D,Ot,Kt,oe[0].width,oe[0].height);for(let pt=0,yt=oe.length;pt<yt;pt++)Gt=oe[pt],jt?X&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Gt.width,Gt.height,Ft,Wt,Gt.data):e.texImage2D(i.TEXTURE_2D,pt,Kt,Gt.width,Gt.height,0,Ft,Wt,Gt.data);v.generateMipmaps=!1}else jt?(ce&&e.texStorage2D(i.TEXTURE_2D,Ot,Kt,Mt.width,Mt.height),X&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt.width,Mt.height,Ft,Wt,Mt.data)):e.texImage2D(i.TEXTURE_2D,0,Kt,Mt.width,Mt.height,0,Ft,Wt,Mt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){jt&&ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,Kt,oe[0].width,oe[0].height,Mt.depth);for(let pt=0,yt=oe.length;pt<yt;pt++)if(Gt=oe[pt],v.format!==dn)if(Ft!==null)if(jt){if(X)if(v.layerUpdates.size>0){let Bt=ol(Gt.width,Gt.height,v.format,v.type);for(let zt of v.layerUpdates){let Qt=Gt.data.subarray(zt*Bt/Gt.data.BYTES_PER_ELEMENT,(zt+1)*Bt/Gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,zt,Gt.width,Gt.height,1,Ft,Qt)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,Gt.width,Gt.height,Mt.depth,Ft,Gt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,Kt,Gt.width,Gt.height,Mt.depth,0,Gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else jt?X&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,Gt.width,Gt.height,Mt.depth,Ft,Wt,Gt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,Kt,Gt.width,Gt.height,Mt.depth,0,Ft,Wt,Gt.data)}else{jt&&ce&&e.texStorage2D(i.TEXTURE_2D,Ot,Kt,oe[0].width,oe[0].height);for(let pt=0,yt=oe.length;pt<yt;pt++)Gt=oe[pt],v.format!==dn?Ft!==null?jt?X&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,Gt.width,Gt.height,Ft,Gt.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,Kt,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):jt?X&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Gt.width,Gt.height,Ft,Wt,Gt.data):e.texImage2D(i.TEXTURE_2D,pt,Kt,Gt.width,Gt.height,0,Ft,Wt,Gt.data)}else if(v.isDataArrayTexture)if(jt){if(ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,Kt,Mt.width,Mt.height,Mt.depth),X)if(v.layerUpdates.size>0){let pt=ol(Mt.width,Mt.height,v.format,v.type);for(let yt of v.layerUpdates){let Bt=Mt.data.subarray(yt*pt/Mt.data.BYTES_PER_ELEMENT,(yt+1)*pt/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,yt,Mt.width,Mt.height,1,Ft,Wt,Bt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Ft,Wt,Mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Kt,Mt.width,Mt.height,Mt.depth,0,Ft,Wt,Mt.data);else if(v.isData3DTexture)jt?(ce&&e.texStorage3D(i.TEXTURE_3D,Ot,Kt,Mt.width,Mt.height,Mt.depth),X&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Ft,Wt,Mt.data)):e.texImage3D(i.TEXTURE_3D,0,Kt,Mt.width,Mt.height,Mt.depth,0,Ft,Wt,Mt.data);else if(v.isFramebufferTexture){if(ce)if(jt)e.texStorage2D(i.TEXTURE_2D,Ot,Kt,Mt.width,Mt.height);else{let pt=Mt.width,yt=Mt.height;for(let Bt=0;Bt<Ot;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,Kt,pt,yt,0,Ft,Wt,null),pt>>=1,yt>>=1}}else if(oe.length>0){if(jt&&ce){let pt=J(oe[0]);e.texStorage2D(i.TEXTURE_2D,Ot,Kt,pt.width,pt.height)}for(let pt=0,yt=oe.length;pt<yt;pt++)Gt=oe[pt],jt?X&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Ft,Wt,Gt):e.texImage2D(i.TEXTURE_2D,pt,Kt,Ft,Wt,Gt);v.generateMipmaps=!1}else if(jt){if(ce){let pt=J(Mt);e.texStorage2D(i.TEXTURE_2D,Ot,Kt,pt.width,pt.height)}X&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ft,Wt,Mt)}else e.texImage2D(i.TEXTURE_2D,0,Kt,Ft,Wt,Mt);m(v)&&f(tt),wt.__version=mt.version,v.onUpdate&&v.onUpdate(v)}x.__version=v.version}function vt(x,v,N){if(v.image.length!==6)return;let tt=At(x,v),lt=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,x.__webglTexture,i.TEXTURE0+N);let mt=n.get(lt);if(lt.version!==mt.__version||tt===!0){e.activeTexture(i.TEXTURE0+N);let wt=he.getPrimaries(he.workingColorSpace),ut=v.colorSpace===Yn?null:he.getPrimaries(v.colorSpace),St=v.colorSpace===Yn||wt===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let Xt=v.isCompressedTexture||v.image[0].isCompressedTexture,Mt=v.image[0]&&v.image[0].isDataTexture,Ft=[];for(let yt=0;yt<6;yt++)!Xt&&!Mt?Ft[yt]=_(v.image[yt],!0,s.maxCubemapSize):Ft[yt]=Mt?v.image[yt].image:v.image[yt],Ft[yt]=Y(v,Ft[yt]);let Wt=Ft[0],Kt=r.convert(v.format,v.colorSpace),Gt=r.convert(v.type),oe=y(v.internalFormat,Kt,Gt,v.colorSpace),jt=v.isVideoTexture!==!0,ce=mt.__version===void 0||tt===!0,X=lt.dataReady,Ot=H(v,Wt);dt(i.TEXTURE_CUBE_MAP,v);let pt;if(Xt){jt&&ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,oe,Wt.width,Wt.height);for(let yt=0;yt<6;yt++){pt=Ft[yt].mipmaps;for(let Bt=0;Bt<pt.length;Bt++){let zt=pt[Bt];v.format!==dn?Kt!==null?jt?X&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Bt,0,0,zt.width,zt.height,Kt,zt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Bt,oe,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Bt,0,0,zt.width,zt.height,Kt,Gt,zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Bt,oe,zt.width,zt.height,0,Kt,Gt,zt.data)}}}else{if(pt=v.mipmaps,jt&&ce){pt.length>0&&Ot++;let yt=J(Ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,oe,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(Mt){jt?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,Ft[yt].width,Ft[yt].height,Kt,Gt,Ft[yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,oe,Ft[yt].width,Ft[yt].height,0,Kt,Gt,Ft[yt].data);for(let Bt=0;Bt<pt.length;Bt++){let Qt=pt[Bt].image[yt].image;jt?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Bt+1,0,0,Qt.width,Qt.height,Kt,Gt,Qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Bt+1,oe,Qt.width,Qt.height,0,Kt,Gt,Qt.data)}}else{jt?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,Kt,Gt,Ft[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,oe,Kt,Gt,Ft[yt]);for(let Bt=0;Bt<pt.length;Bt++){let zt=pt[Bt];jt?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Bt+1,0,0,Kt,Gt,zt.image[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Bt+1,oe,Kt,Gt,zt.image[yt])}}}m(v)&&f(i.TEXTURE_CUBE_MAP),mt.__version=lt.version,v.onUpdate&&v.onUpdate(v)}x.__version=v.version}function It(x,v,N,tt,lt,mt){let wt=r.convert(N.format,N.colorSpace),ut=r.convert(N.type),St=y(N.internalFormat,wt,ut,N.colorSpace),Xt=n.get(v),Mt=n.get(N);if(Mt.__renderTarget=v,!Xt.__hasExternalTextures){let Ft=Math.max(1,v.width>>mt),Wt=Math.max(1,v.height>>mt);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,mt,St,Ft,Wt,v.depth,0,wt,ut,null):e.texImage2D(lt,mt,St,Ft,Wt,0,wt,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,x),U(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,lt,Mt.__webglTexture,0,R(v)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,lt,Mt.__webglTexture,mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(x,v,N){if(i.bindRenderbuffer(i.RENDERBUFFER,x),v.depthBuffer){let tt=v.depthTexture,lt=tt&&tt.isDepthTexture?tt.type:null,mt=M(v.stencilBuffer,lt),wt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=R(v);U(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,mt,v.width,v.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,mt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,mt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,x)}else{let tt=v.textures;for(let lt=0;lt<tt.length;lt++){let mt=tt[lt],wt=r.convert(mt.format,mt.colorSpace),ut=r.convert(mt.type),St=y(mt.internalFormat,wt,ut,mt.colorSpace),Xt=R(v);N&&U(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt,St,v.width,v.height):U(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xt,St,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,St,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function bt(x,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,x),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=n.get(v.depthTexture);tt.__renderTarget=v,(!tt.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Q(v.depthTexture,0);let lt=tt.__webglTexture,mt=R(v);if(v.depthTexture.format===Vi)U(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0,mt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0);else if(v.depthTexture.format===Zi)U(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0,mt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function Pt(x){let v=n.get(x),N=x.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==x.depthTexture){let tt=x.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),tt){let lt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,tt.removeEventListener("dispose",lt)};tt.addEventListener("dispose",lt),v.__depthDisposeCallback=lt}v.__boundDepthTexture=tt}if(x.depthTexture&&!v.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");bt(v.__webglFramebuffer,x)}else if(N){v.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[tt]),v.__webglDepthbuffer[tt]===void 0)v.__webglDepthbuffer[tt]=i.createRenderbuffer(),ht(v.__webglDepthbuffer[tt],x,!1);else{let lt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=v.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,mt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),ht(v.__webglDepthbuffer,x,!1);else{let tt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(x,v,N){let tt=n.get(x);v!==void 0&&It(tt.__webglFramebuffer,x,x.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&Pt(x)}function V(x){let v=x.texture,N=n.get(x),tt=n.get(v);x.addEventListener("dispose",A);let lt=x.textures,mt=x.isWebGLCubeRenderTarget===!0,wt=lt.length>1;if(wt||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=v.version,o.memory.textures++),mt){N.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(v.mipmaps&&v.mipmaps.length>0){N.__webglFramebuffer[ut]=[];for(let St=0;St<v.mipmaps.length;St++)N.__webglFramebuffer[ut][St]=i.createFramebuffer()}else N.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){N.__webglFramebuffer=[];for(let ut=0;ut<v.mipmaps.length;ut++)N.__webglFramebuffer[ut]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(wt)for(let ut=0,St=lt.length;ut<St;ut++){let Xt=n.get(lt[ut]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=i.createTexture(),o.memory.textures++)}if(x.samples>0&&U(x)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let ut=0;ut<lt.length;ut++){let St=lt[ut];N.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[ut]);let Xt=r.convert(St.format,St.colorSpace),Mt=r.convert(St.type),Ft=y(St.internalFormat,Xt,Mt,St.colorSpace,x.isXRRenderTarget===!0),Wt=R(x);i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt,Ft,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,N.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),x.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),ht(N.__webglDepthRenderbuffer,x,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(mt){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),dt(i.TEXTURE_CUBE_MAP,v);for(let ut=0;ut<6;ut++)if(v.mipmaps&&v.mipmaps.length>0)for(let St=0;St<v.mipmaps.length;St++)It(N.__webglFramebuffer[ut][St],x,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,St);else It(N.__webglFramebuffer[ut],x,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(v)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let ut=0,St=lt.length;ut<St;ut++){let Xt=lt[ut],Mt=n.get(Xt);e.bindTexture(i.TEXTURE_2D,Mt.__webglTexture),dt(i.TEXTURE_2D,Xt),It(N.__webglFramebuffer,x,Xt,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,0),m(Xt)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(ut=x.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,tt.__webglTexture),dt(ut,v),v.mipmaps&&v.mipmaps.length>0)for(let St=0;St<v.mipmaps.length;St++)It(N.__webglFramebuffer[St],x,v,i.COLOR_ATTACHMENT0,ut,St);else It(N.__webglFramebuffer,x,v,i.COLOR_ATTACHMENT0,ut,0);m(v)&&f(ut),e.unbindTexture()}x.depthBuffer&&Pt(x)}function F(x){let v=x.textures;for(let N=0,tt=v.length;N<tt;N++){let lt=v[N];if(m(lt)){let mt=w(x),wt=n.get(lt).__webglTexture;e.bindTexture(mt,wt),f(mt),e.unbindTexture()}}}let $=[],b=[];function T(x){if(x.samples>0){if(U(x)===!1){let v=x.textures,N=x.width,tt=x.height,lt=i.COLOR_BUFFER_BIT,mt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(x),ut=v.length>1;if(ut)for(let St=0;St<v.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let St=0;St<v.length;St++){if(x.resolveDepthBuffer&&(x.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),x.stencilBuffer&&x.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[St]);let Xt=n.get(v[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Xt,0)}i.blitFramebuffer(0,0,N,tt,0,0,N,tt,lt,i.NEAREST),c===!0&&($.length=0,b.length=0,$.push(i.COLOR_ATTACHMENT0+St),x.depthBuffer&&x.resolveDepthBuffer===!1&&($.push(mt),b.push(mt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,b)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let St=0;St<v.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,wt.__webglColorRenderbuffer[St]);let Xt=n.get(v[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,Xt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(x.depthBuffer&&x.resolveDepthBuffer===!1&&c){let v=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function R(x){return Math.min(s.maxSamples,x.samples)}function U(x){let v=n.get(x);return x.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function D(x){let v=o.render.frame;u.get(x)!==v&&(u.set(x,v),x.update())}function Y(x,v){let N=x.colorSpace,tt=x.format,lt=x.type;return x.isCompressedTexture===!0||x.isVideoTexture===!0||N!==ns&&N!==Yn&&(he.getTransfer(N)===_e?(tt!==dn||lt!==Un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),v}function J(x){return typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement?(l.width=x.naturalWidth||x.width,l.height=x.naturalHeight||x.height):typeof VideoFrame<"u"&&x instanceof VideoFrame?(l.width=x.displayWidth,l.height=x.displayHeight):(l.width=x.width,l.height=x.height),l}this.allocateTextureUnit=j,this.resetTextureUnits=rt,this.setTexture2D=Q,this.setTexture2DArray=P,this.setTexture3D=W,this.setTextureCube=B,this.rebindTextures=Ct,this.setupRenderTarget=V,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=T,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=It,this.useMultisampledRTT=U}function Zm(i,t){function e(n,s=Yn){let r,o=he.getTransfer(s);if(n===Un)return i.UNSIGNED_BYTE;if(n===qa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ya)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ml)return i.BYTE;if(n===Sl)return i.SHORT;if(n===xs)return i.UNSIGNED_SHORT;if(n===Xa)return i.INT;if(n===Nn)return i.UNSIGNED_INT;if(n===xn)return i.FLOAT;if(n===As)return i.HALF_FLOAT;if(n===Tl)return i.ALPHA;if(n===El)return i.RGB;if(n===dn)return i.RGBA;if(n===wl)return i.LUMINANCE;if(n===Al)return i.LUMINANCE_ALPHA;if(n===Vi)return i.DEPTH_COMPONENT;if(n===Zi)return i.DEPTH_STENCIL;if(n===Za)return i.RED;if(n===Ja)return i.RED_INTEGER;if(n===Cl)return i.RG;if(n===$a)return i.RG_INTEGER;if(n===Ka)return i.RGBA_INTEGER;if(n===er||n===nr||n===ir||n===sr)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===er)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===er)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ir)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lo||n===Do||n===Uo||n===No)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Lo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Do)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Uo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===No)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fo||n===Oo||n===Bo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fo||n===Oo)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bo)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===zo||n===ko||n===Vo||n===Ho||n===Go||n===Wo||n===Xo||n===qo||n===Yo||n===Zo||n===Jo||n===$o||n===Ko||n===jo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zo)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ko)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vo)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ho)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Go)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wo)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xo)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qo)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yo)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zo)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jo)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$o)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ko)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jo)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rr||n===Qo||n===ta)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===rr)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ta)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rl||n===ea||n===na||n===ia)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===rr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ea)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ia)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var va=class extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Zn=class extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jm={type:"move"},gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),f=this._getHandJoint(l,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],p=u.position.distanceTo(d.position),h=.02,g=.005;l.inputState.pinching&&p>h+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=h-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Zn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},$m=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Km=`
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

}`,xa=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new qe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ze({vertexShader:$m,fragmentShader:Km,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Se(new yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ya=class extends Qn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,p=null,h=null,g=null,_=new xa,m=e.getContextAttributes(),f=null,w=null,y=[],M=[],H=new Rt,L=null,A=new He;A.viewport=new Ee;let z=new He;z.viewport=new Ee;let C=[A,z],S=new va,I=null,rt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let vt=y[ct];return vt===void 0&&(vt=new gs,y[ct]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(ct){let vt=y[ct];return vt===void 0&&(vt=new gs,y[ct]=vt),vt.getGripSpace()},this.getHand=function(ct){let vt=y[ct];return vt===void 0&&(vt=new gs,y[ct]=vt),vt.getHandSpace()};function j(ct){let vt=M.indexOf(ct.inputSource);if(vt===-1)return;let It=y[vt];It!==void 0&&(It.update(ct.inputSource,ct.frame,l||o),It.dispatchEvent({type:ct.type,data:ct.inputSource}))}function et(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",et),s.removeEventListener("inputsourceschange",Q);for(let ct=0;ct<y.length;ct++){let vt=M[ct];vt!==null&&(M[ct]=null,y[ct].disconnect(vt))}I=null,rt=null,_.reset(),t.setRenderTarget(f),h=null,p=null,d=null,s=null,w=null,At.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(H.width,H.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){r=ct,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){a=ct,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ct){l=ct},this.getBaseLayer=function(){return p!==null?p:h},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ct){if(s=ct,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",et),s.addEventListener("inputsourceschange",Q),m.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(H),s.renderState.layers===void 0){let vt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),w=new pn(h.framebufferWidth,h.framebufferHeight,{format:dn,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let vt=null,It=null,ht=null;m.depth&&(ht=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=m.stencil?Zi:Vi,It=m.stencil?Yi:Nn);let bt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};d=new XRWebGLBinding(s,e),p=d.createProjectionLayer(bt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),w=new pn(p.textureWidth,p.textureHeight,{format:dn,type:Un,depthTexture:new Ki(p.textureWidth,p.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),At.setContext(s),At.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Q(ct){for(let vt=0;vt<ct.removed.length;vt++){let It=ct.removed[vt],ht=M.indexOf(It);ht>=0&&(M[ht]=null,y[ht].disconnect(It))}for(let vt=0;vt<ct.added.length;vt++){let It=ct.added[vt],ht=M.indexOf(It);if(ht===-1){for(let Pt=0;Pt<y.length;Pt++)if(Pt>=M.length){M.push(It),ht=Pt;break}else if(M[Pt]===null){M[Pt]=It,ht=Pt;break}if(ht===-1)break}let bt=y[ht];bt&&bt.connect(It)}}let P=new G,W=new G;function B(ct,vt,It){P.setFromMatrixPosition(vt.matrixWorld),W.setFromMatrixPosition(It.matrixWorld);let ht=P.distanceTo(W),bt=vt.projectionMatrix.elements,Pt=It.projectionMatrix.elements,Ct=bt[14]/(bt[10]-1),V=bt[14]/(bt[10]+1),F=(bt[9]+1)/bt[5],$=(bt[9]-1)/bt[5],b=(bt[8]-1)/bt[0],T=(Pt[8]+1)/Pt[0],R=Ct*b,U=Ct*T,D=ht/(-b+T),Y=D*-b;if(vt.matrixWorld.decompose(ct.position,ct.quaternion,ct.scale),ct.translateX(Y),ct.translateZ(D),ct.matrixWorld.compose(ct.position,ct.quaternion,ct.scale),ct.matrixWorldInverse.copy(ct.matrixWorld).invert(),bt[10]===-1)ct.projectionMatrix.copy(vt.projectionMatrix),ct.projectionMatrixInverse.copy(vt.projectionMatrixInverse);else{let J=Ct+D,x=V+D,v=R-Y,N=U+(ht-Y),tt=F*V/x*J,lt=$*V/x*J;ct.projectionMatrix.makePerspective(v,N,tt,lt,J,x),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert()}}function q(ct,vt){vt===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(vt.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(s===null)return;let vt=ct.near,It=ct.far;_.texture!==null&&(_.depthNear>0&&(vt=_.depthNear),_.depthFar>0&&(It=_.depthFar)),S.near=z.near=A.near=vt,S.far=z.far=A.far=It,(I!==S.near||rt!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),I=S.near,rt=S.far),A.layers.mask=ct.layers.mask|2,z.layers.mask=ct.layers.mask|4,S.layers.mask=A.layers.mask|z.layers.mask;let ht=ct.parent,bt=S.cameras;q(S,ht);for(let Pt=0;Pt<bt.length;Pt++)q(bt[Pt],ht);bt.length===2?B(S,A,z):S.projectionMatrix.copy(A.projectionMatrix),it(ct,S,ht)};function it(ct,vt,It){It===null?ct.matrix.copy(vt.matrixWorld):(ct.matrix.copy(It.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(vt.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(vt.projectionMatrix),ct.projectionMatrixInverse.copy(vt.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=ys*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(p===null&&h===null))return c},this.setFoveation=function(ct){c=ct,p!==null&&(p.fixedFoveation=ct),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=ct)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let nt=null;function dt(ct,vt){if(u=vt.getViewerPose(l||o),g=vt,u!==null){let It=u.views;h!==null&&(t.setRenderTargetFramebuffer(w,h.framebuffer),t.setRenderTarget(w));let ht=!1;It.length!==S.cameras.length&&(S.cameras.length=0,ht=!0);for(let Pt=0;Pt<It.length;Pt++){let Ct=It[Pt],V=null;if(h!==null)V=h.getViewport(Ct);else{let $=d.getViewSubImage(p,Ct);V=$.viewport,Pt===0&&(t.setRenderTargetTextures(w,$.colorTexture,p.ignoreDepthValues?void 0:$.depthStencilTexture),t.setRenderTarget(w))}let F=C[Pt];F===void 0&&(F=new He,F.layers.enable(Pt),F.viewport=new Ee,C[Pt]=F),F.matrix.fromArray(Ct.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.projectionMatrix.fromArray(Ct.projectionMatrix),F.projectionMatrixInverse.copy(F.projectionMatrix).invert(),F.viewport.set(V.x,V.y,V.width,V.height),Pt===0&&(S.matrix.copy(F.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ht===!0&&S.cameras.push(F)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")){let Pt=d.getDepthInformation(It[0]);Pt&&Pt.isValid&&Pt.texture&&_.init(t,Pt,s.renderState)}}for(let It=0;It<y.length;It++){let ht=M[It],bt=y[It];ht!==null&&bt!==void 0&&bt.update(ht,vt,l||o)}nt&&nt(ct,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),g=null}let At=new Nl;At.setAnimationLoop(dt),this.setAnimationLoop=function(ct){nt=ct},this.dispose=function(){}}},ai=new Ye,jm=new me;function Qm(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Ul(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,w,y,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f)):f.isMeshStandardMaterial?(r(m,f),p(m,f),f.isMeshPhysicalMaterial&&h(m,f,M)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,w,y):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Be&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Be&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let w=t.get(f),y=w.envMap,M=w.envMapRotation;y&&(m.envMap.value=y,ai.copy(M),ai.x*=-1,ai.y*=-1,ai.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ai.y*=-1,ai.z*=-1),m.envMapRotation.value.setFromMatrix4(jm.makeRotationFromEuler(ai)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,w,y){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*w,m.scale.value=y*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function h(m,f,w){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Be&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){let w=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function t0(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,y){let M=y.program;n.uniformBlockBinding(w,M)}function l(w,y){let M=s[w.id];M===void 0&&(g(w),M=u(w),s[w.id]=M,w.addEventListener("dispose",m));let H=y.program;n.updateUBOMapping(w,H);let L=t.render.frame;r[w.id]!==L&&(p(w),r[w.id]=L)}function u(w){let y=d();w.__bindingPointIndex=y;let M=i.createBuffer(),H=w.__size,L=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,H,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,M),M}function d(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(w){let y=s[w.id],M=w.uniforms,H=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let L=0,A=M.length;L<A;L++){let z=Array.isArray(M[L])?M[L]:[M[L]];for(let C=0,S=z.length;C<S;C++){let I=z[C];if(h(I,L,C,H)===!0){let rt=I.__offset,j=Array.isArray(I.value)?I.value:[I.value],et=0;for(let Q=0;Q<j.length;Q++){let P=j[Q],W=_(P);typeof P=="number"||typeof P=="boolean"?(I.__data[0]=P,i.bufferSubData(i.UNIFORM_BUFFER,rt+et,I.__data)):P.isMatrix3?(I.__data[0]=P.elements[0],I.__data[1]=P.elements[1],I.__data[2]=P.elements[2],I.__data[3]=0,I.__data[4]=P.elements[3],I.__data[5]=P.elements[4],I.__data[6]=P.elements[5],I.__data[7]=0,I.__data[8]=P.elements[6],I.__data[9]=P.elements[7],I.__data[10]=P.elements[8],I.__data[11]=0):(P.toArray(I.__data,et),et+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,rt,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(w,y,M,H){let L=w.value,A=y+"_"+M;if(H[A]===void 0)return typeof L=="number"||typeof L=="boolean"?H[A]=L:H[A]=L.clone(),!0;{let z=H[A];if(typeof L=="number"||typeof L=="boolean"){if(z!==L)return H[A]=L,!0}else if(z.equals(L)===!1)return z.copy(L),!0}return!1}function g(w){let y=w.uniforms,M=0,H=16;for(let A=0,z=y.length;A<z;A++){let C=Array.isArray(y[A])?y[A]:[y[A]];for(let S=0,I=C.length;S<I;S++){let rt=C[S],j=Array.isArray(rt.value)?rt.value:[rt.value];for(let et=0,Q=j.length;et<Q;et++){let P=j[et],W=_(P),B=M%H,q=B%W.boundary,it=B+q;M+=q,it!==0&&H-it<W.storage&&(M+=H-it),rt.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),rt.__offset=M,M+=W.storage}}}let L=M%H;return L>0&&(M+=H-L),w.__size=M,w.__cache={},this}function _(w){let y={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(y.boundary=4,y.storage=4):w.isVector2?(y.boundary=8,y.storage=8):w.isVector3||w.isColor?(y.boundary=16,y.storage=12):w.isVector4?(y.boundary=16,y.storage=16):w.isMatrix3?(y.boundary=48,y.storage=48):w.isMatrix4?(y.boundary=64,y.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),y}function m(w){let y=w.target;y.removeEventListener("dispose",m);let M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function f(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var _r=class{constructor(t={}){let{canvas:e=iu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,f=null,w=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Oe,this.toneMapping=$n,this.toneMappingExposure=1;let M=this,H=!1,L=0,A=0,z=null,C=-1,S=null,I=new Ee,rt=new Ee,j=null,et=new se(0),Q=0,P=e.width,W=e.height,B=1,q=null,it=null,nt=new Ee(0,0,P,W),dt=new Ee(0,0,P,W),At=!1,ct=new Ss,vt=!1,It=!1,ht=new me,bt=new me,Pt=new G,Ct=new Ee,V={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},F=!1;function $(){return z===null?B:1}let b=n;function T(E,Z){return e.getContext(E,Z)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ga}`),e.addEventListener("webglcontextlost",yt,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",zt,!1),b===null){let Z="webgl2";if(b=T(Z,E),b===null)throw T(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let R,U,D,Y,J,x,v,N,tt,lt,mt,wt,ut,St,Xt,Mt,Ft,Wt,Kt,Gt,oe,jt,ce,X;function Ot(){R=new gp(b),R.init(),jt=new Zm(b,R),U=new hp(b,R,t,jt),D=new Xm(b,R),U.reverseDepthBuffer&&p&&D.buffers.depth.setReversed(!0),Y=new xp(b),J=new Lm,x=new Ym(b,R,D,J,U,jt,Y),v=new fp(M),N=new mp(M),tt=new Eu(b),ce=new cp(b,tt),lt=new _p(b,tt,Y,ce),mt=new Mp(b,lt,tt,Y),Kt=new yp(b,U,x),Mt=new up(J),wt=new Pm(M,v,N,R,U,ce,Mt),ut=new Qm(M,J),St=new Um,Xt=new km(R),Wt=new ap(M,v,N,D,mt,h,c),Ft=new Gm(M,mt,U),X=new t0(b,Y,U,D),Gt=new lp(b,R,Y),oe=new vp(b,R,Y),Y.programs=wt.programs,M.capabilities=U,M.extensions=R,M.properties=J,M.renderLists=St,M.shadowMap=Ft,M.state=D,M.info=Y}Ot();let pt=new ya(M,b);this.xr=pt,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){let E=R.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=R.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(E){E!==void 0&&(B=E,this.setSize(P,W,!1))},this.getSize=function(E){return E.set(P,W)},this.setSize=function(E,Z,ot=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=E,W=Z,e.width=Math.floor(E*B),e.height=Math.floor(Z*B),ot===!0&&(e.style.width=E+"px",e.style.height=Z+"px"),this.setViewport(0,0,E,Z)},this.getDrawingBufferSize=function(E){return E.set(P*B,W*B).floor()},this.setDrawingBufferSize=function(E,Z,ot){P=E,W=Z,B=ot,e.width=Math.floor(E*ot),e.height=Math.floor(Z*ot),this.setViewport(0,0,E,Z)},this.getCurrentViewport=function(E){return E.copy(I)},this.getViewport=function(E){return E.copy(nt)},this.setViewport=function(E,Z,ot,at){E.isVector4?nt.set(E.x,E.y,E.z,E.w):nt.set(E,Z,ot,at),D.viewport(I.copy(nt).multiplyScalar(B).round())},this.getScissor=function(E){return E.copy(dt)},this.setScissor=function(E,Z,ot,at){E.isVector4?dt.set(E.x,E.y,E.z,E.w):dt.set(E,Z,ot,at),D.scissor(rt.copy(dt).multiplyScalar(B).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(E){D.setScissorTest(At=E)},this.setOpaqueSort=function(E){q=E},this.setTransparentSort=function(E){it=E},this.getClearColor=function(E){return E.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor.apply(Wt,arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha.apply(Wt,arguments)},this.clear=function(E=!0,Z=!0,ot=!0){let at=0;if(E){let K=!1;if(z!==null){let Dt=z.texture.format;K=Dt===Ka||Dt===$a||Dt===Ja}if(K){let Dt=z.texture.type,Ht=Dt===Un||Dt===Nn||Dt===xs||Dt===Yi||Dt===qa||Dt===Ya,qt=Wt.getClearColor(),Yt=Wt.getClearAlpha(),te=qt.r,ne=qt.g,Zt=qt.b;Ht?(g[0]=te,g[1]=ne,g[2]=Zt,g[3]=Yt,b.clearBufferuiv(b.COLOR,0,g)):(_[0]=te,_[1]=ne,_[2]=Zt,_[3]=Yt,b.clearBufferiv(b.COLOR,0,_))}else at|=b.COLOR_BUFFER_BIT}Z&&(at|=b.DEPTH_BUFFER_BIT),ot&&(at|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),b.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",yt,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),St.dispose(),Xt.dispose(),J.dispose(),v.dispose(),N.dispose(),mt.dispose(),ce.dispose(),X.dispose(),wt.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",xt),pt.removeEventListener("sessionend",Lt),ft.stop()};function yt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),H=!0}function Bt(){console.log("THREE.WebGLRenderer: Context Restored."),H=!1;let E=Y.autoReset,Z=Ft.enabled,ot=Ft.autoUpdate,at=Ft.needsUpdate,K=Ft.type;Ot(),Y.autoReset=E,Ft.enabled=Z,Ft.autoUpdate=ot,Ft.needsUpdate=at,Ft.type=K}function zt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Qt(E){let Z=E.target;Z.removeEventListener("dispose",Qt),fe(Z)}function fe(E){Te(E),J.remove(E)}function Te(E){let Z=J.get(E).programs;Z!==void 0&&(Z.forEach(function(ot){wt.releaseProgram(ot)}),E.isShaderMaterial&&wt.releaseShaderCache(E))}this.renderBufferDirect=function(E,Z,ot,at,K,Dt){Z===null&&(Z=V);let Ht=K.isMesh&&K.matrixWorld.determinant()<0,qt=kt(E,Z,ot,at,K);D.setMaterial(at,Ht);let Yt=ot.index,te=1;if(at.wireframe===!0){if(Yt=lt.getWireframeAttribute(ot),Yt===void 0)return;te=2}let ne=ot.drawRange,Zt=ot.attributes.position,ue=ne.start*te,ve=(ne.start+ne.count)*te;Dt!==null&&(ue=Math.max(ue,Dt.start*te),ve=Math.min(ve,(Dt.start+Dt.count)*te)),Yt!==null?(ue=Math.max(ue,0),ve=Math.min(ve,Yt.count)):Zt!=null&&(ue=Math.max(ue,0),ve=Math.min(ve,Zt.count));let xe=ve-ue;if(xe<0||xe===1/0)return;ce.setup(K,at,qt,ot,Yt);let Xe,de=Gt;if(Yt!==null&&(Xe=tt.get(Yt),de=oe,de.setIndex(Xe)),K.isMesh)at.wireframe===!0?(D.setLineWidth(at.wireframeLinewidth*$()),de.setMode(b.LINES)):de.setMode(b.TRIANGLES);else if(K.isLine){let Jt=at.linewidth;Jt===void 0&&(Jt=1),D.setLineWidth(Jt*$()),K.isLineSegments?de.setMode(b.LINES):K.isLineLoop?de.setMode(b.LINE_LOOP):de.setMode(b.LINE_STRIP)}else K.isPoints?de.setMode(b.POINTS):K.isSprite&&de.setMode(b.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)de.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(R.get("WEBGL_multi_draw"))de.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Jt=K._multiDrawStarts,Sn=K._multiDrawCounts,pe=K._multiDrawCount,cn=Yt?tt.get(Yt).bytesPerElement:1,Mi=J.get(at).currentProgram.getUniforms();for(let Ke=0;Ke<pe;Ke++)Mi.setValue(b,"_gl_DrawID",Ke),de.render(Jt[Ke]/cn,Sn[Ke])}else if(K.isInstancedMesh)de.renderInstances(ue,xe,K.count);else if(ot.isInstancedBufferGeometry){let Jt=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Sn=Math.min(ot.instanceCount,Jt);de.renderInstances(ue,xe,Sn)}else de.render(ue,xe)};function ee(E,Z,ot){E.transparent===!0&&E.side===Rn&&E.forceSinglePass===!1?(E.side=Be,E.needsUpdate=!0,Tt(E,Z,ot),E.side=jn,E.needsUpdate=!0,Tt(E,Z,ot),E.side=Rn):Tt(E,Z,ot)}this.compile=function(E,Z,ot=null){ot===null&&(ot=E),f=Xt.get(ot),f.init(Z),y.push(f),ot.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(f.pushLight(K),K.castShadow&&f.pushShadow(K))}),E!==ot&&E.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(f.pushLight(K),K.castShadow&&f.pushShadow(K))}),f.setupLights();let at=new Set;return E.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Dt=K.material;if(Dt)if(Array.isArray(Dt))for(let Ht=0;Ht<Dt.length;Ht++){let qt=Dt[Ht];ee(qt,ot,K),at.add(qt)}else ee(Dt,ot,K),at.add(Dt)}),y.pop(),f=null,at},this.compileAsync=function(E,Z,ot=null){let at=this.compile(E,Z,ot);return new Promise(K=>{function Dt(){if(at.forEach(function(Ht){J.get(Ht).currentProgram.isReady()&&at.delete(Ht)}),at.size===0){K(E);return}setTimeout(Dt,10)}R.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let Ue=null;function _t(E){Ue&&Ue(E)}function xt(){ft.stop()}function Lt(){ft.start()}let ft=new Nl;ft.setAnimationLoop(_t),typeof self<"u"&&ft.setContext(self),this.setAnimationLoop=function(E){Ue=E,pt.setAnimationLoop(E),E===null?ft.stop():ft.start()},pt.addEventListener("sessionstart",xt),pt.addEventListener("sessionend",Lt),this.render=function(E,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(Z),Z=pt.getCamera()),E.isScene===!0&&E.onBeforeRender(M,E,Z,z),f=Xt.get(E,y.length),f.init(Z),y.push(f),bt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),ct.setFromProjectionMatrix(bt),It=this.localClippingEnabled,vt=Mt.init(this.clippingPlanes,It),m=St.get(E,w.length),m.init(),w.push(m),pt.enabled===!0&&pt.isPresenting===!0){let Dt=M.xr.getDepthSensingMesh();Dt!==null&&st(Dt,Z,-1/0,M.sortObjects)}st(E,Z,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(q,it),F=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,F&&Wt.addToRenderList(m,E),this.info.render.frame++,vt===!0&&Mt.beginShadows();let ot=f.state.shadowsArray;Ft.render(ot,E,Z),vt===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let at=m.opaque,K=m.transmissive;if(f.setupLights(),Z.isArrayCamera){let Dt=Z.cameras;if(K.length>0)for(let Ht=0,qt=Dt.length;Ht<qt;Ht++){let Yt=Dt[Ht];Nt(at,K,E,Yt)}F&&Wt.render(E);for(let Ht=0,qt=Dt.length;Ht<qt;Ht++){let Yt=Dt[Ht];gt(m,E,Yt,Yt.viewport)}}else K.length>0&&Nt(at,K,E,Z),F&&Wt.render(E),gt(m,E,Z);z!==null&&(x.updateMultisampleRenderTarget(z),x.updateRenderTargetMipmap(z)),E.isScene===!0&&E.onAfterRender(M,E,Z),ce.resetDefaultState(),C=-1,S=null,y.pop(),y.length>0?(f=y[y.length-1],vt===!0&&Mt.setGlobalState(M.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function st(E,Z,ot,at){if(E.visible===!1)return;if(E.layers.test(Z.layers)){if(E.isGroup)ot=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(Z);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ct.intersectsSprite(E)){at&&Ct.setFromMatrixPosition(E.matrixWorld).applyMatrix4(bt);let Ht=mt.update(E),qt=E.material;qt.visible&&m.push(E,Ht,qt,ot,Ct.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ct.intersectsObject(E))){let Ht=mt.update(E),qt=E.material;if(at&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ct.copy(E.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),Ct.copy(Ht.boundingSphere.center)),Ct.applyMatrix4(E.matrixWorld).applyMatrix4(bt)),Array.isArray(qt)){let Yt=Ht.groups;for(let te=0,ne=Yt.length;te<ne;te++){let Zt=Yt[te],ue=qt[Zt.materialIndex];ue&&ue.visible&&m.push(E,Ht,ue,ot,Ct.z,Zt)}}else qt.visible&&m.push(E,Ht,qt,ot,Ct.z,null)}}let Dt=E.children;for(let Ht=0,qt=Dt.length;Ht<qt;Ht++)st(Dt[Ht],Z,ot,at)}function gt(E,Z,ot,at){let K=E.opaque,Dt=E.transmissive,Ht=E.transparent;f.setupLightsView(ot),vt===!0&&Mt.setGlobalState(M.clippingPlanes,ot),at&&D.viewport(I.copy(at)),K.length>0&&O(K,Z,ot),Dt.length>0&&O(Dt,Z,ot),Ht.length>0&&O(Ht,Z,ot),D.buffers.depth.setTest(!0),D.buffers.depth.setMask(!0),D.buffers.color.setMask(!0),D.setPolygonOffset(!1)}function Nt(E,Z,ot,at){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[at.id]===void 0&&(f.state.transmissionRenderTarget[at.id]=new pn(1,1,{generateMipmaps:!0,type:R.has("EXT_color_buffer_half_float")||R.has("EXT_color_buffer_float")?As:Un,minFilter:In,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));let Dt=f.state.transmissionRenderTarget[at.id],Ht=at.viewport||I;Dt.setSize(Ht.z,Ht.w);let qt=M.getRenderTarget();M.setRenderTarget(Dt),M.getClearColor(et),Q=M.getClearAlpha(),Q<1&&M.setClearColor(16777215,.5),M.clear(),F&&Wt.render(ot);let Yt=M.toneMapping;M.toneMapping=$n;let te=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),f.setupLightsView(at),vt===!0&&Mt.setGlobalState(M.clippingPlanes,at),O(E,ot,at),x.updateMultisampleRenderTarget(Dt),x.updateRenderTargetMipmap(Dt),R.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let Zt=0,ue=Z.length;Zt<ue;Zt++){let ve=Z[Zt],xe=ve.object,Xe=ve.geometry,de=ve.material,Jt=ve.group;if(de.side===Rn&&xe.layers.test(at.layers)){let Sn=de.side;de.side=Be,de.needsUpdate=!0,k(xe,ot,at,Xe,de,Jt),de.side=Sn,de.needsUpdate=!0,ne=!0}}ne===!0&&(x.updateMultisampleRenderTarget(Dt),x.updateRenderTargetMipmap(Dt))}M.setRenderTarget(qt),M.setClearColor(et,Q),te!==void 0&&(at.viewport=te),M.toneMapping=Yt}function O(E,Z,ot){let at=Z.isScene===!0?Z.overrideMaterial:null;for(let K=0,Dt=E.length;K<Dt;K++){let Ht=E[K],qt=Ht.object,Yt=Ht.geometry,te=at===null?Ht.material:at,ne=Ht.group;qt.layers.test(ot.layers)&&k(qt,Z,ot,Yt,te,ne)}}function k(E,Z,ot,at,K,Dt){E.onBeforeRender(M,Z,ot,at,K,Dt),E.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),K.onBeforeRender(M,Z,ot,at,E,Dt),K.transparent===!0&&K.side===Rn&&K.forceSinglePass===!1?(K.side=Be,K.needsUpdate=!0,M.renderBufferDirect(ot,Z,at,K,E,Dt),K.side=jn,K.needsUpdate=!0,M.renderBufferDirect(ot,Z,at,K,E,Dt),K.side=Rn):M.renderBufferDirect(ot,Z,at,K,E,Dt),E.onAfterRender(M,Z,ot,at,K,Dt)}function Tt(E,Z,ot){Z.isScene!==!0&&(Z=V);let at=J.get(E),K=f.state.lights,Dt=f.state.shadowsArray,Ht=K.state.version,qt=wt.getParameters(E,K.state,Dt,Z,ot),Yt=wt.getProgramCacheKey(qt),te=at.programs;at.environment=E.isMeshStandardMaterial?Z.environment:null,at.fog=Z.fog,at.envMap=(E.isMeshStandardMaterial?N:v).get(E.envMap||at.environment),at.envMapRotation=at.environment!==null&&E.envMap===null?Z.environmentRotation:E.envMapRotation,te===void 0&&(E.addEventListener("dispose",Qt),te=new Map,at.programs=te);let ne=te.get(Yt);if(ne!==void 0){if(at.currentProgram===ne&&at.lightsStateVersion===Ht)return Ut(E,qt),ne}else qt.uniforms=wt.getUniforms(E),E.onBeforeCompile(qt,M),ne=wt.acquireProgram(qt,Yt),te.set(Yt,ne),at.uniforms=qt.uniforms;let Zt=at.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Zt.clippingPlanes=Mt.uniform),Ut(E,qt),at.needsLights=ge(E),at.lightsStateVersion=Ht,at.needsLights&&(Zt.ambientLightColor.value=K.state.ambient,Zt.lightProbe.value=K.state.probe,Zt.directionalLights.value=K.state.directional,Zt.directionalLightShadows.value=K.state.directionalShadow,Zt.spotLights.value=K.state.spot,Zt.spotLightShadows.value=K.state.spotShadow,Zt.rectAreaLights.value=K.state.rectArea,Zt.ltc_1.value=K.state.rectAreaLTC1,Zt.ltc_2.value=K.state.rectAreaLTC2,Zt.pointLights.value=K.state.point,Zt.pointLightShadows.value=K.state.pointShadow,Zt.hemisphereLights.value=K.state.hemi,Zt.directionalShadowMap.value=K.state.directionalShadowMap,Zt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Zt.spotShadowMap.value=K.state.spotShadowMap,Zt.spotLightMatrix.value=K.state.spotLightMatrix,Zt.spotLightMap.value=K.state.spotLightMap,Zt.pointShadowMap.value=K.state.pointShadowMap,Zt.pointShadowMatrix.value=K.state.pointShadowMatrix),at.currentProgram=ne,at.uniformsList=null,ne}function Et(E){if(E.uniformsList===null){let Z=E.currentProgram.getUniforms();E.uniformsList=Gi.seqWithValue(Z.seq,E.uniforms)}return E.uniformsList}function Ut(E,Z){let ot=J.get(E);ot.outputColorSpace=Z.outputColorSpace,ot.batching=Z.batching,ot.batchingColor=Z.batchingColor,ot.instancing=Z.instancing,ot.instancingColor=Z.instancingColor,ot.instancingMorph=Z.instancingMorph,ot.skinning=Z.skinning,ot.morphTargets=Z.morphTargets,ot.morphNormals=Z.morphNormals,ot.morphColors=Z.morphColors,ot.morphTargetsCount=Z.morphTargetsCount,ot.numClippingPlanes=Z.numClippingPlanes,ot.numIntersection=Z.numClipIntersection,ot.vertexAlphas=Z.vertexAlphas,ot.vertexTangents=Z.vertexTangents,ot.toneMapping=Z.toneMapping}function kt(E,Z,ot,at,K){Z.isScene!==!0&&(Z=V),x.resetTextureUnits();let Dt=Z.fog,Ht=at.isMeshStandardMaterial?Z.environment:null,qt=z===null?M.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ns,Yt=(at.isMeshStandardMaterial?N:v).get(at.envMap||Ht),te=at.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,ne=!!ot.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),Zt=!!ot.morphAttributes.position,ue=!!ot.morphAttributes.normal,ve=!!ot.morphAttributes.color,xe=$n;at.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(xe=M.toneMapping);let Xe=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,de=Xe!==void 0?Xe.length:0,Jt=J.get(at),Sn=f.state.lights;if(vt===!0&&(It===!0||E!==S)){let sn=E===S&&at.id===C;Mt.setState(at,E,sn)}let pe=!1;at.version===Jt.__version?(Jt.needsLights&&Jt.lightsStateVersion!==Sn.state.version||Jt.outputColorSpace!==qt||K.isBatchedMesh&&Jt.batching===!1||!K.isBatchedMesh&&Jt.batching===!0||K.isBatchedMesh&&Jt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Jt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Jt.instancing===!1||!K.isInstancedMesh&&Jt.instancing===!0||K.isSkinnedMesh&&Jt.skinning===!1||!K.isSkinnedMesh&&Jt.skinning===!0||K.isInstancedMesh&&Jt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Jt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Jt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Jt.instancingMorph===!1&&K.morphTexture!==null||Jt.envMap!==Yt||at.fog===!0&&Jt.fog!==Dt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==Mt.numPlanes||Jt.numIntersection!==Mt.numIntersection)||Jt.vertexAlphas!==te||Jt.vertexTangents!==ne||Jt.morphTargets!==Zt||Jt.morphNormals!==ue||Jt.morphColors!==ve||Jt.toneMapping!==xe||Jt.morphTargetsCount!==de)&&(pe=!0):(pe=!0,Jt.__version=at.version);let cn=Jt.currentProgram;pe===!0&&(cn=Tt(at,Z,K));let Mi=!1,Ke=!1,ss=!1,ye=cn.getUniforms(),_n=Jt.uniforms;if(D.useProgram(cn.program)&&(Mi=!0,Ke=!0,ss=!0),at.id!==C&&(C=at.id,Ke=!0),Mi||S!==E){D.buffers.depth.getReversed()?(ht.copy(E.projectionMatrix),ru(ht),ou(ht),ye.setValue(b,"projectionMatrix",ht)):ye.setValue(b,"projectionMatrix",E.projectionMatrix),ye.setValue(b,"viewMatrix",E.matrixWorldInverse);let zn=ye.map.cameraPosition;zn!==void 0&&zn.setValue(b,Pt.setFromMatrixPosition(E.matrixWorld)),U.logarithmicDepthBuffer&&ye.setValue(b,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&ye.setValue(b,"isOrthographic",E.isOrthographicCamera===!0),S!==E&&(S=E,Ke=!0,ss=!0)}if(K.isSkinnedMesh){ye.setOptional(b,K,"bindMatrix"),ye.setOptional(b,K,"bindMatrixInverse");let sn=K.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),ye.setValue(b,"boneTexture",sn.boneTexture,x))}K.isBatchedMesh&&(ye.setOptional(b,K,"batchingTexture"),ye.setValue(b,"batchingTexture",K._matricesTexture,x),ye.setOptional(b,K,"batchingIdTexture"),ye.setValue(b,"batchingIdTexture",K._indirectTexture,x),ye.setOptional(b,K,"batchingColorTexture"),K._colorsTexture!==null&&ye.setValue(b,"batchingColorTexture",K._colorsTexture,x));let rs=ot.morphAttributes;if((rs.position!==void 0||rs.normal!==void 0||rs.color!==void 0)&&Kt.update(K,ot,cn),(Ke||Jt.receiveShadow!==K.receiveShadow)&&(Jt.receiveShadow=K.receiveShadow,ye.setValue(b,"receiveShadow",K.receiveShadow)),at.isMeshGouraudMaterial&&at.envMap!==null&&(_n.envMap.value=Yt,_n.flipEnvMap.value=Yt.isCubeTexture&&Yt.isRenderTargetTexture===!1?-1:1),at.isMeshStandardMaterial&&at.envMap===null&&Z.environment!==null&&(_n.envMapIntensity.value=Z.environmentIntensity),Ke&&(ye.setValue(b,"toneMappingExposure",M.toneMappingExposure),Jt.needsLights&&le(_n,ss),Dt&&at.fog===!0&&ut.refreshFogUniforms(_n,Dt),ut.refreshMaterialUniforms(_n,at,B,W,f.state.transmissionRenderTarget[E.id]),Gi.upload(b,Et(Jt),_n,x)),at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(Gi.upload(b,Et(Jt),_n,x),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&ye.setValue(b,"center",K.center),ye.setValue(b,"modelViewMatrix",K.modelViewMatrix),ye.setValue(b,"normalMatrix",K.normalMatrix),ye.setValue(b,"modelMatrix",K.matrixWorld),at.isShaderMaterial||at.isRawShaderMaterial){let sn=at.uniformsGroups;for(let zn=0,kn=sn.length;zn<kn;zn++){let rc=sn[zn];X.update(rc,cn),X.bind(rc,cn)}}return cn}function le(E,Z){E.ambientLightColor.needsUpdate=Z,E.lightProbe.needsUpdate=Z,E.directionalLights.needsUpdate=Z,E.directionalLightShadows.needsUpdate=Z,E.pointLights.needsUpdate=Z,E.pointLightShadows.needsUpdate=Z,E.spotLights.needsUpdate=Z,E.spotLightShadows.needsUpdate=Z,E.rectAreaLights.needsUpdate=Z,E.hemisphereLights.needsUpdate=Z}function ge(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(E,Z,ot){J.get(E.texture).__webglTexture=Z,J.get(E.depthTexture).__webglTexture=ot;let at=J.get(E);at.__hasExternalTextures=!0,at.__autoAllocateDepthBuffer=ot===void 0,at.__autoAllocateDepthBuffer||R.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),at.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,Z){let ot=J.get(E);ot.__webglFramebuffer=Z,ot.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(E,Z=0,ot=0){z=E,L=Z,A=ot;let at=!0,K=null,Dt=!1,Ht=!1;if(E){let Yt=J.get(E);if(Yt.__useDefaultFramebuffer!==void 0)D.bindFramebuffer(b.FRAMEBUFFER,null),at=!1;else if(Yt.__webglFramebuffer===void 0)x.setupRenderTarget(E);else if(Yt.__hasExternalTextures)x.rebindTextures(E,J.get(E.texture).__webglTexture,J.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Zt=E.depthTexture;if(Yt.__boundDepthTexture!==Zt){if(Zt!==null&&J.has(Zt)&&(E.width!==Zt.image.width||E.height!==Zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");x.setupDepthRenderbuffer(E)}}let te=E.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Ht=!0);let ne=J.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ne[Z])?K=ne[Z][ot]:K=ne[Z],Dt=!0):E.samples>0&&x.useMultisampledRTT(E)===!1?K=J.get(E).__webglMultisampledFramebuffer:Array.isArray(ne)?K=ne[ot]:K=ne,I.copy(E.viewport),rt.copy(E.scissor),j=E.scissorTest}else I.copy(nt).multiplyScalar(B).floor(),rt.copy(dt).multiplyScalar(B).floor(),j=At;if(D.bindFramebuffer(b.FRAMEBUFFER,K)&&at&&D.drawBuffers(E,K),D.viewport(I),D.scissor(rt),D.setScissorTest(j),Dt){let Yt=J.get(E.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Yt.__webglTexture,ot)}else if(Ht){let Yt=J.get(E.texture),te=Z||0;b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,Yt.__webglTexture,ot||0,te)}C=-1},this.readRenderTargetPixels=function(E,Z,ot,at,K,Dt,Ht){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=J.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ht!==void 0&&(qt=qt[Ht]),qt){D.bindFramebuffer(b.FRAMEBUFFER,qt);try{let Yt=E.texture,te=Yt.format,ne=Yt.type;if(!U.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!U.textureTypeReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=E.width-at&&ot>=0&&ot<=E.height-K&&b.readPixels(Z,ot,at,K,jt.convert(te),jt.convert(ne),Dt)}finally{let Yt=z!==null?J.get(z).__webglFramebuffer:null;D.bindFramebuffer(b.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(E,Z,ot,at,K,Dt,Ht){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=J.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ht!==void 0&&(qt=qt[Ht]),qt){let Yt=E.texture,te=Yt.format,ne=Yt.type;if(!U.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!U.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=E.width-at&&ot>=0&&ot<=E.height-K){D.bindFramebuffer(b.FRAMEBUFFER,qt);let Zt=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,Zt),b.bufferData(b.PIXEL_PACK_BUFFER,Dt.byteLength,b.STREAM_READ),b.readPixels(Z,ot,at,K,jt.convert(te),jt.convert(ne),0);let ue=z!==null?J.get(z).__webglFramebuffer:null;D.bindFramebuffer(b.FRAMEBUFFER,ue);let ve=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await su(b,ve,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,Zt),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,Dt),b.deleteBuffer(Zt),b.deleteSync(ve),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,Z=null,ot=0){E.isTexture!==!0&&(fs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,E=arguments[1]);let at=Math.pow(2,-ot),K=Math.floor(E.image.width*at),Dt=Math.floor(E.image.height*at),Ht=Z!==null?Z.x:0,qt=Z!==null?Z.y:0;x.setTexture2D(E,0),b.copyTexSubImage2D(b.TEXTURE_2D,ot,0,0,Ht,qt,K,Dt),D.unbindTexture()},this.copyTextureToTexture=function(E,Z,ot=null,at=null,K=0){E.isTexture!==!0&&(fs("WebGLRenderer: copyTextureToTexture function signature has changed."),at=arguments[0]||null,E=arguments[1],Z=arguments[2],K=arguments[3]||0,ot=null);let Dt,Ht,qt,Yt,te,ne,Zt,ue,ve,xe=E.isCompressedTexture?E.mipmaps[K]:E.image;ot!==null?(Dt=ot.max.x-ot.min.x,Ht=ot.max.y-ot.min.y,qt=ot.isBox3?ot.max.z-ot.min.z:1,Yt=ot.min.x,te=ot.min.y,ne=ot.isBox3?ot.min.z:0):(Dt=xe.width,Ht=xe.height,qt=xe.depth||1,Yt=0,te=0,ne=0),at!==null?(Zt=at.x,ue=at.y,ve=at.z):(Zt=0,ue=0,ve=0);let Xe=jt.convert(Z.format),de=jt.convert(Z.type),Jt;Z.isData3DTexture?(x.setTexture3D(Z,0),Jt=b.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(x.setTexture2DArray(Z,0),Jt=b.TEXTURE_2D_ARRAY):(x.setTexture2D(Z,0),Jt=b.TEXTURE_2D),b.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,Z.flipY),b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),b.pixelStorei(b.UNPACK_ALIGNMENT,Z.unpackAlignment);let Sn=b.getParameter(b.UNPACK_ROW_LENGTH),pe=b.getParameter(b.UNPACK_IMAGE_HEIGHT),cn=b.getParameter(b.UNPACK_SKIP_PIXELS),Mi=b.getParameter(b.UNPACK_SKIP_ROWS),Ke=b.getParameter(b.UNPACK_SKIP_IMAGES);b.pixelStorei(b.UNPACK_ROW_LENGTH,xe.width),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,xe.height),b.pixelStorei(b.UNPACK_SKIP_PIXELS,Yt),b.pixelStorei(b.UNPACK_SKIP_ROWS,te),b.pixelStorei(b.UNPACK_SKIP_IMAGES,ne);let ss=E.isDataArrayTexture||E.isData3DTexture,ye=Z.isDataArrayTexture||Z.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let _n=J.get(E),rs=J.get(Z),sn=J.get(_n.__renderTarget),zn=J.get(rs.__renderTarget);D.bindFramebuffer(b.READ_FRAMEBUFFER,sn.__webglFramebuffer),D.bindFramebuffer(b.DRAW_FRAMEBUFFER,zn.__webglFramebuffer);for(let kn=0;kn<qt;kn++)ss&&b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,J.get(E).__webglTexture,K,ne+kn),E.isDepthTexture?(ye&&b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,J.get(Z).__webglTexture,K,ve+kn),b.blitFramebuffer(Yt,te,Dt,Ht,Zt,ue,Dt,Ht,b.DEPTH_BUFFER_BIT,b.NEAREST)):ye?b.copyTexSubImage3D(Jt,K,Zt,ue,ve+kn,Yt,te,Dt,Ht):b.copyTexSubImage2D(Jt,K,Zt,ue,ve+kn,Yt,te,Dt,Ht);D.bindFramebuffer(b.READ_FRAMEBUFFER,null),D.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else ye?E.isDataTexture||E.isData3DTexture?b.texSubImage3D(Jt,K,Zt,ue,ve,Dt,Ht,qt,Xe,de,xe.data):Z.isCompressedArrayTexture?b.compressedTexSubImage3D(Jt,K,Zt,ue,ve,Dt,Ht,qt,Xe,xe.data):b.texSubImage3D(Jt,K,Zt,ue,ve,Dt,Ht,qt,Xe,de,xe):E.isDataTexture?b.texSubImage2D(b.TEXTURE_2D,K,Zt,ue,Dt,Ht,Xe,de,xe.data):E.isCompressedTexture?b.compressedTexSubImage2D(b.TEXTURE_2D,K,Zt,ue,xe.width,xe.height,Xe,xe.data):b.texSubImage2D(b.TEXTURE_2D,K,Zt,ue,Dt,Ht,Xe,de,xe);b.pixelStorei(b.UNPACK_ROW_LENGTH,Sn),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,pe),b.pixelStorei(b.UNPACK_SKIP_PIXELS,cn),b.pixelStorei(b.UNPACK_SKIP_ROWS,Mi),b.pixelStorei(b.UNPACK_SKIP_IMAGES,Ke),K===0&&Z.generateMipmaps&&b.generateMipmap(Jt),D.unbindTexture()},this.copyTextureToTexture3D=function(E,Z,ot=null,at=null,K=0){return E.isTexture!==!0&&(fs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ot=arguments[0]||null,at=arguments[1]||null,E=arguments[2],Z=arguments[3],K=arguments[4]||0),fs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,Z,ot,at,K)},this.initRenderTarget=function(E){J.get(E).__webglFramebuffer===void 0&&x.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?x.setTextureCube(E,0):E.isData3DTexture?x.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?x.setTexture2DArray(E,0):x.setTexture2D(E,0),D.unbindTexture()},this.resetState=function(){L=0,A=0,z=null,D.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}},vr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new se(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ji=class extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ye,this.environmentIntensity=1,this.environmentRotation=new Ye,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Qi=class extends qe{constructor(t=null,e=1,n=1,s,r,o,a,c,l=en,u=en,d,p){super(null,o,a,c,l,u,s,r,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xr=class extends nn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Fi=new me,al=new me,$s=[],cl=new Fn,e0=new me,hs=new Se,us=new di,yr=class extends Se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,e0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fi),cl.copy(t.boundingBox).applyMatrix4(Fi),this.boundingBox.union(cl)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fi),us.copy(t.boundingSphere).applyMatrix4(Fi),this.boundingSphere.union(us)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(hs.geometry=this.geometry,hs.material=this.material,hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),us.copy(this.boundingSphere),us.applyMatrix4(n),t.ray.intersectsSphere(us)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fi),al.multiplyMatrices(n,Fi),hs.matrixWorld=al,hs.raycast(t,$s);for(let o=0,a=$s.length;o<a;o++){let c=$s[o];c.instanceId=r,c.object=this,e.push(c)}$s.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new xr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qi(new Float32Array(s*this.count),s,this.count,Za,xn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Mr=class extends qe{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},on=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],p=n[s+1]-u,h=(o-u)/p;return(s+h)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Rt:new G);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new G,s=[],r=[],o=[],a=new G,c=new me;for(let h=0;h<=t;h++){let g=h/t;s[h]=this.getTangentAt(g,new G)}r[0]=new G,o[0]=new G;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Le(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(c.makeRotationAxis(a,g))}o[h].crossVectors(s[h],r[h])}if(e===!0){let h=Math.acos(Le(r[0].dot(r[t]),-1,1));h/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(h=-h);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],h*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},bs=class extends on{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=c-this.aX,h=l-this.aY;c=p*u-h*d+this.aX,l=p*d+h*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ma=class extends bs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function tc(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,d){let p=(o-r)/l-(a-r)/(l+u)+(a-o)/u,h=(a-o)/u-(c-o)/(u+d)+(c-a)/d;p*=u,h*=u,s(o,a,p,h)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ks=new G,go=new tc,_o=new tc,vo=new tc,Sa=class extends on{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new G){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Ks.subVectors(s[0],s[1]).add(s[0]),l=Ks);let d=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Ks.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ks),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),h),_=Math.pow(d.distanceToSquared(p),h),m=Math.pow(p.distanceToSquared(u),h);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),go.initNonuniformCatmullRom(l.x,d.x,p.x,u.x,g,_,m),_o.initNonuniformCatmullRom(l.y,d.y,p.y,u.y,g,_,m),vo.initNonuniformCatmullRom(l.z,d.z,p.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(go.initCatmullRom(l.x,d.x,p.x,u.x,this.tension),_o.initCatmullRom(l.y,d.y,p.y,u.y,this.tension),vo.initCatmullRom(l.z,d.z,p.z,u.z,this.tension));return n.set(go.calc(c),_o.calc(c),vo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ll(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function n0(i,t){let e=1-i;return e*e*t}function i0(i,t){return 2*(1-i)*i*t}function s0(i,t){return i*i*t}function _s(i,t,e,n){return n0(i,t)+i0(i,e)+s0(i,n)}function r0(i,t){let e=1-i;return e*e*e*t}function o0(i,t){let e=1-i;return 3*e*e*i*t}function a0(i,t){return 3*(1-i)*i*i*t}function c0(i,t){return i*i*i*t}function vs(i,t,e,n,s){return r0(i,t)+o0(i,e)+a0(i,n)+c0(i,s)}var Sr=class extends on{constructor(t=new Rt,e=new Rt,n=new Rt,s=new Rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Rt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vs(t,s.x,r.x,o.x,a.x),vs(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ba=class extends on{constructor(t=new G,e=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vs(t,s.x,r.x,o.x,a.x),vs(t,s.y,r.y,o.y,a.y),vs(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},br=class extends on{constructor(t=new Rt,e=new Rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ta=class extends on{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Tr=class extends on{constructor(t=new Rt,e=new Rt,n=new Rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Rt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(_s(t,s.x,r.x,o.x),_s(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ea=class extends on{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(_s(t,s.x,r.x,o.x),_s(t,s.y,r.y,o.y),_s(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Er=class extends on{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Rt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(ll(a,c.x,l.x,u.x,d.x),ll(a,c.y,l.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Rt().fromArray(s))}return this}},wa=Object.freeze({__proto__:null,ArcCurve:Ma,CatmullRomCurve3:Sa,CubicBezierCurve:Sr,CubicBezierCurve3:ba,EllipseCurve:bs,LineCurve:br,LineCurve3:Ta,QuadraticBezierCurve:Tr,QuadraticBezierCurve3:Ea,SplineCurve:Er}),Aa=class extends on{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new wa[s.type]().fromJSON(s))}return this}},wr=class extends Aa{constructor(t){super(),this.type="Path",this.currentPoint=new Rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new br(this.currentPoint.clone(),new Rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Tr(this.currentPoint.clone(),new Rt(t,e),new Rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Sr(this.currentPoint.clone(),new Rt(t,e),new Rt(n,s),new Rt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Er(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new bs(t,e,n,s,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Mn=class i extends Ce{constructor(t=[new Rt(0,-.5),new Rt(.5,0),new Rt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Le(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/e,d=new G,p=new Rt,h=new G,g=new G,_=new G,m=0,f=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:m=t[w+1].x-t[w].x,f=t[w+1].y-t[w].y,h.x=f*1,h.y=-m,h.z=f*0,_.copy(h),h.normalize(),c.push(h.x,h.y,h.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:m=t[w+1].x-t[w].x,f=t[w+1].y-t[w].y,h.x=f*1,h.y=-m,h.z=f*0,g.copy(h),h.x+=_.x,h.y+=_.y,h.z+=_.z,h.normalize(),c.push(h.x,h.y,h.z),_.copy(g)}for(let w=0;w<=e;w++){let y=n+w*u*s,M=Math.sin(y),H=Math.cos(y);for(let L=0;L<=t.length-1;L++){d.x=t[L].x*M,d.y=t[L].y,d.z=t[L].x*H,o.push(d.x,d.y,d.z),p.x=w/e,p.y=L/(t.length-1),a.push(p.x,p.y);let A=c[3*L+0]*M,z=c[3*L+1],C=c[3*L+0]*H;l.push(A,z,C)}}for(let w=0;w<e;w++)for(let y=0;y<t.length-1;y++){let M=y+w*t.length,H=M,L=M+t.length,A=M+t.length+1,z=M+1;r.push(H,L,z),r.push(A,z,L)}this.setIndex(r),this.setAttribute("position",new ae(o,3)),this.setAttribute("uv",new ae(a,2)),this.setAttribute("normal",new ae(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ts=class i extends Ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new G,u=new Rt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,p=3;d<=e;d++,p+=3){let h=n+d/e*s;l.x=t*Math.cos(h),l.y=t*Math.sin(h),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[p]/t+1)/2,u.y=(o[p+1]/t+1)/2,c.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ae(o,3)),this.setAttribute("normal",new ae(a,3)),this.setAttribute("uv",new ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ze=class i extends Ce{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],p=[],h=[],g=0,_=[],m=n/2,f=0;w(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new ae(d,3)),this.setAttribute("normal",new ae(p,3)),this.setAttribute("uv",new ae(h,2));function w(){let M=new G,H=new G,L=0,A=(e-t)/n;for(let z=0;z<=r;z++){let C=[],S=z/r,I=S*(e-t)+t;for(let rt=0;rt<=s;rt++){let j=rt/s,et=j*c+a,Q=Math.sin(et),P=Math.cos(et);H.x=I*Q,H.y=-S*n+m,H.z=I*P,d.push(H.x,H.y,H.z),M.set(Q,A,P).normalize(),p.push(M.x,M.y,M.z),h.push(j,1-S),C.push(g++)}_.push(C)}for(let z=0;z<s;z++)for(let C=0;C<r;C++){let S=_[C][z],I=_[C+1][z],rt=_[C+1][z+1],j=_[C][z+1];(t>0||C!==0)&&(u.push(S,I,j),L+=3),(e>0||C!==r-1)&&(u.push(I,rt,j),L+=3)}l.addGroup(f,L,0),f+=L}function y(M){let H=g,L=new Rt,A=new G,z=0,C=M===!0?t:e,S=M===!0?1:-1;for(let rt=1;rt<=s;rt++)d.push(0,m*S,0),p.push(0,S,0),h.push(.5,.5),g++;let I=g;for(let rt=0;rt<=s;rt++){let et=rt/s*c+a,Q=Math.cos(et),P=Math.sin(et);A.x=C*P,A.y=m*S,A.z=C*Q,d.push(A.x,A.y,A.z),p.push(0,S,0),L.x=Q*.5+.5,L.y=P*.5*S+.5,h.push(L.x,L.y),g++}for(let rt=0;rt<s;rt++){let j=H+rt,et=I+rt;M===!0?u.push(et,et+1,j):u.push(et+1,et,j),z+=3}l.addGroup(f,z,M===!0?1:2),f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ar=class i extends ze{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Je=class extends wr{constructor(t){super(t),this.uuid=xi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new wr().fromJSON(s))}return this}},l0={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=kl(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,d,p,h;if(n&&(r=p0(i,t,r,e)),i.length>80*e){a=l=i[0],c=u=i[1];for(let g=e;g<s;g+=e)d=i[g],p=i[g+1],d<a&&(a=d),p<c&&(c=p),d>l&&(l=d),p>u&&(u=p);h=Math.max(l-a,u-c),h=h!==0?32767/h:0}return Ts(r,o,e,a,c,h,0),o}};function kl(i,t,e,n,s){let r,o;if(s===E0(i,t,e,n)>0)for(r=t;r<e;r+=n)o=hl(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=hl(r,i[r],i[r+1],o);return o&&zr(o,o.next)&&(ws(o),o=o.next),o}function gi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(zr(e,e.next)||be(e.prev,e,e.next)===0)){if(ws(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ts(i,t,e,n,s,r,o){if(!i)return;!o&&r&&x0(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?u0(i,n,s,r):h0(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),ws(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=f0(gi(i),t,e),Ts(i,t,e,n,s,r,2)):o===2&&d0(i,t,e,n,s,r):Ts(gi(i),t,e,n,s,r,1);break}}}function h0(i){let t=i.prev,e=i,n=i.next;if(be(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=s<r?s<o?s:o:r<o?r:o,d=a<c?a<l?a:l:c<l?c:l,p=s>r?s>o?s:o:r>o?r:o,h=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=p&&g.y>=d&&g.y<=h&&zi(s,a,r,c,o,l,g.x,g.y)&&be(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function u0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(be(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,d=r.y,p=o.y,h=a<c?a<l?a:l:c<l?c:l,g=u<d?u<p?u:p:d<p?d:p,_=a>c?a>l?a:l:c>l?c:l,m=u>d?u>p?u:p:d>p?d:p,f=Ca(h,g,t,e,n),w=Ca(_,m,t,e,n),y=i.prevZ,M=i.nextZ;for(;y&&y.z>=f&&M&&M.z<=w;){if(y.x>=h&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&zi(a,u,c,d,l,p,y.x,y.y)&&be(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=h&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&zi(a,u,c,d,l,p,M.x,M.y)&&be(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=f;){if(y.x>=h&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&zi(a,u,c,d,l,p,y.x,y.y)&&be(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=w;){if(M.x>=h&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&zi(a,u,c,d,l,p,M.x,M.y)&&be(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function f0(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!zr(s,r)&&Vl(s,n,n.next,r)&&Es(s,r)&&Es(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ws(n),ws(n.next),n=i=r),n=n.next}while(n!==i);return gi(n)}function d0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&S0(o,a)){let c=Hl(o,a);o=gi(o,o.next),c=gi(c,c.next),Ts(o,t,e,n,s,r,0),Ts(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function p0(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=kl(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(M0(l));for(s.sort(m0),r=0;r<s.length;r++)e=g0(s[r],e);return e}function m0(i,t){return i.x-t.x}function g0(i,t){let e=_0(i,t);if(!e)return t;let n=Hl(e,i);return gi(n,n.next),gi(e,e.next)}function _0(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let p=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=r&&p>n&&(n=p,s=e.x<e.next.x?e:e.next,p===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,u=1/0,d;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&zi(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),Es(e,i)&&(d<u||d===u&&(e.x>s.x||e.x===s.x&&v0(s,e)))&&(s=e,u=d)),e=e.next;while(e!==a);return s}function v0(i,t){return be(i.prev,i,t.prev)<0&&be(t.next,i,i.next)<0}function x0(i,t,e,n){let s=i;do s.z===0&&(s.z=Ca(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,y0(s)}function y0(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function Ca(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function M0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function zi(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function S0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!b0(i,t)&&(Es(i,t)&&Es(t,i)&&T0(i,t)&&(be(i.prev,i,t.prev)||be(i,t.prev,t))||zr(i,t)&&be(i.prev,i,i.next)>0&&be(t.prev,t,t.next)>0)}function be(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function zr(i,t){return i.x===t.x&&i.y===t.y}function Vl(i,t,e,n){let s=Qs(be(i,t,e)),r=Qs(be(i,t,n)),o=Qs(be(e,n,i)),a=Qs(be(e,n,t));return!!(s!==r&&o!==a||s===0&&js(i,e,t)||r===0&&js(i,n,t)||o===0&&js(e,i,n)||a===0&&js(e,t,n))}function js(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Qs(i){return i>0?1:i<0?-1:0}function b0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Vl(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Es(i,t){return be(i.prev,i,i.next)<0?be(i,t,i.next)>=0&&be(i,i.prev,t)>=0:be(i,t,i.prev)<0||be(i,i.next,t)<0}function T0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Hl(i,t){let e=new Ra(i.i,i.x,i.y),n=new Ra(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function hl(i,t,e,n){let s=new Ra(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ws(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ra(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function E0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Kn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ul(t),fl(n,t);let o=t.length;e.forEach(ul);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,fl(n,e[c]);let a=l0.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function ul(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function fl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var mn=class i extends Ce{constructor(t=new Je([new Rt(.5,.5),new Rt(-.5,.5),new Rt(-.5,-.5),new Rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new ae(s,3)),this.setAttribute("uv",new ae(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,h=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:h-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:w0,y,M=!1,H,L,A,z;f&&(y=f.getSpacedPoints(u),M=!0,p=!1,H=f.computeFrenetFrames(u,!1),L=new G,A=new G,z=new G),p||(m=0,h=0,g=0,_=0);let C=a.extractPoints(l),S=C.shape,I=C.holes;if(!Kn.isClockWise(S)){S=S.reverse();for(let F=0,$=I.length;F<$;F++){let b=I[F];Kn.isClockWise(b)&&(I[F]=b.reverse())}}let j=Kn.triangulateShape(S,I),et=S;for(let F=0,$=I.length;F<$;F++){let b=I[F];S=S.concat(b)}function Q(F,$,b){return $||console.error("THREE.ExtrudeGeometry: vec does not exist"),F.clone().addScaledVector($,b)}let P=S.length,W=j.length;function B(F,$,b){let T,R,U,D=F.x-$.x,Y=F.y-$.y,J=b.x-F.x,x=b.y-F.y,v=D*D+Y*Y,N=D*x-Y*J;if(Math.abs(N)>Number.EPSILON){let tt=Math.sqrt(v),lt=Math.sqrt(J*J+x*x),mt=$.x-Y/tt,wt=$.y+D/tt,ut=b.x-x/lt,St=b.y+J/lt,Xt=((ut-mt)*x-(St-wt)*J)/(D*x-Y*J);T=mt+D*Xt-F.x,R=wt+Y*Xt-F.y;let Mt=T*T+R*R;if(Mt<=2)return new Rt(T,R);U=Math.sqrt(Mt/2)}else{let tt=!1;D>Number.EPSILON?J>Number.EPSILON&&(tt=!0):D<-Number.EPSILON?J<-Number.EPSILON&&(tt=!0):Math.sign(Y)===Math.sign(x)&&(tt=!0),tt?(T=-Y,R=D,U=Math.sqrt(v)):(T=D,R=Y,U=Math.sqrt(v/2))}return new Rt(T/U,R/U)}let q=[];for(let F=0,$=et.length,b=$-1,T=F+1;F<$;F++,b++,T++)b===$&&(b=0),T===$&&(T=0),q[F]=B(et[F],et[b],et[T]);let it=[],nt,dt=q.concat();for(let F=0,$=I.length;F<$;F++){let b=I[F];nt=[];for(let T=0,R=b.length,U=R-1,D=T+1;T<R;T++,U++,D++)U===R&&(U=0),D===R&&(D=0),nt[T]=B(b[T],b[U],b[D]);it.push(nt),dt=dt.concat(nt)}for(let F=0;F<m;F++){let $=F/m,b=h*Math.cos($*Math.PI/2),T=g*Math.sin($*Math.PI/2)+_;for(let R=0,U=et.length;R<U;R++){let D=Q(et[R],q[R],T);ht(D.x,D.y,-b)}for(let R=0,U=I.length;R<U;R++){let D=I[R];nt=it[R];for(let Y=0,J=D.length;Y<J;Y++){let x=Q(D[Y],nt[Y],T);ht(x.x,x.y,-b)}}}let At=g+_;for(let F=0;F<P;F++){let $=p?Q(S[F],dt[F],At):S[F];M?(A.copy(H.normals[0]).multiplyScalar($.x),L.copy(H.binormals[0]).multiplyScalar($.y),z.copy(y[0]).add(A).add(L),ht(z.x,z.y,z.z)):ht($.x,$.y,0)}for(let F=1;F<=u;F++)for(let $=0;$<P;$++){let b=p?Q(S[$],dt[$],At):S[$];M?(A.copy(H.normals[F]).multiplyScalar(b.x),L.copy(H.binormals[F]).multiplyScalar(b.y),z.copy(y[F]).add(A).add(L),ht(z.x,z.y,z.z)):ht(b.x,b.y,d/u*F)}for(let F=m-1;F>=0;F--){let $=F/m,b=h*Math.cos($*Math.PI/2),T=g*Math.sin($*Math.PI/2)+_;for(let R=0,U=et.length;R<U;R++){let D=Q(et[R],q[R],T);ht(D.x,D.y,d+b)}for(let R=0,U=I.length;R<U;R++){let D=I[R];nt=it[R];for(let Y=0,J=D.length;Y<J;Y++){let x=Q(D[Y],nt[Y],T);M?ht(x.x,x.y+y[u-1].y,y[u-1].x+b):ht(x.x,x.y,d+b)}}}ct(),vt();function ct(){let F=s.length/3;if(p){let $=0,b=P*$;for(let T=0;T<W;T++){let R=j[T];bt(R[2]+b,R[1]+b,R[0]+b)}$=u+m*2,b=P*$;for(let T=0;T<W;T++){let R=j[T];bt(R[0]+b,R[1]+b,R[2]+b)}}else{for(let $=0;$<W;$++){let b=j[$];bt(b[2],b[1],b[0])}for(let $=0;$<W;$++){let b=j[$];bt(b[0]+P*u,b[1]+P*u,b[2]+P*u)}}n.addGroup(F,s.length/3-F,0)}function vt(){let F=s.length/3,$=0;It(et,$),$+=et.length;for(let b=0,T=I.length;b<T;b++){let R=I[b];It(R,$),$+=R.length}n.addGroup(F,s.length/3-F,1)}function It(F,$){let b=F.length;for(;--b>=0;){let T=b,R=b-1;R<0&&(R=F.length-1);for(let U=0,D=u+m*2;U<D;U++){let Y=P*U,J=P*(U+1),x=$+T+Y,v=$+R+Y,N=$+R+J,tt=$+T+J;Pt(x,v,N,tt)}}}function ht(F,$,b){c.push(F),c.push($),c.push(b)}function bt(F,$,b){Ct(F),Ct($),Ct(b);let T=s.length/3,R=w.generateTopUV(n,s,T-3,T-2,T-1);V(R[0]),V(R[1]),V(R[2])}function Pt(F,$,b,T){Ct(F),Ct($),Ct(T),Ct($),Ct(b),Ct(T);let R=s.length/3,U=w.generateSideWallUV(n,s,R-6,R-3,R-2,R-1);V(U[0]),V(U[1]),V(U[3]),V(U[1]),V(U[2]),V(U[3])}function Ct(F){s.push(c[F*3+0]),s.push(c[F*3+1]),s.push(c[F*3+2])}function V(F){r.push(F.x),r.push(F.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return A0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new wa[s.type]().fromJSON(s)),new i(n,t.options)}},w0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],u=t[s*3+1];return[new Rt(r,o),new Rt(a,c),new Rt(l,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],d=t[n*3+2],p=t[s*3],h=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Rt(o,1-c),new Rt(l,1-d),new Rt(p,1-g),new Rt(_,1-f)]:[new Rt(a,1-c),new Rt(u,1-d),new Rt(h,1-g),new Rt(m,1-f)]}};function A0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Cr=class i extends Ce{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],d=t,p=(e-t)/s,h=new G,g=new Rt;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let f=r+m/n*o;h.x=d*Math.cos(f),h.y=d*Math.sin(f),c.push(h.x,h.y,h.z),l.push(0,0,1),g.x=(h.x/e+1)/2,g.y=(h.y/e+1)/2,u.push(g.x,g.y)}d+=p}for(let _=0;_<s;_++){let m=_*(n+1);for(let f=0;f<n;f++){let w=f+m,y=w,M=w+n+1,H=w+n+2,L=w+1;a.push(y,M,L),a.push(M,H,L)}}this.setIndex(a),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(l,3)),this.setAttribute("uv",new ae(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Rr=class i extends Ce{constructor(t=new Je([new Rt(0,.5),new Rt(-.5,-.5),new Rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new ae(s,3)),this.setAttribute("normal",new ae(r,3)),this.setAttribute("uv",new ae(o,2));function l(u){let d=s.length/3,p=u.extractPoints(e),h=p.shape,g=p.holes;Kn.isClockWise(h)===!1&&(h=h.reverse());for(let m=0,f=g.length;m<f;m++){let w=g[m];Kn.isClockWise(w)===!0&&(g[m]=w.reverse())}let _=Kn.triangulateShape(h,g);for(let m=0,f=g.length;m<f;m++){let w=g[m];h=h.concat(w)}for(let m=0,f=h.length;m<f;m++){let w=h[m];s.push(w.x,w.y,0),r.push(0,0,1),o.push(w.x,w.y)}for(let m=0,f=_.length;m<f;m++){let w=_[m],y=w[0]+d,M=w[1]+d,H=w[2]+d;n.push(y,M,H),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return C0(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function C0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ti=class i extends Ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new G,p=new G,h=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){let w=[],y=f/n,M=0;f===0&&o===0?M=.5/e:f===n&&c===Math.PI&&(M=-.5/e);for(let H=0;H<=e;H++){let L=H/e;d.x=-t*Math.cos(s+L*r)*Math.sin(o+y*a),d.y=t*Math.cos(o+y*a),d.z=t*Math.sin(s+L*r)*Math.sin(o+y*a),g.push(d.x,d.y,d.z),p.copy(d).normalize(),_.push(p.x,p.y,p.z),m.push(L+M,1-y),w.push(l++)}u.push(w)}for(let f=0;f<n;f++)for(let w=0;w<e;w++){let y=u[f][w+1],M=u[f][w],H=u[f+1][w],L=u[f+1][w+1];(f!==0||o>0)&&h.push(y,M,L),(f!==n-1||c<Math.PI)&&h.push(M,H,L)}this.setIndex(h),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(_,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var $e=class i extends Ce{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new G,d=new G,p=new G;for(let h=0;h<=n;h++)for(let g=0;g<=s;g++){let _=g/s*r,m=h/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),p.subVectors(d,u).normalize(),c.push(p.x,p.y,p.z),l.push(g/s),l.push(h/n)}for(let h=1;h<=n;h++)for(let g=1;g<=s;g++){let _=(s+1)*h+g-1,m=(s+1)*(h-1)+g-1,f=(s+1)*(h-1)+g,w=(s+1)*h+g;o.push(_,m,w),o.push(m,f,w)}this.setIndex(o),this.setAttribute("position",new ae(a,3)),this.setAttribute("normal",new ae(c,3)),this.setAttribute("uv",new ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ir=class extends pi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Il,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function tr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function R0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var es=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ia=class extends es{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hc,endingEnd:hc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case uc:r=t,a=2*e-n;break;case fc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case uc:o=t,c=2*n-e;break;case fc:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,h=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,f=-p*m+2*p*_-p*g,w=(1+p)*m+(-1.5-2*p)*_+(-.5+p)*g+1,y=(-1-h)*m+(1.5+h)*_+.5*g,M=h*m-h*_;for(let H=0;H!==a;++H)r[H]=f*o[u+H]+w*o[l+H]+y*o[c+H]+M*o[d+H];return r}},Pa=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),d=1-u;for(let p=0;p!==a;++p)r[p]=o[l+p]*d+o[c+p]*u;return r}},La=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},gn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=tr(e,this.TimeBufferType),this.values=tr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:tr(t.times,Array),values:tr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new La(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ia(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case or:e=this.InterpolantFactoryMethodDiscrete;break;case sa:e=this.InterpolantFactoryMethodLinear;break;case Hr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return or;case this.InterpolantFactoryMethodLinear:return sa;case this.InterpolantFactoryMethodSmooth:return Hr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&R0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Hr,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*n,p=d-n,h=d+n;for(let g=0;g!==n;++g){let _=e[d+g];if(_!==e[p+g]||_!==e[h+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,p=o*n;for(let h=0;h!==n;++h)e[p+h]=e[d+h]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=sa;var _i=class extends gn{constructor(t,e,n){super(t,e,n)}};_i.prototype.ValueTypeName="bool";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=or;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends gn{};Da.prototype.ValueTypeName="color";var Ua=class extends gn{};Ua.prototype.ValueTypeName="number";var Na=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)De.slerpFlat(r,0,o,l-a,o,l,c);return r}},Pr=class extends gn{InterpolantFactoryMethodLinear(t){return new Na(this.times,this.values,this.getValueSize(),t)}};Pr.prototype.ValueTypeName="quaternion";Pr.prototype.InterpolantFactoryMethodSmooth=void 0;var vi=class extends gn{constructor(t,e,n){super(t,e,n)}};vi.prototype.ValueTypeName="string";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=or;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends gn{};Fa.prototype.ValueTypeName="vector";var Oa=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,p=l.length;d<p;d+=2){let h=l[d],g=l[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null}}},I0=new Oa,Ba=class{constructor(t){this.manager=t!==void 0?t:I0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ba.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lr=class extends Ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Dr=class extends Lr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},xo=new me,dl=new G,pl=new G,za=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ss,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;dl.setFromMatrixPosition(t.matrixWorld),e.position.copy(dl),pl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pl),e.updateMatrixWorld(),xo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ka=class extends za{constructor(){super(new $i(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ur=class extends Lr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new ka}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ec="\\[\\]\\.:\\/",P0=new RegExp("["+ec+"]","g"),nc="[^"+ec+"]",L0="[^"+ec.replace("\\.","")+"]",D0=/((?:WC+[\/:])*)/.source.replace("WC",nc),U0=/(WCOD+)?/.source.replace("WCOD",L0),N0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nc),F0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nc),O0=new RegExp("^"+D0+U0+N0+F0+"$"),B0=["material","materials","bones","map"],Va=class{constructor(t,e,n){let s=n||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(P0,"")}static parseTrackName(t){let e=O0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);B0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=Va;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var q0=new Float32Array(1);var ml=new me,Nr=class{constructor(t,e,n=0,s=1/0){this.ray=new ur(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ms,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ml.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ml),this}intersectObject(t,e=!0,n=[]){return Ha(t,this,n,e),n.sort(gl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ha(t[s],this,n,e);return n.sort(gl),n}};function gl(i,t){return i.distance-t.distance}function Ha(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Ha(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ga}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ga);var kr=Object.freeze({low:{name:"\u4F4E",maxPixels:85e4,dpr:1,shadow:1024,samples:0,ao:0,detail:18},medium:{name:"\u4E2D",maxPixels:165e4,dpr:1.35,shadow:2048,samples:0,ao:3,detail:36},high:{name:"\u9AD8",maxPixels:31e5,dpr:1.75,shadow:3072,samples:2,ao:6,detail:62}});function ic(i,t,e){let n=Object.hasOwn(kr,i)?i:t?"medium":"high";return e<3072?"low":n}function Gl(i,t,e,n,s){return Math.min(n,i.dpr,Math.sqrt(i.maxPixels/(t*e)),s/Math.max(t,e))}function Wl(i,t,e){let n=e?30:60;return t<n*.79?Math.max(.6,i-.14):t>n*.95?Math.min(1,i+.07):i}function Xl(i){let t={alpha:!1,antialias:!1,depth:!0,stencil:!1,powerPreference:"high-performance"};try{let e=i.getContext("webgl2",t);if(e&&!e.isContextLost())return e}catch{}try{return i.getContext("webgl2")}catch{return null}}function Cs(i){document.body.classList.remove("clean","compare","bird","locked"),document.body.classList.add("fallback");let t=document.getElementById("guide");t.open&&t.close(),document.getElementById("loading").hidden=!0;let e=document.getElementById("offline");e.hidden=!1,document.getElementById("reason").textContent=i;let n=[["\u90F5\u653F\u7E3D\u5C40","start"],["\u906E\u6253\u9053\u53E3","chater"],["\u535C\u516C\u78BC\u982D","pier"]],s=document.getElementById("still"),r=document.getElementById("stillViews");r.replaceChildren();for(let[o,a]of n){let c=document.createElement("button");c.textContent=o,c.onclick=()=>{s.src="./dist/"+a+".webp",s.alt=o+"\u8857\u666F\u6A21\u578B\u622A\u5716";for(let l of r.children)l.setAttribute("aria-pressed",String(l===c))},r.append(c)}r.firstChild.click(),document.getElementById("retry").onclick=()=>{let o=new URL(location.href);o.searchParams.set("quality","low"),location.replace(o.href)}}function z0(){let t=new Uint8Array(1048576),e=487231,n=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,s=new Float32Array(512*512);for(let a=0;a<s.length;a++)s[a]=n()-.5;function r(a,c,l,u=1){let d=a-1,p=a/u-1;for(let h=0;h<512;h++){let g=h*a/(512*u),_=Math.floor(g),m=g-_,f=(_&p)*512,w=(_+1&p)*512;for(let y=0;y<512;y++){let M=y*a/512,H=Math.floor(M),L=M-H,A=H&d,z=H+1&d,C=(s[f+A]*(1-L)+s[f+z]*L)*(1-m)+(s[w+A]*(1-L)+s[w+z]*L)*m,S=4*(h*512+y)+l;t[S]=Math.min(255,Math.max(0,t[S]+Math.round(c*C)))}}}t.fill(128);for(let a=0;a<7;a++)r(8<<a,100*Math.pow(.81,a),0),r(8<<a,89*Math.pow(.86,a),1,8);r(512,205,2),r(128,98,2),r(32,160,3),r(64,111,3);let o=new Qi(t,512,512);return o.wrapS=o.wrapT=Dn,o.magFilter=tn,o.minFilter=yl,o.generateMipmaps=!0,o.needsUpdate=!0,o}var Yl=z0();function k0({data:i,width:t}){let e=new Uint8Array(i.length),n=o=>i[o]*.55+i[o+2]*.26+i[o+3]*.19,s=(o,a)=>4*((a+t)%t*t+(o+t)%t);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let c=s(a,o),l=n(c),u=n(s(a-1,o)),d=n(s(a+1,o)),p=n(s(a,o-1)),h=n(s(a,o+1));e[c]=Math.min(255,Math.max(0,128+(u-d)*.6)),e[c+1]=Math.min(255,Math.max(0,128+(p-h)*.6)),e[c+2]=Math.min(255,111+.58*i[c]+.23*i[c+1]),e[c+3]=255-Math.min(90,Math.max(0,(u+d+p+h)*.25-l)*1.6)}let r=new Qi(e,t,t);return r.wrapS=r.wrapT=Dn,r.magFilter=tn,r.minFilter=In,r.generateMipmaps=!0,r.needsUpdate=!0,r}var V0=k0(Yl.image),ql=`
varying vec3 surface;
varying vec3 facing;
varying vec2 edgeUV;
varying float variation;
`,H0=`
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
`,G0=`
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
    diffuseColor.rgb=mix(vec3(.023,.124,.133),vec3(.096,.245,.25),ripple);
    totalEmissiveRadiance=vec3(.22,.36,.47)*shine*(.64+.55*stain.r)+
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
`,W0=`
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
`;function yi(i="STONE",t=null){let e=i==="RAIL"||i==="METAL",n=i==="PANE"?.16:i==="SEA"?.29:e?.46:i==="TIMBER"?.68:.86,s=new Ir({map:t,roughness:n,metalness:e?.54:0});return s.defines={...s.defines,[i]:1},s.onBeforeCompile=r=>{r.uniforms.patina={value:Yl},r.uniforms.relief={value:V0},r.vertexShader=ql+r.vertexShader.replace("#include <project_vertex>",`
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
`+H0+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+G0).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+W0).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor=clamp(roughnessFactor*(.55+.58*materialSample.b)-glossPatch*.59,.09,1.);
      `).replace("#include <aomap_fragment>",`
        #include <aomap_fragment>
        reflectedLight.indirectDiffuse*=mix(.58,1.,materialSample.a)*(1.-.18*jointDepth);
      `)},s}function sc(i,t){let e=new Ki(1,1,Nn),n=new pn(1,1,{depthTexture:e,samples:Math.min(t.samples,i.capabilities.maxSamples)});n.texture.colorSpace=Oe;let s={film:{value:1},picture:{value:n.texture},depth:{value:e},pixel:{value:new Rt},range:{value:new Rt},aerial:{value:0}},r=new ji,o=new $i(-1,1,1,-1,0,1);r.add(new Se(new yn(2,2),new Ze({defines:{AO_SAMPLES:t.ao},uniforms:s,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
      }`})));let a=new Rt,c=(l,u,d,p)=>{i.getDrawingBufferSize(a),n.setSize(a.x,a.y),s.film.value=d?1:0,s.aerial.value=p?1:0,s.pixel.value.set(1/a.x,1/a.y),s.range.value.set(u.near,u.far),i.setRenderTarget(n),i.render(l,u),i.setRenderTarget(null),i.render(r,o)};return c.dispose=()=>{n.dispose(),e.dispose(),r.children[0].geometry.dispose(),r.children[0].material.dispose()},c}function Zl({box:i,rod:t,panel:e,texture:n}){let s=3521,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,o=n(1536,1024,c=>{let l=["#563831","#5c613c","#725543","#274542","#783d29","#95724a","#c2ab80","#624937"];for(let u=0;u<6;u++){c.save(),c.translate(u%3*512,Math.floor(u/3)*512),c.fillStyle="#221e1c",c.fillRect(0,0,512,512);for(let d=0;d<9;d++)c.fillStyle=d%2?"#3c2e25":"#312820",c.fillRect(24+d*52,16,50,480);for(let d=135;d<500;d+=108){for(let p=30;p<445;){let h=16+r()*37,g=30+r()*52;c.fillStyle=l[Math.floor(r()*8)],c.fillRect(p,d-g,h,g),(u===0||u===2)&&(c.fillRect(p+h*.28,d-g-14,h*.44,19),c.fillStyle="#997549",c.fillRect(p+h*.23,d-g-17,h*.54,7)),c.fillStyle="#e1cf9c",c.fillRect(p+3,d-g*.72,h-6,g*.4),c.fillStyle="#523322",c.fillRect(p+5,d-g*.58,h-10,2),c.fillStyle="#ffedc54d",c.fillRect(p+1,d-g,3,g),p+=h+4+r()*6}c.fillStyle="#281e18",c.fillRect(12,d,488,17),c.fillStyle="#9b6f48",c.fillRect(12,d,488,5)}if(u===1||u===3||u===4){c.save(),c.translate(107+r()*42,76),c.rotate((r()-.5)*.044),c.fillStyle="#eee0b9",c.fillRect(0,0,255,321),c.fillStyle=u===1?"#709295":"#ae7556",c.fillRect(9,9,237,238),c.fillStyle="#ecd89d",c.beginPath(),c.arc(158,93,48,0,Math.PI*2),c.fill(),c.fillStyle="#2a5c5d",c.fillRect(9,201,237,46),c.fillStyle="#263237",c.beginPath(),c.moveTo(24,161),c.lineTo(227,187),c.lineTo(207,207),c.lineTo(60,211),c.fill(),c.fillStyle="#ede2be",c.fillRect(66,139,117,23);for(let d=0;d<3;d++)c.fillStyle="#973e2a",c.fillRect(88+d*28,109,16,30),c.fillStyle="#2d2920",c.fillRect(88+d*28,109,16,8);c.textAlign="center",c.fillStyle="#352d27",c.font="bold 28px Georgia",c.fillText("HONG KONG",127,283,221),c.fillRect(35,296,185,3),c.restore()}c.fillStyle="#8cabb01b",c.fillRect(4,4,504,504),c.restore()}}),a=yi("LETTERING",o);return function(l,u,d,p=0){let _=d*.79,w=e(l,1.72,u,_,1.65,a).geometry.attributes.uv;for(let y=0;y<w.count;y++)w.setXY(y,(p%3+.01+w.getX(y)*.98)/3,(1-Math.floor(p/3)+.01+w.getY(y)*.98)/2);for(let y of[-1,1])i(l+y*_*.5,1.75,u+.047,.088,1.91,.123,5782829),i(l,1.74+y*.874,u+.035,_+.15,.105,.164,9598033),i(l+y*_*.244,1.75,u+.042,.038,1.71,.069,5782829);i(l,.79,u+.08,_+.165,.129,.335,5782829),i(l,1.76,u+.036,.048,1.783,.099,9598033);for(let y=0;y<5;y++)i(l+_*(y-2)*.18,2.98,u+.036,.021,.71,.099,9598033);t(l-_*.5,2.624,u+.12,l+_*.5,2.624,u+.12,.024,9598033)}}function Jl({frame:i,add:t,box:e,rod:n,post:s,label:r,solid:o,ball:a}){i(4.82,-4.22,.93),o(0,0,.54,.54);let d=[[0,.289],[.12,.289],[.16,.263],[.25,.25],[1.25,.25],[1.28,.285],[1.34,.285],[1.35,.32],[1.407,.297],[1.45,.161],[1.46,0]];t(new Mn(d.map(([p,h])=>new Rt(h,p)),28),10038562,0,.132,0,1,1,1),s(0,.288,0,.29,.32,3158833);for(let[p,h,g]of[[.448,.277,.048],[1.383,.263,.041],[1.508,.32,.029]])s(0,p,0,h,g,10038562);e(0,1.263,.241,.386,.082,.057,2761761),e(0,1.331,.262,.438,.044,.135,10038562,.26),e(0,1.051,.252,.182,.244,.025,9598033),r(0,1.052,.27,.167,.201,"POST",15063747,3158833),r(0,.761,.267,.283,.072,"POST OFFICE",10038562,15187319,0,!1,!1);for(let p of[-1,1]){n(.156*p,.502,.19,.156*p,1.169,.19,.015,7416091);for(let h of[.623,1.095])a(.152*p,h,.214,.024,.024,.022,9598033)}for(let[p,h,g]of[[5.86,22,0],[20.13,24.63,0],[5.84,42.6,0],[20.14,63.2,0],[5.85,81.4,0],[18.65,-2.31,0],[5.86,-6,0],[-5.98,4.85,1.57],[28.29,17.14,1.57],[36.07,17.14,1.57]]){i(p,h,g),e(0,.009,0,.424,.02,.727,2630689);for(let _ of[-1,1])e(_*.21,.019,0,.043,.024,.799,3158833);for(let _=-5;_<=5;_++)e(0,.018,_*.069,.407,.019,.033,6577490)}i();for(let[p,h]of[[7.73,17.14],[22.77,13.47],[9.52,48.1],[16.75,4.61],[15.91,-35.4],[16.95,83.1]]){s(p,.009,h,.376,.019,3158833),s(p,.018,h,.34,.01,6314576);for(let g=-5;g<=5;g++)e(p,.026,h+g*.054,2*Math.sqrt(.104-(g*.054)**2),.009,.021,3158833)}for(let p=0;p<23;p++)for(let h of[14.12,16.82])e(6.16+p*.614,.012,h,.118,.021,.096,13616043);for(let p of[-34,-15,5.04,21,41,61])for(let h of[8.18,11.14]){let g=p===21?18.9+(h-6.55)*2.1/11.381:p;s(g,6.057,h,.046,.167,3158833);for(let _ of[-1,1])n(g,6.118,h,g+_*.281,5.998,h,.012,3158833);for(let _=0;_<3;_++)s(g,6.106+_*.035,h,.068,.018,12563871)}for(let p of[5.04,21])for(let h of[17.93])s(p,4.94,h,.11,.111,9598033),n(p,6.27,h,p,5.66,h-1.03,.023,3158833),a(p,5.57,h-1.03,.29,.317,.29,16773573),s(p,5.735,h-1.03,.218,.053,3158833);i()}function $l({frame:i,box:t,ball:e,post:n,rod:s,solid:r,label:o,arch:a,windowBay:c,add:l,railing:u,prism:d,sectionName:p}){let{PI:h,sin:g,cos:_}=Math,m=h/2,f=15063748,w=15722712,y=11708307,M=11903367,H=9598033,L=4340276,A=5848108,z=2372401,C=2704201,S=6577751,I=new ts(1,24,0,h),rt=new Cr(.86,1,24,1,0,h);function j(T,R,U,D,Y=1){t(T,R-.16*Y,U,D,.22*Y,.47*Y,y),t(T,R-.03*Y,U+.052*Y,D+.04,.114*Y,.61*Y,w),t(T,R+.106*Y,U+.071*Y,D+.088,.17*Y,.77*Y,f)}function et(T,R,U,D,Y,J=0,x=f){t(T,J+D/2,R-.154,U-.055,D,.38,8747366);for(let v=0;v<Y;v++)t(T,J+(v+.5)*D/Y,R,U,D/Y-.024,.312,v%4===2?x:14076857)}function Q(T,R,U,D,Y,J=2){t(T,R,U,D+.233,Y+.284,.194,y),t(T,R,U+.101,D,Y,.147,L),t(T,R,U+.184,D-.139,Y-.134,.025,C);for(let x=1;x<J;x++)t(T+D*(x/J-.5),R,U+.219,.046,Y,.065,A);for(let x of[-.073,.23])t(T,R+Y*x,U+.231,D,.053,.085,L);t(T,R-Y*.5-.074,U+.127,D+.363,.158,.37,f)}function P(T,R,U,D,Y=.81){for(let x of[.087,.7,.99])t(T,R+Y*x,U,D,.047,.065,z);let J=Math.round(D/.19);for(let x=0;x<=J;x++)t(T+D*(x/J-.5),R+.49*Y,U,x%5?.023:.046,Y,.034,z)}function W(T,R,U,D,Y,J=!1){if(J&&l(I,C,T,R,U-.053,D,D,1),l(rt,Y,T,R,U+.051,D*1.146,D*1.146,1),t(T,R+D*1.081,U+.093,.243,.402,.147,w),J)for(let x=1;x<6;x++)s(T,R,U,T+D*_(h*x/6),R+D*g(h*x/6),U,.019,L)}function B(T,R,U,D=4.37){t(T,D*.5,R,U,D,.2,A);for(let Y of[-1,1]){let J=T+Y*U*.247;t(J,D*.525,R+.106,U*.456,D*.844,.052,C),t(J,.52,R+.127,U*.465,.674,.135,5782829),t(J,D*.765,R+.171,U*.47,.091,.092,H),t(J,D*.86,R+.172,.048,D*.196,.09,H),s(T+Y*.11,1.016,R+.228,T+Y*.11,1.56,R+.228,.021,H)}for(let Y of[-1,0,1])t(T+Y*U*.487,D*.498,R+.103,.098,D,.211,A);t(T,.169,R+.167,U+.087,.205,.388,y)}function q(T,R,U,D,Y){a(T,R,U-.201,D,.558,Y),W(T,R,U+.065,D,y);for(let J of[-1,1])t(T+J*D,R-.087,U,.481,.192,.766,w),t(T+J*D,R-.257,U,.419,.11,.62,y)}function it(T,R,U,D,Y,J){t(T,R,U+Y*.5,D,.126,Y,J,.077),t(T,R-.216,U+Y,D,.292,.066,J);for(let x of[-1,1])s(T+x*D*.423,R+1.425,U,T+x*D*.423,R-.085,U+Y,.019,z)}function nt(T,R,U,D,Y,J){i(),t(T,D*.5,R,U,D,Y,J),r(T,R,U,Y),t(T,D+.067,R,U+.045,.14,Y+.05,S);for(let x=0;x<Math.floor(U/1.6);x++)t(T-U/2+.48+1.6*x,D+.148,R,.043,.038,Y-.333,M);for(let x of[-1,1]){let v=T+x*U*.257;t(v,D+.533,R,3.39,.868,Y*.478,M);for(let N of[-1,1]){t(v+N*.88,D+1.169,R,1.92,.105,Y*.502,7827556,0,0,-.322*N);for(let tt=-1;tt<=1;tt++)t(v+N*1.69,D+.556,R+tt*Y*.141,.044,.482,Y*.093,C)}t(v+.669,D+1.014,R-.367*Y,.903,1.776,1.28,y),t(v+.669,D+1.957,R-.367*Y,1.136,.105,1.421,f)}for(let x of[-1,1])t(T+x*(U/2-.088),D+.332,R,.202,.636,Y,y),t(T,D+.332,R+x*(Y/2-.089),U,.635,.207,y)}function dt(T,R,U,D,Y,J){i(T,R);let x=[[.998,0],[1,.069],[.99,.195],[.947,.338],[.878,.481],[.72,.69],[.55,.818],[.321,.924],[.099,.993],[0,1]];l(new Mn(x.map(([v,N])=>new Rt(v*D,N*Y)),32),J,0,U,0,1,1,1);for(let v=0;v<12;v++)for(let N=0;N<8;N++){let tt=v*h/6,[lt,mt]=x[N],[wt,ut]=x[N+1];s(lt*D*g(tt),U+Y*mt,lt*D*_(tt),wt*D*g(tt),U+Y*ut,wt*D*_(tt),.038,y)}n(0,U+Y+.087,0,.213,.191,H),n(0,U+Y+.438,0,.041,.738,z),e(0,U+Y+.797,0,.23,.26,.23,H)}p("alexandra");let At=.49,ct=52.5,vt=.5,It=3.8,ht=vt-It*_(At),bt=ct-It*g(At),Pt=100,Ct=ht-(Pt-bt)*Math.tan(At);d([[bt,ht+1.57],[Pt,Ct+1.57],[Pt,2.74],[ct,2.74],[ct-2.42,.65]],0,21.74,12826274);function V(T,R,U,D){let Y=R*.406;t(T,10.995,-1.832,R+.052,21.83,.443,8879213),B(T,-1.512,R-.27,4.657),et(T-R/2,-.084,R-2*Y,3.5,9),q(T,3.414,0,Y,f),t(T,4.871,-.195,R+.032,.887,.502,f);for(let J=0;J<4;J++){let x=5.18+J*4.177;if(t(T,x-.064,-.821,R+.044,.188,2.154,f),j(T,x,0,R,.812),t(T-R*.5,x+2.021,-.098,.487,4.189,.58,f),t(T-R*.5,x+.486,-.076,.628,.883,.662,y),t(T-R*.5,x+3.146,.038,.592,.226,.693,w),J>=2){let v=J===3?2:1;for(let N=0;N<v;N++){let tt=T+((N+.5)/v-.5)*R;a(tt,x+2.827,-.16,R/(2*v),.51,f,v===2?1:.598),v===2&&W(tt,x+2.827,.116,R/(2*v),w)}v===2&&n(T,x+1.46,0,.102,2.93,f)}else t(T,x+3.696,-.125,R,.823,.536,f);Q(T,x+1.847,-1.586,R*.712,2.806,3),J===0||J===2?P(T,x+.048,.098,R-.407):t(T,x+.326,-.063,R,.596,.394,f)}j(T,21.88,.065,R,1.25),t(T,22.444,-.121,R+.028,.939,.3,f),t(T,22.46,.037,R*.816,.516,.058,y);for(let J=-2;J<=2;J++)t(T+J*R*.154,22.476,.076,.092,.543,.077,w);t(T,22.973,-.112,R+.128,.138,.569,w),!U&&D%4===1&&(it(T,3.672,.057,R*.92,1.31,11772804),t(T,23.648,-1.851,.991,3.693,1.023,10451298),t(T,25.59,-1.851,1.226,.212,1.246,y))}let F=(h-At)/3;for(let T=0;T<3;T++){let R=-(T+.5)*F,U=2*It*g(F/2),D=It*_(F/2);i(ct+g(R)*D,vt+_(R)*D,R),V(0,U,!0,T),o(0,4.79,.264,U+.264,.543,"A. S. WATSON  &  Co.   CHEMISTS",4670779,w,0,!1,!1,[2-T,3]),o(0,9.052,.367,U+.335,.48,"ALEXANDRA    BUILDING",f,L,0,!1,!1,[2-T,3]),T===1&&o(0,3.395,-1.217,1.96,.422,"GRAYS  SHOPS",z,f)}for(let[T,R,U,D,Y]of[[ct,4.3,0,1,12],[bt,ht,h+At,-1,14]]){i(T,R,U);let J=(Pt-T)/(Y*Math.abs(_(U)));for(let x=0;x<Y;x++)V(D*(x+.5)*J,J,!1,x);o(D*3.974,4.738,.241,7.64,.713,"A. S. WATSON & Co.   CHEMISTS",z,w)}i(ct,vt),l(new ze(1.456,3.687,3.249,16),7759962,0,24.124,0,1,1,1);for(let[T,R,U,D]of[[22.481,3.64,.318,f],[25.704,1.627,.38,f],[26.072,1.378,.446,y],[26.392,1.51,.214,w],[28.733,1.269,.309,f],[28.941,1.387,.174,w]])n(0,T,0,R,U,D);for(let T=0;T<8;T++)n(1.053*g(T*h/4),27.565,1.053*_(T*h/4),.132,2.28,f);dt(ct,vt,29,1.211,1.16,5793895),p("pedder"),nt(-16.4,60.5,35.04,35.4,14.99,12497816),i(3,60.5,m),r(0,-.749,15,1.986),t(0,19.922,-1.307,14.965,30.91,1.615,14208699);for(let T=-1;T<=1;T++){let R=4.807*T,U=T?3.19:4.049,D=T?1.39:1.964;B(R,-1.524,U+.51),q(R,3.657,0,D,14274237),t(R,5.623,-.116,4.829,T?1.239:.654,.587,f);for(let Y=0;Y<7;Y++){let J=6.021+Y*3.862;Q(R,J+1.751,-.435,U,2.774,T?3:4),(Y===0||Y===1||Y===5)&&P(R,J+.237,-.109,U,.754),Y===5&&W(R,J+2.473,-.15,U*.452,f,!0),Y>0&&Y<5&&t(R,J-.009,-.236,U+.278,.662,.582,13483946)}for(let Y of[-1,1]){let J=R+Y*(U*.5+.334);et(J,0,.628,9.85,22),t(J,20.166,-.119,.616,20.553,.764,f);for(let x=-2;x<=2;x++)t(J+x*.109,21.86,.28,.046,14.36,.066,w);t(J,29.256,-.013,.898,.309,.923,w),t(J,29.012,-.023,.76,.16,.798,M)}}for(let T of[-1,1]){et(T*7.123,0,.806,9.815,22),et(T*2.401,.019,.964,5.744,13),t(T*7.073,19.933,-.15,.823,20.24,.759,f),n(T*2.287,11.958,.496,.279,4.158,w),n(T*2.287,9.988,.496,.416,.382,y);for(let R=0;R<3;R++)n(T*2.287,13.716+.139*R,.496,.285+.056*R,.146,f);t(T*2.257,9.323,.281,.72,1.274,.846,y)}for(let T of[5.973,9.819,29.873,33.394,35.455])j(0,T,.104,15,1.28);j(0,14.077,.436,5.626,1.094);let $=new Je;$.moveTo(-2.967,0),$.lineTo(0,1.16),$.lineTo(2.967,0),$.closePath(),l(new mn($,{depth:.36,bevelEnabled:!1}),y,0,14.236,.157,1,1,1);for(let T of[-1,1])t(1.501*T,14.818,.495,3.348,.203,.698,w,0,0,-T*.373);for(let T=-8;T<=8;T++)t(T*.839,29.542,.374,.291,.394,.69,y);for(let T=-2;T<=2;T++)Q(T*2.686,34.43,-.443,1.516,1.202);o(0,5.868,.682,4.606,.469,"PEDDER  BUILDING",f,z),nt(-13.416,48.5,29.148,21.25,8.976,M),i(2.968,48.5,m),r(0,-.898,9,2.086);for(let T of[-3,0,3]){B(T,-1.594,2.866),q(T,3.262,0,1.25,y),et(T-1.5,0,.545,3.346,8);for(let R=0;R<4;R++){let U=4.77+R*4.118;t(T-1.5,U+2.057,-.141,.414,4.148,.669,f),a(T,U+2.593,-.31,1.5,.506,y,.846),c(T,U+1.691,-1.88,1.39,2.57,A,y,!0),P(T,U,.038,2.873),t(T,U-.139,-.863,3,.219,2.363,f)}}i(2.968,48.5,m),j(0,21.264,0,9.03,1.18),t(0,21.033,-.805,9.016,.31,2.049,f),et(4.43,0,.533,3.338,8),p("queen"),nt(-17.51,78.188,37.028,29.74,20.31,12300966),nt(41.54,76.41,32.92,24.66,24.78,12098691);function b(T,R,U,D,Y,J){i(T,R,U);let x=Y/D;r(0,-1.14,Y,2.61);let v=J?24.66:29.74;t(0,v/2+2.5,-.539,Y-.576,v-5,.543,J?10450269:13089700);for(let N=0;N<D;N++){let tt=x*(N+.5-D/2),lt=N===0&&(J&&U===0||!J&&U!==0)||N===D-1&&(!J&&U===0||J&&U!==0);B(tt,lt?-.498:-1.521,x-(lt?.958:.169),5.07),et(tt-x/2,-.048,.72,J?5.529:10.227,J?13:22),J?q(tt,3.872,-.032,x*.405,f):(t(tt,5.644,-.285,x,1.236,.541,f),P(tt,5.977,.146,x-.614));for(let mt=0;mt<(J?4:6);mt++){let wt=J?5.702+4.713*mt:6.26+3.866*mt;J?(Q(tt,wt+1.916,-.242,x*.671,2.899,3),et(tt-x/2,-.058,.636,4.7,11,wt,M),W(tt,wt+2.737,.047,x*.357,f,!0),t(tt,wt-.116,.186,x,.211,.775,f),P(tt,wt,.434,x-.305)):(Q(tt,wt+1.84,-.19,x*.686,2.634,3),t(tt-x*.5,wt+1.965,-.093,.611,3.925,.582,y),t(tt-x*.5,wt+1.967,.198,.421,3.915,.122,f),mt===4&&P(tt,wt+.026,.229,x-.477))}N%3===1&&it(tt,3.798,.056,x*.945,1.421,J?6701366:7042663)}for(let N of J?[5.541,15.066,24.607]:[6.113,10.198,25.67,29.74])j(0,N,.069,Y,1.223);u(0,v+.127,0,Y,f,!0)}b(3,79,m,5,22,!1),b(-16.55,90,0,9,39.1,!1),b(23,77,-m,6,26,!0),b(40.5,90,0,8,35,!0),i(3,90),et(0,0,.882,6.12,14),o(-4.12,5.426,.315,7.104,.852,"QUEEN'S  CAFETERIA",5452331,f),o(-10.64,5.419,.331,5.453,.879,"JIMMY'S  KITCHEN",3487538,f),o(.352,5.312,-6.514,7.211,.823,"CHINA  BUILDING",z,f,m),i(23,90),et(0,0,.861,5.844,13),o(-.577,4.15,-6.236,9.27,.869,"HONGKONG  HOTEL",4928299,w,-m),it(4.196,3.677,.224,7.772,1.967,6509893),nt(13,117,27.72,32.625,21.83,13616819),i(13,105,h),t(0,18.842,-.816,27.63,27.45,1.064,f);for(let T=-3;T<3;T++){let R=(T+.5)*4.216;B(R,-.824,3.794,5.134),et(R-2.09,-.053,.657,5.559,11);for(let U=0;U<5;U++){let D=7.121+U*3.788;Q(R,D,-.222,1.913,2.613),t(R-2.09,D,-.129,.471,3.806,.376,14207927),U===4&&t(R,D+1.586,.016,2.512,.195,.693,y)}}for(let T of[5.192,9.176,20.391,24.42,29.119,32.668])j(0,T,.063,27.956,1.262);for(let T of[-1,1]){et(T*13.176,0,1.301,24.409,52),Q(T*7.346,26.68,-.105,5.418,2.612,5),Q(T*8.375,30.761,-.175,4.12,1.893,4);for(let R of[4.056,10.732,12.72])n(T*R,26.722,.013,.247,4.389,f);for(let R=0;R<5;R++)t(T*(.9+R*2.416),23.86,.297,.363,.896,.681,y)}t(0,24.386,.202,25.978,.252,1.844,y),P(0,24.485,1.126,25.883),Q(0,25.606,-.157,3.608,2.109,3),W(0,26.497,.093,1.798,y,!0),Q(0,30.948,-.113,3.24,2.171,3),i(13,108.58);for(let[T,R,U,D]of[[32.742,3.963,.495,y],[34.564,3.54,3.394,f],[36.34,3.918,.442,w],[37.35,3.084,1.62,7628633],[38.283,3.314,.359,f]])n(0,T,0,R,U,D);for(let T=0;T<10;T++){i(13,108.58,T*h/5),t(0,34.59,3.555,.648,2.058,.183,C);for(let R of[-1,1])t(.463*R,34.59,3.556,.194,2.509,.276,w);t(0,35.72,3.56,1.272,.186,.364,w),n(0,37.428,3.064,.154,1.69,f)}dt(13,108.58,38.391,3.138,2.576,8556682);for(let T of[-1,1]){nt(13+T*33.5,117,38.5,21.5,22.6,y),i(13+T*33.5,105.56,h);for(let R=-4;R<=4;R++){B(R*4.166,-.085,3.812);for(let U=0;U<4;U++)Q(R*4.166,6.671+4.197*U,-.276,2.003,2.78)}for(let R of[4.629,12.948,21.459])j(0,R,-.02,38.534)}i(14.91,21.76),r(0,0,.904,.939),n(0,.079,0,.756,.174,y);for(let T=0;T<9;T++)n(0,.269+T*.269,0,T<4?.18:.096,.271,T%2?z:f);t(0,2.888,0,.503,1.129,.503,z);for(let T=0;T<4;T++){i(14.91,21.76,T*m);for(let R=0;R<3;R++){let U=3.222-R*.33;s(0,U,.24,0,U,.296,.126,1580572),s(0,U,.295,0,U,.307,.097,[10305843,11302978,3037766][R]),t(0,U+.123,.359,.283,.038,.269,z,.157)}}n(0,3.486,0,.346,.123,z),e(0,3.626,0,.337,.26,.337,z),i(15.51,94.458),r(0,0,1.96,1.96),n(0,.143,0,1.202,.286,y),n(0,1.547,0,.107,2.651,z),l(new ze(.159,1.445,.793,8),5658441,0,3.111,0,1,1,1);for(let T=0;T<8;T++)s(0,2.034,0,1.179*g(h*T/4),2.746,1.179*_(h*T/4),.033,z);e(0,3.584,0,.226,.31,.226,H),p("street"),i()}function Kl({add:i,rod:t,ball:e,post:n,box:s,frame:r,solid:o,shadeGround:a,sidewalk:c}){let l=C=>new Mn(C.map(([S,I])=>new Rt(I,S)),14),u=l([[0,.03],[.018,.064],[.07,.081],[.135,.091],[.181,.079],[.208,.057],[.234,0]]),d=l([[0,.09],[.04,.094],[.079,.085],[.11,.066],[.13,.018],[.132,0]]),p=l([[0,.187],[.065,.194],[.169,.162],[.31,.189],[.408,.207],[.443,.18],[.491,.082],[.523,.082],[.525,.061]]),h=l([[0,.26],[.016,.26],[.465,.206],[.75,.183],[.79,.166],[.79,0]]),g=l([[0,.078],[.012,.089],[.06,.083],[.084,.09],[.21,.079],[.38,.088],[.48,.081],[.49,.073]]),_=l([[0,.122],[.015,.13],[.165,.157],[.17,.163],[.184,.161],[.185,.141],[.008,.114],[.008,0]]),m=l([[0,.57],[.016,.574],[.11,.386],[.174,.2],[.213,.055],[.25,0]]),f=[15129804,2107441,16183775,4408387,14077369,3749938,15591379,10131598,16183258],w=[2565415,4342847,4799796,2368290],y=2432538,M=2170139,H=11835497,L=new G(0,1,0);function A(C,S,I,rt){r(C,S,I);let j=[12091224,13013616,11829598,11302228,13869434][rt%5],et=c(C,S),Q=et?.154:.014;o(0,0,.46,.46),a(C,S,1.14,1.54,Q+.009);let P=rt%3===1,W=P&&rt%2===1,B=P?.93:1+rt%4*.014,q=rt%4===0?.035:.103+.024*(rt%4),it=f[rt%f.length],nt=w[rt%4],dt=B*1.44+Q;i(p,it,0,Q+.872*B,0,1,B,.68);for(let At of[-1,1])s(At*.055,dt-.103,.078,.072,.09,.027,it,-.188,0,At*.432);n(0,dt-.047,.012,.061,.145,j),s(.014,Q+1.137*B,.122,.017,.4,.016,it);for(let At=0;At<4;At++)e(.018,Q+(1.07+At*.075)*B,.13,.014,.014,.009,M);P?i(h,it,0,Q+.17,0,1,B,.73):(i(g,nt,0,Q+.808*B,0,2.01,.214,1.28),n(0,Q+.912*B,0,.145,.027,3615780));for(let At of[-1,1]){let ct=.097*At,vt=new G(ct,Q+.073,q*At),It=new G(ct,Q+.466*B,.051+q*At*.52),ht=new G(ct,Q+.91*B,0);e(ct,Q+.054,q*At+.054,.117,.101,.267,y),e(ct,Q+.086,q*At-.016,.121,.112,.15,y);for(let[b,T]of[[vt,It],[It,ht]]){let R=T.clone().sub(b);i(g,P?M:nt,b.x,b.y,b.z,P?.75:1,R.length()/.48,1.11,new De().setFromUnitVectors(L,R.normalize()))}let bt=W&&At===1,Pt=-At*q*.57,Ct=Q+1.255*B,V=Ct-.278,F=bt?Ct-.112:V-.256,$=bt?.22:Pt+.074-At*q*.42;if(t(At*.174,Ct,0,At*.243,V,Pt,.068,it),e(At*.174,Ct,0,.139,.137,.143,it),e(At*.242,V,Pt,.123,.128,.127,it),t(At*.243,V,Pt,At*.251,F+.032,$,.052,it),e(At*.25,F,$,.066,.122,.085,j),bt){t(.25,F-.11,.219,.35,dt+.456,-.014,.012,5060384),i(m,rt%4===1?13741431:7419173,.35,dt+.421,-.015,1,1,1);for(let b=0;b<14;b++){let T=b*Math.PI/7;t(.35,dt+.61,-.015,.35+.56*Math.sin(T),dt+.423,-.015+.56*Math.cos(T),.006,7558451)}}if(At<0&&rt%4===2){i(_,H,-.314,F-.37,$,.78,1,1.26);for(let b=0;b<2;b++)t(-.257,F,$,-.32,F-.19,$+(b-.5)*.308,.009,5718316)}}!P&&rt%4===0&&(s(0,dt-.113,.133,.047,.082,.025,6897708),s(0,dt-.277,.14,.055,.27,.015,5518129,-.023)),!P&&rt%4===3&&(s(-.17,dt-.471,.09,.06,.63,.057,6768946,-.08,0,-.28),s(-.214,dt-.645,.103,.282,.21,.11,5782829),s(-.214,dt-.595,.171,.292,.109,.027,9598033)),i(u,j,0,dt,.017,1,1,1.14),i(d,M,0,dt+.14,-.004,1.012,.886,1.254);for(let At of[-1,1])e(At*.078,dt+.131,.012,.033,.071,.108,M);e(0,dt+.096,-.062,.158,.175,.089,M),e(0,dt+.096,.118,.028,.055,.038,j),e(0,dt+.077,.124,.031,.022,.026,j);for(let At of[-1,1])e(At*.089,dt+.095,.009,.03,.057,.038,j),e(At*.033,dt+.119,.111,.029,.011,.008,6769211),e(At*.033,dt+.117,.113,.021,.006,.006,13676437),e(At*.033,dt+.118,.116,.009,.008,.007,M),e(At*.034,dt+.135,.112,.037,.006,.008,4666666);if(e(0,dt+.051,.103,.044,.009,.008,8671555),e(0,dt+.048,.106,.031,.003,.006,6504498),P)e(0,dt+.123,-.119,.15,.147,.132,M);else if(rt%5!==0){let At=rt%4===0?3683377:13878174;n(0,dt+.177,0,.181,.016,At),n(0,dt+.219,0,.112,.081,At),e(0,dt+.248,0,.224,.083,.224,At),n(0,dt+.2,0,.114,.03,3813674)}}[[4.01,1.66,1.18],[2.53,3.13,.33],[3.3,3.41,-.43],[-1.226,3.86,1.336],[-3.484,3.58,-1.671],[-4.278,3.741,-1.39],[-6.44,3.66,.12],[-10.33,3.4,2.483],[-12.568,3.804,.58],[3.59,-2.77,1.09],[4.622,-5.26,3.05],[4.26,-6.11,.43],[3.55,-7.769,2.899],[4.932,-17.81,.36],[6.854,-20.348,2.864],[5.091,-26.489,3.543],[16.29,2.56,2.19],[17.64,2.24,-2.32],[18.843,1.34,-1.25],[18.923,-.06,3.263],[20.369,-3.328,2.842],[20.731,-5.48,2.63],[17.896,-15.36,.215],[18.95,-15.437,-.393],[2.13,11.684,.062],[1.67,10.857,.04],[-.092,11.87,2.91],[-2.15,10.44,.175],[5.143,7.119,-1.811],[8.961,-22,-.511],[15.65,-36,.041],[18.68,29.95,3.602],[18.06,30.03,3.16],[6.02,23.86,2.446],[5.42,26.16,2.91],[16.31,22.89,1.123],[15.95,20.28,.806],[12.336,34.296,1.664],[33.139,1.052,1.685],[32.375,1.649,1.611],[-16.22,6.52,1.45],[9.07,10.75,-.16],[9.05,11.82,-.4],[10.07,11.55,-.88],[10.86,10.77,.12],[5.05,-13.727,1.091],[4.38,-12.94,2.05],[3.81,-9.8,.684],[-7.278,3.46,1.36],[-7.668,4.036,2.77],[-14.193,3.303,.118],[26.2,5.13,-1.07],[26.63,4.39,-1.92],[28.353,3.483,1.502],[44.641,18.601,-1.765],[45.393,19.103,-1.611],[4.699,43.331,.44],[4.066,44.187,2.826],[4.604,51.501,.896],[4.072,54.17,1.302],[4.775,54.66,-.526],[4.551,63.62,.138],[4.5,64.591,2.634],[4.098,71.217,3.12],[21.541,57.853,-.6],[21.43,56.936,.347],[21.221,66.257,-2.796],[22.14,71.319,3.02],[17.481,77.428,-1.28],[16.459,77.333,-1.197],[14.194,77.247,1.157],[8.356,90.606,1.42],[9.516,90.689,1.601],[1.153,91.37,-1.736],[-4.81,91.19,1.339],[21.566,90.69,2.514],[22.411,90.964,-1.072],[23.643,91.545,1.899],[10.178,103.736,2.019],[9.31,103.576,2.681],[7.74,103.77,-1.851],[17.228,103.523,-1.68],[45.42,5.091,-1.202],[45.37,4.287,-1.181],[48.965,4.208,1.26],[51.17,5.17,.28],[54.22,5.039,1.322],[54.785,5.32,-1.774],[50.12,-3.64,-1.417],[41.293,-3.628,2.08],[39.262,-2.469,1.77],[57.294,-11.636,-1.09]].forEach(([C,S,I],rt)=>A(C,S,I,rt)),r()}function jl({frame:i,box:t,add:e,post:n,ball:s,rod:r,arch:o,label:a,solid:c,cone:l,sectionName:u}){let d=Math.PI,p=d/180,h=13221805,g=14998474,_=10392193,m=15524557,f=10048318,w=7762026,y=3157544,M=3687236,H=[.14,6.37,10.62,14.77,19.62],L=new $e(1,.123,6,28),A=new Mn([[.054,0],[.031,.095],[.061,.25],[.025,.388],[.026,.47],[.053,.55]].map(V=>new Rt(...V)),5),z=(V,F,$)=>new ze(V,F,$,8,1,!1,d/8),C=(V,F,$,b,T)=>e(L,T,V,F,$,b,b,b);function S(V,F,$,b){t(V,F+.063,$,b,.126,.206,h),t(V,F+.694,$,b,.092,.24,g),t(V,F+.77,$,b+.02,.049,.266,h);let T=Math.floor(b/.177);for(let R=0;R<T;R++)e(A,g,V+((R+.5)/T-.5)*b,F+.12,$,1,1,1);for(let R of[-1,1])t(V+R*(b-.132)/2,F+.378,$,.195,.76,.197,h)}let I=new Map;function rt(V,F,$,b,T,R=g,U=15){let D=[b.toFixed(3),T,U].join(":");if(!I.has(D)){let Y=[],J=[],x=[];for(let N=0;N<U;N++){let tt=N*d/U+.0025,lt=(N+1)*d/U-.0025,mt=b+T*(N===(U-1)/2?1.43:1),wt=Y.length/3;for(let ut of[0,.105])for(let[St,Xt]of[[b,tt],[mt,tt],[mt,lt],[b,lt]]){Y.push(St*Math.cos(Xt),St*Math.sin(Xt),ut);let Mt=.99-N*7%11*.016;x.push(Mt,Mt,Mt)}J.push(wt+4,wt+5,wt+6,wt+4,wt+6,wt+7);for(let ut=0;ut<4;ut++){let St=wt+ut,Xt=wt+(ut+1)%4;J.push(St,Xt,Xt+4,St,Xt+4,St+4)}}let v=new Ce;v.setAttribute("position",new ae(Y,3)),v.setAttribute("color",new ae(x,3)),v.setAttribute("uv",new ae(new Float32Array(Y.length/3*2).fill(.5),2)),v.setIndex(J),v.computeVertexNormals(),I.set(D,v)}e(I.get(D),R,V,F,$,1,1,1)}function j(V,F,$,b,T,R=M){t(V,F+T*.5,$,b,T,.17,y);for(let U of[-1,1]){t(V+U*b*.245,F+T*.53,$+.095,b*.432,T*.864,.086,R);for(let D of[.28,.63,.8])t(V+U*b*.245,F+D*T,$+.15,b*.441,.049,.061,y);t(V+U*b*.245,F+.116*T,$+.153,b*.42,T*.207,.069,5325107)}t(V,F+T+.075,$,b+.246,.15,.29,_)}function et(V,F,$,b){for(let[T,R,U]of[[-.185,1.06,.074],[-.105,1.18,.092],[0,1.39,.12],[.092,1.52,.076]])n(V,F+T,$,b*R,U,g);if(t(V,F+.167,$,b*3.04,.106,b*3,h),b>.19)for(let T=0;T<12;T++){let R=T*d/6;s(V+1.18*b*Math.sin(R),F-.064,$+1.18*b*Math.cos(R),.082,.152,.08,h)}}function Q(V,F,$,b,T,R){t(V,F+T/2,$,b,T,R,f);for(let U=.23;U<T-.1;U+=.598)t(V,F+U,$,b+.03,.103,R+.032,g);t(V,F+.122,$,b+.09,.225,R+.08,h),t(V,F+T-.055,$,b+.1,.107,R+.088,g)}function P(V,F,$,b){let T=b*.752,R=Math.atan(T/(b/2)),U=new Je;U.moveTo(-b/2,0),U.lineTo(b/2,0),U.lineTo(0,T),U.closePath(),e(new mn(U,{depth:.5,bevelEnabled:!1}),f,V,F,$-.5,1,1,1);for(let D of[-1,1])t(V+D*b*.25,F+T*.5,$,b*.92,.135,.22,h,0,0,-D*R),t(V+D*b*.455,F+.61,$,.219,1.3,.31,g),n(V+D*b*.455,F+1.47,$,.17,.37,h),s(V+D*b*.455,F+1.78,$,.264,.42,.264,h);t(V,F+1.71,$+.052,1.52,3.44,.395,g);for(let D of[-1,1])t(V+D*.771,F+1.62,$+.23,.176,3.24,.217,h),t(V+D*.75,F+2.85,$+.27,.31,.136,.26,m),t(V+D*.273,F+1.464,$+.268,.43,2.025,.087,y),s(V+D*.273,F+2.451,$+.27,.425,.498,.088,y),rt(V+D*.273,F+2.464,$+.295,.221,.088,m,9),t(V+D*.545,F+1.41,$+.32,.088,2.31,.091,h),t(V+D*.406,F+3.713,$+.18,1.13,.154,.481,g,0,0,-D*.54);C(V,F+2.89,$+.297,.178,h),s(V,F+2.89,$+.288,.279,.279,.053,y),t(V,F+3.29,$+.15,1.916,.184,.618,h),t(V,F+3.422,$+.184,2.091,.089,.7,m),n(V,F+4.03,$+.153,.071,.468,g),s(V,F+4.29,$+.153,.18,.22,.18,h)}function W(V){t(0,2.433,-.695,V*.81,4.524,.106,5322791),t(0,1.869,-.597,1.818,3.239,.116,3485224);for(let T of[-1,1]){let R=T*.432;t(R,1.829,-.523,.843,3.069,.095,6768946);for(let U=0;U<2;U++){let D=.708+.682*U;t(R,D,-.463,.694,.566,.067,4534309),t(R,D,-.422,.61,.488,.057,9860440),t(R,D,-.391,.549,.415,.029,6768946)}t(R,2.504,-.461,.681,1.423,.035,3687236);for(let U=-1;U<=1;U++)t(R,2.504+U*.363,-.426,.701,.038,.068,6768946);t(R,2.504,-.426,.036,1.435,.078,6768946),t(T*.909,1.878,-.487,.122,3.369,.246,6768946),t(T*.87,1.878,-.349,.033,3.369,.052,9860440),t(T*.105,1.427,-.451,.096,.437,.037,12293472),r(T*.105,1.29,-.378,T*.105,1.56,-.378,.021,12293472);for(let U of[1.29,1.56])r(T*.105,U,-.438,T*.105,U,-.369,.019,12293472)}for(let T of[3.469,3.572])t(0,T,-.461,2.013,.112,.259,9860440);o(0,3.59,-.558,.899,.154,6768946),s(0,3.606,-.536,1.761,1.758,.06,2704201),t(0,3.187,-.492,1.817,.749,.029,6768946),t(0,3.24,-.383,1.813,.216,.154,6768946);for(let T=0;T<=8;T++){let R=T*d/8;r(0,3.598,-.433,.901*Math.cos(R),3.598+.901*Math.sin(R),-.433,.022,9860440)}rt(0,3.597,-.466,.901,.101,6768946,13),s(0,3.61,-.406,.302,.285,.084,12293472),t(0,.195,-.42,2.033,.141,.99,_),t(0,.288,-.529,1.977,.089,.704,h)}function B(V,F){let b=6.044*Math.tan(d/8);i(V,F),e(z(2.48,2.48,21.38),3156515,0,10.73,0,1,1,1),c(0,0,5.75,5.75);for(let T=0;T<8;T++){let R=T*d/4;if(i(V+Math.sin(R)*3.022,F+Math.cos(R)*3.022,R),T<=2){W(b);for(let D=1;D<=3;D++){let Y=H[D],J=H[D+1]-Y;for(let x of[-1,1])t(x*.557,Y+J*.446,-.674,.081,J*.809,.129,4667949),D===3&&t(x*.302,Y+2.831,-.669,.502,3.83,.119,2566178);t(0,Y+1.427,-.674,1.22,.049,.127,4734003)}}let U=-b/2;n(U,2.327,.011,.257,3.42,h);for(let[D,Y,J]of[[.334,.401,.5],[.687,.338,.231],[.87,.284,.086],[3.873,.312,.085]])n(U,D,.011,Y,J,g);et(U,3.989,.011,.246),o(0,4.114,-.196,b/2,.484,h,1.07),rt(0,4.116,.026,b/2,.23,h);for(let D=0;D<3;D++)t(0,5.51+D*.185,-.153,b,.176,.398,D===2?g:h);C(0,5.516,.112,.265,_),s(0,5.516,.086,.449,.449,.14,g),At(0,5.516,.178,.217);for(let[D,Y]of[[.053,.297],[.079,.284],[.117,.279],[.162,.266]])n(U,.89+D,.011,Y,.032,_),n(U,3.655+D,.011,Y,.029,g);for(let D=0;D<4;D++)t(0,5.673+D*.157,.101,b-.013,.026,.024,_);e(dt,_,0,4.114,.135,b/2,b/2,.83);for(let D of[-1,1])t(D*(b/2-.161),6.038,.149,.067,.469,.095,h);t(0,6.034,-.1,b,.478,.38,h);for(let D=0;D<6;D++)t((D-2.5)*b/6,20.984,.202,.154,.222,.325,g);t(0,21.77,.17,b-.242,.582,.081,_),t(0,21.77,.222,b-.367,.479,.074,h);for(let D of[-1,1])t(D*(b/2-.089),21.761,.194,.157,.739,.123,g);a(0,6.025,.105,b*.953,.393,T===1?"POST OFFICE":T===2?"PEDDER  STREET":" ",3025187,16247505);for(let D of[1,2,3]){let Y=H[D],J=(D===3?21.14:H[D+1])-Y,x=Y+J-(D===3?1.722:1.485),v=D===3?.822:.618;if(t(0,Y-.06,-.083,b,.202,.617,g),t(0,Y-.21,-.05,b,.076,.474,h),D===1)S(0,Y,.019,b);else{t(0,Y-.04,.156,1.58,.178,.947,g);for(let N of[-1,1])t(N*.521,Y-.331,.178,.198,.678,.606,_,.49),s(N*.521,Y-.524,.289,.175,.259,.21,h);S(0,Y,.54,1.525);for(let N of[-1,1])for(let tt=0;tt<3;tt++)e(A,h,N*.715,Y+.12,.061+tt*.16,1,1,1);for(let N=-3;N<=3;N++)t(N*.217,Y-.197,.596,.097,.174,.144,g);for(let N of[-1,1])e(it,h,N*.501+.095,Y-.157,.084,.646,.537,.689,nt);for(let N of[-1,1])t(N*.722,Y+.67,.196,.105,.101,.686,g)}for(let N of[-1,1]){let tt=v+(b/2-v)*.5;Q(N*tt,Y,-.149,b/2-v,J-.05,.408),n(N*v,(Y+x)*.5,.08,.054,x-Y,g),et(N*v,x-.127,.079,.079)}o(0,x,-.154,v,.391,f),rt(0,x,.057,v,.135,g),e(dt,_,0,x,.16,v+.025,v+.025,.88);for(let N of[-1,1])n(N*(v+.073),(Y+x)*.5,.097,.032,x-Y,_);if(t(0,x+v+.32,-.14,v*2,.339,.392,f),D===3){n(0,Y+2.468,.063,.056,3.7,h),et(0,x-.119,.066,.063);for(let N of[-1,1])rt(N*.369,x,.093,.325,.079,h,9);s(0,x+.431,.145,.343,.343,.063,y),C(0,x+.431,.205,.181,m);for(let N=0;N<5;N++)t(N*.485-.97,21.057,.086,.158,.287,.355,h)}else t(0,x+v+.213,.046,.208,.39,.116,h)}for(let[D,Y,J]of[[21.19,.66,.219],[21.36,.807,.113],[21.775,.45,.784],[22.198,.644,.091]])t(0,D,-.073,b+.1,J,Y,D===21.775?h:g)}i(V,F),e(z(.956,3.13,4.58),w,0,24.42,0,1,1,1);for(let T=0;T<8;T++){let R=d/8+T*d/4;r(Math.sin(R)*3.13,22.15,Math.cos(R)*3.13,Math.sin(R)*.985,26.78,Math.cos(R)*.985,.056,_)}for(let T of[0,2,4,6]){let R=T*d/4;i(V+2.79*Math.sin(R),F+2.79*Math.cos(R),R),t(0,23.53,-.46,1.49,3.02,1.17,h),t(0,23.435,.142,.908,2.137,.112,_),t(0,23.456,.203,.814,1.924,.044,7695970);for(let U=0;U<10;U++)t(0,22.57+U*.193,.238,.77,.123,.076,9142898,-.33);s(0,24.455,.14,.89,.777,.116,_),rt(0,24.372,.18,.464,.119,g);for(let U of[-1,1])n(U*.744,23.664,.179,.118,3.062,g),et(U*.744,24.981,.17,.135),t(U*.787,22.386,.203,.372,.41,.433,g),s(U*.799,25.48,.148,.225,.316,.225,g);t(0,25.093,.083,1.96,.107,.518,g),rt(0,25.129,.147,.686,.182,m),s(0,25.08,-.011,1.404,1.375,.38,h),t(0,25.46,.192,.136,.737,.24,m),s(0,26.023,.192,.219,.28,.219,g)}i(V,F);for(let[T,R,U,D,Y]of[[26.66,.439,1.32,.911,_],[26.97,.187,1.36,1.36,h],[27.179,.223,1.08,1.16,g],[29.058,.241,1.084,.932,g],[29.22,.11,1.139,1.139,_],[29.729,.939,.065,1.13,w]])e(z(U,D,R),Y,0,T,0,1,1,1);for(let T=0;T<8;T++){i(V,F);let R=T*d/4,U=Math.sin(R),D=Math.cos(R),Y=Math.sin(R+d/4),J=Math.cos(R+d/4);n(.815*U,28.071,.815*D,.098,1.756,g),n(1.244*U,27.514,1.244*D,.025,.923,y),r(1.244*U,27.946,1.244*D,1.244*Y,27.946,1.244*J,.035,y),i(V,F,R+d/8),o(0,28.59,.752,.321,.154,h)}i(V,F),n(0,30.54,0,.055,.982,y),s(0,30.453,0,.345,.296,.345,y)}let q=new Je;q.moveTo(0,0),q.lineTo(1.069,0),q.lineTo(1.069,-.17),q.bezierCurveTo(1.084,-.68,.247,-.542,.295,-1.464),q.lineTo(.11,-1.574),q.lineTo(0,-1.574),q.closePath();let it=new mn(q,{depth:.276,bevelThickness:.024,bevelSize:.024,bevelSegments:2,curveSegments:9}),nt=new De().setFromAxisAngle(new G(0,1,0),-d/2),dt=new $e(1,.047,5,20,d);function At(V,F,$,b){s(V,F,$,b*.682,b*.682,b*.591,g);for(let T=0;T<8;T++){let R=T*d/4;s(V+b*.573*Math.sin(R),F+b*.573*Math.cos(R),$,b*.38,b*.38,.061,m)}}function ct(V,F,$,b,T){let R=$==="pedder",U=12169635,D=F*.376;for(let J=0;J<4;J++){let x=H[J],v=H[J+1]-x,N=J>0&&!R&&T?.816:0,tt=x+(J===0?3.985:J===3?3.05:2.59),lt=J===0?D:(F-.61)*.5,mt=J>0&&R&&T&&J<3,wt=mt?1.206:N+.032;if(t(V,x+v*.5,-2.45,F+.009,v,.327,J===0?_:f),j(V,x,-2.254,F*.621,v*.765),t(V,x-.095,-1.238+wt/2,F+.01,.196,2.75+wt,h),t(V,x-.116,wt+.116,F+.017,.185,.29,g),t(V,x-.311,wt+.03,F+.008,.092,.268,_),J>0){if(S(V,x,wt,F),mt||N)for(let ut of[-1,1]){let St=V+ut*(F/2-.089);n(St,x+.52,wt,.124,1.03,h),n(St,x+1.053,wt,.155,.077,g),s(St,x+1.195,wt,.231,.266,.231,h)}if($!=="north"&&(J+b)%3!==0)for(let ut of[-1,1]){let St=V+ut*F*.38;t(St,x+1.84,-1.998,.404,2.72,.096,5782829);for(let Xt=0;Xt<12;Xt++)t(St,x+.629+Xt*.214,-1.929,.328,.115,.066,4077611,-.37)}if(mt){for(let ut of[-1,1])e(it,h,V+ut*F*.368+.138,x-.192,.154,1.109,1,1,nt),t(V+ut*F*.368,x-.323,1.188,.378,.208,.394,g),s(V+ut*F*.368,x-1.741,.385,.204,.236,.177,h);for(let ut=-4;ut<=4;ut++)t(V+ut*.303,x-.239,wt+.163,.163,.203,.176,h)}}if(J===0){for(let ut=0;ut<12;ut++)t(V-F/2,.326+.317*ut,-.138,F-2*lt,.305,.754,ut%3===0?h:U);t(V-F/2,.479,-.119,F-2*lt+.117,.623,.951,_);for(let ut of[.79,3.859,4.011])t(V-F/2,ut,-.064,F-2*lt+.119,.119,.915,g);if(o(V,tt,-.163,lt,.75,h),$!=="north"){t(V,1.053,-2.049,F*.691,.103,.176,h);for(let ut=-2;ut<=2;ut++)t(V+ut*F*.106,3.86,-2.067,.043,1.264,.051,5782829);for(let ut of[-1,1])n(V+ut*(lt+.056),2.41,.266,.088,3.02,h);(b===3||b===9)&&a(V,3.19,-1.896,1.434,.25,"POST  OFFICE",3157544,g)}e(dt,_,V,tt,.353,lt+.013,lt+.013,1);for(let ut=1;ut<=11;ut++)t(V-F*.5,.167+ut*.317,.235,F-2*lt-.049,.018,.025,_);if(b%4===2&&$!=="north"){let ut=V-F*.5;n(ut,9.484,.496,.061,18.73,5458493);for(let St=.623;St<19;St+=2.17)n(ut,St,.496,.09,.133,7496275),t(ut,St,.359,.264,.062,.308,_);r(ut,18.79,.491,ut,19.211,.055,.069,5654839),r(ut,.43,.495,ut,.221,.731,.075,5458493),n(ut,18.789,.495,.146,.226,5458493)}if($!=="north"){t(V,4.933,-1.37,F*.814,.138,1.803,_),n(V,4.47,-1.054,.024,.921,y),n(V,4.024,-1.054,.163,.057,y),s(V,3.913,-1.054,.269,.327,.269,m);for(let ut of[-1,1])for(let St=0;St<4;St++)t(V+ut*F*.151,1.42+St*.388,-2.061,F*.242,.041,.072,y)}t(V,tt+lt+.376,-.113,F,.64,.653,h);for(let ut=0;ut<6;ut++)t(V-F/2,tt+.154+ut*.306,-.109,F-lt*2,.295,.686,h);rt(V,tt,.232,lt,.284,12102808),t(V,tt+lt+.227,.331,.24,.576,.19,h),$!=="north"&&(C(V,tt+lt+.315,.438,.193,_),At(V,tt+lt+.315,.463,.166));for(let ut=0;ut<3;ut++)t(V,5.82+.182*ut,.036,F,.071,.541,g)}else{let ut=V-F/2;Q(ut,x,N-.07,.558,v,.632);for(let St of[.844,2.44,2.626,4.03])t(ut,x+St,N-.04,.724,.132,.787,h);if(J===3&&T){for(let St of[-1,1]){let Xt=V+lt*.5*St;o(Xt,tt+.071,N-.138,lt*.5,.456,f),rt(Xt,tt+.071,N+.105,lt*.5,.128,h),t(Xt,tt+lt*.5+.54,N-.115,lt,.946,.421,f)}n(V,x+1.563,N,.098,3.131,g),et(V,tt-.09,N,.137)}else J===3&&R?(t(V,x+3.994,N-.12,F,1.44,.512,f),t(V,x+3.29,N-.03,F,.181,.651,h),n(V,x+1.668,N,.112,3.212,h),et(V,x+3.146,N,.112)):(o(V,tt,N-.148,lt,.563,f),rt(V,tt,N+.135,lt,.149,h),t(V,tt+lt+.318,N-.107,F-.592,.388,.51,f),t(V,tt+lt+.081,N+.234,.154,.373,.133,g));if(!R&&T&&J===1)for(let St of[-1,1]){let Xt=V+St*F*.39;e(it,h,Xt+.204,6.117,.058,.978,1.332,1.46,nt),t(Xt,5.845,.642,.572,.442,1.06,g),n(Xt,3.909,-.016,.231,.41,h)}}}let Y=T&&!R?.809:0;t(V,19.42,-1+Y*.5,F+.073,.231,2.731+Y,g),t(V,19.215,Y,F+.02,.11,.637,h);for(let J=0;J<6;J++)t(V-F*.5+(J+.5)*F/6,19.084,Y+.15,.142,.26,.292,h);if(T&&b%3===0?P(V+(R?0:F*.5),19.529,Y+.061,F*1.856):S(V,19.53,Y-.121,F-.085),b%4===1){t(V,20.934,-2.81,.876,3.19,.861,f);for(let J of[21.56,22.304,22.49])t(V,J,-2.81,1.04,.123,1.022,h);for(let J of[-1,1])n(V+J*.247,22.727,-2.81,.135,.41,_)}}u("post");let vt=13,It=2.96,ht=vt*It,bt=2.48+ht+2.48;i();let Pt=-bt/2,Ct=bt-.61;t(Pt,3.139,Pt,Ct,6.278,Ct,f),t(Pt,6.297,Pt,18.34,.076,15.34,_);for(let V of[-1,1]){let F=(Ct-18.288)/2,$=(Ct-15.24)/2,b=Pt+V*(9.144+F/2),T=Pt+V*(7.62+$/2);t(b,12.79,Pt,F,13.07,Ct,f),t(Pt,12.79,T,18.288,13.07,$,f),t(b,19.339,Pt,F+.082,.19,Ct+.062,w),t(Pt,19.339,T,18.288,.19,$,w);for(let R of[0,1]){i(Pt+(R?9.144*V:0),Pt+(R?0:7.62*V),R?-V*d/2:V>0?d:0);for(let U=1;U<=3;U++){t(0,H[U],0,R?15.24:18.288,.219,.249,h);for(let D=-2;D<=2;D++)j(D*(R?2.89:3.51),H[U]+.31,0,1.746,2.914)}}i()}c(Pt,Pt,Ct,Ct);for(let[V,F,$,b]of[[2.016,-bt/2,d/2,"pedder"],[-bt/2,2.016,0,"desvoeux"],[-bt/2,-bt-2.016,d,"north"]]){i(V,F,$);for(let T=0;T<vt;T++){let R=(vt/2-T-.5)*It,U=T<2||T>=vt-2||T===6||T===7;ct(b==="pedder"?-R:R,It,b,T,U)}c(0,-.233,ht,.761);for(let T=1;T<=3;T++)Q(ht*.5,H[T],-.041,.586,H[T+1]-H[T],.654);for(let T=0;T<12;T++)t(ht*.5,.326+.317*T,-.138,.708,.305,.754,h);t(0,19.456,-3.09,ht,.58,6.04,w);for(let T of[-1,1])t(0,20.49,-3.236+T*1.584,ht,.19,3.783,w,T*.546);t(0,21.427,-3.236,ht,.203,.274,_);for(let T=0;T<126;T++){let R=ht*((T+.5)/126-.5);for(let U of[-1,1])r(R,21.495,-3.236,R,19.629,-3.236+U*3.081,.043,6512216)}}B(0,0),B(0,-ht-4.96);for(let[V,F,$]of[[-ht-4.96,2.016,0],[-ht-4.96,-bt-2.016,d]]){i(V,F,$);for(let b of[-1,1])ct(b*1.24,2.48,"end",2,!1);c(0,-.38,4.96,1.169)}i(),t(-ht-4.96,9.794,-ht/2-2.48,5.211,19.58,ht+.29,f),t(-ht-4.96,19.647,-ht/2-2.48,5.304,.149,ht+.3,w),t(-ht-7.55,19.867,-ht/2-2.48,.167,.551,ht+.3,h),c(-ht-4.96,-ht/2-2.48,5.211,ht+.29),u("street")}function Ql({frame:i,display:t,prism:e,box:n,post:s,arch:r,windowBay:o,railing:a,label:c,solid:l,ball:u,add:d,rod:p,sectionName:h}){let g=Math.PI,_=14998730,m=15656917,f=13617076,w=9932155,y=2701628,M=5783088,H=4084561,L=2*g;function A(P,W,B,q,it,nt,dt){i(P,W,B);let At=q*it,ct=dt===1?3.77:4.18,vt=dt===2?11968129:_,It=5+nt*ct;n(0,It/2,-4.36,At,It,5.4,vt),B!==.49&&l(0,-1.41,At,3.19);for(let ht=0;ht<q;ht++){let bt=(ht+.5)*it-At/2,Pt=bt-it/2;n(bt,2.24,-1.58,it-.37,4.36,.22,M);for(let Ct of[-1,0,1])n(bt+Ct*it*.285,2.036,-1.427,it*.261,3.72,.106,H);if(dt===1||dt===0){(ht%3!==0||dt===1)&&Math.abs(P)<69&&t(bt,-1.338,it-.28,(ht+dt)%6),n(bt,3.772,-1.291,it-.201,.106,.195,M);for(let Ct=-3;Ct<=3;Ct++)n(bt+Ct*it*.12,4.054,-1.301,.039,.509,.077,M)}if(dt===1){n(Pt,It*.5,-.112,.613,It,.52,f);for(let Ct=0;Ct<12;Ct++)n(Pt,.29+Ct*.378,.035,.855,.359,.684,Ct%4?_:f);n(Pt,.416,.044,.904,.613,.783,w),n(Pt,4.492,.03,.974,.236,.835,m);for(let Ct=0;Ct<nt;Ct++){let V=5+Ct*ct;n(bt,V+1.75,-.48,it-.4,ct,.53,11774615);for(let F of[-1,0,1]){let $=bt+F*it*.255;n($,V+1.914,-.18,it*.227,2.565,.141,y),n($,V+2.51,-.072,it*.199,1.17,.079,H),n($,V+1.933,-.01,.034,2.475,.124,f),n($,V+1.55,-.01,it*.213,.063,.089,f),n($,V+.152,-.177,it*.221,.637,.347,8615777)}n(bt,V+.582,-.074,it-.61,.112,.441,m),n(Pt,V+.872,.147,.149,ct,.137,m)}}else{s(Pt,2.488,0,.274,4.962,_),s(Pt,.66,0,.369,1.322,w),s(Pt,4.61,0,.416,.267,_);for(let Ct=0;Ct<nt;Ct++){let V=5+Ct*ct;if(o(bt,V+1.82,-1.591,1.92,2.86,M,f,!1),s(Pt,V+ct*.5,0,.198,ct,m),s(Pt,V+.49,0,.297,.979,vt),s(Pt,V+2.611,0,.316,.176,vt),dt===0){if((nt===5?Ct===2:Ct===1)?n(bt,V+3.791,-.146,it,.78,.642,vt):r(bt,V+2.669,-.145,it*.5,.648,vt,.706),ht%3===1&&Ct<2){let $=1.06+.38*((ht+Ct)%3);n(bt,V+3.37-$/2,-.428,it-.65,$,.048,11968897),n(bt,V+3.37-$,-.425,it-.62,.073,.1,M)}(Ct<2||ht%2===0)&&n(Pt,V+2.527,.01,.566,.079,.585,w),(Ct===0||Ct===3)&&s(Pt,V+.905,.057,.237,.157,m)}if(dt===2){for(let F of[-1,1])n(Pt+F*.302,V+3.356,0,.092,1.296,.135,m,0,0,-F*.48);(ht+2*Ct)%5===2&&n(bt,V+3.326,.123,it-.433,1.344,.078,12627340,.114)}a(bt,V,.101,it,vt,!0)}}}for(let ht=0;ht<=nt;ht++){if(dt===1&&ht>0&&ht!==nt&&ht!==nt-2)continue;let bt=5+ht*ct;n(0,bt-.149,-.706,At+.212,.288,2.296,m),n(0,bt-.393,-.572,At+.129,.138,1.741,w),dt===1&&n(0,bt+.067,-.602,At+.47,.115,2.785,_)}if(n(0,It+.422,-.167,At+.208,.93,.38,vt),n(0,It+.927,-.167,At+.319,.147,.66,m),dt===2)for(let ht=0;ht<q;ht++){let bt=(ht+.5)*it-At/2;n(bt,It+.478,.054,2.65,.438,.049,w);for(let Pt=-2;Pt<=2;Pt++)n(bt+Pt*.523,It+.474,.105,.096,.538,.18,_)}}let z=.49,C=43.56;e([[23.2,-44.4],[64,-44.4],[64,-18.8],[25.81,1.4],[23.2,-.92]],0,25.92,f),A(21.41,-22.62,-g/2,11,3.96,5,0),A(25.81+Math.cos(z)*C/2,3.42-Math.sin(z)*C/2,z,11,3.96,5,0),A(25.81+Math.cos(z)*(C+18),3.42-Math.sin(z)*(C+18),z,9,4,4,2),e([[63,-44.4],[94,-44.4],[94,-36.02],[63,-19.52]],0,21.58,f),i(42,-44.22,g);for(let P=-4;P<=4;P++)for(let W=0;W<6;W++)o(P*4.12,2.226+W*4.261,.365,1.973,2.702,M,_,!1);let S=4.4;for(let P=0;P<3;P++){let W=-(P+.5)*g/6,B=S*Math.cos(g/12),q=2*S*Math.sin(g/12);i(25.81+Math.sin(W)*B,-.98+Math.cos(W)*B,W),l(0,-.553,q,1.46),n(0,12.941,-2.386,q,25.91,1.36,f),n(0,2.31,-1.528,q-.032,4.62,.282,H),t(0,-1.346,q-.08,1);for(let it=0;it<6;it++){let nt=it===0?.063:5+4.18*(it-1);if(n(0,nt-.115,-.654,q+.187,.31,2.24,m),it>0){if(n(0,nt-.365,-.543,q+.128,.19,1.68,f),a(0,nt,.155,q,m,!0),it===3)n(0,nt+3.731,-.093,q,.88,.429,m);else if(it>=4){for(let dt of[-1,1])r(dt*q*.25,nt+2.705,-.097,q/4,.429,m,1.53);s(0,nt+1.336,0,.094,2.683,m),s(0,nt+2.648,0,.151,.131,_),s(0,nt+.517,0,.125,.854,f)}else r(0,nt+2.562,-.097,q/2,.429,m,1.125);n(0,nt+3.897,-.144,q+.05,.526,.43,_),o(0,nt+1.92,-1.638,1.376,2.81,M,w,!1);for(let dt of[-1,1]){n(dt*.866,nt+1.921,-1.468,.283,2.772,.127,3428425);for(let At=0;At<14;At++)n(dt*.866,nt+.684+At*.19,-1.396,.244,.101,.066,2439476,-.48)}}s(-q/2,nt+(it?1.414:2.42),0,it?.136:.173,it?2.85:4.84,m),s(-q/2,nt+.222,0,.217,.448,f),s(-q/2,nt+(it?2.719:4.004),0,.224,.18,f)}for(let it of[.251,.433,3.848,4.034,4.891,5.014,17.413,25.87])s(-q/2,it,0,.283,.126,m);n(0,4.37,.031,q+.087,.943,.42,5523768),c(0,4.369,.265,q+.087,.861,"CANADIAN  PACIFIC",4800307,m,0,!1,!1,[2-P,3]);for(let it of[4.894,17.466,25.899])n(0,it,-.51,q+.24,.218,2.109,m);a(0,25.948,0,q,_,!0)}i(25.81,3.42,.49);for(let P of[0,11.88,27.72]){s(P,12.972,.344,.068,25.875,4868416);for(let W=.8;W<25;W+=3.15)s(P,W,.344,.096,.148,6773577)}n(4.467,4.37,-.12,8.96,.91,.217,4800307),c(4.467,4.37,.013,8.801,.79,"CANADIAN  PACIFIC",4800307,m);for(let P=1;P<9;P++)l(3.96*P,-1.21,3.74,1.65);i(),n(-19,8.74,33.42,40.431,17.5,21.11,_),l(-19,33.42,40.431,21.11),A(-21,20,g,10,4,3,0),A(3,34,g/2,5,4,3,0);for(let[P,W,B,q]of[[3,34,g/2,5],[-21,20,g,10]]){i(P,W,B);for(let it=0;it<q;it++){let nt=(it+.5-q/2)*4;r(nt,3.247,-.208,1.759,.697,f,.927);for(let dt=0;dt<9;dt++)n(nt-2,.271+.357*dt,0,.752,.345,.71,_);n(nt-2,3.203,.067,.961,.191,.923,14866373);for(let dt of[-1,1])s(nt+dt*1.703,6.323,.133,.115,2.62,m);n(nt,9.077,.125,4.04,.195,.856,m);for(let dt of[9.388,13.578])n(nt-2,dt+2.051,.139,.492,4.134,.619,f)}}i(1,22,3*g/4),l(0,-.65,5.66,1.4),n(0,8.64,-2.12,5.74,17.28,1.71,f);for(let P of[0,5,9.18,13.36]){o(0,P+2.09,-1.253,2.68,3.49,M,f,!1);let W=P+(P===0?3.11:2.55);P!==9.18?r(0,W,-.18,1.72,.68,_,.91):n(0,P+3.76,-.222,3.62,.866,.59,_);for(let B of[-1,1])n(B*2.24,P+2.12,-.146,1.132,4.387,.767,_),s(B*1.69,P+1.53,.177,.17,3.09,m),s(B*1.69,W-.072,.177,.262,.197,m),P>0&&s(B*1.43,P+1.78,.107,.117,3.584,m);P>0&&a(0,P,.107,3.42,m,!0)}for(let P of[4.93,9.13,13.33,17.46])n(0,P,-.653,5.99,.301,2.493,m);n(0,19.12,-1.615,5.37,3.448,4.197,_);for(let P of[-1,1]){o(1.12*P,19.115,.538,1.455,1.78,y,f,!1);for(let W=0;W<3;W++)n((.69+W*.756)*P,20.678,.643,.241,.516,.807,f)}for(let[P,W,B]of[[20.97,6.1,.33],[21.47,4.87,.81],[21.997,4.95,.22],[22.55,3.54,1],[23.156,3.75,.21]])n(0,P,-1.636,W,B,W*.87,m);s(0,24.8,-1.66,.047,3.354,y),i(),n(48,17.631,44,44,35.27,42,12366497),l(48,44,44,42),A(23,44,-g/2,10,4,8,1),A(47,20,g,10,4,8,1),i(25,22,-3*g/4),l(0,-.58,5.66,1.49),n(0,17.58,-2.019,5.715,35.16,1.101,f);for(let P=0;P<9;P++){let W=P?5+3.77*(P-1):.132;if(o(0,W+1.71,-1.372,3.94,2.961,y,w,!1),n(0,W-.119,-.671,5.96,.252,2.439,m),P&&(n(0,W+.35,.214,5.754,.725,.239,_),n(0,W+.753,.214,5.863,.106,.341,m),P===1||P===7))for(let B=-11;B<=11;B++)n(B*.22,W+.37,.336,.126,.126,.03,w,0,0,g/4);for(let B of[-1,1])if(n(B*2.702,W+1.909,-.37,.514,3.975,.877,f),!P)for(let q=0;q<11;q++)n(B*2.65,.319+q*.405,-.13,.694,.39,.713,_)}n(0,35.35,-.443,6.03,.332,2.458,m),i(23,20),c(9.9,4.069,-.377,11.481,.9,"GLOUCESTER  BUILDING",y,m,g),c(-.396,4.069,10,11.013,.9,"GLOUCESTER  HOTEL",y,m,-g/2),c(-.42,3.124,4.26,2.62,.5,"PEDDER  STREET",m,y,-g/2),c(4.55,3.124,-.42,3.257,.5,"DES VOEUX ROAD C.",m,y,g);let I=30.25,rt=27.25;i(I,rt);for(let[P,W,B,q]of[[36,9,4,f],[40,7.86,6.2,_],[43.31,8.22,.51,f],[43.91,6.89,.75,w]])n(0,P,0,W,B,W,q);d(new ze(3.05,4.567,2.652,4,1,!1,g/4),8550502,0,45.536,0,1,1,1),s(0,47.282,0,.079,1.22,y);let j=new $e(1.524,.069,6,48),et=new ts(1.522,48),Q=["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"];for(let P=0;P<4;P++){i(I,rt,P*g/2);for(let W of[-1,1]){n(W*3.722,40.413,3.939,.226,5.397,.163,m);for(let B=0;B<3;B++)n(W*(.623+B*.421),45.635,2.653,.152,1.761,.141,y,-.386)}d(j,y,0,40.26,4.078,1,1,1),d(et,m,0,40.26,4.036,1,1,1);for(let W=0;W<12;W++){let B=W*g/6;c(1.216*Math.sin(B),40.26+1.216*Math.cos(B),4.06,.419,.369,Q[W],m,y,0,!1,!1)}p(0,40.26,4.148,-.562,40.708,4.148,.069,y),p(0,40.26,4.148,.861,39.551,4.148,.049,y),u(0,40.26,4.15,.19,.19,.19,y)}for(let[P,W,B,q,it]of[[-19,33.42,17.55,40.42,21.11],[48,44,35.31,43.96,41.87]]){i(P,W),n(0,B+.027,0,q,.069,it,9537141);for(let nt of[-1,1])n(nt*(q/2-.115),B+.43,0,.245,.83,it,f),n(0,B+.43,nt*(it/2-.115),q,.83,.245,f);for(let nt=-Math.floor(q/4.74);nt<=Math.floor(q/4.74);nt++)n(nt*2.37,B+.071,0,.028,.03,it-.43,w);for(let nt of[-1,1]){n(nt*10.44,B+.768,3.21,5.65,1.49,9.95,f);for(let dt of[-1,1])n(nt*10.44+dt*1.46,B+1.827,3.21,3.116,.096,10.21,7760733,0,0,-dt*.22);for(let dt=0;dt<4;dt++)n(nt*10.44+2.829,B+.894,.203+dt*1.956,.058,.68,1.44,y);n(nt*12.46,B+1.155,-8.91,1.423,2.266,1.164,w),n(nt*12.46,B+2.26,-8.91,1.638,.184,1.371,_)}}i(),n(0,-.627,-189,466,.179,248,7837336),n(13,-.038,-80,10.1,.389,31.166,w);for(let P of[-1,1]){for(let W=0;W<7;W++){let B=-68-W*4.31;s(13+P*3.816,2.02,B,.111,4.112,y),p(13+P*3.816,3.948,B,13,5.614,B,.086,y),p(13+P*3.816,3.92,B,13,3.92,B,.069,y),p(13+P*3.816,2.656,B,13+P*2.452,3.924,B,.053,y)}n(13+P*2.05,4.864,-80.96,4.666,.137,27.178,7499368,0,0,-P*.416)}for(let[P,W,B,q]of[[-9,-86,.76,.97],[27,-80,1.1,.88],[5,-113,-1.29,.56],[45,-125,.31,.8]]){i(P,W,B),u(0,-.453,0,3.15*q,1.927*q,12.21*q,M),n(0,.424,-.65,2.51*q,.163,6.31*q,w);for(let it of[-1,1])for(let nt=-2;nt<=2;nt++)s(it*1.164*q,1.05,nt*q-.67,.049,1.27,M);n(0,1.671,-.65,2.78*q,.121,5.173*q,f),s(0,2.548,2.191*q,.049,4.692,M),p(0,4.721,2.191*q,0,.12,5.47*q,.016,M)}i();for(let P=-115;P<140;P+=11)u(P,-4,-208,68,26+15*Math.sin(P*.035)+5*Math.cos(P*.119),41,7901833);h("backdrop");for(let P of[-1,1]){let W=P<0?-76:93;for(let B of[-22,42])P>0&&B<0||(i(),n(W,10.81,B,44,21.62,41,f),A(W,B<0?1:20,B<0?0:g,11,4,4,2))}i();for(let P=0;P<2;P++){let W=[],B=[];for(let it=0;it<=400;it++){let nt=(it-200)*1.05,dt=199+42*P+6*Math.cos(nt*.087),At=66+27*P+8*Math.sin(nt*.038+P)+6*Math.cos(nt*.086)+2.24*Math.sin(nt*.25)+.572*Math.sin(it*18.137)+.794*Math.cos(it*34.19);if(W.push(nt,-3,dt-21,nt,At,dt),it){let ct=it*2;B.push(ct-2,ct-1,ct,ct-1,ct+1,ct)}}let q=new Ce;q.setAttribute("position",new ae(W,3)),q.setIndex(B),q.computeVertexNormals(),d(q,P?5929851:7111026,0,0,0,1,1,1)}for(let P of[-1,1])for(let W=0;W<4;W++){let B=14+3.4*(W%3);for(let q of[-19,39])n(P*(123+W*19),B/2,q,18.91,B,38,9997955),n(P*(123+W*19),B,q,19.51,.7,38.74,_)}for(let P of[-1,1])i(),n(13+P*71,11.11,77,39,22.22,24,f),A(13+P*71,90,0,10,4,4,2);i(),n(114,11.44,-35,17,22.88,54,12498597);for(let P of[-1,1]){for(let W=0;W<7;W++){i(13+P*(80+W*17.8),0);for(let B of[72.76,117.83]){let q=13+(W*7+Math.floor(B)+3*P)%6*2.537;n(0,q/2,B,17.81,q,26.206,W%2?f:w),n(0,q,B,18.14,.62,26.75,m);let it=B>100?-1:1;for(let nt=5.15;nt<q-1;nt+=3.56)for(let dt=-6;dt<=6;dt+=3)n(dt,nt,B+it*13.142,1.68,2.45,.186,H)}}i();for(let W=0;W<9;W++){let B=P*(127.3+8.73*W),q=11+2.618*((W+3)%5);n(B,q/2,-29,8.74,q,50.22,f),n(B,q,-29,8.995,.49,50.46,_);for(let it=4.556;it<q;it+=3.742)for(let nt of[-2.39,0,2.39])n(B+nt,it,-3.78,1.21,2.33,.246,H)}}i();for(let P of[-1,1])for(let W=-3;W<=5;W++){let B=18+4.36*((W+4)%3),q=35+19.612*W,it=P*(214+Math.sin(W*2.4)*9);n(it,B/2,q,25,B,20.14,11050378);for(let nt=5.5;nt<B;nt+=3.46)for(let dt=-8;dt<=8;dt+=3.46)n(it-P*12.51,nt,q+dt,.184,2.177,1.92,w)}h("street"),i()}function th(i){let t=Math.PI,e=2*t,n=1936,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,r=[],o=new Map,a=new Map,c="street",l=[],u=new mi,d=new ze(.5,.5,1,10),p=new ti(.5,16,10),h=new ze(.08,.5,1,6,1,!0),g=new ti(.5,8,5),_=new me,m=new me,f=new De,w=new G(0,1,0);function y(_t=0,xt=0,Lt=0){_.makeRotationY(Lt).setPosition(_t,0,xt)}let M=new Set([5716007,5783088,5848108,6768946,5325107,5322791,5782829]),H=new Set([11769177,12170148,10783064,9598033,12293472]);function L(_t,xt,Lt,ft,st,gt,Nt,O,k=null){let Tt=_t.attributes.color?"STONE_RING":xt===10048318?"BRICK":xt===16773573?"LAMP":At.has(xt)?"PANE":xt===11643552?"RAIL":xt===7837336?"SEA":M.has(xt)?"TIMBER":H.has(xt)?"METAL":"STONE";m.compose(new G(Lt,ft,st),k||f.identity(),new G(gt,Nt,O)).premultiply(_);let Et=Math.max(gt,Nt,O),Ut=_t===g||_t===u&&Et<.26||_t===d&&gt<.05&&Et<1.1,kt=Ut?24:48,le=_t===u||_t===d||_t===g||c==="people"?Math.floor((m.elements[12]+8)/kt)+","+Math.floor((m.elements[14]+6)/kt):"",ge=[Tt,_t.id,c==="people"?"p":"c",le,Ut].join("/");o.has(ge)||o.set(ge,{shape:_t,kind:Tt,section:c,small:Ut,matrices:[],colors:[]});let{matrices:E,colors:Z}=o.get(ge);E.push(m.clone()),Z.push(new se(xt))}function A(_t,xt,Lt,ft,st,gt,Nt,O=0,k=0,Tt=0){L(u,Nt,_t,xt,Lt,ft,st,gt,O||k||Tt?f.setFromEuler(new Ye(O,k,Tt)):null)}let z=new ze(.5,.5,1,20);function C(_t,xt,Lt,ft,st,gt){L(ft>.18&&st>1.05?z:d,gt,_t,xt,Lt,ft*2,st,ft*2)}function S(_t,xt,Lt,ft,st,gt,Nt){L(Math.max(ft,st,gt)<.31?g:p,Nt,_t,xt,Lt,ft,st,gt)}function I(_t,xt,Lt,ft,st,gt,Nt,O){let k=new G(ft-_t,st-xt,gt-Lt),Tt=k.length();Tt>1e-4&&L(d,O,(_t+ft)/2,(xt+st)/2,(Lt+gt)/2,Nt*2,Tt,Nt*2,f.setFromUnitVectors(w,k.normalize()))}function rt(_t,xt,Lt,ft){y();let st=new Je(_t.map(([Nt,O])=>new Rt(Nt,-O)));st.closePath();let gt=new mn(st,{depth:Lt,bevelEnabled:!1});L(gt,ft,0,xt,0,1,1,1,new De().setFromAxisAngle(new G(1,0,0),-t/2))}function j(_t,xt,Lt,ft){let st=_.elements,gt=st[0]*_t+st[8]*xt+st[12],Nt=st[2]*_t+st[10]*xt+st[14],O=(Math.abs(st[0])*Lt+Math.abs(st[8])*ft)/2,k=(Math.abs(st[2])*Lt+Math.abs(st[10])*ft)/2;r.push([gt-O,Nt-k,gt+O,Nt+k])}function et(_t,xt,Lt){let ft=document.createElement("canvas");ft.width=_t,ft.height=xt,Lt(ft.getContext("2d"),_t,xt);let st=new Mr(ft);return st.colorSpace=Oe,st.anisotropy=4,st}let Q=2307636,P=11769177,W=5716007,B=1856329,q=10694689,it=16771255,nt=16774359,dt=2704201,At=new Set([dt,3687236,4809066,4084561,2111030,5731189,2307896,5006953]);function ct(_t){return yi("LETTERING",_t)}function vt(_t,xt,Lt,ft,st,gt,Nt=0){let O=new Se(new yn(ft,st),gt.isMaterial?gt:ct(gt));return O.position.set(_t,xt,Lt),O.rotation.y=Nt,O.applyMatrix4(_),O.receiveShadow=!0,i.add(O),O}function It(_t,xt,Lt,ft,st,gt,Nt,O,k=0,Tt=!1,Et=!0,Ut=null){if(!gt.trim())return;let kt=Tt?128:Ut?1024:512,le=Math.min(1024,Math.max(72,Math.round(kt*st/(ft*(Ut?Ut[1]:1))))),ge=ot=>"#"+ot.toString(16).padStart(6,"0"),E=[kt,le,gt,Nt,O,Et].join("/");a.has(E)||a.set(E,ct(et(kt,le,(ot,at,K)=>{ot.fillStyle=ge(Nt),ot.fillRect(0,0,at,K),ot.strokeStyle=ot.fillStyle=ge(O);let Dt=Math.min(at,K)*.07;Et&&(ot.lineWidth=Dt*.24,ot.strokeRect(Dt,Dt,at-2*Dt,K-2*Dt)),ot.textAlign="center",ot.textBaseline="middle",ot.font="bold "+Math.round(Tt?Math.min(at*.76,K*.82/gt.length):K*.69)+'px Georgia,"Noto Serif CJK HK","PMingLiU",serif',Tt?Array.from(gt).forEach((Ht,qt)=>ot.fillText(Ht,at/2,K*(.09+.82*(qt+.5)/gt.length),at*.8)):ot.fillText(gt,at/2,K*.54,at*.9)})));let Z=vt(_t,xt,Lt,ft,st,a.get(E),k);if(Ut){let ot=Z.geometry.attributes.uv;for(let at=0;at<ot.count;at++)ot.setX(at,(ot.getX(at)+Ut[0])/Ut[1])}}function ht(_t,xt,Lt,ft){return et(1024,1024,(st,gt,Nt)=>{st.fillStyle="#645e53",st.fillRect(0,0,gt,Nt);let O=gt/_t,k=Nt/xt;for(let Et=0;Et<xt;Et++)for(let Ut=-1;Ut<_t;Ut++){let kt=(Ut+.5*(Et%2))*O,le=Et*k,ge=Math.round(Lt+(s()-.5)*ft);st.fillStyle="rgb("+ge+","+(ge-6)+","+(ge-14)+")",st.fillRect(kt+1,le+1,O-1.8,k-1.8),st.fillStyle="#ffffff33",st.fillRect(kt+1,le+1,O-2,1.3),st.fillStyle="#191a172f",st.fillRect(kt+1,le+k-2,O-2,1.5)}let Tt=st.getImageData(0,0,gt,Nt);for(let Et=0;Et<Tt.data.length;Et+=4){let Ut=(s()-.5)*27;for(let kt=0;kt<3;kt++)Tt.data[Et+kt]+=Ut}st.putImageData(Tt,0,0)})}function bt(_t,xt,Lt,ft,st,gt,Nt,O){gt.wrapS=gt.wrapT=Dn,gt.repeat.set(Nt,O);let k=new Se(new yn(Lt,ft),yi(st===0?"ROAD":"WALK",gt));k.rotation.x=-t/2,k.position.set(_t,st,xt),k.receiveShadow=!0,i.add(k)}let Pt=ht(39,68,142,26),Ct=ht(8,10,181,24);bt(0,60,488,250,0,Pt,46.768,24.017),y();let V=Math.tan(.49),F=_t=>5.5-V*(_t-25.81),$=_t=>-4.41-V*(_t-50.7),b=[[[-122,-52.5],[5.5,-52.5],[5.5,3.92],[4.8,4.5],[-122,4.5]],[[19,-52.5],[112,-52.5],[112,F(112)],[25.81,5.5],[20.6,5.5],[19,3.89]],[[47.04,-1.77],[50.7,-4.41],[108,$(108)],[108,5.68],[50.6,5.68],[47.04,3.397]],[[-122,17.5],[4.96,17.5],[5.5,18.15],[5.5,91.21],[4.51,92.11],[-122,92.11]],[[20.5,18.15],[21.13,17.5],[122,17.5],[122,92.11],[21.56,92.11],[20.5,91.21]],[[-122,102.825],[122,102.825],[122,130],[-122,130]]];for(let _t of b){let xt=new Je(_t.map(([gt,Nt])=>new Rt(gt,-Nt)));xt.closePath();let Lt=new Rr(xt),ft=Lt.attributes.position;for(let gt=0;gt<ft.count;gt++)Lt.attributes.uv.setXY(gt,ft.getX(gt)/6,ft.getY(gt)/6);Ct.wrapS=Ct.wrapT=Dn;let st=new Se(Lt,yi("WALK",Ct));st.rotation.x=-t/2,st.position.y=.132,st.receiveShadow=!0,i.add(st);for(let gt=0;gt<_t.length;gt++){let[Nt,O]=_t[gt],[k,Tt]=_t[(gt+1)%_t.length],Et=Math.hypot(k-Nt,Tt-O),Ut=Math.ceil(Et/1.357);if(!(Math.min(Math.abs(Nt),Math.abs(k))>110)){y(Nt,O,Math.atan2(O-Tt,k-Nt));for(let kt=0;kt<Ut;kt++)A(Et*(kt+.5)/Ut,.072,0,Et/Ut-.014,.153,.168,11905945)}}}y();for(let _t of[8.18,11.14])for(let xt of[-.54,.54])A(0,.008,_t+xt,218,.013,.148,6051152),A(0,.014,_t+xt-.042,218,.01,.035,3159343),A(0,.017,_t+xt+.017,218,.014,.071,11643552);let T=new Map;function R(_t,xt,Lt,ft,st,gt,Nt=1){if(!T.has(ft)){let O=new Je;O.moveTo(-ft,0);for(let k=0;k<=20;k++){let Tt=t*k/20;O.lineTo(-ft*Math.cos(Tt),ft*Math.sin(Tt))}O.lineTo(ft,ft+.28),O.lineTo(-ft,ft+.28),O.closePath(),T.set(ft,new mn(O,{depth:1,bevelEnabled:!1}))}L(T.get(ft),gt,_t,xt,Lt-st/2,1,Nt,st)}function U(_t,xt,Lt,ft,st,gt,Nt,O){A(_t,xt,Lt,ft+.29,st+.32,.16,Nt),A(_t,xt,Lt+.095,ft+.08,st+.09,.12,W),A(_t,xt,Lt+.167,ft,st,.03,dt),A(_t,xt+st*.21,Lt+.187,ft-.06,st*.53,.01,4809066),A(_t,xt,Lt+.203,.065,st,.065,gt);for(let k of[-.19,.24])A(_t,xt+st*k,Lt+.2,ft,.052,.06,gt);if(A(_t,xt-st*.5-.105,Lt+.16,ft+.48,.15,.46,Nt),A(_t,xt+st*.5+.14,Lt+.12,ft+.38,.14,.36,Nt),O)for(let k of[-1,1]){let Tt=_t+k*ft*.714;A(Tt,xt,Lt+.13,ft*.38,st,.15,gt);for(let Et=-5;Et<=5;Et++)A(Tt,xt+st*Et/12,Lt+.214,ft*.325,.042,.043,1650219)}}function D(_t,xt,Lt,ft,st,gt){A(_t,xt+.88,Lt,ft,.1,.15,st),A(_t,xt+.12,Lt,ft,.13,.15,st);let Nt=Math.round(ft/(gt?.29:.21));for(let O=0;O<Nt;O++){let k=_t+ft*((O+.5)/Nt-.5);A(k,xt+.5,Lt,gt?.098:.036,.75,gt?.12:.04,st),gt&&L(h,st,k,xt+.45,Lt,.22,.43,.22)}}let Y=Zl({box:A,rod:I,panel:vt,texture:et}),J={frame:y,display:Y,prism:rt,box:A,add:L,post:C,ball:S,rod:I,arch:R,label:It,solid:j,cone:h,windowBay:U,railing:D,sectionName:_t=>c=_t};jl(J),Ql(J),$l(J),Jl(J);let x=new $e(.166,.013,8,36),v=new ze(1.13,1.13,8.32,32,1,!1,-t/2,t),N=10783064;function tt(_t,xt,Lt,ft,st){y(_t,xt,t/2),j(0,0,2.18,8.65);let gt=1648674,Nt=15120742,O=15850676;A(0,.36,0,1.78,.43,6.94,gt);for(let k of[-1,1])for(let Tt=-2;Tt<=2;Tt++)A(k*.91,.29,Tt*.88,.103,.217,.76,3091489);for(let k of[-2.2,2.2])for(let Tt of[-1,1])I(Tt*.45,.34,k,Tt*.63,.34,k,.33,1843229),A(Tt*.86,.33,k,.12,.18,1.65,Q);for(let k of[-1,1])for(let Tt=0;Tt<10;Tt++){let Et=(Tt-4.5)*.787;if(A(k*1.065,3.981,Et,.058,.094,.698,5782829),Tt===1||Tt===5||Tt===6){let Ut=.11+Tt%3*.112;A(k*1.08,3.97-Ut/2,Et,.03,Ut,.653,13809804),A(k*1.085,3.97-Ut,Et,.045,.033,.674,6768946)}}A(0,.85,0,2.09,.81,7.95,ft),A(0,1.72,0,1.94,1.12,7.85,dt),A(0,2.61,0,2.12,.99,7.98,ft),A(0,3.62,0,1.99,1.08,7.96,dt),A(0,4.22,0,2.21,.17,8.31,W),L(v,12889992,0,4.295,0,1,1,.188,f.setFromAxisAngle(new G(1,0,0),-t/2));for(let k=-4;k<=4;k++)A(.226*k,4.31+.211*Math.sqrt(1-(k*.2)**2),0,.026,.014,8.308,8612170);A(0,4.538,0,.61,.059,5.7,7695701);for(let k=-2;k<=2;k++)A(0,4.615,k*1.12,.472,.134,.39,5719344);for(let k of[.53,1.13,2.23,2.36,3.06,4.12])A(0,k,0,2.16,k===2.23?.11:.051,8.09,k===2.23?gt:Nt);for(let k of[-1,1]){for(let Et=0;Et<10;Et++){let Ut=(Et-4.5)*.787;for(let kt of[1.66,3.61])A(k*1.008,kt,Ut,.058,1,.74,O),A(k*1.042,kt,Ut,.024,.89,.654,2307896),A(k*1.057,kt+.22,Ut,.016,.39,.65,5006953),A(k*1.07,kt+.01,Ut,.034,.049,.72,W),A(k*1.064,kt,Ut+.36,.075,1.04,.063,ft);A(k*1.057,.84,Ut,.023,.47,.7,Et%2?ft:1723964),A(k*1.067,2.7,Ut,.02,.62,.017,gt);for(let kt of[-.307,.307]){A(k*1.079,.84,Ut+kt,.028,.478,.02,7953465);for(let le of[.64,1.03,2.418,3.019])S(k*1.078,le,Ut+kt,.024,.028,.028,N)}if(Et===0||Et===9){A(k*1.086,1.4,Ut,.053,1.664,.69,1516318);for(let kt of[-1,1])A(k*1.12,1.402,Ut+kt*.31,.045,1.69,.045,O),C(k*1.153,1.28,Ut+kt*.268,.019,1.44,P);for(let kt=0;kt<3;kt++)A(k*(1.151-.021*kt),.38+.178*kt,Ut,.115,.053,.719,8480843);for(let kt=0;kt<6;kt++)A(k*1.12,.976+.067*kt,Ut,.035,.033,.65,11174737)}}for(let Et of[-1,1])A(k*1.025,2.33,Et*3.935,.12,3.75,.138,ft),C(k*1.116,1.28,Et*3.69,.027,1.88,P);It(k*1.083,2.695,0,6.6,.59,"\u9999 \u6E2F \u96FB \u8ECA    HONG KONG TRAMWAYS",ft,it,k*t/2,!1,!1);let Tt=k<0?t:0;for(let Et of[1.67,3.62]){for(let Ut=-1;Ut<=1;Ut++)A(Ut*.66,Et,k*4,.65,1,.096,O),A(Ut*.66,Et,k*4.06,.56,.86,.05,2111030),A(Ut*.66,Et+.21,k*4.094,.55,.36,.026,5731189),A(Ut*.66,Et+.02,k*4.116,.59,.05,.038,W),A(Ut*.66+.31,Et,k*4.08,.052,1.04,.08,ft);A(0,Et-.48,k*4,2.18,.066,.32,O)}for(let Et=-8;Et<=8;Et++)A(Et*.117,.832,k*3.98,.012,.52,.04,gt);A(0,2.7,k*4.04,2.04,.647,.158,ft),It(0,2.71,k*4.135,1.89,.53,st,1386019,nt,Tt),A(0,4.739,k*3.99,.7,.478,.13,W),It(0,4.739,k*4.065,.67,.439,""+Lt,it,gt,Tt),It(k*.63,.85,k*4.007,.48,.32,""+Lt,ft,it,Tt,!1,!1),I(0,.834,k*4,0,.834,k*4.16,.199,P),I(0,.834,k*4.16,0,.834,k*4.196,.155,16773573),L(x,P,0,.834,k*4.195,1,1,1);for(let Et=-2;Et<=2;Et++)I(.049*Et,.733,k*4.201,.049*Et,.943,k*4.201,.004,12229216);for(let Et of[-1,1]){C(Et*.985,1.84,k*4.086,.036,2.567,ft),I(Et*.955,2.167,k*4,Et*1.281,2.067,k*4.264,.016,Q),S(Et*1.281,2.021,k*4.28,.134,.229,.056,Q);for(let Ut=0;Ut<4;Ut++)A(Et*.703,2.24+.037*Ut,k*4.079,.473,.015,.051,4931373);for(let Ut of[.562,1.1,2.373,3.054])for(let kt=0;kt<7;kt++)S(Et*(.1+.134*kt),Ut,k*4.057,.023,.023,.026,N)}A(0,.441,k*4.06,2.21,.134,.26,gt);for(let Et=-6;Et<=6;Et++)I(Et*.144,.334,k*4.01,Et*.144,.127,k*4.43,.021,Q);A(0,.13,k*4.434,1.94,.07,.09,Q);for(let Et of[1.36,1.5])A(0,Et,k*4.145,2.02,.027,.03,P)}A(0,4.56,.7,.54,.23,1.1,Q),I(0,4.66,1,0,6.03,-2.92,.041,Q),I(0,6.03,-2.92,0,4.39,-4.086,.01,Q),I(0,4.7,.32,0,5.36,-1.01,.029,Q),I(-.13,6,-2.92,.13,6,-2.92,.084,Q)}tt(-17.3,8.18,28,1985340,"\u4E2D \u74B0  CENTRAL"),tt(54,11.14,16,3163193,"\u897F \u74B0  WESTERN"),y();for(let _t of[8.18,11.14])I(-99,5.984,_t,97,5.984,_t,.007,6316123);for(let _t of[-76,-56,-34,-15,5.04,21,41,61,81]){for(let Lt of[-1,1]){let ft=_t===21&&Lt<0,st=ft?18.9:_t,gt=ft?6.55:Lt===-1?st>50?5.117:4.078:17.931;if(!(st===5.04&&Lt<0||st===41&&Lt<0)){j(st,gt,.341,.341),C(st,3.945,gt,.074,7.83,Q);for(let[Nt,O,k]of[[.27,.262,.48],[.812,.18,.746],[1.24,.206,.114],[1.364,.141,.196],[5.721,.12,.23],[6.105,.115,.255],[7.498,.136,.15]])C(st,Nt,gt,O,k,Q);if(S(st,7.846,gt,.176,.299,.176,Q),ft){C(st,.053,gt,.548,.119,11905945);for(let Nt=0;Nt<4;Nt++)C(st,.174+Nt*.113,gt,.305-Nt*.015,.114,Q);C(st,7.981,gt,.055,3.96,Q);for(let Nt of[-1,1])I(st,9.694,gt,st+.319*Nt,9.573,gt+.153,.048,Q),I(st+.337*Nt,9.602,gt+.152,st+.604*Nt,9.469,gt+.25,.166,8550761),S(st+.603*Nt,9.395,gt+.237,.33,.249,.33,nt)}else I(st,7.513,gt,st,6.694,gt-Lt*1.188,.03,Q),I(st,6.657,gt,st,6.657,gt-Lt*1.242,.051,Q),L(h,Q,st,6.575,gt-Lt*1.21,.56,.218,.56),S(st,6.35,gt-Lt*1.21,.324,.366,.324,nt)}}let xt=Lt=>_t===21?18.9+(Lt-6.55)*2.1/(17.931-6.55):_t;for(let[Lt,ft,st,gt]of[[_t===21?6.55:_t===41?3.12:_t>50?5.117:4.078,8.18,6.242,6.01],[8.18,11.14,6.01,6.01],[11.14,17.931,6.01,6.242]])I(xt(Lt),st,Lt,xt(ft),gt,ft,.01,Q)}y(),C(41,3.097,3.12,.062,6.23,Q),C(41,.546,3.12,.141,1.091,Q),j(41,3.12,.29,.29);let lt=new $e(.45,.027,6,32),mt=new ze(.543,.543,1.1,22,1,!0,0,Math.PI*.65),wt=new $e(.535,.016,6,22,Math.PI*.65);function ut(_t,xt,Lt){y(_t,xt,Lt),j(0,.49,1.4,2.94);for(let ft of[-1,1]){let st=ft*.62;L(lt,Q,st,.48,0,1,1,1,f.setFromAxisAngle(w,t/2));for(let gt=0;gt<14;gt++)I(st,.48,0,st,.48+.44*Math.sin(gt*e/14),.44*Math.cos(gt*e/14),.009,Q);I(st,.48,0,st*.63,.19,1.99,.036,W),I(st*.77,.661,.54,st*.76,1.87,-.29,.025,P),A(st*.77,.975,.074,.065,.23,.87,q)}I(-.69,.48,0,.69,.48,0,.052,Q),A(0,.67,0,1,.28,1.01,W),A(0,.856,0,.92,.18,.8,q),A(0,1.17,-.41,.98,.78,.1,7483173,-.1);for(let ft of[-1,1])A(.443*ft,1.17,-.474,.04,.71,.043,11173969,-.1),I(ft*.63,.49,0,ft*.535,1.53,-.46,.023,P),I(ft*.496,1.03,-.39,ft*.509,1.91,.38,.016,Q),I(ft*.499,.99,-.41,ft*.52,1.856,.051,.016,Q);for(let ft of[.87,1.42])A(0,ft,-.47+(1.22-ft)*.115,.914,.044,.058,P);for(let ft of[-1,1]){I(ft*.642,.48,0,ft*.705,.48,0,.083,P);for(let st=0;st<5;st++)I(ft*.49,1.02,.34-st*.137,ft*.5,1.28,.34-st*.137,.014,W);A(ft*.491,1.291,.06,.079,.069,.782,W)}for(let ft=-3;ft<=3;ft++)A(.121*ft,.948,.012,.022,.018,.65,7679522);It(0,1.15,-.49,.49,.202,"H.K.  "+(271+Math.round(Math.abs(_t*7+xt))),3680800,it,t),L(mt,3156259,0,1.408,.036,1,1,1,f.setFromEuler(new Ye(t,0,-t/2)));for(let ft=-2;ft<=2;ft++)L(wt,6509116,ft*.259,1.408,.036,1,1,1,f.setFromEuler(new Ye(0,t/2,0)));A(0,1.816,.476,1.12,.083,.15,3945776);for(let ft=-7;ft<=7;ft++)S(.07*ft,1.767,.52,.075,.095,.038,4601129);A(0,.43,.77,.92,.073,.49,W)}ut(6.65,-9.24,t-.17),ut(17.85,-10.764,.117),ut(-9.47,5.803,1.44),ut(6.634,32.468,t-.16),y();let St=et(128,128,_t=>{let xt=_t.createRadialGradient(64,64,1,64,64,64);xt.addColorStop(0,"#1d1005db"),xt.addColorStop(.56,"#1d100568"),xt.addColorStop(1,"#1d100500"),_t.fillStyle=xt,_t.fillRect(0,0,128,128)}),Xt=new On({map:St,transparent:!0,opacity:.78,depthWrite:!1});function Mt(_t,xt,Lt,ft,st){let gt=new Se(new yn(Lt,ft),Xt);gt.rotation.x=-t/2,gt.position.set(_t,st,xt),i.add(gt)}Mt(-17.3,8.18,13,4.3,.032),Mt(54,11.14,13,4.3,.032);for(let[_t,xt]of[[6.65,-9.24],[17.85,-10.764],[-9.47,5.803],[6.634,32.468]])Mt(_t,xt,2.78,3.4,.033);Mt(2,-20,5,79,.151),Mt(-20,2,79,5,.151);for(let[_t,xt,Lt]of[[6.34,48.7,3.19],[19.62,68.2,-.07],[7.23,88.21,2.17],[35.75,5.329,1.76],[46.23,-6.051,2.14],[19.52,86.171,.31]])ut(_t,xt,Lt),Mt(_t,xt,2.636,3.19,.033);c="traffic";let Ft=1973531,Wt=12170148,Kt=2040866,Gt=new $e(.316,.081,10,28),oe=new $e(.229,.016,6,28),jt=new $e(.45,.047,7,30,Math.PI*.988),ce=new De().setFromAxisAngle(w,t/2),X=new Je;X.moveTo(-1.904,.97),X.lineTo(-1.864,1.465),X.quadraticCurveTo(-1.815,1.771,-1.582,1.787),X.lineTo(.177,1.787),X.quadraticCurveTo(.37,1.787,.439,1.633),X.lineTo(.609,.968),X.closePath();let Ot=new mn(X,{depth:1.216,bevelEnabled:!0,bevelSize:.073,bevelThickness:.08,bevelSegments:3});function pt(_t,xt,Lt,ft){y(_t,xt,Lt),j(0,0,1.86,4.77),A(0,.454,0,1.17,.166,4.162,Kt),A(0,.747,-.652,1.412,.634,2.721,ft),L(Ot,Kt,.608,0,0,1,1,1,new De().setFromAxisAngle(w,-t/2)),A(0,1.39,.503,1.219,.501,.037,dt,-.258),A(0,1.39,.533,.028,.512,.03,Wt,-.258),A(0,1.382,-1.926,.97,.314,.077,dt,.082),A(0,.811,1.367,1.058,.646,1.44,ft),S(0,1.104,1.357,1.075,.232,1.456,ft),A(0,.827,2.096,.895,.808,.12,Wt),A(0,.825,2.166,.781,.733,.045,Ft);for(let st=-10;st<=10;st++)A(st*.035,.827,2.194,.011,.714,.019,Wt);S(0,1.266,2.083,.108,.118,.157,Wt),A(0,.519,2.22,.52,.155,.039,Ft),It(0,.519,2.25,.51,.143,String(1e3+Math.floor(Math.abs(54*_t+xt*17))),Ft,nt);for(let st of[-1,1])I(st*.515,1.63,.491,st*.22,1.375,.559,.012,Q),I(st*.22,1.375,.559,st*.425,1.379,.559,.017,Q),A(st*.372,.974,-2.077,.13,.069,.137,q);A(0,.714,-2.096,1.156,.562,.325,Kt);for(let st of[-1,1]){A(0,.381,st*2.313,1.713,.099,.11,Wt),A(st*.473,.399,2.31,.061,.245,.123,Wt),A(.72*st,.404,-.098,.389,.082,1.978,Ft),A(.916*st,.417,-.098,.038,.044,1.986,Wt),A(.712*st,1.089,-.635,.026,.034,2.556,Wt),A(.715*st,.767,-.731,.014,.604,.012,Ft);for(let gt of[-1.52,-.971,-.147]){let Nt=gt>-.3?.857:.432;A(st*.699,1.39,gt,.031,.492,Nt,Wt),A(st*.717,1.39,gt,.024,.454,Nt-.049,dt)}for(let gt of[-1.397,-.495])A(st*.737,1.008,gt,.042,.032,.159,Wt);for(let gt=0;gt<12;gt++)A(st*.531,.957,.943+.049*gt,.014,.249,.021,Ft,.18);I(st*.633,.954,1.91,st*.633,.954,2.095,.156,Wt),I(st*.633,.954,2.094,st*.633,.954,2.119,.133,16773573),I(st*.47,.951,1.961,st*.774,.951,1.961,.026,Kt),S(st*.672,.859,-2.012,.105,.147,.114,q);for(let gt of[-1.488,1.432]){L(Gt,Ft,st*.706,.397,gt,1,1,1,ce),I(st*.644,.397,gt,st*.778,.397,gt,.244,ft),L(oe,Wt,st*.782,.397,gt,1,1,1,ce);for(let Nt=0;Nt<13;Nt++){let O=e*Nt/13;I(st*.796,.397,gt,st*.795,.397+.225*Math.sin(O),gt+.225*Math.cos(O),.008,Wt)}S(st*.806,.397,gt,.132,.208,.208,Wt),L(jt,Kt,st*.73,.407,gt,1,1,3.887,ce)}}Mt(_t,xt,Math.abs(Math.cos(Lt))>.5?3.39:6.84,Math.abs(Math.cos(Lt))>.5?6.81:3.42,.024)}pt(6.774,76.612,Math.PI-.044,4536113),pt(19.203,49.184,.013,3094835),pt(-12.712,93.482,Math.PI/2+.014,2635069),pt(74.58,15.734,-Math.PI/2-.036,4470583),pt(-37.18,15.286,-Math.PI/2+.018,2700856),c="street",y();let yt=r.length,Bt=i.children.length;c="people",Kl({add:L,rod:I,ball:S,post:C,box:A,frame:y,solid:j,shadeGround:Mt,sidewalk:Te});let zt=r.splice(yt);l.push(...i.children.slice(Bt));let Qt=new Map,fe=[];for(let{shape:_t,kind:xt,section:Lt,small:ft,matrices:st,colors:gt}of o.values()){Qt.has(xt)||Qt.set(xt,yi(xt)),_t.attributes.color&&(Qt.get(xt).vertexColors=!0);let Nt=new yr(_t,Qt.get(xt),st.length);st.forEach((O,k)=>{Nt.setMatrixAt(k,O),Nt.setColorAt(k,gt[k])}),Nt.castShadow=!ft&&xt!=="SEA"&&xt!=="PANE",Nt.receiveShadow=!0,Nt.computeBoundingSphere(),Nt.matrixAutoUpdate=!1,i.add(Nt),ft&&fe.push({mesh:Nt,pedestrian:Lt==="people"}),Lt==="people"&&l.push(Nt)}r.push(...zt);function Te(_t,xt){return b.some(Lt=>{let ft=!1;for(let st=0,gt=Lt.length-1;st<Lt.length;gt=st++){let[Nt,O]=Lt[st],[k,Tt]=Lt[gt];O>xt!=Tt>xt&&_t<(k-Nt)*(xt-O)/(Tt-O)+Nt&&(ft=!ft)}return ft})}let ee=!0;function Ue(_t,xt,Lt){for(let{mesh:ft,pedestrian:st}of fe)ft.visible=(!st||ee)&&!Lt&&ft.boundingSphere.distanceToPoint(_t.position)<xt}return{blockers:r,sidewalk:Te,updateDetail:Ue,setPeople(_t){ee=_t,l.forEach(xt=>xt.visible=_t),r.length=yt,_t&&r.push(...zt)}}}var $t=i=>document.getElementById(i),we=$t("view"),We=$t("guide"),an=Math.PI;function X0(){let i=Xl(we);if(!i||i.isContextLost())return Cs("\u700F\u89BD\u5668\u672A\u80FD\u555F\u52D5 WebGL 2\u3002\u53EF\u5148\u7747\u8857\u666F\u622A\u5716\uFF0C\u958B\u555F\u786C\u4EF6\u52A0\u901F\u5F8C\u518D\u8A66\u3002");let t=new _r({canvas:we,context:i,antialias:!1}),e=matchMedia("(pointer: coarse)").matches,n=Math.min(i.getParameter(i.MAX_TEXTURE_SIZE),i.getParameter(i.MAX_RENDERBUFFER_SIZE)),r=new URLSearchParams(location.search).get("quality");try{r=r||localStorage.getItem("central1930.quality")}catch{}let o=ic(r,e,n),a=kr[o],c=sc(t,a),l=!1,u=!1;t.shadowMap.enabled=!0,t.shadowMap.type=Wa,t.shadowMap.autoUpdate=!1,t.shadowMap.needsUpdate=!0;let d=new ji,p=new He(58,1,.065,390);d.background=new se(16378578),d.fog=new vr(12571103,.0039);let h=new Se(new ti(295,40,24),new Ze({side:Be,depthWrite:!1,vertexShader:`varying vec3 dir;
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
      }`}));d.add(h),d.add(new Dr(15069439,16177850,1.43));let g=new Ur(16773593,3.49);g.position.set(51,99,63),g.castShadow=!0,d.add(g);let _=g.shadow;_.mapSize.set(a.shadow,a.shadow),Object.assign(_.camera,{left:-102,right:102,bottom:-105,top:107,near:1,far:315}),_.camera.updateProjectionMatrix(),_.bias=-12e-5,_.normalBias=.027;let{blockers:m,setPeople:f,sidewalk:w,updateDetail:y}=th(d),M=[["chater",13.48,10.37,-1.251,.288,1.059,"\u906E\u6253\u9053\u53E3","CHATER ROAD","\u65BC\u4EC1\u884C\u8207\u4E9E\u6B77\u5C71\u5927\u884C"],["south",12.32,7.178,an+.004,.195,1.45,"\u7562\u6253\u8857\u5357\u671B","PEDDER STREET","\u7687\u540E\u5927\u9053\u4E2D\u65B9\u5411 \xB7 \u4E9E\u7D30\u4E9E\u884C\u5713\u9802"],["pedder",21.77,48.781,2.103,.526,.81,"\u7562\u6253\u884C","PEDDER BUILDING","\u7562\u6253\u8857 12 \u865F \xB7 \u4E09\u958B\u9593\u7ACB\u9762"],["queens",11.51,59.741,-3.107,.321,1,"\u7687\u540E\u5927\u9053\u4E2D","QUEEN\u2019S ROAD CENTRAL","\u83EF\u4EBA\u884C\u3001\u9999\u6E2F\u5927\u9152\u5E97\u5357\u7FFC\u8207\u4E9E\u7D30\u4E9E\u884C"],["china",27.51,100.12,1.013,.398,1.03,"\u83EF\u4EBA\u884C","CHINA BUILDING","\u8857\u89D2\u5546\u8216\u8207\u9A0E\u6A13"],["hotel",4.946,99.61,-.962,.403,.924,"\u9999\u6E2F\u5927\u9152\u5E97","HONGKONG HOTEL","\u5357\u7FFC \xB7 \u5411\u5317\u671B\u7562\u6253\u8857"],["union",10.9,42.3,0,.239,1,"\u7562\u6253\u8857\u5317\u671B","PEDDER STREET","\u5411\u5317\u671B\u90F5\u653F\u7E3D\u5C40\u3001\u65BC\u4EC1\u884C\u53CA\u535C\u516C\u78BC\u982D"],["gloucester",13.6,-25.25,an,.332,1,"\u5FB7\u8F14\u9053\u4E2D","DES VOEUX ROAD","\u544A\u7F85\u58EB\u6253\u884C\u9418\u6A13\u53CA\u6021\u548C\u5927\u5EC8"],["jardine",21.432,11.65,2.279,.303,1.1,"\u6021\u548C\u5927\u5EC8","JARDINE HOUSE","\u5411\u897F\u5357\u671B\u82B1\u5D17\u77F3\u62F1\u5ECA"],["pier",12.57,-38.36,0,.084,1.54,"\u535C\u516C\u78BC\u982D","BLAKE PIER","\u6614\u65E5\u6D77\u5CB8\u7DDA"],["detail",17.8,14.72,.807,.483,1,"\u90F5\u653F\u7E3D\u5C40","GENERAL POST OFFICE","\u6771\u5357\u89D2\u6A13 \xB7 \u53EF\u653E\u5927\u7D30\u770B\u77F3\u62F1"],["start",36.955,15.307,3*an/8,0,1,"\u7562\u6253\u8857","PEDDER STREET","\u90F5\u653F\u7E3D\u5C40\u539F\u76F8\u53D6\u666F\u9EDE"]],H=[["\u7B2C\u4E09\u4EE3\u90F5\u653F\u7E3D\u5C40",-16,23,-18,"detail"],["\u4E9E\u6B77\u5C71\u5927\u884C",61,25,-1,"chater"],["\u7562\u6253\u884C",-4,36,60.5,"pedder"],["\u4E9E\u7D30\u4E9E\u884C",13,42,108,"queens"],["\u65BC\u4EC1\u884C",40,28,-21,"union"],["\u544A\u7F85\u58EB\u6253\u884C",40,37,34,"gloucester"],["\u6021\u548C\u5927\u5EC8",-14,20,31,"jardine"],["\u83EF\u4EBA\u884C",-13,31,84,"china"],["\u9999\u6E2F\u5927\u9152\u5E97\u5357\u7FFC",38,26,78,"hotel"],["\u535C\u516C\u78BC\u982D",13,7,-75,"pier"]].map(([O,k,Tt,Et,Ut])=>{let kt=document.createElement("button");return kt.textContent=O,kt.className="landmark",kt.title="\u524D\u5F80"+O,kt.onclick=()=>fe(Ut),$t("atlas").appendChild(kt),[kt,new G(k,Tt,Et)]});function L(){p.updateMatrixWorld();let O=[];for(let[k,Tt]of H){let Et=Tt.clone().project(p),Ut=(1+Et.x)*innerWidth*.5,kt=(1-Et.y)*innerHeight*.5,le=k.textContent.length*(innerWidth<610?6.5:7.6)+12;k.hidden=Et.z>1||Et.z<-1||kt<105||kt>innerHeight-132||Ut<le+5||Ut>innerWidth-le-5||O.some(([ge,E,Z])=>Math.abs(Ut-ge)<le+Z+5&&Math.abs(kt-E)<44),k.hidden||(O.push([Ut,kt,le]),k.style.left=Ut+"px",k.style.top=kt+"px")}}let A=new Zn;A.renderOrder=3;let z=new Se(new Ar(.96,3.4,16),new On({color:16036680,depthTest:!1}));z.rotation.z=an,z.position.y=3.55,A.add(z);let C=new Se(new ti(1.13,18,12),new On({color:16764532,depthTest:!1}));C.position.y=5.27,C.renderOrder=4,A.add(C),d.add(A);let S=new se(2837067),I=new G,rt=new G(36.955,1.65,15.307),j=3*an/8,et=1,Q=null,P=1,W=$t("archive");function B(){let O=innerWidth/innerHeight;p.aspect=O;let k=u?Math.min(innerHeight*.85/1155,innerWidth*.98/889):Math.min(innerHeight*.86/1155,innerWidth*1.55/889),Tt=k*1264,Et=innerHeight/(2*Math.tan((O<1?70:56)*an/360)),Ut=nt?0:et;if(p.fov=Math.atan(innerHeight/(2*(nt?1:P)*(Et+(Tt-Et)*Ut)))*360/an,p.updateProjectionMatrix(),Ut>0){let kt=u?-35*k:-(O>1?.117:.035)*innerWidth,le=378.5*k;p.projectionMatrix.elements[8]=-2*kt*Ut/innerWidth,p.projectionMatrix.elements[9]=2*le*Ut/innerHeight,p.projectionMatrixInverse.copy(p.projectionMatrix).invert()}u&&(W.style.width=k*889+"px",W.style.height=k*1155+"px")}let q=0,it=0,nt=!1,dt=0,At=0,ct=0,vt=1,It=new Set,ht=new Rt,bt=new Map,Pt=new G(13,5,26.5),Ct=!0,V=1,F=1,$=1,b=!1,T=!1,R,U=0,D=0,Y=0,J=0;function x(O,k=!1){if(o=ic(O,e,n),a=kr[o],$t("quality").value=o,we.dataset.quality=o,k)try{localStorage.setItem("central1930.quality",o)}catch{}c.dispose(),c=sc(t,a),_.map&&(_.map.dispose(),_.map=null),_.mapSize.set(a.shadow,a.shadow),t.shadowMap.needsUpdate=!0,U=D=0,F=$=1,tt()}$t("quality").value=we.dataset.quality=o,$t("quality").onchange=O=>x(O.target.value,!0),$t("metrics").onchange=O=>document.body.classList.toggle("metrics",O.target.checked);function v(){t.setPixelRatio(V*$),$t("resolution").textContent=we.width+" \xD7 "+we.height+"\u3000\u9670\u5F71 "+a.shadow+"\u3000WebGL 2",Ct=!0}let N=()=>document.pointerLockElement===we;function tt(){nt?lt():B(),V=Gl(a,innerWidth,innerHeight,devicePixelRatio,n),t.setDrawingBufferSize(innerWidth,innerHeight,V*$),v()}window.addEventListener("resize",tt),tt();function lt(){if(Ct=!0,B(),nt){let O=Bn.degToRad(p.fov/2);ct=vt*Math.max(72,48/Math.tan(O),Math.min(120,36/(Math.tan(O)*p.aspect))),p.position.setFromSphericalCoords(Math.min(286,Math.max(28,24/Math.sin(At),ct)),an/2-At,dt).add(Pt),p.lookAt(Pt),L(),d.fog.density=.0023}else p.position.copy(I),p.rotation.set(it,q,0,"YXZ"),d.fog.density=.0039;h.position.copy(p.position),$t("dial").style.transform="rotate("+(nt?dt:q)+"rad)"}let mt;function wt(O){let k=$t("toast");k.textContent=O,k.style.opacity="1",clearTimeout(mt),mt=setTimeout(()=>k.style.opacity="0",1900)}function ut(){$t("tips").innerHTML=nt?'<span class="key">\u62D6\u66F3\u65CB\u8F49</span>\u6EFE\u8F2A\u7E2E\u653E<span class="key">\u9EDE\u5730\u6A19\u6216\u8DEF\u9762\u843D\u8857</span>':'<span class="key"><kbd>W A S D</kbd> \u884C\u8D70</span><span class="key"><svg viewBox="0 0 24 24"><rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 2v7M5 10h14"/></svg>'+(N()?"\u79FB\u52D5\u74B0\u8996":"\u62D6\u66F3\u74B0\u8996")+"</span>"+(N()?'<span class="key"><kbd>Esc</kbd> \u89E3\u9664</span>':'<span class="key">\u6EFE\u8F2A\u653E\u5927</span>'),$t("mobileTips").textContent=nt?"\u62D6\u66F3\u65CB\u8F49 \xB7 \u96D9\u6307\u7E2E\u653E \xB7 \u9EDE\u5730\u6A19\u6216\u8DEF\u9762\u843D\u8857":"\u5DE6\u624B\u884C\u8D70 \xB7 \u53F3\u624B\u8F49\u5411 \xB7 \u96D9\u6307\u7E2E\u653E"}function St(O){N()&&document.exitPointerLock(),jt(),nt=O,h.visible=!nt,d.background=nt?S:new se(16378578),A.visible=nt,A.position.set(I.x,0,I.z),document.body.classList.toggle("bird",nt),$t("air").setAttribute("aria-pressed",nt),$t("walk").setAttribute("aria-pressed",!nt),nt&&(dt=.183,At=1.137,vt=innerWidth>innerHeight?2.61:2.69),lt(),ut()}function Xt(){I.copy(rt),q=j,it=0,et=1,P=1,Bt("\u7562\u6253\u8857","PEDDER STREET"),St(!1)}let Mt=.32;function Ft(O,k){let Tt=Math.tan(.49),Et=O>2.06&&O<23&&k>-62&&k<104.25,Ut=O>-32&&O<53&&k>90.61&&k<104.27,kt=O>-50&&O<85&&k>2.09&&k<19.37,le=O>25.8&&O<81&&k>4.04-Tt*(O-25.81)&&k<9.04-Tt*(O-25.81);return!(Et||Ut||kt||le)||O>=25.81&&k<4.04-Tt*(O-25.81)||O>=48.02&&k<4.99&&k>-3.51-Tt*Math.max(0,O-50.7)?!1:!m.some(([ge,E,Z,ot])=>O>ge-Mt&&O<Z+Mt&&k>E-Mt&&k<ot+Mt)}function Wt(O,k){Ft(I.x+O,I.z)&&(I.x+=O),Ft(I.x,I.z+k)&&(I.z+=k)}function Kt(O,k){let Tt=new Nr;Tt.setFromCamera(new Rt(O/innerWidth*2-1,1-k/innerHeight*2),p);let Et=Tt.ray.intersectPlane(new fn(new G(0,1,0),0),new G);if(Et)for(let Ut=0;Ut<=2.5;Ut+=.15)for(let kt=0;kt<18;kt++){let le=Et.x+Ut*Math.cos(kt*an/9),ge=Et.z+Ut*Math.sin(kt*an/9);if(Ft(le,ge)){I.set(le,1.65,ge),q=Math.atan2(le,ge),et=0,it=.16,P=1,Bt(...zt(le,ge)),St(!1);return}}wt("\u8ACB\u9EDE\u9078\u7562\u6253\u8857\u6216\u5FB7\u8F14\u9053\u4E2D\u7684\u8DEF\u9762")}function Gt(O,k,Tt){nt?(dt-=O*Tt,At=Bn.clamp(At+k*Tt,.22,1.54)):(q-=O*Tt,it=Bn.clamp(it-k*Tt,-1.31,1.43)),lt()}function oe(O){if(!nt){P=Bn.clamp(P/O,.78,3.25),lt();return}vt=Bn.clamp(vt*O,.3,3.12),lt()}function jt(){It.clear(),bt.clear(),ht.set(0,0),$t("stick").firstElementChild.style.transform=""}function ce(){if(We.open){We.close();return}N()&&document.exitPointerLock(),jt(),We.showModal()}function X(){(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>wt("\u700F\u89BD\u5668\u672A\u80FD\u9032\u5165\u5168\u87A2\u5E55"))}document.fullscreenEnabled||($t("full").style.display="none");function Ot(){l=!l,$t("film").setAttribute("aria-pressed",String(l)),$t("filmLabel").textContent=l?"\u9ED1\u767D":"\u5F69\u8272",$t("film").title=l?"\u5207\u63DB\u81F3\u5F69\u8272 (C)":"\u5207\u63DB\u81F3\u9ED1\u767D (C)",Ct=!0}function pt(){if(u)return;Q={clean:document.body.classList.contains("clean"),eye:I.clone(),heading:q,pitch:it,shift:et,air:nt,azimuth:dt,elevation:At,zoom:vt,mono:l,lens:P,cn:$t("here").textContent,en:$t("hereEn").textContent},u=!0,l=!0,document.body.classList.remove("clean"),document.body.classList.add("compare");let O=W.querySelector("img");O.hasAttribute("src")||(O.src="./dist/pedder-reference.webp"),Xt(),$t("split").focus()}function yt(){u&&(u=!1,document.body.classList.remove("compare"),document.body.classList.toggle("clean",Q.clean),I.copy(Q.eye),{heading:q,pitch:it,shift:et,mono:l,lens:P}=Q,Bt(Q.cn,Q.en),St(Q.air),{azimuth:dt,elevation:At,zoom:vt}=Q,lt(),we.focus())}$t("people").onchange=()=>{let O=$t("people").checked;if(f(O),O&&!Ft(I.x,I.z))t:for(let k=.1;k<=2;k+=.1)for(let Tt=0;Tt<24;Tt++){let Et=I.x+k*Math.cos(Tt*an/12),Ut=I.z+k*Math.sin(Tt*an/12);if(Ft(Et,Ut)){I.x=Et,I.z=Ut;break t}}t.shadowMap.needsUpdate=!0,lt(),We.open||wt(O?"\u5DF2\u986F\u793A\u884C\u4EBA":"\u5DF2\u96B1\u85CF\u884C\u4EBA")},$t("compare").onclick=pt,$t("return").onclick=yt,$t("split").oninput=O=>W.style.setProperty("--cut",O.target.value+"%"),$t("film").onclick=Ot,$t("clean").onclick=()=>document.body.classList.toggle("clean"),$t("full").onclick=X,document.addEventListener("fullscreenchange",()=>{$t("full").title=document.fullscreenElement?"\u9000\u51FA\u5168\u87A2\u5E55 (F)":"\u5168\u87A2\u5E55 (F)"}),$t("reset").onclick=()=>{Xt(),wt("\u5DF2\u8FD4\u56DE\u8D77\u9EDE")},$t("help").onclick=$t("close").onclick=$t("go").onclick=ce,We.addEventListener("click",O=>{let k=We.getBoundingClientRect();O.target===We&&(O.clientX<k.left||O.clientX>k.right||O.clientY<k.top||O.clientY>k.bottom)&&We.close()}),$t("walk").onclick=()=>{St(!1),we.focus()};function Bt(O,k){$t("here").textContent=O,$t("hereEn").textContent=k}function zt(O,k){return k>91.45?["\u7687\u540E\u5927\u9053\u4E2D","QUEEN\u2019S ROAD CENTRAL"]:O>29&&k<5.6?["\u906E\u6253\u9053","CHATER ROAD"]:(O<4||O>22)&&k>4.2&&k<19.92?["\u5FB7\u8F14\u9053\u4E2D","DES VOEUX ROAD"]:["\u7562\u6253\u8857","PEDDER STREET"]}let Qt=0;function fe(O,k=!0){let Tt=M.findIndex(at=>at[0]===O);if(Tt<0)return;let[,Et,Ut,kt,le,ge,E,Z,ot]=M[Tt];We.open&&We.close(),O==="start"?Xt():(et=0,I.set(Et,w(Et,Ut)?1.782:1.65,Ut),q=kt,it=le,P=ge,Bt(E,Z),St(!1)),Qt=(Tt+1)%M.length,k&&wt(ot),we.focus()}for(let[O,,,,,,k]of M){let Tt=document.createElement("button");Tt.textContent=k,Tt.onclick=()=>fe(O),$t("scenes").appendChild(Tt)}$t("stops").onclick=()=>fe(M[Qt][0]),$t("air").onclick=()=>{St(!0),we.focus()},$t("compass").onclick=()=>{dt=q=et=0,it=.09,lt(),wt("\u5DF2\u9762\u5411\u5834\u666F\u5317\u65B9")},window.addEventListener("blur",jt),document.addEventListener("visibilitychange",jt),document.addEventListener("keydown",O=>{if(!(T||b||O.metaKey||O.ctrlKey||O.altKey)&&O.target.tagName!=="SELECT"){if(!u&&O.code==="KeyH"&&!O.repeat&&ce(),u){!O.repeat&&(O.code==="Escape"||O.code==="KeyB")&&yt();return}if(!We.open){if(O.code==="KeyB"&&!O.repeat){pt();return}["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Space"].includes(O.code)&&O.target.tagName!=="BUTTON"&&O.preventDefault(),It.add(O.code),!O.repeat&&(O.code==="KeyC"&&Ot(),O.code==="KeyP"&&$t("clean").click(),O.code==="KeyR"&&$t("reset").click(),O.code==="KeyJ"&&$t("people").click(),O.code==="KeyT"&&$t("stops").click(),O.code==="KeyV"&&St(!nt),O.code==="KeyF"&&document.fullscreenEnabled&&X())}}}),document.addEventListener("keyup",O=>It.delete(O.code)),document.addEventListener("pointerlockchange",()=>{document.body.classList.toggle("locked",N()),jt(),ut()}),document.addEventListener("mousemove",O=>{N()&&Gt(O.movementX,O.movementY,.00235)});let Te=()=>{let[O,k]=[...bt.values()];return Math.hypot(O.x-k.x,O.y-k.y)};we.addEventListener("pointerdown",O=>{u||N()||O.button!==0||(we.setPointerCapture(O.pointerId),bt.set(O.pointerId,{x:O.clientX,y:O.clientY,delta:0}),bt.size>1&&bt.forEach(k=>k.delta=10))}),we.addEventListener("pointermove",O=>{let k=bt.get(O.pointerId);if(!k||N())return;let Tt=bt.size>1,Et=Tt?Te():0,Ut=O.clientX-k.x,kt=O.clientY-k.y;if(k.delta+=Math.hypot(Ut,kt),k.x=O.clientX,k.y=O.clientY,Tt){Et>1&&oe(Et/Math.max(1,Te()));return}Gt(Ut,kt,O.pointerType==="mouse"?.004:.005)}),we.addEventListener("pointerup",O=>{let k=bt.get(O.pointerId);if(bt.delete(O.pointerId),!(!k||k.delta>5)){if(nt)Kt(O.clientX,O.clientY);else if(O.pointerType==="mouse"&&we.requestPointerLock)try{we.requestPointerLock()?.catch(()=>wt("\u6309\u4F4F\u6ED1\u9F20\u62D6\u66F3\u5373\u53EF\u74B0\u8996"))}catch{wt("\u6309\u4F4F\u6ED1\u9F20\u62D6\u66F3\u5373\u53EF\u74B0\u8996")}}}),we.addEventListener("pointercancel",O=>bt.delete(O.pointerId)),we.addEventListener("wheel",O=>{!u&&!We.open&&(O.preventDefault(),oe(Math.exp(O.deltaY*.001)))},{passive:!1});let ee=$t("stick");function Ue(O){let k=ee.getBoundingClientRect(),Tt=k.width*.34;ht.set(O.clientX-k.left-k.width/2,O.clientY-k.top-k.height/2).divideScalar(Tt).clampLength(0,1),ee.firstElementChild.style.transform="translate("+ht.x*Tt+"px,"+ht.y*Tt+"px)"}ee.onpointerdown=O=>{ee.setPointerCapture(O.pointerId),Ue(O)},ee.onpointermove=O=>{ee.hasPointerCapture(O.pointerId)&&Ue(O)},ee.onlostpointercapture=()=>{ht.set(0,0),ee.firstElementChild.style.transform=""},Xt();let _t=new URLSearchParams(window.location.search).get("view");_t==="photo"?pt():_t==="map"?St(!0):_t&&fe(_t,!1);let xt=O=>Number(It.has(O)),Lt=new G;function ft(O){Ct&&(J=O);let k=O-J<240,Tt=k?F:1;if($!==Tt&&($=Tt,v()),!Ct&&!k){U=D=0;return}if(y(p,a.detail,nt),c(d,p,l,nt),Ct=!1,!D){D=O;return}if(U++,O-D>=800){let Et=U*1e3/(O-D);$t("rate").textContent=Math.round(Et),F=Wl(F,Et,e),U=0,D=O}}function st(O){if(b||T)return;let k=Math.max(0,Math.min(.075,(O-Y)/1e3));if(Y=O,!We.open&&!u){let Tt=xt("KeyD")-xt("KeyA")+ht.x,Et=xt("KeyW")-xt("KeyS")-ht.y,Ut=xt("ArrowRight")-xt("ArrowLeft"),kt=xt("ArrowDown")-xt("ArrowUp");if((Ut||kt)&&Gt(Ut,kt,k*1.4),Lt.copy(I),nt)(Tt||Et)&&Gt(Tt,-Et,k);else{let le=k*(It.has("ShiftLeft")||It.has("ShiftRight")?3.9:1.52)/Math.max(1,Math.hypot(Tt,Et));if(Wt((Tt*Math.cos(q)-Et*Math.sin(q))*le,(-Tt*Math.sin(q)-Et*Math.cos(q))*le),I.y=Bn.damp(I.y,1.65+(w(I.x,I.z)?.132:0),16,k),Tt||Et){let ge=zt(I.x,I.z);$t("here").textContent!==ge[0]&&Bt(...ge)}}if(!nt&&et>0){let le=I.distanceTo(rt),ge=Math.abs(q-j)+Math.abs(it),E=Math.min(et,1-Bn.smoothstep(le,0,8),1-Bn.smoothstep(ge,.12,1.1));E!==et&&(it+=(et-E)*.208,et=E,lt())}I.distanceToSquared(Lt)>1e-10&&lt()}try{ft(O)}catch(Tt){return i.isContextLost()?void 0:gt(Tt)}Nt=requestAnimationFrame(st)}function gt(O){console.error(O),T=!0,b=!0,clearTimeout(R),jt(),N()&&document.exitPointerLock(),Cs("\u672A\u80FD\u7E7C\u7E8C\u7E6A\u88FD 3D \u8857\u666F\u3002\u8ACB\u95DC\u9589\u5176\u4ED6\u4F54\u7528\u5716\u50CF\u8A18\u61B6\u9AD4\u5605\u5206\u9801\uFF0C\u518D\u8A66\u4F4E\u756B\u8CEA\u3002")}we.addEventListener("webglcontextlost",O=>{O.preventDefault(),!T&&(b=!0,jt(),cancelAnimationFrame(Nt),N()&&document.exitPointerLock(),We.open&&We.close(),$t("loading").textContent="\u5716\u50CF\u9023\u7DDA\u4E2D\u65B7\uFF0C\u6B63\u5617\u8A66\u7528\u4F4E\u756B\u8CEA\u6062\u5FA9\u2026",$t("loading").hidden=!1,clearTimeout(R),R=setTimeout(()=>{b&&Cs("\u5716\u50CF\u9023\u7DDA\u4ECD\u672A\u6062\u5FA9\uFF0C\u4F60\u53EF\u4EE5\u5148\u7747\u8857\u666F\u622A\u5716\u3002")},8e3))}),we.addEventListener("webglcontextrestored",()=>{if(!(!b||T)){clearTimeout(R);try{document.body.classList.remove("fallback"),$t("offline").hidden=!0,u&&document.body.classList.add("compare"),nt&&document.body.classList.add("bird"),x("low"),lt(),b=!1,Y=performance.now(),ft(Y),$t("loading").hidden=!0,Nt=requestAnimationFrame(st),wt("\u5DF2\u7528\u4F4E\u756B\u8CEA\u6062\u5FA9\u8857\u666F\uFF0C\u53EF\u65BC\u5C0E\u89BD\u5167\u66F4\u6539\u756B\u8CEA")}catch(O){gt(O)}}});let Nt=0;try{if(Y=performance.now(),ft(Y),i.isContextLost())return;$t("loading").hidden=!0,Nt=requestAnimationFrame(st)}catch(O){i.isContextLost()||gt(O)}}try{X0()}catch(i){Cs("\u5EFA\u7ACB\u8857\u666F\u6642\u767C\u751F\u932F\u8AA4\uFF0C\u53EF\u5148\u7747\u8857\u666F\u622A\u5716\u3002"),console.error(i)}})();
