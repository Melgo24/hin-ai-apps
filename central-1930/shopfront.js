import * as T from 'three';
import {finishSurface} from './photo.js';

// 六種陳列共用一張圖集。後排用繪製的櫥櫃，前排用有厚度的貨物，
// 最前面才是帶反射的玻璃。印刷品及商品款式都屬視覺補充。
export function shopfronts({add,box,rod,post,panel,texture}){
  const brass=0x927451,wood=0x583d2d,black=0x342a21;
  const tones=[0x754530,0x5b6d52,0x946045,0x355151,0x6d3224,0xb79960,0xb2a587,0x544738];
  const css=n=>'#'+n.toString(16).padStart(6,'0');
  let seed=3521;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  function wall(c,n){
    const fill=(colour,x,y,w,h)=>{c.fillStyle=colour;c.fillRect(x,y,w,h)};
    const circle=(colour,x,y,r)=>{
      c.fillStyle=colour;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();
    };
    const gradient=c.createLinearGradient(0,0,0,510);
    gradient.addColorStop(0,'#241c17');gradient.addColorStop(.22,'#624631');
    gradient.addColorStop(.63,'#35271f');gradient.addColorStop(1,'#1d1714');
    fill(gradient,0,0,512,512);
    for(let x=20;x<512;x+=52){
      fill('#291d1666',x,0,1.5,512);
      fill('#fbdfac14',x+1.5,0,1,512);
    }
    // 旅行社大幅印刷品保留邊留白，配合於仁行已知的輪船公司櫥窗。
    if(n===1){
      fill('#141411',90,33,329,338);fill('#dbc598',82,27,326,331);
      fill('#567a81',93,39,303,249);circle('#f8d494',293,122,56);
      c.fillStyle='#777861';c.beginPath();c.moveTo(93,211);c.lineTo(162,142);
      c.lineTo(243,195);c.lineTo(342,161);c.lineTo(396,192);c.lineTo(396,222);c.lineTo(93,222);c.fill();
      fill('#27585a',93,213,303,75);
      for(let i=0;i<60;i++)fill('#d6c6967a',93+rand()*263,215+rand()*70,12+rand()*24,1+rand()*2);
      fill('#f3e0b8',162,157,158,39);
      for(let i=0;i<3;i++){fill('#9f492d',184+i*43,126,21,35);fill('#302924',184+i*43,119,21,10)}
      for(let j=0;j<17;j++)fill('#31251b',176+j*8,168,5,9);
      c.fillStyle='#202627';c.beginPath();c.moveTo(119,176);c.lineTo(368,198);
      c.lineTo(337,231);c.lineTo(154,228);c.fill();
      c.fillStyle='#39291c';c.textAlign='center';c.font='bold 36px Georgia';
      c.fillText('HONG KONG',245,332,267);
      fill('#95754c',116,339,260,2);
      return;
    }
    if(n===4){
      // 鐘錶陳列，時間只供構圖。
      for(const [x,y,r] of [[252,145,89],[87,193,53],[423,181,62],[152,316,40],[354,315,39]]){
        circle('#241909',x+5,y+6,r+9);circle('#9a804d',x,y,r+7);
        circle('#231d1a',x,y,r+3);circle('#dfcfad',x,y,r);
        c.save();c.translate(x,y);
        for(let i=0;i<60;i++){
          c.rotate(Math.PI/30);
          fill('#261c19',-1,r*.87,1.8,i%5?2:6);
          if(i%5===0){
            c.fillStyle='#271c12';c.font='bold '+Math.floor(.206*r)+'px Georgia';c.textAlign='center';
            c.fillText(['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'][i/5],0,-r*.67);
          }
        }
        c.rotate(.8);fill('#35271f',-2,-r*.72,4,r*.79);
        c.rotate(-2.04);fill('#35271f',-3,-r*.57,6,r*.67);c.restore();
      }
      return;
    }
    for(let y=124;y<495;y+=114){
      fill('#1b130f99',0,y-94,512,36);
      for(let x=9;x<485;){
        const span=rand(),width=n===3?8+span*21:n===2?63+span*32:20+span*27;
        const h=n===3?62+rand()*34:39+rand()*43;
        const ink=css(tones[Math.floor(rand()*tones.length)]);
        if(n===2){
          for(let i=0;i<3;i++){
            const tint=css(tones[(Math.floor(span*20)+i*3)%8]);
            fill(tint,x,y-25*(i+1),width-2,22);fill('#efdfb155',x,y-25*(i+1)+2,width-4,3);
            for(let j=0;j<6;j++)fill('#38291452',x+6+j*8,y-23-25*i,1.3,21);
          }
        }else{
          fill(ink,x,y-h,width,h);
          if(n===0){
            fill(ink,x+width*.26,y-h-14,width*.48,14);fill('#a68656',x+width*.22,y-h-18,width*.56,7);
            fill('#fff4cc55',x+2,y-h+2,3,h-7);
          }
          if(n===3){
            fill('#cbab6c',x+1,y-h+7,width-2,1.5);fill('#c8b482',x+1,y-9,width-2,1.5);
            fill('#cfac624d',x+2,y-h+18,width-4,17);
            fill('#140d0a66',x+width-2,y-h,2,h);
          }else{
            fill(n===5?'#c9a874':'#ddcdad',x+2,y-.74*h,width-4,.481*h);
            fill('#633724',x+5,y-.62*h,width-10,2.5);fill('#70533a',x+6,y-.49*h,width-12,1.4);
            fill('#4d2a1955',x+width*.71,y-h,width*.29,h);
          }
        }
        x+=width+1+rand()*3;
      }
      fill('#221b14',0,y,512,17);fill('#997654',0,y,512,5);
    }
  }
  const atlas=texture(1536,1024,c=>{
    for(let n=0;n<6;n++){
      c.save();c.translate(n%3*512,Math.floor(n/3)*512);c.beginPath();c.rect(0,0,512,512);c.clip();
      wall(c,n);c.restore();
    }
  });
  const print=finishSurface('LETTERING',atlas);
  const sheet=new T.PlaneGeometry(1,1);sheet.userData.surface='SHOP_GLASS';
  const bottle=new T.LatheGeometry([[.002,0],[.41,0],[.49,.045],[.49,.693],[.465,.739],[.261,.811],[.216,.871],[.216,.953],[.262,.974],[.26,1],[0,1]].map(v=>new T.Vector2(...v)),12);
  bottle.userData.detail=true;
  const clock=new T.CylinderGeometry(.5,.5,1,18);
  clock.rotateX(Math.PI/2);clock.userData.detail=true;
  return function display(x,z,w,style=0){
    const width=w*.79,height=1.65,front=z+.361;
    const mesh=panel(x,1.719,z,width,height,print);
    const uv=mesh.geometry.attributes.uv;
    for(let i=0;i<uv.count;i++){
      uv.setXY(i,(style%3+.012+uv.getX(i)*.976)/3,(1-Math.floor(style/3)+.012+uv.getY(i)*.976)/2);
    }
    // 木盒在玻璃後留出約 33 厘米，繞過時可見兩側內壁與框影。
    for(const s of [-1,1]){
      box(x+s*width*.5,1.75,z+.187,.084,1.876,.432,wood);
      box(x,1.735+s*.862,z+.191,width+.15,.118,.439,wood);
      box(x+s*width*.244,1.75,front+.026,.049,1.71,.069,wood);
      box(x+s*width*.5,1.725,front+.073,.029,1.789,.045,brass);
    }
    box(x,.792,z+.219,width+.17,.133,.562,wood);
    if(style!==1)box(x,1.75,front+.059,.063,1.789,.091,brass);
    box(x,3.315,z+.041,width+.108,.104,.197,wood);
    box(x,2.672,z+.041,width+.125,.092,.205,wood);
    for(let j=-2;j<=2;j++)box(x+width*j*.18,2.974,z+.042,.029,.647,.097,brass);
    rod(x-width*.5,2.644,front+.071,x+width*.5,2.644,front+.071,.024,brass);
    add(sheet,0x648288,x,1.718,front,width,1.645,1);

    const seed=Math.abs(Math.floor((x+18.13)*202+w*137));
    const n=Math.max(4,Math.floor(width/(style===1?.71:style===0?.204:.302)));
    if(style===1){
      // 縮尺郵輪、木座、兩支桅杆與煙囪。設計不指涉特定船隻。
      const beam=width*.774,sea=z+.18;
      box(x,.991,sea,beam*.861,.068,.233,wood);
      for(const d of [-1,1]){
        post(x+d*beam*.253,1.053,sea,.029,.081,brass);
        post(x+d*beam*.317,1.315,sea,.009,.485,wood);
        rod(x+d*beam*.317,1.53,sea,x+d*beam*.464,1.165,sea,.0045,brass);
        box(x+d*beam*.399,1.15,sea,beam*.176,.084,.139,0x25343b,0,0,d*.29);
      }
      box(x,1.101,sea,beam*.67,.039,.139,0x8e432d);
      box(x,1.158,sea,beam*.819,.096,.152,0x25343b);
      box(x,1.24,sea,beam*.556,.099,.119,0xe8ddc3);
      box(x,1.303,sea,beam*.406,.055,.13,0xd5c499);
      for(let i=-6;i<=6;i++)box(x+i*beam*.039,1.247,sea+.066,beam*.024,.03,.017,black);
      for(let i=-1;i<=1;i++){
        post(x+i*beam*.114,1.385,sea,.041,.128,0xae562d);
        post(x+i*beam*.114,1.452,sea,.043,.034,black);
      }
      return;
    }
    for(let k=0;k<n;k++){
      const u=x+width*((k+.5)/n-.5),t=(k*29+seed)%13;
      const v=z+.167+.012*(t%4),tone=tones[(seed+3*k)%8],y=.953;
      if(style===0){
        const h=.23+.036*(t%7),d=Math.min(.17,width/n*.82);
        add(bottle,tone,u,y,v,d,h,d);
        post(u,y+h*.47,v,d*.505,h*.32,0xdecda4);
        post(u,y+h*.94,v,d*.28,.035,brass);
      }else if(style===4){
        const d=Math.min(width/n*.693,.199);
        add(clock,brass,u,y+.169,v,d,d,.115);
        add(clock,0xd6c9a2,u,y+.169,v+.058,d*.88,d*.88,.009);
        box(u,y+.056,v,d+.042,.093,.142,wood);
        box(u+.013,y+.182,v+.069,.009,.051,.012,black,0,0,-.854);
      }else{
        const m=1+t%3,step=style===3?.074:.134;
        for(let r=0;r<m;r++){
          box(u,y+step*(r+.5),v,width/n*.86,step-.006,.237,tones[(r+k+seed)%8]);
          box(u,y+step*(r+.59),v+.12,width/n*.603,step*.27,.006,style===3?0xdac693:0xc19d62);
        }
      }
    }
  };
}
