import { readFile, rename, rm, lstat } from 'node:fs/promises';
import path from 'node:path';
import { atomicJson, AppError, validId } from '../storage/store.js';
import type { BoothEvent, Config } from '../storage/types.js';

export type Supply = {paper?:number; ribbon?:number};
export function remaining(events:BoothEvent[], config:Config, baseline:Supply) {
  const result:Supply = {};
  if(config.printerMode !== 'windows') return result;
  let used = 0;
  for(const event of events) for(const job of event.jobs)
    if(job.mode==='windows' && job.printer===config.printerName && job.status==='submitted') used++;
  for(const key of ['paper','ribbon'] as const) {
    const count = baseline[key];
    if(count !== undefined) result[key] = Math.max(0,count-used);
  }
  return result;
}

type Settings = {stock:Record<string,Supply>; pending?:string};
export async function station(root:string) {
  const file = path.join(root,'station.json');
  let settings:Settings = {stock:{}};
  try { settings = JSON.parse(await readFile(file,'utf8')); }
  catch(e) { if((e as NodeJS.ErrnoException).code!=='ENOENT') throw e; }
  // Journal the stock adjustment before moving the event out of the active list.
  // A restart can finish removal without counting the same prints twice.
  async function finishDeletion(){
    if(!settings.pending)return;
    const dir=path.join(root,'events',validId(settings.pending));
    const trash=dir+'.deleting';
    try { await rename(dir,trash); }
    catch(e){ if((e as NodeJS.ErrnoException).code!=='ENOENT')throw e; }
    await rm(trash,{recursive:true,force:true,maxRetries:3,retryDelay:150});
    const clean={stock:settings.stock};
    await atomicJson(file,clean);
    settings=clean;
  }
  await finishDeletion();
  if('password' in settings){
    settings={stock:settings.stock};
    await atomicJson(file,settings);
  }
  let saving=false;
  return {
    async remove(event:BoothEvent){
      if(saving || settings.pending)throw new AppError(409,'請先完成清理或重新啟動。');
      const id=validId(event.id);
      const dir=path.join(root,'events',id);
      if(!(await lstat(dir)).isDirectory())throw new AppError(400,'活動資料夾無效。');
      const stock=structuredClone(settings.stock);
      for(const job of event.jobs){
        if(job.mode!=='windows'||job.status!=='submitted')continue;
        const baseline=stock['@'+job.printer];
        if(!baseline)continue;
        for(const key of ['paper','ribbon'] as const)
          if(baseline[key]!==undefined)baseline[key]=Math.max(0,baseline[key]-1);
      }
      await atomicJson(file,{stock,pending:id});
      settings={stock,pending:id};
      try { await finishDeletion(); }
      catch { throw new AppError(500,'清理未完成。請關閉佔用檔案的程式，再重啟工作站繼續清理。'); }
    },
    status(events:BoothEvent[], config:Config) {
      return {supplies:remaining(events,config,settings.stock['@'+config.printerName]??{})};
    },
    async save(body:Record<string,unknown>, events:BoothEvent[], config:Config) {
      if(saving || settings.pending) throw new AppError(409,'正在儲存，請再試。');
      const next = structuredClone(settings);
        const {key,count,printer}=body;
        if(config.printerMode!=='windows'||printer!==config.printerName) throw new AppError(409,'請先儲存實機設定。');
        if((key!=='paper'&&key!=='ribbon')||typeof count!=='number'||!Number.isInteger(count)||count<0||count>9999)
          throw new AppError(400,'請輸入 0 至 9999 的整數。');
        // Store the cumulative print number at which this supply runs out.
        const used=events.reduce((n,e)=>n+e.jobs.filter(j=>j.mode==='windows'&&j.printer===printer&&j.status==='submitted').length,0);
        (next.stock['@'+printer]??={})[key]=count+used;
      saving=true;
      try { await atomicJson(file,next); settings=next; } finally { saving=false; }
    }
  };
}
