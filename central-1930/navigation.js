const PI=Math.PI;

// 保留原有十二個取景點次序，確保新舊照片可用相同相機比較。
export const viewpoints=[
  ['chater',13.48,10.37,-1.251,.288,1.059,'遮打道口','CHATER ROAD','於仁行與亞歷山大行'],
  ['south',12.32,7.178,PI+.004,.195,1.45,'畢打街南望','PEDDER STREET','皇后大道中方向 · 亞細亞行圓頂'],
  ['pedder',21.77,48.781,2.103,.526,.81,'畢打行','PEDDER BUILDING','畢打街 12 號 · 三開間立面'],
  ['queens',11.51,59.741,-3.107,.321,1,'皇后大道中','QUEEN’S ROAD CENTRAL','華人行、香港大酒店南翼與亞細亞行'],
  ['china',27.51,100.12,1.013,.398,1.03,'華人行','CHINA BUILDING','街角商舖與騎樓'],
  ['hotel',4.946,99.61,-.962,.403,.924,'香港大酒店','HONGKONG HOTEL','南翼 · 向北望畢打街'],
  ['union',10.9,42.3,0,.239,1,'畢打街北望','PEDDER STREET','向北望郵政總局、於仁行及卜公碼頭'],
  ['gloucester',13.6,-25.25,PI,.332,1,'德輔道中','DES VOEUX ROAD','告羅士打行鐘樓及怡和大廈'],
  ['jardine',21.432,11.65,2.279,.303,1.1,'怡和大廈','JARDINE HOUSE','向西南望花崗石拱廊'],
  ['pier',12.57,-38.36,0,.084,1.54,'卜公碼頭','BLAKE PIER','昔日海岸線'],
  ['detail',17.8,14.72,.807,.483,1,'郵政總局','GENERAL POST OFFICE','東南角樓 · 可放大細看石拱'],
  ['start',36.955,15.307,3*PI/8,0,1,'畢打街','PEDDER STREET','郵政總局原相取景點']
];
export const additionalViews=[
  ['clock',3.935,-35.8,-2.739,.512,1.92,'告羅士打行鐘樓','GLOUCESTER BUILDING','十呎鐘面 · 斜頂鐘樓'],
  ['arcade',.85,-6.04,-.349,.067,1,'郵局拱廊','POST OFFICE ARCADE','沿畢打街柱廊向海旁行'],
  ['deck',12.24,-77.78,-.14,.104,1,'碼頭上蓋','BLAKE PIER SHELTER','仰望鋼桁架，沿中央通道可行到海邊'],
  ['harbour',7.96,-127.77,.832,.056,1.29,'碼頭望海','VICTORIA HARBOUR','海岸、山形及船隻屬推算及視覺補充'],
  ['pacific',19.37,5.31,-.798,.227,1,'於仁行櫥窗','UNION BUILDING','轉角輪船公司櫥窗 · 商品及海報為想像陳列'],
  ['theatre',-31.42,94.29,-1.186,.204,1.13,'華人行商舖','QUEEN’S ROAD SHOPS','從戲院里方向望皇后大道中 · 招牌位置推算'],
  ['pedderhall',8.32,55.68,2.33,.237,1,'畢打行拱廊','PEDDER ARCADE','畢打行地下三拱入口及柱廊']
];
export const allViews=[...viewpoints,...additionalViews];

export function deckHeight(x,z){
  if(z< -77&&Math.abs(x-13)<=6.1&&z>=-138)return .132;
  if(z< -64.85&&z>=-77.05&&Math.abs(x-13)<=19.21)return .068;
  return 0;
}
export function walking(eye,obstacles,sidewalk){
  const height=(x,z)=>1.65+(deckHeight(x,z)||(sidewalk(x,z)?.132:0));
  const pad=.32;
  function free(x,z){
    const grade=Math.tan(.49);
    const pedder=x>2.06&&x<23&&z> -65.05&&z<104.25;
    const apron=z<= -65&&z> -76.62&&x> -4.77&&x<30.77;
    const pier=z<= -76.55&&z> -137.24&&Math.abs(x-13)<5.35;
    const arcade=(x>1.713&&x<2.15&&z>53.455&&z<67.53)||
                 (x>.48&&x<2.15&&z< -3.18&&z> -40.27)||
                 (z>.48&&z<2.16&&x< -3.18&&x> -40.27);
    const queens=x> -32&&x<53&&z>90.61&&z<104.27;
    const desVoeux=x> -50&&x<85&&z>2.09&&z<19.37;
    const chater=x>25.8&&x<81&&z>4.04-grade*(x-25.81)&&z<9.04-grade*(x-25.81);
    if(!(pedder||queens||desVoeux||chater||apron||pier||arcade))return false;
    if(x>=25.81&&z<4.04-grade*(x-25.81)&&!apron)return false;
    if(x>=48.02&&z<4.99&&z> -3.51-grade*Math.max(0,x-50.7))return false;
    return !obstacles.some(([x1,z1,x2,z2])=>x>x1-pad&&x<x2+pad&&z>z1-pad&&z<z2+pad);
  }
  function move(dx,dz){
    if(!dx&&!dz)return;
    if(free(eye.x+dx,eye.z))eye.x+=dx;
    if(free(eye.x,eye.z+dz))eye.z+=dz;
  }
  return {height,free,move};
}
