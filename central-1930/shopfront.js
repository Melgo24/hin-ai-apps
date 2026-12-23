// 商舖陳列只屬視覺補充。用同一張圖集繪製藥瓶、貨箱、織物及輪船海報，
// 前面另建實體窗框、把手與窗台。各格留有暗邊，避免縮小後滲色。
import * as T from 'three';
import {finishSurface} from './photo.js';

export function shopfronts({box,rod,panel,texture}){
  let seed=3521;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const atlas=texture(1536,1024,c=>{
    const ink=['#563831','#5c613c','#725543','#274542','#783d29','#95724a','#c2ab80','#624937'];
    for(let n=0;n<6;n++){
      c.save();c.translate(n%3*512,Math.floor(n/3)*512);
      c.fillStyle='#221e1c';c.fillRect(0,0,512,512);
      for(let i=0;i<9;i++){
        c.fillStyle=i%2?'#3c2e25':'#312820';c.fillRect(24+i*52,16,50,480)
      }
      for(let y=135;y<500;y+=108){
        for(let x=30;x<445;){
          const w=16+rand()*37,h=30+rand()*52;
          c.fillStyle=ink[Math.floor(rand()*8)];
          c.fillRect(x,y-h,w,h);
          if(n===0||n===2){
            c.fillRect(x+w*.28,y-h-14,w*.44,19);
            c.fillStyle='#997549';c.fillRect(x+w*.23,y-h-17,w*.54,7);
          }
          c.fillStyle='#e1cf9c';c.fillRect(x+3,y-h*.72,w-6,h*.4);
          c.fillStyle='#523322';c.fillRect(x+5,y-h*.58,w-10,2);
          c.fillStyle='#ffedc54d';c.fillRect(x+1,y-h,3,h);
          x+=w+4+rand()*6;
        }
        c.fillStyle='#281e18';c.fillRect(12,y,488,17);
        c.fillStyle='#9b6f48';c.fillRect(12,y,488,5);
      }
      if(n===1||n===3||n===4){
        c.save();c.translate(107+rand()*42,76);c.rotate((rand()-.5)*.044);
        c.fillStyle='#eee0b9';c.fillRect(0,0,255,321);
        c.fillStyle=n===1?'#709295':'#ae7556';c.fillRect(9,9,237,238);
        c.fillStyle='#ecd89d';c.beginPath();c.arc(158,93,48,0,Math.PI*2);c.fill();
        c.fillStyle='#2a5c5d';c.fillRect(9,201,237,46);
        c.fillStyle='#263237';c.beginPath();c.moveTo(24,161);c.lineTo(227,187);c.lineTo(207,207);c.lineTo(60,211);c.fill();
        c.fillStyle='#ede2be';c.fillRect(66,139,117,23);
        for(let i=0;i<3;i++){
          c.fillStyle='#973e2a';c.fillRect(88+i*28,109,16,30);
          c.fillStyle='#2d2920';c.fillRect(88+i*28,109,16,8);
        }
        c.textAlign='center';c.fillStyle='#352d27';c.font='bold 28px Georgia';
        c.fillText('HONG KONG',127,283,221);c.fillRect(35,296,185,3);c.restore();
      }
      c.fillStyle='#8cabb01b';c.fillRect(4,4,504,504);
      c.restore();
    }
  });
  const print=finishSurface('LETTERING',atlas);
  return function display(x,z,w,style=0){
    const wood=0x583d2d,brass=0x927451;
    const width=w*.79,height=1.65;
    const mesh=panel(x,1.72,z,width,height,print);
    const uv=mesh.geometry.attributes.uv;
    for(let i=0;i<uv.count;i++){
      uv.setXY(i,(style%3+.01+uv.getX(i)*.98)/3,(1-Math.floor(style/3)+.01+uv.getY(i)*.98)/2);
    }
    for(const t of [-1,1]){
      box(x+t*width*.5,1.75,z+.047,.088,1.91,.123,wood);
      box(x,1.74+t*.874,z+.035,width+.15,.105,.164,brass);
      box(x+t*width*.244,1.75,z+.042,.038,1.71,.069,wood);
    }
    box(x,.79,z+.08,width+.165,.129,.335,wood);
    box(x,1.76,z+.036,.048,1.783,.099,brass);
    for(let j=0;j<5;j++)box(x+width*(j-2)*.18,2.98,z+.036,.021,.71,.099,brass);
    rod(x-width*.5,2.624,z+.12,x+width*.5,2.624,z+.12,.024,brass);
  }
}
