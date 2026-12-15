import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,rm,writeFile,readFile,mkdir} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {station} from '../src/server/station.js';
test('stock across events, corrections, restart, legacy password removal and deletion', async t=>{
 const root=await mkdtemp(path.join(tmpdir(),'booth-stock-'));
 t.after(()=>rm(root,{recursive:true,force:true}));
 const app=await station(root);
 const config={printerMode:'windows' as const,printerName:'Canon'};
 const job={mode:'windows',printer:'Canon',status:'submitted'};
 const events:any=[{jobs:[job]}];
 for(const key of ['paper','ribbon'])await app.save({key,count:18,printer:'Canon'},events,config);
 events.push({jobs:[job,{...job,kind:'calibration'},{...job,mode:'mock'},{...job,status:'failed'},{...job,printer:'other'}]});
 assert.deepEqual(app.status(events,config).supplies,{paper:16,ribbon:16});
 await app.save({key:'ribbon',count:36,printer:'Canon'},events,config);
 const file=path.join(root,'station.json');
 await writeFile(file,JSON.stringify({...JSON.parse(await readFile(file,'utf8')),password:'legacy'}));
 const restarted=await station(root);
 assert.deepEqual(restarted.status(events,config).supplies,{paper:16,ribbon:36});
 assert.ok(!('password' in JSON.parse(await readFile(file,'utf8'))));
 const id='11111111-1111-4111-8111-111111111111';
 await mkdir(path.join(root,'events',id),{recursive:true});
 await restarted.remove({...events.pop(),id});
 assert.deepEqual((await station(root)).status(events,config).supplies,{paper:16,ribbon:36});
});

import {sheets,sheetLayout} from '../src/public/sheets.js';
import {validateLayout} from '../src/imaging/layout.js';
test('all sheets fit 4R with 300 DPI ID dimensions',()=>{
 for(const p of sheets){
   for(const orientation of ['portrait','landscape'] as const){
     const sheet=sheetLayout(p.id,orientation);
     if(p.mm&&orientation==='landscape'){assert.equal(sheet,undefined);continue;}
     assert.equal(validateLayout(sheet!).slots.length,p.rows*p.cols);
     if(p.mm){
       const slot=sheet!.slots[0]!;
       assert.equal(slot.width,Math.round(p.mm[0]!*300/25.4));
       assert.equal(slot.height,Math.round(p.mm[1]!*300/25.4));
     }
   }
 }
});
