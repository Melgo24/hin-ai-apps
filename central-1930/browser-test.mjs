// 可用 BROWSER=msedge 切換瀏覽器，預設使用已安裝的 Chrome。
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {chromium} from 'playwright-core';
const prefix='/hin-ai-apps/central-1930/';
const server=createServer(async(req,res)=>{
  try{
    const p=new URL(req.url,'http://localhost').pathname;
    if(!p.startsWith(prefix))throw Error('prefix');
    const file=p.slice(prefix.length)||'index.html';
    if(!/^(index\.html|neon\.html|dist\/[\w.-]+)$/.test(file))throw Error('file');
    const type={js:'text/javascript',html:'text/html',webp:'image/webp',png:'image/png'}[file.split('.').pop()];
    const buf=await readFile(new URL('./'+file,import.meta.url));
    res.writeHead(200,{'Content-Type':type});res.end(buf);
  }catch{res.writeHead(404);res.end()}
});
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
const url='http://127.0.0.1:'+server.address().port+prefix;
let browser;
try{
  browser=await chromium.launch({channel:process.env.BROWSER||'chrome',headless:true});
  const errors=[];
  const p=await browser.newPage({viewport:{width:1920,height:1080},deviceScaleFactor:1});
  function watch(page){
    page.on('pageerror',e=>errors.push(String(e)));
    page.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
    page.on('console',e=>{if(e.type()==='error'||/INVALID_OPERATION|GL_INVALID|WebGL: INVALID/.test(e.text()))errors.push(e.text().slice(0,360))});
  }
  watch(p);
  const open=async(page,suffix='')=>{
    await page.goto(url+suffix);
    await page.locator('#loading').waitFor({state:'hidden'});
    assert(!await page.locator('#offline').isVisible(),'GPU unavailable');
  };
  await open(p);
  console.log(browser.version(),await p.evaluate(()=>{
    const gl=document.querySelector('#view').getContext('webgl2'),ext=gl.getExtension('WEBGL_debug_renderer_info');
    return ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):'WebGL2';
  }));
  assert.equal(await p.locator('#scenes button').count(),13);
  assert.equal(await p.locator('.landmark').count(),10);
  await p.keyboard.press('v');
  await p.locator('.landmark:visible').first().click();
  assert.equal(await p.locator('#walk').getAttribute('aria-pressed'),'true');
  await p.keyboard.press('c');await p.keyboard.press('j');await p.keyboard.press('p');
  assert(!await p.locator('#people').isChecked());
  assert.equal(await p.locator('#film').getAttribute('aria-pressed'),'true');
  await p.keyboard.press('b');
  await p.locator('#archive img').evaluate(img=>img.decode());
  await p.keyboard.press('ArrowLeft');
  assert.equal(await p.locator('#split').inputValue(),'49');
  await p.keyboard.press('Escape');
  assert(!await p.locator('footer').isVisible());
  await p.keyboard.press('p');await p.keyboard.press('j');await p.keyboard.press('c');
  await p.keyboard.press('r');
  await p.mouse.move(541,305);await p.mouse.down();await p.mouse.move(620,391,{steps:4});await p.mouse.up();
  await p.keyboard.press('r');
  for(const key of process.env.QUICK?[]:['low','medium','high']){
    await p.locator('#help').click();
    await p.locator('#quality').selectOption(key);
    await p.locator('#go').click();
    assert.equal(await p.locator('#view').getAttribute('data-quality'),key);
    await p.keyboard.press('r');
    await p.waitForTimeout(420);
    // 連續向前行四秒，取 rAF 間隔，記錄自適應後的實際繪圖緩衝尺寸。
    await p.keyboard.down('w');
    console.log(key,await p.evaluate(()=>new Promise(done=>{
      let start,last;
      const deltas=[],sizes=new Set(),canvas=document.querySelector('#view');
      function frame(now){
        if(!start)start=now;
        if(last)deltas.push(now-last);
        sizes.add(canvas.width+'×'+canvas.height);
        last=now;
        if(now-start<4000)return requestAnimationFrame(frame);
        deltas.sort((a,b)=>a-b);
        done({fps:+(deltas.length*1000/(now-start)).toFixed(1),
          p95ms:+deltas[Math.floor(deltas.length*.95)].toFixed(1),sizes:[...sizes]});
      }
      requestAnimationFrame(frame);
    })));
    await p.keyboard.up('w');
  }
  assert.equal(await p.evaluate(()=>document.querySelector('#view').getContext('webgl2').getError()),0);
  await p.evaluate(()=>{
    const canvas=document.querySelector('#view');
    window.testLoss=canvas.getContext('webgl2').getExtension('WEBGL_lose_context');
    window.testLoss.loseContext();
  });
  await p.locator('#loading').waitFor({state:'visible'});
  await p.waitForTimeout(240);
  await p.evaluate(()=>window.testLoss.restoreContext());
  await p.waitForFunction(()=>document.getElementById('view').dataset.quality==='low'&&document.getElementById('loading').hidden);
  assert(!await p.locator('#offline').isVisible());
  await p.keyboard.press('t');
  assert.equal(await p.locator('#here').textContent(),'遮打道口');
  assert.equal(await p.evaluate(()=>document.querySelector('#view').getContext('webgl2').getError()),0);
  await p.goto(url+'neon.html');
  await p.locator('img').evaluate(i=>i.decode());
  await p.close();
  console.log('PASS desktop, controls, quality, loss and restoration, separate neon page');
  const m=await browser.newPage({viewport:{width:393,height:852},isMobile:true,hasTouch:true,deviceScaleFactor:3});
  watch(m);await open(m);
  assert.equal(await m.locator('#view').getAttribute('data-quality'),'medium');
  await m.locator('#stick').waitFor({state:'visible'});
  await m.locator('#stick').tap();
  await m.locator('#compare').tap();await m.locator('#return').tap();
  await m.setViewportSize({width:844,height:390});
  await m.locator('#air').tap();await m.locator('#walk').tap();
  await m.locator('#help').tap();await m.locator('#scenes button').last().tap();
  assert.equal(await m.locator('#here').textContent(),'告羅士打行鐘樓');
  await m.close();
  const no=await browser.newPage();
  watch(no);
  await no.addInitScript(()=>{
    const orig=HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext=function(kind,...args){return kind==='webgl2'?null:orig.call(this,kind,...args)};
  });
  await no.goto(url);
  await no.locator('#offline').waitFor({state:'visible'});
  for(const button of await no.locator('#stillViews button').all()){
    await button.click();await no.locator('#still').evaluate(i=>i.decode());
  }
  assert.deepEqual(errors,[]);
  console.log('PASS mobile viewport, touch, landscape, no WebGL 2, stills, no browser errors');
}finally{await browser?.close();server.close()}
