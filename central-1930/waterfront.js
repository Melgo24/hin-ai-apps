import * as T from 'three';

// 卜公碼頭。工程記錄兩處闊度不一，依詳述採用四十呎，棚頂按照片推算。
export function waterfront({frame,add,box,post,ball,rod}){
  const iron=0x304340,stone=0xada397,wood=0x583d2d,roof=0x596159;
  frame();
  box(0,-.627,-189,510,.179,248,0x779698);
  box(13,-.571,-70.95,38.405,1.234,12.192,stone);
  box(13,-.122,-107.46,12.192,.473,60.96,0x968f80);
  for(let j=-17;j<=17;j++)box(13+j*1.089,.062,-65.59,1.069,.066,.554,stone);
  for(let j=0;j<109;j++)box(13,.116,-77.31-j*.556,12.105,.025,.54,j%3?0xaa9f8b:0xab9e8b);
  for(const side of [-1,1]){
    const x=13+side*4.35;
    for(let j=0;j<14;j++){
      const z=-78.6-4.315*j;
      post(13+side*5.465,-.676,z,.216,1.591,iron);
      post(x,1.921,z,.104,3.69,iron);
      for(const [y,r,h] of [[.373,.185,.49],[.647,.134,.11],[2.85,.156,.145],[3.604,.217,.209]])post(x,y,z,r,h,iron);
      for(const t of [-1,1]){
        rod(x,2.533,z,x,3.769,z+t*1.656,.053,iron);
        rod(x,3.103,z,x,3.769,z+t*.708,.039,iron);
      }
      rod(x,3.762,z,13,5.619,z,.081,iron);
      rod(x,3.746,z,13,3.746,z,.063,iron);
      rod(x,2.651,z,13+side*3.031,3.759,z,.059,iron);
      for(let k=1;k<5;k++)rod(x-side*k,3.775,z,x-side*k,3.752+k*.422,z,.027,iron);
      if(j%3===1)for(let t=0;t<5;t++)box(13+side*6.51,.081-t*.178,z+.535*t,1.09,.165,.57,stone);
      else{
        const u=13+side*5.776;
        post(u,.526,z,.056,.817,iron);
        if(j!==13)for(const y of [.52,.929])rod(u,y,z,u,y,z-4.314,.035,iron);
      }
    }
    box(x,3.754,-106.792,.209,.258,58.842,iron);
    box(13+side*2.544,4.662,-106.792,5.536,.133,55.99,roof,0,0,-side*.391);
    for(let j=0;j<=90;j++){
      const z=-78.91-j*.616;
      rod(13,5.76,z,13+side*5.094,3.684,z,.027,0x7f847d);
    }
    for(const s of [-1,1]){
      const z=-106.792+s*27.89;
      // 兩端向外伸出嘅斜簷
      for(let i=0;i<14;i++){
        const t=(i+.5)/14;
        box(13+side*2.543,3.562-t*.675,z+s*(.414+t*3.37),5.144,.112,.271,roof,.191*s);
      }
      post(x,1.552,z+s*3.549,.126,2.989,iron);
      rod(x,2.874,z+s*3.549,x,3.715,z,.093,iron);
      rod(x,2.875,z+s*3.549,13,2.875,z+s*3.549,.073,iron);
      rod(x,1.941,z+s*3.549,x-side*1.147,2.879,z+s*3.549,.056,iron);
      for(let i=0;i<4;i++)rod(13+side*i*1.31,3.53,z+s*.42,13+side*i*1.31,2.875,z+s*3.789,.038,iron);
    }
    for(let i=0;i<2;i++){
      const u=13+side*(6.76+i*10.566);
      post(u,1.731,-75.645,.073,3.362,iron);
      post(u,.496,-75.645,.201,.876,iron);
      post(u,3.287,-75.645,.265,.174,iron);
      ball(u,3.597,-75.645,.472,.596,.472,0xfff1c5);
      post(u,3.915,-75.645,.26,.085,iron);
    }
  }
  box(13,5.723,-106.792,.287,.201,56.133,iron);
  // 窄木船船殼沿龍骨收尖。遠處輪船、海岸及山形均為視覺補景。
  const hull=new T.BufferGeometry(),v=[],tri=[];
  for(let i=0;i<=16;i++){
    const t=i/8-1,beam=Math.pow(1-t*t,.63),z=t*5.96;
    for(const s of [-1,1])v.push(s*1.49*beam,.31*t*t,z,s*1.17*beam,-.682,z);
    if(i)for(const k of [0,2]){
      const a=4*i+k;
      if(k)tri.push(a-4,a,a-3,a-3,a,a+1);
      else tri.push(a-4,a-3,a,a-3,a+1,a);
    }
  }
  hull.setAttribute('position',new T.Float32BufferAttribute(v,3));hull.setIndex(tri);hull.computeVertexNormals();
  for(const [x,z,a,s] of [[-13,-91,.76,.97],[32,-89,1.1,.88],[-4,-114,-1.29,.76],[45,-125,.31,.8],[4,-153,.83,.87],[-37,-143,.64,1.14]]){
    frame(x,z,a);
    add(hull,wood,0,.047,0,s,s,s);
    box(0,.046,-.516,2.48*s,.146,6.527*s,0x71573e);
    for(const k of [-1,1])for(let i=-2;i<=2;i++)post(k*1.03*s,.681*s,i*s,.056*s,1.303*s,wood);
    box(0,1.359*s,0,2.493*s,.116,5.344*s,0xc4b590);
    post(0,2.346*s,2.371*s,.056,4.763*s,wood);
    rod(0,4.677*s,2.371*s,0,.164,5.39*s,.017,wood);
  }
  for(const [x,z,a] of [[-28,-175,.234],[52,-185,-.071]]){
    frame(x,z,a);
    box(0,.314,0,35,2.457,7.246,0x303739);
    box(1,2.454,0,21,1.906,6.484,0xcaba9e);
    box(4,4.153,0,7,1.625,5.732,stone);
    for(let k=0;k<12;k++)box(k*1.682-8,2.685,3.25,.86,.724,.094,iron);
    post(-2,5.665,0,.861,4.777,0x704032);
    post(-2,7.711,0,.895,.788,iron);
    for(const s of [-1,1]){
      post(12*s,6.205,0,.095,10.991,wood);
      rod(12*s,11.578,0,s*5,3.572,0,.042,iron);
    }
  }
  frame();
  for(let l=0;l<3;l++){
    const points=[],indices=[];
    for(let i=0;i<=440;i++){
      const x=i-220,z=-193-l*25;
      const h=12+l*9+5*Math.sin(x*.081+l)+8*Math.cos(x*.031-l)+2.435*Math.sin(x*.232)+Math.cos(i*14.931)*.619;
      points.push(x,-2,z,x,h,z-12);
      const j=i*2;if(i)indices.push(j-2,j,j-1,j-1,j,j+1);
    }
    const ridge=new T.BufferGeometry();
    ridge.setAttribute('position',new T.Float32BufferAttribute(points,3));ridge.setIndex(indices);ridge.computeVertexNormals();
    add(ridge,[0x657866,0x677f7b,0x778f97][l],0,0,0,1,1,1);
  }
  for(let i=-21;i<=21;i++){
    const h=1.246+Math.sin(i*46.561)*.958+((i+28)%5)*.685;
    box(i*5.601,h*.5,-191,5.547,h,4.1,i%4?0x9a9989:0x798888);
  }
}
