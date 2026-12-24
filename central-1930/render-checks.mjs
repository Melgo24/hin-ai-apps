import assert from 'node:assert/strict';

// getError() 為 0 仍然可能黑屏。從瀏覽器合成後的畫面取樣，避開標題及控制列。
export async function checkPicture(page,label){
  const {width,height}=page.viewportSize();
  const crop=await page.screenshot({scale:'css',clip:{
    x:Math.floor(width*.30),y:Math.floor(height*.34),
    width:Math.floor(width*.40),height:Math.floor(height*.31)
  }});
  const [mean,range]=await page.evaluate(async bytes=>{
    const img=new Image();
    img.src='data:image/png;base64,'+bytes;
    await img.decode();
    const c=document.createElement('canvas');
    c.width=c.height=48;
    const ctx=c.getContext('2d');
    ctx.drawImage(img,0,0,48,48);
    const data=ctx.getImageData(0,0,48,48).data;
    let sum=0,min=255,max=0;
    for(let i=0;i<data.length;i+=4){
      const v=(data[i]+2*data[i+1]+data[i+2])/4;
      sum+=v;min=Math.min(min,v);max=Math.max(max,v);
    }
    return [Math.round(sum/(48*48)),Math.round(max-min)];
  },crop.toString('base64'));
  console.log(label,'mean',mean,'range',range);
  assert(mean>12&&mean<248&&range>25,label+' blank or uniform');
}

// 完成每次場景及後處理繪製指令後才取樣，不計靜止時的 rAF 回調。
// 此處量度提交到 WebGL 的時間，無法量度顯示器掃描或 GPU 完成的時間。
export async function walk(page,label,ms,turn=false){
  await page.waitForTimeout(420);
  await page.evaluate(()=>{
    window.samples=[];
    document.getElementById('view').addEventListener('central:frame',
      window.recordFrame=e=>window.samples.push(e.detail));
  });
  if(turn)await page.keyboard.down('ArrowRight');
  await page.keyboard.down('w');
  await page.waitForTimeout(ms);
  await page.keyboard.up('w');
  if(turn)await page.keyboard.up('ArrowRight');
  const frames=await page.evaluate(()=>{
    document.getElementById('view').removeEventListener('central:frame',window.recordFrame);
    return window.samples;
  });
  assert(frames.length>=3,label+' too few rendered frames');
  const first=frames[0],last=frames.at(-1),elapsed=last.time-first.time;
  const delta=frames.slice(1).map((f,i)=>f.time-frames[i].time).sort((a,b)=>a-b);
  const sizes=[...new Set(frames.map(f=>f.width+'×'+f.height))];
  const distance=Math.max(...frames.map(f=>Math.hypot(f.x-first.x,f.z-first.z)));
  console.log(label,{
    seconds:+(elapsed*.001).toFixed(2),frames:frames.length,fps:+(delta.length*1000/elapsed).toFixed(1),
    p95ms:+delta[Math.floor(delta.length*.95)].toFixed(1),maxMs:+delta.at(-1).toFixed(1),
    displacement:+distance.toFixed(2),sizes
  });
  assert(elapsed>ms*.72,label+' incomplete sample');
  assert(distance>.25,label+' did not walk');
  if(turn)assert(Math.abs(last.heading-first.heading)>Math.PI,label+' did not rotate');
  assert.equal(await page.evaluate(()=>document.getElementById('view').getContext('webgl2').getError()),0);
}

export async function restore(page,delayed=false){
  const available=await page.evaluate(()=>{
    const gl=document.getElementById('view').getContext('webgl2');
    window.testLoss=gl.getExtension('WEBGL_lose_context');
    if(!window.testLoss)return false;
    window.testLoss.loseContext();
    return true;
  });
  if(!available){
    assert.equal(process.env.BROWSER,'webkit','WEBGL_lose_context missing');
    console.log('SKIP loss simulation — extension unavailable');
    return false;
  }
  await page.locator('#loading').waitFor({state:'visible'});
  if(delayed){
    await page.locator('#offline').waitFor({state:'visible',timeout:14000});
    await page.locator('#stillViews button').last().click();
    await page.locator('#still').evaluate(i=>i.decode());
    await page.setViewportSize({width:1280,height:720});
  }else await page.waitForTimeout(300);
  await page.evaluate(()=>window.testLoss.restoreContext());
  await page.waitForFunction(()=>document.getElementById('view').dataset.quality==='low'&&
    document.getElementById('loading').hidden&&document.getElementById('offline').hidden);
  await checkPicture(page,delayed?'late restore':'restore');
  return true;
}
