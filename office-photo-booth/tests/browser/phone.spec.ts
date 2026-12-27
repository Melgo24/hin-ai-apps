import { test, expect, chromium } from '@playwright/test';
import { phonePhoto, frame } from '../fixtures.js';
test('staff QR workflow, live camera overlay, countdown, gallery and operator receipt',async({page,playwright})=>{
  await page.goto('/');
  await page.locator('#new-event').click();
  await page.locator('#event-name').fill('手機活動');
  for (const [o,w,h] of [['landscape',1800,1200],['portrait',1200,1800]] as const)
    await page.locator('#'+o+'-file').setInputFiles({name:o+'.png',mimeType:'image/png',buffer:await frame(w,h)});
  await page.locator('#event-form button[type=submit]').click();
  await page.getByText('同事手機拍攝',{exact:true}).click();
  await page.locator('#phone-mode').selectOption('live');
  await page.locator('#phone-on').click();
  await expect(page.locator('#phone-pin')).toHaveText(/\d{4}/);
  const pin=(await page.locator('#phone-pin').innerText()).match(/\d{4}/)![0];
  const url=await page.locator('#phone-url').innerText();
  await expect(page.locator('#phone-qr')).toHaveJSProperty('naturalWidth',256);
  const ca=await playwright.request.newContext();
  try {
    const cert=await ca.get(await page.locator('#phone-ca-url').innerText());
    expect(cert.status()).toBe(200);
    expect(cert.headers()['content-type']).toContain('x-x509-ca-cert');
  } finally {await ca.dispose();}
  const browser=await chromium.launch({executablePath:process.env.BOOTH_CHROMIUM || (process.platform==='linux'?'/usr/bin/chromium':undefined),
    args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--no-proxy-server']});
  try {
    const ctx=await browser.newContext({permissions:['camera'],ignoreHTTPSErrors:true,viewport:{width:390,height:800}});
    const phone=await ctx.newPage();await phone.goto(url);
    await phone.locator('#pin').fill(pin);await phone.locator('#nickname').fill('阿晴');
    await phone.locator('#login button').click();
    await expect(phone.locator('#shutter')).toBeEnabled();
    await phone.locator('#direction').click();
    await expect(phone.locator('#overlay')).toHaveJSProperty('naturalWidth',1200);
    await phone.locator('#flip').click();
    await expect(phone.locator('#shutter')).toBeEnabled();
    await phone.locator('#delay').check();await phone.locator('#shutter').click();
    await expect(phone.locator('#count')).toHaveText('3');
    await expect(phone.locator('#message')).toContainText('#001',{timeout:10000});
    await expect(page.locator('.photo-card')).toContainText('阿晴',{timeout:2000});
    await expect(page.locator('#portrait')).toHaveAttribute('aria-pressed','true');
    await phone.locator('#album').setInputFiles({name:'album.jpg',mimeType:'image/jpeg',buffer:await phonePhoto()});
    await expect(phone.locator('#message')).toContainText('#002');
    await expect(page.locator('.photo-card')).toHaveCount(2);
    await page.locator('#phone-off').click();
    await expect(page.locator('#phone-invite')).toBeHidden();
  } finally {await browser.close();}
});

test('PIN-only shooting on HTTP: preview before upload, no CA or nickname, one receipt',async({page})=>{
  await page.goto('/');
  await page.locator('#new-event').click();
  await page.locator('#event-name').fill('簡易活動');
  for (const [o,w,h] of [['landscape',1800,1200],['portrait',1200,1800]] as const)
    await page.locator('#'+o+'-file').setInputFiles({name:o+'.png',mimeType:'image/png',buffer:await frame(w,h)});
  await page.locator('#event-form button[type=submit]').click();
  await page.getByText('同事手機拍攝',{exact:true}).click();
  await expect(page.locator('#phone-mode')).toHaveValue('simple');
  await page.locator('#phone-on').click();
  await expect(page.locator('#phone-pin')).toHaveText(/\d{4}/);
  const pin=(await page.locator('#phone-pin').innerText()).match(/\d{4}/)![0];
  const url=await page.locator('#phone-url').innerText();
  expect(url).toMatch(/^http:\/\//);
  await expect(page.locator('#phone-ca-qr')).toBeHidden();
  const browser=await chromium.launch({executablePath:process.env.BOOTH_CHROMIUM || (process.platform==='linux'?'/usr/bin/chromium':undefined),args:['--no-proxy-server']});
  const ctx=await browser.newContext({viewport:{width:390,height:800}});
  try {
    const phone=await ctx.newPage();
    const opened=await phone.goto(url);
    expect(opened?.status(),await phone.locator('body').innerText()).toBe(200);
    await expect(phone.locator('form input')).toHaveCount(1);
    await phone.locator('#pin').fill(pin==='0000'?'0001':'0000');
    await phone.locator('#login button').click();
    await expect(phone.locator('#message')).toContainText('PIN 不正確');
    await phone.locator('#pin').fill(pin);await phone.locator('#login button').click();
    await expect(phone.locator('#camera')).toBeVisible();
    expect((await phone.request.post(new URL('/photo',url).href,{headers:{origin:new URL(url).origin,'x-booth-phone':'1'},data:'x'})).status()).toBe(401);
    await phone.locator('#native').setInputFiles({name:'photo.jpg',mimeType:'image/jpeg',buffer:await phonePhoto()});
    await expect(phone.locator('#overlay')).toHaveJSProperty('naturalWidth',1800);
    await expect(phone.locator('#view')).toBeVisible();
    await expect(page.locator('.photo-card')).toHaveCount(0);
    await phone.locator('#unit').fill('青年中心');
    await phone.locator('#send').click();
    await expect(phone.locator('#message')).toContainText('#001');
    await expect(page.locator('.photo-card')).toContainText('同事手機');
    await expect(phone.locator('#send')).toBeDisabled();
    await expect(phone.locator('#proof')).toBeVisible();
    await expect(page.locator('.photo-card')).toContainText('青年中心');
    await phone.locator('#order-unit').fill('家庭組');
    await phone.locator('#layout').selectOption('four');
    await phone.locator('#update').click();
    await expect(phone.locator('#proof')).toBeVisible();
    const origin=new URL(url).origin;
    const headers={origin,'x-booth-phone':'1'};
    const other=await phone.request.post(origin+'/login',{headers,data:{pin}});
    const auth={...headers,Authorization:'Bearer '+(await other.json()).token};
    const events=(await (await page.request.get('/api/state')).json()).events;
    const id=events.flatMap((e:any)=>e.photos).find((p:any)=>p.staff==='同事手機'&&p.unit==='家庭組').id;
    for(const path of ['/progress','/review','/print'])
      expect((await phone.request.post(origin+path,{headers:auth,data:{id}})).status()).toBe(403);
    expect((await phone.request.get(origin+'/api/state',{headers:auth})).status()).toBe(404);
    await phone.locator('#copies').selectOption('2');
    phone.once('dialog',d=>d.accept());
    await phone.locator('#order-print').click();
    await expect(page.locator('.job-name')).toHaveCount(2);
    await expect(page.locator('.job-name').first()).toContainText('家庭組');
    await expect(phone.locator('#progress')).toContainText('模擬完成',{timeout:10000});
    page.once('dialog',d=>d.accept());
    await page.getByText('補印一張').first().click();
    await expect(page.locator('.job-name')).toHaveCount(3);
    await expect(page.locator('.job-name').first()).toContainText('4 格');
  } finally {await page.locator('#phone-off').click();await browser.close();}
});
