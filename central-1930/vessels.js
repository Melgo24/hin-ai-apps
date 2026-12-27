import * as T from 'three';

// 船種可見於海旁照片，以下船身、舷窗、桅杆、繫泊位置均為視覺補充。
// 沿龍骨作站線。船首略高、船尾較圓，船腰在水線下收窄。+X 指向船首。
function hull(length,beam,height,sheer){
  const g=new T.BufferGeometry(),v=[],colors=[],index=[];
  const profile=[[-.2,.16,.44],[.17,.81,.65],[.52,1,.86],[.88,1.01,1],[.92,1.03,1.97],[1,1.02,1.09],[1.02,.97,1.96]];
  const stride=profile.length;
  for(const side of [-1,1]){
    const offset=v.length/3;
    for(let i=0;i<=36;i++){
      const t=i/18-1;
      for(const [y,r,shade] of profile){
        const taper=Math.pow(Math.max(0,1-Math.pow(Math.abs(t),t<0?3.9:2.25)),t<0?.47:.79);
        const lift=sheer*(t<0?.67:1)*t**4;
        const x=t*length*.5*(1-(1-y)*.049);
        v.push(x,height*y+lift*(.69+y*.31),side*r*beam*.5*taper);
        colors.push(shade,shade,shade);
      }
      if(i>0){
        for(let j=0;j<stride-1;j++){
          const b=offset+i*stride+j,a=b-stride;
          if(side>0)index.push(a,b,b+1,a,b+1,a+1);
          else index.push(a,b+1,b,a,a+1,b+1);
        }
      }
    }
  }
  // 兩舷頂邊之間封合甲板
  const span=stride*37;
  for(let i=1;i<=36;i++){
    const b=(i+1)*stride-1,a=b-stride;
    index.push(a,b,b+span,a,b+span,a+span);
  }
  g.setAttribute('position',new T.Float32BufferAttribute(v,3));
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  g.setIndex(index);g.computeVertexNormals();
  return g;
}

export function vessels({frame,add,box,post,rod,ball}){
  const tar=0x242727,iron=0x393c38,teak=0x583d2d,rope=0x64523e;
  const ivory=0xd6c9ad,deck=0x998671,glass=0x253036;
  function mast(x,h,y,span,r=.083){
    post(x,y+h*.5,0,r,h,0x75573a);
    rod(x,y+h*.74,-1.5,x,y+h*.74,1.5,r*.71,iron);
    post(x,y+h*.76,0,r*2.7,.13,iron);
    ball(x,y+h,0,r*1.5,r*2,r*1.5,tar);
    for(const f of [-1,1]){
      rod(x,y+h*.86,0,x+span*f,y,0,.026,rope);
      rod(x,y+h*.74,1.47*f,x,y,span*.38*f,.022,iron);
    }
  }
  function funnel(x,y,h,r,tint){
    for(const [a,b,c] of [[0,.68,tint],[.68,.77,0xb29164],[.77,1,tar]]){
      rod(x-.075*a*h,y+h*a,0,x-.075*b*h,y+h*b,0,r,c);
    }
    post(x-.075*h,y+h,0,r*1.05,.094,iron);
    for(const f of [-1,1])rod(x-.05*h,y+h*.72,0,x-1.4,y,r*2.37*f,.022,tar);
  }
  function deckhouse(x,y,w,h,d,n,color){
    box(x,y+.5*h,0,w,h,d,color);
    box(x,y+h,0,w+.72,.189,d+.53,deck);
    box(x,y+h-.16,0,w+.41,.15,d+.39,ivory);
    for(const s of [-1,1]){
      for(let j=0;j<n;j++){
        const u=(j+.5)*w/n-w*.5+x;
        box(u,y+.57*h,s*(d/2+.03),w/n*.64,h*.45,.076,glass);
      }
      for(let k=-2;k<=2;k++)box(x+s*(w/2+.03),y+.57*h,k*d*.18,.071,h*.47,d*.132,glass);
    }
  }
  function rails(x,z,y,len,n){
    for(let i=0;i<=n;i++)post(x-len*.5+i*len/n,y+.433,z,.038,.87,iron);
    box(x,y+.855,z,len,.071,.069,iron);
    box(x,y+.42,z,len,.047,.052,rope);
  }
  // 有貨艙、吊桿及救生艇的單煙囪輪船。
  frame(-27,-162,-.164);
  add(hull(44,8.34,2.975,.79),0x2a343a,0,-.793,0,1,1,1);
  for(const s of [-1,1]){
    box(s*12.6,2.426,0,7.36,.455,5.09,deck);
    box(s*12.6,2.659,0,7.34,.122,5.04,0x796657);
    rails(-1,s*3.91,2.25,19,10);
    for(let i=-7;i<=6;i++){
      const x=i*1.73,z=4.21*Math.pow(1-Math.pow(Math.abs(x/22),x<0?3.9:2.25),x<0?.47:.79);
      rod(x,1.38,s*(z-.094),x,1.38,s*(z+.044),.21,tar);
    }
    for(let i of [-4,2]){
      rod(i,4.28,s*2.41,i,5.49,s*3.56,.084,ivory);
      rod(i,5.49,s*3.56,i,5.4,s*4.06,.072,ivory);
      rod(i,5.4,s*4.06,i,4.2,s*4.06,.037,iron);
    }
    add(hull(6.9,1.88,.789,.16),0xbfb4a0,-1,3.63,s*4.02,1,1,1);
    box(-1,4.468,s*4.02,4.97,.08,1.225,deck);
    for(const i of [-5.38,1.09]){
      post(i,5.58,s*1.89,.19,2.3,ivory);
      rod(i,6.7,s*1.89,i+.59,6.7,s*1.89,.324,ivory);
      rod(i+.59,6.7,s*1.89,i+.66,6.7,s*1.89,.247,tar);
    }
  }
  deckhouse(-.69,2.24,15.4,2.21,6.08,11,ivory);
  deckhouse(4.19,4.46,4.77,2.014,6.69,5,0xe5d7bc);
  box(4.22,6.63,0,5.68,.198,7.82,teak);
  post(4.51,7.71,0,.067,2.23,iron);
  funnel(-2.53,4.53,5.993,1.063,0x953c29);
  for(const s of [-1,1]){
    const x=s*13.89;
    mast(x,12.069,2.76,6.94,.132);
    for(const r of [-1,1]){
      rod(x,3.26,0,x+r*5.666,7.34,0,.113,teak);
      rod(x,13.32,0,x+r*5.666,7.34,0,.034,rope);
      rod(x+r*5.666,7.34,0,x+r*5.666,5.69,0,.02,rope);
    }
  }
  rod(-13.89,14.52,0,0,13.993,0,.021,tar);
  rod(0,13.993,0,13.89,14.51,0,.021,tar);
  // 另一艘為載客小輪。船首朝西，樓高、駕駛室及欄河與貨輪不同。
  frame(54,-148,Math.PI+.336);
  add(hull(28,6.23,1.69,.38),0x253e38,0,-.823,0,1,1,1);
  deckhouse(-.16,1.019,18.71,2.173,4.8,14,ivory);
  deckhouse(5.86,3.203,4.23,1.84,4.22,4,teak);
  box(-3.317,5.056,0,14.476,.126,5.347,ivory);
  for(let s of [-1,1]){
    for(let j=0;j<8;j++)post(3.61-1.924*j,4.012,2.511*s,.062,2.022,iron);
    rails(-3.14,2.48*s,3.28,13.72,10);
  }
  funnel(-3.07,5.099,2.961,.62,0xb57734);
  mast(9.513,7.19,1.12,3.34);
  // 艙篷按舢舨照片推算為弧形，繩索、艙條和舷色依船分開處理。
  const sampan=hull(10.8,2.865,.846,.495);
  const canopy=new T.CylinderGeometry(1.205,1.205,4.355,20,1,true,-Math.PI/2,Math.PI);
  canopy.rotateZ(-Math.PI/2);canopy.rotateX(-Math.PI/2);
  const rib=new T.TorusGeometry(1.224,.038,6,20,Math.PI);
  rib.rotateY(Math.PI/2);
  const boats=[[-9,-91,.346,.97],[30,-91,-.25,.88],[-4,-115,.709,.76],
    [39,-121,.58,.81],[6,-151,-.81,.73],[-48,-119,-.264,1.15],
    [81,-96,.582,.94],[91,-136,-.43,.81],[-79,-94,1.1,.79],[-71,-152,-.44,.93]];
  boats.forEach(([x,z,a,k],i)=>{
    frame(x,z,a);
    add(sampan,[0x503524,0x343631,0x774f36][i%3],0,-.84,0,k,1,k);
    box(.064,.079,0,7.42*k,.089,1.489*k,teak);
    for(let f of [-1,1]){
      for(let j=0;j<10;j++){
        const point=u=>{
          const t=u/5-1;
          return [t*5.355*k,.146+.397*t**4,f*1.41*k*Math.pow(Math.max(0,1-Math.abs(t)**(t<0?3.9:2.25)),t<0?.47:.79)];
        };
        rod(...point(j),...point(j+1),.048,teak);
      }
    }
    if(i%3!==2){
      add(canopy,i%2?0x877051:0xad9469,-.71*k,.439,0,k,1.068,k);
      for(let n=-2;n<=2;n++)add(rib,teak,(-.71+n*1.06)*k,.42,0,k,1.063,k);
      for(let f of [-1,1])box(-.71*k,.31,1.2*f*k,4.5*k,.44,.11,teak);
    }
    for(let n=0;n<3;n++)box((1.78+n*.79)*k,.226+n*.025,0,.236,.148,(2.15-n*.219)*k,deck);
    if(i%2===0){
      post(2.47*k,2.31,0,.063,4.28,teak);
      rod(2.47*k,4.399,0,5.24*k,.573,0,.025,rope);
      rod(2.47*k,4.399,0,-4.835*k,.432,0,.022,rope);
    }else rod(-3.67*k,.542,.595,-6.74*k,-.526,1.93,.058,teak);
    box(-3.29*k,.356,0,1.013,.72,.856,i%2?0x6d5440:0x716453);
  });
  frame();
}
