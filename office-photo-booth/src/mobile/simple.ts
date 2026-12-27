import {review,clearOrder,unitHeader} from './review.js';
const el=<T extends HTMLElement>(id:string)=>document.getElementById(id) as T;
const preview=el<HTMLImageElement>('preview');
const overlay=el<HTMLImageElement>('overlay');
const send=el<HTMLButtonElement>('send');
const status=(text:string)=>{el('message').textContent=text;};
let token='';
let frames={landscape:false,portrait:false};
let selected:File|undefined;
let urls:string[]=[];
function reset() {
  selected=undefined; send.disabled=true;
  preview.removeAttribute('src'); overlay.removeAttribute('src');overlay.hidden=true;
  el('view').hidden=true;
  urls.forEach(url=>URL.revokeObjectURL(url));urls=[];
}
function localUrl(blob:Blob) { const url=URL.createObjectURL(blob);urls.push(url);return url; }
function controls(disabled:boolean) {
  for(const id of ['native','album']) el<HTMLInputElement>(id).disabled=disabled;
}
async function request(url:string, init:RequestInit) {
  let response:Response;
  try {response=await fetch(url,init);}
  catch {throw new Error('連線中斷。傳送後如未見號碼，請先向操作員確認有冇收到相。');}
  if (!response.ok) {
    if (response.status===401 && token) {
      reset(); token='';el('camera').hidden=true;el('login').hidden=false;
    }
    throw new Error((await response.json().catch(()=>({}))).error ?? '請確認工作站仍然開着，再試一次。');
  }
  return response;
}
el<HTMLFormElement>('login').onsubmit=async e=>{
  e.preventDefault();
  const button=document.querySelector<HTMLButtonElement>('form button')!;
  button.disabled=true;
  try {
    const pin=el<HTMLInputElement>('pin');
    const session=await (await request('/login',{method:'POST',headers:{'x-booth-phone':'1','Content-Type':'application/json'},body:JSON.stringify({pin:pin.value})})).json();
    pin.value='';token=session.token;frames=session.frames;el('title').textContent=session.name;
    el('login').hidden=true;el('camera').hidden=false;status('可以影相或從相簿揀相。');
  } catch(e){status((e as Error).message);}finally{button.disabled=false;}
};
async function choose(file:File) {
  reset();
  if(file.size>25*1024*1024){status('相片上限為 25 MB。');return;}
  controls(true);
  try {
    clearOrder();status('正在讀取相片…');
    preview.src=localUrl(file);
    try {await preview.decode();}
    catch {
      if(!(/hei[cf]/i.test(file.type)||/\.hei[cf]$/i.test(file.name))) throw new Error('讀不到相片，請重新揀相。');
      selected=file;send.disabled=false;
      status('手機無法預覽此 HEIC。可確認傳送，再在收相池查看。');return;
    }
    const portrait=preview.naturalHeight>preview.naturalWidth;
    const direction=portrait?'portrait':'landscape';
    if(frames[direction]) {
      const r=await request('/frame/'+direction,{headers:{Authorization:'Bearer '+token}});
      overlay.src=localUrl(await r.blob());await overlay.decode();overlay.hidden=false;
    }
    el('view').classList.toggle('portrait',portrait);el('view').hidden=false;
    selected=file;send.disabled=false;status('相片準備好，可以確認傳送或重新揀相。');
  }catch(e){reset();status((e as Error).message);}finally{controls(false);}
}
for(const id of ['native','album']){
  const input=el<HTMLInputElement>(id);
  input.onchange=()=>{const file=input.files?.[0];input.value='';if(file)void choose(file);};
}
send.onclick=async()=>{
  if(!selected||send.disabled)return;
  controls(true);send.disabled=true;status('正在傳送…');
  try {
    const result=await (await request('/photo',{method:'POST',headers:{Authorization:'Bearer '+token,'x-booth-phone':'1',...unitHeader(),'Content-Type':'application/octet-stream'},body:selected})).json();
    reset();status('已收到相片，領相號碼 #'+String(result.ticket).padStart(3,'0')+'。');review(result,token);
  }catch(e){status((e as Error).message);}finally{controls(false);send.disabled=!selected;}
};
