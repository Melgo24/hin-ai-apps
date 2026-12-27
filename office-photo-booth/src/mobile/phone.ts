import express, { type Request, type Response, type NextFunction } from 'express';
import { networkInterfaces } from 'node:os';
import { randomBytes, randomInt } from 'node:crypto';
import { createServer as createHttpsServer, type Server as HttpsServer } from 'node:https';
import { createServer as createHttpServer, type Server as HttpServer } from 'node:http';
import { Worker } from 'node:worker_threads';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import QRCode from 'qrcode';
import sharp from 'sharp';
import { credentials } from './certificates.js';
import { AppError, Store } from '../storage/store.js';
import type { Photo, Orientation } from '../storage/types.js';

export function interfaces() {
  return Object.entries(networkInterfaces()).flatMap(([name, addresses]) =>
    (addresses ?? []).filter(a => a.family === 'IPv4' && !a.internal).map(a => ({name, ip:a.address})));
}
interface Staff { current?:string; nickname: string; expires: number }
type ImportPhone = (eventId:string,name:string,bytes:Buffer,nickname:string,orientation?:Orientation,unit?:string) => Promise<Photo>;
type PhoneMode = 'simple' | 'live';
type Invite = { mode:PhoneMode; eventId:string; ip:string; pin:string; url:string; caUrl:string; fingerprint:string };
export class PhoneService {
  order?:(id:string,photoId:string,route:string,body:Record<string,unknown>,active:()=>boolean)=>Promise<{image?:Buffer;revision?:string;mode?:string;statuses?:string[]}>;
  invite: Invite | null = null;
  caDer?: Buffer;
  private server?: HttpsServer | HttpServer;
  private changing = false;
  constructor(private store:Store, private project:string, private ingest:ImportPhone, private adapters = interfaces) {}

  async enable(eventId:string, ip:string, httpPort:number, phonePort = 8443, mode:PhoneMode = 'live') {
    if (mode !== 'simple' && mode !== 'live') throw new AppError(400,'請選擇拍攝模式。');
    if (this.changing) throw new AppError(409,'手機拍攝設定中，請稍候。');
    if (!this.adapters().some(n => n.ip === ip)) throw new AppError(400,'請選擇已連線的拍攝網卡。');
    if (this.invite) {
      if (this.invite.eventId === eventId && this.invite.ip === ip && this.invite.mode === mode) return;
      throw new AppError(409,'請先停止目前的手機拍攝，再切換活動或網卡。');
    }
    this.changing = true;
    try {
      const event = await this.store.read(eventId);
      const tls = mode === 'live' ? await credentials(this.store.root, ['127.0.0.1', ...new Set(this.adapters().map(n => n.ip))]) : undefined;
      const pin = randomInt(10000).toString().padStart(4,'0');
      const app = express();
      app.disable('x-powered-by');
      const protocol = tls ? 'https://' : 'http://';
      const server = tls ? createHttpsServer({ key:tls.key, cert:tls.cert, minVersion:'TLSv1.2' }, app) : createHttpServer(app);
      const sessions = new Map<string,Staff>();
      const failures = new Map<string,{count:number; until:number}>();
      let uploads = 0;
      const origin = () => this.invite?.url.split('/shoot')[0];
      app.use((req,res,next) => {
        res.set({'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer',
          'Content-Security-Policy':"default-src 'self'; object-src 'none'; frame-ancestors 'none'; base-uri 'none'; img-src 'self' blob:; media-src 'self' blob:"});
        if (this.server !== server || protocol + req.headers.host !== origin()) {res.sendStatus(403);return;}
        if (req.method === 'POST' && (req.get('origin') !== origin() || req.get('x-booth-phone') !== '1')) {res.sendStatus(403);return;}
        next();
      });
      const assets = path.join(this.project,'dist','mobile');
      for (const [url,file] of Object.entries({'/shoot':mode === 'simple' ? 'simple.html':'shoot.html','/shoot.js':mode === 'simple' ? 'simple.js':'shoot.js','/shoot.css':'shoot.css','/review.js':'review.js','/public/sheets.js':'../public/sheets.js'}))
        app.get(url, (_req,res) => res.sendFile(path.join(assets,file)));
      app.post('/login',express.json({limit:'2kb'}),(req,res) => {
        const now = Date.now();
        for (const [k,v] of failures) if (v.until <= now) failures.delete(k);
        for (const [k,v] of sessions) if (v.expires <= now) sessions.delete(k);
        const addr = req.socket.remoteAddress ?? '';
        const tries = failures.get(addr) ?? {count:0,until:now+300_000};
        if (tries.count >= 5) throw new AppError(429,'試得太多次，請五分鐘後再試。');
        if (req.body?.pin !== pin) {
          tries.count++; failures.set(addr,tries);
          throw new AppError(401,'活動 PIN 不正確。');
        }
        const nickname = mode === 'simple' ? '同事手機' : req.body?.nickname;
        if (typeof nickname !== 'string' || !nickname.trim() || nickname.length > 30)
          throw new AppError(400,'請輸入 1 至 30 字暱稱。');
        const token = randomBytes(32).toString('hex');
        sessions.set(token,{nickname:nickname.trim(),expires:now+12*3600_000});
        failures.delete(addr);
        if (mode === 'live') res.cookie('__Host-booth',token,{secure:true,httpOnly:true,sameSite:'strict',path:'/'});
        res.json({name:event.name,frames:event.frames,...(mode === 'simple' ? {token} : {})});
      });
      app.use((req,res,next) => {
        const token = mode === 'simple' ? req.get('authorization')?.match(/^Bearer ([a-f0-9]{64})$/)?.[1] : req.headers.cookie?.match(/(?:^|;\s*)__Host-booth=([a-f0-9]{64})(?:;|$)/)?.[1];
        const staff = sessions.get(token ?? '');
        if (!staff || staff.expires <= Date.now()) throw new AppError(401,'請重新輸入活動 PIN。');
        res.locals.staff = staff;
        next();
      });
      app.get('/frame/:o', async (req,res) => {
        const o = req.params.o;
        if ((o !== 'portrait' && o !== 'landscape') || !event.frames[o]) throw new AppError(404,'沒有此相框。');
        res.type('png').send(await readFile(path.join(this.store.eventDir(eventId),'frames','frame-'+o+'.png')));
      });
      app.post(['/review','/print','/progress'],express.json({limit:'4kb'}),async(req,res)=>{
        const staff:Staff=res.locals.staff;
        if(!staff.current || req.body?.id!==staff.current || !this.order)
          throw new AppError(403,'只可處理本機剛傳送的相片。');
        const result=await this.order(eventId,staff.current,req.path,req.body,()=>this.server===server && staff.current===req.body.id);
        if(result.image){
          res.set('x-revision',result.revision!).set('x-mode',result.mode!).type('jpg').send(result.image);
        }else res.json(result);
      });
      app.post('/photo', (req,res,next) => {
        if (uploads >= 2) throw new AppError(429,'正在收相，請稍後再傳。');
        uploads++;
        res.once('close', () => {uploads--;});
        next();
      }, express.raw({type:'application/octet-stream',limit:'25mb'}), async (req,res) => {
        if (!Buffer.isBuffer(req.body) || !req.body.length) throw new AppError(400,'請選擇相片。');
        let bytes:Buffer = req.body;
        if (bytes.toString('ascii',4,8) === 'ftyp') {
          try {
            const m = await sharp(bytes,{limitInputPixels:50_000_000}).metadata();
            if (!m.width || !m.height || m.width*m.height > 50_000_000) throw new Error();
            bytes = await decodeHeic(this.project, bytes);
          } catch { throw new AppError(400,'未能讀取 HEIC。請用原裝相機的「最相容」格式再拍，或選 JPG。'); }
        }
        const o = req.get('x-photo-orientation');
        if (this.server !== server) throw new AppError(409,'這場手機拍攝已結束。');
        let unit='';
        try{unit=decodeURIComponent(req.get('x-unit')??'').trim();}catch{throw new AppError(400,'單位格式無效。');}
        if(unit.length>60)throw new AppError(400,'單位最多 60 字。');
        const photo = await this.ingest(eventId,'手機相片.jpg',bytes,res.locals.staff.nickname,
          o === 'portrait' || o === 'landscape' ? o : undefined,unit);
        res.locals.staff.current=photo.id;
        res.status(201).json({ticket:photo.ticket,id:photo.id,unit,orientation:photo.captureOrientation??(photo.width>=photo.height?'landscape':'portrait')});
      });
      app.use((_req,res) => res.sendStatus(404));
      app.use((e:Error & {status?:number},_req:Request,res:Response,_next:NextFunction) => {
        res.status(e.status ?? 500).json({error:e instanceof AppError ? e.message : e.status === 413 ? '相片上限為 25 MB。' : '未能完成操作，請再試。'});
      });
      await new Promise<void>((resolve,reject) => {
        server.once('error',reject);
        server.listen(phonePort,ip,() => { server.removeListener('error',reject); resolve(); });
      }).catch(() => { throw new AppError(409,'未能開啟手機拍攝連線，請檢查網卡及 8443 通訊埠。'); });
      this.server = server;
      const address = server.address();
      const port = typeof address === 'object' && address ? address.port : phonePort;
      this.invite = {mode,eventId,ip,pin,url:protocol+ip+':'+port+'/shoot',caUrl:tls ? 'http://'+ip+':'+httpPort+'/ca.crt' : '',fingerprint:tls?.fingerprint ?? ''};
      this.caDer = tls?.caDer;
    } finally { this.changing = false; }
  }
  stop() {
    if (this.changing) throw new AppError(409,'手機拍攝設定中，請稍候。');
    this.invite = null;
    this.caDer = undefined;
    this.server?.close();
    this.server?.closeAllConnections();
    this.server = undefined;
  }
  async qr(kind:string) {
    if (!this.invite || (!['ca','shoot'].includes(kind) || (kind === 'ca' && !this.caDer))) throw new AppError(404,'請先啟用手機拍攝。');
    return QRCode.toBuffer(kind === 'ca' ? this.invite.caUrl : this.invite.url,{width:256,margin:4});
  }
}
async function decodeHeic(project:string, bytes:Buffer):Promise<Buffer> {
  const worker = new Worker(path.join(project,'dist/mobile/heic-worker.cjs'),{workerData:bytes,resourceLimits:{maxOldGenerationSizeMb:384}});
  try {
    return await new Promise<Buffer>((resolve,reject) => {
      const timer = setTimeout(() => reject(new Error('timeout')),30_000);
      worker.once('message',value => {clearTimeout(timer);resolve(Buffer.from(value));});
      worker.once('error',e => {clearTimeout(timer);reject(e);});
      worker.once('exit',() => {clearTimeout(timer);reject(new Error('decoder stopped'));});
    });
  } finally { await worker.terminate(); }
}
