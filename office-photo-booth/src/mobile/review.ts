import {sheets} from '../public/sheets.js';
const get=(id:string)=>document.getElementById(id)!;
const input=(id:string)=>get(id) as HTMLInputElement;
const unit=input('unit');
const panel=get('order');
const preview=get('proof') as HTMLImageElement;
const layout=get('layout') as HTMLSelectElement;
const direction=get('paper') as HTMLSelectElement;
const print=get('order-print') as HTMLButtonElement;
const update=get('update') as HTMLButtonElement;
const result=get('progress');
for(const p of sheets)layout.add(new Option(p.name,p.id));
let epoch=0;
export function unitHeader(){return {'x-unit':encodeURIComponent(unit.value.trim())};}
export function clearOrder(){
  epoch++;panel.hidden=true;
  if(preview.src)URL.revokeObjectURL(preview.src);
  preview.removeAttribute('src');
}
get('next').onclick=()=>{clearOrder();unit.value='';get('message').textContent='';window.scrollTo(0,0);};
export function review(photo:{id:string;ticket:number;unit:string;orientation:string},token=''){
  clearOrder();
  const session=epoch;
  panel.hidden=false;
  panel.scrollIntoView({block:'start'});
  layout.value='';direction.value=photo.orientation;
  input('copies').value='1';input('copies').disabled=false;
  input('mag').value='1';input('left').value=input('top').value='50';
  input('order-unit').value=photo.unit;unit.value='';
  get('receipt').textContent='#'+String(photo.ticket).padStart(3,'0')+' · 列印預覽';
  const headers:Record<string,string>={'Content-Type':'application/json','x-booth-phone':'1'};
  if(token)headers.Authorization='Bearer '+token;
  let revision='',mode='',version=0;
  const fields=get('order-options') as HTMLFieldSetElement;
  fields.disabled=false;
  async function post(path:string,data={}){
    const r=await fetch(path,{method:'POST',headers,body:JSON.stringify({id:photo.id,...data})});
    if(!r.ok)throw new Error((await r.json().catch(()=>({}))).error??'連線已中斷，請核對 Notebook。');
    return r;
  }
  function invalidate(){
    version++;print.disabled=true;preview.hidden=true;
    direction.disabled=layout.value.startsWith('id');
    if(direction.disabled)direction.value='portrait';
    result.textContent='請更新預覽再送印。';
  }
  fields.oninput=invalidate;
  async function refresh(){
    invalidate();
    const v=version;
    update.disabled=true;result.textContent='正在合成…';
    try{
      const r=await post('/review',{unit:input('order-unit').value.trim(),sheet:layout.value,orientation:direction.value,crop:{x:Number(input('left').value)/100,y:Number(input('top').value)/100,zoom:Number(input('mag').value)}});
      const blob=await r.blob();
      if(session!==epoch||version!==v)return;
      if(preview.src)URL.revokeObjectURL(preview.src);
      preview.src=URL.createObjectURL(blob);
      await preview.decode();
      if(session!==epoch||version!==v)return;
      revision=r.headers.get('x-revision')!;mode=r.headers.get('x-mode')!;
      preview.hidden=false;print.disabled=false;
      print.textContent=mode==='mock'?'模擬列印（不出紙）':'送到 Notebook 列印';
      result.textContent='單位已儲存，請核對成品。';
    }catch(e){if(session===epoch)result.textContent=(e as Error).message;}
    finally{if(session===epoch)update.disabled=false;}
  }
  update.onclick=()=>void refresh();
  async function progress(){
    const data=await (await post('/progress')).json();
    if(session!==epoch)return;
    const labels:Record<string,string>={queued:'排隊中',printing:'處理中',failed:'失敗，請檢查打印機',interrupted:'中斷',confirmed:'已出紙',submitted:data.mode==='mock'?'模擬完成':'已送印，請核對出紙'};
    const statuses:string[]=data.statuses;
    result.textContent=statuses.map((s,i)=>(i+1)+' · '+labels[s]).join(' ／ ')||'未見紀錄，請核對 Notebook。';
    if(statuses.some(s=>s==='queued'||s==='printing'))setTimeout(()=>{if(session===epoch)void progress().catch(()=>{if(session===epoch)result.textContent='請在 Notebook 核對列印狀態。';});},3000);
  }
  print.onclick=async()=>{
    const copies=Number(input('copies').value),unit=input('order-unit').value.trim();
    if(!confirm(get('receipt').textContent+' · '+(unit||'未填單位')+'\n'+layout.selectedOptions[0]!.text+' · '+copies+' 張 4R 相紙\n'+print.textContent+'？'))return;
    fields.disabled=true;print.disabled=true;input('copies').disabled=true;result.textContent='正在送印…';
    try{
      await post('/print',{revision,mode,copies,unit});
      if(session===epoch)await progress();
    }catch(e){if(session===epoch)result.textContent=(e as Error).message+' 請核對 Notebook，避免重印。';}
  };
  void refresh();
}
