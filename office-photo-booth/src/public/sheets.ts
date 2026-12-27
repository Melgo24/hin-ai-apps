import type { Layout, Orientation } from '../storage/types.js';

export const sheets = [
  {id:'two',name:'2 格',cols:1,rows:2},
  {id:'four',name:'4 格',cols:2,rows:2},
  {id:'eight',name:'8 格',cols:2,rows:4},
  {id:'nine',name:'9 格',cols:3,rows:3},
  {id:'id25',name:'證件相 25 × 35 mm · 12 格',cols:3,rows:4,mm:[25,35]},
  {id:'id35',name:'證件相 35 × 45 mm · 6 格',cols:2,rows:3,mm:[35,45]},
  {id:'id40',name:'證件相 40 × 50 mm · 4 格',cols:2,rows:2,mm:[40,50]}
];

export function sheetLayout(id:unknown, orientation:Orientation):Layout|undefined {
  const preset=sheets.find(p=>p.id===id);
  if(!preset || (preset.mm && orientation!=='portrait'))return;
  const portrait=orientation==='portrait';
  const canvasWidth=portrait?1200:1800, canvasHeight=portrait?1800:1200;
  const cols=portrait?preset.cols:preset.rows, rows=portrait?preset.rows:preset.cols;
  const gap=12;
  const size=(available:number,n:number,mm?:number)=>mm?Math.round(mm*300/25.4):Math.floor((available-72-gap*(n-1))/n);
  const width=size(canvasWidth,cols,preset.mm?.[0]),height=size(canvasHeight,rows,preset.mm?.[1]);
  const left=Math.floor((canvasWidth-cols*width-(cols-1)*gap)/2);
  const top=Math.floor((canvasHeight-rows*height-(rows-1)*gap)/2);
  return {id:preset.id,name:preset.name,orientation,canvasWidth,canvasHeight,safeMarginPx:0,framePng:null,
    slots:Array.from({length:cols*rows},(_,index)=>({
      index,x:left+(index%cols)*(width+gap),y:top+Math.floor(index/cols)*(height+gap),width,height,fit:'cover'
    }))};
}
