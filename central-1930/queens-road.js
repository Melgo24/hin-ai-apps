import * as T from 'three';

// 華人行 1932 年近照與 1936 年皇后大道中街景見 HISTORICAL_SOURCES.md。
// 字款、色彩、固定方式與個別開間的相對位置屬推算。沒有使用外部相片貼圖。
export function queensRoad({box,post,rod,label,add,ball}){
  const ink=0x293633,gold=0xb39559,ivory=0xece0be,red=0x633a2a,wood=0x513827;
  const pi=Math.PI;
  function blade(x,y,width,lines,colour,depth=1.57){
    const h=lines.length>1?1.139:.715;
    for(const u of [depth-width*.361,depth+width*.361]){
      rod(x,y+h*.48,u,x,y+.914,u,.028,ink);
      ball(x,y+.914,u,.091,.093,.087,gold);
    }
    box(x,y+1.417,.121,.189,1.358,.814,ink);
    rod(x,y+.904,.014,x,y+.904,depth+width*.61,.041,ink);
    rod(x,y+1.985,.053,x,y+.905,depth+width*.429,.028,ink);
    box(x,y,depth,.138,h,width,colour);
    for(const s of [-1,1]){
      box(x,y+s*h*.481,depth,.163,.039,width+.076,gold);
      box(x,y,depth+s*width*.5,.163,h,.056,gold);
      if(lines.length>1){
        label(x+s*.074,y+.18,depth,width-.09,.603,lines[0],colour,ivory,s*pi/2,false,false);
        label(x+s*.074,y-.304,depth,width-.124,.351,lines[1],colour,ivory,s*pi/2,false,false);
      }else label(x+s*.074,y,depth,width-.123,.591,lines[0],colour,ivory,s*pi/2,false,false);
    }
  }
  // 布篷有可見的彎曲布面、下垂簾邊、支撐臂、拉線及兩端軸座。
  const cloths=new Map();
  function shade(x,y,z,width,reach,colour,striped=false){
    const key=[width,reach,striped].join('/');
    if(!cloths.has(key)){
      const v=[],rgb=[],indices=[],panels=striped?13:11,n=6;
      function quad(a,b,c,d,tint){
        const i=v.length/3;
        for(const p of [a,b,c,d]){v.push(...p);rgb.push(tint,tint,tint)}
        indices.push(i,i+1,i+2,i,i+2,i+3,i+2,i+1,i,i+3,i+2,i);
      }
      const sag=(u,t)=>-.429*reach*t-.084*Math.sin(t*pi)-.029*Math.sin(pi*u);
      for(let j=0;j<panels;j++){
        const u=j/panels,b=(j+1)/panels,left=(u-.5)*width,right=(b-.5)*width;
        const tint=striped&&j%2===0?.418:1-j%3*.035;
        for(let k=0;k<n;k++){
          const t=k/n,q=(k+1)/n;
          quad([left,sag(u,t),t*reach],[left,sag(u,q),q*reach],[right,sag(b,q),q*reach],[right,sag(b,t),t*reach],tint);
          const p=a=>[left+a*(right-left),sag(u+(b-u)*a,1),reach+.009];
          const flap=a=>{const pt=p(a);pt[1]-=.155+.086*Math.sin(a*pi);pt[2]+=.031;return pt};
          quad(p(t),flap(t),flap(q),p(q),tint*.877);
        }
      }
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(v,3));
      g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
      // 上下面共用頂點會令法線相消。分開法線保留簷底反光。
      g.setIndex(indices);
      const folded=g.toNonIndexed();
      folded.computeVertexNormals();
      cloths.set(key,folded);
    }
    add(cloths.get(key),colour,x,y,z,1,1,1);
    for(const s of [-1,1]){
      const a=x+s*(width*.5-.065);
      rod(a,y-.021,z,a,y-.429*reach-.042,z+reach,.027,ink);
      rod(a,y-1.344,z,a,y-.429*reach-.034,z+reach,.023,ink);
      rod(a,y+.559,z,a,y-.429*reach,z+reach,.013,ink);
      box(a,y-.417,z-.203,.106,2.183,.135,ink);
      for(const d of [-1.344,0,.559]){
        box(a,y+d,z-.189,.157,.168,.543,ink);
        ball(a,y+d,z+.081,.058,.059,.052,gold);
      }
    }
    rod(x-width*.5,y-.429*reach-.027,z+reach,x+width*.5,y-.429*reach-.027,z+reach,.033,wood);
  }
  function chinaBay(x,w,j,queens,corner){
    const pillar=x-w*.5;
    // 灰縫後方、厚柱腳及飾面牆帶。
    for(const [y,h,d,c] of [[.313,.374,.872,0x908473],[.65,.288,.931,0xafa490],[.835,.079,.996,ivory],[4.76,.097,.937,ivory],[5.081,.252,.987,0xc9c0ae]]){
      box(pillar,y,.036,d,h,.616,c);
    }
    if(j%3===1){
      box(pillar,1.782,.342,.475,.795,.162,wood);
      box(pillar,1.783,.435,.416,.725,.033,0xddcdb0);
      for(let k=0;k<7;k++)box(pillar,1.536+k*.073,.456,k%2?.279:.329,.016,.012,ink);
      for(const s of [-1,1])ball(pillar+s*.201,2.095,.464,.03,.03,.015,gold);
    }
    if(queens&&j===2)blade(x,4.228,2.158,["Jimmy’s","KITCHEN"],0x452d23,1.605);
    else if(!queens&&j===3)blade(x,4.121,1.392,['行 人 華'],ink,1.214);
    if(!corner&&((queens&&[1,4,6,7].includes(j))||(!queens&&[1,4].includes(j)))){
      shade(x,4.421,.229,w-.708,j%2?1.809:1.456,j%2?0xbfb199:0x8d937c,j===1||j===6);
    }
    if(j%3===0&&!corner){
      // 相片見直紋垂簾，內框、橫壓木及斜撐收在柱後。
      const width=w-.969;
      for(let k=0;k<19;k++){
        box(x+width*((k+.5)/19-.5),3.827,.071,width/19+.004,1.729,.061,k%2?0x9a937a:0xdbccad,.121);
      }
      box(x,2.972,.17,width+.074,.069,.112,wood);
      for(const s of [-1,1])rod(x+s*(width*.5-.121),4.568,.014,x+s*(width*.5-.121),2.945,.205,.015,ink);
    }
  }
  const scroll=new T.TorusGeometry(.253,.036,7,20,pi*1.57);
  function hotelEntrance(x,w){
    // 罩篷以 14056、15054 的陰影與懸杆估計深度，中央留出馬車落客位。
    const span=2*w-.37;
    box(x,3.581,1.224,span,.149,2.343,0x5b4c3c,.046);
    box(x,3.414,2.386,span+.132,.356,.141,red);
    label(x,3.415,2.472,span-.184,.325,'HONGKONG   HOTEL',red,ivory,0,false,false);
    for(const s of [-1,1]){
      box(x,3.421+.168*s,2.462,span+.105,.033,.048,gold);
      const n=x+s*(span/2-.093);
      label(n+s*.118,3.43,1.264,2.214,.31,'HOTEL',red,ivory,s*pi/2,false,false);
      box(n,3.428,1.244,.219,.341,2.343,red);
      rod(n,5.164,.089,n,3.571,2.336,.034,ink);
      rod(n,3.582,2.295,n,2.484,.198,.047,ink);
      ball(n,3.659,2.338,.164,.184,.151,gold);
      add(scroll,ink,n,3.228,.558,1,1,1,new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),s*pi/2));
      for(let i=0;i<=4;i++)box(x+s*i*span/8,3.504,1.187,.054,.095,2.333,ink);
    }
    for(let n=-2;n<=2;n++)ball(x+n*span*.187,3.393,1.943,.139,.142,.14,0xfff1c5);
  }
  return {chinaBay,shade,hotelEntrance};
}
