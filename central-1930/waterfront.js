import * as T from 'three';
import {vessels} from './vessels.js';

// 1908 年工務報告第 87 段記載鋼桁架與水磨石屋面板及脊條。
// 端部斜簷、各跨比例及鋼構節點按照片推算。
function pavilion({add,box,post,rod,ball,solid}){
  const iron=0x30403c,trim=0x55605a,roof=0x807f72,roll=0x938f80;
  const ridge=5.863,eave=3.736,z0=-75.36,z1=-137.61,half=5.185;
  const hip=4.478,a=z0-hip,b=z1+hip,mid=(z0+z1)/2;
  // 同一組頂點封合四個斜面，底面反向，檐口另設實體封邊。
  const verts=[],indices=[];
  function face(pts){
    const n=pts.length,first=verts.length/3;
    const [p,q,r]=pts;
    if((q[2]-p[2])*(r[0]-p[0])<(q[0]-p[0])*(r[2]-p[2]))pts.reverse();
    for(const h of [0,-.128])for(const [x,y,z] of pts)verts.push(13+x,y+h,z);
    for(let i=1;i<n-1;i++)indices.push(first,first+i,first+i+1,first+n,first+n+i+1,first+n+i);
  }
  for(const s of [-1,1]){
    const end=s>0?z0:z1,peak=s>0?a:b;
    face([[0,ridge,a],[0,ridge,b],[s*half,eave,z1],[s*half,eave,z0]]);
    face([[-half,eave,end],[half,eave,end],[0,ridge,peak]]);
    box(13,eave-.084,end,half*2+.244,.231,.195,trim);
    box(13,eave-.264,end,half*2+.072,.161,.147,iron);
    box(13+s*half,eave-.096,mid,.17,.21,z0-z1,trim);
    box(13+s*(half-.074),eave-.239,mid,.2,.114,z0-z1,iron);
    for(const f of [-1,1])rod(13,ridge,peak,13+f*half,eave,end,.092,roll);
    for(let i=-6;i<=6;i++){
      const t=Math.abs(i)/7;
      rod(13+i*half/7,eave+.012,end,13+i*half/7,ridge+(eave-ridge)*t+.012,peak+s*hip*t,.038,roll);
    }
    for(let j=1;j<93;j++){
      const z=z0-(z0-z1)*j/93,t=Math.max(0,(z-a)/hip,(b-z)/hip);
      rod(13+s*half*t,ridge+(eave-ridge)*t+.016,z,13+s*half,eave+.016,z,.038,roll);
    }
    for(let k=0;k<4;k++){
      const t=(k+.47)/4,depth=a-b+2*hip*t;
      box(13+s*half*t,ridge-(ridge-eave)*t-.211,mid,.147,.174,depth,0x6d5946);
    }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setIndex(indices);g.computeVertexNormals();
  add(g,roof,0,0,0,1,1,1);
  rod(13,ridge+.012,a,13,ridge+.012,b,.122,roll);
  const knee=new T.TorusGeometry(1,.049,6,16,Math.PI/2);
  const scroll=new T.TorusGeometry(.183,.022,6,18);
  const axis=new T.Vector3(0,1,0);
  const turn=a=>new T.Quaternion().setFromAxisAngle(axis,a);
  const x0=4.349,step=4.315;
  for(let j=0;j<14;j++){
    const z=-78.6-step*j;
    const h=Math.min(ridge-.193,j===0||j===13?4.949:10);
    box(13,3.547,z,2*x0,.193,.161,iron);
    box(13,3.414,z,2*x0+.239,.063,.227,trim);
    for(const s of [-1,1]){
      const x=13+s*x0;
      post(x,1.925,z,.111,3.599,iron);
      solid(x,z,.427,.427);
      for(const [y,r,d] of [[.204,.226,.162],[.51,.169,.489],[.798,.191,.068],[.92,.142,.089],
        [2.152,.143,.099],[2.315,.16,.073],[3.341,.169,.137],[3.494,.219,.179]]){
        post(x,y,z,r,d,iron);
      }
      for(const t of [-1,1]){
        const q=turn(t*Math.PI/2);
        add(knee,iron,x,2.152,z+t*1.321,1.321,1.321,1.321,q);
        add(scroll,trim,x,3.188,z+t*.337,1,1,1,q);
      }
      const q=turn(s>0?0:Math.PI);
      add(knee,iron,x-s*1.321,2.152,z,1.321,1.321,1.321,q);
      add(scroll,trim,x-s*.337,3.188,z,1,1,1,q);
      rod(x,3.65,z,13,h,z,.093,iron);
      for(let n=0;n<4;n++){
        const u=13+s*n*x0/4,y=h-(h-3.65)*n/4;
        rod(u,3.501,z,u,y,z,.045,iron);
        rod(u,3.513,z,u+s*x0/4,y-(h-3.65)/4,z,.041,iron);
        ball(u,3.555,z+.083,.082,.082,.061,trim);
      }
      if(j===0||j===13){
        const t=j===0?1:-1;
        rod(x,2.314,z,x,3.53,z+t*2.517,.061,iron);
        rod(x,3.49,z+t*2.517,13,3.49,z+t*2.517,.071,iron);
      }
    }
    if(j%3===0){
      post(13,3.29,z,.034,.307,iron);
      post(13,3.113,z,.203,.102,iron);
      ball(13,2.922,z,.339,.417,.339,0xfff1c5);
      post(13,2.717,z,.095,.062,iron);
    }
  }
  for(const s of [-1,1])box(13+s*x0,3.601,mid,.216,.251,z0-z1-.312,iron);
}

// 卜公碼頭。工程記錄兩處闊度不一，依詳述採用二百呎長、四十呎闊。
export function waterfront(kit){
  const {frame,add,box,post,ball,rod,solid}=kit;
  const iron=0x304340,stone=0xada397,wood=0x583d2d;
  frame();
  box(0,-.627,-352,1260,.179,574,0x779698);
  box(13,-.571,-70.95,38.405,1.234,12.192,stone);
  box(13,-.122,-107.46,12.192,.473,60.96,0x7f786b);
  // 岸牆及候船區的花崗石鋪面，外緣保留長條壓頂石。
  box(0,-.524,-64.939,488,1.041,.104,0x6f6f63);
  for(let i=0;i<10;i++)for(let j=0;j<20;j++){
    const w=i%2?1.917:1.913;
    box(13+(j-9.5)*w,.046,-65.492-i*1.211,w-.016,.044,1.199,
       [0xafa695,0xb6ac9e,0xb2a393,0xb4a598][(i*3+j*7+(i*j)%7)%4]);
  }
  for(let j=0;j<182;j++)box(13,.116,-77.147-j*.3347,12.105,.031,.325,
    [0xa69478,0x9f8f75,0xa89a83,0x9e9079,0xa8977e][(j*13+Math.floor(j/6))%5]);
  pavilion(kit);
  for(const s of [-1,1]){
    const u=13+s*5.776;
    // 每邊四道落船梯，欄杆在梯頂斷開，旁設短纜樁。
    for(let j=0;j<=14;j++){
      const z=-77.155-j*4.321;
      post(13+s*5.465,-.676,z,.216,1.591,iron);
      post(u,.605,z,.057,.971,iron);
      ball(u,1.1,z,.143,.152,.143,iron);
      if(j===14)break;
      const stair=j%4===0;
      for(const y of [.558,1.063])rod(u,y,z,u,y,z-(stair?2.48:4.321),.039,iron);
      if(stair){
        post(u,.611,z-2.48,.061,.99,iron);
        for(let t=0;t<6;t++)box(13+s*(6.206+t*.223),.051-t*.174,z-3.41,.281,.174,1.749,stone);
        for(const e of [-2.52,-4.27])rod(u,1.067,z+e,13+s*7.35,.171,z+e,.045,iron);
        const x=13+s*5.24;
        post(x,.29,z-1.84,.134,.327,iron);
        post(x,.453,z-1.84,.172,.07,iron);
        solid(x,z-1.84,.325,.325);
      }
    }
    // 靠岸兩對燈柱
    for(let i=0;i<2;i++){
      const x=13+s*(6.76+i*10.566),z=-75.645;
      solid(x,z,.52,.52);
      post(x,1.731,z,.073,3.362,iron);
      post(x,.496,z,.201,.876,iron);
      for(const [y,r] of [[.975,.24],[3.251,.269],[3.939,.26]])post(x,y,z,r,.122,iron);
      ball(x,3.597,z,.472,.596,.472,0xfff1c5);
      for(const f of [-1,1])rod(x+.211*f,3.321,z,x+.211*f,3.931,z,.022,iron);
      ball(x,4.082,z,.133,.195,.133,iron);
    }
    // 靠岸繫纜，保持中間通道暢通
    for(let j=0;j<4;j++){
      const x=13+s*(8.24+3.12*j);
      box(x,.16,-76.475,.602,.196,.505,stone);
      post(x,.434,-76.475,.143,.462,iron);
      post(x,.624,-76.475,.214,.069,iron);
      solid(x,-76.475,.613,.532);
    }
    for(let j=0;j<4;j++){
      const x=13+s*(1.8+j*1.595);
      post(x,.605,-137.658,.061,.974,iron);
    }
    for(const y of [.558,1.063])rod(13,y,-137.658,u,y,-137.658,.038,iron);
    for(let j=0;j<3;j++){
      const x=13+s*(2.35+j*.86);
      box(x,.438,-72.092,.844,.741,1.039,wood);
      for(const q of [-1,1])box(x+q*.358,.437,-72.092,.062,.791,1.073,0x987650);
      solid(x,-72.092,.844,1.08);
    }
  }
  vessels(kit);
  // 對岸只作低層岸線示意，並非按地段重建。
  for(let i=-46;i<=46;i++){
    const t=i+46,x=i*5.642,z=-190.18-(t*19%17)*.368;
    const h=1.213+Math.sin(i*46.561)*.831+(t%7)*.457;
    const paint=[0xa69a82,0x8e8b7b,0xaead9e,0x88816b,0xc6ad95][t%5];
    box(x,h*.5-.355,z,5.636,h+.57,4.813,paint);
    for(const s of [-1,1])box(x+s*1.41,h+.302,z,3.019,.14,5.12,t%3?0x765a4a:0x5c635f,0,0,-s*.244);
    if(h>2.35)for(let j=-2;j<=2;j++)box(x+1.09*j,h-.84,z+2.419,.61,.937,.072,iron);
  }
  frame();
}
