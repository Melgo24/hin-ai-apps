import {shopfronts} from './shopfront.js';
import {streetDetails} from './street.js';
import {district} from './district.js';
import {residents} from './residents.js';
import {postOffice} from './gpo.js';
import {blocks} from './blocks.js';
import {finishSurface} from './photo.js';
import * as T from 'three';

export function buildCity(scene) {
  const PI=Math.PI, tau=2*PI;
  let seed=1936;
  const random=()=> (seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296;

  const blockers=[], batches=new Map(), surfaces=new Map();
  let section="street"; const people=[];
  const cube=new T.BoxGeometry(), cyl=new T.CylinderGeometry(.5,.5,1,10), globe=new T.SphereGeometry(.5,16,10);
  const cone=new T.CylinderGeometry(.08,.5,1,6,1,true);
  const detailOrb=new T.SphereGeometry(.5,8,5);
  const origin=new T.Matrix4(), transform=new T.Matrix4(), rot=new T.Quaternion(), up=new T.Vector3(0,1,0);
  function frame(x=0,z=0,a=0){origin.makeRotationY(a).setPosition(x,0,z)}
  const timberTints=new Set([0x573827,0x583e30,0x593c2c,0x674932,0x514133,0x513827,0x583d2d]);
  const metalTints=new Set([0xb39559,0xb9b3a4,0xa48958,0x927451,0xbb9560]);
  function add(shape,color,x,y,z,w,h,d,q=null){
    const kind=shape.userData.surface||(shape.attributes.color?'STONE_RING':color===0xb9b49a||color===0xa58f76?'CERAMIC':color===0x99533e?'BRICK':color===0xfff1c5?'LAMP':color===0x354852?'OFFICE':paneTints.has(color)?'PANE':color===0xb1aaa0?'RAIL':color===0x779698?'SEA':timberTints.has(color)?'TIMBER':metalTints.has(color)?'METAL':'STONE');
    transform.compose(new T.Vector3(x,y,z),q||rot.identity(),new T.Vector3(w,h,d)).premultiply(origin);
    const size=Math.max(w,h,d);
    const small=!!shape.userData.detail||shape===detailOrb||(shape===cube&&size<.26)||(shape===cyl&&w<.05&&size<1.1);
    const cell=small?24:48;
    const zone=(small||shape===cube||shape===cyl||shape===detailOrb||section==='people')?
      Math.floor((transform.elements[12]+8)/cell)+','+Math.floor((transform.elements[14]+6)/cell):'';
    const id=[kind,shape.id,section==='people'?'p':section==='harbour'?'h':'c',zone,small].join('/');
    if(!batches.has(id)) batches.set(id,{shape,kind,section,small,matrices:[],colors:[]});
    const {matrices,colors}=batches.get(id);
    matrices.push(transform.clone()); colors.push(new T.Color(color));
  }
  function box(x,y,z,w,h,d,c,rx=0,ry=0,rz=0){
    add(cube,c,x,y,z,w,h,d,rx||ry||rz?rot.setFromEuler(new T.Euler(rx,ry,rz)):null);
  }
  const shaft=new T.CylinderGeometry(.5,.5,1,20);
  function post(x,y,z,r,h,c){add(r>.18&&h>1.05?shaft:cyl,c,x,y,z,r*2,h,r*2)}
  function ball(x,y,z,w,h,d,c){add(Math.max(w,h,d)<.31?detailOrb:globe,c,x,y,z,w,h,d)}
  function rod(x,y,z,x2,y2,z2,r,c){
    const v=new T.Vector3(x2-x,y2-y,z2-z),len=v.length();
    if(len>.0001) add(cyl,c,(x+x2)/2,(y+y2)/2,(z+z2)/2,r*2,len,r*2,rot.setFromUnitVectors(up,v.normalize()));
  }
  function prism(vertices,y,h,c){
    frame();
    const path=new T.Shape(vertices.map(([x,z])=>new T.Vector2(x,-z)));path.closePath();
    const shape=new T.ExtrudeGeometry(path,{depth:h,bevelEnabled:false});
    add(shape,c,0,y,0,1,1,1,new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),-PI/2));
  }
  function solid(x,z,w,d){
    const m=origin.elements,X=m[0]*x+m[8]*z+m[12],Z=m[2]*x+m[10]*z+m[14];
    const dx=(Math.abs(m[0])*w+Math.abs(m[8])*d)/2,dz=(Math.abs(m[2])*w+Math.abs(m[10])*d)/2;
    blockers.push([X-dx,Z-dz,X+dx,Z+dz]);
  }
  function texture(w,h,draw){
    const canvas=document.createElement('canvas');
    canvas.width=w;canvas.height=h;draw(canvas.getContext('2d'),w,h);
    const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
    return map;
  }
  const iron=0x233634, brass=0xb39559, timber=0x573827, jade=0x1c5349, red=0xa33021, cream=0xffe8b7, white=0xfff4d7, glass=0x294349;
  const paneTints=new Set([glass,0x384344,0x49616a,0x3e5351,0x203636,0x577375,0x233738,0x4c6669]);
  function material(map){return finishSurface('LETTERING',map)}
  function panel(x,y,z,w,h,map,angle=0) {
    const plane=new T.Mesh(new T.PlaneGeometry(w,h),map.isMaterial?map:material(map));
    plane.position.set(x,y,z);plane.rotation.y=angle;plane.applyMatrix4(origin);
    plane.receiveShadow=true;scene.add(plane);return plane;
  }
  function label(x,y,z,w,h,txt,bg,fg,angle=0,vertical=false,edge=true,part=null){
    if(!txt.trim())return;
    const W=vertical?128:part?1024:512,H=Math.min(1024,Math.max(72,Math.round(W*h/(w*(part?part[1]:1)))));
    const css=c=>'#'+c.toString(16).padStart(6,'0');
    const key=[W,H,txt,bg,fg,edge].join('/');
    if(!surfaces.has(key))surfaces.set(key,material(texture(W,H,(ctx,a,b)=>{
      ctx.fillStyle=css(bg);ctx.fillRect(0,0,a,b);ctx.strokeStyle=ctx.fillStyle=css(fg);
      const pad=Math.min(a,b)*.07;
      if(edge){ctx.lineWidth=pad*.24;ctx.strokeRect(pad,pad,a-2*pad,b-2*pad)}
      ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.font='bold '+Math.round(vertical?Math.min(a*.76,b*.82/txt.length):b*.69)+'px Georgia,"Noto Serif CJK HK","PMingLiU",serif';
      if(vertical)Array.from(txt).forEach((t,i)=>ctx.fillText(t,a/2,b*(.09+.82*(i+.5)/txt.length),a*.8));
      else ctx.fillText(txt,a/2,b*.54,a*.9);
    })));
    const plane=panel(x,y,z,w,h,surfaces.get(key),angle);
    if(part){
      const uv=plane.geometry.attributes.uv;
      for(let j=0;j<uv.count;j++)uv.setX(j,(uv.getX(j)+part[0])/part[1]);
    }
  }
  function paving(nx,ny,base,contrast){
    return texture(1024,1024,(ctx,W,H)=>{
      ctx.fillStyle='#645e53';ctx.fillRect(0,0,W,H);
      const sx=W/nx,sy=H/ny;
      for(let j=0;j<ny;j++)for(let i=-1;i<nx;i++){
        const x=(i+.5*(j%2))*sx,y=j*sy;
        const a=Math.round(base+(random()-.5)*contrast);
        ctx.fillStyle='rgb('+a+','+(a-6)+','+(a-14)+')';
        ctx.fillRect(x+1,y+1,sx-1.8,sy-1.8);
        ctx.fillStyle='#ffffff33';ctx.fillRect(x+1,y+1,sx-2,1.3);
        ctx.fillStyle='#191a172f';ctx.fillRect(x+1,y+sy-2,sx-2,1.5);
      }
      const pixels=ctx.getImageData(0,0,W,H);
      for(let i=0;i<pixels.data.length;i+=4){const v=(random()-.5)*27;for(let j=0;j<3;j++)pixels.data[i+j]+=v}
      ctx.putImageData(pixels,0,0);
    });
  }
  function ground(x,z,w,d,y,map,repeatX,repeatZ){
    map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(repeatX,repeatZ);
    const mesh=new T.Mesh(new T.PlaneGeometry(w,d),finishSurface(y===0?"ROAD":"WALK",map));
    mesh.rotation.x=-PI/2;mesh.position.set(x,y,z);mesh.receiveShadow=true;scene.add(mesh);
  }
  // Junction centred at (13, 11). In this local frame negative Z points to the harbour.
  const road=paving(39,68,142,26),slabs=paving(8,10,181,24);
  ground(0,60,488,250,0,road,46.768,24.017);
  frame();
  const grade=Math.tan(.49);
  const northedge=x=>5.5-grade*(x-25.81);
  const wedge=x=>-4.41-grade*(x-50.7);
  const pavements=[
    [[-122,-52.5],[5.5,-52.5],[5.5,3.92],[4.8,4.5],[-122,4.5]],
    [[19,-52.5],[112,-52.5],[112,northedge(112)],[25.81,5.5],[20.6,5.5],[19,3.89]],
    [[47.04,-1.77],[50.7,-4.41],[108,wedge(108)],[108,5.68],[50.6,5.68],[47.04,3.397]],
    [[-122,17.5],[4.96,17.5],[5.5,18.15],[5.5,91.21],[4.51,92.11],[-122,92.11]],
    [[20.5,18.15],[21.13,17.5],[122,17.5],[122,92.11],[21.56,92.11],[20.5,91.21]],
    [[-122,102.825],[122,102.825],[122,130],[-122,130]]
  ];
  for(const pts of pavements){
    const shape=new T.Shape(pts.map(([x,z])=>new T.Vector2(x,-z)));
    shape.closePath();
    const g=new T.ShapeGeometry(shape),p=g.attributes.position;
    for(let i=0;i<p.count;i++)g.attributes.uv.setXY(i,p.getX(i)/6,p.getY(i)/6);
    slabs.wrapS=slabs.wrapT=T.RepeatWrapping;
    const m=new T.Mesh(g,finishSurface('WALK',slabs));m.rotation.x=-PI/2;m.position.y=.132;m.receiveShadow=true;scene.add(m);
    for(let i=0;i<pts.length;i++){
      const [x,z]=pts[i],[u,v]=pts[(i+1)%pts.length],l=Math.hypot(u-x,v-z),n=Math.ceil(l/1.357);
      if(Math.min(Math.abs(x),Math.abs(u))>110)continue;
      frame(x,z,Math.atan2(z-v,u-x));
      for(let j=0;j<n;j++)box(l*(j+.5)/n,.072,0,l/n-.014,.153,.168,0xb5ab99);
    }
  }
  frame();
  for(const z of [8.18,11.14])for(const dz of [-.54,.54]){
    box(0,.008,z+dz,218,.013,.148,0x5c5550);
    box(0,.014,z+dz-.042,218,.01,.035,0x30352f);
    box(0,.017,z+dz+.017,218,.014,.071,0xb1aaa0);
  }
  // Extruded stone spandrels leave a genuine opening under every arch.
  const arches=new Map();
  function arch(x,y,z,r,depth,color,scale=1){
    if(!arches.has(r)){
      const path=new T.Shape();path.moveTo(-r,0);
      for(let i=0;i<=20;i++){const a=PI*i/20;path.lineTo(-r*Math.cos(a),r*Math.sin(a))}
      path.lineTo(r,r+.28);path.lineTo(-r,r+.28);path.closePath();
      arches.set(r,new T.ExtrudeGeometry(path,{depth:1,bevelEnabled:false}));
    }
    add(arches.get(r),color,x,y,z-depth/2,1,scale,depth);
  }
  function windowBay(x,y,z,w,h,shutter,trim,sidePanels){
    box(x,y,z,w+.29,h+.32,.16,trim);
    box(x,y,z+.095,w+.08,h+.09,.12,timber);
    box(x,y,z+.167,w,h,.03,glass);
    box(x,y+h*.21,z+.187,w-.06,h*.53,.01,0x49616a);
    box(x,y,z+.203,.065,h,.065,shutter);
    for(const yy of [-.19,.24])box(x,y+h*yy,z+.2,w,.052,.06,shutter);
    box(x,y-h*.5-.105,z+.16,w+.48,.15,.46,trim);
    box(x,y+h*.5+.14,z+.12,w+.38,.14,.36,trim);
    if(sidePanels)for(const s of [-1,1]){
      const sx=x+s*w*.714;
      box(sx,y,z+.13,w*.38,h,.15,shutter);
      for(let j=-5;j<=5;j++)box(sx,y+h*j/12,z+.214,w*.325,.042,.043,0x192e2b);
    }
  }
  function railing(x,y,z,w,c,stone){
    box(x,y+.88,z,w,.1,.15,c);box(x,y+.12,z,w,.13,.15,c);
    const n=Math.round(w/(stone?.29:.21));
    for(let i=0;i<n;i++){
      const dx=x+w*((i+.5)/n-.5);
      box(dx,y+.5,z,stone?.098:.036,.75,stone?.12:.04,c);
      if(stone)add(cone,c,dx,y+.45,z,.22,.43,.22);
    }
  }
  const display=shopfronts({add,box,rod,post,panel,texture});
  const kit={frame,display,prism,box,add,post,ball,rod,arch,label,solid,cone,windowBay,railing,sectionName:name=>section=name};
  postOffice(kit);
  blocks(kit);
  district(kit);
  streetDetails(kit);
  const headlightRing=new T.TorusGeometry(.166,.013,8,36);
  const carriageRoof=new T.CylinderGeometry(1.13,1.13,8.32,32,1,false,-PI/2,PI);
  const bolt=0xa48958;
  function tram(x,z,number,body,route) {
    frame(x,z,PI/2);
    solid(0,0,2.18,8.65);
    const dark=0x192822, stripe=0xe6b966,paint=0xf1dcb4;
    box(0,.36,0,1.78,.43,6.94,dark);
    for(let s of [-1,1]){
      for(let j=-2;j<=2;j++)box(s*.91,.29,j*.88,.103,.217,.76,0x2f2c21);
    }
    for(const k of [-2.2,2.2])for(const s of [-1,1]){
      rod(s*.45,.34,k,s*.63,.34,k,.33,0x1c201d);
      box(s*.86,.33,k,.12,.18,1.65,iron);
    }
    // 木車身腰板、窗頂通風口及上層的活動布簾。
    for(const s of [-1,1])for(let j=0;j<10;j++){
      const u=(j-4.5)*.787;
      box(s*1.065,3.981,u,.058,.094,.698,0x583d2d);
      if(j===1||j===5||j===6){
        const drop=.11+(j%3)*.112;
        box(s*1.08,3.97-drop/2,u,.03,drop,.653,0xd2b88c);
        box(s*1.085,3.97-drop,u,.045,.033,.674,0x674932);
      }
    }
    box(0,.85,0,2.09,.81,7.95,body);
    box(0,1.72,0,1.94,1.12,7.85,glass);
    box(0,2.61,0,2.12,.99,7.98,body);
    box(0,3.62,0,1.99,1.08,7.96,glass);
    box(0,4.22,0,2.21,.17,8.31,timber);
    add(carriageRoof,0xc4af88,0,4.295,0,1,1,.188,rot.setFromAxisAngle(new T.Vector3(1,0,0),-PI/2));
    for(let i=-4;i<=4;i++)box(.226*i,4.31+.211*Math.sqrt(1-(i*.2)**2),0,.026,.014,8.308,0x83694a);
    box(0,4.538,0,.61,.059,5.7,0x756d55);
    for(let j=-2;j<=2;j++)box(0,4.615,j*1.12,.472,.134,.39,0x574530);
    for(const y of [.53,1.13,2.23,2.36,3.06,4.12]){
      box(0,y,0,2.16,y===2.23?.11:.051,8.09,y===2.23?dark:stripe);
    }
    for(const s of [-1,1]){
      for(let j=0;j<10;j++){
        const zz=(j-4.5)*.787;
        for(const y of [1.66,3.61]){
          box(s*1.008,y,zz,.058,1,.74,paint);
          box(s*1.042,y,zz,.024,.89,.654,0x233738);
          box(s*1.057,y+.22,zz,.016,.39,.65,0x4c6669);
          box(s*1.07,y+.01,zz,.034,.049,.72,timber);
          box(s*1.064,y,zz+.36,.075,1.04,.063,body);
        }
        box(s*1.057,.84,zz,.023,.47,.7,j%2?body:0x1a4e3c);
        box(s*1.067,2.7,zz,.02,.62,.017,dark);
        for(const off of [-.307,.307]){
          box(s*1.079,.84,zz+off,.028,.478,.02,0x795c39);
          for(const y of [.64,1.03,2.418,3.019])ball(s*1.078,y,zz+off,.024,.028,.028,bolt);
        }
        if(j===0||j===9){
          box(s*1.086,1.4,zz,.053,1.664,.69,0x17231e);
          for(const dir of [-1,1]){
            box(s*1.12,1.402,zz+dir*.31,.045,1.69,.045,paint);
            post(s*1.153,1.28,zz+dir*.268,.019,1.44,brass);
          }
          for(let t=0;t<3;t++)box(s*(1.151-.021*t),.38+.178*t,zz,.115,.053,.719,0x81684b);
          for(let t=0;t<6;t++)box(s*1.12,.976+.067*t,zz,.035,.033,.65,0xaa8351);
        }
      }
      for(const a of [-1,1]){
        box(s*1.025,2.33,a*3.935,.12,3.75,.138,body);
        post(s*1.116,1.28,a*3.69,.027,1.88,brass);
      }
      label(s*1.083,2.695,0,6.6,.59,'香 港 電 車    HONG KONG TRAMWAYS',body,cream,s*PI/2,false,false);
      const angle=s<0?PI:0;
      for(const y of [1.67,3.62]){
        for(let k=-1;k<=1;k++){
          box(k*.66,y,s*4,.65,1,.096,paint);
          box(k*.66,y,s*4.06,.56,.86,.05,0x203636);
          box(k*.66,y+.21,s*4.094,.55,.36,.026,0x577375);
          box(k*.66,y+.02,s*4.116,.59,.05,.038,timber);
          box(k*.66+.31,y,s*4.08,.052,1.04,.08,body);
        }
        box(0,y-.48,s*4,2.18,.066,.32,paint);
      }
      for(let k=-8;k<=8;k++)box(k*.117,.832,s*3.98,.012,.52,.04,dark);
      box(0,2.7,s*4.04,2.04,.647,.158,body);
      label(0,2.71,s*4.135,1.89,.53,route,0x152623,white,angle);
      box(0,4.739,s*3.99,.7,.478,.13,timber);
      label(0,4.739,s*4.065,.67,.439,''+number,cream,dark,angle);
      label(s*.63,.85,s*4.007,.48,.32,''+number,body,cream,angle,false,false);
      rod(0,.834,s*4,0,.834,s*4.16,.199,brass);
      rod(0,.834,s*4.16,0,.834,s*4.196,.155,0xfff1c5);
      add(headlightRing,brass,0,.834,s*4.195,1,1,1);
      for(let j=-2;j<=2;j++){
        rod(.049*j,.733,s*4.201,.049*j,.943,s*4.201,.004,0xba9a60);
      }
      for(const k of [-1,1]){
        post(k*.985,1.84,s*4.086,.036,2.567,body);
        rod(k*.955,2.167,s*4,k*1.281,2.067,s*4.264,.016,iron);
        ball(k*1.281,2.021,s*4.28,.134,.229,.056,iron);
        for(let j=0;j<4;j++)box(k*.703,2.24+.037*j,s*4.079,.473,.015,.051,0x4b3f2d);
        for(const y of [.562,1.1,2.373,3.054])for(let j=0;j<7;j++)ball(k*(.1+.134*j),y,s*4.057,.023,.023,.026,bolt);
      }
      box(0,.441,s*4.06,2.21,.134,.26,dark);
      for(let j=-6;j<=6;j++)rod(j*.144,.334,s*4.01,j*.144,.127,s*4.43,.021,iron);
      box(0,.13,s*4.434,1.94,.07,.09,iron);
      for(const y of [1.36,1.5])box(0,y,s*4.145,2.02,.027,.03,brass);
    }
    box(0,4.56,.7,.54,.23,1.1,iron);
    rod(0,4.66,1,0,6.03,-2.92,.041,iron);
    rod(0,6.03,-2.92,0,4.39,-4.086,.01,iron);
    rod(0,4.7,.32,0,5.36,-1.01,.029,iron);
    rod(-.13,6,-2.92,.13,6,-2.92,.084,iron);
  }
  tram(-17.3,8.18,28,0x1e4b3c,'中 環  CENTRAL');
  tram(54,11.14,16,0x304439,'西 環  WESTERN');
  frame();
  for(const z of [8.18,11.14])rod(-99,5.984,z,97,5.984,z,.007,0x60605b);
  for(const anchor of [-76,-56,-34,-15,5.04,21,41,61,81]){
    for(const s of [-1,1]){
      const lamp=anchor===21&&s<0;
      const x=lamp?18.9:anchor,z=lamp?6.55:s===-1?(x>50?5.117:4.078):17.931;
      if((x===5.04&&s<0)||(x===41&&s<0))continue;
      solid(x,z,.341,.341);
      post(x,3.945,z,.074,7.83,iron);
      for(const [height,r,th] of [[.27,.262,.48],[.812,.18,.746],[1.24,.206,.114],[1.364,.141,.196],[5.721,.12,.23],[6.105,.115,.255],[7.498,.136,.15]]){
        post(x,height,z,r,th,iron);
      }
      ball(x,7.846,z,.176,.299,.176,iron);
      if(lamp){
        post(x,.053,z,.548,.119,0xb5ab99);
        for(let i=0;i<4;i++)post(x,.174+i*.113,z,.305-i*.015,.114,iron);
        post(x,7.981,z,.055,3.96,iron);
        for(const a of [-1,1]){
          rod(x,9.694,z,x+.319*a,9.573,z+.153,.048,iron);
          rod(x+.337*a,9.602,z+.152,x+.604*a,9.469,z+.25,.166,0x827969);
          ball(x+.603*a,9.395,z+.237,.33,.249,.33,white);
        }
      }else{
        rod(x,7.513,z,x,6.694,z-s*1.188,.03,iron);
        rod(x,6.657,z,x,6.657,z-s*1.242,.051,iron);
        add(cone,iron,x,6.575,z-s*1.21,.56,.218,.56);ball(x,6.35,z-s*1.21,.324,.366,.324,white);
      }
    }
    const support=z=>anchor===21?18.9+(z-6.55)*2.1/(17.931-6.55):anchor;
    for(const [z1,z2,h1,h2] of [[anchor===21?6.55:anchor===41?3.12:anchor>50?5.117:4.078,8.18,6.242,6.01],[8.18,11.14,6.01,6.01],[11.14,17.931,6.01,6.242]])rod(support(z1),h1,z1,support(z2),h2,z2,.01,iron);
  }
  frame();
  post(41,3.097,3.12,.062,6.23,iron);post(41,.546,3.12,.141,1.091,iron);solid(41,3.12,.29,.29);
  const hoop=new T.TorusGeometry(.45,.027,6,32);
  const hood=new T.CylinderGeometry(.543,.543,1.1,22,1,true,0,Math.PI*.65);
  const rimTube=new T.TorusGeometry(.535,.016,6,22,Math.PI*.65);
  function rickshaw(x,z,direction){
    frame(x,z,direction);solid(0,.49,1.4,2.94);
    for(const s of [-1,1]){
      const x=s*.62;
      add(hoop,iron,x,.48,0,1,1,1,rot.setFromAxisAngle(up,PI/2));
      for(let j=0;j<14;j++)rod(x,.48,0,x,.48+.44*Math.sin(j*tau/14),.44*Math.cos(j*tau/14),.009,iron);
      rod(x,.48,0,x*.63,.19,1.99,.036,timber);rod(x*.77,.661,.54,x*.76,1.87,-.29,.025,brass);
      box(x*.77,.975,.074,.065,.23,.87,red);
    }
    rod(-.69,.48,0,.69,.48,0,.052,iron);
    box(0,.67,0,1,.28,1.01,timber);box(0,.856,0,.92,.18,.8,red);
    box(0,1.17,-.41,.98,.78,.1,0x722f25,-.1);
    for(const s of [-1,1]){
      box(.443*s,1.17,-.474,.04,.71,.043,0xaa8051,-.1);
      rod(s*.63,.49,0,s*.535,1.53,-.46,.023,brass);
      rod(s*.496,1.03,-.39,s*.509,1.91,.38,.016,iron);
      rod(s*.499,.99,-.41,s*.52,1.856,.051,.016,iron);
    }
    for(const y of [.87,1.42])box(0,y,-.47+(1.22-y)*.115,.914,.044,.058,brass);
    for(const s of [-1,1]){
      rod(s*.642,.48,0,s*.705,.48,0,.083,brass);
      for(let j=0;j<5;j++)rod(s*.49,1.02,.34-j*.137,s*.5,1.28,.34-j*.137,.014,timber);
      box(s*.491,1.291,.06,.079,.069,.782,timber);
    }
    for(let i=-3;i<=3;i++)box(.121*i,.948,.012,.022,.018,.65,0x752e22);
    label(0,1.15,-.49,.49,.202,'H.K.  '+(271+Math.round(Math.abs(x*7+z))),0x382a20,cream,PI);
    add(hood,0x302923,0,1.408,.036,1,1,1,rot.setFromEuler(new T.Euler(PI,0,-PI/2)));
    for(let i=-2;i<=2;i++){
      add(rimTube,0x63523c,i*.259,1.408,.036,1,1,1,rot.setFromEuler(new T.Euler(0,PI/2,0)));
    }
    box(0,1.816,.476,1.12,.083,.15,0x3c3530);
    for(let k=-7;k<=7;k++)ball(.07*k,1.767,.52,.075,.095,.038,0x463529);
    box(0,.43,.77,.92,.073,.49,timber);
  }
  rickshaw(6.65,-9.24,PI-.17);rickshaw(17.85,-10.764,.117);
  rickshaw(-9.47,5.803,1.44);rickshaw(6.634,32.468,PI-.16);
  frame();
  const contact=texture(128,128,c=>{
    const g=c.createRadialGradient(64,64,1,64,64,64);g.addColorStop(0,'#1d1005db');g.addColorStop(.56,'#1d100568');g.addColorStop(1,'#1d100500');
    c.fillStyle=g;c.fillRect(0,0,128,128);
  });
  const ao=new T.MeshBasicMaterial({map:contact,transparent:true,opacity:.78,depthWrite:false});
  function shadeGround(x,z,w,d,y){
    const patch=new T.Mesh(new T.PlaneGeometry(w,d),ao);
    patch.rotation.x=-PI/2;patch.position.set(x,y,z);scene.add(patch);
  }
  shadeGround(-17.3,8.18,13,4.3,.032);shadeGround(54,11.14,13,4.3,.032);
  for(const [x,z] of [[6.65,-9.24],[17.85,-10.764],[-9.47,5.803],[6.634,32.468]])shadeGround(x,z,2.78,3.4,.033);
  shadeGround(2,-20,5,79,.151);shadeGround(-20,2,79,5,.151);
  for(const [x,z,a] of [[6.34,48.7,3.19],[19.62,68.2,-.07],[7.23,88.21,2.17],[35.75,5.329,1.76],[46.23,-6.051,2.14],[19.52,86.171,.31]]){
    rickshaw(x,z,a);shadeGround(x,z,2.636,3.19,.033);
  }
  // Period street dressing. These are inferred saloons, not individually identified vehicles.
  section="traffic";
  const rubber=0x1e1d1b,nickel=0xb9b3a4,black=0x1f2422;
  const tyre=new T.TorusGeometry(.316,.081,10,28), bead=new T.TorusGeometry(.229,.016,6,28);
  const fender=new T.TorusGeometry(.45,.047,7,30,Math.PI*.988);
  const quarter=new T.Quaternion().setFromAxisAngle(up,PI/2);
  const cabin=new T.Shape();
  cabin.moveTo(-1.904,.97);cabin.lineTo(-1.864,1.465);
  cabin.quadraticCurveTo(-1.815,1.771,-1.582,1.787);
  cabin.lineTo(.177,1.787);cabin.quadraticCurveTo(.37,1.787,.439,1.633);
  cabin.lineTo(.609,.968);cabin.closePath();
  const top=new T.ExtrudeGeometry(cabin,{depth:1.216,bevelEnabled:true,bevelSize:.073,bevelThickness:.08,bevelSegments:3});
  function saloon(x,z,a,coat){
    frame(x,z,a);solid(0,0,1.86,4.77);
    box(0,.454,0,1.17,.166,4.162,black);
    box(0,.747,-.652,1.412,.634,2.721,coat);
    add(top,black,.608,0,0,1,1,1,new T.Quaternion().setFromAxisAngle(up,-PI/2));
    box(0,1.39,.503,1.219,.501,.037,glass,-.258);
    box(0,1.39,.533,.028,.512,.03,nickel,-.258);
    box(0,1.382,-1.926,.97,.314,.077,glass,.082);
    box(0,.811,1.367,1.058,.646,1.44,coat);ball(0,1.104,1.357,1.075,.232,1.456,coat);
    box(0,.827,2.096,.895,.808,.12,nickel);
    box(0,.825,2.166,.781,.733,.045,rubber);
    for(let i=-10;i<=10;i++)box(i*.035,.827,2.194,.011,.714,.019,nickel);
    ball(0,1.266,2.083,.108,.118,.157,nickel);
    box(0,.519,2.22,.52,.155,.039,rubber);
    label(0,.519,2.25,.51,.143,String(1000+Math.floor(Math.abs(54*x+z*17))),rubber,white);
    for(const s of [-1,1]){
      rod(s*.515,1.63,.491,s*.22,1.375,.559,.012,iron);
      rod(s*.22,1.375,.559,s*.425,1.379,.559,.017,iron);
      box(s*.372,.974,-2.077,.13,.069,.137,red);
    }
    box(0,.714,-2.096,1.156,.562,.325,black);
    for(const s of [-1,1]){
      box(0,.381,s*2.313,1.713,.099,.11,nickel);
      box(s*.473,.399,2.31,.061,.245,.123,nickel);
      box(.72*s,.404,-.098,.389,.082,1.978,rubber);
      box(.916*s,.417,-.098,.038,.044,1.986,nickel);
      box(.712*s,1.089,-.635,.026,.034,2.556,nickel);
      box(.715*s,.767,-.731,.014,.604,.012,rubber);
      for(const u of [-1.52,-.971,-.147]){
        const w=u>-.3?.857:.432;
        box(s*.699,1.39,u,.031,.492,w,nickel);
        box(s*.717,1.39,u,.024,.454,w-.049,glass);
      }
      for(let u of [-1.397,-.495])box(s*.737,1.008,u,.042,.032,.159,nickel);
      for(let j=0;j<12;j++)box(s*.531,.957,.943+.049*j,.014,.249,.021,rubber,.18);
      rod(s*.633,.954,1.91,s*.633,.954,2.095,.156,nickel);
      rod(s*.633,.954,2.094,s*.633,.954,2.119,.133,0xfff1c5);
      rod(s*.47,.951,1.961,s*.774,.951,1.961,.026,black);
      ball(s*.672,.859,-2.012,.105,.147,.114,red);
      for(const U of [-1.488,1.432]){
        add(tyre,rubber,s*.706,.397,U,1,1,1,quarter);
        rod(s*.644,.397,U,s*.778,.397,U,.244,coat);
        add(bead,nickel,s*.782,.397,U,1,1,1,quarter);
        for(let j=0;j<13;j++){
          const p=tau*j/13;rod(s*.796,.397,U,s*.795,.397+.225*Math.sin(p),U+.225*Math.cos(p),.008,nickel);
        }
        ball(s*.806,.397,U,.132,.208,.208,nickel);
        add(fender,black,s*.73,.407,U,1,1,3.887,quarter);
      }
    }
    shadeGround(x,z,Math.abs(Math.cos(a))>.5?3.39:6.84,Math.abs(Math.cos(a))>.5?6.81:3.42,.024);
  }
  saloon(6.774,76.612,Math.PI-.044,0x453731);
  saloon(19.203,38.15,.013,0x2f3933);
  saloon(-12.712,93.482,Math.PI/2+.014,0x28353d);
  saloon(74.58,15.734,-Math.PI/2-.036,0x443737);
  saloon(-37.18,15.286,-Math.PI/2+.018,0x293638);
  section="street";
  frame();
  const furnitureEnd=blockers.length,firstPedestrian=scene.children.length;
  section="people";
  residents({add,rod,ball,post,box,frame,solid,shadeGround,sidewalk});
  const pedestrianBounds=blockers.splice(furnitureEnd);
  people.push(...scene.children.slice(firstPedestrian));
  const materials=new Map(),details=[];
  for(const {shape,kind,section,small,matrices,colors} of batches.values()){
    if(!materials.has(kind))materials.set(kind,finishSurface(kind));
    if(shape.attributes.color)materials.get(kind).vertexColors=true;
    const mesh=new T.InstancedMesh(shape,materials.get(kind),matrices.length);
    matrices.forEach((m,i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,colors[i])});
    mesh.castShadow=!small&&kind!=='HILLSIDE'&&kind!=='SEA'&&kind!=='PANE'&&kind!=='OFFICE'&&kind!=='SHOP_GLASS';
    mesh.receiveShadow=true;
    mesh.computeBoundingSphere();
    if(!small&&kind!=='SEA'&&(section==='harbour'||(section==='people'&&mesh.boundingSphere.center.z< -63)))mesh.layers.enable(1);
    mesh.matrixAutoUpdate=false;
    scene.add(mesh);
    if(small)details.push({mesh,pedestrian:section==='people'});
    if(section==='people')people.push(mesh);
  }
  blockers.push(...pedestrianBounds);
  function sidewalk(x,z){
    return pavements.some(poly=>{
      let inPoly=false;
      for(let i=0,j=poly.length-1;i<poly.length;j=i++){
        const [a,b]=poly[i],[c,d]=poly[j];
        if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)inPoly=!inPoly;
      }
      return inPoly;
    });
  }
  let peopleOn=true;
  function updateDetail(camera,distance,aerial){
    for(const {mesh,pedestrian} of details){
      mesh.visible=(!pedestrian||peopleOn)&&!aerial&&mesh.boundingSphere.distanceToPoint(camera.position)<distance;
    }
  }
  return {blockers,sidewalk,updateDetail,setPeople(visible){
    peopleOn=visible;
    people.forEach(m=>m.visible=visible);
    blockers.length=furnitureEnd;
    if(visible)blockers.push(...pedestrianBounds);
  }};
}
