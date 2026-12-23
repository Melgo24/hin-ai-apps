// Neighbouring blocks establish the street widths, horizons and directions.
// Their secondary elevations are simplified; the post office is modelled separately.
import * as T from 'three';
export function blocks({frame,display,prism,box,post,arch,windowBay,railing,label,solid,ball,add,rod,sectionName}) {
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
      if(style===1||style===0){
        if((j%3!==0||style===1)&&Math.abs(x)<69)display(center,-1.338,step-.28,(j+style)%6);
        box(center,3.772,-1.291,step-.201,.106,.195,teak);
        for(let k=-3;k<=3;k++)box(center+k*step*.12,4.054,-1.301,.039,.509,.077,teak);
      }
      if(style===1){
        box(X,h*.5,-.112,.613,h,.52,paint);
        for(let i=0;i<12;i++)box(X,.29+i*.378,.035,.855,.359,.684,i%4?stone:paint);
        box(X,.416,.044,.904,.613,.783,shade);
        box(X,4.492,.03,.974,.236,.835,white);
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
          if(style===0){
            const flat=n===5?k===2:k===1;
            if(flat)box(center,y+3.791,-.146,step,.78,.642,plaster);
            else arch(center,y+2.669,-.145,step*.5,.648,plaster,.706);
            if(j%3===1&&k<2){
              const h=1.06+.38*((j+k)%3);
              box(center,y+3.37-h/2,-.428,step-.65,h,.048,0xb6a181);
              box(center,y+3.37-h,-.425,step-.62,.073,.1,teak);
            }
            if(k<2||j%2===0)box(X,y+2.527,.01,.566,.079,.585,shade);
            if(k===0||k===3)post(X,y+.905,.057,.237,.157,white);
          }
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
  for(let i=0;i<3;i++){
    const a=-(i+.5)*PI/6,r=radius*Math.cos(PI/12),w=2*radius*Math.sin(PI/12);

    frame(25.81+Math.sin(a)*r,-.98+Math.cos(a)*r,a);
    solid(0,-.553,w,1.46);
    box(0,12.941,-2.386,w,25.91,1.36,paint);
    box(0,2.31,-1.528,w-.032,4.62,.282,glass);
    display(0,-1.346,w-.08,1);
    for(let j=0;j<6;j++){
      const y=j===0?.063:5+4.18*(j-1);
      box(0,y-.115,-.654,w+.187,.31,2.24,white);
      if(j>0){
        box(0,y-.365,-.543,w+.128,.19,1.68,paint);
        railing(0,y,.155,w,white,true);
        if(j===3)box(0,y+3.731,-.093,w,.88,.429,white);
        else if(j>=4){
          for(const s of [-1,1])arch(s*w*.25,y+2.705,-.097,w/4,.429,white,1.53);
          post(0,y+1.336,0,.094,2.683,white);
          post(0,y+2.648,0,.151,.131,stone);
          post(0,y+.517,0,.125,.854,paint);
        }else arch(0,y+2.562,-.097,w/2,.429,white,1.125);
        box(0,y+3.897,-.144,w+.05,.526,.43,stone);
        windowBay(0,y+1.92,-1.638,1.376,2.81,teak,shade,false);
        for(const s of [-1,1]){
          box(s*.866,y+1.921,-1.468,.283,2.772,.127,0x345049);
          for(let k=0;k<14;k++)box(s*.866,y+.684+k*.19,-1.396,.244,.101,.066,0x253934,-.48);
        }
      }
      post(-w/2,y+(j?1.414:2.42),0,j?.136:.173,j?2.85:4.84,white);
      post(-w/2,y+.222,0,.217,.448,paint);
      post(-w/2,y+(j?2.719:4.004),0,.224,.18,paint);
    }
    for(const y of [.251,.433,3.848,4.034,4.891,5.014,17.413,25.87])post(-w/2,y,0,.283,.126,white);
    box(0,4.37,.031,w+.087,.943,.42,0x544938);
    label(0,4.369,.265,w+.087,.861,'CANADIAN  PACIFIC',0x493f33,white,0,false,false,[2-i,3]);
    for(const y of [4.894,17.466,25.899])box(0,y,-.51,w+.24,.218,2.109,white);
    railing(0,25.948,0,w,stone,true);
  }
  frame(25.81,3.42,.49);
  for(const x of [0,11.88,27.72]){
    post(x,12.972,.344,.068,25.875,0x4a4940);
    for(let k=.8;k<25;k+=3.15)post(x,k,.344,.096,.148,0x675b49);
  }
  box(4.467,4.37,-.12,8.96,.91,.217,0x493f33);
  label(4.467,4.37,.013,8.801,.79,'CANADIAN  PACIFIC',0x493f33,white);
  for(let j=1;j<9;j++)solid(3.96*j,-1.21,3.74,1.65);
  // 兩座斜切街角的入口各有獨立立面，兩側牆到轉角即止。
  frame();box(-19,8.74,33.42,40.431,17.5,21.11,stone);solid(-19,33.42,40.431,21.11);
  elevation(-21,20,PI,10,4,3,0);
  elevation(3,34,PI/2,5,4,3,0);
  for(const [x,z,a,count] of [[3,34,PI/2,5],[-21,20,PI,10]]){
    frame(x,z,a);
    for(let j=0;j<count;j++){
      const u=(j+.5-count/2)*4;
      arch(u,3.247,-.208,1.759,.697,paint,.927);
      for(let k=0;k<9;k++)box(u-2,.271+.357*k,0,.752,.345,.71,stone);
      box(u-2,3.203,.067,.961,.191,.923,0xe2d7c5);
      for(const s of [-1,1])post(u+s*1.703,6.323,.133,.115,2.62,white);
      box(u,9.077,.125,4.04,.195,.856,white);
      for(let y of [9.388,13.578])box(u-2,y+2.051,.139,.492,4.134,.619,paint);
    }
  }
  frame(1,22,3*PI/4);solid(0,-.65,5.66,1.4);
  box(0,8.64,-2.12,5.74,17.28,1.71,paint);
  for(const y of [0,5,9.18,13.36]){
    windowBay(0,y+2.09,-1.253,2.68,3.49,teak,paint,false);
    const spring=y+(y===0?3.11:2.55);
    if(y!==9.18)arch(0,spring,-.18,1.72,.68,stone,.91);
    else box(0,y+3.76,-.222,3.62,.866,.59,stone);
    for(const s of [-1,1]){
      box(s*2.24,y+2.12,-.146,1.132,4.387,.767,stone);
      post(s*1.69,y+1.53,.177,.17,3.09,white);
      post(s*1.69,spring-.072,.177,.262,.197,white);
      if(y>0)post(s*1.43,y+1.78,.107,.117,3.584,white);
    }
    if(y>0)railing(0,y,.107,3.42,white,true);
  }
  for(const y of [4.93,9.13,13.33,17.46])box(0,y,-.653,5.99,.301,2.493,white);
  // 怡和洋行早期廣告可見的高台、雙窗、挑簷與旗桿。頂層尺度屬推算。
  box(0,19.12,-1.615,5.37,3.448,4.197,stone);
  for(const s of [-1,1]){
    windowBay(1.12*s,19.115,.538,1.455,1.78,iron,paint,false);
    for(let i=0;i<3;i++)box((.69+i*.756)*s,20.678,.643,.241,.516,.807,paint);
  }
  for(const [y,w,h] of [[20.97,6.1,.33],[21.47,4.87,.81],[21.997,4.95,.22],[22.55,3.54,1],[23.156,3.75,.21]])box(0,y,-1.636,w,h,w*.87,white);
  post(0,24.8,-1.66,.047,3.354,iron);
  frame();box(48,17.631,44,44,35.27,42,0xbcb2a1);solid(48,44,44,42);
  elevation(23,44,-PI/2,10,4,8,1);elevation(47,20,PI,10,4,8,1);
  frame(25,22,-3*PI/4);solid(0,-.58,5.66,1.49);
  box(0,17.58,-2.019,5.715,35.16,1.101,paint);
  for(let j=0;j<9;j++){
    const y=j?5+3.77*(j-1):.132;
    windowBay(0,y+1.71,-1.372,3.94,2.961,iron,shade,false);
    box(0,y-.119,-.671,5.96,.252,2.439,white);
    if(j){
      box(0,y+.35,.214,5.754,.725,.239,stone);
      box(0,y+.753,.214,5.863,.106,.341,white);
      if(j===1||j===7)for(let k=-11;k<=11;k++)box(k*.22,y+.37,.336,.126,.126,.03,shade,0,0,PI/4);
    }
    for(const s of [-1,1]){
      box(s*2.702,y+1.909,-.37,.514,3.975,.877,paint);
      if(!j)for(let k=0;k<11;k++)box(s*2.65,.319+k*.405,-.13,.694,.39,.713,stone);
    }
  }
  box(0,35.35,-.443,6.03,.332,2.458,white);
  frame(23,20);
  label(9.9,4.069,-.377,11.481,.9,'GLOUCESTER  BUILDING',iron,white,PI);
  label(-.396,4.069,10,11.013,.9,'GLOUCESTER  HOTEL',iron,white,-PI/2);
  label(-.42,3.124,4.26,2.62,.5,'PEDDER  STREET',white,iron,-PI/2);
  label(4.55,3.124,-.42,3.257,.5,'DES VOEUX ROAD C.',white,iron,PI);
  const clockX=30.25,clockZ=27.25;
  frame(clockX,clockZ);
  for(const [y,w,h,c] of [[36,9,4,paint],[40,7.86,6.2,stone],[43.31,8.22,.51,paint],[43.91,6.89,.75,shade]])box(0,y,0,w,h,w,c);
  add(new T.CylinderGeometry(3.05,4.567,2.652,4,1,false,PI/4),0x827866,0,45.536,0,1,1,1);
  post(0,47.282,0,.079,1.22,iron);
  // 相片 37544 的圖說指明直徑為十呎。
  const dial=new T.TorusGeometry(1.524,.069,6,48),face=new T.CircleGeometry(1.522,48);
  const numerals=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'];
  for(let j=0;j<4;j++){
    frame(clockX,clockZ,j*PI/2);
    for(const s of [-1,1]){
      box(s*3.722,40.413,3.939,.226,5.397,.163,white);
      for(let i=0;i<3;i++)box(s*(.623+i*.421),45.635,2.653,.152,1.761,.141,iron,-.386);
    }
    add(dial,iron,0,40.26,4.078,1,1,1);
    add(face,white,0,40.26,4.036,1,1,1);
    for(let k=0;k<12;k++){
      const a=k*PI/6;
      label(1.216*Math.sin(a),40.26+1.216*Math.cos(a),4.06,.419,.369,numerals[k],white,iron,0,false,false);
    }
    rod(0,40.26,4.148,-.562,40.708,4.148,.069,iron);
    rod(0,40.26,4.148,.861,39.551,4.148,.049,iron);
    ball(0,40.26,4.15,.19,.19,.19,iron);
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
