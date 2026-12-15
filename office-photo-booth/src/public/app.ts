import {sheets,sheetLayout} from './sheets.js';
import type { BoothEvent, Photo, Orientation, Crop, Config } from '../storage/types.js';
type State = { supplies:{paper?:number;ribbon?:number}; interfaces:{name:string;ip:string}[]; phone:{mode:'simple'|'live';eventId:string;ip:string;url:string;caUrl:string;pin:string;fingerprint:string}|null; camera: { eventId: string; folder: string } | null; cameraMessage: string; key: string; events: BoothEvent[]; config: Config; queueHeld: boolean; platform: string };
const $ = <T extends HTMLElement = HTMLElement>(selector: string) => document.querySelector<T>(selector)!;
let state: State; let eventId = ''; let photoId = ''; let orientation: Orientation = 'landscape';
let crop: Crop = { x: .5, y: .5, zoom: 1 }; let useFrame = true; let busy = false;
let toastTimer: ReturnType<typeof setTimeout>;
let refreshInFlight: Promise<void> | null = null; let refreshAgain = false;
const image = $<HTMLImageElement>('#source-image'); const frame = $<HTMLImageElement>('#frame-image');
function currentEvent() { return state?.events.find(e => e.id === eventId); }
function currentPhoto() { return currentEvent()?.photos.find(p => p.id === photoId); }
function toast(message: string, error = false) {
  if(error && $<HTMLDialogElement>('#settings-dialog').open) $('#stock-note').textContent=message;
  const el = $('#toast'); el.textContent = message; el.hidden = false; el.classList.toggle('error', error);
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { el.hidden = true; }, error ? 9000 : 4500);
}
async function api<T = unknown>(url: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  if (init.method && init.method !== 'GET') headers.set('x-booth-key', state.key);
  if (init.body && !(init.body instanceof FormData)) headers.set('Content-Type', 'application/json');
  let response: Response;
  try { response = await fetch(url, { ...init, headers }); }
  catch { throw new Error('與本機工作站的連線中斷。請檢查啟動視窗是否仍在運行，再重新整理確認操作結果。'); }
  const data = await response.json();
  if (!response.ok) throw new Error(data.error ?? '操作未完成，請再試。');
  return data as T;
}
function setBusy(value: boolean) {
  busy = value;
  $<HTMLButtonElement>('#refresh-pool').disabled = value;
  const event = currentEvent(); const photo = currentPhoto();
  $<HTMLInputElement>('#photo-input').disabled = value || !event;
  $('#import-label').classList.toggle('disabled', value || !event);
  for (const id of ['#print-button', '#preview-button']) $<HTMLButtonElement>(id).disabled = value || !photo || (!!search.value.trim() && !document.querySelector('#photo-pool .selected'));
  for (const id of ['#sheet', '#landscape', '#portrait', '#frame-choice', '#zoom', '#reset-crop'])
    $<HTMLInputElement | HTMLButtonElement | HTMLSelectElement>(id).disabled = value || !photo || (!!search.value.trim() && !document.querySelector('#photo-pool .selected'));
  if(sheet.value)$<HTMLSelectElement>('#frame-choice').disabled=true;
  if(sheet.value.startsWith('id'))$<HTMLButtonElement>('#landscape').disabled=true;
  for (const el of document.querySelectorAll<HTMLButtonElement>('dialog button[type=submit]')) el.disabled = value;
  $<HTMLButtonElement>('#print-calibration').disabled = value || !event;
  $('#print-button').textContent = value ? '處理中…' : state?.config.printerMode === 'windows' ? '合成並列印 →' : '合成並模擬列印 →';
}
async function action(fn: () => Promise<void>) {
  if (busy) return; setBusy(true);
  try { await fn(); } catch (e) { toast(e instanceof Error ? e.message : '操作未完成。', true); }
  finally { setBusy(false); await refresh().catch(() => {}); }
}
function asset(kind: string, id: string) { return `/api/events/${eventId}/assets/${kind}/${id}`; }
function date(value: string, time = false) {
  return new Date(value).toLocaleString('zh-HK', time ? { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false } : { month: '2-digit', day: '2-digit' });
}
function text(tag: string, value: string, className = '') {
  const el = document.createElement(tag); el.textContent = value; if (className) el.className = className; return el;
}
function refresh(): Promise<void> {
  refreshAgain = true;
  if (refreshInFlight) return refreshInFlight;
  refreshInFlight = (async () => {
    try {
      do {
        refreshAgain = false;
        const next=await api<State>('/api/state'); notifyPhotos(next); state=next;
        if(!currentEvent()){
          eventId=state.events[0]?.id??'';photoId='';search.value='';
          image.removeAttribute('src');frame.removeAttribute('src');
          $('#photo-pool').replaceChildren();$('#jobs').replaceChildren();
          $<HTMLDialogElement>('#preview-dialog').close();
          $('#result-image').removeAttribute('src');$('#save-result').removeAttribute('href');
        }
        render();
        // An SSE update may arrive while the snapshot is in flight. Read once more
        // rather than dropping the final job status or racing multiple responses.
      } while (refreshAgain);
    } finally { refreshInFlight = null; }
  })();
  return refreshInFlight;
}
const deleteDialog=$<HTMLDialogElement>('#delete-dialog');
$('#delete-event').onclick=()=>{
  const target=currentEvent();
  if(busy||!target)return;
  const {id,name}=target, photos=target.photos.length,jobs=target.jobs.length;
  $('#delete-details').textContent=`「${name}」 · ${new Date(target.createdAt).toLocaleString('zh-HK')}\n${photos} 張相片 · ${jobs} 項列印紀錄`;
  $<HTMLInputElement>('#delete-confirm').checked=false;
  $<HTMLFormElement>('#delete-form').onsubmit=e=>{
    e.preventDefault();
    deleteDialog.close();
    if(id!==eventId)return;
    void action(async()=>{
      await api('/api/events/'+id,{method:'DELETE',body:JSON.stringify({name,photos,jobs,confirmation:'永久刪除'})});
      toast('已刪除活動「'+name+'」及相關相片和紀錄。');
    });
  };
  deleteDialog.showModal();
};
const sheet=$<HTMLSelectElement>('#sheet');
for(const p of sheets)sheet.add(new Option(p.name,p.id));
sheet.onchange=()=>{
  const preset=sheets.find(p=>p.id===sheet.value);
  const photo=currentPhoto();
  if(!photo)return;
  const wide=photo.width>=photo.height;
  const rotate=preset?.id==='two'||preset?.id==='eight';
  orientation=preset?.mm?'portrait':wide!==rotate?'landscape':'portrait';
  useFrame=!preset&&!!currentEvent()?.frames[orientation];
  crop={x:.5,y:.5,zoom:1};updateControls();setBusy(busy);
};
const search=$<HTMLInputElement>('#lookup');
search.oninput=()=>render();
const chime=$<HTMLInputElement>('#chime');
chime.checked=localStorage.getItem('chime')==='yes';
let audio:AudioContext|undefined;
function enableSound(){
  if(chime.checked && window.AudioContext) {
    audio??=new AudioContext();
    if(audio.state==='suspended') void audio.resume();
  }
}
document.addEventListener('click',enableSound);
chime.onchange=()=>{localStorage.setItem('chime',chime.checked?'yes':'no');enableSound();};
function notifyPhotos(next:State){
  if(!audio||!chime.checked||!state)return;
  const old=currentEvent();
  const incoming=next.events.find(e=>e.id===eventId);
  if(!old||!incoming||incoming.photos.length<=old.photos.length)return;
  const note=audio.createOscillator(), volume=audio.createGain();
  note.frequency.value=740; volume.gain.value=.07;
  volume.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.24);
  note.connect(volume).connect(audio.destination);note.start();note.stop(audio.currentTime+.25);
}
function renderStock(){
  const mock=state.config.printerMode==='mock';
  const {paper,ribbon}=state.supplies;
  const low=Math.min(paper??Infinity,ribbon??Infinity)<=3;
  for(const el of document.querySelectorAll('.stock')){
    el.textContent=mock?'模擬列印不扣耗材':(low?'⚠ 請檢查耗材 · ':'')+'估算 · 相紙 '+(paper===undefined?'未設定':paper+' 張')+' · 色帶 '+(ribbon===undefined?'未設定':ribbon+' 張');
    el.classList.toggle('low',!mock&&low);
  }
  for(const key of ['paper','ribbon']) $<HTMLButtonElement>('#set-'+key).disabled=mock;
}
for(const key of ['paper','ribbon']){
  $('#set-'+key).onclick=()=>void action(async()=>{
    try{
      const input=$<HTMLInputElement>('#'+key), count=input.valueAsNumber;
      if(!Number.isInteger(count)||count<0||count>9999)throw new Error('請輸入 0 至 9999 的整數。');
      await api('/api/station',{method:'PUT',body:JSON.stringify({key,count,printer:state.config.printerName})});
      input.value='';
      $('#stock-note').textContent='餘量已校正。';
    }catch(e){$('#stock-note').textContent=(e as Error).message;}
  });
}

function render() {
  renderStock();
  const event = currentEvent();
  const poolPhotos = event?.photos.filter(p => !p.hiddenFromPool) ?? [];
  const phone = state.phone;
  const ips = $<HTMLSelectElement>('#phone-ip');
  const options = JSON.stringify(state.interfaces);
  if (ips.dataset.options !== options) {
    const previous=ips.value; ips.replaceChildren(...state.interfaces.map(n=>new Option(n.name+' · '+n.ip,n.ip)));
    if (state.interfaces.some(n=>n.ip===previous)) ips.value=previous;
    ips.dataset.options=options;
  }
  const mode=$<HTMLSelectElement>('#phone-mode');
  mode.disabled=!!phone;
  if(phone) mode.value=phone.mode;
  $('#phone-note').hidden=mode.value==='live';
  for(const el of document.querySelectorAll<HTMLElement>('.live-only')) el.hidden=phone?.mode!=='live';
  const same = phone?.eventId === eventId;
  $('#phone-status').textContent = phone ? '正在收相到「'+state.events.find(e=>e.id===phone.eventId)?.name+'」' : '尚未開啟手機拍攝';
  $<HTMLButtonElement>('#phone-on').disabled=!!phone || !ips.value;
  $<HTMLButtonElement>('#phone-off').disabled=!phone;
  $('#phone-invite').hidden=!phone || !same;
  if (phone && same) {
    $('#phone-pin').textContent='活動 PIN　'+phone.pin;
    $('#phone-url').textContent=phone.url; $('#phone-ca-url').textContent=phone.caUrl;
    $('#phone-fingerprint').textContent='SHA-256　'+phone.fingerprint;
    for (const [id,kind] of [['#phone-qr','shoot'],['#phone-ca-qr','ca']] as const) {
      if(kind==='ca' && phone.mode==='simple') continue;
      const img=$<HTMLImageElement>(id); const src='/api/phone/qr/'+kind+'?url='+encodeURIComponent(phone.url);
      if (img.getAttribute('src')!==src) img.src=src;
    }
  }
  const target = state.camera;
  const owner = state.events.find(e => e.id === target?.eventId);
  $('#camera-summary').textContent = target ? 'A7 III 正在收相到「' + owner?.name + '」' : 'A7 III 自動收相設定';
  $('#camera-status').textContent = target ? [target.folder, state.cameraMessage].filter(Boolean).join(' · ') : '尚未啟用';
  $<HTMLButtonElement>('#camera-stop').disabled = !target || target.eventId !== eventId;
  const events = $('#events'); events.replaceChildren();
  if (!state.events.length) events.append(text('p', '未有活動，建立一個吧。', 'no-events'));
  for (const e of state.events) {
    const button = document.createElement('button'); button.className = `event-item${e.id === eventId ? ' active' : ''}`;
    button.setAttribute('aria-current', e.id === eventId ? 'page' : 'false');
    button.append(text('span', '▣', 'event-icon'));
    const details = document.createElement('span'); details.append(text('strong', e.name), text('small', `${date(e.createdAt)} · ${e.photos.filter(p => !p.hiddenFromPool).length} 張相片`));
    button.append(details); button.onclick = () => { if (busy) return; search.value=''; eventId = e.id; photoId = ''; render(); }; events.append(button);
  }
  const mock = state.config.printerMode === 'mock';
  $('#printer-badge').textContent = mock ? 'Mock Printer 測試中' : 'CP1300 實機模式';
  $('#printer-description').textContent = mock ? '可完成合成及列印流程測試，毋須接駁印表機。' : state.config.printerName;
  $('#print-mode-label').textContent = mock ? 'Mock Printer 測試模式' : state.config.printerName;
  $('#print-hint').textContent = mock ? '會合成真實圖片，模擬出紙流程。' : '4×6 吋・無邊界・每張最少 50 秒。';
  $('#empty-workspace').hidden = !!event; $('#workspace').hidden = !event;
  $('#delete-event').hidden=!event;
  $('#event-title').textContent = event?.name ?? '準備好，留下好時光。';
  $('#event-subtitle').textContent = event ? '每個笑容，值得好好留下。選一張相片，開始製作紀念相。' : '建立活動，匯入相片，為每個笑容加上紀念相框。';
  $('#photo-count').textContent = `${poolPhotos.length} 張相片`;
  $('#pool-count').textContent = `${poolPhotos.length} 張`;
  if (event) {
    if (!poolPhotos.some(p => p.id === photoId)) {
      photoId = '';
      if (poolPhotos.length) selectPhoto(poolPhotos.at(-1)!, false);
      else image.removeAttribute('src');
    }
    const pool = $('#photo-pool'); pool.replaceChildren(); $('#pool-empty').hidden = !!poolPhotos.length;
    const query=search.value.trim().toLowerCase();
    const latest=new Map(event.jobs.filter(j=>j.mode===state.config.printerMode).map(j=>[j.photoId,j]));
    for (const [index, photo] of poolPhotos.entries()) {
      if(query && !(photo.unit??'').toLowerCase().includes(query) && Number(query.replace(/^#/,'') )!==photo.ticket)continue;
      const button = document.createElement('button'); button.className = `photo-card${photo.id === photoId ? ' selected' : ''}`;
      button.setAttribute('aria-label', `選擇相片 ${index + 1}：${photo.name}`); button.setAttribute('aria-pressed', String(photo.id === photoId));
      const thumb = new Image(); thumb.src = asset('thumbs', photo.id); thumb.alt = photo.name; thumb.loading = 'lazy';
      button.append(thumb, text('span', `${ticket(photo.ticket)} · ${photo.unit || '未填單位'} · ${photo.staff || (photo.fingerprint ? 'A7 III' : '本機')}`, 'photo-number'));
      const job=latest.get(photo.id);
      const label=job?.confirmedAt?"已出紙":job?{queued:'等候中',printing:'處理中',submitted:job.mode==='mock'?'模擬完成':'已送印',failed:'失敗',interrupted:'中斷'}[job.status]:'未印';
      button.append(text('span',label,'job-tag'));
      if (photo.id === photoId) button.append(text('span', '✓', 'check'));
      button.onclick = () => { if (!busy) { selectPhoto(photo); render(); } }; pool.append(button);
    }
    $('#no-match').hidden=!query||!!pool.childElementCount||!poolPhotos.length;
    if(query)$('#pool-count').textContent=pool.childElementCount+'/'+poolPhotos.length+' 張';
    $('#job-count').textContent = String(event.jobs.length);
    $('#queue-warning').hidden = !state.queueHeld;
    const jobs = $('#jobs'); jobs.replaceChildren();
    if (!event.jobs.length) jobs.append(text('p', '列印紀錄會在這裡顯示。調好相片，就可以印第一張了。', 'jobs-empty'));
    for (const [index, job] of [...event.jobs].reverse().entries()) {
      const row = document.createElement('div'); row.className = 'job-row';
      row.append(text('span', String(event.jobs.length - index).padStart(2, '0'), 'job-index'));
      const name = text('div', job.kind === 'calibration' ? '出血校準測試圖' : event.photos.find(p => p.id === job.photoId)?.name ?? '紀念相', 'job-name');
      if (job.photoId) {
        const original = event.photos.find(p => p.id === job.photoId);
        name.prepend(document.createTextNode(ticket(job.ticket ?? original?.ticket) + ' · ' + (job.unit || '未填單位') + '　'));
      }
      name.append(text('small', `${job.orientation === 'landscape' ? '橫向' : '直向'} 4R · ${job.sheetName?job.sheetName+' · ':''}${job.mode === 'mock' ? '模擬列印' : 'USB 列印'}`));
      row.append(name, text('span', date(job.createdAt, true), 'job-time'));
      const label = job.confirmedAt?'已出紙':{ queued: '等候中', printing: '處理中', submitted: job.mode === 'mock' ? '模擬完成' : '已送印・請查出紙', failed: '請檢查印表機', interrupted: '中斷・請查出紙' }[job.status];
      const addAction=(kind:'confirm'|'reprint',caption:string)=>{
        const button=document.createElement('button');
        button.className='text-button';button.textContent=caption;
        button.onclick=()=>void action(async()=>{
          const prompt=kind==='confirm'?'已親眼確認相紙印出？':(mock?'模擬補印':'實機補印')+'一張，沿用此紀錄的排版？';
          if(!confirm(ticket(job.ticket)+' · '+(job.unit||'未填單位')+' ｜ '+prompt))return;
          await api('/api/events/'+event.id+'/jobs/'+job.id+'/'+kind,{method:'POST',body:JSON.stringify({mode:state.config.printerMode})});
          toast(kind==='confirm'?'已記錄出紙。':'已加入補印。');
        });
        name.append(button);
      };
      if(job.mode==='windows'&&job.status==='submitted'&&!job.confirmedAt)addAction('confirm','確認出紙');
      if(job.composition&&!['queued','printing'].includes(job.status))addAction('reprint','補印一張');
      const status = text('span', label, `job-status ${job.status}`); status.title = job.error ?? ''; row.append(status); jobs.append(row);
    }
  }
  updateControls(); setBusy(busy);
}
function selectPhoto(photo: Photo, redraw = true) {
  photoId = photo.id;
  const saved = photo.composition;
  sheet.value=saved?.sheet??'';
  orientation = saved?.orientation ?? photo.captureOrientation ?? (photo.width >= photo.height ? 'landscape' : 'portrait');
  crop = saved ? { ...saved.crop } : { x: .5, y: .5, zoom: 1 };
  useFrame = saved?.frame ?? !!currentEvent()?.frames[orientation];
  image.src = asset('raw', photo.id);
  if (redraw) updateControls();
}
function updateControls() {
  const photo = currentPhoto(); const event = currentEvent();
  const unit = $<HTMLInputElement>('#photo-unit');
  if (unit.dataset.photo !== photo?.id || (document.activeElement !== unit && unit.value === unit.dataset.saved)) {
    unit.value = photo?.unit ?? '';
    unit.dataset.saved = unit.value;
    unit.dataset.photo = photo?.id ?? '';
  }
  $('#ticket-label').textContent = photo ? ticket(photo.ticket) + ' · 所屬單位' : '所屬單位';
  unit.disabled = !photo;
  $<HTMLButtonElement>('#save-unit').disabled = !photo;
  $('#stage').hidden = !photo; $('#no-photo').hidden = !!photo;
  for (const o of ['landscape', 'portrait'] as const) {
    $(`#${o}`).classList.toggle('selected', orientation === o); $(`#${o}`).setAttribute('aria-pressed', String(orientation === o));
  }
  const layout=sheetLayout(sheet.value,orientation);
  $('#sheet-note').hidden=!layout;
  $('#sheet-note').textContent='同一張相重複排版。畫面顯示單格裁切，按「查看合成成品」預覽全張。'+(sheet.value.startsWith('id')?'尺寸按 300 DPI 計算，請先試印量度。':'');
  $('#direction-label').textContent=layout?'相紙方向':'相片方向';
  const hasFrame = !layout && !!event?.frames[orientation];
  if (!hasFrame) useFrame = false;
  const choice = $<HTMLSelectElement>('#frame-choice'); choice.options[0]!.disabled = !hasFrame; choice.value = useFrame ? 'yes' : 'no';
  $('#frame-note').textContent = layout?'多格採用無框排版。':hasFrame ? '配框後，請將人面放在安全線內。' : '這個活動使用無框模式。';
  const frameUrl = asset('frames', orientation);
  if (hasFrame && useFrame && frame.getAttribute('src') !== frameUrl) frame.src = frameUrl;
  frame.hidden = !hasFrame || !useFrame;
  $<HTMLInputElement>('#zoom').value = String(crop.zoom); $('#zoom-value').textContent = `${Math.round(crop.zoom * 100)}%`;
  $('#canvas-dimensions').textContent = `${orientation === 'landscape' ? '1800 × 1200' : '1200 × 1800'} · 300 DPI`;
  $('#safe-guide').style.inset = orientation === 'landscape' ? '5% 3.333333%' : '3.333333% 5%';
  drawStage();
}
function drawStage() {
  const photo = currentPhoto(); if (!photo) return;
  const area = $('#stage-area'); const stage = $('#stage');
  const slot=sheetLayout(sheet.value,orientation)?.slots[0];
  const ratio = slot?slot.width/slot.height:orientation === 'landscape' ? 1.5 : 2 / 3;
  const availableWidth = Math.max(100, area.clientWidth - 48); const availableHeight = Math.max(150, area.clientHeight - 48);
  const w = Math.min(availableWidth, availableHeight * ratio); const h = w / ratio;
  stage.style.width = `${w}px`; stage.style.height = `${h}px`;
  const scale = Math.max(w / photo.width, h / photo.height) * crop.zoom;
  const iw = photo.width * scale; const ih = photo.height * scale;
  image.style.width = `${iw}px`; image.style.height = `${ih}px`;
  image.style.left = `${-(iw - w) * crop.x}px`; image.style.top = `${-(ih - h) * crop.y}px`;
  stage.setAttribute('aria-label', `相片裁切：橫向位置 ${Math.round(crop.x * 100)}%，直向位置 ${Math.round(crop.y * 100)}%，縮放 ${Math.round(crop.zoom * 100)}%。可拖曳或用方向鍵調整。`);
}
const stage = $('#stage'); let drag: { x: number; y: number } | null = null;
stage.addEventListener('pointerdown', event => { if (busy || !currentPhoto()) return; drag = { x: event.clientX, y: event.clientY }; stage.setPointerCapture(event.pointerId); });
stage.addEventListener('pointermove', event => {
  if (!drag) return;
  const overflowX = image.width - stage.clientWidth; const overflowY = image.height - stage.clientHeight;
  if (overflowX > .1) crop.x = Math.min(1, Math.max(0, crop.x - (event.clientX - drag.x) / overflowX));
  if (overflowY > .1) crop.y = Math.min(1, Math.max(0, crop.y - (event.clientY - drag.y) / overflowY));
  drag = { x: event.clientX, y: event.clientY }; drawStage();
});
for (const eventName of ['pointerup', 'pointercancel', 'lostpointercapture']) stage.addEventListener(eventName, () => { drag = null; });
stage.addEventListener('keydown', event => {
  if (busy) return;
  const step = event.shiftKey ? .1 : .02;
  if (event.key === 'ArrowLeft') crop.x = Math.max(0, crop.x - step);
  else if (event.key === 'ArrowRight') crop.x = Math.min(1, crop.x + step);
  else if (event.key === 'ArrowUp') crop.y = Math.max(0, crop.y - step);
  else if (event.key === 'ArrowDown') crop.y = Math.min(1, crop.y + step);
  else return;
  event.preventDefault(); drawStage();
});
new ResizeObserver(drawStage).observe($('#stage-area'));
for (const o of ['landscape', 'portrait'] as const) $(`#${o}`).onclick = () => {
  if (busy) return; orientation = o; crop = { x: .5, y: .5, zoom: 1 }; useFrame = !!currentEvent()?.frames[o]; updateControls();
};
$<HTMLInputElement>('#zoom').oninput = event => { if (!busy) { crop.zoom = Number((event.target as HTMLInputElement).value); updateControls(); } };
$('#reset-crop').onclick = () => { if (!busy) { crop = { x: .5, y: .5, zoom: 1 }; updateControls(); } };
$<HTMLSelectElement>('#frame-choice').onchange = event => { if (!busy) { useFrame = (event.target as HTMLSelectElement).value === 'yes'; updateControls(); } };
$<HTMLInputElement>('#safe-toggle').onchange = event => { $('#safe-guide').hidden = !(event.target as HTMLInputElement).checked; };
function openCreate() {
  if (busy) return; $('#event-error').hidden = true; $<HTMLFormElement>('#event-form').reset();
  for (const o of ['landscape', 'portrait']) $(`#${o}-filename`).textContent = '拖入檔案，或按此選擇';
  $<HTMLDialogElement>('#event-dialog').showModal();
}
for (const id of ['#new-event', '#welcome-create']) $(id).onclick = openCreate;
for (const button of document.querySelectorAll<HTMLButtonElement>('[data-close]')) button.onclick = () => $<HTMLDialogElement>(`#${button.dataset.close}`).close();
for (const o of ['landscape', 'portrait']) {
  const input = $<HTMLInputElement>(`#${o}-file`); const drop = $(`#${o}-drop`);
  const label = () => { $(`#${o}-filename`).textContent = input.files?.[0]?.name ?? '拖入檔案，或按此選擇'; };
  input.onchange = label;
  drop.ondragover = event => { event.preventDefault(); drop.classList.add('dragover'); };
  drop.ondragleave = () => drop.classList.remove('dragover');
  drop.ondrop = event => {
    event.preventDefault(); drop.classList.remove('dragover');
    if (!event.dataTransfer?.files[0]) return;
    const transfer = new DataTransfer(); transfer.items.add(event.dataTransfer.files[0]); input.files = transfer.files; label();
  };
}
$<HTMLFormElement>('#event-form').onsubmit = event => {
  event.preventDefault(); void action(async () => {
    const form = new FormData($<HTMLFormElement>('#event-form'));
    const alert = $('#event-error'); alert.hidden = true;
    let created: BoothEvent;
    try {
      for (const o of ['landscape', 'portrait']) {
        const file = $<HTMLInputElement>(`#${o}-file`).files?.[0];
        if (!file) { form.delete(o); continue; }
        if (file.size > 25 * 1024 * 1024) throw new Error(file.name + ' 超過每張 25 MB 上限。');
        let bytes: ArrayBuffer;
        try { bytes = await file.arrayBuffer(); }
        catch { throw new Error('讀不到「' + file.name + '」。請先將 PNG 儲存在 Notebook，再重新選取。'); }
        form.set(o, new Blob([bytes], {type:'image/png'}), file.name);
      }
      created = await api<BoothEvent>('/api/events', { method: 'POST', body: form });
    } catch (error) {
      alert.textContent = error instanceof Error ? error.message : '建立活動未完成。';
      alert.hidden = false; alert.scrollIntoView({block:'nearest'}); return;
    }
    search.value=''; eventId = created.id; photoId = ''; $<HTMLDialogElement>('#event-dialog').close(); toast('活動已建立，可以匯入相片。');
  });
};
$<HTMLInputElement>('#photo-input').onchange = event => {
  const input = event.target as HTMLInputElement; const files = [...(input.files ?? [])]; const importingEvent = eventId;
  void action(async () => {
    let last = ''; let count = 0; const failures: string[] = [];
    for (const file of files) {
      const form = new FormData(); form.append('photo', file);
      try { const photo = await api<Photo>(`/api/events/${importingEvent}/photos`, { method: 'POST', body: form }); last = photo.id; count++; }
      catch (e) { failures.push(`${file.name}：${e instanceof Error ? e.message : '無法匯入'}`); }
    }
    photoId = ''; await refresh();
    const imported = currentEvent()?.photos.find(p => p.id === last); if (imported) selectPhoto(imported);
    input.value = ''; toast(failures.length ? `已匯入 ${count} 張。${failures.join('；')}` : `已匯入 ${count} 張相片。拖曳預覽即可調整裁切。`, failures.length > 0);
  });
};
$('#phone-mode').onchange=()=>{ $('#phone-note').hidden=$<HTMLSelectElement>('#phone-mode').value==='live'; };
$('#phone-on').onclick=()=>void action(async()=>{
  await api('/api/events/'+eventId+'/phone',{method:'POST',body:JSON.stringify({ip:$<HTMLSelectElement>('#phone-ip').value,mode:$<HTMLSelectElement>('#phone-mode').value})});
});
$('#phone-off').onclick=()=>void action(async()=>{await api('/api/phone/stop',{method:'POST'});});
$('#refresh-pool').onclick = () => void action(async () => {
  const result = await api<{hidden: number}>('/api/events/' + eventId + '/pool/refresh', {method:'POST'});
  toast(result.hidden ? '已重新整理，收起 ' + result.hidden + ' 張已移走的相片。' : '收相池已更新。');
});
function ticket(value?: number) { return value ? '#' + String(value).padStart(3, '0') : '—'; }
async function saveUnit() {
  const input = $<HTMLInputElement>('#photo-unit');
  const unit = input.value.trim();
  if (unit !== (currentPhoto()?.unit ?? '')) {
    await api('/api/events/' + eventId + '/photos/' + photoId + '/unit', { method:'PUT', body:JSON.stringify({unit}) });
  }
  input.value = unit; input.dataset.saved = unit;
}
$('#save-unit').onclick = () => void action(async () => { await saveUnit(); toast('已儲存單位。'); });
for (const enable of [true, false]) {
  $(enable ? '#camera-enable' : '#camera-stop').onclick = () => void action(async () => {
    const folder = enable ? $<HTMLInputElement>('#camera-path').value.trim().replace(/^"|"$/g, '') : '';
    if (enable && !folder) throw new Error('請先貼上收相資料夾的完整路徑。');
    await api('/api/events/' + eventId + '/camera', {method:'PUT', body: JSON.stringify({folder})});
    toast(enable ? '已啟用自動收相。' : '已停止自動收相。');
  });
}
function renderBody() { return JSON.stringify({ sheet:sheet.value||undefined, orientation, frame: useFrame, crop: { ...crop } }); }
function showPreview(url: string, title = '合成成品') {
  $('#preview-title').textContent = title; $<HTMLImageElement>('#result-image').src = url; $<HTMLAnchorElement>('#save-result').href = url;
  const dialog = $<HTMLDialogElement>('#preview-dialog'); if (!dialog.open) dialog.showModal();
}
$('#preview-button').onclick = () => void action(async () => {
  const data = await api<{ revision: string }>(`/api/events/${eventId}/photos/${photoId}/compose`, { method: 'POST', body: renderBody() });
  showPreview(`${asset('framed', photoId)}?v=${data.revision}`);
});
$('#print-button').onclick = () => void action(async () => {
  const last=currentEvent()?.jobs.slice().reverse().find(j=>j.photoId===photoId&&j.mode===state.config.printerMode);
  if(last){
    if(['queued','printing'].includes(last.status))throw new Error('呢張相正在排隊或列印中。');
    if(!confirm(ticket(currentPhoto()?.ticket)+' 已有列印紀錄，請檢查出紙。確定再印一張？'))return;
  }
  await saveUnit();
  await api(`/api/events/${eventId}/photos/${photoId}/print`, { method: 'POST', body: JSON.stringify({...JSON.parse(renderBody()),confirmJob:last?.id}) });
  toast(state.config.printerMode === 'mock' ? '已加入模擬列印，成品已儲存在本機。' : '已加入列印，請留意 CP1300 出紙。');
});
async function detectPrinters() {
  const { printers } = await api<{ printers: string[] }>('/api/printers');
  const select = $<HTMLSelectElement>('#printer-name'); select.replaceChildren();
  if (!printers.length) select.add(new Option('未偵測到 Windows 印表機', ''));
  for (const name of printers) select.add(new Option(name, name));
  const preferred = printers.includes(state.config.printerName) ? state.config.printerName : printers.find(n => /SELPHY CP1300/i.test(n));
  if (preferred) select.value = preferred;
}
async function openSettings() {
  if (busy) return;
  $<HTMLSelectElement>('#printer-mode').value = state.config.printerMode;
  $<HTMLOptionElement>('#printer-mode option[value=windows]').disabled = state.platform !== 'win32';
  $('#platform-note').textContent = state.platform === 'win32' ? '會優先選取名稱含 SELPHY CP1300 的印表機。' : '目前不是 Windows，僅提供 Mock Printer；實機列印請在 Windows 驗收。';
  $<HTMLDialogElement>('#settings-dialog').showModal();
  try { await detectPrinters(); } catch (e) { toast(e instanceof Error ? e.message : '無法偵測印表機。', true); }
}
for (const id of ['#settings-button', '#sidebar-settings']) $(id).onclick = () => void openSettings();
$('#detect-printers').onclick = () => void action(detectPrinters);
$<HTMLFormElement>('#settings-form').onsubmit = event => {
  event.preventDefault(); void action(async () => {
    await api('/api/config', { method: 'PUT', body: JSON.stringify({ printerMode: $<HTMLSelectElement>('#printer-mode').value, printerName: $<HTMLSelectElement>('#printer-name').value }) });
    $<HTMLDialogElement>('#settings-dialog').close(); toast('印表機設定已儲存。');
  });
};
$('#view-calibration').onclick = () => showPreview(`/api/calibration/${orientation}`, '出血校準測試圖');
$('#print-calibration').onclick = () => void action(async () => {
  await api(`/api/events/${eventId}/calibration`, { method: 'POST', body: JSON.stringify({ orientation }) });
  toast(state.config.printerMode === 'mock' ? '校準圖模擬列印已加入。' : '校準圖已加入列印，會用一張相紙。');
});
$('#resume-queue').onclick = () => void action(async () => {
  if (!window.confirm('請確認已檢查實際出紙，並清空 Windows 列印佇列。只會繼續等候中的工作，不會重印失敗工作。')) return;
  await api('/api/queue/resume', { method: 'POST', body: JSON.stringify({ confirmation: '已檢查出紙' }) });
});
$('#help-button').onclick = () => $<HTMLDialogElement>('#help-dialog').showModal();
await refresh().catch(error => toast(`未能連接工作站：${error.message}`, true));
const updates = new EventSource('/api/updates');
updates.addEventListener('update', () => void refresh().catch(() => {}));
updates.onerror = () => { $('#printer-description').textContent = '連線暫時中斷，正在重新連接…'; };
updates.onopen = () => void refresh().catch(() => {});
