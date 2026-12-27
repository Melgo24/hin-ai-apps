import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm, readFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import https from 'node:https';
import { X509Certificate } from 'node:crypto';
import { PhoneService } from '../src/mobile/phone.js';
import { Store } from '../src/storage/store.js';
import { normalizePhoto } from '../src/imaging/engine.js';

test('trusted phone channel checks PIN, origin and session; converts HEIC locally; revokes old login', async t => {
  const data = await mkdtemp(path.join(os.tmpdir(),'phone-'));
  const store = new Store(data);await store.init();
  const event = await store.create('同事活動',{},[]);
  let count=0;
  const phone=new PhoneService(store,process.cwd(),async(id,name,bytes,staff)=>{
    assert.equal(id,event.id);assert.equal(staff,'同事甲');
    const normalized=await normalizePhoto(bytes);
    assert.deepEqual([normalized.width,normalized.height],[96,64]);
    return {id:'photo',name,width:96,height:64,createdAt:'',ticket:++count};
  },()=>[{name:'Test',ip:'127.0.0.1'}]);
  t.after(async()=>{phone.stop();await rm(data,{recursive:true,force:true});});
  await phone.enable(event.id,'127.0.0.1',8080,0);
  const ca = new X509Certificate(phone.caDer!);
  assert.equal(ca.ca,true);assert.equal(ca.fingerprint256,phone.invite!.fingerprint);
  async function request(route:string,body?:Buffer,headers:Record<string,string>={}) {
    const url = new URL(route,phone.invite!.url);
    return new Promise<{status:number; data:string; cookie?:string}>((resolve,reject)=>{
      const r=https.request(url,{ca:ca.toString(),method:body?'POST':'GET',headers:{
        origin:url.origin,'x-booth-phone':'1','content-type':'application/json',...headers}},
        res=>{let text='';res.on('data',b=>text+=b);res.on('end',()=>resolve({status:res.statusCode!,data:text,cookie:res.headers['set-cookie']?.[0]?.split(';')[0]}));});
      r.on('error',reject);r.end(body);
    });
  }
  const login=(pin:string)=>Buffer.from(JSON.stringify({pin,nickname:'同事甲'}));
  const bad=phone.invite!.pin==='0000'?'0001':'0000';
  assert.equal((await request('/shoot')).status,200);
  assert.equal((await request('/api/state')).status,401);
  assert.equal((await request('/photo',Buffer.from('x'))).status,401);
  assert.equal((await request('/login',login(phone.invite!.pin),{origin:'https://another.invalid'})).status,403);
  assert.equal((await request('/login',login(bad))).status,401);
  const session=await request('/login',login(phone.invite!.pin));
  assert.equal(session.status,200);
  assert.equal((await request('/api/state',undefined,{cookie:session.cookie!})).status,404);
  const heic=await readFile('tests/assets/phone-sample.heic');
  const uploaded=await request('/photo',heic,{cookie:session.cookie!,'content-type':'application/octet-stream'});
  assert.equal(uploaded.status,201,uploaded.data);assert.equal(JSON.parse(uploaded.data).ticket,1);
  for(let i=0;i<5;i++) assert.equal((await request('/login',login(bad))).status,401);
  assert.equal((await request('/login',login(phone.invite!.pin))).status,429);
  phone.stop();await phone.enable(event.id,'127.0.0.1',8080,0);
  assert.equal(phone.invite!.fingerprint,ca.fingerprint256);
  assert.equal((await request('/photo',heic,{cookie:session.cookie!})).status,401);
});
