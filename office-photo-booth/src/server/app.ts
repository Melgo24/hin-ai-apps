import { sheetLayout } from '../public/sheets.js';
import { station } from './station.js';
import { PhoneService, interfaces } from '../mobile/phone.js';
import { CameraFolder } from './camera-folder.js';
import express, { type Request, type Response, type NextFunction } from 'express';
import multer from 'multer';
import { randomBytes, randomUUID, timingSafeEqual } from 'node:crypto';
import { readFile, writeFile, rename, rm } from 'node:fs/promises';
import path from 'node:path';
import { Store, AppError, validId } from '../storage/store.js';
import type { Config, Layout, Orientation, Photo } from '../storage/types.js';
import { singleLayout, validateLayout } from '../imaging/layout.js';
import { normalizePhoto, validateFrame, validateCrop, compose, calibration } from '../imaging/engine.js';
import { MockPrinter, WindowsPrinter, listPrinters } from '../printing/adapter.js';
import { PrintQueue } from '../printing/queue.js';

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 25 * 1024 * 1024, files: 3, fields: 6, fieldSize: 4096 } });
function orientation(value: unknown): Orientation {
  if (value !== 'landscape' && value !== 'portrait') throw new AppError(400, '請選擇橫向或直向。');
  return value;
}
function displayFilename(original: string) {
  // Multipart filenames from browser FormData are UTF-8, while Busboy defaults to Latin-1.
  const decoded = Buffer.from(original, 'latin1').toString('utf8');
  const name = [...original].every(c => c.charCodeAt(0) <= 255) && !decoded.includes('\uFFFD') ? decoded : original;
  return path.basename(name.replaceAll('\\', '/')).replace(/[\x00-\x1f]/g, '').slice(0, 120);
}
async function imageWrite(file: string, buffer: Buffer) {
  const temp = `${file}.${randomUUID()}.tmp`;
  try { await writeFile(temp, buffer, { mode: 0o600 }); await rename(temp, file); }
  finally { await rm(temp, { force: true }); }
}
export async function createApp(projectRoot: string, dataRoot: string) {
  const store = new Store(dataRoot); await store.init(); const controls=await station(dataRoot); await store.recoverPrints();
  const app = express(); app.disable('x-powered-by');
  const key = randomBytes(32).toString('hex');
  const clients = new Set<Response>();
  const broadcast = () => { for (const res of clients) res.write('event: update\ndata: {}\n\n'); };
  const queue = new PrintQueue(store, { mock: new MockPrinter(), windows: new WindowsPrinter(projectRoot) }, broadcast);
  async function importPhoto(id: string, name: string, bytes: Buffer, fingerprint?: string, staff?: string, captureOrientation?: Orientation,unit?:string) {
    const normalized = await normalizePhoto(bytes);
    const photo: Photo = {
      id: randomUUID(), name, fingerprint, staff, captureOrientation, unit,
      width: normalized.width, height: normalized.height, createdAt: new Date().toISOString()
    };
    const dir = store.eventDir(id);
    try {
      await imageWrite(path.join(dir, 'raw', `${photo.id}.jpg`), normalized.data);
      await imageWrite(path.join(dir, 'thumbs', `${photo.id}.jpg`), normalized.thumb);
      await store.update(id, event => { photo.ticket = Math.max(0, ...event.photos.map(p => p.ticket ?? 0)) + 1; event.photos.push(photo); });
    } catch (e) {
      await Promise.all(['raw', 'thumbs'].map(folder => rm(path.join(dir, folder, `${photo.id}.jpg`), { force: true }))); throw e;
    }
    broadcast();
    return photo;
  }
  const camera = new CameraFolder(store, importPhoto, broadcast);
  await camera.start();
  const phone = new PhoneService(store, projectRoot, (id,name,bytes,staff,o,unit) =>
    importPhoto(id,name,bytes,undefined,staff,o,unit));
  app.get('/ca.crt',(req,res) => {
    if (!phone.invite || !phone.caDer || req.socket.localAddress !== phone.invite.ip) {res.sendStatus(404);return;}
    res.set({'Cache-Control':'no-store','Content-Disposition':'attachment; filename="office-booth-ca.crt"'});
    res.type('application/x-x509-ca-cert').send(phone.caDer);
  });
  const photoLocks = new Set<string>();
  app.use((req, res, next) => {
    res.set({
      'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer',
      'Content-Security-Policy': "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' blob:; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'"
    });
    const address = req.socket.remoteAddress;
    if (!['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(address ?? '')) {
      res.status(403).send('V0.2 主控台只供這部電腦使用。'); return;
    }
    if (!/^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(req.headers.host ?? '')) {
      res.status(403).send('請用 127.0.0.1 開啟主控台。'); return;
    }
    if (!['GET', 'HEAD'].includes(req.method)) {
      const origin = req.get('origin');
      const sentKey = req.get('x-booth-key') ?? '';
      if ((origin && origin !== `http://${req.headers.host}`) || !/^[0-9a-f]{64}$/.test(sentKey) ||
          !timingSafeEqual(Buffer.from(sentKey), Buffer.from(key))) {
        res.status(403).json({ error: '操作驗證已過期，請重新整理。' }); return;
      }
    }
    next();
  });
  app.use(express.json({ limit: '16kb' }));
  let deleting=false, writes=0;
  app.delete('/api/events/:id',async(req,res)=>{
    const id=validId(req.params.id);
    if(deleting||writes||queue.busy||photoLocks.size)
      throw new AppError(409,'請等候儲存及列印完成後再刪除。');
    if(camera.target?.eventId===id||phone.invite?.eventId===id)
      throw new AppError(409,'請先停止此活動的相機收相及手機拍攝，再刪除活動。');
    deleting=true;
    try{
      const event=await store.read(id);
      if(event.id!==id || req.body?.confirmation!=='永久刪除' || req.body.name!==event.name ||
         req.body.photos!==event.photos.length || req.body.jobs!==event.jobs.length)
        throw new AppError(409,'請重新核對活動名稱、相片及列印紀錄數量。');
      if(event.jobs.some(j=>j.status==='queued'||j.status==='printing'))
        throw new AppError(409,'請先完成列印。');
      await controls.remove(event);
      res.json({ok:true});
    }finally{deleting=false;broadcast();}
  });
  app.use((req,res,next)=>{
    if(deleting)throw new AppError(409,'正在清理活動，請稍候。');
    if(!['GET','HEAD'].includes(req.method)){
      writes++;
      res.once('close',()=>{writes--;});
    }
    next();
  });
  app.put('/api/station', async (req,res) => {
    if(queue.busy) throw new AppError(409,'請等候列印完成再校正餘量。');
    await controls.save(req.body??{},await store.list(),await store.config());
    broadcast(); res.json({ok:true});
  });
  app.get('/api/state', async (_req, res) => {
    const events=await store.list(), config=await store.config();
    res.json({ ...controls.status(events,config), phone:phone.invite, interfaces:interfaces(), camera: camera.target, cameraMessage: camera.message, version: '0.2.0', key, config, events, queueHeld: queue.held, platform: process.platform });
  });
  app.post('/api/events/:id/phone',async (req,res) => {
    await phone.enable(validId(req.params.id),req.body?.ip,req.socket.localPort!,Number(process.env.PHOTOBOOTH_PHONE_PORT ?? 8443),req.body?.mode ?? 'live');
    broadcast();res.json({ok:true});
  });
  app.post('/api/phone/stop',(_req,res) => {phone.stop();broadcast();res.json({ok:true});});
  app.get('/api/phone/qr/:kind',async (req,res) => res.type('png').send(await phone.qr(req.params.kind)));
  app.get('/api/updates', (req, res) => {
    res.set({ 'Content-Type': 'text/event-stream', Connection: 'keep-alive' });
    res.flushHeaders(); clients.add(res); res.write(': connected\n\n');
    const timer = setInterval(() => res.write(': keepalive\n\n'), 20_000);
    req.on('close', () => { clearInterval(timer); clients.delete(res); });
  });
  app.get('/api/printers', async (_req, res) => res.json({ printers: await listPrinters(projectRoot) }));
  app.put('/api/config', async (req, res) => {
    if (queue.busy||photoLocks.size) throw new AppError(409, '請等候現有列印工作完成，再更改印表機。');
    const { printerMode, printerName } = req.body ?? {};
    if (!['mock', 'windows'].includes(printerMode) || typeof printerName !== 'string' || printerName.length > 200 || /[\r\n\0]/.test(printerName))
      throw new AppError(400, '印表機設定無效。');
    if (printerMode === 'windows') {
      if (process.platform !== 'win32') throw new AppError(400, '這個環境不是 Windows，請用 Mock Printer。');
      if (!(await listPrinters(projectRoot)).includes(printerName)) throw new AppError(400, '找不到指定印表機，請重新偵測。');
    }
    await store.setConfig({ printerMode, printerName }); broadcast(); res.json({ ok: true });
  });
  app.post('/api/events/:id/pool/refresh', async (req, res) => {
    res.json(await camera.refreshPool(validId(req.params.id)));
  });
  app.put('/api/events/:id/camera', async (req, res) => {
    const id = validId(req.params.id); await store.read(id);
    if (typeof req.body?.folder !== 'string') throw new AppError(400, '請輸入收相路徑。');
    await camera.configure(id, req.body.folder.trim());
    res.json({ ok: true });
  });
  app.put('/api/events/:id/photos/:photoId/unit', async (req, res) => {
    if(photoLocks.has(req.params.id+'/'+req.params.photoId))throw new AppError(409,'相片正在處理中。');
    const unit = req.body?.unit;
    if (typeof unit !== 'string' || unit.length > 60) throw new AppError(400, '單位名稱最多 60 字。');
    await store.update(validId(req.params.id), event => {
      const photo = event.photos.find(p => p.id === req.params.photoId);
      if (!photo) throw new AppError(404, '找不到相片。');
      photo.unit = unit.trim();
    });
    broadcast(); res.json({ ok: true });
  });
  app.post('/api/queue/resume', (req, res) => {
    if (req.body?.confirmation !== '已檢查出紙') throw new AppError(400, '請先檢查實際出紙及清空 Windows 列印佇列。');
    queue.resume(); res.json({ ok: true });
  });
  app.post('/api/events', upload.fields([{ name: 'landscape', maxCount: 1 }, { name: 'portrait', maxCount: 1 }]), async (req, res) => {
    const name = typeof req.body.name === 'string' ? req.body.name.trim() : '';
    if (!name || name.length > 80) throw new AppError(400, '請輸入 1 至 80 字的活動名稱。');
    const files = req.files as Record<string, Express.Multer.File[]>;
    const land = files?.landscape?.[0]; const port = files?.portrait?.[0];
    if (!!land !== !!port) throw new AppError(400, '請同時加入一款橫向及一款直向相框，或兩款均留空使用無框。');
    const frames: Record<string, Buffer> = {};
    if (land && port) {
      frames.landscape = await validateFrame(land.buffer, 1800, 1200);
      frames.portrait = await validateFrame(port.buffer, 1200, 1800);
    }
    const event = await store.create(name, frames, ['landscape', 'portrait'].map(o => singleLayout(o as Orientation, !!frames[o])));
    broadcast(); res.status(201).json(event);
  });
  app.post('/api/events/:id/photos', upload.single('photo'), async (req, res) => {
    const id = validId(req.params.id!); await store.read(id);
    if (!req.file) throw new AppError(400, '請先選擇相片。');
    const photo = await importPhoto(id, displayFilename(req.file.originalname), req.file.buffer);
    res.status(201).json(photo);
  });
  app.get('/api/events/:id/assets/:kind/:asset', async (req, res) => {
    const id = validId(req.params.id!); const event = await store.read(id);
    const { kind, asset } = req.params; let file: string;
    if (kind === 'frames' && ['landscape', 'portrait'].includes(asset!) && event.frames[asset as Orientation])
      file = path.join(store.eventDir(id), 'frames', `frame-${asset}.png`);
    else if (['raw', 'thumbs', 'framed'].includes(kind!) && event.photos.some(p => p.id === asset))
      file = path.join(store.eventDir(id), kind!, `${validId(asset!)}.jpg`);
    else throw new AppError(404, '找不到這張圖片。');
    res.type(kind === 'frames' ? 'png' : 'jpg');
    try { res.send(await readFile(file)); }
    catch (e) { if ((e as NodeJS.ErrnoException).code === 'ENOENT') throw new AppError(404, '這張相片尚未合成。'); throw e; }
  });
  async function render(id: string, photoId: string, body: Record<string, unknown>, save=true) {
    const selectedOrientation = orientation(body.orientation); const crop = validateCrop(body.crop);
    if (typeof body.frame !== 'boolean') throw new AppError(400, '請選擇是否配框。');
    const event = await store.read(id); const photo = event.photos.find(p => p.id === photoId);
    if (!photo) throw new AppError(404, '找不到這張相片。');
    if (body.frame && !event.frames[selectedOrientation]) throw new AppError(400, '活動尚未設定這個方向的相框。');
    const dir = store.eventDir(id);
    const layouts: Layout[] = JSON.parse(await readFile(path.join(dir, 'frames', 'layout.json'), 'utf8'));
    const sheet = sheetLayout(body.sheet,selectedOrientation);
    if(body.sheet!==undefined && (!sheet || body.frame))throw new AppError(400,'多格版型或方向無效，請使用無框模式。');
    const layout = sheet ?? layouts.find(l => l.orientation === selectedOrientation);
    if (!layout) throw new AppError(400, '活動缺少這個方向的版型。');
    validateLayout(layout);
    const frame = body.frame && layout.framePng ? await readFile(path.join(dir, 'frames', layout.framePng)) : undefined;
    const source={input:await readFile(path.join(dir,'raw',`${photoId}.jpg`)),crop};
    const image=await compose(layout,new Map(layout.slots.map(slot=>[slot.index,source])),frame);
    const revision = randomUUID();
    if(!save)return {image,selectedOrientation,revision,sheetName:sheet?.name};
    await imageWrite(path.join(dir, 'framed', `${photoId}.jpg`), image);
    await store.update(id, e => { e.photos.find(p => p.id === photoId)!.composition = { orientation: selectedOrientation, frame: body.frame as boolean, sheet:sheet?.id, crop, revision }; });
    return { image, selectedOrientation, revision, sheetName:sheet?.name };
  }
  app.post('/api/events/:id/photos/:photoId/:action', async (req, res) => {
    const id = validId(req.params.id!); const photoId = validId(req.params.photoId!); const action = req.params.action;
    if (!['compose', 'print'].includes(action!)) throw new AppError(404, '找不到這項操作。');
    const lock = `${id}/${photoId}`;
    if (photoLocks.has(lock)) throw new AppError(409, '相片正在處理中，請稍候。');
    if (action === 'print' && queue.held) throw new AppError(409, '列印已暫停，請先檢查印表機。');
    photoLocks.add(lock);
    try {
      if(action==='print') {
        const mode=(await store.config()).printerMode;
        const last=(await store.read(id)).jobs.slice().reverse().find(j=>j.photoId===photoId && j.mode===mode);
        if(last && (['queued','printing'].includes(last.status)||req.body?.confirmJob!==last.id))
          throw new AppError(409,'相片已有列印紀錄，請重新確認後再補印。');
      }
      const { image, selectedOrientation, revision, sheetName } = await render(id, photoId, req.body ?? {});
      if (action === 'print') {
        const job = await queue.enqueue(id, photoId, 'photo', selectedOrientation, image, await store.config(), sheetName);
        res.status(201).json({ job, revision });
      } else res.json({ revision });
      broadcast();
    } finally { photoLocks.delete(lock); }
  });
  phone.order=async(id,photoId,route,body,active)=>{
    const lock=id+'/'+photoId;
    if(deleting||photoLocks.has(lock))throw new AppError(409,'正在處理相片，請稍候。');
    photoLocks.add(lock);
    try{
      const event=await store.read(id);
      const photo=event.photos.find(p=>p.id===photoId);
      if(!photo)throw new AppError(404,'找不到相片。');
      const config=await store.config();
      const jobs=event.jobs.filter(j=>j.photoId===photoId);
      if(route==='/progress')return {statuses:jobs.map(j=>j.confirmedAt?'confirmed':j.status),mode:jobs[0]?.mode};
      if(jobs.length)throw new AppError(409,'已有送印紀錄，請在 Notebook 核對或補印。');
      if(!active())throw new AppError(409,'拍攝工作階段已結束。');
      if(route==='/review'){
        const unit=body.unit;
        if(typeof unit!=='string'||unit.length>60)throw new AppError(400,'單位最多 60 字。');
        const o=orientation(body.orientation);
        const sheet=body.sheet||undefined;
        const result=await render(id,photoId,{orientation:o,sheet,frame:!sheet&&event.frames[o],crop:body.crop});
        await store.update(id,e=>{e.photos.find(p=>p.id===photoId)!.unit=unit.trim();});
        broadcast();
        return {image:result.image,revision:result.revision,mode:config.printerMode};
      }
      const c=photo.composition;
      const copies=body.copies;
      if(!c||c.revision!==body.revision||config.printerMode!==body.mode||photo.unit!==body.unit)
        throw new AppError(409,'設定已變更，請重新核對成品及單位。');
      if(typeof copies!=='number'||!Number.isInteger(copies)||copies<1||copies>5)
        throw new AppError(400,'請選擇 1 至 5 張相紙。');
      const image=await readFile(path.join(store.eventDir(id),'framed',photoId+'.jpg'));
      if(!active())throw new AppError(409,'拍攝工作階段已結束。');
      let added=0;
      try{
        for(;added<copies;added++)await queue.enqueue(id,photoId,'photo',c.orientation,image,config,sheetLayout(c.sheet,c.orientation)?.name);
      }catch(e){
        if(added)throw new AppError(409,'只加入了 '+added+' 張，請在 Notebook 檢查。');
        throw e;
      }
      return {mode:config.printerMode};
    }finally{photoLocks.delete(lock);}
  };
  app.post('/api/events/:id/jobs/:job/reprint',async(req,res)=>{
    const id=validId(req.params.id);
    const original=(await store.read(id)).jobs.find(j=>j.id===req.params.job);
    if(!original?.photoId||!original.composition)throw new AppError(409,'請從收相池揀相重新列印。');
    const lock=id+'/'+original.photoId;
    if(photoLocks.has(lock))throw new AppError(409,'相片正在處理中。');
    photoLocks.add(lock);
    try{
      const config=await store.config();
      if(config.printerMode!==req.body?.mode || (await store.read(id)).jobs.some(j=>j.photoId===original.photoId&&['queued','printing'].includes(j.status)))
        throw new AppError(409,'請核對印表機模式及等候列印完成。');
      const result=await render(id,original.photoId,original.composition,false);
      await queue.enqueue(id,original.photoId,'photo',original.orientation,result.image,config,original.sheetName,original);
      res.json({ok:true});
    }finally{photoLocks.delete(lock);}
  });
  app.post('/api/events/:id/jobs/:job/confirm',async(req,res)=>{
    await store.update(validId(req.params.id),event=>{
      const job=event.jobs.find(j=>j.id===req.params.job);
      if(!job||job.mode!=='windows'||job.status!=='submitted')throw new AppError(409,'未送印。');
      job.confirmedAt=new Date().toISOString();
    });
    broadcast();res.json({ok:true});
  });
  app.get('/api/calibration/:orientation', async (req, res) => res.type('jpg').send(await calibration(orientation(req.params.orientation))));
  app.post('/api/events/:id/calibration', async (req, res) => {
    const id = validId(req.params.id!); await store.read(id);
    const o = orientation(req.body?.orientation);
    const job = await queue.enqueue(id, null, 'calibration', o, await calibration(o), await store.config());
    res.status(201).json({ job });
  });
  app.use(express.static(path.join(projectRoot, 'dist', 'public'), { etag: false, maxAge: 0 }));
  app.use((_req, _res, next) => next(new AppError(404, '找不到這個頁面。')));
  app.use((error: unknown, _req: Request, res: Response, _next: NextFunction) => {
    if (error instanceof multer.MulterError) { res.status(400).json({ error: error.code === 'LIMIT_FILE_SIZE' ? '檔案太大，上限為 25 MB。' : '上傳資料無效，請檢查檔案數量及格式。' }); return; }
    if (error instanceof AppError) { res.status(error.status).json({ error: error.message }); return; }
    if (error instanceof SyntaxError) { res.status(400).json({ error: '資料格式無效。' }); return; }
    console.error(error); res.status(500).json({ error: '處理未完成，請檢查磁碟空間或重新啟動。' });
  });
  return { app, store, queue, closeUpdates: () => { phone.stop(); camera.stop(); for (const c of clients) c.end(); clients.clear(); } };
}
