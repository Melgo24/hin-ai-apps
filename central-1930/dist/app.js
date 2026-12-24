(()=>{var Yr=Math.PI,ph=[["chater",13.48,10.37,-1.251,.288,1.059,"\u906E\u6253\u9053\u53E3","CHATER ROAD","\u65BC\u4EC1\u884C\u8207\u4E9E\u6B77\u5C71\u5927\u884C"],["south",12.32,7.178,Yr+.004,.195,1.45,"\u7562\u6253\u8857\u5357\u671B","PEDDER STREET","\u7687\u540E\u5927\u9053\u4E2D\u65B9\u5411 \xB7 \u4E9E\u7D30\u4E9E\u884C\u5713\u9802"],["pedder",21.77,48.781,2.103,.526,.81,"\u7562\u6253\u884C","PEDDER BUILDING","\u7562\u6253\u8857 12 \u865F \xB7 \u4E09\u958B\u9593\u7ACB\u9762"],["queens",11.51,59.741,-3.107,.321,1,"\u7687\u540E\u5927\u9053\u4E2D","QUEEN\u2019S ROAD CENTRAL","\u83EF\u4EBA\u884C\u3001\u9999\u6E2F\u5927\u9152\u5E97\u5357\u7FFC\u8207\u4E9E\u7D30\u4E9E\u884C"],["china",27.51,100.12,1.013,.398,1.03,"\u83EF\u4EBA\u884C","CHINA BUILDING","\u8857\u89D2\u5546\u8216\u8207\u9A0E\u6A13"],["hotel",4.946,99.61,-.962,.403,.924,"\u9999\u6E2F\u5927\u9152\u5E97","HONGKONG HOTEL","\u5357\u7FFC \xB7 \u5411\u5317\u671B\u7562\u6253\u8857"],["union",10.9,42.3,0,.239,1,"\u7562\u6253\u8857\u5317\u671B","PEDDER STREET","\u5411\u5317\u671B\u90F5\u653F\u7E3D\u5C40\u3001\u65BC\u4EC1\u884C\u53CA\u535C\u516C\u78BC\u982D"],["gloucester",13.6,-25.25,Yr,.332,1,"\u5FB7\u8F14\u9053\u4E2D","DES VOEUX ROAD","\u544A\u7F85\u58EB\u6253\u884C\u9418\u6A13\u53CA\u6021\u548C\u5927\u5EC8"],["jardine",21.432,11.65,2.279,.303,1.1,"\u6021\u548C\u5927\u5EC8","JARDINE HOUSE","\u5411\u897F\u5357\u671B\u82B1\u5D17\u77F3\u62F1\u5ECA"],["pier",12.57,-38.36,0,.084,1.54,"\u535C\u516C\u78BC\u982D","BLAKE PIER","\u6614\u65E5\u6D77\u5CB8\u7DDA"],["detail",17.8,14.72,.807,.483,1,"\u90F5\u653F\u7E3D\u5C40","GENERAL POST OFFICE","\u6771\u5357\u89D2\u6A13 \xB7 \u53EF\u653E\u5927\u7D30\u770B\u77F3\u62F1"],["start",36.955,15.307,3*Yr/8,0,1,"\u7562\u6253\u8857","PEDDER STREET","\u90F5\u653F\u7E3D\u5C40\u539F\u76F8\u53D6\u666F\u9EDE"]],mh=[["clock",3.935,-35.8,-2.739,.512,1.92,"\u544A\u7F85\u58EB\u6253\u884C\u9418\u6A13","GLOUCESTER BUILDING","\u5341\u544E\u9418\u9762 \xB7 \u659C\u9802\u9418\u6A13"],["arcade",.85,-6.04,-.349,.067,1,"\u90F5\u5C40\u62F1\u5ECA","POST OFFICE ARCADE","\u6CBF\u7562\u6253\u8857\u67F1\u5ECA\u5411\u6D77\u65C1\u884C"],["deck",12.24,-77.78,-.14,.104,1,"\u78BC\u982D\u4E0A\u84CB","BLAKE PIER SHELTER","\u4EF0\u671B\u92FC\u6841\u67B6\uFF0C\u6CBF\u4E2D\u592E\u901A\u9053\u53EF\u884C\u5230\u6D77\u908A"],["harbour",7.96,-127.77,.832,.056,1.29,"\u78BC\u982D\u671B\u6D77","VICTORIA HARBOUR","\u6D77\u5CB8\u3001\u5C71\u5F62\u53CA\u8239\u96BB\u5C6C\u63A8\u7B97\u53CA\u8996\u89BA\u88DC\u5145"]],bi=[...ph,...mh];function Zr(i,t){return t<-77&&Math.abs(i-13)<=6.1&&t>=-138?.132:t<-64.85&&t>=-77.05&&Math.abs(i-13)<=19.21?.068:0}function pc(i,t,e){let n=(a,c)=>1.65+(Zr(a,c)||(e(a,c)?.132:0));function r(a,c){let l=Math.tan(.49),f=a>2.06&&a<23&&c>-65.05&&c<104.25,u=c<=-65&&c>-76.62&&a>-4.77&&a<30.77,p=c<=-76.55&&c>-137.24&&Math.abs(a-13)<5.35,h=a>.48&&a<2.15&&c<-3.18&&c>-40.27||c>.48&&c<2.16&&a<-3.18&&a>-40.27,m=a>-32&&a<53&&c>90.61&&c<104.27,_=a>-50&&a<85&&c>2.09&&c<19.37,g=a>25.8&&a<81&&c>4.04-l*(a-25.81)&&c<9.04-l*(a-25.81);return!(f||m||_||g||u||p||h)||a>=25.81&&c<4.04-l*(a-25.81)&&!u||a>=48.02&&c<4.99&&c>-3.51-l*Math.max(0,a-50.7)?!1:!t.some(([d,b,S,y])=>a>d-.32&&a<S+.32&&c>b-.32&&c<y+.32)}function o(a,c){!a&&!c||(r(i.x+a,i.z)&&(i.x+=a),r(i.x,i.z+c)&&(i.z+=c))}return{height:n,free:r,move:o}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ka="170";var gh=0,mc=1,_h=2;var wl=1,ja=2,Rn=3,Qn=0,Ve=1,In=2,$n=0,Hi=1,gc=2,_c=3,vc=4,vh=5,hi=100,xh=101,yh=102,Mh=103,Sh=104,bh=200,Th=201,Eh=202,wh=203,Co=204,Ro=205,Ah=206,Ch=207,Rh=208,Ih=209,Ph=210,Lh=211,Dh=212,Uh=213,Nh=214,Io=0,Po=1,Lo=2,qi=3,Do=4,Uo=5,No=6,Fo=7,Al=0,Fh=1,Oh=2,Kn=0,Bh=1,zh=2,kh=3,Vh=4,Hh=5,Gh=6,Wh=7;var Cl=300,Yi=301,Zi=302,Oo=303,Bo=304,kr=306,Un=1e3,di=1001,zo=1002,en=1003,Xh=1004;var Ds=1005;var tn=1006,Jr=1007;var Pn=1008,Rl=1008,Nn=1009,Il=1010,Pl=1011,Ss=1012,Qa=1013,Fn=1014,yn=1015,Is=1016,tc=1017,ec=1018,Ji=1020,Ll=35902,Dl=1021,Ul=1022,dn=1023,Nl=1024,Fl=1025,Gi=1026,$i=1027,nc=1028,ic=1029,Ol=1030,sc=1031;var rc=1033,rr=33776,or=33777,ar=33778,cr=33779,ko=35840,Vo=35841,Ho=35842,Go=35843,Wo=36196,Xo=37492,qo=37496,Yo=37808,Zo=37809,Jo=37810,$o=37811,Ko=37812,jo=37813,Qo=37814,ta=37815,ea=37816,na=37817,ia=37818,sa=37819,ra=37820,oa=37821,lr=36492,aa=36494,ca=36495,Bl=36283,la=36284,ha=36285,ua=36286;var hr=2300,fa=2301,$r=2302,xc=2400,yc=2401,Mc=2402;var qh=3200,Yh=3201;var zl=0,Zh=1,Zn="",ke="srgb",ss="srgb-linear",Vr="linear",_e="srgb";var Ti=7680;var Sc=519,Jh=512,$h=513,Kh=514,kl=515,jh=516,Qh=517,tu=518,eu=519,bc=35044;var Tc="300 es",Ln=2e3,ur=2001,ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ec=1234567,_s=Math.PI/180,bs=180/Math.PI;function yi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[i&255]+Be[i>>8&255]+Be[i>>16&255]+Be[i>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function Ne(i,t,e){return Math.max(t,Math.min(e,i))}function oc(i,t){return(i%t+t)%t}function nu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function iu(i,t,e){return i!==t?(e-i)/(t-i):0}function vs(i,t,e){return(1-e)*i+e*t}function su(i,t,e,n){return vs(i,t,1-Math.exp(-e*n))}function ru(i,t=1){return t-Math.abs(oc(i,t*2)-t)}function ou(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function au(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function cu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function lu(i,t){return i+Math.random()*(t-i)}function hu(i){return i*(.5-Math.random())}function uu(i){i!==void 0&&(Ec=i);let t=Ec+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function fu(i){return i*_s}function du(i){return i*bs}function pu(i){return(i&i-1)===0&&i!==0}function mu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function gu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function _u(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),f=o((t+n)/2),u=r((t-n)/2),p=o((t-n)/2),h=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*f,c*u,c*p,a*l);break;case"YZY":i.set(c*p,a*f,c*u,a*l);break;case"ZXZ":i.set(c*u,c*p,a*f,a*l);break;case"XZX":i.set(a*f,c*m,c*h,a*l);break;case"YXY":i.set(c*h,a*f,c*m,a*l);break;case"ZYZ":i.set(c*m,c*h,a*f,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function zi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function He(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var gn={DEG2RAD:_s,RAD2DEG:bs,generateUUID:yi,clamp:Ne,euclideanModulo:oc,mapLinear:nu,inverseLerp:iu,lerp:vs,damp:su,pingpong:ru,smoothstep:ou,smootherstep:au,randInt:cu,randFloat:lu,randFloatSpread:hu,seededRandom:uu,degToRad:fu,radToDeg:du,isPowerOfTwo:pu,ceilPowerOfTwo:mu,floorPowerOfTwo:gu,setQuaternionFromProperEuler:_u,normalize:He,denormalize:zi},wt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},oe=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=c,f[6]=n,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],f=n[4],u=n[7],p=n[2],h=n[5],m=n[8],_=s[0],g=s[3],d=s[6],b=s[1],S=s[4],y=s[7],F=s[2],R=s[5],T=s[8];return r[0]=o*_+a*b+c*F,r[3]=o*g+a*S+c*R,r[6]=o*d+a*y+c*T,r[1]=l*_+f*b+u*F,r[4]=l*g+f*S+u*R,r[7]=l*d+f*y+u*T,r[2]=p*_+h*b+m*F,r[5]=p*g+h*S+m*R,r[8]=p*d+h*y+m*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8];return e*o*f-e*a*l-n*r*f+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],u=f*o-a*l,p=a*c-f*r,h=l*r-o*c,m=e*u+n*p+s*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=u*_,t[1]=(s*l-f*n)*_,t[2]=(a*n-s*o)*_,t[3]=p*_,t[4]=(f*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=h*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Kr.makeScale(t,e)),this}rotate(t){return this.premultiply(Kr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Kr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Kr=new oe;function Vl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vu(){let i=fr("canvas");return i.style.display="block",i}var wc={};function ms(i){i in wc||(wc[i]=!0,console.warn(i))}function xu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function yu(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Mu(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ue={enabled:!0,workingColorSpace:ss,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===_e&&(i.r=Dn(i.r),i.g=Dn(i.g),i.b=Dn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===_e&&(i.r=Wi(i.r),i.g=Wi(i.g),i.b=Wi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Zn?Vr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Dn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ac=[.64,.33,.3,.6,.15,.06],Cc=[.2126,.7152,.0722],Rc=[.3127,.329],Ic=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pc=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ue.define({[ss]:{primaries:Ac,whitePoint:Rc,transfer:Vr,toXYZ:Ic,fromXYZ:Pc,luminanceCoefficients:Cc,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:Ac,whitePoint:Rc,transfer:_e,toXYZ:Ic,fromXYZ:Pc,luminanceCoefficients:Cc,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}});var Ei,da=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ei===void 0&&(Ei=fr("canvas")),Ei.width=t.width,Ei.height=t.height;let n=Ei.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ei}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Dn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Dn(e[n]/255)*255):e[n]=Dn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Su=0,dr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Su++}),this.uuid=yi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(jr(s[o].image)):r.push(jr(s[o]))}else r=jr(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function jr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?da.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var bu=0,Ye=class i extends ti{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=di,s=di,r=tn,o=Pn,a=dn,c=Nn,l=i.DEFAULT_ANISOTROPY,f=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=yi(),this.name="",this.source=new dr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Un:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case zo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Un:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case zo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=Cl;Ye.DEFAULT_ANISOTROPY=1;var Ae=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],f=c[4],u=c[8],p=c[1],h=c[5],m=c[9],_=c[2],g=c[6],d=c[10];if(Math.abs(f-p)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+p)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+h+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,y=(h+1)/2,F=(d+1)/2,R=(f+p)/4,T=(u+_)/4,N=(m+g)/4;return S>y&&S>F?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=R/n,r=T/n):y>F?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=R/s,r=N/s):F<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),n=T/r,s=N/r),this.set(n,s,r,e),this}let b=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(p-f)*(p-f));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(u-_)/b,this.z=(p-f)/b,this.w=Math.acos((l+h+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pa=class extends ti{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ye(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new dr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends pa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},pr=class extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ma=class extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ie=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],f=n[s+2],u=n[s+3],p=r[o+0],h=r[o+1],m=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=f,t[e+3]=u;return}if(a===1){t[e+0]=p,t[e+1]=h,t[e+2]=m,t[e+3]=_;return}if(u!==_||c!==p||l!==h||f!==m){let g=1-a,d=c*p+l*h+f*m+u*_,b=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){let F=Math.sqrt(S),R=Math.atan2(F,d*b);g=Math.sin(g*R)/F,a=Math.sin(a*R)/F}let y=a*b;if(c=c*g+p*y,l=l*g+h*y,f=f*g+m*y,u=u*g+_*y,g===1-a){let F=1/Math.sqrt(c*c+l*l+f*f+u*u);c*=F,l*=F,f*=F,u*=F}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],f=n[s+3],u=r[o],p=r[o+1],h=r[o+2],m=r[o+3];return t[e]=a*m+f*u+c*h-l*p,t[e+1]=c*m+f*p+l*u-a*h,t[e+2]=l*m+f*h+a*p-c*u,t[e+3]=f*m-a*u-c*p-l*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),f=a(s/2),u=a(r/2),p=c(n/2),h=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=p*f*u+l*h*m,this._y=l*h*u-p*f*m,this._z=l*f*m+p*h*u,this._w=l*f*u-p*h*m;break;case"YXZ":this._x=p*f*u+l*h*m,this._y=l*h*u-p*f*m,this._z=l*f*m-p*h*u,this._w=l*f*u+p*h*m;break;case"ZXY":this._x=p*f*u-l*h*m,this._y=l*h*u+p*f*m,this._z=l*f*m+p*h*u,this._w=l*f*u-p*h*m;break;case"ZYX":this._x=p*f*u-l*h*m,this._y=l*h*u+p*f*m,this._z=l*f*m-p*h*u,this._w=l*f*u+p*h*m;break;case"YZX":this._x=p*f*u+l*h*m,this._y=l*h*u+p*f*m,this._z=l*f*m-p*h*u,this._w=l*f*u-p*h*m;break;case"XZY":this._x=p*f*u-l*h*m,this._y=l*h*u-p*f*m,this._z=l*f*m+p*h*u,this._w=l*f*u+p*h*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],f=e[6],u=e[10],p=n+a+u;if(p>0){let h=.5/Math.sqrt(p+1);this._w=.25/h,this._x=(f-c)*h,this._y=(r-l)*h,this._z=(o-s)*h}else if(n>a&&n>u){let h=2*Math.sqrt(1+n-a-u);this._w=(f-c)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+l)/h}else if(a>u){let h=2*Math.sqrt(1+a-n-u);this._w=(r-l)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(c+f)/h}else{let h=2*Math.sqrt(1+u-n-a);this._w=(o-s)/h,this._x=(r+l)/h,this._y=(c+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,f=e._w;return this._x=n*f+o*a+s*l-r*c,this._y=s*f+o*c+r*a-n*l,this._z=r*f+o*l+n*c-s*a,this._w=o*f-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let h=1-e;return this._w=h*o+e*this._w,this._x=h*n+e*this._x,this._y=h*s+e*this._y,this._z=h*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),f=Math.atan2(l,a),u=Math.sin((1-e)*f)/l,p=Math.sin(e*f)/l;return this._w=o*u+this._w*p,this._x=n*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),f=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*f,this.y=n+c*f+a*l-r*u,this.z=s+c*u+r*f-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Qr.copy(this).projectOnVector(t),this.sub(Qr)}reflect(t){return this.sub(Qr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qr=new K,Lc=new Ie,On=class{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ln):ln.fromBufferAttribute(r,o),ln.applyMatrix4(t.matrixWorld),this.expandByPoint(ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Us.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Us.copy(n.boundingBox)),Us.applyMatrix4(t.matrixWorld),this.union(Us)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ln),ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ls),Ns.subVectors(this.max,ls),wi.subVectors(t.a,ls),Ai.subVectors(t.b,ls),Ci.subVectors(t.c,ls),Hn.subVectors(Ai,wi),Gn.subVectors(Ci,Ai),ii.subVectors(wi,Ci);let e=[0,-Hn.z,Hn.y,0,-Gn.z,Gn.y,0,-ii.z,ii.y,Hn.z,0,-Hn.x,Gn.z,0,-Gn.x,ii.z,0,-ii.x,-Hn.y,Hn.x,0,-Gn.y,Gn.x,0,-ii.y,ii.x,0];return!to(e,wi,Ai,Ci,Ns)||(e=[1,0,0,0,1,0,0,0,1],!to(e,wi,Ai,Ci,Ns))?!1:(Fs.crossVectors(Hn,Gn),e=[Fs.x,Fs.y,Fs.z],to(e,wi,Ai,Ci,Ns))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Tn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Tn=[new K,new K,new K,new K,new K,new K,new K,new K],ln=new K,Us=new On,wi=new K,Ai=new K,Ci=new K,Hn=new K,Gn=new K,ii=new K,ls=new K,Ns=new K,Fs=new K,si=new K;function to(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){si.fromArray(i,r);let a=s.x*Math.abs(si.x)+s.y*Math.abs(si.y)+s.z*Math.abs(si.z),c=t.dot(si),l=e.dot(si),f=n.dot(si);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}var Tu=new On,hs=new K,eo=new K,pi=class{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Tu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hs.subVectors(t,this.center);let e=hs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(hs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(eo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hs.copy(t.center).add(eo)),this.expandByPoint(hs.copy(t.center).sub(eo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},En=new K,no=new K,Os=new K,Wn=new K,io=new K,Bs=new K,so=new K,mr=class{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,En)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=En.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(En.copy(this.origin).addScaledVector(this.direction,e),En.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){no.copy(t).add(e).multiplyScalar(.5),Os.copy(e).sub(t).normalize(),Wn.copy(this.origin).sub(no);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Os),a=Wn.dot(this.direction),c=-Wn.dot(Os),l=Wn.lengthSq(),f=Math.abs(1-o*o),u,p,h,m;if(f>0)if(u=o*c-a,p=o*a-c,m=r*f,u>=0)if(p>=-m)if(p<=m){let _=1/f;u*=_,p*=_,h=u*(u+o*p+2*a)+p*(o*u+p+2*c)+l}else p=r,u=Math.max(0,-(o*p+a)),h=-u*u+p*(p+2*c)+l;else p=-r,u=Math.max(0,-(o*p+a)),h=-u*u+p*(p+2*c)+l;else p<=-m?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-c),r),h=-u*u+p*(p+2*c)+l):p<=m?(u=0,p=Math.min(Math.max(-r,-c),r),h=p*(p+2*c)+l):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-c),r),h=-u*u+p*(p+2*c)+l);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),h=-u*u+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(no).addScaledVector(Os,p),h}intersectSphere(t,e){En.subVectors(t.center,this.origin);let n=En.dot(this.direction),s=En.dot(En)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),f>=0?(r=(t.min.y-p.y)*f,o=(t.max.y-p.y)*f):(r=(t.max.y-p.y)*f,o=(t.min.y-p.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-p.z)*u,c=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,c=(t.min.z-p.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,En)!==null}intersectTriangle(t,e,n,s,r){io.subVectors(e,t),Bs.subVectors(n,t),so.crossVectors(io,Bs);let o=this.direction.dot(so),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wn.subVectors(this.origin,t);let c=a*this.direction.dot(Bs.crossVectors(Wn,Bs));if(c<0)return null;let l=a*this.direction.dot(io.cross(Wn));if(l<0||c+l>o)return null;let f=-a*Wn.dot(so);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pe=class i{constructor(t,e,n,s,r,o,a,c,l,f,u,p,h,m,_,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,f,u,p,h,m,_,g)}set(t,e,n,s,r,o,a,c,l,f,u,p,h,m,_,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=f,d[10]=u,d[14]=p,d[3]=h,d[7]=m,d[11]=_,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ri.setFromMatrixColumn(t,0).length(),r=1/Ri.setFromMatrixColumn(t,1).length(),o=1/Ri.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=o*f,h=o*u,m=a*f,_=a*u;e[0]=c*f,e[4]=-c*u,e[8]=l,e[1]=h+m*l,e[5]=p-_*l,e[9]=-a*c,e[2]=_-p*l,e[6]=m+h*l,e[10]=o*c}else if(t.order==="YXZ"){let p=c*f,h=c*u,m=l*f,_=l*u;e[0]=p+_*a,e[4]=m*a-h,e[8]=o*l,e[1]=o*u,e[5]=o*f,e[9]=-a,e[2]=h*a-m,e[6]=_+p*a,e[10]=o*c}else if(t.order==="ZXY"){let p=c*f,h=c*u,m=l*f,_=l*u;e[0]=p-_*a,e[4]=-o*u,e[8]=m+h*a,e[1]=h+m*a,e[5]=o*f,e[9]=_-p*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let p=o*f,h=o*u,m=a*f,_=a*u;e[0]=c*f,e[4]=m*l-h,e[8]=p*l+_,e[1]=c*u,e[5]=_*l+p,e[9]=h*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let p=o*c,h=o*l,m=a*c,_=a*l;e[0]=c*f,e[4]=_-p*u,e[8]=m*u+h,e[1]=u,e[5]=o*f,e[9]=-a*f,e[2]=-l*f,e[6]=h*u+m,e[10]=p-_*u}else if(t.order==="XZY"){let p=o*c,h=o*l,m=a*c,_=a*l;e[0]=c*f,e[4]=-u,e[8]=l*f,e[1]=p*u+_,e[5]=o*f,e[9]=h*u-m,e[2]=m*u-h,e[6]=a*f,e[10]=_*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Eu,t,wu)}lookAt(t,e,n){let s=this.elements;return je.subVectors(t,e),je.lengthSq()===0&&(je.z=1),je.normalize(),Xn.crossVectors(n,je),Xn.lengthSq()===0&&(Math.abs(n.z)===1?je.x+=1e-4:je.z+=1e-4,je.normalize(),Xn.crossVectors(n,je)),Xn.normalize(),zs.crossVectors(je,Xn),s[0]=Xn.x,s[4]=zs.x,s[8]=je.x,s[1]=Xn.y,s[5]=zs.y,s[9]=je.y,s[2]=Xn.z,s[6]=zs.z,s[10]=je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],f=n[1],u=n[5],p=n[9],h=n[13],m=n[2],_=n[6],g=n[10],d=n[14],b=n[3],S=n[7],y=n[11],F=n[15],R=s[0],T=s[4],N=s[8],E=s[12],M=s[1],D=s[5],J=s[9],G=s[13],X=s[2],q=s[6],U=s[10],H=s[14],k=s[3],et=s[7],tt=s[11],ct=s[15];return r[0]=o*R+a*M+c*X+l*k,r[4]=o*T+a*D+c*q+l*et,r[8]=o*N+a*J+c*U+l*tt,r[12]=o*E+a*G+c*H+l*ct,r[1]=f*R+u*M+p*X+h*k,r[5]=f*T+u*D+p*q+h*et,r[9]=f*N+u*J+p*U+h*tt,r[13]=f*E+u*G+p*H+h*ct,r[2]=m*R+_*M+g*X+d*k,r[6]=m*T+_*D+g*q+d*et,r[10]=m*N+_*J+g*U+d*tt,r[14]=m*E+_*G+g*H+d*ct,r[3]=b*R+S*M+y*X+F*k,r[7]=b*T+S*D+y*q+F*et,r[11]=b*N+S*J+y*U+F*tt,r[15]=b*E+S*G+y*H+F*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],f=t[2],u=t[6],p=t[10],h=t[14],m=t[3],_=t[7],g=t[11],d=t[15];return m*(+r*c*u-s*l*u-r*a*p+n*l*p+s*a*h-n*c*h)+_*(+e*c*h-e*l*p+r*o*p-s*o*h+s*l*f-r*c*f)+g*(+e*l*u-e*a*h-r*o*u+n*o*h+r*a*f-n*l*f)+d*(-s*a*f-e*c*u+e*a*p+s*o*u-n*o*p+n*c*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],u=t[9],p=t[10],h=t[11],m=t[12],_=t[13],g=t[14],d=t[15],b=u*g*l-_*p*l+_*c*h-a*g*h-u*c*d+a*p*d,S=m*p*l-f*g*l-m*c*h+o*g*h+f*c*d-o*p*d,y=f*_*l-m*u*l+m*a*h-o*_*h-f*a*d+o*u*d,F=m*u*c-f*_*c-m*a*p+o*_*p+f*a*g-o*u*g,R=e*b+n*S+s*y+r*F;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/R;return t[0]=b*T,t[1]=(_*p*r-u*g*r-_*s*h+n*g*h+u*s*d-n*p*d)*T,t[2]=(a*g*r-_*c*r+_*s*l-n*g*l-a*s*d+n*c*d)*T,t[3]=(u*c*r-a*p*r-u*s*l+n*p*l+a*s*h-n*c*h)*T,t[4]=S*T,t[5]=(f*g*r-m*p*r+m*s*h-e*g*h-f*s*d+e*p*d)*T,t[6]=(m*c*r-o*g*r-m*s*l+e*g*l+o*s*d-e*c*d)*T,t[7]=(o*p*r-f*c*r+f*s*l-e*p*l-o*s*h+e*c*h)*T,t[8]=y*T,t[9]=(m*u*r-f*_*r-m*n*h+e*_*h+f*n*d-e*u*d)*T,t[10]=(o*_*r-m*a*r+m*n*l-e*_*l-o*n*d+e*a*d)*T,t[11]=(f*a*r-o*u*r-f*n*l+e*u*l+o*n*h-e*a*h)*T,t[12]=F*T,t[13]=(f*_*s-m*u*s+m*n*p-e*_*p-f*n*g+e*u*g)*T,t[14]=(m*a*s-o*_*s-m*n*c+e*_*c+o*n*g-e*a*g)*T,t[15]=(o*u*s-f*a*s+f*n*c-e*u*c-o*n*p+e*a*p)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,f=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,f*a+n,f*c-s*o,0,l*c-s*a,f*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,f=o+o,u=a+a,p=r*l,h=r*f,m=r*u,_=o*f,g=o*u,d=a*u,b=c*l,S=c*f,y=c*u,F=n.x,R=n.y,T=n.z;return s[0]=(1-(_+d))*F,s[1]=(h+y)*F,s[2]=(m-S)*F,s[3]=0,s[4]=(h-y)*R,s[5]=(1-(p+d))*R,s[6]=(g+b)*R,s[7]=0,s[8]=(m+S)*T,s[9]=(g-b)*T,s[10]=(1-(p+_))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ri.set(s[0],s[1],s[2]).length(),o=Ri.set(s[4],s[5],s[6]).length(),a=Ri.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],hn.copy(this);let l=1/r,f=1/o,u=1/a;return hn.elements[0]*=l,hn.elements[1]*=l,hn.elements[2]*=l,hn.elements[4]*=f,hn.elements[5]*=f,hn.elements[6]*=f,hn.elements[8]*=u,hn.elements[9]*=u,hn.elements[10]*=u,e.setFromRotationMatrix(hn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ln){let c=this.elements,l=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),h,m;if(a===Ln)h=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===ur)h=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ln){let c=this.elements,l=1/(e-t),f=1/(n-s),u=1/(o-r),p=(e+t)*l,h=(n+s)*f,m,_;if(a===Ln)m=(o+r)*u,_=-2*u;else if(a===ur)m=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*f,c[9]=0,c[13]=-h,c[2]=0,c[6]=0,c[10]=_,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ri=new K,hn=new pe,Eu=new K(0,0,0),wu=new K(1,1,1),Xn=new K,zs=new K,je=new K,Dc=new pe,Uc=new Ie,Ze=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],f=s[9],u=s[2],p=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Dc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Uc.setFromEuler(this),this.setFromQuaternion(Uc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ze.DEFAULT_ORDER="XYZ";var Ts=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Au=0,Nc=new K,Ii=new Ie,wn=new pe,ks=new K,us=new K,Cu=new K,Ru=new Ie,Fc=new K(1,0,0),Oc=new K(0,1,0),Bc=new K(0,0,1),zc={type:"added"},Iu={type:"removed"},Pi={type:"childadded",child:null},ro={type:"childremoved",child:null},We=class i extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new K,e=new Ze,n=new Ie,s=new K(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new oe}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.multiply(Ii),this}rotateOnWorldAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.premultiply(Ii),this}rotateX(t){return this.rotateOnAxis(Fc,t)}rotateY(t){return this.rotateOnAxis(Oc,t)}rotateZ(t){return this.rotateOnAxis(Bc,t)}translateOnAxis(t,e){return Nc.copy(t).applyQuaternion(this.quaternion),this.position.add(Nc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fc,t)}translateY(t){return this.translateOnAxis(Oc,t)}translateZ(t){return this.translateOnAxis(Bc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ks.copy(t):ks.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wn.lookAt(us,ks,this.up):wn.lookAt(ks,us,this.up),this.quaternion.setFromRotationMatrix(wn),s&&(wn.extractRotation(s.matrixWorld),Ii.setFromRotationMatrix(wn),this.quaternion.premultiply(Ii.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zc),Pi.child=t,this.dispatchEvent(Pi),Pi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Iu),ro.child=t,this.dispatchEvent(ro),ro.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zc),Pi.child=t,this.dispatchEvent(Pi),Pi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,t,Cu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,Ru,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),f=o(t.images),u=o(t.shapes),p=o(t.skeletons),h=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),h.length>0&&(n.animations=h),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let f=a[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};We.DEFAULT_UP=new K(0,1,0);We.DEFAULT_MATRIX_AUTO_UPDATE=!0;We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var un=new K,An=new K,oo=new K,Cn=new K,Li=new K,Di=new K,kc=new K,ao=new K,co=new K,lo=new K,ho=new Ae,uo=new Ae,fo=new Ae,ui=class i{constructor(t=new K,e=new K,n=new K){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),un.subVectors(t,e),s.cross(un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){un.subVectors(s,e),An.subVectors(n,e),oo.subVectors(t,e);let o=un.dot(un),a=un.dot(An),c=un.dot(oo),l=An.dot(An),f=An.dot(oo),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,h=(l*c-a*f)*p,m=(o*f-a*c)*p;return r.set(1-h-m,m,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Cn)===null?!1:Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Cn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Cn.x),c.addScaledVector(o,Cn.y),c.addScaledVector(a,Cn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return ho.setScalar(0),uo.setScalar(0),fo.setScalar(0),ho.fromBufferAttribute(t,e),uo.fromBufferAttribute(t,n),fo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ho,r.x),o.addScaledVector(uo,r.y),o.addScaledVector(fo,r.z),o}static isFrontFacing(t,e,n,s){return un.subVectors(n,e),An.subVectors(t,e),un.cross(An).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return un.subVectors(this.c,this.b),An.subVectors(this.a,this.b),un.cross(An).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Li.subVectors(s,n),Di.subVectors(r,n),ao.subVectors(t,n);let c=Li.dot(ao),l=Di.dot(ao);if(c<=0&&l<=0)return e.copy(n);co.subVectors(t,s);let f=Li.dot(co),u=Di.dot(co);if(f>=0&&u<=f)return e.copy(s);let p=c*u-f*l;if(p<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(n).addScaledVector(Li,o);lo.subVectors(t,r);let h=Li.dot(lo),m=Di.dot(lo);if(m>=0&&h<=m)return e.copy(r);let _=h*l-c*m;if(_<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(Di,a);let g=f*m-h*u;if(g<=0&&u-f>=0&&h-m>=0)return kc.subVectors(r,s),a=(u-f)/(u-f+(h-m)),e.copy(s).addScaledVector(kc,a);let d=1/(g+_+p);return o=_*d,a=p*d,e.copy(n).addScaledVector(Li,o).addScaledVector(Di,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Hl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},Vs={h:0,s:0,l:0};function po(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ee=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=oc(t,1),e=Ne(e,0,1),n=Ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=po(o,r,t+1/3),this.g=po(o,r,t),this.b=po(o,r,t-1/3)}return ue.toWorkingColorSpace(this,s),this}setStyle(t,e=ke){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let n=Hl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Dn(t.r),this.g=Dn(t.g),this.b=Dn(t.b),this}copyLinearToSRGB(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return ue.fromWorkingColorSpace(ze.copy(this),t),Math.round(Ne(ze.r*255,0,255))*65536+Math.round(Ne(ze.g*255,0,255))*256+Math.round(Ne(ze.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.fromWorkingColorSpace(ze.copy(this),e);let n=ze.r,s=ze.g,r=ze.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,f=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=f<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=ue.workingColorSpace){return ue.fromWorkingColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=ke){ue.fromWorkingColorSpace(ze.copy(this),t);let e=ze.r,n=ze.g,s=ze.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(qn),this.setHSL(qn.h+t,qn.s+e,qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qn),t.getHSL(Vs);let n=vs(qn.h,Vs.h,e),s=vs(qn.s,Vs.s,e),r=vs(qn.l,Vs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ze=new ee;ee.NAMES=Hl;var Pu=0,mi=class extends ti{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=yi(),this.name="",this.blending=Hi,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Co,this.blendDst=Ro,this.blendEquation=hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ti,this.stencilZFail=Ti,this.stencilZPass=Ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hi&&(n.blending=this.blending),this.side!==Qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Co&&(n.blendSrc=this.blendSrc),this.blendDst!==Ro&&(n.blendDst=this.blendDst),this.blendEquation!==hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ti&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ti&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ti&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Bn=class extends mi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.combine=Al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Re=new K,Hs=new wt,nn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=bc,this.updateRanges=[],this.gpuType=yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Hs.fromBufferAttribute(this,e),Hs.applyMatrix3(t),this.setXY(e,Hs.x,Hs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=zi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=He(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=zi(e,this.array)),e}setX(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=zi(e,this.array)),e}setY(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=zi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=zi(e,this.array)),e}setW(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),n=He(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),n=He(n,this.array),s=He(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),n=He(n,this.array),s=He(s,this.array),r=He(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==bc&&(t.usage=this.usage),t}};var gr=class extends nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var _r=class extends nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var se=class extends nn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Lu=0,rn=new pe,mo=new We,Ui=new K,Qe=new On,fs=new On,Ue=new K,Ee=class i extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vl(t)?_r:gr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new oe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return rn.makeRotationFromQuaternion(t),this.applyMatrix4(rn),this}rotateX(t){return rn.makeRotationX(t),this.applyMatrix4(rn),this}rotateY(t){return rn.makeRotationY(t),this.applyMatrix4(rn),this}rotateZ(t){return rn.makeRotationZ(t),this.applyMatrix4(rn),this}translate(t,e,n){return rn.makeTranslation(t,e,n),this.applyMatrix4(rn),this}scale(t,e,n){return rn.makeScale(t,e,n),this.applyMatrix4(rn),this}lookAt(t){return mo.lookAt(t),mo.updateMatrix(),this.applyMatrix4(mo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ui).negate(),this.translate(Ui.x,Ui.y,Ui.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new se(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,Qe.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){let n=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];fs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ue.addVectors(Qe.min,fs.min),Qe.expandByPoint(Ue),Ue.addVectors(Qe.max,fs.max),Qe.expandByPoint(Ue)):(Qe.expandByPoint(fs.min),Qe.expandByPoint(fs.max))}Qe.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ue.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ue));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)Ue.fromBufferAttribute(a,l),c&&(Ui.fromBufferAttribute(t,l),Ue.add(Ui)),s=Math.max(s,n.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let N=0;N<n.count;N++)a[N]=new K,c[N]=new K;let l=new K,f=new K,u=new K,p=new wt,h=new wt,m=new wt,_=new K,g=new K;function d(N,E,M){l.fromBufferAttribute(n,N),f.fromBufferAttribute(n,E),u.fromBufferAttribute(n,M),p.fromBufferAttribute(r,N),h.fromBufferAttribute(r,E),m.fromBufferAttribute(r,M),f.sub(l),u.sub(l),h.sub(p),m.sub(p);let D=1/(h.x*m.y-m.x*h.y);isFinite(D)&&(_.copy(f).multiplyScalar(m.y).addScaledVector(u,-h.y).multiplyScalar(D),g.copy(u).multiplyScalar(h.x).addScaledVector(f,-m.x).multiplyScalar(D),a[N].add(_),a[E].add(_),a[M].add(_),c[N].add(g),c[E].add(g),c[M].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let N=0,E=b.length;N<E;++N){let M=b[N],D=M.start,J=M.count;for(let G=D,X=D+J;G<X;G+=3)d(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let S=new K,y=new K,F=new K,R=new K;function T(N){F.fromBufferAttribute(s,N),R.copy(F);let E=a[N];S.copy(E),S.sub(F.multiplyScalar(F.dot(E))).normalize(),y.crossVectors(R,E);let D=y.dot(c[N])<0?-1:1;o.setXYZW(N,S.x,S.y,S.z,D)}for(let N=0,E=b.length;N<E;++N){let M=b[N],D=M.start,J=M.count;for(let G=D,X=D+J;G<X;G+=3)T(t.getX(G+0)),T(t.getX(G+1)),T(t.getX(G+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,h=n.count;p<h;p++)n.setXYZ(p,0,0,0);let s=new K,r=new K,o=new K,a=new K,c=new K,l=new K,f=new K,u=new K;if(t)for(let p=0,h=t.count;p<h;p+=3){let m=t.getX(p+0),_=t.getX(p+1),g=t.getX(p+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),a.add(f),c.add(f),l.add(f),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let p=0,h=e.count;p<h;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),n.setXYZ(p+0,f.x,f.y,f.z),n.setXYZ(p+1,f.x,f.y,f.z),n.setXYZ(p+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(a,c){let l=a.array,f=a.itemSize,u=a.normalized,p=new l.constructor(c.length*f),h=0,m=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?h=c[_]*a.data.stride+a.offset:h=c[_]*f;for(let d=0;d<f;d++)p[m++]=l[h++]}return new nn(p,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let f=0,u=l.length;f<u;f++){let p=l[f],h=t(p,n);c.push(h)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let u=0,p=l.length;u<p;u++){let h=l[u];f.push(h.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(e))}let r=t.morphAttributes;for(let l in r){let f=[],u=r[l];for(let p=0,h=u.length;p<h;p++)f.push(u[p].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,f=o.length;l<f;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vc=new pe,ri=new mr,Gs=new pi,Hc=new K,Ws=new K,Xs=new K,qs=new K,go=new K,Ys=new K,Gc=new K,Zs=new K,be=class extends We{constructor(t=new Ee,e=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ys.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let f=a[c],u=r[c];f!==0&&(go.fromBufferAttribute(u,t),o?Ys.addScaledVector(go,f):Ys.addScaledVector(go.sub(e),f))}e.add(Ys)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gs.copy(n.boundingSphere),Gs.applyMatrix4(r),ri.copy(t.ray).recast(t.near),!(Gs.containsPoint(ri.origin)===!1&&(ri.intersectSphere(Gs,Hc)===null||ri.origin.distanceToSquared(Hc)>(t.far-t.near)**2))&&(Vc.copy(r).invert(),ri.copy(t.ray).applyMatrix4(Vc),!(n.boundingBox!==null&&ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ri)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,p=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=p.length;m<_;m++){let g=p[m],d=o[g.materialIndex],b=Math.max(g.start,h.start),S=Math.min(a.count,Math.min(g.start+g.count,h.start+h.count));for(let y=b,F=S;y<F;y+=3){let R=a.getX(y),T=a.getX(y+1),N=a.getX(y+2);s=Js(this,d,t,n,l,f,u,R,T,N),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,h.start),_=Math.min(a.count,h.start+h.count);for(let g=m,d=_;g<d;g+=3){let b=a.getX(g),S=a.getX(g+1),y=a.getX(g+2);s=Js(this,o,t,n,l,f,u,b,S,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=p.length;m<_;m++){let g=p[m],d=o[g.materialIndex],b=Math.max(g.start,h.start),S=Math.min(c.count,Math.min(g.start+g.count,h.start+h.count));for(let y=b,F=S;y<F;y+=3){let R=y,T=y+1,N=y+2;s=Js(this,d,t,n,l,f,u,R,T,N),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,h.start),_=Math.min(c.count,h.start+h.count);for(let g=m,d=_;g<d;g+=3){let b=g,S=g+1,y=g+2;s=Js(this,o,t,n,l,f,u,b,S,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Du(i,t,e,n,s,r,o,a){let c;if(t.side===Ve?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Qn,a),c===null)return null;Zs.copy(a),Zs.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Zs);return l<e.near||l>e.far?null:{distance:l,point:Zs.clone(),object:i}}function Js(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Ws),i.getVertexPosition(c,Xs),i.getVertexPosition(l,qs);let f=Du(i,t,e,n,Ws,Xs,qs,Gc);if(f){let u=new K;ui.getBarycoord(Gc,Ws,Xs,qs,u),s&&(f.uv=ui.getInterpolatedAttribute(s,a,c,l,u,new wt)),r&&(f.uv1=ui.getInterpolatedAttribute(r,a,c,l,u,new wt)),o&&(f.normal=ui.getInterpolatedAttribute(o,a,c,l,u,new K),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new K,materialIndex:0};ui.getNormal(Ws,Xs,qs,p.normal),f.face=p,f.barycoord=u}return f}var gi=class i extends Ee{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],f=[],u=[],p=0,h=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(f,3)),this.setAttribute("uv",new se(u,2));function m(_,g,d,b,S,y,F,R,T,N,E){let M=y/T,D=F/N,J=y/2,G=F/2,X=R/2,q=T+1,U=N+1,H=0,k=0,et=new K;for(let tt=0;tt<U;tt++){let ct=tt*D-G;for(let at=0;at<q;at++){let At=at*M-J;et[_]=At*b,et[g]=ct*S,et[d]=X,l.push(et.x,et.y,et.z),et[_]=0,et[g]=0,et[d]=R>0?1:-1,f.push(et.x,et.y,et.z),u.push(at/T),u.push(1-tt/N),H+=1}}for(let tt=0;tt<N;tt++)for(let ct=0;ct<T;ct++){let at=p+ct+q*tt,At=p+ct+q*(tt+1),ht=p+(ct+1)+q*(tt+1),St=p+(ct+1)+q*tt;c.push(at,At,St),c.push(At,ht,St),k+=6}a.addGroup(h,k,E),h+=k,p+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ki(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ge(i){let t={};for(let e=0;e<i.length;e++){let n=Ki(i[e]);for(let s in n)t[s]=n[s]}return t}function Uu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Gl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var Nu={clone:Ki,merge:Ge},Fu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ou=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Je=class extends mi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fu,this.fragmentShader=Ou,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ki(t.uniforms),this.uniformsGroups=Uu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},vr=class extends We{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Ln}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yn=new K,Wc=new wt,Xc=new wt,Oe=class extends vr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=bs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_s*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return bs*2*Math.atan(Math.tan(_s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z),Yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z)}getViewSize(t,e){return this.getViewBounds(t,Wc,Xc),e.subVectors(Xc,Wc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_s*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ni=-90,Fi=1,ga=class extends We{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Oe(Ni,Fi,t,e);s.layers=this.layers,this.add(s);let r=new Oe(Ni,Fi,t,e);r.layers=this.layers,this.add(r);let o=new Oe(Ni,Fi,t,e);o.layers=this.layers,this.add(o);let a=new Oe(Ni,Fi,t,e);a.layers=this.layers,this.add(a);let c=new Oe(Ni,Fi,t,e);c.layers=this.layers,this.add(c);let l=new Oe(Ni,Fi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,f]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,f),t.setRenderTarget(u,p,h),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},xr=class extends Ye{constructor(t,e,n,s,r,o,a,c,l,f){t=t!==void 0?t:[],e=e!==void 0?e:Yi,super(t,e,n,s,r,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_a=class extends on{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new xr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:tn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gi(5,5,5),r=new Je({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:$n});r.uniforms.tEquirect.value=e;let o=new be(s,r),a=e.minFilter;return e.minFilter===Pn&&(e.minFilter=tn),new ga(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},_o=new K,Bu=new K,zu=new oe,fn=class{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=_o.subVectors(n,e).cross(Bu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(_o),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||zu.getNormalMatrix(t),s=this.coplanarPoint(_o).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},oi=new pi,$s=new K,Es=class{constructor(t=new fn,e=new fn,n=new fn,s=new fn,r=new fn,o=new fn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],f=s[5],u=s[6],p=s[7],h=s[8],m=s[9],_=s[10],g=s[11],d=s[12],b=s[13],S=s[14],y=s[15];if(n[0].setComponents(c-r,p-l,g-h,y-d).normalize(),n[1].setComponents(c+r,p+l,g+h,y+d).normalize(),n[2].setComponents(c+o,p+f,g+m,y+b).normalize(),n[3].setComponents(c-o,p-f,g-m,y-b).normalize(),n[4].setComponents(c-a,p-u,g-_,y-S).normalize(),e===Ln)n[5].setComponents(c+a,p+u,g+_,y+S).normalize();else if(e===ur)n[5].setComponents(a,u,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(oi)}intersectsSprite(t){return oi.center.set(0,0,0),oi.radius=.7071067811865476,oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(oi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if($s.x=s.normal.x>0?t.max.x:t.min.x,$s.y=s.normal.y>0?t.max.y:t.min.y,$s.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($s)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Wl(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ku(i){let t=new WeakMap;function e(a,c){let l=a.array,f=a.usage,u=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,f),a.onUploadCallback();let h;if(l instanceof Float32Array)h=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=i.SHORT;else if(l instanceof Uint32Array)h=i.UNSIGNED_INT;else if(l instanceof Int32Array)h=i.INT;else if(l instanceof Int8Array)h=i.BYTE;else if(l instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let f=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,f);else{u.sort((h,m)=>h.start-m.start);let p=0;for(let h=1;h<u.length;h++){let m=u[p],_=u[h];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++p,u[p]=_)}u.length=p+1;for(let h=0,m=u.length;h<m;h++){let _=u[h];i.bufferSubData(l,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Mn=class i extends Ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,f=c+1,u=t/a,p=e/c,h=[],m=[],_=[],g=[];for(let d=0;d<f;d++){let b=d*p-o;for(let S=0;S<l;S++){let y=S*u-r;m.push(y,-b,0),_.push(0,0,1),g.push(S/a),g.push(1-d/c)}}for(let d=0;d<c;d++)for(let b=0;b<a;b++){let S=b+l*d,y=b+l*(d+1),F=b+1+l*(d+1),R=b+1+l*d;h.push(S,y,R),h.push(y,F,R)}this.setIndex(h),this.setAttribute("position",new se(m,3)),this.setAttribute("normal",new se(_,3)),this.setAttribute("uv",new se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Vu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hu=`#ifdef USE_ALPHAHASH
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
#endif`,Gu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yu=`#ifdef USE_AOMAP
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
#endif`,Zu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ju=`#ifdef USE_BATCHING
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
#endif`,$u=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ku=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ju=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tf=`#ifdef USE_IRIDESCENCE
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
#endif`,ef=`#ifdef USE_BUMPMAP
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
#endif`,nf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,af=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,cf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,uf=`#define PI 3.141592653589793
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
} // validated`,ff=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,df=`vec3 transformedNormal = objectNormal;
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
#endif`,pf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_f=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vf="gl_FragColor = linearToOutputTexel( gl_FragColor );",xf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yf=`#ifdef USE_ENVMAP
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
#endif`,Mf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Sf=`#ifdef USE_ENVMAP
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
#endif`,bf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tf=`#ifdef USE_ENVMAP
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
#endif`,Ef=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Af=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rf=`#ifdef USE_GRADIENTMAP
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
}`,If=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Df=`uniform bool receiveShadow;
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
#endif`,Uf=`#ifdef USE_ENVMAP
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
#endif`,Nf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Of=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zf=`PhysicalMaterial material;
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
#endif`,kf=`struct PhysicalMaterial {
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
}`,Vf=`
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
#endif`,Hf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$f=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kf=`#if defined( USE_POINTS_UV )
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
#endif`,jf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,td=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ed=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,id=`#ifdef USE_MORPHTARGETS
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
#endif`,sd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,od=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ad=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ld=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hd=`#ifdef USE_NORMALMAP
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
#endif`,ud=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,md=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_d=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Md=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Td=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ed=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wd=`float getShadowMask() {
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
}`,Ad=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cd=`#ifdef USE_SKINNING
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
#endif`,Rd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Id=`#ifdef USE_SKINNING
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
#endif`,Pd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ld=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ud=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nd=`#ifdef USE_TRANSMISSION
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
#endif`,Fd=`#ifdef USE_TRANSMISSION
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
#endif`,Od=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hd=`uniform sampler2D t2D;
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
}`,Gd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Xd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yd=`#include <common>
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
}`,Zd=`#if DEPTH_PACKING == 3200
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
}`,Jd=`#define DISTANCE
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
}`,$d=`#define DISTANCE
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
}`,Kd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qd=`uniform float scale;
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
}`,tp=`uniform vec3 diffuse;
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
}`,ep=`#include <common>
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
}`,np=`uniform vec3 diffuse;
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
}`,ip=`#define LAMBERT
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
}`,sp=`#define LAMBERT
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
}`,rp=`#define MATCAP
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
}`,op=`#define MATCAP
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
}`,ap=`#define NORMAL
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
}`,cp=`#define NORMAL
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
}`,lp=`#define PHONG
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
}`,hp=`#define PHONG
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
}`,up=`#define STANDARD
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
}`,fp=`#define STANDARD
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
}`,dp=`#define TOON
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
}`,pp=`#define TOON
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
}`,mp=`uniform float size;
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
}`,gp=`uniform vec3 diffuse;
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
}`,_p=`#include <common>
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
}`,vp=`uniform vec3 color;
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
}`,xp=`uniform float rotation;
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
}`,yp=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:Vu,alphahash_pars_fragment:Hu,alphamap_fragment:Gu,alphamap_pars_fragment:Wu,alphatest_fragment:Xu,alphatest_pars_fragment:qu,aomap_fragment:Yu,aomap_pars_fragment:Zu,batching_pars_vertex:Ju,batching_vertex:$u,begin_vertex:Ku,beginnormal_vertex:ju,bsdfs:Qu,iridescence_fragment:tf,bumpmap_pars_fragment:ef,clipping_planes_fragment:nf,clipping_planes_pars_fragment:sf,clipping_planes_pars_vertex:rf,clipping_planes_vertex:of,color_fragment:af,color_pars_fragment:cf,color_pars_vertex:lf,color_vertex:hf,common:uf,cube_uv_reflection_fragment:ff,defaultnormal_vertex:df,displacementmap_pars_vertex:pf,displacementmap_vertex:mf,emissivemap_fragment:gf,emissivemap_pars_fragment:_f,colorspace_fragment:vf,colorspace_pars_fragment:xf,envmap_fragment:yf,envmap_common_pars_fragment:Mf,envmap_pars_fragment:Sf,envmap_pars_vertex:bf,envmap_physical_pars_fragment:Uf,envmap_vertex:Tf,fog_vertex:Ef,fog_pars_vertex:wf,fog_fragment:Af,fog_pars_fragment:Cf,gradientmap_pars_fragment:Rf,lightmap_pars_fragment:If,lights_lambert_fragment:Pf,lights_lambert_pars_fragment:Lf,lights_pars_begin:Df,lights_toon_fragment:Nf,lights_toon_pars_fragment:Ff,lights_phong_fragment:Of,lights_phong_pars_fragment:Bf,lights_physical_fragment:zf,lights_physical_pars_fragment:kf,lights_fragment_begin:Vf,lights_fragment_maps:Hf,lights_fragment_end:Gf,logdepthbuf_fragment:Wf,logdepthbuf_pars_fragment:Xf,logdepthbuf_pars_vertex:qf,logdepthbuf_vertex:Yf,map_fragment:Zf,map_pars_fragment:Jf,map_particle_fragment:$f,map_particle_pars_fragment:Kf,metalnessmap_fragment:jf,metalnessmap_pars_fragment:Qf,morphinstance_vertex:td,morphcolor_vertex:ed,morphnormal_vertex:nd,morphtarget_pars_vertex:id,morphtarget_vertex:sd,normal_fragment_begin:rd,normal_fragment_maps:od,normal_pars_fragment:ad,normal_pars_vertex:cd,normal_vertex:ld,normalmap_pars_fragment:hd,clearcoat_normal_fragment_begin:ud,clearcoat_normal_fragment_maps:fd,clearcoat_pars_fragment:dd,iridescence_pars_fragment:pd,opaque_fragment:md,packing:gd,premultiplied_alpha_fragment:_d,project_vertex:vd,dithering_fragment:xd,dithering_pars_fragment:yd,roughnessmap_fragment:Md,roughnessmap_pars_fragment:Sd,shadowmap_pars_fragment:bd,shadowmap_pars_vertex:Td,shadowmap_vertex:Ed,shadowmask_pars_fragment:wd,skinbase_vertex:Ad,skinning_pars_vertex:Cd,skinning_vertex:Rd,skinnormal_vertex:Id,specularmap_fragment:Pd,specularmap_pars_fragment:Ld,tonemapping_fragment:Dd,tonemapping_pars_fragment:Ud,transmission_fragment:Nd,transmission_pars_fragment:Fd,uv_pars_fragment:Od,uv_pars_vertex:Bd,uv_vertex:zd,worldpos_vertex:kd,background_vert:Vd,background_frag:Hd,backgroundCube_vert:Gd,backgroundCube_frag:Wd,cube_vert:Xd,cube_frag:qd,depth_vert:Yd,depth_frag:Zd,distanceRGBA_vert:Jd,distanceRGBA_frag:$d,equirect_vert:Kd,equirect_frag:jd,linedashed_vert:Qd,linedashed_frag:tp,meshbasic_vert:ep,meshbasic_frag:np,meshlambert_vert:ip,meshlambert_frag:sp,meshmatcap_vert:rp,meshmatcap_frag:op,meshnormal_vert:ap,meshnormal_frag:cp,meshphong_vert:lp,meshphong_frag:hp,meshphysical_vert:up,meshphysical_frag:fp,meshtoon_vert:dp,meshtoon_frag:pp,points_vert:mp,points_frag:gp,shadow_vert:_p,shadow_frag:vp,sprite_vert:xp,sprite_frag:yp},Bt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},xn={basic:{uniforms:Ge([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:Ge([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new ee(0)}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:Ge([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:Ge([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:Ge([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new ee(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:Ge([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:Ge([Bt.points,Bt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:Ge([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:Ge([Bt.common,Bt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:Ge([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:Ge([Bt.sprite,Bt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distanceRGBA:{uniforms:Ge([Bt.common,Bt.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distanceRGBA_vert,fragmentShader:ce.distanceRGBA_frag},shadow:{uniforms:Ge([Bt.lights,Bt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};xn.physical={uniforms:Ge([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var Ks={r:0,b:0,g:0},ai=new Ze,Mp=new pe;function Sp(i,t,e,n,s,r,o){let a=new ee(0),c=r===!0?0:1,l,f,u=null,p=0,h=null;function m(b){let S=b.isScene===!0?b.background:null;return S&&S.isTexture&&(S=(b.backgroundBlurriness>0?e:t).get(S)),S}function _(b){let S=!1,y=m(b);y===null?d(a,c):y&&y.isColor&&(d(y,1),S=!0);let F=i.xr.getEnvironmentBlendMode();F==="additive"?n.buffers.color.setClear(0,0,0,1,o):F==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(b,S){let y=m(S);y&&(y.isCubeTexture||y.mapping===kr)?(f===void 0&&(f=new be(new gi(1,1,1),new Je({name:"BackgroundCubeMaterial",uniforms:Ki(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(F,R,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),ai.copy(S.backgroundRotation),ai.x*=-1,ai.y*=-1,ai.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ai.y*=-1,ai.z*=-1),f.material.uniforms.envMap.value=y,f.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Mp.makeRotationFromEuler(ai)),f.material.toneMapped=ue.getTransfer(y.colorSpace)!==_e,(u!==y||p!==y.version||h!==i.toneMapping)&&(f.material.needsUpdate=!0,u=y,p=y.version,h=i.toneMapping),f.layers.enableAll(),b.unshift(f,f.geometry,f.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new be(new Mn(2,2),new Je({name:"BackgroundMaterial",uniforms:Ki(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ue.getTransfer(y.colorSpace)!==_e,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||p!==y.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,p=y.version,h=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function d(b,S){b.getRGB(Ks,Gl(i)),n.buffers.color.setClear(Ks.r,Ks.g,Ks.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(b,S=1){a.set(b),c=S,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,d(a,c)},render:_,addToRenderList:g}}function bp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(M,D,J,G,X){let q=!1,U=u(G,J,D);r!==U&&(r=U,l(r.object)),q=h(M,G,J,X),q&&m(M,G,J,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,y(M,D,J,G),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function f(M){return i.deleteVertexArray(M)}function u(M,D,J){let G=J.wireframe===!0,X=n[M.id];X===void 0&&(X={},n[M.id]=X);let q=X[D.id];q===void 0&&(q={},X[D.id]=q);let U=q[G];return U===void 0&&(U=p(c()),q[G]=U),U}function p(M){let D=[],J=[],G=[];for(let X=0;X<e;X++)D[X]=0,J[X]=0,G[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:J,attributeDivisors:G,object:M,attributes:{},index:null}}function h(M,D,J,G){let X=r.attributes,q=D.attributes,U=0,H=J.getAttributes();for(let k in H)if(H[k].location>=0){let tt=X[k],ct=q[k];if(ct===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(ct=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(ct=M.instanceColor)),tt===void 0||tt.attribute!==ct||ct&&tt.data!==ct.data)return!0;U++}return r.attributesNum!==U||r.index!==G}function m(M,D,J,G){let X={},q=D.attributes,U=0,H=J.getAttributes();for(let k in H)if(H[k].location>=0){let tt=q[k];tt===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(tt=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(tt=M.instanceColor));let ct={};ct.attribute=tt,tt&&tt.data&&(ct.data=tt.data),X[k]=ct,U++}r.attributes=X,r.attributesNum=U,r.index=G}function _(){let M=r.newAttributes;for(let D=0,J=M.length;D<J;D++)M[D]=0}function g(M){d(M,0)}function d(M,D){let J=r.newAttributes,G=r.enabledAttributes,X=r.attributeDivisors;J[M]=1,G[M]===0&&(i.enableVertexAttribArray(M),G[M]=1),X[M]!==D&&(i.vertexAttribDivisor(M,D),X[M]=D)}function b(){let M=r.newAttributes,D=r.enabledAttributes;for(let J=0,G=D.length;J<G;J++)D[J]!==M[J]&&(i.disableVertexAttribArray(J),D[J]=0)}function S(M,D,J,G,X,q,U){U===!0?i.vertexAttribIPointer(M,D,J,X,q):i.vertexAttribPointer(M,D,J,G,X,q)}function y(M,D,J,G){_();let X=G.attributes,q=J.getAttributes(),U=D.defaultAttributeValues;for(let H in q){let k=q[H];if(k.location>=0){let et=X[H];if(et===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(et=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(et=M.instanceColor)),et!==void 0){let tt=et.normalized,ct=et.itemSize,at=t.get(et);if(at===void 0)continue;let At=at.buffer,ht=at.type,St=at.bytesPerElement,Et=ht===i.INT||ht===i.UNSIGNED_INT||et.gpuType===Qa;if(et.isInterleavedBufferAttribute){let _t=et.data,yt=_t.stride,It=et.offset;if(_t.isInstancedInterleavedBuffer){for(let Tt=0;Tt<k.locationSize;Tt++)d(k.location+Tt,_t.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Tt=0;Tt<k.locationSize;Tt++)g(k.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,At);for(let Tt=0;Tt<k.locationSize;Tt++)S(k.location+Tt,ct/k.locationSize,ht,tt,yt*St,(It+ct/k.locationSize*Tt)*St,Et)}else{if(et.isInstancedBufferAttribute){for(let _t=0;_t<k.locationSize;_t++)d(k.location+_t,et.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let _t=0;_t<k.locationSize;_t++)g(k.location+_t);i.bindBuffer(i.ARRAY_BUFFER,At);for(let _t=0;_t<k.locationSize;_t++)S(k.location+_t,ct/k.locationSize,ht,tt,ct*St,ct/k.locationSize*_t*St,Et)}}else if(U!==void 0){let tt=U[H];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(k.location,tt);break;case 3:i.vertexAttrib3fv(k.location,tt);break;case 4:i.vertexAttrib4fv(k.location,tt);break;default:i.vertexAttrib1fv(k.location,tt)}}}}b()}function F(){N();for(let M in n){let D=n[M];for(let J in D){let G=D[J];for(let X in G)f(G[X].object),delete G[X];delete D[J]}delete n[M]}}function R(M){if(n[M.id]===void 0)return;let D=n[M.id];for(let J in D){let G=D[J];for(let X in G)f(G[X].object),delete G[X];delete D[J]}delete n[M.id]}function T(M){for(let D in n){let J=n[D];if(J[M.id]===void 0)continue;let G=J[M.id];for(let X in G)f(G[X].object),delete G[X];delete J[M.id]}}function N(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:E,dispose:F,releaseStatesOfGeometry:R,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:g,disableUnusedAttributes:b}}function Tp(i,t,e){let n;function s(l){n=l}function r(l,f){i.drawArrays(n,l,f),e.update(f,n,1)}function o(l,f,u){u!==0&&(i.drawArraysInstanced(n,l,f,u),e.update(f,n,u))}function a(l,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,f,0,u);let h=0;for(let m=0;m<u;m++)h+=f[m];e.update(h,n,1)}function c(l,f,u,p){if(u===0)return;let h=t.get("WEBGL_multi_draw");if(h===null)for(let m=0;m<l.length;m++)o(l[m],f[m],p[m]);else{h.multiDrawArraysInstancedWEBGL(n,l,0,f,0,p,0,u);let m=0;for(let _=0;_<u;_++)m+=f[_]*p[_];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Ep(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==dn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let N=T===Is&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Nn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==yn&&!N)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let u=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=m>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:p,maxTextures:h,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:F,maxSamples:R}}function wp(i){let t=this,e=null,n=0,s=!1,r=!1,o=new fn,a=new oe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let h=u.length!==0||p||n!==0||s;return s=p,n=u.length,h},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=f(u,p,0)},this.setState=function(u,p,h){let m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,d=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?f(null):l();else{let b=r?0:n,S=b*4,y=d.clippingState||null;c.value=y,y=f(m,p,S,h);for(let F=0;F!==S;++F)y[F]=e[F];d.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(u,p,h,m){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=c.value,m!==!0||g===null){let d=h+_*4,b=p.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<d)&&(g=new Float32Array(d));for(let S=0,y=h;S!==_;++S,y+=4)o.copy(u[S]).applyMatrix4(b,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function Ap(i){let t=new WeakMap;function e(o,a){return a===Oo?o.mapping=Yi:a===Bo&&(o.mapping=Zi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Oo||a===Bo)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new _a(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ji=class extends vr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ki=4,qc=[.125,.215,.35,.446,.526,.582],fi=20,vo=new ji,Yc=new ee,xo=null,yo=0,Mo=0,So=!1,li=(1+Math.sqrt(5))/2,Oi=1/li,Zc=[new K(-li,Oi,0),new K(li,Oi,0),new K(-Oi,0,li),new K(Oi,0,li),new K(0,li,-Oi),new K(0,li,Oi),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],yr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){xo=this._renderer.getRenderTarget(),yo=this._renderer.getActiveCubeFace(),Mo=this._renderer.getActiveMipmapLevel(),So=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$c(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(xo,yo,Mo),this._renderer.xr.enabled=So,t.scissorTest=!1,js(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Yi||t.mapping===Zi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),xo=this._renderer.getRenderTarget(),yo=this._renderer.getActiveCubeFace(),Mo=this._renderer.getActiveMipmapLevel(),So=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:tn,minFilter:tn,generateMipmaps:!1,type:Is,format:dn,colorSpace:ss,depthBuffer:!1},s=Jc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cp(r)),this._blurMaterial=Rp(r,t,e)}return s}_compileMaterial(t){let e=new be(this._lodPlanes[0],t);this._renderer.compile(e,vo)}_sceneToCubeUV(t,e,n,s){let a=new Oe(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,p=f.toneMapping;f.getClearColor(Yc),f.toneMapping=Kn,f.autoClear=!1;let h=new Bn({name:"PMREM.Background",side:Ve,depthWrite:!1,depthTest:!1}),m=new be(new gi,h),_=!1,g=t.background;g?g.isColor&&(h.color.copy(g),t.background=null,_=!0):(h.color.copy(Yc),_=!0);for(let d=0;d<6;d++){let b=d%3;b===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):b===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));let S=this._cubeSize;js(s,b*S,d>2?S:0,S,S),f.setRenderTarget(s),_&&f.render(m,a),f.render(t,a)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=p,f.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Yi||t.mapping===Zi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$c());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new be(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;js(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,vo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Zc[(s-r-1)%Zc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,u=new be(this._lodPlanes[s],l),p=l.uniforms,h=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*fi-1),_=r/m,g=isFinite(r)?1+Math.floor(f*_):fi;g>fi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${fi}`);let d=[],b=0;for(let T=0;T<fi;++T){let N=T/_,E=Math.exp(-N*N/2);d.push(E),T===0?b+=E:T<g&&(b+=2*E)}for(let T=0;T<d.length;T++)d[T]=d[T]/b;p.envMap.value=t.texture,p.samples.value=g,p.weights.value=d,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:S}=this;p.dTheta.value=m,p.mipInt.value=S-n;let y=this._sizeLods[s],F=3*y*(s>S-ki?s-S+ki:0),R=4*(this._cubeSize-y);js(e,F,R,3*y,2*y),c.setRenderTarget(e),c.render(u,vo)}};function Cp(i){let t=[],e=[],n=[],s=i,r=i-ki+1+qc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-ki?c=qc[o-i+ki-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),f=-l,u=1+l,p=[f,f,u,f,u,u,f,f,u,u,f,u],h=6,m=6,_=3,g=2,d=1,b=new Float32Array(_*m*h),S=new Float32Array(g*m*h),y=new Float32Array(d*m*h);for(let R=0;R<h;R++){let T=R%3*2/3-1,N=R>2?0:-1,E=[T,N,0,T+2/3,N,0,T+2/3,N+1,0,T,N,0,T+2/3,N+1,0,T,N+1,0];b.set(E,_*m*R),S.set(p,g*m*R);let M=[R,R,R,R,R,R];y.set(M,d*m*R)}let F=new Ee;F.setAttribute("position",new nn(b,_)),F.setAttribute("uv",new nn(S,g)),F.setAttribute("faceIndex",new nn(y,d)),t.push(F),s>ki&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Jc(i,t,e){let n=new on(i,t,e);return n.texture.mapping=kr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function js(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Rp(i,t,e){let n=new Float32Array(fi),s=new K(0,1,0);return new Je({name:"SphericalGaussianBlur",defines:{n:fi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ac(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function $c(){return new Je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ac(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Kc(){return new Je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ac(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function ac(){return`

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
	`}function Ip(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Oo||c===Bo,f=c===Yi||c===Zi;if(l||f){let u=t.get(a),p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new yr(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let h=a.image;return l&&h&&h.height>0||f&&h&&s(h)?(e===null&&(e=new yr(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Pp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ms("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Lp(i,t,e,n){let s={},r=new WeakMap;function o(u){let p=u.target;p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);for(let m in p.morphAttributes){let _=p.morphAttributes[m];for(let g=0,d=_.length;g<d;g++)t.remove(_[g])}p.removeEventListener("dispose",o),delete s[p.id];let h=r.get(p);h&&(t.remove(h),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(u,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function c(u){let p=u.attributes;for(let m in p)t.update(p[m],i.ARRAY_BUFFER);let h=u.morphAttributes;for(let m in h){let _=h[m];for(let g=0,d=_.length;g<d;g++)t.update(_[g],i.ARRAY_BUFFER)}}function l(u){let p=[],h=u.index,m=u.attributes.position,_=0;if(h!==null){let b=h.array;_=h.version;for(let S=0,y=b.length;S<y;S+=3){let F=b[S+0],R=b[S+1],T=b[S+2];p.push(F,R,R,T,T,F)}}else if(m!==void 0){let b=m.array;_=m.version;for(let S=0,y=b.length/3-1;S<y;S+=3){let F=S+0,R=S+1,T=S+2;p.push(F,R,R,T,T,F)}}else return;let g=new(Vl(p)?_r:gr)(p,1);g.version=_;let d=r.get(u);d&&t.remove(d),r.set(u,g)}function f(u){let p=r.get(u);if(p){let h=u.index;h!==null&&p.version<h.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:f}}function Dp(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,h){i.drawElements(n,h,r,p*o),e.update(h,n,1)}function l(p,h,m){m!==0&&(i.drawElementsInstanced(n,h,r,p*o,m),e.update(h,n,m))}function f(p,h,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,p,0,m);let g=0;for(let d=0;d<m;d++)g+=h[d];e.update(g,n,1)}function u(p,h,m,_){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<p.length;d++)l(p[d]/o,h[d],_[d]);else{g.multiDrawElementsInstancedWEBGL(n,h,0,r,p,0,_,0,m);let d=0;for(let b=0;b<m;b++)d+=h[b]*_[b];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function Up(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Np(i,t,e){let n=new WeakMap,s=new Ae;function r(o,a,c){let l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0,p=n.get(a);if(p===void 0||p.count!==u){let E=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",E)};p!==void 0&&p.texture.dispose();let h=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],S=0;h===!0&&(S=1),m===!0&&(S=2),_===!0&&(S=3);let y=a.attributes.position.count*S,F=1;y>t.maxTextureSize&&(F=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let R=new Float32Array(y*F*4*u),T=new pr(R,y,F,u);T.type=yn,T.needsUpdate=!0;let N=S*4;for(let M=0;M<u;M++){let D=g[M],J=d[M],G=b[M],X=y*F*4*M;for(let q=0;q<D.count;q++){let U=q*N;h===!0&&(s.fromBufferAttribute(D,q),R[X+U+0]=s.x,R[X+U+1]=s.y,R[X+U+2]=s.z,R[X+U+3]=0),m===!0&&(s.fromBufferAttribute(J,q),R[X+U+4]=s.x,R[X+U+5]=s.y,R[X+U+6]=s.z,R[X+U+7]=0),_===!0&&(s.fromBufferAttribute(G,q),R[X+U+8]=s.x,R[X+U+9]=s.y,R[X+U+10]=s.z,R[X+U+11]=G.itemSize===4?s.w:1)}}p={count:u,texture:T,size:new wt(y,F)},n.set(a,p),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let h=0;for(let _=0;_<l.length;_++)h+=l[_];let m=a.morphTargetsRelative?1:1-h;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Fp(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,f=c.geometry,u=t.get(c,f);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Qi=class extends Ye{constructor(t,e,n,s,r,o,a,c,l,f=Gi){if(f!==Gi&&f!==$i)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===Gi&&(n=Fn),n===void 0&&f===$i&&(n=Ji),super(null,s,r,o,a,c,f,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:en,this.minFilter=c!==void 0?c:en,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Xl=new Ye,jc=new Qi(1,1),ql=new pr,Yl=new ma,Zl=new xr,Qc=[],tl=[],el=new Float32Array(16),nl=new Float32Array(9),il=new Float32Array(4);function rs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Qc[s];if(r===void 0&&(r=new Float32Array(s),Qc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Le(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Hr(i,t){let e=tl[t];e===void 0&&(e=new Int32Array(t),tl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Op(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Bp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2fv(this.addr,t),Le(e,t)}}function zp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;i.uniform3fv(this.addr,t),Le(e,t)}}function kp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4fv(this.addr,t),Le(e,t)}}function Vp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;il.set(n),i.uniformMatrix2fv(this.addr,!1,il),Le(e,n)}}function Hp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;nl.set(n),i.uniformMatrix3fv(this.addr,!1,nl),Le(e,n)}}function Gp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;el.set(n),i.uniformMatrix4fv(this.addr,!1,el),Le(e,n)}}function Wp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Xp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2iv(this.addr,t),Le(e,t)}}function qp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3iv(this.addr,t),Le(e,t)}}function Yp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4iv(this.addr,t),Le(e,t)}}function Zp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Jp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2uiv(this.addr,t),Le(e,t)}}function $p(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3uiv(this.addr,t),Le(e,t)}}function Kp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4uiv(this.addr,t),Le(e,t)}}function jp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(jc.compareFunction=kl,r=jc):r=Xl,e.setTexture2D(t||r,s)}function Qp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Yl,s)}function tm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Zl,s)}function em(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ql,s)}function nm(i){switch(i){case 5126:return Op;case 35664:return Bp;case 35665:return zp;case 35666:return kp;case 35674:return Vp;case 35675:return Hp;case 35676:return Gp;case 5124:case 35670:return Wp;case 35667:case 35671:return Xp;case 35668:case 35672:return qp;case 35669:case 35673:return Yp;case 5125:return Zp;case 36294:return Jp;case 36295:return $p;case 36296:return Kp;case 35678:case 36198:case 36298:case 36306:case 35682:return jp;case 35679:case 36299:case 36307:return Qp;case 35680:case 36300:case 36308:case 36293:return tm;case 36289:case 36303:case 36311:case 36292:return em}}function im(i,t){i.uniform1fv(this.addr,t)}function sm(i,t){let e=rs(t,this.size,2);i.uniform2fv(this.addr,e)}function rm(i,t){let e=rs(t,this.size,3);i.uniform3fv(this.addr,e)}function om(i,t){let e=rs(t,this.size,4);i.uniform4fv(this.addr,e)}function am(i,t){let e=rs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function cm(i,t){let e=rs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function lm(i,t){let e=rs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function hm(i,t){i.uniform1iv(this.addr,t)}function um(i,t){i.uniform2iv(this.addr,t)}function fm(i,t){i.uniform3iv(this.addr,t)}function dm(i,t){i.uniform4iv(this.addr,t)}function pm(i,t){i.uniform1uiv(this.addr,t)}function mm(i,t){i.uniform2uiv(this.addr,t)}function gm(i,t){i.uniform3uiv(this.addr,t)}function _m(i,t){i.uniform4uiv(this.addr,t)}function vm(i,t,e){let n=this.cache,s=t.length,r=Hr(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Xl,r[o])}function xm(i,t,e){let n=this.cache,s=t.length,r=Hr(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Yl,r[o])}function ym(i,t,e){let n=this.cache,s=t.length,r=Hr(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Zl,r[o])}function Mm(i,t,e){let n=this.cache,s=t.length,r=Hr(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ql,r[o])}function Sm(i){switch(i){case 5126:return im;case 35664:return sm;case 35665:return rm;case 35666:return om;case 35674:return am;case 35675:return cm;case 35676:return lm;case 5124:case 35670:return hm;case 35667:case 35671:return um;case 35668:case 35672:return fm;case 35669:case 35673:return dm;case 5125:return pm;case 36294:return mm;case 36295:return gm;case 36296:return _m;case 35678:case 36198:case 36298:case 36306:case 35682:return vm;case 35679:case 36299:case 36307:return xm;case 35680:case 36300:case 36308:case 36293:return ym;case 36289:case 36303:case 36311:case 36292:return Mm}}var va=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=nm(e.type)}},xa=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sm(e.type)}},ya=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},bo=/(\w+)(\])?(\[|\.)?/g;function sl(i,t){i.seq.push(t),i.map[t.id]=t}function bm(i,t,e){let n=i.name,s=n.length;for(bo.lastIndex=0;;){let r=bo.exec(n),o=bo.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){sl(e,l===void 0?new va(a,i,t):new xa(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new ya(a),sl(e,u)),e=u}}}var Xi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);bm(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function rl(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Tm=37297,Em=0;function wm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var ol=new oe;function Am(i){ue._getMatrix(ol,ue.workingColorSpace,i);let t=`mat3( ${ol.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case Vr:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function al(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+wm(i.getShaderSource(t),o)}else return s}function Cm(i,t){let e=Am(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Rm(i,t){let e;switch(t){case Bh:e="Linear";break;case zh:e="Reinhard";break;case kh:e="Cineon";break;case Vh:e="ACESFilmic";break;case Gh:e="AgX";break;case Wh:e="Neutral";break;case Hh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Qs=new K;function Im(){ue.getLuminanceCoefficients(Qs);let i=Qs.x.toFixed(4),t=Qs.y.toFixed(4),e=Qs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gs).join(`
`)}function Lm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Dm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function gs(i){return i!==""}function cl(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ll(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Um=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ma(i){return i.replace(Um,Fm)}var Nm=new Map;function Fm(i,t){let e=ce[t];if(e===void 0){let n=Nm.get(t);if(n!==void 0)e=ce[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ma(e)}var Om=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hl(i){return i.replace(Om,Bm)}function Bm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ul(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function zm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===wl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ja?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Rn&&(t="SHADOWMAP_TYPE_VSM"),t}function km(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Yi:case Zi:t="ENVMAP_TYPE_CUBE";break;case kr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Vm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Zi:t="ENVMAP_MODE_REFRACTION";break}return t}function Hm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Al:t="ENVMAP_BLENDING_MULTIPLY";break;case Fh:t="ENVMAP_BLENDING_MIX";break;case Oh:t="ENVMAP_BLENDING_ADD";break}return t}function Gm(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Wm(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=zm(e),l=km(e),f=Vm(e),u=Hm(e),p=Gm(e),h=Pm(e),m=Lm(r),_=s.createProgram(),g,d,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(gs).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(gs).join(`
`),d.length>0&&(d+=`
`)):(g=[ul(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gs).join(`
`),d=[ul(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Kn?"#define TONE_MAPPING":"",e.toneMapping!==Kn?ce.tonemapping_pars_fragment:"",e.toneMapping!==Kn?Rm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,Cm("linearToOutputTexel",e.outputColorSpace),Im(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(gs).join(`
`)),o=Ma(o),o=cl(o,e),o=ll(o,e),a=Ma(a),a=cl(a,e),a=ll(a,e),o=hl(o),a=hl(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",e.glslVersion===Tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let S=b+g+o,y=b+d+a,F=rl(s,s.VERTEX_SHADER,S),R=rl(s,s.FRAGMENT_SHADER,y);s.attachShader(_,F),s.attachShader(_,R),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(D){if(i.debug.checkShaderErrors){let J=s.getProgramInfoLog(_).trim(),G=s.getShaderInfoLog(F).trim(),X=s.getShaderInfoLog(R).trim(),q=!0,U=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,F,R);else{let H=al(s,F,"vertex"),k=al(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+J+`
`+H+`
`+k)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(G===""||X==="")&&(U=!1);U&&(D.diagnostics={runnable:q,programLog:J,vertexShader:{log:G,prefix:g},fragmentShader:{log:X,prefix:d}})}s.deleteShader(F),s.deleteShader(R),N=new Xi(s,_),E=Dm(s,_)}let N;this.getUniforms=function(){return N===void 0&&T(this),N};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,Tm)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Em++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=F,this.fragmentShader=R,this}var Xm=0,Sa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ba(t),e.set(t,n)),n}},ba=class{constructor(t){this.id=Xm++,this.code=t,this.usedTimes=0}};function qm(i,t,e,n,s,r,o){let a=new Ts,c=new Sa,l=new Set,f=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures,h=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return l.add(E),E===0?"uv":`uv${E}`}function g(E,M,D,J,G){let X=J.fog,q=G.geometry,U=E.isMeshStandardMaterial?J.environment:null,H=(E.isMeshStandardMaterial?e:t).get(E.envMap||U),k=H&&H.mapping===kr?H.image.height:null,et=m[E.type];E.precision!==null&&(h=s.getMaxPrecision(E.precision),h!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",h,"instead."));let tt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ct=tt!==void 0?tt.length:0,at=0;q.morphAttributes.position!==void 0&&(at=1),q.morphAttributes.normal!==void 0&&(at=2),q.morphAttributes.color!==void 0&&(at=3);let At,ht,St,Et;if(et){let le=xn[et];At=le.vertexShader,ht=le.fragmentShader}else At=E.vertexShader,ht=E.fragmentShader,c.update(E),St=c.getVertexShaderID(E),Et=c.getFragmentShaderID(E);let _t=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),It=G.isInstancedMesh===!0,Tt=G.isBatchedMesh===!0,Ut=!!E.map,L=!!E.matcap,z=!!H,C=!!E.aoMap,it=!!E.lightMap,V=!!E.bumpMap,A=!!E.normalMap,I=!!E.displacementMap,O=!!E.emissiveMap,B=!!E.metalnessMap,x=!!E.roughnessMap,v=E.anisotropy>0,P=E.clearcoat>0,W=E.dispersion>0,ot=E.iridescence>0,Y=E.sheen>0,Lt=E.transmission>0,ft=v&&!!E.anisotropyMap,lt=P&&!!E.clearcoatMap,Dt=P&&!!E.clearcoatNormalMap,xt=P&&!!E.clearcoatRoughnessMap,Pt=ot&&!!E.iridescenceMap,Gt=ot&&!!E.iridescenceThicknessMap,Kt=Y&&!!E.sheenColorMap,Wt=Y&&!!E.sheenRoughnessMap,ae=!!E.specularMap,ne=!!E.specularColorMap,he=!!E.specularIntensityMap,j=Lt&&!!E.transmissionMap,Nt=Lt&&!!E.thicknessMap,dt=!!E.gradientMap,bt=!!E.alphaMap,zt=E.alphaTest>0,Ot=!!E.alphaHash,Qt=!!E.extensions,de=Kn;E.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(de=i.toneMapping);let we={shaderID:et,shaderType:E.type,shaderName:E.name,vertexShader:At,fragmentShader:ht,defines:E.defines,customVertexShaderID:St,customFragmentShaderID:Et,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:h,batching:Tt,batchingColor:Tt&&G._colorsTexture!==null,instancing:It,instancingColor:It&&G.instanceColor!==null,instancingMorph:It&&G.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:_t===null?i.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:ss,alphaToCoverage:!!E.alphaToCoverage,map:Ut,matcap:L,envMap:z,envMapMode:z&&H.mapping,envMapCubeUVHeight:k,aoMap:C,lightMap:it,bumpMap:V,normalMap:A,displacementMap:p&&I,emissiveMap:O,normalMapObjectSpace:A&&E.normalMapType===Zh,normalMapTangentSpace:A&&E.normalMapType===zl,metalnessMap:B,roughnessMap:x,anisotropy:v,anisotropyMap:ft,clearcoat:P,clearcoatMap:lt,clearcoatNormalMap:Dt,clearcoatRoughnessMap:xt,dispersion:W,iridescence:ot,iridescenceMap:Pt,iridescenceThicknessMap:Gt,sheen:Y,sheenColorMap:Kt,sheenRoughnessMap:Wt,specularMap:ae,specularColorMap:ne,specularIntensityMap:he,transmission:Lt,transmissionMap:j,thicknessMap:Nt,gradientMap:dt,opaque:E.transparent===!1&&E.blending===Hi&&E.alphaToCoverage===!1,alphaMap:bt,alphaTest:zt,alphaHash:Ot,combine:E.combine,mapUv:Ut&&_(E.map.channel),aoMapUv:C&&_(E.aoMap.channel),lightMapUv:it&&_(E.lightMap.channel),bumpMapUv:V&&_(E.bumpMap.channel),normalMapUv:A&&_(E.normalMap.channel),displacementMapUv:I&&_(E.displacementMap.channel),emissiveMapUv:O&&_(E.emissiveMap.channel),metalnessMapUv:B&&_(E.metalnessMap.channel),roughnessMapUv:x&&_(E.roughnessMap.channel),anisotropyMapUv:ft&&_(E.anisotropyMap.channel),clearcoatMapUv:lt&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:Dt&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Kt&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:Wt&&_(E.sheenRoughnessMap.channel),specularMapUv:ae&&_(E.specularMap.channel),specularColorMapUv:ne&&_(E.specularColorMap.channel),specularIntensityMapUv:he&&_(E.specularIntensityMap.channel),transmissionMapUv:j&&_(E.transmissionMap.channel),thicknessMapUv:Nt&&_(E.thicknessMap.channel),alphaMapUv:bt&&_(E.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(A||v),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!q.attributes.uv&&(Ut||bt),fog:!!X,useFog:E.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:yt,skinning:G.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:at,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:Ut&&E.map.isVideoTexture===!0&&ue.getTransfer(E.map.colorSpace)===_e,decodeVideoTextureEmissive:O&&E.emissiveMap.isVideoTexture===!0&&ue.getTransfer(E.emissiveMap.colorSpace)===_e,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===In,flipSided:E.side===Ve,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Qt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&E.extensions.multiDraw===!0||Tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return we.vertexUv1s=l.has(1),we.vertexUv2s=l.has(2),we.vertexUv3s=l.has(3),l.clear(),we}function d(E){let M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(let D in E.defines)M.push(D),M.push(E.defines[D]);return E.isRawShaderMaterial===!1&&(b(M,E),S(M,E),M.push(i.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function b(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function S(E,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),E.push(a.mask)}function y(E){let M=m[E.type],D;if(M){let J=xn[M];D=Nu.clone(J.uniforms)}else D=E.uniforms;return D}function F(E,M){let D;for(let J=0,G=f.length;J<G;J++){let X=f[J];if(X.cacheKey===M){D=X,++D.usedTimes;break}}return D===void 0&&(D=new Wm(i,M,E,r),f.push(D)),D}function R(E){if(--E.usedTimes===0){let M=f.indexOf(E);f[M]=f[f.length-1],f.pop(),E.destroy()}}function T(E){c.remove(E)}function N(){c.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:y,acquireProgram:F,releaseProgram:R,releaseShaderCache:T,programs:f,dispose:N}}function Ym(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Zm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function fl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function dl(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,p,h,m,_,g){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:p,material:h,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},i[t]=d):(d.id=u.id,d.object=u,d.geometry=p,d.material=h,d.groupOrder=m,d.renderOrder=u.renderOrder,d.z=_,d.group=g),t++,d}function a(u,p,h,m,_,g){let d=o(u,p,h,m,_,g);h.transmission>0?n.push(d):h.transparent===!0?s.push(d):e.push(d)}function c(u,p,h,m,_,g){let d=o(u,p,h,m,_,g);h.transmission>0?n.unshift(d):h.transparent===!0?s.unshift(d):e.unshift(d)}function l(u,p){e.length>1&&e.sort(u||Zm),n.length>1&&n.sort(p||fl),s.length>1&&s.sort(p||fl)}function f(){for(let u=t,p=i.length;u<p;u++){let h=i[u];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:f,sort:l}}function Jm(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new dl,i.set(n,[o])):s>=r.length?(o=new dl,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function $m(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new K,color:new ee};break;case"SpotLight":e={position:new K,direction:new K,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new K,halfWidth:new K,halfHeight:new K};break}return i[t.id]=e,e}}}function Km(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var jm=0;function Qm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function t0(i){let t=new $m,e=Km(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new K);let s=new K,r=new pe,o=new pe;function a(l){let f=0,u=0,p=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let h=0,m=0,_=0,g=0,d=0,b=0,S=0,y=0,F=0,R=0,T=0;l.sort(Qm);for(let E=0,M=l.length;E<M;E++){let D=l[E],J=D.color,G=D.intensity,X=D.distance,q=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)f+=J.r*G,u+=J.g*G,p+=J.b*G;else if(D.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(D.sh.coefficients[U],G);T++}else if(D.isDirectionalLight){let U=t.get(D);if(U.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let H=D.shadow,k=e.get(D);k.shadowIntensity=H.intensity,k.shadowBias=H.bias,k.shadowNormalBias=H.normalBias,k.shadowRadius=H.radius,k.shadowMapSize=H.mapSize,n.directionalShadow[h]=k,n.directionalShadowMap[h]=q,n.directionalShadowMatrix[h]=D.shadow.matrix,b++}n.directional[h]=U,h++}else if(D.isSpotLight){let U=t.get(D);U.position.setFromMatrixPosition(D.matrixWorld),U.color.copy(J).multiplyScalar(G),U.distance=X,U.coneCos=Math.cos(D.angle),U.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),U.decay=D.decay,n.spot[_]=U;let H=D.shadow;if(D.map&&(n.spotLightMap[F]=D.map,F++,H.updateMatrices(D),D.castShadow&&R++),n.spotLightMatrix[_]=H.matrix,D.castShadow){let k=e.get(D);k.shadowIntensity=H.intensity,k.shadowBias=H.bias,k.shadowNormalBias=H.normalBias,k.shadowRadius=H.radius,k.shadowMapSize=H.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=q,y++}_++}else if(D.isRectAreaLight){let U=t.get(D);U.color.copy(J).multiplyScalar(G),U.halfWidth.set(D.width*.5,0,0),U.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=U,g++}else if(D.isPointLight){let U=t.get(D);if(U.color.copy(D.color).multiplyScalar(D.intensity),U.distance=D.distance,U.decay=D.decay,D.castShadow){let H=D.shadow,k=e.get(D);k.shadowIntensity=H.intensity,k.shadowBias=H.bias,k.shadowNormalBias=H.normalBias,k.shadowRadius=H.radius,k.shadowMapSize=H.mapSize,k.shadowCameraNear=H.camera.near,k.shadowCameraFar=H.camera.far,n.pointShadow[m]=k,n.pointShadowMap[m]=q,n.pointShadowMatrix[m]=D.shadow.matrix,S++}n.point[m]=U,m++}else if(D.isHemisphereLight){let U=t.get(D);U.skyColor.copy(D.color).multiplyScalar(G),U.groundColor.copy(D.groundColor).multiplyScalar(G),n.hemi[d]=U,d++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=p;let N=n.hash;(N.directionalLength!==h||N.pointLength!==m||N.spotLength!==_||N.rectAreaLength!==g||N.hemiLength!==d||N.numDirectionalShadows!==b||N.numPointShadows!==S||N.numSpotShadows!==y||N.numSpotMaps!==F||N.numLightProbes!==T)&&(n.directional.length=h,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=d,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=y+F-R,n.spotLightMap.length=F,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=T,N.directionalLength=h,N.pointLength=m,N.spotLength=_,N.rectAreaLength=g,N.hemiLength=d,N.numDirectionalShadows=b,N.numPointShadows=S,N.numSpotShadows=y,N.numSpotMaps=F,N.numLightProbes=T,n.version=jm++)}function c(l,f){let u=0,p=0,h=0,m=0,_=0,g=f.matrixWorldInverse;for(let d=0,b=l.length;d<b;d++){let S=l[d];if(S.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(S.isSpotLight){let y=n.spot[h];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),h++}else if(S.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(S.isPointLight){let y=n.point[p];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),p++}else if(S.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:n}}function pl(i){let t=new t0(i),e=[],n=[];function s(f){l.camera=f,e.length=0,n.length=0}function r(f){e.push(f)}function o(f){n.push(f)}function a(){t.setup(e)}function c(f){t.setupView(e,f)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function e0(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new pl(i),t.set(s,[a])):r>=o.length?(a=new pl(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ta=class extends mi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=qh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ea=class extends mi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},n0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i0=`uniform sampler2D shadow_pass;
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
}`;function s0(i,t,e){let n=new Es,s=new wt,r=new wt,o=new Ae,a=new Ta({depthPacking:Yh}),c=new Ea,l={},f=e.maxTextureSize,u={[Qn]:Ve,[Ve]:Qn,[In]:In},p=new Je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:n0,fragmentShader:i0}),h=p.clone();h.defines.HORIZONTAL_PASS=1;let m=new Ee;m.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new be(m,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wl;let d=this.type;this.render=function(R,T,N){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;let E=i.getRenderTarget(),M=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),J=i.state;J.setBlending($n),J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let G=d!==Rn&&this.type===Rn,X=d===Rn&&this.type!==Rn;for(let q=0,U=R.length;q<U;q++){let H=R[q],k=H.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let et=k.getFrameExtents();if(s.multiply(et),r.copy(k.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/et.x),s.x=r.x*et.x,k.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/et.y),s.y=r.y*et.y,k.mapSize.y=r.y)),k.map===null||G===!0||X===!0){let ct=this.type!==Rn?{minFilter:en,magFilter:en}:{};k.map!==null&&k.map.dispose(),k.map=new on(s.x,s.y,ct),k.map.texture.name=H.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let tt=k.getViewportCount();for(let ct=0;ct<tt;ct++){let at=k.getViewport(ct);o.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),J.viewport(o),k.updateMatrices(H,ct),n=k.getFrustum(),y(T,N,k.camera,H,this.type)}k.isPointLightShadow!==!0&&this.type===Rn&&b(k,N),k.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(E,M,D)};function b(R,T){let N=t.update(_);p.defines.VSM_SAMPLES!==R.blurSamples&&(p.defines.VSM_SAMPLES=R.blurSamples,h.defines.VSM_SAMPLES=R.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new on(s.x,s.y)),p.uniforms.shadow_pass.value=R.map.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(T,null,N,p,_,null),h.uniforms.shadow_pass.value=R.mapPass.texture,h.uniforms.resolution.value=R.mapSize,h.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(T,null,N,h,_,null)}function S(R,T,N,E){let M=null,D=N.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(D!==void 0)M=D;else if(M=N.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let J=M.uuid,G=T.uuid,X=l[J];X===void 0&&(X={},l[J]=X);let q=X[G];q===void 0&&(q=M.clone(),X[G]=q,T.addEventListener("dispose",F)),M=q}if(M.visible=T.visible,M.wireframe=T.wireframe,E===Rn?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:u[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,N.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let J=i.properties.get(M);J.light=N}return M}function y(R,T,N,E,M){if(R.visible===!1)return;if(R.layers.test(T.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&M===Rn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,R.matrixWorld);let G=t.update(R),X=R.material;if(Array.isArray(X)){let q=G.groups;for(let U=0,H=q.length;U<H;U++){let k=q[U],et=X[k.materialIndex];if(et&&et.visible){let tt=S(R,et,E,M);R.onBeforeShadow(i,R,T,N,G,tt,k),i.renderBufferDirect(N,null,G,tt,R,k),R.onAfterShadow(i,R,T,N,G,tt,k)}}}else if(X.visible){let q=S(R,X,E,M);R.onBeforeShadow(i,R,T,N,G,q,null),i.renderBufferDirect(N,null,G,q,R,null),R.onAfterShadow(i,R,T,N,G,q,null)}}let J=R.children;for(let G=0,X=J.length;G<X;G++)y(J[G],T,N,E,M)}function F(R){R.target.removeEventListener("dispose",F);for(let N in l){let E=l[N],M=R.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}var r0={[Io]:Po,[Lo]:No,[Do]:Fo,[qi]:Uo,[Po]:Io,[No]:Lo,[Fo]:Do,[Uo]:qi};function o0(i,t){function e(){let j=!1,Nt=new Ae,dt=null,bt=new Ae(0,0,0,0);return{setMask:function(zt){dt!==zt&&!j&&(i.colorMask(zt,zt,zt,zt),dt=zt)},setLocked:function(zt){j=zt},setClear:function(zt,Ot,Qt,de,we){we===!0&&(zt*=de,Ot*=de,Qt*=de),Nt.set(zt,Ot,Qt,de),bt.equals(Nt)===!1&&(i.clearColor(zt,Ot,Qt,de),bt.copy(Nt))},reset:function(){j=!1,dt=null,bt.set(-1,0,0,0)}}}function n(){let j=!1,Nt=!1,dt=null,bt=null,zt=null;return{setReversed:function(Ot){if(Nt!==Ot){let Qt=t.get("EXT_clip_control");Nt?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT);let de=zt;zt=null,this.setClear(de)}Nt=Ot},getReversed:function(){return Nt},setTest:function(Ot){Ot?_t(i.DEPTH_TEST):yt(i.DEPTH_TEST)},setMask:function(Ot){dt!==Ot&&!j&&(i.depthMask(Ot),dt=Ot)},setFunc:function(Ot){if(Nt&&(Ot=r0[Ot]),bt!==Ot){switch(Ot){case Io:i.depthFunc(i.NEVER);break;case Po:i.depthFunc(i.ALWAYS);break;case Lo:i.depthFunc(i.LESS);break;case qi:i.depthFunc(i.LEQUAL);break;case Do:i.depthFunc(i.EQUAL);break;case Uo:i.depthFunc(i.GEQUAL);break;case No:i.depthFunc(i.GREATER);break;case Fo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=Ot}},setLocked:function(Ot){j=Ot},setClear:function(Ot){zt!==Ot&&(Nt&&(Ot=1-Ot),i.clearDepth(Ot),zt=Ot)},reset:function(){j=!1,dt=null,bt=null,zt=null,Nt=!1}}}function s(){let j=!1,Nt=null,dt=null,bt=null,zt=null,Ot=null,Qt=null,de=null,we=null;return{setTest:function(le){j||(le?_t(i.STENCIL_TEST):yt(i.STENCIL_TEST))},setMask:function(le){Nt!==le&&!j&&(i.stencilMask(le),Nt=le)},setFunc:function(le,De,mt){(dt!==le||bt!==De||zt!==mt)&&(i.stencilFunc(le,De,mt),dt=le,bt=De,zt=mt)},setOp:function(le,De,mt){(Ot!==le||Qt!==De||de!==mt)&&(i.stencilOp(le,De,mt),Ot=le,Qt=De,de=mt)},setLocked:function(le){j=le},setClear:function(le){we!==le&&(i.clearStencil(le),we=le)},reset:function(){j=!1,Nt=null,dt=null,bt=null,zt=null,Ot=null,Qt=null,de=null,we=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,f={},u={},p=new WeakMap,h=[],m=null,_=!1,g=null,d=null,b=null,S=null,y=null,F=null,R=null,T=new ee(0,0,0),N=0,E=!1,M=null,D=null,J=null,G=null,X=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,H=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(k)[1]),U=H>=1):k.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),U=H>=2);let et=null,tt={},ct=i.getParameter(i.SCISSOR_BOX),at=i.getParameter(i.VIEWPORT),At=new Ae().fromArray(ct),ht=new Ae().fromArray(at);function St(j,Nt,dt,bt){let zt=new Uint8Array(4),Ot=i.createTexture();i.bindTexture(j,Ot),i.texParameteri(j,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(j,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qt=0;Qt<dt;Qt++)j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?i.texImage3D(Nt,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,zt):i.texImage2D(Nt+Qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,zt);return Ot}let Et={};Et[i.TEXTURE_2D]=St(i.TEXTURE_2D,i.TEXTURE_2D,1),Et[i.TEXTURE_CUBE_MAP]=St(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[i.TEXTURE_2D_ARRAY]=St(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Et[i.TEXTURE_3D]=St(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_t(i.DEPTH_TEST),o.setFunc(qi),V(!1),A(mc),_t(i.CULL_FACE),C($n);function _t(j){f[j]!==!0&&(i.enable(j),f[j]=!0)}function yt(j){f[j]!==!1&&(i.disable(j),f[j]=!1)}function It(j,Nt){return u[j]!==Nt?(i.bindFramebuffer(j,Nt),u[j]=Nt,j===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Nt),j===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Nt),!0):!1}function Tt(j,Nt){let dt=h,bt=!1;if(j){dt=p.get(Nt),dt===void 0&&(dt=[],p.set(Nt,dt));let zt=j.textures;if(dt.length!==zt.length||dt[0]!==i.COLOR_ATTACHMENT0){for(let Ot=0,Qt=zt.length;Ot<Qt;Ot++)dt[Ot]=i.COLOR_ATTACHMENT0+Ot;dt.length=zt.length,bt=!0}}else dt[0]!==i.BACK&&(dt[0]=i.BACK,bt=!0);bt&&i.drawBuffers(dt)}function Ut(j){return m!==j?(i.useProgram(j),m=j,!0):!1}let L={[hi]:i.FUNC_ADD,[xh]:i.FUNC_SUBTRACT,[yh]:i.FUNC_REVERSE_SUBTRACT};L[Mh]=i.MIN,L[Sh]=i.MAX;let z={[bh]:i.ZERO,[Th]:i.ONE,[Eh]:i.SRC_COLOR,[Co]:i.SRC_ALPHA,[Ph]:i.SRC_ALPHA_SATURATE,[Rh]:i.DST_COLOR,[Ah]:i.DST_ALPHA,[wh]:i.ONE_MINUS_SRC_COLOR,[Ro]:i.ONE_MINUS_SRC_ALPHA,[Ih]:i.ONE_MINUS_DST_COLOR,[Ch]:i.ONE_MINUS_DST_ALPHA,[Lh]:i.CONSTANT_COLOR,[Dh]:i.ONE_MINUS_CONSTANT_COLOR,[Uh]:i.CONSTANT_ALPHA,[Nh]:i.ONE_MINUS_CONSTANT_ALPHA};function C(j,Nt,dt,bt,zt,Ot,Qt,de,we,le){if(j===$n){_===!0&&(yt(i.BLEND),_=!1);return}if(_===!1&&(_t(i.BLEND),_=!0),j!==vh){if(j!==g||le!==E){if((d!==hi||y!==hi)&&(i.blendEquation(i.FUNC_ADD),d=hi,y=hi),le)switch(j){case Hi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gc:i.blendFunc(i.ONE,i.ONE);break;case _c:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case Hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case _c:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}b=null,S=null,F=null,R=null,T.set(0,0,0),N=0,g=j,E=le}return}zt=zt||Nt,Ot=Ot||dt,Qt=Qt||bt,(Nt!==d||zt!==y)&&(i.blendEquationSeparate(L[Nt],L[zt]),d=Nt,y=zt),(dt!==b||bt!==S||Ot!==F||Qt!==R)&&(i.blendFuncSeparate(z[dt],z[bt],z[Ot],z[Qt]),b=dt,S=bt,F=Ot,R=Qt),(de.equals(T)===!1||we!==N)&&(i.blendColor(de.r,de.g,de.b,we),T.copy(de),N=we),g=j,E=!1}function it(j,Nt){j.side===In?yt(i.CULL_FACE):_t(i.CULL_FACE);let dt=j.side===Ve;Nt&&(dt=!dt),V(dt),j.blending===Hi&&j.transparent===!1?C($n):C(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),o.setFunc(j.depthFunc),o.setTest(j.depthTest),o.setMask(j.depthWrite),r.setMask(j.colorWrite);let bt=j.stencilWrite;a.setTest(bt),bt&&(a.setMask(j.stencilWriteMask),a.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),a.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),O(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function V(j){M!==j&&(j?i.frontFace(i.CW):i.frontFace(i.CCW),M=j)}function A(j){j!==gh?(_t(i.CULL_FACE),j!==D&&(j===mc?i.cullFace(i.BACK):j===_h?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):yt(i.CULL_FACE),D=j}function I(j){j!==J&&(U&&i.lineWidth(j),J=j)}function O(j,Nt,dt){j?(_t(i.POLYGON_OFFSET_FILL),(G!==Nt||X!==dt)&&(i.polygonOffset(Nt,dt),G=Nt,X=dt)):yt(i.POLYGON_OFFSET_FILL)}function B(j){j?_t(i.SCISSOR_TEST):yt(i.SCISSOR_TEST)}function x(j){j===void 0&&(j=i.TEXTURE0+q-1),et!==j&&(i.activeTexture(j),et=j)}function v(j,Nt,dt){dt===void 0&&(et===null?dt=i.TEXTURE0+q-1:dt=et);let bt=tt[dt];bt===void 0&&(bt={type:void 0,texture:void 0},tt[dt]=bt),(bt.type!==j||bt.texture!==Nt)&&(et!==dt&&(i.activeTexture(dt),et=dt),i.bindTexture(j,Nt||Et[j]),bt.type=j,bt.texture=Nt)}function P(){let j=tt[et];j!==void 0&&j.type!==void 0&&(i.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function W(){try{i.compressedTexImage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ot(){try{i.compressedTexImage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Y(){try{i.texSubImage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Lt(){try{i.texSubImage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ft(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function lt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Dt(){try{i.texStorage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function xt(){try{i.texStorage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Pt(){try{i.texImage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Gt(){try{i.texImage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Kt(j){At.equals(j)===!1&&(i.scissor(j.x,j.y,j.z,j.w),At.copy(j))}function Wt(j){ht.equals(j)===!1&&(i.viewport(j.x,j.y,j.z,j.w),ht.copy(j))}function ae(j,Nt){let dt=l.get(Nt);dt===void 0&&(dt=new WeakMap,l.set(Nt,dt));let bt=dt.get(j);bt===void 0&&(bt=i.getUniformBlockIndex(Nt,j.name),dt.set(j,bt))}function ne(j,Nt){let bt=l.get(Nt).get(j);c.get(Nt)!==bt&&(i.uniformBlockBinding(Nt,bt,j.__bindingPointIndex),c.set(Nt,bt))}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},et=null,tt={},u={},p=new WeakMap,h=[],m=null,_=!1,g=null,d=null,b=null,S=null,y=null,F=null,R=null,T=new ee(0,0,0),N=0,E=!1,M=null,D=null,J=null,G=null,X=null,At.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:_t,disable:yt,bindFramebuffer:It,drawBuffers:Tt,useProgram:Ut,setBlending:C,setMaterial:it,setFlipSided:V,setCullFace:A,setLineWidth:I,setPolygonOffset:O,setScissorTest:B,activeTexture:x,bindTexture:v,unbindTexture:P,compressedTexImage2D:W,compressedTexImage3D:ot,texImage2D:Pt,texImage3D:Gt,updateUBOMapping:ae,uniformBlockBinding:ne,texStorage2D:Dt,texStorage3D:xt,texSubImage2D:Y,texSubImage3D:Lt,compressedTexSubImage2D:ft,compressedTexSubImage3D:lt,scissor:Kt,viewport:Wt,reset:he}}function ml(i,t,e,n){let s=a0(n);switch(e){case Dl:return i*t;case Nl:return i*t;case Fl:return i*t*2;case nc:return i*t/s.components*s.byteLength;case ic:return i*t/s.components*s.byteLength;case Ol:return i*t*2/s.components*s.byteLength;case sc:return i*t*2/s.components*s.byteLength;case Ul:return i*t*3/s.components*s.byteLength;case dn:return i*t*4/s.components*s.byteLength;case rc:return i*t*4/s.components*s.byteLength;case rr:case or:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ar:case cr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vo:case Go:return Math.max(i,16)*Math.max(t,8)/4;case ko:case Ho:return Math.max(i,8)*Math.max(t,8)/2;case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case $o:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case jo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ta:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ea:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case na:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ia:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case sa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ra:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case oa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case lr:case aa:case ca:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Bl:case la:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ha:case ua:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function a0(i){switch(i){case Nn:case Il:return{byteLength:1,components:1};case Ss:case Pl:case Is:return{byteLength:2,components:1};case tc:case ec:return{byteLength:2,components:4};case Fn:case Qa:case yn:return{byteLength:4,components:1};case Ll:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function c0(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new wt,f=new WeakMap,u,p=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(x,v){return h?new OffscreenCanvas(x,v):fr("canvas")}function _(x,v,P){let W=1,ot=B(x);if((ot.width>P||ot.height>P)&&(W=P/Math.max(ot.width,ot.height)),W<1)if(typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&x instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&x instanceof ImageBitmap||typeof VideoFrame<"u"&&x instanceof VideoFrame){let Y=Math.floor(W*ot.width),Lt=Math.floor(W*ot.height);u===void 0&&(u=m(Y,Lt));let ft=v?m(Y,Lt):u;return ft.width=Y,ft.height=Lt,ft.getContext("2d").drawImage(x,0,0,Y,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+Y+"x"+Lt+")."),ft}else return"data"in x&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),x;return x}function g(x){return x.generateMipmaps}function d(x){i.generateMipmap(x)}function b(x){return x.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:x.isWebGL3DRenderTarget?i.TEXTURE_3D:x.isWebGLArrayRenderTarget||x.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(x,v,P,W,ot=!1){if(x!==null){if(i[x]!==void 0)return i[x];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+x+"'")}let Y=v;if(v===i.RED&&(P===i.FLOAT&&(Y=i.R32F),P===i.HALF_FLOAT&&(Y=i.R16F),P===i.UNSIGNED_BYTE&&(Y=i.R8)),v===i.RED_INTEGER&&(P===i.UNSIGNED_BYTE&&(Y=i.R8UI),P===i.UNSIGNED_SHORT&&(Y=i.R16UI),P===i.UNSIGNED_INT&&(Y=i.R32UI),P===i.BYTE&&(Y=i.R8I),P===i.SHORT&&(Y=i.R16I),P===i.INT&&(Y=i.R32I)),v===i.RG&&(P===i.FLOAT&&(Y=i.RG32F),P===i.HALF_FLOAT&&(Y=i.RG16F),P===i.UNSIGNED_BYTE&&(Y=i.RG8)),v===i.RG_INTEGER&&(P===i.UNSIGNED_BYTE&&(Y=i.RG8UI),P===i.UNSIGNED_SHORT&&(Y=i.RG16UI),P===i.UNSIGNED_INT&&(Y=i.RG32UI),P===i.BYTE&&(Y=i.RG8I),P===i.SHORT&&(Y=i.RG16I),P===i.INT&&(Y=i.RG32I)),v===i.RGB_INTEGER&&(P===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),P===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),P===i.UNSIGNED_INT&&(Y=i.RGB32UI),P===i.BYTE&&(Y=i.RGB8I),P===i.SHORT&&(Y=i.RGB16I),P===i.INT&&(Y=i.RGB32I)),v===i.RGBA_INTEGER&&(P===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),P===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),P===i.UNSIGNED_INT&&(Y=i.RGBA32UI),P===i.BYTE&&(Y=i.RGBA8I),P===i.SHORT&&(Y=i.RGBA16I),P===i.INT&&(Y=i.RGBA32I)),v===i.RGB&&P===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),v===i.RGBA){let Lt=ot?Vr:ue.getTransfer(W);P===i.FLOAT&&(Y=i.RGBA32F),P===i.HALF_FLOAT&&(Y=i.RGBA16F),P===i.UNSIGNED_BYTE&&(Y=Lt===_e?i.SRGB8_ALPHA8:i.RGBA8),P===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),P===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function y(x,v){let P;return x?v===null||v===Fn||v===Ji?P=i.DEPTH24_STENCIL8:v===yn?P=i.DEPTH32F_STENCIL8:v===Ss&&(P=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Fn||v===Ji?P=i.DEPTH_COMPONENT24:v===yn?P=i.DEPTH_COMPONENT32F:v===Ss&&(P=i.DEPTH_COMPONENT16),P}function F(x,v){return g(x)===!0||x.isFramebufferTexture&&x.minFilter!==en&&x.minFilter!==tn?Math.log2(Math.max(v.width,v.height))+1:x.mipmaps!==void 0&&x.mipmaps.length>0?x.mipmaps.length:x.isCompressedTexture&&Array.isArray(x.image)?v.mipmaps.length:1}function R(x){let v=x.target;v.removeEventListener("dispose",R),N(v),v.isVideoTexture&&f.delete(v)}function T(x){let v=x.target;v.removeEventListener("dispose",T),M(v)}function N(x){let v=n.get(x);if(v.__webglInit===void 0)return;let P=x.source,W=p.get(P);if(W){let ot=W[v.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&E(x),Object.keys(W).length===0&&p.delete(P)}n.remove(x)}function E(x){let v=n.get(x);i.deleteTexture(v.__webglTexture);let P=x.source,W=p.get(P);delete W[v.__cacheKey],o.memory.textures--}function M(x){let v=n.get(x);if(x.depthTexture&&(x.depthTexture.dispose(),n.remove(x.depthTexture)),x.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(v.__webglFramebuffer[W]))for(let ot=0;ot<v.__webglFramebuffer[W].length;ot++)i.deleteFramebuffer(v.__webglFramebuffer[W][ot]);else i.deleteFramebuffer(v.__webglFramebuffer[W]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[W])}else{if(Array.isArray(v.__webglFramebuffer))for(let W=0;W<v.__webglFramebuffer.length;W++)i.deleteFramebuffer(v.__webglFramebuffer[W]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let W=0;W<v.__webglColorRenderbuffer.length;W++)v.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[W]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let P=x.textures;for(let W=0,ot=P.length;W<ot;W++){let Y=n.get(P[W]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(P[W])}n.remove(x)}let D=0;function J(){D=0}function G(){let x=D;return x>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+x+" texture units while this GPU supports only "+s.maxTextures),D+=1,x}function X(x){let v=[];return v.push(x.wrapS),v.push(x.wrapT),v.push(x.wrapR||0),v.push(x.magFilter),v.push(x.minFilter),v.push(x.anisotropy),v.push(x.internalFormat),v.push(x.format),v.push(x.type),v.push(x.generateMipmaps),v.push(x.premultiplyAlpha),v.push(x.flipY),v.push(x.unpackAlignment),v.push(x.colorSpace),v.join()}function q(x,v){let P=n.get(x);if(x.isVideoTexture&&I(x),x.isRenderTargetTexture===!1&&x.version>0&&P.__version!==x.version){let W=x.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ht(P,x,v);return}}e.bindTexture(i.TEXTURE_2D,P.__webglTexture,i.TEXTURE0+v)}function U(x,v){let P=n.get(x);if(x.version>0&&P.__version!==x.version){ht(P,x,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,P.__webglTexture,i.TEXTURE0+v)}function H(x,v){let P=n.get(x);if(x.version>0&&P.__version!==x.version){ht(P,x,v);return}e.bindTexture(i.TEXTURE_3D,P.__webglTexture,i.TEXTURE0+v)}function k(x,v){let P=n.get(x);if(x.version>0&&P.__version!==x.version){St(P,x,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+v)}let et={[Un]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[zo]:i.MIRRORED_REPEAT},tt={[en]:i.NEAREST,[Xh]:i.NEAREST_MIPMAP_NEAREST,[Ds]:i.NEAREST_MIPMAP_LINEAR,[tn]:i.LINEAR,[Jr]:i.LINEAR_MIPMAP_NEAREST,[Pn]:i.LINEAR_MIPMAP_LINEAR},ct={[Jh]:i.NEVER,[eu]:i.ALWAYS,[$h]:i.LESS,[kl]:i.LEQUAL,[Kh]:i.EQUAL,[tu]:i.GEQUAL,[jh]:i.GREATER,[Qh]:i.NOTEQUAL};function at(x,v){if(v.type===yn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===tn||v.magFilter===Jr||v.magFilter===Ds||v.magFilter===Pn||v.minFilter===tn||v.minFilter===Jr||v.minFilter===Ds||v.minFilter===Pn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(x,i.TEXTURE_WRAP_S,et[v.wrapS]),i.texParameteri(x,i.TEXTURE_WRAP_T,et[v.wrapT]),(x===i.TEXTURE_3D||x===i.TEXTURE_2D_ARRAY)&&i.texParameteri(x,i.TEXTURE_WRAP_R,et[v.wrapR]),i.texParameteri(x,i.TEXTURE_MAG_FILTER,tt[v.magFilter]),i.texParameteri(x,i.TEXTURE_MIN_FILTER,tt[v.minFilter]),v.compareFunction&&(i.texParameteri(x,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(x,i.TEXTURE_COMPARE_FUNC,ct[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===en||v.minFilter!==Ds&&v.minFilter!==Pn||v.type===yn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let P=t.get("EXT_texture_filter_anisotropic");i.texParameterf(x,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function At(x,v){let P=!1;x.__webglInit===void 0&&(x.__webglInit=!0,v.addEventListener("dispose",R));let W=v.source,ot=p.get(W);ot===void 0&&(ot={},p.set(W,ot));let Y=X(v);if(Y!==x.__cacheKey){ot[Y]===void 0&&(ot[Y]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,P=!0),ot[Y].usedTimes++;let Lt=ot[x.__cacheKey];Lt!==void 0&&(ot[x.__cacheKey].usedTimes--,Lt.usedTimes===0&&E(v)),x.__cacheKey=Y,x.__webglTexture=ot[Y].texture}return P}function ht(x,v,P){let W=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(W=i.TEXTURE_3D);let ot=At(x,v),Y=v.source;e.bindTexture(W,x.__webglTexture,i.TEXTURE0+P);let Lt=n.get(Y);if(Y.version!==Lt.__version||ot===!0){e.activeTexture(i.TEXTURE0+P);let ft=ue.getPrimaries(ue.workingColorSpace),lt=v.colorSpace===Zn?null:ue.getPrimaries(v.colorSpace),Dt=v.colorSpace===Zn||ft===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let xt=_(v.image,!1,s.maxTextureSize);xt=O(v,xt);let Pt=r.convert(v.format,v.colorSpace),Gt=r.convert(v.type),Kt=S(v.internalFormat,Pt,Gt,v.colorSpace,v.isVideoTexture);at(W,v);let Wt,ae=v.mipmaps,ne=v.isVideoTexture!==!0,he=Lt.__version===void 0||ot===!0,j=Y.dataReady,Nt=F(v,xt);if(v.isDepthTexture)Kt=y(v.format===$i,v.type),he&&(ne?e.texStorage2D(i.TEXTURE_2D,1,Kt,xt.width,xt.height):e.texImage2D(i.TEXTURE_2D,0,Kt,xt.width,xt.height,0,Pt,Gt,null));else if(v.isDataTexture)if(ae.length>0){ne&&he&&e.texStorage2D(i.TEXTURE_2D,Nt,Kt,ae[0].width,ae[0].height);for(let dt=0,bt=ae.length;dt<bt;dt++)Wt=ae[dt],ne?j&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Wt.width,Wt.height,Pt,Gt,Wt.data):e.texImage2D(i.TEXTURE_2D,dt,Kt,Wt.width,Wt.height,0,Pt,Gt,Wt.data);v.generateMipmaps=!1}else ne?(he&&e.texStorage2D(i.TEXTURE_2D,Nt,Kt,xt.width,xt.height),j&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt.width,xt.height,Pt,Gt,xt.data)):e.texImage2D(i.TEXTURE_2D,0,Kt,xt.width,xt.height,0,Pt,Gt,xt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ne&&he&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,Kt,ae[0].width,ae[0].height,xt.depth);for(let dt=0,bt=ae.length;dt<bt;dt++)if(Wt=ae[dt],v.format!==dn)if(Pt!==null)if(ne){if(j)if(v.layerUpdates.size>0){let zt=ml(Wt.width,Wt.height,v.format,v.type);for(let Ot of v.layerUpdates){let Qt=Wt.data.subarray(Ot*zt/Wt.data.BYTES_PER_ELEMENT,(Ot+1)*zt/Wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,Ot,Wt.width,Wt.height,1,Pt,Qt)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,Wt.width,Wt.height,xt.depth,Pt,Wt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,Kt,Wt.width,Wt.height,xt.depth,0,Wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?j&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,Wt.width,Wt.height,xt.depth,Pt,Gt,Wt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,Kt,Wt.width,Wt.height,xt.depth,0,Pt,Gt,Wt.data)}else{ne&&he&&e.texStorage2D(i.TEXTURE_2D,Nt,Kt,ae[0].width,ae[0].height);for(let dt=0,bt=ae.length;dt<bt;dt++)Wt=ae[dt],v.format!==dn?Pt!==null?ne?j&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,Wt.width,Wt.height,Pt,Wt.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,Kt,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?j&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Wt.width,Wt.height,Pt,Gt,Wt.data):e.texImage2D(i.TEXTURE_2D,dt,Kt,Wt.width,Wt.height,0,Pt,Gt,Wt.data)}else if(v.isDataArrayTexture)if(ne){if(he&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,Kt,xt.width,xt.height,xt.depth),j)if(v.layerUpdates.size>0){let dt=ml(xt.width,xt.height,v.format,v.type);for(let bt of v.layerUpdates){let zt=xt.data.subarray(bt*dt/xt.data.BYTES_PER_ELEMENT,(bt+1)*dt/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,bt,xt.width,xt.height,1,Pt,Gt,zt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Pt,Gt,xt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Kt,xt.width,xt.height,xt.depth,0,Pt,Gt,xt.data);else if(v.isData3DTexture)ne?(he&&e.texStorage3D(i.TEXTURE_3D,Nt,Kt,xt.width,xt.height,xt.depth),j&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Pt,Gt,xt.data)):e.texImage3D(i.TEXTURE_3D,0,Kt,xt.width,xt.height,xt.depth,0,Pt,Gt,xt.data);else if(v.isFramebufferTexture){if(he)if(ne)e.texStorage2D(i.TEXTURE_2D,Nt,Kt,xt.width,xt.height);else{let dt=xt.width,bt=xt.height;for(let zt=0;zt<Nt;zt++)e.texImage2D(i.TEXTURE_2D,zt,Kt,dt,bt,0,Pt,Gt,null),dt>>=1,bt>>=1}}else if(ae.length>0){if(ne&&he){let dt=B(ae[0]);e.texStorage2D(i.TEXTURE_2D,Nt,Kt,dt.width,dt.height)}for(let dt=0,bt=ae.length;dt<bt;dt++)Wt=ae[dt],ne?j&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Pt,Gt,Wt):e.texImage2D(i.TEXTURE_2D,dt,Kt,Pt,Gt,Wt);v.generateMipmaps=!1}else if(ne){if(he){let dt=B(xt);e.texStorage2D(i.TEXTURE_2D,Nt,Kt,dt.width,dt.height)}j&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,Gt,xt)}else e.texImage2D(i.TEXTURE_2D,0,Kt,Pt,Gt,xt);g(v)&&d(W),Lt.__version=Y.version,v.onUpdate&&v.onUpdate(v)}x.__version=v.version}function St(x,v,P){if(v.image.length!==6)return;let W=At(x,v),ot=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,x.__webglTexture,i.TEXTURE0+P);let Y=n.get(ot);if(ot.version!==Y.__version||W===!0){e.activeTexture(i.TEXTURE0+P);let Lt=ue.getPrimaries(ue.workingColorSpace),ft=v.colorSpace===Zn?null:ue.getPrimaries(v.colorSpace),lt=v.colorSpace===Zn||Lt===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let Dt=v.isCompressedTexture||v.image[0].isCompressedTexture,xt=v.image[0]&&v.image[0].isDataTexture,Pt=[];for(let bt=0;bt<6;bt++)!Dt&&!xt?Pt[bt]=_(v.image[bt],!0,s.maxCubemapSize):Pt[bt]=xt?v.image[bt].image:v.image[bt],Pt[bt]=O(v,Pt[bt]);let Gt=Pt[0],Kt=r.convert(v.format,v.colorSpace),Wt=r.convert(v.type),ae=S(v.internalFormat,Kt,Wt,v.colorSpace),ne=v.isVideoTexture!==!0,he=Y.__version===void 0||W===!0,j=ot.dataReady,Nt=F(v,Gt);at(i.TEXTURE_CUBE_MAP,v);let dt;if(Dt){ne&&he&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Nt,ae,Gt.width,Gt.height);for(let bt=0;bt<6;bt++){dt=Pt[bt].mipmaps;for(let zt=0;zt<dt.length;zt++){let Ot=dt[zt];v.format!==dn?Kt!==null?ne?j&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,zt,0,0,Ot.width,Ot.height,Kt,Ot.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,zt,ae,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ne?j&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,zt,0,0,Ot.width,Ot.height,Kt,Wt,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,zt,ae,Ot.width,Ot.height,0,Kt,Wt,Ot.data)}}}else{if(dt=v.mipmaps,ne&&he){dt.length>0&&Nt++;let bt=B(Pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Nt,ae,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(xt){ne?j&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Pt[bt].width,Pt[bt].height,Kt,Wt,Pt[bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ae,Pt[bt].width,Pt[bt].height,0,Kt,Wt,Pt[bt].data);for(let zt=0;zt<dt.length;zt++){let Qt=dt[zt].image[bt].image;ne?j&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,zt+1,0,0,Qt.width,Qt.height,Kt,Wt,Qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,zt+1,ae,Qt.width,Qt.height,0,Kt,Wt,Qt.data)}}else{ne?j&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Kt,Wt,Pt[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ae,Kt,Wt,Pt[bt]);for(let zt=0;zt<dt.length;zt++){let Ot=dt[zt];ne?j&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,zt+1,0,0,Kt,Wt,Ot.image[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,zt+1,ae,Kt,Wt,Ot.image[bt])}}}g(v)&&d(i.TEXTURE_CUBE_MAP),Y.__version=ot.version,v.onUpdate&&v.onUpdate(v)}x.__version=v.version}function Et(x,v,P,W,ot,Y){let Lt=r.convert(P.format,P.colorSpace),ft=r.convert(P.type),lt=S(P.internalFormat,Lt,ft,P.colorSpace),Dt=n.get(v),xt=n.get(P);if(xt.__renderTarget=v,!Dt.__hasExternalTextures){let Pt=Math.max(1,v.width>>Y),Gt=Math.max(1,v.height>>Y);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,Y,lt,Pt,Gt,v.depth,0,Lt,ft,null):e.texImage2D(ot,Y,lt,Pt,Gt,0,Lt,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,x),A(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,ot,xt.__webglTexture,0,V(v)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,ot,xt.__webglTexture,Y),e.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(x,v,P){if(i.bindRenderbuffer(i.RENDERBUFFER,x),v.depthBuffer){let W=v.depthTexture,ot=W&&W.isDepthTexture?W.type:null,Y=y(v.stencilBuffer,ot),Lt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=V(v);A(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,Y,v.width,v.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,Y,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Y,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,x)}else{let W=v.textures;for(let ot=0;ot<W.length;ot++){let Y=W[ot],Lt=r.convert(Y.format,Y.colorSpace),ft=r.convert(Y.type),lt=S(Y.internalFormat,Lt,ft,Y.colorSpace),Dt=V(v);P&&A(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,lt,v.width,v.height):A(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt,lt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,lt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function yt(x,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,x),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let W=n.get(v.depthTexture);W.__renderTarget=v,(!W.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),q(v.depthTexture,0);let ot=W.__webglTexture,Y=V(v);if(v.depthTexture.format===Gi)A(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0);else if(v.depthTexture.format===$i)A(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function It(x){let v=n.get(x),P=x.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==x.depthTexture){let W=x.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),W){let ot=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,W.removeEventListener("dispose",ot)};W.addEventListener("dispose",ot),v.__depthDisposeCallback=ot}v.__boundDepthTexture=W}if(x.depthTexture&&!v.__autoAllocateDepthBuffer){if(P)throw new Error("target.depthTexture not supported in Cube render targets");yt(v.__webglFramebuffer,x)}else if(P){v.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[W]),v.__webglDepthbuffer[W]===void 0)v.__webglDepthbuffer[W]=i.createRenderbuffer(),_t(v.__webglDepthbuffer[W],x,!1);else{let ot=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=v.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),_t(v.__webglDepthbuffer,x,!1);else{let W=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(x,v,P){let W=n.get(x);v!==void 0&&Et(W.__webglFramebuffer,x,x.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),P!==void 0&&It(x)}function Ut(x){let v=x.texture,P=n.get(x),W=n.get(v);x.addEventListener("dispose",T);let ot=x.textures,Y=x.isWebGLCubeRenderTarget===!0,Lt=ot.length>1;if(Lt||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=v.version,o.memory.textures++),Y){P.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(v.mipmaps&&v.mipmaps.length>0){P.__webglFramebuffer[ft]=[];for(let lt=0;lt<v.mipmaps.length;lt++)P.__webglFramebuffer[ft][lt]=i.createFramebuffer()}else P.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){P.__webglFramebuffer=[];for(let ft=0;ft<v.mipmaps.length;ft++)P.__webglFramebuffer[ft]=i.createFramebuffer()}else P.__webglFramebuffer=i.createFramebuffer();if(Lt)for(let ft=0,lt=ot.length;ft<lt;ft++){let Dt=n.get(ot[ft]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=i.createTexture(),o.memory.textures++)}if(x.samples>0&&A(x)===!1){P.__webglMultisampledFramebuffer=i.createFramebuffer(),P.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let ft=0;ft<ot.length;ft++){let lt=ot[ft];P.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,P.__webglColorRenderbuffer[ft]);let Dt=r.convert(lt.format,lt.colorSpace),xt=r.convert(lt.type),Pt=S(lt.internalFormat,Dt,xt,lt.colorSpace,x.isXRRenderTarget===!0),Gt=V(x);i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,Pt,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,P.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),x.depthBuffer&&(P.__webglDepthRenderbuffer=i.createRenderbuffer(),_t(P.__webglDepthRenderbuffer,x,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),at(i.TEXTURE_CUBE_MAP,v);for(let ft=0;ft<6;ft++)if(v.mipmaps&&v.mipmaps.length>0)for(let lt=0;lt<v.mipmaps.length;lt++)Et(P.__webglFramebuffer[ft][lt],x,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,lt);else Et(P.__webglFramebuffer[ft],x,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);g(v)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let ft=0,lt=ot.length;ft<lt;ft++){let Dt=ot[ft],xt=n.get(Dt);e.bindTexture(i.TEXTURE_2D,xt.__webglTexture),at(i.TEXTURE_2D,Dt),Et(P.__webglFramebuffer,x,Dt,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,0),g(Dt)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(ft=x.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,W.__webglTexture),at(ft,v),v.mipmaps&&v.mipmaps.length>0)for(let lt=0;lt<v.mipmaps.length;lt++)Et(P.__webglFramebuffer[lt],x,v,i.COLOR_ATTACHMENT0,ft,lt);else Et(P.__webglFramebuffer,x,v,i.COLOR_ATTACHMENT0,ft,0);g(v)&&d(ft),e.unbindTexture()}x.depthBuffer&&It(x)}function L(x){let v=x.textures;for(let P=0,W=v.length;P<W;P++){let ot=v[P];if(g(ot)){let Y=b(x),Lt=n.get(ot).__webglTexture;e.bindTexture(Y,Lt),d(Y),e.unbindTexture()}}}let z=[],C=[];function it(x){if(x.samples>0){if(A(x)===!1){let v=x.textures,P=x.width,W=x.height,ot=i.COLOR_BUFFER_BIT,Y=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=n.get(x),ft=v.length>1;if(ft)for(let lt=0;lt<v.length;lt++)e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let lt=0;lt<v.length;lt++){if(x.resolveDepthBuffer&&(x.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),x.stencilBuffer&&x.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[lt]);let Dt=n.get(v[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Dt,0)}i.blitFramebuffer(0,0,P,W,0,0,P,W,ot,i.NEAREST),c===!0&&(z.length=0,C.length=0,z.push(i.COLOR_ATTACHMENT0+lt),x.depthBuffer&&x.resolveDepthBuffer===!1&&(z.push(Y),C.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,C)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,z))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let lt=0;lt<v.length;lt++){e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[lt]);let Dt=n.get(v[lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,Dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(x.depthBuffer&&x.resolveDepthBuffer===!1&&c){let v=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function V(x){return Math.min(s.maxSamples,x.samples)}function A(x){let v=n.get(x);return x.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function I(x){let v=o.render.frame;f.get(x)!==v&&(f.set(x,v),x.update())}function O(x,v){let P=x.colorSpace,W=x.format,ot=x.type;return x.isCompressedTexture===!0||x.isVideoTexture===!0||P!==ss&&P!==Zn&&(ue.getTransfer(P)===_e?(W!==dn||ot!==Nn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",P)),v}function B(x){return typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement?(l.width=x.naturalWidth||x.width,l.height=x.naturalHeight||x.height):typeof VideoFrame<"u"&&x instanceof VideoFrame?(l.width=x.displayWidth,l.height=x.displayHeight):(l.width=x.width,l.height=x.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=J,this.setTexture2D=q,this.setTexture2DArray=U,this.setTexture3D=H,this.setTextureCube=k,this.rebindTextures=Tt,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=A}function l0(i,t){function e(n,s=Zn){let r,o=ue.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===tc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ec)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ll)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Il)return i.BYTE;if(n===Pl)return i.SHORT;if(n===Ss)return i.UNSIGNED_SHORT;if(n===Qa)return i.INT;if(n===Fn)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===Is)return i.HALF_FLOAT;if(n===Dl)return i.ALPHA;if(n===Ul)return i.RGB;if(n===dn)return i.RGBA;if(n===Nl)return i.LUMINANCE;if(n===Fl)return i.LUMINANCE_ALPHA;if(n===Gi)return i.DEPTH_COMPONENT;if(n===$i)return i.DEPTH_STENCIL;if(n===nc)return i.RED;if(n===ic)return i.RED_INTEGER;if(n===Ol)return i.RG;if(n===sc)return i.RG_INTEGER;if(n===rc)return i.RGBA_INTEGER;if(n===rr||n===or||n===ar||n===cr)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ko||n===Vo||n===Ho||n===Go)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ko)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wo||n===Xo||n===qo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wo||n===Xo)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qo)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Yo||n===Zo||n===Jo||n===$o||n===Ko||n===jo||n===Qo||n===ta||n===ea||n===na||n===ia||n===sa||n===ra||n===oa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yo)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zo)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jo)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$o)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ko)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jo)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qo)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ta)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ea)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===na)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ia)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ra)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lr||n===aa||n===ca)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===lr)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===aa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ca)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bl||n===la||n===ha||n===ua)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===lr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===la)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ua)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var wa=class extends Oe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Jn=class extends We{constructor(){super(),this.isGroup=!0,this.type="Group"}},h0={type:"move"},xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),d=this._getHandJoint(l,_);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],p=f.position.distanceTo(u.position),h=.02,m=.005;l.inputState.pinching&&p>h+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=h-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(h0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Jn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},u0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,f0=`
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

}`,Aa=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Ye,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Je({vertexShader:u0,fragmentShader:f0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new Mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ca=class extends ti{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,f=null,u=null,p=null,h=null,m=null,_=new Aa,g=e.getContextAttributes(),d=null,b=null,S=[],y=[],F=new wt,R=null,T=new Oe;T.viewport=new Ae;let N=new Oe;N.viewport=new Ae;let E=[T,N],M=new wa,D=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ht){let St=S[ht];return St===void 0&&(St=new xs,S[ht]=St),St.getTargetRaySpace()},this.getControllerGrip=function(ht){let St=S[ht];return St===void 0&&(St=new xs,S[ht]=St),St.getGripSpace()},this.getHand=function(ht){let St=S[ht];return St===void 0&&(St=new xs,S[ht]=St),St.getHandSpace()};function G(ht){let St=y.indexOf(ht.inputSource);if(St===-1)return;let Et=S[St];Et!==void 0&&(Et.update(ht.inputSource,ht.frame,l||o),Et.dispatchEvent({type:ht.type,data:ht.inputSource}))}function X(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",q);for(let ht=0;ht<S.length;ht++){let St=y[ht];St!==null&&(y[ht]=null,S[ht].disconnect(St))}D=null,J=null,_.reset(),t.setRenderTarget(d),h=null,p=null,u=null,s=null,b=null,At.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ht){r=ht,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ht){a=ht,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ht){l=ht},this.getBaseLayer=function(){return p!==null?p:h},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(ht){if(s=ht,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",X),s.addEventListener("inputsourceschange",q),g.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(F),s.renderState.layers===void 0){let St={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),b=new on(h.framebufferWidth,h.framebufferHeight,{format:dn,type:Nn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let St=null,Et=null,_t=null;g.depth&&(_t=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=g.stencil?$i:Gi,Et=g.stencil?Ji:Fn);let yt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};u=new XRWebGLBinding(s,e),p=u.createProjectionLayer(yt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),b=new on(p.textureWidth,p.textureHeight,{format:dn,type:Nn,depthTexture:new Qi(p.textureWidth,p.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),At.setContext(s),At.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(ht){for(let St=0;St<ht.removed.length;St++){let Et=ht.removed[St],_t=y.indexOf(Et);_t>=0&&(y[_t]=null,S[_t].disconnect(Et))}for(let St=0;St<ht.added.length;St++){let Et=ht.added[St],_t=y.indexOf(Et);if(_t===-1){for(let It=0;It<S.length;It++)if(It>=y.length){y.push(Et),_t=It;break}else if(y[It]===null){y[It]=Et,_t=It;break}if(_t===-1)break}let yt=S[_t];yt&&yt.connect(Et)}}let U=new K,H=new K;function k(ht,St,Et){U.setFromMatrixPosition(St.matrixWorld),H.setFromMatrixPosition(Et.matrixWorld);let _t=U.distanceTo(H),yt=St.projectionMatrix.elements,It=Et.projectionMatrix.elements,Tt=yt[14]/(yt[10]-1),Ut=yt[14]/(yt[10]+1),L=(yt[9]+1)/yt[5],z=(yt[9]-1)/yt[5],C=(yt[8]-1)/yt[0],it=(It[8]+1)/It[0],V=Tt*C,A=Tt*it,I=_t/(-C+it),O=I*-C;if(St.matrixWorld.decompose(ht.position,ht.quaternion,ht.scale),ht.translateX(O),ht.translateZ(I),ht.matrixWorld.compose(ht.position,ht.quaternion,ht.scale),ht.matrixWorldInverse.copy(ht.matrixWorld).invert(),yt[10]===-1)ht.projectionMatrix.copy(St.projectionMatrix),ht.projectionMatrixInverse.copy(St.projectionMatrixInverse);else{let B=Tt+I,x=Ut+I,v=V-O,P=A+(_t-O),W=L*Ut/x*B,ot=z*Ut/x*B;ht.projectionMatrix.makePerspective(v,P,W,ot,B,x),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert()}}function et(ht,St){St===null?ht.matrixWorld.copy(ht.matrix):ht.matrixWorld.multiplyMatrices(St.matrixWorld,ht.matrix),ht.matrixWorldInverse.copy(ht.matrixWorld).invert()}this.updateCamera=function(ht){if(s===null)return;let St=ht.near,Et=ht.far;_.texture!==null&&(_.depthNear>0&&(St=_.depthNear),_.depthFar>0&&(Et=_.depthFar)),M.near=N.near=T.near=St,M.far=N.far=T.far=Et,(D!==M.near||J!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),D=M.near,J=M.far),T.layers.mask=ht.layers.mask|2,N.layers.mask=ht.layers.mask|4,M.layers.mask=T.layers.mask|N.layers.mask;let _t=ht.parent,yt=M.cameras;et(M,_t);for(let It=0;It<yt.length;It++)et(yt[It],_t);yt.length===2?k(M,T,N):M.projectionMatrix.copy(T.projectionMatrix),tt(ht,M,_t)};function tt(ht,St,Et){Et===null?ht.matrix.copy(St.matrixWorld):(ht.matrix.copy(Et.matrixWorld),ht.matrix.invert(),ht.matrix.multiply(St.matrixWorld)),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.updateMatrixWorld(!0),ht.projectionMatrix.copy(St.projectionMatrix),ht.projectionMatrixInverse.copy(St.projectionMatrixInverse),ht.isPerspectiveCamera&&(ht.fov=bs*2*Math.atan(1/ht.projectionMatrix.elements[5]),ht.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(p===null&&h===null))return c},this.setFoveation=function(ht){c=ht,p!==null&&(p.fixedFoveation=ht),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=ht)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let ct=null;function at(ht,St){if(f=St.getViewerPose(l||o),m=St,f!==null){let Et=f.views;h!==null&&(t.setRenderTargetFramebuffer(b,h.framebuffer),t.setRenderTarget(b));let _t=!1;Et.length!==M.cameras.length&&(M.cameras.length=0,_t=!0);for(let It=0;It<Et.length;It++){let Tt=Et[It],Ut=null;if(h!==null)Ut=h.getViewport(Tt);else{let z=u.getViewSubImage(p,Tt);Ut=z.viewport,It===0&&(t.setRenderTargetTextures(b,z.colorTexture,p.ignoreDepthValues?void 0:z.depthStencilTexture),t.setRenderTarget(b))}let L=E[It];L===void 0&&(L=new Oe,L.layers.enable(It),L.viewport=new Ae,E[It]=L),L.matrix.fromArray(Tt.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray(Tt.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),It===0&&(M.matrix.copy(L.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),_t===!0&&M.cameras.push(L)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")){let It=u.getDepthInformation(Et[0]);It&&It.isValid&&It.texture&&_.init(t,It,s.renderState)}}for(let Et=0;Et<S.length;Et++){let _t=y[Et],yt=S[Et];_t!==null&&yt!==void 0&&yt.update(_t,St,l||o)}ct&&ct(ht,St),St.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:St}),m=null}let At=new Wl;At.setAnimationLoop(at),this.setAnimationLoop=function(ht){ct=ht},this.dispose=function(){}}},ci=new Ze,d0=new pe;function p0(i,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,Gl(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,b,S,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),u(g,d)):d.isMeshPhongMaterial?(r(g,d),f(g,d)):d.isMeshStandardMaterial?(r(g,d),p(g,d),d.isMeshPhysicalMaterial&&h(g,d,y)):d.isMeshMatcapMaterial?(r(g,d),m(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),_(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?c(g,d,b,S):d.isSpriteMaterial?l(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===Ve&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===Ve&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let b=t.get(d),S=b.envMap,y=b.envMapRotation;S&&(g.envMap.value=S,ci.copy(y),ci.x*=-1,ci.y*=-1,ci.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ci.y*=-1,ci.z*=-1),g.envMapRotation.value.setFromMatrix4(d0.makeRotationFromEuler(ci)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function c(g,d,b,S){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*b,g.scale.value=S*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function l(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function f(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function u(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function p(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function h(g,d,b){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ve&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function _(g,d){let b=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function m0(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,S){let y=S.program;n.uniformBlockBinding(b,y)}function l(b,S){let y=s[b.id];y===void 0&&(m(b),y=f(b),s[b.id]=y,b.addEventListener("dispose",g));let F=S.program;n.updateUBOMapping(b,F);let R=t.render.frame;r[b.id]!==R&&(p(b),r[b.id]=R)}function f(b){let S=u();b.__bindingPointIndex=S;let y=i.createBuffer(),F=b.__size,R=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,F,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,y),y}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(b){let S=s[b.id],y=b.uniforms,F=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let R=0,T=y.length;R<T;R++){let N=Array.isArray(y[R])?y[R]:[y[R]];for(let E=0,M=N.length;E<M;E++){let D=N[E];if(h(D,R,E,F)===!0){let J=D.__offset,G=Array.isArray(D.value)?D.value:[D.value],X=0;for(let q=0;q<G.length;q++){let U=G[q],H=_(U);typeof U=="number"||typeof U=="boolean"?(D.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,J+X,D.__data)):U.isMatrix3?(D.__data[0]=U.elements[0],D.__data[1]=U.elements[1],D.__data[2]=U.elements[2],D.__data[3]=0,D.__data[4]=U.elements[3],D.__data[5]=U.elements[4],D.__data[6]=U.elements[5],D.__data[7]=0,D.__data[8]=U.elements[6],D.__data[9]=U.elements[7],D.__data[10]=U.elements[8],D.__data[11]=0):(U.toArray(D.__data,X),X+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,J,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,S,y,F){let R=b.value,T=S+"_"+y;if(F[T]===void 0)return typeof R=="number"||typeof R=="boolean"?F[T]=R:F[T]=R.clone(),!0;{let N=F[T];if(typeof R=="number"||typeof R=="boolean"){if(N!==R)return F[T]=R,!0}else if(N.equals(R)===!1)return N.copy(R),!0}return!1}function m(b){let S=b.uniforms,y=0,F=16;for(let T=0,N=S.length;T<N;T++){let E=Array.isArray(S[T])?S[T]:[S[T]];for(let M=0,D=E.length;M<D;M++){let J=E[M],G=Array.isArray(J.value)?J.value:[J.value];for(let X=0,q=G.length;X<q;X++){let U=G[X],H=_(U),k=y%F,et=k%H.boundary,tt=k+et;y+=et,tt!==0&&F-tt<H.storage&&(y+=F-tt),J.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=y,y+=H.storage}}}let R=y%F;return R>0&&(y+=F-R),b.__size=y,b.__cache={},this}function _(b){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=48,S.storage=48):b.isMatrix4?(S.boundary=64,S.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),S}function g(b){let S=b.target;S.removeEventListener("dispose",g);let y=o.indexOf(S.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var Mr=class{constructor(t={}){let{canvas:e=vu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;let m=new Uint32Array(4),_=new Int32Array(4),g=null,d=null,b=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ke,this.toneMapping=Kn,this.toneMappingExposure=1;let y=this,F=!1,R=0,T=0,N=null,E=-1,M=null,D=new Ae,J=new Ae,G=null,X=new ee(0),q=0,U=e.width,H=e.height,k=1,et=null,tt=null,ct=new Ae(0,0,U,H),at=new Ae(0,0,U,H),At=!1,ht=new Es,St=!1,Et=!1,_t=new pe,yt=new pe,It=new K,Tt=new Ae,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},L=!1;function z(){return N===null?k:1}let C=n;function it(w,Z){return e.getContext(w,Z)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ka}`),e.addEventListener("webglcontextlost",bt,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",Ot,!1),C===null){let Z="webgl2";if(C=it(Z,w),C===null)throw it(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let V,A,I,O,B,x,v,P,W,ot,Y,Lt,ft,lt,Dt,xt,Pt,Gt,Kt,Wt,ae,ne,he,j;function Nt(){V=new Pp(C),V.init(),ne=new l0(C,V),A=new Ep(C,V,t,ne),I=new o0(C,V),A.reverseDepthBuffer&&p&&I.buffers.depth.setReversed(!0),O=new Up(C),B=new Ym,x=new c0(C,V,I,B,A,ne,O),v=new Ap(y),P=new Ip(y),W=new ku(C),he=new bp(C,W),ot=new Lp(C,W,O,he),Y=new Fp(C,ot,W,O),Kt=new Np(C,A,x),xt=new wp(B),Lt=new qm(y,v,P,V,A,he,xt),ft=new p0(y,B),lt=new Jm,Dt=new e0(V),Gt=new Sp(y,v,P,I,Y,h,c),Pt=new s0(y,Y,A),j=new m0(C,O,A,I),Wt=new Tp(C,V,O),ae=new Dp(C,V,O),O.programs=Lt.programs,y.capabilities=A,y.extensions=V,y.properties=B,y.renderLists=lt,y.shadowMap=Pt,y.state=I,y.info=O}Nt();let dt=new Ca(y,C);this.xr=dt,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let w=V.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=V.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(w){w!==void 0&&(k=w,this.setSize(U,H,!1))},this.getSize=function(w){return w.set(U,H)},this.setSize=function(w,Z,nt=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=w,H=Z,e.width=Math.floor(w*k),e.height=Math.floor(Z*k),nt===!0&&(e.style.width=w+"px",e.style.height=Z+"px"),this.setViewport(0,0,w,Z)},this.getDrawingBufferSize=function(w){return w.set(U*k,H*k).floor()},this.setDrawingBufferSize=function(w,Z,nt){U=w,H=Z,k=nt,e.width=Math.floor(w*nt),e.height=Math.floor(Z*nt),this.setViewport(0,0,w,Z)},this.getCurrentViewport=function(w){return w.copy(D)},this.getViewport=function(w){return w.copy(ct)},this.setViewport=function(w,Z,nt,rt){w.isVector4?ct.set(w.x,w.y,w.z,w.w):ct.set(w,Z,nt,rt),I.viewport(D.copy(ct).multiplyScalar(k).round())},this.getScissor=function(w){return w.copy(at)},this.setScissor=function(w,Z,nt,rt){w.isVector4?at.set(w.x,w.y,w.z,w.w):at.set(w,Z,nt,rt),I.scissor(J.copy(at).multiplyScalar(k).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(w){I.setScissorTest(At=w)},this.setOpaqueSort=function(w){et=w},this.setTransparentSort=function(w){tt=w},this.getClearColor=function(w){return w.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor.apply(Gt,arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha.apply(Gt,arguments)},this.clear=function(w=!0,Z=!0,nt=!0){let rt=0;if(w){let Q=!1;if(N!==null){let Ct=N.texture.format;Q=Ct===rc||Ct===sc||Ct===ic}if(Q){let Ct=N.texture.type,Vt=Ct===Nn||Ct===Fn||Ct===Ss||Ct===Ji||Ct===tc||Ct===ec,qt=Gt.getClearColor(),Yt=Gt.getClearAlpha(),ie=qt.r,re=qt.g,Zt=qt.b;Vt?(m[0]=ie,m[1]=re,m[2]=Zt,m[3]=Yt,C.clearBufferuiv(C.COLOR,0,m)):(_[0]=ie,_[1]=re,_[2]=Zt,_[3]=Yt,C.clearBufferiv(C.COLOR,0,_))}else rt|=C.COLOR_BUFFER_BIT}Z&&(rt|=C.DEPTH_BUFFER_BIT),nt&&(rt|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),lt.dispose(),Dt.dispose(),B.dispose(),v.dispose(),P.dispose(),Y.dispose(),he.dispose(),j.dispose(),Lt.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Mt),dt.removeEventListener("sessionend",Rt),ut.stop()};function bt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function zt(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;let w=O.autoReset,Z=Pt.enabled,nt=Pt.autoUpdate,rt=Pt.needsUpdate,Q=Pt.type;Nt(),O.autoReset=w,Pt.enabled=Z,Pt.autoUpdate=nt,Pt.needsUpdate=rt,Pt.type=Q}function Ot(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Qt(w){let Z=w.target;Z.removeEventListener("dispose",Qt),de(Z)}function de(w){we(w),B.remove(w)}function we(w){let Z=B.get(w).programs;Z!==void 0&&(Z.forEach(function(nt){Lt.releaseProgram(nt)}),w.isShaderMaterial&&Lt.releaseShaderCache(w))}this.renderBufferDirect=function(w,Z,nt,rt,Q,Ct){Z===null&&(Z=Ut);let Vt=Q.isMesh&&Q.matrixWorld.determinant()<0,qt=gt(w,Z,nt,rt,Q);I.setMaterial(rt,Vt);let Yt=nt.index,ie=1;if(rt.wireframe===!0){if(Yt=ot.getWireframeAttribute(nt),Yt===void 0)return;ie=2}let re=nt.drawRange,Zt=nt.attributes.position,fe=re.start*ie,ve=(re.start+re.count)*ie;Ct!==null&&(fe=Math.max(fe,Ct.start*ie),ve=Math.min(ve,(Ct.start+Ct.count)*ie)),Yt!==null?(fe=Math.max(fe,0),ve=Math.min(ve,Yt.count)):Zt!=null&&(fe=Math.max(fe,0),ve=Math.min(ve,Zt.count));let xe=ve-fe;if(xe<0||xe===1/0)return;he.setup(Q,rt,qt,nt,Yt);let qe,me=Wt;if(Yt!==null&&(qe=W.get(Yt),me=ae,me.setIndex(qe)),Q.isMesh)rt.wireframe===!0?(I.setLineWidth(rt.wireframeLinewidth*z()),me.setMode(C.LINES)):me.setMode(C.TRIANGLES);else if(Q.isLine){let $t=rt.linewidth;$t===void 0&&($t=1),I.setLineWidth($t*z()),Q.isLineSegments?me.setMode(C.LINES):Q.isLineLoop?me.setMode(C.LINE_LOOP):me.setMode(C.LINE_STRIP)}else Q.isPoints?me.setMode(C.POINTS):Q.isSprite&&me.setMode(C.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)me.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(V.get("WEBGL_multi_draw"))me.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let $t=Q._multiDrawStarts,bn=Q._multiDrawCounts,ge=Q._multiDrawCount,cn=Yt?W.get(Yt).bytesPerElement:1,Si=B.get(rt).currentProgram.getUniforms();for(let Ke=0;Ke<ge;Ke++)Si.setValue(C,"_gl_DrawID",Ke),me.render($t[Ke]/cn,bn[Ke])}else if(Q.isInstancedMesh)me.renderInstances(fe,xe,Q.count);else if(nt.isInstancedBufferGeometry){let $t=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,bn=Math.min(nt.instanceCount,$t);me.renderInstances(fe,xe,bn)}else me.render(fe,xe)};function le(w,Z,nt){w.transparent===!0&&w.side===In&&w.forceSinglePass===!1?(w.side=Ve,w.needsUpdate=!0,Jt(w,Z,nt),w.side=Qn,w.needsUpdate=!0,Jt(w,Z,nt),w.side=In):Jt(w,Z,nt)}this.compile=function(w,Z,nt=null){nt===null&&(nt=w),d=Dt.get(nt),d.init(Z),S.push(d),nt.traverseVisible(function(Q){Q.isLight&&Q.layers.test(Z.layers)&&(d.pushLight(Q),Q.castShadow&&d.pushShadow(Q))}),w!==nt&&w.traverseVisible(function(Q){Q.isLight&&Q.layers.test(Z.layers)&&(d.pushLight(Q),Q.castShadow&&d.pushShadow(Q))}),d.setupLights();let rt=new Set;return w.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Ct=Q.material;if(Ct)if(Array.isArray(Ct))for(let Vt=0;Vt<Ct.length;Vt++){let qt=Ct[Vt];le(qt,nt,Q),rt.add(qt)}else le(Ct,nt,Q),rt.add(Ct)}),S.pop(),d=null,rt},this.compileAsync=function(w,Z,nt=null){let rt=this.compile(w,Z,nt);return new Promise(Q=>{function Ct(){if(rt.forEach(function(Vt){B.get(Vt).currentProgram.isReady()&&rt.delete(Vt)}),rt.size===0){Q(w);return}setTimeout(Ct,10)}V.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let De=null;function mt(w){De&&De(w)}function Mt(){ut.stop()}function Rt(){ut.start()}let ut=new Wl;ut.setAnimationLoop(mt),typeof self<"u"&&ut.setContext(self),this.setAnimationLoop=function(w){De=w,dt.setAnimationLoop(w),w===null?ut.stop():ut.start()},dt.addEventListener("sessionstart",Mt),dt.addEventListener("sessionend",Rt),this.render=function(w,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(Z),Z=dt.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,Z,N),d=Dt.get(w,S.length),d.init(Z),S.push(d),yt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),ht.setFromProjectionMatrix(yt),Et=this.localClippingEnabled,St=xt.init(this.clippingPlanes,Et),g=lt.get(w,b.length),g.init(),b.push(g),dt.enabled===!0&&dt.isPresenting===!0){let Ct=y.xr.getDepthSensingMesh();Ct!==null&&st(Ct,Z,-1/0,y.sortObjects)}st(w,Z,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(et,tt),L=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,L&&Gt.addToRenderList(g,w),this.info.render.frame++,St===!0&&xt.beginShadows();let nt=d.state.shadowsArray;Pt.render(nt,w,Z),St===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();let rt=g.opaque,Q=g.transmissive;if(d.setupLights(),Z.isArrayCamera){let Ct=Z.cameras;if(Q.length>0)for(let Vt=0,qt=Ct.length;Vt<qt;Vt++){let Yt=Ct[Vt];Ft(rt,Q,w,Yt)}L&&Gt.render(w);for(let Vt=0,qt=Ct.length;Vt<qt;Vt++){let Yt=Ct[Vt];pt(g,w,Yt,Yt.viewport)}}else Q.length>0&&Ft(rt,Q,w,Z),L&&Gt.render(w),pt(g,w,Z);N!==null&&(x.updateMultisampleRenderTarget(N),x.updateRenderTargetMipmap(N)),w.isScene===!0&&w.onAfterRender(y,w,Z),he.resetDefaultState(),E=-1,M=null,S.pop(),S.length>0?(d=S[S.length-1],St===!0&&xt.setGlobalState(y.clippingPlanes,d.state.camera)):d=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function st(w,Z,nt,rt){if(w.visible===!1)return;if(w.layers.test(Z.layers)){if(w.isGroup)nt=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(Z);else if(w.isLight)d.pushLight(w),w.castShadow&&d.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||ht.intersectsSprite(w)){rt&&Tt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(yt);let Vt=Y.update(w),qt=w.material;qt.visible&&g.push(w,Vt,qt,nt,Tt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||ht.intersectsObject(w))){let Vt=Y.update(w),qt=w.material;if(rt&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Tt.copy(w.boundingSphere.center)):(Vt.boundingSphere===null&&Vt.computeBoundingSphere(),Tt.copy(Vt.boundingSphere.center)),Tt.applyMatrix4(w.matrixWorld).applyMatrix4(yt)),Array.isArray(qt)){let Yt=Vt.groups;for(let ie=0,re=Yt.length;ie<re;ie++){let Zt=Yt[ie],fe=qt[Zt.materialIndex];fe&&fe.visible&&g.push(w,Vt,fe,nt,Tt.z,Zt)}}else qt.visible&&g.push(w,Vt,qt,nt,Tt.z,null)}}let Ct=w.children;for(let Vt=0,qt=Ct.length;Vt<qt;Vt++)st(Ct[Vt],Z,nt,rt)}function pt(w,Z,nt,rt){let Q=w.opaque,Ct=w.transmissive,Vt=w.transparent;d.setupLightsView(nt),St===!0&&xt.setGlobalState(y.clippingPlanes,nt),rt&&I.viewport(D.copy(rt)),Q.length>0&&Ht(Q,Z,nt),Ct.length>0&&Ht(Ct,Z,nt),Vt.length>0&&Ht(Vt,Z,nt),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function Ft(w,Z,nt,rt){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[rt.id]===void 0&&(d.state.transmissionRenderTarget[rt.id]=new on(1,1,{generateMipmaps:!0,type:V.has("EXT_color_buffer_half_float")||V.has("EXT_color_buffer_float")?Is:Nn,minFilter:Pn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));let Ct=d.state.transmissionRenderTarget[rt.id],Vt=rt.viewport||D;Ct.setSize(Vt.z,Vt.w);let qt=y.getRenderTarget();y.setRenderTarget(Ct),y.getClearColor(X),q=y.getClearAlpha(),q<1&&y.setClearColor(16777215,.5),y.clear(),L&&Gt.render(nt);let Yt=y.toneMapping;y.toneMapping=Kn;let ie=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),d.setupLightsView(rt),St===!0&&xt.setGlobalState(y.clippingPlanes,rt),Ht(w,nt,rt),x.updateMultisampleRenderTarget(Ct),x.updateRenderTargetMipmap(Ct),V.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let Zt=0,fe=Z.length;Zt<fe;Zt++){let ve=Z[Zt],xe=ve.object,qe=ve.geometry,me=ve.material,$t=ve.group;if(me.side===In&&xe.layers.test(rt.layers)){let bn=me.side;me.side=Ve,me.needsUpdate=!0,vt(xe,nt,rt,qe,me,$t),me.side=bn,me.needsUpdate=!0,re=!0}}re===!0&&(x.updateMultisampleRenderTarget(Ct),x.updateRenderTargetMipmap(Ct))}y.setRenderTarget(qt),y.setClearColor(X,q),ie!==void 0&&(rt.viewport=ie),y.toneMapping=Yt}function Ht(w,Z,nt){let rt=Z.isScene===!0?Z.overrideMaterial:null;for(let Q=0,Ct=w.length;Q<Ct;Q++){let Vt=w[Q],qt=Vt.object,Yt=Vt.geometry,ie=rt===null?Vt.material:rt,re=Vt.group;qt.layers.test(nt.layers)&&vt(qt,Z,nt,Yt,ie,re)}}function vt(w,Z,nt,rt,Q,Ct){w.onBeforeRender(y,Z,nt,rt,Q,Ct),w.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Q.onBeforeRender(y,Z,nt,rt,w,Ct),Q.transparent===!0&&Q.side===In&&Q.forceSinglePass===!1?(Q.side=Ve,Q.needsUpdate=!0,y.renderBufferDirect(nt,Z,rt,Q,w,Ct),Q.side=Qn,Q.needsUpdate=!0,y.renderBufferDirect(nt,Z,rt,Q,w,Ct),Q.side=In):y.renderBufferDirect(nt,Z,rt,Q,w,Ct),w.onAfterRender(y,Z,nt,rt,Q,Ct)}function Jt(w,Z,nt){Z.isScene!==!0&&(Z=Ut);let rt=B.get(w),Q=d.state.lights,Ct=d.state.shadowsArray,Vt=Q.state.version,qt=Lt.getParameters(w,Q.state,Ct,Z,nt),Yt=Lt.getProgramCacheKey(qt),ie=rt.programs;rt.environment=w.isMeshStandardMaterial?Z.environment:null,rt.fog=Z.fog,rt.envMap=(w.isMeshStandardMaterial?P:v).get(w.envMap||rt.environment),rt.envMapRotation=rt.environment!==null&&w.envMap===null?Z.environmentRotation:w.envMapRotation,ie===void 0&&(w.addEventListener("dispose",Qt),ie=new Map,rt.programs=ie);let re=ie.get(Yt);if(re!==void 0){if(rt.currentProgram===re&&rt.lightsStateVersion===Vt)return $(w,qt),re}else qt.uniforms=Lt.getUniforms(w),w.onBeforeCompile(qt,y),re=Lt.acquireProgram(qt,Yt),ie.set(Yt,re),rt.uniforms=qt.uniforms;let Zt=rt.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Zt.clippingPlanes=xt.uniform),$(w,qt),rt.needsLights=te(w),rt.lightsStateVersion=Vt,rt.needsLights&&(Zt.ambientLightColor.value=Q.state.ambient,Zt.lightProbe.value=Q.state.probe,Zt.directionalLights.value=Q.state.directional,Zt.directionalLightShadows.value=Q.state.directionalShadow,Zt.spotLights.value=Q.state.spot,Zt.spotLightShadows.value=Q.state.spotShadow,Zt.rectAreaLights.value=Q.state.rectArea,Zt.ltc_1.value=Q.state.rectAreaLTC1,Zt.ltc_2.value=Q.state.rectAreaLTC2,Zt.pointLights.value=Q.state.point,Zt.pointLightShadows.value=Q.state.pointShadow,Zt.hemisphereLights.value=Q.state.hemi,Zt.directionalShadowMap.value=Q.state.directionalShadowMap,Zt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Zt.spotShadowMap.value=Q.state.spotShadowMap,Zt.spotLightMatrix.value=Q.state.spotLightMatrix,Zt.spotLightMap.value=Q.state.spotLightMap,Zt.pointShadowMap.value=Q.state.pointShadowMap,Zt.pointShadowMatrix.value=Q.state.pointShadowMatrix),rt.currentProgram=re,rt.uniformsList=null,re}function kt(w){if(w.uniformsList===null){let Z=w.currentProgram.getUniforms();w.uniformsList=Xi.seqWithValue(Z.seq,w.uniforms)}return w.uniformsList}function $(w,Z){let nt=B.get(w);nt.outputColorSpace=Z.outputColorSpace,nt.batching=Z.batching,nt.batchingColor=Z.batchingColor,nt.instancing=Z.instancing,nt.instancingColor=Z.instancingColor,nt.instancingMorph=Z.instancingMorph,nt.skinning=Z.skinning,nt.morphTargets=Z.morphTargets,nt.morphNormals=Z.morphNormals,nt.morphColors=Z.morphColors,nt.morphTargetsCount=Z.morphTargetsCount,nt.numClippingPlanes=Z.numClippingPlanes,nt.numIntersection=Z.numClipIntersection,nt.vertexAlphas=Z.vertexAlphas,nt.vertexTangents=Z.vertexTangents,nt.toneMapping=Z.toneMapping}function gt(w,Z,nt,rt,Q){Z.isScene!==!0&&(Z=Ut),x.resetTextureUnits();let Ct=Z.fog,Vt=rt.isMeshStandardMaterial?Z.environment:null,qt=N===null?y.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ss,Yt=(rt.isMeshStandardMaterial?P:v).get(rt.envMap||Vt),ie=rt.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,re=!!nt.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),Zt=!!nt.morphAttributes.position,fe=!!nt.morphAttributes.normal,ve=!!nt.morphAttributes.color,xe=Kn;rt.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(xe=y.toneMapping);let qe=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,me=qe!==void 0?qe.length:0,$t=B.get(rt),bn=d.state.lights;if(St===!0&&(Et===!0||w!==M)){let sn=w===M&&rt.id===E;xt.setState(rt,w,sn)}let ge=!1;rt.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==bn.state.version||$t.outputColorSpace!==qt||Q.isBatchedMesh&&$t.batching===!1||!Q.isBatchedMesh&&$t.batching===!0||Q.isBatchedMesh&&$t.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&$t.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&$t.instancing===!1||!Q.isInstancedMesh&&$t.instancing===!0||Q.isSkinnedMesh&&$t.skinning===!1||!Q.isSkinnedMesh&&$t.skinning===!0||Q.isInstancedMesh&&$t.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&$t.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&$t.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&$t.instancingMorph===!1&&Q.morphTexture!==null||$t.envMap!==Yt||rt.fog===!0&&$t.fog!==Ct||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==xt.numPlanes||$t.numIntersection!==xt.numIntersection)||$t.vertexAlphas!==ie||$t.vertexTangents!==re||$t.morphTargets!==Zt||$t.morphNormals!==fe||$t.morphColors!==ve||$t.toneMapping!==xe||$t.morphTargetsCount!==me)&&(ge=!0):(ge=!0,$t.__version=rt.version);let cn=$t.currentProgram;ge===!0&&(cn=Jt(rt,Z,Q));let Si=!1,Ke=!1,as=!1,ye=cn.getUniforms(),vn=$t.uniforms;if(I.useProgram(cn.program)&&(Si=!0,Ke=!0,as=!0),rt.id!==E&&(E=rt.id,Ke=!0),Si||M!==w){I.buffers.depth.getReversed()?(_t.copy(w.projectionMatrix),yu(_t),Mu(_t),ye.setValue(C,"projectionMatrix",_t)):ye.setValue(C,"projectionMatrix",w.projectionMatrix),ye.setValue(C,"viewMatrix",w.matrixWorldInverse);let kn=ye.map.cameraPosition;kn!==void 0&&kn.setValue(C,It.setFromMatrixPosition(w.matrixWorld)),A.logarithmicDepthBuffer&&ye.setValue(C,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&ye.setValue(C,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,Ke=!0,as=!0)}if(Q.isSkinnedMesh){ye.setOptional(C,Q,"bindMatrix"),ye.setOptional(C,Q,"bindMatrixInverse");let sn=Q.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),ye.setValue(C,"boneTexture",sn.boneTexture,x))}Q.isBatchedMesh&&(ye.setOptional(C,Q,"batchingTexture"),ye.setValue(C,"batchingTexture",Q._matricesTexture,x),ye.setOptional(C,Q,"batchingIdTexture"),ye.setValue(C,"batchingIdTexture",Q._indirectTexture,x),ye.setOptional(C,Q,"batchingColorTexture"),Q._colorsTexture!==null&&ye.setValue(C,"batchingColorTexture",Q._colorsTexture,x));let cs=nt.morphAttributes;if((cs.position!==void 0||cs.normal!==void 0||cs.color!==void 0)&&Kt.update(Q,nt,cn),(Ke||$t.receiveShadow!==Q.receiveShadow)&&($t.receiveShadow=Q.receiveShadow,ye.setValue(C,"receiveShadow",Q.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(vn.envMap.value=Yt,vn.flipEnvMap.value=Yt.isCubeTexture&&Yt.isRenderTargetTexture===!1?-1:1),rt.isMeshStandardMaterial&&rt.envMap===null&&Z.environment!==null&&(vn.envMapIntensity.value=Z.environmentIntensity),Ke&&(ye.setValue(C,"toneMappingExposure",y.toneMappingExposure),$t.needsLights&&Xt(vn,as),Ct&&rt.fog===!0&&ft.refreshFogUniforms(vn,Ct),ft.refreshMaterialUniforms(vn,rt,k,H,d.state.transmissionRenderTarget[w.id]),Xi.upload(C,kt($t),vn,x)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(Xi.upload(C,kt($t),vn,x),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&ye.setValue(C,"center",Q.center),ye.setValue(C,"modelViewMatrix",Q.modelViewMatrix),ye.setValue(C,"normalMatrix",Q.normalMatrix),ye.setValue(C,"modelMatrix",Q.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){let sn=rt.uniformsGroups;for(let kn=0,Vn=sn.length;kn<Vn;kn++){let dc=sn[kn];j.update(dc,cn),j.bind(dc,cn)}}return cn}function Xt(w,Z){w.ambientLightColor.needsUpdate=Z,w.lightProbe.needsUpdate=Z,w.directionalLights.needsUpdate=Z,w.directionalLightShadows.needsUpdate=Z,w.pointLights.needsUpdate=Z,w.pointLightShadows.needsUpdate=Z,w.spotLights.needsUpdate=Z,w.spotLightShadows.needsUpdate=Z,w.rectAreaLights.needsUpdate=Z,w.hemisphereLights.needsUpdate=Z}function te(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(w,Z,nt){B.get(w.texture).__webglTexture=Z,B.get(w.depthTexture).__webglTexture=nt;let rt=B.get(w);rt.__hasExternalTextures=!0,rt.__autoAllocateDepthBuffer=nt===void 0,rt.__autoAllocateDepthBuffer||V.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),rt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,Z){let nt=B.get(w);nt.__webglFramebuffer=Z,nt.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(w,Z=0,nt=0){N=w,R=Z,T=nt;let rt=!0,Q=null,Ct=!1,Vt=!1;if(w){let Yt=B.get(w);if(Yt.__useDefaultFramebuffer!==void 0)I.bindFramebuffer(C.FRAMEBUFFER,null),rt=!1;else if(Yt.__webglFramebuffer===void 0)x.setupRenderTarget(w);else if(Yt.__hasExternalTextures)x.rebindTextures(w,B.get(w.texture).__webglTexture,B.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Zt=w.depthTexture;if(Yt.__boundDepthTexture!==Zt){if(Zt!==null&&B.has(Zt)&&(w.width!==Zt.image.width||w.height!==Zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");x.setupDepthRenderbuffer(w)}}let ie=w.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(Vt=!0);let re=B.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(re[Z])?Q=re[Z][nt]:Q=re[Z],Ct=!0):w.samples>0&&x.useMultisampledRTT(w)===!1?Q=B.get(w).__webglMultisampledFramebuffer:Array.isArray(re)?Q=re[nt]:Q=re,D.copy(w.viewport),J.copy(w.scissor),G=w.scissorTest}else D.copy(ct).multiplyScalar(k).floor(),J.copy(at).multiplyScalar(k).floor(),G=At;if(I.bindFramebuffer(C.FRAMEBUFFER,Q)&&rt&&I.drawBuffers(w,Q),I.viewport(D),I.scissor(J),I.setScissorTest(G),Ct){let Yt=B.get(w.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Yt.__webglTexture,nt)}else if(Vt){let Yt=B.get(w.texture),ie=Z||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Yt.__webglTexture,nt||0,ie)}E=-1},this.readRenderTargetPixels=function(w,Z,nt,rt,Q,Ct,Vt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=B.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Vt!==void 0&&(qt=qt[Vt]),qt){I.bindFramebuffer(C.FRAMEBUFFER,qt);try{let Yt=w.texture,ie=Yt.format,re=Yt.type;if(!A.textureFormatReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!A.textureTypeReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=w.width-rt&&nt>=0&&nt<=w.height-Q&&C.readPixels(Z,nt,rt,Q,ne.convert(ie),ne.convert(re),Ct)}finally{let Yt=N!==null?B.get(N).__webglFramebuffer:null;I.bindFramebuffer(C.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(w,Z,nt,rt,Q,Ct,Vt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=B.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Vt!==void 0&&(qt=qt[Vt]),qt){let Yt=w.texture,ie=Yt.format,re=Yt.type;if(!A.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!A.textureTypeReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=w.width-rt&&nt>=0&&nt<=w.height-Q){I.bindFramebuffer(C.FRAMEBUFFER,qt);let Zt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Zt),C.bufferData(C.PIXEL_PACK_BUFFER,Ct.byteLength,C.STREAM_READ),C.readPixels(Z,nt,rt,Q,ne.convert(ie),ne.convert(re),0);let fe=N!==null?B.get(N).__webglFramebuffer:null;I.bindFramebuffer(C.FRAMEBUFFER,fe);let ve=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await xu(C,ve,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Zt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Ct),C.deleteBuffer(Zt),C.deleteSync(ve),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,Z=null,nt=0){w.isTexture!==!0&&(ms("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,w=arguments[1]);let rt=Math.pow(2,-nt),Q=Math.floor(w.image.width*rt),Ct=Math.floor(w.image.height*rt),Vt=Z!==null?Z.x:0,qt=Z!==null?Z.y:0;x.setTexture2D(w,0),C.copyTexSubImage2D(C.TEXTURE_2D,nt,0,0,Vt,qt,Q,Ct),I.unbindTexture()},this.copyTextureToTexture=function(w,Z,nt=null,rt=null,Q=0){w.isTexture!==!0&&(ms("WebGLRenderer: copyTextureToTexture function signature has changed."),rt=arguments[0]||null,w=arguments[1],Z=arguments[2],Q=arguments[3]||0,nt=null);let Ct,Vt,qt,Yt,ie,re,Zt,fe,ve,xe=w.isCompressedTexture?w.mipmaps[Q]:w.image;nt!==null?(Ct=nt.max.x-nt.min.x,Vt=nt.max.y-nt.min.y,qt=nt.isBox3?nt.max.z-nt.min.z:1,Yt=nt.min.x,ie=nt.min.y,re=nt.isBox3?nt.min.z:0):(Ct=xe.width,Vt=xe.height,qt=xe.depth||1,Yt=0,ie=0,re=0),rt!==null?(Zt=rt.x,fe=rt.y,ve=rt.z):(Zt=0,fe=0,ve=0);let qe=ne.convert(Z.format),me=ne.convert(Z.type),$t;Z.isData3DTexture?(x.setTexture3D(Z,0),$t=C.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(x.setTexture2DArray(Z,0),$t=C.TEXTURE_2D_ARRAY):(x.setTexture2D(Z,0),$t=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,Z.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,Z.unpackAlignment);let bn=C.getParameter(C.UNPACK_ROW_LENGTH),ge=C.getParameter(C.UNPACK_IMAGE_HEIGHT),cn=C.getParameter(C.UNPACK_SKIP_PIXELS),Si=C.getParameter(C.UNPACK_SKIP_ROWS),Ke=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,xe.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,xe.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Yt),C.pixelStorei(C.UNPACK_SKIP_ROWS,ie),C.pixelStorei(C.UNPACK_SKIP_IMAGES,re);let as=w.isDataArrayTexture||w.isData3DTexture,ye=Z.isDataArrayTexture||Z.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let vn=B.get(w),cs=B.get(Z),sn=B.get(vn.__renderTarget),kn=B.get(cs.__renderTarget);I.bindFramebuffer(C.READ_FRAMEBUFFER,sn.__webglFramebuffer),I.bindFramebuffer(C.DRAW_FRAMEBUFFER,kn.__webglFramebuffer);for(let Vn=0;Vn<qt;Vn++)as&&C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,B.get(w).__webglTexture,Q,re+Vn),w.isDepthTexture?(ye&&C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,B.get(Z).__webglTexture,Q,ve+Vn),C.blitFramebuffer(Yt,ie,Ct,Vt,Zt,fe,Ct,Vt,C.DEPTH_BUFFER_BIT,C.NEAREST)):ye?C.copyTexSubImage3D($t,Q,Zt,fe,ve+Vn,Yt,ie,Ct,Vt):C.copyTexSubImage2D($t,Q,Zt,fe,ve+Vn,Yt,ie,Ct,Vt);I.bindFramebuffer(C.READ_FRAMEBUFFER,null),I.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else ye?w.isDataTexture||w.isData3DTexture?C.texSubImage3D($t,Q,Zt,fe,ve,Ct,Vt,qt,qe,me,xe.data):Z.isCompressedArrayTexture?C.compressedTexSubImage3D($t,Q,Zt,fe,ve,Ct,Vt,qt,qe,xe.data):C.texSubImage3D($t,Q,Zt,fe,ve,Ct,Vt,qt,qe,me,xe):w.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,Q,Zt,fe,Ct,Vt,qe,me,xe.data):w.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,Q,Zt,fe,xe.width,xe.height,qe,xe.data):C.texSubImage2D(C.TEXTURE_2D,Q,Zt,fe,Ct,Vt,qe,me,xe);C.pixelStorei(C.UNPACK_ROW_LENGTH,bn),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ge),C.pixelStorei(C.UNPACK_SKIP_PIXELS,cn),C.pixelStorei(C.UNPACK_SKIP_ROWS,Si),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ke),Q===0&&Z.generateMipmaps&&C.generateMipmap($t),I.unbindTexture()},this.copyTextureToTexture3D=function(w,Z,nt=null,rt=null,Q=0){return w.isTexture!==!0&&(ms("WebGLRenderer: copyTextureToTexture3D function signature has changed."),nt=arguments[0]||null,rt=arguments[1]||null,w=arguments[2],Z=arguments[3],Q=arguments[4]||0),ms('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,Z,nt,rt,Q)},this.initRenderTarget=function(w){B.get(w).__webglFramebuffer===void 0&&x.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?x.setTextureCube(w,0):w.isData3DTexture?x.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?x.setTexture2DArray(w,0):x.setTexture2D(w,0),I.unbindTexture()},this.resetState=function(){R=0,T=0,N=null,I.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}},Sr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ee(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ts=class extends We{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ze,this.environmentIntensity=1,this.environmentRotation=new Ze,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var es=class extends Ye{constructor(t=null,e=1,n=1,s,r,o,a,c,l=en,f=en,u,p){super(null,o,a,c,l,f,s,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var br=class extends nn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Bi=new pe,gl=new pe,tr=[],_l=new On,g0=new pe,ds=new be,ps=new pi,Tr=class extends be{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new br(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,g0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new On),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bi),_l.copy(t.boundingBox).applyMatrix4(Bi),this.boundingBox.union(_l)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bi),ps.copy(t.boundingSphere).applyMatrix4(Bi),this.boundingSphere.union(ps)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ds.geometry=this.geometry,ds.material=this.material,ds.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ps.copy(this.boundingSphere),ps.applyMatrix4(n),t.ray.intersectsSphere(ps)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Bi),gl.multiplyMatrices(n,Bi),ds.matrixWorld=gl,ds.raycast(t,tr);for(let o=0,a=tr.length;o<a;o++){let c=tr[o];c.instanceId=r,c.object=this,e.push(c)}tr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new br(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new es(new Float32Array(s*this.count),s,this.count,nc,yn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Er=class extends Ye{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},an=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let f=n[s],p=n[s+1]-f,h=(o-f)/p;return(s+h)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new wt:new K);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new K,s=[],r=[],o=[],a=new K,c=new pe;for(let h=0;h<=t;h++){let m=h/t;s[h]=this.getTangentAt(m,new K)}r[0]=new K,o[0]=new K;let l=Number.MAX_VALUE,f=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);f<=l&&(l=f,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Ne(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(c.makeRotationAxis(a,m))}o[h].crossVectors(s[h],r[h])}if(e===!0){let h=Math.acos(Ne(r[0].dot(r[t]),-1,1));h/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(h=-h);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],h*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ws=class extends an{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new wt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=c-this.aX,h=l-this.aY;c=p*f-h*u+this.aX,l=p*u+h*f+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ra=class extends ws{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function cc(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,f,u){let p=(o-r)/l-(a-r)/(l+f)+(a-o)/f,h=(a-o)/f-(c-o)/(f+u)+(c-a)/u;p*=f,h*=f,s(o,a,p,h)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var er=new K,To=new cc,Eo=new cc,wo=new cc,Ia=class extends an{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new K){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,f;this.closed||a>0?l=s[(a-1)%r]:(er.subVectors(s[0],s[1]).add(s[0]),l=er);let u=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(er.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=er),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),h),_=Math.pow(u.distanceToSquared(p),h),g=Math.pow(p.distanceToSquared(f),h);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),To.initNonuniformCatmullRom(l.x,u.x,p.x,f.x,m,_,g),Eo.initNonuniformCatmullRom(l.y,u.y,p.y,f.y,m,_,g),wo.initNonuniformCatmullRom(l.z,u.z,p.z,f.z,m,_,g)}else this.curveType==="catmullrom"&&(To.initCatmullRom(l.x,u.x,p.x,f.x,this.tension),Eo.initCatmullRom(l.y,u.y,p.y,f.y,this.tension),wo.initCatmullRom(l.z,u.z,p.z,f.z,this.tension));return n.set(To.calc(c),Eo.calc(c),wo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new K().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function vl(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function _0(i,t){let e=1-i;return e*e*t}function v0(i,t){return 2*(1-i)*i*t}function x0(i,t){return i*i*t}function ys(i,t,e,n){return _0(i,t)+v0(i,e)+x0(i,n)}function y0(i,t){let e=1-i;return e*e*e*t}function M0(i,t){let e=1-i;return 3*e*e*i*t}function S0(i,t){return 3*(1-i)*i*i*t}function b0(i,t){return i*i*i*t}function Ms(i,t,e,n,s){return y0(i,t)+M0(i,e)+S0(i,n)+b0(i,s)}var wr=class extends an{constructor(t=new wt,e=new wt,n=new wt,s=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new wt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ms(t,s.x,r.x,o.x,a.x),Ms(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Pa=class extends an{constructor(t=new K,e=new K,n=new K,s=new K){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new K){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ms(t,s.x,r.x,o.x,a.x),Ms(t,s.y,r.y,o.y,a.y),Ms(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ar=class extends an{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},La=class extends an{constructor(t=new K,e=new K){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new K){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new K){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cr=class extends an{constructor(t=new wt,e=new wt,n=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new wt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ys(t,s.x,r.x,o.x),ys(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Da=class extends an{constructor(t=new K,e=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new K){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ys(t,s.x,r.x,o.x),ys(t,s.y,r.y,o.y),ys(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rr=class extends an{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],f=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(vl(a,c.x,l.x,f.x,u.x),vl(a,c.y,l.y,f.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new wt().fromArray(s))}return this}},Ua=Object.freeze({__proto__:null,ArcCurve:Ra,CatmullRomCurve3:Ia,CubicBezierCurve:wr,CubicBezierCurve3:Pa,EllipseCurve:ws,LineCurve:Ar,LineCurve3:La,QuadraticBezierCurve:Cr,QuadraticBezierCurve3:Da,SplineCurve:Rr}),Na=class extends an{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ua[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let f=c[l];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ua[s.type]().fromJSON(s))}return this}},Ir=class extends Na{constructor(t){super(),this.type="Path",this.currentPoint=new wt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ar(this.currentPoint.clone(),new wt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Cr(this.currentPoint.clone(),new wt(t,e),new wt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new wr(this.currentPoint.clone(),new wt(t,e),new wt(n,s),new wt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Rr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+l,e+f,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new ws(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Sn=class i extends Ee{constructor(t=[new wt(0,-.5),new wt(.5,0),new wt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ne(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],f=1/e,u=new K,p=new wt,h=new K,m=new K,_=new K,g=0,d=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:g=t[b+1].x-t[b].x,d=t[b+1].y-t[b].y,h.x=d*1,h.y=-g,h.z=d*0,_.copy(h),h.normalize(),c.push(h.x,h.y,h.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:g=t[b+1].x-t[b].x,d=t[b+1].y-t[b].y,h.x=d*1,h.y=-g,h.z=d*0,m.copy(h),h.x+=_.x,h.y+=_.y,h.z+=_.z,h.normalize(),c.push(h.x,h.y,h.z),_.copy(m)}for(let b=0;b<=e;b++){let S=n+b*f*s,y=Math.sin(S),F=Math.cos(S);for(let R=0;R<=t.length-1;R++){u.x=t[R].x*y,u.y=t[R].y,u.z=t[R].x*F,o.push(u.x,u.y,u.z),p.x=b/e,p.y=R/(t.length-1),a.push(p.x,p.y);let T=c[3*R+0]*y,N=c[3*R+1],E=c[3*R+0]*F;l.push(T,N,E)}}for(let b=0;b<e;b++)for(let S=0;S<t.length-1;S++){let y=S+b*t.length,F=y,R=y+t.length,T=y+t.length+1,N=y+1;r.push(F,R,N),r.push(T,N,R)}this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("uv",new se(a,2)),this.setAttribute("normal",new se(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ns=class i extends Ee{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new K,f=new wt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){let h=n+u/e*s;l.x=t*Math.cos(h),l.y=t*Math.sin(h),o.push(l.x,l.y,l.z),a.push(0,0,1),f.x=(o[p]/t+1)/2,f.y=(o[p+1]/t+1)/2,c.push(f.x,f.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(a,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Fe=class i extends Ee{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let f=[],u=[],p=[],h=[],m=0,_=[],g=n/2,d=0;b(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(f),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(p,3)),this.setAttribute("uv",new se(h,2));function b(){let y=new K,F=new K,R=0,T=(e-t)/n;for(let N=0;N<=r;N++){let E=[],M=N/r,D=M*(e-t)+t;for(let J=0;J<=s;J++){let G=J/s,X=G*c+a,q=Math.sin(X),U=Math.cos(X);F.x=D*q,F.y=-M*n+g,F.z=D*U,u.push(F.x,F.y,F.z),y.set(q,T,U).normalize(),p.push(y.x,y.y,y.z),h.push(G,1-M),E.push(m++)}_.push(E)}for(let N=0;N<s;N++)for(let E=0;E<r;E++){let M=_[E][N],D=_[E+1][N],J=_[E+1][N+1],G=_[E][N+1];(t>0||E!==0)&&(f.push(M,D,G),R+=3),(e>0||E!==r-1)&&(f.push(D,J,G),R+=3)}l.addGroup(d,R,0),d+=R}function S(y){let F=m,R=new wt,T=new K,N=0,E=y===!0?t:e,M=y===!0?1:-1;for(let J=1;J<=s;J++)u.push(0,g*M,0),p.push(0,M,0),h.push(.5,.5),m++;let D=m;for(let J=0;J<=s;J++){let X=J/s*c+a,q=Math.cos(X),U=Math.sin(X);T.x=E*U,T.y=g*M,T.z=E*q,u.push(T.x,T.y,T.z),p.push(0,M,0),R.x=q*.5+.5,R.y=U*.5*M+.5,h.push(R.x,R.y),m++}for(let J=0;J<s;J++){let G=F+J,X=D+J;y===!0?f.push(X,X+1,G):f.push(X+1,X,G),N+=3}l.addGroup(d,N,y===!0?1:2),d+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Pr=class i extends Fe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var $e=class extends Ir{constructor(t){super(t),this.uuid=yi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ir().fromJSON(s))}return this}},T0={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Jl(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,f,u,p,h;if(n&&(r=R0(i,t,r,e)),i.length>80*e){a=l=i[0],c=f=i[1];for(let m=e;m<s;m+=e)u=i[m],p=i[m+1],u<a&&(a=u),p<c&&(c=p),u>l&&(l=u),p>f&&(f=p);h=Math.max(l-a,f-c),h=h!==0?32767/h:0}return As(r,o,e,a,c,h,0),o}};function Jl(i,t,e,n,s){let r,o;if(s===k0(i,t,e,n)>0)for(r=t;r<e;r+=n)o=xl(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=xl(r,i[r],i[r+1],o);return o&&Gr(o,o.next)&&(Rs(o),o=o.next),o}function _i(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Gr(e,e.next)||Te(e.prev,e,e.next)===0)){if(Rs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function As(i,t,e,n,s,r,o){if(!i)return;!o&&r&&U0(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?w0(i,n,s,r):E0(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Rs(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=A0(_i(i),t,e),As(i,t,e,n,s,r,2)):o===2&&C0(i,t,e,n,s,r):As(_i(i),t,e,n,s,r,1);break}}}function E0(i){let t=i.prev,e=i,n=i.next;if(Te(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,f=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,p=s>r?s>o?s:o:r>o?r:o,h=a>c?a>l?a:l:c>l?c:l,m=n.next;for(;m!==t;){if(m.x>=f&&m.x<=p&&m.y>=u&&m.y<=h&&Vi(s,a,r,c,o,l,m.x,m.y)&&Te(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function w0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Te(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,f=s.y,u=r.y,p=o.y,h=a<c?a<l?a:l:c<l?c:l,m=f<u?f<p?f:p:u<p?u:p,_=a>c?a>l?a:l:c>l?c:l,g=f>u?f>p?f:p:u>p?u:p,d=Fa(h,m,t,e,n),b=Fa(_,g,t,e,n),S=i.prevZ,y=i.nextZ;for(;S&&S.z>=d&&y&&y.z<=b;){if(S.x>=h&&S.x<=_&&S.y>=m&&S.y<=g&&S!==s&&S!==o&&Vi(a,f,c,u,l,p,S.x,S.y)&&Te(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=h&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Vi(a,f,c,u,l,p,y.x,y.y)&&Te(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=d;){if(S.x>=h&&S.x<=_&&S.y>=m&&S.y<=g&&S!==s&&S!==o&&Vi(a,f,c,u,l,p,S.x,S.y)&&Te(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=b;){if(y.x>=h&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Vi(a,f,c,u,l,p,y.x,y.y)&&Te(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function A0(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Gr(s,r)&&$l(s,n,n.next,r)&&Cs(s,r)&&Cs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Rs(n),Rs(n.next),n=i=r),n=n.next}while(n!==i);return _i(n)}function C0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&O0(o,a)){let c=Kl(o,a);o=_i(o,o.next),c=_i(c,c.next),As(o,t,e,n,s,r,0),As(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function R0(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Jl(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(F0(l));for(s.sort(I0),r=0;r<s.length;r++)e=P0(s[r],e);return e}function I0(i,t){return i.x-t.x}function P0(i,t){let e=L0(i,t);if(!e)return t;let n=Kl(e,i);return _i(n,n.next),_i(e,e.next)}function L0(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let p=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=r&&p>n&&(n=p,s=e.x<e.next.x?e:e.next,p===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,f=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Vi(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Cs(e,i)&&(u<f||u===f&&(e.x>s.x||e.x===s.x&&D0(s,e)))&&(s=e,f=u)),e=e.next;while(e!==a);return s}function D0(i,t){return Te(i.prev,i,t.prev)<0&&Te(t.next,i,i.next)<0}function U0(i,t,e,n){let s=i;do s.z===0&&(s.z=Fa(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,N0(s)}function N0(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function Fa(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function F0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Vi(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function O0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!B0(i,t)&&(Cs(i,t)&&Cs(t,i)&&z0(i,t)&&(Te(i.prev,i,t.prev)||Te(i,t.prev,t))||Gr(i,t)&&Te(i.prev,i,i.next)>0&&Te(t.prev,t,t.next)>0)}function Te(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Gr(i,t){return i.x===t.x&&i.y===t.y}function $l(i,t,e,n){let s=ir(Te(i,t,e)),r=ir(Te(i,t,n)),o=ir(Te(e,n,i)),a=ir(Te(e,n,t));return!!(s!==r&&o!==a||s===0&&nr(i,e,t)||r===0&&nr(i,n,t)||o===0&&nr(e,i,n)||a===0&&nr(e,t,n))}function nr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ir(i){return i>0?1:i<0?-1:0}function B0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&$l(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Cs(i,t){return Te(i.prev,i,i.next)<0?Te(i,t,i.next)>=0&&Te(i,i.prev,t)>=0:Te(i,t,i.prev)<0||Te(i,i.next,t)<0}function z0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Kl(i,t){let e=new Oa(i.i,i.x,i.y),n=new Oa(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function xl(i,t,e,n){let s=new Oa(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Rs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Oa(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function k0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var jn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];yl(t),Ml(n,t);let o=t.length;e.forEach(yl);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Ml(n,e[c]);let a=T0.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function yl(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ml(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var pn=class i extends Ee{constructor(t=new $e([new wt(.5,.5),new wt(-.5,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new se(s,3)),this.setAttribute("uv",new se(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,h=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:h-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:V0,S,y=!1,F,R,T,N;d&&(S=d.getSpacedPoints(f),y=!0,p=!1,F=d.computeFrenetFrames(f,!1),R=new K,T=new K,N=new K),p||(g=0,h=0,m=0,_=0);let E=a.extractPoints(l),M=E.shape,D=E.holes;if(!jn.isClockWise(M)){M=M.reverse();for(let L=0,z=D.length;L<z;L++){let C=D[L];jn.isClockWise(C)&&(D[L]=C.reverse())}}let G=jn.triangulateShape(M,D),X=M;for(let L=0,z=D.length;L<z;L++){let C=D[L];M=M.concat(C)}function q(L,z,C){return z||console.error("THREE.ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(z,C)}let U=M.length,H=G.length;function k(L,z,C){let it,V,A,I=L.x-z.x,O=L.y-z.y,B=C.x-L.x,x=C.y-L.y,v=I*I+O*O,P=I*x-O*B;if(Math.abs(P)>Number.EPSILON){let W=Math.sqrt(v),ot=Math.sqrt(B*B+x*x),Y=z.x-O/W,Lt=z.y+I/W,ft=C.x-x/ot,lt=C.y+B/ot,Dt=((ft-Y)*x-(lt-Lt)*B)/(I*x-O*B);it=Y+I*Dt-L.x,V=Lt+O*Dt-L.y;let xt=it*it+V*V;if(xt<=2)return new wt(it,V);A=Math.sqrt(xt/2)}else{let W=!1;I>Number.EPSILON?B>Number.EPSILON&&(W=!0):I<-Number.EPSILON?B<-Number.EPSILON&&(W=!0):Math.sign(O)===Math.sign(x)&&(W=!0),W?(it=-O,V=I,A=Math.sqrt(v)):(it=I,V=O,A=Math.sqrt(v/2))}return new wt(it/A,V/A)}let et=[];for(let L=0,z=X.length,C=z-1,it=L+1;L<z;L++,C++,it++)C===z&&(C=0),it===z&&(it=0),et[L]=k(X[L],X[C],X[it]);let tt=[],ct,at=et.concat();for(let L=0,z=D.length;L<z;L++){let C=D[L];ct=[];for(let it=0,V=C.length,A=V-1,I=it+1;it<V;it++,A++,I++)A===V&&(A=0),I===V&&(I=0),ct[it]=k(C[it],C[A],C[I]);tt.push(ct),at=at.concat(ct)}for(let L=0;L<g;L++){let z=L/g,C=h*Math.cos(z*Math.PI/2),it=m*Math.sin(z*Math.PI/2)+_;for(let V=0,A=X.length;V<A;V++){let I=q(X[V],et[V],it);_t(I.x,I.y,-C)}for(let V=0,A=D.length;V<A;V++){let I=D[V];ct=tt[V];for(let O=0,B=I.length;O<B;O++){let x=q(I[O],ct[O],it);_t(x.x,x.y,-C)}}}let At=m+_;for(let L=0;L<U;L++){let z=p?q(M[L],at[L],At):M[L];y?(T.copy(F.normals[0]).multiplyScalar(z.x),R.copy(F.binormals[0]).multiplyScalar(z.y),N.copy(S[0]).add(T).add(R),_t(N.x,N.y,N.z)):_t(z.x,z.y,0)}for(let L=1;L<=f;L++)for(let z=0;z<U;z++){let C=p?q(M[z],at[z],At):M[z];y?(T.copy(F.normals[L]).multiplyScalar(C.x),R.copy(F.binormals[L]).multiplyScalar(C.y),N.copy(S[L]).add(T).add(R),_t(N.x,N.y,N.z)):_t(C.x,C.y,u/f*L)}for(let L=g-1;L>=0;L--){let z=L/g,C=h*Math.cos(z*Math.PI/2),it=m*Math.sin(z*Math.PI/2)+_;for(let V=0,A=X.length;V<A;V++){let I=q(X[V],et[V],it);_t(I.x,I.y,u+C)}for(let V=0,A=D.length;V<A;V++){let I=D[V];ct=tt[V];for(let O=0,B=I.length;O<B;O++){let x=q(I[O],ct[O],it);y?_t(x.x,x.y+S[f-1].y,S[f-1].x+C):_t(x.x,x.y,u+C)}}}ht(),St();function ht(){let L=s.length/3;if(p){let z=0,C=U*z;for(let it=0;it<H;it++){let V=G[it];yt(V[2]+C,V[1]+C,V[0]+C)}z=f+g*2,C=U*z;for(let it=0;it<H;it++){let V=G[it];yt(V[0]+C,V[1]+C,V[2]+C)}}else{for(let z=0;z<H;z++){let C=G[z];yt(C[2],C[1],C[0])}for(let z=0;z<H;z++){let C=G[z];yt(C[0]+U*f,C[1]+U*f,C[2]+U*f)}}n.addGroup(L,s.length/3-L,0)}function St(){let L=s.length/3,z=0;Et(X,z),z+=X.length;for(let C=0,it=D.length;C<it;C++){let V=D[C];Et(V,z),z+=V.length}n.addGroup(L,s.length/3-L,1)}function Et(L,z){let C=L.length;for(;--C>=0;){let it=C,V=C-1;V<0&&(V=L.length-1);for(let A=0,I=f+g*2;A<I;A++){let O=U*A,B=U*(A+1),x=z+it+O,v=z+V+O,P=z+V+B,W=z+it+B;It(x,v,P,W)}}}function _t(L,z,C){c.push(L),c.push(z),c.push(C)}function yt(L,z,C){Tt(L),Tt(z),Tt(C);let it=s.length/3,V=b.generateTopUV(n,s,it-3,it-2,it-1);Ut(V[0]),Ut(V[1]),Ut(V[2])}function It(L,z,C,it){Tt(L),Tt(z),Tt(it),Tt(z),Tt(C),Tt(it);let V=s.length/3,A=b.generateSideWallUV(n,s,V-6,V-3,V-2,V-1);Ut(A[0]),Ut(A[1]),Ut(A[3]),Ut(A[1]),Ut(A[2]),Ut(A[3])}function Tt(L){s.push(c[L*3+0]),s.push(c[L*3+1]),s.push(c[L*3+2])}function Ut(L){r.push(L.x),r.push(L.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return H0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ua[s.type]().fromJSON(s)),new i(n,t.options)}},V0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],f=t[s*3+1];return[new wt(r,o),new wt(a,c),new wt(l,f)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],f=t[n*3+1],u=t[n*3+2],p=t[s*3],h=t[s*3+1],m=t[s*3+2],_=t[r*3],g=t[r*3+1],d=t[r*3+2];return Math.abs(a-f)<Math.abs(o-l)?[new wt(o,1-c),new wt(l,1-u),new wt(p,1-m),new wt(_,1-d)]:[new wt(a,1-c),new wt(f,1-u),new wt(h,1-m),new wt(g,1-d)]}};function H0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Lr=class i extends Ee{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],f=[],u=t,p=(e-t)/s,h=new K,m=new wt;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){let d=r+g/n*o;h.x=u*Math.cos(d),h.y=u*Math.sin(d),c.push(h.x,h.y,h.z),l.push(0,0,1),m.x=(h.x/e+1)/2,m.y=(h.y/e+1)/2,f.push(m.x,m.y)}u+=p}for(let _=0;_<s;_++){let g=_*(n+1);for(let d=0;d<n;d++){let b=d+g,S=b,y=b+n+1,F=b+n+2,R=b+1;a.push(S,y,R),a.push(y,F,R)}}this.setIndex(a),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Dr=class i extends Ee{constructor(t=new $e([new wt(0,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let f=0;f<t.length;f++)l(t[f]),this.addGroup(a,c,f),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new se(s,3)),this.setAttribute("normal",new se(r,3)),this.setAttribute("uv",new se(o,2));function l(f){let u=s.length/3,p=f.extractPoints(e),h=p.shape,m=p.holes;jn.isClockWise(h)===!1&&(h=h.reverse());for(let g=0,d=m.length;g<d;g++){let b=m[g];jn.isClockWise(b)===!0&&(m[g]=b.reverse())}let _=jn.triangulateShape(h,m);for(let g=0,d=m.length;g<d;g++){let b=m[g];h=h.concat(b)}for(let g=0,d=h.length;g<d;g++){let b=h[g];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let g=0,d=_.length;g<d;g++){let b=_[g],S=b[0]+u,y=b[1]+u,F=b[2]+u;n.push(S,y,F),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return G0(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function G0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ei=class i extends Ee{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,f=[],u=new K,p=new K,h=[],m=[],_=[],g=[];for(let d=0;d<=n;d++){let b=[],S=d/n,y=0;d===0&&o===0?y=.5/e:d===n&&c===Math.PI&&(y=-.5/e);for(let F=0;F<=e;F++){let R=F/e;u.x=-t*Math.cos(s+R*r)*Math.sin(o+S*a),u.y=t*Math.cos(o+S*a),u.z=t*Math.sin(s+R*r)*Math.sin(o+S*a),m.push(u.x,u.y,u.z),p.copy(u).normalize(),_.push(p.x,p.y,p.z),g.push(R+y,1-S),b.push(l++)}f.push(b)}for(let d=0;d<n;d++)for(let b=0;b<e;b++){let S=f[d][b+1],y=f[d][b],F=f[d+1][b],R=f[d+1][b+1];(d!==0||o>0)&&h.push(S,y,R),(d!==n-1||c<Math.PI)&&h.push(y,F,R)}this.setIndex(h),this.setAttribute("position",new se(m,3)),this.setAttribute("normal",new se(_,3)),this.setAttribute("uv",new se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ce=class i extends Ee{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],f=new K,u=new K,p=new K;for(let h=0;h<=n;h++)for(let m=0;m<=s;m++){let _=m/s*r,g=h/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),p.subVectors(u,f).normalize(),c.push(p.x,p.y,p.z),l.push(m/s),l.push(h/n)}for(let h=1;h<=n;h++)for(let m=1;m<=s;m++){let _=(s+1)*h+m-1,g=(s+1)*(h-1)+m-1,d=(s+1)*(h-1)+m,b=(s+1)*h+m;o.push(_,g,b),o.push(g,d,b)}this.setIndex(o),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ur=class extends mi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zl,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function sr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function W0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var is=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ba=class extends is{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xc,endingEnd:xc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case yc:r=t,a=2*e-n;break;case Mc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case yc:o=t,c=2*n-e;break;case Mc:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,f=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,h=this._weightNext,m=(n-e)/(s-e),_=m*m,g=_*m,d=-p*g+2*p*_-p*m,b=(1+p)*g+(-1.5-2*p)*_+(-.5+p)*m+1,S=(-1-h)*g+(1.5+h)*_+.5*m,y=h*g-h*_;for(let F=0;F!==a;++F)r[F]=d*o[f+F]+b*o[l+F]+S*o[c+F]+y*o[u+F];return r}},za=class extends is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=(n-e)/(s-e),u=1-f;for(let p=0;p!==a;++p)r[p]=o[l+p]*u+o[c+p]*f;return r}},ka=class extends is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},mn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=sr(e,this.TimeBufferType),this.values=sr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:sr(t.times,Array),values:sr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ba(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case hr:e=this.InterpolantFactoryMethodDiscrete;break;case fa:e=this.InterpolantFactoryMethodLinear;break;case $r:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hr;case this.InterpolantFactoryMethodLinear:return fa;case this.InterpolantFactoryMethodSmooth:return $r}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&W0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$r,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],f=t[a+1];if(l!==f&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,p=u-n,h=u+n;for(let m=0;m!==n;++m){let _=e[u+m];if(_!==e[p+m]||_!==e[h+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,p=o*n;for(let h=0;h!==n;++h)e[p+h]=e[u+h]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=fa;var vi=class extends mn{constructor(t,e,n){super(t,e,n)}};vi.prototype.ValueTypeName="bool";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=hr;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends mn{};Va.prototype.ValueTypeName="color";var Ha=class extends mn{};Ha.prototype.ValueTypeName="number";var Ga=class extends is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let f=l+a;l!==f;l+=4)Ie.slerpFlat(r,0,o,l-a,o,l,c);return r}},Nr=class extends mn{InterpolantFactoryMethodLinear(t){return new Ga(this.times,this.values,this.getValueSize(),t)}};Nr.prototype.ValueTypeName="quaternion";Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var xi=class extends mn{constructor(t,e,n){super(t,e,n)}};xi.prototype.ValueTypeName="string";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=hr;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends mn{};Wa.prototype.ValueTypeName="vector";var Xa=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,u){return l.push(f,u),this},this.removeHandler=function(f){let u=l.indexOf(f);return u!==-1&&l.splice(u,2),this},this.getHandler=function(f){for(let u=0,p=l.length;u<p;u+=2){let h=l[u],m=l[u+1];if(h.global&&(h.lastIndex=0),h.test(f))return m}return null}}},X0=new Xa,qa=class{constructor(t){this.manager=t!==void 0?t:X0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};qa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fr=class extends We{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Or=class extends Fr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ao=new pe,Sl=new K,bl=new K,Ya=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Es,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Sl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sl),bl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bl),e.updateMatrixWorld(),Ao.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ao),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ao)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Za=class extends Ya{constructor(){super(new ji(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Br=class extends Fr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.shadow=new Za}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var lc="\\[\\]\\.:\\/",q0=new RegExp("["+lc+"]","g"),hc="[^"+lc+"]",Y0="[^"+lc.replace("\\.","")+"]",Z0=/((?:WC+[\/:])*)/.source.replace("WC",hc),J0=/(WCOD+)?/.source.replace("WCOD",Y0),$0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hc),K0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hc),j0=new RegExp("^"+Z0+J0+$0+K0+"$"),Q0=["material","materials","bones","map"],Ja=class{constructor(t,e,n){let s=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(q0,"")}static parseTrackName(t){let e=j0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Q0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===l){l=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=Ja;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var f1=new Float32Array(1);var Tl=new pe,zr=class{constructor(t,e,n=0,s=1/0){this.ray=new mr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ts,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Tl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tl),this}intersectObject(t,e=!0,n=[]){return $a(t,this,n,e),n.sort(El),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)$a(t[s],this,n,e);return n.sort(El),n}};function El(i,t){return i.distance-t.distance}function $a(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)$a(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ka}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ka);var Wr=Object.freeze({low:{name:"\u4F4E",maxPixels:85e4,dpr:1,shadow:1024,samples:0,ao:0,reflection:0,detail:18},medium:{name:"\u4E2D",maxPixels:165e4,dpr:1.35,shadow:2048,samples:0,ao:3,reflection:384,detail:36},high:{name:"\u9AD8",maxPixels:31e5,dpr:1.75,shadow:3072,samples:2,ao:6,reflection:768,detail:62}});function uc(i,t,e){let n=Object.hasOwn(Wr,i)?i:t?"medium":"high";return e<3072?"low":n}function jl(i,t,e,n,s){return Math.min(n,i.dpr,Math.sqrt(i.maxPixels/(t*e)),s/Math.max(t,e))}function Ql(i,t,e){let n=e?30:60;return t<n*.79?Math.max(.6,i-.14):t>n*.95?Math.min(1,i+.07):i}function th(i){let t={alpha:!1,antialias:!1,depth:!0,stencil:!1,powerPreference:"high-performance"};try{let e=i.getContext("webgl2",t);if(e&&!e.isContextLost())return e}catch{}try{return i.getContext("webgl2")}catch{return null}}function Ps(i){document.body.classList.remove("clean","compare","bird","locked"),document.body.classList.add("fallback");let t=document.getElementById("guide");t.open&&t.close(),document.getElementById("loading").hidden=!0;let e=document.getElementById("offline");e.hidden=!1,document.getElementById("reason").textContent=i;let n=[["\u90F5\u653F\u7E3D\u5C40","start"],["\u906E\u6253\u9053\u53E3","chater"],["\u535C\u516C\u78BC\u982D","pier"]],s=document.getElementById("still"),r=document.getElementById("stillViews");r.replaceChildren();for(let[o,a]of n){let c=document.createElement("button");c.textContent=o,c.onclick=()=>{s.src="./dist/"+a+".webp",s.alt=o+"\u8857\u666F\u6A21\u578B\u622A\u5716";for(let l of r.children)l.setAttribute("aria-pressed",String(l===c))},r.append(c)}r.firstChild.click(),document.getElementById("retry").onclick=()=>{let o=new URL(location.href);o.searchParams.set("quality","low"),location.replace(o.href)}}function eh(i,t,e){let n=!1,s={width:1,height:1,rotate:!1};function r(o,a,c){let l=Math.floor(o*c),f=Math.floor(a*c);if(s.width=l,s.height=f,(!n||!e&&(l!==t.width||f!==t.height))&&(i.setDrawingBufferSize(o,a,c),n=!0),e){let u=t.width<t.height!=o<a;s.rotate=u,Object.assign(t.style,{width:(u?a:o)+"px",height:(u?o:a)+"px",transformOrigin:"top left",transform:u?"translateX("+o+"px) rotate(90deg)":""})}}return{size:s,setSize:r}}function t1(){let t=new Uint8Array(1048576),e=487231,n=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,s=new Float32Array(512*512);for(let a=0;a<s.length;a++)s[a]=n()-.5;function r(a,c,l,f=1){let u=a-1,p=a/f-1;for(let h=0;h<512;h++){let m=h*a/(512*f),_=Math.floor(m),g=m-_,d=(_&p)*512,b=(_+1&p)*512;for(let S=0;S<512;S++){let y=S*a/512,F=Math.floor(y),R=y-F,T=F&u,N=F+1&u,E=(s[d+T]*(1-R)+s[d+N]*R)*(1-g)+(s[b+T]*(1-R)+s[b+N]*R)*g,M=4*(h*512+S)+l;t[M]=Math.min(255,Math.max(0,t[M]+Math.round(c*E)))}}}t.fill(128);for(let a=0;a<7;a++)r(8<<a,100*Math.pow(.81,a),0),r(8<<a,89*Math.pow(.86,a),1,8);r(512,205,2),r(128,98,2),r(32,160,3),r(64,111,3);let o=new es(t,512,512);return o.wrapS=o.wrapT=Un,o.magFilter=tn,o.minFilter=Rl,o.generateMipmaps=!0,o.needsUpdate=!0,o}var ih=t1();function e1({data:i,width:t}){let e=new Uint8Array(i.length),n=o=>i[o]*.55+i[o+2]*.26+i[o+3]*.19,s=(o,a)=>4*((a+t)%t*t+(o+t)%t);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let c=s(a,o),l=n(c),f=n(s(a-1,o)),u=n(s(a+1,o)),p=n(s(a,o-1)),h=n(s(a,o+1));e[c]=Math.min(255,Math.max(0,128+(f-u)*.6)),e[c+1]=Math.min(255,Math.max(0,128+(p-h)*.6)),e[c+2]=Math.min(255,111+.58*i[c]+.23*i[c+1]),e[c+3]=255-Math.min(90,Math.max(0,(f+u+p+h)*.25-l)*1.6)}let r=new es(e,t,t);return r.wrapS=r.wrapT=Un,r.magFilter=tn,r.minFilter=Pn,r.generateMipmaps=!0,r.needsUpdate=!0,r}var n1=e1(ih.image),i1=-.5375,os={quayImage:{value:null},quayProjection:{value:new pe},quayStrength:{value:0}};function s1(i,t){let e=new Oe;e.layers.set(1);let n=new on(1,1);function s(o,a,c,l){let{x:f,y:u,z:p}=a.position,h=os.quayStrength;if(h.value=0,!t||c||p>-26||p>-56&&Math.cos(a.rotation.y)<-.78)return;let m=Math.min(1,t/Math.max(l.width,l.height));n.setSize(Math.max(1,Math.floor(l.width*m)),Math.max(1,Math.floor(l.height*m))),e.position.set(f,2*i1-u,p),e.rotation.set(-a.rotation.x,a.rotation.y,0,"YXZ"),e.projectionMatrix.copy(a.projectionMatrix),e.updateMatrixWorld(),os.quayProjection.value.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);let _=o.background,g=i.shadowMap.enabled;try{o.background=r,i.shadowMap.enabled=!1,i.setRenderTarget(n),i.render(o,e)}finally{o.background=_,i.shadowMap.enabled=g,i.setRenderTarget(null)}os.quayImage.value=n.texture,h.value=gn.smoothstep(-p,26,43)}let r=new ee(11651025);return s.dispose=()=>{os.quayImage.value=null,os.quayStrength.value=0,n.dispose()},s}var nh=`
varying vec3 surface;
varying vec3 facing;
varying vec2 edgeUV;
varying float variation;
`,r1=`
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
`,o1=`
  #if defined(STONE) || defined(STONE_RING) || defined(TIMBER)
    if(cameraPosition.y<-.55&&surface.y<-.5375)discard;
  #endif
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
  float bayLight=1.-inPost*mix(.61,.87,smoothstep(3.1,6.3,surface.y))*smoothstep(.17,2.26,setback)*(1.-smoothstep(18.76,19.36,surface.y));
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
  #elif defined(CERAMIC)
    bool floorTile=weights.y>.72;
    vec2 unit=floorTile?vec2(.24667):vec2(.1524,.0762);
    vec2 tileUV=(coord-vec2(.002,.165))/unit;
    vec2 joint=min(fract(tileUV),1.-fract(tileUV))*unit;
    float seam=min(joint.x,joint.y);
    float detail=1.-smoothstep(.01,.065,length(fwidth(coord)));
    jointDepth=detail*(1.-smoothstep(.0008,.0035,seam));
    float tileValue=fract(sin(dot(floor(tileUV),vec2(51.1,39.72)))*43123.56);
    diffuseColor.rgb*=1.+(.16*tileValue-.08)*detail-.19*dirt;
    if(floorTile){
      float strip=abs(max(surface.x,surface.z)-.81);
      float edgeBand=smoothstep(.656,.673,strip)-smoothstep(.747,.756,strip);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.122,.097,.064),edgeBand);
      diffuseColor.rgb*=.86+.17*stain.r+.11*pores.a;
      glossPatch=.45-.26*jointDepth;
    }else{
      diffuseColor.rgb*=1.-.47*smoothstep(1.126,1.147,surface.y);
      glossPatch=.63-.41*jointDepth;
    }
    diffuseColor.rgb*=1.-.46*jointDepth;
    totalEmissiveRadiance+=vec3(.039,.042,.04)*shine*(1.-jointDepth);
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
    if(inPost>.5&&surface.y<5.&&setback>1.9){
      amount+=.31;
      refl+=vec3(.107,.141,.162)*smoothstep(.1,.72,edgeUV.y);
    }
    diffuseColor.rgb*=(.34+.48*variation)*bayLight;
    totalEmissiveRadiance+=refl*bayLight*amount*(.64+.66*stain.r)*(1.-.65*edge);
    diffuseColor.rgb+=.014*bayLight*(stain.a+.5*pores.g);
  #elif defined(HILLSIDE)
    vec2 slopeCoord=surface.xz+vec2(.076,.51)*surface.y;
    vec4 trees=texture2D(patina,slopeCoord*.021);
    vec4 brush=texture2D(patina,slopeCoord*.103);
    float bare=smoothstep(.49,.77,trees.r+.58*(brush.a-.5));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.29,.236,.148),.34*bare);
    diffuseColor.rgb*=.83+.69*(trees.r-.5)+.47*(brush.r-.5);
  #elif defined(SEA)
    // \u4EA4\u53C9\u77ED\u6D6A\u8207\u9577\u6E67\u3002\u4EE5\u53CD\u5C04\u8996\u7DDA\u5206\u958B\u5CB8\u5F71\u3001\u5C71\u5F71\u548C\u5929\u7A7A\uFF0C\u8FD1\u5CB8\u53EF\u898B\u5C11\u91CF\u767D\u6CAB\u3002
    vec2 uvSea=surface.xz;
    vec4 swell=texture2D(patina,uvSea*vec2(.017,.058));
    vec2 chop=texture2D(patina,uvSea*vec2(.062,.224)+swell.ra*.062).ra-.5;
    vec2 wave=chop*vec2(.32,.38)+(swell.gr-.5)*vec2(.19,.42);
    wave+=vec2(.012,.026)*sin(uvSea.yx*vec2(8.1,2.2)+swell.r*9.);
    wave*=1.-.59*smoothstep(12.,92.,length(surface-cameraPosition));
    vec3 rn=normalize(n+vec3(wave.x,0.,wave.y));
    vec3 reflected=reflect(ray,rn);
    float fresnel=.055+.83*pow(1.-clamp(dot(-ray,rn),0.,1.),4.);
    float waterSky=smoothstep(.035,.16,reflected.y+.15*(swell.a-.5));
    vec3 watery=mix(vec3(.025,.064,.063),vec3(.044,.109,.118),swell.r);
    vec3 coast=mix(vec3(.057,.109,.118),vec3(.36,.51,.62),waterSky);
    float pierDist=max(abs(uvSea.x-13.)-6.1,abs(uvSea.y+107.46)-30.48);
    float shore=min(pierDist,-uvSea.y-65.);
    float quay=1.-smoothstep(.0,3.2,shore+wave.y*4.);
    float sparkle=pow(max(0.,dot(reflected,normalize(vec3(.621,.368,-.69)))),430.);
    if(quayStrength>.0){
      vec4 screen=quayProjection*vec4(surface,1.);
      vec2 at=.5+.5*screen.xy/max(.001,screen.w);
      vec2 offset=wave*vec2(.059,.194)+chop*.026;
      vec2 margin=min(at,1.-at);
      float fade=quayStrength*smoothstep(.0,.072,min(margin.x,margin.y));
      vec3 mirrored=texture2D(quayImage,clamp(at+offset,.001,.999)).rgb;
      coast=mix(coast,mirrored*vec3(.78,.88,.91),fade);
      fresnel=mix(fresnel,.37+.52*fresnel,fade);
      watery*=1.-fade*.45;
    }
    diffuseColor.rgb=watery*(1.-.42*quay);
    totalEmissiveRadiance=coast*fresnel*(.69+.41*swell.g)*(1.-.78*quay);
    totalEmissiveRadiance+=vec3(.94,.87,.68)*min(.45,sparkle*.91);
    totalEmissiveRadiance+=vec3(.35,.44,.41)*smoothstep(.61,.89,pores.a)*quay*.3;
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
`,a1=`
  #if defined(SEA)
    normal=normalize(mat3(viewMatrix)*rn);
  #elif !defined(HILLSIDE) && !defined(PANE) && !defined(LAMP) && !defined(LETTERING)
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
`;function Mi(i="STONE",t=null){let e=i==="RAIL"||i==="METAL",n=i==="PANE"?.16:i==="SEA"?.41:e?.46:i==="TIMBER"?.68:.86,s=new Ur({map:t,roughness:n,metalness:e?.54:0});return s.defines={...s.defines,[i]:1},s.onBeforeCompile=r=>{r.uniforms.patina={value:ih},r.uniforms.relief={value:n1},i==="SEA"&&(Object.assign(r.uniforms,os),r.fragmentShader=`uniform sampler2D quayImage; uniform mat4 quayProjection; uniform float quayStrength;
`+r.fragmentShader),r.vertexShader=nh+r.vertexShader.replace("#include <project_vertex>",`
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
    `),r.fragmentShader=nh+`uniform sampler2D patina,relief;
`+r1+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+o1).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+a1).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor=clamp(roughnessFactor*(.55+.58*materialSample.b)-glossPatch*.59,.09,1.);
      `).replace("#include <aomap_fragment>",`
        #include <aomap_fragment>
        reflectedLight.indirectDiffuse*=mix(.58,1.,materialSample.a)*(1.-.18*jointDepth);
      `)},s}function fc(i,t){let e=s1(i,t.reflection),n=new Qi(1,1,Fn),s=new on(1,1,{depthTexture:n,samples:Math.min(t.samples,i.capabilities.maxSamples)});s.texture.colorSpace=ke;let r={film:{value:1},picture:{value:s.texture},depth:{value:n},pixel:{value:new wt},range:{value:new wt},aerial:{value:0},rotateOutput:{value:!1}},o=new ts,a=new ji(-1,1,1,-1,0,1);o.add(new be(new Mn(2,2),new Je({defines:{AO_SAMPLES:t.ao},uniforms:r,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 v;uniform bool rotateOutput;void main(){v=rotateOutput?vec2(uv.y,1.-uv.x):uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
      }`})));let c=(l,f,u,p,h)=>{e(l,f,p,h),s.setSize(h.width,h.height),r.rotateOutput.value=h.rotate,r.film.value=u?1:0,r.aerial.value=p?1:0,r.pixel.value.set(1/h.width,1/h.height),r.range.value.set(f.near,f.far),i.setRenderTarget(s),i.render(l,f),i.setRenderTarget(null),i.render(o,a)};return c.dispose=()=>{e.dispose(),s.dispose(),n.dispose(),o.children[0].geometry.dispose(),o.children[0].material.dispose()},c}function sh({box:i,rod:t,panel:e,texture:n}){let s=3521,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,o=n(1536,1024,c=>{let l=["#563831","#5c613c","#725543","#274542","#783d29","#95724a","#c2ab80","#624937"];for(let f=0;f<6;f++){c.save(),c.translate(f%3*512,Math.floor(f/3)*512),c.fillStyle="#221e1c",c.fillRect(0,0,512,512);for(let u=0;u<9;u++)c.fillStyle=u%2?"#3c2e25":"#312820",c.fillRect(24+u*52,16,50,480);for(let u=135;u<500;u+=108){for(let p=30;p<445;){let h=16+r()*37,m=30+r()*52;c.fillStyle=l[Math.floor(r()*8)],c.fillRect(p,u-m,h,m),(f===0||f===2)&&(c.fillRect(p+h*.28,u-m-14,h*.44,19),c.fillStyle="#997549",c.fillRect(p+h*.23,u-m-17,h*.54,7)),c.fillStyle="#e1cf9c",c.fillRect(p+3,u-m*.72,h-6,m*.4),c.fillStyle="#523322",c.fillRect(p+5,u-m*.58,h-10,2),c.fillStyle="#ffedc54d",c.fillRect(p+1,u-m,3,m),p+=h+4+r()*6}c.fillStyle="#281e18",c.fillRect(12,u,488,17),c.fillStyle="#9b6f48",c.fillRect(12,u,488,5)}if(f===1||f===3||f===4){c.save(),c.translate(107+r()*42,76),c.rotate((r()-.5)*.044),c.fillStyle="#eee0b9",c.fillRect(0,0,255,321),c.fillStyle=f===1?"#709295":"#ae7556",c.fillRect(9,9,237,238),c.fillStyle="#ecd89d",c.beginPath(),c.arc(158,93,48,0,Math.PI*2),c.fill(),c.fillStyle="#2a5c5d",c.fillRect(9,201,237,46),c.fillStyle="#263237",c.beginPath(),c.moveTo(24,161),c.lineTo(227,187),c.lineTo(207,207),c.lineTo(60,211),c.fill(),c.fillStyle="#ede2be",c.fillRect(66,139,117,23);for(let u=0;u<3;u++)c.fillStyle="#973e2a",c.fillRect(88+u*28,109,16,30),c.fillStyle="#2d2920",c.fillRect(88+u*28,109,16,8);c.textAlign="center",c.fillStyle="#352d27",c.font="bold 28px Georgia",c.fillText("HONG KONG",127,283,221),c.fillRect(35,296,185,3),c.restore()}c.fillStyle="#8cabb01b",c.fillRect(4,4,504,504),c.restore()}}),a=Mi("LETTERING",o);return function(l,f,u,p=0){let _=u*.79,b=e(l,1.72,f,_,1.65,a).geometry.attributes.uv;for(let S=0;S<b.count;S++)b.setXY(S,(p%3+.01+b.getX(S)*.98)/3,(1-Math.floor(p/3)+.01+b.getY(S)*.98)/2);for(let S of[-1,1])i(l+S*_*.5,1.75,f+.047,.088,1.91,.123,5782829),i(l,1.74+S*.874,f+.035,_+.15,.105,.164,9598033),i(l+S*_*.244,1.75,f+.042,.038,1.71,.069,5782829);i(l,.79,f+.08,_+.165,.129,.335,5782829),i(l,1.76,f+.036,.048,1.783,.099,9598033);for(let S=0;S<5;S++)i(l+_*(S-2)*.18,2.98,f+.036,.021,.71,.099,9598033);t(l-_*.5,2.624,f+.12,l+_*.5,2.624,f+.12,.024,9598033)}}function rh({frame:i,add:t,box:e,rod:n,post:s,label:r,solid:o,ball:a}){i(4.82,-4.22,.93),o(0,0,.54,.54);let u=[[0,.289],[.12,.289],[.16,.263],[.25,.25],[1.25,.25],[1.28,.285],[1.34,.285],[1.35,.32],[1.407,.297],[1.45,.161],[1.46,0]];t(new Sn(u.map(([p,h])=>new wt(h,p)),28),10038562,0,.132,0,1,1,1),s(0,.288,0,.29,.32,3158833);for(let[p,h,m]of[[.448,.277,.048],[1.383,.263,.041],[1.508,.32,.029]])s(0,p,0,h,m,10038562);e(0,1.263,.241,.386,.082,.057,2761761),e(0,1.331,.262,.438,.044,.135,10038562,.26),e(0,1.051,.252,.182,.244,.025,9598033),r(0,1.052,.27,.167,.201,"POST",15063747,3158833),r(0,.761,.267,.283,.072,"POST OFFICE",10038562,15187319,0,!1,!1);for(let p of[-1,1]){n(.156*p,.502,.19,.156*p,1.169,.19,.015,7416091);for(let h of[.623,1.095])a(.152*p,h,.214,.024,.024,.022,9598033)}for(let[p,h,m]of[[5.86,22,0],[20.13,24.63,0],[5.84,42.6,0],[20.14,63.2,0],[5.85,81.4,0],[18.65,-2.31,0],[5.86,-6,0],[-5.98,4.85,1.57],[28.29,17.14,1.57],[36.07,17.14,1.57]]){i(p,h,m),e(0,.009,0,.424,.02,.727,2630689);for(let _ of[-1,1])e(_*.21,.019,0,.043,.024,.799,3158833);for(let _=-5;_<=5;_++)e(0,.018,_*.069,.407,.019,.033,6577490)}i();for(let[p,h]of[[7.73,17.14],[22.77,13.47],[9.52,48.1],[16.75,4.61],[15.91,-35.4],[16.95,83.1]]){s(p,.009,h,.376,.019,3158833),s(p,.018,h,.34,.01,6314576);for(let m=-5;m<=5;m++)e(p,.026,h+m*.054,2*Math.sqrt(.104-(m*.054)**2),.009,.021,3158833)}for(let p=0;p<23;p++)for(let h of[14.12,16.82])e(6.16+p*.614,.012,h,.118,.021,.096,13616043);for(let p of[-34,-15,5.04,21,41,61])for(let h of[8.18,11.14]){let m=p===21?18.9+(h-6.55)*2.1/11.381:p;s(m,6.057,h,.046,.167,3158833);for(let _ of[-1,1])n(m,6.118,h,m+_*.281,5.998,h,.012,3158833);for(let _=0;_<3;_++)s(m,6.106+_*.035,h,.068,.018,12563871)}for(let p of[5.04,21])for(let h of[17.93])s(p,4.94,h,.11,.111,9598033),n(p,6.27,h,p,5.66,h-1.03,.023,3158833),a(p,5.57,h-1.03,.29,.317,.29,16773573),s(p,5.735,h-1.03,.218,.053,3158833);i()}function oh({frame:i,display:t,box:e,ball:n,post:s,rod:r,solid:o,label:a,arch:c,windowBay:l,add:f,railing:u,prism:p,sectionName:h}){let{PI:m,sin:_,cos:g}=Math,d=m/2,b=15063748,S=15722712,y=11708307,F=11903367,R=9598033,T=4340276,N=5848108,E=2372401,M=2704201,D=6577751,J=new ns(1,24,0,m),G=new Lr(.86,1,24,1,0,m);function X(A,I,O,B,x=1){e(A,I-.16*x,O,B,.22*x,.47*x,y),e(A,I-.03*x,O+.052*x,B+.04,.114*x,.61*x,S),e(A,I+.106*x,O+.071*x,B+.088,.17*x,.77*x,b)}function q(A,I,O,B,x,v=0,P=b){e(A,v+B/2,I-.154,O-.055,B,.38,8747366);for(let W=0;W<x;W++)e(A,v+(W+.5)*B/x,I,O,B/x-.024,.312,W%4===2?P:14076857)}function U(A,I,O,B,x,v=2){e(A,I,O,B+.233,x+.284,.194,y),e(A,I,O+.101,B,x,.147,T),e(A,I,O+.184,B-.139,x-.134,.025,M);for(let P=1;P<v;P++)e(A+B*(P/v-.5),I,O+.219,.046,x,.065,N);for(let P of[-.073,.23])e(A,I+x*P,O+.231,B,.053,.085,T);e(A,I-x*.5-.074,O+.127,B+.363,.158,.37,b)}function H(A,I,O,B,x=.81){for(let P of[.087,.7,.99])e(A,I+x*P,O,B,.047,.065,E);let v=Math.round(B/.19);for(let P=0;P<=v;P++)e(A+B*(P/v-.5),I+.49*x,O,P%5?.023:.046,x,.034,E)}function k(A,I,O,B,x,v=!1){if(v&&f(J,M,A,I,O-.053,B,B,1),f(G,x,A,I,O+.051,B*1.146,B*1.146,1),e(A,I+B*1.081,O+.093,.243,.402,.147,S),v)for(let P=1;P<6;P++)r(A,I,O,A+B*g(m*P/6),I+B*_(m*P/6),O,.019,T)}function et(A,I,O,B=4.37){e(A,B*.5,I,O,B,.2,N);for(let x of[-1,1]){let v=A+x*O*.247;e(v,B*.525,I+.106,O*.456,B*.844,.052,M),e(v,.52,I+.127,O*.465,.674,.135,5782829),e(v,B*.765,I+.171,O*.47,.091,.092,R),e(v,B*.86,I+.172,.048,B*.196,.09,R),r(A+x*.11,1.016,I+.228,A+x*.11,1.56,I+.228,.021,R)}for(let x of[-1,0,1])e(A+x*O*.487,B*.498,I+.103,.098,B,.211,N);e(A,.169,I+.167,O+.087,.205,.388,y),Math.abs(A)>1.6&&Math.round(Math.abs(A)*5)%3!==1&&t(A,I+.271,O,Math.floor(Math.abs(A)*3)%6);for(let x=-2;x<=2;x++)e(A+x*O*.171,B*.918,I+.18,.037,B*.14,.063,N)}function tt(A,I,O,B,x){c(A,I,O-.201,B,.558,x),k(A,I,O+.065,B,y);for(let v of[-1,1])e(A+v*B,I-.087,O,.481,.192,.766,S),e(A+v*B,I-.257,O,.419,.11,.62,y)}function ct(A,I,O,B,x,v){e(A,I,O+x*.5,B,.126,x,v,.077),e(A,I-.216,O+x,B,.292,.066,v);for(let P of[-1,1])r(A+P*B*.423,I+1.425,O,A+P*B*.423,I-.085,O+x,.019,E)}function at(A,I,O,B,x,v){i(),e(A,B*.5,I,O,B,x,v),o(A,I,O,x),e(A,B+.067,I,O+.045,.14,x+.05,D);for(let P=0;P<Math.floor(O/1.6);P++)e(A-O/2+.48+1.6*P,B+.148,I,.043,.038,x-.333,F);for(let P of[-1,1]){let W=A+P*O*.257;e(W,B+.533,I,3.39,.868,x*.478,F);for(let ot of[-1,1]){e(W+ot*.88,B+1.169,I,1.92,.105,x*.502,7827556,0,0,-.322*ot);for(let Y=-1;Y<=1;Y++)e(W+ot*1.69,B+.556,I+Y*x*.141,.044,.482,x*.093,M)}e(W+.669,B+1.014,I-.367*x,.903,1.776,1.28,y),e(W+.669,B+1.957,I-.367*x,1.136,.105,1.421,b)}for(let P of[-1,1])e(A+P*(O/2-.088),B+.332,I,.202,.636,x,y),e(A,B+.332,I+P*(x/2-.089),O,.635,.207,y)}function At(A,I,O,B,x,v){i(A,I);let P=[[.998,0],[1,.069],[.99,.195],[.947,.338],[.878,.481],[.72,.69],[.55,.818],[.321,.924],[.099,.993],[0,1]];f(new Sn(P.map(([W,ot])=>new wt(W*B,ot*x)),32),v,0,O,0,1,1,1);for(let W=0;W<12;W++)for(let ot=0;ot<8;ot++){let Y=W*m/6,[Lt,ft]=P[ot],[lt,Dt]=P[ot+1];r(Lt*B*_(Y),O+x*ft,Lt*B*g(Y),lt*B*_(Y),O+x*Dt,lt*B*g(Y),.038,y)}s(0,O+x+.087,0,.213,.191,R),s(0,O+x+.438,0,.041,.738,E),n(0,O+x+.797,0,.23,.26,.23,R)}h("alexandra");let ht=.49,St=52.5,Et=.5,_t=3.8,yt=Et-_t*g(ht),It=St-_t*_(ht),Tt=100,Ut=yt-(Tt-It)*Math.tan(ht);p([[It,yt+1.57],[Tt,Ut+1.57],[Tt,2.74],[St,2.74],[St-2.42,.65]],0,21.74,12826274);function L(A,I,O,B){let x=I*.406;if(e(A,10.995,-1.832,I+.052,21.83,.443,8879213),et(A,-1.512,I-.27,4.657),O&&B!==1&&t(A,-1.248,I-.45,0),!O&&B%3===1){s(A-I/2,10.976,.336,.061,21.884,4799795);for(let v=1.2;v<22;v+=2.62)s(A-I/2,v,.336,.094,.103,R)}q(A-I/2,-.084,I-2*x,3.5,9),tt(A,3.414,0,x,b),e(A,4.871,-.195,I+.032,.887,.502,b);for(let v=0;v<4;v++){let P=5.18+v*4.177;if(e(A,P-.064,-.821,I+.044,.188,2.154,b),X(A,P,0,I,.812),e(A-I*.5,P+2.021,-.098,.487,4.189,.58,b),e(A-I*.5,P+.486,-.076,.628,.883,.662,y),e(A-I*.5,P+3.146,.038,.592,.226,.693,S),v>=2){let W=v===3?2:1;for(let ot=0;ot<W;ot++){let Y=A+((ot+.5)/W-.5)*I;c(Y,P+2.827,-.16,I/(2*W),.51,b,W===2?1:.598),W===2&&k(Y,P+2.827,.116,I/(2*W),S)}W===2&&s(A,P+1.46,0,.102,2.93,b)}else e(A,P+3.696,-.125,I,.823,.536,b);U(A,P+1.847,-1.586,I*.712,2.806,3);for(let W of[-1,1]){let ot=A+W*(I*.5-.356);(v===1||v===2)&&s(ot,P+1.652,.177,.11,3.161,S),s(ot,P+2.982,.172,.156,.162,b)}v===0||v===2?H(A,P+.048,.098,I-.407):e(A,P+.326,-.063,I,.596,.394,b)}X(A,21.88,.065,I,1.25),e(A,22.444,-.121,I+.028,.939,.3,b),e(A,22.46,.037,I*.816,.516,.058,y);for(let v=-2;v<=2;v++)e(A+v*I*.154,22.476,.076,.092,.543,.077,S);e(A,22.973,-.112,I+.128,.138,.569,S),!O&&B%4===1&&(ct(A,3.672,.057,I*.92,1.31,11772804),e(A,23.648,-1.851,.991,3.693,1.023,10451298),e(A,25.59,-1.851,1.226,.212,1.246,y))}let z=(m-ht)/3;for(let A=0;A<3;A++){let I=-(A+.5)*z,O=2*_t*_(z/2),B=_t*g(z/2);i(St+_(I)*B,Et+g(I)*B,I),L(0,O,!0,A),a(0,4.79,.264,O+.264,.543,"A. S. WATSON  &  Co.   CHEMISTS",4670779,S,0,!1,!1,[2-A,3]),a(0,9.052,.367,O+.335,.48,"ALEXANDRA    BUILDING",b,T,0,!1,!1,[2-A,3]),A===1&&a(0,3.395,-1.217,1.96,.422,"CHEMISTS",E,b)}for(let[A,I,O,B,x]of[[St,4.3,0,1,12],[It,yt,m+ht,-1,14]]){i(A,I,O);let v=(Tt-A)/(x*Math.abs(g(O)));for(let P=0;P<x;P++)L(B*(P+.5)*v,v,!1,P);a(B*3.974,4.738,.241,7.64,.713,"A. S. WATSON & Co.   CHEMISTS",E,S)}i(St,Et),f(new Fe(1.456,3.687,3.249,16),7759962,0,24.124,0,1,1,1);for(let[A,I,O,B]of[[22.481,3.64,.318,b],[25.704,1.627,.38,b],[26.072,1.378,.446,y],[26.392,1.51,.214,S],[28.733,1.269,.309,b],[28.941,1.387,.174,S]])s(0,A,0,I,O,B);for(let A=0;A<8;A++){let I=A*m/4;s(1.053*_(I),27.565,1.053*g(I),.132,2.28,b);for(let O of[26.55,28.499])s(1.053*_(I),O,1.053*g(I),.183,.208,S);r(3.568*_(I),22.55,3.568*g(I),1.44*_(I),25.742,1.44*g(I),.053,R)}At(St,Et,29,1.211,1.16,5793895),h("pedder"),at(-16.4,60.5,35.04,35.4,14.99,12497816),i(3,60.5,d),o(0,-.749,15,1.986),e(0,19.922,-1.307,14.965,30.91,1.615,14208699);for(let A=-1;A<=1;A++){let I=4.807*A,O=A?3.19:4.049,B=A?1.39:1.964;et(I,-1.524,O+.51),tt(I,3.657,0,B,14274237);for(let x=0;x<13;x++){let v=(x+.5)*m/13;e(I+g(v)*(B+.137),3.657+_(v)*(B+.137),.165,.215,(B+.112)*.219,.199,x===6?S:b,0,0,v)}for(let x of[-1,1]){e(I+x*(B-.115),1.956,-.202,.174,3.429,.413,y);for(let v=0;v<9;v++)e(I+x*(B-.115),.446+v*.367,.014,.193,.336,.193,b)}e(I,5.623,-.116,4.829,A?1.239:.654,.587,b);for(let x=0;x<7;x++){let v=6.021+x*3.862;U(I,v+1.751,-.435,O,2.774,A?3:4),(x===0||x===1||x===5)&&H(I,v+.237,-.109,O,.754),x===5&&k(I,v+2.473,-.15,O*.452,b,!0),x>0&&x<5&&e(I,v-.009,-.236,O+.278,.662,.582,13483946)}for(let x of[-1,1]){let v=I+x*(O*.5+.334);q(v,0,.628,9.85,22),e(v,20.166,-.119,.616,20.553,.764,b);for(let P=-2;P<=2;P++)e(v+P*.109,21.86,.28,.046,14.36,.066,S);e(v,29.256,-.013,.898,.309,.923,S),e(v,29.012,-.023,.76,.16,.798,F)}}for(let A of[-1,1]){q(A*7.123,0,.806,9.815,22),q(A*2.401,.019,.964,5.744,13),e(A*7.073,19.933,-.15,.823,20.24,.759,b),s(A*2.287,11.958,.496,.279,4.158,S),s(A*2.287,9.988,.496,.416,.382,y);for(let I=0;I<3;I++)s(A*2.287,13.716+.139*I,.496,.285+.056*I,.146,b);e(A*2.257,9.323,.281,.72,1.274,.846,y)}for(let A of[5.973,9.819,29.873,33.394,35.455])X(0,A,.104,15,1.28);X(0,14.077,.436,5.626,1.094);let C=new $e;C.moveTo(-2.967,0),C.lineTo(0,1.16),C.lineTo(2.967,0),C.closePath(),f(new pn(C,{depth:.36,bevelEnabled:!1}),y,0,14.236,.157,1,1,1);for(let A of[-1,1])e(1.501*A,14.818,.495,3.348,.203,.698,S,0,0,-A*.373);for(let A=-8;A<=8;A++)e(A*.839,29.542,.374,.291,.394,.69,y),n(A*.839,29.323,.594,.212,.219,.202,b),e(A*.839,9.542,.324,.168,.21,.315,S);for(let A of[-1,1]){for(let I=0;I<8;I++){let O=I*m/4;s(A*2.287+.273*g(O),11.987,.496+.273*_(O),.031,3.453,b),n(A*2.287+.314*g(O),13.684,.496+.314*_(O),.126,.182,.119,S)}s(A*7.28,16.71,.374,.058,32.978,5392441)}for(let A=-2;A<=2;A++)U(A*2.686,34.43,-.443,1.516,1.202);a(0,5.868,.682,4.606,.469,"PEDDER  BUILDING",b,E),at(-13.416,48.5,29.148,21.25,8.976,F),i(2.968,48.5,d),o(0,-.898,9,2.086);for(let A of[-3,0,3]){et(A,-1.594,2.866),tt(A,3.262,0,1.25,y),q(A-1.5,0,.545,3.346,8);for(let I=0;I<4;I++){let O=4.77+I*4.118;e(A-1.5,O+2.057,-.141,.414,4.148,.669,b),c(A,O+2.593,-.31,1.5,.506,y,.846),l(A,O+1.691,-1.88,1.39,2.57,N,y,!0),H(A,O,.038,2.873),e(A,O-.139,-.863,3,.219,2.363,b)}}i(2.968,48.5,d),X(0,21.264,0,9.03,1.18),e(0,21.033,-.805,9.016,.31,2.049,b),q(4.43,0,.533,3.338,8),h("queen"),at(-17.51,78.188,37.028,29.74,20.31,12300966),at(41.54,76.41,32.92,24.66,24.78,12098691);function it(A,I,O,B,x,v){i(A,I,O);let P=x/B;o(0,-1.14,x,2.61);let W=v?24.66:29.74;e(0,W/2+2.5,-.539,x-.576,W-5,.543,v?10450269:13089700);for(let ot=0;ot<B;ot++){let Y=P*(ot+.5-B/2),Lt=ot===0&&(v&&O===0||!v&&O!==0)||ot===B-1&&(!v&&O===0||v&&O!==0);if(et(Y,Lt?-.498:-1.521,P-(Lt?.958:.169),5.07),q(Y-P/2,-.048,.72,v?5.529:10.227,v?13:22),v){tt(Y,3.872,-.032,P*.405,b);for(let ft of[-1,1]){let lt=Y+ft*P*.403;s(lt,2.047,.134,.162,3.69,y),s(lt,3.763,.134,.233,.27,b)}!Lt&&ot%2===0&&ct(Y,3.656,.226,P*.971,1.782,7425088)}else{e(Y,5.644,-.285,P,1.236,.541,b),u(Y,5.977,.213,P-.48,S,!0);for(let ft of[-1,1]){let lt=Y+ft*(P/2-.522);e(lt,2.873,.16,.304,5.437,.286,y);for(let Dt=0;Dt<12;Dt++)e(lt,.353+.437*Dt,.269,.341,.409,.107,b)}if(ot%2){for(let ft of[-1,1])r(Y+ft*.426,4.875,.164,Y+ft*.426,4.875,1.172,.031,E);a(Y,4.192,1.162,1.572,.658,"\u884C  \u4EBA  \u83EF",3945517,S)}}for(let ft=0;ft<(v?4:6);ft++){let lt=v?5.702+4.713*ft:6.26+3.866*ft;if(v){U(Y,lt+1.916,-.242,P*.671,2.899,3),q(Y-P/2,-.058,.636,4.7,11,lt,F),ft===0||ft===3?k(Y,lt+2.737,.047,P*.357,b,!0):e(Y,lt+3.427,.032,P*.779,.319,.505,b);for(let Dt of[-1,1]){let xt=Y+Dt*P*.393;for(let Pt=0;Pt<9;Pt++)e(xt,lt+.353+Pt*.453,.107,.291,.438,.247,F);e(xt,lt+3.827,.148,.376,.176,.478,b)}e(Y,lt-.116,.186,P,.211,.775,b),H(Y,lt,.434,P-.305)}else if(U(Y,lt+1.84,-.19,P*.686,2.634,3),e(Y-P*.5,lt+1.965,-.093,.611,3.925,.582,y),e(Y-P*.5,lt+1.967,.198,.421,3.915,.122,b),(ft===4||ft===0)&&H(Y,lt+.026,.229,P-.477),e(Y,lt+3.214,.113,P*.797,.14,.569,S),(ft*5+ot)%7<2){let Dt=ot%3*.235+.745;e(Y,lt+3.155-Dt/2,.272,P*.69,Dt,.057,13022873,.08),e(Y,lt+3.155-Dt,.311,P*.712,.065,.073,N)}}ot%3===1&&!v&&ct(Y,3.798,.056,P*.945,1.421,v?6701366:7042663)}for(let ot of v?[5.541,15.066,24.607]:[6.113,10.198,25.67,29.74])X(0,ot,.069,x,1.223);u(0,W+.127,0,x,b,!0)}it(3,79,d,5,22,!1),it(-16.55,90,0,9,39.1,!1),it(23,77,-d,6,26,!0),it(40.5,90,0,8,35,!0),i(3,90),q(0,0,.882,6.12,14),a(-4.12,5.426,.315,7.104,.852,"QUEEN'S  CAFETERIA",5452331,b),a(-3.582,4.603,.358,4.314,.658,"\u5E97 \u8336 \u540E \u7687",14931907,E),a(.352,5.312,-6.514,7.211,.823,"CHINA  BUILDING",E,b,d),i(23,90),q(0,0,.861,5.844,13),a(-.577,4.15,-6.236,9.27,.869,"HONGKONG  HOTEL",4928299,S,-d),ct(4.196,3.677,.224,7.772,1.967,6509893),at(13,117,27.72,32.625,21.83,13616819),i(13,105,m),e(0,18.842,-.816,27.63,27.45,1.064,b);for(let A=-3;A<3;A++){let I=(A+.5)*4.216;et(I,-.824,3.794,5.134),q(I-2.09,-.053,.657,5.559,11);for(let O=0;O<5;O++){let B=7.121+O*3.788;U(I,B,-.222,1.913,2.613);let x=.204+(A+O*3+7)%5*.14;e(I,B+1.221-x/2,.134,1.998,x,.051,12498336,.093);for(let v of[-1,1])e(I+v*1.091,B,.07,.124,2.836,.24,S);e(I,B-1.441,.184,2.426,.165,.54,b),e(I-2.09,B,-.129,.471,3.806,.376,14207927),O===4&&e(I,B+1.586,.016,2.512,.195,.693,y)}}for(let A of[5.192,9.176,20.391,24.42,29.119,32.668])X(0,A,.063,27.956,1.262);for(let A of[-1,1]){q(A*13.176,0,1.301,24.409,52),U(A*7.346,26.68,-.105,5.418,2.612,5),U(A*8.375,30.761,-.175,4.12,1.893,4);for(let I of[4.056,10.732,12.72])s(A*I,26.722,.013,.247,4.389,b);for(let I=0;I<5;I++)e(A*(.9+I*2.416),23.86,.297,.363,.896,.681,y)}e(0,24.386,.202,25.978,.252,1.844,y),H(0,24.485,1.126,25.883),U(0,25.606,-.157,3.608,2.109,3),k(0,26.497,.093,1.798,y,!0),U(0,30.948,-.113,3.24,2.171,3),i(13,108.58);for(let[A,I,O,B]of[[32.742,3.963,.495,y],[34.564,3.54,3.394,b],[36.34,3.918,.442,S],[37.35,3.084,1.62,7628633],[38.283,3.314,.359,b]])s(0,A,0,I,O,B);for(let A=0;A<10;A++){i(13,108.58,A*m/5),e(0,34.59,3.555,.648,2.058,.183,M);for(let I of[-1,1])e(.463*I,34.59,3.556,.194,2.509,.276,S);e(0,35.72,3.56,1.272,.186,.364,S),s(0,37.428,3.064,.154,1.69,b);for(let I=0;I<6;I++)e(0,36.88+I*.204,3.124,.967,.135,.165,5327681,-.397)}At(13,108.58,38.391,3.138,2.576,8556682);for(let A of[-1,1]){at(13+A*33.5,117,38.5,21.5,22.6,y),i(13+A*33.5,105.56,m);for(let I=-4;I<=4;I++){et(I*4.166,-.085,3.812);for(let O=0;O<4;O++)U(I*4.166,6.671+4.197*O,-.276,2.003,2.78)}for(let I of[4.629,12.948,21.459])X(0,I,-.02,38.534)}i(14.91,21.76),o(0,0,.904,.939),s(0,.079,0,.756,.174,y);for(let A=0;A<9;A++)s(0,.269+A*.269,0,A<4?.18:.096,.271,A%2?E:b);let V=new Ce(.116,.017,5,18);e(0,2.888,0,.503,1.129,.503,E);for(let A=0;A<4;A++){i(14.91,21.76,A*d);for(let I=0;I<3;I++){let O=3.222-I*.33;f(V,3222564,0,O,.316,1,1,1),r(0,O,.24,0,O,.296,.126,1580572),r(0,O,.295,0,O,.307,.097,[10305843,11302978,3037766][I]),e(0,O+.123,.359,.283,.038,.269,E,.157)}}s(0,3.486,0,.346,.123,E),n(0,3.626,0,.337,.26,.337,E),i(15.51,94.458),o(0,0,1.96,1.96),e(0,.143,0,2.082,.286,2.082,y),s(0,1.547,0,.107,2.651,E),f(new Fe(.159,1.445,.793,8),5658441,0,3.111,0,1,1,1);for(let A=0;A<8;A++)r(0,2.034,0,1.179*_(m*A/4),2.746,1.179*g(m*A/4),.033,E);n(0,3.584,0,.226,.31,.226,R),h("street"),i()}function ah({add:i,rod:t,ball:e,post:n,box:s,frame:r,solid:o,shadeGround:a,sidewalk:c}){let l=E=>new Sn(E.map(([M,D])=>new wt(D,M)),14),f=l([[0,.03],[.018,.064],[.07,.081],[.135,.091],[.181,.079],[.208,.057],[.234,0]]),u=l([[0,.09],[.04,.094],[.079,.085],[.11,.066],[.13,.018],[.132,0]]),p=l([[0,.187],[.065,.194],[.169,.162],[.31,.189],[.408,.207],[.443,.18],[.491,.082],[.523,.082],[.525,.061]]),h=l([[0,.26],[.016,.26],[.465,.206],[.75,.183],[.79,.166],[.79,0]]),m=l([[0,.078],[.012,.089],[.06,.083],[.084,.09],[.21,.079],[.38,.088],[.48,.081],[.49,.073]]),_=l([[0,.122],[.015,.13],[.165,.157],[.17,.163],[.184,.161],[.185,.141],[.008,.114],[.008,0]]),g=l([[0,.57],[.016,.574],[.11,.386],[.174,.2],[.213,.055],[.25,0]]),d=[15129804,2107441,16183775,4408387,14077369,3749938,15591379,10131598,16183258],b=[2565415,4342847,4799796,2368290],S=2432538,y=2170139,F=11835497,R=new K(0,1,0);function T(E,M,D,J){r(E,M,D);let G=[12091224,13013616,11829598,11302228,13869434][J%5],X=c(E,M),q=M<-65?Zr(E,M)+.014:X?.154:.014;o(0,0,.46,.46),a(E,M,1.14,1.54,q+.009);let U=J%3===1,H=U&&J%2===1,k=U?.93:1+J%4*.014,et=J%4===0?.035:.103+.024*(J%4),tt=d[J%d.length],ct=b[J%4],at=k*1.44+q;i(p,tt,0,q+.872*k,0,1,k,.68);for(let At of[-1,1])s(At*.055,at-.103,.078,.072,.09,.027,tt,-.188,0,At*.432);n(0,at-.047,.012,.061,.145,G),s(.014,q+1.137*k,.122,.017,.4,.016,tt);for(let At=0;At<4;At++)e(.018,q+(1.07+At*.075)*k,.13,.014,.014,.009,y);U?i(h,tt,0,q+.17,0,1,k,.73):(i(m,ct,0,q+.808*k,0,2.01,.214,1.28),n(0,q+.912*k,0,.145,.027,3615780));for(let At of[-1,1]){let ht=.097*At,St=new K(ht,q+.073,et*At),Et=new K(ht,q+.466*k,.051+et*At*.52),_t=new K(ht,q+.91*k,0);e(ht,q+.054,et*At+.054,.117,.101,.267,S),e(ht,q+.086,et*At-.016,.121,.112,.15,S);for(let[C,it]of[[St,Et],[Et,_t]]){let V=it.clone().sub(C);i(m,U?y:ct,C.x,C.y,C.z,U?.75:1,V.length()/.48,1.11,new Ie().setFromUnitVectors(R,V.normalize()))}let yt=H&&At===1,It=-At*et*.57,Tt=q+1.255*k,Ut=Tt-.278,L=yt?Tt-.112:Ut-.256,z=yt?.22:It+.074-At*et*.42;if(t(At*.174,Tt,0,At*.243,Ut,It,.068,tt),e(At*.174,Tt,0,.139,.137,.143,tt),e(At*.242,Ut,It,.123,.128,.127,tt),t(At*.243,Ut,It,At*.251,L+.032,z,.052,tt),e(At*.25,L,z,.066,.122,.085,G),yt){t(.25,L-.11,.219,.35,at+.456,-.014,.012,5060384),i(g,J%4===1?13741431:7419173,.35,at+.421,-.015,1,1,1);for(let C=0;C<14;C++){let it=C*Math.PI/7;t(.35,at+.61,-.015,.35+.56*Math.sin(it),at+.423,-.015+.56*Math.cos(it),.006,7558451)}}if(At<0&&J%4===2){i(_,F,-.314,L-.37,z,.78,1,1.26);for(let C=0;C<2;C++)t(-.257,L,z,-.32,L-.19,z+(C-.5)*.308,.009,5718316)}}!U&&J%4===0&&(s(0,at-.113,.133,.047,.082,.025,6897708),s(0,at-.277,.14,.055,.27,.015,5518129,-.023)),!U&&J%4===3&&(s(-.17,at-.471,.09,.06,.63,.057,6768946,-.08,0,-.28),s(-.214,at-.645,.103,.282,.21,.11,5782829),s(-.214,at-.595,.171,.292,.109,.027,9598033)),i(f,G,0,at,.017,1,1,1.14),i(u,y,0,at+.14,-.004,1.012,.886,1.254);for(let At of[-1,1])e(At*.078,at+.131,.012,.033,.071,.108,y);e(0,at+.096,-.062,.158,.175,.089,y),e(0,at+.096,.118,.028,.055,.038,G),e(0,at+.077,.124,.031,.022,.026,G);for(let At of[-1,1])e(At*.089,at+.095,.009,.03,.057,.038,G),e(At*.033,at+.119,.111,.029,.011,.008,6769211),e(At*.033,at+.117,.113,.021,.006,.006,13676437),e(At*.033,at+.118,.116,.009,.008,.007,y),e(At*.034,at+.135,.112,.037,.006,.008,4666666);if(e(0,at+.051,.103,.044,.009,.008,8671555),e(0,at+.048,.106,.031,.003,.006,6504498),U)e(0,at+.123,-.119,.15,.147,.132,y);else if(J%5!==0){let At=J%4===0?3683377:13878174;n(0,at+.177,0,.181,.016,At),n(0,at+.219,0,.112,.081,At),e(0,at+.248,0,.224,.083,.224,At),n(0,at+.2,0,.114,.03,3813674)}}let N=[[4.01,1.66,1.18],[2.53,3.13,.33],[3.3,3.41,-.43],[-1.226,3.86,1.336],[-3.484,3.58,-1.671],[-4.278,3.741,-1.39],[-6.44,3.66,.12],[-10.33,3.4,2.483],[-12.568,3.804,.58],[3.59,-2.77,1.09],[4.622,-5.26,3.05],[4.26,-6.11,.43],[3.55,-7.769,2.899],[4.932,-17.81,.36],[6.854,-20.348,2.864],[5.091,-26.489,3.543],[16.29,2.56,2.19],[17.64,2.24,-2.32],[18.843,1.34,-1.25],[18.923,-.06,3.263],[20.369,-3.328,2.842],[20.731,-5.48,2.63],[17.896,-15.36,.215],[18.95,-15.437,-.393],[2.13,11.684,.062],[1.67,10.857,.04],[-.092,11.87,2.91],[-2.15,10.44,.175],[5.143,7.119,-1.811],[8.961,-22,-.511],[15.65,-36,.041],[18.68,29.95,3.602],[18.06,30.03,3.16],[6.02,23.86,2.446],[5.42,26.16,2.91],[16.31,22.89,1.123],[15.95,20.28,.806],[12.336,34.296,1.664],[33.139,1.052,1.685],[32.375,1.649,1.611],[-16.22,6.52,1.45],[9.07,10.75,-.16],[9.05,11.82,-.4],[10.07,11.55,-.88],[10.86,10.77,.12],[5.05,-13.727,1.091],[4.38,-12.94,2.05],[3.81,-9.8,.684],[-7.278,3.46,1.36],[-7.668,4.036,2.77],[-14.193,3.303,.118],[26.2,5.13,-1.07],[26.63,4.39,-1.92],[28.353,3.483,1.502],[44.641,18.601,-1.765],[45.393,19.103,-1.611],[4.699,43.331,.44],[4.066,44.187,2.826],[4.604,51.501,.896],[4.072,54.17,1.302],[4.775,54.66,-.526],[4.551,63.62,.138],[4.5,64.591,2.634],[4.098,71.217,3.12],[21.541,57.853,-.6],[21.43,56.936,.347],[21.221,66.257,-2.796],[22.14,71.319,3.02],[17.481,77.428,-1.28],[16.459,77.333,-1.197],[14.194,77.247,1.157],[8.356,90.606,1.42],[9.516,90.689,1.601],[1.153,91.37,-1.736],[-4.81,91.19,1.339],[21.566,90.69,2.514],[22.411,90.964,-1.072],[23.643,91.545,1.899],[10.178,103.736,2.019],[9.31,103.576,2.681],[7.74,103.77,-1.851],[17.228,103.523,-1.68],[45.42,5.091,-1.202],[45.37,4.287,-1.181],[48.965,4.208,1.26],[51.17,5.17,.28],[54.22,5.039,1.322],[54.785,5.32,-1.774],[50.12,-3.64,-1.417],[41.293,-3.628,2.08],[39.262,-2.469,1.77],[57.294,-11.636,-1.09]];N.push([6.138,-55.7,.21],[5.394,-56.12,1.231],[17.21,-58.96,3.21],[13.63,-65.59,.688],[10.92,-67.18,.043],[10.13,-67.5,-1.04],[15.16,-69.57,-.426],[21.914,-69.69,1.323],[22.623,-70.49,2.13]),N.push([14.26,-82.84,.45],[14.97,-82.39,-2.64],[9.86,-87.33,1.39],[17.69,-99.364,1.71],[10.29,-111.161,.079],[14.08,-116.12,-.71],[15.23,-132.48,-.72],[16.109,-132.34,.47]),N.forEach(([E,M,D],J)=>T(E,M,D,J)),r()}function ch({frame:i,box:t,add:e,post:n,ball:s,rod:r,arch:o,label:a,solid:c,cone:l,sectionName:f}){let u=Math.PI,p=u/180,h=13221805,m=14998474,_=10392193,g=15524557,d=10048318,b=7762026,S=3157544,y=3687236,F=[.14,6.37,10.62,14.77,19.62],R=new Ce(1,.123,6,28),T=new Sn([[.054,0],[.031,.095],[.061,.25],[.025,.388],[.026,.47],[.053,.55]].map(L=>new wt(...L)),5),N=(L,z,C)=>new Fe(L,z,C,8,1,!1,u/8),E=(L,z,C,it,V)=>e(R,V,L,z,C,it,it,it);function M(L,z,C,it){t(L,z+.063,C,it,.126,.206,h),t(L,z+.694,C,it,.092,.24,m),t(L,z+.77,C,it+.02,.049,.266,h);let V=Math.floor(it/.177);for(let A=0;A<V;A++)e(T,m,L+((A+.5)/V-.5)*it,z+.12,C,1,1,1);for(let A of[-1,1])t(L+A*(it-.132)/2,z+.378,C,.195,.76,.197,h)}let D=new Map;function J(L,z,C,it,V,A=m,I=15){let O=[it.toFixed(3),V,I].join(":");if(!D.has(O)){let B=[],x=[],v=[];for(let W=0;W<I;W++){let ot=W*u/I+.0025,Y=(W+1)*u/I-.0025,Lt=it+V*(W===(I-1)/2?1.43:1),ft=B.length/3;for(let lt of[0,.105])for(let[Dt,xt]of[[it,ot],[Lt,ot],[Lt,Y],[it,Y]]){B.push(Dt*Math.cos(xt),Dt*Math.sin(xt),lt);let Pt=.99-W*7%11*.016;v.push(Pt,Pt,Pt)}x.push(ft+4,ft+5,ft+6,ft+4,ft+6,ft+7);for(let lt=0;lt<4;lt++){let Dt=ft+lt,xt=ft+(lt+1)%4;x.push(Dt,xt,xt+4,Dt,xt+4,Dt+4)}}let P=new Ee;P.setAttribute("position",new se(B,3)),P.setAttribute("color",new se(v,3)),P.setAttribute("uv",new se(new Float32Array(B.length/3*2).fill(.5),2)),P.setIndex(x),P.computeVertexNormals(),D.set(O,P)}e(D.get(O),A,L,z,C,1,1,1)}function G(L,z,C,it,V,A=y){t(L,z+V*.5,C,it,V,.17,S);for(let I of[-1,1]){t(L+I*it*.245,z+V*.53,C+.095,it*.432,V*.864,.086,A);for(let O of[.28,.63,.8])t(L+I*it*.245,z+O*V,C+.15,it*.441,.049,.061,S);t(L+I*it*.245,z+.116*V,C+.153,it*.42,V*.207,.069,5325107)}t(L,z+V+.075,C,it+.246,.15,.29,_)}function X(L,z,C){let O=C===3||C===9,B=O?.188:1.225,x=4.655,v=3.184,P=z*.636;if(t(L,.164,-1.214,z-.006,.027,2.018,10850166),t(L,.178,-.262,z-.004,.017,.156,_),t(L,.178,-2.136,z-.005,.029,.145,_),t(L,2.75,-2.264,z,5.239,.064,12498083),!O)t(L,.701,-2.184,z-.014,1.067,.11,12170394),t(L,1.259,-2.119,z-.008,.079,.153,h),t(L,.274,-2.111,z-.008,.194,.156,_),t(L,1.183,-2.053,P+.295,.129,.337,m),t(L,1.098,-2.091,P+.096,.083,.189,_);else{t(L,.197,-2.066,P+.332,.067,.365,m);for(let W of[-1,1])t(L+W*(z+P+.104)*.25,.712,-2.183,(z-P-.131)*.5,1.062,.108,12170394)}t(L,(x+B)*.5,-2.21,P+.096,x-B,.126,6768946);for(let W of[-1,1]){let ot=L+W*(P*.5+.064),Y=L+W*P*.25;t(ot,(x+B)*.5,-2.127,.142,x-B+.099,.209,6768946),t(ot+W*.086,(x+B)*.5,-2.056,.052,x-B+.133,.102,8804405),t(ot+W*.138,(x+B)*.5,-2.093,.095,x-B+.126,.213,h),t(Y,2.21,-2.102,P*.447,1.858,.066,y),t(Y,2.22,-2.035,.049,1.913,.061,6768946);for(let Lt of[1.286,1.871,2.49,3.142])t(Y,Lt,-2.025,P*.462,.069,.076,6768946);if(t(Y,3.968,-2.107,P*.446,1.284,.061,4809066),t(Y,3.967,-2.038,.062,1.303,.073,6768946),t(Y,3.946,-2.029,P*.446,.061,.063,8804405),O){t(Y,.713,-2.12,P*.448,1.041,.158,6768946);for(let ft of[.572,1.035])t(Y,ft,-2.011,P*.365,.356,.044,8804405),t(Y,ft,-1.991,P*.327,.286,.043,6768946);t(Y,.273,-2.01,P*.424,.141,.033,9598033);let Lt=L+W*.123;t(Lt,1.255,-1.971,.094,.326,.042,11769177);for(let ft of[1.126,1.394])r(Lt,ft,-1.98,Lt,ft,-1.858,.024,11769177);r(Lt,1.125,-1.861,Lt,1.395,-1.861,.026,11769177);for(let ft of[.58,1.933,2.944])n(ot,ft,-1.995,.038,.171,5654331)}else t(Y,1.479,-1.988,.068,.236,.042,11769177),s(Y,1.519,-1.924,.104,.091,.112,11769177)}t(L,v,-2.015,P+.071,.143,.142,6768946),t(L,v+.1,-1.996,P+.141,.048,.184,8804405),t(L,(x+B)*.5,-2.046,.099,x-B,.154,6768946),t(L,x+.123,-2.058,P+.604,.242,.359,h),t(L,x+.262,-2.021,P+.721,.078,.45,m),O&&a(L,3.216,-1.886,1.274,.237,"POST  OFFICE",3157544,m)}function q(L,z,C,it){for(let[V,A,I]of[[-.185,1.06,.074],[-.105,1.18,.092],[0,1.39,.12],[.092,1.52,.076]])n(L,z+V,C,it*A,I,m);if(t(L,z+.167,C,it*3.04,.106,it*3,h),it>.19)for(let V=0;V<12;V++){let A=V*u/6;s(L+1.18*it*Math.sin(A),z-.064,C+1.18*it*Math.cos(A),.082,.152,.08,h)}}function U(L,z,C,it,V,A){t(L,z+V/2,C,it,V,A,d);for(let I=.23;I<V-.1;I+=.598)t(L,z+I,C,it+.03,.103,A+.032,m);t(L,z+.122,C,it+.09,.225,A+.08,h),t(L,z+V-.055,C,it+.1,.107,A+.088,m)}function H(L,z,C,it){let V=it*.752,A=Math.atan(V/(it/2)),I=new $e;I.moveTo(-it/2,0),I.lineTo(it/2,0),I.lineTo(0,V),I.closePath(),e(new pn(I,{depth:.5,bevelEnabled:!1}),d,L,z,C-.5,1,1,1);for(let O of[-1,1])t(L+O*it*.25,z+V*.5,C,it*.92,.135,.22,h,0,0,-O*A),t(L+O*it*.455,z+.61,C,.219,1.3,.31,m),n(L+O*it*.455,z+1.47,C,.17,.37,h),s(L+O*it*.455,z+1.78,C,.264,.42,.264,h);t(L,z+1.71,C+.052,1.52,3.44,.395,m);for(let O of[-1,1])t(L+O*.771,z+1.62,C+.23,.176,3.24,.217,h),t(L+O*.75,z+2.85,C+.27,.31,.136,.26,g),t(L+O*.273,z+1.464,C+.268,.43,2.025,.087,S),s(L+O*.273,z+2.451,C+.27,.425,.498,.088,S),J(L+O*.273,z+2.464,C+.295,.221,.088,g,9),t(L+O*.545,z+1.41,C+.32,.088,2.31,.091,h),t(L+O*.406,z+3.713,C+.18,1.13,.154,.481,m,0,0,-O*.54);E(L,z+2.89,C+.297,.178,h),s(L,z+2.89,C+.288,.279,.279,.053,S),t(L,z+3.29,C+.15,1.916,.184,.618,h),t(L,z+3.422,C+.184,2.091,.089,.7,g),n(L,z+4.03,C+.153,.071,.468,m),s(L,z+4.29,C+.153,.18,.22,.18,h)}function k(L){t(0,2.433,-.695,L*.81,4.524,.106,5322791),t(0,1.869,-.597,1.818,3.239,.116,3485224);for(let V of[-1,1]){let A=V*.432;t(A,1.829,-.523,.843,3.069,.095,6768946);for(let I=0;I<2;I++){let O=.708+.682*I;t(A,O,-.463,.694,.566,.067,4534309),t(A,O,-.422,.61,.488,.057,9860440),t(A,O,-.391,.549,.415,.029,6768946)}t(A,2.504,-.461,.681,1.423,.035,3687236);for(let I=-1;I<=1;I++)t(A,2.504+I*.363,-.426,.701,.038,.068,6768946);t(A,2.504,-.426,.036,1.435,.078,6768946),t(V*.909,1.878,-.487,.122,3.369,.246,6768946),t(V*.87,1.878,-.349,.033,3.369,.052,9860440),t(V*.105,1.427,-.451,.096,.437,.037,12293472),r(V*.105,1.29,-.378,V*.105,1.56,-.378,.021,12293472);for(let I of[1.29,1.56])r(V*.105,I,-.438,V*.105,I,-.369,.019,12293472)}for(let V of[3.469,3.572])t(0,V,-.461,2.013,.112,.259,9860440);o(0,3.59,-.558,.899,.154,6768946),s(0,3.606,-.536,1.761,1.758,.06,2704201),t(0,3.187,-.492,1.817,.749,.029,6768946),t(0,3.24,-.383,1.813,.216,.154,6768946);for(let V=0;V<=8;V++){let A=V*u/8;r(0,3.598,-.433,.901*Math.cos(A),3.598+.901*Math.sin(A),-.433,.022,9860440)}J(0,3.597,-.466,.901,.101,6768946,13),s(0,3.61,-.406,.302,.285,.084,12293472),t(0,.195,-.42,2.033,.141,.99,_),t(0,.288,-.529,1.977,.089,.704,h)}function et(L,z){let it=6.044*Math.tan(u/8);i(L,z),e(N(2.48,2.48,21.38),3156515,0,10.73,0,1,1,1),c(0,0,5.75,5.75);for(let V=0;V<8;V++){let A=V*u/4;if(i(L+Math.sin(A)*3.022,z+Math.cos(A)*3.022,A),V<=2){k(it);for(let O=1;O<=3;O++){let B=F[O],x=F[O+1]-B;for(let v of[-1,1])t(v*.557,B+x*.446,-.674,.081,x*.809,.129,4667949),O===3&&t(v*.302,B+2.831,-.669,.502,3.83,.119,2566178);t(0,B+1.427,-.674,1.22,.049,.127,4734003)}}let I=-it/2;n(I,2.327,.011,.257,3.42,h);for(let[O,B,x]of[[.334,.401,.5],[.687,.338,.231],[.87,.284,.086],[3.873,.312,.085]])n(I,O,.011,B,x,m);q(I,3.989,.011,.246),o(0,4.114,-.196,it/2,.484,h,1.07),J(0,4.116,.026,it/2,.23,h);for(let O=0;O<3;O++)t(0,5.51+O*.185,-.153,it,.176,.398,O===2?m:h);E(0,5.516,.112,.265,_),s(0,5.516,.086,.449,.449,.14,m),ht(0,5.516,.178,.217);for(let[O,B]of[[.053,.297],[.079,.284],[.117,.279],[.162,.266]])n(I,.89+O,.011,B,.032,_),n(I,3.655+O,.011,B,.029,m);for(let O=0;O<4;O++)t(0,5.673+O*.157,.101,it-.013,.026,.024,_);e(At,_,0,4.114,.135,it/2,it/2,.83);for(let O of[-1,1])t(O*(it/2-.161),6.038,.149,.067,.469,.095,h);t(0,6.034,-.1,it,.478,.38,h);for(let O=0;O<6;O++)t((O-2.5)*it/6,20.984,.202,.154,.222,.325,m);t(0,21.77,.17,it-.242,.582,.081,_),t(0,21.77,.222,it-.367,.479,.074,h);for(let O of[-1,1])t(O*(it/2-.089),21.761,.194,.157,.739,.123,m);a(0,6.025,.105,it*.953,.393,V===1?"POST OFFICE":V===2?"PEDDER  STREET":" ",3025187,16247505);for(let O of[1,2,3]){let B=F[O],x=(O===3?21.14:F[O+1])-B,v=B+x-(O===3?1.722:1.485),P=O===3?.822:.618;if(t(0,B-.06,-.083,it,.202,.617,m),t(0,B-.21,-.05,it,.076,.474,h),O===1)M(0,B,.019,it);else{t(0,B-.04,.156,1.58,.178,.947,m);for(let W of[-1,1])t(W*.521,B-.331,.178,.198,.678,.606,_,.49),s(W*.521,B-.524,.289,.175,.259,.21,h);M(0,B,.54,1.525);for(let W of[-1,1])for(let ot=0;ot<3;ot++)e(T,h,W*.715,B+.12,.061+ot*.16,1,1,1);for(let W=-3;W<=3;W++)t(W*.217,B-.197,.596,.097,.174,.144,m);for(let W of[-1,1])e(ct,h,W*.501+.095,B-.157,.084,.646,.537,.689,at);for(let W of[-1,1])t(W*.722,B+.67,.196,.105,.101,.686,m)}for(let W of[-1,1]){let ot=P+(it/2-P)*.5;U(W*ot,B,-.149,it/2-P,x-.05,.408),n(W*P,(B+v)*.5,.08,.054,v-B,m),q(W*P,v-.127,.079,.079)}o(0,v,-.154,P,.391,d),J(0,v,.057,P,.135,m),e(At,_,0,v,.16,P+.025,P+.025,.88);for(let W of[-1,1])n(W*(P+.073),(B+v)*.5,.097,.032,v-B,_);if(t(0,v+P+.32,-.14,P*2,.339,.392,d),O===3){n(0,B+2.468,.063,.056,3.7,h),q(0,v-.119,.066,.063);for(let W of[-1,1])J(W*.369,v,.093,.325,.079,h,9);s(0,v+.431,.145,.343,.343,.063,S),E(0,v+.431,.205,.181,g);for(let W=0;W<5;W++)t(W*.485-.97,21.057,.086,.158,.287,.355,h)}else t(0,v+P+.213,.046,.208,.39,.116,h)}for(let[O,B,x]of[[21.19,.66,.219],[21.36,.807,.113],[21.775,.45,.784],[22.198,.644,.091]])t(0,O,-.073,it+.1,x,B,O===21.775?h:m)}i(L,z),e(N(.956,3.13,4.58),b,0,24.42,0,1,1,1);for(let V=0;V<8;V++){let A=u/8+V*u/4;r(Math.sin(A)*3.13,22.15,Math.cos(A)*3.13,Math.sin(A)*.985,26.78,Math.cos(A)*.985,.056,_)}for(let V of[0,2,4,6]){let A=V*u/4;i(L+2.79*Math.sin(A),z+2.79*Math.cos(A),A),t(0,23.53,-.46,1.49,3.02,1.17,h),t(0,23.435,.142,.908,2.137,.112,_),t(0,23.456,.203,.814,1.924,.044,7695970);for(let I=0;I<10;I++)t(0,22.57+I*.193,.238,.77,.123,.076,9142898,-.33);s(0,24.455,.14,.89,.777,.116,_),J(0,24.372,.18,.464,.119,m);for(let I of[-1,1])n(I*.744,23.664,.179,.118,3.062,m),q(I*.744,24.981,.17,.135),t(I*.787,22.386,.203,.372,.41,.433,m),s(I*.799,25.48,.148,.225,.316,.225,m);t(0,25.093,.083,1.96,.107,.518,m),J(0,25.129,.147,.686,.182,g),s(0,25.08,-.011,1.404,1.375,.38,h),t(0,25.46,.192,.136,.737,.24,g),s(0,26.023,.192,.219,.28,.219,m)}i(L,z);for(let[V,A,I,O,B]of[[26.66,.439,1.32,.911,_],[26.97,.187,1.36,1.36,h],[27.179,.223,1.08,1.16,m],[29.058,.241,1.084,.932,m],[29.22,.11,1.139,1.139,_],[29.729,.939,.065,1.13,b]])e(N(I,O,A),B,0,V,0,1,1,1);for(let V=0;V<8;V++){i(L,z);let A=V*u/4,I=Math.sin(A),O=Math.cos(A),B=Math.sin(A+u/4),x=Math.cos(A+u/4);n(.815*I,28.071,.815*O,.098,1.756,m),n(1.244*I,27.514,1.244*O,.025,.923,S),r(1.244*I,27.946,1.244*O,1.244*B,27.946,1.244*x,.035,S),i(L,z,A+u/8),o(0,28.59,.752,.321,.154,h)}i(L,z),n(0,30.54,0,.055,.982,S),s(0,30.453,0,.345,.296,.345,S)}let tt=new $e;tt.moveTo(0,0),tt.lineTo(1.069,0),tt.lineTo(1.069,-.17),tt.bezierCurveTo(1.084,-.68,.247,-.542,.295,-1.464),tt.lineTo(.11,-1.574),tt.lineTo(0,-1.574),tt.closePath();let ct=new pn(tt,{depth:.276,bevelThickness:.024,bevelSize:.024,bevelSegments:2,curveSegments:9}),at=new Ie().setFromAxisAngle(new K(0,1,0),-u/2),At=new Ce(1,.047,5,20,u);function ht(L,z,C,it){s(L,z,C,it*.682,it*.682,it*.591,m);for(let V=0;V<8;V++){let A=V*u/4;s(L+it*.573*Math.sin(A),z+it*.573*Math.cos(A),C,it*.38,it*.38,.061,g)}}function St(L,z,C,it,V){let A=C==="pedder",I=12169635,O=z*.376;for(let x=0;x<4;x++){let v=F[x],P=F[x+1]-v,W=x>0&&!A&&V?.816:0,ot=v+(x===0?3.985:x===3?3.05:2.59),Y=x===0?O:(z-.61)*.5,Lt=x>0&&A&&V&&x<3,ft=Lt?1.206:W+.032;if(t(L,v+P*.5,-2.45,z+.009,P,.327,x===0?_:d),x===0&&(C==="pedder"||C==="desvoeux")?X(L,z,it):G(L,v,-2.254,z*.621,P*.765),t(L,v-.095,-1.238+ft/2,z+.01,.196,2.75+ft,h),t(L,v-.116,ft+.116,z+.017,.185,.29,m),t(L,v-.311,ft+.03,z+.008,.092,.268,_),x>0){if(M(L,v,ft,z),Lt||W)for(let lt of[-1,1]){let Dt=L+lt*(z/2-.089);n(Dt,v+.52,ft,.124,1.03,h),n(Dt,v+1.053,ft,.155,.077,m),s(Dt,v+1.195,ft,.231,.266,.231,h)}if(C!=="north"&&(x+it)%3!==0)for(let lt of[-1,1]){let Dt=L+lt*z*.38;t(Dt,v+1.84,-1.998,.404,2.72,.096,5782829);for(let xt=0;xt<12;xt++)t(Dt,v+.629+xt*.214,-1.929,.328,.115,.066,4077611,-.37)}if(Lt){for(let lt of[-1,1])e(ct,h,L+lt*z*.368+.138,v-.192,.154,1.109,1,1,at),t(L+lt*z*.368,v-.323,1.188,.378,.208,.394,m),s(L+lt*z*.368,v-1.741,.385,.204,.236,.177,h);for(let lt=-4;lt<=4;lt++)t(L+lt*.303,v-.239,ft+.163,.163,.203,.176,h)}}if(x===0){t(L-z/2,2.078,-.139,z-2*Y-.046,3.884,.717,8945521);for(let lt=0;lt<12;lt++)t(L-z/2,.326+.317*lt,-.138,z-2*Y,.305,.754,lt%3===0?h:I);t(L-z/2,.479,-.119,z-2*Y+.117,.623,.951,_);for(let lt of[.79,3.859,4.011])t(L-z/2,lt,-.064,z-2*Y+.119,.119,.915,m);if(o(L,ot,-.163,Y,.75,h),C!=="north")for(let lt of[-1,1])n(L+lt*(Y+.056),2.41,.266,.088,3.02,h);e(At,_,L,ot,.353,Y+.013,Y+.013,1);for(let lt=1;lt<=11;lt++)t(L-z*.5,.167+lt*.317,.235,z-2*Y-.049,.018,.025,_);if(it%4===2&&C!=="north"){let lt=L-z*.5;n(lt,9.484,.496,.061,18.73,5458493);for(let Dt=.623;Dt<19;Dt+=2.17)n(lt,Dt,.496,.09,.133,7496275),t(lt,Dt,.359,.264,.062,.308,_);r(lt,18.79,.491,lt,19.211,.055,.069,5654839),r(lt,.43,.495,lt,.221,.731,.075,5458493),n(lt,18.789,.495,.146,.226,5458493)}if(C!=="north"){t(L,4.933,-1.37,z*.814,.138,1.803,_),n(L,4.47,-1.054,.024,.921,S),n(L,4.024,-1.054,.163,.057,S),s(L,3.913,-1.054,.269,.327,.269,16773573),n(L,3.731,-1.054,.063,.076,S);for(let lt of[-1,1])r(L+lt*.057,3.754,-1.054,L+lt*.153,4.025,-1.054,.012,S)}t(L,ot+Y+.376,-.113,z,.64,.653,h);for(let lt=0;lt<6;lt++)t(L-z/2,ot+.154+lt*.306,-.109,z-Y*2,.295,.686,h);J(L,ot,.232,Y,.284,12102808),t(L,ot+Y+.227,.331,.24,.576,.19,h),C!=="north"&&(E(L,ot+Y+.315,.438,.193,_),ht(L,ot+Y+.315,.463,.166));for(let lt=0;lt<3;lt++)t(L,5.82+.182*lt,.036,z,.071,.541,m)}else{let lt=L-z/2;U(lt,v,W-.07,.558,P,.632);for(let Dt of[.844,2.44,2.626,4.03])t(lt,v+Dt,W-.04,.724,.132,.787,h);if(x===3&&V){for(let Dt of[-1,1]){let xt=L+Y*.5*Dt;o(xt,ot+.071,W-.138,Y*.5,.456,d),J(xt,ot+.071,W+.105,Y*.5,.128,h),t(xt,ot+Y*.5+.54,W-.115,Y,.946,.421,d)}n(L,v+1.563,W,.098,3.131,m),q(L,ot-.09,W,.137)}else x===3&&A?(t(L,v+3.994,W-.12,z,1.44,.512,d),t(L,v+3.29,W-.03,z,.181,.651,h),n(L,v+1.668,W,.112,3.212,h),q(L,v+3.146,W,.112)):(o(L,ot,W-.148,Y,.563,d),J(L,ot,W+.135,Y,.149,h),t(L,ot+Y+.318,W-.107,z-.592,.388,.51,d),t(L,ot+Y+.081,W+.234,.154,.373,.133,m));if(!A&&V&&x===1)for(let Dt of[-1,1]){let xt=L+Dt*z*.39;e(ct,h,xt+.204,6.117,.058,.978,1.332,1.46,at),t(xt,5.845,.642,.572,.442,1.06,m),n(xt,3.909,-.016,.231,.41,h)}}}let B=V&&!A?.809:0;t(L,19.42,-1+B*.5,z+.073,.231,2.731+B,m),t(L,19.215,B,z+.02,.11,.637,h);for(let x=0;x<6;x++)t(L-z*.5+(x+.5)*z/6,19.084,B+.15,.142,.26,.292,h);if(V&&it%3===0?H(L+(A?0:z*.5),19.529,B+.061,z*1.856):M(L,19.53,B-.121,z-.085),it%4===1){t(L,20.934,-2.81,.876,3.19,.861,d);for(let x of[21.56,22.304,22.49])t(L,x,-2.81,1.04,.123,1.022,h);for(let x of[-1,1])n(L+x*.247,22.727,-2.81,.135,.41,_)}}f("post");let Et=13,_t=2.96,yt=Et*_t,It=2.48+yt+2.48;i();let Tt=-It/2,Ut=It-.61;t(Tt,3.139,Tt,Ut,6.278,Ut,d),t(Tt,6.297,Tt,18.34,.076,15.34,_);for(let L of[-1,1]){let z=(Ut-18.288)/2,C=(Ut-15.24)/2,it=Tt+L*(9.144+z/2),V=Tt+L*(7.62+C/2);t(it,12.79,Tt,z,13.07,Ut,d),t(Tt,12.79,V,18.288,13.07,C,d),t(it,19.339,Tt,z+.082,.19,Ut+.062,b),t(Tt,19.339,V,18.288,.19,C,b);for(let A of[0,1]){i(Tt+(A?9.144*L:0),Tt+(A?0:7.62*L),A?-L*u/2:L>0?u:0);for(let I=1;I<=3;I++){t(0,F[I],0,A?15.24:18.288,.219,.249,h);for(let O=-2;O<=2;O++)G(O*(A?2.89:3.51),F[I]+.31,0,1.746,2.914)}}i()}c(Tt,Tt,Ut,Ut);for(let[L,z,C,it]of[[2.016,-It/2,u/2,"pedder"],[-It/2,2.016,0,"desvoeux"],[-It/2,-It-2.016,u,"north"]]){i(L,z,C);for(let V=0;V<Et;V++){let A=(Et/2-V-.5)*_t,I=V<2||V>=Et-2||V===6||V===7;St(it==="pedder"?-A:A,_t,it,V,I)}if(it==="north")c(0,-.233,yt,.761);else for(let V=0;V<=Et;V++){let A=V*_t-yt/2;c(A,-.073,.852,1.075),(it==="pedder"?V:Et-1-V)%4===2&&c(A,.555,.233,.505)}for(let V=1;V<=3;V++)U(yt*.5,F[V],-.041,.586,F[V+1]-F[V],.654);t(yt*.5,2.074,-.139,.677,3.857,.703,8945521);for(let V=0;V<12;V++)t(yt*.5,.326+.317*V,-.138,.708,.305,.754,h);t(0,19.456,-3.09,yt,.58,6.04,b);for(let V of[-1,1])t(0,20.49,-3.236+V*1.584,yt,.19,3.783,b,V*.546);t(0,21.427,-3.236,yt,.203,.274,_);for(let V=0;V<126;V++){let A=yt*((V+.5)/126-.5);for(let I of[-1,1])r(A,21.495,-3.236,A,19.629,-3.236+I*3.081,.043,6512216)}}et(0,0),et(0,-yt-4.96);for(let[L,z,C]of[[-yt-4.96,2.016,0],[-yt-4.96,-It-2.016,u]]){i(L,z,C);for(let it of[-1,1])St(it*1.24,2.48,"end",2,!1);c(0,-.38,4.96,1.169)}i(),t(-yt-4.96,9.794,-yt/2-2.48,5.211,19.58,yt+.29,d),t(-yt-4.96,19.647,-yt/2-2.48,5.304,.149,yt+.3,b),t(-yt-7.55,19.867,-yt/2-2.48,.167,.551,yt+.3,h),c(-yt-4.96,-yt/2-2.48,5.211,yt+.29),f("street")}var c1=[[-1,193,31,6845526,9015918,[9,12,7,9,6,11,7,3,6,5,8,7,4,2,5,9,4,7,13,10,8]],[-1,205,54,5072224,7570028,[12,18,16,21,12,19,28,21,19,12,18,23,16,14,10,13,24,22,14,24,21]],[-1,219,85,5467768,7767934,[34,32,40,31,23,25,33,29,20,23,29,27,38,32,29,36,39,30,28,31,37]],[1,139,79,5070918,7766115,[54,46,35,62,73,52,50,56,45,49,60,71,63,56,47,61,55,46,48,37,46]],[1,166,93,4809308,7833203,[84,77,89,101,88,68,62,71,77,92,99,88,71,79,72,79,94,79,88,76,69]]];function Xr(i,t){let e=Math.imul(i,3266489917)^Math.imul(t,668265263);return e=Math.imul(e^e>>>15,2246822519),((e^e>>>13)>>>0)/4294967296-.5}var Ls=(i,t,e)=>i+(t-i)*e;function ni(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r);return Ls(Ls(Xr(e,n),Xr(e+1,n),o),Ls(Xr(e,n+1),Xr(e+1,n+1),o),a)}function lh({frame:i,add:t}){i(),c1.forEach(([e,n,s,r,o,a],c)=>{let l=[],f=[],u=[],m=new ee(r),_=new ee(o),g=new ee;for(let b=0;b<=17;b++)for(let S=0;S<=360;S++){let y=b/17,F=(S-360*.5)*1.85,R=c*31.2+1.3*y,T=F/26+10+ni(F*.037,R)*.57,N=Math.floor(T),E=Ls(a[(N+21)%21],a[(N+22)%21],T-N),M=ni(F*.087,R+y*1.6)*3.8+ni(F*.19,8*R)*1.08+ni(F*.53,13*R)*.36,D=ni(F*.053+y*.61,R+22)*.6+ni(F*.126,R+26)*.17,J=n+y*s+ni(F*.043,c*7)*12,G=Ls(-2,E+M,y)+y*(1-y)*E*D;if(l.push(F,G,e*J),g.copy(m).lerp(_,Math.max(0,Math.min(1,y*.74+M*.09))),g.multiplyScalar(.89+.36*ni(F*.23,R*13)+.45*D),u.push(g.r,g.g,g.b),S&&b){let X=l.length/3-1,q=X-360-1;e<0?f.push(q-1,q,X-1,X-1,q,X):f.push(q-1,X-1,q,X-1,X,q)}}let d=new Ee;d.userData.surface="HILLSIDE",d.setAttribute("position",new se(l,3)),d.setAttribute("color",new se(u,3)),d.setIndex(f),d.computeVertexNormals(),t(d,16777215,0,0,0,1,1,1)})}function qr(i,t,e,n){let s=new Ee,r=[],o=[],a=[],c=[[-.2,.16,.44],[.17,.81,.65],[.52,1,.86],[.88,1.01,1],[.92,1.03,1.97],[1,1.02,1.09],[1.02,.97,1.96]],l=c.length;for(let u of[-1,1]){let p=r.length/3;for(let h=0;h<=36;h++){let m=h/18-1;for(let[_,g,d]of c){let b=Math.pow(Math.max(0,1-Math.pow(Math.abs(m),m<0?3.9:2.25)),m<0?.47:.79),S=n*(m<0?.67:1)*m**4,y=m*i*.5*(1-(1-_)*.049);r.push(y,e*_+S*(.69+_*.31),u*g*t*.5*b),o.push(d,d,d)}if(h>0)for(let _=0;_<l-1;_++){let g=p+h*l+_,d=g-l;u>0?a.push(d,g,g+1,d,g+1,d+1):a.push(d,g+1,g,d,d+1,g+1)}}}let f=l*37;for(let u=1;u<=36;u++){let p=(u+1)*l-1,h=p-l;a.push(h,p,p+f,h,p+f,h+f)}return s.setAttribute("position",new se(r,3)),s.setAttribute("color",new se(o,3)),s.setIndex(a),s.computeVertexNormals(),s}function hh({frame:i,add:t,box:e,post:n,rod:s,ball:r}){function h(F,R,T,N,E=.083){n(F,T+R*.5,0,E,R,7690042),s(F,T+R*.74,-1.5,F,T+R*.74,1.5,E*.71,3750968),n(F,T+R*.76,0,E*2.7,.13,3750968),r(F,T+R,0,E*1.5,E*2,E*1.5,2369319);for(let M of[-1,1])s(F,T+R*.86,0,F+N*M,T,0,.026,6574654),s(F,T+R*.74,1.47*M,F,T,N*.38*M,.022,3750968)}function m(F,R,T,N,E){for(let[M,D,J]of[[0,.68,E],[.68,.77,11702628],[.77,1,2369319]])s(F-.075*M*T,R+T*M,0,F-.075*D*T,R+T*D,0,N,J);n(F-.075*T,R+T,0,N*1.05,.094,3750968);for(let M of[-1,1])s(F-.05*T,R+T*.72,0,F-1.4,R,N*2.37*M,.022,2369319)}function _(F,R,T,N,E,M,D){e(F,R+.5*N,0,T,N,E,D),e(F,R+N,0,T+.72,.189,E+.53,10061425),e(F,R+N-.16,0,T+.41,.15,E+.39,14076333);for(let J of[-1,1]){for(let G=0;G<M;G++){let X=(G+.5)*T/M-T*.5+F;e(X,R+.57*N,J*(E/2+.03),T/M*.64,N*.45,.076,2437174)}for(let G=-2;G<=2;G++)e(F+J*(T/2+.03),R+.57*N,G*E*.18,.071,N*.47,E*.132,2437174)}}function g(F,R,T,N,E){for(let M=0;M<=E;M++)n(F-N*.5+M*N/E,T+.433,R,.038,.87,3750968);e(F,T+.855,R,N,.071,.069,3750968),e(F,T+.42,R,N,.047,.052,6574654)}i(-27,-162,-.164),t(qr(44,8.34,2.975,.79),2765882,0,-.793,0,1,1,1);for(let F of[-1,1]){e(F*12.6,2.426,0,7.36,.455,5.09,10061425),e(F*12.6,2.659,0,7.34,.122,5.04,7956055),g(-1,F*3.91,2.25,19,10);for(let R=-7;R<=6;R++){let T=R*1.73,N=4.21*Math.pow(1-Math.pow(Math.abs(T/22),T<0?3.9:2.25),T<0?.47:.79);s(T,1.38,F*(N-.094),T,1.38,F*(N+.044),.21,2369319)}for(let R of[-4,2])s(R,4.28,F*2.41,R,5.49,F*3.56,.084,14076333),s(R,5.49,F*3.56,R,5.4,F*4.06,.072,14076333),s(R,5.4,F*4.06,R,4.2,F*4.06,.037,3750968);t(qr(6.9,1.88,.789,.16),12563616,-1,3.63,F*4.02,1,1,1),e(-1,4.468,F*4.02,4.97,.08,1.225,10061425);for(let R of[-5.38,1.09])n(R,5.58,F*1.89,.19,2.3,14076333),s(R,6.7,F*1.89,R+.59,6.7,F*1.89,.324,14076333),s(R+.59,6.7,F*1.89,R+.66,6.7,F*1.89,.247,2369319)}_(-.69,2.24,15.4,2.21,6.08,11,14076333),_(4.19,4.46,4.77,2.014,6.69,5,15062972),e(4.22,6.63,0,5.68,.198,7.82,5782829),n(4.51,7.71,0,.067,2.23,3750968),m(-2.53,4.53,5.993,1.063,9780265);for(let F of[-1,1]){let R=F*13.89;h(R,12.069,2.76,6.94,.132);for(let T of[-1,1])s(R,3.26,0,R+T*5.666,7.34,0,.113,5782829),s(R,13.32,0,R+T*5.666,7.34,0,.034,6574654),s(R+T*5.666,7.34,0,R+T*5.666,5.69,0,.02,6574654)}s(-13.89,14.52,0,0,13.993,0,.021,2369319),s(0,13.993,0,13.89,14.51,0,.021,2369319),i(54,-148,Math.PI+.336),t(qr(28,6.23,1.69,.38),2440760,0,-.823,0,1,1,1),_(-.16,1.019,18.71,2.173,4.8,14,14076333),_(5.86,3.203,4.23,1.84,4.22,4,5782829),e(-3.317,5.056,0,14.476,.126,5.347,14076333);for(let F of[-1,1]){for(let R=0;R<8;R++)n(3.61-1.924*R,4.012,2.511*F,.062,2.022,3750968);g(-3.14,2.48*F,3.28,13.72,10)}m(-3.07,5.099,2.961,.62,11892532),h(9.513,7.19,1.12,3.34);let d=qr(10.8,2.865,.846,.495),b=new Fe(1.205,1.205,4.355,20,1,!0,-Math.PI/2,Math.PI);b.rotateZ(-Math.PI/2),b.rotateX(-Math.PI/2);let S=new Ce(1.224,.038,6,20,Math.PI);S.rotateY(Math.PI/2),[[-9,-91,.346,.97],[30,-91,-.25,.88],[-4,-115,.709,.76],[39,-121,.58,.81],[6,-151,-.81,.73],[-48,-119,-.264,1.15],[81,-96,.582,.94],[91,-136,-.43,.81],[-79,-94,1.1,.79],[-71,-152,-.44,.93]].forEach(([F,R,T,N],E)=>{i(F,R,T),t(d,[5256484,3421745,7819062][E%3],0,-.84,0,N,1,N),e(.064,.079,0,7.42*N,.089,1.489*N,5782829);for(let M of[-1,1])for(let D=0;D<10;D++){let J=G=>{let X=G/5-1;return[X*5.355*N,.146+.397*X**4,M*1.41*N*Math.pow(Math.max(0,1-Math.abs(X)**(X<0?3.9:2.25)),X<0?.47:.79)]};s(...J(D),...J(D+1),.048,5782829)}if(E%3!==2){t(b,E%2?8876113:11375721,-.71*N,.439,0,N,1.068,N);for(let M=-2;M<=2;M++)t(S,5782829,(-.71+M*1.06)*N,.42,0,N,1.063,N);for(let M of[-1,1])e(-.71*N,.31,1.2*M*N,4.5*N,.44,.11,5782829)}for(let M=0;M<3;M++)e((1.78+M*.79)*N,.226+M*.025,0,.236,.148,(2.15-M*.219)*N,10061425);E%2===0?(n(2.47*N,2.31,0,.063,4.28,5782829),s(2.47*N,4.399,0,5.24*N,.573,0,.025,6574654),s(2.47*N,4.399,0,-4.835*N,.432,0,.022,6574654)):s(-3.67*N,.542,.595,-6.74*N,-.526,1.93,.058,5782829),e(-3.29*N,.356,0,1.013,.72,.856,E%2?7164992:7431251)}),i()}function l1({add:i,box:t,post:e,rod:n,ball:s,solid:r}){let b=-106.48500000000001,S=[],y=[];function F(G){let X=G.length,q=S.length/3,[U,H,k]=G;(H[2]-U[2])*(k[0]-U[0])<(H[0]-U[0])*(k[2]-U[2])&&G.reverse();for(let et of[0,-.128])for(let[tt,ct,at]of G)S.push(13+tt,ct+et,at);for(let et=1;et<X-1;et++)y.push(q,q+et,q+et+1,q+X,q+X+et+1,q+X+et)}for(let G of[-1,1]){let X=G>0?-75.36:-137.61,q=G>0?-79.838:-133.132;F([[0,5.863,-79.838],[0,5.863,-133.132],[G*5.185,3.736,-137.61],[G*5.185,3.736,-75.36]]),F([[-5.185,3.736,X],[5.185,3.736,X],[0,5.863,q]]),t(13,3.736-.084,X,5.185*2+.244,.231,.195,5595226),t(13,3.736-.264,X,5.185*2+.072,.161,.147,3162172),t(13+G*5.185,3.736-.096,b,.17,.21,-75.36- -137.61,5595226),t(13+G*(5.185-.074),3.736-.239,b,.2,.114,-75.36- -137.61,3162172);for(let U of[-1,1])n(13,5.863,q,13+U*5.185,3.736,X,.092,9670528);for(let U=-6;U<=6;U++){let H=Math.abs(U)/7;n(13+U*5.185/7,3.736+.012,X,13+U*5.185/7,5.863+(3.736-5.863)*H+.012,q+G*4.478*H,.038,9670528)}for(let U=1;U<93;U++){let H=-75.36-62.250000000000014*U/93,k=Math.max(0,(H- -79.838)/4.478,(-133.132-H)/4.478);n(13+G*5.185*k,5.863+(3.736-5.863)*k+.016,H,13+G*5.185,3.736+.016,H,.038,9670528)}for(let U=0;U<4;U++){let H=(U+.47)/4,k=-79.838- -133.132+2*4.478*H;t(13+G*5.185*H,5.863-(5.863-3.736)*H-.211,b,.147,.174,k,7166278)}}let R=new Ee;R.setAttribute("position",new se(S,3)),R.setIndex(y),R.computeVertexNormals(),i(R,8421234,0,0,0,1,1,1),n(13,5.863+.012,-79.838,13,5.863+.012,-133.132,.122,9670528);let T=new Ce(1,.049,6,16,Math.PI/2),N=new Ce(.183,.022,6,18),E=new K(0,1,0),M=G=>new Ie().setFromAxisAngle(E,G),D=4.349,J=4.315;for(let G=0;G<14;G++){let X=-78.6-J*G,q=Math.min(5.863-.193,G===0||G===13?4.949:10);t(13,3.547,X,2*D,.193,.161,3162172),t(13,3.414,X,2*D+.239,.063,.227,5595226);for(let U of[-1,1]){let H=13+U*D;e(H,1.925,X,.111,3.599,3162172),r(H,X,.427,.427);for(let[et,tt,ct]of[[.204,.226,.162],[.51,.169,.489],[.798,.191,.068],[.92,.142,.089],[2.152,.143,.099],[2.315,.16,.073],[3.341,.169,.137],[3.494,.219,.179]])e(H,et,X,tt,ct,3162172);for(let et of[-1,1]){let tt=M(et*Math.PI/2);i(T,3162172,H,2.152,X+et*1.321,1.321,1.321,1.321,tt),i(N,5595226,H,3.188,X+et*.337,1,1,1,tt)}let k=M(U>0?0:Math.PI);i(T,3162172,H-U*1.321,2.152,X,1.321,1.321,1.321,k),i(N,5595226,H-U*.337,3.188,X,1,1,1,k),n(H,3.65,X,13,q,X,.093,3162172);for(let et=0;et<4;et++){let tt=13+U*et*D/4,ct=q-(q-3.65)*et/4;n(tt,3.501,X,tt,ct,X,.045,3162172),n(tt,3.513,X,tt+U*D/4,ct-(q-3.65)/4,X,.041,3162172),s(tt,3.555,X+.083,.082,.082,.061,5595226)}if(G===0||G===13){let et=G===0?1:-1;n(H,2.314,X,H,3.53,X+et*2.517,.061,3162172),n(H,3.49,X+et*2.517,13,3.49,X+et*2.517,.071,3162172)}}G%3===0&&(e(13,3.29,X,.034,.307,3162172),e(13,3.113,X,.203,.102,3162172),s(13,2.922,X,.339,.417,.339,16773573),e(13,2.717,X,.095,.062,3162172))}for(let G of[-1,1])t(13+G*D,3.601,b,.216,.251,-75.36- -137.61-.312,3162172)}function uh(i){let{frame:t,add:e,box:n,post:s,ball:r,rod:o,solid:a}=i,c=3162944,l=11379607,f=5782829;t(),n(0,-.627,-352,1260,.179,574,7837336),n(13,-.571,-70.95,38.405,1.234,12.192,l),n(13,-.122,-107.46,12.192,.473,60.96,8353899),n(0,-.524,-64.939,488,1.041,.104,7303011);for(let u=0;u<10;u++)for(let p=0;p<20;p++){let h=u%2?1.917:1.913;n(13+(p-9.5)*h,.046,-65.492-u*1.211,h-.016,.044,1.199,[11511445,11971742,11707283,11838872][(u*3+p*7+u*p%7)%4])}for(let u=0;u<182;u++)n(13,.116,-77.147-u*.3347,12.105,.031,.325,[10916984,10456949,11049603,10391673,11048830][(u*13+Math.floor(u/6))%5]);l1(i);for(let u of[-1,1]){let p=13+u*5.776;for(let h=0;h<=14;h++){let m=-77.155-h*4.321;if(s(13+u*5.465,-.676,m,.216,1.591,c),s(p,.605,m,.057,.971,c),r(p,1.1,m,.143,.152,.143,c),h===14)break;let _=h%4===0;for(let g of[.558,1.063])o(p,g,m,p,g,m-(_?2.48:4.321),.039,c);if(_){s(p,.611,m-2.48,.061,.99,c);for(let d=0;d<6;d++)n(13+u*(6.206+d*.223),.051-d*.174,m-3.41,.281,.174,1.749,l);for(let d of[-2.52,-4.27])o(p,1.067,m+d,13+u*7.35,.171,m+d,.045,c);let g=13+u*5.24;s(g,.29,m-1.84,.134,.327,c),s(g,.453,m-1.84,.172,.07,c),a(g,m-1.84,.325,.325)}}for(let h=0;h<2;h++){let m=13+u*(6.76+h*10.566),_=-75.645;a(m,_,.52,.52),s(m,1.731,_,.073,3.362,c),s(m,.496,_,.201,.876,c);for(let[g,d]of[[.975,.24],[3.251,.269],[3.939,.26]])s(m,g,_,d,.122,c);r(m,3.597,_,.472,.596,.472,16773573);for(let g of[-1,1])o(m+.211*g,3.321,_,m+.211*g,3.931,_,.022,c);r(m,4.082,_,.133,.195,.133,c)}for(let h=0;h<4;h++){let m=13+u*(8.24+3.12*h);n(m,.16,-76.475,.602,.196,.505,l),s(m,.434,-76.475,.143,.462,c),s(m,.624,-76.475,.214,.069,c),a(m,-76.475,.613,.532)}for(let h=0;h<4;h++){let m=13+u*(1.8+h*1.595);s(m,.605,-137.658,.061,.974,c)}for(let h of[.558,1.063])o(13,h,-137.658,p,h,-137.658,.038,c);for(let h=0;h<3;h++){let m=13+u*(2.35+h*.86);n(m,.438,-72.092,.844,.741,1.039,f);for(let _ of[-1,1])n(m+_*.358,.437,-72.092,.062,.791,1.073,9991760);a(m,-72.092,.844,1.08)}}hh(i);for(let u=-46;u<=46;u++){let p=u+46,h=u*5.642,m=-190.18-p*19%17*.368,_=1.213+Math.sin(u*46.561)*.831+p%7*.457,g=[10918530,9341819,11447710,8946027,13020565][p%5];n(h,_*.5-.355,m,5.636,_+.57,4.813,g);for(let d of[-1,1])n(h+d*1.41,_+.302,m,3.019,.14,5.12,p%3?7756362:6054751,0,0,-d*.244);if(_>2.35)for(let d=-2;d<=2;d++)n(h+1.09*d,_-.84,m+2.419,.61,.937,.072,c)}t()}function fh({frame:i,display:t,prism:e,box:n,post:s,arch:r,windowBay:o,railing:a,label:c,solid:l,ball:f,add:u,rod:p,sectionName:h}){let m=Math.PI,_=14998730,g=15656917,d=13617076,b=9932155,S=2701628,y=5783088,F=4084561,R=2*m;function T(U,H,k,et,tt,ct,at){i(U,H,k);let At=et*tt,ht=at===1?3.77:4.18,St=at===2?11968129:_,Et=5+ct*ht;n(0,Et/2,-4.36,At,Et,5.4,St),k!==.49&&l(0,-1.41,At,3.19);for(let _t=0;_t<et;_t++){let yt=(_t+.5)*tt-At/2,It=yt-tt/2;n(yt,2.24,-1.58,tt-.37,4.36,.22,y);for(let Tt of[-1,0,1])n(yt+Tt*tt*.285,2.036,-1.427,tt*.261,3.72,.106,F);if(at===1||at===0){(_t%3!==0||at===1)&&Math.abs(U)<69&&t(yt,-1.338,tt-.28,(_t+at)%6),n(yt,3.772,-1.291,tt-.201,.106,.195,y);for(let Tt=-3;Tt<=3;Tt++)n(yt+Tt*tt*.12,4.054,-1.301,.039,.509,.077,y)}if(at===1){n(It,Et*.5,-.112,.613,Et,.52,d);for(let Tt=0;Tt<12;Tt++)n(It,.29+Tt*.378,.035,.855,.359,.684,Tt%4?_:d);n(It,.416,.044,.904,.613,.783,b),n(It,4.492,.03,.974,.236,.835,g);for(let Tt=0;Tt<ct;Tt++){let Ut=5+Tt*ht;n(yt,Ut+1.75,-.48,tt-.4,ht,.53,11774615);for(let L of[-1,0,1]){let z=yt+L*tt*.255;n(z,Ut+1.914,-.18,tt*.227,2.565,.141,S),n(z,Ut+2.51,-.072,tt*.199,1.17,.079,F),n(z,Ut+1.933,-.01,.034,2.475,.124,d),n(z,Ut+1.55,-.01,tt*.213,.063,.089,d),n(z,Ut+.152,-.177,tt*.221,.637,.347,8615777)}n(yt,Ut+.582,-.074,tt-.61,.112,.441,g),n(It,Ut+.872,.147,.149,ht,.137,g)}}else{s(It,2.488,0,.274,4.962,_),s(It,.66,0,.369,1.322,b),s(It,4.61,0,.416,.267,_);for(let Tt=0;Tt<ct;Tt++){let Ut=5+Tt*ht;if(o(yt,Ut+1.82,-1.591,1.92,2.86,y,d,!1),s(It,Ut+ht*.5,0,.198,ht,g),s(It,Ut+.49,0,.297,.979,St),s(It,Ut+2.611,0,.316,.176,St),at===0){if((ct===5?Tt===2:Tt===1)?n(yt,Ut+3.791,-.146,tt,.78,.642,St):r(yt,Ut+2.669,-.145,tt*.5,.648,St,.706),_t%3===1&&Tt<2){let z=1.06+.38*((_t+Tt)%3);n(yt,Ut+3.37-z/2,-.428,tt-.65,z,.048,11968897),n(yt,Ut+3.37-z,-.425,tt-.62,.073,.1,y)}(Tt<2||_t%2===0)&&n(It,Ut+2.527,.01,.566,.079,.585,b),(Tt===0||Tt===3)&&s(It,Ut+.905,.057,.237,.157,g)}if(at===2){for(let L of[-1,1])n(It+L*.302,Ut+3.356,0,.092,1.296,.135,g,0,0,-L*.48);(_t+2*Tt)%5===2&&n(yt,Ut+3.326,.123,tt-.433,1.344,.078,12627340,.114)}a(yt,Ut,.101,tt,St,!0)}}}for(let _t=0;_t<=ct;_t++){if(at===1&&_t>0&&_t!==ct&&_t!==ct-2)continue;let yt=5+_t*ht;n(0,yt-.149,-.706,At+.212,.288,2.296,g),n(0,yt-.393,-.572,At+.129,.138,1.741,b),at===1&&n(0,yt+.067,-.602,At+.47,.115,2.785,_)}if(n(0,Et+.422,-.167,At+.208,.93,.38,St),n(0,Et+.927,-.167,At+.319,.147,.66,g),at===2)for(let _t=0;_t<et;_t++){let yt=(_t+.5)*tt-At/2;n(yt,Et+.478,.054,2.65,.438,.049,b);for(let It=-2;It<=2;It++)n(yt+It*.523,Et+.474,.105,.096,.538,.18,_)}}let N=.49,E=43.56;e([[23.2,-44.4],[64,-44.4],[64,-18.8],[25.81,1.4],[23.2,-.92]],0,25.92,d),T(21.41,-22.62,-m/2,11,3.96,5,0),T(25.81+Math.cos(N)*E/2,3.42-Math.sin(N)*E/2,N,11,3.96,5,0),T(25.81+Math.cos(N)*(E+18),3.42-Math.sin(N)*(E+18),N,9,4,4,2),e([[63,-44.4],[94,-44.4],[94,-36.02],[63,-19.52]],0,21.58,d),i(42,-44.22,m);for(let U=-4;U<=4;U++)for(let H=0;H<6;H++)o(U*4.12,2.226+H*4.261,.365,1.973,2.702,y,_,!1);let M=4.4;for(let U=0;U<3;U++){let H=-(U+.5)*m/6,k=M*Math.cos(m/12),et=2*M*Math.sin(m/12);i(25.81+Math.sin(H)*k,-.98+Math.cos(H)*k,H),l(0,-.553,et,1.46),n(0,12.941,-2.386,et,25.91,1.36,d),n(0,2.31,-1.528,et-.032,4.62,.282,F),t(0,-1.346,et-.08,1);for(let tt=0;tt<6;tt++){let ct=tt===0?.063:5+4.18*(tt-1);if(n(0,ct-.115,-.654,et+.187,.31,2.24,g),tt>0){if(n(0,ct-.365,-.543,et+.128,.19,1.68,d),a(0,ct,.155,et,g,!0),tt===3)n(0,ct+3.731,-.093,et,.88,.429,g);else if(tt>=4){for(let at of[-1,1])r(at*et*.25,ct+2.705,-.097,et/4,.429,g,1.53);s(0,ct+1.336,0,.094,2.683,g),s(0,ct+2.648,0,.151,.131,_),s(0,ct+.517,0,.125,.854,d)}else r(0,ct+2.562,-.097,et/2,.429,g,1.125);n(0,ct+3.897,-.144,et+.05,.526,.43,_),o(0,ct+1.92,-1.638,1.376,2.81,y,b,!1);for(let at of[-1,1]){n(at*.866,ct+1.921,-1.468,.283,2.772,.127,3428425);for(let At=0;At<14;At++)n(at*.866,ct+.684+At*.19,-1.396,.244,.101,.066,2439476,-.48)}}s(-et/2,ct+(tt?1.414:2.42),0,tt?.136:.173,tt?2.85:4.84,g),s(-et/2,ct+.222,0,.217,.448,d),s(-et/2,ct+(tt?2.719:4.004),0,.224,.18,d)}for(let tt of[.251,.433,3.848,4.034,4.891,5.014,17.413,25.87])s(-et/2,tt,0,.283,.126,g);n(0,4.37,.031,et+.087,.943,.42,5523768),c(0,4.369,.265,et+.087,.861,"CANADIAN  PACIFIC",4800307,g,0,!1,!1,[2-U,3]);for(let tt of[4.894,17.466,25.899])n(0,tt,-.51,et+.24,.218,2.109,g);a(0,25.948,0,et,_,!0)}i(25.81,3.42,.49);for(let U of[0,11.88,27.72]){s(U,12.972,.344,.068,25.875,4868416);for(let H=.8;H<25;H+=3.15)s(U,H,.344,.096,.148,6773577)}n(4.467,4.37,-.12,8.96,.91,.217,4800307),c(4.467,4.37,.013,8.801,.79,"CANADIAN  PACIFIC",4800307,g);for(let U=1;U<9;U++)l(3.96*U,-1.21,3.74,1.65);i(),n(-19,8.74,33.42,40.431,17.5,21.11,_),l(-19,33.42,40.431,21.11),T(-21,20,m,10,4,3,0),T(3,34,m/2,5,4,3,0);for(let[U,H,k,et]of[[3,34,m/2,5],[-21,20,m,10]]){i(U,H,k);for(let tt=0;tt<et;tt++){let ct=(tt+.5-et/2)*4;r(ct,3.247,-.208,1.759,.697,d,.927);for(let at=0;at<9;at++)n(ct-2,.271+.357*at,0,.752,.345,.71,_);n(ct-2,3.203,.067,.961,.191,.923,14866373);for(let at of[-1,1])s(ct+at*1.703,6.323,.133,.115,2.62,g);n(ct,9.077,.125,4.04,.195,.856,g);for(let at of[9.388,13.578])n(ct-2,at+2.051,.139,.492,4.134,.619,d)}}i(1,22,3*m/4),l(0,-.65,5.66,1.4),n(0,8.64,-2.12,5.74,17.28,1.71,d);for(let U of[0,5,9.18,13.36]){o(0,U+2.09,-1.253,2.68,3.49,y,d,!1);let H=U+(U===0?3.11:2.55);U!==9.18?r(0,H,-.18,1.72,.68,_,.91):n(0,U+3.76,-.222,3.62,.866,.59,_);for(let k of[-1,1])n(k*2.24,U+2.12,-.146,1.132,4.387,.767,_),s(k*1.69,U+1.53,.177,.17,3.09,g),s(k*1.69,H-.072,.177,.262,.197,g),U>0&&s(k*1.43,U+1.78,.107,.117,3.584,g);U>0&&a(0,U,.107,3.42,g,!0)}for(let U of[4.93,9.13,13.33,17.46])n(0,U,-.653,5.99,.301,2.493,g);n(0,19.12,-1.615,5.37,3.448,4.197,_);for(let U of[-1,1]){o(1.12*U,19.115,.538,1.455,1.78,S,d,!1);for(let H=0;H<3;H++)n((.69+H*.756)*U,20.678,.643,.241,.516,.807,d)}for(let[U,H,k]of[[20.97,6.1,.33],[21.47,4.87,.81],[21.997,4.95,.22],[22.55,3.54,1],[23.156,3.75,.21]])n(0,U,-1.636,H,k,H*.87,g);s(0,24.8,-1.66,.047,3.354,S),i(),n(48,17.631,44,44,35.27,42,12366497),l(48,44,44,42),T(23,44,-m/2,10,4,8,1),T(47,20,m,10,4,8,1),i(25,22,-3*m/4),l(0,-.58,5.66,1.49),n(0,17.58,-2.019,5.715,35.16,1.101,d);for(let U=0;U<9;U++){let H=U?5+3.77*(U-1):.132;if(o(0,H+1.71,-1.372,3.94,2.961,S,b,!1),n(0,H-.119,-.671,5.96,.252,2.439,g),U&&(n(0,H+.35,.214,5.754,.725,.239,_),n(0,H+.753,.214,5.863,.106,.341,g),U===1||U===7))for(let k=-11;k<=11;k++)n(k*.22,H+.37,.336,.126,.126,.03,b,0,0,m/4);for(let k of[-1,1])if(n(k*2.702,H+1.909,-.37,.514,3.975,.877,d),!U)for(let et=0;et<11;et++)n(k*2.65,.319+et*.405,-.13,.694,.39,.713,_)}n(0,35.35,-.443,6.03,.332,2.458,g),i(23,20),c(9.9,4.069,-.377,11.481,.9,"GLOUCESTER  BUILDING",S,g,m),c(-.396,4.069,10,11.013,.9,"GLOUCESTER  HOTEL",S,g,-m/2),c(-.42,3.124,4.26,2.62,.5,"PEDDER  STREET",g,S,-m/2),c(4.55,3.124,-.42,3.257,.5,"DES VOEUX ROAD C.",g,S,m);let D=30.25,J=27.25;i(D,J);for(let[U,H,k,et]of[[36,9,4,d],[40,7.86,6.2,_],[43.31,8.22,.51,d],[43.91,6.89,.75,b]])n(0,U,0,H,k,H,et);u(new Fe(3.05,4.567,2.652,4,1,!1,m/4),8550502,0,45.536,0,1,1,1),s(0,47.282,0,.079,1.22,S);let G=new Ce(1.524,.069,6,48),X=new ns(1.522,48),q=["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"];for(let U=0;U<4;U++){i(D,J,U*m/2);for(let H of[-1,1]){n(H*3.722,40.413,3.939,.226,5.397,.163,g);for(let k=0;k<3;k++)n(H*(.623+k*.421),45.635,2.653,.152,1.761,.141,S,-.386)}u(G,S,0,40.26,4.078,1,1,1),u(X,g,0,40.26,4.036,1,1,1);for(let H=0;H<12;H++){let k=H*m/6;c(1.216*Math.sin(k),40.26+1.216*Math.cos(k),4.06,.419,.369,q[H],g,S,0,!1,!1)}p(0,40.26,4.148,-.562,40.708,4.148,.069,S),p(0,40.26,4.148,.861,39.551,4.148,.049,S),f(0,40.26,4.15,.19,.19,.19,S)}for(let[U,H,k,et,tt]of[[-19,33.42,17.55,40.42,21.11],[48,44,35.31,43.96,41.87]]){i(U,H),n(0,k+.027,0,et,.069,tt,9537141);for(let ct of[-1,1])n(ct*(et/2-.115),k+.43,0,.245,.83,tt,d),n(0,k+.43,ct*(tt/2-.115),et,.83,.245,d);for(let ct=-Math.floor(et/4.74);ct<=Math.floor(et/4.74);ct++)n(ct*2.37,k+.071,0,.028,.03,tt-.43,b);for(let ct of[-1,1]){n(ct*10.44,k+.768,3.21,5.65,1.49,9.95,d);for(let at of[-1,1])n(ct*10.44+at*1.46,k+1.827,3.21,3.116,.096,10.21,7760733,0,0,-at*.22);for(let at=0;at<4;at++)n(ct*10.44+2.829,k+.894,.203+at*1.956,.058,.68,1.44,S);n(ct*12.46,k+1.155,-8.91,1.423,2.266,1.164,b),n(ct*12.46,k+2.26,-8.91,1.638,.184,1.371,_)}}h("harbour"),uh({frame:i,add:u,box:n,post:s,ball:f,rod:p,solid:l}),lh({frame:i,add:u}),h("backdrop");for(let U of[-1,1]){let H=U<0?-76:93;for(let k of[-22,42])U>0&&k<0||(i(),n(H,10.81,k,44,21.62,41,d),T(H,k<0?1:20,k<0?0:m,11,4,4,2))}i();for(let U of[-1,1])for(let H=0;H<4;H++){let k=14+3.4*(H%3);for(let et of[-19,39])n(U*(123+H*19),k/2,et,18.91,k,38,9997955),n(U*(123+H*19),k,et,19.51,.7,38.74,_)}for(let U of[-1,1])i(),n(13+U*71,11.11,77,39,22.22,24,d),T(13+U*71,90,0,10,4,4,2);i(),n(114,11.44,-35,17,22.88,54,12498597);for(let U of[-1,1]){for(let H=0;H<7;H++){i(13+U*(80+H*17.8),0);for(let k of[72.76,117.83]){let et=13+(H*7+Math.floor(k)+3*U)%6*2.537;n(0,et/2,k,17.81,et,26.206,H%2?d:b),n(0,et,k,18.14,.62,26.75,g);let tt=k>100?-1:1;for(let ct=5.15;ct<et-1;ct+=3.56)for(let at=-6;at<=6;at+=3)n(at,ct,k+tt*13.142,1.68,2.45,.186,F)}}i();for(let H=0;H<9;H++){let k=U*(127.3+8.73*H),et=11+2.618*((H+3)%5);n(k,et/2,-29,8.74,et,50.22,d),n(k,et,-29,8.995,.49,50.46,_);for(let tt=4.556;tt<et;tt+=3.742)for(let ct of[-2.39,0,2.39])n(k+ct,tt,-3.78,1.21,2.33,.246,F)}}i();for(let U of[-1,1])for(let H=-3;H<=5;H++){let k=18+4.36*((H+4)%3),et=35+19.612*H,tt=U*(214+Math.sin(H*2.4)*9);n(tt,k/2,et,25,k,20.14,11050378);for(let ct=5.5;ct<k;ct+=3.46)for(let at=-8;at<=8;at+=3.46)n(tt-U*12.51,ct,et+at,.184,2.177,1.92,b)}h("street"),i()}function dh(i){let t=Math.PI,e=2*t,n=1936,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,r=[],o=new Map,a=new Map,c="street",l=[],f=new gi,u=new Fe(.5,.5,1,10),p=new ei(.5,16,10),h=new Fe(.08,.5,1,6,1,!0),m=new ei(.5,8,5),_=new pe,g=new pe,d=new Ie,b=new K(0,1,0);function S(mt=0,Mt=0,Rt=0){_.makeRotationY(Rt).setPosition(mt,0,Mt)}let y=new Set([5716007,5783088,5848108,6768946,5325107,5322791,5782829]),F=new Set([11769177,12170148,10783064,9598033,12293472]);function R(mt,Mt,Rt,ut,st,pt,Ft,Ht,vt=null){let Jt=mt.userData.surface||(mt.attributes.color?"STONE_RING":Mt===12170394||Mt===10850166?"CERAMIC":Mt===10048318?"BRICK":Mt===16773573?"LAMP":At.has(Mt)?"PANE":Mt===11643552?"RAIL":Mt===7837336?"SEA":y.has(Mt)?"TIMBER":F.has(Mt)?"METAL":"STONE");g.compose(new K(Rt,ut,st),vt||d.identity(),new K(pt,Ft,Ht)).premultiply(_);let kt=Math.max(pt,Ft,Ht),$=mt===m||mt===f&&kt<.26||mt===u&&pt<.05&&kt<1.1,gt=$?24:48,Xt=mt===f||mt===u||mt===m||c==="people"?Math.floor((g.elements[12]+8)/gt)+","+Math.floor((g.elements[14]+6)/gt):"",te=[Jt,mt.id,c==="people"?"p":c==="harbour"?"h":"c",Xt,$].join("/");o.has(te)||o.set(te,{shape:mt,kind:Jt,section:c,small:$,matrices:[],colors:[]});let{matrices:w,colors:Z}=o.get(te);w.push(g.clone()),Z.push(new ee(Mt))}function T(mt,Mt,Rt,ut,st,pt,Ft,Ht=0,vt=0,Jt=0){R(f,Ft,mt,Mt,Rt,ut,st,pt,Ht||vt||Jt?d.setFromEuler(new Ze(Ht,vt,Jt)):null)}let N=new Fe(.5,.5,1,20);function E(mt,Mt,Rt,ut,st,pt){R(ut>.18&&st>1.05?N:u,pt,mt,Mt,Rt,ut*2,st,ut*2)}function M(mt,Mt,Rt,ut,st,pt,Ft){R(Math.max(ut,st,pt)<.31?m:p,Ft,mt,Mt,Rt,ut,st,pt)}function D(mt,Mt,Rt,ut,st,pt,Ft,Ht){let vt=new K(ut-mt,st-Mt,pt-Rt),Jt=vt.length();Jt>1e-4&&R(u,Ht,(mt+ut)/2,(Mt+st)/2,(Rt+pt)/2,Ft*2,Jt,Ft*2,d.setFromUnitVectors(b,vt.normalize()))}function J(mt,Mt,Rt,ut){S();let st=new $e(mt.map(([Ft,Ht])=>new wt(Ft,-Ht)));st.closePath();let pt=new pn(st,{depth:Rt,bevelEnabled:!1});R(pt,ut,0,Mt,0,1,1,1,new Ie().setFromAxisAngle(new K(1,0,0),-t/2))}function G(mt,Mt,Rt,ut){let st=_.elements,pt=st[0]*mt+st[8]*Mt+st[12],Ft=st[2]*mt+st[10]*Mt+st[14],Ht=(Math.abs(st[0])*Rt+Math.abs(st[8])*ut)/2,vt=(Math.abs(st[2])*Rt+Math.abs(st[10])*ut)/2;r.push([pt-Ht,Ft-vt,pt+Ht,Ft+vt])}function X(mt,Mt,Rt){let ut=document.createElement("canvas");ut.width=mt,ut.height=Mt,Rt(ut.getContext("2d"),mt,Mt);let st=new Er(ut);return st.colorSpace=ke,st.anisotropy=4,st}let q=2307636,U=11769177,H=5716007,k=1856329,et=10694689,tt=16771255,ct=16774359,at=2704201,At=new Set([at,3687236,4809066,4084561,2111030,5731189,2307896,5006953]);function ht(mt){return Mi("LETTERING",mt)}function St(mt,Mt,Rt,ut,st,pt,Ft=0){let Ht=new be(new Mn(ut,st),pt.isMaterial?pt:ht(pt));return Ht.position.set(mt,Mt,Rt),Ht.rotation.y=Ft,Ht.applyMatrix4(_),Ht.receiveShadow=!0,i.add(Ht),Ht}function Et(mt,Mt,Rt,ut,st,pt,Ft,Ht,vt=0,Jt=!1,kt=!0,$=null){if(!pt.trim())return;let gt=Jt?128:$?1024:512,Xt=Math.min(1024,Math.max(72,Math.round(gt*st/(ut*($?$[1]:1))))),te=nt=>"#"+nt.toString(16).padStart(6,"0"),w=[gt,Xt,pt,Ft,Ht,kt].join("/");a.has(w)||a.set(w,ht(X(gt,Xt,(nt,rt,Q)=>{nt.fillStyle=te(Ft),nt.fillRect(0,0,rt,Q),nt.strokeStyle=nt.fillStyle=te(Ht);let Ct=Math.min(rt,Q)*.07;kt&&(nt.lineWidth=Ct*.24,nt.strokeRect(Ct,Ct,rt-2*Ct,Q-2*Ct)),nt.textAlign="center",nt.textBaseline="middle",nt.font="bold "+Math.round(Jt?Math.min(rt*.76,Q*.82/pt.length):Q*.69)+'px Georgia,"Noto Serif CJK HK","PMingLiU",serif',Jt?Array.from(pt).forEach((Vt,qt)=>nt.fillText(Vt,rt/2,Q*(.09+.82*(qt+.5)/pt.length),rt*.8)):nt.fillText(pt,rt/2,Q*.54,rt*.9)})));let Z=St(mt,Mt,Rt,ut,st,a.get(w),vt);if($){let nt=Z.geometry.attributes.uv;for(let rt=0;rt<nt.count;rt++)nt.setX(rt,(nt.getX(rt)+$[0])/$[1])}}function _t(mt,Mt,Rt,ut){return X(1024,1024,(st,pt,Ft)=>{st.fillStyle="#645e53",st.fillRect(0,0,pt,Ft);let Ht=pt/mt,vt=Ft/Mt;for(let kt=0;kt<Mt;kt++)for(let $=-1;$<mt;$++){let gt=($+.5*(kt%2))*Ht,Xt=kt*vt,te=Math.round(Rt+(s()-.5)*ut);st.fillStyle="rgb("+te+","+(te-6)+","+(te-14)+")",st.fillRect(gt+1,Xt+1,Ht-1.8,vt-1.8),st.fillStyle="#ffffff33",st.fillRect(gt+1,Xt+1,Ht-2,1.3),st.fillStyle="#191a172f",st.fillRect(gt+1,Xt+vt-2,Ht-2,1.5)}let Jt=st.getImageData(0,0,pt,Ft);for(let kt=0;kt<Jt.data.length;kt+=4){let $=(s()-.5)*27;for(let gt=0;gt<3;gt++)Jt.data[kt+gt]+=$}st.putImageData(Jt,0,0)})}function yt(mt,Mt,Rt,ut,st,pt,Ft,Ht){pt.wrapS=pt.wrapT=Un,pt.repeat.set(Ft,Ht);let vt=new be(new Mn(Rt,ut),Mi(st===0?"ROAD":"WALK",pt));vt.rotation.x=-t/2,vt.position.set(mt,st,Mt),vt.receiveShadow=!0,i.add(vt)}let It=_t(39,68,142,26),Tt=_t(8,10,181,24);yt(0,60,488,250,0,It,46.768,24.017),S();let Ut=Math.tan(.49),L=mt=>5.5-Ut*(mt-25.81),z=mt=>-4.41-Ut*(mt-50.7),C=[[[-122,-52.5],[5.5,-52.5],[5.5,3.92],[4.8,4.5],[-122,4.5]],[[19,-52.5],[112,-52.5],[112,L(112)],[25.81,5.5],[20.6,5.5],[19,3.89]],[[47.04,-1.77],[50.7,-4.41],[108,z(108)],[108,5.68],[50.6,5.68],[47.04,3.397]],[[-122,17.5],[4.96,17.5],[5.5,18.15],[5.5,91.21],[4.51,92.11],[-122,92.11]],[[20.5,18.15],[21.13,17.5],[122,17.5],[122,92.11],[21.56,92.11],[20.5,91.21]],[[-122,102.825],[122,102.825],[122,130],[-122,130]]];for(let mt of C){let Mt=new $e(mt.map(([pt,Ft])=>new wt(pt,-Ft)));Mt.closePath();let Rt=new Dr(Mt),ut=Rt.attributes.position;for(let pt=0;pt<ut.count;pt++)Rt.attributes.uv.setXY(pt,ut.getX(pt)/6,ut.getY(pt)/6);Tt.wrapS=Tt.wrapT=Un;let st=new be(Rt,Mi("WALK",Tt));st.rotation.x=-t/2,st.position.y=.132,st.receiveShadow=!0,i.add(st);for(let pt=0;pt<mt.length;pt++){let[Ft,Ht]=mt[pt],[vt,Jt]=mt[(pt+1)%mt.length],kt=Math.hypot(vt-Ft,Jt-Ht),$=Math.ceil(kt/1.357);if(!(Math.min(Math.abs(Ft),Math.abs(vt))>110)){S(Ft,Ht,Math.atan2(Ht-Jt,vt-Ft));for(let gt=0;gt<$;gt++)T(kt*(gt+.5)/$,.072,0,kt/$-.014,.153,.168,11905945)}}}S();for(let mt of[8.18,11.14])for(let Mt of[-.54,.54])T(0,.008,mt+Mt,218,.013,.148,6051152),T(0,.014,mt+Mt-.042,218,.01,.035,3159343),T(0,.017,mt+Mt+.017,218,.014,.071,11643552);let it=new Map;function V(mt,Mt,Rt,ut,st,pt,Ft=1){if(!it.has(ut)){let Ht=new $e;Ht.moveTo(-ut,0);for(let vt=0;vt<=20;vt++){let Jt=t*vt/20;Ht.lineTo(-ut*Math.cos(Jt),ut*Math.sin(Jt))}Ht.lineTo(ut,ut+.28),Ht.lineTo(-ut,ut+.28),Ht.closePath(),it.set(ut,new pn(Ht,{depth:1,bevelEnabled:!1}))}R(it.get(ut),pt,mt,Mt,Rt-st/2,1,Ft,st)}function A(mt,Mt,Rt,ut,st,pt,Ft,Ht){T(mt,Mt,Rt,ut+.29,st+.32,.16,Ft),T(mt,Mt,Rt+.095,ut+.08,st+.09,.12,H),T(mt,Mt,Rt+.167,ut,st,.03,at),T(mt,Mt+st*.21,Rt+.187,ut-.06,st*.53,.01,4809066),T(mt,Mt,Rt+.203,.065,st,.065,pt);for(let vt of[-.19,.24])T(mt,Mt+st*vt,Rt+.2,ut,.052,.06,pt);if(T(mt,Mt-st*.5-.105,Rt+.16,ut+.48,.15,.46,Ft),T(mt,Mt+st*.5+.14,Rt+.12,ut+.38,.14,.36,Ft),Ht)for(let vt of[-1,1]){let Jt=mt+vt*ut*.714;T(Jt,Mt,Rt+.13,ut*.38,st,.15,pt);for(let kt=-5;kt<=5;kt++)T(Jt,Mt+st*kt/12,Rt+.214,ut*.325,.042,.043,1650219)}}function I(mt,Mt,Rt,ut,st,pt){T(mt,Mt+.88,Rt,ut,.1,.15,st),T(mt,Mt+.12,Rt,ut,.13,.15,st);let Ft=Math.round(ut/(pt?.29:.21));for(let Ht=0;Ht<Ft;Ht++){let vt=mt+ut*((Ht+.5)/Ft-.5);T(vt,Mt+.5,Rt,pt?.098:.036,.75,pt?.12:.04,st),pt&&R(h,st,vt,Mt+.45,Rt,.22,.43,.22)}}let O=sh({box:T,rod:D,panel:St,texture:X}),B={frame:S,display:O,prism:J,box:T,add:R,post:E,ball:M,rod:D,arch:V,label:Et,solid:G,cone:h,windowBay:A,railing:I,sectionName:mt=>c=mt};ch(B),fh(B),oh(B),rh(B);let x=new Ce(.166,.013,8,36),v=new Fe(1.13,1.13,8.32,32,1,!1,-t/2,t),P=10783064;function W(mt,Mt,Rt,ut,st){S(mt,Mt,t/2),G(0,0,2.18,8.65);let pt=1648674,Ft=15120742,Ht=15850676;T(0,.36,0,1.78,.43,6.94,pt);for(let vt of[-1,1])for(let Jt=-2;Jt<=2;Jt++)T(vt*.91,.29,Jt*.88,.103,.217,.76,3091489);for(let vt of[-2.2,2.2])for(let Jt of[-1,1])D(Jt*.45,.34,vt,Jt*.63,.34,vt,.33,1843229),T(Jt*.86,.33,vt,.12,.18,1.65,q);for(let vt of[-1,1])for(let Jt=0;Jt<10;Jt++){let kt=(Jt-4.5)*.787;if(T(vt*1.065,3.981,kt,.058,.094,.698,5782829),Jt===1||Jt===5||Jt===6){let $=.11+Jt%3*.112;T(vt*1.08,3.97-$/2,kt,.03,$,.653,13809804),T(vt*1.085,3.97-$,kt,.045,.033,.674,6768946)}}T(0,.85,0,2.09,.81,7.95,ut),T(0,1.72,0,1.94,1.12,7.85,at),T(0,2.61,0,2.12,.99,7.98,ut),T(0,3.62,0,1.99,1.08,7.96,at),T(0,4.22,0,2.21,.17,8.31,H),R(v,12889992,0,4.295,0,1,1,.188,d.setFromAxisAngle(new K(1,0,0),-t/2));for(let vt=-4;vt<=4;vt++)T(.226*vt,4.31+.211*Math.sqrt(1-(vt*.2)**2),0,.026,.014,8.308,8612170);T(0,4.538,0,.61,.059,5.7,7695701);for(let vt=-2;vt<=2;vt++)T(0,4.615,vt*1.12,.472,.134,.39,5719344);for(let vt of[.53,1.13,2.23,2.36,3.06,4.12])T(0,vt,0,2.16,vt===2.23?.11:.051,8.09,vt===2.23?pt:Ft);for(let vt of[-1,1]){for(let kt=0;kt<10;kt++){let $=(kt-4.5)*.787;for(let gt of[1.66,3.61])T(vt*1.008,gt,$,.058,1,.74,Ht),T(vt*1.042,gt,$,.024,.89,.654,2307896),T(vt*1.057,gt+.22,$,.016,.39,.65,5006953),T(vt*1.07,gt+.01,$,.034,.049,.72,H),T(vt*1.064,gt,$+.36,.075,1.04,.063,ut);T(vt*1.057,.84,$,.023,.47,.7,kt%2?ut:1723964),T(vt*1.067,2.7,$,.02,.62,.017,pt);for(let gt of[-.307,.307]){T(vt*1.079,.84,$+gt,.028,.478,.02,7953465);for(let Xt of[.64,1.03,2.418,3.019])M(vt*1.078,Xt,$+gt,.024,.028,.028,P)}if(kt===0||kt===9){T(vt*1.086,1.4,$,.053,1.664,.69,1516318);for(let gt of[-1,1])T(vt*1.12,1.402,$+gt*.31,.045,1.69,.045,Ht),E(vt*1.153,1.28,$+gt*.268,.019,1.44,U);for(let gt=0;gt<3;gt++)T(vt*(1.151-.021*gt),.38+.178*gt,$,.115,.053,.719,8480843);for(let gt=0;gt<6;gt++)T(vt*1.12,.976+.067*gt,$,.035,.033,.65,11174737)}}for(let kt of[-1,1])T(vt*1.025,2.33,kt*3.935,.12,3.75,.138,ut),E(vt*1.116,1.28,kt*3.69,.027,1.88,U);Et(vt*1.083,2.695,0,6.6,.59,"\u9999 \u6E2F \u96FB \u8ECA    HONG KONG TRAMWAYS",ut,tt,vt*t/2,!1,!1);let Jt=vt<0?t:0;for(let kt of[1.67,3.62]){for(let $=-1;$<=1;$++)T($*.66,kt,vt*4,.65,1,.096,Ht),T($*.66,kt,vt*4.06,.56,.86,.05,2111030),T($*.66,kt+.21,vt*4.094,.55,.36,.026,5731189),T($*.66,kt+.02,vt*4.116,.59,.05,.038,H),T($*.66+.31,kt,vt*4.08,.052,1.04,.08,ut);T(0,kt-.48,vt*4,2.18,.066,.32,Ht)}for(let kt=-8;kt<=8;kt++)T(kt*.117,.832,vt*3.98,.012,.52,.04,pt);T(0,2.7,vt*4.04,2.04,.647,.158,ut),Et(0,2.71,vt*4.135,1.89,.53,st,1386019,ct,Jt),T(0,4.739,vt*3.99,.7,.478,.13,H),Et(0,4.739,vt*4.065,.67,.439,""+Rt,tt,pt,Jt),Et(vt*.63,.85,vt*4.007,.48,.32,""+Rt,ut,tt,Jt,!1,!1),D(0,.834,vt*4,0,.834,vt*4.16,.199,U),D(0,.834,vt*4.16,0,.834,vt*4.196,.155,16773573),R(x,U,0,.834,vt*4.195,1,1,1);for(let kt=-2;kt<=2;kt++)D(.049*kt,.733,vt*4.201,.049*kt,.943,vt*4.201,.004,12229216);for(let kt of[-1,1]){E(kt*.985,1.84,vt*4.086,.036,2.567,ut),D(kt*.955,2.167,vt*4,kt*1.281,2.067,vt*4.264,.016,q),M(kt*1.281,2.021,vt*4.28,.134,.229,.056,q);for(let $=0;$<4;$++)T(kt*.703,2.24+.037*$,vt*4.079,.473,.015,.051,4931373);for(let $ of[.562,1.1,2.373,3.054])for(let gt=0;gt<7;gt++)M(kt*(.1+.134*gt),$,vt*4.057,.023,.023,.026,P)}T(0,.441,vt*4.06,2.21,.134,.26,pt);for(let kt=-6;kt<=6;kt++)D(kt*.144,.334,vt*4.01,kt*.144,.127,vt*4.43,.021,q);T(0,.13,vt*4.434,1.94,.07,.09,q);for(let kt of[1.36,1.5])T(0,kt,vt*4.145,2.02,.027,.03,U)}T(0,4.56,.7,.54,.23,1.1,q),D(0,4.66,1,0,6.03,-2.92,.041,q),D(0,6.03,-2.92,0,4.39,-4.086,.01,q),D(0,4.7,.32,0,5.36,-1.01,.029,q),D(-.13,6,-2.92,.13,6,-2.92,.084,q)}W(-17.3,8.18,28,1985340,"\u4E2D \u74B0  CENTRAL"),W(54,11.14,16,3163193,"\u897F \u74B0  WESTERN"),S();for(let mt of[8.18,11.14])D(-99,5.984,mt,97,5.984,mt,.007,6316123);for(let mt of[-76,-56,-34,-15,5.04,21,41,61,81]){for(let Rt of[-1,1]){let ut=mt===21&&Rt<0,st=ut?18.9:mt,pt=ut?6.55:Rt===-1?st>50?5.117:4.078:17.931;if(!(st===5.04&&Rt<0||st===41&&Rt<0)){G(st,pt,.341,.341),E(st,3.945,pt,.074,7.83,q);for(let[Ft,Ht,vt]of[[.27,.262,.48],[.812,.18,.746],[1.24,.206,.114],[1.364,.141,.196],[5.721,.12,.23],[6.105,.115,.255],[7.498,.136,.15]])E(st,Ft,pt,Ht,vt,q);if(M(st,7.846,pt,.176,.299,.176,q),ut){E(st,.053,pt,.548,.119,11905945);for(let Ft=0;Ft<4;Ft++)E(st,.174+Ft*.113,pt,.305-Ft*.015,.114,q);E(st,7.981,pt,.055,3.96,q);for(let Ft of[-1,1])D(st,9.694,pt,st+.319*Ft,9.573,pt+.153,.048,q),D(st+.337*Ft,9.602,pt+.152,st+.604*Ft,9.469,pt+.25,.166,8550761),M(st+.603*Ft,9.395,pt+.237,.33,.249,.33,ct)}else D(st,7.513,pt,st,6.694,pt-Rt*1.188,.03,q),D(st,6.657,pt,st,6.657,pt-Rt*1.242,.051,q),R(h,q,st,6.575,pt-Rt*1.21,.56,.218,.56),M(st,6.35,pt-Rt*1.21,.324,.366,.324,ct)}}let Mt=Rt=>mt===21?18.9+(Rt-6.55)*2.1/(17.931-6.55):mt;for(let[Rt,ut,st,pt]of[[mt===21?6.55:mt===41?3.12:mt>50?5.117:4.078,8.18,6.242,6.01],[8.18,11.14,6.01,6.01],[11.14,17.931,6.01,6.242]])D(Mt(Rt),st,Rt,Mt(ut),pt,ut,.01,q)}S(),E(41,3.097,3.12,.062,6.23,q),E(41,.546,3.12,.141,1.091,q),G(41,3.12,.29,.29);let ot=new Ce(.45,.027,6,32),Y=new Fe(.543,.543,1.1,22,1,!0,0,Math.PI*.65),Lt=new Ce(.535,.016,6,22,Math.PI*.65);function ft(mt,Mt,Rt){S(mt,Mt,Rt),G(0,.49,1.4,2.94);for(let ut of[-1,1]){let st=ut*.62;R(ot,q,st,.48,0,1,1,1,d.setFromAxisAngle(b,t/2));for(let pt=0;pt<14;pt++)D(st,.48,0,st,.48+.44*Math.sin(pt*e/14),.44*Math.cos(pt*e/14),.009,q);D(st,.48,0,st*.63,.19,1.99,.036,H),D(st*.77,.661,.54,st*.76,1.87,-.29,.025,U),T(st*.77,.975,.074,.065,.23,.87,et)}D(-.69,.48,0,.69,.48,0,.052,q),T(0,.67,0,1,.28,1.01,H),T(0,.856,0,.92,.18,.8,et),T(0,1.17,-.41,.98,.78,.1,7483173,-.1);for(let ut of[-1,1])T(.443*ut,1.17,-.474,.04,.71,.043,11173969,-.1),D(ut*.63,.49,0,ut*.535,1.53,-.46,.023,U),D(ut*.496,1.03,-.39,ut*.509,1.91,.38,.016,q),D(ut*.499,.99,-.41,ut*.52,1.856,.051,.016,q);for(let ut of[.87,1.42])T(0,ut,-.47+(1.22-ut)*.115,.914,.044,.058,U);for(let ut of[-1,1]){D(ut*.642,.48,0,ut*.705,.48,0,.083,U);for(let st=0;st<5;st++)D(ut*.49,1.02,.34-st*.137,ut*.5,1.28,.34-st*.137,.014,H);T(ut*.491,1.291,.06,.079,.069,.782,H)}for(let ut=-3;ut<=3;ut++)T(.121*ut,.948,.012,.022,.018,.65,7679522);Et(0,1.15,-.49,.49,.202,"H.K.  "+(271+Math.round(Math.abs(mt*7+Mt))),3680800,tt,t),R(Y,3156259,0,1.408,.036,1,1,1,d.setFromEuler(new Ze(t,0,-t/2)));for(let ut=-2;ut<=2;ut++)R(Lt,6509116,ut*.259,1.408,.036,1,1,1,d.setFromEuler(new Ze(0,t/2,0)));T(0,1.816,.476,1.12,.083,.15,3945776);for(let ut=-7;ut<=7;ut++)M(.07*ut,1.767,.52,.075,.095,.038,4601129);T(0,.43,.77,.92,.073,.49,H)}ft(6.65,-9.24,t-.17),ft(17.85,-10.764,.117),ft(-9.47,5.803,1.44),ft(6.634,32.468,t-.16),S();let lt=X(128,128,mt=>{let Mt=mt.createRadialGradient(64,64,1,64,64,64);Mt.addColorStop(0,"#1d1005db"),Mt.addColorStop(.56,"#1d100568"),Mt.addColorStop(1,"#1d100500"),mt.fillStyle=Mt,mt.fillRect(0,0,128,128)}),Dt=new Bn({map:lt,transparent:!0,opacity:.78,depthWrite:!1});function xt(mt,Mt,Rt,ut,st){let pt=new be(new Mn(Rt,ut),Dt);pt.rotation.x=-t/2,pt.position.set(mt,st,Mt),i.add(pt)}xt(-17.3,8.18,13,4.3,.032),xt(54,11.14,13,4.3,.032);for(let[mt,Mt]of[[6.65,-9.24],[17.85,-10.764],[-9.47,5.803],[6.634,32.468]])xt(mt,Mt,2.78,3.4,.033);xt(2,-20,5,79,.151),xt(-20,2,79,5,.151);for(let[mt,Mt,Rt]of[[6.34,48.7,3.19],[19.62,68.2,-.07],[7.23,88.21,2.17],[35.75,5.329,1.76],[46.23,-6.051,2.14],[19.52,86.171,.31]])ft(mt,Mt,Rt),xt(mt,Mt,2.636,3.19,.033);c="traffic";let Pt=1973531,Gt=12170148,Kt=2040866,Wt=new Ce(.316,.081,10,28),ae=new Ce(.229,.016,6,28),ne=new Ce(.45,.047,7,30,Math.PI*.988),he=new Ie().setFromAxisAngle(b,t/2),j=new $e;j.moveTo(-1.904,.97),j.lineTo(-1.864,1.465),j.quadraticCurveTo(-1.815,1.771,-1.582,1.787),j.lineTo(.177,1.787),j.quadraticCurveTo(.37,1.787,.439,1.633),j.lineTo(.609,.968),j.closePath();let Nt=new pn(j,{depth:1.216,bevelEnabled:!0,bevelSize:.073,bevelThickness:.08,bevelSegments:3});function dt(mt,Mt,Rt,ut){S(mt,Mt,Rt),G(0,0,1.86,4.77),T(0,.454,0,1.17,.166,4.162,Kt),T(0,.747,-.652,1.412,.634,2.721,ut),R(Nt,Kt,.608,0,0,1,1,1,new Ie().setFromAxisAngle(b,-t/2)),T(0,1.39,.503,1.219,.501,.037,at,-.258),T(0,1.39,.533,.028,.512,.03,Gt,-.258),T(0,1.382,-1.926,.97,.314,.077,at,.082),T(0,.811,1.367,1.058,.646,1.44,ut),M(0,1.104,1.357,1.075,.232,1.456,ut),T(0,.827,2.096,.895,.808,.12,Gt),T(0,.825,2.166,.781,.733,.045,Pt);for(let st=-10;st<=10;st++)T(st*.035,.827,2.194,.011,.714,.019,Gt);M(0,1.266,2.083,.108,.118,.157,Gt),T(0,.519,2.22,.52,.155,.039,Pt),Et(0,.519,2.25,.51,.143,String(1e3+Math.floor(Math.abs(54*mt+Mt*17))),Pt,ct);for(let st of[-1,1])D(st*.515,1.63,.491,st*.22,1.375,.559,.012,q),D(st*.22,1.375,.559,st*.425,1.379,.559,.017,q),T(st*.372,.974,-2.077,.13,.069,.137,et);T(0,.714,-2.096,1.156,.562,.325,Kt);for(let st of[-1,1]){T(0,.381,st*2.313,1.713,.099,.11,Gt),T(st*.473,.399,2.31,.061,.245,.123,Gt),T(.72*st,.404,-.098,.389,.082,1.978,Pt),T(.916*st,.417,-.098,.038,.044,1.986,Gt),T(.712*st,1.089,-.635,.026,.034,2.556,Gt),T(.715*st,.767,-.731,.014,.604,.012,Pt);for(let pt of[-1.52,-.971,-.147]){let Ft=pt>-.3?.857:.432;T(st*.699,1.39,pt,.031,.492,Ft,Gt),T(st*.717,1.39,pt,.024,.454,Ft-.049,at)}for(let pt of[-1.397,-.495])T(st*.737,1.008,pt,.042,.032,.159,Gt);for(let pt=0;pt<12;pt++)T(st*.531,.957,.943+.049*pt,.014,.249,.021,Pt,.18);D(st*.633,.954,1.91,st*.633,.954,2.095,.156,Gt),D(st*.633,.954,2.094,st*.633,.954,2.119,.133,16773573),D(st*.47,.951,1.961,st*.774,.951,1.961,.026,Kt),M(st*.672,.859,-2.012,.105,.147,.114,et);for(let pt of[-1.488,1.432]){R(Wt,Pt,st*.706,.397,pt,1,1,1,he),D(st*.644,.397,pt,st*.778,.397,pt,.244,ut),R(ae,Gt,st*.782,.397,pt,1,1,1,he);for(let Ft=0;Ft<13;Ft++){let Ht=e*Ft/13;D(st*.796,.397,pt,st*.795,.397+.225*Math.sin(Ht),pt+.225*Math.cos(Ht),.008,Gt)}M(st*.806,.397,pt,.132,.208,.208,Gt),R(ne,Kt,st*.73,.407,pt,1,1,3.887,he)}}xt(mt,Mt,Math.abs(Math.cos(Rt))>.5?3.39:6.84,Math.abs(Math.cos(Rt))>.5?6.81:3.42,.024)}dt(6.774,76.612,Math.PI-.044,4536113),dt(19.203,49.184,.013,3094835),dt(-12.712,93.482,Math.PI/2+.014,2635069),dt(74.58,15.734,-Math.PI/2-.036,4470583),dt(-37.18,15.286,-Math.PI/2+.018,2700856),c="street",S();let bt=r.length,zt=i.children.length;c="people",ah({add:R,rod:D,ball:M,post:E,box:T,frame:S,solid:G,shadeGround:xt,sidewalk:we});let Ot=r.splice(bt);l.push(...i.children.slice(zt));let Qt=new Map,de=[];for(let{shape:mt,kind:Mt,section:Rt,small:ut,matrices:st,colors:pt}of o.values()){Qt.has(Mt)||Qt.set(Mt,Mi(Mt)),mt.attributes.color&&(Qt.get(Mt).vertexColors=!0);let Ft=new Tr(mt,Qt.get(Mt),st.length);st.forEach((Ht,vt)=>{Ft.setMatrixAt(vt,Ht),Ft.setColorAt(vt,pt[vt])}),Ft.castShadow=!ut&&Mt!=="HILLSIDE"&&Mt!=="SEA"&&Mt!=="PANE",Ft.receiveShadow=!0,Ft.computeBoundingSphere(),!ut&&Mt!=="SEA"&&(Rt==="harbour"||Rt==="people"&&Ft.boundingSphere.center.z<-63)&&Ft.layers.enable(1),Ft.matrixAutoUpdate=!1,i.add(Ft),ut&&de.push({mesh:Ft,pedestrian:Rt==="people"}),Rt==="people"&&l.push(Ft)}r.push(...Ot);function we(mt,Mt){return C.some(Rt=>{let ut=!1;for(let st=0,pt=Rt.length-1;st<Rt.length;pt=st++){let[Ft,Ht]=Rt[st],[vt,Jt]=Rt[pt];Ht>Mt!=Jt>Mt&&mt<(vt-Ft)*(Mt-Ht)/(Jt-Ht)+Ft&&(ut=!ut)}return ut})}let le=!0;function De(mt,Mt,Rt){for(let{mesh:ut,pedestrian:st}of de)ut.visible=(!st||le)&&!Rt&&ut.boundingSphere.distanceToPoint(mt.position)<Mt}return{blockers:r,sidewalk:we,updateDetail:De,setPeople(mt){le=mt,l.forEach(Mt=>Mt.visible=mt),r.length=bt,mt&&r.push(...Ot)}}}var jt=i=>document.getElementById(i),Me=jt("view"),Xe=jt("guide"),zn=Math.PI;function h1(){let i=th(Me);if(!i||i.isContextLost())return Ps("\u700F\u89BD\u5668\u672A\u80FD\u555F\u52D5 WebGL 2\u3002\u53EF\u5148\u7747\u8857\u666F\u622A\u5716\uFF0C\u958B\u555F\u786C\u4EF6\u52A0\u901F\u5F8C\u518D\u8A66\u3002");let t=new Mr({canvas:Me,context:i,antialias:!1}),e=matchMedia("(pointer: coarse)").matches,n=Math.min(i.getParameter(i.MAX_TEXTURE_SIZE),i.getParameter(i.MAX_RENDERBUFFER_SIZE)),s=new URLSearchParams(location.search),r=eh(t,Me,navigator.vendor==="Apple Computer, Inc."),o=s.has("measure"),a=s.get("quality");try{a=a||localStorage.getItem("central1930.quality")}catch{}let c=uc(a,e,n),l=Wr[c],f=fc(t,l),u=!1,p=!1;t.shadowMap.enabled=!0,t.shadowMap.type=ja,t.shadowMap.autoUpdate=!1,t.shadowMap.needsUpdate=!0;let h=new ts,m=new Oe(58,1,.065,620);h.background=new ee(16378578),h.fog=new Sr(12571103,.0039);let _=new be(new ei(598,40,24),new Je({side:Ve,depthWrite:!1,vertexShader:`varying vec3 dir;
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
      }`}));h.add(_),h.add(new Or(15069439,16177850,1.43));let g=new Br(16773593,3.49);g.position.set(51,99,63),g.castShadow=!0,h.add(g);let d=g.shadow;d.mapSize.set(l.shadow,l.shadow),Object.assign(d.camera,{left:-102,right:102,bottom:-105,top:107,near:1,far:315}),d.camera.updateProjectionMatrix(),d.bias=-12e-5,d.normalBias=.027;let{blockers:b,setPeople:S,sidewalk:y,updateDetail:F}=dh(h),R=[["\u7B2C\u4E09\u4EE3\u90F5\u653F\u7E3D\u5C40",-16,23,-18,"detail"],["\u4E9E\u6B77\u5C71\u5927\u884C",61,25,-1,"chater"],["\u7562\u6253\u884C",-4,36,60.5,"pedder"],["\u4E9E\u7D30\u4E9E\u884C",13,42,108,"queens"],["\u65BC\u4EC1\u884C",40,28,-21,"union"],["\u544A\u7F85\u58EB\u6253\u884C",30.25,45,27.25,"clock"],["\u6021\u548C\u5927\u5EC8",-14,20,31,"jardine"],["\u83EF\u4EBA\u884C",-13,31,84,"china"],["\u9999\u6E2F\u5927\u9152\u5E97\u5357\u7FFC",38,26,78,"hotel"],["\u535C\u516C\u78BC\u982D",13,7,-75,"pier"]].map(([$,gt,Xt,te,w])=>{let Z=document.createElement("button");return Z.textContent=$,Z.className="landmark",Z.title="\u524D\u5F80"+$,Z.onclick=()=>De(w),jt("atlas").appendChild(Z),[Z,new K(gt,Xt,te)]});function T(){m.updateMatrixWorld();let $=[];for(let[gt,Xt]of R){let te=Xt.clone().project(m),w=(1+te.x)*innerWidth*.5,Z=(1-te.y)*innerHeight*.5,nt=gt.textContent.length*(innerWidth<610?6.5:7.6)+12;gt.hidden=te.z>1||te.z<-1||Z<105||Z>innerHeight-132||w<nt+5||w>innerWidth-nt-5||$.some(([rt,Q,Ct])=>Math.abs(w-rt)<nt+Ct+5&&Math.abs(Z-Q)<44),gt.hidden||($.push([w,Z,nt]),gt.style.left=w+"px",gt.style.top=Z+"px")}}let N=new Jn;N.renderOrder=3;let E=new be(new Pr(.96,3.4,16),new Bn({color:16036680,depthTest:!1}));E.rotation.z=zn,E.position.y=3.55,N.add(E);let M=new be(new ei(1.13,18,12),new Bn({color:16764532,depthTest:!1}));M.position.y=5.27,M.renderOrder=4,N.add(M),h.add(N);let D=new ee(2837067),J=new K,G=new K(36.955,1.65,15.307),X=3*zn/8,q=1,U=null,H=1,k=jt("archive");function et(){let $=innerWidth/innerHeight;m.aspect=$;let gt=p?Math.min(innerHeight*.85/1155,innerWidth*.98/889):Math.min(innerHeight*.86/1155,innerWidth*1.55/889),Xt=gt*1264,te=innerHeight/(2*Math.tan(($<1?70:56)*zn/360)),w=at?0:q;if(m.fov=Math.atan(innerHeight/(2*(at?1:H)*(te+(Xt-te)*w)))*360/zn,m.updateProjectionMatrix(),w>0){let Z=p?-35*gt:-($>1?.117:.035)*innerWidth,nt=378.5*gt;m.projectionMatrix.elements[8]=-2*Z*w/innerWidth,m.projectionMatrix.elements[9]=2*nt*w/innerHeight,m.projectionMatrixInverse.copy(m.projectionMatrix).invert()}p&&(k.style.width=gt*889+"px",k.style.height=gt*1155+"px")}let tt=0,ct=0,at=!1,At=0,ht=0,St=0,Et=1,_t=new Set,yt=new wt,It=new Map,Tt=new K(13,5,26.5),Ut=!0,L=1,z=1,C=1,it=!1,V=!1,A,I=0,O=0,B=0,x=0,v=0;function P(){v=2,Ut=!0,I=O=0}window.addEventListener("pageshow",P),document.addEventListener("visibilitychange",()=>{document.hidden||P()});function W($,gt=!1,Xt=!1){if(c=uc($,e,n),l=Wr[c],jt("quality").value=c,Me.dataset.quality=c,gt)try{localStorage.setItem("central1930.quality",c)}catch{}Xt||f.dispose(),f=fc(t,l),d.map&&!Xt&&d.map.dispose(),d.map=null,d.mapSize.set(l.shadow,l.shadow),t.shadowMap.needsUpdate=!0,I=O=0,z=C=1,Lt()}jt("quality").value=Me.dataset.quality=c,jt("quality").onchange=$=>W($.target.value,!0),jt("metrics").onchange=$=>document.body.classList.toggle("metrics",$.target.checked);function ot(){r.setSize(innerWidth,innerHeight,L*C);let{width:$,height:gt,rotate:Xt}=r.size,te=Xt?Me.height:Me.width,w=Xt?Me.width:Me.height;jt("resolution").textContent=$+" \xD7 "+gt+(te===$&&w===gt?"":"\u3000\u8F38\u51FA "+te+" \xD7 "+w)+"\u3000\u9670\u5F71 "+l.shadow+"\u3000WebGL 2",Ut=!0}let Y=()=>document.pointerLockElement===Me;function Lt(){it||V||(at?ft():et(),L=jl(l,innerWidth,innerHeight,devicePixelRatio,n),ot(),P())}window.addEventListener("resize",Lt),Lt();function ft(){if(Ut=!0,et(),at){let $=gn.degToRad(m.fov/2);St=Et*Math.max(72,48/Math.tan($),Math.min(120,36/(Math.tan($)*m.aspect))),m.position.setFromSphericalCoords(Math.min(286,Math.max(28,24/Math.sin(ht),St)),zn/2-ht,At).add(Tt),m.lookAt(Tt),T(),h.fog.density=.0023}else m.position.copy(J),m.rotation.set(ct,tt,0,"YXZ"),h.fog.density=.0039;_.position.copy(m.position),jt("dial").style.transform="rotate("+(at?At:tt)+"rad)"}let lt;function Dt($){let gt=jt("toast");gt.textContent=$,gt.style.opacity="1",clearTimeout(lt),lt=setTimeout(()=>gt.style.opacity="0",1900)}function xt(){jt("tips").innerHTML=at?'<span class="key">\u62D6\u66F3\u65CB\u8F49</span>\u6EFE\u8F2A\u7E2E\u653E<span class="key">\u9EDE\u5730\u6A19\u6216\u8DEF\u9762\u843D\u8857</span>':'<span class="key"><kbd>W A S D</kbd> \u884C\u8D70</span><span class="key"><svg viewBox="0 0 24 24"><rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 2v7M5 10h14"/></svg>'+(Y()?"\u79FB\u52D5\u74B0\u8996":"\u62D6\u66F3\u74B0\u8996")+"</span>"+(Y()?'<span class="key"><kbd>Esc</kbd> \u89E3\u9664</span>':'<span class="key">\u6EFE\u8F2A\u653E\u5927</span>'),jt("mobileTips").textContent=at?"\u62D6\u66F3\u65CB\u8F49 \xB7 \u96D9\u6307\u7E2E\u653E \xB7 \u9EDE\u5730\u6A19\u6216\u8DEF\u9762\u843D\u8857":"\u5DE6\u624B\u884C\u8D70 \xB7 \u53F3\u624B\u8F49\u5411 \xB7 \u96D9\u6307\u7E2E\u653E"}function Pt($){Y()&&document.exitPointerLock(),Nt(),at=$,_.visible=!at,h.background=at?D:new ee(16378578),N.visible=at,N.position.set(J.x,0,J.z),document.body.classList.toggle("bird",at),jt("air").setAttribute("aria-pressed",at),jt("walk").setAttribute("aria-pressed",!at),at&&(At=.183,ht=1.137,Et=innerWidth>innerHeight?2.61:2.69),ft(),xt()}function Gt(){le=0,J.copy(G),tt=X,ct=0,q=1,H=1,de("\u7562\u6253\u8857","PEDDER STREET"),Pt(!1)}let{free:Kt,move:Wt,height:ae}=pc(J,b,y);function ne($,gt){let Xt=new zr;Xt.setFromCamera(new wt($/innerWidth*2-1,1-gt/innerHeight*2),m);let te=Xt.ray.intersectPlane(new fn(new K(0,1,0),0),new K);if(te)for(let w=0;w<=2.5;w+=.15)for(let Z=0;Z<18;Z++){let nt=te.x+w*Math.cos(Z*zn/9),rt=te.z+w*Math.sin(Z*zn/9);if(Kt(nt,rt)){J.set(nt,ae(nt,rt),rt),tt=Math.atan2(nt,rt),q=0,ct=.16,H=1,de(...we(nt,rt)),Pt(!1);return}}Dt("\u8ACB\u9EDE\u9078\u8857\u9053\u3001\u90F5\u5C40\u62F1\u5ECA\u6216\u78BC\u982D\u5730\u9762")}function he($,gt,Xt){at?(At-=$*Xt,ht=gn.clamp(ht+gt*Xt,.22,1.54)):(tt-=$*Xt,ct=gn.clamp(ct-gt*Xt,-1.31,1.43)),ft()}function j($){if(!at){H=gn.clamp(H/$,.78,3.25),ft();return}Et=gn.clamp(Et*$,.3,3.12),ft()}function Nt(){_t.clear(),It.clear(),yt.set(0,0),jt("stick").firstElementChild.style.transform=""}function dt(){if(Xe.open){Xe.close();return}Y()&&document.exitPointerLock(),Nt(),Xe.showModal()}function bt(){(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>Dt("\u700F\u89BD\u5668\u672A\u80FD\u9032\u5165\u5168\u87A2\u5E55"))}document.fullscreenEnabled||(jt("full").style.display="none");function zt(){u=!u,jt("film").setAttribute("aria-pressed",String(u)),jt("filmLabel").textContent=u?"\u9ED1\u767D":"\u5F69\u8272",jt("film").title=u?"\u5207\u63DB\u81F3\u5F69\u8272 (C)":"\u5207\u63DB\u81F3\u9ED1\u767D (C)",Ut=!0}function Ot(){if(p)return;U={clean:document.body.classList.contains("clean"),eye:J.clone(),heading:tt,pitch:ct,shift:q,air:at,azimuth:At,elevation:ht,zoom:Et,mono:u,lens:H,nextPoint:le,cn:jt("here").textContent,en:jt("hereEn").textContent},p=!0,u=!0,document.body.classList.remove("clean"),document.body.classList.add("compare");let $=k.querySelector("img");$.hasAttribute("src")||($.src="./dist/pedder-reference.webp"),Gt(),jt("split").focus()}function Qt(){p&&(p=!1,document.body.classList.remove("compare"),document.body.classList.toggle("clean",U.clean),J.copy(U.eye),{heading:tt,pitch:ct,shift:q,mono:u,lens:H,nextPoint:le}=U,de(U.cn,U.en),Pt(U.air),{azimuth:At,elevation:ht,zoom:Et}=U,ft(),Me.focus())}jt("people").onchange=()=>{let $=jt("people").checked;if(S($),$&&!Kt(J.x,J.z))t:for(let gt=.1;gt<=2;gt+=.1)for(let Xt=0;Xt<24;Xt++){let te=J.x+gt*Math.cos(Xt*zn/12),w=J.z+gt*Math.sin(Xt*zn/12);if(Kt(te,w)){J.x=te,J.z=w;break t}}t.shadowMap.needsUpdate=!0,ft(),Xe.open||Dt($?"\u5DF2\u986F\u793A\u884C\u4EBA":"\u5DF2\u96B1\u85CF\u884C\u4EBA")},jt("compare").onclick=Ot,jt("return").onclick=Qt,jt("split").oninput=$=>k.style.setProperty("--cut",$.target.value+"%"),jt("film").onclick=zt,jt("clean").onclick=()=>document.body.classList.toggle("clean"),jt("full").onclick=bt,document.addEventListener("fullscreenchange",()=>{jt("full").title=document.fullscreenElement?"\u9000\u51FA\u5168\u87A2\u5E55 (F)":"\u5168\u87A2\u5E55 (F)"}),jt("reset").onclick=()=>{Gt(),Dt("\u5DF2\u8FD4\u56DE\u8D77\u9EDE")},jt("help").onclick=jt("close").onclick=jt("go").onclick=dt,Xe.addEventListener("click",$=>{let gt=Xe.getBoundingClientRect();$.target===Xe&&($.clientX<gt.left||$.clientX>gt.right||$.clientY<gt.top||$.clientY>gt.bottom)&&Xe.close()}),jt("walk").onclick=()=>{Pt(!1),Me.focus()};function de($,gt){jt("here").textContent=$,jt("hereEn").textContent=gt}function we($,gt){return gt<-65?["\u535C\u516C\u78BC\u982D","BLAKE PIER"]:gt<2.18&&$<2.18?["\u90F5\u5C40\u62F1\u5ECA","POST OFFICE ARCADE"]:gt>91.45?["\u7687\u540E\u5927\u9053\u4E2D","QUEEN\u2019S ROAD CENTRAL"]:$>29&&gt<5.6?["\u906E\u6253\u9053","CHATER ROAD"]:($<4||$>22)&&gt>4.2&&gt<19.92?["\u5FB7\u8F14\u9053\u4E2D","DES VOEUX ROAD"]:["\u7562\u6253\u8857","PEDDER STREET"]}let le=0;function De($,gt=!0){let Xt=bi.findIndex(qt=>qt[0]===$);if(Xt<0)return;let[,te,w,Z,nt,rt,Q,Ct,Vt]=bi[Xt];Xe.open&&Xe.close(),$==="start"?Gt():(q=0,J.set(te,ae(te,w),w),tt=Z,ct=nt,H=rt,de(Q,Ct),Pt(!1)),le=(Xt+1)%bi.length,gt&&Dt(Vt),Me.focus()}for(let[$,,,,,,gt]of bi){let Xt=document.createElement("button");Xt.dataset.view=$,Xt.textContent=gt,Xt.onclick=()=>De($),jt("scenes").appendChild(Xt)}jt("stops").onclick=()=>De(bi[le][0]),jt("air").onclick=()=>{Pt(!0),Me.focus()},jt("compass").onclick=()=>{At=tt=q=0,ct=.09,ft(),Dt("\u5DF2\u9762\u5411\u5834\u666F\u5317\u65B9")},window.addEventListener("blur",Nt),document.addEventListener("visibilitychange",Nt),document.addEventListener("keydown",$=>{if(!(V||it||$.metaKey||$.ctrlKey||$.altKey)&&$.target.tagName!=="SELECT"){if(!p&&$.code==="KeyH"&&!$.repeat&&dt(),p){!$.repeat&&($.code==="Escape"||$.code==="KeyB")&&Qt();return}if(!Xe.open){if($.code==="KeyB"&&!$.repeat){Ot();return}["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Space"].includes($.code)&&$.target.tagName!=="BUTTON"&&$.preventDefault(),_t.add($.code),!$.repeat&&($.code==="KeyC"&&zt(),$.code==="KeyP"&&jt("clean").click(),$.code==="KeyR"&&jt("reset").click(),$.code==="KeyJ"&&jt("people").click(),$.code==="KeyT"&&jt("stops").click(),$.code==="KeyV"&&Pt(!at),$.code==="KeyF"&&document.fullscreenEnabled&&bt())}}}),document.addEventListener("keyup",$=>_t.delete($.code)),document.addEventListener("pointerlockchange",()=>{document.body.classList.toggle("locked",Y()),Nt(),xt()}),document.addEventListener("mousemove",$=>{Y()&&he($.movementX,$.movementY,.00235)});let mt=()=>{let[$,gt]=[...It.values()];return Math.hypot($.x-gt.x,$.y-gt.y)};Me.addEventListener("pointerdown",$=>{p||Y()||$.button!==0||(Me.setPointerCapture($.pointerId),It.set($.pointerId,{x:$.clientX,y:$.clientY,delta:0}),It.size>1&&It.forEach(gt=>gt.delta=10))}),Me.addEventListener("pointermove",$=>{let gt=It.get($.pointerId);if(!gt||Y())return;let Xt=It.size>1,te=Xt?mt():0,w=$.clientX-gt.x,Z=$.clientY-gt.y;if(gt.delta+=Math.hypot(w,Z),gt.x=$.clientX,gt.y=$.clientY,Xt){te>1&&j(te/Math.max(1,mt()));return}he(w,Z,$.pointerType==="mouse"?.004:.005)}),Me.addEventListener("pointerup",$=>{let gt=It.get($.pointerId);if(It.delete($.pointerId),!(!gt||gt.delta>5)){if(at)ne($.clientX,$.clientY);else if($.pointerType==="mouse"&&Me.requestPointerLock)try{Me.requestPointerLock()?.catch(()=>Dt("\u6309\u4F4F\u6ED1\u9F20\u62D6\u66F3\u5373\u53EF\u74B0\u8996"))}catch{Dt("\u6309\u4F4F\u6ED1\u9F20\u62D6\u66F3\u5373\u53EF\u74B0\u8996")}}}),Me.addEventListener("pointercancel",$=>It.delete($.pointerId)),Me.addEventListener("wheel",$=>{!p&&!Xe.open&&($.preventDefault(),j(Math.exp($.deltaY*.001)))},{passive:!1});let Mt=jt("stick");function Rt($){let gt=Mt.getBoundingClientRect(),Xt=gt.width*.34;yt.set($.clientX-gt.left-gt.width/2,$.clientY-gt.top-gt.height/2).divideScalar(Xt).clampLength(0,1),Mt.firstElementChild.style.transform="translate("+yt.x*Xt+"px,"+yt.y*Xt+"px)"}Mt.onpointerdown=$=>{Mt.setPointerCapture($.pointerId),Rt($)},Mt.onpointermove=$=>{Mt.hasPointerCapture($.pointerId)&&Rt($)},Mt.onlostpointercapture=()=>{yt.set(0,0),Mt.firstElementChild.style.transform=""},Gt();let ut=new URLSearchParams(window.location.search).get("view");ut==="photo"?Ot():ut==="map"?Pt(!0):ut&&De(ut,!1);let st=$=>Number(_t.has($)),pt=new K;function Ft($){Ut&&(x=$);let gt=$-x<240,Xt=gt?z:1;if(C!==Xt&&(C=Xt,ot()),!v&&!Ut&&!gt){I=O=0;return}if(F(m,l.detail,at),f(h,m,u,at,r.size),Ut=!1,o&&!i.isContextLost()&&Me.dispatchEvent(new CustomEvent("central:frame",{detail:{time:performance.now(),x:J.x,z:J.z,heading:tt,width:r.size.width,height:r.size.height}})),v){!i.isContextLost()&&--v===0&&(jt("loading").hidden=!0);return}if(!O){O=$;return}if(I++,$-O>=800){let te=I*1e3/($-O);jt("rate").textContent=Math.round(te),z=Ql(z,te,e),I=0,O=$}}function Ht($){if(it||V)return;let gt=Math.max(0,Math.min(.075,($-B)/1e3));if(B=$,!Xe.open&&!p){let Xt=st("KeyD")-st("KeyA")+yt.x,te=st("KeyW")-st("KeyS")-yt.y,w=st("ArrowRight")-st("ArrowLeft"),Z=st("ArrowDown")-st("ArrowUp");if((w||Z)&&he(w,Z,gt*1.4),pt.copy(J),at)(Xt||te)&&he(Xt,-te,gt);else{let nt=gt*(_t.has("ShiftLeft")||_t.has("ShiftRight")?3.9:1.52)/Math.max(1,Math.hypot(Xt,te));if(Wt((Xt*Math.cos(tt)-te*Math.sin(tt))*nt,(-Xt*Math.sin(tt)-te*Math.cos(tt))*nt),J.y=gn.damp(J.y,ae(J.x,J.z),16,gt),Xt||te){let rt=we(J.x,J.z);jt("here").textContent!==rt[0]&&de(...rt)}}if(!at&&q>0){let nt=J.distanceTo(G),rt=Math.abs(tt-X)+Math.abs(ct),Q=Math.min(q,1-gn.smoothstep(nt,0,8),1-gn.smoothstep(rt,.12,1.1));Q!==q&&(ct+=(q-Q)*.208,q=Q,ft())}J.distanceToSquared(pt)>1e-10&&ft()}try{Ft($)}catch(Xt){return i.isContextLost()?void 0:vt(Xt)}kt=requestAnimationFrame(Ht)}function vt($){console.error($),V=!0,it=!0,clearTimeout(A),Nt(),Y()&&document.exitPointerLock(),Ps("\u672A\u80FD\u7E7C\u7E8C\u7E6A\u88FD 3D \u8857\u666F\u3002\u8ACB\u95DC\u9589\u5176\u4ED6\u4F54\u7528\u5716\u50CF\u8A18\u61B6\u9AD4\u5605\u5206\u9801\uFF0C\u518D\u8A66\u4F4E\u756B\u8CEA\u3002")}let Jt=!1;Me.addEventListener("webglcontextlost",$=>{$.preventDefault(),!V&&(Jt=document.body.classList.contains("clean"),document.body.classList.add("interrupted"),it=!0,Nt(),cancelAnimationFrame(kt),Y()&&document.exitPointerLock(),Xe.open&&Xe.close(),jt("loading").textContent="\u5716\u50CF\u9023\u7DDA\u4E2D\u65B7\uFF0C\u6B63\u5617\u8A66\u7528\u4F4E\u756B\u8CEA\u6062\u5FA9\u2026",jt("loading").hidden=!1,clearTimeout(A),A=setTimeout(()=>{it&&Ps("\u5716\u50CF\u9023\u7DDA\u4ECD\u672A\u6062\u5FA9\uFF0C\u4F60\u53EF\u4EE5\u5148\u7747\u8857\u666F\u622A\u5716\u3002")},8e3))}),Me.addEventListener("webglcontextrestored",()=>{if(!(!it||V)){clearTimeout(A);try{document.body.classList.remove("fallback","interrupted"),jt("offline").hidden=!0,document.body.classList.toggle("clean",Jt),p&&document.body.classList.add("compare"),at&&document.body.classList.add("bird"),it=!1,W("low",!1,!0),ft(),B=performance.now(),P(),kt=requestAnimationFrame(Ht),Dt("\u5DF2\u7528\u4F4E\u756B\u8CEA\u6062\u5FA9\u8857\u666F\uFF0C\u53EF\u65BC\u5C0E\u89BD\u5167\u66F4\u6539\u756B\u8CEA")}catch($){vt($)}}});let kt=0;B=performance.now(),P(),kt=requestAnimationFrame(Ht)}try{h1()}catch(i){Ps("\u5EFA\u7ACB\u8857\u666F\u6642\u767C\u751F\u932F\u8AA4\uFF0C\u53EF\u5148\u7747\u8857\u666F\u622A\u5716\u3002"),console.error(i)}})();
