// Neighbouring blocks establish the street widths, horizons and directions.
// Their secondary elevations are simplified; the post office is modelled separately.
import * as T from 'three';
export function blocks({frame,prism,box,post,arch,windowBay,railing,label,solid,ball,add,rod,sectionName}) {
  const PI=Math.PI,stone=0xe4dcca,white=0xeee7d5,paint=0xcfc7b4,shade=0x978d7b,iron=0x29393c,teak=0x583e30,glass=0x3e5351;
  const tau=2*PI;
  function elevation(x,z,a,bays,step,n,style){
    frame(x,z,a);
    const width=bays*step,d=style===1?3.77:4.18;
    const plaster=style===2?0xb69e81:stone;
    const h=5+n*d;
    box(0,h/2,-4.36,width,h,5.4,plaster);
    if(a!==.49)solid(0,-1.41,width,3.19);
    for(let j=0;j<bays;j++){
      const center=(j+.5)*step-width/2,X=center-step/2;
      box(center,2.24,-1.58,step-.37,4.36,.22,teak);
      for(const s of [-1,0,1])box(center+s*step*.285,2.036,-1.427,step*.261,3.72,.106,glass);
      if(style===1){
        box(X,h*.5,-.112,.613,h,.52,paint);
        box(X,2.32,.035,.83,4.67,.62,shade);
        for(let k=0;k<n;k++){
          const y=5+k*d;
          box(center,y+1.75,-.48,step-.4,d,.53,0xb3aa97);
          for(const s of [-1,0,1]){
            const xx=center+s*step*.255;
            box(xx,y+1.914,-.18,step*.227,2.565,.141,iron);
            box(xx,y+2.51,-.072,step*.199,1.17,.079,glass);
            box(xx,y+1.933,-.01,.034,2.475,.124,paint);
            box(xx,y+1.55,-.01,step*.213,.063,.089,paint);
            box(xx,y+.152,-.177,step*.221,.637,.347,0x837761);
          }
          box(center,y+.582,-.074,step-.61,.112,.441,white);
          box(X,y+.872,.147,.149,d,.137,white);
        }
      }else{
        post(X,2.488,0,.274,4.962,stone);
        post(X,.66,0,.369,1.322,shade);
        post(X,4.61,0,.416,.267,stone);
        for(let k=0;k<n;k++){
          const y=5+k*d;
          windowBay(center,y+1.82,-1.591,1.92,2.86,teak,paint,false);
          post(X,y+d*.5,0,.198,d,white);
          post(X,y+.49,0,.297,.979,plaster);
          post(X,y+2.611,0,.316,.176,plaster);
          if(style===0)arch(center,y+2.669,-.145,step*.5,.648,plaster,.706);
          if(style===2){
            for(const s of [-1,1])box(X+s*.302,y+3.356,0,.092,1.296,.135,white,0,0,-s*.48);
            if((j+2*k)%5===2)box(center,y+3.326,.123,step-.433,1.344,.078,0xc0ad8c,.114);
          }
          railing(center,y,.101,step,plaster,true);
        }
      }
    }
    for(let i=0;i<=n;i++){
      if(style===1&&i>0&&i!==n&&i!==n-2)continue;
      const y=5+i*d;
      box(0,y-.149,-.706,width+.212,.288,2.296,white);
      box(0,y-.393,-.572,width+.129,.138,1.741,shade);
      if(style===1)box(0,y+.067,-.602,width+.47,.115,2.785,stone);
    }
    box(0,h+.422,-.167,width+.208,.93,.38,plaster);
    box(0,h+.927,-.167,width+.319,.147,.66,white);
    if(style===2)for(let j=0;j<bays;j++){
      const xx=(j+.5)*step-width/2;
      box(xx,h+.478,.054,2.65,.438,.049,shade);
      for(let k=-2;k<=2;k++)box(xx+k*.523,h+.474,.105,.096,.538,.18,stone);
    }
  }
  // Union Building: the curved Canadian Pacific arcade directly opposite the GPO.
  const theta=.49,l=43.56;
  prism([[23.2,-44.4],[64,-44.4],[64,-18.8],[25.81,1.4],[23.2,-.92]],0,25.92,paint);
  elevation(21.41,-22.62,-PI/2,11,3.96,5,0);
  elevation(25.81+Math.cos(theta)*l/2,3.42-Math.sin(theta)*l/2,theta,11,3.96,5,0);
  elevation(25.81+Math.cos(theta)*(l+18),3.42-Math.sin(theta)*(l+18),theta,9,4,4,2);
  prism([[63,-44.4],[94,-44.4],[94,-36.02],[63,-19.52]],0,21.58,paint);
  frame(42,-44.22,PI);
  for(let i=-4;i<=4;i++){
    for(let j=0;j<6;j++)windowBay(i*4.12,2.226+j*4.261,.365,1.973,2.702,teak,stone,false);
  }
  const radius=4.4;
  for(let i=0;i<5;i++){
    const a=-(i+.5)*PI/10,r=radius*Math.cos(PI/20),w=2*radius*Math.sin(PI/20);

    frame(25.81+Math.sin(a)*r,-.98+Math.cos(a)*r,a);
    solid(0,-.553,w,1.46);
    box(0,12.941,-2.386,w,25.91,1.36,paint);
    box(0,2.31,-1.528,w-.032,4.62,.282,glass);
    for(let j=0;j<6;j++){
      const y=j===0?.063:5+4.18*(j-1);
      box(0,y-.115,-.654,w+.187,.31,2.24,white);
      if(j>0){
        box(0,y-.365,-.543,w+.128,.19,1.68,paint);
        railing(0,y,.155,w,white,true);
        arch(0,y+2.734,-.097,w/2,.429,white,.834);
        box(0,y+3.897,-.144,w+.05,.526,.43,stone);
        box(0,y+1.821,-1.658,w*.827,2.98,.095,windowColor(i));
      }
      post(-w/2,y+(j?1.414:2.42),0,j?.136:.173,j?2.85:4.84,white);
      post(-w/2,y+.222,0,.217,.448,paint);
      post(-w/2,y+(j?2.719:4.004),0,.224,.18,paint);
    }
    box(0,4.37,.031,w+.087,.943,.42,0x544938);
    label(0,4.369,.265,w+.087,.861,'CANADIAN  PACIFIC',0x493f33,white,0,false,false,[4-i,5]);
    for(const y of [4.894,17.466,25.899])box(0,y,-.51,w+.24,.218,2.109,white);
    railing(0,25.948,0,w,stone,true);
  }
  function windowColor(i){return i%2?glass:iron}
  frame(25.81,3.42,.49);
  box(4.467,4.37,-.12,8.96,.91,.217,0x493f33);
  label(4.467,4.37,.013,8.801,.79,'CANADIAN  PACIFIC',0x493f33,white);
  for(let j=1;j<9;j++)solid(3.96*j,-1.21,3.74,1.65);
  // The western return of Jardine House and its deep, open galleries.
  frame();box(-19,8.74,33.42,40.431,17.5,21.11,stone);solid(-19,33.42,40.431,21.11);
  elevation(-19,20,PI,11,4,3,2);
  elevation(3,32,PI/2,6,4,3,0);
  frame(3,32,PI/2);
  for(let j=0;j<6;j++){
    const x=(j-2.5)*4;
    arch(x,3.247,-.208,1.759,.697,paint,.927);
    for(let k=0;k<9;k++)box(x-2,.271+.357*k,0,.752,.345,.71,stone);
    box(x-2,3.203,.067,.961,.191,.923,0xe2d7c5);
    for(const s of [-1,1])post(x+s*1.703,6.323,.133,.115,2.62,white);
    box(x,9.077,.125,4.04,.195,.856,white);
    for(let y of [9.388,13.578])box(x-2,y+2.051,.139,.492,4.134,.619,paint);
  }
  frame(3,20,PI/2);
  for(let j=0;j<4;j++)post(0,2.16+j*4.22,0,.248,4.7,white);
  box(0,8.6,-1.3,3.1,17.3,2.8,stone);
  for(let y of [4.845,9.006,13.165,17.342])box(0,y,-.872,2.531,.331,2.685,white);
  // Gloucester Building: a steel-framed nine-storey block with stepped clock turret.
  frame();box(48,17.631,44,44,35.27,42,0xbcb2a1);solid(48,44,44,42);
  elevation(23,42,-PI/2,11,4,8,1);elevation(45,20,PI,11,4,8,1);
  frame(23,20);
  box(2.196,17.544,2.211,4.116,35.085,4.164,stone);
  label(8.921,4.069,-.377,12.397,.9,'GLOUCESTER  BUILDING',iron,white,PI);
  label(-.396,4.069,9,12.397,.9,'GLOUCESTER  HOTEL',iron,white,-PI/2);
  // A dark frame with pale tiles, just below the first cornice.
  label(-.42,3.884,1.78,2.62,.5,'PEDDER  STREET',white,iron,-PI/2);
  label(1.84,3.884,-.42,3.257,.5,'DES VOEUX ROAD C.',white,iron,PI);
  const clockX=30.25,clockZ=27.25;
  frame(clockX,clockZ);
  for(const [y,w,h,c] of [[36,9,4,paint],[40,7.86,6.2,stone],[43.31,8.22,.51,paint],[43.91,6.89,.75,shade],[44.921,5.26,1.28,paint],[45.91,3.84,.83,white]])box(0,y,0,w,h,w,c);
  for(let j=0;j<4;j++){
    frame(clockX,clockZ,j*PI/2);
    for(const s of [-1,1])for(let k=0;k<3;k++)box(s*(2.696+.359*k),40.413,4,.191,5.397,.272,white);
    rod(0,40.26,3.905,0,40.26,4.06,2.066,iron);
    rod(0,40.26,4.06,0,40.26,4.136,1.906,white);
    for(let k=0;k<12;k++)box(1.55*Math.sin(k*PI/6),40.26+1.55*Math.cos(k*PI/6),4.157,.11,.35,.06,iron,0,0,-k*PI/6);
    rod(0,40.26,4.192,-.74,40.826,4.192,.085,iron);rod(0,40.26,4.202,1.103,40.93,4.202,.058,iron);
  }
  // Parapets, service roofs and weathered sheet seams. Upper profiles are inferred.
  for(const [cx,cz,y,w,d] of [[-19,33.42,17.55,40.42,21.11],[48,44,35.31,43.96,41.87]]){
    frame(cx,cz);
    box(0,y+.027,0,w,.069,d,0x918675);
    for(const s of [-1,1]){
      box(s*(w/2-.115),y+.43,0,.245,.83,d,paint);
      box(0,y+.43,s*(d/2-.115),w,.83,.245,paint);
    }
    for(let j=-Math.floor(w/4.74);j<=Math.floor(w/4.74);j++)box(j*2.37,y+.071,0,.028,.03,d-.43,shade);
    for(const side of [-1,1]){
      box(side*10.44,y+.768,3.21,5.65,1.49,9.95,paint);
      for(let q of [-1,1])box(side*10.44+q*1.46,y+1.827,3.21,3.116,.096,10.21,0x766b5d,0,0,-q*.22);
      for(let k=0;k<4;k++)box(side*10.44+2.829,y+.894,.203+k*1.956,.058,.68,1.44,iron);
      box(side*12.46,y+1.155,-8.91,1.423,2.266,1.164,shade);
      box(side*12.46,y+2.26,-8.91,1.638,.184,1.371,stone);
    }
  }
  // The roofed Blake Pier and harbour lie beyond the north end of the street.
  frame();box(0,-.627,-189,466,.179,248,0x779698);
  box(13,-.038,-80,10.1,.389,31.166,shade);
  for(const side of [-1,1]){
    for(let j=0;j<7;j++){
      const z=-68-j*4.31;
      post(13+side*3.816,2.02,z,.111,4.112,iron);
      rod(13+side*3.816,3.948,z,13,5.614,z,.086,iron);
      rod(13+side*3.816,3.92,z,13,3.92,z,.069,iron);
      rod(13+side*3.816,2.656,z,13+side*2.452,3.924,z,.053,iron);
    }
    box(13+side*2.05,4.864,-80.96,4.666,.137,27.178,0x726e68,0,0,-side*.416);
  }
  // Smaller craft near the pier mark the waterfront, with the far shore behind.
  for(const [cx,cz,a,s] of [[-9,-86,.76,.97],[27,-80,1.1,.88],[5,-113,-1.29,.56],[45,-125,.31,.8]]){
    frame(cx,cz,a);
    ball(0,-.453,0,3.15*s,1.927*s,12.21*s,teak);
    box(0,.424,-.65,2.51*s,.163,6.31*s,shade);
    for(const i of [-1,1])for(let k=-2;k<=2;k++)post(i*1.164*s,1.05,k*s-.67,.049,1.27,teak);
    box(0,1.671,-.65,2.78*s,.121,5.173*s,paint);
    post(0,2.548,2.191*s,.049,4.692,teak);
    rod(0,4.721,2.191*s,0,.12,5.47*s,.016,teak);
  }
  frame();
  for(let x=-115;x<140;x+=11){
    ball(x,-4,-208,68,26+15*Math.sin(x*.035)+5*Math.cos(x*.119),41,0x789289);
  }
  // Recessed massing beyond the documented corners is kept out of the walking area.
  sectionName('backdrop');
  for(const sign of [-1,1]){
    const X=sign<0?-76:93;
    for(const z of [-22,42]){
      if(sign>0&&z<0)continue;
      frame();box(X,10.81,z,44,21.62,41,paint);
      elevation(X,z<0?1:20,z<0?0:PI,11,4,4,2);
    }
  }
  frame();
  // The southern skyline rises behind Queen's Road.
  // Uneven hillside beyond the street. Only the ridge is in sight, not a surveyed contour.
  for(let layer=0;layer<2;layer++){
    const verts=[],faces=[];
    for(let i=0;i<=400;i++){
      const x=(i-200)*1.05,z=199+42*layer+6*Math.cos(x*.087);
      const y=66+27*layer+8*Math.sin(x*.038+layer)+6*Math.cos(x*.086)+2.24*Math.sin(x*.25)+.572*Math.sin(i*18.137)+.794*Math.cos(i*34.19);
      verts.push(x,-3,z-21,x,y,z);
      if(i){const j=i*2;faces.push(j-2,j-1,j,j-1,j+1,j)}
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setIndex(faces);g.computeVertexNormals();
    add(g,layer?0x5a7b7b:0x6c8172,0,0,0,1,1,1);
  }
  for(const s of [-1,1])for(let j=0;j<4;j++){
    const h=14+3.4*(j%3);
    for(const z of [-19,39]){
      box(s*(123+j*19),h/2,z,18.91,h,38,0x988e83);
      box(s*(123+j*19),h,z,19.51,.7,38.74,stone);
    }
  }
  for(const s of [-1,1]){
    frame();box(13+s*71,11.11,77,39,22.22,24,paint);
    elevation(13+s*71,90,0,10,4,4,2);
  }
  frame();box(114,11.44,-35,17,22.88,54,0xbeb6a5);
  // Model only the silhouettes outside the reconstructed blocks.
  for(let s of [-1,1]){
    for(let i=0;i<7;i++){
      frame(13+s*(80+i*17.8),0);
      for(const z of [72.76,117.83]){
        const h=13+((i*7+Math.floor(z)+3*s)%6)*2.537;
        box(0,h/2,z,17.81,h,26.206,i%2?paint:shade);
        box(0,h,z,18.14,.62,26.75,white);
        const dir=z>100?-1:1;
        for(let v=5.15;v<h-1;v+=3.56)for(let x=-6;x<=6;x+=3)box(x,v,z+dir*13.142,1.68,2.45,.186,glass);
      }
    }
    frame();
    for(let i=0;i<9;i++){
      const x=s*(127.3+8.73*i),h=11+2.618*((i+3)%5);
      box(x,h/2,-29,8.74,h,50.22,paint);
      box(x,h,-29,8.995,.49,50.46,stone);
      for(let y=4.556;y<h;y+=3.742)for(let q of [-2.39,0,2.39])box(x+q,y,-3.78,1.21,2.33,.246,glass);
    }
  }
  frame();
  // A low-contrast continuation in the distance prevents roads ending on an empty horizon.
  for(let s of [-1,1])for(let j=-3;j<=5;j++){
    const h=18+4.36*((j+4)%3),z=35+19.612*j,x=s*(214+Math.sin(j*2.4)*9);
    box(x,h/2,z,25,h,20.14,0xa89d8a);
    for(let y=5.5;y<h;y+=3.46)for(let u=-8;u<=8;u+=3.46)box(x-s*12.51,y,z+u,.184,2.177,1.92,shade);
  }
  sectionName('street');frame();
}
