import {review,clearOrder,unitHeader} from './review.js';
const el = <T extends HTMLElement>(id:string) => document.getElementById(id) as T;
const video = document.querySelector('video')!;
const message = (s:string) => {el('message').textContent=s;};
const nickname = el<HTMLInputElement>('nickname');
try { nickname.value = localStorage.getItem('booth-nickname') ?? ''; } catch {}
let frames = {landscape:false,portrait:false};
let orientation:'landscape'|'portrait' = 'landscape';
let facing:'environment'|'user' = 'environment';
let stream:MediaStream | undefined;
let busy = false;
let cameraEpoch = 0;
function stop() {
  cameraEpoch++;
  stream?.getTracks().forEach(t => t.stop());
  stream=undefined;
  video.srcObject=null;
}
window.addEventListener('pagehide',stop);
function controls() {
  for (const id of ['flip','direction','native','album','delay'])
    el<HTMLInputElement>(id).disabled=busy;
  el<HTMLButtonElement>('shutter').disabled=busy || !stream || video.readyState < 2;
}
video.onloadeddata=controls;
async function camera() {
  stop();
  const epoch=cameraEpoch;
  controls();
  try {
    const next=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:facing},width:{ideal:1920},height:{ideal:1440}}});
    if (epoch!==cameraEpoch) {next.getTracks().forEach(t=>t.stop());return;}
    stream=next; video.srcObject=next; await video.play();
    message('取景就緒。');
  } catch {
    if (epoch===cameraEpoch) {stop();message('未能開啟鏡頭。可允許瀏覽器使用相機、重試鏡頭，或用下方原裝相機及相簿。');}
  }
  el('flip').textContent=stream?'切換前後鏡頭':'重試鏡頭';
  controls();
}
function frame() {
  el('view').classList.toggle('portrait',orientation==='portrait');
  el('direction').textContent=orientation==='portrait'?'轉橫向':'轉直向';
  const overlay=el<HTMLImageElement>('overlay');
  overlay.hidden=!frames[orientation];
  if (!overlay.hidden) overlay.src='/frame/'+orientation;
}
async function post(url:string, body:BodyInit, headers:Record<string,string>) {
  let r:Response;
  try {r=await fetch(url,{method:'POST',headers:{'x-booth-phone':'1',...headers},body});}
  catch { throw new Error('連線中斷。請先向操作員確認有冇收到相，再決定是否重傳。'); }
  if (!r.ok) {
    if (r.status===401 && url==='/photo') {
      stop(); el('camera').hidden=true; el('login').hidden=false;
    }
    const error=await r.json().catch(()=>({}));
    throw new Error(error.error ?? '工作站暫時未能收相。');
  }
  return r.json();
}
el<HTMLFormElement>('login').onsubmit=async e=>{
  e.preventDefault();
  const submit=document.querySelector<HTMLButtonElement>('#login button')!;
  submit.disabled=true;
  try {
    const data=await post('/login',JSON.stringify({pin:el<HTMLInputElement>('pin').value,nickname:nickname.value}),{'Content-Type':'application/json'});
    try {localStorage.setItem('booth-nickname',nickname.value);}catch{}
    el<HTMLInputElement>('pin').value='';
    frames=data.frames; el('title').textContent=data.name;
    el('login').hidden=true; el('camera').hidden=false;
    frame(); await camera();
  }catch(e){message((e as Error).message);}finally{submit.disabled=false;}
};
el('direction').onclick=()=>{orientation=orientation==='portrait'?'landscape':'portrait';frame();};
el('flip').onclick=()=>{if(stream) facing=facing==='environment'?'user':'environment';void camera();};
function jpeg(source:CanvasImageSource,width:number,height:number) {
  const c=document.createElement('canvas');
  const scale=Math.min(1,4096/Math.max(width,height));
  c.width=Math.max(1,Math.round(width*scale)); c.height=Math.max(1,Math.round(height*scale));
  c.getContext('2d')!.drawImage(source,0,0,c.width,c.height);
  return new Promise<Blob>((resolve,reject)=>c.toBlob(b=>b?resolve(b):reject(new Error('未能擷取相片。')),'image/jpeg',.95));
}
async function send(get:()=>Promise<Blob>, live:boolean) {
  if (busy) return;
  busy=true; controls();
  try {
    clearOrder();const blob=await get();
    if(blob.size>25*1024*1024) throw new Error('相片上限為 25 MB，請選較細的相片。');
    message('正在傳送…');
    const result=await post('/photo',blob,{...unitHeader(),'Content-Type':'application/octet-stream',...(live?{'x-photo-orientation':orientation}:{})});
    message('已收到相片，領相號碼 #'+String(result.ticket).padStart(3,'0')+'。');review(result);
  }catch(e){message((e as Error).message);}finally{el('count').textContent='';busy=false;controls();}
}
el('shutter').onclick=()=>void send(async()=>{
  if(el<HTMLInputElement>('delay').checked) {
    for(let i=3;i>0;i--){el('count').textContent=String(i);await new Promise(r=>setTimeout(r,1000));}
  }
  el('count').textContent='';
  if (!video.videoWidth || !stream?.active) throw new Error('鏡頭未就緒，請重試。');
  return jpeg(video,video.videoWidth,video.videoHeight);
},true);
for (const id of ['native','album']) {
  const input=el<HTMLInputElement>(id);
  input.onchange=()=>{
    const file=input.files?.[0];input.value='';
    if (!file) return;
    void send(async()=>{
      if (/hei[cf]/i.test(file.type)||/\.hei[cf]$/i.test(file.name)) {
        try {
          const bitmap=await createImageBitmap(file,{imageOrientation:'from-image'});
          try {return await jpeg(bitmap,bitmap.width,bitmap.height);}finally{bitmap.close();}
        } catch { /* Unsupported browser codec: send the original to the local WASM decoder. */ }
      }
      return file;
    },false);
  };
}
